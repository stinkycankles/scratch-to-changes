# PROGRESS

Read this and CLAUDE.md first. Resume from "Next actions"; do not redo finished items. Keep under 60 lines.
Marks: `[ ]` not started, `[~]` in progress, `[x]` done. Not an app file: never in the SW precache.

## Phases
- [x] Phase 0: UI redesign, instruments, PP.session time tracking, headless sweep (sw v12)
- [x] Phase 1: content fixes a-n, tests/content-check.js (sw v15, deployed)
- [x] Phase 2: drills and lessons (prompt: phase2.md, sw v26)
  - [x] 1 Drill system: instrument field + fretboard/caged skills, "No time record" still logs bpm and stats, play strings checked by script
  - [x] 2 Lesson Practice section, read/practice times, Today "Drills for today" (least-practised skills), sw v17
  - [x] 3 Drills tab: real library on piano (pills, search, rows, random, group by skill); guitar stays Coming soon, sw v18
  - [x] 4 Rewrite 39 lessons short-on-top, one stage per commit: [x]1 [x]2 [x]3 [x]4 [x]5 [x]6 [x]7 [x]8
  - [x] 5 Finish: sweep 1857 routes x 4 sizes x 2 themes, 0 JS errors; drill logging in all 3 modes checked; docs updated
- [~] Phase 3: notation, tab and guitar (Part A done; Part B steps 6-9 pending)
  - [x] A1 notation + tab renderer (tab.js, PP.score; Notation/Tab/Both per instrument in pref.score; guitar staff 8va; play strings take S/F, NAME@S, h/p/s/b/bh/r/v, !pm !lr !st !ar)
  - [x] A2 reading practice (reading.js + reading-gtr.js: note/interval/chord/rhythm readers, guitar fretboard-notes and read-tab, PP.Fretboard, weak notes weighted, per-instrument stats, drills skill reading; sw v28)
  - [x] A3 guitar engine + plucked voice
  - [x] A4 fretboard tool (fretboard.js: explore scales/chords, CAGED/boxes/positions, find a note, quiz, lefty; sw v30)
  - [x] A5 verify, commit
  - [~] B6 guitar course in data-guitar-lessons.js (PP.GSTAGES, ids g<stage>.<n>), one stage per commit: [x]1 fretboard map + tab + notation [x]2 open chords [x]3 barre [x]4 scales+rhythm [ ]5 CAGED+positions [ ]6 triads/arpeggios/7ths [ ]7 drop2/3, ii-V-I, comping [ ]8 improv, chord-melody, own tune
  - [ ] B7 guitar drills (data-guitar-drills.js, 60+)  [ ] B8 guitar jazz lab  [ ] B9 theory fretboard examples  [ ] finish: sweep, docs
- [ ] Phase 4: microphone and recording
- [ ] Phase 5: theory expansion, jazz standards, analysis drills
- [ ] Phase 6: export/import, PWA, final verification

## Next actions
Phase 3 Part B: write guitar stage 5 (CAGED + scale positions: major, minor, pentatonic, modes), append to data-guitar-lessons.js, run tests, commit. Then stages 5-8, then steps 7-9 (remove drills/jazz from PP.soon PLAN as each ships).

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
- Never commit the user's untracked files: .ignore, final-prompt.md, phase1.md, phase2.md, phase3.md, "ui redesign prompt.md", ui-reference/, ui-reference.zip, ui_rework_*.html, ui-check/type/.
- Run tests with `node --test tests/*.test.mjs` (glob form).
