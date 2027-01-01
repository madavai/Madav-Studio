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
