// A record kept, forgotten or put back counts as a change of the work: told once, after it is done, and never where it failed.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countsAsChange } from '../src/index.ts';

test('it is told once the record is kept, with what the keeping answered, and who asked hears it too', async () => {
  const log: unknown[] = [], home = { name: 'home' }, keep = countsAsChange(function (this: unknown, ...given: unknown[]) { log.push(['keep', this, given]); return Promise.resolve('kept'); }, { home: () => home, told: () => (x) => { log.push(['told', x]); } });
  const p = keep('a', 2); assert.deepEqual(log, [['keep', home, ['a', 2]]], 'not before it is done'); assert.equal(await p, 'kept'); assert.deepEqual(log.slice(1), [['told', 'kept']]); await keep(); assert.equal(log.length, 4, 'once each time');
});
test('one that failed is not told, and who asked hears why', async () => {
  let told = 0; const keep = countsAsChange(() => Promise.reject(new Error('No room.')), { home: () => null, told: () => () => { told += 1; } }); await assert.rejects(keep() as Promise<unknown>, /No room\./); assert.equal(told, 0);
});
test('what answers at once is given back and not told, and what stops stops', () => {
  for (const v of [undefined, null, 5, {}]) assert.equal(countsAsChange(() => v, { home: () => null, told: () => { throw new Error('asked'); } })(), v); assert.throws(() => countsAsChange(() => { throw new TypeError('x'); }, { home: () => null, told: () => () => {} })(), TypeError);
});
test('whose function it is and who is told are asked at each call', async () => {
  const log: string[] = []; let home = 'one', who = 'first'; const keep = countsAsChange(function (this: unknown) { log.push(String(this)); return Promise.resolve(); }, { home: () => home, told: () => { const now = who; return () => { log.push(now); }; } });
  await keep(); home = 'two'; who = 'second'; await keep(); assert.deepEqual(log, ['one', 'first', 'two', 'second']);
});
