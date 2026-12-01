import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

globalThis.window = globalThis;
createRequire(import.meta.url)('../music.js');
const M = globalThis.PP.music;

// Pitch classes of a list of note names, for comparing spelling against sound.
const pcs = (names) => names.map((n) => M.parseName(n).pc);
const mod12 = (x) => ((x % 12) + 12) % 12;

test('parseName: letters, accidentals, octaves (C4 = middle C = 60)', () => {
  assert.equal(M.parseName('C4').midi, 60);
  assert.equal(M.parseName('A4').midi, 69);
  assert.equal(M.parseName('Bb3').midi, 58);
  assert.equal(M.parseName('B#3').midi, 60);  // B#3 sounds as C4
  assert.equal(M.parseName('Cb4').midi, 59);  // Cb4 sounds as B3
  assert.equal(M.parseName('Bbb4').pc, 9);
  assert.equal(M.parseName('A0').midi, 21);
  assert.equal(M.parseName('C8').midi, 108);
  assert.equal(M.parseName('H4'), null);
  assert.equal(M.parseName('C#b4'), null);
  assert.ok(Math.abs(M.freq(69) - 440) < 1e-9);
});

test('default names use flats: Bb, not A#', () => {
  assert.deepEqual([1, 3, 6, 8, 10].map((pc) => M.pcName(pc)), ['Db', 'Eb', 'Gb', 'Ab', 'Bb']);
  assert.equal(M.midiName(70), 'Bb4');
  assert.equal(M.pcName(10, true), 'A#'); // only when sharps are asked for
});

test('spellIv: every interval lands on the right letter and the right pitch', () => {
  for (const root of ['C', 'F', 'Bb', 'Eb', 'Db', 'Gb', 'G', 'D', 'E', 'B', 'F#']) {
    const r = M.parseName(root);
    for (const [iv, [semi, steps]] of Object.entries(M.IV)) {
      const n = M.parseName(M.spellIv(root, iv));
      assert.ok(n, `${root} ${iv}`);
      assert.equal(mod12(n.pc - r.pc), semi % 12, `${root} + ${iv} sounds wrong`);
      assert.equal((n.li - r.li + 7) % 7, steps % 7, `${root} + ${iv} has the wrong letter`);
    }
  }
});

test('major scales spell with one of each letter, flats in flat keys', () => {
  assert.deepEqual(M.scaleNames('C', 'major'), ['C', 'D', 'E', 'F', 'G', 'A', 'B']);
  assert.deepEqual(M.scaleNames('F', 'major'), ['F', 'G', 'A', 'Bb', 'C', 'D', 'E']);
  assert.deepEqual(M.scaleNames('Db', 'major'), ['Db', 'Eb', 'F', 'Gb', 'Ab', 'Bb', 'C']);
  assert.deepEqual(M.scaleNames('D', 'major'), ['D', 'E', 'F#', 'G', 'A', 'B', 'C#']);
  assert.deepEqual(M.scaleNames('Gb', 'major'), ['Gb', 'Ab', 'Bb', 'Cb', 'Db', 'Eb', 'F']);
  for (const root of ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb']) {
    const letters = M.scaleNames(root, 'major').map((n) => n[0]);
    assert.equal(new Set(letters).size, 7, `${root} major repeats a letter`);
    const flats = M.scaleNames(root, 'major').some((n) => n.includes('b'));
    const sharps = M.scaleNames(root, 'major').some((n) => n.includes('#'));
    assert.ok(!(flats && sharps), `${root} major mixes flats and sharps`);
  }
});

test('scale formulas: semitones from the root', () => {
  const want = {
    major: [0, 2, 4, 5, 7, 9, 11],
    dorian: [0, 2, 3, 5, 7, 9, 10],
    phrygian: [0, 1, 3, 5, 7, 8, 10],
    lydian: [0, 2, 4, 6, 7, 9, 11],
    mixolydian: [0, 2, 4, 5, 7, 9, 10],
    minor: [0, 2, 3, 5, 7, 8, 10],
    locrian: [0, 1, 3, 5, 6, 8, 10],
    harmonic: [0, 2, 3, 5, 7, 8, 11],
    melodic: [0, 2, 3, 5, 7, 9, 11],
    lydiandom: [0, 2, 4, 6, 7, 9, 10],
    altered: [0, 1, 3, 4, 6, 8, 10],
    wholetone: [0, 2, 4, 6, 8, 10],
    halfwhole: [0, 1, 3, 4, 6, 7, 9, 10],
    wholehalf: [0, 2, 3, 5, 6, 8, 9, 11],
    majpent: [0, 2, 4, 7, 9],
    minpent: [0, 3, 5, 7, 10],
    blues: [0, 3, 5, 6, 7, 10],
    bebopdom: [0, 2, 4, 5, 7, 9, 10, 11]
  };
  assert.deepEqual(Object.keys(M.SCALES).sort(), Object.keys(want).sort(), 'a scale was added or removed: update this test');
  for (const [k, semis] of Object.entries(want)) {
    assert.deepEqual(pcs(M.scaleNames('C', k)).map(mod12), semis, k);
    assert.deepEqual(pcs(M.scaleNames('Eb', k)).map((p) => mod12(p - 3)), semis, `${k} on Eb`);
  }
});

test('chord formulas: semitones from the root, and spellings', () => {
  const want = {
    maj: [0, 4, 7], min: [0, 3, 7], dim: [0, 3, 6], aug: [0, 4, 8], sus4: [0, 5, 7],
    6: [0, 4, 7, 9], m6: [0, 3, 7, 9], maj7: [0, 4, 7, 11], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10],
    m7b5: [0, 3, 6, 10], dim7: [0, 3, 6, 9], mMaj7: [0, 3, 7, 11],
    9: [0, 4, 7, 10, 2], m9: [0, 3, 7, 10, 2], maj9: [0, 4, 7, 11, 2], 13: [0, 4, 7, 10, 2, 9],
    '7b9': [0, 4, 7, 10, 1], '7#9': [0, 4, 7, 10, 3], '7#11': [0, 4, 7, 10, 6],
    alt: [0, 4, 10, 3, 8], '7sus': [0, 5, 7, 10]
  };
  assert.deepEqual(Object.keys(M.CHORDS).sort(), Object.keys(want).sort(), 'a chord was added or removed: update this test');
  for (const [q, semis] of Object.entries(want)) {
    for (const root of ['C', 'Bb', 'F#']) {
      const r = M.parseName(root).pc;
      assert.deepEqual(pcs(M.chordNames(root, q)).map((p) => mod12(p - r)).sort((a, b) => a - b), [...semis].sort((a, b) => a - b), `${root}${q}`);
    }
  }
  assert.deepEqual(M.chordNames('C', 'dim7'), ['C', 'Eb', 'Gb', 'Bbb']); // diminished 7th is a double flat
  assert.deepEqual(M.chordNames('Bb', 'm7b5'), ['Bb', 'Db', 'Fb', 'Ab']);
  assert.deepEqual(M.chordNames('F', '7'), ['F', 'A', 'C', 'Eb']);
  assert.deepEqual(M.chordNames('G', 'alt'), ['G', 'B', 'F', 'A#', 'Eb']); // #9 is a sharp 9, b13 a flat 13
});

test('parseChord reads common symbols and aliases', () => {
  const q = (s) => M.parseChord(s) && M.parseChord(s).q;
  assert.deepEqual(M.parseChord('Bb-7'), { root: 'Bb', pc: 10, q: 'm7', bass: null });
  assert.deepEqual(M.parseChord('C/E'), { root: 'C', pc: 0, q: 'maj', bass: 'E' });
  assert.equal(q('CΔ'), 'maj7');
  assert.equal(q('Cø'), 'm7b5');
  assert.equal(q('Co7'), 'dim7');
  assert.equal(q('Ebmaj7'), 'maj7');
  assert.equal(q('G7alt'), 'alt');
  assert.equal(q('Am'), 'min');
  assert.equal(M.parseChord('Cxyz'), null);
  for (const k of Object.keys(M.CHORDS)) {
    const sym = M.chordSym('D', k);
    assert.equal(q(sym), k, `${sym} does not read back as ${k}`);
  }
});

test('rootless voicings: A and B forms in C', () => {
  const v = (s, t) => { const x = M.voicing(s, t); return [x.names, x.ivs, x.midis]; };
  assert.deepEqual(v('Cmaj7', 'A'), [['E', 'G', 'B', 'D'], ['3', '5', '7', '9'], [52, 55, 59, 62]]);
  assert.deepEqual(v('Cmaj7', 'B'), [['B', 'D', 'E', 'G'], ['7', '9', '3', '5'], [59, 62, 64, 67]]);
  assert.deepEqual(v('Dm7', 'A'), [['F', 'A', 'C', 'E'], ['b3', '5', 'b7', '9'], [53, 57, 60, 64]]);
  assert.deepEqual(v('G7', 'A'), [['B', 'E', 'F', 'A'], ['3', '13', 'b7', '9'], [59, 64, 65, 69]]);
  assert.deepEqual(v('G7', 'B'), [['F', 'A', 'B', 'E'], ['b7', '9', '3', '13'], [53, 57, 59, 64]]);
  assert.deepEqual(v('G7alt', 'A'), [['B', 'Eb', 'F', 'A#'], ['3', 'b13', 'b7', '#9'], [59, 63, 65, 70]]);
  assert.deepEqual(M.voicing('Bbmaj7', 'A').names, ['D', 'F', 'A', 'C']);
  assert.deepEqual(M.voicing('Ebm7', 'A').names, ['Gb', 'Bb', 'Db', 'F']);
});

test('augmented chords voice as a dominant 7#5 and keep the raised fifth', () => {
  const v = (s, t) => { const x = M.voicing(s, t); return [x.names, x.ivs, x.midis]; };
  assert.deepEqual(v('C+', 'A'), [['E', 'G#', 'Bb', 'D'], ['3', '#5', 'b7', '9'], [52, 56, 58, 62]]);
  assert.deepEqual(v('C+', 'B'), [['Bb', 'D', 'E', 'G#'], ['b7', '9', '3', '#5'], [58, 62, 64, 68]]);
  assert.deepEqual(M.voicing('Gaug', 'A').names, ['B', 'D#', 'F', 'A']);
  assert.deepEqual(M.voicing('Bb+', 'A').names, ['D', 'F#', 'Ab', 'C']);
});

test('every voicing: no root, ascending, from Eb3 up, names match the sound', () => {
  for (const root of ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']) {
    for (const k of Object.keys(M.CHORDS)) {
      const sym = M.chordSym(root, k);
      for (const t of ['A', 'B']) {
        const x = M.voicing(sym, t);
        if (!x) continue;
        assert.ok(x.midis[0] >= 51 && x.midis[0] < 63, `${sym} ${t} starts at ${x.midis[0]}`);
        for (let i = 1; i < x.midis.length; i++) assert.ok(x.midis[i] > x.midis[i - 1], `${sym} ${t} is not ascending`);
        assert.deepEqual(x.midis.map(mod12), pcs(x.names).map(mod12), `${sym} ${t} names do not match its notes`);
        // Rootless, except dim7: without its root it would be a three-note chord.
        if (k !== 'dim7') assert.ok(!x.ivs.includes('R'), `${sym} ${t} has the root`);
      }
    }
  }
});

test('bestVoicing moves smoothly: ii-V-I alternates A and B', () => {
  const dm = M.voicing('Dm7', 'A');
  const g = M.bestVoicing('G7', dm.midis);
  assert.equal(g.type, 'B');
  assert.equal(M.bestVoicing('Cmaj7', g.midis).type, 'A');
  assert.equal(M.bestVoicing('G7', null).type, 'A');
});

test('diatonic sevenths in C and F', () => {
  assert.deepEqual(M.diatonic('C', true).map((d) => [d.sym, d.roman]), [
    ['Cmaj7', 'Imaj7'], ['Dm7', 'ii7'], ['Em7', 'iii7'], ['Fmaj7', 'IVmaj7'], ['G7', 'V7'], ['Am7', 'vi7'], ['Bm7b5', 'viiø7']
  ]);
  assert.deepEqual(M.diatonic('F', true).map((d) => d.sym), ['Fmaj7', 'Gm7', 'Am7', 'Bbmaj7', 'C7', 'Dm7', 'Em7b5']);
  assert.equal(M.romanFor(0, 'Dm7'), 'ii7');
  assert.equal(M.romanFor(0, 'Bbmaj7'), '♭VIImaj7');
});

test('transposeSym keeps flats unless sharps are asked for', () => {
  assert.equal(M.transposeSym('C7', 10), 'Bb7');
  assert.equal(M.transposeSym('Dm7', 1, false), 'Ebm7');
  assert.equal(M.transposeSym('Dm7', 1, true), 'D#m7');
});

test('scaleFor picks a scale from the chord and what follows', () => {
  assert.equal(M.scaleFor('Cmaj7'), 'major');             // no key: treat it as I
  assert.equal(M.scaleFor('Cmaj7', null, 'C'), 'major');  // I takes Ionian
  assert.equal(M.scaleFor('Fmaj7', null, 'C'), 'lydian'); // IV takes Lydian
  assert.equal(M.scaleFor('Fmaj7', 'G7', 0), 'lydian');   // key as a pitch class
  assert.equal(M.scaleFor('Dm7'), 'dorian');
  assert.equal(M.scaleFor('Bm7b5'), 'locrian');
  assert.equal(M.scaleFor('Cdim7'), 'wholehalf');
  assert.equal(M.scaleFor('G7#11'), 'lydiandom');
  assert.equal(M.scaleFor('G7', 'Cmaj7'), 'mixolydian');
  assert.equal(M.scaleFor('G7', 'Cm7'), 'altered');    // V7 to a minor i
  assert.equal(M.scaleFor('G7alt', 'Cmaj7'), 'altered');
  assert.equal(M.scaleFor('G7b9'), 'halfwhole');
});
