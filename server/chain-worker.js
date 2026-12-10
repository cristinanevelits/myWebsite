// Shared counts for the concept matrix's Markov chain, as a Cloudflare Worker with one KV namespace.
//
//   GET  /  → { v: { id: visits }, t: { "a>b": transitions } }
//   POST /  { from: id | null, to: id } → counts one step
//
// Only node ids are stored: no IPs, cookies or anything personal. Ids are checked against a fixed
// pattern and the totals are capped in size, so the store can't be filled with junk.
// See wrangler.toml for setup; the site reads the URL from CHAIN.endpoint in js/data.js.

const ID = /^[a-z0-9-]{1,40}$/;
const KEY = 'counts', MAX_KEYS = 3000;

export default {
  async fetch(request, env) {
    const cors = {
      'access-control-allow-origin': env.ORIGIN || '*',
      'access-control-allow-methods': 'GET, POST, OPTIONS',
      'access-control-allow-headers': 'content-type'
    };
    if (request.method === 'OPTIONS') return new Response(null, { headers: cors });

    const counts = (await env.CHAIN.get(KEY, 'json')) || { v: {}, t: {} };

    if (request.method === 'GET') {
      return new Response(JSON.stringify(counts), {
        headers: { ...cors, 'content-type': 'application/json', 'cache-control': 'public, max-age=30' }
      });
    }

    if (request.method === 'POST') {
      let body;
      try { body = await request.json(); } catch { return new Response('bad json', { status: 400, headers: cors }); }
      const { from, to } = body || {};
      if (!ID.test(to || '') || (from != null && !ID.test(from))) return new Response('bad id', { status: 400, headers: cors });
      const size = Object.keys(counts.v).length + Object.keys(counts.t).length;
      if (size < MAX_KEYS || counts.v[to] != null) counts.v[to] = (counts.v[to] || 0) + 1;
      if (from && from !== to) {
        const k = `${from}>${to}`;
        if (size < MAX_KEYS || counts.t[k] != null) counts.t[k] = (counts.t[k] || 0) + 1;
      }
      // KV is eventually consistent; at portfolio traffic an occasional lost increment is acceptable.
      await env.CHAIN.put(KEY, JSON.stringify(counts));
      return new Response(null, { status: 204, headers: cors });
    }

    return new Response('method not allowed', { status: 405, headers: cors });
  }
};
