import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

globalThis.window = globalThis;
const req = createRequire(import.meta.url);
req('../music.js'); req('../mic.js'); req('../pitch.js');
const P = globalThis.PP.pitch;

const SR = 44100, N = 4096; // the app's analyser buffer
function tone(freq, kind, noise, seed) {
  let r = seed || 1; const rnd = () => { r = (r * 16807) % 2147483647; return r / 2147483647 - 0.5; };
  const b = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const ph = (freq * i / SR) % 1;
    const v = kind === 'saw' ? 2 * ph - 1 : Math.sin(2 * Math.PI * ph);
    b[i] = 0.4 * v + noise * rnd();
  }
  return b;
}
const midiHz = m => 440 * Math.pow(2, (m - 69) / 12);
const results = {};
function sweep(inst, lo, hi, kind, noise) {
  let ok = 0, tot = 0; const bad = [];
  for (let m = lo; m <= hi; m++) {
    tot++;
    const d = P.detect(tone(midiHz(m), kind, noise, m), SR, inst);
    if (d && d.midi === m && Math.abs(d.cents) < 15) ok++; else bad.push(m);
  }
  results[`${inst} ${kind} noise${noise}`] = { ok, tot, bad };
  return { ok, tot, bad };
}

test('guitar range E2-E6: sine and saw are detected', () => {
  for (const kind of ['sine', 'saw']) { const r = sweep('guitar', 40, 88, kind, 0); assert.ok(r.ok / r.tot >= 0.95, kind + ' missed ' + r.bad); }
});
test('guitar with noise still mostly detected', () => {
  const r = sweep('guitar', 40, 88, 'sine', 0.1); assert.ok(r.ok / r.tot >= 0.85, 'missed ' + r.bad);
});
test('piano range C2-C8 detected', () => {
  for (const kind of ['sine', 'saw']) { const r = sweep('piano', 36, 96, kind, 0); assert.ok(r.ok / r.tot >= 0.9, kind + ' missed ' + r.bad); }
});
test('piano lowest octave (A0-B1) is reported, not asserted', () => {
  const r = sweep('piano', 21, 35, 'sine', 0);
  console.log('piano A0-B1 sine:', r.ok + '/' + r.tot, 'missed MIDI', r.bad.join(','));
});
test('silence and weak noise give nothing', () => {
  assert.equal(P.detect(new Float32Array(N), SR, 'piano'), null);
  const b = new Float32Array(N); let r = 7; for (let i = 0; i < N; i++) { r = (r * 16807) % 2147483647; b[i] = 0.002 * (r / 2147483647 - 0.5); }
  assert.equal(P.detect(b, SR, 'guitar'), null);
});
test('guitar rejects notes below E2 area', () => {
  assert.equal(P.inRange(30, 'guitar'), false); assert.equal(P.inRange(40, 'guitar'), true);
});
test('written note: guitar is an octave up', () => {
  assert.equal(P.writtenName(40, 'guitar'), 'E3'); assert.equal(P.writtenName(40, 'piano'), 'E2');
});
test('foldOctave', () => {
  assert.equal(P.foldOctave(60, 72), 60); assert.equal(P.foldOctave(60, 62), 62); assert.equal(P.foldOctave(null, 62), 62);
});
test('chord listening: clean triads from chroma', () => {
  const c = new Float32Array(12); [0, 4, 7].forEach(i => c[i] = 1);
  const r = P.chord(c); assert.ok(r && r.root === 0, JSON.stringify(r));
});
test('accuracy table', () => { for (const k in results) console.log(k, results[k].ok + '/' + results[k].tot, results[k].bad.length ? 'missed ' + results[k].bad.join(',') : ''); });
