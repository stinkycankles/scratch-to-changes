---
title: "Count progress by real activity, not by stored keys, because the store pre-fills empty entries"
author: Jace
date: 2026-12-01
branch: master
cost: { minutes: 5, tokens: 189310 }
id: l-821778c6
scope: repo
status: active
src: agent
touches:
  - PROGRESS.md
  - backup.js
  - index.html
  - style.css
  - sync.js
  - tests/backup.test.mjs
  - views.js
---

## Decided
Progress summaries (backup summary, anything "how much have I done") count an item only when it has real activity, e.g. an ear mode with n > 0. Imports merge with the same merge as device sync, labelled "backup", and local settings always win.

## Watch out
The store creates all 9 ear-training modes with n:0 on first load, so counting Object.keys(ear) reported "9 ear-training modes" for a brand-new user. Same risk for any key the store seeds with defaults.

In the code: backup.js summary() filters ear by (n || 0) > 0; covered by an assertion in tests/backup.test.mjs. Import keeps the pre-import state in localStorage key scratchToChanges.preImport for one-step undo.
