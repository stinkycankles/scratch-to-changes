# Content review

Notes from Phase 1 (2026-12-01). Open Music Theory and the Maricopa book were not re-fetched this phase; these follow common practice.

- Lesson 4.5: the Minuet in G (BWV Anh. 114) is now credited to Christian Petzold. It was long attributed to J. S. Bach and is still often printed under his name.
- Chord scales: a maj7 chord defaults to Ionian when no key is known. With a key, I gets Ionian and other maj7 chords (IV and borrowed chords) get Lydian. Some teachers use Lydian on every maj7; we keep Ionian on the tonic.
- Tritone substitute: ♭II7 resolving to I gets Lydian dominant, which keeps the original dominant's 3rd and 7th. Altered is also common there.
- Backdoor dominant: taught as iv7 ♭VII7 I (Fm7 B♭7 Cmaj7 in C), borrowed from the parallel minor. Some books treat ♭VII7 alone as the backdoor dominant and Fm7 as its related ii.
- Diminished scales: dim7 uses whole-half; 7♭9 uses half-whole. The two are the same collection started on different notes.

## Pitch listening accuracy (Phase 4, step 2)
Tested in Node only (`tests/pitch.test.mjs`), with synthetic tones at 44.1 kHz in the app's 4096-sample buffer. No real instrument or microphone was used.
- Guitar range E2 to E6 (MIDI 40-88): 49/49 correct within 15 cents for sine and sawtooth; also with mild noise (noise about a fifth of the signal) and with a weak fundamental (harmonics-rich, fundamental at 15%).
- Piano A0 to B7: every note from A0 up to B6 correct (sine, saw, harmonic-rich, weak fundamental). Not detected: notes above about C7 (MIDI 97+), because the detector is capped at 2100 Hz. This is a known limit; real piano notes that high are also very short.
- Noise: a noise floor about 70% of the signal level still works for guitar and mostly for piano; at noise comparable to the signal, nothing is detected. It fails by showing no note, not by showing a wrong one.
- Not tested: real strings and hammers (inharmonicity, decay, attack noise), room echo, a phone speaker playing back piano, two notes at once, and bends or vibrato.
- Chords: `PP.pitch.chord` matches the chroma against triad/7th templates. It is only tested on ideal pitch-class vectors, so treat it as a best guess; the UI carries a disclaimer and note-by-note listening is the fallback.
- Guitar sounds an octave below the written note; the live note display shows the written note on the guitar side.

## Levels rework: drill levels
All 157 drills already had a level, so none were assigned by judgment. Each drill now has a stable `order` (easy to hard, by authoring sequence) within its instrument, level and skill group; tests/drill-levels.test.mjs checks it.

## Phase 5 Part A: theory expansion
The Theory tab already held 35 topics when Phase 5 began, so Part A restructured and deepened them (short-on-top pages, engine-checked exercises with feedback, playable examples) and added 10 new topics (45 in all). Every exercise answer added in Phase 5 is checked against the music engine in `tests/theory-deeper.test.mjs` and `tests/theory-new.test.mjs`. For a teacher to confirm:
- **Sources not read line by line.** Open Music Theory and the Maricopa Jazz Theory book both returned HTTP 403 to automated requests, so the new topics were written from standard treatments and were NOT compared passage by passage. Please spot-check against both.
- **Minor blues (jazz-blues).** The bars 9 and 10 are written as A♭7 then G7 (♭VI7 to V7), with Dm7♭5 then G7 given as the other common version. Players differ; some also play Cm7 for bar 11 and a different turnaround in bar 12.
- **Other blues forms (jazz-blues).** An 8-bar layout is given as I, V, IV, IV, I, V, I, V. For the 16-bar blues the topic says there is no single fixed chart. I was not certain of a standard layout, so none is given. Please check.
- **Scale for V7 in a minor ii–V–i (minor-ii-v-i).** The topic lists altered, half-whole and Phrygian dominant and says teachers disagree. The ii chord is given locrian with a natural 9th (D locrian ♮2) as the usual choice, which some teachers would call a melodic-minor mode rather than locrian.
- **Rootless Dm7♭5 voicing** F A♭ C E (♭3 ♭5 ♭7 9) uses the natural 9th, as the voicing engine does. Some players use the ♭9 (E♭) on half-diminished chords.
- **Diminished 7th spelling (dim-chords).** With C as root the top note is strictly B𝄫; the topic says charts and players write it as A. Confirm the wording.
- **Common-tone diminished (dim-chords).** The topic only says that the other voices move by step; the exact resolutions vary with voice leading.
- **F/G and D/C slash chords (slash-chords).** F/G is described as a G9sus4 sound without the 5th, and D/C as a C lydian colour (C, 9, ♯11, 13) without a 3rd. Other names exist (for example C6/9♯11).
- **Chord-symbol variants (lead-sheets).** Cmaj7, CΔ and CM7, and Cm7 and C−7, are listed as equivalents; some publishers use CΔ only for maj7 with a ♯11 implied or other conventions.
- **Transposing instruments (transposition).** B♭ instruments sound a major 2nd below written, E♭ alto sax a major 6th below written. Baritone sax (an octave lower again) is left out on purpose.
- **Counterpoint (counterpoint).** The rules of thumb are the Renaissance and Baroque ones; the topic says jazz often breaks them. The parallel-fifths example uses two voices only.
- **Polyrhythm (polyrhythm).** The merged 3:2 playback example plays the combined pulses on one instrument, so it shows the pattern but cannot keep both hands ringing.
- **Guitar.** No new guitar fingering or voicing choices were added in Part A beyond the shared widgets; the new topics reach the fretboard through the existing widgets and through the notation and tab switch.

## Phase 5 Part B: standards and analysis drills
- **Standards (18, chords only).** Each chart is one common version; many standards have two or more common changes (for example the bars where Autumn Leaves, Stella, All the Things You Are and Body and Soul swap a ii–V for a tritone substitution or a different turnaround). Not re-checked against a printed source in this pass, so please have a teacher check the charts.
- **Guitar exercises (data-standards-gtr.js).** The guitar improvisation and voicing texts are judgment calls: which position, which string set (shells on strings 6-5-4, drop-2 on 4-3-2-1) and which scale over each dominant. Written once, not hand-tested on a guitar.
- **Analysis drills.** Questions come from the music engine (analysis.js) and are checked by it. The drill wording (what to play on the keyboard or fretboard after each answer) is not engine-checked.

## Needs a human check (show this to a teacher)
1. **Standards chord charts (18).** Written from common knowledge, not yet compared with published changes. Please compare each with its linked page ("More on Learn Jazz Standards" on every standard that has one) and note where players commonly differ, such as Autumn Leaves, Stella by Starlight, All the Things You Are, Body and Soul and Solar. Four tunes have no matching page there: All of Me, There Will Never Be Another You, All the Things You Are and the C minor blues.
2. **Guitar fingerings and positions for the standards.** The guitar improvisation and voicing texts (shell shapes on strings 6-5-4, drop-2 on 4-3-2-1, which position for which scale) have not been tried on a guitar.
3. **Style tags.** They follow the category names on learnjazzstandards.com, a few tunes carry two tags, and some players would tag differently (for example Cherokee or Tune Up as bebop).
