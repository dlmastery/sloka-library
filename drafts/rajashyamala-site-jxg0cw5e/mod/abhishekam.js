(function () {
  "use strict";

  const W = 960;
  const H = 1280;
  const liquids = [
    { te: "నీరు", en: "Water", color: "#b5dce0", shade: "#527e89", light: "#f2ffff", rgb: [176, 219, 223], width: 39, speed: 600, spread: .215, gloss: .98, alpha: .25, pitch: 1350 },
    { te: "పాలు", en: "Milk", color: "#fff7e7", shade: "#a6b0a4", light: "#fffefa", rgb: [249, 243, 226], width: 48, speed: 485, spread: .222, gloss: .45, alpha: .78, pitch: 870 },
    { te: "పెరుగు", en: "Curd", color: "#f2dfb7", shade: "#a99676", light: "#fff7e4", rgb: [244, 227, 192], width: 57, speed: 301, spread: .186, gloss: .27, alpha: .87, pitch: 450 },
    { te: "నెయ్యి", en: "Ghee", color: "#e4b35c", shade: "#986021", light: "#fff1b5", rgb: [240, 186, 83], width: 44, speed: 396, spread: .193, gloss: .85, alpha: .58, pitch: 700 },
    { te: "తేనె", en: "Honey", color: "#d48632", shade: "#803b10", light: "#ffda8c", rgb: [219, 128, 36], width: 55, speed: 408, spread: .202, gloss: .92, alpha: .73, pitch: 340 },
    { te: "చందనం", en: "Sandal paste water", color: "#d6b389", shade: "#946f50", light: "#ffdfb8", rgb: [223, 186, 142], width: 49, speed: 363, spread: .204, gloss: .39, alpha: .71, pitch: 590 }
  ];

  const words = {
    te: {
      guide: "ద్రవ్యాన్ని ఎంచుకోండి. స్వామివారికి అభిషేకం చేయడానికి చిత్రంపై నొక్కి పట్టుకోండి లేదా అడ్డంగా జరపండి.",
      image: "అభిషేక పానవట్టంలో పూలతో అలంకరించిన శ్రీ నాగ అమృత లింగేశ్వర స్వామి. వెనుక శ్రీ రాజశ్యామల అమ్మవారు.",
      select: "అభిషేక ద్రవ్యం",
      pour: "3 సెకన్లు అభిషేకం",
      wash: "నీటితో శుభ్రం చేయండి",
      sound: "శబ్దం",
      on: "శబ్దం ఉంది",
      off: "శబ్దం లేదు",
      unavailable: "శబ్దం అందుబాటులో లేదు",
      cleaned: "శుభ్రం అయింది.",
      failed: "చిత్రం అందుబాటులో లేదు."
    },
    en: {
      guide: "Choose an offering. Press and hold on the photograph, or slide across it to guide the pour.",
      image: "Sri Naga Amruta Lingeshwara adorned with flowers in the ritual basin, with Sri Rajashyamala behind.",
      select: "Offering",
      pour: "Pour for 3 seconds",
      wash: "Rinse clean",
      sound: "Sound",
      on: "Sound on",
      off: "Sound off",
      unavailable: "Sound unavailable",
      cleaned: "Rinsed clean.",
      failed: "Photograph unavailable."
    }
  };

  const css = `
    .abhi-root, .abhi-root * { box-sizing:border-box; }
    .abhi-root { container-type:inline-size; width:100%; max-width:100%; color:#e6e9e1;
      color-scheme:dark; font-size:15px; line-height:1.55; }
    .abhi-layout { display:grid; grid-template-columns:minmax(0,1fr);
      grid-template-areas:"stage" "controls"; gap:clamp(15px,3cqi,32px);
      padding:clamp(12px,2.7cqi,36px); border:1px solid #56625a; border-radius:16px;
      background:radial-gradient(ellipse at 92% 0%,#27342d,transparent 63%),#0d1110; }
    .abhi-stage { grid-area:stage; position:relative; isolation:isolate; width:100%;
      max-width:620px; aspect-ratio:3 / 4; overflow:hidden; background:#171f1a;
      border:1px solid #c79a4b; border-radius:11px; touch-action:pan-y pinch-zoom;
      box-shadow:0 10px 24px #0008; user-select:none; cursor:crosshair; }
    .abhi-stage::after { content:""; position:absolute; inset:0; pointer-events:none;
      border-radius:inherit; box-shadow:inset 0 0 20px #080e0a30; }
    .abhi-canvas { position:absolute; inset:0; width:100%; height:100%; pointer-events:none; }
    .abhi-error { position:absolute; inset:auto 12px 12px; margin:0; padding:8px 12px;
      border-radius:8px; background:#0d1110; color:#e6e9e1; }
    .abhi-controls { grid-area:controls; min-width:0; }
    .abhi-guide { max-width:50ch; color:#d3dad0; margin:0 0 16px; }
    .abhi-offerings { min-width:0; margin:0; padding:0; border:0; }
    .abhi-legend { color:#efca86; font-weight:650; padding:0; margin-bottom:8px; }
    .abhi-choices { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }
    .abhi-actions { display:flex; flex-wrap:wrap; gap:8px; margin-top:16px; }
    .abhi-button { min-width:0; min-height:44px; margin:0; padding:8px 11px;
      border:1px solid #66746a; border-radius:8px; background:#1b2620; color:#f1f1e9;
      font:inherit; font-size:15px; line-height:1.35; text-align:start; overflow-wrap:anywhere;
      cursor:pointer; touch-action:manipulation; }
    .abhi-button:hover { border-color:#f3b61f; background:#293a2e; }
    .abhi-button:focus-visible { outline:2px solid #fff1c9; outline-offset:2px; }
    .abhi-button:disabled { opacity:.65; cursor:default; }
    .abhi-choice { display:flex; align-items:center; gap:8px; }
    .abhi-choice[aria-pressed="true"], .abhi-sound[aria-pressed="true"] {
      border-color:#e9bb70; background:#412c26; box-shadow:inset 0 0 0 1px #c79a4b; }
    .abhi-swatch { flex:0 0 12px; width:12px; height:12px; border-radius:50%;
      border:1px solid #fffe; box-shadow:0 0 0 1px #0007; }
    .abhi-pour, .abhi-pour:hover { background:#f0c678; border-color:#f3b61f; color:#181a14; font-weight:700; }
    .abhi-pour:hover { background:#ffdb92; }
    .abhi-hidden { position:absolute; width:1px; height:1px; overflow:hidden;
      clip-path:inset(50%); white-space:nowrap; }
    @container (min-width:720px) {
      .abhi-layout { grid-template-columns:minmax(0,620px) minmax(248px,1fr); grid-template-areas:"stage controls";
        align-items:center; }
    }
    @media (forced-colors:active) {
      .abhi-choice[aria-pressed="true"], .abhi-sound[aria-pressed="true"] { border:2px solid Highlight; }
    }
  `;

  // Silhouette and flower line in the 960 × 1280 source photograph.
  const cap = [[454, 506], [463, 464], [479, 438], [510, 426], [555, 420],
    [635, 415], [701, 416], [748, 422], [776, 443], [792, 470], [799, 515]];
  const petals = [[497, 433], [514, 382], [537, 345], [562, 353], [580, 290],
    [608, 296], [631, 305], [653, 327], [676, 323], [699, 344], [717, 384], [737, 421]];
  const edges = [[415, 454, 799], [500, 454, 798], [640, 456, 795], [770, 462, 788],
    [915, 467, 783], [974, 476, 769], [1012, 510, 740], [1026, 601, 666]];
  const cols = 48;
  const rows = 84;
  const top = 415;
  const base = 1026;
  const dy = (base - top) / (rows - 1);
  const filmX = 451;
  const filmY = 414;
  const filmWidth = 352;
  const filmHeight = 615;
  const texWidth = 144;
  const texHeight = 204;
  const startY = -24;
  const launch = 405;
  const gravity = 1610;
  const stepTime = 1 / 60;
  const clamp = (n, min = 0, max = 1) => Math.max(min, Math.min(max, n));
  const mix = (a, b, t) => a + (b - a) * t;
  const random = (a, b) => mix(a, b, Math.random());

  function sample(points, x, column) {
    for (let i = 1; i < points.length; i++) {
      if (x <= points[i][0]) {
        const a = points[i - 1];
        const b = points[i];
        return mix(a[column], b[column], clamp((x - a[0]) / (b[0] - a[0])));
      }
    }
    return points[points.length - 1][column];
  }

  function landing(x) {
    if (x < 454 || x > 799) return Infinity;
    const shoulder = sample(cap, x, 1);
    return x >= 497 && x <= 737 ? Math.min(shoulder, sample(petals, x, 1)) : shoulder;
  }

  function basinFloor(x) {
    const u = (x - 640) / 433;
    return 1036 + 116 * Math.sqrt(Math.max(0, 1 - u * u)) + .037 * (x - 640);
  }

  function basinOutline() {
    const p = new Path2D();
    p.moveTo(196, 1075);
    p.bezierCurveTo(197, 917, 342, 813, 477, 789);
    p.bezierCurveTo(550, 773, 711, 768, 795, 800);
    p.bezierCurveTo(861, 815, 904, 870, 983, 857);
    p.lineTo(987, 1127);
    p.bezierCurveTo(884, 1221, 770, 1252, 607, 1255);
    p.bezierCurveTo(384, 1261, 208, 1208, 196, 1075);
    p.closePath();
    return p;
  }

  function gridSample(grid, i, fx, fy) {
    return mix(mix(grid[i], grid[i + 1], fx), mix(grid[i + cols], grid[i + cols + 1], fx), fy);
  }

  // Map the flat film texture to the unrolled cylinder, compressing it around the sides.
  function mapSurface() {
    const pixels = [];
    for (let row = 0; row < texHeight; row++) {
      const y = filmY + (row + .5) * filmHeight / texHeight;
      const left = sample(edges, y, 1);
      const right = sample(edges, y, 2);
      const half = (right - left) * .5;
      const center = left + half;
      const v = clamp((y - top) / dy, 0, rows - 1.001);
      const iy = Math.floor(v);
      for (let col = 0; col < texWidth; col++) {
        const x = filmX + (col + .5) * filmWidth / texWidth;
        const side = (x - center) / half;
        if (Math.abs(side) >= 1 || y > base) continue;
        const weight = clamp((y - sample(cap, x, 1)) / 9) *
          clamp((half - Math.abs(x - center)) / 5) * clamp((base - y) / 10);
        if (weight <= 0) continue;
        const angle = Math.asin(side);
        const u = (.5 + angle / Math.PI) * (cols - 1);
        const ix = Math.floor(u);
        const flower = ((x - 657) / 60) ** 2 + ((y - 707) / 72) ** 2;
        const upperFlower = ((x - 626) / 108) ** 2 + ((y - 407) / 44) ** 2;
        const floral = 1 - .78 * (1 - clamp((Math.min(flower, upperFlower) - .55) / .70));
        const light = .74 + .28 * Math.cos(angle + .38);
        const texture = Math.sin(u * .98 + y * .019) * Math.sin(u * 1.71 - y * .012);
        const ridge = .48 + .52 * Math.sin(u * 1.25 + 1.5 * Math.sin(y * .015 + u * .25)) ** 4;
        pixels.push({ p: row * texWidth + col, i: iy * cols + ix, fx: u - ix, fy: v - iy,
          weight: weight * floral, light, texture, ridge, depth: clamp((y - 572) / 326) });
      }
    }
    return pixels;
  }

  function makeLayer(liquid) {
    const drift = new Float32Array(cols * rows);
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const u = x / (cols - 1);
        const spread = (u - .5) * 17 * Math.max(0, 1 - y / 24);
        const channels = Math.sin(x * .91 + Math.sin(y * .18 + x * .27) * 1.25);
        drift[y * cols + x] = spread + (2.65 * channels + 1.2 * Math.sin(y * .27 + x * .22)) *
          (.54 + y / rows) * (liquid.speed / 485);
      }
    }
    return {
      liquid, drift, flow: new Float32Array(cols * rows), next: new Float32Array(cols * rows),
      residue: new Float32Array(cols * rows), life: 0, pool: 0, runoff: 0, hitWeight: 0,
      hitX: 0, crown: 0, crownX: 624, crownY: 415
    };
  }

  window.ABHISHEKAM = function (host, opts) {
    opts = opts || {};
    const doc = host.ownerDocument;
    const win = doc.defaultView;
    const motion = win.matchMedia("(prefers-reduced-motion: reduce)");
    const layers = liquids.map(makeLayer);
    const water = layers[0];
    const surface = mapSurface();
    const basin = basinOutline();
    const parcels = [];
    const drops = [];
    const ripples = [];
    let language = opts.lang === "en" ? "en" : "te";
    let selected = 0;
    let stopped = false;
    let size;
    let photoReady = false;
    let photoPixels;
    let photoLight;
    let gesture = null;
    let aimX = 624;
    let nozzleX = 624;
    let tapX = 624;
    let timed = 0;
    let tapped = 0;
    let time = 0;
    let frame = 0;
    let previous = 0;
    let remainder = 0;
    let lastFilm = -Infinity;
    let impactCount = 0;
    let statusKey = "";
    let intersecting = !("IntersectionObserver" in win);
    let audio;
    let soundOn = false;
    let audioFailed = false;

    function element(tag, name, parent) {
      const node = doc.createElement(tag);
      node.className = name;
      parent.appendChild(node);
      return node;
    }

    function button(name, parent, action) {
      const node = element("button", "abhi-button " + name, parent);
      node.type = "button";
      node.addEventListener("click", action);
      return node;
    }

    const root = element("div", "abhi-root", host);
    element("style", "abhi-style", root).textContent = css;
    const layout = element("div", "abhi-layout", root);
    const stage = element("div", "abhi-stage", layout);
    stage.setAttribute("role", "img");
    const photoCanvas = element("canvas", "abhi-canvas", stage);
    const canvas = element("canvas", "abhi-canvas", stage);
    photoCanvas.setAttribute("aria-hidden", "true");
    canvas.setAttribute("aria-hidden", "true");
    const error = element("p", "abhi-error", stage);
    error.hidden = true;
    const controls = element("div", "abhi-controls", layout);
    const guide = element("p", "abhi-guide", controls);
    const field = element("fieldset", "abhi-offerings", controls);
    const legend = element("legend", "abhi-legend", field);
    const choices = element("div", "abhi-choices", field);
    const labels = [];
    const offeringButtons = liquids.map((liquid, index) => {
      const node = button("abhi-choice", choices, () => {
        selected = index;
        updateSelection();
      });
      const swatch = element("span", "abhi-swatch", node);
      swatch.setAttribute("aria-hidden", "true");
      swatch.style.backgroundColor = liquid.color;
      labels.push(element("span", "abhi-choice-label", node));
      return node;
    });
    const actions = element("div", "abhi-actions", controls);
    const pour = button("abhi-pour", actions, () => {
      if (!parcels.length && !(gesture && gesture.active)) nozzleX = 624;
      timed = 3;
      setStatus("");
      wake();
    });
    const wash = button("abhi-wash", actions, rinse);
    const sound = button("abhi-sound", actions, toggleSound);
    const status = element("p", "abhi-hidden", controls);
    status.setAttribute("role", "status");

    const ctx = canvas.getContext("2d");
    const photoCtx = photoCanvas.getContext("2d", { alpha: false });
    const film = doc.createElement("canvas");
    film.width = texWidth;
    film.height = texHeight;
    const filmCtx = film.getContext("2d");
    const pixels = filmCtx.createImageData(texWidth, texHeight);
    const photo = new win.Image();

    function setStatus(key) {
      statusKey = key;
      status.textContent = key ? words[language][key] : "";
    }

    function updateSelection() {
      offeringButtons.forEach((node, index) => {
        node.setAttribute("aria-pressed", String(index === selected));
      });
    }

    function updateSound() {
      const copy = words[language];
      sound.textContent = audioFailed ? copy.unavailable : soundOn ? copy.on : copy.off;
      sound.setAttribute("aria-pressed", String(soundOn));
      sound.disabled = audioFailed;
    }

    function lang(next) {
      if (stopped || (next !== "te" && next !== "en")) return;
      language = next;
      root.lang = next;
      const copy = words[next];
      stage.setAttribute("aria-label", copy.image);
      guide.textContent = copy.guide;
      legend.textContent = copy.select;
      labels.forEach((node, index) => { node.textContent = liquids[index][next]; });
      pour.textContent = copy.pour;
      wash.textContent = copy.wash;
      error.textContent = copy.failed;
      setStatus(statusKey);
      updateSound();
    }

    function transform(context) {
      context.setTransform(size.scale * size.dx, 0, 0, size.scale * size.dy,
        size.x * size.dx, size.y * size.dy);
    }

    function drawPhoto() {
      if (!size) return;
      photoCtx.setTransform(1, 0, 0, 1, 0, 0);
      photoCtx.fillStyle = "#171f1a";
      photoCtx.fillRect(0, 0, photoCanvas.width, photoCanvas.height);
      if (photoReady) {
        transform(photoCtx);
        photoCtx.drawImage(photo, 0, 0, W, H);
      }
    }

    function readStone() {
      const image = doc.createElement("canvas");
      image.width = texWidth;
      image.height = texHeight;
      const reader = image.getContext("2d", { willReadFrequently: true });
      try {
        reader.drawImage(photo, filmX * photo.naturalWidth / W, filmY * photo.naturalHeight / H,
          filmWidth * photo.naturalWidth / W, filmHeight * photo.naturalHeight / H,
          0, 0, texWidth, texHeight);
        photoPixels = reader.getImageData(0, 0, texWidth, texHeight).data;
        photoLight = new Float32Array(texWidth * texHeight);
        for (let p = 0; p < photoLight.length; p++) {
          const at = p * 4;
          photoLight[p] = photoPixels[at] * .21 + photoPixels[at + 1] * .72 + photoPixels[at + 2] * .07;
        }
      } catch (_) {
        // A cross-origin photograph can be drawn, even when its pixels cannot be sampled.
      }
    }

    function resize() {
      if (stopped) return;
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (!width || !height) return;
      const dpr = Math.min(2, win.devicePixelRatio || 1);
      const px = Math.round(width * dpr);
      const py = Math.round(height * dpr);
      if (size && width === size.width && height === size.height &&
          px === canvas.width && py === canvas.height) return;
      canvas.width = photoCanvas.width = px;
      canvas.height = photoCanvas.height = py;
      const scale = Math.max(width / W, height / H);
      size = {
        width, height, scale, dx: px / width, dy: py / height,
        x: clamp(width * .59 - 624 * scale, width - W * scale, 0),
        y: clamp(height * .54 - 670 * scale, height - H * scale, 0)
      };
      drawPhoto();
      render();
    }

    function impact(x, y, kind, onStone, velocity) {
      const layer = layers[kind];
      if (onStone) {
        layer.hitWeight++;
        layer.hitX += x;
        const amount = layer.crown ? .32 : 1;
        layer.crownX = mix(layer.crownX, x, amount);
        layer.crownY = mix(layer.crownY, y, amount);
        layer.crown = Math.min(1, layer.crown + .38);
      } else if (x > 208 && x < 958) {
        layer.pool = Math.min(1, layer.pool + .063);
        if (impactCount % 21 === 0) ripple(x, y, kind, .55);
      }
      if (++impactCount % 5 || drops.length >= 62) return;
      const sticky = kind === 2 || kind === 4;
      const force = Math.min(1.15, velocity / 910) * (onStone ? 1 : .70) * (sticky ? .68 : 1);
      for (let i = 0; i < (sticky ? 2 : 3); i++) {
        const side = i % 2 ? -1 : 1;
        drops.push({ x: x + random(-9, 9), y, vx: side * random(49, 224) * force,
          vy: -random(85, 273) * force, kind, r: random(1.7, sticky ? 5.8 : 4.6),
          age: 0, life: random(.19, .49) });
      }
    }

    function ripple(x, y, kind, strength) {
      if (ripples.length < 16) ripples.push({ x, y, kind, strength, age: 0 });
    }

    function stepStream(dt, emitting, target) {
      if (emitting) {
        const from = nozzleX;
        nozzleX = mix(from, target, 1 - Math.exp(-dt * 23));
        for (let i = 1; i <= 2; i++) {
          const born = time - dt + dt * i / 2;
          parcels.push({
            x: mix(from, nozzleX, i / 2), born, kind: selected, y: startY, px: nozzleX,
            hit: false
          });
        }
      }
      for (let i = parcels.length - 1; i >= 0; i--) {
        const p = parcels[i];
        if (p.hit) {
          parcels.splice(i, 1);
          continue;
        }
        const age = time - p.born;
        p.px = p.x + Math.min(1, age * 4) *
          (4.7 * Math.sin(p.born * 14 + age * 10) + 2.1 * Math.sin(p.born * 25));
        const y = startY + launch * age + .5 * gravity * age * age;
        const stone = landing(p.px);
        const inBasin = p.px > 208 && p.px < 958;
        const floor = inBasin ? basinFloor(p.px) : H + 65;
        const stopY = Math.min(stone, floor);
        if (y >= stopY) {
          p.y = stopY;
          p.hit = true;
          if (stone < floor || inBasin) impact(p.px, stopY, p.kind, stone < floor, launch + gravity * age);
        } else {
          p.y = y;
        }
      }
    }

    function advanceFilm(layer, dt) {
      const { liquid, flow, next, residue, drift } = layer;
      const rinsing = layer !== water && water.life > 0;
      const input = layer.hitWeight;
      if (input) layer.life = layer === water ? 3.7 : 8.4;
      else layer.life = Math.max(0, layer.life - dt);
      if (!layer.life) {
        flow.fill(0);
        residue.fill(0);
        layer.runoff = 0;
        return;
      }

      const fall = liquid.speed * dt / dy;
      const dry = Math.exp(-dt * (layer === water ? .84 : .50));
      const adhere = 1 - Math.exp(-dt * (layer === water ? 1.12 : .39));
      const residueLoss = Math.exp(-dt * (layer === water ? .97 : .39));
      let runoff = 0;
      for (let y = rows - 1; y >= 0; y--) {
        const depth = y / (rows - 1);
        const source = Math.max(0, y - fall * (1 - .16 * depth));
        const sy = Math.floor(source);
        const fy = source - sy;
        const row = y * cols;
        for (let x = 0; x < cols; x++) {
          const at = row + x;
          const u = clamp(x - drift[at] * dt, 0, cols - 1.001);
          const ix = Math.floor(u);
          const value = gridSample(flow, sy * cols + ix, u - ix, fy);
          const rinse = rinsing ? Math.max(.25, 1 - dt * 14 * (water.flow[at] + .4 * water.residue[at])) : 1;
          next[at] = value * dry * rinse * (y ? 1 : Math.exp(-dt * 22));
          // The adhering film creeps downward as it thins.
          const above = y ? residue[at - cols] : 0;
          residue[at] = (mix(residue[at], above, dt * (layer === water ? 3.1 : 1.65)) *
            residueLoss + value * adhere) * rinse;
          if (y === rows - 1) runoff += value;
        }
      }

      if (input) {
        const span = layer.hitX / input;
        const center = Math.asin(clamp((span - 626) / 173, -.99, .99)) / Math.PI + .5;
        const shoulder = .24 + .21 * (center - .5);
        const width = liquid.spread;
        for (let x = 0; x < cols; x++) {
          const u = x / (cols - 1);
          const offset = (u - mix(shoulder + .25, center, .79)) / width;
          const supply = Math.exp(-.5 * offset * offset) * (1 + .11 * Math.cos(x * .77 + time * 7));
          next[x] = mix(next[x], 1.26 * supply, Math.min(.89, input * .46));
        }
      }
      layer.flow = next;
      layer.next = flow;
      layer.runoff = runoff / cols;
    }

    function step(dt) {
      time += dt;
      const held = Boolean(gesture && gesture.active);
      const emitting = held || tapped > 0 || timed > 0;
      const target = held ? aimX : tapped > 0 ? tapX : 624 + 20 * Math.sin(time * 2.6);
      tapped = Math.max(0, tapped - dt);
      timed = Math.max(0, timed - dt);
      setAudio(emitting);
      for (const layer of layers) {
        layer.hitWeight = layer.hitX = 0;
        layer.crown = Math.max(0, layer.crown - dt * 4.8);
      }
      stepStream(dt, emitting, target);
      for (const layer of layers) {
        if (layer.life || layer.hitWeight) advanceFilm(layer, dt);
        const dilution = layer === water ? 0 : water.pool * 1.3;
        const drainRate = .47 + layer.liquid.speed / 940 + dilution;
        layer.pool = clamp(layer.pool * Math.exp(-dt * drainRate) + dt * layer.runoff * 5.8);
        if (layer.pool < .003) layer.pool = 0;
      }
      if (Math.floor(time * 12) !== Math.floor((time - dt) * 12)) {
        layers.forEach((layer, kind) => {
          if (layer.runoff > .035) {
            ripple(624 + random(-88, 97), 1021 + random(6, 25), kind, clamp(layer.runoff * 3));
          }
        });
      }
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.age += dt;
        d.vy += 1110 * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.age >= d.life) drops.splice(i, 1);
      }
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].age += dt;
        if (ripples[i].age > .75) ripples.splice(i, 1);
      }
    }

    function shadeFilm() {
      const data = pixels.data;
      data.fill(0);
      const visibleLayers = layers.filter(layer => layer.life);
      if (!visibleLayers.length) return;
      const wave = Math.sin(time * 5.2);
      for (const pixel of surface) {
        const { p, i, fx, fy, weight, light, texture, ridge, depth } = pixel;
        const at = p * 4;
        let red = 0, green = 0, blue = 0, alpha = 0;
        for (const layer of visibleLayers) {
          const { flow, residue, liquid } = layer;
          const moving = gridSample(flow, i, fx, fy);
          const wet = gridSample(residue, i, fx, fy);
          const channels = mix(1, .43 + ridge * .74 + texture * .13, depth);
          const thickness = moving * channels + .66 * wet;
          if (thickness < .011) continue;
          const edge = mix(flow[i + 1] - flow[i], flow[i + cols + 1] - flow[i + cols], fy);
          const grain = texture * (.065 + depth * .095);
          const glint = clamp(.56 * ridge + edge * 3.1 + grain + wave * .055 - .29);
          const gleam = glint * liquid.gloss * clamp(thickness * 1.52);
          const photoShade = photoLight ? .73 + photoLight[p] * .00148 : .98;
          const shade = light * photoShade * (.94 + grain + .095 * channels);
          const strength = clamp(thickness * 1.36);
          const fade = clamp(layer.life / .75);
          let a = (strength * liquid.alpha + (layer === water ? .61 : .22) * gleam) * weight * fade;
          let r = liquid.rgb[0] * shade;
          let g = liquid.rgb[1] * shade;
          let b = liquid.rgb[2] * shade;
          if (layer === water && photoPixels) {
            // Sample across the local film slope to soften and displace the photograph under water.
            const offset = clamp(p + Math.round((edge * 13 + grain * 12) * strength), 0, photoLight.length - 1) * 4;
            r = mix(photoPixels[offset], 208, .08);
            g = mix(photoPixels[offset + 1], 233, .08);
            b = mix(photoPixels[offset + 2], 239, .08);
            a = clamp(a + .22 * strength * weight * fade);
          }
          const specular = (layer === water ? .91 : .72) * gleam;
          red = mix(red, mix(r, 255, specular) * 1, a);
          green = mix(green, mix(g, 255, specular), a);
          blue = mix(blue, mix(b, layer === water ? 255 : 236, specular), a);
          alpha = mix(alpha, 1, a);
        }
        if (alpha > .002) {
          data[at] = red / alpha;
          data[at + 1] = green / alpha;
          data[at + 2] = blue / alpha;
          data[at + 3] = alpha * 255;
        }
      }
      filmCtx.putImageData(pixels, 0, 0);
    }

    function drawBasin() {
      if (!ripples.length && !layers.some(layer => layer.pool)) return;
      ctx.save();
      ctx.clip(basin);
      for (const layer of layers) {
        if (!layer.pool) continue;
        const { liquid, pool } = layer;
        const wave = Math.sin(time * (2.1 + liquid.speed / 255));
        const glaze = ctx.createRadialGradient(623, 1078, 14, 646, 1105, 301);
        glaze.addColorStop(0, liquid.light);
        glaze.addColorStop(.52, liquid.color);
        glaze.addColorStop(.83, liquid.shade);
        glaze.addColorStop(1, liquid.shade + "00");
        ctx.filter = 'blur(10px)'; ctx.globalAlpha = Math.sqrt(pool) * (layer === water ? .2 : liquid.alpha * .72);
        ctx.fillStyle = glaze;
        ctx.beginPath();
        ctx.moveTo(478, 987);
        ctx.bezierCurveTo(493, 1032, 550, 1043, 625, 1041);
        ctx.bezierCurveTo(749, 1039, 785, 1014, 800, 974);
        ctx.bezierCurveTo(833, 944, 868, 944, 884, 922);
        ctx.bezierCurveTo(900, 892, 913, 867, 959, 865);
        ctx.lineTo(969, 883);
        ctx.bezierCurveTo(899, 883, 909, 991, 878, 1019);
        ctx.bezierCurveTo(852, 1088, 831, 1175, 692, 1193 + wave * 4);
        ctx.bezierCurveTo(552, 1210, 407, 1185, 395, 1113);
        ctx.bezierCurveTo(385, 1074, 423, 1022, 478, 987);
        ctx.fill();

        const out = ctx.createLinearGradient(800, 1027, 937, 880);
        out.addColorStop(0, liquid.color + "00");
        out.addColorStop(.35, liquid.color);
        out.addColorStop(.86, liquid.light);
        out.addColorStop(1, liquid.color);
        ctx.fillStyle = out;
        ctx.filter = 'blur(6px)'; ctx.globalAlpha = Math.sqrt(pool) * (layer === water ? .36 : .62);
        ctx.beginPath();
        const swell = 10 + pool * 22;
        ctx.moveTo(737, 1082);
        ctx.bezierCurveTo(866, 1071 + swell, 858, 861 + swell, 962, 865 - swell * .09);
        ctx.lineTo(962, 879 + swell * .19);
        ctx.bezierCurveTo(880, 876 + swell, 879, 1135 + swell, 737, 1107);
        ctx.fill();

        ctx.strokeStyle = liquid.light;
        ctx.filter = 'none'; ctx.globalAlpha = pool * .4;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(800, 1084 + wave * 3);
        ctx.bezierCurveTo(894, 1033, 871, 883 + wave * 3, 957, 872);
        ctx.stroke();
      }
      for (const ring of ripples) {
        const t = ring.age / .75;
        const radius = 8 + t * (37 + ring.strength * 23);
        ctx.globalAlpha = (1 - t) ** 2 * (.18 + .41 * ring.strength);
        ctx.strokeStyle = liquids[ring.kind].light;
        ctx.lineWidth = 1.2 + (1 - t) * 1.7;
        ctx.beginPath();
        ctx.ellipse(ring.x, ring.y, radius, radius * .33, -.10, .06, Math.PI * .97);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawCrowns() {
      layers.forEach((layer, kind) => {
        if (!layer.crown) return;
        const { liquid, crownX: x, crownY: y } = layer;
        const sticky = kind === 2 || kind === 4;
        const width = liquid.width * (sticky ? 1.18 : 1.48);
        const rise = sticky ? 18 : 32;
        const crest = ctx.createLinearGradient(x, y - rise, x, y + 20);
        crest.addColorStop(0, liquid.light + "04");
        crest.addColorStop(.37, liquid.light);
        crest.addColorStop(.82, liquid.color);
        crest.addColorStop(1, liquid.color + "00");
        ctx.globalAlpha = layer.crown * (kind === 0 ? .50 : .79);
        ctx.fillStyle = crest;
        ctx.beginPath();
        ctx.moveTo(x - width * .5, y + 11);
        ctx.quadraticCurveTo(x - width * .45, y - rise, x - width * .30, y - rise * .70);
        ctx.quadraticCurveTo(x - width * .18, y + 2, x - 5, y - 4);
        ctx.quadraticCurveTo(x + width * .28, y - 4, x + width * .40, y - rise * (.68 + .10 * Math.sin(time * 29)));
        ctx.quadraticCurveTo(x + width * .49, y - rise * .40, x + width * .52, y + 11);
        ctx.quadraticCurveTo(x, y + 30, x - width * .5, y + 11);
        ctx.fill();
        ctx.globalAlpha = 1;
      });
    }

    function contour(points, offset, fraction, color, opacity) {
      const first = points[0];
      const last = points[points.length - 1];
      const edgeX = (p, side) => p.px + p.rx * (offset + fraction * side);
      const edgeY = (p, side) => p.y + p.ry * (offset + fraction * side);
      ctx.beginPath();
      ctx.moveTo(edgeX(first, -1), edgeY(first, -1));
      for (let i = 1; i < points.length - 1; i++) {
        const a = points[i], b = points[i + 1];
        ctx.quadraticCurveTo(edgeX(a, -1), edgeY(a, -1),
          mix(edgeX(a, -1), edgeX(b, -1), .5), mix(edgeY(a, -1), edgeY(b, -1), .5));
      }
      ctx.lineTo(edgeX(last, -1), edgeY(last, -1));
      ctx.quadraticCurveTo(last.px, last.y + (last.hit ? 4 : 8), edgeX(last, 1), edgeY(last, 1));
      for (let i = points.length - 2; i > 0; i--) {
        const a = points[i], b = points[i - 1];
        ctx.quadraticCurveTo(edgeX(a, 1), edgeY(a, 1),
          mix(edgeX(a, 1), edgeX(b, 1), .5), mix(edgeY(a, 1), edgeY(b, 1), .5));
      }
      ctx.lineTo(edgeX(first, 1), edgeY(first, 1));
      ctx.quadraticCurveTo(first.px, first.y - 6, edgeX(first, -1), edgeY(first, -1));
      ctx.closePath();
      ctx.globalAlpha = opacity;
      ctx.fillStyle = color;
      ctx.fill();
    }

    function drawStream(points, kind) {
      if (points.length < 2) return;
      const liquid = liquids[kind];
      for (let i = 0; i < points.length; i++) {
        const p = points[i];
        const a = points[Math.max(0, i - 1)];
        const b = points[Math.min(points.length - 1, i + 1)];
        const age = time - p.born;
        const narrow = Math.sqrt(launch / (launch + gravity * age));
        const radius = liquid.width * .5 * narrow * (1 + .045 * Math.sin(p.born * 29 + age * 7));
        const dx = b.px - a.px;
        const vertical = Math.max(3, b.y - a.y);
        const tilt = clamp(dx / vertical, -.84, .84);
        p.rx = radius / Math.sqrt(1 + tilt * tilt);
        p.ry = -p.rx * tilt;
      }
      contour(points, 0, 1.04, liquid.shade, kind === 0 ? .23 : .50);
      contour(points, -.015, .92, liquid.color, kind === 0 ? .27 : .84);
      contour(points, -.15, .56, liquid.light, kind === 0 ? .18 : .33);
      contour(points, -.30, .30, liquid.light, .22 + liquid.gloss * .19);
      contour(points, -.36, .12, liquid.light, .44 + liquid.gloss * .29);
      contour(points, .73, .055, liquid.light, .19 + liquid.gloss * .31);
      ctx.globalAlpha = 1;
    }

    function drawAir() {
      let group = [];
      let kind = -1;
      // Parcels are stored oldest first. Trace each stream from nozzle to impact.
      for (let i = parcels.length - 1; i >= 0; i--) {
        const p = parcels[i];
        const last = group[group.length - 1];
        if (last && (kind !== p.kind || last.born - p.born > .025 || last.hit)) {
          drawStream(group, kind);
          group = [];
        }
        group.push(p);
        kind = p.kind;
      }
      drawStream(group, kind);
      for (const d of drops) {
        const liquid = liquids[d.kind];
        const fade = clamp((1 - d.age / d.life) * 2.3);
        ctx.globalAlpha = fade * (d.kind === 0 ? .50 : .93);
        ctx.fillStyle = liquid.color;
        ctx.beginPath();
        ctx.ellipse(d.x, d.y, d.r * .74, d.r * (1 + Math.min(.72, Math.abs(d.vy) / 440)),
          -Math.atan2(d.vx, Math.abs(d.vy) + 33), 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = fade * .9;
        ctx.fillStyle = liquid.light;
        ctx.beginPath();
        ctx.ellipse(d.x - d.r * .19, d.y - d.r * .38, d.r * .29, d.r * .45, .2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function render() {
      if (!size || stopped) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!photoReady) return;
      transform(ctx);
      drawBasin();
      if (layers.some(layer => layer.life)) {
        if (time - lastFilm >= 1 / 31) {
          shadeFilm();
          lastFilm = time;
        }
        ctx.drawImage(film, filmX, filmY, filmWidth, filmHeight);
      }
      drawCrowns();
      drawAir();
    }

    function visible() {
      return intersecting && !doc.hidden && photoReady;
    }

    function directAction() {
      return Boolean(timed > 0 || tapped > 0 || gesture && gesture.active);
    }

    function needsFrame() {
      return visible() && (directAction() || !motion.matches &&
        (parcels.length || drops.length || ripples.length || layers.some(layer => layer.life || layer.pool || layer.crown)));
    }

    function wake() {
      if (!stopped && !frame && needsFrame()) frame = win.requestAnimationFrame(tick);
    }

    function freeze() {
      parcels.length = drops.length = ripples.length = 0;
      for (const layer of layers) layer.crown = 0;
      lastFilm = -Infinity;
      setAudio(false);
      render();
    }

    function tick(now) {
      frame = 0;
      if (stopped || !visible()) return;
      const dt = previous ? clamp((now - previous) / 1000, 0, .05) : stepTime;
      previous = now;
      remainder += dt;
      while (remainder + 1e-8 >= stepTime) {
        if (motion.matches && !directAction()) break;
        step(stepTime);
        remainder = Math.max(0, remainder - stepTime);
      }
      if (size && Math.round(size.width * Math.min(2, win.devicePixelRatio || 1)) !== canvas.width) resize();
      if (motion.matches && !directAction()) freeze();
      else render();
      if (needsFrame()) wake();
      else {
        previous = remainder = 0;
        setAudio(false);
      }
    }

    function rinse() {
      releaseGesture();
      timed = tapped = 0;
      for (const layer of layers) {
        layer.flow.fill(0);
        layer.next.fill(0);
        layer.residue.fill(0);
        layer.life = layer.pool = layer.runoff = 0;
      }
      freeze();
      setStatus("cleaned");
    }

    function pointX(clientX) {
      if (!size) return 624;
      const rect = canvas.getBoundingClientRect();
      const x = (clientX - rect.left) * size.width / (rect.width || size.width);
      return clamp((x - size.x) / size.scale, 0, W);
    }

    function claim() {
      if (!gesture || gesture.active || !visible()) return;
      win.clearTimeout(gesture.timer);
      gesture.active = true;
      if (!parcels.length) nozzleX = aimX;
      try { stage.setPointerCapture(gesture.id); } catch (_) {}
      setStatus("");
      wake();
    }

    function pointerDown(event) {
      if (gesture || !event.isPrimary || event.button !== 0 || !visible()) return;
      aimX = pointX(event.clientX);
      gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, active: false, timer: 0 };
      if (event.pointerType === "touch") gesture.timer = win.setTimeout(claim, 135);
      else claim();
    }

    function pointerMove(event) {
      if (!gesture || gesture.id !== event.pointerId) return;
      aimX = pointX(event.clientX);
      if (gesture.active) return;
      const dx = Math.abs(event.clientX - gesture.x);
      const dy = Math.abs(event.clientY - gesture.y);
      if (dy > 9 && dy > dx) releaseGesture();
      else if (dx > 8 && dx > dy * 1.18) claim();
    }

    function releaseGesture() {
      if (!gesture) return;
      const id = gesture.id;
      win.clearTimeout(gesture.timer);
      gesture = null;
      try {
        if (stage.hasPointerCapture(id)) stage.releasePointerCapture(id);
      } catch (_) {}
    }

    function pointerEnd(event) {
      if (!gesture || gesture.id !== event.pointerId) return;
      if (event.type === "pointerup" && visible() && (!gesture.active || !parcels.length)) {
        tapX = pointX(event.clientX);
        if (!parcels.length) nozzleX = tapX;
        tapped = motion.matches ? .78 : .24;
        setStatus("");
      }
      releaseGesture();
      if (motion.matches && !directAction()) freeze();
      wake();
    }

    function createSound() {
      const Audio = win.AudioContext || win.webkitAudioContext;
      if (!Audio) throw new Error();
      const context = new Audio();
      try {
        const length = context.sampleRate * 2;
        const buffer = context.createBuffer(1, length, context.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < length; i++) data[i] = random(-1, 1);
        const noise = context.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;
        const filter = context.createBiquadFilter();
        filter.type = "bandpass";
        filter.Q.value = .63;
        const low = context.createBiquadFilter();
        low.type = "lowpass";
        low.frequency.value = 2300;
        const gain = context.createGain();
        gain.gain.value = 0;
        noise.connect(filter);
        filter.connect(low);
        low.connect(gain);
        gain.connect(context.destination);
        noise.start();
        return { context, noise, filter, gain, level: -1, kind: -1 };
      } catch (error) {
        context.close().catch(() => {});
        throw error;
      }
    }

    function setAudio(emitting) {
      if (!audio) return;
      const level = soundOn && emitting && visible() ? .080 : 0;
      const now = audio.context.currentTime;
      if (level !== audio.level) {
        audio.gain.gain.setTargetAtTime(level, now, level ? .075 : .055);
        audio.level = level;
      }
      if (selected !== audio.kind) {
        audio.filter.frequency.setTargetAtTime(liquids[selected].pitch, now, .12);
        audio.kind = selected;
      }
    }

    function soundFailure() {
      if (stopped) return;
      audioFailed = true;
      soundOn = false;
      setAudio(false);
      updateSound();
    }

    function toggleSound() {
      soundOn = !soundOn;
      if (soundOn) {
        try {
          if (!audio) audio = createSound();
          audio.context.resume().catch(soundFailure);
        } catch (_) {
          soundFailure();
          return;
        }
      }
      setAudio(directAction());
      updateSound();
    }

    function visibilityChanged() {
      if (!visible()) {
        releaseGesture();
        if (frame) win.cancelAnimationFrame(frame);
        frame = previous = remainder = 0;
        setAudio(false);
        if (motion.matches && !directAction()) freeze();
      } else {
        resize();
        wake();
      }
    }

    function motionChanged() {
      if (motion.matches && !directAction()) {
        if (frame) win.cancelAnimationFrame(frame);
        frame = previous = remainder = 0;
        freeze();
      }
      wake();
    }

    const resizeObserver = "ResizeObserver" in win ? new win.ResizeObserver(resize) : null;
    const intersectionObserver = "IntersectionObserver" in win ? new win.IntersectionObserver(entries => {
      if (stopped) return;
      intersecting = entries[entries.length - 1].isIntersecting;
      visibilityChanged();
    }) : null;
    if (resizeObserver) resizeObserver.observe(stage);
    if (intersectionObserver) intersectionObserver.observe(stage);
    win.addEventListener("resize", resize);
    doc.addEventListener("visibilitychange", visibilityChanged);
    if (motion.addEventListener) motion.addEventListener("change", motionChanged);
    else motion.addListener(motionChanged);
    stage.addEventListener("pointerdown", pointerDown);
    stage.addEventListener("pointermove", pointerMove);
    stage.addEventListener("pointerup", pointerEnd);
    stage.addEventListener("pointercancel", pointerEnd);
    stage.addEventListener("lostpointercapture", pointerEnd);
    stage.addEventListener("contextmenu", event => {
      if (gesture && gesture.active) event.preventDefault();
    });
    photo.onload = () => {
      if (stopped) return;
      photoReady = true;
      readStone();
      drawPhoto();
      render();
      wake();
    };
    photo.onerror = () => { if (!stopped) error.hidden = false; };
    if (opts.img) photo.src = opts.img;
    else error.hidden = false;
    lang(language);
    updateSelection();
    resize();

    function stop() {
      if (stopped) return;
      stopped = true;
      releaseGesture();
      if (frame) win.cancelAnimationFrame(frame);
      if (resizeObserver) resizeObserver.disconnect();
      if (intersectionObserver) intersectionObserver.disconnect();
      win.removeEventListener("resize", resize);
      doc.removeEventListener("visibilitychange", visibilityChanged);
      if (motion.removeEventListener) motion.removeEventListener("change", motionChanged);
      else motion.removeListener(motionChanged);
      photo.onload = photo.onerror = null;
      if (audio) {
        audio.noise.stop();
        audio.context.close().catch(() => {});
      }
      root.remove();
    }

    return { lang, stop };
  };
})();
