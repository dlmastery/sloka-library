(function () {
  'use strict';

  let nextId = 0;
  const directions = {
    NW: ['వాయవ్యం', 'Northwest'], N: ['ఉత్తరం', 'North'], NE: ['ఈశాన్యం', 'Northeast'],
    W: ['పడమర', 'West'], C: ['బ్రహ్మస్థానం', 'Brahmasthan'], E: ['తూర్పు', 'East'],
    SW: ['నైరుతి', 'Southwest'], S: ['దక్షిణం', 'South'], SE: ['ఆగ్నేయం', 'Southeast']
  };
  const compassOrder = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const planOrder = ['NW', 'N', 'NE', 'W', 'C', 'E', 'SW', 'S', 'SE'];
  const css = `
.vx-widget {
  --vx-ink: #422b22; --vx-quiet: #6d5142; --vx-gold: #ad602d;
  --vx-green: #294d39; --vx-line: #d9b88d; --vx-paper: #fff7e7;
  box-sizing: border-box; width: 100%; min-width: 0; container-type: inline-size;
  color: var(--vx-ink); font-family: Anek, sans-serif; isolation: isolate;
}
.vx-widget *, .vx-widget *::before, .vx-widget *::after { box-sizing: border-box; }
.vx-layout { display: grid; grid-template-columns: minmax(0, 1fr); gap: clamp(10px, 2.4cqw, 26px); align-items: start; max-width: 1210px; margin-inline: auto; }
.vx-board, .vx-panel { min-width: 0; border-radius: 18px; border: 1px solid var(--vx-line); }
.vx-board {
  width: 100%; max-width: 690px; justify-self: center; overflow: hidden;
  background: radial-gradient(ellipse at 82% 12%, #fff6d9, #f7e8c9 62%, #ecd6ad);
  box-shadow: 0 9px 25px #64371e16, inset 0 0 30px #b97c3414;
}
.vx-board svg { display: block; width: 100%; height: auto; overflow: hidden; }
.vx-panel {
  padding: clamp(16px, 3.2cqw, 32px); overflow-wrap: anywhere;
  background: linear-gradient(147deg, #fffbef, #f9ead0);
  box-shadow: inset 0 3px 0 #c7985a46, 0 7px 24px #64371e12;
}
.vx-heading, .vx-subheading { margin: 0; }
.vx-heading { font-family: Rama, Anek, serif; color: var(--vx-green); font-size: clamp(1.45rem, 4cqw, 2.15rem); line-height: 1.2; }
.vx-copy { margin: .6rem 0 1rem; line-height: 1.55; }
.vx-copy:last-child { margin-bottom: 0; }
.vx-chipset { border-top: 1px solid #dcbf97; margin-top: .9rem; padding-top: .75rem; }
.vx-subheading { font-size: .95rem; color: var(--vx-quiet); }
.vx-list { display: flex; flex-wrap: wrap; gap: .4rem; list-style: none; margin: .45rem 0 0; padding: 0; }
.vx-chip { padding: .24rem .65rem; border-radius: 10px; border: 1px solid #afbe9b; background: #e9edda; color: #29452f; font-size: .9rem; line-height: 1.35; }
.vx-chipset[data-vx-kind="avoid"] .vx-chip { background: #f8e2d5; color: #713c2d; border-color: #e0b29c; }
.vx-control { cursor: pointer; outline: none; touch-action: manipulation; -webkit-tap-highlight-color: transparent; }
.vx-control text { pointer-events: none; }
.vx-widget svg text { font-family: Anek, sans-serif; }
.vx-dir-face, .vx-zone-face, .vx-stub-face { transition: fill .22s, stroke .22s; }
.vx-dir-face { fill: #fff4db; stroke: #c59460; stroke-width: 1.2; }
.vx-direction text { fill: #65442e; font-size: 11px; font-weight: 700; }
.vx-direction[aria-pressed="true"] .vx-dir-face { fill: #3c5841; stroke: #f3bd68; stroke-width: 2; }
.vx-direction[aria-pressed="true"] text { fill: #fff7dd; }
.vx-zone-face { fill: transparent; stroke: transparent; stroke-width: 2; }
.vx-zone[aria-pressed="true"] .vx-zone-face { fill: #ffdd7b; fill-opacity: .18; stroke: #8b4d24; }
.vx-room-label { font-size: 10px; font-weight: 700; fill: #4c3028; stroke: #f8e7bf; stroke-width: 3; paint-order: stroke; stroke-linejoin: round; }
.vx-control:focus-visible .vx-focus { stroke: #163e31; stroke-width: 3; stroke-dasharray: 4 2; }
.vx-stub-face { fill: #ecdabe; stroke: #ac8e6d; stroke-width: 1; }
.vx-stub-label { fill: #4d382c; font-size: 11px; font-weight: 700; }
.vx-road-target[aria-pressed="true"] .vx-stub-face { fill: #3b5042; stroke: #f3bf6c; stroke-width: 2; }
.vx-road-target[aria-pressed="true"] .vx-stub-label { fill: #fff6dc; }
.vx-verdict {
  display: inline-flex; align-items: center; gap: .45rem; padding: .3rem .7rem; margin-top: .7rem;
  border-radius: 999px; background: var(--vx-verdict-bg); color: var(--vx-verdict-fg); font-weight: 700;
}
.vx-verdict::before { content: ''; width: .52rem; height: .52rem; border-radius: 50%; background: currentColor; flex: none; }
.vx-verdict[data-vx-rating="verygood"] { --vx-verdict-bg: #24533b; --vx-verdict-fg: #fff7e5; }
.vx-verdict[data-vx-rating="good"] { --vx-verdict-bg: #d4e6b9; --vx-verdict-fg: #294a2b; }
.vx-verdict[data-vx-rating="neutral"] { --vx-verdict-bg: #e3dacd; --vx-verdict-fg: #4b433a; }
.vx-verdict[data-vx-rating="bad"] { --vx-verdict-bg: #f3cc83; --vx-verdict-fg: #5a3515; }
.vx-verdict[data-vx-rating="verybad"] { --vx-verdict-bg: #9f302d; --vx-verdict-fg: #fff5e6; }
.vx-dial-row { display: flex; gap: 1rem; align-items: center; border-top: 1px solid #dcbf97; margin-top: 1rem; padding-top: 1rem; color: var(--vx-quiet); }
.vx-dial {
  appearance: none; position: relative; cursor: grab; touch-action: none; user-select: none;
  flex: 0 0 72px; width: 72px; height: 72px; border: 1px solid #9e693f; border-radius: 50%;
  padding: 0; background: repeating-conic-gradient(#8b5e3f 0deg 2deg, #ecc88a 2deg 30deg);
  box-shadow: 0 3px 6px #4b291e36;
}
.vx-dial:active { cursor: grabbing; }
.vx-dial:focus-visible { outline: 3px solid var(--vx-green); outline-offset: 4px; }
.vx-dial-rotor {
  position: absolute; inset: 8px; border-radius: 50%; border: 1px solid #a77444;
  background: radial-gradient(circle at 34% 29%, #ffecbf, #d79a54);
  transform: rotate(var(--vx-dial-angle, 30deg)); transition: transform .22s ease; pointer-events: none;
}
.vx-dial-rotor::before { content: ''; position: absolute; top: 6px; left: calc(50% - 2px); width: 4px; height: 12px; border-radius: 3px; background: #365641; }
.vx-dial-rotor::after { content: ''; position: absolute; inset: 18px; border: 1px solid #a76d42; border-radius: 50%; background: #f4ce8a; }
.vx-glow { animation: vx-breathe 7s ease-in-out infinite alternate; }
.vx-flame { transform-box: fill-box; transform-origin: center bottom; animation: vx-flicker 2.4s ease-in-out infinite; }
@keyframes vx-breathe { from { opacity: .52; } to { opacity: .9; } }
@keyframes vx-flicker { 0%, 100% { transform: scale(1); } 31% { transform: scale(.8, 1.12) rotate(4deg); } 64% { transform: scale(1.06, .86) rotate(-5deg); } }
@container (min-width: 740px) { .vx-layout { grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); align-items: center; } }
@media (prefers-reduced-motion: reduce) {
  .vx-widget *, .vx-widget *::before, .vx-widget *::after { animation: none !important; transition: none !important; }
}
`;

  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const words = (te, en) => `<span class="te">${escape(te)}</span><span class="en">${escape(en)}</span>`;
  const svgWords = (x, y, te, en) => `<text class="te" x="${x}" y="${y}" dy=".34em">${escape(te)}</text><text class="en" x="${x}" y="${y}" dy=".34em">${escape(en)}</text>`;
  const spoken = (te, en) => `${te} / ${en}`;

  function mount(el, type) {
    const root = el.getRootNode();
    const doc = el.ownerDocument;
    const styleRoot = root.nodeType === 11 && root.host ? root : doc.head;
    if (!styleRoot.querySelector('style[data-vx-widgets]')) {
      const style = doc.createElement('style');
      style.setAttribute('data-vx-widgets', '');
      style.textContent = css;
      styleRoot.append(style);
    }
    const widget = doc.createElement('div');
    widget.className = `vx-widget vx-${type}`;
    widget.innerHTML = '<div class="vx-layout"><div class="vx-board"></div><div class="vx-panel"></div></div>';
    el.replaceChildren(widget);
    return {
      id: `vx-${type}-${++nextId}`,
      board: widget.querySelector('.vx-board'), panel: widget.querySelector('.vx-panel')
    };
  }

  function press(button, action) {
    button.addEventListener('click', action);
    button.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
        event.preventDefault();
        if (!event.repeat) action();
      }
    });
  }

  function compass(x, y, size) {
    return `<g transform="translate(${x} ${y})" aria-hidden="true" text-anchor="middle" fill="#3b503c">
      <g transform="scale(${size})">
        <circle r="13" fill="#f8e9c7" stroke="#a97b50" stroke-width=".8"/>
        <path d="M0-15 3-3 13 0 3 3 0 13-3 3-13 0-3-3Z" fill="#b27643"/>
        <path d="M0-17 4 2 0 0-4 2Z" fill="#365741"/>
        <circle r="1.7" fill="#fff1c9"/>
        <g font-size="8" font-weight="700">${svgWords(0, -23, 'ఉ', 'N')}</g>
      </g>
    </g>`;
  }

  const rooms = {
    NW: { name: ['అతిథి · స్నానం', 'Guest · Bath'], art: `<g transform="translate(10 16)">
      <rect width="31" height="45" rx="4" fill="#ad735a"/><rect x="3" y="4" width="25" height="36" rx="3" fill="#eac799"/>
      <rect x="7" y="7" width="17" height="9" rx="3" fill="#fff0d3"/><path d="M4 22h23"/>
      <path d="M41-4v59" stroke="#bc9167" stroke-width="2"/><rect x="46" y="0" width="28" height="37" rx="7" fill="#c3cdb1"/>
      <rect x="51" y="5" width="18" height="26" rx="7" fill="#e4e8cc"/><path d="M60 2v8"/>
      <ellipse cx="60" cy="48" rx="9" ry="6" fill="#fff1d7"/><path d="M60 44v3"/>
    </g>` },
    N: { name: ['కూర్చునే గది', 'Living'], art: `<g transform="translate(14 13)">
      <rect x="4" y="12" width="58" height="42" rx="10" fill="#dfb681" stroke-dasharray="2 2"/>
      <path d="M4 4h55a5 5 0 0 1 5 5v13H0V9a5 5 0 0 1 4-5Z" fill="#70845f"/>
      <path d="M6 10h24v9H6zm28 0h24v9H34z" fill="#b7bd88"/>
      <rect x="20" y="30" width="28" height="15" rx="7" fill="#ab6948"/><ellipse cx="34" cy="37" rx="5" ry="3" fill="#f0d28d"/>
      <rect x="4" y="37" width="10" height="17" rx="3" fill="#a56b51"/><rect x="52" y="37" width="10" height="17" rx="3" fill="#a56b51"/>
    </g>` },
    NE: { name: ['పూజ · నీరు', 'Puja · Water'], art: `<g transform="translate(14 10)">
      <rect x="1" y="7" width="42" height="36" rx="3" fill="#c18351"/><rect x="5" y="11" width="34" height="25" rx="3" fill="#e6b673"/>
      <path d="M11 36v-9q0-6 11-11 11 5 11 11v9Z" fill="#9e4e35"/>
      <path d="M15 32q7 6 14 0Z" fill="#f5cb66"/><path class="vx-flame" d="M22 32q-5-3 1-10 4 7-1 10Z" fill="#fff184" stroke="#be652b"/>
      <path d="M2 46h40M8 50h28" stroke="#a76639"/><circle cx="60" cy="47" r="12" fill="#a2bcac"/>
      <circle cx="60" cy="47" r="8" fill="#719996"/><path d="M55 47q3-3 5 0t5 0m-9 4q4-2 8 0" fill="none" stroke="#f4eed0"/>
    </g>` },
    W: { name: ['భోజనం', 'Dining'], art: `<g transform="translate(15 13)">
      <rect x="21" y="1" width="10" height="12" rx="3" fill="#889567"/><rect x="36" y="1" width="10" height="12" rx="3" fill="#889567"/>
      <rect x="21" y="46" width="10" height="12" rx="3" fill="#889567"/><rect x="36" y="46" width="10" height="12" rx="3" fill="#889567"/>
      <rect x="3" y="23" width="12" height="14" rx="3" fill="#889567"/><rect x="52" y="23" width="12" height="14" rx="3" fill="#889567"/>
      <rect x="11" y="9" width="45" height="41" rx="10" fill="#b67550"/><rect x="28" y="11" width="11" height="37" rx="3" fill="#d7a267" stroke="none"/>
      <path d="M18 21h10m11 0h10M18 38h10m11 0h10" fill="none" stroke="#ffedc7" stroke-width="4" stroke-linecap="round"/>
      <circle cx="33.5" cy="29.5" r="5" fill="#dfb955"/>
    </g>` },
    C: { name: ['బ్రహ్మస్థానం', 'Brahmasthan'], art: `<g transform="translate(47 41)" fill="none" stroke="#ab7449">
      <circle r="29" stroke-dasharray="1.5 3.5"/><circle r="24" stroke-opacity=".55"/>
      <path d="M0-19Q14-9 0 0-14-9 0-19ZM19 0Q9 14 0 0 9-14 19 0ZM0 19Q-14 9 0 0 14 9 0 19ZM-19 0Q-9-14 0 0-9 14-19 0Z" fill="#e7ad66" fill-opacity=".42"/>
      <path d="M0-5 5 0 0 5-5 0Z" fill="#af6747"/>
    </g>` },
    E: { name: ['ప్రవేశం', 'Entry'], art: `<g transform="translate(13 11)">
      <path d="M70 25H47l-8 8 8 8h23" fill="none" stroke="#a87d56" stroke-width="2"/>
      <rect x="16" y="17" width="26" height="36" rx="5" fill="#d8a667"/><path d="M20 22h18m-18 25h18M29 27l6 8-6 8-6-8Z" fill="none" stroke="#925637"/>
      <g fill="#a46c4c"><circle cx="64" cy="9" r="7"/><circle cx="64" cy="57" r="7"/></g>
      <path d="M64 9q-9-2-5-7 5 0 5 7 1-8 6-5 2 5-6 5Zm0 48q-9-2-5-7 5 0 5 7 1-8 6-5 2 5-6 5Z" fill="#69855e"/>
    </g>` },
    SW: { name: ['పడకగది', 'Bedroom'], art: `<g transform="translate(12 11)">
      <rect x="16" y="4" width="37" height="59" rx="4" fill="#9a614b"/><rect x="20" y="10" width="29" height="48" rx="3" fill="#efcea5"/>
      <rect x="22" y="13" width="11" height="11" rx="2" fill="#fff0d4"/><rect x="36" y="13" width="11" height="11" rx="2" fill="#fff0d4"/>
      <path d="M20 29h29v24H20Z" fill="#ad6550"/><path d="M20 33h29m-29 16h29m-23-9 4-3 4 3 4-3 5 3" stroke="#f1c482" fill="none"/>
      <rect x="3" y="7" width="10" height="15" rx="2" fill="#c88e58"/><rect x="56" y="7" width="10" height="15" rx="2" fill="#c88e58"/>
      <path d="M8 10v8m53-8v8" stroke="#fff0b9" stroke-width="3"/>
    </g>` },
    S: { name: ['మెట్లు', 'Stairs'], art: `<g transform="translate(19 12)">
      <rect x="4" y="3" width="47" height="51" rx="3" fill="#c68f5e"/>
      <path d="M9 7h37v42H9Z" fill="#e8bf8b"/>
      <path d="M9 13h37M9 19h37M9 25h37M9 31h37M9 37h37M9 43h37" fill="none" stroke="#9c674b"/>
      <path d="M27.5 43V14m-5 5 5-5 5 5" fill="none" stroke="#465940" stroke-width="2"/>
    </g>` },
    SE: { name: ['వంటగది', 'Kitchen'], art: `<g transform="translate(12 11)">
      <path d="M15 2h52v58H53V17H15Z" fill="#b9734e"/><path d="M18 5h45v50" fill="none" stroke="#ddad75"/>
      <rect x="3" y="3" width="19" height="14" rx="3" fill="#a1b8a1"/><path d="M7 13h11m-6-8v4" fill="none"/>
      <rect x="48" y="21" width="19" height="24" rx="3" fill="#6a5946"/>
      <circle cx="57.5" cy="27" r="3.5" fill="#e0a266"/><circle cx="57.5" cy="38" r="3.5" fill="#e0a266"/>
      <path d="M8 40h20v16H8Z" fill="#dca564"/><path d="M8 45h20m-14 5h8" fill="none"/>
    </g>` }
  };

  const purusha = `<g transform="translate(210 210) rotate(45)" opacity=".57" fill="#fce2ae" fill-opacity=".34" stroke="#73473a" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M-9-80C-17-84-20-95-16-106Q-12-117 0-118Q12-117 16-106C20-95 17-84 9-80L10-71Q15-69 23-65L37-47 46-72 44-84Q43-90 47-94L51-85 54-92Q59-91 58-82L55-69 49-42Q46-28 39-29 31-31 22-44 18-31 18-15 19-3 23 12 27 32 24 52L19 84 18 103Q22 114 17 121L12 122Q6 120 7 113L8 102 5 76 3 48 0 30-3 48-5 76-8 102-7 113Q-6 120-12 122L-17 121Q-22 114-18 103L-19 84-24 52Q-27 32-23 12-19-3-18-15-18-31-22-44-31-31-39-29-46-28-49-42L-55-69-58-82Q-59-91-54-92L-51-85-47-94Q-43-90-44-84L-46-72-37-47-23-65Q-15-69-10-71Z"/>
    <path d="M-9-79Q0-74 9-79M0-65Q-3-39 0-20T0 13M-17-54Q-10-61-5-54m10 0q5-7 12 0M-18 12q8 9 18 9t18-9m-36 37 3 23m33-23-3 23" fill="none" stroke-opacity=".75"/>
  </g>`;

  function chipSet(kind, title, items) {
    if (!items || !items.length) return '';
    return `<section class="vx-chipset" data-vx-kind="${kind}"><h3 class="vx-subheading">${words(...title)}</h3><ul class="vx-list">${items.map((item) => `<li class="vx-chip">${words(item.te, item.en)}</li>`).join('')}</ul></section>`;
  }

  window.VPlan = function (el, zones) {
    const { id, board, panel } = mount(el, 'plan');
    const getZone = (key) => zones?.[key] || {};
    const name = (key) => [getZone(key).te ?? directions[key][0], getZone(key).en ?? directions[key][1]];
    const fills = ['#e8ca9f', '#e7d6ac', '#f7dfaa', '#e8bf91', '#f4dbad', '#edd1a2', '#dfa980', '#ecc799', '#ebbb89'];
    const tile = 94;
    const start = 69;
    const cells = planOrder.map((key, index) => {
      const x = start + (index % 3) * tile;
      const y = start + Math.floor(index / 3) * tile;
      return `<g transform="translate(${x} ${y})"><rect width="${tile}" height="${tile}" fill="${fills[index]}"/><rect width="${tile}" height="${tile}" fill="url(#${id}-tile)"/></g>`;
    }).join('');
    const furniture = planOrder.map((key, index) => {
      const x = start + (index % 3) * tile;
      const y = start + Math.floor(index / 3) * tile;
      return `<g transform="translate(${x} ${y})" stroke="#885b42" stroke-width="1" stroke-linejoin="round">${rooms[key].art}</g>`;
    }).join('');
    const targets = planOrder.map((key, index) => {
      const x = start + (index % 3) * tile;
      const y = start + Math.floor(index / 3) * tile;
      return `<g class="vx-control vx-zone" data-vx-zone="${key}" transform="translate(${x} ${y})" role="button" tabindex="0" aria-label="${escape(spoken(...name(key)))}" aria-pressed="false">
        <rect class="vx-zone-face vx-focus" x="1.5" y="1.5" width="91" height="91" rx="4"/>
        <g class="vx-room-label" aria-hidden="true" text-anchor="middle">${svgWords(47, 80, ...rooms[key].name)}</g>
      </g>`;
    }).join('');
    const labels = [[210, 35], [383, 35], [383, 210], [383, 385], [210, 385], [37, 385], [37, 210], [37, 35]];
    const directionTargets = compassOrder.map((key, index) => {
      const [x, y] = labels[index];
      return `<g class="vx-control vx-direction" transform="translate(${x} ${y})" data-vx-zone="${key}" role="button" tabindex="0" aria-label="${escape(spoken(...name(key)))}" aria-pressed="false">
        <rect x="-34" y="-32" width="68" height="64" rx="12" fill="transparent"/>
        <rect class="vx-dir-face vx-focus" x="-32" y="-15" width="64" height="30" rx="10"/>
        <g aria-hidden="true" text-anchor="middle">${svgWords(0, 0, ...directions[key])}</g>
      </g>`;
    }).join('');

    board.innerHTML = `<svg viewBox="0 0 420 420" role="group" aria-label="${spoken('వాస్తు గృహ పటం', 'Vastu house plan')}">
      <defs>
        <pattern id="${id}-tile" width="15.67" height="15.67" patternUnits="userSpaceOnUse"><path d="M0 15.67V0h15.67" fill="none" stroke="#a77448" stroke-opacity=".18" stroke-width=".8"/></pattern>
        <radialGradient id="${id}-light" cx="93%" cy="3%" r="83%"><stop stop-color="#fff7ce" stop-opacity=".96"/><stop offset=".46" stop-color="#ffe6a0" stop-opacity=".38"/><stop offset="1" stop-color="#ffe6a0" stop-opacity="0"/></radialGradient>
      </defs>
      <g aria-hidden="true">
        <rect x="12" y="12" width="396" height="396" rx="20" fill="none" stroke="#bf9669" stroke-opacity=".51"/>
        <path d="M75 37h98m74 0h98M75 383h98m74 0h98M36 76v98m0 73v97m348-268v98m0 73v97" stroke="#bc966b" stroke-dasharray="1 4" stroke-linecap="round" fill="none"/>
        <rect x="61" y="63" width="299" height="299" rx="9" fill="#78472f" opacity=".13"/>
        <rect x="63" y="63" width="294" height="294" rx="5" fill="#a46443" stroke="#703f31" stroke-width="1.3"/>
        <rect x="66" y="66" width="288" height="288" rx="2" fill="#e7b881" stroke="#f7d89e"/>
        ${cells}
        <rect class="vx-glow" x="69" y="69" width="282" height="282" fill="url(#${id}-light)"/>
        <path d="M163 69v282m94-282v282M69 163h282M69 257h282" fill="none" stroke="#86553b" stroke-width="1.5" stroke-dasharray="3 2"/>
        <path d="M91 68h43m55 0h43m53 0h43M68 181v36m284-25v37M91 352h43m55 0h43m53 0h43" fill="none" stroke="#fbe3ad" stroke-width="3"/>
        ${furniture}
        ${purusha}
        ${compass(119, 384, .94)}
      </g>
      ${targets}${directionTargets}
    </svg>`;

    panel.setAttribute('aria-live', 'polite');
    panel.setAttribute('aria-atomic', 'true');
    const controls = Array.from(board.querySelectorAll('[data-vx-zone]'));
    let current;
    function select(key) {
      if (current === key) return;
      current = key;
      const zone = getZone(key);
      controls.forEach((control) => control.setAttribute('aria-pressed', String(control.dataset.vxZone === key)));
      panel.innerHTML = `<h2 class="vx-heading">${words(...name(key))}</h2>
        ${zone.line ? `<p class="vx-copy">${words(zone.line.te, zone.line.en)}</p>` : ''}
        ${chipSet('fits', ['బాగుంటుంది', 'Fits here'], zone.fits)}
        ${chipSet('avoid', ['వద్దు', 'Avoid'], zone.avoid)}`;
    }
    controls.forEach((control) => press(control, () => select(control.dataset.vxZone)));
    select('NE');
  };

  const verdicts = {
    NNE: ['verygood', 'స్త్రీలకు, వ్యాపారానికి మంచిది; సంపదకు శుభమని సంప్రదాయం.', 'Good for women and also for business; tradition considers it favourable for wealth.'],
    ENE: ['verygood', 'పురుషులకు చాలా మంచిది; జీవితంలో ఎదుగుదల. పత్రికా కార్యాలయాలు, ముద్రణాలయాలు, ఫోటో స్టూడియోలు, మీడియా, నివాసాలకు అనుకూలం.', 'Very good for men; upward mobility in life. Suited to newspaper offices, presses, photo studios, media and homes.'],
    SSE: ['good', 'శాంతి, సంతోషం; స్త్రీలకు మంచిది; తగిన ఆర్థిక స్థితి.', 'Peace and happiness; good for women; reasonable financial standing.'],
    ESE: ['bad', 'సంప్రదాయం దీనిని అనుకూలం కాదని భావిస్తుంది (ఖర్చులు, వివాదాలు).', 'Tradition considers this unfavourable (expenses, disputes).'],
    NNW: ['bad', 'సంప్రదాయం దీనిని అనుకూలం కాదని భావిస్తుంది (క్రమశిక్షణ లోపం, అస్థిరత).', 'Tradition considers this unfavourable (indiscipline, instability).'],
    WNW: ['good', 'పురుషులకు మంచిది; యజమాని వ్యాపారం, వృత్తికి తోడ్పాటు; నడవడిక మెరుగు.', "Good for men; promotes the owner's business or profession; improves attitude."],
    SSW: ['verybad', 'సంప్రదాయం దీనిని చాలా ప్రతికూలమని భావిస్తుంది (ధన విషయాలు, అలవాట్లు).', 'Tradition considers this very unfavourable (money matters, habits).'],
    WSW: ['verybad', 'సంప్రదాయం దీనిని చాలా ప్రతికూలమని భావిస్తుంది (కలహాలు, ధనలోపం).', 'Tradition considers this very unfavourable (quarrels, money shortage).']
  };
  const neutral = ['neutral', 'ఒక వైపు మధ్యలో తగిలే వీధి తటస్థం.', 'A street at the middle of a side is neutral.'];
  const ratings = {
    verygood: ['చాలా శుభం', 'Very good'], good: ['శుభం', 'Good'], neutral: ['తటస్థం', 'Neutral'],
    bad: ['ప్రతికూలం', 'Unfavourable'], verybad: ['చాలా ప్రతికూలం', 'Very unfavourable']
  };
  const streetPositions = [
    ['N', 'ఉ', 'N'], ['NNE', 'ఉ–ఈశా', 'N', 'NE'], ['ENE', 'తూ–ఈశా', 'E', 'NE'],
    ['E', 'తూ', 'E'], ['ESE', 'తూ–ఆగ్నే', 'E', 'SE'], ['SSE', 'ద–ఆగ్నే', 'S', 'SE'],
    ['S', 'ద', 'S'], ['SSW', 'ద–నైరృ', 'S', 'SW'], ['WSW', 'ప–నైరృ', 'W', 'SW'],
    ['W', 'ప', 'W'], ['WNW', 'ప–వాయ', 'W', 'NW'], ['NNW', 'ఉ–వాయ', 'N', 'NW']
  ];

  function streetName(index) {
    const [code, , side, corner] = streetPositions[index];
    if (!corner) return [`${directions[side][0]} మధ్య`, `${directions[side][1]} middle`];
    return [`${directions[side][0]} · ${directions[corner][0]}`, `${directions[side][1]} · ${directions[corner][1]} (${code})`];
  }

  const wrap = (value, count) => ((value % count) + count) % count;

  function roadPose(index) {
    const phase = index / 3;
    const side = Math.round(phase);
    const offset = (phase - side) * 278;
    const angle = side * Math.PI / 2;
    const sin = Math.sin(angle);
    const cos = Math.cos(angle);
    return { x: 210 + 139 * sin + offset * cos, y: 210 - 139 * cos + offset * sin, angle: side * 90 + 90, sin, cos };
  }

  function shrub(x, y, size, color) {
    return `<g transform="translate(${x} ${y}) scale(${size})"><ellipse cx="2" cy="3" rx="13" ry="10" fill="#40583a" opacity=".2"/><path d="M-12 1Q-16-7-7-8-4-16 4-11 13-12 13-3 18 4 8 9-1 15-6 7-14 9-12 1Z" fill="${color}" stroke="#486244" stroke-width=".8"/><path d="M-6 4 6-5M-2 1l-3-4m6 2 4 2" stroke="#e9d59a" stroke-opacity=".65" fill="none"/></g>`;
  }

  window.VStreet = function (el) {
    const { id, board, panel } = mount(el, 'street');
    const view = el.ownerDocument.defaultView;
    const reducedMotion = view.matchMedia('(prefers-reduced-motion: reduce)');
    const roadTargets = streetPositions.map(([code, te], index) => {
      const pose = roadPose(index);
      const x = pose.x + 38 * pose.sin;
      const y = pose.y - 38 * pose.cos;
      const roadAngle = pose.angle - 90;
      return `<g class="vx-control vx-road-target" data-vx-index="${index}" transform="translate(${x} ${y})" role="button" tabindex="0" aria-label="${escape(spoken(...streetName(index)))}" aria-pressed="false">
        <rect x="-32" y="-32" width="64" height="64" rx="9" fill="transparent"/>
        <path d="M-17-29H17v58h-34Z" transform="rotate(${roadAngle})" fill="#947b64" fill-opacity=".18" stroke="#937d66" stroke-opacity=".55" stroke-dasharray="2 3" pointer-events="none"/>
        <rect class="vx-stub-face vx-focus" x="-27" y="-13" width="54" height="26" rx="7"/>
        <g class="vx-stub-label" aria-hidden="true" text-anchor="middle">${svgWords(0, 0, te, code)}</g>
      </g>`;
    }).join('');
    board.innerHTML = `<svg viewBox="0 0 420 420" role="group" aria-label="${spoken('వీధి పోటు పటం', 'Street focus diagram')}">
      <defs>
        <pattern id="${id}-ground" width="11" height="11" patternUnits="userSpaceOnUse"><path d="M2 5h1m4 3h1" stroke="#69684a" stroke-opacity=".22" stroke-linecap="round"/></pattern>
        <pattern id="${id}-roof" width="8" height="9" patternUnits="userSpaceOnUse"><path d="M0 0h8M2 0v9" stroke="#f5be84" stroke-opacity=".36" stroke-width=".8"/></pattern>
        <linearGradient id="${id}-lawn" x2="80%" y2="100%"><stop stop-color="#e8dc9f"/><stop offset="1" stop-color="#b9bc82"/></linearGradient>
      </defs>
      <g aria-hidden="true">
        <rect x="12" y="12" width="396" height="396" rx="19" fill="none" stroke="#c6a174" stroke-opacity=".65"/>
        <path d="M63 63V54h-9m303 9v-9h9M63 357v9h-9m303-9v9h9" fill="none" stroke="#ac8158"/>
        <rect x="72" y="75" width="281" height="281" rx="7" fill="#775540" opacity=".19"/>
        <rect x="71" y="71" width="278" height="278" rx="3" fill="url(#${id}-lawn)" stroke="#725842" stroke-width="2.5"/>
        <rect x="72" y="72" width="276" height="276" fill="url(#${id}-ground)"/>
        <rect x="79" y="79" width="262" height="262" rx="3" fill="none" stroke="#f0e2af" stroke-width="1.4" stroke-dasharray="3 3"/>
        <path d="M96 132h34m160 0h34M96 286h34m160 0h34M132 96v34m155-34v34m-155 160v34m155-34v34" fill="none" stroke="#9e946b" stroke-width="1"/>
        ${compass(104, 110, .95)}
        ${shrub(305, 112, 1.05, '#73845a')}${shrub(323, 123, .7, '#8b945e')}
        ${shrub(113, 305, 1.1, '#6b8057')}${shrub(128, 321, .65, '#84915f')}
        ${shrub(308, 309, 1.15, '#65815a')}${shrub(324, 294, .7, '#89955e')}
        <ellipse cx="209" cy="216" rx="78" ry="62" fill="#c9bd87" fill-opacity=".61" stroke="#a89a66" stroke-dasharray="1 3"/>
        <path class="vx-street-walk" fill="none" stroke="#f7e5b6" stroke-width="13" stroke-linecap="round"/>
        <path class="vx-street-walk" fill="none" stroke="#b49a70" stroke-width="1.15" stroke-dasharray="2 4"/>
        <g class="vx-street-road">
          <path d="M-79-17H6v34h-85Z" fill="#756e60" stroke="#554e42" stroke-width="1.5"/>
          <path d="M-78-12H-4m-74 24H-4" stroke="#c8b18f" fill="none" stroke-width=".8"/>
          <path d="M-76 0H-2" stroke="#f3d08a" fill="none" stroke-width="1.5" stroke-dasharray="7 5"/>
          <path d="M4-16v32" stroke="#f5dca6" stroke-width="3"/>
        </g>
        <g>
          <path d="M160 258h100l8 10H152Z" fill="#c39d6a" stroke="#9a754d"/>
          <rect x="158" y="174" width="105" height="88" rx="3" fill="#f2cc90" stroke="#81533d" stroke-width="2"/>
          <path d="M190 259v-17h40v17Z" fill="#8c6549" stroke="#704731"/>
          <path d="M201 257v-15m9 15v-15m9 15v-15" stroke="#cdae80" stroke-width="1.25"/>
          <rect x="166" y="246" width="17" height="9" rx="2" fill="#768664" stroke="#5c654d"/>
          <rect x="237" y="246" width="17" height="9" rx="2" fill="#768664" stroke="#5c654d"/>
          <path d="M150 236V174l60-19 60 19v62l-60 10Z" fill="#b5674c" stroke="#764334" stroke-width="2" stroke-linejoin="round"/>
          <path d="M150 174l60-19 60 19-60 4Z" fill="#d3855c"/>
          <path d="M210 178l60-4v62l-60 10Z" fill="#994b3c"/>
          <path d="M150 236V174l60-19 60 19v62l-60 10Z" fill="url(#${id}-roof)"/>
          <path d="M210 178v68m-60-72 60 4 60-4" fill="none" stroke="#713d30" stroke-width="1.5"/>
          <path d="M156 234l54 9 54-9m-105-59 51-16 51 16" fill="none" stroke="#eaa776" stroke-opacity=".8"/>
          <path d="M193 253h34m-31 5h28" fill="none" stroke="#e1bc83" stroke-width="1.4"/>
        </g>
        <g class="vx-traveller"><circle r="8" fill="#ffe8a0" opacity=".6"/><circle r="4" fill="#ffedab" stroke="#986134" stroke-width="1.1"/></g>
      </g>
      ${roadTargets}
    </svg>`;

    panel.innerHTML = `<div class="vx-street-result" aria-live="polite" aria-atomic="true"></div>
      <div class="vx-dial-row"><div class="vx-dial" role="slider" tabindex="0" aria-label="${spoken('వీధి దిశ చక్రం', 'Street direction dial')}" aria-valuemin="1" aria-valuemax="12"><span class="vx-dial-rotor" aria-hidden="true"></span></div>
      <div>${words('చక్రాన్ని తిప్పండి', 'Drag the dial to turn it')}</div></div>`;
    const result = panel.querySelector('.vx-street-result');
    const dial = panel.querySelector('.vx-dial');
    const buttons = Array.from(board.querySelectorAll('.vx-road-target'));
    const road = board.querySelector('.vx-street-road');
    const walks = Array.from(board.querySelectorAll('.vx-street-walk'));
    const traveller = board.querySelector('.vx-traveller');
    let active;
    let shown = 1;
    let dialRotation = 30;
    let frame;
    let pointer;

    function draw(progress, travel) {
      shown = progress;
      const pose = roadPose(progress);
      road.setAttribute('transform', `translate(${pose.x} ${pose.y}) rotate(${pose.angle})`);
      const gate = { x: pose.x - 4 * pose.sin, y: pose.y + 4 * pose.cos };
      const approach = { x: pose.x - 28 * pose.sin, y: pose.y + 28 * pose.cos };
      const sideX = pose.x < 210 ? 140 : 280;
      const facingSouth = pose.cos < -.5;
      const next = { x: facingSouth ? approach.x : sideX, y: facingSouth ? 282 : Math.max(145, approach.y) };
      const path = `M${gate.x} ${gate.y} L${approach.x} ${approach.y} L${next.x} ${next.y} L${next.x} 282 H210 V266`;
      walks.forEach((walk) => walk.setAttribute('d', path));
      if (!travel) {
        traveller.setAttribute('visibility', 'hidden');
        return;
      }
      traveller.removeAttribute('visibility');
      if (travel < .28) {
        const distance = 70 - 74 * travel / .28;
        traveller.setAttribute('transform', `translate(${pose.x + distance * pose.sin} ${pose.y - distance * pose.cos})`);
      } else {
        const point = walks[0].getPointAtLength(walks[0].getTotalLength() * (travel - .28) / .72);
        traveller.setAttribute('transform', `translate(${point.x} ${point.y})`);
      }
    }

    function select(index, replay = false) {
      index = wrap(index, 12);
      if (active === index && !replay) return;
      const initial = active === undefined;
      if (!initial) dialRotation += (wrap(index - active + 6, 12) - 6) * 30;
      active = index;
      const name = streetName(index);
      const [rating, te, en] = verdicts[streetPositions[index][0]] || neutral;
      buttons.forEach((button, position) => button.setAttribute('aria-pressed', String(position === index)));
      result.innerHTML = `<h2 class="vx-heading">${words(...name)}</h2><div class="vx-verdict" data-vx-rating="${rating}">${words(...ratings[rating])}</div><p class="vx-copy">${words(te, en)}</p>`;
      dial.setAttribute('aria-valuenow', index + 1);
      dial.setAttribute('aria-valuetext', spoken(...name));
      dial.style.setProperty('--vx-dial-angle', `${dialRotation}deg`);
      view.cancelAnimationFrame(frame);

      const from = shown;
      const distance = wrap(index - from + 6, 12) - 6;
      const target = from + distance;
      if (initial || reducedMotion.matches) {
        draw(target, 0);
        return;
      }

      const slide = 215 + 38 * Math.abs(distance);
      let start;
      function animate(now) {
        if (!board.isConnected) return;
        start ??= now;
        const elapsed = now - start;
        if (reducedMotion.matches) {
          draw(target, 0);
          return;
        }
        if (elapsed < slide) {
          const eased = 1 - (1 - elapsed / slide) ** 2;
          draw(from + distance * eased, 0);
        } else {
          draw(target, Math.min(1, (elapsed - slide) / 940));
        }
        if (elapsed < slide + 940) frame = view.requestAnimationFrame(animate);
      }
      frame = view.requestAnimationFrame(animate);
    }

    buttons.forEach((button, index) => press(button, () => select(index, true)));
    dial.addEventListener('keydown', (event) => {
      const keys = { ArrowRight: active + 1, ArrowUp: active + 1, ArrowLeft: active - 1, ArrowDown: active - 1, Home: 0, End: 11 };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      select(keys[event.key]);
    });
    function turn(event) {
      const bounds = dial.getBoundingClientRect();
      const x = event.clientX - bounds.left - bounds.width / 2;
      const y = event.clientY - bounds.top - bounds.height / 2;
      if (Math.hypot(x, y) < 8) return;
      select(Math.round(Math.atan2(x, -y) * 6 / Math.PI));
    }
    dial.addEventListener('pointerdown', (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      pointer = event.pointerId;
      dial.setPointerCapture(pointer);
      dial.focus({ preventScroll: true });
      turn(event);
    });
    dial.addEventListener('pointermove', (event) => {
      if (pointer === event.pointerId) turn(event);
    });
    function finishTurn(event) {
      if (pointer === event.pointerId) pointer = undefined;
    }
    dial.addEventListener('pointerup', finishTurn);
    dial.addEventListener('pointercancel', finishTurn);
    dial.addEventListener('lostpointercapture', finishTurn);
    select(1);
  };
}());
