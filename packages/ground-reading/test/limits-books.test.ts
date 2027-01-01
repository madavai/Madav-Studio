// The limits of a spreadsheet file and of a copy, each at the limit and one past it: too much for a kept question, so each is made here.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { copiedWords, workbookRead } from '../src/index.ts';
import { canvas, words } from './handed-books.ts';

const W = workbookRead(canvas()), C = copiedWords({ ...words(), LIMITS: { chars: 1e7, paras: 1e7 } });
const rels = (n: number) => `<R>${Array.from({ length: n }, (_, i) => `<Relationship Id="r${i}" Target="worksheets/s.xml"/>`).join('')}</R>`;
const open = (files: Record<string, string>, n = 1) => { const all: Record<string, string> = { 'xl/workbook.xml': `<sheets>${Array.from({ length: n }, (_, i) => `<sheet name="S${i}" r:id="r${i}"/>`).join('')}</sheets>`, 'xl/_rels/workbook.xml.rels': rels(n), 'xl/worksheets/s.xml': '<sheetData/>', ...files }; return W.book((k) => all[k], Object.keys(all)); };
const sheet = (rows: string) => W.bookSheet(open({ 'xl/worksheets/s.xml': `<sheetData>${rows}</sheetData>` }), 0)!;
const fill = (head: string, tail: string, n: number) => head + ' '.repeat(n - head.length - tail.length) + tail;

test('sixty sheets of a file are read', () => { assert.equal(open({}, 60).sheets.length, 60); assert.equal(open({}, 61).sheets.length, 60); });
test('five thousand rows and two hundred columns of a sheet are read, and it is said that there is more', () => {
  const cell = (ref: string, r: number) => `<row r="${r}"><c r="${ref}"><v>1</v></c></row>`;
  for (const [ref, r, n, more] of [['A5000', 5000, 1, false], ['A5001', 5001, 0, true], ['GR1', 1, 1, false], ['GS1', 1, 0, true]] as const) { const S = sheet(cell(ref, r)); assert.equal(S.n, n, ref); assert.equal(S.more, more, ref); }
});
test('sixty thousand cells of a sheet are read', () => {
  const rows = (n: number) => Array.from({ length: Math.ceil(n / 200) }, (_, r) => `<row>${'<c><v>1</v></c>'.repeat(Math.min(200, n - r * 200))}</row>`).join('');
  const at = sheet(rows(60000)), past = sheet(rows(60001)); assert.deepEqual([at.n, at.more, past.n, past.more], [60000, false, 60000, true]);
});
test('a part of a file longer than twenty-four million letters is left unread, each in its own way', () => {
  const most = 24e6, xml = (n: number) => fill('<sheetData><row><c><v>1</v></c></row>', '</sheetData>', n), strings = (n: number) => fill('<si><t>a</t></si>', '', n), styles = (n: number) => fill('<fonts><font><b/></font></fonts>', '', n), theme = (n: number) => fill('<clrScheme><dk1><x lastClr="0A0B0C"/></dk1></clrScheme>', '', n);
  for (const [n, big] of [[most, false], [most + 1, true]] as const) { const S = W.bookSheet(open({ 'xl/worksheets/s.xml': xml(n) }), 0)!; assert.deepEqual([S.big, S.n], [big, big ? 0 : 1]); const B = open({ 'xl/sharedStrings.xml': strings(n) }); assert.deepEqual([B.ok, B.why], big ? [false, 'large'] : [true, '']); assert.equal(open({ 'xl/styles.xml': styles(n) }).fonts.length, big ? 0 : 1); }
  assert.equal(open({ 'xl/theme/theme1.xml': theme(most - 1) }).theme[1], '0A0B0C'); assert.equal(open({ 'xl/theme/theme1.xml': theme(most) }).theme, null);
});
test('three million letters of a copy are read', () => {
  const most = 3e6, at = C(fill('<p>a</p>', 'b', most)), past = C(fill('<p>a</p>', 'b', most + 1)); assert.deepEqual([at.paras.length, past.paras.length], [2, 1]);
  assert.equal(C.parts(fill('<p>a</p>', '<table>', most)).length, 2); assert.equal(C.parts(fill('<p>a</p>', '<table>', most + 1)).length, 1);
});
test('marks four hundred deep are followed, and no further; two million letters of bare words are read; a style sheet goes with a table up to two hundred thousand letters', () => {
  assert.deepEqual([400, 401].map((n) => C(`${'<b>'.repeat(n)}a`).paras.length), [1, 0]);
  assert.deepEqual([0, 1].map((more) => C.plain(`${'\n'.repeat(2e6 - 1 + more)}a`).paras.length), [1, 0]);
  const style = (n: number) => `<style>${'x'.repeat(n - 7)}</style>`, both = (n: number) => C.parts(`${style(n)}<style>y</style><table>1</table>`).map((p) => (p.table as string).includes('>y<'));
  assert.deepEqual([both(200000 - 9), both(200000 - 8)], [[true], [false]]);
});
test('a copy longer than three times what its place holds is not read to its end, and says that something is missing', () => {
  const small = copiedWords({ ...words(), LIMITS: { chars: 10, paras: 100 } }), rows = (n: number) => '<p>a</p>'.repeat(n);
  assert.deepEqual([small(rows(10)).cut, small(rows(11)).cut, small(rows(30)).cut, small(rows(31)).cut, small(rows(90)).cut], [0, 1, 20, 21, 21]);
});
test('of each list a file brings, so many entries are read and not one more', () => {
  const many = (n: number, one: string | ((i: number) => string)) => Array.from({ length: n }, (_, i) => (typeof one === 'string' ? one : one(i))).join('');
  const styles = (text: string) => open({ 'xl/styles.xml': `<styleSheet>${text}</styleSheet>` }), tail = (text: string) => W.bookSheet(open({ 'xl/worksheets/s.xml': `<worksheet><sheetData/>${text}</worksheet>` }), 0)!, head = (text: string) => W.bookSheet(open({ 'xl/worksheets/s.xml': `<worksheet>${text}<sheetData/></worksheet>` }), 0)!;
  const rels = (n: number, type: string, more: Record<string, string> = {}) => W.bookSheet(open({ 'xl/worksheets/_rels/s.xml.rels': `<R>${many(n, `<Relationship Type="x/${type}" Target="../drawings/d.xml"/>`)}</R>`, ...more }), 0)!;
  const lists: [string, number, (n: number) => number][] = [
    ['number formats', 4000, (n) => Object.keys(styles(`<numFmts>${many(n, (i) => `<numFmt numFmtId="${i}" formatCode="0"/>`)}</numFmts>`).nf).length], ['fonts', 4000, (n) => styles(`<fonts>${many(n, '<font><b/></font>')}</fonts>`).fonts.length], ['fills', 4000, (n) => styles(`<fills>${many(n, '<fill></fill>')}</fills>`).fills.length],
    ['borders', 4000, (n) => styles(`<borders>${many(n, '<border></border>')}</borders>`).borders.length], ['looks of cells', 8000, (n) => styles(`<cellXfs>${many(n, '<xf/>')}</cellXfs>`).xf.length], ['looks of rules', 4000, (n) => styles(`<dxfs>${many(n, '<dxf></dxf>')}</dxfs>`).dxf.length], ['texts', 400000, (n) => open({ 'xl/sharedStrings.xml': many(n, '<si/>') }).shared.length],
    ['widths', 400, (n) => Math.max(...Object.values(head(`<cols>${many(n, (i) => `<col min="${(i % 200) + 1}" max="${(i % 200) + 1}" width="${i + 1}"/>`)}</cols>`).cols as Record<string, { w: number }>).map((c) => c.w))], ['merged cells', 4000, (n) => tail(many(n, '<mergeCell ref="A1:B2"/>')).merges.length], ['lists in cells', 400, (n) => tail(many(n, '<dataValidation type="list" sqref="A1"><formula1>"a"</formula1></dataValidation>')).dv.length],
    ['ranges with rules', 200, (n) => tail(many(n, '<conditionalFormatting sqref="A1"><cfRule type="x"/></conditionalFormatting>')).cf.length], ['rules of a range', 40, (n) => tail(`<conditionalFormatting sqref="A1">${many(n, '<cfRule type="x"/>')}</conditionalFormatting>`).cf.length],
    ['formulas of a rule', 3, (n) => tail(`<conditionalFormatting sqref="A1"><cfRule>${many(n, '<formula>1</formula>')}</cfRule></conditionalFormatting>`).cf[0].f.length], ['colours of a rule', 6, (n) => tail(`<conditionalFormatting sqref="A1"><cfRule>${many(n, '<color rgb="FF010203"/>')}</cfRule></conditionalFormatting>`).cf[0].cols.length],
    ['filtered columns', 400, (n) => tail(`<autoFilter ref="A1:B9">${many(n, '<filterColumn colId="0"></filterColumn>')}</autoFilter>`).af.cols.length], ['values of a filter', 2000, (n) => tail(`<autoFilter ref="A1:B9"><filterColumn colId="0"><filters>${many(n, '<filter val="1"/>')}</filters></filterColumn></autoFilter>`).af.cols[0].v.length], ['conditions of a filter', 4, (n) => tail(`<autoFilter ref="A1:B9"><filterColumn colId="0"><customFilters>${many(n, '<customFilter val="1"/>')}</customFilters></filterColumn></autoFilter>`).af.cols[0].ops.length],
    ['what hangs on a sheet', 400, (n) => rels(n, 'pivotTable').pivots], ['charts of a drawing', 400, (n) => rels(1, 'drawing', { 'xl/drawings/_rels/d.xml.rels': `<R>${many(n, '<Relationship Type="x/chart"/>')}</R>` }).charts],
  ];
  for (const [what, most, read] of lists) assert.deepEqual([read(most - 1), read(most), read(most + 1)], [most - 1, most, most], what);
});
test("the filter of a table of the file is read where the table's own text is shorter than two million letters", () => {
  const S = (n: number) => W.bookSheet(open({ 'xl/worksheets/_rels/s.xml.rels': '<R><Relationship Type="x/table" Target="../tables/t.xml"/></R>', 'xl/tables/t.xml': fill('<autoFilter ref="A1:B9"/>', '', n) }), 0)!.af;
  assert.deepEqual([!!S(2e6 - 1), !!S(2e6)], [true, false]);
});
