// Concept matrix in 3D, in the spirit of Obsidian's graph view. A force layout in three dimensions,
// drawn with perspective on a canvas. It turns slowly all the time; drag the background to orbit,
// shift-drag (or two fingers) to pan, scroll or pinch to zoom, drag a node to move it, click to
// select. Nodes are white; a grabbed or selected node turns blue.
//
// With a Markov chain attached (setChain, see markov.js), a roaming blue node, the walker, travels
// the chain step by step. Nodes never change size: weight shows through the walker alone. It picks
// each next node by the chain's probabilities, lingers longer at nodes with more pull, and gently
// draws nearby nodes toward itself while it is there.

export function createGraph(canvas, { nodes, links, colors, onSelect }) {
  const ctx = canvas.getContext('2d');
  // Motion runs the same on every device (iOS Reduce Motion included), as the site's design relies on it.
  const reduceMotion = false;
  const byId = new Map(nodes.map(n => [n.id, n]));
  const adj = new Map(nodes.map(n => [n.id, new Set()]));
  for (const l of links) { adj.get(l.source).add(l.target); adj.get(l.target).add(l.source); }
  for (const n of nodes) n.degree = adj.get(n.id).size;

  // Seed on a Fibonacci sphere so the layout is the same on every load.
  nodes.forEach((n, i) => {
    const t = Math.acos(1 - 2 * (i + 0.5) / nodes.length), p = Math.PI * (1 + Math.sqrt(5)) * i, r = 90;
    n.x = r * Math.sin(t) * Math.cos(p); n.y = r * Math.sin(t) * Math.sin(p); n.z = r * Math.cos(t);
    n.vx = n.vy = n.vz = 0;
  });

  const START_ZOOM = 1.15;   // opens close in; Fit and double-click return here
  const view = { yaw: 0.4, pitch: -0.25, zoom: START_ZOOM, px: 0, py: 0 };
  // The drift runs on a fixed clock (ms since 2026-01-01), so it is the same moment whenever you look.
  const EPOCH = Date.UTC(2026, 0, 1);
  let W = 0, H = 0, dpr = 1, alpha = 1, hover = null, selected = null, drag = null, raf = 0, clock = Date.now() - EPOCH;
  // Spin with momentum. BASE is the idle turn (one revolution per ~3 min); a fling or a dragged node
  // sets the direction, and the speed eases back to BASE in that direction.
  const BASE = Math.PI * 2 / 180000;
  const spin = { yaw: reduceMotion ? 0 : BASE, pitch: 0, dir: 1 };
  nodes.forEach((n, i) => { n.ph = [i * 2.39, i * 1.13 + 1, i * 0.71 + 2]; });
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const radius = n => (n.kind === 'project' ? 3.2 : 3 + Math.sqrt(n.degree) * 1.5);
  // walker: { from, to, t (0→1 travel), dur, dwell (ms left at `to` after arriving), x, y, z (world) }
  let chain = null, walker = null;
  function startLeg(from) {
    const to = chain.next(from);
    walker = { ...walker, from, to, t: 0, dur: to === from ? 1 : 2600 + 900 * Math.random(), dwell: 0, arrived: false };
  }
  // Move the walker on by dt ms: travel, arrive, linger (longer at nodes with more pull), set off again.
  function advanceWalker(dt) {
    let guard = 0;
    while (dt > 0 && guard++ < 500) {
      if (!walker.arrived) {
        const need = (1 - walker.t) * walker.dur;
        if (dt < need) { walker.t += dt / walker.dur; return; }
        dt -= need; walker.t = 1; walker.arrived = true;
        walker.dwell = 1200 + 2600 * clamp(chain.weight(walker.to), 0.2, 3);
      } else {
        if (dt < walker.dwell) { walker.dwell -= dt; return; }
        dt -= walker.dwell; startLeg(walker.to);
      }
    }
  }

  // ---------- persistence: the matrix keeps "running" between visits ----------
  // Its state is saved as it runs; on load it resumes from there, fast-forwarded by the time away.
  const SAVE = 'matrix-state-v1';
  const ids = nodes.map(n => n.id).join(',');
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(SAVE)); } catch { /* none */ }
  if (saved?.ids !== ids) saved = null;
  const away = saved ? clamp(Date.now() - saved.at, 0, 30 * 60 * 1000) : 0;   // fast-forward at most 30 min

  // ---------- simulation (3D) ----------
  function tick() {
    const repel = 6000, spring = 0.04, rest = 70, center = 0.006;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        let dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, d2 = dx * dx + dy * dy + dz * dz;
        if (d2 < 1) { dx = 0.5; dy = 0.3; dz = 0.2; d2 = 1; }
        const d = Math.sqrt(d2), f = Math.min(repel / d2, 40);
        a.vx -= f * dx / d; a.vy -= f * dy / d; a.vz -= f * dz / d;
        b.vx += f * dx / d; b.vy += f * dy / d; b.vz += f * dz / d;
      }
    }
    for (const l of links) {
      const a = byId.get(l.source), b = byId.get(l.target);
      const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, d = Math.hypot(dx, dy, dz) || 1;
      const f = spring * (d - (l.kind === 'project' ? rest * 0.8 : rest));
      a.vx += f * dx / d; a.vy += f * dy / d; a.vz += f * dz / d;
      b.vx -= f * dx / d; b.vy -= f * dy / d; b.vz -= f * dz / d;
    }
    // Drift: each node wanders on its own slow, smooth path, so the matrix is never still.
    const wander = reduceMotion ? 0 : 0.4, t = clock * 0.00015;
    for (const n of nodes) {
      n.vx -= n.x * center; n.vy -= n.y * center; n.vz -= n.z * center;
      // The walker's weight: nodes near it are drawn gently toward it, falling off with distance.
      if (walker?.x != null) {
        const dx = walker.x - n.x, dy = walker.y - n.y, dz = walker.z - n.z, d = Math.hypot(dx, dy, dz) || 1;
        const g = 1.6 * Math.exp(-d / 55);
        n.vx += g * dx / d; n.vy += g * dy / d; n.vz += g * dz / d;
      }
      n.vx += wander * Math.sin(t + n.ph[0]); n.vy += wander * 0.6 * Math.sin(t * 1.3 + n.ph[1]); n.vz += wander * Math.sin(t * 0.8 + n.ph[2]);
      if (drag?.node === n) { n.vx = n.vy = n.vz = 0; continue; }
      n.vx *= 0.55; n.vy *= 0.55; n.vz *= 0.55;
      n.x += n.vx * alpha; n.y += n.vy * alpha; n.z += n.vz * alpha;
    }
    alpha = Math.max(reduceMotion ? 0.02 : 0.12, alpha * 0.993);
  }
  if (saved) {
    nodes.forEach((n, i) => { [n.x, n.y, n.z] = saved.pos[i]; });
    alpha = 0.12;
    for (let i = 0; i < 60; i++) tick();   // let the drift catch up to the present moment
  } else for (let i = 0; i < 500; i++) tick();

  // ---------- camera: yaw about the vertical axis, then pitch, then perspective ----------
  // The header is a wide band: the cluster is drawn stretched in the horizontal plane (x and z, so
  // it still fits as it turns about the vertical axis), a flattened disc. The simulation itself
  // stays round; only drawing and dragging apply the stretch.
  let extent = 1, spread = 1;
  const measure = () => { extent = Math.max(60, ...nodes.map(n => Math.hypot(n.x, n.y, n.z))); };
  function shape() { spread = Math.max(1, Math.min(2.2, (W / Math.max(H, 1)) * 0.62)); measure(); }
  function toCam(x, y, z) {
    const cy = Math.cos(view.yaw), sy = Math.sin(view.yaw), cp = Math.cos(view.pitch), sp = Math.sin(view.pitch);
    const x1 = x * cy - z * sy, z1 = x * sy + z * cy;
    return [x1, y * cp - z1 * sp, y * sp + z1 * cp];
  }
  function project(n) {
    const [x, y, z] = toCam(n.x * spread, n.y, n.z * spread), camD = extent * 2.8;
    const s = (Math.min(H * 0.4, W * 0.4) / extent) * view.zoom * camD / (camD + z);
    return { sx: W / 2 + view.px + x * s, sy: H / 2 + view.py + y * s, s, z };
  }
  // A screen offset → a world vector in the plane facing the camera (to drag a node).
  function screenToWorld(dx, dy, s) {
    const cx = dx / s, cyv = dy / s;
    const cy = Math.cos(view.yaw), sy = Math.sin(view.yaw), cp = Math.cos(view.pitch), sp = Math.sin(view.pitch);
    const y = cyv * cp, z1 = -cyv * sp;
    return [cx * cy + z1 * sy, y, -cx * sy + z1 * cy];
  }

  // ---------- drawing ----------
  function draw() {
    // Safety net: if the view ever holds a bad number, put it back rather than drawing nothing.
    for (const k of ['yaw', 'pitch', 'zoom', 'px', 'py']) if (!Number.isFinite(view[k])) view[k] = k === 'zoom' ? START_ZOOM : k === 'pitch' ? -0.25 : 0;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const P = new Map(nodes.map(n => [n.id, project(n)]));
    const zs = [...P.values()].map(p => p.z), zMin = Math.min(...zs), zMax = Math.max(...zs);
    const depth = z => (zMax - zMin < 1e-6 ? 1 : 1 - (z - zMin) / (zMax - zMin));   // 1 near, 0 far
    const focus = hover || selected || drag?.node || null;
    const near = focus ? new Set([focus.id, ...adj.get(focus.id)]) : null;
    for (const l of links) {
      const a = P.get(l.source), b = P.get(l.target);
      const lit = focus && (l.source === focus.id || l.target === focus.id);
      ctx.strokeStyle = lit ? colors.linkLit : colors.link;
      ctx.globalAlpha = lit ? 0.9 : (focus ? 0.1 : 0.3) * (0.3 + 0.7 * depth((a.z + b.z) / 2)) + 0.04;
      ctx.lineWidth = lit ? 1.2 : 0.8;
      ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
    }
    const order = [...nodes].sort((a, b) => P.get(b.id).z - P.get(a.id).z);
    const fontPx = 10;
    ctx.font = `${fontPx}px ${colors.font}`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0.06em';
    ctx.textAlign = 'center';
    const circles = [];
    // Smaller screens get a softer glow: full at 1000px wide and up, easing to 60% at phone width.
    const glow = Math.min(1, Math.max(0.6, 0.6 + 0.4 * (W - 400) / 600));
    for (const n of order) {
      const p = P.get(n.id), d = depth(p.z), r = radius(n) * (0.55 + 0.6 * d) * Math.sqrt(view.zoom);
      const dim = near && !near.has(n.id);
      const blue = n === selected || n === drag?.node;
      ctx.globalAlpha = dim ? 0.2 : 1;   // pure white; depth reads through size, not grey
      ctx.fillStyle = blue ? colors.active : colors.node;
      // A wide, dispersed halo (a faint radial gradient several radii out), then a light tight glow
      // on the node itself. Nearer nodes glow a little more; dimmed ones not at all.
      if (!dim) {
        const R = (r * 7 + 10) * (0.75 + 0.25 * glow), rgb = blue ? '127, 149, 230' : '255, 255, 255', k = (0.1 + 0.12 * d) * glow;
        const g = ctx.createRadialGradient(p.sx, p.sy, r * 0.5, p.sx, p.sy, R);
        g.addColorStop(0, `rgba(${rgb}, ${k})`);
        g.addColorStop(0.35, `rgba(${rgb}, ${k * 0.35})`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.sx, p.sy, R, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = blue ? colors.active : colors.node;
      }
      ctx.shadowColor = blue ? colors.active : 'rgba(255, 255, 255, 0.6)';
      ctx.shadowBlur = dim ? 0 : 6 * glow * Math.sqrt(view.zoom);
      ctx.beginPath(); ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
      if (blue) { ctx.globalAlpha = 1; ctx.strokeStyle = colors.active; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p.sx, p.sy, r + 4, 0, Math.PI * 2); ctx.stroke(); }
      circles.push({ n, p, d, r, dim, blue });
    }
    // Labels in a second pass, each centred under its own circle. A label is skipped when its box
    // would cross another node's circle or a label already placed (nearest and focused ones first),
    // so words never sit on top of circles.
    const placed = [];
    const hits = (b, c) => {
      const qx = Math.max(b.x0, Math.min(c.p.sx, b.x1)), qy = Math.max(b.y0, Math.min(c.p.sy, b.y1));
      return Math.hypot(qx - c.p.sx, qy - c.p.sy) < c.r + 2;
    };
    const overlap = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
    const rank = c => (c.n === focus ? 3 : near?.has(c.n.id) ? 2 : 0) + c.d;
    for (const c of [...circles].sort((a, b) => rank(b) - rank(a))) {
      const { n, p, d, r, dim, blue } = c;
      const important = n === focus || (near && near.has(n.id)) || hover === n;
      if (!important && (n.kind === 'project' || d <= 0.3)) continue;
      const text = n.label.toUpperCase(), w = ctx.measureText(text).width, top = p.sy + r + 5;
      const box = { x0: p.sx - w / 2 - 3, x1: p.sx + w / 2 + 3, y0: top - 1, y1: top + fontPx + 2 };
      if (n !== focus && (placed.some(b => overlap(b, box)) || circles.some(o => o !== c && !o.dim && hits(box, o)))) continue;
      placed.push(box);
      ctx.textBaseline = 'top';
      ctx.globalAlpha = dim ? 0.12 : n === focus ? 1 : 0.2 + 0.65 * d;
      ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.strokeStyle = colors.bg;   // halo cuts lines behind the word
      ctx.strokeText(text, p.sx, top);
      ctx.fillStyle = blue ? colors.active : colors.label;
      ctx.fillText(text, p.sx, top);
    }
    ctx.textBaseline = 'alphabetic';
    // The walker: a blue point travelling from state to state along the chain, with a fading trail.
    if (walker?.x != null) {
      const a = P.get(walker.from), w = project(walker), r = 3.4 * Math.sqrt(view.zoom);
      if (!walker.arrived) {
        const trail = ctx.createLinearGradient(a.sx, a.sy, w.sx, w.sy);
        trail.addColorStop(0, 'rgba(127, 149, 230, 0)'); trail.addColorStop(1, 'rgba(127, 149, 230, 0.8)');
        ctx.globalAlpha = 1; ctx.strokeStyle = trail; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(w.sx, w.sy); ctx.stroke();
      }
      const halo = ctx.createRadialGradient(w.sx, w.sy, r * 0.5, w.sx, w.sy, r * 9);
      halo.addColorStop(0, 'rgba(127, 149, 230, 0.3)'); halo.addColorStop(1, 'rgba(127, 149, 230, 0)');
      ctx.globalAlpha = 1; ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(w.sx, w.sy, r * 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = colors.active; ctx.shadowColor = colors.active; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.arc(w.sx, w.sy, r, 0, Math.PI * 2); ctx.fill();
      ctx.shadowBlur = 0;
    }
    ctx.globalAlpha = 1;
    return P;
  }
  let lastP = new Map();
  let last = performance.now();
  function loop(now) {
    const dt = Math.min(50, now - last); last = now;
    if (!canvas.offsetWidth) { raf = requestAnimationFrame(loop); return; }   // header hidden on this tab
    clock += dt;
    if (walker) {
      advanceWalker(dt);
      const a = byId.get(walker.from), b = byId.get(walker.to), t = walker.t, e = t * t * (3 - 2 * t);
      walker.x = a.x + (b.x - a.x) * e; walker.y = a.y + (b.y - a.y) * e; walker.z = a.z + (b.z - a.z) * e;
    }
    if (alpha > 0.021 || drag?.node) tick();
    // Turn by the current spin unless the background is being dragged (then the hand turns it).
    if (!drag || drag.node) {
      view.yaw += spin.yaw * dt;
      view.pitch = Math.max(-1.4, Math.min(1.4, view.pitch + spin.pitch * dt));
      const k = 1 - Math.exp(-dt / 1400);   // ease back to the idle speed over ~1.5 s
      spin.yaw += ((reduceMotion ? 0 : BASE * spin.dir) - spin.yaw) * k;
      spin.pitch -= spin.pitch * k;
    }
    lastP = draw();
    raf = requestAnimationFrame(loop);
  }

  function resize() {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = rect.width; H = rect.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
  }
  new ResizeObserver(() => { resize(); shape(); lastP = draw(); }).observe(canvas);
  resize();
  shape();
  function fit() { view.zoom = START_ZOOM; view.px = 0; view.py = 0; view.pitch = -0.25; measure(); }

  // ---------- interaction ----------
  const local = e => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const pick = (sx, sy) => {
    let best = null, bz = Infinity;
    for (const n of nodes) {
      const p = lastP.get(n.id);
      if (p && Math.hypot(p.sx - sx, p.sy - sy) < radius(n) * 1.6 + 8 && p.z < bz) { best = n; bz = p.z; }
    }
    return best;
  };
  const pointers = new Map();
  canvas.addEventListener('pointerdown', e => {
    canvas.setPointerCapture(e.pointerId);
    const [sx, sy] = local(e);
    pointers.set(e.pointerId, [sx, sy]);
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      drag = { pinch: true, d: Math.hypot(a[0] - b[0], a[1] - b[1]), zoom: view.zoom, mx: (a[0] + b[0]) / 2, my: (a[1] + b[1]) / 2, px: view.px, py: view.py };
      return;
    }
    const n = pick(sx, sy);
    drag = { node: n, sx, sy, lx: sx, ly: sy, lt: performance.now(), vx: 0, vy: 0, pan: e.shiftKey || e.button === 1 || e.button === 2, moved: false };
    if (n) alpha = Math.max(alpha, 0.3);
  });
  canvas.addEventListener('pointermove', e => {
    const [sx, sy] = local(e);
    if (pointers.has(e.pointerId)) pointers.set(e.pointerId, [sx, sy]);
    if (drag?.pinch && pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      view.zoom = Math.max(0.4, Math.min(4, drag.zoom * Math.hypot(a[0] - b[0], a[1] - b[1]) / drag.d));
      view.px = drag.px + (a[0] + b[0]) / 2 - drag.mx; view.py = drag.py + (a[1] + b[1]) / 2 - drag.my;
      return;
    }
    if (drag) {
      const dx = sx - drag.lx, dy = sy - drag.ly, now = performance.now(), dtm = Math.max(8, now - drag.lt);
      drag.lx = sx; drag.ly = sy; drag.lt = now;
      // Smoothed pointer velocity (px/ms), used for the fling on release.
      drag.vx = drag.vx * 0.6 + (dx / dtm) * 0.4; drag.vy = drag.vy * 0.6 + (dy / dtm) * 0.4;
      if (Math.hypot(sx - drag.sx, sy - drag.sy) > 3) drag.moved = true;
      if (drag.node) {
        const p = lastP.get(drag.node.id), [wx, wy, wz] = screenToWorld(dx, dy, p ? p.s : 1);
        drag.node.x += wx / spread; drag.node.y += wy; drag.node.z += wz / spread;
        alpha = Math.max(alpha, 0.3);
        // A dragged node steers the cluster: it turns the way you pull.
        if (!reduceMotion && Math.abs(dx) > 0.5) { spin.dir = Math.sign(dx); spin.yaw += dx * 0.000006; }
      } else if (drag.pan) { view.px += dx; view.py += dy; }
      else { view.yaw += dx * 0.006; view.pitch = Math.max(-1.4, Math.min(1.4, view.pitch + dy * 0.005)); }
      canvas.style.cursor = 'grabbing';
      return;
    }
    hover = pick(sx, sy);
    canvas.style.cursor = hover ? 'pointer' : 'grab';
  });
  const end = e => {
    pointers.delete(e.pointerId);
    // One finger of a pinch lifted: carry on turning from the finger that is still down (a pinch has
    // no last position, so without this the next move would turn the view by NaN and blank it).
    if (drag?.pinch && pointers.size === 1) {
      const [[sx, sy]] = [...pointers.values()];
      drag = { node: null, sx, sy, lx: sx, ly: sy, lt: performance.now(), vx: 0, vy: 0, pan: false, moved: true };
      return;
    }
    // Fling: release a background drag (or a node) while moving and the spin keeps that speed and direction.
    if (drag && !drag.pinch && !drag.pan && drag.moved && !reduceMotion && performance.now() - drag.lt < 80) {
      const fy = drag.vx * (drag.node ? 0.0008 : 0.003), fp = drag.vy * (drag.node ? 0 : 0.0025);
      spin.yaw = Math.max(-0.003, Math.min(0.003, fy)); spin.pitch = Math.max(-0.0015, Math.min(0.0015, fp));
      if (Math.abs(drag.vx) > 0.05) spin.dir = Math.sign(drag.vx);
    }
    if (drag && !drag.pinch && !drag.moved) {
      const n = drag.node;
      selected = n && selected !== n ? n : null;
      onSelect(selected);
    }
    if (!pointers.size) drag = null;
    canvas.style.cursor = 'grab';
  };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
  canvas.addEventListener('pointerleave', () => { if (!drag) hover = null; });
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  // Zoom only on ctrl/⌘ + scroll or a trackpad pinch (browsers report pinch as wheel + ctrlKey);
  // a plain scroll passes through so the page keeps scrolling.
  const zoomTo = z => { if (Number.isFinite(z)) view.zoom = Math.max(0.4, Math.min(4, z)); };
  canvas.addEventListener('wheel', e => {
    if (!(e.ctrlKey || e.metaKey)) return;
    e.preventDefault();
    zoomTo(view.zoom * Math.exp(-e.deltaY * (e.ctrlKey && !e.metaKey ? 0.01 : 0.0015)));
  }, { passive: false });
  // Safari reports trackpad pinches as gesture events instead.
  let gestureZoom = 1;
  canvas.addEventListener('gesturestart', e => { e.preventDefault(); gestureZoom = view.zoom; });
  canvas.addEventListener('gesturechange', e => { e.preventDefault(); if (!drag?.pinch) zoomTo(gestureZoom * e.scale); });
  // Two fingers on the matrix belong to the matrix: stop iOS from taking them for a page scroll or zoom.
  canvas.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  canvas.addEventListener('dblclick', fit);

  if (saved) {
    // Keep the angle it was turned to; zoom and pan start fresh at the default view on every load.
    view.yaw = saved.view.yaw; view.pitch = saved.view.pitch;
    spin.dir = saved.dir || 1;
    spin.yaw = reduceMotion ? 0 : BASE * spin.dir;
    view.yaw += (reduceMotion ? 0 : BASE * spin.dir) * away;   // the turn it made while you were away
  }
  function save() {
    try {
      localStorage.setItem(SAVE, JSON.stringify({
        ids, at: Date.now(), dir: spin.dir,
        view: { yaw: view.yaw % (Math.PI * 2), pitch: view.pitch, zoom: view.zoom, px: view.px, py: view.py },
        pos: nodes.map(n => [n.x, n.y, n.z].map(v => Math.round(v * 100) / 100)),
        walker: walker && { from: walker.from, to: walker.to, t: walker.t, dur: walker.dur, dwell: walker.dwell, arrived: walker.arrived }
      }));
    } catch { /* storage unavailable: start fresh next time */ }
  }
  setInterval(save, 1000);
  addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });

  raf = requestAnimationFrame(loop);
  return {
    select(id) { selected = id ? byId.get(id) || null : null; onSelect(selected); },
    setChain(c) {
      chain = c;
      if (reduceMotion) return;
      const w = saved?.walker;
      if (w && byId.has(w.from) && byId.has(w.to)) {
        // Resume the walk and fast-forward it through the time away.
        walker = { ...w };
        advanceWalker(away);
      } else {
        // First visit: start at the node with the most pull.
        startLeg(nodes.reduce((best, n) => (c.weight(n.id) > c.weight(best.id) ? n : best), nodes[0]).id);
      }
    },
    fit,
    zoomBy(f) { zoomTo(view.zoom * f); },
    destroy() { cancelAnimationFrame(raf); }
  };
}
