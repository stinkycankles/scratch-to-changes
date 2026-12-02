/* jazz.js: Jazz Lab (band, voicings, improv prompts, composition). */
window.PP = window.PP || {};
(function (PP) {
  const M = PP.music, h = PP.h;
  const rnd = function (n) { return Math.floor(Math.random() * n); };
  const pick = function (a) { return a[rnd(a.length)]; };

  const PRESETS = [
    { id: 'ii-v-i', name: 'ii–V–I in major', bpm: 110, bars: [['Dm7'], ['G7'], ['Cmaj7'], ['Cmaj7']], tip: 'Land on the 3rd of each new chord. Start with a chord-tone line, then add scale notes.' },
    { id: 'minor-ii-v-i', name: 'ii–V–i in minor', bpm: 100, bars: [['Dm7b5'], ['G7b9'], ['Cm7'], ['Cm7']], tip: 'The G7♭9 wants to resolve to C minor. Try the half-whole diminished scale over it.' },
    { id: 'blues', name: 'Jazz blues (12 bars)', bpm: 120, bars: [['C7'], ['F7'], ['C7'], ['Gm7', 'C7'], ['F7'], ['F#dim7'], ['C7'], ['Em7b5', 'A7'], ['Dm7'], ['G7'], ['C7', 'A7'], ['Dm7', 'G7']], tip: 'Use the blues scale for the whole chorus, then target chord tones at each change.' },
    { id: 'turnaround', name: 'I–VI–ii–V turnaround', bpm: 120, bars: [['Cmaj7', 'A7'], ['Dm7', 'G7'], ['Cmaj7', 'A7'], ['Dm7', 'G7']], tip: 'Two chords per bar. Play only the guide tones (3rds and 7ths) first.' },
    { id: 'tritone', name: 'ii–V–I with tritone sub', bpm: 100, bars: [['Dm7'], ['Db7'], ['Cmaj7'], ['Cmaj7']], tip: 'The bass moves down by half steps. Play the lydian dominant scale over D♭7.' },
    { id: 'rhythm', name: 'Rhythm changes (A section)', bpm: 150, bars: [['C6', 'A7'], ['Dm7', 'G7'], ['Em7', 'A7'], ['Dm7', 'G7'], ['Gm7', 'C7'], ['F6', 'F#dim7'], ['C6', 'A7'], ['Dm7', 'G7']], tip: 'A fast tempo. Keep your lines simple and rhythmic.' },
    { id: 'cycle', name: 'ii–V–I cycle (C, F, B♭)', bpm: 100, bars: [['Dm7'], ['G7'], ['Cmaj7'], ['Cmaj7'], ['Gm7'], ['C7'], ['Fmaj7'], ['Fmaj7'], ['Cm7'], ['F7'], ['Bbmaj7'], ['Bbmaj7']], tip: 'Each ii–V–I lands a fourth higher than the last. Keep your voicings close together.' },
    { id: 'dorian', name: 'Dorian vamp', bpm: 110, bars: [['Dm7'], ['Dm7'], ['Dm7'], ['Dm7'], ['Ebm7'], ['Ebm7'], ['Dm7'], ['Dm7']], tip: 'Play D Dorian. The move up to E♭m7 is a colour change: shift your pattern up a half step.' }
  ];
  const KEY_OPTS = PP.rootOptions;
  const J = PP.jazz = { preset: 'ii-v-i', key: 'C', bpm: 110, swing: true, inst: { piano: true, bass: true, drums: true }, comp: 'charleston', tab: 'band' };

  // Standards from data-standards.js, shaped like presets but written in their own key.
  function stdBars(std) { return std.chart.split('|').map(function (b) { return b.trim().split(/\s+/); }); }
  function stdById(id) { return (PP.STANDARDS || []).filter(function (x) { return x.id === id; })[0] || null; }
  const STD_PRESETS = (PP.STANDARDS || []).map(function (x) {
    return { id: x.id, name: x.title + ' (' + x.level.toLowerCase() + ')', bpm: x.bpm, key: x.key, minor: x.minor, bars: stdBars(x), tip: x.tip, std: true };
  });
  function presetById(id) { return PRESETS.concat(STD_PRESETS).filter(function (p) { return p.id === id; })[0] || PRESETS[0]; }
  // Transpose a progression from its own key (C for presets) to the target key.
  // Minor tunes take sharps or flats from the relative major.
  function chartFor(p, key) {
    const base = p.key ? M.parseName(p.key).pc : 0, pc = M.parseName(key).pc;
    const shift = (pc - base + 12) % 12;
    if (!shift && p.key) return p.bars.map(function (bar) { return bar.slice(); });
    const sh = p.minor ? M.useSharps(M.pcName((pc + 3) % 12, false)) : M.useSharps(key);
    return p.bars.map(function (bar) { return bar.map(function (s) { return M.transposeSym(s, shift, sh); }); });
  }
  function presetOptions() {
    return [h('optgroup', { label: 'Progressions' }, PRESETS.map(function (p) { return h('option', { value: p.id, text: p.name }); })),
      h('optgroup', { label: 'Standards' }, STD_PRESETS.map(function (p) { return h('option', { value: p.id, text: p.name }); }))];
  }

  // ---------- band tab ----------
  function bandView(root, cleanup) {
    const kb = newKb();
    const chartEl = h('div', { class: 'chart' });
    const now = h('div', { class: 'nowplaying' });
    const tip = h('p', { class: 'small muted' });
    const playBtn = PP.btn('Play', toggle, 'primary big');
    let last = '';
    let p = presetById(J.preset);
    let chart = chartFor(p, J.key);

    function keyPc() { return M.parseName(J.key).pc; }
    function drawChart() {
      chartEl.innerHTML = '';
      chart.forEach(function (bar, i) {
        const cell = h('div', { class: 'bar', 'data-i': i }, h('span', { class: 'bn', text: i + 1 }));
        bar.forEach(function (sym, ci) {
          cell.appendChild(h('span', { class: 'ch', 'data-ci': ci }, h('span', { class: 'sym', text: M.prettySym(sym) }), h('span', { class: 'rn', text: M.romanFor(M.parseName(J.key).pc, sym) })));
        });
        chartEl.appendChild(cell);
      });
      tip.textContent = p.tip;
    }
    function setIdle() {
      playBtn.textContent = 'Play'; playBtn.classList.remove('stop');
      Array.prototype.forEach.call(chartEl.querySelectorAll('.on'), function (x) { x.classList.remove('on'); });
      now.innerHTML = '<p class="muted">Press Play. A one-bar count-in leads into a swinging trio: ' + (isGtr() ? 'guitar' : 'piano') + ' comping, walking bass and ride cymbal. The panel shows the chord, the scale and the guide tones as you play.</p>';
      kb.setMarks({}); last = '';
    }
    function showChord(e, nextSym) {
      const key = e.bar + ':' + e.ci;
      Array.prototype.forEach.call(chartEl.querySelectorAll('.on'), function (x) { x.classList.remove('on'); });
      const barEl = chartEl.children[e.bar];
      if (barEl) { barEl.classList.add('on'); const c = barEl.querySelectorAll('.ch')[e.ci]; if (c) c.classList.add('on'); }
      if (key === last) return;
      last = key;
      const c = M.parseChord(e.sym);
      if (!c) return;
      const scaleKey = M.scaleFor(e.sym, nextSym, J.key);
      const sNames = M.scaleNames(c.root, scaleKey);
      const ivs = M.CHORDS[c.q].iv;
      const cNames = M.spell(c.root, ivs);
      const guides = [];
      ivs.forEach(function (iv, i) { if (['3', 'b3', '4', '7', 'b7', 'bb7'].indexOf(iv) >= 0) guides.push({ iv: iv, name: cNames[i] }); });
      now.innerHTML = '';
      now.appendChild(h('div', { class: 'np-chord', text: M.prettySym(e.sym) }));
      now.appendChild(h('div', { class: 'np-row' }, h('span', { class: 'lab', text: 'Chord tones' }), PP.chips(cNames)));
      now.appendChild(h('div', { class: 'np-row' }, h('span', { class: 'lab', text: 'Guide tones' }), PP.chips(guides.map(function (g) { return g.name; }), 'gold')));
      now.appendChild(h('div', { class: 'np-row' }, h('span', { class: 'lab', text: 'Scale' }), h('span', { class: 'np-scale', text: M.pretty(c.root) + ' ' + M.SCALES[scaleKey].name }), PP.chips(sNames, 'soft')));
      if (nextSym) now.appendChild(h('div', { class: 'np-next', text: 'Next: ' + M.prettySym(nextSym) }));
      // keyboard marks across all octaves
      const map = {}, nm = {};
      const rpc = c.pc;
      const scPcs = M.SCALES[scaleKey].iv.map(function (iv) { return (rpc + M.IV[iv][0]) % 12; });
      const chPcs = ivs.map(function (iv) { return (rpc + M.IV[iv][0]) % 12; });
      const gPcs = guides.map(function (g) { return (rpc + M.IV[g.iv][0]) % 12; });
      for (let m = kb.lo; m <= kb.hi; m++) {
        const pc = m % 12;
        if (scPcs.indexOf(pc) >= 0) map[m] = 'soft';
        const ci = chPcs.indexOf(pc);
        if (ci >= 0) { map[m] = 'hint'; nm[m] = cNames[ci]; }
        if (gPcs.indexOf(pc) >= 0) map[m] = 'guide';
        if (pc === rpc) { map[m] = 'root'; nm[m] = c.root; }
      }
      kb.setMarks(map, nm);
    }
    function toggle() {
      if (PP.band.running) { PP.band.stop(); return; }
      PP.audio.ensure();
      PP.band.bpm = J.bpm; PP.band.swing = J.swing; PP.band.inst = J.inst; PP.band.comp = J.comp; PP.band.countIn = true; PP.band.loop = true;
      PP.band.onChord = function (e, nextSym) { showChord(e, nextSym); };
      PP.band.onCount = function (n) { now.innerHTML = '<div class="np-chord">' + (5 - n) + '</div><p class="muted">Count-in</p>'; };
      PP.band.onStop = setIdle;
      playBtn.textContent = 'Stop'; playBtn.classList.add('stop');
      PP.band.start(chart);
    }
    const bpmLab = h('span', { class: 'mono', text: J.bpm + ' bpm' });
    const bpmIn = h('input', { type: 'range', id: 'band-bpm', min: 60, max: 240, value: J.bpm, oninput: function () { J.bpm = +bpmIn.value; bpmLab.textContent = J.bpm + ' bpm'; PP.band.setBpm(J.bpm); } });
    function check(label, key) {
      const id = 'ck-' + key;
      return h('label', { class: 'check', for: id }, h('input', { type: 'checkbox', id: id, checked: J.inst[key] ? 'checked' : null, onchange: function (e) { J.inst[key] = e.target.checked; } }), h('span', { text: label }));
    }
    const presetSel = PP.select('Progression', [], J.preset, function (v) {
      PP.band.stop(); J.preset = v; p = presetById(v); J.bpm = p.bpm; bpmIn.value = J.bpm; bpmLab.textContent = J.bpm + ' bpm';
      if (p.std) { J.key = p.key; keySel.querySelector('select').value = J.key; }
      chart = chartFor(p, J.key); drawChart(); setIdle();
    });
    const presetIn = presetSel.querySelector('select');
    presetOptions().forEach(function (g) { presetIn.appendChild(g); });
    presetIn.value = p.id;
    const keySel = PP.select('Key', KEY_OPTS, J.key, function (v) { PP.band.stop(); J.key = v; chart = chartFor(p, J.key); drawChart(); setIdle(); });
    const compSel = PP.select((isGtr() ? 'Guitar' : 'Piano') + ' comping', [['charleston', 'Charleston'], ['sustained', 'Sustained'], ['quarters', 'Quarter-note stabs']], J.comp, function (v) { J.comp = v; PP.band.comp = v; });
    root.appendChild(h('section', { class: 'panel' },
      h('div', { class: 'controls' }, presetSel, keySel, h('div', { class: 'field' }, h('label', { for: 'band-bpm', text: 'Tempo' }), bpmIn), bpmLab),
      h('div', { class: 'controls' }, check(isGtr() ? 'Guitar' : 'Piano', 'piano'), check('Bass', 'bass'), check('Drums', 'drums'),
        h('label', { class: 'check', for: 'ck-swing' }, h('input', { type: 'checkbox', id: 'ck-swing', checked: J.swing ? 'checked' : null, onchange: function (e) { J.swing = e.target.checked; PP.band.swing = J.swing; } }), h('span', { text: 'Swing' })), compSel),
      playBtn, tip, chartEl));
    root.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'What to play now' }), now,
      h('p', { class: 'small muted', text: isGtr() ? 'On the fretboard: red is the root, gold the guide tones (3rd and 7th), blue the other chord tones and pale the rest of the suggested scale. Every spot of a note is shown, so pick the one under your hand and play along on your own guitar.' : 'On the keyboard: red is the root, gold the guide tones (3rd and 7th), blue the other chord tones and pale blue the rest of the suggested scale. Play along on this keyboard or on your own piano.' }), kb.el));
    drawChart(); setIdle(); kb.scrollToMiddle();
    cleanup.push(function () { PP.band.stop(); PP.band.onChord = null; PP.band.onStop = null; PP.band.onCount = null; });
  }

  // ---------- voicings tab ----------
  function isGtr() { return PP.shell && PP.shell.instrument() === 'guitar'; }
  function newKb() { return isGtr() && PP.jazzKb ? PP.jazzKb(40, 88) : PP.Keyboard({ lo: 48, hi: 84 }); }
  function voicingsView(root) {
    if (isGtr() && PP.jazzGtr) {
      root.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'Jazz voicings on guitar' }),
        h('p', { text: 'Drop 2 and drop 3 shapes sit on four strings and move up the neck as inversions. Shell voicings keep only the root, 7th and 3rd. Rootless voicings leave out the root and let the bass play it. Press Next key to walk around the cycle of fourths.' }),
        PP.jazzGtr.voicingLab()));
      return;
    }
    root.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'Rootless voicings in every key' }),
      h('p', { text: 'Type A starts on the 3rd (3 5 7 9). Type B starts on the 7th (7 9 3 5). On a dominant chord the 5th is replaced by the 13th. Alternating the two types makes the voices move by half steps or whole steps only. Press Next key to walk around the cycle of fourths.' }),
      PP.W.voicingLab()));
  }

  // ---------- improvisation tab ----------
  const PROMPTS = [
    ['Rhythm', 'Play only quarter notes for one chorus, then only eighth notes for the next.'],
    ['Rhythm', 'Start every phrase on the "and" of 2.'],
    ['Rhythm', 'Use one rhythm (long, short, short) for the whole chorus and change only the pitches.'],
    ['Rhythm', 'Leave at least two beats of silence after every phrase.'],
    ['Pitch', 'Use only chord tones. Land on the 3rd on beat 1 of each new chord.'],
    ['Pitch', 'Use only three different notes for a whole chorus.'],
    ['Pitch', 'Play only the 7th of each chord, then resolve it down to the 3rd of the next.'],
    ['Pitch', 'Start each phrase high and end it low.'],
    ['Pitch', 'Add a chromatic approach note before every chord tone you target.'],
    ['Pitch', 'Play the blues scale, but land on a chord tone at every chord change.'],
    ['Motif', 'Invent a three-note motif. Repeat it up a step, then down a third.'],
    ['Motif', 'Play the same idea three times with a different ending each time.'],
    ['Motif', 'Quote the melody of a tune you know for two bars, then answer it with your own idea.'],
    ['Motif', 'Play a phrase, then play it again with half the notes.'],
    ['Listening', 'Sing your line as you play it. If you cannot sing it, simplify it.'],
    ['Listening', 'Close your eyes for one chorus and follow the form by ear.'],
    ['Listening', 'Trade fours: play four bars, then rest four bars and imagine a reply.'],
    ['Touch', 'Solo with the left hand only for one chorus.'],
    ['Touch', 'Start very quietly and build to forte by the end of the chorus.'],
    ['Touch', 'Stay in the upper register for one chorus and the lower for the next.']
  ];
  function improvView(root) {
    const card = h('div', { class: 'prompt' }, h('span', { class: 'cat', text: 'Prompt' }), h('p', { class: 'txt', text: 'Press the button for a constraint. Constraints make you more creative, not less.' }));
    let last = -1;
    function draw() {
      const list = isGtr() && PP.jazzGtr ? PROMPTS.slice(0, 17).concat(PP.jazzGtr.touch) : PROMPTS;
      let i; do { i = rnd(list.length); } while (i === last);
      last = i;
      card.innerHTML = '';
      card.appendChild(h('span', { class: 'cat', text: list[i][0] }));
      card.appendChild(h('p', { class: 'txt', text: list[i][1] }));
    }
    root.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'Practice prompts' }),
      h('p', { text: 'Start the band, then draw a prompt. Play one chorus with the constraint before drawing again.' }), card,
      h('div', { class: 'controls' }, PP.btn('Draw a prompt', draw, 'primary'), h('a', { class: 'btn', href: '#jazz-band', text: 'Open the band' }))));
    root.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'A thirty-minute jazz session' }),
      h('ol', { class: 'plan' },
        h('li', {}, h('b', { text: '5 min' }), ' Voicings: one ii–V–I in a new key, then review a key you already know.'),
        h('li', {}, h('b', { text: '5 min' }), ' Ear training: seventh chords or progressions.'),
        h('li', {}, h('b', { text: '10 min' }), ' Improvise: pick a progression, draw a prompt and play two choruses.'),
        h('li', {}, h('b', { text: '5 min' }), ' Vocabulary: learn one phrase from a record and play it in two keys.'),
        h('li', {}, h('b', { text: '5 min' }), ' Write: use the Motif Lab or the Lead Sheet Builder.'))));
    root.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'Devices to build into your solos' }),
      h('ul', {},
        h('li', { html: '<b>Guide tones.</b> Connect the 3rd and 7th of each chord.' }),
        h('li', { html: '<b>Arpeggios.</b> Play 1 3 5 7, up or down, starting on any chord tone.' }),
        h('li', { html: '<b>Approach notes.</b> A half step above or below a target.' }),
        h('li', { html: '<b>Enclosures.</b> Circle a target from above and below.' }),
        h('li', { html: '<b>Motifs.</b> Repeat and vary a short idea.' }),
        h('li', { html: '<b>Space.</b> Rests make the notes you play matter more.' }))));
  }

  // ---------- compose tab ----------
  function parseBar(txt) {
    const toks = String(txt).trim().split(/\s+/).filter(Boolean);
    if (!toks.length) return { syms: [], ok: true, empty: true };
    const ok = toks.length <= 2 && toks.every(function (t) { return M.parseChord(t); });
    return { syms: ok ? toks : [], ok: ok, empty: false };
  }

  function leadSheet() {
    const s = PP.store.s;
    if (!s.tune) s.tune = { title: 'Untitled tune', key: 'C', bpm: 110, bars: ['Dm7', 'G7', 'Cmaj7', 'A7', 'Dm7', 'G7', 'Cmaj7', 'Cmaj7'] };
    const t = s.tune;
    const grid = h('div', { class: 'sheet' });
    const msg = h('p', { class: 'small muted' });
    let barMap = [];
    // Chord staff under the grid: one chord per event, redrawn as bars change.
    const staffBox = h('div', { class: 'sheet-staff' });
    let staff = null, staffStarts = [];
    function drawStaff() {
      const chart = chartOf();
      staffStarts = []; let n = 0;
      chart.forEach(function (bar) { staffStarts.push(n); n += bar.length; });
      staffBox.innerHTML = '';
      staff = null;
      if (!chart.length) return;
      staff = PP.score(PP.notation.chordEvents(chart), { label: 'Chord tones for each bar of ' + (t.title || 'the lead sheet') });
      staffBox.appendChild(staff.el);
    }
    function updateRn(i, cell) {
      const b = parseBar(t.bars[i]);
      const rn = cell.querySelector('.rn');
      const inp = cell.querySelector('input');
      inp.classList.toggle('bad', !b.ok);
      rn.textContent = b.ok ? b.syms.map(function (x) { return M.romanFor(M.parseName(t.key).pc, x); }).join('  ') : 'Not a chord';
    }
    function draw() {
      grid.innerHTML = '';
      t.bars.forEach(function (txt, i) {
        const inp = h('input', { type: 'text', id: 'bar' + i, class: 'barin', value: txt, 'aria-label': 'Bar ' + (i + 1) + ' chords', autocomplete: 'off', spellcheck: 'false' });
        const cell = h('div', { class: 'barcell', 'data-i': i }, h('span', { class: 'bn', text: i + 1 }), inp, h('span', { class: 'rn' }));
        inp.addEventListener('input', function () { t.bars[i] = inp.value; PP.store.save(); updateRn(i, cell); if (!PP.band.running) drawStaff(); });
        grid.appendChild(cell); updateRn(i, cell);
      });
      drawStaff();
    }
    function chartOf() {
      const chart = []; barMap = []; let prev = null;
      t.bars.forEach(function (txt, i) {
        const b = parseBar(txt);
        if (!b.ok) return;
        let syms = b.syms;
        if (b.empty) { if (!prev) return; syms = [prev]; }
        prev = syms[syms.length - 1];
        chart.push(syms); barMap.push(i);
      });
      return chart;
    }
    const playBtn = PP.btn('Play with the band', function () {
      if (PP.band.running) { PP.band.stop(); return; }
      const chart = chartOf();
      if (!chart.length) { msg.textContent = 'Type at least one valid chord, such as Dm7 or G7, and try again.'; return; }
      msg.textContent = '';
      PP.audio.ensure();
      PP.band.bpm = t.bpm; PP.band.swing = J.swing; PP.band.inst = J.inst; PP.band.comp = J.comp; PP.band.countIn = true; PP.band.loop = true;
      PP.band.onChord = function (e) {
        Array.prototype.forEach.call(grid.querySelectorAll('.on'), function (x) { x.classList.remove('on'); });
        const cell = grid.children[barMap[e.bar]]; if (cell) cell.classList.add('on');
        if (staff && staffStarts[e.bar] !== undefined) staff.highlight(staffStarts[e.bar] + (e.ci || 0));
      };
      PP.band.onStop = function () { playBtn.textContent = 'Play with the band'; playBtn.classList.remove('stop'); Array.prototype.forEach.call(grid.querySelectorAll('.on'), function (x) { x.classList.remove('on'); }); if (staff) staff.clear(); drawStaff(); };
      drawStaff();
      playBtn.textContent = 'Stop'; playBtn.classList.add('stop');
      PP.band.start(chart);
    }, 'primary');
    const title = h('input', { type: 'text', id: 'tune-title', value: t.title, class: 'title-in', 'aria-label': 'Tune title', oninput: function (e) { t.title = e.target.value; PP.store.save(); } });
    const bpmLab = h('span', { class: 'mono', text: t.bpm + ' bpm' });
    const bpm = h('input', { type: 'range', id: 'tune-bpm', min: 60, max: 240, value: t.bpm, oninput: function (e) { t.bpm = +e.target.value; bpmLab.textContent = t.bpm + ' bpm'; PP.band.setBpm(t.bpm); PP.store.save(); } });
    const loadSel = h('select', { id: 'tune-load' }, [h('option', { value: '', text: 'Load a progression…' })].concat(presetOptions()));
    loadSel.addEventListener('change', function () {
      if (!loadSel.value) return;
      const p = presetById(loadSel.value);
      // A standard loads in its own key with its title and tempo; re-render so every control matches.
      if (p.std) { loadStandard(stdById(p.id)); PP.render(); return; }
      t.bars = chartFor(p, t.key).map(function (b) { return b.join(' '); });
      PP.store.save(); draw(); loadSel.value = '';
    });
    const sec = h('section', { class: 'panel' },
      h('h2', { text: 'Lead sheet builder' }),
      h('p', { text: 'Type the chords for each bar. Put two chords in a bar by separating them with a space. An empty bar repeats the previous chord. The Roman numerals under each bar show how it relates to the key.' }),
      h('div', { class: 'controls' }, h('div', { class: 'field' }, h('label', { for: 'tune-title', text: 'Title' }), title),
        PP.select('Key', KEY_OPTS, t.key, function (v) { t.key = v; PP.store.save(); draw(); }),
        h('div', { class: 'field' }, h('label', { for: 'tune-bpm', text: 'Tempo' }), bpm), bpmLab),
      grid, staffBox, msg,
      h('div', { class: 'controls' }, playBtn,
        PP.btn('Add 4 bars', function () { for (let i = 0; i < 4; i++) t.bars.push(''); PP.store.save(); draw(); }),
        PP.btn('Remove last 4', function () { if (t.bars.length > 4) { t.bars.length -= 4; PP.store.save(); draw(); } }),
        PP.btn('Clear', function () { t.bars = t.bars.map(function () { return ''; }); PP.store.save(); draw(); }),
        h('div', { class: 'field' }, h('label', { for: 'tune-load', class: 'sr', text: 'Load progression' }), loadSel)));
    draw();
    return sec;
  }

  function motifLab() {
    const st = { key: 'C', scale: 'major', rows: [], bpm: 100 };
    const SC = [['major', 'Major'], ['minor', 'Natural minor'], ['dorian', 'Dorian'], ['mixolydian', 'Mixolydian'], ['blues', 'Blues'], ['minpent', 'Minor pentatonic'], ['majpent', 'Major pentatonic']];
    const rowsEl = h('div', { class: 'rows' });
    const kb = newKb();
    const hint = h('p', { class: 'small muted', text: 'Press Generate for a first idea, then transform it. Every transformation adds a new row. Undo removes the last one.' });
    function semis() { return M.SCALES[st.scale].iv.map(function (iv) { return M.IV[iv][0]; }); }
    function midiOf(d) {
      const s = semis(), n = s.length, r = PP.rootMidi(st.key, 60);
      return r + 12 * Math.floor(d / n) + s[((d % n) + n) % n];
    }
    function lab(d) {
      const n = semis().length, k = ((d % n) + n) % n + 1;
      return String(k) + (d >= n ? '↑' : d < 0 ? '↓' : '');
    }
    function durLab(b) { return b === 0.5 ? '½' : b === 1.5 ? '1½' : b === 0.25 ? '¼' : String(b); }
    function seqOf(notes) { return notes.map(function (x) { return { midis: [midiOf(x.d)], beats: x.b }; }); }
    function play(notes) { PP.audio.stopAll(); PP.playOn(kb, seqOf(notes), st.bpm); }
    function draw() {
      rowsEl.innerHTML = '';
      st.rows.forEach(function (r, i) {
        rowsEl.appendChild(h('div', { class: 'mrow' },
          h('span', { class: 'mname', text: r.name }),
          h('div', { class: 'chips' }, r.notes.map(function (x) { return h('span', { class: 'chip mchip' }, h('b', { text: lab(x.d) }), h('small', { text: durLab(x.b) })); })),
          PP.btn('Play', function () { play(r.notes); })));
      });
      hint.hidden = st.rows.length > 0;
    }
    function generate() {
      const n = semis().length, len = pick([3, 4, 4, 5]);
      const RH = { 3: [[1, 1, 2], [0.5, 0.5, 3], [1.5, 0.5, 2]], 4: [[1, 1, 1, 1], [1.5, 0.5, 1, 1], [0.5, 0.5, 1, 2], [1, 0.5, 0.5, 2], [2, 1, 0.5, 0.5]], 5: [[0.5, 0.5, 0.5, 0.5, 2], [1, 0.5, 0.5, 1, 1], [0.5, 0.5, 1, 1, 1]] };
      const rh = pick(RH[len]);
      let d = pick([0, 1, 2]);
      const notes = [{ d: d, b: rh[0] }];
      for (let i = 1; i < len; i++) {
        d += pick([-2, -1, -1, 1, 1, 2, n > 5 ? 3 : 2]);
        d = Math.max(-2, Math.min(n + 2, d));
        notes.push({ d: d, b: rh[i] });
      }
      st.rows = [{ name: 'Motif', notes: notes }];
      draw(); play(notes);
    }
    function last() { return st.rows[st.rows.length - 1]; }
    function add(name, fn) {
      if (!st.rows.length) { hint.textContent = 'Generate a motif first.'; hint.hidden = false; return; }
      const base = last().notes.map(function (x) { return { d: x.d, b: x.b }; });
      const out = fn(base);
      st.rows.push({ name: name, notes: out });
      draw(); play(out);
    }
    const tools = [
      ['Sequence up', function (b) { return b.map(function (x) { return { d: x.d + 1, b: x.b }; }); }],
      ['Sequence down', function (b) { return b.map(function (x) { return { d: x.d - 1, b: x.b }; }); }],
      ['Invert', function (b) { const d0 = b[0].d; return b.map(function (x) { return { d: 2 * d0 - x.d, b: x.b }; }); }],
      ['Retrograde', function (b) { return b.slice().reverse(); }],
      ['Augment', function (b) { return b.map(function (x) { return { d: x.d, b: Math.min(4, x.b * 2) }; }); }],
      ['Diminish', function (b) { return b.map(function (x) { return { d: x.d, b: Math.max(0.25, x.b / 2) }; }); }],
      ['Fragment', function (b) { const f = b.slice(0, Math.max(2, b.length - 2)); f[f.length - 1] = { d: f[f.length - 1].d, b: 2 }; return f; }],
      ['Shift rhythm', function (b) { const bs = b.map(function (x) { return x.b; }); bs.push(bs.shift()); return b.map(function (x, i) { return { d: x.d, b: bs[i] }; }); }],
      ['Octave leap', function (b) { const n = semis().length; const o = b.slice(); o[o.length - 1] = { d: o[o.length - 1].d + n, b: o[o.length - 1].b }; return o; }]
    ];
    const toolEl = h('div', { class: 'tools' }, tools.map(function (tl) { return PP.btn(tl[0], function () { add(tl[0], tl[1]); }); }));
    const bpmLab = h('span', { class: 'mono', text: st.bpm + ' bpm' });
    const bpmIn = h('input', { type: 'range', id: 'motif-bpm', min: 60, max: 160, value: st.bpm, oninput: function (e) { st.bpm = +e.target.value; bpmLab.textContent = st.bpm + ' bpm'; } });
    const sec = h('section', { class: 'panel' },
      h('h2', { text: 'Motif lab' }),
      h('p', { text: 'Great melodies grow from a small idea. Generate one, then develop it with the same moves composers have used for centuries. Numbers are scale degrees; the small figure is the length in beats.' }),
      h('div', { class: 'controls' },
        PP.select('Key', KEY_OPTS, st.key, function (v) { st.key = v; }),
        PP.select('Scale', SC, st.scale, function (v) { st.scale = v; st.rows = []; draw(); }),
        h('div', { class: 'field' }, h('label', { for: 'motif-bpm', text: 'Tempo' }), bpmIn), bpmLab,
        PP.btn('Generate motif', generate, 'primary')),
      hint, rowsEl, toolEl,
      h('div', { class: 'controls' },
        PP.btn('Play whole phrase', function () {
          if (!st.rows.length) return;
          const seq = [];
          st.rows.forEach(function (r) { seq.push.apply(seq, seqOf(r.notes)); seq.push({ midis: [], beats: 1 }); });
          PP.audio.stopAll(); PP.playOn(kb, seq, st.bpm);
        }),
        PP.btn('Undo', function () { if (st.rows.length > 1) { st.rows.pop(); draw(); } }),
        PP.btn('Start over', function () { st.rows = []; draw(); })),
      kb.el);
    draw(); kb.scrollToMiddle();
    return sec;
  }

  function composeView(root) {
    root.appendChild(motifLab());
    root.appendChild(leadSheet());
  }

  // ---------- standards ----------
  function loadStandard(std) {
    PP.store.s.tune = { title: std.title, key: std.key, bpm: std.bpm, bars: std.chart.split('|').map(function (b) { return b.trim(); }) };
    PP.store.save();
  }
  function keyLabel(std) { return M.pretty(std.key) + (std.minor ? ' minor' : ' major'); }
  function standardsList(root) {
    root.appendChild(h('section', { class: 'panel prose' },
      h('h2', { text: 'Jazz standards' }),
      h('p', { text: 'Chord progressions of well-known tunes, easy to hard. Each one has its form, a chunk-by-chunk analysis, an improvising exercise and a voicing exercise. Only the chords are here: learn each melody from recordings, which is how jazz players learn tunes anyway.' }),
      h('p', { class: 'small muted', text: 'Charts differ from book to book. These are common versions; if your band plays another, change it in the lead sheet builder.' })));
    const tagBox = h('div', { class: 'tag-filter', role: 'group', 'aria-label': 'Filter by style' });
    const listBox = h('div', {});
    let tag = '';
    function drawList() {
      listBox.innerHTML = '';
      Array.prototype.forEach.call(tagBox.children, function (b) { b.setAttribute('aria-pressed', String((b.dataset.tag || '') === tag)); });
      ['Easy', 'Medium', 'Hard'].forEach(function (lv) {
      const list = (PP.STANDARDS || []).filter(function (x) { return x.level === lv && (!tag || (x.tags || []).indexOf(tag) >= 0); });
      if (!list.length) return;
      listBox.appendChild(h('h2', { class: 'group', text: lv }));
      listBox.appendChild(h('div', { class: 'cards' }, list.map(function (x) {
        return h('a', { class: 'card link', href: '#jazz-std-' + x.id },
          h('h3', { text: x.title }),
          h('p', { text: x.form + ', ' + x.chart.split('|').length + ' bars. ' + x.by + '.' }),
          h('div', { class: 'meta' }, h('span', { text: keyLabel(x) }), h('span', { text: x.bpm + ' bpm' })),
          (x.tags || []).length ? h('div', { class: 'meta' }, x.tags.map(function (t) { return h('span', { class: 'chip', text: t }); })) : null);
      })));
      });
      if (!listBox.children.length) listBox.appendChild(h('p', { class: 'muted', text: 'No standards with that style.' }));
    }
    [''].concat(PP.STANDARD_TAGS || []).forEach(function (t) {
      const b = h('button', { class: 'btn', type: 'button', 'data-tag': t, text: t || 'All', onclick: function () { tag = t; drawList(); } });
      tagBox.appendChild(b);
    });
    if (PP.STANDARD_TAGS) root.appendChild(tagBox);
    root.appendChild(listBox);
    drawList();
  }
  function standardDetail(root, std) {
    const bars = stdBars(std), keyPc = M.parseName(std.key).pc;
    // Numerals are read from the tonic; a minor tune reads them from its relative major so i shows as vi.
    const numPc = std.minor ? (keyPc + 3) % 12 : keyPc;
    root.appendChild(h('p', { class: 'back' }, h('a', { href: '#jazz-standards', text: '← All standards' })));
    root.appendChild(h('section', { class: 'panel prose' },
      h('p', { class: 'eyebrow', text: std.level }),
      h('h2', { text: std.title }),
      h('p', { class: 'muted', text: std.by }),
      h('dl', { class: 'std-facts' },
        h('dt', { text: 'Key' }), h('dd', { text: keyLabel(std) }),
        h('dt', { text: 'Form' }), h('dd', { text: std.form + ' (' + bars.length + ' bars)' }),
        h('dt', { text: 'Tempo' }), h('dd', { text: std.bpm + ' bpm to start' })),
      h('div', { class: 'controls' },
        PP.btn('Play with the band', function () { J.preset = std.id; J.key = std.key; J.bpm = std.bpm; location.hash = '#jazz-band'; }, 'primary'),
        PP.btn('Open in the lead sheet', function () { loadStandard(std); location.hash = '#jazz-compose'; })),
      (std.tags || []).length ? h('div', { class: 'meta' }, std.tags.map(function (t) { return h('span', { class: 'chip', text: t }); })) : null,
      std.ref ? h('p', { class: 'small muted' }, h('a', { href: std.ref, target: '_blank', rel: 'noopener', text: 'More on Learn Jazz Standards' }), ' (opens in a new tab; needs internet). Their page is a separate resource; the chords and analysis here are our own.') : null));
    const chartBox = h('section', { class: 'panel' }, h('h2', { text: 'Chart' }),
      h('p', { class: 'small muted', text: std.minor
        ? 'Roman numerals are read from the relative major, ' + M.pretty(M.pcName(numPc, false)) + ', so the home chord ' + M.pretty(std.key) + 'm shows as vi.'
        : 'Roman numerals are read from ' + M.pretty(std.key) + '.' }));
    let at = 0;
    std.sections.forEach(function (sec) {
      chartBox.appendChild(h('h3', { class: 'std-sec', text: sec[0] }));
      const grid = h('div', { class: 'chart' });
      for (let i = at; i < at + sec[1]; i++) {
        const cell = h('div', { class: 'bar' }, h('span', { class: 'bn', text: String(i + 1) }));
        bars[i].forEach(function (sym) {
          cell.appendChild(h('span', { class: 'ch' }, h('span', { class: 'sym', text: M.prettySym(sym) }), h('span', { class: 'rn', text: M.romanFor(numPc, sym) })));
        });
        grid.appendChild(cell);
      }
      chartBox.appendChild(grid);
      at += sec[1];
    });
    root.appendChild(chartBox);
    const dl = h('dl', { class: 'std-analysis' });
    std.analysis.forEach(function (a) { dl.appendChild(h('dt', { text: 'Bars ' + a.bars })); dl.appendChild(h('dd', { text: a.text })); });
    root.appendChild(h('section', { class: 'panel prose' }, h('h2', { text: 'Analysis' }), dl));
    root.appendChild(h('section', { class: 'panel prose' },
      h('h2', { text: 'Improvise' }), h('p', { text: (isGtr() && std.improvGtr ? std.improvGtr : std.improv) }),
      h('h2', { text: 'Voicing exercise' }), h('p', { text: (isGtr() && std.voicingGtr ? std.voicingGtr : std.voicing) }),
      h('h2', { text: 'Tip' }), h('p', { text: std.tip })));
    const links = std.theory.map(function (id) { return (PP.THEORY || []).filter(function (x) { return x.id === id; })[0]; }).filter(Boolean);
    if (links.length) {
      root.appendChild(h('section', { class: 'panel prose related' }, h('h2', { text: 'Theory behind it' }),
        h('ul', { class: 'related-list' }, links.map(function (t) { return h('li', {}, h('a', { href: '#theory-' + t.id, text: t.title })); }))));
    }
  }
  function standardsView(root, id) {
    if (!id) { standardsList(root); return; }
    const std = stdById(id);
    if (std) { standardDetail(root, std); return; }
    root.appendChild(h('section', { class: 'panel prose' }, h('p', { text: 'That tune is not in the list.' }), h('p', {}, h('a', { href: '#jazz-standards', text: 'See all standards' }))));
  }

  // ---------- container ----------
  const TABS = [['band', 'Band'], ['standards', 'Standards'], ['voicings', 'Voicings'], ['improv', 'Improvise'], ['compose', 'Compose']];
  function view(root, tab, cleanup) {
    let stdId = null;
    if (tab && tab.indexOf('std-') === 0) { stdId = tab.slice(4); tab = 'standards'; }
    tab = TABS.some(function (t) { return t[0] === tab; }) ? tab : 'band';
    J.tab = tab;
    root.appendChild(h('header', { class: 'page-head' }, h('p', { class: 'eyebrow', text: 'Advanced' }), h('h1', { text: 'Jazz Lab' }),
      h('p', { class: 'lead', text: 'Tools for the goal of the course: play over changes, improvise your own lines and write your own tunes.' })));
    root.appendChild(h('nav', { class: 'subtabs', 'aria-label': 'Jazz Lab sections' }, TABS.map(function (t) {
      return h('a', { href: '#jazz-' + t[0], class: t[0] === tab ? 'on' : '', 'aria-current': t[0] === tab ? 'page' : null, text: t[1] });
    })));
    if (tab === 'band') bandView(root, cleanup);
    else if (tab === 'standards') standardsView(root, stdId);
    else if (tab === 'voicings') voicingsView(root);
    else if (tab === 'improv') improvView(root);
    else composeView(root);
  }

  PP.jazzLab = { view: view, PRESETS: PRESETS, chartFor: chartFor, presetById: presetById };
})(window.PP);
