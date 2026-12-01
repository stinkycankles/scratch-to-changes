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
