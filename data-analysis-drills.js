/* data-analysis-drills.js: more analysis drills (skill: analysis), piano and guitar, 20 each with the earlier ones.
   Each runs an engine-checked quiz from analysis.js; the spec narrows the question set. */
(function (PP) {
  'use strict';
  const TRI = ['maj', 'min', 'dim', 'aug'], SEV = ['maj7', '7', 'm7', 'm7b5', 'dim7'];
  const COL = ['6', 'm6', 'sus4', '9', 'm9', 'mMaj7'], ODD = ['dim7', 'm7b5', 'aug', 'mMaj7', 'dim'];
  // [id, title, level, quiz spec, [theory id, theory title], what you do, you have it when]
  const SET = [
    ['spell-triads', 'Spell triads in every key', 'beginner', { kinds: ['spell'], qualities: TRI }, ['triads', 'Triads and inversions'], 'Type the three notes of each triad, root first, with the right letters.', 'You spell any major, minor, diminished or augmented triad with no wrong letters.'],
    ['staff-triads', 'Name triads from the staff', 'beginner', { kinds: ['staff'], qualities: TRI }, ['triads', 'Triads and inversions'], 'Read the stack of notes and name the chord: find the root, then the 3rd and 5th.', 'You name a triad from its notes at a glance.'],
    ['ear-triads', 'Hear major, minor, diminished and augmented', 'beginner', { kinds: ['ear'], set: 'triads' }, ['triads', 'Triads and inversions'], 'Listen, then pick the quality. Listen for the 3rd first, then the 5th.', 'You get the four triad sounds right most of the time.'],
    ['ear-sevenths', 'Hear the five seventh chords', 'intermediate', { kinds: ['ear'], set: 'sevenths' }, ['seventh-chords', 'Seventh chords'], 'Listen, then name it. Is the 3rd major or minor? Is the 7th bright or bluesy?', 'You tell maj7, 7, m7, m7♭5 and dim7 apart by ear.'],
    ['staff-sevenths', 'Name seventh chords from the staff', 'intermediate', { kinds: ['staff'], qualities: SEV }, ['seventh-chords', 'Seventh chords'], 'Read the stack, find the root, then name the quality from the 3rd, 5th and 7th.', 'You name the five seventh chords from notation without counting every interval.'],
    ['spell-colours', 'Spell 6ths, sus and 9th chords', 'intermediate', { kinds: ['spell'], qualities: COL }, ['extensions', 'Extensions and alterations'], 'Type the notes of each chord with the right letters. A 9th chord adds the 9th (a 2nd up an octave).', 'You spell the colour chords with the right letters.'],
    ['spell-odd', 'Spell dim7, m7♭5 and mMaj7 chords', 'advanced', { kinds: ['spell'], qualities: ODD }, ['seventh-chords', 'Seventh chords'], 'These are the chords most often misspelled. Keep the letters in thirds, even when that needs double flats.', 'You spell dim7 with a double-flat 7th when the letters ask for it.'],
    ['iiv-and-form', 'Spot ii–V–Is, then name the form', 'advanced', { kinds: ['iiv', 'form'] }, ['ii-v-i', 'ii–V–I and guide tones'], 'Alternate between finding ii–V–Is in a chart and naming the form of a tune.', 'You read both the small moves and the big shape of a chart.'],
    ['roman-and-scale', 'Roman numeral, then scale', 'advanced', { kinds: ['roman', 'chordscale'] }, ['modes', 'Modes and chord-scale theory'], 'Name each chord by its numeral, then say which scale you would improvise with.', 'Numeral and scale come together for every chord.'],
    ['modes-and-ear', 'Name the mode, then the chord by ear', 'advanced', { kinds: ['mode', 'ear'] }, ['modes', 'Modes and chord-scale theory'], 'Alternate: name a mode from its notes, then a chord from its sound.', 'You name modes from the one note that sets each apart.']
  ];
  // extra guitar focus drills (the earlier guitar ones cover advanced roman, ii-V-I and form)
  const GX = [
    ['g-roman-inter', 'Roman numerals, easier keys', 'intermediate', { kinds: ['roman'] }, ['diatonic', 'Diatonic harmony and Roman numerals'], 'Name each chord by its numeral, then play the chord on the neck.', 'Nine in ten right.'],
    ['g-iiv-inter', 'Spot the ii–V–I in a chart', 'intermediate', { kinds: ['iiv'] }, ['ii-v-i', 'ii–V–I and guide tones'], 'Find each ii–V–I, then play its three chords on strings 4 to 2.', 'You find every ii–V–I.'],
    ['g-transpose', 'Transpose a progression', 'advanced', { kinds: ['transpose'] }, ['transposition', 'Transposition'], 'Rebuild the chords in the new key by numeral, then move the shapes on the neck.', 'You transpose four chords in under 30 seconds.'],
    ['g-mode', 'Name the mode from its notes', 'advanced', { kinds: ['mode'] }, ['modes', 'Modes and chord-scale theory'], 'Find the 3rd, then the note that sets the mode apart, then play it on one string set.', 'You name all seven modes.'],
    ['g-chordscale', 'Pick a scale for each chord', 'advanced', { kinds: ['chordscale'] }, ['modes', 'Modes and chord-scale theory'], 'Choose the scale, then play its notes over the chord on the neck.', 'You pick a fitting scale for any chord.'],
    ['g-form-inter', 'Name the form', 'intermediate', { kinds: ['form'] }, ['forms', 'Forms'], 'Name the form and the length of each section.', 'You name blues, AABA and rhythm-changes shapes.'],
    ['g-analysis-mixed', 'Mixed analysis', 'advanced', { kinds: ['roman', 'iiv', 'spell', 'mode', 'chordscale', 'form', 'ear'] }, ['forms', 'Forms'], 'Questions of every kind, mixed.', 'You keep a steady pace across all question types.']
  ];
  function mk(inst, row, i) {
    const g = inst === 'guitar';
    return {
      id: row[0].indexOf('g-') === 0 ? row[0] : (g ? 'g-' : 'p-') + row[0],
      title: row[1], level: row[2], order: 100 + i, skill: 'analysis', minutes: 5, instrument: inst,
      instructions: [row[5] + (g ? ' Then play the answer on the fretboard.' : ' Then play it on the keyboard.'),
        'Read the explanation after every answer, even when you are right.',
        'Answers are checked by the music engine; a wrong answer shows why.'],
      check: row[6], quiz: row[3],
      link: { href: '#theory-' + row[4][0], text: 'Read: ' + row[4][1] }, lessonIds: []
    };
  }
  SET.forEach(function (r, i) { PP.DRILLS.push(mk('piano', r, i), mk('guitar', r, i)); });
  GX.forEach(function (r, i) { PP.DRILLS.push(mk('guitar', r, 20 + i)); });
}(window.PP));
