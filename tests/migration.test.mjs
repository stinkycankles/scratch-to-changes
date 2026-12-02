// Migration from the version 1 save (everything at the top level, all piano) to version 2 (inst.<name>).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
global.window = global;
require('../shape.js');
require('../sync.js');
require('../backup.js');
const PP = global.PP;

// A saved copy of the old format, as written by the app before Phase 0 Step 4.
const OLD = {
  done: { '1.1': true, '1.2': true },
  checks: { '1.1': [true, false] },
  notes: { '1.1': 'Thumb under felt odd' },
  ear: { intervals: { right: 7, total: 10 } },
  log: { '2026-11-29': 15, '2026-11-30': 20 },
  drills: { 'five-finger': { reps: 3 } },
  reading: { treble: { right: 12, total: 15 } },
  tune: { a4: 440 },
  pref: { theme: 'dark' }
};
const copy = o => JSON.parse(JSON.stringify(o));

test('a version 1 save moves intact into the piano namespace', () => {
  const r = PP.shape.toRoot(copy(OLD));
  assert.equal(r.v, 2);
  for (const k of PP.shape.SECTIONS) assert.deepEqual(r.inst.piano[k], k in OLD ? OLD[k] : {});
  assert.deepEqual(r.inst.piano.tune, OLD.tune);
  assert.deepEqual(r.pref, OLD.pref);
  assert.equal('done' in r, false);
});

test('guitar starts blank', () => {
  const r = PP.shape.toRoot(copy(OLD));
  for (const k of PP.shape.SECTIONS) assert.deepEqual(r.inst.guitar[k], {});
  assert.equal(r.inst.guitar.tune, null);
});

test('toRoot is safe to run twice and fixes damaged sections', () => {
  const once = PP.shape.toRoot(copy(OLD));
  const twice = PP.shape.toRoot(copy(once));
  assert.deepEqual(twice, once);
  const bad = PP.shape.toRoot({ v: 2, pref: 5, inst: { piano: { done: [1], log: 'x' } } });
  assert.deepEqual(bad.pref, {});
  assert.deepEqual(bad.inst.piano.done, {});
  assert.deepEqual(bad.inst.piano.log, {});
  assert.deepEqual(PP.shape.toRoot(null).inst.piano.done, {});
});

test('an old backup file reads into the new shape', () => {
  const r = PP.backup.read(JSON.stringify({ app: 'scratch-to-changes', format: 1, exportedAt: 'x', data: copy(OLD) }));
  assert.equal(r.ok, true);
  assert.deepEqual(r.data.inst.piano.log, OLD.log);
  assert.deepEqual(r.data.inst.piano.notes, OLD.notes);
});

test('mergeRoot merges an old save with a new one', () => {
  const local = PP.shape.toRoot({ v: 2, pref: { theme: 'light' }, inst: { guitar: { done: { 'g1': true } } } });
  const m = PP.sync.mergeRoot(local, copy(OLD));
  assert.deepEqual(m.inst.piano.done, OLD.done);
  assert.deepEqual(m.inst.guitar.done, { g1: true });
  assert.equal(m.pref.theme, 'light');
});
