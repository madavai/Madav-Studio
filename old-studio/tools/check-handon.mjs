// A dashboard handed on, its pure rules (step HD1 of the ten; docs/briefs/HD1.md): the one rule that cuts a tab into pages for the show, a file's
// Present, the slides and the print (PORTAL.dashfit.pages), the tour of its tabs, and the names of the sheets of its spreadsheet file
// (`sheetNames`, templates/views/lib/widgets/handon.js). Run by tests/test_handon.py; what a person sees is pressed by tools/points.js and the walk's block HD1.
//   node tools/check-handon.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (...a) => fs.readFileSync(path.join(ROOT, "templates", ...a), "utf8"), J = JSON.stringify;
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || extra === undefined ? "" : "  (" + J(extra) + ")")); };
const win = {}; new Function("window", read("dashfit.js"))(win); const F = win.PORTAL.dashfit, pages = F.pages;
const T = (id, y, h, head) => ({ id, y, h, head: !!head });
{
  const two = [T("a", 0, 200), T("b", 0, 200), T("c", 216, 200), T("d", 432, 200)];
  check(J(pages(two, 420)) === J([["a", "b", "c"], ["d"]]), "as many rows to a page as it holds, tiles side by side together", pages(two, 420));
  check(J(pages(two.slice().reverse(), 420)) === J([["b", "a", "c"], ["d"]]) || pages(two.slice().reverse(), 420)[1][0] === "d", "the tiles in the order they stand, whatever order they are handed in");
  check(J(pages([T("tall", 0, 416), T("b", 0, 200), T("c", 216, 200), T("d", 432, 200)], 450)) === J([["tall", "b", "c"], ["d"]]), "a tall tile takes those beside it along: never cut through one");
  check(J(pages([T("a", 0, 200), T("big", 216, 900), T("c", 1132, 200)], 450)) === J([["a"], ["big"], ["c"]]), "a row taller than a page has one of its own");
  check(J(pages([T("a", 0, 200), T("h", 216, 60, true), T("c", 292, 200)], 300)) === J([["a"], ["h", "c"]]), "a heading never ends a page: it goes with what it heads", pages([T("a", 0, 200), T("h", 216, 60, true), T("c", 292, 200)], 300));
  check(J(pages([], 400)) === "[]" && J(pages([T("a", 0, 50)], 400)) === J([["a"]]), "no tile no page; one tile one page");
  const many = Array.from({ length: 166 }, (_, i) => T("t" + i, Math.floor(i / 3) * 216, 200)), P = pages(many, 640), all = [].concat(...P);
  check(all.length === 166 && new Set(all).size === 166 && P.every((p) => p.length <= 9), "166 tiles: each on one page, none left out, none twice", [P.length, all.length]);
}
{
  const src = /  function sheetNames\([\s\S]*?\n  }\n/.exec(read("views", "lib", "widgets", "handon.js"))[0], names = new Function(src + "return sheetNames;")();
  const fits = (L, own) => L.every((n) => n && n.length <= 31 && n === n.trim() && !/[\[\]:*?\/\\'"<>&]/.test(n)) && new Set(L.concat(own || []).map((n) => n.toLowerCase())).size === L.length + (own ? 1 : 0);
  const many = names(Array.from({ length: 166 }, (_, i) => (i % 2 ? "Sales by month and by shop, the whole year" : "Sales")), "Sales");
  check(many.length === 166 && fits(many, "Sales"), "166 tiles, two names between them and one the rows' own: 166 names, none twice, none longer than a sheet may carry", many.slice(0, 6));
  const odd = names(["A/B: what? [50%] *", "SALES", "sales", "", "  ", "'quoted'", "Années & ventes", "[]:*?/\\", "x".repeat(80)], "Rows");
  check(odd.length === 9 && fits(odd, "Rows") && odd[0] === "A B what 50%" && odd[1] === "SALES" && odd[2] === "sales 2" && odd[6] === "Années ventes", "names no sheet may carry are made fit, an empty one gets one, letters alike in another size are told apart", odd);
}
{
  const B = (w, h) => ({ w, h });
  check(J(F.pack([B(592, 400), B(592, 400), B(592, 300)], 700, 16)) === J([[[0, 1]], [[2]]]) && J(F.pack([B(592, 300), B(592, 300), B(592, 300)], 700, 16)) === J([[[0, 1], [2]]]), "the parts of a long chart two side by side, as many rows to a page as it holds");
  check(J(F.pack([B(1200, 900), B(389, 100), B(389, 100), B(389, 100), B(389, 100)], 700, 16)) === J([[[0]], [[1, 2, 3], [4]]]) && J(F.pack([], 700, 16)) === "[]", "a part taller than a page has one of its own, three narrow ones a row; none, no page");
  const src = read("views", "lib", "widgets", "more.js"), of = (n) => new RegExp("  function " + n + "\\([\\s\\S]*?\\n  }\\n").exec(src)[0], later = /  function later\([^\n]*\n/.exec(src)[0], WX = { PORTAL: {} }; new Function("window", "globalThis", "PORTAL", read("exact.js"))(WX, WX, WX.PORTAL); const sheet = new Function("PORTAL", later + of("sheetCols") + "return sheetCols;")(WX.PORTAL);
  const V = { a: 30, b: -4.567, c: null, d: 0 }, col = (o) => Object.assign({ num: true, val: (r) => (V[r] == null ? -Infinity : V[r]) }, o), got = sheet([{ key: "n", label: "Name", val: (r) => r, text: (r) => r.toUpperCase() }, { node: 1, label: "Trend" }, col({ label: "Jan", head: "Jan 2026", text: (r) => (V[r] ? String(V[r]) : "") }), col({ label: "Share", of: 40, text: (r) => (V[r] == null ? "" : "x") })], ["a", "b", "c", "d"]);
  check(J(got.head) === J(["Name", "Jan 2026", "Share"]) && J(got.rows) === J([["A", 30, { v: 0.75, nf: { k: "pct", d: 1 } }], ["B", -4.57, { v: -0.1142, nf: { k: "pct", d: 1 } }], ["C", "", ""], ["D", "", { v: 0, nf: { k: "pct", d: 1 } }]]), "a table's sheet: every column but a drawing, figures as figures, one below zero, an empty one empty, a share as a per cent", got.rows);
  const share = col({ label: "Share", of: 30, text: () => "x" }), first = { key: "n", label: "Name", val: (r) => r, text: (r) => r }, sum = sheet([first, col({ label: "Sum", fig: (r) => (r === "c" ? null : 1) }), share], ["a", "c"], { words: "Total", row: "a" }), n = sheet([first, col({ label: "Sum" })], ["a", "c"], { words: "Count", count: (c, l) => l.length, row: "" });
  check(J(sum.rows) === J([["a", 30, { v: 1, nf: { k: "pct", d: 1 } }], ["c", "", ""], ["Total", 30, { v: 1, nf: { k: "pct", d: 1 } }]]) && J(n.rows[2]) === J(["Count", 2]), "its Total row stands last, a figure that is not there is empty", [sum.rows, n.rows]);
  // which members hold a figure is known of a member alone: never of the rest together or of the total, whose figures stood empty (an Average row, a Total row beside colours by value); a ranked table says the place its tile says
  const has = { a: 1 }, W = { a: 30, b: 0, "~": 12, all: 21 }, k9 = (k) => ({ k, i: ["a", "b", "~"].indexOf(k) }), f9 = { num: true, fig: (r) => (has[r.k] ? W[r.k] : null), val: (r) => W[r.k], text: (r) => String(W[r.k]) };
  const avg = sheet([{ key: "rank", label: "#", num: true, val: (r) => (r.k === "~" ? Infinity : r.i), text: (r) => (r.k === "~" ? "" : String(r.i + 1)) }, { key: "n", label: "Name", val: (r) => r.k, text: (r) => r.k }, Object.assign({ label: "Sales" }, f9), Object.assign({ label: "Share", of: 42 }, f9, { text: (r) => Math.round(W[r.k] / 42 * 100) + "%" })], ["a", "b", "~"].map(k9), { words: "Average", row: { k: "all", i: -1 } }), P1 = (v) => ({ v, nf: { k: "pct", d: 1 } });
  check(J(avg.rows) === J([[1, "a", 30, P1(0.7143)], [2, "b", "", ""], ["", "~", 12, P1(0.2857)], ["", "Average", 21, P1(0.5)]]), "an Average row and all others hold their figures, a member without one is empty, the first place is 1", avg.rows);
  check(J(avg.said()) === J([["#", "Name", "Sales", "Share"], [1, "a", 30, "71%"], [2, "b", "", ""], ["", "~", 12, "29%"], ["", "Average", 21, "50%"]]), "the same for a downloaded page, a share in its tile's words", avg.said());
}
console.log(bad ? bad + " check(s) failed" : "All checks passed"); process.exit(bad ? 1 : 0);
