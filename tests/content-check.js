// content-check.js: reruns the Phase 1 content fixes against the music engine.
// Run: node tests/content-check.js  (exits 1 if any check fails)
global.window = global;
require('../music.js');
require('../audio.js');
require('../data-lessons.js');
require('../data-theory.js');
const PP = global.PP;
const M = PP.music;

const results = [];
function check(name, fn) {
  try { const msg = fn(); results.push({ name, ok: msg === true || msg === undefined, msg: msg === true ? '' : msg }); }
  catch (e) { results.push({ name, ok: false, msg: e.message }); }
}
const lesson = (id) => PP.allLessons().find((l) => l.id === id);
const topic = (id) => PP.THEORY.find((t) => t.id === id);
const text = (x) => JSON.stringify(x, (k, v) => (k === 'stage' ? undefined : v)).replace(/<[^>]+>/g, '').replace(/\u2019/g, '’');
const pcs = (midis) => midis.map((m) => ((m % 12) + 12) % 12);
const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

// a. dim7 gets whole-half; 7b9 keeps half-whole.
check('a. whole-half scale is W H W H W H W H', () => {
  const p = pcs(M.scaleMidis(60, 'wholehalf'));
  return same(p.slice(0, 8), [0, 2, 3, 5, 6, 8, 9, 11]) || 'got ' + p;
});
check('a. dim7 uses whole-half, 7b9 uses half-whole', () =>
  (M.scaleFor('Cdim7') === 'wholehalf' && M.scaleFor('G7b9') === 'halfwhole') || 'dim7 ' + M.scaleFor('Cdim7') + ', 7b9 ' + M.scaleFor('G7b9'));

// b. Lesson 6.2: Charleston = beat 1 for 1.5 beats, then the "and" of 2, each bar four beats.
check('b. 6.2 Charleston lands on 1 and the "and" of 2', () => {
  const ex = lesson('6.2').ex.find((e) => /Charleston/.test(e.t));
  const ev = PP.audio.parseSeq(ex.play);
  let t = 0; const hits = [];
  for (const e of ev) { if (e.midis.length) hits.push(t % 4); t += e.beats; }
  if (t % 4 !== 0) return 'total beats ' + t + ' is not whole bars';
  return same(hits, [0, 1.5, 0, 1.5]) || 'onsets ' + hits;
});

// c. Lesson 4.5: Petzold.
check('c. 4.5 credits Petzold for the Minuet in G', () => {
  const s = text(lesson('4.5'));
  if (!/Petzold/.test(s)) return 'Petzold missing';
  return !/Bach's Minuet|Minuet in G by (J\. ?S\. |Johann Sebastian )?Bach/.test(s) || 'still credits Bach';
});

// d. Lesson 2.4: Ode to Joy LH C C C G.
check('d. 2.4 left hand is C, C, C, then G', () => {
  const ex = lesson('2.4').ex.find((e) => /^C3\+E3\+G3/.test(e.play || ''));
  if (!ex) return 'left-hand exercise not found';
  const roots = PP.audio.parseSeq(ex.play).filter((e) => e.midis.length).map((e) => M.pcName(Math.min(...e.midis) % 12));
  const names = PP.audio.parseSeq(ex.play).map((e) => pcs(e.midis).sort((x, y) => x - y).join(','));
  return same(names, ['0,4,7', '0,4,7', '0,4,7', '2,7,11']) || 'chords ' + names + ' roots ' + roots;
});

// e. Intervals: augmented wording and the major-scale method.
check('e. Intervals explains augmented and the major-scale method', () => {
  const s = text(topic('intervals') || PP.THEORY.find((t) => /Intervals/i.test(t.title)));
  if (!/perfect interval made a half step bigger is augmented/i.test(s)) return 'augmented rule missing';
  return /major scale/i.test(s) || 'major-scale method missing';
});

// f. Related ii: the m7 a fifth above the dominant root. No "Am7 D7 before Dm7".
check('f. related ii example is a fifth above its dominant', () => {
  const all = text(PP.THEORY) + text(PP.allLessons());
  if (/Am7 D7 before Dm7/.test(all)) return 'old Am7 D7 example remains';
  const ii = M.parseChord('Em7'), v = M.parseChord('A7');
  return (ii.pc - v.pc + 12) % 12 === 7 || 'Em7 is not a fifth above A7';
});
check('f. 8.3 and Substitution use Em7 A7', () =>
  (/Em7 A7/.test(text(lesson('8.3'))) && /Em7 A7/.test(text(PP.THEORY))) || 'Em7 A7 example missing');

// g. Lesson 1.1: two names per black key.
check('g. 1.1 says every black key has two names', () =>
  /every black key has two names/i.test(text(lesson('1.1'))) || 'wording missing');

// h. Lesson 4.4: ballad arpeggio text matches the notes.
check('h. 4.4 arpeggio text matches the play string', () => {
  const l = lesson('4.4');
  const ex = l.ex.find((e) => e.play === 'C3 G3 C4 E4 G4 E4 C4 G3');
  if (!ex) return 'arpeggio exercise not found';
  const want = 'root, 5th, octave, 3rd, 5th, 3rd, octave, 5th';
  const role = { 0: 'root', 7: '5th', 12: 'octave', 16: '3rd', 19: '5th' };
  const got = PP.audio.parseSeq(ex.play).map((e) => role[e.midis[0] - 48]).join(', ');
  if (got !== want) return 'notes read ' + got;
  return (text(ex).toLowerCase().includes(want) && text(l).toLowerCase().split(want).length > 2) || 'text does not say ' + want;
});

// i, j. scaleFor with key context.
check('i. maj7: Ionian on I, Lydian on IV', () =>
  (M.scaleFor('Cmaj7', null, 'C') === 'major' && M.scaleFor('Fmaj7', null, 'C') === 'lydian') || 'got ' + M.scaleFor('Cmaj7', null, 'C') + '/' + M.scaleFor('Fmaj7', null, 'C'));
check('i. bII7 tritone sub gets Lydian dominant', () => M.scaleFor('Db7', 'Cmaj7') === 'lydiandom' || 'got ' + M.scaleFor('Db7', 'Cmaj7'));
check('j. sus chords get Mixolydian', () => M.scaleFor('G7sus') === 'mixolydian' || 'got ' + M.scaleFor('G7sus'));

// k. Modal interchange: backdoor dominant and ii7 to iiø7.
check('k. Substitution explains the backdoor dominant and ii7 to iiø7', () => {
  const s = text(PP.THEORY);
  if (!/backdoor/i.test(s) || !/Fm7 B♭7 Cmaj7/.test(s)) return 'backdoor iv7 ♭VII7 I missing';
  if (!/ii7 to iiø7/.test(s)) return 'ii7 to iiø7 missing';
  const b = M.parseChord('Bb7'), c = M.parseChord('Cmaj7');
  return (c.pc - b.pc + 12) % 12 === 2 || '♭VII7 does not sit a whole step below I';
});

// l. Lesson 7.1: clashes and chord tones.
check('l. 7.1 warns about clashes and says to land on chord tones', () => {
  const s = text(lesson('7.1'));
  return (/chord tones/i.test(s) && /clash/i.test(s)) || 'wording missing';
});

// m. Lesson 4.3: legato pedalling.
check('m. 4.3 says lift as the new chord is played, press just after', () => {
  const s = text(lesson('4.3'));
  return (/lift/i.test(s) && /just after/i.test(s)) || 'wording missing';
});

// n. Rhythm changes bridge: III7 VI7 II7 V7, each a fifth down.
check('n. rhythm changes bridge is a dominant cycle III7 VI7 II7 V7', () => {
  if (!/III7 VI7 II7 V7/.test(text(PP.THEORY))) return 'III7 VI7 II7 V7 missing';
  const roots = ['D7', 'G7', 'C7', 'F7'].map((x) => M.parseChord(x).pc);
  const fifths = roots.slice(1).every((r, i) => (roots[i] - r + 12) % 12 === 7);
  return (fifths && roots[3] === (M.parseChord('Bb').pc + 7) % 12) || 'bridge roots do not cycle to V of B♭';
});

const failed = results.filter((r) => !r.ok);
for (const r of results) console.log((r.ok ? 'ok   ' : 'FAIL ') + r.name + (r.ok ? '' : ': ' + r.msg));
console.log(`${results.length - failed.length}/${results.length} content checks pass`);
if (failed.length) process.exitCode = 1;
module.exports = { results };
