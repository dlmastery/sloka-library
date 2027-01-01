(() => {
  'use strict';

  const speeds = [4, 7, 12];
  const transitions = ['dissolve', 'lamp', 'sweep', 'depth', 'petals'];
  const words = {
    title: ['దేవుళ్ల చిత్రాలు', 'God photos'],
    stage: ['దేవుళ్ల చిత్రాల ప్రదర్శన', 'God photos slideshow'],
    cinema: ['పూర్తి తెర చిత్ర ప్రదర్శన', 'Full screen slideshow'],
    previous: ['మునుపటి చిత్రం', 'Previous picture'],
    next: ['తదుపరి చిత్రం', 'Next picture'],
    play: ['చిత్ర ప్రదర్శన మొదలుపెట్టండి', 'Play slideshow'],
    pause: ['చిత్ర ప్రదర్శన ఆపండి', 'Pause slideshow'],
    shuffle: ['కలగలిపి చూపించండి', 'Shuffle'],
    speed: ['చిత్రం చూపించే సమయం', 'Slide duration'],
    music: ['సంగీతం', 'Music'],
    full: ['పూర్తి తెర', 'Full screen'],
    close: ['పూర్తి తెర మూసివేయండి', 'Close full screen'],
    names: ['పేర్లు చూపించండి', 'Show names'],
    prayers: ['ఈ దేవుని ప్రార్థనలు', 'Prayers of this god'],
    save: ['చిత్రం దాచుకోండి', 'Save picture'],
    share: ['పంచుకోండి', 'Share'],
    copied: ['లింక్ కాపీ అయింది.', 'Link copied.'],
    shareFailed: ['లింక్ కాపీ కాలేదు.', 'Could not copy the link.'],
    loadFailed: ['చిత్రం తెరుచుకోలేదు.', 'Could not load the picture.'],
    strip: ['చిత్రాల వరుస', 'Picture strip'],
    wall: ['అన్ని చిత్రాలు', 'All the paintings'],
    all: ['అన్నీ', 'All'],
    search: ['దేవుని పేరుతో వెతకండి', 'Search by name'],
    empty: ['ఈ వెతుకులాటకు చిత్రాలు దొరకలేదు.', 'We couldn’t find any paintings for this search.'],
    reset: ['అన్ని చిత్రాలు చూపించండి', 'Show all paintings'],
    credit: ['ఈ చిత్రాలు ఈ గ్రంథాలయం కోసం గూగుల్ జెమిని ఏఐతో గీసినవి.', 'Paintings made with Google Gemini AI for this library.']
  };
  const icons = {
    previous: '<path d="m15 5-7 7 7 7"/>',
    next: '<path d="m9 5 7 7-7 7"/>',
    play: '<path d="m9 5 11 7-11 7z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M9 5v14m6-14v14" stroke-width="3"/>',
    shuffle: '<path d="M3 6h3c5 0 7 12 12 12h3m-4-4 4 4-4 4M3 18h3c2 0 4-3 5-5m2-3c2-3 3-4 5-4h3m-4-4 4 4-4 4"/>',
    music: '<path d="M9 18V5l11-2v13M9 8l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/>',
    full: '<path d="M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    names: '<path d="M3 17 8 7l5 10M5 14h6m4-1c1-2 5-2 5 1v3m0-2c-2-1-5 0-5 1 0 2 3 2 5 0"/>',
    prayers: '<path d="M12 6c-3-3-7-3-10-2v14c3-1 7-1 10 2 3-3 7-3 10-2V4c-3-1-7-1-10 2zm0 0v14"/>',
    save: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',
    share: '<path d="m8 11 8-5m-8 7 8 5"/><circle cx="6" cy="12" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="18" cy="19" r="2"/>',
    search: '<circle cx="10" cy="10" r="5"/><path d="m14 14 5 5"/>'
  };
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => (
    {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]
  ));
  const pair = (te, en) => '<span class="tl" lang="te">' + escape(te) +
    '</span><span class="el">' + escape(en) + '</span>';
  const copy = key => pair(...words[key]);
  const name = item => pair(item.te || item.en, item.en || item.te);
  const icon = key => '<svg class="gx-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + icons[key] + '</svg>';
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const face = item => Number.isFinite(Number(item.f)) && item.f !== '' && item.f != null
    ? clamp(Number(item.f), 0, 100) : 34;
  const path = (item, small = false) => (item.base || 'pics/') + (small ? 's/' : '') + encodeURIComponent(item.k) + '.jpg';
  const wrap = (index, length) => (index % length + length) % length;
  const normalized = value => String(value || '').normalize('NFKC').toLocaleLowerCase()
    .replace(/[\u200b-\u200d\ufeff]/g, '').trim();
  const button = (action, visible = false) => {
    const art = action === 'speed' ? '<span class="gx-seconds gx-numbers"></span>' :
      action === 'play' ? '<span class="gx-ring" aria-hidden="true"><i><b></b></i><i><b></b></i></span>' +
        '<span class="gx-play-icon">' + icon('play') + '</span><span class="gx-pause-icon">' + icon('pause') + '</span>' :
        icon(action);
    return '<button type="button" class="gx-control' + (visible ? ' gx-primary' : '') +
      '" data-gx-action="' + action + '">' + art +
      (visible ? '<span class="gx-button-text">' + copy(action) + '</span>' : '') + '</button>';
  };
  const link = key => '<a class="gx-link" data-gx-link="' + key + '"' +
    (key === 'save' ? ' download' : '') + '>' + icon(key) + '<span>' + copy(key) + '</span></a>';
  const backdrop = '<div class="gx-room" aria-hidden="true"><img alt=""><img alt=""></div>';
  const strip = '<div class="gx-strip"></div>';

  function page(host, items, opt = {}) {
    const root = document.createElement('div');
    root.className = 'gx-root';
    const where = opt.route || 'photos';
    root.innerHTML =
      (opt.tabs ? '<nav class="gx-tabs" aria-label="Slideshows">' + opt.tabs.map(t => '<a href="' + t.href + '"' + (t.on ? ' aria-current="page"' : '') + '>' + pair(t.te, t.en) + '</a>').join('') + '</nav>' : '') +
      '<section class="gx-stage" aria-roledescription="carousel">' + backdrop +
      '<div class="gx-rays" aria-hidden="true"></div><div class="gx-floor" aria-hidden="true"></div>' +
      '<div class="gx-stage-top"><h1>' + (opt.title ? pair(...opt.title) : copy('title')) + '</h1><span class="gx-count gx-numbers"></span></div>' +
      '<div class="gx-deck"><div class="gx-cards"></div></div>' +
      '<div class="gx-details"><div class="gx-realm"></div><div class="gx-name"></div></div>' +
      '<div class="gx-bar">' + ['previous', 'play', 'next', 'shuffle', 'speed', 'music'].map(key => button(key)).join('') +
      button('full', true) + '</div><div class="gx-links">' + link('prayers') + link('save') +
      '<button type="button" class="gx-link" data-gx-action="share">' + icon('share') + '<span>' + copy('share') + '</span></button></div>' +
      strip + '<div class="gx-toast" role="status"></div></section>' +
      '<section class="gx-wall"><div class="gx-wall-top"><h2>' + copy('wall') + '</h2>' +
      '<label class="gx-search">' + icon('search') + '<span class="gx-sr">' + copy('search') +
      '</span><input type="search" autocomplete="off" placeholder=" "><span class="gx-search-hint" aria-hidden="true">' +
      copy('search') + '</span></label></div><div class="gx-filters"></div>' +
      '<div class="gx-grid"></div><div class="gx-empty" hidden><p>' + copy('empty') + '</p>' +
      '<button class="gx-chip" type="button" data-gx-action="reset">' + copy('reset') + '</button></div>' +
      '<p class="gx-credit">' + (opt.credit ? pair(...opt.credit) : copy('credit')) + '</p></section>' +
      '<div class="gx-live gx-sr" aria-live="polite" aria-atomic="true"></div>' +
      '<div class="gx-cinema" role="dialog" aria-modal="true" tabindex="-1" hidden>' + backdrop +
      '<div class="gx-screen"><div class="gx-film"></div></div><div class="gx-cinema-caption"></div>' +
      '<div class="gx-cinema-live gx-sr" aria-live="polite" aria-atomic="true"></div>' +
      '<div class="gx-cinema-ui"><div class="gx-cinema-top">' + button('close') + '</div>' +
      '<div class="gx-cinema-bottom"><div class="gx-cinema-toast" role="status"></div><div class="gx-bar">' +
      ['previous', 'play', 'next', 'speed', 'shuffle', 'music', 'names'].map(key => button(key)).join('') +
      '</div>' + strip + '</div></div></div>';
    host.replaceChildren(root);

    const $ = selector => root.querySelector(selector);
    const stage = $('.gx-stage');
    const wall = $('.gx-wall');
    const deck = $('.gx-deck');
    const cards = $('.gx-cards');
    const cinema = $('.gx-cinema');
    const screen = $('.gx-screen');
    const film = $('.gx-film');
    const caption = $('.gx-cinema-caption');
    const search = $('.gx-search input');
    const grid = $('.gx-grid');
    const filters = $('.gx-filters');
    const live = $('.gx-live');
    const strips = [...root.querySelectorAll('.gx-strip')];
    const controls = [...root.querySelectorAll('[data-gx-action]')];
    const rings = [...root.querySelectorAll('.gx-ring b')];
    const prayer = $('[data-gx-link="prayers"]');
    const save = $('[data-gx-link="save"]');
    const canvas = document.createElement('canvas');
    canvas.className = 'gx-dust';
    canvas.setAttribute('aria-hidden', 'true');
    stage.prepend(canvas);
    const ctx = canvas.getContext('2d');
    const abort = new AbortController();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const realms = opt.realms || [];
    const byKey = new Map(items.map(item => [String(item.k), item]));
    const searchable = items.map(item => [item, normalized(item.en), normalized(item.te)]);
    const buffers = [stage, cinema].map(section => ({
      images: [...section.querySelectorAll('.gx-room img')], front: 1, wanted: null
    }));
    const cache = new Map();
    const cardNodes = new Map();
    const stripNodes = [new Map(), new Map()];
    const pointers = new Map();
    const particles = Array.from({length: 42}, () => ({
      x: Math.random(), y: Math.random(), radius: 0.5 + Math.random() * 1.2,
      speed: 0.005 + Math.random() * 0.013, phase: Math.random() * Math.PI * 2
    }));

    let current = byKey.get(String(opt.start)) || items[0];
    let visible = items.slice();
    let order = visible.slice();
    let realm = -1;
    let speed = 1;
    let shuffle = false;
    let playPreference = null;
    let names = true;
    let showing = false;
    let openingRect = null;
    let previousFocus = null;
    let wakeLock = null;
    let wakePending = false;
    let stageVisible = true;
    let motion = motionAllowed();
    let elapsed = 0;
    let lastFrame = 0;
    let frame = 0;
    let disposed = false;
    let cinemaVersion = 0;
    let cinemaPending = false;
    let transitionIndex = 0;
    let transitionTimer = 0;
    let hideTimer = 0;
    let toastTimer = 0;
    let stageGesture = null;
    let cinemaGesture = null;
    let suppressClickUntil = 0;
    let wheelUntil = 0;
    let tap = null;
    let tapTimer = 0;
    let zoom = 1;
    let panX = 0;
    let panY = 0;
    let dustWidth = 0;
    let dustHeight = 0;

    const listen = (node, event, handler, options) =>
      node.addEventListener(event, handler, {...options, signal: abort.signal});
    const alive = () => !disposed && root.isConnected;
    const locale = () => document.documentElement.dataset.lang || 'both';
    const localized = (te, en) => locale() === 'te' ? te : locale() === 'en' ? en : [te, en].filter(Boolean).join(' / ');
    const label = key => localized(...words[key]);
    const music = () => typeof MAGIC === 'undefined' ? null : MAGIC.music;

    function motionAllowed() {
      return !reduced.matches && (typeof FX === 'undefined' || FX.on());
    }

    function canPlay() {
      return (playPreference ?? motion) && order.length > 1;
    }

    function image(item, small = false) {
      const key = (small ? 's/' : '') + item.k;
      if (cache.has(key)) {
        const existing = cache.get(key);
        cache.delete(key);
        cache.set(key, existing);
        return existing;
      }
      const img = new Image();
      img.decoding = 'async';
      img.src = path(item, small);
      const ready = (img.decode ? img.decode() : new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        if (img.complete) (img.naturalWidth ? resolve : reject)();
      })).then(() => img, () => {
        if (cache.get(key) === ready) cache.delete(key);
        return null;
      });
      cache.set(key, ready);
      if (cache.size > 10) cache.delete(cache.keys().next().value);
      return ready;
    }

    function warm() {
      const at = order.indexOf(current);
      if (at < 0) return;
      for (let offset = 1; offset <= Math.min(2, order.length - 1); offset++) {
        image(order[wrap(at + offset, order.length)]);
      }
    }

    function room(buffer, item) {
      if (!item || buffer.wanted === item) return;
      buffer.wanted = item;
      image(item, true).then(img => {
        if (!alive() || buffer.wanted !== item) return;
        if (!img) {
          buffer.wanted = null;
          return;
        }
        const next = 1 - buffer.front;
        buffer.images[next].src = img.src;
        buffer.images[next].style.objectPosition = '50% ' + face(item) + '%';
        buffer.images[next].classList.add('gx-room-on');
        buffer.images[buffer.front].classList.remove('gx-room-on');
        buffer.front = next;
      });
    }

    function describe(node, action) {
      const description = label(action);
      node.setAttribute('aria-label', description);
      node.title = description;
    }

    function syncControls() {
      root.classList.toggle('gx-playing', canPlay());
      root.classList.toggle('gx-calm', !motion);
      stage.setAttribute('aria-label', label('stage'));
      cinema.setAttribute('aria-label', label('cinema'));
      strips.forEach(node => node.setAttribute('aria-label', label('strip')));
      for (const node of controls) {
        const action = node.dataset.gxAction;
        if (action === 'reset') continue;
        describe(node, action === 'play' && canPlay() ? 'pause' : action);
        if (action === 'speed') {
          const seconds = speeds[speed];
          node.querySelector('.gx-seconds').innerHTML = pair(seconds + ' సె', seconds + 's');
          node.setAttribute('aria-label', localized(words.speed[0] + ', ' + seconds + ' సెకన్లు',
            words.speed[1] + ', ' + seconds + ' seconds'));
        }
        if (action === 'shuffle' || action === 'music' || action === 'names') {
          node.setAttribute('aria-pressed', String(action === 'shuffle' ? shuffle : action === 'names' ? names : !!music()?.on));
        }
        if (action === 'previous' || action === 'next' || action === 'play') node.disabled = order.length < 2;
        if (action === 'full' || action === 'share') node.disabled = !current;
        if (action === 'music') node.disabled = !music();
      }
    }

    function paintRing() {
      const progress = clamp(elapsed / (speeds[speed] * 1000), 0, 1);
      rings.forEach((ring, index) => {
        const half = index % 2;
        const turn = clamp(progress * 360 - half * 180, 0, 180);
        ring.style.transform = 'rotate(' + (turn + half * 180) + 'deg)';
      });
    }

    function fillStrips() {
      strips.forEach((node, index) => {
        const mapping = stripNodes[index];
        mapping.clear();
        const fragment = document.createDocumentFragment();
        for (const item of visible) {
          const thumb = document.createElement('button');
          thumb.type = 'button';
          thumb.className = 'gx-thumb';
          thumb.dataset.gxPick = item.k;
          thumb.innerHTML = '<img alt="" width="168" height="168" loading="lazy" draggable="false"><span class="gx-sr">' + name(item) + '</span>';
          const img = thumb.firstElementChild;
          img.src = path(item, true);
          mapping.set(item, thumb);
          fragment.append(thumb);
        }
        node.replaceChildren(fragment);
      });
    }

    function syncStrips() {
      strips.forEach((node, index) => {
        node.querySelector('[aria-current]')?.removeAttribute('aria-current');
        const active = stripNodes[index].get(current);
        if (!active) return;
        active.setAttribute('aria-current', 'true');
        if (index === 1 && !showing) return;
        const left = active.getBoundingClientRect().left - node.getBoundingClientRect().left +
          node.scrollLeft - (node.clientWidth - active.offsetWidth) / 2;
        node.scrollTo({left, behavior: motion ? 'smooth' : 'instant'});
      });
    }

    // living pictures: a silent clip plays over its own first frame (user, 1 Jan 2027)
    function living(item, host) {
      if (!item.v || !motion || host.querySelector('video')) return;
      const clip = document.createElement('video');
      clip.className = 'gx-living';
      clip.muted = clip.loop = clip.autoplay = clip.playsInline = true;
      clip.disablePictureInPicture = true;
      clip.setAttribute('muted', '');
      clip.setAttribute('playsinline', '');
      clip.setAttribute('aria-hidden', 'true');
      clip.tabIndex = -1;
      clip.addEventListener('playing', () => clip.classList.add('gx-living-on'), {once: true});
      clip.src = item.v;
      host.append(clip);
      clip.play().catch(() => {});
    }

    function still(host) {
      host?.querySelectorAll('video').forEach(clip => {
        clip.pause();
        clip.removeAttribute('src');
        clip.load();
        clip.remove();
      });
    }

    function createCard(item) {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'gx-card';
      card.dataset.gxCard = item.k;
      card.innerHTML = '<span class="gx-card-art"><img alt="" width="168" height="168" draggable="false"></span>' +
        '<span class="gx-glint" aria-hidden="true"></span><span class="gx-sr">' + name(item) + '</span>';
      const src = path(item, true);
      card.firstElementChild.firstElementChild.src = src;
      card.style.setProperty('--gx-reflection', 'url("' + src.replace(/["\\]/g, '\\$&') + '")');
      card.style.setProperty('--gx-face', face(item) + '%');
      image(item).then(img => {
        if (!img || !alive() || !card.isConnected) return;
        const full = img.cloneNode();
        full.alt = '';
        full.width = 720;
        full.height = 1280;
        full.draggable = false;
        full.className = 'gx-card-full';
        card.firstElementChild.append(full);
      });
      return card;
    }

    function drawStage() {
      const at = order.indexOf(current);
      const nearby = new Map();
      if (current) nearby.set(current, 0);
      for (const shift of [-1, 1, -2, 2]) {
        if (at < 0) break;
        const item = order[wrap(at + shift, order.length)];
        if (!nearby.has(item)) nearby.set(item, shift);
      }
      for (const [item, card] of cardNodes) {
        if (nearby.has(item)) continue;
        still(card);
        card.remove();
        cardNodes.delete(item);
      }
      for (const [item, shift] of nearby) {
        let card = cardNodes.get(item);
        if (!card) {
          card = createCard(item);
          cardNodes.set(item, card);
          cards.append(card);
        }
        card.dataset.gxPosition = shift;
        if (shift === 0) card.setAttribute('aria-current', 'true');
        else card.removeAttribute('aria-current');
        if (shift === 0 && !showing) living(item, card.firstElementChild);
        else still(card);
      }
      $('.gx-name').innerHTML = current ? name(current) : '';
      $('.gx-realm').innerHTML = current && realms[current.r] ? name(realms[current.r]) : '';
      const count = at < 0 ? '0 / ' + visible.length : (visible.indexOf(current) + 1) + ' / ' + visible.length;
      $('.gx-count').innerHTML = pair(count, count);
      prayer.hidden = !current?.h;
      if (current?.h) prayer.setAttribute('href', current.h);
      save.hidden = !current;
      if (current) save.href = current.v || path(current);
      if (!current) return;
      room(buffers[0], current);
    }

    function choose(item, visitor, options = {}) {
      if (!item || !alive()) return;
      const changed = current !== item;
      current = item;
      elapsed = 0;
      if (visitor) {
        const hash = '#/' + where + '/' + encodeURIComponent(item.k);
        if (location.hash !== hash) history.replaceState(null, '', hash);
        const announcement = showing ? $('.gx-cinema-live') : live;
        announcement.innerHTML = name(item);
      }
      if (changed || options.refresh) {
        drawStage();
        syncStrips();
        if (showing) drawCinema(item);
      }
      warm();
      syncControls();
      requestFrame();
    }

    function step(distance, visitor = true) {
      if (order.length < 2) return;
      const at = order.indexOf(current);
      choose(order[wrap(at + distance, order.length)], visitor);
    }

    function makeOrder() {
      order = visible.slice();
      if (!shuffle) return;
      for (let index = order.length - 1; index > 0; index--) {
        const other = Math.floor(Math.random() * (index + 1));
        [order[index], order[other]] = [order[other], order[index]];
      }
    }

    const appear = typeof IntersectionObserver === 'function' ? new IntersectionObserver(entries => {
      if (!alive()) return;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('gx-arrived');
        appear.unobserve(entry.target);
      }
    }, {threshold: 0.06}) : null;

    function fillGrid() {
      appear?.disconnect();
      const fragment = document.createDocumentFragment();
      visible.forEach((item, index) => {
        const tile = document.createElement('button');
        tile.className = 'gx-tile';
        tile.type = 'button';
        tile.dataset.gxTile = item.k;
        tile.style.setProperty('--gx-face', face(item) + '%');
        tile.style.setProperty('--gx-stagger', (index % 5) * 38 + 'ms');
        tile.innerHTML = '<span class="gx-tile-art"><img alt="" width="720" height="1280" loading="lazy" decoding="async" draggable="false">' +
          '<span class="gx-glint" aria-hidden="true"></span></span><span class="gx-tile-name">' + name(item) + '</span>';
        tile.querySelector('img').src = path(item);
        fragment.append(tile);
        appear?.observe(tile);
      });
      grid.replaceChildren(fragment);
      $('.gx-empty').hidden = visible.length !== 0;
    }

    function filter() {
      const query = normalized(search.value);
      const matches = searchable.filter(([, en, te]) => en.includes(query) || te.includes(query));
      const counts = new Map();
      for (const [item] of matches) counts.set(Number(item.r), (counts.get(Number(item.r)) || 0) + 1);
      visible = matches.map(([item]) => item).filter(item => realm === -1 || Number(item.r) === realm);
      for (const chip of filters.children) {
        const id = Number(chip.dataset.gxRealm);
        const count = id === -1 ? matches.length : counts.get(id) || 0;
        chip.setAttribute('aria-pressed', String(id === realm));
        chip.lastElementChild.innerHTML = pair(count, count);
      }
      makeOrder();
      fillGrid();
      fillStrips();
      if (visible.length) choose(visible.includes(current) ? current : visible[0], false, {refresh: true});
      else {
        elapsed = 0;
        drawStage();
        syncControls();
        paintRing();
      }
    }

    function resetZoom() {
      zoom = 1;
      panX = 0;
      panY = 0;
      film.style.transform = '';
      cinema.classList.remove('gx-zoomed');
    }

    function applyZoom(value, x, y, translation) {
      const bounds = screen.getBoundingClientRect();
      const slide = film.lastElementChild;
      if (!slide || !bounds.width || !bounds.height) return;
      const next = clamp(value, 1, 3);
      const ratio = next / zoom;
      const localX = x - bounds.left - bounds.width / 2;
      const localY = y - bounds.top - bounds.height / 2;
      const maxX = Math.max(0, (slide.offsetWidth * next - Math.min(bounds.width, slide.offsetWidth)) / 2);
      const maxY = Math.max(0, (slide.offsetHeight * next - Math.min(bounds.height, slide.offsetHeight)) / 2);
      panX = clamp(localX - (localX - panX) * ratio + (translation?.x || 0), -maxX, maxX);
      panY = clamp(localY - (localY - panY) * ratio + (translation?.y || 0), -maxY, maxY);
      zoom = next;
      film.style.transform = zoom > 1 ? 'translate3d(' + panX + 'px,' + panY + 'px,0) scale(' + zoom + ')' : '';
      cinema.classList.toggle('gx-zoomed', zoom > 1);
    }

    function camera(slide, img, item, variant) {
      if (!motion || !img.animate) return;
      const target = face(item);
      const center = target <= 18 ? 0 : target >= 88 ? 100 : target;
      img.style.transformOrigin = '50% ' + center + '%';
      const headroom = Math.max(0, target - 15);
      const rise = Math.min((100 - center) * 0.08, Math.max(0, headroom - center * 0.1), 2.4);
      const drop = Math.min(center * 0.08, Math.max(0, (90 - target) / 3), 2.4);
      const moves = [
        ['scale(1.015)', 'translateY(-' + rise + '%) scale(1.10)'],
        ['translateY(' + drop + '%) scale(1.12)', 'scale(1.015)'],
        ['translateX(-1.3%) scale(1.07)', 'translateX(1.3%) scale(1.10)']
      ];
      const animation = img.animate(moves[variant % moves.length].map(transform => ({transform})), {
        duration: Math.max(7600, speeds[speed] * 1000 + 1000), easing: 'ease-in-out', fill: 'both'
      });
      slide.camera = animation;
      if (document.hidden || playPreference === false) animation.pause();
    }

    function drawCinema(item) {
      const version = ++cinemaVersion;
      cinemaPending = true;
      image(item).then(img => {
        if (!alive() || !showing || version !== cinemaVersion) return;
        cinemaPending = false;
        if (!img) {
          openingRect = null;
          announce('loadFailed');
          requestFrame();
          return;
        }
        room(buffers[1], item);
        clearTimeout(transitionTimer);
        resetZoom();
        const exiting = film.lastElementChild;
        while (film.childElementCount > 1) {
          still(film.firstElementChild);
          film.firstElementChild.remove();
        }
        const slide = document.createElement('div');
        slide.className = 'gx-slide';
        slide.style.setProperty('--gx-face', face(item) + '%');
        const painting = img.cloneNode();
        painting.alt = item.en || item.te || '';
        if (locale() === 'te' && item.te) {
          painting.alt = item.te;
          painting.lang = 'te';
        }
        painting.width = 720;
        painting.height = 1280;
        painting.draggable = false;
        slide.append(painting);
        film.append(slide);
        caption.innerHTML = name(item);
        caption.classList.remove('gx-title-in');
        if (motion) {
          void caption.offsetWidth;
          caption.classList.add('gx-title-in');
        }
        const variant = transitionIndex++;
        if (openingRect && motion && slide.animate) {
          const start = openingRect;
          const end = slide.getBoundingClientRect();
          if (start.width && start.height && end.width && end.height) {
            slide.animate([
              {transform: 'translate(' + (start.left - end.left) + 'px,' + (start.top - end.top) + 'px) scale(' +
                (start.width / end.width) + ',' + (start.height / end.height) + ')'},
              {transform: 'translate(0,0) scale(1)'}
            ], {duration: 950, easing: 'cubic-bezier(.18,.75,.23,1)'});
          }
        } else {
          slide.dataset.gxTransition = motion ? transitions[variant % transitions.length] : 'dissolve';
          if (motion && (slide.dataset.gxTransition === 'sweep' || slide.dataset.gxTransition === 'petals')) {
            const veil = document.createElement('span');
            veil.className = 'gx-veil';
            veil.setAttribute('aria-hidden', 'true');
            slide.append(veil);
          }
        }
        openingRect = null;
        if (item.v) living(item, slide);
        else camera(slide, painting, item, variant);
        if (exiting) {
          exiting.camera?.pause();
          exiting.classList.add('gx-slide-out');
        }
        transitionTimer = setTimeout(() => {
          if (!alive() || !slide.isConnected) return;
          still(exiting);
          exiting?.remove();
          slide.querySelector('.gx-veil')?.remove();
          delete slide.dataset.gxTransition;
        }, motion ? 1400 : 350);
        requestFrame();
      });
    }

    async function keepAwake() {
      if (wakeLock || wakePending || !showing || document.hidden || !navigator.wakeLock) return;
      wakePending = true;
      try {
        const lock = await navigator.wakeLock.request('screen');
        if (!alive() || !showing || document.hidden) {
          await lock.release();
          return;
        }
        wakeLock = lock;
        lock.addEventListener('release', () => {
          if (wakeLock === lock) wakeLock = null;
        }, {once: true});
      } catch {
        // The fixed cinema also works where wake lock is unavailable.
      } finally {
        wakePending = false;
      }
    }

    function releaseWakeLock() {
      const lock = wakeLock;
      wakeLock = null;
      lock?.release().catch(() => {});
    }

    function showControls() {
      if (!showing) return;
      cinema.classList.remove('gx-ui-hidden');
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        if (!alive() || !showing || cinema.matches(':has(:focus-visible)')) return;
        cinema.classList.add('gx-ui-hidden');
      }, 3000);
    }

    function openCinema(source) {
      if (!current || showing) return;
      previousFocus = source instanceof HTMLElement ? source : document.activeElement;
      const visual = source?.querySelector('.gx-tile-art, .gx-card-art') ||
        cardNodes.get(current)?.querySelector('.gx-card-art');
      openingRect = visual?.getBoundingClientRect() || null;
      showing = true;
      elapsed = 0;
      syncStageVisibility();
      cinema.hidden = false;
      $('.gx-cinema-live').replaceChildren();
      stage.inert = true;
      wall.inert = true;
      root.classList.add('gx-modal');
      canvas.classList.add('gx-cinema-dust');
      cinema.insertBefore(canvas, screen.nextSibling);
      canvasSize();
      room(buffers[1], current);
      drawCinema(current);
      showControls();
      syncStrips();
      cinema.focus({preventScroll: true});
      keepAwake();
      if (cinema.requestFullscreen && document.fullscreenEnabled && !document.fullscreenElement) {
        try {
          Promise.resolve(cinema.requestFullscreen({navigationUI: 'hide'})).then(() => {
            if ((!showing || !alive()) && document.fullscreenElement === cinema) exitNative();
          }).catch(() => {});
        } catch {
          // Fixed positioning remains available.
        }
      }
      requestFrame();
    }

    function exitNative() {
      if (document.fullscreenElement === cinema) document.exitFullscreen?.().catch(() => {});
    }

    function closeCinema() {
      if (!showing) return;
      showing = false;
      syncStageVisibility();
      cinemaVersion++;
      cinemaPending = false;
      clearTimeout(transitionTimer);
      clearTimeout(hideTimer);
      clearTimeout(tapTimer);
      tap = null;
      cinemaGesture = null;
      pointers.clear();
      releaseWakeLock();
      exitNative();
      cinema.hidden = true;
      stage.inert = false;
      wall.inert = false;
      root.classList.remove('gx-modal');
      film.replaceChildren();
      resetZoom();
      canvas.classList.remove('gx-cinema-dust');
      stage.prepend(canvas);
      canvasSize();
      syncStrips();
      const focus = previousFocus?.isConnected ? previousFocus : stage.querySelector('[data-gx-action="full"]');
      focus?.focus({preventScroll: true});
      previousFocus = null;
      requestFrame();
    }

    function announce(key) {
      const toast = showing ? $('.gx-cinema-toast') : $('.gx-toast');
      clearTimeout(toastTimer);
      $('.gx-toast').replaceChildren();
      $('.gx-cinema-toast').replaceChildren();
      toast.innerHTML = copy(key);
      toastTimer = setTimeout(() => { if (alive()) toast.replaceChildren(); }, 2400);
    }

    async function share() {
      const item = current;
      if (!item) return;
      const url = location.origin + '/#/' + where + '/' + encodeURIComponent(item.k);
      if (navigator.share) {
        try {
          await navigator.share({title: localized(item.te || item.en, item.en || item.te), url});
          return;
        } catch (error) {
          if (error.name === 'AbortError') return;
        }
      }
      if (!alive()) return;
      try {
        if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(url);
        else copyLink(url);
        if (alive()) announce('copied');
      } catch {
        if (alive()) {
          try {
            copyLink(url);
            announce('copied');
          } catch {
            announce('shareFailed');
          }
        }
      }
    }

    function copyLink(url) {
      const field = document.createElement('textarea');
      field.className = 'gx-sr';
      field.value = url;
      const focus = document.activeElement;
      stage.append(field);
      field.select();
      try {
        if (!document.execCommand('copy')) throw new Error('Copy unavailable');
      } finally {
        field.remove();
        focus?.focus({preventScroll: true});
      }
    }

    function action(key, source) {
      switch (key) {
        case 'previous': step(-1); break;
        case 'next': step(1); break;
        case 'play':
          if (order.length > 1) playPreference = !canPlay();
          if (showing && !canPlay()) film.lastElementChild?.camera?.pause();
          else if (showing && motion) film.lastElementChild?.camera?.play();
          break;
        case 'shuffle':
          shuffle = !shuffle;
          makeOrder();
          drawStage();
          warm();
          break;
        case 'speed':
          speed = (speed + 1) % speeds.length;
          elapsed = 0;
          break;
        case 'music': {
          const audio = music();
          if (audio) Promise.resolve(audio.toggle()).catch(() => {}).finally(() => { if (alive()) syncControls(); });
          break;
        }
        case 'full': showing ? closeCinema() : openCinema(source); break;
        case 'close': closeCinema(); break;
        case 'names':
          names = !names;
          caption.hidden = !names;
          break;
        case 'share': share(); break;
        case 'reset':
          search.value = '';
          realm = -1;
          filter();
          filters.firstElementChild?.focus();
          break;
      }
      syncControls();
      requestFrame();
    }

    function canvasSize() {
      const target = showing ? cinema : stage;
      dustWidth = target.clientWidth;
      dustHeight = target.clientHeight;
      const density = Math.min(devicePixelRatio || 1, 1.35, 1400 / Math.max(1, dustWidth));
      canvas.width = Math.max(1, Math.round(dustWidth * density));
      canvas.height = Math.max(1, Math.round(dustHeight * density));
      ctx?.setTransform(density, 0, 0, density, 0, 0);
    }

    function dust(now, delta) {
      if (!ctx || !motion) return;
      ctx.clearRect(0, 0, dustWidth, dustHeight);
      ctx.fillStyle = '#ffcf79';
      for (const particle of particles) {
        particle.y -= particle.speed * delta / 1000;
        if (particle.y < -0.02) particle.y = 1.02;
        const x = (particle.x + Math.sin(now / 4700 + particle.phase) * 0.018) * dustWidth;
        ctx.globalAlpha = 0.12 + (1 + Math.sin(now / 1900 + particle.phase)) * 0.18;
        ctx.beginPath();
        ctx.arc(x, particle.y * dustHeight, particle.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function active() {
      return alive() && !document.hidden && (showing || stageVisible);
    }

    function requestFrame() {
      if (frame || !active()) return;
      frame = requestAnimationFrame(tick);
    }

    function tick(now) {
      frame = 0;
      if (!active()) {
        lastFrame = 0;
        return;
      }
      const delta = lastFrame ? Math.min(now - lastFrame, 150) : 0;
      lastFrame = now;
      if (canPlay() && !stageGesture && !cinemaPending && !cinemaGesture && zoom === 1) {
        elapsed += delta;
        if (elapsed >= speeds[speed] * 1000) step(1, false);
      }
      if (canPlay() || elapsed === 0) paintRing();
      dust(now, delta);
      if (motion || canPlay()) requestFrame();
      else lastFrame = 0;
    }

    function syncMotion() {
      const next = motionAllowed();
      if (next !== motion) {
        motion = next;
        elapsed = 0;
        if (!motion) {
          for (const node of film.children) {
            delete node.dataset.gxTransition;
            node.camera?.cancel();
            node.getAnimations?.().forEach(animation => animation.cancel());
            node.querySelector('.gx-veil')?.remove();
          }
          resetTilt();
          ctx?.clearRect(0, 0, dustWidth, dustHeight);
        }
      }
      syncControls();
      requestFrame();
    }

    function resetTilt() {
      cards.style.removeProperty('--gx-tilt-x');
      cards.style.removeProperty('--gx-tilt-y');
      cards.style.removeProperty('--gx-glint-x');
      cards.style.removeProperty('--gx-glint-y');
    }

    function syncStageVisibility() {
      stage.classList.toggle('gx-stage-idle', document.hidden || !stageVisible || showing);
    }

    function onVisibility() {
      lastFrame = 0;
      syncStageVisibility();
      if (document.hidden) {
        releaseWakeLock();
        film.lastElementChild?.camera?.pause();
        return;
      }
      if (showing && motion && playPreference !== false) film.lastElementChild?.camera?.play();
      keepAwake();
      requestFrame();
    }

    function onKey(event) {
      if (!alive() || event.altKey || event.ctrlKey || event.metaKey) return;
      if (showing && event.key === 'Tab') {
        showControls();
        const focusable = [...cinema.querySelectorAll('button:not([disabled])')];
        const at = focusable.indexOf(document.activeElement);
        if (at < 0 || (event.shiftKey ? at === 0 : at === focusable.length - 1)) {
          event.preventDefault();
          focusable[event.shiftKey ? focusable.length - 1 : 0]?.focus();
        }
        return;
      }
      const target = event.target;
      if (target instanceof Element && target.closest('input,textarea,select,[contenteditable]')) return;
      if (!showing && !root.contains(target) && (target !== document.body || !stageVisible)) return;
      const key = event.key.toLowerCase();
      if (key === ' ' && target instanceof Element && target.closest('button,a')) return;
      const shortcuts = {arrowleft: 'previous', arrowright: 'next', arrowup: 'previous', arrowdown: 'next',
        ' ': 'play', f: 'full', s: 'shuffle', m: 'music', n: 'names'};
      if (key === 'escape' && showing) action('close');
      else if (key === 'home' && order.length) choose(order[0], true);
      else if (key === 'end' && order.length) choose(order[order.length - 1], true);
      else if (shortcuts[key]) action(shortcuts[key]);
      else return;
      event.preventDefault();
      showControls();
    }

    listen(root, 'click', event => {
      const source = event.target.closest('button');
      if (!source || !root.contains(source)) return;
      if (source.dataset.gxAction) action(source.dataset.gxAction, source);
      else if (source.dataset.gxRealm != null) {
        realm = Number(source.dataset.gxRealm);
        filter();
      } else if (source.dataset.gxTile != null) {
        choose(byKey.get(source.dataset.gxTile), true);
        openCinema(source);
      } else if (source.dataset.gxPick != null) choose(byKey.get(source.dataset.gxPick), true);
      else if (source.dataset.gxCard != null && performance.now() > suppressClickUntil) {
        const item = byKey.get(source.dataset.gxCard);
        if (item === current) {
          choose(item, true);
          openCinema(source);
        } else choose(item, true);
      }
    });
    listen(search, 'input', filter);
    listen(deck, 'pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      stageGesture = {id: event.pointerId, x: event.clientX, y: event.clientY, lastX: event.clientX,
        time: performance.now(), velocity: 0, captured: false};
    });
    listen(deck, 'pointermove', event => {
      if (motion && event.pointerType === 'mouse') {
        const bounds = deck.getBoundingClientRect();
        const x = clamp((event.clientX - bounds.left) / bounds.width, 0, 1);
        const y = clamp((event.clientY - bounds.top) / bounds.height, 0, 1);
        cards.style.setProperty('--gx-tilt-x', (0.5 - y) * 9 + 'deg');
        cards.style.setProperty('--gx-tilt-y', (x - 0.5) * 11 + 'deg');
        cards.style.setProperty('--gx-glint-x', (x - 0.5) * 72 + '%');
        cards.style.setProperty('--gx-glint-y', (y - 0.5) * 45 + '%');
      }
      if (stageGesture?.id !== event.pointerId) return;
      const dx = event.clientX - stageGesture.x;
      const dy = event.clientY - stageGesture.y;
      if (!stageGesture.captured && Math.abs(dx) > Math.max(9, Math.abs(dy))) {
        stageGesture.captured = true;
        deck.setPointerCapture(event.pointerId);
        cards.classList.add('gx-dragging');
      }
      if (!stageGesture.captured) return;
      const now = performance.now();
      stageGesture.velocity = (event.clientX - stageGesture.lastX) / Math.max(now - stageGesture.time, 1);
      stageGesture.lastX = event.clientX;
      stageGesture.time = now;
      if (motion) cards.style.setProperty('--gx-drag', clamp(dx, -155, 155) + 'px');
    });
    listen(deck, 'pointerleave', () => { if (!stageGesture?.captured) resetTilt(); });
    function endDrag(event) {
      if (stageGesture?.id !== event.pointerId) return;
      const drag = stageGesture;
      stageGesture = null;
      cards.classList.remove('gx-dragging');
      cards.style.removeProperty('--gx-drag');
      if (!drag.captured) return;
      suppressClickUntil = performance.now() + 320;
      if (event.type === 'pointercancel') return;
      const velocity = performance.now() - drag.time < 95 ? drag.velocity : 0;
      const distance = event.clientX - drag.x + clamp(velocity * 115, -260, 260);
      if (Math.abs(distance) > 42) step(-Math.sign(distance) * (Math.abs(distance) > 280 ? 2 : 1));
    }
    listen(window, 'pointerup', endDrag);
    listen(window, 'pointercancel', endDrag);
    listen(deck, 'wheel', event => {
      const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.shiftKey ? event.deltaY : 0;
      if (!delta) return;
      event.preventDefault();
      const now = performance.now();
      if (now < wheelUntil || (event.deltaMode === 0 && Math.abs(delta) < 9)) return;
      wheelUntil = now + 300;
      step(Math.sign(delta));
    }, {passive: false});

    function pinchPoints() {
      const [first, second] = pointers.values();
      return {x: (first.x + second.x) / 2, y: (first.y + second.y) / 2,
        distance: Math.hypot(first.x - second.x, first.y - second.y)};
    }

    listen(screen, 'pointerdown', event => {
      if (event.button !== 0) return;
      screen.setPointerCapture(event.pointerId);
      pointers.set(event.pointerId, {x: event.clientX, y: event.clientY});
      if (pointers.size === 1) {
        cinemaGesture = {x: event.clientX, y: event.clientY, moved: false, pinched: false,
          controlsWereHidden: cinema.classList.contains('gx-ui-hidden')};
      } else if (pointers.size === 2) {
        cinemaGesture.pinched = true;
        cinemaGesture.pinch = pinchPoints();
      }
      showControls();
    });
    listen(screen, 'pointermove', event => {
      if (!pointers.has(event.pointerId)) return;
      const last = pointers.get(event.pointerId);
      pointers.set(event.pointerId, {x: event.clientX, y: event.clientY});
      if (pointers.size === 2 && cinemaGesture.pinch) {
        const before = cinemaGesture.pinch;
        const next = pinchPoints();
        applyZoom(zoom * next.distance / Math.max(1, before.distance), before.x, before.y,
          {x: next.x - before.x, y: next.y - before.y});
        cinemaGesture.pinch = next;
      } else if (pointers.size === 1) {
        const dx = event.clientX - cinemaGesture.x;
        const dy = event.clientY - cinemaGesture.y;
        if (Math.hypot(dx, dy) > 9) cinemaGesture.moved = true;
        if (zoom > 1) applyZoom(zoom, event.clientX, event.clientY,
          {x: event.clientX - last.x, y: event.clientY - last.y});
      }
    });
    function endCinemaGesture(event) {
      if (!pointers.delete(event.pointerId) || pointers.size) return;
      const gesture = cinemaGesture;
      cinemaGesture = null;
      if (!gesture || gesture.pinched || event.type === 'pointercancel') return;
      const x = event.clientX;
      const y = event.clientY;
      if (gesture.moved) {
        if (zoom > 1) return;
        const dx = x - gesture.x;
        const dy = y - gesture.y;
        if (dy > 80 && dy > Math.abs(dx)) closeCinema();
        else if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)) step(-Math.sign(dx));
        return;
      }
      if (tap && performance.now() - tap.time < 290 && Math.hypot(x - tap.x, y - tap.y) < 42) {
        clearTimeout(tapTimer);
        tap = null;
        applyZoom(zoom > 1 ? 1 : 2.2, x, y);
        showControls();
        return;
      }
      clearTimeout(tapTimer);
      tap = {x, y, time: performance.now()};
      tapTimer = setTimeout(() => {
        tap = null;
        if (!alive() || !showing) return;
        if (zoom > 1) {
          showControls();
          return;
        }
        const bounds = screen.getBoundingClientRect();
        const fraction = (x - bounds.left) / bounds.width;
        if (fraction < 1 / 3 || fraction > 2 / 3) {
          step(fraction < 1 / 3 ? -1 : 1);
          showControls();
        } else if (gesture.controlsWereHidden) showControls();
        else {
          clearTimeout(hideTimer);
          cinema.classList.add('gx-ui-hidden');
        }
      }, 280);
    }
    listen(screen, 'pointerup', endCinemaGesture);
    listen(screen, 'pointercancel', endCinemaGesture);
    listen(screen, 'wheel', event => {
      event.preventDefault();
      const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 90 : 1);
      applyZoom(zoom * Math.exp(-delta * (event.ctrlKey ? 0.009 : 0.0025)), event.clientX, event.clientY);
      showControls();
    }, {passive: false});
    listen(cinema, 'pointermove', event => { if (event.pointerType === 'mouse' && !pointers.size) showControls(); });
    listen(cinema, 'pointerdown', event => { if (!screen.contains(event.target)) showControls(); });
    listen(cinema, 'focusin', event => { if (event.target !== cinema) showControls(); });

    listen(window, 'keydown', onKey);
    listen(window, 'resize', () => {
      if (!alive()) return;
      canvasSize();
      syncStrips();
    });
    listen(document, 'visibilitychange', onVisibility);
    let native = false;
    listen(document, 'fullscreenchange', () => {
      if (!alive()) return;
      if (document.fullscreenElement === cinema) native = true;
      else if (native) {
        native = false;
        if (showing) closeCinema();
      }
      canvasSize();
    });
    listen(reduced, 'change', syncMotion);
    const visibility = typeof IntersectionObserver === 'function' ? new IntersectionObserver(([entry]) => {
      if (!alive()) return;
      stageVisible = entry.isIntersecting;
      syncStageVisibility();
      if (!showing) lastFrame = 0;
      requestFrame();
    }, {threshold: 0.08}) : null;
    visibility?.observe(stage);
    const size = typeof ResizeObserver === 'function' ? new ResizeObserver(() => {
      if (alive()) canvasSize();
    }) : null;
    size?.observe(stage);
    size?.observe(cinema);
    const language = new MutationObserver(() => { if (alive()) syncControls(); });
    language.observe(document.documentElement, {attributes: true, attributeFilter: ['data-lang']});
    const removal = new MutationObserver(() => { if (!root.isConnected) cleanup(); });
    removal.observe(document.documentElement, {childList: true, subtree: true});
    const settingTimer = setInterval(() => {
      if (!alive()) {
        cleanup();
        return;
      }
      if (motionAllowed() !== motion) syncMotion();
      const audio = music();
      const enabled = !!audio?.on;
      for (const node of root.querySelectorAll('[data-gx-action="music"]')) {
        if (node.getAttribute('aria-pressed') !== String(enabled) || node.disabled !== !audio) {
          syncControls();
          break;
        }
      }
    }, 400);

    function cleanup() {
      if (disposed) return;
      disposed = true;
      abort.abort();
      removal.disconnect();
      language.disconnect();
      visibility?.disconnect();
      appear?.disconnect();
      size?.disconnect();
      clearInterval(settingTimer);
      [transitionTimer, hideTimer, toastTimer, tapTimer].forEach(clearTimeout);
      cancelAnimationFrame(frame);
      releaseWakeLock();
      exitNative();
      film.replaceChildren();
      cache.clear();
    }

    [{en: words.all[1], te: words.all[0]}, ...realms].forEach((entry, index) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = 'gx-chip';
      chip.dataset.gxRealm = index - 1;
      chip.innerHTML = name(entry) + '<span class="gx-chip-count gx-numbers"></span>';
      filters.append(chip);
    });
    filter();
    syncControls();
    canvasSize();
    requestFrame();
  }

  window.GALLERY = {page};
})();
