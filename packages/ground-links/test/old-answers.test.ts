// Every rule answers as the old Studio's own lines did, letter by letter and with its keys in the same order, and leaves in what it is handed what they left.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { kept, sides, told, written, type Story } from './stories.ts';

for (const [file, side] of Object.entries(sides)) {
  const all = kept(file);
  test(`${file}: every rule has its old answers`, () => { assert.deepEqual(Object.keys(side(0)).filter((k) => typeof side(0)[k] === 'function').sort(), Object.keys(all).sort()); });
  for (const [fn, stories] of Object.entries(all)) test(`${file}, ${fn}: as before`, () => {
    for (const s of stories as Story[]) {
      const { came, after } = told(side(s[0]), fn, s), say = JSON.stringify(s[1]).slice(0, 400);
      assert.equal(JSON.stringify(came), JSON.stringify(s[2]), say);
      if (s[3]) assert.equal(JSON.stringify(after), JSON.stringify(s[3]), `left in what was handed: ${say}`);
    }
  });
}
test('a text with no place in JSON is told apart', () => { assert.equal(JSON.stringify(written([undefined, NaN, null, { a: undefined }])), '[{"~":"undefined"},{"~":"NaN"},null,{"a":{"~":"undefined"}}]'); });
