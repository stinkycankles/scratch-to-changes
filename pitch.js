// Pitch listening settings per instrument, the written note for guitar, and chord listening.
// The detector itself (YIN, stabiliser, chroma) lives in mic.js; this file decides how to use it.
(function () {
  'use strict';
  const PP = window.PP = window.PP || {};

  // Sounding ranges. Guitar: E2 (82.4 Hz) to E6 (1318.5 Hz) with a little room either side.
  // Piano: A0 (27.5 Hz) to C8 (4186 Hz); above about 2100 Hz YIN gets unreliable, so the top is capped.
  const RANGES = {
    guitar: { minFreq: 75, maxFreq: 1500, lowMidi: 40, highMidi: 88, minRms: 0.008, minClarity: 0.8 },
    piano: { minFreq: 26, maxFreq: 2100, lowMidi: 21, highMidi: 108, minRms: 0.006, minClarity: 0.8 }
  };
  function range(inst) { return RANGES[inst] || RANGES.piano; }

  // Is this a plausible note for the instrument? Rejects out-of-range detections (octave errors, hum).
  function inRange(midi, inst) { const r = range(inst); return midi >= r.lowMidi - 1 && midi <= r.highMidi; }

  // Octave sanity check: given the last steady note and a new one, an exact jump of 12 or 24 semitones
  // that does not hold for several frames is almost always a harmonic slip, so report the earlier octave.
  function foldOctave(prev, midi) {
    if (prev === null || prev === undefined || midi === null) return midi;
    const d = midi - prev;
    if (d !== 0 && d % 12 === 0 && Math.abs(d) <= 24) return prev;
    return midi;
  }

  // Guitar is written an octave above it sounds. Takes the sounding midi, returns the written midi.
  function written(midi, inst) { return inst === 'guitar' && midi !== null && midi !== undefined ? midi + 12 : midi; }
  function writtenName(midi, inst) { return PP.music.pretty(PP.music.midiName(written(midi, inst))); }
  function soundingName(midi) { return PP.music.pretty(PP.music.midiName(midi)); }

  // Detect one note from a buffer using the instrument's range. Returns {freq, clarity, midi, cents} or null.
  function detect(buf, sampleRate, inst) {
    const r = range(inst);
    const p = PP.mic.yin(buf, sampleRate, { minFreq: r.minFreq, maxFreq: r.maxFreq, minRms: r.minRms });
    if (!p || p.clarity < r.minClarity) return null;
    const n = PP.mic.nearest(p.freq);
    if (!inRange(n.midi, inst)) return null;
    return { freq: p.freq, clarity: p.clarity, midi: n.midi, cents: n.cents };
  }

  // Chord listening from a chroma vector. Unreliable: harmonics of one note light up other pitch classes,
  // and a few strummed strings can hide each other. Always show the disclaimer next to a result.
  const CHORD_DISCLAIMER = 'Chord listening is a best guess. It is often right for a clean, full chord and often wrong for thin voicings, extensions, or a noisy room. If it keeps missing, play the notes one at a time.';
  function chord(chroma) {
    const m = PP.mic.matchChord(chroma);
    if (!m || m.score < 0.75) return null;
    return { root: m.root, quality: m.quality, score: m.score };
  }

  PP.pitch = { RANGES: RANGES, range: range, inRange: inRange, foldOctave: foldOctave, written: written, writtenName: writtenName, soundingName: soundingName, detect: detect, chord: chord, CHORD_DISCLAIMER: CHORD_DISCLAIMER };
})();
