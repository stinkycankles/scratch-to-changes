import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

globalThis.window = globalThis;
const require = createRequire(import.meta.url);
require('../music.js');
require('../data-theory.js');
require('../data-theory-new.js');
require('../data-standards.js');
const PP = globalThis.PP;
const M = PP.music;
const ROOTS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const LEVELS = ['Easy', 'Medium', 'Hard'];
const bars = (s) => s.chart.split('|').map((b) => b.trim().split(/\s+/));

test('there are 15 to 20 standards with unique ids', () => {
  const n = PP.STANDARDS.length;
  assert.ok(n >= 15 && n <= 20, `${n} tunes`);
  const ids = PP.STANDARDS.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/, id);
});

test('every standard has the required fields', () => {
  for (const s of PP.STANDARDS) {
    for (const k of ['title', 'by', 'form', 'improv', 'voicing', 'tip']) assert.ok(s[k] && String(s[k]).length, `${s.id}: ${k}`);
    assert.ok(LEVELS.includes(s.level), `${s.id}: level`);
    assert.ok(ROOTS.includes(s.key), `${s.id}: key ${s.key}`);
    assert.equal(typeof s.minor, 'boolean', `${s.id}: minor`);
    assert.ok(s.bpm >= 40 && s.bpm <= 320, `${s.id}: bpm`);
    assert.ok(s.analysis.length >= 2, `${s.id}: analysis`);
    for (const a of s.analysis) assert.ok(a.bars && a.text, `${s.id}: analysis entry`);
  }
});

test('levels run easy to hard', () => {
  let last = 0;
  for (const s of PP.STANDARDS) {
    const i = LEVELS.indexOf(s.level);
    assert.ok(i >= last, `${s.id} is ${s.level} after a harder tune`);
    last = i;
  }
});

test('every chord parses and bars hold one or two chords', () => {
  for (const s of PP.STANDARDS) {
    bars(s).forEach((b, i) => {
      assert.ok(b.length >= 1 && b.length <= 2, `${s.id} bar ${i + 1}: ${b.join(' ')}`);
      for (const sym of b) assert.ok(M.parseChord(sym), `${s.id} bar ${i + 1}: ${sym}`);
    });
  }
});

test('sections add up to the chart length', () => {
  for (const s of PP.STANDARDS) {
    const sum = s.sections.reduce((a, x) => a + x[1], 0);
    assert.equal(sum, bars(s).length, s.id);
  }
});

test('theory links point at real topics', () => {
  const ids = new Set(PP.THEORY.map((t) => t.id));
  for (const s of PP.STANDARDS) {
    assert.ok(s.theory.length, `${s.id}: no theory links`);
    for (const id of s.theory) assert.ok(ids.has(id), `${s.id}: ${id}`);
  }
});

test('every standard has a guitar improvisation and voicing exercise', async () => {
  const { createRequire } = await import('node:module');
  createRequire(import.meta.url)('../data-standards-gtr.js');
  globalThis.PP.STANDARDS.forEach(function (s) {
    assert.ok(s.improvGtr && s.improvGtr.length > 40, s.id + ' improvGtr');
    assert.ok(s.voicingGtr && s.voicingGtr.length > 40, s.id + ' voicingGtr');
  });
});
