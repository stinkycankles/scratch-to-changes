import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
globalThis.window = globalThis;
const req = createRequire(import.meta.url);
req('../music.js'); req('../gtr-engine.js');
const M = globalThis.PP.music, G = M.gtr;
const pc = (m) => ((m % 12) + 12) % 12;

test('CAGED shapes hold only chord tones and include the root', () => {
  for (let r = 0; r < 12; r++) for (const q of ['maj', 'min']) {
    const tones = G.chordPcs(r, q);
    G.caged(r, q).forEach((s) => {
      assert.equal(s.notes.length, s.frets.filter((x) => x !== null).length);
      s.notes.forEach((n) => assert.ok(tones.includes(n.pc), `${r} ${q} ${s.shape} fret ${n.fret}`));
      assert.ok(s.notes.some((n) => n.pc === r), 'root present');
      assert.ok(s.low >= 0 && s.high <= G.FRETS);
    });
  }
});
test('pentatonic boxes and seven positions stay in the scale', () => {
  for (let r = 0; r < 12; r++) {
    const pent = G.pentatonicBoxes(r, true), sc = G.scalePcs(r, 'minpent');
    assert.equal(pent.length, 5);
    pent.forEach((b) => { assert.equal(b.notes.length, 12); b.notes.forEach((n) => assert.ok(sc.includes(n.pc))); });
    const sev = G.sevenPositions(r, 'major'), mj = G.scalePcs(r, 'major');
    assert.equal(sev.length, 7);
    sev.forEach((b) => { assert.equal(b.notes.length, 18); b.notes.forEach((n) => assert.ok(mj.includes(n.pc))); });
  }
  const a = G.pentatonicBoxes(9, true).find((b) => b.low === 5);
  assert.deepEqual(a.notes.map((n) => n.fret), [5, 8, 5, 7, 5, 7, 5, 7, 5, 8, 5, 8]);
});
test('triads and sevenths carry the right pitch classes', () => {
  for (let r = 0; r < 12; r++) {
    G.SETS.triad.forEach((s) => G.triads(r, 'maj', s).forEach((v) => assert.deepEqual([...new Set(v.notes.map((n) => n.pc))].sort((x, y) => x - y), G.chordPcs(r, 'maj').slice().sort((x, y) => x - y))));
    for (const q of ['maj7', 'm7', '7']) for (const st of ['drop2', 'drop3']) G.SETS[st].forEach((s) => G.sevenths(r, q, s, st).forEach((v) => {
      assert.equal(v.notes.length, 4);
      assert.deepEqual(v.notes.map((n) => n.pc).sort((x, y) => x - y), G.chordPcs(r, q).slice().sort((x, y) => x - y));
      const m = G.midisOf(v); assert.ok(m[3] - m[0] <= 19);
    }));
  }
});
test('bandVoicing and toSeq', () => {
  const v = G.bandVoicing('Dm7', null);
  assert.ok(v && v.midis.length >= 3);
  const seq = M.gtr.toSeq(v.voicing, 2, 'st');
  assert.match(seq, /!st:2$/);
});
