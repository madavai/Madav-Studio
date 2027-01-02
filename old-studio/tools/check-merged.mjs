// What is written in cells merged over several rows (step FF2, the point D102, decision 10198; its cases: docs/briefs/FF2-rules.md): it counts for each row it covers where its column holds names or days, and once where
// it holds figures; the sheet keeps it once, with its merges, and a formula reads a covered cell as empty. Each answer here was worked out beforehand, by hand. Run by tests/test_merged.py.
//   node tools/check-merged.mjs [<folder of another checkout>]     (the folder: the same check against that checkout's templates, to see it red before the step)
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url"; import { write as bookOf, put, day } from "./workbooks.mjs";
const HERE = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), ROOT = process.argv[2] || HERE, J = JSON.stringify;
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || said === undefined ? "" : "  (" + (typeof said === "string" ? said : J(said)) + ")")); if (!ok) bad++; };
const src = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), page = src("templates", "shell.html"), signs = JSON.parse(/PORTAL\.SIGNS = (\{[^;]*\});/.exec(page)[1]);
globalThis.window = globalThis; globalThis.PORTAL = { theme: JSON.parse(src("themes", "house.json")), SIGNS: signs };
["views/lib/widgets-ledger-figure-asked-once.js", "views/lib/widgets/ledger.js", "exact.js", "names-value-named-ordered.js", "names.js", "filters-filter-said-words.js", "filters.js", "profile-findings-facts-said.js", "profile.js", "ingest-file-plain-values.js", "ingest.js", "sources-columns-changes-headings.js", "sources.js", "canvas-model-rounding.js", "cells-table-rules.js", "formula.js", "cells-app-alone.js", "cells.js"].forEach((f) => new Function(src("templates", f))());
new Function(execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", "canvas.js"], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 }))();
const P = globalThis.PORTAL, IN = P.ingest, S = P.sources, X = P.cells, enc = (t) => new TextEncoder().encode(t);

const book = (rows, merges, more) => bookOf({ sheets: [Object.assign({ name: "Sheet1", cells: put({}, "A1", rows), merges }, more)] });
const read = async (rows, merges, map, more) => (await IN.any("v.xlsx", book(rows, merges, more), map));
const keyOf = (d, name) => d.cols.find((k) => d.labels[k] === name), at = (d, name) => d.cols.indexOf(keyOf(d, name));
const nameAt = (d, r, k) => (k === "month" ? r[d.cols.indexOf(k)] : d.dims[k][r[d.cols.indexOf(k)]]);
// a figure by a name, as a chart adds it up: "North 600, South 30"
const by = (d, dim, fig) => { const k = keyOf(d, dim), f = at(d, fig), m = new Map(); if (!k || (k !== "month" && !d.dims[k])) return dim + " is no name"; d.rows.forEach((r) => { const n = nameAt(d, r, k); m.set(n, (m.get(n) || 0) + (r[f] || 0)); }); return [...m].map((x) => x.join(" ")).join(", "); };
const sum = (d, fig) => (d.sums.indexOf(keyOf(d, fig)) < 0 ? "no figure" : d.rows.reduce((a, r) => a + (r[at(d, fig)] || 0), 0)), some = (d, fig) => d.rows.map((r) => r[at(d, fig)]).filter((v) => v != null).length;
// as the app keeps a workbook's sheet: its own cells beside the record (pgFormulasAll of templates/shell/documents.js)
const keep = (got) => { const g = got.notes.grid, d = got.data; d.typed = g.rows; d.sheet = { v: 2, n: g.n }; if (g.at.some((r, i) => r !== i)) d.sheet.at = g.at; if (g.mg) d.sheet.mg = g.mg; if (g.wr) d.sheet.wr = g.wr; if (g.nf) d.sheet.nf = g.nf; d.source.whole = true; if (g.head > 0) d.source.head = g.head; return d; };
// and as it is saved: its words as a text, its merges beside them (pgRetype), read under the keys it had
const saved = async (d, l, rows) => { const old = Object.assign({}, d); ["rows", "dims", "typed", "sheet"].forEach((k) => delete old[k]); const csv = (rows || d.typed).map((r) => r.map((t) => '"' + String(t).replace(/"/g, '""') + '"').join(",")).join("\n");
  return (await IN.retyped("v.csv", enc(csv), { old, head: S.headAt(d), mg: l === undefined ? { l: d.sheet.mg, at: d.sheet.at || null } : l, month: d.month ? d.labels[d.month] : undefined, kinds: d.kinds })).data; };

const LIST = [["Region", "Product", "Sales"], ["North", "Pens", 100], [null, "Ink", 200], [null, "Pads", 300], ["South", "Pens", 10], [null, "Ink", 20], ["East", "Pens", 1]], LM = ["A2:A4", "A5:A6"];
{
  const got = await read(LIST, LM), d = got.data;
  check(by(d, "Region", "Sales") === "North 600, South 30, East 1", "1: a chart by region says North 600, South 30, East 1, and no Not given", by(d, "Region", "Sales"));
  check(d.rows.filter((r) => nameAt(d, r, keyOf(d, "Region")) === "North").length === 3 && d.rows.length === 6, "1: a filter on North keeps three rows of six");
  const g = got.notes.grid; check(J(g.rows.map((r) => r[0])) === J(["Region", "North", "", "", "South", "", "East"]) && J(g.mg) === J([[1, 0, 3, 1], [4, 0, 2, 1]]), "1: the sheet holds each word once, with its merges", [g.rows.map((r) => r[0]), g.mg]);
  const parts = (await (async () => { IN.piece = 7; try { return await IN.any("v.xlsx", new Blob([book(LIST, LM)])); } finally { delete IN.piece; } })()); check(J(parts.data.rows) === J(d.rows) && J(parts.notes.grid.mg) === J(g.mg), "1: read in pieces of seven bytes it is the same");
  const k = keep(got), sh = X.sheet({ v: 2, rows: k.typed.map((r) => r.concat([""])), plain: 1, n: k.sheet.n, mg: k.sheet.mg }), ask = (t) => X.shows(X.act(sh, { k: "put", at: [1, 3], t }), 1, 3);
  check(ask("=COUNTA(A2:A7)") === "3" && ask('=SUMIF(A2:A7,"North",C2:C7)') === "100" && ask("=A3=\"\"") === "TRUE", "13: a formula reads a covered cell as empty, as the file's own program does", [ask("=COUNTA(A2:A7)"), ask('=SUMIF(A2:A7,"North",C2:C7)'), ask('=A3=""')]);
  const s1 = await saved(k); check(J(s1.rows) === J(d.rows) && J(s1.dims) === J(d.dims), "a Save says the same", by(s1, "Region", "Sales"));
  if (IN.page.over) {
    const got1 = await read([["Sales by region", null, null]].concat(LIST), ["A1:C1", "A3:A5", "A6:A7"]), t = keep(got1), L = []; IN.page.over(t, (l, c, l0) => L.push([l, c, l0])); check(J(L) === "[[3,0,2],[4,0,2],[6,0,5]]", "a table without merges is told which rows say North", L);
    const reg = (d) => S.columnOf(d, keyOf(d, "Region")).vals; check(J(reg(k)) === J(reg(t)) && J(reg(k)) === J(["North", null, null, "South", null, "East"]), "13: a formula that reads the column by its heading finds a covered cell empty, with a title over the list or none", [reg(k), reg(t)]);
  }
  const split = await saved(k, null); check(by(split, "Region", "Sales") === "North 100, Not given 520, South 10, East 1", "17: split here and saved, it counts for its first row alone", by(split, "Region", "Sales"));
  const typed = k.typed.slice(0, 3).concat([["", "Glue", "40"]], k.typed.slice(3)), s2 = await saved(k, { l: [[1, 0, 4, 1], [5, 0, 2, 1]], at: null }, typed); check(by(s2, "Region", "Sales") === "North 640, South 30, East 1", "16: a row put in inside a merge is North's too", by(s2, "Region", "Sales"));
}
{
  const d = (await read([["Region", "Product", "Sales", "Bonus"], ["North", "Pens", 100, 500], [null, "Ink", 200], [null, "Pads", 300], ["South", "Pens", 10, 20], [null, "Ink", 20]], ["A2:A4", "D2:D4", "A5:A6", "D5:D6"])).data;
  check(sum(d, "Bonus") === 520 && by(d, "Region", "Bonus") === "North 500, South 20" && some(d, "Bonus") === 2, "2: a figure merged over three rows is counted once, and no covered row has a nought", [sum(d, "Bonus"), by(d, "Region", "Bonus"), some(d, "Bonus")]);
}
{
  const rows = [["Date", "Shop", "Sales"], [{ v: day(2026, 1, 5), s: "day" }, "a", 1], [null, "b", 2], [null, "c", 3], [{ v: day(2026, 2, 9), s: "day" }, "a", 10], [null, "b", 20]], d = (await read(rows, ["A2:A4", "A5:A6"])).data;
  check(by(d, "Date", "Sales") === "2026-01 6, 2026-02 30" && J(d.rows.map((r) => r[S.saidAt(d, "month")])) === J([1, 1, 1, 2, 2].map((x) => (x === 1 ? day(2026, 1, 5) : day(2026, 2, 9)))), "3: a day merged over rows is the day of each", by(d, "Date", "Sales"));
  const e = (await read([["Shop", "Opened", "Closed", "Sales"], ["a", { v: day(2026, 1, 5), s: "day" }, { v: day(2026, 3, 1), s: "day" }, 1], ["b", { v: day(2026, 1, 6), s: "day" }, null, 2]], ["C2:C3"])).data; check(by(e, "Closed", "Sales") === "2026-03 3", "3: a second date too", by(e, "Closed", "Sales"));
}
{
  const d = (await read([["Region", "Product", "Bonus"], ["North", "Pens", 500], [null, "Ink", null], [null, "Pads", null]], ["A2:A4", "C2:C4"])).data; check(J(d.rows.map((r) => [nameAt(d, r, keyOf(d, "Product")), r[at(d, "Bonus")]])) === J([["Pens", 500], ["Ink", null], ["Pads", null]]), "2: by a name of its own rows a merged figure stands on the first: Pens 500, Ink and Pads nothing", d.rows);
  const e = (await read([["Store no.", "Product", "Sales"], [12, "Pens", 100], [null, "Ink", 200], [null, "Pads", 300], [14, "Pens", 1]], ["A2:A4"])).data; check(by(e, "Store no.", "Sales") === "12 600, 14 1", "5: a number that names a thing, store 12 over three rows, counts for each", by(e, "Store no.", "Sales"));
}
{ const d = (await read([["Region", "Product", "Sales"], ["North", "Pens", 100], [null, "Ink", 200], [null, "Pads", 300]], ["A2:A3"])).data; check(by(d, "Region", "Sales") === "North 300, Not given 300", "4: an empty region with no merge over it stays Not given", by(d, "Region", "Sales")); }
{
  const rows = [["Year", "Shop", "Sales"], [2025, "a", 1], [null, "b", 2], [2026, "a", 10], [null, "b", 20]], M = ["A2:A3", "A4:A5"], got = await read(rows, M), k = keep(got), Y = keyOf(k, "Year");
  check(by(k, "Year", "Sales") === "2025 3, 2026 30", "5: a year is a name: it counts for each", by(k, "Year", "Sales"));
  const a = IN.page.rekind(k, { [Y]: "sum" }), told = (await read(rows, M, { kinds: { Year: "sum" } })).data; check(sum(a, "Year") === 4051 && some(a, "Year") === 2 && sum(told, "Year") === 4051, "5: called a figure, by Column kinds or as it is brought in, once", [sum(a, "Year"), sum(told, "Year")]);
  const b = IN.page.rekind(a, { [keyOf(a, "Year")]: "dim" }); check(by(b, "Year", "Sales") === "2025 3, 2026 30" && J(b.typed) === J(k.typed), "5: called a name again, for each, and its sheet is untouched", by(b, "Year", "Sales"));
  const q = keep(await read([["Shop", "Units", "Sales"], ["a", 7, 1], ["b", null, 2], ["c", 3, 4]], ["B2:B3"])), c = IN.page.rekind(q, { [keyOf(q, "Units")]: "dim" }); check(sum(q, "Units") === 10 && by(c, "Units", "Sales") === "7 3, 3 4", "5: a figure called a name counts for each", by(c, "Units", "Sales"));
}
{ const d = (await read([["Region", "Product", "Kind", "Sales"], ["North", "Pens", null, 1], ["South", "Ink", "x", 2]], ["B2:C2"])).data; check(by(d, "Product", "Sales") === "Pens 1, Ink 2" && by(d, "Kind", "Sales") === "Not given 1, x 2", "6: merged across columns alone, the word stands in its first column", [by(d, "Product", "Sales"), by(d, "Kind", "Sales")]); }
{ const d = (await read([["Region", "Product", "Shop", "Sales"], ["North", null, "a", 1], [null, null, "b", 2], ["South", "Ink", "c", 4]], ["A2:B3"])).data; check(by(d, "Region", "Sales") === "North 3, South 4" && by(d, "Product", "Sales") === "Not given 3, Ink 4", "7: merged over rows and columns, for each of its rows, in its first column", [by(d, "Region", "Sales"), by(d, "Product", "Sales")]); }
{
  const got = await read([["Sales by region", null, null], ["Region", "Product", "Sales"], ["North", "Pens", 100], [null, "Ink", 200]], ["A1:C1", "A3:A4"]), d = got.data; check(by(d, "Region", "Sales") === "North 300" && J(got.notes.grid.mg) === J([[0, 0, 1, 3], [2, 0, 2, 1]]), "8: a title merged over the list is no row's, and stands over it in the sheet", [by(d, "Region", "Sales"), got.notes.grid.mg]);
  const e = (await read([["Region", "Product", "Sales"], [null, "name", "kg"], ["North", "Pens", 100], ["South", "Ink", 200]], ["A1:A2"])).data; check(e.dims[keyOf(e, "Region")].indexOf("Region") < 0, "8: a heading merged down onto the rows is no row's region", e.dims[keyOf(e, "Region")]);
}
{ const got = await read(LIST, ["A2:A4", "A5:A6", "A7:A40"]), d = got.data; check(d.rows.length === 6 && J(got.notes.grid.mg) === J([[1, 0, 3, 1], [4, 0, 2, 1]]) && by(d, "Region", "Sales") === "North 600, South 30, East 1", "9: a merge that reaches past the last row makes none", [d.rows.length, got.notes.grid.mg]);
  const e = (await read([["Region", "Product", "Sales"], ["North", "Pens", 100], [null, null, null], [null, "Pads", 300], ["East", "Pens", 1]], ["A2:A4"])).data; check(e.rows.length === 3 && by(e, "Region", "Sales") === "North 400, East 1", "9: nor does a row that holds nothing under it", by(e, "Region", "Sales")); }
{ const d = (await read([["Region", "Product", "Sales"], ["North", "Pens", 100], ["South", "Ink", 200], ["Total", "Pens", 100], [null, "Ink", 200]], ["A4:A5"])).data; check(sum(d, "Sales") === 300 && d.rows.length === 2, "10: under a merged Total every row is a total, and none is counted", [sum(d, "Sales"), d.rows.length]); }
{ const d = (await read([["Region", "Product", "Note"], ["North", "Pens", "x"], ["Total", null, 3], ["South", "Ink", "y"], [null, "Pads", null]], ["A4:A5"])).data; check(d.rows.length === 3, "11: the last row with one cell of its own under a merged region is a row, never a note", d.rows.length); }
{
  const rows = [["Region", "Product", "Sales"], ["North", "Pens", 100], ["Old", "Ink", 200], [null, "Pads", 300], ["East", "Pens", 1]], got = await read(rows, ["A2:A4"]); check(by(got.data, "Region", "Sales") === "North 100, Old 200, Not given 300, East 1" && !got.notes.grid.mg && got.notes.grid.rows[2][0] === "Old", "12: a merge over a cell that holds something of its own is not taken, and nothing is hidden", [by(got.data, "Region", "Sales"), got.notes.grid.mg]);
  const f = await read([["Region", "Product", "Sales"], ["North", "Pens", 100], [{ f: "1/0", v: "#DIV/0!", t: "e" }, "Ink", 200]], ["A2:A3"]); check(!f.notes.grid.mg, "12: nor one over a formula");
}
{
  const M12 = ["Jan", "Feb", "Mar"], got = await read([["Year", "Region", "Product"].concat(M12), [2025, "North", "Pens", 1, 2, 3], [null, null, "Ink", 4, 5, 6], [2026, "South", "Pens", 10, 20, 30], [null, null, "Ink", 40, 50, 60]], ["A2:A3", "A4:A5", "B2:B3", "B4:B5"]), d = got.data, v = d.labels[d.sums[0]];
  check(by(d, "Region", v) === "North 21, South 210" && d.rows.every((r) => /^202[56]-0[123]$/.test(r[d.cols.indexOf("month")])) && by(d, "Month", v).indexOf("2026-01 50") >= 0, "months across: a merged region and a merged year count for each row", [by(d, "Region", v), by(d, "Month", v)]);
}
{
  const html = (body) => enc("<html><body><table>" + body + "</table></body></html>"), of = async (b) => (await IN.sheets("p.html", b))[0].data;
  const d = await of(html("<tr><th>Region</th><th>Product</th><th>Sales</th><th>Bonus</th></tr><tr><td rowspan=3>North</td><td>Pens</td><td>100</td><td rowspan='3'>500</td></tr><tr><td>Ink</td><td>200</td></tr><tr><td>Pads</td><td>300</td></tr><tr><td rowspan=\"2\">South</td><td>Pens</td><td>10</td><td>5</td></tr><tr><td>Ink</td><td>20</td><td>5</td></tr><tr><td>East</td><td>Pens</td><td>1</td><td></td></tr>"));
  check(by(d, "Region", "Sales") === "North 600, South 30, East 1" && sum(d, "Bonus") === 510 && by(d, "Product", "Sales") === "Pens 111, Ink 220, Pads 300", "20: a page's rowspan: each cell in its own column, the word for each row, the figure once", [by(d, "Region", "Sales"), sum(d, "Bonus")]);
  const e = await of(html("<tr><th colspan=3>Sales by region</th></tr><tr><th>Region</th><th>Product</th><th>Sales</th></tr><tr><td colspan=2>North</td><td>5</td></tr><tr><td>South</td><td>Ink</td><td>7</td></tr>")); check(sum(e, "Sales") === 12, "20: a page's colspan leaves the cells after it in their columns", e.cols.map((k) => e.labels[k]));
  const two = await IN.sheets("p.html", enc("<table><tr><th>Shop</th><th>Units</th></tr><tr><td rowspan=9>a</td><td>1</td></tr><tr><td>2</td></tr></table><h2>Other</h2><table><tr><th>Town</th><th>Cost</th></tr><tr><td>Rome</td><td>3</td></tr><tr><td>Oslo</td><td>4</td></tr></table>")); check(two.map((o) => by(o.data, o.data.labels[o.data.cols[0]], o.data.labels[o.data.sums[0]])).sort().join(" / ") === "Rome 3, Oslo 4 / a 3", "20: it never reaches out of its table", two.map((o) => o.data.labels));
}
{      // names of which two are missing (step FF1) over merged regions: the names found, the word for each row, a title over them, and a newer file over a source whose names were a row of the list
  const A = [["Region", null, null, null], ["North", "A", 1, 500], [null, "B", 2, null], [null, "C", 3, null], ["South", "A", 4, 20], [null, "B", 5, null]], AM = ["A2:A4", "A5:A6", "D2:D4", "D5:D6"], a = await read(A, AM), t = await read([["Sales by region", null, null, null]].concat(A), ["A1:D1", "A3:A5", "A6:A7", "D3:D5", "D6:D7"]);
  check([a, t].every((g) => by(g.data, "Region", "Column 3") === "North 6, South 9" && sum(g.data, "Column 4") === 520) && a.notes.names.at === 0 && t.notes.names.at === 1, "FF1 and FF2: two names missing over merged regions, a merged title over them: North 6, South 9, the merged figure once", [by(a.data, "Region", "Column 3"), by(t.data, "Region", "Column 3")]);
  const old = (await read(A, AM, { head: 1 })).data, nw = await read(A.concat([["West", "A", 7, 1]]), AM, { bides: IN.page.bides(old), line: old.source.line }), al = IN.page.align(old, nw.data, false, nw.notes);
  check(old.rows.length === 4 && nw.notes.names && al.gone.length === 0 && J(al.data.cols) === J(old.cols) && by(al.data, "Region", "Column 3") === "North 6, South 9, West 7", "FF1 and FF2: a source read by its first row meets its next file: the row is back, each region whole, every column under its key", [old.rows.length, al.gone, by(al.data, "Region", "Column 3")]);
}
// ---- the sheet of a data source (PORTAL.cells with the reader's words and merges, `namesIn` as PORTAL.sheetface says it: Bonus holds figures)
{
  const G = src("templates", "grid-pasted-text-split.js") + src("templates", "grid.js"); globalThis.document = globalThis.document || { createElement: () => ({ style: {}, setAttribute() {}, appendChild() {} }), createElementNS: () => ({ setAttribute() {}, appendChild() {} }) }; try { new Function(G)(); } catch (e) { console.log("  (grid.js: " + e.message + ")"); }
  const T = [["Region", "Product", "Sales", "Bonus"], ["North", "Pens", "100", "500"], ["", "Ink", "200", ""], ["", "Pads", "300", ""], ["South", "Pens", "10", "20"], ["", "Ink", "20", ""], ["East", "Pens", "1", "5"]], MG = [[1, 0, 3, 1], [4, 0, 2, 1], [1, 3, 3, 1], [4, 3, 2, 1]];
  const mk = (rows, mg) => { const s = X.sheet({ v: 2, rows, plain: 1, n: rows.length, mg, own: "abcd1234" }); return X.namesIn ? X.namesIn(s, { 0: false, 1: false, 2: true, 3: true }) : s; }, s = mk(T, MG);
  const all = (z) => Array.from({ length: X.rows(z) }, (x, r) => Array.from({ length: X.cols(z) }, (y, c) => X.shows(z, r, c)).join("|")).join(" / "), rows = (st) => X.order(s, Object.assign({ head: 1 }, st), {});
  check(J(rows({ fl: [{ c: 0, k: "v", v: ["North"] }] })) === "[1,2,3]", "14: a filter on North keeps its three rows on the sheet", rows({ fl: [{ c: 0, k: "v", v: ["North"] }] }));
  check(J(rows({ fl: [{ c: 3, k: "gt", a: 100 }] })) === "[1]", "14: a filter on a merged figure keeps its first row alone, as a chart counts it", rows({ fl: [{ c: 3, k: "gt", a: 100 }] }));
  check(J(X.offer(s, 0, "text", true).list) === J([["North", 3], ["South", 2], ["East", 1]]), "14: and its list says North 3, South 2, East 1", X.offer(s, 0, "text", true).list);
  const p = X.picked(s, rows({ fl: [{ c: 1, k: "v", v: ["Ink"] }] })); check(all(p) === "Region|Product|Sales|Bonus / North|Ink|200| / South|Ink|20|", "14: narrowed, the merged cells come apart, each row with its word, a figure on its first row", all(p));
  const up = X.lineup(X.looks(s, "kept") || s, [{ c: 1 }]); check(Array.isArray(up) && all(X.picked(s, up.filter((r) => r))).startsWith("Region|Product|Sales|Bonus / North|Ink|200| / South|Ink|20|"), "14: sorted to look at, too", up);
  check(/not sorted/.test(X.why(s, { k: "sort", by: [{ c: 2 }], head: 1 })) && X.act(s, { k: "sort", by: [{ c: 2 }], head: 1 }) === s, "15: a sort that moves the rows is refused in words");
  if (X.aparts) {      // the way on: one act takes the merged cells apart, each row with its word and a figure on its first alone, and sorts
    const by1 = { k: "sort", by: [{ c: 2 }], head: 1 }, w = X.act(s, { k: "look", box: { r0: 1, r1: 1, c0: 0, c1: 0 }, f: { b: 1 } }), so = X.act(w, Object.assign({ apart: 1 }, by1)), gone = "Region|Product|Sales|Bonus / East|Pens|1|5 / South|Pens|10|20 / South|Ink|20| / North|Pens|100|500 / North|Ink|200| / North|Pads|300|";
    check(X.aparts(s, by1) && X.why(s, Object.assign({ apart: 1 }, by1)) === "" && all(so) === gone && !X.merges(so).length && all(s).startsWith("Region|Product|Sales|Bonus / North|Pens"), "15: taken apart and sorted in one act, each row with its word, a figure on its first row", all(so));
    check((X.cell(so, 4, 0).f || {}).b === 1 && (X.cell(so, 6, 0).f || {}).b === 1 && !(X.cell(so, 2, 0).f || {}).b, "15: each of its rows wears what the merged cell wore", [1,2,3,4,5,6].map((r) => (X.cell(so, r, 0) || {}).f));
    const gr = X.act(s, { k: "group", by: 0, head: 1, apart: 1 }); check(X.aparts(s, { k: "group", by: 0, head: 1 }) && X.values(gr).gb && all(gr).split(" / ").slice(1).map((r) => r.split("|")[0]).join() === "East,North,North,North,South,South", "15: rows are grouped by a merged column in the same way", all(gr));
    const tw = mk([["Region", "Product", "Sales"], ["North", "Pens", "1"], ["", "Pens", "1"], ["South", "Pens", "1"], ["", "Ink", "2"]], [[1, 0, 2, 1], [3, 0, 2, 1]]), on = { k: "once", cols: [0, 1, 2], head: 1, apart: 1 }, ah = X.ahead(tw, on); ah.more(1e9);
    check(ah.sum().n === 1 && all(X.act(tw, on)) === "Region|Product|Sales / North|Pens|1 / South|Pens|1 / South|Ink|2", "15: of two rows the same under one merged word one goes; the same product of another region stays", [ah.sum().n, all(X.act(tw, on))]);
    const ti = mk([["Sales by region", "", "", ""]].concat(T), [[0, 0, 1, 4]].concat(MG.map((q) => [q[0] + 1].concat(q.slice(1))))), low = X.why(ti, Object.assign({ apart: 1 }, by1)); check(!X.aparts(X.sheet({ rows: T, mg: MG, plain: 1 }), by1) && X.act(X.sheet({ rows: T, mg: MG, plain: 1 }), Object.assign({ apart: 1 }, by1)) !== null && /not sorted/.test(X.why(X.sheet({ rows: T, mg: MG, plain: 1 }), Object.assign({ apart: 1 }, by1))), "15: a page's own table is not taken apart: it says so as before", low);
    const N = 90000, bigR = [["Region", "Sales"]], bigM = []; for (let i = 0; i < N; i++) { bigR.push([i % 3 ? "" : "R" + (i % 41), String((i * 7919) % 99991)]); if (!(i % 3)) bigM.push([i + 1, 0, 3, 1]); }
    const big = mk(bigR, bigM), t0 = Date.now(), bs = X.act(big, { k: "sort", by: [{ c: 1 }], head: 1, apart: 1 }), ms = Date.now() - t0; check(!X.merges(bs).length && X.shows(bs, 1, 1) === "0" && Array.from({ length: 50 }, (x, r) => X.shows(bs, r + 1, 0)).every(Boolean) && X.visits() < 4e7, "22: 30,000 merged cells taken apart and 90,000 rows sorted (" + ms + " ms)", X.visits());
  }
  const f = X.act(s, { k: "filter", c: 1, head: 1, f: { k: "v", v: ["Ink"] } }); check(X.why(s, { k: "filter", c: 1, head: 1, f: { k: "v", v: ["Ink"] } }) === "" && J(X.plan(f).rows) === "[2,5]", "15: a filter in Edit leaves the other rows out", X.plan(f) && X.plan(f).rows);
  const i1 = X.act(s, { k: "insert", what: "row", at: 2, n: 1 }), d1 = X.act(s, { k: "delete", what: "row", from: 1, to: 1 }); check(J(X.merges(i1)[0]) === "[1,0,4,1]" && J(X.merges(d1)[0]) === "[1,0,2,1]" && X.shows(d1, 1, 0) === "North", "16: a row put in makes the merge longer, its first row taken out hands the word on", [X.merges(i1)[0], X.merges(d1)[0], X.shows(d1, 1, 0)]);
  // a title merged over every column, as most reports have it: what is done to one column reaches that one alone
  const t = mk([["Sales by region", "", "", ""]].concat(T), [[0, 0, 1, 4]].concat(MG.map((q) => [q[0] + 1].concat(q.slice(1))))), C = { r0: 0, r1: 7, c0: 2, c1: 2 };
  const nf = X.act(t, { k: "nf", box: C, nf: { k: "cur", cur: "EUR" } }), wipe = X.act(t, { k: "clear", box: C, what: "words" }), hid = X.act(t, { k: "hide", what: "col", box: C }), cp = X.act(X.act(t, { k: "insert", what: "col", at: 4, n: 2 }), { k: "carry", copy: 1, from: C, to: { r0: 0, c0: 5 } });
  check(!(X.cell(nf, 2, 3) || {}).nf && !!X.cell(nf, 2, 2).nf, "a title over all columns: money put on one column is that column's alone"); check(all(wipe) === all(t).replace(/\|(Sales|\d+)\|/g, "||"), "a title over all columns: one column cleared takes no other's cells", all(wipe));
  check(J(X.columns(hid)) === "[0,1,3]", "a title over all columns: one column is hidden", X.columns(hid)); check(X.shows(cp, 2, 5) === "100" && X.shows(cp, 2, 6) === "" && X.shows(cp, 0, 5) === "", "a title over all columns: one column is copied", all(cp));
  const mv = X.act(t, { k: "move", what: "col", from: 3, to: 3, at: 1 }); check(X.shows(mv, 1, 1) === "Bonus" && J(X.merges(mv)[0]) === "[0,0,1,4]" && X.shows(mv, 0, 0) === "Sales by region", "a title over all columns: one column is moved under it", [all(mv), X.merges(mv)[0]]);
  const co = t.co.slice(), lk = X.laid(t, { order: [co[3], co[0], co[1], co[2]] }), un = X.laid(lk, { order: co }); check(X.shows(lk, 0, 1) === "Sales by region" && J(X.merges(un)) === J(X.merges(t)) && X.shows(lk, 1, 0) === "Bonus" && X.shows(lk, 2, 1) === "North", "looked at in another order the title keeps its words, and put back its merge is whole", [all(lk), X.merges(un)]);
  const hd = X.namesIn ? X.namesIn(mk([["Sales by region", "", "", ""]].concat(T), [[0, 0, 1, 4], [1, 0, 2, 1]]), { 0: false, 3: true }, 1) : t; check(!X.saysAt || X.saysAt(hd, 2, 0) === null, "8: a heading merged down onto the rows, under a title, is no row's word on the sheet either", X.saysAt && [X.saysAt(hd, 2, 0), hd.mh, X.merges(hd)]);
  const j = X.joins(s, [0, 1, 2, 3, 4, 5, 6], [0, 1, 2, 3]), k = X.joins(s, [0, 2, 5], [0, 1, 2, 3]), a = X.joins(s, [0, 1, 2, 3, 4, 5, 6], [0, 1, 2, 3], true);
  check(J(j.merges) === J(X.merges(s)) && !j.words.length && !k.merges.length && J(k.words) === "[[1,0,1,0],[2,0,4,0]]" && a.words.length === 3, "21: whole rows leave merged, others with their word on each row, a text always so", [j, k, a]);
  // a table of a slide, which is no data source's, is as it was
  const b = X.sheet({ rows: T, mg: MG, plain: 1 }); check(/not filtered/.test(X.why(b, { k: "filter", c: 0, head: 1, f: { k: "v", v: ["North"] } })) && X.hasOwnProperty("saysAt") && J(X.framed(b, { r0: 2, r1: 2, c0: 0, c1: 0 })[0]) === J({ r0: 1, r1: 3, c0: 0, c1: 0 }), "a page's own table filters and frames its merged cells as before");
}
{
  const n = 250000, rows = [["Region", "Product", "Sales"]], m = []; for (let i = 0; i < n; i++) rows.push([i % 3 ? null : "R" + (i / 3) % 40, "p" + i % 7, 1]); for (let i = 0; i < n - 2; i += 3) m.push("A" + (i + 2) + ":A" + (i + 4));
  const b = book(rows, m), t0 = Date.now(), d = (await IN.any("v.xlsx", b)).data, t1 = Date.now() - t0, plain = book(rows, []), t2 = Date.now(); await IN.any("v.xlsx", plain); const t3 = Date.now() - t2;
  check(d.rows.length === n && d.dims[keyOf(d, "Region")].filter((x) => x === "Not given").length === 0, "22: 250,000 rows with 83,333 merges: no row without its region (" + t1 + " ms, " + t3 + " without merges)", d.dims[keyOf(d, "Region")].slice(-3));
}
console.log(bad ? bad + " failed" : "all right"); process.exit(bad ? 1 : 0);
