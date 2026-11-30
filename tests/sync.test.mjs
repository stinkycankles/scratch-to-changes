// node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { handle } from '../sync-server/worker.js';

globalThis.window = globalThis;
createRequire(import.meta.url)('../sync.js');
const { merge, newCode, CODE_RE } = globalThis.PP.sync;

test('merge: done union, checks OR, log max, pref local-first', () => {
  const a = { done: { '1.1': true }, checks: { '1.1': [true, false] }, log: { d1: 5, d2: 1 }, pref: { theme: 'dark' }, ear: {}, notes: {} };
  const b = { done: { '1.2': true }, checks: { '1.1': [false, true, true] }, log: { d1: 3, d3: 7 }, pref: { theme: 'light', x: 1 }, ear: {}, notes: {} };
  const m = merge(a, b);
  assert.deepEqual(m.done, { '1.1': true, '1.2': true });
  assert.deepEqual(m.checks['1.1'], [true, true, true]);
  assert.deepEqual(m.log, { d1: 5, d2: 1, d3: 7 });
  assert.deepEqual(m.pref, { theme: 'dark', x: 1 });
});

test('merge: notes', () => {
  const n = (l, r) => merge({ notes: { a: l } }, { notes: { a: r } }).notes.a;
  assert.equal(n('x', 'x'), 'x');
  assert.equal(n('', 'remote'), 'remote');
  assert.equal(n('local', undefined), 'local');
  assert.equal(n('abc', 'abcdef'), 'abcdef');
  assert.equal(n('left hand', 'right hand'), 'left hand\n\n[From another device]\nright hand');
});

test('merge: ear takes more attempts, max best/level', () => {
  const m = merge({ ear: { iv: { n: 10, ok: 8, best: 5, level: 1 } } }, { ear: { iv: { n: 20, ok: 12, best: 3, level: 2 }, ch: { n: 1, ok: 1 } } });
  assert.deepEqual(m.ear.iv, { n: 20, ok: 12, best: 5, level: 2 });
  assert.deepEqual(m.ear.ch, { n: 1, ok: 1 });
});

test('merge: tune local wins, unknown keys local wins, handles junk', () => {
  const m = merge({ tune: { title: 'L' }, extra: 1 }, { tune: { title: 'R' }, extra: 2, other: 3 });
  assert.equal(m.tune.title, 'L'); assert.equal(m.extra, 1); assert.equal(m.other, 3);
  assert.equal(merge({ tune: null }, { tune: { title: 'R' } }).tune.title, 'R');
  assert.doesNotThrow(() => merge(null, 'x'));
});

test('newCode is 26 base32 chars', () => {
  const seen = new Set();
  for (let i = 0; i < 200; i++) { const c = newCode(); assert.match(c, CODE_RE); seen.add(c); }
  assert.equal(seen.size, 200);
});

function memKV() { const m = new Map(); return { get: async k => m.get(k) ?? null, put: async (k, v) => { m.set(k, v); }, delete: async k => { m.delete(k); } }; }
const code = 'abcdefghijklmnopqrstuvwxyz';
const call = (kv, method, body, c = code) => handle(new Request('http://x/v1/sync/' + c, { method, body: body === undefined ? undefined : JSON.stringify(body) }), kv);

test('worker: create, read, conflict, delete', async () => {
  const kv = memKV();
  assert.equal((await call(kv, 'GET')).status, 404);
  let r = await call(kv, 'PUT', { base: 0, data: { done: { a: true } } });
  assert.equal(r.status, 200); assert.equal((await r.json()).rev, 1);
  r = await call(kv, 'GET'); const g = await r.json();
  assert.equal(g.rev, 1); assert.deepEqual(g.data, { done: { a: true } });
  r = await call(kv, 'PUT', { base: 0, data: {} });
  assert.equal(r.status, 409); assert.equal((await r.json()).rev, 1);
  assert.equal((await call(kv, 'PUT', { base: 1, data: { x: 1 } })).status, 200);
  assert.equal((await call(kv, 'DELETE')).status, 204);
  assert.equal((await call(kv, 'GET')).status, 404);
});

test('worker: validation and CORS', async () => {
  const kv = memKV();
  assert.equal((await call(kv, 'GET', undefined, 'short')).status, 400);
  assert.equal((await call(kv, 'GET', undefined, 'ABCDEFGHIJKLMNOPQRSTUVWXYZ')).status, 400);
  assert.equal((await call(kv, 'PUT', { base: 0, data: [1] })).status, 400);
  assert.equal((await call(kv, 'PUT', { base: 0, data: { big: 'x'.repeat(600000) } })).status, 413);
  const r = await call(kv, 'OPTIONS');
  assert.equal(r.status, 204); assert.equal(r.headers.get('access-control-allow-origin'), '*');
  assert.equal((await call(kv, 'POST', {})).status, 405);
});
