---
title: "The source repo is public on GitHub, so anything committed is published"
author: Jace
date: 2026-12-01
branch: main
cost: { minutes: 6, tokens: 45840 }
id: l-d6ade313
scope: repo
status: active
src: agent
touches:
  - PROGRESS.md
  - sync-server/wrangler.toml
---

## Decided
The repo lives on GitHub as a public repo (stinkycankles/scratch-to-changes, branch main). The user chose Public. Every commit pushed there can be read by anyone.

## Tried and ruled out
- Private repo: the user picked public.
- Making the repo by hand on github.com: the user chose to install the GitHub CLI instead, so the repo was created with `gh repo create --public --source . --push`.

## Watch out
- Never commit secrets, .env files or the user's own working notes. The untracked notes, prompts and ui-reference files stay local on purpose.
- The default branch is main. The old local master branch was renamed before the first push.

In the code: remote origin = https://github.com/stinkycankles/scratch-to-changes.git; sync-server/wrangler.toml holds only a KV namespace id, which is not secret.
