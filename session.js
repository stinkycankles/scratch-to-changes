// session.js: PP.session, the practice session used by lessons (and drills).
// PP.session.start(opts) opens the "How do you want to track time?" sheet, then the session screen.
// opts: { title, instructions, bpm, onFinish(minutes, bpm, mode), markDone: { isDone(), toggle() } }
// Without onFinish, stopwatch and timer minutes go straight into today's practice log.
// Time is worked out from timestamps, so it stays right when the screen locks or the tab sleeps.
(function () {
  const PP = window.PP = window.PP || {};
  const PRESETS = [5, 10, 15, 20];
  const MODES = ['stopwatch', 'timer', 'none'];

  // ---- pure helpers (tested in Node) ----
  function elapsedMs(st, now) { return (st.accMs || 0) + (st.startedAt ? Math.max(0, now - st.startedAt) : 0); }
  function remainingMs(st, now) { return Math.max(0, st.durMs - elapsedMs(st, now)); }
  function fmt(ms) {
    const s = Math.max(0, Math.floor(ms / 1000)), hh = Math.floor(s / 3600), mm = Math.floor(s / 60) % 60, ss = s % 60;
    return (hh ? hh + ':' + String(mm).padStart(2, '0') : mm) + ':' + String(ss).padStart(2, '0');
  }
  // Minutes to log. "none" logs nothing; a timer never logs past its length; under 15 seconds is not a session.
  function minutesFor(mode, ms, durMs) {
    if (mode === 'none') return 0;
    if (mode === 'timer' && durMs) ms = Math.min(ms, durMs);
    return ms < 15000 ? 0 : Math.max(1, Math.round(ms / 60000));
  }
  function cleanMins(v) { v = Math.round(+v); return v >= 1 && v <= 180 ? v : 10; }

  function addToLog(min) {
    const s = PP.store.s, d = PP.today();
    s.log[d] = (+s.log[d] || 0) + min;
    PP.store.save();
  }
  function ring() {
    if (!PP.audio) return;
    PP.audio.playNotes([84, 88, 91], 1.2);
    setTimeout(function () { PP.audio.playNotes([84, 88, 91], 1.2); }, 700);
  }

  function dialog(cls, label) {
    const d = PP.h('dialog', { class: cls, 'aria-label': label });
    document.body.appendChild(d);
    d.addEventListener('close', function () { d.remove(); });
    return d;
  }

  // ---- start sheet ----
  function start(opts) {
    const h = PP.h, pref = PP.store.s.pref;
    let mode = MODES.indexOf(pref.sessionMode) >= 0 ? pref.sessionMode : 'stopwatch';
    let mins = cleanMins(pref.sessionMins || 10);
    let custom = PRESETS.indexOf(mins) < 0;
    const sheet = dialog('sheet', 'How do you want to track time?');
    const info = {
      stopwatch: ['stopwatch', 'Stopwatch', 'Counts up. Logs the time when you finish.'],
      timer: ['hourglass', 'Timer', 'Counts down and rings at the end.'],
      none: ['ban', 'No time record', 'Nothing is logged.']
    };
    const opts3 = MODES.map(function (m) {
      return h('button', { class: 'sheet-opt', type: 'button', 'data-mode': m, onclick: function () { mode = m; paint(); } },
        PP.iconEl(info[m][0], 22), h('span', {}, h('span', { text: info[m][1] }), h('span', { class: 'opt-sub', text: info[m][2] })));
    });
    const cIn = h('input', { type: 'number', id: 'sess-custom', min: 1, max: 180, value: mins, inputmode: 'numeric', 'aria-label': 'Custom minutes',
      oninput: function () { mins = cleanMins(cIn.value); } });
    const chips = PRESETS.map(function (n) {
      return h('button', { class: 'sess-chip', type: 'button', text: n + ' min', onclick: function () { mins = n; custom = false; paint(); } });
    });
    const cBtn = h('button', { class: 'sess-chip', type: 'button', text: 'Custom', onclick: function () { custom = true; paint(); cIn.focus(); } });
    const cField = h('div', { class: 'sess-custom' }, cIn, h('span', { class: 'caption', text: 'minutes' }));
    const timerBox = h('div', { class: 'sess-timer' }, h('div', { class: 'sess-chips' }, chips, cBtn), cField);
    function paint() {
      opts3.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === mode)); });
      timerBox.hidden = mode !== 'timer';
      chips.forEach(function (b, i) { b.setAttribute('aria-pressed', String(!custom && PRESETS[i] === mins)); });
      cBtn.setAttribute('aria-pressed', String(custom));
      cField.hidden = !custom;
    }
    const go = h('button', { class: 'btn primary big sess-go', type: 'button', text: 'Start', onclick: function () {
      if (custom) mins = cleanMins(cIn.value);
      pref.sessionMode = mode; pref.sessionMins = mins; PP.store.save();
      sheet.close();
      run(opts, mode, mins);
    } });
    sheet.appendChild(h('div', { class: 'sheet-body' },
      h('p', { class: 'caption', text: opts.title || 'Practice' }),
      h('h2', { class: 'sess-q', text: 'How do you want to track time?' }),
      opts3, timerBox, go));
    paint();
    sheet.showModal();
    return sheet;
  }

  // ---- session screen ----
  function run(opts, mode, mins) {
    const h = PP.h;
    const st = { startedAt: Date.now(), accMs: 0, durMs: mins * 60000 };
    let bpm = Math.round(opts.bpm || 70), rang = false, ended = false;
    const scr = dialog('session', 'Practice session');
    const time = h('div', { class: 'sess-time', role: 'timer', 'aria-live': 'off' });
    const modeCap = h('p', { class: 'caption', text: mode === 'timer' ? 'Timer, ' + mins + ' min' : mode === 'stopwatch' ? 'Stopwatch' : 'No time record' });
    const pLab = h('span', { text: 'Pause' });
    const pBtn = h('button', { class: 'btn', type: 'button', onclick: function () {
      const now = Date.now();
      if (st.startedAt) { st.accMs = elapsedMs(st, now); st.startedAt = 0; } else st.startedAt = now;
      pBtn.replaceChild(PP.iconEl(st.startedAt ? 'pause' : 'play', 16), pBtn.firstChild);
      pLab.textContent = st.startedAt ? 'Pause' : 'Resume';
      paint();
    } }, PP.iconEl('pause', 16), pLab);
    const fBtn = h('button', { class: 'btn primary', type: 'button', text: 'Finish', onclick: function () { finish(true); } });

    const bLab = h('span', { class: 'sess-bpm mono', 'aria-live': 'polite', text: bpm + ' bpm' });
    function setBpm(v) { bpm = Math.max(40, Math.min(220, v)); bLab.textContent = bpm + ' bpm'; PP.metro.setBpm(bpm); }
    const mBtn = h('button', { class: 'btn', type: 'button', text: 'Start metronome', onclick: function () {
      const on = PP.metro.toggle(bpm, 4); mBtn.textContent = on ? 'Stop metronome' : 'Start metronome';
    } });
    const prevStop = PP.metro.onStop;
    PP.metro.onStop = function () { mBtn.textContent = 'Start metronome'; };
    const tempo = h('div', { class: 'sess-tempo' },
      h('button', { class: 'btn icon', type: 'button', 'aria-label': 'Slower', onclick: function () { setBpm(bpm - 5); } }, PP.iconEl('minus', 18)),
      bLab,
      h('button', { class: 'btn icon', type: 'button', 'aria-label': 'Faster', onclick: function () { setBpm(bpm + 5); } }, PP.iconEl('plus', 18)),
      mBtn);

    const body = h('div', { class: 'sess-body' },
      h('p', { class: 'caption', text: opts.title || 'Practice' }),
      time, modeCap,
      h('div', { class: 'sess-actions' }, pBtn, fBtn),
      tempo,
      opts.instructions ? h('div', { class: 'sess-instr', text: opts.instructions }) : null);
    scr.appendChild(body);

    function paint() {
      const now = Date.now();
      if (mode === 'timer') {
        const left = remainingMs(st, now);
        time.textContent = fmt(Math.ceil(left / 1000) * 1000);
        if (!left && !rang) { rang = true; modeCap.textContent = 'Time is up'; ring(); if (PP.motion) PP.motion.breathe(time); }
      } else time.textContent = fmt(elapsedMs(st, now));
    }
    const tick = setInterval(paint, 250);
    function onVis() { if (!document.hidden) paint(); }
    document.addEventListener('visibilitychange', onVis);
    function onHash() { finish(false); }
    window.addEventListener('hashchange', onHash);
    // Escape would close the dialog and lose the time, so it finishes instead.
    scr.addEventListener('cancel', function (e) { e.preventDefault(); if (!ended) finish(true); else scr.close(); });

    function finish(showSummary) {
      if (ended) return; ended = true;
      clearInterval(tick);
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('hashchange', onHash);
      PP.metro.stop();
      PP.metro.onStop = prevStop;
      const ms = elapsedMs(st, Date.now());
      const min = minutesFor(mode, ms, st.durMs);
      if (min) { if (opts.onFinish) opts.onFinish(min, bpm, mode); else addToLog(min); }
      else if (opts.onFinish && mode === 'none') opts.onFinish(0, bpm, mode);
      if (!showSummary) { scr.close(); return; }
      body.innerHTML = '';
      const dn = opts.markDone;
      const doneBtn = dn ? h('button', { class: 'btn', type: 'button' }) : null;
      function paintDone() { doneBtn.textContent = dn.isDone() ? 'Done. Mark as not done' : 'Mark lesson done'; }
      if (dn) { doneBtn.addEventListener('click', function () { dn.toggle(); paintDone(); }); paintDone(); }
      body.appendChild(h('p', { class: 'caption', text: opts.title || 'Practice' }));
      body.appendChild(h('h2', { class: 'sess-q', text: 'Session finished' }));
      body.appendChild(h('p', { class: 'sess-sum', text: mode === 'none' ? 'No time was recorded.'
        : min ? 'Added ' + min + ' min to today\'s practice.' : 'Under 15 seconds, so nothing was logged.' }));
      body.appendChild(h('div', { class: 'sess-actions' }, doneBtn,
        h('button', { class: 'btn primary', type: 'button', text: 'Close', onclick: function () { scr.close(); } })));
      if (opts.onClose) scr.addEventListener('close', opts.onClose);
    }

    paint();
    scr.showModal();
    return scr;
  }

  PP.session = { start: start, run: run, elapsedMs: elapsedMs, remainingMs: remainingMs, fmt: fmt, minutesFor: minutesFor, cleanMins: cleanMins };
})();
