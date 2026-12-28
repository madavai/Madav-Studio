// The formulas of a made-up workbook whose figure in the app is not the figure the file kept, each held to its reason on paper (step WB1b):
// node tools/check-halves.mjs, run by tests/test_workbook.py. The list of those cells is tests/workbooks.json, kind `result`: a cell with the
// file's figure and the app's, written by `node tools/check-workbook.mjs --write` and held there against the app, cell by cell, in a
// browser. This check reads the same file by itself (its zip and its sheets: nothing of the app's, no engine, no browser) and holds
// every cell of the list to one of two reasons, or it is red:
//
//   half    the cell is ROUND(…, 0) of plain figures, and its first argument, worked out here in whole-number fractions (nothing is
//           rounded anywhere), stands exactly on a half: 155000/12*(1+0.025)*1.2 is 15887.5. Programs differ where a half is reached
//           through fractions: one that rounds the figure its binary arithmetic gave (15887.499999999998) says 15887, and that is what
//           the file kept; the app rounds the fifteen digits a person is shown and says 15888, the answer on paper (a half away from
//           nought). Both figures of the list are held to exactly that.
//   after   the cell's formula reads a cell of the list (a sum, a difference, a share), so it differs by what that cell differs.
//
// And the other way round: every ROUND(…, 0) of the sheet that stands on a half on paper is either on the list or holds the answer on
// paper in the file as well (its arithmetic landed above the half there). A cell that differs for any other reason is a fault of its
// own, and no list allows it.
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
import { unzip } from "./check-deckfile.mjs";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), J = (x) => JSON.stringify(x), ARGS = process.argv.slice(2), LIST = JSON.parse(fs.readFileSync(ARGS[0] === "--list" && ARGS[1] ? ARGS[1] : path.join(ROOT, "tests", "workbooks.json"), "utf8"));      // --list <file>: another list (the unit test plants a cell in a copy)
const ent = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&"), attr = (tag, k) => { const m = new RegExp("(?:^|\\s)" + k + '="([^"]*)"').exec(tag); return m ? ent(m[1]) : ""; };
const colNo = (s) => { let n = 0; for (const ch of s) n = n * 26 + ch.charCodeAt(0) - 64; return n; }, colAZ = (n) => { let t = ""; while (n > 0) { t = String.fromCharCode(65 + (n - 1) % 26) + t; n = Math.floor((n - 1) / 26); } return t; };

// ---- the file: each sheet's cells { address: { f: its formula's words, v: the figure kept } }, and the workbook's names of one cell
function book(bytes) {
  const Z = unzip(bytes), text = (n) => (Z[n] ? Z[n].toString("utf8") : ""), wb = text("xl/workbook.xml"), to = {}, sheets = {}, names = {};
  (text("xl/_rels/workbook.xml.rels").match(/<Relationship\b[^>]*>/g) || []).forEach((r) => { to[attr(r, "Id")] = "xl/" + attr(r, "Target").replace(/^\/?(xl\/)?/, ""); });
  (wb.match(/<(?:\w+:)?sheet\b[^>]*>/g) || []).forEach((s) => {
    const cells = {}, C = /<(?:\w+:)?c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?c>)/g, xml = text(to[attr(s, "r:id")]); let m;
    while ((m = C.exec(xml))) { const a = attr(m[1], "r"), body = m[2] || "", f = /<(?:\w+:)?f\b([^>]*)>([\s\S]*?)<\/(?:\w+:)?f>/.exec(body), v = /<(?:\w+:)?v\b[^>]*>([\s\S]*?)<\/(?:\w+:)?v>/.exec(body); if (a) cells[a] = { f: f ? ent(f[2]) : /<(?:\w+:)?f\b/.test(body) ? "?" : null, v: v ? ent(v[1]) : "", t: attr(m[1], "t") }; }
    sheets[attr(s, "name")] = cells;
  });
  (wb.match(/<(?:\w+:)?definedName\b[^>]*>[^<]*/g) || []).forEach((d) => { const m = /^<[^>]*>'?([^'!]+)'?!\$?([A-Z]{1,3})\$?(\d+)$/.exec(d); if (m && !attr(d, "localSheetId")) names[attr(d, "name").toLowerCase()] = [ent(m[1]), m[2] + m[3]]; });
  return { sheets, names };
}
// ---- whole-number fractions
const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { [a, b] = [b, a % b]; } return a; }, fr = (n, d) => { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return { n: n / g, d: d / g }; };
const dec = (t) => { const m = /^(-?)(\d*)(?:\.(\d+))?$/.exec(String(t).trim()); if (!m || !(m[2] || m[3])) return null; const f = m[3] || ""; return fr(BigInt((m[1] || "") + (m[2] || "0") + f), 10n ** BigInt(f.length)); };
const ops = { "+": (a, b) => fr(a.n * b.d + b.n * a.d, a.d * b.d), "-": (a, b) => fr(a.n * b.d - b.n * a.d, a.d * b.d), "*": (a, b) => fr(a.n * b.n, a.d * b.d), "/": (a, b) => (b.n ? fr(a.n * b.d, a.d * b.n) : null) };
// a formula's words of figures, cells, names and + - * / alone, as a fraction (null: it holds anything else); `cell(name or null, address)` -> the plain figure that cell holds, as its words
function exact(text, cell) {
  const T = []; let i = 0, m; const rest = () => text.slice(i);
  while (i < text.length) {
    if ((m = /^\s+/.exec(rest()))) { i += m[0].length; continue; }
    if ((m = /^\$?([A-Z]{1,3})\$?(\d+)(?![:\dA-Za-z_.(!])/.exec(rest()))) { T.push({ v: cell(null, m[1] + m[2]) }); i += m[0].length; continue; }
    if ((m = /^[A-Za-z_][A-Za-z0-9_.]*(?![A-Za-z0-9_.(!:])/.exec(rest()))) { T.push({ v: cell(m[0], "") }); i += m[0].length; continue; }
    if ((m = /^(?:\d+\.?\d*|\.\d+)(?![\dA-Za-z_.])/.exec(rest()))) { T.push({ v: m[0] }); i += m[0].length; continue; }
    if ((m = /^[-+*\/()]/.exec(rest()))) { T.push({ o: m[0] }); i += 1; continue; }
    return null;
  }
  let p = 0; const is = (o) => T[p] && T[p].o === o;
  const prim = () => { const t = T[p++]; if (!t) throw 0; if (t.o === "(") { const v = sum(); if (!is(")")) throw 0; p++; return v; } if (t.o === "-") { const v = prim(); return fr(-v.n, v.d); } if (t.o || t.v == null) throw 0; const v = dec(t.v); if (!v) throw 0; return v; };
  const term = () => { let a = prim(); while (is("*") || is("/")) { const o = T[p++].o; a = ops[o](a, prim()); if (!a) throw 0; } return a; };
  const sum = () => { let a = term(); while (is("+") || is("-")) { const o = T[p++].o; a = ops[o](a, term()); } return a; };
  try { const v = sum(); return p === T.length ? v : null; } catch (e) { return null; }
}
const num = (t) => { const s = String(t).trim(); return /%$/.test(s) ? Number(s.slice(0, -1)) / 100 : Number(s); }, near = (a, b) => Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));

let bad = 0, cells = 0; const fail = (t) => { bad++; console.log("  FAIL  " + t); };
for (const file of Object.keys(LIST.books)) {
  const held = LIST.books[file], sheets = Object.keys(held).filter((n) => held[n].result); if (!sheets.length) continue;
  const B = book(fs.readFileSync(path.join(ROOT, "tests", "workbooks", file)));
  for (const name of sheets) {
    const C = B.sheets[name], want = held[name].result, at = file + ", " + name + " "; if (!C) { fail(at + "is no sheet of the file"); continue; }
    if (typeof want !== "object") { fail(at + "is held by a count (" + want + "), not cell by cell: write the list anew (node tools/check-workbook.mjs --write)"); continue; }
    // a plain figure a cell holds (no formula, a number): by its address on this sheet, or by a name of the workbook
    const plain = (n, a) => { let c = C[a]; if (n != null) { const d = B.names[n.toLowerCase()]; c = d && B.sheets[d[0]] ? B.sheets[d[0]][d[1]] : null; } return c && c.f == null && (c.t === "" || c.t === "n") && dec(c.v) ? c.v : null; };
    const half = (f) => { const m = /^ROUND\((.*),\s*0\)$/.exec(f || ""), v = m ? exact(m[1], plain) : null; return v && v.d === 2n ? v : null; }, why = {};
    Object.keys(want).forEach((a) => {
      const c = C[a], w = want[a]; if (!c || c.f == null) { fail(at + a + " is on the list and holds no formula in the file"); return; }
      if (!near(num(w[0]), Number(c.v))) { fail(at + a + ": the list says the file kept " + w[0] + ", the file holds " + c.v); return; }
      const v = half(c.f);
      if (v) { const up = v.n > 0n ? (v.n + 1n) / 2n : (v.n - 1n) / 2n, down = v.n > 0n ? (v.n - 1n) / 2n : (v.n + 1n) / 2n; if (Number(w[1]) === Number(up) && Number(c.v) === Number(down)) why[a] = "half"; else fail(at + a + ": on paper " + v.n + "/2; the app must say " + up + " and says " + w[1] + ", the file must hold " + down + " and holds " + c.v); return; }
      const reads = {}; c.f.replace(/(?:'[^']*'|[A-Za-z_][A-Za-z0-9_.]*)!\$?[A-Z]{1,3}\$?\d+(?::\$?[A-Z]{1,3}\$?\d+)?/g, " ").replace(/\$?([A-Z]{1,3})\$?(\d+)(?::\$?([A-Z]{1,3})\$?(\d+))?(?![\dA-Za-z_.(!])/g, (x, c0, r0, c1, r1) => { const ca = colNo(c0), cb = c1 ? colNo(c1) : ca, ra = +r0, rb = r1 ? +r1 : ra; for (let r = Math.min(ra, rb); r <= Math.max(ra, rb); r++) for (let k = Math.min(ca, cb); k <= Math.max(ca, cb); k++) reads[colAZ(k) + r] = 1; return x; });
      if (Object.keys(reads).some((r) => r !== a && want[r])) why[a] = "after"; else fail(at + a + ": the app says " + w[1] + ", the file kept " + w[0] + ", and it neither stands on a half on paper nor reads a cell that differs: " + c.f.slice(0, 60));
    });
    // the other way round: a ROUND of the sheet that stands on a half on paper and is not on the list holds the answer on paper in the file too (there the file's
    // own arithmetic landed above the half, 7892.500000000001, so every program says 7893), and the app says the same (check-workbook holds every cell not listed to the file's figure)
    const upOf = (v) => (v.n > 0n ? (v.n + 1n) / 2n : (v.n - 1n) / 2n), onHalf = Object.keys(C).filter((a) => half(C[a].f)), same = onHalf.filter((a) => !want[a]);
    same.forEach((a) => { const up = upOf(half(C[a].f)); if (Number(C[a].v) !== Number(up)) fail(at + a + " stands on a half on paper (" + C[a].f.slice(0, 50) + "), is not on the list, and the file holds " + C[a].v + " where paper says " + up); });
    const A = Object.keys(want), halves = A.filter((a) => why[a] === "half"), after = A.filter((a) => why[a] === "after"); cells += A.length;
    console.log("  " + (halves.length + after.length === A.length ? "ok    " : "      ") + at + A.length + " formulas are not the file's kept figure: " + halves.length + " stand on a half on paper (" + halves.map((a) => a + " " + want[a][0] + " there, " + want[a][1] + " here").join("; ") + "), " + after.length + " read one of them; of the sheet's " + Object.keys(C).filter((a) => /^ROUND\(/.test(C[a].f || "")).length + " ROUND, " + onHalf.length + " stand on a half on paper, and in " + same.length + " of those the file holds the answer on paper too (" + same.map((a) => a + " " + C[a].v).join(", ") + ")");
  }
}
// the check sees what it is there to see: a half is a half, a figure beside it is none, and what it cannot work out is no answer
{ const c = (n, a) => (n ? { inflation: "0.025", rise: "0.02" }[n.toLowerCase()] : { B11: "155000" }[a]) || null, h = exact("$B11/12*(1+Inflation)*1.2", c), n = exact("$B11/12*(1+Rise)*1.2", c);
  if (!(h && h.d === 2n && h.n === 31775n && n && n.d !== 2n && exact("SUM(B2:B3)", c) === null && exact("B11/(Rise-Rise)", c) === null && exact("B12*2", c) === null)) fail("the fractions: 155000/12*1.025*1.2 is 31775/2, and 1.02 in its place is no half: " + J([h && [String(h.n), String(h.d)], n && [String(n.n), String(n.d)]])); }
console.log(bad ? "\n" + bad + " check(s) failed" : "\nAll checks passed: " + cells + " cells, each with its reason on paper"); process.exit(bad ? 1 : 0);
