// One profile of a table (plan step DA1a of docs/plan-data.md, Part A; the owner's rule of 20 December 2026: a data core capability, no
// row of Admin Control). PORTAL.profile: the facts of every column of a table and what is off in it, by fixed rules, and the one place
// their words are made. Values in, values out: no page, no element, no clock, no store, no model. Read by About this data
// (views/lib/widgets/reading.js: Quality and Dictionary) and, from step DA1b on, by Bring your figures and the Data Factory; never a
// second reader of a table beside it (tests/test_core_engine.py). Checked by tools/check-profile.mjs (tests/test_profile.py).
//
// A table is plain values, and no row is copied. It is the shape a page from a file already has, the kept record `page:<id>` and the
// reader's result (PORTAL.ingest.any) alike:
//   { rows:   [[cell, ...], ...]      every row a list of cells
//     cols:   [key, ...]              the columns in their order; a column's cell stands in a row at its place in this list
//     dims:   { key: [name, ...] }    a grouping: its cell is the index of its name in this list
//     sums:   [key, ...]              the figures: a cell is a number, or null where the file's cell was empty
//     avg:    [key, ...]              (optional) those of `sums` that are averaged, never added up
//     labels: { key: label }          a column's name as the file wrote it
//     month:  "month" | ""            the key of the month's column: its cell is "2026-03", or "" where the row has none
//     kinds }                         (optional, the reader's kept choices; not read here)
//     words:  { key: [row, ...] }     (optional) the rows where a figure's cell held words and no figure (kept by the reader, step DC2)
// A page of the engine hands in the same shape through its one adapter (reading.js `tableOf`), with three optional values more:
//     at:     { key: index }          where a column stands in a row, when it is not its place in `cols`
//     months: [month, ...]            a month's cell is an index into this list
//     vals:   { key: [number, ...] }  a figure that is no column of a row: one number a row, in the rows' order
//
// of(table, o) -> { n, cols: [column, ...], by: { key: column } }; a column's facts:
//   { key, label, kind ("dim" | "sum" | "avg" | "month"), n (rows), empty, given (n - empty), distinct (values that say something),
//     unique (every row another value), min, max, mean, sum, below (how many below zero), belowSum, zero (a figure; else null or 0),
//     first, last, months: [[month, n], ...] in their order (a month; else "" and []),
//     top: [{ name, n, share, ix }] (the commonest values that say something, 5 at most; a grouping),
//     all: [{ name, n, ix }] (every value that says something, the commonest first: what a column's filter offers, PORTAL.grid; a grouping),
//     blank: [{ name, n, ix }] (the names in use that say nothing, the commonest first),
//     pattern (the shape most values share, a letter as "A", a digit as "0": "SO-000000"; "" when under 80 % of them share one) }
//   A name that says nothing (empty, "not given", "... not given", "unknown", "n/a", "(none)", "tbd") is empty.
//   o.lean: only what `quality` reads, for a place that only counts what is off (About this data's findings): a grouping whose
//   names all say something is not walked, a figure's different values are not counted; such a profile says `lean` and is never shown.
// quality(table, o) -> [finding, ...]   what is off, in the order and with the thresholds About this data always had; o: { profile (of(table),
//   when it is already worked out; else a lean one is made), twice (how many lines stand a second time: PORTAL.ledger.twice's count, handed in, never counted here) }
//   finding: { kind: "empty" | "below" | "zero" | "nomonth" | "gap" | "thin" | "twice", t: "r" | "a" | "i", ... its own values }
// say(finding, o) -> { t, text, sub, go? }   the one place a finding's words are made; o says how the place that draws writes things:
//   { count(n), share(percent), figure(key, v), month(m), row: [one, many], low(label) }
// line(column, o) -> the one fact of a column in a line ("212 empty · 14 values", "3 below 0 · 0 to 22,480"); o: { count, figure, month }
// shape(profile, o) -> what PORTAL.register.suggest(shape) takes ({ measures, month, grouping, countries }); o: { countries: true }
// empty(name) -> whether a name says nothing;  written(name) -> whether it does in words a person wrote ("n/a", "unknown", "(none)", "tbd"), not the app's own
// What a column's card says beyond these (plan step DC2; decisions 9331 to 9333), by what the column is:
// more(table, key, facts) -> the dearer facts of one column, or null for a key the table has not. `facts`: that column's, when they are
//   already worked out (else `one` is asked). A grouping's are worked out from its values and no row is read; a figure's in one pass.
//   { kind, n, id (nearly every row another value: `id`), words (how many cells of a figure column held words and no figure; null: not known, a source
//     kept before step DC2),
//     a grouping: twice: { n (values that stand more than once), rows (the rows they stand on) }, alike: [[{ name, n, ix }, ...], ...] (values
//       that are probably one, the commonest group first, in each the commonest first), shortest, longest (a value; "" for none),
//     a figure: total (null for one that is averaged), mid (the middle value), far: { n, low, high } | null (how many are far off, below
//       `low` or above `high`), steps: [{ from, to, n }, ...] (how the values spread, in STEPS steps of one width, the far-off left out),
//     a month: run: [[month, n], ...] (every month from the first to the last, those with nothing at 0), gaps: [month, ...] }
//   FAR OFF, the one rule: the values in their order, the middle half of them taken (from a quarter to three quarters of the way); a value
//   is far off when it lies further outside that middle half than three times its width. Under eight values, or where the middle half
//   has no width (half of them the same), nothing is called far off (`far` null).
//   LOOK-ALIKES, the one rule: two values whose letters and digits are the same, capitals, spaces and punctuation aside
//   (PORTAL.sources.header, the rule headers are compared by); a value with no letter in it is never one, and a sign that says something
//   (+ # % < > = and the like, a minus at the end, the point or comma inside a figure) keeps two values apart.
// rows(table, key, what, more) -> [row, ...] the rows "empty", "twice", "far" (`more`: its answer above) or "words" names, by their place
// id(facts) -> whether a column names its rows: more than one value, and as many as 19 in 20 of the rows that say something
// alike([{ name, n, ix }, ...]) -> the look-alikes among any values, by that one rule, as `more` gives them for a column: what the sheet's Make
//   look-alikes one asks (PORTAL.cells, step TL1)
// form(text) -> the shape of a value as `pattern` says it (a letter as "A", a digit as "0"; the first 40 characters): what a check of a
//   pattern compares (PORTAL.datarules, step DA5a)
// A profile is worked out when it is asked, never by itself: who asks keeps it per list of rows (PORTAL.ledger.once, by identity).
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {});
  var EMPTYNAME = /^(|not given|.+ not given|unknown|n\/a|\(none\)|tbd)$/i;
  function empty(nm) { return EMPTYNAME.test(String(nm == null ? "" : nm).trim()); }
  // of those, the words a person wrote ("n/a", "unknown", "(none)", "tbd"), which may be true; the others are an empty cell or the app's own words
  // for a file's empty cell ("Region not given"). Whoever would replace what says nothing asks this first (Fill the empty cells, step TL1)
  function written(name) { return empty(name) && !/^$|(^|\s)not given$/i.test(String(name == null ? "" : name).trim()); }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function list(v) { return Array.isArray(v) ? v : []; }
  function add(a, x) { return P.exact && P.exact.add ? P.exact.add(a, x) : a + x; }
  // the shape of a value: a letter as "A", a digit as "0", anything else as itself; the first 40 characters
  function shapeOf(t) {
    var out = "", c, i, n = Math.min(t.length, 40);
    for (i = 0; i < n; i++) { c = t.charAt(i); out += c >= "0" && c <= "9" ? "0" : c.toLowerCase() !== c.toUpperCase() ? "A" : c; }
    return out;
  }
  function kindOf(T, k) { return k === T.month && k ? "month" : list(T.sums).indexOf(k) >= 0 || (T.vals && has(T.vals, k) && !(T.dims && has(T.dims, k))) ? (list(T.avg).indexOf(k) >= 0 ? "avg" : "sum") : "dim"; }
  function blankCol(T, k, kind, n) {
    return { key: k, label: String(T.labels && T.labels[k] != null ? T.labels[k] : k), kind: kind, n: n, empty: 0, given: 0, distinct: 0, unique: false, min: null, max: null, mean: null, sum: null,
      below: 0, belowSum: 0, zero: 0, first: "", last: "", months: [], top: [], all: [], blank: [], pattern: "" };
  }
  function dimCol(T, c, rows, at, lean) {
    var names = list(T.dims && T.dims[c.key]), per = [], n = rows.length, i, v, off = 0, own = T.vals && has(T.vals, c.key) ? list(T.vals[c.key]) : null;      // a grouping's values kept beside the rows (step DA3c4a), as a figure's are
    if (lean && !names.some(empty)) return c;
    for (i = 0; i < n; i++) { v = own ? own[i] : rows[i][at]; if (typeof v === "number" && v >= 0 && v < names.length) per[v] = (per[v] || 0) + 1; else off++; }
    var said = [], shapes = {}, best = "", bestN = 0;
    for (i = 0; i < names.length; i++) {
      if (!per[i]) continue;
      var nm = String(names[i] == null ? "" : names[i]);
      if (empty(nm)) { c.blank.push({ name: nm, n: per[i], ix: i }); c.empty += per[i]; continue; }
      said.push({ name: nm, n: per[i], share: 0, ix: i }); c.given += per[i];
      var s = shapeOf(nm.trim()); shapes[s] = (shapes[s] || 0) + per[i]; if (shapes[s] > bestN) { bestN = shapes[s]; best = s; }
    }
    c.empty += off; c.distinct = said.length; c.unique = n > 0 && c.given === n && said.length === n;
    var byN = function (a, b) { return b.n - a.n || a.ix - b.ix; };
    c.blank.sort(byN);
    c.all = said.sort(byN); c.top = c.all.slice(0, 5); c.top.forEach(function (t) { t.share = t.n / n; });
    c.pattern = c.given && bestN >= 0.8 * c.given && /[A0]/.test(best) ? best : "";
    return c;
  }
  function sumCol(T, c, rows, at, lean) {
    var own = T.vals && has(T.vals, c.key) ? list(T.vals[c.key]) : null, n = rows.length, i, v, sum = 0, units = false, seen = !lean && typeof Set === "function" ? new Set() : null;
    for (i = 0; i < n; i++) {
      v = own ? own[i] : rows[i][at];
      if (typeof v !== "number" || v !== v) { if (worded(T, c.key, i)) { c.given++; units = true; } else c.empty++; continue; }
      c.given++; sum = add(sum, v); if (seen) seen.add(v);
      if (c.min === null || v < c.min) c.min = v; if (c.max === null || v > c.max) c.max = v;
      if (v < 0) { c.below++; c.belowSum = add(c.belowSum, v); } else if (v === 0) c.zero++;
    }
    c.sum = c.given && !units ? sum : null; c.mean = c.given && !units ? sum / c.given : null; c.distinct = seen ? seen.size : 0; c.unique = n > 0 && c.given === n && c.distinct === n;
    return c;
  }
  function monthCol(T, c, rows, at) {
    var names = Array.isArray(T.months) ? T.months : null, by = {}, n = rows.length, i, v;
    for (i = 0; i < n; i++) { v = rows[i][at]; v = typeof v === "number" ? (names && names[v]) || "" : v || ""; if (v) by[v] = (by[v] || 0) + 1; else c.empty++; }
    var ms = Object.keys(by).sort(); c.given = n - c.empty; c.distinct = ms.length;
    c.months = ms.map(function (m) { return [m, by[m]]; }); c.first = ms.length ? ms[0] : ""; c.last = ms.length ? ms[ms.length - 1] : "";
    return c;
  }
  function of(T, o) {
    T = T && typeof T === "object" ? T : {};
    var rows = list(T.rows), cols = list(T.cols), out = { n: rows.length, cols: [], by: {} }, lean = !!(o && o.lean);
    if (lean) out.lean = true;
    cols.forEach(function (k, i) {
      var kind = kindOf(T, k), c = blankCol(T, k, kind, rows.length), at = T.at && has(T.at, k) ? T.at[k] : i;
      out.by[k] = kind === "month" ? monthCol(T, c, rows, at) : kind === "dim" ? dimCol(T, c, rows, at, lean) : sumCol(T, c, rows, at, lean);
      out.cols.push(out.by[k]);
    });
    return out;
  }
  // one(table, key) -> the facts of one column alone, as `of` gives them for it (step DA3p2d): for a place that asks one column (a
  // column's filter), so the other columns are not walked; null for a key the table has not
  function one(T, key) {
    T = T && typeof T === "object" ? T : {};
    var rows = list(T.rows), i = list(T.cols).indexOf(key); if (i < 0) return null;
    var kind = kindOf(T, key), c = blankCol(T, key, kind, rows.length), at = T.at && has(T.at, key) ? T.at[key] : i;
    return kind === "month" ? monthCol(T, c, rows, at) : kind === "dim" ? dimCol(T, c, rows, at, false) : sumCol(T, c, rows, at, false);
  }
  // the months between a month column's first and last that no row has (600 months at most are walked)
  function gapsOf(c) {
    var by = {}, out = [], y = +c.first.slice(0, 4), mo = +c.first.slice(5, 7), k; c.months.forEach(function (m) { by[m[0]] = 1; }); if (!c.first) return out;
    for (var guard = 0; guard < 600; guard++) { k = y + "-" + (mo < 10 ? "0" : "") + mo; if (k >= c.last) break; if (!by[k]) out.push(k); mo++; if (mo > 12) { mo = 1; y++; } }
    return out;
  }
  function quality(T, o) {
    o = o || {}; var pr = o.profile || of(T, { lean: true }), n = pr.n, out = [];
    if (!n) return out;
    pr.cols.forEach(function (c) {
      if (c.kind !== "dim" || !c.blank.length) return;
      var cnt = 0; c.blank.forEach(function (b) { cnt += b.n; });
      out.push({ kind: "empty", t: cnt / n > 0.2 ? "r" : "a", key: c.key, label: c.label, n: cnt, of: n, go: [[c.key, c.blank[0].ix]] });
    });
    pr.cols.forEach(function (c) {
      if (c.kind !== "sum") return;                                    // an averaged figure is not judged: its groups do not add up
      if (c.below) out.push({ kind: "below", t: "a", key: c.key, label: c.label, n: c.below, sum: c.belowSum });
      if (c.zero && c.zero < n) out.push({ kind: "zero", t: c.zero / n > 0.2 ? "a" : "i", key: c.key, label: c.label, n: c.zero, of: n });
    });
    pr.cols.forEach(function (c) {
      if (c.kind !== "month") return;
      var ms = c.months, by = {}; ms.forEach(function (m) { by[m[0]] = m[1]; });
      if (c.empty) out.push({ kind: "nomonth", t: c.empty / n > 0.2 ? "r" : "a", n: c.empty, of: n });
      if (ms.length > 1) {
        var end = c.last, gap = gapsOf(c);
        if (gap.length) out.push({ kind: "gap", t: "r", months: gap, first: c.first, last: end });
        var before = ms.slice(-4, -1), mean = 0; before.forEach(function (m) { mean += m[1]; }); mean = before.length ? mean / before.length : 0;
        if (before.length >= 2 && by[end] < 0.6 * mean) out.push({ kind: "thin", t: "a", month: end, n: by[end], mean: mean });
      }
    });
    if (o.twice) out.push({ kind: "twice", t: "a", n: o.twice });
    var rank = { r: 0, a: 1, i: 2 }; out.sort(function (a, b) { return rank[a.t] - rank[b.t]; });
    return out;
  }
  function ways(o) {
    o = o || {}; var str = function (v) { return String(v); }, row = Array.isArray(o.row) && o.row.length > 1 ? o.row : ["row", "rows"];
    return { count: typeof o.count === "function" ? o.count : str, share: typeof o.share === "function" ? o.share : function (p) { return Math.round(p) + "%"; },
      figure: typeof o.figure === "function" ? o.figure : function (k, v) { return String(v); }, month: typeof o.month === "function" ? o.month : str,
      low: typeof o.low === "function" ? o.low : str, one: row[0], many: row[1] };
  }
  function say(f, o) {
    var w = ways(o), g = w.count, W = w.many, R1 = function (n) { return n === 1 ? w.one : W; }, out = null;
    if (!f) return null;
    if (f.kind === "empty") out = { t: f.t, text: g(f.n) + " of " + g(f.of) + " " + W + " with no " + w.low(f.label), sub: w.share(f.n / f.of * 100) + " of all " + W, go: f.go };
    else if (f.kind === "below") out = { t: f.t, text: g(f.n) + " " + R1(f.n) + " with " + w.low(f.label) + " below zero", sub: "Together " + w.figure(f.key, f.sum) };
    else if (f.kind === "zero") out = { t: f.t, text: g(f.n) + " " + R1(f.n) + " with zero " + w.low(f.label), sub: w.share(f.n / f.of * 100) + " of all " + W };
    else if (f.kind === "nomonth") out = { t: f.t, text: g(f.n) + " " + R1(f.n) + " with no month", sub: "Counted in no month" };
    else if (f.kind === "gap") out = { t: f.t, text: "No " + W + " in " + f.months.slice(0, 4).map(function (x) { return w.month(x); }).join(", ") + (f.months.length > 4 ? " and " + (f.months.length - 4) + " more months" : ""), sub: "Between " + w.month(f.first) + " and " + w.month(f.last) };
    else if (f.kind === "thin") out = { t: f.t, text: "The latest month, " + w.month(f.month) + ", has " + g(f.n) + " " + W + " against " + g(Math.round(f.mean)) + " on average in the months before", sub: "It may not be complete yet" };
    else if (f.kind === "twice") out = { t: f.t, text: g(f.n) + " " + (f.n === 1 ? w.one + " stands" : W + " stand") + " a second time, word for word", sub: "Counted each time" };
    return out;
  }
  // the one fact of a column in a line, by a fixed order: empty on every row; unique on every row; a grouping: how many empty (when
  // any) and how many values; a figure: how many below zero (when any) and its range; a month: the first and the last
  function line(c, o) {
    if (!c) return "";
    var w = ways(o), g = w.count, fig = function (v) { return w.figure(c.key, v); }, out = [];
    if (c.n && c.empty === c.n) return "empty on every row";
    if (c.unique) return "unique on every row";
    if (c.kind === "dim") { if (c.empty) out.push(g(c.empty) + " empty"); out.push(g(c.distinct) + (c.distinct === 1 ? " value" : " values")); }
    else if (c.kind === "month") { if (c.first) out.push(c.first === c.last ? w.month(c.first) : w.month(c.first) + " to " + w.month(c.last)); }
    else { if (c.below) out.push(g(c.below) + " below 0"); if (c.min !== null) out.push(c.min === c.max ? fig(c.min) : fig(c.min) + " to " + fig(c.max)); }
    return out.join(" \u00b7 ");
  }
  function shape(pr, o) {
    var out = { measures: 0, month: 0, grouping: 0 }; o = o || {};
    list(pr && pr.cols).forEach(function (c) {
      if (!c.n || c.empty === c.n) return;                              // a column empty on every row holds nothing to draw
      if (c.kind === "month") out.month = 1; else if (c.kind === "dim") out.grouping++; else out.measures++;
    });
    if (o.countries) out.countries = 1;
    return out;
  }
  P.profile = { of: of, one: one, quality: quality, say: say, line: line, shape: shape, empty: empty, written: written, form: shapeOf };
  /*app<*/
  // ---- what a column's card says beyond the facts (step DC2)
  var STEPS = 12, SIGNS = /[+#%<>=*\u00b1\u2264\u2265]|\d[.,]\d|[-\u2212]$/g;
  function id(c) { return !!c && c.given > 0 && c.distinct > 1 && (!!c.unique || c.distinct * 20 >= c.given * 19); }
  // a column's cell by its row, wherever the table holds it
  function cellOf(T, key) {
    var rows = list(T.rows), own = T.vals && has(T.vals, key) ? list(T.vals[key]) : null, at = T.at && has(T.at, key) ? T.at[key] : list(T.cols).indexOf(key);
    return own ? function (i) { return own[i]; } : function (i) { return rows[i][at]; };
  }
  function worded(T, key, i) { var m = T.mixed && has(T.mixed, key) ? T.mixed[key].w : null; return !!m && m[i] != null; }      // a figure of a column with two units (step SV1): it is no value to add up, and no empty cell
  function wordRows(T, key) { return T.words && has(T.words, key) ? list(T.words[key]) : null; }
  function alikeOf(all) {
    var first = new Map(), by = new Map();      // a list is made only where a second one comes: a column of 250,000 IDs makes none
    all.forEach(function (t) {
      if (t.name.toLowerCase() === t.name.toUpperCase()) return;      // no letter in it: a figure or a code of digits is what it says
      var k = P.sources.header(t.name) + "|" + (t.name.trim().match(SIGNS) || []).join(" "), f = first.get(k);
      if (!f) first.set(k, t); else if (by.has(k)) by.get(k).push(t); else by.set(k, [f, t]);
    });
    var sum = function (g) { return g.reduce(function (a, t) { return a + t.n; }, 0); };
    return Array.from(by.values()).sort(function (a, b) { return sum(b) - sum(a) || a[0].ix - b[0].ix; });
  }
  function more(T, key, facts) {
    T = T && typeof T === "object" ? T : {}; var c = facts || one(T, key); if (!c) return null;
    var out = { kind: c.kind, n: c.n, id: c.kind === "dim" && id(c), words: null }, i, v;
    if (c.kind === "month") {
      out.gaps = gapsOf(c); out.run = c.months.map(function (m) { return [m[0], m[1]]; }).concat(out.gaps.map(function (m) { return [m, 0]; })).sort(function (a, b) { return a[0] < b[0] ? -1 : 1; });
      return out;
    }
    if (c.kind === "dim") {
      out.twice = { n: 0, rows: 0 }; out.shortest = ""; out.longest = ""; out.alike = alikeOf(c.all);
      c.all.forEach(function (t, j) {
        if (t.n > 1) { out.twice.n++; out.twice.rows += t.n; }
        if (!j || t.name.length < out.shortest.length) out.shortest = t.name; if (t.name.length > out.longest.length) out.longest = t.name;
      });
      return out;
    }
    var ws = wordRows(T, key); out.words = ws ? ws.length : null; out.total = c.kind === "sum" ? c.sum : null; out.mid = null; out.far = null; out.steps = [];
    if (!c.given) return out;
    var get = cellOf(T, key), vs = new Float64Array(c.given), k = 0; for (i = 0; i < c.n; i++) { v = get(i); if (typeof v === "number" && v === v) vs[k++] = v; }
    vs.sort();
    var at = function (q) { var x = (k - 1) * q, f = Math.floor(x); return f + 1 < k ? vs[f] + (vs[f + 1] - vs[f]) * (x - f) : vs[f]; };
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
  function rows(T, key, what, m) {
    T = T && typeof T === "object" ? T : {}; var n = list(T.rows).length, out = [], i, v, kind = list(T.cols).indexOf(key) < 0 ? "" : kindOf(T, key), get = cellOf(T, key);
    if (!kind) return out; if (what === "words") return (wordRows(T, key) || []).slice();
    var names = kind === "dim" ? list(T.dims && T.dims[key]) : null, on = null, months = Array.isArray(T.months) ? T.months : null;
    if (names && what === "empty") on = names.map(function (nm) { return !empty(nm); });
    if (names && what === "twice") { var per = []; for (i = 0; i < n; i++) { v = get(i); per[v] = (per[v] || 0) + 1; } on = names.map(function (nm, ix) { return per[ix] > 1 && !empty(nm); }); }
    for (i = 0; i < n; i++) {
      v = get(i);
      if (what === "empty" ? names ? !on[v] : kind === "month" ? !(typeof v === "number" ? months && months[v] : v) : (typeof v !== "number" || v !== v) && !worded(T, key, i)
        : what === "twice" ? !!on && on[v] : what === "far" && !!(m && m.far) && typeof v === "number" && (v < m.far.low || v > m.far.high)) out.push(i);
    }
    return out;
  }
  P.profile.id = id; P.profile.alike = alikeOf; P.profile.more = more; P.profile.rows = rows;
  /*>app*/
})();
