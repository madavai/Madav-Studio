// An order to look at changes no figure (step FM2, points F713, F714 and F733): node tools/check-keptorder.mjs (run by tests/test_keptorder.py)
// The rule stands in docs/briefs/FM2-rules.md, its cases in tests/order_cases.json, worked out by hand before the code. A source's columns are laid in another order to look at, and each formula says what it said, on
// one order after another, typed now or kept from before; what is done there (a column put in, taken out, a formula typed, filled, copied, an answer of several cells) is what the same act does in the source's own order.
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), J = JSON.stringify;
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + String(said).slice(0, 1800) + ")")); if (!ok) bad++; };
globalThis.window = globalThis; globalThis.PORTAL = { theme: JSON.parse(read("themes", "house.json")), SIGNS: { EUR: "\u20ac" } };
new Function(fs.readFileSync(path.join(ROOT, "templates", "canvas-model-rounding.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-table-rules.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-app-alone.js"), "utf8") + execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", "canvas.js"], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 }))();
["exact", "grid-pasted-text-split", "grid", "morefns", "morefns-handed", "fillfns", "fillfns-handed", "fpicks-functions-do-examples", "fpicks", "sources-columns-changes-headings", "sources"].forEach((f) => new Function(read("templates", f + ".js"))());
const X = PORTAL.cells, F = PORTAL.formula, C = JSON.parse(read("tests", "order_cases.json")), BASE = [0, 1, 2, 3, 4, 5], G = C.grid;
const cell = (t, was) => (/^=./.test(t) ? (was ? { t: "", fm: t } : { t: "", fm: t, fa: 1 }) : { t }), sheet = (g, was) => X.sheet({ pc: 1, own: "abcd1234", rows: g.map((r) => r.map((t) => cell(t, was))) });
const withE = (f) => G.map((r, i) => (i === 1 ? r.map((t, j) => (j === 4 ? f : t)) : r)), lay = (s, order) => X.laid(s, { order }), slots = (s) => Array.from({ length: X.cols(s) }, (_, c) => X.colId(s, c)), place = (s, slot) => slots(s).indexOf(slot);
// what a sheet holds, by its columns' own numbers
const all = (s, what) => { const o = {}; slots(s).forEach((slot, c) => { o[slot] = Array.from({ length: X.rows(s) }, (_, r) => what(s, r, c)); }); return o; }, same = (a, b) => { const k = Object.keys(a).sort(); return J(k) === J(Object.keys(b).sort()) && k.every((x) => J(a[x]) === J(b[x])); };
{
  const off = [], still = []; let n = 0; for (const was of [0, 1]) for (const [f, w] of C.cases) {
    const s0 = sheet(withE(f), was), first = X.shows(s0, 1, 4); if (first !== w) { still.push([was, f, first, w]); continue; }
    for (const o of C.orders) { const a = lay(s0, o), b = lay(a, C.orders[0]), c = lay(b, BASE), at = (s) => X.shows(s, 1, place(s, 4)); n++; if (at(a) !== w || at(b) !== w || at(c) !== w || X.raw(c, 1, 4) !== X.raw(s0, 1, 4)) off.push([f, o.join(""), at(a), at(b), at(c), X.raw(a, 1, place(a, 4))]); } }
  check(!still.length, C.cases.length + " formulas that count places say what was worked out by hand", J(still)); check(!off.length && n > 200, "and say the same in every order one looks at, one after another and taken off again (" + n + " cases)", J([off.length, off.slice(0, 6)]));
}
// ---- what is done while another order shows. Two measures, neither of them the code's own word: the very sheet written out in the order that shows (`plain1`), where the same act must show the same figures; and the
// source's own order, laid again as a Save lays it, where no figure may be another one
const order1 = (was, now) => { const w = was.filter((x) => now.includes(x)); now.forEach((x, i) => { if (!w.includes(x)) w.splice(i ? w.indexOf(now[i - 1]) + 1 : 0, 0, x); }); return w; };      // where a Save lays the columns: the ones it had, a new one after the one it was put behind
const plain1 = (s) => X.sheet({ pc: 1, own: "abcd1234", rows: Array.from({ length: X.rows(s) }, (_, r) => Array.from({ length: X.cols(s) }, (_, c) => cell(X.raw(s, r, c)))) }), figs = (s) => Array.from({ length: X.rows(s) }, (_, r) => Array.from({ length: X.cols(s) }, (_, c) => X.shows(s, r, c)));
{
  const W = [["Item", "Qty", "Cost", "Price", "Sum", "Twice", "Share", ""], ["Paris", "1", "10", "100", "=SUM(B2:C2)", "=D2*2", "=C2/SUM(C$2:C$5)", ""], ["Rome", "2", "20", "200", "=SUM(B3:C3)", "=D3*2", "=C3/SUM(C$2:C$5)", ""], ["Oslo", "3", "16", "300", "=SUM(B4:C4)", "=D4*2", "=C4/SUM(C$2:C$5)", ""], ["Bonn", "4", "4", "50", "=SUM(B5:C5)", "=D5*2", "=C5/SUM(C$2:C$5)", ""], ["", "=SUM(B2:B5)", "=SUM(C2:D5)", "=MAX(B2:D5)", "", "", "", ""]];
  let seed = 7; const rnd = (n) => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return Math.floor(seed / 65536) % n; }, mix = (l) => { l = l.slice(); for (let i = l.length - 1; i; i--) { const j = rnd(i + 1); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const NEW = ["=SUM(B2:D3)", "=C2+$D$3", "=VLOOKUP(\"Rome\",A2:E5,3,FALSE)", "=SUM(B:C)", "=COUNTIF(C2:E5,\">9\")", "=A2&\"-\"&B2", "=IF(C3>B3,1,0)", "=SUMPRODUCT(B2:B5*C2:C5)"];
  const acts = (m) => { const c = rnd(m), r = 1 + rnd(5), d = rnd(m), t = NEW[rnd(NEW.length)]; return [{ k: "put", at: [r, c], t }, { k: "edit", box: { r0: 1, r1: 4, c0: c, c1: c }, t }, { k: "edit", box: { r0: r, r1: r, c0: Math.min(c, d), c1: Math.max(c, d) }, t }, { k: "insert", what: "col", at: c }, { k: "insert", what: "col", at: m }, { k: "insert", what: "col", at: c, n: 2 }, { k: "delete", what: "col", from: c }, { k: "insert", what: "row", at: r }, { k: "delete", what: "row", from: r },
    { k: "fill", from: { r0: r, r1: r, c0: c, c1: c }, to: { r0: r, r1: 5, c0: c, c1: c } }, { k: "fill", from: { r0: r, r1: r, c0: c, c1: c }, to: { r0: r, r1: r, c0: c, c1: m - 1 } }, { k: "carry", from: { r0: r, r1: r, c0: c, c1: c }, to: [1 + rnd(5), d], copy: true }, { k: "carry", from: { r0: 1, r1: 3, c0: c, c1: c }, to: [2, d], copy: true }, { k: "carry", from: { r0: r, r1: r, c0: c, c1: c }, to: [1 + rnd(5), d] },
    { k: "paste", at: [r, c], text: "5\t=B2+1\n7\t=SUM(B2:C3)" }, { k: "paste", at: [r, m - 1], text: "5\t=B2+1\t=C3" }, { k: "slide", what: "row", x0: c, x1: c, at: r, n: 1 }, { k: "sort", by: [{ c, down: !!rnd(2) }], head: 1 }, { k: "replace", w: "B2", by: "C2" }, { k: "put", at: [r, c], t: String(rnd(90)) }, { k: "move", what: "col", from: c, at: d }]; };
  const off = [], back = [], count = {}; let n = 0, lost = 0;
  for (let turn = 0; turn < 900; turn++) {
    let s = lay(sheet(W), mix(slots(sheet(W)))), was = slots(sheet(W)), p = plain1(s), log = [slots(s).join("")];
    for (let step = 0; step < 3; step++) {
      const L = acts(X.cols(s)), a = L[rnd(L.length)], w1 = X.why(s, a), w2 = X.why(p, a); if (w1 !== w2) { off.push([log, a, "why", w1, w2]); break; } const s1 = X.act(s, a), p1 = X.act(p, a); log.push(a); n++; count[a.k] = 1;
      if (a.k === "move" && s1 !== s) was = slots(s1); else was = order1(was, slots(s1));
      if (J(figs(s1)).includes("#CYCLE!")) break;      // what a ring says goes by the cell asked first, in one order as in the other
      const F1 = figs(s1), F2 = figs(p1); let gone = 0; F2.forEach((l, i) => l.forEach((t, j) => { if (t === "#REF!" && F1[i] && F1[i][j] !== t) { gone++; F2[i][j] = F1[i][j]; } })); lost += gone;      // (written out, a range is several side by side, and one of them taken out whole is #REF!; here it is the range it was, less that column)
      if (J(F1) !== J(F2)) { off.push([log, F1, F2]); break; } if (gone) break;
      const home = lay(s1, was), A = all(s1, X.shows), B = all(home, X.shows); if (J(B).includes("#CYCLE!")) break; if (!same(A, B)) { back.push([log, was.join(), A, B]); break; }
      const again = X.sheet(Object.assign({ rows: Array.from(X.said(home, 0, X.rows(home))), pc: 1, own: "abcd1234" }, X.more(home, 0, X.rows(home)), { cw: undefined })); if (!same(all(home, X.shows), (() => { const o = {}; slots(home).forEach((x, c) => { o[x] = Array.from({ length: X.rows(home) }, (_, r) => X.shows(again, r, c)); }); return o; })())) { back.push(["kept", log]); break; }
      s = s1; p = p1;
    }
  }
  check(!off.length && n > 2000 && lost < n / 10, n + " acts of " + Object.keys(count).length + " kinds done while another order shows give the figures of the same acts on a sheet written out so", J([off.length, off.slice(0, 2)]));
  check(!back.length, "and none of them is another one once the source's own order is laid again, nor as it is kept and read", J([back.length, back.slice(0, 2)]));
}
// ---- an answer of several cells typed while another order shows lies over the cells beside it as they show, and stays there; a column of the reader's own is let go without moving another
{
  const s = lay(X.sheet({ pc: 1, own: "abcd1234", rows: G.map((r) => ["Item", "Qty"].includes(r[0]) ? r.slice(0, 4).concat(["", "", ""]).map((t) => cell(t)) : r.slice(0, 4).concat(["", "", ""]).map((t) => cell(t))) }), [0, 5, 6, 1, 3, 2, 4]), t = X.act(s, { k: "put", at: [1, 1], t: "=A2:A4&\"-\"&D2:E4" });      // F and G stand after Item: free beside each other
  const seen = (q) => [1, 2, 3].map((r) => [X.shows(q, r, 1), X.shows(q, r, 2)].join("|")).join(" "), home = lay(t, X.keptAs(t) || slots(t));
  check(seen(t) === "Paris-1|Paris-100 Rome-2|Rome-200 Oslo-3|Oslo-300" && same(all(t, X.shows), all(home, X.shows)), "an answer of two columns typed in another order lies over the two columns that show there, and stays over them as the source is kept", J([seen(t), X.raw(t, 1, 1), all(home, X.shows)]));
  const own = X.plus(sheet(withE("=SUM(B2:C4)")), 1, (i, r) => (r ? "own" + r : "Mine")), seenOwn = lay(own, [6, 0, 1, 3, 2, 4, 5]), off = X.less(seenOwn), back = lay(off, BASE);
  check(slots(off).join() === "0,1,3,2,4,5" && X.shows(off, 1, 4) === "52" && X.raw(back, 1, 4) === "=SUM(B2:C4)" && X.shows(back, 1, 4) === "52", "the reader's own column, drawn first in the view, is let go: every formula is the words it was", J([slots(off), X.raw(off, 1, 4), X.shows(off, 1, 4), X.raw(back, 1, 4)]));
}
// ---- a formula of another source (F714): it reads the columns as this one is kept, in whatever order its page shows them, before and after a column is put in there; and is said and typed in the letters that show
{
  const ID = "abcd1234", rd = (g) => { const s = sheet(g); s.rd = 1; return s; }, L = { on: null }; F.away({ list: () => [{ id: ID, name: "Src", cols: [] }], turn: () => 1, past: () => [], loops: () => false, key: (i, k) => k, column: () => ({ why: "gone" }), letters: () => L.on, area: () => ({ why: "gone" }) });
  const s = lay(rd(G), C.orders[0]), put1 = (at) => { const t = X.act(s, { k: "insert", what: "col", at }); return lay(t, X.keptAs(t)); }, say = (t, f) => X.reread(t, f, ID, "", ""), T = (a) => "=SUM('#" + ID + "'!" + a + ")";
  const got = [say(put1(3), T("B2:D4")), say(put1(2), T("B2:C4")), say(put1(1), T("B2:C4")), say(put1(5), T("B2:D4")), say(put1(2), T("D2"))];      // it shows Item, Qty, Price, Cost: a column after Price, after Qty, after Item, after Out
  check(J(got) === J([T("B2:E4"), "=SUM(HSTACK('#abcd1234'!B2:B4,'#abcd1234'!D2:D4))", T("C2:D4"), T("B2:D4"), T("E2")]), "a column put in while another order shows: another source's formula takes it in where it was put between two of its columns, and follows them else", J(got));
  L.on = { kept: [0, 1, 3, 2, 4, 5], shown: [0, 1, 3, 2, 4, 5] }; const K = [T("B2:C4"), T("B2:D4"), T("$C$2:$C$4"), "=AVERAGE('#abcd1234'!C:D)", "=VLOOKUP(\"Rome\",'#abcd1234'!A2:D4,4,FALSE)"], W = ["=SUM(HSTACK(Src!B2:B4,Src!D2:D4))", "=SUM(Src!B2:D4)", "=SUM(Src!$D$2:$D$4)", "=AVERAGE(Src!C:D)", "=VLOOKUP(\"Rome\",HSTACK(Src!A2:B4,Src!D2:D4,Src!C2:C4),4,FALSE)"], said = K.map((f) => F.spoken(f)), again = W.map((f) => F.home(f));
  check(J(said) === J(W) && again.every((f, i) => f === K[i]) && F.home("=SUM(Src!B2:C4)") === "=SUM(HSTACK('#abcd1234'!B2:B4,'#abcd1234'!D2:D4))", "said in the letters that show there and typed so again it is the same cells", J([said, again, F.home("=SUM(Src!B2:C4)")])); F.away(null);
}
// ---- 250,000 rows: by counts, never by times
{
  const n = 250000, N = n + 1, rows = [["Item", "Qty", "Cost", "Price", "Out", "At"]]; for (let i = 0; i < n; i++) rows.push(["k" + i, String(i % 7), String(i % 11), String(i % 13), "", (i % 24) + ":30"]);
  const f = ["=SUM(B2:C" + N + ")", "=SUM(B2:INDEX(A2:D" + N + "," + n + ",3))", "=INDEX(9:9,4)", "=SUM(OFFSET(A1,1,2," + n + ",1))", "=MAX(F2:F" + N + ")*24", "=COUNTIF(F2:F" + N + ",\">12:00\")", "=SUMPRODUCT(ISNUMBER(F2:F" + N + ")*1)"]; f.forEach((t, i) => { rows[i + 1][4] = cell(t); });
  const s = X.sheet({ pc: 1, own: "abcd1234", rows }), run = (q) => { const at = F.looked(), v = X.visits ? X.visits() : 0, l = f.map((t, i) => X.shows(q, i + 1, place(q, 4))); return [l, F.looked() - at, (X.visits ? X.visits() : 0) - v]; }, a = run(s), b = run(lay(s, C.orders[0]));
  const viewed = F.viewed; let said = 0; { const q = lay(s, C.orders[0]); F.viewed = (...a) => { said++; return viewed(...a); }; X.act(q, { k: "edit", box: { r0: 1, r1: n, c0: 5, c1: 5 }, t: "=B2+C2" }); F.viewed = viewed; } check(said > 0 && said < 20, "a formula filled down 250,000 rows in another order is read once, not a row at a time (" + said + ")", String(said));
  const sum = (m) => { let t = 0; for (let i = 0; i < n; i++) t += i % m; return t; }; let hours = 0; for (let i = 0; i < n; i++) if (i % 24 >= 12) hours++;
  const want = [sum(7) + sum(11), sum(7) + sum(11), "8", sum(11), "23.5", hours, n].map(String); want[2] = "7";
  check(J(a[0]) === J(want) && J(b[0]) === J(want) && b[1] <= a[1] && a[1] <= 8 * n, "250,000 rows: seven formulas say the same in the kept order and in another one, and look at no cell more (" + a[1] + " and " + b[1] + ")", J([want, a, b]));
}
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
