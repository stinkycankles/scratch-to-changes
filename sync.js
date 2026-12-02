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
  function saveCfg() { try { localStorage.setItem(CFG_KEY, JSON.stringify(cfg)); } catch (e) {} }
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
  function httpErr(r) { const e = new Error('Server said ' + r.status); e.http = r.status; return e; }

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
      set(navigator.onLine === false || !e.http ? 'offline' : 'error', e.http ? e.message : 'Could not reach the sync server. Progress is kept here and will sync later.');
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
      if (!/^https?:\/\//.test(url)) throw new Error('Enter the server address, starting with https://');
      cfg = { url: url, code: newCode(), rev: 0, syncedAt: null, dirty: true }; saveCfg();
      await syncNow();
      return cfg.code;
    },
    // Join an existing code: merge what is on the server with what is here, then upload the result.
    join: async function (url, code) {
      url = cleanUrl(url); code = cleanCode(code);
      if (!/^https?:\/\//.test(url)) throw new Error('Enter the server address, starting with https://');
      if (!CODE_RE.test(code)) throw new Error('A sync code is 26 letters and digits (2 to 7).');
      const prev = cfg;
      cfg = { url: url, code: code, rev: 0, syncedAt: null, dirty: false };
      let r;
      try { r = await req('GET'); } catch (e) { cfg = prev; throw new Error('Could not reach the sync server.'); }
      if (r.status === 404) { cfg = prev; throw new Error('No progress found for that code on this server.'); }
      if (r.status !== 200) { cfg = prev; throw httpErr(r); }
      const j = await r.json();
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
