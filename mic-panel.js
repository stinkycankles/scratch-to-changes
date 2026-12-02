// A reusable microphone panel: why we ask, start/stop, level meter, live note, input chooser.
// PP.micPanel({ cleanup, onFrame, label, hint }) returns { el, stop, on }. Pass the view's cleanup list so
// the mic is released when the page is left.
(function () {
  'use strict';
  const PP = window.PP;
  if (!PP || !PP.mic || !PP.mic.toggle) return;
  const h = function () { return PP.h.apply(null, arguments); };

  PP.micPanel = function (opts) {
    opts = opts || {};
    const m = PP.mic;
    const note = m.noteDisplay({ label: 'Hearing', inst: opts.inst });
    const bar = h('span', { style: 'width:0%' });
    const meter = h('div', { class: 'meter mic-meter', role: 'img', 'aria-label': 'Input level' }, bar);
    const why = h('p', { class: 'small mic-why', text: 'The microphone is used only to hear which notes you play, live, in this browser. Nothing is recorded, saved or uploaded. Your browser will ask first; if you say no, everything still works from the on-screen keys.' });
    const devSel = h('select', { class: 'mic-device', 'aria-label': 'Microphone input', hidden: true });
    const devRow = h('label', { class: 'small mic-device-row', hidden: true }, h('span', { text: 'Input ' }), devSel);
    const live = h('div', { class: 'mic-live', hidden: true }, meter, note.el);
    let level = 0;
    const t = m.toggle(opts.label || 'Listen to me', function (f) {
      level = Math.max(f.level, level * 0.85);
      bar.style.width = Math.min(100, Math.round(level * 400)) + '%';
      note.update(f);
      if (opts.onFrame) opts.onFrame(f);
    }, opts.cleanup, function (on) {
      live.hidden = !on;
      why.hidden = on || m.memory().perm === 'granted';
      if (on) fillDevices(); else { level = 0; bar.style.width = '0%'; note.clear(); }
      if (opts.onChange) opts.onChange(on);
    });
    function fillDevices() {
      m.devices().then(function (list) {
        devRow.hidden = devSel.hidden = list.length < 2;
        devSel.textContent = '';
        const cur = m.memory().device || '';
        list.forEach(function (d) { devSel.appendChild(h('option', { value: d.id, text: d.label, selected: d.id === cur })); });
      });
    }
    devSel.addEventListener('change', function () { m.setDevice(devSel.value); });
    const blocked = m.memory().perm === 'denied'
      ? h('p', { class: 'small muted', text: 'Last time the microphone was blocked. If you want it now, allow it in the browser\'s site settings, then press the button.' }) : null;
    const el = h('div', { class: 'mic-panel' }, why, blocked, t.el, devRow, live, opts.hint ? h('p', { class: 'small muted', text: opts.hint }) : null, PP.micHelp ? PP.micHelp() : null);
    return { el: el, stop: t.stop, get on() { return t.on; } };
  };
})();
