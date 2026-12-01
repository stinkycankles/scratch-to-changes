/* fretboard.js: the guitar Fretboard page (#keys when the instrument is guitar).
   Pick a root and a scale or chord; see it on all 22 frets as note names or degrees; step through CAGED shapes,
   pentatonic boxes or seven positions; find every place a note lives; quiz yourself. Left-handed toggle. */
window.PP = window.PP || {};
(function (PP) {
  const h = PP.h, M = PP.music, G = M.gtr;
  const ROOTS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  const SCALE_KEYS = ['major', 'minor', 'majpent', 'minpent', 'blues', 'dorian', 'mixolydian', 'lydian', 'phrygian', 'locrian', 'harmonic', 'melodic', 'lydiandom', 'altered'];
  const CHORD_KEYS = ['maj', 'min', 'dim', 'aug', 'sus4', 'maj7', '7', 'm7', 'm7b5', 'dim7', 'mMaj7', '6', 'm6'].filter(function (k) { return M.CHORDS[k]; });
  const STR = ['', 'E', 'B', 'G', 'D', 'A', 'E'];
  const pcOf = function (m) { return ((m % 12) + 12) % 12; };
  const nice = function (s) { return s.replace(/b/g, '♭').replace(/#/g, '♯'); };

  function sound(midi) {
    const A = PP.audio; A.ensure();
    A.pluck(midi, A.now(), 1.6, 0.8);
  }

  function view(el, cleanup) {
    const st = { mode: 'explore', root: 'A', kind: 'scale', type: 'minpent', labels: 'names', shape: 'all', note: 'E', quiz: null };
    const fb = PP.Fretboard({ frets: G.FRETS, label: 'Guitar fretboard, all frets', lefty: !!(PP.store.s.pref && PP.store.s.pref.lefty) });
    const info = h('p', { class: 'caption', 'aria-live': 'polite' });
    const status = h('p', { class: 'fb-prompt', 'aria-live': 'polite' });
    const controls = h('div', { class: 'controls fb-controls' });
    const extra = h('div', { class: 'controls fb-controls' });
    const modeBox = h('div', { class: 'seg', role: 'group', 'aria-label': 'Mode' });
    let quizTimer = 0;

    function rootPc() { return M.parseName(st.root).pc; }
    function theory() {
      const ivs = st.kind === 'scale' ? M.SCALES[st.type].iv : M.CHORDS[st.type].iv;
      const names = M.spell(st.root, ivs);
      const pcs = ivs.map(function (iv, i) { return pcOf(rootPc() + M.placeIvs(0, [iv])[0]); });
      return { ivs: ivs, names: names, pcs: pcs };
    }
    function label(t, k) { return st.labels === 'none' ? '' : st.labels === 'degrees' ? nice(t.ivs[k] === 'R' ? '1' : t.ivs[k]) : nice(t.names[k]); }

    // Shapes on offer for this root and type.
    function shapes() {
      const out = [['all', 'Whole neck']], r = rootPc();
      if (st.kind === 'chord' && (st.type === 'maj' || st.type === 'min')) {
        G.caged(r, st.type).forEach(function (s) { out.push(['caged-' + s.shape, s.shape + ' shape']); });
      } else if (st.kind === 'scale' && M.SCALES[st.type].iv.length === 5) {
        G.positionsOf(r, st.type).forEach(function (p, i) { out.push(['pos-' + i, 'Box ' + (i + 1)]); });
      } else if (st.kind === 'scale' && M.SCALES[st.type].iv.length === 7) {
        G.positionsOf(r, st.type).forEach(function (p, i) { out.push(['pos-' + i, 'Position ' + (i + 1)]); });
      }
      return out;
    }

    function draw() {
      const t = theory(), marks = {}, r = rootPc();
      let sel = null;
      if (st.mode === 'find') {
        const p = M.parseName(st.note).pc;
        G.onNeck([p]).forEach(function (n) { marks[n.string + '-' + n.fret] = { text: nice(st.note), cls: 'root' }; });
        fb.setMarks(marks);
        info.textContent = nice(st.note) + ' appears ' + Object.keys(marks).length + ' times on 22 frets. Tap any dot to hear it.';
        return;
      }
      if (st.mode === 'quiz') { fb.clear(); return; }
      if (st.shape.indexOf('caged-') === 0) sel = G.cagedShape(r, st.shape.slice(6), st.type).notes;
      else if (st.shape.indexOf('pos-') === 0) sel = G.positionsOf(r, st.type)[+st.shape.slice(4)].notes;
      const list = sel || G.onNeck(t.pcs);
      list.forEach(function (n) {
        const k = t.pcs.indexOf(n.pc); if (k < 0) return;
        marks[n.string + '-' + n.fret] = { text: label(t, k), cls: k === 0 ? 'root' : 'tone' };
      });
      fb.setMarks(marks);
      const nm = st.kind === 'scale' ? M.SCALES[st.type].name : M.CHORDS[st.type].name;
      info.textContent = nice(st.root) + ' ' + nm + ': ' + t.names.map(nice).join(' ') + (sel ? '. Tap a note to hear it.' : '. Filled dots are the root; ringed dots are the rest.');
      if (sel) { const fr = sel.map(function (n) { return n.fret; }); fb.scrollTo(Math.max(0, Math.min.apply(null, fr) - 1)); }
    }

    function sel(id, lab, opts, val, fn) { return PP.select(lab, opts, val, fn); }
    function renderControls() {
      controls.innerHTML = ''; extra.innerHTML = '';
      if (st.mode === 'find') {
        controls.appendChild(sel('f-note', 'Note', ROOTS.map(function (r) { return [r, nice(r)]; }), st.note, function (v) { st.note = v; draw(); }));
      } else if (st.mode === 'explore') {
        const types = (st.kind === 'scale' ? SCALE_KEYS : CHORD_KEYS).map(function (k) { return [k, st.kind === 'scale' ? M.SCALES[k].name : M.CHORDS[k].name]; });
        controls.append(
          sel('f-root', 'Root', ROOTS.map(function (r) { return [r, nice(r)]; }), st.root, function (v) { st.root = v; st.shape = 'all'; renderControls(); draw(); }),
          sel('f-kind', 'Show', [['scale', 'Scale'], ['chord', 'Chord tones']], st.kind, function (v) { st.kind = v; st.type = v === 'scale' ? 'minpent' : 'min'; st.shape = 'all'; renderControls(); draw(); }),
          sel('f-type', 'Type', types, st.type, function (v) { st.type = v; st.shape = 'all'; renderControls(); draw(); }),
          sel('f-shape', 'Shape', shapes(), st.shape, function (v) { st.shape = v; draw(); }),
          sel('f-lab', 'Labels', [['names', 'Note names'], ['degrees', 'Degrees'], ['none', 'Dots only']], st.labels, function (v) { st.labels = v; draw(); }));
      }
      const lefty = !!(PP.store.s.pref && PP.store.s.pref.lefty);
      const lb = h('button', { type: 'button', class: 'btn', 'aria-pressed': String(lefty), text: lefty ? 'Left-handed: on' : 'Left-handed: off' });
      lb.addEventListener('click', function () {
        PP.store.s.pref.lefty = !(PP.store.s.pref.lefty); PP.store.save(); fb.setLefty(PP.store.s.pref.lefty); renderControls();
      });
      extra.appendChild(lb);
      if (st.mode === 'explore' && st.shape !== 'all') {
        const ids = shapes().map(function (s) { return s[0]; }), i = ids.indexOf(st.shape);
        extra.append(PP.btn('Previous', function () { st.shape = ids[(i - 1 + ids.length) % ids.length]; renderControls(); draw(); }),
          PP.btn('Next', function () { st.shape = ids[(i + 1) % ids.length]; renderControls(); draw(); }));
      }
      if (st.mode === 'quiz') extra.appendChild(PP.btn('Skip', function () { nextQ(); }));
    }

    // Quiz: name shown, tap where it is on the neck (any string); then the string and fret names are praised or corrected.
    function nextQ() {
      clearTimeout(quizTimer); fb.clear();
      const s = 1 + Math.floor(Math.random() * 6);
      let name = ROOTS[Math.floor(Math.random() * 12)];
      st.quiz = { s: s, pc: M.parseName(name).pc, name: name, tries: 0 };
      status.textContent = 'Find ' + nice(name) + ' on the ' + STR[s] + ' string' + (s === 1 ? ' (thin)' : s === 6 ? ' (thick)' : '') + '.';
    }
    function quizTap(s, f, midi) {
      const q = st.quiz; if (!q) return;
      sound(midi);
      if (s === q.s && pcOf(midi) === q.pc) {
        fb.setMarks(Object.fromEntries([[s + '-' + f, { text: nice(q.name), cls: 'good' }]]));
        status.textContent = 'Yes: ' + nice(q.name) + ', fret ' + f + '.';
        quizTimer = setTimeout(nextQ, 900);
      } else {
        q.tries++;
        fb.setMarks(Object.fromEntries([[s + '-' + f, { text: '✕', cls: 'wrong' }]]));
        if (q.tries >= 3) {
          const hit = G.stringNotes(q.s).filter(function (n) { return n.pc === q.pc; }).map(function (n) { return n.fret; });
          const m = {}; hit.forEach(function (fr) { m[q.s + '-' + fr] = { text: nice(q.name), cls: 'hint' }; });
          fb.setMarks(m); status.textContent = nice(q.name) + ' on that string is at fret ' + hit.join(' and ') + '. Next one coming.';
          quizTimer = setTimeout(nextQ, 2400);
        } else status.textContent = 'That was ' + M.pcName(pcOf(midi), false).replace('b', '♭') + '. Try again.';
      }
    }

    fb.onTap = function (s, f, midi) {
      if (st.mode === 'quiz') return quizTap(s, f, midi);
      sound(midi);
    };

    function setMode(m) {
      st.mode = m; clearTimeout(quizTimer);
      Array.prototype.forEach.call(modeBox.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.m === m)); });
      status.textContent = '';
      info.textContent = '';
      renderControls();
      if (m === 'quiz') nextQ(); else draw();
    }
    [['explore', 'Explore'], ['find', 'Find a note'], ['quiz', 'Quiz me']].forEach(function (m) {
      const b = h('button', { type: 'button', text: m[1], 'aria-pressed': String(m[0] === st.mode) });
      b.dataset.m = m[0]; b.addEventListener('click', function () { setMode(m[0]); });
      modeBox.appendChild(b);
    });

    el.appendChild(h('header', { class: 'page-head' }, h('p', { class: 'eyebrow', text: 'Free play' }), h('h1', { text: 'Fretboard' }),
      h('p', { class: 'lead', text: 'The whole neck, standard tuning, string 1 on top. Pick a root and a scale or chord, step through the shapes, or turn on Quiz me. Tap any dot to hear it.' })));
    el.appendChild(h('section', { class: 'panel fb-panel' }, modeBox, controls, fb.el, status, info, extra));
    cleanup.push(function () { clearTimeout(quizTimer); });
    renderControls(); draw();
    fb.scrollTo(4);
  }
  PP.fretboardPage = { view: view };
})(window.PP);
