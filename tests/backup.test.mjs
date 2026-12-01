// node --test tests/
import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

globalThis.window = globalThis;
const req = createRequire(import.meta.url);
req('../sync.js');
req('../backup.js');
const B = globalThis.PP.backup;

const state = {
  done: { '1.1': true }, checks: { '1.1': [true, false] }, notes: { '1.1': 'slow hands' },
  ear: { intervals: { n: 10, best: 8 } }, log: { '2026-11-30': 15 }, tune: null,
  pref: { theme: 'dark' }, drills: { 'scale-c': { n: 3, best: 90, last: '2026-11-30' } },
  reading: { treble: { n: 2 }, notes: 'x' }
};

test('make then read round-trips the data', () => {
  const file = B.make(state, new Date('2026-12-01T10:00:00Z'));
  assert.equal(file.app, 'scratch-to-changes');
  assert.equal(file.format, B.FORMAT);
  const r = B.read(JSON.stringify(file));
  assert.equal(r.ok, true);
  assert.equal(r.exportedAt, '2026-12-01T10:00:00.000Z');
  assert.deepEqual(r.data.inst.piano.done, state.done);
  assert.deepEqual(r.data.inst.piano.drills, state.drills);
  assert.deepEqual(r.data.inst.guitar.done, {});
  assert.equal(r.data.pref.theme, 'dark');
});

test('read rejects bad files with a message', () => {
  for (const t of ['not json', '[]', '{"hello":1}', JSON.stringify({ app: 'scratch-to-changes', format: 'x', data: {} }),
    JSON.stringify({ app: 'scratch-to-changes', format: 1 })]) {
    const r = B.read(t);
    assert.equal(r.ok, false, t);
    assert.ok(r.error.length > 10);
  }
  const newer = B.read(JSON.stringify({ app: 'scratch-to-changes', format: B.FORMAT + 1, data: {} }));
  assert.equal(newer.ok, false);
  assert.match(newer.error, /newer version/);
});

test('a raw store copy is read as format 0', () => {
  const r = B.read(JSON.stringify(state));
  assert.equal(r.ok, true);
  assert.equal(r.format, 0);
  assert.deepEqual(r.data.inst.piano.log, state.log);
});

test('clean drops unknown keys and wrong types', () => {
  const c = B.clean({ done: { a: true, b: 'yes' }, log: { d: -1, e: 5, f: 'x' }, tune: { bars: 'no' }, evil: 1 });
  assert.deepEqual(c.inst.piano.done, { a: true });
  assert.deepEqual(c.inst.piano.log, { e: 5 });
  assert.equal(c.inst.piano.tune, null);
  assert.equal('evil' in c, false);
  assert.equal('evil' in c.inst.piano, false);
});

test('mergeInto never removes local progress and labels notes', () => {
  const local = { done: { '1.2': true }, notes: { '1.1': 'mine' }, log: { '2026-11-30': 20 }, pref: { theme: 'light' } };
  const m = B.mergeInto(local, state);
  assert.deepEqual(m.inst.piano.done, { '1.1': true, '1.2': true });
  assert.equal(m.inst.piano.log['2026-11-30'], 20);
  assert.equal(m.pref.theme, 'light');
  assert.match(m.inst.piano.notes['1.1'], /mine\n\n\[From backup\]\nslow hands/);
});

test('a format 1 backup file migrates into the piano namespace', () => {
  const r = B.read(JSON.stringify({ app: 'scratch-to-changes', format: 1, exportedAt: 'x', data: state }));
  assert.equal(r.ok, true);
  assert.equal(r.format, 1);
  assert.deepEqual(r.data.inst.piano.notes, state.notes);
  assert.deepEqual(r.data.inst.piano.reading, { treble: { n: 2 } });
  assert.deepEqual(r.data.inst.guitar.log, {});
});

test('summary adds up both instruments', () => {
  const s = B.summary({ v: 2, pref: {}, inst: { piano: { done: { a: true } }, guitar: { done: { b: true }, log: { d: 5 } } } });
  assert.equal(s.lessons, 2); assert.equal(s.minutes, 5);
});

test('summary and describe', () => {
  const s = B.summary(state);
  assert.equal(s.lessons, 1); assert.equal(s.minutes, 15); assert.equal(s.reading, 1); assert.equal(s.drillLogs, 3);
  assert.match(B.describe(s), /^1 lesson done, 1 practice day, 15 minutes logged/);
  assert.equal(B.describe(B.summary({})), 'no progress yet');
  assert.equal(B.summary({ ear: { a: { n: 0, level: 1 }, b: { n: 4 } } }).ear, 1); // untouched modes don't count
  assert.match(B.fileName(new Date(2026, 11, 1)), /^scratch-to-changes-backup-2026-12-01\.json$/);
});
