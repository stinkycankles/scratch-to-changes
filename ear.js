/* ear.js: ear training modes and views. */
window.PP = window.PP || {};
(function (PP) {
  const M = PP.music, h = PP.h;
  const rnd = function (n) { return Math.floor(Math.random() * n); };
  const pick = function (a) { return a[rnd(a.length)]; };
  const DEG = ['1', '♭2', '2', '♭3', '3', '4', '♯4', '5', '♭6', '6', '♭7', '7'];
  const SC_LABEL = { major: 'Major', minor: 'Natural minor', harmonic: 'Harmonic minor', melodic: 'Melodic minor', dorian: 'Dorian', mixolydian: 'Mixolydian', lydian: 'Lydian', phrygian: 'Phrygian', locrian: 'Locrian', altered: 'Altered', wholetone: 'Whole tone', blues: 'Blues scale', halfwhole: 'Half-whole diminished', wholehalf: 'Whole-half diminished', lydiandom: 'Lydian dominant' };

  function closeVoicing(prev, notes) {
    const n = notes.length;
    let best = null, bd = 1e9;
    for (let inv = 0; inv < n; inv++) {
      let v = notes.slice();
      for (let i = 0; i < inv; i++) v.push(v.shift() + 12);
      [-24, -12, 0, 12].forEach(function (sh) {
        const w = v.map(function (x) { return x + sh; });
        if (w[0] < 52 || w[n - 1] > 77) return;
        const d = prev ? w.reduce(function (a, x, i) { return a + Math.abs(x - prev[i]); }, 0) : Math.abs(w[0] - 58);
        if (d < bd) { bd = d; best = w; }
      });
    }
    return best || notes;
  }
  function chordAt(pc, q) {
    const rn = M.pcName(pc, false);
    return { root: rn, q: q, midis: M.chordMidis(rn, q, M.rootMidiNear(pc, 55)), names: M.chordNames(rn, q) };
  }

  const TRI_NAMES = { maj: 'Major', min: 'Minor', dim: 'Diminished', aug: 'Augmented' };
  const SEV_NAMES = { maj7: 'Major 7', '7': 'Dominant 7', m7: 'Minor 7', m7b5: 'Half-diminished', dim7: 'Diminished 7', mMaj7: 'Minor-major 7' };

  const PROGS = [
    // level, label, chords [semi, quality], minor?
    [1, 'I – IV – V – I', [[0, 'maj'], [5, 'maj'], [7, 'maj'], [0, 'maj']]],
    [1, 'I – V – vi – IV', [[0, 'maj'], [7, 'maj'], [9, 'min'], [5, 'maj']]],
    [1, 'I – vi – IV – V', [[0, 'maj'], [9, 'min'], [5, 'maj'], [7, 'maj']]],
    [2, 'ii – V – I', [[2, 'min'], [7, 'maj'], [0, 'maj']]],
    [2, 'vi – IV – I – V', [[9, 'min'], [5, 'maj'], [0, 'maj'], [7, 'maj']]],
    [2, 'I – iii – IV – V', [[0, 'maj'], [4, 'min'], [5, 'maj'], [7, 'maj']]],
    [3, 'ii7 – V7 – Imaj7', [[2, 'm7'], [7, '7'], [0, 'maj7']]],
    [3, 'Imaj7 – vi7 – ii7 – V7', [[0, 'maj7'], [9, 'm7'], [2, 'm7'], [7, '7']]],
    [3, 'iii7 – vi7 – ii7 – V7', [[4, 'm7'], [9, 'm7'], [2, 'm7'], [7, '7']]],
    [3, 'Imaj7 – IVmaj7 – ii7 – V7', [[0, 'maj7'], [5, 'maj7'], [2, 'm7'], [7, '7']]],
    [4, 'ii7 – ♭II7 – Imaj7', [[2, 'm7'], [1, '7'], [0, 'maj7']]],
    [4, 'Imaj7 – VI7 – ii7 – V7', [[0, 'maj7'], [9, '7'], [2, 'm7'], [7, '7']]],
    [4, 'I7 – IV7 – I7 – V7', [[0, '7'], [5, '7'], [0, '7'], [7, '7']]],
    [4, 'iiø7 – V7 – i7 (minor)', [[2, 'm7b5'], [7, '7'], [0, 'm7']]]
  ];

  const MODES = [
    {
      id: 'direction', title: 'Higher or lower', blurb: 'Two notes play. Is the second one higher or lower? The gaps shrink as you level up.',
      levels: ['Wide gaps', 'Medium gaps', 'Close gaps', 'Semitones and tones'],
      make: function (level) {
        const g = [[7, 12], [3, 6], [1, 2], [1, 2]][level - 1];
        const gap = g[0] + rnd(g[1] - g[0] + 1);
        const base = 55 + rnd(18), up = Math.random() < 0.5;
        const b = up ? base + gap : base - gap;
        return {
          choices: ['Higher', 'Lower'], answer: up ? 'Higher' : 'Lower',
          seq: [{ midis: [base], beats: 1 }, { midis: [b], beats: 1.5 }], bpm: 80,
          info: 'The second note was a ' + M.INTERVALS[gap].n.toLowerCase() + (up ? ' higher.' : ' lower.'),
          marks: (function () { const o = {}; o[base] = 'root'; o[b] = 'guide'; return o; })()
        };
      }
    },
    {
      id: 'intervals', title: 'Intervals', blurb: 'Name the distance between two notes. Use a song you know to anchor each one.',
      levels: ['Thirds, fifths, octave', 'Seconds to sixths', 'All within the octave', 'Including ninths'],
      options: [{ key: 'style', label: 'Style', def: 'asc', values: [['asc', 'Ascending'], ['desc', 'Descending'], ['harm', 'Together'], ['mixed', 'Mixed']] }],
      make: function (level, o) {
        const sets = [[3, 4, 7, 12], [2, 3, 4, 5, 7, 9, 12], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]];
        const set = sets[level - 1], s = pick(set);
        const st = o.style === 'mixed' ? pick(['asc', 'desc', 'harm']) : o.style;
        const low = (s > 12 ? 48 : 50) + rnd(14), high = low + s;
        const seq = st === 'asc' ? [{ midis: [low], beats: 1 }, { midis: [high], beats: 1.5 }] : st === 'desc' ? [{ midis: [high], beats: 1 }, { midis: [low], beats: 1.5 }] : [{ midis: [low, high], beats: 2.5 }];
        const iv = M.INTERVALS[s];
        return {
          choices: set.map(function (x) { return M.INTERVALS[x].n; }), answer: iv.n, seq: seq, bpm: 80,
          info: iv.n + ', ' + s + ' semitones.' + (st === 'asc' && M.SONGS[s] ? ' Hook: ' + M.SONGS[s] + '.' : ''),
          marks: (function () { const m = {}; m[low] = 'root'; m[high] = 'guide'; return m; })()
        };
      }
    },
    {
      id: 'triads', title: 'Triad quality', blurb: 'Major, minor, diminished or augmented? Listen to the colour, not the notes.',
      levels: ['Major or minor', 'Add diminished', 'Add augmented', 'Inversions too'],
      options: [{ key: 'style', label: 'Style', def: 'both', values: [['both', 'Arpeggio then chord'], ['block', 'Chord only'], ['arp', 'Arpeggio only']] }],
      make: function (level, o) {
        const quals = [['maj', 'min'], ['maj', 'min', 'dim'], ['maj', 'min', 'dim', 'aug'], ['maj', 'min', 'dim', 'aug']][level - 1];
        const q = pick(quals), c = chordAt(rnd(12), q);
        let mids = c.midis.slice();
        if (level === 4) for (let i = rnd(3); i > 0; i--) mids.push(mids.shift() + 12);
        const seq = [];
        if (o.style !== 'block') mids.forEach(function (m) { seq.push({ midis: [m], beats: 0.5 }); });
        if (o.style !== 'arp') seq.push({ midis: mids, beats: 2 });
        return {
          choices: quals.map(function (x) { return TRI_NAMES[x]; }), answer: TRI_NAMES[q], seq: seq, bpm: 100,
          info: M.pretty(c.root) + ' ' + TRI_NAMES[q].toLowerCase() + ': ' + c.names.map(M.pretty).join(' '),
          marks: (function () { const m = {}; mids.forEach(function (x, i) { m[x] = 'hint'; }); return m; })()
        };
      }
    },
    {
      id: 'sevenths', title: 'Seventh chords', blurb: 'The core sounds of jazz harmony. Learn to recognise each type of seventh chord by its colour.',
      levels: ['maj7, 7, m7', 'Add half-diminished', 'Add dim7 and m(maj7)', 'Open voicings'],
      options: [{ key: 'style', label: 'Style', def: 'both', values: [['both', 'Arpeggio then chord'], ['block', 'Chord only'], ['arp', 'Arpeggio only']] }],
      make: function (level, o) {
        const sets = [['maj7', '7', 'm7'], ['maj7', '7', 'm7', 'm7b5'], ['maj7', '7', 'm7', 'm7b5', 'dim7', 'mMaj7'], ['maj7', '7', 'm7', 'm7b5', 'dim7', 'mMaj7']];
        const set = sets[level - 1], q = pick(set), c = chordAt(rnd(12), q);
        let mids = c.midis.slice();
        if (level === 4) { mids[0] -= 12; mids[1] += 12; mids.sort(function (a, b) { return a - b; }); }
        const seq = [];
        if (o.style !== 'block') mids.forEach(function (m) { seq.push({ midis: [m], beats: 0.5 }); });
        if (o.style !== 'arp') seq.push({ midis: mids, beats: 2.5 });
        return {
          choices: set.map(function (x) { return SEV_NAMES[x]; }), answer: SEV_NAMES[q], seq: seq, bpm: 100,
          info: M.prettySym(c.root + M.CHORDS[q].sym) + ' is ' + SEV_NAMES[q].toLowerCase() + ': ' + c.names.map(M.pretty).join(' '),
          marks: (function () { const m = {}; mids.forEach(function (x) { m[x] = 'hint'; }); return m; })()
        };
      }
    },
    {
      id: 'scales', title: 'Scales and modes', blurb: 'A scale plays up and back down. Describe its colour: bright, dark, exotic.',
      levels: ['Major or minor', 'Three kinds of minor', 'The common modes', 'Jazz scales'],
      make: function (level) {
        const sets = [['major', 'minor'], ['major', 'minor', 'harmonic', 'melodic'], ['major', 'minor', 'dorian', 'mixolydian', 'lydian', 'phrygian'], ['dorian', 'mixolydian', 'lydian', 'phrygian', 'locrian', 'harmonic', 'melodic', 'altered', 'wholetone', 'halfwhole', 'lydiandom', 'blues']];
        const set = sets[level - 1], k = pick(set), pc = rnd(12);
        const rm = 55 + pc;
        const up = M.scaleMidis(rm, k, true);
        const seq = up.concat(up.slice(0, -1).reverse()).map(function (m) { return { midis: [m], beats: 1 }; });
        return {
          choices: set.map(function (x) { return SC_LABEL[x]; }), answer: SC_LABEL[k], seq: seq, bpm: 170,
          info: M.pretty(M.pcName(pc, false)) + ' ' + SC_LABEL[k].toLowerCase() + ': ' + M.scaleNames(M.pcName(pc, false), k).map(M.pretty).join(' '),
          marks: (function () { const m = {}; up.forEach(function (x, i) { m[x] = i === 0 ? 'root' : 'hint'; }); return m; })()
        };
      }
    },
    {
      id: 'degrees', title: 'Scale degrees in a key', blurb: 'A cadence sets the key, then one note plays. Which degree of the scale is it?',
      levels: ['1, 3 and 5', 'All seven scale notes', 'All twelve notes', 'Minor key, all twelve'],
      make: function (level) {
        const minor = level === 4, pc = rnd(12);
        const sets = [[0, 4, 7], [0, 2, 4, 5, 7, 9, 11], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]];
        const set = sets[level - 1], semi = pick(set);
        const tonic = 60 + (pc > 6 ? pc - 12 : pc);
        const prog = minor ? [[0, 'min'], [5, 'min'], [7, 'maj'], [0, 'min']] : [[0, 'maj'], [5, 'maj'], [7, 'maj'], [0, 'maj']];
        let prev = null;
        const seq = prog.map(function (p) {
          const c = chordAt((pc + p[0]) % 12, p[1]);
          prev = closeVoicing(prev, c.midis);
          return { midis: prev.slice(), beats: 1.5 };
        });
        seq.push({ midis: [], beats: 1 });
        const target = tonic + semi;
        seq.push({ midis: [target], beats: 3 });
        const rootName = M.pcName(pc, false);
        const tname = M.pcName(pc + semi, M.useSharps(rootName));
        return {
          choices: set.map(function (s) { return DEG[s]; }), answer: DEG[semi], seq: seq, bpm: 100,
          onlyNote: [{ midis: [target], beats: 3 }],
          info: 'It was degree ' + DEG[semi] + '. In ' + M.pretty(rootName) + (minor ? ' minor' : ' major') + ' that is ' + M.pretty(tname) + '.',
          marks: (function () { const m = {}; m[tonic] = 'root'; m[target] = 'guide'; return m; })()
        };
      }
    },
    {
      id: 'progressions', title: 'Chord progressions', blurb: 'Hear four chords, name the progression. Later levels use jazz harmony.',
      levels: ['Pop and folk', 'More pop', 'Jazz sevenths', 'Substitutions and blues'],
      make: function (level) {
        const set = PROGS.filter(function (p) { return p[0] <= level; });
        const p = pick(set), pc = rnd(12);
        let prev = null;
        const seq = [];
        p[2].forEach(function (c) {
          const cp = (pc + c[0]) % 12, ch = chordAt(cp, c[1]);
          prev = closeVoicing(prev, ch.midis);
          const bassM = M.rootMidiNear(cp, 38);
          seq.push({ midis: prev.concat([bassM]), beats: 2 });
        });
        seq[seq.length - 1].beats = 3;
        return {
          choices: set.map(function (x) { return x[1]; }), answer: p[1], seq: seq, bpm: 84,
          info: 'It was ' + p[1] + ' in ' + M.pretty(M.pcName(pc, false)) + '. Chords: ' + p[2].map(function (c) { return M.prettySym(M.pcName(pc + c[0], false) + M.CHORDS[c[1]].sym); }).join('  '),
          marks: {}
        };
      }
    }
  ];

  function modeById(id) { return MODES.filter(function (m) { return m.id === id; })[0]; }

  function stats(id) {
    const s = PP.store.s;
    s.ear[id] = s.ear[id] || { n: 0, ok: 0, best: 0, level: 1 };
    return s.ear[id];
  }

  // ------- views -------
  function indexView(root) {
    root.appendChild(h('header', { class: 'page-head' }, h('p', { class: 'eyebrow', text: 'Ear training' }), h('h1', { text: 'Train your ear' }),
      h('p', { class: 'lead', text: 'Eight listening games from two-note comparisons to jazz progressions. Ten minutes a day works better than an hour once a week.' })));
    const grid = h('div', { class: 'cards' });
    MODES.concat([{ id: 'echo', title: 'Melody echo', blurb: 'Listen to a short melody and play it back on the keyboard. This links hearing to your hands.', levels: ['3 notes in C position', '4 notes in C major', '5 notes in any key', '6 notes with blue notes'] }]).forEach(function (m) {
      const st = stats(m.id);
      const acc = st.n ? Math.round(st.ok / st.n * 100) + '% of ' + st.n : 'Not started';
      grid.appendChild(h('a', { class: 'card link', href: '#ear-' + m.id },
        h('h3', { text: m.title }), h('p', { text: m.blurb }),
        h('div', { class: 'meta' }, h('span', { text: 'Level ' + st.level }), h('span', { text: acc }))));
    });
    root.appendChild(grid);
    root.appendChild(h('h2', { text: 'With a microphone' }));
    const rs = stats('rhythm');
    root.appendChild(h('div', { class: 'cards' },
      h('a', { class: 'card link', href: '#ear-tuner' }, h('h3', { text: 'Tuner' }), h('p', { text: 'Sing or play a note and see its name and how many cents sharp or flat it is.' }),
        h('div', { class: 'meta' }, h('span', { text: 'Uses the mic' }))),
      h('a', { class: 'card link', href: '#ear-rhythm' }, h('h3', { text: 'Rhythm check' }), h('p', { text: 'Clap or play along to a count-in, straight or swung. See how early or late each hit was.' }),
        h('div', { class: 'meta' }, h('span', { text: 'Uses the mic' }), h('span', { text: rs.n ? rs.ok + ' good of ' + rs.n + ' takes' : 'Not started' })))));
    root.appendChild(h('h2', { text: 'Reading' }));
    root.appendChild(h('div', { class: 'cards' },
      h('a', { class: 'card link', href: '#read-notes' }, h('h3', { text: 'Note reader' }), h('p', { text: 'See a note on the staff, play it. Weak notes come back more often.' })),
      h('a', { class: 'card link', href: '#read-rhythm' }, h('h3', { text: 'Rhythm reader' }), h('p', { text: 'Read a rhythm, then tap it back after a count-in.' }))));
    root.appendChild(h('p', { class: 'small muted', text: PP.mic.PRIVACY }));
    root.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'A ten-minute routine' }),
      h('ol', {}, h('li', { text: 'Two minutes: higher or lower, or intervals at your current level.' }), h('li', { text: 'Three minutes: chord quality (triads at first, then sevenths).' }),
        h('li', { text: 'Three minutes: scale degrees or progressions.' }), h('li', { text: 'Two minutes: melody echo. Play back something you just heard.' }))));
  }

  function modeView(root, id, cleanup) {
    if (id === 'echo') return echoView(root, cleanup);
    if (id === 'tuner') return tunerView(root, cleanup);
    if (id === 'rhythm') return rhythmView(root, cleanup);
    const mode = modeById(id);
    if (!mode) { root.appendChild(h('p', { text: 'Unknown ear training mode.' })); return; }
    const st = stats(id);
    const opts = {};
    (mode.options || []).forEach(function (o) { opts[o.key] = o.def; });
    let q = null, answered = false, session = { n: 0, ok: 0, streak: 0 }, recent = [];
    const kb = PP.Keyboard({ lo: 48, hi: 84 });
    const status = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const choices = h('div', { class: 'choices' });
    const nextBtn = PP.btn('Next', function () { next(); }, 'primary');
    const replay = PP.btn('Replay', function () { playQ(); });
    const noteOnly = PP.btn('Hear just the note', function () { PP.audio.stopAll(); PP.audio.playSeq(q.onlyNote, q.bpm); });
    const tip = h('p', { class: 'small muted' });
    const statLine = h('div', { class: 'stats small' });
    const levelUp = h('div', { class: 'levelup' });
    nextBtn.disabled = true;

    function renderStats() {
      statLine.textContent = 'Session ' + session.ok + ' of ' + session.n + (session.streak > 1 ? ' · streak ' + session.streak : '') + '  |  All time ' + (st.n ? Math.round(st.ok / st.n * 100) : 0) + '% of ' + st.n;
    }
    function playQ() { PP.audio.stopAll(); PP.audio.playSeq(q.seq.filter(function (x) { return x.midis; }), q.bpm); }
    function next() {
      q = mode.make(st.level, opts);
      answered = false; nextBtn.disabled = true; status.textContent = 'Listen, then choose.'; status.className = 'feedback';
      tip.textContent = ''; kb.setMarks({}); levelUp.innerHTML = '';
      noteOnly.hidden = !q.onlyNote;
      choices.innerHTML = '';
      q.choices.forEach(function (c) {
        const b = h('button', { class: 'btn choice', type: 'button', text: c, onclick: function () { choose(c, b); } });
        choices.appendChild(b);
      });
      playQ();
    }
    function choose(c, b) {
      if (!q) return;
      if (answered) return;
      answered = true;
      const ok = c === q.answer;
      st.n++; session.n++;
      if (ok) { st.ok++; session.ok++; session.streak++; st.best = Math.max(st.best, session.streak); } else session.streak = 0;
      recent.push(ok ? 1 : 0); if (recent.length > 10) recent.shift();
      PP.store.save();
      Array.prototype.forEach.call(choices.children, function (x) {
        x.disabled = true;
        if (x.textContent === q.answer) x.classList.add('right');
      });
      if (!ok) b.classList.add('wrong');
      status.textContent = (ok ? 'Correct. ' : 'Not quite. ') + q.info;
      status.className = 'feedback ' + (ok ? 'good' : 'bad');
      kb.setMarks(q.marks);
      nextBtn.disabled = false; nextBtn.focus();
      renderStats();
      if (recent.length === 10 && recent.reduce(function (a, b) { return a + b; }, 0) >= 9 && st.level < mode.levels.length) {
        levelUp.innerHTML = '';
        levelUp.appendChild(h('span', { text: '9 of the last 10 right. Ready for level ' + (st.level + 1) + '?  ' }));
        levelUp.appendChild(PP.btn('Level up', function () { st.level++; PP.store.save(); recent = []; levelSel.value = st.level; next(); }));
      }
    }
    const levelSel = h('select', { id: 'ear-level' }, mode.levels.map(function (l, i) { const o = h('option', { value: i + 1, text: (i + 1) + '. ' + l }); if (i + 1 === st.level) o.selected = true; return o; }));
    levelSel.addEventListener('change', function () { st.level = +levelSel.value; PP.store.save(); recent = []; if (q) next(); });
    const controls = h('div', { class: 'controls' }, h('div', { class: 'field' }, h('label', { for: 'ear-level', text: 'Level' }), levelSel));
    (mode.options || []).forEach(function (o) {
      controls.appendChild(PP.select(o.label, o.values, o.def, function (v) { opts[o.key] = v; if (q) next(); }));
    });
    const startBtn = PP.btn('Start listening', function () { startBtn.hidden = true; stage.hidden = false; next(); }, 'primary big');
    const stage = h('div', { class: 'ear-stage', hidden: true }, h('div', { class: 'controls' }, replay, noteOnly, nextBtn), status, choices, levelUp, tip, kb.el);
    root.appendChild(h('header', { class: 'page-head' }, h('a', { class: 'crumb', href: '#ear', text: 'Ear training' }), h('h1', { text: mode.title }), h('p', { class: 'lead', text: mode.blurb })));
    root.appendChild(h('section', { class: 'panel' }, controls, startBtn, stage, statLine));
    root.appendChild(h('p', { class: 'small muted', text: 'Shortcuts: Space replays, Enter goes to the next question.' }));
    renderStats();
    function onKey(e) {
      if (!q || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.code === 'Space') { e.preventDefault(); playQ(); }
      if (e.key === 'Enter' && answered) { e.preventDefault(); next(); }
    }
    document.addEventListener('keydown', onKey);
    cleanup.push(function () { document.removeEventListener('keydown', onKey); });
    kb.scrollToMiddle();
  }

  // ---- melody echo ----
  function echoView(root, cleanup) {
    const st = stats('echo');
    const LEVELS = ['3 notes in C position', '4 notes in C major', '5 notes in any key', '6 notes with blue notes'];
    let melody = null, played = [];
    const tracker = PP.mic.NoteTracker({ hold: 4, gap: 3 }), det = PP.mic.OnsetDetector({ floor: 0.02, ratio: 2 });
    const kb = PP.Keyboard({ lo: 60, hi: 84, labels: 'c' });
    const status = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const chips = h('div', { class: 'chips' });
    const stat = h('div', { class: 'small muted' });
    const MAJ = [0, 2, 4, 5, 7, 9, 11], BLUE = [0, 2, 3, 4, 5, 6, 7, 9, 10];
    function make() {
      const level = st.level;
      const pc = level >= 3 ? rnd(12) : 0;
      const base = 60 + pc;
      const scale = level === 4 ? BLUE : level === 1 ? [0, 2, 4, 5, 7] : MAJ;
      const len = [3, 4, 5, 6][level - 1];
      let idx = level >= 3 ? rnd(Math.min(3, scale.length)) : 0;
      const notes = [base + scale[idx]];
      while (notes.length < len) {
        let step = pick([-2, -1, -1, 1, 1, 2]);
        let ni = idx + step;
        if (ni < 0 || ni >= scale.length) ni = idx - step;
        if (ni < 0 || ni >= scale.length) ni = idx;
        idx = ni; notes.push(base + scale[idx]);
      }
      melody = { notes: notes, pc: pc, tonic: base };
      played = []; renderChips();
      const hint = level <= 2 ? 'It starts on C.' : level === 3 ? 'The first note is marked on the keyboard.' : 'You hear the key note first.';
      status.textContent = hint + ' Listen, then play it back.'; status.className = 'feedback';
      kb.setMarks(level === 3 ? (function () { const o = {}; o[notes[0]] = 'hint'; return o; })() : {});
      playMel();
    }
    function playMel() {
      PP.audio.stopAll();
      const seq = [];
      if (st.level === 4) { seq.push({ midis: [melody.tonic], beats: 1 }); seq.push({ midis: [], beats: 0.5 }); }
      melody.notes.forEach(function (m) { seq.push({ midis: [m], beats: 1 }); });
      const hd = PP.audio.playSeq(seq, 90);
      // Ignore the mic while the melody plays, so the speakers are not taken for the player.
      if (hd && hd.end) PP.mic.mute(hd.end - PP.audio.ensure().currentTime + 0.3);
      tracker.reset();
    }
    function renderChips() {
      chips.innerHTML = '';
      for (let i = 0; i < melody.notes.length; i++) {
        const p = played[i];
        const cls = p === undefined ? 'chip empty' : (p % 12 === melody.notes[i] % 12 ? 'chip ok' : 'chip no');
        chips.appendChild(h('span', { class: cls, text: p === undefined ? '·' : M.pcName(p, false) }));
      }
    }
    function submitNote(m) {
      if (!melody || played.length >= melody.notes.length) return;
      played.push(m); renderChips();
      if (played.length === melody.notes.length) {
        const right = played.every(function (p, i) { return p % 12 === melody.notes[i] % 12; });
        st.n++; if (right) st.ok++;
        PP.store.save();
        status.textContent = right ? 'Correct. That is ' + melody.notes.map(function (n) { return M.pcName(n, false); }).join(' ') + '.' : 'Not this time. It was ' + melody.notes.map(function (n) { return M.pcName(n, false); }).join(' ') + '.';
        status.className = 'feedback ' + (right ? 'good' : 'bad');
        const o = {}; melody.notes.forEach(function (n) { o[n] = 'guide'; }); kb.setMarks(o);
        stat.textContent = 'All time: ' + st.ok + ' of ' + st.n;
      }
    }
    kb.onNote = submitNote;
    const mic = PP.mic.toggle('Listen to me', function (fr) {
      const atk = det.feed(fr.level, fr.t);
      const m = tracker.feed(fr.stable, atk);
      if (m !== null) { kb.flash([m], 300); submitNote(m); }
    }, cleanup);
    const levelSel = h('select', { id: 'echo-level' }, LEVELS.map(function (l, i) { const o = h('option', { value: i + 1, text: (i + 1) + '. ' + l }); if (i + 1 === st.level) o.selected = true; return o; }));
    levelSel.addEventListener('change', function () { st.level = +levelSel.value; PP.store.save(); if (melody) make(); });
    const body = h('div', { class: 'ear-stage', hidden: true },
      h('div', { class: 'controls' }, PP.btn('Replay', function () { playMel(); }), PP.btn('Clear my notes', function () { played = []; renderChips(); status.textContent = 'Play it again.'; status.className = 'feedback'; kb.setMarks({}); }), PP.btn('New melody', make, 'primary'), mic.el),
      h('p', { class: 'small muted', text: 'Listen to me: play on a real piano and the mic hears the notes. ' + PP.mic.ACCURACY + ' ' + PP.mic.PRIVACY }),
      status, chips, kb.el);
    const start = PP.btn('Start', function () { start.hidden = true; body.hidden = false; make(); }, 'primary big');
    root.appendChild(h('header', { class: 'page-head' }, h('a', { class: 'crumb', href: '#ear', text: 'Ear training' }), h('h1', { text: 'Melody echo' }),
      h('p', { class: 'lead', text: 'Listen to a short melody and play it back. The keys, a keyboard or a touchscreen all work. Only the note names count, not the octave.' })));
    root.appendChild(h('section', { class: 'panel' }, h('div', { class: 'controls' }, h('div', { class: 'field' }, h('label', { for: 'echo-level', text: 'Level' }), levelSel)), start, body, stat));
    stat.textContent = st.n ? 'All time: ' + st.ok + ' of ' + st.n : '';
    cleanup.push(function () { kb.onNote = null; });
  }

  function micHead(root, title, lead) {
    root.appendChild(h('header', { class: 'page-head' }, h('a', { class: 'crumb', href: '#ear', text: 'Ear training' }), h('h1', { text: title }),
      h('p', { class: 'lead', text: lead })));
  }

  // ---- tuner ----
  function tunerView(root, cleanup) {
    const name = h('div', { class: 'tuner-note', text: '–' });
    const off = h('div', { class: 'tuner-cents', text: 'Play or sing a note' });
    const needle = h('span', { class: 'tuner-needle' });
    const meter = h('div', { class: 'tuner-meter', role: 'meter', 'aria-label': 'Cents sharp or flat', 'aria-valuemin': '-50', 'aria-valuemax': '50', 'aria-valuenow': '0' },
      h('span', { class: 'tuner-zone' }), h('span', { class: 'tuner-mid' }), needle);
    const hz = h('div', { class: 'small muted tuner-hz', text: '' });
    const box = h('div', { class: 'tuner idle' }, name, meter,
      h('div', { class: 'tuner-scale small muted' }, h('span', { text: '−50 flat' }), h('span', { text: '0' }), h('span', { text: 'sharp +50' })), off, hz);
    let cur = null, cents = 0, lastT = 0;
    const mic = PP.mic.toggle('Start the tuner', function (fr) {
      if (fr.midi === null) {
        if (fr.t - lastT > 0.6) box.classList.add('idle');
        return;
      }
      lastT = fr.t;
      const n = PP.mic.nearest(fr.freq);
      cents = n.midi === cur ? cents * 0.7 + n.cents * 0.3 : n.cents; // smooth while the note holds
      cur = n.midi;
      const c = Math.round(cents);
      box.classList.remove('idle');
      box.classList.toggle('in-tune', Math.abs(c) <= 5);
      name.textContent = M.pcName(cur, false) + (Math.floor(cur / 12) - 1);
      off.textContent = Math.abs(c) <= 5 ? 'In tune (' + (c > 0 ? '+' : '') + c + ' cents)' : Math.abs(c) + ' cents ' + (c > 0 ? 'sharp' : 'flat');
      needle.style.left = (50 + Math.max(-50, Math.min(50, c))) + '%';
      meter.setAttribute('aria-valuenow', String(c));
      hz.textContent = fr.freq.toFixed(1) + ' Hz';
    }, cleanup, function (on) { if (!on) box.classList.add('idle'); });
    micHead(root, 'Tuner', 'Sing or play one note at a time. The name is the nearest note; the needle shows how far off it is, in cents (100 cents is a half step).');
    root.appendChild(h('section', { class: 'panel' }, h('div', { class: 'controls' }, mic.el), box,
      h('p', { class: 'small muted', text: PP.mic.PRIVACY })));
  }

  // ---- rhythm check ----
  function rhythmView(root, cleanup) {
    const st = stats('rhythm');
    const opt = { bpm: '90', sub: '1', feel: 'straight', clicks: 'count' };
    const BEATS = 8;
    let running = false, taking = null, timer = 0;
    const det = PP.mic.OnsetDetector({ floor: 0.03, ratio: 2.5, refractory: 0.08 });
    const status = h('div', { class: 'feedback', 'aria-live': 'polite', text: 'Turn on the mic, then start a take.' });
    const chips = h('div', { class: 'chips' });
    const summary = h('div', { class: 'small' });
    const total = h('div', { class: 'small muted' });
    const go = PP.btn('Start a take', run, 'primary');
    go.disabled = true;
    const mic = PP.mic.toggle('Turn on the mic', function (fr) {
      const atk = det.feed(fr.level, fr.t);
      if (taking && atk && !fr.muted) taking.push(fr.t);
    }, cleanup, function (on) { go.disabled = !on || running; });
    function sel(key, label, items) { return PP.select(label, items, opt[key], function (v) { opt[key] = v; }); }
    function renderTotal() { total.textContent = st.n ? 'All time: ' + st.ok + ' good takes of ' + st.n : ''; }

    function run() {
      const ctx = PP.audio.ensure();
      PP.audio.stopAll();
      running = true; go.disabled = true; chips.innerHTML = ''; summary.textContent = '';
      const spb = 60 / +opt.bpm, sub = +opt.sub, swing = opt.feel === 'swing';
      const t0 = ctx.currentTime + 0.2;
      for (let i = 0; i < 4; i++) PP.audio.click(t0 + i * spb, i === 0);
      const start = t0 + 4 * spb;
      if (opt.clicks === 'all') for (let i = 0; i < BEATS; i++) PP.audio.click(start + i * spb, i % 4 === 0);
      // Ignore the count-in clicks. With clicks all the way, headphones keep them out of the mic.
      PP.mic.mute(start - ctx.currentTime - 0.08);
      taking = [];
      status.className = 'feedback';
      status.textContent = 'Count-in: 1, 2, 3, 4. Then play ' + (sub === 2 ? 'eighth notes' : 'quarter notes') + ' for two bars.';
      const grid = PP.mic.rhythmGrid(start, spb, BEATS, sub, swing);
      const end = start + BEATS * spb + 0.25;
      timer = setTimeout(function () { finish(grid, spb, sub, swing, ctx); }, (end - ctx.currentTime) * 1000);
    }
    function finish(grid, spb, sub, swing, ctx) {
      if (!taking) return;
      // Sound leaves the speakers a little after it is scheduled; take that off.
      const lat = ctx.outputLatency || ctx.baseLatency || 0;
      const hits = taking.map(function (t) { return t - lat; });
      taking = null; running = false; go.disabled = !mic.on;
      const gap = spb / sub * (swing && sub === 2 ? 2 / 3 : 1);
      const r = PP.mic.scoreRhythm(hits, grid, Math.min(0.09, gap * 0.4));
      r.results.forEach(function (x) {
        if (x.offset === null) { chips.appendChild(h('span', { class: 'chip no', text: 'miss' })); return; }
        const ms = Math.round(x.offset * 1000);
        chips.appendChild(h('span', { class: Math.abs(ms) <= 40 ? 'chip ok' : 'chip', text: (ms > 0 ? '+' : '') + ms }));
      });
      const good = r.hits >= grid.length * 0.8 && r.spread < 0.035;
      st.n++; if (good) st.ok++; PP.store.save(); renderTotal();
      const meanMs = Math.round(r.mean * 1000);
      if (!r.hits) {
        status.className = 'feedback bad';
        status.textContent = hits.length ? 'None of your hits landed near the beat. Try a slower tempo.' : 'Nothing heard. Play louder or move closer to the mic.';
      } else {
        status.className = 'feedback ' + (good ? 'good' : 'bad');
        status.textContent = (good ? 'Steady. ' : 'Keep at it. ') + r.hits + ' of ' + grid.length + ' on the beat' + (r.misses ? ', ' + r.misses + ' missed' : '') + (r.extras ? ', ' + r.extras + ' extra' : '') + '.';
        summary.textContent = 'On average ' + (Math.abs(meanMs) <= 10 ? 'right on time' : Math.abs(meanMs) + ' ms ' + (meanMs > 0 ? 'late' : 'early')) + ' · spread ' + Math.round(r.spread * 1000) + ' ms (under 35 is steady)';
      }
    }
    cleanup.push(function () { clearTimeout(timer); taking = null; });

    micHead(root, 'Rhythm check', 'After a four-click count-in, clap or play the beat for two bars. Each chip shows how early (−) or late (+) a hit was, in milliseconds.');
    root.appendChild(h('section', { class: 'panel' },
      h('div', { class: 'controls' },
        sel('bpm', 'Tempo', [['60', '60 bpm'], ['90', '90 bpm'], ['120', '120 bpm'], ['160', '160 bpm']]),
        sel('sub', 'Notes', [['1', 'Quarters'], ['2', 'Eighths']]),
        sel('feel', 'Feel', [['straight', 'Straight'], ['swing', 'Swing']]),
        sel('clicks', 'Clicks', [['count', 'Count-in only'], ['all', 'All the way (use headphones)']])),
      h('div', { class: 'controls' }, mic.el, go),
      status, chips, summary, total,
      h('p', { class: 'small muted', text: 'Swing puts the second eighth two thirds through the beat. Short, sharp sounds (claps, staccato notes) are timed best. ' + PP.mic.PRIVACY })));
    renderTotal();
  }

  PP.ear = { MODES: MODES, indexView: indexView, modeView: modeView };
})(window.PP);
