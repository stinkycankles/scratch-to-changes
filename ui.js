/* ui.js: DOM helper, storage, keyboard, staff, widgets. */
window.PP = window.PP || {};
(function (PP) {
  const M = PP.music;

  // ---------- tiny DOM helper ----------
  function h(tag, props) {
    const el = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (k) {
      const v = props[k];
      if (v === undefined || v === null || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'style') el.style.cssText = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    });
    for (let i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, c) {
    if (c === null || c === undefined || c === false) return;
    if (Array.isArray(c)) c.forEach(function (x) { add(el, x); });
    else if (typeof c === 'string' || typeof c === 'number') el.appendChild(document.createTextNode(c));
    else el.appendChild(c);
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  let uid = 0;
  function nextId(p) { uid++; return (p || 'f') + uid; }
  function select(label, options, value, onChange) {
    const id = nextId('sel');
    const s = h('select', { id: id });
    options.forEach(function (o) {
      const op = h('option', { value: o[0], text: o[1] });
      if (String(o[0]) === String(value)) op.selected = true;
      s.appendChild(op);
    });
    s.addEventListener('change', function () { onChange(s.value); });
    return h('div', { class: 'field' }, h('label', { for: id, text: label }), s);
  }
  function btn(text, onClick, cls) { return h('button', { class: 'btn ' + (cls || ''), type: 'button', onclick: onClick, text: text }); }

  // ---------- storage ----------
  const store = (function () {
    const KEY = 'scratchToChanges.v1';
    const shape = PP.shape;
    let root = shape.toRoot({});
    const listeners = [];
    // Old or damaged saves load with defaults (shape.toRoot), and version 1 saves move under inst.piano.
    function current() { const i = root.pref.instrument; return shape.INSTRUMENTS.indexOf(i) >= 0 ? i : 'piano'; }
    // PP.store.s is a stable view: sections read and write the current instrument's namespace,
    // pref reads and writes the shared root. Views holding PP.store.s keep working after replace().
    const view = {};
    shape.SECTIONS.concat('tune', 'events').forEach(function (k) {
      Object.defineProperty(view, k, { enumerable: true,
        get: function () { return root.inst[current()][k]; },
        set: function (v) { root.inst[current()][k] = v; } });
    });
    Object.defineProperty(view, 'pref', { enumerable: true, get: function () { return root.pref; }, set: function (v) { root.pref = shape.isObj(v) ? v : {}; } });
    function load() {
      let d = null;
      try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) { d = null; }
      root = shape.toRoot(d);
    }
    function write() { try { localStorage.setItem(KEY, JSON.stringify(root)); } catch (e) {} }
    function save() { write(); listeners.forEach(function (f) { try { f(); } catch (e) {} }); }
    // Swap in new data (from sync or backup) without telling save listeners. Accepts v1 or v2 shapes.
    function replace(obj) { root = shape.toRoot(JSON.parse(JSON.stringify(obj || {}))); write(); }
    // The running practice timer lives under its own key: it is per device, so it never syncs or lands in a backup.
    const ACTIVE = 'scratchToChanges.active';
    function getActive() {
      try { const a = JSON.parse(localStorage.getItem(ACTIVE)); return a && typeof a === 'object' && !Array.isArray(a) && a.mode ? a : null; } catch (e) { return null; }
    }
    function setActive(a) {
      try { if (a) localStorage.setItem(ACTIVE, JSON.stringify(a)); else localStorage.removeItem(ACTIVE); } catch (e) {}
    }
    load();
    write();
    return {
      getActive: getActive, setActive: setActive,
      get s() { return view; }, get root() { return root; },
      inst: function (name) { return root.inst[name] || null; },
      current: current, save: save, replace: replace,
      onSave: function (f) { listeners.push(f); },
      reset: function () { root = shape.toRoot({}); save(); }
    };
  })();

  function today() { return new Date().toLocaleDateString('en-CA'); }
  function dayKey(offset) { const d = new Date(); d.setDate(d.getDate() - offset); return d.toLocaleDateString('en-CA'); }

  // Theory widgets: a fretboard on the guitar side, the piano keyboard otherwise.
  function widgetKb(opts) {
    if (PP.shell && PP.shell.instrument && PP.shell.instrument() === 'guitar' && PP.jazzKb) return PP.jazzKb(opts.lo, opts.hi);
    return Keyboard(opts);
  }

  // ---------- keyboard ----------
  function Keyboard(opts) {
    opts = opts || {};
    const lo = opts.lo || 48, hi = opts.hi || 84;
    const labels = opts.labels || 'c';
    const whites = [];
    for (let m = lo; m <= hi; m++) if (!M.isBlack(m)) whites.push(m);
    const n = whites.length;
    const keys = {};
    const kb = h('div', { class: 'kb', style: '--n:' + n, role: 'group', 'aria-label': 'Piano keyboard, touch or click to play' });
    whites.forEach(function (m) {
      const label = labels === 'all' ? M.pcName(m, false).replace('b', '') : labels === 'c' && m % 12 === 0 ? 'C' + (Math.floor(m / 12) - 1) : '';
      const k = h('div', { class: 'wk', 'data-m': m, 'aria-label': M.midiName(m, true) },
        h('span', { class: 'mk' }), h('span', { class: 'lab', text: label }));
      kb.appendChild(k); keys[m] = k;
    });
    for (let m = lo; m <= hi; m++) {
      if (!M.isBlack(m)) continue;
      const idx = whites.indexOf(m - 1);
      if (idx < 0) continue;
      const k = h('div', { class: 'bk', 'data-m': m, style: 'left:' + ((idx + 1) / n * 100) + '%', 'aria-label': M.midiName(m, true) }, h('span', { class: 'mk' }));
      kb.appendChild(k); keys[m] = k;
    }
    const wrap = h('div', { class: 'kb-scroll' }, kb);
    const api = { el: wrap, keys: keys, lo: lo, hi: hi, onNote: null };
    const down = {};
    function start(pid, m) {
      const v = PP.audio.noteOn(m);
      down[pid] = { m: m, v: v };
      if (keys[m]) keys[m].classList.add('down');
      if (api.onNote) api.onNote(m);
    }
    function end(pid) {
      const d = down[pid];
      if (!d) return;
      d.v.release();
      if (keys[d.m]) keys[d.m].classList.remove('down');
      delete down[pid];
    }
    kb.addEventListener('pointerdown', function (e) {
      const k = e.target.closest('[data-m]');
      if (!k) return;
      e.preventDefault();
      PP.activeKb = api;
      try { kb.setPointerCapture(e.pointerId); } catch (x) {}
      start(e.pointerId, +k.dataset.m);
    });
    kb.addEventListener('pointermove', function (e) {
      const d = down[e.pointerId];
      if (!d) return;
      const t = document.elementFromPoint(e.clientX, e.clientY);
      const k = t && t.closest ? t.closest('[data-m]') : null;
      if (k && kb.contains(k) && +k.dataset.m !== d.m) { end(e.pointerId); start(e.pointerId, +k.dataset.m); }
    });
    ['pointerup', 'pointercancel'].forEach(function (ev) { kb.addEventListener(ev, function (e) { end(e.pointerId); }); });
    api.press = function (m) { const pid = 'kbd' + m; if (!down[pid]) { PP.activeKb = api; start(pid, m); } };
    api.release = function (m) { end('kbd' + m); };
    api.flash = function (midis, ms, cls) {
      midis.forEach(function (m) {
        const k = keys[m];
        if (!k) return;
        k.classList.add(cls || 'lit');
        setTimeout(function () { k.classList.remove(cls || 'lit'); }, ms || 400);
      });
    };
    api.setMarks = function (map, names) {
      Object.keys(keys).forEach(function (m) {
        const k = keys[m];
        k.classList.remove('hint', 'soft', 'root', 'guide', 'wrong');
        k.querySelector('.mk').textContent = '';
      });
      Object.keys(map || {}).forEach(function (m) {
        const k = keys[m];
        if (!k) return;
        k.classList.add(map[m]);
        if (names && names[m]) k.querySelector('.mk').textContent = M.pretty(names[m]);
      });
    };
    api.clear = function () { api.setMarks({}); };
    api.scrollToMiddle = function () {
      requestAnimationFrame(function () {
        const target = keys[60] || keys[lo];
        if (target && wrap.scrollWidth > wrap.clientWidth) wrap.scrollLeft = target.offsetLeft - wrap.clientWidth / 2 + 20;
      });
    };
    PP.activeKb = api;
    return api;
  }

  // ---------- staff ----------
  // clef: 'treble' | 'bass'; note: midi of a natural note
  function staffSvg(clef, note) {
    const W = 220, H = 150, step = 6, yBottom = 108;
    const bottomD = clef === 'treble' ? 30 : 18; // E4, G2 as diatonic index (C0 = 0)
    const LPC = [0, 2, 4, 5, 7, 9, 11];
    function dIndex(m) {
      const oct = Math.floor(m / 12) - 1, pc = m % 12;
      return oct * 7 + LPC.indexOf(pc);
    }
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('class', 'staff');
    svg.setAttribute('role', 'img');
    svg.setAttribute('aria-label', (clef === 'treble' ? 'Treble' : 'Bass') + ' clef staff with one note');
    function line(x1, y1, x2, y2, cls) {
      const l = document.createElementNS(ns, 'line');
      l.setAttribute('x1', x1); l.setAttribute('y1', y1); l.setAttribute('x2', x2); l.setAttribute('y2', y2); l.setAttribute('class', cls || 'sl');
      svg.appendChild(l);
    }
    for (let i = 0; i < 5; i++) line(10, yBottom - i * 12, W - 10, yBottom - i * 12);
    const clefText = document.createElementNS(ns, 'text');
    clefText.setAttribute('x', 16); clefText.setAttribute('y', clef === 'treble' ? 112 : 94);
    clefText.setAttribute('class', 'clef');
    clefText.textContent = clef === 'treble' ? '𝄞' : '𝄢';
    svg.appendChild(clefText);
    if (note !== undefined && note !== null) {
      const dd = dIndex(note) - bottomD;
      const x = 128;
      for (let lv = -2; lv >= dd; lv -= 2) line(x - 14, yBottom - lv * step, x + 14, yBottom - lv * step);
      for (let lv = 10; lv <= dd; lv += 2) line(x - 14, yBottom - lv * step, x + 14, yBottom - lv * step);
      const y = yBottom - dd * step;
      const e = document.createElementNS(ns, 'ellipse');
      e.setAttribute('cx', x); e.setAttribute('cy', y); e.setAttribute('rx', 8); e.setAttribute('ry', 5.8);
      e.setAttribute('class', 'nh'); e.setAttribute('transform', 'rotate(-18 ' + x + ' ' + y + ')');
      svg.appendChild(e);
      const up = dd < 4;
      line(up ? x + 7.5 : x - 7.5, y, up ? x + 7.5 : x - 7.5, up ? y - 34 : y + 34, 'stem');
    }
    return svg;
  }

  // ---------- widgets ----------
  const ROOTS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  const rootOptions = ROOTS.map(function (r) { return [r, M.pretty(r)]; });
  function rootMidi(name, base) { const p = M.parseName(name); return M.rootMidiNear(p.pc, base || 60); }

  // onStep(i) gets the index of each sounding event (same as its token index in seq), for staff highlighting.
  function playOn(kb, seq, bpm, onEnd, onStep) {
    return PP.audio.playSeq(seq, bpm, function (midis, ms, i) { kb.flash(midis, ms * 0.9); if (onStep) onStep(i); }, { onEnd: onEnd });
  }

  function chips(names, cls) {
    return h('div', { class: 'chips' }, names.map(function (n, i) { return h('span', { class: 'chip ' + (cls || ''), text: M.pretty(n) }); }));
  }

  function stepPattern(ivs) {
    const semis = ivs.map(function (iv) { return M.IV[iv][0]; }).concat([12]);
    const out = [];
    for (let i = 1; i < semis.length; i++) { const d = semis[i] - semis[i - 1]; out.push(d === 1 ? 'H' : d === 2 ? 'W' : d === 3 ? 'W+H' : String(d)); }
    return out.join(' ');
  }
  const W = {};

  W.scaleExplorer = function (init) {
    init = init || {};
    let root = init.root || 'C', scale = init.scale || 'major';
    const kb = widgetKb({ lo: 48, hi: 84 });
    const out = h('div', { class: 'readout' });
    function render() {
      const names = M.scaleNames(root, scale);
      const S = M.SCALES[scale];
      const rm = rootMidi(root, 60);
      const mids = M.scaleMidis(rm, scale, false);
      const map = {}, nm = {};
      for (let m = kb.lo; m <= kb.hi; m++) {
        const idx = mids.findIndex(function (x) { return ((x - m) % 12 + 12) % 12 === 0; });
        if (idx >= 0) { map[m] = idx === 0 ? 'root' : 'hint'; nm[m] = names[idx]; }
      }
      kb.setMarks(map, nm);
      out.innerHTML = '';
      out.appendChild(h('div', { class: 'big', text: M.pretty(root) + ' ' + S.name }));
      out.appendChild(chips(names.concat([names[0]])));
      out.appendChild(h('p', { class: 'small mono', text: 'Degrees: ' + S.iv.map(M.pretty).join('  ') }));
      out.appendChild(h('p', { class: 'small mono', text: 'Steps: ' + stepPattern(S.iv) }));
    }
    function play(down) {
      const rm = rootMidi(root, 60);
      const up = M.scaleMidis(rm, scale, true);
      const seq = up.concat(down ? up.slice(0, -1).reverse() : []).map(function (m) { return { midis: [m], beats: 1 }; });
      PP.audio.stopAll();
      playOn(kb, seq, 150);
    }
    const ui = h('div', { class: 'widget' },
      h('div', { class: 'controls' },
        select('Root', rootOptions, root, function (v) { root = v; render(); }),
        select('Scale', Object.keys(M.SCALES).map(function (k) { return [k, M.SCALES[k].name]; }), scale, function (v) { scale = v; render(); }),
        btn('Play up', function () { play(false); }, 'primary'),
        btn('Up and down', function () { play(true); })),
      out, kb.el);
    render(); kb.scrollToMiddle();
    return ui;
  };

  W.chordExplorer = function (init) {
    init = init || {};
    let root = init.root || 'C', q = init.q || 'maj7', inv = 0;
    const kb = widgetKb({ lo: 48, hi: 84 });
    const out = h('div', { class: 'readout' });
    function voiced() {
      const names = M.chordNames(root, q);
      const mids = M.chordMidis(root, q, rootMidi(root, 48));
      let n = names.slice(), m = mids.slice();
      const k = Math.min(inv, m.length - 1);
      for (let i = 0; i < k; i++) { m.push(m.shift() + 12); n.push(n.shift()); }
      return { names: n, mids: m };
    }
    function render() {
      const C = M.CHORDS[q];
      if (inv > C.iv.length - 1) inv = 0;
      const v = voiced();
      const map = {}, nm = {};
      v.mids.forEach(function (m, i) { map[m] = (v.names[i] === M.chordNames(root, q)[0]) ? 'root' : 'hint'; nm[m] = v.names[i]; });
      kb.setMarks(map, nm);
      out.innerHTML = '';
      out.appendChild(h('div', { class: 'big' }, M.prettySym(root + C.sym), h('span', { class: 'muted', text: '  ' + C.name })));
      out.appendChild(chips(v.names));
      out.appendChild(h('p', { class: 'small mono', text: 'Formula: ' + C.iv.map(M.pretty).join(' ') }));
    }
    function play(arp) {
      const v = voiced();
      PP.audio.stopAll();
      if (arp) playOn(kb, v.mids.map(function (m) { return { midis: [m], beats: 1 }; }), 130);
      else { PP.audio.playNotes(v.mids, 2); kb.flash(v.mids, 1500); }
    }
    const invSel = h('div');
    function buildInv() {
      invSel.innerHTML = '';
      invSel.appendChild(select('Inversion', M.CHORDS[q].iv.map(function (_, i) { return [i, i === 0 ? 'Root position' : i === 1 ? '1st inversion' : i === 2 ? '2nd inversion' : i === 3 ? '3rd inversion' : 'Inversion ' + i]; }).slice(0, 4), inv, function (v) { inv = +v; render(); }));
    }
    const ui = h('div', { class: 'widget' },
      h('div', { class: 'controls' },
        select('Root', rootOptions, root, function (v) { root = v; render(); }),
        select('Chord type', Object.keys(M.CHORDS).map(function (k) { return [k, M.CHORDS[k].name]; }), q, function (v) { q = v; inv = 0; buildInv(); render(); }),
        invSel,
        btn('Play chord', function () { play(false); }, 'primary'),
        btn('Arpeggio', function () { play(true); })),
      out, kb.el);
    buildInv(); render(); kb.scrollToMiddle();
    return ui;
  };

  W.intervalExplorer = function () {
    let root = 'C';
    const kb = widgetKb({ lo: 48, hi: 84 });
    const out = h('div', { class: 'readout' }, h('p', { class: 'muted', text: 'Pick an interval to hear it. It plays one note after the other, then together.' }));
    const grid = h('div', { class: 'ivgrid' });
    M.INTERVALS.filter(function (i) { return i.s >= 1 && i.s <= 12; }).forEach(function (iv) {
      grid.appendChild(h('button', { class: 'btn small', type: 'button', onclick: function () { show(iv); }, text: iv.ab + ' · ' + iv.s }));
    });
    function show(iv) {
      const r = rootMidi(root, 60), top = r + iv.s;
      kb.setMarks((function () { const o = {}; o[r] = 'root'; o[top] = 'guide'; return o; })(), (function () { const o = {}; o[r] = M.pcName(r, false); o[top] = M.pcName(top, false); return o; })());
      PP.audio.stopAll();
      PP.audio.playSeq([{ midis: [r], beats: 1 }, { midis: [top], beats: 1 }, { midis: [r, top], beats: 2 }], 90);
      out.innerHTML = '';
      out.appendChild(h('div', { class: 'big', text: iv.n }));
      out.appendChild(h('p', { class: 'small', text: iv.s + ' semitone' + (iv.s > 1 ? 's' : '') + ' above ' + M.pretty(root) + '.' + (M.SONGS[iv.s] ? ' Memory hook: ' + M.SONGS[iv.s] + '.' : '') }));
    }
    const ui = h('div', { class: 'widget' },
      h('div', { class: 'controls' }, select('Lower note', rootOptions, root, function (v) { root = v; })), grid, out, kb.el);
    kb.scrollToMiddle();
    return ui;
  };

  W.circle = function () {
    const KEYS = [
      ['C', 'Am', 0], ['G', 'Em', 1], ['D', 'Bm', 2], ['A', 'F#m', 3], ['E', 'C#m', 4], ['B', 'G#m', 5],
      ['Gb', 'Ebm', -6], ['Db', 'Bbm', -5], ['Ab', 'Fm', -4], ['Eb', 'Cm', -3], ['Bb', 'Gm', -2], ['F', 'Dm', -1]
    ];
    const SH = ['F', 'C', 'G', 'D', 'A', 'E', 'B'], FL = ['B', 'E', 'A', 'D', 'G', 'C', 'F'];
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '-160 -160 320 320'); svg.setAttribute('class', 'circle'); svg.setAttribute('role', 'group');
    svg.setAttribute('aria-label', 'Circle of fifths. Choose a key.');
    const info = h('div', { class: 'readout' });
    const kb = widgetKb({ lo: 48, hi: 84 });
    let sel = 0;
    function pt(r, a) { return [Math.cos(a) * r, Math.sin(a) * r]; }
    function sector(r1, r2, a1, a2) {
      const p1 = pt(r2, a1), p2 = pt(r2, a2), p3 = pt(r1, a2), p4 = pt(r1, a1);
      return 'M' + p1 + ' A' + r2 + ',' + r2 + ' 0 0 1 ' + p2 + ' L' + p3 + ' A' + r1 + ',' + r1 + ' 0 0 0 ' + p4 + ' Z';
    }
    const groups = [];
    KEYS.forEach(function (k, i) {
      const a = (i * 30 - 90) * Math.PI / 180, a1 = a - 15 * Math.PI / 180, a2 = a + 15 * Math.PI / 180;
      const g = document.createElementNS(ns, 'g'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', k[0] + ' major');
      const p1 = document.createElementNS(ns, 'path'); p1.setAttribute('d', sector(84, 150, a1, a2)); p1.setAttribute('class', 'seg');
      const p2 = document.createElementNS(ns, 'path'); p2.setAttribute('d', sector(46, 84, a1, a2)); p2.setAttribute('class', 'seg minor');
      const t1 = document.createElementNS(ns, 'text'); const c1 = pt(117, a); t1.setAttribute('x', c1[0]); t1.setAttribute('y', c1[1] + 5); t1.setAttribute('class', 'lbl'); t1.textContent = M.pretty(k[0]);
      const t2 = document.createElementNS(ns, 'text'); const c2 = pt(65, a); t2.setAttribute('x', c2[0]); t2.setAttribute('y', c2[1] + 4); t2.setAttribute('class', 'lbl small'); t2.textContent = M.pretty(k[1]);
      [p1, p2, t1, t2].forEach(function (x) { g.appendChild(x); });
      g.addEventListener('click', function () { choose(i, true); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(i, true); } });
      svg.appendChild(g); groups.push(g);
    });
    function choose(i, sound) {
      sel = i;
      groups.forEach(function (g, j) { g.classList.toggle('on', j === i); });
      const k = KEYS[i], n = k[2];
      const accs = n === 0 ? 'no sharps or flats' : n > 0 ? n + (n === 1 ? ' sharp' : ' sharps') + ' (' + SH.slice(0, n).map(M.pretty).map(function (x) { return x + '♯'; }).join(' ') + ')' : (-n) + (n === -1 ? ' flat' : ' flats') + ' (' + FL.slice(0, -n).map(function (x) { return x + '♭'; }).join(' ') + ')';
      const rootName = k[0];
      const d = M.diatonic(rootName, false);
      const names = M.scaleNames(rootName, 'major');
      const rm = rootMidi(rootName, 60);
      const mids = M.scaleMidis(rm, 'major', false);
      const map = {}, nm = {};
      for (let m = kb.lo; m <= kb.hi; m++) {
        const idx = mids.findIndex(function (x) { return ((x - m) % 12 + 12) % 12 === 0; });
        if (idx >= 0) { map[m] = idx === 0 ? 'root' : 'hint'; nm[m] = names[idx]; }
      }
      kb.setMarks(map, nm);
      info.innerHTML = '';
      info.appendChild(h('div', { class: 'big', text: M.pretty(rootName) + ' major' }));
      info.appendChild(h('p', { class: 'small', text: 'Key signature: ' + accs + '. Relative minor: ' + M.pretty(k[1]) + '.' }));
      info.appendChild(h('p', { class: 'small mono', text: 'Chords: ' + d.map(function (x) { return M.prettySym(x.sym); }).join('  ') }));
      info.appendChild(h('div', { class: 'controls' },
        btn('Play scale', function () { PP.audio.stopAll(); playOn(kb, M.scaleMidis(rm, 'major', true).map(function (m) { return { midis: [m], beats: 1 }; }), 160); }, 'primary'),
        btn('Play I–IV–V–I', function () {
          PP.audio.stopAll();
          const ch = [0, 3, 4, 0].map(function (di) { return M.chordMidis(d[di].root, d[di].q, M.rootMidiNear(M.parseName(d[di].root).pc, 55)); });
          playOn(kb, ch.map(function (c) { return { midis: c, beats: 2 }; }), 100);
        })));
      if (sound) { PP.audio.stopAll(); playOn(kb, M.scaleMidis(rm, 'major', true).map(function (m) { return { midis: [m], beats: 1 }; }), 200); }
    }
    const ui = h('div', { class: 'widget circle-wrap' }, h('div', { class: 'circle-grid' }, svg, info), kb.el);
    choose(0, false); kb.scrollToMiddle();
    return ui;
  };

  W.diatonic = function (init) {
    init = init || {};
    let root = init.root || 'C', sev = init.sevenths !== false;
    const kb = widgetKb({ lo: 48, hi: 84 });
    const table = h('div', { class: 'dtable' });
    function chordMids(c) { return M.chordMidis(c.root, c.q, M.rootMidiNear(M.parseName(c.root).pc, 55)); }
    function showChord(c) {
      const mids = chordMids(c), names = M.chordNames(c.root, c.q), map = {}, nm = {};
      mids.forEach(function (m, i) { map[m] = i === 0 ? 'root' : 'hint'; nm[m] = names[i]; });
      kb.setMarks(map, nm);
      PP.audio.stopAll(); PP.audio.playNotes(mids, 2);
    }
    function render() {
      const d = M.diatonic(root, sev);
      table.innerHTML = '';
      d.forEach(function (c) {
        table.appendChild(h('button', { class: 'dcell', type: 'button', onclick: function () { showChord(c); } },
          h('span', { class: 'roman', text: c.roman }), h('span', { class: 'sym', text: M.prettySym(c.sym) }), h('span', { class: 'func', text: c.func })));
      });
    }
    const ui = h('div', { class: 'widget' },
      h('div', { class: 'controls' },
        select('Key', rootOptions, root, function (v) { root = v; render(); }),
        select('Chords', [['3', 'Triads'], ['4', 'Seventh chords']], sev ? '4' : '3', function (v) { sev = v === '4'; render(); }),
        btn('Play all in order', function () {
          const d = M.diatonic(root, sev);
          PP.audio.stopAll();
          playOn(kb, d.map(function (c) { return { midis: chordMids(c), beats: 2 }; }).concat([{ midis: chordMids(d[0]).map(function (m) { return m + 12; }), beats: 3 }]), 100);
        }, 'primary')),
      table, kb.el);
    render(); kb.scrollToMiddle();
    return ui;
  };

  W.rhythmLab = function () {
    let bpm = 90;
    const PATTERNS = [
      { name: 'Quarter notes', bpb: 4, hits: [0, 1, 2, 3], note: 'One sound per beat. This is the pulse.' },
      { name: 'Eighth notes', bpb: 4, hits: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5], note: 'Two sounds per beat. Count 1-and-2-and-3-and-4-and.' },
      { name: 'Swung eighths', bpb: 4, swing: true, hits: [0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5], note: 'The "and" lands two thirds of the way through the beat. This is the jazz long-short.' },
      { name: 'Dotted quarter + eighth', bpb: 4, hits: [0, 1.5, 2, 3.5], note: 'Long, short, long, short.' },
      { name: 'Syncopation', bpb: 4, hits: [0, 1.5, 2.5, 3], note: 'Accents land on the "and" instead of the beat.' },
      { name: 'Charleston', bpb: 4, swing: true, hits: [0, 1.5], note: 'Beat 1, then the "and" of 2. The classic jazz comping rhythm.' },
      { name: 'Waltz (3/4)', bpb: 3, hits: [0, 1, 2], note: 'Three beats per bar, strong-weak-weak.' },
      { name: 'Triplets', bpb: 4, hits: [0, 1 / 3, 2 / 3, 1, 4 / 3, 5 / 3, 2, 7 / 3, 8 / 3, 3, 10 / 3, 11 / 3], note: 'Three even sounds per beat.' }
    ];
    const viz = h('div', { class: 'rviz' });
    const sw = h('div', { class: 'small muted', text: 'Pick a pattern. Two bars play with a click on every beat.' });
    function draw(p) {
      viz.innerHTML = '';
      const bar = h('div', { class: 'rbar', style: '--bpb:' + p.bpb });
      for (let b = 0; b < p.bpb; b++) bar.appendChild(h('span', { class: 'rtick', style: 'left:' + (b / p.bpb * 100) + '%', text: String(b + 1) }));
      p.hits.forEach(function (at) {
        let a = at;
        if (p.swing && Math.abs((a % 1) - 0.5) < 0.001) a = Math.floor(a) + 2 / 3;
        bar.appendChild(h('span', { class: 'rdot', style: 'left:' + (a / p.bpb * 100) + '%' }));
      });
      viz.appendChild(bar);
    }
    const list = h('div', { class: 'plist' });
    PATTERNS.forEach(function (p) {
      list.appendChild(h('button', {
        class: 'btn', type: 'button', text: p.name, onclick: function () {
          PP.audio.stopAll(); draw(p); sw.textContent = p.note;
          PP.audio.playPattern(p.hits.map(function (at, i) { return { at: at, accent: at % p.bpb === 0 || (p.name === 'Syncopation' && at % 1 !== 0), n: 72 }; }), 2, p.bpb, bpm, p.swing);
        }
      }));
    });
    const sl = h('input', { type: 'range', min: 50, max: 160, value: bpm, id: 'rl-bpm', oninput: function () { bpm = +sl.value; lab.textContent = bpm + ' bpm'; } });
    const lab = h('span', { class: 'mono', text: bpm + ' bpm' });
    draw(PATTERNS[0]);
    return h('div', { class: 'widget' }, h('div', { class: 'controls' }, h('div', { class: 'field' }, h('label', { for: 'rl-bpm', text: 'Tempo' }), sl), lab), list, viz, sw);
  };

  W.noteReader = function () {
    let clef = 'treble', level = 1, score = 0, tries = 0, cur = null, locked = false;
    const holder = h('div', { class: 'staff-holder' });
    const fb = h('div', { class: 'feedback', 'aria-live': 'polite' });
    const stat = h('div', { class: 'small muted' });
    const NAT = [0, 2, 4, 5, 7, 9, 11];
    const kb = widgetKb({ lo: 48, hi: 84, labels: 'c' });
    function range() {
      const t = clef === 'treble';
      if (level === 1) return t ? [60, 67] : [48, 55];
      if (level === 2) return t ? [60, 72] : [48, 60];
      return t ? [57, 79] : [41, 62];
    }
    function pick() {
      const r = range(); const pool = [];
      for (let m = r[0]; m <= r[1]; m++) if (NAT.indexOf(m % 12) >= 0) pool.push(m);
      let m; do { m = pool[Math.floor(Math.random() * pool.length)]; } while (cur && m === cur.m && pool.length > 1);
      return m;
    }
    function ask() {
      locked = false;
      const c = clef === 'mixed' ? (Math.random() < 0.5 ? 'treble' : 'bass') : clef;
      const prev = clef; clef = c; const m = pick(); clef = prev;
      cur = { m: m, clef: c };
      holder.innerHTML = ''; holder.appendChild(staffSvg(c, m));
      fb.textContent = 'Which note is this?'; fb.className = 'feedback';
      kb.setMarks({});
      stat.textContent = tries ? 'Score ' + score + ' of ' + tries : 'No answers yet';
    }
    function answer(letter) {
      if (locked) return;
      locked = true; tries++;
      const right = M.pcName(cur.m, false)[0] === letter;
      if (right) score++;
      const o = {}; o[cur.m] = right ? 'hint' : 'guide'; kb.setMarks(o, (function () { const x = {}; x[cur.m] = M.pcName(cur.m, false); return x; })());
      PP.audio.playNotes([cur.m], 1);
      fb.textContent = right ? 'Correct: ' + M.pcName(cur.m, false) + (cur.m === 60 ? ' (middle C)' : '') : 'That was ' + M.pcName(cur.m, false) + (cur.m === 60 ? ' (middle C)' : '') + '.';
      fb.className = 'feedback ' + (right ? 'good' : 'bad');
      stat.textContent = 'Score ' + score + ' of ' + tries;
      setTimeout(ask, right ? 900 : 1700);
    }
    const letters = h('div', { class: 'letters' }, ['C', 'D', 'E', 'F', 'G', 'A', 'B'].map(function (l) { return h('button', { class: 'btn letter', type: 'button', text: l, onclick: function () { answer(l); } }); }));
    const ui = h('div', { class: 'widget' },
      h('div', { class: 'controls' },
        select('Clef', [['treble', 'Treble'], ['bass', 'Bass'], ['mixed', 'Both']], clef, function (v) { clef = v; ask(); }),
        select('Range', [['1', 'Five notes (C position)'], ['2', 'One octave'], ['3', 'Full staff and ledger lines']], level, function (v) { level = +v; ask(); })),
      holder, fb, letters, stat, kb.el);
    ask(); kb.scrollToMiddle();
    return ui;
  };

  W.voicingLab = function () {
    let key = 'C', kind = 'major', startType = 'A';
    const kb = widgetKb({ lo: 36, hi: 79 });
    const cards = h('div', { class: 'vcards' });
    const staffBox = h('div', { class: 'vstaff' });
    let staff = null;
    const NOTE = ROOTS;
    // Name plus the octave that gives this exact midi (handles Cb and B#).
    function withOct(n, m) {
      for (let o = Math.floor(m / 12) - 2; o <= Math.floor(m / 12); o++) { const p = M.parseName(n + o); if (p && p.midi === m) return n + o; }
      return M.pcName(m % 12, false) + (Math.floor(m / 12) - 1);
    }
    function chordsFor() {
      const kp = M.parseName(key).pc, sh = M.useSharps(key);
      const nm = function (s) { return M.pcName(kp + s, sh); };
      const ch = kind === 'major'
        ? [{ sym: nm(2) + 'm7', roman: 'ii7' }, { sym: nm(7) + '7', roman: 'V7' }, { sym: nm(0) + 'maj7', roman: 'Imaj7' }]
        : [{ sym: nm(2) + 'm7b5', roman: 'iø7'.replace('i', 'ii') }, { sym: nm(7) + '7b9', roman: 'V7♭9' }, { sym: nm(0) + 'm7', roman: 'i7' }];
      let prev = null;
      return ch.map(function (c, i) {
        const v = i === 0 ? M.voicing(c.sym, startType) : M.bestVoicing(c.sym, prev);
        prev = v.midis;
        return { sym: c.sym, roman: c.roman, v: v };
      });
    }
    let data = chordsFor();
    function bassMidi(sym) { const c = M.parseChord(sym); return M.rootMidiNear(c.pc, 36); }
    function show(i) {
      const c = data[i], map = {}, nm = {};
      const b = bassMidi(c.sym); map[b] = 'root'; nm[b] = M.parseChord(c.sym).root;
      c.v.midis.forEach(function (m, j) { map[m] = ['3', 'b3', '7', 'b7', 'bb7'].indexOf(c.v.ivs[j]) >= 0 ? 'guide' : 'hint'; nm[m] = c.v.names[j]; });
      kb.setMarks(map, nm);
    }
    function drawStaff() {
      const evs = data.map(function (c) {
        const b = bassMidi(c.sym);
        return { names: [withOct(M.parseChord(c.sym).root, b)].concat(c.v.names.map(function (n, j) { return withOct(n, c.v.midis[j]); })), beats: 4, label: M.prettySym(c.sym) };
      });
      staff = PP.score(evs, { clef: 'grand', key: kind === 'minor' ? key + 'm' : key, label: 'Notation: ' + data.map(function (c) { return c.sym; }).join(', ') + ', bass root plus voicing' });
      staffBox.innerHTML = '';
      staffBox.appendChild(staff.el);
    }
    function play(i) {
      show(i);
      if (staff) staff.highlight(i);
      PP.audio.stopAll();
      const c = data[i];
      PP.audio.bass(bassMidi(c.sym), PP.audio.ensure().currentTime + 0.02, 1.6, 0.9);
      PP.audio.playNotes(c.v.midis, 1.8);
    }
    function playAll() {
      PP.audio.stopAll();
      const seq = [];
      data.forEach(function (c) { seq.push({ midis: c.v.midis.concat([bassMidi(c.sym)]), beats: 3 }); });
      seq[seq.length - 1].beats = 5;
      playOn(kb, seq, 80, function () { if (staff) staff.clear(); }, function (i) { show(i); if (staff) staff.highlight(i); });
    }
    function render() {
      data = chordsFor();
      cards.innerHTML = '';
      data.forEach(function (c, i) {
        cards.appendChild(h('button', { class: 'vcard', type: 'button', onclick: function () { play(i); } },
          h('span', { class: 'roman', text: c.roman }),
          h('span', { class: 'sym', text: M.prettySym(c.sym) }),
          h('span', { class: 'vtype', text: 'Type ' + c.v.type + ' · ' + c.v.ivs.map(M.pretty).join(' ') }),
          h('span', { class: 'vnotes mono', text: c.v.names.map(M.pretty).join(' ') })));
      });
      drawStaff();
      show(0);
    }
    const ui = h('div', { class: 'widget' },
      h('div', { class: 'controls' },
        select('Key', rootOptions.filter(function (r) { return NOTE.indexOf(r[0]) >= 0; }), key, function (v) { key = v; render(); }),
        select('Progression', [['major', 'Major ii–V–I'], ['minor', 'Minor ii–V–i']], kind, function (v) { kind = v; render(); }),
        select('Start with', [['A', 'Type A on the ii'], ['B', 'Type B on the ii']], startType, function (v) { startType = v; render(); }),
        btn('Play all three', playAll, 'primary'),
        btn('Next key (up a 4th)', function () { const pc = (M.parseName(key).pc + 5) % 12; key = M.pcName(pc, false); render(); rebuildKeySel(); })),
      h('p', { class: 'small muted', text: 'Gold keys are the guide tones (3rd and 7th). Blue keys are the other voicing notes. The red-ringed key is the bass root, played by the left hand.' }),
      cards, staffBox, kb.el);
    function rebuildKeySel() {
      const s = ui.querySelector('select');
      if (s) { for (let i = 0; i < s.options.length; i++) if (s.options[i].value === key) s.selectedIndex = i; }
    }
    render(); kb.scrollToMiddle();
    return ui;
  };

  PP.h = h; PP.esc = esc; PP.select = select; PP.btn = btn; PP.store = store; PP.today = today; PP.dayKey = dayKey;
  PP.Keyboard = Keyboard; PP.staffSvg = staffSvg; PP.W = W; PP.rootOptions = rootOptions; PP.rootMidi = rootMidi; PP.playOn = playOn; PP.chips = chips;
})(window.PP);
