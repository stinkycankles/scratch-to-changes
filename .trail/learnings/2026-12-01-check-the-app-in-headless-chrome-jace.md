---
title: Check the app in headless Chrome when the built-in browser pane refuses localhost
author: Jace
date: 2026-12-01
branch: master
cost: { minutes: 6, tokens: 154068 }
id: l-2f1ae0c2
scope: repo
status: active
src: agent
touches:
  - PROGRESS.md
  - icons/apple-touch-icon.png
  - icons/icon-192.png
  - icons/icon-512.png
  - icons/icon-maskable-512.png
  - index.html
  - manifest.webmanifest
  - pwa.js
  - style.css
  - sw.js
---

## Decided
Browser checks (every route at 390px, JS errors, service worker, offline) run in headless Chrome driven over the DevTools protocol from a small Node script. Node 24 has a global WebSocket, so this needs no dependencies.

## Tried and ruled out
The built-in browser pane refused http://localhost (it showed "Policy check in progress", then the navigation was "denied or failed") in steps 9 and 11, so it can't be relied on for these checks.

## Watch out
The preview server can stop between turns. Check that the port answers before blaming the app: a dead server shows up as "PP is not defined".
The service worker controls the page only from the second load, so reload once before testing offline.

In the code:
- Chrome: C:/Program Files/Google/Chrome/Application/chrome.exe --headless=new --remote-debugging-port=9333 --user-data-dir=<temp dir>
- Viewport: Emulation.setDeviceMetricsOverride with width 390 and mobile true
- Offline: Network.emulateNetworkConditions with offline true, then Page.reload
- Overflow: document.documentElement.scrollWidth must be 390 or less
- Routes: PP.NAV, plus the in-app #links on each page
