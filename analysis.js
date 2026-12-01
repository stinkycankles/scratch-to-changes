// Analysis quizzes (step 9): Roman numerals, ii-V-I spotting, transposing, spelling,
// naming chords on the staff and by ear, modes, chord-scale choices and form.
// Every answer comes from the music engine (music.js), and every question carries
// an explanation of the right answer. Questions are generated fresh each time.
(function () {
  'use strict';
  const PP = window.PP = window.PP || {};
  const M = PP.music;

  const MAJOR_KEYS = ['C', 'F', 'Bb', 'Eb', 'Ab', 'Db', 'G', 'D', 'A', 'E', 'B'];
  const MINOR_KEYS = { A: 'C', D: 'F', E: 'G', G: 'Bb', C: 'Eb', F: 'Ab', B: 'D' }; // minor → relative major
  const ROOTS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
  const DEG = ['1', '♭2', '2', '♭3', '3', '4', '♯4', '5', '♭6', '6', '♭7', '7'];
  const ORD = ['1st', '2nd', '3rd', '4th', '5th', '6th', '7th'];
  const LETTERS = 'CDEFGAB';
  const NAT = [0, 2, 4, 5, 7, 9, 11];
  const P = M.prettySym, pn = M.pretty;

  function pick(a, rnd) { return a[Math.floor((rnd || Math.random)() * a.length)]; }
  function shuffle(a, rnd) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor((rnd || Math.random)() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  // The answer plus up to n-1 distinct distractors, shuffled.
  function withDistractors(answer, pool, n, rnd) {
    const others = shuffle(pool.filter(function (x, i) { return x !== answer && pool.indexOf(x) === i; }), rnd).slice(0, n - 1);
    return shuffle([answer].concat(others), rnd);
  }
  function mod(n) { return ((n % 12) + 12) % 12; }
  function pcOf(sym) { const c = M.parseChord(sym); return c ? c.pc : null; }

  // Spelled note name → {letter index, accidental, pc}. Accepts C, c#, Bb, B♭, Ebb, F##.
  function noteInfo(s) {
    const m = /^([A-Ga-g])(bb|##|b|#)?$/.exec(String(s).replace(/♭/g, 'b').replace(/♯/g, '#').replace(/𝄫/g, 'bb').replace(/𝄪/g, '##'));
    if (!m) return null;
    const li = LETTERS.indexOf(m[1].toUpperCase());
    const acc = !m[2] ? 0 : m[2][0] === 'b' ? -m[2].length : m[2].length;
    return { name: m[1].toUpperCase() + (m[2] || ''), li: li, acc: acc, pc: mod(NAT[li] + acc) };
  }
  // Interval label of a spelled note above a spelled root, counted by letter (so Fb over Db is ♭3, not 2).
  function degreeOf(root, note, compound) {
    const r = noteInfo(root), n = noteInfo(note);
    const steps = (n.li - r.li + 7) % 7;
    const semis = mod(n.pc - r.pc);
    let diff = semis - NAT[steps];
    if (diff > 6) diff -= 12;
    if (diff < -6) diff += 12;
    const perfect = steps === 0 || steps === 3 || steps === 4;
    const num = compound && (steps === 1 || steps === 3 || steps === 5) ? steps + 8 : steps + 1;
    let pre = diff === 0 ? '' : diff > 0 ? '♯'.repeat(diff) : '♭'.repeat(-diff);
    if (perfect && steps === 0) pre = '';
    return pre + (steps === 0 ? 'R' : String(num));
  }
  function hasDouble(names) { return names.some(function (n) { return /bb$|##$/.test(n) && n.length > 2; }); }
  function listNames(a) { return a.map(pn).join(' '); }

  // Case-and-symbol tolerant answer normaliser (same rules as typed theory answers).
  function norm(s) {
    return String(s).toLowerCase()
      .replace(/♭/g, 'b').replace(/♯/g, '#').replace(/♮/g, '')
      .replace(/\bflat\b/g, 'b').replace(/\bsharp\b/g, '#')
      .replace(/[\s,.;:'"()\-–—/]+/g, '');
  }
  // Split typed note or chord lists: "Bb D F", "B flat, D, F", "Dm7 | G7 | Cmaj7".
  function tokens(s) {
    return String(s).replace(/♭/g, 'b').replace(/♯/g, '#').replace(/\s*\bflat\b/gi, 'b').replace(/\s*\bsharp\b/gi, '#')
      .split(/[\s,;|]+/).filter(Boolean);
  }
  function capFirst(t) { return t.charAt(0).toUpperCase() + t.slice(1); }

  // ---------- Roman numerals ----------
  function qRoman(opts, rnd) {
    let key, sym, where = '';
    const majors = (PP.STANDARDS || []).filter(function (s) { return !s.minor; });
    if (majors.length && (rnd || Math.random)() < 0.4) {
      const s = pick(majors, rnd);
      const bars = s.chart.split('|').map(function (b) { return b.trim().split(/\s+/); });
      const bi = Math.floor((rnd || Math.random)() * bars.length);
      sym = pick(bars[bi], rnd); key = s.key;
      where = '“' + s.title + '” is in ' + pn(key) + ' major. Bar ' + (bi + 1) + ' has ' + P(sym) + '. ';
    } else {
      key = pick(MAJOR_KEYS, rnd);
      const keyPc0 = noteInfo(key).pc, sh = M.useSharps(key);
      const dia = M.diatonic(key, true).map(function (c) { return c.sym; });
      // Common chromatic chords, built from C and moved into the key.
      const chrom = ['A7', 'D7', 'E7', 'Bbmaj7', 'Fm7', 'Abmaj7', 'F#m7b5', 'Bb7', 'Ebmaj7', 'C7', 'Dm7b5']
        .map(function (c) { return M.transposeSym(c, keyPc0, sh); });
      sym = (rnd || Math.random)() < 0.65 ? pick(dia, rnd) : pick(chrom, rnd);
      where = 'In ' + pn(key) + ' major: ';
    }
    const keyPc = noteInfo(key).pc;
    const answer = M.romanFor(keyPc, sym);
    const c = M.parseChord(sym);
    const d = mod(c.pc - keyPc);
    const dia = M.diatonic(key, true);
    const hit = dia.filter(function (x) { return x.sym === sym || (pcOf(x.sym) === c.pc && M.parseChord(x.sym).q === c.q); })[0];
    const lower = answer.charAt(answer.search(/[ivIV]/)) === answer.charAt(answer.search(/[ivIV]/)).toLowerCase();
    const pool = dia.map(function (x) { return M.romanFor(keyPc, x.sym); })
      .concat([M.romanFor(keyPc, M.chordSym(M.pcName(c.pc + 5, M.useSharps(key)), c.q)), M.romanFor(keyPc, M.chordSym(M.pcName(c.pc + 7, M.useSharps(key)), c.q))]);
    let explain = P(sym) + ' has its root on ' + pn(c.root) + ', the ' + DEG[d].replace(/\d/, function (n) { return ORD[n - 1]; }) + ' degree of ' + pn(key) + ' major. ' +
      (lower ? 'It is a minor-type chord (' + M.CHORDS[c.q].name.toLowerCase() + '), so the numeral is lower case' : 'It is a major-type chord (' + M.CHORDS[c.q].name.toLowerCase() + '), so the numeral is upper case') +
      ': ' + answer + '. ';
    explain += hit ? 'It belongs to the key: a ' + hit.func.toLowerCase() + ' chord.'
      : 'It is not one of the seven chords of the key, so the numeral shows the alteration: a borrowed or secondary chord.';
    return { kind: 'roman', type: 'choice', prompt: where + 'what is the Roman numeral for ' + P(sym) + '?',
      choices: withDistractors(answer, pool, 4, rnd), answer: answer, explain: explain };
  }

  // ---------- ii-V-I spotting ----------
  function flatChords(bars) {
    const out = [];
    bars.forEach(function (b, bi) {
      b.forEach(function (sym) {
        const last = out[out.length - 1];
        if (last && last.sym === sym) return;
        out.push({ sym: sym, bar: bi, c: M.parseChord(sym) });
      });
    });
    return out;
  }
  // Every complete ii-V-I: m7 / m7b5 (or m9), then a dominant a 4th up, then a non-dominant chord a 4th up.
  function findIIVI(bars) {
    const ch = flatChords(bars), found = [], open = [];
    for (let i = 0; i + 1 < ch.length; i++) {
      const a = ch[i].c, b = ch[i + 1].c;
      if (!a || !b) continue;
      const ii = a.q === 'm7' || a.q === 'm7b5' || a.q === 'm9';
      if (!ii || !M.isDominant(b.q) || mod(b.pc - a.pc) !== 5) continue;
      const n = ch[i + 2];
      if (n && n.c && mod(n.c.pc - b.pc) === 5 && !M.isDominant(n.c.q)) {
        found.push({ bar: ch[i].bar, endBar: n.bar, syms: [ch[i].sym, ch[i + 1].sym, n.sym], minor: M.isMinorQ(n.c.q) || n.c.q === 'mMaj7', target: n.c.root });
      } else open.push({ bar: ch[i].bar, syms: [ch[i].sym, ch[i + 1].sym] });
    }
    return { found: found, open: open };
  }
  function qIIVI(opts, rnd) {
    const tunes = (PP.STANDARDS || []).filter(function (s) { return s.chart; });
    const s = pick(tunes, rnd);
    const bars = s.chart.split('|').map(function (b) { return b.trim().split(/\s+/); });
    // One section of the tune (8 to 16 bars).
    let start = 0;
    const secs = s.sections.map(function (x) { const o = { label: x[0], start: start, len: x[1] }; start += x[1]; return o; });
    const sec = pick(secs, rnd);
    const part = bars.slice(sec.start, sec.start + sec.len);
    const r = findIIVI(part);
    const n = r.found.length;
    const answer = String(n);
    const choices = ['0', '1', '2', '3', '4'].filter(function (x) { return +x <= Math.max(4, n); });
    if (choices.indexOf(answer) < 0) choices.push(answer);
    function barRef(f) { return f.bar === f.endBar ? 'bar ' + (f.bar + 1) : 'bars ' + (f.bar + 1) + '–' + (f.endBar + 1); }
    let explain = 'A ii–V–I is a minor 7 or half-diminished chord, then a dominant 7 a 4th up, then a major or minor chord a 4th above that. ';
    explain += n ? 'This section has ' + n + ': ' + r.found.map(function (f) {
      return barRef(f) + ' (' + f.syms.map(P).join(' → ') + ', resolving to ' + pn(f.target) + (f.minor ? ' minor' : ' major') + ')';
    }).join('; ') + '.' : 'This section has none.';
    if (r.open.length) explain += ' Not counted: ' + r.open.map(function (o) { return o.syms.map(P).join(' → ') + ' in bar ' + (o.bar + 1); }).join('; ') + ', a ii–V that moves on without landing on its I.';
    return { kind: 'iiv', type: 'choice',
      prompt: 'Here is the ' + sec.label + ' section of “' + s.title + '” (key of ' + pn(s.key) + (s.minor ? ' minor' : '') + '). How many complete ii–V–Is does it have?',
      chart: part.map(function (b) { return b.map(P).join(' '); }), barStart: sec.start + 1,
      choices: choices, answer: answer, explain: explain, found: r.found };
  }

  // ---------- transposing ----------
  const TEMPLATES = [
    { from: 'C', chords: ['Dm7', 'G7', 'Cmaj7'], name: 'a major ii–V–I' },
    { from: 'C', chords: ['Cmaj7', 'Am7', 'Dm7', 'G7'], name: 'a I–vi–ii–V turnaround' },
    { from: 'C', chords: ['Em7', 'A7', 'Dm7', 'G7', 'Cmaj7'], name: 'a iii–VI–ii–V–I' },
    { from: 'C', chords: ['Cmaj7', 'C7', 'Fmaj7', 'Fm7', 'Cmaj7'], name: 'I–I7–IV–iv–I' },
    { from: 'C', chords: ['Fmaj7', 'Bb7', 'Cmaj7'], name: 'IV–♭VII7–I (the backdoor)' },
    { from: 'C', chords: ['Dm7b5', 'G7', 'Cm7'], name: 'a minor ii–V–i', minor: true },
    { from: 'C', chords: ['Cm7', 'Fm7', 'Dm7b5', 'G7'], name: 'a minor i–iv–ii–V', minor: true }
  ];
  function qTranspose(opts, rnd) {
    const t = pick(TEMPLATES, rnd);
    let to, sharps, srcKey = t.from;
    // Start from a random key, too, so it isn't always "from C".
    if (t.minor) {
      const ks = Object.keys(MINOR_KEYS);
      srcKey = pick(ks, rnd);
      do { to = pick(ks, rnd); } while (to === srcKey);
      sharps = M.useSharps(MINOR_KEYS[to]);
    } else {
      srcKey = pick(MAJOR_KEYS, rnd);
      do { to = pick(MAJOR_KEYS, rnd); } while (to === srcKey);
      sharps = M.useSharps(to);
    }
    const srcSharps = t.minor ? M.useSharps(MINOR_KEYS[srcKey]) : M.useSharps(srcKey);
    const src = t.chords.map(function (c) { return M.transposeSym(c, mod(noteInfo(srcKey).pc - noteInfo(t.from).pc), srcSharps); });
    const shift = mod(noteInfo(to).pc - noteInfo(srcKey).pc);
    const ans = src.map(function (c) { return M.transposeSym(c, shift, sharps); });
    const kname = function (k) { return pn(k) + (t.minor ? ' minor' : ' major'); };
    const up = shift <= 6 ? 'up ' + shift : 'down ' + (12 - shift);
    const explain = 'From ' + kname(srcKey) + ' to ' + kname(to) + ' every root moves ' + up + ' half step' + ((shift <= 6 ? shift : 12 - shift) === 1 ? '' : 's') +
      ' and every chord keeps its quality. This is ' + t.name + ', so in ' + kname(to) + ' it reads ' + ans.map(P).join(' – ') +
      '. Spell the roots the way the new key does (' + (sharps ? 'sharps' : 'flats') + ' in ' + kname(to) + ').';
    return { kind: 'transpose', type: 'text',
      prompt: 'Transpose ' + src.map(P).join(' – ') + ' from ' + kname(srcKey) + ' to ' + kname(to) + '.',
      placeholder: 'e.g. ' + src.slice(0, 2).join(' '), answer: ans.map(P).join(' '), answerList: ans, explain: explain,
      check: function (input) {
        const got = tokens(input).map(capFirst);
        if (got.length !== ans.length) return { ok: false, note: 'Type ' + ans.length + ' chords, one for each in the original.' };
        let spellingOnly = true;
        for (let i = 0; i < ans.length; i++) {
          const a = M.parseChord(ans[i]), g = M.parseChord(got[i]);
          if (!g || g.pc !== a.pc || g.q !== a.q) { spellingOnly = false; break; }
        }
        const exact = spellingOnly && got.every(function (g, i) { return M.parseChord(g).root === M.parseChord(ans[i]).root; });
        if (exact) return { ok: true };
        if (spellingOnly) return { ok: false, note: 'Right sounds, but spell the roots for ' + kname(to) + '.' };
        return { ok: false };
      } };
  }

  // ---------- spelling ----------
  const SPELL_Q = ['maj', 'min', 'dim', 'aug', 'sus4', '6', 'm6', 'maj7', '7', 'm7', 'm7b5', 'dim7', 'mMaj7', '9', 'm9'];
  function chordQuestionRoot(qs, rnd) {
    for (let k = 0; k < 50; k++) {
      const root = pick(ROOTS, rnd), q = pick(qs, rnd);
      const names = M.chordNames(root, q);
      if (!hasDouble(names)) return { root: root, q: q, names: names };
    }
    return { root: 'C', q: 'maj7', names: M.chordNames('C', 'maj7') };
  }
  function formula(root, names) {
    return names.map(function (n, i) { return pn(n) + ' (' + degreeOf(root, n, i >= 4 || (i === 3 && noteInfo(n) && degreeOf(root, n) === '2')) + ')'; }).join(', ');
  }
  function qSpell(opts, rnd) {
    const c = chordQuestionRoot((opts && opts.qualities) || SPELL_Q, rnd);
    const sym = M.chordSym(c.root, c.q);
    const ans = c.names;
    const explain = P(sym) + ' is a ' + M.CHORDS[c.q].name.toLowerCase() + ': ' + formula(c.root, ans) +
      '. Count the letters first (every other letter from ' + pn(c.root) + '), then add the sharps or flats the intervals need.';
    return { kind: 'spell', type: 'text', prompt: 'Spell ' + P(sym) + ', from the root up.',
      placeholder: 'e.g. C E G', answer: listNames(ans), answerList: ans, explain: explain,
      check: function (input) {
        const got = tokens(input).map(noteInfo);
        if (got.some(function (g) { return !g; })) return { ok: false, note: 'Use letter names like B♭ or Bb, F♯ or F#.' };
        const want = ans.map(noteInfo);
        const nameSet = function (a) { return a.map(function (x) { return x.name; }).sort().join(' '); };
        const pcSet = function (a) { return a.map(function (x) { return x.pc; }).sort().join(' '); };
        if (got.length === want.length && nameSet(got) === nameSet(want)) return { ok: true, note: got[0].name !== want[0].name ? 'All the right notes (start on the root next time).' : '' };
        if (got.length === want.length && pcSet(got) === pcSet(want)) return { ok: false, note: 'Right keys, wrong spelling: each chord tone needs its own letter.' };
        return { ok: false };
      } };
  }

  // ---------- name it on the staff ----------
  const STAFF_Q = ['maj', 'min', 'dim', 'aug', 'maj7', '7', 'm7', 'm7b5', 'dim7', '6', 'm6', 'sus4'];
  function withOct(name, midi) {
    for (let o = 1; o <= 7; o++) { const p = M.parseName(name + o); if (p && p.midi === midi) return name + o; }
    return null;
  }
  function chordSeq(root, q, lo) {
    const names = M.chordNames(root, q);
    const mids = M.chordMidis(root, q, M.rootMidiNear(noteInfo(root).pc, lo));
    return { names: names, midis: mids, seq: names.map(function (n, i) { return withOct(n, mids[i]); }).join('+') + ':4' };
  }
  function qualityPool(q, qs) {
    const near = { maj: ['min', 'aug', 'sus4', '6'], min: ['maj', 'dim', 'm6'], dim: ['min', 'm7b5', 'dim7'], aug: ['maj', '7'],
      maj7: ['7', '6', 'mMaj7', 'm7'], '7': ['maj7', 'm7', '7sus'], m7: ['m7b5', '7', 'm6', 'mMaj7'], m7b5: ['m7', 'dim7', 'dim'],
      dim7: ['m7b5', 'dim', '7b9'], '6': ['maj7', 'm6', 'maj'], m6: ['m7', '6', 'm7b5'], sus4: ['maj', '7sus', 'min'] };
    return (near[q] || []).concat(qs);
  }
  function qStaff(opts, rnd) {
    const qs = (opts && opts.qualities) || STAFF_Q;
    const c = chordQuestionRoot(qs, rnd);
    const s = chordSeq(c.root, c.q, 57);
    const sym = M.chordSym(c.root, c.q);
    const pool = qualityPool(c.q, qs).map(function (q) { return P(M.chordSym(c.root, q)); });
    const answer = P(sym);
    const explain = 'The notes are ' + formula(c.root, s.names) + '. Stacked from the root that makes ' + answer + ', a ' + M.CHORDS[c.q].name.toLowerCase() + '.';
    return { kind: 'staff', type: 'choice', prompt: 'Name this chord. The lowest note is the root.', seq: s.seq, midis: s.midis,
      choices: withDistractors(answer, pool, 4, rnd), answer: answer, explain: explain };
  }

  // ---------- name it by ear ----------
  const EAR_SETS = {
    triads: ['maj', 'min', 'dim', 'aug'],
    sevenths: ['maj7', '7', 'm7', 'm7b5', 'dim7'],
    all: ['maj', 'min', 'dim', 'aug', 'sus4', 'maj7', '7', 'm7', 'm7b5', 'dim7', 'mMaj7']
  };
  const SOUND = {
    maj: 'bright and settled', min: 'darker, still settled', dim: 'tense and narrow, two minor 3rds stacked', aug: 'unsettled and floating, two major 3rds stacked',
    sus4: 'open with no 3rd, wants to fall to the 3rd', maj7: 'soft and dreamy, the 7th a half step under the octave',
    '7': 'bluesy, with a tritone between 3 and ♭7 that wants to resolve', m7: 'mellow and smooth, minor with a soft ♭7',
    m7b5: 'dark and restless, the ii of a minor key', dim7: 'all minor 3rds, symmetrical and very tense', mMaj7: 'minor with a sharp, film-noir major 7th'
  };
  function qEar(opts, rnd) {
    const set = EAR_SETS[(opts && opts.set) || 'all'] || EAR_SETS.all;
    const q = pick(set, rnd);
    const root = pick(['C', 'D', 'Eb', 'F', 'G', 'A', 'Bb'], rnd);
    const s = chordSeq(root, q, 50);
    const answer = M.CHORDS[q].name;
    const explain = 'It was ' + P(M.chordSym(root, q)) + ' (' + listNames(s.names) + '): a ' + answer.toLowerCase() + '. Listen for: ' + SOUND[q] + '.';
    return { kind: 'ear', type: 'choice', prompt: 'Play the chord and name its quality.', midis: s.midis, autoplay: true,
      choices: withDistractors(answer, set.map(function (x) { return M.CHORDS[x].name; }), Math.min(4, set.length), rnd), answer: answer, explain: explain };
  }

  // ---------- modes ----------
  const MODES = ['major', 'dorian', 'phrygian', 'lydian', 'mixolydian', 'minor', 'locrian'];
  const MODE_NAME = { major: 'Ionian (major)', dorian: 'Dorian', phrygian: 'Phrygian', lydian: 'Lydian', mixolydian: 'Mixolydian', minor: 'Aeolian (natural minor)', locrian: 'Locrian' };
  function qMode(opts, rnd) {
    let root, key, names;
    for (let k = 0; k < 50; k++) {
      root = pick(ROOTS, rnd); key = pick(MODES, rnd); names = M.scaleNames(root, key);
      if (!hasDouble(names) && !names.some(function (n) { return /^(Cb|Fb|E#|B#)$/.test(n); })) break;
    }
    const iv = M.SCALES[key].iv, maj = M.SCALES.major.iv;
    const diffs = [];
    for (let i = 0; i < 7; i++) if (iv[i] !== maj[i]) diffs.push(pn(iv[i]));
    const m = MODES.indexOf(key);
    const parent = names[(7 - m) % 7];
    const answer = MODE_NAME[key];
    const explain = pn(root) + ' ' + answer + ': ' + listNames(names) + '. Against ' + pn(root) + ' major it has ' + (diffs.length ? diffs.join(', ') : 'no changes') + '. ' +
      (m ? 'It is the ' + pn(parent) + ' major scale played from its ' + ORD[m] + ' note.' : 'It is the major scale itself.');
    return { kind: 'mode', type: 'choice', prompt: 'Which mode is this?  ' + listNames(names) + ' (starting on ' + pn(root) + ')',
      choices: withDistractors(answer, MODES.map(function (x) { return MODE_NAME[x]; }), 4, rnd), answer: answer, explain: explain };
  }

  // ---------- chord-scale choices ----------
  const WHY = {
    lydian: 'a major 7 chord that is not the tonic (a IV, say) takes Lydian: the ♯4 keeps clear of the 3rd',
    major: 'a tonic major chord takes the major scale (Ionian); treat the 4th as a passing note', dorian: 'a minor 7 chord, especially a ii, takes Dorian (natural 6)',
    locrian: 'a half-diminished chord takes Locrian (♭2, ♭5)', halfwhole: 'a 7♭9 or 7♯9 dominant takes half-whole diminished, which holds ♭9, ♯9, ♯11 and 13',
    wholehalf: 'a diminished 7 chord takes whole-half diminished: its four chord tones plus a note a whole step above each',
    melodic: 'a minor-major 7 chord takes melodic minor', altered: 'a dominant resolving to a minor chord (or any 7alt) takes the altered scale, with ♭9, ♯9, ♭5 and ♯5',
    mixolydian: 'a dominant resolving to a major chord (or standing alone, or a sus chord) takes Mixolydian', lydiandom: 'a 7♯11 chord, or a tritone sub falling a half step, takes Lydian dominant'
  };
  function qChordScale(opts, rnd) {
    const kp = pick(MAJOR_KEYS, rnd), sh = M.useSharps(kp), sh0 = noteInfo(kp).pc;
    // Each progression carries its tonic (in C) so a maj7 can tell I (Ionian) from IV (Lydian).
    const pp = pick([
      [0, 'Dm7', 'G7', 'Cmaj7'], [0, 'Dm7b5', 'G7', 'Cm7'], [0, 'Dm7b5', 'G7alt', 'CmMaj7'], [0, 'Cmaj7', 'A7b9', 'Dm7'],
      [0, 'Fmaj7', 'Bb7#11', 'Cmaj7'], [0, 'Cmaj7', 'C#dim7', 'Dm7'], [7, 'Am7', 'D7', 'Gmaj7'], [2, 'Em7b5', 'A7', 'Dm7'],
      [0, 'Dm7', 'Db7', 'Cmaj7'], [0, 'Fmaj7', 'G7sus', 'Cmaj7']
    ], rnd);
    const tonic = (pp[0] + sh0) % 12;
    const prog = pp.slice(1).map(function (c) { return M.transposeSym(c, sh0, sh); });
    const i = Math.floor((rnd || Math.random)() * prog.length);
    const sym = prog[i], next = prog[i + 1] || null;
    const key = M.scaleFor(sym, next, tonic);
    const c = M.parseChord(sym);
    const answer = M.SCALES[key].name;
    const pool = ['dorian', 'mixolydian', 'lydian', 'locrian', 'altered', 'halfwhole', 'wholehalf', 'melodic', 'lydiandom', 'major'].map(function (k) { return M.SCALES[k].name; });
    const explain = 'Over ' + P(sym) + (next ? ' (going to ' + P(next) + ')' : '') + ': ' + WHY[key] + '. ' + pn(c.root) + ' ' + answer.toLowerCase() + ': ' + listNames(M.scaleNames(c.root, key)) + '.';
    return { kind: 'chordscale', type: 'choice', prompt: 'In ' + prog.map(P).join(' → ') + ', which scale fits ' + P(sym) + '?',
      choices: withDistractors(answer, pool, 4, rnd), answer: answer, explain: explain };
  }

  // ---------- form ----------
  function formOf(s) {
    if (s.sections.length === 1 && /blues/i.test(s.sections[0][0])) return '12-bar blues';
    return s.sections.map(function (x) { return x[0].replace(/'+/g, ''); }).join('');
  }
  function qForm(opts, rnd) {
    const tunes = (PP.STANDARDS || []).filter(function (s) {
      const f = formOf(s);
      return f === '12-bar blues' || /^[A-D]{2,}$/.test(f);
    });
    const s = pick(tunes, rnd);
    const bars = s.chart.split('|').map(function (b) { return b.trim().split(/\s+/).map(P).join(' '); });
    const answer = formOf(s);
    let start = 0;
    const parts = s.sections.map(function (x) { const o = pn(x[0]) + ' (bars ' + (start + 1) + '–' + (start + x[1]) + ')'; start += x[1]; return o; });
    const explain = 'This is “' + s.title + '”: ' + s.form + '. Sections: ' + parts.join(', ') + '. ' +
      (answer === '12-bar blues' ? 'Twelve bars: I for four, IV and back to I, then the V (or ii–V) turnaround.'
        : 'Sections with the same letter share their chords; a prime (′) means the same start with a changed ending.');
    return { kind: 'form', type: 'choice', prompt: 'Here is a whole tune, title hidden. What is its form?', chart: bars, barStart: 1,
      choices: withDistractors(answer, ['AABA', 'ABAC', 'AABC', 'ABCD', 'ABAB', 'AB', '12-bar blues'], 4, rnd), answer: answer, explain: explain };
  }

  const KINDS = { roman: qRoman, iiv: qIIVI, transpose: qTranspose, spell: qSpell, staff: qStaff, ear: qEar, mode: qMode, chordscale: qChordScale, form: qForm };
  const KIND_NAMES = { roman: 'Roman numerals', iiv: 'Spot the ii–V–Is', transpose: 'Transpose', spell: 'Spell the chord', staff: 'Name it on the staff',
    ear: 'Name it by ear', mode: 'Name the mode', chordscale: 'Chord-scale choice', form: 'Name the form' };

  // spec: 'roman' | ['roman','iiv'] | {kinds:[...], set, qualities}
  function make(spec, rnd) {
    const o = typeof spec === 'string' ? { kinds: [spec] } : Array.isArray(spec) ? { kinds: spec } : (spec || {});
    const kinds = (o.kinds || (o.kind ? [o.kind] : Object.keys(KINDS))).filter(function (k) { return KINDS[k]; });
    const k = pick(kinds.length ? kinds : ['roman'], rnd);
    return KINDS[k](o, rnd);
  }
  function grade(q, input) {
    if (q.type === 'choice') return { ok: input === q.answer };
    if (q.check) return q.check(input);
    return { ok: norm(input) === norm(q.answer) };
  }

  // ---------- UI ----------
  function panel(spec, cleanup) {
    const h = PP.h;
    let right = 0, asked = 0, cur = null;
    const area = h('div', { class: 'quiz-q' });
    const score = h('p', { class: 'muted small', 'aria-live': 'polite' });
    function setScore() { score.textContent = asked ? 'This visit: ' + right + ' of ' + asked + ' right.' : 'Questions are made up fresh each time; the music engine checks every answer.'; }
    function show() {
      PP.audio.stopAll();
      cur = make(spec);
      area.innerHTML = '';
      let done = false;
      const out = h('p', { class: 'ex-result', 'aria-live': 'polite' });
      const why = h('p', { class: 'quiz-why', hidden: true });
      function finish(res) {
        if (done) return; done = true;
        asked++; if (res.ok) right++;
        out.className = 'ex-result ' + (res.ok ? 'ok' : 'no');
        out.textContent = (res.ok ? 'Right. ' : 'Not quite. The answer is ' + cur.answer + '. ') + (res.note || '');
        why.textContent = cur.explain; why.hidden = false;
        setScore();
        nextBtn.focus();
      }
      area.appendChild(h('p', { class: 'quiz-prompt' }, h('b', { text: cur.prompt })));
      if (cur.chart) {
        const start = cur.barStart || 1;
        area.appendChild(h('ol', { class: 'quiz-bars', start: start, 'aria-label': 'Chord chart' }, cur.chart.map(function (b, i) {
          return h('li', {}, h('span', { class: 'quiz-barno', text: String(start + i) }), h('span', { class: 'mono', text: b }));
        })));
      }
      if (cur.seq) {
        const staff = PP.notation.render(cur.seq, { label: 'Notation: the chord to name' });
        area.appendChild(staff.el);
      }
      if (cur.midis) {
        const mids = cur.midis;
        const play = function () { PP.audio.stopAll(); PP.audio.playNotes(mids, 1.8); };
        area.appendChild(h('div', { class: 'controls' },
          PP.btn(cur.kind === 'ear' ? 'Play the chord' : 'Hear it', play, cur.kind === 'ear' ? 'primary' : ''),
          PP.btn('Arpeggio', function () {
            PP.audio.stopAll();
            mids.forEach(function (m, i) { setTimeout(function () { PP.audio.playNotes([m], 1); }, i * 320); });
          })));
      }
      if (cur.type === 'choice') {
        const btns = cur.choices.map(function (c) {
          return h('button', { class: 'btn choice', type: 'button', text: c, onclick: function () {
            if (done) return;
            const res = grade(cur, c);
            btns.forEach(function (b) {
              b.disabled = true;
              if (b.textContent === cur.answer) b.classList.add('right');
              else if (b === this) b.classList.add('wrong');
            }, this);
            finish(res);
          } });
        });
        area.appendChild(h('div', { class: 'choices' }, btns));
      } else {
        const id = 'quiz-in-' + Math.random().toString(36).slice(2, 8);
        const inp = h('input', { id: id, type: 'text', class: 'quiz-input', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: cur.placeholder || '' });
        const go = function () {
          if (done) return;
          if (!inp.value.trim()) { out.className = 'ex-result'; out.textContent = 'Type an answer first.'; return; }
          inp.disabled = true; chk.disabled = true;
          finish(grade(cur, inp.value));
        };
        const chk = PP.btn('Check', go, 'primary');
        inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
        area.appendChild(h('div', { class: 'ex-row' }, h('label', { class: 'sr-only', for: id, text: 'Your answer' }), inp, chk));
      }
      area.appendChild(out);
      area.appendChild(why);
    }
    const nextBtn = PP.btn('New question', show);
    if (cleanup) cleanup.push(function () { PP.audio.stopAll(); });
    setScore();
    show();
    return h('section', { class: 'panel quiz' }, h('h2', { text: 'Check yourself' }), area, h('div', { class: 'controls' }, nextBtn), score);
  }

  PP.analysis = { make: make, grade: grade, panel: panel, findIIVI: findIIVI, degreeOf: degreeOf, noteInfo: noteInfo, formOf: formOf, KINDS: Object.keys(KINDS), KIND_NAMES: KIND_NAMES };
})();
