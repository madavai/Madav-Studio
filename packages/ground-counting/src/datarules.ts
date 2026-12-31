// Checks on a data source: what a column of a table should hold, said as values, proposed from the one profile, and the rows where it does not. Bad data is marked, never blocked.
// Values in, values out. Every fact is the one profile's, handed in and never worked out here; no row is copied or changed.
import type * as Words from '@madav-studio/ground-words';

type CheckWays = Words.CheckWays;

// A check is values, picked and never written by the reader. An empty cell is the matter of `given` alone.
export interface DataCheck {
  id: string;                                                         // "<kind>:<column's key>"
  kind: string;                                                       // given: never empty; unique: no value twice; list: one of `list`; between: from `min` to `max`, both counted in; pattern; date
  col: string; list?: string[]; min?: number; max?: number;
  pattern?: string; like?: string;                                    // the shape of a value, a letter as "A", a digit as "0"; with the letters every value shares written as they are, for the words alone
}
export interface Issue { id: string; n: number; rows: number[] }      // how many rows do not hold a check, and which, in their order
export interface Health { pass: number; found: number }               // how many checks hold on every row, how many found something
export interface CheckLine { id: string; col: string; kind: string; check: DataCheck; on: boolean; text: string; n: number; found: string }      // `on`: kept with the source
export interface DataRulesAsk {
  words: Pick<typeof Words, 'checkFound' | 'checkSaid' | 'checksHead'>;      // a check, what it found and a source's health in words
  form(): ((text: string) => string) | null | undefined;              // the shape of a value and whether a name says nothing: the profile's rules, asked each time
  empty(): ((name: string) => boolean) | null | undefined;
  did(what: string): void;                                            // a column was read once more
}

export function dataRules(ask: DataRulesAsk) {
  var checkSaid = ask.words.checkSaid, checkFound = ask.words.checkFound;
  var KINDS = [["given", "Never empty"], ["unique", "No value twice"], ["list", "One of a list"], ["between", "Between two figures"], ["pattern", "A pattern"], ["date", "A date"]];      // the six, in the order a card lists them
  var RANK: Record<string, number> = {}; KINDS.forEach(function (k, i) { RANK[k[0]!] = i; });
  function has(o: object, k: string): boolean { return Object.prototype.hasOwnProperty.call(o, k); }
  function list(v: any): any[] { return Array.isArray(v) ? v : []; }
  function text(v: unknown, n: number): string { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function fin(v: any): v is number { return typeof v === "number" && v === v && v !== Infinity && v !== -Infinity; }
  function one(c: any): DataCheck | null {
    if (!c || typeof c !== "object" || !has(RANK, String(c.kind))) return null;
    var col = String(c.col == null ? "" : c.col); if (!/^[A-Za-z0-9_-]{1,60}$/.test(col)) return null;
    var out: any = { id: c.kind + ":" + col, kind: String(c.kind), col: col };
    if (out.kind === "list") {
      var seen: Record<string, number> = {}; out.list = [];
      list(c.list).forEach(function (v: any) { v = text(v, 120); if (!v || seen["k" + v] || out.list.length >= 60) return; seen["k" + v] = 1; out.list.push(v); });
      if (!out.list.length) return null;
    } else if (out.kind === "between") {
      if (!fin(c.min) || !fin(c.max)) return null;
      out.min = Math.min(c.min, c.max); out.max = Math.max(c.min, c.max);
    } else if (out.kind === "pattern") {
      out.pattern = String(c.pattern == null ? "" : c.pattern).replace(/[\u0000-\u001f<>]/g, " ").slice(0, 40); if (!/[A0]/.test(out.pattern)) return null;
      out.like = String(c.like == null ? "" : c.like).replace(/[\u0000-\u001f<>]/g, " ").slice(0, 40); if (out.like.length !== out.pattern.length) out.like = out.pattern;
    }
    return out;
  }
  function clean(checks: unknown): DataCheck[] {
    var seen: Record<string, number> = {}, out: DataCheck[] = [];
    list(checks).forEach(function (c: any) { c = one(c); if (!c || seen[c.id] || out.length >= 200) return; seen[c.id] = 1; out.push(c); });
    return out;
  }
  // the shape with the letters every value of that shape shares written as they are: "SO-000000" of "AA-000000"
  function likeOf(c: any, form: (text: string) => string): string {
    var like: any = null, i: number;
    list(c.all).forEach(function (t: any) {
      var nm = String(t.name).trim(); if (form(nm) !== c.pattern) return;
      if (like === null) { like = nm.split(""); return; }
      for (i = 0; i < like.length; i++) if (like[i] !== nm.charAt(i)) like[i] = "";
    });
    if (!like) return c.pattern;
    return c.pattern.split("").map(function (s: string, j: number) { return s === "A" && like[j] ? like[j] : s; }).join("");
  }
  function propose(pr: any, cols?: readonly unknown[] | null): DataCheck[] {
    if (!pr || pr.lean || !pr.n) return [];
    var want = cols ? list(cols).map(function (c: any) { return String(c && typeof c === "object" ? c.key : c); }) : null, out: any[] = [], n = pr.n, form = ask.form();
    list(pr.cols).forEach(function (c: any) {
      if (!c || (want && want.indexOf(c.key) < 0)) return;
      var some = c.given > 0, full = some && c.empty <= 0.05 * n;
      if (c.kind === "month") { if (some) out.push({ kind: "date", col: c.key }); return; }
      if (full) out.push({ kind: "given", col: c.key });
      if (c.kind === "dim") {
        var few = c.distinct >= 2 && c.distinct <= 12 && c.given >= 2 * c.distinct;
        if (c.unique) out.push({ kind: "unique", col: c.key });
        if (few) out.push({ kind: "list", col: c.key, list: list(c.all).map(function (t: any) { return t.name; }) });
        else if (c.pattern && c.distinct > 12 && form) out.push({ kind: "pattern", col: c.key, pattern: c.pattern, like: likeOf(c, form) });
      } else if (some && fin(c.min) && fin(c.max)) out.push({ kind: "between", col: c.key, min: c.min, max: c.max });
    });
    return clean(out);
  }
  // one column read once for every check that asks of it
  function column(T: any, key: string, mine: DataCheck[], by: Record<string, Issue>): void {
    var rows: any[] = list(T.rows), n = rows.length, at = T.at && has(T.at, key) ? T.at[key] : list(T.cols).indexOf(key), own = T.vals && has(T.vals, key) ? list(T.vals[key]) : null, day = own || list(T.sums).indexOf(key) >= 0 || list(T.told).indexOf(key) >= 0 ? -1 : list(T.said).indexOf(key); if (day >= 0) day += list(T.cols).length;      // a date's day stands after the columns: two days of one month are two values
    var names = T.dims && has(T.dims, key) && Array.isArray(T.dims[key]) ? T.dims[key] : null, month = !!T.month && key === T.month, months = month && Array.isArray(T.months) ? T.months : null;
    var empty: any = ask.empty(), form: any = ask.form(), i, j, v: any, c, ok;
    ask.did("checkCol");
    // a grouping: what each of its names answers is worked out once a name, then a row asks by its index
    var said: any = names ? names.map(function (nm: any) { nm = String(nm == null ? "" : nm); return empty ? !empty(nm) : nm.trim() !== ""; }) : null;
    var tests = mine.map(function (k: DataCheck) {
      var out: number[] = by[k.id].rows, t: any = { k: k, out: out };
      if (k.kind === "unique") { t.seen = typeof Map === "function" ? new Map() : null; t.first = []; return t; }
      if (!names) return t;
      if (k.kind === "list") { var set: Record<string, number> = {}; k.list!.forEach(function (x: any) { set["k" + x] = 1; }); t.ok = names.map(function (nm: any, ix: number) { return !said[ix] || set["k" + text(nm, 120)] === 1; }); }
      if (k.kind === "pattern") t.ok = names.map(function (nm: any, ix: number) { return !said[ix] || !form || form(String(nm).trim()) === k.pattern; });
      return t;
    });
    for (i = 0; i < n; i++) {
      v = own ? own[i] : rows[i][at];
      if (month) { v = typeof v === "number" ? (months && months[v]) || "" : v || ""; ok = /^\d{4}-\d{2}/.test(v); }
      else if (names) ok = typeof v === "number" && v >= 0 && v < names.length && said[v];
      else ok = fin(v);
      for (j = 0; j < tests.length; j++) {
        c = tests[j];
        if (c.k.kind === "given" || c.k.kind === "date") { if (!ok) c.out.push(i); }
        else if (!ok) continue;
        else if (c.k.kind === "unique") { if (!c.seen) continue; var u: any = day >= 0 && rows[i][day] != null ? rows[i][day] : v, f: any = c.seen.get(u); if (f === undefined) c.seen.set(u, i); else { if (f >= 0) { c.first.push(f); c.seen.set(u, -1); } c.out.push(i); } }
        else if (c.k.kind === "between") { if (!names && !month && (v < c.k.min || v > c.k.max)) c.out.push(i); }
        else if (c.ok && !c.ok[v]) c.out.push(i);
      }
    }
    // the first row of a value that stands twice is found too, in the rows' order
    tests.forEach(function (t: any) { if (t.first && t.first.length) { var all = t.out.concat(t.first).sort(function (a: number, b: number) { return a - b; }); by[t.k.id].rows = all; } });
  }
  function check(T: any, checks: unknown): Issue[] {
    T = T && typeof T === "object" ? T : {};
    var cs = clean(checks), cols = list(T.cols), by: Record<string, Issue> = {}, per: Record<string, DataCheck[]> = {}, order: string[] = [];
    cs.forEach(function (c: DataCheck) {
      if (cols.indexOf(c.col) < 0) return;
      by[c.id] = { id: c.id, n: 0, rows: [] };
      if (!per[c.col]) { per[c.col] = []; order.push(c.col); } per[c.col].push(c);
    });
    order.forEach(function (k: string) { column(T, k, per[k], by); });
    return cs.filter(function (c: DataCheck) { return by[c.id]; }).map(function (c: DataCheck) { var x = by[c.id]; x.n = x.rows.length; return x; });
  }
  function health(issues: unknown): Health {
    var out: Health = { pass: 0, found: 0 };
    list(issues).forEach(function (x: any) { if (x && x.n > 0) out.found++; else if (x) out.pass++; });
    return out;
  }
  // the sentences stand in datarules-check-result-said.js; what is asked of it here goes through the bridge
  function say(c: any, o?: CheckWays | null): string { c = one(c); return c ? checkSaid(c, o) : ""; }
  function all(pr: any, kept: unknown): DataCheck[] {
    var mine = clean(kept), by: Record<string, DataCheck> = {}, used: Record<string, number> = {}, out: DataCheck[] = [], order = pr ? list(pr.cols).map(function (c: any) { return c.key; }) : [];
    mine.forEach(function (c: any) { by[c.id] = c; });
    var prop = propose(pr), rest = function (col: string) { mine.forEach(function (c: any) { if (c.col === col && !used[c.id]) { used[c.id] = 1; out.push(c); } }); };
    order.forEach(function (col: string) {
      prop.forEach(function (c: any) { if (c.col !== col) return; used[c.id] = 1; out.push(by[c.id] || c); });
      rest(col);
    });
    return out;
  }
  function lines(pr: any, kept: unknown, issues: unknown, o?: CheckWays | null): CheckLine[] {
    var on: Record<string, number> = {}, at: Record<string, Issue> = {}; clean(kept).forEach(function (c: DataCheck) { on[c.id] = 1; }); list(issues).forEach(function (x: any) { if (x) at[x.id] = x; });
    return all(pr, kept).map(function (c: DataCheck) { var x = at[c.id] || null; return { id: c.id, col: c.col, kind: c.kind, check: c, on: on[c.id] === 1, text: say(c, o), n: x ? x.n : 0, found: checkFound(x, o) }; });
  }
  return { KINDS: KINDS, clean: clean, propose: propose, check: check, health: health, say: say, found: checkFound, head: ask.words.checksHead, all: all, lines: lines };
}
