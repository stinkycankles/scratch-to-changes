import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';

globalThis.window = globalThis;
createRequire(import.meta.url)('../recorder.js');
const rec = globalThis.PP.rec;

test('pickMime takes the first supported container, or lets the browser choose', () => {
  assert.equal(rec.pickMime((m) => m.startsWith('audio/webm')), 'audio/webm;codecs=opus');
  assert.equal(rec.pickMime((m) => m === 'audio/mp4'), 'audio/mp4'); // Safari
  assert.equal(rec.pickMime(() => false), '');
  assert.equal(rec.pickMime(undefined), '');
  assert.equal(rec.pickMime(() => { throw new Error('x'); }), '');
});

test('formatDuration gives m:ss and h:mm:ss', () => {
  assert.equal(rec.formatDuration(0), '0:00');
  assert.equal(rec.formatDuration(9.9), '0:09');
  assert.equal(rec.formatDuration(75.4), '1:15');
  assert.equal(rec.formatDuration(600), '10:00');
  assert.equal(rec.formatDuration(3725), '1:02:05');
  assert.equal(rec.formatDuration(-3), '0:00');
  assert.equal(rec.formatDuration(NaN), '0:00');
});

test('takeName and numberTakes: oldest is Take 1, numbers stay put', () => {
  const t = new Date(2026, 10, 30, 14, 5).getTime();
  assert.equal(rec.takeName(3, t), 'Take 3 · 30 Nov 2026, 14:05');
  const takes = rec.numberTakes([{ id: 9, created: 300 }, { id: 4, created: 100 }, { id: 7, created: 200 }]);
  assert.deepEqual(takes.map((x) => [x.id, x.n]), [[4, 1], [7, 2], [9, 3]]);
});

test('takes are never part of the synced store', () => {
  // Sync sends only PP.store state; the recorder must not write to it or to localStorage.
  const src = readFileSync(new URL('../recorder.js', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');
  assert.ok(!/PP\.store|localStorage|fetch\(|XMLHttpRequest|sendBeacon/.test(src));
  assert.match(rec.PRIVACY, /never uploaded or synced/);
});
