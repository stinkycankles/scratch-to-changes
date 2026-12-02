/* levels.js: the level view shared by #theory and #drills (levels rework step 3).
   PP.levelsUI.page(el, cfg) draws: title, search, level control, one-line description, "Start here",
   then skill groups as <details>. Nothing is locked: search and the level control reach everything.
   cfg: { page, eyebrow, title, searchLabel, descs{level}, items[{id,title,level,group,order,sub,href,mark,tag}],
          groupOrder(level) -> [group names], start(level) -> [{item, cap}], extra (node), startExtra (node) } */
(function () {
  const PP = window.PP;
  const h = PP.h;
  const LEVELS = ['beginner', 'intermediate', 'advanced'];
  const NAMES = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
  const SHOW = 3;

  function inst() { return PP.shell && PP.shell.instrument ? PP.shell.instrument() : 'piano'; }
  function prefs() {
    const p = PP.store.s.pref = PP.store.s.pref || {};
    p.levels = (p.levels && typeof p.levels === 'object') ? p.levels : {};
    return p.levels;
  }
  function remembered(page) {
    const l = prefs()[page], v = l && l[inst()];
    return LEVELS.indexOf(v) >= 0 ? v : null;
  }
  function remember(page, level) {
    if (LEVELS.indexOf(level) < 0) return;
    const l = prefs(); l[page] = (l[page] && typeof l[page] === 'object') ? l[page] : {};
    if (l[page][inst()] === level) return;
    l[page][inst()] = level; PP.store.save();
  }
  // Fraction of a course stage finished, by position in the stage list (Stage 3 is index 2).
  function stageFrac(i) {
    const st = PP.stages ? PP.stages()[i] : null;
    if (!st || !st.lessons.length) return 0;
    return st.lessons.filter(function (l) { return PP.store.s.done[l.id]; }).length / st.lessons.length;
  }
  // Remembered choice, else from course progress, else Beginner.
  function defaultLevel(page) {
    const r = remembered(page);
    if (r) return r;
    if (stageFrac(5) >= 0.5) return 'advanced';
    if (stageFrac(2) >= 0.5) return 'intermediate';
    return 'beginner';
  }

  function row(it, withTag) {
    return h('a', { class: 'row lv-row', href: it.href },
      h('span', { class: 'row-main' },
        h('span', { class: 'row-title', text: it.title }),
        h('span', { class: 'row-sub', text: (withTag ? NAMES[it.level] + ' · ' : '') + it.sub })),
      it.mark ? h('span', { class: 'lv-mark', text: it.mark }) : null,
      PP.iconEl ? PP.iconEl('chevron-right', 18) : null);
  }

  // One <details> group: first three rows, then "Show N more" which opens the rest in place.
  function group(name, list, open, withTag) {
    const d = h('details', { class: 'dd lv-group' });
    if (open) d.open = true;
    const body = h('div', { class: 'rows' });
    function fill(all) {
      body.innerHTML = '';
      (all ? list : list.slice(0, SHOW)).forEach(function (it) { body.appendChild(row(it, withTag)); });
      if (!all && list.length > SHOW) {
        body.appendChild(h('button', { type: 'button', class: 'row lv-more', text: 'Show ' + (list.length - SHOW) + ' more',
          onclick: function () { fill(true); } }));
      }
    }
    fill(false);
    d.appendChild(h('summary', {}, h('span', { text: name }), h('span', { class: 'lv-count', text: String(list.length) })));
    d.appendChild(body);
    return d;
  }

  function page(el, cfg) {
    let level = cfg.level || defaultLevel(cfg.page);
    let q = '';
    const items = cfg.items;
    const seg = h('div', { class: 'seg lv-seg', role: 'group', 'aria-label': 'Level' });
    const desc = h('p', { class: 'muted lv-desc', 'aria-live': 'polite' });
    const body = h('div', { class: 'lv-body' });

    function drawSeg() {
      seg.innerHTML = '';
      LEVELS.forEach(function (l) {
        seg.appendChild(h('button', { type: 'button', text: NAMES[l], 'aria-pressed': String(l === level),
          onclick: function () { if (l === level) return; level = l; remember(cfg.page, l); q = ''; search.value = ''; drawSeg(); swap(paint); } }));
      });
    }
    function startCard() {
      const rows = cfg.start(level);
      if (!rows.length) return null;
      return h('section', { class: 'card lv-start' },
        h('div', { class: 'lv-start-head' }, h('h2', { class: 'card-cap', text: 'Start here' }), cfg.startExtra || null),
        h('div', { class: 'rows' }, rows.map(function (r) {
          return h('a', { class: 'row lv-row', href: r.item.href },
            h('span', { class: 'row-main' }, h('span', { class: 'row-title', text: r.item.title }), h('span', { class: 'row-sub', text: r.cap })),
            PP.iconEl ? PP.iconEl('chevron-right', 18) : null);
        })));
    }
    function swap(fn) { if (PP.motion) PP.motion.swap(body, fn); else fn(); }
    function paint() {
      body.innerHTML = '';
      const term = q.trim().toLowerCase();
      desc.textContent = term ? 'Searching every level.' : cfg.descs[level];
      if (term) {
        const hits = items.filter(function (it) { return (it.title + ' ' + it.group + ' ' + (it.hay || '')).toLowerCase().indexOf(term) >= 0; })
          .sort(function (a, b) { return LEVELS.indexOf(a.level) - LEVELS.indexOf(b.level) || a.order - b.order; });
        body.appendChild(hits.length
          ? h('section', { class: 'card' }, h('div', { class: 'rows' }, hits.map(function (it) { return row(it, true); })))
          : h('p', { class: 'muted', text: 'Nothing matches. Clear the search to go back to the levels.' }));
        return;
      }
      const sc = startCard(); if (sc) body.appendChild(sc);
      const wrap = h('div', { class: 'lv-groups' });
      let first = true;
      cfg.groupOrder(level).forEach(function (g) {
        const list = items.filter(function (it) { return it.level === level && it.group === g; }).sort(function (a, b) { return a.order - b.order; });
        if (!list.length) return;
        wrap.appendChild(group(g, list, first, false)); first = false;
      });
      if (!wrap.children.length) wrap.appendChild(h('p', { class: 'muted', text: 'Nothing at this level for this instrument yet.' }));
      body.appendChild(wrap);
    }
    const search = h('input', { type: 'search', class: 'lv-search', 'aria-label': cfg.searchLabel || 'Search all levels', placeholder: cfg.searchLabel || 'Search all levels',
      autocomplete: 'off', oninput: function (e) { q = e.target.value; swap(paint); } });

    el.appendChild(h('header', { class: 'page-head' }, h('p', { class: 'eyebrow', text: cfg.eyebrow }), h('h1', { text: cfg.title })));
    el.appendChild(h('div', { class: 'lv-top' }, search, seg, desc));
    el.appendChild(body);
    if (cfg.extra) el.appendChild(h('div', { class: 'lv-extra' }, cfg.extra));
    drawSeg(); paint();
  }

  PP.levelsUI = { LEVELS: LEVELS, NAMES: NAMES, page: page, defaultLevel: defaultLevel, remember: remember, remembered: remembered };
})();
