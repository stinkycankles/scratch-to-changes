// motion.js route decisions (Phase 7). The DOM is stubbed: only the pure parts run here; the feel is checked in headless Chrome.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

function load() {
  const noop = function () {};
  class MO { constructor() {} observe() {} disconnect() {} }
  const doc = { addEventListener: noop, body: {}, documentElement: {}, getElementById: () => null, querySelectorAll: () => [] };
  const win = { PP: { render: noop }, document: doc, MutationObserver: MO, matchMedia: () => ({ matches: false, addEventListener: noop }),
    addEventListener: noop, performance: { now: () => 0 }, location: { hash: '' } };
  win.window = win;
  vm.runInNewContext(fs.readFileSync(new URL('../motion.js', import.meta.url), 'utf8'), Object.assign(win, doc && { document: doc }));
  return win.PP.motion;
}
const M = load();
const d = (a, b, sw) => M.decide(a ? M.info(a) : null, M.info(b), !!sw);

test('first load only lands', () => { const p = d(null, '#home'); assert.equal(p.kind, 'land'); assert.equal(p.delay, 100); assert.equal(p.appbar, true); });
test('tab to tab slides, direction follows the tab order', () => {
  assert.equal(d('#home', '#path').kind, 'slide'); assert.equal(d('#home', '#path').dir, 1);
  assert.equal(d('#drills', '#path').dir, -1);
  assert.equal(d('#home', '#path').delay, 150);
});
test('lessons, topics, drills and ear modes push; back pops', () => {
  ['#lesson-1-1', '#theory-intervals', '#drill-c-major', '#ear-intervals'].forEach(function (h) {
    assert.equal(d('#home', h).kind, 'push', h); assert.equal(d('#home', h).delay, 220, h);
    assert.equal(d(h, '#home').kind, 'pop', h);
  });
});
test('a lesson belongs to Course, a drill to Drills', () => {
  assert.equal(M.info('#lesson-2-3').sec, 'path'); assert.equal(M.info('#drill-x').sec, 'drills');
  assert.equal(d('#path', '#lesson-1-1').kind, 'push');
});
test('picker to an instrument pushes, and back to the picker pops', () => {
  assert.equal(d('#pick', '#home').kind, 'push'); assert.equal(d('#home', '#pick').kind, 'pop');
});
test('same page redrawn does nothing, except after a Piano/Guitar switch', () => {
  assert.equal(d('#home', '#home'), null);
  assert.equal(d('#home', '#home', true).kind, 'land');
  assert.equal(d('#jazz-band', '#jazz-compose').kind, 'land');
});
