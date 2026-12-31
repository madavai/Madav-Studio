// Stands in for what the rules of a source are handed (the exact adding, how a heading is compared, a sentence cut into words), and asks each set of rules with plain values alone, so the
// same questions could be put to the old lines and are put to the new ones. Change it, and the answers in `old/` no longer hold.
import * as words from '@madav-studio/ground-words';
import { changedRows, matchHeads, rowKey } from '../src/index.ts';
import { filterCleaners, judgeCleaners, masterCleaners } from './handed-cleaners.ts';

type Any = any;
const S = 10000, MOST = 9007199254740991;
function add(a: number, x: number): number {                          // as whole ten-thousandths where both are, else as they come
  if (a == null) a = 0;
  if (typeof x === 'number') { const nx = Math.round(x * S), na = a === 0 ? 0 : Math.round(a * S), n = na + nx; if (nx / S === x && na / S === a && Math.abs(nx) <= MOST && Math.abs(na) <= MOST && Math.abs(n) <= MOST) return n / S; }
  return a + x;
}
export const exact = { S, add, word: (t: string) => String(t).charAt(0).toLowerCase() + String(t).slice(1) };
export const SIGNS = { EUR: '€', USD: '$', GBP: '£', CHF: 'CHF ' };
const header = (v: unknown): string => String(v == null ? '' : v).normalize('NFC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]/gu, '');
const tidy = (v: unknown): string => String(v == null ? '' : v).replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);
const two = (n: number): string => (n < 10 ? '0' : '') + n;
export const sources = {
  header, tidy,
  figWords(x: number, f: Any): string | null {
    if (f.k === 'cur') return (x < 0 ? '-' : '') + ((SIGNS as Any)[f.cur] || f.cur || '') + Math.abs(x).toFixed(f.d == null ? 2 : f.d);
    const s = Math.round(Math.abs(x) * 86400); return (x < 0 ? '-' : '') + Math.floor(s / 3600) + ':' + two(Math.floor(s / 60) % 60) + (s % 60 ? ':' + two(s % 60) : '');
  },
  heads: (id: Any, title: Any, d: Any) => ({ id: String(id), title: String(title || ''), cols: ((d && d.cols) || []).map((k: string) => ({ key: String(k), label: d.labels && d.labels[k] != null ? String(d.labels[k]) : String(k), kind: d.month && k === d.month ? 'month' : (d.sums || []).includes(k) ? 'sum' : (d.dims || {})[k] ? 'dim' : 'other' })) }),
  linkable(me: Any, others: Any[]) {
    const prep = (x: Any): Any[] => ((x && x.cols) || []).map((c: Any) => ({ key: String(c.key), kind: c.kind, h: header(c.label) })).filter((c: Any) => c.h && c.kind === 'dim');
    return { offers: (others || []).filter((o) => o && (!me || o.id !== me.id)).map((o) => ({ id: o.id, on: prep(me).flatMap((a) => prep(o).filter((b) => b.h === a.h).slice(0, 1).map((b) => ({ a: a.key, b: b.key }))) })).filter((o) => o.on.length) };
  },
  dayAt: (d: Any, k: string): number => ((d && d.told) || []).includes(k) || ((d && d.sums) || []).includes(k) ? -1 : ((d && d.said) || []).indexOf(k) < 0 ? -1 : d.cols.length + d.said.indexOf(k),
  labelled: (head: string[]): string[] => { const used: Any = Object.create(null); return head.map((t, i) => { const b = String(t).trim() || 'Column ' + (i + 1); let l = b, n = 1; while (used[l.toLowerCase()]) l = b + ' ' + (++n); used[l.toLowerCase()] = 1; return l; }); },
  cells: (d: Any, o: Any): string[][] => d.rows.slice(o.from || 0, o.to == null ? undefined : o.to).map((r: Any[]) => d.cols.map((k: string, j: number) => { const v = r[j]; return v == null ? '' : (d.dims || {})[k] ? String(d.dims[k][v] ?? '') : String(v); })),
};
export const versions = { match: (was: string[], now: string[]) => matchHeads(was, now, sources.labelled), rowKey, changed: changedRows };
const day = (n: number): string => { const d = new Date((Math.floor(n) - 25569) * 86400000); return d.toISOString().slice(0, 10); };
export const periods = {
  offers: (days: boolean) => (days ? ['y', 'q', 'm', 'w', 'd'] : ['y', 'q', 'm']), word: (g: string) => 'by ' + g, day, name: (k: string) => '<' + k + '>',
  key: (d: string, g: string): string => (g === 'y' ? String(d).slice(0, 4) : g === 'q' ? String(d).slice(0, 4) + '-Q' + Math.ceil(+String(d).slice(5, 7) / 3) : g === 'm' ? String(d).slice(0, 7) : g === 'w' ? 'w' + Math.floor(Date.parse(d) / 604800000) : String(d)),
};
const WORD = /[\p{L}\p{N}]+(?:[.'][\p{L}\p{N}]+)*/gu;
export const phrase = { words: (text: string) => [...String(text || '').matchAll(WORD)].map((m) => ({ t: m[0], s: m[0].toLowerCase().replace(/(.{3,}?)(ies|es|s|ed|ing)$/, '$1'), at: m.index, end: m.index + m[0].length })) };
export { words };

// What an answer is, as plain values: a list of numbers, a map or a set as a list, a function left out.
export function plain(v: Any, deep = 0): Any {
  if (v === undefined || v === null || typeof v !== 'object') return typeof v === 'function' ? 'a function' : v;
  if (deep > 12) return 'too deep';
  if (ArrayBuffer.isView(v)) return Array.from(v as Any);
  if (Array.isArray(v)) return Array.from(v, (x) => plain(x, deep + 1));
  if (v instanceof Map) return [...v].map((x) => plain(x, deep + 1));
  if (v instanceof Set) return [...v].map((x) => plain(x, deep + 1));
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, plain(x, deep + 1)]));
}
type Asked = Record<string, (...given: Any[]) => Any>;
const all = (api: Any, names: string[]): Asked => Object.fromEntries(names.map((n) => [n, (...given: Any[]) => plain(api[n](...given))]));

// A list of lines and some of them, by their places (-1: a line that is not one of them); one after the other, for the columns are remembered.
export const columnsAsked = (K: Any): Asked => ({
  columns(every: Any, on: boolean, acts: [string, ...Any[]][]) {
    K.on = on;
    try {
      return acts.map(([what, ...a]) => {
        if (what === 'lines') return plain(K.lines(every, a[0] === 'all' ? every : a[0].map((i: number) => (i < 0 ? ['no line'] : every[i]))));
        if (what === 'sums') { const o = { ...a[0] }; for (const k of ['ln', 'a1', 'a2']) if (o[k]) o[k] = Int32Array.from(o[k]); if (o.v) o.v = Float64Array.from(o.v); return plain(K.sums(o)); }
        const x = K[what](every, a[0]); return [plain(x), x === K[what](every, a[0])];
      });
    } finally { K.on = true; }
  },
});
export const ledgerAsked = (make: () => Any): Asked => ({
  sig: (v: Any) => make().sig(v), print: (v: Any) => make().print(v), twice: (v: Any) => make().twice(v), mix: (v: Any) => make().mix(v),
  copy(v: Any) { const L = make(), c = L.copy(v); return [plain(c), c === v, !!c && typeof c === 'object' && !!v && c[Object.keys(v)[0]!] === v[Object.keys(v)[0]!]]; },
  // Books and lists worked out once: each act on one of three lists.
  book(o: Any, acts: [string, ...Any[]][]) {
    const L = make(), kept = new Map<string, Any>(), lists = [[1, 2], [3], ['x']], said: Any[] = [];
    const B = L.book(o && { ...o, ...(o.kept ? { kept: () => ({ get: (n: string, s: string) => kept.get(n + s), put: (n: string, s: string, a: Any) => kept.set(n + s, a) }) } : {}) });
    for (const [what, i, k, v] of acts) {
      if (what === 'ask') { let made = 0; const a = B.ask(i < 0 ? 5 : lists[i], k, () => { made += 1; return structuredClone(v); }); said.push([plain(a), made, Object.isFrozen(a), !!a && typeof a === 'object' && Object.values(a).some((x) => !!x && typeof x === 'object' && Object.isFrozen(x))]); if (a && typeof a === 'object' && !Array.isArray(a)) a.changed = 1; }
      else if (what === 'once') { let made = 0; const a = L.once(i < 0 ? 5 : lists[i], k, () => { made += 1; return structuredClone(v); }); said.push([plain(a), made, a && typeof a === 'object' ? L.name(a) : '']); }
      else if (what === 'name') said.push(L.name(lists[i], k)); else if (what === 'size') said.push(B.size(lists[i])); else if (what === 'drop') B.drop(lists[i]); else if (what === 'did') { L.did(k); said.push({ ...L.done }); } else L[what] = i;
    }
    return [said, { ...B.counts }, [...kept]];
  },
});
export const namesAsked = (N: Any): Asked => ({
  ...all(N, ['fig', 'sign', 'show', 'bare', 'look', 'kept', 'one', 'by', 'places', 'meet']),
  sorter(names: Any, on: Any) { const f = N.sorter(names, on); return f && names.map((a: string) => names.map((b: string) => f(a, b))); },
  several(names: string[], sep: string, ons: Any[]) { const f = N.several(names, sep, ons); return f && names.map((a) => names.map((b) => Math.sign(f(a, b)))); },
  ordered: (names: Record<string, string>, on: Any) => N.ordered(Object.keys(names), (k: string) => names[k], on),
});

// The rows of a small page: a shop, a kind, a month, a day, two figures. `lists` are the names of the two groupings.
export interface Rows { lists: Record<string, string[]>; rows: Any[][]; months: string[]; now?: string; top?: string; today?: string }
const COLS: Record<string, number> = { shop: 0, kind: 1, month: 2, day: 3, sales: 4, cost: 5 };
function ioOf(d: Rows, F: Any, rows: Any[] = d.rows): Any {
  return { F, months: () => d.months, now: d.now, names: (k: string) => d.lists[k] || [], rows, of: (r: Any, k: string) => r[COLS[k]!], val: (r: Any, k: string) => (k === 'month' ? r[3] : r[COLS[k]!]), top: d.top, today: d.today, by: (k: string) => (r: Any) => r[COLS[k || 'sales']!] };
}
export const filtersAsked = (F: Any): Asked => ({
  ...all(F, ['called', 'away', 'months', 'span', 'fits', 'bare', 'ranks', 'apiece', 'asks', 'times', 'dayNo', 'daysOf', 'stretch', 'ready', 'timed', 'daily', 'sig', 'same', 'goneSaid', 'says']),
  settle: (W: Any, d: Rows, beside: Any) => plain(F.settle(W, ioOf(d, beside))), through: (W: Any, d: Rows, beside: Any) => plain(F.through(W, ioOf(d, beside))),
  inside: (X: Any, vals: Any) => F.inside(X, (k: string) => vals[k]),
  sieve(v: Any, vals: Any[], top: string, now: string) { const f = F.sieve(v, { name: String, val: (x: Any) => (typeof x === 'number' ? x : null), day: (x: Any) => x, top, now }); return vals.map((x) => f(x)); },
  rank(v: Any, vals: Any[], by: boolean) { const r = F.rank(v, vals.map((x, i) => i), { at: (i: number) => vals[i][0], name: (x: Any) => x, val: (x: Any) => (typeof x === 'number' ? x : null), ...(by ? { by: (i: number) => vals[i][1] } : {}) }); return [r.kept, vals.map((_, i) => r.ok(i))]; },
  own(d: Rows, f: Any, xf: Any, per: Any, on: Any) {
    const kept: string[] = [], find = (k: string, nm: string): Any => { const i = k === 'month' ? (d.months.includes(nm) ? nm : -1) : (d.lists[k] || []).indexOf(nm); return i === -1 ? null : i; };
    const io = { has: (k: string) => k in COLS, col: (k: string) => COLS[k], find, label: (k: string) => k.toUpperCase(), many: (k: string) => k + 's', called: (_: string, nm: string) => nm || 'Not given', words: (k: string, v: Any) => k + JSON.stringify(v), rules: (rows: Any[]) => ioOf(d, {}, rows), once: (_: Any, key: string, work: () => Any) => { kept.push(key); return work(); } };
    const at = per && { ...per, ...(per.of ? { of: (r: Any) => (per.of === 'quarter' ? String(r[2]).slice(0, 4) + 'Q' + Math.ceil(+String(r[2]).slice(5) / 3) : r[2]) } : {}) };
    const a = F.own(d.rows, f, xf, io, at === null ? undefined : at), sum = (rows: Any[]) => rows.reduce((n, r) => add(n, +r[4] || 0), 0);
    return [plain({ ...a, run: undefined }), kept, a.run ? plain(a.run(d.months, { one: (r: Any) => r[4], all: sum, ...(on ? { on: (r: Any) => r[0] !== on.not, has: (r: Any) => r[4] != null } : {}) })) : null];
  },
});
export const profileAsked = (P: Any): Asked => ({ ...all(P, ['of', 'one', 'quality', 'shape', 'empty', 'written', 'form', 'id', 'alike', 'more']), rows: (T: Any, k: string, what: string) => P.rows(T, k, what, P.more(T, k)), said: (T: Any) => P.quality(T).map((f: Any) => plain(P.say(f))).concat(P.of(T).cols.map((c: Any) => P.line(c))) });
export const datarulesAsked = (D: Any, P: Any): Asked => ({
  ...all(D, ['clean', 'health', 'check', 'say', 'found', 'head']), propose: (T: Any, cols: Any) => plain(D.propose(P.of(T), cols)), all: (T: Any, kept: Any) => plain(D.all(T && P.of(T), kept)),
  lines: (T: Any, kept: Any) => plain(D.lines(P.of(T), kept, D.check(T, D.all(P.of(T), kept)))),
});
export const mastersAsked = (M: Any): Asked => ({
  ...all(M, ['is', 'mark', 'column', 'names', 'can', 'how', 'propose', 'again', 'addable', 'group']),
  runs(list: Any, kept: Any, values: Any[], size: number) { const R = M.ready(list, kept), out: Any[] = []; for (let i = 0; i < values.length; i += size) out.push(plain(M.some(R, values, i, i + size))); return out; },
});
export const judgeAsked = (J: Any): Asked => ({ ...all(J, ['heads', 'blank', 'more', 'less', 'why', 'keep', 'draft', 'drop', 'move', 'turn', 'rename', 'run', 'tryOn', 'line', 'say', 'choices', 'choose', 'read']) });
// A pivot over a list of lines: its fields made columns, worked out, and everything a table of it says.
export interface Lines { rows: Any[][]; at: Record<string, number>; kinds: Record<string, string>; days?: string }
export const pivotAsked = (V: Any): Asked => ({
  ...all(V, ['step', 'column', 'core']), pairs: (rows: Any[]) => plain(V.pairs(rows, (r: Any) => r)), bins: (vals: Any[], w: number) => plain(V.bins(V.column(vals), w)),
  regroup: (rows: Any[], cut: number) => plain(V.regroup(V.group(rows, 0), (k: string) => k.slice(0, cut))), group: (rows: Any[], c: Any) => plain(V.group(rows, c)),
  narrow: (n: number, tests: Any[]) => plain(V.narrow(Int32Array.from({ length: n }, (_, i) => i), tests.map((t) => ({ at: Int32Array.from(t.at), drop: Uint8Array.from(t.drop) })))),
  listed: (keys: string[], kind: string, sheet: Any) => V.listed({ keys, kind, sheet }), periods: (pv: Any) => plain(V.periods(pv, (e: Any) => e.k === 'month')),
  two(pv: Any, a: number[], b: number[], n: number) { const t = V.two(pv, Int32Array.from(a), Int32Array.from(b), n); return [plain(t.ln), plain(t.on), t.on && plain(t.on.all)]; },
  work(pv: Any, d: Lines, o: Any) {
    const at = (k: string) => (r: Any) => r[d.at[k]!], once = new Map<string, Any>();
    const F = V.fields({ every: d.rows, once: (k: string, work: () => Any) => { if (!once.has(k)) once.set(k, work()); return once.get(k); }, kind: (k: string) => d.kinds[k], raw: at, fig: at, name: (_: string, v: Any) => v, fmt: (_: string, v: number) => 'f' + v, sheet: () => (o.sheet ? 1 : undefined), ...(d.days ? { day: (k: string) => (k === 'month' ? at(d.days!) : null) } : {}), ...(o.months ? { month: (k: string) => 'M' + k } : {}) });
    const every = Int32Array.from(d.rows, (_, i) => i), ln = F.narrow(every, pv);
    const vals = pv.v.map((x: Any) => (x.m === 'asked' ? null : x.k ? { g: F.group({ k: x.k }), none: o.none } : { ...F.column(x.m), own: 'sum' }));
    const sumOf = (rows: Any[]) => rows.reduce((n, r) => n + (r[d.at.sales!] || 0) * 2, 0), all9 = pv.r.concat(pv.c);
    const ask = (vi: number, i: number, j: number, kr: Any[], kc: Any[]) => { const fs = pv.r.slice(0, i), gs = pv.c.slice(0, j), pr = F.path(fs, kr)(d.rows), pc = F.path(gs, kc)(d.rows), by: Record<string, Any[]> = {}; d.rows.forEach((r) => { const a = i ? pr(r) : '', b = j ? pc(r) : ''; if (a == null || b == null) return; const k = i && j ? a + V.CUT + b : a + b; (by[k] = by[k] || []).push(r); }); return { total: sumOf(d.rows), v: Object.fromEntries(Object.entries(by).map(([k, l]) => [k, sumOf(l)])) }; };
    const on = o.on ? Object.assign(pv.v.map(() => Uint8Array.from(d.rows, (_, i) => (i % o.on ? 1 : 0))), { all: Uint8Array.from(d.rows, () => 1) }) : undefined;
    const W = V.work(pv, { ln, fields: all9.map((e: Any) => F.group(e)), vals, byName: o.byName, ask, ...(on ? { on } : {}) });
    const cols = W.cols(), view = { ...(o.view || {}) }; if (o.view && o.view.hit) view.hit = (i: number, a: number) => String(W.label(false, i, a)).includes(o.view.hit);
    const rows = W.rows(view);
    return plain([cols.map((c: Any) => [W.colId(c), W.col(W.colId(c)), c.j ? W.label(true, c.j, c.b) : '']), rows.map((r: Any) => [W.rowId(r), r, r.i ? W.label(false, r.i, r.a) : '']), W.groups(), V.notes(pv, W),
      rows.map((r: Any) => cols.map((c: Any) => pv.v.map((_: Any, vi: number) => [W.raw(vi, r, c), W.shown(vi, r, c, cols), W.what(r, c, o.on ? vi : undefined), W.lines(r, c, o.on ? vi : undefined)])))]);
  },
});
export const newerAsked = (N: Any): Record<string, (...given: Any[]) => Promise<Any>> => ({ async compare(was: Any, now: Any, o: Any) { const runs: number[] = [], d = await N.compare(was, now, o && o.runs ? (n: number, _: number, step: (a: number, b: number) => void) => { runs.push(n); for (let i = 0; i < n; i += o.runs) step(i, Math.min(n, i + o.runs)); return Promise.resolve(); } : null, o); return plain(d); } });

// The rules of this part, each set made once and handed what stands above.
export function rulesOf(part: Any): Record<string, Any> {
  const P: Any = { exact, sources, versions, periods, phrase };
  P.freshLedger = part.ledgerBook; P.ledger = part.ledgerBook(); P.columns = part.columnsRules({ exact: () => exact });
  const F = part.filterRules({ words, exact: () => exact, clean: (v: Any) => cf.clean(v), rule: (v: Any) => cf.rule(v), figure: (v: Any) => cf.figure(v) }), cf = filterCleaners(F.ends);
  P.filters = { ...F.filters, ...cf };
  P.names = part.namesRules({ signs: () => SIGNS, figWords: sources.figWords, empty: (t: string) => P.filters.bare(t) === '' });
  const ask: Any = { words, add, header }; P.profile = part.profileRules(ask); ask.worded = P.profile.worded;
  P.datarules = part.dataRules({ words, form: () => P.profile.form, empty: () => P.profile.empty, did: () => {} });
  const cm = masterCleaners(P.profile.empty); P.masters = part.mastersRules({ words, header, of: P.profile.of, id: P.profile.id, one: P.profile.one, alike: P.profile.alike, ...cm });
  P.newer = part.newerRules({ versions: () => versions, sources: () => sources, profile: () => P.profile, twice: () => P.ledger.twice });
  const held: Any = {}; for (const k of ['clean', 'loose', 'cond', 'tree', 'flat', 'levels', 'val', 'named', 'texts']) held[k] = (...a: Any[]) => cj[k](...a);
  const J = part.judgeRules({ words, sources: () => sources, empty: () => P.profile.empty, phrase: () => phrase, ...held }), cj: Any = judgeCleaners(P, J); P.judge = J;
  P.pivot = part.pivotRules({ words, exact: () => exact, sorter: (l: string[], on: Any) => P.names.sorter(l, on), periods: () => periods });
  return P;
}
