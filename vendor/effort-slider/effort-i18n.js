// Obsidian Prism — Effort Slider Settings 9-Locale Dictionary (UMD, 0 CJK in non-CJK locales)
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module && typeof module.exports === 'object') module.exports = api;
  if (root && typeof root === 'object') root.__agEffortSliderI18n = api;
  if (typeof globalThis === 'object' && globalThis) globalThis.__agEffortSliderI18n = api;
  if (typeof window === 'object' && window) window.__agEffortSliderI18n = api;
})(typeof globalThis !== 'undefined' ? globalThis : typeof window !== 'undefined' ? window : this, function () {
  'use strict';

  var KEYS = [
    'motionLbl', 'fastLbl', 'fastHint', 'quickLbl', 'quickHint', 'fullLbl', 'fullHint',
    'ticksLbl', 'hiLbl', 'hiHint', 'dimLbl', 'dimHint', 'hidLbl', 'hidHint',
    'copyBtn', 'copiedBtn', 'resetBtn', 'closeBtn',
  ];

  function pack(vals) {
    var out = {};
    for (var i = 0; i < KEYS.length; i += 1) out[KEYS[i]] = vals[i];
    return Object.freeze(out);
  }

  var EFFORT_SETTINGS_I18N = Object.freeze({
    'zh-CN': pack([
      '动画效果',
      '快速动画', '拨过 1/3 即切档 · ~70ms 快速吸附',
      '简洁动画', '无过渡 · 直接跳档',
      '完整动画', '匀变速追赶 + 星尘渐亮',
      '已到达档位的刻度点',
      '亮白显示', '默认 · 已滑过档位高亮',
      '与未到达同色', '所有刻度点保持柔和半透明',
      '隐藏', '不显示任何刻度点',
      '复制诊断', '已复制', '恢复默认', '关闭',
    ]),
    'zh-TW': pack([
      '動畫效果',
      '快速動畫', '撥過 1/3 即切檔 · ~70ms 快速吸附',
      '簡潔動畫', '無過渡 · 直接跳檔',
      '完整動畫', '勻變速追趕 + 星塵漸亮',
      '已到達檔位的刻度點',
      '亮白顯示', '預設 · 已滑過檔位高亮',
      '與未到達同色', '所有刻度點保持柔和半透明',
      '隱藏', '不顯示任何刻度點',
      '複製診斷', '已複製', '恢復預設', '關閉',
    ]),
    en: pack([
      'Animation',
      'Fast', 'Snaps after 1/3 travel (~70ms)',
      'Instant', 'No transition, immediate jump',
      'Full', 'Smooth physics catch-up + starfield',
      'Reached Tick Marks',
      'Bright', 'Default: highlight reached ticks',
      'Muted', 'Keep all ticks softly muted',
      'Hidden', 'Hide all tick marks',
      'Copy Debug', 'Copied', 'Reset', 'Close',
    ]),
    ja: pack([
      'アニメーション',
      '高速', '1/3 で素早く吸着 (~70ms)',
      '即時', 'トランジションなしで即切替',
      'フル', '滑らかな物理追従 + スターダスト',
      '到達済み目盛り',
      'ハイライト', '既定 · 到達済み目盛りを強調表示',
      '控えめ', 'すべての目盛りを半透明で統一',
      '非表示', '目盛りを表示しない',
      '診断コピー', 'コピー済', 'リセット', '閉じる',
    ]),
    ko: pack([
      '애니메이션',
      '빠름', '1/3 이동 시 즉시 스냅 (~70ms)',
      '즉시', '전환 없이 바로 단계 이동',
      '전체', '부드러운 물리 추격 + 별빛 효과',
      '도달한 눈금 표시',
      '밝게', '기본 · 지나온 단계 눈금 강조',
      '은은하게', '모든 눈금을 부드럽게 유지',
      '숨김', '모든 눈금 숨기기',
      '진단 복사', '복사됨', '초기화', '닫기',
    ]),
    es: pack([
      'Animación',
      'Rápida', 'Ajusta tras 1/3 del recorrido (~70 ms)',
      'Instantánea', 'Sin transición, salto inmediato',
      'Completa', 'Física suave y brillo estelar',
      'Marcas alcanzadas',
      'Brillantes', 'Predet.: resaltar marcas alcanzadas',
      'Suaves', 'Mantener todas las marcas atenuadas',
      'Ocultas', 'Ocultar todas las marcas',
      'Copiar dep.', 'Copiado', 'Restablecer', 'Cerrar',
    ]),
    fr: pack([
      'Animation',
      'Rapide', 'Aimantation après 1/3 (~70 ms)',
      'Instantanée', 'Sans transition, saut direct',
      'Complète', 'Physique fluide et poussière d’étoiles',
      'Repères atteints',
      'Lumineux', 'Défaut : éclairer les repères atteints',
      'Discrets', 'Garder tous les repères discrets',
      'Masqués', 'Masquer tous les repères',
      'Copier diag.', 'Copié', 'Réinitialiser', 'Fermer',
    ]),
    de: pack([
      'Animation',
      'Schnell', 'Rastet nach 1/3 Weg ein (~70 ms)',
      'Sofort', 'Ohne Übergang, direkter Sprung',
      'Voll', 'Sanfte Physik + Sternenstaub',
      'Erreichte Skalenpunkte',
      'Hell', 'Standard: erreichte Punkte hervorheben',
      'Dezent', 'Alle Punkte einheitlich dezent',
      'Ausblenden', 'Alle Skalenpunkte ausblenden',
      'Diagnose', 'Kopiert', 'Zurücksetzen', 'Schließen',
    ]),
    tr: pack([
      'Animasyon',
      'Hızlı', '1/3 kaydırmada hızla kilitlenir (~70 ms)',
      'Anında', 'Geçişsiz, doğrudan kademe atlama',
      'Tam', 'Akıcı fizik takibi ve yıldız parıltısı',
      'Ulaşılan Kademe Noktaları',
      'Parlak', 'Varsayılan: ulaşılan noktaları vurgula',
      'Soluk', 'Tüm noktaları yumuşak tonda tut',
      'Gizli', 'Tüm kademe noktalarını gizle',
      'Tanı Kopyala', 'Kopyalandı', 'Sıfırla', 'Kapat',
    ]),
    vi: pack([
      'Hiệu ứng',
      'Nhanh', 'Tự khớp sau 1/3 hành trình (~70ms)',
      'Tức thì', 'Không chuyển cảnh, nhảy mức ngay',
      'Đầy đủ', 'Vật lý mượt mà + bụi sao lấp lánh',
      'Điểm đánh dấu đã đạt',
      'Sáng rõ', 'Mặc định: làm nổi các mốc đã qua',
      'Dịu nhẹ', 'Giữ mọi mốc mờ dịu đồng đều',
      'Ẩn', 'Ẩn toàn bộ điểm đánh dấu',
      'Chép chẩn đoán', 'Đã chép', 'Đặt lại', 'Đóng',
    ]),
    'pt-BR': pack([
      'Animação',
      'Rápida', 'Encaixa após 1/3 do trajeto (~70 ms)',
      'Instantânea', 'Sem transição, salto imediato',
      'Completa', 'Física suave + brilho estelar',
      'Marcas Alcançadas',
      'Brilhantes', 'Padrão: destacar marcas alcançadas',
      'Suaves', 'Manter todas as marcas discretas',
      'Ocultas', 'Ocultar todas as marcas',
      'Copiar Diag.', 'Copiado', 'Redefinir', 'Fechar',
    ]),
  });

  var CX_I18N = Object.freeze({ 'zh-CN': '选择模型|重置|返回', 'zh-TW': '選擇模型|重設|返回', en: 'Select model|Reset|Back', ja: 'モデル選択|リセット|戻る', ko: '모델 선택|초기화|뒤로', es: 'Modelo|Reset|Atrás', fr: 'Modèle|Reset|Retour', de: 'Modell|Reset|Zurück', tr: 'Model seç|Sıfırla|Geri' });

  var SLIDER_CSS_EXT = (typeof globalThis === 'object' && globalThis && globalThis.__agEffortSliderCss) || /*SLIDER_CSS_START*/ (
    ".ces-knob-star,.ces-knob-star-glint{pointer-events:none}.ces-knob-star{display:none;width:33px;height:33px;overflow:visible}.ces-knob-star-stop{stop-color:var(--ces-gt)}.ces-knob-star-aura{fill:none;stroke-linejoin:round;opacity:calc(.06 + .16 * var(--ces-gp,0));stroke-width:calc(1.5 + .85 * var(--ces-gp,0))}.ces-knob-star-core{stroke-linejoin:round;stroke-width:calc(.72 + .46 * var(--ces-gp,0))}.ces-knob-star-glint{fill:rgba(255,255,255,.82)}.ces-root[data-ces-brand='gemini'] :is(.ces-stars,.ces-energy){display:none!important}.ces-root[data-ces-brand='gemini'] .ces-fill{width:calc(var(--ces-fill,14px) + 14px);max-width:100%;border-radius:999px}.ces-root[data-ces-brand='gemini'] .ces-claude-canvas{border-radius:999px}.ces-root[data-ces-brand='gemini'] .ces-ticks{z-index:3}.ces-root[data-ces-brand='gemini'][data-energy='1'] .ces-track{box-shadow:0 0 calc(var(--ces-energy,0) * 12px) var(--ces-gg),inset 0 0 0 1px rgba(255,255,255,.12)}.ces-root[data-ces-brand='gemini'] .ces-knob{z-index:4;width:34px;height:34px;margin:-17px 0 0 -17px;background:transparent!important;box-shadow:none!important;display:grid;place-items:center;filter:drop-shadow(0 1.5px 3px rgba(15,23,42,.26)) drop-shadow(0 0 8px var(--ces-gk))}.ces-root[data-ces-brand='gemini'] .ces-knob-star{display:block;transition:transform .22s cubic-bezier(.22,1,.36,1)}.ces-root[data-ces-brand='gemini'] .ces-track:hover .ces-knob-star{transform:scale(1.06)}.ces-root[data-ces-brand='gemini'] .ces-track:active .ces-knob-star{transform:rotate(18deg) scale(1.1)}.ces-root[data-ces-brand='gemini'] .ces-tick{width:4.5px;height:4.5px;margin:-2.25px 0 0 -2.25px;border-radius:0;transform:rotate(45deg)}.ces-root[data-ces-brand='gemini'] .ces-tick.is-on{background:rgba(255,255,255,.72)}[data-ces-has-chk='1']>.ml-auto{display:flex!important}" +
    "html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p]{background:0 0!important;box-shadow:none!important;border:0!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] :is(.ces-fill,.ces-energy,.ces-stars,.ces-claude-canvas,.ces-knob-star){display:none!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ag-cs-orch-canvas{opacity:1!important;visibility:visible!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-track{overflow:visible!important;background:#94A3B824!important;box-shadow:inset 0 0 0 1px #FFFFFF17!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-track::after,html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-track>.ag-cs-prism-rim-cv{display:none!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-ticks{z-index:4}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-tick{width:3px!important;height:3px!important;margin:-1.5px 0 0 -1.5px!important;border-radius:50%!important;transform:none!important;background:#FFFFFF42!important;box-shadow:none!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-tick.is-on{background:#FFFFFFD1!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-knob{z-index:5;display:grid!important;place-items:center!important;width:26px!important;height:30px!important;margin:-15px 0 0 -13px!important;border-radius:8px!important;overflow:visible!important;filter:none!important;background:linear-gradient(#FFF,#E7ECF7)!important;box-shadow:0 3px 10px #0000007A,inset 0 1px 0 #FFF!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-knob .ces-knob-notch{display:block!important;background:#1E293B5C!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-knob::after{content:'';position:absolute;inset:-.75px;border-radius:inherit;padding:1.15px;pointer-events:none;background:radial-gradient(32px circle at var(--knob-px,-9999px) var(--knob-py,-9999px),#FFF 0%,#0000 72%),conic-gradient(#FFFFFFA6,#60A5FAE6,#8B5CF6EB,#FFFFFF59,#60A5FABF);mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);opacity:.88}" +
    "html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-track{background:#0F172A17;box-shadow:none}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-root[data-ces-brand='gemini'][data-energy='1'] .ces-track{box-shadow:0 0 calc(var(--ces-energy,0) * 10px) var(--ces-gg,#3B82F652)}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-tick{background:#0F172A42}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-tick.is-on{background:#FFFFFFD1}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-knob{box-shadow:0 1px 2px #0F172A29,0 0 0 1px #0F172A1A}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-root[data-ces-brand='gemini'] .ces-knob{background:transparent!important;box-shadow:none!important}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-ag-effort-row[data-ag-orch-p]{background:0 0!important;box-shadow:none!important}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-ag-effort-row[data-ag-orch-p] .ces-track{background:#0F172A14!important;box-shadow:inset 0 0 0 1px #0F172A13!important}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-ag-effort-row[data-ag-orch-p] .ces-tick{background:#0F172A38!important}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-ag-effort-row[data-ag-orch-p] .ces-tick.is-on{background:#FFFFFFDB!important}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-ag-effort-row[data-ag-orch-p] .ces-knob{background:linear-gradient(180deg,#272B36,#171A22)!important;box-shadow:0 3px 8px #0F172A4D,inset 0 1px 0 #FFFFFF38!important}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-ag-effort-row[data-ag-orch-p] .ces-knob .ces-knob-notch{background:#FFFFFF94!important}" +
    "@keyframes ces-spin{to{rotate:360deg}}html[data-ag-cs-style]:not(#_) :is(.agy-overlay[data-ag-cs-model-overlay='1'],[data-ces-panel-shell='1'])[data-ces-ov='effort']{width:auto!important;min-width:0!important;max-width:none!important;border-radius:18px!important;padding:12px 14px 14px!important}html[data-ag-cs-style]:not(#_) :is(.agy-overlay[data-ag-cs-model-overlay='1'],[data-ces-panel-shell='1'])[data-ces-ov='models']{width:auto!important;min-width:0!important;max-width:none!important;border-radius:16px!important;padding:6px!important}html[data-ag-cs-style] :is(.ces-cx-b,.ces-cx-list-head){display:none}html[data-ag-cs-style] .ces-root:focus-visible .ces-track{outline:2px solid var(--primary)!important;outline-offset:2px}html[data-ag-cs-style] .ces-cx-b{align-items:center;justify-content:center;border:0;background:none;color:var(--muted-foreground);cursor:pointer;transition:var(--_t1)}html[data-ag-cs-style] .ces-cx-b:is(:focus,:focus-visible){outline:none!important;box-shadow:none!important}html[data-ag-cs-style] .ces-cx-b:is(:hover,:focus-visible):not(:disabled){background:#80809124;color:var(--foreground)}html[data-ag-cs-style] [data-ces-layout='codex']{display:flex!important;flex-direction:column!important}html[data-ag-cs-style] [data-ces-layout='codex'] .ces-ag-section{contain:layout style}html[data-ag-cs-style] [data-ces-layout='codex'] .ces-ag-section>[role='separator']{display:none!important}html[data-ag-cs-style]:not(#_) [data-testid='model-selector-panel'][data-ces-view='effort']{width:min(300px,calc(100vw - 24px))!important;min-width:0!important;max-width:min(300px,calc(100vw - 24px))!important;max-height:none!important;overflow:visible!important}html[data-ag-cs-style] [data-ces-view='effort'][data-cd='b']>.ces-ag-section{--ag-prism-vx:-16px}html[data-ag-cs-style] [data-ces-view='effort']>:not(.ces-ag-section),html[data-ag-cs-style] [data-ces-view='effort'] .ces-ag-effort-title{display:none!important}html[data-ag-cs-style] [data-ces-view='effort'] :is(.ces-ag-effort-row,[data-testid='orchestrator-effort-bar']){padding:2px 0 0!important;min-height:0!important;background:none!important;box-shadow:none!important}html[data-ag-cs-style] [data-ces-view='effort'] :is(.ces-ag-effort-head,.ag-cs-orch-head){display:grid;grid-template-columns:30px minmax(0,1fr) 30px;place-items:center;row-gap:1px;padding-bottom:10px}html[data-ag-cs-style] [data-ces-view='effort'] :is(.ces-ag-effort-value,.ag-cs-orch-value){grid-area:1/2;font-size:15px;line-height:20px;font-weight:650}html[data-ag-cs-style] [data-ces-view='effort'] .ces-cx-m{grid-area:2/2;display:inline-flex;gap:3px;max-width:100%;padding:2px 8px;border-radius:999px;font-size:12.5px;line-height:17px}html[data-ag-cs-style] [data-ces-view='effort'] .ces-cx-m .ces-cx-model-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}html[data-ag-cs-style] [data-ces-view='effort'] .ces-cx-m>span:last-child{font-size:14px;line-height:1;opacity:.72;transition:var(--_t1)}html[data-ag-cs-style] [data-ces-view='effort'] .ces-cx-m:hover>span:last-child{transform:translateX(1.5px);opacity:1}html[data-ag-cs-style] [data-ces-view='effort'] .ces-cx-reset{grid-area:1/3/3;place-self:start end;width:28px;height:28px;padding:0;border-radius:50%;display:inline-flex;opacity:.8}html[data-ag-cs-style] [data-ces-view='effort'] .ces-cx-reset[data-at-default='1']{opacity:.38}html[data-ag-cs-style] [data-ces-view='effort'] .ces-cx-reset:disabled{opacity:.24;cursor:default}html[data-ag-cs-style] [data-ces-view='effort'] .ces-cx-reset.is-spin svg{animation:ces-spin 360ms var(--ag-ease-out)}html[data-ag-cs-style] [data-ces-view='effort'] .ces-inline{padding-top:2px}html[data-ag-cs-style]:not(#_) [data-testid='model-selector-panel'][data-ces-view='models']{width:auto!important;min-width:268px!important;max-width:min(340px,calc(100vw - 24px))!important;max-height:min(26rem,calc(100vh - 96px))!important}html[data-ag-cs-style] [data-ces-view='models'] .ces-ag-section{display:none!important}html[data-ag-cs-style] [data-ces-view='models'] .ces-cx-list-head{order:-1;display:flex;align-items:center;gap:6px;padding:3px 6px 6px;margin-bottom:2px;border-bottom:1px solid var(--ag-cs-border-1);user-select:none!important}html[data-ag-cs-style] [data-ces-view='models'] .ces-cx-list-head .ces-cx-back{width:24px;height:24px;padding:0;border-radius:7px;display:inline-flex;font-size:15px}html[data-ag-cs-style] [data-ces-view='models'] .ces-cx-list-head span{font-size:12px;font-weight:550;color:var(--muted-foreground)}html[data-ag-cs-style] [data-ces-view='models'] :is([role='menuitem'],[data-testid='model-selector-item']){border-radius:10px!important;min-height:32px!important}html[data-ag-cs-style] [data-ces-view='models'] [data-ces-model-selected='true'][data-ces-has-chk='0']::after{content:'\\2713';margin-left:6px;font-size:12.5px;font-weight:600;opacity:.88}html[data-ag-cs-style][data-ag-cs-motion='off'] :is(.ces-cx-reset.is-spin svg,[data-ces-layout='codex']>*){animation:none!important}"
  ) /*SLIDER_CSS_END*/;

  function getPack(lang) {
    return EFFORT_SETTINGS_I18N[lang] || EFFORT_SETTINGS_I18N.en;
  }

  function createGeminiTheme(deps) {
    var clamp01 = deps.clamp01, parseHexRgb = deps.parseHexRgb, hash01 = deps.hash01, valueNoise = deps.valueNoise, DRW = deps._DRW, normEffTxt = deps.normEffTxt;
    var W = [255, 255, 255], lr = function (a, b, t) { return [0, 1, 2].map(function (i) { return (a[i] + (b[i] - a[i]) * t + 0.5) | 0; }); };
    var PAL = '93c5fd,60a5fa,3b82f6;60a5fa,2563eb,1e3a8a;a855f7,7c3aed,6d28d9;8b5cf6,6d28d9,3b0764|7dd3fc,60a5fa,3b82f6;60a5fa,3b82f6,1d4ed8;c084fc,a855f7,7c3aed;c4b5fd,9333ea,5b21b6'.split('|').map(function (m) {
      return m.split(';').map(function (r) { return r.split(',').map(parseHexRgb); });
    });
    var TIER = Object.create(null);
    'minimal:38bdf8,0,.22;low:3b82f6,0,.44;medium:1d4ed8,1,.68;high:9333ea,2,.86;xhigh:5b21b6,3,1'.split(';').forEach(function (r) {
      var p = r.split(':'), v = p[1].split(',');
      TIER[p[0]] = { tx: '#' + v[0], p: v[1] / 3, d: +v[2] };
    });
    TIER.max = TIER.xhigh;
    function stops(p, dk) {
      var L = PAL[dk ? 1 : 0], f = clamp01(p) * 3, i0 = Math.min(3, f | 0), t = f - i0;
      return [0, 1, 2].map(function (i) { return lr(L[i0][i], L[Math.min(3, i0 + 1)][i], t); });
    }
    function tierFor(lbl, idx, cnt, off) {
      var nk = normEffTxt(lbl);
      if (nk && TIER[nk]) return TIER[nk];
      var f = off ? 1 : 0, r = clamp01(((typeof idx === 'number' ? idx : 0) - f) / Math.max(1, (Number(cnt) || 0) - 1 - f));
      return TIER[r <= 0.2 ? 'low' : r <= 0.55 ? 'medium' : r <= 0.85 ? 'high' : 'xhigh'];
    }
    function visualFor(pct, lvls, off, dk) {
      var p = clamp01(pct), ls = Array.isArray(lvls) ? lvls : [], n = ls.length, mx = Math.max(0, n - 1);
      var gt = function (i) { return tierFor(ls[i] && (ls[i].effort || ls[i].label), i, n, off); };
      var f = p * mx, i0 = Math.min(mx, f | 0), a = gt(i0), b = gt(Math.min(mx, i0 + 1)), t = clamp01(f - i0);
      var gp = a.p + (b.p - a.p) * t, st = stops(gp, dk), R = function (c) { return 'rgb(' + c + ')'; };
      return { fillBg: 'linear-gradient(90deg,rgba(' + st[0] + ',0) 0%,' + R(st[1]) + ' 56%,' + R(st[2]) + ' 100%)', gt: R(lr(st[0], W, dk ? 0.6 : 0.72)), r: [lr(st[0], W, 0.45), st[0], st[1], st[2]].map(R), gg: 'rgba(' + st[1] + ',' + (dk ? 0.48 : 0.34) + ')', gk: 'rgba(' + st[1] + ',' + ((dk ? 0.5 : 0.34) + 0.34 * gp).toFixed(2) + ')', gp: gp, d: a.d + (b.d - a.d) * t };
    }
    function paintAurora(C, w, h, t, nf, pm, dk) {
      if (!C || w <= 0 || h <= 0) return;
      var cl = clamp01, P = Math.pow, k = 0.44 + 0.56 * cl(nf), q = t || 0, st = stops(pm, dk);
      var sp = function (u) { return (u = cl(u)) <= 0.5 ? lr(st[0], st[1], u * 2) : lr(st[1], st[2], u * 2 - 1); };
      var rg = function (c, a) { return 'rgba(' + c + ',' + cl(a).toFixed(2) + ')'; };
      var gf = function (y, H, s) { var g = C.createLinearGradient(0, 0, w, 0); for (var i = 0; i < s.length; i += 2) g.addColorStop(s[i], s[i + 1]); C.fillStyle = g; C.fillRect(0, y, w, H); };
      C.clearRect(0, 0, w, h);
      gf(0, h, [0, rg(st[0], 0), 0.28, rg(sp(0.28), 0.16 * k), 0.68, rg(sp(0.68), 0.4 * k), 1, rg(st[2], (dk ? 0.52 : 0.44) * k)]);
      var hq = C.quadraticCurveTo, md = function (v) { return ((v % 1) + 1) % 1; };
      var dm = function (x, y, r, cv) {
        if (!hq) return C.fillRect(x - r * 0.6, y - r * 0.6, r * 1.2, r * 1.2);
        var d = r * (1 - cv * 0.72) * 0.25, Q = function (a, b, e, f) { C.quadraticCurveTo(x + a, y + b, x + e, y + f); };
        C.beginPath(); C.moveTo(x, y - r); Q(d, -d, r, 0); Q(d, d, 0, r); Q(-d, d, -r, 0); Q(-d, -d, 0, -r); C.fill();
      };
      for (var r = 0; r < 5; r++) {
        var cy = (r + 0.5) * h / 5, rw = DRW[r];
        for (var c = 0, cx; (cx = c * 5.6 + (r & 1 ? 2.8 : 0)) < w - 1; c++) {
          if (cx < 2) continue;
          var u = cl(cx / w), lf = cl((u - 0.04) / 0.3), hj = hash01(c, r, 13);
          if (lf <= 0.01 || hj > 0.25 + 0.75 * cl(k * 0.52 + u * 0.72)) continue;
          var ps = Math.max(P(1 - md(u * rw[0] * 0.55 - q * rw[1] * 0.52 * (0.7 + 0.5 * k) + rw[2]), 3.5), P(1 - md(u * rw[3] * 0.72 - q * rw[4] * 0.46 + rw[5]), 4.1) * 0.7);
          var sh = cl(ps * (0.36 + 0.64 * u) * (0.65 + 0.35 * hash01(c, r, 41))), fc = sp(u + (r - 2) * 0.035 + (hj - 0.5) * 0.08), br = (1.38 + 0.88 * P(u, 0.9) + 0.32 * (hj - 0.5)) * (0.86 + 0.16 * k);
          C.fillStyle = rg(fc, lf * (0.34 + 0.56 * u) * (0.72 + 0.28 * valueNoise(c, r, q, 0.85, 67)) * (dk ? 0.96 : 0.88)); dm(cx, cy, br, sh > 0.32 ? 0.58 : 0.12);
          if (sh > 0.14) { C.fillStyle = rg(lr(fc, W, dk ? 0.74 : 0.82), lf * sh * (0.48 + 0.48 * k)); dm(cx, cy, br * (0.66 + 0.48 * sh), 0.76); }
        }
      }
      gf(0.75, 1.2, [0, rg(W, 0), 0.35, rg(W, dk ? 0.16 : 0.5), 1, rg(sp(0.95), dk ? 0.42 : 0.52)]);
    }
    return { tierFor: tierFor, visualFor: visualFor, paintAurora: paintAurora };
  }

  function mountGeminiKnobSvg(doc, knobEl, seq) {
    var kRimGr = null, kRimSt = [];
    if (typeof doc.createElementNS === 'function') {
      var gId = 'ces-g' + seq, rId = 'ces-r' + seq, spD = 'M15 2C15.98 9.95 20.05 14.02 28 15C20.05 15.98 15.98 20.05 15 28C14.02 20.05 9.95 15.98 2 15C9.95 14.02 14.02 9.95 15 2Z';
      var ns = function (t, a, p) { var e = doc.createElementNS('http://www.w3.org/2000/svg', t); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; };
      var kSvg = ns('svg', { class: 'ces-knob-star', 'data-ces-part': 'knob-star', viewBox: '0 0 30 30', 'aria-hidden': 'true' }, knobEl), kDf = ns('defs', {}, kSvg);
      var kGr = ns('linearGradient', { id: gId, x1: '12%', y1: '8%', x2: '88%', y2: '92%' }, kDf), rU = 'url(#' + rId + ')';
      ['0%', '68%'].forEach(function (o) { ns('stop', { offset: o, 'stop-color': '#fff' }, kGr); });
      ns('stop', { offset: '100%', class: 'ces-knob-star-stop' }, kGr);
      kRimGr = ns('linearGradient', { id: rId, x1: 2, y1: 2, x2: 28, y2: 28, gradientUnits: 'userSpaceOnUse' }, kDf);
      for (var ri = 0; ri < 4; ri++) kRimSt.push(ns('stop', { offset: (ri * 33) + '%' }, kRimGr));
      ns('path', { class: 'ces-knob-star-aura', stroke: rU, d: spD }, kSvg);
      ns('path', { class: 'ces-knob-star-core', fill: 'url(#' + gId + ')', stroke: rU, d: spD }, kSvg);
      ns('path', { class: 'ces-knob-star-glint', d: 'M15 5C14.48 10.6 11.55 13.55 6 15C11.1 14.65 14.25 11.6 15 5Z' }, kSvg);
    } else {
      var sp = doc.createElement('span'); sp.className = 'ces-knob-star'; sp.setAttribute('data-ces-part', 'knob-star'); knobEl.appendChild(sp);
    }
    return { kRimGr: kRimGr, kRimSt: kRimSt };
  }

  function createCodexLayoutCtrl(d) {
    var doc = d.doc, win = d.win, lay = d.panelLayout === 'classic' ? 'classic' : 'codex', vw = 'effort', cx = null, rstT = null, vt = null, vtCl = null;
    var sa = function (e, k, v) { if (e && e.getAttribute(k) !== v) e.setAttribute(k, v); };
    var al = function (e, s) { if (e && e.getAttribute('aria-label') !== s) { e.setAttribute('aria-label', s); e.title = s; } };
    var isCx = function () { return lay !== 'classic'; };
    var mk = function (t, c, p, par, tx) { var e = doc.createElement(t); if (c) e.className = c; if (p) e.setAttribute('data-ces-part', p); e.setAttribute('data-ag-owned', '1'); if (tx) e.textContent = tx; if (par) par.appendChild(e); return d.markNoTranslate(e); };
    var bt = function (c, par, f) { var b = mk('button', 'ces-cx-b ' + c, 0, par); b.type = 'button'; b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); f(e); }); return b; };
    function defE(c, p) {
      var ls = p && !p.locked && p.levels; if (!ls || ls.length < 2) return null;
      var rd = p.orchestratorTunable ? d.orchDef(c) : null, dp = rd && rd.label && d.parseModelLabel(rd.label), f = function (fn) { return ls.find(fn); };
      return (dp && d.slug(dp.base) === d.slug(p.baseName) && f(function (x) { return x.effort === dp.effort; })) || f(function (x) { return x.modelOption && (x.modelOption.isDefault || x.modelOption.default); }) || f(function (x) { return x.effort === 'medium'; }) || f(function (x) { return x.effort === 'high'; }) || ls[(ls.length - 1) >> 1];
    }
    function clrVt(sk) { if (sk && vt) { try { vt.skipTransition && vt.skipTransition(); } catch (e) {} } vt = null; var fn = vtCl; vtCl = null; if (fn) { try { fn(); } catch (e) {} } }
    function clrRstT() { if (!rstT) return; var ct = (win && win.clearTimeout) || (typeof clearTimeout === 'function' ? clearTimeout : null); if (ct) ct(rstT); rstT = null; }
    function apV(p, nv, kb) {
      if (!p) return;
      var l = isCx() ? 'codex' : 'classic', v = l === 'codex' ? (nv === 'models' ? 'models' : 'effort') : 'classic', ov = d.getShell() || (p.closest && p.closest('.agy-overlay'));
      var pv = p.getAttribute && p.getAttribute('data-ces-view'), sw = l === 'codex' && ((pv === 'effort' && v === 'models') || (pv === 'models' && v === 'effort')), dir = v === 'models' ? 'f' : 'b';
      var go = function (fb) {
        vw = v; sa(p, 'data-ces-layout', l); sa(p, 'data-ces-view', v);
        if (sw && fb) sa(p, 'data-cd', dir); else if (p.removeAttribute) p.removeAttribute('data-cd');
        if (ov) l === 'codex' ? sa(ov, 'data-ces-ov', v) : ov.removeAttribute('data-ces-ov');
        sa(cx && cx.m, 'aria-expanded', String(v === 'models'));
        if (v === 'models') { try { win && win.__agPrism && win.__agPrism.syncModelPanel && win.__agPrism.syncModelPanel(); } catch (e) {} }
        if (kb) { try { var fe = v === 'models' ? p.querySelector('[data-ces-model-selected="true"],[role="menuitem"],[data-testid="model-selector-item"]') : (cx && cx.m); fe && fe.focus && fe.focus(); } catch (e) {} }
        else if (v === 'effort' && doc && doc.activeElement === (cx && cx.m)) { try { cx.m.blur && cx.m.blur(); } catch (e) {} }
      };
      clrVt(1);
      if (sw && ov && typeof (doc && doc.startViewTransition) === 'function' && !d.isPrismMotionOff(doc, win) && d.getPrismRootAttr(doc, win, 'data-ag-cs-motion') !== 'low') {
        var el = doc.documentElement, pR = (el && el.style && el.style.viewTransitionName) || '', s = ov.style, r0 = ov.getBoundingClientRect && ov.getBoundingClientRect(), p0 = ov.parentElement, pm = p0 && p0.style && p0.style.transform && p0.style.transform.match(/translate(?:3d)?\(\s*([-\d.]+)px\s*,\s*([-\d.]+)px/), sd = (ov.getAttribute && ov.getAttribute('data-side')) === 'bottom' ? 'b' : 't';
        vw = v;
        vtCl = function () { if (s) s.viewTransitionName = ''; if (el && el.style) el.style.viewTransitionName = pR; el && el.removeAttribute && el.removeAttribute('data-cv'); };
        if (el && el.style) el.style.viewTransitionName = 'none';
        if (s) s.viewTransitionName = 'cm';
        sa(el, 'data-cv', sd);
        try {
          var vti = doc.startViewTransition({ update: function () {
            d.withMut(function () { go(0); });
            if (r0 && pm) {
              var r1 = ov.getBoundingClientRect && ov.getBoundingClientRect(), ali = ov.getAttribute && ov.getAttribute('data-align'), dx = ali === 'end' ? r1.right - r0.right : ali === 'center' ? (r1.left + r1.right - r0.left - r0.right) / 2 : 0, dy = sd === 'b' ? 0 : r1.bottom - r0.bottom;
              if (dx * dx + dy * dy > 0.25) p0.style.transform = 'translate(' + (+pm[1] - dx).toFixed(1) + 'px,' + (+pm[2] - dy).toFixed(1) + 'px)';
            }
          }, types: ['c' + dir] });
          vt = vti;
          var dn = function () { if (vt === vti) clrVt(0); };
          vti && vti.ready && vti.ready.catch && vti.ready.catch(function () {});
          vti && vti.finished && vti.finished.then && vti.finished.then(dn, dn);
          return;
        } catch (e) { clrVt(0); }
      }
      go(1);
    }
    function rstE() {
      if (d.isTrigLocked(doc, d.resolveCurTrigger())) return;
      var c = d.getLiveContext(), p = d.getActiveProfile(c), df = defE(c, p);
      if (!p || !df) return;
      if (p.baseName && (p.isOrchestrator ? d.orchEffMap : d.effMap).delete(p.baseName)) d.saveEffMem(win, d.effMap, d.orchEffMap);
      if (p.currentEffort !== df.effort) d.selectEffort(df);
      else d.withMut(function () { d.syncAgDom(c, p); });
      d.withMut(d.notifySeatListeners);
      var st = (win && win.setTimeout) || (typeof setTimeout === 'function' ? setTimeout : null);
      if (cx && cx.r && st && !d.isPrismMotionOff(doc, win)) { clrRstT(); cx.r.classList && cx.r.classList.remove('is-spin'); cx.r.classList && cx.r.classList.add('is-spin'); rstT = st(function () { rstT = null; cx && cx.r && cx.r.classList && cx.r.classList.remove('is-spin'); }, 380); }
    }
    function syCx(p, c, pf, ob) {
      if (!p || !pf || !cx) return;
      var l = isCx() ? 'codex' : 'classic', tx = (CX_I18N[d.normSliderLang(d.getPrismRootAttr(doc, win, 'data-ag-cs-lang'), win)] || CX_I18N.en).split('|');
      var mt = pf.isOrchestrator ? 'Orchestrator' + (pf.orchestratorTunable && pf.baseName ? ' · ' + pf.baseName : '') : (pf.baseName || (pf.modelOption && pf.modelOption.label) || '');
      if (p.getAttribute('data-ces-layout') !== l || !p.getAttribute('data-ces-view')) apV(p, vw, 0);
      if (cx.n.textContent !== mt) cx.n.textContent = mt;
      sa(cx.m, 'aria-label', tx[0] + (mt ? ': ' + mt : ''));
      var dl = defE(c, pf), dis = Boolean(pf.locked || d.isTrigLocked(doc, d.resolveCurTrigger()) || !dl);
      cx.r.disabled = dis; sa(cx.r, 'data-at-default', dis || pf.currentEffort === dl.effort ? '1' : '0'); al(cx.r, tx[1]);
      if (cx.t.textContent !== tx[0]) cx.t.textContent = tx[0];
      al(cx.b, tx[2]);
      var oh = ob && isCx() && ob.querySelector('.ag-cs-orch-head');
      if (oh && !oh.querySelector('.ces-cx-m')) { var omb = bt('ces-cx-m', oh, function (e) { apV(p, 'models', !e.detail); }); mk('span', 'ces-cx-model-name', 0, omb, 'Orchestrator'); sa(mk('span', '', 0, omb, '›'), 'aria-hidden', 'true'); }
    }
    function mountHead(panel, head, sp) {
      vw = 'effort';
      var mBtn = bt('ces-cx-m ces-cx-model-btn', head, function (e) { apV(panel, 'models', !e.detail); }), mNm = mk('span', 'ces-cx-model-name', 0, mBtn), chv = mk('span', '', 0, mBtn, '›'), rBtn = bt('ces-cx-reset', head, rstE);
      if (typeof doc.createElementNS === 'function') { var rNS = 'http://www.w3.org/2000/svg', rSv = doc.createElementNS(rNS, 'svg'), rPt = doc.createElementNS(rNS, 'path'), rAt = { width: '15', height: '15', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }; for (var rk in rAt) rSv.setAttribute(rk, rAt[rk]); rPt.setAttribute('d', 'M21 12a9 9 0 1 1-3-6.7M21 3v6h-6'); rSv.appendChild(rPt); rBtn.appendChild(rSv); } else rBtn.textContent = '↺';
      sa(mBtn, 'aria-haspopup', 'menu'); sa(chv, 'aria-hidden', 'true');
      Promise.resolve().then(function () { if (vw === 'effort' && doc && doc.activeElement === mBtn) { try { mBtn.blur && mBtn.blur(); } catch (e) {} } });
      var lH = mk('div', 'ces-cx-list-head'), bBtn = bt('ces-cx-back', lH, function (e) { apV(panel, 'effort', !e.detail); }), lT = mk('span', '', 0, lH);
      bBtn.textContent = '‹';
      ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'].forEach(function (n) { lH.addEventListener(n, sp); });
      cx = { m: mBtn, n: mNm, r: rBtn, h: lH, t: lT, b: bBtn };
      return lH;
    }
    function unmount(panel, shell) {
      clrRstT(); clrVt(1);
      if (panel) {
        panel.removeAttribute && (panel.removeAttribute('data-ces-layout'), panel.removeAttribute('data-ces-view'), panel.removeAttribute('data-cd'));
        var ov = panel.closest && panel.closest('.agy-overlay'); ov && ov.removeAttribute && ov.removeAttribute('data-ces-ov');
        var list = panel.querySelectorAll ? panel.querySelectorAll('.ag-cs-orch-head .ces-cx-m') : [];
        for (var i = 0; i < list.length; i++) list[i].remove && list[i].remove();
      }
      if (shell && shell.removeAttribute) { try { shell.removeAttribute('data-ces-ov'); } catch (e) {} }
      if (cx && cx.h && cx.h.remove) cx.h.remove();
      cx = null; vw = 'effort';
    }
    return {
      isCx: isCx,
      vw: function () { return vw; },
      cx: function () { return cx; },
      apV: apV,
      syCx: syCx,
      mountHead: mountHead,
      unmount: unmount,
      setLay: function (nl, panel) {
        var nx = nl === 'classic' ? 'classic' : 'codex'; if (nx === lay) return; lay = nx;
        if (panel) d.withMut(function () { apV(panel, 'effort', 0); var c = d.getLiveContext(); if (c) d.syncAgDom(c, d.getActiveProfile(c)); });
      },
    };
  }

  return Object.freeze({
    EFFORT_SETTINGS_I18N: EFFORT_SETTINGS_I18N,
    CX_I18N: CX_I18N,
    SLIDER_CSS_EXT: SLIDER_CSS_EXT,
    getPack: getPack,
    createGeminiTheme: createGeminiTheme,
    mountGeminiKnobSvg: mountGeminiKnobSvg,
    createCodexLayoutCtrl: createCodexLayoutCtrl,
  });
});
