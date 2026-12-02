# Scratch to Changes

**Read `PROGRESS.md` first, every session.** Resume from its "Next actions" and don't redo finished items.
Update it at the end of every sub-step, before every commit, and before any large job (do content in batches of 5 to 10, recording each batch).
Every commit must leave the app loading with no JS errors. `PROGRESS.md` is not an app file: never add it to the service worker's precache list.

Piano learning app: beginner course, theory, ear training, and an advanced jazz track
(improvisation and composition). Vanilla JS, no build step, no dependencies.

## Run
Serve the folder: `python -m http.server 8000`, then open http://localhost:8000.
Audio needs a user click before it plays (browser rule).

## Architecture
- All scripts attach to a global `PP` and load in the order in `index.html`.
- Routing is hash-based: `#home`, `#path`, `#lesson-1-1`, `#theory-<id>`, `#ear-<mode>`, `#jazz-<tab>`, `#keys`, `#drills`, `#drill-<id>`, `#drills-all`, `#read`, `#recordings`, `#listen`, `#settings`, plus the shell routes `#pick`, `#more`, `#piano` and `#guitar` (shell.js).
- Progress is stored in localStorage under `scratchToChanges.v1` (`PP.store`) as a v2 root `{v, pref, inst: {piano, guitar}}`. `PP.shape.toRoot` (shape.js) migrates v1 saves into piano and resets damaged sections; `PP.store.s` is a view onto the current instrument. Keep shape.js and `normalize()` in ui.js in step when adding a store key (backup.js `cleanNs` and sync.js `merge` too).
- Practice timing goes through `PP.session` (session.js): start sheet, then a clock-icon drawer and popup in `#sess-layer` at the body root; the running session lives under its own localStorage key (`PP.store.getActive/setActive`). Everything that counts as practice is written through `PP.plog` (practice-log.js) as events in the `events` store section; the per-day `log` is derived from them and Today's log, streak and week minutes all read the events. `PP.nav.link(fallback)` (nav.js) is the Back button on deep pages.
- Microphone: `mic.js` (`PP.mic`, permission and device in `pref.mic`), `pitch.js` (`PP.pitch`), `mic-panel.js` (`PP.micPanel`, reusable panel), `mic-help.js`, `mic-practice.js` (`#listen`), `recorder.js` (`PP.rec`, takes in IndexedDB, never synced). `PP.h` is defined in ui.js, so files loaded earlier must call it lazily.
- Guitar (standard tuning only): `gtr-engine.js` (`PP.music.gtr`) holds fretboard maths and the tab sequence syntax `S/F` (string/fret, technique letters, `+` chords, `~` ties, `:beats`, `_` rests). `PP.Fretboard` (fretboard.js) draws the neck; `PP.jazzKb(lo,hi)` (jazz-gtr.js) wraps it in the keyboard API, and ui.js `widgetKb` uses it so Theory widgets show a fretboard on the guitar side. `PP.shell.instrument()` says which side is active.
- Lesson exercises use a sequence syntax: `C4 D4:2 E4+G4+B4 _:1` (note, `:beats`, `+` for chords, `_` for rest).
- Lessons use `why`, `chunks` [{t, d, eg}] and `more` {deeper, works, example, mistakes[], jazz}, with `more` in dropdowns closed by default. `ex`, `check` and `warm` are unchanged.
- Timer modes: 'stopwatch', 'timer' and 'none' (no timer; a drill is then marked done with its own button). A drill counts as done through `PP.drills.log` (= `PP.plog.recordDrill`), a lesson only through `PP.plog.setLessonDone`.
- `#theory` and `#drills` share `levels.js` (`PP.levelsUI.page`): search, level `.seg`, Start here, `<details>` groups. Topics and drills carry `level`, `group`/`skill` and `order`; new ones slot in by those fields. The level is remembered in `pref.levels[page][instrument]`, opening a topic or drill sets it, and theory read marks live in the `theory` store section.
- Theory topics: `data-theory.js` holds the first 35; `data-theory-deeper.js` patches them by id (extra sections, `play` examples, exercises with `why`); `data-theory-new.js` appends new topics. A topic shows its first `top` (default 3) sections open and the rest in `<details>`. Every added exercise answer is checked in `tests/theory-deeper.test.mjs` / `theory-new.test.mjs`. `#sources` is the credits page (sources.js).
- Standards: `data-standards.js` (18, chords only) plus `data-standards-gtr.js` (guitar improv/voicing texts by id). Analysis drills: `data-analysis-drills.js` (narrowed specs of the quiz kinds in `analysis.js`); 20 per instrument.
- Content lives in `data-lessons.js`, `data-theory.js`, `data-drills.js` and `data-standards.js`; edit those to change the course.

## Motion (Phase 7)
`motion.css` and `motion.js` (`PP.motion`) own all motion; see the Motion section in README.md for every number. Rules: ease `cubic-bezier(.22, 1, .36, 1)`; WAAPI plus CSS only; transform and opacity (short blurs allowed); pages slide inside `#m-stage` with the leaving page kept as a `.m-ghost` copy; new rows use `data-key`; use `PP.confirm`, not `window.confirm`; expandable sections stay native `<details>` (motion.js animates them); a route change or tap cancels running animations and jumps to the end state; reduced motion shows final states at once; audio and timers never wait on an animation.

## Conventions
- Keep it dependency-free. Style through the CSS tokens at the top of `style.css`; shared parts go in `components.css`, page frames in `layout.css`, per-screen styles in `screens.css`.
- Respect light and dark themes and `prefers-reduced-motion`.
- Spell notes correctly (Bb not A#) via `PP.music.spell`.
- Test music logic in Node by loading `music.js` with `global.window = global`.
- Run all tests with `node --test tests/*.test.mjs`. `tests/content.test.mjs` checks every theory answer key against the music engine; `node tests/content-check.js` reruns the Phase 1 content fixes.
- Chord scales (`PP.music.scaleFor(sym, next, key)`): dim7 gets whole-half, 7♭9/7♯9 half-whole; maj7 is Ionian on the tonic and Lydian elsewhere when the key is known (Ionian with no key); ♭II7 resolving to I gets Lydian dominant; sus gets Mixolydian.
- Every app file is in `FILES` in `sw.js`; bump `VERSION` when one changes.
- Check the UI in headless Chrome over CDP (the in-app browser refuses localhost): every route at 390x844, 820x1180, 1180x820 and 1440x900, light and dark, no JS errors, no sideways scroll, 44px tap targets. Screenshots go in `ui-check/`.

## Rules (Phase 0 onward)
- `ui-reference/` is the visual target: its tokens, type scale (Inter; weights 400, 500, 600 and 700 as defined in the type tokens), 44px touch targets, one primary button per screen, light and dark.
- Never leave the app broken: every commit loads with no JS errors.
- Never break saved progress: any store change needs a migration with defaults.
- No tests, quizzes or gating anywhere. Nothing is locked.
- Microphone input, never MIDI. Works fully offline. No accounts. Optional sync (sync.js plus the Worker in sync-server/) is off by default; Export/Import (backup.js) is the local backup. Keep storage behind one store module.
- No external CDNs for fonts, icons or scripts. Icons are inline SVG.
- No copyrighted melodies or lyrics: chord progressions and original exercises only.
- Write lessons and theory in your own words. Cross-check against Open Music Theory (CC BY-SA) and the Maricopa Jazz Theory book (CC BY) when reachable; note disagreements in the content and in `CONTENT-REVIEW.md`. Exercise answers are checked by the music engine, not written by hand.
- Never deploy, publish, create accounts or spend money without asking.
