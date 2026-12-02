/* Backup: export all progress as a versioned JSON file and import it back with a safe merge.
   Works with no account and no network. Recordings (audio) are not included: they stay in IndexedDB.
   The merge is PP.sync.mergeRoot (per instrument), so importing never removes anything already on this device:
   lessons done and checklist ticks are unions, minutes and bests take the larger value,
   different notes are kept side by side, and this device's settings win. */
(function () {
  const PP = window.PP = window.PP || {};
  const APP = 'scratch-to-changes';
  const FORMAT = 2; // bump when the shape of the data changes, and add a step to MIGRATE
  const UNDO_KEY = 'scratchToChanges.preImport';

  function isObj(x) { return !!x && typeof x === 'object' && !Array.isArray(x); }
  function objOf(x, test) {
    const out = {};
    if (!isObj(x)) return out;
    Object.keys(x).forEach(function (k) { if (test(x[k])) out[k] = x[k]; });
    return out;
  }
  const num = function (v) { return typeof v === 'number' && isFinite(v) && v >= 0; };

  // Keep only the keys the app knows, with the types it expects, so a damaged or hand-edited
  // file cannot put strange values into the store. Unknown keys are dropped.
  const INSTRUMENTS = ['piano', 'guitar'];
  // Practice log events: shape.js knows the exact shape; without it only entries with an id and a date pass.
  function cleanEvents(v) {
    const sh = PP.shape, list = Array.isArray(v) ? v : [];
    if (sh) return list.filter(sh.validEvent).map(sh.cleanEvent);
    return list.filter(function (e) { return isObj(e) && typeof e.id === 'string' && typeof e.d === 'string'; });
  }
  function cleanNs(d) {
    d = isObj(d) ? d : {};
    return {
      done: objOf(d.done, function (v) { return v === true; }),
      checks: objOf(d.checks, function (v) { return Array.isArray(v); }),
      notes: objOf(d.notes, function (v) { return typeof v === 'string'; }),
      ear: objOf(d.ear, isObj),
      log: objOf(d.log, num),
      tune: isObj(d.tune) && Array.isArray(d.tune.bars) ? d.tune : null,
      drills: objOf(d.drills, isObj),
      reading: objOf(d.reading, isObj),
      theory: objOf(d.theory, isObj),
      events: cleanEvents(d.events)
    };
  }

  // Format 2 keeps each instrument's progress under inst.<name>, with pref shared at the root.
  // Data with no inst is the format 1 shape, where everything was piano data. Never mutates d.
  function clean(d) {
    d = isObj(d) ? d : {};
    const src = isObj(d.inst) ? d.inst : { piano: d };
    const inst = {};
    INSTRUMENTS.forEach(function (i) { inst[i] = cleanNs(src[i]); });
    return { v: 2, pref: isObj(d.pref) ? d.pref : {}, inst: inst };
  }

  // MIGRATE[n] turns format n data into format n + 1. Format 0 is a bare store object
  // (no wrapper), which is what the app kept in localStorage before backups existed.
  const MIGRATE = {
    0: function (d) { return d; },
    1: function (d) { return isObj(d.inst) ? d : { v: 2, pref: d.pref, inst: { piano: d } }; }
  };

  function make(state, now) {
    return { app: APP, format: FORMAT, exportedAt: (now || new Date()).toISOString(), data: clean(state) };
  }

  // Returns { ok: true, data, format, exportedAt } or { ok: false, error }.
  function read(text) {
    let o;
    try { o = JSON.parse(text); } catch (e) { return { ok: false, error: 'This file is not valid JSON, so it is not a Scratch to Changes backup.' }; }
    if (!isObj(o)) return { ok: false, error: 'This file is not a Scratch to Changes backup.' };
    let format, data;
    if (o.app === APP) {
      format = o.format;
      if (typeof format !== 'number' || format < 0 || Math.floor(format) !== format) return { ok: false, error: 'This backup has no valid format number.' };
      if (format > FORMAT) return { ok: false, error: 'This backup was made by a newer version of the app (format ' + format + '). Reload the app to update it, then try again.' };
      data = o.data;
      if (!isObj(data)) return { ok: false, error: 'This backup has no progress data in it.' };
    } else if (['done', 'log', 'drills', 'checks', 'inst'].some(function (k) { return isObj(o[k]); })) {
      format = 0; data = o; // a raw copy of the store
    } else {
      return { ok: false, error: 'This file is not a Scratch to Changes backup.' };
    }
    for (let f = format; f < FORMAT; f++) data = MIGRATE[f](data);
    return { ok: true, data: clean(data), format: format, exportedAt: typeof o.exportedAt === 'string' ? o.exportedAt : null };
  }

  function summary(d) {
    const parts = INSTRUMENTS.map(function (i) { return summaryNs(clean(d).inst[i]); });
    const out = {};
    Object.keys(parts[0]).forEach(function (k) {
      out[k] = k === 'tune' ? parts.some(function (p) { return p.tune; }) : parts.reduce(function (a, p) { return a + p[k]; }, 0);
    });
    return out;
  }
  function summaryNs(d) {
    const days = Object.keys(d.log).filter(function (k) { return d.log[k] > 0; });
    const drills = Object.keys(d.drills);
    return {
      lessons: Object.keys(d.done).length,
      notes: Object.keys(d.notes).length,
      days: days.length,
      minutes: days.reduce(function (a, k) { return a + d.log[k]; }, 0),
      drills: drills.length,
      drillLogs: drills.reduce(function (a, k) { return a + (d.drills[k].n || 0); }, 0),
      reading: Object.keys(d.reading).filter(function (k) { return k !== 'notes'; }).length,
      ear: Object.keys(d.ear).filter(function (k) { return (d.ear[k].n || 0) > 0; }).length,
      tune: !!d.tune
    };
  }
  function describe(s) {
    const parts = [];
    function add(n, one, many) { if (n) parts.push(n + ' ' + (n === 1 ? one : many)); }
    add(s.lessons, 'lesson done', 'lessons done');
    add(s.days, 'practice day', 'practice days');
    if (s.minutes) parts.push(s.minutes + ' minutes logged');
    add(s.drills, 'drill with stats', 'drills with stats');
    add(s.reading, 'reading trainer', 'reading trainers');
    add(s.ear, 'ear-training mode', 'ear-training modes');
    add(s.notes, 'practice note', 'practice notes');
    if (s.tune) parts.push('a lead sheet');
    return parts.length ? parts.join(', ') : 'no progress yet';
  }

  function mergeInto(local, imported) {
    return clean(PP.sync.mergeRoot(clean(local), clean(imported), { from: 'backup' }));
  }

  function fileName(now) { return 'scratch-to-changes-backup-' + (now || new Date()).toLocaleDateString('en-CA') + '.json'; }

  PP.backup = { FORMAT: FORMAT, APP: APP, make: make, read: read, clean: clean, summary: summary, describe: describe, mergeInto: mergeInto, fileName: fileName };
  if (typeof document === 'undefined' || !PP.store) return; // Node: pure helpers only

  // ---------- browser ----------
  function download() {
    const now = new Date();
    const blob = new Blob([JSON.stringify(make(PP.store.root, now), null, 1)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = fileName(now);
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    try { const p = PP.store.s.pref; p.lastBackup = now.toISOString(); PP.store.save(); } catch (e) {}
  }
  function readFile(file) {
    return new Promise(function (res) {
      if (!file) return res({ ok: false, error: 'No file chosen.' });
      if (file.size > 20 * 1024 * 1024) return res({ ok: false, error: 'That file is too large to be a backup.' });
      const r = new FileReader();
      r.onload = function () { res(read(String(r.result))); };
      r.onerror = function () { res({ ok: false, error: 'Could not read that file.' }); };
      r.readAsText(file);
    });
  }
  // Merge a parsed backup into this device. The state before the import is kept so it can be undone.
  function apply(data) {
    try { localStorage.setItem(UNDO_KEY, JSON.stringify({ at: new Date().toISOString(), data: PP.store.root })); } catch (e) {}
    PP.store.replace(mergeInto(PP.store.root, data));
    PP.store.save(); // tell listeners (sync) that progress changed
  }
  function undoInfo() {
    try { const u = JSON.parse(localStorage.getItem(UNDO_KEY)); return isObj(u) && isObj(u.data) ? u : null; } catch (e) { return null; }
  }
  function undo() {
    const u = undoInfo(); if (!u) return false;
    PP.store.replace(u.data); PP.store.save();
    localStorage.removeItem(UNDO_KEY);
    return true;
  }
  Object.assign(PP.backup, { download: download, readFile: readFile, apply: apply, undo: undo, undoInfo: undoInfo });
})();
