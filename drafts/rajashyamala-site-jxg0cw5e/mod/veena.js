(function () {
  "use strict";

  const ratios = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2, 9 / 4];
  const words = {
    te: {
      instrument: "మోహన రాగ వీణ",
      notes: ["స", "రి", "గ", "ప", "ద", "స′", "రి′"],
      phrase: "ఒక పదం వినండి",
      stopPhrase: "వాయింపును ఆపండి",
      drone: "తంబూరా శ్రుతి",
      hint: "తీగలను దాటేలా వేలిని ఏటవాలుగా జరపండి లేదా 1–7 మీటలను నొక్కండి."
    },
    en: {
      instrument: "Veena in Mohanam",
      notes: ["Sa", "Ri", "Ga", "Pa", "Da", "Sa′", "Ri′"],
      phrase: "Hear a phrase",
      stopPhrase: "Stop phrase",
      drone: "Tanpura drone",
      hint: "Sweep diagonally across the strings or press 1–7."
    }
  };

  // An original Mohanam phrase. Seconds, string index, attack, and pitch inflection.
  const passage = [
    [0, 0, .65, 0], [.67, 1, .54, 20], [1.06, 2, .70, -27],
    [1.88, 3, .58, 0], [2.35, 4, .65, 27], [2.88, 5, .81, -20],
    [3.72, 6, .51, 21], [4.14, 5, .65, 0], [4.95, 4, .55, -24],
    [5.46, 3, .64, 12], [6.15, 2, .65, 29], [6.79, 1, .50, -19],
    [7.21, 2, .58, 0], [7.61, 3, .66, 0], [8.13, 4, .51, 18],
    [8.63, 3, .62, 0], [9.16, 2, .59, -24], [9.70, 1, .50, 12],
    [10.36, 0, .70, 0]
  ];
  const colors = ["#f3b61f", "#c79a4b", "#d81e7a", "#c2142f", "#c79a4b", "#f3b61f", "#d81e7a"];
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const mesh = 52;

  const css = [
    ".veena-widget,.veena-widget *{box-sizing:border-box}",
    ".veena-widget{position:relative;width:100%;min-width:0;min-height:260px;container-type:inline-size;color:#e6e9e1;font-size:15px;line-height:1.4}",
    ".veena-stage{position:relative;width:100%;height:188px;height:clamp(188px,23cqi,242px);isolation:isolate;touch-action:pan-y;border-radius:3px}",
    ".veena-stage:focus-visible,.veena-button:focus-visible{outline:2px solid #f3b61f;outline-offset:-3px}",
    ".veena-canvas{position:absolute;inset:0;display:block;width:100%;height:100%;cursor:crosshair}",
    ".veena-note{position:absolute;left:0;width:37px;text-align:center;transform:translateY(-50%);color:#e6e9e1;font-size:15px;font-weight:600;text-shadow:0 1px 3px #0d1110;pointer-events:none}",
    ".veena-footer{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:4px 16px;padding:3px 3px 5px}",
    ".veena-controls{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:7px;min-width:0}",
    ".veena-button{min-height:44px;max-width:100%;padding:5px 13px;border-radius:3px;border:1px solid #9e793c;background:#171a16;color:#e6e9e1;font:inherit;font-size:15px;line-height:1.35;cursor:pointer}",
    ".veena-button:hover,.veena-button[aria-pressed='true']{background:#332817;border-color:#c79a4b;color:#fff3d8}",
    ".veena-hint{margin:0;text-align:center;color:#e6e9e1;font-size:15px;text-shadow:0 1px 3px #0d1110}"
  ].join("\n");

  function make(tag, className, parent) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    parent.appendChild(node);
    return node;
  }

  window.VEENA = function (host, opts) {
    const root = make("div", "veena-widget", host);
    make("style", "", root).textContent = css;
    const stage = make("div", "veena-stage", root);
    stage.tabIndex = 0;
    stage.setAttribute("role", "group");
    const canvas = make("canvas", "veena-canvas", stage);
    canvas.setAttribute("aria-hidden", "true");
    const pen = canvas.getContext("2d");
    const strings = ratios.map((ratio, index) => {
      const label = make("span", "veena-note", stage);
      label.style.top = ((index + .62) / 7.24 * 100) + "%";
      label.setAttribute("aria-hidden", "true");
      return { frequency: 146.8 * ratio, label, hits: [], sample: null };
    });
    const footer = make("div", "veena-footer", root);
    const controls = make("div", "veena-controls", footer);
    const phraseButton = make("button", "veena-button", controls);
    const droneButton = make("button", "veena-button", controls);
    phraseButton.type = droneButton.type = "button";
    const hint = make("p", "veena-hint", footer);
    const hintId = "veena-hint-" + (++instance);
    hint.id = hintId;
    stage.setAttribute("aria-describedby", hintId);

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listeners = [];
    const pointers = new Map();
    const voices = new Set();
    const petals = [];
    let language;
    let width = 0, height = 0, pixelRatio = 0, frame = 0;
    let inView = true, running = !document.hidden, destroyed = false;
    let elapsed = 0, resumedAt = performance.now();
    let context, mix, droneBus, droneTimer, scheduleDrone, phrase;
    let droneOn = false;
    let audioAllowed = false;

    function listen(node, type, handler, options) {
      node.addEventListener(type, handler, options);
      listeners.push(() => node.removeEventListener(type, handler, options));
    }

    function updateWords() {
      const copy = words[language];
      root.lang = language;
      stage.setAttribute("aria-label", copy.instrument);
      strings.forEach((string, index) => { string.label.textContent = copy.notes[index]; });
      phraseButton.textContent = phrase ? copy.stopPhrase : copy.phrase;
      droneButton.textContent = copy.drone;
      droneButton.setAttribute("aria-pressed", String(droneOn));
      hint.textContent = copy.hint;
    }

    function lang(value) {
      language = value === "en" ? "en" : "te";
      updateWords();
    }

    function clock() {
      return (elapsed + (running ? performance.now() - resumedAt : 0)) / 1000;
    }

    function yFor(index) {
      return height * (index + .62) / 7.24;
    }

    function span() {
      return width - 53;
    }

    function displacement(index, u, time) {
      let offset = 0;
      for (const hit of strings[index].hits) {
        const age = time - hit.time;
        if (age < 0 || age > 2.2) continue;
        const phase = 2 * Math.PI * age * (5.1 + index * .44);
        const fundamental = Math.sin(Math.PI * u) * Math.cos(phase);
        const second = Math.sin(2 * Math.PI * u) * Math.cos(phase * 2) *
          .31 * Math.cos(Math.PI * hit.u) * Math.exp(-age * 2);
        offset += hit.direction * hit.power * 17 * Math.exp(-age * 3.1) * (fundamental + second);
      }
      return offset;
    }

    function drawPetals(time) {
      for (let i = petals.length - 1; i >= 0; i--) {
        const petal = petals[i];
        const age = time - petal.time;
        if (age >= petal.life) {
          petals.splice(i, 1);
          continue;
        }
        const fall = age - (1 - Math.exp(-2.7 * age)) / 2.7;
        const x = petal.x + petal.vx * (1 - Math.exp(-2 * age)) / 2 +
          Math.sin(age * 4 + petal.angle) * 5 * age;
        const y = petal.y + petal.vy * (1 - Math.exp(-2.7 * age)) / 2.7 + fall * 36;
        const tilt = .23 + .77 * Math.abs(Math.cos(petal.angle + age * 5));
        pen.save();
        pen.translate(x, y);
        pen.rotate(petal.angle + age * petal.spin);
        pen.scale(tilt * petal.size, petal.size);
        pen.globalAlpha = .88 * Math.min(1, (petal.life - age) * 2.3);
        const silk = pen.createLinearGradient(-3, -5, 3, 5);
        silk.addColorStop(0, "#fff8e3");
        silk.addColorStop(.47, "#e6e9e1");
        silk.addColorStop(1, "#9aab8e");
        pen.fillStyle = silk;
        pen.beginPath();
        pen.moveTo(0, 5);
        pen.bezierCurveTo(-2, 1, -5, -1, -3, -5);
        pen.bezierCurveTo(-1, -8, 4, -6, 4, -3);
        pen.bezierCurveTo(4, 0, 2, 2, 0, 5);
        pen.fill();
        pen.restore();
      }
    }

    function draw(time) {
      if (!pen || width < 54 || height < 1) return;
      pen.clearRect(0, 0, width, height);
      const length = span();
      const top = yFor(0) - 9;
      const bottom = yFor(6) + 9;
      const positions = [0, .19, .36, .51, .64, .75, .85, .94, 1];
      positions.forEach((fraction, index) => {
        const x = 39 + length * fraction;
        const w = index === 0 || index === positions.length - 1 ? 5 : 3;
        const metal = pen.createLinearGradient(x - w, 0, x + w, 0);
        metal.addColorStop(0, "#201c14");
        metal.addColorStop(.32, "#735635");
        metal.addColorStop(.49, "#dfb872");
        metal.addColorStop(.62, "#9d7843");
        metal.addColorStop(1, "#29251a");
        pen.fillStyle = "#0d1110";
        pen.fillRect(x - w, top + 2, w * 2 + 2, bottom - top);
        pen.fillStyle = metal;
        pen.fillRect(x - w, top, w * 2, bottom - top);
        pen.fillStyle = "#c79a4b";
        pen.fillRect(x - w + 1, top, w * 2 - 2, 1);
      });

      strings.forEach((string, index) => {
        const y = yFor(index);
        string.hits = string.hits.filter(hit => time - hit.time <= 2.2);
        const hit = string.hits[string.hits.length - 1];
        const glow = hit ? hit.power * Math.exp(-(time - hit.time) * 6) : 0;
        if (glow > .018) {
          const x = 39 + length * hit.u;
          const cast = pen.createRadialGradient(x, y, 0, x, y, 40 + glow * 28);
          cast.addColorStop(0, colors[index]);
          cast.addColorStop(1, colors[index] + "00");
          pen.globalAlpha = glow * .37;
          pen.fillStyle = cast;
          pen.fillRect(x - 70, y - 70, 140, 140);
          pen.globalAlpha = 1;
        }
        pen.beginPath();
        for (let step = 0; step <= mesh; step++) {
          const u = step / mesh;
          const px = 39 + u * length;
          const py = y + displacement(index, u, time);
          if (step === 0) pen.moveTo(px, py);
          else pen.lineTo(px, py);
        }
        pen.strokeStyle = "#0d1110";
        pen.lineWidth = 3.9 - index * .18;
        pen.stroke();
        if (glow > .018) {
          pen.save();
          pen.globalAlpha = clamp(glow * .8, 0, 1);
          pen.shadowColor = colors[index];
          pen.shadowBlur = 12 + glow * 9;
          pen.strokeStyle = colors[index];
          pen.lineWidth = 3.6;
          pen.stroke();
          pen.restore();
        }
        const wire = pen.createLinearGradient(39, 0, width - 14, 0);
        wire.addColorStop(0, "#aa8246");
        wire.addColorStop(.26, "#e5c68c");
        wire.addColorStop(.55, "#a98e66");
        wire.addColorStop(.78, "#e3d2ad");
        wire.addColorStop(1, "#987448");
        pen.strokeStyle = wire;
        pen.lineWidth = 1.85 - index * .12;
        pen.stroke();
      });
      drawPetals(time);
    }

    function resize() {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      if (width === rect.width && height === rect.height && pixelRatio === dpr) return;
      width = rect.width;
      height = rect.height;
      pixelRatio = dpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      if (pen && width && height) {
        pen.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
      }
      draw(clock());
    }

    function illuminate(index, power, u, direction, time) {
      const string = strings[index];
      string.hits.push({ power, u, direction, time });
      if (string.hits.length > 5) string.hits.shift();
      const count = power > .65 ? 3 : 2;
      for (let i = 0; i < count; i++) {
        petals.push({
          x: 39 + span() * u + (Math.random() - .5) * 10,
          y: yFor(index),
          vx: (Math.random() - .5) * (32 + 50 * power),
          vy: -15 - Math.random() * 29 * power,
          size: .62 + Math.random() * .62,
          angle: Math.random() * 2 * Math.PI,
          spin: (Math.random() - .5) * 5,
          life: 1.1 + Math.random() * .65,
          time
        });
      }
      if (petals.length > 54) petals.splice(0, petals.length - 54);
      requestFrame();
    }

    function requestFrame() {
      if (!frame && running && !destroyed) frame = requestAnimationFrame(tick);
    }

    function tick() {
      frame = 0;
      const time = clock();
      if (phrase) {
        const position = phrase.start === null ? time - phrase.visualStart : context.currentTime - phrase.start;
        while (phrase.next < passage.length && passage[phrase.next][0] <= position) {
          const [at, index, power] = passage[phrase.next++];
          illuminate(index, power, .71 + .09 * Math.sin(at * 1.7), 1, time);
        }
        if (position >= 12) endPhrase();
      }
      draw(time);
      if (phrase || petals.length || strings.some(string => string.hits.length)) requestFrame();
    }

    function buildAudio() {
      const Audio = window.AudioContext || window.webkitAudioContext;
      if (!Audio) return;
      try {
        context = new Audio({ latencyHint: "interactive" });
      } catch (_) {
        return;
      }
      mix = context.createGain();
      mix.gain.value = .83;
      const limiter = context.createDynamicsCompressor();
      limiter.threshold.value = -12;
      limiter.ratio.value = 4;
      limiter.attack.value = .002;
      mix.connect(limiter);
      limiter.connect(context.destination);
    }

    function syncAudio() {
      if (!context || destroyed) return;
      if (running && audioAllowed) {
        if (context.state !== "running") return context.resume().catch(() => {});
      } else if (context.state !== "closed") {
        return context.suspend().catch(() => {});
      }
    }

    function unlock(event) {
      if (!running || !event.isTrusted) return;
      audioAllowed = true;
      if (!context) buildAudio();
      return syncAudio();
    }

    // Fractional-delay Karplus–Strong. A tapered noise burst excites the
    // delay line; averaging adjacent samples models loss at the bridge.
    function stringSample(index) {
      const string = strings[index];
      if (string.sample) return string.sample;
      const rate = 24000;
      const delay = rate / string.frequency - .5;
      const whole = Math.floor(delay);
      const fraction = delay - whole;
      const period = whole + 2;
      const buffer = context.createBuffer(1, Math.round(rate * 2.65), rate);
      const data = buffer.getChannelData(0);
      const feedback = Math.exp(-1 / (string.frequency * .59));
      let previousNoise = 0;
      for (let i = 0; i < period; i++) {
        const noise = Math.random() * 2 - 1;
        const phase = Math.PI * i / (period - 1);
        data[i] = (.76 * noise + .22 * previousNoise) * Math.sin(phase) +
          .30 * Math.sin(2 * phase) + .12 * Math.sin(4 * phase);
        previousNoise = noise;
      }
      for (let i = period; i < data.length; i++) {
        const a = i - whole;
        const average = (data[a] + data[a - 1]) * .5;
        const older = (data[a - 1] + data[a - 2]) * .5;
        data[i] = feedback * (average + fraction * (older - average));
      }
      string.sample = buffer;
      return buffer;
    }

    function playString(index, power, at, bend, destination) {
      const source = context.createBufferSource();
      source.buffer = stringSample(index);
      const level = context.createGain();
      const bridge = context.createBiquadFilter();
      bridge.type = "lowpass";
      bridge.frequency.value = 1650 + power * 2450;
      const wood = context.createBiquadFilter();
      wood.type = "peaking";
      wood.frequency.value = 293;
      wood.Q.value = 1.05;
      wood.gain.value = 4;
      const air = context.createBiquadFilter();
      air.type = "peaking";
      air.frequency.value = 735;
      air.Q.value = 1.35;
      air.gain.value = 2.7;
      source.connect(bridge);
      bridge.connect(wood);
      wood.connect(air);
      air.connect(level);
      level.connect(destination || mix);
      level.gain.setValueAtTime(.21 + .29 * power, at);
      level.gain.setTargetAtTime(.0001, at + 1.62, .17);
      if (bend) {
        source.detune.setValueAtTime(bend * -.27, at);
        source.detune.linearRampToValueAtTime(bend, at + .16);
        source.detune.setTargetAtTime(0, at + .19, .12);
      }
      const voice = { source, level };
      voices.add(voice);
      source.onended = () => {
        voices.delete(voice);
        [source, bridge, wood, air, level].forEach(node => node.disconnect());
      };
      source.start(at);
      return voice;
    }

    function easeBend(voice) {
      if (!voice || !voices.has(voice)) return;
      const now = context.currentTime;
      voice.source.detune.cancelScheduledValues(now);
      voice.source.detune.setTargetAtTime(0, now, .075);
    }

    function manualPluck(index, power, u, direction, pointer) {
      if (!motion.matches || !pointer || pointer.down) {
        illuminate(index, power, u, direction, clock());
      }
      if (!context || !audioAllowed) return;
      const at = context.currentTime;
      const voice = playString(index, power, at, direction * (11 + power * 16));
      if (pointer && pointer.down) {
        easeBend(pointer.voice);
        pointer.voice = voice;
        voice.source.detune.setTargetAtTime(direction * 12, at + .39, .20);
      }
    }

    function endPhrase() {
      if (!phrase) return;
      const old = phrase;
      phrase = null;
      if (old.bus) {
        const now = context.currentTime;
        old.bus.gain.setTargetAtTime(0, now, .023);
        for (const voice of old.voices) {
          if (voices.has(voice)) voice.source.stop(now + .11);
        }
        const release = () => old.bus.disconnect();
        if (destroyed) release();
        else window.setTimeout(release, 180);
      }
      updateWords();
    }

    function audioPhrase(expected) {
      if (phrase !== expected || !running || !context || context.state !== "running") return;
      expected.bus = context.createGain();
      expected.bus.gain.value = .84;
      expected.bus.connect(mix);
      expected.start = context.currentTime + .008;
      expected.bus.gain.setTargetAtTime(0, expected.start + 11.85, .027);
      for (const [at, index, power, bend] of passage) {
        expected.voices.push(playString(index, power, expected.start + at, bend, expected.bus));
      }
    }

    function togglePhrase(event) {
      if (phrase) {
        endPhrase();
        return;
      }
      const ready = unlock(event);
      const next = { start: null, visualStart: clock(), next: 0, bus: null, voices: [] };
      phrase = next;
      updateWords();
      if (context && context.state === "running") {
        audioPhrase(next);
        requestFrame();
      } else if (ready) {
        ready.then(() => {
          if (phrase !== next) return;
          next.visualStart = clock();
          audioPhrase(next);
          requestFrame();
        });
      } else {
        requestFrame();
      }
    }

    function droneNote(frequency, at, beat) {
      const duration = 2.85;
      const envelope = context.createGain();
      const fundamental = context.createOscillator();
      const jawari = context.createOscillator();
      const octave = context.createGain();
      fundamental.type = "triangle";
      fundamental.frequency.value = frequency;
      jawari.type = "sine";
      jawari.frequency.value = frequency * 2.003;
      octave.gain.value = .28;
      fundamental.connect(envelope);
      jawari.connect(octave);
      octave.connect(envelope);
      envelope.connect(droneBus);
      envelope.gain.setValueAtTime(.0001, at);
      envelope.gain.exponentialRampToValueAtTime(beat ? .094 : .070, at + .027);
      envelope.gain.exponentialRampToValueAtTime(.003, at + 1.35);
      envelope.gain.exponentialRampToValueAtTime(.0001, at + duration - .03);
      fundamental.start(at);
      jawari.start(at);
      fundamental.stop(at + duration);
      jawari.stop(at + duration);
      jawari.onended = () => [fundamental, jawari, octave, envelope].forEach(node => node.disconnect());
    }

    function startDrone() {
      if (destroyed || !running || !droneOn || !context || context.state !== "running") return;
      if (droneBus) {
        if (!droneTimer) {
          scheduleDrone();
          droneTimer = window.setInterval(scheduleDrone, 75);
        }
        return;
      }
      droneBus = context.createGain();
      droneBus.gain.value = .66;
      droneBus.connect(mix);
      const order = [110.1, 146.8, 146.8, 73.4];
      let note = 0;
      let next = context.currentTime;
      scheduleDrone = function () {
        if (!running) return;
        const now = context.currentTime;
        next = Math.max(next, now);
        while (next <= now + .16) {
          droneNote(order[note], next + .004, note === 3);
          next += note === 3 ? 1.04 : .47;
          note = (note + 1) % order.length;
        }
      };
      scheduleDrone();
      droneTimer = window.setInterval(scheduleDrone, 75);
    }

    function stopDrone() {
      window.clearInterval(droneTimer);
      droneTimer = 0;
      scheduleDrone = null;
      if (!droneBus) return;
      const old = droneBus;
      droneBus = null;
      old.gain.setTargetAtTime(0, context.currentTime, .047);
      if (destroyed) old.disconnect();
      else window.setTimeout(() => old.disconnect(), 260);
    }

    function toggleDrone(event) {
      const ready = unlock(event);
      droneOn = !droneOn;
      updateWords();
      if (!droneOn) stopDrone();
      else if (ready) ready.then(startDrone);
      else startDrone();
    }

    // Test each line segment of the rendered standing wave against the
    // actual pointer segment, including skipped rows on fast sweeps.
    function crossings(from, to, time) {
      const length = span();
      const dx = to.x - from.x;
      const dy = to.y - from.y;
      if (length <= 0 || (!dx && !dy)) return [];
      const left = Math.min(from.x, to.x);
      const right = Math.max(from.x, to.x);
      if (right < 39 || left > 39 + length) return [];
      const first = clamp(Math.floor((left - 39) / length * mesh), 0, mesh - 1);
      const last = clamp(Math.floor((right - 39) / length * mesh), 0, mesh - 1);
      const segment = length / mesh;
      const results = [];
      for (let index = 0; index < strings.length; index++) {
        const center = yFor(index);
        if (center < Math.min(from.y, to.y) - 62 || center > Math.max(from.y, to.y) + 62) continue;
        let y = center + displacement(index, first / mesh, time);
        for (let step = first; step <= last; step++) {
          const x = 39 + step * segment;
          const nextY = center + displacement(index, (step + 1) / mesh, time);
          const slope = (nextY - y) / segment;
          const startSide = from.y - y - slope * (from.x - x);
          const endSide = to.y - y - slope * (to.x - x);
          if ((startSide < 0 && endSide >= 0) || (startSide > 0 && endSide <= 0)) {
            const t = startSide / (startSide - endSide);
            const fraction = (from.x + dx * t - x) / segment;
            if (fraction >= -1e-7 && fraction <= 1 + 1e-7) {
              results.push({ index, t, u: clamp((step + fraction) / mesh, 0, 1),
                direction: endSide > startSide ? 1 : -1 });
            }
          }
          y = nextY;
        }
      }
      return results.sort((a, b) => a.t - b.t);
    }

    function point(event, rect) {
      return { x: event.clientX - rect.left, y: event.clientY - rect.top, stamp: event.timeStamp };
    }

    function pointerDown(event) {
      if (!running || event.button !== 0) return;
      unlock(event);
      const at = point(event, stage.getBoundingClientRect());
      pointers.set(event.pointerId, { last: at, origin: at, down: true,
        intent: event.pointerType === "touch" ? "pending" : "play", strikes: [] });
      stage.focus({ preventScroll: true });
      if (stage.setPointerCapture) stage.setPointerCapture(event.pointerId);
    }

    function pointerMove(event) {
      if (!running) return;
      const rect = stage.getBoundingClientRect();
      let pointer = pointers.get(event.pointerId);
      if (!pointer) {
        if (event.pointerType === "touch") return;
        const at = point(event, rect);
        pointers.set(event.pointerId, { last: at, down: false, intent: "play", strikes: [] });
        return;
      }
      const samples = event.getCoalescedEvents ? event.getCoalescedEvents() : [];
      const now = clock();
      for (const move of samples.length ? samples : [event]) {
        const to = point(move, rect);
        let from = pointer.last;
        pointer.last = to;
        if (pointer.intent === "pending") {
          const x = Math.abs(to.x - pointer.origin.x);
          const y = Math.abs(to.y - pointer.origin.y);
          if (Math.max(x, y) < 7) continue;
          pointer.intent = x >= y ? "play" : "scroll";
          from = pointer.origin;
        }
        if (pointer.intent !== "play") continue;
        const distance = Math.hypot(to.x - from.x, to.y - from.y);
        if (!distance) continue;
        const speed = distance / Math.max(5, to.stamp - from.stamp);
        const pressure = move.pointerType === "pen" ? move.pressure : 0;
        const power = clamp(.27 + Math.sqrt(speed) * .32 + pressure * .20, .3, 1);
        let struck = false;
        for (const hit of crossings(from, to, now)) {
          const previous = pointer.strikes[hit.index];
          if (previous !== undefined && to.stamp - previous < 38) continue;
          pointer.strikes[hit.index] = to.stamp;
          manualPluck(hit.index, power, hit.u, hit.direction, pointer);
          struck = true;
        }
        if (!struck && pointer.voice && voices.has(pointer.voice)) {
          const bend = clamp((to.x - from.x) * 2.1 + (to.y - from.y) * 1.1, -46, 46);
          const audioTime = context.currentTime;
          pointer.voice.source.detune.cancelScheduledValues(audioTime);
          pointer.voice.source.detune.setTargetAtTime(bend, audioTime, .055);
        }
      }
    }

    function releasePointer(event) {
      const pointer = pointers.get(event.pointerId);
      if (pointer) easeBend(pointer.voice);
      pointers.delete(event.pointerId);
    }

    function keyPlay(event) {
      if (!running || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
      if (!/^[1-7]$/.test(event.key)) return;
      event.preventDefault();
      unlock(event);
      manualPluck(Number(event.key) - 1, .70, .72, 1, null);
    }

    function setRunning() {
      const next = inView && !document.hidden;
      if (next === running || destroyed) return;
      const now = performance.now();
      if (running) elapsed += now - resumedAt;
      running = next;
      if (running) {
        resumedAt = now;
        const pending = syncAudio();
        if (pending) pending.then(startDrone);
        else startDrone();
        requestFrame();
      } else {
        for (const pointer of pointers.values()) easeBend(pointer.voice);
        pointers.clear();
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        window.clearInterval(droneTimer);
        droneTimer = 0;
        syncAudio();
      }
    }

    function updateMotion() {
      if (motion.matches) {
        petals.length = 0;
        for (const string of strings) string.hits.length = 0;
      }
      draw(clock());
    }

    listen(stage, "pointerdown", pointerDown);
    listen(stage, "pointermove", pointerMove, { passive: true });
    listen(stage, "pointerup", releasePointer);
    listen(stage, "pointercancel", releasePointer);
    listen(stage, "lostpointercapture", releasePointer);
    listen(stage, "pointerleave", event => {
      if (!pointers.get(event.pointerId)?.down) releasePointer(event);
    });
    listen(root, "keydown", keyPlay);
    listen(phraseButton, "click", togglePhrase);
    listen(droneButton, "click", toggleDrone);
    listen(document, "visibilitychange", setRunning);
    listen(window, "resize", resize);
    if (motion.addEventListener) listen(motion, "change", updateMotion);
    else if (motion.addListener) {
      motion.addListener(updateMotion);
      listeners.push(() => motion.removeListener(updateMotion));
    }

    const sizeObserver = typeof ResizeObserver === "function" ? new ResizeObserver(resize) : null;
    if (sizeObserver) sizeObserver.observe(stage);
    const visibility = typeof IntersectionObserver === "function" ? new IntersectionObserver(entries => {
      inView = entries[entries.length - 1].isIntersecting;
      setRunning();
    }) : null;
    if (visibility) visibility.observe(root);

    lang(opts && opts.lang);
    resize();

    function stop() {
      if (destroyed) return;
      destroyed = true;
      if (frame) cancelAnimationFrame(frame);
      if (sizeObserver) sizeObserver.disconnect();
      if (visibility) visibility.disconnect();
      listeners.forEach(remove => remove());
      endPhrase();
      stopDrone();
      if (context && context.state !== "closed") context.close().catch(() => {});
      pointers.clear();
      root.remove();
    }

    return { lang, stop };
  };

  let instance = 0;
}());
