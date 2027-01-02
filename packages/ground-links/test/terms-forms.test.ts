// What is kept in a person's sources of a term that names another source, letter by letter: an older build wrote it, a later one reads it, and the other way round. A line here changes only with a way
// for what is kept already, and the owner's yes.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sourceTerms } from '../src/index.ts';
import { host, made, type World } from './handed-terms.ts';

const col = (key: string, label: string) => ({ key, label, kind: 'num' });
const world: World = {
  list: [
    { id: 'ab12cd34', name: 'Price list', cols: [col('m3', 'Price'), col('y_1', 'a]b]c'), col('m9', '地域')] },
    { id: 'tab1', name: 'Plan Jan', book: 'T', tab: 'Jan', no: 0, cols: [col('m0', 'Sales')] },
    { id: 'tab2', name: 'Plan Feb', book: 'T', tab: 'Feb', no: 1, cols: [] },
    { id: 'tab3', name: "It's Bob's", book: 'T', tab: "It's Bob's", no: 2, cols: [col('m0', "Bob's")] },
  ],
  past: [{ id: 'gone1', key: '!', name: 'Old rates', head: '', tab: 'Rates', book: 'T' }, { id: 'gone2', key: 'm5', name: 'Old list', head: 'Cost' }],
  shapes: { ab12cd34: 'k3x9' },
};
const side = made(), { T, at } = side, on = (w: World): void => { at.host = host(w); };
// What is typed by names is kept as `is`, and `is` is shown as the names again.
function both(typed: string, is: string, own?: string, shown = typed): void { on(world); assert.equal(T.farHome(typed, own), is, typed); assert.equal(T.farSpoken(is, own), shown, is); }

test('a column by its heading', () => {
  both("='Price list'[Price]", "='#ab12cd34'[m3]"); both("=SUM('Price list'[a]]b]]c])", "=SUM('#ab12cd34'[y_1])"); both("='It''s Bob''s'[Bob's]", "='#tab3'[m0]"); both("='Price list'[地域]*2", "='#ab12cd34'[m9]*2");
  on(world); assert.equal(T.farHome("='price   LIST'[ price ]"), "='#ab12cd34'[m3]"); assert.equal(T.farHome("='Nobody'[Price]"), "='Nobody'[Price]"); assert.equal(T.farHome("'Price list'[Price]"), "'Price list'[Price]");      // words, no formula
});
test('a cell and an area by its address, with the mark of the shape it was written for', () => {
  both("='Price list'!B2", "='#ab12cd34~k3x9'!B2"); both("=SUM('Price list'!$A$2:$C$9)", "=SUM('#ab12cd34~k3x9'!$A$2:$C$9)"); both("='Price list'!A:B", "='#ab12cd34~k3x9'!A:B"); both("=Jan!XFD1048576", "='#tab1'!XFD1048576", 'tab2'); both("=Jan!ABC1234567:ABC1234567", "='#tab1'!ABC1234567:ABC1234567", 'tab2');
  both("='It''s Bob''s'!B2", "='#tab3'!B2", 'tab1'); both('=Jan!B2', "='#tab1'!B2", undefined, "='Plan Jan'!B2"); both("='Plan Jan'!B2", "='#tab1'!B2", 'tab2', '=Jan!B2');
  on(world); assert.equal(T.farHome('=Jan!ABCD1', 'tab1'), '=Jan!ABCD1'); assert.equal(T.farHome('=Jan!A12345678', 'tab1'), '=Jan!A12345678'); assert.equal(T.farHome('=Jan!B0', 'tab1'), "='#tab1'!B0");
});
// An old limit, held as it is: what stands between ' and ' with one colon in it is read as a run of tabs, so a source whose own name holds one is shown by it and not read back by it.
test('a source whose name holds a colon is not read back by its name', () => {
  on({ list: [{ id: 'aa11', name: 'Budget: new', cols: [col('m0', 'Cost')] }] }); assert.equal(T.farSpoken("='#aa11'!B2"), "='Budget: new'!B2"); assert.equal(T.farHome("='Budget: new'!B2"), "='Budget: new'!B2"); assert.equal(T.farHome("='Budget: new'[Cost]"), "='#aa11'[m0]");
});
test('a run of tabs is a term a tab, and one cell through it a range of one cell', () => {
  on(world); assert.equal(T.farHome('=SUM(Jan:Feb!B6)', 'tab1'), "=SUM('#tab1'!B6:B6,'#tab2'!B6:B6)"); assert.equal(T.farHome("=SUM('Feb:Jan'!B6:B7)", 'tab1'), "=SUM('#tab1'!B6:B7,'#tab2'!B6:B7)"); assert.equal(T.farHome('=SUM(Jan:Nobody!B6)', 'tab1'), '=SUM(Jan:Nobody!B6)');
  assert.deepEqual(T.fars("=SUM('#tab1'!B6:B6,'#tab2'!B6:B6)+'#tab1'!C1+'#tab1'[m0]"), [['tab1', '!'], ['tab2', '!'], ['tab1', 'm0']]);
});
test('a column moved in the page: the term stays with its column, what cannot be said so is kept under "off"', () => {
  const moved: World = { ...world, letters: { ab12cd34: { kept: [1, 0, 2, -1], shown: [1, 0, 2] } } };
  on(moved); assert.equal(T.farHome("='Price list'!B2"), "='#ab12cd34~k3x9'!A2"); assert.equal(T.farSpoken("='#ab12cd34~k3x9'!A2"), "='Price list'!B2");
  assert.equal(T.farHome("=MAX(1,'Price list'!B2:C9)"), "=MAX(1,HSTACK('#ab12cd34~k3x9'!A2:A9,'#ab12cd34~k3x9'!C2:C9))"); assert.equal(T.farSpoken("=MAX(1,HSTACK('#ab12cd34~k3x9'!A2:A9,'#ab12cd34~k3x9'!C2:C9))"), "=MAX(1,'Price list'!B2:C9)");
  assert.equal(T.farHome("='Price list'!D2"), "='#ab12cd34~off'!D2"); assert.equal(T.farSpoken("='#ab12cd34~off'!D2"), "='Price list'!D2");
  for (const f of ['SUM', 'sum', 'Count']) assert.equal(T.farHome(`=${f}('Price list'!A2:B9)`), `=${f}('#ab12cd34~k3x9'!A2:B9)`, f);      // all that a sum is given: one range, whatever the order of its columns
});
test('columns named apart and standing side by side there are one range again, also with a term of another source behind it', () => {
  on({ ...world, letters: { ab12cd34: { kept: [1, 0, 2], shown: [1, 0, 2] } } }); const typed = "=MAX(1,HSTACK('Price list'!B2:B9,'Price list'!A2:A9))", is = "=MAX(1,'#ab12cd34~k3x9'!A2:B9)";
  assert.equal(T.farHome(typed), is); assert.equal(T.farHome(`${typed}+'Plan Jan'!B2`), `${is}+'#tab1'!B2`); assert.equal(T.farHome(`='Plan Jan'!B2+${typed.slice(1)}`), `='#tab1'!B2+${is.slice(1)}`);
  const kept = "=MAX(1,HSTACK('#ab12cd34~k3x9'!B2:B9,'#ab12cd34~k3x9'!A2:A9))", said = "=MAX(1,'Price list'!A2:B9)"; assert.equal(T.farSpoken(kept), said); assert.equal(T.farSpoken(`${kept}+'#tab1'!B2`), `${said}+'Plan Jan'!B2`); assert.equal(T.farSpoken(`='#tab1'!B2+${kept.slice(1)}`), `='Plan Jan'!B2+${said.slice(1)}`);
});
test('what is gone: by the names it had last, never by its id', () => {
  both('=Rates!B2', "='#gone1'!B2", 'tab1'); both("='Old rates'!B2", "='#gone1'!B2"); both("='Old list'[Cost]", "='#gone2'[m5]");
  on(world); assert.equal(T.farSpoken("='#nobody9'!B2"), '=#REF!'); assert.equal(T.farSpoken("='#nobody9'[m0]"), "='#nobody9'[m0]");
  on({ ...world, list: [{ id: 'new1', name: 'Old list', cols: [col('m5', 'Cost')] }] }); assert.equal(T.farSpoken("='#gone2'[m5]"), "='#gone2'[m5]");      // another has those names now: typed back they would be another term
});
test('rows moved in the sheet that is read: the terms written for it are said anew and marked, no other', () => {
  const down = (area: string): string => area.replace(/\d+/g, (n) => String(+n + 1));
  assert.equal(T.farAreas("='#tab1~aaaaa11111'!B2+'#tab1'!B2+'#tab2~aaaaa11111'!B2", 'tab1', down, 'aaaaa11111', 'aaaaa22222'), "='#tab1~aaaaa22222'!B3+'#tab1'!B2+'#tab2~aaaaa11111'!B2");
  assert.equal(T.farAreas("='#tab1'!B2", 'tab1', () => '#REF!', '', 'k'), '=#REF!'); assert.equal(T.farAreas("='#tab1'!B2", 'tab1', () => false, '', 'k'), "='#tab1'!B2"); assert.equal(T.farAreas("=SUM('#tab1'!A2:C3)", 'tab1', () => 'HSTACK(A2:A3,C2:C3)', '', 'k'), "=SUM(HSTACK('#tab1~k'!A2:A3,'#tab1~k'!C2:C3))");
  assert.equal(T.farFits('aaaaa11111', 'aaaaa22222', true), true); assert.equal(T.farFits('aaaaa11111', 'aaaaa22222'), undefined); assert.equal(T.farFits('', '0000022222', true), true); assert.equal(T.farFits('aaaaa11111', 'bbbbb11111', true), false); assert.equal(T.farFits(undefined, ''), true);
});
test("a sheet's name stands bare where it can, else between ' and '", () => {
  for (const n of ['Rates', '_n', 'R.2', '地域', 'ABCD1', 'A12345678', 'Falsehood']) assert.equal(T.sheetSay(n), n);
  for (const n of ['A1', 'xfd1048576', 'TRUE', 'false', 'Two words', '1st', '', 'a-b']) assert.equal(T.sheetSay(n), `'${n}'`, n); assert.equal(T.sheetSay("It's Bob's"), "'It''s Bob''s'");
});
test('a column is kept by an id and a key alone: what only looks like one is a name', () => {
  assert.deepEqual(T.farOf('#ab12cd34', 'm3'), { s: 'ab12cd34', c: 'm3' });
  for (const [a, b] of [['#ab12cd34~k', 'm3'], ['#ab1', 'm3'], ['#ab12cd34ef567', 'm3'], ['x#ab12', 'm3'], ['#ab12 ', 'm3'], ['#AB12', 'm3'], ['#ab12', 'M3'], ['#ab12', ''], ['#ab12', 'm'.repeat(41)]] as const) assert.deepEqual(T.farOf(a, b), { n: a, h: b }, `${a} ${b}`);
  assert.deepEqual(T.farOf("It''s Bob''s", 'a]]b]]c'), { n: "It's Bob's", h: 'a]b]c' });
});
test('a text inside a formula names nothing, and a name that is no whole word is none', () => {
  on(world); for (const t of ['="Jan!B2"', '="it""s Jan!B2"', '=x.Jan!B2', '=$Jan!B2', "=''Jan!B2", '=éJan!B2', '=Jan!B2!C3', '=Jan!B2.x', '=Jan!B2(', "='[1]Jan'!B2", "='[1]Jan:Feb'!B2"]) assert.equal(T.farHome(t, 'tab1'), t);
  assert.equal(T.farHome('="Jan!B2"&Jan!B2', 'tab1'), '="Jan!B2"&\'#tab1\'!B2');
});
test('a file with no place that knows the sources: every formula stands as it is', () => {
  on({ none: 1, list: [] }); for (const t of ["='Price list'[Price]", '=Jan!B2', "='#ab12cd34'[m3]", "='#ab12cd34~k3x9'!B2"]) { assert.equal(T.farHome(t), t); assert.equal(T.farSpoken(t), t); }
  assert.deepEqual(T.fars("='#ab12cd34'[m3]"), [['ab12cd34', 'm3']]); assert.equal(T.farPast({ s: 'gone2', c: 'm5' }), null);
});
test('a formula that stopped halfway leaves nothing behind for the next one', () => {
  on(world); assert.throws(() => T.sheetEach('=Jan!B2+Feb!B2', () => { throw new Error('halfway'); }), /halfway/); assert.equal(T.farHome('=Jan!B2', 'tab2'), "='#tab1'!B2");
});
test('the set stands before the engine, and asks nothing of it while it is made', () => {
  const ask = new Proxy({ at: { host: null } }, { get: (o, k) => { assert.equal(k, 'at'); return o.at; } }), first = sourceTerms(ask);
  for (const k of ['farOf', 'farSay', 'areaOf', 'FAR_AT', 'NAME1', 'sheetSay', 'farHome', 'farSpoken', 'fmMask', 'sheetEach', 'runArea', 'AREA_RE', 'fars', 'farAreas', 'farFits', 'farRuns', 'farFind', 'farLow', 'farName', 'farPast', 'reads'] as const) assert.ok(first[k], `${k} is there as the engine is made`);
});
