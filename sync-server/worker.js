/* Scratch to Changes: progress sync backend.
   A Cloudflare Worker with one KV namespace bound as SYNC. No dependencies.

   The sync code is the only credential: 26 random base32 characters (130 bits),
   created in the browser. Anyone with the code can read and replace that progress,
   so treat it like a password. Only the progress JSON is stored (lessons done,
   checklists, practice notes, ear-training stats, practice log, lead sheet).
   Audio is never sent here.

   API (JSON):
     GET    /v1/sync/<code>   200 {rev, data, updated} | 404
     PUT    /v1/sync/<code>   body {base, data} -> 200 {rev, updated}
                              409 {rev, data, updated} when base is not the current rev
     DELETE /v1/sync/<code>   204
*/
const CODE_RE = /^[a-z2-7]{26}$/;
const MAX_BYTES = 512 * 1024;

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400'
};

function json(status, body) {
  return new Response(body === undefined ? null : JSON.stringify(body), {
    status: status,
    headers: Object.assign({ 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, CORS)
  });
}

export async function handle(request, kv) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  const url = new URL(request.url);
  const m = url.pathname.match(/^\/v1\/sync\/([^/]+)$/);
  if (!m) return json(404, { error: 'not found' });
  const code = m[1];
  if (!CODE_RE.test(code)) return json(400, { error: 'bad sync code' });
  const key = 'p:' + code;

  if (request.method === 'GET') {
    const cur = await kv.get(key);
    return cur ? json(200, JSON.parse(cur)) : json(404, { error: 'no data for this code' });
  }

  if (request.method === 'DELETE') {
    await kv.delete(key);
    return json(204);
  }

  if (request.method === 'PUT') {
    const text = await request.text();
    if (text.length > MAX_BYTES) return json(413, { error: 'too large' });
    let body;
    try { body = JSON.parse(text); } catch (e) { return json(400, { error: 'bad json' }); }
    if (!body || typeof body.data !== 'object' || body.data === null || Array.isArray(body.data)) return json(400, { error: 'data must be an object' });
    const base = Number(body.base) || 0;
    const curText = await kv.get(key);
    const cur = curText ? JSON.parse(curText) : null;
    const curRev = cur ? cur.rev : 0;
    // Optimistic concurrency: the client says which revision it last saw.
    // (KV is eventually consistent, so two devices writing in the same second can still race.
    // For one person's practice data that is acceptable; the client merges on conflict.)
    if (base !== curRev) return json(409, cur || { rev: 0, data: null, updated: null });
    const next = { rev: curRev + 1, data: body.data, updated: new Date().toISOString() };
    await kv.put(key, JSON.stringify(next));
    return json(200, { rev: next.rev, updated: next.updated });
  }

  return json(405, { error: 'method not allowed' });
}

export default {
  fetch: function (request, env) { return handle(request, env.SYNC); }
};
