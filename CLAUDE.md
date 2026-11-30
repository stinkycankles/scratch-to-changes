# Scratch to Changes

**Read `PROGRESS.md` first, every session.** Resume from its first unfinished item and don't redo finished ones.
Update it at the end of every sub-step, before every commit, and before any large job (do content in batches of 5 to 10, recording each batch).
Every commit must leave the app loading with no JS errors. `PROGRESS.md` is not an app file: never add it to the service worker's precache list.

Piano learning app: beginner course, theory, ear training, and an advanced jazz track
(improvisation and composition). Vanilla JS, no build step, no dependencies.

## Run
Serve the folder: `python -m http.server 8000`, then open http://localhost:8000.
Audio needs a user click before it plays (browser rule).

## Architecture
- All scripts attach to a global `PP` and load in the order in `index.html`.
- Routing is hash-based: `#home`, `#path`, `#lesson-1-1`, `#theory-<id>`, `#ear-<mode>`, `#jazz-<tab>`, `#keys`.
- Progress is stored in localStorage under `scratchToChanges.v1` (`PP.store`).
- Lesson exercises use a sequence syntax: `C4 D4:2 E4+G4+B4 _:1` (note, `:beats`, `+` for chords, `_` for rest).
- Content lives in `data-lessons.js` and `data-theory.js`; edit those to change the course.

## Conventions
- Keep it dependency-free. Style through the CSS tokens at the top of `style.css`.
- Respect light and dark themes and `prefers-reduced-motion`.
- Spell notes correctly (Bb not A#) via `PP.music.spell`.
- Test music logic in Node by loading `music.js` with `global.window = global`.
