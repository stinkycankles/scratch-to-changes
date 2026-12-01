import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

globalThis.window = globalThis;
const require = createRequire(import.meta.url);
require('../music.js');
require('../audio.js');
require('../data-lessons.js');
require('../data-drills.js');
const PP = globalThis.PP;
const M = PP.music;

const TOKEN = /^(?:_|[A-G](?:#|b)*-?\d(?:\+[A-G](?:#|b)*-?\d)*)(?::[0-9.]+)?$/;
const lessonIds = new Set(PP.allLessons().map((l) => l.id));

test('there are at least 80 drills', () => {
  assert.ok(PP.DRILLS.length >= 80, `only ${PP.DRILLS.length}`);
});

test('drill ids are unique and URL-safe', () => {
  const ids = PP.DRILLS.map((d) => d.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const id of ids) assert.match(id, /^[a-z0-9-]+$/, id);
});

test('every drill has the required fields', () => {
  for (const d of PP.DRILLS) {
    assert.ok(d.title, d.id);
    assert.ok(PP.DRILL_LEVELS.includes(d.level), `${d.id}: level ${d.level}`);
    assert.ok(PP.DRILL_SKILLS.includes(d.skill), `${d.id}: skill ${d.skill}`);
    assert.ok(d.minutes >= 2 && d.minutes <= 10, `${d.id}: minutes ${d.minutes}`);
    assert.ok(['piano', 'guitar', 'both'].includes(d.instrument), `${d.id}: instrument ${d.instrument}`);
    assert.ok(Array.isArray(d.instructions) && d.instructions.length >= 2, `${d.id}: instructions`);
    assert.ok(d.check, `${d.id}: check`);
    for (const id of d.lessonIds || []) assert.ok(lessonIds.has(id), `${d.id}: unknown lesson ${id}`);
    if (d.targets && d.targets.goal) assert.ok(d.targets.goal >= d.targets.start, `${d.id}: goal below start`);
  }
});

test('every drill play string parses note for note', () => {
  for (const d of PP.DRILLS) {
    for (const p of d.play || []) {
      const where = `${d.id} / ${p.label}`;
      const tokens = p.seq.trim().split(/\s+/);
      for (const tok of tokens) {
        assert.match(tok, TOKEN, `${where}: cannot read "${tok}"`);
        const notes = tok.split(':')[0];
        if (notes === '_') continue;
        for (const n of notes.split('+')) {
          const q = M.parseName(n);
          assert.ok(q && q.midi >= 21 && q.midi <= 108, `${where}: bad note "${n}"`);
        }
      }
      assert.equal(PP.audio.parseSeq(p.seq).length, tokens.length, `${where}: parseSeq lost a step`);
    }
  }
});

test('band charts use chords the engine can read', () => {
  for (const d of PP.DRILLS) {
    if (!d.band) continue;
    assert.ok(Array.isArray(d.band.chart) && d.band.chart.length > 0, d.id);
    for (const bar of d.band.chart) for (const sym of bar) assert.ok(M.parseChord(sym), `${d.id}: chord "${sym}"`);
  }
});

test('every level has drills, and beginners have plenty of technique', () => {
  for (const lv of PP.DRILL_LEVELS) assert.ok(PP.DRILLS.some((d) => d.level === lv), lv);
  const bt = PP.DRILLS.filter((d) => d.level === 'beginner' && d.skill === 'technique');
  assert.ok(bt.length >= 10, `only ${bt.length} beginner technique drills`);
});

test('drill links are in-app hash routes with text', () => {
  const ROUTE = /^#(home|path|keys|drills|read(-(notes|intervals|chords|rhythm|fret|tab))?|lesson-[0-9.]+|theory-[a-z0-9-]+|ear-[a-z0-9-]+|jazz-[a-z0-9-]+|drill-[a-z0-9-]+)$/;
  for (const d of PP.DRILLS) {
    if (!d.link) continue;
    assert.match(d.link.href, ROUTE, `${d.id}: ${d.link.href}`);
    assert.ok(d.link.text && d.link.text.length > 3, d.id);
  }
});

test('Phase 2 schema: 60+ piano drills, guitar skills listed', () => {
  assert.ok(PP.DRILLS.filter((d) => d.instrument !== 'guitar').length >= 60);
  for (const sk of ['fretboard', 'caged']) assert.ok(PP.DRILL_SKILLS.includes(sk), sk);
});
