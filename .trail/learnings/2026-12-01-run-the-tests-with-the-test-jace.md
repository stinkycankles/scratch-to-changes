---
title: "Run the tests with the .test.mjs glob, not the tests folder"
author: Jace
date: 2026-12-01
branch: master
cost: { minutes: 121, tokens: 3945919 }
id: l-7d50aae3
scope: repo
status: active
src: agent
touches:
  - PROGRESS.md
  - audio.js
  - data-drills.js
  - drills.js
  - ear.js
  - index.html
  - notation.js
  - reading.js
  - style.css
  - tests/drills.test.mjs
---

## Decided
- Always run the suite as `node --test tests/*.test.mjs`. The test files set `globalThis.window` before requiring the app scripts, and the scripts need that to attach to `PP`.

## Tried and ruled out
- `node --test tests/` (directory form): on Node 24 it failed as one "tests" test with `Cannot set properties of undefined (setting 'DRILLS')` in data-drills.js. That looks like a data bug but is not one: the app scripts were loaded without the `window` shim.

## Watch out
- Loading an app script straight from `node -e` needs `global.window = global` and `music.js` loaded first, or you get the same misleading error.

In the code: tests/*.test.mjs (window shim at the top), data-drills.js (`PP.DRILLS = D`).
