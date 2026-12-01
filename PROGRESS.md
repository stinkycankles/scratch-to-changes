# PROGRESS

Read this and CLAUDE.md before doing anything. Resume from "Next actions"; do not redo finished items.
Marks: `[ ]` not started, `[~]` in progress, `[x]` done and verified.
PROGRESS.md is not an app file and never goes in the service worker precache.

## Checklist: the 7 phases

### Phase 0: UI redesign and instrument structure (prompt: "ui redesign prompt.md")
- [x] Set-up: PROGRESS.md phases, CLAUDE.md rules, CONTENT-REVIEW.md
- [x] 1 Design system
  - [x] 1a Tokens (light/dark, accent, ink, line, line-strong, selected), type scale, spacing, radii
  - [x] 1b Shared components: app bar + switch, rail, bottom tabs, card, list row, pill, chip, buttons, segmented, dropdown + expand/collapse all, sheet, empty state
  - [x] 1c Inline SVG icon helper; focus rings, labels on icon buttons, safe areas
- [x] 2 Responsive layouts: phone tabs + More, slim rail 700-1100, labelled rail 1100+, no page scroll sideways 320-1600, new routes
- [x] 3 Restyle every screen
  - [x] 3a Today, Course, Theory, Keyboard, Settings, Recordings, Read (screens.css; legacy classes mapped to tokens; sw v6)
  - [x] 3b Lesson in the reference layout (chunks, Play/Start, dropdowns, checklist), ids and progress kept
  - [x] 3c Ear (8 modes), Jazz Lab (band, voicings, improv, motif, lead sheet, standards), widgets
- [x] 4 Home picker and instruments
  - [x] 4a Store: per-instrument namespaces, migration of the old save into piano, tested with an old-format copy
  - [x] 4b Picker (Last used), Guitar/Piano switch, per-instrument nav, Coming soon pages (comingsoon.js), Today contents (Drills spot is a Phase 2 placeholder), recordings tagged per instrument
- [x] 5 Time tracking: PP.session (session.js), start sheet (stopwatch/timer/none, last choice in pref.sessionMode/sessionMins), session screen, timestamp timing (tests/session.test.mjs), manual minutes field removed from drills. Log shape unchanged ({date: minutes}), so no migration needed; new pref keys read with defaults. Fixed old style.css .sheet grid squeezing dialog.sheet. sw v11
- [x] 6 Verify: headless sweep of every route at 390x844, 820x1180, 1180x820 and 1440x900, light and dark: no JS errors, no sideways scroll. Tap targets under 44px fixed (screens.css sweep block; seg buttons keep the reference's 36px with a 44px hit area). ui-check/ screenshots, README and CLAUDE.md updated. sw v12

### Phase 1: content fixes
- [x] Done (2026-12-01, sw v15)
  - [x] a/i/j scaleFor: whole-half diminished scale for dim7 (half-whole kept for 7b9/7#9); maj7 Ionian on the tonic, Lydian elsewhere when a key is known (no key: Ionian); bII7 to I gets Lydian dominant; sus gets Mixolydian. Callers (analysis, jazz, ear) pass key context.
  - [x] Lessons b, c, d, g, h, l, m: 1.1 black keys have two names; 2.4 Ode to Joy LH C C C G; 4.3 legato pedal lift on the new chord; 4.4 ballad arpeggio text matches play; 4.5 Petzold; 6.2 Charleston 1.5 + 0.5; 7.1 scale clashes, land on chord tones
  - [x] Theory e, f, k, n and lesson 8.3: Intervals augmented/diminished wording and major-scale method example; Substitution related ii (Em7 A7), ii7 to iiø7 mode mixture, backdoor ♭VII7; rhythm changes bridge III7 VI7 II7 V7
  - [x] tests/content-check.js (17 checks, also run by tests/content-check.test.mjs)
  - [x] Sweep (237 routes at 390px: 0 JS errors, no sideways scroll), sw v15, docs

### Phase 2: drills and lessons
- [ ] Not started

### Phase 3: notation, tab and guitar
- [ ] Not started

### Phase 4: microphone and recording
- [ ] Not started

### Phase 5: theory expansion, jazz standards, analysis drills
- [ ] Not started

### Phase 6: export/import, PWA, final verification
- [ ] Not started

## Current step
Phase 1 done. Phase 2 not started.

## Last completed
Phase 1, content fixes a to n with tests/content-check.js, sw v15 (2026-12-01, committed, pushed and deployed).

## Decisions made
- Phase 0: the piano Drills tab shows the "Coming soon" page the prompt asks for, with a link to the existing 84-drill library kept at #drills-all; #drill-<id> routes, lesson Practice links and drill stats keep working. Phase 2 replaces this.
- Phase 0: the existing sync-code backend stays as it is for now (the new rule says no sync in this version); see Open questions.
- Sync uses a sync code and a tiny backend (`sync-server/`), chosen by the user as the simplest option and confirmed again in step 10b (option 1, automatic sync). Only `PP.store` state is synced.
- Mic pitch detection: YIN. Rhythm check: onset by loudness (simplest). User's choices.
- Augmented chords voice as dominant 7#5 (C+ = E G# Bb D), because a plain triad had no rootless voicing; user said "Yes, fix it".
- Recordings stay on the device (IndexedDB) and are never uploaded or synced. Rule from the user: never store or upload audio without telling them.
- Standing rules from the user: no dependencies without approval; keep light and dark themes working; spell notes correctly (Bb not A#); propose the simplest option first and ask before choosing; report what changed after each step; commit after each step.
- Round 2 rules from the user: no tests/quizzes/gating, nothing locked; mic not MIDI; must work offline and install as a PWA; depth over breadth; no copyrighted melodies or lyrics; no deploy/publish/accounts without asking; every new file goes in the SW precache.
- Mic answers use the steadied `fr.stable` note (not raw `midi`); play-along uses `PP.mic.Follower` and highlights staff notes as they are matched.
- Notation: keep extending our own SVG engraver (no VexFlow), since the user prefers that and round 1 already has notation.js.
- PROGRESS.md is not an app file and must never go in a service worker precache list.
- Hosting: an assets-only Cloudflare Worker named scratches-to-changes at https://scratches-to-changes.jacewong12.workers.dev (first uploaded by the user from the dashboard). Source: public repo https://github.com/stinkycankles/scratch-to-changes, branch main (origin). Upload only the app files (root .html/.css/.js, manifest.webmanifest, icons/, fonts/), never the whole repo, which would publish .git, notes and sync-server/.wrangler. The sync Worker allows any origin, so the hosted site syncs with no Worker change.

## Open questions for me
- The new rule says "no accounts, backend or sync in this version", but sync (sync code + Cloudflare Worker) already shipped at your request in Round 2. I left it working and untouched. Remove it in Phase 6, or keep it?
- The prompt asks for a "Coming soon" piano Drills tab while 84 drills already exist. I kept the library reachable from that page (see Decisions). Say if you want it hidden completely.

## Known issues
- When adding an app file, add it to FILES in sw.js and bump VERSION; tests/pwa.test.mjs fails otherwise.
- Untracked `.ignore` in the repo root is the user's; never commit it.

## Files added or changed
- Phase 0 set-up: PROGRESS.md, CLAUDE.md, CONTENT-REVIEW.md (new).
- Phase 0 steps 1-6: shell.js, shape.js, icons.js, comingsoon.js, session.js, components.css, layout.css, screens.css, ui-check/ (new); index.html, style.css, ui.js, views.js, ear.js, jazz.js, drills.js, recorder.js, sync.js, backup.js, sw.js, tests/migration.test.mjs, tests/session.test.mjs, README.md, CLAUDE.md.
- Round 1 touched: index.html, music.js, audio.js, notation.js, mic.js, recorder.js, sync.js, views.js, ui.js, main.js, style.css, data-lessons.js, sync-server/*, tests/*.
- This setup: PROGRESS.md (new), CLAUDE.md (rules added).
- Round 2: data-drills.js, drills.js (step 1-3); reading.js (step 4, new); mic.js, views.js, ear.js, reading.js, drills.js, style.css (step 5); recorder.js, views.js, drills.js, style.css, tests/recorder.test.mjs (step 6); data-theory.js (step 7); data-standards.js (new), jazz.js, views.js, style.css, index.html, tests/standards.test.mjs (step 8); analysis.js (new), drills.js, data-drills.js, index.html, style.css, tests/analysis.test.mjs (step 9); backup.js (new), sync.js, views.js, index.html, style.css, tests/backup.test.mjs (step 10a); sync.js, views.js, sync-server/README.md (step 10b); `.trail/` (trail index and learnings); manifest.webmanifest, icons/, sw.js, pwa.js, tests/pwa.test.mjs (new), index.html, style.css, views.js (step 11); fonts/ (new), style.css, index.html, sw.js, tests/pwa.test.mjs (step 11c).
- Typography (sw v14): fonts/Inter-Variable.woff2 (new; Bricolage and Plex Sans removed, Plex Mono kept for note labels), style.css, components.css, layout.css, screens.css, sw.js, CLAUDE.md.
- Step 12: tests/content.test.mjs (new), data-theory.js, ui.js, sw.js, README.md, CLAUDE.md, PROGRESS.md.

## Next actions
Start Phase 2. The two Open questions above still need answers.
Release notes (deploy only with the user's yes):
To release an update: bump VERSION in sw.js, run the copy command below, then deploy the stc-upload folder, either by dashboard upload or (only with the user's yes) from any folder outside the repo: npx --yes wrangler@4.169.1 deploy --name scratches-to-changes --assets "$USERPROFILE/Desktop/stc-upload" --compatibility-date 2026-12-01. Cloudflare's edge may serve the old sw.js for a minute after a deploy.
Copy command (PowerShell, from the repo folder): $d="$HOME\Desktop\stc-upload"; Remove-Item $d -Recurse -Force -EA 0; New-Item -ItemType Directory $d | Out-Null; Copy-Item *.html,*.css,*.js,manifest.webmanifest $d -Exclude ui_rework_all_devices_side_by_side_fixed.html; Copy-Item icons,fonts $d -Recurse
Dev notes: serve with `python -m http.server 8000`; run tests with `node --test tests/*.test.mjs`; rerun the Phase 1 content fixes with `node tests/content-check.js`; the local sync dev server is `node sync-server/dev-server.mjs 8787`.

## History: Rounds 1 and 2 checklist (all done)

### Round 1: the original 6-step prompt (all done)
- [x] 1 Setup (ad4eae1)
- [x] 2 Sync: optional progress sync via sync code and a tiny backend (210ea96)
- [x] 3 Notation: staff notation for lesson exercises and the lead sheet (a029ab1)
- [x] 4 Mic: Melody Echo by ear (YIN pitch), tuner, rhythm check by loudness onsets (9a916d2)
- [x] 5 Recordings: on-device practice takes per lesson, IndexedDB, never synced (34901aa)
- [x] 6 Tests: Node tests for music.js, lessons, mic, recorder, sync (6070ee3)
- [x] Fix: augmented chords voice as a dominant 7#5 (368d421)
- [x] Lesson 1.1 "Back down" exercise, chromatic scale in flats (c1742fb)

### Round 2: the 12-step "Big update" plan
- [x] 1 Drill system
  - [x] 1a data-drills.js (PP.DRILLS) schema: id, title, level, skill, minutes, instructions, check, targets, play, band, lessonIds
  - [x] 1b drills.js runner: instructions, metronome, play example, timer, bpm stepper, "Log this drill"
  - [x] 1c Logging: practice log entry (date, minutes, bpm) + per-drill stats (times, last, best bpm); store migration
  - [x] 1d 80+ drills, all levels and skills, beginner technique strong in stages 1-2 (batches of 10, recorded below)
- [x] 2 Drills attached to lessons
  - [x] 2a "Practice" section at the bottom of every lesson
  - [x] 2b Honest times: reading time and practice time shown separately; lesson 1.1 gets real practice
- [x] 3 Drill library tab
  - [x] 3a #drills and #drill-<id> routes, nav entry
  - [x] 3b Level + skill filters (combinable), grouped sections, search, cards with done N / last done
  - [x] 3c Random drill button; "Drills for today" on Today
- [x] 4 Notation and staff reading
  - [x] 4a Renderer (notation.js, own SVG engraver): treble, bass, grand staff, ledger lines, accidentals, key/time signatures, rests, beams, ties, chords
  - [x] 4b Use the renderer in lessons, lead sheet builder, voicing lab (grand staff), drills; highlight notes as they sound
  - [x] 4c Note reader (levels, keyboard/computer keys/mic answers, weak notes recur)
  - [x] 4d Interval reader, chord reader, rhythm reader (tap back)
  - [x] 4e Reading drills in library + links from lessons; reading stats in store
- [x] 5 Microphone (builds on round-1 mic.js)
  - [x] 5a Permission flow, HTTPS/localhost message, EC/NS/AGC off
  - [x] 5b Monophonic YIN with stability filter, octave sanity check, live note display
  - [x] 5c Chroma chord detection with disclaimer, fallback to one-at-a-time
  - [x] 5d Use in play-this-note/scale drills, note reader, echo ear training, play-along check with staff highlights
  - [x] 5e Offline, graceful with no mic; honest accuracy notes (acoustic / digital / phone)
- [x] 6 Recording (builds on round-1 recorder.js)
  - [x] 6a MediaRecorder, optional band mix-in (audio.js `mix()` routed into the recording stream)
  - [x] 6b IndexedDB with date, drill/lesson, bpm, note; Recordings list: play, rename, delete, storage used
  - [x] 6c Compare view: reference then take
  - [x] 6d Export recordings (one by one if large)
- [x] 7 Theory expansion to ~35 topics, 600-1000 words each (batches of 5)
  - [x] 7a Deepen the existing 14 (batch 1: notes, reading, rhythm, intervals, major-scale; batch 2: minor-scales, triads, diatonic, seventh-chords, ii-v-i; batch 3: modes, extensions, substitution, forms; all 609-821 words)
  - [x] 7b Add the 21 new topics
    - [x] Batch 1: dynamics, pentatonic-blues, inversions, function, cadences (866-984 words)
    - [x] Batch 2: modulation, accompaniment, melody, sight-reading, swing (975-989 words, trimmed)
    - [x] Batch 3: voicings, comping, guide-tones, bebop, symmetric (967-985 words, trimmed)
    - [x] Batch 4: altered, secondary, borrowed, upper-structures, jazz-blues, tune-analysis (widget roots as note names)
  - [x] 7c Checked written exercises + links to lessons, drills, tunes
- [x] 8 Jazz standards: 18 tunes (6 easy, 6 medium, 6 hard), chord progressions only, analysis + improv + voicing exercise each; Standards tab, band and lead-sheet loading, theory Related links
- [x] 9 Analysis drills (skill: analysis), checked by the engine with explanations (fretboard part skipped: piano-only app)
- [x] 10 Sync, export, import
  - [x] 10a Settings: versioned JSON export/import with safe merge
  - [x] 10b Cross-device sync: user chose option 1 (keep the sync-code backend, automatic sync). Tested end to end on the local dev server. Worker deployed 2026-12-01 with the user's yes to https://scratch-to-changes-sync.jacewong12.workers.dev (KV namespace SYNC, id in sync-server/wrangler.toml). Live test from the app: create, auto-upload, delete server copy all passed
- [x] 11 PWA
  - [x] 11a manifest.webmanifest + icons 192/512/maskable 512 (PNG generated locally)
  - [x] 11b sw.js versioned precache, cache-first, update prompt, relative URLs
  - [x] 11c Self-hosted Latin woff2 fonts in fonts/ with system fallback
  - [x] 11d iOS/Android meta, safe areas, install hint, audio-tap + silent-switch note
  - [x] 11e storage.persist() after first log/lesson + "Saved on this device"
  - [x] 11f Offline indicator
  - [x] 11g Hosting recommendation (no deploy without asking): the user deployed it to Cloudflare Pages by direct upload
- [x] 12 Final verification: routes, errors, 390px overflow, play strings, answer keys, logging, migration, SW, offline, installability; then README + CLAUDE.md + report

Per-step check (every step): headless browser, visit every route, no JS errors, no horizontal overflow at 390px.

### Drill batches written
- Batch 1-4: beginner/intermediate technique, scales, arpeggios, chords, reading, rhythm, intervals (stages 1-4)
- Batch 5: ear training and touch (stages 2-5)
- Batch 6: jazz chords, voicings, swing (stages 5-6)
- Batch 7: improvisation (stage 7)
- Batch 8: advanced voicings, composition, analysis (stages 6-8)
- Batch 9: reading trainers (note, chord, interval, rhythm readers)
Total: 84 drills, tests in tests/drills.test.mjs pass.

## History: Rounds 1 and 2 step log
- 2026-12-01 Typography (sw v14): self-hosted Inter variable font (100-900, swap), Inter stack on all text and form controls, type tokens (title 28/700, card 20/600, numbers 32-48/700 tabular, body 16/400 lh 1.5, captions 13-14/500, buttons 16/600, nav 12/500). Checked pick, Today, Course, Lesson, Drills at 390x844 light and dark: no overflow, no JS errors (ui-check/type/). Deployed 2026-12-01 (version 0efe9a20); live sw.js reports v14 and the Inter font serves 200.
- 2026-12-01 Phase 1 (sw v15): pushed main (bcb89d5..936fb08) and deployed (version e6b32527). Live sw.js reports v15, data-theory.js and data-lessons.js serve the Phase 1 fixes, PROGRESS.md, phase1.md and the ui_rework html return 404.
Phase 0 (v12) deployed 2026-12-01 with the user's yes: wrangler version 4916ec23, 19 files uploaded (21 unchanged); live sw.js reports v12; session.js, shape.js and shell.js 404ed for about a minute (edge lag), then returned 200 with the local sizes; PROGRESS.md and ui-check/ return 404. Pushed 2026-12-01 to the new public GitHub repo stinkycankles/scratch-to-changes (branch renamed master to main).
sw v13 (2026-12-01, deployed: version dc3bad93; live sw.js says v13, manifest start_url ./): fixes the phone error "Response served by service worker has redirections". Cloudflare redirects /index.html to / (307), v12 precached that redirected response, and Safari refuses it for a page load. sw.js now fetches each file itself and stores a clean copy of any redirected response (also on the fetch path); the manifest start_url is now ./; a phone still holding stc-v12 takes over at once instead of waiting for Reload. Tests 112/112; headless check: stc-v13 caches 40 files, 0 redirected, page controlled, no JS errors.
v3 deployed 2026-12-01 with the user's yes: wrangler version bbaa8e21, 3 changed files uploaded (sw.js, ui.js, data-theory.js); live sw.js reports v3; PROGRESS.md and the untracked UI-redesign html return 404.
Step 12 (2026-12-01): final verification. tests/content.test.mjs (new) checks every theory exercise and answer key against the music engine; one question reworded (D7 is the V7 of G, not a pivot). ui.js store hardened: normalize() resets any non-object section, so junk or unparseable saves load as defaults. sw.js VERSION v3. Headless Chrome at 390px: 214 routes (nav plus every in-app link), no JS errors, no overflow, dark theme fine; drill logging writes the log; 7 junk/old saves load cleanly; SW controls the page with 32 files cached (= FILES, no PROGRESS/README/tests); manifest and installability report no errors; offline reload renders routes with fonts. README and CLAUDE.md rewritten for round 2. 99 Node tests pass. Deployed as v3 (see above).
Step 11c deployed 2026-12-01 at the user's request with wrangler: 32 files, version 358e00d9; the live sw.js is v2 and the fonts are served.
Step 11c: the user chose to download the fonts. 4 Latin woff2 files from fonts.gstatic.com (152 KB; Bricolage Grotesque and IBM Plex Sans are variable, one file each; Plex Mono 400 and 500) in fonts/, with @font-face at the top of style.css and the same unicode-range Google uses. Google Fonts links removed from index.html. sw.js VERSION v2 with the fonts precached; tests/pwa.test.mjs checks fonts/ is precached and no Google Fonts URL remains. Headless Chrome: 18 routes at 390px, no errors, 32 files cached, fonts load offline, zero Google requests.
Step 11 (except 11c): manifest.webmanifest and icons/ (192, 512, maskable 512, apple-touch 180, drawn by a local Node PNG encoder); sw.js (cache stc-v1, every app file precached, cache-first, old caches deleted on activate, waits for the user before skipWaiting); pwa.js (PP.pwa: registers on https/localhost, "Update available" prompt with Reload/Later, offline notice, one-time install hint for iOS and Chromium, storage.persist() after the first completed lesson or logged practice); iOS/Android meta tags and safe-area padding; Home and Settings show "Saved on this device" when persisted, Settings reminds to Export and adds phone tips (tap for sound, iPhone ringer switch). tests/pwa.test.mjs checks the precache list against index.html and the folder and keeps PROGRESS.md out. Headless Chrome check: 18 routes at 390px, no JS errors, no overflow, 28 files cached, reload while offline works. Until 11c, offline falls back to the system fonts in the CSS stacks (the SW skips cross-origin font requests).
Step 10b: kept the sync-code backend (user's option 1). Fixed a race in sync.js pull(): an edit made while the GET was in flight was overwritten by the server copy; now it merges when editTick changed and replaces only when nothing was edited. Sync panel opens when sync is on. README points to Settings. Browser-tested on the dev server (port 8788): create, join with merge, auto upload after edit (~4 s), 409 conflict merge, pull of a remote un-mark, edit during a slow GET kept, offline message and recovery, Delete server copy (two clicks, local progress kept), Turn off (server copy kept), every route at 390px with no errors.
Step 10a: backup.js (PP.backup): versioned export file (app, format 1, exportedAt, data), read() with format migration (format 0 = raw store), clean() drops unknown keys and bad types, import merges with PP.sync.merge (from 'backup' labels notes) and keeps the pre-import state for one-step undo (localStorage scratchToChanges.preImport). New #settings page (nav: Settings): Back up panel with summary, last-backup date and a reminder, Import panel with preview before merge, sync panel moved here, Start over. Home shows a 'saved in this browser only' line linking to Settings. tests/backup.test.mjs. Browser check done: every route at 390px, no errors, import/undo flow, dark theme.
Step 9: analysis.js (PP.analysis) generates questions the engine answers and explains: roman, iiv (ii-V-I spotting in PP.STANDARDS charts, unresolved ii-Vs excluded), transpose (typed, spelling checked), spell (typed, wrong letters rejected with a spelling note), staff, ear, mode, chordscale, form. drills.js shows a quiz panel for any drill with a `quiz` field. 8 new analysis drills (Batch 10) plus quizzes on the 2 existing ones. tests/analysis.test.mjs (300 questions per kind). Browser check not done this step (the preview pane refused localhost); engine and syntax checked in Node.
Step 8: data-standards.js (PP.STANDARDS, 18 tunes, chords only, each with form, key, sections, analysis, improv, voicing, tip, theory links). Jazz Lab Standards tab (#jazz-standards, #jazz-std-<id>) with chart and Roman numerals (minor tunes read from the relative major); standards load into the band in their own key and into the lead sheet with title and tempo; chartFor now transposes from each progression's own key. Theory Related panels list the tunes. Fixed long select names overflowing at 390px. tests/standards.test.mjs.
Step 7c: 3 checked written exercises per theory topic (normAnswer: case, flat/sharp words and symbols, spacing ignored) plus a Related box linking lessons and drills; tune links wait for step 8.
Step 7b: 21 new theory topics added (35 total, 600-1000 words each); widget roots must be note-name strings.
Step 7a: all 14 existing theory topics rewritten to 600-1000 words (concepts, worked example, common mistakes, practice); every widget, table and preset kept.
Step 6: recording panel on every lesson and drill (optional band mix-in, bpm, title and note per take), #recordings page grouped by source with storage used, compare (reference then take), per-take download with descriptive file names, 10-minute cap and large-file warning; takes stay on the device. Old takes read via `withDefaults`, no DB upgrade.
Step 5: mic permission flow (secure-context message, EC/NS/AGC off), steadied `stable` note (majority vote + octave fold), chroma chords with disclaimer, play-along check under every staff (lessons, drills), note reader and echo use the steadied note, honest accuracy note.
Step 4: engraver extensions, reading.js with note/interval/chord/rhythm readers at #read and #read-*, reading stats in store (`reading` key), reading drills + links.
Steps 2-3 (e1db70a): Practice section on every lesson, honest times, drill library, Drills for today. Step 1 drill system before that (2254869).
