/* Drill library. Each drill is a short, repeatable practice task.
   Fields:
     id, title
     level: beginner | intermediate | advanced
     instrument: piano | guitar | both (default piano)
     skill: scales | arpeggios | chords | intervals | rhythm | reading | ear | voicings | improvisation | technique | theory | analysis | fretboard | caged
     minutes: 2-10 (a realistic time for one round)
     instructions: [steps]          check: how you know it went well
     targets: { start, goal, note } bpm to start at and aim for; note is a tip
     play: [{ label, seq, bpm, meter }]   optional examples (sequence syntax, see CLAUDE.md)
     band: { chart: [[sym], [sym, sym]], bpm }   optional backing band preset
     lessonIds: ['1.1', ...]         lessons this drill belongs to
     link: { href, text }            optional button to a related page (ear trainer, theory topic)
   All melodies here are original exercises; nothing is copied from a published piece. */
(function (PP) {
  'use strict';

  const D = [
    // ---------- Batch 1: beginner technique, stages 1-2 ----------
    {
      id: 'black-key-groups', title: 'Find the black-key groups', level: 'beginner', order: 10, skill: 'technique', minutes: 3,
      instructions: [
        'With your right hand, play every group of two black keys on the piano, from the bottom to the top, using fingers 2 and 3 together.',
        'Then play every group of three black keys with fingers 2, 3 and 4 together.',
        'Do the same with your left hand, from the top down to the bottom.',
        'Say "two" or "three" out loud as you land on each group.'
      ],
      check: 'You can land on any group without looking twice, and your fingers stay curved.',
      targets: { start: 60, goal: 90, note: 'One group per click. Look first, then move, then play.' },
      play: [{ label: 'Two, then three', seq: 'Db4+Eb4:2 Gb4+Ab4+Bb4:2 Db5+Eb5:2 Gb5+Ab5+Bb5:2', bpm: 70 }],
      lessonIds: ['1.1']
    },
    {
      id: 'find-every-c', title: 'Find every C, F and B', level: 'beginner', order: 20, skill: 'technique', minutes: 3,
      instructions: [
        'C sits just left of each group of two black keys. Play every C from the bottom of the piano to the top with finger 3.',
        'F sits just left of each group of three black keys. Play every F the same way.',
        'B sits just right of each group of three. Play every B.',
        'Finally, ask someone (or the random button in Keyboard) to name a letter and find it within two seconds.'
      ],
      check: 'You find each letter by its black-key landmark, not by counting up from A.',
      targets: { start: 60, goal: 100, note: 'Each C on a beat. Raise the tempo when you never miss.' },
      play: [{ label: 'Every C in the middle', seq: 'C2 C3 C4 C5 C6:2', bpm: 70 }, { label: 'Every F', seq: 'F2 F3 F4 F5 F6:2', bpm: 70 }],
      lessonIds: ['1.1']
    },
    {
      id: 'white-key-walk', title: 'White-key walk with names', level: 'beginner', order: 30, skill: 'technique', minutes: 4,
      instructions: [
        'Put right-hand finger 3 on middle C. Walk up the white keys one at a time with finger 3 only, saying each letter: C D E F G A B C.',
        'Walk back down the same way.',
        'Repeat with left-hand finger 3, starting on the C below middle C.',
        'Keep your wrist level and let the arm carry the finger along.'
      ],
      check: 'You say the right letter as each key goes down, with no pause at E-F or B-C.',
      targets: { start: 60, goal: 100, note: 'One key per click.' },
      play: [{ label: 'Up and down from middle C', seq: 'C4 D4 E4 F4 G4 A4 B4 C5 B4 A4 G4 F4 E4 D4 C4:2', bpm: 80 }],
      lessonIds: ['1.1', '1.4']
    },
    {
      id: 'five-finger-c-rh', title: 'Five-finger C position, right hand', level: 'beginner', order: 40, skill: 'technique', minutes: 5,
      instructions: [
        'Right-hand thumb on middle C, one finger per key: C D E F G.',
        'Play up and back down, one note per click: fingers 1 2 3 4 5 4 3 2 1.',
        'Keep every finger touching its key, even when it is not playing.',
        'Play it three times quietly, then three times a little louder.'
      ],
      check: 'All five notes sound equally loud, and finger 4 does not collapse at the first joint.',
      targets: { start: 60, goal: 120, note: 'Raise the tempo by 5 only after three clean rounds.' },
      play: [{ label: 'Up and down', seq: 'C4 D4 E4 F4 G4 F4 E4 D4 C4:2', bpm: 80 }],
      lessonIds: ['1.2', '2.1']
    },
    {
      id: 'five-finger-c-lh', title: 'Five-finger C position, left hand', level: 'beginner', order: 50, skill: 'technique', minutes: 5,
      instructions: [
        'Left-hand finger 5 on the C below middle C, one finger per key: C D E F G.',
        'Play up and back down: fingers 5 4 3 2 1 2 3 4 5.',
        'The left hand is usually weaker. Go slowly and listen for even notes.',
        'Finish with three rounds at the same tempo as your right hand.'
      ],
      check: 'The left hand sounds as even as the right, with no bumps on fingers 4 and 5.',
      targets: { start: 60, goal: 110, note: 'Match the right-hand tempo before going faster.' },
      play: [{ label: 'Up and down', seq: 'C3 D3 E3 F3 G3 F3 E3 D3 C3:2', bpm: 80 }],
      lessonIds: ['1.2', '2.1']
    },
    {
      id: 'finger-independence', title: 'Finger independence in thirds', level: 'beginner', order: 60, skill: 'technique', minutes: 5,
      instructions: [
        'In C position, play these finger pairs one after another: 1-3, 2-4, 3-5, then back 5-3, 4-2, 3-1.',
        'The fingers that are not playing stay resting on their keys.',
        'Do it with the right hand, then with the left hand (left hand starts on finger 5).',
        'Count "one and" for each pair.'
      ],
      check: 'Nothing else moves while one finger plays, and the skips sound as even as steps.',
      targets: { start: 60, goal: 100, note: 'Slow and loose wins here.' },
      play: [{ label: 'Right hand', seq: 'C4 E4 D4 F4 E4 G4 _ G4 E4 F4 D4 E4 C4:2', bpm: 80 }],
      lessonIds: ['1.2', '2.1']
    },
    {
      id: 'hands-in-octaves', title: 'Hands together in octaves', level: 'beginner', order: 70, skill: 'technique', minutes: 5,
      instructions: [
        'Left hand in C position on C3, right hand in C position on C4.',
        'Play up and down the five notes with both hands at once. The hands play the same letters an octave apart.',
        'Left hand uses fingers 5 4 3 2 1 while the right uses 1 2 3 4 5, so say the left-hand finger numbers out loud.',
        'Stop and restart if the hands come apart.'
      ],
      check: 'Both notes of each pair go down at exactly the same time.',
      targets: { start: 50, goal: 100, note: 'Start slower than either hand alone.' },
      play: [{ label: 'Parallel octaves', seq: 'C3+C4 D3+D4 E3+E4 F3+F4 G3+G4 F3+F4 E3+E4 D3+D4 C3+C4:2', bpm: 70 }],
      lessonIds: ['1.2', '2.4']
    },
    {
      id: 'thumb-under', title: 'Thumb under, thumb over', level: 'beginner', order: 80, skill: 'technique', minutes: 5,
      instructions: [
        'Right hand: play C D E with fingers 1 2 3, then pass the thumb under finger 3 to play F.',
        'Play F G with fingers 1 2, then come back: G F with 2 1, cross finger 3 over the thumb to E, then D C.',
        'Keep the wrist level. The thumb moves under early, while finger 2 is playing.',
        'Left hand mirrors it: start on G3 with finger 1, play G F E (1 2 3), thumb under to D... then back up.'
      ],
      check: 'There is no gap or bump when the thumb crosses, and the elbow does not fly out.',
      targets: { start: 50, goal: 100, note: 'This is the motion that makes scales work. Do it daily.' },
      play: [{ label: 'Right hand crossing', seq: 'C4 D4 E4 F4 G4 F4 E4 D4 C4:2', bpm: 70 }, { label: 'Left hand crossing', seq: 'G3 F3 E3 D3 C3 D3 E3 F3 G3:2', bpm: 70 }],
      lessonIds: ['2.2']
    },
    {
      id: 'c-major-scale-rh', title: 'C major scale, right hand', level: 'beginner', order: 10, skill: 'scales', minutes: 5,
      instructions: [
        'Fingering: 1 2 3, thumb under, 1 2 3 4 5 (C D E, F G A B C).',
        'Play one octave up and down, one note per click.',
        'Coming down, finger 3 crosses over the thumb after F.',
        'Once it is steady, play two notes per click.'
      ],
      check: 'The thumb crossing is invisible to the ear, and you use the same fingering every time.',
      targets: { start: 60, goal: 120, note: 'Goal: two notes per click at 80 bpm, then raise it.' },
      play: [{ label: 'One octave', seq: 'C4 D4 E4 F4 G4 A4 B4 C5 B4 A4 G4 F4 E4 D4 C4:2', bpm: 80 }],
      lessonIds: ['2.2']
    },
    {
      id: 'c-major-scale-lh', title: 'C major scale, left hand', level: 'beginner', order: 20, skill: 'scales', minutes: 5,
      instructions: [
        'Fingering going up: 5 4 3 2 1, then finger 3 crosses over to A, 2 1 (C D E F G, A B C).',
        'Going down: 1 2 3, thumb under to G, 1 2 3 4 5.',
        'Play one octave up and down, one note per click.',
        'Then play both hands together, an octave apart, very slowly.'
      ],
      check: 'Hands together, the crossings happen at different moments in each hand and you stay steady anyway.',
      targets: { start: 50, goal: 110, note: 'Hands together is the real goal. Take it slowly.' },
      play: [{ label: 'Left hand', seq: 'C3 D3 E3 F3 G3 A3 B3 C4 B3 A3 G3 F3 E3 D3 C3:2', bpm: 80 }, { label: 'Hands together', seq: 'C3+C4 D3+D4 E3+E4 F3+F4 G3+G4 A3+A4 B3+B4 C4+C5:2', bpm: 60 }],
      lessonIds: ['2.2']
    },

    // ---------- Batch 2: beginner rhythm, reading, chords, positions ----------
    {
      id: 'steady-quarters', title: 'Steady quarter notes', level: 'beginner', order: 10, skill: 'rhythm', minutes: 3,
      instructions: [
        'Start the metronome. Play middle C on every click, counting "1 2 3 4" out loud.',
        'Then play only on beat 1 and hold for four beats (a whole note). Keep counting.',
        'Then play on 1 and 3, holding each for two beats (half notes).',
        'Mix them: four quarters, two halves, one whole. Repeat.'
      ],
      check: 'Your note lands exactly on the click: you hear one sound, not two.',
      targets: { start: 60, goal: 100, note: 'Counting out loud is the drill. Don\'t skip it.' },
      play: [{ label: 'Quarters, halves, whole', seq: 'C4 C4 C4 C4 C4:2 C4:2 C4:4', bpm: 80 }],
      lessonIds: ['1.3']
    },
    {
      id: 'rests-and-holds', title: 'Rests count too', level: 'beginner', order: 20, skill: 'rhythm', minutes: 4,
      instructions: [
        'Play C on beats 1 and 2, then rest on 3 and 4 while counting out loud.',
        'Play C on beat 1, hold through 2, rest on 3, play on 4.',
        'Make up your own one-bar pattern of notes and rests and repeat it four times.',
        'During rests, lift the finger off the key so the sound really stops.'
      ],
      check: 'Rests are silent and exactly as long as they should be.',
      targets: { start: 60, goal: 100, note: 'Lift on the rest. A held note is not a rest.' },
      play: [{ label: 'Two patterns', seq: 'C4 C4 _ _ C4:2 _ C4', bpm: 80 }],
      lessonIds: ['1.3']
    },
    {
      id: 'staff-landmarks', title: 'Staff landmarks', level: 'beginner', order: 10, skill: 'reading', minutes: 4,
      instructions: [
        'Learn three landmark notes: middle C (one ledger line between the staves), treble G (the line the treble clef curls around), bass F (the line between the two dots of the bass clef).',
        'Play each landmark while saying its name.',
        'Now read the example from the staff: say each note, then play it.',
        'Use the landmarks to find neighbours: one step up or down is the next line or space.'
      ],
      check: 'You can find any note within a step or skip of a landmark without counting from the bottom line.',
      link: { href: '#read-notes', text: 'Open the note reader' },
      targets: { start: 50, goal: 80, note: 'Name first, play second.' },
      play: [{ label: 'Landmarks', seq: 'F3:2 C4:2 G4:2 _:2', bpm: 70 }, { label: 'Neighbours of G', seq: 'G4 A4 G4 F4 G4 B4 G4 E4 G4:2', bpm: 70 }],
      lessonIds: ['1.4']
    },
    {
      id: 'steps-and-skips', title: 'Read steps and skips', level: 'beginner', order: 20, skill: 'reading', minutes: 5,
      instructions: [
        'On the staff, a step goes from a line to the next space (or space to line). A skip goes line to line or space to space.',
        'Before you play, look at the example and say "step up", "skip down" and so on for each move.',
        'Then play it in C position without looking at your hands.',
        'For more, use the note reader (button below).'
      ],
      check: 'You read the shape of the line, not each note name, and your eyes stay on the page.',
      link: { href: '#read-notes', text: 'Open the note reader' },
      targets: { start: 50, goal: 90, note: 'Eyes on the page.' },
      play: [{ label: 'Steps and skips', seq: 'C4 D4 E4 C4 E4 G4 F4 D4 E4 C4:2', bpm: 70 }],
      lessonIds: ['1.4', '4.2']
    },
    {
      id: 'whole-half-steps', title: 'Whole and half steps', level: 'beginner', order: 10, skill: 'intervals', minutes: 4,
      instructions: [
        'A half step is the very next key, black or white. Play half steps up from C: C, Db, D, Eb, E, F.',
        'A whole step skips one key. Play whole steps up from C: C, D, E, F#, G#, and notice you leave the white keys at once.',
        'Find the two places where white keys are only a half step apart (E-F and B-C).',
        'Play the pattern W W H W W W H from C and hear the major scale appear.'
      ],
      check: 'You can say whether any two neighbouring white keys are a whole or a half step.',
      targets: { start: 60, goal: 90, note: '' },
      play: [{ label: 'Half steps from C', seq: 'C4 Db4 D4 Eb4 E4 F4:2', bpm: 80 }, { label: 'W W H W W W H', seq: 'C4 D4 E4 F4 G4 A4 B4 C5:2', bpm: 80 }],
      lessonIds: ['2.1']
    },
    {
      id: 'five-finger-g', title: 'Five-finger G position', level: 'beginner', order: 90, skill: 'technique', minutes: 5,
      instructions: [
        'Right-hand thumb on G above middle C: G A B C D. Left hand finger 5 on G below middle C.',
        'Play up and down with each hand, then both together.',
        'Then move the hands to D position: D E F# G A. Finger 3 plays the black key F#.',
        'Notice that the pattern of whole and half steps is the same in every position.'
      ],
      check: 'Your hand shifts as one unit and lands in place without searching.',
      targets: { start: 60, goal: 110, note: '' },
      play: [{ label: 'G position', seq: 'G4 A4 B4 C5 D5 C5 B4 A4 G4:2', bpm: 80 }, { label: 'D position', seq: 'D4 E4 F#4 G4 A4 G4 F#4 E4 D4:2', bpm: 80 }],
      lessonIds: ['2.1']
    },
    {
      id: 'lh-i-iv-v', title: 'Left-hand I, IV and V chords', level: 'beginner', order: 10, skill: 'chords', minutes: 5,
      instructions: [
        'In the left hand, play C major as C E G (fingers 5 3 1).',
        'For F, keep C and move the others: C F A (5 2 1). For G, keep G at the bottom of a B D G shape: B D G (5 3 1)... or simply G B D if that is easier.',
        'Play C, F, C, G, C, one chord per bar, holding each for four clicks.',
        'Move with the smallest possible hand motion.'
      ],
      check: 'The chord changes happen on beat 1 with no gap.',
      targets: { start: 60, goal: 100, note: '' },
      play: [{ label: 'C F C G C', seq: 'C3+E3+G3:4 C3+F3+A3:4 C3+E3+G3:4 B2+D3+G3:4 C3+E3+G3:4', bpm: 80 }],
      lessonIds: ['2.3']
    },
    {
      id: 'lh-broken-chords', title: 'Left-hand broken chords', level: 'beginner', order: 10, skill: 'arpeggios', minutes: 5,
      instructions: [
        'Play C E G E (fingers 5 3 1 3) as even quarter notes, four times.',
        'Then change to the F shape (C F A F) and the G shape (B D G D).',
        'Play the pattern C, F, C, G, C, one bar each.',
        'Once steady, add the right hand on long notes: C, then A, then G, then B, then C.'
      ],
      check: 'The broken chord is even and quiet enough to sit under a melody.',
      targets: { start: 60, goal: 110, note: '' },
      play: [{ label: 'Broken I-IV-I-V-I', seq: 'C3 E3 G3 E3 C3 F3 A3 F3 C3 E3 G3 E3 B2 D3 G3 D3 C3+E3+G3:4', bpm: 90 }],
      lessonIds: ['2.3', '2.4']
    },
    {
      id: 'melody-over-chords', title: 'Melody over left-hand chords', level: 'beginner', order: 100, skill: 'technique', minutes: 8,
      instructions: [
        'Learn the right-hand melody alone first (it uses C position).',
        'Learn the left-hand block chords alone: one chord per bar.',
        'Put them together very slowly. The left hand plays on beat 1 and holds.',
        'Make the melody louder than the chords: right hand sings, left hand whispers.'
      ],
      check: 'You can play it through twice without stopping, with the melody on top.',
      targets: { start: 50, goal: 90, note: 'Hands separate first, every time.' },
      play: [{ label: 'Hands together', seq: 'C3+E3+G3+E4 D4 E4 C4 C3+F3+A3+F4 E4 D4 C4 B2+D3+G3+D4 E4 F4 D4 C3+E3+G3+C4:4', bpm: 80 }],
      lessonIds: ['2.4']
    },
    {
      id: 'dynamics-five', title: 'Loud and soft in five fingers', level: 'beginner', order: 110, skill: 'technique', minutes: 4,
      instructions: [
        'Play the C position pattern very softly (pp), then softly (p), medium (mf) and loud (f).',
        'Then play one round that gets gradually louder going up and softer coming down.',
        'Loud comes from arm weight, not from hitting harder with the fingers.',
        'Record yourself with the recorder and listen back: is the change really audible?'
      ],
      check: 'Someone listening could tell the four levels apart.',
      targets: { start: 60, goal: 90, note: '' },
      play: [{ label: 'Up and down', seq: 'C4 D4 E4 F4 G4 F4 E4 D4 C4:2', bpm: 80 }],
      lessonIds: ['1.2', '4.3']
    },
    // ---------- Batch 3: scales, arpeggios, inversions (stages 2-4) ----------
    {
      id: 'g-major-scale-ht', title: 'G major scale, hands together', level: 'beginner', order: 30, skill: 'scales', minutes: 6,
      instructions: [
        'G major is G A B C D E F# G. F# is its only black key; say "sharp" as you play it.',
        'Right hand 1 2 3 1 2 3 4 5. Left hand 5 4 3 2 1 3 2 1.',
        'Hands separately twice each, then hands together, one note per click, up and down.',
        'When it is clean, play two notes per click.'
      ],
      check: 'The thumbs cross at different moments, and you cannot hear either crossing.',
      targets: { start: 50, goal: 90, note: 'Only move to two notes per click when one per click feels easy.' },
      play: [{ label: 'Hands together, one octave', seq: 'G3+G4 A3+A4 B3+B4 C4+C5 D4+D5 E4+E5 F#4+F#5 G4+G5 F#4+F#5 E4+E5 D4+D5 C4+C5 B3+B4 A3+A4 G3+G4:2', bpm: 70 }],
      lessonIds: ['3.1']
    },
    {
      id: 'f-major-scale', title: 'F major scale (finger 4 on B-flat)', level: 'beginner', order: 40, skill: 'scales', minutes: 6,
      instructions: [
        'F major is F G A Bb C D E F. Its one black key is B-flat.',
        'Right hand: 1 2 3 4 1 2 3 4. Finger 4 plays Bb, then the thumb tucks under to C.',
        'Left hand uses the usual 5 4 3 2 1 3 2 1.',
        'Each hand twice, then hands together slowly.'
      ],
      check: 'Your right thumb never lands on Bb.',
      targets: { start: 50, goal: 90, note: 'The right hand is the odd one out, so give it twice the time.' },
      play: [{ label: 'Right hand up and down', seq: 'F4 G4 A4 Bb4 C5 D5 E5 F5 E5 D5 C5 Bb4 A4 G4 F4:2', bpm: 70 }],
      lessonIds: ['3.1']
    },
    {
      id: 'contrary-motion-c', title: 'Contrary-motion C scale', level: 'beginner', order: 50, skill: 'scales', minutes: 5,
      instructions: [
        'Both thumbs on middle C. The right hand goes up while the left hand goes down.',
        'The hands mirror each other, so the same finger numbers play together: 1 2 3 1 2 3 4 5.',
        'Go out one octave and come back to middle C.',
        'This is the easiest way to play a scale hands together. Use it as a warm-up.'
      ],
      check: 'Both thumbs cross under at the same moment and the two hands sound like one.',
      targets: { start: 60, goal: 100, note: '' },
      play: [{ label: 'Out and back', seq: 'C4 B3+D4 A3+E4 G3+F4 F3+G4 E3+A4 D3+B4 C3+C5 D3+B4 E3+A4 F3+G4 G3+F4 A3+E4 B3+D4 C4:2', bpm: 70 }],
      lessonIds: ['2.2']
    },
    {
      id: 'a-minor-three-forms', title: 'A minor: natural, harmonic, melodic', level: 'intermediate', order: 10, skill: 'scales', minutes: 7,
      instructions: [
        'Natural minor is the white keys from A to A.',
        'Harmonic minor raises the 7th, so G becomes G#. Listen for the wide gap between F and G#.',
        'Melodic minor raises the 6th and 7th going up (F#, G#) and comes down as natural minor.',
        'Play each form with the right hand (1 2 3 1 2 3 4 5), then say which one you just played.'
      ],
      check: 'You can play any of the three when someone names it, without stopping to work it out.',
      targets: { start: 60, goal: 100, note: '' },
      play: [
        { label: 'Natural', seq: 'A3 B3 C4 D4 E4 F4 G4 A4:2', bpm: 80 },
        { label: 'Harmonic', seq: 'A3 B3 C4 D4 E4 F4 G#4 A4:2', bpm: 80 },
        { label: 'Melodic up, natural down', seq: 'A3 B3 C4 D4 E4 F#4 G#4 A4 G4 F4 E4 D4 C4 B3 A3:2', bpm: 80 }
      ],
      lessonIds: ['3.5']
    },
    {
      id: 'chromatic-scale', title: 'Chromatic scale with 1-3 fingering', level: 'intermediate', order: 20, skill: 'scales', minutes: 5,
      instructions: [
        'Every black key gets finger 3. White keys get the thumb, except where two white keys sit side by side (E-F, B-C): there use 1 then 2.',
        'Right hand from middle C up one octave and back down.',
        'Keep the hand forward, close to the black keys, so the thumb has less distance to travel.',
        'Then the left hand an octave lower, same idea.'
      ],
      check: 'All twelve notes come out equally loud; the thumb does not thump.',
      targets: { start: 60, goal: 120, note: 'Two notes per click once the fingering is automatic.' },
      play: [{ label: 'Up and back (spelled in flats)', seq: 'C4 Db4 D4 Eb4 E4 F4 Gb4 G4 Ab4 A4 Bb4 B4 C5 B4 Bb4 A4 Ab4 G4 Gb4 F4 E4 Eb4 D4 Db4 C4:2', bpm: 90 }],
      lessonIds: ['3.1', '4.1']
    },
    {
      id: 'triad-inversions-walk', title: 'Triad inversions up the keyboard', level: 'beginner', order: 20, skill: 'chords', minutes: 5,
      instructions: [
        'C major in root position (C E G), first inversion (E G C), second inversion (G C E), then root position an octave up.',
        'Right-hand fingering: 1 3 5, 1 2 5, 1 3 5, 1 3 5.',
        'Come back down the same way.',
        'Repeat with F major and G major.'
      ],
      check: 'You can name each inversion from its lowest note: root, third or fifth on the bottom.',
      targets: { start: 60, goal: 100, note: 'Move the hand as one shape; do not reach with single fingers.' },
      play: [{ label: 'C major inversions', seq: 'C4+E4+G4 E4+G4+C5 G4+C5+E5 C5+E5+G5:2 G4+C5+E5 E4+G4+C5 C4+E4+G4:2', bpm: 70 }],
      lessonIds: ['3.2']
    },
    {
      id: 'arpeggio-two-octaves', title: 'Two-octave C arpeggio', level: 'intermediate', order: 10, skill: 'arpeggios', minutes: 6,
      instructions: [
        'Right hand: C E G with 1 2 3, thumb under to the next C, then E G C with 2 3 5.',
        'Left hand going up: 5 4 2 1, then finger 4 crosses over the thumb to the next E. Practice just that crossing first.',
        'Let the wrist glide sideways; do not twist the thumb hard under the hand.',
        'Hands separately, then together.'
      ],
      check: 'You cannot hear where the thumb passes under.',
      targets: { start: 60, goal: 110, note: '' },
      play: [{ label: 'Right hand, two octaves', seq: 'C4 E4 G4 C5 E5 G5 C6 G5 E5 C5 G4 E4 C4:2', bpm: 80 }],
      lessonIds: ['3.2', '4.4']
    },
    {
      id: 'scales-circle-sharps', title: 'Scales around the circle: sharp keys', level: 'intermediate', order: 30, skill: 'scales', minutes: 10,
      instructions: [
        'One octave, right hand, of C, G, D, A and E major, in that order.',
        'Before each one, say how many sharps it has and name them in order: F#, C#, G#, D#.',
        'The fingering is 1 2 3 1 2 3 4 5 for all five.',
        'Next session, do the same with the left hand (5 4 3 2 1 3 2 1).'
      ],
      check: 'You name the sharps before playing and never land on a wrong white key.',
      targets: { start: 60, goal: 100, note: '' },
      play: [
        { label: 'D major', seq: 'D4 E4 F#4 G4 A4 B4 C#5 D5:2', bpm: 80 },
        { label: 'E major', seq: 'E4 F#4 G#4 A4 B4 C#5 D#5 E5:2', bpm: 80 }
      ],
      lessonIds: ['4.1']
    },
    {
      id: 'scales-circle-flats', title: 'Scales around the circle: flat keys', level: 'intermediate', order: 40, skill: 'scales', minutes: 10,
      instructions: [
        'One octave, right hand, of F, Bb, Eb and Ab major.',
        'Before each one, name the flats in order: Bb, Eb, Ab, Db.',
        'In Bb, Eb and Ab major the right thumb plays only C and F, the white keys just after each black-key group. Let that rule pick your fingers.',
        'Start on whichever finger lets the thumb land on the next C or F.'
      ],
      check: 'In Bb, Eb and Ab major your right thumb only ever lands on C or F.',
      targets: { start: 50, goal: 90, note: '' },
      play: [
        { label: 'Bb major', seq: 'Bb3 C4 D4 Eb4 F4 G4 A4 Bb4:2', bpm: 80 },
        { label: 'Eb major', seq: 'Eb4 F4 G4 Ab4 Bb4 C5 D5 Eb5:2', bpm: 80 }
      ],
      lessonIds: ['4.1']
    },
    {
      id: 'key-signature-flash', title: 'Key signature flash', level: 'intermediate', order: 10, skill: 'theory', minutes: 4,
      instructions: [
        'Sharp keys: the last sharp is the 7th note of the key, so go up a half step (F#, C# means D major).',
        'Flat keys: the second-to-last flat names the key (Bb, Eb, Ab means Eb major). One flat is F major.',
        'Quiz yourself on ten keys at random and answer out loud within three seconds.',
        'Then name each relative minor: three half steps below the major key.'
      ],
      check: 'Ten right in a row, each in under three seconds.',
      lessonIds: ['3.1', '4.1']
    },
    // ---------- Batch 4: rhythm and reading (stages 3-4) ----------
    {
      id: 'eighth-notes-count', title: 'Eighth notes: "1 and 2 and"', level: 'beginner', order: 30, skill: 'rhythm', minutes: 4,
      instructions: [
        'Start the metronome. Count out loud: "1 and 2 and 3 and 4 and". The numbers land on the clicks.',
        'Play one C on every number, then one C on every number and every "and".',
        'Switch between the two every bar without stopping.',
        'Then play the example, which mixes quarters and eighths.'
      ],
      check: 'Each "and" falls exactly halfway between clicks, not rushed toward the next one.',
      targets: { start: 60, goal: 100, note: '' },
      play: [{ label: 'Quarters and eighths', seq: 'C4 C4 C4:0.5 C4:0.5 C4 E4:0.5 E4:0.5 E4:0.5 E4:0.5 E4 _ G4:0.5 G4:0.5 G4:0.5 G4:0.5 C5:2', bpm: 80 }],
      lessonIds: ['3.4']
    },
    {
      id: 'dotted-quarter-feel', title: 'Dotted quarter, then eighth', level: 'intermediate', order: 10, skill: 'rhythm', minutes: 4,
      instructions: [
        'A dotted quarter lasts one and a half beats. Count "1 (2) and" and play on 1 and on the "and" of 2.',
        'Clap the pattern with the metronome four times before touching the keys.',
        'Play the example. The short note always leans into the next long one.',
        'Make up your own four-bar tune on C D E F G using only this rhythm.'
      ],
      check: 'The eighth note lands on the "and", not early like a lazy triplet.',
      targets: { start: 60, goal: 96, note: '' },
      play: [{ label: 'Long-short pairs', seq: 'C4:1.5 D4:0.5 E4:1.5 F4:0.5 G4:1.5 F4:0.5 E4:2 D4:1.5 E4:0.5 F4:1.5 D4:0.5 C4:4', bpm: 72 }],
      lessonIds: ['3.4']
    },
    {
      id: 'ties-across-barline', title: 'Ties across the bar line', level: 'intermediate', order: 20, skill: 'rhythm', minutes: 4,
      instructions: [
        'A tie joins two notes of the same pitch into one. Play the first and hold through the second.',
        'Count out loud and hold through beat 1 of the next bar without playing it.',
        'The example holds the last note of each bar over the bar line. Hearing beat 1 go silent is the point.',
        'Clap it first, then play it.'
      ],
      check: 'You do not re-strike the tied note, and the following note still comes in on time.',
      targets: { start: 60, goal: 90, note: '' },
      play: [{ label: 'Held over the bar', seq: 'C4 D4 E4 G4:2 F4 E4 D4:2 E4 C4:4', bpm: 72 }],
      lessonIds: ['3.4']
    },
    {
      id: 'three-four-waltz', title: 'Three-four time: bass, chord, chord', level: 'intermediate', order: 30, skill: 'rhythm', minutes: 5,
      instructions: [
        'In 3/4 every bar has three beats, with the strongest on beat 1.',
        'Left hand: a low bass note on 1 and a short, light chord on 2 and on 3.',
        'Use C, then F, then G, then C, one bar each.',
        'Add a right-hand note on beat 1 of each bar when the left hand is steady.'
      ],
      check: 'Beat 1 sounds clearly heavier than 2 and 3, and the chords on 2 and 3 are short.',
      targets: { start: 80, goal: 132, note: 'Set the metronome to 3 beats.' },
      play: [{ label: 'C F G C, oom-pah-pah', seq: 'C3 E3+G3 E3+G3 F2 A3+C4 A3+C4 G2 B3+D4 B3+D4 C3 E3+G3 E3+G3', bpm: 100, meter: 3 }],
      lessonIds: ['3.4']
    },
    {
      id: 'syncopation-basics', title: 'Syncopation: playing on the "and"', level: 'intermediate', order: 40, skill: 'rhythm', minutes: 5,
      instructions: [
        'Count eighths out loud. Clap only on the "and"s while tapping your foot on the numbers.',
        'Now play the example: some notes start on an "and" and hold through the next click.',
        'Keep the foot going; it is your anchor.',
        'This off-beat accent is the start of every jazz comping rhythm you will learn later.'
      ],
      check: 'Your foot never follows your hands onto the "and".',
      targets: { start: 60, goal: 100, note: '' },
      play: [{ label: 'Pushed notes', seq: 'C4:0.5 E4 G4:0.5 _ C5:0.5 A4:1.5 G4:0.5 E4 _:0.5 D4:0.5 C4:2', bpm: 76 }],
      lessonIds: ['3.4', '6.2']
    },
    {
      id: 'sight-read-daily', title: 'Daily sight-reading: four new bars', level: 'intermediate', order: 10, skill: 'reading', minutes: 5,
      instructions: [
        'Pick four bars you have never played: from a beginner book, a hymnal, or the example below.',
        'Thirty seconds before playing: check the key signature, the time signature, the lowest and highest notes, and any rhythm you are unsure of.',
        'Set the metronome slow and play straight through. Do not stop to fix mistakes; keep the beat going.',
        'Play it a second time, then move on to new material. Repeating it until it is perfect turns it into practice of that piece, not reading.'
      ],
      check: 'You reach the end without stopping, even if some notes were wrong.',
      targets: { start: 50, goal: 80, note: 'Slow and steady beats fast and stopping.' },
      play: [{ label: 'Four fresh bars in G', seq: 'G4 A4 B4 G4 D5:2 B4:2 C5 A4 B4 G4 A4:4', bpm: 60 }],
      lessonIds: ['4.2']
    },
    {
      id: 'bass-clef-landmarks', title: 'Bass clef landmarks', level: 'beginner', order: 30, skill: 'reading', minutes: 4,
      instructions: [
        'Learn three landmark notes in the bass clef: F3 (the line between the two dots of the clef), middle C (one ledger line above), and low C2 (two ledger lines below).',
        'Read every other note as a step or a skip from the nearest landmark.',
        'Play the example while saying each note name out loud.',
        'Close your eyes, name a bass-clef note at random, then find it on the keyboard and on the staff.'
      ],
      check: 'You name any bass-clef note within two seconds by counting from a landmark.',
      link: { href: '#read-notes', text: 'Open the note reader' },
      targets: { start: 50, goal: 80, note: '' },
      play: [{ label: 'Landmarks and neighbours', seq: 'F3 G3 E3 F3:2 C4 B3 D4 C4:2 C2 D2 E2 F2 G2:2', bpm: 66 }],
      lessonIds: ['1.4']
    },
    {
      id: 'ledger-lines-treble', title: 'Ledger lines above the treble staff', level: 'intermediate', order: 20, skill: 'reading', minutes: 4,
      instructions: [
        'High C6 sits on the second ledger line above the treble staff. A5 sits on the first.',
        'Count lines and spaces up from the top line, F5: G5 is the space above it, A5 the first ledger line.',
        'Play the example and say the names. Then make up a short pattern of your own between F5 and C6.',
        'Do the same for ledger lines below the treble staff, down to middle C and below.'
      ],
      check: 'You read A5, B5 and C6 without counting up from the staff each time.',
      link: { href: '#read-notes', text: 'Open the note reader' },
      targets: { start: 50, goal: 80, note: '' },
      play: [{ label: 'Up over the staff', seq: 'F5 G5 A5 B5 C6:2 A5 F5:2 G5 B5 C6:2', bpm: 66 }],
      lessonIds: ['1.4', '4.2']
    },
    {
      id: 'read-intervals-shape', title: 'Read intervals by shape', level: 'beginner', order: 40, skill: 'reading', minutes: 4,
      instructions: [
        'Line to the next space is a 2nd. Line to the next line is a 3rd. Line to space with one space skipped is a 4th; line to the line after next is a 5th.',
        'Without naming notes, read the example as "up a 3rd, down a 2nd" and so on.',
        'Play it from the shapes only, starting on whatever C you like.',
        'Then name the notes to check yourself.'
      ],
      check: 'You can play a melody correctly by reading the gaps, starting on any note.',
      link: { href: '#read-intervals', text: 'Open the interval reader' },
      targets: { start: 50, goal: 80, note: '' },
      play: [{ label: 'Steps, 3rds, 4ths, 5ths', seq: 'C4 E4 D4 G4 C4 F4 E4 A4 G4 C5:2 G4 E4 C4:2', bpm: 66 }],
      lessonIds: ['1.4', '2.1']
    },
    {
      id: 'rhythm-reading-rests', title: 'Reading rests as beats', level: 'beginner', order: 40, skill: 'rhythm', minutes: 4,
      instructions: [
        'A rest is a beat you count, not a beat you skip.',
        'Count out loud, and on each rest lift your hand clearly off the keys.',
        'Play the example. Two-beat rests are the ones people cut short.',
        'Write four bars of your own with at least three rests, then play them.'
      ],
      check: 'The note after each rest arrives exactly on its click.',
      targets: { start: 60, goal: 92, note: '' },
      play: [{ label: 'Notes and silences', seq: 'C4 _ E4 _ G4:2 _:2 E4 D4 _ C4 _:2 G3:2', bpm: 76 }],
      lessonIds: ['1.3']
    },
    // ---------- Batch 5: ear training and touch (stages 2-5) ----------
    {
      id: 'ear-up-or-down', title: 'Ear: higher or lower?', level: 'beginner', order: 10, skill: 'ear', minutes: 3,
      instructions: [
        'Open the direction trainer. You hear two notes; say whether the second is higher or lower.',
        'Sing both notes quietly before answering. Your voice knows the direction before your head does.',
        'Do twenty, then turn on the harder setting where the notes are close together.',
        'At the piano: have someone play two notes while you look away, or play them yourself with your eyes closed after mixing them up.'
      ],
      check: 'Eighteen out of twenty, even when the notes are only a step apart.',
      link: { href: '#ear-direction', text: 'Open the direction trainer' },
      lessonIds: ['1.1', '2.1']
    },
    {
      id: 'ear-intervals-daily', title: 'Ear: intervals, five minutes a day', level: 'intermediate', order: 10, skill: 'ear', minutes: 5,
      instructions: [
        'Open the interval trainer with only the major 3rd, perfect 4th and perfect 5th turned on.',
        'Answer from the sound, not from a song you remember. Ask: is it bright, open, hollow, tense?',
        'When you score 90% on those three, add the minor 3rd, then the 6ths, then the 7ths.',
        'Finish by playing each interval you missed at the piano three times, saying its name.'
      ],
      check: 'Ninety percent over a set of twenty before you add a new interval.',
      link: { href: '#ear-intervals', text: 'Open the interval trainer' },
      play: [{ label: 'M3, P4, P5 from C', seq: 'C4 E4:2 _ C4 F4:2 _ C4 G4:2', bpm: 70 }],
      lessonIds: ['2.1', '3.2']
    },
    {
      id: 'ear-triad-quality', title: 'Ear: major, minor, diminished, augmented', level: 'intermediate', order: 20, skill: 'ear', minutes: 5,
      instructions: [
        'Open the triad trainer. Start with major and minor only.',
        'Major sounds settled and bright, minor darker. Diminished sounds tight and unstable; augmented sounds stretched, like it wants to go somewhere.',
        'Play the four examples here first and say a word for each one.',
        'Add diminished and augmented once major and minor are easy.'
      ],
      check: 'You tell major from minor every time, and pick out diminished in most tries.',
      link: { href: '#ear-triads', text: 'Open the triad trainer' },
      play: [{ label: 'Major, minor, dim, aug on C', seq: 'C4+E4+G4:2 _ C4+Eb4+G4:2 _ C4+Eb4+Gb4:2 _ C4+E4+G#4:2', bpm: 66 }],
      lessonIds: ['3.2', '3.5']
    },
    {
      id: 'ear-seventh-chords', title: 'Ear: the four jazz seventh chords', level: 'advanced', order: 10, skill: 'ear', minutes: 5,
      instructions: [
        'Open the seventh-chord trainer: maj7, dominant 7, minor 7 and half-diminished.',
        'Listen to the top note. Maj7 has a soft rub a half step under the root; dominant 7 has a bluesy pull; m7 is mellow; m7b5 is dark and restless.',
        'Play each chord here and sing up its four notes.',
        'Then answer twenty in the trainer.'
      ],
      check: 'You tell dominant 7 from maj7 instantly. That one distinction matters most in jazz.',
      link: { href: '#ear-sevenths', text: 'Open the seventh-chord trainer' },
      play: [{ label: 'Cmaj7, C7, Cm7, Cm7b5', seq: 'C4+E4+G4+B4:2 _ C4+E4+G4+Bb4:2 _ C4+Eb4+G4+Bb4:2 _ C4+Eb4+Gb4+Bb4:2', bpm: 60 }],
      lessonIds: ['5.1']
    },
    {
      id: 'ear-scale-degrees', title: 'Ear: hear the note in the key', level: 'intermediate', order: 30, skill: 'ear', minutes: 5,
      instructions: [
        'Open the scale-degree trainer. It plays a cadence to set the key, then one note.',
        'Sing from that note down (or up) to the home note, counting the steps.',
        'Start with degrees 1, 3 and 5 only, then add 2 and 4, then 6 and 7.',
        'This is the skill that lets you play a tune by ear: it tells you where a note sits in the key.'
      ],
      check: 'You find the degree by singing to home, without guessing.',
      link: { href: '#ear-degrees', text: 'Open the scale-degree trainer' },
      lessonIds: ['2.2', '4.5']
    },
    {
      id: 'ear-progressions', title: 'Ear: hear I, IV, V and vi', level: 'intermediate', order: 40, skill: 'ear', minutes: 5,
      instructions: [
        'Open the progression trainer. Each progression starts on I.',
        'Follow the bass: IV sounds like a lift away from home, V like a door left open, vi like a darker version of home.',
        'Play the example and hum the bass notes: C, A, F, G.',
        'Then name twenty progressions in the trainer.'
      ],
      check: 'You can write down a four-chord progression after hearing it twice.',
      link: { href: '#ear-progressions', text: 'Open the progression trainer' },
      play: [{ label: 'I vi IV V in C', seq: 'C3+E4+G4+C5:2 A2+E4+A4+C5:2 F2+F4+A4+C5:2 G2+D4+G4+B4:2 C3+E4+G4+C5:4', bpm: 72 }],
      lessonIds: ['3.3']
    },
    {
      id: 'legato-staccato', title: 'Legato and staccato', level: 'beginner', order: 120, skill: 'technique', minutes: 4,
      instructions: [
        'Legato: each finger lets go of its key exactly as the next one goes down, so there is no gap.',
        'Staccato: bounce off each key from the wrist, short and light, as if the key were hot.',
        'Play the C five-finger pattern up legato and down staccato, then the other way round.',
        'Keep the tempo identical for both; staccato tends to rush.'
      ],
      check: 'Legato has no gaps and no overlaps; staccato notes are short but even.',
      targets: { start: 60, goal: 100, note: '' },
      play: [{ label: 'Up smooth, down short', seq: 'C4 D4 E4 F4 G4:2 G4:0.5 _:0.5 F4:0.5 _:0.5 E4:0.5 _:0.5 D4:0.5 _:0.5 C4:2', bpm: 72 }],
      lessonIds: ['1.2', '4.3']
    },
    {
      id: 'pedal-legato', title: 'Legato pedal: change after the chord', level: 'intermediate', order: 10, skill: 'technique', minutes: 5,
      instructions: [
        'Play a chord, then press the sustain pedal just after it sounds.',
        'At the next chord: play it, and at that moment lift the pedal and press it again quickly. Up-down, right after the new chord.',
        'Listen for no gap between chords and no blur of the old chord into the new one.',
        'Use C, A minor, F, G, one chord per bar.'
      ],
      check: 'The chords join smoothly and you never hear two chords smeared together.',
      targets: { start: 50, goal: 80, note: 'Say "play, change" out loud at first.' },
      play: [{ label: 'C Am F G, one per bar', seq: 'C3+C4+E4+G4:4 A2+C4+E4+A4:4 F2+C4+F4+A4:4 G2+B3+D4+G4:4', bpm: 66 }],
      lessonIds: ['4.3']
    },
    {
      id: 'alberti-bass', title: 'Alberti bass', level: 'intermediate', order: 20, skill: 'technique', minutes: 5,
      instructions: [
        'Left hand plays a chord broken in the order bottom, top, middle, top: C G E G.',
        'Keep the hand still over the chord and let the fingers do the work (5 1 3 1).',
        'Play it under C, F, G and C, a bar each, four notes per beat-pair.',
        'The thumb notes should be lighter than the bass notes.'
      ],
      check: 'Even eighth notes, with the bottom note slightly stronger than the rest.',
      targets: { start: 60, goal: 120, note: '' },
      play: [{ label: 'C F G C', seq: 'C3:0.5 G3:0.5 E3:0.5 G3:0.5 C3:0.5 G3:0.5 E3:0.5 G3:0.5 C3:0.5 A3:0.5 F3:0.5 A3:0.5 C3:0.5 A3:0.5 F3:0.5 A3:0.5 B2:0.5 G3:0.5 D3:0.5 G3:0.5 B2:0.5 G3:0.5 D3:0.5 G3:0.5 C3:4', bpm: 72 }],
      lessonIds: ['4.4']
    },
    {
      id: 'voice-the-melody', title: 'Melody louder than the chords', level: 'intermediate', order: 30, skill: 'technique', minutes: 5,
      instructions: [
        'Play chords in the right hand with the melody as the top note.',
        'Put a bit more weight into the fifth finger and keep the lower fingers light.',
        'Practice by playing only the top note loudly while ghosting the others, then fill them in quietly.',
        'Record yourself and listen: can you hum the melody back from the recording?'
      ],
      check: 'Someone listening can sing the top line back to you.',
      targets: { start: 50, goal: 80, note: '' },
      play: [{ label: 'Melody on top', seq: 'C4+E4+G4 C4+F4+A4 D4+G4+B4 E4+G4+C5:2 C4+F4+A4 D4+G4+B4 C4+E4+G4:2', bpm: 66 }],
      lessonIds: ['4.3', '4.4']
    },
    // ---------- Batch 6: jazz chords, voicings and swing (stages 5-6) ----------
    {
      id: 'four-sevenths-every-root', title: 'The four seventh chords on every root', level: 'intermediate', order: 10, skill: 'chords', minutes: 8,
      instructions: [
        'On one root play maj7, then lower the 7th for dominant 7, lower the 3rd for minor 7, lower the 5th for half-diminished (m7b5).',
        'Each step changes exactly one note by a half step. Say the chord name as you play it.',
        'Go round the circle of fourths: C, F, Bb, Eb, Ab, Db, Gb, B, E, A, D, G.',
        'Spell before you play: Bb7 is Bb D F Ab, not A# anything.'
      ],
      check: 'You get through all twelve roots without stopping to work out a chord.',
      targets: { start: 50, goal: 80, note: 'One chord per two clicks to start.' },
      play: [
        { label: 'On C', seq: 'C4+E4+G4+B4:2 C4+E4+G4+Bb4:2 C4+Eb4+G4+Bb4:2 C4+Eb4+Gb4+Bb4:2', bpm: 60 },
        { label: 'On F', seq: 'F3+A3+C4+E4:2 F3+A3+C4+Eb4:2 F3+Ab3+C4+Eb4:2 F3+Ab3+Cb4+Eb4:2', bpm: 60 }
      ],
      lessonIds: ['5.1']
    },
    {
      id: 'diatonic-sevenths-c', title: 'Seventh chords of C major', level: 'intermediate', order: 20, skill: 'chords', minutes: 5,
      instructions: [
        'Stack thirds on every note of the C major scale using only white keys.',
        'Name each as you go: Cmaj7, Dm7, Em7, Fmaj7, G7, Am7, Bm7b5.',
        'Notice the pattern: maj7 on I and IV, m7 on ii, iii and vi, dominant 7 only on V, m7b5 on vii.',
        'Repeat in F major (Bb is the only change) and in G major (F#).'
      ],
      check: 'You can name the quality of any degree in any major key without playing it.',
      targets: { start: 60, goal: 100, note: '' },
      play: [{ label: 'Up the scale', seq: 'C3+E3+G3+B3 D3+F3+A3+C4 E3+G3+B3+D4 F3+A3+C4+E4 G3+B3+D4+F4 A3+C4+E4+G4 B3+D4+F4+A4 C4+E4+G4+B4:2', bpm: 66 }],
      band: { chart: [['Cmaj7'], ['Dm7'], ['Em7'], ['Fmaj7'], ['G7'], ['Am7'], ['Bm7b5'], ['Cmaj7']], bpm: 100 },
      lessonIds: ['5.2']
    },
    {
      id: 'shell-voicings-ii-v-i', title: 'Shell voicings on ii-V-I', level: 'intermediate', order: 10, skill: 'voicings', minutes: 5,
      instructions: [
        'A shell is the root plus the 3rd or the 7th: two notes that say exactly what the chord is.',
        'Dm7: D and C (root and 7th). G7: G and B (root and 3rd). Cmaj7: C and B (root and 7th).',
        'Notice the top note: C moves down to B and stays there. Small moves are the goal.',
        'Turn on the band and play each shell on beat 1 with your left hand.'
      ],
      check: 'Your hand barely moves between chords.',
      targets: { start: 80, goal: 140, note: '' },
      play: [{ label: 'Dm7 G7 Cmaj7', seq: 'D3+C4:4 G2+B3:4 C3+B3:8', bpm: 100 }],
      band: { chart: [['Dm7'], ['G7'], ['Cmaj7'], ['Cmaj7']], bpm: 110 },
      lessonIds: ['5.3']
    },
    {
      id: 'guide-tone-lines', title: 'Guide-tone lines through ii-V-I', level: 'intermediate', order: 20, skill: 'voicings', minutes: 5,
      instructions: [
        'Guide tones are the 3rd and 7th of each chord.',
        'Dm7: F and C. G7: F and B (F stays, C drops to B). Cmaj7: E and B (F drops to E, B stays).',
        'Play only these two notes per chord with the band. One voice moves by a half step each time, the other holds.',
        'Then sing just the top line while you play: that line is already a melody.'
      ],
      check: 'Each change moves only one note, by a half step.',
      targets: { start: 80, goal: 140, note: '' },
      play: [{ label: '3rds and 7ths', seq: 'F3+C4:4 F3+B3:4 E3+B3:8', bpm: 100 }],
      band: { chart: [['Dm7'], ['G7'], ['Cmaj7'], ['Cmaj7']], bpm: 110 },
      link: { href: '#theory-ii-v-i', text: 'Read: the ii-V-I' },
      lessonIds: ['5.3']
    },
    {
      id: 'blues-guide-tones-f', title: '12-bar blues in F with guide tones', level: 'intermediate', order: 30, skill: 'voicings', minutes: 6,
      instructions: [
        'F7: A and Eb. Bb7: Ab and D. C7: Bb and E.',
        'F7 to Bb7 is two half steps: A down to Ab and Eb down to D. Almost no movement.',
        'Play one voicing per bar with the band and count bars out loud: "one, two, ... twelve".',
        'When the form is solid, play the voicing on beat 1 and the "and" of 2.'
      ],
      check: 'You get round the form three times without losing your place.',
      targets: { start: 90, goal: 150, note: '' },
      play: [{ label: 'First four bars', seq: 'A3+Eb4:4 Ab3+D4:4 A3+Eb4:8', bpm: 110 }],
      band: { chart: [['F7'], ['Bb7'], ['F7'], ['F7'], ['Bb7'], ['Bb7'], ['F7'], ['F7'], ['C7'], ['Bb7'], ['F7'], ['C7']], bpm: 120 },
      lessonIds: ['5.4']
    },
    {
      id: 'swing-eighths', title: 'Swing eighths: long-short', level: 'intermediate', order: 50, skill: 'rhythm', minutes: 5,
      instructions: [
        'Swing eighths are not even. Think of a triplet: the first note takes two thirds of the beat, the second one third.',
        'Say "doo-ba doo-ba" with the metronome, the "ba" short and slightly accented.',
        'Play the example, a line on the F blues, and copy its feel.',
        'Then play with the band. Lock in with the ride cymbal, not the click.'
      ],
      check: 'Your eighths sound like the band, not like a march.',
      targets: { start: 100, goal: 160, note: 'Swing gets straighter at fast tempos; that is normal.' },
      play: [{ label: 'Swung line', seq: 'F4:0.667 G4:0.333 A4:0.667 C5:0.333 D5:0.667 C5:0.333 A4:0.667 F4:0.333 Ab4:0.667 G4:0.333 F4:0.667 D4:0.333 F4:2', bpm: 110 }],
      band: { chart: [['F7'], ['Bb7'], ['F7'], ['F7']], bpm: 120 },
      lessonIds: ['5.5']
    },
    {
      id: 'turnaround-shells', title: 'The I-VI-ii-V turnaround', level: 'intermediate', order: 40, skill: 'voicings', minutes: 5,
      instructions: [
        'A turnaround loops back to the top of a tune: Cmaj7, A7, Dm7, G7.',
        'A7 has a C#: the VI chord is made dominant so it pulls hard to Dm7.',
        'Left hand: root plus 7th or 3rd, choosing whichever is closer to the last shell.',
        'Loop it with the band and listen to how each chord leans into the next.'
      ],
      check: 'You hear the C# of A7 resolve to the D of Dm7.',
      targets: { start: 90, goal: 160, note: '' },
      play: [{ label: 'Shells', seq: 'C3+B3:2 A2+C#4:2 D3+C4:2 G2+B3:2 C3+B3:4', bpm: 100 }],
      band: { chart: [['Cmaj7', 'A7'], ['Dm7', 'G7']], bpm: 120 },
      lessonIds: ['4.4', '5.3']
    },
    {
      id: 'rootless-a-b', title: 'Rootless voicings, A and B forms', level: 'advanced', order: 10, skill: 'voicings', minutes: 8,
      instructions: [
        'A form is 3-5-7-9 from the bottom; B form is 7-9-3-13 (or 7-9-3-5 on minor chords).',
        'For ii-V-I in C: Dm7 A form (F A C E), G7 B form (F A B E), Cmaj7 A form (E G B D).',
        'Only one or two notes move each time. Leave the root to the bass.',
        'Then start with Dm7 in B form (C E F A) and follow the alternation from there.'
      ],
      check: 'Every voicing sits between C3 and C5 and you never jump more than a third.',
      targets: { start: 80, goal: 160, note: '' },
      play: [{ label: 'A, B, A', seq: 'F3+A3+C4+E4:4 F3+A3+B3+E4:4 E3+G3+B3+D4:8', bpm: 100 }],
      band: { chart: [['Dm7'], ['G7'], ['Cmaj7'], ['Cmaj7']], bpm: 120 },
      lessonIds: ['6.1']
    },
    {
      id: 'charleston-comping', title: 'Comping with the Charleston rhythm', level: 'advanced', order: 20, skill: 'voicings', minutes: 6,
      instructions: [
        'The Charleston: a chord on beat 1, another on the "and" of 2, then silence for the rest of the bar.',
        'Use the rootless voicings from the last drill.',
        'Play short. Comping is a conversation with the soloist; the gaps matter as much as the chords.',
        'After four times through, vary it: push the chord ahead to the "and" of 4 of the bar before.'
      ],
      check: 'The second chord lands on the off-beat, and you hear the band through your gaps.',
      targets: { start: 100, goal: 180, note: '' },
      play: [{ label: 'Dm7 G7 Cmaj7', seq: 'F3+A3+C4+E4:1.5 F3+A3+C4+E4:0.5 _:2 F3+A3+B3+E4:1.5 F3+A3+B3+E4:0.5 _:2 E3+G3+B3+D4:1.5 E3+G3+B3+D4:0.5 _:6', bpm: 110 }],
      band: { chart: [['Dm7'], ['G7'], ['Cmaj7'], ['Cmaj7']], bpm: 130 },
      lessonIds: ['6.2']
    },
    {
      id: 'minor-ii-v-i', title: 'Minor ii-V-i: Dm7b5, G7alt, Cm6', level: 'advanced', order: 30, skill: 'voicings', minutes: 6,
      instructions: [
        'Left hand plays the root. Right hand: Dm7b5 = F Ab C, G7alt = F Ab B, Cm6 = Eb G A.',
        'Ab is the flat 5 of Dm7b5 and becomes the flat 9 of G7alt.',
        'Listen to the B in G7alt pull up to C and the Ab fall to G.',
        'Play it with the band, then move it to A minor (Bm7b5, E7alt, Am6).'
      ],
      check: 'You can spell all three chords in A minor before playing them.',
      targets: { start: 80, goal: 140, note: '' },
      play: [{ label: 'In C minor', seq: 'D3+F4+Ab4+C5:4 G2+F4+Ab4+B4:4 C3+Eb4+G4+A4:8', bpm: 90 }],
      band: { chart: [['Dm7b5'], ['G7alt'], ['Cm6'], ['Cm6']], bpm: 110 },
      lessonIds: ['6.4']
    },
    // ---------- Batch 7: improvisation (stage 7) ----------
    {
      id: 'blues-scale-call-response', title: 'Blues scale: call and response', level: 'intermediate', order: 10, skill: 'improvisation', minutes: 6,
      instructions: [
        'The C blues scale is C Eb F Gb G Bb C. Learn it up and down slowly first.',
        'Over the band, play a two-bar phrase (the call), then rest for two bars (the response, which you hear in your head).',
        'Use only three or four notes per phrase. Repeat a phrase you like before changing it.',
        'Land on C or G at the end of each call.'
      ],
      check: 'Every call ends cleanly and every rest is a full two bars.',
      targets: { start: 90, goal: 140, note: '' },
      play: [
        { label: 'Scale', seq: 'C4:0.5 Eb4:0.5 F4:0.5 Gb4:0.5 G4:0.5 Bb4:0.5 C5 Bb4:0.5 G4:0.5 Gb4:0.5 F4:0.5 Eb4:0.5 C4:1.5', bpm: 90 },
        { label: 'A call', seq: 'G4:0.5 Bb4 G4:0.5 F4:0.5 Eb4:0.5 C4:2 _:4', bpm: 110 }
      ],
      band: { chart: [['C7'], ['F7'], ['C7'], ['C7'], ['F7'], ['F7'], ['C7'], ['C7'], ['G7'], ['F7'], ['C7'], ['G7']], bpm: 110 },
      lessonIds: ['7.1']
    },
    {
      id: 'pentatonic-over-changes', title: 'Major pentatonic over ii-V-I', level: 'intermediate', order: 20, skill: 'improvisation', minutes: 5,
      instructions: [
        'Over all of Dm7, G7, Cmaj7, the C major pentatonic (C D E G A) sounds good: it has no F to clash with the 3rd of Cmaj7.',
        'Improvise only with those five notes. Mix steps and skips.',
        'Start phrases on different beats: 1, then the "and" of 1, then beat 2.',
        'Then try F major pentatonic (F G A C D) over Dm7 and G7 only, back to C pentatonic for Cmaj7.'
      ],
      check: 'You can hear the difference between the two choices over G7.',
      targets: { start: 90, goal: 150, note: '' },
      play: [{ label: 'An idea', seq: 'E4:0.5 G4:0.5 A4:0.5 C5:0.5 D5 C5:0.5 A4:0.5 G4:0.5 E4:0.5 D4 C4:0.5 D4:0.5 E4:3', bpm: 110 }],
      band: { chart: [['Dm7'], ['G7'], ['Cmaj7'], ['Cmaj7']], bpm: 120 },
      lessonIds: ['7.1']
    },
    {
      id: 'chord-tone-arpeggio-solo', title: 'Solo with chord tones only', level: 'advanced', order: 10, skill: 'improvisation', minutes: 6,
      instructions: [
        'Over each chord, use only its four chord tones: Dm7 = D F A C, G7 = G B D F, Cmaj7 = C E G B.',
        'Play quarter notes at first. Every note is right, so focus on the shape of the line.',
        'When a chord changes, move to the nearest chord tone of the new chord instead of jumping to its root.',
        'Then switch to eighth notes.'
      ],
      check: 'You change notes on the chord change by a step or less, without restarting from the root.',
      targets: { start: 80, goal: 160, note: '' },
      play: [{ label: 'Smooth chord tones', seq: 'D4 F4 A4 C5 B4 G4 F4 D4 E4 G4 B4 G4 E4:4', bpm: 110 }],
      band: { chart: [['Dm7'], ['G7'], ['Cmaj7'], ['Cmaj7']], bpm: 120 },
      lessonIds: ['7.2']
    },
    {
      id: 'target-the-third', title: 'Land on the 3rd of every chord', level: 'advanced', order: 20, skill: 'improvisation', minutes: 6,
      instructions: [
        'On beat 1 of every bar, play the 3rd of that bar\'s chord: F over Dm7, B over G7, E over Cmaj7.',
        'Fill the rest of the bar with anything, but plan the next landing.',
        'Sing the target note before you reach it.',
        'Then do it on the F blues: A on F7, D on Bb7, E on C7.'
      ],
      check: 'Every downbeat is a 3rd, and the line still flows into it.',
      targets: { start: 80, goal: 150, note: '' },
      play: [{ label: 'Targets on 1', seq: 'F4 E4 D4 C4 B3 C4 D4 Eb4 E4:4', bpm: 110 }],
      band: { chart: [['Dm7'], ['G7'], ['Cmaj7'], ['Cmaj7']], bpm: 120 },
      lessonIds: ['7.2']
    },
    {
      id: 'dorian-mixolydian', title: 'Dorian on ii, Mixolydian on V', level: 'advanced', order: 30, skill: 'improvisation', minutes: 5,
      instructions: [
        'D Dorian (D E F G A B C) is C major starting on D. G Mixolydian (G A B C D E F) is C major starting on G.',
        'The notes are the same, so the chord tones are what tell the ear which chord you are on.',
        'Play the scale from the chord root, then from the 3rd, then from the 7th.',
        'Improvise over a long Dm7 vamp, then a G7 vamp, before joining them.'
      ],
      check: 'Your phrases over G7 lean on B and F, and over Dm7 on F and C.',
      targets: { start: 80, goal: 140, note: '' },
      play: [{ label: 'D Dorian, G Mixolydian', seq: 'D4:0.5 E4:0.5 F4:0.5 G4:0.5 A4:0.5 B4:0.5 C5:0.5 D5:0.5 G4:0.5 A4:0.5 B4:0.5 C5:0.5 D5:0.5 E5:0.5 F5:0.5 G5:0.5', bpm: 90 }],
      band: { chart: [['Dm7'], ['Dm7'], ['G7'], ['G7']], bpm: 110 },
      link: { href: '#theory-modes', text: 'Read: modes' },
      lessonIds: ['7.3']
    },
    {
      id: 'enclosures', title: 'Enclosures: above, below, target', level: 'advanced', order: 40, skill: 'improvisation', minutes: 6,
      instructions: [
        'An enclosure surrounds a target note: one note above (from the scale), one a half step below, then the target.',
        'To hit E over Cmaj7: F, D#, E. To hit B over G7: C, A#, B. Here the sharps are leading tones, so they are spelled as sharps.',
        'Put the target on a strong beat, so the enclosure starts on the "and" of the beat before.',
        'Enclose the 3rd of each chord in the ii-V-I with the band.'
      ],
      check: 'The target lands on the beat and the line sounds bebop rather than chromatic.',
      targets: { start: 80, goal: 160, note: '' },
      play: [{ label: 'Enclose F, B, E', seq: 'G4:0.5 E4:0.5 F4 _:2 C5:0.5 A#4:0.5 B4 _:2 F4:0.5 D#4:0.5 E4:3', bpm: 100 }],
      band: { chart: [['Dm7'], ['G7'], ['Cmaj7'], ['Cmaj7']], bpm: 120 },
      lessonIds: ['7.4']
    },
    {
      id: 'bebop-dominant-scale', title: 'The bebop dominant scale', level: 'advanced', order: 50, skill: 'improvisation', minutes: 5,
      instructions: [
        'G bebop dominant is G Mixolydian plus a passing F# between G and F: G A B C D E F F# G.',
        'With eight notes, running down in eighths from a chord tone on the beat keeps chord tones on every beat.',
        'Play it down from G, then from B, then from D, starting each on beat 1.',
        'Then use a fragment of it in a solo over G7.'
      ],
      check: 'Chord tones (G B D F) fall on the beats when you run down from the root.',
      targets: { start: 80, goal: 160, note: '' },
      play: [{ label: 'Down from G', seq: 'G5:0.5 F#5:0.5 F5:0.5 E5:0.5 D5:0.5 C5:0.5 B4:0.5 A4:0.5 G4:2', bpm: 100 }],
      band: { chart: [['G7'], ['G7'], ['Cmaj7'], ['Cmaj7']], bpm: 120 },
      lessonIds: ['7.4']
    },
    {
      id: 'motif-development', title: 'One motif, eight bars', level: 'advanced', order: 60, skill: 'improvisation', minutes: 6,
      instructions: [
        'Pick a short idea of three or four notes, like the example.',
        'Over the band, play it, then change one thing each time: the rhythm, the starting note, the direction, or one note to fit the new chord.',
        'Leave space between statements. Silence makes the motif easy to hear.',
        'Record it and listen: does it sound like one story?'
      ],
      check: 'Someone could hum your motif after one chorus.',
      targets: { start: 90, goal: 150, note: '' },
      play: [{ label: 'Motif and a variation', seq: 'E4:0.5 G4:0.5 A4 _:2 F4:0.5 A4:0.5 B4 _:2 E4:0.5 G4:0.5 B4 A4:0.5 G4:0.5 E4:2', bpm: 110 }],
      band: { chart: [['Cmaj7'], ['Dm7', 'G7'], ['Cmaj7'], ['Dm7', 'G7']], bpm: 120 },
      lessonIds: ['7.5', '8.1']
    },
    {
      id: 'tritone-sub-line', title: 'Tritone substitution: Db7 for G7', level: 'advanced', order: 70, skill: 'improvisation', minutes: 6,
      instructions: [
        'Db7 shares its 3rd and 7th with G7: F and Cb (which sounds as B). That is why it can replace G7.',
        'The bass then falls by half steps: D, Db, C.',
        'Play Dm7, Db7, Cmaj7 with guide tones in the left hand: F+C, F+Cb, E+B.',
        'Solo over the band using a Db major triad over Db7 and listen to the pull into C.'
      ],
      check: 'You can spell Db7 (Db F Ab Cb) and hear why it resolves to C.',
      targets: { start: 80, goal: 140, note: '' },
      play: [{ label: 'ii, subV, I', seq: 'D3+F3+C4:4 Db3+F3+Cb4:4 C3+E3+B3:8', bpm: 90 }],
      band: { chart: [['Dm7'], ['Db7'], ['Cmaj7'], ['Cmaj7']], bpm: 110 },
      link: { href: '#theory-substitution', text: 'Read: substitution' },
      lessonIds: ['6.5']
    },
    {
      id: 'transcribe-four-bars', title: 'Transcribe four bars by ear', level: 'advanced', order: 20, skill: 'ear', minutes: 10,
      instructions: [
        'Choose a recording of a solo you love. Loop four bars, at half speed if your player allows it.',
        'Sing it before you play it. If you cannot sing it, you cannot hear it clearly yet.',
        'Find the first note on the piano, then each note by step from the last.',
        'Play it along with the recording until the phrasing matches, then work out which chord tones it targets.'
      ],
      check: 'You play the four bars in time with the record, and can say what each long note is against the chord.',
      targets: { start: 50, goal: 100, note: 'Percent of the recording speed.' },
      lessonIds: ['7.6']
    },
    // ---------- Batch 8: advanced voicings, composition and analysis (stages 6-8) ----------
    {
      id: 'ii-v-i-twelve-keys', title: 'ii-V-I in all twelve keys', level: 'advanced', order: 40, skill: 'voicings', minutes: 10,
      instructions: [
        'Use guide tones in the left hand: 3rd and 7th of each chord.',
        'Go down by whole steps: C, Bb, Ab, Gb, E, D. Then the other six: Db, B, A, G, F, Eb.',
        'In Bb: Cm7 = Eb + Bb, F7 = Eb + A, Bbmaj7 = D + A. The same one-note moves as in C.',
        'Say the key out loud before each one, and spell before you play.'
      ],
      check: 'You get through all twelve keys at the slow tempo without stopping.',
      targets: { start: 60, goal: 140, note: 'One chord per bar.' },
      play: [{ label: 'In C, then Bb', seq: 'F3+C4:4 F3+B3:4 E3+B3:8 Eb3+Bb3:4 Eb3+A3:4 D3+A3:8', bpm: 100 }],
      band: { chart: [['Dm7'], ['G7'], ['Cmaj7'], ['Cmaj7'], ['Cm7'], ['F7'], ['Bbmaj7'], ['Bbmaj7']], bpm: 110 },
      lessonIds: ['6.3']
    },
    {
      id: 'extensions-9-13', title: 'Add 9ths and 13ths: Dm9, G13, Cmaj9', level: 'advanced', order: 50, skill: 'voicings', minutes: 6,
      instructions: [
        'A 9th is the 2nd an octave up; a 13th is the 6th an octave up. They add colour without changing the chord\'s job.',
        'Dm9 = D F A C E. G13 here = G with F B E (7th, 3rd, 13th). Cmaj9 = C E G B D.',
        'Play the root low with the left hand and the colour notes close together in the right.',
        'Then drop the roots and let the band\'s bass play them.'
      ],
      check: 'You can name which note is the 9th or 13th in each chord.',
      targets: { start: 70, goal: 130, note: '' },
      play: [{ label: 'Dm9 G13 Cmaj9', seq: 'D3+F3+A3+C4+E4:4 G2+F3+B3+E4:4 C3+E3+G3+B3+D4:8', bpm: 90 }],
      band: { chart: [['Dm9'], ['G13'], ['Cmaj9'], ['Cmaj9']], bpm: 110 },
      link: { href: '#theory-extensions', text: 'Read: extensions' },
      lessonIds: ['6.5']
    },
    {
      id: 'drop-2-inversions', title: 'Drop 2 voicings: Cmaj7 up the keyboard', level: 'advanced', order: 60, skill: 'voicings', minutes: 6,
      instructions: [
        'Take a close-position chord and drop its second-highest note down an octave. That is drop 2.',
        'Cmaj7 root position C E G B becomes G C E B. The next inversion, E G B C, becomes B E G C.',
        'Play all four inversions of Cmaj7 in drop 2, bottom to top and back.',
        'Then do the same with Dm7 and G7.'
      ],
      check: 'You build each drop 2 voicing from its close position without looking it up.',
      targets: { start: 60, goal: 110, note: '' },
      play: [{ label: 'Four inversions', seq: 'G3+C4+E4+B4:2 B3+E4+G4+C5:2 C4+G4+B4+E5:2 E4+B4+C5+G5:2', bpm: 80 }],
      lessonIds: ['6.1']
    },
    {
      id: 'quartal-voicings', title: 'Voicings in fourths', level: 'advanced', order: 70, skill: 'voicings', minutes: 5,
      instructions: [
        'Stack notes a 4th apart from the scale of the chord. Over Dm7 (D Dorian): E A D G.',
        'Move the whole stack up and down the scale. Each new stack is still in D Dorian, so it still fits.',
        'Notice the one stack with a tritone at the bottom (F B E A). It sounds tenser; use it as a passing chord.',
        'Comp with them over a Dm7 vamp, sliding between neighbouring stacks.'
      ],
      check: 'Your stacks use only D Dorian notes and the vamp still sounds like Dm7.',
      targets: { start: 70, goal: 140, note: '' },
      play: [{ label: 'Up and back', seq: 'E3+A3+D4+G4:2 F3+B3+E4+A4:2 G3+C4+F4+B4:2 F3+B3+E4+A4:2 E3+A3+D4+G4:4', bpm: 90 }],
      band: { chart: [['Dm7'], ['Dm7'], ['Dm7'], ['Dm7']], bpm: 110 },
      link: { href: '#theory-modes', text: 'Read: modes' },
      lessonIds: ['6.1', '7.3']
    },
    {
      id: 'upper-structure-triad', title: 'Upper-structure triad on G7', level: 'advanced', order: 80, skill: 'voicings', minutes: 6,
      instructions: [
        'Left hand plays F and B, the 7th and 3rd of G7.',
        'Right hand plays an A major triad: A C# E. Over G7 that is the 9th, #11 and 13th.',
        'C# is spelled as a sharp because it is a raised 11th, not a flat 5th.',
        'Resolve to Cmaj7: left hand E and B, right hand G C D. Listen to C# fall to C.'
      ],
      check: 'You can find the A triad over G7 instantly, and then the same shape over C7 (D F# A).',
      targets: { start: 70, goal: 120, note: '' },
      play: [{ label: 'G13#11 to Cmaj9', seq: 'F3+B3+A4+C#5+E5:4 E3+B3+G4+C5+D5:4', bpm: 80 }],
      band: { chart: [['G7'], ['G7'], ['Cmaj7'], ['Cmaj7']], bpm: 110 },
      lessonIds: ['6.4', '6.5']
    },
    {
      id: 'write-melody-over-changes', title: 'Write an eight-bar melody over changes', level: 'advanced', order: 80, skill: 'improvisation', minutes: 10,
      instructions: [
        'Use the band\'s chart. On beat 1 of each bar, choose a chord tone; fill the rest with steps.',
        'Make bars 1-2 a short idea and bars 3-4 an answer to it. Bars 5-8 repeat the idea, then end on the home note.',
        'Write the notes down, in letter names or on paper. A tune you can repeat is a tune you can improve.',
        'Play it over the band three times, changing one note each time until you like it.'
      ],
      check: 'Every downbeat is a chord tone, and bar 8 lands on C or E.',
      targets: { start: 80, goal: 120, note: '' },
      play: [{ label: 'An example opening', seq: 'A4:2 G4 F4 B4:2 D5 F4 E4:4', bpm: 100 }],
      band: { chart: [['Dm7'], ['G7'], ['Cmaj7'], ['Cmaj7'], ['Dm7'], ['G7'], ['Cmaj7'], ['Cmaj7']], bpm: 110 },
      lessonIds: ['8.1']
    },
    {
      id: 'harmonize-a-melody', title: 'Harmonize a melody note by note', level: 'advanced', order: 10, skill: 'theory', minutes: 8,
      instructions: [
        'For each melody note, list the chords of C major that contain it. E is in C, Em and Am.',
        'Pick one chord per note so the bass line moves well.',
        'Keep the melody on top; the chord sits underneath it.',
        'Play the example, then harmonize the same melody a second way with different choices.'
      ],
      check: 'Every melody note belongs to its chord, and your two versions sound clearly different.',
      targets: { start: 60, goal: 90, note: '' },
      play: [{ label: 'E F G E D C, harmonized', seq: 'C3+G3+E4 F2+C3+F4 C3+E3+G4 A2+C3+E4 G2+B2+D4 C3+G3+C4:3', bpm: 70 }],
      lessonIds: ['8.2']
    },
    {
      id: 'reharm-one-note', title: 'Reharmonize one melody note', level: 'advanced', order: 20, skill: 'theory', minutes: 6,
      instructions: [
        'Hold E in the right hand. Under it, play C, then Am7, then Fmaj7, then A7.',
        'E is the 3rd of C, the 5th of Am7, the 7th of Fmaj7 and the 5th of A7. The same note has a new job each time.',
        'Choose the chord that pulls best into the next bar.',
        'Take a melody you wrote and change one chord per phrase this way.'
      ],
      check: 'You can say which chord tone the melody note becomes under each chord.',
      targets: { start: 60, goal: 100, note: '' },
      play: [{ label: 'E over four chords', seq: 'C3+G3+E4:4 A2+G3+E4:4 F2+A3+E4:4 A2+C#4+E4:4', bpm: 70 }],
      band: { chart: [['Cmaj7'], ['Am7'], ['Fmaj7'], ['A7']], bpm: 100 },
      link: { href: '#theory-substitution', text: 'Read: substitution' },
      lessonIds: ['8.3']
    },
    {
      id: 'roman-numeral-analysis', title: 'Analyze a progression in Roman numerals', level: 'intermediate', order: 10, skill: 'analysis', minutes: 5,
      instructions: [
        'The band plays Fmaj7, Em7, A7, Dm7, G7, Cmaj7 in C major.',
        'Write a Roman numeral under each: IV, iii, then A7 (not in the key: a dominant pulling to Dm7, so V of ii), then ii, V, I.',
        'Find every ii-V: bracket them.',
        'Play the bass notes along with the band while saying the numerals.'
      ],
      check: 'You spot the one chord from outside the key and say where it is going.',
      targets: { start: 80, goal: 120, note: '' },
      band: { chart: [['Fmaj7'], ['Em7'], ['A7'], ['Dm7'], ['G7'], ['Cmaj7']], bpm: 100 },
      link: { href: '#theory-diatonic', text: 'Read: diatonic chords' },
      lessonIds: ['5.2'],
      quiz: ['roman']
    },
    {
      id: 'hear-the-form', title: 'Hear the form: AABA in 32 bars', level: 'advanced', order: 10, skill: 'analysis', minutes: 6,
      instructions: [
        'Many standards are AABA: three eight-bar A sections and one contrasting eight-bar bridge.',
        'Loop this eight-bar A section with the band and count bars out loud.',
        'Now count four times eight bars and say "A, A, B, A" at the start of each section.',
        'Pick a standard you know and write down its form and bar count.'
      ],
      check: 'You can say which bar of the form you are in at any moment.',
      targets: { start: 100, goal: 160, note: '' },
      band: { chart: [['Cmaj7'], ['Am7'], ['Dm7'], ['G7'], ['Em7'], ['A7'], ['Dm7'], ['G7']], bpm: 120 },
      link: { href: '#theory-forms', text: 'Read: forms' },
      lessonIds: ['8.4'],
      quiz: ['form']
    },
    // ---------- Batch 9: reading trainers (step 4e) ----------
    {
      id: 'note-reader-daily', title: 'Note reader: two minutes a day', level: 'beginner', order: 50, skill: 'reading', minutes: 3,
      instructions: [
        'Open the note reader at level 1 (treble clef, around middle C).',
        'Answer on the on-screen keyboard, your computer keys, or your own piano with the mic. Say the name out loud as you play it.',
        'Accuracy first: a slow right answer beats a fast guess. Notes you miss come back more often until you know them.',
        'When a set is nearly all right, move up a level: bass clef, then both clefs, then ledger lines and accidentals.'
      ],
      check: 'Eighteen of twenty right at your level, each within about two seconds.',
      link: { href: '#read-notes', text: 'Open the note reader' },
      lessonIds: ['1.4', '4.2']
    },
    {
      id: 'chord-reader-triads', title: 'Read chords from the staff', level: 'intermediate', order: 30, skill: 'reading', minutes: 4,
      instructions: [
        'Open the chord reader. A stacked chord appears on the staff; name it from the choices.',
        'Read from the bottom: in root position the lowest note is the root. Then check the 3rd for major or minor.',
        'Snowman shapes (all lines or all spaces) are root-position triads. A shape with a step in it is an inversion: the upper note of the step is the root.',
        'Play each chord on the piano after you answer. Move up to sevenths when triads feel easy.'
      ],
      check: 'You name root-position triads at a glance and work out inversions in a few seconds.',
      link: { href: '#read-chords', text: 'Open the chord reader' },
      lessonIds: ['3.2']
    },
    {
      id: 'interval-reader-sizes', title: 'Name intervals on the staff', level: 'intermediate', order: 40, skill: 'reading', minutes: 4,
      instructions: [
        'Open the interval reader. Two notes appear; name the interval.',
        'Count the size from lines and spaces first, counting both notes: 3rd, 5th, 6th and so on.',
        'Then decide the quality from the accidentals: major or minor, perfect, augmented or diminished.',
        'Play each interval after answering so the sound and the shape stick together.'
      ],
      check: 'You get the size from the shape alone, and the quality right most of the time.',
      link: { href: '#read-intervals', text: 'Open the interval reader' },
      lessonIds: ['2.1']
    },
    {
      id: 'rhythm-reader-tap', title: 'Tap the rhythm back', level: 'beginner', order: 50, skill: 'rhythm', minutes: 4,
      instructions: [
        'Open the rhythm reader. A one-bar rhythm appears; listen to the count-in.',
        'Tap along in time with the written notes, and count the rests in your head.',
        'Read the result for each tap: early, late or on time. Aim for steady, not perfect.',
        'Move up a level when most bars pass: eighths, then dots and ties, then syncopation.'
      ],
      check: 'Most bars pass at your level, and you never lose the beat during rests.',
      link: { href: '#read-rhythm', text: 'Open the rhythm reader' },
      lessonIds: ['1.3', '3.4']
    },
    // ---------- Batch 10: analysis drills, engine-checked (step 9) ----------
    {
      id: 'spot-ii-v-i', title: 'Spot every ii–V–I in a real chart', level: 'intermediate', order: 20, skill: 'analysis', minutes: 5,
      instructions: [
        'Each question shows eight bars from one of the standards in the app.',
        'Look for a minor 7th (or m7♭5) followed by a dominant 7th a 4th higher, then the chord a 4th higher again. That is a ii–V–I.',
        'Say the key each one lands in. A ii–V that does not resolve does not count.',
        'Read the explanation after every answer, even when you are right: it names each one by its bars.'
      ],
      check: 'You count the ii–V–Is in an eight-bar chart in under twenty seconds and name their keys.',
      band: { chart: [['Cm7'], ['F7'], ['Bbmaj7'], ['Ebmaj7'], ['Am7b5'], ['D7'], ['Gm6'], ['Gm6']], bpm: 120 },
      link: { href: '#theory-ii-v-i', text: 'Read: ii–V–I and guide tones' },
      lessonIds: ['5.3', '6.4'],
      quiz: ['iiv']
    },
    {
      id: 'roman-numerals-any-key', title: 'Roman numerals in any key', level: 'intermediate', order: 30, skill: 'analysis', minutes: 5,
      instructions: [
        'You get a key and a chord. Give its Roman numeral.',
        'Count up from the key note to the root by letter, then check the quality: capital for major and dominant, small for minor.',
        'Chords from outside the key get a flat or sharp in front (♭VII7, ♭VImaj7). Do not respell them to fit.',
        'Then play the chord and the I chord of the key one after the other to hear the distance.'
      ],
      check: 'Nine in ten right, in keys with up to four flats or sharps.',
      link: { href: '#theory-diatonic', text: 'Read: diatonic harmony and Roman numerals' },
      lessonIds: ['5.2'],
      quiz: ['roman']
    },
    {
      id: 'spell-seventh-chords', title: 'Spell seventh chords with the right letters', level: 'intermediate', order: 40, skill: 'analysis', minutes: 4,
      instructions: [
        'Type the notes of the chord, root first, separated by spaces: for Ebm7 type Eb Gb Bb Db.',
        'Use every other letter: a seventh chord is always root, 3rd, 5th, 7th by letter. Right sounds with wrong letters (F# for Gb) do not count.',
        'Typing b or ♭ and # or ♯ both work. The order of the notes does not matter.',
        'Play the chord after each answer and say the notes as you press them.'
      ],
      check: 'You spell any maj7, 7, m7 or m7♭5 in under ten seconds with no wrong letters.',
      link: { href: '#theory-seventh-chords', text: 'Read: seventh chords' },
      lessonIds: ['5.1'],
      quiz: ['spell']
    },
    {
      id: 'name-chords-on-staff', title: 'Name chords on the staff and by ear', level: 'intermediate', order: 50, skill: 'analysis', minutes: 5,
      instructions: [
        'Some questions show a chord on the staff; others only play it. Name it from the choices.',
        'On the staff: find the root at the bottom, then read up the stack for the 3rd and 7th.',
        'By ear: listen for the 3rd first (major or minor), then the 7th (bright major 7th, bluesy flat 7th).',
        'Use the arpeggio button when a chord is hard to hear as a block.'
      ],
      check: 'You name the four main seventh chords by eye at a glance and by ear most of the time.',
      link: { href: '#theory-seventh-chords', text: 'Read: seventh chords' },
      lessonIds: ['5.1', '3.2'],
      quiz: ['staff', 'ear']
    },
    {
      id: 'transpose-progression', title: 'Transpose a progression to a new key', level: 'advanced', order: 20, skill: 'analysis', minutes: 6,
      instructions: [
        'You get a short progression and a new key. Type the chords in the new key, separated by spaces.',
        'Do it by Roman numeral, not by counting semitones: work out ii, V, I in the old key, then rebuild them in the new one.',
        'Spell roots for the key: in Db say Ebm7, not D#m7. The checker wants the right letters.',
        'Play the new version with the band to hear that it is the same tune, just higher or lower.'
      ],
      check: 'You transpose a four-chord progression into any key in under thirty seconds, spelled right.',
      band: { chart: [['Dm7'], ['G7'], ['Cmaj7'], ['A7']], bpm: 110 },
      link: { href: '#theory-ii-v-i', text: 'Read: ii–V–I and guide tones' },
      lessonIds: ['6.3'],
      quiz: ['transpose']
    },
    {
      id: 'name-the-mode', title: 'Name the mode from its notes', level: 'advanced', order: 30, skill: 'analysis', minutes: 5,
      instructions: [
        'You see a scale written out from its starting note. Name the mode.',
        'Start with the 3rd: major 3rd means Ionian, Lydian or Mixolydian; minor 3rd means Dorian, Phrygian, Aeolian or Locrian.',
        'Then look for the one note that sets it apart: ♯4 is Lydian, ♭7 with a major 3rd is Mixolydian, natural 6 with a minor 3rd is Dorian, ♭2 is Phrygian, ♭5 is Locrian.',
        'Play the scale over its root held in the left hand to hear the colour.'
      ],
      check: 'You name all seven modes from their notes by finding the one note that sets each apart.',
      link: { href: '#theory-modes', text: 'Read: modes and chord-scale theory' },
      lessonIds: ['7.3'],
      quiz: ['mode']
    },
    {
      id: 'chord-scale-choice', title: 'Pick a scale for each chord', level: 'advanced', order: 40, skill: 'analysis', minutes: 5,
      instructions: [
        'You get a chord, sometimes with the chord that follows. Pick the scale that fits it best.',
        'm7 as ii: Dorian. maj7: Ionian, or Lydian when it is not I. 7 going to major: Mixolydian. 7 going to minor: altered or half-whole.',
        'm7♭5: Locrian (or Locrian ♮2). The explanation shows which scale notes are chord tones and which are colour.',
        'Improvise a few bars on each answer with the band before the next question.'
      ],
      check: 'You choose a fitting scale for any chord and say which notes to land on.',
      band: { chart: [['Dm7'], ['G7'], ['Cmaj7'], ['Cmaj7']], bpm: 120 },
      link: { href: '#theory-modes', text: 'Read: modes and chord-scale theory' },
      lessonIds: ['7.3', '6.4'],
      quiz: ['chordscale']
    },
    {
      id: 'analysis-mixed', title: 'Mixed analysis workout', level: 'advanced', order: 50, skill: 'analysis', minutes: 10,
      instructions: [
        'A random mix of every analysis question: Roman numerals, ii–V–Is, spelling, transposing, modes, chord scales, forms, and chords by ear and on the staff.',
        'Aim for a steady pace rather than speed. Read every explanation.',
        'Note which kinds you miss and go back to that drill for a day.',
        'Then open one standard, play its chart with the band, and analyse it bar by bar out loud.'
      ],
      check: 'Eight of ten right across a mixed set of twenty.',
      link: { href: '#theory-tune-analysis', text: 'Read: analysing a tune' },
      lessonIds: ['8.4', '7.6'],
      quiz: ['roman', 'iiv', 'transpose', 'spell', 'staff', 'ear', 'mode', 'chordscale', 'form']
    },
    // ---------- Guitar reading trainers (phase 3 step 2) ----------
    {
      id: 'gtr-note-reader', title: 'Staff to fretboard: two minutes a day', level: 'beginner', order: 60, skill: 'reading', minutes: 3, instrument: 'guitar',
      instructions: [
        'Open the note reader. A note appears on the treble staff; guitar music sounds an octave lower than written.',
        'Tap the fret on the neck, name it with the letter keys, or play it and let the mic hear it.',
        'Start in open position on the top three strings. Notes you miss come back more often.',
        'Move up a level when a set is nearly all right: all six strings, then up to fret 5 with sharps and flats, then up to fret 12.'
      ],
      check: 'Eighteen of twenty right at your level, each within about three seconds.',
      link: { href: '#read-notes', text: 'Open the note reader' }
    },
    {
      id: 'gtr-fretboard-notes', title: 'Learn the neck one string at a time', level: 'beginner', order: 70, skill: 'reading', minutes: 4, instrument: 'guitar',
      instructions: [
        'Open the fretboard trainer. It names a note and a string; tap the fret.',
        'Use landmarks: the open string, the 5th fret (same note as the next open string up, except G to B at the 4th), and the 12th fret.',
        'Say each note out loud as you play it on your own guitar.',
        'Level up from frets 0 to 3, to fret 5, to the whole neck up to fret 12, then sharps and flats.'
      ],
      check: 'You find any natural note in the first five frets in under two seconds.',
      link: { href: '#read-fret', text: 'Open the fretboard trainer' }
    },
    {
      id: 'gtr-read-tab', title: 'Read tab and name the notes', level: 'beginner', order: 80, skill: 'reading', minutes: 3, instrument: 'guitar',
      instructions: [
        'Open the tab reader. A fret number on a string appears; name the note.',
        'Top line is the high E string. Count up from the open string name.',
        'Play it on your guitar before answering, so the sound and the spot go together.',
        'Later levels go higher up the neck, then show three-note phrases: name every note in order.'
      ],
      check: 'You name single tab notes up to fret 7 at a glance.',
      link: { href: '#read-tab', text: 'Open the tab reader' }
    }
    // END DRILLS
  ];

  D.forEach(function (d) { d.instrument = d.instrument || 'piano'; });
  PP.DRILLS = D;
  PP.drillById = function (id) { for (let i = 0; i < D.length; i++) if (D[i].id === id) return D[i]; return null; };
  PP.DRILL_SKILLS = ['scales', 'arpeggios', 'chords', 'intervals', 'rhythm', 'reading', 'ear', 'voicings', 'improvisation', 'technique', 'theory', 'analysis', 'fretboard', 'caged'];
  PP.DRILL_LEVELS = ['beginner', 'intermediate', 'advanced'];
})(window.PP);
