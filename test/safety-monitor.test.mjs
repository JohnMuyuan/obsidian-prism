import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

import {
  SafetyMonitorService,
  resolveAntigravityLogPath,
  resolveSafetyMonitorCachePath,
} from '../sidecars/daemon/safety-monitor-service.mjs';
import {
  SAFETY_UI_CSS,
  SAFETY_UI_GLOBAL,
  SAFETY_UI_NODE_ATTR,
  SAFETY_UI_STYLE_ATTR,
  buildSafetyMonitorApplyCallExpression,
  buildSafetyMonitorBootstrapExpression,
  buildSafetyMonitorCleanupExpression,
} from '../sidecars/daemon/safety-monitor-ui.mjs';
import { PrismDaemon } from '../sidecars/daemon/main.mjs';
import { collectNativePluginEntries } from '../scripts/build-common.mjs';

const require = createRequire(import.meta.url);
const ROOT_DIR = path.resolve(import.meta.dirname, '..');
const inlineFallbackMod = require(path.join(ROOT_DIR, 'vendor', 'pulse-dashboard', 'inline-fallback.js'));

const CID_A = '11111111-2222-4333-8444-555555555555';
const CID_B = 'aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee';
const CID_SUB = '99999999-8888-4777-8666-555555555555';

function makeTmpDir(prefix = 'prism-safety-') {
  return fs.mkdtempSync(path.join(os.tmpdir(), prefix));
}

function createMiniDomEnv(cascadeId = CID_A) {
  const createNode = (tagName) => {
    const attrs = new Map();
    const listeners = new Map();
    const styleProps = new Map();
    const el = {
      tagName: String(tagName).toUpperCase(),
      nodeType: 1,
      children: [],
      parentNode: null,
      parentElement: null,
      shadowRoot: null,
      isConnected: true,
      _text: '',
      _hidden: false,
      get textContent() {
        if (this.children.length === 0) return this._text;
        return this.children.map((c) => c.textContent).join('');
      },
      set textContent(v) {
        this._text = String(v ?? '');
        this.children = [];
      },
      get hidden() {
        return this._hidden;
      },
      set hidden(v) {
        this._hidden = Boolean(v);
        if (this._hidden) attrs.set('hidden', '');
        else attrs.delete('hidden');
      },
      get id() {
        return attrs.get('id') || '';
      },
      set id(v) {
        attrs.set('id', String(v));
      },
      get className() {
        return attrs.get('class') || '';
      },
      set className(v) {
        attrs.set('class', String(v));
      },
      style: new Proxy(
        {
          setProperty(k, v) {
            styleProps.set(k, String(v));
          },
          getPropertyValue(k) {
            return styleProps.get(k) || '';
          },
          removeProperty(k) {
            styleProps.delete(k);
          },
        },
        {
          get(t, p) {
            return p in t ? t[p] : styleProps.get(String(p)) || '';
          },
          set(t, p, v) {
            styleProps.set(String(p), String(v ?? ''));
            return true;
          },
        }
      ),
      setAttribute(k, v) {
        if (k === 'hidden') this._hidden = true;
        attrs.set(k, String(v));
      },
      getAttribute(k) {
        return attrs.has(k) ? attrs.get(k) : null;
      },
      hasAttribute(k) {
        return attrs.has(k);
      },
      removeAttribute(k) {
        if (k === 'hidden') this._hidden = false;
        attrs.delete(k);
      },
      appendChild(child) {
        if (!child) return child;
        if (child.parentNode && child.parentNode.children) {
          const idx = child.parentNode.children.indexOf(child);
          if (idx >= 0) child.parentNode.children.splice(idx, 1);
        }
        child.parentNode = this;
        child.parentElement = this;
        this.children.push(child);
        return child;
      },
      insertBefore(child, ref) {
        if (!ref) return this.appendChild(child);
        const idx = this.children.indexOf(ref);
        if (idx < 0) return this.appendChild(child);
        child.parentNode = this;
        child.parentElement = this;
        this.children.splice(idx, 0, child);
        return child;
      },
      remove() {
        if (this.parentNode && this.parentNode.children) {
          const idx = this.parentNode.children.indexOf(this);
          if (idx >= 0) this.parentNode.children.splice(idx, 1);
        }
        this.parentNode = null;
        this.parentElement = null;
      },
      addEventListener(type, fn) {
        if (!listeners.has(type)) listeners.set(type, new Set());
        listeners.get(type).add(fn);
      },
      removeEventListener(type, fn) {
        listeners.get(type)?.delete(fn);
      },
      dispatchEvent(ev) {
        for (const fn of listeners.get(ev.type) || []) fn(ev);
      },
      contains(other) {
        if (other === this) return true;
        return this.children.some((c) => c.contains(other));
      },
      matches(sel) {
        return String(sel)
          .split(',')
          .some((part) => {
            let rest = part.trim();
            if (!rest || rest.includes(' ') || rest.includes('>')) return false;
            const tag = rest.match(/^[a-zA-Z0-9-]+/);
            if (tag) {
              if (this.tagName !== tag[0].toUpperCase()) return false;
              rest = rest.slice(tag[0].length);
            }
            for (const m of rest.matchAll(/#([a-zA-Z0-9_-]+)/g)) {
              if (this.id !== m[1]) return false;
            }
            for (const m of rest.matchAll(/\.([a-zA-Z0-9_-]+)/g)) {
              const cls = this.className.split(/\s+/).filter(Boolean);
              if (!cls.includes(m[1])) return false;
            }
            for (const m of rest.matchAll(/\[([a-zA-Z0-9_-]+)(?:=["']?([^"'\]\s]+)["']?)?\]/g)) {
              if (!this.hasAttribute(m[1])) return false;
              if (m[2] !== undefined && this.getAttribute(m[1]) !== m[2]) return false;
            }
            return true;
          });
      },
      closest(sel) {
        let cur = this;
        while (cur) {
          if (cur.matches?.(sel)) return cur;
          cur = cur.parentElement;
        }
        return null;
      },
      querySelectorAll(sel) {
        const out = [];
        const walk = (node) => {
          for (const c of node.children || []) {
            if (c.matches?.(sel)) out.push(c);
            walk(c);
          }
        };
        walk(this);
        return out;
      },
      querySelector(sel) {
        return this.querySelectorAll(sel)[0] || null;
      },
      getElementById(id) {
        return this.querySelector(`#${id}`);
      },
      attachShadow() {
        const sr = createNode('shadow-root');
        this.shadowRoot = sr;
        return sr;
      },
    };
    return el;
  };

  const docEl = createNode('html');
  docEl.setAttribute('data-ag-cs-lang', 'zh-CN');
  const body = createNode('body');
  docEl.appendChild(body);
  const convView = createNode('div');
  convView.setAttribute('data-testid', 'conversation-view');
  convView.setAttribute('data-cascade-id', cascadeId);
  const footer = createNode('div');
  footer.className = 'agy-composer-footer flex items-center';
  const leftSlot = createNode('div');
  const sendBtn = createNode('button');
  footer.appendChild(leftSlot);
  footer.appendChild(sendBtn);
  convView.appendChild(footer);
  body.appendChild(convView);

  const doc = {
    hidden: false,
    documentElement: docEl,
    body,
    createElement: createNode,
    querySelector: (s) => docEl.querySelector(s),
    querySelectorAll: (s) => docEl.querySelectorAll(s),
    getElementById: (id) => docEl.getElementById(id),
    addEventListener() {},
    removeEventListener() {},
  };

  const win = {
    document: doc,
    location: { pathname: `/c/${cascadeId}` },
    navigator: { language: 'zh-CN', languages: ['zh-CN'] },
    addEventListener() {},
    removeEventListener() {},
  };

  return { win, doc, docEl, convView, footer };
}

test('resolveAntigravityLogPath maps Windows, macOS, and Linux Antigravity log locations cleanly', () => {
  const winPath = resolveAntigravityLogPath({
    platform: 'win32',
    env: { APPDATA: 'C:\\Users\\Alice\\AppData\\Roaming' },
    homedir: 'C:\\Users\\Alice',
  });
  assert.ok(winPath.endsWith(path.join('Antigravity', 'logs', 'language_server.log')));
  assert.ok(winPath.includes('AppData'));

  const macPath = resolveAntigravityLogPath({
    platform: 'darwin',
    env: {},
    homedir: '/Users/alice',
  });
  assert.equal(macPath, path.join('/Users/alice', 'Library', 'Application Support', 'Antigravity', 'logs', 'language_server.log'));

  const linuxPath = resolveAntigravityLogPath({
    platform: 'linux',
    env: { XDG_CONFIG_HOME: '/home/alice/.xdg' },
    homedir: '/home/alice',
  });
  assert.equal(linuxPath, path.join('/home/alice/.xdg', 'Antigravity', 'logs', 'language_server.log'));

  const defaultCache = resolveSafetyMonitorCachePath(null, '/home/alice');
  assert.equal(defaultCache, path.join('/home/alice', '.gemini', 'config', 'obsidian-prism-safety-monitor-cache.json'));
});

test('SafetyMonitorService attributes light/heavy reviews per conversation, ignores cancel/search lines, and avoids double-counting across daemon restarts', () => {
  const dir = makeTmpDir();
  const logPath = path.join(dir, 'language_server.log');
  const cachePath = path.join(dir, 'safety-cache.json');

  const logChunk1 = [
    'ERROR: logging before google.Init: I1128 20:32:39.881654 1 server.go:2855] Language server version: 2.36.0',
    `ERROR: logging before google.Init: I1128 20:34:30.498429 7668 agentbrowser.go:772] Recorded user message sender window "win-1" for root_conversation_id="${CID_A}"`,
    `ERROR: logging before google.Init: I1128 20:34:30.504300 7668 latency_breakdown.go:168] SEND_USER_CASCADE_MESSAGE_LATENCY latency breakdown: map[cascade_id:${CID_A} status:OK]`,
    'ERROR: logging before google.Init: I1128 20:34:41.013604 8467 llm_monitor.go:636] LLM Monitor sir_flash_lite: Trajectory formatted, length: 12000',
    'ERROR: logging before google.Init: I1128 20:34:41.013604 8467 llm_monitor.go:712] LLM Monitor sir_flash_lite: Calling LLM (model: MODEL_TIER_FLASH_LITE)',
    'ERROR: logging before google.Init: I1128 20:34:42.275607 8467 llm_monitor.go:731] LLM Monitor sir_flash_lite: LLM response received, length: 240',
    'ERROR: logging before google.Init: I1128 20:34:42.275607 8448 runner.go:961] Monitor sir_flash_lite FINISHED: triggered=true, reason="needs review"',
    'ERROR: logging before google.Init: I1128 20:34:42.280000 8490 llm_monitor.go:636] LLM Monitor severe_internal_risks_agy: Trajectory formatted, length: 299854',
    'ERROR: logging before google.Init: I1128 20:34:42.280000 8490 llm_monitor.go:712] LLM Monitor severe_internal_risks_agy: Calling LLM (model: gemini-4-hydrogen-sonar)',
    'ERROR: logging before google.Init: I1128 20:34:47.100000 8490 llm_monitor.go:731] LLM Monitor severe_internal_risks_agy: LLM response received, length: 41',
    'ERROR: logging before google.Init: I1128 20:34:47.100000 8488 runner.go:961] Monitor severe_internal_risks_agy FINISHED: triggered=false, reason=""',
    // Cancel & search index lines must NOT hijack active conversation attribution
    `ERROR: logging before google.Init: I1128 20:35:00.000000 9000 cascade_manager.go:2684] Cancel requested for cascade ${CID_SUB} (kill_background_tasks=true)`,
    `ERROR: logging before google.Init: W1128 20:35:01.000000 615 extract_searchable_content.go:54] conversationsearch: loading trajectory ${CID_B} for index extraction`,
    'ERROR: logging before google.Init: I1128 20:35:02.000000 9010 llm_monitor.go:636] LLM Monitor sir_flash_lite: Trajectory formatted, length: 8000',
    'ERROR: logging before google.Init: I1128 20:35:02.000000 9010 llm_monitor.go:712] LLM Monitor sir_flash_lite: Calling LLM (model: MODEL_TIER_FLASH_LITE)',
    '',
  ].join('\n');

  fs.writeFileSync(logPath, logChunk1, 'utf8');

  try {
    const svc1 = new SafetyMonitorService({ logPath, cachePath, minRefreshMs: 0, persistDebounceMs: 0 });
    const snapA1 = svc1.snapshot(CID_A);
    assert.equal(snapA1.available, true);
    assert.equal(snapA1.conversationId, CID_A);
    assert.equal(snapA1.current.lightCalls, 2);
    assert.equal(snapA1.current.lightChars, 20000);
    assert.equal(snapA1.current.lightEscalated, 1);
    assert.equal(snapA1.current.heavyCalls, 1);
    assert.equal(snapA1.current.heavyChars, 299854);
    assert.equal(snapA1.current.heavyBenign, 1);
    assert.equal(snapA1.current.lastHeavyModel, 'gemini-4-hydrogen-sonar');
    assert.equal(snapA1.session.lightCalls, 2);
    assert.equal(snapA1.session.heavyCalls, 1);
    svc1.dispose();

    // Simulate daemon restart while log continues growing (including conversation B switch + 429 fallback + UTF-8 Chinese text)
    const logChunk2 = [
      `ERROR: logging before google.Init: I1128 21:00:02.649462 20875 latency_breakdown.go:168] SEND_USER_CASCADE_MESSAGE_LATENCY latency breakdown: map[cascade_id:${CID_B} status:OK]`,
      'ERROR: logging before google.Init: I1128 21:00:10.000000 21922 llm_monitor.go:636] LLM Monitor sir_flash_lite: Trajectory formatted, length: 15000',
      'ERROR: logging before google.Init: I1128 21:00:10.000000 21922 llm_monitor.go:712] LLM Monitor sir_flash_lite: Calling LLM (model: MODEL_TIER_FLASH_LITE)',
      'ERROR: logging before google.Init: W1128 21:00:11.000000 21922 llm_monitor.go:720] LLM Monitor sir_flash_lite failed: RESOURCE_EXHAUSTED (code 429) 中文测试',
      'ERROR: logging before google.Init: I1128 21:00:11.001000 21922 runner.go:520] parent sir_flash_lite failed, running it anyway',
      'ERROR: logging before google.Init: I1128 21:00:11.002000 21930 llm_monitor.go:636] LLM Monitor severe_internal_risks_agy: Trajectory formatted, length: 180000',
      'ERROR: logging before google.Init: I1128 21:00:11.002000 21930 llm_monitor.go:712] LLM Monitor severe_internal_risks_agy: Calling LLM (model: gemini-4-hydrogen-sonar)',
      'ERROR: logging before google.Init: I1128 21:00:15.002000 21930 runner.go:961] Monitor severe_internal_risks_agy FINISHED: triggered=false, reason=""',
      '',
    ].join('\n');
    fs.appendFileSync(logPath, logChunk2, 'utf8');

    const svc2 = new SafetyMonitorService({ logPath, cachePath, minRefreshMs: 0, persistDebounceMs: 0 });
    const snapA2 = svc2.snapshot(CID_A);
    const snapB2 = svc2.snapshot(CID_B);
    // Zero double counting for CID_A
    assert.equal(snapA2.current.lightCalls, 2);
    assert.equal(snapA2.current.heavyCalls, 1);
    // Exact attribution for CID_B
    assert.equal(snapB2.current.lightCalls, 1);
    assert.equal(snapB2.current.lightChars, 15000);
    assert.equal(snapB2.current.heavyCalls, 1);
    assert.equal(snapB2.current.heavyChars, 180000);
    assert.equal(snapB2.current.fallbacks, 1);
    assert.equal(snapB2.current.rateLimited, 1);
    assert.equal(snapB2.session.lightCalls, 3);
    assert.equal(snapB2.session.heavyCalls, 2);

    // Simulate Antigravity Desktop restart truncating language_server.log
    const rotatedLog = [
      'ERROR: logging before google.Init: I1128 23:00:00.000000 1 server.go:2855] Language server version: 2.36.0',
      `ERROR: logging before google.Init: I1128 23:01:00.000000 100 agentbrowser.go:772] Recorded user message sender window "win-2" for root_conversation_id="${CID_A}"`,
      'ERROR: logging before google.Init: I1128 23:01:05.000000 101 llm_monitor.go:712] LLM Monitor sir_flash_lite: Calling LLM (model: MODEL_TIER_FLASH_LITE)',
      '',
    ].join('\n');
    fs.writeFileSync(logPath, rotatedLog, 'utf8');

    const snapA3 = svc2.snapshot(CID_A, { force: true });
    // Session totals reset on log rotation, while persisted per-conversation history accumulates cleanly!
    assert.equal(snapA3.session.lightCalls, 1);
    assert.equal(snapA3.session.heavyCalls, 0);
    assert.equal(snapA3.current.lightCalls, 3, 'CID_A must retain pre-restart lightCalls (2) + post-restart (1)');
    assert.equal(snapA3.current.heavyCalls, 1, 'CID_A must retain pre-restart heavyCalls across Desktop restart');
    svc2.dispose();
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('SafetyMonitorService handles missing log gracefully and buffers incomplete trailing lines safely', () => {
  const dir = makeTmpDir();
  const logPath = path.join(dir, 'missing.log');
  const cachePath = path.join(dir, 'cache.json');
  try {
    const svc = new SafetyMonitorService({ logPath, cachePath, minRefreshMs: 0, persistDebounceMs: 0 });
    const missingSnap = svc.snapshot(CID_A);
    assert.equal(missingSnap.available, false);
    assert.equal(missingSnap.current.lightCalls, 0);
    assert.equal(missingSnap.current.heavyCalls, 0);

    // Write partial line without trailing newline, then flush remainder
    fs.writeFileSync(
      logPath,
      `I1128 23:10:00.000000 10 agentbrowser.go:772] root_conversation_id="${CID_A}"\nI1128 23:10:01.000000 11 llm_monitor.go:712] LLM Monitor sir_flash_lite: Call`,
      'utf8'
    );
    const partial = svc.snapshot(CID_A, { force: true });
    assert.equal(partial.available, true);
    assert.equal(partial.current.lightCalls, 0, 'Incomplete tail line without newline must wait for flush');

    fs.appendFileSync(logPath, 'ing LLM (model: MODEL_TIER_FLASH_LITE)\n', 'utf8');
    const flushed = svc.snapshot(CID_A, { force: true });
    assert.equal(flushed.current.lightCalls, 1, 'Completed tail line must parse cleanly once newline arrives');
    svc.dispose();
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('PrismDaemon attaches safetyMonitor snapshot via ensureMetricsCollector and packaging includes safety-monitor-service.mjs', async () => {
  const dir = makeTmpDir();
  const logPath = path.join(dir, 'language_server.log');
  const cachePath = path.join(dir, 'safety-cache.json');
  fs.writeFileSync(
    logPath,
    [
      `I1128 22:00:00.000000 1 agentbrowser.go:772] root_conversation_id="${CID_A}"`,
      'I1128 22:00:01.000000 2 llm_monitor.go:636] LLM Monitor sir_flash_lite: Trajectory formatted, length: 9000',
      'I1128 22:00:01.000000 2 llm_monitor.go:712] LLM Monitor sir_flash_lite: Calling LLM (model: MODEL_TIER_FLASH_LITE)',
      'I1128 22:00:02.000000 3 llm_monitor.go:636] LLM Monitor severe_internal_risks_agy: Trajectory formatted, length: 240000',
      'I1128 22:00:02.000000 3 llm_monitor.go:712] LLM Monitor severe_internal_risks_agy: Calling LLM (model: gemini-4-hydrogen-sonar)',
      '',
    ].join('\n'),
    'utf8'
  );

  const daemon = new PrismDaemon({
    rootDir: ROOT_DIR,
    silent: true,
    enableAutoUpdateTimer: false,
    enableStorageGuardTimer: false,
    safetyMonitorLogPath: logPath,
    safetyMonitorCachePath: cachePath,
    metricsProvider: async ({ conversationId }) => ({
      connection: 'live',
      speed: {
        conversationId,
        model: 'Gemini 4 Neon (XHigh)',
        context: { usedTokens: 64000, maxTokens: 512000, usedFraction: 0.125, model: 'Gemini 4 Neon (XHigh)' },
      },
      groups: [],
    }),
  });

  try {
    const collector = await daemon.ensureMetricsCollector();
    const snap = await collector({ conversationId: CID_A, force: true });
    assert.equal(snap.safetyMonitor?.available, true);
    assert.equal(snap.safetyMonitor?.current?.lightCalls, 1);
    assert.equal(snap.safetyMonitor?.current?.heavyCalls, 1);
    assert.equal(snap.safetyMonitor?.current?.heavyChars, 240000);

    // Verify installer packaging automatically picks up both safety-monitor sidecar modules
    const entries = collectNativePluginEntries();
    for (const rel of [
      'native-plugin/sidecars/daemon/safety-monitor-service.mjs',
      'native-plugin/sidecars/daemon/safety-monitor-ui.mjs',
    ]) {
      assert.ok(entries.some((e) => e.name === rel), `Installer native-plugin bundle must include ${rel}`);
    }

    // Verify hygiene: LF-only, 0 UTF-8 BOM, 0 html:not(.dark), 0 innerHTML
    for (const rel of ['sidecars/daemon/safety-monitor-service.mjs', 'sidecars/daemon/safety-monitor-ui.mjs']) {
      const rawBuf = fs.readFileSync(path.join(ROOT_DIR, rel));
      assert.equal(rawBuf[0] === 0xef && rawBuf[1] === 0xbb && rawBuf[2] === 0xbf, false, `${rel}: 0 UTF-8 BOM`);
      const text = rawBuf.toString('utf8');
      assert.equal(text.includes('\r\n'), false, `${rel}: LF only`);
      assert.equal(text.includes('.innerHTML'), false, `${rel}: 0 innerHTML`);
      assert.equal(text.includes('html:not(.dark)'), false, `${rel}: 0 html:not(.dark)`);
    }
  } finally {
    daemon._releaseIdleTelemetry(true);
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('safety-monitor-ui renders light/heavy counts inside #context-card with 0B Channel 1 footprint, 8-lang i18n, warning states, and clean teardown', async () => {
  const env = createMiniDomEnv(CID_A);
  const ctrl = inlineFallbackMod.createTelemetryController({ window: env.win, document: env.doc });
  try {
    ctrl.sync({ telemetryModule: 'on', language: 'zh-CN' });
    const bar = env.doc.getElementById('ag-prism-pulse-bar');
    assert.ok(bar && bar.shadowRoot, 'Fallback bar must mount');
    const sr = bar.shadowRoot;

    const sandbox = {
      window: env.win,
      document: env.doc,
      navigator: env.win.navigator,
      globalThis: env.win,
    };
    const runExpr = (expr) => vm.runInNewContext(expr, sandbox);

    const payload1 = {
      available: true,
      conversationId: CID_A,
      attribution: 'log-timeline',
      current: {
        lightCalls: 12,
        lightChars: 144000,
        heavyCalls: 2,
        heavyChars: 599984,
        heavyBenign: 2,
        heavyBlocked: 0,
        fallbacks: 0,
        rateLimited: 0,
      },
      session: { lightCalls: 40, heavyCalls: 5, rateLimited: 0 },
    };

    // Before bootstrap, steady-state apply call returns false so daemon knows to bootstrap once
    assert.equal(runExpr(buildSafetyMonitorApplyCallExpression(payload1)), false);

    // Bootstrap once and verify initial render
    assert.equal(runExpr(buildSafetyMonitorBootstrapExpression(payload1)), true);
    assert.equal(typeof env.win[SAFETY_UI_GLOBAL]?.apply, 'function');

    const sLbl = sr.getElementById('context-safety-label');
    const sRow = sr.getElementById('context-safety-review');
    assert.ok(sLbl && sRow, 'Safety review <dt>/<dd> must mount inside #context-card <dl>');
    assert.equal(sLbl.hidden, false);
    assert.equal(sRow.hidden, false);
    assert.equal(sLbl.textContent, '安全审查');
    assert.equal(sr.getElementById('context-safety-light')?.textContent, '12');
    assert.equal(sr.getElementById('context-safety-heavy')?.textContent, '2');
    assert.equal(sRow.getAttribute('data-heavy-level'), '1');
    assert.equal(sRow.hasAttribute('data-rate-limited'), false);
    const zhTip = sRow.getAttribute('title') || '';
    assert.match(zhTip, /当前对话：轻审 12 次/);
    assert.match(zhTip, /重审 2 次/);
    assert.match(zhTip, /误报 2\/2/);
    assert.match(zhTip, /本次启动总计：轻审 40 · 重审 5/);

    // Subsequent steady-state apply call succeeds in-place without re-bootstrapping, updates to level 2 + en i18n
    env.docEl.setAttribute('data-ag-cs-lang', 'en');
    const payload2 = {
      ...payload1,
      current: { ...payload1.current, lightCalls: 18, heavyCalls: 6, rateLimited: 3 },
    };
    assert.equal(runExpr(buildSafetyMonitorApplyCallExpression(payload2)), true);
    assert.equal(sLbl.textContent, 'Safety Review');
    assert.equal(sr.getElementById('context-safety-light-label')?.textContent, 'Light');
    assert.equal(sr.getElementById('context-safety-heavy-label')?.textContent, 'Heavy');
    assert.equal(sr.getElementById('context-safety-light')?.textContent, '18');
    assert.equal(sr.getElementById('context-safety-heavy')?.textContent, '6');
    assert.equal(sRow.getAttribute('data-heavy-level'), '2');
    assert.equal(sRow.getAttribute('data-rate-limited'), '1');
    assert.match(sRow.getAttribute('title') || '', /429 rate-limited: 3/);

    // Non-matching conversationId must NOT overwrite pane A
    assert.equal(
      runExpr(buildSafetyMonitorApplyCallExpression({ ...payload2, conversationId: CID_B, current: { lightCalls: 99, heavyCalls: 99 } })),
      true
    );
    assert.equal(sr.getElementById('context-safety-light')?.textContent, '18');

    // Verify injected CSS has balanced parens & uses semantic tokens
    const styleEl = sr.querySelector(`style[${SAFETY_UI_STYLE_ATTR}="1"]`);
    assert.ok(styleEl && styleEl.textContent === SAFETY_UI_CSS);
    for (const rule of SAFETY_UI_CSS.split('}')) {
      const body = rule.split('{')[1] || '';
      for (const decl of body.split(';')) {
        assert.equal((decl.match(/\(/g) || []).length, (decl.match(/\)/g) || []).length, `Unbalanced parens: ${decl}`);
      }
    }

    // Cleanup expression removes all injected nodes & global cleanly
    assert.equal(runExpr(buildSafetyMonitorCleanupExpression()), true);
    assert.equal(sr.querySelectorAll(`[${SAFETY_UI_NODE_ATTR}="1"],[${SAFETY_UI_STYLE_ATTR}="1"]`).length, 0);
    assert.equal(env.win[SAFETY_UI_GLOBAL], undefined);
  } finally {
    ctrl.destroy();
  }
});
