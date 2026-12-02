// PP.session time maths: timestamps, not tick counts, so a locked screen or a sleeping tab keeps the right time.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
global.window = global;
require('../session.js');
const S = global.PP.session;

test('fmt shows m:ss and h:mm:ss', () => {
  assert.equal(S.fmt(0), '0:00');
  assert.equal(S.fmt(65000), '1:05');
  assert.equal(S.fmt(3600000 + 61000), '1:01:01');
  assert.equal(S.fmt(-5), '0:00');
});

test('elapsed time survives pause, resume and a long background gap', () => {
  const st = { startedAt: 1000, accMs: 0, durMs: 600000 };
  assert.equal(S.elapsedMs(st, 61000), 60000);
  st.accMs = S.elapsedMs(st, 61000); st.startedAt = 0;          // pause
  assert.equal(S.elapsedMs(st, 999999), 60000);                 // paused time does not count
  st.startedAt = 200000;                                        // resume
  assert.equal(S.elapsedMs(st, 200000 + 300000), 360000);       // tab asleep for 5 min, no ticks
});

test('remaining time counts down and stops at zero', () => {
  const st = { startedAt: 0, accMs: 240000, durMs: 300000 };
  assert.equal(S.remainingMs(st, 0), 60000);
  st.accMs = 900000;
  assert.equal(S.remainingMs(st, 0), 0);
});

test('minutesFor: none logs nothing, timers are capped, short sessions skip', () => {
  assert.equal(S.minutesFor('none', 600000, 0), 0);
  assert.equal(S.minutesFor('stopwatch', 10000, 0), 0);
  assert.equal(S.minutesFor('stopwatch', 20000, 0), 1);
  assert.equal(S.minutesFor('stopwatch', 7 * 60000 + 40000, 0), 8);
  assert.equal(S.minutesFor('timer', 3600000, 600000), 10);
});

test('cleanMins keeps 1 to 180 and falls back to 10', () => {
  assert.equal(S.cleanMins('25'), 25);
  assert.equal(S.cleanMins(0), 10);
  assert.equal(S.cleanMins(500), 10);
  assert.equal(S.cleanMins('abc'), 10);
});

test('spoken reads time for the icon name', () => {
  assert.equal(S.spoken(8 * 60000 + 42000), '8 minutes 42 seconds');
  assert.equal(S.spoken(61000), '1 minute 1 second');
  assert.equal(S.spoken(5000), '5 seconds');
});
