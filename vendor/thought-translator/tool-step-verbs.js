// Obsidian Prism — Static Tool-Step Action Verbs & v2.35 Collapsible Body Resolver
// Pure browser module prepended before thought-client.js by Channel 5 (src/channels/builders-addons.cjs).
(function (root) {
  'use strict';
  const W = root || (typeof window !== 'undefined' ? window : globalThis);
  if (!W) return;

  // Exact standalone Antigravity tool-step action verb prefixes (0 API cost, 0ms replace, full undo tracking)
  const TOOL_STEP_VERB_KEYS = Object.freeze('Analyzed|Searched|Ran|Running|Edited|Viewed|Explored|Created|Updated|Deleted|Listed|Checked|Read|Killed|Posted|Waiting|Asking|Spawned|Spawning|Wrote|Fetched|Stopped|Cancelled|Canceled'.split('|'));

  const TOOL_STEP_VERB_LOCALES = Object.freeze({
    'zh-CN': '已分析|已搜索|已运行|正在运行|已编辑|已查看|已探索|已创建|已更新|已删除|已列出|已检查|已读取|已终止|已发布|等待中|正在询问|已派生|正在派生|已写入|已获取|已停止|已取消|已取消',
    'zh-TW': '已分析|已搜尋|已執行|執行中|已編輯|已檢視|已探索|已建立|已更新|已刪除|已列出|已檢查|已讀取|已終止|已發佈|等待中|正在詢問|已派生|正在派生|已寫入|已取得|已停止|已取消|已取消',
    ja: '分析済み|検索済み|実行済み|実行中|編集済み|閲覧済み|探索済み|作成済み|更新済み|削除済み|一覧取得|確認済み|読込済み|終了済み|投稿済み|待機中|質問中|生成済み|生成中|書込済み|取得済み|停止済み|キャンセル済|キャンセル済',
    ko: '분석함|검색함|실행함|실행 중|편집함|조회함|탐색함|생성함|업데이트함|삭제함|목록 조회|확인함|읽음|종료함|게시함|대기 중|질문 중|생성됨|생성 중|작성됨|가져옴|중지됨|취소됨|취소됨',
    es: 'Analizado|Buscado|Ejecutado|Ejecutando|Editado|Visto|Explorado|Creado|Actualizado|Eliminado|Listado|Verificado|Leído|Detenido|Publicado|Esperando|Preguntando|Iniciado|Iniciando|Escrito|Obtenido|Detenido|Cancelado|Cancelado',
    fr: 'Analysé|Recherché|Exécuté|Exécution|Modifié|Consulté|Exploré|Créé|Mis à jour|Supprimé|Listé|Vérifié|Lu|Arrêté|Publié|En attente|Demande|Lancé|Lancement|Écrit|Récupéré|Arrêté|Annulé|Annulé',
    de: 'Analysiert|Gesucht|Ausgeführt|Läuft|Bearbeitet|Angesehen|Erkundet|Erstellt|Aktualisiert|Gelöscht|Aufgelistet|Geprüft|Gelesen|Beendet|Gepostet|Wartet|Fragt|Gestartet|Wird gestartet|Geschrieben|Abgerufen|Gestoppt|Abgebrochen|Abgebrochen',
    tr: 'İncelendi|Arandı|Çalıştırıldı|Çalışıyor|Düzenlendi|Görüntülendi|Keşfedildi|Oluşturuldu|Güncellendi|Silindi|Listelendi|Kontrol edildi|Okundu|Sonlandırıldı|Gönderildi|Bekleniyor|Soruluyor|Başlatıldı|Başlatılıyor|Yazıldı|Alındı|Durduruldu|İptal edildi|İptal edildi',
    vi: 'Đã phân tích|Đã tìm kiếm|Đã chạy|Đang chạy|Đã chỉnh sửa|Đã xem|Đã khám phá|Đã tạo|Đã cập nhật|Đã xóa|Đã liệt kê|Đã kiểm tra|Đã đọc|Đã dừng|Đã đăng|Đang chờ|Đang hỏi|Đã khởi chạy|Đang khởi chạy|Đã ghi|Đã tải|Đã dừng|Đã hủy|Đã hủy',
    'pt-BR': 'Analisado|Pesquisado|Executado|Executando|Editado|Visualizado|Explorado|Criado|Atualizado|Excluído|Listado|Verificado|Lido|Encerrado|Publicado|Aguardando|Perguntando|Iniciado|Iniciando|Gravado|Obtido|Parado|Cancelado|Cancelado',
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
    if (s === 'vi' || s.startsWith('vi-') || s === 'vietnamese' || s === 'tiếng việt' || s === 'tieng viet') return 'vi';
    if (s === 'pt' || s.startsWith('pt-') || s === 'portuguese' || s === 'português' || s === 'portugues') return 'pt-BR';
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
    const w=a[0],ks=a[1],kn=a[2],ae=a[3],ap=a[4],ar=a[5],as=a[6],fg=a[7],qg=a[8],it=a[9],gA=a[10],sA=a[11],pE=a[12],nS=a[13],iC=a[14],nw=a[15],gR=a[16],gC=a[17],gM=a[18],gT=a[19],gV=a[20],sO=a[21],ts=a[22],pM=a[23],iB=a[24],gB=a[25],qT=a[26],rL=a[27],nL=a[28],cS=a[29],iO=a[30],iH=a[31],pB=a[32],eP=a[33],cP=a[34],sB=a[35],sS=a[36],fC=a[37],rT=a[38],iQ=a[39],bI=a[40],sJ=a[41];
    const S_VP = '[data-testid="autoscroll-viewport"]', S_CV = '[data-testid="conversation-view"]', D_TID = 'data-testid';
    let vpMap = new WeakMap(), bound = false, pDrag = false, lastUG = -1e9, lastTC = -1e9, heals = 0;
    const rafs = new Set(), tms = new Set();
    const maxS = (v) => Math.max(0, (v?.scrollHeight || 0) - (v?.clientHeight || 0));
    const vpOf = (e) => {
      if (!e) return null;
      if (e.nodeType === 1 && gA(e, D_TID) === 'autoscroll-viewport') return e;
      const t = e.nodeType === 1 ? e : pE(e);
      return t?.closest ? (t.closest(S_VP) || t.closest(S_CV)?.querySelector?.(S_VP) || null) : null;
    };
    const actVp = (h) => {
      const f = vpOf(h); if (f) return f;
      const r = gV();
      return (iC(r) && r.querySelector?.(S_VP)) || (typeof document !== 'undefined' && document.querySelector?.(S_VP)) || null;
    };
    const recOf = (v) => {
      let r = vpMap.get(v);
      if (!r) {
        const m = maxS(v), t = typeof v.scrollTop === 'number' ? v.scrollTop : 0, nr = m - t <= 72;
        r = { p: nr, d: !nr, t, m, n: nr ? nw() : -1e9, r: 0, i: null };
        vpMap.set(v, r);
      }
      return r;
    };
    const isRun = (v) => {
      if (ts.size > 0 || nw() - lastTC <= 2500) return true;
      const cr = gV(), rt = v?.closest?.(S_CV) || (iC(cr) ? cr : null) || v;
      try { return Boolean(rt?.querySelector?.(VP_RUN_SEL)); } catch (_) { return false; }
    };
    const inScroll = (e, v, dy) => {
      let c = e?.nodeType === 1 ? e : pE(e);
      while (c && c !== v) {
        const pv = c.previousElementSibling;
        if (pv && gA(pv, D_TID) === 'thinking-collapsible-trigger' && gA(pv, ae) === 'true') return true;
        const sh = c.scrollHeight || 0, ch = c.clientHeight || 0;
        if (sh > ch + 2) {
          let sc = false;
          try {
            const cl = String(gA(c, 'class') || c.className || '');
            sc = cl.includes('overflow-y-auto') || cl.includes('overflow-y-scroll') || cl.includes('overflow-auto') || /^(?:auto|scroll|overlay)$/.test(w.getComputedStyle?.(c)?.overflowY || '');
          } catch (_) {}
          if (sc) { const st = c.scrollTop || 0; if ((dy < 0 && st > 1) || (dy > 0 && st < sh - ch - 1)) return true; }
        }
        c = pE(c);
      }
      return false;
    };
    const setDet = (e, d) => {
      const v = actVp(e); if (!v) return;
      const r = recOf(v); r.d = d; r.p = !d; if (!d) r.n = nw();
    };
    const schedHeal = (v, r) => {
      if (!v || !r || r.r || r.i) return;
      const run = () => {
        if (r.r) { rafs.delete(r.r); r.r = 0; }
        if (r.i) { tms.delete(r.i); r.i = null; }
        if (gM() === 'off' || !iC(v)) return;
        const t = nw();
        if (r.d || !r.p || pDrag || t - lastUG <= USER_SCROLL_GRACE_MS || !isRun(v)) return;
        const nm = maxS(v), ct = typeof v.scrollTop === 'number' ? v.scrollTop : 0;
        if (nm - ct > 2) { v.scrollTop = r.t = r.m = nm; r.n = t; heals += 1; }
      };
      const rf = gR();
      if (rf) { const id = rf(run); r.r = id; rafs.add(id); }
      else { const tm = setTimeout(run, 16); tm?.unref?.(); r.i = tm; tms.add(tm); }
    };
    const recVp = (h, fc = false) => {
      const v = actVp(h); if (!v || !iC(v) || typeof v.scrollTop !== 'number') return;
      const r = recOf(v), t = nw(), tp = v.scrollTop || 0, m = maxS(v), g = m - tp;
      if (pDrag || t - lastUG <= USER_SCROLL_GRACE_MS) { r.t = tp; r.m = m; return; }
      if (r.p && !r.d && isRun(v)) {
        if (g > 4 || (fc && (g > 2 || v[ks]?.overflowAnchor === 'auto'))) schedHeal(v, r);
        else if (g <= 56) r.n = t;
      } else if (g <= 56 && !r.d) { r.p = true; r.n = t; }
      r.t = tp; r.m = m;
    };
    const onWh = (ev) => {
      if (gM() === 'off') return;
      const dy = Number(ev?.deltaY || 0); if (!dy) return;
      const e = ev?.target?.nodeType === 1 ? ev.target : pE(ev?.target), v = vpOf(e);
      if (!v || inScroll(e, v, dy)) return;
      const t = nw(); lastUG = t;
      const r = recOf(v);
      if (dy < 0) { r.d = true; r.p = false; }
      else if (maxS(v) - (v.scrollTop || 0) <= 72 + dy) { r.d = false; r.p = true; r.n = t; }
    };
    const onPd = (ev) => {
      if (gM() === 'off') return;
      const e = ev?.target?.nodeType === 1 ? ev.target : pE(ev?.target), v = vpOf(e);
      if (v && (ev?.pointerType === 'touch' || e === v || e?.closest?.('[data-testid="overlay-scrollbar"],[data-overlay-scrollbar-track]'))) { pDrag = true; lastUG = nw(); }
    };
    const onPu = () => { if (pDrag) { pDrag = false; lastUG = nw(); } };
    const onCk = (ev) => {
      if (gM() === 'off') return;
      const e = ev?.target?.nodeType === 1 ? ev.target : pE(ev?.target);
      if (!e?.closest) return;
      if (e.closest('.ag-cs-nav-outline-item,[data-testid="conversation-navigator-turn"],[data-testid="conversation-navigator-group"],[data-testid="load-more-status-pill"]')) { setDet(e, true); lastUG = nw(); }
      else if (e.closest('.agy-scroll-bottom,[data-testid="scroll-to-bottom"],[data-testid="input-send-button"],[data-testid="send-button"]')) setDet(e, false);
    };
    const onKd = (ev) => {
      if (gM() === 'off' || !ev?.key) return;
      const k = ev.key, e = ev?.target?.nodeType === 1 ? ev.target : pE(ev?.target);
      if (ev.altKey && (k === 'ArrowUp' || k === 'ArrowDown')) { setDet(e, true); lastUG = nw(); return; }
      const tg = e?.tagName;
      if (tg === 'INPUT' || tg === 'TEXTAREA' || e?.isContentEditable || e?.closest?.('[contenteditable="true"],[role="textbox"]')) {
        if (k === 'Enter' && !ev.shiftKey && !ev.isComposing && e?.closest?.('[data-testid="agent-input-box"]')) setDet(e, false);
        return;
      }
      if (k === 'ArrowUp' || k === 'PageUp' || k === 'Home' || (k === ' ' && ev.shiftKey)) { setDet(e, true); lastUG = nw(); }
      else if (k === 'End') setDet(e, false);
    };
    const onSc = (ev) => {
      if (gM() === 'off') return;
      const v = ev?.target; if (!v || v.nodeType !== 1 || gA(v, D_TID) !== 'autoscroll-viewport' || typeof v.scrollTop !== 'number') return;
      const r = recOf(v), t = nw(), tp = v.scrollTop || 0, m = maxS(v), g = m - tp;
      if (pDrag || t - lastUG <= USER_SCROLL_GRACE_MS) {
        if (tp < r.t - 2 && g > 72) { r.d = true; r.p = false; }
        else if (g <= 56) { r.d = false; r.p = true; r.n = t; }
        r.t = tp; r.m = m; return;
      }
      if (r.p && !r.d && isRun(v) && (g > 4 || (v[ks]?.overflowAnchor === 'auto' && (g > 2 || tp < r.t - 2)))) schedHeal(v, r);
      else if (g <= 56 && !r.d) { r.p = true; r.n = t; }
      r.t = tp; r.m = m;
    };
    const EV_LIST = [['wheel', onWh], ['pointerdown', onPd], ['pointerup', onPu], ['pointercancel', onPu], ['click', onCk], ['keydown', onKd], ['scroll', onSc]];
    const bindFG = () => {
      if (bound || typeof w.addEventListener !== 'function') return;
      for (const [k, f] of EV_LIST) w.addEventListener(k, f, { capture: true, passive: true });
      bound = true;
    };
    const unbindFG = () => {
      if (bound && typeof w.removeEventListener === 'function') for (const [k, f] of EV_LIST) w.removeEventListener(k, f, { capture: true });
      bound = pDrag = false; lastUG = lastTC = -1e9;
      const cf = gC();
      for (const id of rafs) try { cf?.(id); } catch (_) {}
      rafs.clear();
      for (const tm of tms) try { clearTimeout(tm); } catch (_) {}
      tms.clear(); vpMap = new WeakMap();
    };
    const presVp = (e, fn) => {
      const v = e?.closest?.(S_VP); if (!v || typeof v.scrollTop !== 'number') return fn();
      const r = vpMap.get(v), pT = v.scrollTop, pS = v.scrollHeight || 0, pC = v.clientHeight || 0;
      const pin = Math.max(0, pS - pC) - pT <= 56 && !r?.d;
      const er = !pin && e.getBoundingClientRect?.(), vr = !pin && v.getBoundingClientRect?.();
      const abv = Boolean(er && vr && er.bottom <= vr.top + 8), out = fn();
      const nS = v.scrollHeight || 0, nM = Math.max(0, nS - (v.clientHeight || 0));
      if (pin) {
        if (Math.abs(v.scrollTop - nM) > 1) v.scrollTop = nM;
        if (r) { r.t = v.scrollTop; r.m = nM; r.p = true; r.d = false; r.n = nw(); }
      } else if (abv && nS !== pS) {
        const ex = Math.max(0, pT + (nS - pS));
        if (Math.abs(v.scrollTop - pT) <= 1 && Math.abs(ex - v.scrollTop) > 2) { v.scrollTop = ex; if (r) { r.t = ex; r.m = nM; } }
      }
      return out;
    };
    const isFP = (nm, t0) => {
      if (!nm || nm.length < 16 || nm.length > 4000) return false;
      const tl = nL(t0) || rL(); if (tl === 'en') return false;
      const pr = nm.replace(/```[\s\S]*?```|`[^`\n]+`|https?:\/\/\S+|[A-Za-z]:[\\/][^\s"'<>|]+|(?:\/[A-Za-z0-9._-]+){2,}/g, ' ');
      if (!pr.trim()) return false;
      const s = cS(pr);
      return (tl === 'zh-CN' || tl === 'zh-TW') ? s.lw >= 5 && (s.cjk < 4 || (s.lw >= 8 && s.cjk < s.lw * 0.25)) : tl === 'ja' ? s.lw >= 6 && s.kana < 4 : tl === 'ko' ? s.lw >= 6 && s.han < 4 : false;
    };
    const hasRN = (n) => {
      if (!n || n.nodeType !== 1) return false;
      if (RICH_PROSE_SKIP_TAGS.has(n.tagName ? String(n.tagName).toUpperCase() : '')) return true;
      const ch = n.children || n[kn];
      if (ch) for (let i = 0; i < ch.length; i++) if (ch[i]?.nodeType === 1 && hasRN(ch[i])) return true;
      return false;
    };
    const scanPr = () => {
      const md = gM(); if (!gT() || md === 'off' || typeof document === 'undefined') return;
      if (typeof gB()?.translateStream !== 'function') return;
      const cr = gV(), sc = iC(cr) && cr.querySelectorAll ? cr : document, ns = sc.querySelectorAll?.('[data-markdown-root]') || [];
      if (!ns.length) return;
      const tps = new Set(); for (const b of qT()) { const tp = nS(b); if (tp) tps.add(tp); }
      const al = rL(), t = nw();
      for (let i = 0; i < ns.length; i++) {
        const m = ns[i]; if (!m || !iC(m) || iO(m)) continue;
        let sk = false, rs = null, c = pE(m);
        while (c) {
          if (tps.has(c) || iO(c)) { sk = true; break; }
          const td = gA(c, D_TID);
          if (td === 'user-message' || td === 'user-message-bubble' || (c.previousElementSibling && gA(c.previousElementSibling, D_TID) === 'thinking-collapsible-trigger')) { sk = true; break; }
          if (td === 'agent-response') { rs = c; break; }
          if (c === sc) break;
          c = pE(c);
        }
        if (sk || !rs || hasRN(m) || iH(null, m)) continue;
        if (pB(m) === 0) { sO(); continue; }
        const inf = eP(m, true);
        if (!inf.t || !isFP(inf.t, al)) { if (gA(m, ap) === '1') cP(m); continue; }
        const skey = `sig${inf.k}`, sg = sB(inf.k, md);
        if (gA(m, ar) === '1' && gA(m, as) === sg) continue;
        let mt = pM.get(m);
        if (!mt) { mt = { h: skey, c: t, s: false, m: Boolean(i === ns.length - 1 && rs.querySelector?.('[data-testid="status-loading-spinner"],.animate-shimmer-text')), f: t - fg, ds: '', ps: '', rs: inf.s }; pM.set(m, mt); }
        else if (mt.h !== skey) { mt.h = skey; mt.c = t; mt.m = true; mt.rs = inf.s; pM.set(m, mt); }
        if (mt.m && t - mt.c < qg) { sS(qg - (t - mt.c) + 40); continue; }
        sA(m, ap, '1');
        const cd = fC(inf.k, md);
        if (cd) { rT(m, cd, false, sg, md === 'machine' ? 'machine' : 'ai'); continue; }
        if (iQ(sg)) continue;
        const af = iB.get(sg);
        if (af && !af.x && t - af.at <= it) { bI(af, m, true); continue; }
        sJ(m, inf.t, md, sg, skey, true, { priority: 6000 });
      }
    };
    return [bindFG, unbindFG, recVp, (b) => { lastTC = nw(); recVp(b, true); }, presVp, scanPr, () => ({ bound, healCount: heals })];
  }

  function extractToolTemplate(s, protectFn) {
    const { masked, tokens } = protectFn(s), nums = [];
    const tpl = masked.replace(/__OPID_\d+__|(\b\d+(?:\.\d+)?\b)/g, (m, n) => (n !== undefined ? `__OPNUM_${nums.push(n) - 1}__` : m));
    return { tpl, tokens, nums };
  }
  function lruSet(m, k, v, cap) {
    if (m.has(k)) m.delete(k);
    else if (m.size >= cap) { const o = m.keys().next().value; if (o !== undefined) m.delete(o); }
    m.set(k, v);
  }
  function putShort(m, k, v, cap, tplMap, protectFn) {
    if (!k || typeof v !== 'string') return false;
    const t = v.trim();
    if (!t) return false;
    const ex = m.get(k) === t;
    lruSet(m, k, t, cap || 600);
    if (tplMap) {
      const c1 = k.indexOf(':'), c2 = c1 >= 0 ? k.indexOf(':', c1 + 1) : -1;
      if (c2 > c1) indexToolTemplate(tplMap, k.slice(0, c2 + 1), k.slice(c2 + 1), t, protectFn);
    }
    return !ex;
  }
  function indexToolTemplate(tplMap, prefix, raw, tr, protectFn) {
    if (!tplMap || !prefix || !raw || !tr || raw === tr) return;
    const { tpl, tokens, nums } = extractToolTemplate(raw, protectFn);
    if (!tokens.length && !nums.length) return;
    const slots = [], seen = new Set();
    for (let i = 0; i < tokens.length; i++) slots.push({ v: tokens[i], p: `__OPID_${i}__` });
    for (let i = 0; i < nums.length; i++) slots.push({ v: nums[i], p: `__OPNUM_${i}__` });
    for (let i = 0; i < slots.length; i++) {
      const v = slots[i].v, at = v ? tr.indexOf(v) : -1;
      if (!v || seen.has(v) || at < 0 || tr.indexOf(v, at + 1) >= 0) return;
      seen.add(v);
    }
    slots.sort((a, b) => b.v.length - a.v.length);
    let out = tr;
    for (let i = 0; i < slots.length; i++) out = out.replace(slots[i].v, slots[i].p);
    for (let i = 0; i < slots.length; i++) if (!out.includes(slots[i].p)) return;
    lruSet(tplMap, prefix + tpl, out, 600);
  }
  function lookupToolCached(exactMap, tplMap, prefix, trimmed, protectFn) {
    const ex = exactMap.get(prefix + trimmed);
    if (ex) return ex;
    if (!tplMap || !tplMap.size) return '';
    const { tpl, tokens, nums } = extractToolTemplate(trimmed, protectFn);
    if (!tokens.length && !nums.length) return '';
    const tplOut = tplMap.get(prefix + tpl);
    if (!tplOut) return '';
    const out = tplOut.replace(/__OP(ID|NUM)_(\d+)__/g, (_, k, i) => (k === 'ID' ? tokens : nums)[+i] ?? '');
    return out && out !== trimmed && !/__OP(?:ID|NUM)_/.test(out) ? out : '';
  }
  function packBoundedShortMap(map, lim, maxB, uLen) {
    const arr = Array.from(map.entries()), out = {}, ord = [];
    let bytes = 2, cnt = 0;
    for (let i = arr.length - 1; i >= 0 && cnt < lim; i--) {
      const [k, v] = arr[i];
      if (!k || typeof v !== 'string' || k.length + v.length > 512) continue;
      const cost = uLen(k) + uLen(v) + 8;
      if (bytes + cost > maxB) break;
      bytes += cost; cnt++; out[k] = v; ord.push(k);
    }
    let json = JSON.stringify(out);
    while (uLen(json) > maxB && ord.length) { delete out[ord.pop()]; json = JSON.stringify(out); }
    return json;
  }
  function flushShortMaps(store, tMap, sMap, keys, lims, uLen) {
    store.setItem(keys[0], packBoundedShortMap(tMap, lims[0], lims[1], uLen));
    store.setItem(keys[1], packBoundedShortMap(sMap, lims[0], lims[1], uLen));
    const tE = Array.from(tMap.entries()), sE = Array.from(sMap.entries()), t = {}, s = {}, ord = [];
    let b = 11, cnt = 0;
    for (let i = tE.length - 1, j = sE.length - 1; (i >= 0 || j >= 0) && cnt < lims[2]; ) {
      for (const isT of [1, 0]) {
        const ix = isT ? i-- : j--;
        if (ix < 0 || cnt >= lims[2]) continue;
        const [k, v] = (isT ? tE : sE)[ix];
        if (!k || typeof v !== 'string' || k.length + v.length > 512) continue;
        const cost = uLen(k) + uLen(v) + 8;
        if (b + cost > lims[3]) { i = j = -1; break; }
        b += cost; cnt++; (isT ? t : s)[k] = v; ord.push([isT, k]);
      }
    }
    let out = JSON.stringify({ t, s });
    while (uLen(out) > lims[3] && ord.length) { const [isT, dk] = ord.pop(); delete (isT ? t : s)[dk]; out = JSON.stringify({ t, s }); }
    store.setItem(keys[2], out);
  }
  function runFastBackfill(recs, c) {
    const dl = c.now() + 1.5, seenTi = new Set();
    let n = 0, coldTi = false, syncTi = false;
    const hitTi = (el) => { if (!seenTi.has(el)) { seenTi.add(el); if (c.onTi(el)) coldTi = true; } };
    const hitTl = (el) => { c.onTl(el); if (ga(el, 'aria-expanded') === 'true') { const bd = findToolCollapsibleBody(el) || nextSib(el); if (bd) c.onTl(bd); } };
    const onEl = (el) => {
      if (!el || el.nodeType !== 1 || !c.conn(el) || c.ign(el) || n >= 32 || c.now() >= dl) return;
      n++;
      const tid = ga(el, 'data-testid') || '';
      if (tid === 'thinking-collapsible-trigger') { c.onTh(el); return; }
      if (c.doTi && c.isTi(el)) { hitTi(el); if (!c.hasRoots) syncTi = true; return; }
      if (c.doTl && (tid === 'tool-group-collapsible' || tid === 'worked-for-collapsible' || tid === 'tool-call-row' || ga(el, 'data-ag-tool-row') === '1')) { hitTl(el); return; }
      if (typeof el.querySelectorAll !== 'function') return;
      for (const b of el.querySelectorAll(c.selTh)) { if (c.now() >= dl) break; c.onTh(b); }
      if (c.doTl && c.now() < dl) for (const tc of el.querySelectorAll(c.selTl)) { if (c.now() >= dl) break; hitTl(tc); }
      if (c.doTi && c.now() < dl) for (const e of el.querySelectorAll(c.selTi)) { if (c.now() >= dl) break; hitTi(e); syncTi = true; }
    };
    for (let i = 0; i < recs.length && n < 32 && c.now() < dl; i++) {
      const r = recs[i];
      if (!r || r.type !== 'childList') continue;
      const t = r.target;
      if (t && t.nodeType === 1 && !c.ign(t)) {
        const pv = t.previousElementSibling;
        if (pv && ga(pv, 'data-testid') === 'thinking-collapsible-trigger') c.onTh(pv);
        else if (c.doTi) { const ta = c.ancTi(t); if (ta) hitTi(ta); }
        if (c.doTl && typeof t.closest === 'function') { const ta = t.closest(c.selTl); if (ta) c.onTl(ta); }
      }
      if (r.addedNodes) for (let j = 0; j < r.addedNodes.length && n < 32 && c.now() < dl; j++) onEl(r.addedNodes[j]);
    }
    return { coldTi, syncTi };
  }
  function runTitleMutBackfill(recs, c) {
    const seen = new Set(); let rel = false, cold = false;
    const hit = (el) => { if (!seen.has(el)) { seen.add(el); if (c.onTi(el)) cold = true; } };
    for (const r of recs) {
      if (!c.isRel(r)) continue;
      rel = true;
      const a = c.ancTi(r.target);
      if (a) hit(a);
      if (r.addedNodes) for (const x of r.addedNodes) {
        if (!x || x.nodeType !== 1 || c.ign(x)) continue;
        if (c.isTi(x)) hit(x);
        else if (typeof x.querySelectorAll === 'function') for (const s of x.querySelectorAll(c.selTi)) hit(s);
      }
    }
    return { rel, cold, matched: seen.size > 0 };
  }
  function indexParagraphs(pMap, pf, raw, zh, skelFn) {
    const r = String(raw || '').split(/\n+/).map((x) => x.trim()).filter(Boolean);
    if (r.length < 2) return;
    let z = String(zh || '').split(/\n{2,}/).map((x) => x.trim()).filter(Boolean);
    if (z.length !== r.length) z = String(zh || '').split(/\n+/).map((x) => x.trim()).filter(Boolean);
    if (z.length !== r.length) return;
    for (let i = 0; i < r.length; i++) lruSet(pMap, pf + skelFn(r[i]), z[i], 500);
  }
  function lookupParagraphCache(pMap, pf, raw, lang, skelFn, isTgtFn) {
    if (!pMap || !pMap.size) return null;
    const r = String(raw || '').split(/\n+/).map((x) => x.trim()).filter(Boolean);
    if (r.length < 2) return null;
    const hits = [], pfx = []; let all = true, inP = true;
    for (let i = 0; i < r.length; i++) {
      const p = r[i], v = pMap.get(pf + skelFn(p)) || (isTgtFn(p, lang) ? p : '');
      if (v) { hits.push(v); if (inP) pfx.push(v); } else { all = false; inP = false; }
    }
    return all ? { full: hits.join('\n\n') } : pfx.length ? { prefix: pfx.join('\n\n') } : null;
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
    putShort,
    indexToolTemplate,
    lookupToolCached,
    packBoundedShortMap,
    flushShortMaps,
    runFastBackfill,
    runTitleMutBackfill,
    indexParagraphs,
    lookupParagraphCache,
  });

  W.__agPrismToolStepVerbs = api;
  if (typeof module === 'object' && module.exports) {
    module.exports = api;
  }
})(typeof globalThis !== 'undefined' ? globalThis : window);
