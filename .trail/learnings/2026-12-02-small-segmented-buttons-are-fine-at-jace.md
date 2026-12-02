---
title: Small segmented buttons are fine at 36px because their hit area is 44px
author: Jace
date: 2026-12-02
branch: main
cost: { minutes: 36, tokens: 745553 }
id: l-7be9add3
scope: repo
status: active
src: agent
touches:
  - CLAUDE.md
  - PROGRESS.md
  - README.md
  - index.html
  - mic-help.js
  - mic-panel.js
  - screens.css
  - sw.js
  - views.js
  - recorder.js
---

## Decided
Leave the segmented-control buttons at 36px tall. Their tap area is already 44px through an invisible extension, so they meet the tap-target rule.

## Tried and ruled out
Forcing the buttons to 44px with a page-level override. It did nothing, and it was never needed. The headless sweep's small-tap check measures the visible box, so it reports these buttons at 36px even though the tappable area is 44px.

## Watch out
When the sweep flags 36px segmented buttons, check the invisible hit-area extension before changing any CSS. Also, the mic module loads before the UI helper file, so mic files must call the element helper lazily.

In the code: components.css `.seg button::after` (inset -4px); mic-panel.js lazy `h` wrapper.
