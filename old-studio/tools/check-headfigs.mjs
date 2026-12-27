// A line of figures is never taken for the names of the columns in silence (step FF1, F537 and F538; decisions 10196 and 10197; templates/ingest.js `leads`, `again`, `apart`, `figured`, `turnedOf`, `placed`): node tools/check-headfigs.mjs [how many files]
// Shapes worked out on paper; then a made family, the same every time (SEED another): names of which two or more are missing, a title of one cell over whole names, a block of its own beside the list, plain lists; as text
// with commas and as a workbook. What each file holds is known as it is made: a file read otherwise than without the step is right by its making, one the reader read right is read the same, cell for cell, a file with such
// names is right or has its right line among those asked; a source read wrong before the step keeps every key when its names come right; and each condition taken out turns it red.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { write, put as cells } from "./workbooks.mjs";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), J = JSON.stringify, enc = (t) => new TextEncoder().encode(t);
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "ingest.js"), "utf8"), swap = (s, a, b) => { if (s.split(a).length !== 2) throw new Error("not once in ingest.js: " + a); return s.replace(a, () => b); };
const load = (src) => { globalThis.PORTAL = {}; new Function(src)(); return PORTAL.ingest; };
const STEP = "&& !long && !out && !none) {", NOW = load(SRC), OLD = load(swap(SRC, STEP, "&& false) {"));
const val = (v) => (/^-?\d+(\.\d+)?$/.test(v) ? +v : v === "" ? null : v), tot = (d, k) => d.rows.reduce((a, q) => a + (q[d.cols.indexOf(k)] || 0), 0);
const say = (d) => d.cols.map((c) => d.labels[c]).join("|") + " # " + d.rows.length + " # " + d.sums.map((k) => tot(d, k)).join(", ");
const bytes = (rows, book) => (book ? write({ sheets: [{ name: "List", cells: cells({}, "A1", rows.map((r) => r.map(val))) }] }) : enc(rows.map((r) => r.join(",")).join("\n") + "\n"));
const read = async (I, rows, book, map) => { try { const g = await I.any(book ? "list.xlsx" : "list.csv", bytes(rows, book), map); return { d: g.data, s: J(g.data), nt: g.notes }; } catch (e) { if (!e || !e.unreadable) throw e; return { s: "refused", nt: {} }; } };
const L = (t) => t.split(" / ").map((r) => r.split(",")), ask = (a) => (a.nt.names && a.nt.names.others ? [a.nt.names.line].concat(a.nt.names.others.map((x) => x.line)).join("+") : "");

// ---- on paper: [the file, what it is read as, the lines asked with the one in force first ("" no question), whether the line is said in words]. Each as text and as a workbook
const BESIDE = "Price sheet,,,,,, / Rate,2,,,,, / May,,,,,, / Item,Units,Price,Worth,Running,, / Pen,1,10,10,10,Biggest,180 / Ink,3,20,60,70,Price of Ink,20 / Pad,6,30,180,250,,";
const SHAPES = [
  ["Town,, / Oslo,A,1 / Rome,B,2 / Lima,A,4", "Town|Column 2|Column 3 # 3 # 7", "1+2"], ["Town,, / Oslo,A,1 / Rome,B,2 / Lima,A,4 / Bern,B,8", "Town|Column 2|Column 3 # 4 # 15", "1+2"],
  [BESIDE, "Item|Units|Price|Worth|Running|Column 6|Column 7 # 3 # 10, 60, 250, 330, 200", "4+5"], ["Item,Units,Price,,, / Pen,1,10,,Biggest,180 / Ink,3,20,,, / Pad,6,30,,,", "Item|Units|Price|Column 4|Column 5|Column 6 # 3 # 10, 60, 180", "1+2"],
  // no word again: nothing proves it, and it is cell for cell a title over names of which one is a figure, so the line it was read from stays and the other is asked
  ["Town,, / Oslo,A,1 / Rome,B,2 / Lima,C,4", "Oslo|A|1 # 2 # 6", "2+1"], ["Report,, / Town,Kind,7 / Oslo,A,1 / Rome,B,2", "Town|Kind|7 # 2 # 3", "2+1"], ["Town,Kind,,, / Oslo,A,1,5,8 / Rome,B,2,6,8 / Lima,C,4,7,7", "Oslo|A|1|5|8 # 2 # 6, 13, 15", "2+1"],
  // a title over names that are figures, evenly apart or not (the first two sent back by the review of 26 December 2026)
  ["Open invoices,,,, / Client,30,60,90,180 / Alma,1,2,3,4 / Bruno,4,5,6,7", "Client|30|60|90|180 # 2 # 5, 7, 9, 11", "2+1"], ["Stock by week,, / Depot,Bay,45 / Kiel,north,3 / Turin,south,5", "Depot|Bay|45 # 2 # 8", "2+1"],
  ["Open invoices,,, / Client,30,60,90 / Ada,1,2,3 / Ben,4,5,7", "Client|30|60|90 # 2 # 5, 7, 10", "2+1"], ["Sales by week,, / Town,1,2 / Oslo,5,1 / Rome,6,2", "Town|1|2 # 2 # 11, 3", "2+1"], ["Open invoices,, / Client,30,60 / Ada,17,55 / Ben,20,52", "Client|30|60 # 2 # 37, 107", "2+1"], ["Town,,, / Oslo,A,4,9 / Rome,B,5,9 / Lima,C,2,4", "Oslo|A|4|9 # 2 # 7, 13", "2+1"], ["Town,Kind,, / Oslo,A,1,2 / Rome,B,5,9 / Lima,C,4,4", "Oslo|A|1|2 # 2 # 9, 13", "2+1"],
  // figures that say what they measure
  ["Price list,, / Kind,Blend,100 g / Tea,Light,5 / Oil,Dark,6", "Kind|Blend|100 g # 2 # 11", "2+1"], ["Town,, / Oslo,A,10 kg / Rome,B,20 kg / Lima,C,5 kg", "Oslo|A|10 kg # 2 # 25", "2+1"],
  // cells left empty in the first rows, one row alone, and a figure below zero
  ["Town,, / Oslo,A, / Rome,B,2 / Lima,A,4", "Rome|B|2 # 1 # 4", "3+1+2"], ["Town,,,, / Oslo,A,,, / Rome,B,2,3,9 / Lima,C,5,7,1", "Rome|B|2|3|9 # 1 # 5, 7, 1", "3+1+2"], ["Town,, / Oslo,,1 / ,B,2 / Lima,A,4", "Oslo|Column 2|1 # 2 # 6", null], ["Town,, / Oslo,A,1", "refused", ""], ["Town,, / Oslo,A,-1 / Rome,B,n/a / Lima,A,4", "Town|Column 2|Column 3 # 3 # 3", "1+2"], ["Town,, / Oslo,A,-1 / Rome,,n/a / Lima,A,4", "Oslo|A|-1 # 2 # 4", "2+1"],
  // the names of the words missing too, under a title: the row between is no row of the list, so the line stays as it was and the title is asked
  ["Open invoices,, / ,,0 / Ada,Riga,39 / Ivo,Riga,5 / Dan,Oslo,7", "Ada|Riga|39 # 2 # 12", null],
  // the file proves it a row of the list: by a word again, by a block of its own beside it
  ["Town,,, / Oslo,A,1,2 / Rome,B,5,9 / Lima,A,4,4", "Town|Column 2|Column 3|Column 4 # 3 # 10, 15", "1+2"], ["Item,Units,Price,Worth,, / Pen,10,20,30,Biggest,40 / Ink,3,5,15,, / Pad,6,2,12,,", "Item|Units|Price|Worth|Column 5|Column 6 # 3 # 19, 27, 57, 40", "1+2"],
  ["Town,,, / Oslo,5,5,5 / Rome,2,6,1", "Oslo|5|5 2|5 3 # 1 # 2, 6, 1", "2+1"], ["Sales by quarter,, / Town,Q1 2026,Q2 2026 / Oslo,5,1 / Rome,6,2", "Town|Q1 2026|Q2 2026 # 2 # 11, 3", ""],
  // words alone: only where a word stands again
  ["Town,, / Oslo,A,x / Rome,B,y / Lima,A,z", "Town|Column 2|Column 3 # 3 # ", "1+2"], ["Report,, / Town,Kind,State / Oslo,A,x / Rome,B,y", "Town|Kind|State # 2 # ", ""],
  // an empty line first; the names said again are no value; a line that says it is a title
  [",, / Town,, / Oslo,A,1 / Rome,B,2 / Lima,A,4", "Town|Column 2|Column 3 # 3 # 7", null], ["Report:,, / Town,Kind,7 / Oslo,A,1 / Rome,B,2", "Town|Kind|7 # 2 # 3", "", 1],
  // years are names over figures that are none, and years over years (a column of years is not added up)
  ["Sales by town,, / Town,2025,2026 / Oslo,5,1 / Rome,6,2", "Town|2025|2026 # 2 # 11, 3", ""], ["Shop,2024,2025,2026 / Oslo,1,2,3 / Rome,2,3,4", "Shop|2024|2025|2026 # 2 # 3, 5, 7", ""], ["Sales by town,, / Town,Kind,2025 / Oslo,A,1 / Rome,B,2", "Town|Kind|2025 # 2 # 3", ""], ["Sales by town,,, / Town,Units,2025,Price / Oslo,3,1,7 / Rome,4,2,8", "Town|Units|2025|Price # 2 # 7, 3, 15", ""], ["Town,, / Oslo,A,2024 / Rome,B,2025 / Lima,A,2026", "Town|Column 2|Column 3 # 3 # ", "1+2"],
  // no names at all, and names that are figures: nothing to ask, said by the line
  ["Oslo,A,1 / Rome,B,2 / Lima,C,4", "Oslo|A|1 # 2 # 6", "", 1], ["Client,30,60,90 / Ada,1,2,3 / Ben,4,5,6", "Client|30|60|90 # 2 # 5, 7, 9", "", 1], ["Town,Kind,Units / Oslo,A,1 / Rome,B,2 / Lima,A,4", "Town|Kind|Units # 3 # 7", ""], ["Town / Oslo / Rome / Oslo", "Town # 3 # ", ""],
  // a title alone on its line: in a text file its line ends there, so it names no table and is not asked; a workbook's row says nothing of how far it goes
  ["Report / Town,30,60 / Oslo,5,1 / Rome,6,2", "Town|30|60 # 2 # 11, 3", ["", "2+1"], [1, 0]],
];
async function shapes(I) { const off = []; for (const [t, want, lines, told] of SHAPES) for (const book of [false, true]) { const a = await read(I, L(t), book), q = ask(a), one = (v) => (Array.isArray(v) ? v[+book] : v); if ((a.d ? say(a.d) : a.s) !== want || (lines === null ? !q : q !== one(lines)) || !!a.nt.named !== !!one(told)) off.push((book ? "workbook " : "") + t + " -> " + (a.d ? say(a.d) : a.s) + " [" + q + "]" + (a.nt.named ? " said" : "")); } return off; }

// ---- the family
let seed = +process.env.SEED || 20261226; const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const int = (a, b) => a + Math.floor(rnd() * (b - a + 1)), of = (l) => l[int(0, l.length - 1)];
const WHO = ["Ada", "Ben", "Cara", "Dan", "Eve", "Finn", "Gus", "Hana", "Ivo", "Jo", "Kim", "Lea", "Max", "Nora"], WHERE = ["Rome", "Oslo", "Bonn", "Graz", "Kiel", "Bern", "Lyon", "Riga"], WORD = ["Client", "Town", "Kind", "State"], FIG = ["Units", "Sales", "Hours", "Price"], TITLE = ["Open invoices", "Client list", "Stock at the year's end"];
function made() {
  const n = int(1, 3), m = int(1, 3), W = n + m, kind = of(["few", "few", "few", "title", "beside", "plain", "years"]), rows = [], few = int(2, 9), whole = WORD.slice(0, n).concat(FIG.slice(0, m)), top = [];
  for (let i = 0; i < few; i++) rows.push(Array.from({ length: W }, (_, c) => (c < n ? (c ? of(WHERE) : WHO[i]) : String(int(1, 60) / (rnd() < 0.2 ? 4 : 1)))));
  let names = whole.slice(), miss = 0, W1 = W; if (kind === "few") { if (W < 3) return made(); miss = int(2, W - 1); names = whole.map((v, c) => (c < W - miss ? v : "")); }
  if (kind === "years") names = whole.map((v, c) => (c < n ? v : String(2024 + c - n)));
  if (kind === "title") { top.push([of(TITLE)].concat(Array(W - 1).fill(""))); if (rnd() < 0.5) names = whole.map((v, c) => (c < n ? v : String(30 * (c - n + 1)))); }
  if (kind === "beside") { if (W < 3 || few < 3) return made(); const k = int(1, few - 1); W1 = W + 2; names = names.concat(["", ""]); rows.forEach((r, i) => { r.push(...(i < k ? [of(["Biggest", "Smallest", "In all"]) + " " + i, String(int(100, 900))] : ["", ""])); }); }
  const label = names.map((v, c) => v || "Column " + (c + 1)), sums = []; for (let c = 0; c < W1; c++) if ((c >= n && c < W) || c === W + 1) sums.push(rows.reduce((a, r) => a + (+r[c] || 0), 0));
  return { kind, book: rnd() < 0.4, all: top.concat([names], rows), at: top.length, names, rows, want: label.join("|") + " # " + rows.length + " # ", sums, again: kind === "beside" || [...Array(n).keys()].some((c) => rows.slice(1).some((r) => r[c] === rows[0][c]) && rows.slice(1).some((r) => r[c] !== rows[0][c])) };
}
const N = +process.argv[2] || 6000, FAM = Array.from({ length: N }, made), show = (f) => f.kind + (f.book ? " workbook" : "") + ": " + J(f.all.map((r) => r.join(",")).join(" / ").slice(0, 260));
const right = (f, d) => !!d && say(d).startsWith(f.want) && d.sums.length === f.sums.length && d.sums.every((k, i) => Math.abs(tot(d, k) - f.sums[i]) < 1e-6);
for (const f of FAM) { f.was = await read(OLD, f.all, f.book); f.wasRight = right(f, f.was.d); }
async function family(I, list) {
  const off = [], n = { mended: 0, offered: 0, asked: 0 }; for (const f of list) {
    const a = await read(I, f.all, f.book), ok = right(f, a.d), q = !!ask(a), old = a.s === f.was.s; if (q) n.asked++;
    if (f.wasRight && !old) { off.push("read right before and otherwise now: " + show(f)); continue; }
    if ((f.kind === "plain" || f.kind === "years") && q) { off.push("a list with whole names is asked about: " + show(f)); continue; }
    if (!ok) { let is = false; for (const x of (a.nt.names || {}).others || []) if (right(f, (await read(I, f.all, f.book, { head: x.at })).d)) is = true; if (!is) off.push("wrong, and its right line not offered: " + show(f) + " -> " + (a.d ? say(a.d) : a.s)); else if (f.again) off.push("a word stands again and the right line is not chosen: " + show(f)); else n.offered++; continue; }
    if (!f.wasRight) { n.mended++; if (!q) off.push("the names were left in silence: " + show(f)); }
  } return Object.assign(n, { off });
}
const s0 = await shapes(NOW); check(!s0.length, SHAPES.length + " shapes worked out on paper, as text and as a workbook: what is read, which lines are asked and which is chosen first, which is only said", s0.join(" ;; "));
const r = await family(NOW, FAM); check(!r.off.length && r.mended > N / 10, "a made family of " + N + " files: " + r.mended + " that lost a row are right with nothing pressed, " + r.offered + " where no word says it have their right line offered, " + FAM.filter((f) => f.wasRight).length + " read right before are read the same, cell for cell; whole names, years too, are never asked about", r.off.length + ": " + r.off.slice(0, 4).join(" ;; "));

// ---- a source read wrong before the step meets the next file: a row more, first, in the middle or last, a figure of its "names" changed or not. Every column keeps its key, its kind and the name a person gave it
async function later(I, list) {
  const off = []; let n = 0, quiet = 0; for (const f of list) if (f.kind === "few" && !f.wasRight && f.was.d) {
    const d = JSON.parse(f.was.s), rows = f.rows.map((r) => r.slice()), k = d.sums[d.sums.length - 1]; if (!d.sums.length || d.cols.length !== f.names.length) continue; n++;
    d.source.line = JSON.parse(J(f.was.nt.line)); d.kinds = { [d.labels[k]]: "avg" }; d.avg = [k]; d.names = { [k]: { from: d.labels[k], to: "Mine" } }; const c = d.cols.indexOf(k); if (n % 3 === 0) rows[0][c] = String(+rows[0][c] + 1); rows.splice(n % 2 ? 0 : rows.length, 0, f.names.map((v, i) => (f.sums.length && i >= f.names.length - f.sums.length ? "7" : i ? "Riga" : "Zoe")));
    const all = [f.names].concat(rows), map = { kinds: d.kinds, names: d.names, line: d.source.line, bides: I.page.bides(d) }; let g = await read(I, all, f.book, map); if (!ask(g)) { const fresh = await read(I, all, f.book); if (g.d && fresh.nt.names && fresh.nt.names.line === 2 && J(g.d.labels) === J(d.labels) && g.d.rows.length === rows.length - 1 && !g.nt.line.by) quiet++; else off.push("not asked: " + show(f)); continue; }
    if (g.nt.names.line !== 1) g = await read(I, all, f.book, Object.assign({ head: 0 }, map)); const al = I.page.align(d, g.d, false, g.nt), e = al.data;
    if (J(e.cols) !== J(d.cols) || al.gone.length || e.rows.length !== rows.length || !(e.avg || []).includes(k) || (e.names[k] || {}).to !== "Mine" || (e.names[k] || {}).from !== "Column " + (c + 1)) { off.push("a column lost what it had: " + show(f) + " -> " + J([e.cols, e.labels, al.gone, e.avg || 0, e.names])); continue; }
    const next = await read(I, all.concat([rows[0].map((v, i) => (i ? v : "Yan"))]), f.book, { kinds: e.kinds, names: e.names, line: g.nt.line, bides: I.page.bides(e) }); if (ask(next) || !next.d || next.d.rows.length !== rows.length + 1) off.push("the file after it is asked again: " + show(f));
  } return { n, quiet, off };
}
const t = await later(NOW, FAM.slice(0, 3000)); check(t.n > 300 && !t.off.length, t.n + " sources read wrong before the step meet a newer file: " + (t.n - t.quiet) + " are asked, every column keeps its key, its kind and the name given, and the file after it is not asked again; " + t.quiet + " whose names nothing in the file proves a row are read as before", t.off.length + ": " + t.off.slice(0, 3).join(" ;; "));

// ---- a title over names that are figures, as `main` reads them (`OLD`): the same rows and sums with nothing pressed, and the next file over that source is read by its own names, unasked, with the line it keeps and without one
const HEADS = [["30", "60", "90"], ["30", "60", "90", "180"], ["2024", "2025"], ["2024"], ["45"], ["1007", "1012", "1031"], ["36", "38", "41"], ["7", "14", "30"], ["5", "10", "20", "50"], ["1.5", "2", "3"], ["100 g", "250 g"], ["5%", "10%"], ["5", "5", "5"], ["Units", "45", "Price"], ["Units", "2025"], ["0", "30"]];
async function titled(I) {
  const off = []; let n = 0; for (const h of HEADS) for (const w of [1, 2, 3]) for (const book of [false, true]) for (const extra of [[], ["North"]]) {
    n++; const W = w + h.length, names = WORD.slice(0, w).concat(h), row = (i) => names.map((_, c) => (c >= w ? String(int(1, 60) / (i % 3 ? 1 : 4)) : c ? of(WHERE) : WHO[i])), rows = Array.from({ length: int(2, 7) }, (_, i) => row(i)), top = [of(TITLE)].concat(extra, Array(Math.max(0, W - 1 - extra.length)).fill("")), all = [top.slice(0, W), names].concat(rows), a = await read(I, all, book), was = await read(OLD, all, book), t0 = J(all.map((r) => r.join(",")).join(" / "));
    if (W < 3) continue; const sums = h.map((_, i) => rows.reduce((q, r) => q + +r[w + i], 0)), is = (d, k) => d.rows.length === k && d.cols.length === W && d.sums.length === h.length && d.sums.every((q, i) => Math.abs(tot(d, q) - sums[i]) < 1e-6);
    if (!was.d || !is(was.d, rows.length)) { if (a.s !== was.s) off.push("otherwise than main: " + t0); continue; } if (a.s !== was.s) { off.push("right on main and otherwise now: " + t0 + " -> " + (a.d ? say(a.d) : a.s)); continue; }
    const more = row(9), next = [all[0], names].concat(rows, [more]), d = JSON.parse(was.s); more.forEach((v, c) => { if (c >= w) sums[c - w] += +v; });
    for (const line of [JSON.parse(J(was.nt.line)), undefined]) { const two = !!(was.nt.names && was.nt.names.others), g = await read(I, next, book, { line, bides: I.page.bides(d) }), al = g.d && I.page.align(d, g.d, false, g.nt); if (!g.d || (ask(g) && (line || !two)) || !is(g.d, rows.length + 1) || al.gone.length || al.fresh.length || J(al.data.labels) !== J(d.labels)) off.push("the next file" + (line ? "" : ", no line kept") + ": " + J(next.map((r) => r.join(",")).join(" / ")) + " -> " + (g.d ? say(g.d) : g.s) + " [" + ask(g) + "]"); }
  } return { n, off };
}
const u = await titled(NOW); check(!u.off.length, u.n + " titles over names that are figures (" + HEADS.length + " kinds, as text and as a workbook): the rows and sums `main` gives, with nothing pressed; the next file is read by the source's own names, unasked", u.off.length + ": " + u.off.slice(0, 3).join(" ;; "));

// an answer holds for the next file, though that one is a kind asked about only since the step: where its lines are no longer a cell too long, and where another name of it is gone and a word now proves the line pressed a row
async function answered(I) {
  for (const [first, next, line, want] of [["Team,Hours,, / Shop,5.5,6.5,7.5 / Smith, John,57,19,55 / Smith, John,18,49,41", "Team,Hours,, / Shop,5.5,6.5,7.5 / Smith,57,19,55 / Smith,18,49,41", 2, "Shop|5.5|6.5|7.5 # 2"], ["Town,Kind, / Oslo,A,1 / Rome,B,2 / Lima,C,4", "Town,, / Oslo,A,1 / Rome,B,2 / Lima,A,4", 2, "Oslo|A|1 # 2"]]) {
    const a = await read(I, L(first), false), x = a.nt.names && [a.nt.names].concat(a.nt.names.others || []).find((q) => q.line === line), b = x && (await read(I, L(next), false, { line: x.is })); if (!b || !b.d || ask(b) || !say(b.d).startsWith(want)) return false;
  } return true;
}
check(await answered(NOW), "an answer given once holds for the next file");

// ---- each condition taken out: red each time
const LOOSE = [
  ["the step itself", STEP, "&& false) {"], ["a word again chooses the line", "&& (again() || apart());", "&& apart();"], ["a block of its own beside the list chooses it", "&& (again() || apart());", "&& again();"],
  ["a row of words needs a word again", "((some && !years) || again())) all2", "true) all2"],
  ["a row that lacks only its figures is a row of the list", "texts.length > 1 && texts.every(function (c) { return wordAt(rows[i], c); }) ? 1 : 0", "0"], ["what stands between the two is a row of the list", "between.every(function (r) { return text(r[0]) !== null ||", "between.every(function (r) { return true ||"],
  ["bare names over a row that leaves a figure without a name are looked for too", "(k < 0 || (some && figs.some(function (c) { return !wordAt(K, c); })))", "(k < 0)"], ["without a proof the line it was read from stays", "&& (again() || apart());", ";"], ["years over other figures are names", "!(aYear(r[c]) && under.some(function (q) { return figAt(q, c) && !aYear(q[c]); }))", "true"],
  ["such a row goes as far as the table", "(few ? goes(K) : W + 1)", "(few ? 1e9 : W + 1)"], ["a line that says it is a title is none", "!r.some(figLike) && bare(r) && ", "!r.some(figLike) && "],
  ["what is read in silence is said", "notes.named = { at: hi", "if (false) notes.named = { at: hi"], ["a line kept unasked is no answer", "if (two.few && !map.line.by && hk > two.at) break;", ""], ["the source's own right names are taken unasked", "hk > two.at) break;", "hk >= two.was) break;"], ["a source that kept no line too", "two.few && two.at === two.was && ((map", "false && ((map"], ["names taken again unasked are no answer", "!quiet && (two.few", "(two.few"], ["an answer is one", "lineKept(best[at], two.few || at > 0)", "lineKept(best[at], two.few)"],
  ["the names come right under the same keys", "if (nt && nt.places) old = placed(old, nt.places);", ""], ["the kinds go with the names", "if (PL) { notes.places = PL; [force, figs, held, bide, chose]", "if (PL) { notes.places = PL; []"], ["a row of the list that changed is known by its places", "if (H.length !== W || fig.indexOf(true) < 0) return null;", "return null;"],
], green = [];
const PART = FAM.slice(0, 1200); for (const [n, a, b] of LOOSE) { const I = load(swap(SRC, a, b)); if (!(await answered(I)) || (await shapes(I)).length || (await titled(I)).off.length || (await family(I, PART)).off.length || (await later(I, PART)).off.length) continue; green.push(n); }
check(!green.length, "red with each condition of the rule taken out (" + LOOSE.length + ")", "stays green without: " + green.join("; "));
console.log(bad ? bad + " check(s) failed" : "all passed"); process.exit(bad ? 1 : 0);
