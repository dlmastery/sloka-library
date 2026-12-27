(function () {
  "use strict";

  const W = 960;
  const H = 1280;
  const liquids = [
    { te: "నీరు", en: "Water", color: "#b5dce0", shade: "#568d99", light: "#f0ffff", width: 4.5, speed: 1.35, coat: 0, alpha: .66, pitch: 1350 },
    { te: "పాలు", en: "Milk", color: "#fff3d9", shade: "#bac2b6", light: "#fffdf2", width: 7.5, speed: .89, coat: .17, alpha: .83, pitch: 870 },
    { te: "పెరుగు", en: "Curd", color: "#f2dfb7", shade: "#b4a184", light: "#fff7df", width: 11.4, speed: .42, coat: .27, alpha: .88, pitch: 450 },
    { te: "నెయ్యి", en: "Ghee", color: "#e2ad52", shade: "#986021", light: "#fff3b8", width: 6.3, speed: .73, coat: .16, alpha: .79, pitch: 700 },
    { te: "తేనె", en: "Honey", color: "#cb7726", shade: "#753b17", light: "#ffd389", width: 9.8, speed: .28, coat: .22, alpha: .85, pitch: 340 },
    { te: "చందనం", en: "Sandalwood", color: "#d6b389", shade: "#946f50", light: "#ffddb0", width: 8.4, speed: .59, coat: .23, alpha: .81, pitch: 590 }
  ];

  const words = {
    te: {
      title: "అభిషేకం",
      temple: "శ్రీ నాగ అమృత లింగేశ్వర స్వామి",
      guide: "ద్రవాన్ని ఎంచుకోండి. స్వామివారికి అభిషేకం చేయడానికి చిత్రంపై నొక్కి పట్టుకోండి లేదా అడ్డంగా జరపండి.",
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
      title: "Abhishekam",
      temple: "Sri Naga Amruta Lingeshwara",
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
      grid-template-areas:"heading" "stage" "controls"; gap:clamp(15px,3cqi,32px);
      padding:clamp(12px,2.7cqi,36px); border:1px solid #56625a; border-radius:16px;
      background:radial-gradient(ellipse at 92% 0%,#27342d,transparent 63%),#0d1110; }
    .abhi-heading { grid-area:heading; min-width:0; }
    .abhi-title { color:#f5e9ce; overflow-wrap:anywhere; font-size:clamp(30px,5cqi,55px);
      font-weight:650; letter-spacing:-.025em; line-height:1.16; margin:0; }
    .abhi-temple { color:#efca86; font-size:clamp(15px,2cqi,20px); margin:7px 0 0; }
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
      .abhi-layout { grid-template-columns:minmax(0,620px) minmax(248px,1fr);
        grid-template-rows:1fr auto auto 1fr; grid-template-areas:"stage ." "stage heading" "stage controls" "stage ."; }
    }
    @media (forced-colors:active) {
      .abhi-choice[aria-pressed="true"], .abhi-sound[aria-pressed="true"] { border:2px solid Highlight; }
    }
  `;

  // Reference points measured in the 960 × 1280 photograph.
  const cap = [[454, 506], [463, 464], [479, 438], [510, 426], [555, 420],
    [635, 415], [701, 416], [748, 422], [776, 443], [792, 470], [799, 515]];
  const petals = [[497, 433], [514, 382], [537, 345], [562, 353], [580, 290],
    [608, 296], [631, 305], [653, 327], [676, 323], [699, 344], [717, 384], [737, 421]];
  const edges = [[440, 470, 778], [500, 454, 798], [640, 456, 795],
    [770, 462, 788], [915, 467, 783], [974, 476, 769], [1012, 510, 740], [1026, 601, 666]];

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const mix = (a, b, t) => a + (b - a) * t;
  const random = (a, b) => mix(a, b, Math.random());

  function sample(points, x, column) {
    for (let i = 1; i < points.length; i++) {
      if (x <= points[i][0]) {
        const a = points[i - 1];
        const b = points[i];
        return mix(a[column], b[column], clamp((x - a[0]) / (b[0] - a[0]), 0, 1));
      }
    }
    return points[points.length - 1][column];
  }

  function makeBasin() {
    const path = new Path2D();
    path.moveTo(196, 1075);
    path.bezierCurveTo(197, 917, 342, 813, 477, 789);
    path.bezierCurveTo(550, 773, 711, 768, 795, 800);
    path.bezierCurveTo(861, 815, 904, 870, 983, 857);
    path.lineTo(987, 1127);
    path.bezierCurveTo(884, 1221, 770, 1252, 607, 1255);
    path.bezierCurveTo(384, 1261, 208, 1208, 196, 1075);
    path.closePath();
    return path;
  }

  window.ABHISHEKAM = function (host, opts) {
    opts = opts || {};
    const doc = host.ownerDocument;
    const win = doc.defaultView;
    let language = opts.lang === "en" ? "en" : "te";
    let selected = 0;
    let stopped = false;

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
    const heading = element("header", "abhi-heading", layout);
    const title = element("h2", "abhi-title", heading);
    const temple = element("p", "abhi-temple", heading);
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
      timedPour = 3;
      statusKey = "";
      status.textContent = "";
      wake();
    });
    const wash = button("abhi-wash", actions, rinse);
    const sound = button("abhi-sound", actions, toggleSound);
    const status = element("p", "abhi-hidden", controls);
    status.setAttribute("role", "status");

    const ctx = canvas.getContext("2d");
    const photoCtx = photoCanvas.getContext("2d", { alpha: false });
    const film = doc.createElement("canvas");
    film.width = W / 2;
    film.height = H / 2;
    const filmCtx = film.getContext("2d");
    filmCtx.setTransform(.5, 0, 0, .5, 0, 0);
    filmCtx.lineCap = "round";
    const basinMask = makeBasin();
    const photo = new win.Image();
    let photoReady = false;
    let size = null;
    let statusKey = "";
    const jets = [];
    const splashes = [];
    const runs = [];
    const drains = [];
    const rings = [];
    const pool = liquids.map(() => 0);
    let age = 0;
    let coatLife = 0;
    let fadeClock = 0;
    let timedPour = 0;
    let tapPour = 0;
    let tapX = 624;
    let nozzleX = 624;
    let aimX = 624;
    let emitter = 0;
    let impactIndex = 0;
    let gesture = null;
    let intersecting = !("IntersectionObserver" in win);
    let frame = 0;
    let previous = 0;
    let lastRender = 0;
    let motionBudget = 0;
    let audio = null;
    let soundOn = false;
    let audioFailed = false;
    let audioLevel = -1;
    let audioKind = -1;
    const motion = win.matchMedia("(prefers-reduced-motion: reduce)");

    function updateSelection() {
      offeringButtons.forEach((node, index) => {
        node.setAttribute("aria-pressed", String(index === selected));
      });
    }

    function updateSoundLabel() {
      const copy = words[language];
      sound.textContent = audioFailed ? copy.unavailable : soundOn ? copy.on : copy.off;
      sound.setAttribute("aria-label", audioFailed ? copy.unavailable : copy.sound);
      sound.setAttribute("aria-pressed", String(soundOn));
      sound.disabled = audioFailed;
    }

    function lang(next) {
      if (stopped || (next !== "te" && next !== "en")) return;
      language = next;
      root.lang = next;
      const copy = words[next];
      title.textContent = copy.title;
      temple.textContent = copy.temple;
      guide.textContent = copy.guide;
      stage.setAttribute("aria-label", copy.image);
      legend.textContent = copy.select;
      labels.forEach((node, index) => { node.textContent = liquids[index][next]; });
      pour.textContent = copy.pour;
      wash.textContent = copy.wash;
      error.textContent = copy.failed;
      status.textContent = statusKey ? copy[statusKey] : "";
      updateSoundLabel();
    }

    function resize() {
      if (stopped) return;
      const width = stage.clientWidth;
      const height = stage.clientHeight;
      if (!width || !height) return;
      const dpr = Math.min(2, win.devicePixelRatio || 1);
      const pixelsX = Math.round(width * dpr);
      const pixelsY = Math.round(height * dpr);
      if (size && size.width === width && size.height === height &&
          canvas.width === pixelsX && canvas.height === pixelsY) return;
      canvas.width = photoCanvas.width = pixelsX;
      canvas.height = photoCanvas.height = pixelsY;
      const scale = Math.max(width / W, height / H);
      size = {
        width, height, scale,
        x: clamp(width * .59 - 624 * scale, width - W * scale, 0),
        y: clamp(height * .54 - 670 * scale, height - H * scale, 0),
        dx: pixelsX / width,
        dy: pixelsY / height
      };
      drawPhoto();
      render();
      wake();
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

    function landing(x) {
      if (x < cap[0][0] || x > cap[cap.length - 1][0]) return Infinity;
      const stone = sample(cap, x, 1);
      if (x < petals[0][0] || x > petals[petals.length - 1][0]) return stone;
      return Math.min(stone, sample(petals, x, 1));
    }

    function foot(x) {
      const u = clamp((x - 625) / 165, -1, 1);
      return 965 + 60 * Math.sqrt(1 - u * u);
    }

    function bottom(x) {
      const u = (x - 640) / 433;
      return 1036 + 116 * Math.sqrt(Math.max(0, 1 - u * u)) + .037 * (x - 640);
    }

    function addRipple(x, y, kind, strength) {
      if (rings.length < 24 && x > 208 && x < W && y > 800 && y < 1235) {
        rings.push({ x, y, kind, strength, t: 0 });
      }
    }

    function deposit(x, y, kind, strength) {
      pool[kind] = Math.min(1, pool[kind] + .075 * strength);
      addRipple(x, y, kind, strength);
      if (drains.length >= 22) return;
      if (x > 875 && y < 970) return;
      const reach = clamp((955 - x) / 440, .12, 1.65);
      const bend = Math.min(1183, y + 92 * reach + random(6, 24));
      drains.push({
        kind, t: 0, strength, trail: [],
        route: [[x, y], [mix(x, 957, .26), bend],
          [Math.max(869, mix(x, 957, .70)), mix(bend, 865, .47)], [980, 860 + random(-6, 11)]]
      });
    }

    function addSplash(x, y, kind, force) {
      const n = kind === 2 || kind === 4 ? 2 : 4;
      for (let i = 0; i < n && splashes.length < 64; i++) {
        splashes.push({ x, y: y - 1, px: x, py: y, kind,
          vx: random(-235, 235) * force, vy: -random(68, 285) * force,
          radius: random(.9, 3.8), life: random(.23, .68) });
      }
    }

    function addRun(x, y, kind) {
      const liquid = liquids[kind];
      const near = runs.find(run => run.kind === kind && Math.abs(run.x - x) < liquid.width * 1.35 &&
        Math.abs(run.y - y) < 26);
      if (near) {
        near.mass = Math.min(2.1, near.mass + .22);
        return;
      }
      if (runs.length >= 52) return;
      x = clamp(x, 457, 796);
      const center = x < 624 ? -1 : 1;
      runs.push({ x, y, kind, mass: random(.66, 1.1), phase: random(0, 6.28),
        vx: (center * random(4, 35) + random(-14, 14)) * liquid.speed,
        vy: random(81, 142) * liquid.speed, trail: [{ x, y }], sx: x, sy: y });
    }

    function paintFilm(run, fromX, fromY) {
      if (run.y < 444) return;
      const liquid = liquids[run.kind];
      const floral = ((run.x - 665) / 65) ** 2 + ((run.y - 707) / 76) ** 2 < 1;
      const amount = floral ? .26 : 1;
      if (run.kind === 0 && !coatLife) return;
      filmCtx.globalCompositeOperation = run.kind === 0 ? "destination-out" : "source-over";
      filmCtx.globalAlpha = amount * (run.kind === 0 ? .19 : liquid.coat * .27);
      filmCtx.strokeStyle = liquid.color;
      filmCtx.lineWidth = liquid.width * (run.kind === 0 ? 5 : 1.35 + run.mass * .21);
      filmCtx.beginPath();
      filmCtx.moveTo(fromX, fromY);
      filmCtx.lineTo(run.x, run.y);
      filmCtx.stroke();
      if (run.kind !== 0) coatLife = 22;
      filmCtx.globalAlpha = 1;
      filmCtx.globalCompositeOperation = "source-over";
    }

    function remember(trail, x, y, spacing, count) {
      const last = trail[trail.length - 1];
      if (!last || Math.abs(last.x - x) + Math.abs(last.y - y) >= spacing) {
        trail.push({ x, y });
        if (trail.length > count) trail.shift();
      }
    }

    function feed(dt, x) {
      nozzleX = mix(nozzleX, x, Math.min(1, dt * 26));
      emitter += dt;
      const interval = selected === 4 || selected === 2 ? .016 : .012;
      while (emitter >= interval) {
        emitter -= interval;
        if (jets.length < 80) {
          jets.push({ x: nozzleX + random(-1.5, 1.5), y: 117,
            vx: random(-10, 10), vy: random(255, 310), kind: selected });
        }
      }
    }

    function step(dt) {
      age += dt;
      const held = gesture && gesture.active;
      const emitting = held || timedPour > 0 || tapPour > 0;
      timedPour = Math.max(0, timedPour - dt);
      tapPour = Math.max(0, tapPour - dt);
      if (emitting) {
        feed(dt, held ? aimX : tapPour > 0 ? tapX : 624 + 38 * Math.sin(age * 2.35));
        motionBudget = 1.25;
      } else {
        emitter = 0;
        motionBudget = Math.max(0, motionBudget - dt);
      }
      setAudio(Boolean(emitting), selected);

      for (let i = jets.length - 1; i >= 0; i--) {
        const jet = jets[i];
        const previousY = jet.y;
        jet.vy += 1830 * dt;
        jet.y += jet.vy * dt;
        jet.x += jet.vx * dt;
        const hit = landing(jet.x);
        if (previousY <= hit && jet.y >= hit) {
          if (++impactIndex % 4 === 0) addSplash(jet.x, hit, jet.kind, 1);
          if (impactIndex % 3 === 0) addRun(jet.x + random(-13, 13), hit, jet.kind);
          jets.splice(i, 1);
        } else if (jet.y >= bottom(jet.x) && jet.x >= 205 && jet.x <= 955) {
          if (++impactIndex % 6 === 0) {
            deposit(jet.x, bottom(jet.x), jet.kind, .63);
            addSplash(jet.x, bottom(jet.x), jet.kind, .53);
          }
          jets.splice(i, 1);
        } else if (jet.y > H + 40) {
          jets.splice(i, 1);
        }
      }

      for (let i = splashes.length - 1; i >= 0; i--) {
        const drop = splashes[i];
        drop.px = drop.x;
        drop.py = drop.y;
        drop.vy += 1150 * dt;
        drop.x += drop.vx * dt;
        drop.y += drop.vy * dt;
        drop.life -= dt;
        if (drop.life <= 0) splashes.splice(i, 1);
      }

      for (let i = runs.length - 1; i >= 0; i--) {
        const run = runs[i];
        const liquid = liquids[run.kind];
        const inCrown = run.y < 516;
        const edge = clamp((run.x - 624) / 180, -1, 1);
        const drift = Math.sin(run.y * .034 + run.phase) * 39 + Math.sin(run.y * .015 + run.phase) * 29;
        run.vx += ((drift + edge * (inCrown ? 81 : 12)) * liquid.speed - run.vx) * dt * 5;
        const speed = (inCrown ? 224 : 505) * liquid.speed * (.83 + run.mass * .17);
        run.vy += (speed - run.vy) * dt * (inCrown ? 2.7 : 3.4);
        run.y += run.vy * dt;
        run.x += run.vx * dt;
        if (!inCrown && run.y < 974) {
          run.x = clamp(run.x, sample(edges, run.y, 1) + 3, sample(edges, run.y, 2) - 3);
        }
        if (Math.abs(run.y - run.sy) >= 8) {
          paintFilm(run, run.sx, run.sy);
          run.sx = run.x;
          run.sy = run.y;
        }
        remember(run.trail, run.x, run.y, 7, 12);
        if (run.y >= foot(run.x)) {
          deposit(run.x, run.y + 6, run.kind, run.mass);
          runs.splice(i, 1);
          continue;
        }
        let joined = false;
        for (let j = 0; j < i; j++) {
          const other = runs[j];
          if (other.kind !== run.kind || Math.abs(run.y - other.y) > 15 ||
              Math.abs(run.x - other.x) > liquid.width * .88) continue;
          other.mass = Math.min(2.35, other.mass + run.mass * .53);
          other.vy = Math.max(other.vy, run.vy);
          runs.splice(i, 1);
          joined = true;
          break;
        }
        if (!joined) run.mass = Math.max(.46, run.mass - dt * .10);
      }

      for (let i = drains.length - 1; i >= 0; i--) {
        const drain = drains[i];
        drain.t += dt * (.26 + liquids[drain.kind].speed * .50);
        if (drain.t >= 1) {
          drains.splice(i, 1);
          continue;
        }
        const [a, b, c, d] = drain.route;
        const t = drain.t;
        const v = 1 - t;
        const x = a[0] * v ** 3 + 3 * b[0] * v * v * t + 3 * c[0] * v * t * t + d[0] * t ** 3;
        const y = a[1] * v ** 3 + 3 * b[1] * v * v * t + 3 * c[1] * v * t * t + d[1] * t ** 3;
        drain.x = x;
        drain.y = y;
        remember(drain.trail, x, y, 5, 15);
      }
      for (let i = rings.length - 1; i >= 0; i--) {
        rings[i].t += dt;
        if (rings[i].t > .85) rings.splice(i, 1);
      }
      pool.forEach((amount, kind) => {
        const left = amount - dt * (.075 + liquids[kind].speed * .10);
        pool[kind] = Math.max(0, left);
      });

      if (coatLife > 0) {
        coatLife = Math.max(0, coatLife - dt);
        fadeClock += dt;
        if (coatLife === 0) filmCtx.clearRect(0, 0, W, H);
        if (fadeClock >= .10) {
          filmCtx.globalCompositeOperation = "destination-out";
          filmCtx.fillStyle = "rgba(0,0,0," + (1 - Math.exp(-fadeClock * .16)) + ")";
          filmCtx.fillRect(0, 0, W, H);
          filmCtx.globalCompositeOperation = "source-over";
          fadeClock = 0;
        }
      }
    }

    function stroke(path, color, width, alpha) {
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke(path);
      ctx.globalAlpha = 1;
    }

    function ribbon(points, x, y, offset) {
      const path = new Path2D();
      if (!points.length) return path;
      path.moveTo(points[0].x + offset, points[0].y);
      for (let i = 1; i < points.length; i++) {
        const a = points[i - 1];
        const b = points[i];
        path.quadraticCurveTo(a.x + offset, a.y, (a.x + b.x) * .5 + offset, (a.y + b.y) * .5);
      }
      const last = points[points.length - 1];
      path.quadraticCurveTo(last.x + offset, last.y, x + offset, y);
      return path;
    }

    function refraction(run, width) {
      if (!photoReady || run.y < 463 || run.y > 1023 || run.trail.length < 3) return;
      const a = run.trail[Math.max(0, run.trail.length - 6)];
      const top = a.y;
      const x = Math.min(a.x, run.x) - width * 2;
      const w = Math.abs(run.x - a.x) + width * 4;
      const h = run.y - top + 3;
      const edge = Math.max(1.4, width * .45);
      const path = new Path2D();
      path.moveTo(a.x - edge, top);
      path.lineTo(a.x + edge, top);
      path.quadraticCurveTo(run.x + edge, (top + run.y) * .5, run.x + edge, run.y);
      path.lineTo(run.x - edge, run.y);
      path.quadraticCurveTo(run.x - edge, (top + run.y) * .5, a.x - edge, top);
      ctx.save();
      ctx.clip(path);
      ctx.globalAlpha = .61;
      ctx.drawImage(photo, (x + 3) * photo.naturalWidth / W, top * photo.naturalHeight / H,
        w * photo.naturalWidth / W, h * photo.naturalHeight / H, x, top, w, h);
      ctx.restore();
    }

    function render() {
      if (!size || stopped) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      transform(ctx);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      if (coatLife > 0) ctx.drawImage(film, 0, 0, W, H);
      if (drains.length || rings.length || pool.some(Boolean)) {
        ctx.save();
        ctx.clip(basinMask);
        pool.forEach((amount, kind) => {
          if (!amount) return;
          const sheen = new Path2D();
          sheen.moveTo(753, 1115);
          sheen.bezierCurveTo(842, 1107, 867, 867, 973, 865);
          stroke(sheen, liquids[kind].shade, 12 + 19 * amount, .16 * amount);
          stroke(sheen, liquids[kind].light, 2.2, .24 * amount);
        });
        for (const drain of drains) {
          if (!drain.trail.length) continue;
          const liquid = liquids[drain.kind];
          const width = liquid.width * (.47 + .29 * drain.strength) * (1 - drain.t * .46);
          const path = ribbon(drain.trail, drain.x, drain.y, 0);
          stroke(path, liquid.shade, width + 3, .28);
          stroke(path, liquid.color, width, .66 * liquid.alpha);
          stroke(path, liquid.light, width * .27, .45);
        }
        for (const ring of rings) {
          const t = ring.t / .85;
          const radius = 6 + t * (22 + 20 * ring.strength);
          const path = new Path2D();
          path.ellipse(ring.x, ring.y, radius, radius * .35, -.09, .08, Math.PI * 1.82);
          stroke(path, liquids[ring.kind].light, 1.8 - t, .56 * (1 - t) ** 2);
        }
        ctx.restore();
      }

      let refracted = 0;
      for (const run of runs) {
        const liquid = liquids[run.kind];
        const florals = run.y < 459 || (((run.x - 665) / 68) ** 2 + ((run.y - 706) / 78) ** 2 < 1);
        const alpha = liquid.alpha * (florals ? .56 : 1);
        const angle = (run.x - 662) / 108;
        const light = Math.exp(-angle * angle);
        const width = liquid.width * (.49 + .44 * Math.sqrt(run.mass));
        if (run.kind === 0 && refracted++ < 8) refraction(run, width);
        const path = ribbon(run.trail, run.x, run.y, 0);
        stroke(path, liquid.shade, width * 1.4, alpha * .35);
        stroke(path, liquid.color, width, alpha * (run.kind === 0 ? .48 : .83));
        const glint = ribbon(run.trail.slice(-6), run.x, run.y, -width * .19);
        stroke(glint, liquid.light, .7 + width * .20, alpha * (.62 + light * .44));
      }

      const jetPaths = [];
      for (let i = 0; i < jets.length; i++) {
        const jet = jets[i];
        const older = jets[i - 1];
        const path = jetPaths[jet.kind] || (jetPaths[jet.kind] = new Path2D());
        const hit = Math.min(landing(jet.x), jet.x > 205 && jet.x < 955 ? bottom(jet.x) : Infinity);
        path.moveTo(jet.x, Math.max(114, jet.y - jet.vy * .011));
        path.lineTo(jet.x + jet.vx * .005, Math.min(hit, jet.y + jet.vy * .008));
        if (older && older.kind === jet.kind && Math.abs(older.x - jet.x) < 15 &&
            Math.abs(older.y - jet.y) < 31) path.lineTo(older.x, older.y);
      }
      jetPaths.forEach((path, kind) => {
        const liquid = liquids[kind];
        stroke(path, liquid.shade, liquid.width * 2.1, .32);
        stroke(path, liquid.color, liquid.width * 1.58, liquid.alpha * .86);
        stroke(path, liquid.light, liquid.width * .38, .87);
      });
      for (const drop of splashes) {
        const liquid = liquids[drop.kind];
        const path = new Path2D();
        path.moveTo(drop.x, drop.y);
        path.lineTo(mix(drop.x, drop.px, .65), mix(drop.y, drop.py, .65));
        stroke(path, liquid.light, drop.radius, Math.min(.88, drop.life * 3));
      }
    }

    function visible() {
      return intersecting && !doc.hidden;
    }

    function movingLiquid() {
      return jets.length || runs.length || splashes.length || drains.length || rings.length ||
        pool.some(Boolean);
    }

    function needsFrame() {
      if (!visible()) return false;
      if (timedPour > 0 || tapPour > 0 || gesture && gesture.active) return true;
      if (motion.matches) return motionBudget > 0;
      return movingLiquid() || coatLife > 0;
    }

    function wake() {
      if (!stopped && !frame && needsFrame()) frame = win.requestAnimationFrame(tick);
    }

    function tick(now) {
      frame = 0;
      if (stopped || !visible()) { previous = 0; return; }
      if (size && Math.round(size.width * Math.min(2, win.devicePixelRatio || 1)) !== canvas.width) resize();
      const dt = previous ? clamp((now - previous) / 1000, 0, .034) : 1 / 60;
      previous = now;
      const wasMoving = movingLiquid();
      const count = Math.max(1, Math.ceil(dt / (1 / 60)));
      for (let i = 0; i < count; i++) step(dt / count);
      const continuing = needsFrame();
      if (motion.matches && !motionBudget && !continuing) clearTransient();
      if (wasMoving || movingLiquid() || !continuing || now - lastRender >= 100) {
        render();
        lastRender = now;
      }
      if (continuing) wake();
      else previous = 0;
    }

    function clearTransient() {
      jets.length = splashes.length = runs.length = drains.length = rings.length = 0;
      pool.fill(0);
    }

    function rinse() {
      releaseGesture();
      timedPour = tapPour = motionBudget = coatLife = fadeClock = emitter = 0;
      clearTransient();
      filmCtx.clearRect(0, 0, W, H);
      setAudio(false, selected);
      render();
      statusKey = "cleaned";
      status.textContent = words[language].cleaned;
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
      if (!jets.length) nozzleX = aimX;
      try { stage.setPointerCapture(gesture.id); } catch (_) {}
      statusKey = "";
      status.textContent = "";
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
      if (event.type === "pointerup" && visible() && (!gesture.active || !jets.length)) {
        tapX = pointX(event.clientX);
        if (!jets.length) nozzleX = tapX;
        tapPour = .26;
        statusKey = "";
        status.textContent = "";
      }
      releaseGesture();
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
        return { context, noise, filter, gain };
      } catch (error) {
        context.close().catch(() => {});
        throw error;
      }
    }

    function setAudio(emitting, kind) {
      if (!audio) return;
      const level = soundOn && emitting && visible() ? .080 : 0;
      const now = audio.context.currentTime;
      if (level !== audioLevel) {
        audio.gain.gain.setTargetAtTime(level, now, level ? .075 : .055);
        audioLevel = level;
      }
      if (audioKind !== kind) {
        audio.filter.frequency.setTargetAtTime(liquids[kind].pitch, now, .12);
        audioKind = kind;
      }
    }

    function soundFailure() {
      if (stopped) return;
      audioFailed = true;
      soundOn = false;
      setAudio(false, selected);
      updateSoundLabel();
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
      setAudio(Boolean(timedPour || tapPour || gesture && gesture.active), selected);
      updateSoundLabel();
    }

    function visibilityChanged() {
      if (!visible()) {
        releaseGesture();
        if (frame) win.cancelAnimationFrame(frame);
        frame = previous = lastRender = 0;
        setAudio(false, selected);
      } else {
        resize();
        wake();
      }
    }

    function motionChanged() {
      if (motion.matches && !motionBudget && !needsFrame()) {
        clearTransient();
        setAudio(false, selected);
        render();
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
      drawPhoto();
      render();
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
