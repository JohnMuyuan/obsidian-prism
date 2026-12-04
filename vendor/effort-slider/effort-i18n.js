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
  });

  var SET_TITLE_I18N = Object.freeze({ 'zh-CN': '推理等级滑条设置', 'zh-TW': '推理等級滑桿設定', en: 'Effort Slider', ja: '推論スライダー設定', ko: '추론 슬라이더 설정', es: 'Ajustes de esfuerzo', fr: 'Réglages d’effort', de: 'Aufwandsregler-Einstellungen', tr: 'Çaba kaydırıcısı ayarları' });
  var SET_HEAD_I18N = Object.freeze({ 'zh-CN': '推理等级滑条', 'zh-TW': '推理等級滑桿', en: 'Effort Slider', ja: '推論スライダー', ko: '추론 슬라이더', es: 'Nivel de esfuerzo', fr: 'Niveau d’effort', de: 'Aufwandsregler', tr: 'Çaba kaydırıcısı' });
  var FIXED_I18N = Object.freeze({ 'zh-CN': '固定', 'zh-TW': '固定', en: 'Fixed', ja: '固定', ko: '고정', es: 'Fijo', fr: 'Fixe', de: 'Fest', tr: 'Sabit' });
  var CX_I18N = Object.freeze({ 'zh-CN': '选择模型|重置|返回', 'zh-TW': '選擇模型|重設|返回', en: 'Select model|Reset|Back', ja: 'モデル選択|リセット|戻る', ko: '모델 선택|초기화|뒤로', es: 'Modelo|Reset|Atrás', fr: 'Modèle|Reset|Retour', de: 'Modell|Reset|Zurück', tr: 'Model seç|Sıfırla|Geri' });
  var S_K = Object.freeze({ motion: { l: 'motionLbl', o: { fast: ['fastLbl', 'fastHint'], quick: ['quickLbl', 'quickHint'], full: ['fullLbl', 'fullHint'] } }, ticks: { l: 'ticksLbl', o: { highlight: ['hiLbl', 'hiHint'], dim: ['dimLbl', 'dimHint'], hidden: ['hidLbl', 'hidHint'] } } });

  var SLIDER_CSS = (typeof globalThis === 'object' && globalThis && globalThis.__agEffortSliderCss) || /*SLIDER_CSS_START*/ (
    "@keyframes ces-sweep{0%{transform:translateX(100%)}100%{transform:translateX(-100%)}}@keyframes ces-star-sweep{0%{transform:translate3d(0,0,0);opacity:0}6%,94%{opacity:1}100%{transform:translate3d(-100%,0,0);opacity:0}}.ces-inline,.ces-root,.ces-track,.ces-ag-section,.ces-ag-effort-row{box-sizing:border-box}.ces-inline,.ces-root,.ces-ag-section{user-select:none!important;-webkit-user-select:none!important;-webkit-tap-highlight-color:transparent!important}.ces-inline{width:100%;padding-top:6px}.ces-root{position:relative;width:100%;outline:none!important;box-shadow:none!important}.ces-track{position:relative;width:100%;height:28px;border-radius:999px;background:rgba(128,128,145,.18);box-shadow:inset 0 1px 2px rgba(0,0,0,.24),inset 0 0 0 1px rgba(255,255,255,.06);cursor:pointer;touch-action:none;transition:opacity .15s,box-shadow .2s}.ces-root[data-energy='1'] .ces-track{box-shadow:0 0 calc(var(--ces-energy,0) * 16px) rgba(168,85,247,.5),inset 0 1px 2px rgba(0,0,0,.24)}.ces-root[data-energy='0'] .ces-star,.ces-root[data-energy='0'] .ces-energy__sweep{animation-play-state:paused}.ces-track.is-locked{opacity:.45;cursor:not-allowed;filter:saturate(.25)}.ces-fill,.ces-energy,.ces-stars{position:absolute;top:0;left:0;bottom:0;width:var(--ces-fill,14px);border-radius:14px 0 0 14px;pointer-events:none}.ces-fill{background:var(--ces-fill-bg,#4d93f8);overflow:hidden}.ces-energy{overflow:hidden;opacity:var(--ces-energy,0);transition:opacity .2s;background:linear-gradient(90deg,#3b1178,#6d28d9 30%,#9333ea 62%,#c084fc)}.ces-energy__sweep{position:absolute;inset:0;background:linear-gradient(100deg,transparent 18%,rgba(255,255,255,.3) 50%,transparent 82%);transform:translateX(100%);animation:ces-sweep 2.4s linear infinite;pointer-events:none}.ces-stars{opacity:var(--ces-star-opacity,0);transition:opacity .2s;overflow:hidden}.ces-star{position:absolute;left:0;right:0;height:3px;margin-top:-1.5px;pointer-events:none;animation:ces-star-sweep linear infinite}.ces-star__dot{position:absolute;left:100%;top:0;width:3px;height:3px;margin-left:-1.5px;border-radius:50%;background:#f5f3ff;box-shadow:0 0 5px rgba(216,180,254,.95);opacity:var(--ces-b,1);transform:scale(var(--ces-b,1))}.ces-ticks{position:absolute;inset:0;pointer-events:none}.ces-tick{position:absolute;top:50%;width:3px;height:3px;margin:-1.5px 0 0 -1.5px;border-radius:50%;background:rgba(255,255,255,.28);pointer-events:none;transition:background-color .12s}.ces-tick.is-on{background:rgba(255,255,255,.65)}.ces-tick.is-dim{background:rgba(255,255,255,.28)}.ces-knob{position:absolute;top:50%;left:var(--ces-fill,14px);width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;background:#fff;box-shadow:0 1px 5px rgba(0,0,0,.34),0 0 0 .5px rgba(0,0,0,.06);pointer-events:none}.ces-root[data-ces-dragging='1'] .ces-knob{will-change:transform}.ces-root[data-theme='claude'] .ces-stars,.ces-root[data-theme='claude'] .ces-energy{display:none!important}.ces-root[data-theme='claude'] .ces-track{background:rgba(128,128,145,.16);box-shadow:inset 0 1px 2px rgba(0,0,0,.22),inset 0 0 0 1px rgba(255,255,255,.08)}.ces-root[data-theme='claude'][data-energy='1'] .ces-track{box-shadow:0 0 16px rgba(167,139,250,.45),inset 0 1px 2px rgba(0,0,0,.22)}.ces-root[data-theme='claude'] .ces-knob{width:24px;height:30px;margin:-15px 0 0 -12px;border-radius:7px;box-shadow:0 2px 6px rgba(0,0,0,.4),0 0 0 .5px rgba(0,0,0,.12);display:flex;align-items:center;justify-content:center}.ces-knob-notch{display:none;width:2px;height:10px;border-radius:999px;background:rgba(0,0,0,.28)}.ces-root[data-theme='claude'] .ces-knob-notch{display:block}.ces-knob-star,.ces-knob-star-glint{pointer-events:none}.ces-knob-star{display:none;width:33px;height:33px;overflow:visible}.ces-knob-star-stop{stop-color:var(--ces-gt)}.ces-knob-star-aura{fill:none;stroke-linejoin:round;opacity:calc(.06 + .16 * var(--ces-gp,0));stroke-width:calc(1.5 + .85 * var(--ces-gp,0))}.ces-knob-star-core{stroke-linejoin:round;stroke-width:calc(.72 + .46 * var(--ces-gp,0))}.ces-knob-star-glint{fill:rgba(255,255,255,.82)}.ces-root[data-ces-brand='gemini'] :is(.ces-stars,.ces-energy){display:none!important}.ces-root[data-ces-brand='gemini'] .ces-fill{width:calc(var(--ces-fill,14px) + 14px);max-width:100%;border-radius:999px}.ces-root[data-ces-brand='gemini'] .ces-claude-canvas{border-radius:999px}.ces-root[data-ces-brand='gemini'] .ces-ticks{z-index:3}.ces-root[data-ces-brand='gemini'][data-energy='1'] .ces-track{box-shadow:0 0 calc(var(--ces-energy,0) * 12px) var(--ces-gg),inset 0 0 0 1px rgba(255,255,255,.12)}.ces-root[data-ces-brand='gemini'] .ces-knob{z-index:4;width:34px;height:34px;margin:-17px 0 0 -17px;background:transparent!important;box-shadow:none!important;display:grid;place-items:center;filter:drop-shadow(0 1.5px 3px rgba(15,23,42,.26)) drop-shadow(0 0 8px var(--ces-gk))}.ces-root[data-ces-brand='gemini'] .ces-knob-star{display:block;transition:transform .22s cubic-bezier(.22,1,.36,1)}.ces-root[data-ces-brand='gemini'] .ces-track:hover .ces-knob-star{transform:scale(1.06)}.ces-root[data-ces-brand='gemini'] .ces-track:active .ces-knob-star{transform:rotate(18deg) scale(1.1)}.ces-root[data-ces-brand='gemini'] .ces-tick{width:4.5px;height:4.5px;margin:-2.25px 0 0 -2.25px;border-radius:0;transform:rotate(45deg)}.ces-root[data-ces-brand='gemini'] .ces-tick.is-on{background:rgba(255,255,255,.72)}.ces-claude-canvas{position:absolute;left:0;top:0;border-radius:14px 0 0 14px;display:none;pointer-events:none}.ces-root[data-theme='claude'][data-energy='1'] .ces-claude-canvas{display:block}@keyframes ces-claude-rise{0%{transform:translateY(20%) scale(.98);opacity:.15}60%{opacity:1}85%{transform:translateY(-2%) scale(1.01)}100%{transform:none;opacity:1}}.ces-ag-effort-value:is(.is-claude-changing,.ces-text-rise){animation:ces-claude-rise .24s cubic-bezier(.2,.85,.25,1)}[data-testid='model-selector-panel'].ces-ag-panel-enhanced{max-height:26rem!important}.ces-ag-section,.ces-ag-effort-row,.ces-track{outline:none!important}.ces-ag-section,.ces-ag-effort-row{display:flex;flex-direction:column;width:100%}.ces-ag-section{flex-shrink:0}.ces-ag-effort-row{padding:6px 8px 8px;border-radius:6px;transition:box-shadow .2s,background-color .2s}.ces-ag-effort-row:hover{background:rgba(128,128,145,.08)}.ces-ag-effort-row[data-ces-max='true'],[data-ces-effort-row='true'][data-ces-max='true']{box-shadow:inset 0 0 0 1px rgba(139,92,246,.42),0 0 14px -4px rgba(139,92,246,.45)!important;background:rgba(139,92,246,.06)}.ces-ag-effort-head{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:18px;padding:1px 0;font-size:12px;line-height:16px;overflow-y:clip;overflow-clip-margin:10px}.ces-ag-effort-title{display:inline-flex;align-items:center;gap:6px;color:inherit;font-weight:500;opacity:.9}.ces-ag-effort-value{position:relative;z-index:1;display:inline-block;font-size:12px;font-weight:600;transition:color .15s}.ces-ag-effort-value::before,.ces-ag-effort-value::after{content:'';position:absolute;border-radius:999px;pointer-events:none;opacity:0;z-index:-1}.ces-ag-effort-value::before{inset:-4px -8px;background:radial-gradient(ellipse,rgba(255,255,255,.45),var(--ces-glow-color,rgba(192,132,252,.55)) 48%,transparent 76%)}.ces-ag-effort-value::after{top:50%;left:50%;width:52px;height:26px;transform:translate(-50%,-50%) scale(.6);background:radial-gradient(ellipse,var(--ces-glow-color,rgba(168,85,247,.85)),var(--ces-glow-color,rgba(168,85,247,.45)) 45%,transparent 75%);filter:blur(8px)}@keyframes ces-glow-flash{0%{opacity:.95;transform:translate(-50%,-50%) scale(.65)}25%{opacity:1;transform:translate(-50%,-50%) scale(1.18)}100%{opacity:0;transform:translate(-50%,-50%) scale(1.55)}}@keyframes ces-text-bloom{0%{opacity:.85;transform:scale(.92)}30%{opacity:1;transform:scale(1.12)}100%{opacity:0;transform:scale(1.24)}}.ces-ag-effort-value.is-glowing::before{animation:ces-text-bloom .4s cubic-bezier(.16,1,.3,1) forwards}.ces-ag-effort-value.is-glowing::after{animation:ces-glow-flash .4s cubic-bezier(.16,1,.3,1) forwards}@media (prefers-reduced-motion:reduce){:root:not([data-ag-cs-ignore-rm='1']) :is(.ces-panel-shaking,.ces-ag-effort-value.is-glowing,.ces-ag-effort-value.is-glowing::before,.ces-ag-effort-value.is-glowing::after,.ces-ag-effort-value.ces-text-rise,.ces-ag-effort-value.is-claude-changing){animation:none!important}}html[data-ces-slider-ready='1'] [data-ces-hide-panel='1'],html[data-ces-slider-ready='1'] [data-ag-cs-orch-l3='1']{display:none!important;visibility:hidden!important;pointer-events:none!important;opacity:0!important}html[data-ces-slider-ready='1'] [role='menuitem'][data-ces-effort-group-item='1']>span.shrink-0:last-child,html[data-ces-slider-ready='1'] [data-ces-orch-row='1']>svg:last-child:not(:first-child):not(.lucide-check),html[data-ces-slider-ready='1'] [data-ces-orch-row='1']>span[data-ces-has-icon='1']:last-child:not(:first-child),html[data-ces-slider-ready='1'] [data-ces-orch-row='1']>:is(div,span):last-child>svg:last-child:not(.lucide-check){display:none!important}html[data-ces-slider-ready='1'] [role='menuitem'][data-ces-effort-group-item='1']>.group-hover\\:hidden,[data-ces-has-chk='1']>.ml-auto{display:flex!important}[role='menuitem'][data-ces-model-selected='true'],[data-ces-orch-row='1'][data-ces-model-selected='true']{background:rgba(128,128,145,.14)}.ces-set{position:fixed;z-index:2147483646;width:268px;padding:12px;border-radius:10px;background:rgba(24,24,28,.96);color:#f4f4f6;border:1px solid rgba(255,255,255,.12);box-shadow:0 12px 32px rgba(0,0,0,.55);backdrop-filter:blur(12px);font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;font-size:12px;box-sizing:border-box;user-select:none}.ces-set-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,.08);font-weight:600;font-size:12.5px}.ces-set-ver{font-size:11px;font-weight:400;opacity:.55}.ces-set-group{margin-bottom:10px}.ces-set-label{margin-bottom:5px;font-size:11px;opacity:.72}.ces-set-opts{display:flex;gap:4px}.ces-set-opt{flex:1;padding:5px 6px;border-radius:6px;border:1px solid rgba(255,255,255,.1);background:rgba(255,255,255,.04);color:#d4d4d8;font-size:11.5px;cursor:pointer;text-align:center;transition:background-color .12s ease,border-color .12s ease,color .12s ease}.ces-set-opt:hover{background:rgba(255,255,255,.1);color:#fff}.ces-set-opt.is-on{background:rgba(139,92,246,.28);border-color:rgba(139,92,246,.75);color:#fff;font-weight:600}.ces-set-actions{display:flex;gap:6px;margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,.08)}.ces-set-btn{flex:1;padding:5px 8px;border-radius:6px;border:1px solid rgba(255,255,255,.12);background:rgba(255,255,255,.06);color:#e4e4e7;font-size:11px;cursor:pointer}.ces-set-btn:hover{background:rgba(255,255,255,.14)}[data-testid='model-selector-panel'] .ces-ag-section[data-effort-slot='true']{grid-template-rows:auto auto}[data-testid='model-selector-panel'] .ces-ag-section[data-effort-slot='true']>[role='separator']{grid-row:1;grid-column:1}[data-testid='model-selector-panel'] .ces-ag-section[data-effort-slot='true']>:is(.ces-ag-effort-row,[data-testid='orchestrator-effort-bar']){grid-row:2!important;grid-column:1!important}html[data-ag-cs-style][data-ag-cs-win-blur='1'] :is(.ces-star,.ces-energy__sweep){animation-play-state:paused!important}html[data-ag-cs-style][data-ag-cs-perf-mode='performance'] :is(.ces-star,.ces-energy__sweep){animation-timing-function:steps(24)!important}html[data-ag-cs-style]:is([data-ag-cs-win-blur='1'],[data-ag-cs-perf-mode='performance'],[data-ag-cs-motion='off']) .ces-set{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background:rgba(24,24,28,.99)}" +
    "html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p]{background:0 0!important;box-shadow:none!important;border:0!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] :is(.ces-fill,.ces-energy,.ces-stars,.ces-claude-canvas,.ces-knob-star){display:none!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ag-cs-orch-canvas{opacity:1!important;visibility:visible!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-track{overflow:visible!important;background:#94A3B824!important;box-shadow:inset 0 0 0 1px #FFFFFF17!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-track::after,html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-track>.ag-cs-prism-rim-cv{display:none!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-ticks{z-index:4}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-tick{width:3px!important;height:3px!important;margin:-1.5px 0 0 -1.5px!important;border-radius:50%!important;transform:none!important;background:#FFFFFF42!important;box-shadow:none!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-tick.is-on{background:#FFFFFFD1!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-knob{z-index:5;display:grid!important;place-items:center!important;width:26px!important;height:30px!important;margin:-15px 0 0 -13px!important;border-radius:8px!important;overflow:visible!important;filter:none!important;background:linear-gradient(#FFF,#E7ECF7)!important;box-shadow:0 3px 10px #0000007A,inset 0 1px 0 #FFF!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-knob .ces-knob-notch{display:block!important;background:#1E293B5C!important}html[data-ag-cs-style] .ces-ag-effort-row[data-ag-orch-p] .ces-knob::after{content:'';position:absolute;inset:-.75px;border-radius:inherit;padding:1.15px;pointer-events:none;background:radial-gradient(32px circle at var(--knob-px,-9999px) var(--knob-py,-9999px),#FFF 0%,#0000 72%),conic-gradient(#FFFFFFA6,#60A5FAE6,#8B5CF6EB,#FFFFFF59,#60A5FABF);mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);opacity:.88}" +
    "html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-track{background:#0F172A17;box-shadow:none}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-root[data-ces-brand='gemini'][data-energy='1'] .ces-track{box-shadow:0 0 calc(var(--ces-energy,0) * 10px) var(--ces-gg,#3B82F652)}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-tick{background:#0F172A42}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-tick.is-on{background:#FFFFFFD1}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-knob{box-shadow:0 1px 2px #0F172A29,0 0 0 1px #0F172A1A}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-root[data-ces-brand='gemini'] .ces-knob{background:transparent!important;box-shadow:none!important}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-ag-effort-row[data-ag-orch-p]{background:0 0!important;box-shadow:none!important}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-ag-effort-row[data-ag-orch-p] .ces-track{background:#0F172A14!important;box-shadow:inset 0 0 0 1px #0F172A13!important}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-ag-effort-row[data-ag-orch-p] .ces-tick{background:#0F172A38!important}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-ag-effort-row[data-ag-orch-p] .ces-tick.is-on{background:#FFFFFFDB!important}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-ag-effort-row[data-ag-orch-p] .ces-knob{background:linear-gradient(180deg,#272B36,#171A22)!important;box-shadow:0 3px 8px #0F172A4D,inset 0 1px 0 #FFFFFF38!important}html[data-ag-cs-style][data-ag-cs-theme='light'] .ces-ag-effort-row[data-ag-orch-p] .ces-knob .ces-knob-notch{background:#FFFFFF94!important}" +
    "@keyframes ces-spin{to{rotate:360deg}}html[data-ag-cs-style]:not(#_) .agy-overlay[data-ag-cs-model-overlay='1'][data-ces-ov='effort']{border-radius:18px!important;padding:12px 14px 14px!important}html[data-ag-cs-style]:not(#_) .agy-overlay[data-ag-cs-model-overlay='1'][data-ces-ov='models']{border-radius:16px!important;padding:6px!important}html[data-ag-cs-style] :is(.ces-cx-b,.ces-cx-list-head){display:none}html[data-ag-cs-style] .ces-root:focus-visible .ces-track{outline:2px solid var(--primary)!important;outline-offset:2px}html[data-ag-cs-style] .ces-cx-b{align-items:center;justify-content:center;border:0;background:none;color:var(--muted-foreground);cursor:pointer;transition:var(--_t1)}html[data-ag-cs-style] .ces-cx-b:is(:focus,:focus-visible){outline:none!important;box-shadow:none!important}html[data-ag-cs-style] .ces-cx-b:is(:hover,:focus-visible):not(:disabled){background:#80809124;color:var(--foreground)}html[data-ag-cs-style] [data-ces-layout='codex']{display:flex!important;flex-direction:column!important}html[data-ag-cs-style] [data-ces-layout='codex'] .ces-ag-section{contain:layout style}html[data-ag-cs-style] [data-ces-layout='codex'] .ces-ag-section>[role='separator']{display:none!important}html[data-ag-cs-style] [data-ces-view='effort']{width:min(300px,calc(100vw - 24px))!important;max-height:none!important;overflow:visible!important}html[data-ag-cs-style] [data-ces-view='effort'][data-cd='b']>.ces-ag-section{--ag-prism-vx:-16px}html[data-ag-cs-style] [data-ces-view='effort']>:not(.ces-ag-section),html[data-ag-cs-style] [data-ces-view='effort'] .ces-ag-effort-title{display:none!important}html[data-ag-cs-style] [data-ces-view='effort'] :is(.ces-ag-effort-row,[data-testid='orchestrator-effort-bar']){padding:2px 0 0!important;min-height:0!important;background:none!important;box-shadow:none!important}html[data-ag-cs-style] [data-ces-view='effort'] :is(.ces-ag-effort-head,.ag-cs-orch-head){display:grid;grid-template-columns:30px minmax(0,1fr) 30px;place-items:center;row-gap:1px;padding-bottom:10px}html[data-ag-cs-style] [data-ces-view='effort'] :is(.ces-ag-effort-value,.ag-cs-orch-value){grid-area:1/2;font-size:15px;line-height:20px;font-weight:650}html[data-ag-cs-style] [data-ces-view='effort'] .ces-cx-m{grid-area:2/2;display:inline-flex;gap:3px;max-width:100%;padding:2px 8px;border-radius:999px;font-size:12.5px;line-height:17px}html[data-ag-cs-style] [data-ces-view='effort'] .ces-cx-m .ces-cx-model-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}html[data-ag-cs-style] [data-ces-view='effort'] .ces-cx-m>span:last-child{font-size:14px;line-height:1;opacity:.72;transition:var(--_t1)}html[data-ag-cs-style] [data-ces-view='effort'] .ces-cx-m:hover>span:last-child{transform:translateX(1.5px);opacity:1}html[data-ag-cs-style] [data-ces-view='effort'] .ces-cx-reset{grid-area:1/3/3;place-self:start end;width:28px;height:28px;padding:0;border-radius:50%;display:inline-flex;opacity:.8}html[data-ag-cs-style] [data-ces-view='effort'] .ces-cx-reset[data-at-default='1']{opacity:.38}html[data-ag-cs-style] [data-ces-view='effort'] .ces-cx-reset:disabled{opacity:.24;cursor:default}html[data-ag-cs-style] [data-ces-view='effort'] .ces-cx-reset.is-spin svg{animation:ces-spin 360ms var(--ag-ease-out)}html[data-ag-cs-style] [data-ces-view='effort'] .ces-inline{padding-top:2px}html[data-ag-cs-style] [data-ces-view='models']{min-width:268px!important;max-width:min(340px,calc(100vw - 24px))!important;max-height:min(26rem,calc(100vh - 96px))!important}html[data-ag-cs-style] [data-ces-view='models'] .ces-ag-section{display:none!important}html[data-ag-cs-style] [data-ces-view='models'] .ces-cx-list-head{order:-1;display:flex;align-items:center;gap:6px;padding:3px 6px 6px;margin-bottom:2px;border-bottom:1px solid var(--ag-cs-border-1);user-select:none!important}html[data-ag-cs-style] [data-ces-view='models'] .ces-cx-list-head .ces-cx-back{width:24px;height:24px;padding:0;border-radius:7px;display:inline-flex;font-size:15px}html[data-ag-cs-style] [data-ces-view='models'] .ces-cx-list-head span{font-size:12px;font-weight:550;color:var(--muted-foreground)}html[data-ag-cs-style] [data-ces-view='models'] :is([role='menuitem'],[data-testid='model-selector-item']){border-radius:10px!important;min-height:32px!important}html[data-ag-cs-style] [data-ces-view='models'] [data-ces-model-selected='true'][data-ces-has-chk='0']::after{content:'\\2713';margin-left:6px;font-size:12.5px;font-weight:600;opacity:.88}html[data-ag-cs-style][data-ag-cs-motion='off'] :is(.ces-cx-reset.is-spin svg,[data-ces-layout='codex']>*){animation:none!important}"
  ) /*SLIDER_CSS_END*/;

  function getPack(lang) {
    return EFFORT_SETTINGS_I18N[lang] || EFFORT_SETTINGS_I18N.en;
  }

  function normSliderLang(raw, win) {
    var v = String(raw || '').trim();
    if (!v || v.toLowerCase() === 'auto') {
      var navObj = win && 'navigator' in win ? win.navigator : (typeof navigator !== 'undefined' ? navigator : null);
      v = String((navObj && navObj.language) || '').trim();
    }
    var s = v.toLowerCase().replace(/_/g, '-');
    if (!s || s === 'auto') return 'en';
    if (s === 'yue' || s.startsWith('yue-') || s === 'zh-yue' || s.includes('cantonese')) return 'zh-CN';
    if (/^zh-(tw|hant|hk|mo)/.test(s) || s === 'tw' || s === 'hant') return 'zh-TW';
    if (/^zh/.test(s)) return 'zh-CN';
    if (/^(ja|jp)/.test(s) || s === 'japanese') return 'ja';
    if (/^(ko|kr)/.test(s) || s === 'korean') return 'ko';
    if (/^es/.test(s) || s === 'spanish') return 'es';
    if (/^fr/.test(s) || s === 'french') return 'fr';
    if (/^de/.test(s) || s === 'german') return 'de';
    if (/^tr/.test(s) || s === 'turkish' || s === 'türkçe' || s === 'turkce') return 'tr';
    return 'en';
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

  function openSettingsPanelWith(options, deps) {
    var o = options || {}, d = o.document || (typeof document !== 'undefined' ? document : null);
    var w = o.window || (d && d.defaultView) || (typeof window !== 'undefined' ? window : deps.globalRoot);
    if (!d || !d.body) return function () {};
    deps.installStyles(d);
    var lk = normSliderLang(deps.getPrismRootAttr(d, w, 'data-ag-cs-lang'), w);
    var zh = lk === 'zh-CN' || lk === 'zh-TW';
    var sp = getPack(lk);
    var old = d.querySelector('.ces-set');
    if (old && old.remove) old.remove();
    var mk = function (t, c, tx) { var e = d.createElement(t); if (c) e.className = c; if (tx) e.textContent = tx; return e; };
    var p = deps.markNoTranslate(mk('div', 'ces-set'));
    p.setAttribute('role', 'dialog');
    p.setAttribute('aria-label', SET_TITLE_I18N[lk] || SET_TITLE_I18N.en);
    p.style.left = Math.max(8, Math.min(((w && w.innerWidth) || 800) - 276, typeof o.x === 'number' ? o.x : 120)) + 'px';
    p.style.top = Math.max(8, Math.min(((w && w.innerHeight) || 600) - 230, typeof o.y === 'number' ? o.y : 120)) + 'px';
    var hd = mk('div', 'ces-set-head');
    hd.appendChild(mk('span', '', SET_HEAD_I18N[lk] || SET_HEAD_I18N.en));
    hd.appendChild(mk('span', 'ces-set-ver', 'v1.2.1'));
    p.appendChild(hd);
    var obs = [];
    var ref = function () {
      var cur = deps.readSettings(w);
      for (var i = 0; i < obs.length; i++) {
        var it = obs[i], on = cur[it.k] === it.v;
        if (it.b.classList) it.b.classList.toggle ? it.b.classList.toggle('is-on', on) : it.b.classList[on ? 'add' : 'remove']('is-on');
        else it.b.className = on ? 'ces-set-opt is-on' : 'ces-set-opt';
        it.b.setAttribute('aria-pressed', String(on));
      }
    };
    for (var si = 0; si < deps.SETTINGS_SCHEMA.length; si++) {
      var sc = deps.SETTINGS_SCHEMA[si], g = mk('div', 'ces-set-group'), r = mk('div', 'ces-set-opts'), sm = S_K[sc.key];
      g.appendChild(mk('div', 'ces-set-label', (sp && sm && sp[sm.l]) || (zh ? sc.label : (sc.labelEn || sc.label))));
      for (var oi = 0; oi < sc.options.length; oi++) {
        (function (k, op) {
          var v = op.value, om = sm && sm.o && sm.o[v];
          var b = mk('button', 'ces-set-opt', (sp && om && sp[om[0]]) || (zh ? op.label : (op.labelEn || op.label)));
          b.type = 'button';
          var hTxt = (sp && om && sp[om[1]]) || (zh ? op.hint : (op.hintEn || op.hint));
          if (hTxt) b.title = hTxt;
          b.addEventListener('click', function (ev) { ev.stopPropagation(); var patch = {}; patch[k] = v; deps.writeSettings(patch, w); ref(); });
          obs.push({ k: k, v: v, b: b });
          r.appendChild(b);
        })(sc.key, sc.options[oi]);
      }
      g.appendChild(r); p.appendChild(g);
    }
    var acts = mk('div', 'ces-set-actions');
    var mb = function (tx, fn) { var b = mk('button', 'ces-set-btn', tx); b.type = 'button'; b.addEventListener('click', function (ev) { ev.stopPropagation(); fn(b); }); acts.appendChild(b); };
    mb((sp && sp.copyBtn) || (zh ? '复制诊断' : 'Copy Debug'), function (b) { try { if (w && w.navigator && w.navigator.clipboard && w.navigator.clipboard.writeText) w.navigator.clipboard.writeText(JSON.stringify(deps.dumpTrace(w), null, 2)); } catch (e) {} b.textContent = (sp && sp.copiedBtn) || (zh ? '已复制' : 'Copied'); });
    mb((sp && sp.resetBtn) || (zh ? '恢复默认' : 'Reset'), function () { deps.resetSettings(w); ref(); });
    mb((sp && sp.closeBtn) || (zh ? '关闭' : 'Close'), function () { cls(); });
    p.appendChild(acts);
    ref();
    var offS = deps.onSettingsChange(ref, w);
    var onPd = function (ev) { if (!p.contains(ev.target)) cls(); };
    var onKd = function (ev) { if (ev && ev.key === 'Escape') { ev.stopPropagation(); cls(); } };
    function cls() { offS(); d.removeEventListener('pointerdown', onPd, true); d.removeEventListener('keydown', onKd, true); if (p.parentNode) p.parentNode.removeChild(p); }
    d.addEventListener('pointerdown', onPd, true);
    d.addEventListener('keydown', onKd, true);
    d.body.appendChild(p);
    return cls;
  }

  return Object.freeze({
    EFFORT_SETTINGS_I18N: EFFORT_SETTINGS_I18N,
    SET_TITLE_I18N: SET_TITLE_I18N,
    SET_HEAD_I18N: SET_HEAD_I18N,
    FIXED_I18N: FIXED_I18N,
    CX_I18N: CX_I18N,
    SLIDER_CSS: SLIDER_CSS,
    getPack: getPack,
    normSliderLang: normSliderLang,
    createGeminiTheme: createGeminiTheme,
    openSettingsPanelWith: openSettingsPanelWith,
  });
});
