import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

// Schedules every beat of each standard through the backing band on a mock AudioContext (piano and guitar)
// and checks every chord parses, every bar gets sound, and nothing throws.
globalThis.window = globalThis;
const require = createRequire(import.meta.url);
let started = 0;
function param() { return { value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, setTargetAtTime() {}, cancelScheduledValues() {} }; }
function node() { const n = { connect() { return n; }, disconnect() {}, start() { started++; }, stop() {}, frequency: param(), gain: param(), detune: param(), Q: param(), threshold: param(), knee: param(), ratio: param(), attack: param(), release: param(), pan: param(), delayTime: param(), playbackRate: param(), type: '' }; return n; }
globalThis.AudioContext = function () {
  this.sampleRate = 44100; this.destination = node(); this.currentTime = 0; this.state = 'running'; this.resume = () => Promise.resolve();
  ['createGain', 'createOscillator', 'createBiquadFilter', 'createDynamicsCompressor', 'createBufferSource', 'createStereoPanner', 'createDelay', 'createWaveShaper'].forEach((k) => { this[k] = node; });
  this.createBuffer = (c, n) => ({ getChannelData: () => new Float32Array(n) });
};
globalThis.localStorage = { getItem: () => null, setItem() {} };
let inst = 'piano';
globalThis.PP = { shell: { instrument: () => inst } };
['music.js', 'gtr-engine.js', 'audio.js', 'data-standards.js', 'data-standards-gtr.js'].forEach((f) => require('../' + f));
const PP = globalThis.PP;

for (const which of ['piano', 'guitar']) {
  test('every standard parses and sounds through the band (' + which + ')', () => {
    inst = which;
    PP.audio.ensure();
    assert.equal(PP.STANDARDS.length, 18);
    PP.STANDARDS.forEach((s) => {
      const chart = s.chart.split('|').map((b) => b.trim().split(/\s+/));
      chart.forEach((bar) => bar.forEach((sym) => assert.ok(PP.music.parseChord(sym), s.id + ' chord ' + sym)));
      const band = PP.band;
      band.chart = chart; band.bpm = s.bpm; band.prevVoicing = null;
      band.beats = band.expand();
      assert.equal(band.beats.length, chart.length * 4, s.id + ' beats');
      for (let b = 0; b < band.beats.length; b++) {
        const before = started;
        band.onBeat(b, 1 + b * 0.5, 0.5);
        assert.ok(started > before, s.id + ' beat ' + b + ' silent on ' + which);
      }
      assert.ok(s.improv && s.voicing, s.id + ' piano exercises');
      assert.ok(s.improvGtr && s.voicingGtr, s.id + ' guitar exercises');
    });
  });
}
