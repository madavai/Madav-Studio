// A table on a dashboard as on a slide (plan step U3b): node tools/check-tables.mjs
// The rules of templates/views/lib/widgets/tables.js (PORTAL.tables) are pure: no page, no screen. Read here beside the canvas's own
// table rule (PORTAL.canvas.obj, which cleans a table), with nothing of a browser, they must say how many rows and columns a drawn place
// holds (a click: three by three; at most 60 by 12, saying so), and carry a dashboard tile's table to the canvas it is typed on in place
// and back as one value: whole, whatever it holds.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const parts = (dir) => read(path.join(dir, "parts.txt")).split("\n").map((l) => l.trim()).filter((l) => l && !l.startsWith("#")).map((n) => read(path.join(dir, n))).join("\n");
const SRC = read("templates/views/lib/widgets/tables.js");
const G = { PORTAL: {} }; G.window = G; G.self = G;
new Function("PORTAL", "window", "self", read("templates/canvas-model-rounding.js") + read("templates/cells-table-rules.js") + read("templates/cells-app-alone.js") + parts("templates/canvas"))(G.PORTAL, G, G);
new Function("PORTAL", SRC)(G.PORTAL);
const K = G.PORTAL.tables, C = G.PORTAL.canvas, J = JSON.stringify;
check(!/\b(document|window|localStorage|querySelector|addEventListener)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the part names no page, no screen and no store: values only");

// a drawn place to a table
const LIM = { rows: 60, cols: 12 }, IN = { row: 0.34, col: 1.25 }, PX = { row: 38, col: 118 };
check(J(K.NEW) === J([3, 3]) && J(K.drawn(null, IN, LIM)) === J({ rows: 3, cols: 3, over: false }) && J(K.drawn({ w: 0, h: 0 }, IN, LIM)) === J({ rows: 3, cols: 3, over: false }), "placed by a click: three by three");
check(J(K.drawn({ w: 5, h: 1.7 }, IN, LIM)) === J({ rows: 5, cols: 4, over: false }), "drawn on a slide: as many rows and columns as its place holds (5 in by 1.7 in: 5 rows, 4 columns)", J(K.drawn({ w: 5, h: 1.7 }, IN, LIM)));
check(J(K.drawn({ w: 590, h: 190 }, PX, LIM)) === J({ rows: 5, cols: 5, over: false }), "drawn on a dashboard, in its pixels: the same rule (590 by 190 px: 5 rows, 5 columns)", J(K.drawn({ w: 590, h: 190 }, PX, LIM)));
check(J(K.drawn({ w: 0.2, h: 0.05 }, IN, LIM)) === J({ rows: 1, cols: 1, over: false }), "a place smaller than a cell: one row and one column");
check(J(K.drawn({ w: 30, h: 40 }, IN, LIM)) === J({ rows: 60, cols: 12, over: true }), "a place larger than a table holds: 60 rows and 12 columns, and it says what is beyond was left out");
check(J(K.drawn({ w: 5, h: 1.7 }, IN, { rows: 4, cols: 3 })) === J({ rows: 4, cols: 3, over: true }) && J(K.drawn(null, IN, { rows: 2, cols: 2 })) === J({ rows: 2, cols: 2, over: false }), "the limits given are the limits");

// a dashboard tile's table and the canvas's table as one value
const tb = C.obj({ k: "table", x: 0.5, y: 0.6, w: 6, h: 1.4, head: 1, fr: 1, fl: [{ c: 0, k: "v", v: ["East"] }], st: "lines", fzr: 1,
  rows: [[{ t: "Region" }, { t: "Plan" }], [{ t: "East" }, { t: "10", r: "v" }], [{ t: "West" }, { t: "=B2*2", fm: "=B2*2", r: "v" }], [{ t: "North" }, { t: "30", r: "v", nf: { k: "cur" } }]] }, "slide");
const q = K.inPlace(tb);
check(!!tb && !!q && q.x === 0 && q.y === 0 && !("hide" in q) && q.w === tb.w && q.h === tb.h && J(q.rows) === J(tb.rows) && q.fr === 1 && J(q.fl) === J(tb.fl) && q.st === tb.st && q.fzr === 1 && q.id === tb.id, "typed in place: at the canvas's corner, every value as kept (its cells, formulas, formats, filters, look and tools)", J(q));
check(K.same(K.kept(q, tb), tb), "kept(inPlace(tb), tb) is tb, whole (round trip)");
const hid = Object.assign(JSON.parse(J(tb)), { hide: 1, x: 1, y: 2 });
check(K.same(K.kept(K.inPlace(hid), hid), hid) && !("hide" in K.inPlace(hid)), "a table the tile kept hidden and placed elsewhere comes back as it was kept, shown while it is typed");
const q2 = JSON.parse(J(q)); q2.rows[1][0].t = "South"; q2.rows.push([{ t: "Total" }, { t: "" }]); q2.x = 3; q2.y = 2;
const back = K.kept(q2, tb);
check(back.rows[1][0].t === "South" && back.rows.length === 5 && back.x === tb.x && back.y === tb.y && !K.same(back, tb), "what is typed in place is what the tile keeps; its place on the tile's canvas stays the tile's");
const fresh = K.kept(K.inPlace(tb));
check(fresh.x === 0.5 && fresh.y === 0.6, "a table made for a tile stands where a tile's table stands");
check(C.obj(K.kept(q2, tb), "slide") !== null && K.same(C.obj(K.kept(q, tb), "slide"), C.obj(tb, "slide")), "what comes back is a table the canvas's own rule keeps as it is");
check(K.inPlace(null) === null && K.inPlace({ k: "text" }) === null && K.kept({ k: "chart" }, tb) === null, "anything but a table is refused");
const before = J(tb); K.kept(K.inPlace(tb), tb); check(J(tb) === before, "nothing given is changed: a new value each time");

// ---- every table capability of a slide on a dashboard (plan step U3c): which actions a place offers, a linked chart as values
// step AF-E1 (the audit's finding F3, row 13; the owner's observation 326): ONE list of a table's actions, no place handed in; the
// second allowance table (`OWN`, `TILE`, `cards`) is deleted; its filters as the page's by one rule for a tile and a slide's table
const SL = K.actions();
check(J(SL) === J(["lchart", "chart", "sheet", "dup", "del", "fd"]) && J(K.actions("dash")) === J(SL) && J(K.actions("slide")) === J(SL), "AF-E1: a table has one list of actions, the same on a slide and on a dashboard's tile", J(SL));
check(K.has("lchart") && K.has("dup") && K.has("sheet") && K.has("chart") && K.has("del") && K.has("fd") && K.has("nothing") === false, "AF-E1: Make a linked chart, Make it a chart, a spreadsheet's table, Duplicate, Delete and its filters as the page's; an unknown action is offered nowhere");
check(typeof K.cards === "undefined" && !/\bOWN\b|\bTILE\b|function where\(/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "AF-E1: no second allowance table: `OWN`, `TILE` and `cards` are gone from the rule");
{
  const tb = { k: "table", head: 1, rows: [[{ t: "Country" }, { t: " coe " }, { t: "Month" }, { t: "Amount" }], [{ t: "FR" }, { t: "A" }, { t: "Jan" }, { t: "1" }]] };
  const dims = [{ key: "country", label: "country" }, { key: "coe", label: "CoE" }, { key: "month", label: "Month" }, { key: "fn", label: "Function" }];
  const f1 = K.tofilt(tb, [{ c: 0, k: "v", v: ["FR", "De"] }, { c: 3, k: "n", a: 1 }], dims), f0 = K.tofilt(tb, [], dims);
  check(J(f1) === J([{ dim: "country", want: ["fr", "de"], vals: ["FR", "De"] }, { dim: "coe", want: null, vals: null }]) && J(f0.map((x) => x.vals)) === J([null, null]) && !f1.some((x) => x.dim === "month" || x.dim === "fn"),
    "AF-E1: a column whose heading names a grouping (any capitals) sets that grouping's filter to the values kept; no filter of values takes it off; never the months, never a grouping the table does not name", J(f1));
  check(J(K.tofilt(Object.assign({}, tb, { head: 0 }), [{ c: 0, k: "v", v: ["FR"] }], dims)) === "[]" && J(K.tofilt(null, null, null)) === "[]" && J(K.tofilt(tb, [{ c: 0, k: "v", v: ["FR"] }], [{ key: "x", label: "" }])) === "[]", "AF-E1: a table without a heading row, nothing given, a grouping without a name: nothing is filtered");
}
check(J(K.link({ tb: "k123", lf: "pie", lt: "  Cost   by region ", c1: "brand", x: 1 })) === J({ tb: "k123", lf: "pie", lt: "Cost by region", c1: "brand" }) && K.link({ tb: "<b>" }) === null && K.link(null) === null && J(K.link({ tb: "k1", lf: "columns", c1: "red;" })) === J({ tb: "k1" }), "a linked chart's values made safe: its table, form (columns is none), title and colour only", J(K.link({ tb: "k123", lf: "pie", lt: "  Cost   by region ", c1: "brand" })));
const lk = { tb: "k1", lf: "line" };
check(K.linkGet(lk, false, "form") === "line" && K.linkGet({ tb: "k1" }, false, "form") === "columns" && K.linkGet(lk, true, "hide") === 1 && K.linkGet(lk, false, "title") === "", "its panel's values, the same on a slide and a dashboard");
check(J(K.linkPut(lk, "form", "columns")) === J({ tb: "k1" }) && J(K.linkPut(lk, "title", " Plan ")) === J({ tb: "k1", lf: "line", lt: "Plan" }) && J(K.linkPut(lk, "colour", "#00aa11")) === J({ tb: "k1", lf: "line", c1: "#00AA11" }) && J(lk) === J({ tb: "k1", lf: "line" }), "its panel writes a new value each time, cleaned");
check(J(K.beside({ x: 0.5, y: 1, w: 4, h: 2 }, { w: 13.33, h: 7.5 })) === J({ x: 4.75, y: 1, w: 3.2, h: 2.2 }), "on a slide: to its table's right where there is room", J(K.beside({ x: 0.5, y: 1, w: 4, h: 2 }, { w: 13.33, h: 7.5 })));
check(K.beside({ x: 0.5, y: 1, w: 11, h: 2 }, { w: 13.33, h: 7.5 }).y === 3.25 && K.beside({ x: 0.5, y: 1, w: 11, h: 6 }, { w: 13.33, h: 7.5 }).w <= 6, "else under it, else over its lower right");
const T1 = { id: "kt1", type: "kpi", form: "text", kind: "table", size: "w6", tab: "East", tb: tb };
const L1 = K.linkTile(T1, "kl1", 12);
check(L1 && L1.kind === "lchart" && L1.form === "text" && J(L1.lk) === J({ tb: "kt1" }) && L1.size === "w6" && L1.tab === "East" && !("at" in L1) && !("tb" in L1), "a dashboard's linked chart: a tile of its own naming the table tile, on its tab, as wide", J(L1));
check(J(K.linkTile(Object.assign({}, T1, { at: [1, 1, 6, 4] }), "kl1", 12).at) === J([7, 1, 6, 4]) && J(K.linkTile(Object.assign({}, T1, { at: [5, 2, 6, 4] }), "kl1", 12).at) === J([5, 6, 6, 4]), "on a free canvas: to its right where the columns have room, else under it");
check(K.linkTile({ id: "<x>" }, "k") === null && K.linkTile(T1, "") === null, "a tile with no safe name is refused");
const O = K.linkObjs({ tb: "kt1", lf: "bars", lt: "Plan" }, tb, { w: 5, h: 2.5 });
check(O.length === 2 && O[0].k === "table" && O[0].hide === 1 && O[0].x === 0 && O[0].id === tb.id && O[1].k === "chart" && O[1].tb === tb.id && O[1].lf === "bars" && O[1].lt === "Plan" && O[1].w === 5 && !("hide" in tb), "what it draws: the canvas's own table, hidden, and the canvas's own chart naming it");
check(C.obj(O[1], "slide") !== null && C.obj(O[1], "slide").tb === tb.id && !!C.tfigs(O[0], {}), "the chart is one the canvas keeps on a slide, and the table gives it figures (the one rule, tfigs)");
const O2 = K.linkObjs({ tb: "kt1" }, null, { w: 5, h: 2.5 });
check(O2.length === 1 && O2[0].k === "chart", "its table gone: the chart alone, which says so");

// a table with room round it on a tile (plan step U15f, observation 136)
check(J(K.inset()) === J({ pad: 16, head: 32, gap: 12, top: 60, side: 16, bottom: 16 }), "on a tile: the tile's padding on every side, a row as high as a control for its icons and three dots, then the tile's gap", J(K.inset()));
check(J(K.inset({ pad: 24, ctl: 44, gap: 8 })) === J({ pad: 24, head: 44, gap: 8, top: 76, side: 24, bottom: 24 }) && J(K.inset({ pad: -3, ctl: "x", gap: 900 })) === J(K.inset()), "the house's values when given (a touch screen's 44), its own when what is given is not a length", J(K.inset({ pad: 24, ctl: 44, gap: 8 })));
// ---- tables made before step TE1d (per cent the spreadsheet way): on a dashboard's tile, and written as a workbook and read in again
{
  const { BEFORE, differs, money } = await import("./percent-before.mjs"); globalThis.PORTAL = G.PORTAL;
  const tile = BEFORE.filter((x) => { const q = money(() => C.obj(Object.assign({ k: "table", x: 0, y: 0, w: 6, h: 2 }, x.q), "slide")), k = K.kept(K.inPlace(q)); return differs(C, x, k).length || !K.same(k, K.kept(K.inPlace(C.obj(k, "slide")), k)); }).map((x) => x.name);
  check(!tile.length, "TE1d: a tile's table kept before shows what it showed, and opened and shut again it is the same table (no step of Undo)", tile.join(", "));
  // a workbook written of each and read in: every cell that is written as a figure shows the same words (text a file has no twin for apart)
  const off = []; let cells = 0;
  G.PORTAL.SIGNS = { EUR: "\u20ac", USD: "$", GBP: "\u00a3" };
  BEFORE.filter((x) => x.q.rows.length && !/colour by value|a filter|group/.test(x.name)).forEach((x) => {
    const q = Object.assign({ w: 6, h: 2 }, C.table(x.q)), f = C.tsheet(q, {}), B = C.sheet.book((n) => f[n] || "", Object.keys(f)), got = C.sheet.table(B, 0).table; if (got.pc !== 1) off.push(x.name + ": no mark");
    const want = C.tsay(q), say = C.tsay(got); q.rows.forEach((r, i) => r.forEach((c, j) => { const nf = c.nf || {}; if (!/%/.test(want[i][j].t) || want[i][j].total || c.fm || !say[i] || !say[i][j]) return; cells++; if (say[i][j].t.replace(/[,()-]/g, "") !== want[i][j].t.replace(/[,()-]/g, "")) off.push(x.name + " " + want[i][j].t + " / " + say[i][j].t); }));
  });
  check(cells > 80 && !off.length, "TE1d: a workbook written of them and read in again says the same per cents (" + cells + " cells)", off.slice(0, 8).join("; "));
  const MAIN = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"', bk = { "xl/worksheets/sheet1.xml": "<worksheet " + MAIN + '><sheetData><row r="1"><c r="A1" t="inlineStr"><is><t>Rate</t></is></c></row>' + [0.1, 0.25, 0.4].map((v, i) => '<row r="' + (i + 2) + '"><c r="A' + (i + 2) + '" s="1"><v>' + v + "</v></c></row>").join("") + '</sheetData><autoFilter ref="A1:A4"><filterColumn colId="0"><customFilters><customFilter operator="greaterThan" val="0.2"/></customFilters></filterColumn></autoFilter><conditionalFormatting sqref="A2:A4"><cfRule type="cellIs" dxfId="0" priority="1" operator="between"><formula>0.2</formula><formula>30%</formula></cfRule></conditionalFormatting></worksheet>',
    "xl/styles.xml": "<styleSheet " + MAIN + '><cellXfs count="2"><xf numFmtId="0"/><xf numFmtId="9"/></cellXfs><dxfs count="1"><dxf><font><color rgb="FF336699"/></font></dxf></dxfs></styleSheet>' };
  const bt = C.sheet.table(C.sheet.book((n) => bk[n] || "", Object.keys(bk)), 0).table;
  check(J(C.tsay(bt).map((r) => r[0].t)) === J(["Rate", "10%", "25%", "40%"]) && J(C.tshow(bt).rows) === J([true, false, true, true]) && J(bt.cv) === J([{ c: 0, k: "hi", col: "#336699", op: "bt", a: 0.2, b: 0.3 }]), "TE1d: a workbook's own per cents, its filter (more than 0.2) and its colour rule (0.2 to 30%) come in as it means them", J([C.tsay(bt), bt.fl, bt.cv]));
}

// ---- the newer ways to write a figure (step TE3b), written as a workbook and read in again: each its own code, the same form and the same words back
{
  G.PORTAL.SIGNS = { EUR: "\u20ac", USD: "$", GBP: "\u00a3", ZAR: "R", SEK: "kr" };
  const NFS = [{ k: "acc", d: 2, cur: "GBP" }, { k: "acc", d: 0, cur: "EUR", th: 0 }, { k: "text" }, { k: "sci", d: 3 }, { k: "frac", p: "99" }, { k: "frac", p: "2" }, { k: "frac", p: "4" }, { k: "frac", p: "8" }, { k: "frac", p: "10", ng: "r" }, { k: "dur" }, { k: "dur", p: "s" }, { k: "own", d: 1, suf: " kg" }, { k: "own", d: 0, pre: "Q", th: 0 }, { k: "own", d: 2, pre: 'a "b" ', suf: " \\ (c) [d];x", ng: "b" }, { k: "own", d: 0, suf: " Runs" }, { k: "num", d: 1, th: 0 }, { k: "cur", d: 0, cur: "GBP", th: 0, ng: "b" }, { k: "date", p: "w" }, { k: "date", p: "l" }, { k: "date", p: "s" }];
  const at = (nf, i) => ({ t: nf.k === "text" ? "0012" + i : nf.k === "date" ? (nf.p === "s" ? "14:30:05" : "2026-12-15") : nf.k === "dur" ? "26:30" : i % 2 ? "-1234.75" : "1.75", nf }), row = (l) => l.map(at), off = [];
  const q = Object.assign({ w: 9, h: 3 }, C.table({ pc: 1, rows: [row(NFS.slice(0, 10)), row(NFS.slice(10)), NFS.slice(0, 10).map((nf) => ({ t: nf.k === "text" ? "" : "0", nf }))] })), f = C.tsheet(q, {}), read = C.sheet.table(C.sheet.book((n) => f[n] || "", Object.keys(f)), 0), a = C.tsay(q), b = C.tsay(read.table), J1 = JSON.stringify, by = (o) => J1(Object.keys(o || {}).sort().map((k) => [k, o[k]]));
  q.rows.forEach((r, i) => r.forEach((c, j) => { if (!c.t) return; const y = read.table.rows[i][j]; if (by(c.nf) !== by(y.nf) || a[i][j].t !== b[i][j].t || J1(a[i][j].lr) !== J1(b[i][j].lr) || (c.nf.k === "text" && y.t !== c.t)) off.push([c, y, a[i][j].t, b[i][j].t]); }));
  check(!off.length && read.said.codes === 0 && /t="inlineStr"[^>]*><is><t xml:space="preserve">00122</.test(f["xl/worksheets/sheet1.xml"]), "TE3b: a workbook written with each of the " + NFS.length + " newer forms and read in again holds the same form and shows the same words; digits written as words are words in the file", J1(off.slice(0, 4)));
  // a file's own codes: read into a form where there is one, counted where there is none
  const book = (codes, v) => { const M = 'xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"', x = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), k = { "xl/worksheets/sheet1.xml": "<worksheet " + M + "><sheetData>" + codes.map((c, i) => '<row r="' + (i + 1) + '"><c r="A' + (i + 1) + '" s="' + (i + 1) + '"><v>' + v + "</v></c></row>").join("") + "</sheetData></worksheet>",
    "xl/styles.xml": "<styleSheet " + M + ">" + "<numFmts>" + codes.map((c, i) => (typeof c === "string" ? '<numFmt numFmtId="' + (200 + i) + '" formatCode="' + x(c) + '"/>' : "")).join("") + '</numFmts><cellXfs><xf numFmtId="0"/>' + codes.map((c, i) => '<xf numFmtId="' + (typeof c === "string" ? 200 + i : c) + '"/>').join("") + "</cellXfs></styleSheet>" }; return C.sheet.table(C.sheet.book((n) => k[n] || "", Object.keys(k)), 0); };
  const A = [['_("$"* #,##0.00_);_("$"* (#,##0.00);_("$"* "-"??_);_(@_)', { k: "acc", d: 2, cur: "USD" }], [44, { k: "acc", d: 2 }], [11, { k: "sci", d: 2 }], [13, { k: "frac", p: "99" }], [46, { k: "dur", p: "s" }], [49, { k: "text" }], ['0.0\\ \\k\\g', { k: "own", d: 1, suf: " kg", th: 0 }], ['"R"#,##0', { k: "cur", d: 0, cur: "ZAR" }], ['"US$"#,##0', { k: "cur", d: 0, cur: "USD" }], ["0", { k: "num", d: 0, th: 0 }], ["+#,##0;-#,##0", { k: "num", d: 0 }], ["#,##0;[Red](#,##0)", { k: "num", d: 0, ng: "rb" }], ["dddd, d mmmm yyyy", { k: "date", p: "w" }]];
  const NO = ["00000", "000-00-0000", "# ?/16", '[>=100]"big";0', '0.0,"K"'], got = book(A.map((x) => x[0]), 3.25), none = book(NO, 12345), miss = A.filter((x, i) => by(got.table.rows[i][0].nf) !== by(x[1])).map((x) => [x[0], got.table.rows[A.indexOf(x)][0].nf]);
  check(!miss.length && got.said.codes === 0 && none.said.codes === 4 && J1(none.table.rows.map((r) => r[0].nf || null)) === J1([null, null, null, null, { k: "short", d: 1 }]) && none.table.rows.every((r) => r[0].t === "12345"), "TE3b: the codes a workbook writes by itself are read into a form where there is one; one the app has none for (noughts put before, parts, sixteenths, a condition) leaves the figure and is counted, so the window says it", J1([miss, none.said.codes, none.table.rows.map((r) => r[0])]));
}

console.log(bad ? "\n" + bad + " failed" : "\nall passed");
process.exit(bad ? 1 : 0);
