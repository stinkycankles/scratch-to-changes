/* data-lessons.js: the curriculum. Each ex.play string uses the sequence syntax: C4 D4:2 E4+G4+B4 _:1 */
window.PP = window.PP || {};
PP.STAGES = [
  {
    id: 1, title: 'First Contact', weeks: 'Weeks 1–2', level: 'Beginner',
    blurb: 'Find your way around the keyboard, set up your hands and learn what the notes on the page mean.',
    lessons: [
      {
        id: '1.1', title: 'The keyboard map', mins: 20,
        goals: ['Sit so your arms and wrists stay relaxed', 'Find any C by looking at the black keys', 'Name every white key'],
        warm: 'Sit on the front half of the bench with forearms level to the keys and shoulders loose. Drop each finger onto a key five times, letting the weight of your arm do the work.',
        why: 'Every piece starts with finding the right key. Once you see the pattern of black keys, the whole keyboard becomes a map you can read at a glance.',
        chunks: [
          { t: 'Seven letters, repeating', d: 'White keys use the letters A to G, then start again. Black keys sit in groups of two and three. C is the white key just left of each group of two; F is just left of each group of three.', eg: 'Find a group of two black keys. The white key on its left is C. Count up C D E F G A B and you reach the next C.' },
          { t: 'Higher and lower', d: 'Moving right goes higher in pitch and moving left goes lower. The C nearest the middle of the keyboard is middle C, written C4. Each C above it takes the next number up.', eg: 'Middle C is C4. The next C to the right is C5, one octave higher.' },
          { t: 'Black keys have two names', d: 'Sharp (♯) means the black key to the right of a white key; flat (♭) means the black key to the left. So every black key has two names. Two names for one key are called an enharmonic pair.', eg: 'The black key between C and D is C♯ (up from C) and also D♭ (down from D).' },
          { t: 'E–F and B–C', d: 'Two pairs of white keys have no black key between them: E–F and B–C. Each of those moves is the smallest step on the keyboard, a half step.', eg: 'E♯ is the same key as F, and C♭ is the same key as B. They are rare, but they exist.' }
        ],
        more: {
          deeper: 'An octave runs from one letter to the same letter again. It holds twelve keys, seven white and five black. Every scale and chord in this course is built from those twelve.',
          mistakes: ['Counting up from the left end of the keyboard. Fix: find the nearest group of two or three black keys and read from there.', 'Calling every black key a sharp. Fix: going up, use sharps; going down, use flats. Later, the key signature decides.']
        },
        ex: [
          { t: 'Find every C', d: 'Press each C from the lowest to the highest on your instrument and say its name. Count how many octaves you have.', play: 'C3 C4 C5', bpm: 70 },
          { t: 'Walk the white keys', d: 'With one finger, play C D E F G A B C. Say each name as you press it.', play: 'C4 D4 E4 F4 G4 A4 B4 C5', bpm: 100 },
          { t: 'Every key in order', d: 'Play every key, black and white, from C up to the next C. This is the chromatic scale.', play: 'C4 C#4 D4 D#4 E4 F4 F#4 G4 G#4 A4 A#4 B4 C5', bpm: 160 },
          { t: 'Back down', d: 'Now come back down from C to C. Going up we call the black keys sharps; coming down we call them flats, so the key that was A# is now Bb. Same key, other name.', play: 'C5 B4 Bb4 A4 Ab4 G4 Gb4 F4 E4 Eb4 D4 Db4 C4', bpm: 160 }
        ],
        check: ['I can find every C and every F without counting from the left', 'I can name all the white keys quickly', 'I know that each black key has two names'],
        links: { theory: 'notes', ear: 'direction' }
      },
      {
        id: '1.2', title: 'Fingers and five-finger position', mins: 25,
        goals: ['Number your fingers 1 to 5 from the thumb', 'Play C to G in each hand with even tone', 'Keep curved fingers and a loose wrist'],
        warm: 'Shake out both hands. Rest your right hand on C D E F G with a curved shape, as if holding a small ball.',
        why: 'Numbered fingers let the page tell you which finger to use, and a five-finger position gives you five notes without moving your hand.',
        chunks: [
          { t: 'Finger numbers', d: 'Both hands number their fingers 1 to 5 from the thumb. The same number means the same finger in either hand, even though the hands face opposite ways.', eg: 'Thumb 1, pointer 2, middle 3, ring 4, little finger 5.' },
          { t: 'C position', d: 'Put one finger on each of five neighbouring white keys. In the right hand the thumb takes C. In the left hand, an octave lower, the little finger takes C, so the thumb lands on G.', eg: 'Right hand: 1 = C, 2 = D, 3 = E, 4 = F, 5 = G. Left hand: 5 = C, 4 = D, 3 = E, 2 = F, 1 = G.' },
          { t: 'Hand shape', d: 'Curve your fingers as if holding a small ball. Play on the fingertip with firm knuckles, and keep the wrist level and loose so the arm can help.', eg: 'If a fingertip joint folds in when you press, play that note again more lightly until it holds its shape.' },
          { t: 'Even and connected', d: 'Hold each note for its full length and release it as the next one sounds: no overlap and no gap. Make every note the same volume before you add speed.', eg: 'Play C D E F G at 60 bpm. If finger 4 sounds weaker, repeat E to F until they match.' }
        ],
        more: {
          works: 'In a fixed position each finger already sits over its note, so your eyes can stay on the page and reading turns straight into playing.',
          mistakes: ['Playing on the flat pad of the finger. Fix: tap your fingertips on a table, then copy that shape on the keys.', 'A stiff thumb sticking out. Fix: let the thumb rest on its side on the key, relaxed.']
        },
        ex: [
          { t: 'Right hand up and down', d: 'Fingers 1 2 3 4 5 4 3 2 1. Slowly, evenly.', play: 'C4 D4 E4 F4 G4 F4 E4 D4 C4:2', bpm: 80 },
          { t: 'Left hand up and down', d: 'Fingers 5 4 3 2 1 2 3 4 5, starting on C below middle C.', play: 'C3 D3 E3 F3 G3 F3 E3 D3 C3:2', bpm: 80 },
          { t: 'Skips: 1 3 5', d: 'Skip a finger each time. This is the shape of a chord.', play: 'C4 E4 G4 E4 C4:2', bpm: 80 }
        ],
        check: ['Both hands play C to G evenly at 60 beats per minute', 'My wrist stays level and relaxed', 'I can play 1-3-5 without looking down'],
        links: { theory: 'notes', ear: 'direction' }
      },
      {
        id: '1.3', title: 'Pulse and note values', mins: 20,
        goals: ['Keep a steady beat with the metronome', 'Count whole, half and quarter notes in 4/4', 'Recognise a rest'],
        warm: 'Switch on the metronome at 60 and tap the beat on your knee. Count 1 2 3 4 out loud for a minute.',
        why: 'Rhythm turns notes into music. A steady beat holds everything together, and counting it is a skill you can practise like any other.',
        chunks: [
          { t: 'Beat and bar', d: 'Music moves over a steady pulse called the beat. Bar lines group the beats into bars, and the time signature says how many beats each bar holds. In 4/4 there are four quarter-note beats per bar.', eg: 'Count 1 2 3 4, 1 2 3 4 with the metronome. Each "1" starts a new bar.' },
          { t: 'Note lengths', d: 'A quarter note lasts one beat, a half note two and a whole note four. A filled head with a stem is a quarter, a hollow head with a stem is a half, and a hollow head with no stem is a whole.', eg: 'One bar of 4/4 can be four quarters, two halves or one whole note.' },
          { t: 'Rests', d: 'A rest is a measured silence, with the same lengths as notes. Keep counting through it: the beat goes on even when you stop playing.', eg: 'C D E, rest: play on beats 1, 2 and 3, lift your hand, and count 4 silently.' },
          { t: 'Use the metronome', d: 'Practise with the metronome from now on. If you drift away from it, the tempo is too fast, so slow it down. Add speed only once you are steady.', eg: 'Start at 60 bpm. After three clean runs in a row, move up 4 bpm.' }
        ],
        more: {
          deeper: 'Other time signatures work the same way. 3/4 has three quarter-note beats per bar (a waltz) and 2/4 has two (a march). The top number counts the beats; the bottom number says which note gets one beat.',
          mistakes: ['Cutting half notes short. Fix: count aloud and keep the key down until the next note is due.', 'Skipping rests. Fix: say "rest" out loud on the silent beat until counting it feels natural.']
        },
        ex: [
          { t: 'Quarter notes', d: 'One note on every click. Count 1 2 3 4.', play: 'C4 C4 C4 C4 D4 D4 D4 D4', bpm: 70 },
          { t: 'Mixed values', d: 'Count aloud. The half note lasts for two counts and the whole note for four.', play: 'E4 E4 G4:2 E4:2 C4:2 C4:4', bpm: 70 },
          { t: 'A rest in the bar', d: 'Count the silent beat. The rest is part of the music.', play: 'C4 D4 E4 _ E4 D4 C4 _', bpm: 70 }
        ],
        check: ['I can play along with the metronome at 60 without drifting', 'I can tell a quarter, half and whole note apart on the page', 'I count the rests silently'],
        links: { theory: 'rhythm' },
        widgets: ['rhythmLab']
      },
      {
        id: '1.4', title: 'Reading the staff', mins: 30,
        goals: ['Read the five notes of C position in treble and bass clef', 'Know middle C sits between the two staves', 'Name notes on the lines and spaces'],
        warm: 'Play C to G slowly in each hand and say each note name aloud.',
        why: 'Reading music lets you learn pieces on your own. You only need a few landmark notes; every other note is a step or a skip away from one.',
        chunks: [
          { t: 'Two staves', d: 'Notes sit on a staff of five lines. The treble clef curls around the line for the G above middle C. The bass clef puts its two dots either side of the line for the F below middle C. Middle C sits on a short ledger line between them.', eg: 'The treble staff usually shows the right hand and the bass staff the left.' },
          { t: 'Lines and spaces', d: 'Treble lines from the bottom are E G B D F and treble spaces are F A C E. Bass lines are G B D F A and bass spaces are A C E G.', eg: 'A rhyme helps at first: Every Good Boy Does Fine for the treble lines, All Cows Eat Grass for the bass spaces.' },
          { t: 'Read from landmarks', d: 'Do not count lines from the bottom. Learn a few anchors (middle C, treble G, bass F) and read every other note as a distance from the nearest one.', eg: 'The space just above treble G is A, and the line above that is B.' },
          { t: 'Steps and skips', d: 'From a line to the next space, or a space to the next line, is a step: the next letter. From a line to the next line, or a space to the next space, is a skip of one letter.', eg: 'Treble E (bottom line) to G (next line) is a skip: E, F skipped, G.' }
        ],
        more: {
          deeper: 'Ledger lines extend the staff above or below. Middle C takes one ledger line below the treble staff or one above the bass staff; it is the same key either way.',
          mistakes: ['Saying the rhyme for every note. Fix: use rhymes only until the landmarks feel automatic, then read by step and skip.']
        },
        ex: [
          { t: 'Flashcards: five notes', d: 'Use the note reader below on the first range until you answer without thinking.', play: 'C4 D4 E4 F4 G4', bpm: 100 },
          { t: 'Flashcards: full octave', d: 'Move to the one-octave range, then try both clefs mixed.', play: 'C4 E4 G4 C5', bpm: 100 }
        ],
        check: ['I can name any note in C position instantly', 'I know where middle C is on both staves', 'I can read stepwise and skipping patterns'],
        links: { theory: 'reading' },
        widgets: ['noteReader']
      }
    ]
  },
  {
    id: 2, title: 'Hands Together', weeks: 'Weeks 3–5', level: 'Beginner',
    blurb: 'Build your first scale, learn the shape of a chord and play a tune with an accompaniment.',
    lessons: [
      {
        id: '2.1', title: 'Whole steps, half steps and five-finger patterns', mins: 25,
        goals: ['Tell a half step from a whole step', 'Build a major five-finger pattern from any note', 'Play patterns in C, G and F'],
        warm: 'Play C-position up and down with each hand. Then play every key from C to the next C with one finger.',
        why: 'Every scale and chord is built from two distances, the half step and the whole step. Learn them once and one hand shape works from any starting note.',
        chunks: [
          { t: 'Half step', d: 'A half step is the distance to the very next key, black or white. It is the smallest step on the keyboard.', eg: 'E to F and B to C are half steps, because no black key sits between them. C to C♯ is a half step too.' },
          { t: 'Whole step', d: 'A whole step is two half steps: it skips exactly one key on the way.', eg: 'C to D is a whole step (it skips C♯). E to F♯ is a whole step (it skips F).' },
          { t: 'The major five-finger pattern', d: 'Five notes in the pattern whole, whole, half, whole (W W H W). C position already fits it. Start the same pattern on another note and it sounds the same, just higher or lower.', eg: 'G position: G A B C D. F position: F G A B♭ C, with finger 4 on the black key.' }
        ],
        more: {
          works: 'Our ears hear the pattern of distances, not the letter names. Keep W W H W and the tune stays recognisable from any key.',
          mistakes: ['Playing B instead of B♭ in F position. Fix: say the pattern W W H W as you place each finger; A to B♭ is the half step.']
        },
        ex: [
          { t: 'G position', d: 'Right hand: 1 on G. Left hand: 5 on G, an octave lower.', play: 'G4 A4 B4 C5 D5 C5 B4 A4 G4:2', bpm: 90 },
          { t: 'F position', d: 'Finger 4 reaches the black key B♭.', play: 'F4 G4 A4 Bb4 C5 Bb4 A4 G4 F4:2', bpm: 90 },
          { t: 'Compare the shapes', d: 'Play C, G and F positions one after the other and notice that the pattern sounds the same.', play: 'C4 D4 E4 F4 G4 G4 A4 B4 C5 D5 F4 G4 A4 Bb4 C5', bpm: 120 }
        ],
        check: ['I can find half steps on the keyboard', 'I can play major five-finger patterns on C, G and F', 'I understand W W H W'],
        links: { theory: 'intervals', ear: 'intervals' }
      },
      {
        id: '2.2', title: 'The C major scale', mins: 30,
        goals: ['Play one octave of C major with the correct fingering', 'Cross the thumb under smoothly', 'Play hands separately, then together'],
        warm: 'Play C and G five-finger patterns with each hand.',
        why: 'The major scale is the home base of most music you will play. Its notes give you melodies, chords and keys, and its fingering trains the thumb to pass smoothly.',
        chunks: [
          { t: 'The pattern', d: 'A major scale climbs W W H W W W H. Starting on C, that lands on every white key and no black ones.', eg: 'C D E F G A B C: the half steps fall between E–F and B–C.' },
          { t: 'Fingering', d: 'Right hand: 1 2 3 1 2 3 4 5. Left hand going up: 5 4 3 2 1 3 2 1. Each hand has one thumb crossing.', eg: 'In the right hand the thumb passes under to F after finger 3 plays E.' },
          { t: 'The thumb crossing', d: 'The thumb moves under the hand; the hand does not hop over the thumb. Keep the wrist level and the elbow slightly forward as you cross.', eg: 'Practise just E F G with fingers 3 1 2 until the crossing makes no bump in the sound.' },
          { t: 'Hands separately, then together', d: 'Learn each hand alone first. Then play both hands an octave apart, slowly, with the metronome.', eg: 'Hands together at 60 bpm, one note per beat, before trying the 80 bpm exercise below.' }
        ],
        more: {
          deeper: 'The scale degrees are numbered 1 to 7. Degree 7 (B in C major) sits a half step below the top note and pulls up to it, which is why a scale sounds finished when it reaches the octave.',
          mistakes: ['Twisting the wrist sideways on the crossing. Fix: let the thumb travel early, while finger 3 still holds its note.', 'Running out of fingers. Fix: check the fingering before you start; the thumb always takes C and F in the right hand.']
        },
        ex: [
          { t: 'One octave up and down', d: 'Right hand only. Fingers 1 2 3 1 2 3 4 5, then back.', play: 'C4 D4 E4 F4 G4 A4 B4 C5 B4 A4 G4 F4 E4 D4 C4:2', bpm: 100 },
          { t: 'Left hand', d: 'Fingers 5 4 3 2 1 3 2 1. Same notes, an octave lower.', play: 'C3 D3 E3 F3 G3 A3 B3 C4 B3 A3 G3 F3 E3 D3 C3:2', bpm: 100 },
          { t: 'Hands together', d: 'Both hands an octave apart. Start at 60 bpm.', play: 'C3+C4 D3+D4 E3+E4 F3+F4 G3+G4 A3+A4 B3+B4 C4+C5:2', bpm: 80 }
        ],
        check: ['I can play C major up and down with each hand at 80 bpm', 'My thumb crosses without a bump', 'Hands together works at a slow tempo'],
        links: { theory: 'major-scale', ear: 'scales' }
      },
      {
        id: '2.3', title: 'Left-hand chords and broken patterns', mins: 30,
        goals: ['Build C, F and G chords', 'Play a block-chord I–IV–V–I', 'Play a broken-chord and Alberti pattern'],
        warm: 'C major scale with each hand, then 1-3-5 in C position.',
        why: 'Chords give a melody its backing. Three chords in compact shapes are enough to accompany many simple songs.',
        chunks: [
          { t: 'Triads', d: 'A triad stacks two thirds: a root, the third above it and the fifth above that.', eg: 'C major is C E G, F major is F A C and G major is G B D.' },
          { t: 'I, IV and V', d: 'In a key, chords are numbered by the scale degree they start on. In C major, C is I, F is IV and G is V. Those three carry a great many simple songs.', eg: 'C–F–G–C is I–IV–V–I.' },
          { t: 'Compact shapes', d: 'Keep the left hand close by reordering the notes. Play F as C F A and G as B D G, so the hand barely moves between chords.', eg: 'From C E G to C F A only two fingers move, and C stays put.' },
          { t: 'Broken chords', d: 'Play the chord notes one at a time to make an accompaniment pattern. The Alberti bass goes low, high, middle, high.', eg: 'For C: C G E G, repeated evenly.' }
        ],
        more: {
          deeper: 'A reordered chord is called an inversion. C F A is F major in second inversion (fifth at the bottom); B D G is G major in first inversion (third at the bottom). Lesson 3.2 covers them fully.',
          mistakes: ['Loud thumb in the Alberti bass. Fix: let the bottom note speak and keep the repeated top note light.']
        },
        ex: [
          { t: 'Block chords I–IV–V–I', d: 'Left hand only, close position.', play: 'C3+E3+G3:2 C3+F3+A3:2 B2+D3+G3:2 C3+E3+G3:2', bpm: 90 },
          { t: 'Broken chord', d: 'Bottom to top and back down. Keep it even.', play: 'C3 E3 G3 E3 C3 E3 G3 E3', bpm: 110 },
          { t: 'Alberti bass', d: 'Low, high, middle, high.', play: 'C3 G3 E3 G3 C3 G3 E3 G3 B2 G3 D3 G3 B2 G3 D3 G3', bpm: 120 }
        ],
        check: ['I can play I, IV and V in C with the left hand', 'I can switch between them without looking', 'I can play an Alberti pattern in time'],
        links: { theory: 'triads', ear: 'triads' }
      },
      {
        id: '2.4', title: 'Your first piece: melody with accompaniment', mins: 35,
        goals: ['Play a short melody with the right hand', 'Add simple left-hand chords', 'Practise with the learning method: chunk, slow, join'],
        warm: 'C major scale hands together, then C–F–G–C block chords.',
        why: 'Putting melody and chords together is the moment the keyboard starts to sound like music. A clear learning method makes any piece manageable.',
        chunks: [
          { t: 'The melody', d: 'Ode to Joy (Beethoven, public domain) sits almost entirely in C position, so it makes a good first piece.', eg: 'The first phrase starts E E F G G F E D: steps up, then steps back down.' },
          { t: 'Chunk, slow, join', d: 'Split the piece into two-bar chunks. Practise each hand alone, then hands together at half speed. Loop any bar that fails. Join the chunks last.', eg: 'Bars 1–2 hands together at 50 bpm, three clean times, then bars 3–4.' },
          { t: 'Add the left hand', d: 'Play a chord on beat 1 of each bar and hold it. A C chord sits under the first three bars; bar 3 (C C D E) uses C-chord notes or steps between them. Under bar 4 (E D D), where the phrase pauses on D, play G.', eg: 'Left hand: C, C, C, then B D G under the last bar.' },
          { t: 'Balance', d: 'Keep the left hand quiet so the melody sings above it.', eg: 'Play the chords softly enough that you can hear every right-hand note clearly.' }
        ],
        more: {
          works: 'Short chunks keep each practice loop small enough to fix, and slow tempo gives the hands time to learn the right movements instead of rehearsing mistakes.',
          mistakes: ['Stopping to fix a mistake and restarting from the top. Fix: loop only the bar that failed, then rejoin from the bar before it.', 'Rushing the dotted rhythm near the end. Fix: count "1 and 2" and let the dotted note take one and a half beats.']
        },
        ex: [
          { t: 'Melody (right hand)', d: 'First phrase, then the second. Watch the dotted rhythm near the end.', play: 'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:0.5 D4:2', bpm: 100 },
          { t: 'Left-hand chords', d: 'Hold each chord for a bar of four beats: C, C, C, then G under the last bar.', play: 'C3+E3+G3:4 C3+E3+G3:4 C3+E3+G3:4 B2+D3+G3:4', bpm: 100 }
        ],
        check: ['I can play the melody without stopping', 'I can add the left-hand chords', 'Both hands together at half tempo'],
        links: { theory: 'rhythm' }
      }
    ]
  },
  {
    id: 3, title: 'Keys & Chords', weeks: 'Weeks 6–9', level: 'Beginner to intermediate',
    blurb: 'Scales in more keys, triads and inversions, the progressions that run through pop and folk, and minor keys.',
    lessons: [
      {
        id: '3.1', title: 'Sharps, flats and key signatures', mins: 35,
        goals: ['Play G, D and F major scales', 'Read a key signature', 'Know which notes are altered in each key'],
        warm: 'C major scale, then G position and F position five-finger patterns.',
        why: 'Most music is not in C. Key signatures tell you which notes change for the whole piece, so you can read and play in any key without thinking note by note.',
        chunks: [
          { t: 'Same pattern, new start', d: 'Every major scale follows W W H W W W H. Start on another note and some notes must be raised or lowered to keep that pattern.', eg: 'From G, the seventh note must be F♯ so that F♯ to G is the closing half step.' },
          { t: 'Key signatures', d: 'Instead of marking every changed note, a key signature lists the sharps or flats once, at the start of each line. They apply to every octave.', eg: 'G major: one sharp (F♯). D major: two (F♯, C♯). F major: one flat (B♭).' },
          { t: 'Fingering', d: 'G and D major use the C major fingering in the right hand, 1 2 3 1 2 3 4 5. F major is different: 1 2 3 4 1 2 3 4, so the thumb crosses after B♭.', eg: 'In F, finger 4 plays B♭ and the thumb passes under to C.' },
          { t: 'One key a week', d: 'Add one new scale a week. Play it hands separately, then together, and check yourself against the scale explorer below.', eg: 'Week 1: G. Week 2: D. Week 3: F.' }
        ],
        more: {
          deeper: 'Sharps always enter a key signature in the order F C G D A E B, and flats in the reverse order B E A D G C F. Lesson 4.1 shows why, using the circle of fifths.',
          mistakes: ['Forgetting the sharp in the second octave. Fix: the key signature covers every F, not just the one on its line.', 'Using C fingering for F major and running out of fingers. Fix: thumb on F and C, finger 4 on B♭.']
        },
        ex: [
          { t: 'G major', d: 'One sharp: F♯.', play: 'G3 A3 B3 C4 D4 E4 F#4 G4 F#4 E4 D4 C4 B3 A3 G3:2', bpm: 110 },
          { t: 'D major', d: 'Two sharps: F♯ and C♯.', play: 'D4 E4 F#4 G4 A4 B4 C#5 D5 C#5 B4 A4 G4 F#4 E4 D4:2', bpm: 110 },
          { t: 'F major', d: 'One flat: B♭. The right hand uses 1 2 3 4 1 2 3 4.', play: 'F3 G3 A3 Bb3 C4 D4 E4 F4 E4 D4 C4 Bb3 A3 G3 F3:2', bpm: 110 }
        ],
        check: ['G, D and F major are comfortable hands separately', 'I can say the sharps or flats in each key', 'I can find the key from a signature'],
        links: { theory: 'major-scale', ear: 'scales' },
        widgets: [['scaleExplorer', { root: 'G', scale: 'major' }]]
      },
      {
        id: '3.2', title: 'Triads and inversions', mins: 30,
        goals: ['Build major and minor triads on any note', 'Play three positions of a triad', 'Hear the difference between major and minor'],
        warm: 'G, D and F major scales.',
        why: 'Triads are the basic chords of almost all Western music. Knowing how to build them and move between their inversions lets you play smoothly from chord to chord.',
        chunks: [
          { t: 'Major triad', d: 'Root, then a major third (4 half steps up), then a perfect fifth (7 half steps above the root).', eg: 'C major: C, E (4 half steps up), G (7 half steps up).' },
          { t: 'Minor triad', d: 'Lower the third by one half step. The root and fifth stay the same, but the colour turns darker.', eg: 'C minor: C E♭ G. F minor: F A♭ C.' },
          { t: 'Inversions', d: 'An inversion puts a different chord note at the bottom. The chord is the same; only the voicing changes.', eg: 'C major: C E G (root position), E G C (first inversion), G C E (second inversion).' },
          { t: 'Move smoothly', d: 'Walk up through the three inversions in each hand, then try it in several keys. Keep the hand shape and let the fingers find the new notes.', eg: 'C E G, E G C, G C E, C E G, using fingers 1 3 5 or 1 2 5.' }
        ],
        more: {
          deeper: 'There are also diminished triads (minor third plus diminished fifth, such as B D F) and augmented triads (two major thirds, such as C E G♯). Both appear later in the course.',
          mistakes: ['Counting half steps on white keys only. Fix: count every key, black and white, from the root.']
        },
        ex: [
          { t: 'C major inversions', d: 'Root, first, second, then back to root an octave up.', play: 'C4+E4+G4:2 E4+G4+C5:2 G4+C5+E5:2 C5+E5+G5:2', bpm: 90 },
          { t: 'Major then minor', d: 'Only the third moves.', play: 'C4+E4+G4:2 C4+Eb4+G4:2 F4+A4+C5:2 F4+Ab4+C5:2', bpm: 90 }
        ],
        check: ['I can build any major or minor triad', 'I can play three inversions of C, F and G', 'I hear major versus minor'],
        links: { theory: 'triads', ear: 'triads' },
        widgets: [['chordExplorer', { root: 'C', q: 'maj' }]]
      },
      {
        id: '3.3', title: 'Progressions that carry songs', mins: 35,
        goals: ['Play I–IV–V–I and I–V–vi–IV in C and G', 'Use Roman numerals to think in any key', 'Coordinate chords in the left hand with a melody on top'],
        warm: 'Triad inversions in C, F and G.',
        why: 'Most songs reuse a handful of chord patterns. Learning them by number means you learn each one once and can play it in any key.',
        chunks: [
          { t: 'Roman numerals', d: 'A Roman numeral names a chord by the scale degree it is built on. Upper case is major, lower case is minor.', eg: 'In C: I = C, IV = F, V = G and vi = Am.' },
          { t: 'Two workhorse progressions', d: 'I–IV–V–I and I–V–vi–IV turn up in a huge range of pop and folk songs.', eg: 'I–V–vi–IV in C is C–G–Am–F; in G it is G–D–Em–C.' },
          { t: 'Transpose by number', d: 'Think in numerals and moving a song to a new key just means finding the same degrees in that scale.', eg: 'I–IV–V in F is F–B♭–C. In D it is D–G–A.' },
          { t: 'Melody over chords', d: 'Hold the chords in the left hand while the right hand plays or improvises a simple tune from the scale.', eg: 'Left hand C–G–Am–F, one per bar; right hand plays E D C D, one note per beat.' }
        ],
        more: {
          jazz: 'ii–V–I (Dm–G–C in C major) is the core of jazz harmony. Stage 5 starts there.',
          mistakes: ['Jumping the whole hand between chords. Fix: use inversions so common notes stay put, as in the exercise below.']
        },
        ex: [
          { t: 'I–V–vi–IV in C', d: 'Hold each chord for a bar, right hand on a close inversion.', play: 'C4+E4+G4:4 B3+D4+G4:4 C4+E4+A4:4 C4+F4+A4:4', bpm: 90 },
          { t: 'ii–V–I preview', d: 'This progression is the core of jazz. We return to it in Stage 5.', play: 'D4+F4+A4:4 B3+D4+G4:4 C4+E4+G4:4', bpm: 90 }
        ],
        check: ['I can play I–IV–V–I in three keys', 'I can play I–V–vi–IV in C and G', 'I can name a chord by its Roman numeral'],
        links: { theory: 'diatonic', ear: 'progressions' },
        widgets: [['diatonic', { root: 'C', sevenths: false }]]
      },
      {
        id: '3.4', title: 'Rhythm: eighths, dots, ties and 3/4', mins: 30,
        goals: ['Count eighth notes with "and"', 'Play dotted rhythms and ties', 'Feel the difference between 4/4 and 3/4'],
        warm: 'Clap quarter notes with the metronome at 70.',
        why: 'Correct notes in the wrong rhythm do not sound like the music. Counting subdivisions keeps you steady and makes tricky rhythms easy to read.',
        chunks: [
          { t: 'Eighth notes', d: 'Eighth notes are two per beat. Count "1 and 2 and 3 and 4 and", with your foot tapping on the numbers.', eg: 'Four eighths and two quarters fill one bar of 4/4: 1 and 2 and 3 4.' },
          { t: 'Dots and ties', d: 'A dot adds half the note’s value. A tie joins two notes of the same pitch into one longer sound; you play only the first.', eg: 'A dotted quarter lasts one and a half beats, often followed by an eighth to complete two beats.' },
          { t: '3/4 time', d: 'Three beats per bar, with the first the strongest. In the left hand it sounds oom-pah-pah.', eg: 'Bass note on beat 1, a chord on beats 2 and 3.' },
          { t: 'Clap first', d: 'Rhythm mistakes hide behind correct notes. Clap and count the rhythm before you play it.', eg: 'Clap the first exercise below while counting aloud, then play it.' }
        ],
        more: {
          mistakes: ['Rushing eighth notes. Fix: say "and" out loud; it fills the space and keeps each eighth even.', 'Playing a tied note twice. Fix: hold through the tie and count both values.']
        },
        ex: [
          { t: 'Eighths and quarters', d: 'Count 1-and-2-and aloud.', play: 'C4:0.5 D4:0.5 E4:0.5 F4:0.5 G4 G4 A4:0.5 G4:0.5 F4:0.5 E4:0.5 C4:2', bpm: 90 },
          { t: 'Waltz accompaniment', d: 'Low note, then two chords. Strong-weak-weak.', play: 'C3 E3+G3 E3+G3 G2 D3+F3 D3+F3 C3 E3+G3 E3+G3', bpm: 130, meter: 3 }
        ],
        check: ['I can count and play eighth-note passages', 'I can play a dotted quarter and an eighth', 'I can keep 3/4 feel'],
        links: { theory: 'rhythm' },
        widgets: ['rhythmLab']
      },
      {
        id: '3.5', title: 'Minor keys', mins: 30,
        goals: ['Play A minor in natural, harmonic and melodic forms', 'Know that each major key has a relative minor', 'Play a minor progression'],
        warm: 'C major scale and I–V–vi–IV.',
        why: 'Minor keys give music its darker colours. Each one shares notes with a major key, so you already know most of what you need.',
        chunks: [
          { t: 'Relative minor', d: 'The relative minor starts on the sixth note of a major scale and shares its key signature.', eg: 'A minor is the relative of C major: no sharps or flats.' },
          { t: 'Natural minor', d: 'The plain form, using only the notes of the key signature.', eg: 'A B C D E F G A.' },
          { t: 'Harmonic minor', d: 'Raise the seventh by a half step. That gives a leading note with a strong pull up to the tonic, and turns the V chord major.', eg: 'A minor with G♯: A B C D E F G♯ A.' },
          { t: 'Melodic minor', d: 'Raise both the sixth and seventh going up. In classical practice it returns to natural minor coming down.', eg: 'Going up: A B C D E F♯ G♯ A. Coming down: A G F E D C B A.' }
        ],
        more: {
          example: 'A minor progression: Am–Dm–E–Am. The E chord uses G♯ from harmonic minor, which makes the return to Am sound final.',
          jazz: 'Jazz players usually use the raised (ascending) form of melodic minor in both directions and treat it as a scale in its own right. Stage 7 uses its modes.',
          mistakes: ['Playing G instead of G♯ in the E chord. Fix: the V chord in minor almost always takes the raised seventh.']
        },
        ex: [
          { t: 'Natural minor', d: 'A B C D E F G A.', play: 'A3 B3 C4 D4 E4 F4 G4 A4', bpm: 120 },
          { t: 'Harmonic minor', d: 'The G♯ leaves a gap of a step and a half.', play: 'A3 B3 C4 D4 E4 F4 G#4 A4', bpm: 120 },
          { t: 'Melodic minor (up)', d: 'F♯ and G♯ going up.', play: 'A3 B3 C4 D4 E4 F#4 G#4 A4', bpm: 120 },
          { t: 'Minor progression', d: 'Am, Dm, E, Am.', play: 'A3+C4+E4:4 D3+F3+A3:4 E3+G#3+B3:4 A2+C3+E3:4', bpm: 90 }
        ],
        check: ['I can play A minor three ways', 'I know the relative minor of C, G and F', 'I can hear minor versus major'],
        links: { theory: 'minor-scales', ear: 'scales' },
        widgets: [['scaleExplorer', { root: 'A', scale: 'harmonic' }]]
      }
    ]
  },
  {
    id: 4, title: 'Fluency', weeks: 'Weeks 10–14', level: 'Intermediate',
    blurb: 'All twelve keys, the habits that make you a reader, expression, and the way to learn a piece without wasting time.',
    lessons: [
      {
        id: '4.1', title: 'The circle of fifths and all twelve keys', mins: 35,
        goals: ['Use the circle of fifths to find any key signature', 'Plan one new major scale per week', 'Play the C, G, D, A and E scales in two octaves'],
        warm: 'G, D and F major scales.',
        why: 'The circle of fifths puts all twelve keys in one picture. It tells you any key signature at a glance and gives you an order for learning every scale.',
        chunks: [
          { t: 'Clockwise adds sharps', d: 'Each step clockwise moves up a fifth and adds one sharp. Each step counter-clockwise moves up a fourth (down a fifth) and adds one flat. Seven is the most a key can have.', eg: 'C (none), G (1♯), D (2♯), A (3♯). The other way: F (1♭), B♭ (2♭), E♭ (3♭).' },
          { t: 'Relative minors', d: 'Each major key on the circle shares its signature with a relative minor, a minor third below.', eg: 'G major and E minor both have one sharp.' },
          { t: 'Learning order', d: 'For each new scale: say the notes, then right hand, left hand, hands together, then two octaves.', eg: 'D major: say D E F♯ G A B C♯ D before you touch the keys.' },
          { t: 'Black-key scales', d: 'In B, F♯ and D♭ the thumb plays white keys and the long fingers play black keys. The hand sits further in, towards the fallboard.', eg: 'D♭ major right hand: the thumb takes only F and C.' },
          { t: 'A weekly plan', d: 'Two keys a week keeps it steady without overload.', eg: 'Week 1: C and G. Week 2: D and A. Week 3: E and B. Week 4: F and B♭. Then the remaining flat keys.' }
        ],
        more: {
          works: 'Each step round the circle changes just one note of the scale, so neighbouring keys feel closely related. That is also why music most often moves to a key next door on the circle.',
          mistakes: ['Learning the circle as a list to recite. Fix: work it out from the fifths each time until it sticks.']
        },
        ex: [{ t: 'Explore the circle', d: 'Click a key to hear its scale and see its chords and key signature.', play: 'C4 G4 D5', bpm: 90 }],
        check: ['I can name the key signature of any major key', 'I have played a new scale this week', 'I can name each key’s relative minor'],
        links: { theory: 'major-scale' },
        widgets: ['circle']
      },
      {
        id: '4.2', title: 'A sight-reading routine', mins: 25,
        goals: ['Build a 5-minute daily reading habit', 'Keep going through mistakes', 'Scan the key, time signature and range first'],
        warm: 'Note flashcards, both clefs, one octave.',
        why: 'Reading new music fluently opens up far more pieces than you could ever memorise. Five minutes a day builds it faster than an occasional long session.',
        chunks: [
          { t: 'A separate skill', d: 'Sight-reading is not the same as learning a piece. Use easy material, two or three levels below what you can learn, for five minutes every day.', eg: 'If you are working on lesson 4 pieces, sight-read first-year material.' },
          { t: 'Scan first', d: 'Before playing, check the key signature, time signature, rhythm patterns and the range of each hand.', eg: 'One sharp, 3/4, mostly quarters, right hand stays in G position.' },
          { t: 'Slow enough not to stop', d: 'Choose a tempo you can keep from start to finish, and count one bar in before you begin.', eg: 'Count "1 2 3" aloud at 60 bpm, then start.' },
          { t: 'Never go back', d: 'Keep the pulse no matter what. If you miss a note, drop it and come in on the next beat.', eg: 'A wrong note in bar 3? Carry on and play bar 4 on time.' }
        ],
        more: {
          works: 'Reading ahead is what makes sight-reading fluent: your eyes move on to the next notes while your hands play the current ones. Keeping the pulse forces that habit.',
          mistakes: ['Stopping to fix every error. Fix: switch on the metronome; it will not wait for you.', 'Looking down at the hands. Fix: feel for the black-key groups instead.']
        },
        ex: [{ t: 'Daily flashcards', d: 'Use mixed clefs and the full-staff range until every card is instant.', play: 'C4 E4 G4', bpm: 90 }],
        check: ['I have a daily sight-reading slot', 'I can read the notes in a five-finger position without looking', 'I can keep going after a mistake'],
        links: { theory: 'reading' },
        widgets: ['noteReader']
      },
      {
        id: '4.3', title: 'Dynamics, articulation and pedal', mins: 30,
        goals: ['Control soft and loud (p, mf, f) and crescendo', 'Play legato and staccato on purpose', 'Use the sustain pedal cleanly'],
        warm: 'Scales with exaggerated dynamics: very soft going up, loud coming down.',
        why: 'Expression is what makes playing sound musical rather than mechanical. Volume, touch and pedal give you three ways to shape every phrase.',
        chunks: [
          { t: 'Dynamics', d: 'Loud and soft come from the weight of the arm, not from faster fingers. Marks run p (soft), mf (moderately loud) and f (loud); a crescendo grows louder.', eg: 'C major scale: soft at the bottom, growing louder to the top, softer coming back down.' },
          { t: 'Legato and staccato', d: 'Legato means smooth and connected. Staccato means short and detached; let the key spring back up.', eg: 'Play a scale legato, then staccato, then one hand legato against the other staccato.' },
          { t: 'Legato pedal', d: 'Lift the pedal as the new chord is played, then press it down again just after the chord sounds. Lifting clears the old chord; pressing a fraction late catches the new one.', eg: 'C to F: play F, lift on the same moment, press down just after F sounds.' }
        ],
        more: {
          works: 'Pressing the pedal just after the chord means the dampers come down on the old sound briefly, so the chords join without blurring.',
          mistakes: ['Pressing the pedal at the same time as the new chord, which blurs both chords together. Fix: lift on the chord, press just after.', 'Banging for loud. Fix: let the arm drop into the keys rather than pushing with the fingers.']
        },
        ex: [
          { t: 'Crescendo and diminuendo', d: 'Listen: soft to loud on the way up.', play: 'C4 D4 E4 F4 G4 A4 B4 C5 B4 A4 G4 F4 E4 D4 C4', bpm: 140 },
          { t: 'Staccato scale', d: 'Short notes with silence between.', play: 'C4:0.5 _:0.5 D4:0.5 _:0.5 E4:0.5 _:0.5 F4:0.5 _:0.5 G4:0.5', bpm: 120 }
        ],
        check: ['I can play a scale with a smooth crescendo', 'I can change pedal cleanly on chord changes', 'I can play legato and staccato on demand'],
        links: {}
      },
      {
        id: '4.4', title: 'Accompaniment patterns and chord symbols', mins: 35,
        goals: ['Read chord symbols (C, Am, G7, Cmaj7)', 'Play four accompaniment patterns', 'Play a lead sheet'],
        warm: 'I–IV–V–I in C, G and F.',
        why: 'Lead sheets give you a melody and chord symbols and leave the accompaniment to you. Knowing a few patterns lets you play almost any song from one.',
        chunks: [
          { t: 'Chord symbols', d: 'The letter names the root. "m" means minor, "7" adds a flat seventh, "maj7" adds a major seventh.', eg: 'C = C E G. Am = A C E. G7 = G B D F. Cmaj7 = C E G B.' },
          { t: 'Block and broken', d: 'Block chords play all the notes together. Broken chords play them one at a time.', eg: 'For C: C+E+G on beat 1, or C E G E as four quarters.' },
          { t: 'Alberti bass', d: 'Low, high, middle, high, repeated evenly. It suits lighter, faster music.', eg: 'For C: C G E G.' },
          { t: 'Ballad arpeggio', d: 'Root, 5th, octave, 3rd, 5th, 3rd, octave, 5th: up through the chord and back down, in eight even notes. It suits slow songs.', eg: 'For C: C G C E G E C G.' }
        ],
        more: {
          jazz: 'Chord symbols are the bridge to jazz. In Stage 5 every chord gets a seventh as standard.',
          mistakes: ['Using one pattern for everything. Fix: choose by tempo and mood; block or arpeggio for slow songs, Alberti or off-beat chords for faster ones.']
        },
        ex: [
          { t: 'Ballad arpeggio', d: 'Root, 5th, octave, 3rd, 5th, 3rd, octave, 5th: eight even notes, up and back down.', play: 'C3 G3 C4 E4 G4 E4 C4 G3', bpm: 110 },
          { t: 'Pop pattern', d: 'Hold the root, play chords on the off-beats.', play: 'C3 _:0.5 E3+G3:0.5 _ E3+G3 C3 _:0.5 E3+G3:0.5 _ E3+G3', bpm: 100 }
        ],
        check: ['I can read letter chord symbols', 'I can play four accompaniment patterns', 'I can play a chord chart in time'],
        links: { theory: 'diatonic', ear: 'progressions' }
      },
      {
        id: '4.5', title: 'How to learn a piece well', mins: 25,
        goals: ['Use a repeatable practice method', 'Record and review yourself', 'Choose repertoire at the right level'],
        warm: 'Your usual scales.',
        why: 'A good method turns practice time into progress. The same steps work for every piece, from a first minuet to a jazz standard.',
        chunks: [
          { t: 'Map the piece', d: 'Listen to it, then mark the sections so you know where the repeats and hard passages are.', eg: 'Mark A, A, B, A, and circle the two hardest bars.' },
          { t: 'Two bars at a time', d: 'Work in two-bar chunks, hands alone first, slowly with the metronome. Loop only the bars that fail.', eg: 'Bars 5–6 right hand at 60 bpm until clean, then left hand, then together.' },
          { t: 'Raise the tempo slowly', d: 'Go up about 4 bpm at a time, and only after three clean repetitions in a row.', eg: '60, 64, 68 bpm, each one after three clean runs.' },
          { t: 'Record yourself weekly', d: 'A recording hears what you miss while playing, and over the weeks it shows your progress.', eg: 'Record the same piece every Sunday and listen back before your next session.' },
          { t: 'Choose the right level', d: 'Pick pieces where you can already play about 80% at tempo.', eg: 'Public-domain ideas: the Minuet in G by Christian Petzold, Satie’s Gymnopédie No. 1, simplified Chopin preludes.' }
        ],
        more: {
          deeper: 'The Minuet in G was long credited to J. S. Bach because it appears in the Notebook for Anna Magdalena Bach. Scholars now attribute it to Christian Petzold.',
          mistakes: ['Always starting from bar 1. Fix: start at the hardest section while you are fresh.']
        },
        ex: [],
        check: ['I have a piece I am learning with this method', 'I recorded myself this week', 'I know my slowest bar and how I will fix it'],
        links: {}
      }
    ]
  },
  {
    id: 5, title: 'Seventh Chords & ii–V–I', weeks: 'Weeks 15–20', level: 'Advanced: jazz starts here', advanced: true,
    blurb: 'The harmony of jazz begins with four-note chords. You learn the four main qualities, the chords of the major scale, the ii–V–I and the swing feel.',
    prereq: 'You are ready when you can play every major scale you have learned with both hands, play triads in inversions and read a chord chart.',
    lessons: [
      {
        id: '5.1', title: 'The four chords of jazz', mins: 35,
        goals: ['Build maj7, 7, m7 and m7♭5 on any root', 'Hear the difference between them', 'Play them in the right hand with a root in the left'],
        warm: 'Triad inversions in C, F and G. Then the C major scale hands together.',
        why: 'Jazz harmony is built on seventh chords. Four types cover almost every chord in a standard, so learning them opens up the whole style.',
        chunks: [
          { t: 'Add one more third', d: 'Stack another third on top of a triad and you get a seventh chord: root, 3rd, 5th and 7th.', eg: 'C major triad C E G, plus B, gives Cmaj7 (C E G B).' },
          { t: 'The four types', d: 'maj7 is smooth and open. 7 (dominant) is restless and wants to move. m7 is mellow. m7♭5 (half-diminished) is darker.', eg: 'Cmaj7 = C E G B. C7 = C E G B♭. Cm7 = C E♭ G B♭. Cm7♭5 = C E♭ G♭ B♭.' },
          { t: 'One note at a time', d: 'Each type is one note away from the next. Lower the 7th of maj7 to get 7, lower the 3rd to get m7, lower the 5th to get m7♭5.', eg: 'Cmaj7 → C7: B becomes B♭. C7 → Cm7: E becomes E♭.' },
          { t: 'Train the ear', d: 'Play all four from one root, then from new roots, until you can name each sound without looking.', eg: 'Play the four on F, then ask yourself which one sounds restless.' }
        ],
        more: {
          deeper: 'A fifth type, the diminished seventh (C E♭ G♭ B♭♭, played as A), stacks only minor thirds. It appears as a passing chord in Stage 5 blues and later.',
          mistakes: ['Writing C7 when you mean Cmaj7. Fix: a plain "7" always means the flat seventh; only "maj7" gives the major seventh.']
        },
        ex: [
          { t: 'Four qualities on C', d: 'maj7, 7, m7, m7♭5. Change only one note at a time.', play: 'C4+E4+G4+B4:3 C4+E4+G4+Bb4:3 C4+Eb4+G4+Bb4:3 C4+Eb4+Gb4+Bb4:3', bpm: 80 },
          { t: 'Same qualities on F', d: 'Check you can find them without the chart.', play: 'F3+A3+C4+E4:3 F3+A3+C4+Eb4:3 F3+Ab3+C4+Eb4:3 F3+Ab3+B3+Eb4:3', bpm: 80 }
        ],
        check: ['I can build maj7, 7, m7 and m7♭5 from any root', 'I can name them by ear', 'I know the one-note differences'],
        links: { theory: 'seventh-chords', ear: 'sevenths' },
        widgets: [['chordExplorer', { root: 'C', q: 'maj7' }]]
      },
      {
        id: '5.2', title: 'The chords of the major scale', mins: 35,
        goals: ['Stack sevenths on every degree', 'Learn Imaj7 ii7 iii7 IVmaj7 V7 vi7 viiø7', 'Hear tonic, subdominant and dominant roles'],
        warm: 'The four qualities on C, then F.',
        why: 'Every jazz standard is built mostly from the seven chords of its key. Knowing them, and the job each one does, lets you read a tune as a story instead of a list of symbols.',
        chunks: [
          { t: 'Sevenths on each degree', d: 'Stack thirds on every note of the major scale, using only scale notes. The qualities fall in a fixed order.', eg: 'In C: Cmaj7, Dm7, Em7, Fmaj7, G7, Am7, Bm7♭5.' },
          { t: 'The pattern of qualities', d: 'I and IV are maj7. ii, iii and vi are m7. V is the only dominant 7. vii is half-diminished. The order is the same in every key.', eg: 'In F: Fmaj7, Gm7, Am7, B♭maj7, C7, Dm7, Em7♭5.' },
          { t: 'Three jobs', d: 'Tonic chords (I, iii, vi) feel at rest. Subdominant chords (ii, IV) move away. Dominant chords (V, vii) pull back home.', eg: 'Dm7 → G7 → Cmaj7: away, tension, home.' },
          { t: 'Three keys first', d: 'Learn the table in C, F and G, then add the others one at a time.', eg: 'Say the seven chords in G aloud: Gmaj7, Am7, Bm7, Cmaj7, D7, Em7, F♯m7♭5.' }
        ],
        more: {
          works: 'Chords that share notes can stand in for each other. Em7 and Am7 share most of their notes with Cmaj7, which is why they also feel restful.',
          mistakes: ['Expecting every chord to be a dominant 7. Fix: only V gets the plain 7 in a major key.']
        },
        ex: [
          { t: 'Every diatonic seventh in C', d: 'Listen to the pattern of qualities.', play: 'C4+E4+G4+B4:2 D4+F4+A4+C5:2 E4+G4+B4+D5:2 F4+A4+C5+E5:2 G4+B4+D5+F5:2 A4+C5+E5+G5:2 B4+D5+F5+A5:2 C5+E5+G5+B5:4', bpm: 90 }
        ],
        check: ['I can name the seventh chord on each degree of C, F and G', 'I know which are major, minor, dominant and half-diminished', 'I can play them in the right hand with a root in the left'],
        links: { theory: 'diatonic', ear: 'sevenths' },
        widgets: [['diatonic', { root: 'C', sevenths: true }]]
      },
      {
        id: '5.3', title: 'ii–V–I and guide tones', mins: 40,
        goals: ['Play ii–V–I in C, F and G', 'Find the 3rd and 7th (guide tones) in each chord', 'Hear how the 7th falls to the next 3rd'],
        warm: 'Diatonic sevenths in C. Then the three chords Dm7, G7 and Cmaj7 in close position.',
        why: 'ii–V–I is the most common progression in jazz, and most standards are chains of it. Its guide tones show you how the chords connect.',
        chunks: [
          { t: 'The progression', d: 'ii–V–I uses the chords on degrees 2, 5 and 1 of a key. Each one leads naturally into the next.', eg: 'In C: Dm7–G7–Cmaj7. In F: Gm7–C7–Fmaj7.' },
          { t: 'Guide tones', d: 'The 3rd and 7th decide whether a chord is major, minor or dominant, so they are called guide tones.', eg: 'In G7 the guide tones are B (3rd) and F (7th).' },
          { t: 'The 7th falls to the 3rd', d: 'In a ii–V–I the 7th of each chord falls a half step to the 3rd of the next. Follow those notes and you hear two smooth lines.', eg: 'C (7th of Dm7) falls to B (3rd of G7). F (7th of G7) falls to E (3rd of Cmaj7).' },
          { t: 'Shell voicings', d: 'A shell is just the root plus the 3rd or 7th in the left hand. Alternate the two shapes so the hand barely moves.', eg: 'D+C, G+B, C+B (root and 7th, then 3rd, then 7th).' }
        ],
        more: {
          works: 'A half step is the smallest move in the scale, so the falling guide tones sound like the chords are sliding into place rather than jumping.',
          jazz: 'Players often outline the 3rd and 7th of each chord when improvising; it makes the changes clear even with no piano behind the soloist.',
          mistakes: ['Thinking of shells as root position only. Fix: the alternate shapes keep the hand still and the lines smooth.']
        },
        ex: [
          { t: 'Guide-tone lines', d: 'Line 1 (3rds and 7ths): F, F, E. Line 2: C, B, B. Hear both.', play: 'F4 F4 E4:2 C4 B3 B3:2', bpm: 90 },
          { t: 'Shell voicings, version 1', d: 'Root and 7th, then root and 3rd, then root and 7th.', play: 'D2+C3:3 G2+B2:3 C2+B2:4', bpm: 80 },
          { t: 'Shell voicings, version 2', d: 'Root and 3rd, then root and 7th, then root and 3rd.', play: 'D3+F3:3 G2+F3:3 C3+E3:4', bpm: 80 }
        ],
        check: ['I can play ii–V–I in C, F and G', 'I can find 3rds and 7ths without counting', 'I hear the 7th resolve down to the next 3rd'],
        links: { theory: 'ii-v-i', ear: 'progressions', jazz: 'band', preset: 'ii-v-i' },
        widgets: ['voicingLab']
      },
      {
        id: '5.4', title: 'The 12-bar blues', mins: 35,
        goals: ['Know the 12-bar blues form', 'Play it with shell voicings in two keys', 'Add one jazz substitution'],
        warm: 'ii–V–I in C and F with shell voicings.',
        why: 'The blues is the most played form in jazz. Its twelve bars are short enough to memorise in a day and give you a frame to improvise over for years.',
        chunks: [
          { t: 'The basic form', d: 'Four bars of I7, two of IV7, two of I7, then V7, IV7, I7 and V7 (or I7).', eg: 'In C: C7 C7 C7 C7 | F7 F7 C7 C7 | G7 F7 C7 G7.' },
          { t: 'All dominant', d: 'In the blues every chord is a dominant 7, even the I chord. That gives the blues its gritty colour.', eg: 'C7 (C E G B♭) is the home chord, not Cmaj7.' },
          { t: 'Jazz blues', d: 'Jazz adds movement: a ii–V into bar 5, a diminished passing chord in bar 6 and a ii–V–I turnaround at the end.', eg: 'Bar 4: Gm7 C7 into F7. Bar 6: F♯dim7 back to C7.' },
          { t: 'Keep your place', d: 'Play the form with just root and 7th in the left hand and count the bars as you go.', eg: 'Say "one, two, three, four, four-chord" as bars 1–5 go by.' }
        ],
        more: {
          example: 'The Jazz Lab has a jazz blues ready to play with a band, so you can practise the form at tempo.',
          mistakes: ['Losing count in bars 9–12. Fix: listen for the V7 in bar 9; it is the most tense chord in the form.']
        },
        ex: [
          { t: 'Blues in C: bars 1–4', d: 'Left hand shells: root and 7th.', play: 'C3+Bb3:4 C3+Bb3:4 C3+Bb3:4 C3+Bb3:4', bpm: 100 },
          { t: 'Blues in C: bars 5–8', d: 'Move to IV7, then back to I7.', play: 'F3+Eb4:4 F3+Eb4:4 C3+Bb3:4 C3+Bb3:4', bpm: 100 },
          { t: 'Blues in C: bars 9–12', d: 'V7, IV7, I7, V7.', play: 'G2+F3:4 F3+Eb4:4 C3+Bb3:4 G2+F3:4', bpm: 100 }
        ],
        check: ['I can play the blues form without the chart', 'I can say which bar I am in', 'I can add one substitution'],
        links: { theory: 'forms', jazz: 'band', preset: 'blues' }
      },
      {
        id: '5.5', title: 'Swing feel', mins: 30,
        goals: ['Play swung eighth notes', 'Accent beats 2 and 4', 'Keep time with the ride rhythm'],
        warm: 'Rhythm lab: straight eighths, then swung.',
        why: 'Swing is the rhythmic heart of jazz. Without it the right notes still sound stiff; with it even a simple scale sounds like jazz.',
        chunks: [
          { t: 'Long-short', d: 'Swing turns each pair of eighth notes into long-short, roughly two thirds and one third of the beat.', eg: 'Think of a triplet with the middle note left out: "doo-ba doo-ba".' },
          { t: 'A feel, not a ratio', d: 'The exact split varies. At fast tempos the eighths become almost even, but the feel stays relaxed.', eg: 'At 200 bpm the swing is lighter than at 120 bpm.' },
          { t: 'Beats 2 and 4', d: 'In jazz the strong beats are 2 and 4, where the hi-hat closes. Tap or snap on them as you play.', eg: 'Count "1 2 3 4" and snap only on 2 and 4.' },
          { t: 'Accent the offbeats', d: 'A slight accent on the "and" makes swung lines sound loose and bouncy.', eg: 'C major scale in swung eighths, leaning on D, F, A and C.' }
        ],
        more: {
          works: 'Accenting the offbeats and the backbeat pulls against the strong beats 1 and 3. That small tension is what makes swing feel like it moves forward.',
          mistakes: ['Playing a stiff dotted-eighth-and-sixteenth rhythm. Fix: think triplets; the short note is longer than a sixteenth.']
        },
        ex: [
          { t: 'Straight eighths', d: 'Even. Compare with the next.', play: 'C4:0.5 D4:0.5 E4:0.5 F4:0.5 G4:0.5 A4:0.5 B4:0.5 C5:0.5', bpm: 100 },
          { t: 'Swung eighths', d: 'Long-short, long-short.', play: 'C4:0.667 D4:0.333 E4:0.667 F4:0.333 G4:0.667 A4:0.333 B4:0.667 C5:0.333', bpm: 100 }
        ],
        check: ['I can swing a scale at 120 bpm', 'I feel beats 2 and 4 strongly', 'I can play with the Jazz Lab band'],
        links: { theory: 'rhythm', jazz: 'band', preset: 'blues' },
        widgets: ['rhythmLab']
      }
    ]
  },
  {
    id: 6, title: 'Voicings & Comping', weeks: 'Weeks 21–28', level: 'Advanced', advanced: true,
    blurb: 'Rootless voicings, comping rhythms, ii–V–I in every key, minor ii–V–i and richer extensions.',
    lessons: [
      {
        id: '6.1', title: 'Rootless voicings, Type A and Type B', mins: 40,
        goals: ['Play Type A and B rootless voicings', 'Move between them with minimal motion', 'Voice a ii–V–I in C'],
        warm: 'ii–V–I with shell voicings in C, F and G.',
        why: 'Rootless voicings are the standard left-hand sound in modern jazz piano. They leave the root to the bass and give you rich, compact chords that move with tiny steps.',
        chunks: [
          { t: 'Drop the root', d: 'With a bass player covering the root, the left hand plays four colour notes instead: 3rd, 5th or 13th, 7th and 9th.', eg: 'Dm7 without D: F A C E.' },
          { t: 'Type A and Type B', d: 'Type A starts on the 3rd: 3 5 7 9 (3 13 7 9 on a dominant). Type B starts on the 7th: 7 9 3 5 (7 9 3 13 on a dominant).', eg: 'Dm7 Type A: F A C E. Dm7 Type B: C E F A.' },
          { t: 'They alternate', d: 'In a ii–V–I the types swap each chord, so only one or two notes move, each by a small step.', eg: 'Dm7 (F A C E) → G7 (F A B E) → Cmaj7 (E G B D). Only C falls to B, then the rest step down.' },
          { t: 'Make it automatic', d: 'Play each ii–V–I slowly, starting on Type A and then on Type B, until your hand finds the shapes without thinking.', eg: 'The Voicing Lab shows both orders in all twelve keys.' }
        ],
        more: {
          works: 'The 3rd and 7th sit in every shape, so the quality of each chord is always clear. The 9th and 13th add colour without needing extra fingers.',
          mistakes: ['Playing rootless voicings too low, where they sound muddy. Fix: keep them roughly between the C below middle C and the C above it.']
        },
        ex: [
          { t: 'Start on Type A', d: 'F A C E, F A B E, E G B D.', play: 'F3+A3+C4+E4:3 F3+A3+B3+E4:3 E3+G3+B3+D4:4', bpm: 80 },
          { t: 'Start on Type B', d: 'C E F A, B E F A, B D E G.', play: 'C4+E4+F4+A4:3 B3+E4+F4+A4:3 B3+D4+E4+G4:4', bpm: 80 }
        ],
        check: ['I can play both voicing orders in C', 'I can play them in F, B♭ and G', 'I hear the smooth voice-leading'],
        links: { theory: 'ii-v-i', ear: 'sevenths', jazz: 'voicings' },
        widgets: ['voicingLab']
      },
      {
        id: '6.2', title: 'Comping rhythms', mins: 35,
        goals: ['Play the Charleston rhythm', 'Anticipate chord changes', 'Leave space for a soloist'],
        warm: 'Rhythm lab: Charleston pattern.',
        why: 'Comping, short for accompanying, is most of what a jazz pianist does in a band. Good rhythm matters more here than fancy voicings.',
        chunks: [
          { t: 'The Charleston', d: 'The classic comping rhythm: a chord on beat 1 held for one and a half beats, then a short chord on the "and" of 2.', eg: 'Count "1 (2) and", playing on 1 and on the "and".' },
          { t: 'Anticipation', d: 'Play the next chord an eighth note early, on the "and" of 4 before the change. It pushes the music forward.', eg: 'Play the G7 of a ii–V on the "and" of 4 in the Dm7 bar.' },
          { t: 'Space and stabs', d: 'Sitting out for a bar is a choice, not a mistake. Short quarter-note stabs give a driving feel when the music needs energy.', eg: 'Two bars of Charleston, one bar of silence, then quarter-note stabs.' },
          { t: 'Listen first', d: 'React to the soloist and the band rather than repeating a pattern in your head. The best comping is sparse and varied.', eg: 'When the soloist plays a busy line, play less.' }
        ],
        more: {
          jazz: 'Horn players often answer the rhythm a pianist plays, so comping is a conversation. Leaving gaps gives the soloist room to speak.',
          mistakes: ['Comping on every beat. Fix: try one chord per bar, then add only what the music asks for.']
        },
        ex: [
          { t: 'Charleston on Cmaj7', d: 'A chord on beat 1 held for one and a half beats, then a short chord on the "and" of 2. Two bars.', play: 'E3+G3+B3+D4:1.5 E3+G3+B3+D4:0.5 _:2 E3+G3+B3+D4:1.5 E3+G3+B3+D4:0.5 _:2', bpm: 100 }
        ],
        check: ['I can comp the Charleston without losing the beat', 'I can vary the rhythm every few bars', 'I leave space'],
        links: { theory: 'rhythm', jazz: 'band', preset: 'ii-v-i' },
        widgets: ['rhythmLab']
      },
      {
        id: '6.3', title: 'ii–V–I in all twelve keys', mins: 40,
        goals: ['Play the major ii–V–I in any key', 'Learn the cycle of fourths', 'Add a key per week'],
        warm: 'ii–V–I in C, F and B♭ with Type A or B.',
        why: 'Standards move through many keys, often within a few bars. Being able to play ii–V–I in all twelve keys means no tune can catch you out.',
        chunks: [
          { t: 'The cycle of fourths', d: 'Move each ii–V–I up a fourth and you visit every key before you return home.', eg: 'C, F, B♭, E♭, A♭, D♭, G♭, B, E, A, D, G.' },
          { t: 'One key a week', d: 'Add one new key each week, with both Type A and Type B voicings.', eg: 'Week 1: F (Gm7–C7–Fmaj7). Week 2: B♭ (Cm7–F7–B♭maj7).' },
          { t: 'Slow and steady', d: 'Play the whole cycle at 60 bpm with the metronome, one chord per bar, without stopping.', eg: 'Twelve keys × three bars = thirty-six bars at 60 bpm, about two and a half minutes.' },
          { t: 'Say it aloud', d: 'Name each chord as you play it. If you cannot name it, you do not know it yet.', eg: '"E♭m7, A♭7, D♭maj7."' }
        ],
        more: {
          works: 'Each new key is one step round the circle of fifths, so it differs from the last by only one note. Your hand changes one note at a time instead of jumping to an unrelated key.',
          mistakes: ['Only practising the easy keys. Fix: start each session in the key you know least.']
        },
        ex: [{ t: 'Use the Voicing Lab', d: 'Press Next key (up a 4th) and play along.', play: 'F3+A3+C4+E4:3 F3+A3+B3+E4:3 E3+G3+B3+D4:4', bpm: 80 }],
        check: ['I can play ii–V–I in six keys', 'I can name the chords in all twelve', 'I play the cycle at 60 bpm'],
        links: { theory: 'ii-v-i', jazz: 'voicings' },
        widgets: ['voicingLab']
      },
      {
        id: '6.4', title: 'Minor ii–V–i and altered dominants', mins: 40,
        goals: ['Play iim7♭5–V7♭9–im7', 'Hear the darker sound of the altered dominant', 'Play it in C, F and G minor'],
        warm: 'Major ii–V–I in all keys you know.',
        why: 'Minor keys bring their own ii–V–i with darker colours. Many standards switch between major and minor ii–V–I, so you need both.',
        chunks: [
          { t: 'Minor ii–V–i', d: 'The ii chord is half-diminished, the V is a dominant (often altered) and the tonic is m7 or m6.', eg: 'In C minor: Dm7♭5 → G7♭9 → Cm7.' },
          { t: 'Altered dominants', d: 'An altered dominant adds tension notes: ♭9, ♯9, ♭5 (♯11) and ♭13. They all resolve into the tonic chord.', eg: 'G7♭9 = G B D F A♭. The A♭ falls to G of Cm7.' },
          { t: 'Start with ♭9', d: 'Learn one alteration at a time. The ♭9 is the most common and the easiest to hear.', eg: 'Play G7, then G7♭9, and listen to the extra pull towards C minor.' },
          { t: 'Major against minor', d: 'Play major and minor ii–V–I side by side. Only the ii and the I change quality, but the mood changes completely.', eg: 'Dm7–G7–Cmaj7, then Dm7♭5–G7♭9–Cm7.' }
        ],
        more: {
          deeper: 'The notes of a minor ii–V–i come from harmonic minor. Its raised seventh (B in C minor) makes the V chord dominant, and its ♭6 (A♭) gives both the ♭5 of the ii and the ♭9 of the V.',
          mistakes: ['Resolving a minor ii–V to a major chord by habit. Fix: check the key first and land on m7 or m6.']
        },
        ex: [
          { t: 'Minor ii–V–i in C minor (Dm7♭5, G7♭9, Cm7)', d: 'Switch to the minor option in the Voicing Lab and play along.', play: 'F3+Ab3+C4+E4:3 F3+Ab3+B3+E4:3 Eb3+G3+Bb3+D4:4', bpm: 80 }
        ],
        check: ['I can play minor ii–V–i in three keys', 'I can hear an altered dominant', 'I can tell the minor from the major ii–V–I'],
        links: { theory: 'extensions', ear: 'sevenths', jazz: 'band', preset: 'minor-ii-v-i' },
        widgets: ['voicingLab']
      },
      {
        id: '6.5', title: 'Extensions, alterations and the tritone substitution', mins: 40,
        goals: ['Add 9ths and 13ths', 'Know the common alterations', 'Use the tritone substitution'],
        warm: 'ii–V–I in your two strongest keys.',
        why: 'Extensions and substitutions are where jazz harmony gets its colour. A few simple ideas give you many new sounds from chords you already know.',
        chunks: [
          { t: 'Extensions', d: 'Keep stacking thirds above the 7th and you reach the 9th, 11th and 13th. They add colour without changing what the chord does.', eg: 'Cmaj9 = C E G B D. G13 = G B F A E (the 5th and 11th are often left out).' },
          { t: 'Alterations', d: 'Dominant chords also take altered tones for extra tension: ♭9, ♯9, ♯11 and ♭13.', eg: 'G7♯9 = G B D F A♯ (played as B♭).' },
          { t: 'Tritone substitution', d: 'Swap a dominant 7 for the dominant a tritone away. Both chords share the same 3rd and 7th, so they do the same job.', eg: 'D♭7 can replace G7: B and F in G7, C♭ (B) and F in D♭7.' },
          { t: 'Smooth bass', d: 'With the tritone sub in a ii–V–I, the bass falls by half steps.', eg: 'Dm7 → D♭7 → Cmaj7: D, D♭, C.' },
          { t: 'One at a time', d: 'Add one extension per chord at first. Do not add more notes than you can hear.', eg: 'Add a 9 to Dm7, a 13 to G7 and a 9 to Cmaj7, then listen.' }
        ],
        more: {
          works: 'The 3rd and 7th of a dominant chord form a tritone, and a tritone splits the octave exactly in half. Moving the root by a tritone therefore keeps the same pair of guide tones, just swapped.',
          mistakes: ['Using the 11th on a major or dominant chord, where it clashes with the 3rd. Fix: raise it to ♯11, or leave it out.']
        },
        ex: [
          { t: 'Tritone substitution', d: 'Dm7, D♭7, Cmaj7: the bass descends by half steps.', play: 'D3+F3+A3+C4:3 Db3+F3+Ab3+B3:3 C3+E3+G3+B3:4', bpm: 80 }
        ],
        check: ['I can add a 9th or 13th to every chord', 'I can play a tritone substitution', 'I hear why it works'],
        links: { theory: 'substitution', jazz: 'band', preset: 'tritone' },
        widgets: [['chordExplorer', { root: 'G', q: '13' }]]
      }
    ]
  },
  {
    id: 7, title: 'Improvisation', weeks: 'Weeks 29–40', level: 'Advanced', advanced: true,
    blurb: 'Build a vocabulary and learn to use it: blues scale, chord tones, modes, bebop language, motif development and transcription.',
    lessons: [
      {
        id: '7.1', title: 'First solos: pentatonic and blues scales', mins: 35,
        goals: ['Play the C blues scale', 'Solo over a C blues with three notes', 'Use rhythm before pitch'],
        warm: 'Comp the blues in C with shells.',
        why: 'The minor pentatonic and blues scales are the easiest way to start soloing. Five or six notes give you a real jazz sound over a whole blues.',
        chunks: [
          { t: 'Minor pentatonic', d: 'Five notes from the root: 1 ♭3 4 5 ♭7. It is the core of the blues sound.', eg: 'C minor pentatonic: C E♭ F G B♭.' },
          { t: 'Blues scale', d: 'Add the ♭5 between 4 and 5. This "blue note" is a passing colour, not a place to rest.', eg: 'C blues: C E♭ F G♭ G B♭.' },
          { t: 'Rubs and clashes', d: 'These scales are not clash-free. E♭ rubs against the E of C7, and over G7 the C and E♭ clash with the chord’s B and D. Passing through a rub sounds bluesy; stopping on it sounds wrong.', eg: 'Slide E♭ up to E over C7 instead of holding the E♭.' },
          { t: 'Land on chord tones', d: 'End each phrase on chord tones of the current chord.', eg: 'C, E or G over C7. A or E♭ over F7. B, D or F over G7.' },
          { t: 'Three notes, short phrases', d: 'Limit yourself to three notes and make the rhythm interesting. Leave rests between ideas, like a conversation.', eg: 'E♭ F G, then rest, then the same notes in a new rhythm.' }
        ],
        more: {
          works: 'The ♭3 against a major 3rd in the chord is the tension at the heart of the blues. Bending or sliding from ♭3 to 3 imitates what singers and guitarists do with their voices and strings.',
          mistakes: ['Running the scale up and down without stopping. Fix: play short phrases and land each one on a chord tone.']
        },
        ex: [
          { t: 'C blues scale', d: 'Listen to the ♭5, the "blue note".', play: 'C4 Eb4 F4 Gb4 G4 Bb4 C5 Bb4 G4 Gb4 F4 Eb4 C4:2', bpm: 120 },
          { t: 'A three-note idea', d: 'Repeat, change the rhythm, rest.', play: 'Eb4:0.5 F4:0.5 G4 _ Eb4:0.5 F4:0.5 G4:0.5 Bb4:1.5 _:2', bpm: 100 }
        ],
        check: ['I can play the blues scale in C and F', 'I can solo for a chorus using three notes', 'I use rests'],
        links: { theory: 'major-scale', jazz: 'band', preset: 'blues' },
        widgets: [['scaleExplorer', { root: 'C', scale: 'blues' }]]
      },
      {
        id: '7.2', title: 'Chord tones and guide-tone lines', mins: 40,
        goals: ['Solo with only chord tones', 'Land on a 3rd on beat 1 of each new chord', 'Connect chords by half steps'],
        warm: 'ii–V–I Type A and B with the band at 100 bpm.',
        why: 'Chord tones make the harmony audible in your melody. A line built from them sounds right over the changes even with no band behind you.',
        chunks: [
          { t: 'The safest notes', d: 'The root, 3rd, 5th and 7th of each chord always fit. Start phrases on them.', eg: 'Over Dm7: D F A C.' },
          { t: 'Land on the change', d: 'When the chord changes, arrive on one of its chord tones, ideally the 3rd or 7th.', eg: 'Moving from G7 to Cmaj7, land on E (the 3rd of C).' },
          { t: 'A sample line', d: 'Over Dm7, G7 and Cmaj7, use only chord tones in each bar and end on the 3rd of the last chord.', eg: 'D F A C | B G F D | E.' },
          { t: 'Guide-tone lines', d: 'Join the 3rds and 7ths of each chord with the smallest step. That gives a slow inner melody to decorate.', eg: 'C (7th of Dm7) → B (3rd of G7) → B (7th of Cmaj7).' }
        ],
        more: {
          works: 'The 3rd and 7th carry the quality of each chord. When your line lands on them at the change, the listener hears the new chord before the piano plays it.',
          mistakes: ['Repeating one shape in every key. Fix: change the starting note and direction, then move the idea to a new key.']
        },
        ex: [
          { t: 'Chord-tone line', d: 'Dm7: D F A C. G7: B G F D. Cmaj7: E.', play: 'D4 F4 A4 C5 B4 G4 F4 D4 E4:4', bpm: 110 }
        ],
        check: ['I can solo with chord tones only over ii–V–I', 'I land on 3rds or 7ths at chord changes', 'I can do it in three keys'],
        links: { theory: 'ii-v-i', ear: 'degrees', jazz: 'band', preset: 'ii-v-i' }
      },
      {
        id: '7.3', title: 'Modes and chord-scale thinking', mins: 40,
        goals: ['Match a scale to each chord type', 'Play D Dorian, G Mixolydian and C Lydian', 'Hear the character of each mode'],
        warm: 'Chord-tone lines over ii–V–I.',
        why: 'Modes give each chord its own scale. Thinking in chord scales tells you which notes fit, and which to stress, as the harmony moves.',
        chunks: [
          { t: 'What a mode is', d: 'A mode is a scale played from a different note of the same set.', eg: 'C major from D: D E F G A B C, which is D Dorian.' },
          { t: 'A scale for each chord', d: 'Each chord type has a natural scale to go with it.', eg: 'm7 → Dorian. 7 → Mixolydian. maj7 → Ionian or Lydian. m7♭5 → Locrian.' },
          { t: 'One key, many modes', d: 'In a ii–V–I every chord can use the notes of the key. The modes only change which note feels like home.', eg: 'Dm7, G7 and Cmaj7 in C all use the white keys.' },
          { t: 'Function first', d: 'Stress the 3rd and 7th; use the other scale notes to connect them.', eg: 'Over G7, aim for B and F and pass through A, C and E.' }
        ],
        more: {
          deeper: 'When G7 resolves to a minor chord, its scale is often altered with ♭9 or ♭13 to match the minor key. The Jazz Lab band shows the suggested scale and guide tones for each chord.',
          mistakes: ['Playing modes as up-and-down scales. Fix: pick two or three notes from the scale and make a phrase.']
        },
        ex: [
          { t: 'Scale for each chord', d: 'D Dorian over Dm7, G Mixolydian over G7, C Lydian over Cmaj7.', play: 'D4 E4 F4 G4 A4 B4 C5 D5 G4 A4 B4 C5 D5 E5 F5 G5 C5 D5 E5 F#5 G5 A5 B5 C6', bpm: 180 }
        ],
        check: ['I know which scale suits each chord type', 'I can play D Dorian, G Mixolydian and C Lydian', 'I can hear the difference'],
        links: { theory: 'modes', ear: 'scales', jazz: 'band', preset: 'ii-v-i' },
        widgets: [['scaleExplorer', { root: 'D', scale: 'dorian' }]]
      },
      {
        id: '7.4', title: 'Bebop language: approach notes and enclosures', mins: 40,
        goals: ['Use chromatic approach notes', 'Play an enclosure', 'Use the bebop dominant scale'],
        warm: 'Mode scales over ii–V–I.',
        why: 'Approach notes and enclosures are the vocabulary of bebop. They add chromatic colour while still landing clearly on chord tones.',
        chunks: [
          { t: 'Approach notes', d: 'Play a note one half step above or below a chord tone just before it.', eg: 'D♯ to E, or F to E.' },
          { t: 'Enclosures', d: 'Surround the target: one note above (often from the scale), one below (often chromatic), then the target.', eg: 'To E: F, D♯, E.' },
          { t: 'Bebop dominant scale', d: 'Add a passing note between the ♭7 and the root. Played down from the root in eighths, chord tones fall on the beats.', eg: 'G F♯ F E D C B A: G, F, D and B land on beats 1 to 4.' },
          { t: 'Use them sparingly', d: 'Learn each device in one key, then try it over ii–V–I. Two or three in a phrase is plenty.', eg: 'One enclosure into the 3rd of Cmaj7 at the end of a line.' }
        ],
        more: {
          works: 'The extra passing note makes the scale eight notes long, so it fits evenly into a bar of eighth notes and keeps the chord tones on the strong beats.',
          mistakes: ['Landing the chromatic note on the beat. Fix: start the device so the target falls on the beat.']
        },
        ex: [
          { t: 'Enclosure to E', d: 'F above, D♯ below, then E.', play: 'F4:0.5 D#4:0.5 E4:2', bpm: 100 },
          { t: 'G bebop dominant, descending', d: 'Chord tones G F D B land on the beats.', play: 'G4:0.5 F#4:0.5 F4:0.5 E4:0.5 D4:0.5 C4:0.5 B3:0.5 A3:0.5 G3:2', bpm: 130 }
        ],
        check: ['I can play enclosures to any chord tone', 'I know the bebop dominant scale in C and F', 'I use them sparingly'],
        links: { theory: 'modes', jazz: 'band', preset: 'ii-v-i' }
      },
      {
        id: '7.5', title: 'Motifs, space and form', mins: 40,
        goals: ['Develop a short idea in five ways', 'Play fewer notes with more meaning', 'Know where you are in the form'],
        warm: 'Improvise on the blues for two choruses.',
        why: 'A good solo tells a story. Developing one idea, leaving space and keeping the form in your head make that story clear.',
        chunks: [
          { t: 'Develop a motif', d: 'Repeat a short idea, then change it: move it up or down, change the rhythm, turn it upside down or cut it short.', eg: 'E G A, then F A B (moved up), then E G A with a new rhythm.' },
          { t: 'Space', d: 'Rests are half the music. Leave at least a beat or two between phrases.', eg: 'Two bars of playing, then one bar of rest.' },
          { t: 'Vary the start', d: 'Begin phrases on different beats, including the "and".', eg: 'Start one phrase on beat 1, the next on the "and" of 2.' },
          { t: 'Keep the form', d: 'Hear the chord changes in your head as you play. If you get lost, play the root or 3rd until you find your place.', eg: 'In a blues, listen for the IV7 in bar 5.' }
        ],
        more: {
          works: 'Listeners remember repeated ideas. When a motif returns changed, they hear the link, so the solo sounds composed rather than random.',
          mistakes: ['Playing without stopping. Fix: sing your phrases; you have to breathe, so rests appear naturally.']
        },
        ex: [],
        check: ['I can develop a motif five ways', 'I played a chorus with rests', 'I never lost the form'],
        links: { jazz: 'compose' }
      },
      {
        id: '7.6', title: 'Learning from records: transcription', mins: 40,
        goals: ['Transcribe a two-bar phrase by ear', 'Write it as notes or degrees', 'Play it in three keys'],
        warm: 'Interval ear training: five minutes.',
        why: 'Transcribing is the fastest way to build vocabulary. Copying a phrase from a record teaches you the notes, the rhythm and the feel at once.',
        chunks: [
          { t: 'Pick a short phrase', d: 'Choose two bars from a recording you love.', eg: 'A two-bar ending from a solo you can already hum.' },
          { t: 'Slow, sing, find', d: 'Slow it down in playback software, sing it, find the first note, then work out the rest by ear.', eg: 'Loop the phrase at half speed until you can sing it in tune.' },
          { t: 'Write it as degrees', d: 'Write the notes as scale degrees so you can move the phrase to any key.', eg: '3 5 ♭7 9 over a dominant chord.' },
          { t: 'Make it yours', d: 'Play it in C, F and B♭. Then change a note, the rhythm or the ending.', eg: 'Keep the rhythm, change the last note to the root.' }
        ],
        more: {
          example: 'Use the notes box on this page to log each phrase you transcribe, the record it came from and what you learned.',
          mistakes: ['Choosing a phrase that is too long or fast. Fix: two bars, slowed down, is enough.']
        },
        ex: [],
        check: ['I transcribed a phrase', 'I can play it in three keys', 'I used one idea in my own solo'],
        links: { ear: 'echo' }
      }
    ]
  },
  {
    id: 8, title: 'Composition & Arranging', weeks: 'Weeks 41–52', level: 'Advanced', advanced: true,
    blurb: 'Write melodies from motifs, harmonize and reharmonize them, choose a form and finish a tune you can play and solo over.',
    lessons: [
      {
        id: '8.1', title: 'Writing a melody: motif to phrase', mins: 40,
        goals: ['Invent a two- to four-note motif', 'Extend it to a 4-bar phrase', 'Write question and answer phrases'],
        warm: 'Improvise over a chord loop for five minutes.',
        why: 'A melody people remember is built from a small idea used well. Starting from a motif gives your tune a shape you can develop instead of a blank page.',
        chunks: [
          { t: 'Start with rhythm', d: 'A strong motif usually has a clear rhythm first. Pick two to four notes and a shape: up, down, a leap or a step.', eg: 'Short-short-long: E G A, with A held for two beats.' },
          { t: 'Repeat and change', d: 'Play the motif again with one change: a new pitch, a new rhythm or a new direction.', eg: 'E G A, then F A B, then E G A with the last note cut short.' },
          { t: 'Question and answer', d: 'A four-bar phrase can end away from home, like a question. The next four bars answer by ending on the tonic.', eg: 'Phrase 1 ends on D over G7. Phrase 2 ends on C over Cmaj7.' },
          { t: 'Save the high point', d: 'Keep the highest note for one important moment, usually near the end of the second phrase.', eg: 'Reach the top A once, in bar 6, then fall back to C.' }
        ],
        more: {
          example: 'Use the Motif Lab to generate and transform ideas. Do not keep the first result; edit it until you can sing it.',
          mistakes: ['Writing a new idea every bar. Fix: one motif, changed a little each time, is easier to remember.']
        },
        ex: [],
        check: ['I wrote a motif I can sing', 'I wrote a question-and-answer phrase', 'I used a transformation'],
        links: { jazz: 'compose' }
      },
      {
        id: '8.2', title: 'Harmonizing a melody', mins: 40,
        goals: ['Pick chords that fit melody notes', 'Control the harmonic rhythm', 'End phrases with a cadence'],
        warm: 'ii–V–I in your three best keys.',
        why: 'Choosing your own chords turns a tune into a piece. A few simple rules let you harmonize any melody so it sounds intentional.',
        chunks: [
          { t: 'Melody note in the chord', d: 'On each strong beat, pick a chord that contains the melody note as a chord tone or an extension.', eg: 'Melody E: Cmaj7 (3rd), Am7 (5th) or Dm9 (9th).' },
          { t: 'Harmonic rhythm', d: 'Change chords once or twice a bar. Faster changes sound busy; slower ones sound calm.', eg: 'One chord per bar in the A section, two per bar at the cadence.' },
          { t: 'End with a cadence', d: 'Close phrases with ii–V–I or V–I. Swap the I for vi to delay the ending (a deceptive cadence).', eg: 'Dm7 G7 Cmaj7 to finish; Dm7 G7 Am7 to keep going.' },
          { t: 'Test the chords alone', d: 'Play only the chords. If they sound like a song without the melody, the progression is working.', eg: 'Loop the eight bars of chords in the Jazz Lab band.' }
        ],
        more: {
          works: 'A smooth bass line ties the choices together. When two chords both fit a note, pick the one whose root moves by a fourth or a step from the last.',
          mistakes: ['Choosing a chord for every melody note. Fix: harmonize strong beats only and let passing notes pass.']
        },
        ex: [],
        check: ['I harmonized a 4-bar melody', 'I used a ii–V–I cadence', 'The chords work alone'],
        links: { theory: 'diatonic', jazz: 'compose' }
      },
      {
        id: '8.3', title: 'Reharmonization', mins: 40,
        goals: ['Use secondary dominants', 'Use the tritone substitution and related ii chords', 'Borrow chords from the parallel minor'],
        warm: 'Play a standard progression, then change one chord.',
        why: 'Reharmonization gives an old melody new colour. Each technique here is a small change you can hear and keep or undo.',
        chunks: [
          { t: 'Secondary dominants', d: 'A secondary dominant is the V7 of a chord other than I. Put it just before its target.', eg: 'In C, A7 is V7 of Dm7: Cmaj7 A7 Dm7 G7.' },
          { t: 'Related ii chords', d: 'Put the m7 chord a fifth above any dominant’s root in front of it, so the dominant becomes its own little ii–V.', eg: 'A7’s related ii is Em7: Cmaj7 Em7 A7 Dm7 G7.' },
          { t: 'Tritone substitution', d: 'Swap V7 for the dominant a tritone away, ♭II7. The bass then falls by half steps.', eg: 'Dm7 D♭7 Cmaj7 instead of Dm7 G7 Cmaj7.' },
          { t: 'Borrowed chords', d: 'Modal interchange borrows chords from the parallel minor. ♭VII7 after iv works as a backdoor dominant into I.', eg: 'Fm7 for Fmaj7, Dm7♭5 for Dm7, or Fm7 B♭7 Cmaj7.' },
          { t: 'One change per phrase', d: 'Change one chord at a time and listen. Keep only the changes you can hear as improvements.', eg: 'Try A7 in bar 2 first; add D♭7 later if the A7 works.' }
        ],
        more: {
          works: 'Each substitute keeps a strong pull to the next chord. A7 leads to Dm7 just as G7 leads to C, and D♭7 shares G7’s guide tones, B and F.',
          mistakes: ['Reharmonizing every bar until the tune disappears. Fix: check that the melody note still fits each new chord.']
        },
        ex: [
          { t: 'Cmaj7 A7 Dm7 G7', d: 'The turnaround with a secondary dominant.', play: 'C4+E4+G4+B4:2 A3+C#4+E4+G4:2 D4+F4+A4+C5:2 G3+B3+D4+F4:2', bpm: 90 }
        ],
        check: ['I used a secondary dominant', 'I used the tritone sub', 'I can explain each change'],
        links: { theory: 'substitution', jazz: 'band', preset: 'turnaround' }
      },
      {
        id: '8.4', title: 'Song forms and lead sheets', mins: 35,
        goals: ['Know 12-bar, AABA and ABAC forms', 'Write a lead sheet', 'Choose a form for your tune'],
        warm: 'Play the blues and a rhythm-changes A section.',
        why: 'Form is the map of a tune. Knowing the common forms helps you learn standards faster and gives your own tunes a clear shape.',
        chunks: [
          { t: 'The common forms', d: 'The 12-bar blues, the 32-bar AABA and the 32-bar ABAC cover most standards. A section is usually 8 bars, though 4 and 16 are common.', eg: 'AABA: A (8), A (8), B (8, the bridge), A (8).' },
          { t: 'The bridge', d: 'In AABA the B section contrasts with the A: a new key area, a new rhythm or a new range.', eg: 'A sections in C, bridge starting on E7 heading to Am.' },
          { t: 'What a lead sheet holds', d: 'Title, key, tempo or feel, melody, chord symbols and repeat signs, with clear bar lines and labelled sections.', eg: '"Medium swing, key of F, AABA" at the top, A and B marked above the staff.' },
          { t: 'Choose a form', d: 'Match the form to the tune. Blues suits a short riff; AABA suits a melody with a contrasting middle.', eg: 'A four-bar riff repeated three times fits a 12-bar blues.' }
        ],
        more: {
          example: 'The Lead Sheet Builder lets you type the chords bar by bar and play them back with the band.',
          mistakes: ['Losing your place in the bridge. Fix: count sections, not bars: "A, A, bridge, A".']
        },
        ex: [],
        check: ['I know the structure of AABA', 'I filled in a lead sheet', 'I chose a form'],
        links: { theory: 'forms', jazz: 'compose' }
      },
      {
        id: '8.5', title: 'Capstone: write, arrange and perform', mins: 60,
        goals: ['Finish an original tune', 'Arrange an intro, head, solo and ending', 'Record your performance'],
        warm: 'Play your own tune slowly through twice.',
        why: 'Finishing one complete tune teaches more than starting ten. This capstone pulls together everything from the jazz track into one performance.',
        chunks: [
          { t: 'Write the tune', d: 'Choose a form and key. Write an 8-bar A section from a motif, then a contrasting B section.', eg: 'AABA in F: motif in bar 1, bridge moving to B♭.' },
          { t: 'Harmonize and reharmonize', d: 'Harmonize the melody, try one or two reharmonizations, then write the lead sheet.', eg: 'Add a secondary dominant before the bridge.' },
          { t: 'Plan the performance', d: 'Intro (4 bars), head, two choruses of your own solo, head out and a short ending. Practise each part on its own.', eg: 'Intro: the last four bars of the tune as a vamp.' },
          { t: 'Record and finish', d: 'Record a complete take, listen back and make one improvement. Then call it done.', eg: 'Fix one thing, such as a rushed bridge, and record again.' }
        ],
        more: {
          jazz: 'Most jazz performances follow this same plan: head, solos, head. Once your own tune works this way, you can play any standard the same way.',
          mistakes: ['Polishing forever. Fix: set a date, record the take and start the next tune.']
        },
        ex: [],
        check: ['The tune has a title, key and lead sheet', 'I can play head and solo', 'I recorded a complete take'],
        links: { jazz: 'compose' }
      }
    ]
  }
];

// The stages for the current instrument: guitar has its own course (PP.GSTAGES, data-guitar-lessons.js).
PP.stages = function () {
  const g = PP.shell && PP.shell.instrument && PP.shell.instrument() === 'guitar' && PP.GSTAGES && PP.GSTAGES.length;
  return g ? PP.GSTAGES : PP.STAGES;
};

PP.allLessons = function () {
  const out = [];
  PP.stages().forEach(function (s) { s.lessons.forEach(function (l) { l.stage = s; out.push(l); }); });
  return out;
};
