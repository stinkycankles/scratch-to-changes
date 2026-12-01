/* Staff notation: draws lesson exercises, drills and lead-sheet chords as SVG, no library.
   PP.notation.render(seqOrEvents, opts) -> {el, svg, highlight(i), clear(), count}
   - seqOrEvents: a sequence string ("C4 D4:2~ D4 E4+G4 _:1") or [{names:[...], beats, label, tie}]
   - A token ending in "~" is tied into the next event (same pitch: one sound, two written notes).
   - Event index i matches the token index in the sequence string, so playSeq's step index lines up.
   opts:
   - meter: beats per bar in quarter notes (old option, still works); timeSig: [n, d], e.g. [6, 8]
   - key: number of sharps (+) or flats (-), or a key name ('Bb', 'F#m', 'Eb')
   - clef: 'treble' | 'bass' | 'grand' (default: chosen from the range)
   - label: aria-label
   Spelling comes straight from the written names (Bb stays B-flat). Accidentals carry through the
   bar like printed music, and the key signature is respected. */
(function () {
  const PP = window.PP = window.PP || {};
  const M = PP.music;
  const NS = 'http://www.w3.org/2000/svg';
  const STEP = 5;               // half a line gap
  const STAFF_H = 8 * STEP;     // 5 lines
  const TREBLE_BOTTOM = 30;     // E4 as a diatonic index (oct*7 + letter)
  const BASS_BOTTOM = 18;       // G2
  const MAX_W = 720;
  const ACC = { '1': '♯', '-1': '♭', '0': '♮', '2': '𝄪', '-2': '𝄫' };
  // Key signatures: letter indices (C=0 ... B=6) in the order they appear, and their treble-staff positions.
  const SHARP_LI = [3, 0, 4, 1, 5, 2, 6], SHARP_D = [38, 35, 39, 36, 33, 37, 34];
  const FLAT_LI = [6, 2, 5, 1, 4, 0, 3], FLAT_D = [34, 37, 33, 36, 32, 35, 31];
  const KEYS = {
    'C': 0, 'G': 1, 'D': 2, 'A': 3, 'E': 4, 'B': 5, 'F#': 6, 'C#': 7,
    'F': -1, 'Bb': -2, 'Eb': -3, 'Ab': -4, 'Db': -5, 'Gb': -6, 'Cb': -7,
    'Am': 0, 'Em': 1, 'Bm': 2, 'F#m': 3, 'C#m': 4, 'G#m': 5, 'D#m': 6, 'A#m': 7,
    'Dm': -1, 'Gm': -2, 'Cm': -3, 'Fm': -4, 'Bbm': -5, 'Ebm': -6, 'Abm': -7
  };

  function el(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    return e;
  }

  // ---------- input ----------
  function fromSeq(str) {
    return String(str).trim().split(/\s+/).filter(Boolean).map(function (tok) {
      const tie = tok.indexOf('~') >= 0;
      const parts = tok.replace(/~/g, '').split(':');
      const beats = parts[1] ? parseFloat(parts[1]) : 1;
      const head = parts[0].split('!')[0];
      // Guitar parts ("5/3", "C4@5", "5/5h") become plain note names here; tab.js draws the rest.
      return { names: head === '_' ? [] : head.split('+').map(function (n) {
        if (M.parseName(n)) return n;
        const g = M.gtr && M.gtr.part(n);
        return g ? g.name : n;
      }), beats: beats, tie: tie };
    });
  }
  // shift: octaves to write the note above its sound (1 for guitar).
  function noteOf(name, shift) {
    const p = M.parseName(name);
    if (!p || p.oct === null) return null;
    const o = p.oct + (shift || 0);
    return { li: p.li, acc: p.acc, oct: o, d: o * 7 + p.li, midi: p.midi + 12 * (shift || 0), key: p.letter + o };
  }
  function keyCount(k) {
    if (typeof k === 'number') return Math.max(-7, Math.min(7, Math.round(k)));
    if (typeof k === 'string' && k in KEYS) return KEYS[k];
    return 0;
  }

  // Lead-sheet chart ([[sym, sym], [sym], ...]) to events: one per chord, root from octave 4 upward.
  function chordEvents(chart) {
    const out = [];
    chart.forEach(function (bar) {
      bar.forEach(function (sym) {
        const c = M.parseChord(sym);
        let names = c ? M.chordNames(c.root, c.q).slice() : [];
        if (names.length > 5) names.splice(2, 1); // drop the fifth first, it adds the least
        names = names.slice(0, 5);
        let prev = -1;
        const placed = names.map(function (n) {
          let oct = 4, p = M.parseName(n + oct);
          while (p.midi <= prev) { oct++; p = M.parseName(n + oct); }
          prev = p.midi;
          return n + oct;
        });
        out.push({ names: placed, beats: 4 / bar.length, label: M.prettySym(sym) });
      });
    });
    return out;
  }

  // ---------- durations ----------
  function near(a, b) { return Math.abs(a - b) < 0.02; }
  // flag is a count: 0, 1 (eighth) or 2 (sixteenth).
  function shape(beats) {
    if (beats >= 3.98) return { head: 'whole', stem: false, flag: 0, dot: false };
    if (near(beats, 3)) return { head: 'open', stem: true, flag: 0, dot: true };
    if (beats >= 1.98) return { head: 'open', stem: true, flag: 0, dot: false };
    if (near(beats, 1.5)) return { head: 'fill', stem: true, flag: 0, dot: true };
    if (near(beats, 0.667) || near(beats, 0.67)) return { head: 'fill', stem: true, flag: 0, dot: false, trip: true };
    if (near(beats, 0.333) || near(beats, 0.33)) return { head: 'fill', stem: true, flag: 1, dot: false, trip: true };
    if (near(beats, 0.75)) return { head: 'fill', stem: true, flag: 1, dot: true };
    if (beats >= 0.98) return { head: 'fill', stem: true, flag: 0, dot: false };
    if (near(beats, 0.375)) return { head: 'fill', stem: true, flag: 2, dot: true };
    if (beats < 0.3) return { head: 'fill', stem: true, flag: 2, dot: false };
    return { head: 'fill', stem: true, flag: 1, dot: false };
  }

  // ---------- render ----------
  function render(input, opts) {
    opts = opts || {};
    const ts = opts.timeSig || [opts.meter || 4, 4];
    const barLen = ts[0] * 4 / ts[1];
    const beamUnit = (ts[1] === 8 && ts[0] % 3 === 0) ? 1.5 : 1;
    const ks = keyCount(opts.key);
    const keyAcc = [0, 0, 0, 0, 0, 0, 0];
    for (let k = 0; k < Math.abs(ks); k++) keyAcc[(ks > 0 ? SHARP_LI : FLAT_LI)[k]] = ks > 0 ? 1 : -1;
    const ksW = ks ? Math.abs(ks) * 9 + 6 : 0;

    const evs = (typeof input === 'string' ? fromSeq(input) : input).map(function (e) {
      return { notes: e.names.map(function (n) { return noteOf(n, opts.octave); }).filter(Boolean), beats: e.beats || 1, label: e.label || '', tie: !!e.tie };
    });
    // Swung eighths (2/3 + 1/3 of a beat) are written as plain eighths under a "Swing" marking,
    // the way lead sheets show them, instead of a "3" over every note.
    let swing = false;
    evs.forEach(function (e) { e.shown = e.beats; });
    for (let k = 0; k + 1 < evs.length; k++) {
      if (near(evs[k].beats, 0.667) && near(evs[k + 1].beats, 0.333)) { evs[k].shown = evs[k + 1].shown = 0.5; swing = true; k++; }
    }
    const all = [];
    evs.forEach(function (e) { e.notes.forEach(function (n) { all.push(n); }); });
    let clefs;
    if (opts.clef === 'treble') clefs = ['treble'];
    else if (opts.clef === 'bass') clefs = ['bass'];
    else if (opts.clef === 'grand') clefs = ['treble', 'bass'];
    else if (all.every(function (n) { return n.midi >= 57; })) clefs = ['treble'];
    else if (all.every(function (n) { return n.midi <= 64; })) clefs = ['bass'];
    else clefs = ['treble', 'bass'];
    const grand = clefs.length === 2;
    function staffOf(n) { return grand ? (n.midi >= 60 ? 0 : 1) : 0; }
    function bottomOf(s) { return clefs[s] === 'treble' ? TREBLE_BOTTOM : BASS_BOTTOM; }

    // Accidentals per bar (key signature as the default), bar positions, tied-over notes.
    let pos = 0, barStart = 0, barState = {};
    const items = []; // events and barlines in order
    evs.forEach(function (e, i) {
      const prev = i > 0 && evs[i - 1].tie ? evs[i - 1] : null;
      e.notes.forEach(function (n) {
        if (prev && prev.notes.some(function (m) { return m.midi === n.midi; })) { n.show = false; n.tiedIn = true; return; }
        const had = n.key in barState ? barState[n.key] : keyAcc[n.li];
        n.show = n.acc !== had;
        barState[n.key] = n.acc;
      });
      e.pos = pos - barStart;
      items.push({ ev: e, i: i });
      pos += e.beats;
      const r = pos / barLen;
      if (Math.abs(r - Math.round(r)) < 0.01) {
        barStart = pos;
        if (i < evs.length - 1) { items.push({ bar: true }); barState = {}; }
      }
    });

    // Vertical room: ledger lines and stems beyond the staff.
    const ext = clefs.map(function () { return { up: 0, down: 0 }; });
    all.forEach(function (n) {
      const s = staffOf(n), b = bottomOf(s);
      ext[s].up = Math.max(ext[s].up, (n.d - (b + 8)) * STEP);
      ext[s].down = Math.max(ext[s].down, (b - n.d) * STEP);
    });
    const hasLabels = evs.some(function (e) { return e.label; });
    const tops = [];
    let y = (hasLabels ? 22 : 0) + 26 + Math.max(0, ext[0].up);
    tops.push(y);
    let sysH = y + STAFF_H;
    if (grand) {
      y = sysH + Math.max(44, 22 + ext[0].down + 22 + ext[1].up);
      tops.push(y);
      sysH = y + STAFF_H;
    }
    sysH += 26 + Math.max(0, ext[clefs.length - 1].down);

    // Widths.
    items.forEach(function (it) {
      if (it.bar) { it.w = 14; return; }
      const e = it.ev;
      const accs = e.notes.filter(function (n) { return n.show; }).length;
      it.accW = accs ? (accs > 1 ? 22 : 12) : 0;
      it.w = Math.max(it.accW + 18 + Math.min(4, e.shown) * 11 + (shape(e.shown).flag ? 6 : 0) + (e.tie ? 6 : 0),
        e.label ? e.label.length * 8 + 10 : 0);
    });

    // Break into systems at barlines.
    const HEAD_FIRST = 76 + ksW, HEAD = 50 + ksW;
    const systems = [];
    let cur = [], curW = HEAD_FIRST, measure = [], mW = 0;
    function flushMeasure() {
      if (!measure.length) return;
      if (cur.length && curW + mW > MAX_W) { systems.push(cur); cur = []; curW = HEAD; }
      cur = cur.concat(measure); curW += mW; measure = []; mW = 0;
    }
    items.forEach(function (it) {
      if (it.bar) { measure.push(it); mW += it.w; flushMeasure(); }
      else { measure.push(it); mW += it.w; }
    });
    flushMeasure();
    if (cur.length) systems.push(cur);
    if (!systems.length) systems.push([]);
    systems.forEach(function (sys) { while (sys.length && sys[sys.length - 1].bar) sys.pop(); });

    const widths = systems.map(function (sys, si) {
      return sys.reduce(function (a, it) { return a + it.w; }, si ? HEAD : HEAD_FIRST) + 14;
    });

    // Pass 1: x positions.
    systems.forEach(function (sys, si) {
      let x = si ? HEAD : HEAD_FIRST;
      sys.forEach(function (it) {
        it.si = si; it.x0 = x;
        if (!it.bar) it.nx = x + it.accW + 9;
        x += it.w;
      });
    });

    // Beam groups: flagged notes that start and end inside one beat (or dotted-quarter in 6/8),
    // in the same bar, system and staff. Triplets keep their flags and "3".
    const beams = [];
    function staffOfEvent(e) {
      const s0 = staffOf(e.notes[0]);
      return e.notes.every(function (n) { return staffOf(n) === s0; }) ? s0 : -1;
    }
    systems.forEach(function (sys, si) {
      let grp = [], unit = -1, gs = -1;
      function close() {
        if (grp.length >= 2) {
          const s = gs, b = bottomOf(s), top = si * sysH + tops[s];
          const yOf = function (d) { return top + (b + 8 - d) * STEP; };
          let sum = 0, cnt = 0;
          grp.forEach(function (it) { it.ev.notes.forEach(function (n) { sum += n.d; cnt++; }); });
          const up = sum / cnt < b + 4;
          let by = up ? yOf(b + 4) : yOf(b + 4);
          grp.forEach(function (it) {
            const ds = it.ev.notes.map(function (n) { return n.d; });
            if (up) by = Math.min(by, yOf(Math.max.apply(null, ds)) - 30);
            else by = Math.max(by, yOf(Math.min.apply(null, ds)) + 30);
          });
          const beam = { s: s, up: up, y: by, members: grp, si: si };
          grp.forEach(function (it) { it.beam = beam; });
          beams.push(beam);
        }
        grp = []; unit = -1; gs = -1;
      }
      sys.forEach(function (it) {
        if (it.bar) { close(); return; }
        const e = it.ev, sh = shape(e.shown);
        const s = e.notes.length ? staffOfEvent(e) : -1;
        const u0 = Math.floor(e.pos / beamUnit + 1e-6), u1 = Math.floor((e.pos + e.beats) / beamUnit - 1e-6);
        const ok = e.notes.length && sh.flag > 0 && !sh.trip && s >= 0 && u0 === u1;
        if (!ok) { close(); return; }
        if (grp.length && (u0 !== unit || s !== gs)) close();
        grp.push(it); unit = u0; gs = s;
      });
      close();
    });

    const W = Math.max.apply(null, widths.concat([160]));
    const H = systems.length * sysH;
    const svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, class: 'notation', role: 'img',
      'aria-label': opts.label || ('Staff notation, ' + evs.length + ' events') });
    const groups = [];
    const sysG = [];

    // Pass 2: draw.
    systems.forEach(function (sys, si) {
      const oy = si * sysH, right = widths[si] - 4;
      const g0 = el('g', {}); svg.appendChild(g0); sysG[si] = g0;
      clefs.forEach(function (c, s) {
        const top = oy + tops[s];
        for (let k = 0; k < 5; k++) g0.appendChild(el('line', { x1: 4, y1: top + k * 2 * STEP, x2: right, y2: top + k * 2 * STEP, class: 'sl' }));
        const bottom = top + STAFF_H;
        g0.appendChild(el('text', { x: 8, y: c === 'treble' ? bottom + 3.5 : top + 28.5, class: 'clef' }, c === 'treble' ? '𝄞' : '𝄢'));
        // Guitar: a small 8 under the clef says it sounds an octave lower than written.
        if (c === 'treble' && opts.octave === 1) g0.appendChild(el('text', { x: 18, y: bottom + 17, class: 'oct8', 'text-anchor': 'middle' }, '8'));
        if (si === 0 && s === 0 && swing) g0.appendChild(el('text', { x: 6, y: top - 12, class: 'trip swing' }, 'Swing'));
        // Key signature, on every system.
        const shift = c === 'treble' ? 0 : -14, b = bottomOf(s);
        for (let k = 0; k < Math.abs(ks); k++) {
          const d = (ks > 0 ? SHARP_D : FLAT_D)[k] + shift;
          g0.appendChild(el('text', { x: 40 + k * 9, y: top + (b + 8 - d) * STEP + 4, class: 'acc', 'text-anchor': 'middle' }, ks > 0 ? '♯' : '♭'));
        }
        if (si === 0) {
          g0.appendChild(el('text', { x: 54 + ksW, y: top + 2 * STEP * 2 - 1, class: 'ts' }, String(ts[0])));
          g0.appendChild(el('text', { x: 54 + ksW, y: bottom - 1, class: 'ts' }, String(ts[1])));
        }
      });
      const sTop = oy + tops[0], sBot = oy + tops[clefs.length - 1] + STAFF_H;
      g0.appendChild(el('line', { x1: 4, y1: sTop, x2: 4, y2: sBot, class: 'bl' }));
      g0.appendChild(el('line', { x1: right, y1: sTop, x2: right, y2: sBot, class: si === systems.length - 1 ? 'bl end' : 'bl' }));

      sys.forEach(function (it) {
        if (it.bar) { g0.appendChild(el('line', { x1: it.x0 + it.w / 2, y1: sTop, x2: it.x0 + it.w / 2, y2: sBot, class: 'bl' })); return; }
        const g = el('g', { class: 'ev' });
        svg.appendChild(g); groups[it.i] = g;
        drawEvent(g, it, it.nx, oy, si);
      });
    });

    // Beams, drawn into the first member's group so they light up with it.
    beams.forEach(function (bm) {
      const g = groups[bm.members[0].i];
      const sx = bm.members.map(function (it) { return bm.up ? it.nx + 6 : it.nx - 6; });
      const TH = 4.5;
      const yy = function (level) { return bm.up ? bm.y + level * 7 : bm.y - level * 7 - TH; };
      const bar = function (x1, x2, level) {
        g.appendChild(el('rect', { x: Math.min(x1, x2) - 0.6, y: yy(level), width: Math.abs(x2 - x1) + 1.2, height: TH, class: 'beam' }));
      };
      bar(sx[0], sx[sx.length - 1], 0);
      const fl = bm.members.map(function (it) { return shape(it.ev.shown).flag; });
      fl.forEach(function (f, k) {
        if (f < 2) return;
        if (k + 1 < fl.length && fl[k + 1] >= 2) bar(sx[k], sx[k + 1], 1);
        else if (!(k > 0 && fl[k - 1] >= 2)) bar(sx[k], k === fl.length - 1 ? sx[k] - 8 : sx[k] + 8, 1);
      });
    });

    // Ties: a curve from each tied note to the same pitch in the next event.
    evs.forEach(function (e, i) {
      if (!e.tie || i + 1 >= evs.length || !groups[i]) return;
      const nxt = evs[i + 1];
      e.notes.forEach(function (n) {
        const m = nxt.notes.find(function (q) { return q.midi === n.midi; });
        if (!m || n.hx === undefined || m.hx === undefined) return;
        const dir = n.up ? 1 : -1;
        if (n.si === m.si) tie(groups[i], n.hx + 6, m.hx - 6, n.hy + dir * 6, dir);
        else {
          tie(groups[i], n.hx + 6, widths[n.si] - 6, n.hy + dir * 6, dir);
          tie(groups[i], (n.si + 1 === m.si ? HEAD : HEAD) - 14, m.hx - 6, m.hy + dir * 6, dir);
        }
      });
    });
    function tie(g, x1, x2, y0, dir) {
      if (x2 - x1 < 4) return;
      const mid = (x1 + x2) / 2, h = Math.min(9, 3 + (x2 - x1) * 0.12);
      g.appendChild(el('path', {
        d: 'M' + x1 + ' ' + y0 + ' Q' + mid + ' ' + (y0 + dir * h) + ' ' + x2 + ' ' + y0 +
           ' Q' + mid + ' ' + (y0 + dir * (h - 2.4)) + ' ' + x1 + ' ' + y0 + 'Z',
        class: 'tie'
      }));
    }

    function drawEvent(g, it, x, oy, si) {
      const e = it.ev, sh = shape(e.shown);
      if (e.label) g.appendChild(el('text', { x: x - 6, y: oy + 16, class: 'lab' }, e.label));
      if (!e.notes.length) {
        clefs.forEach(function (c, s) { drawRest(g, x, oy + tops[s], e.shown); });
        return;
      }
      let tripY = Infinity;
      clefs.forEach(function (c, s) {
        const notes = e.notes.filter(function (n) { return staffOf(n) === s; }).sort(function (a, b) { return a.d - b.d; });
        if (!notes.length) return;
        const top = oy + tops[s], b = bottomOf(s);
        const yOf = function (d) { return top + (b + 8 - d) * STEP; };
        const avg = notes.reduce(function (a, n) { return a + n.d; }, 0) / notes.length;
        const beam = it.beam && it.beam.s === s ? it.beam : null;
        const up = beam ? beam.up : avg < b + 4;
        // Seconds: push the upper note of a tight pair to the other side of the stem.
        let lastShift = false;
        notes.forEach(function (n, k) {
          const tight = k > 0 && notes[k - 1].d === n.d - 1 && !lastShift;
          n.dx = tight ? (up ? 11 : -11) : 0; lastShift = tight;
        });
        // Ledger lines.
        const lo = notes[0].d, hi = notes[notes.length - 1].d;
        const anyShift = notes.some(function (n) { return n.dx; });
        const lx1 = x - 11 - (anyShift && !up ? 11 : 0), lx2 = x + 11 + (anyShift && up ? 11 : 0);
        for (let d = b - 2; d >= lo; d -= 2) g.appendChild(el('line', { x1: lx1, y1: yOf(d), x2: lx2, y2: yOf(d), class: 'sl led' }));
        for (let d = b + 10; d <= hi; d += 2) g.appendChild(el('line', { x1: lx1, y1: yOf(d), x2: lx2, y2: yOf(d), class: 'sl led' }));
        // Accidentals, stacked top-down in columns so they don't collide.
        const cols = [];
        notes.slice().reverse().forEach(function (n) {
          if (!n.show) return;
          let c = 0;
          while (cols[c] !== undefined && cols[c] - n.d < 6) c++;
          cols[c] = n.d;
          const ax = x - 12 - c * 10 - (anyShift && !up ? 11 : 0);
          g.appendChild(el('text', { x: ax, y: yOf(n.d) + (Math.abs(n.acc) === 2 ? 3 : 4), class: 'acc', 'text-anchor': 'middle' }, ACC[String(n.acc)]));
        });
        // Heads and dots.
        notes.forEach(function (n) {
          const ny = yOf(n.d), nx = x + n.dx;
          n.hx = nx; n.hy = ny; n.up = sh.stem ? up : false; n.si = si;
          if (sh.head === 'whole') g.appendChild(el('ellipse', { cx: nx, cy: ny, rx: 7.5, ry: 4.6, class: 'nh open whole' }));
          else g.appendChild(el('ellipse', { cx: nx, cy: ny, rx: 6.4, ry: 4.6, transform: 'rotate(-18 ' + nx + ' ' + ny + ')', class: 'nh ' + sh.head }));
          if (sh.dot) {
            const onLine = (n.d - b) % 2 === 0;
            g.appendChild(el('circle', { cx: x + 12 + (anyShift && up ? 11 : 0), cy: ny - (onLine ? STEP : 0), r: 1.7, class: 'dot' }));
          }
        });
        // Stem and flags (no flags when beamed).
        if (sh.stem) {
          const sx = up ? x + 6 : x - 6;
          const y1 = up ? yOf(lo) : yOf(hi);
          const y2 = beam ? beam.y : (up ? Math.min(yOf(hi) - 32, yOf(b + 4)) : Math.max(yOf(lo) + 32, yOf(b + 4)));
          g.appendChild(el('line', { x1: sx, y1: y1, x2: sx, y2: y2, class: 'stem' }));
          if (sh.flag && !beam) {
            const dy = up ? 1 : -1;
            for (let f = 0; f < sh.flag; f++) {
              const fy = y2 + f * 7 * dy;
              g.appendChild(el('path', { d: 'M' + sx + ' ' + fy + ' c 1 ' + 7 * dy + ' 9 ' + 9 * dy + ' 7 ' + 19 * dy, class: 'flag' }));
            }
          }
          tripY = Math.min(tripY, up ? y2 - 4 : yOf(hi) - 10);
        } else tripY = Math.min(tripY, yOf(hi) - 10);
      });
      if (sh.trip && tripY < Infinity) g.appendChild(el('text', { x: x + 2, y: tripY, class: 'trip', 'text-anchor': 'middle' }, '3'));
    }

    function drawRest(g, x, top, beats) {
      const mid = top + 4 * STEP;
      if (beats >= 3.98) { g.appendChild(el('rect', { x: x - 6, y: top + 2 * STEP, width: 12, height: 5, class: 'rest' })); return; }
      if (beats >= 1.98) {
        g.appendChild(el('rect', { x: x - 6, y: mid - 5, width: 12, height: 5, class: 'rest' }));
        if (near(beats, 3)) g.appendChild(el('circle', { cx: x + 10, cy: mid - 7, r: 1.7, class: 'dot' }));
        return;
      }
      const glyph = beats >= 0.98 ? '𝄽' : beats < 0.3 ? '𝄿' : '𝄾';
      g.appendChild(el('text', { x: x, y: mid + (beats >= 0.98 ? 9 : 6), class: 'rest-g', 'text-anchor': 'middle' }, glyph));
      if (near(beats, 1.5) || near(beats, 0.75)) g.appendChild(el('circle', { cx: x + 9, cy: mid - 3, r: 1.7, class: 'dot' }));
    }

    const wrap = document.createElement('div');
    wrap.className = 'notation-wrap';
    wrap.appendChild(svg);
    let on = null;
    return {
      el: wrap,
      svg: svg,
      count: evs.length,
      highlight: function (i) {
        if (on) on.classList.remove('on');
        on = groups[i] || null;
        if (on) on.classList.add('on');
      },
      clear: function () { if (on) on.classList.remove('on'); on = null; }
    };
  }

  PP.notation = { render: render, fromSeq: fromSeq, chordEvents: chordEvents, keyCount: keyCount };
})();
