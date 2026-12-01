---
title: Files added in a deploy can 404 for about a minute; recheck before treating it as a failed upload
author: Jace
date: 2026-12-01
branch: master
cost: { minutes: 49, tokens: 1701017 }
id: l-ace3bc91
scope: repo
status: active
src: agent
touches:
  - PROGRESS.md
  - CLAUDE.md
  - README.md
  - screens.css
  - sw.js
  - ui-check/drills-1440-dark.png
  - ui-check/drills-1440-light.png
  - ui-check/drills-390-dark.png
  - ui-check/drills-390-light.png
  - ui-check/drills-820-dark.png
---

## Watch out
Right after a Cloudflare deploy, files that are new to the site (not just changed) can return 404 at the edge for about a minute, even though wrangler listed them as uploaded. The new index.html is already served and loads them, so the site looks broken for that minute. Files that already existed were fine at once.

## Decided
Recheck the new files after a minute and compare each live size with the local file before calling the deploy good or bad. Don't redeploy just because of the first 404s.

In the code: the live check fetches each new file from https://scratches-to-changes.jacewong12.workers.dev/<file>. For the version, grep sw.js for "const VERSION", because a plain "VERSION" also matches a comment.
