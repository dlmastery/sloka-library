/* homam.js — Interactive Homa Kundam & Sacred Fire
 * Temple of Sri Rajashyamala (Matangi) & Sri Naga Amruta Lingeshwara
 * Plain JavaScript, zero dependencies, no network, no build step.
 */
(function () {
  "use strict";

  var STYLE_ID = "homa-scoped-styles";

  var PALETTE = {
    granite: "#0d1110",
    moss: "#56625a",
    pale: "#e6e9e1",
    crimson: "#c2142f",
    magenta: "#d81e7a",
    marigold: "#f3b61f",
    brass: "#c79a4b",
    leaf: "#2f6b3c"
  };

  var COPY = {
    te: {
      title: "హోమ అగ్ని",
      subtitle: "శ్రీ రాజశ్యామలా · శ్రీ నాగామృత లింగేశ్వర",
      offer: "ఆహుతి సమర్పించండి",
      beginAgain: "మళ్లీ ప్రారంభించండి",
      soundLabel: "శబ్దం",
      soundOnLabel: "శబ్దం ఆన్",
      soundEnableAria: "అగ్ని శబ్దాన్ని ఆన్ చేయండి",
      soundDisableAria: "అగ్ని శబ్దాన్ని ఆఫ్ చేయండి",
      countLabel: "ఆహుతులు",
      svaha: "స్వాహా",
      purnahuti: "పూర్ణాహుతి",
      completeNote: "108 ఆహుతులు పూర్తయ్యాయి. శాంతిః శాంతిః శాంతిః.",
      hint: "అగ్నిపై తాకినా లేదా బటన్ నొక్కినా నెయ్యి సమర్పించవచ్చు.",
      canvasAria: "హోమ గుండం మరియు అగ్ని. ఆహుతి సమర్పించడానికి తాకండి లేదా ఎంటర్ నొక్కండి.",
      announcedOffer: "ఆహుతి సమర్పించబడింది. {n} / 108. స్వాహా.",
      announcedComplete: "పూర్ణాహుతి. 108 ఆహుతులు పూర్తయ్యాయి."
    },
    en: {
      title: "Homam Fire",
      subtitle: "Sri Rajashyamala · Sri Naga Amruta Lingeshwara",
      offer: "Offer an ahuti",
      beginAgain: "Begin again",
      soundLabel: "Sound",
      soundOnLabel: "Sound on",
      soundEnableAria: "Turn fire sound on",
      soundDisableAria: "Turn fire sound off",
      countLabel: "Offerings",
      svaha: "Svāhā",
      purnahuti: "Pūrṇāhuti",
      completeNote: "108 offerings complete. Peace, peace, peace.",
      hint: "Tap the fire or press the button to offer ghee.",
      canvasAria: "Homa kundam and sacred fire. Tap or press Enter to offer an ahuti.",
      announcedOffer: "Ahuti offered. {n} of 108. Svaha.",
      announcedComplete: "Purnahuti. 108 offerings complete."
    }
  };

  var TOTAL_BEADS = 108;

  function injectStyles() {
    if (document.getElementById(STYLE_ID)) return;
    var css = [
      ".homa-root {",
      "  box-sizing: border-box;",
      "  width: 100%;",
      "  max-width: 1400px;",
      "  margin: 0 auto;",
      "  background: radial-gradient(ellipse at 50% 44%, #191d1a 0%, #0d1110 72%, #090c0b 100%);",
      "  color: " + PALETTE.pale + ";",
      "  border: 1px solid rgba(199, 154, 75, 0.28);",
      "  border-radius: 16px;",
      "  padding: 18px 16px 20px;",
      "  display: flex;",
      "  flex-direction: column;",
      "  gap: 14px;",
      "  overflow: hidden;",
      "  position: relative;",
      "  box-shadow: 0 22px 60px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(230, 233, 225, 0.08);",
      "}",
      ".homa-root *, .homa-root *::before, .homa-root *::after {",
      "  box-sizing: border-box;",
      "}",
      ".homa-header {",
      "  display: flex;",
      "  flex-wrap: wrap;",
      "  align-items: center;",
      "  justify-content: space-between;",
      "  gap: 10px 16px;",
      "  padding: 0 4px;",
      "}",
      ".homa-titles {",
      "  display: flex;",
      "  flex-direction: column;",
      "  gap: 2px;",
      "  min-width: 0;",
      "}",
      ".homa-title {",
      "  margin: 0;",
      "  font-size: clamp(20px, 2.6vw, 28px);",
      "  font-weight: 600;",
      "  line-height: 1.25;",
      "  letter-spacing: 0.01em;",
      "  color: " + PALETTE.pale + ";",
      "}",
      ".homa-subtitle {",
      "  margin: 0;",
      "  font-size: 15px;",
      "  line-height: 1.35;",
      "  color: rgba(230, 233, 225, 0.78);",
      "}",
      ".homa-counter {",
      "  display: inline-flex;",
      "  align-items: baseline;",
      "  gap: 8px;",
      "  padding: 6px 14px;",
      "  border-radius: 999px;",
      "  background: rgba(13, 17, 16, 0.85);",
      "  border: 1px solid rgba(199, 154, 75, 0.42);",
      "  font-size: 15px;",
      "  line-height: 1.2;",
      "  white-space: nowrap;",
      "  box-shadow: inset 0 1px 0 rgba(243, 182, 31, 0.14);",
      "}",
      ".homa-counter-label {",
      "  color: rgba(230, 233, 225, 0.8);",
      "}",
      ".homa-counter-value {",
      "  color: " + PALETTE.marigold + ";",
      "  font-weight: 700;",
      "  font-variant-numeric: tabular-nums;",
      "}",
      ".homa-stage {",
      "  position: relative;",
      "  width: 100%;",
      "  border-radius: 12px;",
      "  overflow: hidden;",
      "  background: radial-gradient(ellipse at 50% 60%, #1d1512 0%, #0d1110 72%);",
      "  border: 1px solid rgba(86, 98, 90, 0.35);",
      "  aspect-ratio: 16 / 10;",
      "  min-height: 310px;",
      "  max-height: 640px;",
      "}",
      "@media (max-width: 600px) {",
      "  .homa-root {",
      "    padding: 14px 10px 16px;",
      "    border-radius: 12px;",
      "  }",
      "  .homa-stage {",
      "    aspect-ratio: 4 / 4.25;",
      "    min-height: 320px;",
      "  }",
      "}",
      ".homa-canvas {",
      "  display: block;",
      "  width: 100%;",
      "  height: 100%;",
      "  cursor: pointer;",
      "  touch-action: pan-y;",
      "  outline: none;",
      "  -webkit-tap-highlight-color: transparent;",
      "}",
      ".homa-canvas:focus-visible {",
      "  box-shadow: inset 0 0 0 3px " + PALETTE.marigold + ";",
      "}",
      ".homa-complete {",
      "  position: absolute;",
      "  left: 50%;",
      "  top: 14px;",
      "  transform: translate(-50%, -8px);",
      "  width: calc(100% - 28px);",
      "  max-width: 460px;",
      "  padding: 12px 18px;",
      "  text-align: center;",
      "  border-radius: 12px;",
      "  background: rgba(13, 17, 16, 0.82);",
      "  border: 1px solid rgba(243, 182, 31, 0.65);",
      "  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.55), 0 0 28px rgba(243, 182, 31, 0.22);",
      "  opacity: 0;",
      "  pointer-events: none;",
      "  transition: opacity 700ms ease, transform 700ms ease;",
      "}",
      ".homa-complete.homa-is-visible {",
      "  opacity: 1;",
      "  transform: translate(-50%, 0);",
      "}",
      ".homa-complete-title {",
      "  margin: 0 0 4px;",
      "  font-size: clamp(20px, 3vw, 26px);",
      "  font-weight: 700;",
      "  color: " + PALETTE.marigold + ";",
      "  letter-spacing: 0.02em;",
      "}",
      ".homa-complete-note {",
      "  margin: 0;",
      "  font-size: 15px;",
      "  line-height: 1.4;",
      "  color: " + PALETTE.pale + ";",
      "}",
      ".homa-controls {",
      "  display: flex;",
      "  flex-wrap: wrap;",
      "  align-items: center;",
      "  justify-content: center;",
      "  gap: 10px 12px;",
      "}",
      ".homa-btn {",
      "  appearance: none;",
      "  -webkit-appearance: none;",
      "  border: 1px solid transparent;",
      "  border-radius: 999px;",
      "  min-height: 46px;",
      "  padding: 10px 22px;",
      "  font-size: 16px;",
      "  font-weight: 600;",
      "  line-height: 1.2;",
      "  cursor: pointer;",
      "  display: inline-flex;",
      "  align-items: center;",
      "  justify-content: center;",
      "  gap: 8px;",
      "  transition: transform 140ms ease, box-shadow 180ms ease, background-color 180ms ease, border-color 180ms ease;",
      "  user-select: none;",
      "  -webkit-user-select: none;",
      "  touch-action: manipulation;",
      "}",
      ".homa-btn:focus-visible {",
      "  outline: 3px solid " + PALETTE.marigold + ";",
      "  outline-offset: 3px;",
      "}",
      ".homa-btn:active {",
      "  transform: translateY(1px) scale(0.985);",
      "}",
      ".homa-btn-offer {",
      "  background: linear-gradient(135deg, #c2142f 0%, #9b0f26 55%, #7c1125 100%);",
      "  color: #fff7ea;",
      "  border-color: rgba(243, 182, 31, 0.72);",
      "  box-shadow: 0 6px 22px rgba(194, 20, 47, 0.42), inset 0 1px 0 rgba(255, 224, 150, 0.35);",
      "}",
      ".homa-btn-offer:hover {",
      "  background: linear-gradient(135deg, #d61c38 0%, #aa122b 55%, #8b142a 100%);",
      "  box-shadow: 0 8px 26px rgba(243, 182, 31, 0.34), inset 0 1px 0 rgba(255, 232, 175, 0.48);",
      "}",
      ".homa-btn-offer.homa-is-complete {",
      "  background: linear-gradient(135deg, #9d732f 0%, #c79a4b 50%, #8f6524 100%);",
      "  color: #0d1110;",
      "  border-color: " + PALETTE.marigold + ";",
      "  box-shadow: 0 6px 22px rgba(243, 182, 31, 0.32);",
      "}",
      ".homa-btn-sound {",
      "  background: rgba(86, 98, 90, 0.24);",
      "  color: " + PALETTE.pale + ";",
      "  border-color: rgba(199, 154, 75, 0.38);",
      "  padding: 10px 18px;",
      "}",
      ".homa-btn-sound:hover {",
      "  background: rgba(86, 98, 90, 0.4);",
      "  border-color: rgba(243, 182, 31, 0.62);",
      "}",
      ".homa-btn-sound[aria-pressed='true'] {",
      "  background: rgba(47, 107, 60, 0.42);",
      "  border-color: rgba(243, 182, 31, 0.65);",
      "  color: #f6f8f2;",
      "}",
      ".homa-icon {",
      "  width: 18px;",
      "  height: 18px;",
      "  flex: 0 0 18px;",
      "}",
      ".homa-hint {",
      "  margin: 0;",
      "  text-align: center;",
      "  font-size: 15px;",
      "  line-height: 1.4;",
      "  color: rgba(230, 233, 225, 0.72);",
      "}",
      ".homa-sr {",
      "  position: absolute;",
      "  width: 1px;",
      "  height: 1px;",
      "  padding: 0;",
      "  margin: -1px;",
      "  overflow: hidden;",
      "  clip: rect(0, 0, 0, 0);",
      "  white-space: nowrap;",
      "  border: 0;",
      "}",
      "@media (prefers-reduced-motion: reduce) {",
      "  .homa-complete, .homa-btn {",
      "    transition: none;",
      "  }",
      "}"
    ].join("\n");

    var styleEl = document.createElement("style");
    styleEl.id = STYLE_ID;
    styleEl.textContent = css;
    document.head.appendChild(styleEl);
  }

  /* Fast deterministic 2D value noise & fBM for organic fire turbulence */
  function hash2(ix, iy) {
    var n = ix * 374761393 + iy * 668265263;
    n = (n ^ (n >> 13)) * 1274126177;
    return ((n ^ (n >> 16)) >>> 0) / 4294967295;
  }

  function smoothNoise(x, y) {
    var ix = Math.floor(x);
    var iy = Math.floor(y);
    var fx = x - ix;
    var fy = y - iy;
    var ux = fx * fx * (3 - 2 * fx);
    var uy = fy * fy * (3 - 2 * fy);
    var a = hash2(ix, iy);
    var b = hash2(ix + 1, iy);
    var c = hash2(ix, iy + 1);
    var d = hash2(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }

  function fbm(x, y) {
    var v = 0;
    var amp = 0.54;
    var freq = 1;
    for (var i = 0; i < 3; i++) {
      v += amp * smoothNoise(x * freq, y * freq);
      freq *= 2.04;
      amp *= 0.48;
      x += 17.3;
      y += 9.1;
    }
    return v;
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  /* Simple seeded PRNG for consistent bricks, coals, darbha & beads */
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* Create SVG icons without innerHTML */
  function createSpeakerIcon(muted) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "homa-icon");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");

    var poly = document.createElementNS(ns, "polygon");
    poly.setAttribute("points", "11 5 6 9 2 9 2 15 6 15 11 19 11 5");
    svg.appendChild(poly);

    if (muted) {
      var l1 = document.createElementNS(ns, "line");
      l1.setAttribute("x1", "22");
      l1.setAttribute("y1", "9");
      l1.setAttribute("x2", "16");
      l1.setAttribute("y2", "15");
      var l2 = document.createElementNS(ns, "line");
      l2.setAttribute("x1", "16");
      l2.setAttribute("y1", "9");
      l2.setAttribute("x2", "22");
      l2.setAttribute("y2", "15");
      svg.appendChild(l1);
      svg.appendChild(l2);
    } else {
      var p1 = document.createElementNS(ns, "path");
      p1.setAttribute("d", "M15.5 8.5a5 5 0 0 1 0 7");
      var p2 = document.createElementNS(ns, "path");
      p2.setAttribute("d", "M19 5a9.5 9.5 0 0 1 0 14");
      svg.appendChild(p1);
      svg.appendChild(p2);
    }
    return svg;
  }

  function createFlameIcon() {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "homa-icon");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("fill", "currentColor");
    var path = document.createElementNS(ns, "path");
    path.setAttribute(
      "d",
      "M12 2.2c.6 3.1 4.4 5.5 5.4 9.2.9 3.2-.6 6.9-3.6 8.3-.7.3-1.4.5-2.1.5-2.9 0-5.4-2.1-5.8-5.2-.3-2.3.8-4.4 2.1-5.8.1 1.3.7 2.2 1.6 2.5-.5-3.4.5-7 2.4-9.5z"
    );
    svg.appendChild(path);
    return svg;
  }

  window.HOMAM = function (host, opts) {
    if (!host) return { lang: function () {}, stop: function () {} };
    injectStyles();

    var langCode = opts && opts.lang === "en" ? "en" : "te";
    var stopped = false;
    var isIntersecting = true;
    var isPageVisible = !document.hidden;

    var reducedMotionQuery = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;
    var reducedMotion = reducedMotionQuery ? reducedMotionQuery.matches : false;

    /* Clear host safely */
    while (host.firstChild) host.removeChild(host.firstChild);

    /* Build scoped DOM */
    var root = document.createElement("div");
    root.className = "homa-root";
    root.setAttribute("lang", langCode);

    var header = document.createElement("div");
    header.className = "homa-header";

    var titles = document.createElement("div");
    titles.className = "homa-titles";

    var titleEl = document.createElement("h2");
    titleEl.className = "homa-title";

    var subtitleEl = document.createElement("p");
    subtitleEl.className = "homa-subtitle";

    titles.appendChild(titleEl);
    titles.appendChild(subtitleEl);

    var counterEl = document.createElement("div");
    counterEl.className = "homa-counter";
    counterEl.setAttribute("aria-live", "polite");
    var counterLabelEl = document.createElement("span");
    counterLabelEl.className = "homa-counter-label";
    var counterValEl = document.createElement("span");
    counterValEl.className = "homa-counter-value";
    counterEl.appendChild(counterLabelEl);
    counterEl.appendChild(counterValEl);

    header.appendChild(titles);
    header.appendChild(counterEl);

    var stage = document.createElement("div");
    stage.className = "homa-stage";

    var canvas = document.createElement("canvas");
    canvas.className = "homa-canvas";
    canvas.setAttribute("role", "button");
    canvas.setAttribute("tabindex", "0");

    var completeBanner = document.createElement("div");
    completeBanner.className = "homa-complete";
    completeBanner.setAttribute("aria-live", "polite");
    var completeTitleEl = document.createElement("p");
    completeTitleEl.className = "homa-complete-title";
    var completeNoteEl = document.createElement("p");
    completeNoteEl.className = "homa-complete-note";
    completeBanner.appendChild(completeTitleEl);
    completeBanner.appendChild(completeNoteEl);

    stage.appendChild(canvas);
    stage.appendChild(completeBanner);

    var controls = document.createElement("div");
    controls.className = "homa-controls";

    var offerBtn = document.createElement("button");
    offerBtn.type = "button";
    offerBtn.className = "homa-btn homa-btn-offer";
    var offerIcon = createFlameIcon();
    var offerTextEl = document.createElement("span");
    offerBtn.appendChild(offerIcon);
    offerBtn.appendChild(offerTextEl);

    var soundBtn = document.createElement("button");
    soundBtn.type = "button";
    soundBtn.className = "homa-btn homa-btn-sound";
    soundBtn.setAttribute("aria-pressed", "false");
    var soundIconWrap = document.createElement("span");
    soundIconWrap.style.display = "inline-flex";
    var soundTextEl = document.createElement("span");
    soundBtn.appendChild(soundIconWrap);
    soundBtn.appendChild(soundTextEl);

    controls.appendChild(offerBtn);
    controls.appendChild(soundBtn);

    var hintEl = document.createElement("p");
    hintEl.className = "homa-hint";

    var srEl = document.createElement("div");
    srEl.className = "homa-sr";
    srEl.setAttribute("aria-live", "polite");

    root.appendChild(header);
    root.appendChild(stage);
    root.appendChild(controls);
    root.appendChild(hintEl);
    root.appendChild(srEl);
    host.appendChild(root);

    var ctx = canvas.getContext("2d");

    /* Offscreen low-res volumetric fire buffer for silky real noise-driven flames */
    var FW = 68;
    var FH = 92;
    var fireCanvas = document.createElement("canvas");
    fireCanvas.width = FW;
    fireCanvas.height = FH;
    var fireCtx = fireCanvas.getContext("2d");
    var fireImg = fireCtx.createImageData(FW, FH);
    var fireData = fireImg.data;

    /* State */
    var count = 0;
    var isComplete = false;
    var simTime = 12.4; // start mid-motion for a rich initial still frame
    var energy = 0; // extra fire energy from recent ahutis (0..2.4)
    var flash = 0; // brief bright surge when ghee strikes fire
    var lastOfferTime = -10;
    var comboStreak = 0;
    var completeAnim = 0; // 0..1 gentle ramp for Purnahuti glow
    var lastBeadPulse = -1;
    var lastBeadPulseTime = 0;

    /* Spoon & ghee pouring state */
    var spoon = {
      active: false,
      phase: "idle", // idle | entering | pouring | exiting
      t: 0,
      tilt: 0,
      dropTimer: 0
    };

    var gheeDrops = [];
    var sparks = [];
    var smoke = [];
    var svahas = [];
    var ripples = [];

    /* Pre-seeded geometry variations */
    var rng = mulberry32(1082026);
    var coals = [];
    for (var ci = 0; ci < 30; ci++) {
      var ca = rng() * Math.PI * 2;
      var cr = Math.sqrt(rng()) * 0.88;
      var verts = [];
      var sides = 5 + Math.floor(rng() * 3);
      for (var vi = 0; vi < sides; vi++) {
        var va = (vi / sides) * Math.PI * 2 + (rng() - 0.5) * 0.35;
        var vr = 0.65 + rng() * 0.52;
        verts.push([Math.cos(va) * vr, Math.sin(va) * vr * 0.62]);
      }
      coals.push({
        nx: Math.cos(ca) * cr,
        ny: Math.sin(ca) * cr * 0.68,
        size: 0.085 + rng() * 0.085,
        phase: rng() * Math.PI * 2,
        speed: 1.5 + rng() * 2.4,
        heatBias: 0.55 + rng() * 0.45,
        verts: verts
      });
    }

    /* Seeded rudraksha bead surface variations */
    var beadSeeds = [];
    for (var bi = 0; bi < TOTAL_BEADS; bi++) {
      beadSeeds.push({
        rot: rng() * Math.PI,
        hueShift: (rng() - 0.5) * 14,
        sizeVar: 0.94 + rng() * 0.14
      });
    }

    /* Seeded brick color variations */
    var brickTones = [];
    for (var bt = 0; bt < 80; bt++) {
      brickTones.push({
        r: Math.floor(116 + rng() * 38),
        g: Math.floor(54 + rng() * 24),
        b: Math.floor(38 + rng() * 18),
        speck: rng()
      });
    }

    /* Pre-seed ambient embers/smoke so first still looks alive */
    function seedInitialParticles() {
      sparks.length = 0;
      smoke.length = 0;
      for (var i = 0; i < 20; i++) {
        sparks.push({
          x: (rng() - 0.5) * 0.38,
          y: -0.05 - rng() * 0.65,
          vx: (rng() - 0.5) * 0.14,
          vy: -(0.28 + rng() * 0.42),
          life: 0.25 + rng() * 0.75,
          maxLife: 1.0,
          size: 1.2 + rng() * 2.0,
          phase: rng() * Math.PI * 2
        });
      }
      for (var j = 0; j < 10; j++) {
        smoke.push({
          x: (rng() - 0.5) * 0.22,
          y: -0.58 - rng() * 0.62,
          vx: (rng() - 0.5) * 0.05,
          vy: -(0.12 + rng() * 0.1),
          radius: 0.12 + rng() * 0.22,
          life: rng(),
          maxLife: 1.0
        });
      }
    }
    seedInitialParticles();

    /* Web Audio crackling fire synthesizer (lazy init on user tap) */
    var audio = {
      ctx: null,
      enabled: false,
      master: null,
      roarFilter: null,
      roarGain: null,
      crackleTimer: null
    };

    function createNoiseBuffer(actx, seconds) {
      var len = Math.floor(actx.sampleRate * seconds);
      var buf = actx.createBuffer(1, len, actx.sampleRate);
      var data = buf.getChannelData(0);
      var lastOut = 0;
      for (var i = 0; i < len; i++) {
        var white = Math.random() * 2 - 1;
        // Soft brown-pink blend for natural wood fire body
        lastOut = (lastOut + 0.045 * white) / 1.045;
        data[i] = lastOut * 2.6 + white * 0.18;
      }
      return buf;
    }

    function ensureAudio() {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      if (!audio.ctx) {
        try {
          var actx = new AudioCtx();
          var master = actx.createGain();
          master.gain.value = 0.0;
          master.connect(actx.destination);

          var noiseBuf = createNoiseBuffer(actx, 3.0);
          var roarSrc = actx.createBufferSource();
          roarSrc.buffer = noiseBuf;
          roarSrc.loop = true;

          var roarFilter = actx.createBiquadFilter();
          roarFilter.type = "lowpass";
          roarFilter.frequency.value = 340;
          roarFilter.Q.value = 0.85;

          var roarGain = actx.createGain();
          roarGain.gain.value = 0.34;

          roarSrc.connect(roarFilter);
          roarFilter.connect(roarGain);
          roarGain.connect(master);
          roarSrc.start();

          audio.ctx = actx;
          audio.master = master;
          audio.roarFilter = roarFilter;
          audio.roarGain = roarGain;
        } catch (e) {
          return false;
        }
      }
      return true;
    }

    function triggerCracklePop(strength) {
      if (!audio.enabled || !audio.ctx || audio.ctx.state !== "running") return;
      try {
        var actx = audio.ctx;
        var dur = 0.012 + Math.random() * 0.032;
        var len = Math.max(32, Math.floor(actx.sampleRate * dur));
        var buf = actx.createBuffer(1, len, actx.sampleRate);
        var data = buf.getChannelData(0);
        for (var i = 0; i < len; i++) {
          var env = Math.pow(1 - i / len, 2.4);
          data[i] = (Math.random() * 2 - 1) * env;
        }
        var src = actx.createBufferSource();
        src.buffer = buf;

        var bp = actx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = 1400 + Math.random() * 3200;
        bp.Q.value = 1.6 + Math.random() * 2.2;

        var g = actx.createGain();
        g.gain.value = (0.04 + Math.random() * 0.14) * strength;

        src.connect(bp);
        bp.connect(g);
        g.connect(audio.master);
        src.start();
      } catch (e) {
        /* ignore transient audio scheduling errors */
      }
    }

    function scheduleNextCrackle() {
      if (audio.crackleTimer) {
        clearTimeout(audio.crackleTimer);
        audio.crackleTimer = null;
      }
      if (!audio.enabled || stopped || !isIntersecting || !isPageVisible) return;
      var rateScale = 1 + clamp(energy, 0, 2) * 0.9;
      var delay = (80 + Math.random() * 360) / rateScale;
      audio.crackleTimer = setTimeout(function () {
        if (!audio.enabled || stopped) return;
        triggerCracklePop(0.7 + clamp(energy, 0, 2) * 0.35);
        if (Math.random() < 0.28) {
          setTimeout(function () {
            triggerCracklePop(0.45);
          }, 22 + Math.random() * 48);
        }
        scheduleNextCrackle();
      }, delay);
    }

    function playAhutiWhoosh() {
      if (!audio.enabled || !audio.ctx || audio.ctx.state !== "running") return;
      try {
        var actx = audio.ctx;
        var now = actx.currentTime;
        var dur = 0.72;
        var len = Math.floor(actx.sampleRate * dur);
        var buf = actx.createBuffer(1, len, actx.sampleRate);
        var data = buf.getChannelData(0);
        var prev = 0;
        for (var i = 0; i < len; i++) {
          var t = i / len;
          var env = Math.sin(Math.min(1, t / 0.18) * (Math.PI / 2)) * Math.pow(1 - t, 1.8);
          var w = Math.random() * 2 - 1;
          prev = (prev + 0.16 * w) / 1.16;
          data[i] = (prev * 2.1 + w * 0.28) * env;
        }
        var src = actx.createBufferSource();
        src.buffer = buf;

        var bp = actx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(220, now);
        bp.frequency.exponentialRampToValueAtTime(760 + Math.min(comboStreak, 5) * 90, now + 0.16);
        bp.frequency.exponentialRampToValueAtTime(240, now + dur);
        bp.Q.value = 0.9;

        var g = actx.createGain();
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.46, now + 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, now + dur);

        src.connect(bp);
        bp.connect(g);
        g.connect(audio.master);
        src.start(now);

        // Quick sizzle crackles as ghee touches coals
        for (var s = 0; s < 5; s++) {
          (function (ms) {
            setTimeout(function () {
              triggerCracklePop(1.25);
            }, ms);
          })(120 + s * 65 + Math.random() * 40);
        }
      } catch (e) {
        /* ignore */
      }
    }

    function playTempleBell() {
      if (!audio.enabled || !audio.ctx || audio.ctx.state !== "running") return;
      try {
        var actx = audio.ctx;
        var now = actx.currentTime;
        var freqs = [330, 661, 994, 1342];
        var gains = [0.22, 0.11, 0.055, 0.03];
        var decays = [3.6, 2.5, 1.8, 1.3];
        for (var i = 0; i < freqs.length; i++) {
          var osc = actx.createOscillator();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freqs[i], now);
          var g = actx.createGain();
          g.gain.setValueAtTime(0.0001, now);
          g.gain.linearRampToValueAtTime(gains[i], now + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, now + decays[i]);
          osc.connect(g);
          g.connect(audio.master);
          osc.start(now);
          osc.stop(now + decays[i] + 0.1);
        }
      } catch (e) {
        /* ignore */
      }
    }

    function setSoundEnabled(on) {
      if (on) {
        if (!ensureAudio()) return;
        audio.enabled = true;
        if (audio.ctx.state === "suspended") {
          audio.ctx.resume().catch(function () {});
        }
        var now = audio.ctx.currentTime;
        audio.master.gain.cancelScheduledValues(now);
        audio.master.gain.setTargetAtTime(0.42, now, 0.18);
        scheduleNextCrackle();
      } else {
        audio.enabled = false;
        if (audio.crackleTimer) {
          clearTimeout(audio.crackleTimer);
          audio.crackleTimer = null;
        }
        if (audio.ctx && audio.master) {
          var t = audio.ctx.currentTime;
          audio.master.gain.cancelScheduledValues(t);
          audio.master.gain.setTargetAtTime(0.0, t, 0.1);
        }
      }
      updateSoundUI();
    }

    function updateSoundUI() {
      var t = COPY[langCode];
      soundBtn.setAttribute("aria-pressed", audio.enabled ? "true" : "false");
      soundBtn.setAttribute("aria-label", audio.enabled ? t.soundDisableAria : t.soundEnableAria);
      while (soundIconWrap.firstChild) soundIconWrap.removeChild(soundIconWrap.firstChild);
      soundIconWrap.appendChild(createSpeakerIcon(!audio.enabled));
      soundTextEl.textContent = audio.enabled ? t.soundOnLabel : t.soundLabel;
    }

    function updateUI() {
      var t = COPY[langCode];
      root.setAttribute("lang", langCode);
      titleEl.textContent = t.title;
      subtitleEl.textContent = t.subtitle;
      counterLabelEl.textContent = t.countLabel;
      counterValEl.textContent = count + " / " + TOTAL_BEADS;
      offerTextEl.textContent = isComplete ? t.beginAgain : t.offer;
      if (isComplete) {
        offerBtn.classList.add("homa-is-complete");
        completeBanner.classList.add("homa-is-visible");
      } else {
        offerBtn.classList.remove("homa-is-complete");
        completeBanner.classList.remove("homa-is-visible");
      }
      completeTitleEl.textContent = t.purnahuti;
      completeNoteEl.textContent = t.completeNote;
      hintEl.textContent = t.hint;
      canvas.setAttribute("aria-label", t.canvasAria);
      updateSoundUI();
    }

    /* Layout metrics computed responsively from canvas CSS size */
    var cssW = 800;
    var cssH = 500;
    var dpr = 1;
    var layout = null;

    function computeLayout(w, h) {
      var isNarrow = w < 540;
      var cx = w * 0.5;
      var cy = isNarrow ? h * 0.58 : h * 0.57;

      // Mala ring framed inside stage with comfortable margin
      var malaRx = Math.min(w * (isNarrow ? 0.44 : 0.43), h * 0.62);
      var malaRy = Math.min(h * (isNarrow ? 0.34 : 0.35), malaRx * 0.66);

      // Square kundam size proportional to the mala opening
      var kundamBase = Math.min(malaRx * 0.94, malaRy * 1.48);
      var rimW = kundamBase; // front outer rim width
      var rimDepth = kundamBase * 0.56; // perspective front-to-back depth
      var rimCy = cy + malaRy * 0.04;

      var fireScale = kundamBase * 1.02;

      return {
        w: w,
        h: h,
        isNarrow: isNarrow,
        cx: cx,
        cy: cy,
        malaRx: malaRx,
        malaRy: malaRy,
        malaCy: cy + malaRy * 0.06,
        rimW: rimW,
        rimDepth: rimDepth,
        rimCy: rimCy,
        fireBaseX: cx,
        fireBaseY: rimCy - rimDepth * 0.04,
        fireScale: fireScale
      };
    }

    function resize() {
      var rect = stage.getBoundingClientRect();
      var w = Math.max(280, Math.round(rect.width));
      var h = Math.max(260, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cssW = w;
      cssH = h;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      layout = computeLayout(w, h);
      render();
    }

    /* Perspective quad helper: returns top-left, top-right, bottom-right, bottom-left */
    function perspQuad(cx, cy, halfW, depth, taper) {
      var topW = halfW * taper;
      var yTop = cy - depth * 0.54;
      var yBot = cy + depth * 0.46;
      return [
        { x: cx - topW, y: yTop },
        { x: cx + topW, y: yTop },
        { x: cx + halfW, y: yBot },
        { x: cx - halfW, y: yBot }
      ];
    }

    function drawQuadPath(c, q) {
      c.beginPath();
      c.moveTo(q[0].x, q[0].y);
      c.lineTo(q[1].x, q[1].y);
      c.lineTo(q[2].x, q[2].y);
      c.lineTo(q[3].x, q[3].y);
      c.closePath();
    }

    /* Draw dark wet black granite floor & warm dynamic light spill */
    function drawFloor(L, lightLevel) {
      var grad = ctx.createRadialGradient(
        L.cx, L.rimCy + L.rimDepth * 0.1, L.rimW * 0.08,
        L.cx, L.rimCy, Math.max(L.w, L.h) * 0.72
      );
      grad.addColorStop(0, "rgba(42, 26, 18, 1)");
      grad.addColorStop(0.28, "rgba(22, 22, 20, 1)");
      grad.addColorStop(0.62, "rgba(13, 17, 16, 1)");
      grad.addColorStop(1, "rgba(8, 10, 9, 1)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, L.w, L.h);

      // Subtle wet granite sheen & firelight pool on floor
      var glowR = L.malaRx * (1.28 + lightLevel * 0.22);
      var pool = ctx.createRadialGradient(
        L.cx, L.rimCy + L.rimDepth * 0.12, L.rimW * 0.12,
        L.cx, L.rimCy + L.rimDepth * 0.08, glowR
      );
      pool.addColorStop(0, "rgba(243, 152, 42, " + clamp(0.22 + lightLevel * 0.18, 0, 0.56).toFixed(3) + ")");
      pool.addColorStop(0.45, "rgba(194, 48, 34, " + clamp(0.11 + lightLevel * 0.1, 0, 0.3).toFixed(3) + ")");
      pool.addColorStop(0.75, "rgba(138, 26, 66, " + clamp(0.03 + completeAnim * 0.09, 0, 0.16).toFixed(3) + ")");
      pool.addColorStop(1, "rgba(13, 17, 16, 0)");
      ctx.fillStyle = pool;
      ctx.fillRect(0, 0, L.w, L.h);

      // Subtle stone grain lines on the floor
      ctx.save();
      ctx.strokeStyle = "rgba(230, 233, 225, 0.025)";
      ctx.lineWidth = 1;
      for (var i = 0; i < 6; i++) {
        var gy = L.rimCy - L.malaRy * 0.7 + i * (L.malaRy * 0.35);
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(L.w, gy + (i % 2 === 0 ? 4 : -4));
        ctx.stroke();
      }
      ctx.restore();
    }

    /* Subtle sacred lotus / mandala halo on Purnahuti */
    function drawPurnahutiHalo(L, intensity) {
      if (intensity <= 0.01) return;
      ctx.save();
      ctx.translate(L.cx, L.fireBaseY - L.fireScale * 0.28);
      var r = L.malaRx * 0.58 * (0.9 + 0.1 * Math.sin(simTime * 1.4));
      var g = ctx.createRadialGradient(0, 0, r * 0.08, 0, 0, r * 1.4);
      g.addColorStop(0, "rgba(243, 182, 31, " + (0.28 * intensity).toFixed(3) + ")");
      g.addColorStop(0.45, "rgba(216, 30, 122, " + (0.14 * intensity).toFixed(3) + ")");
      g.addColorStop(1, "rgba(13, 17, 16, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, r * 1.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(243, 182, 31, " + (0.35 * intensity).toFixed(3) + ")";
      ctx.lineWidth = 1.25;
      ctx.rotate(simTime * 0.08);
      var petals = 12;
      for (var i = 0; i < petals; i++) {
        ctx.save();
        ctx.rotate((i / petals) * Math.PI * 2);
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.42);
        ctx.quadraticCurveTo(r * 0.16, -r * 0.72, 0, -r * 0.96);
        ctx.quadraticCurveTo(-r * 0.16, -r * 0.72, 0, -r * 0.42);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    /* Draw mala of 108 rudraksha beads (either back half or front half) */
    function drawMalaHalf(L, drawFront, lightLevel) {
      var rx = L.malaRx;
      var ry = L.malaRy;
      var cy = L.malaCy;

      // Subtle golden thread connecting the mala
      ctx.save();
      ctx.beginPath();
      var startA = drawFront ? 0 : Math.PI;
      var endA = drawFront ? Math.PI : Math.PI * 2;
      for (var s = 0; s <= 48; s++) {
        var a = lerp(startA, endA, s / 48);
        var px = L.cx + Math.cos(a) * rx;
        var py = cy + Math.sin(a) * ry;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = drawFront ? "rgba(199, 154, 75, 0.42)" : "rgba(140, 102, 46, 0.25)";
      ctx.lineWidth = Math.max(1.2, L.w * 0.002);
      ctx.stroke();
      ctx.restore();

      var baseBeadR = clamp(Math.min(rx, ry) * 0.044, 3.0, 7.2);

      // Bead 0 starts at top-center (-PI/2) and proceeds clockwise
      for (var i = 0; i < TOTAL_BEADS; i++) {
        var angle = -Math.PI * 0.5 + (i / TOTAL_BEADS) * Math.PI * 2;
        var sinA = Math.sin(angle);
        var isFront = sinA >= 0;
        if (isFront !== drawFront) continue;

        var bx = L.cx + Math.cos(angle) * rx;
        var by = cy + sinA * ry;
        var depthScale = 0.8 + (sinA + 1) * 0.16; // back smaller, front larger
        var seed = beadSeeds[i];
        var br = baseBeadR * depthScale * seed.sizeVar;
        var isLit = i < count;
        var isJustLit = i === lastBeadPulse && simTime - lastBeadPulseTime < 1.25;
        var pulse = isJustLit ? Math.sin(clamp((simTime - lastBeadPulseTime) / 1.25, 0, 1) * Math.PI) : 0;
        var waveGlow = isComplete
          ? 0.5 + 0.5 * Math.sin(simTime * 3.0 - i * 0.22)
          : 0;

        // Soft ambient firelight on inner side of bead
        if (isLit) {
          var haloR = br * (2.2 + pulse * 1.4 + waveGlow * 0.7);
          var halo = ctx.createRadialGradient(bx, by, br * 0.3, bx, by, haloR);
          halo.addColorStop(
            0,
            isComplete
              ? "rgba(243, 182, 31, " + (0.42 + waveGlow * 0.28).toFixed(3) + ")"
              : "rgba(243, 174, 38, " + (0.28 + pulse * 0.36).toFixed(3) + ")"
          );
          halo.addColorStop(0.55, "rgba(194, 20, 47, " + (0.14 + pulse * 0.18).toFixed(3) + ")");
          halo.addColorStop(1, "rgba(13, 17, 16, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(bx, by, haloR, 0, Math.PI * 2);
          ctx.fill();
        }

        // Bead body
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(seed.rot);

        var litBoost = clamp(0.18 + lightLevel * 0.22, 0.18, 0.52);
        var bg = ctx.createRadialGradient(-br * 0.28, -br * 0.28, br * 0.08, 0, 0, br * 1.05);
        if (isLit) {
          bg.addColorStop(0, isComplete ? "#fff0b2" : "#ffdc78");
          bg.addColorStop(0.45, PALETTE.marigold);
          bg.addColorStop(0.82, "#b5481c");
          bg.addColorStop(1, "#5d1f14");
        } else {
          var rBase = Math.round(78 + seed.hueShift + litBoost * 34);
          var gBase = Math.round(52 + seed.hueShift * 0.5 + litBoost * 16);
          var bBase = Math.round(38 + litBoost * 8);
          bg.addColorStop(0, "rgb(" + (rBase + 26) + "," + (gBase + 18) + "," + (bBase + 12) + ")");
          bg.addColorStop(0.65, "rgb(" + rBase + "," + gBase + "," + bBase + ")");
          bg.addColorStop(1, "rgb(26,18,14)");
        }
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(0, 0, br, 0, Math.PI * 2);
        ctx.fill();

        // Rudraksha ridges (subtle mukhi lines)
        ctx.strokeStyle = isLit ? "rgba(110, 32, 10, 0.42)" : "rgba(20, 12, 8, 0.55)";
        ctx.lineWidth = Math.max(0.6, br * 0.12);
        for (var m = -1; m <= 1; m++) {
          ctx.beginPath();
          ctx.arc(m * br * 0.26, 0, br * 0.72, -Math.PI * 0.42, Math.PI * 0.42);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    /* Draw segmented terracotta brick row along an edge between p0 and p1 */
    function drawBrickEdge(p0, p1, thickness, countBricks, offsetIdx, shade, fireBoost) {
      var dx = p1.x - p0.x;
      var dy = p1.y - p0.y;
      for (var i = 0; i < countBricks; i++) {
        var t0 = i / countBricks;
        var t1 = (i + 1) / countBricks;
        var x0 = p0.x + dx * t0;
        var y0 = p0.y + dy * t0;
        var x1 = p0.x + dx * t1;
        var y1 = p0.y + dy * t1;
        var tone = brickTones[(offsetIdx + i) % brickTones.length];
        var r = clamp(Math.round(tone.r * shade + fireBoost * 68), 25, 255);
        var g = clamp(Math.round(tone.g * shade + fireBoost * 34), 16, 220);
        var b = clamp(Math.round(tone.b * shade + fireBoost * 8), 12, 160);

        ctx.fillStyle = "rgb(" + r + "," + g + "," + b + ")";
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.lineTo(x1, y1 + thickness);
        ctx.lineTo(x0, y0 + thickness);
        ctx.closePath();
        ctx.fill();

        // Mortar seam
        ctx.strokeStyle = "rgba(24, 15, 11, 0.65)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Warm top highlight lip catching firelight
        ctx.strokeStyle = "rgba(255, 178, 86, " + clamp(0.12 + fireBoost * 0.25, 0, 0.45).toFixed(3) + ")";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x0 + 1, y0 + 0.8);
        ctx.lineTo(x1 - 1, y1 + 0.8);
        ctx.stroke();
      }
    }

    /* Draw segmented brick face along a flat top rim */
    function drawRimFace(outerQ, innerQ, fireBoost) {
      // Back rim strip
      drawBrickStripQuad(outerQ[0], outerQ[1], innerQ[1], innerQ[0], 6, 4, 0.82, fireBoost * 0.95);
      // Left rim strip
      drawBrickStripQuad(outerQ[0], innerQ[0], innerQ[3], outerQ[3], 5, 14, 0.72, fireBoost * 0.82);
      // Right rim strip
      drawBrickStripQuad(innerQ[1], outerQ[1], outerQ[2], innerQ[2], 5, 22, 0.74, fireBoost * 0.82);
      // Front rim strip (closest to viewer, catches warm bounce)
      drawBrickStripQuad(innerQ[3], innerQ[2], outerQ[2], outerQ[3], 7, 30, 0.92, fireBoost * 0.88);
    }

    function drawBrickStripQuad(a, b, c, d, segs, offsetIdx, shade, fireBoost) {
      for (var i = 0; i < segs; i++) {
        var u0 = i / segs;
        var u1 = (i + 1) / segs;
        var p0x = lerp(a.x, b.x, u0);
        var p0y = lerp(a.y, b.y, u0);
        var p1x = lerp(a.x, b.x, u1);
        var p1y = lerp(a.y, b.y, u1);
        var p2x = lerp(d.x, c.x, u1);
        var p2y = lerp(d.y, c.y, u1);
        var p3x = lerp(d.x, c.x, u0);
        var p3y = lerp(d.y, c.y, u0);

        var tone = brickTones[(offsetIdx + i) % brickTones.length];
        var r = clamp(Math.round(tone.r * shade + fireBoost * 62), 28, 255);
        var g = clamp(Math.round(tone.g * shade + fireBoost * 28), 18, 215);
        var bVal = clamp(Math.round(tone.b * shade + fireBoost * 8), 14, 155);

        ctx.fillStyle = "rgb(" + r + "," + g + "," + bVal + ")";
        ctx.beginPath();
        ctx.moveTo(p0x, p0y);
        ctx.lineTo(p1x, p1y);
        ctx.lineTo(p2x, p2y);
        ctx.lineTo(p3x, p3y);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = "rgba(32, 18, 12, 0.52)";
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
    }

    /* Draw darbha grass blades placed along the 4 edges of the kundam rim */
    function drawDarbhaGrass(outerQ, fireBoost) {
      ctx.save();
      var edges = [
        { a: outerQ[0], b: outerQ[1], nx: 0, ny: -1, len: 18 },
        { a: outerQ[3], b: outerQ[2], nx: 0, ny: 1, len: 22 },
        { a: outerQ[0], b: outerQ[3], nx: -1, ny: 0, len: 20 },
        { a: outerQ[1], b: outerQ[2], nx: 1, ny: 0, len: 20 }
      ];
      var scale = clamp(layout.rimW / 320, 0.55, 1.18);

      for (var ei = 0; ei < edges.length; ei++) {
        var e = edges[ei];
        var blades = ei < 2 ? 7 : 5;
        for (var bi = 0; bi < blades; bi++) {
          var t = 0.14 + (bi / (blades - 1)) * 0.72;
          var sx = lerp(e.a.x, e.b.x, t);
          var sy = lerp(e.a.y, e.b.y, t);
          var dirX = e.b.x - e.a.x;
          var dirY = e.b.y - e.a.y;
          var dLen = Math.hypot(dirX, dirY) || 1;
          dirX /= dLen;
          dirY /= dLen;
          var bLen = e.len * scale * (0.85 + 0.3 * hash2(ei + 11, bi + 5));
          var tipX = sx + dirX * bLen + e.nx * (6 * scale);
          var tipY = sy + dirY * bLen + e.ny * (5 * scale) - 2 * scale;
          var cpX = (sx + tipX) * 0.5 + e.nx * (3 * scale);
          var cpY = (sy + tipY) * 0.5 - 3 * scale;

          ctx.strokeStyle = bi % 2 === 0 ? "#4e7a41" : "#6c8c4c";
          ctx.lineWidth = Math.max(1.2, 2.0 * scale);
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(sx + e.nx * 2 * scale, sy + e.ny * 2 * scale);
          ctx.quadraticCurveTo(cpX, cpY, tipX, tipY);
          ctx.stroke();

          // Slight golden warm tip catching firelight
          ctx.strokeStyle = "rgba(243, 198, 92, " + clamp(0.18 + fireBoost * 0.25, 0.18, 0.52).toFixed(3) + ")";
          ctx.lineWidth = Math.max(0.8, 1.0 * scale);
          ctx.beginPath();
          ctx.moveTo(cpX, cpY);
          ctx.lineTo(tipX, tipY);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    /* Draw turmeric (pasupu) and kumkuma dots along the kundam top rim */
    function drawTurmericKumkuma(outerQ, innerQ, fireBoost) {
      var dotR = clamp(layout.rimW * 0.014, 2.3, 5.2);
      var midQ = [];
      for (var i = 0; i < 4; i++) {
        midQ.push({
          x: (outerQ[i].x + innerQ[i].x) * 0.5,
          y: (outerQ[i].y + innerQ[i].y) * 0.5
        });
      }

      var sides = [
        [midQ[0], midQ[1], 5],
        [midQ[1], midQ[2], 4],
        [midQ[2], midQ[3], 5],
        [midQ[3], midQ[0], 4]
      ];

      ctx.save();
      for (var s = 0; s < sides.length; s++) {
        var a = sides[s][0];
        var b = sides[s][1];
        var steps = sides[s][2];
        for (var k = 0; k < steps; k++) {
          var t = k / steps;
          var x = lerp(a.x, b.x, t);
          var y = lerp(a.y, b.y, t);
          var isKumkuma = (k + s) % 2 === 1;
          var r = k === 0 ? dotR * 1.25 : dotR * 0.92;

          // Subtle soft halo on turmeric/kumkuma from fire
          ctx.fillStyle = isKumkuma
            ? "rgba(218, 22, 54, " + clamp(0.86 + fireBoost * 0.14, 0.86, 1).toFixed(3) + ")"
            : "rgba(243, 186, 36, " + clamp(0.9 + fireBoost * 0.1, 0.9, 1).toFixed(3) + ")";
          ctx.beginPath();
          ctx.ellipse(x, y, r * 1.08, r * 0.78, 0, 0, Math.PI * 2);
          ctx.fill();

          // Tiny bright center dot for traditional pasupu-kumkuma contrast
          ctx.fillStyle = isKumkuma ? "#ff7a84" : "#fff1a8";
          ctx.beginPath();
          ctx.ellipse(x - r * 0.18, y - r * 0.16, r * 0.28, r * 0.2, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    /* Draw the stepped square brick homa kundam (base + rim) */
    function drawKundam(L, lightLevel) {
      var hw = L.rimW * 0.5;
      var d = L.rimDepth;
      var cy = L.rimCy;
      var stepH = clamp(L.rimW * 0.068, 12, 26);

      // Soft contact shadow under the outer base
      var shadowQ = perspQuad(L.cx, cy + stepH * 1.48, hw * 1.28, d * 1.2, 0.72);
      ctx.save();
      drawQuadPath(ctx, shadowQ);
      ctx.fillStyle = "rgba(0, 0, 0, 0.52)";
      ctx.fill();
      ctx.restore();

      // Lower outer brick step (mekhala)
      var baseOuter = perspQuad(L.cx, cy + stepH * 0.78, hw * 1.18, d * 1.12, 0.72);
      var baseInner = perspQuad(L.cx, cy + stepH * 0.78, hw * 0.98, d * 0.96, 0.72);
      drawRimFace(baseOuter, baseInner, lightLevel * 0.45);
      drawBrickEdge(baseOuter[3], baseOuter[2], stepH * 0.72, 9, 44, 0.58, lightLevel * 0.2);

      // Upper main rim
      var rimOuter = perspQuad(L.cx, cy, hw * 1.02, d, 0.72);
      var rimInner = perspQuad(L.cx, cy, hw * 0.74, d * 0.72, 0.72);

      // Inner dark brick walls sloping down into the fire pit
      var pitFloor = perspQuad(L.cx, cy + stepH * 0.42, hw * 0.56, d * 0.52, 0.72);

      // Back inner wall (receives strong glowing firelight!)
      drawBrickStripQuad(rimInner[0], rimInner[1], pitFloor[1], pitFloor[0], 5, 10, 0.62, lightLevel * 1.35);
      // Left inner wall
      drawBrickStripQuad(rimInner[3], rimInner[0], pitFloor[0], pitFloor[3], 4, 24, 0.52, lightLevel * 1.1);
      // Right inner wall
      drawBrickStripQuad(rimInner[1], rimInner[2], pitFloor[2], pitFloor[1], 4, 38, 0.54, lightLevel * 1.1);

      // Ash & soot pit bottom
      drawQuadPath(ctx, pitFloor);
      var pitGrad = ctx.createRadialGradient(
        L.cx, cy + stepH * 0.38, hw * 0.05,
        L.cx, cy + stepH * 0.38, hw * 0.62
      );
      pitGrad.addColorStop(0, "rgba(180, 72, 18, " + clamp(0.65 + lightLevel * 0.3, 0, 1).toFixed(3) + ")");
      pitGrad.addColorStop(0.55, "#2a1712");
      pitGrad.addColorStop(1, "#140f0e");
      ctx.fillStyle = pitGrad;
      ctx.fill();

      // Glowing charcoal bed inside pit
      drawCoals(L, hw * 0.52, d * 0.24, cy + stepH * 0.36, lightLevel);

      // Front rim outer vertical face & top rim face
      drawBrickEdge(rimOuter[3], rimOuter[2], stepH * 0.92, 8, 52, 0.74, lightLevel * 0.42);
      drawRimFace(rimOuter, rimInner, lightLevel * 0.72);

      // Inner bevel glow along front inner edge of pit
      ctx.save();
      ctx.strokeStyle = "rgba(255, 152, 48, " + clamp(0.18 + lightLevel * 0.28, 0, 0.6).toFixed(3) + ")";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(rimInner[0].x, rimInner[0].y);
      ctx.lineTo(rimInner[1].x, rimInner[1].y);
      ctx.lineTo(rimInner[2].x, rimInner[2].y);
      ctx.lineTo(rimInner[3].x, rimInner[3].y);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();

      // Darbha grass & sacred pasupu-kumkuma dots on the edge
      drawDarbhaGrass(rimOuter, lightLevel);
      drawTurmericKumkuma(rimOuter, rimInner, lightLevel);

      // Store front inner edge for masking front lip over flame base
      return { rimOuter: rimOuter, rimInner: rimInner, stepH: stepH };
    }

    function drawCoals(L, rx, ry, cy, lightLevel) {
      ctx.save();
      for (var i = 0; i < coals.length; i++) {
        var c = coals[i];
        var x = L.cx + c.nx * rx;
        var y = cy + c.ny * ry;
        var s = rx * c.size;
        var pulse = 0.5 + 0.5 * Math.sin(simTime * c.speed + c.phase);
        var heat = clamp(c.heatBias * (0.45 + 0.38 * pulse + lightLevel * 0.42), 0.12, 1.0);

        ctx.beginPath();
        for (var vi = 0; vi < c.verts.length; vi++) {
          var vx = x + c.verts[vi][0] * s;
          var vy = y + c.verts[vi][1] * s;
          if (vi === 0) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        }
        ctx.closePath();
        ctx.fillStyle = "#1f1512";
        ctx.fill();

        // Glowing fissures around coal edge
        var er = Math.round(lerp(130, 255, heat));
        var eg = Math.round(lerp(24, 178, heat * heat));
        var eb = Math.round(lerp(8, 36, Math.pow(heat, 3)));
        ctx.strokeStyle = "rgba(" + er + "," + eg + "," + eb + "," + clamp(0.4 + heat * 0.6, 0, 1).toFixed(3) + ")";
        ctx.lineWidth = Math.max(0.9, s * 0.18);
        ctx.stroke();

        // Hot spot highlight
        if (heat > 0.55) {
          ctx.fillStyle = "rgba(255, " + Math.round(145 + heat * 80) + ", 42, " + ((heat - 0.45) * 0.72).toFixed(3) + ")";
          ctx.beginPath();
          ctx.ellipse(x, y, s * 0.36, s * 0.2, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    /* Update offscreen noise-driven volumetric fire field */
    function renderVolumetricFireField(lightLevel) {
      var t = simTime * (2.6 + energy * 0.85);
      var heightBoost = clamp(1.0 + energy * 0.48 + completeAnim * 0.24, 1.0, 2.05);
      var widthBoost = clamp(1.0 + energy * 0.18 + completeAnim * 0.1, 1.0, 1.45);
      var idx = 0;

      for (var py = 0; py < FH; py++) {
        // yNorm: 0 at bottom (base of fire), 1 at top
        var yNorm = 1 - py / (FH - 1);
        var invY = 1 - yNorm;
        var yScaled = yNorm / heightBoost;
        // Flame narrows smoothly toward the top
        var halfWidth = (0.36 * widthBoost) * Math.pow(clamp(1 - yNorm * 0.92, 0, 1), 0.72) + 0.04;
        var swirlX = Math.sin(t * 0.9 + yNorm * 4.4) * (0.04 + yNorm * 0.08);

        for (var px = 0; px < FW; px++) {
          var xNorm = (px / (FW - 1)) * 2 - 1; // -1..1
          var dx = (xNorm - swirlX) / halfWidth;
          var dist = dx * dx;

          // Sample advected fBM turbulence
          var n = fbm(xNorm * 2.7 + Math.sin(t * 0.3) * 0.4, yNorm * 3.1 - t * 0.95);
          var nDetail = smoothNoise(xNorm * 5.8, yNorm * 5.4 - t * 1.45);
          var turb = n * 0.74 + nDetail * 0.26;

          // Base intensity shaped by cone + bottom ember fullness + rising noise
          var shape = (1 - dist * 0.88) * Math.pow(clamp(1 - yScaled * 0.94, 0, 1), 0.62);
          // Fade softly at very bottom so flame seats naturally in coals
          var baseFade = yNorm < 0.08 ? yNorm / 0.08 : 1;
          var v = (shape * 0.95 + (turb - 0.46) * (0.52 + yNorm * 0.48)) * baseFade;

          // Brighter inner core boost near center base
          var coreBoost = Math.exp(-dist * 2.4 - yScaled * 3.8) * (0.34 + energy * 0.16 + flash * 0.28);
          v = clamp(v + coreBoost, 0, 1.35);

          if (v < 0.16) {
            fireData[idx++] = 0;
            fireData[idx++] = 0;
            fireData[idx++] = 0;
            fireData[idx++] = 0;
          } else {
            var r, g, b, a;
            if (v > 0.88) {
              // White-hot cream core
              var k1 = clamp((v - 0.88) / 0.45, 0, 1);
              r = 255;
              g = Math.round(lerp(220, 250, k1));
              b = Math.round(lerp(110, 215, k1));
              a = 255;
            } else if (v > 0.62) {
              // Radiant marigold gold
              var k2 = (v - 0.62) / 0.26;
              r = 255;
              g = Math.round(lerp(142, 220, k2));
              b = Math.round(lerp(22, 110, k2));
              a = Math.round(lerp(220, 255, k2));
            } else if (v > 0.36) {
              // Deep saffron-orange to hibiscus crimson
              var k3 = (v - 0.36) / 0.26;
              r = Math.round(lerp(204, 255, k3));
              g = Math.round(lerp(26, 142, k3));
              b = Math.round(lerp(42, 22, k3));
              a = Math.round(lerp(150, 220, k3));
            } else {
              // Wispy crimson-magenta flame edges
              var k4 = (v - 0.16) / 0.2;
              r = Math.round(lerp(146, 204, k4));
              g = Math.round(lerp(16, 26, k4));
              b = Math.round(lerp(56, 42, k4));
              a = Math.round(lerp(0, 150, k4));
            }
            // Extra gentle warmth on edge during high lightLevel
            fireData[idx++] = clamp(r + Math.round(lightLevel * 8 * invY), 0, 255);
            fireData[idx++] = g;
            fireData[idx++] = b;
            fireData[idx++] = a;
          }
        }
      }
      fireCtx.putImageData(fireImg, 0, 0);
    }

    /* Crisp layered Bezier flame tongues over the volumetric field */
    function drawFlameTongues(bx, by, scale, lightLevel) {
      var hScale = scale * (0.94 + energy * 0.42 + completeAnim * 0.2);
      var wScale = scale * (0.38 + energy * 0.08);
      var t = simTime * (2.2 + energy * 0.65);

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      var layers = [
        { count: 5, h: 1.05, w: 0.92, colA: "rgba(194, 20, 47, 0.38)", colB: "rgba(216, 30, 122, 0.08)", speed: 1.0 },
        { count: 4, h: 0.86, w: 0.72, colA: "rgba(243, 138, 28, 0.46)", colB: "rgba(194, 20, 47, 0.08)", speed: 1.25 },
        { count: 3, h: 0.62, w: 0.48, colA: "rgba(255, 224, 118, 0.52)", colB: "rgba(243, 182, 31, 0.08)", speed: 1.55 }
      ];

      for (var li = 0; li < layers.length; li++) {
        var lay = layers[li];
        for (var i = 0; i < lay.count; i++) {
          var phase = i * 2.13 + li * 1.4;
          var sway = Math.sin(t * lay.speed + phase) * wScale * 0.22;
          var sway2 = Math.cos(t * lay.speed * 1.37 + phase * 1.2) * wScale * 0.34;
          var xOff = ((i / Math.max(1, lay.count - 1)) - 0.5) * wScale * 0.55;
          var th = hScale * lay.h * (0.86 + 0.18 * Math.sin(t * 1.7 + phase));
          var tw = wScale * lay.w * (0.48 + 0.12 * Math.cos(t * 1.3 + phase));

          var g = ctx.createLinearGradient(bx + xOff, by, bx + sway2, by - th);
          g.addColorStop(0, lay.colA);
          g.addColorStop(0.65, lay.colA);
          g.addColorStop(1, lay.colB);

          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(bx + xOff - tw, by);
          ctx.bezierCurveTo(
            bx + xOff - tw * 1.1 + sway,
            by - th * 0.42,
            bx + xOff - tw * 0.25 + sway2,
            by - th * 0.78,
            bx + xOff * 0.4 + sway2,
            by - th
          );
          ctx.bezierCurveTo(
            bx + xOff + tw * 0.35 + sway2 * 0.7,
            by - th * 0.72,
            bx + xOff + tw * 1.05 + sway * 0.6,
            by - th * 0.36,
            bx + xOff + tw,
            by
          );
          ctx.closePath();
          ctx.fill();
        }
      }

      // Flash bloom right when ghee hits the fire
      if (flash > 0.01) {
        var fr = scale * (0.55 + flash * 0.45);
        var fg = ctx.createRadialGradient(bx, by - scale * 0.25, fr * 0.05, bx, by - scale * 0.25, fr);
        fg.addColorStop(0, "rgba(255, 246, 200, " + (flash * 0.72).toFixed(3) + ")");
        fg.addColorStop(0.45, "rgba(243, 182, 31, " + (flash * 0.42).toFixed(3) + ")");
        fg.addColorStop(1, "rgba(194, 20, 47, 0)");
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(bx, by - scale * 0.25, fr, 0, Math.PI * 2);
        ctx.fill();
      }

      // Warm ambient aura around fire
      var ar = scale * (0.85 + lightLevel * 0.28);
      var ag = ctx.createRadialGradient(bx, by - scale * 0.28, ar * 0.06, bx, by - scale * 0.28, ar);
      ag.addColorStop(0, "rgba(255, 194, 72, " + clamp(0.18 + lightLevel * 0.14, 0, 0.38).toFixed(3) + ")");
      ag.addColorStop(0.55, "rgba(194, 20, 47, " + clamp(0.08 + lightLevel * 0.08, 0, 0.22).toFixed(3) + ")");
      ag.addColorStop(1, "rgba(13, 17, 16, 0)");
      ctx.fillStyle = ag;
      ctx.beginPath();
      ctx.arc(bx, by - scale * 0.28, ar, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function drawSmokeAndShimmer(L) {
      var bx = L.fireBaseX;
      var by = L.fireBaseY;
      var s = L.fireScale;

      // Faint rising smoke puffs
      ctx.save();
      for (var i = 0; i < smoke.length; i++) {
        var p = smoke[i];
        var alpha = Math.sin(clamp(p.life, 0, 1) * Math.PI) * 0.11;
        if (alpha <= 0.004) continue;
        var sx = bx + p.x * s;
        var sy = by + p.y * s;
        var sr = p.radius * s;
        var sg = ctx.createRadialGradient(sx, sy, sr * 0.1, sx, sy, sr);
        sg.addColorStop(0, "rgba(182, 176, 168, " + alpha.toFixed(3) + ")");
        sg.addColorStop(1, "rgba(86, 98, 90, 0)");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Subtle rising heat shimmer arcs above flame peak
      ctx.save();
      for (var hi = 0; hi < 4; hi++) {
        var phase = (simTime * 0.72 + hi * 0.25) % 1;
        var hy = by - s * (0.72 + phase * 0.75 + energy * 0.18);
        var ha = Math.sin(phase * Math.PI) * (0.045 + energy * 0.03);
        var hw = s * (0.16 + phase * 0.18);
        ctx.strokeStyle = "rgba(255, 224, 175, " + ha.toFixed(3) + ")";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(bx - hw, hy);
        ctx.bezierCurveTo(
          bx - hw * 0.4,
          hy - 7 + Math.sin(simTime * 5 + hi) * 5,
          bx + hw * 0.4,
          hy + 7 + Math.cos(simTime * 4.5 + hi) * 5,
          bx + hw,
          hy
        );
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawSparks(L) {
      var bx = L.fireBaseX;
      var by = L.fireBaseY;
      var s = L.fireScale;

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (var i = 0; i < sparks.length; i++) {
        var p = sparks[i];
        var sx = bx + p.x * s;
        var sy = by + p.y * s;
        var life = clamp(p.life / p.maxLife, 0, 1);
        var r = p.size;
        var tailX = sx - p.vx * s * 0.045;
        var tailY = sy - p.vy * s * 0.045;

        ctx.strokeStyle =
          life > 0.6
            ? "rgba(255, 238, 170, " + (life * 0.85).toFixed(3) + ")"
            : life > 0.3
            ? "rgba(243, 152, 32, " + (life * 0.8).toFixed(3) + ")"
            : "rgba(194, 28, 38, " + (life * 0.65).toFixed(3) + ")";
        ctx.lineWidth = r;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }
      ctx.restore();
    }

    /* Draw golden ghee impact ripples inside the fire heart */
    function drawRipples(L) {
      if (!ripples.length) return;
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (var i = 0; i < ripples.length; i++) {
        var rp = ripples[i];
        var k = rp.age / rp.maxAge;
        var rx = L.rimW * (0.06 + k * 0.28);
        var ry = rx * 0.42;
        ctx.strokeStyle = "rgba(255, 224, 128, " + ((1 - k) * 0.65).toFixed(3) + ")";
        ctx.lineWidth = 2 * (1 - k * 0.6);
        ctx.beginPath();
        ctx.ellipse(L.fireBaseX, L.fireBaseY - 4, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    /* Draw handcrafted brass spoon (sruk/sruva) & falling golden ghee thread */
    function drawSpoonAndGhee(L) {
      var bx = L.fireBaseX;
      var by = L.fireBaseY;
      var s = L.fireScale;

      // Draw spoon first so we can compute exact spout coordinate for ghee thread
      var spoutX = bx + s * 0.04;
      var spoutY = by - s * 0.78;
      var slide = 0;
      var tilt = 0;
      var unit = clamp(s * 0.0046, 0.55, 1.35);

      if (spoon.active) {
        if (spoon.phase === "entering") {
          var ke = clamp(spoon.t / 0.34, 0, 1);
          slide = 1 - Math.pow(1 - ke, 3);
          tilt = slide * -0.14;
        } else if (spoon.phase === "pouring") {
          slide = 1;
          var kp = clamp(spoon.t / 0.68, 0, 1);
          var pourArc = Math.sin(kp * Math.PI);
          tilt = -0.14 - pourArc * 0.42;
        } else if (spoon.phase === "exiting") {
          var kx = clamp(spoon.t / 0.44, 0, 1);
          slide = 1 - kx * kx;
          tilt = -0.14 * slide;
        }

        var restX = bx + s * 0.24;
        var restY = by - s * 0.82;
        var offX = L.w * 0.46;
        var offY = -s * 0.14;
        var sx = lerp(restX + offX, restX, slide);
        var sy = lerp(restY + offY, restY, slide);

        var lx = -52 * unit;
        var ly = -2 * unit;
        var cosT = Math.cos(tilt);
        var sinT = Math.sin(tilt);
        spoutX = sx + lx * cosT - ly * sinT;
        spoutY = sy + lx * sinT + ly * cosT;
      }

      // Falling ghee thread flowing directly from the brass spoon's spout lip
      if (spoon.active && spoon.phase === "pouring") {
        var prog = clamp(spoon.t / 0.68, 0, 1);
        var streamLen = clamp(prog / 0.22, 0, 1) * (by - spoutY);
        var endY = spoutY + streamLen;
        var targetX = bx + Math.sin(simTime * 14) * 2.5;

        ctx.save();
        // Outer golden glow
        ctx.strokeStyle = "rgba(243, 182, 31, 0.38)";
        ctx.lineWidth = Math.max(5.5, s * 0.036);
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(spoutX, spoutY);
        ctx.quadraticCurveTo(
          lerp(spoutX, targetX, 0.45) + Math.sin(simTime * 18) * 2.2,
          (spoutY + endY) * 0.5,
          targetX,
          endY
        );
        ctx.stroke();

        // Crisp translucent ghee thread
        var gg = ctx.createLinearGradient(spoutX, spoutY, targetX, endY);
        gg.addColorStop(0, "#fff4ba");
        gg.addColorStop(0.55, PALETTE.marigold);
        gg.addColorStop(1, "rgba(255, 224, 128, 0.65)");
        ctx.strokeStyle = gg;
        ctx.lineWidth = Math.max(2.6, s * 0.015);
        ctx.beginPath();
        ctx.moveTo(spoutX, spoutY);
        ctx.quadraticCurveTo(
          lerp(spoutX, targetX, 0.45) + Math.sin(simTime * 18) * 2.2,
          (spoutY + endY) * 0.5,
          targetX,
          endY
        );
        ctx.stroke();
        ctx.restore();
      }

      // Falling ghee droplets
      if (gheeDrops.length) {
        ctx.save();
        for (var di = 0; di < gheeDrops.length; di++) {
          var d = gheeDrops[di];
          ctx.fillStyle = "rgba(255, 214, 88, " + clamp(d.alpha, 0, 1).toFixed(3) + ")";
          ctx.beginPath();
          ctx.ellipse(bx + d.x * s, by + d.y * s, d.r, d.r * 1.45, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (!spoon.active) return;

      var restX2 = bx + s * 0.24;
      var restY2 = by - s * 0.82;
      var sx2 = lerp(restX2 + L.w * 0.46, restX2, slide);
      var sy2 = lerp(restY2 - s * 0.14, restY2, slide);

      ctx.save();
      ctx.translate(sx2, sy2);
      ctx.rotate(tilt);
      ctx.scale(unit, unit);

      // Long traditional sruk handle extending right
      var handleGrad = ctx.createLinearGradient(0, -10, 0, 10);
      handleGrad.addColorStop(0, "#6d4c1c");
      handleGrad.addColorStop(0.32, "#f0cf7b");
      handleGrad.addColorStop(0.65, PALETTE.brass);
      handleGrad.addColorStop(1, "#4e3412");
      ctx.fillStyle = handleGrad;
      ctx.beginPath();
      ctx.moveTo(22, -6);
      ctx.lineTo(255, -8.5);
      ctx.quadraticCurveTo(268, 0, 255, 8.5);
      ctx.lineTo(22, 6);
      ctx.closePath();
      ctx.fill();

      // Decorative brass rings on handle
      ctx.fillStyle = "#f4d98e";
      ctx.fillRect(58, -7.8, 5, 15.6);
      ctx.fillRect(72, -7.2, 4, 14.4);
      ctx.fillRect(190, -8.2, 5, 16.4);

      // Sculpted brass ladle bowl
      var bowlGrad = ctx.createLinearGradient(-56, -12, 26, 22);
      bowlGrad.addColorStop(0, "#f7e09b");
      bowlGrad.addColorStop(0.38, PALETTE.brass);
      bowlGrad.addColorStop(0.75, "#815c22");
      bowlGrad.addColorStop(1, "#4d3310");
      ctx.fillStyle = bowlGrad;
      ctx.beginPath();
      ctx.moveTo(-54, -2);
      ctx.quadraticCurveTo(-48, 22, -6, 20);
      ctx.quadraticCurveTo(26, 18, 28, 2);
      ctx.lineTo(24, -6);
      ctx.quadraticCurveTo(-16, -10, -54, -2);
      ctx.closePath();
      ctx.fill();

      // Golden ghee pool inside bowl rim
      ctx.fillStyle = "#f3c13a";
      ctx.beginPath();
      ctx.ellipse(-12, -3, 30, 6.2, -0.05, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fff4be";
      ctx.beginPath();
      ctx.ellipse(-18, -4, 14, 2.2, -0.05, 0, Math.PI * 2);
      ctx.fill();

      // Spout rim highlight
      ctx.strokeStyle = "#fff0b3";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-52, -2);
      ctx.quadraticCurveTo(-24, -8, 12, -6);
      ctx.stroke();

      ctx.restore();
    }

    /* Draw rising sacred word "స్వాహా" / "Svāhā" */
    function drawSvahas(L) {
      if (!svahas.length) return;
      ctx.save();
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      var baseFontPx = clamp(L.w * 0.042, 22, 38);
      var inheritedFont = window.getComputedStyle
        ? window.getComputedStyle(root).fontFamily || "serif"
        : "serif";

      for (var i = 0; i < svahas.length; i++) {
        var w = svahas[i];
        var k = clamp(w.age / w.maxAge, 0, 1);
        var fade = k < 0.2 ? k / 0.2 : Math.pow(1 - (k - 0.2) / 0.8, 1.35);
        var y = L.fireBaseY - L.fireScale * (0.55 + k * 0.92);
        var x = L.fireBaseX + w.xDrift * L.fireScale * k;
        var fontSize = Math.round(baseFontPx * (0.94 + k * 0.24));

        ctx.font = "600 " + fontSize + "px " + inheritedFont;
        ctx.shadowColor = "rgba(243, 142, 28, " + (fade * 0.85).toFixed(3) + ")";
        ctx.shadowBlur = 18;
        ctx.fillStyle = "rgba(255, 240, 190, " + fade.toFixed(3) + ")";
        ctx.fillText(w.text, x, y);
      }
      ctx.restore();
    }

    /* Main render pass */
    function render() {
      if (!layout) return;
      var L = layout;

      var flicker =
        0.5 +
        0.26 * Math.sin(simTime * 7.3) +
        0.14 * Math.sin(simTime * 13.7 + 1.1) +
        0.1 * Math.cos(simTime * 21.1);
      var lightLevel = clamp(0.42 + flicker * 0.28 + energy * 0.34 + flash * 0.55 + completeAnim * 0.25, 0.2, 1.65);

      ctx.clearRect(0, 0, L.w, L.h);

      drawFloor(L, lightLevel);
      drawPurnahutiHalo(L, completeAnim);
      drawMalaHalf(L, false, lightLevel);

      drawKundam(L, lightLevel);
      drawRipples(L);
      drawSmokeAndShimmer(L);

      // Render volumetric noise fire field cleanly into the center of the kundam
      renderVolumetricFireField(lightLevel);
      var fw = L.fireScale * 1.12;
      var fh = L.fireScale * 1.56;
      ctx.save();
      ctx.imageSmoothingEnabled = true;
      ctx.globalCompositeOperation = "lighter";
      ctx.drawImage(
        fireCanvas,
        L.fireBaseX - fw * 0.5,
        L.fireBaseY - fh * 0.88,
        fw,
        fh
      );
      ctx.restore();

      drawFlameTongues(L.fireBaseX, L.fireBaseY, L.fireScale, lightLevel);
      drawSparks(L);
      drawMalaHalf(L, true, lightLevel);
      drawSpoonAndGhee(L);
      drawSvahas(L);
    }

    /* Simulation tick */
    function spawnSpark(burst) {
      if (sparks.length > 130) return;
      sparks.push({
        x: (Math.random() - 0.5) * (burst ? 0.24 : 0.34),
        y: -(0.04 + Math.random() * (burst ? 0.16 : 0.42)),
        vx: (Math.random() - 0.5) * (burst ? 0.46 : 0.18),
        vy: -(burst ? 0.48 + Math.random() * 0.68 : 0.24 + Math.random() * 0.46),
        life: 0,
        maxLife: 0.85 + Math.random() * (burst ? 1.15 : 0.9),
        size: 1.2 + Math.random() * (burst ? 2.4 : 1.7),
        phase: Math.random() * Math.PI * 2
      });
    }

    function step(dt) {
      simTime += dt;

      // Energy decay
      var targetComplete = isComplete ? 1 : 0;
      completeAnim = lerp(completeAnim, targetComplete, dt * 1.4);
      energy = Math.max(0, energy - dt * (0.48 + energy * 0.22));
      flash = Math.max(0, flash - dt * 2.4);

      // Modulate crackling fire audio filter & volume with live flame energy
      if (audio.enabled && audio.ctx && audio.roarFilter && audio.roarGain) {
        var now = audio.ctx.currentTime;
        var cutoff = 310 + energy * 240 + flash * 320 + completeAnim * 120;
        var vol = clamp(0.32 + energy * 0.14 + flash * 0.18, 0.28, 0.72);
        audio.roarFilter.frequency.setTargetAtTime(cutoff, now, 0.08);
        audio.roarGain.gain.setTargetAtTime(vol, now, 0.08);
      }

      // Update spoon & ghee stream
      if (spoon.active) {
        spoon.t += dt;
        if (spoon.phase === "entering" && spoon.t >= 0.34) {
          spoon.phase = "pouring";
          spoon.t = 0;
          spoon.dropTimer = 0;
        } else if (spoon.phase === "pouring") {
          spoon.dropTimer += dt;
          if (spoon.dropTimer > 0.065) {
            spoon.dropTimer = 0;
            gheeDrops.push({
              x: 0.11 + (Math.random() - 0.5) * 0.03,
              y: -0.76,
              vy: 0.55,
              r: 2.2 + Math.random() * 1.6,
              alpha: 0.95
            });
          }
          // When ghee first strikes the fire
          if (spoon.t > 0.14 && spoon.t - dt <= 0.14) {
            onGheeHitFire();
          }
          if (spoon.t >= 0.68) {
            spoon.phase = "exiting";
            spoon.t = 0;
          }
        } else if (spoon.phase === "exiting" && spoon.t >= 0.44) {
          spoon.active = false;
          spoon.phase = "idle";
          spoon.t = 0;
        }
      }

      // Update ghee droplets
      for (var di = gheeDrops.length - 1; di >= 0; di--) {
        var d = gheeDrops[di];
        d.vy += 2.6 * dt;
        d.y += d.vy * dt;
        d.x = lerp(d.x, 0, dt * 3.8);
        if (d.y >= -0.02) {
          gheeDrops.splice(di, 1);
        }
      }

      // Spawn ambient sparks
      var sparkRate = 4 + energy * 12 + completeAnim * 8;
      if (Math.random() < sparkRate * dt) spawnSpark(false);

      for (var si = sparks.length - 1; si >= 0; si--) {
        var sp = sparks[si];
        sp.life += dt;
        if (sp.life >= sp.maxLife) {
          sparks.splice(si, 1);
          continue;
        }
        sp.vx += Math.sin(simTime * 5.2 + sp.phase) * 0.35 * dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
        sp.vx *= 1 - dt * 0.9;
      }

      // Spawn & update faint smoke
      if (smoke.length < 18 && Math.random() < dt * 3.2) {
        smoke.push({
          x: (Math.random() - 0.5) * 0.14,
          y: -0.58 - energy * 0.16,
          vx: (Math.random() - 0.5) * 0.06,
          vy: -(0.14 + Math.random() * 0.09),
          radius: 0.09,
          life: 0,
          maxLife: 1.0
        });
      }
      for (var sm = smoke.length - 1; sm >= 0; sm--) {
        var p = smoke[sm];
        p.life += dt * 0.34;
        if (p.life >= 1) {
          smoke.splice(sm, 1);
          continue;
        }
        p.x += (p.vx + Math.sin(simTime * 0.9 + sm) * 0.03) * dt;
        p.y += p.vy * dt;
        p.radius += dt * 0.085;
      }

      // Ripples
      for (var ri = ripples.length - 1; ri >= 0; ri--) {
        ripples[ri].age += dt;
        if (ripples[ri].age >= ripples[ri].maxAge) ripples.splice(ri, 1);
      }

      // Rising "స్వాహా" words
      for (var wi = svahas.length - 1; wi >= 0; wi--) {
        svahas[wi].age += dt;
        if (svahas[wi].age >= svahas[wi].maxAge) svahas.splice(wi, 1);
      }
    }

    function onGheeHitFire() {
      var boost = 0.68 + Math.min(comboStreak, 6) * 0.18;
      energy = clamp(energy + boost, 0, 2.35);
      flash = 1.0;
      ripples.push({ age: 0, maxAge: 0.85 });
      var burstCount = 16 + Math.min(comboStreak * 3, 18);
      for (var i = 0; i < burstCount; i++) spawnSpark(true);
      playAhutiWhoosh();
    }

    /* Main animation loop control */
    var rafId = 0;
    var lastTs = 0;
    var actionAnimUntil = 0; // used when prefers-reduced-motion is active

    function shouldAnimate() {
      if (stopped || !isIntersecting || !isPageVisible) return false;
      if (reducedMotion) {
        return spoon.active || svahas.length > 0 || flash > 0.01 || simTime < actionAnimUntil;
      }
      return true;
    }

    function loop(ts) {
      rafId = 0;
      if (stopped) return;
      if (!lastTs) lastTs = ts;
      var dt = clamp((ts - lastTs) / 1000, 0, 0.05);
      lastTs = ts;

      step(dt);
      render();

      if (shouldAnimate()) {
        rafId = window.requestAnimationFrame(loop);
      } else {
        lastTs = 0;
      }
    }

    function wake() {
      if (stopped || !isIntersecting || !isPageVisible) return;
      if (!rafId && shouldAnimate()) {
        lastTs = 0;
        rafId = window.requestAnimationFrame(loop);
      }
    }

    /* Trigger an ahuti offering (or begin again if 108 completed) */
    function offerAhuti() {
      if (stopped) return;

      if (isComplete) {
        count = 0;
        isComplete = false;
        completeAnim = 0;
        lastBeadPulse = -1;
        energy = 0.15;
        svahas.length = 0;
        updateUI();
        render();
        wake();
        return;
      }

      // Combo logic: rapid offerings make the flame leap noticeably higher
      if (simTime - lastOfferTime < 2.1) {
        comboStreak = Math.min(comboStreak + 1, 7);
      } else {
        comboStreak = 0;
      }
      lastOfferTime = simTime;

      count += 1;
      lastBeadPulse = count - 1;
      lastBeadPulseTime = simTime;

      // Spawn rising sacred word
      svahas.push({
        text: COPY[langCode].svaha,
        age: 0,
        maxAge: 2.05,
        xDrift: (Math.random() - 0.5) * 0.28
      });

      // Start or smoothly re-pour brass spoon
      if (!spoon.active || spoon.phase === "exiting") {
        spoon.active = true;
        spoon.phase = "entering";
        spoon.t = 0;
      } else if (spoon.phase === "pouring") {
        spoon.t = 0.16;
        onGheeHitFire();
      } else if (spoon.phase === "entering") {
        spoon.phase = "pouring";
        spoon.t = 0;
      }

      if (count >= TOTAL_BEADS) {
        isComplete = true;
        energy = 1.95;
        flash = 1.0;
        for (var i = 0; i < 36; i++) spawnSpark(true);
        playTempleBell();
        srEl.textContent = COPY[langCode].announcedComplete;
      } else {
        srEl.textContent = COPY[langCode].announcedOffer.replace("{n}", String(count));
      }

      if (reducedMotion) {
        actionAnimUntil = simTime + 2.2;
      }

      updateUI();
      wake();
    }

    /* Event Handlers */
    function onOfferClick() {
      offerAhuti();
    }

    function onSoundClick() {
      setSoundEnabled(!audio.enabled);
    }

    var pointerStart = null;
    function onCanvasPointerDown(ev) {
      pointerStart = { x: ev.clientX, y: ev.clientY, id: ev.pointerId, t: Date.now() };
    }

    function onCanvasPointerUp(ev) {
      if (!pointerStart || pointerStart.id !== ev.pointerId) return;
      var dist = Math.hypot(ev.clientX - pointerStart.x, ev.clientY - pointerStart.y);
      var elapsed = Date.now() - pointerStart.t;
      pointerStart = null;
      // Only treat deliberate tap/click (not vertical page scroll swipe) as offering
      if (dist < 14 && elapsed < 700) {
        offerAhuti();
      }
    }

    function onCanvasPointerCancel() {
      pointerStart = null;
    }

    function onCanvasKeyDown(ev) {
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault();
        offerAhuti();
      }
    }

    function onVisibilityChange() {
      isPageVisible = !document.hidden;
      if (!isPageVisible) {
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        if (audio.crackleTimer) {
          clearTimeout(audio.crackleTimer);
          audio.crackleTimer = null;
        }
        if (audio.ctx && audio.ctx.state === "running") {
          audio.ctx.suspend().catch(function () {});
        }
      } else {
        if (audio.enabled && audio.ctx && audio.ctx.state === "suspended") {
          audio.ctx.resume().catch(function () {});
          scheduleNextCrackle();
        }
        wake();
      }
    }

    function onReducedMotionChange(ev) {
      reducedMotion = ev.matches;
      if (!reducedMotion) wake();
    }

    offerBtn.addEventListener("click", onOfferClick);
    soundBtn.addEventListener("click", onSoundClick);
    canvas.addEventListener("pointerdown", onCanvasPointerDown);
    canvas.addEventListener("pointerup", onCanvasPointerUp);
    canvas.addEventListener("pointercancel", onCanvasPointerCancel);
    canvas.addEventListener("keydown", onCanvasKeyDown);
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (reducedMotionQuery) {
      if (reducedMotionQuery.addEventListener) {
        reducedMotionQuery.addEventListener("change", onReducedMotionChange);
      } else if (reducedMotionQuery.addListener) {
        reducedMotionQuery.addListener(onReducedMotionChange);
      }
    }

    /* Observers for responsive sizing & offscreen pausing */
    var resizeObserver = null;
    if (typeof ResizeObserver === "function") {
      resizeObserver = new ResizeObserver(function () {
        if (!stopped) resize();
      });
      resizeObserver.observe(stage);
    } else {
      window.addEventListener("resize", resize);
    }

    var intersectionObserver = null;
    if (typeof IntersectionObserver === "function") {
      intersectionObserver = new IntersectionObserver(
        function (entries) {
          if (!entries || !entries.length) return;
          isIntersecting = entries[0].isIntersecting;
          if (!isIntersecting) {
            if (rafId) {
              window.cancelAnimationFrame(rafId);
              rafId = 0;
            }
            if (audio.crackleTimer) {
              clearTimeout(audio.crackleTimer);
              audio.crackleTimer = null;
            }
            if (audio.ctx && audio.ctx.state === "running") {
              audio.ctx.suspend().catch(function () {});
            }
          } else {
            if (audio.enabled && audio.ctx && audio.ctx.state === "suspended") {
              audio.ctx.resume().catch(function () {});
              scheduleNextCrackle();
            }
            wake();
          }
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(root);
    }

    /* Initialize */
    updateUI();
    resize();
    wake();

    return {
      lang: function (l) {
        langCode = l === "en" ? "en" : "te";
        // Update any currently rising Svaha words to the newly chosen language
        for (var i = 0; i < svahas.length; i++) {
          svahas[i].text = COPY[langCode].svaha;
        }
        updateUI();
        render();
      },
      stop: function () {
        stopped = true;
        audio.enabled = false;
        if (rafId) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        if (audio.crackleTimer) {
          clearTimeout(audio.crackleTimer);
          audio.crackleTimer = null;
        }
        if (audio.ctx) {
          audio.ctx.close().catch(function () {});
          audio.ctx = null;
        }
        if (resizeObserver) resizeObserver.disconnect();
        else window.removeEventListener("resize", resize);
        if (intersectionObserver) intersectionObserver.disconnect();

        offerBtn.removeEventListener("click", onOfferClick);
        soundBtn.removeEventListener("click", onSoundClick);
        canvas.removeEventListener("pointerdown", onCanvasPointerDown);
        canvas.removeEventListener("pointerup", onCanvasPointerUp);
        canvas.removeEventListener("pointercancel", onCanvasPointerCancel);
        canvas.removeEventListener("keydown", onCanvasKeyDown);
        document.removeEventListener("visibilitychange", onVisibilityChange);
        if (reducedMotionQuery) {
          if (reducedMotionQuery.removeEventListener) {
            reducedMotionQuery.removeEventListener("change", onReducedMotionChange);
          } else if (reducedMotionQuery.removeListener) {
            reducedMotionQuery.removeListener(onReducedMotionChange);
          }
        }
      }
    };
  };
})();
