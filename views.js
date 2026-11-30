/* views.js: Today, Course, Lesson, Theory, Keyboard views and the router. */
window.PP = window.PP || {};
(function (PP) {
  const h = PP.h, M = PP.music;
  const cleanup = [];
  const root = function () { return document.getElementById('view'); };
  const S = function () { return PP.store.s; };

  PP.W.keys = function () {
    const kb = PP.Keyboard({ lo: 48, hi: 72, labels: 'all' });
    kb.scrollToMiddle();
    return h('div', { class: 'widget' }, h('p', { class: 'small muted', text: 'Click or tap any key. Labels show the white-key names. Black keys are named from their neighbours.' }), kb.el);
  };

  function widgetNode(spec) {
    const name = Array.isArray(spec) ? spec[0] : spec, init = Array.isArray(spec) ? spec[1] : undefined;
    return PP.W[name] ? PP.W[name](init) : null;
  }
  function lessonById(id) { return PP.allLessons().filter(function (l) { return l.id === id; })[0]; }
  function hashFor(id) { return '#lesson-' + id.replace('.', '-'); }
  function progress(stage) {
    const d = stage.lessons.filter(function (l) { return S().done[l.id]; }).length;
    return { done: d, total: stage.lessons.length, pct: Math.round(d / stage.lessons.length * 100) };
  }
  function nextLesson() { return PP.allLessons().filter(function (l) { return !S().done[l.id]; })[0]; }
  function minutesToday() { return S().log[PP.today()] || 0; }
  function streak() {
    let n = 0, i = S().log[PP.dayKey(0)] > 0 ? 0 : 1;
    while ((S().log[PP.dayKey(i)] || 0) > 0) { n++; i++; }
    return n;
  }

  // Open the Jazz Lab on a specific tab and preset.
  PP.openJazz = function (tab, preset) {
    if (preset) { PP.jazz.preset = preset; const p = PP.jazzLab.PRESETS.filter(function (x) { return x.id === preset; })[0]; if (p) PP.jazz.bpm = p.bpm; }
    location.hash = '#jazz-' + (tab || 'band');
  };

  // ---------- Today ----------
  function homeView(el) {
    const kb = PP.Keyboard({ lo: 48, hi: 76, labels: 'c' });
    el.appendChild(h('section', { class: 'hero' },
      h('p', { class: 'eyebrow', text: 'A piano course from first note to improvisation' }),
      h('h1', { class: 'hero-title' }, 'Scratch', h('br'), 'to ', h('span', { class: 'accent', text: 'Changes' })),
      h('p', { class: 'lead', text: 'Eight stages, thirty-nine lessons, a theory reference, ear training and a jazz lab. Begin with where the C is. End with a tune you wrote and a solo you made up.' }),
      kb.el, h('p', { class: 'small muted', text: 'Try the keyboard. Your computer keys work too: A S D F G H J play C to B, W E T Y U play the black keys. Z and X shift the octave.' })));
    kb.scrollToMiddle();

    const nl = nextLesson();
    const all = PP.allLessons();
    const doneN = all.filter(function (l) { return S().done[l.id]; }).length;
    const nextCard = h('section', { class: 'panel next' },
      h('p', { class: 'eyebrow', text: 'Up next' }),
      nl ? [h('h2', { text: nl.id + '  ' + nl.title }), h('p', { class: 'muted', text: 'Stage ' + nl.stage.id + ', ' + nl.stage.title + ' · about ' + nl.mins + ' minutes' }),
        h('div', { class: 'controls' }, h('a', { class: 'btn primary big', href: hashFor(nl.id), text: doneN ? 'Continue' : 'Start lesson 1.1' }), h('a', { class: 'btn', href: '#path', text: 'See the whole course' }))]
        : [h('h2', { text: 'Course complete' }), h('p', { text: 'You have finished every lesson. Keep writing, transcribing and playing.' })]);

    // practice log
    const week = [];
    for (let i = 6; i >= 0; i--) week.push({ k: PP.dayKey(i), m: S().log[PP.dayKey(i)] || 0, d: new Date(Date.now() - i * 86400000) });
    const maxM = Math.max(30, Math.max.apply(null, week.map(function (x) { return x.m; })));
    const bars = h('div', { class: 'weekbars', role: 'img', 'aria-label': 'Minutes practised in the last seven days' }, week.map(function (x) {
      return h('div', { class: 'wb' }, h('span', { class: 'wbv', text: x.m ? x.m : '' }), h('span', { class: 'wbb', style: 'height:' + Math.round(x.m / maxM * 70) + 'px' }), h('span', { class: 'wbd', text: x.d.toLocaleDateString(undefined, { weekday: 'narrow' }) }));
    }));
    function log(n) { S().log[PP.today()] = (S().log[PP.today()] || 0) + n; PP.store.save(); const y = window.scrollY; PP.render(); window.scrollTo(0, y); }
    const custom = h('input', { type: 'number', min: 1, max: 300, id: 'log-custom', placeholder: 'min', 'aria-label': 'Custom minutes' });
    const logCard = h('section', { class: 'panel' },
      h('h2', { text: 'Practice log' }),
      h('p', { class: 'bignum' }, h('b', { text: minutesToday() }), ' min today', h('span', { class: 'muted', text: '  ·  ' + streak() + ' day streak' })),
      bars,
      h('div', { class: 'controls' }, [10, 20, 30].map(function (n) { return PP.btn('+' + n + ' min', function () { log(n); }); }), custom,
        PP.btn('Add', function () { const v = parseInt(custom.value, 10); if (v > 0) log(Math.min(300, v)); })));

    const stageCard = h('section', { class: 'panel' }, h('h2', { text: 'Progress' }),
      h('p', { class: 'muted', text: doneN + ' of ' + all.length + ' lessons done' }),
      h('div', { class: 'stagebars' }, PP.STAGES.map(function (s) {
        const p = progress(s);
        return h('a', { class: 'sb', href: '#path' }, h('span', { class: 'sbn', text: s.id }), h('span', { class: 'sbt', text: s.title + (s.advanced ? ' (advanced)' : '') }),
          h('span', { class: 'meter' }, h('span', { style: 'width:' + p.pct + '%' })), h('span', { class: 'sbp mono', text: p.done + '/' + p.total }));
      })));

    const earRows = PP.ear.MODES.concat([{ id: 'echo', title: 'Melody echo' }]).filter(function (m) { return S().ear[m.id] && S().ear[m.id].n; });
    const earCard = h('section', { class: 'panel' }, h('h2', { text: 'Ear training' }),
      earRows.length ? h('div', { class: 'earrows' }, earRows.map(function (m) {
        const st = S().ear[m.id];
        return h('a', { class: 'er', href: '#ear-' + m.id }, h('span', { text: m.title }), h('span', { class: 'meter' }, h('span', { style: 'width:' + Math.round(st.ok / st.n * 100) + '%' })), h('span', { class: 'mono', text: Math.round(st.ok / st.n * 100) + '%' }));
      })) : h('p', { class: 'muted', text: 'No answers yet. Five minutes a day builds the skill quickly.' }),
      h('div', { class: 'controls' }, h('a', { class: 'btn', href: '#ear', text: 'Open ear training' })));

    const plan = h('section', { class: 'panel' }, h('h2', { text: 'A thirty-minute session' }),
      h('ol', { class: 'plan' },
        h('li', {}, h('b', { text: '5 min' }), ' Warm-up: scales and the last lesson’s exercises.'),
        h('li', {}, h('b', { text: '15 min' }), ' The current lesson, with the metronome.'),
        h('li', {}, h('b', { text: '5 min' }), ' Ear training.'),
        h('li', {}, h('b', { text: '5 min' }), ' Free play: improvise, or play something you love.')),
      h('p', { class: 'small muted', text: 'Four or five sessions a week is plenty. Short and regular beats long and rare.' }));

    el.appendChild(h('div', { class: 'two' }, nextCard, logCard));
    el.appendChild(h('div', { class: 'two' }, stageCard, earCard));
    el.appendChild(plan);
    el.appendChild(h('p', { class: 'small muted' }, 'Progress is saved in this browser. ', h('button', { class: 'linkbtn', type: 'button', onclick: function () { if (confirmReset()) { PP.store.reset(); PP.render(); } }, text: 'Reset all progress' })));
  }
  let resetArmed = false;
  function confirmReset() {
    // alert/confirm are blocked in the viewer, so use a double-click pattern
    if (resetArmed) { resetArmed = false; return true; }
    resetArmed = true; setTimeout(function () { resetArmed = false; }, 4000);
    const b = document.querySelector('.linkbtn'); if (b) b.textContent = 'Click again to confirm. This clears everything.';
    return false;
  }

  // ---------- Course ----------
  function pathView(el) {
    el.appendChild(h('header', { class: 'page-head' }, h('p', { class: 'eyebrow', text: 'The course' }), h('h1', { text: 'From the first key to your own tune' }),
      h('p', { class: 'lead', text: 'Stages 1 to 4 build a complete foundation in about fourteen weeks. Stages 5 to 8 are the jazz track: harmony, voicings, improvisation and composition. They take about a year at four sessions a week.' })));
    el.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'Where should I start?' }),
      h('ul', {},
        h('li', { html: '<b>Never played:</b> start at lesson 1.1 and do not skip.' }),
        h('li', { html: '<b>You can read and play simple pieces:</b> skim Stage 1–2, start at Stage 3.' }),
        h('li', { html: '<b>You play well and want jazz:</b> check the Stage 5 prerequisites, then start there. Come back to the earlier theory pages when something is unfamiliar.' }))));
    PP.STAGES.forEach(function (s) {
      const p = progress(s);
      el.appendChild(h('section', { class: 'stage' + (s.advanced ? ' adv' : '') },
        h('div', { class: 'stage-head' },
          h('span', { class: 'stage-n', text: s.id }),
          h('div', {}, h('h2', { text: s.title }), h('p', { class: 'small muted', text: s.weeks + ' · ' + s.level + ' · ' + p.done + ' of ' + p.total + ' done' }))),
        h('p', { text: s.blurb }),
        s.prereq ? h('p', { class: 'note', text: s.prereq }) : null,
        h('div', { class: 'lessons' }, s.lessons.map(function (l) {
          const done = S().done[l.id];
          return h('a', { class: 'lrow' + (done ? ' done' : ''), href: hashFor(l.id) },
            h('span', { class: 'tick', 'aria-hidden': 'true', text: done ? '✓' : '' }), h('span', { class: 'lid mono', text: l.id }), h('span', { class: 'lt', text: l.title }), h('span', { class: 'lm muted', text: l.mins + ' min' }));
        }))));
    });
  }

  // ---------- Lesson ----------
  function lessonView(el, id) {
    const l = lessonById(id);
    if (!l) { el.appendChild(h('p', { text: 'That lesson does not exist.' })); return; }
    const all = PP.allLessons(), idx = all.indexOf(l);
    const kb = PP.Keyboard({ lo: 36, hi: 84 });
    const doneBtn = h('button', { class: 'btn big' + (S().done[l.id] ? '' : ' primary'), type: 'button' });
    function paintDone() { doneBtn.textContent = S().done[l.id] ? 'Done. Mark as not done' : 'Mark lesson complete'; doneBtn.classList.toggle('primary', !S().done[l.id]); }
    doneBtn.addEventListener('click', function () { if (S().done[l.id]) delete S().done[l.id]; else S().done[l.id] = true; PP.store.save(); paintDone(); });
    paintDone();

    el.appendChild(h('header', { class: 'page-head' },
      h('a', { class: 'crumb', href: '#path', text: 'Stage ' + l.stage.id + ': ' + l.stage.title }),
      h('h1', {}, h('span', { class: 'mono lid-big', text: l.id }), ' ', l.title),
      h('p', { class: 'muted', text: 'About ' + l.mins + ' minutes' + (l.stage.advanced ? ' · Advanced track' : '') })));

    // session plan
    const body = Math.max(5, l.mins - 15);
    el.appendChild(h('section', { class: 'panel' },
      h('h2', { text: 'In this lesson you will' }),
      h('ul', {}, l.goals.map(function (g) { return h('li', { text: g }); })),
      h('div', { class: 'timeline' },
        h('div', { class: 't' }, h('b', { text: '5 min' }), h('span', { text: 'Warm-up' })),
        h('div', { class: 't' }, h('b', { text: '5 min' }), h('span', { text: 'Read and listen' })),
        h('div', { class: 't wide' }, h('b', { text: body + ' min' }), h('span', { text: 'Practise the exercises' })),
        h('div', { class: 't' }, h('b', { text: '5 min' }), h('span', { text: 'Review and log' })))));

    el.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'Warm-up' }), h('p', { text: l.warm })));
    el.appendChild(h('section', { class: 'panel prose' }, h('h2', { text: 'Learn' }), l.learn.map(function (p) { return h('p', { text: p }); })));

    // metronome and keyboard
    let bpm = 70;
    const mBtn = PP.btn('Start metronome', function () {
      const on = PP.metro.toggle(bpm, 4);
      mBtn.textContent = on ? 'Stop metronome' : 'Start metronome';
    });
    PP.metro.onStop = function () { mBtn.textContent = 'Start metronome'; };
    const bLab = h('span', { class: 'mono', text: bpm + ' bpm' });
    const bIn = h('input', { type: 'range', id: 'lesson-bpm', min: 40, max: 180, value: bpm, oninput: function (e) { bpm = +e.target.value; bLab.textContent = bpm + ' bpm'; PP.metro.setBpm(bpm); } });
    el.appendChild(h('section', { class: 'panel' },
      h('h2', { text: 'Exercises' }),
      h('div', { class: 'controls' }, mBtn, h('div', { class: 'field' }, h('label', { for: 'lesson-bpm', text: 'Metronome' }), bIn), bLab),
      l.ex.length ? h('div', { class: 'exlist' }, l.ex.map(function (ex, i) {
        return h('div', { class: 'ex' },
          h('div', {}, h('h3', { text: (i + 1) + '. ' + ex.t }), h('p', { text: ex.d })),
          ex.play ? PP.btn('Hear it', function () { PP.audio.stopAll(); PP.playOn(kb, ex.play, ex.bpm || 90); }) : null);
      })) : h('p', { class: 'muted', text: 'This lesson has no written exercises. Apply the method to your own repertoire.' }),
      kb.el));
    kb.scrollToMiddle();

    (l.widgets || []).forEach(function (w) {
      const n = widgetNode(w);
      if (n) el.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'Try it' }), n));
    });

    // checklist
    const checks = S().checks[l.id] = S().checks[l.id] || [];
    el.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'I can…' }),
      h('div', { class: 'checklist' }, l.check.map(function (c, i) {
        const cid = 'chk-' + i;
        return h('label', { class: 'check', for: cid }, h('input', { type: 'checkbox', id: cid, checked: checks[i] ? 'checked' : null, onchange: function (e) { checks[i] = e.target.checked; PP.store.save(); } }), h('span', { text: c }));
      }))));

    const notes = h('textarea', { id: 'lesson-notes', rows: 4, placeholder: 'What worked, what is hard, what to do next time…', oninput: function (e) { S().notes[l.id] = e.target.value; PP.store.save(); } });
    notes.value = S().notes[l.id] || '';
    el.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'Practice notes' }), h('label', { class: 'sr', for: 'lesson-notes', text: 'Notes' }), notes));

    // links
    const links = [];
    const lk = l.links || {};
    if (lk.theory) { const t = PP.THEORY.filter(function (x) { return x.id === lk.theory; })[0]; if (t) links.push(h('a', { class: 'btn', href: '#theory-' + t.id, text: 'Theory: ' + t.title })); }
    if (lk.ear) { const m = PP.ear.MODES.filter(function (x) { return x.id === lk.ear; })[0]; links.push(h('a', { class: 'btn', href: '#ear-' + lk.ear, text: 'Ear training: ' + (m ? m.title : 'Melody echo') })); }
    if (lk.jazz) links.push(PP.btn('Jazz Lab' + (lk.preset ? ': play along' : ''), function () { PP.openJazz(lk.jazz, lk.preset); }));
    if (links.length) el.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'Related' }), h('div', { class: 'controls' }, links)));

    el.appendChild(h('div', { class: 'controls sticky-done' }, doneBtn));
    el.appendChild(h('nav', { class: 'pager' },
      idx > 0 ? h('a', { href: hashFor(all[idx - 1].id), text: '← ' + all[idx - 1].id + ' ' + all[idx - 1].title }) : h('span'),
      idx < all.length - 1 ? h('a', { href: hashFor(all[idx + 1].id), text: all[idx + 1].id + ' ' + all[idx + 1].title + ' →' }) : h('span')));
  }

  // ---------- Theory ----------
  function theoryIndex(el) {
    el.appendChild(h('header', { class: 'page-head' }, h('p', { class: 'eyebrow', text: 'Theory' }), h('h1', { text: 'Theory reference' }),
      h('p', { class: 'lead', text: 'Every topic has something to hear and play. The first eight are the foundation. The jazz topics build on them.' })));
    ['Foundations', 'Jazz'].forEach(function (g) {
      el.appendChild(h('h2', { class: 'group', text: g === 'Jazz' ? 'Jazz harmony (advanced)' : 'Foundations' }));
      el.appendChild(h('div', { class: 'cards' }, PP.THEORY.filter(function (t) { return t.group === g; }).map(function (t) {
        return h('a', { class: 'card link', href: '#theory-' + t.id }, h('h3', { text: t.title }), h('p', { text: t.intro }));
      })));
    });
  }
  function theoryTopic(el, id) {
    const i = PP.THEORY.map(function (t) { return t.id; }).indexOf(id);
    if (i < 0) { theoryIndex(el); return; }
    const t = PP.THEORY[i];
    el.appendChild(h('header', { class: 'page-head' }, h('a', { class: 'crumb', href: '#theory', text: 'Theory' }), h('h1', { text: t.title }), h('p', { class: 'lead', text: t.intro })));
    t.sections.forEach(function (sec) {
      const box = h('section', { class: 'panel prose' }, h('h2', { text: sec.h }));
      if (sec.html) { const d = h('div', { class: 'rich', html: sec.html }); box.appendChild(d); }
      if (sec.table) {
        box.appendChild(h('div', { class: 'tablewrap' }, h('table', {}, h('thead', {}, h('tr', {}, sec.table.head.map(function (x) { return h('th', { text: x }); }))),
          h('tbody', {}, sec.table.rows.map(function (r) { return h('tr', {}, r.map(function (c) { return h('td', { text: c }); })); })))));
      }
      if (sec.widget) { const n = widgetNode(sec.widget); if (n) box.appendChild(n); }
      if (sec.presets) box.appendChild(h('div', { class: 'controls' }, sec.presets.map(function (p) { return PP.btn(p[0], function () { PP.openJazz('band', p[1]); }); })));
      el.appendChild(box);
    });
    el.appendChild(h('nav', { class: 'pager' },
      i > 0 ? h('a', { href: '#theory-' + PP.THEORY[i - 1].id, text: '← ' + PP.THEORY[i - 1].title }) : h('span'),
      i < PP.THEORY.length - 1 ? h('a', { href: '#theory-' + PP.THEORY[i + 1].id, text: PP.THEORY[i + 1].title + ' →' }) : h('span')));
  }

  // ---------- Keyboard ----------
  function keysView(el) {
    let labels = 'c';
    const holder = h('div');
    function build() {
      holder.innerHTML = '';
      const kb = PP.Keyboard({ lo: 36, hi: 96, labels: labels });
      holder.appendChild(kb.el); kb.scrollToMiddle();
    }
    let bpm = 80;
    const mBtn = PP.btn('Start metronome', function () { const on = PP.metro.toggle(bpm, 4); mBtn.textContent = on ? 'Stop metronome' : 'Start metronome'; });
    PP.metro.onStop = function () { mBtn.textContent = 'Start metronome'; };
    const bLab = h('span', { class: 'mono', text: bpm + ' bpm' });
    const bIn = h('input', { type: 'range', id: 'keys-bpm', min: 40, max: 220, value: bpm, oninput: function (e) { bpm = +e.target.value; bLab.textContent = bpm + ' bpm'; PP.metro.setBpm(bpm); } });
    el.appendChild(h('header', { class: 'page-head' }, h('p', { class: 'eyebrow', text: 'Free play' }), h('h1', { text: 'Keyboard' }),
      h('p', { class: 'lead', text: 'A five-octave keyboard for experiments and warm-ups. Click, tap or use your computer keys: A S D F G H J K are the white keys from middle C, W E T Y U O P are the black keys. Z and X move the octave.' })));
    el.appendChild(h('section', { class: 'panel' },
      h('div', { class: 'controls' }, PP.select('Key labels', [['none', 'None'], ['c', 'C only'], ['all', 'All white keys']], labels, function (v) { labels = v; build(); }), mBtn,
        h('div', { class: 'field' }, h('label', { for: 'keys-bpm', text: 'Metronome' }), bIn), bLab),
      holder));
    build();
  }

  // ---------- router ----------
  const NAV = [['home', 'Today'], ['path', 'Course'], ['theory', 'Theory'], ['ear', 'Ear training'], ['jazz', 'Jazz Lab'], ['keys', 'Keyboard']];
  function parse() {
    const raw = (location.hash || '#home').slice(1);
    if (raw.indexOf('lesson-') === 0) return { v: 'lesson', id: raw.slice(7).replace('-', '.') };
    if (raw.indexOf('theory-') === 0) return { v: 'theory', id: raw.slice(7) };
    if (raw.indexOf('ear-') === 0) return { v: 'ear', id: raw.slice(4) };
    if (raw.indexOf('jazz-') === 0) return { v: 'jazz', id: raw.slice(5) };
    return { v: raw.split('-')[0] || 'home' };
  }
  PP.cleanup = cleanup;
  PP.render = function () {
    cleanup.splice(0).forEach(function (f) { try { f(); } catch (e) {} });
    PP.audio.stopAll();
    PP.metro.onStop = null;
    const r = parse(), el = root();
    el.innerHTML = '';
    const v = r.v;
    if (v === 'path') pathView(el);
    else if (v === 'lesson') lessonView(el, r.id);
    else if (v === 'theory') (r.id ? theoryTopic(el, r.id) : theoryIndex(el));
    else if (v === 'ear') (r.id ? PP.ear.modeView(el, r.id, cleanup) : PP.ear.indexView(el));
    else if (v === 'jazz') PP.jazzLab.view(el, r.id, cleanup);
    else if (v === 'keys') keysView(el);
    else homeView(el);
    const active = ['path', 'lesson'].indexOf(v) >= 0 ? 'path' : NAV.some(function (n) { return n[0] === v; }) ? v : 'home';
    Array.prototype.forEach.call(document.querySelectorAll('.rail nav a'), function (a) {
      const on = a.dataset.v === active;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
  };
  PP.NAV = NAV;
})(window.PP);
