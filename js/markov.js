// The concept matrix as a Markov chain.
//
// States are the matrix nodes (topics and projects). Every time a visitor selects a node, opens a
// project or clicks a topic chip, that is a step: the visit to the state is counted, and so is the
// transition from the state they were on before (within the same browsing session).
//
// From those counts the chain builds a transition matrix:
//   P(i → j) = (1 − ε) · (α·A[i][j] + T[i][j]) / Σ_j (α·A[i][j] + T[i][j])  +  ε · L[j]
// where A is the matrix's own links (a prior, so the chain is defined before anyone clicks),
// T the counted transitions, and L a landing distribution weighted by where visitors start.
// Its stationary distribution π (where a long walk spends its time) is each node's "pull":
// weight = π · N, so 1 is average, 2 is twice the average.
//
// Counts are kept in this browser (localStorage). Set `endpoint` (see server/chain-worker.js) to
// pool them across all visitors: steps are sent there and the shared totals are read back.
// Only node ids are ever recorded: no personal data, cookies or identifiers.

const KEY = 'matrix-chain-v1', PREV = 'matrix-chain-prev';
const ALPHA = 1, EPS = 0.08;

const read = (store, key, fallback) => { try { return JSON.parse(store.getItem(key)) ?? fallback; } catch { return fallback; } };
const write = (store, key, value) => { try { store.setItem(key, JSON.stringify(value)); } catch { /* private mode: keep in memory */ } };

export function createChain({ ids, links, endpoint = '' }) {
  const N = ids.length, index = new Map(ids.map((id, i) => [id, i]));
  const A = ids.map(() => new Map());
  for (const { source, target } of links) {
    const a = index.get(source), b = index.get(target);
    if (a == null || b == null) continue;
    A[a].set(b, ALPHA); A[b].set(a, ALPHA);
  }
  let counts = sanitize(read(localStorage, KEY, null));
  let P = [], weight = new Float64Array(N).fill(1), listeners = new Set();

  function sanitize(c) {
    const out = { v: {}, t: {} };
    if (!c || typeof c !== 'object') return out;
    for (const [id, n] of Object.entries(c.v || {})) if (index.has(id) && n > 0) out.v[id] = Math.floor(n);
    for (const [k, n] of Object.entries(c.t || {})) {
      const [a, b] = k.split('>');
      if (index.has(a) && index.has(b) && a !== b && n > 0) out.t[k] = Math.floor(n);
    }
    return out;
  }

  function compute() {
    const T = ids.map(() => new Map());
    for (const [k, n] of Object.entries(counts.t)) {
      const [a, b] = k.split('>').map(id => index.get(id));
      T[a].set(b, (T[a].get(b) || 0) + n);
    }
    // Landing distribution: uniform plus where visits concentrate.
    const L = ids.map(id => 1 + (counts.v[id] || 0));
    const Ls = L.reduce((s, x) => s + x, 0);
    for (let i = 0; i < N; i++) L[i] /= Ls;
    P = ids.map((_, i) => {
      const row = new Map(A[i]);
      for (const [j, n] of T[i]) row.set(j, (row.get(j) || 0) + n);
      const s = [...row.values()].reduce((x, y) => x + y, 0);
      const out = new Float64Array(N);
      for (let j = 0; j < N; j++) out[j] = EPS * L[j];
      if (s > 0) for (const [j, w] of row) out[j] += (1 - EPS) * w / s;
      else for (let j = 0; j < N; j++) out[j] += (1 - EPS) * L[j];
      return out;
    });
    // Stationary distribution by power iteration.
    let pi = new Float64Array(N).fill(1 / N);
    for (let it = 0; it < 80; it++) {
      const next = new Float64Array(N);
      for (let i = 0; i < N; i++) { const pr = pi[i], row = P[i]; for (let j = 0; j < N; j++) next[j] += pr * row[j]; }
      pi = next;
    }
    weight = pi.map(p => p * N);
    for (const f of listeners) f();
  }

  async function pull() {
    if (!endpoint) return;
    try {
      const r = await fetch(endpoint, { headers: { accept: 'application/json' } });
      if (r.ok) { counts = sanitize(await r.json()); compute(); }
    } catch { /* offline or not deployed: keep local counts */ }
  }

  compute();
  pull();

  return {
    // Count a step into `id` (from the previous state in this session, if any).
    record(id) {
      if (!index.has(id)) return;
      let prev = null;
      try { prev = sessionStorage.getItem(PREV); } catch { /* ignore */ }
      if (prev === id) return;
      counts.v[id] = (counts.v[id] || 0) + 1;
      if (prev && index.has(prev)) counts.t[`${prev}>${id}`] = (counts.t[`${prev}>${id}`] || 0) + 1;
      try { sessionStorage.setItem(PREV, id); } catch { /* ignore */ }
      write(localStorage, KEY, counts);
      if (endpoint) fetch(endpoint, { method: 'POST', headers: { 'content-type': 'application/json' }, keepalive: true,
        body: JSON.stringify({ from: prev && index.has(prev) ? prev : null, to: id }) }).catch(() => {});
      compute();
    },
    weight: id => weight[index.get(id)] ?? 1,
    prob: (a, b) => P[index.get(a)]?.[index.get(b)] ?? 0,
    // Sample the next state from `id` (used by the walker that travels the matrix).
    next(id) {
      const row = P[index.get(id)];
      if (!row) return ids[0];
      let r = Math.random();
      for (let j = 0; j < N; j++) { r -= row[j]; if (r <= 0) return ids[j]; }
      return ids[N - 1];
    },
    // The most likely next states from `id`, excluding itself.
    likely(id, k = 3) {
      const row = P[index.get(id)];
      if (!row) return [];
      return [...row].map((p, j) => [ids[j], p]).filter(([j]) => j !== id).sort((x, y) => y[1] - x[1]).slice(0, k);
    },
    steps: () => Object.values(counts.v).reduce((s, n) => s + n, 0),
    shared: !!endpoint,
    onChange(f) { listeners.add(f); return () => listeners.delete(f); }
  };
}
