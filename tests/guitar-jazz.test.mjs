import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

globalThis.window = globalThis;
const require = createRequire(import.meta.url);
require('../music.js');
require('../gtr-engine.js');
const PP = globalThis.PP;
const G = PP.music.gtr;

function bad(str) {
  return String(str).trim().split(/\s+/).filter(Boolean).filter((tok) => {
    const t = G.token(tok);
    if (t.rest) return false;
    const n = tok.replace(/[~]/g, '').split(':')[0].split('!')[0].split('+').length;
    return t.parts.length !== n;
  });
}

test('drop 2 and drop 3 voicings parse and fit the neck', () => {
  for (const q of ['maj7', 'm7', '7', 'm7b5', 'dim7', 'mMaj7']) {
    for (const style of ['drop2', 'drop3']) {
      for (let pc = 0; pc < 12; pc++) {
        G.SETS[style].forEach((set) => {
          const list = G.sevenths(pc, q, set, style) || [];
          list.forEach((v) => {
            assert.deepEqual(bad(G.toSeq(v, 3, 'st')), [], q + ' ' + style + ' ' + pc);
            v.notes.forEach((n) => assert.ok(n.fret >= 0 && n.fret <= 15, 'fret ' + n.fret));
          });
        });
      }
    }
  }
});

test('band voicing exists for common chords', () => {
  for (const sym of ['Cmaj7', 'Dm7', 'G7', 'Bm7b5', 'C', 'Am', 'F#dim7']) {
    const r = G.bandVoicing(sym, null);
    assert.ok(r && r.midis && r.midis.length >= 3, sym);
    r.midis.forEach((m) => assert.ok(m >= 45 && m <= 79, sym + ' midi ' + m));
  }
});
