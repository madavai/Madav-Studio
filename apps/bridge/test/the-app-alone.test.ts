// The rules of a sheet that the app alone has (packages/ground-sheet, cells-app-alone.ts) stand in a script of their own. These hold, with the real old scripts, that no
// downloaded file carries it, that the page stops at once where it is missing, and that the sheet answers by the same names as before, in the same order.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { COLUMN_WHY, SHEET_WHY } from '@madav-studio/ground-words';

const OLD = fileURLToPath(new URL('../../../old-studio/', import.meta.url)), read = (f: string): string => fs.readFileSync(`${OLD}templates/${f}`, 'utf8');
const canvas = execFileSync(process.env.PYTHON ?? 'python3', ['-m', 'engine.parts', 'canvas.js'], { cwd: OLD, encoding: 'utf8', maxBuffer: 1 << 27 }), inFile = canvas.replace(/\/\*app<\*\/[\s\S]*?\/\*>app\*\//g, '');
const made = 'cells-app-alone.js', id = 'shell-cutcellsappalone';
// What `PORTAL.cells` answered before the rules moved: in a downloaded file these alone, on the page these and then the others.
const BOTH = `
  divides divSay divTotals lies lying shown roomed area moved shifts rowNow reread sheet table more blank rows cols cell raw reaches look shows flat
  result has holds merges values rich body tells tone edges groups subtotal averages figuresOf order find width height heights select box act why said
  text fit letters wide colId visits rules`.trim().split(/\s+/);
const APP = `
  ties outs tiesLaid stepTo unfolds folded tiesKept plan merged framed asTable columns draws owed warm inkOn mixed rekeyed waysKnown powered freeName
  guarded turned grows gained growing owned takes keyed unkeyed keysOf looks worns wearing wornKept lazy plus less picked lineup laid otherwise keptAs
  tornBy stays isOwn asFile namesIn aparts joins saysAt sameRows sameColumn reads figured asFigures asks saidOf byAsk dyes dyesIn dyed owner spill
  stands copied stayed sparks figd footRow adds addsAlike addsKnown addsHeld addsSaid addsKept addsDone footText sumRow perSet perNoted averaged
  footTyped tables trial tried answer found listed bare made runs rowsFrom writes readAs offer wordy stood filterOf filterAs ahead brings between
  wordFor jump block last beside lines says follow steps asOne sumsUnits summed totalled foots kind totals worn percent seek replaced lands`.trim().split(/\s+/);
function cells(...scripts: string[]): Record<string, unknown> {
  const box = vm.createContext({ console }); vm.runInContext('globalThis.window = globalThis; globalThis.PORTAL = { SIGNS: { EUR: "€" }, theme: {} };', box);
  for (const t of [read('canvas-model-rounding.js'), read('cells-table-rules.js'), ...scripts]) vm.runInContext(t, box); return vm.runInContext('PORTAL.cells', box) as Record<string, unknown>;
}

test('the script is in no list of what a downloaded file carries, and its tag does not hand it to one', () => {
  const list = JSON.parse(fs.readFileSync(`${OLD}engine/scripts.json`, 'utf8')) as { page: { script: string; files: { file: string }[] }[] }, at = list.page.findIndex((x) => x.script === id), row = list.page[at]!;
  assert.deepEqual(row, { script: id, files: [{ file: made }] }, 'a row of its own, with no place in a file'); assert.ok(at < list.page.findIndex((x) => x.script === 'shell-canvas'), 'read before the canvas');
  const page = read('shell.html'); assert.ok(page.includes(`<script id="${id}">\n/*@include ${made}*/\n</script>`), 'its tag has no data-part'); assert.equal(page.split(`@include ${made}`).length, 2, 'and stands once');
  const build = (f: string): string => fs.readFileSync(`${OLD}engine/build/${f}`, 'utf8'); assert.ok(!build('slice.py').includes(made), 'nor is it named among what a file takes'); assert.match(build('portal.py'), /RULED = [^\n]*"cells-app-alone\.js"/, 'a change of it changes the mark of the rules');
});
test('no text of these rules stands in what a file carries, nor a sentence they alone say', () => {
  const carried = inFile + read('cells-table-rules.js'), text = read(made), names = [...text.matchAll(/^ {4}function (\w+)\(/gm)].map((x) => x[1]!); assert.ok(names.length > 140);
  assert.doesNotMatch(inFile, /cutCellsAppAlone|cellsAppAlone/); assert.deepEqual(names.filter((n) => new RegExp(`\\bfunction ${n}\\(`).test(read('cells-table-rules.js').replace(/\n {2}\/\/ packages\/ground-(?:formulas\/src\/formula|reading\/src\/formula-language-workbook-writes)\.ts\n[\s\S]*?(?=\n {2}\/\/ packages\/)/g, '')) && !/\d$/.test(n)), []);
  for (const [k, t] of Object.entries(COLUMN_WHY)) assert.ok(text.includes(JSON.stringify(t)) && !carried.includes(t), k); assert.ok(carried.includes(SHEET_WHY.merged!), 'what the sheet itself says goes along');
});
test('the sheet answers by the same names as before, in the same order', () => {
  const page = cells(read(made), canvas), file = cells(inFile); assert.deepEqual(Object.keys(file), BOTH); assert.deepEqual(Object.keys(page), [...BOTH, ...APP]);
  for (const n of APP) assert.equal(typeof page[n], 'function', n);
});
test('where the script is missing on the page the canvas stops at once, and never goes on with half a sheet', () => {
  assert.throws(() => cells(canvas), /cellsAppAlone|COLUMN_WHY/);
});
