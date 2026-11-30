/* data-theory.js: reference topics. Section kinds: {h, html, widget:[name, init], table:{head, rows}, presets:[[label, presetId]]} */
window.PP = window.PP || {};
PP.THEORY = [
  {
    id: 'notes', group: 'Foundations', title: 'The keyboard and note names',
    intro: 'Twelve keys repeat all the way up the piano. Once you know the pattern, you can find any note from any other.',
    sections: [
      { h: 'Seven letters, twelve keys', html: '<p>The white keys are named A B C D E F G, then the names start again. Between most white keys sits a black key. There is no black key between <b>B and C</b> or between <b>E and F</b>, which is why those pairs are half steps.</p><p>Count all the keys from one C to the next and you pass twelve different notes before the pattern repeats. The distance from a note to the next one with the same name is an <b>octave</b>.</p>', widget: ['keys'] },
      { h: 'Sharps, flats and enharmonics', html: '<p>A sharp (♯) raises a note by one half step, a flat (♭) lowers it. C♯ and D♭ are the same key with two names. Which name you use depends on the key you are in, because every scale uses each letter once.</p>' },
      { h: 'Octave numbers', html: '<p>Scientific pitch notation numbers the Cs: middle C is C4, the C above is C5. Each octave runs from C to B. A standard 88-key piano runs from A0 to C8.</p>' }
    ]
  },
  {
    id: 'reading', group: 'Foundations', title: 'Reading the staff',
    intro: 'Notation is a graph: height on the staff is pitch, left to right is time.',
    sections: [
      { h: 'Lines, spaces and clefs', html: '<p>The treble clef (G clef) curls around the second line, which is G above middle C. The bass clef (F clef) puts its two dots around the second line from the top, which is F below middle C. Piano music uses both, joined into a <b>grand staff</b>, with middle C in the middle on a ledger line.</p><p>Memory aids: treble lines E G B D F, spaces F A C E. Bass lines G B D F A, spaces A C E G. Also learn the anchor notes: treble G, middle C, bass F.</p>' },
      { h: 'Practise', html: '<p>Use the note reader until you read notes as a shape, not by counting up from the bottom line.</p>', widget: ['noteReader'] }
    ]
  },
  {
    id: 'rhythm', group: 'Foundations', title: 'Rhythm and meter',
    intro: 'Rhythm is when notes start and how long they last, measured against a steady pulse.',
    sections: [
      {
        h: 'Note values', table: {
          head: ['Note', 'Beats in 4/4', 'Rest', 'Count'],
          rows: [['Whole', '4', 'Whole rest', '1 2 3 4'], ['Half', '2', 'Half rest', '1 2'], ['Quarter', '1', 'Quarter rest', '1'], ['Eighth', '½', 'Eighth rest', '1 &'], ['Sixteenth', '¼', 'Sixteenth rest', '1 e & a']]
        }
      },
      { h: 'Meter', html: '<p>The time signature is two numbers. The top says how many beats are in a bar, the bottom says which note value gets the beat. 4/4 has four quarter-note beats, 3/4 has three, and 6/8 usually feels like two groups of three eighth notes.</p><p>A dot lengthens a note by half. A tie joins two notes into one sound. A triplet fits three notes into the time of two.</p>' },
      { h: 'Hear the patterns', html: '<p>Listen to each pattern, then play it on one note.</p>', widget: ['rhythmLab'] },
      { h: 'Swing', html: '<p>In swing, each pair of eighth notes is played long-short, about 2:1, like the first and third notes of a triplet. Accent the second and fourth beat. It is a feel you learn by listening.</p>' }
    ]
  },
  {
    id: 'intervals', group: 'Foundations', title: 'Intervals',
    intro: 'An interval is the distance between two notes. Every scale, chord and melody is built from them.',
    sections: [
      { h: 'Counting and quality', html: '<p>First count the letter names, including the first and last: C up to E is a <b>third</b> (C D E). Then find the quality by counting half steps. Unisons, fourths, fifths and octaves are <b>perfect</b> (0, 5, 7, 12 half steps). Seconds, thirds, sixths and sevenths are <b>major</b> or <b>minor</b>: the minor one is a half step smaller.</p><p>Make a major interval a half step bigger and it is augmented; make a minor or perfect one a half step smaller and it is diminished.</p>' },
      {
        h: 'Half steps to name', table: {
          head: ['Half steps', 'Name', 'Short'],
          rows: [['1', 'Minor 2nd', 'm2'], ['2', 'Major 2nd', 'M2'], ['3', 'Minor 3rd', 'm3'], ['4', 'Major 3rd', 'M3'], ['5', 'Perfect 4th', 'P4'], ['6', 'Tritone (aug 4th or dim 5th)', 'TT'], ['7', 'Perfect 5th', 'P5'], ['8', 'Minor 6th', 'm6'], ['9', 'Major 6th', 'M6'], ['10', 'Minor 7th', 'm7'], ['11', 'Major 7th', 'M7'], ['12', 'Octave', 'P8']]
        }
      },
      { h: 'Explore', html: '<p>Choose the lower note and an interval. Notice the hook that helps you remember each sound.</p>', widget: ['intervalExplorer'] }
    ]
  },
  {
    id: 'major-scale', group: 'Foundations', title: 'Major scales and key signatures',
    intro: 'The major scale is the reference for almost everything else: you describe other scales and chords by how they differ from it.',
    sections: [
      { h: 'The pattern', html: '<p>Every major scale is whole, whole, half, whole, whole, whole, half (W W H W W W H). From C that gives all the white keys. From any other starting note some notes must be sharpened or flattened to keep the pattern, and the key signature lists them.</p>', widget: ['scaleExplorer', { root: 'C', scale: 'major' }] },
      { h: 'The circle of fifths', html: '<p>Going up a fifth adds one sharp. Going up a fourth adds one flat. Arranged in a circle, the twelve keys show the signature at a glance, and each major key sits beside its relative minor.</p>', widget: ['circle'] }
    ]
  },
  {
    id: 'minor-scales', group: 'Foundations', title: 'Minor scales',
    intro: 'Minor has three common forms. They share the flat third that gives the minor sound.',
    sections: [
      { h: 'Natural, harmonic, melodic', html: '<p><b>Natural minor</b> (Aeolian) is the major scale starting on its sixth note. <b>Harmonic minor</b> raises the seventh so that the dominant chord is major and pulls to the tonic. <b>Melodic minor</b> raises the sixth and seventh going up, which removes the awkward step-and-a-half gap. In jazz the melodic minor scale is used both ways, with the raised notes always.</p>', widget: ['scaleExplorer', { root: 'A', scale: 'minor' }] },
      { h: 'Relative and parallel', html: '<p>A major key and its relative minor share a key signature (C major and A minor). A major key and its parallel minor share a tonic (C major and C minor).</p>' }
    ]
  },
  {
    id: 'triads', group: 'Foundations', title: 'Triads and inversions',
    intro: 'A triad is three notes stacked in thirds. It is the basic unit of harmony.',
    sections: [
      { h: 'Four triads', html: '<p>Major: major third plus minor third (C E G). Minor: minor third plus major third (C E♭ G). Diminished: two minor thirds (C E♭ G♭). Augmented: two major thirds (C E G♯). The lowest note is the root and the others are the third and the fifth.</p>', widget: ['chordExplorer', { root: 'C', q: 'maj' }] },
      { h: 'Inversions', html: '<p>Rearrange the notes so that a different one is lowest. The chord stays the same but the sound and the position under your hand change. Use inversions to move smoothly from chord to chord.</p>' }
    ]
  },
  {
    id: 'diatonic', group: 'Foundations', title: 'Diatonic harmony and Roman numerals',
    intro: 'Stacking thirds on each note of a scale produces the chords of the key. Roman numerals name them by position.',
    sections: [
      { h: 'The chords of a major key', html: '<p>Uppercase numerals mean major, lowercase mean minor, and ° means diminished. The qualities of triads in any major key follow the same pattern: <b>I ii iii IV V vi vii°</b>. Add sevenths and you get <b>Imaj7 ii7 iii7 IVmaj7 V7 vi7 viiø7</b>.</p><p>The three jobs: tonic (I, iii, vi) is home, subdominant (ii, IV) moves away, dominant (V, vii°) wants to return.</p>', widget: ['diatonic', { root: 'C', sevenths: true }] },
      { h: 'Why numerals', html: '<p>Numerals let you think about a progression independent of key. ii–V–I is the same set of relationships in every key, and so is I–vi–ii–V.</p>' }
    ]
  },
  {
    id: 'seventh-chords', group: 'Jazz', title: 'Seventh chords',
    intro: 'Four-note chords are the basic sound of jazz. The third and seventh define the quality.',
    sections: [
      {
        h: 'The main qualities', table: {
          head: ['Chord', 'Notes on C', 'Formula', 'Sound'],
          rows: [['Cmaj7', 'C E G B', 'R 3 5 7', 'Smooth, open'], ['C7', 'C E G B♭', 'R 3 5 ♭7', 'Tense, wants to move'], ['Cm7', 'C E♭ G B♭', 'R ♭3 5 ♭7', 'Mellow'], ['Cm7♭5', 'C E♭ G♭ B♭', 'R ♭3 ♭5 ♭7', 'Dark, unstable'], ['Cdim7', 'C E♭ G♭ B♭♭', 'R ♭3 ♭5 ♭♭7', 'Symmetrical, tense'], ['Cm(maj7)', 'C E♭ G B', 'R ♭3 5 7', 'Dramatic']]
        }
      },
      { h: 'Build and compare', html: '<p>Switch between types on the same root and notice which note changes.</p>', widget: ['chordExplorer', { root: 'C', q: 'm7' }] },
      { h: 'Chord symbols', html: '<p>Chord symbols vary by publisher: Cmaj7 is also written CM7 or CΔ; Cm7 is C-7; Cm7♭5 is Cø. Learn all of them so you can read any chart.</p>' }
    ]
  },
  {
    id: 'ii-v-i', group: 'Jazz', title: 'ii–V–I and guide tones',
    intro: 'The ii–V–I is the building block of jazz harmony. Guide tones make its logic audible.',
    sections: [
      { h: 'Three chords', html: '<p>In C: Dm7 (ii), G7 (V) and Cmaj7 (I). The ii sets up the V, and the V resolves to the I. The roots move down a fifth each time.</p><p>The <b>3rd and 7th</b> of each chord are the guide tones. In this progression the 7th of one chord falls by a half step to the 3rd of the next. Play the two lines separately: <b>C → B → B</b> (7th of ii, 3rd of V, 7th of I) and <b>F → F → E</b> (3rd of ii, 7th of V, 3rd of I).</p>' },
      { h: 'Rootless voicings in any key', html: '<p>Play the voicing in the left hand, with the bass (or your other hand) taking the root. Gold keys are the guide tones.</p>', widget: ['voicingLab'] },
      { h: 'Minor ii–V–i', html: '<p>In a minor key the ii is half-diminished (Dm7♭5), the V is dominant, often altered (G7♭9 or G7alt), and the tonic is a minor chord. Try the minor option in the Voicing Lab.</p>', presets: [['Hear major ii–V–I with the band', 'ii-v-i'], ['Hear minor ii–V–i', 'minor-ii-v-i']] }
    ]
  },
  {
    id: 'modes', group: 'Jazz', title: 'Modes and chord-scale theory',
    intro: 'Each chord type suggests a scale. Chord-scale theory gives you notes that fit the harmony.',
    sections: [
      { h: 'Modes of the major scale', html: '<p>A mode is the same set of notes starting on a different degree. In C major: Ionian (C), Dorian (D), Phrygian (E), Lydian (F), Mixolydian (G), Aeolian (A), Locrian (B). Each has its own colour, defined by how it differs from major: Dorian has ♭3 and ♭7, Lydian has ♯4, Mixolydian has ♭7.</p>', widget: ['scaleExplorer', { root: 'D', scale: 'dorian' }] },
      {
        h: 'Which scale for which chord', table: {
          head: ['Chord', 'First choice', 'Also try'],
          rows: [['maj7', 'Ionian or Lydian', 'Major pentatonic'], ['m7', 'Dorian', 'Minor pentatonic, Aeolian'], ['7', 'Mixolydian', 'Lydian dominant, bebop dominant, blues'], ['7 (to a minor chord)', 'Altered', 'Half-whole diminished, harmonic minor from the 5th'], ['m7♭5', 'Locrian', 'Locrian ♮2'], ['dim7', 'Whole-half diminished', ''], ['m(maj7)', 'Melodic minor', 'Harmonic minor']]
        }
      },
      { h: 'Use it', html: '<p>Start the band, watch the suggested scale for each chord and play it. After a while the scales become a palette, not a rule.</p>', presets: [['Practise over ii–V–I', 'ii-v-i'], ['Dorian vamp', 'dorian']] }
    ]
  },
  {
    id: 'extensions', group: 'Jazz', title: 'Extensions and alterations',
    intro: 'Chord tones above the seventh add colour. Alterations add tension.',
    sections: [
      { h: 'Extensions', html: '<p>The 9th is the 2nd an octave up, the 11th is the 4th and the 13th is the 6th. Major seventh chords sound good with 9 and ♯11. Minor sevenths accept 9 and 11. Dominant sevenths accept 9 and 13.</p>', widget: ['chordExplorer', { root: 'G', q: '13' }] },
      { h: 'Alterations on a dominant', html: '<p>A dominant seventh chord can alter its fifth and ninth: ♭9, ♯9, ♯11 (or ♭5) and ♭13. They add tension that resolves when the chord moves to its tonic. A chord labelled <b>7alt</b> may use any of them.</p>' },
      { h: 'Avoid notes', html: '<p>Some extensions clash with the chord: the natural 11 on a major chord, for example, rubs against the 3rd. When in doubt, add one extension at a time and listen.</p>' }
    ]
  },
  {
    id: 'substitution', group: 'Jazz', title: 'Substitution and reharmonization',
    intro: 'Replace chords with others that share notes or functions. The melody stays the same and the harmony gets a fresh colour.',
    sections: [
      { h: 'Tritone substitution', html: '<p>A dominant seventh chord shares its 3rd and 7th with the dominant chord a tritone away, with the notes swapped. G7 (B and F) and D♭7 (C♭ and F) are interchangeable. The bass then moves by half step: Dm7 – D♭7 – Cmaj7.</p>', presets: [['Hear the tritone ii–V–I', 'tritone']] },
      {
        h: 'Secondary dominants', html: '<p>Any diatonic chord can be preceded by its own dominant. In C, the dominants of ii, iii, IV, V and vi are:</p>', table: {
          head: ['Target', 'Dominant', 'Name'],
          rows: [['Dm7 (ii)', 'A7', 'V7/ii'], ['Em7 (iii)', 'B7', 'V7/iii'], ['Fmaj7 (IV)', 'C7', 'V7/IV'], ['G7 (V)', 'D7', 'V7/V'], ['Am7 (vi)', 'E7', 'V7/vi']]
        }
      },
      { h: 'Other tools', html: '<ul><li><b>Related ii:</b> put the ii7 of a dominant before it (Am7 D7 before Dm7 G7).</li><li><b>Passing diminished:</b> C♯dim7 between Cmaj7 and Dm7.</li><li><b>Modal interchange:</b> borrow from the parallel minor, such as ♭VII7 (B♭7), ♭VImaj7 (A♭maj7) or iv7 (Fm7).</li></ul>', presets: [['Hear a turnaround', 'turnaround']] }
    ]
  },
  {
    id: 'forms', group: 'Jazz', title: 'Forms: blues, AABA and rhythm changes',
    intro: 'A form is the structure you loop through. Knowing it lets you solo without getting lost.',
    sections: [
      { h: '12-bar blues', html: '<p>Basic: C7 | C7 | C7 | C7 | F7 | F7 | C7 | C7 | G7 | F7 | C7 | G7. The jazz version adds movement: bar 4 gets Gm7 C7, bar 6 uses F♯dim7, and the end has a turnaround.</p>', presets: [['Play the jazz blues', 'blues']] },
      { h: '32-bar AABA', html: '<p>Two statements of the same 8-bar A section, a contrasting 8-bar bridge (B) and the return of A. Many standards follow it, and its familiar sections make it easy to follow while improvising. The B section usually moves to a new key.</p>' },
      { h: 'Rhythm changes', html: '<p>An AABA form based on the chord pattern of a famous 1930s tune. The A section is I–vi–ii–V repeated with a move to IV in bar 5. Hundreds of tunes use this form, so learn it.</p>', presets: [['Hear the A section', 'rhythm']] },
      { h: 'Reading a chart', html: '<p>Bars are separated by vertical lines. Two chords in a bar share the bar equally. Repeat signs loop a section, and numbered endings (1., 2.) change the last bars each time. The Lead Sheet Builder uses the same layout.</p>' }
    ]
  }
];
