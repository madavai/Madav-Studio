// Unpacking, old beside new: the same bytes out of the same gzip, or the same sentence thrown; and which reader is asked, the browser's own or the page's.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { test } from 'node:test';
import zlib from 'node:zlib';
import { gunzip, unzip } from '../src/index.ts';
import { dice, oldIcons } from './old-lines.ts';

type Raw = any;
const mark = (b: Uint8Array): string => `${b.length} ${createHash('sha256').update(b).digest('hex')}`;
const PACK: { z: string } = JSON.parse(fs.readFileSync(new URL('../../../old-studio/assets/icons/madav-icon-picker/icons.pack.json', import.meta.url), 'utf8'));
const bytes = (s: string): Uint8Array => new Uint8Array(Buffer.from(s, 'utf8'));
const LONG = Array.from({ length: 900 }, (_, i) => `row ${i % 37} of ${(i * 7919) % 101}, é ü ✓ ${'ab'.repeat(i % 9)}`).join('\n');
// A reader that is handed broken bytes may run past their end and read noughts for ever (an old fault, carried): `over` ends it, in the old lines and the new alike
function watched(b: Uint8Array, over = 3000): Raw {
  let past = 0;
  return new Proxy({}, { get(_, k) { if (k === 'length') return b.length; if (k === 'subarray') return (a: number, z: number) => b.subarray(a, z); const v = b[+String(k)]; if (v === undefined && ++past > over) throw new Error('read past the end for ever'); return v; } });
}
const told = (f: (b: Raw) => Uint8Array, b: Raw): string => { try { return mark(f(b)); } catch (e) { return `thrown: ${(e as Error).message}`; } };
const same = (b: Uint8Array, what: string): string => { const was = told(oldIcons.gunzip, watched(b)); assert.equal(told(gunzip, watched(b)), was, what); return was; };
// A gzip file put together by hand: its header with the parts its flags name, the deflate blocks, the sum and the length
function packed(words: Uint8Array, how: zlib.ZlibOptions, flags = 0): Uint8Array {
  const part: number[] = [31, 139, 8, flags, 1, 2, 3, 4, 0, 255]; if (flags & 4) part.push(3, 0, 31, 139, 0); if (flags & 8) part.push(110, 97, 109, 101, 0); if (flags & 16) part.push(115, 97, 105, 100, 0); if (flags & 2) part.push(7, 9);
  const foot = Buffer.alloc(8); foot.writeUInt32LE(zlib.crc32(words), 0); foot.writeUInt32LE(words.length, 4);
  return new Uint8Array(Buffer.concat([Buffer.from(part), zlib.deflateRawSync(words, how), foot]));
}
const Z = zlib.constants, WAYS: [string, zlib.ZlibOptions][] = [['stored', { level: 0 }], ['fixed codes', { strategy: Z.Z_FIXED }], ['dynamic codes', { level: 9 }], ['no repeats', { strategy: Z.Z_HUFFMAN_ONLY }], ['runs', { strategy: Z.Z_RLE }]];
const TEXTS = ['', 'a', 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', 'é ü ✓ 漢字 🙂', LONG, 'x'.repeat(70000), Array.from({ length: 70000 }, (_, i) => String.fromCharCode(32 + ((i * i) % 90))).join('')];

test('the icons\' own block comes out whole, as it did', () => {
  const b = new Uint8Array(Buffer.from(PACK.z, 'base64')), out = gunzip(b); assert.equal(mark(out), mark(zlib.gunzipSync(b))); assert.equal(mark(out), mark(oldIcons.gunzip(b)));
  assert.ok(JSON.parse(new TextDecoder().decode(out)).icons.length > 2000);
});
test('stored, fixed and dynamic blocks, each kind of text and each of the header\'s four flags, alone and together', () => {
  for (const [what, how] of WAYS) for (const t of TEXTS) for (const flags of t.length > 1000 ? [0, 30] : [0, 2, 4, 8, 16, 6, 24, 30]) assert.equal(same(packed(bytes(t), how, flags), `${what} ${t.length} ${flags}`), mark(bytes(t)), `${what}, ${t.length} letters, flags ${flags}`);
});
test('several blocks in one file, and what stands after the last is passed over', () => {
  const one = zlib.deflateRawSync(bytes(LONG), { level: 9, finishFlush: Z.Z_FULL_FLUSH }), two = zlib.deflateRawSync(bytes(LONG), { strategy: Z.Z_FIXED }), head = [31, 139, 8, 0, 0, 0, 0, 0, 0, 0];
  assert.equal(same(new Uint8Array(Buffer.concat([Buffer.from(head), one, two, Buffer.from('more')])), 'two'), mark(bytes(LONG + LONG)));
});
test('the three sentences, letter for letter', () => {
  for (const b of [[], [31], [31, 139, 9], [30, 139, 8], [31, 138, 8], [80, 75, 3, 4]]) { assert.throws(() => gunzip(new Uint8Array(b)), { name: 'Error', message: 'not gzip' }); same(new Uint8Array(b), 'not gzip'); }
  const head = [31, 139, 8, 0, 0, 0, 0, 0, 0, 0];
  assert.throws(() => gunzip(new Uint8Array([...head, 7])), { name: 'Error', message: 'bad block' }); same(new Uint8Array([...head, 7]), 'bad block');
  const codes = new Uint8Array([...head, 5, 0, 0, 0, 255, 255, 255, 255, 255, 255, 255, 255]); assert.throws(() => gunzip(codes), { name: 'Error', message: 'bad code' }); same(codes, 'bad code');
});
test('broken bytes: the same bytes out, or the same sentence thrown, 600 times', () => {
  const d = dice(63), seen: Record<string, number> = {};
  for (let i = 0; i < 600; i++) {
    const b = packed(bytes(d.one(TEXTS.slice(0, 5)).slice(0, 900)), d.one(WAYS)[1], d.one([0, 0, 2, 4, 8, 16, 30])); let was = b;
    if (d.often(0.3)) was = b.slice(0, d.upto(b.length)); else for (let k = 1 + d.upto(3); k > 0; k--) was[d.often(0.5) ? 10 + d.upto(20) : d.upto(was.length)] = d.upto(256);
    const s = same(was, `story ${i}`), kind = /^thrown/.test(s) ? s : 'bytes'; seen[kind] = (seen[kind] || 0) + 1;
  }
  for (const k of ['bytes', 'thrown: not gzip', 'thrown: bad code', 'thrown: bad block', 'thrown: read past the end for ever']) assert.ok(seen[k]! > 5, `${k}: ${JSON.stringify(seen)}`);
});

// What the browser has is asked at each call: taken away for a while, and put back
async function without(names: string[], go: () => Promise<void>): Promise<void> {
  const g = globalThis as Raw, was = names.map((n) => Object.getOwnPropertyDescriptor(g, n)!); names.forEach((n) => { delete g[n]; });
  try { for (const n of names) assert.equal(typeof g[n], 'undefined'); await go(); } finally { names.forEach((n, i) => Object.defineProperty(g, n, was[i]!)); }
}
async function counted(go: () => Promise<void>): Promise<string[]> {
  const g = globalThis as Raw, was = Object.getOwnPropertyDescriptor(g, 'DecompressionStream')!, D = DecompressionStream, asked: string[] = [];
  Object.defineProperty(g, 'DecompressionStream', { configurable: true, writable: true, value: function (kind: CompressionFormat) { asked.push(kind); return new D(kind); } });
  try { await go(); } finally { Object.defineProperty(g, 'DecompressionStream', was); } return asked;
}
const text64 = (t: string): string => Buffer.from(packed(bytes(t), { level: 9 })).toString('base64');

test('the browser\'s own reader first, where it has one; the page\'s own where either of its two is missing', async () => {
  for (const f of [oldIcons.unzip, unzip]) {
    assert.deepEqual(await counted(async () => { assert.equal(await f(text64(LONG)), LONG); }), ['gzip']);
    assert.deepEqual(await counted(() => without(['Response'], async () => { assert.equal(await f(text64(LONG)), LONG); })), [], 'no Response: not asked');
    await without(['DecompressionStream'], async () => { assert.equal(await f(text64(LONG)), LONG); assert.equal(await f(PACK.z), new TextDecoder().decode(zlib.gunzipSync(Buffer.from(PACK.z, 'base64')))); });
    assert.deepEqual(await counted(async () => { assert.equal(await f(text64('again')), 'again'); }), ['gzip'], 'asked anew at each call');
  }
});
test('what is no base64 stops at once; what is no gzip ends the promise, with the page\'s own sentence', async () => {
  for (const f of [oldIcons.unzip, unzip]) {
    assert.throws(() => f('*'), { name: 'InvalidCharacterError' }); await assert.rejects(f(btoa('plain words')));
    await without(['DecompressionStream'], async () => { assert.throws(() => f('*'), { name: 'InvalidCharacterError' }); await assert.rejects(f(btoa('plain words')), { message: 'not gzip' }); });
  }
});
test('the page\'s own reader answers at the same turn as it did', async () => {
  const turns = async (f: (b: string) => Promise<string>): Promise<number> => { let n = 0, done = false; f(text64('a')).then(() => { done = true; }); while (!done && n < 50) { n++; await null; } return n; };
  await without(['DecompressionStream'], async () => { const was = await turns(oldIcons.unzip); assert.equal(await turns(unzip), was); assert.ok(was < 5, `${was}`); });
});
