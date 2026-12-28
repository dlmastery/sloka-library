/* made by vidya_build.py from the family's own pages; knowledge only */
window.VIDYA=window.VIDYA||{};VIDYA["jyotisham"]=ROOT=>{let GO;const setLang=()=>{};const PATH=()=>'#'+location.hash.replace(/^#\/jyotisham/,'');const CREDIT=["వెన్నంపల్లి వెంకట సత్యనారాయణ శర్మ గారి జ్యోతిష రచనల నుంచి. సంప్రదాయ సమాచారం మాత్రమే.", "From the Jyotisham writings of Venkata Satyanarayana Sharma garu. Traditional knowledge, for information only."];
const SPRITE="<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"position:absolute;width:0;height:0;overflow:hidden\" aria-hidden=\"true\"><symbol id=\"home\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M20 42v-9a4 4 0 0 1 8 0v9z\"></path><path d=\"M6 42h36M10 42V27h28v15M13 27l3-7h16l3 7M18 20l2-6h8l2 6M24 14V8M21 8h6\"></path></symbol><symbol id=\"seva\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M24 5c6 7 7 10 4 14a5 5 0 0 1-8 0c-3-4-2-7 4-14z\"></path><path d=\"M8 27h32c-2 9-8 12-16 12S10 36 8 27zM18 43h12M24 39v4\"></path></symbol><symbol id=\"members\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M12 15c4 5 4 8 0 10-4-2-4-5 0-10zM24 6c5 6 5 10 0 13-5-3-5-7 0-13zM36 15c4 5 4 8 0 10-4-2-4-5 0-10z\"></path><path d=\"M5 29h14c-1 5-4 7-7 7s-6-2-7-7zM29 29h14c-1 5-4 7-7 7s-6-2-7-7zM16 23h16c-1 6-4 9-8 9s-7-3-8-9zM12 36v6M36 36v6M24 32v10M8 42h32\"></path></symbol><symbol id=\"vratham\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M18 17c-2-6-6-8-10-8 1 5 4 8 10 8zm12 0c2-6 6-8 10-8-1 5-4 8-10 8zM24 4c5 3 5 9 0 12-5-3-5-9 0-12z\"></path><path d=\"M17 17h14M19 17v4c-6 3-9 7-9 11 0 6 6 10 14 10s14-4 14-10c0-4-3-8-9-11v-4M12 30h24\"></path></symbol><symbol id=\"graha\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" cx=\"24\" cy=\"24\" r=\"7\"></circle><circle cx=\"24\" cy=\"24\" r=\"17\"></circle><g fill=\"var(--ic2,#e8a04a)\" stroke=\"none\"><circle cx=\"24\" cy=\"7\" r=\"3.4\"></circle><circle cx=\"41\" cy=\"24\" r=\"3.4\"></circle><circle cx=\"24\" cy=\"41\" r=\"3.4\"></circle><circle cx=\"7\" cy=\"24\" r=\"3.4\"></circle><circle cx=\"36\" cy=\"12\" r=\"2.6\"></circle><circle cx=\"36\" cy=\"36\" r=\"2.6\"></circle><circle cx=\"12\" cy=\"36\" r=\"2.6\"></circle><circle cx=\"12\" cy=\"12\" r=\"2.6\"></circle></g></symbol><symbol id=\"jyotisha\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M16 22h16l-8 17z\"></path><path d=\"M10 22l7-9h14l7 9-14 22zM10 22h28M17 13l-1 9 8 22 8-22-1-9M24 3v4M9 8l3 3M39 8l-3 3\"></path></symbol><symbol id=\"temple\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M24 3l11 4-11 4z\"></path><path d=\"M24 3v12M14 25c0-6 4-10 10-10s10 4 10 10M10 25h28M13 25v17M35 25v17M19 42V34a5 5 0 0 1 10 0v8M6 42h36\"></path></symbol><symbol id=\"darshan\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" cx=\"24\" cy=\"27\" r=\"6\"></circle><path d=\"M6 27c5-8 11-12 18-12s13 4 18 12c-5 8-11 12-18 12S11 35 6 27zM24 9V4M12 13 9 9M36 13l3-4\"></path><circle cx=\"24\" cy=\"27\" r=\"6\"></circle></symbol><symbol id=\"join\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M24 4c4 4 4 7 0 9-4-2-4-5 0-9z\"></path><path d=\"M23 18c-4 5-7 12-7 18l-6 8M25 18c4 5 7 12 7 18l6 8M24 18v20M16 36l8 5 8-5\"></path></symbol><symbol id=\"extra\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M24 12c7 7 7 15 0 22-7-7-7-15 0-22z\"></path><path d=\"M24 34c-9 1-16-4-18-13 8-1 14 3 18 13zm0 0c9 1 16-4 18-13-8-1-14 3-18 13zM10 41h28\"></path></symbol><symbol id=\"visit\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" cx=\"24\" cy=\"19\" r=\"6\"></circle><path d=\"M24 44S9 30 9 19a15 15 0 0 1 30 0c0 11-15 25-15 25z\"></path></symbol><symbol id=\"c-nitya\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" cx=\"24\" cy=\"40\" r=\"4\"></circle><path d=\"M11 35h26c-4-4-4-9-4-15a9 9 0 0 0-18 0c0 6 0 11-4 15zM24 11V5M19 5h10\"></path></symbol><symbol id=\"c-archana\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g fill=\"var(--ic2,#e8a04a)\" stroke=\"none\"><ellipse cx=\"24\" cy=\"12\" rx=\"6\" ry=\"9\"></ellipse><ellipse cx=\"24\" cy=\"36\" rx=\"6\" ry=\"9\"></ellipse><ellipse cx=\"12\" cy=\"24\" rx=\"9\" ry=\"6\"></ellipse><ellipse cx=\"36\" cy=\"24\" rx=\"9\" ry=\"6\"></ellipse></g><circle cx=\"24\" cy=\"24\" r=\"6\" fill=\"var(--ic3,#fff0d2)\"></circle><path d=\"M11 11l6 6M37 11l-6 6M11 37l6-6M37 37l-6-6\"></path></symbol><symbol id=\"c-abhishekam\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M18 34a6 8 0 0 1 12 0v8H18z\"></path><path d=\"M9 7h18l-2 5c5 3 5 10-1 13H12c-6-3-6-10-1-13zM30 12c5 2 4 8-1 13l-3 9M10 42h28\"></path></symbol><symbol id=\"c-homam\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M24 4c2 8 12 10 10 20-1 6-6 8-10 8s-10-3-10-9c0-5 4-7 5-11 2 3 2 5 4 6 2-4 2-9 1-14z\"></path><path d=\"M8 33h32l-3 5H11zM13 38l-2 5h26l-2-5\"></path></symbol><symbol id=\"c-vratham\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M6 8c6 2 8 6 7 11-6-1-8-5-7-11zm12 4c5 3 6 7 4 11-5-2-6-6-4-11zm12 0c2 5 1 9-4 11-2-4-1-8 4-11zm12-4c1 6-1 10-7 11-1-5 1-9 7-11z\"></path><path d=\"M4 7c12 6 28 6 40 0M17 27h14M19 27v3c-10 4-8 14 5 14s15-10 5-14v-3\"></path></symbol><symbol id=\"c-graha\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" cx=\"24\" cy=\"24\" r=\"10\"></circle><path d=\"M38 17c7-1 8 2 2 7-6 6-18 11-26 12-7 1-10-1-6-6M24 14a10 10 0 0 1 10 10 10 10 0 0 1-10 10 10 10 0 0 1-10-10 10 10 0 0 1 10-10\"></path><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M40 34l2 4 4 1-4 2-2 4-1-4-4-2 4-1z\"></path></symbol><symbol id=\"c-rashi\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M24 12l3 9 9 3-9 3-3 9-3-9-9-3 9-3z\"></path><circle cx=\"24\" cy=\"24\" r=\"19\"></circle><path d=\"M24 5v4M24 39v4M5 24h4M39 24h4M10 10l3 3M35 35l3 3M38 10l-3 3M13 35l-3 3\"></path></symbol><symbol id=\"c-festival\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M30 6a18 18 0 1 0 12 28 15 15 0 0 1-12-28z\"></path><circle cx=\"24\" cy=\"24\" r=\"18\"></circle><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M38 4l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\"></path></symbol><symbol id=\"c-deeksha\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" cx=\"24\" cy=\"38\" r=\"4\"></circle><g fill=\"var(--ic2,#e8a04a)\" stroke=\"none\"><circle cx=\"24\" cy=\"6\" r=\"3.4\"></circle><circle cx=\"34\" cy=\"9\" r=\"3.4\"></circle><circle cx=\"39\" cy=\"18\" r=\"3.4\"></circle><circle cx=\"36\" cy=\"29\" r=\"3.4\"></circle><circle cx=\"14\" cy=\"9\" r=\"3.4\"></circle><circle cx=\"9\" cy=\"18\" r=\"3.4\"></circle><circle cx=\"12\" cy=\"29\" r=\"3.4\"></circle></g><path d=\"M16 33l8 5 8-5M24 42v4M20 46l4-4 4 4\"></path></symbol><symbol id=\"c-items\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M24 14l10 17H14z\"></path><path d=\"M6 6h36v36H6zM24 14l10 17H14zM24 37 14 20h20z\"></path></symbol><symbol id=\"wa\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 42l3-10a18 18 0 1 1 7 7z\"></path><path fill=\"currentColor\" stroke=\"none\" d=\"M18 15c2-1 3 0 5 6l-2 3c2 4 5 6 8 8l3-3 6 3c0 4-3 6-7 5-9-2-16-10-16-17 0-2 1-4 3-5z\"></path></symbol><symbol id=\"phone\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M13 6l7 2 3 10-5 3c3 6 7 10 13 13l3-5 9 4 1 7c-1 3-4 5-8 4C19 41 8 29 6 14c0-4 3-7 7-8z\"></path></symbol><symbol id=\"search\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"21\" cy=\"21\" r=\"13\"></circle><path d=\"M31 31l11 11\"></path></symbol><symbol id=\"menu\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 13h34M7 24h34M7 35h34\"></path></symbol><symbol id=\"back\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M29 9 14 24l15 15\"></path></symbol><symbol id=\"next\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M19 9l15 15-15 15\"></path></symbol><symbol id=\"play\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" d=\"M16 9l22 15-22 15z\"></path></symbol><symbol id=\"name\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M8 36l18-18 8 8-18 18H8z\"></path><path d=\"M8 36l22-22 8 8-22 22H8zM30 14l4-4 8 8-4 4M26 44h16\"></path></symbol><symbol id=\"parcel\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M20 16h8v12h-8z\"></path><path d=\"M6 16l18-8 18 8v20l-18 8-18-8zM6 16l18 8 18-8M24 24v20\"></path></symbol></svg>";ROOT.innerHTML=SPRITE+'<div class="vlang" role="group" aria-label="Language"><button data-l="te">తెలుగు</button><button data-l="en">English</button></div><main></main>';
(function () {
  'use strict';

  const svgNS = 'http://www.w3.org/2000/svg';
  const center = 180;
  const tau = Math.PI * 2;
  const mounted = new WeakMap();
  let instance = 0;

  // Mesha through Meena. Each drawing uses a small pen-coordinate grid.
  const signs = [
    'M0 11 C-2 8 -5 5 -5 0 C-5 -4 -8 -7 -11 -5 C-14 -3 -12 2 -9 2 C-7 2 -7 0 -8 -1 M0 11 C2 8 5 5 5 0 C5 -4 8 -7 11 -5 C14 -3 12 2 9 2 C7 2 7 0 8 -1 M-5 0 Q0 -4 5 0 M-2 7 Q0 9 2 7',
    'M-7 -3 C-12 -3 -14 -7 -13 -10 C-11 -6 -8 -7 -5 -5 Q0 -8 5 -5 C8 -7 11 -6 13 -10 C14 -7 12 -3 7 -3 C8 3 5 5 4 9 Q0 12 -4 9 C-5 5 -8 3 -7 -3 Z M-4 1 L-3 2 M4 1 L3 2 M-2 7 H2',
    'M-4 -6 A3 3 0 1 1 -10 -6 A3 3 0 1 1 -4 -6 M10 -6 A3 3 0 1 1 4 -6 A3 3 0 1 1 10 -6 M-13 3 Q-11 -2 -7 -2 Q-2 -2 0 4 Q2 -2 7 -2 Q11 -2 13 3 M-7 -2 L-8 10 M7 -2 L8 10 M-12 10 H-4 M4 10 H12',
    'M-8 1 Q-13 0 -12 -6 L-9 -4 L-8 -8 Q-5 -5 -7 -2 M8 1 Q13 0 12 -6 L9 -4 L8 -8 Q5 -5 7 -2 M-8 3 C-8 -4 8 -4 8 3 C8 9 -8 9 -8 3 Z M-8 3 L-12 5 L-13 8 M-6 6 L-9 9 L-9 11 M8 3 L12 5 L13 8 M6 6 L9 9 L9 11 M-3 0 V-1 M3 0 V-1',
    'M-5 -7 Q-3 -11 0 -8 Q5 -10 6 -6 Q11 -6 10 -2 Q14 1 10 4 Q11 9 6 9 Q3 13 0 10 Q-4 13 -6 9 Q-11 9 -10 5 Q-14 3 -11 -1 Q-13 -6 -8 -6 Q-8 -10 -5 -7 Z M-5 -4 Q0 -2 5 -4 L5 2 Q3 7 0 8 Q-3 7 -5 2 Z M-3 0 H-2 M2 0 H3 M-1 3 H1',
    'M-3 -6 A3 3 0 1 1 -9 -6 A3 3 0 1 1 -3 -6 M-7 -3 Q-10 1 -10 9 Q-3 12 3 9 Q-2 5 -3 0 L1 3 L7 1 M-8 -3 Q-12 -5 -10 -9 Q-6 -13 -2 -8 M7 7 Q6 0 11 -7 M8 2 Q4 1 5 -2 Q8 -2 8 2 M9 -1 Q13 -2 13 -5 Q10 -5 9 -1',
    'M0 -10 V9 M-6 10 H6 M-11 -5 Q-6 -8 0 -5 Q6 -2 11 -5 M-8 -6 L-13 3 H-3 Z M8 -4 L3 5 H13 Z M-13 3 Q-8 9 -3 3 M3 5 Q8 11 13 5',
    'M-5 1 C-2 -3 3 -2 6 2 C9 5 13 3 12 -1 C11 -5 7 -5 7 -8 L10 -9 M-5 1 Q-2 6 2 5 Q5 5 6 2 M-1 -1 Q1 1 1 5 M3 0 L3 4 M-5 0 L-8 -3 L-11 -3 Q-14 -6 -11 -8 L-10 -5 L-7 -7 Q-6 -4 -8 -3 M-5 3 L-8 5 L-11 5 Q-14 7 -12 10 L-10 7 L-7 9 Q-6 7 -8 5',
    'M-10 -10 Q11 -9 10 10 M-10 -10 L-4 4 L10 10 M-9 10 L10 -9 M4 -8 L10 -9 L9 -3 M-9 5 L-9 10 L-4 10',
    'M-13 -2 Q-9 -9 -3 -3 Q0 1 5 1 Q10 1 10 -4 Q7 -7 4 -5 Q5 -10 10 -10 Q15 -9 13 -3 Q12 6 4 7 Q-3 7 -7 3 L-13 2 L-9 0 Z M-8 -2 H-7 M-4 5 Q-5 10 0 10 L1 7 M3 7 Q5 10 8 8',
    'M-6 -8 Q0 -10 6 -8 L5 -4 C13 0 11 10 4 10 H-4 C-11 10 -13 0 -5 -4 Z M-6 -8 Q0 -6 6 -8 M-5 -4 Q0 -2 5 -4 M-9 2 Q-5 -1 0 2 Q5 5 9 2 M-9 6 Q-5 3 0 6 Q5 9 9 6',
    'M-12 -4 Q-7 -10 1 -5 L6 -8 L5 -2 L6 1 L1 -1 Q-7 4 -12 -4 Z M12 5 Q7 11 -1 6 L-6 9 L-5 3 L-6 0 L-1 2 Q7 -3 12 5 Z M-8 -5 H-7 M8 4 H7'
  ];

  function html(tag, className, parent) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    parent.append(node);
    return node;
  }

  function svg(tag, attributes, parent) {
    const node = document.createElementNS(svgNS, tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    parent.append(node);
    return node;
  }

  function words(parent, te, en, svgAttributes) {
    for (const [lang, value] of [['te', te], ['en', en]]) {
      const node = svgAttributes
        ? svg('text', { ...svgAttributes, class: lang, 'aria-hidden': 'true' }, parent)
        : html('span', lang, parent);
      node.setAttribute('lang', lang);
      node.textContent = value ?? '';
    }
  }

  function point(radius, angle) {
    return [center + radius * Math.cos(angle), center + radius * Math.sin(angle)];
  }

  function sector(angle, halfWidth, inner, outer) {
    const start = angle - halfWidth;
    const end = angle + halfWidth;
    return `M${point(outer, start)} A${outer},${outer} 0 0 1 ${point(outer, end)} L${point(inner, end)} A${inner},${inner} 0 0 0 ${point(inner, start)} Z`;
  }

  function addStyle() {
    if (ROOT.querySelector('#jw-widget-style')) return;
    const style = html('style', '', ROOT);
    style.id = 'jw-widget-style';
    style.textContent = `
      .jw-widget { container-type:inline-size; width:100%; max-width:1400px; margin-inline:auto; color:#fff1d6; font:400 1rem/1.55 Anek, sans-serif; }
      .jw-widget *, .jw-widget *::before, .jw-widget *::after { box-sizing:border-box; }
      .vroot:not([data-lang="en"]) .jw-widget .en, .vroot[data-lang="en"] .jw-widget .te { display:none; }
      .jw-layout { display:grid; align-items:center; min-width:0; border-radius:clamp(16px,4cqw,36px); background:radial-gradient(ellipse at 30% 30%,#28204b 0%,#14132e 53%,#0d1026 100%); box-shadow:inset 0 0 0 1px #bc8b4e55,0 12px 32px #0b08233a; }
      .jw-sky { display:block; width:100%; height:auto; aspect-ratio:1; overflow:hidden; }
      .jw-sector { fill:#30264b; fill-opacity:.82; stroke:#d6a866; stroke-opacity:.56; stroke-width:.7; }
      .jw-sector.jw-even { fill:#211e40; }
      .jw-sector.jw-related { fill:#51405e; stroke:#cf9f63; stroke-opacity:.9; }
      .jw-sector.jw-selected { fill:#624369; stroke:#ffd795; stroke-opacity:1; stroke-width:1.25; }
      .jw-sign { fill:none; stroke:#f4c57c; stroke-width:1.3; stroke-linecap:round; stroke-linejoin:round; }
      .jw-name { fill:#fff4df; font:500 11.5px Anek, sans-serif; text-anchor:middle; }
      .jw-planet-name { paint-order:stroke; stroke:#17132e; stroke-width:2px; stroke-linejoin:round; }
      .jw-control { cursor:pointer; outline:none; touch-action:manipulation; }
      .jw-control:focus-visible .jw-focus { stroke:#ffedb1; stroke-width:1.6; }
      .jw-control:hover .jw-focus { stroke:#e6c185; }
      .jw-focus { fill:none; stroke:transparent; pointer-events:none; }
      .jw-orb-halo { fill:currentColor; opacity:.42; }
      .jw-orb-ring { fill:none; stroke:currentColor; opacity:0; }
      .jw-control.jw-related .jw-orb-ring { opacity:.72; }
      .jw-control.jw-selected .jw-orb-ring { stroke:#ffe2a6; opacity:1; stroke-width:1.35; }
      .jw-panel { min-width:0; margin:0 clamp(12px,4cqw,40px) clamp(12px,4cqw,40px); padding:clamp(16px,4cqw,40px); border:1px solid #bd925f80; border-radius:clamp(14px,3cqw,26px); background:linear-gradient(145deg,#2b2246,#181731 76%); box-shadow:0 12px 35px #07081e4d; overflow-wrap:anywhere; }
      .jw-title { margin:0; color:#ffdda1; font:400 clamp(1.7rem,5cqw,3rem)/1.2 Rama, Anek, sans-serif; }
      .jw-facts { display:flex; flex-wrap:wrap; gap:.45rem; margin:.85rem 0 0; }
      .jw-chip { display:inline-flex; flex-wrap:wrap; gap:0 .4em; min-width:0; padding:.25em .65em; border:1px solid #bc925e70; border-radius:1rem; background:#181630; font-size:.9rem; }
      .jw-chip-label { color:#e7b97c; }
      .jw-about { margin:1rem 0; white-space:pre-line; }
      .jw-link { display:inline-flex; align-items:center; gap:.65em; min-height:44px; max-width:100%; padding:.48em .95em; border:1px solid #f6cb8a; border-radius:2rem; background:linear-gradient(135deg,#ffdda1,#dca760); color:#251835; font-weight:650; text-decoration:none; }
      .jw-link::after { content:''; flex:none; width:.43em; height:.43em; border-top:2px solid; border-right:2px solid; transform:rotate(45deg); }
      .jw-link:hover { background:#ffe5b3; }
      .jw-link:focus-visible { outline:2px solid #fff0c4; outline-offset:3px; }
      @container (min-width:740px) {
        .jw-layout { grid-template-columns:minmax(0,1.55fr) minmax(0,1fr); }
        .jw-panel { margin:clamp(16px,3cqw,40px) clamp(16px,3cqw,40px) clamp(16px,3cqw,40px) 0; padding:clamp(16px,2.8cqw,40px); }
      }
    `;
  }

  window.JWheel = function JWheel(el, data) {
    mounted.get(el)?.();
    addStyle();

    const prefix = `jw-${++instance}-`;
    const root = html('div', 'jw-widget', el);
    const layout = html('div', 'jw-layout', root);
    const sky = svg('svg', { class: 'jw-sky', viewBox: '0 0 360 360', role: 'group' }, layout);
    const panel = html('div', 'jw-panel', layout);
    const details = html('div', 'jw-details', panel);
    details.setAttribute('aria-live', 'polite');
    details.setAttribute('aria-atomic', 'true');
    const link = html('a', 'jw-link', panel);
    words(link, 'మరింత తెలుసుకోండి', 'Read more');

    const defs = svg('defs', {}, sky);
    function gradient(name, attributes, stops) {
      const paint = svg('radialGradient', { id: prefix + name, ...attributes }, defs);
      for (const [offset, color, opacity] of stops) {
        svg('stop', { offset, 'stop-color': color, 'stop-opacity': opacity }, paint);
      }
      return `url(#${prefix}${name})`;
    }

    const skyPaint = gradient('sky', {}, [['0%', '#382951', 1], ['66%', '#1e193b', 1], ['100%', '#14132d', 0]]);
    const shine = gradient('shine', { cx: '.31', cy: '.27', r: '.76' }, [['0%', '#fffaf0', 1], ['42%', '#fff6d5', .32], ['72%', '#110d27', .05], ['100%', '#110d27', .71]]);
    const sunPaint = gradient('sun', { cy: '.38' }, [['0%', '#fff5cc', 1], ['48%', '#ffd184', 1], ['100%', '#c5673f', 1]]);
    const sunHalo = gradient('sun-halo', {}, [['0%', '#ffd996', .6], ['44%', '#f8ad61', .35], ['100%', '#f3a654', 0]]);
    const blur = svg('filter', { id: prefix + 'blur', x: '-75%', y: '-75%', width: '250%', height: '250%' }, defs);
    svg('feGaussianBlur', { stdDeviation: '3' }, blur);
    const soft = `url(#${prefix}blur)`;

    const decor = svg('g', { 'aria-hidden': 'true', 'pointer-events': 'none' }, sky);
    svg('circle', { cx: center, cy: center, r: 180, fill: skyPaint }, decor);
    let seed = 37;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    for (let i = 0; i < 125; i++) {
      const [x, y] = point(179 * Math.sqrt(random()), random() * tau);
      const size = .35 + random() * .6;
      svg('circle', { cx: x, cy: y, r: size, fill: i % 3 ? '#d4ccfa' : '#ffd99a', opacity: .24 + random() * .58 }, decor);
    }
    for (const [x, y] of [[26, 33], [326, 36], [337, 305], [36, 321], [142, 119], [219, 232], [235, 146], [122, 215]]) {
      svg('path', { d: `M${x} ${y - 3} q.5 2.5 3 3 q-2.5 .5 -3 3 q-.5 -2.5 -3 -3 q2.5 -.5 3 -3Z`, fill: '#ffe4a8', opacity: .72 }, decor);
    }
    for (const [radius, opacity] of [[173, .48], [170, .37], [113, .49], [101, .27], [76, .34], [45, .22]]) {
      svg('circle', { cx: center, cy: center, r: radius, fill: 'none', stroke: '#deb477', opacity, 'stroke-width': .65 }, decor);
    }
    for (let i = 0; i < 27; i++) {
      const angle = -Math.PI / 2 - i * tau / 27;
      svg('path', { d: `M${point(i % 3 ? 106 : 103, angle)} L${point(111, angle)}`, stroke: '#e9bf82', opacity: i % 3 ? .61 : .9, 'stroke-width': i % 3 ? .8 : 1.1, 'stroke-linecap': 'round' }, decor);
    }

    const thread = svg('g', { 'aria-hidden': 'true', 'pointer-events': 'none', fill: 'none' }, sky);
    const glow = svg('path', { stroke: '#ffc770', 'stroke-width': 5, filter: soft }, thread);
    const line = svg('path', { stroke: '#ffe5a5', 'stroke-width': 1.15, opacity: .93 }, thread);
    const rashiRing = svg('g', {}, sky);
    const planetRing = svg('g', {}, sky);

    const sun = svg('g', { transform: `translate(${center} ${center})`, 'aria-hidden': 'true', 'pointer-events': 'none' }, sky);
    svg('circle', { r: 28, fill: sunHalo }, sun);
    for (let i = 0; i < 12; i++) {
      svg('path', { d: i % 2 ? 'M0 -13 V-16' : 'M0 -13 V-19', transform: `rotate(${i * 30})`, stroke: '#f6c47f', opacity: .8, 'stroke-linecap': 'round' }, sun);
    }
    svg('circle', { r: 10, fill: sunPaint, stroke: '#ffdf9d', 'stroke-width': .65 }, sun);
    svg('path', { d: 'M-5 3 Q0 10 5 3 Z M0 1 C-4 1 1 -4 0 -6 C5 -2 3 0 0 1 Z', fill: '#713b42' }, sun);

    let selectedKind = 'rashi';
    let selectedIndex = 0;
    let connectedRashi = 0;

    function control(parent, kind, index) {
      const node = svg('g', { class: 'jw-control', role: 'button', tabindex: '0', 'aria-pressed': 'false' }, parent);
      node.addEventListener('click', () => select(kind, index));
      node.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ' || event.key === 'Spacebar') {
          event.preventDefault();
          if (!event.repeat) select(kind, index);
        }
      });
      return node;
    }

    const rashis = data.rashis.map((rashi, index) => {
      const angle = -Math.PI / 2 - index * tau / 12;
      const node = control(rashiRing, 'rashi', index);
      const shape = sector(angle, tau / 24 - .012, 116, 168);
      const tile = svg('path', { class: `jw-sector${index % 2 ? '' : ' jw-even'}`, d: shape }, node);
      svg('path', { class: 'jw-focus', d: shape }, node);
      const anchor = svg('g', { transform: `translate(${point(143, angle)})`, 'pointer-events': 'none' }, node);
      const upright = svg('g', {}, anchor);
      svg('path', { class: 'jw-sign', d: signs[index], transform: 'translate(0 -8)' }, upright);
      words(upright, rashi.te, rashi.en, { class: '', y: 17, 'text-anchor': 'middle' });
      upright.classList.add('jw-name');
      return { angle, node, tile, upright };
    });

    const planets = data.planets.map((planet, index) => {
      const angle = -Math.PI / 2 + index * tau / 9;
      const node = control(planetRing, 'planet', index);
      node.setAttribute('transform', `translate(${point(76, angle)})`);
      node.style.color = '#e9aa80';
      if (planet.colour) node.style.color = planet.colour;
      const upright = svg('g', {}, node);
      svg('circle', { r: 21, fill: 'transparent' }, upright);
      svg('circle', { class: 'jw-orb-halo', cy: -4, r: 13, filter: soft, 'pointer-events': 'none' }, upright);
      svg('circle', { cy: -4, r: 9.5, fill: 'currentColor', 'pointer-events': 'none' }, upright);
      svg('circle', { cy: -4, r: 9.5, fill: shine, stroke: '#fff6dd', 'stroke-opacity': .55, 'stroke-width': .6, 'pointer-events': 'none' }, upright);
      svg('circle', { class: 'jw-orb-ring', cy: -4, r: 12.5, 'pointer-events': 'none' }, upright);
      svg('circle', { class: 'jw-focus', r: 20 }, upright);
      const label = svg('g', { class: 'jw-name jw-planet-name', 'pointer-events': 'none' }, upright);
      words(label, planet.short_te || planet.te, planet.short_en || planet.en, { y: 18 });
      return { angle, node, upright };
    });

    let rashiTurn = 0;
    let planetTurn = 0;

    function updateThread() {
      const fromAngle = rashis[connectedRashi].angle + rashiTurn;
      const toAngle = planets[data.rashis[connectedRashi].lord].angle + planetTurn;
      const [x, y] = point(116, fromAngle);
      const [orbX, orbY] = point(76, toAngle);
      const [controlX, controlY] = point(97, fromAngle);
      const [endX, endY] = point(99, toAngle);
      const path = `M${x} ${y} C${controlX} ${controlY},${endX} ${endY - 2},${orbX} ${orbY - 4}`;
      glow.setAttribute('d', path);
      line.setAttribute('d', path);
    }

    function chip(parent, labelTe, labelEn, valueTe, valueEn) {
      const item = html('span', 'jw-chip', parent);
      words(html('span', 'jw-chip-label', item), labelTe, labelEn);
      words(html('span', 'jw-chip-value', item), valueTe, valueEn);
    }

    function select(kind, index) {
      selectedKind = kind;
      selectedIndex = index;
      const isRashi = kind === 'rashi';
      if (isRashi) {
        connectedRashi = index;
      } else if (data.rashis[connectedRashi].lord !== index) {
        const ruled = data.rashis.findIndex((rashi) => rashi.lord === index);
        if (ruled !== -1) connectedRashi = ruled;
      }
      const lordIndex = data.rashis[connectedRashi].lord;
      rashis.forEach(({ node, tile }, i) => {
        const selected = isRashi && i === index;
        tile.classList.toggle('jw-selected', selected);
        tile.classList.toggle('jw-related', !selected && i === connectedRashi);
        node.setAttribute('aria-pressed', String(selected));
      });
      planets.forEach(({ node }, i) => {
        const selected = !isRashi && i === index;
        node.classList.toggle('jw-selected', selected);
        node.classList.toggle('jw-related', i === lordIndex);
        node.setAttribute('aria-pressed', String(selected));
      });
      updateThread();

      const item = isRashi ? data.rashis[index] : data.planets[index];
      const content = document.createDocumentFragment();
      words(html('h2', 'jw-title', content), item.te, item.en);
      const facts = html('div', 'jw-facts', content);
      if (isRashi) {
        const lord = data.planets[item.lord];
        chip(facts, 'అధిపతి', 'Lord', lord.te, lord.en);
        chip(facts, 'తత్త్వం', 'Element', item.element_te, item.element_en);
      } else {
        chip(facts, 'దేవత', 'Deity', item.deity_te, item.deity_en);
        chip(facts, 'వారం', 'Day', item.day_te, item.day_en);
      }
      words(html('p', 'jw-about', content), item.about.te, item.about.en);
      details.replaceChildren(content);
      link.setAttribute('href', `#/jyotisham/${selectedKind}/${selectedIndex}`);
    }

    function labelControls() {
      const language = ROOT.dataset.lang === 'en' ? 'en' : 'te';
      sky.setAttribute('aria-label', language === 'en' ? 'Jyotisha wheel' : 'జ్యోతిష చక్రం');
      rashis.forEach(({ node }, i) => node.setAttribute('aria-label', data.rashis[i][language]));
      planets.forEach(({ node }, i) => node.setAttribute('aria-label', data.planets[i][language]));
    }

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let hovered = false;
    let visible = !('IntersectionObserver' in window);
    let frame = null;
    let previous = null;

    function animate(time) {
      frame = null;
      if (previous !== null) {
        const elapsed = Math.min(time - previous, 50);
        rashiTurn = (rashiTurn - elapsed * tau / 260000) % tau;
        planetTurn = (planetTurn + elapsed * tau / 195000) % tau;
        const rashiDegrees = rashiTurn * 360 / tau;
        const planetDegrees = planetTurn * 360 / tau;
        rashiRing.setAttribute('transform', `rotate(${rashiDegrees} ${center} ${center})`);
        planetRing.setAttribute('transform', `rotate(${planetDegrees} ${center} ${center})`);
        for (const { upright } of rashis) upright.setAttribute('transform', `rotate(${-rashiDegrees})`);
        for (const { upright } of planets) upright.setAttribute('transform', `rotate(${-planetDegrees})`);
        updateThread();
      }
      previous = time;
      syncMotion();
    }

    function syncMotion() {
      if (visible && root.isConnected && !motion.matches && !hovered && !root.contains(ROOT.getRootNode().activeElement)) {
        if (frame === null) frame = window.requestAnimationFrame(animate);
      } else {
        if (frame !== null) window.cancelAnimationFrame(frame);
        frame = null;
        previous = null;
      }
    }

    root.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'touch') {
        hovered = true;
        syncMotion();
      }
    });
    root.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'touch') {
        hovered = false;
        syncMotion();
      }
    });
    root.addEventListener('focusin', syncMotion);
    root.addEventListener('focusout', () => queueMicrotask(syncMotion));
    motion.addEventListener('change', syncMotion);

    const languageObserver = new MutationObserver(labelControls);
    languageObserver.observe(ROOT, { attributes: true, attributeFilter: ['data-lang'] });
    const visibilityObserver = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncMotion();
    }) : null;
    visibilityObserver?.observe(root);

    const destroy = () => {
      languageObserver.disconnect();
      visibilityObserver?.disconnect();
      motion.removeEventListener('change', syncMotion);
      root.remove();
      syncMotion();
      mounted.delete(el);
    };
    mounted.set(el, destroy);
    labelControls();
    select('rashi', 0);
    syncMotion();
    return destroy;
  };
})();

(()=>{const d=ROOT,$=s=>d.querySelector(s),$$=s=>d.querySelectorAll(s),D=window.J,main=$('main');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const B=(te,en)=>`<span class="te">${te}</span><span class="en">${en}</span>`, T=o=>B(esc(o.te),esc(o.en)), P=s=>{const[a,b]=s.split('|');return B(a,b)};
const PL=D.planets,R=D.rashis,N=D.stars,img=k=>`vidya/jyotisham/img/${D.pics[k]}`;
const his=k=>`<div class="tagrow"><span class="tag h">${B('వెంకట సత్యనారాయణ శర్మ గారి మాటల్లో','In Venkata Satyanarayana Sharma garu’s words')}</span></div><div class="read his">${D.his[k].map(x=>`<p>${T(x)}</p>`).join('')}</div>`;
const ourTag=`<div class="tagrow"><span class="tag t">${B('సంప్రదాయ పరిచయం','An introduction')}</span></div>`;
const ours=a=>ourTag+`<div class="read">${a.map(x=>`<p>${T(x)}</p>`).join('')}</div>`;
const h2=(te,en)=>`<h2 class="sec">${B(te,en)}</h2>`;
const back=(x='')=>`<nav class="crumb"><a class="pill" href="#/jyotisham/">‹ ${B('జ్యోతిషం','Jyotisham')}</a>${x}</nav>`;
const banner=(k,te,en,lte='',len='')=>`<div class="banner"><img src="${img(k)}" alt=""><div><h1>${B(te,en)}</h1><p>${B(lte,len)}</p></div></div>`;
const link=(href,te,en,c='')=>`<a class="btn ${c}" href="${href}">${B(te,en)}</a>`;
const seva=()=>'';
const consult=()=>'';
const credit=()=>'';
const contact=()=>`<p class="vcredit">${B(CREDIT[0],CREDIT[1])}</p>`;
const DOORS=[['basics','m_jataka','జ్యోతిష మూలాలు','Basics'],['history','m_muhurtam','చరిత్ర, ఋషులు, గ్రంథాలు','History, sages, books'],['zodiac','g_navagraha','రాశిచక్రం','The zodiac'],['stars','g_chandra','27 నక్షత్రాలు','The 27 stars'],['planets','g_surya','నవగ్రహాలు','Nine planets'],['dosha','g_rahu','కాలసర్ప, కుజ దోషం','Kala Sarpa, Kuja'],['hora','m_deepam','హోర','Hora'],['yantra','m_yantra','శ్రీ యంత్రం','Shri Yantram'],['akshara','study','అక్షరాభ్యాసం','Aksharabhyasam']];
const door=x=>`<a class="vdoor" href="#/jyotisham/${x[0]}"><span class="pic"><img src="${img(x[1])}" alt="" loading="lazy"></span>${B(x[2],x[3])}</a>`;
const DAYS=[['ఆదివారం','Sunday',0],['సోమవారం','Monday',1],['మంగళవారం','Tuesday',2],['బుధవారం','Wednesday',3],['గురువారం','Thursday',4],['శుక్రవారం','Friday',5],['శనివారం','Saturday',6]];
const HORA=[0,5,3,1,6,4,2];
const orb=(p,i)=>`<a class="tile" href="#/jyotisham/planet/${i}"><img class="orb" style="--c:${p.colour}" src="${img(p.art)}" alt="" loading="lazy"><b>${B(p.te,p.en)}</b></a>`;
/* 12-house ring; hit = house numbers to light */
function ring(hit,from,colour){return `<svg viewBox="-110 -110 220 220">${[...Array(12)].map((_,i)=>{const a=(180-i*30)*Math.PI/180,b=(180-(i+1)*30)*Math.PI/180,m=(a+b)/2,h=i+1;const f=h===from?'#ffc21a':hit.includes(h)?(colour||'#ff6b4a'):'#ffffff1c';return `<path data-h="${h}" d="M0 0L${100*Math.cos(a)} ${-100*Math.sin(a)}A100 100 0 0 0 ${100*Math.cos(b)} ${-100*Math.sin(b)}Z" fill="${f}" stroke="#f0a646"/><text x="${80*Math.cos(m)}" y="${-80*Math.sin(m)+5}" text-anchor="middle" font-size="14" font-weight="700" fill="${f==='#ffc21a'?'#2a150c':'#fff'}" pointer-events="none">${h}</text>`}).join('')}<circle r="34" fill="#150f3f" stroke="#f0a646"/></svg>`}
/* a book: pieces turned two at a time (one on a phone) */
let books=[];
const srcTag=`<div class="tagrow"><span class="tag t">${B('సంప్రదాయ పరిచయం','An introduction')}</span><br><small>${B('శర్మ గారి రచనల ఆధారంగా','Based on the writings of Sharma garu')}</small></div>`;
function book(pieces){const i=books.push(pieces)-1;return `<div class="book" data-book="${i}"></div>`}
function openBooks(){$$('[data-book]').forEach(el=>{const ps=books[+el.dataset.book];let at=0;const n=()=>matchMedia('(min-width:760px)').matches?2:1;
const draw=dir=>{const k=n();at=Math.max(0,Math.min(at,Math.floor((ps.length-1)/k)*k));el.innerHTML=`<div class="leaves ${k<2?'one':''} ${dir||''}">${ps.slice(at,at+k).map((p,j)=>`<div class="leafp"><p>${T(p)}</p><i>${at+j+1}</i></div>`).join('')}${k===2&&at+1>=ps.length?'<div class="leafp end">❖</div>':''}</div><div class="pills"><button class="pill" data-t="-1" ${at?'':'disabled'} aria-label="previous">‹</button><span class="pill">${Math.min(at+k,ps.length)} / ${ps.length}</span><button class="pill" data-t="1" ${at+k<ps.length?'':'disabled'} aria-label="next">›</button></div>`;el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{at+=+b.dataset.t*n();draw(+b.dataset.t>0?'fw':'bw')})};
let x0;el.ontouchstart=e=>x0=e.touches[0].clientX;el.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>60){const k=n();if(dx<0&&at+k<ps.length){at+=k;draw('fw')}else if(dx>0&&at){at-=k;draw('bw')}}};draw()})}
const chaptersBooks=list=>list.map(c=>h2(c.title.te,c.title.en).replace(/h2\(/,'')+book(c.pieces)).join('');
const tabs=(base,list,cur)=>`<div class="pills">${list.map((x,i)=>`<a class="pill" aria-pressed="${i===cur}" href="#/jyotisham/${base}/${i}">${B(x[0],x[1])}</a>`).join('')}</div>`;
/* Rahu in house h, Ketu opposite, the seven grahas between them */
function ksChart(h){const P2=(n,r)=>{const a=(180-(n-.5)*30)*Math.PI/180;return [r*Math.cos(a),-r*Math.sin(a)]};const chip=(x,y,k)=>`<circle cx="${x}" cy="${y}" r="10" fill="${PL[k].colour}"/><text class="te" x="${x}" y="${y+3}" text-anchor="middle" font-size="7" font-weight="700" fill="#150f3f">${PL[k].short_te}</text><text class="en" x="${x}" y="${y+3}" text-anchor="middle" font-size="6" font-weight="700" fill="#150f3f">${PL[k].short_en}</text>`;
const where=n=>(h-1+n)%12+1;const spots=[[1,58],[1,36],[2,58],[3,58],[4,58],[4,36],[5,58]];
return ring([h,where(6)],0,'#6b5a9a')+''}
function ksSvg(h){const P2=(n,r)=>{const a=(180-(n-.5)*30)*Math.PI/180;return [r*Math.cos(a),-r*Math.sin(a)]};const g=(n,r,k)=>{const [x,y]=P2(n,r);return `<circle cx="${x}" cy="${y}" r="10" fill="${PL[k].colour}"/><text class="te" x="${x}" y="${y+3}" text-anchor="middle" font-size="7" font-weight="700" fill="#150f3f">${PL[k].short_te}</text><text class="en" x="${x}" y="${y+3}" text-anchor="middle" font-size="6" font-weight="700" fill="#150f3f">${PL[k].short_en}</text>`};
const at=n=>(h-1+n)%12+1,ketu=at(6);const a=P2(h,100),b=P2(ketu,100);
return `<svg viewBox="-110 -110 220 220">${[...Array(12)].map((_,i)=>{const p=(180-i*30)*Math.PI/180,q=(180-(i+1)*30)*Math.PI/180,[x,y]=P2(i+1,91);return `<path d="M0 0L${100*Math.cos(p)} ${-100*Math.sin(p)}A100 100 0 0 0 ${100*Math.cos(q)} ${-100*Math.sin(q)}Z" fill="${i+1===h||i+1===ketu?'#6b5a9a':'#ffffff14'}" stroke="#f0a646"/><text x="${x}" y="${y+3}" text-anchor="middle" font-size="9" fill="#ffd873">${i+1}</text>`}).join('')}<path d="M${a[0]*.95} ${a[1]*.95}L${b[0]*.95} ${b[1]*.95}" stroke="#ff6b4a" stroke-width="3" stroke-dasharray="6 4"/>${g(h,62,7)}${g(ketu,62,8)}${[[1,68,0],[1,40,3],[2,66,1],[3,68,2],[4,66,4],[4,38,5],[5,66,6]].map(x=>g(at(x[0]),x[1],x[2])).join('')}<circle r="14" fill="#150f3f" stroke="#f0a646"/><text y="4" text-anchor="middle" font-size="10" fill="#fff">${h}</text></svg>`}
function yantraSvg(){const C='#ffffff';const poly=(n,r,rot=-90)=>[...Array(n)].map((_,i)=>{const a=(rot+i*360/n)*Math.PI/180;return r*Math.cos(a)+','+r*Math.sin(a)}).join(' ');
const star=(n,r1,r2)=>[...Array(n*2)].map((_,i)=>{const a=(-90+i*180/n)*Math.PI/180,r=i%2?r2:r1;return r*Math.cos(a)+','+r*Math.sin(a)}).join(' ');
const lotus=(n,r1,r2)=>[...Array(n)].map((_,i)=>`<ellipse cx="0" cy="${-(r1+r2)/2}" rx="${r1*Math.sin(Math.PI/n)*.85}" ry="${(r2-r1)/2}" transform="rotate(${i*360/n})"/>`).join('');
const L=[`<path d="M-105 -105H-18V-118H18V-105H105V-18H118V18H105V105H18V118H-18V105H-105V18H-118V-18H-105Z" fill="none" stroke-width="5"/>`,lotus(16,80,99),lotus(8,62,80),`<polygon points="${star(14,61,48)}"/>`,`<polygon points="${star(10,47,36)}"/>`,`<polygon points="${star(10,35,25)}"/>`,`<polygon points="${star(8,24,16)}"/>`,`<polygon points="${poly(3,13,90)}"/>`,`<circle r="3.5"/>`];
return `<svg viewBox="-125 -125 250 250" class="ys">${L.map((x,i)=>`<g data-av="${i}" fill="none" stroke="#f0a646" stroke-width="1.6">${x}</g>`).join('')}</svg>`}
const pages={
'':()=>({html:`<div class="vhead"><h1>${B('జ్యోతిషం','Jyotisham')}</h1><p>${B('రాశిని గానీ గ్రహాన్ని గానీ తాకండి.','Touch a sign or a planet.')}</p>${credit()}</div><div id="wheel"></div><div class="doors five">${DOORS.map(door).join('')}</div>`,init:()=>window.JWheel($('#wheel'),{rashis:R.map(r=>({...r,en:r.en.split(" ")[0]})),planets:PL})}),
basics:i=>{const G=D.basicGroups;if(i==null)return{html:back()+banner('m_jataka','జ్యోతిష మూలాలు','Basics of Vedic astrology','ఒక అధ్యాయం తెరవండి.','Open a chapter.')+`<div class="doors five">${G.map((g,k)=>`<a class="vdoor cover" href="#/jyotisham/basics/${k}"><span class="spine"><b>${k+1}</b></span>${B(g.te,g.en)}</a>`).join('')}</div>`+consult()};
const g=G[+i];return{html:back(`<a class="pill" href="#/jyotisham/basics">‹ ${B('అధ్యాయాలు','Chapters')}</a>`)+`<div class="vhead"><h1>${B(g.te,g.en)}</h1></div>`+(g.own?ourTag:srcTag)+g.chapters.map(c=>(g.chapters.length>1||g.own?h2(c.title.te,c.title.en):'')+book(c.pieces)).join('')+consult()}},
history:()=>({html:back()+banner('m_muhurtam','చరిత్ర, ఋషులు, గ్రంథాలు','History, sages and books')+h2('వేదాలలో జ్యోతిషం','Astrology in the Vedas')+his('vedas')+h2('18 మంది ఆద్య ఋషులు','The 18 pioneers')+his('rishis')+`<div class="chiprow">${D.rishis.map((r,i)=>`<div class="tile"><span class="tag t">${i+1}</span><b>${T(r)}</b></div>`).join('')}</div>`+h2('గొప్ప గ్రంథాలు','The great books')+his('books')}),
zodiac:()=>({html:back()+banner('g_navagraha','రాశిచక్రం','The zodiac','పన్నెండు రాశులు, పన్నెండు భావాలు, నాలుగు పురుషార్థాలు.','Twelve signs, twelve houses, four aims of life.')+`<div class="chiprow">${R.map((r,i)=>`<a class="tile" href="#/jyotisham/rashi/${i}"><span class="tag t">${i+1}</span><b>${B(r.te,r.en)}</b></a>`).join('')}</div>`+his('zodiac')+h2('ధర్మ, అర్థ, కామ, మోక్షం','Dharma, Artha, Kama, Moksha')+`<div class="night"><div id="ring"></div><div class="pills">${[['ధర్మం','Dharma',[1,5,9]],['అర్థం','Artha',[2,6,10]],['కామం','Kama',[3,7,11]],['మోక్షం','Moksha',[4,8,12]]].map((x,i)=>`<button class="pill" data-pu="${i}" data-hs="${x[2]}">${B(x[0],x[1])} · ${x[2].join(', ')}</button>`).join('')}</div></div><div class="panel" id="hp"></div>${ourTag}`+h2('అయనాంశ: బొంగరంలా','Ayanamsa: like a spinning top')+`<div class="night"><svg viewBox="0 0 200 210" style="max-width:260px" aria-hidden="true"><ellipse cx="100" cy="34" rx="44" ry="12" fill="none" stroke="#ffc21a" stroke-dasharray="4 5"/><g class="topw"><path d="M100 34V70" stroke="#f0a646" stroke-width="7"/><path d="M45 100Q100 55 155 100Q140 150 100 190Q60 150 45 100Z" fill="#c2542a" stroke="#ffd873" stroke-width="3"/><path d="M52 108Q100 130 148 108M66 140Q100 154 134 140" fill="none" stroke="#ffd873" stroke-width="4"/></g></svg></div>`+his('ayanamsa')+`<p class="formula">${B('సాయన = నిరయన + అయనాంశ','Sayana = Nirayana + Ayanamsa')}</p>`+consult(),
init:()=>{const show=h=>{$('#hp').innerHTML=`<h3>${T(D.houses[h-1].name)}</h3><p>${T(D.houses[h-1].about)}</p>`};const draw=(hs)=>{$('#ring').innerHTML=ring(hs,0,'#d41a7c');$$('#ring [data-h]').forEach(p=>{p.style.cursor='pointer';p.onclick=()=>show(+p.dataset.h)})};$$('[data-pu]').forEach(b=>b.onclick=()=>{const hs=b.dataset.hs.split(',').map(Number);draw(hs);show(hs[0]);$$('[data-pu]').forEach(x=>x.setAttribute('aria-pressed',x===b))});$('[data-pu]').click()}}),
rashi:i=>{i=+i||0;const r=R[i];const st=N.map((s,k)=>({s,k,p:[0,1,2,3].filter(p=>Math.floor((k*4+p)/9)===i)})).filter(x=>x.p.length);
return{html:back(`<a class="pill" href="#/jyotisham/zodiac">‹ ${B('రాశిచక్రం','Zodiac')}</a>`)+`<div class="vhead"><h1>${B(r.te,r.en)}</h1></div><div class="chips"><span class="ch"><small>${B('అధిపతి','Lord')}</small><a href="#/jyotisham/planet/${r.lord}">${B(PL[r.lord].te,PL[r.lord].en)}</a></span><span class="ch"><small>${B('తత్వం','Element')}</small>${B(r.element_te,r.element_en)}</span><span class="ch"><small>${B('భాగం','Span')}</small>${i*30}° – ${i*30+30}°</span>${D.attrs[i].map(x=>`<span class="ch"><small>${B(x[0],x[1])}</small>${B(x[2],x[3])}</span>`).join('')}</div>`+ours([r.about])+h2('ఈ రాశిలోని నక్షత్ర పాదాలు','Star quarters in this sign')+`<div class="chiprow">${st.map(x=>`<a class="tile" href="#/jyotisham/stars/${x.k}"><b>${T(x.s.name)}</b><span>${B('పాదాలు','Padas')} ${x.p.map(p=>p+1).join(', ')}</span></a>`).join('')}</div><div class="links">${seva('rashi-special','రాశి ప్రత్యేక సేవ','Rashi special seva')}</div><div class="pills"><a class="pill" href="#/jyotisham/rashi/${(i+11)%12}">‹ ${B(R[(i+11)%12].te,R[(i+11)%12].en)}</a><a class="pill" href="#/jyotisham/rashi/${(i+1)%12}">${B(R[(i+1)%12].te,R[(i+1)%12].en)} ›</a></div>`+consult()}},
stars:i=>({html:back()+banner('g_chandra','27 నక్షత్రాలు','The 27 stars','27 × 4 = 108 = 12 × 9','27 × 4 = 108 = 12 × 9')+his('stars')+h2('108 పాదాలు, 12 రాశులు','108 quarters, 12 signs')+`<div class="dots">${R.map((r,k)=>`<div><span>${B(r.te,r.en.split(' ')[0])}</span>${[...Array(9)].map((_,j)=>{const n=Math.floor((k*9+j)/4);return `<i title="${esc(N[n].name.te)} ${(k*9+j)%4+1}" style="background:hsl(${n*47%360} 65% 48%)"></i>`}).join('')}</div>`).join('')}</div>`+h2('నక్షత్రాన్ని తాకండి','Touch a star')+ourTag+`<div class="panel" id="np"></div><div class="chiprow">${N.map((s,k)=>`<button class="tile" data-n="${k}"><span class="tag t">${k+1}</span><b>${T(s.name)}</b></button>`).join('')}</div><div class="links">${seva('nakshatra-special','నక్షత్ర ప్రత్యేక సేవ','Nakshatra special seva')}</div>`+h2('నక్షత్రాల పుస్తకం','The book of the stars')+srcTag+book(D.starbook)+consult(),
init:()=>{const show=k=>{const s=N[k],l=PL[D.nl[k%9]],ra=[...new Set([0,1,2,3].map(p=>Math.floor((k*4+p)/9)))];$('#np').innerHTML=`<h3>${k+1}. ${T(s.name)}</h3><div class="chips"><span class="ch"><small>${B('దేవత','Deity')}</small>${T(s.deity)}</span><span class="ch"><small>${B('చిహ్నం','Symbol')}</small>${T(s.symbol)}</span><span class="ch"><small>${B('దశాధిపతి','Dasha lord')}</small>${B(l.te,l.en)}</span><span class="ch"><small>${B('రాశి','Sign')}</small>${ra.map(x=>B(R[x].te,R[x].en)).join(', ')}</span></div><p>${T(s.about)}</p><p><b>${B('పాదాల నామాక్షరాలు','Name syllables of the padas')}</b></p><div class="chips">${D.syl[k].map((y,j)=>`<span class="ch"><small>${j+1}</small>${esc(y)}</span>`).join('')}</div>`;$$('[data-n]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.n===k))};$$('[data-n]').forEach(b=>b.onclick=()=>{show(+b.dataset.n);$('#np').scrollIntoView({behavior:'smooth',block:'center'})});show(+i||0)}}),
planets:()=>({html:back()+banner('g_surya','నవగ్రహాలు','The nine planets')+`<div class="chiprow">${PL.map(orb).join('')}</div>`+his('planets')+h2('దృష్టి: ఏ గ్రహం ఎక్కడికి చూస్తుంది','Aspects: where each planet looks')+`<div class="night"><div class="pills">${PL.slice(0,7).map((p,i)=>`<button class="pill" data-as="${i}">${B(p.short_te,p.short_en)}</button>`).join('')}</div><div id="asp"></div><p id="aspt"></p></div>`+his('aspects')+h2('గ్రహాలు, పరిహారాలు','Grahas and remedies')+his('grahas')+D.planetbooks.map(c=>h2(c.title.te,c.title.en)+srcTag+book(c.pieces)).join('')+consult(),
init:()=>{$$('[data-as]').forEach(b=>b.onclick=()=>{const p=PL[+b.dataset.as];$('#asp').innerHTML=ring(p.aspects,1);$('#aspt').innerHTML=B(`${p.te} ఉన్న స్థానం (1) నుంచి ${p.aspects.join(', ')} స్థానాలపై దృష్టి.`,`From its own place (1), ${p.en} aspects house ${p.aspects.join(', ')}.`);$$('[data-as]').forEach(x=>x.setAttribute('aria-pressed',x===b))});$('[data-as="4"]').click()}}),
planet:i=>{i=+i||0;const p=PL[i];const ch=(te,en,v)=>v&&v!=='–|–'?`<span class="ch"><small>${B(te,en)}</small>${P(v)}</span>`:'';
return{html:back(`<a class="pill" href="#/jyotisham/planets">‹ ${B('నవగ్రహాలు','Planets')}</a>`)+banner(p.art,p.te,p.en)+`<div class="chips">${ch('దేవత','Deity',p.deity)}${ch('వారం','Day',p.day)}${ch('ధాన్యం','Grain',p.grain)}${ch('రత్నం','Gem',p.gem)}${ch('స్వక్షేత్రం','Own sign',p.own)}${ch('ఉచ్ఛ','Exalted',p.exalted)}${ch('నీచ','Debilitated',p.debilitated)}${ch('వింశోత్తరి దశ','Vimshottari dasha',p.dasha+' ఏళ్ళు|'+p.dasha+' years')}</div>`+(i>6?`<p style="text-align:center">${B('రాహు కేతువుల క్షేత్ర, ఉచ్ఛ, దృష్టి విషయాలలో సంప్రదాయాలు వేరువేరుగా ఉన్నాయి.','Traditions differ on the signs, exaltation and aspects of Rahu and Ketu.')}</p>`:'')+ours([p.about,p.worship])+(D.friends[i]?`<div class="chips">${[['మిత్రులు','Friends'],['సములు','Neutral'],['శత్రువులు','Enemies']].map((x,k)=>`<span class="ch"><small>${B(...x)}</small>${D.friends[i][k].map(n=>B(PL[n].short_te,PL[n].short_en)).join(', ')||'–'}</span>`).join('')}</div>`:'')+h2('మరిన్ని విశేషాలు','More about this graha')+srcTag+book(D.planetfacts[i])+`${p.aspects.length?`<div class="night" style="max-width:420px;margin:24px auto">${ring(p.aspects,1)}<p>${B('దృష్టి స్థానాలు: ','Aspects: ')}${p.aspects.join(', ')}</p></div>`:''}<div class="links">${seva(p.seva,'ఈ గ్రహానికి సేవ','Seva for this planet')}${seva('navagraha-homam','నవగ్రహ శాంతి హోమం','Navagraha homam')}</div><div class="pills"><a class="pill" href="#/jyotisham/planet/${(i+8)%9}">‹ ${B(PL[(i+8)%9].te,PL[(i+8)%9].en)}</a><a class="pill" href="#/jyotisham/planet/${(i+1)%9}">${B(PL[(i+1)%9].te,PL[(i+1)%9].en)} ›</a></div>`+consult()}},
dosha:(k,sub)=>{const kuja=k==='kuja';const K=D.ks;
const head=banner(kuja?'g_mangala':'g_rahu',kuja?'కుజ దోషం':'కాలసర్ప దోషం',kuja?'Kuja Dosha':'Kala Sarpa Dosha','భయపడవలసిన పని లేదు.','No cause for fear.')+`<div class="pills"><a class="pill" href="#/jyotisham/dosha" aria-pressed="${!kuja}">${B('కాలసర్ప','Kala Sarpa')}</a><a class="pill" href="#/jyotisham/dosha/kuja" aria-pressed="${kuja}">${B('కుజ','Kuja')}</a></div>`;
const lead=kuja?`<div class="links">${seva('kuja-dosha','కుజ దోష శాంతి సేవ','Kuja dosha shanti seva')}</div>`:`<div class="links">${seva('kaal-sarp-rahu-ketu-dosha','కాలసర్ప రాహుకేతు శాంతి సేవ','Kala Sarpa shanti seva')}</div>`;
if(kuja){return{html:back()+head+`<p style="text-align:center">${B('మీ లగ్న రాశిని తాకండి: కుజ దోషంగా లెక్కించే స్థానాలు రంగులో కనిపిస్తాయి.','Touch your rising sign: the houses counted for Kuja Dosha light up.')}</p><div class="chart" id="kc"></div>`+ourTag+D.more.kuja.map(c=>h2(c.title.te,c.title.en)+book(c.pieces)).join('')+lead+consult(),
init:()=>{const POS=[11,0,1,2,10,null,null,3,9,null,null,4,8,7,6,5];const draw=l=>{$('#kc').innerHTML=POS.map((r,c)=>{if(r==null)return c===5?`<div class="kmid">${B('లగ్నం నుంచి<br>1, 2, 4, 7, 8, 12','From the lagna<br>1, 2, 4, 7, 8, 12')}</div>`:'';const h=(r-l+12)%12+1;return `<button data-r="${r}" class="${[1,2,4,7,8,12].includes(h)?'hit':''} ${r===l?'lag':''}">${B(R[r].te,R[r].en.split(' ')[0])}<small>${h}</small></button>`}).join('');$$('#kc button').forEach(b=>b.onclick=()=>draw(+b.dataset.r))};draw(0)}}}
const TB=[['ఏమిటి','What it is'],['గుర్తించడం','How it is recognised'],['12 రకాలు','The 12 kinds'],['శాంతి క్రమం','The shanti, step by step'],['సామగ్రి','Things needed'],['మంత్రాలు','Mantras and stotras'],['రోజులు, క్షేత్రాలు','Days and places']];const c=Math.min(+sub||0,6);
const src=`<p class="srcline">${B('ఆధారం: <b>కాలసర్ప శాంతి కల్పము</b>, జ్ఞాన సరస్వతి, నాడీకోవిద డా|| ఆమంచి బాల సుధాకర శాస్త్రి (శ్రీ మహర్షి పబ్లికేషన్స్, విజయవాడ). విషయాన్ని కొత్త మాటల్లో చెప్పాము.','Source: <b>Kala Sarpa Shanti Kalpamu</b> by Jnana Saraswati, Nadikovida Dr. Amanchi Bala Sudhakara Sastry (Sri Maharshi Publications, Vijayawada), retold in fresh words.')}</p>`;
const sec=(te,en,a)=>h2(te,en)+book(a);
const body=[
()=>sec('కాలసర్పం అంటే','What Kala Sarpa is',K.what)+sec('సంప్రదాయం చెప్పే నేపథ్యం','What tradition holds about its origin',K.causes),
()=>`<div class="night">${ksSvg(1)}<p>${B('ఉదాహరణ: ఏడు గ్రహాలూ రాహు–కేతు రేఖకు ఒకే వైపు.','An example: all seven grahas on one side of the Rahu–Ketu line.')}</p></div>`+book(K.recognise)+sec('ఇతర అమరికలు','Other arrangements',K.otherkinds),
()=>`<p style="text-align:center">${B('రాహువు ఉన్న భావాన్ని తాకండి.','Touch the house where Rahu stands.')}</p><div class="chiprow">${K.kinds.map((x,i)=>`<button class="tile" data-kk="${i}"><span class="tag t">${i+1}</span><b>${T(x.name)}</b></button>`).join('')}</div><div id="kind"></div>`,
()=>`<ol class="vsteps">${K.shanti.map((x,i)=>`<li><details ${i?'':'open'}><summary><span>${i+1}</span>${T(x.title)}</summary><p>${T(x.text)}</p></details></li>`).join('')}</ol><p class="note">${B('ఈ శాంతిని అర్చకుల ద్వారానే చేయించుకోవాలి.','The shanti is performed through the priests.')}</p>`,
()=>`<p style="text-align:center">${B('సిద్ధం చేసినవి తాకి గుర్తు పెట్టుకోండి.','Tick off what you have gathered.')}</p><div class="checks">${K.items.map(x=>`<label><input type="checkbox"><span>${T(x)}</span></label>`).join('')}</div>`,
()=>`<p style="text-align:center">${B('సంప్రదాయ శ్లోకాలు; రెండవ మూలంతో సరిచూసినవి మాత్రమే.','Traditional verses; only those checked against a second source are given.')}</p>`+D.mantras.map(m=>`<details class="more mantrad"><summary>${B(m.name_te,m.name_en)}</summary><p><small>${B(m.when_te,m.when_en)}</small></p><div class="mantra" lang="sa">${esc(m.text_te).replace(/\n/g,'<br>')}</div><p><small><a href="${esc(m.source)}" target="_blank" rel="noopener">${B('సరిచూసిన మూలం','Checked against')}</a></small></p></details>`).join(''),
()=>sec('రోజులు, తిథులు, నక్షత్రాలు','Days, tithis and stars',K.days)+sec('క్షేత్రాలు','Temples and places',K.places)+sec('నిత్యం చేయదగినవి','Simple observances',K.daily)][c]();
return{html:back()+head+src+ourTag+tabs('dosha/ks',TB,c)+body+lead+consult(),
init:()=>{if(c===2){const show=i=>{const x=K.kinds[i];$('#kind').innerHTML=`<h2 class="sec">${T(x.name)}</h2><div class="night">${ksSvg(i+1)}<p>${B(`రాహువు ${i+1}వ భావంలో, కేతువు ${(i+6)%12+1}వ భావంలో`,`Rahu in house ${i+1}, Ketu in house ${(i+6)%12+1}`)}</p></div><div class="read">${x.pieces.map(p=>`<p>${T(p)}</p>`).join('')}</div><div class="links">${seva('kaal-sarp-rahu-ketu-dosha','ఆలయ శాంతి సేవ','Temple shanti seva')}${seva('basic-astrology-consult','సంప్రదించండి','Consult')}</div>`;$$('[data-kk]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.kk===i))};$$('[data-kk]').forEach(b=>b.onclick=()=>{show(+b.dataset.kk);$('#kind').scrollIntoView({behavior:'smooth'})});show(0)}}}},
hora:()=>({html:back()+banner('m_deepam','హోర','Hora: the planetary hours')+h2('ఈ రోజు హోరలు','The horas of a day')+`<p style="text-align:center">${B('సూర్యోదయం ఉదయం 6 గంటలు అనుకుని చూపినవి; మీ ఊరి సూర్యోదయాన్ని బట్టి మారతాయి.','Shown for a 6 a.m. sunrise; adjust for the sunrise at your place.')}</p><div class="pills">${DAYS.map((x,i)=>`<button class="pill" data-d="${i}">${B(x[0],x[1])}</button>`).join('')}</div><div class="hours" id="hr"></div>`+h2('హోరా చక్రం (D-2)','The hora chart (D-2)')+ourTag+`<p style="text-align:center">${B('ప్రతి రాశి రెండు సగాలు: బేసి రాశిలో మొదటి 15° సూర్య హోర, తర్వాత చంద్ర హోర; సరి రాశిలో ఇది తారుమారు.','Each sign is halved: in an odd sign the first 15° is the Sun’s hora and the rest the Moon’s; in an even sign the reverse.')}</p><div class="chiprow">${R.map((r,i)=>`<div class="tile"><b>${B(r.te,r.en.split(' ')[0])}</b><span>0–15° ${B(PL[i%2].short_te,PL[i%2].short_en)}<br>15–30° ${B(PL[1-i%2].short_te,PL[1-i%2].short_en)}</span></div>`).join('')}</div>`+ourTag+D.more.hora.map(c=>h2(c.title.te,c.title.en)+book(c.pieces)).join('')+consult(),
init:()=>{const draw=day=>{const s=HORA.indexOf(day);$('#hr').innerHTML=[...Array(24)].map((_,h)=>{const p=PL[HORA[(s+h)%7]],t=(6+h)%24;return `<div style="--c:${p.colour}"><small>${String(t).padStart(2,'0')}:00</small>${B(p.short_te,p.short_en)}</div>`}).join('');$$('[data-d]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.d===day))};$$('[data-d]').forEach(b=>b.onclick=()=>draw(+b.dataset.d));draw(new Date().getDay())}}),
yantra:()=>({html:back()+`<div class="vhead"><h1>${B('శ్రీ యంత్రం','Shri Yantram')}</h1></div><img class="sri" src="vidya/jyotisham/img/sri-yantra.svg" alt="Sri Yantra"><p style="text-align:center;font-size:.9rem">${B('చిత్రం','Drawing')}: SharkD, <a href="https://commons.wikimedia.org/wiki/File:SriYantra_color.svg">Wikimedia Commons</a>, CC BY-SA 3.0</p>`+h2('తొమ్మిది ఆవరణలు: తాకి చూడండి','The nine enclosures: touch each')+`<div class="night">${yantraSvg()}<small>${B('ఆవరణల క్రమం చూపే రేఖాచిత్రం; పూజకు వాడే యంత్రం కాదు.','A diagram of the order of the enclosures, not a yantra for worship.')}</small></div><div class="pills">${D.more.avaranas.map((a,i)=>`<button class="pill" data-ab="${i}">${i+1}. ${T(a.name)}</button>`).join('')}</div><div class="panel" id="av"></div>`+ourTag+D.more.yantra.map(c=>h2(c.title.te,c.title.en)+book(c.pieces)).join('')+`<div class="links">${seva('matangi-yantra-gemstone','యంత్రం గురించి అడగండి','Ask about a yantra')}</div>`+consult(),
init:()=>{const show=i=>{$$('[data-av]').forEach(g=>{const on=+g.dataset.av===i;g.setAttribute('stroke',on?'#ff3d7f':'#f0a646');g.setAttribute('stroke-width',on?(i?3:6):(i?1.6:5));g.setAttribute('fill',on&&i===8?'#ff3d7f':'none')});const a=D.more.avaranas[i];$('#av').innerHTML=`<h3>${i+1}. ${T(a.name)}</h3><p>${T(a.about)}</p>`;$$('[data-ab]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.ab===i))};$$('[data-ab]').forEach(b=>b.onclick=()=>show(+b.dataset.ab));show(0)}}),
akshara:()=>({html:back()+banner('study','అక్షరాభ్యాసం','Aksharabhyasam')+h2('బియ్యంలో తొలి అక్షరం','The first letter, in rice')+`<div class="rice"><canvas id="rc" width="600" height="420" aria-label="trace the letter"></canvas><div class="pills">${['ఓం','అ','ఆ','శ్రీ'].map((x,i)=>`<button class="pill" data-le="${x}" aria-pressed="${!i}">${x}</button>`).join('')}<button class="pill" id="clr">${B('మళ్ళీ','Again')}</button></div><p style="text-align:center">${B('వేలితో అక్షరం మీద దిద్దండి.','Trace the letter with a finger.')}</p></div>`+ourTag+D.more.akshara.map(c=>h2(c.title.te,c.title.en)+book(c.pieces)).join('')+`<div class="links"></div>`+consult(),
init:()=>{const c=$('#rc'),x=c.getContext('2d');let ch='ఓం',down=false,last;const paint=()=>{x.fillStyle='#b9772e';x.fillRect(0,0,600,420);x.save();x.beginPath();x.ellipse(300,210,290,200,0,0,7);x.fillStyle='#f4ead2';x.fill();x.clip();let r=7;const rnd=()=>(r=r*16807%2147483647)/2147483647;for(let i=0;i<2600;i++){x.save();x.translate(rnd()*600,rnd()*420);x.rotate(rnd()*3.14);x.fillStyle=rnd()>.5?'#fffdf4':'#e4d5b0';x.fillRect(-7,-2,14,4);x.restore()}x.restore();x.font='700 230px Anek, sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='rgba(180,90,30,.28)';x.fillText(ch,300,220)};
const pt=e=>{const b=c.getBoundingClientRect();return [(e.clientX-b.left)*600/b.width,(e.clientY-b.top)*420/b.height]};
c.onpointerdown=e=>{down=true;last=pt(e);c.setPointerCapture(e.pointerId)};c.onpointerup=c.onpointercancel=()=>down=false;c.onpointermove=e=>{if(!down)return;const p=pt(e);x.strokeStyle='#a4531c';x.lineWidth=20;x.lineCap='round';x.beginPath();x.moveTo(...last);x.lineTo(...p);x.stroke();last=p};
$$('[data-le]').forEach(b=>b.onclick=()=>{ch=b.dataset.le;$$('[data-le]').forEach(o=>o.setAttribute('aria-pressed',o===b));paint()});$('#clr').onclick=paint;(document.fonts?document.fonts.load('700 230px Anek','ఓం'):Promise.resolve()).then(paint,paint)}}),

};
function go(){const [_,p='',a,b]=PATH().split('/');const f=pages[p]||pages[''];books=[];const r=f(a,b);main.innerHTML=`<div class="vw">${r.html}${contact()}</div>`;r.init&&r.init();openBooks();if(!(p==='dosha'&&b!=null))scrollTo(0,0)}
GO=go;go();
d.addEventListener('click',e=>{const l=e.target.closest('[data-setlang]');if(l)try{localStorage.setItem('rs-lang',l.dataset.setlang)}catch{}});
})();

return ()=>GO()};
