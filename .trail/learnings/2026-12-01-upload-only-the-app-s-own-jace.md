---
title: "Upload only the app's own files: the html wildcard also grabs stray design files in the repo root"
author: Jace
date: 2026-12-01
branch: master
cost: { minutes: 8, tokens: 203823 }
id: l-c1d9b3f7
scope: repo
status: active
src: agent
touches:
  - PROGRESS.md
  - CLAUDE.md
  - README.md
  - data-theory.js
  - sw.js
  - tests/content.test.mjs
  - ui.js
---

## Decided
The release copy step keeps its *.html wildcard but excludes the untracked redesign mock-up, so only the app shell gets published. After a deploy, check the live site for the new sw VERSION and confirm private files return 404.

## Watch out
- Any loose .html in the repo root (mock-ups, exports) is picked up by *.html and would go public. Check the upload folder holds exactly the FILES list from sw.js (32 files) before deploying.
- A plain curl of a live file right after a deploy can return a stale copy from Cloudflare's edge. Re-fetch (e.g. with --compressed) before deciding the deploy failed.

In the code: PROGRESS.md "Copy command" now has -Exclude ui_rework_all_devices_side_by_side_fixed.html; deploy with npx --yes wrangler@4.169.1 deploy --name scratches-to-changes --assets "$USERPROFILE/Desktop/stc-upload" from outside the repo.
