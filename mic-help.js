// "How well does listening work?" A dropdown shown in Settings and in the mic panel.
// Honest about what was tested: only synthetic tones in Node, no real instrument or microphone yet.
(function () {
  'use strict';
  const PP = window.PP;
  if (!PP) return;

  const ROWS = [
    ['Electric guitar into an amp, phone mic in front of it', 'Probably good for single notes if the amp is clean and not too loud. Heavy distortion adds harmonics that can make the detector pick the wrong octave. Turn the gain down for note checks.'],
    ['Acoustic guitar', 'Probably good for single notes, a little slower to settle on low strings. Open strings ringing together confuse it, so mute the strings you are not playing. Strumming a chord gives a rough guess at best.'],
    ['Acoustic piano', 'Probably good from the low bass to about C7. Very high notes are short and are not detected above about C7. Two hands at once are not separated; play one line at a time.'],
    ['Digital piano through its speakers', 'Probably fine for single notes, and the sound is cleaner than a real piano. Use headphones on the piano if you are recording the band as well, or the mic hears both.'],
    ['Phone speaker playing the sound', 'Expect poor results. Small speakers lose the low notes, and the app may hear the room instead of the note. It fails by showing no note rather than a wrong one.']
  ];

  PP.micHelp = function () {
    const h = PP.h;
    return h('details', { class: 'mic-help' },
      h('summary', {}, h('b', { text: 'How well does listening work?' })),
      h('div', { class: 'mic-help-body' },
        h('p', { text: 'It hears one note at a time, and it tells you plainly when it cannot hear one. It never decides you are wrong because it could not hear you; check the on-screen keys if in doubt.' }),
        h('p', { class: 'small', text: 'What was actually tested: the pitch detector was tested only with computer-made tones (sine and sawtooth waves, with some noise) across the guitar range (E2 to E6) and the piano range (A0 to about B6), and it got them all right. It has not yet been tried with a real guitar, a real piano or a real microphone. Everything below is an expectation, not a measurement. Please try it with your own instrument and tell me what you find.' }),
        h('ul', {}, ROWS.map(function (r) { return h('li', {}, h('b', { text: r[0] + ': ' }), r[1]); })),
        h('p', { class: 'small', text: 'Chords: the app makes a best guess from the notes it hears. Treat it as a hint. It was only tested on ideal data, not on real chords.' }),
        h('p', { class: 'small', text: 'Guitar sounds an octave lower than it is written. On the guitar side the app shows the written note.' }),
        h('p', { class: 'small', text: 'Recording: takes are saved only on this device and never uploaded. Recording the band as well works best with headphones.' }),
        h('p', { class: 'small', text: 'Tips: a quiet room, the phone about 30 cm from the sound, one note at a time, and let each note ring for about half a second.' })));
  };
})();
