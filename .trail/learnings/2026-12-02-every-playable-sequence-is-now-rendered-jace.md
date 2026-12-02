---
title: "Every playable sequence is now rendered on both instruments by a test, because one undeclared variable once silenced all playback"
author: Jace
date: 2026-12-02
branch: main
cost: { minutes: 2, tokens: 82995 }
id: l-235debb0
scope: repo
status: active
src: agent
touches:
  - PROGRESS.md
  - audio.js
  - sw.js
  - tests/audio-silence.cjs
  - tests/audio-silence.test.mjs
---

## Decided
Guard sequence playback with a test that plays every lesson, drill, theory and ear item on piano and guitar and fails if any throws or starts no sound. Single piano keys bypass the sequence player, so a break there looks like "only sequences are dead".

## Tried and ruled out
The mic code (Phase 4) was suspected of closing or suspending the shared AudioContext. It does not: only the audio engine creates a context and nothing closes or suspends it.

## Watch out
The check uses a mock audio context that counts started voices. It catches throws and scheduling nothing, not sounds that start but render as silence.

In the code:
- Cause: playSeq used undeclared order/strum/arp/gtr/fl from a901df4 until b294fc1.
- Test: node --test tests/audio-silence.test.mjs (helper tests/audio-silence.cjs [root] runs against any checkout).
