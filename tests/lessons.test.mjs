import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

globalThis.window = globalThis;
const require = createRequire(import.meta.url);
require('../music.js');
require('../audio.js');
require('../data-lessons.js');
const PP = globalThis.PP;
const M = PP.music;

// parseSeq quietly drops notes it cannot read, so check each token here instead.
const TOKEN = /^(?:_|[A-G](?:#|b)*-?\d(?:\+[A-G](?:#|b)*-?\d)*)(?::[0-9.]+)?$/;

const exercises = [];
for (const l of PP.allLessons()) {
  (l.ex || []).forEach((e, i) => { if (e.play != null) exercises.push({ where: `lesson ${l.id} exercise ${i + 1} (${e.t})`, e }); });
}

test('the course has playable exercises', () => {
  assert.ok(exercises.length >= 60, `only ${exercises.length} found`);
});

test('every lesson play string parses note for note', () => {
  for (const { where, e } of exercises) {
    assert.equal(typeof e.play, 'string', where);
    const tokens = e.play.trim().split(/\s+/);
    assert.ok(tokens.length > 0 && tokens[0] !== '', `${where}: empty`);
    for (const tok of tokens) {
      assert.match(tok, TOKEN, `${where}: cannot read "${tok}"`);
      const [notes, beats] = tok.split(':');
      if (beats !== undefined) {
        const b = parseFloat(beats);
        assert.ok(Number.isFinite(b) && b > 0, `${where}: bad length in "${tok}"`);
      }
      if (notes === '_') continue;
      for (const n of notes.split('+')) {
        const p = M.parseName(n);
        assert.ok(p, `${where}: unknown note "${n}"`);
        assert.ok(p.midi >= 21 && p.midi <= 108, `${where}: "${n}" is off the keyboard`);
      }
    }
    const seq = PP.audio.parseSeq(e.play);
    assert.equal(seq.length, tokens.length, `${where}: parseSeq lost a step`);
    for (const step of seq) {
      if (step.midis.length === 0) continue;
      assert.ok(step.midis.every((m) => m >= 21 && m <= 108), `${where}: parseSeq gave an odd note`);
    }
    if (e.bpm != null) assert.ok(Number.isFinite(e.bpm) && e.bpm > 0, `${where}: bad bpm ${e.bpm}`);
  }
});

test('lesson ids are unique', () => {
  const ids = PP.allLessons().map((l) => l.id);
  assert.equal(new Set(ids).size, ids.length);
});
