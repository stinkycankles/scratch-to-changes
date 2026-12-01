# Sync server (optional)

Scratch to Changes works fully offline. This tiny server is only needed if you want
your progress on more than one device. It is a Cloudflare Worker with one KV namespace,
no dependencies. The free plan is plenty for one person.

## What is stored

Only the progress object: lessons done, checklists, practice notes, ear-training scores,
practice log, the lead sheet, and preferences. **Recordings and audio are never sent.**

Each sync code is 26 random characters (about 130 bits), made in your browser. The code
is the only key: anyone who has it can read and replace that progress. Keep it private.

## Deploy (Cloudflare)

```sh
cd sync-server
npx wrangler login
npx wrangler kv namespace create SYNC
# copy the printed id into wrangler.toml (replace REPLACE_WITH_YOUR_KV_NAMESPACE_ID)
npx wrangler deploy
```

Wrangler prints the Worker URL (`https://scratch-to-changes-sync.<you>.workers.dev`).
In the app, open **Settings → Sync across devices**, paste that URL, and press
**Create a new sync code**. On the other device, paste the same URL and the code, then press **Join**.

## Run locally

```sh
node sync-server/dev-server.mjs 8787
```

The data lives in memory and is gone when the process stops. Use `http://localhost:8787` as the server address.

## API

| Method | Path | Result |
| --- | --- | --- |
| GET | `/v1/sync/<code>` | 200 `{rev, data, updated}`, or 404 |
| PUT | `/v1/sync/<code>` with body `{base, data}` | 200 `{rev, updated}`, or 409 with the current record when `base` is out of date |
| DELETE | `/v1/sync/<code>` | 204 |

The maximum body size is 512 KB.

## Limits worth knowing

- **Conflicts are merged, not overwritten.** Lessons done and checklist ticks are combined, so a lesson you un-marked on one device can come back if the other device still has it marked. Notes that differ are kept side by side under "[From another device]".
- **KV is eventually consistent.** Two devices writing in the same second can race. The client merges on the next sync.
- **"Delete server copy" only removes the server's copy.** Another device that still has sync turned on will upload its copy again. Turn sync off there too.

## Tests

```sh
node --test tests/sync.test.mjs
```
