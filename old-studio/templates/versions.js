// Earlier versions of whatever a person keeps here (PORTAL.versions; step VS1, docs/briefs/VS1.md: "yesterday's version is gone after Save"): the one engine for a data source, a dashboard and a
// presentation. Here: the pure rules (values in, values out, no page and no clock) and, under them, the keeping in the store that stands (templates/ingest.js). The list a person sees is
// templates/verslist.js. Read after the shell, with it (templates/shell.html, `shell-versions`): a save waits for it. Checked by tools/check-versions.mjs (tests/test_versions.py).
//
// The rules (which versions are kept, how a list is cut in parts, what the list of them shows) and the keeping itself: packages/ground-keeping/src/versions-earlier-kept.ts, made here as a piece of
// versions-rows-columns-two.js and reached through the bridge. What a save did, as values and in words, stands here (step 102 takes it):
//   made(what, old, data, o)  what a save did, as values, from what the activity trail says of it;   said(made) in words, as pieces for the app's languages (a piece of the person's own: { own })
PORTAL.versions = (function () {
  "use strict";
  var P = PORTAL, KEPT = P.cutVersionsRowsColumnsTwo.earlierVersions({
    store: function () { return P.ingest && P.ingest.versions; }, sources: function () { var S = P.sources; return { SHEET_LISTS: S.SHEET_LISTS, MAPS: S.MAPS, bulk: S.bulk, rowsOf: S.rowsOf, whole: S.whole }; },
    small: function () { return localStorage; }, between: function (a, b) { return IDBKeyRange.bound(a, b); }, now: function () { return Date.now(); }, written: function () { return new Date().toISOString(); }, chance: function () { return Math.random(); },
    read: function (t) { return Date.parse(t); }, time: function (t) { return +new Date(t); },
    day: function (t, back) { var d = new Date(t); if (back) d.setDate(d.getDate() - back); return isNaN(d) ? null : { year: d.getFullYear(), month: d.getMonth(), date: d.getDate(), hour: d.getHours(), minute: d.getMinutes() }; }
  });
  // ---- what a Save changed of the rows, told as the person did it (the hand check's F147): a sort is a sort, a row dragged is moved, a formula's new result is nobody's typing.
  // match(was, now) -> { heads: the columns both have, [[was, now]], cols: { in, out }, renamed }: two rows of headings
  // rowKey(row, side, M, fx) one row's words in those columns; `fx(c)` the formula of that cell, told from its own row, "" where it holds none
  // changed(kw, kn, cell, M) kw, kn the keys of the rows before and now; `cell(i, j)` how many cells differ between two rows -> { cells, sorted, moved, in: { rows, cols }, out: { rows, cols },
  //   rows: { from: which row before each row now was (-1: none), near: the rows now whose cells changed, gone: the rows before that are no more, moved: the rows now that were dragged } }      (what the marks of a version are made of: PORTAL.versdiff)
  // (these rules stand in versions-rows-columns-two.js, step 39, reached through the bridge)
  function match(was, now) { return PORTAL.cutVersionsRowsColumnsTwo.matchHeads(was, now, P.sources.labelled); }
  function rowKey(row, side, M, fx) { return PORTAL.cutVersionsRowsColumnsTwo.rowKey.apply(this, arguments); }
  function inOrder(seq) { return PORTAL.cutVersionsRowsColumnsTwo.inOrder.apply(this, arguments); }
  function formula(t, r, whole) { return PORTAL.cutVersionsRowsColumnsTwo.ownFormula.apply(this, arguments); }
  function sorted(n, get) { return PORTAL.cutVersionsRowsColumnsTwo.sortedWay.apply(this, arguments); }
  function changed(kw, kn, cell, M) { return PORTAL.cutVersionsRowsColumnsTwo.changedRows.apply(this, arguments); }
  function alike(a, b) { return PORTAL.cutVersionsRowsColumnsTwo.alikeFaces.apply(this, arguments); }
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
  return { inOrder: inOrder, DAYS: KEPT.DAYS, WAS: KEPT.WAS, dayOf: KEPT.dayOf, keep: KEPT.keep, oldest: KEPT.oldest, marks: KEPT.marks, same: KEPT.same, recut: KEPT.recut, plan: KEPT.plan, lines: KEPT.lines, days: KEPT.days, made: made, said: said, match: match, rowKey: rowKey, changed: changed, sorted: sorted, formula: formula, put: KEPT.put, list: KEPT.list, load: KEPT.load, room: KEPT.room, told: KEPT.told };
})();
