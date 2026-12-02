import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

globalThis.window = globalThis;
const require = createRequire(import.meta.url);
require('../music.js');
require('../data-theory.js');
require('../data-theory-deeper.js');
const PP = globalThis.PP;
const M = PP.music;

// Same normalisation as normAnswer in views.js.
const norm = s => String(s).toLowerCase()
  .replace(/♭/g, 'b').replace(/♯/g, '#').replace(/♮/g, '')
  .replace(/\bflat\b/g, 'b').replace(/\bsharp\b/g, '#')
  .replace(/[\s,.;:'"()\-–—/]+/g, '');

function answersFor(topic, qPart) {
  const t = PP.THEORY.find(x => x.id === topic);
  assert.ok(t, `no topic ${topic}`);
  const ex = t.exercises.find(e => e.q.includes(qPart));
  assert.ok(ex, `${topic}: no question containing "${qPart}"`);
  return [].concat(ex.a).map(norm);
}
// The engine's answer must be one the app accepts.
function accepts(topic, qPart, engine) {
  const ok = answersFor(topic, qPart);
  const got = norm(Array.isArray(engine) ? engine.join(' ') : engine);
  assert.ok(ok.includes(got), `${topic} "${qPart}": engine says ${got}, key accepts ${ok.join(' | ')}`);
}

test('every theory topic has well-formed exercises', () => {
  assert.ok(PP.THEORY.length >= 35);
  for (const t of PP.THEORY) {
    assert.ok(t.exercises.length >= 3, t.id);
    for (const e of t.exercises) {
      assert.ok(typeof e.q === 'string' && e.q.length > 5, t.id);
      const a = [].concat(e.a);
      assert.ok(a.length && a.every(x => typeof x === 'string' && norm(x).length), `${t.id}: ${e.q}`);
    }
  }
});

test('theory widgets name real roots and scales', () => {
  for (const t of PP.THEORY) for (const s of t.sections) {
    if (!s.widget) continue;
    const init = s.widget[1] || {};
    if (init.root) assert.ok(M.parseName(init.root), `${t.id}: root ${init.root}`);
    if (init.scale) assert.ok(M.SCALES[init.scale], `${t.id}: scale ${init.scale}`);
  }
});

test('chord spellings match the engine', () => {
  accepts('triads', 'D major triad', M.chordNames('D', 'maj'));
  accepts('triads', 'E minor triad', M.chordNames('E', 'min'));
  accepts('seventh-chords', 'Cmaj7', M.chordNames('C', 'maj7'));
  accepts('seventh-chords', 'F7', M.chordNames('F', '7'));
  assert.deepEqual(M.chordNames('D', 'm7b5'), ['D', 'F', 'Ab', 'C']);
  accepts('seventh-chords', 'D F A♭ C', M.chordSym('D', 'm7b5'));
  accepts('accompaniment', 'chord tones', M.chordNames('C', 'maj'));
  const g = M.chordNames('G', '7');
  accepts('voicings', 'shell voicing of G7', [g[0], g[1], g[3]]);
  const ginv = M.chordNames('G', 'maj');
  accepts('inversions', 'first inversion', [ginv[1], ginv[2], ginv[0]]);
});

test('scale spellings match the engine', () => {
  accepts('pentatonic-blues', 'C major pentatonic', M.scaleNames('C', 'majpent'));
  accepts('bebop', 'Spell the G bebop', M.scaleNames('G', 'bebopdom'));
  const blues = M.scaleNames('C', 'blues'), minp = M.scaleNames('C', 'minpent');
  accepts('pentatonic-blues', 'blues scale', blues.filter(n => !minp.includes(n)));
  const bebop = M.scaleNames('G', 'bebopdom'), mixo = M.scaleNames('G', 'mixolydian');
  accepts('bebop', 'add to G mixolydian', bebop.filter(n => !mixo.includes(n)));
  accepts('major-scale', 'sharp in G major', M.scaleNames('G', 'major').filter(n => n.length > 1));
  accepts('major-scale', 'flat in F major', M.scaleNames('F', 'major').filter(n => n.length > 1));
  accepts('minor-scales', 'raised in A harmonic', M.scaleNames('A', 'harmonic').filter(n => n.length > 1));
  accepts('minor-scales', '3rd of C natural minor', M.scaleNames('C', 'minor')[2]);
});

test('diatonic and dominant chords match the engine', () => {
  accepts('diatonic', '5th degree of C major', M.diatonic('C', true)[4].sym);
  accepts('diatonic', 'ii chord in F major', M.diatonic('F', true)[1].sym);
  accepts('ii-v-i', 'V7 chord in B♭', M.diatonic('Bb', true)[4].sym);
  const f = M.diatonic('F', true);
  accepts('ii-v-i', 'ii V I in F', [f[1].sym, f[4].sym, f[0].sym]);
  accepts('function', 'subdominant in G', M.diatonic('G', false)[3].sym);
  accepts('secondary', 'leads to Dm7', M.diatonic('D', true)[4].sym);
  assert.equal(M.diatonic('A', true)[4].sym, 'E7'); // E7 is V7 of A(m)
  assert.equal(M.diatonic('G', true)[4].sym, 'D7'); // D7 is V7 of G = V in C
});

test('tritone substitutes and guide tones match the engine', () => {
  accepts('substitution', 'substitute for G7', M.transposeSym('G7', 6));
  accepts('substitution', 'substitute for C7', M.transposeSym('C7', 6));
  const g7 = M.chordNames('G', '7'), db7 = M.chordNames('Db', '7');
  const pcs = a => a.map(n => M.parseName(n).pc);
  assert.ok(pcs([g7[1], g7[3]]).every(p => pcs(db7).includes(p)), 'G7 and Db7 share the tritone');
  accepts('substitution', 'share', [g7[1], g7[3]]);
  const c7 = M.chordNames('C', '7'), f = M.chordNames('F', 'maj7');
  accepts('guide-tones', 'guide tones of C7', [c7[1], c7[3]]);
  accepts('guide-tones', 'guide tones of Fmaj7', [f[1], f[3]]);
  accepts('extensions', '9th of C7', M.scaleNames('C', 'mixolydian')[1]);
  accepts('extensions', '13th of G7', M.scaleNames('G', 'mixolydian')[5]);
  accepts('altered', '♭9 of G7', M.scaleNames('G', 'altered')[1]);
  assert.deepEqual(M.scaleNames('G', 'altered').map(n => M.parseName(n).pc).sort(),
    M.scaleNames('Ab', 'melodic').map(n => M.parseName(n).pc).sort(), 'G altered = Ab melodic minor');
  accepts('tune-analysis', 'D♭7 going to C', 'subV7');
  assert.equal(M.romanFor(0, 'Db7'), '♭II7');
});

test('upper structure triads match the engine', () => {
  // A over G7: A C# E gives 9, #11, 13. Eb over G7: Eb G Bb gives b13, root, #9.
  const pcs = (r, q) => M.chordNames(r, q).map(n => M.parseName(n).pc);
  const g = M.parseName('G').pc, iv = p => (p - g + 12) % 12;
  assert.deepEqual(pcs('A', 'maj').map(iv), [2, 6, 9]);
  assert.deepEqual(pcs('Eb', 'maj').map(iv), [8, 0, 3]);
  accepts('upper-structures', 'G13♯11', 'A');
  accepts('upper-structures', 'G7♯9♭13', 'Eb');
  accepts('upper-structures', 'II upper structure triad over C7', M.scaleNames('C', 'major')[1]);
});
