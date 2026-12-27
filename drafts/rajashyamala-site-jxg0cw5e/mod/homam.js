/* homam.js — a self-contained interactive homam for an empty host element. */
(function () {
  "use strict";

  const TOTAL = 108;
  const TAU = Math.PI * 2;
  const COPY = {
    te: {
      offer: "ఆహుతి సమర్పించండి", again: "మళ్లీ ప్రారంభించండి",
      sound: "అగ్ని శబ్దం", count: "ఆహుతులు", svaha: "స్వాహా",
      complete: "పూర్ణాహుతి", peace: "108 ఆహుతులు పూర్తయ్యాయి. శాంతిః శాంతిః శాంతిః.",
      fire: "హోమాగ్నికి ఆహుతి సమర్పించండి",
      hint: "అగ్నిని తాకి లేదా బటన్‌ను నొక్కి నెయ్యి సమర్పించండి."
    },
    en: {
      offer: "Offer an ahuti", again: "Begin again",
      sound: "Fire sound", count: "Offerings", svaha: "Svāhā",
      complete: "Pūrṇāhuti", peace: "108 offerings complete. Peace, peace, peace.",
      fire: "Offer an ahuti to the sacred fire",
      hint: "Tap the fire or press the button to offer ghee."
    }
  };

  function installStyles() {
    if (document.getElementById("homa-fire-style")) return;
    const style = document.createElement("style");
    style.id = "homa-fire-style";
    style.textContent = [
      ".homa-root{box-sizing:border-box;width:100%;padding:clamp(8px,1.2vw,16px);color:#e6e9e1;background:#0d1110;border:1px solid #56625a;border-radius:16px;font-size:16px;line-height:1.5}",
      ".homa-root *{box-sizing:border-box}",
      ".homa-stage{position:relative;isolation:isolate;overflow:hidden;width:100%;height:auto;aspect-ratio:1.44;min-height:344px;max-height:650px;border:1px solid #3c453e;border-radius:10px;background:#0d1110}",
      ".homa-canvas{position:absolute;inset:0;width:100%;height:100%;display:block}",
      ".homa-hit{position:absolute;display:block;padding:0;border:0;border-radius:44%;background:transparent;cursor:pointer;touch-action:pan-y;-webkit-tap-highlight-color:transparent}",
      ".homa-hit:disabled{cursor:default;pointer-events:none}",
      ".homa-readout{position:absolute;top:12px;right:12px;max-width:calc(100% - 24px);padding:4px 11px;border:1px solid #786039;border-radius:6px;background:#131715;color:#e6e9e1;font-size:15px;pointer-events:none}",
      ".homa-number{margin-inline-start:.5em;color:#ffce69;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}",
      ".homa-complete{position:absolute;left:50%;bottom:10px;transform:translateX(-50%);width:max-content;max-width:calc(100% - 20px);margin:0;padding:5px 12px;border:1px solid #8b6836;border-radius:7px;background:#151710;color:#f7e7c5;text-align:center;font-size:15px;line-height:1.35;pointer-events:none}",
      ".homa-complete strong{color:#ffcf70;font-size:17px}",
      ".homa-words{position:absolute;inset:0;pointer-events:none;overflow:hidden}",
      ".homa-word{position:absolute;left:50%;top:0;white-space:nowrap;font-size:clamp(21px,3vw,35px);line-height:1.5;font-weight:600;color:#fff0be;text-shadow:0 1px 4px #160e08,0 0 15px #d17727}",
      ".homa-controls{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;padding-top:12px}",
      ".homa-btn{appearance:none;min-height:46px;max-width:100%;padding:8px 17px;border-radius:7px;border:1px solid #a98344;background:#262d27;color:#f2f4ed;font:inherit;font-size:16px;font-weight:600;line-height:1.35;cursor:pointer;touch-action:manipulation}",
      ".homa-btn:hover{border-color:#ffcd74}",
      ".homa-btn:active{filter:brightness(.9)}",
      ".homa-offer{background:linear-gradient(#ae1832,#811225);color:#fff6e9;border-color:#c79a4b}",
      ".homa-offer.homa-finished{background:#c79a4b;color:#161510}",
      ".homa-sound[aria-pressed=true]{background:#285333}",
      ".homa-btn:focus-visible,.homa-hit:focus-visible{outline:3px solid #ffce69;outline-offset:3px}",
      ".homa-hint{margin:8px 0 0;text-align:center;color:#bdc8bf;font-size:15px}",
      ".homa-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}"
    ].join("\n");
    document.head.appendChild(style);
  }

  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  const mix = (a, b, t) => a + (b - a) * t;
  const fract = x => x - Math.floor(x);
  function smooth(a, b, x) {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function random(seed) {
    return function () {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }

  function element(tag, className, parent) {
    const node = document.createElement(tag);
    node.className = className;
    parent.appendChild(node);
    return node;
  }

  /*
   * Screen coordinates are shared by both fire renderers. X spans ±1.28;
   * Y is height above the fuel in units of 180 scene pixels.
   * The field is the union of three independently advected plumes.
   */
  const FIRE_W = 256;
  const FIRE_H = 288;
  const FIRE_TOP = 250;
  const VERTEX = [
    "attribute vec2 corner;",
    "varying vec2 uv;",
    "void main(){uv=corner*.5+.5;gl_Position=vec4(corner,0.,1.);}"
  ].join("\n");

  const FRAGMENT = [
    "#ifdef GL_FRAGMENT_PRECISION_HIGH",
    "precision highp float;",
    "#else",
    "precision mediump float;",
    "#endif",
    "varying vec2 uv;",
    "uniform float surge, air;",
    "float hash(vec2 p){",
    "  vec3 q=fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));",
    "  q+=dot(q,q.yzx+19.19);return fract((q.x+q.y)*q.z);",
    "}",
    "float noise(vec2 p){",
    "  vec2 i=floor(p), f=fract(p);f=f*f*(3.-2.*f);",
    "  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),",
    "             mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);",
    "}",
    "float fbm(vec2 p){",
    "  float n=.54*noise(p);p=mat2(1.82,1.01,-1.01,1.82)*p+vec2(3.7,7.3);",
    "  n+=.27*noise(p);p=mat2(1.82,1.01,-1.01,1.82)*p+vec2(5.3,-2.4);",
    "  return n+.13*noise(p)+.06*noise(p*2.04+4.2);",
    "}",
    "float tongue(vec2 p,float root,float lift,float height,float phase){",
    "  float y=p.y-lift;",
    "  float h=max(y,0.)/(height*(1.+.64*surge));",
    "  if(h>1.24 || y<-.17 || abs(p.x-root)>.90)return -1.;",
    "  vec2 flow=vec2((p.x-root)*4.6,y*4.1-air+phase);",
    "  float bend=fbm(flow*vec2(.68,.72)+vec2(9.3,2.4))-.5;",
    "  float curl=fbm(flow*1.14+vec2(-3.2,7.1))-.5;",
    "  float sway=(bend*.99+curl*.22)*smoothstep(-.025,.66,y);",
    "  float center=root*(1.-.42*min(h,1.25))+sway;",
    "  float width=mix(.235,.074,smoothstep(.03,1.05,h));",
    "  width*=1.+.10*surge;",
    "  float d=abs(p.x-center)/width;",
    "  if(d>2.65)return -1.;",
    "  vec2 fold=flow+vec2(bend*1.95,curl*.91);",
    "  float billow=fbm(fold);",
    "  float lace=noise(fold*2.9+vec2(4.3,-6.7));",
    "  float cooling=.23*h+.37*h*h;",
    "  float bed=pow(max(-y,0.)/.122,1.25)*.52;",
    "  return .455-d*d*.26-cooling-bed+(billow-.5)*.97+(lace-.5)*.17;",
    "}",
    "void main(){",
    "  vec2 p=vec2((uv.x-.5)*2.56,(uv.y*288.-38.)/180.);",
    "  float a=tongue(p,-.47,.010,.61,2.1);",
    "  float b=tongue(p,-.022,.052,.79,9.2);",
    "  float c=tongue(p,.40,-.021,.59,18.4);",
    "  float field=max(a,max(b,c));",
    "  float alpha=smoothstep(-.075,.16,field)*(1.-smoothstep(.99,1.28,abs(p.x)));",
    "  alpha*=1.-smoothstep(1.19,1.36,p.y);",
    "  float core=clamp(field+.058*surge,0.,.73);",
    "  vec3 fire=mix(vec3(.62,.082,.015),vec3(1.,.31,.032),smoothstep(0.,.29,core));",
    "  fire=mix(fire,vec3(1.,.69,.21),smoothstep(.22,.54,core));",
    "  fire=mix(fire,vec3(1.,.88,.54),smoothstep(.49,.73,core));",
    "  float blue=(1.-smoothstep(.016,.113,abs(p.y-.004)))*smoothstep(.04,.29,field);",
    "  blue*=smoothstep(.37,.71,noise(vec2(p.x*12.4,-air*.83)));",
    "  fire=mix(fire,vec3(.37,.46,.86),blue*.84);",
    "  float high=max(p.y,0.);",
    "  vec2 drift=vec2(p.x*4.0,high*4.7-air*.53);",
    "  float w=fbm(drift+vec2(12.7,-1.6));",
    "  float ribbons=fbm(drift+vec2(w*2.9,0.));",
    "  float smoke=smoothstep(.51,.78,ribbons)*.24;",
    "  float offset=(p.x-(w-.46)*.81)/(.23+high*.34);smoke*=exp(-offset*offset);",
    "  smoke*=smoothstep(.31,.62,high)*(1.-smoothstep(.98,1.36,high));",
    "  smoke*=1.-smoothstep(.91,1.28,abs(p.x));",
    "  vec3 ash=mix(vec3(.51,.45,.39),vec3(.57,.59,.58),smoothstep(.45,1.12,high));",
    "  gl_FragColor=vec4(fire*alpha+ash*smoke*(1.-alpha),alpha+smoke*(1.-alpha));",
    "}"
  ].join("\n");

  function makeFireRenderer() {
    const gpu = document.createElement("canvas");
    const cpu = document.createElement("canvas");
    cpu.width = 112;
    cpu.height = 126;
    let bitmap, pixels, gl, program, buffer, uniforms;
    let lost = false;
    let ready = false;
    let lastFallback = -Infinity;

    function setup() {
      try {
        gl = gpu.getContext("webgl", {
          alpha: true, premultipliedAlpha: true, antialias: false,
          depth: false, stencil: false, preserveDrawingBuffer: false
        });
        if (!gl) return;
        function compile(type, source) {
          const shader = gl.createShader(type);
          gl.shaderSource(shader, source);
          gl.compileShader(shader);
          if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            gl.deleteShader(shader);
            return null;
          }
          return shader;
        }
        const vert = compile(gl.VERTEX_SHADER, VERTEX);
        const frag = compile(gl.FRAGMENT_SHADER, FRAGMENT);
        if (vert && frag) {
          program = gl.createProgram();
          gl.attachShader(program, vert);
          gl.attachShader(program, frag);
          gl.linkProgram(program);
          ready = !!gl.getProgramParameter(program, gl.LINK_STATUS);
        }
        if (vert) gl.deleteShader(vert);
        if (frag) gl.deleteShader(frag);
        if (!ready) return;
        gl.useProgram(program);
        buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
        const corner = gl.getAttribLocation(program, "corner");
        gl.enableVertexAttribArray(corner);
        gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
        uniforms = {
          surge: gl.getUniformLocation(program, "surge"),
          air: gl.getUniformLocation(program, "air")
        };
      } catch (_) {
        ready = false;
      }
    }

    function onLost(event) {
      event.preventDefault();
      lost = true;
      ready = false;
    }
    function onRestored() {
      lost = false;
      setup();
    }
    gpu.addEventListener("webglcontextlost", onLost);
    gpu.addEventListener("webglcontextrestored", onRestored);
    setup();

    /* A small Canvas 2D field keeps the detached tongues and dark air gaps. */
    const grain = new Float32Array(64 * 64);
    const rand = random(0x73a291);
    for (let i = 0; i < grain.length; i++) grain[i] = rand();
    function noise(x, y) {
      const ix = Math.floor(x), iy = Math.floor(y);
      const fx = x - ix, fy = y - iy;
      const a = fx * fx * (3 - 2 * fx), b = fy * fy * (3 - 2 * fy);
      const row0 = (iy & 63) * 64, row1 = ((iy + 1) & 63) * 64;
      const i0 = ix & 63, i1 = (ix + 1) & 63;
      return mix(mix(grain[row0 + i0], grain[row0 + i1], a),
        mix(grain[row1 + i0], grain[row1 + i1], a), b);
    }
    function fbm(x, y) {
      return .56 * noise(x, y) + .29 * noise(1.82 * x - y + 3.7, x + 1.82 * y + 7.3)
        + .15 * noise(3.12 * x - 2.2 * y + 5.3, 2.2 * x + 3.12 * y - 2.4);
    }
    function tongue(x, y, root, lift, height, phase, surge, air) {
      y -= lift;
      const h = Math.max(y, 0) / (height * (1 + .64 * surge));
      if (h > 1.24 || y < -.17 || Math.abs(x - root) > .87) return -1;
      const fx = (x - root) * 4.6;
      const fy = y * 4.1 - air + phase;
      const bend = fbm(fx * .68 + 9.3, fy * .72 + 2.4) - .5;
      const curl = fbm(fx * 1.14 - 3.2, fy * 1.14 + 7.1) - .5;
      const center = root * (1 - .42 * Math.min(h, 1.25)) +
        (bend * .99 + curl * .22) * smooth(-.025, .66, y);
      const width = mix(.235, .074, smooth(.03, 1.05, h)) * (1 + .10 * surge);
      const d = (x - center) / width;
      if (Math.abs(d) > 2.65) return -1;
      const px = fx + bend * 1.95, py = fy + curl * .91;
      return .455 - d * d * .26 - .23 * h - .37 * h * h -
        Math.pow(Math.max(-y, 0) / .122, 1.25) * .52 +
        (fbm(px, py) - .5) * .97 + (noise(px * 2.9 + 4.3, py * 2.9 - 6.7) - .5) * .17;
    }

    function paintFallback(time, surge, air) {
      if (!pixels) {
        bitmap = cpu.getContext("2d");
        pixels = bitmap.createImageData(cpu.width, cpu.height);
      }
      if (time - lastFallback < 1 / 26) return cpu;
      lastFallback = time;
      const data = pixels.data;
      let i = 0;
      for (let row = 0; row < cpu.height; row++) {
        const y = (FIRE_TOP - (row + .5) * FIRE_H / cpu.height) / 180;
        const upper = smooth(.31, .62, y) * (1 - smooth(.98, 1.36, y));
        for (let col = 0; col < cpu.width; col++, i += 4) {
          const x = ((col + .5) / cpu.width - .5) * 2.56;
          const field = Math.max(tongue(x, y, -.47, .010, .61, 2.1, surge, air),
            tongue(x, y, -.022, .052, .79, 9.2, surge, air),
            tongue(x, y, .40, -.021, .59, 18.4, surge, air));
          const alpha = smooth(-.075, .16, field) * (1 - smooth(.99, 1.28, Math.abs(x))) *
            (1 - smooth(1.19, 1.36, y));
          let smoke = 0;
          if (upper > 0 && Math.abs(x) < 1.2) {
            const drift = y * 4.7 - air * .53;
            const w = fbm(x * 4 + 12.7, drift - 1.6);
            const offset = (x - (w - .46) * .81) / (.23 + y * .34);
            smoke = smooth(.51, .78, fbm(x * 4 + w * 2.9, drift)) *
              .24 * Math.exp(-offset * offset) * upper * (1 - smooth(.91, 1.28, Math.abs(x)));
          }
          const haze = smoke * (1 - alpha);
          const opacity = alpha + haze;
          data[i + 3] = opacity * 255;
          if (opacity < .002) continue;
          const core = clamp(field + .058 * surge, 0, .73);
          const low = smooth(0, .29, core), hot = smooth(.22, .54, core), pale = smooth(.49, .73, core);
          const blue = (1 - smooth(.016, .113, Math.abs(y - .004))) * smooth(.04, .29, field) *
            smooth(.37, .71, noise(x * 12.4, -air * .83)) * .84;
          const r = mix(mix(158, 255, low), 94, blue);
          const g = mix(mix(mix(mix(21, 79, low), 176, hot), 224, pale), 117, blue);
          const b = mix(mix(mix(mix(4, 8, low), 54, hot), 138, pale), 219, blue);
          data[i] = (r * alpha + 141 * haze) / opacity;
          data[i + 1] = (g * alpha + 133 * haze) / opacity;
          data[i + 2] = (b * alpha + 126 * haze) / opacity;
        }
      }
      bitmap.putImageData(pixels, 0, 0);
      return cpu;
    }

    return {
      image(time, surge, air, scale) {
        if (!ready || lost || gl.isContextLost()) return paintFallback(time, surge, air);
        const density = clamp(scale * .91, .68, 1.45);
        const w = Math.round(FIRE_W * density), h = Math.round(FIRE_H * density);
        if (gpu.width !== w || gpu.height !== h) {
          gpu.width = w;
          gpu.height = h;
        }
        gl.viewport(0, 0, w, h);
        gl.uniform1f(uniforms.surge, surge);
        gl.uniform1f(uniforms.air, air % 4096);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        return gpu;
      },
      stop() {
        gpu.removeEventListener("webglcontextlost", onLost);
        gpu.removeEventListener("webglcontextrestored", onRestored);
        if (!gl || gl.isContextLost()) return;
        if (buffer) gl.deleteBuffer(buffer);
        if (program) gl.deleteProgram(program);
        const extension = gl.getExtension("WEBGL_lose_context");
        if (extension) extension.loseContext();
      }
    };
  }

  /* A pitched pinhole view of a square altar, with a slight turn to show two faces. */
  function project(x, z, height) {
    const across = .965 * x + .262 * z;
    const near = .965 * z - .262 * x;
    const depth = .819 * near + .574 * height;
    const k = 620 / (620 - depth);
    return [across * k, (.574 * near - .819 * height) * k];
  }

  const UPPER = 112;
  const OPENING = 85;
  const RIM = 53;
  const FLOOR = 9;
  const BASE = project(0, 8, 24);
  const BX = BASE[0];
  const BY = BASE[1];

  function point(edge, t, radius, height) {
    const u = mix(-radius, radius, t);
    if (edge === 0) return project(u, -radius, height);
    if (edge === 1) return project(radius, u, height);
    if (edge === 2) return project(-u, radius, height);
    return project(-radius, -u, height);
  }

  function polygon(ctx, points) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
  }

  function oval(ctx, x, y, rx, ry, color, angle) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle || 0, 0, TAU);
    ctx.fill();
  }

  function radial(ctx, x, y, radius, stops) {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    stops.forEach(([at, color]) => gradient.addColorStop(at, color));
    return gradient;
  }

  function createMasonry() {
    const rand = random(52135);
    const tiers = [], rear = [], front = [], inside = [], adornments = [];
    const shades = [.69, .73, .87, .70];

    function course(group, edge, r0, h0, r1, h1, bricks, stagger, shade, heat, soot) {
      const surface = (u, v) => point(edge, u, mix(r0, r1, v), mix(h0, h1, v));
      group.push({ mortar: [surface(0, 0), surface(1, 0), surface(1, 1), surface(0, 1)], soot });
      const cuts = [0];
      for (let k = 1; k <= bricks; k++) {
        const cut = (k - stagger + (rand() - .5) * .12) / bricks;
        if (cut > .025 && cut < .975) cuts.push(cut);
      }
      cuts.push(1);
      for (let k = 1; k < cuts.length; k++) {
        const a = cuts[k - 1] + .0026, b = cuts[k] - .0026;
        const bevel = Math.min(.008, (b - a) * .18);
        const shape = [
          surface(a + bevel, .048), surface(b - bevel, .048),
          surface(b, .14), surface(b - rand() * .003, .88),
          surface(b - bevel, .955), surface(a + bevel, .955),
          surface(a, .85), surface(a + rand() * .002, .18)
        ];
        const center = surface((a + b) / 2, .5);
        const freckles = [];
        for (let i = 0; i < (soot ? 5 : 11); i++) {
          const grain = surface(mix(a + bevel, b - bevel, rand()), mix(.16, .86, rand()));
          freckles.push([grain[0], grain[1], rand() * 1.35 + .28, rand() > .62]);
        }
        group.push({
          shape, freckles, x: center[0], y: center[1],
          tone: (102 + rand() * 34) * shade, heat,
          high: surface((a + b) * .5, .04), low: surface((a + b) * .5, .95)
        });
      }
    }

    [[142, 10, 10, 0], [127, 23, 15, .48], [112, RIM, 30, .16]].forEach((row, i) => {
      const [r, top, depth, stagger] = row;
      for (const edge of [3, 2]) {
        course(tiers, edge, r, top, r, top - depth, 6 - (i === 2 ? 1 : 0), stagger, shades[edge], .16, false);
        if (i < 2) course(tiers, edge, r, top, r - 15, top, 6, .68 - stagger, shades[edge] + .07, .25, false);
      }
    });
    for (let edge = 0; edge < 4; edge++) {
      course(edge < 2 ? rear : front, edge, UPPER, RIM, OPENING, RIM, 6, .12, shades[edge] + .11, .58, false);
      course(inside, edge, OPENING, RIM, 77, 32, 6, .4, .49, 1.02, true);
      course(inside, edge, 77, 32, 69, FLOOR, 6, .06, .36, .86, true);
      for (let k = 0; k < 5; k++) {
        const p = point(edge, (k + .52) / 5, 101, RIM + .4);
        adornments.push({ p, red: (k + edge) % 2 !== 0, near: edge >= 2 });
      }
    }
    return { tiers, rear, front, inside, adornments };
  }

  function drawMasonry(ctx, group, light, lampX) {
    for (const brick of group) {
      if (brick.mortar) {
        polygon(ctx, brick.mortar);
        ctx.fillStyle = brick.soot ? "#2d1e19" : "#41312a";
        ctx.fill();
        continue;
      }
      const [a, b] = brick.high, [c, d] = brick.low;
      const distance = ((brick.x - lampX) / 142) ** 2 + ((brick.y - BY) / 104) ** 2;
      const l = light * brick.heat / (1 + distance * 1.9);
      const gradient = ctx.createLinearGradient(a, b, c, d);
      const r = brick.tone + l * 93, g = brick.tone * .53 + l * 48, bl = brick.tone * .42 + l * 15;
      gradient.addColorStop(0, "rgb(" + (r + 18) + "," + (g + 10) + "," + (bl + 6) + ")");
      gradient.addColorStop(.20, "rgb(" + r + "," + g + "," + bl + ")");
      gradient.addColorStop(1, "rgb(" + r * .72 + "," + g * .73 + "," + bl * .77 + ")");
      polygon(ctx, brick.shape);
      ctx.fillStyle = gradient;
      ctx.fill();
      ctx.strokeStyle = "rgba(24,15,12,.45)";
      ctx.lineWidth = .7;
      ctx.stroke();
      for (const [x, y, size, bright] of brick.freckles) {
        ctx.fillStyle = bright ? "rgba(250,198,143,.13)" : "rgba(28,15,12,.22)";
        ctx.fillRect(x, y, size * 1.65, size * .66);
      }
    }
  }

  function drawRimDetails(ctx, masonry, front, light) {
    for (const dot of masonry.adornments) {
      if (dot.near !== front) continue;
      const [x, y] = dot.p;
      oval(ctx, x, y + .45, 4, 2.45, dot.red ? "#671429" : "#8b4d17");
      oval(ctx, x - .12, y - .32, 3.28, 1.98, dot.red ? "#c2142f" : "#f3b61f");
      oval(ctx, x - .89, y - .77, 1.68, .71, dot.red ? "rgba(255,126,132,.48)" : "rgba(255,236,156,.76)");
    }
    const edge = front ? 3 : 1;
    const [x, y] = point(edge, front ? .56 : .33, 106, RIM + 1);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(front ? -.72 : .79);
    ctx.lineCap = "round";
    for (let i = 0; i < 11; i++) {
      const f = i / 10;
      ctx.beginPath();
      ctx.moveTo(-12, 2.8 * f);
      ctx.quadraticCurveTo(3 + 9 * f, -2 - 7 * f, 23 + 9 * f, -4 - 14 * f);
      ctx.strokeStyle = ["#586543", "#879358", "#a39a5c", "#2f6b3c"][i % 4];
      ctx.lineWidth = .77 + .36 * light;
      ctx.stroke();
    }
    ctx.strokeStyle = "#b7a26d";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-6, -4);
    ctx.lineTo(-5, 4);
    ctx.stroke();
    ctx.restore();
  }

  function createFuel() {
    const rand = random(77403);
    const embers = [];
    for (let i = 0; i < 80; i++) {
      const angle = rand() * TAU;
      const radius = Math.sqrt(rand());
      const x = Math.cos(angle) * radius * 64, z = Math.sin(angle) * radius * 57;
      const points = [];
      const size = 2 + rand() * 6.2;
      for (let j = 0; j < 7; j++) {
        const a = j * TAU / 7;
        const r = size * mix(.64, 1.14, rand());
        points.push(project(x + r * Math.cos(a), z + r * Math.sin(a), FLOOR + 2 + rand() * 2));
      }
      embers.push({ at: project(x, z, FLOOR + 4), points, hot: rand(), phase: rand() * TAU, size });
    }
    embers.sort((a, b) => a.at[1] - b.at[1]);
    const logs = [
      [-49, -23, 44, 11, 9],
      [-17, -43, 33, 41, 8],
      [-48, 22, 40, -14, 10]
    ].map(([x1, z1, x2, z2, radius], index) => {
      const length = Math.hypot(x2 - x1, z2 - z1);
      const nx = (z2 - z1) / length, nz = (x1 - x2) / length;
      const height = FLOOR + radius + (index === 2 ? 5 : 2);
      function surface(t, angle, offset) {
        const r = radius * (1 + .08 * Math.sin(t * 14 + angle * 3)) + (offset || 0);
        return project(mix(x1, x2, t) + nx * r * Math.cos(angle),
          mix(z1, z2, t) + nz * r * Math.cos(angle), height + Math.sin(angle) * r);
      }
      const strips = [];
      for (let j = 0; j < 8; j++) {
        const a = -.38 + j * .365, b = a + .37;
        const line = [];
        for (let k = 0; k <= 11; k++) line.push(surface(k / 11, a));
        for (let k = 11; k >= 0; k--) line.push(surface(k / 11, b));
        strips.push({ line, shade: rand(), fire: j > 2 && j < 7 });
      }
      const grain = [];
      for (let j = 0; j < 29; j++) {
        const angle = rand() * 2.9 - .37;
        const start = rand() * .89;
        const end = Math.min(1, start + .035 + rand() * .29);
        grain.push({
          points: [surface(start, angle, .35), surface(mix(start, end, .46), angle + .13, .35),
            surface(end, angle - .075, .35)],
          hot: rand()
        });
      }
      const rings = [];
      for (let j = 0; j < 4; j++) {
        const ring = [];
        for (let k = 0; k < 13; k++) ring.push(surface(index === 2 ? 0 : 1, k * TAU / 13, -j * 2.05));
        rings.push(ring);
      }
      return { strips, grain, rings };
    });
    return { embers, logs };
  }

  function drawLog(ctx, log, light, time, silhouette) {
    if (!silhouette) {
      for (const strip of log.strips) {
        polygon(ctx, strip.line);
        const hot = strip.fire ? light * 12 : 0;
        const r = 25 + strip.shade * 23 + hot;
        ctx.fillStyle = "rgb(" + r + "," + (.70 * r) + "," + (.58 * r) + ")";
        ctx.fill();
      }
    }
    for (let j = 0; j < log.grain.length; j++) {
      const crack = log.grain[j];
      if (silhouette && (crack.hot < .87 || j % 2)) continue;
      const [a, b, c] = crack.points;
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.lineTo(c[0], c[1]);
      if (crack.hot > .71) {
        const pulse = .5 + .5 * Math.sin(time * 6.3 + j * 2.1);
        ctx.strokeStyle = "rgba(255," + (73 + 73 * pulse) + ",29," + (.36 + .43 * light) + ")";
        ctx.lineWidth = crack.hot > .91 ? 1.28 : .7;
      } else {
        ctx.strokeStyle = crack.hot < .45 ? "#1c1715" : "#795541";
        ctx.lineWidth = .7;
      }
      ctx.stroke();
    }
    if (silhouette) return;
    log.rings.forEach((ring, i) => {
      polygon(ctx, ring);
      if (i === 0) {
        ctx.fillStyle = "#2e211d";
        ctx.fill();
      }
      ctx.lineWidth = i === 0 ? 1.15 : .63;
      ctx.strokeStyle = i === 0 ? "#170f0d" : i === 2 ? "#935438" : "#564034";
      ctx.stroke();
    });
  }

  function drawFuel(ctx, fuel, light, time) {
    const bottom = [0, 1, 2, 3].map(edge => point(edge, 0, 69, FLOOR));
    polygon(ctx, bottom);
    ctx.fillStyle = radial(ctx, BX, BY + 18, 98, [
      [0, "#693123"], [.46, "#40251d"], [1, "#1d1614"]
    ]);
    ctx.fill();
    for (const ember of fuel.embers) {
      const [x, y] = ember.at;
      const temp = clamp(.18 + ember.hot * .58 + .16 * Math.sin(ember.phase + time * 4.1) + light * .13, 0, 1);
      if (temp > .59) {
        const glow = radial(ctx, x, y, ember.size * 2.1, [
          [0, "rgba(234,71,19," + temp * .46 + ")"], [1, "rgba(215,49,19,0)"]
        ]);
        oval(ctx, x, y, ember.size * 2.1, ember.size * 1.35, glow);
      }
      polygon(ctx, ember.points);
      ctx.fillStyle = ember.hot < .25 ? "#6f6357" : "#2e211c";
      ctx.fill();
      ctx.lineWidth = temp > .78 ? 1.5 : .72;
      ctx.strokeStyle = "rgba(255," + (28 + 129 * temp * temp) + ",25," + (temp * .78) + ")";
      ctx.stroke();
      if (temp > .76) oval(ctx, x, y, 1.3, .7, "#f4a140");
    }
    fuel.logs.forEach(log => drawLog(ctx, log, light, time, false));
  }
+
  function createMala() {
    const rand = random(108322);
    const beads = [];
    /* Sample the ellipse by arc length so even the turns have distinct beads. */
    const samples = [];
    let length = 0;
    for (let i = 0; i <= 864; i++) {
      const a = -Math.PI / 2 + i * TAU / 864;
      const s = Math.sin(a), x = Math.cos(a) * 247 + 7 * s, y = 37 + 108 * s;
      if (i) length += Math.hypot(x - samples[i - 1].x, y - samples[i - 1].y);
      samples.push({ x, y, s, length });
    }
    let j = 1;
    for (let i = 0; i < TOTAL; i++) {
      const distance = length * i / TOTAL;
      while (samples[j].length < distance) j++;
      const a = samples[j - 1], b = samples[j];
      const f = (distance - a.length) / (b.length - a.length);
      beads.push({
        x: mix(a.x, b.x, f), y: mix(a.y, b.y, f),
        r: (3.93 + rand() * .53) * (1 + .15 * mix(a.s, b.s, f)),
        rotation: rand() * Math.PI, pale: rand()
      });
    }
    return beads;
  }

  function drawMala(ctx, beads, front, count, light, time, pulseTime) {
    ctx.beginPath();
    let connected = false;
    for (let offset = 0; offset <= TOTAL; offset++) {
      const bead = beads[(offset + 27) % TOTAL];
      const near = bead.y >= 37;
      if (near !== front) {
        connected = false;
        continue;
      }
      if (connected) ctx.lineTo(bead.x, bead.y);
      else ctx.moveTo(bead.x, bead.y);
      connected = true;
    }
    ctx.strokeStyle = front ? "#8a6640" : "#573e28";
    ctx.lineWidth = 1.1;
    ctx.stroke();
    for (let i = 0; i < TOTAL; i++) {
      const bead = beads[i];
      if ((bead.y >= 37) !== front) continue;
      const {x, y, r} = bead;
      const lit = i < count;
      if (lit) {
        const pulse = i === count - 1 ? Math.max(0, 1 - (time - pulseTime) * 1.7) : 0;
        const radius = r * (2.35 + pulse * .8);
        const halo = radial(ctx, x, y, radius, [
          [0, "rgba(244,160,48," + (.27 + .37 * pulse) + ")"],
          [.44, "rgba(203,98,27,.19)"], [1, "rgba(203,98,27,0)"]
        ]);
        oval(ctx, x, y, radius, radius, halo);
      }
      oval(ctx, x + .48, y + 1.65, r + 1.0, r * .82, "rgba(0,0,0,.53)");
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(bead.rotation);
      const warm = (front ? 77 : 65) + light * 13 + bead.pale * 22;
      const color = radial(ctx, -r * .29, -r * .33, r * 1.32, lit ? [
        [0, "#ffe09a"], [.47, "#c88b3c"], [.76, "#9a4928"], [1, "#51251a"]
      ] : [
        [0, "rgb(" + (warm + 27) + "," + (warm * .66 + 10) + "," + warm * .47 + ")"],
        [.52, "rgb(" + warm + "," + warm * .61 + "," + warm * .43 + ")"], [1, "#211813"]
      ]);
      oval(ctx, 0, 0, r, .91 * r, color);
      ctx.lineWidth = .66;
      ctx.strokeStyle = lit ? "rgba(77,35,16,.69)" : "rgba(32,21,14,.78)";
      for (let q = -1; q <= 1; q++) {
        const bend = q * r * .83;
        ctx.beginPath();
        ctx.moveTo(q * r * .19, -.76 * r);
        ctx.bezierCurveTo(bend, -.49 * r, bend, .47 * r, q * r * .18, .77 * r);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function spoonPose(age) {
    const travel = 1 - smooth(0, .24, age) + smooth(.75, 1.15, age);
    const tilt = smooth(.14, .35, age) * (1 - smooth(.57, .91, age));
    const angle = -.23 - .21 * tilt;
    const x = BX + 103 + travel * 250, y = BY - 94 - travel * 45;
    return { x, y, angle, lipX: x - 28 * Math.cos(angle), lipY: y - 28 * Math.sin(angle) };
  }

  const POUR_BEGIN = .28;
  const POUR_END = .60;
  const FALL = .27;
  const IMPACT = POUR_BEGIN + FALL;
  const HIT_X = BX + 38;
  const HIT_Y = BY + 5;

  function drawStream(ctx, age) {
    if (age <= POUR_BEGIN || age >= POUR_END + FALL) return;
    const first = Math.max(0, (age - POUR_END) / FALL);
    const last = Math.min(1, (age - POUR_BEGIN) / FALL);
    ctx.beginPath();
    for (let j = 0; j <= 14; j++) {
      const f = mix(first, last, j / 14);
      const pose = spoonPose(age - f * FALL);
      const x = mix(pose.lipX, HIT_X, f) + Math.sin(f * 12 - age * 25) * f * 1.4;
      const y = mix(pose.lipY, HIT_Y, f * (.16 + .84 * f));
      if (j) ctx.lineTo(x, y);
      else ctx.moveTo(x, y);
    }
    ctx.lineCap = "round";
    ctx.lineWidth = 4.1;
    ctx.strokeStyle = "rgba(206,110,21,.26)";
    ctx.stroke();
    ctx.lineWidth = 1.65;
    const gold = ctx.createLinearGradient(0, BY - 90, 0, HIT_Y);
    gold.addColorStop(0, "#fff0af");
    gold.addColorStop(.4, "#e8aa36");
    gold.addColorStop(1, "#ffca65");
    ctx.strokeStyle = gold;
    ctx.stroke();
    ctx.lineCap = "butt";
  }

  function drawSpoon(ctx, age) {
    if (age < 0 || age >= 1.15) return;
    const pose = spoonPose(age);
    ctx.save();
    ctx.translate(pose.x, pose.y);
    ctx.rotate(pose.angle);
    const brass = ctx.createLinearGradient(0, -8, 0, 8);
    [[0, "#68451f"], [.22, "#c79a4b"], [.41, "#ffe5a2"], [.58, "#bb863c"],
      [.79, "#90612e"], [1, "#473015"]].forEach(([at, color]) => brass.addColorStop(at, color));
    ctx.fillStyle = brass;
    ctx.beginPath();
    ctx.moveTo(9, -4);
    ctx.lineTo(125, -6.5);
    ctx.bezierCurveTo(138, -7, 138, 7, 125, 7);
    ctx.lineTo(9, 4.5);
    ctx.closePath();
    ctx.fill();
    for (const x of [23, 28, 104, 110, 120]) {
      ctx.strokeStyle = "#775123";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(x, -6);
      ctx.quadraticCurveTo(x + 3, 0, x, 6.5);
      ctx.stroke();
      ctx.strokeStyle = "#e4bb6b";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    const bowl = ctx.createLinearGradient(0, -5, 1, 13);
    bowl.addColorStop(0, "#f2c777");
    bowl.addColorStop(.41, "#b98942");
    bowl.addColorStop(1, "#60411c");
    ctx.beginPath();
    ctx.moveTo(-28, 0);
    ctx.bezierCurveTo(-19, 15, 14, 17, 19, 3);
    ctx.bezierCurveTo(16, -10, -15, -9, -28, 0);
    ctx.fillStyle = bowl;
    ctx.fill();
    oval(ctx, -3, -.4, 20, 5.6, "#e3ba70", -.025);
    oval(ctx, -3.7, -.2, 18.25, 4.55, "#705021", -.025);
    const remains = 1 - .80 * smooth(POUR_BEGIN, POUR_END, age);
    oval(ctx, mix(-16, -4, remains), .58, 15.7 * remains, 2.7 * (.6 + .4 * remains), "#e6ad3b", -.045);
    oval(ctx, mix(-17, -11, remains), -.15, 5.5 * remains, .68, "#fff0ad", -.08);
    ctx.restore();
  }

  function makeSound() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    let context, master, noise, bodyFilter, timer;
    let enabled = false;
    let audible = false;

    function sample(kind, strength) {
      if (!audible || context.state !== "running") return;
      const pop = kind === "pop";
      const duration = pop ? .013 + Math.random() * .045 : .53;
      const source = context.createBufferSource();
      const filter = context.createBiquadFilter();
      const gain = context.createGain();
      const now = context.currentTime;
      const start = Math.random() * (noise.duration - duration);
      source.buffer = noise;
      filter.type = "bandpass";
      filter.Q.value = pop ? 1.1 : .73;
      filter.frequency.value = pop ? 1250 + Math.random() * 2800 : 420;
      if (!pop) filter.frequency.setTargetAtTime(930, now + .025, .10);
      gain.gain.setValueAtTime(.0001, now);
      gain.gain.linearRampToValueAtTime(strength * (pop ? .29 : .58), now + (pop ? .0015 : .065));
      gain.gain.exponentialRampToValueAtTime(.0001, now + duration);
      source.connect(filter).connect(gain).connect(master);
      source.start(now, start, duration);
    }

    function tick() {
      if (!audible) return;
      sample("pop", .18 + Math.random() * .66);
      timer = window.setTimeout(tick, 61 + Math.random() * 420);
    }

    function setup() {
      context = new Audio();
      master = context.createGain();
      master.gain.value = 0;
      master.connect(context.destination);
      const source = context.createBufferSource();
      noise = context.createBuffer(1, context.sampleRate * 3, context.sampleRate);
      const data = noise.getChannelData(0);
      let brown = 0;
      for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        brown = .944 * brown + .056 * white;
        const seam = Math.min(1, i / 512, (data.length - 1 - i) / 512);
        data[i] = (brown * .79 + white * .32) * seam;
      }
      source.buffer = noise;
      source.loop = true;
      bodyFilter = context.createBiquadFilter();
      bodyFilter.type = "lowpass";
      bodyFilter.frequency.value = 430;
      const bed = context.createGain();
      bed.gain.value = .46;
      source.connect(bodyFilter).connect(bed).connect(master);
      source.start();
    }

    function sync(visible) {
      const next = !!context && enabled && visible;
      if (next === audible) return;
      audible = next;
      clearTimeout(timer);
      if (!context) return;
      const now = context.currentTime;
      master.gain.cancelScheduledValues(now);
      if (audible) {
        master.gain.setTargetAtTime(.64, now, .042);
        context.resume().catch(() => {});
        tick();
      } else {
        master.gain.setValueAtTime(0, now);
        context.suspend().catch(() => {});
      }
    }
    return {
      supported: !!Audio,
      get enabled() { return enabled; },
      toggle(visible) {
        if (!Audio) return;
        if (!context) {
          try {
            setup();
          } catch (_) {
            if (context) context.close().catch(() => {});
            context = null;
            return;
          }
        }
        enabled = !enabled;
        sync(visible);
      },
      sync,
      flare(power) {
        if (!audible) return;
        const now = context.currentTime;
        bodyFilter.frequency.cancelScheduledValues(now);
        bodyFilter.frequency.setTargetAtTime(510 + 155 * power, now, .08);
        bodyFilter.frequency.setTargetAtTime(430, now + .29, .42);
        sample("wash", .32 + .20 * power);
      },
      stop() {
        enabled = false;
        sync(false);
        if (context) context.close().catch(() => {});
        context = null;
      }
    };
  }

  const mounted = new WeakMap();
  window.HOMAM = function HOMAM(host, opts) {
    if (!host) return { lang() {}, stop() {} };
    const previous = mounted.get(host);
    if (previous) previous.stop();
    host.textContent = "";
    installStyles();

    const root = element("div", "homa-root", host);
    const stage = element("div", "homa-stage", root);
    const canvas = element("canvas", "homa-canvas", stage);
    canvas.setAttribute("aria-hidden", "true");
    const hit = element("button", "homa-hit", stage);
    hit.type = "button";
    const words = element("div", "homa-words", stage);
    words.setAttribute("aria-hidden", "true");
    const readout = element("div", "homa-readout", stage);
    const countLabel = element("span", "homa-count-label", readout);
    const number = element("strong", "homa-number", readout);
    const complete = element("p", "homa-complete", stage);
    const completeTitle = element("strong", "homa-complete-title", complete);
    const peace = element("span", "homa-peace", complete);
    const controls = element("div", "homa-controls", root);
    const offer = element("button", "homa-btn homa-offer", controls);
    const soundButton = element("button", "homa-btn homa-sound", controls);
    offer.type = soundButton.type = "button";
    const hint = element("p", "homa-hint", root);
    const live = element("div", "homa-sr", root);
    live.setAttribute("role", "status");
    live.setAttribute("aria-atomic", "true");

    const ctx = canvas.getContext("2d", { alpha: false });
    const renderer = makeFireRenderer();
    const sound = makeSound();
    const masonry = createMasonry();
    const fuel = createFuel();
    const mala = createMala();
    const opening = [0, 1, 2, 3].map(edge => point(edge, 0, OPENING, RIM));
    const shimmer = document.createElement("canvas");
    const shimmerCtx = shimmer.getContext("2d");
    const motion = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    const rand = random(198303);
    const particles = [];
    const offerings = [];
    const inscriptions = [];
    const stone = [];
    for (let i = 0; i < 720; i++) {
      stone.push([(rand() - .5) * 1480, (rand() - .5) * 1170, .32 + rand() * 2.2, rand() < .45]);
    }

    let locale = opts && opts.lang === "en" ? "en" : "te";
    let reduced = !!(motion && motion.matches);
    let intersecting = typeof IntersectionObserver !== "function";
    let stopped = false;
    let count = 0;
    let announced = false;
    let time = 8.5, air = 9.6, surge = 0;
    let actionUntil = -Infinity;
    let lastBead = -Infinity;
    let farthestImpact = -Infinity;
    let lastTime = null, raf = null, layout = null, gesture = null;
    let baseLayer, baseCtx, resizeObserver, observer;

    function visible() {
      return !stopped && intersecting && !document.hidden;
    }

    function wordsNow() {
      const copy = COPY[locale];
      root.lang = locale;
      countLabel.textContent = copy.count;
      number.textContent = count + " / " + TOTAL;
      const finished = count === TOTAL;
      offer.textContent = finished ? copy.again : copy.offer;
      offer.classList.toggle("homa-finished", finished);
      hit.setAttribute("aria-label", copy.fire);
      hit.disabled = !ctx || finished || stopped;
      hint.textContent = copy.hint;
      soundButton.textContent = copy.sound;
      soundButton.setAttribute("aria-pressed", String(sound.enabled));
      complete.hidden = !finished;
      completeTitle.textContent = copy.complete;
      peace.textContent = " · " + copy.peace;
      inscriptions.forEach(word => { word.node.textContent = copy.svaha; });
      live.textContent = announced ? (finished ? copy.complete + ". " + copy.peace :
        copy.count + " " + count + " / " + TOTAL + ". " + copy.svaha + ".") : "";
    }

    function spawn(burst, advance) {
      if (particles.length >= 85) return;
      const lifetime = mix(.47, burst ? 1.67 : 1.44, rand());
      const age = advance ? lifetime * rand() * .85 : 0;
      const vy = -mix(66, burst ? 210 : 144, rand());
      const vx = (rand() - .5) * (burst ? 91 : 58);
      particles.push({
        x: (burst ? HIT_X : BX) + (rand() - .5) * (burst ? 24 : 116) + vx * age,
        y: BY - rand() * 14 + vy * age + 24 * age * age,
        vx, vy: vy + 48 * age, lifetime, age, phase: rand() * TAU,
        radius: .52 + rand() * (burst ? 1.22 : .75)
      });
    }
    for (let i = 0; i < 14; i++) spawn(false, true);

    function backdrop(L) {
      if (!baseLayer) {
        baseLayer = document.createElement("canvas");
        baseCtx = baseLayer.getContext("2d", { alpha: false });
      }
      baseLayer.width = canvas.width;
      baseLayer.height = canvas.height;
      baseCtx.setTransform(L.pixel, 0, 0, L.pixel, L.x * L.dpr, L.y * L.dpr);
      const bounds = [-L.x / L.scale, -L.y / L.scale, L.width / L.scale, L.height / L.scale];
      baseCtx.fillStyle = radial(baseCtx, -17, 12, Math.max(428, bounds[2] * .51), [
        [0, "#2c3028"], [.33, "#212521"], [.64, "#141a17"], [1, "#0d1110"]
      ]);
      baseCtx.fillRect(...bounds);
      for (const [x, y, r, pale] of stone) {
        baseCtx.fillStyle = pale ? "rgba(179,184,167,.095)" : "rgba(0,0,0,.29)";
        baseCtx.fillRect(x, y, r * 1.7, .48 + r * .32);
      }
      for (let row = -3; row <= 3; row++) {
        const y = 60 * row + row * row * 4.7;
        baseCtx.beginPath();
        baseCtx.moveTo(bounds[0], y - 18);
        baseCtx.lineTo(bounds[0] + bounds[2], y + 18);
        baseCtx.lineWidth = 1;
        baseCtx.strokeStyle = "rgba(4,7,5,.42)";
        baseCtx.stroke();
        baseCtx.translate(0, 1.2);
        baseCtx.beginPath();
        baseCtx.moveTo(bounds[0], y - 18);
        baseCtx.lineTo(bounds[0] + bounds[2], y + 18);
        baseCtx.strokeStyle = "rgba(119,133,118,.14)";
        baseCtx.stroke();
        baseCtx.translate(0, -1.2);
      }
    }

    function refract(L) {
      if (!shimmerCtx || ctx.canvas.width < 2) return;
      const left = BX - 84, top = BY - 235, width = 168, height = 168;
      const px = Math.round((L.x + left * L.scale) * L.dpr);
      const py = Math.round((L.y + top * L.scale) * L.dpr);
      const pw = Math.round(width * L.pixel), ph = Math.round(height * L.pixel);
      if (px < 0 || py < 0 || px + pw > canvas.width || py + ph > canvas.height || !pw || !ph) return;
      if (shimmer.width !== pw || shimmer.height !== ph) {
        shimmer.width = pw;
        shimmer.height = ph;
      }
      shimmerCtx.drawImage(canvas, px, py, pw, ph, 0, 0, pw, ph);
      ctx.save();
      const haze = radial(ctx, BX, top + height * .61, 85, [
        [0, "rgba(255,255,255,1)"], [1, "rgba(255,255,255,0)"]
      ]);
      /* The strips are faded by both height and distance from the convection column. */
      for (let j = 0; j < 17; j++) {
        const f = (j + .5) / 17;
        const y = top + j * height / 17;
        const shift = Math.sin(f * 19 - air * 1.7) * (1.3 + surge * 2.4) * Math.sin(f * Math.PI);
        const inset = 27 * (1 - f);
        ctx.globalAlpha = .36 * Math.sin(f * Math.PI);
        ctx.drawImage(shimmer, inset * L.pixel, j * ph / 17, (width - inset * 2) * L.pixel, ph / 17,
          left + inset + shift, y, width - inset * 2, height / 17);
      }
      ctx.globalAlpha = .035 + surge * .012;
      ctx.fillStyle = haze;
      ctx.fillRect(left, top, width, height);
      ctx.restore();
    }

    function paintParticles(L) {
      ctx.lineCap = "round";
      for (const p of particles) {
        const f = p.age / p.lifetime;
        const screenY = L.y + L.scale * p.y;
        const alpha = (1 - f) * smooth(12, 47, screenY);
        if (alpha <= 0) continue;
        ctx.strokeStyle = "rgba(255," + Math.round(mix(190, 67, f)) + "," +
          Math.round(mix(93, 27, f)) + "," + alpha + ")";
        ctx.lineWidth = p.radius;
        ctx.beginPath();
        ctx.moveTo(p.x - p.vx * .027, p.y - p.vy * .027);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
        if (f < .51) oval(ctx, p.x, p.y, p.radius * .52, p.radius * .65, "#ffda89");
      }
      ctx.lineCap = "butt";
    }

    function paintWords(L) {
      for (const word of inscriptions) {
        const age = time - word.start;
        const f = clamp(age / 1.48, 0, 1);
        const x = L.scale * (word.offset + f * word.drift);
        const y = Math.max(39, L.y + L.scale * (BY - 155 - f * 69));
        word.node.style.transform = "translate(calc(-50% + " + x + "px)," + y + "px)";
        word.node.style.opacity = String(smooth(0, .13, f) * (1 - smooth(.45, 1, f)));
      }
    }

    function render() {
      if (!layout || !ctx || stopped) return;
      const L = layout;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.drawImage(baseLayer, 0, 0);
      ctx.setTransform(L.pixel, 0, 0, L.pixel, L.x * L.dpr, L.y * L.dpr);
      const flicker = .5 + .22 * Math.sin(time * 8.7) + .16 * Math.sin(time * 17.3 + 1.1) +
        .11 * Math.cos(time * 31.7);
      const light = .37 + .28 * flicker + .49 * surge;
      const lampX = BX + 22 * Math.sin(time * 4.2) + 12 * Math.sin(time * 8.7);
      const floorGlow = radial(ctx, lampX, BY + 40, 255, [
        [0, "rgba(210,112,41," + light * .38 + ")"],
        [.49, "rgba(168,77,37," + light * .25 + ")"],
        [1, "rgba(168,77,37,0)"]
      ]);
      oval(ctx, lampX, BY + 40, 255, 157, floorGlow);
      if (count === TOTAL) {
        const gold = radial(ctx, 0, 53, 259, [
          [0, "rgba(249,163,53,0)"], [.58, "rgba(249,163,53,.035)"],
          [.83, "rgba(249,163,53,.14)"], [1, "rgba(249,163,53,0)"]
        ]);
        oval(ctx, 0, 53, 263, 138, gold);
      }
      drawMala(ctx, mala, false, count, light, time, lastBead);
      const shadow = radial(ctx, 4, 32, 172, [[0, "rgba(0,0,0,.91)"], [.71, "rgba(0,0,0,.65)"], [1, "rgba(0,0,0,0)"]]);
      ctx.save();
      ctx.translate(0, 21);
      ctx.scale(1, .65);
      oval(ctx, 4, 32, 183, 179, shadow);
      ctx.restore();
      drawMasonry(ctx, masonry.tiers, light, lampX);
      drawMasonry(ctx, masonry.rear, light, lampX);
      drawRimDetails(ctx, masonry, false, light);
      ctx.save();
      polygon(ctx, opening);
      ctx.clip();
      ctx.fillStyle = "#1c1512";
      ctx.fill();
      drawMasonry(ctx, masonry.inside, light, lampX);
      drawFuel(ctx, fuel, light, time);
      ctx.restore();
      refract(L);
      const aura = radial(ctx, lampX * .32, BY - 49 - surge * 22, 154, [
        [0, "rgba(213,81,22," + light * .25 + ")"],
        [.5, "rgba(183,61,21," + light * .10 + ")"], [1, "rgba(158,45,21,0)"]
      ]);
      oval(ctx, lampX * .32, BY - 49 - surge * 22, 154, 151, aura);
      const fire = renderer.image(time, surge, air, L.pixel);
      ctx.drawImage(fire, BX - FIRE_W / 2, BY - FIRE_TOP, FIRE_W, FIRE_H);
      for (const item of offerings) drawStream(ctx, time - item.start);
      ctx.save();
      polygon(ctx, opening);
      ctx.clip();
      drawLog(ctx, fuel.logs[2], light, time, true);
      ctx.restore();
      drawMasonry(ctx, masonry.front, light, lampX);
      drawRimDetails(ctx, masonry, true, light);
      paintParticles(L);
      drawMala(ctx, mala, true, count, light, time, lastBead);
      /* Keep the outgoing ladle visible until the next one reaches the scene. */
      let ladle;
      for (const item of offerings) {
        const age = time - item.start;
        if (age < 1.15 && (!ladle || age > .21)) ladle = item;
      }
      if (ladle) drawSpoon(ctx, time - ladle.start);
      paintWords(L);
    }

    function resize() {
      if (stopped || !ctx) return;
      const width = stage.clientWidth, height = stage.clientHeight;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (layout && layout.width === width && layout.height === height && layout.dpr === dpr) return;
      const scale = Math.min(width / 548, height / 480);
      const x = width * .5, y = height * .585;
      layout = { width, height, dpr, scale, pixel: dpr * scale, x, y };
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      hit.style.left = (x + (BX - 95) * scale) + "px";
      hit.style.top = (y + (BY - 224) * scale) + "px";
      hit.style.width = 190 * scale + "px";
      hit.style.height = 245 * scale + "px";
      backdrop(layout);
      render();
    }

    function step(dt) {
      time += dt;
      surge = 0;
      for (let i = offerings.length - 1; i >= 0; i--) {
        const item = offerings[i];
        const age = time - item.start - IMPACT;
        if (age >= 2) {
          offerings.splice(i, 1);
          continue;
        }
        if (age < 0) continue;
        if (!item.landed) {
          item.landed = true;
          const quiet = item.final || reduced;
          for (let j = 0; j < (quiet ? 7 : 18); j++) spawn(true, false);
          sound.flare(quiet ? .46 : .8);
        }
        const envelope = smooth(0, .12, age) * (1 - smooth(.25, 2, age));
        surge += envelope * item.power;
      }
      surge = 1 - Math.exp(-surge);
      air += dt * (3.32 + surge * 2.35);
      if (rand() < dt * (4 + surge * 12) && (!reduced || time < actionUntil - .3)) spawn(false, false);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.age += dt;
        if (p.age >= p.lifetime) {
          particles.splice(i, 1);
          continue;
        }
        p.vx += (Math.sin(time * 6 + p.phase) * 79 - p.vx * .54) * dt;
        p.vy += 48 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
      for (let i = inscriptions.length - 1; i >= 0; i--) {
        if (time - inscriptions[i].start >= 1.48) {
          inscriptions[i].node.remove();
          inscriptions.splice(i, 1);
        }
      }
    }

    function cancelFrame() {
      if (raf !== null) window.cancelAnimationFrame(raf);
      raf = null;
      lastTime = null;
    }

    function wake() {
      if (!ctx || !visible() || (reduced && time >= actionUntil) || raf !== null) return;
      raf = window.requestAnimationFrame(frame);
    }

    function frame(stamp) {
      raf = null;
      if (!visible()) {
        lastTime = null;
        return;
      }
      const dt = lastTime === null ? 0 : clamp((stamp - lastTime) / 1000, 0, .05);
      lastTime = stamp;
      step(dt);
      render();
      wake();
      if (raf === null) lastTime = null;
    }

    function onVisibility() {
      sound.sync(visible());
      if (visible()) wake();
      else cancelFrame();
    }

    function onMotion() {
      reduced = motion.matches;
      if (reduced && time >= actionUntil) cancelFrame();
      else wake();
    }

    function makeOffering() {
      if (stopped || count >= TOTAL) return;
      count++;
      announced = true;
      lastBead = time;
      const final = count === TOTAL;
      /*
       * Clicks before a pour lands share the same physical stream. Each click
       * contributes its own heat and bead, without queuing a stack of ladles.
       */
      const latest = offerings[offerings.length - 1];
      let start;
      if (latest && time - latest.start < .69) {
        latest.power += final ? .52 : .82;
        latest.final = final;
        if (latest.landed) {
          latest.start = Math.max(latest.start, time - IMPACT - .08);
          sound.flare(final ? .40 : .76);
          for (let j = 0; j < (final ? 4 : 8); j++) spawn(true, false);
        }
        start = latest.start;
      } else {
        start = time;
        offerings.push({ start, power: final ? .87 : 1.29, landed: false, final });
      }
      farthestImpact = Math.max(farthestImpact, start + IMPACT);
      actionUntil = farthestImpact + 2.12;

      const node = element("span", "homa-word", words);
      node.style.opacity = "0";
      inscriptions.push({
        node, start: Math.max(time, start + IMPACT - .11),
        offset: inscriptions.length ? (count % 2 ? -1 : 1) * (30 + rand() * 18) : 0,
        drift: (rand() - .5) * 35
      });
      if (inscriptions.length > 7) inscriptions.shift().node.remove();
      if (final && document.activeElement === hit) offer.focus();
      wordsNow();
      if (visible()) wake();
    }

    function onOffer() {
      if (count < TOTAL) {
        makeOffering();
        return;
      }
      count = 0;
      announced = false;
      offerings.length = 0;
      inscriptions.splice(0).forEach(word => word.node.remove());
      farthestImpact = -Infinity;
      surge = 0;
      actionUntil = time;
      wordsNow();
      render();
    }

    function onSound() {
      sound.toggle(visible());
      wordsNow();
    }

    function onDown(event) {
      if (!event.isPrimary || event.button !== 0) return;
      gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, at: event.timeStamp, moved: false };
    }

    function onMove(event) {
      if (gesture && gesture.id === event.pointerId &&
        Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 12) gesture.moved = true;
    }

    function onCancel() {
      gesture = null;
    }

    function onHitClick(event) {
      const tap = gesture;
      gesture = null;
      if (event.detail === 0 || (tap && !tap.moved && event.timeStamp - tap.at < 760 &&
        Math.hypot(event.clientX - tap.x, event.clientY - tap.y) <= 12)) makeOffering();
    }

    offer.addEventListener("click", onOffer);
    soundButton.addEventListener("click", onSound);
    hit.addEventListener("pointerdown", onDown);
    hit.addEventListener("pointermove", onMove);
    hit.addEventListener("pointercancel", onCancel);
    hit.addEventListener("click", onHitClick);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", resize);
    if (motion) {
      if (motion.addEventListener) motion.addEventListener("change", onMotion);
      else motion.addListener(onMotion);
    }
    if (typeof ResizeObserver === "function") {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(stage);
    }
    if (typeof IntersectionObserver === "function") {
      observer = new IntersectionObserver(entries => {
        if (!entries.length || stopped) return;
        intersecting = entries[entries.length - 1].isIntersecting;
        onVisibility();
      });
      observer.observe(stage);
    }
    soundButton.hidden = !sound.supported;
    if (!ctx) offer.disabled = true;
    wordsNow();
    resize();
    wake();

    const api = {
      lang(value) {
        if (stopped) return;
        locale = value === "en" ? "en" : "te";
        wordsNow();
      },
      stop() {
        if (stopped) return;
        stopped = true;
        cancelFrame();
        sound.stop();
        renderer.stop();
        if (observer) observer.disconnect();
        if (resizeObserver) resizeObserver.disconnect();
        document.removeEventListener("visibilitychange", onVisibility);
        window.removeEventListener("resize", resize);
        if (motion) {
          if (motion.removeEventListener) motion.removeEventListener("change", onMotion);
          else motion.removeListener(onMotion);
        }
        hit.removeEventListener("pointerdown", onDown);
        hit.removeEventListener("pointermove", onMove);
        hit.removeEventListener("pointercancel", onCancel);
        hit.removeEventListener("click", onHitClick);
        offer.removeEventListener("click", onOffer);
        soundButton.removeEventListener("click", onSound);
        hit.disabled = offer.disabled = soundButton.disabled = true;
        soundButton.setAttribute("aria-pressed", "false");
        mounted.delete(host);
      }
    };
    mounted.set(host, api);
    return api;
  };
})();


