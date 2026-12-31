// What each card of a slide's table did before step TE4a (one panel for every table): read by tools/check-cells.mjs (parts 16 and 28).
// `BEFORE` is tests/table-acts-before.json: [{ name, press, sel, pen?, act?, q: the table as it stood, was: the table after, w: its width after }],
// written once by the editing screen's own code as it stood on `main` before the step (b70faa6: templates/editor/tables.js and tabletools.js,
// whose cards Style, Typography, Paragraph, Figures, Filters, Tools, Cells, Rows and columns and Layout the step deleted), never by the
// code under check: a press added later is recorded from that commit (node tools/table-acts.mjs --record).
//   press   what was pressed in the old panel: ["set", key, value] (a row's value), ["back", key] (a mark's arrow), ["bd", what] (a border
//           with the pen), ["act", k] (insert, remove, merge, split, even), ["do", k] (hide, show, group, sort, clear, totals ...)
//   sel     the cells chosen [r, c, r2, c2] (the cell in use first); null: no cell, the whole table
//   act     the one act of PORTAL.cells that is the same press on a sheet, where there is one (part 16)
// A table is compared as the table's cleaner gives it, whether a cell holds a figure said afresh (`tbRoles`, the editing screen's own),
// a formula's result left out, its columns as they are drawn in inches (`shape`).
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.join(HERE, ".."), FILE = path.join(ROOT, "tests", "table-acts-before.json"), FROM = "b70faa6", J = JSON.stringify;
export const BEFORE = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : [];
export const PAL = { brand: "#2E7D9A", strong: "#1B5E78", ink: "#185369", deep: "#0E2A36" };
// a table as it is compared: cleaned, a formula's result left out, its columns as drawn
export function shape(CV, roles, q) {
  const t = CV.table(JSON.parse(J(q))); roles(t); const out = CV.table(JSON.parse(J(t))); out.rows.forEach((r) => r.forEach((c) => { if (c.fm && !c.ff) c.t = ""; }));
  out.cw = CV.tcols(Object.assign({ w: q.w || 6 }, out)).map((v) => Math.round(v * 100) / 100); return out;
}
// (whether the cells of a column that holds a formula are figures is said by its results, worked out after the step: left out of what is
// compared; the columns' widths last, whether the table kept them or the canvas shares them out)
export const bare = (t) => { t = JSON.parse(J(t)); const fm = t.rows[0].map((x, j) => t.rows.some((r) => r[j].fm)), cw = t.cw; t.rows.forEach((r) => r.forEach((c, j) => { if (fm[j]) delete c.r; })); delete t.cw; t.cw = cw; return J(t); };
if (process.argv[2] === "--record") {
  const { load } = await import("./check-canvas.mjs"), CV = load(), X = globalThis.PORTAL.cells, show = (f) => execFileSync("git", ["show", FROM + ":" + f], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 26 });
  const E = { typing: null, tb: null, panel: null }, say = (t) => { E.said = t; return ""; }, WK = { font: "f", pt: "sz", b: "b", i: "i", u: "u", s: "s", c: "c", hl: "hl" }, P0 = CV.palette(PAL);
  const ED = new Function("E", "C", "say", "T", "copy", "r2", "look", "pal", "tokOf", "edit", "colourEdit", "WK", "COLK", "TB_SW", "colon", "groundNow", "P", "unsay", "focusSel", "paintHead", "chosen", "typeEnd", "paintPanel", "least", "TB_ROWS", "TB_COLS",
    show("templates/editor/tables.js") + show("templates/editor/tabletools.js") + /^ *function tbFm\(.*$/m.exec(show("templates/editor/head.js"))[0] + `
    tbNow = tbOf = function () { return E.q; }; tbSel = function () { return E.tb; }; tbLay = tbFlLay = function () {}; tbGeo = function (q) { var W = C.tcols(q), xs = [0], ys = [0], yb = [], n = q.rows.length; W.forEach(function (w) { xs.push(xs[xs.length - 1] + w); }); for (var i = 1; i <= n; i++) { ys.push(i * q.h / n); yb.push(i * q.h / n); } return { xs: xs, ys: ys, yb: yb, W: W }; };
    return { tbSet: tbSet, tbDo: tbDo, tbEdge: tbEdge, tbAct: tbAct, tbClear: tbClear, tbCvSet: tbCvSet, tbDvSet: tbDvSet, tbDvList: tbDvList, tbHide: tbHide, tbUnhide: tbUnhide, tbGroup: tbGroup, tbSort: tbSort, tbFlRow: tbFlRow, tbFlClear: tbFlClear, tbRoles: tbRoles, tbReplace: tbReplace, tbPen: tbPen, tbBack: tbBack, tbTotals: tbTotals };`)(
    E, CV, say, (t) => t, (x) => JSON.parse(J(x)), (x) => Math.round(x * 100) / 100, () => ({ sizes: { body: 11 }, fonts: {} }), () => P0, (v) => v, (fn) => { E.changed = false; fn(); return E.changed; }, (fn) => fn(), WK, { c: 1, hl: 1, fill: 1, fill2: 1 }, ["head", "total", "band", "fcol", "lcol", "bcol"].map((k) => [k]), (a, b) => a + b, () => ({ c: "white" }), { theme: globalThis.PORTAL.theme, cells: X, formula: globalThis.PORTAL.formula }, () => {}, () => {}, () => {}, () => [], () => {}, () => {}, () => [0.3, 0.2], "A table holds up to 60 rows.", "A table holds up to 12 columns.");
  let sd = 7; const rnd = (k) => { sd = (Math.imul(sd, 1664525) + 1013904223) >>> 0; return (sd >>> 8) % k; }, pick = (l) => l[rnd(l.length)], has = (k) => rnd(k) === 0;
  const WORDS = ["", "", "12", "-3", "1,200.5", "$4", "25%", "East", "east", "West", "b x", "10", "10", "(7)", "TRUE", "=B2*2", "=SUM(A1:A3)", "=A2&\"!\"", "=$A$2+B3"];
  const made = () => {
    const n = 1 + rnd(5), m = 1 + rnd(5), t = CV.table({ pc: 1, rows: Array.from({ length: n }, () => Array.from({ length: m }, () => { const w = pick(WORDS), c = /^=/.test(w) ? { t: "", fm: w } : { t: w };
      if (has(3)) c.nf = { k: pick(["num", "cur", "pct", "short"]), d: rnd(3), ng: pick(["r", "b", ""]) }; if (has(4)) c.f = Object.assign({ fill: pick(["brand", "none", "strong"]) }, has(2) ? { b: rnd(2) } : { fw: 600 }); if (has(6)) c.bd = { [pick(["t", "r", "b", "l"])]: pick([0, { c: "dark" }]) };
      if (has(9)) c.cs = 2; if (has(16)) c.rs = 2; if (!c.fm && c.t === "East" && has(2)) c.runs = [{ t: "Ea", b: 1 }, { t: "st" }]; return c; })),
      head: rnd(2), total: rnd(2), fcol: rnd(2), lcol: rnd(2), st: pick(["grid", "accent", "filled"]), fr: rnd(2), hr: has(3) ? [1 + rnd(n)] : [], hc: has(4) ? [rnd(m)] : [], gb: has(3) ? { c: rnd(m), shut: has(2) ? ["12", "East", ""] : [] } : null, dv: has(4) ? [{ c: rnd(m), k: "tick" }] : [], cv: has(2) ? [{ c: rnd(m), k: pick(["scale", "hi", "top"]), op: "gt", a: 1, n: 2, col: pick(["strong", "brand"]) }] : [], rh: Array.from({ length: n }, () => (has(4) ? 1 : 0)), cw: has(3) ? Array.from({ length: m }, () => (has(2) ? 1.2 : 0)) : [] });
    CV.tput(t); return t;
  };
  const box = (b) => ({ r0: b[0], r1: b[2], c0: b[1], c1: b[3] }), PENS = [{ c: "dark" }, { c: "strong", w: 2, d: "dash" }];
  const LOOKS = [["b", 1], ["b", 0], ["i", 1], ["i", 0], ["u", 1], ["s", 1], ["fw", 600], ["fw", 400], ["fw", 500], ["pt", 14], ["c", "strong"], ["hl", "brand"], ["case", "upper"], ["al", "center"], ["an", "t"], ["an", "m"], ["lh", 1.4], ["fill", "brand"], ["fill", "none"], ["fill2", "strong"], ["dir", "v90"], ["list", "bullet"], ["font", "Georgia"]];
  // each press of the old panel: [its name, (the box chosen, the cell in use) -> { press, act?, pen?, run(q) }]
  const KINDS = [
    ["a look of words", (b) => { const l = pick(LOOKS); return { press: ["set", "f." + l[0], l[1]], act: { k: "look", box: box(b), f: { [l[0]]: l[1] } }, run: (q) => ED.tbSet(q, "f." + l[0], l[1]) }; }],
    ["a look given back", (b) => { const k = pick(["b", "fill", "al", "c"]); return { press: ["back", "f." + k], act: { k: "look", box: box(b), f: k === "fill" ? { fill: "", fill2: "" } : k === "b" ? { b: "", fw: "" } : { [k]: "" } }, run: (q) => ED.tbBack(q, "f." + k) }; }],
    ["a number format", (b) => { const v = pick(["num", "cur", "pct", "short", "date", ""]); return { press: ["set", "nf.k", v], act: { k: "nf", box: box(b), nf: v ? { k: v } : null }, run: (q) => ED.tbSet(q, "nf.k", v) }; }],
    ["its decimals", (b) => { const d = rnd(5); return { press: ["set", "nf.d", d], act: { k: "nf", box: box(b), nf: { d } }, run: (q) => ED.tbSet(q, "nf.d", d) }; }],
    ["below zero, a currency, a date's form", (b) => { const x = pick([["ng", "rb"], ["ng", ""], ["cur", "EUR"], ["cur", ""], ["p", "m"]]); return { press: ["set", "nf." + x[0], x[1]], act: { k: "nf", box: box(b), nf: { [x[0]]: x[1] } }, run: (q) => ED.tbSet(q, "nf." + x[0], x[1]) }; }],
    ["borders", (b) => { const w = pick(["all", "out", "in", "t", "r", "b", "l", "none", "back"]), l = pick(PENS); return { press: ["bd", w], pen: l, act: { k: "border", box: box(b), what: w, line: l }, run: () => { Object.assign(ED.tbPen(), { w: 1, d: "solid" }, l); ED.tbDo((t) => ED.tbEdge(t, w)); } }; }],
    ["cells merged", (b) => ({ press: ["act", "merge"], act: { k: "merge", box: box(b) }, run: () => ED.tbAct("merge") })],
    ["a merged cell split", (b) => ({ press: ["act", "split"], act: { k: "split", box: box(b) }, run: () => ED.tbAct("split") })],
    ["the words cleared", (b) => ({ press: ["do", "clear"], act: { k: "clear", box: box(b), what: "words" }, run: () => ED.tbClear() })],
    ["a switch", () => { const k = pick(["head", "band", "total", "fcol", "lcol", "bcol"]), v = rnd(2); return { press: ["set", k, v], act: { k: "set", v: { [k]: v } }, run: (q) => ED.tbSet(q, k, v) }; }],
    ["the style, frozen, shrunk", () => { const x = pick([["st", "accent"], ["st", "grid"], ["st", "filled"], ["fzr", 1], ["fzr", 0], ["fzc", 1], ["fit", 1], ["fit", 0]]); return { press: ["set", x[0], x[1]], act: { k: "set", v: { [x[0]]: x[0] === "fit" && x[1] ? "shrink" : x[1] } }, run: (q) => ED.tbSet(q, x[0], x[1]) }; }],
    ["the filter row", () => { const v = rnd(2); return { press: ["do", v ? "fron" : "froff"], act: { k: "set", v: { fr: v } }, run: (q) => { if (q.rows.length < 2 && v) return "no"; ED.tbFlRow(v); } }; }],
    ["colour by value", (b) => { const v = pick(CV.CVS.concat("")); return { press: ["set", "cv.k", v], act: { k: "cv", box: box(b), rule: v ? { k: v } : null }, run: () => ED.tbCvSet(v) }; }],
    ["a rule's values", (b) => { const x = pick([["a", 5], ["op", "bt"], ["op", "lt"], ["n", 2], ["low", 1], ["low", 0], ["col", "strong"], ["col", "brand"], ["f", 1]]); return { press: ["set", "cv." + x[0], x[1]], act: { k: "cv", box: box(b), rule: { [x[0]]: x[0] === "f" ? 0 : x[1] } }, run: (q) => ED.tbSet(q, "cv." + x[0], x[1]) }; }],
    ["a list, ticks", (b) => { const v = pick(["list", "tick", ""]); return { press: ["set", "dv.k", v], act: { k: "dv", box: box(b), rule: v ? { k: v } : null }, run: () => ED.tbDvSet(v) }; }],
    ["a list's values", () => ({ press: ["set", "dv.v", "Yes, No, Later"], run: (q) => ED.tbSet(q, "dv.v", "Yes, No, Later") })],
    ["rows hidden", (b) => ({ press: ["do", "hrow"], act: { k: "hide", what: "row", box: box(b) }, run: () => ED.tbHide("rows") })],
    ["columns hidden", (b) => ({ press: ["do", "hcol"], act: { k: "hide", what: "col", box: box(b) }, run: () => ED.tbHide("cols") })],
    ["all shown again", () => ({ press: ["do", "show"], act: { k: "show" }, run: () => ED.tbUnhide() })],
    ["grouped", (b, a) => ({ press: ["do", "group"], act: { k: "group", by: a[1] }, run: () => ED.tbGroup("by") })],
    ["ungrouped, shut, open", () => { const k = pick(["un", "open", "shut"]); return { press: ["do", "g" + k], act: k === "un" ? { k: "group", by: null } : { k: "group", shut: k === "shut" ? "all" : null }, run: () => ED.tbGroup(k) }; }],
    ["sorted", (b, a) => { const down = !!rnd(2); return { press: ["do", down ? "down" : "up"], act: { k: "sort", by: [{ c: a[1], down }] }, run: () => ED.tbSort(a[1], down) }; }],
    ["replaced", () => { const w = pick(["1", "E", "b", "$"]); return { press: ["do", "replace", w, "zz"], act: { k: "replace", w, by: "zz" }, run: () => { E.tbFind = { w, by: "zz" }; ED.tbReplace(true); } }; }],
    // what a row or a column put in, taken out or made even gives: with the page's own rules (the look of the line beside it, the table's width)
    ["a row or a column put in", () => { const k = pick(["above", "below", "left", "right"]); return { press: ["act", k], run: () => ED.tbAct(k) }; }],
    ["a row or a column taken out", () => { const k = pick(["row", "col"]); return { press: ["act", k], run: () => ED.tbAct(k) }; }],
    ["columns made even", () => ({ press: ["act", "cols"], run: () => ED.tbAct("cols") })],
    ["a column's width, a row's height", () => { const x = pick([["cw", 1.5], ["cw", 0], ["rh", 0.6], ["rh", 0]]); return { press: ["set", x[0], x[1]], run: (q) => ED.tbSet(q, x[0], x[1]) }; }],
    ["rows and columns counted", (b, a, q) => { const k = pick(["rows", "cols"]), v = Math.max(1, (k === "rows" ? q.rows.length : q.rows[0].length) + pick([-1, 1, 2])); return { press: ["set", k, v], run: (q1) => ED.tbSet(q1, k, v) }; }],
    ["a total row", () => ({ press: ["do", "totals"], run: () => ED.tbTotals() })],
  ];
  const cover = (q, a, z) => { const cov = CV.tcover(q); let b = [Math.min(a[0], z[0]), Math.min(a[1], z[1]), Math.max(a[0], z[0]), Math.max(a[1], z[1])], on = true; while (on) { on = false; for (let i = b[0]; i <= b[2]; i++) for (let j = b[1]; j <= b[3]; j++) { const c = cov[i][j], x = q.rows[c[0]][c[1]], y = [Math.min(b[0], c[0]), Math.min(b[1], c[1]), Math.max(b[2], c[0] + (x.rs || 1) - 1), Math.max(b[3], c[1] + (x.cs || 1) - 1)]; if (J(y) !== J(b)) { b = y; on = true; } } } return b; };
  const out = [], per = {}, CELLED = ["a look of words", "a look given back", "a number format", "its decimals", "below zero, a currency, a date's form", "borders", "cells merged", "the words cleared", "rows hidden", "replaced"];
  for (let it = 0; it < 6000 && out.length < KINDS.length * 14; it++) {
    const [name, mk] = KINDS[it % KINDS.length]; if ((per[name] || 0) >= 14) continue;
    const t = made(); t.fl = !CELLED.includes(name) && t.fr && t.head && has(3) ? [{ c: rnd(t.rows[0].length), k: "gt", a: 1 }] : undefined; const q0 = Object.assign(CV.table(t), { id: "o1", k: "table", x: 1, y: 1, w: 6, h: 2 }); CV.tput(q0);
    const n = q0.rows.length, m = q0.rows[0].length, cov = CV.tcover(q0), a = cov[rnd(n)][rnd(m)], z = [rnd(n), rnd(m)], none = has(7) && !/merged|split|hidden|grouped|sorted|cleared|put in|taken out|width|list|rule/.test(name);
    const x = mk(cover(q0, a, z), a, q0); E.q = JSON.parse(J(q0)); E.tb = none ? null : { id: "o1", r: a[0], c: a[1], r2: z[0], c2: z[1] }; E.said = "";
    if (none && x.act && x.act.box) x.act.box = { r0: 0, r1: n - 1, c0: 0, c1: m - 1 };
    if (x.run(E.q) === "no") continue;
    const was = shape(CV, ED.tbRoles, E.q); if (J(was) === J(shape(CV, ED.tbRoles, q0)) && it < 4500) continue;      // a press that changed nothing is kept only where no other of its kind was found
    per[name] = (per[name] || 0) + 1; const rec = { name, press: x.press, sel: none ? null : [a[0], a[1], z[0], z[1]], q: q0, was, w: E.q.w }; if (x.pen) rec.pen = x.pen; if (x.act) rec.act = Object.assign({ at: a }, x.act); if (E.said) rec.said = E.said; out.push(rec);
  }
  fs.writeFileSync(FILE, "[\n" + out.map((r) => J(r)).join(",\n") + "\n]\n");
  console.log("recorded " + out.length + " presses of " + Object.keys(per).length + " kinds from " + FROM + ": " + J(per));
}

// ---- the editing screen's table parts as they stand now (step TE4a: the host `tbHost` of the one set of cards), given a table in place of
// the slide: `E.q` the table, `E.tb` the cells chosen. Read by tools/check-cells.mjs
export function editor(E, CV, X, PORTAL) {
  const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), head = read("templates", "editor", "head.js"), P0 = CV.palette(PAL), line = (re) => re.exec(head)[0];
  const say = (t) => { E.said = t; return ""; }, WK = { font: "f", pt: "sz", b: "b", i: "i", u: "u", s: "s", c: "c", hl: "hl" };
  new Function(read("templates", "editor-tabletools-formula-typed-said.js"))();
  const P = { cutEditorTabletoolsFormulaTypedSaid: PORTAL.cutEditorTabletoolsFormulaTypedSaid, theme: PORTAL.theme, cells: X, formula: PORTAL.formula, grid: PORTAL.grid, canvas: CV, tcards: PORTAL.tcards, tidy: PORTAL.tidy, tables: { has: () => true } };
  return new Function("E", "C", "P", "say", "T", "copy", "r2", "look", "pal", "edit", "undo", "WK", "colon", "groundNow", "unsay", "focusSel", "paintHead", "chosen", "typeEnd", "paintPanel", "least", "coreOn", "fontList", "fontStack", "tokName", "TB_ROWS", "TB_COLS", "TB_MERGED",
    line(/^ *var TB_KEYS = .*$/m) + "\n" + read("templates", "editor", "tables.js") + read("templates", "editor", "tabletools.js") + line(/^ *function tbFm\(.*$/m) + `
    tbNow = tbOf = function () { return E.q; }; tbSel = function () { return E.tb; }; tbLay = tbFlLay = function () {}; tbGeo = function (q) { var W = C.tcols(q), xs = [0], ys = [0], yb = [], n = q.rows.length; W.forEach(function (w) { xs.push(xs[xs.length - 1] + w); }); for (var i = 1; i <= n; i++) { ys.push(i * q.h / n); yb.push(i * q.h / n); } return { xs: xs, ys: ys, yb: yb, W: W }; };
    tbFit = function () { return 1.5; };
    return { tbSet: tbSet, tbGet: tbGet, tbRun: tbRun, tbCards: tbCards, tbHost: tbHost, tbRoles: tbRoles, tbPaste: tbPaste, tbFlRow: tbFlRow, tbFlClear: tbFlClear, tbSort: tbSort, tbSheet: tbSheet, tbChosen: tbChosen, tbSecs: tbSecs, tbTidy: tbTidy };`)(
    E, CV, P, say, (t) => t, (x) => JSON.parse(J(x)), (x) => Math.round(x * 100) / 100, () => ({ sizes: { body: 11 }, fonts: {} }), () => P0, (fn) => { E.changed = false; fn(); if (E.q && E.q.rows) CV.tput(E.q); return E.changed; }, () => {}, WK, (a, b) => a + b, () => ({ c: "white" }), () => {}, () => {}, () => {}, () => [], () => {}, () => {}, () => [0.3, 0.2], () => true, () => ({ theme: [], dev: [] }), (k) => k, (v) => v, "A table holds up to 60 rows.", "A table holds up to 12 columns.", "A merged cell is in the way: split it first.");
}
// one press of the old panel, made on the cards of every table as they stand on a table of a page: what is pressed there now, or the
// words of why the press is no longer the same one (said by design: each is a line of the step's record)
export function press(rec, ED, E) {
  const [how, key, v] = rec.press, cards = ED.tbCards(), q = E.q, P1 = PORTAL.canvas.palette(PAL), hex = (n) => P1[n] || n, row = (id) => { let out = null; const walk = (r) => { if (r.id === id) out = r; (r.rows || []).forEach(walk); }; cards.secs().forEach(walk); return out; };
  const k = how === "set" || how === "back" ? key : "", f = /^f\./.test(k) ? k.slice(2) : "";
  if (how === "set" && f) {
    if (/^(c|hl|fill|fill2)$/.test(f)) { if (v === "none") return "no fill is None's press, which gives the style's back"; cards.set(k, hex(v)); return ""; }
    if ((f === "al" || f === "an") && cards.get(k) === v) return "pressed again, a side goes back to what the style gives";
    if (/^[bius]$/.test(f)) { cards.set(k, !!v); return ""; }
    cards.set(k, v); return "";
  }
  if (how === "back") { if (key === "f.fill" || key === "f.c") { cards.set(key, ""); return ""; } if (key === "f.al" && cards.get(key)) { cards.set(key, cards.get(key)); return ""; } return "a mark's arrow is gone: None, Auto, the lit tile pressed again and Clear look give a value back"; }
  if (k === "nf.k") { cards.set(k, v || "typed"); return ""; }
  if (k === "nf.d") { if (!cards.get("nf.k") || cards.get("nf.k") === "typed") return "decimals pressed on figures as typed make them numbers (decision 9443)"; cards.set(k, v); return ""; }
  if (/^nf\./.test(k)) { cards.set(k, v); return ""; }
  if (how === "bd") { if (key === "back") return "a mark's arrow is gone: None takes borders off"; cards.set("pen.c", hex(rec.pen.c)); cards.set("pen.w", rec.pen.w || 1); cards.set("pen.d", rec.pen.d || "solid"); row("ed-tb-bd").act(null, key); return ""; }
  if (how === "act") { const to = { merge: "merge", split: "split", above: "irow", below: "irowb", left: "icol", right: "icolr", row: "drow", col: "dcol", cols: "evenc" }[key]; if (cards.why(to)) return "refused in words: " + cards.why(to); cards.does(to); return ""; }
  if (/^(head|band|total|fcol|lcol|bcol)$/.test(k)) { if (k === "total" && v) return "Total puts a row under the last one that holds something (decision 9446)"; cards.set("is." + k, !!v); return ""; }
  if (k === "st") { if (cards.get("st") === v) return "a style pressed again is taken off"; cards.set("st", v); return ""; }
  if (k === "fzr" || k === "fzc") { cards.set("is." + k, !!v); return ""; }
  if (k === "fit" || k === "rows" || k === "cols") { ED.tbSet(q, k, v); return ""; }
  if (k === "cw" || k === "rh") { cards.set(k === "cw" ? "w" : "hgt", v || null); return ""; }
  if (k === "cv.k") { const now = cards.get("cv.k"); if (v ? now === v : !now) return "the lit tile pressed again takes the rule off"; cards.set("cv.k", v || now); return ""; }
  if (/^cv\./.test(k)) { cards.set(k, k === "cv.col" ? hex(v) : v); return ""; }
  if (k === "dv.k") { const now = cards.get("dv.list") ? "list" : cards.get("dv.tick") ? "tick" : ""; if (!v && !now) return "nothing to take off"; cards.set("dv." + (v || now), !!v); return ""; }
  if (k === "dv.v") { if (!cards.get("dv.list")) return "the row Its values stands only where the columns chosen hold a list"; cards.set(k, v); return ""; }
  if (how === "do") {
    if (key === "fron" || key === "froff") { ED.tbFlRow(key === "fron"); return ""; }
    if (key === "group") { if (cards.why("group")) return "refused in words: " + cards.why("group"); cards.set("is.group", true); return ""; } if (key === "gun") { cards.set("is.group", false); return ""; }
    if (key === "gopen" || key === "gshut") { row("ed-tb-grp").act(null, key.slice(1)); return ""; }
    if (key === "totals") { cards.set("is.total", true); return ""; }
    if (key === "replace") return "Replace all is the find bar's (part 16 holds its act)";
    if (cards.why(key)) return "refused in words: " + cards.why(key); cards.does(key); return "";
  }
  return "no such press";
}
