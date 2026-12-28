// Tables as they were kept before step TE1d (per cent the spreadsheet way), and what each of them showed then: read by
// tools/check-cells.mjs (part 17), check-store.mjs and check-tables.mjs. `BEFORE` is tests/percent-before.json: [{ name, q: the table as it was
// kept, was: what `shown` answered }], written once by the rules as they stood on `main` before the step (6bf10cb1), never by the rules
// under check: a table added later is recorded with that commit's templates/ checked out (node tools/percent-before.mjs --record).
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const HERE = path.dirname(fileURLToPath(import.meta.url)), FILE = path.join(HERE, "..", "tests", "percent-before.json");
export const BEFORE = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : [];
const PAL = { brand: "#336699", strong: "#224466", deep: "#112233", grey: "#808080", dark: "#111111", white: "#FFFFFF", ok: "#118844", warn: "#CC8800", bad: "#CC2222" };
const round = (x) => JSON.parse(JSON.stringify(x === undefined ? null : x, (k, v) => (typeof v === "number" ? +v.toPrecision(9) : v)));
// everything a table shows, wherever it is read: each cell's words and marks, whole and as its filters and groups show it, the rows shown, what
// its values light, a chart's figures from it, a filter's list, the text file and the spreadsheet file (its cells and formats)
export function money(fn) { const P = globalThis.PORTAL, had = P.SIGNS, sign = P.sign; P.sign = null; P.SIGNS = { EUR: "\u20ac", USD: "$", GBP: "\u00a3" }; try { return fn(); } finally { P.SIGNS = had; P.sign = sign; } }      // the app's signs of money, whatever a check set
export function shown(C, q) { return money(() => said(C, q)); }
function said(C, q) {
  const T = C.table(q), V = C.tview(T), say = (S) => S.map((r) => r.map((s) => [s.t, s.red ? "red" : "", s.total ? "total" : "", s.err || ""].filter(Boolean).join("|"))), L = C.tlook(V, PAL, "#FFFFFF");
  const book = C.sheet && C.tsheet(Object.assign({ w: 6, h: 2 }, T), { sign: "$" }), S = C.tshow(T);
  return round({ say: say(C.tsay(T, { sign: "$" })), view: say(C.tsay(V, { sign: "$" })), rows: S.rows,
    look: L.cell.map((r) => r.map((c) => [c.fill && [c.fill.c, c.fill.a], c.bar && c.bar.v, c.icon && c.icon.lv, c.spark && c.spark.v, c.lit || null])),
    figs: C.tfigs(T, {}), lists: T.rows[0].map((x, c) => C.tvals(T, c).map((v) => [v.say, v.n])), csv: C.tcsv(T),
    file: book && [book["xl/worksheets/sheet1.xml"].replace(/^[\s\S]*<sheetData>|<\/sheetData>[\s\S]*$/g, "").replace(/(<f>SUBTOTAL[^<]*<\/f>)<v>[^<]*<\/v>/g, "$1"), book["xl/styles.xml"]] });
}
// what a table of `BEFORE` shows otherwise than it did: the parts of `shown` that differ (none: []). A filter's list names one shown word once
// now, where "25" and "25%" stood in it as two lines both saying 25% (counted together here). What no reading gives again is named in LEFT:
// the part, and why
export const LEFT = {
  "formulas beside and over them": { say: "a total over a plain figure and a per cent is the words it showed, no longer worked out", view: "the same", file: "the same" },
  "a per cent and a plain figure in one column, a total": { say: "the same", view: "the same", file: "the same" },
  "decimals and below zero": { lists: "12% below zero typed two ways is one line of the list, as 29% is" },
  "a merged cell": { figs: "a per cent that names a chart's row is named with its sign, as its cell shows it" }
};
// a kept spreadsheet file with each cell's own format in the place of its number in the file: [address, bold, code, the cell]
export function cellsOf(file) {
  const tidy = (t) => t.replace(/&quot;/g, '"').replace(/&amp;/g, "&"), code = {}; for (const m of file[1].matchAll(/<numFmt numFmtId="(\d+)" formatCode="([^"]*)"/g)) code[m[1]] = tidy(m[2]);
  const xf = [...(/<cellXfs[\s\S]*?<\/cellXfs>/.exec(file[1]) || [""])[0].matchAll(/<xf numFmtId="(\d+)" fontId="(\d+)"/g)].map((m) => [m[2], code[m[1]] || ""]);
  return [...file[0].matchAll(/<c r="([A-Z]+\d+)"((?: [a-z]+="[^"]*")*)(\/>|>[\s\S]*?<\/c>)/g)].map((m) => { const s = / s="(\d+)"/.exec(m[2]), f = s ? xf[+s[1]] : ["0", ""]; return [m[1], f[0], f[1], m[2].replace(/ s="\d+"/, "") + m[3]]; });
}
// the record was written by a writer that named no decimals where a cell's form says none (162.5% as "0%", a quarter under Number as "#,##0"): a file is held here by its cells, their values, their bold and their
// forms, the decimals aside (step HF2); how many each cell's form names is held by `check-canvas.mjs` against the words the table shows
const fileOf = (f) => f && [f[0].replace(/ s="\d+"/g, ""), cellsOf(f).map((c) => [c[0], c[1], c[2].replace(/\.0+/g, "").replace(/#,##0/g, "0")])];
export function differs(C, x, q) {
  const now = shown(C, q || x.q), J = JSON.stringify, at = (k, v) => (k === "file" ? fileOf(v) : k !== "lists" ? v : v.map((c) => { const m = {}; c.forEach((y) => { m[y[0]] = (m[y[0]] || 0) + y[1]; }); return Object.keys(m).sort().map((t) => [t, m[t]]); }));
  const bare = (v) => J(v).replace(/\|total/g, "");
  return Object.keys(x.was).filter((k) => J(at(k, now[k])) !== J(at(k, x.was[k])) && !(LEFT[x.name] && LEFT[x.name][k] && ((k !== "say" && k !== "view") || bare(now[k]) === bare(x.was[k])))).map((k) => k + ": was " + J(x.was[k]).slice(0, 300) + " now " + J(now[k]).slice(0, 300));
}
if (process.argv[2] === "--record") {
  const { load } = await import("./check-canvas.mjs"), C = load(), P = { k: "pct" }, R = (rows) => rows.map((r) => r.map((c) => (typeof c === "string" ? { t: c } : c))), p = (t, o) => ({ t, nf: Object.assign({ k: "pct" }, o) }), f = (fm, nf) => Object.assign({ t: "", fm }, nf ? { nf } : {});
  const col = (cells, o, head) => Object.assign({ rows: R([["Item", head || "Share"]].concat(cells.map((c, i) => ["Item " + (i + 1), c]))), head: 1 }, o);
  const plain = ["25", "30", "7.5", "100"].map((t) => p(t)), typed = ["25%", "30%", "7.5%", "100%"];
  const LIST = {
    "plain figures under a per cent format": col(plain), "per cents typed, no format": col(typed), "per cents typed under a per cent format": col(typed.map((t) => p(t))),
    "both ways of typing in one column, a total": col([p("25"), p("30%"), p("12.5"), "5%", { t: "" }], { total: 1 }),
    "a total of each": { head: 1, total: 1, rows: R([["Item", "A", "B", "C"], ["x", p("25"), "10%", p("10.25%")], ["y", p("30.5"), "12.5%", p("20")], ["Total", "", "", ""]]) },
    "every way a figure is typed": col(["1,234", "-25", "(25)", "25.50", "0.5", "0", ".5", "1.2k", "3M", "€25", "25 €", "USD 25", "25 USD", "1 234", "12,5", "1'000.25", "n/a", "", " 40 ", "-0", "0.0049", "33.333333333", "-7 %", "+8%", "(9%)", "1,234.5%"].map((t) => p(t))),
    "decimals and below zero": col([p("25", { d: 2 }), p("33.337", { d: 1 }), p("-12", { ng: "b" }), p("-12%", { ng: "rb", d: 1 }), p("-0.4", { d: 0, ng: "r" }), p("28.5", { d: 0 }), p("28.5%", { d: 0 }), p("1.005", { d: 2 })]),
    "a per cent typed under another format": col([{ t: "25%", nf: { k: "num" } }, { t: "12.5%", nf: { k: "cur", d: 2 } }, { t: "1,500%", nf: { k: "short" } }], { total: 1 }),
    "formulas beside and over them": { head: 1, total: 1, rows: R([["Price", "Off", "Off again", "Left", "Rate", "Sum of rates"], ["200", p("25"), "25%", f("=A2-A2*B2/100"), f("=A2/1000", P), f("=SUM(B$2:B$3)")], ["80", p("7"), p("7%"), f("=A3*C3"), f("=B3/100", P), f("=AVERAGE(C2:C3)", P)], ["", "", "", "", "", ""]]) },
    "formulas that ask": { head: 1, rows: R([["Rate", "Is it", "Count", "Words", "Again"], [p("29"), f("=IF(A2>=29,\"yes\",\"no\")"), f("=COUNTIF(A2:A4,\">28\")"), f("=\"At \"&A2"), f("=A2", P)], [p("7"), f("=A3=7"), f("=SUMIF(A2:A4,7)"), f("=ROUND(A3*1.1,1)"), f("=MAX(A2:A4)")], [p("57"), f("=A4/A2"), f("=A4-A2"), f("=A4&\"\""), f("=A4%", P)]]) },
    "a result a file saved": col([{ t: "25%", fm: "=[1]x", ff: 1, nf: P }, { t: "30", fm: "=[1]y", ff: 1, nf: P }, p("5")], { total: 1 }),
    "a formula that points at itself": col([f("=B2", P), p("5"), f("=1/0", P)]),
    "a number format's own per cent in a sum formula": { head: 1, rows: R([["A", "B"], [{ t: "25%", nf: { k: "num" } }, f("=A2*4")], [{ t: "10%", nf: { k: "cur" } }, f("=A2+A3")]]) },
    "a total written as a per cent under plain figures": col(["25", "30"].concat([{ t: "", nf: P }]), { total: 1 }),
    "a total written as a number under per cents": col([p("25"), p("30"), { t: "", nf: { k: "num" } }], { total: 1 }),
    "a total typed over": col([p("25"), p("30"), p("55")], { total: 1 }),
    "a per cent and a plain figure in one column, a total": col(["25%", "30", { t: "" }], { total: 1 }),
    "a merged cell": { head: 1, total: 1, rows: R([["A", "B", "C"], [{ t: "25", cs: 2, nf: P }, "", "1"], ["x", p("30"), "2"], ["Total", "", ""]]) },
    "words with looks of their own": col([{ t: "25.5", nf: P, runs: [{ b: 1, t: "25" }, { t: ".5" }] }, { t: "(25)", nf: P, runs: [{ i: 1, t: "(2" }, { t: "5)" }] }, { t: "2.5k", nf: P, runs: [{ i: 1, t: "2.5" }, { t: "k" }] }]),
    "a heading cell and a figure's role": col([{ t: "25", nf: P, r: "h" }, { t: "30", nf: P, r: "v" }], { cv: [{ c: 1, k: "bars" }] }),
    "groups by a per cent typed": { head: 1, rows: R([["Rate", "N"], ["10%", "1"], ["10%", "2"], ["20%", "3"]]), gb: { c: 0, shut: ["20%"] } },
    "a list and ticks": { head: 1, rows: R([["A", "B"], [p("25"), "TRUE"], [p("50"), "1"], [p(""), ""]]), dv: [{ c: 0, k: "list", v: ["25", "50", "75"] }, { c: 1, k: "tick" }] },
    "tall and far from the first": Object.assign(col(Array.from({ length: 40 }, (x, i) => p(String(i * 2.5)))), { band: 1, total: 0, fzr: 1 }),
    "a table of no per cent": { head: 1, total: 1, fr: 1, rows: R([["A", "B"], ["5", { t: "12", nf: { k: "num", d: 1 } }], ["12", "x"], ["", ""]]), fl: [{ c: 0, k: "gt", a: 4 }], cv: [{ c: 0, k: "hi", op: "gt", a: 10 }] },
    "a linked table": Object.assign(col(plain, { total: 1 }), { ln: { s: "abcd1234", h: "x1" } }), "no table to speak of": { rows: [] }
  };
  [["scale", {}], ["bars", {}], ["icons", {}], ["top", { n: 2 }], ["top", { n: 1, low: 1 }], ["dup", {}], ["hi", { op: "gt", a: 25 }], ["hi", { op: "lt", a: 30 }], ["hi", { op: "bt", a: 7.5, b: 25 }], ["hi", { op: "has", w: "2" }]].forEach((r, i) => {
    LIST["colour by value " + i + ": plain"] = col(plain.concat([p("25")]), { cv: [Object.assign({ c: 1, k: r[0] }, r[1])] }); LIST["colour by value " + i + ": typed"] = col(typed.concat(["25%"]), { cv: [Object.assign({ c: 1, k: r[0] }, r[1])] });
    LIST["colour by value " + i + ": both"] = col([p("25"), "25%", p("30%"), p("7.5"), p("100")], { cv: [Object.assign({ c: 1, k: r[0] }, r[1])] });
  });
  LIST["a small line of the row's per cents"] = { head: 1, rows: R([["A", "B", "C", "Way"], [p("5"), p("10%"), p("7"), ""], [p("50"), p("10"), "70%", ""]]), cv: [{ c: 3, k: "spark" }] };
  [{ k: "v", v: ["25", "100"] }, { k: "gt", a: 25 }, { k: "lt", a: 30 }, { k: "bt", a: 7.5, b: 25 }, { k: "top", n: 2 }].forEach((r, i) => {
    LIST["a filter " + i + ": plain"] = col(plain.concat([p("")]), { fr: 1, total: 1, fl: [Object.assign({ c: 1 }, r)] });
    LIST["a filter " + i + ": both"] = col([p("25"), "25%", p("30%"), p("7.5"), p("100"), p("")], { fr: 1, total: 1, fl: [Object.assign({ c: 1 }, r)] });
  });
  LIST["a filter: a per cent and a plain figure in one column"] = col(["25%", "30", "5", "40%"], { fr: 1, fl: [{ c: 1, k: "gt", a: 28 }] });
  LIST["groups with subtotals"] = { head: 1, total: 1, rows: R([["Team", "Share", "Rate"], ["A", p("25"), "10%"], ["A", p("30%"), "20%"], ["B", p("7.5"), "5%"], ["Total", "", ""]]), gb: { c: 0, shut: ["B"] } };
  LIST["hidden rows and columns"] = { head: 1, total: 1, rows: R([["Team", "Share", "Rate"], ["A", p("25"), "10%"], ["A", p("30%"), "20%"], ["B", p("7.5"), "5%"], ["Total", "", ""]]), hr: [2], hc: [0], cv: [{ c: 1, k: "hi", op: "gt", a: 20 }] };
  fs.writeFileSync(FILE, "[\n" + Object.keys(LIST).map((k) => JSON.stringify({ name: k, q: LIST[k], was: shown(C, LIST[k]) })).join(",\n") + "\n]\n");
  console.log(Object.keys(LIST).length + " tables recorded");
}
