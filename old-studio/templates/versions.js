// Earlier versions of whatever a person keeps here (PORTAL.versions; step VS1, docs/briefs/VS1.md: "yesterday's version is gone after Save"): the one engine for a data source, a dashboard and a
// presentation. Here: the pure rules (values in, values out, no page and no clock) and, under them, the keeping in the store that stands (templates/ingest.js). The list a person sees is
// templates/verslist.js. Read after the shell, with it (templates/shell.html, `shell-versions`): a save waits for it. Checked by tools/check-versions.mjs (tests/test_versions.py).
//
// A version is the thing as it stood until a save took its place. A large source is not kept twice: each of its parts in the store has a name, given once and never used again; a save writes
// the parts that changed under new names, hands the ones they replace to the versions that still name them, and leaves the others where they are. A version is a head that names its parts,
// so any one can go without another being touched. In the store, beside the record `page:<id>`:
//   was:page:<id>           the index: [{ id, at: when it was made, left: until when it stood, made: by what, rows, names: its parts }], the oldest first
//   was:page:<id>~<version> its head;   was:page:<id>#<name>  a part no longer in the record itself
//
//   keep(list, now)         -> { keep, drop }: every version that stood until today or yesterday, then the last of each day, for 30 days
//   marks(head)             the lists a head says are cut, in the store's order: [["rows", { n, parts }], ["typed", { n, parts }]]
//   same(a, b)              whether two parts read the same
//   recut(old, list, per)   a list cut where the parts it had still stand, wherever they moved to: -> [{ from: the old part it is, -1 a new one, rows }]. So rows put in or taken out change the part they
//                           stand in and no other; a new part holds `per` entries (half as many more before it is split)
//   plan(names, from, name)  `names` of the parts as they stand, `from` the old part each new one is: -> { names, put: [the places to write], gone: [the places whose part is not in the record any more] }
//   lines(tabs, now)        what the list shows. tabs: [{ id, since, now: { at, made, rows }, was: index }], a source's tabs; a line is a moment and the whole source as it stood then:
//                           [{ at, made, tab, on: it is the one in use, of: { tab's id: version's id }, miss: [tabs with no state of then left] }], the newest first; of a day before yesterday its last moment alone
//   days(lines)             the same by day: [{ day: "2026-12-24", lines }]
//   made(what, old, data, o)  what a save did, as values, from what the activity trail says of it;   said(made) in words, as pieces for the app's languages (a piece of the person's own: { own })
//   oldest(all, n)          all: { kind: index }: -> [[kind, version]] the oldest `n` of them all, never the newest of a thing (what goes first as the browser's room runs short)
PORTAL.versions = (function () {
  "use strict";
  var P = PORTAL, DAYS = 30, DAY = 86400000, NEAR = 2000, WAS = "was:";
  function two(n) { return (n < 10 ? "0" : "") + n; }
  function dayOf(t) { var d = new Date(t); return isNaN(d) ? "" : d.getFullYear() + "-" + two(d.getMonth() + 1) + "-" + two(d.getDate()); }
  function before(now, n) { var d = new Date(now); d.setDate(d.getDate() - n); return dayOf(d); }
  // ---- how many are kept
  function keep(list, now) {
    var last = {}, near = before(now, 1), out = { keep: [], drop: [] }, t = +new Date(now);
    list.forEach(function (v) { var d = dayOf(v.at); if (!last[d] || last[d].at <= v.at) last[d] = v; });
    list.forEach(function (v) {
      var on = dayOf(v.left) >= near || (last[dayOf(v.at)] === v && dayOf(v.left) > dayOf(v.at) && t - Date.parse(v.left) <= DAYS * DAY);
      out[on ? "keep" : "drop"].push(v);
    }); return out;
  }
  function oldest(all, n) {
    var l = []; Object.keys(all).forEach(function (k) { all[k].slice(0, -1).forEach(function (v) { l.push([k, v.id, v.left]); }); });
    return l.sort(function (a, b) { return a[2] < b[2] ? -1 : a[2] > b[2] ? 1 : 0; }).slice(0, n).map(function (x) { return [x[0], x[1]]; });
  }
  // ---- the parts
  function marks(head) {      // where a head says a list is cut: { n, parts } each, by the list, in the order of PORTAL.sources.parts
    var d = head && head.data, out = [], cut = function (v) { return !!v && typeof v === "object" && !Array.isArray(v) && v.n >= 0 && v.parts >= 0; }, put = function (k, v) { if (cut(v)) out.push([k, v]); };
    if (!d || typeof d !== "object" || !cut(d.rows)) return out;
    put("rows", d.rows); if (d.dims && !Array.isArray(d.dims)) Object.keys(d.dims).forEach(function (g) { put("dims/" + g, d.dims[g]); }); put("typed", d.typed);
    if (d.sheet && typeof d.sheet === "object") { put("sheet", d.sheet.rows); P.sources.SHEET_LISTS.forEach(function (j) { put("sheet/" + j, d.sheet[j]); }); }
    P.sources.MAPS.forEach(function (m) { if (d[m] && typeof d[m] === "object") Object.keys(d[m]).forEach(function (g) { put(m + "/" + g, d[m][g]); }); });      // the lists a column of its own: the words of a figure's cells, what a formula's column gives (step OE1c)
    return out;
  }
  function same(a, b) {
    if (a === b) return true; if (a == null || b == null || typeof a !== "object" || typeof b !== "object") return a !== a && b !== b;
    var i, k; if (Array.isArray(a)) { if (!Array.isArray(b) || a.length !== b.length) return false; for (i = 0; i < a.length; i++) if (a[i] !== b[i] && !same(a[i], b[i])) return false; return true; }
    if (Array.isArray(b)) return false; k = Object.keys(a); if (k.length !== Object.keys(b).length) return false; for (i = 0; i < k.length; i++) if (!Object.prototype.hasOwnProperty.call(b, k[i]) || !same(a[k[i]], b[k[i]])) return false; return true;
  }
  function recut(old, list, per) {
    var out = [], end = 0, from = 0, shift = 0, more = list.length - old.reduce(function (n, p) { return n + p.length; }, 0);
    var fits = function (p, at) { if (at < end || at + p.length > list.length) return false; for (var i = 0; i < p.length; i++) if (p[i] !== list[at + i] && !same(p[i], list[at + i])) return false; return true; };
    // changed at several places: looked for within NEAR entries of where it would stand, by its first and last entry, and read whole a few times at the most
    var near = function (p, at) { for (var k = 1, n = 0; k <= NEAR && n < 4; k++) for (var q = -1; q < 2; q += 2) { var x = at + q * k; if (x < end || x + p.length > list.length || !same(p[0], list[x]) || !same(p[p.length - 1], list[x + p.length - 1])) continue; n++; if (fits(p, x)) return x; } };
    var fill = function (to) { while (end < to) { var n = to - end <= per * (old.length ? 1.5 : 1) ? to - end : Math.min(per, to - end); out.push({ from: -1, rows: list.slice(end, end + n) }); end += n; } };      // a part that stood may grow by half, so rows put in move none after it; a first cut is the store's own
    old.forEach(function (p, j) {
      var s = from; from += p.length; if (!p.length) return; var at = [s + shift, s, s + more].filter(function (x) { return fits(p, x); })[0]; if (at === undefined) at = near(p, s + shift); if (at === undefined) return;
      fill(at); shift = at - s; out.push({ from: j, rows: p }); end = at + p.length;
    }); fill(list.length);
    // rows put in between two parts, before the first or after the last join the part beside them, so no part after them changes its place in the store
    for (var i = 0; i < out.length; i++) {
      var x = out[i], a = out[i - 1], b = out[i + 1], ja = a ? a.from : -1, jb = b ? b.from : old.length; if (x.from >= 0 || (a && ja < 0) || jb < 0 || jb !== ja + 1) continue;
      var by = a || b; if (!by || by.rows.length + x.rows.length > per * 1.5) continue; x.rows = a ? a.rows.concat(x.rows) : x.rows.concat(b.rows); out.splice(a ? i - 1 : i + 1, 1); if (a) i--;
    } return out;
  }
  function plan(names, from, name) {
    var stays = {}, out = { names: [], put: [], gone: [] };
    from.forEach(function (j, i) { if (j < 0) { out.names.push(name()); out.put.push(i); return; } out.names.push(names[j]); stays[j] = 1; if (j !== i) out.put.push(i); });      // the same part at another place in the store
    names.forEach(function (n, j) { if (!stays[j]) out.gone.push(j); }); return out;
  }
  // ---- what the list shows
  function lines(tabs, now) {
    var near = before(now, 1), all = [], had = {}, seen = {}, day = {}, many = tabs.length > 1;
    tabs.forEach(function (t) { t.was.map(function (v) { return { id: v.id, at: v.at, made: v.made, rows: v.rows }; }).concat([{ id: "", at: t.now.at, made: t.now.made, rows: t.now.rows }]).forEach(function (v) { all.push({ at: v.at, made: v.made, rows: v.rows, tab: t.id, v: v.id }); }); });
    all.sort(function (a, b) { return a.at < b.at ? 1 : a.at > b.at ? -1 : 0; });
    var out = []; all.forEach(function (x) {
      if (had[x.at]) return; var set = (x.made && x.made.set) || all.some(function (y) { return y !== x && y.at === x.at; }), of = {}, on = true, miss = []; if (x.made && x.made.set) { if (seen[set]) return; seen[set] = 1; } had[x.at] = 1;      // one file that brought several tabs is one moment, its last
      tabs.forEach(function (t) {
        var got = t.id === x.tab ? { id: x.v } : null; if (!got) { if (t.now.at <= x.at) got = { id: "" }; else t.was.forEach(function (v) { if (v.at <= x.at) got = { id: v.id }; }); }      // the state that stood then
        if (!got) { if (t.since && t.since <= x.at) miss.push(t.id); return; } of[t.id] = got.id; if (got.id) on = false;
      });
      if (out.length && on) return;
      if (dayOf(x.at) < near) { if (day[dayOf(x.at)]) return; day[dayOf(x.at)] = 1; }
      var m = x.made; if (m && m.set && m.k === "newer") m = Object.assign({}, m, { rows: all.reduce(function (n, y) { return n + (y.made && y.made.set === m.set ? y.made.rows : 0); }, 0) });      // what the one file brought to all of them
      var tab = many && !set ? x.tab : "", rows = x.rows; if (m && m.set && m.k === "read") all.some(function (y) { if (!y.made || y.made.set !== m.set || y.made.k === "read") return false; m = y.made; rows = y.rows; tab = many ? y.tab : ""; return true; });      // (step WB1b) a save that moved what other tabs read: the moment tells the save and its tab, not the formulas said anew after it
      out.push({ at: x.at, made: m, rows: rows, tab: tab, on: on, of: of, miss: miss });      // `miss`: tabs whose state of then is let go already: they stay as they are, and the list says so
    }); return out;
  }
  function days(l) { var out = []; l.forEach(function (x) { var d = dayOf(x.at), z = out[out.length - 1]; if (z && z.day === d) z.lines.push(x); else out.push({ day: d, lines: [x] }); }); return out; }
  // ---- what a Save changed of the rows, told as the person did it (the hand check's F147): a sort is a sort, a row dragged is moved, a formula's new result is nobody's typing.
  // match(was, now) -> { heads: the columns both have, [[was, now]], cols: { in, out }, renamed }: two rows of headings
  // rowKey(row, side, M, fx) one row's words in those columns; `fx(c)` the formula of that cell, told from its own row, "" where it holds none
  // changed(kw, kn, cell, M) kw, kn the keys of the rows before and now; `cell(i, j)` how many cells differ between two rows -> { cells, sorted, moved, in: { rows, cols }, out: { rows, cols },
  //   rows: { from: which row before each row now was (-1: none), near: the rows now whose cells changed, gone: the rows before that are no more, moved: the rows now that were dragged } }      (what the marks of a version are made of: PORTAL.versdiff)
  function match(was, now) {
    var L = P.sources.labelled, a = L(was.map(String)), b = L(now.map(String)), at = {}, used = {}, m = { heads: [], cols: { in: 0, out: 0 }, renamed: 0 }; a.forEach(function (t, i) { at[t] = i; });
    var left = []; b.forEach(function (t, j) { if (at[t] !== undefined) { m.heads.push([at[t], j]); used[at[t]] = 1; } else left.push(j); });
    var gone = a.map(function (t, i) { return i; }).filter(function (i) { return !used[i]; }); left = left.filter(function (j) { var k = gone.indexOf(j); if (k < 0 || a.length !== b.length) return true; gone.splice(k, 1); m.heads.push([j, j]); m.renamed++; return false; });
    m.cols = { in: left.length, out: gone.length }; m.heads.sort(function (x, y) { return x[1] - y[1]; }); return m;
  }
  function rowKey(row, side, M, fx) { var t = ""; for (var i = 0; i < M.heads.length; i++) { var c = M.heads[i][side], f = fx ? fx(c) : ""; t += (f === null ? "" : f ? "\u0002" + f : row[c] == null ? "" : row[c]) + "\u0001"; } return t; }
  function inOrder(seq) {      // the most of them that stand in their order: their places in `seq`
    var top = [], back = new Array(seq.length), i, lo, hi, mid, out = []; for (i = 0; i < seq.length; i++) { lo = 0; hi = top.length; while (lo < hi) { mid = (lo + hi) >> 1; if (seq[top[mid]] < seq[i]) lo = mid + 1; else hi = mid; } back[i] = lo ? top[lo - 1] : -1; top[lo] = i; }
    for (i = top.length ? top[top.length - 1] : -1; i >= 0; i = back[i]) out.push(i); return out.reverse();
  }
  // a formula as it reads from its own row `r`, so the same one a row further down is the same (`whole`: no column put in or taken out, which renames them all: a formula then stays a formula)
  function formula(t, r, whole) { return whole ? String(t).replace(/(\$?[A-Za-z]{1,3})(\$?)(\d+)/g, function (m, c, d, n) { return c + (d ? d + n : "[" + (n - 1 - r) + "]"); }) : "="; }
  // how the `n` rows stand down a column: 1 in order going up, -1 going down, 0 in neither (or all alike); `get(i)` a row's words there, null for the row of headings
  function sorted(n, get) {
    var up = true, down = true, a = null, num = function (t) { t = String(t).replace(/[\s,$€£%]/g, ""); return t !== "" && isFinite(t) ? +t : null; };
    for (var i = 0; i < n && (up || down); i++) { var b = get(i); if (b == null || b === "") continue; if (a !== null) { var x = num(a), y = num(b), d = x !== null && y !== null ? x - y : String(a).localeCompare(String(b), undefined, { numeric: true, sensitivity: "base" }); if (d > 0) up = false; if (d < 0) down = false; } a = b; } return up === down ? 0 : up ? 1 : -1;
  }
  function changed(kw, kn, cell, M) {
    var out = { cells: M.renamed, sorted: false, moved: 0, in: { rows: 0, cols: M.cols.in }, out: { rows: 0, cols: M.cols.out } }, n = Math.min(kw.length, kn.length), top = 0, end = 0, by = new Map(), i, j;
    while (top < n && kw[top] === kn[top]) top++; while (end < n - top && kw[kw.length - 1 - end] === kn[kn.length - 1 - end]) end++;
    for (i = kw.length - end - 1; i >= top; i--) { var l = by.get(kw[i]); if (l) l.push(i); else by.set(kw[i], [i]); }
    var got = [], used = {}; for (j = top; j < kn.length - end; j++) { var q = by.get(kn[j]); if (q && q.length) { i = q.pop(); got.push([i, j]); used[i] = 1; } else got.push([-1, j]); }
    var stood = got.filter(function (x) { return x[0] >= 0; }), kept = inOrder(stood.map(function (x) { return x[0]; })), U = [], V = got.filter(function (x) { return x[0] < 0; }).map(function (x) { return x[1]; }); for (i = top; i < kw.length - end; i++) if (!used[i]) U.push(i);
    out.moved = stood.length - kept.length; var still = {}, from = new Int32Array(kn.length).fill(-1), near = []; kept.forEach(function (x) { still[x] = 1; }); for (j = 0; j < kn.length; j++) if (j < top) from[j] = j; else if (j >= kn.length - end) from[j] = j + kw.length - kn.length; stood.forEach(function (x) { from[x[1]] = x[0]; });
    // the rows left over on both sides: the one that reads most like it where they are few, else one after another as they stand; a pair with nothing in common is one gone and one new
    var few = U.length * V.length <= 40000, all = M.heads.length, u0 = 0;
    V.forEach(function (j) { if (u0 >= U.length) { out.in.rows++; return; } var best = u0, d = cell(U[u0], j); if (few) for (var k = 1; k < U.length && d > 1; k++) { var e = cell(U[k], j); if (e < d) { d = e; best = k; } } if (d >= all && all > 1) { out.in.rows++; return; } out.cells += d; near.push(j); from[j] = U[best]; if (few) U.splice(best, 1); else u0++; }); if (u0) U = U.slice(u0); out.out.rows = U.length;
    out.rows = { from: from, near: near, gone: U, moved: stood.filter(function (x, i) { return !still[i]; }).map(function (x) { return x[1]; }) }; return out;
  }
  // whether what a record keeps of its look and its sheet reads the same as before (nothing kept and only usual values kept are one)
  function face(d) {
    var s = d.sheet || {}, o = {}; Object.keys(s).forEach(function (k) { var v = s[k]; if (k === "v" || k === "n" || k === "m" || v == null || (Array.isArray(v) && (!v.length || (k === "cw" && !v.some(Boolean)))) || (typeof v === "object" && !Object.keys(v).length)) return; o[k] = Array.isArray(v) && k !== "cw" && k !== "at" && k !== "tw" ? v.map(function (x) { return JSON.stringify(x); }).sort() : v; });
    if (o.at && o.at.every(function (x, i) { return x === i; })) delete o.at; var ks = Object.keys(o).sort(), l = d.look && Object.keys(d.look).length ? d.look : null; return JSON.stringify([ks.map(function (k) { return [k, o[k]]; }), l, d.checks || null, d.kinds ? Object.keys(d.kinds).sort().map(function (k) { return [k, d.kinds[k]]; }) : null]);      // (the kinds in one order: the same choices are no change)
  }
  function alike(a, b) { return face(a) === face(b); }
  // ---- what a save did
  function made(what, old, data, o) {
    o = o || {}; var n = P.sources.rowsOf, e = o.edits, m = {};
    var set = function (x) { if (o.set) x.set = o.set; return x; };      // one act on several tabs at once is one moment
    if (o.back) return set({ k: "back", of: o.back }); if (o.born) return { k: "in" };
    if (o.newer) return set({ k: "newer", rows: n(data) - n(old || {}), file: String((data.source || {}).file || "") });
    if (o.saved) { m.k = "save"; if (e) { m.n = [e.cells, e.out.rows, e.in.rows, e.out.cols, e.in.cols]; if (e.sorted) m.sorted = 1; if (e.moved) m.moved = e.moved; if (!e.sorted && !e.moved && !m.n.some(Boolean) && old) { if (!o.look && alike(old, data)) return null; var l = P.versdiff ? P.versdiff.looks(o.look ? Object.assign({}, data, { look: o.look.look, sheet: o.look.sheet }) : old, data) : []; if (l.length) { m.l = l.slice(0, 3).map(function (x) { return [x.names, x.off ? 1 : 0, x.where]; }); if (l.length > 3) m.ln = l.length - 3; } } } return set(m); }
    if (o.read) return set({ k: "read" });      // (step WB1b) its formulas said anew for rows or columns moved in a sheet they read: one moment with that sheet's save
    if (what === null) return set({ k: "undo" });
    var t = String(what || ""), end = ": " + String(data.title || ""); if (t.slice(-end.length) === end) t = t.slice(0, -end.length); return { k: "act", t: t };
  }
  function said(m) {
    if (!m) return ["As it first stood here"]; if (m.k === "act") return [m.t]; if (m.k === "in") return ["Brought in"]; if (m.k === "undo") return ["The change taken back"]; if (m.k === "back") return ["Brought back"]; if (m.k === "read") return ["Formulas follow a sheet they read"];
    var num = function (n) { return n.toLocaleString("en-US"); };
    if (m.k === "newer") return ["A newer file", ", ", !m.rows ? "as many rows" : num(Math.abs(m.rows)) + (Math.abs(m.rows) === 1 ? " row " : " rows ") + (m.rows > 0 ? "more" : "fewer")];
    if (!m.n) return ["Saved"]; var W = [["cell changed", "cells changed"], ["row deleted", "rows deleted"], ["row added", "rows added"], ["column deleted", "columns deleted"], ["column added", "columns added"]], out = m.sorted ? ["Sorted"] : m.moved ? [num(m.moved) + (m.moved === 1 ? " row moved" : " rows moved")] : [];
    if (m.l && !out.length && !m.n.some(Boolean)) return P.versdiff.told(m.l, m.ln);
    m.n.forEach(function (n, i) { if (!n) return; if (out.length) out.push(", "); out.push(num(n) + " " + W[i][n === 1 ? 0 : 1]); }); return out.length ? out : ["Its look alone"];
  }

  // ---- the keeping. `T` is what the store hands over (PORTAL.ingest.versions): { tx, key(kind), tail, cut(kind, record), mark(head), held(rows) -> the mark they were written with, did(count), drop(st, kind, from) }
  function store() { return P.ingest && P.ingest.versions; }
  var N = 0; function fresh() { return Date.now().toString(36) + (N++).toString(36) + Math.random().toString(36).slice(2, 7); }
  function namesOf(head) { var r = head && head.data && head.data.rows; return r && !Array.isArray(r) && Array.isArray(r.names) ? r.names : null; }
  // the index as it will be kept: the versions let go deleted, with the parts nothing names any more
  function tidy(st, T, kind, list, going) {
    var need = {}, k = WAS + kind; list.forEach(function (v) { v.names.forEach(function (n) { need[n] = 1; }); });
    going.forEach(function (v) { st["delete"](k + "~" + v.id + T.tail); v.names.forEach(function (n) { if (!need[n]) st["delete"](k + "#" + n + T.tail); }); });
    if (list.length) st.put(list, k + T.tail); else st["delete"](k + T.tail); return need;
  }
  function bare(head) {      // a head without what every save writes anew: two that read the same hold the same
    var o = Object.assign({}, head, { when: 0, made: 0, tile: 0, health: 0 }), d = o.data = Object.assign({}, head.data); if (d.rows && !Array.isArray(d.rows)) d.rows = d.rows.n; d.source = Object.assign({}, d.source, { edits: 0 }); return JSON.stringify(o);
  }
  // one save in the store's own transaction. `o`: { was: the record as this page holds it, made: what the save did (none: it makes no version), since: when the thing was first kept (a state no save made is as old as that, whatever was written of its look since) }; `then(lists, mark)` as the store's own
  function put(st, T, kind, record, o, then) {
    var S = P.sources, c = T.cut(kind, record), of = S.bulk(record), k = WAS + kind, m1 = marks(c.head), q = st.get(T.key(kind)), qi = st.get(k + T.tail), now = new Date().toISOString();
    qi.onsuccess = function () {
      var was = q.result || null, list = (qi.result || []).slice(), m0 = marks(was), need = m0.reduce(function (n, x) { return n + x[1].parts; }, 0), names0 = namesOf(was), rec = o.was, hm = rec && rec.data && Array.isArray(rec.data.rows) ? T.held(rec.data.rows) : "";
      if (!names0) for (names0 = []; names0.length < need;) names0.push(fresh());
      // what stands, from this page's own memory where it is what the store holds (cut as the store's head says), else read from the store: another window wrote it, or this page never read it
      var sizes = need && was.data.rows.cuts, old = null, l0 = need && hm && hm === T.mark(was) ? S.bulk(rec) : null;
      if (l0 && l0.length === m0.length) { if (!sizes) old = T.cut(kind, rec).parts; else { old = []; l0.forEach(function (l, i) { var o = 0; sizes[i].forEach(function (n) { old.push(l.slice(o, o + n)); o += n; }); }); } if (old.length !== need) old = null; }
      if (old || !need) { go(old || []); return; }
      old = []; names0.forEach(function (x, i) { var g = st.get(kind + "#" + i + T.tail); g.onsuccess = function () { T.did("partGet"); old[i] = g.result || []; if (!--need) go(old); }; });
      function go(old) {
        var at0 = {}, n0 = 0, n1 = 0, parts = [], from = [], cuts = []; m0.forEach(function (x) { at0[x[0]] = [n0, x[1].parts]; n0 += x[1].parts; });
        m1.forEach(function (x, i) {
          var even = c.parts.slice(n1, n1 += x[1].parts), a = at0[x[0]], l = recut(a ? old.slice(a[0], a[0] + a[1]) : [], of[i], even[0].length);
          if (l.length > even.length * 2 + 2) l = even.map(function (q) { return { from: -1, rows: q }; });      // cut too small by many changes: evenly again
          x[1].parts = l.length; cuts.push(l.map(function (q) { return q.rows.length; })); l.forEach(function (q) { parts.push(q.rows); from.push(q.from < 0 ? -1 : a[0] + q.from); });
        });
        var p = plan(names0, from, fresh), touched = p.put.length > 0 || p.gone.length > 0, m = o.made && was ? o.made : null, going = [];
        if (m && !touched && bare(was) === bare(c.head)) m = null;      // nothing changed: no version
        if (m) { var v = { id: fresh(), at: (was.made && was.made.at) || o.since || was.when || now, left: now, made: was.made || null, rows: S.rowsOf(was.data || {}), names: names0 }, h = was; if (n0 && !namesOf(was)) { h = Object.assign({}, was, { data: Object.assign({}, was.data) }); h.data.rows = Object.assign({}, was.data.rows, { names: names0 }); } st.put(h, k + "~" + v.id + T.tail); T.did("versPut"); list.push(v); }
        if (m || list.length) { var K = keep(list, now); list = K.keep; going = K.drop; var used = tidy(st, T, kind, list, going); p.gone.forEach(function (i) { if (used[names0[i]]) { st.put(old[i], k + "#" + names0[i] + T.tail); T.did("versPart"); } }); }
        c.head.made = m ? Object.assign({ at: now }, m) : (was && was.made) || null; if (!c.head.made) delete c.head.made;
        var mark = touched || !T.mark(was) ? (parts.length ? fresh() : "") : T.mark(was); if (parts.length) { c.head.data.rows.v = mark; c.head.data.rows.names = p.names; c.head.data.rows.cuts = cuts; }
        st.put(c.head, T.key(kind)); if (!p.put.length) T.did("headPut"); p.put.forEach(function (i) { st.put(parts[i], kind + "#" + i + T.tail); T.did("partPut"); });
        if (parts.length < n0) T.drop(st, kind, parts.length); if (then) then(of, mark);
      }
    };
  }
  // -> a promise of { now: { at, made, rows }, was: the index } of a thing, nothing read but its head and its index; what is past its days is let go here too
  function list(kind) {
    var T = store(), out = { now: null, was: [] }; return T.tx("readwrite", function (st) {
      var q = st.get(T.key(kind)), qi = st.get(WAS + kind + T.tail); qi.onsuccess = function () {
        var h = q.result; if (h) out.now = { at: (h.made && h.made.at) || h.when || "", made: h.made || null, rows: P.sources.rowsOf(h.data || {}) }; var K = keep(qi.result || [], new Date().toISOString()); out.was = K.keep; if (K.drop.length) tidy(st, T, kind, K.keep, K.drop);
      }; return null;
    }).then(function () { return out; });
  }
  // -> a promise of a version's record, whole; null where it, or a part of it, is not there
  function load(kind, id) {
    var T = store(), parts = [], head = null, lost = false; return T.tx("readonly", function (st) {
      var q = st.get(T.key(kind)), g = st.get(WAS + kind + "~" + id + T.tail); g.onsuccess = function () {
        head = g.result || null; var live = namesOf(q.result) || [], at = {}; live.forEach(function (n, i) { at[n] = i; });
        (namesOf(head) || []).forEach(function (n, i) { var r = st.get(at[n] === undefined ? WAS + kind + "#" + n + T.tail : kind + "#" + at[n] + T.tail); r.onsuccess = function () { T.did("partGet"); parts[i] = r.result; if (r.result == null) lost = true; }; });
      }; return null;
    }).then(function () { if (!head || lost) return null; var w = P.sources.whole(head, parts); delete w.made; return w; });
  }
  // the browser has no room: the oldest versions go, a quarter of them at a time and never the newest of a thing -> a promise of how many went
  var FULL = "portal.versions";
  function room() {
    var T = store(), all = {}, n = 0; return T.tx("readwrite", function (st) {
      var q = st.getAllKeys(IDBKeyRange.bound(WAS, WAS + "\uffff")); q.onsuccess = function () {
        var l = (q.result || []).map(String).filter(function (k) { return k.slice(-T.tail.length) === T.tail && !/[~#]/.test(k.slice(0, -T.tail.length)); }), left = l.length;
        l.forEach(function (k) { var g = st.get(k); g.onsuccess = function () { all[k.slice(WAS.length, -T.tail.length)] = g.result || []; if (--left) return;
          var sum = 0; Object.keys(all).forEach(function (x) { sum += Math.max(0, all[x].length - 1); }); var go = {}; oldest(all, Math.ceil(sum / 4)).forEach(function (x) { (go[x[0]] = go[x[0]] || {})[x[1]] = 1; n++; });
          Object.keys(go).forEach(function (x) { tidy(st, T, x, all[x].filter(function (v) { return !go[x][v.id]; }), all[x].filter(function (v) { return go[x][v.id]; })); }); }; });
      }; return null;
    }, true).then(function () { if (n) try { localStorage.setItem(FULL, "1"); } catch (e) {} return n; });
  }
  function told() { var on = false; try { on = !!localStorage.getItem(FULL); localStorage.removeItem(FULL); } catch (e) {} return on; }      // said once, by the next list that opens
  return { inOrder: inOrder, DAYS: DAYS, WAS: WAS, dayOf: dayOf, keep: keep, oldest: oldest, marks: marks, same: same, recut: recut, plan: plan, lines: lines, days: days, made: made, said: said, match: match, rowKey: rowKey, changed: changed, sorted: sorted, formula: formula, put: put, list: list, load: load, room: room, told: told };
})();
