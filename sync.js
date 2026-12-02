/* Optional progress sync across devices. Off unless the user turns it on.
   Talks to the tiny backend in sync-server/ (a Cloudflare Worker, or the local Node dev server).
   Only the progress object from PP.store goes over the wire. Audio never does. */
(function () {
  const PP = window.PP = window.PP || {};
  const CFG_KEY = 'scratchToChanges.sync';
  const ALPHA = 'abcdefghijklmnopqrstuvwxyz234567';
  const CODE_RE = /^[a-z2-7]{26}$/;
  const SEP = '\n\n[From another device]\n';

  // ---------- pure merge (tested in Node) ----------
  function isObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }
  function mergeNotes(a, b, sep) {
    a = a || ''; b = b || '';
    if (a === b || !b) return a;
    if (!a) return b;
    if (a.indexOf(b) !== -1) return a;
    if (b.indexOf(a) !== -1) return b;
    return a + (sep || SEP) + b;
  }
  // opts.from labels notes that came from the other side ('another device' by default, 'backup' for imports).
  function merge(local, remote, opts) {
    const sep = opts && opts.from ? '\n\n[From ' + opts.from + ']\n' : SEP;
    local = isObj(local) ? local : {}; remote = isObj(remote) ? remote : {};
    const out = Object.assign({}, remote, local); // unknown keys: local wins
    const L = function (k) { return isObj(local[k]) ? local[k] : {}; };
    const R = function (k) { return isObj(remote[k]) ? remote[k] : {}; };

    out.done = Object.assign({}, R('done'), L('done'));

    out.checks = {};
    const lc = L('checks'), rc = R('checks');
    Object.keys(Object.assign({}, rc, lc)).forEach(function (id) {
      const a = Array.isArray(lc[id]) ? lc[id] : [], b = Array.isArray(rc[id]) ? rc[id] : [];
      const n = Math.max(a.length, b.length), arr = [];
      for (let i = 0; i < n; i++) arr.push(!!(a[i] || b[i]));
      out.checks[id] = arr;
    });

    out.notes = {};
    const ln = L('notes'), rn = R('notes');
    Object.keys(Object.assign({}, rn, ln)).forEach(function (id) {
      const v = mergeNotes(ln[id], rn[id], sep);
      if (v) out.notes[id] = v;
    });

    out.ear = {};
    const le = L('ear'), re = R('ear');
    Object.keys(Object.assign({}, re, le)).forEach(function (mode) {
      const a = isObj(le[mode]) ? le[mode] : null, b = isObj(re[mode]) ? re[mode] : null;
      if (!a || !b) { out.ear[mode] = Object.assign({}, a || b); return; }
      const pick = (b.n || 0) > (a.n || 0) ? b : a;
      const m = Object.assign({}, pick);
      if ('best' in a || 'best' in b) m.best = Math.max(a.best || 0, b.best || 0);
      if ('level' in a || 'level' in b) m.level = Math.max(a.level || 0, b.level || 0);
      out.ear[mode] = m;
    });

    out.log = {};
    const ll = L('log'), rl = R('log');
    Object.keys(Object.assign({}, rl, ll)).forEach(function (d) { out.log[d] = Math.max(ll[d] || 0, rl[d] || 0); });

    // Practice log events: union by id (an id is one thing done, so the same id on both sides is one entry).
    const evSeen = {}, evAll = [];
    (Array.isArray(local.events) ? local.events : []).concat(Array.isArray(remote.events) ? remote.events : []).forEach(function (e) {
      if (isObj(e) && typeof e.id === 'string' && !evSeen[e.id]) { evSeen[e.id] = 1; evAll.push(e); }
    });
    out.events = evAll;

    out.tune = local.tune || remote.tune || null;
    out.pref = Object.assign({}, R('pref'), L('pref'));
    // Per-item practice stats (drills, reading): counts and bests take the max, the latest date wins,
    // history is the union of both sides (deduped, newest 20 kept).
    function mergeStats(k) {
      const res = {}, a0 = L(k), b0 = R(k);
      Object.keys(Object.assign({}, b0, a0)).forEach(function (id) {
        const a = isObj(a0[id]) ? a0[id] : null, b = isObj(b0[id]) ? b0[id] : null;
        if (!a || !b) { res[id] = Object.assign({}, a || b); return; }
        const m = Object.assign({}, b, a);
        m.n = Math.max(a.n || 0, b.n || 0);
        if ('best' in a || 'best' in b) m.best = Math.max(a.best || 0, b.best || 0);
        m.last = (a.last || '') > (b.last || '') ? a.last : (b.last || a.last);
        if (Array.isArray(a.hist) || Array.isArray(b.hist)) {
          const seen = {}, hist = [];
          (a.hist || []).concat(b.hist || []).forEach(function (e) {
            const key = JSON.stringify(e); if (!seen[key]) { seen[key] = 1; hist.push(e); }
          });
          hist.sort(function (x, y) { return (x.d || '') < (y.d || '') ? -1 : (x.d || '') > (y.d || '') ? 1 : 0; });
          m.hist = hist.slice(-20);
        }
        res[id] = m;
      });
      return res;
    }
    out.drills = mergeStats('drills');
    out.reading = mergeStats('reading');
    out.theory = mergeStats('theory');
    return out;
  }

  function newCode() {
    const b = new Uint8Array(26);
    crypto.getRandomValues(b);
    let s = '';
    for (let i = 0; i < 26; i++) s += ALPHA[b[i] & 31]; // 256 is a multiple of 32, so no bias
    return s;
  }
  function cleanCode(c) { return String(c || '').toLowerCase().replace(/[^a-z2-7]/g, ''); }
  function cleanUrl(u) { return String(u || '').trim().replace(/\/+$/, ''); }

  // Saved data version 2 keeps each instrument under inst.<name>. A side without inst is version 1,
  // where everything was piano data. Legacy top-level sections next to inst also count as piano.
  const LEGACY = ['done', 'checks', 'notes', 'ear', 'log', 'drills', 'reading', 'theory', 'tune'];
  function asRoot(d) {
    d = isObj(d) ? d : {};
    const inst = isObj(d.inst) ? Object.assign({}, d.inst) : {};
    const legacy = {};
    LEGACY.forEach(function (k) { if (k in d) legacy[k] = d[k]; });
    if (Object.keys(legacy).length) inst.piano = isObj(d.inst) ? merge(inst.piano, legacy) : legacy;
    return { pref: isObj(d.pref) ? d.pref : {}, inst: inst };
  }
  function mergeRoot(local, remote, opts) {
    const a = asRoot(local), b = asRoot(remote);
    const inst = {};
    Object.keys(Object.assign({}, b.inst, a.inst)).forEach(function (i) {
      const m = merge(a.inst[i], b.inst[i], opts);
      delete m.pref;
      inst[i] = m;
    });
    return { v: 2, pref: Object.assign({}, b.pref, a.pref), inst: inst };
  }

  PP.sync = { merge: merge, mergeRoot: mergeRoot, newCode: newCode, cleanCode: cleanCode, CODE_RE: CODE_RE };
  if (typeof document === 'undefined' || !PP.store) return; // Node: pure helpers only

  // ---------- client ----------
  let cfg = loadCfg();
  let status = cfg.code ? 'idle' : 'off', message = '';
  let busy = false, again = false, debounce = null, lastAuto = 0, editTick = 0;
  const watchers = [];

  function loadCfg() {
    try { return Object.assign({ url: '', code: '', rev: 0, syncedAt: null, dirty: false }, JSON.parse(localStorage.getItem(CFG_KEY)) || {}); }
    catch (e) { return { url: '', code: '', rev: 0, syncedAt: null, dirty: false }; }
  }
  let storeOk = true;
  function saveCfg() { try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); storeOk = true; } catch (e) { storeOk = false; } }
  // One plain-language message per failure. A failed fetch (TypeError) never says why, so list the usual causes.
  function netMsg() {
    if (navigator.onLine === false) return 'This device is offline. Progress is kept here and will sync when you are back online.';
    return 'Could not reach the sync server. Check the address is exactly the one your other device uses, starts with https:// and is typed without spaces. If it is right, the server may be down, or a content blocker, VPN or iCloud Private Relay may be blocking it. Progress is kept here and will sync later.';
  }
  // The server answered, so the address works; it just holds nothing under this code. Show what was sent so it can be compared with the other device.
  function noDataMsg(url, code, raw) {
    const host = url.replace(/^https:\/\//i, '');
    const dropped = String(raw || '').replace(/\s/g, '').length - code.length;
    return 'The server (' + host + ') is reachable, but it has no progress under the code ' + code.slice(0, 4) + '…' + code.slice(-4) + '. Open Settings on a device where sync works and compare the server address and the first and last 4 characters of the code. A different server address or a changed character is the usual cause.' + (dropped > 0 ? ' ' + dropped + ' character(s) you typed were ignored (only a to z and 2 to 7 are used).' : '');
  }
  function checkUrl(url) {
    if (!url) throw new Error('The Sync server box is empty. Type your server address (like https://your-worker.workers.dev) into it, then try again. The code alone is not enough.');
    if (/^http:\/\//i.test(url)) throw new Error('Use https:// rather than http://. Browsers on iPhone and iPad block plain http from this page.');
    try { if (new URL(url).host === location.host) throw new Error('self'); } catch (e) { if (e.message === 'self') throw new Error('That is the address of this app itself, not the sync server. Use the address of the sync Worker (it usually starts with https://scratch-to-changes-sync.) that your other device uses.'); }
    if (!/^https:\/\/[^\s\/]+\.[^\s\/]+/i.test(url)) throw new Error('That does not look like a server address. It should start with https:// and look like https://your-worker.workers.dev (no spaces).');
  }
  function codeMsg(raw, code) {
    if (!code) return 'The code box is empty. Paste the 26-character code from your other device.';
    if (code.length !== 26) return 'The code has ' + code.length + ' usable characters but needs 26. Spaces and capitals do not matter; check nothing was cut off or added when you copied it.';
    return 'That is not a valid sync code. Codes use only the letters a to z and the digits 2 to 7.';
  }
  async function bodyJson(r) {
    try { return await r.json(); } catch (e) { throw new Error('The address answered, but not like a sync server (no data came back). Check you used the Worker address and not another website.'); }
  }
  function statusMsg(r, j) {
    if (r.status === 404 && !(j && j.error === 'no data for this code')) return 'That address answered "page not found", so it is not the sync server (it may be the app itself or another site). Use the sync Worker address your other device uses, usually https://scratch-to-changes-sync.<name>.workers.dev.';
    if (r.status === 404 && j && j.error === 'not found') return 'The server answered but this is not the sync address (page not found). Check the address.';
    if (r.status === 400) return 'The server rejected the code as invalid. Check it for typos.';
    if (r.status === 413) return 'Your progress is too big for the server (over 512 KB).';
    if (r.status === 403 || r.status === 401) return 'The server refused the request (' + r.status + '). Check the address and that the Worker allows access.';
    if (r.status >= 500) return 'The sync server had a problem (error ' + r.status + '). Try again in a minute.';
    return 'The server answered with error ' + r.status + '.';
  }
  function enabled() { return !!(cfg.code && cfg.url); }
  function set(st, msg) { status = st; message = msg || ''; watchers.forEach(function (f) { try { f(); } catch (e) {} }); }
  function endpoint() { return cfg.url + '/v1/sync/' + cfg.code; }

  function editing() {
    const a = document.activeElement;
    return !!a && (a.tagName === 'TEXTAREA' || (a.tagName === 'INPUT' && /^(text|search|url|number|)$/.test(a.type || '')) || a.isContentEditable);
  }
  function refreshView() {
    // Re-render only pages that summarise progress, so a background sync never stops audio mid-exercise.
    const v = (location.hash.replace('#', '') || 'home').split('-')[0];
    if ((v === 'home' || v === 'path' || v === 'settings') && !editing() && PP.render) PP.render();
  }

  async function req(method, body) {
    const opt = { method: method, headers: {}, cache: 'no-store' };
    if (body !== undefined) { opt.headers['Content-Type'] = 'application/json'; opt.body = JSON.stringify(body); }
    return fetch(endpoint(), opt);
  }
  function httpErr(r) { const e = new Error(statusMsg(r)); e.http = r.status; return e; }

  async function push() {
    for (let i = 0; i < 4; i++) {
      const tick = editTick;
      const r = await req('PUT', { base: cfg.rev, data: PP.store.root });
      if (r.status === 200) {
        const j = await r.json();
        cfg.rev = j.rev; cfg.syncedAt = new Date().toISOString();
        cfg.dirty = editTick !== tick; // something changed while the request was in flight
        saveCfg();
        return false;
      }
      if (r.status === 409) {
        const j = await r.json();
        cfg.rev = j.rev || 0; saveCfg();
        if (j.data) { PP.store.replace(mergeRoot(PP.store.root, j.data)); }
        continue; // retry with the merged data and the new base
      }
      throw httpErr(r);
    }
    throw new Error('Kept conflicting with another device. Will retry.');
  }
  async function pull() {
    const tick = editTick;
    const r = await req('GET');
    if (r.status === 404) { cfg.rev = 0; cfg.dirty = true; saveCfg(); await push(); return true; }
    if (r.status !== 200) throw httpErr(r);
    const j = await r.json();
    if (j.rev !== cfg.rev && j.data) {
      // No local edits since the last sync: take the server copy as is (so un-marking on another
      // device carries over). If something was edited while this request ran, merge so it isn't lost.
      PP.store.replace(editTick === tick ? j.data : mergeRoot(PP.store.root, j.data));
      cfg.rev = j.rev;
      cfg.syncedAt = new Date().toISOString(); saveCfg();
      return true;
    }
    cfg.syncedAt = new Date().toISOString(); saveCfg();
    return false;
  }

  async function syncNow() {
    if (!enabled()) return;
    if (busy) { again = true; return; }
    if (editing()) { clearTimeout(debounce); debounce = setTimeout(syncNow, 5000); return; }
    busy = true; set('syncing');
    try {
      const changed = cfg.dirty ? await push() : await pull();
      if (cfg.dirty) again = true;
      set('idle');
      if (changed !== false) refreshView();
    } catch (e) {
      const net = !e.http && e instanceof TypeError;
      set(navigator.onLine === false || net ? 'offline' : 'error', (net || navigator.onLine === false) ? netMsg() : e.message);
      if (!storeOk) message += ' Also: this browser would not save the sync settings, so sync may turn off after a reload (private browsing, or storage blocked).';
    } finally {
      busy = false;
      if (again) { again = false; setTimeout(syncNow, 500); }
    }
  }
  function soon() { clearTimeout(debounce); debounce = setTimeout(syncNow, 4000); }
  function auto() {
    if (!enabled() || Date.now() - lastAuto < 30000) return;
    lastAuto = Date.now(); syncNow();
  }

  PP.store.onSave(function () {
    if (!enabled()) return;
    editTick++; cfg.dirty = true; saveCfg(); soon();
  });
  window.addEventListener('focus', auto);
  document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible') auto(); });
  window.addEventListener('online', function () { if (enabled()) syncNow(); });

  // ---------- public API for the UI ----------
  // defineProperties, not Object.assign: assign would copy the getters' values once.
  Object.defineProperties(PP.sync, {
    config: { get: function () { return { url: cfg.url, code: cfg.code, rev: cfg.rev, syncedAt: cfg.syncedAt, dirty: cfg.dirty }; } },
    status: { get: function () { return status; } },
    message: { get: function () { return message; } }
  });
  Object.assign(PP.sync, {
    enabled: enabled,
    watch: function (f) { watchers.push(f); return function () { const i = watchers.indexOf(f); if (i >= 0) watchers.splice(i, 1); }; },
    syncNow: syncNow,
    // Start a new code: this device's progress becomes the first copy on the server.
    create: async function (url) {
      url = cleanUrl(url);
      checkUrl(url);
      cfg = { url: url, code: newCode(), rev: 0, syncedAt: null, dirty: true }; saveCfg();
      if (!storeOk) throw new Error('This browser will not store the sync settings (private browsing or blocked storage), so sync cannot stay on. Turn off private browsing or allow website data, then try again.');
      await syncNow();
      return cfg.code;
    },
    // Join an existing code: merge what is on the server with what is here, then upload the result.
    join: async function (url, code) {
      const rawCode = code; url = cleanUrl(url); code = cleanCode(code);
      checkUrl(url);
      if (!CODE_RE.test(code)) throw new Error(codeMsg(rawCode, code));
      const prev = cfg;
      cfg = { url: url, code: code, rev: 0, syncedAt: null, dirty: false };
      let r;
      try { r = await req('GET'); } catch (e) { cfg = prev; throw new Error(netMsg()); }
      if (r.status === 404) {
        const nf = await r.json().catch(function () { return null; }); cfg = prev;
        throw new Error(nf && nf.error === 'no data for this code' ? noDataMsg(url, code, rawCode) : statusMsg(r, nf));
      }
      if (r.status !== 200) { cfg = prev; throw httpErr(r); }
      let j; try { j = await bodyJson(r); } catch (e) { cfg = prev; throw e; }
      PP.store.replace(mergeRoot(PP.store.root, j.data));
      cfg.rev = j.rev; cfg.dirty = true; saveCfg();
      await syncNow();
      return code;
    },
    // Stop syncing on this device. Local progress stays.
    off: function () { clearTimeout(debounce); cfg = { url: cfg.url, code: '', rev: 0, syncedAt: null, dirty: false }; saveCfg(); set('off'); },
    // Delete the server copy, then turn sync off here. Local progress stays.
    deleteRemote: async function () {
      const r = await req('DELETE');
      if (r.status !== 204 && r.status !== 404) throw httpErr(r);
      PP.sync.off();
    }
  });

  if (enabled()) setTimeout(syncNow, 300);
})();
