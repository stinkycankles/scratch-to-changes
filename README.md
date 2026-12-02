# Scratch to Changes

A piano and guitar course from first note to jazz improvisation. Switch instrument from the app bar; each has its own progress. Plain HTML, CSS and JavaScript. No build step, no dependencies. It works offline and installs as an app (PWA).

Serve the folder (`python -m http.server 8000`) and visit http://localhost:8000. The service worker, mic and install prompt need http://localhost or HTTPS, so opening `index.html` as a file only gives you the basics.

## Timer, back button and practice log
- **Timer** (`session.js`): shows only after Start practice on a lesson or a drill (never when a page opens). Stopwatch, Timer (5, 10, 15, 20 or custom minutes) or No time record; closing the sheet is the same as No time record. A running session collapses into a clock icon (bottom right, above the tab bar on phones). Tap it for the time, Pause and End; End offers Save or Discard. A timer that hits zero rings once (if audio is already unlocked), vibrates, pulses the icon and opens "Time's up" with Save or Keep going. One session at a time; it is kept under its own key `scratchToChanges.active` (per device, not synced or backed up) and works from timestamps, so a reload or a locked screen keeps the right time.
- **Back** (`nav.js`): goes to the page you came from; with no earlier page in the app it goes to Course, Drills, Theory or Standards, replacing the entry so it never loops. Escape does the same on a deep page when no dialog is open.
- **Practice log**: store section `events` per instrument: `{id, d, i, t: 'lesson' | 'drill' | 'time', ref, min, bpm, at}`. `log` (minutes per day) is kept equal to the event sums. Old saves migrate in `shape.reconcile`: old per-day minutes become one "time" entry per day and drill history rounds become drill entries. Lessons marked done before this version have no date, so they are not listed. A lesson is listed only when marked done; time tracked on it still counts for the day and the streak. Deleting an entry also takes the round out of that drill's stats, and a lesson's last entry marks it not done. Events sync by id (there are no tombstones, so a deletion can come back from another device that still has the entry).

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
- `session.js`  the practice timer: start sheet, clock-icon drawer and popup (stopwatch, timer or none)
- `practice-log.js`  `PP.plog`, the practice log: one event per lesson done, drill done or tracked time; streak and minutes come from it
- `nav.js`  `PP.nav`, the Back button on lessons, drills, theory topics and standards
- `main.js`   navigation and computer-keyboard piano
- `style.css` design tokens (light and dark) and base styles; `components.css`, `layout.css` and `screens.css` build on them

Scripts share one global namespace, `PP`, and load in the order listed in `index.html`.

## Motion
Slow, floaty, smooth (`motion.css`, `motion.js`, `PP.motion`). Web Animations API and CSS only; `EASE = cubic-bezier(.22, 1, .36, 1)`. Keep new motion in this style.
- **Landing**: the page header and each direct child of `#view` rise in (opacity 0 to 1, translateY 22px to 0, blur 3px to 0) over 570 ms, 38 ms stagger (max 12). Start delay: first load 100 ms, tab change 150 ms, deeper page 220 ms. Replays on Piano/Guitar switch.
- **Tabs and rail**: old and new page slide sideways, 850 ms. **Deeper pages** (lesson, drill, theory topic, ear mode, picker to instrument): new page in from translateX(100%) over 900 ms, old page to -26% under a black dim to 0.18; close reverses in 760 ms (Back button and in-app back both). Deep links and refresh only land.
- **Press**: `scale` via WAAPI, down 120 ms to 0.90 (small controls) or 0.97 (rows, cards, big buttons), release 380 ms, no bounce. Start/Finish (primary) release with one soft overshoot to 1.05 over 900 ms. Piano keys and fretboard cells: 0.97, 70 ms down, 120 ms up, started on the next frame so sound is never delayed.
- **Dropdowns** (`<details>`): measured height 600 ms open (content fades from 100 ms), 450 ms close, chevron turns with it; Expand/Collapse all staggers 60 ms.
- **Sheets**: slide up 900 ms, scrim fades with a 4px blur, close 760 ms. Confirm (`PP.confirm`): fade and scale .96 to 1 over 400 ms, close 250 ms. Toasts: rise 450 ms, drop 300 ms. Timer: the start sheet shrinks into the clock icon at the bottom right over 500 ms, the popup grows from the icon over 450 ms and collapses over 350 ms (fade only with reduced motion).
- **Numbers** count to the new value in 600 ms; Today's big numbers count up from 0 over 1150 ms (ease-out cubic). Progress bars grow 800 ms. Seg/pill highlight slides 400 ms. Filters fade out 150 ms then rise in 38 ms apart. Theme change cross-fades 350 ms. Timer end: two breaths (scale 1.03, 900 ms).
- **Rules**: transform and opacity only (plus the short blurs); never animate width, height, top or left except the dropdown and row height; a new route or tap cancels running animations and jumps to the end state; fixed items (tab bar, toasts, scrims) are never inside a transformed layer; prefers-reduced-motion shows final states at once (plain fades only); audio and timers never wait for an animation.
- Pages slide inside `#m-stage` (not `.stage`, an older widget class). The leaving page is a cloned, inert `.m-ghost` copy. `dialog.close()` and `showModal()` are wrapped in motion.js so every dialog animates; list rows carrying `data-key` animate in and out.

## Tests
`node --test tests/*.test.mjs` runs the music engine, content (lessons, drills, theory answer keys, standards), analysis, backup, sync, save migration, practice session timing, mic, recorder and PWA precache tests. `node tests/content-check.js` reruns the Phase 1 content fixes (chord-scale choices, lesson and theory corrections) against the music engine and exits 1 on a failure.

## Releasing
Bump `VERSION` in `sw.js` whenever an app file changes, and list any new app file in `FILES`. Deploy only the app files: the root html/css/js, the manifest, `icons/` and `fonts/`. `PROGRESS.md` has the copy command.
