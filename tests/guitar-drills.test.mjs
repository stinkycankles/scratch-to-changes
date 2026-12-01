import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

globalThis.window = globalThis;
const require = createRequire(import.meta.url);
require('../music.js');
require('../gtr-engine.js');
require('../audio.js');
require('../data-lessons.js');
require('../data-guitar-lessons.js');
require('../data-drills.js');
require('../data-guitar-drills.js');
require('../data-guitar-drills-2.js');
require('../data-guitar-drills-3.js');
const PP = globalThis.PP;
const G = PP.music.gtr;
const drills = PP.DRILLS.filter((d) => d.instrument === 'guitar' || d.instrument === 'both');
const lessonIds = new Set();
PP.GSTAGES.forEach((s) => s.lessons.forEach((l) => lessonIds.add(l.id)));

function bad(str) {
  return String(str).trim().split(/\s+/).filter(Boolean).filter((tok) => {
    const t = G.token(tok);
    if (t.rest) return false;
    const n = tok.replace(/[~]/g, '').split(':')[0].split('!')[0].split('+').length;
    return t.parts.length !== n;
  });
}

test('at least 60 guitar drills, unique ids', () => {
  assert.ok(drills.length >= 60, 'only ' + drills.length);
  const seen = new Set();
  PP.DRILLS.forEach((d) => { assert.ok(!seen.has(d.id), 'duplicate ' + d.id); seen.add(d.id); });
});

test('guitar drills cover every skill and level', () => {
  PP.DRILL_SKILLS.forEach((s) => assert.ok(drills.some((d) => d.skill === s), 'no drill for ' + s));
  ['beginner', 'intermediate', 'advanced'].forEach((l) => assert.ok(drills.some((d) => d.level === l), 'no ' + l));
});

test('guitar drill fields are valid', () => {
  for (const d of drills) {
    assert.ok(PP.DRILL_SKILLS.includes(d.skill), d.id + ' skill');
    assert.ok(d.title && d.instructions && d.instructions.length && d.check, d.id + ' text');
    (d.lessonIds || []).forEach((id) => d.id.indexOf('g-') === 0 && assert.ok(lessonIds.has(id), d.id + ' lesson ' + id));
  }
});

test('every guitar drill play string parses', () => {
  for (const d of drills) {
    (d.play || []).forEach((p) => {
      if (d.instrument === 'both' && !/\d\/\d/.test(p.seq)) return;
      assert.deepEqual(bad(p.seq), [], d.id + ' ' + p.label);
    });
  }
});
