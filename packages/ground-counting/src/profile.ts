// One profile of a table: the facts of every column (how many are empty, the smallest, the most common, what is far off, look-alikes) and what is off in the data, by fixed rules.
// Values in, values out. A profile is worked out when it is asked, never by itself: who asks keeps it for that list of rows.
import type * as Words from '@madav-studio/ground-words';

type Loose = Record<string, any>;
// A table is plain values, and no row is copied: what a page from a file, a kept source and the reader's result have alike.
export interface Table {
  rows: readonly any[];                                               // every row a list of cells
  cols: readonly string[];                                            // the columns in their order; a column's cell stands in a row at its place in this list
  dims?: Record<string, readonly any[]>;                              // a grouping: its cell is the place of its name in this list
  sums?: readonly string[]; avg?: readonly string[];                  // the figures: a number, or null where the cell was empty; those that are averaged, never added up
  labels?: Record<string, any>; month?: string;                       // the columns' names; the column of the month: "2026-03", or "" where the row has none
  words?: Record<string, readonly number[]>;                          // the rows where a figure's cell held words and no figure
  mixed?: Record<string, { w: readonly any[] }>;                      // a column with two units: its cells that are no figure to add up, in words
  at?: Record<string, number>; months?: readonly string[]; vals?: Record<string, readonly any[]>;      // a page's own: where a column stands, a month's place in this list, one value a row beside the rows
}
export type ColumnKind = 'dim' | 'sum' | 'avg' | 'month';
export interface Value { name: string; n: number; ix: number; share?: number; [more: string]: any }      // a value of a grouping, on how many rows it stands, its place in the names
export interface Column {
  key: string; label: string; kind: ColumnKind; n: number; empty: number; given: number;
  distinct: number; unique: boolean;                                  // how many values that say something; every row another one
  min: any; max: any; mean: number | null; sum: number | null; below: number; belowSum: any; zero: number;      // a figure's
  first: string; last: string; months: [string, number][];            // a month's
  top: Value[]; all: Value[]; blank: Value[];                         // a grouping's: the commonest five, all that say something, the names in use that say nothing
  pattern: string;                                                    // the shape most values share, a letter as "A", a digit as "0"; "" when under 80 in 100 share one
}
export interface Profile { n: number; cols: Column[]; by: Record<string, Column>; lean?: boolean }      // `lean`: only what `quality` reads, never shown
export interface QualityAsk { profile?: Profile | null; twice?: number }                                // the profile where it is worked out already; how many lines stand a second time
export interface Finding { kind: string; t: string; n?: number; key?: string; label?: string; of?: number; [more: string]: any }
export interface Shape { measures: number; month: number; grouping: number; countries?: number }
// What a column's card says beyond the facts. Far off, the one rule: the values in their order, the middle half of them taken; a value is far off when it lies further outside that half than
// three times its width. Under eight values, or where the middle half has no width, nothing is called far off.
export interface More { [more: string]: any; kind: ColumnKind; n: number; id: boolean; words: number | null }
export interface ProfileAsk {
  words: Pick<typeof Words, 'line' | 'say'>;                          // a finding and a column's fact in words
  add(a: number, x: number): number;                                  // the exact adding, asked each time
  header(text: string): string;                                       // how two headings are compared: the one rule of look-alikes
  worded?(T: any, key: string, row: number): boolean;                 // is the cell a figure of another unit? Handed in where the card's half is there; a downloaded file goes without, as before
}

const EMPTYNAME = /^(|not given|.+ not given|unknown|n\/a|\(none\)|tbd)$/i;

export function profileRules(ask: ProfileAsk) {
  function empty(nm: unknown): boolean { return EMPTYNAME.test(String(nm == null ? "" : nm).trim()); }
  // of those, the words a person wrote ("n/a", "unknown", "(none)", "tbd"), which may be true; the others are an empty cell or the app's own words
  // for a file's empty cell ("Region not given"). Whoever would replace what says nothing asks this first (Fill the empty cells)
  function written(name: unknown): boolean { return empty(name) && !/^$|(^|\s)not given$/i.test(String(name == null ? "" : name).trim()); }
  function has(o: object, k: string): boolean { return Object.prototype.hasOwnProperty.call(o, k); }
  function list(v: any): any[] { return Array.isArray(v) ? v : []; }
  // the shape of a value: a letter as "A", a digit as "0", anything else as itself; the first 40 characters
  function shapeOf(t: string): string {
    var out = "", c, i, n = Math.min(t.length, 40);
    for (i = 0; i < n; i++) { c = t.charAt(i); out += c >= "0" && c <= "9" ? "0" : c.toLowerCase() !== c.toUpperCase() ? "A" : c; }
    return out;
  }
  function kindOf(T: any, k: string): ColumnKind { return k === T.month && k ? "month" : list(T.sums).indexOf(k) >= 0 || (T.vals && has(T.vals, k) && !(T.dims && has(T.dims, k))) ? (list(T.avg).indexOf(k) >= 0 ? "avg" : "sum") : "dim"; }
  function blankCol(T: Table, k: string, kind: ColumnKind, n: number): Column {
    return { key: k, label: String(T.labels && T.labels[k] != null ? T.labels[k] : k), kind: kind, n: n, empty: 0, given: 0, distinct: 0, unique: false, min: null, max: null, mean: null, sum: null,
      below: 0, belowSum: 0, zero: 0, first: "", last: "", months: [], top: [], all: [], blank: [], pattern: "" };
  }
  function dimCol(T: Table, c: Column, rows: readonly any[], at: any, lean: boolean): Column {
    var names = list(T.dims && T.dims[c.key]), per: number[] = [], n = rows.length, i, v, off = 0, own = T.vals && has(T.vals, c.key) ? list(T.vals[c.key]) : null;      // a grouping's values kept beside the rows, as a figure's are
    if (lean && !names.some(empty)) return c;
    for (i = 0; i < n; i++) { v = own ? own[i] : rows[i][at]; if (typeof v === "number" && v >= 0 && v < names.length) per[v] = (per[v] || 0) + 1; else off++; }
    var said: Value[] = [], shapes: Record<string, number> = {}, best = "", bestN = 0;
    for (i = 0; i < names.length; i++) {
      if (!per[i]) continue;
      var nm = String(names[i] == null ? "" : names[i]);
      if (empty(nm)) { c.blank.push({ name: nm, n: per[i], ix: i }); c.empty += per[i]; continue; }
      said.push({ name: nm, n: per[i], share: 0, ix: i }); c.given += per[i];
      var s = shapeOf(nm.trim()); shapes[s] = (shapes[s] || 0) + per[i]; if (shapes[s] > bestN) { bestN = shapes[s]; best = s; }
    }
    c.empty += off; c.distinct = said.length; c.unique = n > 0 && c.given === n && said.length === n;
    var byN = function (a: Value, b: Value) { return b.n - a.n || a.ix - b.ix; };
    c.blank.sort(byN);
    c.all = said.sort(byN); c.top = c.all.slice(0, 5); c.top.forEach(function (t: any) { t.share = t.n / n; });
    c.pattern = c.given && bestN >= 0.8 * c.given && /[A0]/.test(best) ? best : "";
    return c;
  }
  function sumCol(T: Table, c: Column, rows: readonly any[], at: any, lean: boolean): Column {
    var own = T.vals && has(T.vals, c.key) ? list(T.vals[c.key]) : null, n = rows.length, i, v: any, sum: number = 0, units = false, seen = !lean && typeof Set === "function" ? new Set() : null;
    for (i = 0; i < n; i++) {
      v = own ? own[i] : rows[i][at];
      if (typeof v !== "number" || v !== v) { if (ask.worded!(T, c.key, i)) { c.given++; units = true; } else c.empty++; continue; }
      c.given++; sum = ask.add(sum, v); if (seen) seen.add(v);
      if (c.min === null || v < c.min) c.min = v; if (c.max === null || v > c.max) c.max = v;
      if (v < 0) { c.below++; c.belowSum = ask.add(c.belowSum, v); } else if (v === 0) c.zero++;
    }
    c.sum = c.given && !units ? sum : null; c.mean = c.given && !units ? sum / c.given : null; c.distinct = seen ? seen.size : 0; c.unique = n > 0 && c.given === n && c.distinct === n;
    return c;
  }
  function monthCol(T: Table, c: Column, rows: readonly any[], at: any): Column {
    var names = Array.isArray(T.months) ? T.months : null, by: Record<string, number> = {}, n = rows.length, i, v;
    for (i = 0; i < n; i++) { v = rows[i][at]; v = typeof v === "number" ? (names && names[v]) || "" : v || ""; if (v) by[v] = (by[v] || 0) + 1; else c.empty++; }
    var ms = Object.keys(by).sort(); c.given = n - c.empty; c.distinct = ms.length;
    c.months = ms.map(function (m: any) { return [m, by[m]]; }); c.first = ms.length ? ms[0] : ""; c.last = ms.length ? ms[ms.length - 1] : "";
    return c;
  }
  function of(T: any, o?: { lean?: boolean } | null): Profile {
    T = T && typeof T === "object" ? T : {};
    var rows = list(T.rows), cols = list(T.cols), out: Profile = { n: rows.length, cols: [], by: {} }, lean = !!(o && o.lean);
    if (lean) out.lean = true;
    cols.forEach(function (k: string, i: number) {
      var kind = kindOf(T, k), c = blankCol(T, k, kind, rows.length), at = T.at && has(T.at, k) ? T.at[k] : i;
      out.by[k] = kind === "month" ? monthCol(T, c, rows, at) : kind === "dim" ? dimCol(T, c, rows, at, lean) : sumCol(T, c, rows, at, lean);
      out.cols.push(out.by[k]);
    });
    return out;
  }
  // one(table, key) -> the facts of one column alone, as `of` gives them for it: for a place that asks one column (a
  // column's filter), so the other columns are not walked; null for a key the table has not
  function one(T: any, key: string): Column | null {
    T = T && typeof T === "object" ? T : {};
    var rows = list(T.rows), i = list(T.cols).indexOf(key); if (i < 0) return null;
    var kind = kindOf(T, key), c = blankCol(T, key, kind, rows.length), at = T.at && has(T.at, key) ? T.at[key] : i;
    return kind === "month" ? monthCol(T, c, rows, at) : kind === "dim" ? dimCol(T, c, rows, at, false) : sumCol(T, c, rows, at, false);
  }
  // the months between a month column's first and last that no row has (600 months at most are walked)
  function gapsOf(c: Column): string[] {
    var by: Record<string, number> = {}, out: string[] = [], y = +c.first.slice(0, 4), mo = +c.first.slice(5, 7), k; c.months.forEach(function (m: any) { by[m[0]] = 1; }); if (!c.first) return out;
    for (var guard = 0; guard < 600; guard++) { k = y + "-" + (mo < 10 ? "0" : "") + mo; if (k >= c.last) break; if (!by[k]) out.push(k); mo++; if (mo > 12) { mo = 1; y++; } }
    return out;
  }
  function quality(T: any, o?: QualityAsk | null): Finding[] {
    o = o || {}; var pr = o.profile || of(T, { lean: true }), n = pr.n, out: Finding[] = [];
    if (!n) return out;
    pr.cols.forEach(function (c: Column) {
      if (c.kind !== "dim" || !c.blank.length) return;
      var cnt = 0; c.blank.forEach(function (b: any) { cnt += b.n; });
      out.push({ kind: "empty", t: cnt / n > 0.2 ? "r" : "a", key: c.key, label: c.label, n: cnt, of: n, go: [[c.key, c.blank[0].ix]] });
    });
    pr.cols.forEach(function (c: Column) {
      if (c.kind !== "sum") return;                                    // an averaged figure is not judged: its groups do not add up
      if (c.below) out.push({ kind: "below", t: "a", key: c.key, label: c.label, n: c.below, sum: c.belowSum });
      if (c.zero && c.zero < n) out.push({ kind: "zero", t: c.zero / n > 0.2 ? "a" : "i", key: c.key, label: c.label, n: c.zero, of: n });
    });
    pr.cols.forEach(function (c: Column) {
      if (c.kind !== "month") return;
      var ms = c.months, by: Record<string, number> = {}; ms.forEach(function (m: any) { by[m[0]] = m[1]; });
      if (c.empty) out.push({ kind: "nomonth", t: c.empty / n > 0.2 ? "r" : "a", n: c.empty, of: n });
      if (ms.length > 1) {
        var end = c.last, gap = gapsOf(c);
        if (gap.length) out.push({ kind: "gap", t: "r", months: gap, first: c.first, last: end });
        var before = ms.slice(-4, -1), mean = 0; before.forEach(function (m: any) { mean += m[1]; }); mean = before.length ? mean / before.length : 0;
        if (before.length >= 2 && by[end] < 0.6 * mean) out.push({ kind: "thin", t: "a", month: end, n: by[end], mean: mean });
      }
    });
    if (o.twice) out.push({ kind: "twice", t: "a", n: o.twice });
    var rank: Record<string, number> = { r: 0, a: 1, i: 2 }; out.sort(function (a: Finding, b: any) { return rank[a.t] - rank[b.t]; });
    return out;
  }
  function shape(pr: any, o?: { countries?: unknown } | null): Shape {
    var out: Shape = { measures: 0, month: 0, grouping: 0 }; o = o || {};
    list(pr && pr.cols).forEach(function (c: Column) {
      if (!c.n || c.empty === c.n) return;                              // a column empty on every row holds nothing to draw
      if (c.kind === "month") out.month = 1; else if (c.kind === "dim") out.grouping++; else out.measures++;
    });
    if (o.countries) out.countries = 1;
    return out;
  }
  /*app<*/
  // ---- what a column's card says beyond the facts
  var STEPS = 12, SIGNS = /[+#%<>=*\u00b1\u2264\u2265]|\d[.,]\d|[-\u2212]$/g;
  function id(c: Column | null | undefined): boolean { return !!c && c.given > 0 && c.distinct > 1 && (!!c.unique || c.distinct * 20 >= c.given * 19); }
  // a column's cell by its row, wherever the table holds it
  function cellOf(T: any, key: string): (row: number) => any {
    var rows = list(T.rows), own = T.vals && has(T.vals, key) ? list(T.vals[key]) : null, at = T.at && has(T.at, key) ? T.at[key] : list(T.cols).indexOf(key);
    return own ? function (i: number) { return own![i]; } : function (i: number) { return rows[i][at]; };
  }
  function worded(T: Table, key: string, i: number): boolean { var m = T.mixed && has(T.mixed, key) ? T.mixed[key].w : null; return !!m && m[i] != null; }      // a figure of a column with two units: it is no value to add up, and no empty cell
  function wordRows(T: Table, key: string): any[] | null { return T.words && has(T.words, key) ? list(T.words[key]) : null; }
  function alikeOf(all: readonly Value[]): Value[][] {
    var first: Map<string, Value> = new Map(), by: Map<string, Value[]> = new Map();      // a list is made only where a second one comes: a column of 250,000 IDs makes none
    all.forEach(function (t: Value) {
      if (t.name.toLowerCase() === t.name.toUpperCase()) return;      // no letter in it: a figure or a code of digits is what it says
      var k = ask.header(t.name) + "|" + (t.name.trim().match(SIGNS) || []).join(" "), f = first.get(k);
      if (!f) first.set(k, t); else if (by.has(k)) by.get(k)!.push(t); else by.set(k, [f, t]);
    });
    var sum = function (g: any) { return g.reduce(function (a: number, t: Value) { return a + t.n; }, 0); };
    return Array.from(by.values()).sort(function (a: any, b: any) { return sum(b) - sum(a) || a[0].ix - b[0].ix; });
  }
  function more(T: any, key: string, facts?: Column | null): More | null {
    T = T && typeof T === "object" ? T : {}; var c = facts || one(T, key); if (!c) return null;
    var out: More = { kind: c.kind, n: c.n, id: c.kind === "dim" && id(c), words: null }, i: number, v: any;
    if (c.kind === "month") {
      out.gaps = gapsOf(c); out.run = c.months.map(function (m: any) { return [m[0], m[1]]; }).concat(out.gaps.map(function (m: any) { return [m, 0]; })).sort(function (a: any, b: any) { return a[0] < b[0] ? -1 : 1; });
      return out;
    }
    if (c.kind === "dim") {
      out.twice = { n: 0, rows: 0 }; out.shortest = ""; out.longest = ""; out.alike = alikeOf(c.all);
      c.all.forEach(function (t: any, j: any) {
        if (t.n > 1) { out.twice.n++; out.twice.rows += t.n; }
        if (!j || t.name.length < out.shortest.length) out.shortest = t.name; if (t.name.length > out.longest.length) out.longest = t.name;
      });
      return out;
    }
    var ws: any = wordRows(T, key); out.words = ws ? ws.length : null; out.total = c.kind === "sum" ? c.sum : null; out.mid = null; out.far = null; out.steps = [];
    if (!c.given) return out;
    var get = cellOf(T, key), vs = new Float64Array(c.given), k = 0; for (i = 0; i < c.n; i++) { v = get(i); if (typeof v === "number" && v === v) vs[k++] = v; }
    vs.sort();
    var at = function (q: number) { var x = (k - 1) * q, f = Math.floor(x); return f + 1 < k ? vs[f] + (vs[f + 1] - vs[f]) * (x - f) : vs[f]; };
    var a = at(0.25), b = at(0.75), lo = 0, hi = k; out.mid = +at(0.5).toPrecision(15);
    if (k >= 8 && b > a) {
      var low = a - 3 * (b - a), high = b + 3 * (b - a); while (vs[lo] < low) lo++; while (vs[hi - 1] > high) hi--;
      out.far = { n: lo + k - hi, low: low, high: high };
    }
    var from = vs[lo], wide = (vs[hi - 1] - from) / STEPS; if (!(wide > 0) || wide === Infinity) return out;
    for (i = 0; i < STEPS; i++) out.steps.push({ from: from + wide * i, to: i === STEPS - 1 ? vs[hi - 1] : from + wide * (i + 1), n: 0 });
    for (i = lo; i < hi; i++) out.steps[Math.min(STEPS - 1, Math.floor((vs[i] - from) / wide))].n++;
    return out;
  }
  function rows(T: any, key: string, what: string, m?: { far?: { low: number; high: number } | null } | null): number[] {
    T = T && typeof T === "object" ? T : {}; var n = list(T.rows).length, out: number[] = [], i, v, kind = list(T.cols).indexOf(key) < 0 ? "" : kindOf(T, key), get = cellOf(T, key);
    if (!kind) return out; if (what === "words") return (wordRows(T, key) || []).slice();
    var names: any = kind === "dim" ? list(T.dims && T.dims[key]) : null, on: any = null, months = Array.isArray(T.months) ? T.months : null;
    if (names && what === "empty") on = names.map(function (nm: any) { return !empty(nm); });
    if (names && what === "twice") { var per: number[] = []; for (i = 0; i < n; i++) { v = get(i); per[v] = (per[v] || 0) + 1; } on = names.map(function (nm: any, ix: number) { return per[ix] > 1 && !empty(nm); }); }
    for (i = 0; i < n; i++) {
      v = get(i);
      if (what === "empty" ? names ? !on[v] : kind === "month" ? !(typeof v === "number" ? months && months[v] : v) : (typeof v !== "number" || v !== v) && !worded(T, key, i)
        : what === "twice" ? !!on && on[v] : what === "far" && !!(m && m.far) && typeof v === "number" && (v < m.far.low || v > m.far.high)) out.push(i);
    }
    return out;
  }
  return { of: of, one: one, quality: quality, say: ask.words.say, line: ask.words.line, shape: shape, empty: empty, written: written, form: shapeOf, id: id, alike: alikeOf, more: more, rows: rows, worded: worded };
}
