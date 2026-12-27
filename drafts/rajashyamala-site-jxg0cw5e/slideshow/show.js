(() => {
  'use strict';

  const slides = [{"id":"welcome","href":"#/temple","te":{"title":"శ్రీ మాతంగి రాజశ్యామల ఆలయం","line":"శాంతి నగర్, నర్సంపేటలోని ఈ పవిత్ర సన్నిధికి హృదయపూర్వక స్వాగతం.","btn":"ఆలయం చూడండి"},"en":{"title":"Welcome to the Temple","line":"Welcome to our peaceful temple in Shanti Nagar, Narsampet.","btn":"Visit Temple Page"},"type":"photo","img":"img/welcome.webp","size":[720,960],"focus":"50% 35%"},{"id":"matangi","href":"#/temple","te":{"title":"శ్రీ మాతంగి రాజశ్యామల","line":"జ్ఞానం, వాక్కు, సంగీత కళల తల్లి, దశమహావిద్యల్లో తొమ్మిదవ రూపం.","btn":"ఆలయ దేవతలు"},"en":{"title":"Goddess Matangi Rajashyamala","line":"Mother of knowledge, speech, and the arts; ninth of the Mahavidyas.","btn":"See Our Deities"},"type":"photo","img":"img/matangi.webp","size":[720,960],"focus":"50% 30%"},{"id":"linga","href":"#/temple","te":{"title":"శ్రీ నాగ అమృత లింగేశ్వరుడు","line":"శివుని అమృతమయ లింగ రూపం, ఈ పవిత్ర క్షేత్ర పాలకుడు.","btn":"ఆలయ దేవతలు"},"en":{"title":"Lord Naga Amruta Lingeshwara","line":"Lord Shiva in his nectar form, gentle guardian of this sacred place.","btn":"See Our Deities"},"type":"photo","img":"img/linga.webp","size":[940,1400],"focus":"50% 40%"},{"id":"deities","href":"#/temple","te":{"title":"ఒకే సన్నిధి, ఒకే అనుగ్రహం","line":"అమ్మవారు, స్వామివారు కలిసి భక్తులకు శాంతి, కరుణాశీస్సులు అందిస్తారు.","btn":"దర్శనం చూడండి"},"en":{"title":"Together, One Blessing","line":"Goddess Matangi and Lord Lingeshwara sit together, offering one gentle blessing.","btn":"Open Darshan Page"},"type":"poster","img":{"te":"img/deities_te.webp","en":"img/deities_en.webp"},"size":[1792,1008]},{"id":"dream","href":"#/temple","te":{"title":"ఒక కలగా మొదలైంది","line":"నిశాంత్ గారి కలలో వచ్చిన దైవ సంకేతంతో ఈ ఆలయం ప్రారంభమైంది.","btn":"ఆలయ కథ"},"en":{"title":"It Began With a Dream","line":"This temple began with a sacred dream of Nishant garu.","btn":"Read Temple Story"},"type":"art","img":"img/dream.webp","size":[864,1152]},{"id":"land","href":"#/temple","te":{"title":"తల్లి ఇచ్చిన పుణ్యభూమి","line":"ఆయన తల్లి గారు గోశాల స్థలాన్ని ఆలయ నిర్మాణానికి భక్తితో ఇచ్చారు.","btn":"ఆలయ కథ"},"en":{"title":"Land Given in Devotion","line":"His mother lovingly gave the goshala land to build this temple.","btn":"Read Temple Story"},"type":"art","img":"img/land.webp","size":[864,1152]},{"id":"consecration","href":"#/temple","te":{"title":"శ్రీ పంచమి ప్రతిష్ఠ","line":"ఫిబ్రవరి 2025లో ఐదు రోజుల పవిత్ర ప్రతిష్ఠాపన మహోత్సవం.","btn":"ప్రతిష్ఠ వివరాలు"},"en":{"title":"Consecration at Sri Panchami","line":"Five days of sacred pratishtha ceremonies, February 2025.","btn":"Read Temple Story"},"type":"art","img":"img/consecration.webp","size":[864,1152]},{"id":"priests","href":"#/priests","te":{"title":"మా అర్చకులు","line":"ప్రధాన అర్చకులు వెంకట సత్యనారాయణ శర్మ. ఆలయ ధర్మకర్త (ట్రస్ట్ చైర్మన్), అర్చకులు నిశాంత్ శర్మ.","btn":"మా అర్చకులు"},"en":{"title":"Our Priests","line":"Head Priest Venkata Satyanarayana Sharma. Temple Chairman and Priest Nishanth Sharma.","btn":"Meet Our Priests"},"type":"photo","img":"img/priests.webp","size":[993,880]},{"id":"day","href":"#/darshan","te":{"title":"ఆలయంలో ఒక రోజు","line":"ఉదయ హారతి, వేద పారాయణం, దర్శనం, నిత్య అన్నదానం, సాయంత్ర అర్చన.","btn":"ఆలయ దర్శనం"},"en":{"title":"A Day at the Temple","line":"Morning arati, Vedic chanting, sarva darshanam, annadanam, and evening archana.","btn":"Visit Darshan Page"},"type":"photo","img":"img/day.webp","size":[940,1400]},{"id":"sevas","href":"#/sevas","te":{"title":"సేవలు, కుటుంబ సంకల్పం","line":"ప్రతి సేవా సంకల్పంలో మీ కుటుంబ సభ్యులందరి పేర్లు భక్తితో చదువుతారు.","btn":"సేవలు చూడండి"},"en":{"title":"Sevas for Every Family","line":"Across all seva groups, your whole family is named in every sankalpam.","btn":"Browse All Sevas"},"type":"art","img":"img/sevas.webp","size":[864,1152]},{"id":"homam","href":"#/sevas/homam","te":{"title":"హోమాలు, యాగాలు","line":"చండీ, మాతంగి, నవగ్రహ హోమాలలో పవిత్ర అగ్నికి ఆహుతులు సమర్పిస్తారు.","btn":"హోమాలు చూడండి"},"en":{"title":"Homams and Yagnas","line":"Sacred offerings placed into the fire with traditional Vedic chants.","btn":"See Homams Page"},"type":"art","img":"img/homam.webp","size":[864,1152]},{"id":"abhishekam","href":"#/sevas/abhishekam","te":{"title":"అభిషేకాలు, వ్రతాలు","line":"పాలు, తేనె, జలంతో అభిషేకం; కుటుంబంతో కలిసి చేసే పవిత్ర వ్రతాలు.","btn":"అభిషేకాలు చూడండి"},"en":{"title":"Abhishekams and Vrathams","line":"Sacred baths for the Lord and vows kept together by families.","btn":"See Abhishekams Page"},"type":"photo","img":"img/abhishekam.webp","size":[940,1400]},{"id":"navagraha","href":"#/sevas/graha","te":{"title":"నవగ్రహ, దోష శాంతి","line":"తొమ్మిది గ్రహాల ముందు శాంతి కోసం భక్తితో చేసే ప్రత్యేక ప్రార్థనలు.","btn":"గ్రహ శాంతి సేవలు"},"en":{"title":"Navagraha and Dosha Shanti","line":"Devotional prayers for peace offered before the nine sacred grahas.","btn":"See Graha Sevas"},"type":"art","img":"img/navagraha.webp","size":[420,666]},{"id":"jyotisha","href":"#/guide/jyotisha","te":{"title":"జ్యోతిషం, వాస్తు, రత్నాలు","line":"వెన్నంపల్లి అర్చక కుటుంబం ఇచ్చే సంప్రదాయ జ్యోతిష, వాస్తు, రత్న సలహా.","btn":"సలహాలు చూడండి"},"en":{"title":"Jyotisha, Vastu and Gemstones","line":"Traditional guidance from the Vennampally priests on jyotisha, vastu, and gemstones.","btn":"Open Guidance Page"},"type":"art","img":"img/jyotisha.webp","size":[864,1152]},{"id":"festivals","href":"#/festivals","te":{"title":"పండుగలు, గ్రహణ సేవలు","line":"నవరాత్రులు, మహాశివరాత్రి, 2 ఆగస్టు 2027 సూర్య గ్రహణ శాంతి ప్రార్థనలు.","btn":"పండుగలు చూడండి"},"en":{"title":"Festivals and Eclipses","line":"Shyamala Navaratri, Maha Shivaratri, and the 2 August 2027 solar eclipse.","btn":"See Festivals Page"},"type":"art","img":"img/festivals.webp","size":[864,1152]},{"id":"members","href":"#/members","te":{"title":"ఐదు దీపాలు, ఐదు సభ్యత్వాలు","line":"బ్రాంజ్, సిల్వర్, గోల్డ్, ప్లాటినం, టైటానియం వార్షిక సభ్యత్వాలు అందుబాటులో ఉన్నాయి.","btn":"సభ్యత్వాలు చూడండి"},"en":{"title":"Five Lamps, Five Memberships","line":"Bronze, Silver, Gold, Platinum, and Titanium annual memberships for your family.","btn":"View Memberships Page"},"type":"art","img":"img/members.webp","size":[864,1152]},{"id":"book","href":"#/sevas","te":{"title":"సేవ మీకు ఎలా చేరుతుంది","line":"ఎంచుకోండి, పేర్లు గోత్రం ఇవ్వండి, నిర్ధారణ, సేవ, వీడియో లేదా జూమ్, ప్రసాదం.","btn":"సేవ ఎంచుకోండి"},"en":{"title":"How a Seva Reaches You","line":"Choose, share names and gotra, confirm, seva, video or Zoom, prasadam.","btn":"Choose a Seva"},"type":"poster","img":{"te":"img/book_te.webp","en":"img/book_en.webp"},"size":[1792,1008]},{"id":"family","href":"#/sevas","te":{"title":"దూర ప్రాంత కుటుంబాలకు","line":"భారతదేశంలోనూ, విదేశాలలోనూ ఉన్న కుటుంబాలకు ఆలయ ప్రసాదం భక్తితో పంపుతాం.","btn":"ప్రసాదం వివరాలు"},"en":{"title":"For Families Far Away","line":"We send blessed temple prasadam to families across India and abroad.","btn":"See Prasadam Page"},"type":"poster","img":{"te":"img/family_te.webp","en":"img/family_en.webp"},"size":[1792,1008]},{"id":"world","href":"#/darshan","te":{"title":"ప్రపంచంలో ఎక్కడి నుంచైనా","line":"ప్రత్యక్ష జూమ్ లేదా ప్రైవేట్ వీడియో ద్వారా మీ కుటుంబ పూజను దర్శించండి.","btn":"లైవ్ దర్శనం"},"en":{"title":"From Anywhere in the World","line":"Join your family puja via live Zoom or receive private video.","btn":"See Live Options"},"type":"poster","img":{"te":"img/world_te.webp","en":"img/world_en.webp"},"size":[1792,1008]},{"id":"visit","href":"#/visit","te":{"title":"సందర్శన, సంప్రదింపు","line":"నిశాంత్ శర్మ, ఆలయ ధర్మకర్త (ట్రస్ట్ చైర్మన్), అర్చకులు · +91 90597 04173 · vnvkanth@gmail.com","btn":"ఆలయానికి రండి"},"en":{"title":"Visit and Contact","line":"Nishanth Sharma, Temple Chairman and Priest · +91 90597 04173 · vnvkanth@gmail.com","btn":"Visit Contact Page"},"type":"photo","img":"img/visit.webp","size":[940,1400]}];
  const scriptURL = document.currentScript.src;
  const siteRoot = new URL('../', scriptURL);
  const words = {
    te: {
      name: 'ఆలయ పరిచయం', previous: 'మునుపటి చిత్రం', next: 'తదుపరి చిత్రం',
      play: 'ప్రారంభించండి', pause: 'విరామం', full: 'పూర్తి తెర', exitFull: 'పూర్తి తెర నుంచి బయటకు',
      sound: 'శబ్దం', share: 'పంచుకోండి', close: 'మూసివేయండి', copied: 'లింక్ కాపీ అయింది',
      art: 'చిత్రం: AI', enlarge: 'పెద్దదిగా చూడటానికి తాకండి', smaller: 'చిత్రాన్ని చిన్నదిగా చేయండి',
      larger: 'చిత్రాన్ని పెద్దదిగా చేయండి', slide: 'చిత్రం', unavailable: 'చిత్రాలు అందుబాటులో లేవు'
    },
    en: {
      name: 'Discover the Temple', previous: 'Previous slide', next: 'Next slide',
      play: 'Play', pause: 'Pause', full: 'Full screen', exitFull: 'Exit full screen',
      sound: 'Sound', share: 'Share', close: 'Close', copied: 'Link copied',
      art: 'AI painting', enlarge: 'Tap to enlarge', smaller: 'Zoom out',
      larger: 'Zoom in', slide: 'Slide', unavailable: 'Slides are unavailable'
    }
  };

  let stylesheet;
  let active;

  function mount(element, { lang = 'te', start = 0, onClose, share = false } = {}) {
    active?.destroy();
    if (!stylesheet?.isConnected) {
      stylesheet = document.createElement('link');
      stylesheet.rel = 'stylesheet';
      stylesheet.href = new URL('show.css', scriptURL);
      document.head.append(stylesheet);
    }

    const previousFocus = document.activeElement;
    const page = document.documentElement;
    const overflow = page.style.getPropertyValue('overflow');
    const overflowPriority = page.style.getPropertyPriority('overflow');
    const scroll = [window.scrollX, window.scrollY];
    page.style.setProperty('overflow', 'hidden', 'important');

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const events = new AbortController();
    const listen = (target, event, handler, options) => {
      target.addEventListener(event, handler, { ...options, signal: events.signal });
    };
    const make = (tag, className, parent, label) => {
      const node = document.createElement(tag);
      node.className = 'ts-' + className;
      if (label !== undefined) node.textContent = label;
      if (parent) parent.append(node);
      return node;
    };
    const button = (parent, className, symbol, handler) => {
      const node = make('button', className, parent, symbol);
      node.type = 'button';
      listen(node, 'click', handler);
      return node;
    };
    const label = (node, value) => {
      node.setAttribute('aria-label', value);
      node.title = value;
    };
    const root = make('div', 'root', element);
    root.tabIndex = -1;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    const top = make('div', 'top', root);
    const stage = make('div', 'stage', root);
    const controls = make('div', 'controls', root);
    const petals = make('div', 'petals', root);
    petals.setAttribute('aria-hidden', 'true');
    const status = make('div', 'sr', root);
    status.setAttribute('role', 'status');

    const full = button(top, 'control', '⤢', fullscreen);
    full.hidden = !document.fullscreenEnabled || !root.requestFullscreen;
    const language = button(top, 'control', '', () => setLang(lang === 'te' ? 'en' : 'te'));
    const sound = button(top, 'control', '♫', toggleSound);
    const shareButton = button(top, 'control', '↗', shareSlide);
    shareButton.hidden = !share || !slides.length;
    const shareField = make('input', 'share-field', top);
    shareField.type = 'url';
    shareField.readOnly = true;
    shareField.hidden = true;
    const closeButton = button(top, 'control', '×', close);

    const previous = button(controls, 'control', '‹', () => step(-1));
    previous.classList.add('ts-arrow');
    const dots = make('div', 'dots', controls);
    const dotButtons = slides.map((_, position) => button(dots, 'dot', '', () => go(position)));
    const progress = make('div', 'progress', controls);
    const meter = make('progress', 'meter', progress);
    meter.max = slides.length || 1;
    const counter = make('span', 'counter', progress);
    const next = button(controls, 'control', '›', () => step(1));
    next.classList.add('ts-arrow');
    const play = button(controls, 'control', '', togglePlay);
    controls.hidden = !slides.length;

    const viewer = make('div', 'viewer', root);
    viewer.hidden = true;
    const viewerTop = make('div', 'top', viewer);
    const smaller = button(viewerTop, 'control', '−', () => zoomAt(zoom / 1.3));
    const larger = button(viewerTop, 'control', '+', () => zoomAt(zoom * 1.3));
    const viewerClose = button(viewerTop, 'control', '×', hideViewer);
    const viewport = make('div', 'scroll', viewer);
    viewport.tabIndex = 0;
    const zoomImage = make('img', 'zoom-image', viewport);
    zoomImage.draggable = false;

    for (let i = 0; i < 6; i++) {
      const petal = make('i', 'petal', petals);
      petal.style.setProperty('--ts-x', (8 + i * 16) + '%');
      petal.style.setProperty('--ts-delay', -(i * 2.1) + 's');
      petal.style.setProperty('--ts-duration', (12 + (i % 3) * 3) + 's');
    }

    function resolve(value) {
      if (Number.isInteger(value)) return value >= 0 && value < slides.length ? value : -1;
      return slides.findIndex(slide => String(slide.id) === value);
    }
    lang = lang === 'en' ? 'en' : 'te';
    let index = Math.max(0, resolve(start));
    let current, outgoing, timer, fadeTimer, openingTimer, viewerTrigger;
    let opening = !reduced.matches;
    let playing = !reduced.matches;
    let disposed = false;
    let muted = true;
    let bellPlayed = false;
    let bell, audio, volume;
    let zoom = 1;
    const neighbors = new Map();

    const t = key => words[lang][key];
    const imageURL = slide => new URL(typeof slide.img === 'string' ? slide.img : slide.img[lang], scriptURL).href;
    const localized = (slide, key) => slide[lang]?.[key] ?? slide[key]?.[lang] ?? slide[key] ?? '';
    const wrap = value => (value + slides.length) % slides.length;

    function controlsText() {
      root.lang = lang;
      root.setAttribute('aria-label', t('name'));
      label(previous, t('previous'));
      label(next, t('next'));
      label(closeButton, t('close'));
      label(viewerClose, t('close'));
      label(viewport, t('enlarge'));
      label(smaller, t('smaller'));
      label(larger, t('larger'));
      label(sound, t('sound'));
      label(shareButton, t('share'));
      label(shareField, t('share'));
      label(meter, t('slide'));
      updateFullscreen();
      label(play, t(playing ? 'pause' : 'play'));
      play.textContent = playing ? 'Ⅱ' : '▶';
      sound.setAttribute('aria-pressed', String(!muted));
      language.lang = lang === 'te' ? 'en' : 'te';
      language.textContent = lang === 'te' ? 'English' : 'తెలుగు';
      label(language, language.textContent);
      counter.textContent = (index + 1) + ' / ' + slides.length;
      meter.value = index + 1;
      dotButtons.forEach((dot, i) => {
        label(dot, t('slide') + ' ' + (i + 1) + ' · ' + localized(slides[i], 'title'));
        dot.setAttribute('aria-current', String(i === index));
      });
    }

    function preload() {
      const wanted = new Set([imageURL(slides[wrap(index + 1)]), imageURL(slides[wrap(index - 1)])]);
      wanted.delete(imageURL(slides[index]));
      for (const [src, image] of neighbors) {
        if (!wanted.has(src)) {
          image.removeAttribute('src');
          neighbors.delete(src);
        }
      }
      for (const src of wanted) {
        if (neighbors.has(src)) continue;
        const image = new Image();
        image.fetchPriority = 'low';
        image.src = src;
        neighbors.set(src, image);
      }
    }

    function render(animate = true) {
      controlsText();
      const slide = slides[index];
      if (!slide) {
        stage.textContent = '';
        make('p', 'empty', stage, t('unavailable'));
        return;
      }

      const restoreStageFocus = current?.contains(document.activeElement);
      clearTimeout(fadeTimer);
      outgoing?.remove();
      outgoing = current;
      current = make('article', 'slide', stage);
      current.classList.add('ts-slide-current');
      if (animate && outgoing && !reduced.matches) {
        outgoing.inert = true;
        outgoing.setAttribute('aria-hidden', 'true');
        outgoing.classList.remove('ts-slide-current', 'ts-slide-in');
        outgoing.classList.add('ts-slide-out');
        current.classList.add('ts-slide-in');
        fadeTimer = setTimeout(() => outgoing?.remove(), 480);
      } else {
        outgoing?.remove();
      }

      const poster = slide.type === 'poster';
      current.classList.toggle('ts-poster', poster);
      const figure = make('figure', 'figure', current);
      const frame = poster
        ? button(figure, 'frame', '', () => showViewer(frame))
        : make('div', 'frame', figure);
      if (poster) {
        frame.classList.add('ts-frame-button');
        label(frame, localized(slide, 'title') + ' · ' + t('enlarge'));
      }
      const src = imageURL(slide);
      const picture = make('img', 'picture', frame);
      picture.alt = localized(slide, 'alt') || localized(slide, 'title');
      picture.draggable = false;
      picture.fetchPriority = 'high';
      picture.src = src;
      const backdrop = make('img', 'back', null);
      backdrop.alt = '';
      backdrop.setAttribute('aria-hidden', 'true');
      backdrop.src = src;
      frame.prepend(backdrop);
      if (poster || slide.type === 'art') make('figcaption', 'caption', figure, t(poster ? 'enlarge' : 'art'));

      const panel = make('div', 'panel', current);
      make('div', 'ornament', panel, '✦ ❋ ✦').setAttribute('aria-hidden', 'true');
      make('h1', 'title', panel, localized(slide, 'title'));
      make('p', 'line', panel, localized(slide, 'line'));
      const link = make('a', 'cta', panel, localized(slide, 'btn'));
      link.href = new URL(slide.href, siteRoot);
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
          close();
          return;
        }
        event.preventDefault();
        const url = link.href;
        try { close(); } finally { location.assign(url); }
      });

      const lamps = make('div', 'lamps', panel);
      lamps.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < 7; i++) {
        make('i', 'lamp', lamps).style.setProperty('--ts-delay', (i * 150) + 'ms');
      }
      stage.scrollTop = 0;
      shareField.hidden = true;
      status.textContent = t('slide') + ' ' + (index + 1) + ' / ' + slides.length + ' · ' + localized(slide, 'title');
      if (restoreStageFocus) (poster ? frame : link).focus({ preventScroll: true });
      if (!viewer.hidden && poster) {
        viewerTrigger = frame;
        updateViewer();
      }
      preload();
      root.dispatchEvent(new CustomEvent('ts-change', { bubbles: true, detail: { id: slide.id, lang } }));
    }

    function schedule() {
      clearTimeout(timer);
      if (!disposed && !opening && playing && !document.hidden && viewer.hidden && slides.length > 1) {
        timer = setTimeout(() => step(1), 8000);
      }
    }

    function go(value) {
      if (disposed) return;
      const position = resolve(value);
      if (position < 0) return;
      if (position !== index) {
        if (!viewer.hidden) hideViewer();
        index = position;
        render();
        if (!muted) pluck(0, 0);
      }
      schedule();
    }

    function step(amount) { go(wrap(index + amount)); }

    function setLang(value) {
      if (disposed || (value !== 'te' && value !== 'en') || value === lang) return;
      lang = value;
      render(false);
      schedule();
    }

    function togglePlay() {
      opening = false;
      playing = !playing;
      controlsText();
      schedule();
    }

    function updateFullscreen() {
      label(full, t(document.fullscreenElement === root ? 'exitFull' : 'full'));
    }

    function fullscreen() {
      if (full.hidden) return;
      const operation = document.fullscreenElement === root
        ? document.exitFullscreen() : root.requestFullscreen();
      operation?.catch(() => {});
    }

    async function shareSlide() {
      const url = new URL('slideshow/', siteRoot);
      url.searchParams.set('s', slides[index].id);
      url.searchParams.set('lang', lang);
      try {
        if (navigator.share) {
          await navigator.share({ title: localized(slides[index], 'title'), url: url.href });
          return;
        }
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
      if (disposed) return;
      try {
        await navigator.clipboard.writeText(url.href);
        status.textContent = t('copied');
      } catch {
        shareField.value = url.href;
        shareField.hidden = false;
        shareField.select();
      }
    }

    // Mohanam pitch classes (Sa, Ri, Ga, Pa, Dha), played through a quiet plucked envelope.
    function pluck(semitones, delay) {
      if (!audio || !volume || muted) return;
      const time = audio.currentTime + delay;
      const pitch = 261.63 * 2 ** (semitones / 12);
      const voice = audio.createGain();
      voice.gain.setValueAtTime(.0001, time);
      voice.gain.exponentialRampToValueAtTime(.28, time + .012);
      voice.gain.exponentialRampToValueAtTime(.0001, time + .68);
      voice.connect(volume);
      const tone = audio.createOscillator();
      tone.type = 'triangle';
      tone.frequency.setValueAtTime(pitch * 1.009, time);
      tone.frequency.exponentialRampToValueAtTime(pitch, time + .19);
      tone.connect(voice);
      tone.onended = () => { tone.disconnect(); voice.disconnect(); };
      tone.start(time);
      tone.stop(time + .69);
    }

    function toggleSound() {
      muted = !muted;
      controlsText();
      if (muted) {
        bell?.pause();
        if (volume) volume.gain.value = 0;
        return;
      }
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audio && AudioContext) {
        try {
          audio = new AudioContext();
          volume = audio.createGain();
          volume.connect(audio.destination);
        } catch {}
      }
      if (volume) {
        volume.gain.value = .065;
        audio.resume().catch(() => {});
      }
      if (bellPlayed) return;
      bellPlayed = true;
      bell = new Audio(new URL('../au/bell.mp3', scriptURL).href);
      bell.volume = .25;
      bell.play().catch(() => {});
      [0, 4, 7, 9, 7, 4, 2, 0].forEach((note, i) => pluck(note, .3 + i * .27));
    }

    function updateViewer() {
      zoom = 1;
      zoomImage.style.width = Math.max(1200, viewport.clientWidth) + 'px';
      zoomImage.src = imageURL(slides[index]);
      zoomImage.alt = localized(slides[index], 'alt') || localized(slides[index], 'title');
      viewport.scrollTo(0, 0);
    }

    function showViewer(trigger) {
      viewerTrigger = trigger;
      viewer.hidden = false;
      [top, stage, controls].forEach(node => { node.inert = true; });
      updateViewer();
      viewerClose.focus();
      schedule();
    }

    const pointers = new Map();
    function hideViewer() {
      viewer.hidden = true;
      pointers.clear();
      zoomImage.removeAttribute('src');
      [top, stage, controls].forEach(node => { node.inert = false; });
      (viewerTrigger?.isConnected ? viewerTrigger : closeButton).focus({ preventScroll: true });
      schedule();
    }

    function zoomAt(value, x = viewport.clientWidth / 2, y = viewport.clientHeight / 2) {
      const nextZoom = Math.max(.3, Math.min(4, value));
      const ratio = nextZoom / zoom;
      const left = (viewport.scrollLeft + x) * ratio - x;
      const top = (viewport.scrollTop + y) * ratio - y;
      zoomImage.style.width = (parseFloat(zoomImage.style.width) * ratio) + 'px';
      zoom = nextZoom;
      viewport.scrollTo(left, top);
    }

    listen(viewport, 'pointerdown', event => {
      if (event.button !== 0 || event.target !== zoomImage && event.pointerType === 'mouse') return;
      pointers.set(event.pointerId, event);
      viewport.setPointerCapture(event.pointerId);
    });
    listen(viewport, 'pointermove', event => {
      const prior = pointers.get(event.pointerId);
      if (!prior) return;
      const other = [...pointers.values()].find(point => point.pointerId !== event.pointerId);
      pointers.set(event.pointerId, event);
      if (!other) {
        viewport.scrollBy(prior.clientX - event.clientX, prior.clientY - event.clientY);
        return;
      }
      const distance = point => Math.hypot(point.clientX - other.clientX, point.clientY - other.clientY);
      const bounds = viewport.getBoundingClientRect();
      if (distance(prior) > 0) {
        zoomAt(zoom * distance(event) / distance(prior),
          (event.clientX + other.clientX) / 2 - bounds.left,
          (event.clientY + other.clientY) / 2 - bounds.top);
        viewport.scrollBy((prior.clientX - event.clientX) / 2, (prior.clientY - event.clientY) / 2);
      }
    });
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      listen(viewport, event, point => pointers.delete(point.pointerId));
    }
    listen(viewport, 'wheel', event => {
      if (!event.ctrlKey) return;
      event.preventDefault();
      const bounds = viewport.getBoundingClientRect();
      zoomAt(zoom * Math.exp(-event.deltaY * .008), event.clientX - bounds.left, event.clientY - bounds.top);
    }, { passive: false });

    let swipe;
    let swipedAt = -Infinity;
    listen(stage, 'touchstart', event => {
      swipe = event.touches.length === 1 ? event.touches[0] : null;
    }, { passive: true });
    listen(stage, 'touchend', event => {
      if (!swipe || event.touches.length) return;
      const end = event.changedTouches[0];
      const dx = end.clientX - swipe.clientX;
      const dy = end.clientY - swipe.clientY;
      swipe = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        swipedAt = performance.now();
        step(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
    listen(stage, 'touchcancel', () => { swipe = null; }, { passive: true });
    listen(stage, 'click', event => {
      if (performance.now() - swipedAt < 350) {
        event.preventDefault();
        event.stopPropagation();
      }
    }, { capture: true });

    function focusable() {
      const scope = viewer.hidden ? root : viewer;
      return [...scope.querySelectorAll('button, a[href], input, [tabindex="0"]')]
        .filter(node => !node.closest('[inert]') && node.getClientRects().length);
    }
    listen(document, 'focusin', event => {
      const scope = viewer.hidden ? root : viewer;
      if (!scope.contains(event.target)) (focusable()[0] || root).focus({ preventScroll: true });
    });
    listen(document, 'keydown', event => {
      if (event.key === 'Tab') {
        const items = focusable();
        const first = items[0], last = items[items.length - 1];
        if (!items.includes(document.activeElement) ||
            (event.shiftKey ? document.activeElement === first : document.activeElement === last)) {
          event.preventDefault();
          (event.shiftKey ? last || root : first || root).focus();
        }
        return;
      }
      if (event.key === 'Escape') {
        event.preventDefault();
        if (viewer.hidden) close(); else hideViewer();
        return;
      }
      if (!viewer.hidden || event.altKey || event.ctrlKey || event.metaKey || event.target === shareField) return;
      switch (event.key) {
        case 'ArrowLeft': event.preventDefault(); step(-1); break;
        case 'ArrowRight': event.preventDefault(); step(1); break;
        case 'Home': event.preventDefault(); go(0); break;
        case 'End': event.preventDefault(); go(slides.length - 1); break;
        case 'f':
        case 'F': fullscreen(); break;
        case ' ':
          if (!event.target.closest?.('button, a, input')) {
            event.preventDefault();
            togglePlay();
          }
          break;
      }
    }, { capture: true });
    listen(document, 'visibilitychange', schedule);
    listen(document, 'fullscreenchange', updateFullscreen);
    listen(reduced, 'change', event => {
      if (event.matches) {
        playing = false;
        controlsText();
        schedule();
      }
    });

    function destroy() {
      if (disposed) return;
      disposed = true;
      events.abort();
      clearTimeout(timer);
      clearTimeout(openingTimer);
      clearTimeout(fadeTimer);
      if (document.fullscreenElement === root) document.exitFullscreen().catch(() => {});
      for (const image of neighbors.values()) image.removeAttribute('src');
      neighbors.clear();
      bell?.pause();
      if (bell) bell.removeAttribute('src');
      audio?.close().catch(() => {});
      root.remove();
      page.style.setProperty('overflow', overflow, overflowPriority);
      if (previousFocus?.isConnected) previousFocus.focus?.({ preventScroll: true });
      window.scrollTo({ left: scroll[0], top: scroll[1], behavior: 'instant' });
      if (active === api) active = undefined;
    }

    function close() {
      if (disposed) return;
      destroy();
      onClose?.();
    }

    const api = { setLang, go, close, destroy };
    active = api;
    render(false);
    if (!disposed) {
      root.focus({ preventScroll: true });
      openingTimer = setTimeout(() => { opening = false; schedule(); }, 1200);
    }
    return api;
  }

  window.TempleShow = { mount };
})();
