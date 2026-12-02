// Renders sequences through a mock AudioContext and counts note voices that actually start.
// Usage as module: run(root) -> {total, silent:[{src, inst, why}]}.  CLI: node tests/audio-silence.cjs [root]
const path = require('path');
const fs = require('fs');

function run(root) {
  global.window = global;
  global.document = undefined;
  let started = 0, now = 0;
  function node() { const n = { connect: function () { return n; }, disconnect: function () {}, start: function () { started++; }, stop: function () {}, frequency: param(), gain: param(), detune: param(), Q: param(), threshold: param(), knee: param(), ratio: param(), attack: param(), release: param(), pan: param(), delayTime: param(), playbackRate: param(), type: '' }; return n; }
  function param() { return { value: 0, setValueAtTime: function () {}, linearRampToValueAtTime: function () {}, exponentialRampToValueAtTime: function () {}, setTargetAtTime: function () {}, cancelScheduledValues: function () {} }; }
  global.AudioContext = function () {
    this.sampleRate = 44100; this.destination = node();
    Object.defineProperty(this, 'currentTime', { get: function () { return now; } });
    ['createGain', 'createOscillator', 'createBiquadFilter', 'createDynamicsCompressor', 'createBufferSource', 'createStereoPanner', 'createDelay', 'createWaveShaper'].forEach(function (k) { this[k] = node; }, this);
    this.createBuffer = function (c, n) { return { getChannelData: function () { return new Float32Array(n); } }; };
    this.state = 'running'; this.resume = function () { return Promise.resolve(); };
  };
  global.localStorage = { getItem: function () { return null; }, setItem: function () {} };
  global.setTimeout = function () { return 0; };   // no real timers: we only schedule
  let inst = 'piano';
  global.PP = { shell: { instrument: function () { return inst; } } };
  const load = function (f) { const p = path.join(root, f); if (fs.existsSync(p)) { delete require.cache[require.resolve(p)]; try { require(p); } catch (e) { return false; } } return true; };
  ['music.js', 'gtr-engine.js', 'audio.js'].forEach(load);
  ['data-lessons.js', 'data-guitar-lessons.js', 'data-theory.js', 'data-theory-deeper.js', 'data-theory-new.js', 'data-drills.js', 'data-guitar-drills.js', 'data-guitar-drills-2.js', 'data-guitar-drills-3.js', 'data-standards.js', 'ear.js'].forEach(load);
  const A = PP.audio;

  // Every string that is a playable sequence: lesson ex, drill play, guitar tabs, theory examples.
  const TOK = /^(_|[A-G](#{1,2}|b{1,2})?-?\d(@\d)?|\d\/\d+[a-z]*)([+](([A-G](#{1,2}|b{1,2})?-?\d(@\d)?)|(\d\/\d+[a-z]*)))*(!\w+)*(:[\d.]+)?~?$/;
  const items = [];
  (function walk(o, seen, trail) {
    if (typeof o === 'string') {
      const toks = o.trim().split(/\s+/);
      if (/\d/.test(o) && toks.every(function (t) { return TOK.test(t); }) && toks.some(function (t) { return t !== '_'; })) items.push({ src: trail + ': ' + o.slice(0, 50), seq: o });
      return;
    }
    if (!o || typeof o !== 'object' || seen.has(o)) return;
    seen.add(o);
    Object.keys(o).forEach(function (k) { if (typeof o[k] !== 'function') walk(o[k], seen, trail + '.' + k); });
  })({ lessons: PP.STAGES, glessons: PP.GSTAGES, drills: PP.DRILLS, theory: PP.THEORY, standards: PP.STANDARDS }, new Set(), '');
  // Ear-training items: every mode at every level, several draws (random).
  if (PP.ear && PP.ear.MODES) PP.ear.MODES.forEach(function (m) {
    if (!m.make) return;
    for (let lv = 1; lv <= 4; lv++) for (let n = 0; n < 6; n++) {
      let q; try { q = m.make(lv); } catch (e) { continue; }
      if (q && q.seq) items.push({ src: 'ear.' + m.id + ' L' + lv, seq: q.seq.filter(function (x) { return x.midis; }) });
    }
  });

  const silent = [];
  let total = 0;
  ['piano', 'guitar'].forEach(function (which) {
    inst = which;
    items.forEach(function (it) {
      const parsed = typeof it.seq === 'string' ? A.parseSeq(it.seq) : it.seq;
      if (!parsed.some(function (e) { return e.midis.length; })) return;   // all rests / unparsed
      total++;
      started = 0;
      let why = null;
      try { A.playSeq(parsed, 90, function () {}, {}); } catch (e) { why = e.name + ': ' + e.message; }
      if (!why && started === 0) why = 'no voice started';
      if (why) silent.push({ src: it.src, inst: which, why: why });
    });
  });
  return { total: total, silent: silent };
}
module.exports = { run: run };
if (require.main === module) {
  const r = run(process.argv[2] ? path.resolve(process.argv[2]) : path.join(__dirname, '..'));
  const why = {}; r.silent.forEach(function (s) { why[s.why] = (why[s.why] || 0) + 1; });
  console.log('checked', r.total, 'silent', r.silent.length, JSON.stringify(why));
  r.silent.slice(0, 5).forEach(function (s) { console.log(' ', s.inst, s.src, '-', s.why); });
  process.exit(r.silent.length ? 1 : 0);
}
