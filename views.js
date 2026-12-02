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
  function lessonNo(l) { return String(l.id).replace(/^g/, ''); }
  function hashFor(id) { return '#lesson-' + id.replace('.', '-'); }
  function progress(stage) {
    const d = stage.lessons.filter(function (l) { return S().done[l.id]; }).length;
    return { done: d, total: stage.lessons.length, pct: Math.round(d / stage.lessons.length * 100) };
  }
  function nextLesson() { return PP.allLessons().filter(function (l) { return !S().done[l.id]; })[0]; }
  // Streak and minutes come from the practice log events (practice-log.js), the same data Today lists.
  function streak() { return PP.plog.streak(PP.plog.ns()); }

  // Open the Jazz Lab on a specific tab and preset.
  PP.openJazz = function (tab, preset) {
    if (preset) { PP.jazz.preset = preset; const p = PP.jazzLab.PRESETS.filter(function (x) { return x.id === preset; })[0]; if (p) PP.jazz.bpm = p.bpm; }
    location.hash = '#jazz-' + (tab || 'band');
  };

  // ---------- Today ----------
  // Reading time from the lesson's own text (about 200 words a minute); the rest of its minutes is practice.
  // Practice is the exercises (about 3 min each), a 2 min warm-up and the first two drills for the lesson.
  function lessonText(l) {
    const more = l.more || {};
    return [l.why || '', l.warm || '', (l.learn || []).join(' '),
      (l.chunks || []).map(function (c) { return [c.t, c.d, c.eg].join(' '); }).join(' '),
      Object.keys(more).map(function (k) { return [].concat(more[k]).join(' '); }).join(' '),
      l.deeper || '', l.mistakes || '', l.jazz || '',
      (l.ex || []).map(function (e) { return (e.t || '') + ' ' + (e.d || ''); }).join(' ')].join(' ');
  }
  function lessonDrills(l) { return (PP.DRILLS || []).filter(function (d) { return (d.lessonIds || []).indexOf(l.id) >= 0; }); }
  function lessonTimes(l) {
    const read = Math.max(2, Math.round(lessonText(l).split(/\s+/).length / 200));
    const drillMin = lessonDrills(l).slice(0, 2).reduce(function (s, d) { return s + (d.minutes || 0); }, 0);
    return { read: read, practice: Math.max(5, 2 + (l.ex || []).length * 3 + drillMin) };
  }
  function minutesWeek() { return PP.plog.minutesWeek(PP.plog.ns()); }
  // Lowest ear-training accuracy with at least five answers.
  function weakestSkill() {
    const modes = PP.ear.MODES.concat([{ id: 'echo', title: 'Melody echo' }, { id: 'rhythm', title: 'Rhythm check' }]);
    let worst = null;
    modes.forEach(function (m) { const st = S().ear[m.id]; if (st && st.n >= 5) { const p = st.ok / st.n; if (!worst || p < worst.p) worst = { m: m, p: p }; } });
    return worst;
  }

  // ---------- Practice log (Today) ----------
  // Days you practised, newest first, from the events in practice-log.js. A day is any day with tracked time, a finished
  // drill or a lesson marked done. Lessons are listed only when marked done; tracked time on other lessons counts as minutes.
  function dayLabel(d) {
    if (d === PP.today()) return 'Today';
    if (d === PP.dayKey(1)) return 'Yesterday';
    return new Date(d + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  }
  function drillTitle(id) { const d = PP.drillById ? PP.drillById(id) : null; return d ? d.title : id; }
  function practiceLog() {
    const list = PP.plog.days(PP.plog.ns());
    const card = h('section', { class: 'card practice-log', 'aria-labelledby': 'plog-h' }, h('p', { class: 'card-cap', id: 'plog-h', text: 'Practice log' }));
    if (!list.length) {
      const nl = nextLesson(), mine = PP.drills ? PP.drills.forInst() : [];
      card.appendChild(h('p', { class: 'caption', text: 'Nothing here yet. Finish a drill or mark a lesson done and your practice days will show up here.' }));
      card.appendChild(h('div', { class: 'controls' },
        nl ? h('a', { class: 'btn', href: hashFor(nl.id), text: 'Start the next lesson' }) : null,
        mine.length ? h('button', { class: 'btn', type: 'button', text: 'Try a random drill', onclick: function () { location.hash = '#drill-' + mine[Math.floor(Math.random() * mine.length)].id; } }) : null));
      return card;
    }
    function del(ev, what, extra) {
      return h('button', { class: 'log-del', type: 'button', 'aria-label': 'Delete ' + what, onclick: function () {
        PP.confirm('Delete "' + what + '" from your practice log?' + (extra || ''), 'Delete', 'Keep').then(function (ok) {
          if (!ok) return;
          const y = window.scrollY;
          PP.plog.remove(ev.id);
          PP.render(); window.scrollTo(0, y);
        });
      } }, PP.iconEl('x', 18));
    }
    function entry(text, sub, ev, what, extra) {
      return h('div', { class: 'log-entry' }, h('span', { class: 'log-text' }, h('span', { text: text }), sub ? h('span', { class: 'row-sub', text: sub }) : null), del(ev, what, extra));
    }
    function dayRow(day, i) {
      const sum = [];
      if (day.lessons.length) sum.push(day.lessons.length + (day.lessons.length === 1 ? ' lesson' : ' lessons'));
      const dn = day.drills.reduce(function (a, g) { return a + g.events.length; }, 0);
      if (dn) sum.push(dn + (dn === 1 ? ' drill' : ' drills'));
      const body = [];
      day.lessons.forEach(function (ev) {
        const l = lessonById(ev.ref), t = l ? lessonNo(l) + ' ' + l.title : 'Lesson ' + ev.ref;
        body.push(entry(t, 'Lesson done', ev, t, ' It will be marked not done.'));
      });
      day.drills.forEach(function (g) {
        const t = drillTitle(g.ref) + (g.events.length > 1 ? ' ×' + g.events.length : '');
        const last = g.events[g.events.length - 1];
        body.push(entry(t, [g.min ? g.min + ' min' : '', g.bpm ? g.bpm + ' bpm' : ''].filter(Boolean).join(' · ') || 'No time record', last, t, g.events.length > 1 ? ' This removes the latest of the ' + g.events.length + '.' : ''));
      });
      day.times.forEach(function (ev) { body.push(entry(ev.min + ' min tracked', '', ev, ev.min + ' minutes tracked')); });
      return h('details', { class: 'log-day', 'data-key': 'plog-' + day.d, open: day.count <= 3 ? '' : null, hidden: i >= 7 ? '' : null },
        h('summary', { class: 'row' },
          h('span', { class: 'row-main' }, h('span', { class: 'row-title', text: dayLabel(day.d) }), h('span', { class: 'row-sub', text: sum.join(' · ') || 'Practice time' })),
          h('span', { class: 'row-sub num', text: day.min ? day.min + ' min' : '' }), PP.iconEl('chevron-right', 18)),
        h('div', { class: 'log-entries' }, body));
    }
    const rows = list.map(dayRow);
    card.appendChild(h('div', { class: 'rows log-list' }, rows));
    if (list.length > 7) {
      const more = h('button', { class: 'btn log-more', type: 'button', text: 'Show more', 'aria-expanded': 'false', onclick: function () {
        const open = more.getAttribute('aria-expanded') !== 'true';
        rows.forEach(function (r, i) { if (i >= 7) r.hidden = !open; });
        more.setAttribute('aria-expanded', String(open));
        more.textContent = open ? 'Show fewer' : 'Show more';
      } });
      card.appendChild(more);
    }
    return card;
  }

  function homeView(el) {
    const nl = nextLesson();
    const all = PP.allLessons();
    const doneN = all.filter(function (l) { return S().done[l.id]; }).length;
    el.appendChild(h('h1', { class: 't-title', text: 'Today' }));
    const guitar = PP.shell && PP.shell.instrument() === 'guitar';

    const t = nl ? lessonTimes(nl) : null;
    const nextCard = h('section', { class: 'card today-next' },
      nl ? [h('p', { class: 'card-cap', text: doneN ? 'Next lesson' : 'First lesson' }),
        h('h2', { class: 't-card', text: nl.title }),
        h('p', { class: 'caption', text: 'Lesson ' + lessonNo(nl) + ' · Stage ' + nl.stage.id + ', ' + nl.stage.title }),
        h('div', { class: 'today-pills' }, h('span', { class: 'chip', text: t.read + ' min read' }), h('span', { class: 'chip', text: t.practice + ' min practice' })),
        h('a', { class: 'btn primary big', href: hashFor(nl.id), text: doneN ? 'Continue lesson' : 'Start lesson' })]
        : [h('p', { class: 'card-cap', text: 'Course' }), h('h2', { class: 't-card', text: 'Course complete' }),
          h('p', { class: 'caption', text: 'You have finished every lesson. Keep writing, transcribing and playing.' })]);
    el.appendChild(nextCard);

    // Drills for today: one or two from the skills practised least (PP.drills.forToday).
    const picks = !PP.drills ? [] : PP.drills.forToday(2);
    el.appendChild(h('section', { class: 'card today-drills' }, h('p', { class: 'card-cap', text: 'Drills for today' }),
      picks.length ? [h('p', { class: 'caption', text: 'From the skills you have practised least.' }),
          h('div', { class: 'cards' }, picks.map(PP.drills.card)),
          h('div', { class: 'controls' }, h('a', { class: 'btn', href: '#drills', text: 'All drills' }))]
          : h('p', { class: 'caption' }, 'Pick any drill from ', h('a', { href: '#drills', text: 'the drill library' }), '.')));

    const ws = weakestSkill();
    el.appendChild(h('div', { class: 'today-stats' },
      h('p', {}, h('b', { class: 'num', text: minutesWeek() }), ' min this week'),
      h('p', {}, h('b', { class: 'num', text: streak() }), ' day streak'),
      ws ? h('p', {}, h('a', { href: '#ear-' + ws.m.id }, 'Weakest: ', h('b', { text: ws.m.title }), ' ' + Math.round(ws.p * 100) + '%')) : null));

    el.appendChild(practiceLog());

    const stageCard = h('section', { class: 'card' }, h('p', { class: 'card-cap', text: 'Progress · ' + doneN + ' of ' + all.length + ' lessons' }),
      h('div', { class: 'rows' }, PP.stages().map(function (s) {
        const p = progress(s);
        return h('a', { class: 'row', href: '#path' }, h('span', { class: 'row-main' }, h('span', { class: 'row-title', text: s.id + '  ' + s.title }), h('br'),
          h('span', { class: 'meter' }, h('span', { style: 'width:' + p.pct + '%' }))), h('span', { class: 'row-sub num', text: p.done + '/' + p.total }));
      })));
    const earRows = PP.ear.MODES.concat([{ id: 'echo', title: 'Melody echo' }, { id: 'rhythm', title: 'Rhythm check' }]).filter(function (m) { return S().ear[m.id] && S().ear[m.id].n; });
    const earCard = h('section', { class: 'card' }, h('p', { class: 'card-cap', text: 'Ear training' }),
      earRows.length ? h('div', { class: 'rows' }, earRows.map(function (m) {
        const st = S().ear[m.id];
        return h('a', { class: 'row', href: '#ear-' + m.id }, h('span', { class: 'row-title', text: m.title }), h('span', { class: 'row-sub num', text: Math.round(st.ok / st.n * 100) + '%' }));
      })) : h('p', { class: 'caption', text: 'No answers yet. Five minutes a day builds the skill quickly.' }),
      h('a', { class: 'btn', href: '#ear', text: 'Open ear training' }));
    el.appendChild(h('div', { class: 'today-more' }, stageCard, earCard));
    el.appendChild(h('p', { class: 'caption' }, savedNote(), ' ', h('a', { href: '#settings', text: 'Back it up in Settings' }), '.'));
  }

  // "Saved on this device" once the browser has agreed to keep our storage (PP.pwa asks after the first real activity).
  function savedNote() {
    return PP.pwa && PP.pwa.persisted ? 'Saved on this device. Progress stays in this browser only.' : 'Progress is saved in this browser only.';
  }

  // ---------- Settings: backup, import, sync, reset ----------
  function settingsView(el) {
    const B = PP.backup;
    el.appendChild(h('header', { class: 'page-head' }, h('p', { class: 'eyebrow', text: 'Settings' }), h('h1', { text: 'Your progress' }),
      h('p', { class: 'lead', text: 'Everything you do here is saved in this browser, with no account. Clearing site data, or switching browser or device, loses it unless you keep a backup.' })));

    const last = S().pref && S().pref.lastBackup;
    const exp = h('section', { class: 'panel backup' }, h('h2', { text: 'Back up' }),
      h('p', { text: 'Save a file with all your progress: ' + B.describe(B.summary(S())) + '. Recordings are not included; save the ones you want to keep from ', }, h('a', { href: '#recordings', text: 'Your recordings' }), '.'),
      h('p', { class: 'small muted', text: savedNote() + ' Your browser can still clear it, so use Export as your backup.' }),
      h('p', { class: 'small ' + (last ? 'muted' : 'warn'), text: last ? 'Last backup: ' + new Date(last).toLocaleString() + '.' : 'You have not made a backup yet. Make one now and again every week or two.' }),
      h('div', { class: 'controls' }, h('button', { class: 'btn primary', type: 'button', text: 'Export backup file', onclick: function () { B.download(); PP.render(); } })));

    const msg = h('p', { class: 'small sync-msg', role: 'status' });
    function say(t, bad) { msg.textContent = t || ''; msg.classList.toggle('bad', !!bad); }
    const preview = h('div', { class: 'import-preview' });
    const file = h('input', { type: 'file', id: 'import-file', accept: '.json,application/json' });
    file.addEventListener('change', function () {
      preview.textContent = ''; say('');
      B.readFile(file.files[0]).then(function (r) {
        if (!r.ok) { say(r.error, true); return; }
        const when = r.exportedAt ? new Date(r.exportedAt).toLocaleString() : 'an unknown date';
        preview.appendChild(h('p', {}, h('b', { text: 'This backup is from ' + when + '. ' }), 'It has ' + B.describe(B.summary(r.data)) + '.'));
        preview.appendChild(h('div', { class: 'controls' },
          h('button', { class: 'btn primary', type: 'button', text: 'Merge into this device', onclick: function () {
            B.apply(r.data); PP.render();
          } }),
          h('button', { class: 'btn', type: 'button', text: 'Cancel', onclick: function () { file.value = ''; preview.textContent = ''; } })));
      });
    });
    const undo = B.undoInfo();
    const imp = h('section', { class: 'panel backup' }, h('h2', { text: 'Import a backup' }),
      h('p', { text: 'Merging never removes anything already here. Lessons done and ticked boxes are combined, practice minutes and best scores keep the higher number, and if a practice note differs both versions are kept. Your settings on this device stay as they are.' }),
      h('div', { class: 'field' }, h('label', { for: 'import-file', text: 'Backup file' }), file),
      preview, msg,
      undo ? h('p', { class: 'small' }, 'Last import: ' + new Date(undo.at).toLocaleString() + '. ',
        h('button', { class: 'linkbtn', type: 'button', text: 'Undo it', onclick: function () { if (B.undo()) PP.render(); } }),
        h('span', { class: 'muted', text: ' (restores progress as it was just before that import)' })) : null);

    el.appendChild(h('div', { class: 'two' }, exp, imp));
    el.appendChild(syncPanel());
    if (PP.micHelp) { const mh = PP.micHelp(); mh.classList.add('panel'); el.appendChild(mh); }
    el.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'About the content' }), h('p', {}, 'Where the lessons and theory were checked, and the licences: ', h('a', { href: '#sources', text: 'Sources and credits' }), '.')));
    el.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'On a phone or tablet' }),
      h('ul', {},
        h('li', { text: 'Install it: on iPhone or iPad tap Share, then Add to Home Screen. On Android or desktop Chrome, use Install app in the browser menu. It then works offline.' }),
        h('li', { text: 'Sound starts after your first tap on the page; browsers do not allow audio before that.' }),
        h('li', { text: 'On iPhone, the ringer/silent switch can mute the app. If you hear nothing, flip it off silent and check the volume.' }))));
    const resetBtn = h('button', { class: 'linkbtn reset', type: 'button', onclick: function () { if (confirmReset(resetBtn)) { PP.store.reset(); PP.render(); } }, text: 'Reset all progress' });
    el.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'Start over' }),
      h('p', { class: 'small muted' }, 'Clears all progress in this browser. Export a backup first if you might want it back. ', resetBtn)));
  }

  // ---------- optional sync across devices ----------
  function syncPanel() {
    const Y = PP.sync;
    const box = h('details', { class: 'panel sync' });
    if (!Y || !Y.watch) return box;
    if (Y.enabled()) box.open = true;
    const sum = h('summary', {}, h('b', { text: 'Sync across devices' }), h('span', { class: 'sync-state small muted' }));
    const body = h('div', { class: 'sync-body' });
    box.appendChild(sum); box.appendChild(body);
    const msg = h('p', { class: 'small sync-msg', role: 'status' });
    function say(t, bad) { msg.textContent = t || ''; msg.classList.toggle('bad', !!bad); }
    function ago(iso) {
      if (!iso) return 'not yet';
      const s = Math.round((Date.now() - new Date(iso)) / 1000);
      return s < 60 ? 'just now' : s < 3600 ? Math.round(s / 60) + ' min ago' : new Date(iso).toLocaleString();
    }
    function input(id, value, ph) { return h('input', { type: 'text', id: id, value: value || '', placeholder: ph, autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false' }); }
    let armed = false;
    function draw() {
      body.textContent = '';
      const c = Y.config, st = Y.status;
      const label = st === 'off' ? 'Off' : st === 'syncing' ? 'Syncing…' : st === 'offline' ? 'Offline, will retry' : st === 'error' ? 'Problem' : 'On';
      sum.querySelector('.sync-state').textContent = ' · ' + label;
      if (Y.enabled()) box.open = true;
      if (!Y.enabled()) {
        const url = input('sync-url', c.url, 'https://your-worker.workers.dev');
        const code = input('sync-code', '', '26-character code from your other device');
        body.appendChild(h('p', { class: 'small muted', text: 'Off by default. Progress stays in this browser unless you turn this on. When on, your progress (lessons done, checklists, practice notes, ear-training scores, practice log and lead sheet) is copied to the sync server you enter below, which you run yourself. Recordings and audio are never uploaded.' }));
        body.appendChild(h('div', { class: 'field' }, h('label', { for: 'sync-url', text: 'Sync server' }), url));
        body.appendChild(h('div', { class: 'controls' },
          h('button', { class: 'btn primary', type: 'button', text: 'Create a new sync code', onclick: function () {
            say('Creating…'); Y.create(url.value).then(function () { say(''); draw(); }, function (e) { say(e.message, true); });
          } })));
        body.appendChild(h('div', { class: 'field' }, h('label', { for: 'sync-code', text: 'Or join with a code' }), code));
        body.appendChild(h('div', { class: 'controls' },
          h('button', { class: 'btn', type: 'button', text: 'Join', onclick: function () {
            say('Joining…'); Y.join(url.value, code.value).then(function () { say('Joined. Progress from both devices was merged.'); PP.render(); }, function (e) { say(e.message, true); });
          } })));
      } else {
        const codeEl = h('code', { class: 'sync-code', text: c.code.replace(/(.{5})/g, '$1 ').trim() });
        body.appendChild(h('p', { class: 'small muted', text: 'Enter this code on your other device. Anyone with it can read and change your progress, so keep it private.' }));
        body.appendChild(h('div', { class: 'controls' }, codeEl,
          h('button', { class: 'btn small', type: 'button', text: 'Copy', onclick: function () {
            (navigator.clipboard ? navigator.clipboard.writeText(c.code) : Promise.reject()).then(function () { say('Code copied.'); }, function () { say('Copy failed. Select the code and copy it by hand.', true); });
          } })));
        body.appendChild(h('p', { class: 'small' }, 'Server: ', h('span', { class: 'muted', text: c.url }), h('br'), 'Last synced: ', h('span', { class: 'muted', text: ago(c.syncedAt) + (c.dirty ? ' (changes waiting)' : '') })));
        if (st === 'offline' || st === 'error') say(Y.message, true);
        const del = h('button', { class: 'btn small stop', type: 'button', text: 'Delete server copy', onclick: function () {
          if (!armed) { armed = true; del.textContent = 'Click again to delete it from the server'; setTimeout(function () { armed = false; del.textContent = 'Delete server copy'; }, 4000); return; }
          armed = false; say('Deleting…');
          Y.deleteRemote().then(function () { say('Server copy deleted. Progress on this device is unchanged.'); draw(); }, function (e) { say(e.message, true); });
        } });
        body.appendChild(h('div', { class: 'controls' },
          h('button', { class: 'btn small', type: 'button', text: 'Sync now', onclick: function () { say(''); Y.syncNow(); } }),
          h('button', { class: 'btn small', type: 'button', text: 'Turn off', onclick: function () { Y.off(); say('Sync is off. Progress on this device is unchanged.'); draw(); } }),
          del));
      }
      body.appendChild(msg);
    }
    draw();
    cleanup.push(Y.watch(function () { if (!body.contains(document.activeElement)) draw(); else sum.querySelector('.sync-state').textContent = ' · ' + Y.status; }));
    return box;
  }
  let resetArmed = false;
  function confirmReset(b) {
    // alert/confirm are blocked in the viewer, so use a double-click pattern
    if (resetArmed) { resetArmed = false; return true; }
    resetArmed = true; setTimeout(function () { resetArmed = false; if (b) b.textContent = 'Reset all progress'; }, 4000);
    if (b) b.textContent = 'Click again to confirm. This clears everything.';
    return false;
  }

  // ---------- Course ----------
  function pathView(el) {
    const gtr = PP.shell && PP.shell.instrument() === 'guitar';
    el.appendChild(h('header', { class: 'page-head' }, h('p', { class: 'eyebrow', text: 'The course' }),
      h('h1', { text: gtr ? 'From the first fret to your own solo' : 'From the first key to your own tune' }),
      h('p', { class: 'lead', text: gtr
        ? 'The fast-track covers the fretboard, tab and notation, open and barre chords, basic scales and rhythm. The theory track then takes you through CAGED, scale positions, voicings, ii-V-I, comping and improvising. Nothing is locked, so start wherever you are.'
        : 'Stages 1 to 4 build a complete foundation in about fourteen weeks. Stages 5 to 8 are the jazz track: harmony, voicings, improvisation and composition. They take about a year at four sessions a week.' })));
    if (!gtr) el.appendChild(h('section', { class: 'panel' }, h('h2', { text: 'Where should I start?' }),
      h('ul', {},
        h('li', { html: '<b>Never played:</b> start at lesson 1.1 and do not skip.' }),
        h('li', { html: '<b>You can read and play simple pieces:</b> skim Stage 1–2, start at Stage 3.' }),
        h('li', { html: '<b>You play well and want jazz:</b> check the Stage 5 prerequisites, then start there. Come back to the earlier theory pages when something is unfamiliar.' }))));
    PP.stages().forEach(function (s) {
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
            h('span', { class: 'tick', 'aria-hidden': 'true', text: done ? '✓' : '' }), h('span', { class: 'lid mono', text: lessonNo(l) }), h('span', { class: 'lt', text: l.title }), h('span', { class: 'lm muted', text: l.mins + ' min' }));
        }))));
    });
  }

  // ---------- Lesson ----------
  // Layout follows ui-reference: caption, title, why line, chunk cards, Play example / Start practice,
  // dropdowns (with Expand all / Collapse all), then the "You have got it when" checklist.
  // The lesson text is moved into this structure unchanged; the content rewrite is Phase 2.
  function dd(title, body, opts) {
    opts = opts || {};
    const d = h('details', { class: 'dd', id: opts.id || null },
      h('summary', {}, h('span', { text: title }), PP.iconEl('chevron-right', 16)),
      h('div', { class: 'dd-body' }, body));
    if (opts.open) d.open = true;
    return d;
  }
  function ddTools(scope) {
    function setAll(open) {
      const all = scope.querySelectorAll('details.dd');
      if (PP.motion) PP.motion.toggleAll(all, open); else all.forEach(function (d) { d.open = open; });
    }
    return h('div', { class: 'dd-tools' },
      h('button', { type: 'button', text: 'Expand all', onclick: function () { setAll(true); } }),
      h('button', { type: 'button', text: 'Collapse all', onclick: function () { setAll(false); } }));
  }
  function splitFirst(p) {
    const m = String(p).match(/^(.+?[.!?])\s+(.+)$/);
    return m ? [m[1], m[2]] : [String(p), ''];
  }

  // A fretboard that answers the keyboard calls PP.playOn needs (flash, scrollToMiddle).
  function fretKb() {
    const fb = PP.Fretboard({ frets: 12, lefty: !!(S().pref && S().pref.lefty), label: 'Guitar fretboard' });
    let t = null;
    return { el: h('div', { class: 'widget' }, fb.el), fb: fb, scrollToMiddle: function () {},
      flash: function (midis, ms) {
        const marks = {};
        midis.forEach(function (m) { const p = PP.music.gtr.positions(m, 12)[0]; if (p) marks[p.string + '-' + p.fret] = { cls: 'root' }; });
        fb.setMarks(marks); clearTimeout(t); t = setTimeout(fb.clear, ms);
      } };
  }

  PP.fretKb = fretKb;

  function lessonView(el, id) {
    const l = lessonById(id);
    if (!l) { el.appendChild(h('p', { text: 'That lesson does not exist.' })); return; }
    const all = PP.allLessons(), idx = all.indexOf(l);
    const isG = PP.shell && PP.shell.instrument() === 'guitar';
    const kb = isG ? fretKb() : PP.Keyboard({ lo: 36, hi: 84 });
    const staves = [];
    const doneBtn = h('button', { class: 'btn big', type: 'button' });
    function paintDone() { doneBtn.textContent = S().done[l.id] ? 'Done. Mark as not done' : 'Mark lesson complete'; }
    doneBtn.addEventListener('click', function () { PP.plog.setLessonDone(l.id, !S().done[l.id]); paintDone(); });
    paintDone();

    const drills = lessonDrills(l);
    const times = lessonTimes(l);

    // Rewritten lessons carry why, chunks and more. Older ones fall back to learn: the first two
    // paragraphs become chunk cards and the rest are sorted into dropdowns by topic.
    const learn = l.learn || [];
    const rest = l.chunks ? [] : learn.slice(2);
    const jazzP = rest.filter(function (p) { return /jazz/i.test(p); });
    const mistakeP = rest.filter(function (p) { return !/jazz/i.test(p) && /mistake|avoid|common error/i.test(p); });
    const deeperP = rest.filter(function (p) { return jazzP.indexOf(p) < 0 && mistakeP.indexOf(p) < 0; });
    const more = l.more || { deeper: deeperP, mistakes: mistakeP, jazz: jazzP };
    function paras(ps) { return [].concat(ps || []).filter(Boolean).map(function (p) { return h('p', { text: p }); }); }
    function has(ps) { return [].concat(ps || []).filter(Boolean).length > 0; }
    const chunks = l.chunks || learn.slice(0, 2).map(function (p) { const s = splitFirst(p); return { t: s[0], d: s[1] }; });

    const main = h('div', { class: 'lesson-main' });
    const side = h('div', { class: 'lesson-side' });
    el.appendChild(h('div', { class: 'lesson-grid' }, main, side));

    main.appendChild(h('header', { class: 'lesson-head' },
      PP.nav.link('#path'),
      h('a', { class: 'caption', href: '#path', text: 'Stage ' + l.stage.id + ' · Lesson ' + lessonNo(l) }),
      h('h1', { class: 't-title', text: l.title }),
      h('p', { class: 'lesson-why', text: l.why || (l.goals.join('. ') + '.') }),
      h('div', { class: 'today-pills' }, h('span', { class: 'chip', text: times.read + ' min read' }), h('span', { class: 'chip', text: times.practice + ' min practice' }),
        l.stage.advanced ? h('span', { class: 'chip', text: 'Advanced track' }) : null)));

    main.appendChild(h('div', { class: 'chunks' }, chunks.map(function (c) {
      return h('div', { class: 'chunk' }, h('div', { class: 'chunk-t', text: c.t }), c.d ? h('div', { class: 'chunk-d', text: c.d }) : null,
        c.eg ? h('div', { class: 'chunk-eg' }, h('b', { text: 'Example: ' }), c.eg) : null,
        c.play ? chunkPlay(c) : null);
    })));

    function chunkPlay(c) {
      const st = PP.score(c.play, { label: 'Example: ' + c.t });
      staves.push(st);
      return h('div', { class: 'chunk-play' }, st.el, h('button', { class: 'btn', type: 'button', onclick: function () {
        PP.audio.stopAll(); staves.forEach(function (x) { x.clear(); });
        PP.playOn(kb, c.play, c.bpm || 80, function () { st.clear(); }, function (k) { st.highlight(k); });
      } }, PP.iconEl('play', 16), h('span', { text: 'Play' })));
    }

    // warm-up, metronome, exercises and keyboard
    let bpm = 70;
    const mBtn = PP.btn('Start metronome', function () {
      const on = PP.metro.toggle(bpm, 4);
      mBtn.textContent = on ? 'Stop metronome' : 'Start metronome';
    });
    PP.metro.onStop = function () { mBtn.textContent = 'Start metronome'; };
    const bLab = h('span', { class: 'mono', text: bpm + ' bpm' });
    const bIn = h('input', { type: 'range', id: 'lesson-bpm', min: 40, max: 180, value: bpm, oninput: function (e) { bpm = +e.target.value; bLab.textContent = bpm + ' bpm'; PP.metro.setBpm(bpm); } });
    const firstEx = (l.ex || []).filter(function (x) { return x.play; })[0];
    const exDD = dd('Warm-up and exercises', [
      h('p', {}, h('b', { text: 'Warm-up: ' }), l.warm),
      h('div', { class: 'controls' }, mBtn, h('div', { class: 'field' }, h('label', { for: 'lesson-bpm', text: 'Metronome' }), bIn), bLab),
      l.ex.length ? h('div', { class: 'exlist' }, l.ex.map(function (ex, i) {
        // staves collects every exercise's staff so a new "Hear it" clears the old highlight.
        const staff = ex.play ? PP.score(ex.play, { meter: ex.meter, label: 'Notation for exercise ' + (i + 1) + ', ' + ex.t }) : null;
        if (staff) staves.push(staff);
        return h('div', { class: 'ex' + (staff ? ' has-staff' : '') },
          h('div', { class: 'ex-head' },
            h('div', {}, h('h3', { text: (i + 1) + '. ' + ex.t }), h('p', { text: ex.d })),
            ex.play ? PP.btn('Hear it', function () {
              PP.audio.stopAll();
              staves.forEach(function (st) { st.clear(); });
              PP.playOn(kb, ex.play, ex.bpm || 90, function () { staff.clear(); }, function (k) { staff.highlight(k); });
            }) : null),
          staff ? staff.el : null,
          staff ? PP.mic.playAlong(ex.play, staff, cleanup) : null);
      })) : h('p', { class: 'muted', text: 'This lesson has no written exercises. Apply the method to your own repertoire.' }),
      kb.el], { id: 'lesson-practice' });

    // Practice: the timed part of the lesson, always visible.
    const practice = h('section', { class: 'lesson-practice', 'aria-labelledby': 'lesson-practice-h' },
      h('h2', { class: 't-card', id: 'lesson-practice-h', text: 'Practice' }),
      h('p', { class: 'caption', text: 'About ' + times.practice + ' min: warm-up, exercises, then one or two drills.' }),
      drills.length ? h('div', { class: 'try-it' }, h('h3', { class: 'caption', text: 'Try it' }), h('div', { class: 'cards' }, drills.slice(0, 2).map(PP.drills.card)))
        : h('p', { class: 'caption' }, 'Repeat the exercises below at a slower tempo, then pick something from ', h('a', { href: '#drills', text: 'the drills' }), '.'));
    main.appendChild(practice);
    practice.appendChild(h('div', { class: 'lesson-actions' },
      firstEx ? h('button', { class: 'btn', type: 'button', onclick: function () {
        PP.audio.stopAll();
        staves.forEach(function (st) { st.clear(); });
        PP.playOn(kb, firstEx.play, firstEx.bpm || 90);
      } }, PP.iconEl('play', 16), h('span', { text: 'Play example' })) : null,
      h('button', { class: 'btn primary', type: 'button', text: 'Start practice', onclick: function () {
        PP.session.start({ title: lessonNo(l) + ' ' + l.title, kind: 'lesson', id: l.id, bpm: bpm });
      } })));
    practice.appendChild(h('div', { class: 'dd-group' }, exDD,
      drills.length > 2 ? dd('More drills for this lesson', h('div', { class: 'cards' }, drills.slice(2).map(PP.drills.card))) : null));
    kb.scrollToMiddle();

    // side column: the remaining dropdowns, then the checklist
    const group = h('div', { class: 'dd-group' });
    const lk = l.links || {};
    if (has(more.deeper)) group.appendChild(dd('Go deeper', paras(more.deeper)));
    if (has(more.works)) group.appendChild(dd('Why it works', paras(more.works)));
    if (has(more.example)) group.appendChild(dd('Another example', paras(more.example)));
    if (has(more.mistakes)) group.appendChild(dd('Common mistakes and fixes', paras(more.mistakes)));
    if (has(more.jazz) || lk.jazz) group.appendChild(dd('In jazz', [paras(more.jazz),
      lk.jazz ? h('div', { class: 'controls' }, PP.btn('Jazz Lab' + (lk.preset ? ': play along' : ''), function () { PP.openJazz(lk.jazz, lk.preset); })) : null]));
    (l.widgets || []).forEach(function (w) {
      const n = widgetNode(w);
      if (n) group.appendChild(dd('Interactive', n));
    });
    group.appendChild(dd('Record yourself', PP.rec.panel(l.id, cleanup, { bpm: function () { return bpm; }, reference: firstEx ? function () { return { seq: firstEx.play, bpm: firstEx.bpm || 90 }; } : null })));
    const notes = h('textarea', { id: 'lesson-notes', rows: 4, placeholder: 'What worked, what is hard, what to do next time…', oninput: function (e) { S().notes[l.id] = e.target.value; PP.store.save(); } });
    notes.value = S().notes[l.id] || '';
    group.appendChild(dd('Practice notes', [h('label', { class: 'sr', for: 'lesson-notes', text: 'Notes' }), notes], { open: !!S().notes[l.id] }));
    const links = [];
    const thIds = lk.theory ? [lk.theory] : [];
    PP.THEORY.forEach(function (x) { if (x.links && (x.links.lessons || []).indexOf(String(l.id)) >= 0 && thIds.indexOf(x.id) < 0) thIds.push(x.id); });
    thIds.forEach(function (id) { const t = PP.THEORY.filter(function (x) { return x.id === id; })[0]; if (t) links.push(h('a', { class: 'btn', href: '#theory-' + t.id, text: 'Theory: ' + t.title })); });
    if (lk.ear) { const m = PP.ear.MODES.filter(function (x) { return x.id === lk.ear; })[0]; links.push(h('a', { class: 'btn', href: '#ear-' + lk.ear, text: 'Ear training: ' + (m ? m.title : 'Melody echo') })); }
    if (links.length) group.appendChild(dd('Related theory', h('div', { class: 'controls' }, links)));
    side.appendChild(ddTools(el));
    side.appendChild(group);

    // checklist: same ids and saved state as before
    const checks = S().checks[l.id] = S().checks[l.id] || [];
    side.appendChild(h('section', { class: 'got-it' }, h('h2', { class: 'caption', text: 'You have got it when' }),
      h('div', { class: 'checklist' }, l.check.map(function (c, i) {
        const cid = 'chk-' + i;
        return h('label', { class: 'check', for: cid }, h('input', { type: 'checkbox', id: cid, checked: checks[i] ? 'checked' : null, onchange: function (e) { checks[i] = e.target.checked; PP.store.save(); } }), h('span', { text: c }));
      }))));
    side.appendChild(h('div', { class: 'controls lesson-done' }, doneBtn));

    el.appendChild(h('nav', { class: 'pager' },
      idx > 0 ? h('a', { href: hashFor(all[idx - 1].id), text: '← ' + lessonNo(all[idx - 1]) + ' ' + all[idx - 1].title }) : h('span'),
      idx < all.length - 1 ? h('a', { href: hashFor(all[idx + 1].id), text: lessonNo(all[idx + 1]) + ' ' + all[idx + 1].title + ' →' }) : h('span')));
  }

  // ---------- Theory ----------
  const THEORY_DESCS = { beginner: 'Notes, the staff, rhythm, and your first scales and chords.', intermediate: 'Seventh chords, modes, ii-V-I and how keys connect.', advanced: 'Alterations, substitutions, voice leading and reharmonizing.' };
  function theoryIndex(el) {
    const read = function (id) { const r = S().theory && S().theory[id]; return !!(r && r.n); };
    const items = PP.THEORY.map(function (t) {
      return { id: t.id, title: t.title, level: t.level, group: t.group, order: t.order, href: '#theory-' + t.id, sub: t.intro, mark: read(t.id) ? 'read' : '', hay: t.intro };
    });
    PP.levelsUI.page(el, { page: 'theory', eyebrow: 'Theory', title: 'Theory', searchLabel: 'Search all levels', descs: THEORY_DESCS, items: items,
      start: function (level) {
        return items.filter(function (it) { return it.level === level && !read(it.id); }).sort(function (a, b) { return a.order - b.order; }).slice(0, 2)
          .map(function (it) { return { item: it, cap: 'Next in order' }; });
      },
      groupOrder: function (level) {
        const seen = [];
        items.filter(function (it) { return it.level === level; }).sort(function (a, b) { return a.order - b.order; }).forEach(function (it) { if (seen.indexOf(it.group) < 0) seen.push(it.group); });
        return seen;
      } });
    el.appendChild(h('p', { class: 'small muted' }, 'Where this content was checked: ', h('a', { href: '#sources', text: 'Sources and credits' }), '.'));
  }
  function theoryTopic(el, id) {
    const i = PP.THEORY.map(function (t) { return t.id; }).indexOf(id);
    if (i < 0) { theoryIndex(el); return; }
    const t = PP.THEORY[i];
    PP.levelsUI.remember('theory', t.level);
    { const th = S().theory = S().theory || {}, r = th[t.id] = th[t.id] || { n: 0, last: '' }; if (!r.n) { r.n = 1; r.last = PP.today(); PP.store.save(); } }
    el.appendChild(h('header', { class: 'page-head' }, PP.nav.link('#theory'), h('h1', { text: t.title }), h('p', { class: 'lead', text: t.intro })));
    const top = t.top == null ? 3 : t.top;
    const stub = { flash: function () {}, scrollToMiddle: function () {} };
    const staves = [];
    function secBody(sec) {
      const body = h('div', { class: 'tsec' });
      if (sec.html) body.appendChild(h('div', { class: 'rich', html: sec.html }));
      if (sec.table) {
        body.appendChild(h('div', { class: 'tablewrap' }, h('table', {}, h('thead', {}, h('tr', {}, sec.table.head.map(function (x) { return h('th', { text: x }); }))),
          h('tbody', {}, sec.table.rows.map(function (r) { return h('tr', {}, r.map(function (c) { return h('td', { text: c }); })); })))));
      }
      if (sec.play) {
        const st = PP.score(sec.play, { label: 'Example: ' + sec.h });
        staves.push(st);
        body.appendChild(h('div', { class: 'chunk-play' }, st.el, h('button', { class: 'btn', type: 'button', onclick: function () {
          PP.audio.stopAll(); staves.forEach(function (x) { x.clear(); });
          PP.playOn(stub, sec.play, sec.bpm || 80, function () { st.clear(); }, function (k) { st.highlight(k); });
        } }, PP.iconEl('play', 16), h('span', { text: 'Play example' }))));
      }
      if (sec.widget) { const n = widgetNode(sec.widget); if (n) body.appendChild(n); }
      if (sec.presets) body.appendChild(h('div', { class: 'controls' }, sec.presets.map(function (p) { return PP.btn(p[0], function () { PP.openJazz('band', p[1]); }); })));
      return body;
    }
    t.sections.slice(0, top).forEach(function (sec) {
      el.appendChild(h('section', { class: 'panel prose' }, h('h2', { text: sec.h }), secBody(sec)));
    });
    const group = h('div', { class: 'dd-group theory-dd' });
    t.sections.slice(top).forEach(function (sec) { group.appendChild(dd(sec.h, secBody(sec))); });
    const exBox = (t.exercises && t.exercises.length) ? theoryExercises(t) : null;
    const rel = theoryRelated(t);
    if (rel) group.appendChild(dd('Related lessons, drills and tunes', rel));
    if (group.children.length) { el.appendChild(ddTools(group)); el.appendChild(group); }
    if (exBox) el.appendChild(exBox);
    el.appendChild(h('nav', { class: 'pager' },
      i > 0 ? h('a', { href: '#theory-' + PP.THEORY[i - 1].id, text: '← ' + PP.THEORY[i - 1].title }) : h('span'),
      i < PP.THEORY.length - 1 ? h('a', { href: '#theory-' + PP.THEORY[i + 1].id, text: PP.THEORY[i + 1].title + ' →' }) : h('span')));
  }

  // Normalise a written answer: case, spaces, punctuation, accidentals.
  function normAnswer(s) {
    return String(s).toLowerCase()
      .replace(/♭/g, 'b').replace(/♯/g, '#').replace(/♮/g, '')
      .replace(/\bflat\b/g, 'b').replace(/\bsharp\b/g, '#')
      .replace(/[\s,.;:'"()\-–—/]+/g, '');
  }
  function theoryExercises(t) {
    const box = h('section', { class: 'panel prose ex-panel' }, h('h2', { text: 'Check yourself' }),
      h('p', { class: 'muted', text: 'Type an answer and press Check. Nothing is graded or saved.' }));
    t.exercises.forEach(function (ex, n) {
      const accepted = [].concat(ex.a);
      const id = 'ex-' + t.id + '-' + n;
      const input = h('input', { type: 'text', id: id, autocomplete: 'off', spellcheck: 'false' });
      const out = h('p', { class: 'ex-result', 'aria-live': 'polite' });
      function check() {
        const v = normAnswer(input.value);
        if (!v) { out.textContent = 'Type an answer first.'; out.className = 'ex-result'; return; }
        const ok = accepted.some(function (a) { return normAnswer(a) === v; });
        out.textContent = (ok ? 'Correct. ' : 'Not quite. ') + 'Answer: ' + accepted[0] + (ex.why ? '. ' + ex.why : '');
        out.className = 'ex-result ' + (ok ? 'ok' : 'no');
      }
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); });
      box.appendChild(h('div', { class: 'ex' },
        h('label', { for: id, text: (n + 1) + '. ' + ex.q }),
        h('div', { class: 'ex-row' }, input, PP.btn('Check', check)),
        out));
    });
    return box;
  }
  function theoryRelated(t) {
    const L = (t.links && t.links.lessons) || [];
    const lessons = [];
    PP.stages().forEach(function (s) { (s.lessons || []).forEach(function (l) { if (L.indexOf(String(l.id)) >= 0) lessons.push(l); }); });
    const D = (t.links && t.links.drills) || [];
    const drills = (PP.DRILLS || []).filter(function (d) { return D.indexOf(d.id) >= 0 || (d.link && d.link.href === '#theory-' + t.id); });
    const tunes = (PP.STANDARDS || []).filter(function (x) { return x.theory.indexOf(t.id) >= 0; });
    if (!lessons.length && !drills.length && !tunes.length) return null;
    const box = h('div', { class: 'related' });
    if (lessons.length) {
      box.appendChild(h('h3', { text: 'Lessons' }));
      box.appendChild(h('ul', { class: 'related-list' }, lessons.map(function (l) {
        return h('li', {}, h('a', { href: '#lesson-' + String(l.id).replace('.', '-'), text: l.id + ' ' + l.title }));
      })));
    }
    if (drills.length) {
      box.appendChild(h('h3', { text: 'Drills' }));
      box.appendChild(h('ul', { class: 'related-list' }, drills.map(function (d) {
        return h('li', {}, h('a', { href: '#drill-' + d.id, text: d.title }));
      })));
    }
    if (tunes.length) {
      box.appendChild(h('h3', { text: 'Standards' }));
      box.appendChild(h('ul', { class: 'related-list' }, tunes.map(function (x) {
        return h('li', {}, h('a', { href: '#jazz-std-' + x.id, text: x.title + ' (' + x.level.toLowerCase() + ')' }));
      })));
    }
    return box;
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
  const NAV = [['home', 'Today'], ['path', 'Course'], ['drills', 'Drills'], ['theory', 'Theory'], ['ear', 'Ear training'], ['jazz', 'Jazz Lab'], ['keys', 'Keyboard'], ['settings', 'Settings']];
  function parse() {
    const raw = (location.hash || '#pick').slice(1);
    if (raw.indexOf('lesson-') === 0) return { v: 'lesson', id: raw.slice(7).replace('-', '.') };
    if (raw.indexOf('theory-') === 0) return { v: 'theory', id: raw.slice(7) };
    if (raw.indexOf('ear-') === 0) return { v: 'ear', id: raw.slice(4) };
    if (raw.indexOf('jazz-') === 0) return { v: 'jazz', id: raw.slice(5) };
    if (raw.indexOf('drill-') === 0) return { v: 'drills', id: raw.slice(6) };
    if (raw.indexOf('read-') === 0) return { v: 'read', id: raw.slice(5) };
    return { v: raw.split('-')[0] || 'pick' };
  }
  PP.cleanup = cleanup;
  PP.render = function () {
    cleanup.splice(0).forEach(function (f) { try { f(); } catch (e) {} });
    PP.audio.stopAll();
    PP.metro.onStop = null;
    const r = parse(), el = root();
    el.innerHTML = '';
    const v = r.v;
    if (PP.shell && PP.shell.route(v, r, el)) { /* shell routes: pick, more, piano, guitar */ }
    else if (v === 'path') pathView(el);
    else if (v === 'lesson') lessonView(el, r.id);
    else if (v === 'theory') (r.id ? theoryTopic(el, r.id) : theoryIndex(el));
    else if (v === 'ear') (r.id ? PP.ear.modeView(el, r.id, cleanup) : PP.ear.indexView(el));
    else if (v === 'jazz') PP.jazzLab.view(el, r.id, cleanup);
    else if (v === 'drills') PP.drills.view(el, r.id, cleanup);
    else if (v === 'recordings') PP.rec.page(el, cleanup);
    else if (v === 'listen') PP.listen.view(el, cleanup);
    else if (v === 'read') PP.reading.view(el, r.id, cleanup);
    else if (v === 'keys') (PP.shell && PP.shell.instrument() === 'guitar' ? PP.fretboardPage.view(el, cleanup) : keysView(el));
    else if (v === 'sources') PP.sources.view(el);
    else if (v === 'settings') settingsView(el);
    else homeView(el);
    PP.shell.mark(['path', 'lesson'].indexOf(v) >= 0 ? 'path' : v === 'read' ? 'drills' : v);
    window.scrollTo(0, 0);
  };
  PP.NAV = NAV;
})(window.PP);
