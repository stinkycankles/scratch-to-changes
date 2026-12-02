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

  NEW.push({
    id: 'counterpoint', level: 'advanced', group: 'Lines and voice leading', order: 95, title: 'Counterpoint and voice-leading basics',
    intro: 'Counterpoint is the art of making two or more melodies fit together. The same ideas explain why some chord changes sound smooth and others sound clumsy.',
    exercises: [
      { q: 'Two voices move from C4 and E4 to D4 and F4. What kind of motion is it: parallel, contrary or oblique?', a: ['parallel', 'similar', 'parallel motion'], why: 'Both voices move up by a step, in the same direction and by the same distance, so the motion is parallel.' },
      { q: 'One voice holds C4 while the other moves from E4 to F4. What kind of motion is it?', a: ['oblique', 'oblique motion'], why: 'One voice stays and the other moves, which is oblique motion.' },
      { q: 'The lower voice moves C3 to D3 and the upper voice G3 to A3. What is the problem?', a: ['parallel fifths', 'parallel 5ths', 'parallel fifth'], why: 'Both intervals are perfect 5ths (7 half steps) and both voices move in the same direction. That makes parallel fifths, which weaken the independence of the voices.' }
    ],
    links: { lessons: ['3.2', '7.2'], drills: ['guide-tone-lines', 'triad-inversions-walk'] },
    sections: [
      { h: 'Two lines, one sound', html: '<p>In counterpoint each voice is a melody in its own right, and the voices also sound good together. That gives two ways to judge a line: horizontally (is it a good tune?) and vertically (does it fit with the other lines at each beat?). A good bass line is a melody. A good guide-tone line is a melody too. The pairing of the two is counterpoint.</p>' },
      { h: 'Four kinds of motion', html: '<p>Two voices can move in four ways. <b>Parallel</b> motion keeps the interval the same (both go up a step). <b>Similar</b> motion goes the same direction by different amounts. <b>Contrary</b> motion goes opposite ways. <b>Oblique</b> motion has one voice hold and the other move. Contrary and oblique motion give the lines independence. Parallel motion makes them sound like one thick line. The example plays parallel thirds, then oblique motion (the top note holds), then contrary motion.</p>', play: 'C4+E4:1 D4+F4:1 E4+G4:1 C4+G4:1 D4+F4:1 E4+E4:2' },
      { h: 'Rules of thumb', html: '<ul><li>Avoid parallel perfect fifths and octaves between independent voices: they fuse the lines into one.</li><li>Prefer contrary motion, especially when approaching a perfect interval.</li><li>Move mostly by step. After a leap, usually step back in the opposite direction.</li><li>Give each voice one high point, so it has a shape.</li><li>Use parallel 3rds and 6ths freely: they sound sweet and keep the lines distinct enough.</li></ul><p>These are guidelines from the style of Renaissance and Baroque music. They explain a lot, but jazz and later music break them on purpose, so treat them as tools.</p>' },
      { h: 'Counterpoint in a jazz band', html: '<p>A walking bass line against a melody is counterpoint: the bass moves mostly by step while the melody has its own shape. A guide-tone line moves by half steps in contrary or oblique motion against the bass. Even the left hand and right hand in a solo piano arrangement are two voices.</p><p>When you reharmonize or voice chords, listen to the top and bottom voices as a duet. If they run in parallel, try changing one of them.</p>' },
      { h: 'Voice leading in chords', html: '<p>When a chord changes, keep the notes common to both chords in the same voice and move the others by the smallest step. That is voice leading, and it is counterpoint applied to chords. In C to Am, the notes C and E are in both chords, so hold them and let G move down to A. The result is smooth and needs only one finger to move.</p>', play: 'C4+E4+G4:2 C4+E4+A4:2 D4+F4+A4:2 B3+D4+G4:2' },
      { h: 'A worked example', html: '<p>Write a bass line for the melody C D E D C. Answer with contrary motion: while the melody climbs (C D E), let the bass descend (C B A), and when the melody comes back down, the bass comes back up. Check each pair of notes: an octave, a third, a fifth, a third, an octave. The two fifths and octaves are never next to each other, so there are no parallel perfect intervals. Always check the vertical sound by playing both lines together.</p>', play: 'C5+C3:1 D5+B2:1 E5+A2:1 D5+B2:1 C5+C3:2' },
      { h: 'Common mistakes', html: '<ul><li>Writing each voice by itself and never checking the sound together.</li><li>Moving every voice at the same time in the same direction.</li><li>Making a line that leaps around without a clear shape.</li></ul>' }
    ]
  });

  NEW.push({
    id: 'polyrhythm', level: 'advanced', group: 'Arranging and writing', order: 115, title: 'Polyrhythm and advanced rhythm',
    intro: 'Polyrhythm plays two different pulses at the same time, such as three notes against two. It is the engine of much Afro-Cuban music, and it gives jazz drummers and soloists a way to loosen the beat.',
    exercises: [
      { q: 'How many equal pulses are in the shortest grid that holds both 3 against 2?', a: ['6', 'six'], why: 'The smallest number that both 3 and 2 divide into is 6. One hand plays every 2nd pulse, the other every 3rd.' },
      { q: 'How many equal pulses are in the shortest grid that holds both 4 against 3?', a: ['12', 'twelve'], why: 'The smallest number that both 4 and 3 divide into is 12.' },
      { q: 'A group of 3 eighth notes repeats in 4/4 (8 eighths per bar). After how many bars does the pattern return to beat 1?', a: ['3', 'three'], why: 'The pattern repeats every 3 eighths and the bar every 8, so they line up again after 24 eighths, which is 3 bars.' }
    ],
    links: { lessons: ['5.5'], drills: ['swing-eighths'] },
    sections: [
      { h: 'Two pulses at once', html: '<p>A <b>polyrhythm</b> plays two different divisions of the same time span together. Three against two (3:2) fits three even notes in the space where two are played. They line up on the first beat and then drift apart until the next cycle, and that tension and release is the character of the sound.</p><p>Do not confuse it with swing, where the eighth notes are shaped, or with syncopation, where accents move off the beat. Polyrhythm is two separate divisions running together.</p>' },
      { h: 'Counting it', html: '<p>Find the smallest number both parts divide into. For 3:2 it is 6. Write six pulses: 1 2 3 4 5 6. (The example plays them merged: left hand C and right hand E together, then the right hand, then the left, then the right.) One part plays pulses 1, 3 and 5 (three notes). The other plays pulses 1 and 4 (two notes). Count the six aloud, tap each hand separately, then put them together slowly. For 4:3 the grid is 12 pulses: one part on 1, 4, 7, 10 and the other on 1, 5, 9.</p>', play: 'C3+E4:0.6667 E4:0.3333 C3:0.3333 E4:0.6667' },
      { h: 'Hemiola', html: '<p>A <b>hemiola</b> is a 3:2 relationship inside a single bar. Two groups of three eighths (6/8) can be felt as three groups of two (3/4). Many Latin and classical rhythms play between these two feels. If you count 1 2 3 4 5 6 and accent 1 and 4, it feels like 6/8. Accent 1, 3 and 5, and it feels like 3/4.</p>' },
      { h: 'Grouping over the bar line', html: '<p>A pattern of three eighth notes repeated in 4/4 goes against the bar. It takes three bars to line up again, because 3 and 8 only meet at 24 eighths. Players use this to make a phrase that floats across the bar lines. When you solo, think of a short cell of three notes, repeat it, and end the phrase on a strong beat so that the listener hears you land.</p>' },
      { h: 'In jazz', html: '<p>Jazz drummers and pianists often feel a 3:2 or 4:3 across the pulse and let it come and go. A soloist might play a group of five notes against the beat, or phrase in 3s over a 4/4 bar. This gives lift and surprise, but only if the underlying pulse stays steady. Players who do it well never lose the pulse. They simply imply a second one on top.</p>' },
      { h: 'Learning it', html: '<p>Practise with a metronome on the slowest pulse. Say the combined pattern aloud, tap the two hands separately on a table, then together. Play one part on a note and the other on a different pitch so that you can hear both. Speed up slowly. When it feels easy, move it to the keyboard or the fretboard, and use it in a simple scale pattern.</p>' },
      { h: 'Common mistakes', html: '<ul><li>Trying to play both parts at once before each one is solid.</li><li>Rushing the hand that has more notes.</li><li>Letting the metronome drop out too early.</li></ul>' }
    ]
  });

  NEW.push({
    id: 'song-form', level: 'advanced', group: 'Arranging and writing', order: 105, title: 'Song form, phrases and arranging',
    intro: 'A tune is built from phrases, and phrases are built into sections. Seeing that structure helps you learn tunes faster, write your own, and arrange a performance with a beginning, a middle and an end.',
    exercises: [
      { q: 'A 32-bar AABA tune has 8-bar sections. In which bar does the bridge start?', a: ['17', 'bar 17'], why: 'Two 8-bar A sections take bars 1 to 16, so the bridge starts at bar 17.' },
      { q: 'How many bars are in a 4-bar phrase pair (an antecedent and its consequent)?', a: ['8', 'eight'], why: 'A question phrase and an answer phrase of 4 bars each make 8 bars, which is the same length as an A section.' },
      { q: 'A question phrase usually ends on which cadence: half or authentic?', a: ['half', 'half cadence'], why: 'A half cadence ends on V, which leaves the music open like a question. The answer phrase ends on an authentic cadence (V to I), which closes it.' }
    ],
    links: { lessons: ['8.4'], drills: ['hear-the-form', 'motif-development'] },
    sections: [
      { h: 'Phrases and periods', html: '<p>Most tunes divide into <b>phrases</b> of four bars, and two phrases often pair as a <b>period</b>: a question (the antecedent) and an answer (the consequent). The first ends with a half cadence (on V), so it feels unfinished. The second ends with an authentic cadence (V to I), and it finishes. Eight bars make one period.</p><p>Start by listening for these four-bar and eight-bar chunks in any tune you know. You will find that the form is more regular than it first sounds.</p>' },
      { h: 'Common song forms', html: '<p><b>AABA</b> (32 bars): two matching A sections, a contrasting bridge, and a last A. <b>ABAC</b> (32 bars): the A returns but ends differently the second time. <b>AAB or blues</b> (12 bars): three four-bar phrases. <b>Verse and chorus</b>: contrasting sections that alternate. Many jazz standards come from the first two forms. Knowing the form tells you where you are, where the bridge is coming, and what to save for the end.</p>' },
      { h: 'Making contrast', html: '<p>Sections need to differ so that the form can be heard. The bridge in AABA often moves to a new key area, changes the rhythm, or moves to a different register. The final A then feels like a return. When you write or arrange, change one or two things at a time: harmony first, then rhythm, then register or texture.</p>' },
      { h: 'Arranging a performance', html: '<p>A jazz performance usually follows a plan: an <b>intro</b> (often the last four bars or a vamp), the <b>head</b> (the melody), a number of <b>solo choruses</b>, a <b>head out</b> (the melody again) and an <b>ending</b>. Endings include a tag (repeat the last two to four bars three times) or a turnaround. Agree on the plan before you play, so that the whole group knows who solos and where the ending is.</p>' },
      { h: 'Arranging for yourself', html: '<p>On solo piano or guitar, do the work of the band: play the bass notes, the chords and the melody together, or alternate between them. Decide on a texture for each section: melody with chords on the first A, a walking bass on the second, a freer bridge, and a full return on the last A. The form tells you how to spread your ideas across the whole tune.</p>' },
      { h: 'A short planning sheet', html: '<ul><li>Key, tempo and feel.</li><li>The form and number of bars in each section.</li><li>Intro and ending plan.</li><li>How many choruses each person solos.</li><li>One change for each section so that the form is audible.</li></ul>' },
      { h: 'Common mistakes', html: '<ul><li>Playing every chorus at the same volume and density, so nothing builds.</li><li>Losing the bars in the bridge because it feels unfamiliar. Count them.</li><li>Ending without a plan: decide the final chord and who plays it.</li></ul>' }
    ]
  });

  NEW.push({
    id: 'reharmonize-melody', level: 'advanced', group: 'Arranging and writing', order: 120, title: 'Reharmonizing a melody step by step',
    intro: 'Reharmonizing means keeping the melody and changing the chords under it. Done step by step, it is a repeatable method rather than a trick: check the melody first, then change one chord at a time.',
    exercises: [
      { q: 'How many diatonic 7th chords in C major contain the melody note D?', a: ['4', 'four'], why: 'D is in Dm7 (root), Em7 (7th), G7 (5th) and Bm7♭5 (3rd). The other three diatonic sevenths do not contain D.' },
      { q: 'The melody note is F over G7. Does the tritone substitute D♭7 still contain F? Answer yes or no.', a: ['yes'], why: 'D♭7 is D♭ F A♭ C♭. F is its 3rd, so the melody note stays inside the new chord.' },
      { q: 'Name the secondary dominant that leads to Am7.', a: ['E7'], why: 'The V7 of A is E7. It leads strongly into Am7, and a ii–V can lead in too (Bm7♭5 to E7).' }
    ],
    links: { lessons: ['8.3'], drills: ['harmonize-a-melody', 'reharm-one-note', 'tritone-sub-line'] },
    sections: [
      { h: 'Start with the melody', html: '<p>Write the original changes and the melody notes together. For every chord, label the melody notes on the strong beats as a chord tone, an extension or a tension. These are the notes you must keep covered. A new chord has to contain the melody note on a strong beat, or treat it as a pleasant extension (a 9th or 13th). Notes that clash by a half step with a chord tone, such as the 11th on a major chord, usually do not work.</p>' },
      { h: 'Step 1: list the candidates', html: '<p>For each melody note, list the chords that contain it. In C major, the melody note E fits in Cmaj7 (3rd), Em7 (root), Am7 (5th) and Fmaj7 (7th). That is four chords to choose from for the same note. You can check this against the chords of the key with the diatonic chords widget.</p>', widget: ['diatonic'] },
      { h: 'Step 2: choose tools', html: '<p>Pick from a small set of tools: swap a chord for its relative minor or major (C to Am), add a ii before a V, insert a secondary dominant before any chord, replace a dominant with its tritone substitute, or borrow a chord from the parallel minor (a ♭VII or iv). One tool at a time keeps you in control.</p>' },
      { h: 'Step 3: change one chord at a time', html: '<p>Replace a single chord, then play the whole phrase. Listen to the melody note against the new chord. If it sounds right, keep it and move to the next. If it is harsh, change the chord or choose a different tool. A common pattern is to substitute one chord per two bars, so that the original harmony is still audible.</p>' },
      { h: 'Step 4: check the bass', html: '<p>Play the new roots alone. A good reharmonization usually has a bass line that moves by step or by fifth. The tritone substitute is a good example: D to D♭ to C walks down by half steps. If the new bass line jumps without a reason, consider an inversion (a slash chord) to smooth it.</p>', play: 'D3+F3+A3+C4:3 Db3+F3+Ab3+B3:3 C3+E3+G3+B3:4' },
      { h: 'A worked example', html: '<p>Take a bar of Cmaj7 with the melody note E, then a bar of Dm7 and G7 with the melody note F held across both, then Cmaj7 again. Replace the first Cmaj7 with Em7 (E is its root). Replace G7 with D♭7: the F is the 3rd of D♭7 (it was the 7th of G7), so the melody still sits inside the chord. The bass now walks E, D, D♭, C, and the melody has not changed at all.</p>' },
      { h: 'Common mistakes', html: '<ul><li>Choosing chords without checking the melody note.</li><li>Changing every chord at once so that the tune is unrecognisable.</li><li>Forgetting that the bass line is part of the sound.</li><li>Using a substitute that does not resolve where the melody expects.</li></ul>' }
    ]
  });

  NEW.push({
    id: 'write-tune', level: 'advanced', group: 'Arranging and writing', order: 125, title: 'Writing your own tune',
    intro: 'A tune starts with a small idea. Develop it, shape it into phrases, fit it to chords you choose, and then test it by playing and singing it.',
    exercises: [
      { q: 'A motif E G A is repeated a step higher in C major. Which note does the copy start on?', a: ['F'], why: 'Repeating a motif at a different pitch is a sequence. A step above E in C major is F.' },
      { q: 'What is it called when you flip a motif upside down, so that rises become falls?', a: ['inversion', 'melodic inversion'], why: 'Melodic inversion mirrors each interval: a step up becomes a step down.' },
      { q: 'Over Dm7, name the 3rd of the chord as a strong target note.', a: ['F'], why: 'Dm7 is D F A C. The 3rd is F, and it is the note that most clearly says "minor" on a strong beat.' }
    ],
    links: { lessons: ['8.1', '8.4'], drills: ['motif-development', 'write-melody-over-changes'] },
    sections: [
      { h: 'Start with a motif', html: '<p>A <b>motif</b> is a short idea of two to five notes with a clear rhythm. It might be a rise of a third, a repeated note then a leap, or a rhythm that you like. Do not aim for a whole tune at first. Play with the idea and see what it wants to do next.</p>', play: 'E4 G4 A4:2 _:1' },
      { h: 'Develop it', html: '<p>Write the next phrase from the first. You can repeat it, move it up or down by step (a <b>sequence</b>), flip it upside down (<b>inversion</b>), stretch the rhythm (<b>augmentation</b>), or use only the first part (<b>fragmentation</b>). Each tool keeps the idea recognisable but fresh. A tune that uses one motif in different ways feels unified.</p>', play: 'E4 G4 A4:2 F4 A4 B4:2 D5 B4 G4:2 C5:4' },
      { h: 'Shape each phrase', html: '<p>Give a four-bar phrase a direction: usually a rise toward a high point and a fall to a resting note. Leave some rests so that the listener can breathe. Vary the lengths of the phrases so that the tune does not feel like a list. End the final phrase on a note that fits the last chord (the root or the 3rd), and the whole thing will feel finished.</p>' },
      { h: 'Melody over changes', html: '<p>Choose a chord progression first, or write the melody first and find chords for it. Either way, the strong beats should usually be chord tones, especially the 3rd and the 7th, and the weak beats can be passing or neighbour notes. Check each bar by playing the melody over the chord. A melody on a chord tone sounds stable, and on a tension (such as a 9th) it sounds coloured but not wrong.</p>' },
      { h: 'Choose a form', html: '<p>A twelve-bar blues, an eight-bar period or a 32-bar AABA are good starting points. A fixed form gives you a frame: you only need to decide what happens in each part. Start small: an eight-bar tune is a finished piece.</p>' },
      { h: 'Test and edit', html: '<p>Play your tune, sing it, and record it with the Recorder. Listen away from the keyboard. Mark any bar you do not like and ask why: is the rhythm too busy, is the melody note a clash, does the phrase never resolve? Change one thing and try again. Most good tunes are edited many times.</p>' },
      { h: 'Common mistakes', html: '<ul><li>Too many ideas: three motifs and none developed.</li><li>Every phrase the same length and shape.</li><li>No rests, so that the tune has nowhere to breathe.</li><li>No high point, so the melody wanders.</li></ul>' }
    ]
  });

  // NEW-BATCH-END

  NEW.forEach(function (t) { PP.THEORY.push(t); });
  PP.THEORY_NEW = NEW;
})(window.PP);
