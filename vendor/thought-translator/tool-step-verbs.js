// Obsidian Prism — Static Tool-Step Action Verbs & v2.35 Collapsible Body Resolver
// Pure browser module prepended before thought-client.js by Channel 5 (src/channels/builders-addons.cjs).
(function (root) {
  'use strict';
  const W = root || (typeof window !== 'undefined' ? window : globalThis);
  if (!W) return;

  // Exact standalone Antigravity tool-step action verb prefixes (0 API cost, 0ms replace, full undo tracking)
  const TOOL_STEP_VERB_KEYS = Object.freeze([
    'Analyzed',
    'Searched',
    'Ran',
    'Running',
    'Edited',
    'Viewed',
    'Explored',
    'Created',
    'Updated',
    'Deleted',
    'Listed',
    'Checked',
    'Read',
    'Killed',
    'Posted',
    'Waiting',
    'Asking',
  ]);

  const TOOL_STEP_VERB_LOCALES = Object.freeze({
    'zh-CN': '已分析|已搜索|已运行|正在运行|已编辑|已查看|已探索|已创建|已更新|已删除|已列出|已检查|已读取|已终止|已发布|等待中|正在询问',
    'zh-TW': '已分析|已搜尋|已執行|執行中|已編輯|已檢視|已探索|已建立|已更新|已刪除|已列出|已檢查|已讀取|已終止|已發佈|等待中|正在詢問',
    ja: '分析済み|検索済み|実行済み|実行中|編集済み|閲覧済み|探索済み|作成済み|更新済み|削除済み|一覧取得|確認済み|読込済み|終了済み|投稿済み|待機中|質問中',
    ko: '분석함|검색함|실행함|실행 중|편집함|조회함|탐색함|생성함|업데이트함|삭제함|목록 조회|확인함|읽음|종료함|게시함|대기 중|질문 중',
    es: 'Analizado|Buscado|Ejecutado|Ejecutando|Editado|Visto|Explorado|Creado|Actualizado|Eliminado|Listado|Verificado|Leído|Detenido|Publicado|Esperando|Preguntando',
    fr: 'Analysé|Recherché|Exécuté|Exécution|Modifié|Consulté|Exploré|Créé|Mis à jour|Supprimé|Listé|Vérifié|Lu|Arrêté|Publié|En attente|Demande',
    de: 'Analysiert|Gesucht|Ausgeführt|Läuft|Bearbeitet|Angesehen|Erkundet|Erstellt|Aktualisiert|Gelöscht|Aufgelistet|Geprüft|Gelesen|Beendet|Gepostet|Wartet|Fragt',
    tr: 'İncelendi|Arandı|Çalıştırıldı|Çalışıyor|Düzenlendi|Görüntülendi|Keşfedildi|Oluşturuldu|Güncellendi|Silindi|Listelendi|Kontrol edildi|Okundu|Sonlandırıldı|Gönderildi|Bekleniyor|Soruluyor',
  });

  const TOOL_STEP_VERB_MAP = Object.create(null);
  for (const lk of Object.keys(TOOL_STEP_VERB_LOCALES)) {
    const vals = TOOL_STEP_VERB_LOCALES[lk].split('|');
    const m = Object.create(null);
    for (let i = 0; i < TOOL_STEP_VERB_KEYS.length; i++) {
      m[TOOL_STEP_VERB_KEYS[i].toLowerCase()] = vals[i];
    }
    TOOL_STEP_VERB_MAP[lk] = m;
  }

  function normalizeVerbLang(raw) {
    const s = String(raw || '').trim().toLowerCase().replace(/_/g, '-');
    if (!s || s === 'auto') return '';
    if (s === 'zh-tw' || s === 'zh-hk' || s === 'zh-mo' || s.startsWith('zh-hant')) return 'zh-TW';
    if (s === 'zh-cn' || s === 'zh' || s === 'yue' || s === 'zh-yue' || s.startsWith('zh-hans')) return 'zh-CN';
    if (s === 'ja' || s.startsWith('ja-')) return 'ja';
    if (s === 'ko' || s.startsWith('ko-')) return 'ko';
    if (s === 'es' || s.startsWith('es-')) return 'es';
    if (s === 'fr' || s.startsWith('fr-')) return 'fr';
    if (s === 'de' || s.startsWith('de-')) return 'de';
    if (s === 'tr' || s.startsWith('tr-') || s === 'turkish' || s === 'türkçe' || s === 'turkce') return 'tr';
    if (s === 'en' || s.startsWith('en-')) return 'en';
    return '';
  }

  function lookupStaticToolVerb(trimmed, targetLang) {
    if (!trimmed || trimmed.length < 3 || trimmed.length > 14 || /\s/.test(trimmed)) return null;
    const tl = normalizeVerbLang(targetLang);
    const map = tl ? TOOL_STEP_VERB_MAP[tl] : null;
    if (!map) return null;
    return map[trimmed.toLowerCase()] || null;
  }

  function ga(el, k) {
    return el && typeof el.getAttribute === 'function' ? el.getAttribute(k) : null;
  }

  function hasAttr(el, k) {
    if (!el) return false;
    return typeof el.hasAttribute === 'function' ? el.hasAttribute(k) : ga(el, k) !== null;
  }

  function nextSib(el) {
    return el ? el.nextElementSibling || null : null;
  }

  function parEl(el) {
    return el ? el.parentElement || null : null;
  }

  function isProseBoundaryEl(el) {
    if (!el || el.nodeType !== 1) return false;
    const tid = ga(el, 'data-testid') || '';
    if (tid === 'planner-response-text' || tid === 'user-message-bubble') return true;
    if (hasAttr(el, 'data-markdown-root')) return true;
    const cls = el.classList;
    if (cls && (cls.contains('prose') || cls.contains('markdown-body') || cls.contains('rendered-markdown'))) return true;
    return false;
  }

  function findToolCollapsibleBody(trig) {
    if (!trig) return null;
    const direct = nextSib(trig);
    if (direct && String(direct.tagName || '').toUpperCase() === 'DIV' && !isProseBoundaryEl(direct)) {
      return direct;
    }
    // Antigravity v2.35 may place [data-testid="step-plan-chip"] alongside worked-for-collapsible inside a flex header wrapper.
    let sib = direct ? nextSib(direct) : null;
    while (sib) {
      if (String(sib.tagName || '').toUpperCase() === 'DIV' && !isProseBoundaryEl(sib)) return sib;
      sib = nextSib(sib);
    }
    const parent = parEl(trig);
    if (parent && String(parent.tagName || '').toUpperCase() === 'DIV' && !isProseBoundaryEl(parent)) {
      const pNext = nextSib(parent);
      if (pNext && String(pNext.tagName || '').toUpperCase() === 'DIV' && !isProseBoundaryEl(pNext) && !hasAttr(pNext, 'data-step-index')) {
        return pNext;
      }
    }
    return null;
  }

  const VP_RUN_SEL =
    '[data-testid="input-cancel-button"],[data-testid="stop-button"],[data-testid="cancel-button"],[data-testid="agent-loading"],button[data-tooltip-id="input-send-button-cancel-tooltip"],[data-testid="thinking-collapsible-trigger"][data-op-thought-state="streaming"],[data-testid="thinking-collapsible-trigger"][data-ag-cs-spark-streaming="1"],.animate-shimmer-text';
  const USER_SCROLL_GRACE_MS = 480;
  const RICH_PROSE_SKIP_TAGS = new Set('PRE,TABLE,IMG,IFRAME,FORM,INPUT,TEXTAREA,SELECT,VIDEO,AUDIO,CANVAS'.split(','));

  function createClientExt(a) {
    const [
      win, K_ST, K_CN, A_EXP, A_PRP, A_RDY, A_SIG, FINISH_GATE_MS, QUIET_GATE_MS, INFLIGHT_TTL_MS,
      getA, setA, pEl, nSib, isConn, nowMs, getRafFn, getCafFn, getMode, getTrTool, getConvRoot,
      setOffscreen, trackedStreamingTriggers, panelMeta, inflightBySig, getBridge, queryTriggers,
      resolveActiveLang, normalizeLangCode, countScripts, isOvOrIgn, isHiddenByAnc, probeVpBand,
      extractPanelInfo, cleanPanelAttrs, sigFromBody, scheduleScan, findCachedByBody,
      renderTranslatedText, isSigInCooldown, bindPanelToInflight, startOrJoinTranslation,
    ] = a;
    const S_VP = '[data-testid="autoscroll-viewport"]', S_CV = '[data-testid="conversation-view"]', D_TID = 'data-testid';
    let vpFollowMap = new WeakMap(), followGuardBound = false, vpPointerDrag = false, lastVpUserGestureAt = -1e9, lastThoughtCollapseAt = -1e9, autoFollowHealCount = 0;
    const vpFollowRafs = new Set(), vpFollowTimers = new Set();
    const getVpMaxScroll = (vp) => Math.max(0, (vp?.scrollHeight || 0) - (vp?.clientHeight || 0));
    const findVpFromEl = (el) => {
      if (!el) return null;
      if (el.nodeType === 1 && getA(el, D_TID) === 'autoscroll-viewport') return el;
      const t = el.nodeType === 1 ? el : pEl(el);
      return t?.closest ? (t.closest(S_VP) || t.closest(S_CV)?.querySelector?.(S_VP) || null) : null;
    };
    const findActiveVp = (h) => {
      const f = findVpFromEl(h); if (f) return f;
      const r = getConvRoot();
      return (isConn(r) && r.querySelector?.(S_VP)) || (typeof document !== 'undefined' && document.querySelector?.(S_VP)) || null;
    };
    const getVpFollowRec = (vp) => {
      let rec = vpFollowMap.get(vp);
      if (!rec) {
        const max = getVpMaxScroll(vp), top = typeof vp.scrollTop === 'number' ? vp.scrollTop : 0, near = max - top <= 72;
        rec = { pinned: near, detached: !near, prevTop: top, prevMax: max, lastNearAt: near ? nowMs() : -1e9, rafId: 0, timerId: null };
        vpFollowMap.set(vp, rec);
      }
      return rec;
    };
    const isConvActivelyRunning = (vp) => {
      if (trackedStreamingTriggers.size > 0 || nowMs() - lastThoughtCollapseAt <= 2500) return true;
      const cr = getConvRoot(), root = vp?.closest?.(S_CV) || (isConn(cr) ? cr : null) || vp;
      try { return Boolean(root?.querySelector?.(VP_RUN_SEL)); } catch (_) { return false; }
    };
    const isInsideInnerScrollable = (el, vp, dy) => {
      let cur = el?.nodeType === 1 ? el : pEl(el);
      while (cur && cur !== vp) {
        const prev = cur.previousElementSibling;
        if (prev && getA(prev, D_TID) === 'thinking-collapsible-trigger' && getA(prev, A_EXP) === 'true') return true;
        const sh = cur.scrollHeight || 0, ch = cur.clientHeight || 0;
        if (sh > ch + 2) {
          let sc = false;
          try {
            const cls = String(getA(cur, 'class') || cur.className || '');
            sc = cls.includes('overflow-y-auto') || cls.includes('overflow-y-scroll') || cls.includes('overflow-auto') || /^(?:auto|scroll|overlay)$/.test(win.getComputedStyle?.(cur)?.overflowY || '');
          } catch (_) {}
          if (sc) { const st = cur.scrollTop || 0; if ((dy < 0 && st > 1) || (dy > 0 && st < sh - ch - 1)) return true; }
        }
        cur = pEl(cur);
      }
      return false;
    };
    const setDetached = (el, det) => {
      const vp = findActiveVp(el); if (!vp) return;
      const rec = getVpFollowRec(vp); rec.detached = det; rec.pinned = !det; if (!det) rec.lastNearAt = nowMs();
    };
    const scheduleVpFollowHeal = (vp, rec) => {
      if (!vp || !rec || rec.rafId || rec.timerId) return;
      const runHeal = () => {
        if (rec.rafId) { vpFollowRafs.delete(rec.rafId); rec.rafId = 0; }
        if (rec.timerId) { vpFollowTimers.delete(rec.timerId); rec.timerId = null; }
        if (getMode() === 'off' || !isConn(vp)) return;
        const now = nowMs();
        if (rec.detached || !rec.pinned || vpPointerDrag || now - lastVpUserGestureAt <= USER_SCROLL_GRACE_MS || !isConvActivelyRunning(vp)) return;
        const nextMax = getVpMaxScroll(vp), curTop = typeof vp.scrollTop === 'number' ? vp.scrollTop : 0;
        if (nextMax - curTop > 2) { vp.scrollTop = rec.prevTop = rec.prevMax = nextMax; rec.lastNearAt = now; autoFollowHealCount += 1; }
      };
      const raf = getRafFn();
      if (raf) { const id = raf(runHeal); rec.rafId = id; vpFollowRafs.add(id); }
      else { const t = setTimeout(runHeal, 16); t?.unref?.(); rec.timerId = t; vpFollowTimers.add(t); }
    };
    const reconcileVpFollow = (hintEl, forceCheck = false) => {
      const vp = findActiveVp(hintEl); if (!vp || !isConn(vp) || typeof vp.scrollTop !== 'number') return;
      const rec = getVpFollowRec(vp), now = nowMs(), top = vp.scrollTop || 0, max = getVpMaxScroll(vp), gap = max - top;
      if (vpPointerDrag || now - lastVpUserGestureAt <= USER_SCROLL_GRACE_MS) { rec.prevTop = top; rec.prevMax = max; return; }
      if (rec.pinned && !rec.detached && isConvActivelyRunning(vp)) {
        if (gap > 4 || (forceCheck && (gap > 2 || vp[K_ST]?.overflowAnchor === 'auto'))) scheduleVpFollowHeal(vp, rec);
        else if (gap <= 56) rec.lastNearAt = now;
      } else if (gap <= 56 && !rec.detached) { rec.pinned = true; rec.lastNearAt = now; }
      rec.prevTop = top; rec.prevMax = max;
    };
    const onVpWheel = (ev) => {
      if (getMode() === 'off') return;
      const dy = Number(ev?.deltaY || 0); if (!dy) return;
      const el = ev?.target?.nodeType === 1 ? ev.target : pEl(ev?.target), vp = findVpFromEl(el);
      if (!vp || isInsideInnerScrollable(el, vp, dy)) return;
      const now = nowMs(); lastVpUserGestureAt = now;
      const rec = getVpFollowRec(vp);
      if (dy < 0) { rec.detached = true; rec.pinned = false; }
      else if (getVpMaxScroll(vp) - (vp.scrollTop || 0) <= 72 + dy) { rec.detached = false; rec.pinned = true; rec.lastNearAt = now; }
    };
    const onVpPointerDown = (ev) => {
      if (getMode() === 'off') return;
      const el = ev?.target?.nodeType === 1 ? ev.target : pEl(ev?.target), vp = findVpFromEl(el);
      if (vp && (ev?.pointerType === 'touch' || el === vp || el?.closest?.('[data-testid="overlay-scrollbar"],[data-overlay-scrollbar-track]'))) { vpPointerDrag = true; lastVpUserGestureAt = nowMs(); }
    };
    const onVpPointerUp = () => { if (vpPointerDrag) { vpPointerDrag = false; lastVpUserGestureAt = nowMs(); } };
    const onVpClick = (ev) => {
      if (getMode() === 'off') return;
      const el = ev?.target?.nodeType === 1 ? ev.target : pEl(ev?.target);
      if (!el?.closest) return;
      if (el.closest('.ag-cs-nav-outline-item,[data-testid="conversation-navigator-turn"],[data-testid="conversation-navigator-group"],[data-testid="load-more-status-pill"]')) { setDetached(el, true); lastVpUserGestureAt = nowMs(); }
      else if (el.closest('.agy-scroll-bottom,[data-testid="scroll-to-bottom"],[data-testid="input-send-button"],[data-testid="send-button"]')) setDetached(el, false);
    };
    const onVpKeyDown = (ev) => {
      if (getMode() === 'off' || !ev?.key) return;
      const key = ev.key, el = ev?.target?.nodeType === 1 ? ev.target : pEl(ev?.target);
      if (ev.altKey && (key === 'ArrowUp' || key === 'ArrowDown')) { setDetached(el, true); lastVpUserGestureAt = nowMs(); return; }
      const tag = el?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || el?.isContentEditable || el?.closest?.('[contenteditable="true"],[role="textbox"]')) {
        if (key === 'Enter' && !ev.shiftKey && !ev.isComposing && el?.closest?.('[data-testid="agent-input-box"]')) setDetached(el, false);
        return;
      }
      if (key === 'ArrowUp' || key === 'PageUp' || key === 'Home' || (key === ' ' && ev.shiftKey)) { setDetached(el, true); lastVpUserGestureAt = nowMs(); }
      else if (key === 'End') setDetached(el, false);
    };
    const onVpScroll = (ev) => {
      if (getMode() === 'off') return;
      const vp = ev?.target; if (!vp || vp.nodeType !== 1 || getA(vp, D_TID) !== 'autoscroll-viewport' || typeof vp.scrollTop !== 'number') return;
      const rec = getVpFollowRec(vp), now = nowMs(), top = vp.scrollTop || 0, max = getVpMaxScroll(vp), gap = max - top;
      if (vpPointerDrag || now - lastVpUserGestureAt <= USER_SCROLL_GRACE_MS) {
        if (top < rec.prevTop - 2 && gap > 72) { rec.detached = true; rec.pinned = false; }
        else if (gap <= 56) { rec.detached = false; rec.pinned = true; rec.lastNearAt = now; }
        rec.prevTop = top; rec.prevMax = max; return;
      }
      if (rec.pinned && !rec.detached && isConvActivelyRunning(vp) && (gap > 4 || (vp[K_ST]?.overflowAnchor === 'auto' && (gap > 2 || top < rec.prevTop - 2)))) scheduleVpFollowHeal(vp, rec);
      else if (gap <= 56 && !rec.detached) { rec.pinned = true; rec.lastNearAt = now; }
      rec.prevTop = top; rec.prevMax = max;
    };
    const EV_LIST = [['wheel', onVpWheel], ['pointerdown', onVpPointerDown], ['pointerup', onVpPointerUp], ['pointercancel', onVpPointerUp], ['click', onVpClick], ['keydown', onVpKeyDown], ['scroll', onVpScroll]];
    const bindFollowGuard = () => {
      if (followGuardBound || typeof win.addEventListener !== 'function') return;
      for (const [k, f] of EV_LIST) win.addEventListener(k, f, { capture: true, passive: true });
      followGuardBound = true;
    };
    const unbindFollowGuard = () => {
      if (followGuardBound && typeof win.removeEventListener === 'function') for (const [k, f] of EV_LIST) win.removeEventListener(k, f, { capture: true });
      followGuardBound = vpPointerDrag = false; lastVpUserGestureAt = lastThoughtCollapseAt = -1e9;
      const caf = getCafFn();
      for (const id of vpFollowRafs) try { caf?.(id); } catch (_) {}
      vpFollowRafs.clear();
      for (const t of vpFollowTimers) try { clearTimeout(t); } catch (_) {}
      vpFollowTimers.clear(); vpFollowMap = new WeakMap();
    };
    const preserveOuterViewportAround = (el, fn) => {
      const vp = el?.closest?.(S_VP); if (!vp || typeof vp.scrollTop !== 'number') return fn();
      const rec = vpFollowMap.get(vp), prevTop = vp.scrollTop, prevSH = vp.scrollHeight || 0, prevCH = vp.clientHeight || 0;
      const wasPinned = Math.max(0, prevSH - prevCH) - prevTop <= 56 && !rec?.detached;
      const er = !wasPinned && el.getBoundingClientRect?.(), vr = !wasPinned && vp.getBoundingClientRect?.();
      const wasAbove = Boolean(er && vr && er.bottom <= vr.top + 8), out = fn();
      const nextSH = vp.scrollHeight || 0, nextMax = Math.max(0, nextSH - (vp.clientHeight || 0));
      if (wasPinned) {
        if (Math.abs(vp.scrollTop - nextMax) > 1) vp.scrollTop = nextMax;
        if (rec) { rec.prevTop = vp.scrollTop; rec.prevMax = nextMax; rec.pinned = true; rec.detached = false; rec.lastNearAt = nowMs(); }
      } else if (wasAbove && nextSH !== prevSH) {
        const exp = Math.max(0, prevTop + (nextSH - prevSH));
        if (Math.abs(vp.scrollTop - prevTop) <= 1 && Math.abs(exp - vp.scrollTop) > 2) { vp.scrollTop = exp; if (rec) { rec.prevTop = exp; rec.prevMax = nextMax; } }
      }
      return out;
    };
    const isForeignProse = (norm, tl0) => {
      if (!norm || norm.length < 16 || norm.length > 4000) return false;
      const tl = normalizeLangCode(tl0) || resolveActiveLang(); if (tl === 'en') return false;
      const prose = norm.replace(/```[\s\S]*?```|`[^`\n]+`|https?:\/\/\S+|[A-Za-z]:[\\/][^\s"'<>|]+|(?:\/[A-Za-z0-9._-]+){2,}/g, ' ');
      if (!prose.trim()) return false;
      const s = countScripts(prose);
      return (tl === 'zh-CN' || tl === 'zh-TW') ? s.lw >= 5 && (s.cjk < 4 || (s.lw >= 8 && s.cjk < s.lw * 0.25)) : tl === 'ja' ? s.lw >= 6 && s.kana < 4 : tl === 'ko' ? s.lw >= 6 && s.han < 4 : false;
    };
    const hasRichNode = (n) => {
      if (!n || n.nodeType !== 1) return false;
      if (RICH_PROSE_SKIP_TAGS.has(n.tagName ? String(n.tagName).toUpperCase() : '')) return true;
      const ch = n.children || n[K_CN];
      if (ch) for (let i = 0; i < ch.length; i++) if (ch[i]?.nodeType === 1 && hasRichNode(ch[i])) return true;
      return false;
    };
    const scanAssistantProseBlocks = () => {
      const mode = getMode(); if (!getTrTool() || mode === 'off' || typeof document === 'undefined') return;
      if (typeof getBridge()?.translateStream !== 'function') return;
      const cr = getConvRoot(), scope = isConn(cr) && cr.querySelectorAll ? cr : document, mdNodes = scope.querySelectorAll?.('[data-markdown-root]') || [];
      if (!mdNodes.length) return;
      const tpSet = new Set(); for (const b of queryTriggers()) { const tp = nSib(b); if (tp) tpSet.add(tp); }
      const activeLang = resolveActiveLang(), now = nowMs();
      for (let i = 0; i < mdNodes.length; i++) {
        const md = mdNodes[i]; if (!md || !isConn(md) || isOvOrIgn(md)) continue;
        let skip = false, respEl = null, cur = pEl(md);
        while (cur) {
          if (tpSet.has(cur) || isOvOrIgn(cur)) { skip = true; break; }
          const tid = getA(cur, D_TID);
          if (tid === 'user-message' || tid === 'user-message-bubble' || (cur.previousElementSibling && getA(cur.previousElementSibling, D_TID) === 'thinking-collapsible-trigger')) { skip = true; break; }
          if (tid === 'agent-response') { respEl = cur; break; }
          if (cur === scope) break;
          cur = pEl(cur);
        }
        if (skip || !respEl || hasRichNode(md) || isHiddenByAnc(null, md)) continue;
        if (probeVpBand(md) === 0) { setOffscreen(); continue; }
        const inf = extractPanelInfo(md, true);
        if (!inf.t || !isForeignProse(inf.t, activeLang)) { if (getA(md, A_PRP) === '1') cleanPanelAttrs(md); continue; }
        const sk = `sig${inf.k}`, sig = sigFromBody(inf.k, mode);
        if (getA(md, A_RDY) === '1' && getA(md, A_SIG) === sig) continue;
        let meta = panelMeta.get(md);
        if (!meta) { meta = { h: sk, c: now, s: false, m: Boolean(i === mdNodes.length - 1 && respEl.querySelector?.('[data-testid="status-loading-spinner"],.animate-shimmer-text')), f: now - FINISH_GATE_MS, ds: '', ps: '', rs: inf.s }; panelMeta.set(md, meta); }
        else if (meta.h !== sk) { meta.h = sk; meta.c = now; meta.m = true; meta.rs = inf.s; panelMeta.set(md, meta); }
        if (meta.m && now - meta.c < QUIET_GATE_MS) { scheduleScan(QUIET_GATE_MS - (now - meta.c) + 40); continue; }
        setA(md, A_PRP, '1');
        const cached = findCachedByBody(inf.k, mode);
        if (cached) { renderTranslatedText(md, cached, false, sig, mode === 'machine' ? 'machine' : 'ai'); continue; }
        if (isSigInCooldown(sig)) continue;
        const af = inflightBySig.get(sig);
        if (af && !af.x && now - af.at <= INFLIGHT_TTL_MS) { bindPanelToInflight(af, md, true); continue; }
        startOrJoinTranslation(md, inf.t, mode, sig, sk, true, { priority: 6000 });
      }
    };
    return [bindFollowGuard, unbindFollowGuard, reconcileVpFollow, (b) => { lastThoughtCollapseAt = nowMs(); reconcileVpFollow(b, true); }, preserveOuterViewportAround, scanAssistantProseBlocks, () => ({ bound: followGuardBound, healCount: autoFollowHealCount })];
  }

  const api = Object.freeze({
    TOOL_STEP_VERB_KEYS,
    TOOL_STEP_VERB_LOCALES,
    TOOL_STEP_VERB_MAP,
    normalizeVerbLang,
    lookupStaticToolVerb,
    isProseBoundaryEl,
    findToolCollapsibleBody,
    createClientExt,
  });

  W.__agPrismToolStepVerbs = api;
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
