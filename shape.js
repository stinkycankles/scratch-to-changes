// shape.js: the saved-data shape. Version 2 keeps per-instrument data under inst.<name>;
// pref (theme, instrument, last used) stays shared at the root.
(function () {
  const PP = window.PP = window.PP || {};
  const INSTRUMENTS = ['piano', 'guitar'];
  const SECTIONS = ['done', 'checks', 'notes', 'ear', 'log', 'drills', 'reading', 'theory'];
  function isObj(v) { return !!v && typeof v === 'object' && !Array.isArray(v); }
  function blank(ns) {
    ns = isObj(ns) ? ns : {};
    SECTIONS.forEach(function (k) { if (!isObj(ns[k])) ns[k] = {}; });
    if (!isObj(ns.tune)) ns.tune = null;
    ns.events = Array.isArray(ns.events) ? ns.events : [];
    return ns;
  }

  // ---- practice events: one entry per thing done ----
  // {id, d: 'YYYY-MM-DD', i: instrument, t: 'lesson' | 'drill' | 'time', ref: lesson or drill id, min, bpm, at: ms}
  // The per-day minutes in `log` are always the sum of the events for that day.
  const EV_TYPES = ['lesson', 'drill', 'time'];
  function validEvent(e) {
    return isObj(e) && typeof e.id === 'string' && e.id && typeof e.d === 'string' && /^\d{4}-\d\d-\d\d$/.test(e.d) && EV_TYPES.indexOf(e.t) >= 0;
  }
  function cleanEvent(e) {
    return { id: e.id, d: e.d, i: e.i === 'guitar' ? 'guitar' : 'piano', t: e.t, ref: typeof e.ref === 'string' ? e.ref : '',
      min: typeof e.min === 'number' && isFinite(e.min) && e.min > 0 ? Math.round(e.min) : 0,
      bpm: typeof e.bpm === 'number' && isFinite(e.bpm) && e.bpm > 0 ? Math.round(e.bpm) : 0, at: typeof e.at === 'number' && isFinite(e.at) ? e.at : 0 };
  }
  function drillBase(id, e) { return 'h:' + id + ':' + e.d + ':' + (Math.round(+e.min) || 0) + ':' + (Math.round(+e.bpm) || 0); }
  // Brings old saves into the event shape without losing anything, and keeps `log` equal to the event minutes.
  // Safe to run again and again: derived events have fixed ids, so nothing is added twice.
  function reconcile(ns, inst) {
    const seen = {}, ev = [];
    ns.events.forEach(function (e) { if (validEvent(e) && !seen[e.id]) { seen[e.id] = 1; ev.push(cleanEvent(e)); } });
    const have = {};
    ev.forEach(function (e) { if (e.id.indexOf('h:') === 0) { const b = e.id.replace(/:\d+$/, ''); have[b] = (have[b] || 0) + 1; } });
    // old per-drill history (newest 20 rounds) becomes drill events
    Object.keys(ns.drills).forEach(function (id) {
      const st = ns.drills[id], want = {};
      if (!isObj(st) || !Array.isArray(st.hist)) return;
      st.hist.forEach(function (r) {
        if (!isObj(r) || typeof r.d !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(r.d)) return;
        const b = drillBase(id, r); want[b] = want[b] || { n: 0, r: r }; want[b].n++;
      });
      Object.keys(want).forEach(function (b) {
        for (let k = (have[b] || 0) + 1; k <= want[b].n; k++) {
          const r = want[b].r;
          ev.push({ id: b + ':' + k, d: r.d, i: inst || 'piano', t: 'drill', ref: id, min: Math.max(0, Math.round(+r.min) || 0), bpm: Math.max(0, Math.round(+r.bpm) || 0), at: 0 });
        }
        have[b] = want[b].n;
      });
    });
    // minutes in the old per-day log that no event explains become one "time" entry for that day
    const sum = {};
    ev.forEach(function (e) { sum[e.d] = (sum[e.d] || 0) + e.min; });
    Object.keys(ns.log).forEach(function (d) {
      const v = +ns.log[d];
      if (!(v > 0) || !/^\d{4}-\d\d-\d\d$/.test(d)) return;
      const extra = Math.round(v) - (sum[d] || 0);
      if (extra > 0) {
        let id = 'legacy:' + d, n = 1;
        while (ev.some(function (e) { return e.id === id; })) id = 'legacy:' + d + ':' + (++n);
        ev.push({ id: id, d: d, i: inst || 'piano', t: 'time', ref: '', min: extra, bpm: 0, at: 0 });
        sum[d] = (sum[d] || 0) + extra;
      }
    });
    Object.keys(sum).forEach(function (d) { if (sum[d] > 0) ns.log[d] = sum[d]; });
    ev.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : (a.at - b.at) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0); });
    ns.events = ev;
    return ns;
  }
  // Version 1 saves had everything at the top level, and all of it was piano data.
  // Returns a version 2 root with both instruments filled with defaults. Safe to call twice.
  function toRoot(d) {
    d = isObj(d) ? d : {};
    if (!isObj(d.inst)) {
      const piano = {};
      SECTIONS.concat('tune').forEach(function (k) { if (k in d) piano[k] = d[k]; });
      d = { v: 2, pref: d.pref, inst: { piano: piano } };
    }
    if (!isObj(d.pref)) d.pref = {};
    if ('mic' in d.pref && !isObj(d.pref.mic)) d.pref.mic = {};
    if ('score' in d.pref && !isObj(d.pref.score)) d.pref.score = {};
    if ('levels' in d.pref && !isObj(d.pref.levels)) d.pref.levels = {};
    INSTRUMENTS.forEach(function (i) { d.inst[i] = blank(d.inst[i]); reconcile(d.inst[i], i); });
    d.v = 2;
    return d;
  }
  PP.shape = { INSTRUMENTS: INSTRUMENTS, SECTIONS: SECTIONS, toRoot: toRoot, isObj: isObj, blank: blank, reconcile: reconcile, validEvent: validEvent, cleanEvent: cleanEvent, drillBase: drillBase };
})();
