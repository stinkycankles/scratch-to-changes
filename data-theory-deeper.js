/* data-theory-deeper.js: deepens the existing topics in data-theory.js (Phase 5). Loaded straight after it.
   Per topic: top (sections shown open), play [[sectionIndex, seq, bpm]], add (sections placed before the last
   "Practise" section), ex (extra exercises, checked by the music engine in tests/theory-deeper.test.mjs),
   why (feedback for the old exercises, by position), links. */
window.PP = window.PP || {};
(function (PP) {
  const PATCH = {};
  PP.THEORY_PATCH = PATCH;

  PATCH.notes = {
    play: [[2, 'E4 F4 F#4 G4 G#4 A4']],
    why: ['E and F are neighbours with no black key between them, so F is the very next key.', 'The black key between C and D is a half step above C and a half step below D, so it is D♭ (or C♯).', 'Twelve half steps take you from any note to the same note one octave higher.'],
    add: [{ h: 'In jazz: name notes by their job', html: '<p>Jazz players rarely say "play a D". They say "the 3rd of B♭7" or "the root of the next chord". That only works if note names are automatic. Pick any key, say its name, then say its enharmonic twin if it has one. Next, pick a chord symbol and say its root, 3rd and 5th aloud before you play them. The faster the names come, the more attention you have left for sound and phrasing.</p><p>A good habit is to spell with the key in mind: in F major the black key above A is <b>B♭</b>, in A major the black key above F is <b>F♯</b>. The keyboard looks the same, but the written name changes with the key.</p>' }],
    ex: [
      { q: 'Which white key is a half step above B?', a: 'C', why: 'There is no black key between B and C, so those two white keys sit a half step apart.' },
      { q: 'Another name for the key F♯ is what?', a: ['G♭', 'Gb'], why: 'One key can have two spellings. Which one you write depends on the key or chord you are in.' }
    ]
  };

  PATCH.reading = {
    play: [[1, 'C4 E4 G4 C5 G4 E4 C4']],
    why: ['The treble clef lines are E, G, B, D, F from the bottom, so the second line is G (the clef curls round it).', 'The bass clef lines are G, B, D, F, A from the bottom, so the fourth line is F.', 'Middle C is one ledger line below the treble staff and one above the bass staff. It is the same key either way.'],
    add: [{ h: 'In jazz: charts are lighter than scores', html: '<p>A jazz lead sheet gives you a melody on one staff and chord symbols above it. You are expected to build the left hand and the harmony yourself. So the reading skill that pays off most is fast, accurate melody reading plus instant recognition of chord symbols, not reading dense two-hand scores.</p><p>Practise reading a one-line melody at a steady tempo while saying the chord symbol aloud as it changes. Keep your eyes ahead of your hands, as always.</p>' }],
    ex: [
      { q: 'Name the note on the bottom line of the treble clef.', a: 'E', why: 'The treble clef lines are E G B D F from the bottom (Every Good Boy Does Fine). The bottom one is E.' },
      { q: 'Name the note in the second space of the treble clef.', a: 'A', why: 'The spaces from the bottom are F A C E. The second space is A.' }
    ]
  };

  PATCH.rhythm = {
    play: [[2, 'C4:1 C4:1 D4:0.5 E4:0.5 F4:1 G4:2 _:2']],
    why: ['A half note lasts two beats and an eighth lasts half a beat, so four eighths fill a half note.', 'A dot adds half the note’s value: a quarter (1 beat) plus half a beat is one and a half beats.', 'The top number of a time signature counts the beats in the bar: 3/4 has three.'],
    add: [{ h: 'In jazz: feel the beat before the notes', html: '<p>Jazz rhythm sits on a steady pulse that you feel in your body, usually with beats 2 and 4 accented. Before you play a tune, tap the pulse with your foot and clap beats 2 and 4 while counting the bar aloud. Then play. If the foot stops when the notes get busy, slow the tempo until it does not.</p><p>Syncopated phrases only sound relaxed when the pulse underneath is rock steady, so keep a click on 2 and 4 for some of your practice.</p>' }],
    ex: [
      { q: 'How many sixteenth notes fill one quarter note?', a: ['4', 'four'], why: 'A sixteenth is a quarter of a quarter note’s length, so four of them fit.' },
      { q: 'In 6/8, how many eighth-note beats are in one bar?', a: ['6', 'six'], why: 'The top number counts the beats and the bottom number says each is an eighth note, so six eighths per bar.' }
    ]
  };

  PATCH.intervals = {
    play: [[1, 'C4 E4 C4 G4 C4 C5']],
    why: ['C up to G is a 5th: counting letters C D E F G gives five. Seven half steps make it perfect.', 'A major 3rd is four half steps (C to E). The minor 3rd is one half step smaller.', 'A minor 3rd above A is C: three half steps, and the letter two above A is C.'],
    add: [{ h: 'In jazz: intervals are the chord’s DNA', html: '<p>Every chord symbol is a stack of intervals above the root: a major or minor 3rd, a perfect or altered 5th, a 7th. When you can name an interval at once, you can spell any chord in any key without memorising it. You also hear lines differently: a solo that leaps up a 4th has a different shape than one that steps.</p><p>Practise by choosing a root, then finding its 3rd, 5th and 7th by interval, and checking the spelling against a chord you know.</p>' }],
    ex: [
      { q: 'Name the note a perfect 5th above D.', a: 'A', why: 'Count five letters from D: D E F G A. Seven half steps up from D lands on A.' },
      { q: 'Name the note a major 3rd above B♭.', a: 'D', why: 'The letter a 3rd above B is D. Four half steps up from B♭ is D, so it is a natural D.' }
    ]
  };

  PATCH['major-scale'] = {
    play: [[0, 'C4 D4 E4 F4 G4 A4 B4 C5 B4 A4 G4 F4 E4 D4 C4']],
    why: ['The pattern from G puts the half step between 7 and 8, so the 7th must be F♯.', 'In F major the half step between steps 3 and 4 needs the 4th note to be B♭ (not A♯).', 'Major scale: whole, whole, half, whole, whole, whole, half.'],
    add: [{ h: 'In jazz: twelve keys, not three', html: '<p>Standards move through many keys, and the flat keys (F, B♭, E♭, A♭) dominate because horn players read in them. Learn every major scale by sound and spelling, not just fingering. A quick test: pick a key, say the seven names aloud, then play them at a steady tempo.</p><p>Key signatures also tell you which notes a tune will probably use. Look at the signature, then at the first and last chord, and you already know most of the harmony.</p>' }],
    ex: [
      { q: 'How many sharps does D major have?', a: ['2', 'two'], why: 'D major is D E F♯ G A B C♯, so it has two sharps: F♯ and C♯.' },
      { q: 'Which major key has three flats?', a: ['E♭', 'Eb', 'E♭ major', 'Eb major'], why: 'E♭ major is E♭ F G A♭ B♭ C D, with three flats: B♭, E♭ and A♭.' },
      { q: 'Spell the A major scale.', a: ['A B C♯ D E F♯ G♯', 'A B C# D E F# G#'], why: 'Apply whole, whole, half, whole, whole, whole, half from A. That gives three sharps: C♯, F♯ and G♯.' }
    ]
  };

  PATCH['minor-scales'] = {
    play: [[1, 'A4 B4 C5 D5 E5 F#5 G#5 A5 G5 F5 E5 D5 C5 B4 A4']],
    why: ['The relative minor starts on the 6th degree of the major scale, so C major gives A minor.', 'Harmonic minor raises only the 7th, so A harmonic minor has G♯ instead of G.', 'A natural minor 3rd sits three half steps above the root: C up to E♭.'],
    add: [{ h: 'Hearing the three forms', html: '<p>Play A natural minor, then A harmonic, then A melodic going up, and listen only to the top of the scale. The natural form ends with a soft whole step into the tonic. The harmonic form has an unusual stretch of three half steps between F and G♯, which is why it sounds exotic. The melodic form smooths that stretch by raising the 6th as well, so it sounds like a major scale with one lowered note.</p><p>In classical practice, melodies use the melodic form going up and the natural form coming down. Jazz players treat the three forms as colours and choose by chord, not by direction.</p>' }],
    ex: [
      { q: 'Spell the A melodic minor scale going up.', a: ['A B C D E F♯ G♯', 'A B C D E F# G#'], why: 'Melodic minor going up is a minor scale with the 6th and 7th raised: F♯ and G♯ in A.' },
      { q: 'Which major key shares all its notes with E natural minor?', a: ['G', 'G major'], why: 'E is the 6th degree of G major, so E natural minor uses the same notes as G major: E F♯ G A B C D.' }
    ]
  };

  PATCH.triads = {
    play: [[1, 'C4+E4+G4:2 C4+Eb4+G4:2 C4+Eb4+Gb4:2 C4+E4+G#4:2']],
    why: ['D major is D F♯ A: a major 3rd (F♯) and a perfect 5th (A) above D.', 'A diminished triad has a minor 3rd and a diminished 5th, which makes two stacked minor 3rds.', 'E minor is E G B: a minor 3rd (G) and a perfect 5th (B).'],
    add: [{ h: 'Triads in jazz', html: '<p>Jazz chords are built from sevenths, but triads still matter. Many lead sheets write plain triads (a "C" or "Fm") and expect you to add a 6th or 7th by ear. Triads are also the raw material of upper structures, where a triad sits on top of a dominant chord to make a rich sound.</p><p>It helps to know all twelve major and minor triads by sound and by spelling, and to see how each one hides inside a seventh chord: Cmaj7 contains C and Em, and Am7 contains Am and C.</p>' }],
    ex: [
      { q: 'Spell an F♯ minor triad.', a: ['F♯ A C♯', 'F# A C#'], why: 'Start with F♯, add the minor 3rd (A) and the perfect 5th (C♯).' },
      { q: 'Which quality is C E G♯: major, minor, diminished or augmented?', a: ['augmented', 'aug'], why: 'A major 3rd plus a raised 5th makes an augmented triad: two stacked major thirds.' }
    ]
  };

  PATCH.diatonic = {
    play: [[1, 'C4+E4+G4:2 D4+F4+A4:2 E4+G4+B4:2 F4+A4+C5:2 G4+B4+D5:2 A4+C5+E5:2 B4+D5+F5:2 C4+E4+G4+C5:4']],
    why: ['The chord on the 5th degree of C major is G, and with a 7th added it is G7, the dominant.', 'Only vii is a diminished triad in a major key. ii and iii are minor.', 'The ii chord is built on the 2nd note of the scale (G in F major), so it is Gm7.'],
    add: [{ h: 'Numerals in practice', html: '<p>Roman numerals let you think about a progression without a key. ii–V–I is the same idea in C, F or E♭. Once the numerals are automatic, you can transpose a tune on the spot, spot patterns that repeat in different keys, and talk about harmony with any musician.</p><p>Capital letters are major chords, lowercase are minor, and a small circle marks diminished: I, ii, iii, IV, V, vi, vii°. In jazz the sevenths are usually added: Imaj7, ii7, iii7, IVmaj7, V7, vi7, viiø7.</p>' }],
    ex: [
      { q: 'Name the vi chord in G major as a 7th chord.', a: ['Em7'], why: 'vi is the 6th degree: E. In a major key the diatonic 7th chord on vi is minor 7, so Em7.' },
      { q: 'Which Roman numeral is Dm7 in the key of C?', a: ['ii', 'ii7'], why: 'D is the 2nd degree of C major and the chord is minor, so lowercase ii (ii7 with the 7th).' }
    ]
  };

  PATCH['seventh-chords'] = {
    play: [[0, 'C4+E4+G4+B4:3 C4+E4+G4+Bb4:3 C4+Eb4+G4+Bb4:3 C4+Eb4+Gb4+Bb4:3']],
    why: ['Cmaj7 is C E G B: a major triad with a major 7th on top.', 'F7 is F A C E♭: a major triad with a minor (flat) 7th, the dominant sound.', 'D F A♭ C is a diminished triad plus a minor 7th: Dm7♭5, also written Dø7.'],
    add: [{ h: 'Why jazz uses sevenths', html: '<p>A seventh chord is the smallest chord that says a lot about direction. The 3rd tells you major or minor, and the 7th tells you whether the chord wants to stay (maj7) or move on (7). Jazz uses seventh chords as its default because they sound finished and also leave room for colour on top.</p><p>Learn the five basic types by sound first (maj7, m7, 7, m7♭5 and dim7), then by spelling. In every key they are used the same way, so what you learn once carries over.</p>' }],
    ex: [
      { q: 'Spell Bm7♭5.', a: ['B D F A'], why: 'Bm7♭5 is B D F A: a diminished triad (B D F) with a minor 7th (A).' },
      { q: 'Spell E♭maj7.', a: ['E♭ G B♭ D', 'Eb G Bb D'], why: 'A major triad (E♭ G B♭) with a major 7th (D). The 7th is a half step below the root.' }
    ]
  };

  PATCH['ii-v-i'] = {
    play: [[0, 'D4+F4+A4+C5:3 G3+B3+D4+F4:3 C4+E4+G4+B4:4']],
    why: ['In F major the ii is Gm7, the V is C7 and the I is Fmaj7.', 'In B♭ major the V7 is built on the 5th degree, F, so it is F7.', 'The 7th of Dm7 is C, and it falls a half step to B, the 3rd of G7.'],
    add: [{ h: 'Why the V pulls to I', html: '<p>The V7 contains a tritone: its 3rd and 7th (B and F in G7) are three whole steps apart, the most unstable interval in the key. Each wants to move by a half step: B up to C, and F down to E. That is the harmonic engine of tonal music, and the ii chord just prepares it by moving the root up a fourth.</p><p>Every time you play a ii–V–I, listen for the two half-step resolutions: the 3rd and 7th of V go to the root and 3rd of the I chord.</p>' }],
    ex: [
      { q: 'Spell the V7 chord in E♭ major.', a: ['B♭7', 'Bb7', 'B♭ D F A♭', 'Bb D F Ab'], why: 'The V is the 5th note of E♭ major: B♭. As a dominant 7th it is B♭ D F A♭.' },
      { q: 'Name the ii V I in G major.', a: ['Am7 D7 Gmaj7', 'Am7 D7 G'], why: 'ii is the 2nd note (A) as minor 7, V is the 5th note (D) as dominant 7, and I is G major 7.' }
    ]
  };

  // PATCH-BATCH-END

  // Apply: run once, after data-theory.js has defined PP.THEORY.
  PP.applyTheoryPatches = function () {
    Object.keys(PATCH).forEach(function (id) {
      const p = PATCH[id], t = PP.THEORY.filter(function (x) { return x.id === id; })[0];
      if (!t || t._patched) return;
      t._patched = true;
      if (p.top != null) t.top = p.top;
      (p.play || []).forEach(function (a) { const s = t.sections[a[0]]; if (s) { s.play = a[1]; if (a[2]) s.bpm = a[2]; } });
      (p.why || []).forEach(function (w, i) { if (t.exercises[i]) t.exercises[i].why = w; });
      if (p.add) {
        const last = t.sections[t.sections.length - 1];
        const tail = /^(Practi[sc]e|Use it)/.test(last.h) ? [t.sections.pop()] : [];
        p.add.forEach(function (s) { t.sections.push(s); });
        tail.forEach(function (s) { t.sections.push(s); });
      }
      (p.ex || []).forEach(function (e) { t.exercises.push(e); });
      if (p.links) {
        t.links = t.links || {};
        Object.keys(p.links).forEach(function (k) {
          const have = t.links[k] = t.links[k] || [];
          p.links[k].forEach(function (x) { if (have.indexOf(x) < 0) have.push(x); });
        });
      }
    });
  };
  PP.applyTheoryPatches();
})(window.PP);
