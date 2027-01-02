// A day is a day in every formula, what is none never is, and an order of columns to look at changes no figure (step DY1, points F690 to F692): node tools/check-daycases.mjs (run by tests/test_daycases.py)
// The rule stands in docs/briefs/DY1-rules.md, its cases in tests/day_cases.json, worked out by hand before the code: each on a data source's sheet and on a table of slides and dashboards, typed now and kept from
// before; a cell of the form Text; days beside figures; short lists with one word among them that is no day, and what `main` said of such lists before (tests/days_before.json); the one walk of a long column against each of its rows asked by itself; a cell changed and changed back; 250,000 rows by counts; what goes into a
// workbook as days, as its words, alive or as its result. No page, no browser.
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), J = JSON.stringify;
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + String(said).slice(0, 1800) + ")")); if (!ok) bad++; };
globalThis.window = globalThis; globalThis.PORTAL = { theme: JSON.parse(read("themes", "house.json")), SIGNS: { EUR: "\u20ac" } };
new Function(fs.readFileSync(path.join(ROOT, "templates", "canvas-model-rounding.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-table-rules.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-app-alone.js"), "utf8") + execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", "canvas.js"], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 }))();
["exact", "grid-pasted-text-split", "grid", "morefns", "morefns-handed", "fillfns", "fillfns-handed", "fpicks-functions-do-examples", "fpicks", "sources-columns-changes-headings", "sources"].forEach((f) => new Function(read("templates", f + ".js"))());
const X = PORTAL.cells, F = PORTAL.formula, CV = PORTAL.canvas, S = PORTAL.sources, C = JSON.parse(read("tests", "day_cases.json"));
const cell = (t, was) => (/^=./.test(t) ? (was ? { t: "", fm: t } : { t: "", fm: t, fa: 1 }) : { t }), rowsOf = (g, was) => g.map((r) => r.map((t) => cell(t, was)));
// what a formula put beside a list says there: on a sheet and on a page's table, typed now and kept from before (`form`: what a cell wears)
const beside = (grid, f, form) => { const g = grid.map((r, i) => r.concat([i === 1 ? f : ""])), c = grid[0].length, out = []; [0, 1].forEach((was) => { const R = rowsOf(g, was); if (form) R.forEach((r, i) => r.forEach((q, j) => { if (form(i, j)) q.nf = { k: "text" }; }));
  out.push(X.shows(X.sheet({ pc: 1, own: "abcd1234", rows: R }), 1, c), CV.tsay(CV.table({ k: "table", pc: 1, head: 1, rows: R }), {})[1][c].t); }); return out; };
const all = (cases, grid, form) => cases.map(([f, w]) => [f, w, beside(grid, f, form)]).filter(([, w, l]) => l.some((x) => x !== w));
{
  let off = all(C.cases, C.grid); check(!off.length && C.cases.length > 120, C.cases.length + " formulas over a file's days, hours, months, quarters, money, per cents and part numbers say what was worked out by hand, on a sheet and on a page's table, typed now and kept from before", J([off.length, off.slice(0, 8)]));
  off = C.short.flatMap((q) => all(q.cases, q.grid)); check(!off.length, "short lists of months, quarters, days typed by hand and codes, with one word among them that is no day: each cell is told by itself", J(off));
  off = all(C.text, C.grid, (i, j) => i && j === 2); check(!off.length, "a cell of the form Text is never a day: compared, counted, looked for", J(off));
  off = all(C.mixed.cases, C.mixed.grid); check(!off.length, "days beside figures: each cell compared and looked for is the day it is, a word among them stays a word", J(off));
}
// ---- what a formula took for a day before stays one, and in doubt a figure stays what it was: every answer `main` gave over short, doubtful lists, recorded by its own engine
{
  const B = JSON.parse(read("tests", "days_before.json")), W = JSON.parse(read("tests", "days_since.json")), off = []; let n = 0, since = 0;
  B.say.forEach((said, k) => { const L = B.lists[k % B.lists.length], text = k >= B.lists.length; B.forms.forEach((f, z) => { const g = [["A", "B"]].concat(L.map((t, i) => [t, String(1 << i)])), now = (W.say[f] || {})[k % B.lists.length] || (text ? undefined : (W.form0[f] || {})[k % B.lists.length]), w = now === undefined ? [].concat(said[z]) : [now], l = beside(g, "=" + f, text ? (i, j) => i && !j : null); n++; if (now !== undefined) { since++; if (said[z] === now) off.push(["said so before", f, k]); } if (l.some((x, i) => x !== w[w.length > 1 ? i % 2 : 0])) off.push([L, text, f, w, l]); }); });
  check(!off.length && n > 1900, n + " answers over short, doubtful lists (counted, added up where, the largest, a rank, a part of a day) are the ones they were, letter for letter, but " + since + " of part numbers written two ways and of ISNUMBER (tests/days_since.json, step FM2)", J([off.length, off.slice(0, 6)]));
}
// ---- a long column is walked once for all who ask (SUMPRODUCT, MATCH, SUMIFS): it says what every row asked by itself says, in whatever way each day is written
{
  let seed = 11; const rnd = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return Math.floor(seed / 65536) % n; }, two = (n) => (n < 10 ? "0" : "") + n, MON = "Jan Feb Mar".split(" ");
  const word = (names) => { const m = rnd(3), d = 1 + rnd(4); return names && !rnd(3) ? ["3-4", "A-7", "2026-13"][rnd(3)] : ["2026-" + two(m + 1) + "-" + two(d), d + " " + MON[m] + " 2026", two(d) + "/" + two(m + 1) + "/2026", MON[m] + " 2026", "2026-" + two(m + 1), "Q1 2026", d + "-" + (m + 1) + "-26", two(d) + "-" + two(m + 1) + "-26", "", "n/a"][rnd(10)]; };
  const off = []; for (const names of [0, 1]) for (let turn = 0; turn < 3; turn++) {
    const n = 90, L = Array.from({ length: n }, () => word(names)), K = Array.from({ length: 24 }, () => word(names)).filter(Boolean).concat(["=DATE(2026,2,3)", "=DATE(2026,1,1)"]);
    const g = [["Day", "Qty", "Key", "Prod", "One", "Match", "Ones"]].concat(L.map((t, i) => [t, String(i + 1), K[i] || "", K[i] ? "=SUMPRODUCT((A$2:A$91=C" + (i + 2) + ")*B$2:B$91)" : "", "=(A" + (i + 2) + "=\"\")*1", K[i] ? "=IFERROR(MATCH(C" + (i + 2) + ",A$2:A$91,0),0)" : "", ""])), s = X.sheet({ pc: 1, own: "abcd1234", rows: rowsOf(g) });
    K.forEach((k, i) => { let sum = 0, first = 0; const lone = [["K"].concat(L), [/^=/.test(k) ? k : k].concat(L)];      // every row by itself: the very list in a row, so what only looks like a day is told by the same cells
      const t = X.sheet({ pc: 1, own: "abcd1234", rows: rowsOf([["K", "D"], [k, ""]].concat(L.map((d) => ["", d]))) }), ask = (f) => X.shows(X.act(t, { k: "put", at: [1, 1], t: f }), 1, 1);
      L.forEach((d, r) => { if (ask("=SUM(($B$3:$B$92=A2)*(ROW($B$3:$B$92)=" + (r + 3) + "))") === "1") { sum += r + 1; first = first || (d.toLowerCase() === String(k).toLowerCase() ? -(r + 1) : r + 1); } });
      const same = L.findIndex((d) => d.toLowerCase() === String(k).toLowerCase()) + 1, want = same || Math.abs(first); if (X.shows(s, i + 1, 3) !== String(sum) || X.shows(s, i + 1, 5) !== String(want)) off.push([names, k, X.shows(s, i + 1, 3), sum, X.shows(s, i + 1, 5), want]); });
  }
  check(!off.length, "a long column walked once says of every key what its rows say one by one, days written ten ways and codes among them", J([off.length, off.slice(0, 8)]));
}
// ---- a cell changed and changed back: a code put among days takes no figure away
{
  const g = [["Part", "", ""], ["1-2-26", "=COUNTIF(A2:A5,\"01-02-26\")", "=SUMPRODUCT((A2:A5=DATE(2026,2,1))*1)"], ["01-02-26", "", ""], ["5-3-26", "", ""], ["", "", ""]], s = X.sheet({ pc: 1, own: "abcd1234", rows: rowsOf(g) }), t = X.act(s, { k: "put", at: [4, 0], t: "3-4" }), u = X.act(t, { k: "put", at: [4, 0], t: "" });
  const say = (q) => [X.shows(q, 1, 1), X.shows(q, 1, 2)]; check(J([say(s), say(t), say(u)]) === J([["2", "2"], ["1", "2"], ["2", "2"]]), "a code put among them makes part numbers of 1-2-26 and 01-02-26 to a count (step FM2), taken out again they are days; beside a day worked out they are that day all the while", J([say(s), say(t), say(u)]));
}
// ---- 250,000 rows: by counts, never by times
{
  const n = 250000, day = (i) => { const d = new Date(Date.UTC(2026, 0, 1) + (i % 700) * 864e5); return d.toISOString().slice(0, 10); }, said = (i) => +day(i).slice(8) + " " + "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")[+day(i).slice(5, 7) - 1] + " " + day(i).slice(0, 4);
  const rows = [["Due", "Said", "Late", "Same", "Place"]]; for (let i = 0; i < n; i++) rows.push([day(i), said(i), "", "", ""]); const N = n + 1; rows[1][2] = "=SUMPRODUCT((A2:A" + N + ">DATE(2026,12,31))*1)";
  for (let i = 1; i < 301; i++) { rows[i][3] = "=SUMPRODUCT((A$2:A$" + N + "=B" + (i + 1) + ")*1)"; rows[i][4] = "=MATCH(B" + (i + 1) + ",A$2:A$" + N + ",0)"; }
  const s = X.sheet({ pc: 1, own: "abcd1234", rows: rows.map((r, i) => (i && i < 301 ? r.map((t) => cell(t)) : r)) }), at = F.looked(), late = X.shows(s, 1, 2), one = F.looked() - at; let ok = true; for (let i = 1; i < 301; i++) ok = ok && X.shows(s, i, 3) === String(Math.ceil((n - i + 1) / 700)) && X.shows(s, i, 4) === String(i);
  const many = F.looked() - at - one, want = Array.from({ length: 700 }, (_, i) => (day(i) > "2026-12-31" ? Math.ceil((n - i) / 700) : 0)).reduce((a, b) => a + b, 0); check(late === String(want) && one <= 3 * n && ok && many <= 6 * n, "250,000 rows: the late ones counted, 300 rows that add up and look for their own day, written another way, walk the column once (" + one + " and " + many + " cells)", J([late, want, one, ok, many]));
}
// ---- an order of columns to look at (point F691): no figure and no address changes, whatever the order, one after another, and back; a formula typed while it stands reads the very cells it named once it is taken off; a move for good is a spreadsheet's
{
  const g = [["Town", "Qty", "Cost", "Price", "Out", ""], ["Oslo", "1", "10", "100", "", ""], ["Rome", "2", "20", "200", "", ""], ["Lima", "3", "16", "300", "", ""]], base = [0, 1, 2, 3, 4, 5], lay = (s, o) => X.laid(s, { order: o }), of = (s, slot) => { const c = base.findIndex((x, i) => X.colId(s, i) === slot); return [X.raw(s, 1, c), X.shows(s, 1, c)]; };
  const L = [["=SUM(B2:C4)", "52"], ["=VLOOKUP(\"Rome\",A2:D4,4,FALSE)", "200"], ["=SUM(B2:D4)", "652"], ["=INDEX(B2:D4,2,3)", "200"], ["=SUM(B:C)", "52"], ["=B2*C2", "10"], ["=SUMPRODUCT(B2:C4*C2:D4)", "9898"], ["=TEXTJOIN(\",\",TRUE,B2:D2)", "1,10,100"], ["=SUM($B$2:$C$4,D2)", "152"], ["=MATCH(100,A2:D2,0)", "4"], ["=SUBTOTAL(9,B2:C4)", "52"], ["=COUNTIF(B2:C4,\">9\")", "3"], ["=AVERAGE(B2:C2)/2", "2.75"], ["=HLOOKUP(\"Cost\",A1:D4,3,FALSE)", "20"]];
  const O = [[0, 1, 3, 2, 4, 5], [0, 3, 1, 2, 4, 5], [5, 4, 3, 2, 1, 0], [2, 0, 1, 3, 4, 5], [4, 1, 3, 0, 2, 5]], off = [];
  for (const [f, w] of L) for (const o of O) { const s = X.sheet({ pc: 1, own: "abcd1234", rows: rowsOf(g.map((r, i) => (i === 1 ? r.map((t, j) => (j === 4 ? f : t)) : r))) }), a = lay(s, o), first = of(a, 4), b = lay(a, O[0]), c = lay(b, base); if (first[1] !== w || of(b, 4)[1] !== w || of(c, 4)[1] !== w || of(c, 4)[0] !== f) off.push([f, o.join(""), first, of(b, 4), of(c, 4)]); }
  check(!off.length, "an order of columns to look at changes no figure; taken off again every formula is the words it was (" + L.length * O.length + " cases)", J(off.slice(0, 6)));
  // a range whose columns stand apart is one range still: figures beside days, units, an array, a filter, a formula kept from before
  const h = [["Town", "Qty", "Cost", "Fee", "Due", "", ""], ["Oslo", "1", "10", "100", "2026-01-05", "", ""], ["Rome", "2", "20", "200", "2026-03-01", "", ""], ["Lima", "3", "16", "300", "2026-02-10", "", ""]], bs = [0, 1, 2, 3, 4, 5, 6], P = [[0, 1, 2, 4, 5, 3, 6], [3, 0, 1, 5, 2, 6, 4], [0, 3, 2, 5, 1, 4, 6], [6, 5, 4, 3, 2, 1, 0], [0, 2, 1, 4, 3, 5, 6]];
  const W = [["=MAX(D2:E4)", "300"], ["=COUNT(D2:E4)", "3"], ["=AGGREGATE(14,6,B2:C4,1)", "20"], ["=AGGREGATE(4,5,D2:E4)", "300"], ["=AGGREGATE(9,6,B2:C4)", "52"], ["=SUBTOTAL(4,D2:E4)", "300"], ["=SUBTOTAL(9,B2:C4)", "52"], ["=LARGE(D2:E4,2)", "200"], ["=RANK(C2,B2:C4)", "3"], ["=COUNTIF(D2:E4,\">=200\")", "2"], ["=SUMIF(B2:C4,\">2\")", "49"], ["=SUMPRODUCT((D2:E4>250)*1)", "4"], ["=ROWS(B2:C4)*COLUMNS(B2:E4)", "12"], ["=MAX(B2:C4,D2)", "100"], ["=IF(SUM(B2:C4)>50,\"over\",\"under\")", "over"], ["=MAX(E2:E4)=DATE(2026,3,1)", "TRUE"]], no = [];
  const of7 = (s, slot) => { const c = bs.findIndex((x, i) => X.colId(s, i) === slot); return [X.raw(s, 1, c), X.shows(s, 1, c)]; };
  for (const was of [0, 1]) for (const cut of [0, 1]) for (const [f, w] of W) { let s = X.sheet({ pc: 1, own: "abcd1234", rows: rowsOf(h.map((r, i) => (i === 1 ? r.map((t, j) => (j === 5 ? f : t)) : r)), was) }); if (cut) s = X.act(s, { k: "filter", col: 0, f: { in: ["Oslo", "Rome"] }, head: 1 }); const first = of7(s, 5); if (!cut && first[1] !== w) no.push(["as it stands", f, first, w]);
    for (const o of P) { const a = X.laid(s, { order: o }), b = X.laid(a, { order: bs }); if (of7(a, 5)[1] !== first[1] || J(of7(b, 5)) !== J(first)) no.push([f, was, cut, o.join(""), first, of7(a, 5), of7(b, 5)]); } }
  check(!no.length, "a range whose columns stand apart is judged whole, as before: figures beside days, an array, a filter on or off, typed now or kept from before (" + W.length * P.length * 4 + " cases)", J([no.length, no.slice(0, 5)]));
  {      // over more cells than an answer may go through one by one (2,000,000) a range is a range still
    const n = 190000, N = n + 1, row = (i) => Array.from({ length: 11 }, (_, j) => (j ? String((i + j) % 97) : "k" + i)), L = [row(0).map((x, j) => "H" + j).concat("")]; for (let i = 0; i < n; i++) L.push(row(i).concat("")); const f = ["=COUNTIF(B2:K" + N + ",\">50\")", "=VLOOKUP(\"k9\",A2:K" + N + ",4,FALSE)", "=SUM(B2:K" + N + ")"];
    f.forEach((t, i) => { L[i + 1][11] = cell(t); }); const s = X.sheet({ pc: 1, own: "abcd1234", rows: L }), was = f.map((t, i) => X.shows(s, i + 1, 11)), o = [0, 1, 11, 2, 3, 4, 5, 6, 7, 8, 9, 10], q = X.laid(s, { order: o }), at = F.looked(), now = f.map((t, i) => X.shows(q, i + 1, 2)), one = F.looked() - at;
    check(J(was) === J(now) && was[1] === "12" && one < 12 * n * 11, "columns apart over 2,090,000 cells: the same three figures (" + one + " cells looked at)", J([was, now, one, X.raw(q, 1, 2)]));
  }
  const a = lay(X.sheet({ pc: 1, own: "abcd1234", rows: rowsOf(g) }), O[0]), t = X.act(a, { k: "put", at: [1, 4], t: "=SUM(B2:C4)" }), back = lay(t, base); check(X.shows(t, 1, 4) === "606" && J(of(back, 4)) === J(["=SUM(HSTACK(B2:B4,D2:D4))", "606"]), "typed while Price stands beside Qty, it reads the two still when the columns stand as in the source", J([X.shows(t, 1, 4), of(back, 4)]));
  const rd = X.sheet({ pc: 1, own: "abcd1234", rows: rowsOf(g) }), fr = "=SUM('#abcd1234'!B2:C4)+'#abcd1234'!C2"; rd.rd = 1; F.away({ list: () => [{ id: "abcd1234", name: "M", cols: [] }], turn: () => 1, past: () => [], loops: () => false, key: (i, k) => k, column: () => ({ why: "gone" }), area: () => ({ why: "gone" }) });
  const there = [X.reread(lay(lay(rd, O[0]), base), fr, "abcd1234", "", ""), X.reread(lay(rd, O[0]), fr, "abcd1234", "", "")]; F.away(null); check(J(there) === J([fr, fr]), "a formula of another sheet that reads its cells stays as it is while an order to look at stands and when it is taken off: it reads the columns as the source is kept (step FM2)", J(there));
  const s = X.sheet({ pc: 1, own: "abcd1234", rows: rowsOf(g.map((r, i) => (i === 1 ? r.map((q, j) => (j === 4 ? "=SUM(B2:C4)" : q)) : r))) }), mv = { k: "move", what: "col", from: 3, to: 3, at: 2 }, m = X.act(s, mv), k = X.act(X.looks(s, "Kept."), mv); check(J(of(m, 4)) === J(["=SUM(B2:D4)", "652"]) && of(k, 4)[1] === "52", "moved for good the range takes it in, as a spreadsheet's does; in a sheet that takes looks alone it is an order to look at", J([of(m, 4), of(k, 4)]));
}
// ---- into a workbook
{
  const out = (g, r, c) => S.sheet(null, { sheet: X.sheet({ pc: 1, own: "abcd1234", rows: rowsOf(g) }) }).rows[r][c], off = C.file.cells.map(([t, l, w]) => [t, l, w, out([["A", "B"], [t, "x"]].concat(l.map((q) => [q, "x"])), 0, 0)]).filter((x) => J(x[2]) !== J(x[3]));
  check(!off.length, "a cell goes into a workbook as it stands: a quarter, a half and a week as words, a month in figures as that month", J(off));
  const put = (f) => C.grid.map((r, i) => r.concat([i === 1 ? f : ""])), T = (f) => CV.tsheet(CV.table({ k: "table", pc: 1, head: 1, rows: rowsOf(put(f)) }), { name: "T" })["xl/worksheets/sheet1.xml"], one = (x, a) => (new RegExp('<c r="' + a + '"[^>]*>.*?</c>').exec(x) || [""])[0];
  const wrong = C.file.alive.filter(([f, w]) => { const y = out(put(f), 0, 10); return !!(y && y.f != null) !== !!w || /<f[ >]/.test(one(T(f), "K2")) !== !!w; }); check(!wrong.length, "a formula goes alive where another program says the same, else as its result: from a data source's sheet and from a table", J(wrong));
  const x = T("=1"); check(/<v>46027<\/v>/.test(one(x, "C2")) && /<v>46027<\/v>/.test(one(x, "D2")) && /Q1 2026/.test(one(x, "F2")) && /<v>46023<\/v>/.test(one(x, "G2")) && /<v>46054<\/v>/.test(one(x, "J3")) && /3-4/.test(one(x, "J2")), "a table's days go as days, its quarters and codes as their words", J(["C2", "D2", "F2", "G2", "J2", "J3"].map((a) => one(x, a))));
}
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
