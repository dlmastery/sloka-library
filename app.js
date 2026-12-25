'use strict';

const videos = typeof VIDEOS === 'undefined' ? [] : VIDEOS;
const collections = ['Gayatri mantras', 'Daily prayers', 'Slokas', 'Names of the gods'];
const byId = new Map(videos.map(video => [video.id, video]));
const deityCounts = new Map();
for (const video of videos) {
  if (video.g) deityCounts.set(video.g, (deityCounts.get(video.g) || 0) + 1);
}
const deities = [...deityCounts.keys()].sort((a, b) => a.localeCompare(b));
const shorts = videos.filter(video => video.k === 'short');
const fullVideos = videos.filter(video => video.k === 'video');
const featured = fullVideos.find(video => video.y) || fullVideos.find(video => video.d) || fullVideos[0];
const batchSize = 48;

const main = document.querySelector('#main');
const rail = document.querySelector('#rail');
const tabbar = document.querySelector('#tabbar');
const menu = document.querySelector('#menu');
const scrim = document.querySelector('#scrim');
const searchInput = document.querySelector('#search-input');
const themeButton = document.querySelector('#theme');
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const mobile = matchMedia('(max-width: 760px)');
const icons = {
  home: 'm3 10 9-7 9 7v10h-6v-6H9v6H3z',
  shorts: 'M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm2 6 5 3-5 3z',
  collection: 'M4 6h16M4 11h16M4 16h10',
  deity: 'M12 20c-5 0-8-3-9-8 4 0 7 2 9 6 2-4 5-6 9-6-1 5-4 8-9 8Zm0-5c-4-3-4-7 0-11 4 4 4 8 0 11Z',
  saved: 'M6 4h12v16l-6-4-6 4z',
  play: 'm9 5 11 7-11 7z',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  link: 'M10 13a4 4 0 0 0 6 .5l4-4a4 4 0 0 0-6-5l-2 2m0 5a4 4 0 0 0-6-.5l-4 4a4 4 0 0 0 6 5l2-2',
  external: 'M13 4h7v7m0-7-9 9m7 0v7H4V6h7',
};

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value != null) node.textContent = value;
  return node;
}

function icon(name) {
  const ns = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS(ns, 'path');
  path.setAttribute('d', icons[name]);
  svg.append(path);
  return svg;
}

function link(href, className, label) {
  const anchor = element('a', className, label);
  anchor.href = href;
  return anchor;
}

function button(className, label) {
  const control = element('button', className, label);
  control.type = 'button';
  return control;
}

function route(section, value) {
  return '#/' + section + (value == null ? '' : '/' + encodeURIComponent(value));
}

function readStorage(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function loadSaved() {
  try {
    const list = JSON.parse(readStorage('sloka-saved'));
    return new Set(Array.isArray(list) ? list.filter(id => typeof id === 'string') : []);
  } catch {
    return new Set();
  }
}

const saved = loadSaved();
let theme = readStorage('sloka-theme');

function applyTheme() {
  const dark = theme === 'dark' || (theme !== 'light' && systemTheme.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  const label = dark ? 'Switch to light theme' : 'Switch to dark theme';
  themeButton.setAttribute('aria-label', label);
  themeButton.title = label;
}

themeButton.addEventListener('click', () => {
  theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  writeStorage('sloka-theme', theme);
  applyTheme();
});
systemTheme.addEventListener('change', applyTheme);
applyTheme();

function closeMenu(returnFocus = false) {
  document.body.classList.remove('drawer-open');
  scrim.hidden = true;
  menu.setAttribute('aria-expanded', 'false');
  if (returnFocus) menu.focus();
}

menu.addEventListener('click', () => {
  if (mobile.matches) {
    if (document.body.classList.contains('drawer-open')) {
      closeMenu(true);
    } else {
      document.body.classList.add('drawer-open');
      scrim.hidden = false;
      menu.setAttribute('aria-expanded', 'true');
      rail.querySelector('a')?.focus();
    }
    return;
  }
  const collapsed = document.body.classList.toggle('rail-collapsed');
  menu.setAttribute('aria-expanded', String(!collapsed));
});

scrim.addEventListener('click', () => closeMenu(true));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && document.body.classList.contains('drawer-open')) closeMenu(true);
});
function syncMenu() {
  closeMenu();
  menu.setAttribute('aria-expanded', String(!mobile.matches && !document.body.classList.contains('rail-collapsed')));
}
mobile.addEventListener('change', syncMenu);
syncMenu();

function navLink(label, href, symbol, current, count) {
  const anchor = link(href, 'nav-link');
  if (current === href) anchor.setAttribute('aria-current', 'page');
  anchor.append(icon(symbol), element('span', 'nav-label', label));
  if (count != null) anchor.append(element('span', 'nav-count', count));
  return anchor;
}

function renderNavigation(current) {
  const primary = [
    ['Home', route(''), 'home'],
    ['Shorts', route('shorts'), 'shorts'],
    ['Saved', route('saved'), 'saved'],
  ];
  const nav = element('nav', 'rail-nav');
  nav.setAttribute('aria-label', 'Browse the library');
  const primaryLinks = element('div', 'nav-group');
  for (const [label, href, symbol] of primary) {
    primaryLinks.append(navLink(label, href, symbol, current, label === 'Saved' ? saved.size : null));
  }
  nav.append(primaryLinks);
  const groups = [
    ['Collections', collections, 'set', 'collection'],
    ['Deities', deities, 'deity', 'deity'],
  ];
  for (const [label, names, section, symbol] of groups) {
    if (!names.length) continue;
    const group = element('div', 'nav-group');
    group.append(element('h2', 'nav-heading', label));
    for (const name of names) {
      const count = section === 'deity' ? deityCounts.get(name) : null;
      group.append(navLink(name, route(section, name), symbol, current, count));
    }
    nav.append(group);
  }
  rail.replaceChildren(nav);
  tabbar.replaceChildren(
    navLink(...primary[0], current),
    navLink(...primary[1], current),
    navLink('Browse', '#/', 'collection', current === '#/' ? '' : current),
    navLink(...primary[2], current),
  );
  const browse = tabbar.children[2];
  browse.setAttribute('aria-controls', 'rail');
  browse.addEventListener('click', event => {
    event.preventDefault();
    menu.click();
  });
  if (/^#\/(set|deity)\//.test(current)) browse.setAttribute('aria-current', 'true');
}

function telugu(tag, className, value) {
  const node = element(tag, className, value);
  node.lang = 'te';
  return node;
}

function thumbnailURL(video) {
  if (video.y) return 'https://i.ytimg.com/vi/' + encodeURIComponent(video.y) + '/hqdefault.jpg';
  if (video.p) return 'thumbs/' + encodeURIComponent(video.id) + '.jpg';
  if (video.d) return 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(video.d) + '&sz=w640';
  return '';
}

function duration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return '';
  const total = Math.floor(seconds);
  const minutes = Math.floor(total / 60);
  const tail = String(total % 60).padStart(2, '0');
  return minutes < 60 ? minutes + ':' + tail : Math.floor(minutes / 60) + ':' + String(minutes % 60).padStart(2, '0') + ':' + tail;
}

function thumbnail(video, showLength = true) {
  const frame = element('div', 'thumbnail');
  const fallback = telugu('span', 'thumbnail-fallback', video.te || '');
  if (!video.te) {
    fallback.lang = 'en';
    fallback.textContent = video.t;
  }
  frame.append(fallback);
  const src = thumbnailURL(video);
  if (src) {
    const image = element('img', 'thumbnail-image');
    image.alt = video.t + ' thumbnail';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.addEventListener('load', () => {
      fallback.hidden = true;
      image.classList.add('loaded');
    }, { once: true });
    image.addEventListener('error', () => image.remove(), { once: true });
    image.src = src;
    frame.append(image);
  }
  const length = showLength ? duration(video.s) : '';
  if (length) frame.append(element('span', 'duration', length));
  return frame;
}

function card(video, compact = false) {
  const anchor = link(route('watch', video.id), 'card');
  if (video.k === 'short') anchor.classList.add('short-card');
  if (compact) anchor.classList.add('compact-card');
  anchor.setAttribute('aria-label', video.t + (video.te ? ' · ' + video.te : ''));
  const details = element('div', 'card-details');
  details.append(element('h3', 'card-title', video.t));
  if (video.te) details.append(telugu('p', 'card-telugu', video.te));
  if (video.c) details.append(element('p', 'card-channel', video.c));
  anchor.append(thumbnail(video), details);
  return anchor;
}

function countLabel(count) {
  return count + (count === 1 ? ' video' : ' videos');
}

function sectionHeader(title, action) {
  const heading = element('header', 'section-heading');
  heading.append(element('h2', '', title));
  if (action) heading.append(action);
  return heading;
}

function emptyState(title, message) {
  const box = element('section', 'empty-state');
  const mark = element('span', 'empty-mark');
  mark.append(icon('deity'));
  box.append(mark, element('h2', '', title), element('p', '', message), link(route(''), 'button secondary', 'Back to home'));
  return box;
}

function renderGrid(parent, list, kind = '') {
  renderBatches(parent, list, element('div', 'video-grid ' + kind));
}

function renderBatches(parent, list, grid) {
  const pager = element('div', 'pager');
  const more = button('button secondary', 'Show more');
  let offset = 0;
  function fill() {
    const first = offset;
    const batch = list.slice(offset, offset + batchSize);
    grid.append(...batch.map(video => card(video)));
    offset += batch.length;
    if (document.activeElement === more) grid.children[first]?.focus({ preventScroll: true });
    pager.hidden = offset >= list.length;
  }
  more.addEventListener('click', fill);
  pager.append(more);
  parent.append(grid, pager);
  fill();
}

function renderHome() {
  const home = element('h1', 'visually-hidden', 'Sloka Library');
  const chips = element('nav', 'chips scroll-row');
  chips.setAttribute('aria-label', 'Explore collections and deities');
  const all = link(route(''), 'chip', 'All videos');
  all.setAttribute('aria-current', 'page');
  chips.append(all);
  for (const name of collections) chips.append(link(route('set', name), 'chip', name));
  for (const name of deities) chips.append(link(route('deity', name), 'chip deity-chip', name));
  main.append(home, chips);

  if (featured) {
    const hero = element('section', 'hero');
    const details = element('div', 'hero-details');
    const label = element('p', 'hero-label');
    label.append(icon('deity'), element('span', '', 'Featured prayer'));
    const title = element('h2', '', featured.t);
    const watch = link(route('watch', featured.id), 'button hero-button');
    watch.append(icon('play'), element('span', '', 'Watch video'));
    details.append(label, title);
    if (featured.te) details.append(telugu('p', 'hero-telugu', featured.te));
    details.append(watch);
    const artwork = link(route('watch', featured.id), 'hero-art');
    artwork.setAttribute('aria-label', 'Watch ' + featured.t);
    artwork.append(thumbnail(featured, false));
    hero.append(details, artwork);
    main.append(hero);
  }

  if (shorts.length) {
    const shelf = element('section', 'home-section');
    const viewAll = link(route('shorts'), 'section-link', 'View all Shorts');
    viewAll.append(icon('arrow'));
    const row = element('div', 'short-shelf scroll-row');
    shelf.append(sectionHeader('Shorts', viewAll));
    renderBatches(shelf, shorts, row);
    main.append(shelf);
  }

  if (fullVideos.length) {
    const section = element('section', 'home-section');
    section.append(sectionHeader('Full videos'));
    renderGrid(section, fullVideos);
    main.append(section);
  }

  if (!videos.length) main.append(emptyState('The library is empty', 'Videos will appear here when the catalog is available.'));
}

function renderListing(title, list, message, kind) {
  const header = element('header', 'page-heading');
  header.append(element('h1', '', title), element('p', 'result-count', countLabel(list.length)));
  main.append(header);
  if (list.length) renderGrid(main, list, kind);
  else main.append(emptyState('No videos found', message));
}

function playerURL(video) {
  if (video.y) return 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(video.y) + '?rel=0';
  if (video.d) return 'https://drive.google.com/file/d/' + encodeURIComponent(video.d) + '/preview';
  return '';
}

function external(href, label) {
  const anchor = link(href, 'button secondary');
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.append(icon('external'), element('span', '', label));
  return anchor;
}

async function copyCurrentLink() {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(location.href);
      return true;
    } catch {
      // Some browsers deny Clipboard API access for local previews.
    }
  }
  const input = element('textarea', 'clipboard-buffer');
  input.value = location.href;
  input.readOnly = true;
  document.body.append(input);
  input.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    input.remove();
  }
}

function description(video) {
  const section = element('section', 'description');
  const title = element('h2', '', 'Description');
  const lines = element('div', 'description-lines');
  const content = String(video.x || '').replace(/\r\n?/g, '\n').split('\n');
  for (const line of content) {
    const node = element('div', 'description-line', line || '\u00a0');
    const firstScript = line.match(/[\u0900-\u097F\u0C00-\u0C7F]/)?.[0];
    if (firstScript) node.lang = firstScript < '\u0C00' ? 'sa-Deva' : 'te';
    lines.append(node);
  }
  title.id = 'description-title';
  lines.id = 'description-text';
  section.setAttribute('aria-labelledby', title.id);
  section.append(title, lines);
  const toggle = button('button text-button', 'Show more');
  toggle.setAttribute('aria-controls', lines.id);
  toggle.setAttribute('aria-expanded', 'false');
  function setExpanded(expanded) {
    lines.classList.toggle('collapsed', !expanded);
    toggle.setAttribute('aria-expanded', String(expanded));
    toggle.textContent = expanded ? 'Show less' : 'Show more';
  }
  setExpanded(false);
  toggle.addEventListener('click', () => setExpanded(toggle.getAttribute('aria-expanded') === 'false'));
  section.append(toggle);
  return { section, lines, toggle };
}

function prayerKey(id) {
  const separator = id.lastIndexOf('-');
  return separator > 0 ? id.slice(0, separator) : null;
}

function relatedVideos(video) {
  const candidates = videos.filter(item => item.id !== video.id);
  const sameDeity = candidates.filter(item => video.g && item.g === video.g);
  const sameCollection = candidates.filter(item => video.set && item.set === video.set);
  return [...new Set([...sameDeity, ...sameCollection, ...candidates])].slice(0, 12);
}

// Google Drive's player needs some seconds and starts on a black frame. Until it plays, the clear picture stays on top.
// Once the player is ready the picture lets the tap through, so one tap starts the video.
let drivePlayersOpened = 0;
function coverWhileLoading(stage, iframe, video) {
  // The first Drive video of a visit loads Google's whole player and needs longest.
  const settle = drivePlayersOpened++ ? 6500 : 9000;
  const cover = element('div', 'player-cover');
  const image = element('img');
  image.src = thumbnailURL(video);
  image.alt = '';
  const label = element('span', 'player-cover-label', 'Loading the video, about 10 seconds');
  label.setAttribute('role', 'status');
  cover.append(image, element('span', 'player-cover-play'), label);
  stage.append(cover);
  const ready = () => {
    cover.classList.add('ready');
    label.textContent = 'Tap to play';
  };
  iframe.addEventListener('load', () => setTimeout(ready, settle), { once: true });
  setTimeout(ready, 20000);
  const watch = setInterval(() => {
    if (!cover.isConnected) return clearInterval(watch);
    if (document.activeElement === iframe) {
      clearInterval(watch);
      cover.classList.add('gone');
      const hint = document.querySelector('.player-help span');
      if (hint) hint.textContent = 'Still dark? Tap the play button once more, or';
      setTimeout(() => cover.remove(), 900);
    }
  }, 150);
}

function renderWatch(video) {
  const layout = element('div', 'watch-layout');
  const primary = element('article', 'watch-primary');
  const stage = element('div', video.k === 'short' ? 'player-stage vertical' : 'player-stage');
  const src = playerURL(video);
  if (src) {
    const iframe = element('iframe', 'player');
    iframe.title = video.t;
    if (!video.y) iframe.setAttribute('credentialless', ''); // Drive plays as for any visitor, whatever Google accounts are signed in
    iframe.src = src;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    stage.append(iframe);
    if (!video.y) coverWhileLoading(stage, iframe, video);
  } else {
    stage.append(element('p', 'player-unavailable', 'This video has no playback link.'));
  }

  const help = element('p', 'player-help');
  if (video.d && !video.y) {
    const pop = button('button secondary');
    pop.append(icon('play'), element('span', '', 'Play in a window'));
    pop.addEventListener('click', () => {
      const w = video.k === 'short' ? 480 : Math.min(1120, screen.availWidth - 80);
      const h = video.k === 'short' ? Math.min(860, screen.availHeight - 80) : Math.round(w * 9 / 16) + 20;
      const url = 'https://drive.google.com/file/d/' + encodeURIComponent(video.d) + '/preview';
      const left = Math.round((screen.availWidth - w) / 2), top = Math.round((screen.availHeight - h) / 2);
      if (!window.open(url, 'sloka-player', `popup,width=${w},height=${h},left=${left},top=${top}`)) location.href = url;
    });
    help.append(element('span', '', 'The first start can take about 10 seconds. Not playing here?'), pop);
  }

  const info = element('header', 'watch-info');
  info.append(element('h1', '', video.t));
  if (video.te) info.append(telugu('p', 'watch-telugu', video.te));
  if (video.c) info.append(element('p', 'watch-channel', video.c));

  const actions = element('div', 'watch-actions');
  if (video.y) actions.append(external('https://www.youtube.com/watch?v=' + encodeURIComponent(video.y), 'Watch on YouTube'));
  if (video.d) actions.append(external('https://drive.google.com/file/d/' + encodeURIComponent(video.d) + '/view', 'Watch on Google Drive'));
  const status = element('p', 'action-status');
  status.setAttribute('role', 'status');
  const copy = button('button secondary');
  copy.append(icon('link'), element('span', '', 'Copy link'));
  copy.addEventListener('click', async () => {
    const copied = await copyCurrentLink();
    copy.focus();
    status.textContent = copied ? 'Link copied.' : 'Copy the video link from your address bar.';
  });
  const save = button('button secondary');
  const saveLabel = element('span');
  save.append(icon('saved'), saveLabel);
  function syncSave() {
    const isSaved = saved.has(video.id);
    save.setAttribute('aria-pressed', String(isSaved));
    saveLabel.textContent = isSaved ? 'Saved' : 'Save';
  }
  syncSave();
  save.addEventListener('click', () => {
    if (saved.has(video.id)) saved.delete(video.id);
    else saved.add(video.id);
    const persisted = writeStorage('sloka-saved', JSON.stringify([...saved]));
    syncSave();
    renderNavigation(location.hash);
    if (!persisted && saved.has(video.id)) status.textContent = 'Saved for this visit.';
    else status.textContent = saved.has(video.id) ? 'Added to Saved.' : 'Removed from Saved.';
  });
  actions.append(copy, save);

  primary.append(stage, ...(help.childNodes.length ? [help] : []), info, actions, status);
  const key = prayerKey(video.id);
  const alternative = key && videos.find(item => item.k !== video.k && prayerKey(item.id) === key);
  if (alternative) {
    const label = alternative.k === 'short' ? 'Also as a Short' : 'Also as a full video';
    const other = link(route('watch', alternative.id), 'button format-link');
    other.append(icon(alternative.k === 'short' ? 'shorts' : 'play'), element('span', '', label), icon('arrow'));
    primary.append(other);
  }
  const detail = video.x ? description(video) : null;
  if (detail) primary.append(detail.section);
  layout.append(primary);

  const related = relatedVideos(video);
  if (related.length) {
    const next = element('aside', 'up-next');
    const heading = element('h2', '', 'Up next');
    heading.id = 'up-next-title';
    next.setAttribute('aria-labelledby', heading.id);
    next.append(heading, ...related.map(item => card(item, true)));
    layout.append(next);
  }
  main.append(layout);
  if (detail) {
    const measure = () => {
      detail.toggle.hidden = detail.lines.clientHeight >= detail.lines.scrollHeight &&
        detail.lines.classList.contains('collapsed');
    };
    measure();
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(measure);
      observer.observe(detail.lines);
      return () => observer.disconnect();
    }
  }
  return null;
}

function normalize(value) {
  return String(value || '').toLowerCase().normalize('NFD')
    .replace(/(\p{Script=Latin})\p{M}+/gu, '$1')
    .normalize('NFC');
}

function search(query) {
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return videos.filter(video => {
    const fields = [video.t, video.te, video.g, video.x].map(normalize);
    return terms.every(term => fields.some(field => field.includes(term)));
  });
}

function resolveRoute() {
  const hash = location.hash || '#/';
  const match = /^#\/([^/]*)(?:\/([^/]*))?$/.exec(hash);
  if (!match) return { section: 'missing' };
  try {
    return { section: match[1], value: match[2] == null ? undefined : decodeURIComponent(match[2]) };
  } catch {
    return { section: 'missing' };
  }
}

let cleanUp = null;
function render(focus = false) {
  const { section, value } = resolveRoute();
  let title = '';
  cleanUp?.();
  cleanUp = null;
  main.replaceChildren();
  closeMenu();
  if (!mobile.matches) menu.setAttribute('aria-expanded', String(!document.body.classList.contains('rail-collapsed')));
  renderNavigation(route(section, value));
  searchInput.value = section === 'search' ? value || '' : '';

  if (section === '' && value == null) {
    renderHome();
  } else if (section === 'shorts' && value == null) {
    title = 'Shorts';
    renderListing(title, shorts, 'Short prayers will appear here when they are available.', 'short-grid');
  } else if ((section === 'set' || section === 'deity') && value) {
    title = value;
    const field = section === 'set' ? 'set' : 'g';
    renderListing(title, videos.filter(video => video[field] === value), 'Browse the home page to explore other prayers.');
  } else if (section === 'search' && value) {
    title = 'Search results for “' + value + '”';
    renderListing(title, search(value), 'Try a different spelling, a deity name, or a word from the prayer.');
  } else if (section === 'saved' && value == null) {
    title = 'Saved videos';
    const list = [...saved].reverse().map(id => byId.get(id)).filter(Boolean);
    renderListing(title, list, 'Use Save on a video’s watch page to add it here.');
  } else if (section === 'watch' && byId.has(value)) {
    const video = byId.get(value);
    title = video.t;
    cleanUp = renderWatch(video);
  } else {
    title = section === 'watch' ? 'Video unavailable' : 'Page unavailable';
    main.append(emptyState(title, 'Browse the library to find a prayer.'));
  }
  document.title = title ? title + ' | Sloka Library' : 'Sloka Library';
  if (focus) {
    window.scrollTo(0, 0);
    main.focus({ preventScroll: true });
  }
}

document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
  main.scrollIntoView({ block: 'start' });
});
rail.addEventListener('click', event => {
  const anchor = event.target.closest('a');
  if (anchor && anchor.hash === (location.hash || '#/') && mobile.matches) {
    closeMenu();
    main.focus({ preventScroll: true });
  }
});
document.querySelector('#search-form').addEventListener('submit', event => {
  event.preventDefault();
  const value = searchInput.value.trim();
  if (!value) return;
  const destination = route('search', value);
  if (location.hash === destination) main.focus();
  else location.hash = destination;
});
window.addEventListener('hashchange', () => render(true));
render();
