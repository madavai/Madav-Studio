// A source an older version read wrong is asked about where a cell of its names is written as no name is, and a source that was read right never is (step R-Read-2, F538; decision 10229; templates/ingest.js `asRow`): node tools/check-misread.mjs [how many files]
// On paper first, each as text and as a workbook, met by the source as an older version kept it (its line with no mark, and no line at all); then a made family, the same every time (SEED another), read by the reader as it is and by the
// same reader without the rule, which is the one before the step: a new source is read and asked alike, a source whose names are its file's is asked no more and reads the same, cell for cell, and one asked anew has the right line among
// those asked, by which every row counts and each column keeps its key; the line pressed once holds for the file after. Red with each condition of the rule taken out.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { write, put } from "./workbooks.mjs";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), J = JSON.stringify;
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "ingest.js"), "utf8"), swap = (s, a, b) => { if (s.split(a).length !== 2) throw new Error("not once in ingest.js: " + a); return s.replace(a, () => b); };
const load = (src) => { globalThis.PORTAL = {}; new Function(src)(); return PORTAL.ingest; }, FN = "function asRow(rows, hi) {", NOW = load(SRC), OLD = load(swap(SRC, FN, FN + " return false;"));
const val = (v) => (/^-?\d+(\.\d+)?$/.test(v) ? +v : v === "" ? null : v), L = (t) => t.split(" / ").map((r) => r.split(",")), P = String;
const bytes = (rows, book) => (book ? write({ sheets: [{ name: "List", cells: put({}, "A1", rows.map((r) => r.map(val))) }] }) : new TextEncoder().encode(rows.map((r) => r.join(",")).join("\n") + "\n"));
const read = async (I, rows, book, map) => { try { const g = await I.any(book ? "list.xlsx" : "list.csv", bytes(rows, book), map); return { d: g.data, nt: g.notes }; } catch (e) { if (!e || !e.unreadable) throw e; return { d: null, nt: {}, no: e.message }; } };
const tot = (d, k) => Math.round(1e6 * d.rows.reduce((a, q) => a + (q[d.cols.indexOf(k)] || 0), 0)) / 1e6, say = (d) => (d ? d.cols.map((c) => d.labels[c]).join("|") + " # " + d.rows.length + " # " + d.sums.map((k) => tot(d, k)).join(", ") : "refused");
const ask = (a) => (a.nt.names && a.nt.names.others ? [a.nt.names.line].concat(a.nt.names.others.map((x) => x.line)).join("+") : ""), key = (a) => (a.d ? J([a.d.cols, a.d.labels, a.d.dims, a.d.rows]) : a.no) + ask(a);
// what a newer file is told of the source `a` read: its line as an older version kept it (no mark), none at all, or as it is kept today
const told = (I, a, way) => ({ kinds: a.d.kinds, line: way === "none" ? undefined : way === "silent" ? a.nt.line && { names: a.nt.line.names, months: a.nt.line.months } : a.nt.line, bides: I.page.bides(a.d) });

// ---- on paper: [the file the source was read from, its next file, whether it is asked, what the upper line gives]
const M = "Town,, / ", SHAPES = [
  // a code, one letter alone, a day; a total and a note under the table are no rows of it
  [M + "Oslo,A,1 / Rome,B,2 / Lima,C,4", M + "Oslo,A,1 / Rome,B,2 / Lima,C,4 / Bern,D,8", 1, "Town|Column 2|Column 3 # 4 # 15"], ["Order,, / P-9,Oslo,5 / P-10,Rome,6 / P-11,Lima,7", "Order,, / P-9,Oslo,5 / P-10,Rome,6 / P-11,Lima,7 / P-12,Bern,8", 1, "Order|Column 2|Column 3 # 4 # 26"],
  ["Date,, / 2026-01-05,Oslo,5 / 2026-01-06,Rome,6 / 2026-01-07,Lima,7", "Date,, / 2026-01-05,Oslo,5 / 2026-01-06,Rome,6 / 2026-01-07,Lima,7 / 2026-01-08,Bern,8", 1, null], ["Order,, / P-9,Oslo,5 / P-10,Rome,6 / P-11,Lima,7", "Order,, / P-9,Oslo,5 / P-10,Rome,6 / P-11,Lima,7 / P-12,Bern,8 / Total,,26", 1, "Order|Column 2|Column 3 # 4 # 26"],
  // names that are figures, years, sizes, weeks, quarters, days over figures; one code among words; nothing that says it is a row
  ["Open invoices,,, / Client,30,60,90 / Ada,1,2,3 / Ben,4,5,7", "Open invoices,,, / Client,30,60,90 / Ada,1,2,3 / Ben,4,5,7 / Cid,1,1,1", 0], ["Stock,, / Depot,Bay,45 / Kiel,north,3 / Turin,south,5", "Stock,, / Depot,Bay,45 / Kiel,north,3 / Turin,south,5 / Riga,east,1", 0], ["Stock,, / Town,2025,2026 / Oslo,5,1 / Rome,6,2", "Stock,, / Town,2025,2026 / Oslo,5,1 / Rome,6,2 / Riga,1,1", 0],
  ["Sales,,, / Town,Q1,30,60 / Oslo,5,1,2 / Rome,6,2,3", "Sales,,, / Town,Q1,30,60 / Oslo,5,1,2 / Rome,6,2,3 / Riga,1,1,1", 0], ["Price list,, / Kind,Blend,100 g / Tea,Light,5 / Oil,Dark,6", "Price list,, / Kind,Blend,100 g / Tea,Light,5 / Oil,Dark,6 / Rye,Mild,1", 0], ["Report,, / Grade,Kind,7 / A,x,1 / B,y,2", "Report,, / Grade,Kind,7 / A,x,1 / B,y,2 / C,z,3", 0],
  ["Report,, / Item,A1,7 / Pen,B2,1 / Ink,red,2", "Report,, / Item,A1,7 / Pen,B2,1 / Ink,red,2 / Pad,C3,1", 0], [M + "Oslo,Retail,1 / Rome,Trade,2 / Lima,Export,4", M + "Oslo,Retail,1 / Rome,Trade,2 / Lima,Export,4 / Bern,Online,8", 0],
  // one row alone says nothing of a column
  [M + "Oslo,A,1 / Rome,B,2", M + "Oslo,A,1 / Rome,B,2", 0]];
async function paper(I) {
  const off = []; for (const [was, next, asked, gives] of SHAPES) for (const book of [false, true]) { const a = await read(OLD, L(was), book); for (const way of ["silent", "none"]) {
    const b = await read(I, L(next), book, told(I, a, way)); if ((ask(b) === "2+1") !== !!asked || (!asked && key(b) !== key(await read(OLD, L(next), book, told(OLD, a, way))))) { off.push(next + " " + way + " [" + ask(b) + "] " + say(b.d)); continue; } if (!asked) continue;
    const c = await read(I, L(next), book, { ...told(I, a, way), head: 0 }), al = c.d && I.page.align(a.d, c.d, false, c.nt).data; if (!al || (gives && say(al) !== gives) || a.d.cols.some((k) => !al.cols.includes(k)) || al.rows.length !== b.d.rows.length + 1) off.push("the upper line of " + next + " " + way + " -> " + say(al));
    for (const x of [c, { d: b.d, nt: { line: b.nt.names.is } }]) { const y = await read(I, L(next + " / Kiel,E,9"), book, told(I, x, "today")); if (ask(y)) off.push("asked again once answered: " + next + " " + way); }
  } } return off;
}
let o = await paper(NOW); check(!o.length, "on paper: " + SHAPES.length + " sources as an older version kept them, as text and as a workbook; asked where a cell of the names is a day or a code of its column, by the upper line every row and every key, the answer held for the next file", o.slice(0, 3).join(" ;; "));

// ---- the family
let seed = +process.env.SEED || 20261227; const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }, int = (a, b) => a + Math.floor(rnd() * (b - a + 1)), of = (l) => l[int(0, l.length - 1)];
const WHO = "Ada Ben Cara Dan Eve Finn Gus Hana Ivo Jo Kim Lea Max Nora".split(" "), COLS = [["Client", (i) => WHO[i % 14]], ["Town", () => of(["Rome", "Oslo", "Bonn", "Graz", "Kiel"])], ["Kind", () => of(["Retail", "Trade", "Export"])], ["Order", (i) => "P-" + (97 + i)], ["Grade", () => of(["A", "B", "C", "D"])], ["Country", () => of(["DE", "FR", "IT"])], ["Date", (i) => "2026-01-" + P(5 + i).padStart(2, "0")], ["Day", (i) => P(5 + i).padStart(2, "0") + ".02.2026"], ["Quarter", () => of(["Q1", "Q2", "Q3", "Q4"])]];
const FIGS = [["30", "60", "90"], ["2025", "2026", "2027"], ["2026", "2025", "2024"], ["45", "7", "12"], ["1", "2", "3"], ["0.5", "1.5", "2.5"], ["-10", "0", "10"], ["4711", "3020", "5500"], ["100 g", "250 g", "500 g"], ["$10", "$20", "$50"], ["Q1", "Q2", "Q3"], ["A", "B", "C"], ["2026-01-05", "2026-01-06", "2026-01-07"], ["KW1", "KW2", "KW3"], ["Jan 2026", "Feb 2026", "Mar 2026"]];
function made() {
  const shape = of(["figures", "figures", "figures", "missing", "missing", "again", "plain", "none", "beside", "short"]), n = int(1, 3), m = int(1, 3), W = n + m, C = []; while (C.length < n) { const c = of(COLS); if (!C.includes(c)) C.push(c); }
  const few = shape === "short" ? int(1, 2) : int(3, 8), row = (i) => C.map((c) => c[1](i)).concat(Array.from({ length: m }, () => P(int(1, 60)))), rows = Array.from({ length: few }, (_, i) => row(i)), more = row(few); if (shape === "again") rows.push(rows[0].slice());
  let names = C.map((c) => c[0]).concat(["Units", "Sales", "Hours"].slice(0, m)), top = [], add = rnd(), next = add < 0.5 ? rows.concat([more]) : add < 0.7 ? [more].concat(rows) : add < 0.9 ? rows.slice().reverse().concat([more]) : rows.slice(1).concat([more]);
  if (shape === "figures" || shape === "short") { names = names.slice(0, n).concat(of(FIGS).slice(0, m)); top = [[of(["Open invoices", "Report", "Town"])].concat(Array(W - 1).fill(""))]; } if (shape === "missing" && W > 2) names = names.map((v, c) => (c < W - Math.min(2, W - 1) ? v : "")); if (shape === "none") names = null;
  let out = [rows, next]; if (shape === "beside") { const k = int(1, few - 1); names = names.concat(["", ""]); top = [["Price sheet"].concat(Array(W + 1).fill(""))]; out = out.map((l) => l.map((r, i) => r.concat(i < k ? ["Biggest " + i, P(int(100, 900))] : ["", ""]))); }
  if (rnd() < 0.15) out = out.map((l) => l.concat([["Total"].concat(Array(out[0][0].length - 2).fill(""), "99")])); return { shape, book: rnd() < 0.4, names, files: out.map((l) => top.concat(names ? [names] : [], l)), top: top.length };
}
const N = +process.argv[2] || 1500, FAM = Array.from({ length: N }, made);
for (const f of FAM) { f.was = await read(OLD, f.files[0], f.book); f.right = !!f.was.d && !!f.names && f.was.nt.line && J(f.was.nt.line.names) === J(f.names.filter(Boolean).map((t) => t.toLowerCase())) || !!(f.was.nt.line && f.was.nt.line.months); if (f.was.d) { f.then = {}; for (const w of ["silent", "none", "today"]) f.then[w] = await read(OLD, f.files[1], f.book, told(OLD, f.was, w)); } }
async function family(I, list) {
  const off = [], n = { right: 0, asked: 0 }; for (const f of list) {
    const a = await read(I, f.files[0], f.book); if (key(a) !== key(f.was)) { off.push("a new source otherwise: " + J(f.files[0])); continue; } if (!a.d) continue; if (f.right) n.right++;
    for (const w of ["silent", "none", "today"]) { const b = await read(I, f.files[1], f.book, told(I, a, w)); if (key(b) === key(f.then[w])) continue; if (f.right) { off.push("a source read right, otherwise with its next file: " + J(f.files) + " " + w); continue; } n.asked++; if (f.names && !(b.nt.names || { others: [] }).others.some((x) => x.at === f.top)) off.push("the right line is not among those asked: " + J(f.files[1])); }
  } return { off, n };
}
const F = await family(NOW, FAM); check(!F.off.length && F.n.asked > 10 && F.n.right > N / 2, N + " ordinary files: a new source as before; of " + F.n.right + " read right none is asked and each reads its next file as before; asked anew " + F.n.asked + " times, the right line among those asked", J(F.n) + " " + F.off.slice(0, 2).join(" ;; "));

// ---- each condition taken out: red each time
const LOOSE = [["the rule itself", FN, FN + " return false;"], ["every cell of the column is written so", "return l.length > 1 && l.every(is); });", "return l.length > 1 && l.some(is); });"], ["one cell alone is no column", "return l.length > 1 && l.every(is); });", "return l.length > 0 && l.every(is); });"], ["a day over days is no name", "day(v) ? day : code(v)", "code(v)"],
  ["a word says nothing", ': "";\n    }', ': "w";\n    }'], ["one letter alone", '? "a" : /\\d/', '? "" : /\\d/'], ["numbers of any length are one code", 't.replace(/[0-9]+/g, "9")', 't.replace(/[0-9]/g, "9")'], ["a total under the table is no row of it", "!r.some(totalWord) && ", ""], ["a source that kept no line too", "!(two.few && asRow(best, hi)) && ", ""], ["the line kept without a mark", "if (hk === two.at && two.few && !map.line.by && asRow(best, hk)) break; ", ""], ["an answer is one", "two.few && !map.line.by && asRow(best, hk)", "two.few && asRow(best, hk)"]], green = [];
for (const [n, a, b] of LOOSE) { const I = load(swap(SRC, a, b)); if ((await paper(I)).length || (await family(I, FAM.slice(0, 500))).off.length) continue; green.push(n); }
check(!green.length, "red with each condition of the rule taken out (" + LOOSE.length + ")", "stays green without: " + green.join("; ")); console.log(bad ? bad + " check(s) failed" : "all passed"); process.exit(bad ? 1 : 0);
