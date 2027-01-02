// The browser's database is opened as the old file opened it: the same questions in the same order inside the one `try`, the same answer at the same turn, for a database that is there, made now, missing,
// refused (a private window), stuck, held back by another tab, or of a newer version. `old/typed-left-database.json` was written by the old file (`old-studio/templates/dbopen.js` before step 53).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import { databaseOpener } from '../src/index.ts';
import { MOODS, told } from './handed-database.ts';

const OLD = JSON.parse(fs.readFileSync(new URL('old/typed-left-database.json', import.meta.url), 'utf8')).database as Record<string, string[]>, tell = (m: typeof MOODS[number], name: unknown = 'portal.data', stores: unknown = ['uploads', 'more']) => told(m, name, stores, databaseOpener);

test('every mood of a browser\'s database is answered as the old file answered it', async () => { assert.deepEqual(Object.keys(OLD), [...MOODS]); for (const m of MOODS) assert.deepEqual(await tell(m), OLD[m], m); });
test('version 1 for good: another number would close every older build out of a person\'s work', async () => { assert.equal((await tell('there', 'portal.slides', ['slides', 'pics']))[1], '@0 open ["portal.slides",1]'); });
test('a store it lacks is made as it is first opened, each in its order, and that is said', async () => {
  const log = await tell('made'); assert.deepEqual(log.filter((l) => / store /.test(l)).map((l) => l.replace(/^\S+ /, '')), ['store uploads', 'store more']); assert.match(log.at(-1)!, /came \["d","made"\] the database true$/); assert.match((await tell('there')).at(-1)!, /the database false$/);
});
test('none, refused by its name, refused as it is opened: it fails with the browser\'s own word, and the page is never stopped', async () => {
  assert.match((await tell('missing')).at(-1)!, /failed no store$/); assert.deepEqual((await tell('missing')).length, 2, 'and it is not asked to open'); assert.match((await tell('refused by name')).at(-1)!, /failed The operation is insecure\.$/); assert.match((await tell('refused as it opens')).at(-1)!, /failed Not in this window\.$/);
});
test('held back by another tab or stuck: nothing is said and nothing is tried twice; it comes when it comes', async () => {
  for (const m of ['stuck', 'held back for good'] as const) { const log = await tell(m); assert.ok(!log.some((l) => /came|failed/.test(l)), m); assert.equal(log.filter((l) => /open \[/.test(l)).length, 1); } assert.match((await tell('held back, then there')).at(-1)!, /came/);
});
test('of a newer version: refused with the browser\'s word, kept from the page\'s own list of errors', async () => { const log = await tell('a newer version'); assert.ok(log.some((l) => /held back from the page/.test(l))); assert.match(log.at(-1)!, /failed The requested version \(1\) is less than the existing version \(2\)\.$/); });
