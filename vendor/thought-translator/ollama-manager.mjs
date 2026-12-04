// On-demand Local Ollama lifecycle manager for Thought Translator Service
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';

export class LocalOllamaManager {
  constructor(opts = {}) {
    this.enabled = Boolean(opts.enabled);
    this._bin = typeof opts.ollamaBin === 'string' ? opts.ollamaBin : '';
    this._spawnImpl = typeof opts.ollamaSpawnImpl === 'function' ? opts.ollamaSpawnImpl : null;
    this._probeImpl = typeof opts.ollamaProbeImpl === 'function' ? opts.ollamaProbeImpl : null;
    this._keepAlive = typeof opts.ollamaKeepAlive === 'string' && opts.ollamaKeepAlive.trim() ? opts.ollamaKeepAlive.trim() : '3m';
    this._idleMs = Math.max(0, Number(opts.ollamaIdleMs ?? 10 * 60 * 1000) || 0);
    this._readyTimeoutMs = Math.max(500, Number(opts.ollamaReadyTimeoutMs) || 10000);
    this._isDisposed = typeof opts.isDisposed === 'function' ? opts.isDisposed : () => false;
    this._getPlatform = typeof opts.getPlatform === 'function' ? opts.getPlatform : () => process.platform;
    this._getEnv = typeof opts.getEnv === 'function' ? opts.getEnv : () => process.env;
    this._child = null;
    this._origin = '';
    this._startPromise = null;
    this._idleTimer = null;
    this._exitHook = null;
  }

  parseEndpoint(rawUrl) {
    try {
      const u = rawUrl instanceof URL ? rawUrl : new URL(String(rawUrl || ''));
      if (u.protocol !== 'http:') return null;
      const host = u.hostname.toLowerCase().replace(/^\[|\]$/g, '').replace(/\.$/, '');
      if (host !== '127.0.0.1' && host !== 'localhost' && host !== '::1') return null;
      const port = u.port || '80';
      if (port !== '11434') return null;
      return { origin: `http://127.0.0.1:${port}`, bindHost: `127.0.0.1:${port}` };
    } catch {
      return null;
    }
  }

  resolveExecutable() {
    if (this._bin) return this._bin;
    const plat = this._getPlatform();
    if (plat === 'win32') {
      const localApp = this._getEnv()?.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local');
      for (const c of [
        path.join(localApp, 'Programs', 'Ollama', 'ollama.exe'),
        path.join(os.homedir(), 'AppData', 'Local', 'Programs', 'Ollama', 'ollama.exe'),
      ]) {
        try { if (c && fs.existsSync(c)) return c; } catch {}
      }
      return 'ollama.exe';
    }
    for (const c of ['/opt/homebrew/bin/ollama', '/usr/local/bin/ollama']) {
      try { if (fs.existsSync(c)) return c; } catch {}
    }
    return 'ollama';
  }

  probe(origin, timeoutMs = 450) {
    if (this._probeImpl) {
      return Promise.resolve(this._probeImpl(origin)).then(Boolean).catch(() => false);
    }
    return new Promise((resolve) => {
      let settled = false;
      const done = (val) => { if (!settled) { settled = true; resolve(Boolean(val)); } };
      try {
        const req = http.request(`${origin}/api/version`, { method: 'GET', timeout: timeoutMs }, (res) => {
          res.resume();
          done(res.statusCode >= 200 && res.statusCode < 500);
        });
        req.on('timeout', () => { try { req.destroy(); } catch {} done(false); });
        req.on('error', () => done(false));
        req.end();
      } catch {
        done(false);
      }
    });
  }

  touchIdleTimer() {
    if (this._idleTimer) { clearTimeout(this._idleTimer); this._idleTimer = null; }
    if (!this._child || !this._idleMs || this._isDisposed()) return;
    this._idleTimer = setTimeout(() => { this._idleTimer = null; void this.stop(); }, this._idleMs);
    this._idleTimer.unref?.();
  }

  unloadModels(origin, timeoutMs = 600) {
    if (!origin || this._probeImpl) return Promise.resolve();
    const postJson = (pathname, bodyObj) => new Promise((resolve) => {
      try {
        const payload = JSON.stringify(bodyObj);
        const req = http.request(
          `${origin}${pathname}`,
          { method: 'POST', timeout: timeoutMs, headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) } },
          (res) => { res.resume(); res.on('end', () => resolve()); }
        );
        req.on('timeout', () => { try { req.destroy(); } catch {} resolve(); });
        req.on('error', () => resolve());
        req.write(payload);
        req.end();
      } catch { resolve(); }
    });
    return new Promise((resolve) => {
      try {
        const req = http.request(`${origin}/api/ps`, { method: 'GET', timeout: timeoutMs }, (res) => {
          let raw = '';
          res.setEncoding('utf8');
          res.on('data', (c) => { if (raw.length < 65536) raw += c; });
          res.on('end', () => {
            try {
              const parsed = JSON.parse(raw);
              const models = Array.isArray(parsed?.models)
                ? parsed.models.map((m) => String(m?.name || m?.model || '').trim()).filter(Boolean)
                : [];
              if (!models.length) return resolve();
              Promise.all(models.map((model) => postJson('/api/generate', { model, keep_alive: 0 }))).then(() => resolve());
            } catch { resolve(); }
          });
        });
        req.on('timeout', () => { try { req.destroy(); } catch {} resolve(); });
        req.on('error', () => resolve());
        req.end();
      } catch { resolve(); }
    });
  }

  async stop() {
    if (this._idleTimer) { clearTimeout(this._idleTimer); this._idleTimer = null; }
    if (this._exitHook) { try { process.off('exit', this._exitHook); } catch {} this._exitHook = null; }
    const child = this._child;
    const origin = this._origin;
    this._child = null;
    this._origin = '';
    if (!child) return false;
    try { if (origin && !child.killed && child.exitCode === null) await this.unloadModels(origin, 500); } catch {}
    try { if (!child.killed && child.exitCode === null) child.kill(); } catch {}
    return true;
  }

  async ensureForUrl(rawUrl) {
    if (!this.enabled || this._isDisposed()) return false;
    const ep = this.parseEndpoint(rawUrl);
    if (!ep) return false;
    if (await this.probe(ep.origin)) {
      if (this._child) this.touchIdleTimer();
      return true;
    }
    if (this._startPromise) return this._startPromise;
    const startTask = (async () => {
      const bin = this.resolveExecutable();
      const spawnFn = this._spawnImpl || spawn;
      const childEnv = { ...(this._getEnv() || process.env) };
      for (const k of ['HTTP_PROXY', 'HTTPS_PROXY', 'http_proxy', 'https_proxy', 'ALL_PROXY', 'all_proxy']) delete childEnv[k];
      childEnv.NO_PROXY = '127.0.0.1,localhost';
      childEnv.OLLAMA_HOST = ep.bindHost;
      childEnv.OLLAMA_KEEP_ALIVE = this._keepAlive;
      if (!childEnv.OLLAMA_LLM_LIBRARY && bin && path.isAbsolute(bin)) {
        try { if (fs.existsSync(path.join(path.dirname(bin), 'lib', 'ollama', 'cuda_v12'))) childEnv.OLLAMA_LLM_LIBRARY = 'cuda_v12'; } catch {}
      }
      let child = null;
      try {
        child = spawnFn(bin, ['serve'], { detached: false, stdio: 'ignore', windowsHide: true, env: childEnv });
      } catch { return false; }
      if (!child) return false;
      this._child = child;
      this._origin = ep.origin;
      let exited = false;
      const clearIfSame = () => {
        exited = true;
        if (this._child === child) { this._child = null; this._origin = ''; }
        if (this._idleTimer) { clearTimeout(this._idleTimer); this._idleTimer = null; }
      };
      try { child.on?.('error', clearIfSame); } catch {}
      try { child.on?.('exit', clearIfSame); } catch {}
      try { child.unref?.(); } catch {}
      if (this._exitHook) { try { process.off('exit', this._exitHook); } catch {} }
      const exitHook = () => { try { if (child && !child.killed && child.exitCode === null) child.kill(); } catch {} };
      this._exitHook = exitHook;
      try { process.once('exit', exitHook); } catch {}
      const deadline = Date.now() + this._readyTimeoutMs;
      while (!exited && !this._isDisposed() && Date.now() < deadline) {
        if (await this.probe(ep.origin, 350)) { this.touchIdleTimer(); return true; }
        await new Promise((r) => setTimeout(r, 150));
      }
      await this.stop();
      return false;
    })();
    this._startPromise = startTask;
    try { return await startTask; }
    finally { if (this._startPromise === startTask) this._startPromise = null; }
  }
}
