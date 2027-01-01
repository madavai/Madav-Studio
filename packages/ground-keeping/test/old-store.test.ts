// The store answers as the old Studio's own lines did: what it gives, what it asks of the databases and the small stores and in which order, and what stands in them after. The stories are made up; each
// was kept because it sees a fault that no test written by hand sees.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { kept, plain, told } from './store-stories.ts';

const all = kept();
for (const [n, [story, came]] of all.entries()) test(`as before, story ${n + 1}: ${story.acts.map((a) => a[1]).join(', ')}`, async () => { assert.deepEqual(JSON.parse(JSON.stringify(await told(story, plain))), came); });
test('there are stories', () => { assert.ok(all.length > 30); });
