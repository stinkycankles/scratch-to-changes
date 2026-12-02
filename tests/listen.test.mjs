import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
globalThis.window = globalThis;
const req = createRequire(import.meta.url);
globalThis.PP = {};
req('../mic-practice.js');
const L = globalThis.PP.listen;

test('free tempo marks by pitch class', () => {
  assert.deepEqual(L.scoreSequence([60, 62, 64], [72, 61]), ['right', 'wrong', 'missed']);
});
test('in time: right, early, late, wrong, missed', () => {
  const exp = [0, 1, 2, 3, 4].map(i => ({ midi: 60 + i, time: i }));
  const heard = [{ t: 0.05, midi: 60 }, { t: 0.7, midi: 61 }, { t: 2.3, midi: 62 }, { t: 3, midi: 70 }];
  const r = L.scoreTakes(exp, heard, { tol: 0.15, win: 0.45 });
  assert.deepEqual(r.map(x => x.r), ['right', 'early', 'late', 'wrong', 'missed']);
  assert.equal(r[2].ms, 300);
});
test('one heard note is not used twice', () => {
  const r = L.scoreTakes([{ midi: 60, time: 0 }, { midi: 60, time: 0.3 }], [{ t: 0.1, midi: 60 }], { win: 0.45 });
  assert.equal(r.filter(x => x.r === 'missed').length, 1);
});
test('onset tracker fires on new note and on re-strike', () => {
  const got = []; const t = L.onsetTracker((m, tt) => got.push(m));
  const f = (s, level, tm) => ({ stable: s, level, t: tm, muted: false });
  t.feed(f(60, 0.3, 0)); t.feed(f(60, 0.28, 0.02)); t.feed(f(60, 0.05, 0.1)); t.feed(f(60, 0.4, 0.2)); t.feed(f(62, 0.3, 0.3));
  assert.deepEqual(got, [60, 60, 62]);
});
