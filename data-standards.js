/* data-standards.js: jazz standards as chord progressions only (no melodies, no lyrics).
   Ordered easy to hard. chart: bars split by '|', up to two chords per bar split by a space.
   sections: [label, bars] in order, summing to the bar count. Charts vary from book to book;
   each one here is a common version. */
window.PP = window.PP || {};
(function (PP) {
  function rep(s, n) { const out = []; for (let i = 0; i < n; i++) out.push(s); return out.join(' | '); }

  PP.STANDARDS = [
    // ---------- batch 1: easy ----------
    {
      id: 'f-blues', title: 'Jazz blues in F', by: 'Traditional form', level: 'Easy', key: 'F', minor: false,
      form: '12-bar blues', bpm: 120,
      sections: [['Blues', 12]],
      chart: 'F7 | Bb7 | F7 | Cm7 F7 | Bb7 | Bdim7 | F7 | Am7b5 D7 | Gm7 | C7 | F7 D7 | Gm7 C7',
      analysis: [
        { bars: '1-4', text: 'F7 is the home chord, but it is a dominant seventh, not a major seventh. That flat 7th is the blues sound. Bar 2 jumps to the IV chord (Bb7) for one bar, the "quick four", then comes back. Bar 4 turns F7 into a ii–V (Cm7 F7) that points at Bb: the F7 is now acting as V of IV.' },
        { bars: '5-6', text: 'Bb7 arrives as the IV chord. Bdim7 in bar 6 is a passing chord: its bass rises a half step from Bb towards C, the 5th of F, and it shares three notes with F7 in second inversion. It adds tension that pushes back home.' },
        { bars: '7-8', text: 'Back on F7, then Am7♭5 D7 is a minor ii–V aimed at Gm7. D7 is V of ii (a secondary dominant). In older blues bar 8 just stays on F7; this is the bebop version.' },
        { bars: '9-10', text: 'Gm7 C7 is the plain ii–V in F. In a basic blues these bars are C7 and Bb7; the jazz version swaps them for a ii–V so the line leads home more strongly.' },
        { bars: '11-12', text: 'The turnaround: F7 D7 | Gm7 C7 is I–VI–ii–V. It exists only to send you back to bar 1. Every chord is a dominant or a ii, so there is plenty of room for altered notes here.' }
      ],
      improv: 'Play one chorus using only the F blues scale (F A♭ B♭ B C E♭). Then play a chorus where you land on the 3rd of each chord on beat 1: A over F7, D over B♭7, E over C7. Alternate the two choruses.',
      voicing: 'Left hand only, play 3rd and 7th shells: F7 = A E♭, B♭7 = A♭ D (the same two keys a half step apart, that is the guide-tone link). Keep the shells in the octave below middle C and move each voice by the smallest step.',
      theory: ['jazz-blues', 'secondary', 'guide-tones', 'pentatonic-blues', 'forms', 'seventh-chords', 'dim-chords', 'swing'],
      tip: 'Count the 12 bars out loud the first few times. Losing the form is the most common blues mistake.'
    },
    {
      id: 'c-minor-blues', title: 'Minor blues in C', by: 'Traditional form', level: 'Easy', key: 'C', minor: true,
      form: '12-bar minor blues', bpm: 120,
      sections: [['Blues', 12]],
      chart: 'Cm7 | Cm7 | Cm7 | Cm7 | Fm7 | Fm7 | Cm7 | Cm7 | Abmaj7 | G7 | Cm7 | Dm7b5 G7',
      analysis: [
        { bars: '1-4', text: 'Four bars of Cm7 (i). With so little harmonic motion, the colour comes from you: C Dorian (with A natural) sounds modern, C natural minor (with A♭) sounds darker.' },
        { bars: '5-8', text: 'Fm7 is iv, the minor version of the blues IV chord. Over Fm7 the note A♭ is the 3rd; make it sing to show the move. Bars 7 and 8 return to Cm7.' },
        { bars: '9-10', text: 'A♭maj7 is ♭VI. Its root falls a half step to G, the root of G7, the dominant. This ♭VI–V move is the darkest sound in minor and replaces the ii–V of a major blues. In some versions bar 9 is A♭7 instead, a tritone substitute for D7.' },
        { bars: '11-12', text: 'Back on Cm7, then a minor ii–V turnaround: Dm7♭5 G7. Over G7 use notes from C harmonic minor (B natural, A♭) so the dominant clearly points home.' }
      ],
      improv: 'Play the C minor pentatonic (C E♭ F G B♭) for a chorus. Then add one note: A natural on Cm7 bars (Dorian), A♭ over A♭maj7 and B natural over G7. Hear how one note at a time changes the colour.',
      voicing: 'Use So What voicings in the left and right hand: for Cm7 stack fourths from D (D G C F) with A on top, or play the shape E♭ A♭ D G for a darker sound. Move the same shape to F for Fm7.',
      theory: ['jazz-blues', 'minor-scales', 'modes', 'voicings'],
      tip: 'Minor blues is usually played a little slower and heavier than the major one. Let the low notes ring.'
    },
    {
      id: 'summertime', title: 'Summertime', by: 'George Gershwin, 1935', level: 'Easy', key: 'A', minor: true,
      form: '16 bars (AB)', bpm: 90,
      sections: [['A', 8], ['B', 8]],
      chart: 'Am6 | E7 | Am6 | Am6 | Dm7 | Dm7 | Bm7b5 | E7 | Am6 | E7 | Am6 | A7 | Dm7 G7 | Cmaj7 F7 | Bm7b5 E7 | Am6',
      analysis: [
        { bars: '1-4', text: 'Am6 is i with a major 6th (F♯). That F♯ comes from A melodic minor and makes the tonic sound bittersweet rather than sad. E7 is V; its 3rd, G♯, is the leading tone that pulls back to A.' },
        { bars: '5-8', text: 'Dm7 is iv. Then Bm7♭5 E7 is a minor ii–V in A minor, preparing the return to Am6. The ♭5 of Bm7♭5 (F natural) is the minor key\'s ♭6; it tells you that the ii–V is minor, not major.' },
        { bars: '9-12', text: 'The first four bars return, but bar 12 turns Am into A7. That makes the tonic into a secondary dominant (V of iv) that pushes towards Dm7.' },
        { bars: '13-16', text: 'Dm7 G7 | Cmaj7 is a ii–V–I in C major, the relative major. F7 then slides by a half step to E7 (F7 is the tritone substitute for B7, V of V). Bm7♭5 E7 | Am6 closes the tune with the minor ii–V–i.' }
      ],
      improv: 'Use A minor pentatonic for the A minor bars and add G♯ every time E7 appears. On the second chorus, target F♯ on every Am6 bar: it is the colour note of the tune.',
      voicing: 'Two-hand voicing: left hand A–E (root and 5th), right hand C–F♯–A for Am6. For E7, keep the left hand on E and play D–G♯–B in the right. The right-hand top note moves A→B by a step.',
      theory: ['minor-scales', 'ii-v-i', 'secondary', 'substitution', 'cadences'],
      tip: 'A slow, lazy feel. Play fewer notes than you think and let each phrase end with space.'
    },
    {
      id: 'autumn-leaves', title: 'Autumn Leaves', by: 'Joseph Kosma, 1945', level: 'Easy', key: 'G', minor: true,
      form: '32 bars (AABC)', bpm: 120,
      sections: [['A', 8], ['A', 8], ['B', 8], ['C', 8]],
      chart: [
        'Cm7 | F7 | Bbmaj7 | Ebmaj7 | Am7b5 | D7 | Gm7 | Gm7',
        'Cm7 | F7 | Bbmaj7 | Ebmaj7 | Am7b5 | D7 | Gm7 | Gm7',
        'Am7b5 | D7 | Gm7 | Gm7 | Cm7 | F7 | Bbmaj7 | Ebmaj7',
        'Am7b5 | D7 | Gm7 Gb7 | Fm7 E7 | Ebmaj7 | Am7b5 D7 | Gm7 | Gm7'
      ].join(' | '),
      analysis: [
        { bars: '1-4', text: 'Cm7 F7 | B♭maj7 is a ii–V–I in B♭ major, the relative major of G minor. E♭maj7 follows a fourth higher; it is IV in B♭ and ♭VI in G minor, and it bridges the two keys.' },
        { bars: '5-8', text: 'Am7♭5 D7 | Gm7 is the minor ii–V–i. So each A section is a major ii–V–I followed by a minor one, built on the same seven notes (G natural minor). That is why the tune is the classic first standard.' },
        { bars: '17-24', text: 'The B section swaps the order: minor ii–V–i first, then major ii–V–I. Same chords, new order.' },
        { bars: '25-28', text: 'The C section starts with the minor ii–V–i, then descends chromatically: Gm7 G♭7 | Fm7 E7 | E♭maj7. G♭7 is the tritone sub for C7, and Fm7 E7 is a ii–V where E7 replaces B♭7, the dominant of E♭. The bass falls by half steps: G G♭ F E E♭.' },
        { bars: '29-32', text: 'A final minor ii–V–i in two bars brings the tune home and ends on Gm7.' }
      ],
      improv: 'Play the whole tune with G natural minor only (the notes of B♭ major). Then play it again adding F♯ over every D7. That one note is the difference between the two ii–V–Is.',
      voicing: 'Rootless A and B voicings for the A section: Cm7 = E♭ G B♭ D, F7 = E♭ G A D, B♭maj7 = D F A C. Each chord moves only one or two notes. Play them in the left hand while the right hand plays root notes, then swap.',
      theory: ['ii-v-i', 'minor-scales', 'voicings', 'guide-tones', 'substitution', 'minor-ii-v-i', 'song-form', 'lead-sheets'],
      tip: 'Hear each 8-bar phrase as "major ii–V–I, then minor ii–V–i". Once you can feel that, the tune plays itself.'
    },
    {
      id: 'blue-bossa', title: 'Blue Bossa', by: 'Kenny Dorham, 1963', level: 'Easy', key: 'C', minor: true,
      form: '16 bars', bpm: 140,
      sections: [['A', 8], ['B', 8]],
      chart: 'Cm7 | Cm7 | Fm7 | Fm7 | Dm7b5 | G7 | Cm7 | Cm7 | Ebm7 | Ab7 | Dbmaj7 | Dbmaj7 | Dm7b5 | G7 | Cm7 | Dm7b5 G7',
      analysis: [
        { bars: '1-4', text: 'Cm7 (i) to Fm7 (iv): the same minor-key frame as the minor blues. Two bars each, so plenty of time to settle on each sound.' },
        { bars: '5-8', text: 'Dm7♭5 G7 | Cm7 is the minor ii–V–i that closes every phrase in this tune.' },
        { bars: '9-12', text: 'The surprise: E♭m7 A♭7 | D♭maj7 is a major ii–V–I in D♭, a half step above C. It is a short trip to a distant key (a modulation), and it sounds bright because it is major. Over these three bars, play the D♭ major scale.' },
        { bars: '13-16', text: 'Dm7♭5 G7 | Cm7 returns to C minor. D♭ and D are a half step apart, so the bass slides from D♭ to D smoothly. The last bar is a turnaround back to the top.' }
      ],
      improv: 'Play C Dorian for bars 1-8 and 13-16, and D♭ major for bars 9-12. Make the switch audible: play the note F at the end of bar 8 and F again (now the 3rd of D♭) in bar 11, so the same note gets a new meaning.',
      voicing: 'Practise the key change with rootless voicings: Cm7 = E♭ G B♭ D, then E♭m7 = G♭ B♭ D♭ F, A♭7 = G♭ B♭ C F, D♭maj7 = F A♭ C E♭. Keep the left hand between C3 and C4.',
      theory: ['modulation', 'ii-v-i', 'minor-scales', 'modes', 'minor-ii-v-i'],
      tip: 'Latin feel: straight eighths, not swing. Set the band to "straight" if it swings.'
    },
    {
      id: 'all-of-me', title: 'All of Me', by: 'Gerald Marks and Seymour Simons, 1931', level: 'Easy', key: 'C', minor: false,
      form: '32 bars (ABAC)', bpm: 130,
      sections: [['A', 8], ['B', 8], ['A', 8], ['C', 8]],
      chart: [
        'C6 | C6 | E7 | E7 | A7 | A7 | Dm7 | Dm7',
        'E7 | E7 | Am7 | Am7 | D7 | D7 | Dm7 | G7',
        'C6 | C6 | E7 | E7 | A7 | A7 | Dm7 | Dm7',
        'F6 | Fm6 | Em7 | A7 | Dm7 | G7 | C6 | Dm7 G7'
      ].join(' | '),
      analysis: [
        { bars: '1-8', text: 'A chain of secondary dominants: E7 is V of vi (A), A7 is V of ii (D), and each resolves down a fifth until it lands on Dm7. Each dominant is a major chord where the key expects a minor one, which is what makes the tune sound bright and bouncy.' },
        { bars: '9-16', text: 'E7 resolves this time to Am7, as expected. D7 is V of V (G), then Dm7 G7 is a ii–V that brings us back to C.' },
        { bars: '25-28', text: 'F6 to Fm6 is borrowing from C minor: the iv chord (Fm6) adds A♭, a note from the parallel minor. That move from IV to iv is one of the most expressive sounds in standards. Em7 A7 then heads to Dm7.' },
        { bars: '29-32', text: 'Dm7 G7 | C6 is the final ii–V–I, and Dm7 G7 in the last bar is a turnaround to the top.' }
      ],
      improv: 'Play the guide-tone line: the 3rd of each dominant (G♯ over E7, C♯ over A7) resolves down a half step into the next chord. Sing that line, then play it as half notes, then decorate it with one neighbour note.',
      voicing: 'Shell voicings: C6 = E A, E7 = G♯ D, A7 = C♯ G, Dm7 = F C. Each dominant\'s 3rd and 7th are a tritone apart; play the shells and hear how they resolve by step into the next chord.',
      theory: ['secondary', 'borrowed', 'guide-tones', 'function', 'comping', 'lead-sheets'],
      tip: 'A happy, swinging tune. Leave each dominant 2 bars long in your ear: it is a big target to aim at.'
    },

    // ---------- batch 2: medium ----------
    {
      id: 'a-train', title: 'Take the A Train', by: 'Billy Strayhorn, 1939', level: 'Medium', key: 'C', minor: false,
      form: '32 bars (AABA)', bpm: 160,
      sections: [['A', 8], ['A', 8], ['B', 8], ['A', 8]],
      chart: [
        'Cmaj7 | Cmaj7 | D7#11 | D7#11 | Dm7 | G7 | Cmaj7 | Dm7 G7',
        'Cmaj7 | Cmaj7 | D7#11 | D7#11 | Dm7 | G7 | Cmaj7 | Cmaj7',
        'Fmaj7 | Fmaj7 | Fmaj7 | Fmaj7 | D7 | D7 | Dm7 | G7',
        'Cmaj7 | Cmaj7 | D7#11 | D7#11 | Dm7 | G7 | Cmaj7 | Cmaj7'
      ].join(' | '),
      analysis: [
        { bars: '1-4', text: 'Two bars of C, then D7♯11 for two bars. D7 is II7, V of V, but here it does not resolve to G straight away. Its ♯11 (G♯) is the famous sound of the tune: it comes from D Lydian dominant, and it clashes with the G of the C chord before it on purpose.' },
        { bars: '5-8', text: 'Dm7 G7 | Cmaj7 is the ii–V–I. The D7 has become Dm7: same root, but now it is the ii chord of the key rather than a secondary dominant. Bar 8 is a turnaround back to the second A.' },
        { bars: '17-24', text: 'The bridge moves to F (IV) for four bars, a long stretch of calm. D7 then returns as V of V, and Dm7 G7 sets up the last A.' }
      ],
      improv: 'Over D7♯11 play the D whole-tone fragment D E F♯ G♯, then resolve to G over the G7 or to E over Cmaj7. Contrast it with plain C major over the C bars, so the ♯11 jumps out.',
      voicing: 'For D7♯11 try the upper structure: E major triad (E G♯ B) in the right hand over C and F♯ (7th and 3rd of D7) in the left. That gives the 9, ♯11 and 13 on top of the shell.',
      theory: ['secondary', 'upper-structures', 'extensions', 'forms', 'ii-v-i', 'song-form', 'swing'],
      tip: 'Bright tempo. If it is too fast, practise at 110 and keep the swing light.'
    },
    {
      id: 'fly-me', title: 'Fly Me to the Moon', by: 'Bart Howard, 1954', level: 'Medium', key: 'C', minor: false,
      form: '32 bars (AB AB\')', bpm: 130,
      sections: [['A', 8], ['B', 8], ['A', 8], ['B\'', 8]],
      chart: [
        'Am7 | Dm7 | G7 | Cmaj7 | Fmaj7 | Bm7b5 | E7 | Am7 A7',
        'Dm7 | G7 | Cmaj7 | Am7 | Dm7 | G7 | Cmaj7 | Bm7b5 E7',
        'Am7 | Dm7 | G7 | Cmaj7 | Fmaj7 | Bm7b5 | E7 | Am7 A7',
        'Dm7 | G7 | Em7 | A7 | Dm7 | G7 | Cmaj7 | Bm7b5 E7'
      ].join(' | '),
      analysis: [
        { bars: '1-8', text: 'Almost the whole cycle of fifths in the key: Am7 Dm7 G7 Cmaj7 Fmaj7 Bm7♭5 E7 Am7. Each root falls a fifth (or rises a fourth). The first four chords are vi–ii–V–I in C; the last three are a minor ii–V–i in A minor, the relative minor. A7 at the end turns Am into V of Dm.' },
        { bars: '9-16', text: 'ii–V–I in C (Dm7 G7 Cmaj7), then Am7 as a link, then ii–V–I again. Bm7♭5 E7 in bar 16 is a minor ii–V that returns to Am7 at the top.' },
        { bars: '27-28', text: 'The last section replaces Cmaj7 Am7 with Em7 A7. Em7 is iii, which can stand in for I (they share three notes), and A7 is V of ii. This delays the arrival home until bar 31.' }
      ],
      improv: 'Play an arpeggio for each chord (1 3 5 7, one chord per bar) and connect them so each new arpeggio starts on the closest chord tone. Then play the same line but start each bar on the 3rd.',
      voicing: 'Cycle-of-fifths drill: play rootless A and B voicings alternately (A on Am7, B on Dm7, A on G7 ...). The hand barely moves while the roots travel all around the key.',
      theory: ['diatonic', 'ii-v-i', 'voicings', 'function', 'secondary'],
      tip: 'This tune is the cycle of fifths with a melody on top. Learn it in all keys: it is the best way to learn the cycle.'
    },
    {
      id: 'satin-doll', title: 'Satin Doll', by: 'Duke Ellington and Billy Strayhorn, 1953', level: 'Medium', key: 'C', minor: false,
      form: '32 bars (AABA)', bpm: 130,
      sections: [['A', 8], ['A', 8], ['B', 8], ['A', 8]],
      chart: [
        'Dm7 G7 | Dm7 G7 | Em7 A7 | Em7 A7 | Am7 D7 | Abm7 Db7 | Cmaj7 | Cmaj7',
        'Dm7 G7 | Dm7 G7 | Em7 A7 | Em7 A7 | Am7 D7 | Abm7 Db7 | Cmaj7 | Cmaj7',
        'Gm7 C7 | Gm7 C7 | Fmaj7 | Fmaj7 | Am7 D7 | Am7 D7 | Dm7 | G7',
        'Dm7 G7 | Dm7 G7 | Em7 A7 | Em7 A7 | Am7 D7 | Abm7 Db7 | Cmaj7 | Cmaj7'
      ].join(' | '),
      analysis: [
        { bars: '1-4', text: 'ii–V pairs that do not resolve: Dm7 G7 points to C but moves up a whole step to Em7 A7, which points to D. The ii–V is used as a colour on its own, not as a cadence.' },
        { bars: '5-8', text: 'Am7 D7 is a ii–V aiming at G. Instead, it slides down a half step to A♭m7 D♭7. D♭7 is the tritone sub for G7, so this pair is a "substitute ii–V" that resolves down a half step to Cmaj7.' },
        { bars: '17-24', text: 'The bridge: Gm7 C7 | Fmaj7 is a ii–V–I in F (IV of C). Then Am7 D7, a ii–V in G, which turns into Dm7 G7: the ii–V back to C for the last A.' }
      ],
      improv: 'Make one short idea over Dm7 G7 and move it up a whole step for Em7 A7, then to Am7 D7 and down a half step to A♭m7 D♭7. Moving a single motif through the changes is how you hear the sequence.',
      voicing: 'Practise the ii–V pairs with rootless voicings: Dm7 = F A C E, G7 = F A B E. Only one note moves (C→B). Move the pair up a whole step for Em7 A7, then compare A♭m7 D♭7 to Am7 D7.',
      theory: ['ii-v-i', 'substitution', 'voicings', 'tune-analysis', 'comping', 'reharmonize-melody'],
      tip: 'Ellington loved space. A short phrase with a long rest says more in this tune than a busy line.'
    },
    {
      id: 'tune-up', title: 'Tune Up', by: 'Miles Davis, 1953', level: 'Medium', key: 'D', minor: false,
      form: '16 bars', bpm: 170,
      sections: [['A', 12], ['Tag', 4]],
      chart: 'Em7 | A7 | Dmaj7 | Dmaj7 | Dm7 | G7 | Cmaj7 | Cmaj7 | Cm7 | F7 | Bbmaj7 | Em7b5 A7 | Em7 | F7 | Em7 A7 | Dmaj7',
      analysis: [
        { bars: '1-4', text: 'A ii–V–I in D major: Em7 A7 | Dmaj7.' },
        { bars: '5-8', text: 'The same ii–V–I moved down a whole step, to C major. Dm7 has the same root as Dmaj7 before it: changing the quality turns the old tonic into the new ii.' },
        { bars: '9-12', text: 'Down another whole step, to B♭ major. Then Em7♭5 A7, a minor ii–V that jumps back towards D.' },
        { bars: '13-16', text: 'Em7 F7 Em7 A7 is a tag; F7 is a passing chord a half step above Em7 (a chromatic neighbour). Then A7 to Dmaj7 closes the form.' }
      ],
      improv: 'Practise the three keys separately (D, C, B♭ major scales), then play straight through. Change scale on beat 1 of each ii chord, and try to start the new scale a step from the last note of the old one.',
      voicing: 'Play the three ii–V–Is with the same voicing shape, moved down a whole step each time. Then try to keep the hand still and use the A and B forms so the voicings walk down by step instead of jumping.',
      theory: ['ii-v-i', 'modulation', 'voicings', 'transposition'],
      tip: 'A great tune for ii–V–I in moving keys. The descending whole steps are the whole idea.'
    },
    {
      id: 'another-you', title: 'There Will Never Be Another You', by: 'Harry Warren, 1942', level: 'Medium', key: 'Eb', minor: false,
      form: '32 bars (AB AC)', bpm: 150,
      sections: [['A', 8], ['B', 8], ['A', 8], ['C', 8]],
      chart: [
        'Ebmaj7 | Ebmaj7 | Dm7b5 | G7 | Cm7 | Cm7 | Bbm7 | Eb7',
        'Abmaj7 | Db7 | Ebmaj7 | Cm7 | F7 | F7 | Fm7 | Bb7',
        'Ebmaj7 | Ebmaj7 | Dm7b5 | G7 | Cm7 | Cm7 | Bbm7 | Eb7',
        'Abmaj7 | Db7 | Ebmaj7 | Cm7 | Fm7 | Bb7 | Ebmaj7 | Fm7 Bb7'
      ].join(' | '),
      analysis: [
        { bars: '1-6', text: 'E♭maj7 (I), then Dm7♭5 G7 | Cm7, a minor ii–V–i aimed at vi (C minor). So the first move is to the relative minor.' },
        { bars: '7-10', text: 'B♭m7 E♭7 is the ii–V of A♭: the tonic becomes a dominant (V of IV). A♭maj7 is IV. D♭7 is ♭VII7, the "backdoor" dominant: it resolves up a whole step to E♭ instead of down a fifth. It comes from E♭ minor (borrowed).' },
        { bars: '12-16', text: 'Cm7 F7 is V of V moving through ii (F7 is II7), then Fm7 B♭7 is the normal ii–V back to E♭.' },
        { bars: '29-32', text: 'The ending skips the F7 and goes straight Fm7 B♭7 | E♭maj7, the final ii–V–I, with a turnaround.' }
      ],
      improv: 'Target the 3rd of every chord on beat 1 for one chorus. Listen for the half-step moves: A♭ (7th of B♭m7) falls to G (3rd of E♭7), and F (7th of G7) falls to E♭ (3rd of Cm7). Find three more.',
      voicing: 'Backdoor drill: A♭maj7 → D♭7 → E♭maj7 with rootless voicings (G B♭ C E♭ → F A♭ C♭ E♭ → G B♭ D F). Hear how D♭7 slides into E♭ from below.',
      theory: ['borrowed', 'secondary', 'ii-v-i', 'guide-tones', 'cadences'],
      tip: 'Medium-up swing. Learn where each ii–V goes: vi, IV, ii, then I.'
    },
    {
      id: 'solar', title: 'Solar', by: 'Miles Davis, 1954', level: 'Medium', key: 'C', minor: true,
      form: '12 bars', bpm: 150,
      sections: [['A', 12]],
      chart: 'CmMaj7 | CmMaj7 | Gm7 | C7 | Fmaj7 | Fmaj7 | Fm7 | Bb7 | Ebmaj7 | Ebm7 Ab7 | Dbmaj7 | Dm7b5 G7',
      analysis: [
        { bars: '1-2', text: 'Cm(maj7): a minor triad with a major 7th, from C melodic minor. A tense, open tonic.' },
        { bars: '3-6', text: 'Gm7 C7 | Fmaj7: a ii–V–I in F major. The C minor tonic becomes the V7 of F (C7): same root, new quality.' },
        { bars: '7-9', text: 'Fm7 B♭7 | E♭maj7: the ii–V–I moves down a whole step to E♭.' },
        { bars: '10-12', text: 'E♭m7 A♭7 | D♭maj7: down another whole step, now in D♭, with the ii–V squeezed into one bar. Then Dm7♭5 G7, the minor ii–V, brings it home to C minor.' }
      ],
      improv: 'Name the key of each 2-4 bar chunk: C melodic minor, F, E♭, D♭, C minor. Play one chorus using only arpeggios, then one using scales, then mix.',
      voicing: 'Cm(maj7) voicing: left hand E♭ G B D (rootless). Then follow the same descending ii–V–I shape for F, E♭ and D♭, keeping all the voicings within one octave.',
      theory: ['ii-v-i', 'modulation', 'minor-scales', 'tune-analysis', 'minor-ii-v-i'],
      tip: 'Only 12 bars, but the harmony moves every bar or two. Count the form carefully.'
    },

    // ---------- batch 3: hard ----------
    {
      id: 'rhythm-changes', title: 'Rhythm changes', by: 'After George Gershwin, 1930', level: 'Hard', key: 'Bb', minor: false,
      form: '32 bars (AABA)', bpm: 180,
      sections: [['A', 8], ['A', 8], ['B', 8], ['A', 8]],
      chart: [
        'Bbmaj7 G7 | Cm7 F7 | Bbmaj7 G7 | Cm7 F7 | Fm7 Bb7 | Ebmaj7 Edim7 | Bbmaj7 G7 | Cm7 F7',
        'Bbmaj7 G7 | Cm7 F7 | Bbmaj7 G7 | Cm7 F7 | Fm7 Bb7 | Ebmaj7 Edim7 | Bbmaj7 F7 | Bb6',
        rep('D7', 2) + ' | ' + rep('G7', 2) + ' | ' + rep('C7', 2) + ' | ' + rep('F7', 2),
        'Bbmaj7 G7 | Cm7 F7 | Bbmaj7 G7 | Cm7 F7 | Fm7 Bb7 | Ebmaj7 Edim7 | Bbmaj7 F7 | Bb6'
      ].join(' | '),
      analysis: [
        { bars: '1-4', text: 'I–VI–ii–V twice: B♭ G7 | Cm7 F7. G7 is V of ii (a secondary dominant). This turnaround runs by at two chords per bar, so you hear it as one gesture, not four chords.' },
        { bars: '5-6', text: 'Fm7 B♭7 is a ii–V to E♭ (IV). Edim7 is a passing chord: the bass climbs E♭ E F towards the B♭ chord in second inversion. In many versions this bar is E♭7 or E♭m6 instead, borrowed iv.' },
        { bars: '7-8', text: 'Another I–VI–ii–V. At the end of the second A, the turnaround closes on B♭ to end the section.' },
        { bars: '17-24', text: 'The bridge is a chain of dominants, two bars each: D7 G7 C7 F7. Each is V of the next, walking round the cycle of fifths back to B♭ (D7 is V of V of V of V). Players often put a ii in front of each one: Am7 D7 | Dm7 G7 ...' }
      ],
      improv: 'A sections: play B♭ major pentatonic over everything for one chorus, ignoring the fast changes. Then play the bridge with guide tones only (F♯ C, F B, B♭ E, E♭ A: the 3rd and 7th of each dominant). Put the two together.',
      voicing: 'For the bridge, voice each dominant with a 3rd and 7th shell and move by half step: D7 (F♯ C) → G7 (F B) → C7 (E B♭) → F7 (E♭ A). That half-step chain is the bridge\'s whole sound.',
      theory: ['forms', 'secondary', 'guide-tones', 'bebop', 'ii-v-i', 'song-form', 'write-tune'],
      tip: 'Rhythm changes are the second most common form in jazz after the blues. Hundreds of bebop tunes are built on them.'
    },
    {
      id: 'stella', title: 'Stella by Starlight', by: 'Victor Young, 1944', level: 'Hard', key: 'Bb', minor: false,
      form: '32 bars (ABCD)', bpm: 130,
      sections: [['A', 8], ['B', 8], ['C', 8], ['D', 8]],
      chart: [
        'Em7b5 | A7 | Cm7 | F7 | Fm7 | Bb7 | Ebmaj7 | Ab7',
        'Bbmaj7 | Em7b5 A7 | Dm7 | Bbm7 Eb7 | Fmaj7 | Em7b5 A7 | Am7b5 | D7',
        'G7alt | G7alt | Cm7 | Cm7 | Ab7 | Ab7 | Bbmaj7 | Bbmaj7',
        'Em7b5 | A7 | Dm7b5 | G7 | Cm7b5 | F7 | Bbmaj7 | Bbmaj7'
      ].join(' | '),
      analysis: [
        { bars: '1-2', text: 'The tune starts away from home: Em7♭5 A7 is a minor ii–V aimed at D minor (iii), which never arrives. Em7♭5 is also ♯iv–ø7, a classic way to begin a phrase that lands on I much later.' },
        { bars: '3-8', text: 'A chain of ii–Vs: Cm7 F7 (ii–V of B♭), Fm7 B♭7 (ii–V of E♭), E♭maj7 (IV). A♭7 is ♭VII7, the backdoor dominant, which resolves to B♭maj7 in bar 9.' },
        { bars: '9-16', text: 'B♭ (I) at last. Em7♭5 A7 | Dm7 is a minor ii–V–i to iii. B♭m7 E♭7 is a ii–V in A♭ that slips sideways to Fmaj7 (V as a major chord, briefly a key of its own). Em7♭5 A7 then Am7♭5 D7: two minor ii–Vs aiming at D and at G.' },
        { bars: '17-24', text: 'G7alt for two bars: a big tension point, resolving to Cm7 (ii). A♭7 is again the backdoor dominant to B♭maj7.' },
        { bars: '25-32', text: 'A chain of minor ii–Vs falling by whole steps: Em7♭5 A7, Dm7♭5 G7, Cm7♭5 F7, landing on B♭maj7. Each ii–V is the minor version, so the ending sounds dark until the final major chord.' }
      ],
      improv: 'Make a map: write the key centre of each 2-bar chunk (D minor, B♭, E♭, B♭, D minor, A♭, F, ...). Then improvise using only the 3rd and 7th of each chord as long notes, so you hear the map before you fill it in.',
      voicing: 'Practise the ♭5 sound: Em7♭5 rootless = G B♭ D, then A7♭9 = G B♭ C♯ (only one note moves). Use the same pattern for every minor ii–V in the last 8 bars, moving down a whole step each time.',
      theory: ['ii-v-i', 'borrowed', 'altered', 'tune-analysis', 'modulation'],
      tip: 'Almost no bar is in the home key. Learn it in 2-bar chunks, each one a small ii–V journey.'
    },
    {
      id: 'body-and-soul', title: 'Body and Soul', by: 'Johnny Green, 1930', level: 'Hard', key: 'Db', minor: false,
      form: '32 bars (AABA)', bpm: 70,
      sections: [['A', 8], ['A', 8], ['B', 8], ['A', 8]],
      chart: [
        'Ebm7 Bb7 | Ebm7 Ab7 | Dbmaj7 Gb7 | Fm7 E7 | Ebm7 D7 | Dbmaj7 Gb7 | Fm7 Bb7 | Ebm7 Ab7',
        'Ebm7 Bb7 | Ebm7 Ab7 | Dbmaj7 Gb7 | Fm7 E7 | Ebm7 D7 | Dbmaj7 Gb7 | Ebm7 Ab7 | Dbmaj7',
        'Dmaj7 Em7 | F#m7 Em7 | Dmaj7 G7 | F#m7 B7 | Em7 A7 | Dmaj7 | Dm7 G7 | Cm7 B7',
        'Ebm7 Bb7 | Ebm7 Ab7 | Dbmaj7 Gb7 | Fm7 E7 | Ebm7 D7 | Dbmaj7 Gb7 | Ebm7 Ab7 | Dbmaj7'
      ].join(' | '),
      analysis: [
        { bars: '1-3', text: 'The tune is in D♭ but starts on E♭m7 (ii). B♭7 is V of ii, then E♭m7 A♭7 | D♭maj7 is ii–V–I. G♭7 is IV7, a bluesy colour, but it also works as a tritone sub for C7 heading to Fm7.' },
        { bars: '4-6', text: 'Fm7 E7 | E♭m7 D7 | D♭maj7: the roots fall by half steps. E7 is the tritone sub of B♭7 (V of ii), and D7 is the tritone sub of A♭7 (V of I). It is a ii–V chain with every V replaced by its tritone sub.' },
        { bars: '17-22', text: 'The bridge moves up a half step to D major, a big jump in colour. Dmaj7 Em7 | F♯m7 Em7 walks I ii iii ii in D. G7 is IV7 again, F♯m7 B7 | Em7 A7 | Dmaj7 is iii–VI–ii–V–I.' },
        { bars: '23-24', text: 'The way back: Dm7 G7 is a ii–V that would go to C, but Cm7 B7 slides down by half step instead. B7 is the tritone sub of F7, the V of B♭... and also the sub for the A♭7 that leads to the E♭m7 at the top: from B7 the bass falls a half step to B♭7 territory, then E♭m7 returns.' }
      ],
      improv: 'Ballad: play only the chord tones in half notes for one chorus. On the second, add a chromatic approach note (a half step below) before each chord tone. Use E♭ Dorian for the A sections and D major for the bridge.',
      voicing: 'Half-step chain with tritone subs: Fm7 (A♭ C E♭ G) → E7 (G♯ C♯ D F♯) → E♭m7 (G♭ B♭ D♭ F) → D7 (F♯ B C E). Rootless, in the left hand; the right hand plays the bass notes F E E♭ D an octave down.',
      theory: ['substitution', 'modulation', 'ii-v-i', 'voicings', 'tune-analysis', 'reharmonize-melody'],
      tip: 'A slow ballad. Count it in eighth notes and let the chords breathe.'
    },
    {
      id: 'all-the-things', title: 'All the Things You Are', by: 'Jerome Kern, 1939', level: 'Hard', key: 'Ab', minor: false,
      form: '36 bars (A A\' B A\'\')', bpm: 150,
      sections: [['A', 8], ['A\'', 8], ['B', 8], ['A\'\'', 12]],
      chart: [
        'Fm7 | Bbm7 | Eb7 | Abmaj7 | Dbmaj7 | G7 | Cmaj7 | Cmaj7',
        'Cm7 | Fm7 | Bb7 | Ebmaj7 | Abmaj7 | Am7 D7 | Gmaj7 | Gmaj7',
        'Am7 | D7 | Gmaj7 | Gmaj7 | F#m7b5 | B7 | Emaj7 | C7alt',
        'Fm7 | Bbm7 | Eb7 | Abmaj7 | Dbmaj7 | Dbm7 | Cm7 | Bdim7 | Bbm7 | Eb7 | Abmaj7 | Gm7b5 C7'
      ].join(' | '),
      analysis: [
        { bars: '1-8', text: 'Fm7 (vi) goes round the cycle of fifths: B♭m7 E♭7 A♭maj7 D♭maj7. Then G7 | Cmaj7: D♭ to G is a tritone, and the tune lands in C major, a major 3rd above A♭. The D♭maj7 acts as a pivot.' },
        { bars: '9-16', text: 'The same cycle starting a fifth lower: Cm7 Fm7 B♭7 E♭maj7 A♭maj7, then Am7 D7 | Gmaj7. The A section has moved down a fifth, landing in G.' },
        { bars: '17-24', text: 'Bridge: ii–V–I in G (Am7 D7 Gmaj7), then a ii–V–I a major 3rd higher in E (F♯m7♭5 B7 Emaj7). C7alt turns E (the 3rd of C) into the leading note for the return to Fm7: the E of Emaj7 becomes the E natural in C7, the V of Fm.' },
        { bars: '25-28', text: 'The first four bars come back, back in A♭ major.' },
        { bars: '29-36', text: 'D♭maj7 (IV) turns into D♭m7 (iv, borrowed from minor). Then Cm7 (iii) and Bdim7, a passing chord down to B♭m7. B♭m7 E♭7 | A♭maj7 is the final ii–V–I, and Gm7♭5 C7 turns around to Fm7 at the top. The extra 4 bars make it a 36-bar tune.' }
      ],
      improv: 'Find the five keys: A♭, C, E♭, G, E, then back to A♭. Play each key\'s major scale for its section. Then try playing the same pitch across a key change, such as G sustained from Cmaj7 into Cm7, and hear how its meaning changes.',
      voicing: 'Cycle-of-fifths voicings with the hand nearly still: Fm7 (A♭ C E♭ G) → B♭m7 (A♭ C D♭ F) → E♭7 (G B♭ D♭ F) → A♭maj7 (G B♭ C E♭). Then work out the bridge keys with the same A/B alternation.',
      theory: ['modulation', 'ii-v-i', 'borrowed', 'voicings', 'tune-analysis', 'forms', 'dim-chords', 'transposition'],
      tip: 'A favourite at jam sessions. The key moves by thirds, so practise the five keys before playing the whole tune.'
    },
    {
      id: 'cherokee', title: 'Cherokee', by: 'Ray Noble, 1938', level: 'Hard', key: 'Bb', minor: false,
      form: '64 bars (AABA, 16-bar sections)', bpm: 220,
      sections: [['A', 16], ['A', 16], ['B', 16], ['A', 16]],
      chart: [
        'Bbmaj7 | Bbmaj7 | Fm7 | Bb7 | Ebmaj7 | Ebmaj7 | Ab7 | Ab7 | Bbmaj7 | Bbmaj7 | C7 | C7 | Cm7 | Cm7 | F7 | F7',
        'Bbmaj7 | Bbmaj7 | Fm7 | Bb7 | Ebmaj7 | Ebmaj7 | Ab7 | Ab7 | Bbmaj7 | Bbmaj7 | C7 | C7 | Cm7 | F7 | Bbmaj7 | Bbmaj7',
        'C#m7 | F#7 | Bmaj7 | Bmaj7 | Bm7 | E7 | Amaj7 | Amaj7 | Am7 | D7 | Gmaj7 | Gmaj7 | Gm7 | C7 | Cm7 | F7',
        'Bbmaj7 | Bbmaj7 | Fm7 | Bb7 | Ebmaj7 | Ebmaj7 | Ab7 | Ab7 | Bbmaj7 | Bbmaj7 | C7 | C7 | Cm7 | F7 | Bbmaj7 | Bbmaj7'
      ].join(' | '),
      analysis: [
        { bars: '1-8', text: 'B♭ (I), then Fm7 B♭7, a ii–V to E♭ (IV). A♭7 is ♭VII7, the backdoor dominant borrowed from B♭ minor, leading back to B♭.' },
        { bars: '9-16', text: 'B♭, then C7 (II7, V of V) for two bars, then Cm7 F7, the ii–V home. The A section is simple; the difficulty is tempo.' },
        { bars: '33-48', text: 'The bridge is famous: ii–V–I in B (a half step up from B♭), then ii–V–I in A, then in G, each a whole step lower. C♯m7 F♯7 Bmaj7, Bm7 E7 Amaj7, Am7 D7 Gmaj7. Then Gm7 C7 | Cm7 F7 brings it back to B♭.' },
        { bars: '45-48', text: 'Gm7 C7 is a ii–V to F, the dominant of B♭, and Cm7 F7 is the ii–V home. The bridge ends exactly where the A section can start.' }
      ],
      improv: 'Bridge workout: play the B, A and G major scales, each for four bars, at 120 bpm. Then play only the 3rd of each chord as whole notes (E♯, A♯, D♯, ...). Spell it correctly as you go: F♯7 has A♯, not B♭.',
      voicing: 'Rootless ii–V–Is down a whole step: C♯m7 (E G♯ B D♯) → F♯7 (E G♯ A♯ D♯) → Bmaj7 (D♯ F♯ A♯ C♯), then the same shapes a whole step down for A and G.',
      theory: ['ii-v-i', 'modulation', 'borrowed', 'bebop', 'forms'],
      tip: 'Usually played very fast. Learn it slowly in 2-bar chunks first; tempo comes later.'
    },
    {
      id: 'giant-steps', title: 'Giant Steps', by: 'John Coltrane, 1959', level: 'Hard', key: 'B', minor: false,
      form: '16 bars', bpm: 140,
      sections: [['A', 8], ['B', 8]],
      chart: 'Bmaj7 D7 | Gmaj7 Bb7 | Ebmaj7 | Am7 D7 | Gmaj7 Bb7 | Ebmaj7 F#7 | Bmaj7 | Fm7 Bb7 | Ebmaj7 | Am7 D7 | Gmaj7 | C#m7 F#7 | Bmaj7 | Fm7 Bb7 | Ebmaj7 | C#m7 F#7',
      analysis: [
        { bars: '1-3', text: 'Three tonal centres a major 3rd apart: B, G and E♭. They divide the octave into three equal parts. Each new key is reached by its own V7: D7 to G, B♭7 to E♭.' },
        { bars: '4-7', text: 'Am7 D7 | Gmaj7 is a ii–V–I in G. B♭7 | E♭maj7 is V–I, and F♯7 | Bmaj7 is V–I. Same three keys, in the opposite direction.' },
        { bars: '8-16', text: 'The second half is all ii–V–Is, two bars each: to E♭ (Fm7 B♭7), to G (Am7 D7), to B (C♯m7 F♯7), to E♭ again, and a final C♯m7 F♯7 back to the top. The keys cycle B → E♭ → G → B.' },
        { bars: 'Why', text: 'This is "Coltrane changes": every few beats the key jumps a major 3rd, so the usual scale-per-key approach is too slow. Players think in arpeggios and short patterns like 1-2-3-5 on each chord.' }
      ],
      improv: 'Play 1-2-3-5 on every chord (B C♯ D♯ F♯ on Bmaj7, D E F♯ A on D7, ...), one pattern per chord. Start at 80 bpm. When that is smooth, try going down (5-3-2-1) on every second chord.',
      voicing: 'Two-note shells keep you in place: Bmaj7 (D♯ A♯), D7 (F♯ C), Gmaj7 (B F♯), B♭7 (D A♭), E♭maj7 (G D). The shells move by small steps even though the roots jump a major 3rd.',
      theory: ['symmetric', 'modulation', 'ii-v-i', 'bebop', 'tune-analysis'],
      tip: 'The hardest tune here. Learn the three keys first and practise at very slow tempo. Nobody plays it well fast at first.'
    }
  ];
})(window.PP);
