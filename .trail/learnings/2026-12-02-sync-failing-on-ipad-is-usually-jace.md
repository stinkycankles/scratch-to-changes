---
title: "Sync failing on iPad is usually an empty server address, because the Home Screen app has its own storage"
author: Jace
date: 2026-12-02
branch: main
cost: { minutes: 10, tokens: 415465 }
id: l-322ec9a9
scope: repo
status: active
src: agent
touches:
  - sw.js
  - sync.js
  - views.js
  - CONTENT-REVIEW.md
  - PROGRESS.md
  - data-drills.js
  - data-guitar-drills-2.js
  - data-guitar-drills-3.js
  - data-guitar-drills.js
  - tests/drill-levels.test.mjs
---

## Decided
The sync server address and code are saved per browser container. An iOS Home Screen app does not share localStorage with Safari tabs, so the address must be entered again inside the Home Screen app. The client now gives a distinct plain-language message for each failure, since Safari reports every failed fetch as the same TypeError.

## Tried and ruled out
CORS (Worker allows *), code normalisation (client strips to a-z2-7, 26 chars, matches the Worker) and the service worker (cross-origin requests bypass it) were checked and are not the cause.

## Watch out
sync.js is cached first by the service worker, so a Home Screen app runs the old script until fully closed and reopened. Bump VERSION in sw.js when sync.js changes.

In the code: sync.js (checkUrl, codeMsg, netMsg, statusMsg), views.js syncPanel, sync-server/worker.js.
