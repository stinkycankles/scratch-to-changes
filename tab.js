// Guitar tab, drawn as our own SVG, and PP.score: the one call every screen uses to show notes.
// On piano PP.score is plain notation. On guitar it adds tab and a Notation / Tab / Both switch,
// remembered per instrument in pref.score.
(function (PP) {
  const M = PP.music;
  const NS = 'http://www.w3.org/2000/svg';
  const GAP = 12;            // space between tab lines
  const TOP = 30;            // room above the top line for P.M., bends and chord names
  const SYS_H = TOP + GAP * 5 + 16;
  const MAX_W = 720;
  const LEFT = 34;           // "TAB" sign
  let uid = 0;

  function el(tag, attrs, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function lineY(oy, s) { return oy + TOP + (s - 1) * GAP; }   // string 1 on top, 6 at the bottom

  // Input to placed events. Accepts a play string, or notation-style events ({names, beats, label}).
  function events(input) {
    if (typeof input === 'string') return M.gtr.tabEvents(input);
    let hand = 0;
    return input.map(function (e) {
      const parts = (e.names || []).map(function (n) { return M.gtr.part(n); }).filter(Boolean);
      // Lead-sheet chord tones sit an octave up on paper; play them where a guitar can.
      parts.forEach(function (p) { while (p.midi > 76) { p.midi -= 12; } });
      M.gtr.place(parts, hand);
      const fr = parts.filter(function (p) { return p.fret > 0; }).map(function (p) { return p.fret; });
      if (fr.length) hand = Math.round(fr.reduce(function (a, b) { return a + b; }, 0) / fr.length);
      return { parts: parts, flags: e.flags || [], beats: e.beats || 1, tie: !!e.tie, rest: !parts.length, label: e.label || '' };
    });
  }

  function render(input, opts) {
    opts = opts || {};
    const evs = events(input);
    const barLen = (opts.timeSig ? opts.timeSig[0] * 4 / opts.timeSig[1] : (opts.meter || 4));
    // Pass 1: x positions, bar lines, system breaks.
    const systems = [[]];
    let x = LEFT + 8, pos = 0;
    const bars = [[]];
    evs.forEach(function (e, i) {
      const w = Math.max(24, Math.min(64, 16 + e.beats * 16));
      if (x + w > MAX_W - 8 && systems[systems.length - 1].length) { systems.push([]); bars.push([]); x = LEFT + 8; }
      e.sys = systems.length - 1; e.x = x + 8;
      systems[e.sys].push(i);
      x += w; pos += e.beats;
      if (Math.abs(pos / barLen - Math.round(pos / barLen)) < 0.01 && i < evs.length - 1) { bars[e.sys].push(x - 2); x += 6; }
      e.endX = x;
    });
    const widths = systems.map(function (s) {
      return s.length ? Math.min(MAX_W, evs[s[s.length - 1]].endX + 6) : LEFT + 40;
    });
    const W = Math.max.apply(null, widths), H = systems.length * SYS_H;
    const svg = el('svg', { viewBox: '0 0 ' + W + ' ' + H, width: W, height: H, class: 'tab', role: 'img', 'aria-label': opts.label ? opts.label.replace(/^Notation/, 'Tab') : 'Guitar tab' });
    const id = 'tab' + (++uid);

    // Staff lines, TAB sign, bar lines.
    systems.forEach(function (sys, si) {
      const oy = si * SYS_H, right = widths[si] - 2;
      for (let s = 1; s <= 6; s++) svg.appendChild(el('line', { x1: 2, y1: lineY(oy, s), x2: right, y2: lineY(oy, s), class: 'tl' }));
      ['T', 'A', 'B'].forEach(function (c, k) {
        svg.appendChild(el('text', { x: 14, y: lineY(oy, 1) + 15 + k * 17, class: 'tabsign', 'text-anchor': 'middle' }, c));
      });
      svg.appendChild(el('line', { x1: 2, y1: lineY(oy, 1), x2: 2, y2: lineY(oy, 6), class: 'tb' }));
      bars[si].forEach(function (bx) { svg.appendChild(el('line', { x1: bx, y1: lineY(oy, 1), x2: bx, y2: lineY(oy, 6), class: 'tb' })); });
      const last = si === systems.length - 1;
      svg.appendChild(el('line', { x1: right, y1: lineY(oy, 1), x2: right, y2: lineY(oy, 6), class: 'tb' + (last ? ' end' : '') }));
    });

    // Runs of palm mute / let ring: a label then a dashed line to the last event of the run.
    function runs(flag, text, row) {
      let start = null;
      evs.forEach(function (e, i) {
        const on = e.flags.indexOf(flag) >= 0;
        const next = evs[i + 1];
        if (on && start === null) start = i;
        if (on && (!next || next.flags.indexOf(flag) < 0 || next.sys !== e.sys)) {
          const a = evs[start], oy = e.sys * SYS_H, y = oy + row;
          svg.appendChild(el('text', { x: a.x - 6, y: y + 3, class: 'tt' }, text));
          const x0 = a.x - 6 + text.length * 5.6 + 4;
          if (e.x + 6 > x0 + 6) svg.appendChild(el('line', { x1: x0, y1: y, x2: e.x + 6, y2: y, class: 'dash' }));
          svg.appendChild(el('line', { x1: e.x + 6, y1: y - 4, x2: e.x + 6, y2: y + 4, class: 'tk' }));
          start = null;
        }
      });
    }
    runs('pm', 'P.M.', 10);
    runs('lr', 'let ring', 10);

    // Events: fret numbers with techniques.
    const groups = [];
    evs.forEach(function (e, i) {
      const oy = e.sys * SYS_H;
      const g = el('g', { class: 'ev' });
      svg.appendChild(g);
      groups.push(g);
      if (e.label) g.appendChild(el('text', { x: e.x, y: oy + 22, class: 'lab', 'text-anchor': 'middle' }, e.label));
      const next = evs[i + 1];
      e.parts.forEach(function (p) {
        if (!p.string) return;   // cannot be played on a guitar: left off the tab
        const y = lineY(oy, p.string);
        const t = el('text', { x: e.x, y: y + 4, class: 'fr', 'text-anchor': 'middle' }, e.tie ? '(' + p.fret + ')' : String(p.fret));
        g.appendChild(t);
        const tech = p.tech;
        if (!tech) return;
        const q = next && next.sys === e.sys ? next.parts.filter(function (n) { return n.string === p.string; })[0] : null;
        if ((tech === 'h' || tech === 'p') && q) {
          const x1 = e.x + 3, x2 = next.x - 3, mid = (x1 + x2) / 2;
          g.appendChild(el('path', { d: 'M' + x1 + ' ' + (y - 8) + ' Q' + mid + ' ' + (y - 16) + ' ' + x2 + ' ' + (y - 8), class: 'arc' }));
          g.appendChild(el('text', { x: mid, y: y - 15, class: 'tt', 'text-anchor': 'middle' }, tech.toUpperCase()));
        } else if (tech === 's' && q) {
          const up = q.fret > p.fret;
          g.appendChild(el('line', { x1: e.x + 7, y1: y + (up ? 3 : -3), x2: next.x - 7, y2: y + (up ? -3 : 3), class: 'arc' }));
        } else if (tech === 'b' || tech === 'bh') {
          const top = oy + TOP - 14, x0 = e.x + 7;
          g.appendChild(el('path', { d: 'M' + x0 + ' ' + (y - 2) + ' Q' + (x0 + 9) + ' ' + (y - 2) + ' ' + (x0 + 9) + ' ' + (top + 4), class: 'arc' }));
          g.appendChild(el('path', { d: 'M' + (x0 + 5.5) + ' ' + (top + 6) + ' L' + (x0 + 9) + ' ' + top + ' L' + (x0 + 12.5) + ' ' + (top + 6) + 'Z', class: 'head' }));
          g.appendChild(el('text', { x: x0 + 9, y: top - 3, class: 'tt', 'text-anchor': 'middle' }, tech === 'b' ? 'full' : '½'));
        } else if (tech === 'r') {
          const top = oy + TOP - 10, x0 = e.x + 7;
          g.appendChild(el('path', { d: 'M' + x0 + ' ' + top + ' Q' + (x0 + 9) + ' ' + top + ' ' + (x0 + 9) + ' ' + (y - 6), class: 'arc' }));
          g.appendChild(el('path', { d: 'M' + (x0 + 5.5) + ' ' + (y - 12) + ' L' + (x0 + 9) + ' ' + (y - 6) + ' L' + (x0 + 12.5) + ' ' + (y - 12) + 'Z', class: 'head' }));
        } else if (tech === 'v') {
          let d = 'M' + (e.x - 6) + ' ' + (oy + TOP - 8);
          for (let k = 0; k < 4; k++) d += ' q2 -3 4 0 q2 3 4 0';
          g.appendChild(el('path', { d: d, class: 'arc' }));
        }
      });
      if (e.rest) g.appendChild(el('circle', { cx: e.x, cy: lineY(oy, 3.5), r: 0, class: 'restmark' }));
    });

    const wrap = document.createElement('div');
    wrap.className = 'notation-wrap tab-wrap';
    wrap.id = id;
    wrap.appendChild(svg);
    let on = -1;
    function clear() { if (on >= 0 && groups[on]) groups[on].classList.remove('on'); on = -1; }
    function highlight(i) {
      clear();
      if (groups[i]) { groups[i].classList.add('on'); on = i; }
    }
    return { el: wrap, svg: svg, count: groups.length, highlight: highlight, clear: clear };
  }

  // ---------- PP.score: notation, tab or both ----------
  const MODES = [['notation', 'Notation'], ['tab', 'Tab'], ['both', 'Both']];
  function instrument() {
    const pref = PP.store && PP.store.s && PP.store.s.pref;
    return (pref && pref.instrument) || 'piano';
  }
  function modeFor(inst) {
    const pref = PP.store && PP.store.s && PP.store.s.pref;
    const m = pref && pref.score && pref.score[inst];
    return MODES.some(function (x) { return x[0] === m; }) ? m : 'both';
  }
  function saveMode(inst, m) {
    const pref = PP.store && PP.store.s && PP.store.s.pref;
    if (!pref) return;
    if (!pref.score || typeof pref.score !== 'object') pref.score = {};
    pref.score[inst] = m;
    PP.store.save();
  }

  function score(input, opts) {
    opts = opts || {};
    const inst = opts.instrument || instrument();
    if (inst !== 'guitar') return PP.notation.render(input, opts);
    // Guitar: treble clef written an octave above the sound.
    const nOpts = Object.assign({}, opts, { clef: 'treble', octave: 1 });
    const staff = PP.notation.render(input, nOpts);
    const tab = render(input, opts);
    const box = document.createElement('div');
    box.className = 'score';
    const bar = document.createElement('div');
    bar.className = 'score-bar';
    const seg = document.createElement('div');
    seg.className = 'seg score-seg';
    seg.setAttribute('role', 'group');
    seg.setAttribute('aria-label', 'Show notation, tab or both');
    const note = document.createElement('p');
    note.className = 'score-note';
    note.textContent = 'Guitar music is written an octave higher than it sounds.';
    let mode = modeFor(inst);
    function apply() {
      staff.el.hidden = mode === 'tab';
      tab.el.hidden = mode === 'notation';
      note.hidden = mode === 'tab';
      Array.prototype.forEach.call(seg.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.m === mode)); });
    }
    MODES.forEach(function (x) {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.m = x[0];
      b.textContent = x[1];
      b.addEventListener('click', function () { mode = x[0]; saveMode(inst, mode); apply(); });
      seg.appendChild(b);
    });
    bar.append(seg, note);
    box.append(bar, staff.el, tab.el);
    apply();
    return {
      el: box, svg: staff.svg, tabSvg: tab.svg, count: staff.count,
      highlight: function (i) { staff.highlight(i); tab.highlight(i); },
      clear: function () { staff.clear(); tab.clear(); }
    };
  }

  PP.tab = { render: render, events: events };
  PP.score = score;
})(window.PP);
