// Checks on a data source (plan step DA5a of docs/plan-data.md, Part A; the owner's observation 59 (h): "bad data is marked, never
// blocks"; the owner's rule of 20 December 2026: a data core capability, no row of Admin Control, no switch). PORTAL.datarules: what a
// column of a table should hold, said as values, proposed from the one profile, and the rows where it does not. Values in, values
// out: no page, no element, no clock, no store, no model. It asks the one profile for every fact (PORTAL.profile.of, handed in: who
// asks keeps it once per list of rows, PORTAL.ledger.once) and never works a fact out itself; the lines that stand twice stay
// PORTAL.ledger.twice. Checked by tools/check-datarules.mjs (tests/test_datarules.py). Not in a downloaded file.
//
// A check is values, picked and never written by the reader: { id ("<kind>:<column's key>"), kind, col, ... its own values }
//   given    the column is never empty (a name that says nothing, a figure's empty cell, a row with no month)
//   unique   the column has no value twice (every row that shares its value with another is found; an empty cell is given's)
//   list     { list: [name, ...] } a grouping's value is one of these names (an empty one is given's)
//   between  { min, max } a figure lies between the two, both counted in (an empty cell is given's)
//   pattern  { pattern, like } a grouping's value has this shape, a letter as "A", a digit as "0" (PORTAL.profile.form); `like` is
//            the shape with the letters every value shares written as they are ("SO-000000"), for the words alone
//   date     the column of the month: the row has a date that was read
// A table is the kept record as it is (the shape PORTAL.profile reads: `rows`, `cols`, `dims`, `sums`, `month`, and `at`, `vals`
// where a column stands elsewhere); no row is copied or changed.
//
// KINDS -> [[kind, its words], ...] the six, in the order a card lists them
// clean(checks) -> the list as it is kept: every check a known kind with its column and its own values, each id once, 200 at most
// propose(profile, cols) -> [check, ...] what the profile supports, by fixed rules, in the columns' order (`cols`: the keys, or
//   { key } each, to ask of those columns alone; left out: every column): never empty where at most 5 % of the rows are empty; no
//   value twice where every row has another value (a grouping); one of its values where a grouping has 2 to 12 of them and each
//   stands twice on average; a pattern where the profile says one and the grouping has more than 12 values; a figure between its
//   smallest and its largest; the month's column a date. A lean profile proposes nothing.
// check(table, checks) -> [{ id, n, rows: [row, ...] }] one issue a check whose column the table has, in the checks' order: how many
//   rows do not hold it and which, by their place, in their order. A column is read once however many checks ask of it
//   (PORTAL.ledger.did("checkCol") counts the passes); a check of a column that is gone gives no issue.
// health(issues) -> { pass, found }: how many checks hold on every row and how many found something
// say(check, o) -> the check in plain words ("Order ID is never empty"); o: { label(col) (the column's name), count(n), figure(col, v) }
// found(issue, o) -> what it found ("14 rows", "1 row"; "" where it holds); o: { count(n) }
// head(health, o) -> the one line of a source's health ("All checks pass", "2 checks found something", "1 check found something";
//   "" where no check is kept)
// lines(profile, kept, issues, o) -> what a card lists: [{ id, col, kind, check, on (kept with the source), text, n, found }], the
//   proposals in the columns' order with a kept check in its proposal's place (its own values, never the proposal's) and a kept one
//   the profile no longer proposes after its column's; `issues` those of every check listed (`all(profile, kept)` gives that list)
// all(profile, kept) -> the checks a card lists, as `lines` orders them
/*app<*/
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {});
  var KINDS = [["given", "Never empty"], ["unique", "No value twice"], ["list", "One of a list"], ["between", "Between two figures"], ["pattern", "A pattern"], ["date", "A date"]];
  var RANK = {}; KINDS.forEach(function (k, i) { RANK[k[0]] = i; });
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function list(v) { return Array.isArray(v) ? v : []; }
  function text(v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function fin(v) { return typeof v === "number" && v === v && v !== Infinity && v !== -Infinity; }
  function one(c) {
    if (!c || typeof c !== "object" || !has(RANK, String(c.kind))) return null;
    var col = String(c.col == null ? "" : c.col); if (!/^[A-Za-z0-9_-]{1,60}$/.test(col)) return null;
    var out = { id: c.kind + ":" + col, kind: String(c.kind), col: col };
    if (out.kind === "list") {
      var seen = {}; out.list = [];
      list(c.list).forEach(function (v) { v = text(v, 120); if (!v || seen["k" + v] || out.list.length >= 60) return; seen["k" + v] = 1; out.list.push(v); });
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
  function clean(checks) {
    var seen = {}, out = [];
    list(checks).forEach(function (c) { c = one(c); if (!c || seen[c.id] || out.length >= 200) return; seen[c.id] = 1; out.push(c); });
    return out;
  }
  // the shape with the letters every value of that shape shares written as they are: "SO-000000" of "AA-000000"
  function likeOf(c, form) {
    var like = null, i;
    list(c.all).forEach(function (t) {
      var nm = String(t.name).trim(); if (form(nm) !== c.pattern) return;
      if (like === null) { like = nm.split(""); return; }
      for (i = 0; i < like.length; i++) if (like[i] !== nm.charAt(i)) like[i] = "";
    });
    if (!like) return c.pattern;
    return c.pattern.split("").map(function (s, j) { return s === "A" && like[j] ? like[j] : s; }).join("");
  }
  function propose(pr, cols) {
    if (!pr || pr.lean || !pr.n) return [];
    var want = cols ? list(cols).map(function (c) { return String(c && typeof c === "object" ? c.key : c); }) : null, out = [], n = pr.n, form = P.profile && P.profile.form;
    list(pr.cols).forEach(function (c) {
      if (!c || (want && want.indexOf(c.key) < 0)) return;
      var some = c.given > 0, full = some && c.empty <= 0.05 * n;
      if (c.kind === "month") { if (some) out.push({ kind: "date", col: c.key }); return; }
      if (full) out.push({ kind: "given", col: c.key });
      if (c.kind === "dim") {
        var few = c.distinct >= 2 && c.distinct <= 12 && c.given >= 2 * c.distinct;
        if (c.unique) out.push({ kind: "unique", col: c.key });
        if (few) out.push({ kind: "list", col: c.key, list: list(c.all).map(function (t) { return t.name; }) });
        else if (c.pattern && c.distinct > 12 && form) out.push({ kind: "pattern", col: c.key, pattern: c.pattern, like: likeOf(c, form) });
      } else if (some && fin(c.min) && fin(c.max)) out.push({ kind: "between", col: c.key, min: c.min, max: c.max });
    });
    return clean(out);
  }
  // one column read once for every check that asks of it
  function column(T, key, mine, by) {
    var rows = list(T.rows), n = rows.length, at = T.at && has(T.at, key) ? T.at[key] : list(T.cols).indexOf(key), own = T.vals && has(T.vals, key) ? list(T.vals[key]) : null, day = own || list(T.sums).indexOf(key) >= 0 || list(T.told).indexOf(key) >= 0 ? -1 : list(T.said).indexOf(key); if (day >= 0) day += list(T.cols).length;      // a date's day stands after the columns (step IN2): two days of one month are two values
    var names = T.dims && has(T.dims, key) && Array.isArray(T.dims[key]) ? T.dims[key] : null, month = !!T.month && key === T.month, months = month && Array.isArray(T.months) ? T.months : null;
    var empty = P.profile && P.profile.empty, form = P.profile && P.profile.form, i, j, v, c, ok;
    if (P.ledger && P.ledger.did) P.ledger.did("checkCol");
    // a grouping: what each of its names answers is worked out once a name, then a row asks by its index
    var said = names ? names.map(function (nm) { nm = String(nm == null ? "" : nm); return empty ? !empty(nm) : nm.trim() !== ""; }) : null;
    var tests = mine.map(function (k) {
      var out = by[k.id].rows, t = { k: k, out: out };
      if (k.kind === "unique") { t.seen = typeof Map === "function" ? new Map() : null; t.first = []; return t; }
      if (!names) return t;
      if (k.kind === "list") { var set = {}; k.list.forEach(function (x) { set["k" + x] = 1; }); t.ok = names.map(function (nm, ix) { return !said[ix] || set["k" + text(nm, 120)] === 1; }); }
      if (k.kind === "pattern") t.ok = names.map(function (nm, ix) { return !said[ix] || !form || form(String(nm).trim()) === k.pattern; });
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
        else if (c.k.kind === "unique") { if (!c.seen) continue; var u = day >= 0 && rows[i][day] != null ? rows[i][day] : v, f = c.seen.get(u); if (f === undefined) c.seen.set(u, i); else { if (f >= 0) { c.first.push(f); c.seen.set(u, -1); } c.out.push(i); } }
        else if (c.k.kind === "between") { if (!names && !month && (v < c.k.min || v > c.k.max)) c.out.push(i); }
        else if (c.ok && !c.ok[v]) c.out.push(i);
      }
    }
    // the first row of a value that stands twice is found too, in the rows' order
    tests.forEach(function (t) { if (t.first && t.first.length) { var all = t.out.concat(t.first).sort(function (a, b) { return a - b; }); by[t.k.id].rows = all; } });
  }
  function check(T, checks) {
    T = T && typeof T === "object" ? T : {};
    var cs = clean(checks), cols = list(T.cols), by = {}, per = {}, order = [];
    cs.forEach(function (c) {
      if (cols.indexOf(c.col) < 0) return;
      by[c.id] = { id: c.id, n: 0, rows: [] };
      if (!per[c.col]) { per[c.col] = []; order.push(c.col); } per[c.col].push(c);
    });
    order.forEach(function (k) { column(T, k, per[k], by); });
    return cs.filter(function (c) { return by[c.id]; }).map(function (c) { var x = by[c.id]; x.n = x.rows.length; return x; });
  }
  function health(issues) {
    var out = { pass: 0, found: 0 };
    list(issues).forEach(function (x) { if (x && x.n > 0) out.found++; else if (x) out.pass++; });
    return out;
  }
  function ways(o) {
    o = o || {};
    return { label: typeof o.label === "function" ? o.label : String, count: typeof o.count === "function" ? o.count : String, figure: typeof o.figure === "function" ? o.figure : function (k, v) { return String(v); } };
  }
  function say(c, o) {
    c = one(c); if (!c) return "";
    var w = ways(o), L = w.label(c.col);
    return c.kind === "given" ? L + " is never empty" : c.kind === "unique" ? L + " has no value twice"
      : c.kind === "list" ? (c.list.length === 1 ? L + " is always " + c.list[0] : L + " is one of " + w.count(c.list.length) + " values")
      : c.kind === "between" ? (c.min === c.max ? L + " is " + w.figure(c.col, c.min) : L + " is between " + w.figure(c.col, c.min) + " and " + w.figure(c.col, c.max))
      : c.kind === "pattern" ? L + " looks like " + c.like : L + " is a date";
  }
  function found(x, o) { var n = x && x.n > 0 ? x.n : 0; return n ? ways(o).count(n) + (n === 1 ? " row" : " rows") : ""; }
  function head(h, o) {
    if (!h || !(h.pass + h.found)) return "";
    return h.found ? ways(o).count(h.found) + (h.found === 1 ? " check found something" : " checks found something") : "All checks pass";
  }
  function all(pr, kept) {
    var mine = clean(kept), by = {}, used = {}, out = [], order = pr ? list(pr.cols).map(function (c) { return c.key; }) : [];
    mine.forEach(function (c) { by[c.id] = c; });
    var prop = propose(pr), rest = function (col) { mine.forEach(function (c) { if (c.col === col && !used[c.id]) { used[c.id] = 1; out.push(c); } }); };
    order.forEach(function (col) {
      prop.forEach(function (c) { if (c.col !== col) return; used[c.id] = 1; out.push(by[c.id] || c); });
      rest(col);
    });
    return out;
  }
  function lines(pr, kept, issues, o) {
    var on = {}, at = {}; clean(kept).forEach(function (c) { on[c.id] = 1; }); list(issues).forEach(function (x) { if (x) at[x.id] = x; });
    return all(pr, kept).map(function (c) { var x = at[c.id] || null; return { id: c.id, col: c.col, kind: c.kind, check: c, on: on[c.id] === 1, text: say(c, o), n: x ? x.n : 0, found: found(x, o) }; });
  }
  P.datarules = { KINDS: KINDS, clean: clean, propose: propose, check: check, health: health, say: say, found: found, head: head, all: all, lines: lines };
})();
/*>app*/
