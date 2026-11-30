# Scratch to Changes

A piano course from first note to jazz improvisation. Plain HTML, CSS and JavaScript. No build step, no dependencies.

Open `index.html` in a browser, or serve the folder (`python -m http.server 8000`) and visit http://localhost:8000.

## Structure
- `music.js`  note spelling, chords, scales, voicings (no DOM, no audio)
- `audio.js`  Web Audio synth (piano, bass, drums), sequence player, metronome, backing band
- `ui.js`     DOM helper, localStorage store, playable keyboard, staff drawing, theory widgets
- `data-lessons.js`  the curriculum: 8 stages, 39 lessons
- `data-theory.js`   14 theory reference topics
- `ear.js`    ear training: 8 modes
- `jazz.js`   Jazz Lab: band, voicings, improv prompts, motif lab, lead sheet builder
- `views.js`  Today, Course, Lesson, Theory and Keyboard views, plus the hash router
- `main.js`   navigation and computer-keyboard piano
- `style.css` all styling, light and dark themes

Scripts share one global namespace, `PP`, and load in the order listed in `index.html`.
