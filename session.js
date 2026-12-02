// session.js: PP.session, the practice timer.
// PP.session.start(opts) opens the "How do you want to track time?" sheet. Stopwatch and Timer then collapse the sheet into a
// small clock icon (the drawer) fixed at the bottom right; tapping it opens a popup with the time, Pause and End.
// opts: { title, kind: 'lesson' | 'drill', id, bpm }. One session at a time. It is saved under its own store key and worked
// out from timestamps, so it stays right when the screen locks, the tab sleeps or the page reloads.
// Saving writes to the practice log (PP.plog) for the instrument it was started on.
(function () {
  const PP = window.PP = window.PP || {};
  const PRESETS = [5, 10, 15, 20];
  const MODES = ['stopwatch', 'timer', 'none'];
  const EASE = 'cubic-bezier(.22, 1, .36, 1)';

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
  // "8 minutes 42 seconds" for the accessible name.
  function spoken(ms) {
    const s = Math.max(0, Math.floor(ms / 1000)), m = Math.floor(s / 60), r = s % 60;
    return (m ? m + (m === 1 ? ' minute ' : ' minutes ') : '') + r + (r === 1 ? ' second' : ' seconds');
  }

  const reduced = function () { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); };
  const canAnim = function () { return typeof Element !== 'undefined' && !!Element.prototype.animate; };
  function anim(el, kf, dur, opts) {
    if (!el || !canAnim()) return null;
    try { return el.animate(kf, Object.assign({ duration: dur, easing: EASE }, opts || {})); } catch (e) { return null; }
  }

  // ---- the running session ----
  let cur = null, layer = null, fab = null, pop = null, scrim = null, popView = 'main', timeEl = null, tickId = 0, lastFocus = null;
  const listeners = [];
  function fire(info) { listeners.forEach(function (f) { try { f(info); } catch (e) {} }); }
  function on(f) { listeners.push(f); return function () { const i = listeners.indexOf(f); if (i >= 0) listeners.splice(i, 1); }; }
  function persist() { PP.store.setActive(cur); paintFab(); }
  function active() { return cur; }

  function ring() {
    try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) {}
    // Only chime if audio is already unlocked: the browser would block it otherwise, and it must not start the audio engine.
    if (!PP.audio || !PP.audio.unlocked || !PP.audio.unlocked()) return;
    PP.audio.playNotes([84, 88, 91], 1.2);
    setTimeout(function () { PP.audio.playNotes([84, 88, 91], 1.2); }, 700);
  }

  function nowLabel() {
    const now = Date.now();
    return cur.mode === 'timer' ? fmt(Math.ceil(remainingMs(cur, now) / 1000) * 1000) : fmt(elapsedMs(cur, now));
  }
  function caption() {
    return cur.mode === 'timer' ? 'Timer, ' + cur.mins + ' min' : 'Stopwatch';
  }
  function fabName() {
    const now = Date.now(), state = cur.startedAt ? 'running' : 'paused';
    if (cur.mode === 'timer') {
      const left = remainingMs(cur, now);
      return left ? 'Timer, ' + spoken(left) + ' left, ' + state : 'Timer finished, time is up';
    }
    return 'Stopwatch, ' + spoken(elapsedMs(cur, now)) + ', ' + state;
  }

  // ---- the layer, at the app root: outside every transformed or scrolling container ----
  function ensureLayer() {
    if (layer && layer.isConnected) return;
    layer = document.createElement('div');
    layer.id = 'sess-layer';
    document.body.appendChild(layer);
  }
  function showFab(animate) {
    ensureLayer();
    document.body.classList.add('has-sess');
    if (!fab) {
      fab = PP.h('button', { class: 'sess-fab', type: 'button', 'aria-haspopup': 'dialog', 'aria-expanded': 'false', onclick: function () { openPopup(); } },
        PP.iconEl('clock', 24), PP.h('span', { class: 'sess-badge', 'aria-hidden': 'true' }, PP.iconEl('pause', 10)));
      const refresh = function () { if (cur) fab.setAttribute('aria-label', fabName()); };
      fab.addEventListener('focus', refresh); fab.addEventListener('pointerenter', refresh);
      layer.appendChild(fab);
      if (animate) anim(fab, [{ opacity: 0, transform: 'scale(.4)' }, { opacity: 1, transform: 'scale(1)' }], reduced() ? 200 : 450, { delay: reduced() ? 0 : 150, fill: 'backwards' });
    }
    paintFab();
  }
  function hideFab() {
    document.body.classList.remove('has-sess');
    if (fab) { fab.remove(); fab = null; }
  }
  function paintFab() {
    if (!fab || !cur) return;
    const paused = !cur.startedAt, up = cur.mode === 'timer' && cur.rang && remainingMs(cur, Date.now()) <= 0;
    fab.classList.toggle('paused', paused);
    fab.classList.toggle('up', up);
    fab.setAttribute('aria-label', fabName());
  }

  // ---- the popup ----
  function openPopup(view) {
    if (!cur) return;
    ensureLayer();
    popView = view || 'main';
    if (pop) { paintPop(); return; }
    lastFocus = document.activeElement;
    scrim = PP.h('div', { class: 'sess-scrim', onclick: function () { closePopup(); } });
    pop = PP.h('div', { class: 'sess-pop', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Practice timer', tabindex: '-1' });
    layer.append(scrim, pop);
    if (fab) fab.setAttribute('aria-expanded', 'true');
    paintPop();
    if (reduced()) anim(pop, [{ opacity: 0 }, { opacity: 1 }], 200);
    else anim(pop, [{ opacity: 0, transform: 'scale(.2)' }, { opacity: 1, transform: 'scale(1)' }], 450);
    anim(scrim, [{ opacity: 0 }, { opacity: 1 }], reduced() ? 200 : 450);
    const first = pop.querySelector('button.primary, .sess-actions button');
    (first || pop).focus();
  }
  function closePopup(instant) {
    if (!pop) return;
    const p = pop, s = scrim;
    pop = null; scrim = null; timeEl = null;
    if (fab) fab.setAttribute('aria-expanded', 'false');
    function gone() { p.remove(); s.remove(); }
    if (instant || !canAnim()) gone();
    else {
      const a = anim(p, reduced() ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.2)' }], reduced() ? 150 : 350, { fill: 'forwards' });
      anim(s, [{ opacity: 1 }, { opacity: 0 }], reduced() ? 150 : 350, { fill: 'forwards' });
      if (a) a.finished.then(gone, gone); else gone();
      p.style.pointerEvents = 'none'; s.style.pointerEvents = 'none';
    }
    const back = lastFocus && lastFocus.isConnected && lastFocus.focus ? lastFocus : fab;
    lastFocus = null;
    if (back && !instant) try { back.focus(); } catch (e) {}
  }
  function paintPop() {
    if (!pop || !cur) return;
    const h = PP.h;
    pop.innerHTML = '';
    const close = h('button', { class: 'btn ghost icon-only sess-x', type: 'button', 'aria-label': 'Collapse timer', onclick: function () { closePopup(); } }, PP.iconEl('x', 20));
    const title = h('p', { class: 'caption sess-title', text: cur.title || 'Practice' });
    pop.append(close, title);
    timeEl = null;
    const now = Date.now();
    if (popView === 'end' || popView === 'up') {
      const up = popView === 'up';
      const ms = elapsedMs(cur, now);
      const min = minutesFor(cur.mode, ms, cur.durMs);
      const shown = cur.mode === 'timer' ? Math.min(ms, cur.durMs) : ms;
      pop.append(h('h2', { class: 'sess-q', text: up ? 'Time\'s up' : 'End this session?' }),
        h('p', { class: 'caption', text: up ? caption() + '. Save it, or keep going and count up.' : min ? 'Save the time, or discard it.' : 'Under 15 seconds, so no minutes would be logged.' }),
        h('div', { class: 'sess-stack' },
          h('button', { class: 'btn primary', type: 'button', text: 'Save ' + fmt(shown) + ' to your practice log', onclick: function () { endNow(true); } }),
          up ? h('button', { class: 'btn', type: 'button', text: 'Keep going', onclick: function () {
            cur.mode = 'stopwatch'; persist(); popView = 'main'; paintPop();
          } }) : h('button', { class: 'btn', type: 'button', text: 'Keep practising', onclick: function () { popView = 'main'; paintPop(); } }),
          h('button', { class: 'btn ghost', type: 'button', text: 'Discard', onclick: function () { endNow(false); } })));
      const f = pop.querySelector('.btn.primary'); if (f) f.focus();
      return;
    }
    timeEl = h('div', { class: 'sess-time', role: 'timer', 'aria-live': 'off', text: nowLabel() });
    const pLab = h('span', { text: cur.startedAt ? 'Pause' : 'Resume' });
    const pBtn = h('button', { class: 'btn', type: 'button', onclick: function () {
      const t = Date.now();
      if (cur.startedAt) { cur.accMs = elapsedMs(cur, t); cur.startedAt = 0; } else cur.startedAt = t;
      persist(); paintPop();
      const nb = pop && pop.querySelector('.sess-actions .btn'); if (nb) nb.focus();
    } }, PP.iconEl(cur.startedAt ? 'pause' : 'play', 16), pLab);
    pop.append(timeEl, h('p', { class: 'caption', text: caption() + (cur.startedAt ? '' : ', paused') }),
      h('div', { class: 'sess-actions' }, pBtn,
        h('button', { class: 'btn primary', type: 'button', text: 'End', onclick: function () { popView = 'end'; paintPop(); } })));
  }
  const DOM = typeof document !== 'undefined';
  // Tab keeps focus inside the popup.
  if (DOM) document.addEventListener('keydown', function (e) {
    if (!pop) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closePopup(); return; }
    if (e.key !== 'Tab') return;
    const f = Array.prototype.slice.call(pop.querySelectorAll('button:not([disabled])'));
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (!pop.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }, true);
  if (DOM) window.addEventListener('hashchange', function () { closePopup(true); });

  // ---- ticking ----
  function tick() {
    if (!cur) return;
    if (timeEl) timeEl.textContent = nowLabel();
    if (cur.mode === 'timer' && !cur.rang && remainingMs(cur, Date.now()) <= 0) {
      cur.rang = true; persist(); ring();
      if (!document.hidden) openPopup('up'); else cur.pendingUp = true;
    }
  }
  function startTick() { if (!tickId) tickId = setInterval(tick, 250); }
  function stopTick() { clearInterval(tickId); tickId = 0; }
  if (DOM) document.addEventListener('visibilitychange', function () {
    if (document.hidden || !cur) return;
    tick(); paintFab();
    if (cur.pendingUp) { delete cur.pendingUp; persist(); openPopup('up'); }
  });
  if (DOM) window.addEventListener('storage', function (e) {
    if (e.key !== 'scratchToChanges.active') return;
    cur = PP.store.getActive();
    if (cur) { showFab(false); startTick(); } else { closePopup(true); hideFab(); stopTick(); }
  });

  // ---- ending ----
  function record(a, min) {
    const c = a.ctx || {};
    if (c.kind === 'drill') PP.plog.recordDrill(c.id, min, a.bpm, c.inst);
    else PP.plog.recordTime(c.kind === 'lesson' ? c.id : '', min, c.inst);
    fire({ kind: c.kind || '', id: c.id || '', min: min, saved: true });
  }
  function endNow(save) {
    const a = cur;
    if (!a) return;
    const min = minutesFor(a.mode, elapsedMs(a, Date.now()), a.durMs);
    cur = null; PP.store.setActive(null);
    stopTick(); closePopup(true); hideFab();
    if (save) record(a, min);
  }

  // ---- start sheet ----
  function dialog(cls, label) {
    const d = PP.h('dialog', { class: cls, 'aria-label': label });
    document.body.appendChild(d);
    d.addEventListener('close', function () { d.remove(); });
    return d;
  }
  function start(opts) {
    if (cur) { conflict(opts); return null; }
    return sheet(opts);
  }
  function conflict(opts) {
    const h = PP.h, d = dialog('dlg', 'End the current timer first?');
    const ms = elapsedMs(cur, Date.now()), min = minutesFor(cur.mode, ms, cur.durMs);
    function go(save) { d.close(); endNow(save); sheet(opts); }
    d.appendChild(h('div', { class: 'dlg-body' }, h('p', { class: 'dlg-text', text: 'End the current timer first?' }),
      h('p', { class: 'caption', text: (cur.title || 'Practice') + ', ' + fmt(ms) + (min ? '' : ' (too short to log)') }),
      h('div', { class: 'dlg-actions sess-conflict' },
        h('button', { class: 'btn', type: 'button', text: 'Cancel', onclick: function () { d.close(); } }),
        h('button', { class: 'btn', type: 'button', text: 'Discard and start new', onclick: function () { go(false); } }),
        h('button', { class: 'btn primary', type: 'button', text: 'Save and start new', onclick: function () { go(true); } }))));
    d.showModal();
  }
  function sheet(opts) {
    const h = PP.h, pref = PP.store.s.pref;
    let mode = MODES.indexOf(pref.sessionMode) >= 0 ? pref.sessionMode : 'stopwatch';
    let mins = cleanMins(pref.sessionMins || 10);
    let custom = PRESETS.indexOf(mins) < 0, started = false;
    const sh = dialog('sheet', 'How do you want to track time?');
    const info = {
      stopwatch: ['stopwatch', 'Stopwatch', 'Counts up. You choose when to end it.'],
      timer: ['hourglass', 'Timer', 'Counts down and rings at the end.'],
      none: ['ban', 'No time record', 'No timer. Drills still count when you mark them done.']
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
    const go = h('button', { class: 'btn primary big sess-go', type: 'button', onclick: function () {
      if (custom) mins = cleanMins(cIn.value);
      pref.sessionMode = mode; pref.sessionMins = mins; PP.store.save();
      if (mode === 'none') { sh.close(); return; }
      started = true;
      begin(opts, mode, mins);
      collapseSheet(sh);
    } });
    function paint() {
      opts3.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === mode)); });
      timerBox.hidden = mode !== 'timer';
      chips.forEach(function (b, i) { b.setAttribute('aria-pressed', String(!custom && PRESETS[i] === mins)); });
      cBtn.setAttribute('aria-pressed', String(custom));
      cField.hidden = !custom;
      go.textContent = mode === 'none' ? 'Continue without a timer' : 'Start';
    }
    sh.appendChild(h('div', { class: 'sheet-body' },
      h('button', { class: 'btn ghost icon-only sess-x', type: 'button', 'aria-label': 'Close, no time record', onclick: function () { sh.close(); } }, PP.iconEl('x', 20)),
      h('p', { class: 'caption', text: opts.title || 'Practice' }),
      h('h2', { class: 'sess-q', text: 'How do you want to track time?' }),
      opts3, timerBox, go));
    paint();
    sh.showModal();
    return sh;
  }
  function begin(opts, mode, mins) {
    const inst = PP.shell ? PP.shell.instrument() : 'piano';
    cur = { mode: mode, mins: mins, durMs: mins * 60000, startedAt: Date.now(), accMs: 0, rang: false, title: opts.title || 'Practice',
      bpm: Math.round(opts.bpm || 0), ctx: { kind: opts.kind || '', id: opts.id || '', inst: inst } };
    PP.store.setActive(cur);
    showFab(true); startTick();
  }
  // The sheet shrinks toward the clock icon in the bottom right corner (500 ms); reduced motion just fades.
  function collapseSheet(sh) {
    function done() { if (sh._scrim) { sh._scrim.remove(); sh._scrim = null; } sh._closing = true; try { sh.close(); } catch (e) { sh.remove(); } }
    if (!canAnim() || !sh.open) { done(); return; }
    const r = sh.getBoundingClientRect(), t = fab ? fab.getBoundingClientRect() : { left: window.innerWidth - 40, top: window.innerHeight - 40, width: 0, height: 0 };
    const dx = t.left + t.width / 2 - (r.left + r.width / 2), dy = t.top + t.height / 2 - (r.top + r.height / 2);
    sh._closing = true;
    (sh._m || []).forEach(function (a) { try { a.cancel(); } catch (e) {} });
    const kf = reduced() ? [{ opacity: 1 }, { opacity: 0 }]
      : [{ transform: 'translate3d(0,0,0) scale(1)', opacity: 1 }, { transform: 'translate3d(' + dx + 'px,' + dy + 'px,0) scale(.08)', opacity: 0 }];
    const a = anim(sh, kf, reduced() ? 200 : 500, { fill: 'forwards' });
    if (sh._scrim) anim(sh._scrim, [{ opacity: 1 }, { opacity: 0 }], reduced() ? 200 : 500, { fill: 'forwards' });
    if (a) a.finished.then(done, done); else done();
  }

  // The drill page tells the session its current tempo, so a drill saved from another page keeps it.
  function setBpm(b) { if (cur && b) { cur.bpm = Math.round(b); PP.store.setActive(cur); } }

  // ---- boot: a session saved before a reload comes back ----
  function resume() {
    const a = PP.store && PP.store.getActive ? PP.store.getActive() : null;
    if (!a) return;
    cur = a;
    showFab(false); startTick();
    paintFab();
    tick();
  }
  if (DOM) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', resume); else resume(); }

  PP.session = { start: start, active: active, on: on, setBpm: setBpm, open: openPopup, end: endNow,
    elapsedMs: elapsedMs, remainingMs: remainingMs, fmt: fmt, minutesFor: minutesFor, cleanMins: cleanMins, spoken: spoken };
})();
