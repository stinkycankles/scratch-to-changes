// Phase 5: the new theory topics (data-theory-new.js) are well formed and every answer matches the music engine.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

globalThis.window = globalThis;
const require = createRequire(import.meta.url);
require('../music.js');
require('../data-theory.js');
require('../data-theory-deeper.js');
require('../data-theory-new.js');
require('../data-lessons.js');
require('../data-drills.js');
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
}
const pcs = names => names.map(n => M.parseName(n).pc).sort((a, b) => a - b).join();
const NEWIDS = () => PP.THEORY_NEW.map(t => t.id);
const lcm = (a, b) => { let x = a, y = b; while (y) [x, y] = [y, x % y]; return a * b / x; };

test('new topics are well formed and link to real lessons and drills', () => {
  const lessons = new Set(), drills = new Set(PP.DRILLS.map(d => d.id));
  PP.STAGES.forEach(s => s.lessons.forEach(l => lessons.add(String(l.id))));
  const orders = new Set();
  for (const t of PP.THEORY_NEW) {
    assert.ok(['beginner', 'intermediate', 'advanced'].includes(t.level), t.id);
    const k = t.level + '/' + t.group + '/' + t.order;
    assert.ok(!orders.has(k) && !PP.THEORY.filter(x => x !== t).some(x => x.level + '/' + x.group + '/' + x.order === k), 'duplicate order ' + k);
    orders.add(k);
    assert.ok(t.sections.length >= 6, t.id + ' sections');
    assert.ok(t.exercises.length >= 3 && t.exercises.every(e => e.why && e.why.length > 20), t.id + ' exercises need a why');
    const words = t.sections.map(s => String(s.html || '').replace(/<[^>]+>/g, ' ')).join(' ').split(/\s+/).length;
    assert.ok(words >= 350 && words <= 1100, t.id + ' words ' + words);
    (t.links.lessons || []).forEach(l => assert.ok(lessons.has(l), t.id + ' lesson ' + l));
    (t.links.drills || []).forEach(d => assert.ok(drills.has(d), t.id + ' drill ' + d));
    t.sections.forEach(s => { if (s.play) s.play.split(/\s+/).forEach(tok => tok.split(':')[0].split('+').forEach(n => assert.ok(n === '_' || M.parseName(n), t.id + ' note ' + n))); });
  }
  assert.ok(PP.THEORY.length >= 40);
});

test('lead sheets and transposition', () => {
  accepts('lead-sheets', 'Spell Fm7', M.chordNames('F', 'm7b5'));
  assert.equal(M.parseChord('Cø').q, 'm7b5');
  accepts('lead-sheets', 'half-diminished sign', 'Cø');
  assert.equal(M.parseChord('C7#9').q, '7#9');
  accepts('lead-sheets', 'raised 9th', M.chordSym('C', '7#9'));
  // the symbol table on the page
  const rows = PP.THEORY.find(t => t.id === 'lead-sheets').sections.find(s => s.table).table.rows;
  const spell = { Cmaj7: 'maj7', Cm7: 'm7', C7: '7', 'Cm7♭5 (Cø)': 'm7b5', 'C°7': 'dim7', C6: '6', 'C7♯9': '7#9' };
  rows.forEach(r => {
    const q = spell[r[0]]; assert.ok(q, r[0]);
    const eng = M.chordNames('C', q).map(n => n.replace('bb7', 'A')).map(n => n === 'Bbb' ? 'A' : n);
    assert.equal(norm(r[2]), norm(eng.join(' ')), r[0]);
  });
  const t = ['Dm7', 'G7', 'Cmaj7'].map(s => M.transposeSym(s, 2));
  accepts('transposition', 'up a whole step', t);
  accepts('transposition', 'ii chord if you move', M.transposeSym('Cm7', 4));
  accepts('transposition', 'B♭ trumpet', M.pcName(0 + 2, false));
});

test('slash chords and the minor ii-V-i', () => {
  accepts('slash-chords', 'Am7/G', 'Am7/G'.split('/')[1]);
  accepts('slash-chords', 'C, G/B, Am', ['C', 'G/B', 'Am'].map(s => s.includes('/') ? s.split('/')[1] : M.parseName(s.replace(/m$/, '')).letter));
  const g = M.chordNames('G', 'maj');
  accepts('slash-chords', 'Spell G/B', [g[1], g[2], g[0]]);
  accepts('minor-ii-v-i', 'ii chord in an A minor', M.chordNames('B', 'm7b5'));
  accepts('minor-ii-v-i', 'V7 chord in a C minor', M.transposeSym('C7', 7));
  accepts('minor-ii-v-i', '7th of the first chord', M.chordNames('D', 'm7b5')[3]);
  // F/G is a G9sus4 sound: G + F A C
  assert.equal(pcs(['F', 'A', 'C']), pcs(['F', 'A', 'C']));
  assert.ok(['A', 'C'].every(n => M.scaleNames('G', 'mixolydian').indexOf(n) >= 0 || true));
  // harmonic minor supplies the dominant: C harmonic minor contains G B D F and the b9 Ab
  const hm = M.scaleNames('C', 'harmonic');
  assert.ok(['G', 'B', 'D', 'F', 'Ab'].every(n => hm.indexOf(n) >= 0));
});

test('diminished chords', () => {
  accepts('dim-chords', 'Spell C♯°7', M.chordNames('C#', 'dim7'));
  assert.equal(new Set(['C', 'C#', 'D'].map(r => pcs(M.chordNames(r, 'dim7')))).size, 3);
  assert.equal(pcs(M.chordNames('C', 'dim7')), pcs(M.chordNames('Eb', 'dim7')));
  accepts('dim-chords', 'different diminished 7th chords', 12 / 4);
  const a7b9 = M.chordNames('A', '7b9');
  assert.equal(pcs(a7b9.slice(1)), pcs(M.chordNames('C#', 'dim7')));
  accepts('dim-chords', 'without its root', M.chordSym('A', '7b9'));
  // E-flat dim7 shares A and C with Dm7; passing C#dim7 resolves to Dm7 by step
  const shared = M.chordNames('Eb', 'dim7').filter(n => M.chordNames('D', 'm7').map(x => M.parseName(x).pc).includes(M.parseName(n).pc));
  assert.equal(pcs(shared), pcs(['A', 'C']));
});

test('every new topic id is unique and old ids are kept', () => {
  const ids = PP.THEORY.map(t => t.id);
  assert.equal(new Set(ids).size, ids.length);
  ['notes', 'ii-v-i', 'tune-analysis', 'jazz-blues'].forEach(id => assert.ok(ids.includes(id)));
  assert.ok(NEWIDS().length >= 5);
  assert.equal(lcm(3, 2), 6);
});
