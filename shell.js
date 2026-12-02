/* shell.js: app shell. Rail (700px and up), app bar with the Piano/Guitar switch, bottom tab bar (under 700px),
   plus the #more, #pick, #piano and #guitar routes. The instrument lives in store.pref.instrument ('piano' default). */
window.PP = window.PP || {};
(function (PP) {
  const h = PP.h;
  const INSTR = { piano: 'Piano', guitar: 'Guitar' };
  function instrument() { const p = PP.store.s.pref.instrument; return INSTR[p] ? p : 'piano'; }
  function setInstrument(i) {
    if (!INSTR[i]) return;
    PP.store.s.pref.instrument = i;
    PP.store.s.pref.lastInstrument = i;
    PP.store.save();
  }
  function navItems() {
    const g = instrument() === 'guitar';
    return [
      ['home', 'Today', 'home'], ['path', 'Course', 'route'], ['theory', 'Theory', 'book'], ['drills', 'Drills', 'barbell'],
      ['ear', 'Ear training', 'ear'], ['jazz', 'Jazz lab', 'music'], ['keys', g ? 'Fretboard' : 'Keyboard', g ? 'grid' : 'piano'],
      ['settings', 'Settings', 'settings']
    ];
  }
  const TABS = [['home', 'Today', 'home'], ['path', 'Course', 'route'], ['drills', 'Drills', 'barbell'], ['ear', 'Ear', 'ear'], ['more', 'More', 'dots']];
  const MORE = ['theory', 'jazz', 'keys', 'settings', 'recordings', 'listen', 'more', 'sources'];

  function link(n, cls) {
    const a = h('a', { href: '#' + n[0], 'data-v': n[0], class: cls || '' });
    a.innerHTML = PP.icon(n[2], 22) + '<span>' + PP.esc(n[1]) + '</span>';
    return a;
  }
  function seg() {
    const box = h('div', { class: 'seg', role: 'group', 'aria-label': 'Instrument' });
    Object.keys(INSTR).forEach(function (k) {
      const b = h('button', { type: 'button', text: INSTR[k], 'aria-pressed': String(k === instrument()) });
      b.addEventListener('click', function () {
        if (k === instrument()) return;
        setInstrument(k); build(); PP.render();
      });
      box.appendChild(b);
    });
    return box;
  }
  function build() {
    const nav = document.getElementById('nav');
    if (nav) { nav.innerHTML = ''; nav.className = 'navrail'; navItems().forEach(function (n) { nav.appendChild(link(n)); }); }
    const tb = document.getElementById('tabbar');
    if (tb) { tb.innerHTML = ''; TABS.forEach(function (n) { tb.appendChild(link(n)); }); }
    const bar = document.getElementById('appbar');
    if (bar) {
      bar.innerHTML = '';
      const back = h('a', { class: 'btn ghost icon-only', href: '#pick', 'aria-label': 'Choose instrument' });
      back.innerHTML = PP.icon('switch', 20);
      const title = h('a', { class: 'appbar-title', href: '#home' });
      title.innerHTML = PP.icon(instrument() === 'guitar' ? 'pick' : 'piano', 20) + '<span>' + INSTR[instrument()] + '</span>';
      bar.append(back, title, h('span', { class: 'spacer' }), seg());
    }
  }
  function mark(v) {
    const inNav = navItems().some(function (n) { return n[0] === v; });
    const active = inNav ? v : 'home';
    const tabActive = MORE.indexOf(v) >= 0 ? 'more' : active;
    document.querySelectorAll('#nav a').forEach(function (a) { set(a, a.dataset.v === active); });
    document.querySelectorAll('#tabbar a').forEach(function (a) { set(a, a.dataset.v === tabActive); });
    document.body.classList.toggle('picking', v === 'pick');
  }
  function set(a, on) { a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); }

  function moreView(el) {
    el.appendChild(h('div', { class: 'page-head' }, h('h1', { class: 't-title', text: 'More' })));
    const rows = h('div', { class: 'card rows' });
    navItems().filter(function (n) { return ['theory', 'jazz', 'keys', 'settings'].indexOf(n[0]) >= 0; })
      .concat([['listen', 'Play and listen', 'mic'], ['recordings', 'Recordings', 'mic'], ['pick', 'Choose instrument', 'switch']])
      .forEach(function (n) {
        const a = h('a', { class: 'row', href: '#' + n[0] });
        a.innerHTML = PP.icon(n[2], 20) + '<span class="row-main"><span class="row-title">' + PP.esc(n[1]) + '</span></span>' + PP.icon('chevron-right', 18);
        rows.appendChild(a);
      });
    el.appendChild(rows);
  }
  // Home: choose an instrument. Each card goes to #piano or #guitar, which sets it and opens Today.
  function pickView(el) {
    const wrap = h('div', { class: 'picker' });
    wrap.appendChild(h('h1', { class: 't-title', text: 'What are you playing today?' }));
    const cards = h('div', { class: 'picker-cards' });
    [['guitar', 'pick', 'Chords, fretboard and jazz comping.'], ['piano', 'piano', 'Reading, technique, voicings and jazz.']].forEach(function (c) {
      const a = h('a', { class: 'card link picker-card', href: '#' + c[0] });
      a.innerHTML = PP.icon(c[1], 28) + '<span class="t-card">' + INSTR[c[0]] + '</span><span class="caption">' + c[2] + '</span>';
      cards.appendChild(a);
    });
    const last = INSTR[PP.store.s.pref.lastInstrument];
    wrap.append(cards, h('p', { class: 'caption', text: (last ? 'Last used: ' + last + '. ' : '') + 'Each instrument keeps its own progress.' }));
    el.appendChild(wrap);
  }
  // Returns true when the shell handled the route.
  function route(v, r, el) {
    if (v === 'piano' || v === 'guitar') { setInstrument(v); build(); location.replace('#home'); return true; }
    if (v === 'more') { moreView(el); return true; }
    if (v === 'pick') { pickView(el); return true; }
    const soon = PP.soon && PP.soon.page(instrument(), v);
    if (soon) { PP.soon.view(el, soon); return true; }
    return false;
  }
  PP.shell = { build: build, mark: mark, route: route, instrument: instrument, setInstrument: setInstrument, INSTR: INSTR };
})(window.PP);
