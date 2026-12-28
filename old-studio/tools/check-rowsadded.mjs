// Rows added to a source are never lost (step DW1, the point F590, decision 10121): a column the two files read as another kind (amounts and a word in the one, amounts alone in the other) follows the kind it has in the
// source, whichever file came first; every amount is there, and what cannot be counted is named with its count before it is added (`meet` and `unread` of templates/ingest.js). Answers worked out by hand. Run by tests/test_rowsadded.py.
//   node tools/check-rowsadded.mjs
import fs from "node:fs"; import path from "node:path"; import { execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url"; import { write as bookOf, put } from "./workbooks.mjs";
const HERE = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), src = (...p) => fs.readFileSync(path.join(HERE, ...p), "utf8"), J = JSON.stringify;
globalThis.window = globalThis; globalThis.PORTAL = { theme: JSON.parse(src("themes", "house.json")), SIGNS: JSON.parse(/PORTAL\.SIGNS = (\{[^;]*\});/.exec(src("templates", "shell.html"))[1]) };
["exact.js", "names.js", "filters.js", "profile.js", "ingest.js", "sources.js", "formula.js", "cells.js", "grid.js", "views/lib/widgets/ledger.js", "sheetface.js"].forEach((f) => new Function(src("templates", ...f.split("/")))());
new Function(execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", "canvas.js"], { cwd: HERE, encoding: "utf8", maxBuffer: 1 << 27 }))();
const P = globalThis.PORTAL, IN = P.ingest, S = P.sources, PG = IN.page, money = (v) => ({ v, s: "money" }), pct = (v) => ({ v, s: "pct" }), hour = (v) => ({ v, s: "hours" });
// a newer file is read by what the source has, as the app reads it (`tbMeet` of templates/shell/documents.js)
const asks = (d) => (d ? Object.assign({ figs: Object.fromEntries((d.sums || []).map((k) => [d.labels[k].toLowerCase(), (d.avg || []).includes(k) ? "avg" : "sum"])), names: S.names(d), bides: PG.bides(d) }, d.kinds ? { kinds: d.kinds } : null) : {});
const book = async (rows, old) => { const g = await IN.any("b.xlsx", bookOf({ sheets: [{ name: "S", cells: put({}, "A1", rows) }] }), asks(old)); g.data.source.whole = true; return PG.named(g.data, g.notes.grid) || g.data; };
const list = async (rows, old) => (await IN.any("l.csv", new TextEncoder().encode(rows.map((r) => r.map((t) => '"' + t + '"').join(",")).join("\n") + "\n"), asks(old))).data;
const col = (d, n) => d.cols.filter((k) => d.labels[k] === n), kind = (d, n) => { const k = col(d, n)[0]; return k === "month" ? "month" : (d.avg || []).includes(k) ? "avg" : d.sums.includes(k) ? "sum" : "dim"; };
const cells = (d, n) => { const k = col(d, n)[0], i = d.cols.indexOf(k); return d.rows.map((r) => (d.dims[k] ? d.dims[k][r[i]] : r[i])); }, told = (d, n) => { const j = (d.said || []).indexOf(col(d, n)[0]); return d.rows.map((r) => (j < 0 ? null : r[d.cols.length + j])).filter((t) => typeof t === "string"); };
const join = (old, nw) => { const al = PG.align(old, nw).data; return { d: PG.add(old, al), unread: PG.unread(old, al).map((x) => [x.label, x.kind, x.n, x.words]), turned: PG.meet(old, al).turned.length }; }, total = (l) => +l.reduce((t, v) => t + (v || 0), 0).toPrecision(12);
let bad = 0; const is = (name, got, want) => { const ok = J(got) === J(want); console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok ? "" : "\n          got  " + J(got).slice(0, 700) + "\n          want " + J(want).slice(0, 700))); if (!ok) bad++; };

// ---- 1. every way of writing a figure, a list or a workbook first, the words in the first file or in the second
const H = ["Shop", "Fee", "Sales"], WORDS = ["ask", "tbd"], as = (l) => [H, ...l.map((c, i) => ["s" + i, c, i + 1])];
const FORMS = {
  money: { book: [money(10.5), money(1234.5), money(-3), money(0), ""], list: ["$10.50", "$1,234.50", "-$3.00", "$0.00", ""], figs: [10.5, 1234.5, -3, 0, null], names: ["$10.50", "$1,234.50", "-$3.00", "$0.00", "Not given"] },
  "a per cent": { book: [pct(0.25), pct(0.125), pct(1), pct(-0.1), ""], list: ["25%", "12.5%", "100%", "-10%", ""], figs: [25, 12.5, 100, -10, null], names: ["25%", "12.5%", "100%", "-10%", "Not given"] },
  "plain figures": { book: [10.5, 1234.5, -3, 0, ""], list: ["10.5", "1234.5", "-3", "0", ""], figs: [10.5, 1234.5, -3, 0, null], names: ["10.5", "1234.5", "-3", "0", "Not given"] },
  hours: { book: [hour(0.3125), hour(0.5), hour(1.25), hour(0.25), ""], list: ["7:30", "12:00", "30:00", "6:00", ""], figs: [0.3125, 0.5, 1.25, 0.25, null], names: ["7:30", "12:00", "30:00", "6:00", "Not given"] } };
const read = { book, list };
for (const f of Object.keys(FORMS)) for (const a of ["list", "book"]) for (const b of ["book", "list"]) for (const first of [true, false]) {
  const X = FORMS[f], one = await read[a](as([...X[a], ...(first ? WORDS : [])])), two = await read[b](as([...X[b], ...(first ? [] : WORDS)]), one), k = kind(one, "Fee"), r = join(one, two), dim = k === "dim";
  is(f + ": a " + a + (first ? " with words, a " : ", a ") + b + (first ? "" : " with words") + " added (" + k + "): one column Fee, every amount in it", [col(r.d, "Fee").length, kind(r.d, "Fee"), cells(r.d, "Fee")],
    [1, k, dim ? [...X.names, ...(first ? WORDS : []), ...X.names, ...(first ? [] : WORDS)] : [...X.figs, ...X.figs, null, null]]);
  if (!dim) is("     and the words are kept in their cells and named with their count", [WORDS.every((w) => told(r.d, "Fee").includes(w)), r.unread], [true, [["Fee", "sum", 2, WORDS]]]);
  else is("     and nothing is left unread", r.unread, []);
}
// ---- 2. most of the cells the other kind: the column stays what it is, its key too, also as the sheet is read again
{ const many = Array.from({ length: 40 }, (x, i) => money(i + 1)), o = await list(as(["$10.50", "wait", "$7.00"])), r = join(o, await book(as(many), o)), again = await list(as(cells(r.d, "Fee")), r.d);
  is("three names, then forty amounts: names still, under the same key, and so in the next file", [kind(r.d, "Fee"), col(r.d, "Fee")[0] === col(o, "Fee")[0], r.d.kinds, kind(again, "Fee")], ["dim", true, { Fee: "dim" }, "dim"]); }
{ const o = await book(as([money(10.5), money(7)])), r = join(o, await list(as(["$1.00", "wait", "late", "none yet", "$2.50"]), o)); is("two amounts, then more words than amounts: added up still, 10.5 + 7 + 1 + 2.5", [kind(r.d, "Fee"), total(cells(r.d, "Fee")), r.unread], ["sum", 21, [["Fee", "sum", 3, ["wait", "late", "none yet"]]]]); }
// ---- 3. an averaged column, two currencies, a third file, a column renamed here
{ const R = ["Shop", "Rate", "Sales"], o = await list([R, ["a", "25%", 1], ["b", "75%", 2]]), r = join(o, await list([R, ["c", "open", 3], ["d", "50%", 4]], o)); is("an averaged column stays averaged", [kind(o, "Rate"), kind(r.d, "Rate"), cells(r.d, "Rate")], ["avg", "avg", [25, 75, null, 50]]); }
{ const o = await list(as(["\u20ac10.50", "\u20ac2.00"])), r = join(o, await book(as([money(10.5), "ask"]), o)); is("two currencies: each cell keeps its words, and nothing is added up (step RD1)", [cells(r.d, "Fee"), told(r.d, "Fee"), kind(r.d, "Fee")], [[null, null, null, null], ["\u20ac10.50", "\u20ac2.00", "$10.50", "ask"], "sum"]); }
{ const o = await list(as(["$10.50", "wait"])), a = join(o, await book(as([money(10.5)]), o)).d, b = join(a, await list(as(["$10.50", "$3.00"]), a)); is("a third file: the same column", [col(b.d, "Fee").length, cells(b.d, "Fee")], [1, ["$10.50", "wait", "$10.50", "$10.50", "$3.00"]]); }
{ const o = await list(as(["$10.50", "wait"])), k = col(o, "Fee")[0], q = Object.assign({}, o, { labels: Object.assign({}, o.labels, { [k]: "Price" }), names: { [k]: { from: "Fee", to: "Price" } } }), al = PG.align(q, await book(as([money(10.5)]), q)).data, d = PG.add(q, al); is("a column renamed here is met by the file's own name for it", [d.dims[k], d.cols.length], [["$10.50", "wait"], 3]); }
// ---- 4. a source kept from before that names a workbook's figures the older way (step KN1)
{ const o = await book(as([money(10.5), "ask"])), k = col(o, "Fee")[0], q = Object.assign({}, o, { dims: Object.assign({}, o.dims, { [k]: ["10.5", "ask"] }) }); delete q.face; is("named the older way there: so named here, one amount one name", cells(join(q, await book(as([money(10.5), money(7)]), q)).d, "Fee"), ["10.5", "ask", "10.5", "7"]); }
// what is aligned already, aligned again: no name changes (`pgMeet` does so once the kinds are settled)
{ const twice = async (o, n) => { const a = PG.align(o, n).data, b = PG.align(o, a).data; return J([a.dims, a.cols, a.rows, a.face]) === J([b.dims, b.cols, b.rows, b.face]); }, w = await book(as([money(10.5), money(1234.5), "ask"])), l = await list(as(["$10.50", "1234.5", "wait"])), q = Object.assign({}, w, { dims: Object.assign({}, w.dims, { [col(w, "Fee")[0]]: ["10.5", "1234.5", "ask"] }) }); delete q.face;
  is("a file aligned twice names nothing anew, for a workbook's source, a list's and one from before", [await twice(w, await list(as(["10.5", "$7.00", "x"]), w)), await twice(l, await book(as([money(10.5), money(7), "x"]), l)), await twice(q, await book(as([money(10.5), money(7), "x"]), q))], [true, true, true]); }
// ---- 5. days among words
{ const W = ["Shop", "When", "Sales"], days = [W, ["a", "2026-01-03", 1], ["b", "2026-02-03", 2]], some = [W, ["c", "soon", 4], ["d", "2026-03-03", 8], ["e", "later", 9]], o = await list(days), r = join(o, await list(some, o)), o2 = await list(some), r2 = join(o2, await list(days, o2));
  is("days here, days and words added: the day is counted in its month, the words are named", [col(r.d, "When").length, cells(r.d, "When"), told(r.d, "When"), r.unread], [1, ["2026-01", "2026-02", "", "2026-03", ""], ["soon", "later"], [["When", "month", 2, ["soon", "later"]]]]);
  is("words here, days added: one column, no row without its name", [col(r2.d, "When").length, cells(r2.d, "When").includes("Not given")], [1, false]); }
// ---- 6. nothing met as another kind: nothing of it is touched
{ const o = await list(as(["$10.50", "wait"])), al = PG.align(o, await book(as([money(7), "ask"]), o)).data, m = PG.meet(o, al); is("the same kind in both: the file as it was aligned, no column turned, no kind written", [m.data === al, m.turned, PG.add(o, al).kinds], [true, [], undefined]); }
{ const L = (n) => Array.from({ length: 20 }, (x, i) => (i < n ? "word " + i : "$" + i + ".00")), o = await list(as(L(0))), r = join(o, await list(as(L(1)), o)); is("one word among twenty, a column of figures in both: named too", [r.turned, r.unread], [0, [["Fee", "sum", 1, ["word 0"]]]]); }
// ---- 7. a source from before the mend: one heading twice, no row in both, is said; two columns that both hold something in a row are the person's own
{ const D = (rows) => ({ cols: ["d0", "d1", "m0", "m1"], dims: { d0: ["a", "b"], d1: ["$10.50", "Not given"] }, sums: ["m0", "m1"], labels: { d0: "Shop", d1: "Fee", m0: "Sales", m1: "Fee" }, month: "", rows }), saved = (d) => Object.assign({}, d, { labels: Object.assign({}, d.labels, { m1: "Fee 2" }) });
  const cut = D([[0, 0, 1, null], [1, 1, 2, 10.5]]), both = D([[0, 0, 1, 3], [1, 1, 2, 10.5]]), o = await list(as(["$10.50", "wait"])), r = join(o, await book(as([money(10.5)]), o)).d; is("a heading that stands twice is told, also after a Save; two columns of one's own and rows added now are not", [S.twins(cut), S.twins(saved(cut)), S.twins(both), S.twins(saved(both)), S.twins(r)], [["Fee"], ["Fee"], [], [], []]); }
// ---- 8. a kept sheet read again, as a Save does it (step R-Drawn-1, F502; decision 10220): a workbook's bare figure says the money it wears wherever its column holds two, and is never added to another's
{ const usd = { k: "cur", d: 2, cur: "USD" }, eur = { k: "cur", d: 2, cur: "EUR" }, keys = (d, g) => g[0].map((h) => col(d, h)[0] || ""), G = (l) => [H, ...l.map((t, i) => ["s" + i, t, String(i + 1)])];
  const csv = (rows, d) => IN.any("l.csv", new TextEncoder().encode(rows.map((r) => r.map((t) => '"' + t + '"').join(",")).join("\n") + "\n"), Object.assign({ old: d }, d.kinds ? { kinds: d.kinds } : null));
  const again = async (d, g, worn) => { const C = PG.coins(d, keys(d, g), g); return PG.align(d, (await csv(g.map((r, i) => (i ? r.map((t, j) => (C[j] ? PG.coined(t, worn(i, j), C[j]) : t)) : r)), d)).data, true).data; }, fee = (i, j) => (j === 1 ? usd : null);
  const o = await book(as([money(20), money(10.5)])), r = join(o, await list(as(["\u20ac30.00"]), o)).d, g = G(["20", "10.5", "\u20ac30.00"]), s = await again(r, g, (i, j) => (j === 1 && i < 3 ? usd : null));
  is("dollars, a euro added, then a Save: nothing added up, each cell its own sign, the same column", [cells(s, "Fee"), told(s, "Fee"), col(s, "Fee"), s.mixed && s.mixed[col(s, "Fee")[0]].u], [[null, null, null], ["$20.00", "$10.50", "\u20ac30.00"], col(o, "Fee"), ["$", "\u20ac"]]);
  is("a euro typed among a workbook's dollars: the same", told(await again(o, G(["20", "\u20ac7.00"]), fee), "Fee"), ["$20.00", "\u20ac7.00"]);
  const b = await book(as([money(20), money(10.5), { v: 30, s: "euro" }])); is("a workbook that holds both from the start keeps them as names, never a sum of 60.5", cells(await again(b, G(["20", "10.5", "30"]), (i, j) => (j === 1 ? (i < 3 ? usd : eur) : null)), "Fee"), ["$20.00", "$10.50", "\u20ac30.00"]);
  const one = await again(r, G(["20", "10.5", "12"]), (i, j) => (j === 1 && i < 3 ? usd : null)); is("the euro typed over with a figure: one currency again, added up: 20 + 10.5 + 12", [total(cells(one, "Fee")), one.mixed], [42.5, undefined]);
  is("one currency alone: the reader is handed the cells as they stand", PG.coins(o, keys(o, G(["20"])), G(["20", "$7.00"])), [null, null, null]);
  is("a form chosen by hand over a file's dollars only draws: the cells are dollars still", PG.coined("20", eur, PG.coins(o, keys(o, g), g)[1]), "$20.00");
  const plain = await list(as(["20", "10.5"])); is("plain figures with a form chosen by hand say no money", PG.coins(plain, keys(plain, g), g), [null, null, null]); }
if (bad) { console.log(bad + " failed"); process.exit(1); } console.log("Rows added: all checks passed");
