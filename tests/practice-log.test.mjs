// Practice log: events migrate from the old log and drill stats, minutes always equal the event sums,
// lessons list only when marked done, drill-only days count for the streak, delete takes a drill round out of its stats.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
global.window = global;
require('../shape.js');
const P = global.PP;
let root = P.shape.toRoot({});
P.store = { inst: (n) => root.inst[n], current: () => 'piano', save() {}, s: null };
P.today = () => new Date().toLocaleDateString('en-CA');
P.dayKey = (o) => { const d = new Date(); d.setDate(d.getDate() - o); return d.toLocaleDateString('en-CA'); };
require('../practice-log.js');
const L = P.plog;
const fresh = () => { root = P.shape.toRoot({}); return root.inst.piano; };

test('old log minutes and drill history become events, nothing is lost, running it twice adds nothing', () => {
  const old = { log: { '2026-11-29': 15, '2026-11-30': 20 }, drills: { a: { n: 2, last: '2026-11-30', best: 80, hist: [{ d: '2026-11-30', min: 5, bpm: 80 }, { d: '2026-11-30', min: 5, bpm: 80 }] } }, done: { '1.1': true } };
  const r = P.shape.toRoot(JSON.parse(JSON.stringify(old)));
  const n = r.inst.piano;
  assert.deepEqual(n.log, { '2026-11-29': 15, '2026-11-30': 20 });
  assert.equal(n.events.filter(e => e.t === 'drill').length, 2);
  assert.equal(n.events.reduce((a, e) => a + e.min, 0), 35);
  assert.equal(n.drills.a.n, 2);
  assert.equal(n.done['1.1'], true);
  const again = P.shape.toRoot(JSON.parse(JSON.stringify(r)));
  assert.equal(again.inst.piano.events.length, n.events.length);
  assert.deepEqual(again.inst.piano.log, n.log);
});

test('a lesson shows in the log only when marked done; tracked time on it still counts', () => {
  const n = fresh();
  L.recordTime('1.1', 12, 'piano');
  assert.equal(L.days(n)[0].lessons.length, 0);
  assert.equal(L.minutesOn(n, P.today()), 12);
  assert.equal(L.streak(n), 1);
  L.setLessonDone('1.1', true, 'piano');
  assert.equal(L.days(n)[0].lessons.length, 1);
  L.setLessonDone('1.1', false, 'piano');
  assert.equal(L.days(n)[0].lessons.length, 0);
  assert.equal(n.done['1.1'], undefined);
});

test('a drill with no time record is a practice day without minutes and counts for the streak', () => {
  const n = fresh();
  L.recordDrill('d1', 0, 90, 'piano');
  L.recordDrill('d1', 0, 90, 'piano');
  const day = L.days(n)[0];
  assert.equal(day.min, 0);
  assert.equal(day.drills[0].events.length, 2);
  assert.equal(L.streak(n), 1);
  assert.equal(n.drills.d1.n, 2);
  assert.equal(n.log[P.today()], undefined);
});

test('minutes this week and the log agree; deleting keeps stats and minutes in step', () => {
  const n = fresh();
  L.recordDrill('d2', 6, 100, 'piano');
  L.recordTime('', 4, 'piano');
  assert.equal(L.minutesWeek(n), 10);
  assert.equal(n.log[P.today()], 10);
  const ev = n.events.find(e => e.t === 'drill');
  L.remove(ev.id, 'piano');
  assert.equal(L.minutesWeek(n), 4);
  assert.equal(n.drills.d2, undefined);
  // a reload (reconcile again) must not bring it back
  const r = P.shape.toRoot(JSON.parse(JSON.stringify(root)));
  assert.equal(r.inst.piano.events.length, 1);
  assert.equal(r.inst.piano.log[P.today()], 4);
});

test('streak counts back from today, or from yesterday when today is empty', () => {
  const n = fresh();
  n.events.push({ id: 'a', d: P.dayKey(1), i: 'piano', t: 'drill', ref: 'x', min: 0, bpm: 0, at: 1 });
  n.events.push({ id: 'b', d: P.dayKey(2), i: 'piano', t: 'time', ref: '', min: 5, bpm: 0, at: 1 });
  n.events.push({ id: 'c', d: P.dayKey(4), i: 'piano', t: 'time', ref: '', min: 5, bpm: 0, at: 1 });
  assert.equal(L.streak(n), 2);
});

test('sync merge unions events by id', () => {
  require('../sync.js');
  const a = { events: [{ id: '1', d: '2026-11-30', t: 'time', min: 5 }] }, b = { events: [{ id: '1', d: '2026-11-30', t: 'time', min: 5 }, { id: '2', d: '2026-11-30', t: 'time', min: 7 }] };
  assert.equal(P.sync.merge(a, b).events.length, 2);
});
