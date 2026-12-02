/* data-guitar-drills-2.js: guitar drills, part 2 (intermediate: barre chords, scales on the neck, CAGED, triads and arpeggios).
   Same format as data-drills.js; uses the helpers that data-guitar-drills.js puts on PP.gdh. */
(function (PP) {
  'use strict';
  const st = PP.gdh.st, CH = PP.gdh.CH, chords = PP.gdh.chords;
  const Fm = '6/1+5/3+4/3+3/1+2/1+1/1', G3 = '6/3+5/5+4/5+3/4+2/3+1/3', Bbm = '5/1+4/3+3/3+2/2+1/1', Cb = '5/3+4/5+3/5+2/5+1/3';
  const C = { open: '5/3+4/2+3/0+2/1+1/0', a: Cb, g: '6/8+5/7+4/5+3/5+2/5+1/8', e: '6/8+5/10+4/10+3/9+2/8+1/8', d: '4/10+3/12+2/13+1/12' };
  const KG = { g: '6/3+5/2+4/0+3/0+2/0+1/3', e: '6/3+5/5+4/5+3/4+2/3+1/3', d: '4/5+3/7+2/8+1/7', c: '5/10+4/9+3/7+2/8+1/7', a: '5/10+4/12+3/12+2/12+1/10' };

  const G = [
    {
      id: 'g-barre-e', title: 'E-shape barre: F, Fm and G', level: 'intermediate', order: 10, skill: 'chords', minutes: 6,
      instructions: ['Lay your first finger flat across all six strings at fret 1 and press near the fret wire.', 'Add the E shape above it to make F. Pick each string alone to find any buzz.', 'Lift the third finger to make Fm.', 'Slide the whole shape up two frets to fret 3 for G.'],
      check: 'F, Fm and G each ring on all six strings, with no dead notes.',
      targets: { start: 50, goal: 70, note: 'Rest between tries. A tired hand buzzes.' },
      play: [{ label: 'F, Fm, G', seq: st(CH.F, 4) + ' ' + st(Fm, 4) + ' ' + st(G3, 4), bpm: 60 }],
      lessonIds: ['g3.1']
    },
    {
      id: 'g-barre-a', title: 'A-shape barre: Bb, Bbm and C', level: 'intermediate', order: 20, skill: 'chords', minutes: 6,
      instructions: ['Barre the five strings at fret 1 (the sixth string stays silent).', 'Stack the A shape above it to make Bb. Roll the barre slightly onto its side if the first string buzzes.', 'Change one finger to make Bbm.', 'Slide up two frets for C.'],
      check: 'The top three strings of each chord ring clearly, the common trouble spot for the A shape.',
      play: [{ label: 'Bb, Bbm, C', seq: st(CH.Bb, 4) + ' ' + st(Bbm, 4) + ' ' + st(Cb, 4), bpm: 60 }],
      lessonIds: ['g3.2']
    },
    {
      id: 'g-barre-roots', title: 'Name a barre chord from the root', level: 'intermediate', order: 10, skill: 'fretboard', minutes: 5,
      instructions: ['The sixth-string note under your barre names an E-shape chord. Fret 3 is G, fret 5 is A, fret 8 is C.', 'The fifth-string note names an A-shape chord. Fret 3 is C, fret 5 is D.', 'Call a note name, then jump to that chord from wherever you are.', 'Play the root note alone first, then the chord.'],
      check: 'You land on any named major chord in two moves, using either shape.',
      play: [{ label: 'Roots of G, A and C on the sixth string', seq: '6/3 6/5 6/8', bpm: 60 }],
      lessonIds: ['g3.3']
    },
    {
      id: 'g-barre-progression', title: 'Barre changes: F, Bb, C', level: 'intermediate', order: 30, skill: 'chords', minutes: 6,
      instructions: ['Play F, Bb, C, F with four strums each, slowly.', 'Keep your barre finger flat when you move. Slide it rather than lifting it.', 'Speed up only when no string buzzes.', 'Try the progression with the band.'],
      check: 'Four bars of the progression without stopping, at 70 bpm.',
      targets: { start: 55, goal: 80, note: 'A change that stops the beat is a change that is too fast.' },
      play: [{ label: 'F, Bb, C, F', seq: [CH.F, CH.Bb, Cb, CH.F].map(function (c) { return st(c, 4); }).join(' '), bpm: 60 }],
      band: { chart: [['F'], ['Bb'], ['C'], ['F']], bpm: 70 },
      lessonIds: ['g3.4']
    },
    {
      id: 'g-major-scale-neck', title: 'C major scale across two strings', level: 'intermediate', order: 10, skill: 'scales', minutes: 5,
      instructions: ['Start on fret 3 of the fifth string and play up through the scale.', 'The shape is two notes on the fifth string, three on the fourth and three on the third.', 'Say each note name aloud.', 'Come back down. Alternate pick down and up.'],
      check: 'You play the scale up and down three times, with every note in time.',
      targets: { start: 60, goal: 100, note: 'Even eighth notes.' },
      play: [{ label: 'C major, one octave', seq: '5/3 5/5 4/2 4/3 4/5 3/2 3/4 3/5 3/4 3/2 4/5 4/3 4/2 5/5 5/3', bpm: 70 }],
      lessonIds: ['g4.1']
    },
    {
      id: 'g-minor-scale-neck', title: 'A natural minor from the sixth string', level: 'intermediate', order: 20, skill: 'scales', minutes: 5,
      instructions: ['Start at fret 5 of the sixth string. This is A.', 'Climb through B C D E F G to the next A.', 'Notice it uses the same notes as C major, starting from the sixth degree.', 'Play it down again, then play the pentatonic by leaving out B and F.'],
      check: 'You can name each note as you play and say which two notes the pentatonic leaves out.',
      play: [{ label: 'A natural minor', seq: '6/5 6/7 6/8 5/5 5/7 5/8 4/5 4/7', bpm: 70 }],
      lessonIds: ['g4.2']
    },
    {
      id: 'g-minor-penta-box', title: 'Minor pentatonic, box 1', level: 'intermediate', order: 30, skill: 'scales', minutes: 6,
      instructions: ['Put your first finger on fret 5 of the sixth string, A.', 'Play two notes on each string, frets 5 and 8 on the outer strings and 5 and 7 on the middle ones.', 'Name the notes: A C D E G.', 'Play it up, down, and in pairs of notes.'],
      check: 'Box 1 from memory, up and down, without looking at your hand.',
      targets: { start: 60, goal: 100, note: 'Even eighth notes, alternate picking.' },
      play: [{ label: 'Box 1 up', seq: '6/5 6/8 5/5 5/7 4/5 4/7 3/5 3/7 2/5 2/8 1/5 1/8', bpm: 80 }, { label: 'Box 1 down', seq: '1/8 1/5 2/8 2/5 3/7 3/5 4/7 4/5 5/7 5/5 6/8 6/5', bpm: 80 }],
      lessonIds: ['g4.2', 'g5.4']
    },
    {
      id: 'g-picking-eighths', title: 'Alternate picking in time', level: 'intermediate', order: 10, skill: 'technique', minutes: 5,
      instructions: ['Play down on the beat and up on the "and".', 'Use a single string first, then cross strings keeping the same motion.', 'Count 1 and 2 and 3 and 4 and out loud.', 'Raise the metronome in steps of 5 bpm only when it feels easy.'],
      check: 'A minute of steady eighths at your goal tempo with the motion never changing.',
      targets: { start: 60, goal: 100, note: 'Let your wrist do the work, not your arm.' },
      play: [{ label: 'One string, eighths', seq: '4/5 4/5 4/5 4/5 4/7 4/7 4/7 4/7', bpm: 80 }],
      lessonIds: ['g4.3']
    },
    {
      id: 'g-strum-patterns', title: 'Strumming patterns on Am and G', level: 'intermediate', order: 10, skill: 'rhythm', minutes: 6,
      instructions: ['Keep your hand moving down on the beat and up between them, even when you miss the strings.', 'Play down, down-up, up-down-up on Am for a bar.', 'Change to G for a bar, keeping the pattern.', 'Mute with the side of your hand for a short chunk on beat 2 and 4.'],
      check: 'Four bars of Am and G with the pattern never breaking.',
      play: [{ label: 'Am then G', seq: st(CH.Am, 4) + ' ' + st(CH.G, 4), bpm: 70 }],
      band: { chart: [['Am'], ['G'], ['Am'], ['G']], bpm: 75 },
      lessonIds: ['g4.4']
    },
    {
      id: 'g-caged-c', title: 'Five shapes of C', level: 'intermediate', order: 10, skill: 'caged', minutes: 7,
      instructions: ['Play the open C. Then play C as an A shape barre at fret 3.', 'Continue up: G shape at fret 5, E shape at fret 8, D shape at fret 10.', 'In every shape, find the C notes and say the shape name aloud.', 'Come back down in the same order.'],
      check: 'You play all five shapes of C in order, and find the next one without looking for it.',
      play: [{ label: 'C A G E D', seq: [C.open, C.a, C.g, C.e, C.d].map(function (c) { return st(c, 2); }).join(' '), bpm: 60 }],
      lessonIds: ['g5.1']
    },
    {
      id: 'g-caged-g', title: 'CAGED in another key: G', level: 'intermediate', order: 20, skill: 'caged', minutes: 7,
      instructions: ['The same five shapes make G major, but they sit in a different order on the neck.', 'Start with the open G, then play E shape at fret 3, D shape at fret 5, C shape at fret 7, A shape at fret 10.', 'Say the root names as you go: all of them are G.', 'Play them back down.'],
      check: 'You build G from any shape, then name the next shape up the neck.',
      play: [{ label: 'G E D C A', seq: [KG.g, KG.e, KG.d, KG.c, KG.a].map(function (c) { return st(c, 2); }).join(' '), bpm: 60 }],
      lessonIds: ['g5.2']
    },
    {
      id: 'g-caged-roots', title: 'Find the root in every shape', level: 'intermediate', order: 30, skill: 'caged', minutes: 5,
      instructions: ['Play the root note alone in each of the five C shapes, one at a time.', 'The root is the note you would name the chord after. Find it on the sixth, fifth or fourth string.', 'Play the root, then the chord.', 'Choose a different key and repeat.'],
      check: 'You point to every root in a shape without counting frets.',
      play: [{ label: 'C roots', seq: '5/3 5/3 6/8 6/8 4/10', bpm: 60 }],
      lessonIds: ['g5.1', 'g5.2']
    },
    {
      id: 'g-g-major-position', title: 'G major scale in position', level: 'intermediate', order: 40, skill: 'scales', minutes: 6,
      instructions: ['Find G on the sixth string at fret 3.', 'Play the scale in a fixed position, first finger on fret 2, fourth finger on fret 5.', 'Then play the same position starting on each of its notes, not just the root.', 'Say each note name.'],
      check: 'You can start the position on any of its notes and keep going.',
      targets: { start: 60, goal: 100, note: 'Do not shift your hand.' },
      play: [{ label: 'G major', seq: '6/3 6/5 5/2 5/3 5/5 4/2 4/4 4/5', bpm: 70 }],
      lessonIds: ['g5.3']
    },
    {
      id: 'g-blue-note-lick', title: 'The blue note in A minor pentatonic', level: 'intermediate', order: 10, skill: 'improvisation', minutes: 7,
      instructions: ['Add the flat five, Eb, between D and E on the fifth string.', 'Play D, Eb, E as a short chromatic pull.', 'Use it as a passing note and leave it quickly, never on a long note.', 'Make up a short phrase around it with the band.'],
      check: 'You land the blue note as a passing note, and your phrase ends on a root or a fifth.',
      play: [{ label: 'D, Eb, E', seq: '5/5 5/6 5/7 4/5 4/7:2', bpm: 80 }],
      band: { chart: [['Am7'], ['Am7'], ['Dm7'], ['Am7']], bpm: 80 },
      lessonIds: ['g5.4']
    },
    {
      id: 'g-dorian-neck', title: 'D Dorian on the neck', level: 'intermediate', order: 50, skill: 'scales', minutes: 6,
      instructions: ['Play D E F G A B C D along strings 4, 3 and 2 using open strings where they fall.', 'Compare it to D natural minor: the only difference is the B (a natural B instead of Bb).', 'Play the line over a Dm7 chord and listen for the bright sixth.', 'Compare with D Aeolian by flattening the B.'],
      check: 'You hear the sixth, and you can name what separates Dorian from natural minor.',
      play: [{ label: 'D Dorian', seq: '4/0 4/2 4/3 3/0 3/2 2/0 2/1 2/3', bpm: 70 }],
      band: { chart: [['Dm7']], bpm: 80 },
      lessonIds: ['g5.5']
    },
    {
      id: 'g-triads-three-strings', title: 'C triad on strings 3-2-1', level: 'intermediate', order: 10, skill: 'arpeggios', minutes: 6,
      instructions: ['Play the three notes picked one at a time, then together.', 'Play the three inversions in order: G C E at the nut, C E G at fret 5, E G C at fret 8.', 'Say the lowest note of each shape out loud.', 'Notice how the same notes keep their names while the order changes.'],
      check: 'The three inversions in any order, with each lowest note named.',
      play: [{ label: 'Three inversions, picked', seq: '3/0 2/1 1/0 3/5 2/5 1/3 3/9 2/8 1/8', bpm: 60 }, { label: 'Three inversions, strummed', seq: st('3/0+2/1+1/0', 2) + ' ' + st('3/5+2/5+1/3', 2) + ' ' + st('3/9+2/8+1/8', 2), bpm: 60 }],
      lessonIds: ['g6.1']
    },
    {
      id: 'g-triads-string-sets', title: 'The same triad on strings 5-4-3 and 4-3-2', level: 'intermediate', order: 40, skill: 'chords', minutes: 6,
      instructions: ['Play C E G across the fifth, fourth and third strings.', 'Then play the same notes across strings 4-3-2 at fret 10, 9 and 8.', 'Hear how the register changes.', 'Do the same for an F or G triad of your choice.'],
      check: 'You can find a major triad on any three adjacent strings.',
      play: [{ label: 'Strings 5-4-3', seq: '5/3 4/2 3/0', bpm: 60 }, { label: 'Strings 4-3-2', seq: '4/10 3/9 2/8', bpm: 60 }],
      lessonIds: ['g6.2']
    },
    {
      id: 'g-arpeggio-up-down', title: 'C major arpeggio across the neck', level: 'intermediate', order: 20, skill: 'arpeggios', minutes: 6,
      instructions: ['Pick C E G C E through five strings and back down.', 'Let each note ring into the next if you can.', 'Name each chord tone as you play it: root, third, fifth.', 'Then play it in swung eighths.'],
      check: 'The arpeggio, up and down, clean and in time at 80 bpm.',
      targets: { start: 60, goal: 90, note: 'Pick with a steady wrist.' },
      play: [{ label: 'C arpeggio', seq: '5/3 4/2 3/0 2/1 1/0 2/1 3/0 4/2 5/3', bpm: 80 }],
      lessonIds: ['g6.3']
    },
    {
      id: 'g-seventh-arpeggios', title: 'Seventh-chord arpeggios', level: 'intermediate', order: 30, skill: 'arpeggios', minutes: 7,
      instructions: ['Play Cmaj7: C E G B. Then Dm7: D F A C.', 'Say the interval of each tone from the root: 1 3 5 7 and 1 b3 5 b7.', 'Spot the one note that changes between the major and minor seventh shapes, and between the two chord types.', 'Play both at a slow, even tempo.'],
      check: 'Two seventh arpeggios with each tone named correctly.',
      play: [{ label: 'Cmaj7', seq: '5/3 4/2 3/0 2/0', bpm: 70 }, { label: 'Dm7', seq: '4/0 4/3 3/2 2/1', bpm: 70 }],
      lessonIds: ['g6.4']
    },
    {
      id: 'g-seventh-shapes', title: 'Open seventh chords: Cmaj7, Dm7, Am7, Fmaj7', level: 'intermediate', order: 50, skill: 'chords', minutes: 6,
      instructions: ['Form each chord and strum it once slowly.', 'Compare how they sound: the maj7 feels dreamy, the m7 feels soft.', 'Change between them in pairs: Cmaj7 to Fmaj7, Am7 to Dm7.', 'Add the band.'],
      check: 'Each shape clean and each change made in time.',
      play: [{ label: 'Cmaj7, Am7, Dm7, Fmaj7', seq: chords(['Cmaj7', 'Am7', 'Dm7', 'Fmaj7'], 4), bpm: 60 }],
      band: { chart: [['Cmaj7'], ['Am7'], ['Dm7'], ['Fmaj7']], bpm: 70 },
      lessonIds: ['g6.4']
    },
    {
      id: 'g-intervals-neck', title: 'Interval shapes on the neck', level: 'intermediate', order: 10, skill: 'intervals', minutes: 6,
      instructions: ['Start from C on the fifth string at fret 3.', 'Play C up to E (a major third, one string over and one fret back).', 'Play C up to G (a fifth, one string over and two frets up) and C up to C (an octave, two strings over and two frets up).', 'Name each interval as you hear it, then try it from another root.'],
      check: 'You find a third, a fifth and an octave from any note without counting every fret.',
      play: [{ label: 'Third, fifth, octave', seq: '5/3 4/2:2 5/3 4/5:2 5/3 3/5:2', bpm: 60 }],
      link: { href: '#ear-intervals', text: 'Ear training: intervals' },
      lessonIds: ['g1.1', 'g6.1']
    },
    {
      id: 'g-ear-triads', title: 'Hear major or minor', level: 'intermediate', order: 10, skill: 'ear', instrument: 'both', minutes: 6,
      instructions: ['Play a major triad and a minor triad on the guitar and hear the difference in the third.', 'Then use the ear trainer to tell them apart without looking.', 'Sing the third of each chord.', 'Finish with five correct in a row.'],
      check: 'You tell major from minor five times in a row.',
      link: { href: '#ear-triads', text: 'Open triad ear training' },
      lessonIds: ['g2.1', 'g6.1']
    }
  ];
  G.forEach(function (d) { d.instrument = d.instrument || 'guitar'; PP.DRILLS.push(d); });
})(window.PP);
