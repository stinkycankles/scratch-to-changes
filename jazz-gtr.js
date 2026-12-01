/* Guitar side of the jazz lab: a fretboard that answers the piano Keyboard calls the band and motif lab use,
   a voicing lab (drop 2, drop 3, shell, rootless) and guitar improv prompts. Loaded after jazz.js;
   PP.Fretboard and PP.music.gtr are only touched at call time. */
(function (PP) {
  'use strict';
  const h = PP.h, M = PP.music;
  const MAXF = 12;
  const DEG = ['R', '♭9', '9', '♭3', '3', '11', '♭5', '5', '♭13', '6', '♭7', '7'];

  // ---------- Keyboard-API adapter over the fretboard ----------
  function jazzKb(lo, hi) {
    const G = M.gtr;
    const p = PP.store.s && PP.store.s.pref;
    const fb = PP.Fretboard({ frets: MAXF, lefty: !!(p && p.lefty), label: 'Guitar fretboard' });
    const api = { lo: lo || 40, hi: hi || 88, fb: fb, el: h('div', { class: 'widget' }, fb.el) };
    api.setMarks = function (map, names) {
      const marks = {};
      names = names || {};
      for (let s = 1; s <= 6; s++) {
        for (let f = 0; f <= MAXF; f++) {
          const m = G.at(s, f);
          if (m < api.lo || m > api.hi) continue;
          const cls = map[m];
          if (cls) marks[s + '-' + f] = { cls: cls, text: names[m] || '' };
        }
      }
      fb.setMarks(marks);
    };
    api.clear = function () { fb.clear(); };
    api.scrollToMiddle = function () { fb.scrollTo(5); };
    let t = 0;
    api.flash = function (midis, ms) {
      const marks = {};
      midis.forEach(function (m) {
        for (let s = 6; s >= 1; s--) {
          const f = m - G.at(s, 0);
          if (f >= 0 && f <= MAXF) { marks[s + '-' + f] = { cls: 'root', text: '' }; break; }
        }
      });
      fb.setMarks(marks);
      clearTimeout(t);
      t = setTimeout(function () { fb.clear(); }, ms || 400);
    };
    return api;
  }

  // ---------- voicing lab ----------
  const QUALS = [['maj7', 'maj7'], ['m7', 'm7'], ['7', '7 (dominant)'], ['m7b5', 'm7♭5'], ['dim7', 'dim7'], ['mMaj7', 'm(maj7)']];
  const STYLES = [['drop2', 'Drop 2'], ['drop3', 'Drop 3'], ['shell', 'Shell (root, 3rd, 7th)'], ['rootless', 'Rootless']];
  // A rootless voicing is the drop 2 chord a third above: Cmaj7 -> Em7, Dm7 -> Fmaj7, G7 -> Bm7b5.
  const ROOTLESS = { maj7: [4, 'm7'], m7: [3, 'maj7'], '7': [4, 'm7b5'] };
  const SHELL_SETS = [[6, 4, 3], [5, 3, 2]];

  function pcOf(m) { return ((m % 12) + 12) % 12; }

  // Nearest fret (0..15) on a string that sounds a pitch class, close to a reference fret.
  function nearFret(string, pc, around) {
    let best = -1;
    for (let f = 0; f <= 15; f++) {
      if (pcOf(M.gtr.at(string, f)) !== pc) continue;
      if (best < 0 || Math.abs(f - around) < Math.abs(best - around)) best = f;
    }
    return best;
  }
  function shellVoicing(rootPc, q, strings) {
    const G = M.gtr, iv = M.CHORDS[q].iv;
    const third = iv.indexOf('3') >= 0 ? '3' : 'b3';
    const sev = ['7', 'b7', 'bb7'].filter(function (x) { return iv.indexOf(x) >= 0; })[0];
    const pcs = [rootPc, pcOf(rootPc + M.IV[sev][0]), pcOf(rootPc + M.IV[third][0])];
    const rootFret = nearFret(strings[0], rootPc, 3);
    const notes = strings.map(function (s, i) {
      const f = i === 0 ? rootFret : nearFret(s, pcs[i], rootFret);
      return { string: s, fret: f, midi: G.at(s, f), pc: pcs[i] };
    });
    return { label: 'Root on string ' + strings[0], style: 'shell', notes: notes, strings: strings };
  }

  // The voicings for one choice: an array of {label, notes, ...}.
  function build(rootPc, q, style, setIdx) {
    const G = M.gtr;
    if (style === 'shell') return [shellVoicing(rootPc, q, SHELL_SETS[setIdx % SHELL_SETS.length])];
    if (style === 'rootless') {
      const r = ROOTLESS[q];
      if (!r) return null;
      return G.sevenths(pcOf(rootPc + r[0]), r[1], G.SETS.drop2[setIdx % G.SETS.drop2.length], 'drop2');
    }
    const sets = G.SETS[style];
    return G.sevenths(rootPc, q, sets[setIdx % sets.length], style);
  }
  function setLabels(style) {
    const G = M.gtr;
    if (style === 'shell') return SHELL_SETS.map(function (s, i) { return [i, 'Strings ' + s.join(' ')]; });
    const sets = style === 'drop3' ? G.SETS.drop3 : G.SETS.drop2;
    return sets.map(function (s, i) { return [i, 'Strings ' + s.join(' ')]; });
  }

  function voicingLab() {
    const G = M.gtr;
    const st = { key: 'C', q: 'maj7', style: 'drop2', set: 0, inv: 0 };
    const kb = jazzKb(36, 90);
    const info = h('p', { class: 'small muted' });
    const title = h('div', { class: 'np-chord' });
    const invBox = h('div', { class: 'choices', role: 'group', 'aria-label': 'Inversion' });
    const notesRow = h('div', { class: 'np-row' });
    const seqOut = h('p', { class: 'mono small' });
    let current = null;

    function refresh() {
      const rootPc = M.parseName(st.key).pc;
      const list = build(rootPc, st.q, st.style, st.set);
      invBox.innerHTML = ''; notesRow.innerHTML = '';
      title.textContent = M.pretty(st.key) + M.CHORDS[st.q].sym;
      if (!list || !list.length) {
        kb.clear(); current = null; seqOut.textContent = '';
        info.textContent = 'Rootless voicings are written for maj7, m7 and 7. Pick one of those, or choose another style.';
        return;
      }
      if (st.inv >= list.length) st.inv = 0;
      current = list[st.inv];
      list.forEach(function (v, i) {
        invBox.appendChild(h('button', { type: 'button', class: 'btn choice' + (i === st.inv ? ' on' : ''), 'aria-pressed': i === st.inv ? 'true' : 'false', text: v.label || ('Shape ' + (i + 1)), onclick: function () { st.inv = i; refresh(); } }));
      });
      const iv = M.CHORDS[st.q].iv;
      const guidePcs = iv.filter(function (x) { return ['3', 'b3', '7', 'b7', 'bb7'].indexOf(x) >= 0; }).map(function (x) { return pcOf(rootPc + M.IV[x][0]); });
      const marks = {};
      const names = [];
      current.notes.slice().sort(function (a, b) { return a.midi - b.midi; }).forEach(function (n) {
        const semis = pcOf(n.midi - rootPc);
        const cls = semis === 0 ? 'root' : guidePcs.indexOf(pcOf(n.midi)) >= 0 ? 'guide' : 'hint';
        marks[n.string + '-' + n.fret] = { cls: cls, text: DEG[semis] };
        names.push(M.spell ? DEG[semis] : DEG[semis]);
      });
      kb.fb.setMarks(marks);
      notesRow.appendChild(h('span', { class: 'lab', text: 'Low to high' }));
      notesRow.appendChild(PP.chips(names));
      seqOut.textContent = current.notes.slice().sort(function (a, b) { return b.string - a.string; })
        .map(function (n) { return 'string ' + n.string + ' fret ' + n.fret; }).join(', ');
      const fr = current.notes.map(function (n) { return n.fret; });
      kb.fb.scrollTo(Math.max(0, Math.min.apply(null, fr) + 2));
      info.textContent = st.style === 'rootless'
        ? 'No root: the bass player has it. These shapes are the 3rd, 5th, 7th and 9th, which is the drop 2 chord a third above.'
        : st.style === 'shell' ? 'Three notes only: the root, the 7th and the 3rd. Leave out the 5th and the chord still sounds right.'
        : st.style === 'drop3' ? 'The third note from the top drops an octave, so there is a gap above the bass note.'
        : 'The second note from the top drops an octave. Four neighbouring strings, easy to move around.';
    }
    function play() {
      if (!current) return;
      PP.audio.ensure();
      PP.audio.playSeq(G.toSeq(current, 3, 'st'), 70, function () {}, {});
    }
    function nextKey() {
      const pc = (M.parseName(st.key).pc + 5) % 12;
      const o = PP.rootOptions.filter(function (r) { return M.parseName(r[0]).pc === pc; })[0];
      st.key = o ? o[0] : 'C';
      keySel.querySelector('select').value = st.key;
      refresh();
    }
    const keySel = PP.select('Key', PP.rootOptions, st.key, function (v) { st.key = v; refresh(); });
    const qualSel = PP.select('Chord', QUALS, st.q, function (v) { st.q = v; refresh(); });
    const setHost = h('div');
    function drawSet() {
      setHost.innerHTML = '';
      setHost.appendChild(PP.select('Strings', setLabels(st.style), st.set, function (v) { st.set = +v; refresh(); }));
    }
    const styleSel = PP.select('Style', STYLES, st.style, function (v) { st.style = v; st.set = 0; st.inv = 0; drawSet(); refresh(); });
    drawSet();
    const wrap = h('div', {},
      h('div', { class: 'controls' }, keySel, qualSel, styleSel, setHost),
      title, invBox, notesRow, kb.el,
      h('p', { class: 'small muted', text: 'Red is the root, gold the 3rd and 7th (the guide tones), blue the other chord tones. Strings are numbered from the thin one: 1 is high E, 6 is low E.' }),
      info, seqOut,
      h('div', { class: 'row' }, PP.btn('Play', play, 'primary'), PP.btn('Next key (fourths)', nextKey)));
    refresh();
    return wrap;
  }

  const TOUCH = [
    ['Touch', 'Play one chorus with your thumb only, then one with a pick, and hear how the tone changes.'],
    ['Touch', 'Start very quietly and build to a loud, full tone by the end of the chorus.'],
    ['Touch', 'Stay on one string for a whole chorus, then move across the neck on the next.'],
    ['Touch', 'Play one chorus below the 5th fret and the next above the 12th.'],
    ['Touch', 'Use only the top three strings for a chorus, then only the bottom three.']
  ];

  PP.jazzKb = jazzKb;
  PP.jazzGtr = { voicingLab: voicingLab, touch: TOUCH, build: build, shellVoicing: shellVoicing };
})(window.PP);
