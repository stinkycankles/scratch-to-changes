---
title: "Clear the service worker and cache before headless UI sweeps, or guitar routes look unbuilt"
author: Jace
date: 2026-12-01
branch: main
cost: { minutes: 76, tokens: 1780038 }
id: l-fc27abb8
scope: repo
status: active
src: agent
touches:
  - PROGRESS.md
  - sw.js
  - ui.js
  - audio.js
  - comingsoon.js
  - components.css
  - index.html
  - jazz-gtr.js
  - jazz.js
  - reading-gtr.js
---

## Decided
Headless UI sweeps must disable the network cache and unregister the service worker first.

## Tried and ruled out
Sweeping with the default profile: the old service worker cache served stale files, so guitar routes showed Coming soon and looked like real bugs.

## Watch out
Bump the sw VERSION and clear caches before trusting a sweep. A separate real bug was an undeclared variable (gv) in band comping in the audio code, which only threw at runtime.

In the code: sw.js VERSION and FILES; audio.js band comping.
