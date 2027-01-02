// The page's packed block of icons is read by packages/ground-door; which block, when, and what follows is the old icons.js. These hold, with the two real scripts in the order of their tag, what the part's own tests cannot see:
// the name it offers is the part's own function, hung as the script loads; a block that cannot be unpacked ends in `false` and may be asked again; and a downloaded presentation, which has no picker, finds all it asks.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';
import zlib from 'node:zlib';

type Raw = any;
const ROOT = new URL('../../../old-studio/', import.meta.url), read = (f: string): string => fs.readFileSync(new URL(f, ROOT), 'utf8');
// the files of the tag as the one list names them, and nothing else
const ROW = (JSON.parse(read('engine/scripts.json')).page as Raw[]).find((r) => r.script === 'shell-icons').files.map((f: Raw) => f.file) as string[];
const ICONS = { v: 'x', icons: [['bell', 'rings', '', ['<path d="M1 1"/>']], ['star', 'turns', '', ['<path d="M2 2"/>']]] };
const packed = (v: unknown): string => JSON.stringify({ n: 2, z: zlib.gzipSync(JSON.stringify(v)).toString('base64') });

// A page with the two scripts and a block. `file`: as a downloaded file has them, without what stands between the marks. `own`: whether the browser has a reader of gzip of its own
function page(block: string, { file = false, own = true } = {}) {
  const at = { textContent: block }, asked: string[] = [], box: Raw = vm.createContext({ document: { getElementById: (id: string) => (id === 'ic-data' ? at : null) }, atob, TextDecoder, Blob, Response, Uint8Array, Uint16Array, console });
  if (own) box.DecompressionStream = function (kind: CompressionFormat) { asked.push(kind); return new DecompressionStream(kind); };
  vm.runInContext('var window = this;', box); if (!file) vm.runInContext(read('templates/keeping-app-alone.js'), box);
  for (const f of ROW) vm.runInContext(file ? read(`templates/${f}`).replace(/\/\*app<\*\/[\s\S]*?\/\*>app\*\//g, '') : read(`templates/${f}`), box, { filename: f });
  return { I: box.PORTAL.icons as Raw, P: box.PORTAL as Raw, at, asked };
}

test('the made script stands right before icons.js, in the same tag, in the page and in a file', () => {
  assert.deepEqual(ROW, ['icons-unpacking.js', 'icons.js']);
  for (const file of [false, true]) { const { I, P } = page('{}', { file }); assert.equal(typeof I.gunzip, 'function'); assert.equal(I.gunzip, P.cutIconsUnpacking.gunzip, 'the part\'s own function, no line that hands on'); }
});
test('a packed block is read once, in the page and in a file, with the browser\'s reader and without', async () => {
  for (const file of [false, true]) for (const own of [true, false]) {
    const { I, asked } = page(packed(ICONS), { file, own }); assert.equal(I.count(), 0); const first = I.ready(); assert.equal(I.ready(), first, 'asked while it is read: the same answer'); assert.equal(await first, true); assert.equal(I.count(), 2); assert.ok(I.has('star'));
    assert.equal(await I.ready(), true); assert.deepEqual(asked, own ? ['gzip'] : []);
  }
});
test('a plain block asks no reader', async () => { const { I, asked } = page(JSON.stringify(ICONS), { file: true }); assert.equal(await I.ready(), true); assert.equal(I.count(), 2); assert.deepEqual(asked, []); });
test('a block that cannot be unpacked ends in false, and may be asked again', async () => {
  for (const own of [true, false]) for (const broken of [btoa('plain words'), zlib.gzipSync('no icons').toString('base64')]) {
    const { I, at } = page(JSON.stringify({ z: broken }), { own }); assert.equal(await I.ready(), false); assert.equal(I.count(), 0); at.textContent = packed(ICONS); assert.equal(await I.ready(), true, 'nothing stays in the way'); assert.equal(I.count(), 2);
  }
});
