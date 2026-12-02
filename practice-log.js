// practice-log.js: PP.plog, the practice log. One event per thing done (see shape.js for the shape).
// Everything on Today (days, minutes this week, streak) is worked out from the events, so they always agree.
// Pure helpers take a namespace (the per-instrument save data) so they can be tested in Node.
(function () {
  const PP = window.PP = window.PP || {};

  function dkey(offset) { const d = new Date(); d.setDate(d.getDate() - offset); return d.toLocaleDateString('en-CA'); }
  function ns(inst) {
    const st = PP.store;
    const i = inst || (PP.shell && PP.shell.instrument ? PP.shell.instrument() : st.current());
    return st.inst(i) || st.inst('piano');
  }
  function newId() { return 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function sumDay(n, d) { return n.events.reduce(function (a, e) { return a + (e.d === d ? e.min : 0); }, 0); }
  function setLog(n, d) { const v = sumDay(n, d); if (v > 0) n.log[d] = v; else delete n.log[d]; }
  function save() { PP.store.save(); }

  function add(n, ev, inst) {
    ev = Object.assign({ id: newId(), d: PP.today(), i: inst || 'piano', ref: '', min: 0, bpm: 0, at: Date.now() }, ev);
    n.events.push(ev);
    setLog(n, ev.d);
    return ev;
  }

  // A finished drill: per-drill stats (times done, last, best bpm, recent rounds) and one log event.
  function recordDrill(id, minutes, bpm, inst) {
    inst = inst || (PP.shell ? PP.shell.instrument() : 'piano');
    const n = ns(inst), d = PP.today();
    minutes = Math.max(0, Math.round(minutes || 0)); bpm = Math.max(0, Math.round(bpm || 0));
    const st = n.drills[id] = n.drills[id] || { n: 0, last: '', best: 0, hist: [] };
    st.n = (st.n || 0) + 1;
    st.last = d;
    if (bpm) st.best = Math.max(st.best || 0, bpm);
    st.hist = (st.hist || []).concat([{ d: d, min: minutes, bpm: bpm }]).slice(-20);
    // The id carries a count so shape.reconcile never makes a second event from the same history entry.
    const base = PP.shape.drillBase(id, { d: d, min: minutes, bpm: bpm });
    let k = 1; while (n.events.some(function (e) { return e.id === base + ':' + k; })) k++;
    add(n, { id: base + ':' + k, t: 'drill', ref: id, min: minutes, bpm: bpm }, inst);
    save();
    return st;
  }
  // Time tracked on a lesson (or on nothing in particular). It counts for the day, but does not list the lesson.
  function recordTime(ref, minutes, inst) {
    minutes = Math.round(minutes || 0);
    if (minutes < 1) return null;
    inst = inst || (PP.shell ? PP.shell.instrument() : 'piano');
    const ev = add(ns(inst), { t: 'time', ref: ref || '', min: minutes }, inst);
    save();
    return ev;
  }
  // A lesson appears in the log only when it is marked done.
  function setLessonDone(id, on, inst) {
    inst = inst || (PP.shell ? PP.shell.instrument() : 'piano');
    const n = ns(inst);
    if (on) {
      n.done[id] = true;
      if (!n.events.some(function (e) { return e.t === 'lesson' && e.ref === id && e.d === PP.today(); })) add(n, { t: 'lesson', ref: id }, inst);
    } else {
      delete n.done[id];
      const mine = n.events.filter(function (e) { return e.t === 'lesson' && e.ref === id; });
      if (mine.length) { const last = mine[mine.length - 1]; n.events = n.events.filter(function (e) { return e !== last; }); }
    }
    save();
  }
  // Delete one entry. A drill entry also takes its round out of that drill's stats; the last entry for a
  // lesson marks it not done again.
  function remove(eventId, inst) {
    const n = ns(inst), ev = n.events.filter(function (e) { return e.id === eventId; })[0];
    if (!ev) return false;
    n.events = n.events.filter(function (e) { return e !== ev; });
    if (ev.t === 'drill') {
      const st = n.drills[ev.ref];
      if (st) {
        const hist = st.hist || [];
        for (let i = hist.length - 1; i >= 0; i--) {
          if (hist[i].d === ev.d && (Math.round(+hist[i].min) || 0) === ev.min && (Math.round(+hist[i].bpm) || 0) === ev.bpm) { hist.splice(i, 1); break; }
        }
        st.hist = hist;
        st.n = Math.max(0, (st.n || 0) - 1);
        st.last = hist.length ? hist[hist.length - 1].d : '';
        st.best = hist.reduce(function (m, r) { return Math.max(m, +r.bpm || 0); }, st.n ? st.best || 0 : 0);
        if (!st.n && !hist.length) delete n.drills[ev.ref];
      }
    }
    if (ev.t === 'lesson' && !n.events.some(function (e) { return e.t === 'lesson' && e.ref === ev.ref; })) delete n.done[ev.ref];
    setLog(n, ev.d);
    save();
    return true;
  }

  // ---- reading the log ----
  // Days with something in them, newest first. Drills that repeat in a day are grouped (name x3).
  function days(n) {
    const by = {};
    n.events.forEach(function (e) {
      const day = by[e.d] = by[e.d] || { d: e.d, min: 0, lessons: [], drills: [], times: [], count: 0 };
      day.min += e.min; day.count++;
      if (e.t === 'lesson') day.lessons.push(e);
      else if (e.t === 'time') day.times.push(e);
      else {
        let g = day.drills.filter(function (x) { return x.ref === e.ref; })[0];
        if (!g) day.drills.push(g = { ref: e.ref, events: [], min: 0, bpm: 0 });
        g.events.push(e); g.min += e.min; g.bpm = Math.max(g.bpm, e.bpm);
      }
    });
    return Object.keys(by).sort().reverse().map(function (k) { return by[k]; });
  }
  function activeSet(n) { const o = {}; n.events.forEach(function (e) { o[e.d] = 1; }); return o; }
  function streak(n) {
    const a = activeSet(n); let c = 0, i = a[dkey(0)] ? 0 : 1;
    while (a[dkey(i)]) { c++; i++; }
    return c;
  }
  function minutesWeek(n) { let m = 0; for (let i = 0; i < 7; i++) m += sumDay(n, dkey(i)); return m; }
  function minutesOn(n, d) { return sumDay(n, d); }

  PP.plog = {
    ns: ns, add: add, recordDrill: recordDrill, recordTime: recordTime, setLessonDone: setLessonDone, remove: remove,
    days: days, streak: streak, minutesWeek: minutesWeek, minutesOn: minutesOn
  };
})();
