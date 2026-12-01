import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

globalThis.window = globalThis;
const require = createRequire(import.meta.url);
require('../music.js');
require('../data-standards.js');
require('../analysis.js');
const PP = globalThis.PP;
const A = PP.analysis;
const M = PP.music;

// Seeded random so failures reproduce.
function seeded(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

for (const kind of A.KINDS) {
  test(`${kind}: 300 questions, each with an engine answer that checks and an explanation`, () => {
    const rnd = seeded(kind.length * 7919 + 13);
    for (let i = 0; i < 300; i++) {
      const q = A.make(kind, rnd);
      assert.equal(q.kind, kind);
      assert.ok(q.prompt && q.prompt.length > 10, 'prompt');
      assert.ok(q.explain && q.explain.length > 30, `explanation for ${q.prompt}`);
      assert.ok(!/undefined|NaN|null/.test(q.prompt + q.explain + q.answer), `bad text: ${q.prompt} / ${q.explain}`);
      if (q.type === 'choice') {
        assert.ok(q.choices.includes(q.answer), `answer in choices: ${q.prompt}`);
        assert.equal(new Set(q.choices).size, q.choices.length, `distinct choices: ${q.choices}`);
        assert.ok(q.choices.length >= 2);
        assert.equal(A.grade(q, q.answer).ok, true);
        const wrong = q.choices.find((c) => c !== q.answer);
        assert.equal(A.grade(q, wrong).ok, false);
      } else {
        const r = A.grade(q, q.answer);
        assert.equal(r.ok, true, `typed answer ${q.answer} should pass for: ${q.prompt} ${r.note || ''}`);
        assert.equal(A.grade(q, (q.answerList || []).join(', ')).ok, true, 'ASCII answer passes');
      }
      if (q.seq) assert.ok(q.midis && q.midis.length >= 3);
    }
  });
}

test('roman numerals match the engine', () => {
  const rnd = seeded(5);
  for (let i = 0; i < 200; i++) {
    const q = A.make('roman', rnd);
    const sym = q.prompt.match(/for (.+)\?$/)[1];
    assert.ok(q.answer.length >= 1, sym);
  }
  assert.equal(M.romanFor(3, 'Fm7'), 'ii7');
  assert.equal(M.romanFor(0, 'Abmaj7'), '♭VImaj7');
});

test('ii-V-I finder: Autumn Leaves A section has two (one major, one minor)', () => {
  const s = PP.STANDARDS.find((x) => x.id === 'autumn-leaves');
  const bars = s.chart.split('|').map((b) => b.trim().split(/\s+/)).slice(0, 8);
  const r = A.findIIVI(bars);
  assert.equal(r.found.length, 2);
  assert.equal(r.found[0].target, 'Bb');
  assert.equal(r.found[0].minor, false);
  assert.equal(r.found[1].target, 'G');
  assert.equal(r.found[1].minor, true);
});

test('ii-V-I finder ignores ii-Vs that do not resolve', () => {
  const r = A.findIIVI([['Dm7'], ['G7'], ['Em7'], ['A7']]);
  assert.equal(r.found.length, 0);
  assert.equal(r.open.length, 2);
});

test('spelling check: right sounds but wrong letters is not counted', () => {
  const rnd = seeded(77);
  let q;
  do { q = A.make({ kinds: ['spell'], qualities: ['m7'] }, rnd); } while (!/♭/.test(q.answer));
  const enh = q.answerList.map((n) => M.pcName(A.noteInfo(n).pc, true));
  if (enh.join() !== q.answerList.join()) {
    const r = A.grade(q, enh.join(' '));
    assert.equal(r.ok, false);
    assert.match(r.note, /spelling/);
  }
  assert.equal(A.grade(q, q.answerList.slice().reverse().join(' ')).ok, true, 'any order is fine');
});

test('degree labels count letters', () => {
  assert.equal(A.degreeOf('Db', 'Fb'), '♭3');
  assert.equal(A.degreeOf('C', 'Gb'), '♭5');
  assert.equal(A.degreeOf('C', 'G#'), '♯5');
  assert.equal(A.degreeOf('C', 'Bbb'), '♭♭7');
  assert.equal(A.degreeOf('C', 'D', true), '9');
});

test('transpose check accepts typed flats and rejects enharmonic roots', () => {
  const rnd = seeded(3);
  for (let i = 0; i < 100; i++) {
    const q = A.make('transpose', rnd);
    assert.equal(A.grade(q, q.answerList.join(' ').toLowerCase()).ok, true, 'lower case ok');
    const bad = q.answerList.map((c) => { const p = M.parseChord(c); return M.chordSym(M.pcName(p.pc, !/#/.test(p.root)), p.q); });
    if (bad.join() !== q.answerList.join()) assert.equal(A.grade(q, bad.join(' ')).ok, false);
  }
});

test('every drill quiz names kinds the engine can make', () => {
  require('../data-drills.js');
  const withQuiz = PP.DRILLS.filter((d) => d.quiz);
  assert.ok(withQuiz.length >= 8, `only ${withQuiz.length} quiz drills`);
  for (const d of withQuiz) {
    for (const k of d.quiz) assert.ok(A.KINDS.includes(k), `${d.id}: unknown kind ${k}`);
    assert.ok(A.make(d.quiz).prompt, d.id);
  }
});

test('form names', () => {
  const f = Object.fromEntries(PP.STANDARDS.map((s) => [s.id, A.formOf(s)]));
  assert.equal(f['autumn-leaves'], 'AABC');
  assert.equal(f['f-blues'], '12-bar blues');
  assert.equal(f['a-train'], 'AABA');
});
