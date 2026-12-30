// What of a data source leaves the app (step OUT; templates/sourceout.js, templates/sourcepaper.js, the text with commas of PORTAL.sheet): the rules by themselves, with answers worked out beforehand.
//   node tools/check-sourceout.mjs
import fs from "node:fs"; import vm from "node:vm"; import path from "node:path"; import { fileURLToPath } from "node:url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), J = JSON.stringify;
let bad = 0, n = 0; const check = (ok, what, got) => { n++; if (!ok) { bad++; console.log("FAIL " + what + (got === undefined ? "" : "  (" + J(got) + ")")); } };
const G = { console, setTimeout, Promise, TextEncoder }; G.window = G; G.PORTAL = { shell: { lang: { more() {}, t: (x) => x, day: () => "1 January 2026" } }, company: { colours: {} } }; G.document = { documentElement: { lang: "en" }, getElementById: () => ({ textContent: "" }) }; vm.createContext(G);
for (const f of ["sourceout-sentences-french-spanish.js", "sourceout.js", "sourcepaper-sentences-french-spanish.js", "sourcepaper.js"]) vm.runInContext(read(f), G, { filename: f });
const P = G.PORTAL, wait = (fn) => setTimeout(fn, 0);

// ---- 1. hidden and filtered are one rule: a sheet of five rows and a total, six lines with its headings; what is asked of it is `showing`, `order` and `chosen` alone
const NAMES = ["Item", "Region", "Units", "Mine"], X = P.cells = { footRow: (s) => s.foot, rows: (s) => s.n, cols: () => 4, runs: () => null, colId: (s, c) => c, shows: (s, r, c) => NAMES[c], has: (s) => !!s.fm, said: (s, a) => [[(s.empty || []).includes(a) ? "" : "x"]] };
P.formula = { colAZ: (c) => "ABCD"[c] };
// (what does not show is hidden by hand, unless the sheet itself says which rows and columns stand outside its shut groups: `plan`, `open`)
const at = (o) => (X.plan = (s) => s.plan || { rows: o.rows }, X.columns = (s) => s.open || o.cols || [0, 1, 2, 3], { F: { own: (c) => c === 3, found: o.found || null, key: (c) => "k" + c }, api: { sheet: () => o.s, order: () => o.ord || null, showing: () => ({ rows: o.rows, cols: o.cols || [0, 1, 2, 3] }), chosen: () => ({ box: o.box }), place: () => ({ calm: !o.box }) } });
const base = { n: 7, foot: 6 }, R = (o) => P.srcout.reads(at(o), base), O = P.srcout, texts = (r, p, k) => O.told(r, p, k).map((x) => x.t + (x.names ? " " + x.names.join(", ") : ""));
{
  const all = R({ s: base, rows: [0, 1, 2, 3, 4, 5, 6] }), a = O.pick(all, O.first(all));
  check(O.first(all) === "all" && a.foot && J(a.rows) === "[1,2,3,4,5]" && a.cols.length === 4, "nothing out of sight: everything goes, the total row with it", a);
  check(/^Nothing is hidden/.test(O.why(all, "seen")) && /^Choose cells/.test(O.why(all, "cells")), "a choice that would change nothing says why it cannot be made", [O.why(all, "seen"), O.why(all, "cells")]);
  const h = R({ s: base, rows: [0, 1, 2, 4, 5, 6], cols: [0, 1, 3] }), s = O.pick(h, "seen"), e = O.pick(h, "all");
  check(O.first(h) === "seen" && J(s.rows) === "[1,2,4,5]" && J(s.cols) === "[0,1,3]" && !s.foot, "a hidden row and a hidden column stay out by one rule, and so does the total that adds up the row that is not there", s);
  check(J(e.rows) === "[1,2,3,4,5]" && J(e.cols) === "[0,1,2,3]" && e.foot, "Everything holds the hidden row, the hidden column and the total", e);
  check(J(texts(h, s, "values")) === J(["4 of 5 rows, 3 of 4 columns", "1 hidden row stays out.", "This hidden column stays out: Units", "The Total row stays out: it adds up rows that stay out.", "A column worked out here is in the file as its figures: Mine"]), "each thing that stays out is said, and the calculated column", texts(h, s, "values"));
  check(texts(h, e, "values").includes("What is hidden or filtered out on the page is in the file too."), "Everything says that what is hidden goes too", texts(h, e, "values"));
  // a filter lets two rows through, in an order of its own; one of them is hidden by hand: rows are counted on the sheet as it stands (three lines and the total)
  const f = R({ s: { n: 4, foot: 3 }, ord: [5, 2, 6], found: [1, 4], rows: [0, 1, 3] }), fs1 = O.pick(f, "seen");
  check(f.by === 3 && f.hand === 1 && J(fs1.rows) === "[1]" && !fs1.foot, "what a filter hides and what a hand hides are told apart", [f.by, f.hand, fs1.rows]);
  check(O.pick(f, "all").sheet === base && O.pick(f, "all").rows.length === 5, "Everything of a filtered page is the whole sheet, not what the filter left");
  const o = R({ s: base, ord: [5, 4, 3, 2, 1, 6], rows: [0, 1, 2, 3, 4, 5, 6] });
  check(O.first(o) === "all" && O.pick(o, "all").sheet === base && o.by === 0, "an order alone hides nothing, and Everything keeps the order of the page");
  // shut groups fold, they do not hide: their rows and columns go in every way, and it is said; a hidden row or column stays out beside them
  const g = { n: 7, foot: 6, plan: { rows: [1, 2, 3, 4, 5, 6] }, open: [0, 1, 2, 3] }, gr = P.srcout.reads(at({ s: g, rows: [0, 1, 5, 6], cols: [0, 2, 3] }), g), ga = O.pick(gr, "all");
  check(O.first(gr) === "all" && J(ga.rows) === "[1,2,3,4,5]" && ga.cols.length === 4 && ga.foot && O.why(gr, "seen") === "Nothing is hidden or filtered out.", "groups shut and nothing else out of sight: everything goes, the total with it, and there is nothing to choose", [O.first(gr), ga, O.why(gr, "seen")]);
  check(J(texts(gr, ga, "values").slice(0, 2)) === J(["5 rows, 4 columns", "What is folded away in a shut group goes too."]), "that what is folded away goes is said", texts(gr, ga, "values"));
  const g2 = { ...g, plan: { rows: [1, 2, 4, 5, 6] }, open: [0, 1, 3] }, gh = P.srcout.reads(at({ s: g2, rows: [0, 6], cols: [0, 3] }), g2), gs = O.pick(gh, "seen");
  check(O.first(gh) === "seen" && J(gs.rows) === "[1,2,4,5]" && J(gs.cols) === "[0,1,3]" && !gs.foot, "all groups shut, a row and a column hidden: What shows holds every row but the hidden one", gs);
  check(J(texts(gh, gs, "values").slice(0, 5)) === J(["4 of 5 rows, 3 of 4 columns", "1 hidden row stays out.", "This hidden column stays out: Units", "The Total row stays out: it adds up rows that stay out.", "What is folded away in a shut group goes too."]), "each is said for what it is", texts(gh, gs, "values"));
  const gb = P.srcout.reads(at({ s: g, rows: [0, 1, 5, 6], box: [{ r0: 1, r1: 5, c0: 0, c1: 1 }] }), g), gc = P.srcout.reads(at({ s: g, rows: [0, 1, 5, 6], box: [{ r0: 5, r1: 5, c0: 0, c1: 1 }] }), g);
  check(J(O.pick(gb, "cells").rows) === "[1,2,3,4,5]" && texts(gb, O.pick(gb, "cells"), "csv").includes("What is folded away in a shut group goes too.") && !texts(gc, O.pick(gc, "cells"), "csv").includes("What is folded away in a shut group goes too."), "cells chosen across a shut group hold what it folds, and say so only then", [O.pick(gb, "cells").rows, texts(gc, O.pick(gc, "cells"), "csv")]);
  // an empty row at the end of the sheet, as Enter in its last row leaves one; the same with the rows sorted, where it stands first; an empty row between two others stays where it is
  const tail = { n: 7, foot: -1, empty: [3, 6] }, e1 = P.srcout.reads(at({ s: tail, rows: [0, 1, 2, 3, 4, 5, 6] }), tail), e2 = P.srcout.reads(at({ s: tail, ord: [6, 5, 4, 3, 2, 1], rows: [0, 1, 2, 3, 4, 5, 6] }), tail);
  check(e1.n === 5 && O.first(e1) === "all" && J(O.pick(e1, "all").rows) === "[1,2,3,4,5]" && J(O.pick(e2, "all").rows) === "[2,3,4,5,6]" && e2.by + e2.hand + e2.aside === 0, "an empty row at the end is no row of the file nor of its count, in any order", [e1.n, O.pick(e1, "all").rows, O.pick(e2, "all").rows, e2.by, e2.hand, e2.aside]);
  // the cells chosen
  const box = (...l) => l.map((b) => ({ r0: b[0], r1: b[1], c0: b[2], c1: b[3] })), c = (b) => { const r = R({ s: base, rows: [0, 1, 2, 4, 5, 6], cols: [0, 1, 3], box: b }); return [O.why(r, "cells"), O.pick(r, "cells")]; };
  check(J([c(box([1, 3, 0, 2]))[1].rows, c(box([1, 3, 0, 2]))[1].cols]) === "[[1,2],[0,1]]", "of the cells chosen what is hidden among them stays out", c(box([1, 3, 0, 2]))[1]);
  check(J(c(box([1, 2, 0, 0], [1, 2, 3, 3]))[1].cols) === "[0,3]" && J(c(box([1, 1, 0, 1], [5, 5, 0, 1]))[1].rows) === "[1,5]", "two ranges of the same rows, or of the same columns, are one block");
  check(/do not make one block/.test(c(box([1, 2, 0, 0], [4, 5, 1, 1]))[0]) && /^Choose cells/.test(c(box([1, 1, 0, 0]))[0]) && /^Choose cells/.test(c(box([0, 0, 0, 3]))[0]), "ranges that make no block, one cell and headings alone are refused in words");
}

// ---- 2. text with commas: what each cell is written as
{
  const src = read("views/lib/kpihost.js"), a = src.indexOf("  PORTAL.sheet = function"), b = src.indexOf("\n  };", a) + 5; vm.runInContext("(function () {\n" + src.slice(a, b) + "\n})();", G);
  P.zip = { some: 1 }; P.canvas = { csvText: vm.runInContext("(" + /function csvText\(v\) \{.*\}/.exec(read("canvas/tabletools.js"))[0] + ")", G) };
  P.sources = { figWords: (v, nf) => nf.k === "pct" ? v + "%" : nf.k === "cur" ? (v < 0 ? "-" : "") + "$" + Math.abs(v).toFixed(nf.d) : String(v) };
  let out = null; const csv = (row) => { P.sheet({ offer: (name, text, type) => { out = [name, text, type]; } }, "f", "t", ["A, b", "=c"], [row], null, { csv: true }); return out[1].split("\r\n").slice(1).join("\r\n"); };
  const cases = [[["00012"], "00012"], [["12345678901234567890"], "12345678901234567890"], [['say "hi", all'], '"say ""hi"", all"'], [["two\nlines"], '"two\nlines"'], [["Çé 日本"], "Çé 日本"], [[" a"], '" a"'], [["=1+1"], "'=1+1"], [["+33 6 12"], "'+33 6 12"], [["-lead"], "'-lead"], [["@x"], "'@x"],
    [["=A1,B1"], '"\'=A1,B1"'], [["-5.25"], "-5.25"], [[-5.25], "-5.25"], [[0.0000005], "0.0000005"], [[1000], "1000"], [[{ v: -5.25, nf: { k: "cur", d: 2 } }], "-$5.25"], [[{ v: 0.125, nf: { k: "pct" } }], "12.5%"], [[{ v: 46068, d: 1 }], "2026-02-15"], [[{ v: 46068.604166667, d: 2 }], "2026-02-15 14:30"],
    [[{ v: 46054, d: 3 }], "2026-02"], [[{ v: 46054, d: 5 }], "2026-2"], [[{ v: { e: "#N/A" } }], "#N/A"], [[""], ""], [[true], "TRUE"]];
  cases.forEach(([row, want]) => { const got = csv(row); check(got === want, "text with commas: " + J(row[0]) + " is written " + want, got); });
  check(out[0] === "f.csv" && out[1].charCodeAt(0) === 0xfeff && out[1].slice(1).startsWith('"A, b",\'=c\r\n'), "its name, the mark that says which letters it is written in, and headings by the same rule", out[1].slice(0, 30));
}

// ---- 3. on paper: every line of every cell once and in order, no page fuller than it holds, and the count known beforehand
{
  const letters = (t) => Array.from(t).length * 0.5, paper = async (o) => { const x = Object.assign({ notes: [], nums: o.head.map(() => false), letters, name: "N" }, o); return [x, await P.srcpaper.planned(x, wait)]; };
  const whole = (x, p, what) => {
    let next = 0, line = 0, ok = true, full = true; const top = p.headed * p.lh + 10, room = p.H - 60 - top;
    p.pages.forEach((page, i) => { let h = i ? 0 : x.notes.length ? x.notes.length * 18 + 8 : 0; page.forEach(([r, from, many]) => { const all = Math.max(1, ...x.at(r).map((t, c) => P.srcpaper.broken(t, p.inside[c], letters).length)); if (r !== next || from !== line || many < 1) ok = false; line += many; if (line >= all) { if (line > all) ok = false; next++; line = 0; } h += many * p.lh + 9; }); if (h > room + 0.5) full = false; });
    check(ok && next === x.n && line === 0, what + ": every row once, in order, whole", [next, x.n]); check(full, what + ": no page holds more than fits"); check(p.cols.reduce((a, b) => a + b, 0) <= p.W + 0.01, what + ": the columns are no wider than the page", p.cols);
  };
  const row = (i) => ["Item " + i, i % 7 ? "plain" : "words that go on for a good while, so that they need more than the one line there is for them ".repeat(1 + i % 3), String(i * 3)];
  let [x, p] = await paper({ head: ["Item", "Note", "Units"], n: 500, at: row, nums: [false, false, true] }); whole(x, p, "500 rows"); const up = p.pages.length;
  [x, p] = await paper({ head: ["Item", "Note", "Units"], n: 500, at: row, nums: [false, false, true], wide: true, notes: ["a", "b"] }); whole(x, p, "500 rows across, with two sentences on the first page"); check(p.W > p.H && up > 1, "across is wider than high");
  [x, p] = await paper({ head: ["A"], n: 3, at: (i) => [i === 1 ? "x ".repeat(16000) : "y"] }); whole(x, p, "a cell longer than a page"); check(p.pages.length > 1, "it goes on to the next page", p.pages.length);
  [x, p] = await paper({ head: Array.from({ length: 60 }, (v, i) => "Column " + i), n: 40, at: (i) => Array.from({ length: 60 }, (v, c) => "figure " + i * c) }); whole(x, p, "60 columns"); check(p.tight, "so many columns are said to be narrow");
  [x, p] = await paper({ head: ["A"], n: 0, at: () => [] }); check(p.pages.length === 1, "no row: one page with the headings");
  const t = Date.now(); [x, p] = await paper({ head: ["Item", "Note", "Units"], n: 250000, at: (i) => ["Item " + i, "plain", String(i)] }); check(p.pages.reduce((a, q) => a + q.length, 0) === 250000, "250,000 rows are all on a page", p.pages.length); if (process.argv.includes("--time")) console.log(p.pages.length + " pages in " + (Date.now() - t) + " ms");
  const lines = P.srcpaper.broken("one two  three", 3, letters); check(J(lines) === J(["one", "two", "three"]) && J(P.srcpaper.broken("abcdefghij", 2, letters)) === J(["abcd", "efgh", "ij"]) && J(P.srcpaper.broken("a\n\nb", 9, letters)) === J(["a", "", "b"]), "words are broken at a space, a long one inside, an empty line kept", lines);
  const html = P.srcpaper.page(Object.assign(x, { head: ["<b>"], notes: [], t: (q) => q, at: () => ["<script>alert(1)</script>"], n: 1 }), await P.srcpaper.planned(Object.assign(x, { n: 1 }), wait), 0); check(!/<script/.test(html) && /&lt;b&gt;/.test(html), "a person's words are words on the page, never markup", html.slice(0, 200));
}
console.log(bad ? bad + " of " + n + " failed" : "What leaves a data source: " + n + " checks passed"); process.exit(bad ? 1 : 0);
