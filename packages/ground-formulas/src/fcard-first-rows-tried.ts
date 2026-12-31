// What the formula in hand would give before it is put: its first three rows under the headings and what stands in its way, how many rows a look-up finds, and the name a filled column is given.
// The card, the headings' own rules, the formula engine and the sheet are handed in and asked each time; so is how a long count waits and what is told when it is through. Values in, values out;
// what was answered last is kept with the card (`prev`, `job` of what it holds in hand), while the sheet, the cell and the formula are the same.
import type { Box, Headings, InHand, Place, Standing } from './fcard-headings-values-part.ts';

type Loose = Record<string, any>;                                    // a sheet, a card, a part: as the engines hold them
export interface FirstRow { r: number; name: string; t: string; e: any }      // a row tried: its place, what it is about, what it would show, the mistake itself where there is one
export interface Tried {
  s: Loose; k: string; fs: any[]; away: string; A: Standing; rows: FirstRow[]; fills: boolean; same: boolean; whole: string; cell: string; over: boolean;
  text?: string; r0?: number; look?: [Loose, any];
}
export interface Typing { shut: string; short?: unknown }            // the formula being typed in the place's own field, its brackets shut
export interface Shown { runs: { next(row: number): number; many(from: number, to: number): number } }
export interface TryingFormula {
  home(formula: string): string; farAt(term: unknown): any; shift(formula: string, rows: number, columns: number): string; write(p: { k: string; vals: any[] }): string; fixed(term: any): string;
  refs(formula: string): { box: Box }[]; wide(formula: string): unknown; shown(term: unknown): string; day(words: string): unknown; addr(row: number, column: number): string;
  rise(formula: string, row: number, from: number, to: number, first: number, o: Loose): { r: number; at?: number[]; far?: string } | null | undefined;
}
export interface TryingCells {
  trial(sheet: Loose, formula: string, row: number, column: number, form?: unknown, cells?: unknown): any; raw(sheet: Loose, row: number, column: number): string; letters(sheet: Loose, column: number, from: number, to: number): number;
  cell(sheet: Loose, row: number, column: number): Loose; shows(sheet: Loose, row: number, column: number): string; cols(sheet: Loose): number; tnum(words: unknown): unknown;
  runs?: ((sheet: Loose) => Shown['runs'] | null) | undefined; takes?: ((sheet: Loose, column: number) => unknown) | undefined;
  found(sheet: Loose, key: Loose, where: Loose): { more(n: number): boolean; sum(): { yes: number; no: number } };
}
export interface TryingAsk {
  place: Place; hand: InHand; headings: Headings; card(): any;       // the card of the sentence in hand
  typing(): Typing | null; text(): string; form(formula: string): unknown; box(term: unknown): any;      // the formula typed, the sentence's own, the form of its answer, the cells a term names
  say(words: string): string; big(n: number): string; formula(): TryingFormula; cells(): TryingCells;
  later(go: () => void): void; again(): void;                        // the next part of a long count, and the place told that it is through
}

export function cardFirstRows(ask: TryingAsk) {
  var H = ask.place, FC = ask.hand, fcCard = ask.card, fcText = ask.text, fnV = ask.typing, form = ask.form, fcBox = ask.box, say = ask.say, big = ask.big;
  var fsWhole = ask.headings.whole, fsAt = ask.headings.at, fsHead = ask.headings.head, fsName = ask.headings.name, fsLike = ask.headings.like;
  // what the formula in hand would give: the first three rows under the headings, and what stands in its way; kept while the sheet, the cell and the
  // formula are the same. A formula that says the same on every row has one result, said as before
  function fsPrev(): Tried | null {
    var V = fnV(), c = V ? { k: "", parts: [] } : fcCard(), A = c && !(V && V.short) && (H.sheet && V || fsWhole(c) || c.k === "if") ? fsAt() : null, F = ask.formula(), X = ask.cells(), t = A && (V ? F.home(V.shut) : fcText()), T = A && A.own, k: string; if (!t) return null;
    k = [t, A!.at.r, A!.c].join(); var fs = V ? [] : FC.vals.map(F.farAt); if (FC.prev && FC.prev.s === A!.s && FC.prev.k === k && FC.prev.fs.every(function (x: unknown, i: number) { return x === fs[i]; })) return FC.prev;
    var o: Tried = FC.prev = { s: A!.s, k: k, fs: fs, away: fs.filter(function (x) { return typeof x === "string"; })[0] || "", A: A!, rows: [], fills: false, same: F.shift(t, 1, 0) === t || c.parts.some(function (q: Loose) { return q.k === "cells"; }), whole: "", cell: "", over: false }, at0 = T ? fsFirst(A!) : 0, from = T ? F.shift(V ? t : F.write({ k: c.k, vals: FC.vals.map(function (v: any, i: number) { return c.parts[i].k === "col" && v ? F.fixed(v) : v; }) }), at0 - A!.r, 0) : t, R = F.refs(t).map(function (x) { return x.box; }), r: any, key = c.k === "find" ? fsHead(A, 2) : null, by: number;
    var SELF = "This formula reads the column it would stand in. Choose a cell in an empty column first.";
    o.text = from; o.r0 = at0; if (F.wide(t)) { r = X.trial(A!.s, t, A!.at.r, A!.c); r = r.box || (r.no && r.no.size); if (r && r[0] > 1) o.same = o.fills = true; }      // one that fills rows by itself is put once, never in every row
    if (R.some(function (b) { return A!.c >= b.c0 && A!.c <= b.c1 && A!.at.r >= b.r0 && A!.at.r <= b.r1; })) o.cell = SELF;
    else if (T && A!.at.r === T.r) o.cell = H.room ? "This is the row of the headings: fill the whole column, or press a cell under it." : "This is the row of the headings: The whole column puts it in every row under it.";
    else if (!A!.rows && !o.same && A!.r !== A!.at.r) o.cell = "This cell stands beside no row under the headings.";
    if (T && R.some(function (b) { return A!.c >= b.c0 && A!.c <= b.c1 && T!.a <= b.r1 && T!.b >= b.r0; })) o.whole = SELF;
    if (!T) return o; if (!o.whole) { o.over = !/^=/.test(X.raw(A!.s, T.a, A!.c)) && X.letters(A!.s, A!.c, T.a, T.b) > 0; }
    if (o.same || o.whole || o.away) return o; if ((r = fsRises(A!, t, at0))) { o.whole = r; return o; }
    by = key && key.mine ? key.c : T.c0 === A!.c ? Math.min(T.c1, T.c0 + 1) : T.c0;
    for (r = at0; r >= 0 && r <= T.b && o.rows.length < 3; r = fsNext(A!, r + 1)) { var x = X.trial(A!.s, F.shift(from, r - at0, 0), r, A!.c, X.cell(A!.s, r, A!.c).nf || (V ? null : form(from))); o.rows.push({ r: r, name: String(X.shows(A!.s, r, by)), t: String(x.t), e: x.v && x.v.e ? x.v : "" }); }      // `e` the mistake itself, so its own reason is said here as on the hover
    if (key && key.mine && fs[1]) o.look = [{ c: key.c, r0: T.a, r1: T.b }, { far: { s: A!.T[fsHead(A, 1)!.tab]!.far, c: A!.T[fsHead(A, 1)!.tab]!.keys[fsHead(A, 1)!.c] }, n: fs[1].vals.length }];
    else if (key && key.mine && fcBox(FC.vals[1])) o.look = [{ c: key.c, r0: T.a, r1: T.b }, fcBox(FC.vals[1])];
    return o;
  }
  // the rows The whole column writes: every row of the table; on a data source's sheet the ones a filter lets through, as every act there, but of a column that holds one formula for all its rows
  function fsRuns(A: Standing): Shown["runs"] | null { var X = ask.cells(); return H.room && X.runs && !(X.takes && X.takes(A.s, A.c)) ? X.runs(A.s) : null; }
  function fsNext(A: Standing, r: number): number { var K = fsRuns(A); return K ? K.next(r) : r; }
  function fsFirst(A: Standing): number { var r = fsNext(A, A.own!.a); return r < 0 || r > A.own!.b ? A.own!.a : r; }
  // why the formula in hand, said of row A.r, cannot be written into the rows of its table from `r0` on (the engine’s `rise`); "" where it can. Asked once a formula, a cell and a sheet (`fsPrev`)
  function fsRises(A: Standing, t: string, r0: number): string {
    // (a heading the column has not is the one it will be given, `fsFill`)
    var F = ask.formula(), X = ask.cells(), T = A.own!, bare = fsBare(A), title = bare ? fsTitle(A) : "", words = function (r: number, c: number) { return bare && r === T.r && c === A.c ? title : c < X.cols(A.s) ? X.shows(A.s, r, c) : ""; }, q = F.rise(t, A.r, r0, T.b, T.a, { own: A.s.own, words: words, next: function (r: number) { return fsNext(A, r); }, figure: function (w: string) { return !!X.tnum(w) || F.day(w) || /^\s*(TRUE|FALSE)\s*$/i.test(w); }, ask: function (x: string, r: number, cells: unknown) { return X.trial(A.s, x, r, A.c, null, cells); } });
    return !q ? "" : (q.at || q.far ? "In row " + (q.r + 1) + " this formula would read " + (q.far || F.addr(q.at![0]!, q.at![1]!)) + ", over the first row of the data." : "In row " + (q.r + 1) + " this formula would name a cell over the sheet.") + " Hold that cell with $, or fill down from here.";
  }
  // how many rows a look-up finds, counted in runs so the page keeps its turn at any size
  function fsFound(): string {
    var o = fsPrev(), J: any; if (!o || !o.look || (!o.look[1].far && o.look[1].c0 !== o.look[1].c1)) return ""; J = FC.job;
    if (!J || J.of !== o) {
      J = FC.job = { of: o, w: ask.cells().found(o.s, o.look[0], o.look[1].far ? o.look[1] : { c: o.look[1].c0, r0: o.look[1].r0, r1: o.look[1].r1 }), sum: null };
      if (J.w.more((o.look[1].far ? o.look[1].n : o.look[1].r1 - o.look[1].r0) < 20000 ? 20000 : 0)) J.sum = J.w.sum(); else (function run() { ask.later(function () { if (FC.job !== J) return; if (!J.w.more(20000)) { run(); return; } J.sum = J.w.sum(); ask.again(); }); })();
    }
    if (!J.sum) return "Counting\u2026"; var y = J.sum.yes, n = J.sum.no, rows = function (k: number) { return k === 1 ? "1 row" : big(k) + " rows"; };
    return !n ? "Found for every row." : !y ? "Found for no row." : "Found for " + rows(y) + ", not for " + big(n) + ".";
  }
  // the heading a filled column is given where it has none : what the sentence is about, in the reader's words, told apart from
  // a heading of the table that says the same; never the condition's heading, whose "ID" would make a file's reader take the figures for codes
  function fsTitle(A: Standing): string {
    var k = FC.card, at = function (i: number) { var y = fsHead(A, i); return y ? fsName(A.T[y.tab]!, y.c) : ""; }, a = at(0), of = function (w: string) { return say(w) + " " + a; }, had = (A.own!.heads || []).map(fsLike), t: string, n = 1;
    t = k === "find" ? a : k === "sumif" ? of("Total of") : k === "avgif" ? of("Average of") : k === "maxif" ? of("Largest of") : k === "minif" ? of("Smallest of") : k === "work" ? say("Working days") : k === "countif" ? say("Number of rows") : k === "share" ? of("Share of") : k === "grow" ? of("Growth of") : k === "run" ? of("Running total of") : k === "rank" ? of("Rank by") : k === "math" ? a + " " + told1(1) + " " + (at(2) || ask.formula().shown(FC.vals[2])) : k === "join" ? a + ", " + at(2) : k === "round" ? of("Rounded") : k === "days" ? say("Days") : k === "month" ? say("Month") : k === "part" ? at(2) : k === "look" ? a : ""; t = String(t).trim() || say("Result");
    a = t; while (had.indexOf(fsLike(t)) >= 0) t = a + " " + (++n); return t;
  }
  function fsBare(A: Standing): boolean { return A.own!.r >= 0 && !String(ask.cells().raw(A.s, A.own!.r, A.c)).trim(); }      // whether the column has no heading yet: it is given one as it is filled
  function told1(i: number): string { return fcCard().parts[i].list.filter(function (o: unknown[]) { return o[0] === FC.vals[i]; })[0][2]; }      // the short sign of a choice
  return { prev: fsPrev, runs: fsRuns, found: fsFound, title: fsTitle, bare: fsBare };
}
