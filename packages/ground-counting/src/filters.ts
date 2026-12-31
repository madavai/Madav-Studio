// What a filter lets through: one rule for every place that narrows rows, a page's filters, a tile's own, a saved view, a slide's. Values in, values out. Nothing here reads a clock: a time
// is counted from the newest month of the data, so a newer file moves it on by itself; where the data reaches past the present month, from the present month, which the place says (`now`).
// A filter is kept by the column it stands on, as
//   ["Germany", "France"]                      a plain list of names
//   { in: [names], not: 1 }                    all but these;  "" is the empty value
//   { begin: "Ber", end: "lin", hold: "berg", lack: "x" }  begins with, ends with, contains, does not contain (large and small letters alike)
//   { top: 5, by: "m0" }                       the members with the most, by a figure of the data (`by` left out: its first one)
//   { last: 3, of: "month", back: 1 }          a time that moves on: so many months, quarters or years, the newest the last; `back`: so many before it
//   { last: 1, of: "week" }                    the same in days and weeks (a week begins on Monday), where the data holds days
//   { from: "2026-03-05", to: "2026-04-07" }   from one day to another, both counted, either end open; a month ("2026-03") stands for its first or its last day
//   { min: 1000, max: 2000 }, { most: 10 }, { over: 1 }      on a figure: from and to, both counted; the largest; above the average
// The parts of a rule hold together (begins with AND not these); a rule on a time may hold `in` too, the months of it that are chosen.
// The largest, the members with the most and the average are worked out among the rows every other filter leaves, each by itself, so the order of the filters never matters.
// How a filter is cleaned stands elsewhere and is handed in.
import type * as Words from '@madav-studio/ground-words';

type Ready = Words.Ready;
type Loose = Record<string, any>;
type Rules = Record<string, any>;                                     // a column's key -> its filter
type Marks = Record<string, number>;                                  // a member -> 1
export type Span = [first: number, last: number];                     // days, by their numbers (an open end is no end)
interface End { lo: number; hi: number; gt?: number }                 // a figure's ends: from, to, more than
interface Top { n: number; m: Int32Array; by: Float64Array; tot: Float64Array; seen: Uint8Array; of?: Int32Array; last?: number }
interface Fig { v: any; all: Float64Array; g: Int32Array; x: Float64Array; here: number[][]; q?: any; c?: any; n?: any; s?: any }
export interface Exact { S: number; add?: ((a: number, b: number) => number) | undefined }
export interface FiltersAsk {
  words: Pick<typeof Words, 'FILTER_OLD' | 'FILTER_READY' | 'FILTER_TIMES' | 'filterGone' | 'filterSays' | 'period'>;      // a filter in words, and the ready times with their names
  exact(): Exact | null | undefined;                                  // the exact adding, asked each time
  clean(filter: unknown): any;                                        // a plain list, a rule with only what is known, or null where nothing is filtered
  rule(filter: unknown): boolean;                                     // is it a rule (not a plain list)?
  figure(filter: unknown): boolean;                                   // is it one on a figure?
}
// What the place that is filtered holds: the plain lists beside the rules, its months, the names of a column by their member, its rows, a row's member, a row's figure, the figure `top` counts by.
export interface Io {
  F?: Record<string, Marks>; months(): string[]; now?: string | null; names?: any; rows: readonly any[]; of?: any; val(row: any, figure?: any, end?: any): any; by?: any;
  top?: any; today?: any;                                             // the newest day of its data, and today
}
export interface Settled { F: Record<string, Marks>; X: Record<string, End>; F0: Record<string, Marks>; X0: Record<string, End>; T: Record<string, number> }
export interface SieveAsk { name(value: any): any; val(value: any): number | null; day(value: any): unknown; top: any; now?: any }
export interface RankAsk { at(row: any): any; name(value: any): unknown; val(value: any): number | null; by?: (row: any) => unknown }
export interface OwnIo {
  has(column: string): boolean; col(column: string): any; find(column: string, name: any): any; label(column: string): string; many(column: string): string;
  called(column: string, name: string): string; words(column: string, rule: any): string; rules(rows: any): Io & { of: any; by: any }; once(rows: any, key: string, work: () => any): any;
}
export interface Adding { one(row: any): any; has?: ((row: any) => any) | null; on?: ((row: any) => any) | null; all(rows: any[]): any }      // what a row adds, does it hold a figure, is it counted once ranked, the figure of some rows
export interface Own { rows: any; said: string[]; dead: string[]; miss: number; gone: number; run?: (keys: readonly string[], V: Adding) => Record<string, number | null> }
export interface Filters {
  TYPED: string; AWAY: string; NONE: string;
  called(name: unknown, all?: unknown): string;                       // what a name is called where it is shown
  away(member: unknown): string | null;                               // a name only another source of the dashboard has
  months(v: any, all: readonly string[], now?: string | null): string[];                                      // of the data's months those the time holds
  span(v: any, all: readonly string[] | null | undefined, now?: string | null): [string, string] | null;      // its first and last month, in the data or not
  period: typeof Words.period;
  fits(v: any, name: unknown, none?: string): boolean;                // does a name pass the words of the rule (`top` aside)?
  bare(name: unknown): string;
  settle(W: Rules, io: Io): Settled;                                  // what the rules W let through today: members, figures' ends; F0, X0: the same before anything ranked; T: how many a ranking kept
  through(W: Rules, io: Io): { T: Record<string, number>; rows: any[] };
  ranks(f: any): boolean;
  apiece(f: Rules, groups: readonly string[]): boolean;
  asks(tile: any): string;
  // The rows a tile counts under filters of its own (`f`) and without the members it leaves out (`xf`): first its plain lists, then its rules among what those leave, then the members left out.
  // said: each in words; dead: columns none of whose values is in the data; miss: how many are not; gone: how many of the names left out are not.
  own(rows: readonly any[], f: any, xf: any, io: OwnIo, per?: any): Own;
  goneSaid: typeof Words.filterGone;
  inside(X: Record<string, End>, val: (figure: string, end: End) => any): boolean;      // does a row pass the figures' ends? An empty cell passes none
  says: typeof Words.filterSays;
  times(all?: readonly string[] | null, now?: string | null): [string, string, any, number][];                  // the ready choices of a time: id, words, rule, how many months of the data it holds
  dayNo(t: unknown): number | null;                                   // a day's number (1 January 1970 is 25569), null where the calendar has no such day
  daysOf(x: unknown): Span | null;                                    // the days of a day's number, of "2026-03" or of "2026-Q1"
  stretch(v: any, top: string, now?: string | null): Span | null;     // the days of a time; null where the data has no day
  ready(top: string, now?: string | null): [string, string, any, Span | null][];
  timed(v: any): boolean;
  daily(v: any): boolean;                                             // a time that asks for the day of a line
  sieve(v: any, o: SieveAsk): (value: any) => boolean;                // does a value pass what the rule says of a value by itself?
  rank(v: any, rows: readonly any[], o: RankAsk): { kept: number | undefined; ok(row: any): boolean };      // what ranks, among the rows every other filter leaves
  sig(v: any): string;
  same(a: any, b: any): boolean;                                      // the same filter? (the order of names does not matter)
}

const isObj = (v: unknown): v is Loose => !!v && typeof v === "object" && !Array.isArray(v);

export function filterRules(ask: FiltersAsk): { filters: Filters; ends(t: unknown): Span | null } {
  var FILTER_OLD = ask.words.FILTER_OLD, FILTER_READY = ask.words.FILTER_READY, FILTER_TIMES = ask.words.FILTER_TIMES;
  var OF: Record<string, number> = { month: 1, quarter: 3, year: 12 }, DAYS: Record<string, number> = { day: 1, week: 7 }, DAY = /^(\d{4})-(\d\d)-(\d\d)$/, NONE = "~", MON = /^\d{4}-(0[1-9]|1[0-2])$/;
  function no(m: string): number { return +m.slice(0, 4) * 12 + +m.slice(5) - 1; }
  function key(n: number): string { var m = n % 12 + 1; return Math.floor(n / 12) + "-" + (m < 10 ? "0" : "") + m; }
  function span(v: any, all: readonly string[] | null | undefined, now?: string | null): [string, string] | null {
    var ms = (all || []).filter(function (m: string) { return MON.test(m); }), n = OF[v.of], b; if (!ms.length || !n) return null;
    var top = ms.reduce(function (a: any, m: string) { return m > a ? m : a; }); if (now && now < top) top = now;
    b = Math.floor(no(top) / n) - (v.back || 0); return [key((b - v.last + 1) * n), v.back ? key((b + 1) * n - 1) : top];      // "so far": to the newest month
  }
  function months(v: any, all: readonly string[], now?: string | null): string[] { var s: any = span(v, all, now); return !s ? [] : all.filter(function (m: string) { return m >= s[0] && m <= s[1] && (!v.in || v.in.indexOf(m) >= 0); }); }
  // ---- days: by arithmetic on the calendar alone, no clock
  function dayAt(y: number, m: number, d: number): number { y -= m <= 2 ? 1 : 0; var e = Math.floor(y / 400), k = y - e * 400; return e * 146097 + k * 365 + Math.floor(k / 4) - Math.floor(k / 100) + Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 693900; }
  function long(y: number, m: number): number { return dayAt(m > 11 ? y + 1 : y, m % 12 + 1, 1) - dayAt(y, m, 1); }
  function dayNo(t: any): number | null { var x = DAY.exec(t), y: any = x && +x[1], m: any = x && +x[2], d: any = x && +x[3]; return x && m > 0 && m < 13 && d > 0 && d <= long(y, m) ? dayAt(y, m, d) : null; }
  function ends(t: unknown): Span | null { var n, y, m; if (typeof t !== "string") return null; if (MON.test(t)) { y = +t.slice(0, 4); m = +t.slice(5); n = dayAt(y, m, 1); return [n, n + long(y, m) - 1]; } n = dayNo(t); return n === null ? null : [n, n]; }
  // the days a date stands for: a day, a month or a quarter by itself ("2026-03", "2026-Q1")
  function daysOf(x: any): Span | null { if (typeof x === "number") return [Math.floor(x), Math.floor(x)]; var q: any = /^(\d{4})-Q([1-4])$/.exec(x || ""), m: any = q && 3 * q[2]; return q ? [dayAt(+q[1], m - 2, 1), dayAt(+q[1], m, 1) + long(+q[1], m) - 1] : ends(x); }
  function stretch(v: any, top: string, now?: string | null): Span | null {
    if (v.from || v.to) return [v.from ? ends(v.from)![0] : -Infinity, v.to ? ends(v.to)![1] : Infinity];
    var t = now && now < top ? now : top, n = DAYS[v.of], a: any = ends(t), s; if (!a) return null;
    if (n) { a = a[0]; if (n === 7) a += 6 - ((a - 2) % 7 + 7) % 7; a -= (v.back || 0) * n; return [a - v.last * n + 1, a]; }      // (the last day of the week that day stands in)
    s = span(v, [t.slice(0, 7)]); return s && [ends(s[0])![0], ends(s[1])![1]];
  }
  function timed(v: any): boolean { return isObj(v) && !!(v.last || v.from || v.to); }
  // a time that asks for the day of a line, never for its month alone: what `settle` turns into two ends beside the months it touches
  function daily(v: any): boolean { return timed(v) && !(v.last && OF[v.of]); }
  function touched(s: Span | null, all: readonly string[], whole1?: boolean): string[] { return !s ? [] : all.filter(function (m: string) { var e = ends(m); return e && (whole1 ? e[0] >= s[0] && e[1] <= s[1] : e[1] >= s[0] && e[0] <= s[1]); }); }
  function sieve(v: any, o: SieveAsk): (value: any) => boolean {
    if (Array.isArray(v)) v = { in: v }; if (ask.figure(v)) return function (x: any) { x = o.val(x); return x != null && isFinite(x) && (v.min === undefined || x >= v.min) && (v.max === undefined || x <= v.max); };
    if (timed(v)) { var s: any = stretch(v, o.top, o.now); return function (x: any) { x = s && daysOf(o.day(x)); return !!x && x[0] >= s[0] && x[0] <= s[1] && (x[1] <= s[1] || (OF[v.of] > 1 && !v.back)); }; }      // (a quarter by itself is of the quarter and the year so far it stands in)      // a month by itself stands in a time that holds all of it
    return function (x: any) { return fits(v, o.name(x), ""); };
  }
  function rank(v: any, rows: readonly any[], o: RankAsk): { kept: number | undefined; ok(row: any): boolean } {
    var W: Rules = {}, ids: Map<string, number> = new Map(), io: any = { F: {}, rows: rows, months: function (): string[] { return []; }, val: function (r: any) { return o.val(o.at(r)); } }, s: any, id = function (r: any) { var n = bare(o.name(o.at(r))), i = ids.get(n); if (i === undefined) ids.set(n, i = ids.size); return i; };
    W.x = ask.figure(v) ? v : { top: v.top }; io.of = id; io.by = function () { return o.by || function () { return 1; }; }; s = settle(W, io);
    return { kept: s.T.x, ok: ask.figure(v) ? function (r: any) { return inside(s.X, function () { return io.val(r); }); } : function (r: any) { return !!s.F.x[id(r)]; } };
  }
  function bare(t: unknown): string { return t == null || t === "Not given" ? "" : String(t); }      // an empty cell of a file is the name "Not given" in its list: the empty value, never words
  // a person's own words "Not given" are kept with a mark no one sees at their end (the reader puts it on, templates/ingest.js `named0`), so they and an empty cell are two names
  //. What a name is called: the words as typed; the empty one says that it is empty where the column holds those words too
  var TYPED = "Not given\u200b", BOTH: WeakMap<object, { n: number; is: boolean }> | null = typeof WeakMap === "function" ? new WeakMap() : null;
  function both(all: unknown): boolean { var b; if (!Array.isArray(all) || !BOTH) return false; b = BOTH.get(all); if (!b || b.n !== all.length) BOTH.set(all, b = { n: all.length, is: all.indexOf(TYPED) >= 0 }); return b.is; }
  function called(t: any, all?: unknown): string { return bare(t) === "" ? (both(all) ? "Not given (empty)" : "Not given") : t === TYPED ? "Not given" : String(t); }
  // a name only another source of the dashboard has: its member here is its words behind this mark, so no line of this source is one
  var AWAY = "~+";
  function away(k: unknown): string | null { return typeof k === "string" && k.slice(0, 2) === AWAY ? k.slice(2) : null; }
  function low(t: any): string { t = String(t == null ? "" : t).toLowerCase(); return t.normalize ? t.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : t; }      // letters alike, large or small, with their accents or without
  function fits(v: any, name: unknown, none?: string): boolean {
    name = bare(name); var t = low(name || (none === undefined ? "Not given" : none)).trim();      // (an empty cell is searched by the words it is shown with: `none`, on a sheet nothing)
    if (v.in && v.in.some(function (x: any) { return bare(x) === name; }) === !!v.not) return false;
    if (v.end && (t.length < low(v.end).length || t.slice(-low(v.end).length) !== low(v.end))) return false;
    return !(v.begin && t.indexOf(low(v.begin)) !== 0) && !(v.hold && t.indexOf(low(v.hold)) < 0) && !(v.lack && t.indexOf(low(v.lack)) >= 0);
  }
  function inside(X: Record<string, End>, val: (figure: string, end: End) => any): boolean { for (var k in X) { var x = X[k], v = val(k, x); if (v == null || !isFinite(v) || v < x.lo || v > x.hi || (x.gt !== undefined && !(v > x.gt))) return false; } return true; }
  function some(set: Marks): Marks { if (!Object.keys(set).length) set[NONE] = 1; return set; }      // a rule nothing fits lets nothing through: a member no row has
  function settle(W: Rules, io: Io): Settled {
    var F: Record<string, Marks> = {}, X: Record<string, End> = {}, late: string[] = [], ks = Object.keys(W || {}), exact = ask.exact(), add = exact && exact.add ? exact.add : function (a: any, b: any) { return a + b; };
    Object.keys(io.F || {}).forEach(function (k: string) { if (!ks.some(function (w: string) { return w === k; })) F[k] = io.F![k]!; });
    ks.forEach(function (k: string) {
      var v = W[k], set: Marks = {};
      if (daily(v)) {      // `top`: the newest day of the data, none where it holds months alone: a month then counts only where all of it is asked for
        var s: any = stretch(v, io.top || (v.last ? "" : "x"), io.today); touched(s, io.months(), !io.top).forEach(function (m: string) { if (!v.in || v.in.indexOf(m) >= 0) set[m] = 1; }); F[k] = some(set); if (io.top && s) X[k] = { lo: s[0], hi: s[1] + 0.999999 }; return;
      }
      if (v.last) { months(v, io.months(), io.now).forEach(function (m: string) { set[m] = 1; }); F[k] = some(set); return; }
      if (ask.figure(v)) { if (v.most || v.over) late.push(k); else X[k] = { lo: v.min === undefined ? -Infinity : v.min, hi: v.max === undefined ? Infinity : v.max }; return; }
      if (v.top) late.push(k);
      if (v.in || v.begin || v.end || v.hold || v.lack) { io.names(k).forEach(function (nm: string, i: number) { if (fits(v, nm)) set[i] = 1; }); F[k] = some(set); }
    });
    var F0: Record<string, Marks> = {}, X0: Record<string, End> = {}, T: Record<string, number> = {}; Object.keys(F).forEach(function (k: string) { F0[k] = F[k]; }); Object.keys(X).forEach(function (k: string) { X0[k] = X[k]; });
    if (!late.length) return { F: F, X: X, F0: F0, X0: X0, T: T };
    var left = io.rows.filter(function (r: any) { for (var k in F) if (!F[k][io.of(r, k)]) return false; return inside(X, function (m: string, x: any) { return io.val(r, m, x); }); }), put: (() => void)[] = [];
    late.forEach(function (k: string) {
      var v = W[k];
      if (ask.figure(v)) {
        var l = left.map(function (r: any) { return io.val(r, k); }).filter(function (x: any) { return x != null && isFinite(x); }), x: End = { lo: -Infinity, hi: Infinity };
        if (!l.length) x.lo = Infinity; else if (v.over) x.gt = l.reduce(function (a: any, b: any) { return add(a, b); }, 0) / l.length; else { l.sort(function (a: any, b: any) { return b - a; }); x.lo = l[Math.min(v.most, l.length) - 1]; T[k] = l.filter(function (n: number) { return n >= x.lo; }).length; }
        put.push(function () { X[k] = x; }); return;
      }
      var tot: Record<string, number> = {}, by = io.by(v.by || ""), set: Marks = {}; left.forEach(function (r: any) { var m = io.of(r, k); tot[m] = add(tot[m] || 0, +by(r) || 0); });
      var ord = Object.keys(tot).sort(function (a: any, b: any) { return tot[b] - tot[a] || (+a) - (+b); }), last = tot[ord[Math.min(v.top, ord.length) - 1]]; ord.forEach(function (m: string) { if (tot[m] >= last) set[m] = 1; }); T[k] = Object.keys(set).length;      // all that tie at the last place stay, as for figures
      put.push(function () { F[k] = some(set); });
    });
    put.forEach(function (f: any) { f(); }); return { F: F, X: X, F0: F0, X0: X0, T: T };
  }
  // (`per`: a column of the row, the month; what ranks, the largest and above average, is then worked out in each of its values by itself: a month that is compared says what it shows when it is
  // pressed.  ranks(f): does one of these filters rank?)
  function passes(W: Rules, io: Io): { T: Record<string, number>; ok(row: any): boolean } {      // -> { T, ok(row) }
    var s = settle(W, io), ks = Object.keys(s.F), xs = Object.keys(s.X).length; return { T: s.T, ok: function (r: any) { for (var i = 0; i < ks.length; i++) if (!s.F[ks[i]][io.of(r, ks[i])]) return false; return !xs || inside(s.X, function (m: string, x: any) { return io.val(r, m, x); }); } };
  }
  function through(W: Rules, io: Io): { T: Record<string, number>; rows: any[] } { var s = passes(W, io); return { T: s.T, rows: io.rows.filter(s.ok) }; }
  function ranking(v: any): boolean { return isObj(v) && !!(v.top || v.most || v.over); }
  function ranks(f: any): boolean { return Object.keys(f || {}).some(function (k: string) { return ranking(f[k]); }); }
  // a rule without its ranking: what else it says of the column (names ticked, all but these, words) stays; null where it only ranks (the review of R-Filter-3, 27 December 2026)
  function unranked(v: any) { if (!ranking(v)) return v; var o: Loose = {}; Object.keys(v).forEach(function (k: string) { if (!{ top: 1, by: 1, most: 1, over: 1 }[k]) o[k] = v[k]; }); return Object.keys(o).length ? o : null; }
  // whether a figure that compares two periods ranks each of them by itself: only where one of its filters ranks, and where the members
  // ranked are not what it names (`groups`: every column it groups by, was gone down through or is narrowed to): beside a name a change is that member's own, whoever ranks when
  function apiece(f: Rules, groups: readonly string[]): boolean { return ranks(f) && !Object.keys(f).some(function (k: string) { return ranking(f[k]) && f[k].top && groups.indexOf(k) >= 0; }); }
  // which rows a tile is measured on: "every" row of its source whatever the page filters (then and now, the walk through the year); those "before" its own
  // filter that ranks (the largest, above average); else its "own". A file that does not hold them all takes the tile as the app drew it, the app's writer and a copy made in the page alike
  function asks(p: any): string { return p.tn || (p.mt && p.mt.k === "walk") ? "every" : ranks(p.f || p.only) ? "before" : "own"; }
  // the year so far at every period of an axis, what ranks worked out anew at each (the year to date on the year before under a filter that ranks), in one pass: a row
  // is laid to its period once and added once, to what its member ranks by and to the members' own sums; the last place is read off those totals at each period, and the figure is the sum
  // of the members that are in. A limit on a figure (above average, the 5 largest rows) moves from period to period, and only the rows it passes over go in or out. `keys`: the periods, a
  // year's one after the other; V { one(row): what it adds, has(row): does it hold a figure at all, on(row): is it counted once ranked, all(rows): the figure of some rows }
  // -> { period: its figure, null where none }. Whole ten-thousandths are the same in any order; finer figures are not, so up to FEW rows of those are asked anew at each period
  var FEW = 10000;
  function running(rows: readonly any[], W: Rules, io: OwnIo, of: (row: any) => any, keys: readonly string[], V: Adding): Record<string, number | null> {
    var R = io.rules([]), s0 = settle(W, R), F = s0.F0, X = s0.X0, E = ask.exact()!, late = Object.keys(W).filter(function (k: string) { return ranking(W[k]); }), day: number[][] = keys.map(function () { return []; }), at: Map<string, number> = new Map(), out: Record<string, number | null> = {}, l: any[] = [], n: number, i: number, fine = true, fk = Object.keys(F), xs = Object.keys(X).length;
    keys.forEach(function (k: string, i: number) { at.set(k, i); }); rows.forEach(function (r: any) {
      var d = at.get(of(r)), a; if (d === undefined) return; for (a = 0; a < fk.length; a++) if (!F[fk[a]][R.of(r, fk[a])]) return; if (!xs || inside(X, function (m: string, x: any) { return R.val(r, m, x); })) { day[d].push(l.length); l.push(r); } });
    n = l.length; function fill(fn: (row: any) => any) { var a = new Float64Array(n), t = 0, j, v, u; for (j = 0; j < n; j++) { a[j] = v = +fn(l[j]) || 0; u = Math.round(v * E.S); if (u / E.S !== v) fine = false; t += Math.abs(u); } if (!(t <= 9007199254740991)) fine = false; return a; }
    function marks(fn?: ((row: any) => any) | null) { var a = new Uint8Array(n), j; if (!fn) return a.fill(1); for (j = 0; j < n; j++) if (fn(l[j])) a[j] = 1; return a; }
    var add = fill(V.one), on = marks(V.on), had = marks(V.has), tops: Top[] = [], figs: Fig[] = [];
    late.forEach(function (k: string) {
      if (W[k].top) { var ids: Map<any, number> = new Map(), m = new Int32Array(n), by = R.by(W[k].by || ""), x, id; for (i = 0; i < n; i++) { x = R.of(l[i], k); id = ids.get(x); if (id === undefined) ids.set(x, id = ids.size); m[i] = id!; } tops.push({ n: W[k].top, m: m, by: fill(by), tot: new Float64Array(ids.size), seen: new Uint8Array(ids.size) }); return; }
      var x9 = fill(function (r: any) { var v = R.val(r, k); return v != null && isFinite(v) ? v : 0; }), some9 = marks(function (r: any) { var v = R.val(r, k); return v != null && isFinite(v); }), all = x9.filter(function (v: any, j: number) { return some9[j]; }).sort().filter(function (v: any, j: number, a: any) { return !j || v !== a[j - 1]; }), ix: Map<number, number> = new Map(), g = new Int32Array(n); all.forEach(function (v: any, j: number) { ix.set(v, j); });
      for (i = 0; i < n; i++) g[i] = some9[i] ? ix.get(x9[i]!)! : -1; figs.push({ v: W[k], all: all, g: g, x: x9, here: [] });      // `g`: a row's place among the figures there are; `here`: the rows so far at each place
    });
    if (!fine && n <= FEW) { var so: number[] = [], y0 = ""; keys.forEach(function (k: string, d: number) { if (k.slice(0, 4) !== y0) { y0 = k.slice(0, 4); so = []; } so = so.concat(day[d]).sort(function (a: any, b: any) { return a - b; }); var rs = through(W, io.rules(so.map(function (j: number) { return l[j]; }))).rows; if (V.on) rs = rs.filter(V.on); out[k] = rs.length ? V.all(rs) : null; }); return out; }
    if (fine) { var whole9 = function (a: Float64Array) { for (i = 0; i < n; i++) a[i] = Math.round(a[i] * E.S); }; whole9(add); tops.forEach(function (t: any) { whole9(t.by); }); figs.forEach(function (f: any) { whole9(f.x); }); }
    // the members that stand together: one of each column that ranks by its members
    var tu = tops.length === 1 ? tops[0].m : new Int32Array(n), of9: number[] = [0]; tops.forEach(function (t: any) {
      if (tops.length < 2) return; var ids9: Map<number, number> = new Map(), size9 = t.tot.length, i9; of9 = []; for (i = 0; i < n; i++) { i9 = tu[i] * size9 + t.m[i]; if (!ids9.has(i9)) { ids9.set(i9, of9.length); of9.push(i); } tu[i] = ids9.get(i9)!; } });
    if (tops.length > 1) tops.forEach(function (t: any) { t.of = Int32Array.from(of9, function (j: number) { return t.m[j]; }); });
    var K = tops.length === 1 ? tops[0].tot.length : tops.length ? of9.length : 1, sum = new Float64Array(K), num = new Int32Array(K), figd = new Int32Array(K), bad = new Uint8Array(n), yr: string | null = null;
    function count(j: number, w: number) { if (!on[j]) return; var t = tu[j]; sum[t] += w * add[j]; num[t] += w; if (had[j]) figd[t] += w; }
    function begin() { sum.fill(0); num.fill(0); figd.fill(0); bad.fill(0); tops.forEach(function (t: any) { t.tot.fill(0); t.seen.fill(0); }); figs.forEach(function (f: any) { f.here = []; f.q = f.c = f.n = f.s = 0; }); }
    function enter(j: number) {
      var a, t, f, g; for (a = 0; a < tops.length; a++) { t = tops[a]; t.tot[t.m[j]] += t.by[j]; t.seen[t.m[j]] = 1; }
      for (a = 0; a < figs.length; a++) { f = figs[a]; g = f.g[j]; if (g < 0) { bad[j]++; continue; } (f.here[g] = f.here[g] || []).push(j); f.n++; f.s += f.x[j]; if (g >= f.q) f.c++; else bad[j]++; }
      if (!bad[j]) count(j, 1);
    }
    function size(f: Fig, g: number) { return f.here[g] ? f.here[g].length : 0; }
    function limit(f: Fig) {      // `q`: the first place that is in, `c`: how many rows stand from there on
      if (!f.n) return; var q = f.q, a: any, b: any, m: number, k; if (f.v.over) { m = (fine ? f.s / E.S : f.s) / f.n; a = 0; b = f.all.length; while (a < b) { k = (a + b) >> 1; if (f.all[k] > m) b = k; else a = k + 1; } q = a; }
      else { m = Math.min(f.v.most, f.n); k = f.c; while (k < m) k += size(f, --q); while (k - size(f, q) >= m) k -= size(f, q++); }
      while (f.q < q) { for (a = f.here[f.q] || [], b = 0; b < a.length; b++) if (!bad[a[b]]++) count(a[b], -1); f.c -= size(f, f.q++); }
      while (f.q > q) { for (a = f.here[--f.q] || [], b = 0; b < a.length; b++) if (!--bad[a[b]]) count(a[b], 1); f.c += size(f, f.q); }
    }
    function lastOf(t: Top) {      // the total at the last place asked for, all that tie there in
      var l9: number[] = [], m = t.tot.length, j, v, p; for (j = 0; j < m; j++) { if (!t.seen[j]) continue; v = t.tot[j]; if (l9.length === t.n && v <= l9[l9.length - 1]) continue; for (p = l9.length; p > 0 && l9[p - 1] < v; p--) l9[p] = l9[p - 1]; l9[p] = v; if (l9.length > t.n) l9.pop(); }
      t.last = l9.length ? l9[l9.length - 1] : Infinity;
    }
    keys.forEach(function (k: string, d: number) {
      if (k.slice(0, 4) !== yr) { yr = k.slice(0, 4); begin(); } for (i = 0; i < day[d].length; i++) enter(day[d][i]); figs.forEach(limit); tops.forEach(lastOf); var s = 0, c = 0, h = 0, t, a;
      for (t = 0; t < K; t++) { if (!num[t]) continue; for (a = 0; a < tops.length; a++) if (tops[a]!.tot[tops[a]!.of ? tops[a]!.of![t]! : t]! < tops[a]!.last!) break; if (a === tops.length) { s += sum[t]; c += num[t]; h += figd[t]; } }
      out[k] = !c || (V.has && !h && !s) ? null : fine ? s / E.S : s;
    });
    return out;
  }
  // `per`: the periods what ranks is worked out in: a column of the row, or { key: its name, of(row) -> the period }; { key, plain: 1 }: nothing ranks, everything else each rule says holds (`unranked`);
  // { of, run: 1 }: the lines before any rule, and `run(keys, V)`, the year so far at each of those periods (`running`)
  function own(rows: readonly any[], f: any, xf: any, io: OwnIo, per?: any): Own {
    var fr: Rules = {}, said: string[] = [], dead: string[] = [], miss = 0, gone = 0;
    Object.keys(f || {}).forEach(function (k: string) {
      if (ask.rule(f[k])) { fr[k] = f[k]; said.push(io.label(k) + ": " + io.words(k, f[k])); return; }
      var set: Loose = {}, names: string[] = [], c = io.col(k), r0 = rows; f[k].forEach(function (nm: any) { var m = io.find(k, nm); if (m === null) miss++; else { set[m] = 1; names.push(io.called(k, nm)); } });
      if (!names.length) { dead.push(io.label(k)); return; }
      rows = io.once(r0, "own|" + c + ":" + Object.keys(set).sort().join(","), function () { return r0.filter(function (r: any) { return set[r[c]]; }); });
      said.push(io.label(k) + ": " + (names.length <= 2 ? names.join(", ") : names.length + " " + io.many(k)));
    });
    var ks = Object.keys(fr).filter(io.has).sort(), r1 = rows;      // the largest are counted among what the plain lists leave
    if (per && per.run) return { rows: r1, said: said, dead: dead, miss: miss, gone: gone, run: function (keys: readonly string[], V: Adding) {
      var W: Loose = {}, gone9: ((row: any) => any)[] = []; ks.forEach(function (k: string) { W[k] = fr[k]; }); Object.keys(xf || {}).forEach(function (k: string) { var c = io.col(k), o: Loose = {}; if (k === "month" || !io.has(k)) return; xf[k].forEach(function (nm: any) { var m = io.find(k, nm); if (m !== null) o[m] = 1; }); gone9.push(function (r: any) { return !o[r[c]]; }); });
      if (V.on) gone9.push(V.on); return running(r1, W, io, per.of, keys, Object.assign({}, V, { on: gone9.length ? function (r: any) { for (var i = 0; i < gone9.length; i++) if (!gone9[i](r)) return false; return true; } : null }));
    } };
    if (ks.length) rows = io.once(r1, "rule|" + ks.map(function (k: string) { return k + ":" + sig(fr[k]); }).join(";") + (per === undefined ? "" : "|" + (per.key || per)), function () {
      var W: Loose = {}, by: Loose = {}, on: any, at = per && per.of ? function (r: any) { return per.of(r); } : function (r: any) { return r[per]; }; ks.forEach(function (k: string) { var v = per && per.plain ? unranked(fr[k]) : fr[k]; if (v) W[k] = v; }); if (per === undefined || per.plain || !ranks(W)) return through(W, io.rules(r1)).rows;
on = r1.map(at); r1.forEach(function (r: any, i: number) { (by[on[i]] = by[on[i]] || []).push(r); }); Object.keys(by).forEach(function (m: any) { by[m] = passes(W, io.rules(by[m])).ok; }); return r1.filter(function (r: any, i: number) { return by[on[i]](r); });
    });
    Object.keys(xf || {}).forEach(function (k: string) {
      var out: Loose = {}, c = io.col(k), r2 = rows; if (k === "month" || !io.has(k)) return; xf[k].forEach(function (nm: any) { var m = io.find(k, nm); if (m !== null) out[m] = 1; else gone++; });
      if (Object.keys(out).length) rows = io.once(r2, "xf|" + c + ":" + Object.keys(out).sort().join(","), function () { return r2.filter(function (r: any) { return !out[r[c]]; }); });
    });
    return { rows: rows, said: said, dead: dead, miss: miss, gone: gone };
  }
  function times(all?: readonly string[] | null, now?: string | null): [string, string, any, number][] { return FILTER_TIMES.map(function (t: Ready) { return [t[0], t[1], ask.clean(t[2]), months(t[2], all || [], now).length]; }); }
  function ready(top: string, now?: string | null): [string, string, any, Span | null][] { var is = !now || now <= top; return FILTER_READY.map(function (t: Ready) { return [t[0], !is && FILTER_OLD[t[0]] || t[1], ask.clean(t[2]), stretch(t[2], top, now)]; }); }
  function sig(v: any): string { v = ask.clean(v); if (!v) return ""; if (Array.isArray(v)) return JSON.stringify(v.slice().sort()); return JSON.stringify(Object.keys(v).sort().map(function (k: string) { return [k, k === "in" ? v[k].slice().sort() : v[k]]; })); }
  function same(a: any, b: any): boolean { return sig(a) === sig(b); }
  return { ends: ends, filters: { TYPED: TYPED, called: called, AWAY: AWAY, away: away, months: months, span: span, period: ask.words.period, fits: fits, bare: bare, settle: settle, through: through, ranks: ranks, apiece: apiece, asks: asks, own: own, goneSaid: ask.words.filterGone, inside: inside, says: ask.words.filterSays, times: times, dayNo: dayNo, daysOf: daysOf, stretch: stretch, ready: ready, timed: timed, daily: daily, sieve: sieve, rank: rank, sig: sig, same: same, NONE: NONE } };
}
