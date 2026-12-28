// What a filter is (step FL1, the points B24, B26 and B27; decisions 9846 to 9865): one rule for every place that narrows rows, a
// page's filters, a tile's own, a saved view, a slide's; values in, values out. Nothing here reads a page, an element, a store or a
// clock: a time is counted from the newest month of the data, so a newer file moves it on by itself; where the data reaches past the
// present month (a plan, a budget to December) from the present month, which the place says (`now`, "2026-03").
// A filter is kept by the column it stands on, as
//   ["Germany", "France"]                      a plain list of names, as every filter was kept before: read as before, figure for figure
//   { in: [names], not: 1 }                    all but these;  "" is the empty value
//   { begin: "Ber", end: "lin", hold: "berg", lack: "x" }  begins with, ends with, contains, does not contain (large and small letters alike)
//   { top: 5, by: "m0" }                       the members with the most, by a figure of the data (`by` left out: its first one)
//   { last: 3, of: "month", back: 1 }          a time that moves on: so many months, quarters or years, the newest the last; `back`: so many before it
//   { last: 1, of: "week" }                    the same in days and weeks (a week begins on Monday), where the data holds days (step FL2, D39)
//   { from: "2026-03-05", to: "2026-04-07" }   from one day to another, both counted, either end open; a month ("2026-03") stands for its first or its last day (B25)
//   { min: 1000, max: 2000 }, { most: 10 }, { over: 1 }      on a figure: from and to, both counted; the largest; above the average
// The parts of a rule hold together (begins with AND not these); a rule on a time may hold `in` too, the months of it that are chosen.
// The largest, the members with the most and the average are worked out among the rows every other filter leaves, each by itself, so the
// order of the filters never matters (decision 9847).
//   clean(v)          -> a plain list, a rule with only what is known, or null where nothing is filtered
//   rule(v)           -> is it a rule (not a plain list)?      figure(v) -> is it one on a figure?
//   months(v, all, now) -> of the data's months ("2026-03", in order) those the time holds;   span(v, all, now) -> [first, last], in the data or not
//   fits(v, name)     -> does a name pass the words of the rule (`top` aside)?
//   settle(W, io)     -> { F: { column: { member: 1 } }, X: { figure: { lo, hi, gt } } }: what the rules W let through today.
//                        io { F: the plain lists beside them, months(), now, names(column) -> [name by its member], rows, of(row, column) -> its member,
//                        val(row, figure) -> number or null, by(figure or "") -> the figure `top` counts by (a function of a row) }
//                        and F0, X0: the same before anything ranked (what a downloaded page holds: it ranks again by itself), T: how many a ranking kept
//   inside(X, val)    -> does a row pass the figures' ends? val(figure, its ends) its amount; an empty cell passes none
//   through(W, io)    -> { rows, T }: the rows of `io` the rules W let through, worked out once (`settle`)
//   own(rows, f, xf, io) -> { rows, said, dead, miss, gone }: the rows a tile counts under filters of its own (`f`, column -> list or rule) and without the members it
//                        leaves out (`xf`, column -> names): one rule for the app and a downloaded page (step VF1). First its plain lists, then its rules among what
//                        those leave, then the members left out. said: each in words; dead: the names of columns none of whose values is in the data; miss: how many are not; gone: how many
//                        of the names left out are not (step R-Filter-1, F638), said by goneSaid(n).
//                        io { has(column), col(column): its place in a row, find(column, name) -> its member or null, label, many, called(column, name), words(column, rule),
//                        rules(rows) -> the `io` of settle for those rows, once(rows, key, work): the same rows and filter the same list }
//   says(v, o)        -> the rule in words: o { month(key), day("2026-03-05"), old: the newest day of the data is before today, num(n), name(name), by(figure), kept: how many a ranking kept, more than asked where some tie }
//   times(all, now)   -> the ready choices of a time: [[id, words, rule, how many months of the data it holds]]
//   same(a, b)        -> the same filter? (the order of names does not matter)
// and for a place that holds a value a cell, a data source's sheet (step FL2, D39 and D38), where nothing is a member of a list. `top`: the newest day of its data, `now`: today, both "2026-03-05":
//   dayNo(t)          -> a day's number as the app keeps it (1 January 1970 is 25569), null where the calendar has no such day
//   daysOf(x)         -> [first, last] of a day's number, of "2026-03" or of "2026-Q1"
//   stretch(v, top, now) -> [first, last]: the days of a time, by their numbers (an open end is no end), null where the data has no day
//   daily(v)          -> a time that asks for the day of a line; on a page (`settle`, with io.top its newest day, io.today, and io.val(row, "month") the day of a row) it is two ends beside the months it touches
//   ready(top, now)   -> the ready choices of a column of days: [[id, words, rule, [first, last]]]
//   sieve(v, o)       -> fn(value): does it pass what the rule says of a value by itself? o { name(value), val(value) a figure or null, day(value) its number, "2026-03", "2026-Q1" or null, top, now }
//   rank(v, rows, o)  -> { ok(row), kept }: what ranks, among `rows` (what every other filter leaves); o { at(row) its value, name, val, by(row) the figure the largest are counted by }
PORTAL.filters = (function () {
  var OF = { month: 1, quarter: 3, year: 12 }, DAYS = { day: 1, week: 7 }, DAY = /^(\d{4})-(\d\d)-(\d\d)$/, NONE = "~", MON = /^\d{4}-(0[1-9]|1[0-2])$/, KEY = /^[\w~-]{1,40}$/;
  function obj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function list(v) { var seen = {}; return (Array.isArray(v) ? v : []).filter(function (x) { return x != null && typeof x !== "object"; }).map(String).filter(function (x) { if (seen["$" + x]) return false; return (seen["$" + x] = 1); }); }
  function whole(v, lo, hi) { v = typeof v === "number" ? Math.round(v) : NaN; return v >= lo ? Math.min(v, hi) : 0; }
  function word(v) { return typeof v === "string" ? v.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) : ""; }
  function fig(v) { return typeof v === "number" && isFinite(v); }
  function clean(v) {
    if (Array.isArray(v)) { v = list(v); return v.length ? v : null; }
    if (!obj(v)) return null;
    var out = {}, l = list(v.in);
    if (OF[v.of] && whole(v.last, 1, 60)) {
      out = { last: whole(v.last, 1, 60), of: v.of }; if (whole(v.back, 1, 60)) out.back = whole(v.back, 1, 60);
      l = l.filter(function (m) { return MON.test(m); }); if (l.length) out.in = l; return out;
    }
    if (DAYS[v.of] && whole(v.last, 1, 400)) { out = { last: whole(v.last, 1, 400), of: v.of }; if (whole(v.back, 1, 400)) out.back = whole(v.back, 1, 400); return monthsIn(out, l); }
    if (ends(v.from) || ends(v.to)) { var a = ends(v.from), z = ends(v.to); if (a && z && a[0] > z[0]) { out.from = v.to; out.to = v.from; } else { if (a) out.from = v.from; if (z) out.to = v.to; } return monthsIn(out, l); }
    if (v.over) return { over: 1 };
    if (whole(v.most, 1, 1000)) return { most: whole(v.most, 1, 1000) };
    if (fig(v.min) || fig(v.max)) { if (fig(v.min)) out.min = v.min; if (fig(v.max)) out.max = v.max; if (out.min > out.max) out = { min: v.max, max: v.min }; return out; }
    if (l.length) out.in = l; if (l.length && v.not) out.not = 1;
    ["begin", "end", "hold", "lack"].forEach(function (k) { var w = word(v[k]); if (w) out[k] = w; });
    if (whole(v.top, 1, 100)) { out.top = whole(v.top, 1, 100); if (typeof v.by === "string" && KEY.test(v.by)) out.by = v.by; }
    var ks = Object.keys(out); return !ks.length ? null : ks.length === 1 && out.in ? out.in : out;
  }
  function monthsIn(o, l) { l = l.filter(function (m) { return MON.test(m); }); if (l.length) o.in = l; return o; }
  function rule(v) { return obj(v); }
  function figure(v) { return obj(v) && (v.min !== undefined || v.max !== undefined || !!v.most || !!v.over); }
  function no(m) { return +m.slice(0, 4) * 12 + +m.slice(5) - 1; }
  function key(n) { var m = n % 12 + 1; return Math.floor(n / 12) + "-" + (m < 10 ? "0" : "") + m; }
  function span(v, all, now) {
    var ms = (all || []).filter(function (m) { return MON.test(m); }), n = OF[v.of], b; if (!ms.length || !n) return null;
    var top = ms.reduce(function (a, m) { return m > a ? m : a; }); if (now && now < top) top = now;
    b = Math.floor(no(top) / n) - (v.back || 0); return [key((b - v.last + 1) * n), v.back ? key((b + 1) * n - 1) : top];      // "so far": to the newest month
  }
  function months(v, all, now) { var s = span(v, all, now); return !s ? [] : all.filter(function (m) { return m >= s[0] && m <= s[1] && (!v.in || v.in.indexOf(m) >= 0); }); }
  // ---- days (step FL2): by arithmetic on the calendar alone, no clock
  function dayAt(y, m, d) { y -= m <= 2 ? 1 : 0; var e = Math.floor(y / 400), k = y - e * 400; return e * 146097 + k * 365 + Math.floor(k / 4) - Math.floor(k / 100) + Math.floor((153 * (m + (m > 2 ? -3 : 9)) + 2) / 5) + d - 693900; }
  function long(y, m) { return dayAt(m > 11 ? y + 1 : y, m % 12 + 1, 1) - dayAt(y, m, 1); }
  function dayNo(t) { var x = DAY.exec(t), y = x && +x[1], m = x && +x[2], d = x && +x[3]; return x && m > 0 && m < 13 && d > 0 && d <= long(y, m) ? dayAt(y, m, d) : null; }
  function ends(t) { var n, y, m; if (typeof t !== "string") return null; if (MON.test(t)) { y = +t.slice(0, 4); m = +t.slice(5); n = dayAt(y, m, 1); return [n, n + long(y, m) - 1]; } n = dayNo(t); return n === null ? null : [n, n]; }
  // the days a date stands for: a day, a month or a quarter by itself ("2026-03", "2026-Q1")
  function daysOf(x) { if (typeof x === "number") return [Math.floor(x), Math.floor(x)]; var q = /^(\d{4})-Q([1-4])$/.exec(x || ""), m = q && 3 * q[2]; return q ? [dayAt(+q[1], m - 2, 1), dayAt(+q[1], m, 1) + long(+q[1], m) - 1] : ends(x); }
  function stretch(v, top, now) {
    if (v.from || v.to) return [v.from ? ends(v.from)[0] : -Infinity, v.to ? ends(v.to)[1] : Infinity];
    var t = now && now < top ? now : top, n = DAYS[v.of], a = ends(t), s; if (!a) return null;
    if (n) { a = a[0]; if (n === 7) a += 6 - ((a - 2) % 7 + 7) % 7; a -= (v.back || 0) * n; return [a - v.last * n + 1, a]; }      // (the last day of the week that day stands in)
    s = span(v, [t.slice(0, 7)]); return s && [ends(s[0])[0], ends(s[1])[1]];
  }
  function timed(v) { return obj(v) && !!(v.last || v.from || v.to); }
  // a time that asks for the day of a line, never for its month alone (step FL2, B25): what `settle` turns into two ends beside the months it touches
  function daily(v) { return timed(v) && !(v.last && OF[v.of]); }
  function touched(s, all, whole1) { return !s ? [] : all.filter(function (m) { var e = ends(m); return e && (whole1 ? e[0] >= s[0] && e[1] <= s[1] : e[1] >= s[0] && e[0] <= s[1]); }); }
  function sieve(v, o) {
    if (Array.isArray(v)) v = { in: v }; if (figure(v)) return function (x) { x = o.val(x); return x != null && isFinite(x) && (v.min === undefined || x >= v.min) && (v.max === undefined || x <= v.max); };
    if (timed(v)) { var s = stretch(v, o.top, o.now); return function (x) { x = s && daysOf(o.day(x)); return !!x && x[0] >= s[0] && x[0] <= s[1] && (x[1] <= s[1] || (OF[v.of] > 1 && !v.back)); }; }      // (a quarter by itself is of the quarter and the year so far it stands in)      // a month by itself stands in a time that holds all of it
    return function (x) { return fits(v, o.name(x), ""); };
  }
  function rank(v, rows, o) {
    var W = {}, ids = new Map(), io = { F: {}, rows: rows, months: function () { return []; }, val: function (r) { return o.val(o.at(r)); } }, s, id = function (r) { var n = bare(o.name(o.at(r))), i = ids.get(n); if (i === undefined) ids.set(n, i = ids.size); return i; };
    W.x = figure(v) ? v : { top: v.top }; io.of = id; io.by = function () { return o.by || function () { return 1; }; }; s = settle(W, io);
    return { kept: s.T.x, ok: figure(v) ? function (r) { return inside(s.X, function () { return io.val(r); }); } : function (r) { return !!s.F.x[id(r)]; } };
  }
  function bare(t) { return t == null || t === "Not given" ? "" : String(t); }      // an empty cell of a file is the name "Not given" in its list: the empty value, never words
  // a person's own words "Not given" are kept with a mark no one sees at their end (the reader puts it on, templates/ingest.js `named0`), so they and an empty cell are two names
  // (step FL1b, F241). What a name is called: the words as typed; the empty one says that it is empty where the column holds those words too
  var TYPED = "Not given\u200b", BOTH = typeof WeakMap === "function" ? new WeakMap() : null;
  function both(all) { var b; if (!Array.isArray(all) || !BOTH) return false; b = BOTH.get(all); if (!b || b.n !== all.length) BOTH.set(all, b = { n: all.length, is: all.indexOf(TYPED) >= 0 }); return b.is; }
  function called(t, all) { return bare(t) === "" ? (both(all) ? "Not given (empty)" : "Not given") : t === TYPED ? "Not given" : String(t); }
  // a name only another source of the dashboard has (step FL1b): its member here is its words behind this mark, so no line of this source is one
  var AWAY = "~+";
  function away(k) { return typeof k === "string" && k.slice(0, 2) === AWAY ? k.slice(2) : null; }
  function low(t) { t = String(t == null ? "" : t).toLowerCase(); return t.normalize ? t.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : t; }      // letters alike, large or small, with their accents or without
  function fits(v, name, none) {
    name = bare(name); var t = low(name || (none === undefined ? "Not given" : none)).trim();      // (an empty cell is searched by the words it is shown with: `none`, on a sheet nothing)
    if (v.in && v.in.some(function (x) { return bare(x) === name; }) === !!v.not) return false;
    if (v.end && (t.length < low(v.end).length || t.slice(-low(v.end).length) !== low(v.end))) return false;
    return !(v.begin && t.indexOf(low(v.begin)) !== 0) && !(v.hold && t.indexOf(low(v.hold)) < 0) && !(v.lack && t.indexOf(low(v.lack)) >= 0);
  }
  function inside(X, val) { for (var k in X) { var x = X[k], v = val(k, x); if (v == null || !isFinite(v) || v < x.lo || v > x.hi || (x.gt !== undefined && !(v > x.gt))) return false; } return true; }
  function some(set) { if (!Object.keys(set).length) set[NONE] = 1; return set; }      // a rule nothing fits lets nothing through: a member no row has
  function settle(W, io) {
    var F = {}, X = {}, late = [], ks = Object.keys(W || {}), add = PORTAL.exact && PORTAL.exact.add ? PORTAL.exact.add : function (a, b) { return a + b; };
    Object.keys(io.F || {}).forEach(function (k) { if (!ks.some(function (w) { return w === k; })) F[k] = io.F[k]; });
    ks.forEach(function (k) {
      var v = W[k], set = {};
      if (daily(v)) {      // `top`: the newest day of the data, none where it holds months alone: a month then counts only where all of it is asked for
        var s = stretch(v, io.top || (v.last ? "" : "x"), io.today); touched(s, io.months(), !io.top).forEach(function (m) { if (!v.in || v.in.indexOf(m) >= 0) set[m] = 1; }); F[k] = some(set); if (io.top && s) X[k] = { lo: s[0], hi: s[1] + 0.999999 }; return;
      }
      if (v.last) { months(v, io.months(), io.now).forEach(function (m) { set[m] = 1; }); F[k] = some(set); return; }
      if (figure(v)) { if (v.most || v.over) late.push(k); else X[k] = { lo: v.min === undefined ? -Infinity : v.min, hi: v.max === undefined ? Infinity : v.max }; return; }
      if (v.top) late.push(k);
      if (v.in || v.begin || v.end || v.hold || v.lack) { io.names(k).forEach(function (nm, i) { if (fits(v, nm)) set[i] = 1; }); F[k] = some(set); }
    });
    var F0 = {}, X0 = {}, T = {}; Object.keys(F).forEach(function (k) { F0[k] = F[k]; }); Object.keys(X).forEach(function (k) { X0[k] = X[k]; });
    if (!late.length) return { F: F, X: X, F0: F0, X0: X0, T: T };
    var left = io.rows.filter(function (r) { for (var k in F) if (!F[k][io.of(r, k)]) return false; return inside(X, function (m, x) { return io.val(r, m, x); }); }), put = [];
    late.forEach(function (k) {
      var v = W[k];
      if (figure(v)) {
        var l = left.map(function (r) { return io.val(r, k); }).filter(function (x) { return x != null && isFinite(x); }), x = { lo: -Infinity, hi: Infinity };
        if (!l.length) x.lo = Infinity; else if (v.over) x.gt = l.reduce(function (a, b) { return add(a, b); }, 0) / l.length; else { l.sort(function (a, b) { return b - a; }); x.lo = l[Math.min(v.most, l.length) - 1]; T[k] = l.filter(function (n) { return n >= x.lo; }).length; }
        put.push(function () { X[k] = x; }); return;
      }
      var tot = {}, by = io.by(v.by || ""), set = {}; left.forEach(function (r) { var m = io.of(r, k); tot[m] = add(tot[m] || 0, +by(r) || 0); });
      var ord = Object.keys(tot).sort(function (a, b) { return tot[b] - tot[a] || (+a) - (+b); }), last = tot[ord[Math.min(v.top, ord.length) - 1]]; ord.forEach(function (m) { if (tot[m] >= last) set[m] = 1; }); T[k] = Object.keys(set).length;      // all that tie at the last place stay, as for figures
      put.push(function () { F[k] = some(set); });
    });
    put.forEach(function (f) { f(); }); return { F: F, X: X, F0: F0, X0: X0, T: T };
  }
  // (`per`: a column of the row, the month; what ranks, the largest and above average, is then worked out in each of its values by itself: a month that is compared says what it shows when it is
  // pressed, step DW1, F626.  ranks(f): does one of these filters rank?)
  function passes(W, io) {      // -> { T, ok(row) }
    var s = settle(W, io), ks = Object.keys(s.F), xs = Object.keys(s.X).length; return { T: s.T, ok: function (r) { for (var i = 0; i < ks.length; i++) if (!s.F[ks[i]][io.of(r, ks[i])]) return false; return !xs || inside(s.X, function (m, x) { return io.val(r, m, x); }); } };
  }
  function through(W, io) { var s = passes(W, io); return { T: s.T, rows: io.rows.filter(s.ok) }; }
  function ranking(v) { return obj(v) && !!(v.top || v.most || v.over); }
  function ranks(f) { return Object.keys(f || {}).some(function (k) { return ranking(f[k]); }); }
  // a rule without its ranking: what else it says of the column (names ticked, all but these, words) stays; null where it only ranks (the review of R-Filter-3, 27 December 2026)
  function unranked(v) { if (!ranking(v)) return v; var o = {}; Object.keys(v).forEach(function (k) { if (!{ top: 1, by: 1, most: 1, over: 1 }[k]) o[k] = v[k]; }); return Object.keys(o).length ? o : null; }
  // whether a figure that compares two periods ranks each of them by itself (step R-Filter-3, F684, decision 10259): only where one of its filters ranks, and where the members
  // ranked are not what it names (`groups`: every column it groups by, was gone down through or is narrowed to): beside a name a change is that member's own, whoever ranks when
  function apiece(f, groups) { return ranks(f) && !Object.keys(f).some(function (k) { return ranking(f[k]) && f[k].top && groups.indexOf(k) >= 0; }); }
  // which rows a tile is measured on (step VF2): "every" row of its source whatever the page filters (then and now, the walk through the year); those "before" its own
  // filter that ranks (the largest, above average); else its "own". A file that does not hold them all takes the tile as the app drew it, the app's writer and a copy made in the page alike
  function asks(p) { return p.tn || (p.mt && p.mt.k === "walk") ? "every" : ranks(p.f || p.only) ? "before" : "own"; }
  // the year so far at every period of an axis, what ranks worked out anew at each (the year to date on the year before under a filter that ranks; step R-Filter-3), in one pass: a row
  // is laid to its period once and added once, to what its member ranks by and to the members' own sums; the last place is read off those totals at each period, and the figure is the sum
  // of the members that are in. A limit on a figure (above average, the 5 largest rows) moves from period to period, and only the rows it passes over go in or out. `keys`: the periods, a
  // year's one after the other; V { one(row): what it adds, has(row): does it hold a figure at all, on(row): is it counted once ranked, all(rows): the figure of some rows }
  // -> { period: its figure, null where none }. Whole ten-thousandths are the same in any order; finer figures are not, so up to FEW rows of those are asked anew at each period
  var FEW = 10000;
  function running(rows, W, io, of, keys, V) {
    var R = io.rules([]), s0 = settle(W, R), F = s0.F0, X = s0.X0, E = PORTAL.exact, late = Object.keys(W).filter(function (k) { return ranking(W[k]); }), day = keys.map(function () { return []; }), at = new Map(), out = {}, l = [], n, i, fine = true, fk = Object.keys(F), xs = Object.keys(X).length;
    keys.forEach(function (k, i) { at.set(k, i); }); rows.forEach(function (r) {
      var d = at.get(of(r)), a; if (d === undefined) return; for (a = 0; a < fk.length; a++) if (!F[fk[a]][R.of(r, fk[a])]) return; if (!xs || inside(X, function (m, x) { return R.val(r, m, x); })) { day[d].push(l.length); l.push(r); } });
    n = l.length; function fill(fn) { var a = new Float64Array(n), t = 0, j, v, u; for (j = 0; j < n; j++) { a[j] = v = +fn(l[j]) || 0; u = Math.round(v * E.S); if (u / E.S !== v) fine = false; t += Math.abs(u); } if (!(t <= 9007199254740991)) fine = false; return a; }
    function marks(fn) { var a = new Uint8Array(n), j; if (!fn) return a.fill(1); for (j = 0; j < n; j++) if (fn(l[j])) a[j] = 1; return a; }
    var add = fill(V.one), on = marks(V.on), had = marks(V.has), tops = [], figs = [];
    late.forEach(function (k) {
      if (W[k].top) { var ids = new Map(), m = new Int32Array(n), by = R.by(W[k].by || ""), x, id; for (i = 0; i < n; i++) { x = R.of(l[i], k); id = ids.get(x); if (id === undefined) ids.set(x, id = ids.size); m[i] = id; } tops.push({ n: W[k].top, m: m, by: fill(by), tot: new Float64Array(ids.size), seen: new Uint8Array(ids.size) }); return; }
      var x9 = fill(function (r) { var v = R.val(r, k); return v != null && isFinite(v) ? v : 0; }), some9 = marks(function (r) { var v = R.val(r, k); return v != null && isFinite(v); }), all = x9.filter(function (v, j) { return some9[j]; }).sort().filter(function (v, j, a) { return !j || v !== a[j - 1]; }), ix = new Map(), g = new Int32Array(n); all.forEach(function (v, j) { ix.set(v, j); });
      for (i = 0; i < n; i++) g[i] = some9[i] ? ix.get(x9[i]) : -1; figs.push({ v: W[k], all: all, g: g, x: x9, here: [] });      // `g`: a row's place among the figures there are; `here`: the rows so far at each place
    });
    if (!fine && n <= FEW) { var so = [], y0 = ""; keys.forEach(function (k, d) { if (k.slice(0, 4) !== y0) { y0 = k.slice(0, 4); so = []; } so = so.concat(day[d]).sort(function (a, b) { return a - b; }); var rs = through(W, io.rules(so.map(function (j) { return l[j]; }))).rows; if (V.on) rs = rs.filter(V.on); out[k] = rs.length ? V.all(rs) : null; }); return out; }
    if (fine) { var whole9 = function (a) { for (i = 0; i < n; i++) a[i] = Math.round(a[i] * E.S); }; whole9(add); tops.forEach(function (t) { whole9(t.by); }); figs.forEach(function (f) { whole9(f.x); }); }
    // the members that stand together: one of each column that ranks by its members
    var tu = tops.length === 1 ? tops[0].m : new Int32Array(n), of9 = [0]; tops.forEach(function (t) {
      if (tops.length < 2) return; var ids9 = new Map(), size9 = t.tot.length, i9; of9 = []; for (i = 0; i < n; i++) { i9 = tu[i] * size9 + t.m[i]; if (!ids9.has(i9)) { ids9.set(i9, of9.length); of9.push(i); } tu[i] = ids9.get(i9); } });
    if (tops.length > 1) tops.forEach(function (t) { t.of = Int32Array.from(of9, function (j) { return t.m[j]; }); });
    var K = tops.length === 1 ? tops[0].tot.length : tops.length ? of9.length : 1, sum = new Float64Array(K), num = new Int32Array(K), figd = new Int32Array(K), bad = new Uint8Array(n), yr = null;
    function count(j, w) { if (!on[j]) return; var t = tu[j]; sum[t] += w * add[j]; num[t] += w; if (had[j]) figd[t] += w; }
    function begin() { sum.fill(0); num.fill(0); figd.fill(0); bad.fill(0); tops.forEach(function (t) { t.tot.fill(0); t.seen.fill(0); }); figs.forEach(function (f) { f.here = []; f.q = f.c = f.n = f.s = 0; }); }
    function enter(j) {
      var a, t, f, g; for (a = 0; a < tops.length; a++) { t = tops[a]; t.tot[t.m[j]] += t.by[j]; t.seen[t.m[j]] = 1; }
      for (a = 0; a < figs.length; a++) { f = figs[a]; g = f.g[j]; if (g < 0) { bad[j]++; continue; } (f.here[g] = f.here[g] || []).push(j); f.n++; f.s += f.x[j]; if (g >= f.q) f.c++; else bad[j]++; }
      if (!bad[j]) count(j, 1);
    }
    function size(f, g) { return f.here[g] ? f.here[g].length : 0; }
    function limit(f) {      // `q`: the first place that is in, `c`: how many rows stand from there on
      if (!f.n) return; var q = f.q, a, b, m, k; if (f.v.over) { m = (fine ? f.s / E.S : f.s) / f.n; a = 0; b = f.all.length; while (a < b) { k = (a + b) >> 1; if (f.all[k] > m) b = k; else a = k + 1; } q = a; }
      else { m = Math.min(f.v.most, f.n); k = f.c; while (k < m) k += size(f, --q); while (k - size(f, q) >= m) k -= size(f, q++); }
      while (f.q < q) { for (a = f.here[f.q] || [], b = 0; b < a.length; b++) if (!bad[a[b]]++) count(a[b], -1); f.c -= size(f, f.q++); }
      while (f.q > q) { for (a = f.here[--f.q] || [], b = 0; b < a.length; b++) if (!--bad[a[b]]) count(a[b], 1); f.c += size(f, f.q); }
    }
    function lastOf(t) {      // the total at the last place asked for, all that tie there in
      var l9 = [], m = t.tot.length, j, v, p; for (j = 0; j < m; j++) { if (!t.seen[j]) continue; v = t.tot[j]; if (l9.length === t.n && v <= l9[l9.length - 1]) continue; for (p = l9.length; p > 0 && l9[p - 1] < v; p--) l9[p] = l9[p - 1]; l9[p] = v; if (l9.length > t.n) l9.pop(); }
      t.last = l9.length ? l9[l9.length - 1] : Infinity;
    }
    keys.forEach(function (k, d) {
      if (k.slice(0, 4) !== yr) { yr = k.slice(0, 4); begin(); } for (i = 0; i < day[d].length; i++) enter(day[d][i]); figs.forEach(limit); tops.forEach(lastOf); var s = 0, c = 0, h = 0, t, a;
      for (t = 0; t < K; t++) { if (!num[t]) continue; for (a = 0; a < tops.length; a++) if (tops[a].tot[tops[a].of ? tops[a].of[t] : t] < tops[a].last) break; if (a === tops.length) { s += sum[t]; c += num[t]; h += figd[t]; } }
      out[k] = !c || (V.has && !h && !s) ? null : fine ? s / E.S : s;
    });
    return out;
  }
  // `per`: the periods what ranks is worked out in: a column of the row, or { key: its name, of(row) -> the period }; { key, plain: 1 }: nothing ranks, everything else each rule says holds (`unranked`);
  // { of, run: 1 }: the lines before any rule, and `run(keys, V)`, the year so far at each of those periods (`running`)
  function own(rows, f, xf, io, per) {
    var fr = {}, said = [], dead = [], miss = 0, gone = 0;
    Object.keys(f || {}).forEach(function (k) {
      if (rule(f[k])) { fr[k] = f[k]; said.push(io.label(k) + ": " + io.words(k, f[k])); return; }
      var set = {}, names = [], c = io.col(k), r0 = rows; f[k].forEach(function (nm) { var m = io.find(k, nm); if (m === null) miss++; else { set[m] = 1; names.push(io.called(k, nm)); } });
      if (!names.length) { dead.push(io.label(k)); return; }
      rows = io.once(r0, "own|" + c + ":" + Object.keys(set).sort().join(","), function () { return r0.filter(function (r) { return set[r[c]]; }); });
      said.push(io.label(k) + ": " + (names.length <= 2 ? names.join(", ") : names.length + " " + io.many(k)));
    });
    var ks = Object.keys(fr).filter(io.has).sort(), r1 = rows;      // the largest are counted among what the plain lists leave
    if (per && per.run) return { rows: r1, said: said, dead: dead, miss: miss, gone: gone, run: function (keys, V) {
      var W = {}, gone9 = []; ks.forEach(function (k) { W[k] = fr[k]; }); Object.keys(xf || {}).forEach(function (k) { var c = io.col(k), o = {}; if (k === "month" || !io.has(k)) return; xf[k].forEach(function (nm) { var m = io.find(k, nm); if (m !== null) o[m] = 1; }); gone9.push(function (r) { return !o[r[c]]; }); });
      if (V.on) gone9.push(V.on); return running(r1, W, io, per.of, keys, Object.assign({}, V, { on: gone9.length ? function (r) { for (var i = 0; i < gone9.length; i++) if (!gone9[i](r)) return false; return true; } : null }));
    } };
    if (ks.length) rows = io.once(r1, "rule|" + ks.map(function (k) { return k + ":" + sig(fr[k]); }).join(";") + (per === undefined ? "" : "|" + (per.key || per)), function () {
      var W = {}, by = {}, on, at = per && per.of ? function (r) { return per.of(r); } : function (r) { return r[per]; }; ks.forEach(function (k) { var v = per && per.plain ? unranked(fr[k]) : fr[k]; if (v) W[k] = v; }); if (per === undefined || per.plain || !ranks(W)) return through(W, io.rules(r1)).rows;
on = r1.map(at); r1.forEach(function (r, i) { (by[on[i]] = by[on[i]] || []).push(r); }); Object.keys(by).forEach(function (m) { by[m] = passes(W, io.rules(by[m])).ok; }); return r1.filter(function (r, i) { return by[on[i]](r); });
    });
    Object.keys(xf || {}).forEach(function (k) {
      var out = {}, c = io.col(k), r2 = rows; if (k === "month" || !io.has(k)) return; xf[k].forEach(function (nm) { var m = io.find(k, nm); if (m !== null) out[m] = 1; else gone++; });
      if (Object.keys(out).length) rows = io.once(r2, "xf|" + c + ":" + Object.keys(out).sort().join(","), function () { return r2.filter(function (r) { return !out[r[c]]; }); });
    });
    return { rows: rows, said: said, dead: dead, miss: miss, gone: gone };
  }
  function goneSaid(n) { return n + (n === 1 ? " value it leaves out is" : " values it leaves out are") + " not in this data"; }
  var TIMES = [["m0", "This month", { last: 1, of: "month" }], ["m1", "Last month", { last: 1, of: "month", back: 1 }], ["m3", "Last 3 months", { last: 3, of: "month" }], ["q0", "This quarter", { last: 1, of: "quarter" }], ["y0", "This year so far", { last: 1, of: "year" }], ["y1", "Last year", { last: 1, of: "year", back: 1 }]];
  // the months chosen among the data's (`on` { month: 1 }; none of them: every month), in words, `say(month)` a month's own: what a figure covers, in the app and in its downloaded page (step VF2, F416)
  function period(all, on, say) {
    var ms = all.filter(function (m) { return on && on[m]; }), a, b; if (!ms.length) ms = all; if (!ms.length) return ""; a = all.indexOf(ms[0]); b = all.indexOf(ms[ms.length - 1]);
    if (ms.length === b - a + 1) return say(ms[0]) + (b > a ? " to " + say(ms[ms.length - 1]) : "");
    return ms.length <= 4 ? ms.map(say).join(", ") : ms.length + " months";
  }
  function times(all, now) { return TIMES.map(function (t) { return [t[0], t[1], clean(t[2]), months(t[2], all || [], now).length]; }); }
  // the ready choices of a column of days: the first two say "today" only where the newest day is today
  var READY = [["d0", "Today", { last: 1, of: "day" }], ["d1", "Yesterday", { last: 1, of: "day", back: 1 }], ["w0", "This week", { last: 1, of: "week" }], ["w1", "Last week", { last: 1, of: "week", back: 1 }], ["d7", "Last 7 days", { last: 7, of: "day" }]]
    .concat(TIMES.slice(0, 4), [["q1", "Last quarter", { last: 1, of: "quarter", back: 1 }]], TIMES.slice(4)), OLD = { d0: "Newest day", d1: "The day before" };
  function ready(top, now) { var is = !now || now <= top; return READY.map(function (t) { return [t[0], !is && OLD[t[0]] || t[1], clean(t[2]), stretch(t[2], top, now)]; }); }
  function named(l, o) { var n = l.map(function (x) { return x === "" ? "Not given" : o.name ? o.name(x) : x; }); return n.length > 2 ? n.length + " chosen" : n.join(", "); }
  function timeOf(v, old) { var t = READY.filter(function (x) { return x[2].last === v.last && x[2].of === v.of && (x[2].back || 0) === (v.back || 0); })[0]; return t ? old && OLD[t[0]] || t[1] : "Last " + v.last + " " + v.of + "s"; }
  function ties(n, o) { return o.kept > n ? ", " + o.kept + " with ties" : ""; }
  function says(v, o) {
    var num = o.num || String, out = [];
    if (Array.isArray(v)) return named(v, o);
    if (v.last) return timeOf(v, o.old) + (v.in ? ", " + named(v.in, { name: o.month }) : "");
    if (v.from || v.to) { var say = function (t) { return MON.test(t) ? (o.month || String)(t) : (o.day || String)(t); }, a = v.from && say(v.from), z = v.to && say(v.to); a = !z ? "from " + a : !a ? "up to " + z : a === z ? a : a + " to " + z; return a + (v.in ? ", " + named(v.in, { name: o.month }) : ""); }
    if (v.over) return "above average"; if (v.most) return "the " + v.most + " largest" + ties(v.most, o);
    if (figure(v)) return v.max === undefined ? "at least " + num(v.min) : v.min === undefined ? "at most " + num(v.max) : num(v.min) + " to " + num(v.max);
    if (v.top) out.push("the " + v.top + " largest" + (v.by && o.by && o.by(v.by) ? " by " + o.by(v.by) : "") + ties(v.top, o));
    if (v.begin) out.push("begins with \u201c" + v.begin + "\u201d"); if (v.end) out.push("ends with \u201c" + v.end + "\u201d"); if (v.hold) out.push("contains \u201c" + v.hold + "\u201d"); if (v.lack) out.push("does not contain \u201c" + v.lack + "\u201d");
    if (v.in) out.push((v.not ? "all but " : "") + named(v.in, o)); return out.join(", ");
  }
  function sig(v) { v = clean(v); if (!v) return ""; if (Array.isArray(v)) return JSON.stringify(v.slice().sort()); return JSON.stringify(Object.keys(v).sort().map(function (k) { return [k, k === "in" ? v[k].slice().sort() : v[k]]; })); }
  function same(a, b) { return sig(a) === sig(b); }
  return { TYPED: TYPED, called: called, AWAY: AWAY, away: away, clean: clean, rule: rule, figure: figure, months: months, span: span, period: period, fits: fits, bare: bare, settle: settle, through: through, ranks: ranks, apiece: apiece, asks: asks, own: own, goneSaid: goneSaid, inside: inside, says: says, times: times, dayNo: dayNo, daysOf: daysOf, stretch: stretch, ready: ready, timed: timed, daily: daily, sieve: sieve, rank: rank, sig: sig, same: same, NONE: NONE };
})();
