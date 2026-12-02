---
title: "Part B of phase 5 was mostly built already, so we audited first and only filled the guitar and drill-count gaps"
author: Jace
date: 2026-12-02
branch: main
cost: { minutes: 4, tokens: 69828 }
id: l-4ac083cb
scope: repo
status: active
src: agent
touches:
  - CONTENT-REVIEW.md
  - PROGRESS.md
  - data-analysis-drills.js
  - data-standards-gtr.js
  - index.html
  - jazz.js
  - sw.js
  - tests/analysis-drills.test.mjs
  - tests/standards.test.mjs
  - analysis.js
---

## Decided
Phase 5 Part B was mostly built already in Round 2 (18 standards, 10 piano analysis drills). We kept all 18 standards instead of cutting to 15, and only filled gaps: guitar exercise texts for every standard, and analysis drills up to 20 per instrument (the cap the user set).

## Tried and ruled out
Writing guitar texts from memory: six of them contradicted the real charts (Tune Up, Satin Doll, Another You, Solar, Cherokee, A Train). Check each against the chart in the data file before writing.

## Watch out
New analysis drills reuse the quiz kinds in analysis.js with narrowed specs, so they add no new questions. Bash heredocs with apostrophes break; use the Write tool.

In the code: data-standards-gtr.js, data-analysis-drills.js, tests/analysis-drills.test.mjs, jazz.js (guitar side shows improvGtr and voicingGtr).
