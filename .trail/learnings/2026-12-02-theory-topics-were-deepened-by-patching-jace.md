---
title: "Theory topics were deepened by patching, not rewriting, because 35 already existed"
author: Jace
date: 2026-12-02
branch: main
cost: { minutes: 16, tokens: 288354 }
id: l-a80cfe9d
scope: repo
status: active
src: agent
touches:
  - CLAUDE.md
  - CONTENT-REVIEW.md
  - PROGRESS.md
  - README.md
  - data-theory-new.js
  - index.html
  - shell.js
  - sources.js
  - sw.js
  - tests/theory-new.test.mjs
---

## Decided
The phase prompt assumed 14 theory topics, but 35 already existed. We changed the page renderer to show the first three sections open and put the rest in dropdowns, and added depth through a patch file keyed by topic id. New topics go in their own file. Existing ids stay, so saved progress still works.

## Tried and ruled out
Cross-checking against Open Music Theory and the Maricopa jazz book: both returned 403 to automated requests, so no line-by-line check was made. This is stated on the Sources page and in the content review file.

## Watch out
Shell heredocs containing apostrophes or curly quotes broke the Bash tool here. Use the file tools for data files. Every added exercise answer must also be added to the engine-check tests.

In the code: data-theory-deeper.js, data-theory-new.js, tests/theory-deeper.test.mjs, tests/theory-new.test.mjs, views.js theoryTopic.
