---
title: Node-tested scripts must not need the DOM or other scripts at load
author: Jace
date: 2026-12-02
branch: main
cost: { minutes: 16, tokens: 259676 }
id: l-589f219f
scope: repo
status: active
src: agent
touches:
  - CLAUDE.md
  - PROGRESS.md
  - README.md
  - screens.css
  - tests/practice-log.test.mjs
  - tests/session.test.mjs
  - views.js
  - audio.js
  - backup.js
  - drills.js
---

## Decided
Scripts that tests load in Node (session.js, backup.js) must not touch document at load time or depend on a script the test does not load. Guard DOM wiring and fall back when PP.shape is missing.
## Tried and ruled out
Calling PP.shape helpers directly from backup.js: broke tests that load backup.js alone.
## Watch out
In the code: session.js wraps its listeners in a DOM check; backup.js cleanEvents falls back to a plain filter without PP.shape. Run node --test tests/*.test.mjs after touching either.
