// Phase 5: every exercise added by data-theory-deeper.js (and the new topics) is checked against the music engine.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

globalThis.window = globalThis;
const require = createRequire(import.meta.url);
require('../music.js');
require('../data-theory.js');
require('../data-theory-deeper.js');
const PP = globalThis.PP, M = PP.music;

const norm = s => String(s).toLowerCase().replace(/♭/g, 'b').replace(/♯/g, '#').replace(/♮/g, '')
  .replace(/\bflat\b/g, 'b').replace(/\bsharp\b/g, '#').replace(/[\s,.;:'"()\-–—/]+/g, '');
function accepts(topic, qPart, engine) {
  const t = PP.THEORY.find(x => x.id === topic);
  assert.ok(t, `no topic ${topic}`);
  const ex = t.exercises.find(e => e.q.includes(qPart));
  assert.ok(ex, `${topic}: no question containing "${qPart}"`);
  const ok = [].concat(ex.a).map(norm);
  const got = norm(Array.isArray(engine) ? engine.join(' ') : String(engine));
  assert.ok(ok.includes(got), `${topic} "${qPart}": engine says ${got}, key accepts ${ok.join(' | ')}`);
  assert.ok(ex.why && ex.why.length > 20, `${topic} "${qPart}": needs a why`);
}
const pc = n => M.parseName(n).pc;
const acc = names => names.filter(n => /[#b]/.test(n.slice(1))).length;

test('Phase 5 batch A: notes, reading, rhythm, intervals, major scale', () => {
  accepts('notes', 'half step above B', M.pcName(pc('B') + 1, false));
  assert.equal(pc('F#'), pc('Gb'));
  accepts('notes', 'Another name for the key F', 'Gb');
  // treble clef: lines E G B D F, spaces F A C E, counted up in letter steps from E4
  const L = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  accepts('reading', 'bottom line of the treble', L[(L.indexOf('E') + 0) % 7]);
  accepts('reading', 'second space of the treble', L[(L.indexOf('E') + 3) % 7]);
  accepts('rhythm', 'sixteenth notes fill', 1 / 0.25);
  accepts('rhythm', 'In 6/8', 6);
  accepts('intervals', 'perfect 5th above D', M.spell('D', ['5'])[0]);
  accepts('intervals', 'major 3rd above B', M.spell('Bb', ['3'])[0]);
  accepts('major-scale', 'sharps does D major', acc(M.scaleNames('D', 'major')));
  const flats3 = ['C', 'F', 'Bb', 'Eb', 'Ab'].filter(k => acc(M.scaleNames(k, 'major')) === 3 && M.scaleNames(k, 'major').some(n => /b/.test(n.slice(1))));
  accepts('major-scale', 'three flats', flats3[0]);
  accepts('major-scale', 'Spell the A major', M.scaleNames('A', 'major'));
});

const pcs = names => names.map(n => M.parseName(n).pc).sort((a, b) => a - b).join();
const semis = q => M.CHORDS[q].iv.map(iv => M.IV[iv][0]).join();
test('Phase 5 batch B: minor scales, triads, diatonic, sevenths, ii-V-I', () => {
  accepts('minor-scales', 'A melodic minor', M.scaleNames('A', 'melodic'));
  accepts('minor-scales', 'shares all its notes', ['C', 'D', 'E', 'F', 'G', 'A', 'B'].find(k => pcs(M.scaleNames(k, 'major')) === pcs(M.scaleNames('E', 'minor'))));
  accepts('triads', 'F♯ minor triad', M.chordNames('F#', 'min'));
  assert.equal(semis('aug'), '0,4,8');
  accepts('triads', 'C E G♯', 'augmented');
  accepts('diatonic', 'vi chord in G major', M.diatonic('G', true)[5].sym);
  accepts('diatonic', 'Dm7 in the key of C', M.romanFor(0, 'Dm7'));
  accepts('seventh-chords', 'Spell Bm7', M.chordNames('B', 'm7b5'));
  accepts('seventh-chords', 'Spell E♭maj7', M.chordNames('Eb', 'maj7'));
  accepts('ii-v-i', 'V7 chord in E♭ major', M.diatonic('Eb', true)[4].sym);
  const g = M.diatonic('G', true);
  accepts('ii-v-i', 'ii V I in G major', [g[1].sym, g[4].sym, g[0].sym]);
});

test('Phase 5 batch C: modes, extensions, substitution, forms, inversions, blues', () => {
  accepts('modes', 'Spell D dorian', M.scaleNames('D', 'dorian'));
  const rot = pcs(M.scaleNames('G', 'mixolydian')) === pcs(M.scaleNames('C', 'major'));
  assert.ok(rot);
  accepts('modes', 'starts on the 5th degree', 'mixolydian');
  accepts('extensions', '11th of Dm7', M.scaleNames('D', 'dorian')[3]);
  accepts('extensions', 'ǀ13 of G7'.replace('ǀ', '♭'), M.spell('G', ['b13'])[0]);
  accepts('substitution', 'substitute for D7', M.transposeSym('D7', 6));
  accepts('substitution', 'Write Dm7 G7 Cmaj7', ['Dm7', M.transposeSym('G7', 6), 'Cmaj7']);
  accepts('forms', 'each A section', 32 / 4);
  accepts('forms', 'bar 5', M.transposeSym('F7', 5));
  accepts('inversions', 'B in the bass', ['first', 'first inversion'][M.chordNames('G', 'maj').indexOf('B') === 1 ? 0 : 1]);
  accepts('inversions', 'bass note of the chord C/E', M.chordNames('C', 'maj')[1]);
  accepts('jazz-blues', 'minor blues in C', M.transposeSym('Cm7', 5));
});
