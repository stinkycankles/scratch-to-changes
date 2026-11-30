// Local dev server for the sync Worker: node sync-server/dev-server.mjs [port]
// Runs worker.js with an in-memory KV (data is lost when it stops). No dependencies.
import http from 'node:http';
import { handle } from './worker.js';

const port = Number(process.argv[2]) || 8787;
const mem = new Map();
const kv = {
  get: async (k) => (mem.has(k) ? mem.get(k) : null),
  put: async (k, v) => { mem.set(k, v); },
  delete: async (k) => { mem.delete(k); }
};

http.createServer(async (req, res) => {
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const body = chunks.length ? Buffer.concat(chunks) : undefined;
  const request = new Request('http://localhost:' + port + req.url, {
    method: req.method, headers: req.headers,
    body: req.method === 'GET' || req.method === 'HEAD' ? undefined : body
  });
  const r = await handle(request, kv);
  res.writeHead(r.status, Object.fromEntries(r.headers));
  res.end(Buffer.from(await r.arrayBuffer()));
}).listen(port, () => console.log('sync dev server on http://localhost:' + port));
