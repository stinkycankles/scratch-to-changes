/* data-guitar-lessons.js: the guitar course (standard tuning E A D G B E). Stage ids are numbers, lesson ids start with g
   (g1.1) so they never collide with piano progress. Play strings use the guitar syntax from music.js:
   S/F = string/fret (6 = low E, 1 = high E), NAME@S, h p s b bh r v after a note, !pm !lr !st !ar flags, + for chords.
   Chunks may carry an optional `play` string, shown as a small notation/tab example with a play button.
   Stages 1-4 are the fast-track (skim or skip, nothing is locked); stages 5-8 are the theory and jazz track. */
window.PP = window.PP || {};
PP.GSTAGES = PP.GSTAGES || [];
PP.GSTAGES.push(
  {
    id: 1, title: 'First Contact', weeks: 'Weeks 1–2', level: 'Beginner',
    blurb: 'Learn the neck as a map, then learn to read tab and standard notation so every later page makes sense.',
    lessons: [
      {
        id: 'g1.1', title: 'The fretboard map', mins: 20,
        goals: ['Name the six open strings', 'Count frets to find any note on the low E and A strings', 'Use the octave shape to find the same note elsewhere'],
        warm: 'Hold the guitar in a comfortable playing position. Pluck each open string slowly, low to high, and say its name as it rings.',
        why: 'Every chord, scale and solo is a shape on the neck. If you know where the notes are, you can learn any of them without a diagram.',
        chunks: [
          { t: 'Six strings, six names', d: 'From the thickest string to the thinnest the open strings are E A D G B E. String numbers go the other way: string 1 is the thin high E, string 6 is the thick low E.', eg: 'Say it as you play: Eddie Ate Dynamite, Good Bye Eddie.', play: '6/0 5/0 4/0 3/0 2/0 1/0' },
          { t: 'A fret is a half step', d: 'Each fret raises the pitch by one half step, the smallest step between notes. Starting on an open string, count frets up the alphabet: the notes without a black key between them (E to F, B to C) are one fret apart; all others are two.', eg: 'On the low E string: open E, fret 1 F, fret 3 G, fret 5 A, fret 7 B, fret 8 C, fret 10 D, fret 12 E.', play: '6/0 6/1 6/3 6/5 6/7 6/8 6/10 6/12' },
          { t: 'Fret 12 is the octave', d: 'At the twelfth fret every string repeats its open note one octave higher. The dots on the neck at 3, 5, 7, 9 and 12 (two dots) are there to help you count.', eg: 'Open low E and fret 12 on the same string are both E, an octave apart.', play: '6/0 6/12' },
          { t: 'The fifth-fret rule', d: 'Fret 5 on a string is the same note as the next open string up, with one exception: between the G and B strings it is fret 4. This is why you can tune the guitar by ear.', eg: 'Low E fret 5 is A, the open A string. A fret 5 is D. D fret 5 is G. G fret 4 is B. B fret 5 is E.', play: '6/5 5/0 5/5 4/0 4/5 3/0 3/4 2/0 2/5 1/0' },
          { t: 'Same note, many places', d: 'The same pitch can be played in several places on the neck. Middle E (open high E) is also fret 5 of the B string and fret 9 of the G string. Which place you choose depends on what comes next.', eg: 'Play E4 three ways and hear that they match.', play: '1/0 2/5 3/9' }
        ],
        more: {
          deeper: 'Notes on the neck repeat in a pattern. Once you know the low E string and the A string, any note on the D string is the same as the note two strings above it plus two frets, and so on. Knowing the low E and A strings cold gives you the root of nearly every barre chord and movable shape.',
          works: 'Frets are spaced so each is a half step: a ratio of about 1.059 between neighbouring frets. That equal spacing is why a shape keeps its sound when you slide it up the neck.',
          example: 'Find every C on the neck: fret 8 on the low E string, fret 3 on the A string, fret 10 on the D string, fret 1 on the B string. Then open string note names like E, B and G are easy to hear against them.',
          mistakes: ['Counting frets from the headstock without looking at the dots. Fix: use the dots as landmarks and count from the nearest one.', 'Forgetting the G to B exception. Fix: practise the fifth-fret rule from the low E up one string at a time, slowly.'],
          jazz: 'Jazz players treat each note as a position in a shape, but they still need to know note names cold: chord symbols name notes, and the neck is the only place you can find them.'
        },
        ex: [
          { t: 'Open strings', d: 'Pluck each open string from low to high and say its name out loud.', play: '6/0 5/0 4/0 3/0 2/0 1/0', bpm: 70 },
          { t: 'Walk the low E string', d: 'Play the natural notes on string 6 from open E to fret 12. Say each name.', play: '6/0 6/1 6/3 6/5 6/7 6/8 6/10 6/12', bpm: 80 },
          { t: 'Walk the A string', d: 'Same idea one string up: A B C D E F G A.', play: '5/0 5/2 5/3 5/5 5/7 5/8 5/10 5/12', bpm: 80 },
          { t: 'Every fret in order', d: 'Play every fret from open to fret 5 on the low E string. This is a chromatic run, one half step each.', play: '6/0 6/1 6/2 6/3 6/4 6/5', bpm: 90 }
        ],
        check: ['I can name all six open strings from low to high', 'I can find any natural note on the low E string', 'I know fret 12 is the octave'],
        links: { theory: 'notes', ear: 'direction' }
      },
      {
        id: 'g1.2', title: 'How to read tab', mins: 15,
        goals: ['Read the six lines of tab', 'Read stacked numbers as chords', 'Recognise hammer-on, pull-off, slide, bend, vibrato, palm mute and let ring'],
        warm: 'Pick any three notes on the neck and write them down as tab: six lines, a number on the right line for each note.',
        why: 'Most guitar music online is tab. It tells you where to put your fingers right now, which is exactly what you need when a note can live in several places.',
        chunks: [
          { t: 'Six lines, six strings', d: 'Tab has six horizontal lines, one per string. The top line is the thin high E and the bottom line is the thick low E, so it looks like the neck seen from above.', eg: 'The bottom line is string 6. A number on it means play string 6.', play: '6/0 5/0 4/0 3/0 2/0 1/0' },
          { t: 'Numbers are frets', d: 'The number says which fret to press. 0 means open string. It never says which finger, only where.', eg: 'A 3 on the A string line means fret 3 of the A string, which is C.', play: '5/0 5/1 5/2 5/3' },
          { t: 'Left to right is time', d: 'Read from left to right, one column at a time. Numbers stacked in the same column are played together, like a chord.', eg: 'Three numbers stacked in one column: play all three strings at once.', play: '5/3+4/2+3/0:2' },
          { t: 'The common symbols', d: 'h is a hammer-on (tap the next fret down hard with no pick). p is a pull-off. A slash / or \\ is a slide up or down. b is a bend and r is a release. A wavy line is vibrato. P.M. means palm mute and a bracket marked let ring tells you to keep notes sounding.', eg: 'A hammer-on from 5 to 7: pluck 5, then hammer 7.', play: '5/5h:0.5 5/7:0.5 5/7p:0.5 5/5:0.5 5/5s:0.5 5/7:0.5 3/7b:1' },
          { t: 'Tab has no rhythm', d: 'Plain tab does not say how long each note lasts. Rhythm comes from the notation above the tab, from a recording, or from your ear. When tab does have stems and flags below the numbers, those show the rhythm.', eg: 'Listen to the same three notes played at different lengths: the tab would look the same.', play: '5/0:1 5/2:0.5 5/3:0.5 5/5:2' }
        ],
        more: {
          deeper: 'Tab was invented for lute, long before guitar. It is a position map, not a pitch map, so a good tab reader still learns to hear what the numbers should sound like.',
          works: 'Because every note is bound to a string and fret, tab removes the question of where to play it. That is why it is fast for beginners and why jazz players still read notation when the position is up to them.',
          example: 'A chord such as Am can be written as 0 1 2 2 0 on strings 1 to 5, stacked, with the low E string unplayed.',
          mistakes: ['Reading the top line as the lowest string. Fix: remember that tab shows the neck from the player\'s view, so the thin string is on top.', 'Playing every number for the same length. Fix: use the recording or the notation to get the rhythm.'],
          jazz: 'Jazz charts rarely use tab: chord symbols plus melody in notation keep options open. Learning tab first still helps you read transcriptions and lessons.'
        },
        ex: [
          { t: 'Single notes in tab', d: 'Read these frets one at a time, left to right: string 5 fret 0, 2, 3, 5. Name each note.', play: '5/0 5/2 5/3 5/5', bpm: 80 },
          { t: 'Stacked numbers', d: 'A column of numbers is a chord. Play E minor: strings 5, 4 at fret 2, the rest open, strummed down.', play: '6/0+5/2+4/2+3/0+2/0+1/0:3', bpm: 60 },
          { t: 'Hammer-on and pull-off', d: 'Pluck once, then hammer on with the fretting finger. Pull off to go back.', play: '4/2h:0.5 4/4:0.5 4/4p:0.5 4/2:0.5 4/2:2', bpm: 80 },
          { t: 'Slide and bend', d: 'Slide from fret 5 to fret 7, then bend the G string at fret 7 up a full step.', play: '5/5s:0.5 5/7:0.5 3/7b:2', bpm: 80 }
        ],
        check: ['I can read a line of single notes in tab', 'I know stacked numbers play together', 'I can tell a hammer-on from a slide in tab'],
        links: { theory: 'notes' }
      },
      {
        id: 'g1.3', title: 'Reading notation on guitar', mins: 20,
        goals: ['Place the open strings on the staff', 'Read first position (frets 0 to 4)', 'Know that guitar sounds an octave lower than written'],
        warm: 'Open your book or this lesson to a line of treble clef notes. Say the letter names of the lines (E G B D F) and spaces (F A C E) out loud.',
        why: 'Notation shows pitch and rhythm exactly. Jazz charts, lead sheets and classical guitar all use it, and knowing it lets you play with other musicians.',
        chunks: [
          { t: 'Treble clef, an octave higher', d: 'Guitar music is written in the treble clef, but it sounds an octave lower than written. The renderer shows the written staff; the sound is the real pitch.', eg: 'The open high E string is written as E on the first space, but it sounds as E4. The open low E is written at the bottom ledger lines and sounds E2.', play: '1/0 6/0' },
          { t: 'Where the open strings sit', d: 'In written notation, the open strings E A D G B E sit on: the first space, the second ledger line below, the third, the fourth and the second line. You can learn them as a map: E4 first space, B3 second line, G3 below it, D3 and A2 and E2 on ledger lines below.', eg: 'Notice the open strings climb the staff as string numbers drop.', play: '6/0 5/0 4/0 3/0 2/0 1/0' },
          { t: 'First position', d: 'First position means your fingers cover frets 1 to 4 and you also use open strings. Most beginner music lives here: it is the natural place to start reading.', eg: 'A scale of E F G A B C D E across the first position.', play: '1/0 1/1 1/3 2/0 2/1 2/3 3/0 3/2' },
          { t: 'Ledger lines', d: 'Notes that fall above or below the staff get short extra lines called ledger lines. The low E, A and D strings and their first frets live mostly on ledger lines below the staff.', eg: 'Low E written on the second ledger line below.', play: '6/0 6/1 6/3 5/0' },
          { t: 'Sharps, flats and keys', d: 'A sharp raises a note one fret, a flat lowers it one. Accidentals last for the rest of the bar. A key signature at the start puts sharps or flats on every matching note for the whole piece.', eg: 'F sharp is one fret above F; B flat is one fret below B.', play: '1/1 1/2 2/0 2/1' }
        ],
        more: {
          deeper: 'The same pitch can be played in several places on the neck, which notation does not say. That is why tab exists, and why a reader chooses a position for each phrase: stay near one fret region and move only when you have to.',
          works: 'Guitar is a transposing instrument. Writing it an octave higher keeps most of the notes on the staff instead of far below it, which is easier to read.',
          example: 'Open string names against the staff: E2 below the staff, A2, D3, then G3 one line below, B3 on the second line, E4 on the first space.',
          mistakes: ['Thinking the written note is the sounding note. Fix: remember it sounds an octave lower.', 'Reading every note as if it lived at its lowest fret. Fix: look at the nearby notes and choose a position.'],
          jazz: 'Lead sheets give the melody in notation and chord symbols above it. You choose the voicings and where on the neck to play them.'
        },
        ex: [
          { t: 'First position natural notes', d: 'Play E F G on the high E string, then A B C on the B string. Read the staff, not the tab.', play: '1/0 1/1 1/3 2/0 2/1 2/3', bpm: 70 },
          { t: 'Ledger lines', d: 'Play the three low strings open and then fret 1 on each. Notice they sit below the staff.', play: '6/0 6/1 5/0 5/1 4/0 4/1', bpm: 70 },
          { t: 'Sharps and flats', d: 'A short run using accidentals: F, F sharp, G, B flat, B.', play: 'F4 F#4 G4 Bb3 B3', bpm: 80 },
          { t: 'Octave check', d: 'Play the open high E and the open low E. They are two octaves apart in sound.', play: '1/0 6/0', bpm: 60 }
        ],
        check: ['I can read notes in first position on the staff', 'I know guitar sounds an octave lower than written', 'I can name the open strings on the staff'],
        links: { theory: 'notes', ear: 'direction' }
      },
      {
        id: 'g1.4', title: 'Notation, tab and chord diagrams together', mins: 15,
        goals: ['Read the same phrase as notation, tab and fretboard', 'Read a chord diagram and a chord symbol', 'Read a simple lead sheet with rhythm slashes'],
        warm: 'Switch the example toggle between Notation, Tab and Both and see the same notes shown three ways.',
        why: 'Real music mixes all three. You will see a chord symbol above the staff, a melody in notation, a tab under it and a diagram for the shape you need.',
        chunks: [
          { t: 'One phrase, three views', d: 'Notation gives rhythm and pitch. Tab gives string and fret. The fretboard shows where those fingers sit. A good reader checks all three.', eg: 'Try the toggle on the example below: Notation, Tab or Both.', play: '5/3:1 4/0:1 4/2:1 4/3:1 3/0:2' },
          { t: 'Chord diagrams', d: 'A chord diagram is a small picture of the neck seen face on: six vertical lines are the strings, horizontal lines are the frets. Dots show where to press, an O above a string means play it open and an X means do not play it.', eg: 'Am: open A and high E strings, dots at fret 1 on B, fret 2 on D and G.', play: '5/0+4/2+3/2+2/1+1/0!st:2' },
          { t: 'Chord symbols', d: 'A letter above the staff names a chord. Am is A minor, Dm is D minor, E7 is E dominant seventh. The symbol tells you which chord; you decide how to voice and where on the neck.', eg: 'Am Dm E7 Am is a common four-chord turn.', play: '5/0+4/2+3/2+2/1+1/0!st:2 4/0+3/2+2/3+1/1!st:2 6/0+5/2+4/0+3/1+2/0+1/0!st:2 5/0+4/2+3/2+2/1+1/0!st:4' },
          { t: 'Rhythm slashes', d: 'A slash on each beat under a chord symbol means keep strumming the chord in the written rhythm. When slashes have stems and flags, those show the rhythm.', eg: 'Four slashes in a bar means play a chord on every beat.', play: '5/0+4/2+3/2+2/1+1/0!st:1 5/0+4/2+3/2+2/1+1/0!st:1 5/0+4/2+3/2+2/1+1/0!st:1 5/0+4/2+3/2+2/1+1/0!st:1' }
        ],
        more: {
          deeper: 'A jazz lead sheet is one staff with the melody and chord symbols above. You read the melody, hear the chords, and choose a voicing and a position. That choice is the guitarist\'s craft.',
          works: 'Chord symbols are shorthand so a band can play the same song in different voicings. A shell voicing, a full barre chord and a three-string voicing can all be a C major seventh.',
          example: 'Cmaj7 Am7 Dm7 G7 is the same four chords in tab, as diagrams and as symbols: any of the three should lead you to the same sound.',
          mistakes: ['Trying to read the whole page at once. Fix: read one bar ahead, not one note.', 'Ignoring the rhythm on a chord chart. Fix: tap the rhythm first, then add the chord.'],
          jazz: 'In jazz you rarely get a diagram. You get a symbol and are expected to know a handful of voicings for each chord quality in several places on the neck.'
        },
        ex: [
          { t: 'Phrase on the A and D strings', d: 'Play C D E F G across the A and D strings. Look at the notation, then the tab, then the fretboard.', play: '5/3:1 4/0:1 4/2:1 4/3:1 3/0:2', bpm: 80 },
          { t: 'Am, Dm, E7, Am', d: 'Strum each chord once per bar, listening for the change. Look at the diagram, then the symbol.', play: '5/0+4/2+3/2+2/1+1/0!st:4 4/0+3/2+2/3+1/1!st:4 6/0+5/2+4/0+3/1+2/0+1/0!st:4 5/0+4/2+3/2+2/1+1/0!st:4', bpm: 80 }
        ],
        check: ['I can read a chord diagram', 'I know what a chord symbol and a rhythm slash mean', 'I can follow a phrase in notation and tab at the same time'],
        links: { theory: 'notes' }
      }
    ]
  }
);

/* Stage 2: open chords. Shapes are written once as string/fret stacks and reused in the play strings. */
(function () {
  const SH = {
    Em: '6/0+5/2+4/2+3/0+2/0+1/0', Am: '5/0+4/2+3/2+2/1+1/0', E: '6/0+5/2+4/2+3/1+2/0+1/0',
    A: '5/0+4/2+3/2+2/2+1/0', D: '4/0+3/2+2/3+1/2', C: '5/3+4/2+3/0+2/1+1/0', G: '6/3+5/2+4/0+3/0+2/0+1/3',
    Dm: '4/0+3/2+2/3+1/1', E7: '6/0+5/2+4/0+3/1+2/0+1/0', A7: '5/0+4/2+3/0+2/2+1/0', D7: '4/0+3/2+2/1+1/2',
    G7: '6/3+5/2+4/0+3/0+2/0+1/1', B7: '5/2+4/1+3/2+2/0+1/2', Cmaj7: '5/3+4/2+3/0+2/0+1/0',
    Am7: '5/0+4/2+3/0+2/1+1/0', Dm7: '4/0+3/2+2/1+1/1', Em7: '6/0+5/2+4/0+3/0+2/0+1/0', Fmaj7: '4/3+3/2+2/1+1/0'
  };
  // seq('Em:2 Am:2') makes one strummed event per chord
  const seq = (s) => s.trim().split(/\s+/).map((t) => { const p = t.split(':'); return SH[p[0]] + '!st:' + (p[1] || 4); }).join(' ');
  // pick('Em') plays the chord one string at a time, low to high, so each string can be checked
  const pick = (n) => SH[n].split('+').map((x) => x + ':0.5').join(' ');
  const blues = 'A7:4 A7:4 A7:4 A7:4 D7:4 D7:4 A7:4 A7:4 E7:4 D7:4 A7:4 E7:4';

  PP.GSTAGES.push({
    id: 2, title: 'Open Chords', weeks: 'Weeks 3–5', level: 'Beginner',
    blurb: 'The first chords every guitarist uses, how to make them ring clean, and how to change between them in time.',
    lessons: [
      {
        id: 'g2.1', title: 'Em and Am: your first chords', mins: 20,
        goals: ['Fret Em and Am so every string rings', 'Strum only the strings the chord uses', 'Change between Em and Am in time'],
        warm: 'Shake out your hands, then press one finger at the second fret of the A string and pluck it. Aim for a clear note with no buzz.',
        why: 'Em and Am each need only two or three fingers, so you can focus on the hard part: pressing near the fret and keeping the other strings clear.',
        chunks: [
          { t: 'Press just behind the fret', d: 'Place the tip of your finger right behind the fret wire, not on top of it and not in the middle of the gap. You need much less pressure than you think. Arch the finger so it does not touch the string next door.', eg: 'Pluck each string of Em one at a time and fix any that buzz or sound dead.', play: pick('Em') },
          { t: 'Em: two fingers', d: 'Middle finger on the A string, second fret. Ring finger on the D string, second fret. All six strings ring, so strum from the low E to the high E.', eg: 'Em has the notes E, G and B. It is a minor chord: dark and calm.', play: SH.Em + '!st:4' },
          { t: 'Am: three fingers', d: 'Index on the B string, first fret. Middle on the D string, second fret. Ring on the G string, second fret. Leave the low E string out: start your strum on the A string.', eg: 'Am has the notes A, C and E.', play: SH.Am + '!st:4' },
          { t: 'Change with one bar of rest', d: 'Play four strums of Em, lift both fingers together, then place the Am shape in one move. Do not hunt for each finger. Keep the beat even, and pause between chords at first if you need to.', eg: 'Em for a bar, Am for a bar, round and round.', play: seq('Em:4 Am:4 Em:4 Am:4') }
        ],
        more: {
          deeper: 'Em and Am are neighbours. The two fingers of Em on the D and G strings move over together into Am, and the index finger joins on the B string. Seeing chords as shapes that move as a unit is how changes get faster.',
          works: 'A chord rings when each fretted string is pressed just behind its fret and no finger touches a neighbouring string. Light pressure close to the fret gives a clean tone with less effort than pressing hard in the middle.',
          example: 'Play Em, then Am, and listen for what stays the same: the open high E string rings in both, and E is the root of one and the fifth of the other.',
          mistakes: ['Flat fingers that mute the next string. Fix: arch the fingers and press with the tips.', 'Strumming all six strings of Am. Fix: start on the A string and let the low E go silent.', 'Pressing hard and tensing the wrist. Fix: lighten up until the note just begins to buzz, then add a touch more.'],
          jazz: 'Em and Am become Em7 and Am7 by lifting one finger, so these two shapes are already the start of your jazz voicings.'
        },
        ex: [
          { t: 'Em one string at a time', d: 'Pick each string of Em low to high. Fix any buzz before you strum.', play: pick('Em'), bpm: 60 },
          { t: 'Am one string at a time', d: 'Pick the five strings of Am. Check that your index finger leaves the high E string free.', play: pick('Am'), bpm: 60 },
          { t: 'Em to Am, four beats each', d: 'Strum four times on each chord. Pause between if you need to.', play: seq('Em:4 Am:4 Em:4 Am:4'), bpm: 60 },
          { t: 'Em to Am, two beats each', d: 'Same changes, twice as often.', play: seq('Em:2 Am:2 Em:2 Am:2 Em:2 Am:2'), bpm: 60 }
        ],
        check: ['Every string rings in Em', 'I leave the low E string out of Am', 'I can change Em to Am once per bar without stopping the beat'],
        links: { theory: 'triads' }
      },
      {
        id: 'g2.2', title: 'The major chords: E, A, D, C, G', mins: 25,
        goals: ['Fret E, A, D, C and G', 'Know which strings to strum for each', 'Hear the difference between major and minor'],
        warm: 'Play Em, then Am, once each, and listen to the minor sound. This lesson adds its brighter opposite.',
        why: 'Major chords sound bright and settled. With E, A, D, C and G you can play thousands of songs and begin to hear how chords relate.',
        chunks: [
          { t: 'E and A', d: 'E is Em with your index finger added on the G string, first fret: that one finger turns minor into major. A puts three fingers side by side on the second fret of the D, G and B strings; strum from the A string.', eg: 'Play Em then E, and Am then A. Hear how one changed note brightens the chord.', play: SH.Em + '!st:2 ' + SH.E + '!st:2' },
          { t: 'D: four strings only', d: 'Strum from the open D string down. Index on the G string, second fret. Ring on the B string, third fret. Middle on the high E, second fret. The two low strings stay silent.', eg: 'D is a small triangle of fingers on the top three strings.', play: SH.D + '!st:4' },
          { t: 'C: a staircase', d: 'Ring finger on the A string, third fret. Middle on the D string, second fret. Index on the B string, first fret. The fingers step down one string at a time. Skip the low E.', eg: 'C has the notes C, E and G.', play: SH.C + '!st:4' },
          { t: 'G: a big stretch', d: 'A common fingering is middle on the low E, third fret; index on the A string, second fret; ring on the high E, third fret. All six strings ring. If the stretch is too wide, try ring on the low E and middle on the A string.', eg: 'G has the notes G, B and D.', play: SH.G + '!st:4' },
          { t: 'Sort by sound', d: 'Play E then Em, and A then Am. Major chords sound bright and open, minor chords darker. The difference is one note: the third of the chord moves down a half step.', eg: 'E has G sharp, Em has G natural.', play: SH.E + '!st:2 ' + SH.Em + '!st:2 ' + SH.A + '!st:2 ' + SH.Am + '!st:2' }
        ],
        more: {
          deeper: 'Open chords use open strings, so you cannot slide them up the neck. In stage 3 you will turn the E and A shapes into barre chords by using your first finger in place of the nut.',
          works: 'A major chord is a root, a major third (four half steps up) and a fifth (seven half steps up). A minor chord lowers the third by one half step. On the guitar that one note often means moving a single finger.',
          example: 'G, C, D and Em all belong to the key of G. Strum them in any order and the result sounds like one song.',
          mistakes: ['Strumming strings the chord does not use. Fix: aim the first strum at the right string.', 'Letting the thumb creep over the neck in C and G. Fix: keep the thumb behind the neck, near the middle.'],
          jazz: 'These open chords become jazz voicings once you add sevenths. Jazz guitarists often play only the middle three or four strings of a shape.'
        },
        ex: [
          { t: 'Em and E, Am and A', d: 'Strum one bar on each chord and listen to the minor to major shift.', play: seq('Em:4 E:4 Am:4 A:4'), bpm: 60 },
          { t: 'D, A, E, A', d: 'A common set of three chords. Change once per bar.', play: seq('D:4 A:4 E:4 A:4'), bpm: 60 },
          { t: 'C and G', d: 'Move between these two. Keep the ring finger as an anchor if it helps.', play: seq('C:4 G:4 C:4 G:4'), bpm: 60 },
          { t: 'One string at a time: G', d: 'Pick each string of G and fix any buzz or dead strings.', play: pick('G'), bpm: 60 }
        ],
        check: ['I can play E, A, D, C and G', 'I know which strings to leave out of D, C and A', 'I can hear the difference between major and minor'],
        links: { theory: 'triads', ear: 'triads' }
      },
      {
        id: 'g2.3', title: 'Seventh chords: E7, A7, D7, G7, B7', mins: 20,
        goals: ['Play the open dominant seventh chords', 'Hear the pull of a seventh chord toward its home chord', 'Play Dm7, Am7, Em7 and Cmaj7'],
        warm: 'Play E, then E7. Listen to the extra note that adds a little tension.',
        why: 'Seventh chords add colour, and they are the sound of blues and jazz. Dominant sevenths especially pull toward the next chord.',
        chunks: [
          { t: 'E7 and A7: lift a finger', d: 'To get E7 from E, lift your ring finger off the D string so it rings open. To get A7 from A, lift your ring finger off the G string. The note you free is the flat seventh.', eg: 'E7 has E, G sharp, B and D. The D is the seventh.', play: SH.E + '!st:2 ' + SH.E7 + '!st:2 ' + SH.A + '!st:2 ' + SH.A7 + '!st:2' },
          { t: 'D7 and G7', d: 'D7: index on the B string at the first fret, middle on the G string at the second fret, ring on the high E string at the second fret. G7 is G with the high E string fretted at the first fret instead of the third.', eg: 'Both have a flat seventh and a restless, leaning sound.', play: SH.D7 + '!st:2 ' + SH.G7 + '!st:2' },
          { t: 'B7: the odd one', d: 'Index on the D string, first fret. Middle on the A string, second fret. Ring on the G string, second fret. Little finger on the high E string, second fret. The B string rings open. B7 pulls strongly to E.', eg: 'B7 to E is one of the most common endings in folk and rock.', play: SH.B7 + '!st:2 ' + SH.E + '!st:2' },
          { t: 'Am7, Dm7, Em7 and Cmaj7', d: 'Am7 is Am with the ring finger lifted. Em7 is Em with the ring finger lifted. Cmaj7 is C with the index finger lifted. Dm7 is Dm with the little finger swapped for the index on the first fret of the B and high E strings.', eg: 'Cmaj7 sounds soft and dreamy.', play: SH.Am7 + '!st:2 ' + SH.Dm7 + '!st:2 ' + SH.Em7 + '!st:2 ' + SH.Cmaj7 + '!st:2' }
        ],
        more: {
          deeper: 'A dominant seventh is a major triad plus the flat seventh. The third and the flat seventh form a tritone, the most unstable interval in the key, and that tension wants to resolve.',
          works: 'In the key of G, D7 leads strongly back to G: its third (F sharp) pulls up to G, and its seventh (C) pulls down to B. The same pull drives every jazz ii-V-I.',
          example: 'Am7, D7, G is a ii-V-I in G, played entirely with open chords.',
          mistakes: ['Lifting a finger only part way so it mutes the string. Fix: lift it clear of the strings.', 'Treating a seventh chord as a new shape. Fix: build each from its triad and change one finger.'],
          jazz: 'Cmaj7, Dm7, Em7, Fmaj7, G7 and Am7 are the chords of C major with sevenths: the harmonised major scale most jazz standards are built on.'
        },
        ex: [
          { t: 'Major to seventh', d: 'Play E, then E7; A, then A7. Listen for the extra tension.', play: seq('E:2 E7:2 A:2 A7:2'), bpm: 60 },
          { t: 'Seventh to its home chord', d: 'Play each dominant seventh, then the chord it leads to.', play: seq('D7:4 G:4 B7:4 E:4'), bpm: 60 },
          { t: 'Em7, Am7, D7, G', d: 'A short path home. One chord per bar.', play: seq('Em7:4 Am7:4 D7:4 G:4'), bpm: 60 },
          { t: 'Dm7, G7, Cmaj7', d: 'The ii-V-I in open C. Slow, one chord per bar.', play: seq('Dm7:4 G7:4 Cmaj7:4 Cmaj7:4'), bpm: 60 }
        ],
        check: ['I can play E7, A7, D7, G7 and B7', 'I can play Am7, Dm7, Em7 and Cmaj7', 'I can hear a seventh chord lean toward the next chord'],
        links: { theory: 'seventh-chords', ear: 'sevenths' }
      },
      {
        id: 'g2.4', title: 'Chord changes and your first progressions', mins: 25,
        goals: ['Use anchor fingers and shape shortcuts to change faster', 'Play I IV V in G, C and A', 'Play a twelve-bar blues in A'],
        warm: 'Set a metronome to 60. Play Em and Am once per bar for one minute without stopping, even if a chord is incomplete.',
        why: 'Playing chords one at a time is only the start. Songs are progressions, and speed comes from small habits: look ahead, share fingers, keep time.',
        chunks: [
          { t: 'Look ahead, keep time', d: 'Keep the beat steady even if a chord is wrong. Your eyes and mind should already be on the next chord while you play the current one.', eg: 'A wrong chord in time beats a right chord out of time.', play: seq('G:4 C:4 G:4 D:4') },
          { t: 'I IV V: three chords, thousands of songs', d: 'In any key, the chords built on the first, fourth and fifth notes of the scale go together. In G that is G, C and D. In A it is A, D and E. In C it is C, F and G.', eg: 'G, C, D, G is the shape of countless songs.', play: seq('G:4 C:4 D:4 G:4') },
          { t: 'Shared fingers and anchors', d: 'When two chords share a finger position, keep that finger down. Am to Am7 changes one finger only. G to Em keeps the middle and index fingers on the same strings if you use the second fingering of G.', eg: 'From Am to Am7, lift one finger and nothing else moves.', play: seq('Am:2 Am7:2 Am:2 Am7:2') },
          { t: 'Twelve-bar blues in A', d: 'Four bars of A, two of D, two of A, then E, D, A and E. This sequence is the backbone of blues, rock and jazz blues, and it uses chords you already know.', eg: 'Count twelve bars, then start again.', play: seq(blues) }
        ],
        more: {
          deeper: 'The roman numerals I IV V name the position of the chord in the key, not its letter. Hearing a progression by number lets you play it in any key.',
          works: 'Changes get faster when you reduce movement: take the shortest path between shapes, keep shared fingers down, and place all fingers at the same moment instead of one by one.',
          example: 'Play the blues again in E with E7, A7 and B7. You already know all three shapes.',
          mistakes: ['Watching the strumming hand instead of the chord hand. Fix: the strumming hand learns by feel.', 'Speeding up before the change is clean. Fix: slow down and play the change on its own ten times.'],
          jazz: 'A jazz blues swaps these chords for ones with more movement, but the twelve-bar shape is the same. The skeleton you learn here appears in every blues you will play.'
        },
        ex: [
          { t: 'G, C, D, G', d: 'I IV V I in G. One chord per bar.', play: seq('G:4 C:4 D:4 G:4'), bpm: 70 },
          { t: 'C, F, G, C', d: 'I IV V I in C, using the four-string Fmaj7 in place of F.', play: seq('C:4 Fmaj7:4 G7:4 C:4'), bpm: 70 },
          { t: 'A, D, E, A', d: 'I IV V I in A.', play: seq('A:4 D:4 E:4 A:4'), bpm: 70 },
          { t: 'Twelve-bar blues in A', d: 'Play through the whole form without stopping.', play: seq(blues), bpm: 80 }
        ],
        check: ['I can play I IV V in at least three keys', 'I can keep the beat through a wrong chord', 'I can play a twelve-bar blues in A'],
        links: { theory: 'cadences', ear: 'progressions' }
      }
    ]
  });
})();

/* Stage 3: barre chords. Moveable shapes are generated from a fret number so the play strings stay correct. */
(function () {
  // E-shape (root on string 6) and A-shape (root on string 5), as string/fret stacks at barre fret n
  const Es = (n) => '6/' + n + '+5/' + (n + 2) + '+4/' + (n + 2) + '+3/' + (n + 1) + '+2/' + n + '+1/' + n;
  const Ems = (n) => '6/' + n + '+5/' + (n + 2) + '+4/' + (n + 2) + '+3/' + n + '+2/' + n + '+1/' + n;
  const E7s = (n) => '6/' + n + '+5/' + (n + 2) + '+4/' + n + '+3/' + (n + 1) + '+2/' + n + '+1/' + n;
  const Em7s = (n) => '6/' + n + '+5/' + (n + 2) + '+4/' + n + '+3/' + n + '+2/' + n + '+1/' + n;
  const As = (n) => '5/' + n + '+4/' + (n + 2) + '+3/' + (n + 2) + '+2/' + (n + 2) + '+1/' + n;
  const Ams = (n) => '5/' + n + '+4/' + (n + 2) + '+3/' + (n + 2) + '+2/' + (n + 1) + '+1/' + n;
  const A7s = (n) => '5/' + n + '+4/' + (n + 2) + '+3/' + n + '+2/' + (n + 2) + '+1/' + n;
  const Am7s = (n) => '5/' + n + '+4/' + (n + 2) + '+3/' + n + '+2/' + (n + 1) + '+1/' + n;
  const st = (c, b) => c + '!st:' + (b || 4);
  const pick = (c) => c.split('+').map((x) => x + ':0.5').join(' ');
  // open shapes reused from stage 2 for the mixed progressions
  const OPEN = { C: '5/3+4/2+3/0+2/1+1/0', G: '6/3+5/2+4/0+3/0+2/0+1/3', Am: '5/0+4/2+3/2+2/1+1/0', D: '4/0+3/2+2/3+1/2', A: '5/0+4/2+3/2+2/2+1/0', Em: '6/0+5/2+4/2+3/0+2/0+1/0' };

  PP.GSTAGES.push({
    id: 3, title: 'Barre Chords', weeks: 'Weeks 5–8', level: 'Beginner',
    blurb: 'Two moveable shapes that give you a major and minor chord at every fret, and the way to name them from the neck.',
    lessons: [
      {
        id: 'g3.1', title: 'The E-shape barre: F and Fm', mins: 25,
        goals: ['Build the E shape with your fingers 2, 3 and 4', 'Barre all six strings with finger 1', 'Play F major and F minor'],
        warm: 'Lay your first finger flat across the first fret of all six strings and pluck each one. Do not worry yet if some buzz: finding the sweet spot is the whole lesson.',
        why: 'Open chords stay in one place. A barre chord is the open E shape moved up the neck, with your first finger acting as the nut, so one shape gives you a chord on every fret.',
        chunks: [
          { t: 'The E shape, without a barre', d: 'Play open E: middle and ring fingers on the second fret of the A and D strings, index on the G string at the first fret. Now move that shape up one fret, so your fingers sit on frets 3, 3 and 2. That leaves the first fret free for your index finger.', eg: 'Open E is the shape. At fret 1 the same shape plus a barre is F.', play: '6/0+5/2+4/2+3/1+2/0+1/0!st:4' },
          { t: 'Add the barre', d: 'Lay your first finger across all six strings at the first fret. Roll it slightly onto its bony edge, away from the pad, because the pad is soft and the edge is flat. Keep your thumb behind the neck, roughly behind the second finger.', eg: 'F major has the notes F, A and C.', play: Es(1) + '!st:4' },
          { t: 'Find the sweet spot', d: 'Pluck each string and fix any dead ones by shifting the barre a little up or down, or by rolling the finger. The fleshy joints of your finger create gaps over the strings, so line one of the creases up so it does not fall on a string. The buzz usually fades with a few days of practice.', eg: 'Pick the six strings of F, one by one, low to high.', play: pick(Es(1)) },
          { t: 'Fm: lift one finger', d: 'Fm is the same shape with your middle finger lifted off the G string. That string is the third of the chord, so letting the barre play it at the first fret makes the chord minor.', eg: 'Fm has the notes F, A flat and C.', play: Ems(1) + '!st:4' }
        ],
        more: {
          deeper: 'In E-shape barres your first finger replaces the nut. That is why the shape works anywhere: the open chord relationships (root, fifth, root, third, fifth, root) all stay the same relative to the barre fret.',
          works: 'Open E uses the open strings as its root, fifth, octave, third, fifth and root. A barre raises all of those by the number of frets between the nut and your finger. The pattern of intervals never changes, only its pitch.',
          example: 'Slide the F barre up two frets to the third fret and you have G major. Up to the fifth fret and you have A.',
          mistakes: ['Pressing with the pad of the index finger. Fix: roll slightly toward the bony side.', 'Squeezing the whole hand. Fix: pull the elbow in to use the weight of your arm, and press with your thumb and index finger as one pinch.', 'Barring too far from the fret. Fix: put the barre right behind the fret wire.'],
          jazz: 'The E-shape barre is also a root-on-6 shape in jazz. Dropping the top two strings of it gives a rich four-note chord for comping.'
        },
        ex: [
          { t: 'F, string by string', d: 'Pick all six strings of F and listen for dead or buzzing notes.', play: pick(Es(1)), bpm: 60 },
          { t: 'F strum, rest, F strum', d: 'Strum, release the pressure, then press again without moving. This builds the muscle memory of the grip.', play: st(Es(1), 2) + ' _:2 ' + st(Es(1), 2) + ' _:2', bpm: 60 },
          { t: 'F to Fm', d: 'Switch between major and minor one bar at a time.', play: st(Es(1)) + ' ' + st(Ems(1)) + ' ' + st(Es(1)) + ' ' + st(Ems(1)), bpm: 60 }
        ],
        check: ['I can press all six strings of F, even if one buzzes', 'I know which finger makes the major chord minor', 'I can hear the difference between F and Fm'],
        links: { theory: 'triads', ear: 'triads' }
      },
      {
        id: 'g3.2', title: 'The A-shape barre: Bb and Bm', mins: 25,
        goals: ['Build the A shape at a barre', 'Choose a fingering for the three-note stack', 'Play Bb and Bm'],
        warm: 'Play an open A chord and look at where your fingers sit. Now play the E-shape F barre once more to remind your hand how a barre feels.',
        why: 'The A shape is the second moveable shape. With the E shape it covers every major and minor chord in two locations on the neck.',
        chunks: [
          { t: 'The shape', d: 'Open A has three fingers side by side on the second fret of the D, G and B strings. Move that shape up so it makes a stack at the barre fret plus two. Your first finger bars the A string down to the high E string at the barre fret. The low E string stays silent.', eg: 'Bb has the notes Bb, D and F.', play: As(1) + '!st:4' },
          { t: 'Three fingers or one', d: 'Squeezing three fingers into the stack is hard. Many players use their ring finger to bar all three notes at once, a mini barre flat across the D, G and B strings. Try both: whichever lets the high E string ring clearly is right for you.', eg: 'Pick the five strings of Bb and check the high E.', play: pick(As(1)) },
          { t: 'Bm: the shape changes', d: 'For minor, the note on the B string moves down a fret: index barre at the second fret, ring on the D string, fourth fret, little on the G string, fourth, middle on the B string, third. The top string is held by the barre.', eg: 'Bm has the notes B, D and F sharp.', play: Ams(2) + '!st:4' },
          { t: 'Compare', d: 'Move Bb to B by sliding the whole shape up one fret, then play Bm. Notice that the minor shape is more compact: the middle finger on the B string is what changes it from major.', eg: 'Bb, B and Bm in a row.', play: st(As(1), 2) + ' ' + st(As(2), 2) + ' ' + st(Ams(2), 2) }
        ],
        more: {
          deeper: 'The A-shape barre is the E-shape idea one string over. Its root is on the fifth string, so the name of the chord is the name of the note under your barre on that string.',
          works: 'Open A is root, fifth, octave, third, fifth. Barre it and every interval is kept, only raised. The same three-finger stack stays a major triad at every fret.',
          example: 'Slide Bb up two frets to C at the third fret, and you have C major with a different sound to the open C you already know.',
          mistakes: ['Muting the high E string with the ring finger. Fix: arch the finger, or use the barre for the top string instead.', 'Strumming the low E string. Fix: aim the pick at the A string.', 'Letting the barre drift away from the fret. Fix: check that it sits right behind the fret wire.'],
          jazz: 'The A shape is the base of many four-note jazz grips; the dominant seventh version drops one finger from it.'
        },
        ex: [
          { t: 'Bb, string by string', d: 'Pick the five strings and listen for buzz, especially on the high E.', play: pick(As(1)), bpm: 60 },
          { t: 'Bb to B to Bm', d: 'Slide the shape up one fret without lifting off, then change to minor.', play: st(As(1)) + ' ' + st(As(2)) + ' ' + st(Ams(2)) + ' _:4', bpm: 60 },
          { t: 'Bm and F#m', d: 'Bm (A shape) and F#m (E shape) share the barre fret 2. Move between them once per bar.', play: st(Ams(2)) + ' ' + st(Ems(2)) + ' ' + st(Ams(2)) + ' ' + st(Ems(2)), bpm: 60 }
        ],
        check: ['I can play Bb with a clear high E string', 'I know where the root is for the A shape', 'I can switch from major to minor in the A shape'],
        links: { theory: 'triads', ear: 'triads' }
      },
      {
        id: 'g3.3', title: 'Naming chords from the neck', mins: 20,
        goals: ['Name any E-shape chord from its root on string 6', 'Name any A-shape chord from its root on string 5', 'Play dominant and minor sevenths from the same shapes'],
        warm: 'Play F at fret 1 with the E shape, then slide to fret 3 and say the name aloud. Check it against the chart in the lesson.',
        why: 'The skill that makes barre chords useful is naming them. If you know the notes on the 6th and 5th strings, you can play any major, minor or seventh chord anywhere.',
        chunks: [
          { t: 'Root on the 6th string', d: 'E-shape chords take their name from the note your barre finger plays on the low E string. Frets 1, 3, 5, 7, 8, 10 and 12 give F, G, A, B, C, D and E. These are the natural notes, so the other frets are sharps or flats between them.', eg: 'The 5th fret on the low E is A, so the barre at the 5th fret is A major.', play: Es(5) + '!st:4' },
          { t: 'Root on the 5th string', d: 'A-shape chords take their name from your barre finger on the A string. Frets 1, 2, 3, 5, 7, 8 and 10 give Bb, B, C, D, E, F and G. The root of C at the third fret of this string is also the third fret of the open C chord you know.', eg: 'The 5th fret on the A string is D, so the barre at fret 5 is D major.', play: As(5) + '!st:4' },
          { t: 'Seventh chords too', d: 'Take the E shape and lift your little finger off the D string to make a dominant seventh: the notes change from major to a bluesy, tense sound. For minor seventh, lift the ring finger as well. The A shape works the same: lift the finger on the G string for a seventh.', eg: 'G7 is the E7 shape at the third fret.', play: E7s(3) + '!st:4' },
          { t: 'Two homes for one chord', d: 'The same chord lives in two places: F is E shape at fret 1, and A shape at fret 8. They sound slightly different because the open strings are lower or higher in pitch. Choose whichever is closest to your hand.', eg: 'F at fret 1, then F at fret 8.', play: st(Es(1), 2) + ' ' + st(As(8), 2) }
        ],
        more: {
          deeper: 'Knowing two root strings is the start of the fretboard map you built in stage 1. Every barre chord is a map reading exercise: name the note, name the shape.',
          works: 'A moveable shape is a fixed set of intervals above a root. Wherever you put the root, those intervals stay the same, so the chord quality never changes. Only the name does.',
          example: 'Play G (E shape, fret 3), C (A shape, fret 3) and D (A shape, fret 5). That is the I, IV and V chords in G, all barres.',
          mistakes: ['Guessing the name rather than reading the root. Fix: say the root note out loud, then the quality.', 'Moving the shape but letting the barre drift. Fix: slide the whole hand together.', 'Forgetting that the A shape skips the low E. Fix: practise the first strum on the A string.'],
          jazz: 'Jazz players use the same root-on-6 and root-on-5 logic: the root string tells you where to find every chord in a tune.'
        },
        ex: [
          { t: 'E shape up the neck', d: 'Strum F, G, A and B, saying each name before you play it.', play: st(Es(1), 2) + ' ' + st(Es(3), 2) + ' ' + st(Es(5), 2) + ' ' + st(Es(7), 2), bpm: 60 },
          { t: 'A shape up the neck', d: 'Strum Bb, C, D and E.', play: st(As(1), 2) + ' ' + st(As(3), 2) + ' ' + st(As(5), 2) + ' ' + st(As(7), 2), bpm: 60 },
          { t: 'Minor and seventh', d: 'Play Gm, G7 and Gm7 by lifting fingers.', play: st(Ems(3), 2) + ' ' + st(E7s(3), 2) + ' ' + st(Em7s(3), 2), bpm: 60 },
          { t: 'A shape sevenths', d: 'Play C, C7 and Cm7 as A shapes at fret 3.', play: st(As(3), 2) + ' ' + st(A7s(3), 2) + ' ' + st(Am7s(3), 2), bpm: 60 }
        ],
        check: ['I can name an E-shape chord from the barre fret', 'I can name an A-shape chord from the barre fret', 'I know how to turn a major barre into a seventh chord'],
        links: { theory: 'seventh-chords', ear: 'sevenths' }
      },
      {
        id: 'g3.4', title: 'Barre chords in songs', mins: 25,
        goals: ['Change between barre and open chords', 'Play a progression using both shapes', 'Keep time while changing'],
        warm: 'Press an F barre and strum it four times. Rest your hand. Repeat once more. Always rest the hand between rounds.',
        why: 'The goal of barre chords is not a perfect single chord but a smooth change. This lesson puts them in progressions you can repeat.',
        chunks: [
          { t: 'Small moves', d: 'F to Bb: the E shape at fret 1 and the A shape at fret 1 both use the same barre. Keep your first finger where it is and change only the other fingers. That is a one-finger change, much easier than relocating the whole hand.', eg: 'F to Bb with the barre staying put.', play: st(Es(1)) + ' ' + st(As(1)) + ' ' + st(Es(1)) + ' ' + st(As(1)) },
          { t: 'Mixing with open chords', d: 'Many songs use barre and open chords together. Am to F to C to G uses an open Am, a barre F, then open C and G. Time the change to F in advance: relax the Am hand, then place all four fingers together.', eg: 'Am, F, C, G.', play: st(OPEN.Am) + ' ' + st(Es(1)) + ' ' + st(OPEN.C) + ' ' + st(OPEN.G) },
          { t: 'A bar of rest', d: 'Barre changes are slow at first. Leave a bar of silence between chords, so you have time to set the shape before you strike it. Shorten the rest as it gets easier.', eg: 'F, rest, Bb, rest.', play: st(Es(1), 2) + ' _:2 ' + st(As(1), 2) + ' _:2' },
          { t: 'A longer pattern', d: 'Try Bm, G, D, A. The Bm is an A-shape barre at fret 2, the other three are open. Keep the barre light and think about the next shape as you strum the last beat.', eg: 'Bm, G, D, A.', play: st(Ams(2)) + ' ' + st(OPEN.G) + ' ' + st(OPEN.D) + ' ' + st(OPEN.A) }
        ],
        more: {
          deeper: 'Smooth changes come from planning, not speed. Look at where each finger is going next and move it early, especially the barre finger, which has the furthest to go.',
          works: 'A barre chord needs a firm index finger, but not a squeezing hand. Accuracy plus relaxed hand pressure is what stops fatigue from setting in.',
          example: 'Try F, Bb and C as I, IV and V in F. All three are barre chords, with the A shape for Bb and C.',
          mistakes: ['Tensing the whole arm. Fix: shake it out between rounds.', 'Moving the barre finger last. Fix: place it first, then the others.', 'Rushing the change. Fix: leave bars of rest.'],
          jazz: 'Jazz comping has the same pattern: set the shape just before the beat and let it ring.'
        },
        ex: [
          { t: 'F to Bb, barre stays', d: 'Change shape without moving the barre finger.', play: st(Es(1)) + ' ' + st(As(1)) + ' ' + st(Es(1)) + ' ' + st(As(1)), bpm: 60 },
          { t: 'Am, F, C, G', d: 'One chord per bar, with a barre F.', play: st(OPEN.Am) + ' ' + st(Es(1)) + ' ' + st(OPEN.C) + ' ' + st(OPEN.G), bpm: 60 },
          { t: 'Bm, G, D, A', d: 'Barre Bm, then open chords.', play: st(Ams(2)) + ' ' + st(OPEN.G) + ' ' + st(OPEN.D) + ' ' + st(OPEN.A), bpm: 60 },
          { t: 'F, Bb, C', d: 'Three barre chords in a row: I, IV and V in F.', play: st(Es(1)) + ' ' + st(As(1)) + ' ' + st(As(3)) + ' ' + st(Es(1)), bpm: 60 }
        ],
        check: ['I can change from F to Bb without moving the barre finger', 'I can play Am, F, C, G in time', 'I rest my hand between rounds'],
        links: { theory: 'cadences', ear: 'progressions' }
      }
    ]
  });
})();

/* Stage 4: basic scales, rhythm and strumming (end of the fast-track). */
(function () {
  const run = (arr, b) => arr.map((x) => x + ':' + (b || 0.5)).join(' ');
  const back = (arr) => arr.slice(0, -1).reverse();
  const CMAJ = ['5/3', '4/0', '4/2', '4/3', '3/0', '3/2', '2/0', '2/1'];
  const GMAJ = ['6/3', '6/5', '5/2', '5/3', '5/5', '4/2', '4/4', '4/5'];
  const AMIN = ['5/0', '5/2', '5/3', '4/0', '4/2', '4/3', '3/0', '3/2'];
  const PENT = ['6/5', '6/8', '5/5', '5/7', '4/5', '4/7', '3/5', '3/7', '2/5', '2/8', '1/5', '1/8'];
  const EPENT = ['6/0', '6/3', '5/0', '5/2', '4/0', '4/2', '3/0', '3/2', '2/0', '2/3', '1/0', '1/3'];
  const AB = { Em: '6/0+5/2+4/2+3/0+2/0+1/0', Am: '5/0+4/2+3/2+2/1+1/0', C: '5/3+4/2+3/0+2/1+1/0', G: '6/3+5/2+4/0+3/0+2/0+1/3', D: '4/0+3/2+2/3+1/2' };
  const sx = (c, b) => AB[c] + '!st:' + b;

  PP.GSTAGES.push({
    id: 4, title: 'Scales, Rhythm and Strumming', weeks: 'Weeks 9–12', level: 'Beginner',
    blurb: 'Your first scales on the neck, steady picking, and strumming patterns. This ends the fast-track.',
    lessons: [
      {
        id: 'g4.1', title: 'The major scale on the neck', mins: 25,
        goals: ['Play C major in open position', 'Play G major from the low E string', 'Say each note name as you play it'],
        warm: 'Pick the open strings low to high with strict down-strokes, once through at a slow steady pulse.',
        why: 'A scale is the pool of notes a key uses. Playing it on the neck gives your left hand a map and your right hand a pattern to get steady with.',
        chunks: [
          { t: 'C major in open position', d: 'C major has no sharps or flats. Start on the A string, third fret, then climb across the strings using open strings where they fall in the scale. Say the names as you go: C D E F G A B C.', eg: 'One octave of C major.', play: run(CMAJ) },
          { t: 'The pattern of steps', d: 'Every major scale has the same steps: whole, whole, half, whole, whole, whole, half. On guitar a whole step is two frets and a half step is one fret. The half steps are E to F and B to C, so they sit one fret apart: a handy check when you play.', eg: 'The same scale coming back down.', play: run(CMAJ.slice().reverse()) },
          { t: 'G major from the low E string', d: 'Start with your second finger on the third fret of the low E string and use the same step pattern. This version has no open strings, so the whole shape can slide anywhere along the neck. Move it up two frets and it becomes A major.', eg: 'G A B C D E F sharp G.', play: run(GMAJ) },
          { t: 'Fingers and picking', d: 'Use one finger per fret in the position, so your first finger covers the first fret of the shape, and so on. Pick every note with a down-stroke first. Once that is even, alternate down and up.', eg: 'Up and back down, one octave of G major.', play: run(GMAJ.concat(back(GMAJ))) }
        ],
        more: {
          deeper: 'A major scale is seven different notes, and the eighth repeats the first at twice the pitch. Counting steps, rather than memorising a shape, is what lets you build the scale on any starting note.',
          works: 'Whole and half steps come from the fret spacing: one fret is a half step, two is a whole step. The pattern whole, whole, half, whole, whole, whole, half is the same in every major key.',
          example: 'Take your G major shape and play it starting from the fifth fret of the low E string. Those are the notes of A major, with the same fingers.',
          mistakes: ['Guessing at the shape instead of counting steps. Fix: say whole or half each time you move.', 'Letting fingers fly high off the strings. Fix: keep them hovering close to the frets.', 'Rushing the picking hand. Fix: set a slow pulse and keep every note even.'],
          jazz: 'Every chord scale you meet later is a variation of this one pattern of steps.'
        },
        ex: [
          { t: 'C major, up', d: 'One octave, steady down-strokes.', play: run(CMAJ), bpm: 60 },
          { t: 'C major, up and down', d: 'Go up and come straight back down without a gap.', play: run(CMAJ.concat(back(CMAJ))), bpm: 60 },
          { t: 'G major, up and down', d: 'Moveable shape with no open strings.', play: run(GMAJ.concat(back(GMAJ))), bpm: 60 },
          { t: 'Skip pattern', d: 'Play every second note: C E D F E G F A.', play: '5/3:0.5 4/2:0.5 4/0:0.5 4/3:0.5 4/2:0.5 3/0:0.5 4/3:0.5 3/2:0.5', bpm: 60 }
        ],
        check: ['I can play C major and name every note', 'I know the pattern of whole and half steps', 'I can play G major without open strings'],
        links: { theory: 'major-scale', ear: 'scales' }
      },
      {
        id: 'g4.2', title: 'Minor scale and the pentatonic box', mins: 25,
        goals: ['Play A natural minor in open position', 'Play the A minor pentatonic box at the fifth fret', 'Hear the minor sound'],
        warm: 'Play your G major scale once, slowly, to wake up your fingers.',
        why: 'Minor and pentatonic scales are the base of most rock, blues and jazz lines on the guitar. The pentatonic box is also the first shape most players learn to improvise with.',
        chunks: [
          { t: 'A natural minor', d: 'A minor uses the same notes as C major, just starting on A. That makes it easy to find: it begins on the open A string and uses the same open strings. The sound is darker because of where the half steps fall.', eg: 'A B C D E F G A.', play: run(AMIN) },
          { t: 'Same notes, different home', d: 'C major and A minor share their notes, so they are relative keys. Play C major, then play A minor, and listen to which note feels like home. The feeling of home comes from the note you stop on, not the notes in the scale.', eg: 'Compare the two endings.', play: run(CMAJ.slice(0, 5)) + ' _:0.5 ' + run(AMIN.slice(0, 5)) },
          { t: 'The pentatonic box', d: 'Take the A minor scale and leave out the second and sixth notes. That leaves five notes: A, C, D, E and G. At the fifth fret on the low E string, the notes fall into a box of two notes per string, and your first and fourth fingers handle each pair.', eg: 'The A minor pentatonic box in position 1.', play: run(PENT) },
          { t: 'E minor pentatonic in open position', d: 'The same shape with open strings gives E minor pentatonic. It is the shape at the nut, and it is easy to play. Use it to try out a short riff in the key.', eg: 'E minor pentatonic, up one octave.', play: run(EPENT) }
        ],
        more: {
          deeper: 'The pentatonic scale avoids the two notes that clash most against minor chords, which is why almost anything you play in it sounds fine. Later you will add those notes back for more colour.',
          works: 'Minor pentatonic = root, flat third, fourth, fifth, flat seventh. The notes line up on the neck in a repeating box, which makes the shape easy to move to any root.',
          example: 'Move the A minor pentatonic box up two frets to the seventh fret and it becomes B minor pentatonic.',
          mistakes: ['Memorising only the shape and not the root. Fix: always say which note is the root of your box.', 'Pressing too hard on every note. Fix: use only as much pressure as makes the note clear.', 'Playing it up and down only. Fix: use the skip pattern from the last lesson.'],
          jazz: 'Jazz players use pentatonic scales as a way of outlining chords, then add chromatic passing notes.'
        },
        ex: [
          { t: 'A minor, up and down', d: 'Open position, steady down-strokes.', play: run(AMIN.concat(back(AMIN))), bpm: 60 },
          { t: 'Pentatonic box, up', d: 'Fifth fret, two notes per string.', play: run(PENT), bpm: 60 },
          { t: 'Pentatonic box, up and back', d: 'Keep the pulse even through the turn.', play: run(PENT.concat(back(PENT))), bpm: 60 },
          { t: 'E minor pentatonic', d: 'The open version, one octave and back.', play: run(EPENT.concat(back(EPENT))), bpm: 60 }
        ],
        check: ['I can play A minor and hear that it sounds dark', 'I can play the pentatonic box and say its root', 'I know that C major and A minor share notes'],
        links: { theory: 'minor-scales', ear: 'scales' }
      },
      {
        id: 'g4.3', title: 'Picking and steady time', mins: 20,
        goals: ['Alternate down and up strokes', 'Play eighth notes in time', 'Keep a steady pulse while changing notes'],
        warm: 'Tap your foot at a slow pulse and count out loud: 1 2 3 4.',
        why: 'A steady right hand is what makes a scale sound like music. Alternate picking and a good sense of the beat will carry into everything you play next.',
        chunks: [
          { t: 'Down, up, down, up', d: 'Alternate your pick direction on every note: down on the beat, up on the half-beat. It feels slow first, then becomes automatic. Your wrist makes the movement, not your arm.', eg: 'Eighth notes on one string.', play: run(['3/0', '3/0', '3/0', '3/0', '3/0', '3/0', '3/0', '3/0']) },
          { t: 'Counting the beat', d: 'Count eighth notes as "1 and 2 and 3 and 4 and". The numbers fall on the beat, so they are down-strokes; the ands are up-strokes. Say it aloud as you play.', eg: 'Quarter notes and eighth notes.', play: '3/0:1 3/0:1 3/0:0.5 3/0:0.5 3/0:1' },
          { t: 'Scale in eighths', d: 'Now play your C major scale in even eighth notes, strictly alternating. When the scale moves to a new string you have to cross; keep the hand moving even at the crossing.', eg: 'C major, alternate picked.', play: run(CMAJ) },
          { t: 'Rests are part of the beat', d: 'A rest is silence that you still count. Stop the strings with your fretting hand or palm, then restart exactly on time.', eg: 'Two notes, a rest, two notes.', play: '3/0:1 3/0:1 _:1 3/0:1' }
        ],
        more: {
          deeper: 'Alternate picking keeps your hand moving on the beat even when you are not hitting a string. That consistency is what lets you speed up later without losing the pulse.',
          works: 'The down stroke lands on the beat and the up stroke on the "and", so each beat divides into two equal parts. Four beats of eighths make eight notes in a bar.',
          example: 'Try playing the pentatonic box in eighth notes. The extra width of the shape makes crossing strings harder.',
          mistakes: ['Switching to all down-strokes when it gets hard. Fix: slow down until alternating is easy.', 'Rushing on the crossings. Fix: practise two-string patterns first.', 'Gripping the pick too tightly. Fix: hold it loosely between thumb and first finger.'],
          jazz: 'Swing eighth notes use the same alternate picking, with the downbeats a little longer.'
        },
        ex: [
          { t: 'Open string eighths', d: 'Eight even notes on one string.', play: run(['3/0', '3/0', '3/0', '3/0', '3/0', '3/0', '3/0', '3/0']), bpm: 60 },
          { t: 'Quarter and eighth mix', d: 'Count each beat out loud.', play: '3/0:1 3/0:0.5 3/0:0.5 3/0:1 3/0:0.5 3/0:0.5', bpm: 60 },
          { t: 'Scale in eighths', d: 'C major, alternate picked.', play: run(CMAJ), bpm: 60 },
          { t: 'Pentatonic in eighths', d: 'Keep the pulse even across string changes.', play: run(PENT), bpm: 60 }
        ],
        check: ['I alternate picking without thinking about it', 'I can count eighth notes aloud while playing', 'I play rests without rushing'],
        links: { theory: 'rhythm', ear: 'echo' }
      },
      {
        id: 'g4.4', title: 'Strumming patterns', mins: 25,
        goals: ['Strum steady quarter notes', 'Add eighth-note strums', 'Play a four-chord loop with a pattern'],
        warm: 'Mute the strings with your left hand and strum quarter notes with a loose wrist. Count four.',
        why: 'Strumming is rhythm made audible. A simple pattern with good timing makes a four-chord loop sound like a real song.',
        chunks: [
          { t: 'Quarter-note strums', d: 'Start with one strum per beat: a down-stroke on 1, 2, 3 and 4. Let your wrist swing freely and keep the movement going even when you do not hit the strings.', eg: 'Four strums of Em.', play: sx('Em', 1) + ' ' + sx('Em', 1) + ' ' + sx('Em', 1) + ' ' + sx('Em', 1) },
          { t: 'Add the ups', d: 'The common pattern is down, down-up, up-down-up: your hand moves down and up at a steady eighth-note rate, and you leave out the strums on some of the ups. The hand never stops moving.', eg: 'Em with a pattern: long, long, short, short, long.', play: sx('Em', 1) + ' ' + sx('Em', 1) + ' ' + sx('Em', 0.5) + ' ' + sx('Em', 0.5) + ' ' + sx('Em', 1) },
          { t: 'A bar of rest between chords', d: 'When changing chords, land the first beat on the new chord and keep the hand moving. If you cannot make the change in time, drop the pattern to quarter notes first.', eg: 'Em for a bar, then Am for a bar.', play: sx('Em', 4) + ' ' + sx('Am', 4) },
          { t: 'A full loop', d: 'Put a pattern on a four-chord loop of Em, C, G and D. One bar per chord. Start slowly. Aim for steady time rather than neat chords.', eg: 'Em, C, G, D.', play: sx('Em', 1) + ' ' + sx('Em', 1) + ' ' + sx('Em', 0.5) + ' ' + sx('Em', 0.5) + ' ' + sx('Em', 1) + ' ' + sx('C', 1) + ' ' + sx('C', 1) + ' ' + sx('C', 0.5) + ' ' + sx('C', 0.5) + ' ' + sx('C', 1) }
        ],
        more: {
          deeper: 'The strumming hand is a pendulum. The down-strokes are the beats and the up-strokes are the gaps between them. Keeping the swing going while sometimes missing the strings is the secret to flowing rhythm.',
          works: 'The pattern is a sequence of strums on certain subdivisions of the bar. Leaving out some of them produces syncopation, which gives a pattern its feel.',
          example: 'Try the same pattern with Am, F, C and G. Keep the strum hand identical and change only the left.',
          mistakes: ['Stopping the hand on the rests. Fix: keep it moving and miss the strings.', 'Strumming all six strings every time. Fix: aim lower for the root, higher on the ups.', 'Looking at the left hand and losing the beat. Fix: tap your foot.'],
          jazz: 'Jazz rhythm guitar uses short, light strums on beats two and four, the "Freddie Green" style.'
        },
        ex: [
          { t: 'Quarter strums', d: 'Four strums of Em per bar, even.', play: sx('Em', 1) + ' ' + sx('Em', 1) + ' ' + sx('Em', 1) + ' ' + sx('Em', 1), bpm: 60 },
          { t: 'Pattern on Em', d: 'Long, long, short, short, long.', play: sx('Em', 1) + ' ' + sx('Em', 1) + ' ' + sx('Em', 0.5) + ' ' + sx('Em', 0.5) + ' ' + sx('Em', 1), bpm: 60 },
          { t: 'Em to Am', d: 'Change on the first beat of the bar.', play: sx('Em', 4) + ' ' + sx('Am', 4), bpm: 60 },
          { t: 'G, D, Em, C', d: 'One chord per bar, steady quarter strums.', play: sx('G', 4) + ' ' + sx('D', 4) + ' ' + sx('Em', 4) + ' ' + sx('C', 4), bpm: 60 }
        ],
        check: ['I keep my strumming hand moving', 'I can play a four-chord loop in time', 'I can leave out ups without losing the beat'],
        links: { theory: 'accompaniment', ear: 'rhythm' }
      }
    ]
  });
})();

/* Stage 5: CAGED and scale positions. */
(function () {
  const run = (arr, b) => arr.map((x) => x + ':' + (b || 0.5)).join(' ');
  const back = (arr) => arr.slice(0, -1).reverse();
  const st = (c, b) => c + '!st:' + (b || 4);
  const C = {
    C: '5/3+4/2+3/0+2/1+1/0',
    A: '5/3+4/5+3/5+2/5+1/3',
    G: '6/8+5/7+4/5+3/5+2/5+1/8',
    E: '6/8+5/10+4/10+3/9+2/8+1/8',
    D: '4/10+3/12+2/13+1/12'
  };
  const GG = {
    G: '6/3+5/2+4/0+3/0+2/0+1/3',
    E: '6/3+5/5+4/5+3/4+2/3+1/3',
    D: '4/5+3/7+2/8+1/7',
    C: '5/10+4/9+3/7+2/8+1/7',
    A: '5/10+4/12+3/12+2/12+1/10'
  };
  const P1 = ['6/1', '6/3', '6/5', '5/2', '5/3', '5/5', '4/2', '4/3', '4/5', '3/2', '3/4', '3/5', '2/1', '2/3', '2/5', '1/1', '1/3', '1/5'];
  const P5 = ['6/5', '6/7', '6/8', '5/5', '5/7', '5/8', '4/5', '4/7', '4/9', '3/5', '3/7', '3/9', '2/5', '2/6', '2/8', '1/5', '1/7', '1/8'];
  const P7 = ['6/7', '6/8', '6/10', '5/7', '5/8', '5/10', '4/7', '4/9', '4/10', '3/7', '3/9', '3/10', '2/8', '2/10', '1/7', '1/8', '1/10'];
  const B1 = ['6/5', '6/8', '5/5', '5/7', '4/5', '4/7', '3/5', '3/7', '2/5', '2/8', '1/5', '1/8'];
  const B2 = ['6/8', '6/10', '5/7', '5/10', '4/7', '4/10', '3/7', '3/9', '2/8', '2/10', '1/8', '1/10'];
  const B3 = ['6/10', '6/12', '5/10', '5/12', '4/10', '4/12', '3/9', '3/12', '2/10', '2/13', '1/10', '1/12'];
  const DOR = ['5/5', '5/7', '5/8', '4/5', '4/7', '4/9', '3/5', '3/7'];
  const MIX = ['6/3', '6/5', '5/2', '5/3', '5/5', '4/2', '4/3', '4/5'];
  const LYD = ['6/1', '6/3', '6/5', '5/2', '5/3', '5/5', '4/2', '4/3'];

  PP.GSTAGES.push({
    id: 5, title: 'CAGED and Scale Positions', weeks: 'Weeks 13–18', level: 'Intermediate',
    blurb: 'Five chord shapes that tile the whole neck, and the scale positions that grow out of them. This is where the neck becomes one map.',
    lessons: [
      {
        id: 'g5.1', title: 'Five shapes, one chord', mins: 25,
        goals: ['Play C major in all five open-chord shapes', 'Say where the root sits in each shape', 'Hear that the five shapes are the same chord'],
        warm: 'Play open C, A, G, E and D chords once each, slowly and cleanly.',
        why: 'The open chords you already know are the five shapes that cover the neck. Each one can be moved up as a barre, so one chord can be played in five places. CAGED is the name for that system, from the letters C, A, G, E and D.',
        chunks: [
          { t: 'C shape', d: 'The open C chord with the root on the A string. It is the lowest of the five C voicings, so we start here.', eg: 'Open C.', play: st(C.C) },
          { t: 'A shape', d: 'The A chord shape moved to the third fret with a barre. The root is on the A string again, fifth fret fingers over the barre. Same notes as open C, higher up.', eg: 'C major, A shape, third fret.', play: st(C.A) },
          { t: 'G shape', d: 'The open G chord shape moved up to the fifth fret. The root is on the low E string. It is a stretch, so use only the shape and play four strings at first if you need to.', eg: 'C major, G shape, fifth fret.', play: st(C.G) },
          { t: 'E shape', d: 'The familiar E barre chord at the eighth fret. The root is on the low E string. You already know this one from stage 3.', eg: 'C major, E shape, eighth fret.', play: st(C.E) },
          { t: 'D shape', d: 'The D chord shape at the tenth fret, played on the top four strings. The root is on the D string. The result is a small bright voicing.', eg: 'C major, D shape, tenth fret.', play: st(C.D) }
        ],
        more: {
          deeper: 'The order C, A, G, E, D is also the order the shapes appear as you go up the neck. After D comes C again, an octave higher.',
          works: 'Each shape holds the notes C, E and G in a different arrangement. Because each is a chord with the same three notes, any of them works over a C chord in a song.',
          example: 'Play the C shape, then the A shape, then the G shape, listening for the same chord getting higher in pitch.',
          mistakes: ['Learning the shapes without finding the root. Fix: say the name of the root note in each shape.', 'Skipping the D shape because it has only four strings. Fix: it is the one that helps with melody.', 'Playing buzzy barres. Fix: use less pressure and roll the barre finger slightly onto its side.'],
          jazz: 'Jazz guitarists use small grips from every shape so they can find any chord near where they are.'
        },
        ex: [
          { t: 'Up the neck', d: 'C shape, A shape, G shape, E shape, D shape, one bar each.', play: st(C.C) + ' ' + st(C.A) + ' ' + st(C.G) + ' ' + st(C.E) + ' ' + st(C.D), bpm: 50 },
          { t: 'Down the neck', d: 'The same five shapes in reverse.', play: st(C.D) + ' ' + st(C.E) + ' ' + st(C.G) + ' ' + st(C.A) + ' ' + st(C.C), bpm: 50 },
          { t: 'Two neighbours', d: 'Move between the A shape and the G shape, then back.', play: st(C.A) + ' ' + st(C.G) + ' ' + st(C.A) + ' ' + st(C.G), bpm: 50 },
          { t: 'Pick the shape', d: 'Arpeggiate the E shape one note at a time.', play: run(C.E.split('+')), bpm: 60 }
        ],
        check: ['I can play C major in all five shapes', 'I can name the root in each shape', 'I understand that they are the same chord'],
        links: { theory: 'triads', ear: 'triads' }
      },
      {
        id: 'g5.2', title: 'CAGED in other keys', mins: 25,
        goals: ['Play G major in all five shapes', 'Move between shapes in a progression', 'Choose the nearest shape for the next chord'],
        warm: 'Play your five C shapes up the neck once, then back.',
        why: 'The system is the same in every key. Shift the shapes and the chord name changes. Knowing five places for each chord means the next chord is almost always nearby.',
        chunks: [
          { t: 'G major, five shapes', d: 'Here is the same system with G. The G shape is open, the E shape is at the third fret, the D shape is at the fifth, the C shape is at the seventh and the A shape is at the tenth.', eg: 'G major from the open shape up to the A shape.', play: st(GG.G) + ' ' + st(GG.E) + ' ' + st(GG.D) + ' ' + st(GG.C) + ' ' + st(GG.A) },
          { t: 'Shapes follow the cycle', d: 'The order never changes: G shape, E shape, D shape, C shape, A shape. They always appear in the order C, A, G, E, D, wrapping around, whatever the key.', eg: 'The cycle applied to G.', play: st(GG.E, 2) + ' ' + st(GG.D, 2) + ' ' + st(GG.C, 2) + ' ' + st(GG.A, 2) },
          { t: 'Same area, new chord', d: 'To play a different chord nearby, find the chord shape in the same area of the neck. C major at the fifth fret in the G shape sits next to G major in the D shape at the fifth fret. Work in one area instead of jumping.', eg: 'G in the D shape, then C in the G shape.', play: st(GG.D) + ' ' + st(C.G) },
          { t: 'A progression in one area', d: 'Play G, C and D in one spot on the neck, where the notes are close together. This sounds smoother than jumping to the open chords, and it shows why the shapes are useful.', eg: 'G (E shape), C (A shape), D (shape at the fifth fret).', play: st(GG.E) + ' ' + st(C.A) + ' ' + st('6/5+5/5+4/7+3/7+2/7+1/5') }
        ],
        more: {
          deeper: 'Each shape is a fingering of the same three notes. When you choose the shape, you also choose which note is on top, which changes how bright the chord sounds.',
          works: 'The shapes tile the neck: the top of one shape touches the bottom of the next. After the five, the pattern repeats an octave higher.',
          example: 'Play G, Em, C, D in the same area of the neck by using E shape, D shape and so on, rather than the open chords.',
          mistakes: ['Jumping up and down the neck for each chord. Fix: stay in one area.', 'Forgetting the root. Fix: say it as you play.', 'Trying all keys at once. Fix: master two keys first.'],
          jazz: 'Comping in jazz is often just choosing the nearest small shape for the next chord.'
        },
        ex: [
          { t: 'G in five places', d: 'Play each G shape for one bar.', play: st(GG.G) + ' ' + st(GG.E) + ' ' + st(GG.D) + ' ' + st(GG.C) + ' ' + st(GG.A), bpm: 50 },
          { t: 'Cycle in reverse', d: 'Come back down through the shapes.', play: st(GG.A) + ' ' + st(GG.C) + ' ' + st(GG.D) + ' ' + st(GG.E) + ' ' + st(GG.G), bpm: 50 },
          { t: 'G to C, close', d: 'G in the D shape, then C in the G shape.', play: st(GG.D) + ' ' + st(C.G) + ' ' + st(GG.D) + ' ' + st(C.G), bpm: 50 },
          { t: 'Three chords in one area', d: 'G, C, then D, with little movement.', play: st(GG.E) + ' ' + st(C.A) + ' ' + st('6/5+5/5+4/7+3/7+2/7+1/5') + ' ' + st(GG.E), bpm: 50 }
        ],
        check: ['I can play G major in five shapes', 'I know the shapes follow the same order in every key', 'I can play a progression staying in one area'],
        links: { theory: 'triads', ear: 'progressions' }
      },
      {
        id: 'g5.3', title: 'Major scale positions', mins: 25,
        goals: ['Play C major in three positions', 'Use three notes per string', 'Link two positions by a shared note'],
        warm: 'Play C major in open position, up and down, in even eighths.',
        why: 'A position keeps your hand in one place so you can play the whole scale without jumping. Three notes per string is smooth and fast, and it is the base for most lines.',
        chunks: [
          { t: 'Position at fret 1', d: 'Your first finger sits on the first fret. This version of C major begins on F on the low E string and uses three notes on each string, so it spans six strings.', eg: 'C major with first finger at fret 1.', play: run(P1) },
          { t: 'Position at fret 5', d: 'Slide the hand up so your first finger is on the fifth fret. The same notes, in a new shape, from A on the low E string.', eg: 'C major with first finger at fret 5.', play: run(P5) },
          { t: 'Position at fret 7', d: 'Move up again to the seventh fret. This one has a stretch for your fourth finger on the fourth string. The notes are still C major, now higher.', eg: 'C major with first finger at fret 7.', play: run(P7) },
          { t: 'Linking positions', d: 'Neighbouring positions share notes. Play the fret 5 position up, then shift on a shared note into the fret 7 position. Shifting with the first finger lets you move without a break.', eg: 'Fret 5 position up, fret 7 position on the way back.', play: run(P5.slice(0, 9)) + ' ' + run(P7.slice(6).reverse()) }
        ],
        more: {
          deeper: 'Seven positions cover the neck, one starting on each note of the scale. The three here are a start; the others fill the gaps. Learn them as neighbours, not as isolated shapes.',
          works: 'All positions use the same notes of the scale, so any of them works over C major. The one you choose depends on where your hand is already.',
          example: 'Play the first three notes of each string in the fret 5 position, then play a simple melody that goes up and down.',
          mistakes: ['Memorising the shape and not the notes. Fix: say the note names in one position.', 'Using the same finger to shift every time. Fix: practise shifting on both first and third fingers.', 'Stopping between positions. Fix: shift on a shared note.'],
          jazz: 'Jazz players use three-notes-per-string positions because they are even and fast under the fingers.'
        },
        ex: [
          { t: 'Position 1, up and down', d: 'First finger at fret 1.', play: run(P1.concat(back(P1))), bpm: 60 },
          { t: 'Position at 5, up and down', d: 'Even eighths.', play: run(P5.concat(back(P5))), bpm: 60 },
          { t: 'Position at 7, up and down', d: 'Watch the stretch on the D string.', play: run(P7.concat(back(P7))), bpm: 60 },
          { t: 'Groups of three', d: 'Play each string as three notes, then move to the next string.', play: '6/5:0.5 6/7:0.5 6/8:0.5 5/5:0.5 5/7:0.5 5/8:0.5 4/5:0.5 4/7:0.5 4/9:0.5 3/5:0.5 3/7:0.5 3/9:0.5', bpm: 60 }
        ],
        check: ['I can play C major in three positions', 'I can play three notes per string', 'I can shift from one position to the next'],
        links: { theory: 'major-scale', ear: 'scales' }
      },
      {
        id: 'g5.4', title: 'Pentatonic boxes and the blue note', mins: 25,
        goals: ['Play three A minor pentatonic boxes', 'Link boxes along the neck', 'Add the blue note'],
        warm: 'Play the fret 5 pentatonic box up and down in even eighths.',
        why: 'The pentatonic scale has five boxes that cover the neck. Knowing three of them lets you solo in any area, and the blue note adds the classic bluesy bend.',
        chunks: [
          { t: 'Box 1', d: 'The one you know, at the fifth fret. It is the home box for A minor pentatonic because the root is on the low E string, under your first finger.', eg: 'A minor pentatonic, box 1.', play: run(B1) },
          { t: 'Box 2', d: 'Slide up to the seventh fret. The shape is different, but the notes are the same five. It begins on C and ends on D.', eg: 'Box 2, around fret 7.', play: run(B2) },
          { t: 'Box 3', d: 'Move up again to around the tenth fret. This one starts on D. Together the three boxes cover almost two octaves of the scale.', eg: 'Box 3, around fret 10.', play: run(B3) },
          { t: 'The blue note', d: 'Add one note to the scale: the flat fifth. In A that is E flat, on the sixth fret of the A string. Passing through it gives the blues sound. Do not rest on it; slide through it.', eg: 'D, E flat, E in box 1.', play: '5/5:0.5 5/6:0.5 5/7:1 4/5:0.5 4/7:0.5 4/5:0.5 5/7:0.5 5/6:0.5 5/5:1' }
        ],
        more: {
          deeper: 'The pentatonic scale is a major scale with two notes left out, or a natural minor scale with two notes left out. The same five notes are a major pentatonic in the relative major, so the boxes are shared.',
          works: 'Each box has two notes on every string, and the boxes join end to end. The last two notes of one box are the first two of the next.',
          example: 'Play a four-note phrase in box 1, then repeat it in box 2 and box 3. The idea sounds the same in a new register.',
          mistakes: ['Staying in box 1 for ever. Fix: make yourself move once every few minutes.', 'Resting on the blue note. Fix: use it as a passing tone.', 'Playing the scale up and down only. Fix: use skips and repeated notes.'],
          jazz: 'In jazz you will use pentatonic ideas as a way to outline chords, with chromatic notes between them.'
        },
        ex: [
          { t: 'Box 1', d: 'Up and down.', play: run(B1.concat(back(B1))), bpm: 60 },
          { t: 'Box 2', d: 'Up and down, fret 7.', play: run(B2.concat(back(B2))), bpm: 60 },
          { t: 'Box 3', d: 'Up and down, fret 10.', play: run(B3.concat(back(B3))), bpm: 60 },
          { t: 'Blue note walk', d: 'Pass through E flat and carry on.', play: '5/5:0.5 5/6:0.5 5/7:0.5 4/5:0.5 4/7:0.5 4/5:0.5 5/7:0.5 5/6:0.5 5/5:1', bpm: 60 }
        ],
        check: ['I can play three pentatonic boxes', 'I know the root of each box', 'I can play the blue note as a passing tone'],
        links: { theory: 'pentatonic-blues', ear: 'scales' }
      },
      {
        id: 'g5.5', title: 'Modes on the neck', mins: 25,
        goals: ['Play D Dorian, G Mixolydian and F Lydian', 'Hear what is special about each mode', 'See they use the C major notes'],
        warm: 'Play C major in the fret 5 position, up and down.',
        why: 'A mode is a scale that uses the notes of a major scale but starts on a different note. Each has its own sound, and jazz uses them as the scales for chords.',
        chunks: [
          { t: 'Dorian', d: 'Start C major on its second note. D Dorian is D E F G A B C D. It sounds minor, with a brighter sixth than natural minor. Play it over a D minor chord.', eg: 'D Dorian on the A string.', play: run(DOR) },
          { t: 'Mixolydian', d: 'Start on the fifth note. G Mixolydian is G A B C D E F G. It is a major scale with a flat seventh, so it sounds like a dominant chord. Play it over G7.', eg: 'G Mixolydian from the low E string.', play: run(MIX) },
          { t: 'Lydian', d: 'Start on the fourth note. F Lydian is F G A B C D E F. It is major with a raised fourth, a bright dreamy sound. Play it over Fmaj7.', eg: 'F Lydian from the low E string.', play: run(LYD) },
          { t: 'Same notes, different home', d: 'All three use the notes of C major. What changes is which note feels like home, which depends on the chord underneath. Listen for the colour each one gives.', eg: 'C major, then D Dorian, then G Mixolydian.', play: run(['5/3', '5/5', '4/2', '4/3']) + ' ' + run(DOR.slice(0, 4)) + ' ' + run(MIX.slice(0, 4)) }
        ],
        more: {
          deeper: 'Modes are best learned by their sound and what chord they fit. Dorian fits minor seventh chords, Mixolydian fits dominant seventh chords and Lydian fits major seventh chords.',
          works: 'A mode is made by changing the home note. The step pattern shifts around, which gives each mode its character: Dorian has a major sixth, Mixolydian a flat seventh, Lydian a sharp fourth.',
          example: 'Play D Dorian over a D minor seventh chord, then switch to G Mixolydian over G7, then C major over Cmaj7. This is the sound of a ii V I.',
          mistakes: ['Thinking of modes as new shapes. Fix: think of them as the same notes with a new home.', 'Practising without a chord. Fix: strum the chord first and play the scale over it.', 'Trying all seven modes at once. Fix: learn Dorian, Mixolydian and Lydian first.'],
          jazz: 'Jazz teachers describe each chord quality by a mode. Dorian for m7, Mixolydian for 7 and Lydian for maj7 gets you through a lot of tunes.'
        },
        ex: [
          { t: 'D Dorian, up and down', d: 'A string to G string.', play: run(DOR.concat(back(DOR))), bpm: 60 },
          { t: 'G Mixolydian', d: 'From the low E string.', play: run(MIX.concat(back(MIX))), bpm: 60 },
          { t: 'F Lydian', d: 'From the low E string; listen for the raised fourth, B.', play: run(LYD.concat(back(LYD))), bpm: 60 },
          { t: 'Chord, then scale', d: 'A short Dm7 shape then D Dorian.', play: st('5/5+4/7+3/5+2/6', 2) + ' ' + run(DOR.slice(0, 5)), bpm: 60 }
        ],
        check: ['I can play Dorian, Mixolydian and Lydian', 'I know each one uses the notes of a major scale', 'I can say which chord each one fits'],
        links: { theory: 'modes', ear: 'scales' }
      }
    ]
  });
})();

/* Stage 6: triads on string sets, arpeggios, seventh chords. */
(function () {
  const run = (arr, b) => arr.map((x) => x + ':' + (b || 0.5)).join(' ');
  const back = (arr) => arr.slice(0, -1).reverse();
  const st = (c, b) => c + '!st:' + (b || 4);
  const T1 = { r: '3/5+2/5+1/3', i1: '3/9+2/8+1/8', i2: '3/0+2/1+1/0', m: '3/5+2/4+1/3' };
  const T2 = { r: '4/10+3/9+2/8', i1: '4/2+3/0+2/1', i2: '4/5+3/5+2/5' };
  const T3 = { r: '5/3+4/2+3/0', i1: '5/7+4/5+3/5', i2: '5/10+4/10+3/9' };
  const S = {
    Cmaj7: '5/3+4/2+3/0+2/0+1/0', Dm7: '4/0+3/2+2/1+1/1', G7: '6/3+5/2+4/0+3/0+2/0+1/1',
    Am7: '5/0+4/2+3/0+2/1+1/0', Fmaj7: '4/3+3/2+2/1+1/0', Cm7: '5/3+4/5+3/3+2/4+1/3', E7: '6/0+5/2+4/0+3/1+2/0+1/0'
  };
  const CARP = ['5/3', '4/2', '3/0', '2/1', '1/0'];
  const AARP = ['5/0', '4/2', '3/2', '2/1', '1/0'];
  const CARP8 = ['6/8', '5/7', '4/5', '3/5', '2/5', '1/3'];

  PP.GSTAGES.push({
    id: 6, title: 'Triads, Arpeggios and Seventh Chords', weeks: 'Weeks 19–24', level: 'Intermediate',
    blurb: 'Small chords on three strings, the same notes played one at a time, and the four-note chords that jazz is built from.',
    lessons: [
      {
        id: 'g6.1', title: 'Triads on three strings', mins: 25,
        goals: ['Play C major on the top three strings in all three inversions', 'Say which note is the lowest in each', 'Hear that the inversions are the same chord'],
        warm: 'Play open C, then the barre C at fret 8, and listen to the difference.',
        why: 'A triad on three adjacent strings is a small, clear chord that is easy to move. Jazz and funk guitar use them all the time because they leave room for the band.',
        chunks: [
          { t: 'Root position', d: 'The root is the lowest note. On the G, B and top E strings C major sits at the fifth fret, with the top E at the third fret. The notes, from the bottom, are C, E, G.', eg: 'C major, root position, strings 3-2-1.', play: st(T1.r) },
          { t: 'First inversion', d: 'Put the third in the bass. The lowest note is now E, then G, then C. Move up to fret 8 or 9 on the same three strings.', eg: 'C major, first inversion.', play: st(T1.i1) },
          { t: 'Second inversion', d: 'Put the fifth in the bass. The lowest note is G, then C, then E. This one is open: G string open, B string first fret, top E open.', eg: 'C major, second inversion.', play: st(T1.i2) },
          { t: 'Going up', d: 'Play root position, first inversion, then second inversion. The chord climbs the neck while staying the same chord. You will use this to move around a chord instead of jumping.', eg: 'All three in a row.', play: st(T1.r, 2) + ' ' + st(T1.i1, 2) + ' ' + st(T1.i2, 2) },
          { t: 'Minor too', d: 'To change C major to C minor, lower the third by one fret. On this string set the B string moves from the fifth fret to the fourth.', eg: 'C major, then C minor.', play: st(T1.r, 2) + ' ' + st(T1.m, 2) }
        ],
        more: {
          deeper: 'Each inversion has a different top note, which is the note a listener hears as the melody of the chord. Choose the inversion that puts the note you want on top.',
          works: 'Inversions rearrange the same notes. The chord name stays the same because the notes are still C, E and G.',
          example: 'Play a C chord, then an F chord, then a G chord, each as the nearest inversion on these three strings. The top note moves very little.',
          mistakes: ['Strumming past the three strings. Fix: pluck with fingers or mute with the picking hand.', 'Ignoring the bass note. Fix: say it aloud as you play.', 'Learning only one inversion. Fix: always practise all three.'],
          jazz: 'Three-string triads are the basis of jazz comping on guitar, with the seventh added later.'
        },
        ex: [
          { t: 'Three inversions', d: 'Play each as a block chord.', play: st(T1.r) + ' ' + st(T1.i1) + ' ' + st(T1.i2), bpm: 50 },
          { t: 'Arpeggiate each', d: 'Lowest to highest, one note at a time.', play: run(T1.r.split('+'), 1) + ' ' + run(T1.i1.split('+'), 1) + ' ' + run(T1.i2.split('+'), 1), bpm: 60 },
          { t: 'Up and down', d: 'Climb and come back.', play: st(T1.i2, 2) + ' ' + st(T1.r, 2) + ' ' + st(T1.i1, 2) + ' ' + st(T1.r, 2), bpm: 50 },
          { t: 'Major to minor', d: 'Change the third.', play: st(T1.r, 2) + ' ' + st(T1.m, 2) + ' ' + st(T1.r, 2) + ' ' + st(T1.m, 2), bpm: 50 }
        ],
        check: ['I can play a triad in three inversions on one string set', 'I know which note is in the bass', 'I can change major to minor'],
        links: { theory: 'inversions', ear: 'triads' }
      },
      {
        id: 'g6.2', title: 'Other string sets', mins: 25,
        goals: ['Play C major on strings 4-3-2 and 5-4-3', 'Pick the nearest voicing for the next chord', 'See the same shapes repeat on each set'],
        warm: 'Play your three top-string C triads, up and down.',
        why: 'Each set of three strings gives a different register. Knowing two or three sets lets you play a chord in the low, middle or high part of the neck without changing its name.',
        chunks: [
          { t: 'Strings 4-3-2', d: 'The D, G and B strings. Root position C sits at fret 10 on the D string, a high position, while the first inversion is open and low.', eg: 'C major, root position, strings 4-3-2.', play: st(T2.r) },
          { t: 'Three inversions here', d: 'The inversions on this set are open, near fret 5, and near fret 10. Play all three in a row and listen for the chord rising.', eg: 'First inversion, second inversion, root position.', play: st(T2.i1, 2) + ' ' + st(T2.i2, 2) + ' ' + st(T2.r, 2) },
          { t: 'Strings 5-4-3', d: 'The A, D and G strings. This set is lower and warmer. Root position is the open C chord without its top two strings.', eg: 'C major, strings 5-4-3.', play: st(T3.r) },
          { t: 'Three inversions here', d: 'First inversion at fret 7, second at fret 10. Again they are the same chord in different places.', eg: 'Root, first, second.', play: st(T3.r, 2) + ' ' + st(T3.i1, 2) + ' ' + st(T3.i2, 2) },
          { t: 'Choosing the set', d: 'For a bright sound take the top set. For a fuller sound take the middle sets. Moving between sets lets you keep your hand near the same fret.', eg: 'Top set, then middle set, then low set.', play: st(T1.r, 2) + ' ' + st(T2.i2, 2) + ' ' + st(T3.i1, 2) }
        ],
        more: {
          deeper: 'The shapes on the G and B strings shift because that pair is tuned a major third apart, unlike the other pairs, which are a fourth. Each set has its own shapes for this reason.',
          works: 'Four string sets cover the neck. Knowing all four gives you every inversion in every register.',
          example: 'Play C, F and G in root position on one string set, then in the nearest inversions on the same set.',
          mistakes: ['Learning one set only. Fix: add a new set each week.', 'Forgetting the root. Fix: name the root, then the third, then the fifth.', 'Letting the open strings ring unintentionally. Fix: mute with the fretting hand.'],
          jazz: 'Comping often alternates between two string sets so the bass note stays steady while the top changes.'
        },
        ex: [
          { t: 'Set 4-3-2', d: 'Three inversions, one bar each.', play: st(T2.i1) + ' ' + st(T2.i2) + ' ' + st(T2.r), bpm: 50 },
          { t: 'Set 5-4-3', d: 'Three inversions, one bar each.', play: st(T3.r) + ' ' + st(T3.i1) + ' ' + st(T3.i2), bpm: 50 },
          { t: 'Across sets', d: 'Top set, middle set, low set.', play: st(T1.r, 2) + ' ' + st(T2.i2, 2) + ' ' + st(T3.i1, 2) + ' ' + st(T3.i2, 2), bpm: 50 },
          { t: 'Arpeggio the middle set', d: 'One note at a time, root position.', play: run(T2.r.split('+'), 1) + ' ' + run(T2.i2.split('+'), 1), bpm: 60 }
        ],
        check: ['I can play C major on three string sets', 'I can name the inversion I am playing', 'I can move between sets'],
        links: { theory: 'inversions', ear: 'triads' }
      },
      {
        id: 'g6.3', title: 'Arpeggios across the neck', mins: 25,
        goals: ['Play C major and A minor arpeggios in open position', 'Play a C arpeggio at fret 5', 'Use alternate picking cleanly'],
        warm: 'Play a C major chord, then its notes one at a time.',
        why: 'An arpeggio is a chord played one note at a time. It is the quickest way to make a solo sound like it follows the chord.',
        chunks: [
          { t: 'C major in open position', d: 'The notes of the open C chord from the A string up: C, E, G, C, E. Pick them evenly, down and up.', eg: 'C major arpeggio.', play: run(CARP) },
          { t: 'A minor in open position', d: 'The same idea with Am: A, E, A, C, E. The only difference from C major is the bass note and the third, so listen for the change.', eg: 'A minor arpeggio.', play: run(AARP) },
          { t: 'A longer shape', d: 'Starting on the low E string at the eighth fret covers six strings: C, E, G, C, E, G. Slide your hand into position so the notes stay under your fingers.', eg: 'C major, six strings, fret 5 to 8.', play: run(CARP8) },
          { t: 'Up and back', d: 'Play the arpeggio up, then back down without repeating the top note. This gives a smooth, even line.', eg: 'C major up and down.', play: run(CARP.concat(back(CARP))) }
        ],
        more: {
          deeper: 'An arpeggio is just the chord tones in order. Once you know the chord tones you can start on any of them and move in any direction.',
          works: 'The ear hears the chord when the root, third and fifth are played in order, even at speed. That is why arpeggios work over chord changes.',
          example: 'Play a Cmaj arpeggio over a C chord, then an Am arpeggio over an Am chord, changing at each bar.',
          mistakes: ['Rushing the notes. Fix: use a metronome at 60 and speed up slowly.', 'Letting notes ring into each other. Fix: lift the fretting finger as soon as you move on.', 'Using only one shape. Fix: learn at least two per chord.'],
          jazz: 'Bebop lines are largely arpeggios with passing notes between them.'
        },
        ex: [
          { t: 'C major, up and down', d: 'Even eighths.', play: run(CARP.concat(back(CARP))), bpm: 60 },
          { t: 'A minor, up and down', d: 'Even eighths.', play: run(AARP.concat(back(AARP))), bpm: 60 },
          { t: 'C to Am', d: 'One arpeggio per bar, alternating.', play: run(CARP) + ' ' + run(AARP), bpm: 60 },
          { t: 'Six-string C', d: 'The long shape at fret 5 to 8.', play: run(CARP8.concat(back(CARP8))), bpm: 60 }
        ],
        check: ['I can play a major and a minor arpeggio', 'I can play them evenly', 'I can change from one chord to the next'],
        links: { theory: 'triads', ear: 'triads' }
      },
      {
        id: 'g6.4', title: 'Seventh chords', mins: 25,
        goals: ['Play Cmaj7, Dm7, G7, Am7 and Fmaj7 shapes', 'Hear major, minor and dominant sevenths', 'Play the ii V I in C'],
        warm: 'Play open C and G chords, then add the seventh by changing one note.',
        why: 'A seventh chord adds a fourth note and a richer sound. Jazz is built on them: major seventh for rest, minor seventh for movement, dominant seventh for tension.',
        chunks: [
          { t: 'Major seventh', d: 'Cmaj7 is C, E, G, B. The open shape is the C chord with the first finger lifted, so the B string rings open. It sounds calm and a little dreamy.', eg: 'Cmaj7, open.', play: st(S.Cmaj7) },
          { t: 'Minor seventh', d: 'Dm7 is D, F, A, C. It is a small shape on the top four strings. It sounds soft and a little sad.', eg: 'Dm7, open.', play: st(S.Dm7) },
          { t: 'Dominant seventh', d: 'G7 is G, B, D, F. It is the open G chord with the top note changed to F. It sounds tense and wants to resolve to C.', eg: 'G7, open.', play: st(S.G7) },
          { t: 'ii V I', d: 'Play Dm7, G7, Cmaj7 in turn. This is the most common progression in jazz. The tension builds on G7 and is released on Cmaj7.', eg: 'Dm7, G7, Cmaj7.', play: st(S.Dm7) + ' ' + st(S.G7) + ' ' + st(S.Cmaj7) },
          { t: 'More shapes', d: 'Am7 is the open Am with the third finger lifted. Fmaj7 is a small shape on the top four strings. Cm7 is a barre shape at fret 3 and is useful in minor keys.', eg: 'Am7, Fmaj7, Cm7.', play: st(S.Am7, 2) + ' ' + st(S.Fmaj7, 2) + ' ' + st(S.Cm7, 2) }
        ],
        more: {
          deeper: 'Each seventh chord is a triad with one more note a third above the fifth. The kind of seventh sets the chord quality.',
          works: 'The dominant seventh contains a tritone between its third and its seventh. That is the source of its tension, and it resolves when both notes move a step.',
          example: 'Play E7 and then Am7. The G sharp in E7 pulls toward the A, and the D drops to C.',
          mistakes: ['Muting the seventh. Fix: check every string rings.', 'Playing them all the same way. Fix: listen for the difference between major, minor and dominant.', 'Skipping the bass note. Fix: say the root as you play.'],
          jazz: 'In jazz you often drop the fifth and play only root, third and seventh, which makes the chord lighter.'
        },
        ex: [
          { t: 'Five shapes', d: 'Each for one bar.', play: st(S.Cmaj7) + ' ' + st(S.Dm7) + ' ' + st(S.G7) + ' ' + st(S.Am7) + ' ' + st(S.Fmaj7), bpm: 50 },
          { t: 'ii V I in C', d: 'Dm7, G7, Cmaj7, two beats each then a full bar.', play: st(S.Dm7, 2) + ' ' + st(S.G7, 2) + ' ' + st(S.Cmaj7, 4), bpm: 50 },
          { t: 'Arpeggiate G7', d: 'G, B, D, F one note at a time.', play: run(['6/3', '5/2', '4/0', '1/1', '4/0', '5/2', '6/3'], 1), bpm: 60 },
          { t: 'Arpeggiate Dm7', d: 'D, A, C, F.', play: run(['4/0', '3/2', '2/1', '1/1', '2/1', '3/2', '4/0'], 1), bpm: 60 }
        ],
        check: ['I can play major, minor and dominant sevenths', 'I can play a ii V I', 'I can hear the difference between them'],
        links: { theory: 'seventh-chords', ear: 'sevenths' }
      }
    ]
  });
})();

/* Stage 7: drop 2 and drop 3 voicings, ii-V-I, comping. */
(function () {
  const st = (c, b) => c + '!st:' + (b || 4);
  const run = (arr, b) => arr.map((x) => x + ':' + (b || 0.5)).join(' ');
  // Drop 2 on strings 4-3-2-1 (Cmaj7)
  const D2 = { root: '4/10+3/12+2/12+1/12', i1: '4/2+3/4+2/1+1/3', i2: '4/5+3/5+2/5+1/7', i3: '4/9+3/9+2/8+1/8' };
  // ii V I on strings 5-4-3-2, voice-led (C)
  const C = { ii: '5/3+4/3+3/2+2/3', V: '5/2+4/3+3/0+2/3', I: '5/2+4/2+3/0+2/1' };
  // same shapes two frets up (key of D)
  const Dk = { ii: '5/5+4/5+3/4+2/5', V: '5/4+4/5+3/2+2/5', I: '5/4+4/4+3/2+2/3' };
  // Drop 3 on strings 6-4-3-2
  const D3 = { Cmaj7: '6/8+4/9+3/9+2/8', Dm7: '6/10+4/10+3/10+2/10', G7: '6/3+4/3+3/4+2/3' };
  const parts = (s) => s.split('+');

  PP.GSTAGES.push({
    id: 7, title: 'Drop 2, Drop 3, ii-V-I and Comping', weeks: 'Weeks 25–30', level: 'Advanced',
    blurb: 'Four-note chords that sit well under a melody, how they connect, and how to play them in a rhythm that supports a band.',
    lessons: [
      {
        id: 'g7.1', title: 'Drop 2 voicings', mins: 30,
        goals: ['Explain what drop 2 means', 'Play Cmaj7 in four inversions on strings 4-3-2-1', 'Find the root in each shape'],
        warm: 'Play your Cmaj7, Dm7 and G7 open shapes from the seventh-chord lesson.',
        why: 'Drop 2 voicings squeeze a seventh chord onto four adjacent strings. They are compact, they sound clear and they are the standard jazz guitar chord.',
        chunks: [
          { t: 'What drop 2 means', d: 'Start with a seventh chord stacked close together, such as C E G B. Take the second note from the top, G, and move it down an octave. You get G C E B. The same four notes, spread over a wider range.', eg: 'Cmaj7, with G in the bass.', play: st(D2.i2) },
          { t: 'Root in the bass', d: 'Played with the root lowest the notes read C, G, B, E. On strings 4-3-2-1 this is high on the neck, with every note at fret 12 except the root at fret 10.', eg: 'Cmaj7, root in the bass.', play: st(D2.root) },
          { t: 'First inversion', d: 'The third is lowest: E, B, C, G. It sits near the nut, around frets 1 to 4.', eg: 'Cmaj7, third in the bass.', play: st(D2.i1) },
          { t: 'Third inversion', d: 'The seventh is lowest: B, E, G, C. It lies near fret 8 and 9. Together with the others this gives four places to play the chord.', eg: 'Cmaj7, seventh in the bass.', play: st(D2.i3) },
          { t: 'All four', d: 'Play them from low to high, as one chord climbing the neck: first inversion, second, third, and then root position.', eg: 'The four inversions in order.', play: st(D2.i1, 2) + ' ' + st(D2.i2, 2) + ' ' + st(D2.i3, 2) + ' ' + st(D2.root, 2) }
        ],
        more: {
          deeper: 'Each inversion has a different note on top. The top note carries the melody of the chord, so choose the inversion by the note you want the listener to follow.',
          works: 'Moving the second voice down an octave opens the gap between the middle notes. That avoids the crowded sound of close seventh chords.',
          example: 'Play Cmaj7 first inversion, then Fmaj7 in the nearest inversion on the same four strings. Two or three notes stay in place.',
          mistakes: ['Strumming across the string set. Fix: use fingers or mute the strings outside it.', 'Learning the shape without the root. Fix: say the root before you play.', 'Using only one inversion. Fix: practise all four on one chord.'],
          jazz: 'Most jazz guitarists play drop 2 chords on strings 5-4-3-2 and 4-3-2-1 for nearly everything.'
        },
        ex: [
          { t: 'Four inversions', d: 'One bar each, lowest to highest.', play: st(D2.i1) + ' ' + st(D2.i2) + ' ' + st(D2.i3) + ' ' + st(D2.root), bpm: 50 },
          { t: 'Arpeggiate each', d: 'Bottom to top, one note at a time.', play: run(parts(D2.i1), 1) + ' ' + run(parts(D2.i2), 1) + ' ' + run(parts(D2.i3), 1), bpm: 60 },
          { t: 'Up and back', d: 'Climb and come down.', play: st(D2.i1, 2) + ' ' + st(D2.i2, 2) + ' ' + st(D2.i3, 2) + ' ' + st(D2.i2, 2) + ' ' + st(D2.i1, 4), bpm: 50 }
        ],
        check: ['I can explain drop 2', 'I can play a seventh chord in four inversions', 'I know the root of each'],
        links: { theory: 'voicings', ear: 'sevenths' }
      },
      {
        id: 'g7.2', title: 'Drop 3 voicings', mins: 25,
        goals: ['Explain what drop 3 means', 'Play Cmaj7, Dm7 and G7 with a root on the sixth string', 'Hear the bass line they create'],
        warm: 'Play the four Cmaj7 drop 2 inversions.',
        why: 'Drop 3 chords put the root on a low string and skip one string, which gives a fuller sound and a clear bass line. They suit solo guitar and playing without a bass player.',
        chunks: [
          { t: 'What drop 3 means', d: 'Take the third note from the top of a close seventh chord and drop it an octave. For C E G B that note is E, giving E C G B. Rearranged with the root lowest, the notes read C, B, E, G.', eg: 'Cmaj7 with the root on the sixth string.', play: st(D3.Cmaj7) },
          { t: 'Skipping a string', d: 'The shape uses strings 6, 4, 3 and 2. The fifth string is left out. Mute it with the side of the fretting finger that plays the sixth string.', eg: 'Dm7: all fingers on fret 10.', play: st(D3.Dm7) },
          { t: 'Dominant seventh', d: 'G7 reads G, F, B, D. The seventh F and the third B are the notes that make it dominant, and they sit next to each other.', eg: 'G7 near the nut.', play: st(D3.G7) },
          { t: 'ii V I bass line', d: 'Play Dm7, G7 and Cmaj7 in turn. The bass walks D, G, C, the roots of the chords, and the top voices move only a little.', eg: 'Dm7, G7, Cmaj7.', play: st(D3.Dm7, 2) + ' ' + st(D3.G7, 2) + ' ' + st(D3.Cmaj7, 4) }
        ],
        more: {
          deeper: 'Drop 3 chords have a larger gap between the bass and the next note than drop 2. This is why they ring like a piano chord with the left hand low.',
          works: 'The low root anchors the chord, and the upper three notes form a drop 2 style cluster. Together they cover the full range of the instrument.',
          example: 'Play a bass note on the sixth string, then a drop 3 chord above it, and listen for the two layers.',
          mistakes: ['Hitting the muted fifth string. Fix: lightly touch it with the fretting finger.', 'Playing it too loudly. Fix: pluck, do not strum.', 'Reaching for fret 10 shapes too early. Fix: start with the G7 shape near the nut.'],
          jazz: 'Used for ballads and solo guitar when there is no bass player.'
        },
        ex: [
          { t: 'Three shapes', d: 'One bar each.', play: st(D3.Dm7) + ' ' + st(D3.G7) + ' ' + st(D3.Cmaj7), bpm: 50 },
          { t: 'Arpeggiate', d: 'Bottom to top, one note at a time.', play: run(parts(D3.Cmaj7), 1) + ' ' + run(parts(D3.Dm7), 1) + ' ' + run(parts(D3.G7), 1), bpm: 60 },
          { t: 'Bass then chord', d: 'Play the bass note, then the chord.', play: '6/8:1 ' + st(D3.Cmaj7, 3) + ' 6/10:1 ' + st(D3.Dm7, 3), bpm: 50 }
        ],
        check: ['I can explain drop 3', 'I can play three chords with a sixth-string root', 'I hear the bass line'],
        links: { theory: 'voicings', ear: 'sevenths' }
      },
      {
        id: 'g7.3', title: 'ii-V-I on the guitar', mins: 30,
        goals: ['Play Dm7, G7 and Cmaj7 with the smallest possible moves', 'Name the guide tones', 'Move the pattern to the key of D'],
        warm: 'Play the three drop 3 chords from the last lesson.',
        why: 'The ii V I is the most common sequence in jazz. If you can play it smoothly in one place on the neck, you can move it into every key.',
        chunks: [
          { t: 'Three chords, one place', d: 'Use strings 5-4-3-2. Dm7 is C F A D, G7 is B F G D and Cmaj7 is B E G C. All three sit between frets 0 and 3.', eg: 'Dm7, G7, Cmaj7 on strings 5-4-3-2.', play: st(C.ii, 2) + ' ' + st(C.V, 2) + ' ' + st(C.I, 4) },
          { t: 'Smallest possible moves', d: 'From Dm7 to G7 the C falls to B and the A falls to G. The F and D do not move. From G7 to Cmaj7 the F falls to E and the D falls to C. Only two notes move each time.', eg: 'Watch the top and bottom notes.', play: st(C.ii, 2) + ' ' + st(C.V, 2) + ' ' + st(C.I, 2) + ' ' + st(C.V, 2) },
          { t: 'Guide tones', d: 'The third and seventh of each chord define it. In Dm7 they are F and C, in G7 B and F, in Cmaj7 E and B. The seventh of one chord falls to the third of the next: C to B, then F to E.', eg: 'Play only the guide tones.', play: '4/3:1 5/3:1 4/3:1 5/2:1 4/2:1 5/2:1' },
          { t: 'Another key', d: 'Slide every shape up two frets. Now you are playing Em7, A7 and Dmaj7, a ii V I in D. The shapes stay the same and only the position changes.', eg: 'ii V I in D.', play: st(Dk.ii, 2) + ' ' + st(Dk.V, 2) + ' ' + st(Dk.I, 4) }
        ],
        more: {
          deeper: 'The voice-leading rule is that each note moves by the smallest step to reach the next chord. When a note can stay, it stays.',
          works: 'Common tones hold the harmony together and the stepwise moves make the change sound inevitable.',
          example: 'Play the ii V I while humming the top note. It moves D, D, C.',
          mistakes: ['Jumping to a new place on the neck for each chord. Fix: look for the nearest shape.', 'Ignoring which note is the root. Fix: name each chord as you play it.', 'Playing all chords at the same volume. Fix: let the Cmaj7 be softer, as it is the point of rest.'],
          jazz: 'Most standards are chains of ii V I progressions in different keys.'
        },
        ex: [
          { t: 'ii V I in C', d: 'Two beats, two beats, then a full bar.', play: st(C.ii, 2) + ' ' + st(C.V, 2) + ' ' + st(C.I, 4), bpm: 50 },
          { t: 'ii V I in D', d: 'The same shapes two frets up.', play: st(Dk.ii, 2) + ' ' + st(Dk.V, 2) + ' ' + st(Dk.I, 4), bpm: 50 },
          { t: 'Both keys', d: 'C then D, back to back.', play: st(C.ii, 2) + ' ' + st(C.V, 2) + ' ' + st(C.I, 4) + ' ' + st(Dk.ii, 2) + ' ' + st(Dk.V, 2) + ' ' + st(Dk.I, 4), bpm: 50 },
          { t: 'Arpeggiate the line', d: 'Each chord bottom to top.', play: run(parts(C.ii), 1) + ' ' + run(parts(C.V), 1) + ' ' + run(parts(C.I), 1), bpm: 60 }
        ],
        check: ['I can play a ii V I with small moves', 'I can name the guide tones', 'I can move it to another key'],
        links: { theory: 'ii-v-i', ear: 'progressions' }
      },
      {
        id: 'g7.4', title: 'Comping rhythms', mins: 25,
        goals: ['Play the Charleston rhythm', 'Anticipate the next chord by an eighth note', 'Comp a ii V I over four bars'],
        warm: 'Play the ii V I in C, one chord per bar.',
        why: 'Comping is how a guitar supports a band. A short, offbeat chord leaves space for the soloist and the bass, and makes the groove swing.',
        chunks: [
          { t: 'Charleston', d: 'Play on beat 1 for a beat and a half, then again on the and of 2, then rest for two beats. It is the classic jazz comping rhythm.', eg: 'G7 in the Charleston rhythm.', play: st(C.V, 1.5) + ' ' + st(C.V, 0.5) + ' _:2' },
          { t: 'Keep it short', d: 'Lift the fretting fingers a little after each hit so the chord stops and the rest is silent. Space is part of the rhythm.', eg: 'Dm7, with a rest.', play: st(C.ii, 1.5) + ' ' + st(C.ii, 0.5) + ' _:2' },
          { t: 'Anticipation', d: 'Play the next chord an eighth note early, on the and of 4. It pushes the music forward.', eg: 'Dm7, then G7 on the and of 4.', play: st(C.ii, 1.5) + ' _:2 ' + st(C.ii, 0.5) + ' ' + st(C.V, 0.5) + ' _:3.5' },
          { t: 'Four bars', d: 'Comp Dm7, G7, Cmaj7 and a bar of rest. Use the Charleston in each bar and vary it, such as a chord on beat 2 instead.', eg: 'ii V I with Charleston.', play: st(C.ii, 1.5) + ' ' + st(C.ii, 0.5) + ' _:2 ' + st(C.V, 1.5) + ' ' + st(C.V, 0.5) + ' _:2 ' + st(C.I, 1.5) + ' ' + st(C.I, 0.5) + ' _:2' }
        ],
        more: {
          deeper: 'The rhythm matters as much as the notes. Many players use only two or three rhythms and change them subtly, so the effect is a conversation with the soloist.',
          works: 'A short chord on an offbeat leaves the downbeat to the bass and the drums. Together they give the band a layered pulse.',
          example: 'Play the Charleston on a G7 for four bars and move one hit later each time.',
          mistakes: ['Letting chords ring. Fix: release the pressure quickly.', 'Playing every beat. Fix: count the rests aloud.', 'Rushing. Fix: use a metronome on beats 2 and 4.'],
          jazz: 'Freddie Green played one chord on every beat; most others mix Charleston, anticipation and rests.'
        },
        ex: [
          { t: 'Charleston on G7', d: 'Two bars.', play: st(C.V, 1.5) + ' ' + st(C.V, 0.5) + ' _:2 ' + st(C.V, 1.5) + ' ' + st(C.V, 0.5) + ' _:2', bpm: 70 },
          { t: 'Comp the ii V I', d: 'One bar each.', play: st(C.ii, 1.5) + ' ' + st(C.ii, 0.5) + ' _:2 ' + st(C.V, 1.5) + ' ' + st(C.V, 0.5) + ' _:2 ' + st(C.I, 1.5) + ' ' + st(C.I, 0.5) + ' _:2', bpm: 70 },
          { t: 'Anticipated change', d: 'Land on G7 an eighth early.', play: st(C.ii, 1.5) + ' _:2 ' + st(C.ii, 0.5) + ' ' + st(C.V, 0.5) + ' _:3.5', bpm: 70 }
        ],
        check: ['I can play the Charleston', 'I can anticipate a change', 'I can leave space'],
        links: { theory: 'comping', ear: 'progressions' }
      }
    ]
  });
})();

/* Stage 8: improvising with chord tones and guide tones, chord-melody, writing your own tune. */
(function () {
  const st = (c, b) => c + '!st:' + (b || 4);
  const C = { ii: '5/3+4/3+3/2+2/3', V: '5/2+4/3+3/0+2/3', I: '5/2+4/2+3/0+2/1' };
  // chord tone lines (single notes), C major, first position
  const Dm = '4/0:1 4/3:1 3/2:1 2/1:1';
  const G7 = '4/5:1 3/4:1 2/3:1 1/1:1';
  const CM = '5/3:1 4/2:1 3/0:1 3/4:1';
  const motif = '3/0:1 3/2:1 3/4:1 2/1:2';

  PP.GSTAGES.push({
    id: 8, title: 'Improvising, Chord-Melody and Your Own Tune', weeks: 'Weeks 31–36', level: 'Advanced',
    blurb: 'Use chord tones and guide tones to make a solo that follows the harmony, play melody and chords together, and write a short tune of your own.',
    lessons: [
      {
        id: 'g8.1', title: 'Soloing with chord tones', mins: 30,
        goals: ['Play the chord tones of Dm7, G7 and Cmaj7 as lines', 'Land on a chord tone on beat 1 of each bar', 'Link two chords with one step'],
        warm: 'Play the ii V I voicings from the last stage.',
        why: 'A solo sounds right when it lands on notes that belong to the chord. Chord tones are the safest landing places, and everything between them is decoration.',
        chunks: [
          { t: 'Dm7 as a line', d: 'Play the chord one note at a time: D, F, A, C. This is an arpeggio, and it is the skeleton of a Dm7 phrase.', eg: 'Dm7 chord tones.', play: Dm },
          { t: 'G7 as a line', d: 'G, B, D, F. The B and F are the notes that give G7 its pull towards C.', eg: 'G7 chord tones.', play: G7 },
          { t: 'Cmaj7 as a line', d: 'C, E, G, B. Resting on one of these notes at the end of a phrase gives the ear a sense of arrival.', eg: 'Cmaj7 chord tones.', play: CM },
          { t: 'Join them', d: 'Play one line after the other. The last note of each line is one step from the first note of the next: C to B, then F to E. Smooth joins are what make a solo sound planned.', eg: 'Three chords, three lines.', play: Dm + ' ' + G7 + ' ' + CM },
          { t: 'Add a passing note', d: 'Put one note between two chord tones. A step from the scale makes the line more melodic and keeps the chord tones on the strong beats.', eg: 'D, E, F, then A, C.', play: '4/0:1 4/2:0.5 4/3:0.5 3/2:1 2/1:1' }
        ],
        more: {
          deeper: 'Beats 1 and 3 are the strong beats in four-four. Put chord tones there and let the passing notes fall on beats 2 and 4 or on the offbeat eighths.',
          works: 'The ear hears the harmony through the notes that land on strong beats. Everything else is heard as movement between them.',
          example: 'Play only the first note of each bar, a chord tone, and sing the rest in your head.',
          mistakes: ['Running scales with no landing places. Fix: choose the note you want to end on first.', 'Always starting on the root. Fix: begin on a third or seventh.', 'Playing too many notes. Fix: leave a bar of rest.'],
          jazz: 'Bebop players outline the chord tones with eighth-note lines and add chromatic passing notes between them.'
        },
        ex: [
          { t: 'Three lines', d: 'One bar each.', play: Dm + ' ' + G7 + ' ' + CM, bpm: 60 },
          { t: 'Passing note', d: 'Add one step note.', play: '4/0:1 4/2:0.5 4/3:0.5 3/2:1 2/1:1 ' + G7, bpm: 60 },
          { t: 'Chord, then line', d: 'Hear the chord, then play its tones.', play: st(C.ii, 4) + ' ' + Dm + ' ' + st(C.V, 4) + ' ' + G7, bpm: 50 }
        ],
        check: ['I can play chord tones as a line', 'I land on a chord tone on beat 1', 'I can join two chords smoothly'],
        links: { theory: 'guide-tones', ear: 'progressions' }
      },
      {
        id: 'g8.2', title: 'Guide-tone lines', mins: 25,
        goals: ['Name the third and seventh of each chord', 'Play a guide-tone line through a ii V I', 'Build a phrase around it'],
        warm: 'Play the chord tones of Dm7, G7 and Cmaj7.',
        why: 'The third and the seventh say what kind of chord it is. A line made only of them is the simplest solo that still follows the harmony.',
        chunks: [
          { t: 'Third and seventh', d: 'In Dm7 they are F and C, in G7 B and F, in Cmaj7 E and B. The root and fifth tell you less, because many chords share them.', eg: 'The guide tones of Dm7.', play: '2/6:2 2/1:2' },
          { t: 'One line through the changes', d: 'Play F, then F again, then E. That is the third of Dm7, the seventh of G7 and the third of Cmaj7. A line with one small drop at the end of the progression.', eg: 'F, F, E.', play: '2/6:2 2/6:2 2/5:4' },
          { t: 'The other line', d: 'Start on the sevenths instead: C, then B, then B. The third of G7 takes over from the seventh of Dm7, one step down.', eg: 'C, B, B.', play: '2/1:2 2/0:2 2/0:4' },
          { t: 'Decorate it', d: 'Add notes before and after each guide tone, such as the scale step above, and you have a solo built on the harmony.', eg: 'C, D, C, then B.', play: '2/3:0.5 2/1:0.5 2/3:0.5 2/1:0.5 2/0:2 2/0:4' }
        ],
        more: {
          deeper: 'Because each chord resolves by a step, the guide tones form a short melody that you could play on its own. Many standards have melodies close to this line.',
          works: 'A third and a seventh together imply the full chord, so the listener fills in the rest. That frees the solo from playing every chord tone.',
          example: 'Play the ii V I with a drop 2 chord on beat 1 and the guide-tone line above it.',
          mistakes: ['Playing the line too fast. Fix: sustain each note for a full bar.', 'Mixing up the third and the seventh. Fix: spell each chord out loud.', 'Ignoring the sound of the resolution. Fix: finish on the third of the I chord.'],
          jazz: 'Players use guide-tone lines to practise a new tune and to hear the changes without a band.'
        },
        ex: [
          { t: 'Thirds line', d: 'F, F, E.', play: '2/6:2 2/6:2 2/5:4', bpm: 60 },
          { t: 'Sevenths line', d: 'C, B, B.', play: '2/1:2 2/0:2 2/0:4', bpm: 60 },
          { t: 'With chords', d: 'Chord, then its guide tone.', play: st(C.ii, 2) + ' 2/6:2 ' + st(C.V, 2) + ' 2/6:2 ' + st(C.I, 2) + ' 2/5:2', bpm: 55 }
        ],
        check: ['I can name the third and seventh', 'I can play a guide-tone line', 'I hear the line resolve'],
        links: { theory: 'guide-tones', ear: 'degrees' }
      },
      {
        id: 'g8.3', title: 'Chord-melody', mins: 30,
        goals: ['Play a melody note with a chord underneath', 'Alternate chords and single notes', 'Keep the melody on top'],
        warm: 'Play the guide-tone line with each chord.',
        why: 'Chord-melody lets one guitar play a tune and its harmony together. It is how you play solo, with no band.',
        chunks: [
          { t: 'Melody on top', d: 'Pick a melody note on the first or second string and build the chord under it. The top note must be the highest sound in the shape.', eg: 'G on the first string, with Cmaj7 below.', play: '1/3+3/0+4/2+5/3!st:4' },
          { t: 'Chord, then note', d: 'You cannot sustain a chord and play a note on the same string, so alternate. Play a chord on the strong beat and a single note on the weak one.', eg: 'Chord, then a note, then a chord.', play: st(C.ii, 2) + ' 1/1:1 1/3:1 ' + st(C.V, 2) + ' 1/1:1 1/0:1' },
          { t: 'Walk the bass', d: 'Between chords play one bass note on a low string. It joins the chords and gives the sense of a bass player.', eg: 'D, G, then C in the bass.', play: '5/5:1 ' + st(C.ii, 1) + ' 5/2:1 ' + st(C.V, 1) },
          { t: 'Put it together', d: 'Play the ii V I with a simple melody on the top string, as an original tune of your own, and keep the melody louder than the chords.', eg: 'ii V I with a top line.', play: st(C.ii, 2) + ' 1/1:1 1/3:1 ' + st(C.V, 2) + ' 1/1:1 1/0:1 ' + st(C.I, 4) }
        ],
        more: {
          deeper: 'Reduce the chords to the guide tones and a bass note when the melody moves quickly. A three-note chord is often clearer than a full one.',
          works: 'The ear follows the highest line as the tune and hears the rest as accompaniment, so the melody stands out if it is the top voice.',
          example: 'Take a melody you wrote and put one chord under each long note.',
          mistakes: ['Covering the melody with a loud chord. Fix: play chords softer than the melody.', 'Using full shapes on every note. Fix: leave out notes that clutter.', 'Dropping the rhythm. Fix: count the pulse while the chords ring.'],
          jazz: 'Solo guitarists play the melody on the top strings and fill the gaps with chords and bass notes.'
        },
        ex: [
          { t: 'Melody over one chord', d: 'A top note and chord.', play: '1/3+3/0+4/2+5/3!st:4', bpm: 50 },
          { t: 'Alternate', d: 'Chords and notes.', play: st(C.ii, 2) + ' 1/1:1 1/3:1 ' + st(C.V, 2) + ' 1/1:1 1/0:1', bpm: 50 },
          { t: 'Full ii V I', d: 'With a top line.', play: st(C.ii, 2) + ' 1/1:1 1/3:1 ' + st(C.V, 2) + ' 1/1:1 1/0:1 ' + st(C.I, 4), bpm: 50 }
        ],
        check: ['I can keep the melody on top', 'I can alternate chords and notes', 'I can play a short chord-melody'],
        links: { theory: 'melody', ear: 'progressions' }
      },
      {
        id: 'g8.4', title: 'Write your own tune', mins: 35,
        goals: ['Make a four-note motif', 'Repeat and vary it over a ii V I', 'Finish on a chord tone'],
        warm: 'Play the guide-tone line and the chord-melody from the last lessons.',
        why: 'Writing a tune puts everything together: chords, chord tones, rhythm and phrasing. It also makes the guitar yours.',
        chunks: [
          { t: 'A small motif', d: 'Choose three or four notes with a rhythm you like. A motif is the seed of the tune and should be easy to hum.', eg: 'G, A, B, then a longer C.', play: motif },
          { t: 'Repeat it', d: 'Play the motif again, one scale step higher. The ear hears it as the same idea, now changed, which is how a tune holds together.', eg: 'A, B, C, then a longer D.', play: '3/2:1 3/4:1 2/1:1 2/3:2' },
          { t: 'Answer it', d: 'End with a phrase that goes down and lands on a chord tone of the last chord. It gives the sense of a question and an answer.', eg: 'A falling answer on C.', play: '2/3:1 2/1:1 3/4:1 3/2:1 3/0:4' },
          { t: 'Add the chords', d: 'Put the ii V I underneath: Dm7 for the first phrase, G7 for the second and Cmaj7 for the answer. Write down your tune and the chords so you can play it again.', eg: 'Motif with the three chords.', play: st(C.ii, 4) + ' ' + motif + ' ' + st(C.V, 4) + ' 3/2:1 3/4:1 2/1:1 2/3:2 ' + st(C.I, 4) + ' 3/0:4' }
        ],
        more: {
          deeper: 'Keep the rhythm of the motif the same when you change the notes, or keep the notes and change the rhythm. Changing one thing at a time keeps the idea recognisable.',
          works: 'Repetition makes a tune memorable and variation keeps it interesting. A good tune uses both in roughly equal measure.',
          example: 'Write an eight-bar tune: motif, repeat, new idea, answer, over a ii V I and a I chord.',
          mistakes: ['Writing too many ideas. Fix: use one motif for the whole tune.', 'Ending on a note that does not belong to the chord. Fix: check the last note against the chord.', 'Forgetting to record it. Fix: write the tab or record yourself.'],
          jazz: 'Many jazz tunes are built from a short motif that is moved around the changes.'
        },
        ex: [
          { t: 'Play the motif', d: 'Four notes.', play: motif, bpm: 70 },
          { t: 'Motif and repeat', d: 'The second time one step higher.', play: motif + ' 3/2:1 3/4:1 2/1:1 2/3:2', bpm: 70 },
          { t: 'The whole tune', d: 'With chords.', play: st(C.ii, 4) + ' ' + motif + ' ' + st(C.V, 4) + ' 3/2:1 3/4:1 2/1:1 2/3:2 ' + st(C.I, 4) + ' 3/0:4', bpm: 60 }
        ],
        check: ['I can write a motif', 'I can repeat and vary it', 'I can finish on a chord tone'],
        links: { theory: 'forms', ear: 'progressions' }
      }
    ]
  });
})();
