import { PERSON, GROUPS, TOPICS, EDGES, PROJECTS, RESEARCH, SKILLS, LEVELS, ABOUT, CHAIN } from './data.js';
const ALL_WORK = [...PROJECTS, ...RESEARCH];
import { createGraph } from './graph.js';
import { createChain } from './markov.js';

const $ = id => document.getElementById(id);
const el = (tag, { dataset, style, ...props } = {}, ...kids) => {
  const n = Object.assign(document.createElement(tag), props);
  if (dataset) Object.assign(n.dataset, dataset);
  if (style) n.style.cssText = style;
  for (const k of kids.flat(Infinity)) if (k != null) n.append(k);
  return n;
};
const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const topicLabel = id => TOPICS.find(t => t.id === id)?.label || id;

// ---------- top bar tabs ----------
const TABS = ['projects', 'about', 'skills'];
function showTab(name, { focus = false } = {}) {
  for (const t of TABS) {
    const on = t === name;
    $(`tab-${t}`).setAttribute('aria-selected', String(on));
    $(`tab-${t}`).tabIndex = on ? 0 : -1;
    $(`panel-${t}`).hidden = !on;
  }
  // Each tab has its own header: the concept matrix on Projects, a photo carousel on About, none on Skills.
  $('map').hidden = name !== 'projects';
  $('carousel').hidden = name !== 'about';
  name === 'about' ? carousel.start() : carousel.stop();
  if (name === 'skills') animateSkills();
  if (name === 'about') typeLead();
  $('menu-label').textContent = $(`tab-${name}`).textContent;
  setMenu(false);
  if (focus) $(`tab-${name}`).focus();
  history.replaceState(null, '', `#${name}`);
}
for (const t of TABS) $(`tab-${t}`).addEventListener('click', () => showTab(t));

// Sub-tabs inside Projects + Research
function showSub(name) {
  for (const n of ['projects', 'research']) {
    $(`sub-${n}`).setAttribute('aria-selected', String(n === name));
    $(`list-${n}`).hidden = n !== name;
  }
}
$('sub-projects').addEventListener('click', () => showSub('projects'));

// Clicking the name returns to the start: the full-screen concept matrix on Projects + Research.
document.querySelector('.brand').addEventListener('click', e => {
  e.preventDefault();
  showTab('projects');
  showSub('projects');
  scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
});
$('sub-research').addEventListener('click', () => showSub('research'));

// Phones: the tabs live in a drop-down opened from the top bar.
function setMenu(open) {
  $('menu-toggle').setAttribute('aria-expanded', String(open));
  $('tabs').classList.toggle('is-open', open);
}
$('menu-toggle').addEventListener('click', e => { e.stopPropagation(); setMenu($('menu-toggle').getAttribute('aria-expanded') !== 'true'); });
document.addEventListener('click', e => { if (!e.target.closest('#tabs, #menu-toggle')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// The matrix fills the first screen; this cue leads down to the projects and hides once you scroll.
$('map-scroll').addEventListener('click', () => $('content').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }));
const cue = () => $('map-scroll').classList.toggle('is-gone', scrollY > 40);
addEventListener('scroll', cue, { passive: true });
cue();
$('tabs').addEventListener('keydown', e => {
  const i = TABS.findIndex(t => $(`tab-${t}`).getAttribute('aria-selected') === 'true');
  if (e.key === 'ArrowRight') showTab(TABS[(i + 1) % TABS.length], { focus: true });
  if (e.key === 'ArrowLeft') showTab(TABS[(i + TABS.length - 1) % TABS.length], { focus: true });
});

// ---------- projects (drop-downs: description beside a media grid) ----------
// Motion runs the same on every device (iOS Reduce Motion included), as the site's design relies on it.
const reduceMotion = false;
// One media element: an image, an autoplaying (muted, looping) video, or a placeholder frame.
function mediaEl(m, { inViewer = false } = {}) {
  if (m.src && m.type === 'video') {
    const v = el('video', { src: m.src, muted: true, loop: true, playsInline: true, preload: 'metadata', poster: m.poster || '' });
    v.autoplay = !reduceMotion;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    if (inViewer) v.controls = true;
    return v;
  }
  if (m.src) return el('img', { src: m.src, alt: m.alt || '', loading: inViewer ? 'eager' : 'lazy', decoding: 'async' });
  const ph = el('div', { className: `ph${m.type === 'video' ? ' ph--video' : ''}` },
    el('span', { textContent: `${m.type === 'video' ? 'VIDEO · AUTOPLAY' : 'IMAGE'} ${m.aspect.replace(/\s/g, '')}` }));
  return ph;
}
// Each group's tiles are packed into full rows, so the grid never leaves a hole: 3 columns, where a
// single tile is 1, a wide one 2 and a full one 3. A row that would come up short is completed by
// widening or narrowing a neighbour (or letting a lone tile span the row). Singles in a row share one
// crop (3:4, or a native item's own ratio); a wide tile fills the height its row-mate sets.
// The viewer always shows the whole, uncropped item.
// Labels are set in capitals; a word written with a lowercase letter inside (LiDAR) keeps it.
const caps = t => t.split(/(LiDAR)/).map(w => w === 'LiDAR' ? ['L', el('span', { className: 'keepcase', textContent: 'i' }), 'DAR'] : w);
function packRows(items, cols) {
  const span = m => m.full ? cols : m.wide && cols === 3 ? 2 : 1;
  const out = items.map(([m, i]) => ({ m, i, span: span(m) }));
  const rows = [];
  let row = [], fill = 0;
  const close = () => {
    if (!row.length) return;
    if (fill < cols) {
      if (row.length === 1) row[0].span = cols;                    // lone tile: span the row
      else if (cols === 3 && fill === 2) row[0].span = 2;          // two singles: widen the first
    }
    rows.push(row); row = []; fill = 0;
  };
  for (const t of out) {
    if (t.span === cols) { close(); rows.push([t]); continue; }
    if (fill + t.span > cols) {
      // a wide after a wide: narrow the first, so the pair fills a row
      if (cols === 3 && fill === 2 && row.length === 1 && t.span === 2) { row[0].span = 1; fill = 1; }
      else close();
    }
    row.push(t); fill += t.span;
    if (fill === cols) close();
  }
  close();
  return rows;
}
function tile(p, t, rowAspect) {
  const { m, i, span } = t, cols = p.layout === 'sheets' ? 2 : 3;
  const frame = mediaEl(m);
  const ar = p.layout === 'sheets' ? m.aspect : span === cols ? m.aspect : span === 2 ? '3 / 2' : rowAspect;
  frame.style.setProperty('--ar', ar);
  if (m.pos) frame.style.objectPosition = m.pos;   // which part of a cropped tile stays in view
  const b = el('button', { type: 'button', className: `tile${span === 2 && cols === 3 ? ' tile--wide' : ''}${span === cols ? ' tile--full' : ''}`,
    ariaLabel: `Open ${m.type} ${i + 1} of ${p.media.length}`, onclick: () => openViewer(p, i) }, frame);
  if (m.type === 'video') b.append(el('span', { className: 'tile__badge', textContent: 'Video' }));
  return b;
}
function mediaGrid(p) {
  // Grouped as the reference does: a label, then a tight grid.
  const groups = [];
  p.media.forEach((m, i) => {
    let g = groups.at(-1);
    if (!g || g.name !== m.group) groups.push(g = { name: m.group, items: [] });
    g.items.push([m, i]);
  });
  const cols = p.layout === 'sheets' ? 2 : 3;
  return el('div', { className: 'proj__media' }, groups.map(g => el('section', { className: 'media-group' },
    el('h3', { className: 'media-group__label' }, caps(g.name)),
    el('div', { className: `grid${p.layout === 'sheets' ? ' grid--sheets' : ''}` },
      packRows(g.items, cols).flatMap(row => {
        const native = row.find(t => t.span === 1 && t.m.native);
        return row.map(t => tile(p, t, native ? native.m.aspect : '3 / 4'));
      })))));
}
// Projects and research share one list renderer; each goes into its own sub-tab.
function renderProjects() {
  renderList($('project-list'), PROJECTS);
  renderList($('research-list'), RESEARCH, 'Research entries will be added here.');
}
function renderList(list, items, empty = '') {
  if (!items.length) { list.replaceChildren(el('p', { className: 'list-empty', textContent: empty })); return; }
  list.replaceChildren(...items.map((p, i) => {
    const num = String(i + 1).padStart(2, '0');
    const head = el('button', { className: 'proj__head', type: 'button', id: `head-${p.id}`, ariaExpanded: 'false' },
      el('span', { className: 'proj__num', textContent: num }),
      el('span', { className: 'proj__title', textContent: p.title }),
      el('span', { className: 'proj__disc' }, p.kind === 'paper' ? el('span', { className: 'proj__tag', textContent: 'Research' }) : [], p.discipline),
      el('span', { className: 'proj__year', textContent: p.year }),
      el('span', { className: 'proj__toggle', ariaHidden: 'true' }));
    head.setAttribute('aria-controls', `body-${p.id}`);
    const body = p.kind === 'paper' ? paperBody(p) : el('div', { className: 'proj__body', id: `body-${p.id}`, hidden: true },
      el('aside', { className: 'proj__text' },
        el('dl', { className: 'specs' }, p.specs.map(([k, v]) => [el('dt', { textContent: k }), el('dd', { textContent: v })])),
        el('p', { className: 'proj__summary', textContent: p.summary }),
        // details may be one paragraph or a list of paragraphs
        [].concat(p.details || []).map(t => el('p', { className: 'proj__details', textContent: t })),
        el('ul', { className: 'chips', ariaLabel: 'Topics' }, p.topics.map(t => el('li', {}, el('button', { type: 'button', className: 'chip', textContent: topicLabel(t), onclick: () => graph.select(t) })))),
        el('p', { className: 'proj__count', textContent: `${p.media.length} images and videos · click one to view` })),
      mediaGrid(p));
    body.setAttribute('role', 'region');
    body.setAttribute('aria-labelledby', head.id);
    head.addEventListener('click', () => {
      const open = head.getAttribute('aria-expanded') !== 'true';
      setOpen(p.id, open);
      if (open) chain.record(p.id);
      if (open) $(p.id).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
    return el('article', { className: 'proj', id: p.id }, head, body);
  }));
}
// Opening shows the project at once (the click then scrolls to it). Closing is a quick fade: the
// content fades and lifts away (opacity and transform only, so it stays smooth however large the
// project is), then the project closes; if you were scrolled inside it, its row is put back at the top.
// A research paper: text only. The sidebar holds the specs, a short note on the class, tags and
// the PDF downloads; the main column holds the summary and the paper itself.
function paperBody(p) {
  const pdfs = p.pdfs || [];
  const downloads = pdfs.length
    ? pdfs.map(([label, href]) => el('a', { className: 'paper__download', href, download: '', textContent: `${label} ↓` }))
    : el('span', { className: 'paper__download is-off', textContent: 'Paper PDF coming soon' });
  const figs = p.figures || [];
  const figures = figs.length ? el('div', { className: 'paper__figs' }, figs.map((m, i) =>
    el('figure', { className: 'paper__fig' },
      el('button', { type: 'button', className: 'paper__figbtn', ariaLabel: `Open figure ${i + 1}: ${m.caption}`,
        onclick: () => openViewer({ title: p.title, media: figs }, i) },
        el('img', { src: m.src, alt: m.caption, loading: 'lazy', style: `aspect-ratio: ${m.aspect}` })),
      el('figcaption', { textContent: m.caption })))) : [];
  return el('div', { className: `proj__body paper${p.wide ? ' paper--wide' : ''}${figs.length ? ' paper--figs' : ''}`, id: `body-${p.id}`, hidden: true },
    el('aside', { className: 'paper__meta' },
      el('dl', { className: 'specs' }, p.specs.map(([k, v]) => [el('dt', { textContent: k }), el('dd', { textContent: v })])),
      p.course ? el('p', { className: 'paper__course', textContent: p.course }) : [],
      (p.tags || []).length ? el('ul', { className: 'paper__tags', ariaLabel: 'Tags' }, p.tags.map(t => el('li', { textContent: t }))) : [],
      el('div', { className: 'paper__downloads' }, downloads)),
    el('article', { className: 'paper__text' },
      p.abstract ? [el('h3', { className: 'paper__label', textContent: 'Abstract' }), el('p', { className: 'paper__abstract', textContent: p.abstract })] : [],
      el('h3', { className: 'paper__label', textContent: p.summaryLabel || 'Abstract' }),
      el('p', { className: 'paper__abstract', textContent: p.summary }),
      (p.sections || []).map(([h, t, kind]) => [
        el('h3', { className: kind === 'part' ? 'paper__part' : 'paper__label', textContent: h }),
        [].concat(t).map(par => el('p', { className: kind === 'refs' ? 'paper__ref' : '', textContent: par }))])),
    figures);
}
function setOpen(id, open) {
  const head = $(`head-${id}`), body = $(`body-${id}`);
  head.setAttribute('aria-expanded', String(open));
  head.parentElement.classList.toggle('is-open', open);
  // Videos play only while their project is open.
  for (const v of body.querySelectorAll('video')) open && !reduceMotion ? v.play().catch(() => {}) : v.pause();
  clearTimeout(body._t);
  const reset = () => { body.style.opacity = ''; body.style.transform = ''; body.style.transition = ''; };
  if (open || reduceMotion) { reset(); body.hidden = !open; return; }
  body.style.transition = 'opacity 170ms ease-out, transform 170ms ease-out';
  body.style.opacity = '0';
  body.style.transform = 'translateY(-10px)';
  body._t = setTimeout(() => {
    const topbar = document.querySelector('.topbar').offsetHeight;
    const wasInside = head.getBoundingClientRect().top < topbar;
    body.hidden = true;
    reset();
    if (wasInside) scrollTo({ top: head.parentElement.getBoundingClientRect().top + scrollY - topbar, behavior: 'auto' });
  }, 170);
}
function openProject(id) {
  chain.record(id);
  showTab('projects');
  showSub(RESEARCH.some(r => r.id === id) ? 'research' : 'projects');
  setOpen(id, true);
  $(id).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

// ---------- hover preview: a project's lead image follows the cursor over its closed row ----------
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const peek = el('div', { className: 'peek', ariaHidden: 'true' });
  document.body.append(peek);
  let current = null;
  const show = p => {
    if (current === p.id) return;
    current = p.id;
    // A project's `cover` (if set) is its hover image; otherwise its first image.
    const m = p.cover ? { src: p.cover } : (p.media || []).find(x => x.type === 'image' && x.src) || (p.media || []).find(x => x.type === 'image');
    peek.replaceChildren(m?.src ? el('img', { src: m.src, alt: '' }) : el('div', { className: 'ph' }, el('span', { textContent: p.title.toUpperCase() })));
  };
  const onMove = e => {
    const head = e.target.closest('.proj__head');
    const proj = head && ALL_WORK.find(p => p.id === head.parentElement.id);
    if (!proj || proj.kind === 'paper' || head.getAttribute('aria-expanded') === 'true') { peek.classList.remove('is-on'); return; }
    show(proj);
    // Sit to the right of the cursor, flipping left near the edge of the window.
    const w = peek.offsetWidth, h = peek.offsetHeight;
    const x = e.clientX + 24 + w > innerWidth ? e.clientX - 24 - w : e.clientX + 24;
    peek.style.transform = `translate(${x}px, ${Math.min(e.clientY - h / 2, innerHeight - h - 8)}px)`;
    peek.classList.add('is-on');
  };
  const hide = () => peek.classList.remove('is-on');
  for (const id of ['project-list', 'research-list']) {
    $(id).addEventListener('pointermove', onMove);
    $(id).addEventListener('pointerleave', hide);
    $(id).addEventListener('click', hide);
  }
  addEventListener('scroll', hide, { passive: true });
}

// ---------- viewer: one project's media, full screen, in order ----------
// Each item is a full-height slide with its caption; scroll, swipe or use the arrow keys to move
// through them. Esc or the close button returns to the grid.
let viewerFrom = null;
function openViewer(p, index) {
  viewerFrom = document.activeElement;
  const v = $('viewer'), track = $('viewer-track');
  $('viewer-title').textContent = p.title;
  viewerWork = p;
  track.replaceChildren(...p.media.map((m, i) => {
    const media = mediaEl(m, { inViewer: true });
    media.classList.add('slide__media');
    media.style.aspectRatio = m.aspect;
    return el('figure', { className: 'slide', dataset: { index: i } },
      el('div', { className: 'slide__frame' }, media),
      el('figcaption', { className: 'slide__cap' },
        el('span', { className: 'slide__num' }, `${String(i + 1).padStart(2, '0')} / ${String(p.media.length).padStart(2, '0')} · `, caps(m.group)),
        el('span', { textContent: m.caption })));
  }));
  v.hidden = false;
  document.body.classList.add('is-viewing');
  const target = track.children[index];
  track.scrollTo({ top: target.offsetTop, behavior: 'auto' });
  setCounter(index, p.media.length);
  observeSlides(p.media.length);
  $('viewer-close').focus();
}
function closeViewer() {
  const v = $('viewer');
  if (v.hidden) return;
  for (const vid of v.querySelectorAll('video')) vid.pause();
  v.hidden = true;
  document.body.classList.remove('is-viewing');
  $('viewer-track').replaceChildren();
  viewerFrom?.focus();
}
// The download button always points at the image or video currently on screen, saved under a
// readable name (project-title-03.jpg).
let viewerWork = null;
const slug = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const setCounter = (i, n) => {
  $('viewer-count').textContent = `${String(i + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
  const m = viewerWork?.media[i], dl = $('viewer-download');
  dl.hidden = !m?.src;
  if (!m?.src) return;
  dl.href = m.src;
  dl.download = `${slug(viewerWork.title)}-${String(i + 1).padStart(2, '0')}.${m.src.split('.').pop()}`;
  const word = m.type === 'video' ? 'Download video' : 'Download image';
  dl.setAttribute('aria-label', word);
  dl.replaceChildren(el('span', { className: 'viewer__dlword', textContent: `${word} ↓` }), el('span', { className: 'viewer__dlshort', textContent: 'Save' }));   // phones show 'Save'
};
let slideObserver = null;
function observeSlides(n) {
  slideObserver?.disconnect();
  slideObserver = new IntersectionObserver(entries => {
    for (const e of entries) {
      const vid = e.target.querySelector('video');
      if (e.isIntersecting && e.intersectionRatio > 0.6) {
        setCounter(Number(e.target.dataset.index), n);
        if (vid && !reduceMotion) vid.play().catch(() => {});
      } else if (vid) vid.pause();
    }
  }, { root: $('viewer-track'), threshold: [0, 0.6, 1] });
  for (const s of $('viewer-track').children) slideObserver.observe(s);
}
function step(dir) {
  const track = $('viewer-track'), h = track.clientHeight;
  const i = Math.round(track.scrollTop / h);
  const next = Math.max(0, Math.min(track.children.length - 1, i + dir));
  track.scrollTo({ top: track.children[next].offsetTop, behavior: reduceMotion ? 'auto' : 'smooth' });
}
$('viewer-close').addEventListener('click', closeViewer);
$('viewer-prev').addEventListener('click', () => step(-1));
$('viewer-next').addEventListener('click', () => step(1));
document.addEventListener('keydown', e => {
  if ($('viewer').hidden) return;
  if (e.key === 'Escape') closeViewer();
  if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); step(1); }
  if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); step(-1); }
});

// ---------- about: text, plus a sidebar of education, experience and training ----------
function entry(e) {
  return el('li', { className: 'cv__item' },
    el('div', { className: 'cv__top' }, el('span', { className: 'cv__title', textContent: e.title }), el('span', { className: 'cv__date', textContent: e.date })),
    el('p', { className: 'cv__org', textContent: [e.org, e.place].filter(Boolean).join(' · ') }),
    e.notes?.length ? el('ul', { className: 'cv__notes' }, e.notes.map(n => el('li', { textContent: n }))) : null);
}
function renderAbout() {
  const section = (label, items) => el('section', { className: 'cv__section' },
    el('h3', { className: 'cv__label', textContent: label }), el('ol', { className: 'cv__list' }, items.map(entry)));
  $('panel-about').replaceChildren(el('div', { className: 'about' },
    el('div', { className: 'about__main' },
      el('p', { className: 'about__lead', id: 'about-lead', ariaLabel: ABOUT.lead },
        el('span', { className: 'type', ariaHidden: 'true' }, el('span', { className: 'caret', ariaHidden: 'true' }))),
      el('div', { className: 'about__body' }, ABOUT.paragraphs.map(t => el('p', { textContent: t })))),
    el('aside', { className: 'cv', ariaLabel: 'Education and experience' },
      section('Education', ABOUT.education),
      section('Experience', ABOUT.experience))));
}

// The lead line types itself out every time About is shown (so on every reload too): a steady pace,
// each letter appearing at once. All letters are laid out from the start (hidden), so nothing reflows while it
// types; only the caret moves. The caret is solid while typing and blinks once the line is done.
let typeTimer = 0;
function typeLead() {
  clearTimeout(typeTimer);
  const lead = $('about-lead'), out = lead.querySelector('.type'), caret = lead.querySelector('.caret');
  // An ellipsis types as three separate dots, each after a long pause.
  const chars = [...ABOUT.lead].flatMap(c => (c === '…' ? ['.', '.', '.'] : [c])).map(c => el('span', { className: 'ch', textContent: c }));
  out.replaceChildren(...chars);
  if (reduceMotion) { chars.forEach(c => c.classList.add('is-in')); out.append(caret); caret.classList.remove('is-typing'); return; }
  out.prepend(caret);
  caret.classList.add('is-typing');
  let i = 0;
  const step = () => {
    chars[i].classList.add('is-in');
    chars[i].after(caret);
    i++;
    const dot = chars[i - 1].textContent === '.' || chars[i]?.textContent === '.';
    if (i < chars.length) typeTimer = setTimeout(step, dot ? 520 : 170);
    else caret.classList.remove('is-typing');
  };
  typeTimer = setTimeout(step, 600);
}

// ---------- about header: two reels ----------
// Two panels side by side, each hard-cutting through its own stack of colour-graded stills.
// Each cut is a plain swap: no zoom, no blur.
// The two sides alternate on a steady beat.
const carousel = (() => {
  const reels = ABOUT.reels.map((items, r) => {
    const root = $(`reel-${r}`);
    const frames = items.map((g, k) => el('figure', { className: 'reel__frame', dataset: g.pair ? { pair: g.pair } : undefined },
      el('img', { src: g.src, alt: g.alt || '', loading: k < 2 ? 'eager' : 'lazy', decoding: 'async',
        style: g.fit === 'contain' ? 'object-fit:contain;background:#000' : '' }),
      el('figcaption', { textContent: g.caption })));
    root.replaceChildren(...frames);
    return { root, frames, i: 0 };
  });
  const count = $('carousel-count');
  const total = Math.max(...reels.map(r => r.frames.length));
  const show = (reel, i) => {
    reel.frames[reel.i].classList.remove('is-on');
    reel.i = (i + reel.frames.length) % reel.frames.length;
    const f = reel.frames[reel.i];
    f.classList.add('is-on');
    reel.frames.forEach((x, n) => x.setAttribute('aria-hidden', String(n !== reel.i)));
    // Both halves of one image on screen → one caption.
    const [a, b] = reels.map(r => r.frames[r.i]?.dataset.pair);
    $('carousel').classList.toggle('is-pair', !!a && a === b);
    if (reel === reels[0]) count.textContent = `${String(reel.i + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
  };
  // One shared tempo: a tick every 900 ms, alternating sides, so each image holds 1.8 s and the
  // left and right cut on the beat and the off-beat (left, right, left, right…). The opening
  // x-ray pair holds a little longer before the first cut.
  const TICK = 900, OPEN = 2400;
  let timer = 0, side = 0;
  const tick = () => { show(reels[side], reels[side].i + 1); side ^= 1; timer = setTimeout(tick, TICK); };
  const stop = () => { clearTimeout(timer); timer = 0; };
  const start = () => { stop(); reels.forEach(r => show(r, r.i)); side = 0; if (!reduceMotion) timer = setTimeout(tick, OPEN); };
  const jump = d => { const running = timer; stop(); reels.forEach(r => show(r, r.i + d)); side = 0; if (running) timer = setTimeout(tick, TICK * 2); };
  $('carousel-prev').addEventListener('click', () => jump(-1));
  $('carousel-next').addEventListener('click', () => jump(1));
  reels.forEach(r => show(r, 0));
  return { start, stop };
})();

// ---------- skills: a level matrix ----------
// Each skill is a row of three cells (introduced, proficient, expert) that light up to its level.
// The three counters at the top filter by minimum level.
let minLevel = 1;
function renderSkills() {
  const all = SKILLS.flatMap(g => g.items);
  const count = l => all.filter(([, lv]) => lv >= l).length;
  $('skill-levels').replaceChildren(...LEVELS.map((name, k) => el('button', { type: 'button', className: 'lvl', dataset: { level: k + 1 },
    ariaPressed: String(k + 1 === minLevel), onclick: () => { minLevel = k + 1; applyFilter(); } },
    el('span', { className: 'lvl__num', textContent: String(count(k + 1)).padStart(2, '0') }),
    el('span', { className: 'lvl__name', textContent: k < 2 ? `${name} +` : name }),
    el('span', { className: 'lvl__bar' }, [1, 2, 3].map(c => el('i', { className: c <= k + 1 ? 'is-on' : '' }))))));
  let n = 0;
  $('skills-grid').replaceChildren(...SKILLS.map((g, gi) => el('section', { className: 'sk-group' },
    el('header', { className: 'sk-group__head' },
      el('span', { className: 'sk-group__idx', textContent: String(gi + 1).padStart(2, '0') }),
      el('h3', { textContent: g.group }),
      el('span', { className: 'sk-group__count', textContent: `${g.items.length}` })),
    el('ul', { className: 'sk-list' }, [...g.items].sort((a, b) => b[1] - a[1]).map(([name, level]) =>   // expert, proficient, introduced
      el('li', { className: 'sk', dataset: { level }, style: `--i:${n++}` },
      el('span', { className: 'sk__name', textContent: name }),
      el('span', { className: 'sk__cells', role: 'meter', ariaValueMin: 1, ariaValueMax: 3, ariaValueNow: level, ariaValueText: LEVELS[level - 1], ariaLabel: name },
        [1, 2, 3].map(c => el('i', { className: c <= level ? 'is-on' : '', title: LEVELS[c - 1] }))),
      el('span', { className: 'sk__level', textContent: LEVELS[level - 1] })))))));
  applyFilter();
}
function applyFilter() {
  for (const b of document.querySelectorAll('.lvl')) b.setAttribute('aria-pressed', String(Number(b.dataset.level) === minLevel));
  for (const r of document.querySelectorAll('.sk')) r.hidden = Number(r.dataset.level) < minLevel;
  for (const g of document.querySelectorAll('.sk-group')) g.hidden = ![...g.querySelectorAll('.sk')].some(r => !r.hidden);
}
// Cells light up in a quick cascade each time the tab opens.
function animateSkills() {
  const grid = $('skills-grid');
  grid.classList.remove('is-in');
  void grid.offsetWidth;
  grid.classList.add('is-in');
}

// ---------- concept matrix ----------
const nodes = [
  ...TOPICS.map(t => ({ ...t, kind: 'topic' })),
  ...PROJECTS.map((p, i) => ({ id: p.id, label: `${String(i + 1).padStart(2, '0')} ${p.title}`, kind: 'project' })),
  // Research entries sit in the matrix as work nodes too, numbered R01, R02…
  ...RESEARCH.map((p, i) => ({ id: p.id, label: `R${String(i + 1).padStart(2, '0')} ${p.title}`, kind: 'project' }))
];
const links = [
  ...EDGES.map(([source, target]) => ({ source, target, kind: 'topic' })),
  ...ALL_WORK.flatMap(p => p.topics.map(t => ({ source: p.id, target: t, kind: 'project' })))
];

// The chain: every selection, opened project and topic chip is a step (see markov.js).
const chain = createChain({ ids: nodes.map(n => n.id), links, endpoint: CHAIN.endpoint });
const nodeLabel = id => { const n = nodes.find(m => m.id === id); return n?.kind === 'project' ? ALL_WORK.find(p => p.id === id).title : n?.label; };
// One line of chain stats for the card: the node's pull and where visitors tend to go next.
const chainLine = id => {
  const w = chain.weight(id), next = chain.likely(id, 2).map(([j]) => nodeLabel(j)).join(', ');
  return el('p', { className: 'card__chain' },
    el('span', { textContent: `Pull ${w.toFixed(1)}× average` }), el('span', { textContent: `Next: ${next}` }));
};

function showCard(node) {
  const card = $('node-card');
  card.hidden = !node;
  if (!node) return;
  chain.record(node.id);
  const close = el('button', { type: 'button', className: 'card__close', ariaLabel: 'Clear selection', textContent: '×', onclick: () => graph.select(null) });
  if (node.kind === 'project') {
    const p = ALL_WORK.find(q => q.id === node.id), paper = p.kind === 'paper';
    card.replaceChildren(close,
      el('p', { className: 'card__kicker', textContent: `${paper ? 'Research' : 'Project'} · ${p.discipline}` }),
      el('h2', { className: 'card__title', textContent: p.title }),
      el('p', { className: 'card__text', textContent: p.summary }),
      chainLine(p.id),
      el('button', { type: 'button', className: 'card__go', textContent: paper ? 'Open research ↓' : 'Open project ↓', onclick: () => openProject(p.id) }));
    return;
  }
  const covering = ALL_WORK.filter(p => p.topics.includes(node.id));
  card.replaceChildren(close,
    el('p', { className: 'card__kicker', textContent: GROUPS[node.group]?.label || 'Topic' }),
    el('h2', { className: 'card__title', textContent: node.label }),
    el('p', { className: 'card__text', textContent: covering.length ? `${covering.length} ${covering.length > 1 ? 'entries cover' : 'entry covers'} this:` : 'Nothing here yet.' }),
    el('ul', { className: 'card__list' }, covering.map(p => el('li', {}, el('button', { type: 'button', onclick: () => openProject(p.id) },
      el('span', { textContent: p.title }), el('span', { className: 'card__meta', textContent: `${p.discipline} · ${p.year}` }))))),
    chainLine(node.id));
}
const graph = createGraph($('graph'), {
  nodes, links,
  // Nodes are white; a grabbed or selected node is blue.
  colors: { bg: css('--bg'), node: '#ffffff', active: css('--accent'), label: css('--fg-2'), link: '#8a8a8a', linkLit: css('--accent'), font: '"Areal Mono", ui-monospace, monospace' },
  onSelect: showCard
});
graph.setChain(chain);
$('map-fit').addEventListener('click', () => graph.fit());
// Local time, top right of the matrix: hh:mm:ss, ticking on the second.
const clock = $('map-clock'), pad = n => String(n).padStart(2, '0');
(function tick() {
  const d = new Date();
  clock.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  clock.dateTime = d.toISOString();
  setTimeout(tick, 1000 - d.getMilliseconds());
})();
$('map-zoom-in').addEventListener('click', () => graph.zoomBy(1.25));
$('map-zoom-out').addEventListener('click', () => graph.zoomBy(0.8));
$('legend').replaceChildren(el('span', {}, el('i', { className: 'is-topic' }), 'Topic'), el('span', {}, el('i', { className: 'is-project' }), 'Project / research'),
  el('span', {}, el('i', { className: 'is-active' }), 'Selected'));

// ---------- cursor: a plain circle that sits exactly on the pointer ----------
// No growing, labels or lag. Mouse and trackpad only; touch keeps the native behaviour.
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const dot = el('div', { className: 'cursor', ariaHidden: 'true' });
  document.body.append(dot);
  document.documentElement.classList.add('has-cursor');
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    dot.classList.add('is-on');
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => dot.classList.remove('is-on'));
}

// ---------- contact form ----------
// The footer email link opens a small form; Send hands the subject and message to the visitor's
// mail app, addressed and filled in, ready to send.
{
  const mail = $('mail'), link = document.querySelector('.foot__contact a');
  const address = link.getAttribute('href').replace(/^mailto:/, '');
  let from = null;
  const open = e => { e.preventDefault(); from = document.activeElement; mail.hidden = false; document.body.classList.add('is-viewing'); $('mail-subject').focus(); };
  const close = () => { mail.hidden = true; document.body.classList.remove('is-viewing'); from?.focus(); };
  link.addEventListener('click', open);
  $('mail-close').addEventListener('click', close);
  $('mail-cancel').addEventListener('click', close);
  mail.addEventListener('click', e => { if (e.target === mail) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !mail.hidden) close(); });
  $('mail-form').addEventListener('submit', e => {
    e.preventDefault();
    const q = `subject=${encodeURIComponent($('mail-subject').value)}&body=${encodeURIComponent($('mail-body').value)}`;
    location.href = `mailto:${address}?${q}`;
    $('mail-form').reset();
    close();
  });
}

// ---------- start ----------
document.title = PERSON.name;
$('resume-link').href = PERSON.resume;
renderProjects();
renderAbout();
renderSkills();
const start = location.hash.slice(1);
showTab(TABS.includes(start) ? start : 'projects');

// "LiDAR" keeps its lowercase i everywhere, even in labels set in capitals: each occurrence in the
// page's text is wrapped in a span that opts out of text-transform, now and whenever content is added.
const LIDAR = /LiDAR/;
function keepLidar(root) {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode: n => LIDAR.test(n.nodeValue) && !n.parentElement?.closest('.keepcase, script, style, textarea, input, title')
      ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  const found = [];
  while (walk.nextNode()) found.push(walk.currentNode);
  for (const n of found) {
    const parts = n.nodeValue.split(/(LiDAR)/);
    n.replaceWith(...parts.map(t => t === 'LiDAR' ? Object.assign(document.createElement('span'), { className: 'keepcase', textContent: t }) : t));
  }
}
keepLidar(document.body);
new MutationObserver(list => { for (const r of list) for (const n of r.addedNodes) {
  if (n.nodeType === 1) keepLidar(n); else if (n.nodeType === 3 && n.parentNode) keepLidar(n.parentNode);
} }).observe(document.body, { childList: true, subtree: true });
