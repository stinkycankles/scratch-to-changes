/* Staff notation: draws lesson exercises and lead-sheet chords as SVG, no library.
   PP.notation.render(seqOrEvents, {meter, label}) -> {el, highlight(i), clear(), count}
   - seqOrEvents: a sequence string ("C4 D4:2 E4+G4 _:1") or [{names:[...], beats, label}]
   - Event index i matches the token index in the sequence string, so playSeq's step index lines up.
   Spelling comes straight from the written names (Bb stays B-flat). No key signature: accidentals
   are written as needed and carry through the bar, like printed music. */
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

  function el(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    return e;
  }

  // ---------- input ----------
  function fromSeq(str) {
    return String(str).trim().split(/\s+/).filter(Boolean).map(function (tok) {
      const parts = tok.split(':');
      const beats = parts[1] ? parseFloat(parts[1]) : 1;
      return { names: parts[0] === '_' ? [] : parts[0].split('+'), beats: beats };
    });
  }
  function noteOf(name) {
    const p = M.parseName(name);
    if (!p || p.oct === null) return null;
    return { li: p.li, acc: p.acc, oct: p.oct, d: p.oct * 7 + p.li, midi: p.midi, key: p.letter + p.oct };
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
  function shape(beats) {
    if (beats >= 3.98) return { head: 'whole', stem: false, flag: false, dot: false };
    if (near(beats, 3)) return { head: 'open', stem: true, flag: false, dot: true };
    if (beats >= 1.98) return { head: 'open', stem: true, flag: false, dot: false };
    if (near(beats, 1.5)) return { head: 'fill', stem: true, flag: false, dot: true };
    if (near(beats, 0.667) || near(beats, 0.67)) return { head: 'fill', stem: true, flag: false, dot: false, trip: true };
    if (near(beats, 0.333) || near(beats, 0.33)) return { head: 'fill', stem: true, flag: true, dot: false, trip: true };
    if (near(beats, 0.75)) return { head: 'fill', stem: true, flag: true, dot: true };
    if (beats >= 0.98) return { head: 'fill', stem: true, flag: false, dot: false };
    return { head: 'fill', stem: true, flag: true, dot: false };
  }

  // ---------- render ----------
  function render(input, opts) {
    opts = opts || {};
    const meter = opts.meter || 4;
    const evs = (typeof input === 'string' ? fromSeq(input) : input).map(function (e) {
      return { notes: e.names.map(noteOf).filter(Boolean), beats: e.beats || 1, label: e.label || '' };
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
    if (all.every(function (n) { return n.midi >= 57; })) clefs = ['treble'];
    else if (all.every(function (n) { return n.midi <= 64; })) clefs = ['bass'];
    else clefs = ['treble', 'bass'];
    const grand = clefs.length === 2;
    function staffOf(n) { return grand ? (n.midi >= 60 ? 0 : 1) : 0; }
    function bottomOf(s) { return clefs[s] === 'treble' ? TREBLE_BOTTOM : BASS_BOTTOM; }

    // Accidentals per bar, and bar positions.
    let pos = 0, barState = {};
    const items = []; // events and barlines in order
    evs.forEach(function (e, i) {
      e.notes.forEach(function (n) {
        const had = n.key in barState ? barState[n.key] : 0;
        n.show = n.acc !== had;
        barState[n.key] = n.acc;
      });
      items.push({ ev: e, i: i });
      pos += e.beats;
      const r = pos / meter;
      if (Math.abs(r - Math.round(r)) < 0.01 && i < evs.length - 1) { items.push({ bar: true }); barState = {}; }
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
      it.w = Math.max(it.accW + 18 + Math.min(4, e.shown) * 11 + (shape(e.shown).flag ? 6 : 0), e.label ? e.label.length * 8 + 10 : 0);
    });

    // Break into systems at barlines.
    const HEAD_FIRST = 76, HEAD = 50;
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
    const W = Math.max.apply(null, widths.concat([160]));
    const H = systems.length * sysH;
    const svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, class: 'notation', role: 'img',
      'aria-label': opts.label || ('Staff notation, ' + evs.length + ' events') });
    const groups = [];

    systems.forEach(function (sys, si) {
      const oy = si * sysH, right = widths[si] - 4;
      const g0 = el('g', {}); svg.appendChild(g0);
      clefs.forEach(function (c, s) {
        const top = oy + tops[s];
        for (let k = 0; k < 5; k++) g0.appendChild(el('line', { x1: 4, y1: top + k * 2 * STEP, x2: right, y2: top + k * 2 * STEP, class: 'sl' }));
        const bottom = top + STAFF_H;
        g0.appendChild(el('text', { x: 8, y: c === 'treble' ? bottom + 3.5 : top + 28.5, class: 'clef' }, c === 'treble' ? '𝄞' : '𝄢'));
        if (si === 0 && s === 0 && swing) g0.appendChild(el('text', { x: 6, y: top - 12, class: 'trip swing' }, 'Swing'));
        if (si === 0) {
          g0.appendChild(el('text', { x: 54, y: top + 2 * STEP * 2 - 1, class: 'ts' }, String(meter)));
          g0.appendChild(el('text', { x: 54, y: bottom - 1, class: 'ts' }, '4'));
        }
      });
      const sTop = oy + tops[0], sBot = oy + tops[clefs.length - 1] + STAFF_H;
      g0.appendChild(el('line', { x1: 4, y1: sTop, x2: 4, y2: sBot, class: 'bl' }));
      g0.appendChild(el('line', { x1: right, y1: sTop, x2: right, y2: sBot, class: si === systems.length - 1 ? 'bl end' : 'bl' }));

      let x = si ? HEAD : HEAD_FIRST;
      sys.forEach(function (it) {
        if (it.bar) { g0.appendChild(el('line', { x1: x + it.w / 2, y1: sTop, x2: x + it.w / 2, y2: sBot, class: 'bl' })); x += it.w; return; }
        const g = el('g', { class: 'ev' });
        svg.appendChild(g); groups[it.i] = g;
        drawEvent(g, it, x + it.accW + 9, oy);
        x += it.w;
      });
    });

    function drawEvent(g, it, x, oy) {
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
        const up = avg < b + 4;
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
          if (sh.head === 'whole') g.appendChild(el('ellipse', { cx: nx, cy: ny, rx: 7.5, ry: 4.6, class: 'nh open whole' }));
          else g.appendChild(el('ellipse', { cx: nx, cy: ny, rx: 6.4, ry: 4.6, transform: 'rotate(-18 ' + nx + ' ' + ny + ')', class: 'nh ' + sh.head }));
          if (sh.dot) {
            const onLine = (n.d - b) % 2 === 0;
            g.appendChild(el('circle', { cx: x + 12 + (anyShift && up ? 11 : 0), cy: ny - (onLine ? STEP : 0), r: 1.7, class: 'dot' }));
          }
        });
        // Stem and flag.
        if (sh.stem) {
          const sx = up ? x + 6 : x - 6;
          const y1 = up ? yOf(lo) : yOf(hi);
          const y2 = up ? Math.min(yOf(hi) - 32, yOf(b + 4)) : Math.max(yOf(lo) + 32, yOf(b + 4));
          g.appendChild(el('line', { x1: sx, y1: y1, x2: sx, y2: y2, class: 'stem' }));
          if (sh.flag) {
            const dy = up ? 1 : -1;
            g.appendChild(el('path', { d: 'M' + sx + ' ' + y2 + ' c 1 ' + 7 * dy + ' 9 ' + 9 * dy + ' 7 ' + 19 * dy, class: 'flag' }));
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
      g.appendChild(el('text', { x: x, y: mid + (beats >= 0.98 ? 9 : 6), class: 'rest-g', 'text-anchor': 'middle' }, beats >= 0.98 ? '𝄽' : '𝄾'));
      if (near(beats, 1.5)) g.appendChild(el('circle', { cx: x + 9, cy: mid - 3, r: 1.7, class: 'dot' }));
    }

    const wrap = document.createElement('div');
    wrap.className = 'notation-wrap';
    wrap.appendChild(svg);
    let on = null;
    return {
      el: wrap,
      count: evs.length,
      highlight: function (i) {
        if (on) on.classList.remove('on');
        on = groups[i] || null;
        if (on) on.classList.add('on');
      },
      clear: function () { if (on) on.classList.remove('on'); on = null; }
    };
  }

  PP.notation = { render: render, fromSeq: fromSeq, chordEvents: chordEvents };
})();
