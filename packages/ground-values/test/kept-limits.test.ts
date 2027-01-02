// The limits and the forms of the seven cleaners of step 59, by hand: how many, how long, and which letter still passes. The old lines answered each of these the same.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { KINDS, RULES, sets } from './handed-kept.ts';

type Any = any;
const P = sets(), B = P['collect-piece-cleaned'], F = P['filters-filter-cleaned'], M = P['handle-marks-person-moved'], J = P['judge-rules-cleaned'], A = P['masters-was-accepted-cleaned'], C = P['newer-kept-comparison-cleaned'], H = P['hero-band-kept'];
const many = (n: number, f: (i: number) => Any): Any[] => Array.from({ length: n }, (_, i) => f(i)), same = (a: unknown, b: unknown, why?: string) => assert.equal(JSON.stringify(a), JSON.stringify(b), why);
// The signs that are never seen: each becomes one blank, the first and the last of them too, and blanks side by side become one, wherever they stand.
const UNSEEN: [string, string][] = [['a\u0000b', 'a b'], ['a\u001fb', 'a b'], ['a\u0001\u0002b\u0003c', 'a b c'], ['  a   b  c ', 'a b c'], ['a!b', 'a!b']], MARKUP: [string, string][] = [['<a>b', 'a b'], ['a<b>c', 'a b c'], ['a=b;c', 'a=b;c']];

test('a name, wherever it is kept: no unseen sign, no second blank, and no longer than it may be', () => {
  const where: [string, number, (t: string) => unknown, boolean][] = [
    ['a piece of the basket', 80, (t) => B.one({ from: 'p', std: 's', name: t })!.name, true], ['a filter', 80, (t) => (F.clean({ begin: t }) as Any).begin, true], ['a mark', 60, M.one, true],
    ['a value of a rule', 120, (t) => J.val(t), false], ['a key of a list', 80, (t) => A.clean({ of: t }).of, false], ['a name typed', 200, (t) => A.add({}, t).add[0], false],
  ];
  for (const [what, long, of, markup] of where) {
    for (const [t, out] of [...UNSEEN, ...(markup ? MARKUP : [])]) assert.equal(of(t), out, `${what}: ${JSON.stringify(t)}`);
    if (!markup) assert.equal(of('<a> b'), '<a> b', `${what}: written as it is`);
    for (const n of [long - 1, long, long + 1]) assert.equal(of('n'.repeat(n)), 'n'.repeat(Math.min(n, long)), `${what}: ${n} letters`);
    assert.equal(of('東京 Ünï ' + String.fromCodePoint(0x1f600)), '東京 Ünï ' + String.fromCodePoint(0x1f600), what);
  }
  assert.equal(A.add({}, 'a\u007fb').add[0], 'a b'); assert.equal(A.add({}, 'a\u007fb\u007fc').add[0], 'a b c');
});

test('the basket: forty pieces, each once, a page and a tile by their letters, a chart of 6,000 letters', () => {
  const list = many(42, (i) => ({ from: 'p', std: 's' + i })); assert.equal(B.MAX, 40);
  assert.equal(B.clean({ list }).list.length, 40); same(B.add({ list: list.slice(0, 39) }, list[41]), { b: { list: [...list.slice(0, 39), list[41]], keep: 0 }, added: true, full: false });
  same(B.add({ list: list.slice(0, 40) }, list[41]), { b: { list: list.slice(0, 40), keep: 0 }, added: false, full: true }); same(B.add({ list }, list[3]).full, false, 'one that is there is never too many');
  for (const k of ['a', 'z', '0', '5', '9', 'aa', 'm5', 'az', 'a0', 'a9', 'a-', 'z'.repeat(61)]) { assert.ok(B.one({ from: k, std: 's' }), k); assert.equal(B.one({ from: 'p', std: 's', at: k })!.at, k); }
  for (const k of ['', '-a', 'A', 'aB', 'a_', '{', 'a{', ':', 'a:', '/', 'a/', '`', 'z'.repeat(62), 'a\nb']) assert.equal(B.one({ from: k, std: 's' }), null, k);
  for (const k of ['a', 'Z', '_', '-', '7', 's'.repeat(40)]) assert.equal(B.one({ from: 'p', std: k })!.std, k); for (const k of ['s'.repeat(41), 'a b', 'é']) assert.equal(B.one({ from: 'p', std: k }), null, k);
  const chart = (n: number) => ({ from: 'p', kpi: { t: 'q'.repeat(n - 8) } }); assert.equal(JSON.stringify(chart(6000).kpi).length, 6000); assert.equal(B.one(chart(6000))!.kpi.t.length, 5992); assert.equal(B.one(chart(6001)), null);
  const round: Any = {}; round.me = round; assert.equal(B.one({ from: 'p', kpi: round }), null, 'a chart nobody can write down is no piece'); assert.equal(B.one([{ from: 'p' }]), null);
  same(B.one({ from: 'p', kpi: { id: 1, tab: 1, at: 1, over: 1, hide: 1, shows: 1, se: 1, pk: 1, size: 'w4', m: 1 } }), { from: 'p', kpi: { size: 'w4', m: 1 } });
  for (const s of ['w3', 'w4', 'w5', 'w6', 'w8', 'w9', 'w12']) assert.equal(B.tile({ from: 'p', kpi: { size: s } }, 't')!.size, s); for (const s of ['w1', 'w2', 'w7', 'w10', 'w11', 'w33', 'W3', 'w3 ', '']) assert.equal(B.tile({ from: 'p', kpi: { size: s } }, 't')!.size, 'w6', s);
  same(B.tile({ from: 'p', kpi: { size: 'w9', m: 1 }, name: 'n' }, 't'), { id: 't', type: 'far', from: 'p', size: 'w9', kpi: { m: 1 } }); same(B.tile({ from: 'p', std: 's', name: 'n' }, 0), { id: '', type: 'far', from: 'p', size: 'w6', std: 's', name: 'n' });
  const b = { list: [{ from: 'p', std: 's' }, { from: 'q', std: 's' }, { from: 'r', std: 's', at: 'p' }] }; assert.equal(B.pages(b), 2); assert.equal(B.says(b), '3 from 2 dashboards'); assert.equal(B.says({ list: [b.list[0]] }), '1 from 1 dashboard'); assert.equal(B.says({}), '0 from 0 dashboards');
  assert.equal(B.sig({ from: 'p', std: 's' }), 'p' + String.fromCharCode(1) + 'ss'); assert.equal(B.sig({ from: 'p', kpi: { a: 1 } }), 'p' + String.fromCharCode(1) + 'k{"a":1}');
});

test('a filter: how far back, how many, and two ends the wrong way round', () => {
  const last = (of: string, n: Any, back?: Any): Any => F.clean({ of, last: n, back });
  for (const [of, most] of [['month', 60], ['quarter', 60], ['year', 60], ['day', 400], ['week', 400]] as const) {
    for (const [n, kept] of [[1, 1], [0.5, 1], [most - 1, most - 1], [most, most], [most + 1, most], [1e9, most]] as const) { same(last(of, n), { last: kept, of }); same(last(of, 2, n), { last: 2, of, back: kept }); }
    for (const n of [0, 0.4, -1, '5', NaN, null]) { assert.equal(last(of, n), null, `${of} ${n}`); same(last(of, 2, n), { last: 2, of }); }
  }
  assert.equal(last('hour', 2), null);
  for (const [n, kept] of [[1, 1], [999, 999], [1000, 1000], [1001, 1000]] as const) same(F.clean({ most: n }), { most: kept }); for (const n of [0, 0.4, '3']) assert.equal(F.clean({ most: n }), null);
  for (const [n, kept] of [[1, 1], [99, 99], [100, 100], [101, 100]] as const) same(F.clean({ top: n, by: 'a' }), { top: kept, by: 'a' }); for (const n of [0, 0.4]) assert.equal(F.clean({ top: n, by: 'a' }), null);
  for (const k of ['a', 'Z', '_', '~', '-', '5', 'k'.repeat(40)]) same(F.clean({ top: 5, by: k }), { top: 5, by: k }); for (const k of ['', 'a b', 'é', 'a.', 'k'.repeat(41), 5]) same(F.clean({ top: 5, by: k }), { top: 5 }, String(k));
  const months = ['2024-01', '2024-09', '2024-10', '2024-11', '2024-12'], wrong = ['2024-00', '2024-13', '2024-0:', '2024-1', '204-01', '20244-01', 'x2024-01', '2024-01x', '2024-0/']; same(F.clean({ last: 2, of: 'month', in: [...months, ...wrong] }), { last: 2, of: 'month', in: months });
  same(F.clean({ last: 2, of: 'day', in: [...months, ...wrong] }), { last: 2, of: 'day', in: months }); same(F.clean({ from: '2024-01', in: [...wrong] }), { from: '2024-01' });
  for (const [from, to, turned] of [['2024-02-01', '2024-01-31', true], ['2024-01-31', '2024-02-01', false], ['2024-06', '2024-06-15', false], ['2024-06-15', '2024-06', true], ['2024-06', '2024-06-01', false], ['2024-06-01', '2024-06', false], ['2024-01-01', '2024-01-01', false]] as const) same(F.clean({ from, to }), turned ? { from: to, to: from } : { from, to }, `${from} to ${to}`);
  same(F.clean({ from: '2024-02-30', to: '2024-03' }), { to: '2024-03' }); same(F.clean({ from: '2024-02-29', to: 'x' }), { from: '2024-02-29' }); same(F.clean({ min: 5, max: 1 }), { min: 1, max: 5 }); same(F.clean({ min: 0 }), { min: 0 }); same(F.clean({ min: 2, max: 2 }), { min: 2, max: 2 });
  same(F.clean({ over: 7, most: 3 }), { over: 1 }); same(F.clean({ in: ['a', 'a', 1, '1', null, {}], not: 1 }), { in: ['a', '1'], not: 1 }); same(F.clean({ in: ['a'] }), ['a']); assert.equal(F.clean({ in: [], not: 1 }), null); assert.equal(F.clean([]), null);
  same(F.clean(['constructor', '__proto__', 'constructor']), ['constructor', '__proto__']); for (const [v, r] of [[{ max: 0 }, true], [{ min: 1 }, true], [{ most: 1 }, true], [{ over: 1 }, true], [{ most: 0 }, false], [{ in: [] }, false], [[1], false], [null, false]] as const) assert.equal(F.figure(v), r, JSON.stringify(v));
});

test('a person\'s marks: 24 of them, whole per cents from -50 to 50, none of nought', () => {
  same([M.LIM, M.NM], [[-50, 50], 24]);
  const of = (n: number) => M.marks(Object.fromEntries(many(n, (i) => ['n' + i, 5]))); assert.equal(Object.keys(of(24)).length, 24); same(of(25), of(24)); assert.equal(Object.keys(M.marks({ z: 0, ...Object.fromEntries(many(25, (i) => ['n' + i, i ? 5 : 0])) })).length, 24, 'one of nought takes no place');
  for (const [v, p] of [[50, 50], [51, 50], [49.4, 49], [49.5, 50], [-50, -50], [-51, -50], [-49.6, -50], ['12', 12], ['x', 0], [Infinity, 0], [NaN, 0], [null, 0], [0.4, 0], [0.5, 1]] as const) assert.equal(M.pct(v) + 0, p, String(v));
  same(M.marks({ ' a ': 5, a: 9, '': 5, b: 0, c: -60, __proto__x: 3 }), { a: 5, c: -50, __proto__x: 3 }); assert.equal(M.by(200, 250), 25); assert.equal(M.by(200, 100), -50); assert.equal(M.by(0, 100), 0); assert.equal(M.by(-100, -120), 20); assert.equal(M.by('x', 5), 0); assert.equal(M.by(100, 'x'), -50);
});

test('a rule: 100 of them, 20 conditions, 3 results, 60 values, and two values the wrong way round', () => {
  const L = RULES.MOST, when = { join: 'and', of: [{ col: 'a', op: 'is', v: 1 }] }, cols = [{ key: 'r1', label: 'M', by: 'mark' }, { key: 'r2', label: 'S', by: 'set' }, { key: 'r3', label: 'G', by: 'group' }, { key: 'r4', label: 'T', by: 'set' }], mark = [{ do: 'mark', to: 'r1' }];
  assert.equal(J.clean({ cols, list: many(102, (i) => ({ id: 'u' + (i + 1), when, then: mark })) }).list.length, L.rules); assert.equal(J.clean({ cols, list: many(102, (i) => ({ id: 'u' + (i + 1), when, then: mark })) }).n, 100);
  const conds = (n: number) => ({ join: 'or', of: many(n, (i) => ({ col: 'a', op: 'is', v: i })) }); assert.equal(J.tree(conds(20)).of.length, 20); assert.equal(J.tree(conds(21)).of.length, 20); assert.equal(J.tree(conds(21), true).of.length, 21, 'a draft is never cut');
  const then = [{ do: 'mark', to: 'r1' }, { do: 'set', to: 'r2', v: 1 }, { do: 'group', to: 'r3', v: 'g' }, { do: 'set', to: 'r4', v: 2 }]; same(J.clean({ cols, list: [{ id: 'u1', when, then }] }).list[0]!.then, then.slice(0, 3)); assert.equal(J.clean({ cols, list: [{ id: 'u1', when, then: [then[1], { ...then[1], v: 9 }] }] }).list[0]!.then.length, 1);
  const values = many(62, (i) => 'v' + i); assert.equal(J.texts(values).length, 60); assert.equal(J.cond({ col: 'a', op: 'in', list: values })!.list.length, 60); assert.equal(J.cond({ col: 'a', op: 'in', list: values }, true)!.list.length, 62); same(J.texts(['a', 'A', ' a ', 'a  b', 'A B', 'b'], 2), ['a', 'a b']);
  same(J.texts(['constructor', '__proto__', '__proto__', 'Constructor']), ['constructor', '__proto__'], 'a name every object knows is a value like any other');
  for (const k of ['a', 'Z', '0', '_', '~', '-', 'k'.repeat(60)]) assert.ok(J.cond({ col: k, op: 'empty' }), k); for (const k of ['', 'a b', 'é', 'k'.repeat(61)]) assert.equal(J.cond({ col: k, op: 'empty' }), null, k);
  for (const id of ['u1', 'u0', 'u9', 'u123456']) assert.equal(J.loose({ id }).id, id); for (const id of ['u', 'u1234567', 'xu1', 'u1x', 'U1', 'u:', 'u/', 5]) { assert.equal(J.loose({ id }).id, '', String(id)); same(J.clean({ cols, list: [{ id, when, then: mark }] }).list, [], String(id)); }
  for (const key of ['r0', 'r9', 'r123456']) assert.equal(J.clean({ cols: [{ key, label: 'M', by: 'mark' }], list: [{ id: 'u1', when, then: [{ do: 'mark', to: key }] }] }).cols.length, 1, key); for (const key of ['r', 'r1234567', 'xr1', 'r1x', 'R1', 'r:']) assert.equal(J.clean({ cols: [{ key, label: 'M', by: 'mark' }], list: [{ id: 'u1', when, then: [{ do: 'mark', to: key }] }] }).cols.length, 0, key);
  same(J.clean({ n: 2, cols, list: [{ id: 'u7', when, then: mark }] }).n, 7); same(J.clean({ n: 12.9, cols: [{ key: 'r9', label: 'M', by: 'mark' }], list: [{ id: 'u7', when, then: [{ do: 'mark', to: 'r9' }] }] }).n, 12); same(J.clean({ cols: [{ key: 'r9', label: 'M', by: 'mark' }], list: [{ id: 'u7', when, then: [{ do: 'mark', to: 'r9' }] }] }).n, 9);
  for (const [v, v2, out] of [[5, 1, [1, 5]], [1, 5, [1, 5]], ['2024-06', '2024-01', ['2024-01', '2024-06']], ['2024-06-15', '2024-06', ['2024-06', '2024-06-15']], ['2024-06', '2024-06-15', ['2024-06', '2024-06-15']], ['2024-06', '2024-06-01', ['2024-06', '2024-06-01']], ['2024-06-01', '2024-06', ['2024-06-01', '2024-06']]] as const) { const c = J.cond({ col: 'a', op: 'between', v, v2 })!; same([c.v, c.v2], out, `${v} and ${v2}`); }
  for (const op of ['over', 'under', 'least', 'most']) { assert.equal(J.cond({ col: 'a', op, v: '5' }), null, op); same(J.cond({ col: 'a', op, v: '5' }, true), { col: 'a', op, v: '' }); assert.equal(J.cond({ col: 'a', op, v: 5 })!.v, 5); } for (const op of ['before', 'after']) { assert.equal(J.cond({ col: 'a', op, v: 'x' }), null, op); assert.equal(J.cond({ col: 'a', op, v: '2024-01' })!.v, '2024-01'); }
  const long = 'v'.repeat(121); assert.equal(J.val(long, true), long); assert.equal(J.cond({ col: 'a', op: 'between', v: long, v2: 1 }, true)!.v, ''); assert.equal(J.cond({ col: 'a', op: 'is', v: long }, true)!.v, long); assert.equal(J.named('n'.repeat(61)).length, 61); assert.equal(J.named('<n>'), 'n'); assert.equal(J.named('<' + 'n'.repeat(59)), 'n'.repeat(59)); assert.equal(J.named('<' + 'n'.repeat(60)), '<' + 'n'.repeat(60));
  for (const q of [{ col: 'a', op: 'over', v: 'x' }, { col: 'a', op: 'between', v: 'x', v2: 1 }, { col: 'a', op: 'in', list: [] }, { col: 'a', op: 'in', list: values }, { col: 'a', op: 'found' }, { col: 'a', op: 'is', v: 'v'.repeat(121) }]) same(J.cond(q, false), J.cond(q), 'no draft, said or not'); for (const q of [conds(21), { of: [{ of: [{ col: 'a', op: 'is', v: 1 }] }] }]) same(J.tree(q, false), J.tree(q)); same(J.texts(['v'.repeat(121)], 9, false), ['v'.repeat(120)]);
  same(J.tree({ col: 'a', op: 'is', v: 1 }), { join: 'and', of: [{ col: 'a', op: 'is', v: 1 }] }); const c = (v: number) => ({ col: 'a', op: 'is', v }), deep = { join: 'or', of: [c(1), { join: 'and', of: [c(2), { join: 'or', of: [c(3), c(4)] }] }] };
  same(J.tree(deep), { join: 'or', of: [{ col: 'a', op: 'is', v: 1 }, { col: 'a', op: 'is', v: 2 }] }, 'two deep at most, and a group of one is its one condition'); same(J.tree(deep, true), deep, 'a draft keeps its groups'); same(J.tree(deep, false), J.tree(deep)); const lone = { join: 'and', of: [{ join: 'or', of: [c(1)] }] }; for (const q of [lone, { join: 'or', of: [lone, c(2)] }, { join: 'and', of: [{ join: 'or', of: [c(1), c(2)] }] }]) same(J.tree(q, false), J.tree(q)); same(J.tree(lone), { join: 'and', of: [c(1)] }); assert.equal(J.levels(deep), 3); assert.equal(J.flat(deep).length, 4);
  same(J.tree({ ...c(1), of: [c(2)] }), { join: 'and', of: [c(2)] }, 'what has conditions of its own is a group, whatever else it has');
  same(J.tree({ join: 'and', of: [{ join: 'or', of: [c(1), c(2)] }, { join: 'or', of: [c(3), c(4)] }] }), { join: 'and', of: [{ join: 'or', of: [c(1), c(2)] }, { join: 'or', of: [c(3), c(4)] }] });
  const two = J.clean({ cols: [cols[2], { key: 'r5', label: 'H', by: 'group' }, { key: 'r6', label: ' g ', by: 'set' }], list: [{ id: 'u1', when, then: [{ do: 'group', to: 'r3', v: 'g' }] }, { id: 'u2', when, then: [{ do: 'group', to: 'r5', v: 'g' }] }] }); same([two.cols.length, two.list.length], [1, 1], 'one grouping a set, and a heading once');
});

test('names that were accepted: a name once, the later right name wins, nothing that says nothing', () => {
  same(A.clean({ took: [['a', 'x'], ['b', 'y'], ['a', 'z'], ['c', 'c'], ['n/a', 'x'], ['d', 'TBD'], ['e']], left: ['a', 'f', 'f', ''], add: ['g', 'g', 'n/a'] }), { of: '', list: '', col: '', took: [['a', 'z'], ['b', 'y']], left: ['f'], add: ['g'] });
  const name = ' A  B\u0007 '; same(A.take({}, name, 'x').took, [[name, 'x']], 'a name stands as its source writes it'); same(A.take({ took: [['a', 'x']] }, 'a', '').took, []); same(A.take({ took: [['a', 'x'], ['b', 'y']] }, 'a', 'z').took, [['b', 'y'], ['a', 'z']]);
  same(A.leave({ took: [['a', 'x']], left: ['b'] }, 'a'), { of: '', list: '', col: '', took: [], left: ['b', 'a'], add: [] }); same(A.leave({ left: ['a', 'b'] }, 'a', false).left, ['b']); same(A.leave({ took: [['a', 'x']] }, 'a', false).took, [['a', 'x']]);
  same(A.add({ left: ['n'], took: [['n', 'x']] }, ' n '), { of: '', list: '', col: '', took: [], left: [], add: ['n'] }); same(A.add({ left: ['n/a'] }, 'n/a').add, []); same(A.add({ took: [['', 'x']] }, '').add, []); same(A.accept({}, [{ name: 'a', to: 'x' }, { name: 'b' }, ['c', 'd'], null]).took, [['a', 'x']]);
  same(A.entries(['a', { name: 'b', n: 4, ix: 9 }, 'a', 'n/a', '', { name: 'c', n: '4' }]), [{ name: 'a', n: 1, ix: 0 }, { name: 'b', n: 4, ix: 9 }, { name: 'c', n: 1, ix: 5 }]); same(A.listed(['a', 'b'], { add: ['b', 'c'] }), ['a', 'b', 'c']); same(A.listed([], { add: ['c', 'd'] }), ['c', 'd']);
});

test('a comparison: 80 finds, 3 examples, 4 sentences, each text at its own length, the finds in the order of their kinds', () => {
  const of = (finds: Any[], more = {}): Any => C.clean({ v: 1, finds, ...more }), x = (n: number) => 'x'.repeat(n), one = (f: Any): Any => of([f]).finds[0];
  for (const [n, kept] of [[79, 79], [80, 80], [81, 80]] as const) assert.equal(of(many(n, () => ({ kind: 'rows-in', n: 1 }))).finds.length, kept); for (const v of [0, 2, '1', true]) assert.equal(C.clean({ v, finds: [] }), null);
  same(of([...KINDS].reverse().map((kind) => ({ kind, n: 1, key: 'a', low: 0, high: 1, was: 0, now: 1 }))).finds.map((f: Any) => f.kind), KINDS); same(one({ kind: 'rows-in', n: 2, examples: many(5, (i) => ({ row: i + 1, says: many(6, (k) => 's' + k) })) }).examples, many(3, (i) => ({ row: i + 1, says: ['s0', 's1', 's2', 's3'] })));
  const e = (kind: string, ex: Any): Any => one({ kind, n: 1, key: 'a', low: 0, high: 1, examples: [ex] }).examples[0], t: Any = { key: x(130), label: x(130), was: x(130), now: x(130), name: x(130), like: x(130), n: 1, row: 1, v: 1, says: [x(130)] }, lens = (o: Any) => Object.fromEntries(Object.entries(o).filter(([, v]) => typeof v === 'string').map(([k, v]) => [k, (v as string).length]));
  same(lens(e('cols-in', t)), { key: 40, label: 60 }); same(lens(e('cols-out', t)), { key: 40, label: 60 }); same(lens(e('cols-renamed', t)), { key: 40, was: 60, now: 60 }); same(lens(e('values', t)), { name: 120 }); same(lens(e('alike', t)), { name: 120, like: 120 }); assert.equal(e('far', t).says[0].length, 60);
  same(lens(one({ kind: 'values', n: 1, key: x(41), label: x(61) })), { kind: 6, key: 40, label: 60 }); assert.equal(of([], { by: x(41) }).by.length, 40); same(one({ kind: 'twice', n: 1, key: 'a', of: 5, was: 3, examples: [{ name: 'q', n: 2 }] }), { kind: 'twice', n: 1, key: 'a', label: '', of: 5, examples: [{ name: 'q', n: 2 }] }); same(one({ kind: 'twice', n: 1, was: 3, examples: [{ name: 'q', n: 2, row: 4 }] }), { kind: 'twice', n: 1, was: 3, examples: [{ row: 4, says: [] }] });
  for (const [v, n] of [[0, 0], [0.9, 0], [1, 1], [3.9, 3], [-1, 0], ['3', 0], [Infinity, 0]] as const) assert.equal(of([], { rows: { was: v } }).rows.was, n, String(v)); for (const c of ['list:a', 'between:a', 'unique:a']) assert.equal(one({ kind: 'values', n: 1, key: 'a', check: c }).check, c); for (const c of ['other:a', 'xlist:a', 'list:b', 'lista', 'list', 'listx:a', 5]) assert.equal('check' in one({ kind: 'values', n: 1, key: 'a', check: c }), false, String(c));
  assert.equal(of([], { by: ' ' + x(40) }).by, x(40), 'the blank at its beginning is no letter of it'); for (const by of [true, {}, ['a'], null]) assert.equal(of([], { by }).by, '', String(by));
  assert.equal('first' in of([], { first: 1 }), false); assert.equal(of([], { first: true }).first, true); same(of([{ kind: 'far', n: 1, key: 'a', low: 1 }, { kind: 'total', n: 1, key: 'a', was: 1 }, { kind: 'values', n: 1 }, { kind: 'rows-in', n: 0 }, { kind: 'x', n: 1 }]).finds, []); same(one({ kind: 'rows-in', n: 1, examples: [{ row: 1, says: [' a  b\n c ', '', 5, null] }] }).examples[0].says, ['a b c', '5']);
});

test('the ground of the home\'s band: a gradient\'s angle a quarter round, a picture in the gradient\'s place', () => {
  const a = 'aa', b = 'bb', g = (o: Any): Any => H.bandGround({ g: { s: [{ p: 0, c: a }, { p: 100, c: b }], ...o } }), plain = { id: 'ground', k: 'text', x: 0, y: 0, w: 1, h: 1, paras: [] };
  for (const [angle, ga] of [[180, undefined], [90, 0], [0, 270], [undefined, 270], [270, 180], [45, 315], [540, undefined], [91, 1]] as const) assert.equal(g({ a: angle }).f.ga, ga, String(angle)); assert.equal(g({ k: 'rad' }).f.grad, 'rad'); assert.equal('grad' in g({ k: 'lin' }).f, false);
  same(g({ a: 180 }).f, { fill: 'AA', fill2: 'BB', gs: [{ p: 0, c: 'AA' }, { p: 100, c: 'BB' }] }); same(H.bandGround({ g: { s: [{ p: 0, c: a }] }, colour: b }).f, { fill: 'BB' }, 'one stop is no gradient'); same(H.bandGround({}), plain); same(H.bandGround({ colour: a }), { ...plain, f: { fill: 'AA' } });
  const pic = { src: 'data:x', at: [1] }, rec = { g: { k: 'rad', a: 0, s: [{ c: a }, { c: b, a: 30 }] }, pic }, out: Any = H.bandGround(rec); same(out, { ...plain, f: { fill: 'AA' }, pic }); assert.notEqual(out.pic, pic, 'a copy, so Undo keeps its own'); same((H.bandGround({ ...rec, colour: b }) as Any).f, { fill: 'BB' }); same(H.bandGround({ pic }), { ...plain, pic }); same(H.bandGround({ pic: { src: 5 }, colour: a }), { ...plain, f: { fill: 'AA' } });
});
