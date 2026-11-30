/* Practice recordings ("takes") per lesson.
   Audio is recorded only after a click on Record, and stored only in this browser on this device (IndexedDB).
   Takes are never uploaded and never synced: they live outside PP.store, which is the only thing sync sends.
   The pure helpers at the top have no browser dependencies and are tested in Node. */
(function () {
  const PP = window.PP = window.PP || {};

  // ---------- pure helpers (tested in Node) ----------
  const MIMES = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg;codecs=opus', 'audio/ogg'];
  // First container the browser can record, or '' to let the browser choose.
  function pickMime(isSupported) {
    if (typeof isSupported !== 'function') return '';
    for (let i = 0; i < MIMES.length; i++) { try { if (isSupported(MIMES[i])) return MIMES[i]; } catch (e) {} }
    return '';
  }
  // 75.4 -> "1:15", 3725 -> "1:02:05"
  function formatDuration(sec) {
    sec = Math.max(0, Math.floor(Number(sec) || 0));
    const h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s = sec % 60;
    const ss = (s < 10 ? '0' : '') + s;
    return h ? h + ':' + (m < 10 ? '0' : '') + m + ':' + ss : m + ':' + ss;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  // "Take 3 · 30 Nov 2026, 14:05"
  function takeName(n, created) {
    const d = new Date(created);
    return 'Take ' + n + ' · ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear() + ', ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  // Oldest first, numbered 1..n, so a take keeps its number when a newer one is added.
  function numberTakes(takes) {
    return takes.slice().sort(function (a, b) { return a.created - b.created; })
      .map(function (t, i) { return Object.assign({}, t, { n: i + 1 }); });
  }

  const MAX_SECONDS = 600; // a take stops itself after 10 minutes
  const PRIVACY = 'Takes are saved only in this browser on this device. They are never uploaded or synced. Clearing this site\'s data deletes them.';

  PP.rec = { pickMime: pickMime, formatDuration: formatDuration, takeName: takeName, numberTakes: numberTakes, MAX_SECONDS: MAX_SECONDS, PRIVACY: PRIVACY };
  if (typeof document === 'undefined') return; // Node: pure helpers only

  // ---------- on-device storage (IndexedDB) ----------
  const DB_NAME = 'scratchToChanges-recordings', STORE = 'takes';
  let dbp = null;
  function openDb() {
    if (dbp) return dbp;
    dbp = new Promise(function (res, rej) {
      if (!window.indexedDB) { rej(new Error('IndexedDB is not available')); return; }
      const r = indexedDB.open(DB_NAME, 1);
      r.onupgradeneeded = function () {
        const s = r.result.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true });
        s.createIndex('lessonId', 'lessonId');
      };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
    dbp.catch(function () { dbp = null; }); // let a later call try again
    return dbp;
  }
  function run(mode, fn) {
    return openDb().then(function (d) {
      return new Promise(function (res, rej) {
        const t = d.transaction(STORE, mode);
        const req = fn(t.objectStore(STORE));
        t.oncomplete = function () { res(req ? req.result : undefined); };
        t.onerror = t.onabort = function () { rej(t.error); };
      });
    });
  }
  const list = function (lessonId) { return run('readonly', function (s) { return s.index('lessonId').getAll(lessonId); }).then(numberTakes); };
  const add = function (take) { return run('readwrite', function (s) { return s.add(take); }); };
  const remove = function (id) { return run('readwrite', function (s) { return s.delete(id); }); };

  // ---------- recording (MediaRecorder on its own mic stream) ----------
  function supported() { return !!(window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia); }
  function Recorder() {
    let stream = null, mr = null, chunks = [], t0 = 0;
    function release() {
      if (stream) stream.getTracks().forEach(function (tr) { tr.stop(); });
      stream = mr = null;
    }
    return {
      // Only call from a click: the browser shows its permission prompt.
      start: function () {
        return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } })
          .then(function (s) {
            stream = s;
            const mime = pickMime(MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported.bind(MediaRecorder));
            mr = new MediaRecorder(s, mime ? { mimeType: mime } : undefined);
            chunks = [];
            mr.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
            mr.start(1000);
            t0 = performance.now();
          })
          .catch(function (e) { release(); throw e; });
      },
      // Resolves with {blob, duration, mime}, or null if nothing was recorded. Always releases the mic.
      stop: function () {
        return new Promise(function (res) {
          const m = mr;
          if (!m) { release(); res(null); return; }
          const done = function () {
            const type = m.mimeType || (chunks[0] && chunks[0].type) || 'audio/webm';
            const blob = new Blob(chunks, { type: type });
            const duration = (performance.now() - t0) / 1000;
            chunks = []; release();
            res(blob.size ? { blob: blob, duration: duration, mime: type } : null);
          };
          m.onstop = done;
          try { if (m.state !== 'inactive') m.stop(); else done(); } catch (e) { done(); }
        });
      },
      get on() { return !!mr; },
      elapsed: function () { return mr ? (performance.now() - t0) / 1000 : 0; }
    };
  }

  // ---------- lesson panel ----------
  function errorText(e) {
    const n = e && e.name;
    if (n === 'NotAllowedError' || n === 'SecurityError') return 'Microphone access was blocked, so nothing was recorded. Allow the mic in your browser settings to record takes.';
    if (n === 'NotFoundError') return 'No microphone found, so nothing was recorded.';
    return 'Could not record here. Nothing was saved.';
  }

  // The "Recordings" section for a lesson. Pass the view's cleanup list: leaving the page stops
  // a running take (and saves it, as with Stop), releases the mic and frees the players.
  function panel(lessonId, cleanup) {
    const h = PP.h;
    const dot = h('span', { class: 'mic-dot', 'aria-hidden': 'true' });
    const label = h('span', { text: 'Record a take' });
    const recBtn = h('button', { class: 'btn mic-btn rec-btn', type: 'button', 'aria-pressed': 'false' }, dot, label);
    const clock = h('span', { class: 'rec-time mono', 'aria-hidden': 'true', hidden: true });
    const msg = h('p', { class: 'small mic-msg', 'aria-live': 'polite', hidden: true });
    const listEl = h('ol', { class: 'takes' });
    const empty = h('p', { class: 'small muted', text: 'No takes yet. Record one, then listen back.' });
    const sec = h('section', { class: 'panel rec-panel' },
      h('h2', { text: 'Recordings' }),
      h('p', { class: 'small muted', text: PRIVACY }),
      h('div', { class: 'controls' }, recBtn, clock),
      msg, empty, listEl);

    let urls = [], rec = null, tick = 0, busy = false, alive = true;
    function say(text) { msg.hidden = !text; msg.textContent = text || ''; }
    function freeUrls() { urls.forEach(function (u) { URL.revokeObjectURL(u); }); urls = []; }

    function refresh() {
      return list(lessonId).then(function (takes) {
        if (!alive) return;
        freeUrls();
        listEl.innerHTML = '';
        empty.hidden = takes.length > 0;
        takes.slice().reverse().forEach(function (t) { // newest at the top
          const url = URL.createObjectURL(t.blob); urls.push(url);
          const name = takeName(t.n, t.created);
          const audio = h('audio', { controls: true, preload: 'metadata', src: url, 'aria-label': name });
          const del = PP.btn('Delete', function () {
            if (!window.confirm('Delete ' + name + '? This cannot be undone.')) return;
            remove(t.id).then(refresh, function () { say('Could not delete that take.'); });
          }, 'small');
          del.setAttribute('aria-label', 'Delete ' + name);
          listEl.appendChild(h('li', { class: 'take' },
            h('div', { class: 'take-head' }, h('strong', { text: name }), h('span', { class: 'small muted mono', text: formatDuration(t.duration) })),
            h('div', { class: 'take-body' }, audio, del)));
        });
      }, function () {
        if (!alive) return;
        empty.hidden = true;
        say('This browser cannot store takes here (IndexedDB is unavailable, for example in some private windows).');
        recBtn.disabled = true;
      });
    }

    function render() {
      const on = !!(rec && rec.on);
      recBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      recBtn.classList.toggle('listening', on);
      label.textContent = on ? 'Recording… (stop)' : busy ? 'Waiting for permission…' : 'Record a take';
      clock.hidden = !on;
    }
    function startClock() {
      clearInterval(tick);
      tick = setInterval(function () {
        if (!rec || !rec.on) return;
        const s = rec.elapsed();
        clock.textContent = formatDuration(s) + ' / ' + formatDuration(MAX_SECONDS);
        if (s >= MAX_SECONDS) finish();
      }, 250);
      clock.textContent = '0:00 / ' + formatDuration(MAX_SECONDS);
    }
    function finish() {
      clearInterval(tick);
      const r = rec; rec = null; render();
      if (!r) return Promise.resolve();
      return r.stop().then(function (take) {
        if (!take) { if (alive) say('Nothing was recorded.'); return; }
        return add({ lessonId: lessonId, created: Date.now(), duration: take.duration, mime: take.mime, blob: take.blob })
          .then(function () { if (alive) { say(''); refresh(); } }, function () { if (alive) say('Could not save the take (the browser storage may be full).'); });
      });
    }

    recBtn.addEventListener('click', function () {
      if (busy) return;
      if (rec && rec.on) { finish(); return; }
      if (!supported()) { say('This browser cannot record audio here.'); return; }
      say(''); busy = true; render();
      const r = Recorder();
      r.start().then(function () {
        busy = false;
        if (!alive) { r.stop(); return; }
        rec = r; render(); startClock();
      }, function (e) { busy = false; render(); say(errorText(e)); });
    });

    if (!supported()) { recBtn.disabled = true; say('This browser cannot record audio here. You can still play back takes saved earlier.'); }
    if (cleanup) cleanup.push(function () { alive = false; clearInterval(tick); finish(); freeUrls(); });
    render();
    refresh();
    return sec;
  }

  Object.assign(PP.rec, { list: list, add: add, remove: remove, Recorder: Recorder, supported: supported, panel: panel });
})();
