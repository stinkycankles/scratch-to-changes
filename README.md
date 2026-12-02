# Scratch to Changes

A piano and guitar course from first note to jazz improvisation. Switch instrument from the app bar; each has its own progress. Plain HTML, CSS and JavaScript. No build step, no dependencies. It works offline and installs as an app (PWA).

Serve the folder (`python -m http.server 8000`) and visit http://localhost:8000. The service worker, mic and install prompt need http://localhost or HTTPS, so opening `index.html` as a file only gives you the basics.

## What's in it
- **Course**: 8 stages and 39 lessons. Each lesson opens with a short why and a few short chunks with examples. Deeper notes, common mistakes and jazz links sit in closed dropdowns. Lessons also have staff notation, playable examples, a Practice section with drills, and a recording panel.
- **Drills**: 92 short, repeatable drills across 12 skills and 3 levels. The Drills tab opens on a level (Beginner, Intermediate, Advanced) with a Start here card of your least-practised skills, skill groups that open and close, a random pick, and search across every level. Each session runs as a stopwatch, a timer or with no time record. Every mode still logs bpm and stats; only the first two log minutes. Analysis drills come with engine-checked quizzes.
- **Reading**: note, interval, chord, and rhythm readers (`#read`).
- **Theory**: 45 topics in three levels. Each page opens with three short sections, the rest sit in dropdowns (Expand all / Collapse all), with playable notation, widgets, checked exercises with feedback, and Related links. Sources and credits is at #sources. The page opens on your level, with a Start here card (next unread topics), grouped lists and search across every level. Nothing is locked.
- **Ear training**: several modes, including melody echo and a tuner. Answers come from the keyboard, the computer keys, or the mic.
- **Jazz Lab**: backing band, 18 standards (chord charts only), voicings, improvisation prompts, and a composition/lead-sheet builder.
- **Microphone**: YIN pitch detection and chroma chord guesses, used for the play-along check under every staff. Audio is analysed live and never stored.
- **Recordings**: takes per lesson or drill, kept in IndexedDB on this device only. There's a compare view and an export.
- **Settings**: JSON export/import with a safe merge and one-step undo, plus optional cross-device sync with a sync code (`sync-server/`, a Cloudflare Worker).

- **Guitar**: standard tuning only. Its own course (`data-guitar-lessons.js`), 65 guitar drills with a fretboard runner, a Jazz Lab with drop 2/3 voicings, comping and a motif lab, and fretboard examples in the shared Theory topics. Notation, tab or both can be chosen on any staff, and the choice is remembered.

## Structure
- `music.js`  note spelling, chords, scales, voicings (no DOM, no audio)
- `gtr-engine.js`  guitar fretboard maths, tab sequence syntax, voicing search
- `fretboard.js`, `tab.js`, `jazz-gtr.js`, `reading-gtr.js`  fretboard renderer, tab engraver, guitar jazz lab and readers
- `audio.js`  Web Audio synth (piano, bass, drums), sequence player, metronome, backing band, recording mix
- `ui.js`     DOM helper, localStorage store (`PP.store`), playable keyboard, staff drawing, theory widgets
- `notation.js`  SVG staff engraver
- `data-lessons.js`, `data-guitar-lessons.js`, `data-theory.js`, `data-theory-deeper.js` (patches), `data-theory-new.js`, `data-drills.js`, `data-guitar-drills*.js`, `data-standards.js`  all course content
- `levels.js` (the shared level view for Theory and Drills), `drills.js`, `reading.js`, `analysis.js`, `ear.js`, `jazz.js`  the practice tools
- `mic.js`, `pitch.js`, `mic-panel.js`, `mic-help.js`, `mic-practice.js`, `recorder.js`  microphone input (remembered permission and input choice, per-instrument pitch ranges), the reusable mic panel, the mic help dropdown, the `#listen` practice page, and recordings
- `backup.js`, `sync.js`  export/import and sync
- `pwa.js`, `sw.js`, `manifest.webmanifest`, `icons/`, `fonts/`  offline app shell
- `views.js`  Today, Course, Lesson, Theory, Keyboard and Settings views, plus the hash router
- `shell.js`  app bar, Guitar/Piano switch, rail and bottom tabs, instrument picker, More page
- `shape.js`  save shape (per-instrument sections) and migration of old saves
- `icons.js`, `comingsoon.js`  inline SVG icons and the Coming soon page
- `session.js`  practice session timing (stopwatch, timer or none)
- `main.js`   navigation and computer-keyboard piano
- `style.css` design tokens (light and dark) and base styles; `components.css`, `layout.css` and `screens.css` build on them

Scripts share one global namespace, `PP`, and load in the order listed in `index.html`.

## Tests
`node --test tests/*.test.mjs` runs the music engine, content (lessons, drills, theory answer keys, standards), analysis, backup, sync, save migration, practice session timing, mic, recorder and PWA precache tests. `node tests/content-check.js` reruns the Phase 1 content fixes (chord-scale choices, lesson and theory corrections) against the music engine and exits 1 on a failure.

## Releasing
Bump `VERSION` in `sw.js` whenever an app file changes, and list any new app file in `FILES`. Deploy only the app files: the root html/css/js, the manifest, `icons/` and `fonts/`. `PROGRESS.md` has the copy command.
