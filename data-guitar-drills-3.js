/* data-guitar-drills-3.js: guitar drills, part 3 (advanced: jazz voicings, comping, improvisation, analysis).
   Same format as data-drills.js; uses the helpers that data-guitar-drills.js puts on PP.gdh. */
(function (PP) {
  'use strict';
  const st = PP.gdh.st;
  const D2 = { root: '4/10+3/12+2/12+1/12', i1: '4/2+3/4+2/1+1/3', i2: '4/5+3/5+2/5+1/7', i3: '4/9+3/9+2/8+1/8' };
  const C = { ii: '5/3+4/3+3/2+2/3', V: '5/2+4/3+3/0+2/3', I: '5/2+4/2+3/0+2/1' };
  const Dk = { ii: '5/5+4/5+3/4+2/5', V: '5/4+4/5+3/2+2/5', I: '5/4+4/4+3/2+2/3' };
  const D3 = { Cmaj7: '6/8+4/9+3/9+2/8', Dm7: '6/10+4/10+3/10+2/10', G7: '6/3+4/3+3/4+2/3' };
  const Dm = '4/0:1 4/3:1 3/2:1 2/1:1', G7 = '4/5:1 3/4:1 2/3:1 1/1:1', CM = '5/3:1 4/2:1 3/0:1 3/4:1';
  const motif = '3/0:1 3/2:1 3/4:1 2/1:2';
  const guide = '4/3:1 5/3:1 4/3:1 5/2:1 4/2:1 5/2:1';
  const IIVI = [['Dm7'], ['G7'], ['Cmaj7'], ['Cmaj7']];

  const G = [
    {
      id: 'g-drop2-cmaj7', title: 'Drop 2 Cmaj7 in four inversions', level: 'advanced', order: 10, skill: 'voicings', minutes: 6,
      instructions: ['Play the root-position drop 2 Cmaj7 on strings 4 to 1.', 'Move to each inversion and name the note on top of each shape.', 'Pick the strings one at a time, then strum them together.', 'Keep the fretting hand relaxed on every shape.'],
      check: 'You name the top note of every inversion before you play it.',
      play: [{ label: 'Four inversions', seq: st(D2.root, 2) + ' ' + st(D2.i1, 2) + ' ' + st(D2.i2, 2) + ' ' + st(D2.i3, 2), bpm: 60 }],
      lessonIds: ['g7.1']
    },
    {
      id: 'g-drop3-set', title: 'Drop 3 voicings on strings 6, 4, 3, 2', level: 'advanced', order: 20, skill: 'voicings', minutes: 6,
      instructions: ['The sixth-string root gives a drop 3 shape with a wide gap in the middle.', 'Play Dm7, G7 and Cmaj7 in that order.', 'Skip the fifth string. Mute it with the underside of a finger.', 'Hear how each chord resolves to the next.'],
      check: 'The skipped string stays silent and each chord rings cleanly.',
      play: [{ label: 'ii–V–I in drop 3', seq: st(D3.Dm7, 2) + ' ' + st(D3.G7, 2) + ' ' + st(D3.Cmaj7, 4), bpm: 60 }],
      lessonIds: ['g7.2']
    },
    {
      id: 'g-shell-voicings', title: 'Shell voicings: root, 3rd and 7th', level: 'advanced', order: 30, skill: 'voicings', minutes: 5,
      instructions: ['A shell keeps only the notes that define the chord: root, third and seventh.', 'Play the ii–V–I with the shapes on strings 5, 4, 3 and 2.', 'Compare it to the full voicing. Notice how little you lose.', 'Use shells whenever the bass or another player covers the rest.'],
      check: 'You can play a ii–V–I in shells without looking at the neck.',
      play: [{ label: 'Shells', seq: st(C.ii, 2) + ' ' + st(C.V, 2) + ' ' + st(C.I, 4), bpm: 60 }],
      lessonIds: ['g7.3']
    },
    {
      id: 'g-iivi-two-keys', title: 'ii–V–I in C, two positions', level: 'advanced', order: 40, skill: 'voicings', minutes: 7,
      instructions: ['Play the low-position ii–V–I, then the same changes higher on the neck.', 'Pick the position where the chords sit closest to each other.', 'Look for the notes that stay put (common tones) between chords.', 'Repeat with a steady pulse and no gaps between chords.'],
      check: 'Both positions flow with the fewest finger moves possible.',
      play: [
        { label: 'Position one', seq: st(C.ii, 2) + ' ' + st(C.V, 2) + ' ' + st(C.I, 4), bpm: 60 },
        { label: 'Position two', seq: st(Dk.ii, 2) + ' ' + st(Dk.V, 2) + ' ' + st(Dk.I, 4), bpm: 60 }
      ],
      band: { chart: IIVI, bpm: 70 },
      lessonIds: ['g7.3']
    },
    {
      id: 'g-comping-charleston', title: 'Comping: the Charleston rhythm', level: 'advanced', order: 10, skill: 'rhythm', minutes: 6,
      instructions: ['Hit the chord on beat 1 (long), then on the "and" of 2 (short).', 'Leave the rest of the bar silent. The space is the groove.', 'Play it over a Dm7, then over the whole ii–V–I.', 'Keep your strumming hand loose.'],
      check: 'The two hits land in the same place every bar with the band.',
      play: [{ label: 'Charleston on Dm7', seq: st(C.ii, 1.5) + ' ' + st(C.ii, 0.5) + ' _:2', bpm: 80 }],
      band: { chart: IIVI, bpm: 80 },
      lessonIds: ['g7.4']
    },
    {
      id: 'g-comping-anticipation', title: 'Comping: anticipate the next chord', level: 'advanced', order: 10, skill: 'technique', minutes: 6,
      instructions: ['Play the chord on beat 1, then the next chord half a beat early.', 'The early chord lands on the "and" of 4.', 'Listen to how this pushes the music forward.', 'Try it with the full chart.'],
      check: 'The early chord feels like a push, not a mistake.',
      play: [{ label: 'Anticipation', seq: st(C.ii, 1.5) + ' _:2 ' + st(C.ii, 0.5) + ' ' + st(C.V, 0.5) + ' _:3.5', bpm: 80 }],
      band: { chart: IIVI, bpm: 80 },
      lessonIds: ['g7.4']
    },
    {
      id: 'g-chord-tones-iivi', title: 'Solo with chord tones only', level: 'advanced', order: 10, skill: 'improvisation', minutes: 8,
      instructions: ['Play the Dm7, G7 and Cmaj7 arpeggios shown, one per bar.', 'Now make your own line using only chord tones. Start on any of them.', 'Land on a chord tone of the new chord on the first beat of each bar.', 'Leave space between phrases.'],
      check: 'Every first beat of the bar is a chord tone of that chord.',
      play: [{ label: 'The three arpeggios', seq: Dm + ' ' + G7 + ' ' + CM, bpm: 70 }],
      band: { chart: IIVI, bpm: 80 },
      lessonIds: ['g8.1']
    },
    {
      id: 'g-guide-tones', title: 'Connect the guide tones', level: 'advanced', order: 20, skill: 'improvisation', minutes: 8,
      instructions: ['Guide tones are the thirds and sevenths. They move by half step when chords change.', 'Play the line shown: F to E, C to B, over Dm7, G7 and Cmaj7.', 'Then decorate: add passing notes between the guide tones.', 'Use the band and keep the guide tones on the strong beats.'],
      check: 'You can hear the smooth line under the chord changes.',
      play: [{ label: 'Guide-tone line', seq: guide, bpm: 70 }],
      band: { chart: IIVI, bpm: 80 },
      lessonIds: ['g8.2']
    },
    {
      id: 'g-motif-development', title: 'Develop one motif', level: 'advanced', order: 30, skill: 'improvisation', minutes: 8,
      instructions: ['Learn the short motif until you can play it from memory.', 'Repeat it a step higher, then a step lower.', 'Change the rhythm but keep the pitches.', 'Answer it with a new idea, then bring it back.'],
      check: 'Your solo has one idea you can recognize, played at least three ways.',
      play: [{ label: 'The motif', seq: motif, bpm: 70 }],
      band: { chart: IIVI, bpm: 80 },
      lessonIds: ['g8.2', 'g8.4']
    },
    {
      id: 'g-chord-melody-bar', title: 'Chord-melody: melody over a shape', level: 'advanced', order: 50, skill: 'voicings', minutes: 8,
      instructions: ['Pick a simple tune in your own words, or the motif from the lesson.', 'Choose the top note of each chord shape so it matches the melody.', 'Play the melody note with the chord on strong beats and alone between.', 'Start with two bars before you try eight.'],
      check: 'Melody and chords sound like one guitar, not two parts.',
      play: [{ label: 'Chord, then note', seq: st(D2.i3, 2) + ' 1/8:1 1/7:1', bpm: 60 }],
      lessonIds: ['g8.3']
    },
    {
      id: 'g-own-tune', title: 'Write eight bars of your own', level: 'advanced', order: 40, skill: 'improvisation', minutes: 10,
      instructions: ['Pick a chord chart: ii–V–I, then a turnaround.', 'Write a short melody that lands on chord tones at the start of each bar.', 'Play it over the band, then change one thing and play it again.', 'Record your best take on the Recordings page.'],
      check: 'You can play your tune twice the same way.',
      play: [{ label: 'Starting idea', seq: motif, bpm: 70 }],
      band: { chart: IIVI, bpm: 80 },
      lessonIds: ['g8.4']
    },
    {
      id: 'g-analyze-chart-roman', title: 'Roman numerals on a guitar chart', level: 'advanced', order: 10, skill: 'analysis', minutes: 5,
      instructions: ['Open the quiz and name each chord by its Roman numeral.', 'Spot the ii–V–I first, then work outward.', 'Say the key before you start.'],
      check: 'Every chord has a numeral and you can say why.',
      quiz: ['roman'],
      lessonIds: ['g7.3']
    },
    {
      id: 'g-analyze-iivi', title: 'Find the ii–V–I on the neck', level: 'advanced', order: 20, skill: 'analysis', minutes: 5,
      instructions: ['Look at each chord chart in the quiz.', 'Mark every ii–V–I, even if it changes key partway.', 'Then find a shape for each on the neck.'],
      check: 'You find every ii–V–I in a chart.',
      quiz: ['iiv'],
      lessonIds: ['g7.3', 'g8.1']
    },
    {
      id: 'g-analyze-form', title: 'Hear the form of a tune', level: 'advanced', order: 30, skill: 'analysis', minutes: 6,
      instructions: ['Listen to the example form and mark where each section starts.', 'Name the shape (AABA, blues, or other).', 'Then strum a chord on beat 1 of every section.'],
      check: 'You name the form and its section lengths.',
      quiz: ['form'],
      lessonIds: ['g8.4']
    },
    {
      id: 'g-theory-guide-tones', title: 'Why guide tones move by half step', level: 'advanced', order: 10, skill: 'theory', minutes: 5,
      instructions: ['In ii–V–I, the seventh of ii (C) falls to the third of V (B).', 'The seventh of V (F) falls to the third of I (E).', 'Play both pairs on strings 4 and 3.', 'Name the interval between each pair.'],
      check: 'You say that every guide tone moves a half step down.',
      play: [{ label: 'C to B, F to E', seq: '2/1:1 3/0:1', bpm: 60 }],
      link: { href: '#theory-guide-tones', text: 'Read Guide tones' },
      lessonIds: ['g8.2']
    },
    {
      id: 'g-theory-extensions', title: 'Extensions on the guitar', level: 'advanced', order: 20, skill: 'theory', minutes: 5,
      instructions: ['Play Cmaj7 in drop 2, then move the top note up a whole step to get a 9.', 'Compare how it sounds.', 'Do the same on Dm7 and G7.', 'Name each extension by number.'],
      check: 'You name the 9th, 11th and 13th in a chord.',
      play: [{ label: 'Cmaj7, then Cmaj9', seq: st(D2.root, 2) + ' ' + st('4/10+3/12+2/12+1/10', 2), bpm: 60 }],
      link: { href: '#theory-extensions', text: 'Read Extensions' },
      lessonIds: ['g7.1']
    },
    {
      id: 'g-speed-lines', title: 'Clean eighth-note lines', level: 'advanced', order: 20, skill: 'technique', minutes: 7,
      instructions: ['Play the chord tones as even eighth notes with alternate picking.', 'Start slow with a click and raise the tempo in small steps.', 'Keep the picking hand relaxed.', 'Stop when notes start to smear.'],
      check: 'Every note is even and clear at your top tempo.',
      targets: { start: 70, goal: 110, note: 'Raise the tempo by 4 bpm only when it is clean.' },
      play: [{ label: 'Arpeggio line', seq: '4/0:0.5 4/3:0.5 3/2:0.5 2/1:0.5 3/2:0.5 4/3:0.5 4/0:1', bpm: 70 }],
      lessonIds: ['g8.1']
    },
    {
      id: 'g-ear-sevenths', title: 'Hear a seventh chord by ear', level: 'advanced', order: 10, skill: 'ear', minutes: 5, instrument: 'both',
      instructions: ['Play one chord on your guitar, then close your eyes and name its quality.', 'Compare major seventh, dominant seventh and minor seventh.', 'Go to the ear trainer for the full exercise.'],
      check: 'You tell the three seventh qualities apart.',
      link: { href: '#ear-sevenths', text: 'Open the ear trainer' },
      lessonIds: ['g7.1']
    }
  ];
  G.forEach(function (d) { d.instrument = d.instrument || 'guitar'; PP.DRILLS.push(d); });
}(window.PP));
