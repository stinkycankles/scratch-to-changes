import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

globalThis.window = globalThis;
const require = createRequire(import.meta.url);
require('../music.js');
require('../data-standards.js');
require('../analysis.js');
const PP = globalThis.PP;
PP.DRILLS = [];
require('../data-analysis-drills.js');

test('each new analysis drill makes gradeable questions with an explanation', () => {
  assert.ok(PP.DRILLS.length >= 27);
  PP.DRILLS.forEach(function (d) {
    assert.equal(d.skill, 'analysis');
    for (let i = 0; i < 40; i++) {
      const q = PP.analysis.make(d.quiz);
      assert.ok(q && q.prompt, d.id + ' has a prompt');
      if (q.type === 'choice') assert.ok(PP.analysis.grade(q, q.answer).ok, d.id + ' answer key');
      assert.ok(q.explain || q.why || q.explanation, d.id + ' explains');
    }
  });
});

test('ids are unique', () => {
  const ids = PP.DRILLS.map(function (d) { return d.id; });
  assert.equal(new Set(ids).size, ids.length);
});
