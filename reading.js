/* reading.js: staff reading trainers (notes, intervals, chords, rhythm tap-back). Nothing is locked; levels are a choice. */
window.PP = window.PP || {};
(function (PP) {
  const M = PP.music, h = PP.h;
  const rnd = function (n) { return Math.floor(Math.random() * n); };
  const pick = function (a) { return a[rnd(a.length)]; };
  const shuffle = function (a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); const t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];

  function stats(id) {
    const s = PP.store.s;
    s.reading = s.reading || {};
    s.reading[id] = s.reading[id] || { n: 0, ok: 0, best: 0, level: 1 };
    return s.reading[id];
  }
  function accText(st) { return st.n ? Math.round(st.ok / st.n * 100) + '% of ' + st.n : 'Not started'; }

  // Naturals from lo to hi inclusive, e.g. range('C4','G5').
  function naturals(lo, hi) {
    const a = M.parseName(lo), b = M.parseName(hi), out = [];
    for (let o = a.oct; o <= b.oct; o++) LETTERS.forEach(function (L) {
      const p = M.parseName(L + o);
      if (p.midi >= a.midi && p.midi <= b.midi) out.push(L + o);
    });
    return out;
  }
  function withAccidentals(list) {
    const out = [];
    list.forEach(function (n) {
      const L = n[0], o = n.slice(1);
      if ('CDFGA'.indexOf(L) >= 0) out.push(L + '#' + o);
      if ('DEGAB'.indexOf(L) >= 0) out.push(L + 'b' + o);
    });
    return out;
  }
  // Give each spelled pitch-class name an octave so the notes climb from a starting octave.
  function stackUp(names, oct) {
    let prev = -1;
    return names.map(function (n) {
      const li = LETTERS.indexOf(n[0]);
      if (prev >= 0 && li <= prev) oct++;
      prev = li;
      return n + oct;
    });
  }

  /* ---------- Shared session scaffolding ---------- */
  function Session(id, levels, root, cleanup) {
    const st = stats(id);
    if (st.level > levels.length) st.level = levels.length;
    let session = 0, sessionOk = 0, streak = 0, recent = [];
    const statLine = h('div', { class: 'stats small' });
    const levelUp = h('div', { class: 'levelup' });
    function show() {
      statLine.textContent = 'Session ' + sessionOk + ' of ' + session + ' · streak ' + streak + ' | All time ' + accText(st);
    }
    function record(ok) {
      session++; st.n++; recent.push(ok); if (recent.length > 10) recent.shift();
      if (ok) { sessionOk++; st.ok++; streak++; if (streak > st.best) st.best = streak; } else streak = 0;
      PP.store.save(); show();
      levelUp.textContent = '';
      if (recent.length >= 10 && recent.filter(Boolean).length >= 9 && st.level < levels.length) {
        levelUp.append(h('span', { text: '9 of the last 10 right. Ready for level ' + (st.level + 1) + '? ' }),
          PP.btn('Level up', function () { setLevel(st.level + 1); }, 'small'));
      }
    }
    const sel = PP.select('Level', levels.map(function (l, i) { return [String(i + 1), (i + 1) + '. ' + l]; }), String(st.level), function (v) { setLevel(+v); });
    let onLevel = null;
    function setLevel(n) {
      st.level = n; PP.store.save(); recent = []; levelUp.textContent = '';
      const s = sel.querySelector ? sel.querySelector('select') : null;
      if (s) s.value = String(n);
      if (onLevel) onLevel();
    }
    show();
    return { st: st, statLine: statLine, levelUp: levelUp, sel: sel, record: record, onLevel: function (fn) { onLevel = fn; } };
  }

  function head(title, lead) {
    return h('header', { class: 'page-head' },
      h('a', { class: 'crumb', href: '#read', text: 'Reading' }),
      h('h1', { text: title }), h('p', { class: 'lead', text: lead }));
  }

  /* ---------- Note reader ---------- */
  const NOTE_LEVELS = ['Treble clef, C4 to G5', 'Bass clef, G2 to C4', 'Ledger lines', 'Sharps and flats', 'Key signatures', 'Grand staff mix'];
  const MAJOR_KEYS = ['G', 'D', 'A', 'E', 'B', 'F#', 'F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb'];
  function noteQuestion(level) {
    const T = naturals('C4', 'G5'), B = naturals('G2', 'C4');
    if (level === 1) return { pool: T.map(function (n) { return { name: n, clef: 'treble' }; }) };
    if (level === 2) return { pool: B.map(function (n) { return { name: n, clef: 'bass' }; }) };
    if (level === 3) return { pool: ['A3', 'B3', 'C4', 'A5', 'B5', 'C6'].map(function (n) { return { name: n, clef: 'treble' }; })
      .concat(['C2', 'D2', 'E2', 'F2', 'C4', 'D4', 'E4'].map(function (n) { return { name: n, clef: 'bass' }; })) };
    if (level === 4) return { pool: withAccidentals(T).map(function (n) { return { name: n, clef: 'treble' }; })
      .concat(withAccidentals(B).map(function (n) { return { name: n, clef: 'bass' }; })) };
    if (level === 5) {
      const pool = [];
      MAJOR_KEYS.forEach(function (k) {
        const sc = M.scaleNames(k, 'major');
        sc.forEach(function (n) {
          [4, 5].forEach(function (o) { const nm = n + o; const p = M.parseName(nm); if (p && p.midi >= 60 && p.midi <= 79) pool.push({ name: nm, clef: 'treble', key: k }); });
          [2, 3].forEach(function (o) { const nm = n + o; const p = M.parseName(nm); if (p && p.midi >= 43 && p.midi <= 60) pool.push({ name: nm, clef: 'bass', key: k }); });
        });
      });
      return { pool: pool };
    }
    const all = naturals('C2', 'C6');
    return { pool: all.concat(withAccidentals(naturals('E2', 'A5'))).map(function (n) { return { name: n, clef: 'grand' }; }) };
  }

  function noteView(root, cleanup) {
    const S = Session('notes', NOTE_LEVELS, root, cleanup);
    const s = PP.store.s; s.reading.notes = s.reading.notes || {};
    const notes = s.reading.notes;
    let q = null, last = '', answered = false, advanceT = 0;
    const staffBox = h('div', { class: 'read-staff' });
    const status = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const keyLine = h('p', { class: 'small muted' });
    const kb = PP.Keyboard({ lo: 36, hi: 84 });
    const exact = h('input', { type: 'checkbox', id: 'read-exact' });
    const nextBtn = PP.btn('Next', next, 'primary'); nextBtn.disabled = true;

    function weight(item) {
      const r = notes[item.name];
      if (!r) return 2;
      const miss = r.n ? 1 - r.ok / r.n : 0;
      return 1 + 3 * miss + (r.n < 3 ? 1 : 0);
    }
    function next() {
      clearTimeout(advanceT);
      const pool = noteQuestion(S.st.level).pool.filter(function (x) { return x.name !== last; });
      const ws = pool.map(weight), tot = ws.reduce(function (a, b) { return a + b; }, 0);
      let r = Math.random() * tot, i = 0;
      while (i < pool.length - 1 && (r -= ws[i]) > 0) i++;
      q = pool[i]; last = q.name; answered = false;
      staffBox.textContent = '';
      const opts = { clef: q.clef, label: 'Which note is this?' };
      if (q.key) opts.key = q.key;
      staffBox.append(PP.notation.render(q.name + ':4', opts).el);
      keyLine.textContent = q.key ? 'Key signature: ' + M.pretty(q.key) + ' major.' : '';
      status.textContent = 'Play this note on the keyboard.'; status.className = 'feedback';
      kb.clear(); nextBtn.disabled = true;
    }
    function answer(m) {
      if (!q || answered) return;
      const p = M.parseName(q.name);
      const ok = exact.checked ? m === p.midi : ((m - p.midi) % 12 + 12) % 12 === 0;
      answered = true;
      const r = notes[q.name] = notes[q.name] || { n: 0, ok: 0 };
      r.n++; if (ok) r.ok++;
      S.record(ok);
      if (ok) {
        status.textContent = 'Yes, ' + M.pretty(q.name) + '.'; status.className = 'feedback good';
        PP.audio.playNotes([p.midi], 0.6);
        advanceT = setTimeout(next, 650);
      } else {
        const marks = {}; marks[p.midi] = 'root'; if (m !== p.midi) marks[m] = 'wrong';
        kb.setMarks(marks);
        status.textContent = 'That was ' + M.pretty(M.midiName(m)) + '. This note is ' + M.pretty(q.name) + '.'; status.className = 'feedback bad';
        PP.audio.playNotes([p.midi], 0.8);
        nextBtn.disabled = false;
      }
    }
    kb.onNote = function (m) { answer(m); };

    const tracker = PP.mic.NoteTracker({ hold: 4, gap: 3 }), det = PP.mic.OnsetDetector({ floor: 0.02, ratio: 2 });
    const mic = PP.mic.toggle('Answer with my piano', function (fr) {
      if (fr.muted) return;
      const atk = det.feed(fr.level, fr.t);
      const m = tracker.feed(fr.stable, atk);
      if (m !== null && q && !answered) { kb.flash([m], 300); PP.mic.mute(1.2); tracker.reset(); answer(m); }
    }, cleanup);

    function weakList() {
      const arr = Object.keys(notes).filter(function (k) { return notes[k].n >= 3 && notes[k].ok / notes[k].n < 0.8; })
        .sort(function (a, b) { return notes[a].ok / notes[a].n - notes[b].ok / notes[b].n; }).slice(0, 8);
      return arr.length ? 'Notes that need work: ' + arr.map(M.pretty).join(', ') + '. They come up more often.' : 'Notes you miss come up more often until you know them.';
    }
    const weak = h('p', { class: 'small muted', text: weakList() });
    S.onLevel(function () { last = ''; next(); });

    function onKey(e) {
      if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      if ((e.key === 'Enter' || e.key === 'n') && !nextBtn.disabled) { e.preventDefault(); next(); }
    }
    document.addEventListener('keydown', onKey);
    cleanup.push(function () { document.removeEventListener('keydown', onKey); clearTimeout(advanceT); kb.onNote = null; weak.textContent = ''; });

    root.append(head('Note reader', 'A note appears on the staff. Play it on the keyboard below, with your computer keys, or on your own piano with the mic.'),
      h('div', { class: 'panel' },
        h('div', { class: 'controls' }, S.sel, h('label', { class: 'field check', for: 'read-exact' }, exact, h('span', { text: ' Exact octave' }))),
        staffBox, keyLine, status, h('div', { class: 'controls' }, nextBtn), S.levelUp, S.statLine),
      kb.el, h('div', { class: 'mic-wrap' }, mic.el), weak,
      h('p', { class: 'small muted', text: 'Shortcuts: computer keys play the keyboard; Enter or N for the next note after a miss.' }));
    next();
    kb.scrollToMiddle();
  }

  /* ---------- Interval reader ---------- */
  const IV_LEVELS = ['Interval number (2nd to octave)', 'Number and quality', 'Any root, sharps and flats'];
  const IVQ = [['b2', 'm2', 'Minor 2nd', 2], ['2', 'M2', 'Major 2nd', 2], ['b3', 'm3', 'Minor 3rd', 3], ['3', 'M3', 'Major 3rd', 3], ['4', 'P4', 'Perfect 4th', 4], ['#4', 'A4', 'Augmented 4th', 4], ['b5', 'd5', 'Diminished 5th', 5], ['5', 'P5', 'Perfect 5th', 5], ['b6', 'm6', 'Minor 6th', 6], ['6', 'M6', 'Major 6th', 6], ['b7', 'm7', 'Minor 7th', 7], ['7', 'M7', 'Major 7th', 7], ['8', 'P8', 'Octave', 8]];
  const GENERIC = ['2nd', '3rd', '4th', '5th', '6th', '7th', 'Octave'];
  function upperOf(rootName, oct, key) {
    if (key === '8') return rootName + (oct + 1);
    const up = M.spellIv(rootName, key);
    return up + (LETTERS.indexOf(up[0]) > LETTERS.indexOf(rootName[0]) ? oct : oct + 1);
  }
  function intervalQuestion(level) {
    for (let tries = 0; tries < 50; tries++) {
      const root = level < 3 ? pick(LETTERS) : pick(['C', 'D', 'E', 'F', 'G', 'A', 'B', 'Bb', 'Eb', 'Ab', 'Db', 'F#']);
      const oct = 4;
      let iv;
      if (level === 1) {
        const n = 2 + rnd(7);
        // Generic: walk up n-1 letters, keep it all naturals.
        const li = LETTERS.indexOf(root) + n - 1;
        const up = LETTERS[li % 7] + (oct + Math.floor(li / 7));
        return { notes: [root + oct, up], answer: GENERIC[n - 2], choices: GENERIC };
      }
      iv = pick(IVQ);
      const up = upperOf(root, oct, iv[0]);
      if (/##|bb|x/.test(up.slice(1)) || /^(E#|B#|Cb|Fb)/.test(up)) continue;
      if (M.parseName(up).midi > 81) continue;
      const others = shuffle(IVQ.filter(function (x) { return x !== iv; })).slice(0, 5);
      const choices = others.concat([iv]).sort(function (a, b) { return IVQ.indexOf(a) - IVQ.indexOf(b); }).map(function (x) { return x[2]; });
      return { notes: [root + oct, up], answer: iv[2], choices: choices };
    }
    return { notes: ['C4', 'G4'], answer: 'Perfect 5th', choices: IVQ.map(function (x) { return x[2]; }) };
  }

  function choiceView(root, cleanup, cfg) {
    const S = Session(cfg.id, cfg.levels, root, cleanup);
    let q = null, answered = false;
    const staffBox = h('div', { class: 'read-staff' });
    const status = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const choices = h('div', { class: 'choices' });
    const nextBtn = PP.btn('Next', next, 'primary'); nextBtn.disabled = true;
    const hear = PP.btn('Hear it', function () { if (q) cfg.play(q); }, '');
    function next() {
      q = cfg.make(S.st.level); answered = false;
      staffBox.textContent = '';
      staffBox.append(PP.notation.render(q.seq, { clef: q.clef || 'treble', label: cfg.ask }).el);
      status.textContent = cfg.ask; status.className = 'feedback';
      choices.textContent = '';
      q.choices.forEach(function (c, i) {
        choices.append(h('button', { class: 'btn choice', type: 'button', text: (i < 9 ? (i + 1) + '. ' : '') + c, 'data-c': c, onclick: function () { answer(c); } }));
      });
      nextBtn.disabled = true;
    }
    function answer(c) {
      if (!q || answered) return;
      answered = true;
      const ok = c === q.answer;
      Array.prototype.forEach.call(choices.children, function (b) {
        b.disabled = true;
        if (b.getAttribute('data-c') === q.answer) b.classList.add('right');
        else if (b.getAttribute('data-c') === c) b.classList.add('wrong');
      });
      S.record(ok);
      status.textContent = (ok ? 'Yes: ' : 'Not quite. It is ') + q.answer + (q.why ? '. ' + q.why : '') + (ok ? '' : '.');
      status.className = 'feedback ' + (ok ? 'good' : 'bad');
      cfg.play(q);
      nextBtn.disabled = false;
    }
    S.onLevel(next);
    function onKey(e) {
      if (!q || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      const d = parseInt(e.key, 10);
      if (d >= 1 && d <= q.choices.length && !answered) { e.preventDefault(); answer(q.choices[d - 1]); }
      else if ((e.key === 'Enter' || e.key === 'n') && !nextBtn.disabled) { e.preventDefault(); next(); }
    }
    document.addEventListener('keydown', onKey);
    cleanup.push(function () { document.removeEventListener('keydown', onKey); });
    root.append(head(cfg.title, cfg.lead),
      h('div', { class: 'panel' }, h('div', { class: 'controls' }, S.sel, hear),
        staffBox, status, choices, h('div', { class: 'controls' }, nextBtn), S.levelUp, S.statLine),
      h('p', { class: 'small muted', text: 'Shortcuts: number keys pick an answer; Enter or N for the next one.' }));
    next();
  }

  function intervalView(root, cleanup) {
    choiceView(root, cleanup, {
      id: 'intervals', levels: IV_LEVELS, title: 'Interval reader', ask: 'What interval is this?',
      lead: 'Two notes on the staff. Count the letter names for the number, then check the half steps for the quality.',
      make: function (level) {
        const q = intervalQuestion(level);
        q.seq = q.notes[0] + ':2 ' + q.notes[1] + ':2';
        q.why = M.pretty(q.notes[0].replace(/\d/, '')) + ' up to ' + M.pretty(q.notes[1].replace(/\d/, ''));
        return q;
      },
      play: function (q) {
        const a = M.parseName(q.notes[0]).midi, b = M.parseName(q.notes[1]).midi, ctx = PP.audio.ensure();
        if (!ctx) return;
        const t = ctx.currentTime + 0.05;
        PP.audio.piano(a, t, 0.7, 0.75); PP.audio.piano(b, t + 0.6, 0.9, 0.75);
      }
    });
  }

  /* ---------- Chord reader ---------- */
  const CH_LEVELS = ['Triads in C major', 'Triads on any root', 'Seventh chords', 'Inversions'];
  const DIATONIC_C = [['C', 'maj'], ['D', 'min'], ['E', 'min'], ['F', 'maj'], ['G', 'maj'], ['A', 'min'], ['B', 'dim']];
  const ROOTS = ['C', 'D', 'E', 'F', 'G', 'A', 'Bb', 'Eb', 'Ab', 'Db', 'F#', 'B'];
  const QNAME = { maj: 'major', min: 'minor', dim: 'diminished', aug: 'augmented', maj7: 'major 7th', m7: 'minor 7th', '7': 'dominant 7th', m7b5: 'half-diminished', dim7: 'diminished 7th' };
  function sym(root, q) { return M.prettySym(M.chordSym(root, q)); }
  function chordQuestion(level) {
    let root, qual, inv = 0;
    if (level === 1) { const d = pick(DIATONIC_C); root = d[0]; qual = d[1]; }
    else if (level === 2) { root = pick(ROOTS); qual = pick(['maj', 'min', 'dim', 'aug']); }
    else { root = pick(ROOTS); qual = pick(['maj7', 'm7', '7', 'm7b5', 'dim7']); }
    if (level === 4) { if (Math.random() < 0.5) qual = pick(['maj', 'min']); inv = 1 + rnd(M.chordNames(root, qual).length - 1); }
    const names = M.chordNames(root, qual);
    if (names.some(function (n) { return /##|bb/.test(n.slice(1)) && qual !== 'dim7'; })) return chordQuestion(level);
    const rot = names.slice(inv).concat(names.slice(0, inv));
    const placed = stackUp(rot, names.length > 3 || 'AB'.indexOf(rot[0][0]) >= 0 ? 3 : 4);
    const label = function (r, ql, iv) { const ns = M.chordNames(r, ql); return sym(r, ql) + (iv ? '/' + M.pretty(ns[iv]) : ''); };
    const answer = label(root, qual, inv);
    const set = {}; set[answer] = 1;
    const pools = level === 1 ? DIATONIC_C.map(function (d) { return [d[0], d[1], 0]; })
      : [[root, qual, 0], [root, level >= 3 ? pick(['maj7', 'm7', '7', 'm7b5']) : pick(['maj', 'min', 'dim', 'aug']), inv ? 1 : 0]]
        .concat(ROOTS.map(function (r) { return [r, qual, inv]; }))
        .concat(['maj', 'min', 'dim', 'aug', 'maj7', 'm7', '7', 'm7b5'].filter(function (x) { return (level >= 3) === /7/.test(x); }).map(function (x) { return [root, x, Math.min(inv, M.chordNames(root, x).length - 1)]; }));
    const choices = [answer];
    shuffle(pools).forEach(function (p) { const l = label(p[0], p[1], p[2]); if (choices.length < 4 && !set[l]) { set[l] = 1; choices.push(l); } });
    return { names: placed, seq: placed.join('+') + ':4', clef: 'treble', answer: answer, choices: shuffle(choices),
      why: M.pretty(root) + ' ' + QNAME[qual] + (inv ? ', with ' + M.pretty(rot[0]) + ' in the bass' : '') + ': ' + rot.map(M.pretty).join(' ') };
  }
  function chordView(root, cleanup) {
    choiceView(root, cleanup, {
      id: 'chords', levels: CH_LEVELS, title: 'Chord reader', ask: 'Which chord is this?',
      lead: 'A stacked chord on the staff. Find the root (in root position it is the bottom note), then the quality from the third and fifth.',
      make: chordQuestion,
      play: function (q) { PP.audio.playNotes(q.names.map(function (n) { return M.parseName(n).midi; }), 1.4); }
    });
  }

  /* ---------- Rhythm reader (tap back) ---------- */
  const RH_LEVELS = ['Quarters, halves, wholes', 'Eighth notes', 'Dotted notes and rests', 'Syncopation'];
  const RH = [
    ['1 1 1 1', '2 2', '4', '2 1 1', '1 1 2', '1 2 1', '3 1'],
    ['.5 .5 1 1 1', '1 .5 .5 1 1', '.5 .5 .5 .5 2', '1 1 .5 .5 .5 .5', '.5 .5 1 .5 .5 1', '2 .5 .5 1'],
    ['1.5 .5 2', 'r1 1 1 1', '1 r1 1 r1', '1.5 .5 1.5 .5', '2 r1 1', '1 1 r2', '3 1', 'r.5 .5 1 2'],
    ['.5 1 .5 2', '.5 1 1 1 .5', '1 .5 1 .5 1', 'r.5 .5 r.5 .5 2', '.5 1 .5 1 1', '1 .5 1 1.5']
  ];
  // Onset grid in beats (rests skipped).
  function patternInfo(p) {
    let t = 0; const on = [], seq = [];
    p.split(' ').forEach(function (tok) {
      const rest = tok[0] === 'r', b = parseFloat(rest ? tok.slice(1) : tok);
      if (!rest) on.push(t);
      seq.push((rest ? '_' : 'B4') + ':' + b);
      t += b;
    });
    return { onsets: on, seq: seq.join(' '), total: t };
  }

  function rhythmView(root, cleanup) {
    const S = Session('rhythm', RH_LEVELS, root, cleanup);
    let pat = null, info = null, taking = null, timer = 0, running = false, lastPat = '';
    const bpmSel = PP.select('Tempo', [['60', '60 bpm'], ['72', '72 bpm'], ['84', '84 bpm'], ['96', '96 bpm']], '72', function () {});
    const staffBox = h('div', { class: 'read-staff' });
    const status = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const chips = h('div', { class: 'chips' });
    const tapPad = h('button', { class: 'btn tap-pad', type: 'button', text: 'Tap', 'aria-label': 'Tap the rhythm here, or press Space' });
    function bpm() { const s = bpmSel.querySelector('select'); return s ? +s.value : 72; }
    function newPattern() {
      const list = RH[S.st.level - 1].filter(function (p) { return p !== lastPat; });
      pat = pick(list); lastPat = pat; info = patternInfo(pat);
      staffBox.textContent = '';
      staffBox.append(PP.notation.render(info.seq, { clef: 'treble', timeSig: [4, 4], label: 'Rhythm to tap back' }).el);
      chips.textContent = '';
      status.textContent = 'Press Listen to hear it, or Tap it back to try it cold. You get a 4-click count-in.'; status.className = 'feedback';
    }
    function schedule(withNotes) {
      const ctx = PP.audio.ensure(); if (!ctx) return null;
      PP.audio.stopAll();
      const spb = 60 / bpm(), t0 = ctx.currentTime + 0.2;
      for (let i = 0; i < 8; i++) PP.audio.click(t0 + i * spb, i % 4 === 0);
      const start = t0 + 4 * spb;
      if (withNotes) info.onsets.forEach(function (b, i) {
        const nextB = i + 1 < info.onsets.length ? info.onsets[i + 1] : info.total;
        PP.audio.piano(71, start + b * spb, Math.max(0.15, (nextB - b) * spb * 0.9), 0.7);
      });
      return { ctx: ctx, start: start, spb: spb, end: start + 4 * spb };
    }
    function listen() {
      if (running) return;
      const s = schedule(true); if (!s) return;
      running = true; listenBtn.disabled = goBtn.disabled = true;
      status.textContent = 'Listen: four clicks, then the rhythm.'; status.className = 'feedback';
      timer = setTimeout(function () { running = false; listenBtn.disabled = goBtn.disabled = false; status.textContent = 'Now press Tap it back.'; }, (s.end - s.ctx.currentTime) * 1000 + 100);
    }
    function go() {
      if (running) return;
      const s = schedule(false); if (!s) return;
      running = true; listenBtn.disabled = goBtn.disabled = true; taking = [];
      chips.textContent = '';
      status.textContent = 'Count in: 1, 2, 3, 4, then tap (Space or the Tap pad).'; status.className = 'feedback';
      tapPad.focus();
      timer = setTimeout(function () { finish(s); }, (s.end + s.spb * 0.5 - s.ctx.currentTime) * 1000);
    }
    function tap() {
      if (!taking) return;
      const ctx = PP.audio.ensure(); taking.push(ctx.currentTime);
      tapPad.classList.add('on'); setTimeout(function () { tapPad.classList.remove('on'); }, 90);
    }
    function finish(s) {
      if (!taking) return;
      const lat = mic.on ? 0 : 0;
      const hits = taking.map(function (t) { return t - lat; });
      taking = null; running = false; listenBtn.disabled = goBtn.disabled = false;
      const grid = info.onsets.map(function (b) { return s.start + b * s.spb; });
      const tol = Math.min(0.12, s.spb * 0.25);
      const r = PP.mic.scoreRhythm(hits, grid, tol);
      chips.textContent = '';
      r.results.forEach(function (x) {
        if (x.offset === null) chips.append(h('span', { class: 'chip no', text: 'miss' }));
        else { const ms = Math.round(x.offset * 1000); chips.append(h('span', { class: 'chip' + (Math.abs(ms) < 50 ? ' ok' : ''), text: (ms > 0 ? '+' : '') + ms })); }
      });
      const good = r.misses === 0 && r.extras <= 0 && r.hits === grid.length;
      S.record(good);
      status.textContent = good ? 'Every note in place' + (r.spread < 0.035 ? ', and steady.' : '. Next goal: tighter timing (numbers are ms early or late).')
        : r.hits + ' of ' + grid.length + ' notes on time' + (r.extras ? ', ' + r.extras + ' extra tap' + (r.extras > 1 ? 's' : '') : '') + '. Listen again and count the beats aloud.';
      status.className = 'feedback ' + (good ? 'good' : 'bad');
    }
    const listenBtn = PP.btn('Listen', listen, '');
    const goBtn = PP.btn('Tap it back', go, 'primary');
    const newBtn = PP.btn('New rhythm', function () { if (!running) newPattern(); }, '');
    tapPad.addEventListener('pointerdown', function (e) { e.preventDefault(); tap(); });
    function onKey(e) {
      if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.key === ' ' || e.code === 'Space') { e.preventDefault(); if (taking) tap(); else if (!running) go(); }
    }
    document.addEventListener('keydown', onKey);
    const det = PP.mic.OnsetDetector({ floor: 0.02, ratio: 2 });
    const mic = PP.mic.toggle('Clap or play into the mic', function (fr) {
      if (taking && det.feed(fr.level, fr.t) && !fr.muted) taking.push(fr.t);
    }, cleanup);
    cleanup.push(function () { document.removeEventListener('keydown', onKey); clearTimeout(timer); taking = null; });
    S.onLevel(newPattern);
    root.append(head('Rhythm reader', 'Read one bar of rhythm, then tap it back in time. Count the beats; each number shows how many milliseconds early (−) or late (+) you were.'),
      h('div', { class: 'panel' }, h('div', { class: 'controls' }, S.sel, bpmSel),
        staffBox, status, h('div', { class: 'controls' }, listenBtn, goBtn, newBtn), tapPad, chips, S.levelUp, S.statLine),
      h('div', { class: 'mic-wrap' }, mic.el),
      h('p', { class: 'small muted', text: 'Shortcuts: Space starts a take and then taps. Tapping is timed from your key or touch; the mic option listens for claps or notes instead.' }));
    newPattern();
  }

  /* ---------- Index ---------- */
  const READERS = [
    ['notes', 'Note reader', 'See a note, play it. Treble, bass, ledger lines, accidentals, key signatures, grand staff.', NOTE_LEVELS.length],
    ['intervals', 'Interval reader', 'Name the distance between two written notes, from plain numbers to exact qualities.', IV_LEVELS.length],
    ['chords', 'Chord reader', 'Name stacked chords: triads, sevenths and inversions, spelled the way they are written.', CH_LEVELS.length],
    ['rhythm', 'Rhythm reader', 'Read a bar of rhythm and tap it back over a click.', RH_LEVELS.length]
  ];
  function indexView(root) {
    const cards = h('div', { class: 'cards' });
    READERS.forEach(function (r) {
      const st = stats(r[0]);
      cards.append(h('a', { class: 'card link', href: '#read-' + r[0] },
        h('h3', { text: r[1] }), h('p', { text: r[2] }),
        h('div', { class: 'meta' }, h('span', { text: 'Level ' + st.level + ' of ' + r[3] }), h('span', { text: accText(st) }))));
    });
    root.append(h('header', { class: 'page-head' },
      h('a', { class: 'crumb', href: '#drills', text: 'Drills' }),
      h('h1', { text: 'Staff reading' }),
      h('p', { class: 'lead', text: 'Short, endless reading practice. Pick any trainer and any level; nothing is locked.' })), cards);
  }

  PP.reading = {
    READERS: READERS,
    view: function (root, id, cleanup) {
      if (id === 'notes') noteView(root, cleanup);
      else if (id === 'intervals') intervalView(root, cleanup);
      else if (id === 'chords') chordView(root, cleanup);
      else if (id === 'rhythm') rhythmView(root, cleanup);
      else indexView(root);
    },
    _lib: { Session: Session, head: head, stats: stats, accText: accText, naturals: naturals, withAccidentals: withAccidentals, rnd: rnd, pick: pick, shuffle: shuffle, LETTERS: LETTERS, indexView: indexView },
    _test: { naturals: naturals, upperOf: upperOf, intervalQuestion: intervalQuestion, chordQuestion: chordQuestion, patternInfo: patternInfo, RH: RH, noteQuestion: noteQuestion }
  };
})(window.PP);
