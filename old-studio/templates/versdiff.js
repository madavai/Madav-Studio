// What was changed from one version of a data source to the next (PORTAL.versdiff; step VS1b, the point F290; the owner on Earlier versions, 24 December 2026: "How does the user know what was
// changed?"). Pure rules: two kept records in, values out; no page, no store, no clock. The rows are told apart by the one rule a Save is told by (PORTAL.versions.match, rowKey, changed), so the marks
// and the words of the list never say two things. The list (templates/verslist.js) shows them, the one sheet draws them (`notes` of templates/gridsheet.js). Read with PORTAL.versions.
//
//   compare(was, now, slices) -> a promise of a difference; `slices(n, size, step(from, to))` works through many rows a run at a time, the page keeping its turn between them (a promise)
//     { counts: { cells, sorted, moved, in: { rows, cols }, out: { rows, cols } }, looks: [look], steps: [step], row(r), col(key), before(r, key) }
//     A place is a row of the sheet as it now stands (0 its first) and a column's key as the sheet's face names it (PORTAL.sheetface `key`).
//     row(r)          { in: 1 it is new, moved: the row it stood in, cells: { key: 1 }, look: { key: [look, ...] }, out: [rows deleted right above it], end: 1 they stood under it } or null
//     col(key)        { in: 1, out: [names deleted at its left], end: 1 they stood at its right, was: how it was worked out before } or null
//     before(r, key)  what stood in a changed cell, as it was typed ("" for nothing), a formula with its result
//     step            { k: "cell" | "in" | "out" | "moved" | "colin" | "colout" | "calc" | "look", r, key, n (rows that go together), look }: what Next change goes through, from the top, the looks last
//   looks(was, now, M?, rows?) -> [look]: what the look differs in, { names: ["Bold", ...], off: it was taken off, cols: [key], boxes: [{ r0, r1, c0, c1 }] in the sheet as it is laid, rows: [r], where: in short }
//   told(l, more)     a kept line's looks ([[names, off, where], ...]) in words, as pieces (a piece of the person's own: { own });   says(d, step), sums(d)   a step, and all of it, as pieces
PORTAL.versdiff = (function () {
  "use strict";
  // two states are compared in versdiff-two-states-sheet.js (step 39), reached through the bridge; what the data sources and the formulas know is asked here, each time
  var P = PORTAL, V = P.versions, ASK = {
    sources: { ownKey: function (c) { return P.sources.ownKey(c); }, rowsOf: function (d) { return P.sources.rowsOf(d); }, headAt: function (d) { return P.sources.headAt(d); }, rowsAt: function (d) { return P.sources.rowsAt(d); },
      labelled: function (l) { return P.sources.labelled(l); }, look: { clean: function (l, keys) { return P.sources.look.clean(l, keys); } }, renamed: function (d) { return P.sources.renamed(d); },
      cells: function (d, o) { return P.sources.cells(d, o); }, laidOver: function (k) { return P.sources.laidOver(k); }, formula: function (d, key) { return P.sources.formula(d, key); } },
    formula: { addr: function (r, c) { return P.formula.addr(r, c); }, spoken: function (t) { return P.formula.spoken(t); } } };
  function looks(was, now, M, from) { return PORTAL.cutVersdiffTwoStatesSheet.diffLooks(was, now, M, from, ASK); }
  function compare(was, now, slices) { return PORTAL.cutVersdiffTwoStatesSheet.diffCompare(was, now, slices, ASK); }
  // ---- in words, as pieces: the app's own to be said in the reader's language, the person's own ({ own }) as they are
  function num(n) { return n.toLocaleString("en-US"); }
  function SEP() { return O(P.shell && P.shell.lang && P.shell.lang.now && P.shell.lang.now() === "fr" ? " : " : ": "); }
  function O(t) { return { own: String(t) }; }
  function look(names, off, where) { var l = off ? ["Taken off", SEP()] : []; names.forEach(function (n, i) { if (i) l.push(O(", ")); l.push(n); }); return where ? l.concat([O(" (" + where + ")")]) : l; }
  function told(l, more) { var out = []; l.forEach(function (x, i) { if (i) out.push(O(", ")); out = out.concat(look(x[0], x[1], x[2])); }); return more ? out.concat([O(", "), "and " + more + " more"]) : out; }
  function row(d, i) { var l = d.gone(i).filter(function (t) { return /\S/.test(t); }), t = l.slice(0, 6).join(" \u00b7 "); return (t.length > 120 ? t.slice(0, 119) + "\u2026" : t) + (l.length > 6 ? " \u2026" : ""); }
  function gone(d, l, most) { var out = [l.length === 1 ? "Row deleted here" : num(l.length) + " rows deleted here", O(SEP().own + l.slice(0, most).map(function (i) { return row(d, i); }).join(most > 3 ? "\n" : "; "))]; return l.length > most ? out.concat([O(most > 3 ? "\n" : "; "), "and " + (l.length - most) + " more"]) : out; }
  function was(d, r, c) { var t = d.before(r, c); return t === "" ? ["Before", SEP(), "nothing"] : ["Before", O(SEP().own + t)]; }
  function calc(q) { return ["Worked out another way", O(". "), "Before", SEP()].concat(q.was.map(function (x) { return typeof x === "string" ? x : O(x.n); })); }
  function says(d, s) {
    var A = P.formula, q = s.key !== undefined ? d.col(s.key) : null, R = s.r >= 0 ? d.row(s.r) : null; if (s.k === "look") return look(s.look.names, s.look.off, s.look.where);
    if (s.k === "cell") return [O(d.name(s.key) + ", "), "row", O(" " + (s.r + 1) + ". ")].concat(was(d, s.r, s.key)); if (s.k === "in") return s.n > 1 ? [num(s.n) + " rows added", O(SEP().own + (s.r + 1) + "\u2013" + (s.r + s.n))] : ["Row added", O(SEP().own + (s.r + 1))];
    if (s.k === "out") return gone(d, R.out, 3); if (s.k === "moved") return ["Row moved", O(SEP().own + (s.r + 1) + ". "), "It stood in row", O(" " + R.moved)]; if (s.k === "colin") return ["Column added", O(SEP().own + d.name(s.key))];
    if (s.k === "colout") return [q.out.length === 1 ? "Column deleted here" : q.out.length + " columns deleted here", O(SEP().own + q.out.join(", "))]; return [O(d.name(s.key) + ". ")].concat(calc(q));
  }
  // what a cell, its row and its column have to say as the pointer rests on them; `whole`: "row" or "col", their number or letter alone
  function note(d, r, c, whole) {
    var R = r >= 0 ? d.row(r) : null, C = c !== undefined && c !== null ? d.col(c) : null, out = [], put = function (l) { if (out.length) out.push(O("\n")); out = out.concat(l); }, seen = [], one = function (l) { if (seen.indexOf(l) < 0) { seen.push(l); put(look(l.names, l.off, "")); } };
    if (R && whole !== "col") { if (R.in) put(["Row added"]); if (R.moved) put(["It stood in row", O(" " + R.moved)]); if (R.out && (whole === "row" || !(R.cells && R.cells[c]))) put(gone(d, R.out, 8)); if (whole === "row") (R.looks || []).forEach(one); else { if (R.cells && R.cells[c]) put(was(d, r, c)); ((R.look || {})[c] || []).forEach(one); } }
    if (C && whole !== "row") { if (C.in) put(["Column added"]); if (whole === "col" || r === 0) { if (C.out) put([C.out.length === 1 ? "Column deleted here" : C.out.length + " columns deleted here", O(SEP().own + C.out.join(", "))]); if (C.was) put(calc(C)); } (C.look || []).forEach(one); } return out;
  }
  // all of it in a line, each part with the mark it has in the sheet: [[mark, pieces], ...]
  function sums(d) {
    var e = d.counts, m = function (o) { return V.said({ k: "save", n: [o.c || 0, o.ro || 0, o.ri || 0, o.co || 0, o.ci || 0] }); }, out = []; if (e.sorted) out.push(["", ["Sorted"]]); else if (e.moved) out.push(["mv", V.said({ k: "save", n: [0, 0, 0, 0, 0], moved: e.moved })]);
    if (e.cells) out.push(["cell", m({ c: e.cells })]); if (e.in.rows) out.push(["in", m({ ri: e.in.rows })]); if (e.out.rows) out.push(["out", m({ ro: e.out.rows })]); if (e.in.cols) out.push(["in", m({ ci: e.in.cols })]); if (e.out.cols) out.push(["out", m({ co: e.out.cols })]); if (e.calc) out.push(["cell", [e.calc === 1 ? "1 column worked out another way" : num(e.calc) + " columns worked out another way"]]);
    if (d.looks.length) out.push(["look", told(d.looks.slice(0, 3).map(function (l) { return [l.names, l.off, l.where]; }), Math.max(0, d.looks.length - 3))]); return out;
  }
  return { compare: compare, looks: looks, told: told, says: says, note: note, sums: sums };
})();
PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.more && PORTAL.shell.lang.more(PORTAL.cutVersdiffSentencesThreeLanguages.VERSDIFF_WORDS, PORTAL.cutVersdiffSentencesThreeLanguages.VERSDIFF_FRAMES);
