import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

globalThis.window = globalThis;
createRequire(import.meta.url)('../mic.js');
const mic = globalThis.PP.mic;

const SR = 44100;
function sine(freq, n = 2048, amp = 0.5, phase = 0.3) {
  const b = new Float32Array(n);
  for (let i = 0; i < n; i++) b[i] = amp * Math.sin(2 * Math.PI * freq * i / SR + phase);
  return b;
}
// A rough piano-like tone: fundamental plus decaying harmonics.
function rich(freq, n = 2048) {
  const b = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let h = 1; h <= 5; h++) s += Math.sin(2 * Math.PI * freq * h * i / SR) / (h * h);
    b[i] = 0.4 * s;
  }
  return b;
}
function cents(a, b) { return 1200 * Math.log2(a / b); }

for (const [name, f] of [['A4', 440], ['C4', 261.63], ['E2', 82.41], ['C6', 1046.5], ['Bb3', 233.08]]) {
  test(`yin finds ${name} (${f} Hz) within 10 cents`, () => {
    const r = mic.yin(sine(f), SR);
    assert.ok(r, 'expected a pitch');
    assert.ok(Math.abs(cents(r.freq, f)) < 10, `got ${r.freq.toFixed(2)} Hz`);
    assert.ok(r.clarity > 0.9);
  });
}

test('yin finds the fundamental of a tone with harmonics, not an octave above', () => {
  for (const f of [110, 261.63, 523.25]) {
    const r = mic.yin(rich(f), SR);
    assert.ok(r && Math.abs(cents(r.freq, f)) < 10, `${f}: got ${r && r.freq}`);
  }
});

test('yin returns null for silence and for white noise', () => {
  assert.equal(mic.yin(new Float32Array(2048), SR), null);
  let seed = 7;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648) * 2 - 1;
  const noise = new Float32Array(2048).map(() => 0.3 * rnd());
  assert.equal(mic.yin(noise, SR), null);
});

test('nearest gives the note and cents off', () => {
  assert.deepEqual(mic.nearest(440), { midi: 69, cents: 0 });
  assert.deepEqual(mic.nearest(440 * Math.pow(2, 20 / 1200)), { midi: 69, cents: 20 });
  assert.deepEqual(mic.nearest(440 * Math.pow(2, -30 / 1200)), { midi: 69, cents: -30 });
  assert.equal(mic.nearest(261.63).midi, 60);
  const r = mic.yin(sine(440 * Math.pow(2, 15 / 1200)), SR);
  const n = mic.nearest(r.freq);
  assert.equal(n.midi, 69);
  assert.ok(Math.abs(n.cents - 15) <= 3, `cents ${n.cents}`);
});

test('NoteTracker counts a held note once and a repeated note twice', () => {
  const t = mic.NoteTracker({ hold: 3, gap: 2 });
  const feed = (seq) => seq.map((m) => t.feed(m)).filter((x) => x !== null);
  // C held for 10 frames: one note
  assert.deepEqual(feed([60, 60, 60, 60, 60, 60, 60, 60, 60, 60]), [60]);
  // a one-frame glitch is ignored
  assert.deepEqual(feed([null, 61, null, null]), []);
  // C again after a gap: counts again; then D
  assert.deepEqual(feed([60, 60, 60, 60, 62, 62, 62]), [60, 62]);
  // same note with an attack and no gap still counts
  assert.equal(t.feed(62, true), null);
  t.feed(62); assert.equal(t.feed(62), 62);
});

test('onsets fire on attacks, not on sustained sound', () => {
  const ft = 1 / 60;
  const levels = [];
  const hit = (frames) => { levels.push(0.3); for (let i = 1; i < frames; i++) levels.push(0.3 * Math.pow(0.85, i)); };
  for (let i = 0; i < 10; i++) levels.push(0.003);
  hit(30); hit(30); hit(30);
  for (let i = 0; i < 10; i++) levels.push(0.003);
  const o = mic.onsets(levels, ft);
  assert.equal(o.length, 3);
  assert.ok(Math.abs(o[0] - 10 * ft) < 1e-9);
  assert.ok(Math.abs(o[1] - 40 * ft) < 1e-9);
  assert.deepEqual(mic.onsets(new Array(100).fill(0.2), ft).length, 1, 'steady sound is one onset');
});

test('rhythmGrid places swung eighths two thirds into the beat', () => {
  assert.deepEqual(mic.rhythmGrid(1, 0.5, 2, 1, false), [1, 1.5]);
  const straight = mic.rhythmGrid(0, 0.6, 2, 2, false);
  const swing = mic.rhythmGrid(0, 0.6, 2, 2, true);
  assert.ok(Math.abs(straight[1] - 0.3) < 1e-9);
  assert.ok(Math.abs(swing[1] - 0.4) < 1e-9);
  assert.ok(Math.abs(swing[3] - 1.0) < 1e-9);
});

test('scoreRhythm matches hits, reports late/early, misses and extras', () => {
  const g = mic.rhythmGrid(0, 0.5, 4, 1, false); // 0, .5, 1, 1.5
  const r = mic.scoreRhythm([0.02, 0.53, 1.6, 1.8], g, 0.08);
  assert.equal(r.hits, 2);
  assert.equal(r.misses, 2);
  assert.equal(r.extras, 2);
  assert.ok(Math.abs(r.mean - 0.025) < 1e-9);
  assert.ok(r.results[0].offset > 0);
  assert.equal(r.results[2].offset, null);
});

test('swung playing scores well on a swing grid and poorly on a straight one', () => {
  const spb = 60 / 160;
  const played = mic.rhythmGrid(0, spb, 8, 2, true).map((t, i) => t + (i % 3 ? 0.01 : -0.01));
  const sw = mic.scoreRhythm(played, mic.rhythmGrid(0, spb, 8, 2, true), 0.05);
  const st = mic.scoreRhythm(played, mic.rhythmGrid(0, spb, 8, 2, false), 0.05);
  assert.equal(sw.hits, 16);
  assert.ok(st.hits <= 8, `straight grid hits ${st.hits}`);
});
