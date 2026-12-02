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
    INSTRUMENTS.forEach(function (i) { d.inst[i] = blank(d.inst[i]); });
    d.v = 2;
    return d;
  }
  PP.shape = { INSTRUMENTS: INSTRUMENTS, SECTIONS: SECTIONS, toRoot: toRoot, isObj: isObj, blank: blank };
})();
