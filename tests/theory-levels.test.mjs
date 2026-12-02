import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const GROUPS = {
  beginner: ['Notes and the staff', 'Rhythm', 'Scales and keys', 'Chords'],
  intermediate: ['Harmony', 'Scales and modes', 'Voicings', 'Forms'],
  advanced: ['Advanced harmony', 'Lines and voice leading', 'Arranging and writing'],
};
function load() {
  const w = { PP: {} }; w.window = w;
  ['data-theory.js', 'data-theory-deeper.js', 'data-theory-new.js'].forEach(f => vm.runInNewContext(fs.readFileSync(new URL('../' + f, import.meta.url), 'utf8'), w));
  return w.PP.THEORY;
}
test('every theory topic has a valid level, group and order', () => {
  const T = load(), seen = new Set(), counts = {};
  T.forEach(t => {
    assert.ok(GROUPS[t.level], t.id + ' level');
    assert.ok(GROUPS[t.level].includes(t.group), t.id + ' group ' + t.group);
    assert.ok(Number.isFinite(t.order), t.id + ' order');
    const k = t.level + '/' + t.group + '/' + t.order;
    assert.ok(!seen.has(k), 'duplicate order ' + k); seen.add(k);
    counts[t.level] = counts[t.level] || {}; counts[t.level][t.group] = (counts[t.level][t.group] || 0) + 1;
  });
  console.log('theory levels:', Object.keys(counts).map(l => l + ' ' + Object.values(counts[l]).reduce((a, b) => a + b) + ' (' + Object.entries(counts[l]).map(e => e.join(' ')).join(', ') + ')').join('; '));
});
