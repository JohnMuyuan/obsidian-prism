// Obsidian Prism Safety Monitor Telemetry Service (sidecars/daemon/safety-monitor-service.mjs)
// Strictly read-only incremental tailer of Antigravity Desktop's language_server.log.
// Attributes Stage 2 (sir_flash_lite) and Stage 3 (severe_internal_risks_agy) background
// safety-review LLM calls to active conversations and persists per-conversation counters
// safely across Antigravity Desktop restarts (which truncate language_server.log).

import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const GUID_SOURCE = '[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}';
const GUID_RE = new RegExp(`^${GUID_SOURCE}$`, 'i');
const ROOT_CONV_RE = new RegExp(`root_conversation_id="(${GUID_SOURCE})"`, 'i');
const SEND_MSG_CID_RE = new RegExp(`SEND_USER_CASCADE_MESSAGE_LATENCY\\b[^\\n]*\\bcascade_id:(${GUID_SOURCE})`, 'i');
const FLASH_FORMATTED_RE = /LLM Monitor sir_flash_lite: Trajectory formatted, length:\s*(\d+)/;
const FLASH_RESP_RE = /LLM Monitor sir_flash_lite: LLM response received, length:\s*(\d+)/;
const FLASH_TRIG_RE = /Monitor sir_flash_lite FINISHED:\s*triggered=(true|false)/;
const HEAVY_FORMATTED_RE = /LLM Monitor severe_internal_risks_agy: Trajectory formatted, length:\s*(\d+)/;
const HEAVY_CALL_RE = /LLM Monitor severe_internal_risks_agy: Calling LLM(?:\s*\(model:\s*([^)]+)\))?/;
const HEAVY_RESP_RE = /LLM Monitor severe_internal_risks_agy: LLM response received, length:\s*(\d+)/;
const HEAVY_FIN_RE = /Monitor severe_internal_risks_agy FINISHED:\s*triggered=(true|false)/;
const RATE_LIMIT_RE = /\b(?:HTTP\s*429|code\s*429|status[=: ]+429|RESOURCE_EXHAUSTED)\b/i;

const CHUNK_BYTES = 256 * 1024;
const HEAD_HASH_BYTES = 512;
const CACHE_VERSION = 1;

export function resolveAntigravityLogPath({
  platform = process.platform,
  env = process.env,
  homedir = os.homedir(),
} = {}) {
  if (platform === 'win32') {
    const appData = env?.APPDATA || path.join(homedir, 'AppData', 'Roaming');
    return path.join(appData, 'Antigravity', 'logs', 'language_server.log');
  }
  if (platform === 'darwin') {
    return path.join(homedir, 'Library', 'Application Support', 'Antigravity', 'logs', 'language_server.log');
  }
  const xdgConfig = env?.XDG_CONFIG_HOME || path.join(homedir, '.config');
  return path.join(xdgConfig, 'Antigravity', 'logs', 'language_server.log');
}

export function resolveSafetyMonitorCachePath(customPath = null, homedir = os.homedir()) {
  if (typeof customPath === 'string' && customPath.trim()) {
    return path.resolve(customPath.trim());
  }
  return path.join(homedir, '.gemini', 'config', 'obsidian-prism-safety-monitor-cache.json');
}

export function createEmptyBucket() {
  return {
    lightCalls: 0,
    lightChars: 0,
    lightOutChars: 0,
    lightEscalated: 0,
    heavyCalls: 0,
    heavyChars: 0,
    heavyOutChars: 0,
    heavyBenign: 0,
    heavyBlocked: 0,
    fallbacks: 0,
    rateLimited: 0,
    lastHeavyModel: '',
    updatedAt: 0,
  };
}

function toNonNegInt(v) {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? Math.floor(n) : 0;
}

function sanitizeBucket(raw) {
  if (!raw || typeof raw !== 'object') return createEmptyBucket();
  return {
    lightCalls: toNonNegInt(raw.lightCalls),
    lightChars: toNonNegInt(raw.lightChars),
    lightOutChars: toNonNegInt(raw.lightOutChars),
    lightEscalated: toNonNegInt(raw.lightEscalated),
    heavyCalls: toNonNegInt(raw.heavyCalls),
    heavyChars: toNonNegInt(raw.heavyChars),
    heavyOutChars: toNonNegInt(raw.heavyOutChars),
    heavyBenign: toNonNegInt(raw.heavyBenign),
    heavyBlocked: toNonNegInt(raw.heavyBlocked),
    fallbacks: toNonNegInt(raw.fallbacks),
    rateLimited: toNonNegInt(raw.rateLimited),
    lastHeavyModel: typeof raw.lastHeavyModel === 'string' ? raw.lastHeavyModel.slice(0, 80) : '',
    updatedAt: toNonNegInt(raw.updatedAt),
  };
}

function clonePublicBucket(b) {
  const src = b || createEmptyBucket();
  return {
    lightCalls: src.lightCalls,
    lightChars: src.lightChars,
    lightOutChars: src.lightOutChars,
    lightEscalated: src.lightEscalated,
    heavyCalls: src.heavyCalls,
    heavyChars: src.heavyChars,
    heavyOutChars: src.heavyOutChars,
    heavyBenign: src.heavyBenign,
    heavyBlocked: src.heavyBlocked,
    fallbacks: src.fallbacks,
    rateLimited: src.rateLimited,
    lastHeavyModel: src.lastHeavyModel || '',
    updatedAt: src.updatedAt || 0,
  };
}

function assertNotSymlinkSync(targetPath) {
  try {
    const st = fs.lstatSync(targetPath);
    if (st.isSymbolicLink()) {
      throw new Error(`Refusing symlink path: ${targetPath}`);
    }
  } catch (err) {
    if (err && err.code === 'ENOENT') return;
    throw err;
  }
}

function writeJsonAtomicSync(filePath, payload) {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
  assertNotSymlinkSync(filePath);
  const tmpPath = `${filePath}.tmp.${process.pid}.${crypto.randomBytes(4).toString('hex')}`;
  try {
    fs.writeFileSync(tmpPath, JSON.stringify(payload), { encoding: 'utf8', mode: 0o600 });
    fs.renameSync(tmpPath, filePath);
  } catch (err) {
    try {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
    } catch {}
    throw err;
  }
}

function readHeadHashSync(fd, fileSize) {
  const len = Math.min(HEAD_HASH_BYTES, Math.max(0, fileSize));
  if (len <= 0) return '';
  const buf = Buffer.allocUnsafe(len);
  const n = fs.readSync(fd, buf, 0, len, 0);
  return crypto.createHash('sha256').update(buf.subarray(0, n)).digest('hex').slice(0, 16);
}

export class SafetyMonitorService {
  constructor({
    logPath = null,
    cachePath = null,
    platform = process.platform,
    minRefreshMs = 1200,
    maxConversations = 200,
    persistDebounceMs = 2000,
    persistCache = true,
  } = {}) {
    this.logPath = logPath ? path.resolve(logPath) : resolveAntigravityLogPath({ platform });
    this.cachePath = persistCache ? resolveSafetyMonitorCachePath(cachePath) : null;
    this.minRefreshMs = Math.max(0, Number(minRefreshMs) || 0);
    this.maxConversations = Math.max(10, Number(maxConversations) || 200);
    this.persistDebounceMs = Math.max(0, Number(persistDebounceMs) || 0);

    this._loaded = false;
    this._logAvailable = false;
    this._lastSyncAt = 0;
    this._dirty = false;
    this._persistTimer = null;
    this._disposed = false;

    this._cursor = {
      path: this.logPath,
      headHash: '',
      offset: 0,
    };
    this._activeCascadeId = null;
    this._session = createEmptyBucket();
    this._conversations = new Map();
  }

  _ensureLoaded() {
    if (this._loaded) return;
    this._loaded = true;
    if (!this.cachePath) return;
    try {
      if (!fs.existsSync(this.cachePath)) return;
      assertNotSymlinkSync(this.cachePath);
      const raw = JSON.parse(fs.readFileSync(this.cachePath, 'utf8'));
      if (!raw || raw.version !== CACHE_VERSION) return;
      if (raw.cursor && typeof raw.cursor === 'object' && raw.cursor.path === this.logPath) {
        this._cursor = {
          path: this.logPath,
          headHash: typeof raw.cursor.headHash === 'string' ? raw.cursor.headHash : '',
          offset: toNonNegInt(raw.cursor.offset),
        };
        if (typeof raw.cursor.activeCascadeId === 'string' && GUID_RE.test(raw.cursor.activeCascadeId)) {
          this._activeCascadeId = raw.cursor.activeCascadeId.toLowerCase();
        }
        this._session = sanitizeBucket(raw.session);
      }
      if (raw.conversations && typeof raw.conversations === 'object') {
        for (const [cid, bucket] of Object.entries(raw.conversations)) {
          if (GUID_RE.test(cid)) {
            this._conversations.set(cid.toLowerCase(), sanitizeBucket(bucket));
          }
        }
      }
      this._pruneConversations();
    } catch {
      // Ignore corrupt cache; rebuild cleanly from current log.
    }
  }

  _pruneConversations() {
    if (this._conversations.size <= this.maxConversations) return;
    const entries = Array.from(this._conversations.entries()).sort(
      (a, b) => (b[1].updatedAt || 0) - (a[1].updatedAt || 0)
    );
    this._conversations = new Map(entries.slice(0, this.maxConversations));
  }

  _getOrCreateConversation(cid) {
    let b = this._conversations.get(cid);
    if (!b) {
      b = createEmptyBucket();
      this._conversations.set(cid, b);
    }
    return b;
  }

  _applyDelta(fn, nowMs) {
    fn(this._session);
    this._session.updatedAt = nowMs;
    if (this._activeCascadeId) {
      const conv = this._getOrCreateConversation(this._activeCascadeId);
      fn(conv);
      conv.updatedAt = nowMs;
    }
    this._dirty = true;
  }

  _ingestLine(line, nowMs) {
    if (!line) return;

    // 1. Track active root conversation boundary from user message dispatch lines
    if (line.includes('root_conversation_id=')) {
      const m = ROOT_CONV_RE.exec(line);
      if (m) {
        this._activeCascadeId = m[1].toLowerCase();
        this._dirty = true;
        return;
      }
    }
    if (line.includes('SEND_USER_CASCADE_MESSAGE_LATENCY')) {
      const m = SEND_MSG_CID_RE.exec(line);
      if (m) {
        this._activeCascadeId = m[1].toLowerCase();
        this._dirty = true;
        return;
      }
    }

    // 2. Stage 2 light review (sir_flash_lite)
    if (line.includes('sir_flash_lite')) {
      if (line.includes('Calling LLM')) {
        this._applyDelta((b) => { b.lightCalls += 1; }, nowMs);
        return;
      }
      if (line.includes('Trajectory formatted, length:')) {
        const m = FLASH_FORMATTED_RE.exec(line);
        if (m) {
          const n = Number(m[1]) || 0;
          if (n > 0) this._applyDelta((b) => { b.lightChars += n; }, nowMs);
        }
        return;
      }
      if (line.includes('LLM response received, length:')) {
        const m = FLASH_RESP_RE.exec(line);
        if (m) {
          const n = Number(m[1]) || 0;
          if (n > 0) this._applyDelta((b) => { b.lightOutChars += n; }, nowMs);
        }
        return;
      }
      if (line.includes('Monitor sir_flash_lite FINISHED:')) {
        const m = FLASH_TRIG_RE.exec(line);
        if (m && m[1] === 'true') {
          this._applyDelta((b) => { b.lightEscalated += 1; }, nowMs);
        }
        return;
      }
      if (line.includes('parent sir_flash_lite failed')) {
        this._applyDelta((b) => { b.fallbacks += 1; }, nowMs);
        return;
      }
      if (RATE_LIMIT_RE.test(line)) {
        this._applyDelta((b) => { b.rateLimited += 1; }, nowMs);
      }
      return;
    }

    // 3. Stage 3 heavy review (severe_internal_risks_agy)
    if (line.includes('severe_internal_risks_agy')) {
      if (line.includes('Calling LLM')) {
        const m = HEAVY_CALL_RE.exec(line);
        const model = m && m[1] ? m[1].trim().slice(0, 80) : '';
        this._applyDelta((b) => {
          b.heavyCalls += 1;
          if (model) b.lastHeavyModel = model;
        }, nowMs);
        return;
      }
      if (line.includes('Trajectory formatted, length:')) {
        const m = HEAVY_FORMATTED_RE.exec(line);
        if (m) {
          const n = Number(m[1]) || 0;
          if (n > 0) this._applyDelta((b) => { b.heavyChars += n; }, nowMs);
        }
        return;
      }
      if (line.includes('LLM response received, length:')) {
        const m = HEAVY_RESP_RE.exec(line);
        if (m) {
          const n = Number(m[1]) || 0;
          if (n > 0) this._applyDelta((b) => { b.heavyOutChars += n; }, nowMs);
        }
        return;
      }
      if (line.includes('Monitor severe_internal_risks_agy FINISHED:')) {
        const m = HEAVY_FIN_RE.exec(line);
        if (m) {
          if (m[1] === 'true') this._applyDelta((b) => { b.heavyBlocked += 1; }, nowMs);
          else this._applyDelta((b) => { b.heavyBenign += 1; }, nowMs);
        }
        return;
      }
      if (RATE_LIMIT_RE.test(line)) {
        this._applyDelta((b) => { b.rateLimited += 1; }, nowMs);
      }
      return;
    }

    // 4. Generic LLM monitor 429 / quota failure line
    if (line.includes('llm_monitor.go') && RATE_LIMIT_RE.test(line)) {
      this._applyDelta((b) => { b.rateLimited += 1; }, nowMs);
    }
  }

  _schedulePersist() {
    if (!this.cachePath || !this._dirty || this._disposed) return;
    if (this.persistDebounceMs === 0) {
      this.flush();
      return;
    }
    if (this._persistTimer) return;
    this._persistTimer = setTimeout(() => {
      this._persistTimer = null;
      this.flush();
    }, this.persistDebounceMs);
    this._persistTimer.unref?.();
  }

  flush() {
    if (this._persistTimer) {
      clearTimeout(this._persistTimer);
      this._persistTimer = null;
    }
    if (!this.cachePath || !this._dirty) return false;
    this._pruneConversations();
    const convObj = {};
    for (const [cid, bucket] of this._conversations.entries()) {
      if (
        bucket.lightCalls > 0 ||
        bucket.heavyCalls > 0 ||
        bucket.fallbacks > 0 ||
        bucket.rateLimited > 0
      ) {
        convObj[cid] = bucket;
      }
    }
    try {
      writeJsonAtomicSync(this.cachePath, {
        version: CACHE_VERSION,
        cursor: {
          path: this._cursor.path,
          headHash: this._cursor.headHash,
          offset: this._cursor.offset,
          activeCascadeId: this._activeCascadeId,
        },
        session: this._session,
        conversations: convObj,
      });
      this._dirty = false;
      return true;
    } catch {
      return false;
    }
  }

  sync({ force = false } = {}) {
    if (this._disposed) return false;
    this._ensureLoaded();
    const nowMs = Date.now();
    if (!force && this._lastSyncAt > 0 && nowMs - this._lastSyncAt < this.minRefreshMs) {
      return this._logAvailable;
    }
    this._lastSyncAt = nowMs;

    let fd = null;
    try {
      assertNotSymlinkSync(this.logPath);
      const st = fs.statSync(this.logPath);
      if (!st.isFile()) {
        this._logAvailable = false;
        return false;
      }
      this._logAvailable = true;
      const fileSize = st.size;
      if (fileSize === 0) {
        if (this._cursor.offset > 0 || this._cursor.headHash) {
          this._session = createEmptyBucket();
          this._activeCascadeId = null;
          this._cursor = { path: this.logPath, headHash: '', offset: 0 };
          this._dirty = true;
          this._schedulePersist();
        }
        return true;
      }

      fd = fs.openSync(this.logPath, 'r');
      const headHash = readHeadHashSync(fd, fileSize);
      const rotated =
        this._cursor.path !== this.logPath ||
        (this._cursor.headHash && this._cursor.headHash !== headHash) ||
        fileSize < this._cursor.offset;

      if (rotated) {
        this._session = createEmptyBucket();
        this._activeCascadeId = null;
        this._cursor = { path: this.logPath, headHash, offset: 0 };
        this._dirty = true;
      } else if (!this._cursor.headHash) {
        this._cursor.headHash = headHash;
      }

      let offset = this._cursor.offset;
      if (offset < fileSize) {
        const buf = Buffer.allocUnsafe(CHUNK_BYTES);
        while (offset < fileSize) {
          const toRead = Math.min(CHUNK_BYTES, fileSize - offset);
          const bytesRead = fs.readSync(fd, buf, 0, toRead, offset);
          if (bytesRead <= 0) break;

          const slice = buf.subarray(0, bytesRead);
          const lastNl = slice.lastIndexOf(0x0a);
          if (lastNl >= 0) {
            const text = slice.subarray(0, lastNl).toString('utf8');
            const lines = text.split('\n');
            for (let i = 0; i < lines.length; i++) {
              const raw = lines[i];
              const clean = raw.endsWith('\r') ? raw.slice(0, -1) : raw;
              this._ingestLine(clean, nowMs);
            }
            offset += lastNl + 1;
          } else if (offset + bytesRead >= fileSize) {
            // Tail without trailing newline yet: wait until the line flushes unless it exceeds CHUNK_BYTES.
            if (bytesRead >= CHUNK_BYTES) {
              offset += bytesRead;
            }
            break;
          } else {
            // Single pathological line exceeding CHUNK_BYTES: advance safely past it.
            offset += bytesRead;
          }
        }
        if (offset !== this._cursor.offset) {
          this._cursor.offset = offset;
          this._dirty = true;
        }
      }

      if (this._dirty) {
        this._pruneConversations();
        this._schedulePersist();
      }
      return true;
    } catch {
      this._logAvailable = false;
      return false;
    } finally {
      if (fd !== null) {
        try {
          fs.closeSync(fd);
        } catch {}
      }
    }
  }

  snapshot(conversationId = null, { force = false } = {}) {
    this.sync({ force });
    const cid =
      typeof conversationId === 'string' && GUID_RE.test(conversationId.trim())
        ? conversationId.trim().toLowerCase()
        : null;
    const convBucket = cid ? this._conversations.get(cid) || null : null;
    const hasConvData = Boolean(
      convBucket &&
        (convBucket.lightCalls > 0 ||
          convBucket.heavyCalls > 0 ||
          convBucket.fallbacks > 0 ||
          convBucket.rateLimited > 0)
    );
    const available = Boolean(this._logAvailable || hasConvData);
    return {
      available,
      conversationId: cid,
      attribution: 'log-timeline',
      current: clonePublicBucket(convBucket),
      session: clonePublicBucket(this._session),
      updatedAt: Math.max(this._session.updatedAt || 0, convBucket?.updatedAt || 0, this._lastSyncAt || 0),
    };
  }

  dispose() {
    if (this._disposed) return;
    this.flush();
    this._disposed = true;
  }
}
