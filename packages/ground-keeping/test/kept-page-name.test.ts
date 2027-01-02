// The name a page's answers are kept under, letter by letter. What is written out here is never made from the code: another name for the same lines costs time, the same name for other lines shows yesterday's figures as today's.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ledgerBook } from '@madav-studio/ground-counting';
import { pageAnswersNamed, type PageAnswersAsk } from '../src/index.ts';

type Raw = any;
const MARK = 'k3j5h2k3', THEIRS = 'zz99zz99';
// A source whose head has every field the name is made of, and one it is joined to. Written anew for each asking, so nothing is remembered between two.
const source = (): Raw => ({
  title: 'Sales', source: 'sales.xlsx', rows: { v: MARK, n: 3 }, cols: ['region', 'month', 'amount', 'cost', 'share'], sums: ['amount', 'cost'], avg: ['cost'], month: 'month', kinds: { region: 'text', cost: 'money' },
  calc: [{ id: 'share', is: '[amount]/[cost]' }], names: { amount: 'Turnover' }, links: [{ id: 'l1', a: 'region', b: 'area', to: 'plan' }], look: { mine: { band: 2 }, other: 1 }, over: { share: ['amount', 'cost'] },
  dims: { region: ['North', 'South'], month: ['2026-01', '2026-02'] }, of: { id: 'src1' },
});
const plan = (): Raw => ({ title: 'Plan', rows: { v: THEIRS }, cols: ['area', 'goal'], dims: { area: ['North'] } });
const ask = (o: Partial<PageAnswersAsk> = {}): PageAnswersAsk => { const L = ledgerBook(); return { mark: () => '', ledger: () => L, part: () => 100000, derive: (b) => b, kept: () => null, ...o }; };
// a ledger whose print is the text itself, so that the name can be read
const bare = { print: (v: unknown) => (typeof v === 'string' ? `<${v}>` : JSON.stringify(v)), once: (_: unknown, key: string, work: () => string) => { assert.equal(key, '\u0001names'); return work(); } };
const name = (change: (s: Raw, p: Raw) => void = () => {}, o: Partial<PageAnswersAsk> = {}) => { const s = source(), p = plan(); change(s, p); return pageAnswersNamed(ask(o)).linesOf('dash', s, s, { data: (id) => (id === 'plan' ? p : null) }); };
const said = (change?: (s: Raw, p: Raw) => void, o: Partial<PageAnswersAsk> = {}): string => name(change, { ledger: () => bare, ...o })!.made;

const ALL = 'k3j5h2k3.<[["region","month","amount","cost","share"],["amount","cost"],["cost"],"month",{"region":"text","cost":"money"},[{"id":"share","is":"[amount]/[cost]"}],{"amount":"Turnover"},'
  + '[[{"id":"l1","a":"region","b":"area","to":"plan"},"zz99zz99"]],["month:[[\\"2026-01\\",\\"2026-02\\"]]","region:[[\\"North\\",\\"South\\"]]"],{"band":2},{"share":["amount","cost"]}]>';

test('a head with every field: the record, the mark, a point, and the one written list in its order', () => {
  assert.deepEqual(name(), { id: 'page-src1', made: 'k3j5h2k3.1m4r66tn43zuf-97' });
  assert.equal(said(), ALL);
});
test('a head with the least: every field that is not there has its place', () => {
  const least = (o: Partial<PageAnswersAsk>) => pageAnswersNamed(ask(o)).linesOf('ab12', { rows: { v: MARK } }, { cols: ['n'] });
  assert.deepEqual(least({ ledger: () => bare }), { id: 'page-ab12', made: 'k3j5h2k3.<[["n"],[],[],"",null,[],null,[],[]]>' });
  assert.deepEqual(least({}), { id: 'page-ab12', made: 'k3j5h2k3.irjwdvxroumi-z' });
});
test('the record is the source\'s own: of a page made of another one, that one\'s', () => {
  for (const [of, id] of [[{ id: 'src1' }, 'page-src1'], [{ id: '' }, 'page-dash'], [{}, 'page-dash'], [undefined, 'page-dash'], ['src1', 'page-dash']]) assert.equal(name((s) => { s.of = of; })!.id, id);
  assert.equal(said((s) => { s.of = { id: 'src2' }; }), ALL, 'whose page it is says nothing of its lines');
});
test('the look and the divisions stand at the end, and only where there is one', () => {
  const end = ALL.slice(0, ALL.indexOf(',{"band":2}')), cases: [(s: Raw) => void, string][] = [
    [(s) => { delete s.look; delete s.over; }, ']>'], [(s) => { s.look = { other: 1 }; delete s.over; }, ']>'], [(s) => { delete s.look; }, ',{"share":["amount","cost"]}]>'], [(s) => { delete s.over; }, ',{"band":2}]>'], [(s) => { s.look = null; s.over = null; }, ']>'],
  ];
  for (const [change, last] of cases) assert.equal(said(change), end + last);
});
test('a join is the link and the mark of the joined source\'s rows, "" where there is none', () => {
  const joined = (change: (s: Raw, p: Raw) => void, o?: Partial<PageAnswersAsk>): string => /\},(\[\[.*?\]\]|\[\]),\["month:/.exec(said(change, o))![1]!;
  assert.equal(joined(() => {}), '[[{"id":"l1","a":"region","b":"area","to":"plan"},"zz99zz99"]]');
  assert.equal(joined((s) => { s.links[0].to = 'gone'; }), '[[{"id":"l1","a":"region","b":"area","to":"gone"},""]]'); assert.equal(joined((_, p) => { p.rows.v = 'short'; }), '[[{"id":"l1","a":"region","b":"area","to":"plan"},""]]');
  assert.equal(joined((_, p) => { p.rows = [[1]]; }, { mark: (rows) => (rows.length === 1 ? 'abc123' : '') }), '[[{"id":"l1","a":"region","b":"area","to":"plan"},"abc123"]]', 'rows that are read are asked of the store');
  assert.equal(joined((_, p) => { p.rows = [[1]]; }, { mark: () => undefined }), '[[{"id":"l1","a":"region","b":"area","to":"plan"},null]]', 'a store that answers nothing at all: as the old lines had it');
  for (const none of [undefined, null, 'x', {}, []]) assert.equal(joined((s) => { s.links = none; }), '[]'); assert.equal(joined((s) => { s.links = [null, { to: 'plan' }]; }), '[[null,""],[{"to":"plan"},"zz99zz99"]]');
  const s = source(), made = (P: Raw): string => pageAnswersNamed(ask({ ledger: () => bare })).linesOf('dash', s, s, P)!.made; for (const P of [null, undefined, {}]) assert.ok(made(P).includes('"to":"plan"},""]]'), 'no page to ask');
});
test('the groupings stand sorted by their key, each with the print of its names, and with its key alone where it is longer than a part or no list', () => {
  const groups = (dims: Raw, part: Raw = 3): string => said((s) => { s.dims = dims; delete s.links; }, { part: () => part }).split('{"amount":"Turnover"},[],')[1]!.split(',{"band"')[0]!;
  assert.equal(groups({ b: ['x'], a: ['y', 'z'] }), '["a:[[\\"y\\",\\"z\\"]]","b:[[\\"x\\"]]"]'); assert.equal(groups({ 10: ['x'], 9: ['y'] }), '["10:[[\\"x\\"]]","9:[[\\"y\\"]]"]', 'by their letters');
  assert.equal(groups({ a: ['1', '2', '3'], b: ['1', '2', '3', '4'], c: [], d: null, e: 'x', f: { length: 1 } }), '["a:[[\\"1\\",\\"2\\",\\"3\\"]]","b:","c:[[]]","d:","e:","f:"]'); for (const none of [undefined, null, 'x', 5]) assert.equal(said((s) => { s.dims = none; }).includes(',[],{"band"'), true);
  for (const part of [0, null, undefined, NaN]) { const long = (n: number): boolean => said((s) => { s.dims = { a: Array.from({ length: n }, () => 1) }; }, { part: () => part }).includes('"a:[['); assert.ok(long(100000) && !long(100001), 'a hundred thousand where nobody says how many'); }
});
test('only six to thirty small letters and figures are a mark, and without one nothing is kept', () => {
  const of = (v: unknown) => name((s) => { s.rows = { v }; }); for (const v of ['abc123', 'a'.repeat(30), '000000']) assert.ok(of(v)!.made.startsWith(`${v}.`));
  for (const v of ['abc12', 'a'.repeat(31), 'ABC123', 'abc-123', ' abc123', '', null, undefined, 1234567, ['abc123']]) assert.equal(of(v), null, String(v)); for (const rows of [null, undefined, 'abc123', 5]) assert.equal(name((s) => { s.rows = rows; }), null);
  assert.ok(name((s) => { s.rows = [[1]]; }, { mark: () => 'abc123' })!.made.startsWith('abc123.')); for (const none of ['', null, undefined, 5]) assert.equal(name((s) => { s.rows = [[1]]; }, { mark: () => none }), null);
  let asked = 0; name(() => {}, { mark: () => { asked++; return 'abc123'; } }); assert.equal(asked, 0, 'the store is asked of a list of rows alone');
});
test('without a ledger, a head worked out or a list of columns there is no name', () => {
  for (const ledger of [null, undefined, {}, { once: bare.once }]) assert.equal(name(() => {}, { ledger: () => ledger }), null); const s = source(), { linesOf } = pageAnswersNamed(ask());
  for (const d of [null, undefined, {}, { cols: 'n' }, { cols: null }]) assert.equal(linesOf('dash', s, d, null), null); assert.ok(linesOf('dash', s, { cols: [] }, null)); assert.equal(linesOf('dash', null, s, null), null);
});
test('one thing changed is another name, each of them and no two alike', () => {
  const one: [string, (s: Raw, p: Raw) => void][] = [
    ['the rows written anew', (s) => { s.rows.v = 'k3j5h2k4'; }], ['a column added', (s) => { s.cols.push('tax'); }], ['a column gone', (s) => { s.cols.pop(); }], ['two columns changed round', (s) => { s.cols.reverse(); }],
    ['a sum more', (s) => { s.sums.push('share'); }], ['a sum less', (s) => { s.sums.pop(); }], ['no sums', (s) => { delete s.sums; }], ['another one averaged', (s) => { s.avg = ['amount']; }], ['none averaged', (s) => { s.avg = []; }], ['another month', (s) => { s.month = 'region'; }], ['no month', (s) => { delete s.month; }],
    ['another kind', (s) => { s.kinds.cost = 'figure'; }], ['a kind more', (s) => { s.kinds.month = 'text'; }], ['no kinds', (s) => { delete s.kinds; }], ['a formula changed', (s) => { s.calc[0].is = '[cost]/[amount]'; }], ['a column of one\'s own more', (s) => { s.calc.push({ id: 'x', is: '1' }); }], ['none of one\'s own', (s) => { s.calc = []; }],
    ['another name given', (s) => { s.names.amount = 'Sales'; }], ['a rename more', (s) => { s.names.cost = 'Cost'; }], ['no renames', (s) => { delete s.names; }], ['a join more', (s) => { s.links.push({ id: 'l2', a: 'month', b: 'area', to: 'plan' }); }], ['no join', (s) => { s.links = []; }], ['joined on another column', (s) => { s.links[0].b = 'goal'; }],
    ['the joined source\'s rows written anew', (_, p) => { p.rows.v = 'zz99zz98'; }], ['the joined source without a mark', (_, p) => { delete p.rows; }], ['a value of a grouping', (s) => { s.dims.region[1] = 'East'; }], ['a value more', (s) => { s.dims.region.push('East'); }], ['two values changed round', (s) => { s.dims.region.reverse(); }], ['a grouping more', (s) => { s.dims.cost = ['1']; }], ['a grouping gone', (s) => { delete s.dims.month; }],
    ['another look', (s) => { s.look.mine.band = 3; }], ['no look', (s) => { delete s.look.mine; }], ['another division', (s) => { s.over.share = ['cost', 'amount']; }], ['no division', (s) => { delete s.over; }], ['neither look nor division', (s) => { delete s.look; delete s.over; }],
  ];
  const met = new Map<string, string>([[name()!.made, 'nothing changed']]);
  for (const [what, change] of one) { const made = name(change)!.made; assert.equal(met.get(made), undefined, `${what} gives the name of: ${met.get(made)}`); met.set(made, what); assert.equal(name(change)!.made, made, `${what}: the same in the next visit`); }
  assert.equal(met.size, one.length + 1); for (const same of [(s: Raw) => { s.title = 'Other'; }, (s: Raw) => { s.look.other = 2; }, (s: Raw) => { s.charts = []; }, (s: Raw) => { s.dims = { month: s.dims.month, region: s.dims.region }; }]) assert.equal(name(same)!.made, name()!.made, 'what the lines are not made from');
});
test('a long grouping is printed once, whatever is asked of it again', () => {
  const L = ledgerBook(), prints: unknown[] = [], s = source(), { linesOf } = pageAnswersNamed(ask({ ledger: () => ({ once: L.once, print: (v: unknown) => { prints.push(v); return L.print(v); } }) })), P = { data: plan };
  const first = linesOf('dash', s, s, P); assert.equal(prints.length, 3); assert.deepEqual(linesOf('dash', s, s, P), first); assert.equal(prints.length, 4, 'the list of two groupings is not gone through again');
});

// ---- the kept answers read ahead
const ahead = (o: Partial<PageAnswersAsk> = {}, id: Raw = 'dash', P: Raw = { data: (x: string) => (x === 'plan' ? plan() : source()) }) => { const read: unknown[] = []; const back = pageAnswersNamed(ask({ kept: () => ({ lines: (...a) => read.push(a) }), ...o })).ahead(id, P); return { back, read }; };
test('the kept answers are read ahead under that very name', () => {
  assert.deepEqual(ahead(), { back: 'page-src1', read: [['page-src1', name()!.made]] });
  assert.deepEqual(ahead({ derive: (b) => ({ ...b, cols: ['n'] }) }).read, [['page-src1', name((s) => { s.cols = ['n']; })!.made]], 'of the head with the reader\'s own columns worked out');
});
test('nothing is read where there is no name, no page or no kept answers, and nothing stops', () => {
  for (const [what, o, id, P] of [['no mark', { derive: (b: Raw) => { b.rows = null; return b; } }], ['a source that cannot be worked out', { derive: () => { throw new TypeError('sources'); } }], ['a ledger that stops', { ledger: () => { throw new Error('ledger'); } }], ['no ledger', { ledger: () => null }], ['no address', {}, ''], ['no pages', {}, 'dash', null], ['a page that is gone', {}, 'dash', { data: () => null }]] as [string, Raw, Raw, Raw][]) assert.deepEqual(ahead(o, id, P), { back: '', read: [] }, what);
  for (const kept of [null, undefined, {}]) { let worked = 0; assert.equal(ahead({ kept: () => kept, derive: (b) => { worked++; return b; } }).back, ''); assert.equal(worked, 0, 'and nothing is worked out for it'); }
});
test('only making the name is caught: pages that stop, and kept answers that stop, are heard', () => {
  assert.throws(() => ahead({}, 'dash', { data: () => { throw new Error('the pages'); } }), /the pages/); assert.throws(() => ahead({ kept: () => { throw new Error('their home'); } }), /their home/);
  assert.throws(() => ahead({ kept: () => ({ lines: () => { throw new Error('the kept answers'); } }) }), /the kept answers/); assert.throws(() => name(() => {}, { ledger: () => ({ print: () => { throw new Error('the print'); }, once: () => '' }) }), /the print/, 'who asks for the name by itself hears all');
});
test('each thing of the page is asked at each call, and none as it is made', () => {
  const asked: string[] = [], L = ledgerBook(), note = <T>(what: string, v: T): T => { asked.push(what); return v; }; let there = false;
  const made = pageAnswersNamed({ mark: () => note('mark', there ? 'abc123' : ''), ledger: () => note('ledger', there ? L : undefined), part: () => note('part', undefined), derive: (b) => note('derive', b), kept: () => note('kept', there ? { lines: () => {} } : undefined) });
  assert.deepEqual(asked, []); const P = { data: () => ({ ...source(), rows: [[1]], links: [] }) }; assert.equal(made.ahead('dash', P), ''); assert.deepEqual(asked.splice(0), ['kept']); assert.equal(made.linesOf('dash', P.data(), P.data(), P), null); assert.deepEqual(asked.splice(0), ['ledger', 'mark']);
  there = true; for (let i = 0; i < 2; i++) { assert.equal(made.ahead('dash', P), 'page-src1'); assert.deepEqual(asked.splice(0), ['kept', 'derive', 'ledger', 'mark', 'part']); }
});
