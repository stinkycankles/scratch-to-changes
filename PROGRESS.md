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
- [x] Phase 3: notation, tab and guitar (Parts A and B done, sw v42, deployed 2026-12-01 from a35009d, wrangler 85e83146)
  - [x] A1 notation + tab renderer (tab.js, PP.score; Notation/Tab/Both per instrument in pref.score; guitar staff 8va; play strings take S/F, NAME@S, h/p/s/b/bh/r/v, !pm !lr !st !ar)
  - [x] A2 reading practice (reading.js + reading-gtr.js: note/interval/chord/rhythm readers, guitar fretboard-notes and read-tab, PP.Fretboard, weak notes weighted, per-instrument stats, drills skill reading; sw v28)
  - [x] A3 guitar engine + plucked voice
  - [x] A4 fretboard tool (fretboard.js: explore scales/chords, CAGED/boxes/positions, find a note, quiz, lefty; sw v30)
  - [x] A5 verify, commit
  - [x] B6 guitar course in data-guitar-lessons.js (PP.GSTAGES, ids g<stage>.<n>), one stage per commit: [x]1 fretboard map + tab + notation [x]2 open chords [x]3 barre [x]4 scales+rhythm [x]5 CAGED+positions [x]6 triads/arpeggios/7ths [x]7 drop2/3, ii-V-I, comping [x]8 improv, chord-melody, own tune
  - [x] B7 guitar drills (65 in data-guitar-drills*.js, runner uses fretboard)  [x] B8 guitar jazz lab (jazz-gtr.js, jazzKb adapter, sw v41)  [x] B9 theory fretboard examples (widgetKb in ui.js, sw v42)  [x] finish: sweep, docs
- [x] Phase 4: microphone and recording (prompt: phase4.md; mic.js, recorder.js already existed from Round 2, so each step is a gap-fill)
  - [x] 1 mic.js: remembered permission/device (pref.mic), device choice + fallback, mic-panel.js (PP.micPanel), sw v43
  - [x] 2 pitch.js (PP.pitch ranges, guitar written note, chord guess, tests/pitch.test.mjs, accuracy in CONTENT-REVIEW.md, sw v44)
  - [x] 3 use in app: #listen (mic-practice.js: note/scale drills, in-time check, on-screen fallback, sw v46, #listen loads clean on both instruments) done; echo ear + reader already play-answerable  [x] 4 recorder audit (already had mime, IndexedDB, list, rename, notes, compare, band mix; added chosen-input device + quota message, sw v47)  [x] 5 help page (mic-help.js, PP.micHelp: dropdown in Settings and the mic panel, sw v48)  [x] finish: sweep 4112 route/size/theme/instrument checks, 0 JS errors, no sideways scroll; mic tracks released, recording save/rename/play/delete, denied and no-mic paths, v1 save; docs (sw v48)
- [x] Levels rework (levels rework prompt.md; Phase 5 not done, so only existing topics are levelled; new topics slot in via level/group/order)
  - [x] 1 theory topics get level, group, order (tests/theory-levels.test.mjs; beginner 11, intermediate 14, advanced 10); new `theory` store section (read marks) + pref.levels, sw v50
  - [x] 2 drills: stable `order` per instrument/level/skill (57/57/43), no drill lacked a level, sw v51  [x] 3 rebuild #theory and #drills (levels.js PP.levelsUI: level seg, Start here, details groups, search, deep links; sw v56; sweep of 375 checks passed, 0 JS errors)  [x] 4 docs, report
- [x] Phase 5 (phase5.md, two parts; Part A DONE). The Theory tab already had 35 topics, so Part A = new short-on-top renderer + deepen + about 10 new topics
  - [x] Part A infra: topic page = 3 open sections, rest in `<details>` with Expand/Collapse all, Related as a dropdown, section `play` (notation + Play), exercise `why`; data-theory-deeper.js patches topics by id (PATCH + PP.applyTheoryPatches); tests/theory-deeper.test.mjs checks every added answer against the engine; sw v58
  - [x] A2 deepen existing (all 14 plus inversions and jazz-blues blues sections; sw v59)
  - [x] A3 new topics (data-theory-new.js, tests/theory-new.test.mjs): lead-sheets transposition slash-chords minor-ii-v-i dim-chords counterpoint polyrhythm song-form reharmonize-melody write-tune; 45 topics in all
  - [x] A4 Sources and credits (#sources, sources.js; linked from Settings and Theory)  [x] A5 finish: 50 routes x 4 sizes x 2 themes clean, CONTENT-REVIEW.md updated, sw v60
  - [x] Part B: 18 standards + analysis already existed (Round 2). Added guitar improv/voicing texts (data-standards-gtr.js, shown in jazz.js on guitar), 20 analysis drills per instrument (data-analysis-drills.js, tests/analysis-drills.test.mjs), sw v61. Sweep done 2026-12-02: 5616 route/size/theme/instrument checks, 0 JS errors, no sideways scroll, no empty pages
  - [x] Phase 5 finish (phase5-finish.md, sw v62): tests/standards-playback.test.mjs (all 18 sound on both instruments, none failed), tests/topic-links.cjs link audit (lesson pages now list every topic that names them; 11 standards gained theory links), list already ordered Easy/Medium/Hard, style tags + filter + learnjazzstandards.com links (data-standards-meta.js), credits entry, CONTENT-REVIEW 'Needs a human check'. Headless check 1264 checks clean
- [x] Phase 6 (phase6.md): audit found export/import (backup.js, Settings), manifest, icons, SW with Reload prompt, install hint, persist, offline bar, fonts, ringer note all already built (Phase 0/Round 2). Added: recordings as one zip (recorder.js makeZip, tests/recorder.test.mjs), CLAUDE.md sync rule, sw v63. Final sweep: 342 routes, 2016 route checks (4 sizes x light/dark x piano/guitar), 0 JS errors, no overflow, no empty pages; SW active, 59 files cached, manifest ok, 57 routes load offline; 174 tests pass. Lighthouse not run (no tool); needs a hand check
- [x] Phase 7 motion (motion prompt.md; motion.css, motion.js, PP.motion, tests/motion.test.mjs, sw v64): landing, tab slides, push/pop with ghost + dim, shared press handler, animated details, sheets/session/PP.confirm (replaces window.confirm), toasts, count-ups, bars, seg slide, filter swap, theme fade, reduced motion. Pages live in #m-stage. Checked headless: 1544 route checks (4 sizes x piano/guitar), 0 JS errors, no overflow, no stuck layer; 10 rapid tab taps, dropdowns, sheets, reduced motion OK; 180 tests pass. Skipped: swipe-back, in-place bar growth, popovers (none exist). Deployed 2026-12-02 (sw v64), wrangler version 988242a8-9e28-48fe-9b4c-365392f06b30.
- [x] Phase 8 timer, back button, practice log (timer and log prompt.md, sw v65; the motion prompt is next/already done in Phase 7): clock-icon timer (session.js, own store key, resumes after reload), PP.nav Back on lessons/drills/theory/standards, practice log on Today from events (practice-log.js, shape.reconcile migrates old log + drill history; tests/practice-log.test.mjs). Headless: 96 layout checks (4 sizes x light/dark x both instruments, fab never over tab bar, no overflow, 44px targets) + full flow (start/collapse/pause/end save+discard/time's up/reload/conflict/no-time drill/lesson done/delete/back) 0 JS errors; 186 tests pass. Lessons done before this version have no date and are not listed. Deployed 2026-12-02 (sw v65), wrangler version b59bf73e-226a-4df7-9456-b21958e8e6ec.

## Next actions
Phase 8 done and deployed (sw v65). Phase 7 done and deployed (sw v64). Hand-test motion on a phone and iPad (tab slides, opening a lesson, dropdowns, buttons, start sheet), plus the older list: hand-test on real devices: install on phone/iPad, offline, microphone, export/import, update prompt.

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
- 14 theory topics have no standard that uses them (notes, reading, rhythm, dynamics, intervals, major-scale, triads, inversions, accompaniment, melody, sight-reading, slash-chords, counterpoint, polyrhythm): no obvious tune, left as is.
- Standards with no page on learnjazzstandards.com (no link shown): All of Me, Another You, All the Things You Are, C minor blues. Suggested additions, not added: All Blues, So What, Blue in Green, Confirmation, Donna Lee, A Night in Tunisia, The Girl from Ipanema, 'Round Midnight, Bluesette, My Funny Valentine.
- Adding an app file: add to FILES in sw.js and bump VERSION (tests/pwa.test.mjs enforces).
- Never commit the user's untracked files: .ignore, final-prompt.md, phase1.md, phase2.md, phase3.md, phase4.md, "ui redesign prompt.md", ui-reference/, ui-reference.zip, ui_rework_*.html, ui-check/type/.
- Run tests with `node --test tests/*.test.mjs` (glob form).
- Sequence playback was silent from a901df4 (playSeq used undeclared order/strum/arp/gtr/fl) until the sw v49 fix; tests/audio-silence.test.mjs now renders every lesson, drill, theory and ear item on both instruments and fails if any is silent.

- Phase 4 deployed 2026-12-02 from 8655f2e (sw v48), wrangler version 8374d7c2-25b7-4ae7-9391-5332d3edcba4. Deploy needs `--compatibility-date 2026-11-27`.
- Phase 6 deployed 2026-12-02 from b7177e8 (sw v63), wrangler version 6c8be566-7050-4a73-a2f6-17da2b9f691b.
- Phase 5 deployed 2026-12-02 from e76ca46 (sw v62), wrangler version 3500954b-6dbd-4a93-90e0-dc2bd4a8a1bd. Upload folder = sw.js FILES + sw.js (59 files); new files 404 for about 2 minutes after deploy.
