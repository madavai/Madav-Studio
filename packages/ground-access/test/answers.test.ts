// What the other functions answer, and the names that never change.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { whoReads as W } from '../src/index.ts';

test('an address is read without the blanks round it and in small letters, as the marks were made', () => {
  for (const said of ['lead@example.com', ' Lead@Example.COM ', '\n\tLEAD@EXAMPLE.COM']) { assert.equal(W.signInSaid({ email: said }), 'lead@example.com'); assert.equal(W.storeSaid({ ok: true, you: said }).you, 'lead@example.com'); }
  for (const blank of ['', '   ', '\n']) { assert.equal(W.signInSaid({ email: blank }), ''); assert.equal(W.storeSaid({ ok: 1, you: blank }).you, ''); }
});
test('a mark is written in two small letters a byte', () => {
  const all = new Uint8Array(256).map((_, i) => i); assert.equal(W.letters(all.buffer), Buffer.from(all).toString('hex'));
  const b = createHash('sha256').update('lead@example.com').digest(), own = new Uint8Array(b).buffer; assert.equal(W.letters(own), createHash('sha256').update('lead@example.com').digest('hex')); assert.equal(W.letters(new ArrayBuffer(0)), '');
});
test('what the page tells whoever asks: role, name, known and on, in this order, and a copy each time', () => {
  const who = { role: 'viewer', name: 'reader@example.com', known: true }, told = W.told(who, { on: true });
  assert.equal(JSON.stringify(told), '{"role":"viewer","name":"reader@example.com","known":true,"on":true}'); assert.notEqual(told, who);
  assert.deepEqual(Object.keys(W.told({ role: 'editor', name: '', known: false }, {})), ['role', 'name', 'known', 'on']);
  for (const [on, said] of [[undefined, false], [false, false], [0, false], ['', false], [1, true], ['off', true]] as const) assert.equal(W.told(who, { on }).on, said);
});
test('the words of the block and of the answers stay letter by letter', () => {
  const seen = new Set<string>(), watch = (o: object): any => new Proxy(o, { get: (t, k) => { seen.add(String(k)); return Reflect.get(t, k); } });
  W.until(watch({})); W.byLists(watch({}), 'x', 'viewer'); W.told({ role: 'viewer', name: '', known: false }, watch({})); assert.deepEqual([...seen].sort(), ['by', 'editors', 'on', 'others', 'viewers']);
  seen.clear(); W.storeSaid(watch({ ok: true, you: '', role: 'x' })); assert.deepEqual([...seen].sort(), ['ok', 'role', 'you']);
  seen.clear(); W.signInSaid(watch({ email: '' })); assert.deepEqual([...seen], ['email']);
});
test('what the part offers cannot be exchanged for another rule', () => {
  assert.ok(Object.isFrozen(W)); assert.throws(() => { (W as { until: unknown }).until = () => 'editor'; }, TypeError);
});
