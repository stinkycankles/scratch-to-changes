/* data-theory-new.js: topics added in Phase 5 (same shape as data-theory.js). Loaded after data-theory-deeper.js.
   Fields: id, level, group, order, title, intro, top (open sections), sections [{h, html, play?, bpm?, widget?, table?, presets?}],
   exercises [{q, a, why}] (answers checked by the music engine in tests/theory-new.test.mjs), links {lessons, drills}. */
window.PP = window.PP || {};
(function (PP) {
  const NEW = [];

  NEW.push({
    id: 'lead-sheets', level: 'intermediate', group: 'Forms', order: 125, title: 'Reading lead sheets and chord symbols',
    intro: 'A lead sheet is a one-page map of a tune: the melody, the chord symbols and the form. Reading one quickly is how jazz musicians learn, share and play tunes together.',
    exercises: [
      { q: 'Spell Fm7♭5.', a: ['F A♭ C♭ E♭', 'F Ab Cb Eb'], why: 'Fm7♭5 is a diminished triad (F A♭ C♭) plus a minor 7th (E♭). The 5th is C♭, not B, because the chord uses each letter once.' },
      { q: 'Write Cm7♭5 using the half-diminished sign.', a: ['Cø', 'Cø7'], why: 'The sign ø means half-diminished, which is the same chord as m7♭5.' },
      { q: 'Write a C dominant 7th with a raised 9th as a chord symbol.', a: ['C7♯9', 'C7#9'], why: 'A dominant 7th is C7, and the raised 9th is written after it as ♯9. Together: C7♯9.' }
    ],
    links: { lessons: ['5.1', '8.4'], drills: ['roman-numeral-analysis', 'hear-the-form'] },
    sections: [
      { h: 'What a lead sheet holds', html: '<p>A lead sheet gives you three things: the <b>melody</b> on one staff, the <b>chord symbols</b> above it, and the <b>form</b> (bar lines, repeats, endings and section letters). It leaves out the left hand, the bass line and the rhythm of the comping. Those are your job, and that is what makes jazz different from reading a fully written piece.</p><p>Look first at the title line: the key, the tempo or style (such as "medium swing"), and the time signature. Then scan the whole page before you play anything.</p>' },
      {
        h: 'Reading the symbols', html: '<p>A chord symbol is a root letter plus a quality. Read the root first, then the quality, then anything added in brackets or after it. The table spells each symbol on C.</p>',
        table: { head: ['Symbol', 'Meaning', 'Notes on C'], rows: [['Cmaj7', 'major 7th', 'C E G B'], ['Cm7', 'minor 7th', 'C E♭ G B♭'], ['C7', 'dominant 7th', 'C E G B♭'], ['Cm7♭5 (Cø)', 'half-diminished', 'C E♭ G♭ B♭'], ['C°7', 'diminished 7th', 'C E♭ G♭ A'], ['C6', 'major 6th', 'C E G A'], ['C7♯9', 'dominant, raised 9th', 'C E G B♭ D♯']] }
      },
      { h: 'The same chord, different symbols', html: '<p>Publishers do not agree on how to write chords. The same major 7th chord appears as Cmaj7, CΔ or CM7, a minor 7th as Cm7, C−7 or Cmin7, and a half-diminished chord as Cm7♭5 or Cø. Learn all of them. When a page seems to contradict itself, check the quality against the key and the neighbouring chords: a ii chord in a major key is almost always minor 7.</p><p>Some symbols also differ in what they imply. A plain "C7" usually says nothing about the 9th or 13th, so you can add them if they fit the melody. A "C7♭9" is specific, so keep the ♭9.</p>' },
      { h: 'Repeats, endings and shorthand', html: '<p>A <b>repeat sign</b> sends you back to the start, or to the opening repeat. First and second endings (brackets marked 1. and 2.) tell you to play the first ending the first time and skip to the second the next. <b>D.C.</b> (da capo) goes back to the start, <b>D.S.</b> (dal segno) goes to the sign, and <b>al Fine</b> or <b>al Coda</b> says where to stop or jump.</p><p>Charts use shorthand too. A slash (/) is one beat of the same chord, a percent sign (%) repeats the previous bar, and two symbols in one bar usually share it equally: each gets two beats in 4/4. Count the bars as you read so that you stay in the form.</p>' },
      { h: 'A three-pass routine', html: '<p>First pass, without playing: find the key, count the bars of each section, and circle every ii–V. Second pass: play the melody alone, slowly, with the metronome. Third pass: add the chords, starting with just roots and guide tones in the left hand. Only then add rhythm and decoration.</p><p>This routine turns an unfamiliar chart into something you understand, and it works at any level. It also tells you what to practise: a hard bar is usually a hard ii–V.</p>' },
      { h: 'Turning a symbol into a voicing', html: '<p>Once you read a symbol, you still have to choose what to play. On piano, a good default is the root (or no root, if the bass plays it) and the 3rd and 7th in the left hand, with the melody on top. On guitar, a three- or four-note shape on the middle strings that contains the 3rd and 7th does the same job. See the voicings and comping topics for next steps.</p>' },
      { h: 'Common mistakes', html: '<ul><li>Reading each chord separately rather than seeing ii–V–I groups.</li><li>Ignoring the key and then misreading a ii chord as major.</li><li>Playing the chart without counting bars, so the form gets lost.</li><li>Assuming every "7" chord is the same: a C7♭9 and a C7 need different notes.</li></ul>' }
    ]
  });

  NEW.push({
    id: 'transposition', level: 'intermediate', group: 'Harmony', order: 75, title: 'Transposition',
    intro: 'To transpose is to move music to another key without changing its shape. It lets you play a tune in a singer’s key, play with a horn player, and see that every key uses the same patterns.',
    exercises: [
      { q: 'Transpose Dm7 G7 Cmaj7 up a whole step.', a: ['Em7 A7 Dmaj7'], why: 'Every root moves up two half steps and the qualities stay the same: D to E, G to A, C to D.' },
      { q: 'A tune in B♭ has Cm7 as its ii chord. What is its ii chord if you move the tune up a major 3rd to D?', a: ['Em7'], why: 'Move the root up four half steps: C to E. The quality stays minor 7, so Em7. In D major, the ii chord is Em7.' },
      { q: 'A B♭ trumpet player reads a part for a concert C. Which note should the part show?', a: ['D'], why: 'A B♭ trumpet sounds a major 2nd lower than written. For the sound to be C, the written note must be D.' }
    ],
    links: { lessons: ['4.1', '5.3'], drills: ['ii-v-i-twelve-keys', 'roman-numeral-analysis'] },
    sections: [
      { h: 'What transposing means', html: '<p>Transposing moves every note and chord by the same interval. The tune keeps its shape: the steps, leaps and rhythm are the same, only the pitch changes. A chord keeps its quality (a minor 7th stays minor 7), and only its root changes.</p><p>Transposing is more than a trick. Playing a tune in a new key tests whether you know it as sound and shape or only as finger positions.</p>' },
      { h: 'Method one: move by an interval', html: '<p>Choose the interval, then move every note or chord root by it. To go from C up to E♭ is a minor 3rd, so each root goes up a minor 3rd: Dm7 becomes Fm7, G7 becomes B♭7 and Cmaj7 becomes E♭maj7. Check by counting half steps (three in this case).</p><p>Spell the result for the new key, not by adding sharps blindly. In E♭ the chord is B♭7, not A♯7.</p>', play: 'D4+F4+A4+C5:2 G3+B3+D4+F4:2 C4+E4+G4+B4:3 _:1 E4+G4+B4+D5:2 A3+C#4+E4+G4:2 D4+F#4+A4+C#5:3' },
      { h: 'Method two: use Roman numerals', html: '<p>Write the chords as numerals in the old key, then read them off in the new key. A ii–V–I is the same pattern in any key. The sentence "ii–V–I in F" gives Gm7, C7, Fmaj7, and "ii–V–I in A♭" gives B♭m7, E♭7, A♭maj7. This is the fastest method once your numerals are fluent, and it is how musicians transpose whole tunes in their heads.</p>' },
      { h: 'Transposing instruments', html: '<p>Some instruments sound different from what is written. A B♭ trumpet or tenor sax sounds a major 2nd lower than written, so its written part is a major 2nd higher than the concert pitch. An E♭ alto sax sounds a major 6th lower than written, so its part is written a major 6th higher (up a 6th) than concert pitch.</p><p>When you play with a horn player and read the same chart, you may have to transpose a chart by these amounts. Many fake books print versions for B♭ and E♭ instruments for that reason.</p>' },
      { h: 'Practising in every key', html: '<p>Learn one ii–V–I, one blues and one short tune in every key. Move round the circle of fifths: C, F, B♭, E♭, A♭, D♭, G♭, then B, E, A, D, G. At first look at the chart; later play from the numerals. The patterns do not change: only the starting point does. The twelve-keys drills in this app work exactly this way.</p>' },
      { h: 'Common mistakes', html: '<ul><li>Transposing the roots but forgetting to change the quality labels back, so a Dm7 becomes a D7.</li><li>Using sharps where the key wants flats, or the opposite.</li><li>Moving some chords by the wrong interval after an accidental. Check against the numerals.</li><li>Forgetting the melody: if the chords move up a whole step, so does every melody note.</li></ul>' }
    ]
  });

  NEW.push({
    id: 'slash-chords', level: 'intermediate', group: 'Voicings', order: 95, title: 'Slash chords and the bass line',
    intro: 'A slash chord names a chord and a bass note separately. They write a smooth bass line into a chart, and they also name sounds that no simple chord symbol can.',
    exercises: [
      { q: 'In Am7/G, which note is in the bass?', a: ['G'], why: 'The letter after the slash is the bass note, so the chord is Am7 with G below.' },
      { q: 'The progression is C, G/B, Am. List the bass notes.', a: ['C B A', 'C, B, A'], why: 'C has its root in the bass. G/B puts B in the bass, and Am has its root, A. The bass walks down by step: C B A.' },
      { q: 'Spell G/B from the bass up: bass first, then the other chord tones in order.', a: ['B D G'], why: 'G major is G B D. With B in the bass, the stack is B then D then G, which is first inversion.' }
    ],
    links: { lessons: ['3.2', '6.1'], drills: ['triad-inversions-walk'] },
    sections: [
      { h: 'Two jobs for a slash', html: '<p>The part before the slash is the chord. The part after the slash is the lowest note. If the bass note is a chord tone, as in C/E (E is the 3rd of C), the slash tells you which inversion to use. If it is not a chord tone, as in F/G, the slash names a new colour: F major over a G bass has G in the bass and F, A and C above it. That sounds like a suspended dominant (G9sus4 with no 5th).</p>' },
      { h: 'Bass lines that walk', html: '<p>Inversion slash chords smooth out a bass line. Compare C, G, Am, G with C, G/B, Am, G. The bass in the second version walks C, B, A, G by step instead of leaping around. The harmony is unchanged but the bass line is a melody of its own. Listen to this when you play a ballad or a singer-songwriter tune.</p>', play: 'C3+E4+G4+C5:2 B2+D4+G4+B4:2 A2+C4+E4+A4:2 G2+B3+D4+G4:2' },
      { h: 'Slash chords for sound', html: '<p>Some slash chords are not inversions. In F/G the F triad sits over a G bass. Play G in the left hand and F A C in the right: it is a G9sus4 sound, dominant but without the 3rd. Another is D/C: with D F♯ A over a C bass you hear C, 9, ♯11 and 13, a lydian colour with no 3rd. In F/G the triad sits a whole step below the bass, and in D/C a whole step above it. Both are common ways to colour a chord.</p><p>Many modern jazz and pop charts use them because they are short to write and easy to play.</p>' },
      { h: 'Pedal point', html: '<p>A <b>pedal point</b> keeps one bass note while the chords above it change. A chart might show C, F/C, G/C, C: every chord has C in the bass. The harmony moves on top while the bass stays still, which builds tension and resolves when the bass finally moves.</p>' },
      { h: 'Playing them', html: '<p>On piano, play the slash note in your left hand, alone or doubled an octave below, and the rest of the chord in the right. On guitar, put the bass note on one of the lowest three strings and the chord shape above; a fretting hand thumb or an open string often helps. When the bass note is not in the shape, you may have to leave out the root to make it fit.</p>' },
      { h: 'Common mistakes', html: '<ul><li>Ignoring the slash and playing the chord in root position.</li><li>Reading C/E as "C or E" instead of "C over E".</li><li>Doubling the bass note in the upper voices so the chord sounds thick.</li><li>Forgetting that the bass in a rhythm section may be a bassist, who plays the slash note for you.</li></ul>' }
    ]
  });

  NEW.push({
    id: 'minor-ii-v-i', level: 'intermediate', group: 'Harmony', order: 55, title: 'The minor ii–V–i in depth',
    intro: 'The minor ii–V–i is the darker twin of the major one. Its chords come from the minor scale and its harmonic variation, and it is a part of almost every jazz standard.',
    exercises: [
      { q: 'Spell the ii chord in an A minor ii–V–i.', a: ['B D F A'], why: 'The ii is built on B, the 2nd note of A minor. As a half-diminished chord, Bm7♭5, it is B D F A.' },
      { q: 'Name the V7 chord in a C minor ii–V–i.', a: ['G7'], why: 'The V is on the 5th note of C, which is G, and it is dominant (often altered): G7.' },
      { q: 'In Dm7♭5 to G7 to Cm7, name the 7th of the first chord.', a: ['C'], why: 'Dm7♭5 is D F A♭ C. Its 7th is C, and that falls a half step to B, the 3rd of G7.' }
    ],
    links: { lessons: ['6.3', '6.4'], drills: ['minor-ii-v-i'] },
    sections: [
      { h: 'The three chords', html: '<p>In C minor the progression is <b>Dm7♭5</b> (D F A♭ C), <b>G7</b> (G B D F, often with ♭9 or altered notes) and <b>Cm7</b> (C E♭ G B♭), or Cm6 or Cm(maj7) as a tonic. Compared with the major version, the ii is half-diminished rather than minor 7, and the I chord is minor.</p><p>The distance between roots is the same as before: a fourth up (or a fifth down) from ii to V, and again from V to i.</p>', play: 'D4+F4+Ab4+C5:3 G3+B3+D4+F4:3 C4+Eb4+G4+Bb4:4' },
      { h: 'Where the chords come from', html: '<p>The ii comes from natural minor: the 2nd degree of C natural minor is D, and the chord D F A♭ C uses only notes of that scale. The V is different. A V chord built from natural minor would be minor (G B♭ D F), which has no pull to the tonic. Raising the 7th (B♮ in C) gives the harmonic minor and a dominant V: G B D F. That raised note is a half step below the tonic, which is the pull we hear.</p><p>The ♭9 (A♭) also belongs to harmonic minor, which is why G7♭9 is so natural in a minor key.</p>' },
      { h: 'Guide tones', html: '<p>The same smooth guide-tone motion applies. The 3rd of the ii (F) becomes the 7th of the V (F) and then the 3rd of the i (E♭). The 7th of the ii (C) falls to the 3rd of the V (B), then to the 7th of the i (B♭). The second line is chromatic: C, B, B♭. It is one of the sweetest descents in jazz.</p>' },
      { h: 'Scale choices', html: '<p>Over the ii: D locrian or, more usually, locrian with a natural 9th (D E F G A♭ B♭ C), which avoids the harshest note. Over the V: the altered scale (G A♭ B♭ B D♭ E♭ F), the half-whole diminished scale, or Phrygian dominant (G A♭ B C D E♭ F), depending on the sound you want. Over the i: dorian or melodic minor for a bright sound, natural minor for a darker one.</p><p>Teachers do not agree about the best scale for the V chord in a minor ii–V–i. Some prefer Phrygian dominant because it is diatonic to harmonic minor, others prefer altered because it has more tension. Try both and listen.</p>' },
      { h: 'Voicings', html: '<p>Rootless voicings work as in major. For Dm7♭5 use F A♭ C E (♭3, ♭5, ♭7, 9). For G7♭9 use B E F A♭ (3, 13, ♭7, ♭9). For Cm7 use E♭ G B♭ D. Play them near middle C and check that the top note moves by a half step or stays still.</p>', presets: [['Hear minor ii–V–i with the band', 'minor-ii-v-i']] },
      { h: 'Spotting it in tunes', html: '<p>Look for a half-diminished chord followed by a dominant a fourth higher, resolving to a minor chord a fifth below it. Many standards use it for the whole of a section, and many more use it for a bar or two to turn toward a new key. A minor ii–V can also resolve to a major chord (a "minor ii–V–I"): the ii–V is minor but the home chord is major, as in the end of several tunes.</p>' },
      { h: 'Common mistakes', html: '<ul><li>Playing a major ii chord (Dm7) in a minor ii–V–i, which pulls toward the relative major.</li><li>Leaving out the ♭9 or other alteration on the V, so it sounds like a plain major chord.</li><li>Treating the three chords as separate when the guide tones are a single line.</li></ul>' }
    ]
  });

  NEW.push({
    id: 'dim-chords', level: 'advanced', group: 'Advanced harmony', order: 35, title: 'Diminished chords: passing and common-tone',
    intro: 'The diminished seventh chord is built of stacked minor thirds. It is symmetrical, so one shape serves four chords, and that makes it a flexible way to move smoothly between others.',
    exercises: [
      { q: 'Spell C♯°7.', a: ['C♯ E G B♭', 'C# E G Bb'], why: 'Stack minor thirds from C♯: E, G, then B♭ (a diminished 7th above C♯). Each is three half steps above the last.' },
      { q: 'How many different diminished 7th chords are there?', a: ['3', 'three'], why: 'The chord repeats every three half steps, so there are only 12 ÷ 4 = 3 different sets of notes.' },
      { q: 'C♯°7 holds the notes of which dominant 7♭9 chord, without its root? Give the chord symbol.', a: ['A7♭9', 'A7b9'], why: 'A7♭9 is A C♯ E G B♭. Without the root A, the notes are C♯ E G B♭, which is C♯°7.' }
    ],
    links: { lessons: ['6.4'], drills: ['tritone-sub-line'] },
    sections: [
      { h: 'A chord of minor thirds', html: '<p>A diminished 7th chord stacks three minor thirds: C E♭ G♭ B𝄫 (which sounds as A). The four notes are equally spaced, three half steps apart, so the chord looks the same in every inversion. Any of its four notes can be called the root, which means C°7, E♭°7, G♭°7 and A°7 are the same chord. There are only three different diminished 7th chords in all.</p><p>The sound is tense and unresolved, which is exactly why composers use it as a connecting chord.</p>', play: 'C4+Eb4+Gb4+A4:3 Db4+E4+G4+Bb4:3 D4+F4+Ab4+B4:3' },
      { h: 'The passing diminished', html: '<p>Between two chords whose roots are a whole step apart, a diminished chord a half step above the lower one makes a smooth bridge. In C: Cmaj7, C♯°7, Dm7. The bass climbs C, C♯, D, and the other voices move by half steps. C♯°7 is C♯ E G B♭, and Dm7 is D F A C: C♯ goes up to D, E goes up to F, G goes up to A, and B♭ falls to A or rises to C. Each voice moves by step.</p><p>It is the same chord as a rootless A7♭9, which is the V of Dm. That is why it feels as if it leads to the ii.</p>', play: 'C4+E4+G4+B4:3 C#4+E4+G4+Bb4:3 D4+F4+A4+C5:4' },
      { h: 'The descending diminished', html: '<p>A diminished chord a half step above a chord can also lead down. In C, Cmaj7, E♭°7, Dm7 then G7 is a classic turnaround: the bass descends C, E♭, D, G. E♭°7 (E♭ G♭ A C) shares the notes C and A with Dm7 (D F A C), and the other two move by half steps downward: E♭ to D, G♭ to F. It is smooth, and it adds a chromatic touch to the start of a ii–V.</p>' },
      { h: 'The common-tone diminished', html: '<p>A common-tone diminished chord decorates a chord by sharing one of its notes. C°7 (C E♭ G♭ A) over Cmaj7 shares C. The other three notes step up to the notes of the chord: E♭ to E and G♭ to G, with A stepping to G or B. The effect is like a short breath of tension, and the harmony does not leave C. Use it to add motion to a chord that lasts a bar or two.</p>' },
      { h: 'Diminished and the dominant', html: '<p>A dominant 7♭9 chord without its root is a diminished 7th chord. G7♭9 is G B D F A♭, and B D F A♭ is B°7. So B°7 can stand for G7♭9, and it can also stand for D7♭9, F7♭9 and A♭7♭9 (each without its root). This one chord can lead to four different keys, which is why classical composers used it to modulate quickly.</p><p>In jazz, you often see a diminished chord written where the player might hear a rootless V7♭9. Either way, think of it as pointing to the chord a half step above.</p>' },
      { h: 'Playing and seeing it', html: '<p>On the keyboard, any diminished 7th chord is four notes three half steps apart. Move it up by three half steps and you play exactly the same notes. On the guitar, a diminished 7th shape on four adjacent strings repeats every three frets, so you can slide it up and down with one fingering.</p>' },
      { h: 'Common mistakes', html: '<ul><li>Worrying about the spelling of the top note: with C as the root it is strictly B𝄫, but charts and players treat it as A. Both sound the same.</li><li>Leaving a passing diminished chord on for too long: it is meant to connect, not to sit.</li><li>Ignoring where it resolves: choose the chord a half step above, and the passing diminished resolves there.</li></ul>' }
    ]
  });

  // NEW-BATCH-END

  NEW.forEach(function (t) { PP.THEORY.push(t); });
  PP.THEORY_NEW = NEW;
})(window.PP);
