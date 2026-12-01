/* data-theory.js: reference topics. Section kinds: {h, html, widget:[name, init], table:{head, rows}, presets:[[label, presetId]]} */
window.PP = window.PP || {};
PP.THEORY = [
  {
    id: 'notes', group: 'Foundations', title: 'The keyboard and note names',
    intro: 'Twelve keys repeat all the way up the piano. Once you know the pattern, you can find any note from any other, without counting from the bottom of the keyboard.',
    sections: [
      { h: 'Seven letters, twelve keys', html: '<p>The white keys are named A B C D E F G, then the names start again. Between most white keys sits a black key. There is no black key between <b>B and C</b> or between <b>E and F</b>, which is why those pairs are half steps apart even though both notes are white.</p><p>Count all the keys from one C to the next and you pass twelve different notes before the pattern repeats: seven white and five black. The distance from a note to the next one with the same name is an <b>octave</b>. Two notes an octave apart sound like the same note in a higher or lower voice, which is why they share a name.</p>', widget: ['keys'] },
      { h: 'Finding your way by the black keys', html: '<p>Do not look for the white keys first. Look at the black keys, which come in alternating groups of <b>two</b> and <b>three</b>. Every white key has a fixed place relative to those groups:</p><ul><li><b>C</b> is the white key just left of each group of two. <b>D</b> sits between the two black keys, and <b>E</b> is just to the right.</li><li><b>F</b> is the white key just left of each group of three. <b>G</b> and <b>A</b> sit between the three black keys, and <b>B</b> is just to the right.</li></ul><p>This works with your eyes closed too. Run a finger along the black keys, feel for a group of two, and you are next to C. Pianists use this all the time to find a position without looking down, so practise it early.</p>' },
      { h: 'Half steps and whole steps', html: '<p>A <b>half step</b> (also called a semitone) is the distance from one key to the very next key, black or white, with nothing in between. C to C♯ is a half step, and so is E to F. A <b>whole step</b> (a tone) is two half steps: C to D, or E to F♯.</p><p>Every scale and chord in this course is described with these two measurements. The major scale, for example, is a fixed pattern of whole and half steps, and a major third is four half steps. If you can count half steps quickly on the keyboard, you can build anything from any starting note.</p>' },
      { h: 'Sharps, flats and enharmonics', html: '<p>A sharp (♯) raises a note by one half step and a flat (♭) lowers it by one half step. The black key between C and D is both C♯ and D♭. Two names for the same key are called <b>enharmonic</b> spellings. A few white keys have enharmonic names as well: E♯ is the same key as F, and C♭ is the same key as B.</p><p>Which name you use is not a matter of taste. A scale uses each letter name once, in order, so the spelling follows from the letters. F major needs a B-something between A and C, so its fourth note is <b>B♭</b>, never A♯. D major needs an F-something between E and G, so it uses <b>F♯</b>, never G♭. Correct spelling makes chords and keys easier to read, because the shapes on the staff stay regular.</p><p>Rarely you will meet a double sharp (𝄪), which raises a note by two half steps, or a double flat (𝄫), which lowers it by two. They appear when a chord or scale needs a letter name that is already sharp or flat in the key, such as the diminished seventh B♭♭ in a C diminished seventh chord.</p>' },
      {
        h: 'Octave numbers and registers', html: '<p>Scientific pitch notation numbers the octaves, and the number changes at each C. Middle C is <b>C4</b>; the B just below it is B3 and the D just above it is D4. A standard 88-key piano runs from A0 at the bottom to C8 at the top.</p>', table: {
          head: ['Range', 'Notes', 'Typical use'],
          rows: [['Low bass', 'A0 to B1', 'Rumble, octave doublings, rarely chords'], ['Bass', 'C2 to B2', 'Left-hand roots and bass lines'], ['Low middle', 'C3 to B3', 'Left-hand chords and shells'], ['Middle', 'C4 to B4', 'Melody, right-hand voicings, reading practice'], ['Upper', 'C5 to B6', 'Melody, fills, bright voicings'], ['Top', 'C7 to C8', 'Sparkle and effects']]
        }
      },
      { h: 'Practise', html: '<p>Spend two minutes a day on this until it is automatic:</p><ul><li>Play every C on the piano from bottom to top, then every F, then every B♭. Say the name and octave number aloud.</li><li>Pick a random key, name it, then name it again by its other spelling if it is a black key.</li><li>Starting from any note, play up a half step, then a whole step, and name each note as you land.</li></ul><p>The keyboard widget above and the Keys page are good for this. You can check yourself by looking at the label on each key.</p>' }
    ]
  },
  {
    id: 'reading', group: 'Foundations', title: 'Reading the staff',
    intro: 'Notation is a graph: height on the staff is pitch, left to right is time. Reading well means seeing patterns, not decoding single notes.',
    sections: [
      { h: 'Lines, spaces and clefs', html: '<p>A staff has five lines and four spaces. Each line and each space is one letter name, so moving from a line to the next space is a step up, and moving from a line to the next line skips one letter.</p><p>The <b>treble clef</b> (G clef) curls around the second line, which is G above middle C. The <b>bass clef</b> (F clef) puts its two dots around the second line from the top, which is F below middle C. Piano music uses both, joined into a <b>grand staff</b> with a brace. Middle C sits between them on its own short line, called a <b>ledger line</b>.</p><p>Memory aids help at first: treble lines E G B D F, spaces F A C E; bass lines G B D F A, spaces A C E G. Aim to drop them quickly. They make you count from the bottom line every time, which is slow.</p>' },
      { h: 'Landmark notes', html: '<p>A faster method is to learn a few <b>landmarks</b> and read everything else as a step or a skip away from the nearest one. Good landmarks for the piano are:</p><ul><li><b>Middle C</b>: one ledger line below the treble staff, or one above the bass staff.</li><li><b>Treble G</b>: the line the treble clef curls around.</li><li><b>Bass F</b>: the line between the bass clef dots.</li><li><b>Treble C</b> (C5) in the third space and <b>bass C</b> (C3) in the second space.</li><li><b>High G</b> (G5) just above the treble staff and <b>low F</b> (F2) just below the bass staff.</li></ul><p>With these seven notes no other note is more than two letters away from a landmark.</p>' },
      { h: 'Read intervals, not notes', html: '<p>Strong readers mostly read <b>distances</b>. If the next note is on the neighbouring line or space, it is a step. If it skips one line or space, it is a third. Line to line or space to space a third apart look like a little stack; a fifth spans three lines or three spaces. Once your eye sees the shape, your hand can move by the same distance without naming either note.</p><p>Chords work the same way. A root-position triad is three notes stacked line-line-line or space-space-space, like a snowman. An inversion has two notes touching, which tells you where the root is.</p>' },
      { h: 'Ledger lines and octave signs', html: '<p>Notes above or below the staff get short ledger lines of their own. Count them in thirds: one ledger line above the treble staff is A5, two is C6, three is E6. An <b>8va</b> sign over a passage means play an octave higher than written, and <b>8vb</b> means an octave lower. They exist to keep you from reading a forest of ledger lines.</p>' },
      { h: 'Key signatures and accidentals', html: '<p>The sharps or flats at the start of each line apply to every note with that letter name, in every octave, until the key changes. An <b>accidental</b> written beside a note (♯, ♭ or ♮) overrides the key signature for that note until the end of the bar. Always check the key signature before you play the first note. Most early reading mistakes are forgotten sharps and flats, not wrong letter names.</p>' },
      { h: 'Practise', html: '<p>Use the note reader until you read notes as a shape, not by counting up from the bottom line. Short sessions every day beat long ones once a week: five minutes is plenty. When the note reader feels easy, try the interval and chord readers on the Read page, then read the exercises in each lesson before you hear them.</p>', widget: ['noteReader'] }
    ]
  },
  {
    id: 'rhythm', group: 'Foundations', title: 'Rhythm and meter',
    intro: 'Rhythm is when notes start and how long they last, measured against a steady pulse. A wrong note in good time sounds better than a right note in bad time.',
    sections: [
      { h: 'The pulse', html: '<p>Underneath almost all music is a steady <b>beat</b>, the thing you tap your foot to. Its speed is the <b>tempo</b>, measured in beats per minute (bpm). Rhythm is how notes are placed against that beat: on it, between beats, or held across several.</p><p>The single most useful habit you can build is to keep the beat going no matter what happens. If you miss a note, do not stop and fix it; keep counting and come in on the next beat. A metronome is the best teacher for this, and every drill in this app has one.</p>' },
      {
        h: 'Note values', table: {
          head: ['Note', 'Beats in 4/4', 'Rest', 'Count'],
          rows: [['Whole', '4', 'Whole rest', '1 2 3 4'], ['Half', '2', 'Half rest', '1 2'], ['Quarter', '1', 'Quarter rest', '1'], ['Eighth', '½', 'Eighth rest', '1 &'], ['Sixteenth', '¼', 'Sixteenth rest', '1 e & a']]
        }
      },
      { h: 'Counting out loud', html: '<p>Count every beat and its subdivisions aloud while you play: “1 & 2 & 3 & 4 &” for eighth notes, “1 e & a 2 e & a” for sixteenths. It feels silly, and it works. Counting aloud forces you to know where each note falls rather than guessing, and it keeps rests honest: a rest is counted exactly like a note, you just do not play.</p><p>When a rhythm is hard, take the notes away. Clap or tap it on a table at a slow tempo while counting, then put the notes back.</p>' },
      { h: 'Meter and time signatures', html: '<p>The time signature is two numbers. The top says how many beats are in a bar; the bottom says which note value gets the beat (4 means quarter note, 8 means eighth note). 4/4 has four quarter-note beats, 3/4 has three, 2/4 has two.</p><p>Meters are <b>simple</b> when each beat divides into two (2/4, 3/4, 4/4) and <b>compound</b> when each beat divides into three. 6/8 is six eighth notes, but it usually feels like two big beats of three eighths each: “1 2 3 4 5 6”, with weight on 1 and 4. 12/8 is the same idea with four big beats, the feel of many slow blues.</p><p>Not every beat is equal. In 4/4 the first beat is strongest and the third is next. Jazz flips the emphasis toward beats 2 and 4, which is where the drummer plays the hi-hat and where listeners click their fingers.</p>' },
      { h: 'Dots, ties and triplets', html: '<p>A <b>dot</b> adds half of the note value: a dotted half note lasts three beats, and a dotted quarter lasts one and a half. A dotted quarter followed by an eighth is one of the most common rhythms in music. Count it as “1 (2) & ”: play on 1, hold through 2, play on the & of 2.</p><p>A <b>tie</b> joins two notes of the same pitch into one longer sound. Ties are often used across a bar line, where a dot cannot reach. A <b>triplet</b> fits three equal notes into the time of two. Eighth-note triplets split each beat into three: count “1 trip let 2 trip let”.</p>' },
      { h: 'Syncopation', html: '<p>Syncopation is an accent where you do not expect one: on an off-beat, or held over a strong beat. A note on the & of 4 that is tied into the next bar is the classic jazz syncopation, called an <b>anticipation</b> because it arrives half a beat early. Practise syncopations by counting the full subdivision aloud and saying the played notes louder.</p>' },
      { h: 'Hear the patterns', html: '<p>Listen to each pattern, then play it on one note while counting.</p>', widget: ['rhythmLab'] },
      { h: 'Swing', html: '<p>In swing, each pair of eighth notes is played long-short, about 2:1, like the first and third notes of a triplet. It is written as plain eighth notes, so the page does not show it. At fast tempos the ratio gets closer to even; at slow tempos it can be lazier. Accent the second and fourth beat, and slightly accent the off-beat eighths. Swing is a feel you learn by listening and copying, so play along with the band in the Jazz tab and match its feel.</p>' }
    ]
  },
  {
    id: 'intervals', group: 'Foundations', title: 'Intervals',
    intro: 'An interval is the distance between two notes. Every scale, chord and melody is built from them, so naming and hearing intervals is the core skill of theory.',
    sections: [
      { h: 'Counting and quality', html: '<p>An interval name has two parts: a number and a quality. First count the <b>letter names</b>, including the first and last: C up to E is a <b>third</b> (C D E), C up to A is a sixth. Sharps and flats do not change the number. C to E♭ and C to E are both thirds.</p><p>Then find the quality by counting half steps. Unisons, fourths, fifths and octaves are <b>perfect</b> (0, 5, 7 and 12 half steps). Seconds, thirds, sixths and sevenths are <b>major</b> or <b>minor</b>; the minor one is a half step smaller. Make a major or perfect interval a half step bigger and it is <b>augmented</b>; make a minor or perfect one a half step smaller and it is <b>diminished</b>.</p>' },
      {
        h: 'Half steps to name', table: {
          head: ['Half steps', 'Name', 'Short'],
          rows: [['1', 'Minor 2nd', 'm2'], ['2', 'Major 2nd', 'M2'], ['3', 'Minor 3rd', 'm3'], ['4', 'Major 3rd', 'M3'], ['5', 'Perfect 4th', 'P4'], ['6', 'Tritone (aug 4th or dim 5th)', 'TT'], ['7', 'Perfect 5th', 'P5'], ['8', 'Minor 6th', 'm6'], ['9', 'Major 6th', 'M6'], ['10', 'Minor 7th', 'm7'], ['11', 'Major 7th', 'M7'], ['12', 'Octave', 'P8']]
        }
      },
      { h: 'Why the spelling matters', html: '<p>Two intervals can sound the same and still have different names. C to G♭ is a <b>diminished fifth</b> and C to F♯ is an <b>augmented fourth</b>. Both are six half steps, the tritone. The letter names tell you how the interval behaves: a diminished fifth in a chord usually belongs to a diminished or half-diminished chord, while an augmented fourth usually means a ♯11 colour or a Lydian sound. The same goes for C to D♯ (augmented second, the gap in the harmonic minor scale) and C to E♭ (minor third, the third of a minor chord).</p>' },
      { h: 'The major-scale shortcut', html: '<p>Measure every interval from the lower note as if it were the tonic of a major scale. If the upper note is in that major scale, the interval is major (2, 3, 6, 7) or perfect (4, 5, 8). If it is a half step lower than the scale note, it is minor (or diminished for a 4th, 5th or 8ve). From A, the major scale has C♯, so A to C is a minor third. From E♭, the major scale has D, so E♭ to D♭ is a minor seventh.</p>' },
      { h: 'Inversion', html: '<p>Flip an interval by moving the lower note up an octave and you get its <b>inversion</b>. The numbers always add up to nine, and the quality swaps: major becomes minor, augmented becomes diminished, perfect stays perfect. C up to E is a major third, so E up to C is a minor sixth (3 + 6 = 9). This is useful for large intervals: a major seventh is just a half step short of an octave, and a minor sixth is a major third turned upside down.</p>' },
      { h: 'Consonance and dissonance', html: '<p>Some intervals sound stable and some sound tense. Octaves, fifths, fourths, thirds and sixths are <b>consonant</b>. Seconds, sevenths and the tritone are <b>dissonant</b>: they want to move. In jazz, dissonance is not wrong, it is colour. A major seventh chord contains a major seventh between the root and the seventh, and the tritone between the 3rd and 7th of a dominant chord is the tension that drives a ii–V–I.</p>' },
      { h: 'Hearing intervals', html: '<p>Learn each interval by its character, not by counting. The minor second is sharp and close, the major third is bright, the perfect fourth sounds open and a little unresolved, the perfect fifth is hollow and stable, the tritone is restless, the major sixth is warm, the minor seventh asks to move and the octave sounds like one note doubled. Use the Ear Training interval mode daily, sing each interval as you play it, and invent your own reference phrases from tunes you already know.</p>' },
      { h: 'Explore', html: '<p>Choose the lower note and an interval. Notice the hook that helps you remember each sound.</p>', widget: ['intervalExplorer'] }
    ]
  },
  {
    id: 'major-scale', group: 'Foundations', title: 'Major scales and key signatures',
    intro: 'The major scale is the reference for almost everything else: you describe other scales and chords by how they differ from it.',
    sections: [
      { h: 'The pattern', html: '<p>Every major scale is whole, whole, half, whole, whole, whole, half (<b>W W H W W W H</b>). From C that gives all the white keys. From any other starting note some notes must be sharpened or flattened to keep the pattern, and the key signature lists them.</p><p>Build G major: G, then a whole step to A, a whole step to B, a half step to C, a whole step to D, a whole step to E, a whole step to F♯, and a half step back to G. One sharp, F♯. Build F major the same way and you need B♭ to keep the half step between the third and fourth notes. Because each letter appears exactly once, the fourth note of F major is B♭, not A♯.</p>', widget: ['scaleExplorer', { root: 'C', scale: 'major' }] },
      { h: 'Scale degrees', html: '<p>The notes of the scale are numbered 1 to 7 from the tonic. Each has a name that describes its job:</p><ul><li><b>1 tonic</b>: home, where the music feels finished.</li><li><b>2 supertonic</b>: a step above home, often moving down to 1.</li><li><b>3 mediant</b>: defines major or minor.</li><li><b>4 subdominant</b>: leans down to 3.</li><li><b>5 dominant</b>: the strongest pull back to 1.</li><li><b>6 submediant</b>: the tonic of the relative minor.</li><li><b>7 leading tone</b>: a half step below the tonic, it pulls up to 1.</li></ul><p>The two half steps (3 to 4 and 7 to 1) are the tendency tones. They are what make a major key sound like it is going somewhere.</p>' },
      { h: 'Tetrachords', html: '<p>A quick way to see the pattern: the major scale is two identical four-note groups, called <b>tetrachords</b>, joined by a whole step. Each tetrachord is W W H. In C major they are C D E F and G A B C. The upper tetrachord of C is the lower tetrachord of G, which is why G major has only one note different from C: its F becomes F♯ to make the new upper tetrachord work.</p>' },
      { h: 'The circle of fifths', html: '<p>Going up a fifth adds one sharp. Going up a fourth (or down a fifth) adds one flat. Arranged in a circle, the twelve keys show the signature at a glance, and each major key sits beside its relative minor. Keys next to each other on the circle share six of seven notes, so moving between them sounds smooth; keys across the circle share few notes and sound distant.</p><p>The circle also runs the direction of most jazz harmony. Roots in a ii–V–I move down by fifths (D to G to C), which is anticlockwise round the circle of sharps. Many standards cycle through several keys this way.</p>', widget: ['circle'] },
      {
        h: 'Key signatures in order', html: '<p>Sharps are always added in the order <b>F C G D A E B</b>, and flats in the reverse order <b>B E A D G C F</b>. Two shortcuts: in a sharp key the last sharp is the leading tone, so the tonic is a half step above it. In a flat key the second-to-last flat is the tonic (F major, with one flat, is the exception to memorise).</p>', table: {
          head: ['Key', 'Signature', 'Notes'],
          rows: [['C', 'none', 'C D E F G A B'], ['G', '1♯', 'G A B C D E F♯'], ['D', '2♯', 'D E F♯ G A B C♯'], ['A', '3♯', 'A B C♯ D E F♯ G♯'], ['E', '4♯', 'E F♯ G♯ A B C♯ D♯'], ['F', '1♭', 'F G A B♭ C D E'], ['B♭', '2♭', 'B♭ C D E♭ F G A'], ['E♭', '3♭', 'E♭ F G A♭ B♭ C D'], ['A♭', '4♭', 'A♭ B♭ C D♭ E♭ F G'], ['D♭', '5♭', 'D♭ E♭ F G♭ A♭ B♭ C']]
        }
      },
      { h: 'Fingering', html: '<p>Most major scales use the thumb under after finger 3 and after finger 4, so the hand plays groups of three and four. C, G, D, A and E major share the same right-hand fingering, 1 2 3 1 2 3 4 5. Flat keys usually avoid the thumb on black keys, so they start on another finger. Learn them slowly, hands separately, with the metronome, and keep the wrist level as the thumb passes under.</p>' }
    ]
  },
  {
    id: 'minor-scales', group: 'Foundations', title: 'Minor scales',
    intro: 'Minor has three common forms. They share the flat third that gives the minor sound, and they differ only in the sixth and seventh notes.',
    sections: [
      { h: 'Natural, harmonic, melodic', html: '<p><b>Natural minor</b> (Aeolian) is the major scale starting on its sixth note. <b>Harmonic minor</b> raises the seventh so that the dominant chord is major and pulls to the tonic. <b>Melodic minor</b> raises the sixth and seventh going up, which removes the awkward step-and-a-half gap. In classical music melodic minor comes back down as natural minor; in jazz the melodic minor scale is used both ways, with the raised notes always.</p>', widget: ['scaleExplorer', { root: 'A', scale: 'minor' }] },
      {
        h: 'The three forms side by side', html: '<p>Here is A minor in all three forms. Only two notes ever change, and they always change by a half step. Compare each line with A major (A B C♯ D E F♯ G♯): every form of minor keeps the <b>flat third</b>, C instead of C♯.</p>',
        table: {
          head: ['Form', 'Notes on A', 'Degrees', 'Character'],
          rows: [['Natural', 'A B C D E F G', '1 2 ♭3 4 5 ♭6 ♭7', 'Soft, folk-like, no pull to the tonic'], ['Harmonic', 'A B C D E F G♯', '1 2 ♭3 4 5 ♭6 7', 'Exotic gap between F and G♯, strong pull home'], ['Melodic', 'A B C D E F♯ G♯', '1 2 ♭3 4 5 6 7', 'Smooth, bright on top, dark underneath']]
        }
      },
      { h: 'Why raise the seventh?', html: '<p>In natural A minor the fifth chord is E minor (E G B). It is a weak chord because nothing in it leans hard toward A. Raise G to <b>G♯</b> and the chord becomes E major (E G♯ B), or E7 with a D on top. Now G♯ sits a half step below A and wants to rise to it, just as B rises to C in C major. That half step is called the <b>leading tone</b>, and it is the whole reason harmonic minor exists.</p><p>The cost is the gap between F and G♯, an augmented second (three half steps between neighbouring letters). Melodic minor smooths it out by raising F to F♯ as well.</p>' },
      {
        h: 'Relative and parallel', html: '<p>A major key and its <b>relative minor</b> share a key signature (C major and A minor). A major key and its <b>parallel minor</b> share a tonic (C major and C minor). To find the relative minor, go down a minor third from the major tonic, or count up to the sixth note of the major scale. To find the relative major, go up a minor third from the minor tonic.</p>',
        table: {
          head: ['Major', 'Relative minor', 'Key signature'],
          rows: [['C', 'A minor', 'none'], ['G', 'E minor', '1 sharp'], ['D', 'B minor', '2 sharps'], ['F', 'D minor', '1 flat'], ['B♭', 'G minor', '2 flats'], ['E♭', 'C minor', '3 flats']]
        }
      },
      { h: 'Spelling the raised notes', html: '<p>A raised note keeps its letter. In A harmonic minor the seventh is <b>G♯</b>, never A♭, because the scale needs one of each letter A to G. In C harmonic minor the seventh is <b>B natural</b>: the key signature has three flats (B♭ E♭ A♭), so raising B♭ gives B. In D minor the raised seventh is C♯ and the raised sixth in melodic minor is B natural. When you write these, the accidental appears in the music, not in the key signature.</p>' },
      { h: 'Minor in jazz', html: '<p>Jazz players lean on melodic minor because its tonic chord, a minor triad with a major seventh (Am(maj7): A C E G♯), has a dark, cinematic colour, and because the same seven notes produce several other useful sounds. Started on different degrees, melodic minor gives the <b>lydian dominant</b> and the <b>altered</b> scales, which you will meet later in modes and substitution. For a plain minor chord in a ii–V, though, players more often use Dorian, which is natural minor with a raised sixth.</p>' },
      { h: 'Common mistakes', html: '<ul><li>Raising the seventh in the key signature. It is always written as an accidental.</li><li>Forgetting the raised seventh when you play the V chord, so the cadence sounds limp.</li><li>Mixing up relative and parallel: A minor is the relative of C major, but C minor is its parallel.</li><li>Thinking melodic minor is only for melodies. In jazz it is a full harmonic system.</li></ul>' },
      { h: 'Practice', html: '<p>Play A, D and E minor in all three forms, hands separately, one octave up and down, at a slow tempo. Say the changing notes out loud as you reach them. Then play the chord progression Am–Dm–E7–Am and listen for the G♯ pulling to A. Finally, alternate C major and C minor scales to hear the parallel relationship: only the third, sixth and seventh change.</p>' }
    ]
  },
  {
    id: 'triads', group: 'Foundations', title: 'Triads and inversions',
    intro: 'A triad is three notes stacked in thirds. It is the basic unit of harmony, and almost every bigger chord is a triad with notes added on top.',
    sections: [
      { h: 'Four triads', html: '<p>Major: major third plus minor third (C E G). Minor: minor third plus major third (C E♭ G). Diminished: two minor thirds (C E♭ G♭). Augmented: two major thirds (C E G♯). The lowest note is the root and the others are the third and the fifth.</p>', widget: ['chordExplorer', { root: 'C', q: 'maj' }] },
      {
        h: 'The four qualities compared', html: '<p>Each quality is defined by its third and its fifth measured from the root. Change one note by a half step and you move from one quality to the next.</p>',
        table: {
          head: ['Quality', 'On C', 'Symbol', 'Third', 'Fifth', 'Sound'],
          rows: [['Major', 'C E G', 'C', 'major', 'perfect', 'Bright, stable'], ['Minor', 'C E♭ G', 'Cm', 'minor', 'perfect', 'Dark, stable'], ['Diminished', 'C E♭ G♭', 'Cdim or C°', 'minor', 'diminished', 'Tight, unstable'], ['Augmented', 'C E G♯', 'Caug or C+', 'major', 'augmented', 'Floating, unresolved']]
        }
      },
      { h: 'Spelling any triad', html: '<p>A triad in root position always uses every other letter: C-E-G, D-F-A, E-G-B, F-A-C, G-B-D, A-C-E, B-D-F. Start with those three letters, then add sharps or flats until the intervals are right. D major needs a major third above D, so F becomes <b>F♯</b>: D F♯ A. E♭ major is E♭ G B♭. G♭ major is <b>G♭ B♭ D♭</b>, not F♯ A♯ C♯, because a chord named G♭ must be spelled from G.</p><p>This letter rule is why spelling matters: a chord written with the wrong letters is hard to read even when the keys are the same.</p>' },
      {
        h: 'Inversions', html: '<p>Rearrange the notes so that a different one is lowest. The chord stays the same but the sound and the position under your hand change. Use inversions to move smoothly from chord to chord. A chord with a note other than the root in the bass is often written as a <b>slash chord</b>: the letter after the slash is the bass note.</p>',
        table: {
          head: ['Position', 'Notes (low to high)', 'Bass note', 'Written'],
          rows: [['Root position', 'C E G', 'root', 'C'], ['First inversion', 'E G C', 'third', 'C/E'], ['Second inversion', 'G C E', 'fifth', 'C/G']]
        }
      },
      { h: 'Moving between chords', html: '<p>Beginners jump the whole hand from one root-position chord to the next. Good players keep any shared note and move the others the shortest distance. From C (C E G) to F, keep C and move the others up: <b>C F A</b>, which is F in second inversion. From C to G, keep G and move down: <b>B D G</b>, which is G in first inversion. The result sounds smoother and your hand barely moves. This habit, called <b>voice leading</b>, is the foundation of every jazz voicing you will learn later.</p>' },
      { h: 'Close and open position', html: '<p>In <b>close position</b> the three notes sit as tightly as possible, within one octave. In <b>open position</b> they are spread out, for example C in the left hand and E G an octave higher in the right. Open voicings sound fuller and clearer in the low register, where close chords turn muddy. A useful rule of thumb: below the C an octave under middle C, avoid thirds and keep to roots, fifths and octaves.</p>' },
      { h: 'Common mistakes', html: '<ul><li>Spelling a minor third with the wrong letter, such as C D♯ G instead of C E♭ G.</li><li>Confusing an inversion with a different chord. E G C is still a C chord.</li><li>Leaving the augmented triad unresolved: it usually moves on, often to a chord a fourth up.</li><li>Playing close triads very low on the piano, where they lose clarity.</li></ul>' },
      { h: 'Practice', html: '<p>Play the four qualities on every white-key root, saying the names aloud. Then take one major triad and play it in root position, first inversion and second inversion, up the keyboard and back. Finally play C–F–G–C and C–Am–F–G with the smallest possible hand movement, keeping common notes where they are.</p>' }
    ]
  },
  {
    id: 'diatonic', group: 'Foundations', title: 'Diatonic harmony and Roman numerals',
    intro: 'Stacking thirds on each note of a scale produces the chords of the key. Roman numerals name them by position, so the same idea works in every key.',
    sections: [
      { h: 'The chords of a major key', html: '<p>Uppercase numerals mean major, lowercase mean minor, and ° means diminished. The qualities of triads in any major key follow the same pattern: <b>I ii iii IV V vi vii°</b>. Add sevenths and you get <b>Imaj7 ii7 iii7 IVmaj7 V7 vi7 viiø7</b>.</p><p>The three jobs: tonic (I, iii, vi) is home, subdominant (ii, IV) moves away, dominant (V, vii°) wants to return.</p>', widget: ['diatonic', { root: 'C', sevenths: true }] },
      {
        h: 'The chords of C major', html: '<p>Use only the white keys and stack every other note. Each chord picks its quality automatically from the scale, and the pattern repeats in every major key.</p>',
        table: {
          head: ['Numeral', 'Triad', 'Notes', 'Seventh chord', 'Function'],
          rows: [['I', 'C', 'C E G', 'Cmaj7', 'Tonic'], ['ii', 'Dm', 'D F A', 'Dm7', 'Subdominant'], ['iii', 'Em', 'E G B', 'Em7', 'Tonic'], ['IV', 'F', 'F A C', 'Fmaj7', 'Subdominant'], ['V', 'G', 'G B D', 'G7', 'Dominant'], ['vi', 'Am', 'A C E', 'Am7', 'Tonic'], ['vii°', 'Bdim', 'B D F', 'Bm7♭5', 'Dominant']]
        }
      },
      { h: 'Why numerals', html: '<p>Numerals let you think about a progression independent of key. ii–V–I is the same set of relationships in every key, and so is I–vi–ii–V. When you learn a tune as numerals you can play it in any key, and you start to notice that many different songs share the same skeleton.</p><p>To find a numeral, ask where the chord root sits in the key, then check its quality. In F major the chords F, Dm, Gm7 and C7 become <b>I vi ii7 V7</b>.</p>' },
      { h: 'Strong and weak motion', html: '<p>Chord roots can move in three ways: by fifth, by third, or by step. Roots falling a <b>fifth</b> (or rising a fourth) sound the strongest and most directed: vi–ii–V–I is a chain of falling fifths. Roots moving by <b>third</b> sound gentle, because the two chords share two notes (C and Am share C and E). Roots moving by <b>step</b>, such as IV–V, sound fresh because the chords share nothing. Most progressions mix the three.</p>' },
      {
        h: 'Progressions to know', html: '<p>These appear across classical, pop and jazz. Play each in C, then in G and F.</p>',
        table: {
          head: ['Numerals', 'In C', 'Where you hear it'],
          rows: [['I–IV–V–I', 'C F G C', 'Hymns, folk, early rock'], ['I–vi–IV–V', 'C Am F G', 'Ballads and pop'], ['I–vi–ii–V', 'C Am Dm G', 'Jazz turnarounds, rhythm changes'], ['ii–V–I', 'Dm7 G7 Cmaj7', 'The core of jazz harmony'], ['iii–vi–ii–V–I', 'Em7 Am7 Dm7 G7 Cmaj7', 'Long circle-of-fifths endings']]
        }
      },
      { h: 'Chords of a minor key', html: '<p>Natural minor gives <b>i ii° ♭III iv v ♭VI ♭VII</b>. In A minor: Am, Bdim, C, Dm, Em, F, G. Because the v chord is weak, composers borrow the raised seventh from harmonic minor and use a major <b>V</b> (E or E7) and a diminished <b>vii°</b> (G♯dim). With sevenths the usual minor-key set is <b>im7 iiø7 ♭IIImaj7 ivm7 V7 ♭VImaj7</b>. The ♭ signs mean the root is a flat degree compared with the parallel major.</p>' },
      { h: 'Common mistakes', html: '<ul><li>Naming numerals by the chord letter instead of the key. Dm is ii in C major but vi in F major.</li><li>Writing V for a minor chord. In natural minor it is v; only with the raised seventh is it V.</li><li>Forgetting that one chord can belong to several keys. Context and the chords around it decide.</li></ul>' },
      { h: 'Practice', html: '<p>Play the seven diatonic triads of C, G and F, up and down, saying the numerals. Then play the same with seventh chords. Take a simple lead sheet and write the numerals above each chord. Finally play I–vi–ii–V in four keys without stopping between them.</p>' }
    ]
  },
  {
    id: 'seventh-chords', group: 'Jazz', title: 'Seventh chords',
    intro: 'Four-note chords are the basic sound of jazz. Each is a triad with a seventh on top, and the third and seventh define the quality.',
    sections: [
      {
        h: 'The main qualities', table: {
          head: ['Chord', 'Notes on C', 'Formula', 'Sound'],
          rows: [['Cmaj7', 'C E G B', 'R 3 5 7', 'Smooth, open'], ['C7', 'C E G B♭', 'R 3 5 ♭7', 'Tense, wants to move'], ['Cm7', 'C E♭ G B♭', 'R ♭3 5 ♭7', 'Mellow'], ['Cm7♭5', 'C E♭ G♭ B♭', 'R ♭3 ♭5 ♭7', 'Dark, unstable'], ['Cdim7', 'C E♭ G♭ B♭♭', 'R ♭3 ♭5 ♭♭7', 'Symmetrical, tense'], ['Cm(maj7)', 'C E♭ G B', 'R ♭3 5 7', 'Dramatic']]
        }
      },
      { h: 'Build and compare', html: '<p>Switch between types on the same root and notice which note changes.</p>', widget: ['chordExplorer', { root: 'C', q: 'm7' }] },
      { h: 'Triad plus seventh', html: '<p>Every seventh chord is a triad with one more third stacked on top. What matters is which triad and which seventh:</p><ul><li><b>maj7</b>: major triad plus a major seventh (a half step below the octave).</li><li><b>7</b> (dominant): major triad plus a minor seventh (a whole step below the octave).</li><li><b>m7</b>: minor triad plus a minor seventh.</li><li><b>m7♭5</b> (half-diminished): diminished triad plus a minor seventh.</li><li><b>dim7</b>: diminished triad plus a diminished seventh, which is B♭♭ on C. It sounds like A, but it is spelled as a kind of B because it is the seventh.</li></ul>' },
      { h: 'Chord symbols', html: '<p>Chord symbols vary by publisher: Cmaj7 is also written CM7 or CΔ; Cm7 is C-7 or Cmi7; Cm7♭5 is Cø; Cdim7 is C°7. Learn all of them so you can read any chart. One rule never changes: a plain <b>7</b> after a letter means a dominant seventh. C7 is never Cmaj7.</p>' },
      {
        h: 'Where they live in a key', html: '<p>Stacking four notes on each degree of a major scale always gives the same pattern, shown below. The dim7 chord comes from harmonic minor, on the raised seventh degree.</p>',
        table: {
          head: ['Quality', 'Degrees in a major key', 'In C'],
          rows: [['maj7', 'I and IV', 'Cmaj7, Fmaj7'], ['m7', 'ii, iii and vi', 'Dm7, Em7, Am7'], ['7', 'V only', 'G7'], ['m7♭5', 'vii', 'Bm7♭5'], ['dim7', 'vii in harmonic minor', 'G♯dim7 in A minor']]
        }
      },
      { h: 'The tritone in the dominant', html: '<p>The dominant seventh is the only diatonic chord with a <b>tritone</b> between its third and seventh. In G7 those notes are B and F. The tritone is unstable and resolves inward: B rises to C and F falls to E, landing on the third and root of C. That small motion is the engine behind almost every cadence in tonal music, and it is why the dominant sounds like a question waiting for an answer.</p>' },
      { h: 'Symmetrical diminished', html: '<p>A dim7 chord is built entirely from minor thirds, so it divides the octave into four equal parts. Invert it and you get another dim7 chord with the same sound: Cdim7, E♭dim7, G♭dim7 and Adim7 contain the same four keys. That means there are only <b>three</b> different dim7 chords. Each can resolve to several targets, which makes it a handy passing chord.</p>' },
      { h: 'Inversions', html: '<p>A seventh chord has four positions: root position, first inversion (third in the bass), second inversion (fifth in the bass) and third inversion (seventh in the bass). The third inversion sounds the most unstable, and the seventh in the bass usually falls by step. G7/F resolving to C/E is a classic example.</p>' },
      { h: 'Common mistakes', html: '<ul><li>Reading C7 as Cmaj7. Check for the letters maj, M or the triangle.</li><li>Spelling the dim7 seventh as A instead of B♭♭ when writing it out.</li><li>Confusing m7♭5 and dim7: only the seventh differs (B♭ against B♭♭).</li></ul>' },
      { h: 'Practice', html: '<p>On each of C, F and G, play maj7, 7, m7, m7♭5 and dim7 in a row, changing one note at a time. Then play the diatonic seventh chords of C major up and down. Finally play G7 to C slowly and watch B move to C and F move to E.</p>' }
    ]
  },
  {
    id: 'ii-v-i', group: 'Jazz', title: 'ii–V–I and guide tones',
    intro: 'The ii–V–I is the building block of jazz harmony. Guide tones make its logic audible, and learning it in every key unlocks most standards.',
    sections: [
      { h: 'Three chords', html: '<p>In C: Dm7 (ii), G7 (V) and Cmaj7 (I). The ii sets up the V, and the V resolves to the I. The roots move down a fifth each time.</p><p>The <b>3rd and 7th</b> of each chord are the guide tones. In this progression the 7th of one chord falls by a half step to the 3rd of the next. Play the two lines separately: <b>C → B → B</b> (7th of ii, 3rd of V, 7th of I) and <b>F → F → E</b> (3rd of ii, 7th of V, 3rd of I).</p>' },
      { h: 'Rootless voicings in any key', html: '<p>Play the voicing in the left hand, with the bass (or your other hand) taking the root. Gold keys are the guide tones.</p>', widget: ['voicingLab'] },
      { h: 'Minor ii–V–i', html: '<p>In a minor key the ii is half-diminished (Dm7♭5), the V is dominant, often altered (G7♭9 or G7alt), and the tonic is a minor chord. Try the minor option in the Voicing Lab.</p>', presets: [['Hear major ii–V–I with the band', 'ii-v-i'], ['Hear minor ii–V–i', 'minor-ii-v-i']] },
      {
        h: 'In common keys', html: '<p>Learn these first. Most standards move through them again and again, and the flat keys are the most common in jazz because horn players read in them.</p>',
        table: {
          head: ['Key', 'ii', 'V', 'I'],
          rows: [['C', 'Dm7', 'G7', 'Cmaj7'], ['F', 'Gm7', 'C7', 'Fmaj7'], ['B♭', 'Cm7', 'F7', 'B♭maj7'], ['E♭', 'Fm7', 'B♭7', 'E♭maj7'], ['A♭', 'B♭m7', 'E♭7', 'A♭maj7'], ['G', 'Am7', 'D7', 'Gmaj7'], ['D', 'Em7', 'A7', 'Dmaj7']]
        }
      },
      { h: 'Shell voicings', html: '<p>Before rootless voicings, try <b>shells</b>: the root plus just one guide tone in the left hand. Dm7: D and C (root and 7th). G7: G and B (root and 3rd). Cmaj7: C and B (root and 7th). Notice how little the top note moves: C, B, B. Your right hand is now free for melody or improvised lines, and the harmony is already clear because the guide tones are there.</p>' },
      { h: 'Spotting ii–V in a tune', html: '<p>Look for a minor seventh chord followed by a dominant seventh whose root is a fourth higher (or a fifth lower). Gm7 to C7, Em7 to A7, B♭m7 to E♭7. Standards are full of these pairs, and many of them move to a new key for a few bars before coming back. Others never resolve at all: one ii–V simply leads to another a step lower. Bracketing every ii–V in a chart is the fastest way to understand it, and it tells you which scale to think in for those bars.</p>' },
      { h: 'Guide-tone lines', html: '<p>Choose a starting guide tone on the first chord and move to the <b>nearest</b> guide tone of each following chord, usually by a half step or by staying put. The result is a slow, smooth melody that outlines the harmony on its own. Play it in whole notes over the progression, then in half notes, then decorate it with a few passing notes. Many great solos are guide-tone lines with rhythm and ornaments added.</p>' },
      { h: 'Common mistakes', html: '<ul><li>Playing roots in both hands so the voicing sounds thick and heavy.</li><li>Jumping the left hand to root position on each chord instead of moving guide tones by step.</li><li>Treating a ii–V as two separate chords. Hear it as one gesture leading toward a target.</li><li>Using major ii–V shapes in a minor key: the ii there is m7♭5, not m7.</li></ul>' },
      { h: 'Practice', html: '<p>Play ii–V–I in C, F and B♭ with shell voicings, then with rootless voicings from the Voicing Lab. Next, play the guide-tone lines alone, one hand, through all three keys. Then move the progression around the circle of fifths: C, F, B♭, E♭, A♭ and onward until you come back to C.</p>' }
    ]
  },
  {
    id: 'modes', group: 'Jazz', title: 'Modes and chord-scale theory',
    intro: 'Each chord type suggests a scale. Chord-scale theory gives you notes that fit the harmony, and modes are the easiest way in.',
    sections: [
      { h: 'Modes of the major scale', html: '<p>A mode is the same set of notes starting on a different degree. In C major: Ionian (C), Dorian (D), Phrygian (E), Lydian (F), Mixolydian (G), Aeolian (A), Locrian (B). Each has its own colour, defined by how it differs from major: Dorian has ♭3 and ♭7, Lydian has ♯4, Mixolydian has ♭7.</p>', widget: ['scaleExplorer', { root: 'D', scale: 'dorian' }] },
      {
        h: 'Two ways to think about a mode', html: '<p>There are two views, and you need both.</p><ul><li><b>Relative (parent scale):</b> D Dorian is “C major from D to D”. This is quick for finding the notes: Dorian lives on the 2nd degree, so its parent scale is a whole step below.</li><li><b>Parallel (alterations):</b> D Dorian is “D major with ♭3 and ♭7”. This is how the mode actually sounds, because your ear hears it against its own root, not against C.</li></ul><p>The relative view finds the notes; the parallel view tells you the colour. The table compares every mode with a major scale on the same root.</p>',
        table: {
          head: ['Mode', 'Degree', 'Compared with major', 'On D'],
          rows: [['Ionian', '1', 'same as major', 'D E F♯ G A B C♯'], ['Dorian', '2', '♭3 ♭7', 'D E F G A B C'], ['Phrygian', '3', '♭2 ♭3 ♭6 ♭7', 'D E♭ F G A B♭ C'], ['Lydian', '4', '♯4', 'D E F♯ G♯ A B C♯'], ['Mixolydian', '5', '♭7', 'D E F♯ G A B C'], ['Aeolian', '6', '♭3 ♭6 ♭7', 'D E F G A B♭ C'], ['Locrian', '7', '♭2 ♭3 ♭5 ♭6 ♭7', 'D E♭ F G A♭ B♭ C']]
        }
      },
      { h: 'The characteristic note', html: '<p>Each mode has one note that sets it apart. In Dorian it is the natural 6 (B in D Dorian), which makes it brighter than natural minor. In Lydian it is the ♯4. In Mixolydian it is the ♭7. When you improvise over a long modal vamp, lean on that note: land on it, hold it, return to it. If you avoid it, the mode just sounds like plain major or minor.</p>' },
      {
        h: 'Which scale for which chord', table: {
          head: ['Chord', 'First choice', 'Also try'],
          rows: [['maj7', 'Ionian or Lydian', 'Major pentatonic'], ['m7', 'Dorian', 'Minor pentatonic, Aeolian'], ['7', 'Mixolydian', 'Lydian dominant, bebop dominant, blues'], ['7 (to a minor chord)', 'Altered', 'Half-whole diminished, harmonic minor from the 5th'], ['m7♭5', 'Locrian', 'Locrian ♮2'], ['dim7', 'Whole-half diminished', ''], ['m(maj7)', 'Melodic minor', 'Harmonic minor']]
        }
      },
      { h: 'Worked example: ii–V–I in C', html: '<p>Over Dm7 – G7 – Cmaj7 the chord-scale choices are D Dorian, G Mixolydian and C Ionian. Notice that all three contain exactly the same seven notes: the white keys. That is the good news and the trap. The good news is that one scale covers the whole progression. The trap is that if you just run C major up and down, nothing tells the listener the chords are changing. What makes the changes audible is which notes you <b>land on</b>: aim for F or C on Dm7, B or F on G7, and E or B on Cmaj7. Those are the 3rds and 7ths, the guide tones.</p>' },
      { h: 'Modes beyond the major scale', html: '<p>Melodic minor and harmonic minor have modes too, and jazz uses several of them.</p><ul><li><b>Lydian dominant</b> (4th mode of melodic minor): Mixolydian with ♯4. Fits a 7 chord that does not resolve down a 5th, like D7 in bar 3 of many tunes or a tritone substitute.</li><li><b>Altered</b> (7th mode of melodic minor): every tension a dominant can have, ♭9 ♯9 ♯11 ♭13. Fits a 7 chord resolving to a minor chord, or any time you want maximum tension.</li><li><b>Locrian ♮2</b> (6th mode of melodic minor): fits m7♭5 with a natural 9.</li></ul>' },
      { h: 'Common mistakes', html: '<ul><li><b>Thinking in scales instead of sounds.</b> A scale is a set of available notes, not a melody. Running scales over changes sounds like practice, not music.</li><li><b>Avoiding the characteristic note.</b> Dorian without its 6 is just minor pentatonic.</li><li><b>Ignoring the melody.</b> If the melody of the tune has a natural 4 over a maj7 chord, Lydian will clash with it.</li><li><b>Changing scale too late.</b> Hear the next chord coming and be on its scale on the downbeat.</li></ul>' },
      { h: 'Use it', html: '<p>Start the band, watch the suggested scale for each chord and play it. Then limit yourself: play only chord tones for a chorus, then add the characteristic note, then the rest of the scale. After a while the scales become a palette, not a rule.</p>', presets: [['Practise over ii–V–I', 'ii-v-i'], ['Dorian vamp', 'dorian']] }
    ]
  },
  {
    id: 'extensions', group: 'Jazz', title: 'Extensions and alterations',
    intro: 'Chord tones above the seventh add colour. Alterations add tension. Together they are most of what makes jazz harmony sound like jazz.',
    sections: [
      { h: 'Extensions', html: '<p>Keep stacking thirds above a seventh chord and you get the 9th, 11th and 13th. The 9th is the 2nd an octave up, the 11th is the 4th and the 13th is the 6th. Major seventh chords sound good with 9 and ♯11. Minor sevenths accept 9 and 11. Dominant sevenths accept 9 and 13.</p>', widget: ['chordExplorer', { root: 'G', q: '13' }] },
      {
        h: 'Which extensions fit which chord', html: '<p>The table lists the usual choices. “Natural” means the extension comes straight from the major scale of the key the chord lives in.</p>',
        table: {
          head: ['Chord', 'Natural extensions', 'Common alterations', 'Example on C'],
          rows: [['maj7', '9, 13', '♯11', 'Cmaj9 = C E G B D'], ['m7', '9, 11', '13 (Dorian)', 'Cm11 = C E♭ G B♭ D F'], ['7', '9, 13', '♭9, ♯9, ♯11, ♭13', 'C13 = C E G B♭ D A'], ['m7♭5', '11, ♭13', '9 (Locrian ♮2)', 'Cm7♭5(11) = C E♭ G♭ B♭ F'], ['dim7', 'any note a whole step above a chord tone', '', 'Cdim7(9) = C E♭ G♭ B♭♭ D']]
        }
      },
      { h: 'Alterations on a dominant', html: '<p>A dominant seventh chord can alter its fifth and ninth: ♭9, ♯9, ♯11 (or ♭5) and ♭13. They add tension that resolves when the chord moves to its tonic. A chord labelled <b>7alt</b> may use any of them. Each altered note sits a half step from a note of the target chord: in G7alt to C, the A♭ (♭9) falls to G, the E♭ (♭13) falls to D or rises to E, and the B♭ (♯9) can rise to B or fall to A. Half-step pulls are what make altered dominants feel so strongly drawn to resolve.</p>' },
      { h: 'Spelling extensions correctly', html: '<p>Extensions are spelled from the root by letter, so the letter count matters. On G: the 9 is A, the ♭9 is A♭ (not G♯), the ♯9 is A♯ (written B♭ in many charts, since it sounds like a minor 3rd), the ♯11 is C♯, and the ♭13 is E♭ (not D♯). In practice, players often spell the ♯9 as a flat 3rd because it is easier to read, but the theory name stays ♯9.</p>' },
      { h: 'What to leave out', html: '<p>Piano voicings rarely play every note of a 13th chord: seven notes is too thick and two hands cannot reach them cleanly. Drop notes in this order:</p><ul><li><b>The root</b> first, since the bass player covers it.</li><li><b>The 5th</b> next, unless it is altered, because it adds little colour.</li><li><b>Keep the 3rd and 7th</b> always. They decide the quality.</li><li><b>Keep the extension</b> you want the listener to hear.</li></ul><p>So G13 on piano is often just F, B, E: the 7th, 3rd and 13th.</p>' },
      { h: 'Avoid notes', html: '<p>Some extensions clash with the chord: the natural 11 on a major chord, for example, rubs against the 3rd a minor 9th below it. The same goes for a natural 11 on a dominant seventh. That is why maj7 and 7 chords take ♯11 instead. The rule of thumb: an extension a minor 9th above a chord tone sounds harsh unless it is an intended alteration like ♭9 on a dominant. When in doubt, add one extension at a time and listen.</p>' },
      { h: 'Common mistakes', html: '<ul><li><b>Adding extensions to every chord.</b> Colour works by contrast. Leave some chords plain.</li><li><b>Altering a dominant that resolves to major</b> and then ignoring the clash with the melody. Check what the tune does first.</li><li><b>Doubling the extension</b> in both hands, which makes it stick out.</li><li><b>Dropping the 3rd or 7th</b> to fit in a fancy tension.</li></ul>' },
      { h: 'Practice', html: '<p>Take a ii–V–I in C and play it three ways: plain sevenths, then with 9ths on every chord, then with G7 as G7♭9 or G7alt. Listen to how the colour and the pull change. Use the chord explorer above to check each spelling.</p>' }
    ]
  },
  {
    id: 'substitution', group: 'Jazz', title: 'Substitution and reharmonization',
    intro: 'Replace chords with others that share notes or functions. The melody stays the same and the harmony gets a fresh colour.',
    sections: [
      { h: 'Why substitution works', html: '<p>Chords are defined mostly by a few notes, and chords that share those notes can stand in for each other. A substitute keeps the function of the original (home, away, or pulling home) while changing the colour or the bass line. The test is always the melody: a substitute must fit the melody note above it, or the result clashes.</p>' },
      { h: 'Tritone substitution', html: '<p>A dominant seventh chord shares its 3rd and 7th with the dominant chord a tritone away, with the notes swapped. G7 (B and F) and D♭7 (C♭ and F) are interchangeable, since C♭ sounds the same as B. The bass then moves by half step: Dm7 – D♭7 – Cmaj7. Viewed from G, the D♭7 supplies the ♭9 (A♭), the ♯11 (D♭) and the ♭13 (E♭) of G7, which is why the altered scale and the tritone sub sound so alike.</p>', presets: [['Hear the tritone ii–V–I', 'tritone']] },
      {
        h: 'Secondary dominants', html: '<p>Any diatonic chord can be preceded by its own dominant. In C, the dominants of ii, iii, IV, V and vi are:</p>', table: {
          head: ['Target', 'Dominant', 'Name'],
          rows: [['Dm7 (ii)', 'A7', 'V7/ii'], ['Em7 (iii)', 'B7', 'V7/iii'], ['Fmaj7 (IV)', 'C7', 'V7/IV'], ['G7 (V)', 'D7', 'V7/V'], ['Am7 (vi)', 'E7', 'V7/vi']]
        }
      },
      { h: 'Worked example: reharmonizing I–vi–ii–V', html: '<p>Start with Cmaj7 | Am7 | Dm7 | G7. Each step below keeps a melody on C, E or G working:</p><ul><li><b>Secondary dominant:</b> turn Am7 into A7, the V of Dm7. Now C | A7 | Dm7 | G7 pulls harder into bar 3.</li><li><b>Tritone sub on the V:</b> G7 becomes D♭7, giving a chromatic bass D – D♭ – C at the end.</li><li><b>Tritone sub on A7:</b> A7 becomes E♭7. The bass now runs C – E♭ – D – D♭ – C.</li><li><b>Passing diminished:</b> replace Am7 with C♯dim7, so the bass rises C – C♯ – D.</li></ul><p>Each version keeps the same frame (home, away, home) with a different path.</p>' },
      { h: 'Other tools', html: '<ul><li><b>Related ii:</b> put the ii7 of a dominant before it (Am7 D7 before Dm7 G7).</li><li><b>Passing diminished:</b> C♯dim7 between Cmaj7 and Dm7.</li><li><b>Modal interchange:</b> borrow from the parallel minor, such as ♭VII7 (B♭7), ♭VImaj7 (A♭maj7) or iv7 (Fm7).</li><li><b>Diatonic substitution:</b> chords a third apart share three notes, so Em7 or Am7 can stand in for Cmaj7.</li></ul>', presets: [['Hear a turnaround', 'turnaround']] },
      { h: 'Substitution in minor keys', html: '<p>The same tools work in minor, with a few changes. In C minor the ii–V is Dm7♭5 – G7, and the tritone sub of G7 is still D♭7, giving Dm7♭5 – D♭7 – Cm7. Secondary dominants in minor often take altered tensions, because their targets are minor chords: A7♭9 leading to Dm7♭5 sounds natural. Modal interchange runs the other way too: a minor tune can borrow the major I chord for a bright ending, a move called a Picardy third.</p>' },
      { h: 'Checking a substitute', html: '<p>Before you keep a reharmonization, ask three questions. Does the new chord fit the melody note (is the melody a chord tone or a good extension of it)? Does the bass line move well, by step or by fifth? Does the phrase still arrive home where the original did? If any answer is no, try another option or keep the original chord.</p>' },
      { h: 'Common mistakes', html: '<ul><li><b>Substituting everything.</b> Too many changes hide the tune. Pick one or two spots.</li><li><b>Clashing with the melody.</b> A tritone sub under a melody note on the 5th of G7 (D) puts an A♭ against a D.</li><li><b>Wrong spelling.</b> The tritone sub of G7 is D♭7, not C♯7: it resolves down a half step to C.</li></ul>' },
      { h: 'Practice', html: '<p>Play a turnaround in C with the band, then try each substitution in turn, one per chorus. Write down the version you like best in the Lead Sheet Builder.</p>' }
    ]
  },
  {
    id: 'forms', group: 'Jazz', title: 'Forms: blues, AABA and rhythm changes',
    intro: 'A form is the structure you loop through. Knowing it lets you solo without getting lost and come back in at the right place.',
    sections: [
      { h: 'Why form matters', html: '<p>In a jazz performance the band plays the melody (the head), then loops the same chord changes for each solo, then plays the head again. One pass through the form is a <b>chorus</b>. Everyone counts the form silently. If you lose your place, you lose the band, so knowing where the sections start is as important as knowing the chords.</p>' },
      {
        h: '12-bar blues', html: '<p>Basic: C7 | C7 | C7 | C7 | F7 | F7 | C7 | C7 | G7 | F7 | C7 | G7. The jazz version adds movement: bar 4 gets Gm7 C7, bar 6 uses F♯dim7, and the end has a turnaround.</p>',
        table: {
          head: ['Bars', 'Basic blues', 'Jazz blues'],
          rows: [['1–4', 'C7 | C7 | C7 | C7', 'C7 | F7 | C7 | Gm7 C7'], ['5–8', 'F7 | F7 | C7 | C7', 'F7 | F♯dim7 | C7 | Em7♭5 A7'], ['9–12', 'G7 | F7 | C7 | G7', 'Dm7 | G7 | C7 A7 | Dm7 G7']]
        },
        presets: [['Play the jazz blues', 'blues']]
      },
      { h: 'The three phrases of a blues', html: '<p>The 12 bars fall into three 4-bar phrases. The first sits on I. The second moves to IV and back. The third is the cadence: V (or ii–V) to I, then a turnaround that leads to the next chorus. Solos often follow that shape, with a statement in phrase one, a variation in phrase two and an answer in phrase three.</p>' },
      { h: '32-bar AABA', html: '<p>Two statements of the same 8-bar A section, a contrasting 8-bar bridge (B) and the return of A. Many standards follow it, and its familiar sections make it easy to follow while improvising. The B section usually moves to a new key, often IV or a key a third away, and ends on a dominant that leads back to A. Other common forms are ABAC (two 16-bar halves that start alike and end differently) and AAB.</p>' },
      { h: 'Rhythm changes', html: '<p>An AABA form based on the chord pattern of a famous 1930s tune. The A section is I–vi–ii–V repeated with a move to IV in bar 5. The bridge is a chain of dominants, each held for two bars: in B♭, D7 | D7 | G7 | G7 | C7 | C7 | F7 | F7. Each one is the V of the next, cycling down in fifths back to the home key. Hundreds of tunes use this form, so learn it.</p>', presets: [['Hear the A section', 'rhythm']] },
      { h: 'Reading a chart', html: '<p>Bars are separated by vertical lines. Two chords in a bar share the bar equally. Repeat signs loop a section, and numbered endings (1., 2.) change the last bars each time. Rehearsal letters (A, B) mark the sections. A coda sign sends you to an ending section. The Lead Sheet Builder uses the same layout.</p>' },
      { h: 'Intros and endings', html: '<p>Many performances add a short intro, often a repeated turnaround or the last four bars of the form, and end with a tag: the last two or four bars repeated two or three times before the final chord. Both sit outside the form, so agree on them before you count off.</p>' },
      { h: 'Common mistakes', html: '<ul><li><b>Counting bars only with your eyes.</b> Practise feeling where bar 9 of a blues or the bridge of an AABA arrives without looking.</li><li><b>Ending phrases at the barline.</b> The turnaround is a lead-in, not an ending. Keep the line moving into the next chorus.</li><li><b>Confusing the two A endings.</b> In AABA the first A often ends on a turnaround, the second on the tonic before the bridge.</li></ul>' },
      { h: 'Practice', html: '<p>Play the jazz blues with the band and say the bar number out loud at each chord. Then do the same with the rhythm changes A section. When you can count without looking, play one chorus with only roots, one with guide tones, and one free.</p>' }
    ]
  }
];
