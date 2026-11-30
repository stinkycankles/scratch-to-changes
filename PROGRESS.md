# PROGRESS

Read this and CLAUDE.md before doing anything. Resume from the first unfinished item; do not redo finished ones.
Marks: `[ ]` not started, `[~]` in progress, `[x]` done and verified.

## Checklist

### Round 1: the original 6-step prompt (all done)
- [x] 1 Setup (ad4eae1)
- [x] 2 Sync: optional progress sync via sync code and a tiny backend (210ea96)
- [x] 3 Notation: staff notation for lesson exercises and the lead sheet (a029ab1)
- [x] 4 Mic: Melody Echo by ear (YIN pitch), tuner, rhythm check by loudness onsets (9a916d2)
- [x] 5 Recordings: on-device practice takes per lesson, IndexedDB, never synced (34901aa)
- [x] 6 Tests: Node tests for music.js, lessons, mic, recorder, sync (6070ee3)
- [x] Fix: augmented chords voice as a dominant 7#5 (368d421)
- [x] Lesson 1.1 "Back down" exercise, chromatic scale in flats (c1742fb)

### Round 2: the 12-step plan
- [ ] Waiting on the 12-step list. It hasn't been pasted into the session yet, so its steps and sub-steps (e.g. "4b Use the notation renderer in lessons") are not written here. Add them as soon as it arrives.

## Current step
PROGRESS.md set up; waiting for the 12-step plan before starting new work.

## Last completed
Created PROGRESS.md and added the read-it-first and precache rules to CLAUDE.md.

## Decisions made
- Sync uses a sync code and a tiny backend (`sync-server/`), chosen by the user as the simplest option. Only `PP.store` state is synced.
- Mic pitch detection: YIN. Rhythm check: onset by loudness (simplest). User's choices.
- Augmented chords voice as dominant 7#5 (C+ = E G# Bb D), because a plain triad had no rootless voicing; user said "Yes, fix it".
- Recordings stay on the device (IndexedDB) and are never uploaded or synced. Rule from the user: never store or upload audio without telling them.
- Standing rules from the user: no dependencies without approval; keep light and dark themes working; spell notes correctly (Bb not A#); propose the simplest option first and ask before choosing; report what changed after each step; commit after each step.
- PROGRESS.md is not an app file and must never go in a service worker precache list.

## Open questions for me
- Please paste the 12-step plan so I can fill in Round 2 of the checklist.

## Known issues / not working
- No service worker exists yet, so the precache rule has nothing to apply to until one is added.
- Untracked `.ignore` in the repo root is the user's; never commit it.

## Files added or changed
- Round 1 touched: index.html, music.js, audio.js, notation.js, mic.js, recorder.js, sync.js, views.js, ui.js, main.js, style.css, data-lessons.js, sync-server/*, tests/*.
- This setup: PROGRESS.md (new), CLAUDE.md (rules added).

## Next actions
Get the 12-step plan from the user, write it into Round 2 as `[ ]` items with sub-steps, then start at step 1.
Dev notes: serve with `python -m http.server 8000`; run tests with `node --test tests/*.test.mjs`; the local sync dev server is `node sync-server/dev-server.mjs 8787`.
