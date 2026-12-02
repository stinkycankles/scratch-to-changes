/* Practice recordings ("takes") per lesson or drill.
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
  // "Lesson 1.2: Hands together!" -> "lesson-1-2-hands-together"
  function slug(s) {
    return String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48).replace(/-+$/, '') || 'take';
  }
  function extFor(mime) {
    mime = String(mime || '');
    if (/mp4|aac|m4a/.test(mime)) return 'm4a';
    if (/ogg/.test(mime)) return 'ogg';
    return 'webm';
  }
  // "scratch-to-changes_lesson-1-2_2026-11-30_1405_take-3.webm"
  function fileName(take, sourceTitle) {
    const d = new Date(take.created);
    const stamp = d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + '_' + pad(d.getHours()) + pad(d.getMinutes());
    const label = take.title ? slug(take.title) : 'take-' + (take.n || 1);
    return 'scratch-to-changes_' + slug(sourceTitle) + '_' + stamp + '_' + label + '.' + extFor(take.mime);
  }
  // 1536 -> "1.5 KB"
  function formatBytes(n) {
    n = Math.max(0, Number(n) || 0);
    if (n < 1024) return Math.round(n) + ' B';
    const units = ['KB', 'MB', 'GB'];
    let i = -1;
    do { n /= 1024; i++; } while (n >= 1024 && i < units.length - 1);
    return (n < 10 ? n.toFixed(1) : String(Math.round(n))) + ' ' + units[i];
  }
  function totalBytes(takes) {
    return (takes || []).reduce(function (s, t) { return s + ((t.blob && t.blob.size) || 0); }, 0);
  }
  // Takes from before step 6 have no title, note, bpm or band flag: read them with defaults (no DB upgrade).
  function withDefaults(t) {
    return Object.assign({}, t, { title: t.title || '', note: t.note || '', bpm: t.bpm || 0, band: !!t.band, instrument: t.instrument || 'piano' });
  }
  // Number takes within each source (lesson or drill), oldest first.
  function numberBySource(takes) {
    const by = {};
    takes.forEach(function (t) { (by[t.lessonId] = by[t.lessonId] || []).push(t); });
    let out = [];
    Object.keys(by).forEach(function (k) { out = out.concat(numberTakes(by[k])); });
    return out;
  }

  const MAX_SECONDS = 600; // a take stops itself after 10 minutes
  const BIG_BYTES = 20 * 1024 * 1024; // "Download all" goes one file at a time; warn above this
  const PRIVACY = 'Takes are saved only in this browser on this device. They are never uploaded or synced. Clearing this site\'s data deletes them.';

  // Minimal "stored" (uncompressed) zip: audio is already compressed. files = [{name, bytes: Uint8Array}].
  let crcTable = null;
  function crc32(b) {
    if (!crcTable) { crcTable = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; crcTable[n] = c >>> 0; } }
    let c = 0xFFFFFFFF;
    for (let i = 0; i < b.length; i++) c = crcTable[(c ^ b[i]) & 255] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }
  function makeZip(files) {
    const enc = new TextEncoder(), parts = [], central = [];
    let off = 0;
    files.forEach(function (f) {
      const name = enc.encode(f.name), crc = crc32(f.bytes), n = f.bytes.length;
      const lh = new DataView(new ArrayBuffer(30));
      lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true);
      lh.setUint32(14, crc, true); lh.setUint32(18, n, true); lh.setUint32(22, n, true); lh.setUint16(26, name.length, true);
      const ch = new DataView(new ArrayBuffer(46));
      ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true);
      ch.setUint32(16, crc, true); ch.setUint32(20, n, true); ch.setUint32(24, n, true); ch.setUint16(28, name.length, true); ch.setUint32(42, off, true);
      parts.push(new Uint8Array(lh.buffer), name, f.bytes);
      central.push(new Uint8Array(ch.buffer), name);
      off += 30 + name.length + n;
    });
    const cdSize = central.reduce(function (a, x) { return a + x.length; }, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
    end.setUint32(12, cdSize, true); end.setUint32(16, off, true);
    return new Blob(parts.concat(central, [new Uint8Array(end.buffer)]), { type: 'application/zip' });
  }

  PP.rec = {
    makeZip: makeZip, crc32: crc32, pickMime: pickMime, formatDuration: formatDuration, takeName: takeName, numberTakes: numberTakes,
    slug: slug, extFor: extFor, fileName: fileName, formatBytes: formatBytes, totalBytes: totalBytes,
    withDefaults: withDefaults, numberBySource: numberBySource,
    MAX_SECONDS: MAX_SECONDS, BIG_BYTES: BIG_BYTES, PRIVACY: PRIVACY
  };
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
  const list = function (lessonId) {
    return run('readonly', function (s) { return s.index('lessonId').getAll(lessonId); })
      .then(function (ts) { return numberTakes(mine(ts.map(withDefaults))); });
  };
  // Takes belong to the instrument they were recorded on; takes from before Phase 0 are piano.
  function mine(ts) { const i = PP.shell ? PP.shell.instrument() : 'piano'; return ts.filter(function (t) { return t.instrument === i; }); }
  const all = function () {
    return run('readonly', function (s) { return s.getAll(); })
      .then(function (ts) { return numberBySource(mine(ts.map(withDefaults))); });
  };
  const add = function (take) { return run('readwrite', function (s) { return s.add(take); }); };
  const remove = function (id) { return run('readwrite', function (s) { return s.delete(id); }); };
  // Change only the title and note of a take, in one transaction.
  const update = function (id, patch) {
    return run('readwrite', function (s) {
      const g = s.get(id);
      g.onsuccess = function () {
        const t = g.result; if (!t) return;
        if ('title' in patch) t.title = String(patch.title || '').slice(0, 80);
        if ('note' in patch) t.note = String(patch.note || '').slice(0, 500);
        s.put(t);
      };
      return null;
    });
  };
  // {takes: bytes in takes, used/quota: the whole site, when the browser reports it}
  function usage() {
    return all().then(function (ts) {
      const out = { takes: totalBytes(ts), count: ts.length };
      if (navigator.storage && navigator.storage.estimate) {
        return navigator.storage.estimate().then(function (e) { out.used = e.usage; out.quota = e.quota; return out; }, function () { return out; });
      }
      return out;
    });
  }

  // ---------- recording (MediaRecorder on its own mic stream) ----------
  function supported() { return !!(window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia); }
  // opts.band: also record what the app plays (band, metronome, examples), mixed with the mic.
  function Recorder(opts) {
    opts = opts || {};
    let stream = null, mixed = null, mr = null, chunks = [], t0 = 0;
    function release() {
      if (mixed) mixed.release();
      if (stream) stream.getTracks().forEach(function (tr) { tr.stop(); });
      stream = mixed = mr = null;
    }
    return {
      // Only call from a click: the browser shows its permission prompt.
      start: function () {
        const dev = PP.mic && PP.mic.memory ? PP.mic.memory().device : '';
        const audio = { echoCancellation: false, noiseSuppression: false, autoGainControl: false };
        if (dev) audio.deviceId = { ideal: dev }; // the input chosen in the mic panel
        return navigator.mediaDevices.getUserMedia({ audio: audio })
          .then(function (s) {
            stream = s;
            mixed = opts.band && PP.audio && PP.audio.mix ? PP.audio.mix(s) : null;
            const mime = pickMime(MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported.bind(MediaRecorder));
            mr = new MediaRecorder(mixed ? mixed.stream : s, mime ? { mimeType: mime } : undefined);
            chunks = [];
            mr.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
            mr.start(1000);
            t0 = performance.now();
          })
          .catch(function (e) { release(); throw e; });
      },
      get band() { return !!mixed; },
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

  // ---------- shared UI ----------
  function errorText(e) {
    const n = e && e.name;
    if (n === 'NotAllowedError' || n === 'SecurityError') return 'Microphone access was blocked, so nothing was recorded. Allow the mic in your browser settings to record takes.';
    if (n === 'NotFoundError') return 'No microphone found, so nothing was recorded.';
    return 'Could not record here. Nothing was saved.';
  }

  // Where a take came from: {title, href}. Lesson ids look like "1.2"; drill takes are "drill-<id>".
  function sourceOf(lessonId) {
    const id = String(lessonId || '');
    if (id.indexOf('drill-') === 0) {
      const did = id.slice(6);
      const d = (PP.DRILLS || []).filter(function (x) { return x.id === did; })[0];
      return { title: d ? 'Drill: ' + d.title : 'Drill ' + did, href: '#drill-' + did };
    }
    const l = PP.allLessons ? PP.allLessons().filter(function (x) { return x.id === id; })[0] : null;
    return { title: l ? 'Lesson ' + l.id + ': ' + l.title : 'Lesson ' + id, href: '#lesson-' + id.replace(/\./g, '-') };
  }

  function download(url, name) {
    const a = PP.h('a', { href: url, download: name, hidden: true });
    document.body.appendChild(a); a.click(); a.remove();
  }

  // One take in a list. ctx: {urls (array to free later), refresh(), say(text), reference() -> {seq,bpm}|null, source}
  // The app's own confirm dialog (motion.js); the browser one if that is missing.
  function askConfirm(text, ok) { return PP.confirm ? PP.confirm(text, ok) : Promise.resolve(window.confirm(text)); }
  function takeItem(t, ctx) {
    const h = PP.h;
    const url = URL.createObjectURL(t.blob); ctx.urls.push(url);
    const name = t.title || takeName(t.n, t.created);
    const audio = h('audio', { controls: true, preload: 'metadata', src: url, 'aria-label': name });
    const meta = [formatDuration(t.duration)];
    if (t.title) meta.push(takeName(t.n, t.created).replace(/^Take \d+ · /, ''));
    if (t.bpm) meta.push(t.bpm + ' bpm');
    if (t.band) meta.push('with band');
    meta.push(formatBytes(t.blob && t.blob.size));

    const titleIn = h('input', { type: 'text', value: t.title, maxlength: '80', placeholder: takeName(t.n, t.created), 'aria-label': 'Name' });
    const noteIn = h('textarea', { rows: '2', maxlength: '500', placeholder: 'What to fix next time, how it felt…', 'aria-label': 'Note' });
    noteIn.value = t.note;
    const form = h('form', { class: 'take-edit', hidden: true },
      h('label', { class: 'small' }, 'Name', titleIn),
      h('label', { class: 'small' }, 'Note', noteIn),
      h('div', { class: 'controls' }, h('button', { class: 'btn small primary', type: 'submit', text: 'Save' }),
        PP.btn('Cancel', function () { form.hidden = true; }, 'small')));
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      update(t.id, { title: titleIn.value.trim(), note: noteIn.value.trim() }).then(ctx.refresh, function () { ctx.say('Could not save that change.'); });
    });

    const buttons = [PP.btn('Rename / note', function () { form.hidden = !form.hidden; if (!form.hidden) titleIn.focus(); }, 'small')];
    const ref = ctx.reference && ctx.reference();
    if (ref && ref.seq && PP.audio) {
      const cmp = PP.btn('Compare', function () {
        // The reference plays first, then the take from the start.
        audio.pause(); PP.audio.stopAll();
        ctx.say('Playing the reference, then your take…');
        PP.audio.playSeq(ref.seq, ref.bpm || 90, null, { onEnd: function () {
          try { audio.currentTime = 0; } catch (e) {}
          const p = audio.play(); if (p && p.catch) p.catch(function () {});
          ctx.say('');
        } });
      }, 'small');
      cmp.setAttribute('aria-label', 'Compare ' + name + ' with the reference');
      buttons.push(cmp);
    }
    const dl = PP.btn('Download', function () { download(url, fileName(t, ctx.source ? ctx.source.title : sourceOf(t.lessonId).title)); }, 'small');
    dl.setAttribute('aria-label', 'Download ' + name);
    const del = PP.btn('Delete', function () {
      askConfirm('Delete ' + name + '? This cannot be undone.', 'Delete').then(function (ok) {
        if (!ok) return;
        const li = del.closest('li.take');
        remove(t.id).then(function () { return PP.motion && li ? PP.motion.rowOut(li) : null; }).then(ctx.refresh, function () { ctx.say('Could not delete that take.'); });
      });
    }, 'small');
    del.setAttribute('aria-label', 'Delete ' + name);
    buttons.push(dl, del);

    return h('li', { class: 'take', 'data-key': t.id },
      h('div', { class: 'take-head' }, h('strong', { text: name }), h('span', { class: 'small muted mono', text: meta.join(' · ') })),
      t.note ? h('p', { class: 'small take-note', text: t.note }) : null,
      audio,
      h('div', { class: 'controls take-actions' }, buttons),
      form);
  }

  // The "Recordings" section for a lesson or drill. Pass the view's cleanup list: leaving the page stops
  // a running take (and saves it, as with Stop), releases the mic and frees the players.
  // opts.bpm() -> the tempo in use; opts.reference() -> {seq, bpm} to compare against, or null.
  function panel(lessonId, cleanup, opts) {
    opts = opts || {};
    const h = PP.h;
    const dot = h('span', { class: 'mic-dot', 'aria-hidden': 'true' });
    const label = h('span', { text: 'Record a take' });
    const recBtn = h('button', { class: 'btn mic-btn rec-btn', type: 'button', 'aria-pressed': 'false' }, dot, label);
    const clock = h('span', { class: 'rec-time mono', 'aria-hidden': 'true', hidden: true });
    const bandBox = h('input', { type: 'checkbox' });
    const canMix = !!(window.AudioContext || window.webkitAudioContext) && !!(window.MediaStreamAudioDestinationNode || (window.AudioContext && AudioContext.prototype.createMediaStreamDestination));
    const bandRow = h('label', { class: 'small rec-band' }, bandBox, ' Include the band and metronome in the take');
    const bandNote = h('p', { class: 'small muted', text: 'Use headphones for this, or the mic also picks up the speakers.' });
    if (!canMix) { bandBox.disabled = true; bandNote.textContent = 'This browser cannot mix the band into a take; the mic still records.'; }
    const msg = h('p', { class: 'small mic-msg', 'aria-live': 'polite', hidden: true });
    const listEl = h('ol', { class: 'takes' });
    const empty = h('p', { class: 'small muted', text: 'No takes yet. Record one, then listen back.' });
    const sec = h('section', { class: 'panel rec-panel' },
      h('h2', { text: 'Recordings' }),
      h('p', { class: 'small muted' }, PRIVACY + ' ', h('a', { href: '#recordings', text: 'All recordings' })),
      h('div', { class: 'controls' }, recBtn, clock),
      bandRow, bandNote,
      msg, empty, listEl);

    let urls = [], rec = null, tick = 0, busy = false, alive = true;
    function say(text) { msg.hidden = !text; msg.textContent = text || ''; }
    function freeUrls() { urls.forEach(function (u) { URL.revokeObjectURL(u); }); urls = []; }
    const ctx = { urls: urls, say: say, reference: opts.reference || null, source: sourceOf(lessonId), refresh: function () { return refresh(); } };

    function refresh() {
      return list(lessonId).then(function (takes) {
        if (!alive) return;
        freeUrls(); ctx.urls = urls;
        listEl.innerHTML = '';
        empty.hidden = takes.length > 0;
        takes.slice().reverse().forEach(function (t) { listEl.appendChild(takeItem(t, ctx)); }); // newest at the top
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
      bandBox.disabled = on || busy || !canMix;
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
      const band = r.band;
      return r.stop().then(function (take) {
        if (!take) { if (alive) say('Nothing was recorded.'); return; }
        const bpm = opts.bpm ? Math.round(Number(opts.bpm()) || 0) : 0;
        return add({ lessonId: lessonId, created: Date.now(), duration: take.duration, mime: take.mime, blob: take.blob, bpm: bpm, band: band, title: '', note: '', instrument: PP.shell ? PP.shell.instrument() : 'piano' })
          .then(function () { if (alive) { say(''); refresh(); } }, function (e) { if (alive) say(e && e.name === 'QuotaExceededError' ? 'This device is out of space for takes. Delete some old takes on the Recordings page, then record again.' : 'Could not save the take (the browser storage may be full or blocked).'); });
      });
    }

    recBtn.addEventListener('click', function () {
      if (busy) return;
      if (rec && rec.on) { finish(); return; }
      if (!supported()) { say('This browser cannot record audio here.'); return; }
      say(''); busy = true; render();
      const r = Recorder({ band: bandBox.checked });
      r.start().then(function () {
        busy = false;
        if (!alive) { r.stop(); return; }
        rec = r; render(); startClock();
        if (bandBox.checked && !r.band) say('Could not mix in the band here, so this take is the mic only.');
      }, function (e) { busy = false; render(); say(errorText(e)); });
    });

    if (!supported()) { recBtn.disabled = true; say('This browser cannot record audio here. You can still play back takes saved earlier.'); }
    if (cleanup) cleanup.push(function () { alive = false; clearInterval(tick); finish(); freeUrls(); });
    render();
    refresh();
    return sec;
  }

  // ---------- #recordings: every take, grouped by lesson or drill ----------
  function page(el, cleanup) {
    const h = PP.h;
    let urls = [], alive = true, dlTimer = 0;
    const msg = h('p', { class: 'small mic-msg', 'aria-live': 'polite', hidden: true });
    const usageEl = h('p', { class: 'small muted mono rec-usage', text: 'Checking storage…' });
    const body = h('div', { class: 'rec-groups' });
    function say(text) { msg.hidden = !text; msg.textContent = text || ''; }
    function freeUrls() { urls.forEach(function (u) { URL.revokeObjectURL(u); }); urls = []; }

    let current = [];
    const dlAll = PP.btn('Download all', function () {
      if (!current.length) return;
      const big = totalBytes(current) > BIG_BYTES;
      if (big) {
        askConfirm('That is ' + formatBytes(totalBytes(current)) + ' in ' + current.length + ' files. They download one at a time. Go ahead?', 'Download').then(function (ok) { if (ok) startAll(); });
        return;
      }
      startAll();
    });
    function startAll() {
      let i = 0;
      const next = function () {
        if (!alive || i >= current.length) { say(alive ? 'Started ' + current.length + ' downloads. Your browser may ask to allow several files.' : ''); return; }
        const t = current[i++];
        const u = URL.createObjectURL(t.blob); urls.push(u);
        download(u, fileName(t, sourceOf(t.lessonId).title));
        say('Downloading ' + i + ' of ' + current.length + '…');
        dlTimer = setTimeout(next, 800);
      };
      next();
    }

    const dlZip = PP.btn('Download as one zip', function () {
      if (!current.length) return;
      say('Building zip…'); dlZip.disabled = true;
      const used = {};
      Promise.all(current.map(function (t) {
        return new Response(t.blob).arrayBuffer().then(function (buf) {
          let name = fileName(t, sourceOf(t.lessonId).title);
          if (used[name]) { const d = name.lastIndexOf('.'); name = (d > 0 ? name.slice(0, d) : name) + '-' + (++used[name]) + (d > 0 ? name.slice(d) : ''); } else used[name] = 1;
          return { name: name, bytes: new Uint8Array(buf) };
        });
      })).then(function (files) {
        const u = URL.createObjectURL(makeZip(files)); urls.push(u);
        download(u, 'scratch-to-changes-recordings.zip');
        if (alive) say('Saved ' + files.length + ' takes in one zip.');
      }, function () { if (alive) say('Could not build the zip. Try Download all instead.'); })
        .then(function () { dlZip.disabled = !current.length; });
    });

    el.appendChild(h('header', { class: 'page-head' },
      h('h1', { text: 'Recordings' }),
      h('p', { class: 'lede', text: 'Every take you have recorded, grouped by lesson and drill.' })));
    el.appendChild(h('section', { class: 'panel' },
      h('p', { class: 'small muted', text: PRIVACY }),
      usageEl,
      h('div', { class: 'controls' }, dlAll, dlZip),
      msg));
    el.appendChild(body);

    function refresh() {
      return all().then(function (takes) {
        if (!alive) return;
        freeUrls(); body.innerHTML = '';
        current = takes;
        dlAll.disabled = !takes.length; dlZip.disabled = !takes.length;
        usage().then(function (u) {
          if (!alive) return;
          let s = u.count + (u.count === 1 ? ' take, ' : ' takes, ') + formatBytes(u.takes);
          if (u.quota) s += ' · this site uses ' + formatBytes(u.used) + ' of ' + formatBytes(u.quota) + ' available';
          usageEl.textContent = s;
        });
        if (!takes.length) {
          body.appendChild(h('section', { class: 'panel' }, h('p', { class: 'muted', text: 'No takes yet. Every lesson and drill has a Recordings section at the bottom.' })));
          return;
        }
        const groups = {};
        takes.forEach(function (t) { (groups[t.lessonId] = groups[t.lessonId] || []).push(t); });
        Object.keys(groups)
          .sort(function (a, b) { return Math.max.apply(null, groups[b].map(function (t) { return t.created; })) - Math.max.apply(null, groups[a].map(function (t) { return t.created; })); })
          .forEach(function (k) {
            const src = sourceOf(k);
            const ctx = { urls: urls, say: say, reference: null, source: src, refresh: refresh };
            const ol = h('ol', { class: 'takes' });
            groups[k].slice().sort(function (a, b) { return b.created - a.created; }).forEach(function (t) { ol.appendChild(takeItem(t, ctx)); });
            body.appendChild(h('section', { class: 'panel rec-panel' },
              h('h2', {}, h('a', { href: src.href, text: src.title })),
              h('p', { class: 'small muted', text: groups[k].length + (groups[k].length === 1 ? ' take, ' : ' takes, ') + formatBytes(totalBytes(groups[k])) + '. Open the ' + (k.indexOf('drill-') === 0 ? 'drill' : 'lesson') + ' to compare with its example.' }),
              ol));
          });
      }, function () {
        if (!alive) return;
        usageEl.textContent = '';
        say('This browser cannot store takes here (IndexedDB is unavailable, for example in some private windows).');
        dlAll.disabled = true;
      });
    }
    if (cleanup) cleanup.push(function () { alive = false; clearTimeout(dlTimer); freeUrls(); });
    refresh();
  }

  Object.assign(PP.rec, { list: list, all: all, add: add, update: update, remove: remove, usage: usage, Recorder: Recorder, supported: supported, panel: panel, page: page, sourceOf: sourceOf });
})();
