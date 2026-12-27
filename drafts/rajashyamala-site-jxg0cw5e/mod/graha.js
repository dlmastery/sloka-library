(function () {
  'use strict';

  const fullTurn = 2 * Math.PI;
  const north = -Math.PI / 2;
  const planets = [
    ['surya', 'సూర్యుడు', 'Surya', 'ఆదివారం', 'Sunday', '#f3b61f'],
    ['chandra', 'చంద్రుడు', 'Chandra', 'సోమవారం', 'Monday', '#e6e9e1'],
    ['kuja', 'కుజుడు', 'Kuja', 'మంగళవారం', 'Tuesday', '#e1535a'],
    ['budha', 'బుధుడు', 'Budha', 'బుధవారం', 'Wednesday', '#79aa79'],
    ['guru', 'గురుడు', 'Guru', 'గురువారం', 'Thursday', '#e8b56a'],
    ['shukra', 'శుక్రుడు', 'Shukra', 'శుక్రవారం', 'Friday', '#ed75ac'],
    ['shani', 'శని', 'Shani', 'శనివారం', 'Saturday', '#9aa99f'],
    ['rahu', 'రాహువు', 'Rahu', '', '', '#a8aba0'],
    ['ketu', 'కేతువు', 'Ketu', '', '', '#da906a'],
  ].map(([id, te, en, dayTe, dayEn, color]) => ({ id, te, en, dayTe, dayEn, color }));
  const teluguMarks = ['సూ', 'చం', 'కు', 'బు', 'గు', 'శు', 'శ', 'రా', 'కే'];

  const starLords = ['ketu', 'shukra', 'surya', 'chandra', 'kuja', 'rahu', 'guru', 'shani', 'budha'];
  const stars = [
    ['అశ్విని', 'Ashwini'], ['భరణి', 'Bharani'], ['కృత్తిక', 'Krittika'],
    ['రోహిణి', 'Rohini'], ['మృగశిర', 'Mrigashira'], ['ఆరుద్ర', 'Ardra'],
    ['పునర్వసు', 'Punarvasu'], ['పుష్యమి', 'Pushya'], ['ఆశ్లేష', 'Ashlesha'],
    ['మఖ', 'Magha'], ['పుబ్బ', 'Purva Phalguni'], ['ఉత్తర', 'Uttara Phalguni'],
    ['హస్త', 'Hasta'], ['చిత్ర', 'Chitra'], ['స్వాతి', 'Swati'],
    ['విశాఖ', 'Vishakha'], ['అనూరాధ', 'Anuradha'], ['జ్యేష్ఠ', 'Jyeshtha'],
    ['మూల', 'Mula'], ['పూర్వాషాఢ', 'Purva Ashadha'], ['ఉత్తరాషాఢ', 'Uttara Ashadha'],
    ['శ్రవణం', 'Shravana'], ['ధనిష్ఠ', 'Dhanishtha'], ['శతభిషం', 'Shatabhisha'],
    ['పూర్వాభాద్ర', 'Purva Bhadrapada'], ['ఉత్తరాభాద్ర', 'Uttara Bhadrapada'],
    ['రేవతి', 'Revati'],
  ].map(([te, en], index) => ({ te, en, lord: starLords[index % starLords.length] }));

  const signs = [
    ['మేషం', 'Mesha', 'kuja'], ['వృషభం', 'Vrishabha', 'shukra'],
    ['మిథునం', 'Mithuna', 'budha'], ['కర్కాటకం', 'Karkataka', 'chandra'],
    ['సింహం', 'Simha', 'surya'], ['కన్య', 'Kanya', 'budha'],
    ['తుల', 'Tula', 'shukra'], ['వృశ్చికం', 'Vrishchika', 'kuja'],
    ['ధనుస్సు', 'Dhanu', 'guru'], ['మకరం', 'Makara', 'shani'],
    ['కుంభం', 'Kumbha', 'shani'], ['మీనం', 'Meena', 'guru'],
  ].map(([te, en, lord]) => ({ te, en, lord }));

  const words = {
    te: {
      title: 'నవగ్రహ మండలం', hint: 'గ్రహాన్ని ఎంచుకోండి లేదా వలయాన్ని తిప్పండి.',
      sky: 'నక్షత్రాలు, రాశులు, నవగ్రహాలతో కూడిన మండలం',
      chooseStar: 'మీ నక్షత్రం', chooseSign: 'మీ రాశి', choose: 'ఎంచుకోండి',
      weekday: 'వారం', mantra: 'మంత్రం', signs: 'రాశులు', stars: 'నక్షత్రాలు',
      none: 'లేవు', chant: 'మంత్రం వినండి', pause: 'మంత్రాన్ని ఆపండి',
      film: 'వీడియో చూడండి', seva: 'ఈ గ్రహ సేవలు',
      audioError: 'మంత్ర ధ్వనిని వినిపించలేకపోయాం.',
      lord: (name, planet) => `${name} అధిపతి ${planet}.`,
    },
    en: {
      title: 'Navagraha Mandala', hint: 'Choose a graha or turn the wheel.',
      sky: 'Wheel of nakshatras, rashis and the nine grahas',
      chooseStar: 'Your nakshatra', chooseSign: 'Your rashi', choose: 'Select',
      weekday: 'Weekday', mantra: 'Mantra', signs: 'Rashis', stars: 'Nakshatras',
      none: 'None', chant: 'Hear the chant', pause: 'Pause the chant',
      film: 'Watch the film', seva: 'Sevas for this graha',
      audioError: 'The chant could not be played.',
      lord: (name, planet) => `${planet} governs ${name}.`,
    },
  };

  const css = `
    .graha-root, .graha-root * { box-sizing: border-box; }
    .graha-root { container-type: inline-size; color: #e6e9e1; background: #0d1110;
      border: 1px solid #56625a; border-radius: 18px; overflow: hidden; text-align: start;
      font-size: 16px; line-height: 1.5; color-scheme: dark; }
    .graha-layout { display: grid; gap: clamp(12px, 2.5cqw, 34px);
      padding: clamp(10px, 2.5cqw, 34px); align-items: start; }
    .graha-main, .graha-panel { min-width: 0; }
    .graha-title { margin: 0; text-align: center; color: #f3d99f; line-height: 1.25;
      font-size: clamp(24px, 4.1cqw, 45px); font-weight: 600; }
    .graha-hint { margin: 5px 0 8px; text-align: center; color: #d0d7ce; font-size: 15px; }
    .graha-stage { position: relative; isolation: isolate; width: 100%; aspect-ratio: 1;
      background: #0d1110; }
    .graha-canvas { display: block; width: 100%; height: 100%; touch-action: pan-y pinch-zoom;
      cursor: grab; }
    .graha-canvas.graha-dragging { cursor: grabbing; }
    .graha-orb, .graha-portrait { position: relative; isolation: isolate; border-radius: 50%;
      background: radial-gradient(circle at 34% 30%, var(--graha-light), #242c26 57%, #0d1110 82%);
      border: 1px solid #c79a4b; color: #fff3d5; padding: 0; }
    .graha-orb { position: absolute; display: grid; place-items: center; margin: 0;
      transform: translate(-50%, -50%); cursor: pointer; font: inherit; font-size: 15px;
      box-shadow: 0 0 8px #c79a4b66, 0 2px 5px #000; }
    .graha-orb[aria-pressed="true"] { border: 2px solid #ffe8a9; z-index: 2;
      box-shadow: 0 0 0 2px #c79a4b8c, 0 0 16px var(--graha-light); }
    .graha-orb:focus-visible { z-index: 3; }
    .graha-image { position: absolute; inset: 0; width: 100%; height: 100%;
      border-radius: 50%; object-fit: cover; object-position: center; color: transparent; }
    .graha-orb::after, .graha-portrait::after { content: ''; position: absolute; inset: 0;
      border-radius: 50%; pointer-events: none;
      background: radial-gradient(circle at 29% 23%, #fff2c73b, transparent 49%, #070b09a8 100%); }
    .graha-lookups { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px 12px; margin-top: 8px; }
    .graha-field { display: grid; gap: 4px; min-width: 0; font-size: 15px; }
    .graha-select, .graha-action { font: inherit; font-size: 15px; min-height: 44px;
      border: 1px solid #8b9a8f; border-radius: 7px; color: #f2f2e9; background: #18211b; }
    .graha-select { width: 100%; padding: 4px 6px; }
    .graha-select:focus-visible, .graha-action:focus-visible, .graha-orb:focus-visible {
      outline: 3px solid #ffd66d; outline-offset: 3px; }
    .graha-match { grid-column: 1 / -1; margin: 0; color: #f3d99f; font-size: 15px; }
    .graha-match:empty, .graha-audio-status:empty { display: none; }
    .graha-panel { padding: clamp(14px, 2.5cqw, 26px); border: 1px solid #56625a;
      border-radius: 12px; background: radial-gradient(ellipse at top left, #25352a, #111713 68%); }
    .graha-identity { display: flex; align-items: center; gap: 14px; }
    .graha-portrait { display: grid; place-items: center; flex: 0 0 auto; width: 66px; height: 66px;
      font-size: 24px; box-shadow: 0 0 16px #c79a4b35; }
    .graha-name { margin: 0; font-size: clamp(23px, 3cqw, 33px); line-height: 1.25; color: #f3d99f; }
    .graha-day { margin: 4px 0 0; color: #d0d7ce; font-size: 15px; }
    .graha-heading { margin: 15px 0 4px; color: #f3d99f; font-size: 16px; font-weight: 600; }
    .graha-copy { margin: 0; overflow-wrap: anywhere; }
    .graha-script { white-space: pre-wrap; }
    .graha-script + .graha-script { margin-top: 6px; }
    .graha-actions { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
    .graha-action { flex: 1 1 auto; padding: 6px 10px; cursor: pointer; }
    .graha-action:hover:enabled { border-color: #f3d99f; background: #2f4736; }
    .graha-action:disabled { opacity: .65; cursor: default; }
    .graha-seva { flex-basis: 100%; border-color: #e57c90; background: #701b30; }
    .graha-seva:hover:enabled { background: #8b2641; }
    .graha-audio-status { margin: 8px 0 0; color: #ffc7cd; font-size: 15px; }
    @container (min-width: 1010px) {
      .graha-layout { grid-template-columns: minmax(0, 2.4fr) minmax(260px, 1fr); align-items: center; }
    }
    .graha-root [hidden] { display: none; }
  `;

  function element(tag, className, parent) {
    const node = document.createElement(tag);
    node.className = `graha-${className}`;
    parent.appendChild(node);
    return node;
  }

  function wrapAngle(angle) {
    return Math.atan2(Math.sin(angle), Math.cos(angle));
  }

  function position(radius, angle) {
    return [radius * Math.cos(angle), radius * Math.sin(angle)];
  }

  function ringAngle(index, count) {
    return north + index * fullTurn / count;
  }

  function makeDust() {
    let seed = 1607;
    function sample() {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    return Array.from({ length: 540 }, () => [sample(), sample(), sample(), sample()]);
  }

  const dust = makeDust();

  window.GRAHA = function GRAHA(host, opts = {}) {
    const assets = new Map((opts.grahas || []).map((asset, index) => [asset.id || planets[index]?.id, asset]));
    const root = element('section', 'root', host);
    const style = document.createElement('style');
    style.textContent = css;
    root.appendChild(style);
    const layout = element('div', 'layout', root);
    const main = element('div', 'main', layout);
    const title = element('h2', 'title', main);
    const hint = element('p', 'hint', main);
    const stage = element('div', 'stage', main);
    const canvas = element('canvas', 'canvas', stage);
    canvas.setAttribute('role', 'img');
    const ctx = canvas.getContext('2d');
    const backdrop = document.createElement('canvas');
    const backdropCtx = backdrop.getContext('2d');
    const lookups = element('div', 'lookups', main);
    const controls = new AbortController();
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const lookupFields = [stars, signs].map(() => {
      const label = element('label', 'field', lookups);
      const text = element('span', 'field-text', label);
      const select = element('select', 'select', label);
      return { text, select };
    });
    const match = element('p', 'match', lookups);

    const panel = element('section', 'panel', layout);
    const identity = element('div', 'identity', panel);
    const portrait = element('div', 'portrait', identity);
    portrait.setAttribute('aria-hidden', 'true');
    const portraitMark = element('span', 'mark', portrait);
    const portraitImage = element('img', 'image', portrait);
    portraitImage.alt = '';
    const identityText = element('div', 'identity-text', identity);
    const name = element('h3', 'name', identityText);
    name.setAttribute('aria-live', 'polite');
    const day = element('p', 'day', identityText);
    const mantraHeading = element('h4', 'heading', panel);
    const deva = element('p', 'copy graha-script', panel);
    deva.lang = 'sa-Deva';
    const te = element('p', 'copy graha-script', panel);
    te.lang = 'sa-Telu';
    const signsHeading = element('h4', 'heading', panel);
    const signsCopy = element('p', 'copy', panel);
    const starsHeading = element('h4', 'heading', panel);
    const starsCopy = element('p', 'copy', panel);
    const actions = element('div', 'actions', panel);
    const chantButton = element('button', 'action', actions);
    const filmButton = element('button', 'action', actions);
    const sevaButton = element('button', 'action graha-seva', actions);
    [chantButton, filmButton, sevaButton].forEach(button => { button.type = 'button'; });
    const audioStatus = element('p', 'audio-status', panel);
    audioStatus.setAttribute('role', 'status');

    let language = opts.lang === 'en' ? 'en' : 'te';
    let selected = planets[0];
    let lookedUp = null;
    let size = 0;
    let density = 1;
    let labels = false;
    let font = 'inherit';
    let rotation = north - ringAngle(2, stars.length);
    let destination = rotation;
    let speed = 0;
    let time = 0;
    let previousFrame = null;
    let frame = 0;
    let intersecting = !('IntersectionObserver' in window);
    let stopped = false;
    let gesture = null;
    let audioPlayer = null;
    let audioContext = null;
    let audioSource = null;
    let audioFailed = false;

    function listen(target, type, handler) {
      target.addEventListener(type, handler, { signal: controls.signal });
    }

    function setImage(img, src) {
      if (src && img.getAttribute('src') === src) return;
      img.hidden = !src;
      if (!src) img.removeAttribute('src');
      else img.src = src;
    }

    listen(portraitImage, 'error', () => { portraitImage.hidden = true; });
    const orbs = planets.map((planet, index) => {
      const button = element('button', 'orb', stage);
      button.type = 'button';
      button.style.setProperty('--graha-light', planet.color);
      const mark = element('span', 'mark', button);
      mark.setAttribute('aria-hidden', 'true');
      const img = element('img', 'image', button);
      img.alt = '';
      listen(img, 'error', () => { img.hidden = true; });
      setImage(img, assets.get(planet.id)?.img);
      listen(button, 'click', () => choosePlanet(planet));
      const tilt = north + (index - 1) * fullTurn / 8;
      return { button, mark, tilt, eccentricity: 0.019 + (index % 3) * 0.008 };
    });

    function refreshSelect(field, items, caption) {
      field.text.textContent = caption;
      const value = field.select.value;
      const options = [new Option(words[language].choose, '')];
      items.forEach((item, index) => options.push(new Option(item[language], String(index))));
      field.select.replaceChildren(...options);
      field.select.value = value;
    }

    function refreshAudio() {
      const copy = words[language];
      chantButton.textContent = audioPlayer && !audioPlayer.paused ? copy.pause : copy.chant;
      chantButton.disabled = !assets.get(selected.id)?.audio;
      audioStatus.textContent = audioFailed ? copy.audioError : '';
    }

    function planetMark(index) {
      return language === 'te' ? teluguMarks[index] : planets[index].en[0];
    }

    function refreshPanel() {
      const copy = words[language];
      const asset = assets.get(selected.id) || {};
      const weekday = language === 'te' ? selected.dayTe : selected.dayEn;
      name.textContent = selected[language];
      day.hidden = !weekday;
      day.textContent = weekday ? `${copy.weekday} · ${weekday}` : '';
      portrait.style.setProperty('--graha-light', selected.color);
      portraitMark.textContent = planetMark(planets.indexOf(selected));
      setImage(portraitImage, asset.img);
      mantraHeading.textContent = copy.mantra;
      mantraHeading.hidden = !asset.deva && !asset.te;
      deva.textContent = asset.deva ?? '';
      deva.hidden = !asset.deva;
      te.textContent = asset.te ?? '';
      te.hidden = !asset.te;
      signsHeading.textContent = copy.signs;
      signsCopy.textContent = signs.filter(item => item.lord === selected.id)
        .map(item => item[language]).join(', ') || copy.none;
      starsHeading.textContent = copy.stars;
      starsCopy.textContent = stars.filter(item => item.lord === selected.id)
        .map(item => item[language]).join(', ');
      match.textContent = lookedUp ? copy.lord(lookedUp[language], selected[language]) : '';
      filmButton.textContent = copy.film;
      filmButton.disabled = typeof opts.onFilm !== 'function';
      sevaButton.textContent = copy.seva;
      sevaButton.disabled = typeof opts.onSeva !== 'function';
      orbs.forEach(({ button, mark }, index) => {
        const planet = planets[index];
        button.setAttribute('aria-pressed', String(planet === selected));
        button.setAttribute('aria-label', planet[language]);
        button.title = planet[language];
        mark.textContent = planetMark(index);
      });
      refreshAudio();
    }

    function releaseAudio() {
      const player = audioPlayer;
      audioPlayer = null;
      if (player) {
        player.pause();
        player.removeAttribute('src');
        player.load();
      }
      if (audioSource) audioSource.disconnect();
      audioSource = null;
      audioFailed = false;
    }

    listen(chantButton, 'click', () => {
      const src = assets.get(selected.id)?.audio;
      if (!src) return;
      if (audioPlayer && !audioPlayer.paused) {
        audioPlayer.pause();
        refreshAudio();
        return;
      }
      audioFailed = false;
      if (!audioPlayer) {
        const player = new Audio();
        audioPlayer = player;
        player.preload = 'none';
        player.src = src;
        ['play', 'pause', 'ended', 'error'].forEach(type => player.addEventListener(type, () => {
          if (stopped || player !== audioPlayer) return;
          if (type === 'error') audioFailed = true;
          refreshAudio();
        }));
        const AudioEngine = window.AudioContext || window.webkitAudioContext;
        // A media element may play a cross-origin URL that Web Audio cannot read.
        try {
          if (AudioEngine && new URL(player.src, document.baseURI).origin === window.location.origin) {
            audioContext ||= new AudioEngine();
            audioSource = audioContext.createMediaElementSource(player);
            audioSource.connect(audioContext.destination);
          }
        } catch (_) {
          audioSource = null;
        }
      }
      const player = audioPlayer;
      if (audioSource && audioContext.state === 'suspended') audioContext.resume().catch(() => {});
      player.play().catch(error => {
        if (stopped || player !== audioPlayer || error.name === 'AbortError') return;
        audioFailed = true;
        refreshAudio();
      });
      refreshAudio();
    });

    listen(filmButton, 'click', () => opts.onFilm?.(selected.id));
    listen(sevaButton, 'click', () => opts.onSeva?.(selected.id));

    function choosePlanet(planet, items, index) {
      if (selected !== planet) releaseAudio();
      selected = planet;
      lookedUp = items ? items[index] : null;
      lookupFields[0].select.value = items === stars ? String(index) : '';
      lookupFields[1].select.value = items === signs ? String(index) : '';
      const ring = items || stars;
      const sector = items ? index : stars.findIndex(item => item.lord === planet.id);
      destination = rotation + wrapAngle(north - ringAngle(sector, ring.length) - rotation);
      if (motion.matches || !canAnimate()) {
        rotation = destination;
        speed = 0;
      }
      refreshPanel();
      draw();
      syncAnimation();
    }

    [stars, signs].forEach((items, fieldIndex) => {
      const select = lookupFields[fieldIndex].select;
      listen(select, 'change', () => {
        if (select.value === '') {
          lookedUp = null;
          refreshPanel();
          return;
        }
        const index = Number(select.value);
        choosePlanet(planets.find(planet => planet.id === items[index].lord), items, index);
      });
    });

    function lang(value) {
      if (stopped || (value !== 'te' && value !== 'en')) return;
      language = value;
      root.lang = value;
      const copy = words[value];
      title.textContent = copy.title;
      hint.textContent = copy.hint;
      canvas.setAttribute('aria-label', copy.sky);
      refreshSelect(lookupFields[0], stars, copy.chooseStar);
      refreshSelect(lookupFields[1], signs, copy.chooseSign);
      refreshPanel();
      font = getComputedStyle(root).fontFamily;
      draw();
    }

    function canAnimate() {
      return !stopped && intersecting && !document.hidden;
    }

    function syncAnimation() {
      if (!canAnimate() || motion.matches) {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        previousFrame = null;
        if (!canAnimate() && audioPlayer && !audioPlayer.paused) audioPlayer.pause();
        return;
      }
      if (!frame && size) frame = requestAnimationFrame(animate);
    }

    function animate(now) {
      frame = 0;
      if (!canAnimate() || motion.matches) return;
      const dt = previousFrame === null ? 0 : Math.min((now - previousFrame) / 1000, 0.05);
      previousFrame = now;
      // Exact solution of a unit-mass, critically damped rotational spring.
      const displacement = rotation - destination;
      const decayRate = 7;
      const impulse = speed + decayRate * displacement;
      const decay = Math.exp(-decayRate * dt);
      rotation = destination + (displacement + impulse * dt) * decay;
      speed = (speed - decayRate * impulse * dt) * decay;
      time = (time + dt) % 192;
      draw();
      syncAnimation();
    }

    function circle(context, radius, stroke, width = 1) {
      context.beginPath();
      context.arc(0, 0, radius * size, 0, fullTurn);
      context.strokeStyle = stroke;
      context.lineWidth = width;
      context.stroke();
    }

    function paintBackdrop() {
      const sky = backdropCtx;
      sky.setTransform(density, 0, 0, density, 0, 0);
      sky.fillStyle = '#0d1110';
      sky.fillRect(0, 0, size, size);
      sky.save();
      sky.translate(size / 2, size / 2);
      const haze = sky.createRadialGradient(-size * .09, -size * .14, 0, 0, 0, size * .51);
      haze.addColorStop(0, '#253b2e');
      haze.addColorStop(.45, '#182820');
      haze.addColorStop(.82, '#0f1916');
      haze.addColorStop(1, '#0d1110');
      sky.fillStyle = haze;
      sky.fillRect(-size / 2, -size / 2, size, size);

      const metal = sky.createLinearGradient(-size * .36, -size * .34, size * .32, size * .35);
      metal.addColorStop(0, '#3a2b1b');
      metal.addColorStop(.24, '#b78c4b');
      metal.addColorStop(.42, '#514331');
      metal.addColorStop(.63, '#8b7249');
      metal.addColorStop(.8, '#42301e');
      metal.addColorStop(1, '#c79a4b');
      const bronzeWidth = Math.max(1.7, size * .004);
      circle(sky, .482, '#040705', bronzeWidth + 2);
      circle(sky, .479, metal, bronzeWidth);
      circle(sky, .471, '#745b38');
      circle(sky, .45, '#564c39');
      circle(sky, .334, metal, bronzeWidth);
      circle(sky, .327, '#332d23');
      circle(sky, .234, metal, bronzeWidth);
      circle(sky, .228, '#403725');
      circle(sky, .192, '#7e916258', 1);
      circle(sky, .077, '#c79a4b42', 1);

      dust.forEach(([x, y, intensity, grain], index) => {
        const dx = (x - .5) * size;
        const dy = (y - .5) * size;
        const radius = Math.hypot(dx, dy) / size;
        const star = intensity > .79 && index % 3 === 0 && (radius < .32 || radius > .48);
        const scale = star ? Math.max(.65, size * .0017 * (1 + grain)) : .65;
        sky.globalAlpha = star ? .28 + grain * .55 : .08 + grain * .19;
        sky.fillStyle = index % 5 === 0 ? '#f3d99f' : '#e6e9e1';
        sky.fillRect(dx, dy, scale, scale);
        if (star && grain > .89) {
          sky.globalAlpha *= .36;
          sky.fillRect(dx - scale, dy + scale * .35, scale * 3, .7);
          sky.fillRect(dx + scale * .35, dy - scale, .7, scale * 3);
        }
      });
      sky.restore();
    }

    function resize() {
      if (stopped) return;
      const width = stage.getBoundingClientRect().width;
      if (!width) return;
      const pixelRatio = Math.min(2, window.devicePixelRatio || 1);
      if (size === width && canvas.width === Math.round(width * pixelRatio)) return;
      size = width;
      density = pixelRatio;
      labels = size >= 640 && !window.matchMedia('(pointer: coarse)').matches;
      font = getComputedStyle(root).fontFamily;
      canvas.width = backdrop.width = Math.round(size * density);
      canvas.height = backdrop.height = Math.round(size * density);
      density = canvas.width / size;
      if (backdropCtx) paintBackdrop();
      orbs.forEach(({ button }, i) => {
        const diameter = Math.max(44, size * (i === 0 ? .115 : .083));
        button.style.width = `${diameter}px`;
        button.style.height = `${diameter}px`;
      });
      draw();
      syncAnimation();
    }

    function orbit(orb, index) {
      if (!index) return [0, 0];
      // Kepler's equation places each graha on an ellipse with Surya at a focus.
      const semiMajor = size * .192;
      const e = orb.eccentricity;
      const mean = time * fullTurn / 192 + .12;
      let anomaly = mean;
      for (let iteration = 0; iteration < 3; iteration++) {
        anomaly -= (anomaly - e * Math.sin(anomaly) - mean) / (1 - e * Math.cos(anomaly));
      }
      const x = semiMajor * (Math.cos(anomaly) - e);
      const y = semiMajor * Math.sqrt(1 - e * e) * Math.sin(anomaly);
      return [x * Math.cos(orb.tilt) - y * Math.sin(orb.tilt),
        x * Math.sin(orb.tilt) + y * Math.cos(orb.tilt)];
    }

    function radialLine(angle, from, to, color, width) {
      const [x1, y1] = position(size * from, angle);
      const [x2, y2] = position(size * to, angle);
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }

    function drawLabel(item, angle, radius, outer, active) {
      const [x, y] = position(size * radius, angle);
      let tilt = wrapAngle(angle + (outer ? 0 : Math.PI / 2));
      if (Math.abs(tilt) > Math.PI / 2) tilt += Math.PI;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(tilt);
      ctx.font = `${active ? 600 : 400} 15px ${font}`;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      ctx.fillStyle = active ? '#fff0bc' : '#dce2d9';
      const label = item[language];
      const parts = label.split(' ');
      if (outer && parts.length === 2 && ctx.measureText(label).width > size * .105) {
        ctx.fillText(parts[0], 0, -7.5);
        ctx.fillText(parts[1], 0, 7.5);
      } else {
        ctx.fillText(label, 0, 0);
      }
      ctx.restore();
    }

    function paintRing(items, outer, origin) {
      const turn = fullTurn / items.length;
      const edge = outer ? .469 : .324;
      const inner = outer ? .339 : .238;
      const pin = outer ? .459 : .314;
      const labelRadius = outer ? .396 : .273;
      items.forEach((item, index) => {
        const angle = ringAngle(index, items.length) + rotation;
        const active = item.lord === selected.id;
        const [x, y] = position(size * pin, angle);
        if (active) {
          ctx.beginPath();
          ctx.arc(0, 0, size * edge, angle - turn / 2, angle + turn / 2);
          ctx.arc(0, 0, size * inner, angle + turn / 2, angle - turn / 2, true);
          ctx.closePath();
          ctx.fillStyle = outer ? '#c79a4b22' : '#2f6b3c55';
          ctx.fill();

          const gradient = ctx.createLinearGradient(origin[0], origin[1], x, y);
          gradient.addColorStop(0, '#f3b61f28');
          gradient.addColorStop(.48, outer ? '#dbac6c75' : '#a1c6868f');
          gradient.addColorStop(1, '#ffe5a5db');
          const [bendX, bendY] = position(size * pin * .65, angle - .18);
          ctx.beginPath();
          ctx.moveTo(...origin);
          ctx.quadraticCurveTo(bendX, bendY, x, y);
          ctx.strokeStyle = outer ? '#c79a4b20' : '#8fbb782b';
          ctx.lineWidth = 5;
          ctx.stroke();
          ctx.strokeStyle = gradient;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
        radialLine(angle - turn / 2, inner, edge, '#c79a4b45', .8);
        if (outer) {
          radialLine(angle - turn / 3, .472, .477, '#c79a4b87', .75);
          radialLine(angle + turn / 3, .472, .477, '#c79a4b87', .75);
        }
        if (active) {
          ctx.beginPath();
          ctx.arc(x, y, 5, 0, fullTurn);
          ctx.fillStyle = '#f3b61f38';
          ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(x, y, active ? 2.35 : outer ? 1.2 : 1.75, 0, fullTurn);
        ctx.fillStyle = active ? '#ffe8a9' : outer ? '#bfa880' : '#a1b6a4';
        ctx.fill();
      });
      if (labels) items.forEach((item, index) => {
        drawLabel(item, ringAngle(index, items.length) + rotation, labelRadius, outer, item.lord === selected.id);
      });
    }

    function draw() {
      if (!size || stopped) return;
      const positions = orbs.map((orb, index) => {
        const [x, y] = orbit(orb, index);
        orb.button.style.left = `${size / 2 + x}px`;
        orb.button.style.top = `${size / 2 + y}px`;
        return [x, y];
      });
      if (!ctx) return;
      ctx.setTransform(density, 0, 0, density, 0, 0);
      if (backdropCtx) ctx.drawImage(backdrop, 0, 0, size, size);
      ctx.save();
      ctx.translate(size / 2, size / 2);
      const origin = positions[planets.indexOf(selected)];
      paintRing(stars, true, origin);
      paintRing(signs, false, origin);
      radialLine(north, .486, .494, '#f3d99f', 2);
      ctx.restore();
    }

    function pointerPosition(event) {
      const bounds = canvas.getBoundingClientRect();
      const x = event.clientX - bounds.left - size / 2;
      const y = event.clientY - bounds.top - size / 2;
      return { angle: Math.atan2(y, x), radius: Math.hypot(x, y) / size };
    }

    function ringAt(radius) {
      if (radius >= .333 && radius <= .489) return stars;
      if (radius >= .234 && radius < .333) return signs;
      return null;
    }

    listen(canvas, 'pointerdown', event => {
      if (gesture || !event.isPrimary || event.button !== 0 || !size) return;
      const { angle, radius } = pointerPosition(event);
      if (!ringAt(radius)) return;
      gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, angle, dragging: false };
    });

    listen(canvas, 'pointermove', event => {
      if (!gesture || event.pointerId !== gesture.id) return;
      const dx = event.clientX - gesture.x;
      const dy = event.clientY - gesture.y;
      if (!gesture.dragging) {
        if (Math.hypot(dx, dy) < 7) return;
        if (event.pointerType === 'touch' && Math.abs(dy) >= Math.abs(dx)) {
          gesture = null;
          return;
        }
        gesture.dragging = true;
        canvas.setPointerCapture(event.pointerId);
        canvas.classList.add('graha-dragging');
      }
      const { angle } = pointerPosition(event);
      rotation += wrapAngle(angle - gesture.angle);
      rotation = wrapAngle(rotation);
      destination = rotation;
      speed = 0;
      gesture.angle = angle;
      draw();
    });

    function endGesture(event, activate) {
      if (!gesture || event.pointerId !== gesture.id) return;
      const { dragging, x, y } = gesture;
      gesture = null;
      canvas.classList.remove('graha-dragging');
      if (!activate || dragging || Math.hypot(event.clientX - x, event.clientY - y) >= 7) return;
      const { angle, radius } = pointerPosition(event);
      const items = ringAt(radius);
      if (!items) return;
      const step = fullTurn / items.length;
      const slot = Math.round((angle - north - rotation) / step);
      const index = ((slot % items.length) + items.length) % items.length;
      choosePlanet(planets.find(planet => planet.id === items[index].lord), items, index);
    }

    listen(canvas, 'pointerup', event => endGesture(event, true));
    listen(canvas, 'pointercancel', event => endGesture(event, false));
    listen(canvas, 'lostpointercapture', event => endGesture(event, false));
    listen(canvas, 'pointerleave', event => {
      if (!canvas.hasPointerCapture(event.pointerId)) endGesture(event, false);
    });
    listen(document, 'visibilitychange', syncAnimation);
    listen(window, 'resize', resize);
    listen(motion, 'change', () => {
      if (motion.matches) {
        rotation = destination;
        speed = 0;
        draw();
      }
      syncAnimation();
    });

    const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      if (stopped) return;
      intersecting = entries[0].isIntersecting;
      syncAnimation();
    }) : null;
    observer?.observe(root);
    const resizer = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
    resizer?.observe(stage);
    lang(language);
    resize();

    function stop() {
      if (stopped) return;
      stopped = true;
      syncAnimation();
      observer?.disconnect();
      resizer?.disconnect();
      controls.abort();
      releaseAudio();
      if (audioContext && audioContext.state !== 'closed') audioContext.close().catch(() => {});
      root.remove();
    }

    return { lang, stop };
  };
})();
