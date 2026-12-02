// Play it and see it marked: note and scale drills, and an in-time play-along check (#listen).
// Works with the microphone, or with the on-screen keyboard/fretboard when there is no mic.
// scoreTakes / scoreSequence are pure so they can be tested in Node.
(function () {
  'use strict';
  const PP = window.PP = window.PP || {};

  const pc = function (m) { return ((m % 12) + 12) % 12; };

  // Free tempo: heard[i] is compared with expected[i]. Pitch class counts (octave slips are common on the mic).
  // Returns 'right' | 'wrong' per expected note ('missed' when the player stopped early).
  function scoreSequence(expected, heard) {
    return expected.map(function (m, i) {
      if (i >= heard.length) return 'missed';
      return pc(heard[i]) === pc(m) ? 'right' : 'wrong';
    });
  }

  // In time: expected [{midi, time}], heard [{t, midi}] on the same clock (seconds).
  // opts.tol: seconds counted as on the beat (default 0.15). opts.win: how far away a note can still be matched (default 0.5 * 'beat' or 0.45 s).
  // Each expected note takes the nearest unused heard note of the same pitch class inside the window.
  // 'right' on time, 'early' / 'late' (with ms), 'wrong' when only another pitch was played there, 'missed' when nothing was.
  function scoreTakes(expected, heard, opts) {
    opts = opts || {};
    const tol = opts.tol === undefined ? 0.15 : opts.tol, win = opts.win || 0.45;
    const used = new Array(heard.length).fill(false);
    return expected.map(function (e) {
      let best = -1, bestD = Infinity, other = -1;
      heard.forEach(function (x, j) {
        if (used[j]) return;
        const d = x.t - e.time;
        if (Math.abs(d) > win) return;
        if (pc(x.midi) === pc(e.midi)) { if (Math.abs(d) < Math.abs(bestD)) { best = j; bestD = d; } }
        else if (other < 0) other = j;
      });
      if (best >= 0) {
        used[best] = true;
        const ms = Math.round(bestD * 1000);
        return { r: Math.abs(bestD) <= tol ? 'right' : (bestD < 0 ? 'early' : 'late'), ms: ms };
      }
      if (other >= 0) { used[other] = true; return { r: 'wrong', ms: 0 }; }
      return { r: 'missed', ms: 0 };
    });
  }

  // Turns mic frames into note events: a new stable note, or the same note struck again (level jumps after a dip).
  function onsetTracker(onNote) {
    let last = null, minLevel = 1, prevLevel = 0;
    return {
      feed: function (f) {
        const s = f.stable;
        if (s === null || s === undefined || f.muted) { if (last !== null) { last = null; } minLevel = Math.min(minLevel, f.level); prevLevel = f.level; return; }
        if (s !== last) { last = s; minLevel = f.level; onNote(s, f.t); }
        else if (f.level > Math.max(0.02, minLevel * 2.6) && f.level > prevLevel) { minLevel = f.level; onNote(s, f.t); }
        else minLevel = Math.min(minLevel, f.level);
        prevLevel = f.level;
      },
      reset: function () { last = null; minLevel = 1; prevLevel = 0; }
    };
  }

  const ROOTS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const SCALE_KEYS = ['major', 'minor', 'dorian', 'mixolydian', 'lydian'];
  // The timing check hears the note a little after the pick or key (it waits for steady frames), so shift it back.
  const LAG = 0.06;

  function view(el, cleanup) {
    const h = PP.h, M = PP.music;
    const guitar = PP.shell && PP.shell.instrument && PP.shell.instrument() === 'guitar';
    const inst = guitar ? 'guitar' : 'piano';
    const baseOct = guitar ? 48 : 60;
    let mode = 'notes', root = 0, scaleKey = 'major', bpm = 70;
    let targets = [], res = [], heard = [], pos = 0, run = null, running = false, wrongAt = {};

    el.appendChild(h('div', { class: 'page-head' }, h('h1', { class: 't-title', text: 'Play it' }),
      h('p', { class: 'small', text: 'Play the notes on your ' + inst + ' and see each one marked. No microphone? Use the on-screen ' + (guitar ? 'fretboard' : 'keyboard') + ' instead.' })));

    const seg = h('div', { class: 'seg', role: 'group', 'aria-label': 'What to play' });
    [['notes', 'Four notes'], ['scale', 'A scale'], ['time', 'In time']].forEach(function (x) {
      const b = h('button', { type: 'button', text: x[1], 'data-m': x[0], onclick: function () { mode = x[0]; sync(); build(); } });
      seg.appendChild(b);
    });
    const rootSel = h('select', { 'aria-label': 'Root', onchange: function () { root = +rootSel.value; build(); } });
    ROOTS.forEach(function (n, i) { rootSel.appendChild(h('option', { value: i, text: n })); });
    const scaleSel = h('select', { 'aria-label': 'Scale', onchange: function () { scaleKey = scaleSel.value; build(); } });
    SCALE_KEYS.forEach(function (k) { scaleSel.appendChild(h('option', { value: k, text: M.SCALES[k].name })); });
    const bpmIn = h('input', { type: 'number', min: 40, max: 160, value: bpm, 'aria-label': 'Tempo', style: 'width:72px', onchange: function () { bpm = Math.max(40, Math.min(160, +bpmIn.value || 70)); bpmIn.value = bpm; } });
    const bpmRow = h('label', { class: 'small' }, h('span', { text: 'Tempo ' }), bpmIn);
    const opts = h('div', { class: 'row-wrap' }, seg, h('label', { class: 'small' }, h('span', { text: 'Key ' }), rootSel), h('label', { class: 'small' }, h('span', { text: 'Scale ' }), scaleSel), bpmRow);
    const status = h('p', { class: 'listen-status', role: 'status', text: '' });
    const chips = h('div', { class: 'listen-chips' });
    const scoreBox = h('div', { class: 'listen-score' });
    const go = h('button', { type: 'button', class: 'btn primary', text: 'Start', onclick: function () { running ? stopRun(true) : begin(); } });
    const hear = h('button', { type: 'button', class: 'btn', text: 'Hear it', onclick: function () { if (targets.length) { stopRun(); PP.audio.playSeq(seqStr(), 80, function () {}); } } });
    const micBox = h('div', { class: 'card' });

    function seqStr() { return targets.map(function (m) { return M.midiName(m); }).join(' '); }
    function sync() {
      Array.prototype.forEach.call(seg.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.m === mode)); });
      scaleSel.parentNode.hidden = mode === 'notes';
      bpmRow.hidden = mode !== 'time';
    }

    let score = null;
    function build() {
      stopRun();
      const r = baseOct + [0, 2, 4, 5, 7, 9, 11][root];
      if (mode === 'notes') {
        const sc = M.scaleMidis(r, 'major', true); targets = [];
        for (let i = 0; i < 4; i++) targets.push(sc[Math.floor(Math.random() * sc.length)]);
      } else targets = M.scaleMidis(r, scaleKey, true);
      res = targets.map(function () { return null; }); heard = []; pos = 0; wrongAt = {};
      scoreBox.innerHTML = '';
      score = PP.score(seqStr(), { instrument: inst });
      scoreBox.appendChild(score.el);
      draw();
      status.textContent = mode === 'time' ? 'You get a count-in of four clicks, then one note per beat.' : 'Press Start, then play the first note.';
    }

    function draw() {
      chips.innerHTML = '';
      targets.forEach(function (m, i) {
        const r = res[i];
        const cls = 'chip mono listen-chip' + (r ? ' ' + (r.r === 'right' ? 'good' : 'bad') : '') + (i === pos && running ? ' now' : '');
        const txt = M.midiName(m).replace(/\d/, '') + (r ? ' ' + (r.r === 'right' ? 'on' : r.r) + (r.r === 'early' || r.r === 'late' ? ' ' + Math.abs(r.ms) + 'ms' : '') : '');
        chips.appendChild(h('span', { class: cls, text: txt }));
      });
      if (score && running && pos < targets.length) score.highlight(pos); else if (score) score.clear();
    }

    function finish() {
      const good = res.filter(function (r) { return r && r.r === 'right'; }).length;
      running = false; go.textContent = 'Again';
      const miss = res.filter(function (r) { return r && r.r === 'missed'; }).length;
      status.textContent = good + ' of ' + targets.length + ' right' + (miss ? ', ' + miss + ' not heard' : '') + '. Press Again for a fresh go.';
      draw();
    }

    // Free tempo: each note you play is compared with the one we are waiting for.
    function playedFree(m) {
      if (!running || pos >= targets.length) return;
      if (pc(m) === pc(targets[pos])) {
        res[pos] = { r: wrongAt[pos] ? 'wrong' : 'right', ms: 0 };
        if (wrongAt[pos]) res[pos].r = 'wrong';
        pos++; if (pos >= targets.length) finish(); else draw();
        status.textContent = 'Good. Next note.';
      } else {
        wrongAt[pos] = true; res[pos] = { r: 'wrong', ms: 0 };
        status.textContent = 'That was ' + M.pcName(pc(m)) + '. Looking for ' + M.midiName(targets[pos]).replace(/\d/, '') + '.';
        draw();
      }
    }

    // In time: collect what was played, score once the last beat is over.
    let tr = null, t0 = 0, spb = 0;
    function playedTimed(m, t) { if (running && t0) heard.push({ t: t - LAG, midi: m }); }

    function begin() {
      if (!targets.length) build();
      res = targets.map(function () { return null; }); heard = []; pos = 0; wrongAt = {}; running = true; go.textContent = 'Stop'; draw();
      if (mode !== 'time') { status.textContent = 'Play the first note: ' + M.midiName(targets[0]).replace(/\d/, '') + '.'; return; }
      if (!PP.audio.ensure()) { running = false; status.textContent = 'Audio is not available here.'; go.textContent = 'Start'; return; }
      spb = 60 / bpm; t0 = 0;
      tr = new PP.audio.Transport(function (b, time) {
        PP.audio.click(time, b % 4 === 0);
        if (b === 4) t0 = time;
        if (b === 4 + targets.length + 1) { stopRun(false); score_(); }
      });
      tr.bpm = bpm; tr.start(0);
      status.textContent = 'Count-in… then play one note on each click.';
      const delay = (4 * spb + 0.1) * 1000;
      run = setTimeout(function () { status.textContent = 'Play now!'; }, delay);
    }

    function score_() {
      const exp = targets.map(function (m, i) { return { midi: m, time: t0 + i * spb }; });
      // t0 above is the time of beat 4; expected note i is on beat 4 + i.
      res = scoreTakes(exp, heard, { tol: Math.min(0.15, spb * 0.25), win: spb * 0.6 });
      finish();
    }

    function stopRun(userStop) {
      if (tr) { tr.stop(); tr = null; }
      clearTimeout(run);
      if (running && userStop) { running = false; go.textContent = 'Start'; status.textContent = 'Stopped.'; draw(); }
    }

    function note(m, t) { if (mode === 'time') playedTimed(m, t); else playedFree(m); }

    // Microphone: needs Start pressed so we only judge notes while running.
    const tracker = onsetTracker(function (m, t) { note(m, t); });
    const panel = PP.micPanel ? PP.micPanel({ cleanup: cleanup, inst: inst, label: 'Listen to me', onFrame: function (f) { tracker.feed(f); }, onChange: function () { tracker.reset(); } }) : null;
    if (panel) micBox.appendChild(panel.el); else micBox.appendChild(h('p', { class: 'small', text: 'Listening is not available in this browser. Use the ' + (guitar ? 'fretboard' : 'keyboard') + ' below.' }));

    // No mic needed: the on-screen instrument answers the same way.
    const lo = guitar ? 40 : 48, hi = guitar ? 64 : 72;
    const kb = PP.Keyboard({ lo: lo, hi: hi });
    const origOn = kb.onNote;
    kb.onNote = function (m) { if (origOn) origOn(m); note(m, PP.audio.now()); };
    const kbBox = h('div', { class: 'card' }, h('h3', { class: 't-section', text: 'Or play it on screen' }), kb.el);

    el.append(opts, h('div', { class: 'card' }, scoreBox, chips, status, h('div', { class: 'row-wrap' }, go, hear)), micBox, kbBox);
    cleanup.push(function () { stopRun(); running = false; });
    sync(); build();
  }

  PP.listen = { view: view, scoreTakes: scoreTakes, scoreSequence: scoreSequence, onsetTracker: onsetTracker };
})();
