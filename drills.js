/* Drill runner and library.
   PP.drills.view(el, id, cleanup)  #drills (library) or #drill-<id> (runner)
   PP.drills.log(id, minutes, bpm)  records a round: practice log minutes + per-drill stats
   PP.drills.stats(id)              {n, last, best, hist} or null
   PP.drills.card(d)                a library card (used by lessons and Today)
   PP.drills.forToday(n)            a short, varied list for the Today page
   Stats live in PP.store under drills[id] = {n, last, best, hist:[{d, min, bpm}]} (newest 20). */
(function (PP) {
  'use strict';
  const h = PP.h;
  function S() { return PP.store.s; }

  const SKILL_NAMES = {
    scales: 'Scales', arpeggios: 'Arpeggios', chords: 'Chords', intervals: 'Intervals', rhythm: 'Rhythm', reading: 'Reading',
    ear: 'Ear', voicings: 'Voicings', improvisation: 'Improvisation', technique: 'Technique', theory: 'Theory', analysis: 'Analysis', fretboard: 'Fretboard', caged: 'CAGED'
  };
  const LEVEL_NAMES = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };

  function stats(id) { return S().drills[id] || null; }

  function log(id, minutes, bpm) {
    const s = S(), d = PP.today();
    minutes = Math.max(0, Math.round(minutes || 0));
    const st = s.drills[id] = s.drills[id] || { n: 0, last: '', best: 0, hist: [] };
    st.n = (st.n || 0) + 1;
    st.last = d;
    if (bpm) st.best = Math.max(st.best || 0, bpm);
    st.hist = (st.hist || []).concat([{ d: d, min: minutes, bpm: bpm || 0 }]).slice(-20);
    if (minutes) s.log[d] = (s.log[d] || 0) + minutes;
    PP.store.save();
    return st;
  }

  function ago(dateStr) {
    if (!dateStr) return 'never';
    if (dateStr === PP.today()) return 'today';
    if (dateStr === PP.dayKey(1)) return 'yesterday';
    const days = Math.round((new Date(PP.today()) - new Date(dateStr)) / 86400000);
    return days > 0 && days < 60 ? days + ' days ago' : dateStr;
  }

  function doneLine(id) {
    const st = stats(id);
    if (!st || !st.n) return 'Not done yet';
    return 'Done ' + st.n + (st.n === 1 ? ' time' : ' times') + ' · last ' + ago(st.last) + (st.best ? ' · best ' + st.best + ' bpm' : '');
  }

  function card(d) {
    return h('a', { class: 'card link drill-card', href: '#drill-' + d.id },
      h('div', { class: 'chips' },
        h('span', { class: 'chip soft', text: LEVEL_NAMES[d.level] || d.level }),
        h('span', { class: 'chip soft', text: SKILL_NAMES[d.skill] || d.skill }),
        h('span', { class: 'chip soft', text: d.minutes + ' min' })),
      h('h3', { text: d.title }),
      h('p', { class: 'muted small', text: doneLine(d.id) }));
  }

  // Drills for the current instrument (or both).
  function forInst() {
    const inst = PP.shell ? PP.shell.instrument() : 'piano';
    return PP.DRILLS.filter(function (d) { return d.instrument === inst || d.instrument === 'both'; });
  }

  // Today's picks: one drill from each of the least-practised skills. Within a skill, prefer drills
  // tied to lessons you have reached, then the least recently done.
  function forToday(n) {
    n = n || 2;
    const s = S(), all = PP.allLessons ? PP.allLessons() : [];
    const cur = all.filter(function (l) { return !s.done[l.id]; })[0];
    const reach = {};
    all.forEach(function (l) { if (s.done[l.id]) reach[l.id] = 1; });
    if (cur) reach[cur.id] = 1;
    const pool = forInst();
    if (!pool.length) return [];
    const reached = function (d) { return (d.lessonIds || []).some(function (id) { return reach[id]; }); };
    const done = {}, open = {};
    pool.forEach(function (d) {
      done[d.skill] = (done[d.skill] || 0) + ((stats(d.id) || {}).n || 0);
      if (reached(d) || d.level === 'beginner') open[d.skill] = 1;
    });
    const skills = Object.keys(open).sort(function (a, b) { return done[a] - done[b] || PP.DRILL_SKILLS.indexOf(a) - PP.DRILL_SKILLS.indexOf(b); });
    const last = function (d) { return (stats(d.id) || {}).last || ''; };
    const out = [];
    skills.forEach(function (sk) {
      if (out.length >= n) return;
      const g = pool.filter(function (d) { return d.skill === sk; }).sort(function (a, b) {
        return (reached(b) - reached(a)) || (last(a) < last(b) ? -1 : last(a) > last(b) ? 1 : 0);
      });
      if (g.length) out.push(g[0]);
    });
    return out;
  }

  // ---------- runner ----------
  function runner(el, d, cleanup) {
    const t = d.targets || {};
    let bpm = t.start || 70;
    const isG = PP.shell && PP.shell.instrument() === 'guitar' && PP.fretKb;
    const kb = isG ? PP.fretKb() : PP.Keyboard({ lo: 36, hi: 84 });

    el.appendChild(h('header', { class: 'page-head' },
      h('a', { class: 'crumb', href: '#drills', text: 'Drills' }),
      h('h1', { text: d.title }),
      h('div', { class: 'chips' },
        h('span', { class: 'chip soft', text: LEVEL_NAMES[d.level] }),
        h('span', { class: 'chip soft', text: SKILL_NAMES[d.skill] }),
        h('span', { class: 'chip soft', text: 'About ' + d.minutes + ' min' }))));

    el.appendChild(h('section', { class: 'panel prose' },
      h('h2', { text: 'How to do it' }),
      h('ol', {}, d.instructions.map(function (s) { return h('li', { text: s }); })),
      h('p', {}, h('b', { text: 'You have it when: ' }), d.check),
      d.link ? h('p', {}, h('a', { class: 'btn', href: d.link.href, text: d.link.text })) : null,
      t.goal ? h('p', { class: 'muted', text: 'Tempo: start at ' + (t.start || bpm) + ' bpm, aim for ' + t.goal + ' bpm. ' + (t.note || '') }) : (t.note ? h('p', { class: 'muted', text: t.note }) : null)));

    // engine-checked analysis questions (analysis.js)
    if (d.quiz && PP.analysis) el.appendChild(PP.analysis.panel(d.quiz, cleanup));

    // metronome + bpm stepper
    const bLab = h('output', { class: 'mono bpm-out', text: bpm + ' bpm', 'aria-live': 'polite' });
    function setBpm(b) {
      bpm = Math.max(30, Math.min(240, b));
      bLab.textContent = bpm + ' bpm';
      PP.metro.setBpm(bpm);
      if (PP.band.running) PP.band.setBpm(bpm);
    }
    const mBtn = PP.btn('Start metronome', function () {
      const on = PP.metro.toggle(bpm, (d.play && d.play[0] && d.play[0].meter) || 4);
      mBtn.textContent = on ? 'Stop metronome' : 'Start metronome';
    });
    PP.metro.onStop = function () { mBtn.textContent = 'Start metronome'; };
    const tools = h('div', { class: 'controls' }, mBtn,
      h('div', { class: 'stepper', role: 'group', 'aria-label': 'Tempo' },
        PP.btn('−5', function () { setBpm(bpm - 5); }), bLab, PP.btn('+5', function () { setBpm(bpm + 5); })),
      t.goal ? PP.btn('Goal tempo', function () { setBpm(t.goal); }) : null);

    let bandBtn = null;
    if (d.band) {
      bandBtn = PP.btn('Play with the band', function () {
        if (PP.band.running) { PP.band.stop(); return; }
        PP.metro.stop();
        PP.band.loop = true; PP.band.countIn = true; PP.band.bpm = bpm;
        PP.band.onStop = function () { bandBtn.textContent = 'Play with the band'; };
        PP.band.start(d.band.chart);
        bandBtn.textContent = 'Stop the band';
      });
      tools.appendChild(bandBtn);
      cleanup.push(function () { PP.band.stop(); PP.band.onStop = null; });
    }
    el.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'Tempo' }), tools,
      d.band ? h('p', { class: 'muted small', text: 'Band chart: ' + d.band.chart.map(function (bar) { return bar.map(PP.music.prettySym).join(' '); }).join(' | ') }) : null));

    // examples with notation
    if (d.play && d.play.length) {
      const staves = [];
      el.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'Hear and see it' }),
        h('div', { class: 'exlist' }, d.play.map(function (p, i) {
          const staff = PP.score(p.seq, { meter: p.meter, label: 'Notation: ' + p.label });
          staves.push(staff);
          return h('div', { class: 'ex has-staff' },
            h('div', { class: 'ex-head' }, h('h3', { text: p.label }),
              h('div', { class: 'controls' },
                PP.btn('Hear it', function () {
                  PP.audio.stopAll(); staves.forEach(function (s) { s.clear(); });
                  PP.playOn(kb, p.seq, p.bpm || bpm, function () { staff.clear(); }, function (k) { staff.highlight(k); });
                }),
                PP.btn('At my tempo', function () {
                  PP.audio.stopAll(); staves.forEach(function (s) { s.clear(); });
                  PP.playOn(kb, p.seq, bpm, function () { staff.clear(); }, function (k) { staff.highlight(k); });
                }))),
            staff.el, PP.mic.playAlong(p.seq, staff, cleanup));
        })), kb.el));
      kb.scrollToMiddle();
    }

    // practice session (session.js) + log
    const sessBtn = PP.btn('Start session', function () {
      PP.session.start({ title: d.title, instructions: d.instructions.map(function (x, i) { return (i + 1) + '. ' + x; }).join('\n'), bpm: bpm,
        onFinish: function (min, b) {
          setBpm(b);
          const st = log(d.id, min, b);
          msg.textContent = (min ? 'Logged ' + min + ' min at ' + b + ' bpm.' : 'Logged a round at ' + b + ' bpm (no time record).') + (b >= st.best && b > 0 ? ' That is your best tempo so far.' : '');
          statLine.textContent = doneLine(d.id);
          paintHist();
        } });
    }, 'primary');
    const statLine = h('p', { class: 'muted', text: doneLine(d.id) });
    const msg = h('p', { class: 'small', 'aria-live': 'polite' });
    const histBox = h('div');
    function paintHist() {
      histBox.innerHTML = '';
      const st = stats(d.id);
      if (!st || !st.hist || !st.hist.length) return;
      histBox.appendChild(h('h3', { text: 'Recent rounds' }));
      histBox.appendChild(h('div', { class: 'chips' }, st.hist.slice(-8).reverse().map(function (e) {
        return h('span', { class: 'chip soft', text: e.d.slice(5) + ' · ' + e.min + 'm' + (e.bpm ? ' · ' + e.bpm : '') });
      })));
    }
    paintHist();
    el.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'Log it' }),
      h('div', { class: 'controls' }, sessBtn),
      msg, statLine, histBox,
      h('p', { class: 'muted small', text: 'Logging adds the minutes to today\'s practice and records the tempo on the metronome above.' })));

    if (PP.rec && PP.rec.panel) el.appendChild(PP.rec.panel('drill-' + d.id, cleanup, { bpm: function () { return bpm; }, reference: d.play && d.play[0] ? function () { return { seq: d.play[0].seq, bpm: bpm }; } : null }));

    // related lessons
    const ls = (d.lessonIds || []).map(function (id) { return PP.allLessons().filter(function (l) { return l.id === id; })[0]; }).filter(Boolean);
    if (ls.length) el.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'Used in' }),
      h('div', { class: 'controls' }, ls.map(function (l) { return h('a', { class: 'btn', href: '#lesson-' + l.id.replace('.', '-'), text: l.id + ' ' + l.title }); }))));

    const i = PP.DRILLS.indexOf(d);
    el.appendChild(h('nav', { class: 'pager' },
      i > 0 ? h('a', { href: '#drill-' + PP.DRILLS[i - 1].id, text: '← ' + PP.DRILLS[i - 1].title }) : h('span'),
      i < PP.DRILLS.length - 1 ? h('a', { href: '#drill-' + PP.DRILLS[i + 1].id, text: PP.DRILLS[i + 1].title + ' →' }) : h('span')));
  }

  // ---------- library ----------
  // Level and skill pills combine: pick any number of each (none picked = all). Search matches
  // title, skill and instructions. Rows are grouped by skill.
  const filt = { levels: [], skills: [], q: '' };
  function row(d) {
    return h('a', { class: 'row drill-row', href: '#drill-' + d.id },
      h('span', { class: 'row-main' },
        h('span', { class: 'row-title', text: d.title }),
        h('span', { class: 'row-sub', text: (LEVEL_NAMES[d.level] || d.level) + ' · ' + (SKILL_NAMES[d.skill] || d.skill) + ' · ' + d.minutes + ' min' }),
        h('span', { class: 'row-sub drill-done', text: doneLine(d.id) })),
      PP.iconEl ? PP.iconEl('chevron-right', 18) : null);
  }
  function pillGroup(label, opts, chosen, paint) {
    const wrap = h('div', { class: 'pills wrap', role: 'group', 'aria-label': label });
    function draw() {
      wrap.innerHTML = '';
      wrap.appendChild(h('button', { type: 'button', class: 'pill', 'aria-pressed': String(!chosen.length), text: 'All',
        onclick: function () { chosen.length = 0; draw(); paint(); } }));
      opts.forEach(function (o) {
        const on = chosen.indexOf(o[0]) >= 0;
        wrap.appendChild(h('button', { type: 'button', class: 'pill', 'aria-pressed': String(on), text: o[1],
          onclick: function () { const i = chosen.indexOf(o[0]); if (i >= 0) chosen.splice(i, 1); else chosen.push(o[0]); draw(); paint(); } }));
      });
    }
    draw();
    return wrap;
  }
  function library(el) {
    const all = forInst();
    el.appendChild(h('header', { class: 'page-head' }, h('p', { class: 'eyebrow', text: 'Practice' }), h('h1', { text: 'Drills' }),
      h('p', { class: 'lead', text: 'Short, repeatable practice tasks. Pick one, set the metronome, play for a few minutes and log it. Every drill is open.' })));
    const list = h('div', { class: 'drill-list' });
    const search = h('input', { type: 'search', id: 'drill-q', placeholder: 'Search drills', value: filt.q, oninput: function (e) { filt.q = e.target.value; paint(); } });
    const count = h('p', { class: 'muted small', 'aria-live': 'polite' });
    function current() {
      const q = filt.q.trim().toLowerCase();
      return all.filter(function (d) {
        if (filt.levels.length && filt.levels.indexOf(d.level) < 0) return false;
        if (filt.skills.length && filt.skills.indexOf(d.skill) < 0) return false;
        if (q && (d.title + ' ' + (SKILL_NAMES[d.skill] || d.skill) + ' ' + (d.instructions || []).join(' ')).toLowerCase().indexOf(q) < 0) return false;
        return true;
      });
    }
    function paint() {
      list.innerHTML = '';
      const ds = current();
      count.textContent = ds.length + (ds.length === 1 ? ' drill' : ' drills');
      if (!ds.length) { list.appendChild(h('p', { class: 'muted', text: 'No drills match. Clear the search or a filter.' })); return; }
      PP.DRILL_SKILLS.forEach(function (sk) {
        const g = ds.filter(function (d) { return d.skill === sk; });
        if (!g.length) return;
        g.sort(function (x, y) { return PP.DRILL_LEVELS.indexOf(x.level) - PP.DRILL_LEVELS.indexOf(y.level); });
        list.appendChild(h('section', { class: 'card drill-group' },
          h('h2', { class: 'group', text: SKILL_NAMES[sk] || sk }),
          h('div', { class: 'rows' }, g.map(row))));
      });
    }
    const levelOpts = PP.DRILL_LEVELS.filter(function (l) { return all.some(function (d) { return d.level === l; }); }).map(function (l) { return [l, LEVEL_NAMES[l]]; });
    const skillOpts = PP.DRILL_SKILLS.filter(function (s) { return all.some(function (d) { return d.skill === s; }); }).map(function (s) { return [s, SKILL_NAMES[s]]; });
    el.appendChild(h('section', { class: 'panel drill-filters' },
      h('div', { class: 'field' }, h('label', { for: 'drill-q', text: 'Search' }), search),
      h('p', { class: 'card-cap', text: 'Level' }), pillGroup('Level', levelOpts, filt.levels, paint),
      h('p', { class: 'card-cap', text: 'Skill' }), pillGroup('Skill', skillOpts, filt.skills, paint),
      h('div', { class: 'controls' },
        PP.btn('Random drill', function () {
          const ds = current().length ? current() : all;
          if (ds.length) location.hash = '#drill-' + ds[Math.floor(Math.random() * ds.length)].id;
        }, 'primary'), count)));
    el.appendChild(h('a', { class: 'card link read-entry', href: '#read' },
      h('h3', { text: 'Reading trainers' }),
      h('p', { text: PP.shell && PP.shell.instrument && PP.shell.instrument() === 'guitar'
        ? 'Name notes on the staff and the fretboard, read tab, intervals and chords, and tap rhythms back. Answers on the fretboard, computer keys or the mic.'
        : 'Name notes on the staff, read intervals and chords, and tap rhythms back. Answers on the keyboard, computer keys or the mic.' })));
    el.appendChild(list);
    paint();
  }

  function view(el, id, cleanup) {
    if (!id) return library(el);
    const d = PP.drillById(id);
    if (!d) { el.appendChild(h('p', {}, 'That drill does not exist. ', h('a', { href: '#drills', text: 'Back to all drills' }))); return; }
    runner(el, d, cleanup);
  }

  PP.drills = { view: view, log: log, stats: stats, card: card, forToday: forToday, forInst: forInst, doneLine: doneLine, SKILL_NAMES: SKILL_NAMES, LEVEL_NAMES: LEVEL_NAMES };
})(window.PP);
