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
