/* made by vidya_build.py from the family's own pages; knowledge only */
window.VIDYA=window.VIDYA||{};VIDYA["vastu"]=ROOT=>{let GO;const setLang=()=>{};const PATH=()=>'#'+location.hash.replace(/^#\/vastu/,'');const CREDIT=["వెన్నంపల్లి వెంకట సత్యనారాయణ శర్మ గారి గృహవాస్తు రచనల నుంచి. సంప్రదాయ సమాచారం మాత్రమే. చిత్రాలు కొన్ని AI తో గీసినవి.", "From the Gruha Vastu writings of Venkata Satyanarayana Sharma garu. Traditional knowledge, for information only. Some pictures are made with AI."];
const SPRITE="<svg xmlns=\"http://www.w3.org/2000/svg\" style=\"position:absolute;width:0;height:0;overflow:hidden\" aria-hidden=\"true\"><symbol id=\"home\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M20 42v-9a4 4 0 0 1 8 0v9z\"></path><path d=\"M6 42h36M10 42V27h28v15M13 27l3-7h16l3 7M18 20l2-6h8l2 6M24 14V8M21 8h6\"></path></symbol><symbol id=\"seva\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M24 5c6 7 7 10 4 14a5 5 0 0 1-8 0c-3-4-2-7 4-14z\"></path><path d=\"M8 27h32c-2 9-8 12-16 12S10 36 8 27zM18 43h12M24 39v4\"></path></symbol><symbol id=\"members\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M12 15c4 5 4 8 0 10-4-2-4-5 0-10zM24 6c5 6 5 10 0 13-5-3-5-7 0-13zM36 15c4 5 4 8 0 10-4-2-4-5 0-10z\"></path><path d=\"M5 29h14c-1 5-4 7-7 7s-6-2-7-7zM29 29h14c-1 5-4 7-7 7s-6-2-7-7zM16 23h16c-1 6-4 9-8 9s-7-3-8-9zM12 36v6M36 36v6M24 32v10M8 42h32\"></path></symbol><symbol id=\"vratham\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M18 17c-2-6-6-8-10-8 1 5 4 8 10 8zm12 0c2-6 6-8 10-8-1 5-4 8-10 8zM24 4c5 3 5 9 0 12-5-3-5-9 0-12z\"></path><path d=\"M17 17h14M19 17v4c-6 3-9 7-9 11 0 6 6 10 14 10s14-4 14-10c0-4-3-8-9-11v-4M12 30h24\"></path></symbol><symbol id=\"graha\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" cx=\"24\" cy=\"24\" r=\"7\"></circle><circle cx=\"24\" cy=\"24\" r=\"17\"></circle><g fill=\"var(--ic2,#e8a04a)\" stroke=\"none\"><circle cx=\"24\" cy=\"7\" r=\"3.4\"></circle><circle cx=\"41\" cy=\"24\" r=\"3.4\"></circle><circle cx=\"24\" cy=\"41\" r=\"3.4\"></circle><circle cx=\"7\" cy=\"24\" r=\"3.4\"></circle><circle cx=\"36\" cy=\"12\" r=\"2.6\"></circle><circle cx=\"36\" cy=\"36\" r=\"2.6\"></circle><circle cx=\"12\" cy=\"36\" r=\"2.6\"></circle><circle cx=\"12\" cy=\"12\" r=\"2.6\"></circle></g></symbol><symbol id=\"jyotisha\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M16 22h16l-8 17z\"></path><path d=\"M10 22l7-9h14l7 9-14 22zM10 22h28M17 13l-1 9 8 22 8-22-1-9M24 3v4M9 8l3 3M39 8l-3 3\"></path></symbol><symbol id=\"temple\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M24 3l11 4-11 4z\"></path><path d=\"M24 3v12M14 25c0-6 4-10 10-10s10 4 10 10M10 25h28M13 25v17M35 25v17M19 42V34a5 5 0 0 1 10 0v8M6 42h36\"></path></symbol><symbol id=\"darshan\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" cx=\"24\" cy=\"27\" r=\"6\"></circle><path d=\"M6 27c5-8 11-12 18-12s13 4 18 12c-5 8-11 12-18 12S11 35 6 27zM24 9V4M12 13 9 9M36 13l3-4\"></path><circle cx=\"24\" cy=\"27\" r=\"6\"></circle></symbol><symbol id=\"join\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M24 4c4 4 4 7 0 9-4-2-4-5 0-9z\"></path><path d=\"M23 18c-4 5-7 12-7 18l-6 8M25 18c4 5 7 12 7 18l6 8M24 18v20M16 36l8 5 8-5\"></path></symbol><symbol id=\"extra\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M24 12c7 7 7 15 0 22-7-7-7-15 0-22z\"></path><path d=\"M24 34c-9 1-16-4-18-13 8-1 14 3 18 13zm0 0c9 1 16-4 18-13-8-1-14 3-18 13zM10 41h28\"></path></symbol><symbol id=\"visit\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" cx=\"24\" cy=\"19\" r=\"6\"></circle><path d=\"M24 44S9 30 9 19a15 15 0 0 1 30 0c0 11-15 25-15 25z\"></path></symbol><symbol id=\"c-nitya\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" cx=\"24\" cy=\"40\" r=\"4\"></circle><path d=\"M11 35h26c-4-4-4-9-4-15a9 9 0 0 0-18 0c0 6 0 11-4 15zM24 11V5M19 5h10\"></path></symbol><symbol id=\"c-archana\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g fill=\"var(--ic2,#e8a04a)\" stroke=\"none\"><ellipse cx=\"24\" cy=\"12\" rx=\"6\" ry=\"9\"></ellipse><ellipse cx=\"24\" cy=\"36\" rx=\"6\" ry=\"9\"></ellipse><ellipse cx=\"12\" cy=\"24\" rx=\"9\" ry=\"6\"></ellipse><ellipse cx=\"36\" cy=\"24\" rx=\"9\" ry=\"6\"></ellipse></g><circle cx=\"24\" cy=\"24\" r=\"6\" fill=\"var(--ic3,#fff0d2)\"></circle><path d=\"M11 11l6 6M37 11l-6 6M11 37l6-6M37 37l-6-6\"></path></symbol><symbol id=\"c-abhishekam\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M18 34a6 8 0 0 1 12 0v8H18z\"></path><path d=\"M9 7h18l-2 5c5 3 5 10-1 13H12c-6-3-6-10-1-13zM30 12c5 2 4 8-1 13l-3 9M10 42h28\"></path></symbol><symbol id=\"c-homam\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M24 4c2 8 12 10 10 20-1 6-6 8-10 8s-10-3-10-9c0-5 4-7 5-11 2 3 2 5 4 6 2-4 2-9 1-14z\"></path><path d=\"M8 33h32l-3 5H11zM13 38l-2 5h26l-2-5\"></path></symbol><symbol id=\"c-vratham\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M6 8c6 2 8 6 7 11-6-1-8-5-7-11zm12 4c5 3 6 7 4 11-5-2-6-6-4-11zm12 0c2 5 1 9-4 11-2-4-1-8 4-11zm12-4c1 6-1 10-7 11-1-5 1-9 7-11z\"></path><path d=\"M4 7c12 6 28 6 40 0M17 27h14M19 27v3c-10 4-8 14 5 14s15-10 5-14v-3\"></path></symbol><symbol id=\"c-graha\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" cx=\"24\" cy=\"24\" r=\"10\"></circle><path d=\"M38 17c7-1 8 2 2 7-6 6-18 11-26 12-7 1-10-1-6-6M24 14a10 10 0 0 1 10 10 10 10 0 0 1-10 10 10 10 0 0 1-10-10 10 10 0 0 1 10-10\"></path><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M40 34l2 4 4 1-4 2-2 4-1-4-4-2 4-1z\"></path></symbol><symbol id=\"c-rashi\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M24 12l3 9 9 3-9 3-3 9-3-9-9-3 9-3z\"></path><circle cx=\"24\" cy=\"24\" r=\"19\"></circle><path d=\"M24 5v4M24 39v4M5 24h4M39 24h4M10 10l3 3M35 35l3 3M38 10l-3 3M13 35l-3 3\"></path></symbol><symbol id=\"c-festival\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M30 6a18 18 0 1 0 12 28 15 15 0 0 1-12-28z\"></path><circle cx=\"24\" cy=\"24\" r=\"18\"></circle><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M38 4l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\"></path></symbol><symbol id=\"c-deeksha\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" cx=\"24\" cy=\"38\" r=\"4\"></circle><g fill=\"var(--ic2,#e8a04a)\" stroke=\"none\"><circle cx=\"24\" cy=\"6\" r=\"3.4\"></circle><circle cx=\"34\" cy=\"9\" r=\"3.4\"></circle><circle cx=\"39\" cy=\"18\" r=\"3.4\"></circle><circle cx=\"36\" cy=\"29\" r=\"3.4\"></circle><circle cx=\"14\" cy=\"9\" r=\"3.4\"></circle><circle cx=\"9\" cy=\"18\" r=\"3.4\"></circle><circle cx=\"12\" cy=\"29\" r=\"3.4\"></circle></g><path d=\"M16 33l8 5 8-5M24 42v4M20 46l4-4 4 4\"></path></symbol><symbol id=\"c-items\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M24 14l10 17H14z\"></path><path d=\"M6 6h36v36H6zM24 14l10 17H14zM24 37 14 20h20z\"></path></symbol><symbol id=\"wa\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 42l3-10a18 18 0 1 1 7 7z\"></path><path fill=\"currentColor\" stroke=\"none\" d=\"M18 15c2-1 3 0 5 6l-2 3c2 4 5 6 8 8l3-3 6 3c0 4-3 6-7 5-9-2-16-10-16-17 0-2 1-4 3-5z\"></path></symbol><symbol id=\"phone\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M13 6l7 2 3 10-5 3c3 6 7 10 13 13l3-5 9 4 1 7c-1 3-4 5-8 4C19 41 8 29 6 14c0-4 3-7 7-8z\"></path></symbol><symbol id=\"search\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"21\" cy=\"21\" r=\"13\"></circle><path d=\"M31 31l11 11\"></path></symbol><symbol id=\"menu\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 13h34M7 24h34M7 35h34\"></path></symbol><symbol id=\"back\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M29 9 14 24l15 15\"></path></symbol><symbol id=\"next\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M19 9l15 15-15 15\"></path></symbol><symbol id=\"play\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"currentColor\" d=\"M16 9l22 15-22 15z\"></path></symbol><symbol id=\"name\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M8 36l18-18 8 8-18 18H8z\"></path><path d=\"M8 36l22-22 8 8-22 22H8zM30 14l4-4 8 8-4 4M26 44h16\"></path></symbol><symbol id=\"parcel\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M20 16h8v12h-8z\"></path><path d=\"M6 16l18-8 18 8v20l-18 8-18-8zM6 16l18 8 18-8M24 24v20\"></path></symbol><symbol id=\"v-earth\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M5 38l13-20 8 12 6-8 11 16z\"/><path d=\"M5 38l13-20 8 12 6-8 11 16zM5 43h38\"/><circle cx=\"34\" cy=\"11\" r=\"4\"/></symbol><symbol id=\"v-air\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 17h24a5 5 0 1 0-5-6M6 25h32a5 5 0 1 1-5 6M6 33h16a4 4 0 1 1-4 5\"/></symbol><symbol id=\"v-door\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M15 14h8v26h-8z\"/><path d=\"M11 42V18a13 13 0 0 1 26 0v24M6 42h36M24 7v35M20 27h0M28 27h0\"/></symbol><symbol id=\"v-pot\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M12 22h24v8a12 10 0 0 1-24 0z\"/><path d=\"M9 22h30M12 22v8a12 10 0 0 0 24 0v-8M19 16c-3-4 3-5 0-9M29 16c-3-4 3-5 0-9\"/></symbol><symbol id=\"v-bed\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M8 27h32v7H8z\"/><path d=\"M6 12v28M6 34h36v6M42 34v-7a5 5 0 0 0-5-5H22v12M10 27h9\"/><circle cx=\"14\" cy=\"21\" r=\"4\"/></symbol><symbol id=\"v-stairs\" viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path fill=\"var(--ic2,#e8a04a)\" stroke=\"none\" d=\"M6 42v-8h9v-8h9v-8h9v-8h9v32z\"/><path d=\"M6 42v-8h9v-8h9v-8h9v-8h9v32z\"/></symbol></svg>";ROOT.innerHTML=SPRITE+'<div class="vlang" role="group" aria-label="Language"><button data-l="te">తెలుగు</button><button data-l="en">English</button></div><main></main>';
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

(()=>{const d=ROOT,$=s=>d.querySelector(s),D=window.V,main=$('main');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const B=(te,en)=>`<span class="te">${te}</span><span class="en">${en}</span>`, P=s=>{const[a,b]=s.split('|');return B(a,b)};
const E=D.e, by=(...s)=>E.filter(x=>s.includes(x.s));
const DIRS=[['N',/\bnorth(?![- ]?(east|west))/i],['NE',/north[- ]?east|eeshan|ishan|eshan/i],['E',/(?<!north[- ]?)(?<!south[- ]?)\beast/i],['SE',/south[- ]?east|agneya/i],['S',/\bsouth(?![- ]?(east|west))/i],['SW',/south[- ]?west|nairuth/i],['W',/(?<!north[- ]?)(?<!south[- ]?)\bwest/i],['NW',/north[- ]?west|vayavya/i]];
const gi=k=>`<svg class="gi" viewBox="0 0 48 48" aria-hidden="true"><use href="#${k}"/></svg>`;
const ORDER=['N','NE','E','SE','S','SW','W','NW'];
function compass(on,cls){return `<svg viewBox="-27 -27 54 54" aria-hidden="true"><circle r="26" fill="#fff6d9" stroke="#f0a646"/>${ORDER.map((k,i)=>{const a=(i*45-112.5)*Math.PI/180,b=a+Math.PI/4;return `<path d="M0 0L${24*Math.cos(a)} ${24*Math.sin(a)}A24 24 0 0 1 ${24*Math.cos(b)} ${24*Math.sin(b)}Z" fill="${on.includes(k)?cls:'#f3e3bd'}" stroke="#fff"/>`}).join('')}<text y="-13" text-anchor="middle" font-size="10" font-weight="700" fill="#2a150c">N</text></svg>`}
const NEG=/unfavourable|should not|shouldn't|avoid|\bnot\b|\bnever\b|don't|no doors|inauspicious/i;
function card(x){const on=DIRS.filter(r=>r[1].test(x.en)).map(r=>r[0]);const no=x.k==='rule'&&NEG.test(x.en);const cl=x.k==='text'?'tx':no?'no':'';
const icon=on.length?compass(on,x.k==='text'?'#9c4418':no?'#d2641b':'#168a52'):`<span class="mark" aria-hidden="true">${x.k==='text'?'❖':no?'✕':'✓'}</span>`;
return `<article class="rc ${cl}">${icon}<p>${B(esc(x.te),esc(x.en))}</p></article>`}
const cards=a=>`<div class="cards">${a.map(card).join('')}</div>`;
function split(a){const r=a.filter(x=>x.k==='rule'),t=a.filter(x=>x.k==='text'),y=r.filter(x=>!NEG.test(x.en)),n=r.filter(x=>NEG.test(x.en));
const T=[[y,'✓',B('ఇలా మంచిది','Do')],[n,'✕',B('ఇవి వద్దు','Avoid')],[t,'❖',B('వివరణ','Explanation')]].filter(x=>x[0].length);
return `<div class="tabs"><div class="pills" role="tablist">${T.map((x,i)=>`<button class="pill" role="tab" data-tab="${i}" aria-pressed="${!i}">${x[1]} ${x[2]} <small>${x[0].length}</small></button>`).join('')}</div>${T.map((x,i)=>`<div data-pane="${i}"${i?' hidden':''}>${cards(x[0])}</div>`).join('')}</div>`}
const more=(h,body,open)=>`<details class="more"${open?' open':''}><summary>${h}</summary>${body}</details>`;
const img=k=>`vidya/vastu/img/${D.pics[k]||D.pics.what}`;
const door=([href,k,te,en])=>`<a class="vdoor" href="${href}"><span class="pic"><img src="${img(k)}" alt="" loading="lazy"></span>${B(te,en)}</a>`;
const back=(extra='')=>`<nav class="crumb"><a class="pill" href="#/vastu/">‹ ${B('గృహ వాస్తు','Gruha Vastu')}</a>${extra}</nav>`;
const banner=(k,te,en,lte,len)=>`<div class="banner"><img src="${img(k)}" alt="${en} (AI)"><div><h1>${B(te,en)}</h1><p>${B(lte||'',len||'')}</p></div></div>`;
const note=``;
const contact=()=>`<p class="vcredit">${B(CREDIT[0],CREDIT[1])}</p>`;

const DOORS=[['#/vastu/what','what','వాస్తు అంటే ఏమిటి','What is Vastu'],['#/vastu/rooms','living','గదులు','The rooms'],['#/vastu/plot','plot','స్థలం, దాని ఆకారం','Plot and its shape'],['#/vastu/street','street','వీధి పోటు','Veedhi potu'],['#/vastu/measure','measure','కొలతలు, పాతకాలు','Measures and formulas'],['#/vastu/rules','rules','నియమాలు, చిట్కాలు','Rules and tips'],['#/vastu/test','test','మీ ఇంటి పరీక్ష','Test your house'],['#/vastu/yantra','yantra','మత్స్య యంత్రం','Matsya yantra']];
const ROOMS={kitchen:['వంటగది','Kitchen','kitchen',['kitchen'],['SE','NW'],['NE','SW']],bedroom:['పడకగది','Bedroom','bedroom',['bedroom'],['SW','S','W'],['NE','SE']],pooja:['పూజ గది','Puja room','pooja',['pooja'],['NE','E'],['SW']],bath:['స్నానాల గది','Bath and toilet','bath',['bath'],['SE','NW','S'],['NE','SW']],stairs:['మెట్లు, లిఫ్ట్','Stairs and lift','stairs',['stairs'],['S','W','SW','SE','NW'],['NE']],living:['హాలు','Living room','living',['living'],['NE','N','E'],['SW']],dining:['భోజన గది','Dining room','dining',['dining'],['W','SE','NW'],['SW']],children:['పిల్లల గది, చదువు','Children and study','study',['children'],['NW','W','NE'],['SW']],guest:['అతిథి గది','Guest room','build',['guest'],['NW'],['SW','NE']],doors:['ద్వారాలు, కిటికీలు','Doors and windows','doors',['doors','windows'],['NE','N','E'],['SW']]};
const compassBig=(y,n)=>`<div class="pills" style="align-items:center"><figure style="text-align:center;width:150px">${compass(y,'#168a52').replace('<svg ','<svg style="width:130px;height:130px;margin:auto;display:block" ')}<figcaption><b>${B('అనుకూలం','Favoured')}</b><br>${y.map(k=>B(D.z[k].te.split(' ')[0],D.z[k].en.split(' ')[0])).join(', ')}</figcaption></figure><figure style="text-align:center;width:150px">${compass(n,'#d2641b').replace('<svg ','<svg style="width:130px;height:130px;margin:auto;display:block" ')}<figcaption><b>${B('వద్దు','Avoid')}</b><br>${n.map(k=>B(D.z[k].te.split(' ')[0],D.z[k].en.split(' ')[0])).join(', ')}</figcaption></figure></div>`;

const pages={
'':()=>({html:`<div class="vhead"><h1>${B('గృహ వాస్తు','Gruha Vastu')}</h1><p>${B('ఏ దిక్కులో ఏముండాలి? దిక్కును గానీ గదిని గానీ తాకండి.','What belongs where? Touch a direction or a room.')}</p></div><div id="plan"></div><div class="doors five">${DOORS.map(door).join('')}</div>${note}`,init:()=>window.VPlan($('#plan'),D.z)}),
rooms:()=>({html:back()+`<div class="vhead"><h1>${B('గదులు','The rooms')}</h1></div><div class="doors five">${Object.entries(ROOMS).map(([k,r])=>door(['#/vastu/room/'+k,r[2],r[0],r[1]])).join('')}</div>`+note}),
room:k=>{const r=ROOMS[k]||ROOMS.kitchen;return{html:back(`<a class="pill" href="#/vastu/rooms">‹ ${B('గదులు','Rooms')}</a>`)+banner(r[2],r[0],r[1])+compassBig(r[4],r[5])+split(by(...r[3]))+note}},
what:()=>{const w=by('what'),els=[['v-earth','భూమి','Earth',/^\(1\)/],['c-abhishekam','నీరు','Water',/^\(2\)/],['v-air','గాలి','Air',/^\(3\)/],['c-homam','అగ్ని','Fire',/^\(4\)/],['c-rashi','ఆకాశం','Space',/^\(5\)/]];
let cur=-1;const groups=els.map(()=>[]),intro=[];w.forEach(x=>{const i=els.findIndex(e=>e[3].test(x.en));if(i>=0)cur=i;if(cur>=0&&(i>=0||x.src===w.find(y=>els[cur][3].test(y.en)).src))groups[cur].push(x);else intro.push(x)});
const story=by('purusha');
return{html:back()+banner('what','వాస్తు అంటే ఏమిటి','What is Vastu','ప్రకృతిలోని ఐదు భూతాలతో ఇంటిని కలిపే శాస్త్రం.','The science that joins a house with the five elements of nature.')+`<h2 class="sec">${B('పంచభూతాలు','The five elements')}</h2><div class="chiprow five">${els.map((e,i)=>`<button class="tile" data-el="${i}" aria-pressed="${i===0}">${gi(e[0])}<b>${B(e[1],e[2])}</b></button>`).join('')}</div><div id="elt"></div>
<h2 class="sec">${B('వాస్తు పురుషుని కథ','The story of the Vastu Purusha')}</h2><div class="q" id="story"></div>`+more(B('వాస్తు: పరిచయం','About Vastu'),cards(intro))+more(B('ఎనిమిది దిక్కులు','The eight directions'),cards(by('directions'))),
init:()=>{const show=i=>{$('#elt').innerHTML=cards(groups[i]);d.querySelectorAll('[data-el]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.el===i))};show(0);d.querySelectorAll('[data-el]').forEach(b=>b.onclick=()=>show(+b.dataset.el));
let p=0;const pg=()=>{const x=story[p];$('#story').innerHTML=`<p style="font-size:var(--t-m);max-width:40em;margin:auto">${B(esc(x.te),esc(x.en))}</p><div class="pills"><button class="pill" data-s="-1">‹</button><span class="pill">${p+1} / ${story.length}</span><button class="pill" data-s="1">›</button></div>`;$('#story').querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{p=(p+ +b.dataset.s+story.length)%story.length;pg()})};pg()}}},
plot:()=>{const S=D.shapes,V={good:['శుభం','Good'],cond:['షరతులతో','With conditions'],bad:['ప్రతికూలం','Unfavourable']};
const svg=(s,v)=>`<svg class="${v}" viewBox="0 0 100 100" role="img" aria-label="${s[3]}">${S.svg[s[0]].replace(/class="mark"/g,'class="mk"')}</svg>`;
return{html:back()+banner('plot','స్థలం, దాని ఆకారం','Plot and its shape','కొనే ముందు ఆకారం, మూలలు, పల్లం చూడండి.','Before buying, look at the shape, the corners and the slope.')+`<h2 class="sec">${B('ఆకారాలు','Shapes')}</h2><div id="shape"></div><div class="pills">${Object.entries(V).map(([k,v])=>`<button class="pill" data-v="${k}">${B(...v)}</button>`).join('')}</div><div class="chiprow" id="shapes"></div>
<h2 class="sec">${B('పెరిగిన, తగ్గిన మూలలు','Extended and cut corners')}</h2><div id="ext"></div><div class="chiprow">${D.ext.map((e,i)=>`<button class="tile ${e[3]}" data-x="${i}">${extSvg(e)}<b>${B(e[0]==='NE'?'ఈశాన్యం':e[0]==='NW'?'వాయవ్యం':e[0]==='SE'?'ఆగ్నేయం':'నైరుతి',e[0])} ${e[2]==='out'?B('పెరిగినది','out')+' '+e[1]:B('తగ్గినది','cut')}</b></button>`).join('')}</div>
<h2 class="sec">${B('స్థలం కొనుగోలు: నియమాలు','Buying land: the rules')}</h2>`+more(B('స్థలం ఎంపిక','Choosing the land')+` (${by('plot').length})`,split(by('plot')))+more(B('పల్లం, నేల, తవ్వకం','Slope, soil and digging')+` (${by('soil').length})`,split(by('soil')))+note,
init:()=>{const show=id=>{const s=S.list.find(x=>x[0]===id),v=s[1];$('#shape').innerHTML=`<div class="show">${svg(s,v)}<div><h3>${B(s[3],s[2])}</h3><span class="verdict ${v}">${B(...V[v])}</span><p>${B(s[5],s[4])}</p></div></div>`;d.querySelectorAll('[data-sh]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sh===id))};
const list=v=>{d.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));$('#shapes').innerHTML=S.list.filter(s=>s[1]===v).map(s=>`<button class="tile" data-sh="${s[0]}">${svg(s,v)}<b>${B(s[3],s[2])}</b></button>`).join('');d.querySelectorAll('[data-sh]').forEach(b=>b.onclick=()=>show(b.dataset.sh));show(S.list.find(s=>s[1]===v)[0])};
d.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>list(b.dataset.v));list('good');
const sx=i=>{const e=D.ext[i];$('#ext').innerHTML=`<div class="show">${extSvg(e)}<div><span class="verdict ${e[3]}">${B(...V[e[3]])}</span><p class="big">${B(e[5],e[4])}</p></div></div>`;d.querySelectorAll('[data-x]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.x===i))};sx(0);d.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>sx(+b.dataset.x))}}},
street:()=>{const s=by('street');const road=k=>{const has=c=>k.includes(c);return `<svg viewBox="0 0 80 80"><rect x="22" y="22" width="36" height="36" fill="#f0c78a" stroke="#5a2a10" stroke-width="2"/>${[['N','<rect x="6" y="6" width="68" height="12"/>'],['S','<rect x="6" y="62" width="68" height="12"/>'],['E','<rect x="62" y="6" width="12" height="68"/>'],['W','<rect x="6" y="6" width="12" height="68"/>']].filter(a=>has(a[0])).map(a=>`<g fill="#6b6370">${a[1]}</g>`).join('')}<text x="40" y="44" text-anchor="middle" font-size="11" font-weight="700">N↑</text></svg>`};
const RK={NE:'NE',NW:'NW',SE:'SE',SW:'SW',SN:'SN',NEW:'NEW',ENS:'NES',SWE:'SWE',WNS:'WNS',NEWS:'NEWS'};
return{html:back()+banner('street','వీధి పోటు','Veedhi potu (street focus)','ఒక వీధి సూటిగా వచ్చి స్థలానికి తగలడమే వీధి పోటు. రోడ్డును తిప్పి చూడండి.','A street that runs straight into a plot. Move the road and see.')+`<div id="st" style="margin-top:24px"></div><h2 class="sec">${B('స్థలానికి ఆనుకుని రోడ్లు','Roads alongside the plot')}</h2><div class="chiprow">${D.roads.map(r=>`<div class="tile">${road(RK[r[0]])}<b>${B(...r[1].split("|").reverse())}</b><span>${B(...r[2].split("|").reverse())}</span></div>`).join('')}</div>`+more(B('రచయిత పూర్తి వివరణ, వీధి వారీగా','The author’s full explanation, street by street'),cards(s))+note,init:()=>window.VStreet($('#st'))}},
measure:()=>({html:back()+banner('measure','కొలతలు, పాతకాలు','Measures and formulas','ఆయాది షడ్వర్గు: ఇంటి పొడవు, వెడల్పు, ఎత్తుతో ఆరు లెక్కలు. ఇక్కడ హస్తం = 18 అంగుళాలు.','Ayadi Shadvarga: six sums from the length, breadth and height. Here one hasta is 18 inches.')+`<h2 class="sec">${B('లెక్క వేయండి','Calculate')}</h2><form class="calc"><label>${B('పొడవు (అడుగులు)','Length (feet)')}<input id="cl" type="number" step="0.25" min="1" value="49" inputmode="decimal"></label><label>${B('వెడల్పు (అడుగులు)','Breadth (feet)')}<input id="cb" type="number" step="0.25" min="1" value="32.5" inputmode="decimal"></label><label>${B('ఎత్తు (అడుగులు)','Height (feet)')}<input id="ch" type="number" step="0.25" min="1" value="30" inputmode="decimal"></label><label>${B('మీ నక్షత్రం','Your birth star')}<select id="cs"><option value="">-</option></select></label></form><div class="results" id="cr"></div>
<div class="note">${B('<b>పిశాచ స్థానం (నివాసేతర భాగం):</b> స్థలం ప్రతి కొలతను 9 భాగాలు చేసి, రెండు వైపులా ఒక్కో భాగం వదలాలి. ఉదాహరణ: 63 అడుగులు → 49, 45 → 35.','<b>Paisacha zone (not for building):</b> divide each side of the site into nine parts and leave one part on each side. Example: 63 feet gives 49, 45 gives 35.')}<div class="pills"><label>${B('స్థలం కొలత (అడుగులు)','Site side (feet)')} <input id="pz" type="number" value="63" style="width:7em;min-height:46px"></label><output class="pill" id="pzo"></output></div></div>`
+more(B('పూర్తి పట్టిక (29 నుంచి 51 అడుగులు)','The full table (29 to 51 feet)'),`<div class="scroll"><table class="t"><tr>${['Feet','Hasta','Paisacha ft','Free ft','Aya','Rksha','Vyaya','Yoni','Vara','Tithi'].map(h=>`<th>${h}</th>`).join('')}</tr>${D.ayadi.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</table></div><p>${B('పట్టికలో 0 అంటే శేషం సున్నా.','In the table 0 means no remainder.')}</p>`)
+more(B('కోణ దిక్కుల స్థలాలకు యోని','Yoni for sites facing a corner'),`<div class="scroll"><table class="t"><tr><th>${B('స్థలం దిక్కు','Facing')}</th><th>${B('లెక్కించే దిక్కు','Counts as')}</th><th>${B('యోని','Yoni')}</th><th>${B('సంఖ్య','Number')}</th></tr>${[['ఈశాన్యం|Northeast','తూర్పు|East','ధ్వజ|Dhwaja',1],['ఆగ్నేయం|Southeast','దక్షిణం|South','సింహ|Simha',3],['నైరుతి|Southwest','పడమర|West','వృషభ|Vrshabha',5],['వాయవ్యం|Northwest','ఉత్తరం|North','గజ|Gaja',7]].map(r=>`<tr><td>${P(r[0])}</td><td>${P(r[1])}</td><td>${P(r[2])}</td><td>${r[3]}</td></tr>`).join('')}</table></div>`)
+more(B('తారా బలం: మీ నక్షత్రం నుంచి లెక్క','Counting from your star'),`<div class="chiprow">${D.tara.map((t,i)=>`<div class="tile"><b>${i+1}. ${B(t[1],t[0])}</b><span class="verdict ${t[2]}">${t[2]==='good'?B('అనుకూలం','Good'):B('అనుకూలం కాదు','Unfavourable')}</span></div>`).join('')}</div>`)
+more(B('రచయిత వివరణ','The author’s explanation'),cards(by('measure')))+note,
init:()=>{const sel=$('#cs');D.stars.forEach((s,i)=>sel.add(new Option(s.replace('|',' · '),i+1)));
const rem=(ft,k,m)=>{const r=Math.floor(ft/1.5*k+.5+1e-9)%m;return r||m};
const run=()=>{const l=+$('#cl').value,b=+$('#cb').value,h=+$('#ch').value;if(!(l>0&&b>0&&h>0)){$('#cr').innerHTML='';return}
const aya=rem(l,8,12),vy=rem(b,9,10),rk=rem(l,8,27),yo=rem(b,3,8),va=rem(h,9,7),ti=rem(h,9,30);const star=+sel.value;
const box=(n,v,c,note)=>`<div class="res ${c}">${n}<b>${v}</b><span>${note}</span></div>`;
const yn={1:'ధ్వజ, తూర్పు|Dhwaja, East',3:'సింహ, దక్షిణం|Simha, South',5:'వృషభ, పడమర|Vrshabha, West',7:'గజ, ఉత్తరం|Gaja, North'};
let tara=B('నక్షత్రం ఎంచుకుంటే తారా బలం చూపుతాం','Choose your star to see compatibility'),tc='';if(star){const c=((rk-star+27)%27)%9;tara=B(D.tara[c][1],D.tara[c][0]);tc=D.tara[c][2]}
$('#cr').innerHTML=box(B('ఆయ (ఆదాయం)','Aya (income)'),aya,aya>vy?'good':'bad',aya>vy?B('వ్యయం కంటే ఎక్కువ: శుభం','More than vyaya: good'):B('వ్యయం కంటే ఎక్కువ ఉండాలి','Should be more than vyaya'))
+box(B('వ్యయ (ఖర్చు)','Vyaya (expense)'),vy,aya>vy?'good':'bad',B('ఆయ కంటే తక్కువ ఉండాలి','Should be less than aya'))
+box(B('యోని','Yoni'),yo,yn[yo]?'good':'bad',yn[yo]?P(yn[yo]):B('బేసి సంఖ్య రావాలి (1, 3, 5, 7)','Should be odd (1, 3, 5, 7)'))
+box(B('ఋక్ష (నక్షత్రం)','Rksha (star)'),rk,tc,P(D.stars[rk-1])+'<br>'+tara)
+box(B('వారం','Vara'),va,'',B(['ఆది','సోమ','మంగళ','బుధ','గురు','శుక్ర','శని'][va-1]+'వారం',['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][va-1]))
+box(B('తిథి','Tithi'),ti,'',ti===30?B('అమావాస్య','Amavasya'):ti===15?B('పౌర్ణమి','Pournami'):B((ti<15?'శుక్ల':'కృష్ణ')+' పక్షం '+(ti<15?ti:ti-15),(ti<15?'Bright':'Dark')+' half, day '+(ti<15?ti:ti-15)))};
const pz=()=>{$('#pzo').innerHTML=B('కట్టే భాగం ','Buildable ')+(+$('#pz').value*7/9).toFixed(2)+B(' అడుగులు',' feet')};
['cl','cb','ch','cs'].forEach(i=>$('#'+i).oninput=run);$('#pz').oninput=pz;$('.calc').onsubmit=e=>e.preventDefault();run();pz()}}),
rules:(g,sub)=>{if(g==null){return{html:back()+banner('rules','నియమాలు, చిట్కాలు','Rules and tips','విషయం ఎంచుకోండి, లేదా వెతకండి.','Choose a subject, or search.')+`<div class="search2"><input type="search" id="qs" placeholder="వెతకండి / Search: kitchen, బావి, మెట్లు" aria-label="Search"></div><div id="hits"></div><div class="groups" style="margin-top:24px">${D.groups.map((x,i)=>`<a class="group" href="#/vastu/rules/${i}">${gi(x[0])}${B(x[1],x[2])}<small>${by(...x[3]).length}</small></a>`).join('')}</div>`+note,
init:()=>{$('#qs').oninput=e=>{const q=e.target.value.trim().toLowerCase();const h=q.length<2?[]:E.filter(x=>(x.en+' '+x.te).toLowerCase().includes(q));$('#hits').innerHTML=q.length<2?'':`<p style="text-align:center;margin:16px">${h.length} ${B('దొరికాయి','found')}${h.length>90?B(' (మొదటి 90; మరింత స్పష్టంగా వెతకండి)',' (first 90 shown; narrow the search)'):''}</p>`+cards(h.slice(0,90))}}}}
const x=D.groups[g]||D.groups[0],subs=x[3].filter(s=>by(s).length),cur=subs.includes(sub)?sub:subs[0];
return{html:back(`<a class="pill" href="#/vastu/rules">‹ ${B('అన్ని విషయాలు','All subjects')}</a>`)+`<div class="vhead">${gi(x[0])}<h1>${B(x[1],x[2])}</h1></div><div class="pills">${subs.map(s=>`<a class="pill" aria-pressed="${s===cur}" href="#/vastu/rules/${g}/${s}">${B(...D.sn[s])} <small>${by(s).length}</small></a>`).join('')}</div>`+split(by(cur))+note}},
test:()=>({html:back()+banner('test','మీ ఇంటి వాస్తు పరీక్ష','Test your house','పది ప్రశ్నలు, ఇంకొన్ని బయటి విషయాలు. మార్కులు అసలు వెబ్‌సైట్‌లో ఉన్నట్లే: మొత్తం 100.','Ten questions and a few outside points. Marks as on the original site: 100 in all.')+`<div id="tq"></div>`+more(B('రచయిత సూచనలు','The author’s guidance'),cards(by('test')))+note,
init:()=>{const T=D.test,X=D.extra,ans=[];let i=0;const box=$('#tq');
const lamps=()=>`<div class="lamps">${[...T,0].map((_,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</div>`;
const draw=()=>{if(i<T.length){const q=T[i];box.innerHTML=`<div class="q"><h2>${B(q[1],q[0])}</h2><div class="opts">${q[2].map((o,j)=>`<button class="tile" data-a="${o[2]}" aria-pressed="${ans[i]===o[2]}">${b(o[0])}<b>${B(o[1],o[0])}</b></button>`).join('')}<button class="tile" data-a="x"><span style="font-size:2rem">–</span><b>${B('ఇది లేదు / తెలియదు','Not there / not sure')}</b></button></div>${lamps()}${i?`<div class="pills"><button class="pill" data-prev>‹ ${B('వెనక్కి','Back')}</button></div>`:''}</div>`;
box.querySelectorAll('[data-a]').forEach(btn=>btn.onclick=()=>{ans[i]=btn.dataset.a==='x'?null:+btn.dataset.a;i++;draw()})}
else if(i===T.length){box.innerHTML=`<div class="q"><h2>${B('బయటి విషయాలు','Outside points')}</h2><p>${B('అవును అయితే మార్కులు కలుస్తాయి, కాదు అయితే తగ్గుతాయి.','Yes adds the marks, No takes them away.')}</p>${X.map((x,j)=>`<div class="rc plain tx"><p><b>${B(x[2],x[1])}</b> (${x[0]})</p><div class="pills" style="margin:0">${[['అవును','Yes',1],['కాదు','No',-1],['తెలియదు','Not sure',0]].map(o=>`<button class="pill" data-e="${j}" data-w="${o[2]}" aria-pressed="${o[2]===0}">${B(o[0],o[1])}</button>`).join('')}</div></div>`).join('')}<div class="btn-row" style="justify-content:center"><button class="btn" data-done>${B('ఫలితం చూపు','Show the result')}</button></div>${lamps()}<div class="pills"><button class="pill" data-prev>‹ ${B('వెనక్కి','Back')}</button></div></div>`;
const ex=X.map(()=>0);box.querySelectorAll('[data-e]').forEach(btn=>btn.onclick=()=>{ex[+btn.dataset.e]=+btn.dataset.w;box.querySelectorAll(`[data-e="${btn.dataset.e}"]`).forEach(o=>o.setAttribute('aria-pressed',o===btn))});box.querySelector('[data-done]').onclick=()=>result(ex)}
const p=box.querySelector('[data-prev]');if(p)p.onclick=()=>{i--;draw()}};
const b=name=>{const m={'North':'N','North-east':'NE','East':'E','South-east':'SE','South':'S','South-west':'SW','West':'W','North-west':'NW','South-west or centre':'SW'}[name];return m?compass([m],'#b90f68').replace('<svg ','<svg style="width:70px" '):''};
const result=ex=>{const got=ans.filter(v=>v!=null),n=got.length,rooms=got.reduce((a,v)=>a+v,0),part=n?Math.round(rooms*80/(n*8)):0,extra=ex.reduce((a,w,j)=>a+w*X[j][0],0),s=Math.max(0,Math.min(100,part+extra));
const v=n<6?['పూర్తి ఫలితానికి కనీసం ఆరు ప్రశ్నలకు సమాధానం ఇవ్వండి.','Answer at least six of the ten questions for a result.']:s>75?['చాలా శుభమైన ఇల్లు అని ఈ పట్టిక చెబుతుంది.','By this chart, a very fortunate house.']:s>60?['ఈ పట్టిక ప్రకారం అనుకూలం: ఇక్కడ కొనసాగవచ్చు.','By this chart, favourable: you can continue here.']:s>=50?['ఈ పట్టిక ప్రకారం తక్కువ. సంప్రదాయం దీనిని అంతగా అనుకూలం కాదని భావిస్తుంది. ','Low on this chart; tradition does not consider it very favourable.']:['సంప్రదాయం దీనిని అనుకూలం కాదని భావిస్తుంది.','Tradition considers this unfavourable.'];
box.innerHTML=`<div class="q">${n<6?'':`<div class="score">${s}<small style="font-size:.35em"> / 100</small></div><div class="meter"><i style="left:${s}%"></i></div>`}<p class="big">${B(...v)}</p>${n>=6&&n<10?`<p>${B(`${n} గదులకే సమాధానం ఇచ్చారు; గదుల మార్కులు 80కి సమానంగా లెక్కించాం.`,`You answered ${n} rooms; their marks are scaled to 80.`)}</p>`:''}<p>${B('ఇది ఒక సూచన మాత్రమే.','This is only a guide.')}</p><div class="btn-row" style="justify-content:center"><button class="btn" data-again>${B('మళ్ళీ','Again')}</button></div></div>`;box.querySelector('[data-again]').onclick=()=>{ans.length=0;i=0;draw()}};
draw()}}),
yantra:()=>({html:back()+banner('pooja','మత్స్య యంత్రం','Matsya Yantra','మత్స్యావతార విష్ణువుకు సంబంధించిన యంత్రం. వాస్తు దోషాల ఉపశమనానికి సంప్రదాయంలో వాడతారు.','The yantra of Vishnu’s fish form, used by tradition to ease vastu faults.')+`<img class="yimg" src="vidya/vastu/img/matsya-yantra.jpg" alt="Matsya yantra, photo from the original website"><p class="mantra" lang="sa">ఓం తత్పురుషాయ విద్మహే<br>మహామీనాయ ధీమహి<br>తన్నో విష్ణుః ప్రచోదయాత్</p>`+split(by('yantra'))+note}),

};
function go(){const [_,p='',a,b]=PATH().split('/');const f=pages[p]||pages[''];const r=f(p==='rules'?(a==null?null:+a):a,b);main.innerHTML=`<div class="vw">${r.html}${contact()}</div>`;r.init&&r.init();if(!(p==='rules'&&b))scrollTo(0,0)}
function extSvg(e){const [c,side,kind,v]=e;const x=c[1]==='E'?1:-1,y=c[0]==='N'?-1:1;let pts;
if(kind==='out'){ // square 20..80, a strip added past one side at that corner
  pts=[[20,20],[80,20],[80,80],[20,80]];const add={N:`<path class="land" d="M${x>0?55:20} 20V6H${x>0?94:45}L${x>0?80:45} 20"/>`,S:`<path class="land" d="M${x>0?55:20} 80V94H${x>0?80:45}V80"/>`,E:`<path class="land" d="M80 ${y>0?55:20}H94V${y>0?80:45}H80"/>`,W:`<path class="land" d="M20 ${y>0?55:20}H6V${y>0?80:45}H20"/>`}[side];
  return `<svg class="${v}" viewBox="0 0 100 100"><path class="land" d="M20 20H80V80H20Z"/>${add}<text x="50" y="55" text-anchor="middle" font-size="14" font-weight="700">N↑</text></svg>`}
const P4={NE:'M15 15H55L85 45V85H15Z',NW:'M45 15H85V85H15V45Z',SE:'M15 15H85V55L55 85H15Z',SW:'M15 15H85V85H45L15 55Z'}[c];
return `<svg class="${v}" viewBox="0 0 100 100"><path class="land" d="${P4}"/><text x="50" y="55" text-anchor="middle" font-size="14" font-weight="700">N↑</text></svg>`}
GO=go;go();
d.addEventListener('click',e=>{const t=e.target.closest('[data-tab]');if(t){const w=t.closest('.tabs');w.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b===t));w.querySelectorAll('[data-pane]').forEach(x=>x.hidden=x.dataset.pane!==t.dataset.tab)}
const l=e.target.closest('[data-setlang]');if(l)try{localStorage.setItem('rs-lang',l.dataset.setlang)}catch{}});
})();

return ()=>GO()};
