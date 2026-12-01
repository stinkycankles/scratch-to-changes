/* gtr-engine.js: guitar shapes on top of M.gtr (music.js): CAGED, pentatonic boxes, seven positions,
   triads and sevenths on string sets, drop 2 and drop 3. Strings are numbered 1 (high E) to 6 (low E).
   Frets in a shape are listed from string 6 down to string 1; null means the string is not played. */
window.PP = window.PP || {};
(function (PP) {
  const M = PP.music, G = M.gtr;
  const pc = function (m) { return ((m % 12) + 12) % 12; };
  const semis = function (iv) { return M.placeIvs(0, [iv])[0]; };

  // Every fret of one string (0..max) as {string, fret, midi, pc}.
  function stringNotes(s, max) {
    const out = [];
    for (let f = 0; f <= (max === undefined ? G.FRETS : max); f++) out.push({ string: s, fret: f, midi: G.at(s, f), pc: pc(G.at(s, f)) });
    return out;
  }
  // The whole neck for a set of pitch classes.
  function onNeck(pcs, max) {
    const out = [];
    for (let s = 1; s <= 6; s++) stringNotes(s, max).forEach(function (n) { if (pcs.indexOf(n.pc) >= 0) out.push(n); });
    return out;
  }
  function scalePcs(rootPc, scale) { return M.SCALES[scale].iv.map(function (iv) { return pc(rootPc + semis(iv)); }); }
  function chordPcs(rootPc, q) { return M.CHORDS[q].iv.map(function (iv) { return pc(rootPc + semis(iv)); }); }

  // ---- CAGED: five movable shapes. Frets are relative to r, the fret of the root on the shape's root string. ----
  const CAGED = {
    maj: {
      C: { rootString: 5, f: [null, 0, -1, -3, -2, -3] },
      A: { rootString: 5, f: [null, 0, 2, 2, 2, 0] },
      G: { rootString: 6, f: [0, -1, -3, -3, -3, 0] },
      E: { rootString: 6, f: [0, 2, 2, 1, 0, 0] },
      D: { rootString: 4, f: [null, null, 0, 2, 3, 2] }
    },
    min: {
      C: { rootString: 5, f: [null, 0, -2, -3, -2, null] },
      A: { rootString: 5, f: [null, 0, 2, 2, 1, 0] },
      G: { rootString: 6, f: [0, -2, -3, -3, 0, 0] },
      E: { rootString: 6, f: [0, 2, 2, 0, 0, 0] },
      D: { rootString: 4, f: [null, null, 0, 2, 3, 1] }
    }
  };
  // One CAGED shape for a root pitch class, placed as low on the neck as it fits.
  function cagedShape(rootPc, shape, quality) {
    const q = quality || 'maj', t = CAGED[q][shape];
    if (!t) return null;
    let r = pc(rootPc - pc(G.openOf(t.rootString)));
    const used = t.f.filter(function (x) { return x !== null; });
    const lo = Math.min.apply(null, used);
    while (r + lo < 0) r += 12;
    const frets = t.f.map(function (x) { return x === null ? null : r + x; });
    const notes = [];
    frets.forEach(function (f, i) { if (f !== null) notes.push({ string: 6 - i, fret: f, midi: G.at(6 - i, f), pc: pc(G.at(6 - i, f)) }); });
    const fr = notes.map(function (n) { return n.fret; });
    return { shape: shape, quality: q, frets: frets, notes: notes, rootString: t.rootString, rootFret: r, low: Math.min.apply(null, fr), high: Math.max.apply(null, fr) };
  }
  // All five shapes, lowest on the neck first.
  function caged(rootPc, quality) {
    return ['C', 'A', 'G', 'E', 'D'].map(function (s) { return cagedShape(rootPc, s, quality); })
      .sort(function (a, b) { return a.low - b.low || a.high - b.high; });
  }

  // ---- Scale positions: `per` notes on each string, climbing the scale from a start note on string 6 ----
  function boxFrom(pcs, startFret, per) {
    const notes = [];
    let cur = G.at(6, startFret);
    for (let s = 6; s >= 1; s--) {
      for (let k = 0; k < per; k++) {
        notes.push({ string: s, fret: cur - G.openOf(s), midi: cur, pc: pc(cur) });
        cur++; while (pcs.indexOf(pc(cur)) < 0) cur++;
      }
    }
    return notes;
  }
  // Positions of a scale, lowest on the neck first: 2 per string for pentatonics (5 boxes), 3 per string for seven-note scales (7 positions).
  function positionsOf(rootPc, scale) {
    const pcs = scalePcs(rootPc, scale);
    const per = pcs.length === 5 ? 2 : 3;
    const out = pcs.map(function (p, i) {
      const notes = boxFrom(pcs, pc(p - pc(G.openOf(6))), per);
      const fr = notes.map(function (n) { return n.fret; });
      return { degree: i + 1, startPc: p, perString: per, notes: notes, low: Math.min.apply(null, fr), high: Math.max.apply(null, fr) };
    });
    out.sort(function (a, b) { return a.low - b.low || a.high - b.high; });
    out.forEach(function (o, i) { o.index = i; });
    return out;
  }
  function pentatonicBoxes(rootPc, minor) { return positionsOf(rootPc, minor ? 'minpent' : 'majpent'); }
  function sevenPositions(rootPc, scale) { return positionsOf(rootPc, scale || 'major'); }

  // ---- Voicings on string sets ----
  // spec = {base, offs}: semitones of the lowest note above the root, then each note above that lowest note.
  // strings run low to high. Picks the lowest bass fret that keeps the fretted notes within 5 frets.
  function fit(rootPc, spec, strings, names) {
    const bassPc = pc(rootPc + spec.base);
    for (let f0 = 0; f0 <= 17; f0++) {
      const bass = G.at(strings[0], f0);
      if (pc(bass) !== bassPc) continue;
      const notes = strings.map(function (s, i) {
        const midi = bass + spec.offs[i];
        return { string: s, fret: midi - G.openOf(s), midi: midi, pc: pc(midi), iv: names ? names[i] : '' };
      });
      if (!notes.every(function (n) { return n.fret >= 0 && n.fret <= G.FRETS; })) continue;
      const fr = notes.map(function (n) { return n.fret; }).filter(function (x) { return x > 0; });
      if (fr.length && Math.max.apply(null, fr) - Math.min.apply(null, fr) > 4) continue;
      const frets = [null, null, null, null, null, null];
      notes.forEach(function (n) { frets[6 - n.string] = n.fret; });
      return { frets: frets, notes: notes, strings: strings.slice() };
    }
    return null;
  }
  // Close-position chord tones for inversion `inv`, as {base, list:[{off, iv}]} ascending above the bass.
  function closeList(q, inv) {
    const ivs = M.CHORDS[q].iv, n = ivs.length;
    const raw = [];
    for (let i = 0; i < n; i++) raw.push({ s: semis(ivs[(inv + i) % n]) + ((inv + i) >= n ? 12 : 0), iv: ivs[(inv + i) % n] });
    return { base: raw[0].s, list: raw.map(function (o) { return { off: o.s - raw[0].s, iv: o.iv }; }) };
  }
  const INV_NAMES = ['Root position', '1st inversion', '2nd inversion', '3rd inversion'];
  function build(rootPc, c, list, strings, label, inv, style) {
    list = list.slice().sort(function (a, b) { return a.off - b.off; });
    const low = list[0].off;
    const v = fit(rootPc, { base: c.base + low, offs: list.map(function (n) { return n.off - low; }) }, strings, list.map(function (n) { return n.iv; }));
    return v ? { inversion: inv, label: label, style: style, frets: v.frets, notes: v.notes, strings: v.strings } : null;
  }
  // Triad on three adjacent strings (low to high, e.g. [3,2,1]), one per inversion.
  function triads(rootPc, q, strings) {
    return [0, 1, 2].map(function (inv) {
      const c = closeList(q, inv);
      return build(rootPc, c, c.list, strings, INV_NAMES[inv], inv, 'triad');
    }).filter(Boolean);
  }
  // Seventh chord on four strings (low to high). style: 'close', 'drop2' or 'drop3'.
  // Drop 2 lowers the second note from the top by an octave; drop 3 lowers the third.
  function sevenths(rootPc, q, strings, style) {
    const out = [];
    for (let inv = 0; inv < 4; inv++) {
      const c = closeList(q, inv);
      const list = c.list.map(function (o) { return { off: o.off, iv: o.iv }; });
      if (style === 'drop2') list[list.length - 2].off -= 12;
      else if (style === 'drop3') list[list.length - 3].off -= 12;
      const v = build(rootPc, c, list, strings, INV_NAMES[inv], inv, style || 'close');
      if (v) out.push(v);
    }
    return out;
  }
  // The usual string sets. Drop 2 sits on adjacent strings, drop 3 skips one.
  const SETS = {
    triad: [[6, 5, 4], [5, 4, 3], [4, 3, 2], [3, 2, 1]],
    drop2: [[6, 5, 4, 3], [5, 4, 3, 2], [4, 3, 2, 1]],
    drop3: [[6, 4, 3, 2], [5, 3, 2, 1]]
  };
  // Midis of a voicing, lowest first.
  function midisOf(v) { return v.notes.map(function (n) { return n.midi; }).sort(function (a, b) { return a - b; }); }
  // A play string writing out string and fret for each note, e.g. "5/3+4/2+3/0!st:2".
  function toSeq(v, beats, flag) {
    return v.notes.slice().sort(function (a, b) { return b.string - a.string; })
      .map(function (n) { return n.string + '/' + n.fret; }).join('+') + (flag ? '!' + flag : '') + ':' + (beats || 2);
  }
  // A guitar voicing for a chord symbol, for the backing band: drop 2 or drop 3 for sevenths, triads otherwise,
  // choosing the one nearest the previous chord's midis so the comping moves smoothly.
  function bandVoicing(sym, prevMidis) {
    const c = M.parseChord(sym);
    if (!c || !M.CHORDS[c.q]) return null;
    const four = M.CHORDS[c.q].iv.length >= 4;
    let cands = [];
    if (four) {
      SETS.drop2.forEach(function (s) { cands = cands.concat(sevenths(c.pc, c.q, s, 'drop2')); });
      SETS.drop3.forEach(function (s) { cands = cands.concat(sevenths(c.pc, c.q, s, 'drop3')); });
    } else {
      SETS.triad.slice(1).forEach(function (s) { cands = cands.concat(triads(c.pc, c.q, s)); });
    }
    cands = cands.filter(function (v) { const m = midisOf(v); return m[0] >= 45 && m[m.length - 1] <= 79; });
    if (!cands.length) return null;
    const mean = function (a) { return a.reduce(function (x, y) { return x + y; }, 0) / a.length; };
    const target = prevMidis && prevMidis.length ? mean(prevMidis) : 60;
    let best = null, cost = Infinity;
    cands.forEach(function (v) {
      const k = Math.abs(mean(midisOf(v)) - target) + Math.max.apply(null, v.notes.map(function (n) { return n.fret; })) * 0.1;
      if (k < cost) { cost = k; best = v; }
    });
    return { midis: midisOf(best), voicing: best };
  }

  Object.assign(G, {
    stringNotes: stringNotes, onNeck: onNeck, scalePcs: scalePcs, chordPcs: chordPcs, CAGED: CAGED, cagedShape: cagedShape, caged: caged,
    positionsOf: positionsOf, pentatonicBoxes: pentatonicBoxes, sevenPositions: sevenPositions, triads: triads, sevenths: sevenths,
    SETS: SETS, midisOf: midisOf, toSeq: toSeq, bandVoicing: bandVoicing
  });
})(window.PP);
