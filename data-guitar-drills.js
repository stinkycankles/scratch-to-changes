/* data-guitar-drills.js: guitar drills, part 1 (beginner). Same format as data-drills.js.
   Play strings use the guitar syntax: S/F is string/fret (1 = high E, 6 = low E), + stacks a chord,
   :beats sets length, _ is a rest, !st strums. Parts 2 and 3 are data-guitar-drills-2.js and -3.js.
   Everything is pushed onto PP.DRILLS, so the Drill Library, "Drills for today" and lesson lists see it. */
(function (PP) {
  'use strict';
  const st = function (c, b) { return c + '!st:' + (b || 2); };
  // Chord shapes shared by all three drill files (open position unless the name says otherwise).
  const CH = {
    Em: '6/0+5/2+4/2+3/0+2/0+1/0', Am: '5/0+4/2+3/2+2/1+1/0', C: '5/3+4/2+3/0+2/1+1/0', G: '6/3+5/2+4/0+3/0+2/0+1/3',
    D: '4/0+3/2+2/3+1/2', E: '6/0+5/2+4/2+3/1+2/0+1/0', A: '5/0+4/2+3/2+2/2+1/0', Dm: '4/0+3/2+2/3+1/1',
    E7: '6/0+5/2+4/0+3/1+2/0+1/0', A7: '5/0+4/2+3/0+2/2+1/0', D7: '4/0+3/2+2/1+1/2', G7: '6/3+5/2+4/0+3/0+2/0+1/1',
    Cmaj7: '5/3+4/2+3/0+2/0+1/0', Dm7: '4/0+3/2+2/1+1/1', Am7: '5/0+4/2+3/0+2/1+1/0', Fmaj7: '4/3+3/2+2/1+1/0',
    F: '6/1+5/3+4/3+3/2+2/1+1/1', Bb: '5/1+4/3+3/3+2/3+1/1', Bm: '5/2+4/4+3/4+2/3+1/2'
  };
  const chords = function (names, beats) { return names.map(function (n) { return st(CH[n], beats); }).join(' '); };
  PP.gdh = { st: st, CH: CH, chords: chords };

  const G = [
    {
      id: 'g-open-strings', title: 'Name and pluck the open strings', level: 'beginner', order: 10, skill: 'fretboard', minutes: 3,
      instructions: ['Pluck each open string from low to high and say its name: E A D G B E.', 'Say them again from high to low.', 'Use a saying to hold them: Eddie Ate Dynamite, Good Bye Eddie.', 'Close your eyes, pluck any string, and name it.'],
      check: 'You name any open string at once, without counting up from the sixth.',
      targets: { start: 50, goal: 80, note: 'Slow and even. Say the name as the note sounds.' },
      play: [{ label: 'Low to high', seq: '6/0 5/0 4/0 3/0 2/0 1/0', bpm: 70 }],
      lessonIds: ['g1.1']
    },
    {
      id: 'g-fret-landmarks', title: 'Landmarks: frets 5, 7 and 12', level: 'beginner', order: 20, skill: 'fretboard', minutes: 4,
      instructions: ['Play the open sixth string, then fret 12 on the same string. It is the same note an octave up.', 'Play fret 5 on the sixth string. It is A, the same pitch as the open fifth string.', 'Do the same from the fifth to the fourth string. Between the fourth and third strings it is fret 5 too; from the third to the second it is fret 4.', 'Say each note name as you play it.'],
      check: 'You jump from an open string to its octave at fret 12 without looking.',
      play: [{ label: 'Octave at the 12th fret', seq: '6/0 6/12:2', bpm: 60 }, { label: 'Fret 5 matches the next string', seq: '6/5 5/0:2', bpm: 60 }],
      lessonIds: ['g1.1']
    },
    {
      id: 'g-low-e-notes', title: 'The low E string, first five frets', level: 'beginner', order: 30, skill: 'fretboard', minutes: 4,
      instructions: ['Play fret by fret up the sixth string and say E F F# G G# A.', 'Between E and F there is one fret; between F and G there are two.', 'Then jump about: name a fret, say the note, then play it.', 'Come back down saying the flat names: A Ab G Gb F E.'],
      check: 'You find any note on the low E string within five frets in two seconds.',
      play: [{ label: 'Up, fret by fret', seq: '6/0 6/1 6/2 6/3 6/4 6/5', bpm: 70 }],
      lessonIds: ['g1.1']
    },
    {
      id: 'g-tab-single', title: 'Tab: play the numbers', level: 'beginner', order: 10, skill: 'reading', minutes: 4,
      instructions: ['The top line of the tab is the high E string. The number is the fret.', 'Say the string and fret out loud, then play it.', 'Check against the playback, then play again with it off.', 'Cover the staff and play from the tab alone.'],
      check: 'You play a line of eight tab notes without hesitating over the string order.',
      play: [{ label: 'A little tab line', seq: '4/0 4/2 4/3 3/0 3/2 3/0 4/3 4/2', bpm: 70 }],
      lessonIds: ['g1.2', 'g1.4']
    },
    {
      id: 'g-first-staff', title: 'Staff to fret in open position', level: 'beginner', order: 20, skill: 'reading', minutes: 4,
      instructions: ['Read the staff note by note and find each one in open position.', 'Guitar music sounds an octave lower than it is written.', 'Check each note against the tab shown with it.', 'Play the line once slowly and once at the target.'],
      check: 'You read a four-bar line in open position without checking the tab.',
      targets: { start: 50, goal: 80, note: 'Eyes on the music, not on the neck.' },
      play: [{ label: 'C major, open position', seq: '5/3 5/5 4/2 4/3 4/5 3/2 3/4 2/1', bpm: 70 }],
      lessonIds: ['g1.3']
    },
    {
      id: 'g-em-am', title: 'Em and Am, one at a time', level: 'beginner', order: 10, skill: 'chords', minutes: 4,
      instructions: ['Form Em, strum slowly, and check that every string rings.', 'Form Am the same way. Skip the sixth string.', 'Lift your fingers off, drop them back, and check again.', 'Do five clean strums of each.'],
      check: 'Every note rings cleanly in both chords, three times in a row.',
      play: [{ label: 'Em then Am', seq: st(CH.Em, 4) + ' ' + st(CH.Am, 4), bpm: 60 }],
      lessonIds: ['g2.1']
    },
    {
      id: 'g-open-majors', title: 'Open major chords: E, A, D', level: 'beginner', order: 20, skill: 'chords', minutes: 5,
      instructions: ['Form E, then pick each string alone to find any buzz.', 'Do the same for A, then D. D starts on the fourth string.', 'Practise stopping: strum once and let it ring.', 'Say the chord name as you form it.'],
      check: 'Each of the three rings clearly, with fingers placed without looking.',
      play: [{ label: 'E, A, D', seq: chords(['E', 'A', 'D'], 4), bpm: 60 }],
      lessonIds: ['g2.2']
    },
    {
      id: 'g-open-majors-cg', title: 'Open major chords: C and G', level: 'beginner', order: 30, skill: 'chords', minutes: 5,
      instructions: ['Form C and check the open third and first strings ring.', 'Form G. Try the version that keeps your ring finger on the first string.', 'Alternate slowly, G to C, one strum each.', 'Count four beats on each before you change.'],
      check: 'You change between G and C with the new chord ringing on beat one.',
      targets: { start: 40, goal: 70, note: 'The change is the hard part, so slow it down.' },
      play: [{ label: 'G to C', seq: chords(['G', 'C', 'G', 'C'], 4), bpm: 50 }],
      lessonIds: ['g2.2']
    },
    {
      id: 'g-seventh-open', title: 'Open seventh chords', level: 'beginner', order: 40, skill: 'chords', minutes: 5,
      instructions: ['Play E7, A7, D7 and G7 one after another.', 'Compare E7 with E: one finger lifts. Hear the added tension.', 'Strum each four times, then alternate E and E7.', 'Close your eyes and say whether a chord is major or dominant.'],
      check: 'You can hear whether a chord is major or a dominant seventh.',
      play: [{ label: 'E, E7, A, A7', seq: chords(['E', 'E7', 'A', 'A7'], 4), bpm: 60 }],
      lessonIds: ['g2.3']
    },
    {
      id: 'g-change-pairs', title: 'Chord change pairs', level: 'beginner', order: 50, skill: 'chords', minutes: 5,
      instructions: ['Pick a pair: Em and Am, then G and C, then D and A.', 'Change every four beats, then every two, then every beat.', 'Look at the next shape while the current chord rings.', 'If you stop the beat to fix a finger, slow down.'],
      check: 'You change between three pairs without a break in the beat.',
      targets: { start: 50, goal: 90, note: 'Keep the strumming hand going even when the left hand falls behind.' },
      play: [{ label: 'Em to Am', seq: chords(['Em', 'Am', 'Em', 'Am'], 2), bpm: 60 }, { label: 'D to A', seq: chords(['D', 'A', 'D', 'A'], 2), bpm: 60 }],
      lessonIds: ['g2.4']
    },
    {
      id: 'g-first-progression', title: 'Your first progression: G C D G', level: 'beginner', order: 60, skill: 'chords', minutes: 6,
      instructions: ['Play G, C, D, G with one bar of four beats each.', 'Strum steady quarter notes and count out loud.', 'Play along with the backing band.', 'Then try Am, Dm, E, Am the same way.'],
      check: 'You play the four-chord loop for two minutes without stopping.',
      band: { chart: [['G'], ['C'], ['D'], ['G']], bpm: 80 },
      play: [{ label: 'G C D G', seq: chords(['G', 'C', 'D', 'G'], 4), bpm: 80 }],
      lessonIds: ['g2.4']
    },
    {
      id: 'g-chromatic-fingers', title: 'Chromatic finger exercise', level: 'beginner', order: 10, skill: 'technique', minutes: 4,
      instructions: ['One finger per fret, frets 1 to 4, on the sixth string.', 'Pick down on every note and keep your fingers close to the neck.', 'Move to the next string and repeat, up to the first.', 'Every note must ring with no buzz.'],
      check: 'You play all six strings of the exercise cleanly at 60 bpm.',
      targets: { start: 50, goal: 100, note: 'Stay relaxed. Pressing harder is not the answer.' },
      play: [{ label: 'Low E string', seq: '6/1 6/2 6/3 6/4', bpm: 60 }, { label: 'A string', seq: '5/1 5/2 5/3 5/4', bpm: 60 }],
      lessonIds: ['g4.3']
    },
    {
      id: 'g-alt-picking', title: 'Alternate picking on one string', level: 'beginner', order: 20, skill: 'technique', minutes: 4,
      instructions: ['Pick down, up, down, up on one open string.', 'Keep the motion small, from the wrist.', 'Play two strings, then three, in the same pattern.', 'Leave the metronome on.'],
      check: 'Eight bars of even eighth notes with the same volume on down and up.',
      targets: { start: 60, goal: 110, note: 'Even tone matters more than speed.' },
      play: [{ label: 'Eighths on the D string', seq: '4/0:0.5 4/0:0.5 4/0:0.5 4/0:0.5 4/0:0.5 4/0:0.5 4/0:0.5 4/0:0.5', bpm: 70 }],
      lessonIds: ['g4.3']
    },
    {
      id: 'g-strum-quarters', title: 'Strumming: steady quarter notes', level: 'beginner', order: 10, skill: 'rhythm', minutes: 4,
      instructions: ['Hold an open Em and strum down on every beat, counting 1 2 3 4.', 'Tap your foot on each beat.', 'Then strum on 1 and 3 only, keeping the arm moving on 2 and 4.', 'Keep the arm swinging even when a strum is skipped.'],
      check: 'Sixteen bars with every strum landing on the click.',
      targets: { start: 60, goal: 100, note: 'The arm never stops.' },
      play: [{ label: 'Four down strums', seq: chords(['Em', 'Em', 'Em', 'Em'], 1), bpm: 70 }],
      lessonIds: ['g4.4']
    },
    {
      id: 'g-strum-eighths', title: 'Strumming: down-up eighths', level: 'beginner', order: 20, skill: 'rhythm', minutes: 5,
      instructions: ['Strum down on the number and up on the and: 1 and 2 and 3 and 4 and.', 'Use open Em, then open Am.', 'Next, skip the up-strum after beats 2 and 4 while the arm keeps moving.', 'This is the base of most folk and pop strumming.'],
      check: 'Eight bars of the pattern with a steady arm and no stumbles.',
      targets: { start: 60, goal: 100, note: 'Down on the beat, up on the and.' },
      play: [{ label: 'Down-up eighths', seq: chords(['Em', 'Em', 'Em', 'Em', 'Em', 'Em', 'Em', 'Em'], 0.5), bpm: 80 }],
      lessonIds: ['g4.4']
    },
    {
      id: 'g-count-rhythm', title: 'Count and play simple rhythms', level: 'beginner', order: 30, skill: 'rhythm', minutes: 4,
      instructions: ['Tap the rhythm on a muted string: quarter, two eighths, quarter, quarter.', 'Say the count: 1, 2 and, 3, 4.', 'Play it again on an open string.', 'Write one of your own and play it.'],
      check: 'You play four different one-bar rhythms from the count alone.',
      play: [{ label: 'Quarter, eighths, quarters', seq: '5/0:1 5/0:0.5 5/0:0.5 5/0:1 5/0:1', bpm: 80 }],
      lessonIds: ['g4.4']
    },
    {
      id: 'g-ear-intervals', title: 'Ear: hear the interval, find it on the neck', level: 'beginner', order: 10, skill: 'ear', minutes: 4, instrument: 'both',
      instructions: ['Open the interval trainer and keep to the smaller intervals.', 'Sing the second note, find it on your guitar and name the interval.', 'Tie each interval to a tune you know, not to its name.', 'Check by playing both notes on neighbouring strings.'],
      check: 'Seven of ten intervals right in the starting set.',
      link: { href: '#ear-intervals', text: 'Open interval ear training' },
      lessonIds: ['g1.1', 'g4.1']
    },
    {
      id: 'g-theory-notes', title: 'Theory: natural notes and accidentals', level: 'beginner', order: 10, skill: 'theory', minutes: 4, instrument: 'both',
      instructions: ['Read the Notes topic, then name every note on the low E string out loud.', 'E to F and B to C are the pairs with no note between them.', 'On the neck that means one fret, not two.', 'Spell the C major scale and find it on the neck.'],
      check: 'You can say which natural notes sit a semitone apart.',
      link: { href: '#theory-notes', text: 'Read: notes' },
      lessonIds: ['g1.1']
    },
    {
      id: 'g-open-scale', title: 'Major scales in open position', level: 'beginner', order: 10, skill: 'scales', minutes: 4,
      instructions: ['Play C D E F G A B C up from the A string, saying the names.', 'Alternate pick and come back down.', 'Listen for the half steps at E to F and B to C.', 'Play it twice with a metronome, then try G major.'],
      check: 'The scale is even, with no gaps, at 80 bpm.',
      targets: { start: 60, goal: 100, note: 'Down-up, even notes.' },
      play: [{ label: 'C major', seq: '5/3 5/5 4/2 4/3 4/5 3/2 3/4 2/1', bpm: 70 }, { label: 'G major', seq: '6/3 6/5 5/2 5/3 5/5 4/2 4/4 4/5', bpm: 70 }],
      lessonIds: ['g4.1']
    },
    {
      id: 'g-minor-penta-1', title: 'A minor pentatonic, box one', level: 'beginner', order: 20, skill: 'scales', minutes: 5,
      instructions: ['Play the first box at the fifth fret, two notes per string, from the low A up and back.', 'Say the notes: A C D E G.', 'Then play any notes from the box over the backing.', 'Look at the music, not your hand.'],
      check: 'You play the box up and down at 80 bpm without a pause.',
      targets: { start: 60, goal: 110, note: 'Hold the position. Do not look at your hand.' },
      band: { chart: [['Am'], ['Am'], ['Dm'], ['Am']], bpm: 90 },
      play: [{ label: 'Box one, up', seq: '6/5 6/8 5/5 5/7 4/5 4/7 3/5 3/7 2/8 2/10 1/5 1/8', bpm: 80 }],
      lessonIds: ['g4.2', 'g5.4']
    },
    {
      id: 'g-em-penta', title: 'E minor pentatonic in open position', level: 'beginner', order: 30, skill: 'scales', minutes: 4,
      instructions: ['Play E G A B D E, using open strings where they fit.', 'Alternate pick, up and down.', 'Make up a four-note phrase and repeat it.', 'Then play it an octave higher.'],
      check: 'You can improvise two bars from the scale without a wrong-sounding note.',
      play: [{ label: 'E minor pentatonic, open', seq: '6/0 6/3 5/0 5/2 4/0 4/2', bpm: 70 }],
      lessonIds: ['g4.2']
    },
    {
      id: 'g-chord-names', title: 'Name the chord from its shape', level: 'beginner', order: 70, skill: 'chords', minutes: 4,
      instructions: ['Play a shape and name the root on its lowest string.', 'Then say whether it is major or minor from the third.', 'Use the sixth- and fifth-string roots to name barre chords.', 'Do five shapes in a row.'],
      check: 'Five shapes named in thirty seconds.',
      play: [{ label: 'F then Bb', seq: chords(['F', 'Bb'], 4), bpm: 60 }],
      lessonIds: ['g3.3']
    }
  ];
  G.forEach(function (d) { d.instrument = d.instrument || 'guitar'; PP.DRILLS.push(d); });
})(window.PP);
