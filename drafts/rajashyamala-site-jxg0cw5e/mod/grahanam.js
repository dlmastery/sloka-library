/* Grahanam — five eclipses of 2027, for the Matangi Rajashyamala temple site.
   One file. No libraries, no network. window.GRAHANAM(host, opts) -> {lang, stop}. */
(function () {
  "use strict";

  var SEQ = 0;

  /* Angular sizes at the Moon, arcminutes. Penumbra and umbra follow from
     the Sun's disc (16') seen behind the Earth (57' as seen from the Moon). */
  var R_MOON = 15.5;
  var R_SUN_AM = 16;
  var R_EARTH_AM = 57;
  var R_PEN = R_EARTH_AM + R_SUN_AM; /* 73 */
  var TOT_MIN = 6 + 20 / 60;
  var RM_TOTAL = 1.08; /* Moon/Sun diameters on 2 Aug 2027; overhang only, not printed */
  var RM_RING = 0.93;

  var penSample = null;

  function clamp(v, a, b) {
    return v < a ? a : v > b ? b : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerp3(a, b, t) {
    return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
  }

  function rgb(c) {
    return "rgb(" + (c[0] | 0) + "," + (c[1] | 0) + "," + (c[2] | 0) + ")";
  }

  function rgba(c, a) {
    return "rgba(" + (c[0] | 0) + "," + (c[1] | 0) + "," + (c[2] | 0) + "," + a + ")";
  }

  function pad2(n) {
    n = n | 0;
    return (n < 10 ? "0" : "") + n;
  }

  function fmtClock(mins) {
    mins = ((mins % 1440) + 1440) % 1440;
    var h = Math.floor(mins / 60);
    var m = Math.floor(mins - h * 60 + 1e-6);
    return pad2(h) + ":" + pad2(m);
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* Limb-darkened fraction of sunlight still visible. rm, d in solar radii. */
  var lightCache = {};
  function solarLight(rm, d) {
    if (d >= 1 + rm) return 1;
    if (rm > 1 && d <= rm - 1) return 0;
    var key = (Math.round(rm * 1000) + ":" + Math.round(d * 800));
    var hit = lightCache[key];
    if (hit != null) return hit;
    var u1 = 0.56;
    var u2 = 0.15;
    var N = 34;
    var light = 0;
    var total = 0;
    var iy, ix, y, x, rr, mu, I, dx, dy;
    for (iy = 0; iy < N; iy++) {
      y = ((iy + 0.5) / N) * 2 - 1;
      for (ix = 0; ix < N; ix++) {
        x = ((ix + 0.5) / N) * 2 - 1;
        rr = x * x + y * y;
        if (rr > 1) continue;
        mu = Math.sqrt(1 - rr);
        I = 1 - u1 * (1 - mu) - u2 * (1 - mu * mu);
        if (I < 0) I = 0;
        total += I;
        dx = x - d;
        dy = y;
        if (dx * dx + dy * dy >= rm * rm) light += I;
      }
    }
    var val = total > 0 ? light / total : 0;
    lightCache[key] = val;
    return val;
  }

  /* Fraction of the Sun's width covered along the line of centres. */
  function widthFrac(rm, d) {
    if (d >= 1 + rm) return 0;
    if (rm >= 1 && d <= rm - 1) return 1;
    if (rm < 1 && d <= 1 - rm) return rm;
    return (1 + rm - d) / 2;
  }

  /* Half-angle (radians) of the solar limb still uncovered. 0 in totality. */
  function exposedHalf(d, rm) {
    if (rm >= 1 && d <= rm - 1) return 0;
    if (d >= 1 + rm) return Math.PI;
    var cos = (d * d + 1 - rm * rm) / (2 * d);
    cos = clamp(cos, -1, 1);
    return Math.PI - Math.acos(cos);
  }

  function buildPenumbra() {
    var curve = new Float32Array(181);
    var N = 28;
    var u = 0.62;
    var i, rho, x, y, sx, sy, rr, mu, I, light, total, ix, iy;
    for (i = 0; i <= 180; i++) {
      rho = i * 0.5;
      light = 0;
      total = 0;
      for (iy = 0; iy < N; iy++) {
        sy = (((iy + 0.5) / N) * 2 - 1) * R_SUN_AM;
        for (ix = 0; ix < N; ix++) {
          sx = (((ix + 0.5) / N) * 2 - 1) * R_SUN_AM;
          rr = sx * sx + sy * sy;
          if (rr > R_SUN_AM * R_SUN_AM) continue;
          mu = Math.sqrt(1 - rr / (R_SUN_AM * R_SUN_AM));
          I = 1 - u * (1 - mu);
          total += I;
          x = sx - rho;
          y = sy;
          if (x * x + y * y > R_EARTH_AM * R_EARTH_AM) light += I;
        }
      }
      curve[i] = total > 0 ? light / total : 1;
    }
    return function (rho) {
      if (rho <= 0) return curve[0];
      if (rho >= 90) return curve[180];
      var f = rho * 2;
      var k = f | 0;
      var t = f - k;
      if (k >= 180) return curve[180];
      return curve[k] * (1 - t) + curve[k + 1] * t;
    };
  }

  /* The eye reads a penumbral stain far more softly than a light meter.
     Losses under ~2.5% vanish. What remains is a dusky gradient, never a bite. */
  function perceive(physical) {
    var loss = 1 - physical;
    if (loss < 0.025) return 1;
    loss = (loss - 0.025) / 0.975;
    return 1 - loss * 0.38;
  }

  function shadeRgb(fac) {
    var r = 255 * fac;
    var g = 255 * fac;
    var b = 255 * fac * (0.9 + 0.1 * fac);
    return "rgb(" + (r | 0) + "," + (g | 0) + "," + (b | 0) + ")";
  }

  function pathMetrics() {
    var overhang = RM_TOTAL - 1;
    var v = (2 * overhang) / TOT_MIN;
    return { rm: RM_TOTAL, v: v, half: (1 + RM_TOTAL) / v, overhang: overhang };
  }

  var NAR = (function () {
    var rm = RM_TOTAL;
    var mag = 0.35;
    var b = 1 + rm - 2 * mag;
    return {
      rm: rm,
      b: b,
      xEnd: Math.sqrt((1 + rm) * (1 + rm) - b * b),
      t0: 16 * 60 + 1,
      tg: 16 * 60 + 47,
      t1: 17 * 60 + 31
    };
  })();

  /* kind: annular | penumbra | total. Index 3 (2 August) opens first. */
  var ECLIPSES = [
    { kind: "annular", solar: true, vis: false, greatLabel: 21 * 60 + 30 },
    { kind: "penumbra", solar: false, vis: true, mag: 0.93, t0: 2 * 60 + 42, tg: 4 * 60 + 43, t1: 6 * 60 + 43, day: false },
    { kind: "penumbra", solar: false, vis: true, mag: 0.001, t0: 21 * 60 + 27, tg: 21 * 60 + 33, t1: 21 * 60 + 39, day: false },
    { kind: "total", solar: true, vis: true },
    { kind: "penumbra", solar: false, vis: false, mag: 0.55, t0: 10 * 60 + 55, tg: 12 * 60 + 44, t1: 14 * 60 + 33, day: true }
  ];

  var COPY = {
    te: {
      kicker: "రాత్రి నుండి పగలు",
      title: "౨౦౨౭ గ్రహణాలు",
      lead: "ఐదు గ్రహణాలు. సమయాలన్నీ భారత కాలమానం.",
      choose: "గ్రహణాన్ని ఎంచుకోండి",
      dates: ["6 ఫిబ్రవరి", "21 ఫిబ్రవరి", "18 జూలై", "2 ఆగస్టు", "17 ఆగస్టు"],
      kinds: [
        "కంకణాకార సూర్యగ్రహణం",
        "పరిఛాయా చంద్రగ్రహణం",
        "పరిఛాయా చంద్రగ్రహణం",
        "సంపూర్ణ సూర్యగ్రహణం",
        "పరిఛాయా చంద్రగ్రహణం"
      ],
      visYes: "భారతంలో కనిపిస్తుంది",
      visNo: "భారతంలో కనిపించదు",
      play: "నడపండి",
      pause: "ఆపండి",
      slider: "గ్రహణ కాలం",
      fromHere: "నర్సంపేట నుండి",
      inPath: "సంపూర్ణ గ్రహణ మార్గంలో",
      placeHere: "నర్సంపేట",
      placePath: "సంపూర్ణ మార్గం",
      where: "ఈ దృశ్యం ఎక్కడి నుండి",
      first: "మొదటి స్పర్శ",
      last: "చివరి స్పర్శ",
      warn: "సూర్యుణ్ణి తగిన గ్రహణ అద్దాలు లేకుండా ఎప్పుడూ చూడకండి.",
      sutak: "సూతకం, గ్రహణ నియమాల కోసం మీ పురోహితుణ్ణి అడగండి",
      seva: "గ్రహణ శాంతి సేవలు",
      listen: "శబ్దం వినండి",
      silence: "శబ్దం ఆపండి",
      greatest: "గరిష్ఠం",
      partial: "పాక్షికం",
      ring: "కంకణాకారం",
      diamond: "వజ్ర వలయం",
      totality: "సంపూర్ణం",
      shade: "మసకని ఛాయ",
      unnoticed: "కంటికి తెలియదు",
      daytime: "పగలు",
      before: "ముందు",
      after: "తర్వాత",
      mid: "మధ్య సంపూర్ణం",
      midBefore: "మధ్య సంపూర్ణానికి",
      ofTot: "సంపూర్ణం",
      totFull: "6 ని 20 క్ష",
      width: "వెడల్పులో",
      covered: "కప్పబడింది",
      about35: "దాదాపు 35%",
      magWord: "పరిమాణం",
      penMag: "పరిఛాయా పరిమాణం",
      drag: "బింబం కదలడానికి క్రింది పట్టీని జరపండి, లేక ఆకాశంపై అడ్డంగా లాగండి.",
      facts: [
        "6 ఫిబ్రవరి 2027. కంకణాకార సూర్యగ్రహణం. గరిష్ఠం 21:30. మార్గంలో పరిమాణం 0.93 — దక్షిణ అమెరికా, అట్లాంటిక్, పశ్చిమ ఆఫ్రికా. భారతదేశంలో కనిపించదు.",
        "21 ఫిబ్రవరి 2027, 20–21 రాత్రి. పరిఛాయా చంద్రగ్రహణం. 02:42 నుండి 06:43 వరకు. గరిష్ఠం 04:43. పరిఛాయా పరిమాణం 0.93. భారతదేశంలో చంద్రుడు క్షితిజానికి పైన ఉంటాడు. మసకని ఛాయ మాత్రమే.",
        "18 జూలై 2027. పరిఛాయా చంద్రగ్రహణం. 21:27 నుండి 21:39 వరకు. గరిష్ఠం 21:33. పరిమాణం 0.001. భారతదేశంలో చంద్రుడు క్షితిజానికి పైన ఉంటాడు, కానీ కంటికి తెలియదు.",
        "2 ఆగస్టు 2027. సంపూర్ణ సూర్యగ్రహణం. స్పెయిన్, ఉత్తర ఆఫ్రికా, ఈజిప్ట్ (లక్సోర్ సమీపంలో దాదాపు 6 నిమిషాల 20 క్షణాలు), అరేబియాలో సంపూర్ణం. నర్సంపేటలో పాక్షికం: ప్రారంభం 16:01, గరిష్ఠం 16:47, ముగింపు 17:31. గరిష్ఠంలో సూర్యుని వెడల్పులో దాదాపు 35 శాతం కప్పబడుతుంది.",
        "17 ఆగస్టు 2027. పరిఛాయా చంద్రగ్రహణం. 10:55 నుండి 14:33 వరకు. గరిష్ఠం 12:44. పరిమాణం 0.55. భారతదేశంలో కనిపించదు (పగలు)."
      ]
    },
    en: {
      kicker: "Night into day",
      title: "The eclipses of 2027",
      lead: "Five eclipses. All times are India Standard Time.",
      choose: "Choose an eclipse",
      dates: ["6 February", "21 February", "18 July", "2 August", "17 August"],
      kinds: [
        "Annular solar eclipse",
        "Penumbral lunar eclipse",
        "Penumbral lunar eclipse",
        "Total solar eclipse",
        "Penumbral lunar eclipse"
      ],
      visYes: "Visible in India",
      visNo: "Not visible in India",
      play: "Play",
      pause: "Pause",
      slider: "Eclipse time",
      fromHere: "from Narsampet",
      inPath: "in the path of totality",
      placeHere: "Narsampet",
      placePath: "Path of totality",
      where: "This view is",
      first: "First contact",
      last: "Last contact",
      warn: "Never look at the Sun without proper eclipse glasses.",
      sutak: "Ask your priest about sutak and eclipse observances.",
      seva: "Eclipse shanti sevas",
      listen: "Listen",
      silence: "Silence",
      greatest: "Greatest",
      partial: "Partial",
      ring: "Annular ring",
      diamond: "Diamond ring",
      totality: "Totality",
      shade: "A faint shading",
      unnoticed: "Cannot be noticed by the eye",
      daytime: "Daytime",
      before: "before",
      after: "after",
      mid: "Mid-totality",
      midBefore: "mid-totality",
      ofTot: "Totality",
      totFull: "6 min 20 s",
      width: "width",
      covered: "covered",
      about35: "about 35%",
      magWord: "magnitude",
      penMag: "penumbral magnitude",
      drag: "Move the slider, or drag sideways on the sky, and the disc crosses.",
      facts: [
        "6 February 2027. Annular solar eclipse. Greatest at 21:30. Magnitude 0.93 in the path — South America, the Atlantic, West Africa. Not visible in India.",
        "21 February 2027, the night of 20 to 21. Penumbral lunar eclipse, 02:42 to 06:43. Greatest at 04:43. Penumbral magnitude 0.93. Above the horizon in India; only a faint shading.",
        "18 July 2027. Penumbral lunar eclipse, 21:27 to 21:39. Greatest at 21:33. Magnitude 0.001. Above the horizon in India, but it cannot be noticed by the eye.",
        "2 August 2027. Total solar eclipse. Total in Spain, North Africa, Egypt (about 6 min 20 s near Luxor) and Arabia. In Narsampet, partial: begins 16:01, greatest 16:47, ends 17:31, about 35% of the Sun's width covered at greatest.",
        "17 August 2027. Penumbral lunar eclipse, 10:55 to 14:33. Greatest at 12:44. Magnitude 0.55. Not visible in India (daytime)."
      ]
    }
  };

  /* Hand-placed maria, north up, Crisium to the right — the naked-eye face. */
  var MARIA = [
    { x: -0.46, y: 0.02, rx: 0.42, ry: 0.5, rot: 0.15, a: 0.34 },
    { x: -0.16, y: -0.34, rx: 0.30, ry: 0.26, rot: -0.25, a: 0.42 },
    { x: 0.12, y: -0.28, rx: 0.15, ry: 0.2, rot: 0.05, a: 0.36 },
    { x: 0.30, y: 0.0, rx: 0.18, ry: 0.15, rot: 0.45, a: 0.34 },
    { x: 0.62, y: -0.16, rx: 0.12, ry: 0.1, rot: 0.4, a: 0.46 },
    { x: 0.44, y: 0.2, rx: 0.14, ry: 0.2, rot: 0.15, a: 0.28 },
    { x: 0.30, y: 0.34, rx: 0.09, ry: 0.08, rot: 0, a: 0.24 },
    { x: -0.1, y: 0.4, rx: 0.22, ry: 0.15, rot: -0.15, a: 0.32 },
    { x: -0.44, y: 0.34, rx: 0.12, ry: 0.1, rot: 0.1, a: 0.3 },
    { x: -0.22, y: 0.16, rx: 0.07, ry: 0.05, rot: 0, a: 0.22 }
  ];

  var CRATERS = [
    { x: 0.04, y: 0.58, r: 0.04, rays: true },
    { x: -0.2, y: 0.06, r: 0.034, rays: true },
    { x: -0.58, y: -0.08, r: 0.016, bright: true },
    { x: -0.5, y: 0.04, r: 0.026 },
    { x: 0.18, y: -0.58, r: 0.028 },
    { x: 0.36, y: -0.42, r: 0.018 },
    { x: -0.08, y: -0.08, r: 0.02 }
  ];

  /* Corona streamers: angle, length in lunar radii, half-width, strength.
     2027 is still an active Sun — streamers all around the limb, not a ring. */
  var STREAMS = [
    [0.15, 3.15, 0.2, 0.55],
    [0.55, 2.15, 0.09, 0.32],
    [0.95, 2.7, 0.14, 0.42],
    [1.45, 3.45, 0.22, 0.5],
    [1.9, 1.9, 0.07, 0.26],
    [2.3, 2.85, 0.16, 0.44],
    [2.75, 2.2, 0.1, 0.3],
    [3.2, 3.25, 0.2, 0.52],
    [3.7, 2.05, 0.08, 0.28],
    [4.15, 2.75, 0.15, 0.4],
    [4.6, 3.05, 0.12, 0.38],
    [5.15, 2.35, 0.18, 0.46],
    [5.6, 2.1, 0.08, 0.27],
    [6.0, 2.95, 0.13, 0.36]
  ];

  function paintMoonTexture(g, s) {
    var c = s / 2;
    var R = s / 2 - 1;
    var grd = g.createRadialGradient(c - R * 0.12, c - R * 0.1, R * 0.1, c, c, R);
    grd.addColorStop(0, "#f4f1e8");
    grd.addColorStop(0.55, "#d9d3c6");
    grd.addColorStop(1, "#b7b1a4");
    g.fillStyle = grd;
    g.beginPath();
    g.arc(c, c, R, 0, Math.PI * 2);
    g.fill();

    var i, m, k, ct, ang, len, rnd, n, rr, a;
    g.save();
    g.beginPath();
    g.arc(c, c, R, 0, Math.PI * 2);
    g.clip();

    for (i = 0; i < MARIA.length; i++) {
      m = MARIA[i];
      g.save();
      g.translate(c + m.x * R, c + m.y * R);
      g.rotate(m.rot);
      g.scale(m.rx * R, m.ry * R);
      grd = g.createRadialGradient(0, 0, 0, 0, 0, 1);
      grd.addColorStop(0, "rgba(32,40,36," + m.a + ")");
      grd.addColorStop(0.65, "rgba(48,56,50," + m.a * 0.45 + ")");
      grd.addColorStop(1, "rgba(48,56,50,0)");
      g.fillStyle = grd;
      g.beginPath();
      g.arc(0, 0, 1, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    /* Highlands a touch lighter in the south, so the maria have a ground. */
    grd = g.createRadialGradient(c + R * 0.05, c + R * 0.35, R * 0.05, c, c + R * 0.2, R * 0.75);
    grd.addColorStop(0, "rgba(255,252,246,0.18)");
    grd.addColorStop(1, "rgba(255,252,246,0)");
    g.fillStyle = grd;
    g.fillRect(0, 0, s, s);

    rnd = mulberry32(27);
    for (n = 0; n < 700; n++) {
      rr = Math.sqrt(rnd()) * R * 0.98;
      a = rnd() * Math.PI * 2;
      g.fillStyle = rnd() > 0.5 ? "rgba(40,44,40,0.18)" : "rgba(255,250,240,0.14)";
      g.fillRect(c + Math.cos(a) * rr, c + Math.sin(a) * rr, 1.2, 1.2);
    }

    for (i = 0; i < CRATERS.length; i++) {
      ct = CRATERS[i];
      var cx = c + ct.x * R;
      var cy = c + ct.y * R;
      var cr = ct.r * R;
      if (ct.rays) {
        g.save();
        g.globalAlpha = ct.y > 0.4 ? 0.22 : 0.14;
        g.strokeStyle = "#f7f4ee";
        g.lineWidth = Math.max(1, s * 0.0035);
        for (k = 0; k < 9; k++) {
          ang = (k / 9) * Math.PI * 2 + ct.x;
          len = R * (0.35 + (k % 3) * 0.18);
          g.beginPath();
          g.moveTo(cx + Math.cos(ang) * cr * 1.4, cy + Math.sin(ang) * cr * 1.4);
          g.lineTo(cx + Math.cos(ang) * len, cy + Math.sin(ang) * len);
          g.stroke();
        }
        g.restore();
      }
      g.beginPath();
      g.arc(cx, cy, cr, 0, Math.PI * 2);
      g.fillStyle = ct.bright ? "rgba(255,252,245,0.85)" : "rgba(232,226,214,0.35)";
      g.fill();
      g.strokeStyle = "rgba(90,86,78,0.45)";
      g.lineWidth = Math.max(1, cr * 0.18);
      g.beginPath();
      g.arc(cx, cy, cr, 0.2, Math.PI + 0.2);
      g.stroke();
    }

    grd = g.createRadialGradient(c, c, R * 0.72, c, c, R);
    grd.addColorStop(0, "rgba(0,0,0,0)");
    grd.addColorStop(1, "rgba(20,22,20,0.38)");
    g.fillStyle = grd;
    g.fillRect(0, 0, s, s);
    g.restore();
  }

  function sunColor(t) {
    var mu = Math.sqrt(Math.max(0, 1 - t * t));
    var ld = 1 - 0.5 * (1 - mu) - 0.14 * (1 - mu * mu);
    if (ld < 0.22) ld = 0.22;
    var hot = [255, 252, 246];
    var gold = [243, 182, 31];
    var brass = [196, 112, 36];
    var red = [168, 32, 22];
    var col;
    if (t < 0.5) col = lerp3(hot, gold, t / 0.5);
    else if (t < 0.82) col = lerp3(gold, brass, (t - 0.5) / 0.32);
    else col = lerp3(brass, red, (t - 0.82) / 0.18);
    return "rgb(" + ((col[0] * ld) | 0) + "," + ((col[1] * ld) | 0) + "," + ((col[2] * ld) | 0) + ")";
  }

  function skyFromLight(L) {
    var dark;
    if (L <= 0) dark = 1;
    else {
      var log = Math.log(Math.max(L, 0.00008)) / Math.LN10;
      dark = clamp(-log / 4.1, 0, 1);
    }
    var zenA = [86, 132, 158];
    var zenB = [20, 36, 54];
    var zenC = [8, 12, 14];
    var horA = [230, 226, 214];
    var horB = [132, 78, 62];
    var horC = [58, 26, 32];
    var zen, hor;
    if (dark < 0.55) {
      var t = dark / 0.55;
      t = t * t;
      zen = lerp3(zenA, zenB, t);
      hor = lerp3(horA, horB, t);
    } else {
      var t2 = (dark - 0.55) / 0.45;
      zen = lerp3(zenB, zenC, t2);
      hor = lerp3(horB, horC, t2);
    }
    return { zen: zen, hor: hor, dark: dark };
  }

  var CSS = [
    ".grah-root{width:100%;max-width:100%;box-sizing:border-box;background:#0d1110;color:#e6e9e1;",
    "border-top:3px solid #c2142f;padding:16px 14px 20px;overflow-x:clip;",
    "touch-action:pan-y;overscroll-behavior-x:contain;}",
    ".grah-root *,.grah-root *::before,.grah-root *::after{box-sizing:border-box;}",
    ".grah-root button,.grah-root input{font-family:inherit;font-size:16px;letter-spacing:inherit;color:inherit;}",
    ".grah-root button{background:transparent;border:1px solid #56625a;min-height:44px;padding:8px 12px;",
    "cursor:pointer;-webkit-tap-highlight-color:transparent;}",
    ".grah-root button:hover{border-color:#c79a4b;}",
    ".grah-root button:focus-visible,.grah-root input:focus-visible{outline:2px solid #f3b61f;outline-offset:3px;}",
    ".grah-root button[aria-pressed='true']{border-color:#c79a4b;background:#161c19;box-shadow:inset 0 -3px 0 #c2142f;}",
    ".grah-kicker{margin:0 0 2px;font-size:15px;line-height:1.4;color:#f3b61f;}",
    ".grah-title{margin:0 0 6px;font-size:26px;line-height:1.3;font-weight:650;color:#e6e9e1;}",
    ".grah-lead,.grah-help,.grah-facts,.grah-sutak,.grah-caption,.grah-times{color:#e6e9e1;}",
    ".grah-lead{margin:0 0 12px;font-size:16px;line-height:1.5;}",
    ".grah-lab{margin:0 0 6px;font-size:15px;line-height:1.4;color:#e6e9e1;}",
    ".grah-picks{display:flex;gap:8px;overflow-x:auto;overscroll-behavior-x:contain;",
    "touch-action:pan-x pan-y;scroll-snap-type:x proximity;padding:4px 2px 8px;margin:0 0 12px;}",
    ".grah-pick{flex:1 0 8.2rem;scroll-snap-align:start;display:flex;flex-direction:column;align-items:center;",
    "gap:4px;padding:8px 6px 10px;text-align:center;min-height:44px;}",
    ".grah-pick canvas{width:72px;height:72px;display:block;}",
    ".grah-date,.grah-vis{font-size:15px;line-height:1.3;color:#e6e9e1;}",
    ".grah-vis::before{content:'';display:inline-block;width:0.7em;height:0.7em;border-radius:50%;",
    "margin:0 0.35em 0 0;vertical-align:-0.05em;background:#2f6b3c;box-shadow:0 0 0 1px #e6e9e1;}",
    ".grah-vis-no::before{background:#c2142f;}",
    ".grah-modes:not([hidden]){display:flex;flex-wrap:wrap;gap:8px;margin:0 0 10px;}",
    ".grah-modes[hidden]{display:none;}",
    ".grah-mode{flex:1 1 12rem;font-size:16px;line-height:1.35;}",
    ".grah-stage{position:relative;border:1px solid #c79a4b;background:#0d1110;}",
    ".grah-sky{display:block;width:100%;height:280px;touch-action:pan-y;cursor:ew-resize;",
    "user-select:none;-webkit-user-select:none;}",
    ".grah-caption{margin:10px 0 4px;font-size:17px;line-height:1.45;min-height:2.8em;}",
    ".grah-row{display:flex;align-items:center;gap:8px;}",
    ".grah-play{flex:0 0 auto;}",
    ".grah-track{position:relative;flex:1 1 auto;min-width:0;height:44px;}",
    ".grah-range{appearance:none;-webkit-appearance:none;width:100%;height:44px;margin:0;background:transparent;",
    "touch-action:none;display:block;}",
    ".grah-range::-webkit-slider-runnable-track{height:4px;background:#56625a;border-radius:2px;}",
    ".grah-range::-webkit-slider-thumb{-webkit-appearance:none;width:28px;height:28px;margin-top:-12px;",
    "border-radius:50%;background:#e6e9e1;border:3px solid #c2142f;box-shadow:0 0 0 1px #0d1110;}",
    ".grah-range::-moz-range-track{height:4px;background:#56625a;border:none;border-radius:2px;}",
    ".grah-range::-moz-range-thumb{width:28px;height:28px;border-radius:50%;background:#e6e9e1;",
    "border:3px solid #c2142f;box-shadow:0 0 0 1px #0d1110;}",
    ".grah-tick{position:absolute;left:0;top:8px;width:2px;height:28px;background:#c79a4b;",
    "pointer-events:none;transform:translateX(-1px);}",
    ".grah-times{display:flex;justify-content:space-between;gap:10px;font-size:15px;line-height:1.4;margin:0 0 8px;}",
    ".grah-help{margin:0 0 10px;font-size:15px;line-height:1.45;color:#e6e9e1;}",
    ".grah-facts{margin:8px 0 0;font-size:16.5px;line-height:1.55;}",
    ".grah-warn{margin:12px 0 0;padding:2px 0 2px 12px;border-left:3px solid #c2142f;font-size:16px;line-height:1.5;color:#e6e9e1;}",
    ".grah-warn[hidden]{display:none;}",
    ".grah-sutak{margin:12px 0;font-size:16px;line-height:1.5;}",
    ".grah-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:stretch;}",
    ".grah-seva{flex:1 1 16rem;background:#c79a4b;color:#0d1110;border:1px solid #c79a4b;font-size:17px;font-weight:700;min-height:48px;}",
    ".grah-seva:hover{border-color:#f3b61f;background:#d2a85a;}",
    ".grah-sound{flex:0 1 auto;}",
    ".grah-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0;}"
  ].join("");

  window.GRAHANAM = function (host, opts) {
    if (!host) {
      return { lang: function () {}, stop: function () {} };
    }
    opts = opts || {};
    if (!penSample) penSample = buildPenumbra();

    var uid = ++SEQ;
    var lang = String(opts.lang || "te").toLowerCase() === "en" ? "en" : "te";
    var reduced = false;
    try {
      reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch (err) {
      reduced = false;
    }

    var alive = true;
    var index = 3;
    var mode = "narsampet"; /* 'narsampet' | 'path' — local view first */
    var u = 0;
    var playing = false;
    var onScreen = true;
    var dragging = false;
    var raf = 0;
    var lastTs = 0;
    var prevDiamond = false;
    var lastCoarse = "";
    var moonImg = null;

    var audio = null;
    var master = null;
    var filter = null;
    var soundOn = false;

    var style = document.createElement("style");
    style.setAttribute("data-grah", String(uid));
    style.textContent = CSS;
    (document.head || document.documentElement).appendChild(style);

    var root = document.createElement("div");
    root.className = "grah-root";
    root.lang = lang;
    host.textContent = "";
    host.appendChild(root);

    var T = COPY[lang];

    root.innerHTML =
      '<p class="grah-kicker"></p>' +
      '<h2 class="grah-title"></h2>' +
      '<p class="grah-lead"></p>' +
      '<p class="grah-lab" id="grah-lab-' + uid + '"></p>' +
      '<div class="grah-picks" role="group" aria-labelledby="grah-lab-' + uid + '"></div>' +
      '<div class="grah-modes" role="group" hidden></div>' +
      '<div class="grah-stage"><canvas class="grah-sky" aria-hidden="true"></canvas></div>' +
      '<p class="grah-caption"></p>' +
      '<p class="grah-sr" aria-live="polite"></p>' +
      '<div class="grah-row">' +
      '<button type="button" class="grah-play"></button>' +
      '<div class="grah-track">' +
      '<input class="grah-range" type="range" min="0" max="1000" step="1" value="0">' +
      '<span class="grah-tick" aria-hidden="true"></span>' +
      "</div></div>" +
      '<p class="grah-times"><span class="grah-t0"></span><span class="grah-t1"></span></p>' +
      '<p class="grah-help"></p>' +
      '<p class="grah-facts"></p>' +
      '<p class="grah-warn"></p>' +
      '<p class="grah-sutak"></p>' +
      '<div class="grah-actions">' +
      '<button type="button" class="grah-seva"></button>' +
      '<button type="button" class="grah-sound" aria-pressed="false"></button>' +
      "</div>";

    var el = {
      kicker: root.querySelector(".grah-kicker"),
      title: root.querySelector(".grah-title"),
      lead: root.querySelector(".grah-lead"),
      lab: root.querySelector(".grah-lab"),
      picks: root.querySelector(".grah-picks"),
      modes: root.querySelector(".grah-modes"),
      stage: root.querySelector(".grah-stage"),
      canvas: root.querySelector(".grah-sky"),
      caption: root.querySelector(".grah-caption"),
      sr: root.querySelector(".grah-sr"),
      play: root.querySelector(".grah-play"),
      range: root.querySelector(".grah-range"),
      tick: root.querySelector(".grah-tick"),
      t0: root.querySelector(".grah-t0"),
      t1: root.querySelector(".grah-t1"),
      help: root.querySelector(".grah-help"),
      facts: root.querySelector(".grah-facts"),
      warn: root.querySelector(".grah-warn"),
      sutak: root.querySelector(".grah-sutak"),
      seva: root.querySelector(".grah-seva"),
      sound: root.querySelector(".grah-sound")
    };

    var ctx = el.canvas.getContext("2d", { alpha: false });
    var view = { w: 320, h: 280, dpr: 1 };
    var pickBtns = [];
    var modeBtns = [];
    var minis = [];

    var stars = [];
    var rnd = mulberry32(2027);
    var si;
    for (si = 0; si < 120; si++) {
      stars.push({
        x: rnd(),
        y: rnd() * 0.84,
        r: rnd() < 0.07 ? 1.8 : 0.55 + rnd() * 0.7,
        a: 0.3 + rnd() * 0.7,
        warm: rnd() < 0.14
      });
    }

    function text(node, s) {
      if (node.textContent !== s) node.textContent = s;
    }

    function durWords(mins, L) {
      var sign = mins < 0;
      var a = Math.abs(mins);
      var m = Math.floor(a);
      var s = Math.round((a - m) * 60);
      if (s === 60) {
        s = 0;
        m += 1;
      }
      if (L === "te") {
        if (m === 0) return s + " క్ష";
        if (s === 0) return m + " ని";
        return m + " ని " + s + " క్ష";
      }
      if (m === 0) return s + " s";
      if (s === 0) return m + " min";
      return m + " min " + s + " s";
    }

    function stateAt(uu) {
      var e = ECLIPSES[index];
      if (e.kind === "penumbra") {
        var reach = R_PEN + R_MOON;
        var b = reach - e.mag * 2 * R_MOON;
        var xEnd = Math.sqrt(Math.max(0, reach * reach - b * b));
        var mins = e.t0 + uu * (e.t1 - e.t0);
        var x;
        if (mins <= e.tg) x = xEnd * ((e.tg - mins) / (e.tg - e.t0));
        else x = -xEnd * ((mins - e.tg) / (e.t1 - e.tg));
        var dist = Math.sqrt(x * x + b * b);
        var magNow = (reach - dist) / (2 * R_MOON);
        if (magNow < 0) magNow = 0;
        if (Math.abs(mins - e.tg) < 0.4) magNow = e.mag;
        if (mins <= e.t0 + 0.15 || mins >= e.t1 - 0.15) magNow = 0;
        return {
          lunar: true,
          day: !!e.day,
          x: x,
          b: b,
          magNow: magNow,
          mins: mins,
          tau: mins - e.tg,
          unnoticed: e.mag < 0.01
        };
      }

      var rm, xTrack, bTrack, tau, mins;
      if (e.kind === "annular") {
        rm = RM_RING;
        var vA = 0.031;
        var halfA = (1 + rm) / vA;
        tau = -halfA + uu * 2 * halfA;
        xTrack = vA * -tau;
        bTrack = 0;
        mins = null;
      } else if (mode === "path") {
        var pm = pathMetrics();
        rm = pm.rm;
        tau = -pm.half + uu * 2 * pm.half;
        xTrack = pm.v * -tau;
        bTrack = 0;
        mins = null;
      } else {
        rm = NAR.rm;
        mins = NAR.t0 + uu * (NAR.t1 - NAR.t0);
        if (mins <= NAR.tg) xTrack = NAR.xEnd * ((NAR.tg - mins) / (NAR.tg - NAR.t0));
        else xTrack = -NAR.xEnd * ((mins - NAR.tg) / (NAR.t1 - NAR.tg));
        bTrack = NAR.b;
        tau = mins - NAR.tg;
      }
      var d = Math.sqrt(xTrack * xTrack + bTrack * bTrack);
      var L = solarLight(rm, d);
      var frac = widthFrac(rm, d);
      var halfExp = exposedHalf(d, rm);
      var total = rm > 1 && d <= rm - 1;
      /* Diamond ring and corona belong only to the total eclipse, and only
         while the photosphere is a short burning arc or fully gone. */
      var diamond = rm > 1 && !total && halfExp > 0 && halfExp < 0.75;
      var annular = rm < 1 && d <= 1 - rm;
      return {
        lunar: false,
        rm: rm,
        d: d,
        x: xTrack,
        b: bTrack,
        L: L,
        frac: frac,
        total: total,
        diamond: diamond,
        annular: annular,
        corona: total || diamond,
        halfExp: halfExp,
        tau: tau,
        mins: mins
      };
    }

    function greatestU() {
      var e = ECLIPSES[index];
      if (e.kind === "penumbra") return (e.tg - e.t0) / (e.t1 - e.t0);
      if (e.kind === "total" && mode === "narsampet") return (NAR.tg - NAR.t0) / (NAR.t1 - NAR.t0);
      return 0.5;
    }

    function startU() {
      if (reduced && !playing) return greatestU();
      if (ECLIPSES[index].kind === "total" && mode === "path") {
        var half = pathMetrics().half;
        return clamp((-8 + half) / (2 * half), 0, 1);
      }
      return clamp(greatestU() - 0.16, 0, 1);
    }

    function captionOf(st) {
      var L = COPY[lang];
      var e = ECLIPSES[index];
      var bits = [];
      if (e.kind === "annular") {
        bits.push(L.placePath);
        bits.push(L.visNo);
        if (Math.abs(st.tau) < 0.4) bits.push(L.greatest + " 21:30");
        else if (st.tau < 0) bits.push(durWords(st.tau, lang) + " " + L.before);
        else bits.push(durWords(st.tau, lang) + " " + L.after);
        bits.push(st.annular ? L.ring : L.partial);
        bits.push(L.magWord + " " + (st.annular && Math.abs(st.tau) < 0.4 ? "0.93" : st.frac.toFixed(2)));
      } else if (e.kind === "total" && mode === "path") {
        bits.push(L.placePath);
        if (st.total) {
          var elapsed = st.tau + TOT_MIN / 2;
          bits.push(L.ofTot + " " + durWords(elapsed, lang) + " / " + L.totFull);
        } else if (st.diamond) {
          bits.push(L.diamond);
          if (st.tau < 0) bits.push(durWords(st.tau, lang) + " " + L.before);
          else bits.push(durWords(st.tau, lang) + " " + L.after);
        } else if (Math.abs(st.tau) < 0.35) {
          bits.push(L.mid);
        } else if (st.tau < 0) {
          bits.push(durWords(-st.tau, lang) + " " + L.before + " " + L.midBefore);
          bits.push(L.partial);
          bits.push(Math.round(st.frac * 100) + "%");
        } else {
          bits.push(durWords(st.tau, lang) + " " + L.after + " " + L.midBefore);
          bits.push(L.partial);
          bits.push(Math.round(st.frac * 100) + "%");
        }
      } else if (e.kind === "total") {
        bits.push(L.placeHere);
        bits.push(fmtClock(st.mins));
        if (Math.abs(st.mins - NAR.tg) < 0.45) {
          bits.push(L.greatest);
          bits.push(L.width + " " + L.about35);
        } else {
          bits.push(L.partial);
          bits.push(L.width + " " + Math.round(st.frac * 100) + "% " + L.covered);
        }
      } else {
        bits.push(fmtClock(st.mins));
        if (e.day) bits.push(L.daytime);
        bits.push(e.vis ? L.visYes : L.visNo);
        if (e.mag < 0.01) bits.push(L.unnoticed);
        else if (st.magNow < 0.04) bits.push(L.partial);
        else bits.push(L.shade);
        var shown = st.magNow;
        if (shown >= 0.01) bits.push(L.penMag + " " + shown.toFixed(2));
        else bits.push(L.penMag + " " + shown.toFixed(3));
      }
      return bits.join(" · ");
    }

    function coarseOf(st) {
      var L = COPY[lang];
      var e = ECLIPSES[index];
      if (st.lunar) {
        var phase = e.mag < 0.01 ? L.unnoticed : st.magNow >= 0.04 ? L.shade : L.partial;
        return fmtClock(st.mins) + " " + phase;
      }
      if (st.total) return L.totality;
      if (st.diamond) return L.diamond;
      if (st.annular) return L.ring;
      if (st.mins != null) return fmtClock(st.mins) + " " + L.partial;
      return L.partial;
    }

    function applyStatic() {
      var L = COPY[lang];
      root.lang = lang;
      text(el.kicker, L.kicker);
      text(el.title, L.title);
      text(el.lead, L.lead);
      text(el.lab, L.choose);
      text(el.help, L.drag);
      text(el.warn, L.warn);
      text(el.sutak, L.sutak);
      text(el.seva, L.seva);
      text(el.sound, soundOn ? L.silence : L.listen);
      el.sound.setAttribute("aria-pressed", soundOn ? "true" : "false");
      el.range.setAttribute("aria-label", L.slider);
      el.modes.setAttribute("aria-label", L.where);
      var i;
      for (i = 0; i < pickBtns.length; i++) {
        var vis = ECLIPSES[i].vis ? L.visYes : L.visNo;
        text(pickBtns[i].date, L.dates[i]);
        text(pickBtns[i].vis, vis);
        pickBtns[i].vis.className = "grah-vis" + (ECLIPSES[i].vis ? "" : " grah-vis-no");
        pickBtns[i].btn.setAttribute("aria-label", L.dates[i] + ". " + L.kinds[i] + ". " + vis);
        pickBtns[i].btn.setAttribute("aria-pressed", i === index ? "true" : "false");
      }
      if (modeBtns.length === 2) {
        text(modeBtns[0], L.fromHere);
        text(modeBtns[1], L.inPath);
        modeBtns[0].setAttribute("aria-pressed", mode === "narsampet" ? "true" : "false");
        modeBtns[1].setAttribute("aria-pressed", mode === "path" ? "true" : "false");
      }
      text(el.play, playing ? L.pause : L.play);
      el.play.setAttribute("aria-pressed", playing ? "true" : "false");
    }

    function syncChrome(st) {
      var L = COPY[lang];
      var e = ECLIPSES[index];
      var solar = e.solar;
      el.warn.hidden = !solar;
      el.modes.hidden = e.kind !== "total";
      text(el.facts, L.facts[index]);
      var gU = greatestU();
      el.tick.style.left = gU * 100 + "%";
      if (e.kind === "penumbra" || (e.kind === "total" && mode === "narsampet")) {
        var t0 = e.kind === "penumbra" ? e.t0 : NAR.t0;
        var t1 = e.kind === "penumbra" ? e.t1 : NAR.t1;
        text(el.t0, fmtClock(t0));
        text(el.t1, fmtClock(t1));
      } else {
        text(el.t0, L.first);
        text(el.t1, L.last);
      }
      if (!dragging) {
        var rv = String(Math.round(clamp(u, 0, 1) * 1000));
        if (el.range.value !== rv) el.range.value = rv;
      }
      var cap = captionOf(st);
      text(el.caption, cap);
      var coarse = coarseOf(st);
      if (coarse !== lastCoarse) {
        lastCoarse = coarse;
        text(el.sr, coarse);
        el.range.setAttribute("aria-valuetext", coarse);
      }
    }

    function layout() {
      var w = el.stage.clientWidth || root.clientWidth || 320;
      var h = Math.round(clamp(w * 0.66, 230, 640));
      el.canvas.style.height = h + "px";
      var rect = el.canvas.getBoundingClientRect();
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      view.w = Math.max(1, rect.width);
      view.h = Math.max(1, rect.height);
      view.dpr = dpr;
      var bw = Math.max(1, Math.round(view.w * dpr));
      var bh = Math.max(1, Math.round(view.h * dpr));
      if (el.canvas.width !== bw || el.canvas.height !== bh) {
        el.canvas.width = bw;
        el.canvas.height = bh;
      }
      var i, c, r, cw, ch;
      for (i = 0; i < minis.length; i++) {
        c = minis[i];
        r = c.getBoundingClientRect();
        cw = Math.max(1, Math.round(r.width * dpr));
        ch = Math.max(1, Math.round(r.height * dpr));
        if (c.width !== cw || c.height !== ch) {
          c.width = cw;
          c.height = ch;
        }
      }
    }

    function ensureMoon() {
      if (moonImg) return moonImg;
      var s = 520;
      var c = document.createElement("canvas");
      c.width = s;
      c.height = s;
      paintMoonTexture(c.getContext("2d"), s);
      moonImg = c;
      return c;
    }

    function drawHills(g, w, h) {
      var y0 = h * 0.9;
      g.beginPath();
      g.moveTo(0, h);
      g.lineTo(0, y0);
      g.bezierCurveTo(w * 0.16, y0 - h * 0.035, w * 0.3, y0 + h * 0.02, w * 0.46, y0 - h * 0.012);
      g.bezierCurveTo(w * 0.58, y0 - h * 0.04, w * 0.66, y0 - h * 0.008, w * 0.74, y0 - h * 0.02);
      g.lineTo(w * 0.785, y0 - h * 0.02);
      g.lineTo(w * 0.8, y0 - h * 0.07);
      g.lineTo(w * 0.815, y0 - h * 0.02);
      g.bezierCurveTo(w * 0.9, y0 - h * 0.01, w * 0.96, y0 - h * 0.018, w, y0 + h * 0.005);
      g.lineTo(w, h);
      g.closePath();
      g.fillStyle = "#0d1110";
      g.fill();
    }

    function drawStars(g, w, h, dark, mx, my, rad) {
      if (dark < 0.58) return;
      var fade = clamp((dark - 0.58) / 0.28, 0, 1);
      var i, s, px, py, dx, dy, glare, a;
      for (i = 0; i < stars.length; i++) {
        s = stars[i];
        px = s.x * w;
        py = s.y * h;
        if (rad > 0) {
          dx = px - mx;
          dy = py - my;
          glare = Math.exp(-(dx * dx + dy * dy) / (rad * rad * 2.2));
          a = s.a * fade * (1 - 0.94 * glare);
        } else {
          a = s.a * fade;
        }
        if (a < 0.04) continue;
        g.fillStyle = s.warm ? "rgba(243,182,31," + a + ")" : "rgba(230,233,225," + a + ")";
        g.beginPath();
        g.arc(px, py, s.r, 0, Math.PI * 2);
        g.fill();
      }
    }

    function drawHorizon(g, w, h, dark) {
      if (dark < 0.22) return;
      var a = clamp((dark - 0.22) / 0.5, 0, 1);
      var grd = g.createLinearGradient(0, h * 0.52, 0, h);
      grd.addColorStop(0, "rgba(13,17,16,0)");
      grd.addColorStop(0.42, "rgba(216,30,122," + (0.08 * a).toFixed(3) + ")");
      grd.addColorStop(0.68, "rgba(194,20,47," + (0.26 * a).toFixed(3) + ")");
      grd.addColorStop(0.86, "rgba(243,182,31," + (0.4 * a).toFixed(3) + ")");
      grd.addColorStop(1, "rgba(199,154,75," + (0.12 * a).toFixed(3) + ")");
      g.fillStyle = grd;
      g.fillRect(0, h * 0.5, w, h * 0.5);
    }

    function drawCorona(g, cx, cy, Rm, strength) {
      if (strength <= 0) return;
      g.save();
      g.translate(cx, cy);
      g.globalCompositeOperation = "lighter";
      var glow = g.createRadialGradient(0, 0, Rm * 0.92, 0, 0, Rm * 2.7);
      glow.addColorStop(0, "rgba(255,250,244," + (0.72 * strength).toFixed(3) + ")");
      glow.addColorStop(0.18, "rgba(226,230,226," + (0.22 * strength).toFixed(3) + ")");
      glow.addColorStop(0.45, "rgba(180,190,186," + (0.06 * strength).toFixed(3) + ")");
      glow.addColorStop(1, "rgba(180,190,186,0)");
      g.fillStyle = glow;
      g.beginPath();
      g.arc(0, 0, Rm * 2.7, 0, Math.PI * 2);
      g.fill();

      var i, s, ang, len, hw, alpha, grd;
      for (i = 0; i < STREAMS.length; i++) {
        s = STREAMS[i];
        ang = s[0];
        len = s[1];
        hw = s[2];
        alpha = s[3] * strength;
        g.save();
        g.rotate(ang);
        grd = g.createLinearGradient(Rm * 0.9, 0, Rm * len, 0);
        grd.addColorStop(0, "rgba(255,248,240," + (0.5 * alpha).toFixed(3) + ")");
        grd.addColorStop(0.35, "rgba(230,233,225," + (0.16 * alpha).toFixed(3) + ")");
        grd.addColorStop(1, "rgba(230,233,225,0)");
        g.fillStyle = grd;
        g.beginPath();
        g.moveTo(Rm * 0.9, -Rm * hw);
        g.quadraticCurveTo(Rm * len * 0.45, -Rm * hw * 0.35, Rm * len, 0);
        g.quadraticCurveTo(Rm * len * 0.45, Rm * hw * 0.35, Rm * 0.9, Rm * hw);
        g.fill();
        g.restore();
      }
      g.restore();
    }

    function drawSunDisc(g, cx, cy, R) {
      var grd = g.createRadialGradient(cx, cy, 0, cx, cy, R);
      var stops = [0, 0.2, 0.4, 0.58, 0.74, 0.88, 1];
      var i;
      for (i = 0; i < stops.length; i++) grd.addColorStop(stops[i], sunColor(stops[i]));
      g.fillStyle = grd;
      g.beginPath();
      g.arc(cx, cy, R, 0, Math.PI * 2);
      g.fill();
    }

    function punchMoon(g, sx, sy, Rs, mx, my, Rm) {
      g.save();
      g.beginPath();
      g.arc(sx, sy, Rs + 0.5, 0, Math.PI * 2);
      g.clip();
      drawSunDisc(g, sx, sy, Rs);
      g.globalCompositeOperation = "destination-out";
      g.beginPath();
      g.arc(mx, my, Rm, 0, Math.PI * 2);
      g.fill();
      g.restore();
    }

    function drawDiamond(g, sx, sy, Rs, mx, my, Rm, halfExp) {
      var ang = Math.atan2(sy - my, sx - mx);
      var bx = sx + Math.cos(ang) * Rs;
      var by = sy + Math.sin(ang) * Rs;
      var reach = Rs * (0.25 + 0.55 * (1 - halfExp / 0.75));
      g.save();
      g.globalCompositeOperation = "lighter";
      var grd = g.createRadialGradient(bx, by, 0, bx, by, reach);
      grd.addColorStop(0, "rgba(255,255,250,0.95)");
      grd.addColorStop(0.18, "rgba(255,246,226,0.55)");
      grd.addColorStop(0.5, "rgba(243,182,31,0.2)");
      grd.addColorStop(1, "rgba(243,182,31,0)");
      g.fillStyle = grd;
      g.beginPath();
      g.arc(bx, by, reach, 0, Math.PI * 2);
      g.fill();
      g.translate(bx, by);
      g.rotate(ang + Math.PI / 2);
      var spike = g.createLinearGradient(-Rs * 0.7, 0, Rs * 0.7, 0);
      spike.addColorStop(0, "rgba(255,250,240,0)");
      spike.addColorStop(0.5, "rgba(255,250,240,0.8)");
      spike.addColorStop(1, "rgba(255,250,240,0)");
      g.fillStyle = spike;
      g.fillRect(-Rs * 0.7, -1.1, Rs * 1.4, 2.2);
      g.restore();

      g.save();
      g.globalCompositeOperation = "lighter";
      var n = 22;
      var i, th, rough, pr, px, py, dx, dy, outside;
      for (i = 0; i < n; i++) {
        th = ang + (i - n / 2) * (halfExp / n) * 2.2;
        rough = 0.011 * Math.sin(9 * th) + 0.007 * Math.sin(17 * th + 1.2);
        pr = Rs * (1 + rough);
        px = sx + Math.cos(th) * pr;
        py = sy + Math.sin(th) * pr;
        dx = px - mx;
        dy = py - my;
        outside = Math.sqrt(dx * dx + dy * dy) - Rm;
        if (outside > -Rs * 0.01 && outside < Rs * 0.03) {
          g.fillStyle = "rgba(255,252,245,0.92)";
          g.beginPath();
          g.arc(px, py, Math.max(0.7, Rs * 0.011), 0, Math.PI * 2);
          g.fill();
        }
      }
      g.restore();
    }

    function drawMoonBody(g, cx, cy, R, ghost) {
      var img = ensureMoon();
      g.save();
      g.beginPath();
      g.arc(cx, cy, R, 0, Math.PI * 2);
      g.clip();
      if (ghost) {
        g.fillStyle = "#060807";
        g.fillRect(cx - R, cy - R, R * 2, R * 2);
        g.globalAlpha = 0.07;
      }
      g.drawImage(img, cx - R, cy - R, R * 2, R * 2);
      g.restore();
    }

    function drawPenumbralShade(g, cx, cy, R, worldX, worldB) {
      var px = R / R_MOON;
      var ax = cx - worldX * px;
      var ay = cy + worldB * px; /* shadow axis lies south of a moon that passes north of it */
      var outer = (R_PEN + 1) * px;
      if (outer < 2) return;
      var grd = g.createRadialGradient(ax, ay, 0, ax, ay, outer);
      var steps = 16;
      var i, rho, fac;
      for (i = 0; i <= steps; i++) {
        rho = (i / steps) * (R_PEN + 1);
        fac = perceive(penSample(rho));
        grd.addColorStop(i / steps, shadeRgb(fac));
      }
      g.save();
      g.beginPath();
      g.arc(cx, cy, R, 0, Math.PI * 2);
      g.clip();
      g.globalCompositeOperation = "multiply";
      g.fillStyle = grd;
      g.fillRect(cx - outer - R, cy - outer - R, (outer + R) * 2, (outer + R) * 2);
      g.restore();
    }

    function renderSky() {
      var w = view.w;
      var h = view.h;
      if (!(w > 2 && h > 2)) return;
      var st = stateAt(u);
      var dpr = view.dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      var sky, L;
      if (st.lunar) {
        if (st.day) {
          sky = { zen: [92, 138, 162], hor: [230, 233, 225], dark: 0 };
        } else {
          sky = { zen: [10, 14, 13], hor: [24, 34, 30], dark: 1 };
        }
        L = st.day ? 1 : 0;
      } else {
        L = st.L;
        sky = skyFromLight(L);
      }

      var gsky = ctx.createLinearGradient(0, 0, 0, h);
      gsky.addColorStop(0, rgb(sky.zen));
      gsky.addColorStop(1, rgb(sky.hor));
      ctx.fillStyle = gsky;
      ctx.fillRect(0, 0, w, h);

      var cx = w * 0.5;
      var cy = h * 0.45;

      if (!st.lunar) {
        drawHorizon(ctx, w, h, sky.dark);
        var Rs = Math.min(w, h) * 0.3;
        var tilt = -0.16;
        var mx = cx + (st.x * Math.cos(tilt) - st.b * Math.sin(tilt)) * Rs;
        var my = cy + (st.x * Math.sin(tilt) + st.b * Math.cos(tilt)) * Rs;
        var Rm = st.rm * Rs;
        drawStars(ctx, w, h, sky.dark, cx, cy, Rs * 1.4);
        var coronaA = 0;
        if (st.corona) coronaA = st.total ? 1 : clamp(1 - st.halfExp / 0.75, 0, 1);
        if (coronaA > 0) drawCorona(ctx, cx, cy, Rm, coronaA);

        if (L > 0.015 && !st.total) {
          var aureole = ctx.createRadialGradient(cx, cy, Rs * 0.8, cx, cy, Rs * 2.4);
          var aa = Math.pow(L, 0.55) * 0.55;
          aureole.addColorStop(0, "rgba(255,244,220," + aa.toFixed(3) + ")");
          aureole.addColorStop(0.4, "rgba(243,182,31," + (aa * 0.35).toFixed(3) + ")");
          aureole.addColorStop(1, "rgba(243,182,31,0)");
          ctx.fillStyle = aureole;
          ctx.beginPath();
          ctx.arc(cx, cy, Rs * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }

        if (!st.total) punchMoon(ctx, cx, cy, Rs, mx, my, Rm);

        if (st.total) {
          drawMoonBody(ctx, mx, my, Rm, true);
          ctx.save();
          ctx.beginPath();
          ctx.arc(mx, my, Rm + 2.4, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(216,30,122,0.75)";
          ctx.lineWidth = 2.2;
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(mx, my, Rm + 4.2, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(194,20,47,0.4)";
          ctx.lineWidth = 2.4;
          ctx.stroke();
          ctx.restore();
        } else if (st.diamond) {
          drawDiamond(ctx, cx, cy, Rs, mx, my, Rm, st.halfExp);
        }
      } else {
        var RmL = Math.min(w, h) * 0.36;
        drawStars(ctx, w, h, sky.dark, cx, cy, RmL);
        drawMoonBody(ctx, cx, cy, RmL, false);
        /* Magnitude 0.001 kisses the penumbra; perceive() keeps that kiss invisible. */
        if (!st.unnoticed) drawPenumbralShade(ctx, cx, cy, RmL, st.x, st.b);
        else drawPenumbralShade(ctx, cx, cy, RmL, st.x, st.b);
      }

      drawHills(ctx, w, h);

      var vig = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.42, w / 2, h / 2, Math.max(w, h) * 0.72);
      vig.addColorStop(0, "rgba(13,17,16,0)");
      vig.addColorStop(1, "rgba(13,17,16,0.42)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      if (soundOn && audio && filter && audio.state === "running") {
        var bright = st.lunar ? 900 : 380 + 2200 * Math.sqrt(Math.max(0, st.L || 0));
        try {
          filter.frequency.setTargetAtTime(bright, audio.currentTime, 0.15);
        } catch (err) {}
      }
      if (st.diamond && !prevDiamond) pluck();
      prevDiamond = !!st.diamond;

      syncChrome(st);
      return st;
    }

    function drawMini(c, i) {
      var r = c.getBoundingClientRect();
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      var w = r.width || 72;
      var h = r.height || 72;
      var g = c.getContext("2d");
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      var e = ECLIPSES[i];
      var cx = w / 2;
      var cy = h / 2;
      var R = Math.min(w, h) * 0.34;
      if (e.kind === "annular") {
        g.fillStyle = "#1b3c52";
        g.fillRect(0, 0, w, h);
        drawSunDisc(g, cx, cy, R);
        g.globalCompositeOperation = "destination-out";
        g.beginPath();
        g.arc(cx, cy, R * RM_RING, 0, Math.PI * 2);
        g.fill();
        g.globalCompositeOperation = "source-over";
      } else if (e.kind === "total") {
        g.fillStyle = "#8eb4c8";
        g.fillRect(0, 0, w, h);
        var rm = RM_TOTAL;
        var b = NAR.b;
        var Rs = R;
        var my = cy + b * Rs;
        punchMoon(g, cx, cy, Rs, cx, my, rm * Rs);
      } else {
        if (e.day) {
          g.fillStyle = "#8eb0c4";
          g.fillRect(0, 0, w, h);
        } else {
          g.fillStyle = "#0d1110";
          g.fillRect(0, 0, w, h);
        }
        drawMoonBody(g, cx, cy, R * 0.92, false);
        if (e.mag >= 0.01) {
          var reach = R_PEN + R_MOON;
          var bb = reach - e.mag * 2 * R_MOON;
          drawPenumbralShade(g, cx, cy, R * 0.92, 0, bb);
        }
      }
    }

    function drawMinis() {
      var i;
      for (i = 0; i < minis.length; i++) drawMini(minis[i], i);
    }

    function render() {
      if (!alive) return;
      renderSky();
    }

    function advance(dt) {
      var st = stateAt(u);
      var e = ECLIPSES[index];
      var span;
      if (e.kind === "penumbra") span = e.t1 - e.t0;
      else if (e.kind === "total" && mode === "narsampet") span = NAR.t1 - NAR.t0;
      else if (e.kind === "total") span = pathMetrics().half * 2;
      else span = ((1 + RM_RING) / 0.031) * 2;
      var rate = span / 46;
      if (!st.lunar && st.diamond) rate = 0.22;
      else if (!st.lunar && st.total) rate = TOT_MIN / 15;
      else if (Math.abs(st.tau) < span * 0.06) rate *= 0.4;
      u += (rate * dt) / span;
      if (u >= 1) {
        u = 1;
        playing = false;
        text(el.play, COPY[lang].play);
        el.play.setAttribute("aria-pressed", "false");
      }
    }

    function shouldRun() {
      return alive && onScreen && !document.hidden && playing;
    }

    function loop(ts) {
      raf = 0;
      if (!alive) return;
      if (lastTs && playing) {
        var dt = (ts - lastTs) / 1000;
        if (dt > 0) advance(Math.min(0.05, dt));
      }
      lastTs = ts;
      render();
      if (shouldRun()) raf = requestAnimationFrame(loop);
      else lastTs = 0;
    }

    function kick() {
      if (shouldRun() && !raf) {
        lastTs = 0;
        raf = requestAnimationFrame(loop);
      }
    }

    function pluck() {
      if (!audio || !soundOn || audio.state !== "running") return;
      var now = audio.currentTime;
      var partials = [246.94, 370.0, 493.88];
      var i, o, gn;
      for (i = 0; i < partials.length; i++) {
        o = audio.createOscillator();
        gn = audio.createGain();
        o.type = i === 0 ? "triangle" : "sine";
        o.frequency.value = partials[i];
        gn.gain.setValueAtTime(0.0001, now);
        gn.gain.exponentialRampToValueAtTime(0.16 / (i + 1), now + 0.02);
        gn.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
        o.connect(gn);
        gn.connect(filter);
        o.start(now);
        o.stop(now + 2.4);
      }
    }

    function ensureAudio() {
      if (audio) return true;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try {
        audio = new AC();
      } catch (err) {
        audio = null;
        return false;
      }
      master = audio.createGain();
      master.gain.value = 0.0001;
      master.connect(audio.destination);
      filter = audio.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 1100;
      filter.Q.value = 0.5;
      filter.connect(master);
      var freqs = [146.83, 147.35, 220.0];
      var gains = [0.06, 0.04, 0.035];
      var i, o, gn;
      for (i = 0; i < freqs.length; i++) {
        o = audio.createOscillator();
        gn = audio.createGain();
        o.type = "sine";
        o.frequency.value = freqs[i];
        gn.gain.value = gains[i];
        o.connect(gn);
        gn.connect(filter);
        o.start();
      }
      return true;
    }

    function syncAudio() {
      if (!audio || !master) return;
      var want = soundOn && onScreen && !document.hidden;
      try {
        if (want) {
          master.gain.setTargetAtTime(0.2, audio.currentTime, 0.06);
          if (audio.state !== "running") audio.resume();
        } else {
          master.gain.setTargetAtTime(0.0001, audio.currentTime, 0.04);
          if (audio.state === "running") audio.suspend();
        }
      } catch (err) {}
    }

    function setLang(next) {
      lang = String(next || "te").toLowerCase() === "en" ? "en" : "te";
      lastCoarse = "";
      applyStatic();
      render();
    }

    function selectEclipse(i) {
      index = i;
      prevDiamond = false;
      playing = !reduced;
      u = playing ? startU() : greatestU();
      /* startU checks `playing` via reduced && !playing. Set u after playing. */
      if (!playing) u = greatestU();
      else u = startU();
      applyStatic();
      render();
      kick();
    }

    function setMode(next) {
      if (mode === next) return;
      mode = next;
      prevDiamond = false;
      playing = !reduced;
      u = playing ? startU() : greatestU();
      applyStatic();
      render();
      kick();
    }

    /* Build the five discs. */
    var i, btn, dateEl, visEl, mini;
    for (i = 0; i < 5; i++) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "grah-pick";
      mini = document.createElement("canvas");
      mini.setAttribute("aria-hidden", "true");
      mini.width = 72;
      mini.height = 72;
      dateEl = document.createElement("span");
      dateEl.className = "grah-date";
      visEl = document.createElement("span");
      visEl.className = "grah-vis";
      btn.appendChild(mini);
      btn.appendChild(dateEl);
      btn.appendChild(visEl);
      el.picks.appendChild(btn);
      pickBtns.push({ btn: btn, date: dateEl, vis: visEl });
      minis.push(mini);
      (function (n) {
        btn.addEventListener("click", function () {
          selectEclipse(n);
        });
      })(i);
    }

    for (i = 0; i < 2; i++) {
      btn = document.createElement("button");
      btn.type = "button";
      btn.className = "grah-mode";
      el.modes.appendChild(btn);
      modeBtns.push(btn);
    }
    modeBtns[0].addEventListener("click", function () {
      setMode("narsampet");
    });
    modeBtns[1].addEventListener("click", function () {
      setMode("path");
    });

    el.play.addEventListener("click", function () {
      if (playing) playing = false;
      else {
        if (u >= 0.999) u = 0;
        playing = true;
      }
      text(el.play, playing ? COPY[lang].pause : COPY[lang].play);
      el.play.setAttribute("aria-pressed", playing ? "true" : "false");
      render();
      kick();
    });

    el.range.addEventListener("pointerdown", function () {
      dragging = true;
      playing = false;
      text(el.play, COPY[lang].play);
      el.play.setAttribute("aria-pressed", "false");
    });
    el.range.addEventListener("pointerup", function () {
      dragging = false;
    });
    el.range.addEventListener("pointercancel", function () {
      dragging = false;
    });
    el.range.addEventListener("input", function () {
      u = clamp(Number(el.range.value) / 1000, 0, 1);
      playing = false;
      render();
    });
    el.range.addEventListener("change", function () {
      dragging = false;
    });

    el.seva.addEventListener("click", function () {
      if (opts && typeof opts.onSeva === "function") opts.onSeva();
    });

    el.sound.addEventListener("click", function () {
      if (!soundOn) {
        if (!ensureAudio()) return;
        soundOn = true;
      } else {
        soundOn = false;
      }
      text(el.sound, soundOn ? COPY[lang].silence : COPY[lang].listen);
      el.sound.setAttribute("aria-pressed", soundOn ? "true" : "false");
      syncAudio();
    });

    /* Sideways drag on the sky scrubs time. A vertical move is left to the page. */
    var scrub = null;
    el.canvas.addEventListener("pointerdown", function (ev) {
      if (ev.pointerType === "mouse" && ev.button !== 0) return;
      scrub = { id: ev.pointerId, x: ev.clientX, y: ev.clientY, u0: u, lock: false };
    });
    el.canvas.addEventListener("pointermove", function (ev) {
      if (!scrub || ev.pointerId !== scrub.id) return;
      var dx = ev.clientX - scrub.x;
      var dy = ev.clientY - scrub.y;
      if (!scrub.lock) {
        if (dx * dx + dy * dy < 64) return;
        if (Math.abs(dy) > Math.abs(dx)) {
          scrub = null;
          return;
        }
        scrub.lock = true;
        playing = false;
        text(el.play, COPY[lang].play);
        el.play.setAttribute("aria-pressed", "false");
        try {
          el.canvas.setPointerCapture(ev.pointerId);
        } catch (err) {}
      }
      var width = view.w || 1;
      u = clamp(scrub.u0 + dx / Math.max(180, width), 0, 1);
      render();
    });
    function endScrub(ev) {
      if (!scrub || ev.pointerId !== scrub.id) return;
      scrub = null;
    }
    el.canvas.addEventListener("pointerup", endScrub);
    el.canvas.addEventListener("pointercancel", endScrub);

    var io = null;
    if (typeof IntersectionObserver === "function") {
      io = new IntersectionObserver(
        function (entries) {
          onScreen = !!(entries[0] && entries[0].isIntersecting);
          if (!onScreen) {
            if (raf) {
              cancelAnimationFrame(raf);
              raf = 0;
            }
            lastTs = 0;
            syncAudio();
          } else {
            render();
            syncAudio();
            kick();
          }
        },
        { threshold: 0.02 }
      );
      io.observe(root);
    }

    function onVis() {
      if (document.hidden) {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
        lastTs = 0;
      } else if (alive) {
        render();
        kick();
      }
      syncAudio();
    }
    document.addEventListener("visibilitychange", onVis);

    var mq = null;
    try {
      mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    } catch (err) {
      mq = null;
    }
    function onMq() {
      reduced = !!(mq && mq.matches);
      if (reduced) {
        playing = false;
        u = greatestU();
        text(el.play, COPY[lang].play);
        el.play.setAttribute("aria-pressed", "false");
      }
      render();
      kick();
    }
    if (mq) {
      if (mq.addEventListener) mq.addEventListener("change", onMq);
      else if (mq.addListener) mq.addListener(onMq);
    }

    var ro = null;
    function onResize() {
      if (!alive) return;
      layout();
      drawMinis();
      render();
    }
    if (typeof ResizeObserver === "function") {
      ro = new ResizeObserver(onResize);
      ro.observe(host);
    }
    window.addEventListener("resize", onResize);

    playing = !reduced;
    u = playing ? startU() : greatestU();
    applyStatic();

    requestAnimationFrame(function () {
      if (!alive) return;
      layout();
      drawMinis();
      render();
      kick();
    });

    function stop() {
      if (!alive) return;
      alive = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      if (io) io.disconnect();
      if (ro) ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", onResize);
      if (mq) {
        if (mq.removeEventListener) mq.removeEventListener("change", onMq);
        else if (mq.removeListener) mq.removeListener(onMq);
      }
      if (audio) {
        try {
          audio.close();
        } catch (err) {}
        audio = null;
      }
      if (style.parentNode) style.parentNode.removeChild(style);
      if (root.parentNode) root.parentNode.removeChild(root);
    }

    return { lang: setLang, stop: stop };
  };
})();
