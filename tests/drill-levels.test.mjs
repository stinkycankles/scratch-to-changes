// Every drill has a valid level, skill (group) and a unique order inside its instrument, level and skill.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
global.window = global;
global.PP = global.PP || {};
for (const f of ['data-drills', 'data-guitar-drills', 'data-guitar-drills-2', 'data-guitar-drills-3']) require('../' + f + '.js');

test('every drill has a level, skill group and unique order', () => {
  const LV = ['beginner', 'intermediate', 'advanced'];
  const seen = new Set(), count = {};
  for (const d of PP.DRILLS) {
    assert.ok(LV.includes(d.level), d.id + ' level');
    assert.ok(d.skill, d.id + ' skill');
    assert.ok(Number.isFinite(d.order), d.id + ' order');
    const k = (d.instrument || 'piano') + '|' + d.level + '|' + d.skill + '|' + d.order;
    assert.ok(!seen.has(k), d.id + ' duplicate order ' + k);
    seen.add(k);
    count[d.level] = (count[d.level] || 0) + 1;
  }
  console.log('drills per level', JSON.stringify(count), 'total', PP.DRILLS.length);
});
