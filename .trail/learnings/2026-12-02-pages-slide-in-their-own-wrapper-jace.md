---
title: "Pages slide in their own wrapper with a still copy of the leaving page, because the app re-renders the view in place"
author: Jace
date: 2026-12-02
branch: main
cost: { minutes: 19, tokens: 306108 }
id: l-4becc890
scope: repo
status: active
src: agent
touches:
  - CLAUDE.md
  - PROGRESS.md
  - README.md
  - index.html
  - levels.js
  - motion.css
  - motion.js
  - pwa.js
  - recorder.js
  - screens.css
---

## Decided
Every route change clears and redraws the one page element, so there is no old page to animate out. Motion keeps a cloned, inert copy of the leaving page (a "ghost") fixed over the content area, and slides it against the live page. Pages slide inside a new wrapper so sideways overflow is clipped without touching layout. Dialog show and close are wrapped globally so every dialog animates without editing call sites. The browser confirm box was replaced by an in-app one because the native one cannot animate.
In the code: motion.js (PP.render hook, makeGhost, slideIn, dialog wrappers, PP.confirm), motion.css, index.html wrapper `#m-stage`.

## Tried and ruled out
Naming the wrapper `.stage`: style.css already uses that class for an old widget, so the content area suddenly got a border, padding and a card background. Moving the ghost box itself (not an inner layer) during slides: it slid over the side rail. Both fixed by renaming to `m-stage` and animating an inner layer inside a static clipping box.

## Watch out
Headless checks must bypass the service worker, or an old cached motion.js gets tested. A seg control built while hidden (picker hides the app bar) measures 0 wide, so it needs a ResizeObserver to place its highlight. Pressing, sliding and dropdown code assume reduced motion is checked at call time, not load time.
