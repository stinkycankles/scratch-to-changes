/* data-standards-gtr.js: guitar versions of each standard's improvisation and voicing exercise.
   Patches PP.STANDARDS by id (improvGtr, voicingGtr). Standard tuning. Chords only, no melodies. */
(function (PP) {
  'use strict';
  const G = {
    'f-blues': ['Play one chorus in one position: the F blues scale around frets 1 to 4 (F A♭ B♭ B C E♭). Then change position with each chord and land on its 3rd on beat 1: A over F7, D over B♭7, E over C7. Slide into the 3rd from a fret below.',
      'Shell voicings on strings 6, 5 and 4 (root, 3rd, 7th). F7 is 1-0-1 (6th string fret 1, 5th string open, 4th string fret 1). B♭7 is 6-5-6. Move to the next chord by the shortest slide and check the 3rd and 7th change by a half step.'],
    'c-minor-blues': ['Use C Dorian over Cm7 and F Dorian over Fm7, all in the 8th position (frets 8 to 11). Then play the C minor pentatonic over the whole chorus and aim for the A♭ (the 3rd of Fm7) in bars 5 and 6.',
      'Play m7 shells on strings 5, 4 and 3 or 6, 5 and 4. Cm7: root, ♭3, ♭7 (C E♭ B♭). Fm7 is the same shape moved up a fourth. For the A♭maj7 to G7 move, keep the top note still and move the other two by a step.'],
    'summertime': ['Stay in A minor pentatonic around the 5th fret for the first pass, bending the 4th (D) up towards the 5th. On the second pass add the F♯ (A Dorian) over Am7 and mark the colour.',
      'Use drop-2 shapes on strings 4, 3, 2 and 1 for each chord; keep the bass in the left-hand thumb or on string 5 only when it is the root. Notice how few notes change between chords.'],
    'autumn-leaves': ['Play it in G minor (relative to B♭): over each ii–V use the arpeggio of the ii chord, then the dominant scale with the 3rd on beat 1. Practise the arpeggios in one position first (3rd to 6th fret on the low strings), then change position with the key.',
      'Voice the ii–V–I with the guide tones moving by step: the 7th of the ii falls to the 3rd of the V, which falls to the 3rd of the I. Use shell voicings on strings 6, 5 and 4 first, then add the 5th or 9th on string 3.'],
    'blue-bossa': ['Over the Cm7 section use C Dorian or C minor pentatonic; over the ii–V in D♭ (E♭m7 A♭7) switch to the notes of D♭ major, and over the Dm7♭5 G7 use C harmonic minor. Mark the key change in the line.',
      'Use m7 and maj7 drop-2 shapes on the top four strings. For the Dm7♭5 G7 Cm7 ending, move one voice at a time and name each voice (7th falls to 3rd).'],
    'all-of-me': ['Play only chord tones (root, 3rd, 5th, 7th) for a full chorus, in one position around the 5th to 9th fret. Then add one scale note between them, and land the bar-1 chord tone on beat 1.',
      'Voice every chord as a drop-2 on strings 4 to 1. Because the tune moves through secondary dominants (E7, A7, D7), aim to move by half steps in the inner voices.'],
    'a-train': ['Over the D7♯11 (bar 3) use the A melodic minor scale (the Lydian dominant). Elsewhere use C major scale shapes in two positions, around the 2nd to 5th fret and the 7th to 10th fret, and move between them with a slide.',
      'Shell voicings with a 9th on top: Cmaj7, D7♯11, Dm7 G7. Hold the 3rd and 7th on strings 5 and 4 and change only the top note.'],
    'fly-me': ['Outline the circle of fifths path with arpeggios: one chord tone per chord, held as you change position. The 3rd of each chord should resolve to the 7th of the next.',
      'Voice the chain of fourths with guide tones: each chord is a drop-2 and the 7th of one becomes the 3rd of the next. Practise the first eight bars slowly on strings 4 to 1.'],
    'satin-doll': ['Write a one-bar motif for the opening ii–V pair and move it by step through the next one, keeping the shape the same. Do not play the original melody; invent your own.',
      'The opening is two ii–Vs a step apart (Dm7 G7, then Em7 A7), then Am7 D7 and a tritone-sub pair (Abm7 Db7) down to C. Voice each with drop-2 shapes on strings 4 to 1, keeping the guide tones close, and add the 13th on the dominants.'],
    'tune-up': ['The first twelve bars are three ii–V–Is a whole step apart (D, C, B♭). Play a three-note cell (3-5-7) over each ii, then 7-9-3 over each V. Move the whole cell down a whole step as the key moves.',
      'Voice each ii–V–I with the 3rd and 7th on strings 4 and 3 and one colour note above. Notice the 3rd of the I chord is a half step from the 7th of the V.'],
    'another-you': ['Bars 3 and 4 are Dm7♭5 G7 to Cm7, and bars 9 and 10 are Abmaj7 and its tritone sub D♭7 back to E♭. Over each, use the 3rd of the dominant as your target on beat 1 of the next bar. Do one chorus using only 3rds and 7ths as the strong notes, then add passing notes.',
      'Use drop-2 shapes on strings 4 to 1 and then on strings 5 to 2. Compare how the same chord sounds in the two positions.'],
    'solar': ['Play C Dorian (or C minor pentatonic) over the CmMaj7 bars, then F major over Gm7 C7 Fmaj7, E♭ major over Fm7 B♭7 Ebmaj7, D♭ major over Ebm7 Ab7 Dbmaj7, and C harmonic minor over Dm7♭5 G7. The centres step down by a tone each time, so keep one shape you can shift.',
      'Move one voicing shape through the keys. Each section is a ii–V into a new key, so voice them as shells (3rd and 7th) and add the 9th on top.'],
    'rhythm-changes': ['Play the B♭ major scale in two positions through the A sections, then use the dominant (mixolydian) scale in each bridge chord: D7 (G), G7 (C), C7 (F), F7 (B♭). Keep the bridge to one-bar ideas that follow the circle of fifths.',
      'Play the A sections with 6th and 7th shells on strings 5 to 2. For the bridge, shift one voicing down a fourth each time, keeping the 3rd and 7th as the top two voices.'],
    'stella': ['Em7♭5 A7 points at D minor, so try D harmonic minor over it; Cm7 F7 points at B♭. On every chord find the 3rd and link it to the next. This tune rewards slow, planned lines.',
      'Voice the tune with drop-2 shapes on strings 4 to 1 and then 5 to 2. For the m7♭5 chords use the shape that holds the ♭5 on the 2nd string; check it is the correct note by spelling the chord.'],
    'body-and-soul': ['The key shifts: D♭ to D major and back. Play chord-tone arpeggios over each bar, keep them slow, and use the half-step link between the old and new key.',
      'Use drop-3 voicings on strings 6, 4, 3 and 2 for the sustained chords. The bridge in D major is a good place to practise moving the whole shape up a half step.'],
    'all-the-things': ['The key centres move through A♭, C, E♭, G, E. Play one arpeggio per bar and name the key centre at each change. Hold your fingers on the neck rather than lifting.',
      'Voice each ii–V–I chain with drop-2 shapes on strings 4 to 1, then try the same chain on strings 5 to 2. Keep the 3rd and 7th as the inside voices.'],
    'cherokee': ['The bridge has ii–V–Is in B, A and G, then Gm7 C7 Cm7 F7 leads back to B♭. Play one cell of three or four notes over each and move it down a step; that is the whole line. Play the A sections at a slow tempo first.',
      'Voice the ii–V–I chain on strings 4 to 1 with the 3rd and 7th as the inner voices. Keep the shape and move it two frets down at each key.'],
    'giant-steps': ['The key centres are B, G and E♭, a major third apart. Play a four-note pattern (1-2-3-5) over each major chord, then use the same pattern over the V that precedes it. Practise at 60 bpm and move only the pattern, not the idea.',
      'Voice each chord as a shell on strings 5, 4 and 3 and keep the top voice moving by the smallest step. The shapes repeat in a pattern of major thirds, so learn one cycle and slide it.']
  };
  PP.STANDARDS.forEach(function (s) {
    const g = G[s.id];
    if (g) { s.improvGtr = g[0]; s.voicingGtr = g[1]; }
  });
  PP.STANDARDS_GTR_IDS = Object.keys(G);
}(window.PP));
