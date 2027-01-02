// The engine and the links need each other (step 54): the old formula.js makes the links first, hands the engine eight names of them as it makes it, and hands the engine's readers back to the links once. Asked here of the
// real scripts, as the page reads them and as a downloaded file carries them: neither side is there without the other, both look at the one place that knows the sources, and the old names hang as they hung.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const ROOT = fileURLToPath(new URL('../../../', import.meta.url)), OLD = `${ROOT}old-studio/templates/`, read = (f: string): string => fs.readFileSync(OLD + f, 'utf8');
const OUT = /\/\*app<\*\/([\s\S]*?)\/\*>app\*\//g, canvas = execFileSync(process.env.PYTHON ?? 'python3', ['-m', 'engine.parts', 'canvas.js'], { cwd: `${ROOT}old-studio`, encoding: 'utf8', maxBuffer: 1 << 27 });
type Any = any;
function page(file: boolean): Any {
  const box = vm.createContext({ console }); vm.runInContext('globalThis.window = globalThis; globalThis.PORTAL = { SIGNS: {}, theme: {} };', box);
  for (const t of [read('canvas-model-rounding.js'), read('cells-table-rules.js'), ...(file ? [canvas.replace(OUT, '')] : [read('cells-app-alone.js'), canvas])]) vm.runInContext(t, box);
  return vm.runInContext('PORTAL', box);
}
const whole = page(false), file = page(true);
// Every name the old formula.js hung, in its old order: the picks, the sheet, the canvas and the walk ask them.
const NAMES = `
  reads come headed kept tcalc tres tput has columns live tongues dayNames moved viewed counting grown went stays sorted turned slid carried here spilt wide before fills asWas newly byCells bare single byWhy known placed ranks steps
  shift snap follow dated day dayOf hour code part looks names errors addr at lex say ref colNo colAZ numSay all after looked more waited born ready came lost later away home spoken fars far farAreas farFits farRuns paced`.trim().split(/\s+/);
const INNER = `
  host limits on FNS colAZ farHome farFind farLow farName farPast farSay farSpoken fmKnown fmLex fmShift fmSome fmTree numSay refSay tnum`.trim().split(/\s+/);

test('the old names hang as they hung, and what the app alone asks is in no file', () => {
  assert.deepEqual(Object.keys(whole.formula), [...NAMES, 'inner']); assert.deepEqual(Object.keys(whole.formula.inner), INNER); assert.deepEqual(Object.keys(file.formula), NAMES);
  for (const k of NAMES) assert.notEqual(whole.formula[k], undefined, k); for (const k of INNER) assert.notEqual(whole.formula.inner[k], undefined, k); assert.equal(whole.formula.inner.farSay, whole.formula.far);
});
const cells = (v: number): Any => ({ list: () => [{ id: 'aa11', name: 'Rates', cols: [{ key: 'm0', label: 'Price', kind: 'num' }] }], turn: () => v, area: (_id: string, B: number[]) => ({ g: Array.from({ length: B[1]! - B[0]! + 1 }, () => [v]) }), column: () => ({ vals: [v, v] }), shape: () => 'k3x9' });
const table = (fm: string): Any => ({ rows: [[{ t: 'A' }], [{ t: 'as it was', fm }]], cw: [1], head: 1 });
test('a table works out a cell, an area and a column of another source, by the one place both sides look at', () => {
  const F = whole.formula, T = (fm: string): string => whole.canvas.tres(table(fm)).rows[1][0].t;
  F.away(cells(7)); assert.equal(F.home("=Rates!B2"), "='#aa11~k3x9'!B2"); assert.equal(T("='#aa11~k3x9'!B2"), '7'); assert.equal(T("=SUM('#aa11~k3x9'!B2:B4)"), '21'); assert.equal(T("=SUM('#aa11'[m0])"), '14');
  F.away(cells(9)); assert.equal(T("='#aa11~k3x9'!B3"), '9'); assert.equal(F.spoken("='#aa11~k3x9'!B3"), '=Rates!B3');      // another place handed in while the page runs: heard by both
  F.away(null); assert.equal(F.home("=Rates!B2"), "=Rates!B2"); assert.equal(T("='#aa11~k3x9'!B5"), 'as it was');
});
test('a downloaded file reads such a term, and its cell keeps the words it had', () => {
  assert.deepEqual(JSON.parse(JSON.stringify(file.formula.fars("='#aa11~k3x9'!B2+'#bb22'[m0]"))), [['aa11', '!'], ['bb22', 'm0']]); assert.equal(file.canvas.tres(table("='#aa11~k3x9'!B2")).rows[1][0].t, 'as it was');
});
test("a workbook's formula names another sheet: read by the links, with the run of sheets in it", () => {
  const book = { row: (r: number) => r + 1, col: (c: number) => c, sheet: (name: string) => (/^(Rates|Jan|Feb)$/.test(name) ? { id: name.toLowerCase() + '1' } : null), run: (a: string, b: string) => [a, b] };
  for (const F of [whole.formula, file.formula]) {
    assert.equal(F.come("=Rates!B2*2+'Rates'!$C$3", book).fm, "='#rates1'!B2*2+'#rates1'!$C$3"); assert.equal(F.come('=SUM(Jan:Feb!B6)', book).fm, "=SUM('#jan1'!B6:B6,'#feb1'!B6:B6)");
    const kept = F.come('=Nobody!B2', book); assert.equal(kept.ff, 1); assert.match(kept.why, /^sheet/);
  }
});
