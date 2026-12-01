/* music.js: note spelling, chords, scales, voicings. No DOM, no audio. */
window.PP = window.PP || {};
(function (PP) {
  const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
  const LPC = [0, 2, 4, 5, 7, 9, 11];
  // interval name -> [semitones, letter steps]
  const IV = {
    R: [0, 0], b2: [1, 1], '2': [2, 1], '#2': [3, 1], b3: [3, 2], '3': [4, 2], b4: [4, 3], '4': [5, 3],
    '#4': [6, 3], b5: [6, 4], '5': [7, 4], '#5': [8, 4], b6: [8, 5], '6': [9, 5], bb7: [9, 6], b7: [10, 6],
    '7': [11, 6], b9: [13, 1], '9': [14, 1], '#9': [15, 1], '11': [17, 3], '#11': [18, 3], b13: [20, 5], '13': [21, 5]
  };
  const FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  const SHARP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const SHARP_KEYS = ['G', 'D', 'A', 'E', 'B', 'F#', 'C#'];

  function parseName(s) {
    const m = /^([A-G])(#{1,2}|b{1,2})?(-?\d+)?$/.exec(s);
    if (!m) return null;
    const acc = m[2] ? (m[2][0] === '#' ? m[2].length : -m[2].length) : 0;
    const li = LETTERS.indexOf(m[1]);
    const pc = (((LPC[li] + acc) % 12) + 12) % 12;
    const oct = m[3] !== undefined ? parseInt(m[3], 10) : null;
    return { letter: m[1], li, acc, pc, oct, midi: oct === null ? null : (oct + 1) * 12 + LPC[li] + acc };
  }
  function pcName(pc, sharps) { return (sharps ? SHARP_NAMES : FLAT_NAMES)[((pc % 12) + 12) % 12]; }
  function midiName(m, sharps) { return pcName(m, sharps) + (Math.floor(m / 12) - 1); }
  function freq(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function isBlack(m) { return [1, 3, 6, 8, 10].indexOf(((m % 12) + 12) % 12) >= 0; }
  function pretty(s) { return String(s).replace(/b/g, '♭').replace(/#/g, '♯'); }
  function prettySym(s) { return String(s).replace(/(^[A-G])b/, '$1♭').replace(/(^[A-G])#/, '$1♯').replace(/b(5|9|13)/g, '♭$1').replace(/#(5|9|11)/g, '♯$1'); }
  function useSharps(rootName) { return SHARP_KEYS.indexOf(rootName) >= 0; }

  function spellIv(rootName, iv) {
    const r = parseName(rootName);
    const [semis, steps] = IV[iv];
    const li = (r.li + steps) % 7;
    const pc = (r.pc + semis) % 12;
    let d = (((pc - LPC[li]) % 12) + 12) % 12;
    if (d > 6) d -= 12;
    return LETTERS[li] + (d > 0 ? '#'.repeat(d) : d < 0 ? 'b'.repeat(-d) : '');
  }
  function spell(rootName, ivs) { return ivs.map(function (iv) { return spellIv(rootName, iv); }); }
  function stepsOf(ivs) {
    const out = [];
    for (let i = 1; i < ivs.length; i++) {
      const d = IV[ivs[i]][0] - IV[ivs[i - 1]][0];
      out.push(d === 1 ? 'H' : d === 2 ? 'W' : d === 3 ? 'W+H' : String(d));
    }
    return out;
  }

  const SCALES = {
    major: { name: 'Major (Ionian)', iv: ['R', '2', '3', '4', '5', '6', '7'] },
    dorian: { name: 'Dorian', iv: ['R', '2', 'b3', '4', '5', '6', 'b7'] },
    phrygian: { name: 'Phrygian', iv: ['R', 'b2', 'b3', '4', '5', 'b6', 'b7'] },
    lydian: { name: 'Lydian', iv: ['R', '2', '3', '#4', '5', '6', '7'] },
    mixolydian: { name: 'Mixolydian', iv: ['R', '2', '3', '4', '5', '6', 'b7'] },
    minor: { name: 'Natural minor (Aeolian)', iv: ['R', '2', 'b3', '4', '5', 'b6', 'b7'] },
    locrian: { name: 'Locrian', iv: ['R', 'b2', 'b3', '4', 'b5', 'b6', 'b7'] },
    harmonic: { name: 'Harmonic minor', iv: ['R', '2', 'b3', '4', '5', 'b6', '7'] },
    melodic: { name: 'Melodic minor (ascending)', iv: ['R', '2', 'b3', '4', '5', '6', '7'] },
    lydiandom: { name: 'Lydian dominant', iv: ['R', '2', '3', '#4', '5', '6', 'b7'] },
    altered: { name: 'Altered', iv: ['R', 'b2', 'b3', 'b4', 'b5', 'b6', 'b7'] },
    wholetone: { name: 'Whole tone', iv: ['R', '2', '3', '#4', '#5', 'b7'] },
    halfwhole: { name: 'Half-whole diminished', iv: ['R', 'b2', '#2', '3', '#4', '5', '6', 'b7'] },
    wholehalf: { name: 'Whole-half diminished', iv: ['R', '2', 'b3', '4', 'b5', 'b6', '6', '7'] },
    majpent: { name: 'Major pentatonic', iv: ['R', '2', '3', '5', '6'] },
    minpent: { name: 'Minor pentatonic', iv: ['R', 'b3', '4', '5', 'b7'] },
    blues: { name: 'Blues scale', iv: ['R', 'b3', '4', 'b5', '5', 'b7'] },
    bebopdom: { name: 'Bebop dominant', iv: ['R', '2', '3', '4', '5', '6', 'b7', '7'] }
  };

  const CHORDS = {
    maj: { sym: '', name: 'Major triad', iv: ['R', '3', '5'] },
    min: { sym: 'm', name: 'Minor triad', iv: ['R', 'b3', '5'] },
    dim: { sym: 'dim', name: 'Diminished triad', iv: ['R', 'b3', 'b5'] },
    aug: { sym: 'aug', name: 'Augmented triad', iv: ['R', '3', '#5'] },
    sus4: { sym: 'sus4', name: 'Suspended 4th', iv: ['R', '4', '5'] },
    '6': { sym: '6', name: 'Major 6th', iv: ['R', '3', '5', '6'] },
    m6: { sym: 'm6', name: 'Minor 6th', iv: ['R', 'b3', '5', '6'] },
    maj7: { sym: 'maj7', name: 'Major 7th', iv: ['R', '3', '5', '7'] },
    '7': { sym: '7', name: 'Dominant 7th', iv: ['R', '3', '5', 'b7'] },
    m7: { sym: 'm7', name: 'Minor 7th', iv: ['R', 'b3', '5', 'b7'] },
    m7b5: { sym: 'm7b5', name: 'Half-diminished (m7♭5)', iv: ['R', 'b3', 'b5', 'b7'] },
    dim7: { sym: 'dim7', name: 'Diminished 7th', iv: ['R', 'b3', 'b5', 'bb7'] },
    mMaj7: { sym: 'm(maj7)', name: 'Minor-major 7th', iv: ['R', 'b3', '5', '7'] },
    '9': { sym: '9', name: 'Dominant 9th', iv: ['R', '3', '5', 'b7', '9'] },
    m9: { sym: 'm9', name: 'Minor 9th', iv: ['R', 'b3', '5', 'b7', '9'] },
    maj9: { sym: 'maj9', name: 'Major 9th', iv: ['R', '3', '5', '7', '9'] },
    '13': { sym: '13', name: 'Dominant 13th', iv: ['R', '3', '5', 'b7', '9', '13'] },
    '7b9': { sym: '7b9', name: 'Dominant 7♭9', iv: ['R', '3', '5', 'b7', 'b9'] },
    '7#9': { sym: '7#9', name: 'Dominant 7♯9', iv: ['R', '3', '5', 'b7', '#9'] },
    '7#11': { sym: '7#11', name: 'Dominant 7♯11', iv: ['R', '3', '5', 'b7', '#11'] },
    alt: { sym: '7alt', name: 'Altered dominant', iv: ['R', '3', 'b7', '#9', 'b13'] },
    '7sus': { sym: '7sus4', name: 'Dominant 7 suspended', iv: ['R', '4', '5', 'b7'] }
  };
  const QUAL = {
    '': 'maj', maj: 'maj', M: 'maj', m: 'min', min: 'min', '-': 'min', dim: 'dim', o: 'dim', aug: 'aug', '+': 'aug',
    sus4: 'sus4', sus: 'sus4', '6': '6', m6: 'm6', maj7: 'maj7', M7: 'maj7', 'Δ': 'maj7', 'Δ7': 'maj7',
    '7': '7', m7: 'm7', min7: 'm7', '-7': 'm7', m7b5: 'm7b5', 'ø': 'm7b5', 'ø7': 'm7b5', dim7: 'dim7', o7: 'dim7',
    mMaj7: 'mMaj7', 'm(maj7)': 'mMaj7', '9': '9', m9: 'm9', maj9: 'maj9', '13': '13', '7alt': 'alt', alt: 'alt',
    '7b9': '7b9', '7#9': '7#9', '7#11': '7#11', '7sus4': '7sus', '7sus': '7sus'
  };

  function parseChord(sym) {
    const m = /^([A-G][b#]?)([^/]*)(?:\/([A-G][b#]?))?$/.exec(String(sym).trim());
    if (!m) return null;
    const q = QUAL[m[2]];
    if (!q) return null;
    const r = parseName(m[1]);
    return { root: m[1], pc: r.pc, q: q, bass: m[3] || null };
  }
  function chordSym(root, q) { return root + CHORDS[q].sym; }
  function isDominant(q) { return ['7', '9', '13', 'alt', '7b9', '7#9', '7#11', '7sus'].indexOf(q) >= 0; }
  function isMinorQ(q) { return ['min', 'm6', 'm7', 'm9', 'mMaj7'].indexOf(q) >= 0; }
  function chordNames(root, q) { return spell(root, CHORDS[q].iv); }
  function placeIvs(rootMidi, ivs) { return ivs.map(function (iv) { return rootMidi + IV[iv][0]; }); }
  function chordMidis(root, q, rootMidi) { return placeIvs(rootMidi, CHORDS[q].iv); }
  function rootMidiNear(pc, lo) { return lo + ((((pc - lo) % 12) + 12) % 12); }

  function scaleNames(root, key) { return spell(root, SCALES[key].iv); }
  function scaleMidis(rootMidi, key, withOctave) {
    const out = SCALES[key].iv.map(function (iv) { return rootMidi + IV[iv][0]; });
    if (withOctave) out.push(rootMidi + 12);
    return out;
  }

  // Diatonic chords of a major key.
  function diatonic(rootName, sevenths) {
    const sem = [0, 2, 4, 5, 7, 9, 11];
    const names = spell(rootName, SCALES.major.iv);
    const ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'];
    const FUNC = ['Tonic', 'Subdominant', 'Tonic', 'Subdominant', 'Dominant', 'Tonic', 'Dominant'];
    const out = [];
    for (let i = 0; i < 7; i++) {
      const at = function (k) { return sem[(i + k) % 7] + (i + k >= 7 ? 12 : 0) - sem[i]; };
      const s3 = at(2), s5 = at(4), s7 = at(6);
      let q, rn;
      if (sevenths) {
        if (s3 === 4 && s7 === 11) { q = 'maj7'; rn = ROM[i] + 'maj7'; }
        else if (s3 === 4 && s7 === 10) { q = '7'; rn = ROM[i] + '7'; }
        else if (s3 === 3 && s5 === 7) { q = 'm7'; rn = ROM[i].toLowerCase() + '7'; }
        else { q = 'm7b5'; rn = ROM[i].toLowerCase() + 'ø7'; }
      } else {
        if (s3 === 4) { q = 'maj'; rn = ROM[i]; }
        else if (s5 === 7) { q = 'min'; rn = ROM[i].toLowerCase(); }
        else { q = 'dim'; rn = ROM[i].toLowerCase() + '°'; }
      }
      out.push({ i: i, root: names[i], q: q, sym: chordSym(names[i], q), roman: rn, func: FUNC[i] });
    }
    return out;
  }

  function romanFor(keyPc, sym) {
    const c = parseChord(sym);
    if (!c) return '?';
    const d = ((c.pc - keyPc) % 12 + 12) % 12;
    const base = ['I', 'bII', 'II', 'bIII', 'III', 'IV', '#IV', 'V', 'bVI', 'VI', 'bVII', 'VII'][d];
    const minor = isMinorQ(c.q) || c.q === 'm7b5' || c.q === 'dim' || c.q === 'dim7';
    let r = minor ? base.toLowerCase() : base;
    const suffix = { maj: '', min: '', dim: '°', aug: '+', sus4: 'sus4', '6': '6', m6: '6', maj7: 'maj7', '7': '7', m7: '7', m7b5: 'ø7', dim7: '°7', mMaj7: '(maj7)', '9': '9', m9: '9', maj9: 'maj9', '13': '13', alt: '7alt', '7b9': '7♭9', '7#9': '7♯9', '7#11': '7♯11', '7sus': '7sus4' }[c.q];
    return pretty(r).replace(/B/g, 'B') + suffix;
  }

  // Transposition of a chord symbol, spelling by target key.
  function transposeSym(sym, shift, sharps) {
    const c = parseChord(sym);
    if (!c) return sym;
    const rest = String(sym).trim().slice(c.root.length);
    const nr = pcName(c.pc + shift, sharps);
    return nr + rest;
  }

  // Rootless voicings.
  const VOICE = {
    maj7: { A: ['3', '5', '7', '9'], B: ['7', '9', '3', '5'] },
    '6': { A: ['3', '5', '6', '9'], B: ['6', '9', '3', '5'] },
    m7: { A: ['b3', '5', 'b7', '9'], B: ['b7', '9', 'b3', '5'] },
    m6: { A: ['b3', '5', '6', '9'], B: ['6', '9', 'b3', '5'] },
    m7b5: { A: ['b3', 'b5', 'b7', '9'], B: ['b7', '9', 'b3', 'b5'] },
    dim7: { A: ['b3', 'b5', 'bb7', 'R'], B: ['bb7', 'R', 'b3', 'b5'] },
    mMaj7: { A: ['b3', '5', '7', '9'], B: ['7', '9', 'b3', '5'] },
    '7': { A: ['3', '13', 'b7', '9'], B: ['b7', '9', '3', '13'] },
    alt: { A: ['3', 'b13', 'b7', '#9'], B: ['b7', '#9', '3', 'b13'] },
    '7b9': { A: ['3', '13', 'b7', 'b9'], B: ['b7', 'b9', '3', '13'] },
    '7#9': { A: ['3', '13', 'b7', '#9'], B: ['b7', '#9', '3', '13'] },
    '7#11': { A: ['3', '13', 'b7', '#11'], B: ['b7', '#11', '3', '13'] },
    '7sus': { A: ['4', '13', 'b7', '9'], B: ['b7', '9', '4', '13'] },
    aug: { A: ['3', '#5', 'b7', '9'], B: ['b7', '9', '3', '#5'] } // as a dominant 7#5: C+ = E G# Bb D
  };
  const VOICE_ALIAS = { maj: 'maj7', maj9: 'maj7', min: 'm7', m9: 'm7', '9': '7', '13': '7', sus4: '7sus', dim: 'm7b5' };

  function voicing(sym, type) {
    const c = parseChord(sym);
    if (!c) return null;
    const key = VOICE[c.q] ? c.q : VOICE_ALIAS[c.q] || '7';
    const ivs = VOICE[key][type === 'B' ? 'B' : 'A'];
    const out = [];
    ivs.forEach(function (iv, idx) {
      const pc = (c.pc + IV[iv][0]) % 12;
      if (idx === 0) out.push(51 + ((((pc - (51 % 12)) % 12) + 12) % 12));
      else {
        const prev = out[idx - 1];
        out.push(prev + 1 + ((((pc - ((prev + 1) % 12)) % 12) + 12) % 12));
      }
    });
    return { midis: out, ivs: ivs, names: spell(c.root, ivs), type: type === 'B' ? 'B' : 'A' };
  }
  function voicingDistance(a, b) {
    let d = 0;
    for (let i = 0; i < Math.min(a.length, b.length); i++) d += Math.abs(a[i] - b[i]);
    return d;
  }
  function bestVoicing(sym, prev) {
    const A = voicing(sym, 'A'), B = voicing(sym, 'B');
    if (!A) return null;
    if (!prev) return A;
    return voicingDistance(A.midis, prev) <= voicingDistance(B.midis, prev) ? A : B;
  }

  // Which scale suits a chord, given what follows it.
  // Pick a scale for a chord. nextSym (the chord after it) and key (the tonic,
  // a name like 'C' or 'Dm', or a pitch class) are optional context.
  function scaleFor(sym, nextSym, key) {
    const c = parseChord(sym);
    if (!c) return 'major';
    const n = nextSym ? parseChord(nextSym) : null;
    let tonic = null;
    if (typeof key === 'number') tonic = ((key % 12) + 12) % 12;
    else if (key) { const k = /^([A-G][b#]?)/.exec(String(key)); if (k) tonic = parseName(k[1]).pc; }
    const down = n ? (c.pc - n.pc + 12) % 12 : null;   // how far the next root sits below
    switch (c.q) {
      case 'maj7': case 'maj': case 'maj9': case '6': {
        // Ionian on the tonic, Lydian elsewhere (IV and borrowed major chords). With no key, assume I.
        if (tonic === null || c.pc === tonic) return 'major';
        return 'lydian';
      }
      case 'm7': case 'min': case 'm9': case 'm6': return 'dorian';
      case 'm7b5': return 'locrian';
      case 'dim7': return 'wholehalf';
      case 'mMaj7': return 'melodic';
      case 'alt': return 'altered';
      case '7b9': case '7#9': return 'halfwhole';
      case '7#11': return 'lydiandom';
      case '7sus': case 'sus4': return 'mixolydian';   // the 4th is a chord tone; altered would clash
      case '7': case '9': case '13': {
        if (down === 1) return 'lydiandom';             // tritone sub (bII7 to I)
        if (n && isMinorQ(n.q) === true && down === 7) return 'altered';
        if (n && n.q === 'm7b5') return 'altered';
        return 'mixolydian';
      }
      default: return 'major';
    }
  }


  // Interval names for ear training and the explorer.
  const INTERVALS = [
    { s: 0, n: 'Unison', ab: 'P1' }, { s: 1, n: 'Minor 2nd', ab: 'm2' }, { s: 2, n: 'Major 2nd', ab: 'M2' },
    { s: 3, n: 'Minor 3rd', ab: 'm3' }, { s: 4, n: 'Major 3rd', ab: 'M3' }, { s: 5, n: 'Perfect 4th', ab: 'P4' },
    { s: 6, n: 'Tritone', ab: 'TT' }, { s: 7, n: 'Perfect 5th', ab: 'P5' }, { s: 8, n: 'Minor 6th', ab: 'm6' },
    { s: 9, n: 'Major 6th', ab: 'M6' }, { s: 10, n: 'Minor 7th', ab: 'm7' }, { s: 11, n: 'Major 7th', ab: 'M7' },
    { s: 12, n: 'Octave', ab: 'P8' }, { s: 13, n: 'Minor 9th', ab: 'm9' }, { s: 14, n: 'Major 9th', ab: 'M9' }
  ];
  const SONGS = {
    1: 'Jaws theme (up)', 2: 'Happy Birthday (up)', 3: 'Greensleeves (up)', 4: 'When the Saints Go Marching In (up)',
    5: 'Here Comes the Bride (up)', 6: 'Maria, from West Side Story (up)', 7: 'Twinkle, Twinkle, Little Star (up)',
    8: 'Love Story theme (up)', 9: 'My Bonnie Lies Over the Ocean (up)', 10: 'Somewhere, from West Side Story (up)',
    11: 'Take On Me chorus (up)', 12: 'Somewhere Over the Rainbow (up)'
  };

  PP.music = {
    LETTERS: LETTERS, IV: IV, FLAT_NAMES: FLAT_NAMES, SHARP_NAMES: SHARP_NAMES, SCALES: SCALES, CHORDS: CHORDS,
    INTERVALS: INTERVALS, SONGS: SONGS, parseName: parseName, pcName: pcName, midiName: midiName, freq: freq,
    isBlack: isBlack, pretty: pretty, prettySym: prettySym, useSharps: useSharps, spell: spell, spellIv: spellIv,
    stepsOf: stepsOf, parseChord: parseChord, chordSym: chordSym, isDominant: isDominant, isMinorQ: isMinorQ,
    chordNames: chordNames, chordMidis: chordMidis, placeIvs: placeIvs, rootMidiNear: rootMidiNear,
    scaleNames: scaleNames, scaleMidis: scaleMidis, diatonic: diatonic, romanFor: romanFor, transposeSym: transposeSym,
    voicing: voicing, bestVoicing: bestVoicing, scaleFor: scaleFor
  };
})(window.PP);

// ---------- guitar: standard tuning, positions, and the guitar parts of the play string ----------
// Strings are numbered like guitar players do: 1 = high E (E4), 6 = low E (E2).
// Play-string additions (piano strings are unchanged):
//   "C4@5"  C4 on string 5          "5/3"  string 5, fret 3 (the note is worked out)
//   a technique letter after a note: h hammer-on, p pull-off, s slide (into the next note),
//   b bend (full), bh half bend, r release, v vibrato.   "5/5h+4/7" is fine in chords.
//   Event flags after the notes: "!pm" palm mute, "!lr" let ring, "!st" strum, "!ar" arpeggio.
//   e.g. "6/0!pm:0.5 5/2h:0.5 5/4:1~ 3/2b!lr:2"
(function (PP) {
  const M = PP.music;
  const TUNING = [64, 59, 55, 50, 45, 40];          // open strings 1..6 as MIDI
  const FRETS = 22;
  const TECH = /^(bh|[hpsbrv])$/;
  function openOf(s) { return TUNING[s - 1]; }
  function at(s, f) { return openOf(s) + f; }
  // One note of a guitar-aware token. Returns {name, midi, string, fret, tech} or null.
  function part(str) {
    const m = /^(?:([A-G](?:#{1,2}|b{1,2})?-?\d)(?:@([1-6]))?|([1-6])\/(\d{1,2}))(bh|[hpsbrv])?$/.exec(str);
    if (!m) return null;
    let midi, name, s = null, f = null;
    if (m[1]) {
      const p = M.parseName(m[1]);
      if (!p) return null;
      midi = p.midi; name = m[1];
      if (m[2]) { s = +m[2]; f = midi - openOf(s); if (f < 0 || f > 24) return null; }
    } else {
      s = +m[3]; f = +m[4];
      if (f > 24) return null;
      midi = at(s, f); name = M.midiName(midi);
    }
    return { name: name, midi: midi, string: s, fret: f, tech: m[5] || '' };
  }
  // A whole token: "5/3+4/2!pm:2~" -> {parts, flags, beats, tie, rest}
  function token(tok) {
    const tie = tok.indexOf('~') >= 0;
    const bits = tok.replace(/~/g, '').split(':');
    const beats = bits[1] ? parseFloat(bits[1]) : 1;
    const head = bits[0].split('!');
    const flags = head.slice(1).filter(Boolean);
    if (head[0] === '_') return { parts: [], flags: flags, beats: beats, tie: tie, rest: true };
    return { parts: head[0].split('+').map(part).filter(Boolean), flags: flags, beats: beats, tie: tie, rest: false };
  }
  // All the places a pitch can be played, lowest fret first.
  function positions(midi, maxFret) {
    const out = [];
    for (let s = 1; s <= 6; s++) { const f = midi - openOf(s); if (f >= 0 && f <= (maxFret || FRETS)) out.push({ string: s, fret: f }); }
    return out.sort(function (a, b) { return a.fret - b.fret; });
  }
  // Give every note without a string a string and fret near the hand position (hand = fret).
  // Notes keep any string already chosen. Notes that cannot be played stay without a string.
  function place(parts, hand) {
    hand = hand === undefined ? 0 : hand;
    const used = {};
    parts.forEach(function (p) { if (p.string) used[p.string] = true; });
    parts.slice().sort(function (a, b) { return b.midi - a.midi; }).forEach(function (p) {
      if (p.string) return;
      let best = null, cost = Infinity;
      positions(p.midi).forEach(function (q) {
        if (used[q.string]) return;
        const c = q.fret === 0 ? Math.max(0, hand - 3) * 0.5 : Math.abs(q.fret - (hand || q.fret)) + (q.fret > 12 ? 2 : 0);
        if (c < cost) { cost = c; best = q; }
      });
      if (best) { p.string = best.string; p.fret = best.fret; used[best.string] = true; }
    });
    return parts;
  }
  // A full sequence placed for tab: [{parts, flags, beats, tie, rest}], hand position follows the notes.
  function tabEvents(seq) {
    let hand = 0;
    return String(seq).trim().split(/\s+/).filter(Boolean).map(function (tok) {
      const e = token(tok);
      place(e.parts, hand);
      const fr = e.parts.filter(function (p) { return p.fret > 0; }).map(function (p) { return p.fret; });
      if (fr.length) hand = Math.round(fr.reduce(function (a, b) { return a + b; }, 0) / fr.length);
      return e;
    });
  }
  M.gtr = { TUNING: TUNING, FRETS: FRETS, TECH: TECH, at: at, openOf: openOf, part: part, token: token, positions: positions, place: place, tabEvents: tabEvents };
})(window.PP);
