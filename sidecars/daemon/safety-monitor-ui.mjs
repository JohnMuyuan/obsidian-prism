// Obsidian Prism — On-demand Safety Review Counter UI inside #context-card (0 B in Channel 1)
// Piggybacks on __agPrismMetricsCall responses to inject/update per-conversation Stage 2 (light)
// and Stage 3 (heavy) safety-review counters inside the context popover ShadowRoot.
// Pure DOM API (0 innerHTML), 8-language i18n, dark/light theme tokens, multi-pane safe, 0 idle timers.

export const SAFETY_UI_GLOBAL = '__agPrismSafetyUi';
export const SAFETY_UI_STYLE_ATTR = 'data-ag-prism-safety-css';
export const SAFETY_UI_NODE_ATTR = 'data-ag-prism-safety';

function serializeSafeJson(val) {
  return JSON.stringify(val === undefined ? null : val).replace(/[<>/\u2028\u2029]/g, (ch) =>
    `\\u${ch.charCodeAt(0).toString(16).padStart(4, '0')}`
  );
}

export const SAFETY_UI_CSS = [
  ':host{--sr-wn:#f59e0b;--sr-er:#f87171}',
  ':host-context(html[data-ag-cs-theme="light"]),:host([data-pv-light="1"]){--sr-wn:#d97706;--sr-er:#dc2626}',
  '#context-card dl{align-items:center}',
  '#context-card dl.sr-dl{display:grid;grid-template-columns:auto 1fr;gap:4px 10px;align-items:center;margin:8px 0;font-size:11px}',
  '#context-card dd.sr-row,#context-card .sr-pill{display:inline-flex;align-items:center;gap:3px;font-variant-numeric:tabular-nums}',
  '#context-card dd.sr-row{margin:0;justify-content:flex-end;gap:4px;overflow:visible}',
  '#context-card dd.sr-row[hidden],#context-card dt[data-ag-prism-safety="1"][hidden]{display:none!important}',
  '#context-card .sr-pill>span{opacity:.72;font-weight:400}',
  '#context-card .sr-pill>strong{font-weight:600}',
  '#context-card .sr-sep{opacity:.38}',
  '#context-card .sr-row[data-heavy-level="1"]{--sr-c:var(--sr-wn)}',
  '#context-card .sr-row[data-heavy-level="2"]{--sr-c:var(--sr-er)}',
  '#context-card .sr-row:not([data-heavy-level="0"]) .sr-heavy{padding:0 5px;border-radius:999px;color:var(--sr-c);background:color-mix(in srgb,var(--sr-c) 15%,transparent);border:1px solid color-mix(in srgb,var(--sr-c) 36%,transparent)}',
  '#context-card .sr-row:not([data-heavy-level="0"]) .sr-heavy>span{opacity:.92}',
].join('');

const I18N_ROWS = {
  'zh-CN': ['安全审查', '轻审', '重审'],
  'zh-TW': ['安全審查', '輕審', '重審'],
  en: ['Safety Review', 'Light', 'Heavy'],
  ja: ['安全審査', '軽審査', '重審査'],
  ko: ['안전 심사', '경심사', '중심사'],
  es: ['Revisión', 'Ligera', 'Pesada'],
  fr: ['Audit', 'Léger', 'Lourd'],
  de: ['Prüfung', 'Leicht', 'Schwer'],
  tr: ['Denetim', 'Hafif', 'Ağır'],
};

/**
 * Builds a small steady-state apply call (~150 B) that returns true when the helper is already installed.
 */
export function buildSafetyMonitorApplyCallExpression(safetyMonitor) {
  return `(window.${SAFETY_UI_GLOBAL} && typeof window.${SAFETY_UI_GLOBAL}.apply === 'function' ? window.${SAFETY_UI_GLOBAL}.apply(${serializeSafeJson(safetyMonitor)}) : false)`;
}

/**
 * Builds the lazy one-time bootstrap expression (0 B in Channel 1) and immediately applies the initial snapshot.
 */
export function buildSafetyMonitorBootstrapExpression(initialSnapshot = null) {
  const cfg = serializeSafeJson({
    globalKey: SAFETY_UI_GLOBAL,
    styleAttr: SAFETY_UI_STYLE_ATTR,
    nodeAttr: SAFETY_UI_NODE_ATTR,
    css: SAFETY_UI_CSS,
    i18n: I18N_ROWS,
    initial: initialSnapshot,
  });

  return `((cfg) => {
    try {
      if (typeof window === 'undefined' || typeof document === 'undefined') return false;
      const HOST_SEL = '#ag-prism-pulse-bar,[data-ag-prism-pulse-bar],[data-ag-prism-fallback="1"],#ag-pulse-status-bar,[data-ag-pulse-bar="true"]';
      const GUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

      const normLang = (raw) => {
        let v = String(raw || '').trim();
        if (!v || v.toLowerCase() === 'auto') {
          v = String(navigator?.languages?.[0] || navigator?.language || '').trim();
        }
        const s = v.toLowerCase().replace(/_/g, '-');
        if (!s || s === 'auto') return 'en';
        if (s === 'yue' || s.startsWith('yue-') || s === 'zh-yue' || s.includes('cantonese')) return 'zh-CN';
        if (/^zh-(tw|hant|hk|mo)/.test(s) || s === 'tw' || s === 'hant') return 'zh-TW';
        if (/^zh/.test(s)) return 'zh-CN';
        if (/^(ja|jp)/.test(s) || s === 'japanese') return 'ja';
        if (/^(ko|kr)/.test(s) || s === 'korean') return 'ko';
        if (/^es/.test(s) || s === 'spanish') return 'es';
        if (/^fr/.test(s) || s === 'french') return 'fr';
        if (/^de/.test(s) || s === 'german') return 'de';
        if (/^tr/.test(s) || s === 'turkish') return 'tr';
        return 'en';
      };

      const curLang = () => normLang(document.documentElement?.getAttribute?.('data-ag-cs-lang'));

      const fmtTok = (n) => {
        if (typeof n !== 'number' || !Number.isFinite(n) || n < 0) return '—';
        if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\\.0$/, '') + 'M';
        if (n >= 1e3) return Math.round(n / 1e3) + 'K';
        return String(Math.round(n));
      };

      const fmtTip = (cur, ses, row, lang) => {
        const lc = Number(cur?.lightCalls) || 0;
        const lch = Number(cur?.lightChars) || 0;
        const hc = Number(cur?.heavyCalls) || 0;
        const hch = Number(cur?.heavyChars) || 0;
        const hb = Number(cur?.heavyBenign) || 0;
        const fin = hb + (Number(cur?.heavyBlocked) || 0);
        const fb = Number(cur?.fallbacks) || 0;
        const rl = (Number(cur?.rateLimited) || 0) || (Number(ses?.rateLimited) || 0);
        const slc = Number(ses?.lightCalls) || 0;
        const shc = Number(ses?.heavyCalls) || 0;
        const tw = lang === 'zh-TW';
        const zh = tw || lang === 'zh-CN';
        const det = (ch, extra) => {
          if (!(ch > 0)) return '';
          const tok = fmtTok(Math.round(ch / 3.6));
          const chs = fmtTok(ch);
          return zh ? '（' + (tw ? '約 ' : '约 ') + tok + ' tok / ' + chs + ' 字' + (extra || '') + '）'
            : ' (~' + tok + ' tok / ' + chs + ' chars' + (extra || '') + ')';
        };
        const fp = fin > 0 ? (zh ? '，' + (tw ? '誤報 ' : '误报 ') + hb + '/' + fin : ', ' + hb + '/' + fin + ' benign') : '';
        let out = zh
          ? (tw ? '目前對話' : '当前对话') + '：' + row[1] + ' ' + lc + ' 次' + det(lch) + ' · ' + row[2] + ' ' + hc + ' 次' + det(hch, fp)
          : row[0] + ': ' + row[1] + ' ' + lc + det(lch) + ' · ' + row[2] + ' ' + hc + det(hch, fp);
        if (slc > lc || shc > hc) {
          out += zh
            ? '｜' + (tw ? '本次啟動總計' : '本次启动总计') + '：' + row[1] + ' ' + slc + ' · ' + row[2] + ' ' + shc
            : ' | Session: ' + row[1] + ' ' + slc + ' · ' + row[2] + ' ' + shc;
        }
        if (fb > 0) out += zh ? '｜' + (tw ? '預檢失敗兜底 ' : '预检失败兜底 ') + fb + ' 次' : ' | Fallback ' + fb;
        if (rl > 0) out += zh ? '｜429 限流 ' + rl + ' 次' : ' | 429 rate-limited: ' + rl;
        return out;
      };

      const isVisibleHost = (h) => Boolean(
        h &&
        h.shadowRoot &&
        h.isConnected !== false &&
        h.getAttribute?.('data-ag-prism-hidden') !== '1' &&
        h.getAttribute?.('data-layout') !== 'blocked' &&
        h.style?.display !== 'none'
      );

      const hostCid = (h) => {
        try {
          const direct = h?.closest?.('[data-cascade-id]')?.getAttribute?.('data-cascade-id');
          if (direct && GUID_RE.test(direct)) return direct.toLowerCase();
          const cv = h?.closest?.('[data-testid="conversation-view"]');
          const nested = cv?.getAttribute?.('data-cascade-id') || cv?.querySelector?.('[data-cascade-id]')?.getAttribute?.('data-cascade-id');
          if (nested && GUID_RE.test(nested)) return nested.toLowerCase();
        } catch {}
        return null;
      };

      const pickHosts = (cid) => {
        const all = Array.from(document.querySelectorAll(HOST_SEL)).filter(isVisibleHost);
        if (!all.length) return [];
        if (cid) {
          const norm = String(cid).toLowerCase();
          const matched = all.filter((h) => hostCid(h) === norm);
          if (matched.length) return matched;
          const m = String(window.location?.pathname || '').match(/\\/c\\/([0-9a-f-]{36})/i);
          if (m && m[1].toLowerCase() === norm) return [all[0]];
          if (all.length === 1 && !hostCid(all[0])) return all;
          return [];
        }
        return all.length === 1 ? all : [];
      };

      const mk = (tag, attrs, kids) => {
        const el = document.createElement(tag);
        if (attrs) {
          for (const [k, v] of Object.entries(attrs)) {
            if (v == null) continue;
            if (k === 'text') el.textContent = String(v);
            else if (k === 'cls') el.className = String(v);
            else if (k === 'hidden') el.hidden = Boolean(v);
            else el.setAttribute(k, String(v));
          }
        }
        if (kids) for (const c of kids) if (c) el.appendChild(c);
        return el;
      };

      const ensureNodes = (sr, card, row) => {
        if (!sr.querySelector('style[' + cfg.styleAttr + '="1"]')) {
          sr.appendChild(mk('style', { [cfg.styleAttr]: '1', text: cfg.css }));
        }
        let lbl = sr.getElementById('context-safety-label');
        let val = sr.getElementById('context-safety-review');
        if (lbl && val && card.contains(lbl) && card.contains(val)) return { lbl, val };

        const noI18n = {
          [cfg.nodeAttr]: '1',
          'data-ag-owned': '1',
          'data-ag-no-i18n': '',
          translate: 'no',
          'data-no-translate': 'true',
          'data-ag-localization-skip': 'true',
          'data-agy-no-translate': 'true',
          'data-antigravity-zh-skip': '1',
        };

        lbl = mk('dt', { id: 'context-safety-label', hidden: true, text: row[0], ...noI18n });
        val = mk('dd', { id: 'context-safety-review', cls: 'sr-row', hidden: true, 'data-heavy-level': '0', ...noI18n }, [
          mk('span', { cls: 'sr-pill sr-light' }, [
            mk('span', { id: 'context-safety-light-label', text: row[1] }),
            mk('strong', { id: 'context-safety-light', text: '0' }),
          ]),
          mk('span', { cls: 'sr-sep', 'aria-hidden': 'true', text: '·' }),
          mk('span', { cls: 'sr-pill sr-heavy' }, [
            mk('span', { id: 'context-safety-heavy-label', text: row[2] }),
            mk('strong', { id: 'context-safety-heavy', text: '0' }),
          ]),
        ]);

        const modelDd = sr.getElementById('context-model');
        let dl = modelDd?.closest?.('dl') || card.querySelector('dl');
        if (!dl) {
          dl = mk('dl', { cls: 'sr-dl', ...noI18n });
          const anchor = card.querySelector('[data-ag-pulse-quotas="1"],.card-language,#context-note');
          if (anchor && anchor.parentNode === card) card.insertBefore(dl, anchor);
          else card.appendChild(dl);
        }
        dl.appendChild(lbl);
        dl.appendChild(val);
        return { lbl, val };
      };

      const renderIntoHost = (host, sm) => {
        const sr = host?.shadowRoot;
        const card = sr?.getElementById?.('context-card');
        if (!sr || !card) return false;
        const lang = curLang();
        const row = cfg.i18n[lang] || cfg.i18n.en;
        const { lbl, val } = ensureNodes(sr, card, row);
        if (!sm || !sm.available) {
          lbl.hidden = true;
          val.hidden = true;
          return true;
        }
        const cur = sm.current || {};
        const lc = Number(cur.lightCalls) || 0;
        const hc = Number(cur.heavyCalls) || 0;
        const rl = Number(cur.rateLimited) || 0;
        lbl.hidden = false;
        val.hidden = false;
        if (lbl.textContent !== row[0]) lbl.textContent = row[0];
        const lLbl = sr.getElementById('context-safety-light-label');
        const hLbl = sr.getElementById('context-safety-heavy-label');
        const lCnt = sr.getElementById('context-safety-light');
        const hCnt = sr.getElementById('context-safety-heavy');
        if (lLbl && lLbl.textContent !== row[1]) lLbl.textContent = row[1];
        if (hLbl && hLbl.textContent !== row[2]) hLbl.textContent = row[2];
        if (lCnt && lCnt.textContent !== String(lc)) lCnt.textContent = String(lc);
        if (hCnt && hCnt.textContent !== String(hc)) hCnt.textContent = String(hc);
        const hl = hc >= 5 || rl > 0 ? '2' : hc > 0 ? '1' : '0';
        if (val.getAttribute('data-heavy-level') !== hl) val.setAttribute('data-heavy-level', hl);
        if (rl > 0) val.setAttribute('data-rate-limited', '1');
        else val.removeAttribute('data-rate-limited');
        const tip = fmtTip(cur, sm.session, row, lang);
        if (val.getAttribute('title') !== tip) {
          val.setAttribute('title', tip);
          lbl.setAttribute('title', tip);
        }
        return true;
      };

      const api = {
        apply(sm) {
          if (!sm || typeof sm !== 'object') return true;
          const hosts = pickHosts(sm.conversationId || null);
          for (let i = 0; i < hosts.length; i++) renderIntoHost(hosts[i], sm);
          return true;
        },
        destroy() {
          try {
            const all = Array.from(document.querySelectorAll(HOST_SEL));
            for (let i = 0; i < all.length; i++) {
              const sr = all[i]?.shadowRoot;
              if (!sr) continue;
              const nodes = sr.querySelectorAll('[' + cfg.nodeAttr + '="1"],[' + cfg.styleAttr + '="1"]');
              for (let j = 0; j < nodes.length; j++) nodes[j].remove();
            }
          } catch {}
          try {
            if (window[cfg.globalKey] === api) delete window[cfg.globalKey];
          } catch {}
        },
      };

      window[cfg.globalKey] = api;
      if (cfg.initial) api.apply(cfg.initial);
      return true;
    } catch {
      return false;
    }
  })(${cfg})`;
}

export function buildSafetyMonitorCleanupExpression() {
  return `(() => { try { window.${SAFETY_UI_GLOBAL}?.destroy?.(); return true; } catch { return false; } })()`;
}

export async function dispatchMetricsReplyWithSafetyMonitor({ entry, executionContextId, resolveExpr, rawSm, sendFireAndForgetEval }) {
  if (rawSm && rawSm.available) {
    const expr = `(() => { ${resolveExpr}; return ${buildSafetyMonitorApplyCallExpression(rawSm)}; })()`;
    const evalParams = { expression: expr, returnByValue: true };
    if (typeof executionContextId === 'number' && executionContextId > 0) evalParams.contextId = executionContextId;
    const evalRes = await entry.session.send('Runtime.evaluate', evalParams).catch(() => null);
    if (evalRes?.result?.value !== true && !entry.session?.closed) {
      const bootParams = { expression: buildSafetyMonitorBootstrapExpression(rawSm), returnByValue: true };
      if (typeof executionContextId === 'number' && executionContextId > 0) bootParams.contextId = executionContextId;
      await entry.session.send('Runtime.evaluate', bootParams).catch(() => {});
    }
    return;
  }
  await sendFireAndForgetEval(entry.session, resolveExpr, executionContextId);
}
