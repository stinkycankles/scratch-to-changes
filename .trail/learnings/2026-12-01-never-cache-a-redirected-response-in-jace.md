---
title: "Never cache a redirected response in the service worker: the host redirects index.html"
author: Jace
date: 2026-12-01
branch: main
cost: { minutes: 2, tokens: 55486 }
id: l-1db1d115
scope: repo
status: active
src: agent
touches:
  - sw.js
  - index.html
  - tests/pwa.test.mjs
---

## Decided
The service worker fetches each precache file itself and stores a clean copy (new Response from the body) when the response was redirected, and does the same for cache hits and network responses it serves. The manifest start_url is ./ rather than ./index.html.

## Tried and ruled out
cache.addAll(FILES): it stores redirected responses as they are. Cloudflare's assets host sends /index.html (and /index) to / with a 307, so the cached index.html was a redirected response, and Safari then refuses the page with "Response served by service worker has redirections". Local python http.server does not redirect, so this only shows up on the live site.

## Watch out
An installed app stuck on the broken v12 cannot show the Reload bar, so v13's install calls skipWaiting only when the stc-v12 cache exists. Any new host or path that redirects needs the same cleaning; check with curl -I on the live URL.

In the code: sw.js clean(), the install handler, manifest.webmanifest start_url, tests/pwa.test.mjs redirect test.
