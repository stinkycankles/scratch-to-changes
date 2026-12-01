# PROGRESS

Read this and CLAUDE.md first. Resume from "Next actions"; do not redo finished items. Keep under 60 lines.
Marks: `[ ]` not started, `[~]` in progress, `[x]` done. Not an app file: never in the SW precache.

## Phases
- [x] Phase 0: UI redesign, instruments, PP.session time tracking, headless sweep (sw v12)
- [x] Phase 1: content fixes a-n, tests/content-check.js (sw v15, deployed)
- [~] Phase 2: drills and lessons (prompt: phase2.md)
  - [x] 1 Drill system: instrument field + fretboard/caged skills, "No time record" still logs bpm and stats, play strings checked by script
  - [x] 2 Lesson Practice section, read/practice times, Today "Drills for today" (least-practised skills), sw v17
  - [x] 3 Drills tab: real library on piano (pills, search, rows, random, group by skill); guitar stays Coming soon, sw v18
  - [ ] 4 Rewrite 39 lessons short-on-top, one stage per commit: [ ]1 [ ]2 [ ]3 [ ]4 [ ]5 [ ]6 [ ]7 [ ]8
  - [ ] 5 Finish: full headless sweep, README/CLAUDE.md, report
- [ ] Phase 3: notation, tab and guitar
- [ ] Phase 4: microphone and recording
- [ ] Phase 5: theory expansion, jazz standards, analysis drills
- [ ] Phase 6: export/import, PWA, final verification

## Next actions
Phase 2 step 4, stage 1: rewrite lessons 1.x in data-lessons.js to why/chunks{t,d,eg}/more; keep ids, ex, Phase 1 fixes (1.1 'every black key has two names'). Then stages 2-8.

## Decisions
- Lesson rewrite format: new fields `why`, `chunks` [{t, d, eg}], `more` {deeper, works, example, mistakes, jazz}; old `learn` stays as source for Phase 1 checks only when still used. `ex`, `check`, `warm`, ids unchanged.
- Drills default to instrument 'piano'; stats stay per instrument via PP.store.s.drills.
- Sync (sync code + Worker) shipped in Round 2 at the user's request; left untouched (open question below).
- Mic: YIN pitch, loudness onsets, `fr.stable` notes, `PP.mic.Follower` for play-along. Own SVG engraver, no VexFlow.
- Augmented chords voice as 7#5. Recordings stay on device (IndexedDB), never uploaded.
- User rules: no dependencies without approval; light and dark; spell Bb not A#; simplest option first; commit after each step; no tests/quizzes/gating; mic not MIDI; offline PWA; no copyrighted melodies; no deploy/publish/accounts without asking.
- Hosting: Cloudflare Worker scratches-to-changes (workers.dev). Upload app files only (root html/css/js, manifest, icons/, fonts/), never the repo. Repo is public: origin main.

## Open questions
- Remove sync in Phase 6 (new rule says no sync), or keep it?

## Known issues
- Adding an app file: add to FILES in sw.js and bump VERSION (tests/pwa.test.mjs enforces).
- Never commit the user's untracked files: .ignore, final-prompt.md, phase1.md, phase2.md, "ui redesign prompt.md", ui-reference/, ui-reference.zip, ui_rework_*.html, ui-check/type/.
- Run tests with `node --test tests/*.test.mjs` (glob form).
