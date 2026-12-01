---
title: Sync pull merges instead of replacing when progress was edited while the download ran
author: Jace
date: 2026-12-01
branch: master
cost: { minutes: 3, tokens: 96563 }
id: l-7b826925
scope: repo
status: active
src: agent
touches:
  - sync.js
  - views.js
---

## Decided
When a pull gets a newer server copy, it replaces local progress only if nothing was edited since the request started. If something was edited meanwhile, it merges the server copy with local progress instead. Replacing is still the normal path because it is how an un-mark (lesson un-done) on another device carries over; a merge is a union and would bring the un-marked item back.

## Watch out
Before this, an edit made during an in-flight GET was silently lost: the server copy overwrote it and the dirty flag then pushed the overwritten state. It only shows on slow networks, so test it by delaying fetch.

In the code: sync.js pull() records `const tick = editTick` before `req('GET')`, then `PP.store.replace(editTick === tick ? j.data : merge(PP.store.s, j.data))`. cfg.dirty is already set by onSave, so syncNow pushes the merged result.
