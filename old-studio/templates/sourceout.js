// What of a data source leaves the app, and how it is said (step OUT, decisions 10181 to 10188; the points F398, F326, F506, D81, D82, D83; on paper: templates/sourcepaper.js): the Download window of a source's page.
//
// One rule for everything that is out of sight (F398): a row or a column is in the file or it is not, whatever hid it, a hand, a filter or the search. A shut group is folded, not hidden: it keeps nothing out. What stands on the page is
// asked of the sheet itself by its own answers (its plan and its columns, `order` and `chosen` of PORTAL.grid.sheet) and never worked out from how it is filtered or sorted.
//   reads(at, base)       the page as it stands: `at` the page's sheet ({ api, F, raw, table, desc }), `base` the same sheet with nothing filtered -> R
//                         R.n rows of data, R.rows those that show or stand in a shut group (by the sheet's own numbers), R.by how many the search and the filters hide, R.hand how many are hidden by hand, R.aside how
//                         many the page leaves out of its order (a title, a total among the rows), R.cols and R.off the same of the columns, R.shut the rows of those that a shut group folds away and R.offShut the columns, R.own the reader's own columns
//   why(R, way)           why a choice cannot be made, in words ("" it can);  first(R) the one that stands as the window opens: what shows where something is out of sight, else everything
//   pick(R, way)          "all" every row and column, "seen" what shows, "cells" the cells chosen (their headings with them; what is out of sight among them stays out) -> { way, sheet, rows, cols, foot }: `foot` the total row goes too, which it does only with every row it adds up
//   told(R, pick, kind)   the sentences that say what leaves and what stays: [{ t, names }]
//   fill(R, pick, S)      a promise of { head, rows } as PORTAL.sheet takes them, made in slices with the screen given its turn between them
//   open(o)               the window: { id, rec, at, base(), h, said }
PORTAL.srcout = (function () {
  "use strict";
  var P = PORTAL, SLICE = 25000;
  function num(n) { return (+n || 0).toLocaleString("en-US"); }
  function many(n, one, more) { return num(n) + " " + (n === 1 ? one : more); }
  function upTo(a, z) { for (var l = [], i = a; i <= z; i++) l.push(i); return l; }
  function reads(at, base) {
    var X = P.cells, s = at.api.sheet(), z = X.footRow(s), Z = X.footRow(base), v = at.api.showing(), seen = {}, show = {}, kept = {}, K = X.runs(s), ORD = at.api.order(), R = { at: at, s: s, base: base, ORD: ORD, z: z, Z: Z, by: 0, aside: 0 };
    // the rows of data are those down to the last one that holds anything: an empty row waiting at a sheet's end (Enter in the last row puts one there) is none, in no file and in no count
    R.n = X.rows(base) - 1 - (Z > 0 ? 1 : 0); while (R.n > 0 && !/\S/.test(X.said(base, R.n, R.n)[0].join(""))) R.n--;
    R.is = function (r) { return r > 0 && r !== z && (ORD ? ORD[r - 1] : r) <= R.n; }; v.rows.forEach(function (r) { seen[r] = 1; }); v.cols.forEach(function (c) { show[c] = 1; });
    var L = X.plan(s), all = upTo(1, X.rows(s) - 1).filter(R.is);
    // what a filter or a hand hides is out; the rows and columns of a shut group are only folded: they go, and are known by not standing on the page (`folded`)
    R.rows = L ? L.rows.filter(R.is) : all; R.cols = X.columns(s, true); R.cols.forEach(function (c) { kept[c] = 1; }); R.off = upTo(0, X.cols(s) - 1).filter(function (c) { return !kept[c]; });
    R[ORD && !at.F.found && !K ? "aside" : "by"] = R.n - all.length + (K ? all.length - R.rows.length : 0); R.hand = K ? 0 : all.length - R.rows.length;
    R.shut = R.rows.filter(function (r) { return !seen[r]; }); R.offShut = R.cols.filter(function (c) { return !show[c]; });
    R.own = upTo(0, X.cols(s) - 1).filter(function (c) { return at.F.own(X.colId(s, c)); }); return R;
  }
  function out(R) { return R.rows.length < R.n || R.off.length > 0; }
  function name(R, c) { return String(P.cells.shows(R.s, 0, c)).trim() || "Column " + P.formula.colAZ(c); }
  // the cells chosen on the page as one block of what shows, or why they make none: several ranges are one where they share their rows or their columns
  function block(R) {
    if (R.block) return R.block; var api = R.at.api, L = [].concat(api.chosen().box || []), a = L[0], one = "Choose cells in the sheet first.", rows, cols, ins = function (k0, k1) { return function (v) { return L.some(function (b) { return v >= b[k0] && v <= b[k1]; }); }; };
    if (!a || api.place().calm) return (R.block = { why: one });
    if (!L.every(function (b) { return b.r0 === a.r0 && b.r1 === a.r1; }) && !L.every(function (b) { return b.c0 === a.c0 && b.c1 === a.c1; })) return (R.block = { why: "The ranges chosen do not make one block. Choose one range." });
    rows = R.rows.filter(ins("r0", "r1")); cols = R.cols.filter(ins("c0", "c1")); return (R.block = rows.length * cols.length > 1 ? { rows: rows, cols: cols } : { why: one });
  }
  function why(R, way) { return way === "cells" ? block(R).why || "" : way === "seen" && !out(R) ? "Nothing is hidden or filtered out." : ""; }
  function first(R) { return out(R) ? "seen" : "all"; }
  function pick(R, way) {
    var X = P.cells, B = way === "cells" ? block(R) : null;
    if (B && !B.why) return { way: way, sheet: R.s, rows: B.rows, cols: B.cols, foot: false };
    if (way === "seen") return { way: way, sheet: R.s, rows: R.rows, cols: R.cols, foot: R.z > 0 && R.rows.length === R.n };
    var same = !R.by && !R.aside, s = same ? R.s : R.base, z = same ? R.z : R.Z;      // all of it, in the order the page has it; where a filter took rows out of that order, in the source's own
    return { way: "all", sheet: s, rows: same ? upTo(1, X.rows(s) - 1).filter(R.is) : upTo(1, R.n), cols: upTo(0, X.cols(s) - 1), foot: z > 0 };
  }
  // the sentences, one for each thing that leaves or stays; a name is the reader's own and is never translated
  function told(R, p, kind) {
    var X = P.cells, l = [], m = X.cols(R.s), seen = p.way === "seen", inIt = {}, own; p.cols.forEach(function (c) { inIt[c] = 1; });
    l.push({ k: "holds", t: (p.rows.length < R.n ? num(p.rows.length) + " of " : "") + many(R.n, "row", "rows") + ", " + (p.cols.length < m ? num(p.cols.length) + " of " : "") + many(m, "column", "columns") });
    if (seen) {
      if (R.by) l.push({ k: "by", t: R.by === 1 ? "1 row stays out: the search or a filter hides it." : num(R.by) + " rows stay out: the search and the filters hide them." });
      if (R.hand) l.push({ k: "hand", t: R.hand === 1 ? "1 hidden row stays out." : num(R.hand) + " hidden rows stay out." });
      if (R.aside) l.push({ k: "aside", t: R.aside === 1 ? "1 row stays out: it is a title or a total between the rows." : num(R.aside) + " rows stay out: they are titles or totals between the rows." });
      if (R.off.length) l.push({ k: "off", t: R.off.length === 1 ? "This hidden column stays out:" : "These hidden columns stay out:", names: R.off.map(function (c) { return name(R, c); }) });
      if (R.z > 0 && !p.foot) l.push({ k: "foot", t: "The Total row stays out: it adds up rows that stay out." });
    } else if (p.way === "cells") l.push({ k: "cells", t: "The cells chosen, under their column names. All the rest stays out." });
    else if (out(R)) l.push({ k: "also", t: kind === "print" ? "What is hidden or filtered out on the page is printed too." : "What is hidden or filtered out on the page is in the file too." });
    if (p.way === "cells" ? R.shut.some(function (r) { return p.rows.indexOf(r) >= 0; }) || R.offShut.some(function (c) { return inIt[c]; }) : R.shut.length || R.offShut.length) l.push({ k: "fold", t: "What is folded away in a shut group goes too." });
    if (kind === "print") return l; own = R.own.filter(function (c) { return inIt[c]; }); if (own.length) l.push({ k: "own", t: own.length === 1 ? "A column worked out here is in the file as its figures:" : "The columns worked out here are in the file as their figures:", names: own.map(function (c) { return name(R, c); }) });
    if (/^(values|csv)$/.test(kind) && X.has(R.s)) l.push({ k: "fm", t: "Formulas are in the file as their results." });
    return l;
  }
  // which columns of a sheet the record reads as days, and which of the reader's own hold figures: said to the writer, so a cell goes as what the page counts it as, whatever else stands in its column
  function kindsOf(F, raw, s) {
    var X = P.cells, S = P.sources, o = { days: {}, figs: {} }; upTo(0, X.cols(s) - 1).forEach(function (c) { var slot = X.colId(s, c), k = F.key(slot), q = F.cols[F.col(slot)]; if (!q) return; if (S.dayAt(raw, k) >= 0 || q.kind === "month") o.days[c] = 1; if (q.own && q.kind === "num") o.figs[c] = 1; }); return o;
  }
  // a sheet's cells as the page shows them, for every way out: `o` { rows, cols, from, to } as PORTAL.sources.sheet has them
  function cells(F, raw, s, o) { return P.sources.sheet(null, Object.assign({ sheet: s, values: true }, kindsOf(F, raw, s), o)); }
  function slices(n, one) { return new Promise(function (done, fail) { var from = 0; (function next() { try { one(from, Math.min(n, from + SLICE)); from += SLICE; if (from < n) setTimeout(next, 0); else done(); } catch (e) { fail(e); } })(); }); }
  // the merged cells of a sheet in the rows that leave (step FF2): whole ones stay merged in a workbook, of one that comes apart, and of each in a text, every row says its word. `t` { head, rows } as `cells` made it
  function joined(F, raw, s, rows, cols, t, apart) {
    var J = P.cells.joins(s, rows, cols, apart), had = {}; J.words.forEach(function (q) { var k = q[2] + "," + q[3]; if (!q[0]) return; if (had[k] === undefined) had[k] = cells(F, raw, s, { rows: [0, q[2]], cols: [q[3]] }).rows[0][0]; t.rows[q[0] - 1][q[1]] = had[k]; }); if (J.merges.length) t.merges = J.merges; return t;
  }
  function fill(R, p, S, apart) {
    var X = P.cells, at = R.at, head = null, rows = [], add = function (part) { head = head || part.head; for (var j = 0; j < part.rows.length; j++) rows.push(part.rows[j]); }, z = p.sheet === R.s ? R.z : R.Z;
    var foot = function () { if (p.foot) add(cells(at.F, at.raw, p.sheet, { rows: [0, z], cols: p.cols })); return { head: head, rows: rows }; };
    // a sheet that is kept as one is written as it stands, cell by cell; a file's rows are read from the record they are kept in
    if (at.F.seen) { var list = [0].concat(p.rows); return slices(p.rows.length, function (a, b) { add(cells(at.F, at.raw, p.sheet, { rows: list, cols: p.cols, from: a, to: b })); }).then(foot).then(function (t) { return joined(at.F, at.raw, p.sheet, p.foot ? list.concat([z]) : list, p.cols, t, apart); }); }
    var ORD = p.sheet === R.s ? R.ORD : null, recs = p.rows.map(function (r) { return (ORD ? ORD[r - 1] : r) - 1; }), keys = p.cols.map(function (c) { return at.F.key(X.colId(p.sheet, c)); });
    return slices(recs.length, function (a, b) { add(S.sheet(at.raw, { table: at.table, rows: recs, at: function (c) { return P.grid.column(at.desc, c); }, cols: keys, from: a, to: b })); }).then(foot);
  }
  // every cell of a sheet, each formula a working formula where the file can carry it, the reader's own columns after the sheet's as their figures (F326) -> a promise of { head, rows, widths, results }
  function alive(s, S) {
    var o = { head: null, rows: [], widths: null, results: 0 }; if (P.cells.values(s).fl) s = P.cells.act(s, { k: "filter", c: null, f: null });      // the file holds every row, so its totals are of every row (point F234)
    return slices(Math.max(1, P.cells.rows(s) - 1), function (a, b) { var part = S.sheet(null, { sheet: s, from: a, to: b }); if (!o.head) { o.head = part.head; o.widths = part.widths; } for (var j = 0; j < part.rows.length; j++) o.rows.push(part.rows[j]); o.results += part.said.results; }).then(function () { var l = P.cells.merges(s).filter(function (q) { return q[2] * q[3] > 1; }); if (l.length) o.merges = l; return o; });
  }
  // a whole table, a slice at a time: `one(from, to)` gives { head, rows }
  function whole(one, n) { var o = { head: null, rows: [] }; return slices(Math.max(1, n), function (a, z) { var part = one(a, z); o.head = o.head || part.head; for (var j = 0; j < part.rows.length; j++) o.rows.push(part.rows[j]); }).then(function () { return o; }); }
  function fileOf(t) { return String(t || "data").replace(/[\\/:*?"<>|]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || "data"; }
  // a sentence as it stands in a window: the names in it the reader's own, four at the most and how many more
  function line(h, x) {
    var n = x.names || [], p = h("p", { "data-out": x.k }, [h("span", { text: x.t })]), sp = function () { p.appendChild(document.createTextNode(" ")); }; if (n.length) { sp(); p.appendChild(h("b", { translate: "no", text: n.slice(0, 4).join(", ") })); if (n.length > 4) { sp(); p.appendChild(h("span", { text: "and " + num(n.length - 4) + " more" })); } } return p;
  }
  // on paper: the words of each cell as the page shows them, the total row last; what stays out is said on the first page too, in the reader's language
  function paper(R, way, o) {
    var X = P.cells, F = R.at.F, p = pick(R, way), s = p.sheet, z = s === R.s ? R.z : R.Z, rows = p.foot ? p.rows.concat([z]) : p.rows, tr = P.shell.lang.t, esc = function (t) { return String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }, L = told(R, p, "print");
    var show = rows.length < 4000 ? undefined : null, kinds = p.cols.map(function (c) { var q = F.kind(X.colId(s, c), String(X.shows(s, 0, c)), rows.slice(0, 200).map(function (r) { return X.shows(s, r, c); })); return /^(sum|avg)$/.test(q.is); });
    var there = X.merges(s).length ? new Set(rows) : null;      // a merged cell whose first row stays out says its word on the rows that go (step FF2)
    var words = function (r) { return p.cols.map(function (c) { var w = there && X.saysAt(s, r, c), q = X.tells(s, w && !there.has(w[0]) ? w[0] : r, c, { rows: show }), t = q.t; if (q.tick != null) return q.tick ? "\u2713" : ""; return t === "" && r === z && c === p.cols[0] ? tr("Total") : String(t == null ? "" : t); }); };
    P.srcpaper.open({ h: o.h, name: o.rec.name, line: function (x) { return line(o.h, x); }, tells: function () { return L; }, read: function () { return Promise.resolve({ head: p.cols.map(function (c) { return name(R, c); }), n: rows.length, at: function (i) { return words(rows[i]); }, nums: kinds, total: p.foot,
      notes: L.filter(function (x) { return !/^(holds|also)$/.test(x.k); }).map(function (x) { return esc(tr(x.t)) + (x.names ? " <b>" + esc(x.names.join(", ")) + "</b>" : ""); }) }); } });
  }
  function open(o) {
    var G = P.shell.pages, S = P.sources, X = P.cells, h = o.h, id = o.id, rec = o.rec, at = o.at, said = o.said, pile = S.piled(at.raw), R = reads(at, o.base()), way = first(R), api = null, box = h("div", { cls: "so-box" });
    // (step HF5, F342) a sheet that shows fewer rows than its source holds is never what is downloaded without a word: the file holds every row of words the record keeps, one under the other, and its line says so
    var heap = pile ? X.sheet({ v: 2, rows: at.raw.typed, plain: 1 }) : null, now = function () { return pick(R, way); };
    var holds = function (p) { return (p.rows.length < R.n ? num(p.rows.length) + " of " : "") + many(R.n, "row", "rows"); };
    var values = { k: "values", name: "With its values", icon: "file-spreadsheet", line: heap ? many(X.rows(heap), "row", "rows") + ", " + many(X.cols(heap), "column", "columns") + S.PILED_DOWN : told(R, now(), "")[0].t + (R.by && !R.hand && !R.off.length ? ": what the search and the filters let through" : ""),
      go: function () {
        if (heap) return Promise.resolve(S.sheet(null, { sheet: heap, values: true })).then(function (t) { return G.sheet(fileOf(rec.name), t.head, t.rows); }).then(function () { said(rec.name + " downloaded: " + many(X.rows(heap), "row", "rows") + S.PILED_DOWN); });
        var p = now(); return fill(R, p, S).then(function (t) { return G.sheet(fileOf(rec.name), t.head, t.rows, null, t.merges ? { merges: t.merges } : undefined); }).then(function () { said(rec.name + " downloaded: " + holds(p)); });
      } };
    var csv = { k: "csv", name: "CSV", icon: "table", line: "Plain text with commas, which nearly every program reads",
      go: function () { var p = now(); return (heap ? Promise.resolve(S.sheet(null, { sheet: heap, values: true })) : fill(R, p, S, true)).then(function (t) { return G.sheet(fileOf(rec.name), t.head, t.rows, null, { csv: true }); }).then(function () { said(rec.name + " downloaded: " + (heap ? many(X.rows(heap), "row", "rows") + S.PILED_DOWN : holds(p))); }); } };
    var print = { k: "print", name: "Print", icon: "printer", act: "Preview", line: "Every row on paper or as a PDF, the column names on each page", go: function () { api.close(); paper(R, way, o); } };
    var template = { k: "template", name: "As a template", icon: "layout-template", line: "The column names and three example rows: fill it with fresh rows and bring it back in with Upload",
      go: function () { var t = S.sheet(at.raw, { template: true }); return G.sheet(fileOf(rec.name + " template"), t.head, t.rows).then(function () { said(rec.name + " template downloaded: the column names and " + (t.rows.length === 1 ? "1 example row" : t.rows.length + " example rows")); }); } };
    // "With its formulas" (step DA4g2): only where the source's kept sheet holds a formula (PORTAL.cells.has), never greyed; the whole sheet with its widths, since a formula reads cells by their places;
    // a formula the file cannot carry is written as its result, and the notice says how many, once
    var fsh = G.cellsOf ? G.cellsOf(id, true) : null, formulas = fsh && X.has(fsh) && !heap ? { k: "formulas", name: "With its formulas", icon: "square-function", line: "Each formula a working formula in its cell, every other cell its value",
      go: function () { return alive(at.F.sheet({}, false), S).then(function (t) { return G.sheet(fileOf(rec.name), t.head, t.rows, null, { widths: t.widths, merges: t.merges }).then(function () { said(rec.name + " downloaded with its formulas" + (t.results ? ". " + (t.results === 1 ? "1 formula was written as its result." : num(t.results) + " formulas were written as their results.") : "")); }); }); } } : null;
    // one workbook with every tab (step MS1a): each tab a sheet under its name as a file allows it, its whole table with its values; the other kinds are this tab alone
    var T = G.tabs ? G.tabs.row(id) : null, book = T && T.list.length > 1 ? { k: "workbook", name: "Every tab, one workbook", icon: "files", line: num(T.list.length) + " tabs, each a sheet of the file, with its values",
      go: function () {
        var names = S.tabs.fileNames(T.list.map(function (t) { return t.name; })), cut = names.filter(function (x) { return x.cut; }).length, parts = [];
        return T.list.reduce(function (q, t) { return q.then(function () { return G.load(t.id); }).then(function () { return o.tab(t.id); }).then(function (x) { parts.push(x); }); }, Promise.resolve()).then(function () {
          return G.sheet(fileOf(T.name), parts[0].head, parts[0].rows, names[0].name, { merges: parts[0].merges, more: parts.slice(1).map(function (x, i) { return { title: names[i + 1].name, head: x.head, rows: x.rows, merges: x.merges }; }) });
        }).then(function () { said(T.name + " downloaded: " + num(T.list.length) + " tabs" + (cut ? ". " + (cut === 1 ? "1 tab's name was written as a file allows it." : num(cut) + " tabs' names were written as a file allows them.") : "")); });
      } } : null;
    if (book) values.name = "This tab, with its values";
    // under the kinds: what goes in, where there is a choice, and in words what leaves and what stays (F398)
    var NAMES = { all: "Everything", seen: "What shows", cells: "The cells chosen" }, chosenBy = function () { return !heap && api && /^(values|csv|print)$/.test(api.kind()); };
    var rows = P.panel.rows([{ ctl: "seg", id: "dl-what", label: "What goes in", when: chosenBy, opts: ["all", "seen", "cells"].map(function (k) { return [k, NAMES[k]]; }), off: function (c, k) { return why(R, k); }, get: function () { return way; }, set: function (v) { way = v; api.paint(); } }]);
    var words = h("div", { cls: "so-said", id: "dl-out", "aria-live": "polite" }); box.appendChild(rows.el); box.appendChild(words);
    function lines(k) {
      if (heap && /^(values|csv)$/.test(k)) return [{ k: "holds", t: values.line }];
      if (/^(values|csv|print)$/.test(k)) return told(R, now(), k).concat(k === "csv" ? [{ k: "plain", t: "Words that begin like a formula get an apostrophe, so they never run." }] : []);
      if (k === "formulas") { var all = { way: "all", rows: upTo(1, R.n), cols: upTo(0, X.cols(R.s) - 1) }; return told(R, all, k).concat([{ k: "whole", t: "Always the whole sheet, in its own order, so every formula reads the cells it names." }]); }
      if (k === "workbook") return [{ k: "holds", t: book.line }, { k: "whole", t: "Every row and column of each tab, the hidden ones too; formulas as their results." }];
      return [{ k: "holds", t: template.line }];
    }
    G.download({ page: "data-" + id, name: rec.name, kinds: (book ? [book] : []).concat([values], formulas ? [formulas] : [], [csv], heap ? [] : [print], rec.cols.length ? [template] : []),      // (a sheet with no table has no column to make a template of)
      under: function (win) {
        api = win; return { el: box, paint: function () {
          rows.paint(); words.textContent = ""; lines(win.kind()).forEach(function (x) { words.appendChild(line(h, x)); });
        } };
      } });
  }
  // Print by the keys (Ctrl+P, Cmd+P) and what the browser's own menu prints: what shows, as the window begins with
  function printed(o) { var R = reads(o.at, o.base()); paper(R, first(R), o); }
  // the browser's own print draws the page as it stands, so there what is folded away stays out, and is said with the rest
  function stays(o) {
    var R = reads(o.at, o.base()), n = R.shut.length, m = R.offShut.length, l = told(R, pick(R, first(R)), "print").filter(function (x) { return !/^(holds|also|fold)$/.test(x.k); });
    if (n) l.push({ t: n === 1 ? "1 row in a shut group stays out." : num(n) + " rows in shut groups stay out." }); if (m) l.push({ t: m === 1 ? "This column in a shut group stays out:" : "These columns in shut groups stay out:", names: R.offShut.map(function (c) { return name(R, c); }) });
    return l.map(function (x) { return line(o.h, x); });
  }
  return { print: printed, stays: stays, reads: reads, why: why, first: first, pick: pick, told: told, fill: fill, alive: alive, whole: whole, cells: cells, open: open };
})();
PORTAL.shell.lang.more([
  ["CSV", "CSV", "CSV"], ["What goes in", "Ce qui y va", "Qué contiene"], ["What shows", "Ce qui s’affiche", "Lo que se ve"], ["The cells chosen", "Les cellules choisies", "Las celdas elegidas"],
  ["Choose cells in the sheet first.", "Choisissez d’abord des cellules dans la feuille.", "Elija primero celdas en la hoja."],
  ["The ranges chosen do not make one block. Choose one range.", "Les plages choisies ne forment pas un seul bloc. Choisissez une seule plage.", "Los rangos elegidos no forman un solo bloque. Elija un solo rango."],
  ["Nothing is hidden or filtered out.", "Rien n’est masqué ni filtré.", "Nada está oculto ni filtrado."],
  ["1 row stays out: the search or a filter hides it.", "1 ligne reste dehors : la recherche ou un filtre la masque.", "1 fila queda fuera: la búsqueda o un filtro la oculta."],
  ["1 hidden row stays out.", "1 ligne masquée reste dehors.", "1 fila oculta queda fuera."],
  ["1 row in a shut group stays out.", "1 ligne d’un groupe replié reste dehors.", "1 fila de un grupo plegado queda fuera."],
  ["This column in a shut group stays out:", "Cette colonne d’un groupe replié reste dehors :", "Esta columna de un grupo plegado queda fuera:"], ["These columns in shut groups stay out:", "Ces colonnes de groupes repliés restent dehors :", "Estas columnas de grupos plegados quedan fuera:"],
  ["What is folded away in a shut group goes too.", "Ce qui est replié dans un groupe y va aussi.", "Lo que está plegado en un grupo también va."],
  ["1 row stays out: it is a title or a total between the rows.", "1 ligne reste dehors : c’est un titre ou un total entre les lignes.", "1 fila queda fuera: es un título o un total entre las filas."],
  ["This hidden column stays out:", "Cette colonne masquée reste dehors :", "Esta columna oculta queda fuera:"], ["These hidden columns stay out:", "Ces colonnes masquées restent dehors :", "Estas columnas ocultas quedan fuera:"],
  ["The Total row stays out: it adds up rows that stay out.", "La ligne Total reste dehors : elle additionne des lignes qui restent dehors.", "La fila Total queda fuera: suma filas que quedan fuera."],
  ["The cells chosen, under their column names. All the rest stays out.", "Les cellules choisies, sous les noms de leurs colonnes. Tout le reste reste dehors.", "Las celdas elegidas, bajo los nombres de sus columnas. Todo lo demás queda fuera."],
  ["What is hidden or filtered out on the page is in the file too.", "Ce qui est masqué ou filtré sur la page est aussi dans le fichier.", "Lo que está oculto o filtrado en la página también está en el archivo."],
  ["What is hidden or filtered out on the page is printed too.", "Ce qui est masqué ou filtré sur la page est imprimé aussi.", "Lo que está oculto o filtrado en la página también se imprime."],
  ["A column worked out here is in the file as its figures:", "Une colonne calculée ici est dans le fichier avec ses chiffres :", "Una columna calculada aquí está en el archivo con sus cifras:"],
  ["The columns worked out here are in the file as their figures:", "Les colonnes calculées ici sont dans le fichier avec leurs chiffres :", "Las columnas calculadas aquí están en el archivo con sus cifras:"],
  ["Formulas are in the file as their results.", "Les formules sont dans le fichier avec leurs résultats.", "Las fórmulas están en el archivo con sus resultados."],
  ["Always the whole sheet, in its own order, so every formula reads the cells it names.", "Toujours la feuille entière, dans son ordre à elle : chaque formule lit ainsi les cellules qu’elle nomme.", "Siempre la hoja entera, en su propio orden, para que cada fórmula lea las celdas que nombra."],
  ["Every row and column of each tab, the hidden ones too; formulas as their results.", "Toutes les lignes et colonnes de chaque onglet, même masquées ; les formules avec leurs résultats.", "Todas las filas y columnas de cada pestaña, también las ocultas; las fórmulas con sus resultados."],
  ["Words that begin like a formula get an apostrophe, so they never run.", "Les mots qui commencent comme une formule reçoivent une apostrophe : ils ne sont ainsi jamais exécutés.", "Las palabras que empiezan como una fórmula reciben un apóstrofo, así nunca se ejecutan."],
  ["Plain text with commas, which nearly every program reads", "Du texte simple avec des virgules, que presque tous les programmes lisent", "Texto simple con comas, que casi todos los programas leen"],
  ["Every row on paper or as a PDF, the column names on each page", "Toutes les lignes sur papier ou en PDF, les noms des colonnes sur chaque page", "Todas las filas en papel o en PDF, los nombres de las columnas en cada página"]
], [
  [/^([\d,]+) of ([\d,]+) rows?, ([\d,]+) of ([\d,]+) columns?$/, ["$1 sur $2 lignes, $3 sur $4 colonnes", "$1 de $2 filas, $3 de $4 columnas"]],
  [/^([\d,]+) of ([\d,]+) rows?, ([\d,]+) columns?$/, ["$1 sur $2 lignes, $3 colonnes", "$1 de $2 filas, $3 columnas"]],
  [/^([\d,]+) rows?, ([\d,]+) of ([\d,]+) columns?$/, ["$1 lignes, $2 sur $3 colonnes", "$1 filas, $2 de $3 columnas"]],
  [/^([\d,]+) rows stay out: the search and the filters hide them\.$/, ["$1 lignes restent dehors : la recherche et les filtres les masquent.", "$1 filas quedan fuera: la búsqueda y los filtros las ocultan."]],
  [/^([\d,]+) rows in shut groups stay out\.$/, ["$1 lignes de groupes repliés restent dehors.", "$1 filas de grupos plegados quedan fuera."]],
  [/^([\d,]+) hidden rows stay out\.$/, ["$1 lignes masquées restent dehors.", "$1 filas ocultas quedan fuera."]],
  [/^([\d,]+) rows stay out: they are titles or totals between the rows\.$/, ["$1 lignes restent dehors : ce sont des titres ou des totaux entre les lignes.", "$1 filas quedan fuera: son títulos o totales entre las filas."]]
]);
