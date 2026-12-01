/* reading-gtr.js: guitar reading. A shared fretboard (PP.Fretboard), the guitar note reader,
   "find this note on the fretboard" and "read tab". Wraps PP.reading so piano is unchanged. */
(function (PP) {
  const M = PP.music, h = PP.h, L = PP.reading._lib;
  const PC_LABELS = ['C', 'C♯/D♭', 'D', 'D♯/E♭', 'E', 'F', 'F♯/G♭', 'G', 'G♯/A♭', 'A', 'A♯/B♭', 'B'];
  const DOTS = [3, 5, 7, 9, 15, 17, 19, 21];
  const STRING_NAMES = ['', 'high E', 'B', 'G', 'D', 'A', 'low E'];
  function isGuitar() { const p = PP.store.s && PP.store.s.pref; return !!p && p.instrument === 'guitar'; }
  function pcOf(m) { return ((m % 12) + 12) % 12; }

  /* ---------- PP.Fretboard: tappable neck, string 1 on top ---------- */
  function Fretboard(opts) {
    opts = opts || {};
    const frets = opts.frets || 12, from = opts.from || 0;
    const scroll = h('div', { class: 'fb-scroll' });
    const grid = h('div', { class: 'fb', role: 'group', 'aria-label': opts.label || 'Guitar fretboard' });
    grid.style.setProperty('--fb-cols', String(frets - from + 1));
    const cells = {};
    const api = { el: scroll, onTap: null };
    for (let s = 1; s <= 6; s++) {
      for (let f = from; f <= frets; f++) {
        const midi = M.gtr.at(s, f);
        const b = h('button', { type: 'button', class: 'fb-cell' + (f === 0 ? ' open' : '') + (f === 1 ? ' first' : ''), 'aria-label': 'String ' + s + ' (' + STRING_NAMES[s] + ') fret ' + f },
          h('span', { class: 'fb-mark' }));
        b.dataset.s = s; b.dataset.f = f;
        b.addEventListener('click', function () { if (api.onTap) api.onTap(s, f, midi); });
        cells[s + '-' + f] = b;
        grid.appendChild(b);
      }
    }
    for (let f = from; f <= frets; f++) {
      const dot = f === 12 || f === 24 ? '••' : DOTS.indexOf(f) >= 0 ? '•' : '';
      grid.appendChild(h('span', { class: 'fb-num' + (dot ? ' dot' : ''), 'aria-hidden': 'true', text: String(f) }));
    }
    scroll.appendChild(grid);
    api.setMarks = function (marks) {
      api.clear();
      Object.keys(marks).forEach(function (k) {
        const c = cells[k]; if (!c) return;
        const v = marks[k]; c.classList.add('on', v.cls || 'root');
        c.firstChild.textContent = v.text || '';
      });
    };
    api.clear = function () {
      Object.keys(cells).forEach(function (k) { const c = cells[k]; c.className = c.className.replace(/\s(on|root|wrong|tone|good|hint|guide|soft)\b/g, ''); c.firstChild.textContent = ''; });
    };
    api.setLefty = function (on) { scroll.classList.toggle('lefty', !!on); };
    api.cell = function (s, f) { return cells[s + '-' + f]; };
    api.scrollTo = function (f) {
      const c = cells['1-' + f]; if (!c) return;
      scroll.scrollLeft = Math.max(0, c.offsetLeft - scroll.clientWidth / 2 + c.offsetWidth / 2);
    };
    if (opts.lefty) api.setLefty(true);
    return api;
  }
  function lefty() { const p = PP.store.s.pref; return !!(p && p.lefty); }

  /* ---------- shared answer row: 12 note names, letter keys, the mic ---------- */
  function noteButtons(onPick) {
    const box = h('div', { class: 'choices pc-choices', role: 'group', 'aria-label': 'Note names' });
    PC_LABELS.forEach(function (lab, pc) {
      box.append(h('button', { type: 'button', class: 'btn choice', text: lab, onclick: function () { onPick(pc); } }));
    });
    return box;
  }
  // Letter keys A-G, then # or b within half a second bends it.
  function letterKeys(onPick, canNext, next, cleanup) {
    let pend = null, t = 0;
    function fire() { if (pend !== null) { const p = pend; pend = null; onPick(p); } }
    function onKey(e) {
      if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return;
      if ((e.key === 'Enter' || e.key === 'n') && canNext()) { e.preventDefault(); clearTimeout(t); pend = null; next(); return; }
      const k = e.key.length === 1 ? e.key.toUpperCase() : '';
      if (pend !== null && (e.key === '#' || e.key === 'b')) { clearTimeout(t); pend = pcOf(pend + (e.key === '#' ? 1 : -1)); fire(); return; }
      if ('CDEFGAB'.indexOf(k) >= 0 && k) {
        fire(); clearTimeout(t);
        pend = pcOf(M.parseName(k + '4').midi); t = setTimeout(fire, 500);
      }
    }
    document.addEventListener('keydown', onKey);
    cleanup.push(function () { document.removeEventListener('keydown', onKey); clearTimeout(t); });
  }
  function micFor(onMidi, isOpen, cleanup) {
    const tracker = PP.mic.NoteTracker({ hold: 4, gap: 3 }), det = PP.mic.OnsetDetector({ floor: 0.02, ratio: 2 });
    return PP.mic.toggle('Answer with my guitar', function (fr) {
      if (fr.muted) return;
      const atk = det.feed(fr.level, fr.t);
      const m = tracker.feed(fr.stable, atk);
      if (m !== null && isOpen()) { PP.mic.mute(1.2); tracker.reset(); onMidi(m); }
    }, cleanup);
  }
  function weighted(pool, keyOf, rec, last) {
    const p = pool.filter(function (x) { return keyOf(x) !== last; });
    const ws = p.map(function (x) {
      const r = rec[keyOf(x)]; if (!r) return 2;
      return 1 + 3 * (r.n ? 1 - r.ok / r.n : 0) + (r.n < 3 ? 1 : 0);
    });
    let r = Math.random() * ws.reduce(function (a, b) { return a + b; }, 0), i = 0;
    while (i < p.length - 1 && (r -= ws[i]) > 0) i++;
    return p[i];
  }
  function weakText(rec, pretty, intro) {
    const arr = Object.keys(rec).filter(function (k) { return rec[k].n >= 3 && rec[k].ok / rec[k].n < 0.8; })
      .sort(function (a, b) { return rec[a].ok / rec[a].n - rec[b].ok / rec[b].n; }).slice(0, 8);
    return arr.length ? intro + arr.map(pretty).join(', ') + '. They come up more often.' : 'What you miss comes up more often until you know it.';
  }
  function allPositions(midi, frets) {
    const marks = {};
    M.gtr.positions(midi, frets).forEach(function (p) { marks[p.string + '-' + p.fret] = { cls: 'root', text: M.pretty(M.pcName(pcOf(midi), false)) }; });
    return marks;
  }

  /* ---------- Guitar note reader: staff note, answer on the neck ---------- */
  const GNOTE_LEVELS = ['Strings 1 to 3, open position', 'All strings, open position', 'Up to fret 5, sharps and flats', 'Up to fret 12, ledger lines'];
  function gnotePool(level) {
    const N = L.naturals;
    if (level === 1) return N('G3', 'G4');
    if (level === 2) return N('E2', 'G4');
    if (level === 3) return N('E2', 'A4').concat(L.withAccidentals(N('E2', 'G4')));
    return N('E2', 'E5').concat(L.withAccidentals(N('E2', 'D5')));
  }
  const MAX_FRET = [0, 3, 3, 5, 12];

  function gnoteView(root, cleanup) {
    const S = L.Session('gnotes', GNOTE_LEVELS, root, cleanup);
    const rec = PP.store.s.reading.gnoteRec = PP.store.s.reading.gnoteRec || {};
    let q = null, last = '', answered = false, advT = 0;
    const staffBox = h('div', { class: 'read-staff' });
    const status = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const exact = h('input', { type: 'checkbox', id: 'gread-exact' });
    const nextBtn = PP.btn('Next', next, 'primary'); nextBtn.disabled = true;
    const fb = Fretboard({ frets: 12, lefty: lefty() });
    const weak = h('p', { class: 'small muted' });
    function next() {
      clearTimeout(advT);
      const name = weighted(gnotePool(S.st.level), function (x) { return x; }, rec, last);
      q = { name: name, midi: M.parseName(name).midi }; last = name; answered = false;
      staffBox.textContent = '';
      staffBox.append(PP.notation.render(name + ':4', { clef: 'treble', octave: 1, label: 'Which note is this?' }).el);
      status.textContent = 'Find it on the neck, pick its name, or play it.'; status.className = 'feedback';
      fb.clear(); nextBtn.disabled = true;
      weak.textContent = weakText(rec, M.pretty, 'Notes that need work: ');
    }
    function judge(ok, saidMidi, saidText) {
      if (!q || answered) return;
      answered = true;
      const r = rec[q.name] = rec[q.name] || { n: 0, ok: 0 };
      r.n++; if (ok) r.ok++;
      S.record(ok);
      const marks = allPositions(q.midi, 12);
      if (!ok && saidMidi !== null) M.gtr.positions(saidMidi, 12).slice(0, 1).forEach(function (p) { marks[p.string + '-' + p.fret] = { cls: 'wrong', text: '×' }; });
      fb.setMarks(marks);
      PP.audio.playNotes([q.midi], ok ? 0.6 : 0.8);
      if (ok) { status.textContent = 'Yes, ' + M.pretty(q.name) + '.'; status.className = 'feedback good'; advT = setTimeout(next, 900); }
      else { status.textContent = 'That was ' + saidText + '. This note is ' + M.pretty(q.name) + ', shown everywhere it sits.'; status.className = 'feedback bad'; nextBtn.disabled = false; }
    }
    function byMidi(m) {
      const ok = exact.checked ? m === q.midi : pcOf(m) === pcOf(q.midi);
      judge(ok, m, M.pretty(M.midiName(m)));
    }
    function byPc(pc) {
      if (exact.checked) { status.textContent = 'Exact octave is on: tap the neck or play it.'; return; }
      judge(pc === pcOf(q.midi), null, PC_LABELS[pc]);
    }
    fb.onTap = function (s, f, m) { if (!answered) byMidi(m); };
    letterKeys(function (pc) { if (!answered) byPc(pc); }, function () { return !nextBtn.disabled; }, next, cleanup);
    const mic = micFor(byMidi, function () { return q && !answered; }, cleanup);
    S.onLevel(function () { last = ''; next(); });
    cleanup.push(function () { clearTimeout(advT); fb.onTap = null; });
    root.append(L.head('Note reader', 'A note appears on the staff, written an octave above how a guitar sounds. Tap it on the neck, pick its name, or play it with the mic on.'),
      h('div', { class: 'panel' },
        h('div', { class: 'controls' }, S.sel, h('label', { class: 'field check', for: 'gread-exact' }, exact, h('span', { text: ' Exact octave (neck or mic only)' }))),
        staffBox, status, h('div', { class: 'controls' }, nextBtn), S.levelUp, S.statLine),
      fb.el, noteButtons(function (pc) { if (!answered) byPc(pc); }),
      h('div', { class: 'mic-wrap' }, mic.el), weak,
      h('p', { class: 'small muted', text: 'Shortcuts: letter keys name the note (add # or b straight after); Enter or N for the next note after a miss.' }));
    next();
  }

  /* ---------- Fretboard notes: name and string given, tap the fret ---------- */
  const FRET_LEVELS = ['Frets 0 to 3, naturals', 'Frets 0 to 5, naturals', 'Frets 0 to 12, naturals', 'Frets 0 to 12, sharps and flats'];
  function fretPool(level) {
    const max = [0, 3, 5, 12, 12][level], out = [];
    for (let s = 1; s <= 6; s++) for (let f = 0; f <= max; f++) {
      const m = M.gtr.at(s, f), pc = pcOf(m), black = M.isBlack(m);
      if (level < 4 && black) continue;
      if (level === 4 && !black && Math.random() < 0.5) continue;
      const nm = black ? (Math.random() < 0.5 ? M.pcName(pc, true) : M.pcName(pc, false)) : M.pcName(pc, false);
      out.push({ key: nm + '@' + s, name: nm, string: s, midi: m, pc: pc });
    }
    return out;
  }
  function fretView(root, cleanup) {
    const S = L.Session('fret', FRET_LEVELS, root, cleanup);
    const rec = PP.store.s.reading.fretRec = PP.store.s.reading.fretRec || {};
    let q = null, last = '', answered = false, advT = 0;
    const prompt = h('div', { class: 'fb-prompt', 'aria-live': 'polite' });
    const status = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const nextBtn = PP.btn('Next', next, 'primary'); nextBtn.disabled = true;
    const fb = Fretboard({ frets: 12, lefty: lefty() });
    const weak = h('p', { class: 'small muted' });
    function next() {
      clearTimeout(advT);
      q = weighted(fretPool(S.st.level), function (x) { return x.key; }, rec, last); last = q.key; answered = false;
      prompt.textContent = '';
      prompt.append(h('strong', { text: M.pretty(q.name) }), h('span', { text: ' on string ' + q.string + ' (' + STRING_NAMES[q.string] + ')' }));
      status.textContent = 'Tap the fret. Open strings count.'; status.className = 'feedback';
      fb.clear(); nextBtn.disabled = true;
      weak.textContent = weakText(rec, function (k) { const a = k.split('@'); return M.pretty(a[0]) + ' on ' + a[1]; }, 'Spots that need work: ');
    }
    function answer(s, f, m) {
      if (!q || answered) return;
      const ok = s === q.string && pcOf(m) === q.pc;
      answered = true;
      const r = rec[q.key] = rec[q.key] || { n: 0, ok: 0 };
      r.n++; if (ok) r.ok++;
      S.record(ok);
      const marks = {};
      for (let k = 0; k <= 12; k++) if (pcOf(M.gtr.at(q.string, k)) === q.pc) marks[q.string + '-' + k] = { cls: 'root', text: String(k) };
      if (!ok) marks[s + '-' + f] = { cls: 'wrong', text: '×' };
      fb.setMarks(marks);
      const right = Object.keys(marks).filter(function (k) { return marks[k].cls === 'root'; }).map(function (k) { return k.split('-')[1]; });
      PP.audio.playNotes([M.gtr.at(q.string, +right[0])], 0.6);
      if (ok) { status.textContent = 'Yes, fret ' + f + '.'; status.className = 'feedback good'; advT = setTimeout(next, 900); }
      else { status.textContent = M.pretty(q.name) + ' on string ' + q.string + ' is at fret ' + right.join(' and ') + '.'; status.className = 'feedback bad'; nextBtn.disabled = false; }
    }
    fb.onTap = answer;
    function onKey(e) {
      if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return;
      if ((e.key === 'Enter' || e.key === 'n') && !nextBtn.disabled) { e.preventDefault(); next(); }
    }
    document.addEventListener('keydown', onKey);
    cleanup.push(function () { document.removeEventListener('keydown', onKey); clearTimeout(advT); fb.onTap = null; });
    S.onLevel(function () { last = ''; next(); });
    root.append(L.head('Fretboard notes', 'A note name and a string. Find the fret. Each string repeats after fret 12, so either answer is right there.'),
      h('div', { class: 'panel' }, h('div', { class: 'controls' }, S.sel), prompt, status, h('div', { class: 'controls' }, nextBtn), S.levelUp, S.statLine),
      fb.el, weak,
      h('p', { class: 'small muted', text: 'Tip: learn the naturals on the low E and A strings first; every other note is found from them. Enter or N for the next one after a miss.' }));
    next();
  }

  /* ---------- Read tab: name the notes a tab shows ---------- */
  const TAB_LEVELS = ['One note, frets 0 to 3', 'One note, frets 0 to 7', 'One note, frets 0 to 12', 'Three-note phrases'];
  function tabQuestion(level) {
    const max = [0, 3, 7, 12, 7][level];
    const one = function () { const s = 1 + L.rnd(6), f = L.rnd(max + 1); return { string: s, fret: f, midi: M.gtr.at(s, f) }; };
    if (level < 4) return [one()];
    // A phrase stays near one hand position on neighbouring strings.
    const base = L.rnd(6), s0 = 1 + L.rnd(4), out = [];
    for (let i = 0; i < 3; i++) { const s = s0 + L.rnd(3), f = base + L.rnd(4); out.push({ string: s, fret: f, midi: M.gtr.at(s, f) }); }
    return out;
  }
  function tabView(root, cleanup) {
    const S = L.Session('tab', TAB_LEVELS, root, cleanup);
    const rec = PP.store.s.reading.tabRec = PP.store.s.reading.tabRec || {};
    let q = [], at = 0, tab = null, answered = false, missed = false, advT = 0;
    const tabBox = h('div', { class: 'read-staff' });
    const status = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const nextBtn = PP.btn('Next', next, 'primary'); nextBtn.disabled = true;
    const fb = Fretboard({ frets: 12, lefty: lefty() });
    function next() {
      clearTimeout(advT);
      q = tabQuestion(S.st.level); at = 0; answered = false; missed = false;
      tabBox.textContent = '';
      tab = PP.tab.render(q.map(function (n) { return n.string + '/' + n.fret + ':1'; }).join(' '), { label: 'Tab: which note' + (q.length > 1 ? 's are these?' : ' is this?') });
      tabBox.append(tab.el);
      if (q.length > 1) tab.highlight(0);
      status.textContent = q.length > 1 ? 'Name each note, left to right.' : 'Name the note.'; status.className = 'feedback';
      fb.clear(); nextBtn.disabled = true;
    }
    function done() {
      answered = true;
      const marks = {};
      q.forEach(function (n, i) { marks[n.string + '-' + n.fret] = { cls: 'root', text: q.length > 1 ? String(i + 1) : M.pretty(M.pcName(pcOf(n.midi), false)) }; });
      fb.setMarks(marks); if (tab) tab.clear();
      PP.audio.playNotes([q[0].midi], 0.5);
      if (!missed) { status.textContent = 'Yes: ' + q.map(function (n) { return M.pretty(M.midiName(n.midi)); }).join(', ') + '.'; status.className = 'feedback good'; advT = setTimeout(next, 1100); }
      else nextBtn.disabled = false;
    }
    function pickPc(pc) {
      if (answered || !q.length) return;
      const n = q[at], ok = pc === pcOf(n.midi), key = n.string + '/' + n.fret;
      const r = rec[key] = rec[key] || { n: 0, ok: 0 };
      r.n++; if (ok) r.ok++;
      S.record(ok);
      if (!ok) {
        missed = true;
        status.textContent = 'String ' + n.string + ', fret ' + n.fret + ' is ' + M.pretty(M.midiName(n.midi)) + ', not ' + PC_LABELS[pc] + '.'; status.className = 'feedback bad';
      }
      at++;
      if (at >= q.length) done();
      else { tab.highlight(at); if (ok) { status.textContent = 'Yes. Next note.'; status.className = 'feedback good'; } }
    }
    letterKeys(pickPc, function () { return !nextBtn.disabled; }, next, cleanup);
    const mic = micFor(function (m) { pickPc(pcOf(m)); }, function () { return !answered && q.length; }, cleanup);
    cleanup.push(function () { clearTimeout(advT); });
    S.onLevel(next);
    root.append(L.head('Read tab', 'Each line is a string, high E on top; each number is a fret. Name the note, then see it on the neck.'),
      h('div', { class: 'panel' }, h('div', { class: 'controls' }, S.sel), tabBox, status, h('div', { class: 'controls' }, nextBtn), S.levelUp, S.statLine),
      noteButtons(pickPc), fb.el, h('div', { class: 'mic-wrap' }, mic.el),
      h('p', { class: 'small muted', text: 'Shortcuts: letter keys name the note (add # or b straight after); Enter or N for the next one after a miss.' }));
    next();
  }

  /* ---------- wire into PP.reading ---------- */
  const GTR_READERS = [
    ['fret', 'Fretboard notes', 'A note and a string: tap the fret. Builds the map of the neck.', FRET_LEVELS.length],
    ['tab', 'Read tab', 'Name the notes a tab shows, from single frets to short phrases.', TAB_LEVELS.length]
  ];
  const baseView = PP.reading.view;
  PP.reading.view = function (root, id, cleanup) {
    if (id === 'fret') return fretView(root, cleanup);
    if (id === 'tab') return tabView(root, cleanup);
    if (id === 'notes' && isGuitar()) return gnoteView(root, cleanup);
    baseView(root, id, cleanup);
    if (!id || ['notes', 'intervals', 'chords', 'rhythm'].indexOf(id) < 0) {
      if (!isGuitar()) return;
      const cards = root.querySelector('.cards');
      if (!cards) return;
      const nc = cards.querySelector('a[href="#read-notes"]');
      if (nc) {
        const st = L.stats('gnotes');
        nc.querySelector('p').textContent = 'See a note on the staff, find it on the neck. Open position up to fret 12.';
        nc.querySelector('.meta').firstChild.textContent = 'Level ' + st.level + ' of ' + GNOTE_LEVELS.length;
        nc.querySelector('.meta').lastChild.textContent = L.accText(st);
      }
      GTR_READERS.forEach(function (r) {
        const st = L.stats(r[0]);
        cards.append(h('a', { class: 'card link', href: '#read-' + r[0] },
          h('h3', { text: r[1] }), h('p', { text: r[2] }),
          h('div', { class: 'meta' }, h('span', { text: 'Level ' + st.level + ' of ' + r[3] }), h('span', { text: L.accText(st) }))));
      });
      const h1 = root.querySelector('.page-head h1'); if (h1) h1.textContent = 'Reading';
    }
  };
  PP.Fretboard = Fretboard;
  PP.reading.GTR_READERS = GTR_READERS;
  PP.reading._gtr = { gnotePool: gnotePool, fretPool: fretPool, tabQuestion: tabQuestion };
})(window.PP);
