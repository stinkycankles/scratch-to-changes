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
- Routing is hash-based: `#home`, `#path`, `#lesson-1-1`, `#theory-<id>`, `#ear-<mode>`, `#jazz-<tab>`, `#keys`, `#drills`, `#drill-<id>`, `#read`, `#recordings`, `#settings`.
- Progress is stored in localStorage under `scratchToChanges.v1` (`PP.store`). `normalize()` in ui.js resets any section that is not a plain object, so old or damaged saves load with defaults; keep it in step when adding a store key.
- Lesson exercises use a sequence syntax: `C4 D4:2 E4+G4+B4 _:1` (note, `:beats`, `+` for chords, `_` for rest).
- Content lives in `data-lessons.js`, `data-theory.js`, `data-drills.js` and `data-standards.js`; edit those to change the course.

## Conventions
- Keep it dependency-free. Style through the CSS tokens at the top of `style.css`.
- Respect light and dark themes and `prefers-reduced-motion`.
- Spell notes correctly (Bb not A#) via `PP.music.spell`.
- Test music logic in Node by loading `music.js` with `global.window = global`.
- Run all tests with `node --test tests/*.test.mjs`. `tests/content.test.mjs` checks every theory answer key against the music engine.
- Every app file is in `FILES` in `sw.js`; bump `VERSION` when one changes.
- Check the UI in headless Chrome over CDP (the in-app browser refuses localhost): every route at 390px, no JS errors, `scrollWidth <= 390`.

## Rules (Phase 0 onward)
- `ui-reference/` is the visual target: its tokens, type scale, 44px touch targets, one primary button per screen, light and dark.
- Never leave the app broken: every commit loads with no JS errors.
- Never break saved progress: any store change needs a migration with defaults.
- No tests, quizzes or gating anywhere. Nothing is locked.
- Microphone input, never MIDI. Works fully offline. No accounts, backend or sync in this version; keep storage behind one store module.
- No external CDNs for fonts, icons or scripts. Icons are inline SVG.
- No copyrighted melodies or lyrics: chord progressions and original exercises only.
- Write lessons and theory in your own words. Cross-check against Open Music Theory (CC BY-SA) and the Maricopa Jazz Theory book (CC BY) when reachable; note disagreements in the content and in `CONTENT-REVIEW.md`. Exercise answers are checked by the music engine, not written by hand.
- Never deploy, publish, create accounts or spend money without asking.
