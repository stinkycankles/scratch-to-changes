import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { results } = require('./content-check.js');

for (const r of results) test(`content check: ${r.name}`, () => assert.ok(r.ok, r.msg));
