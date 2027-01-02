// A formula follows what it reads, whatever was done before (step R-Form-2, points F451, F452, F499): node tools/check-formfollow.mjs (run by tests/test_formfollow.py)
// Part 1: small sheets with the formulas people keep (a running total, a share of the total, a look-up, a change on the row above, a cell held by its $, one that reads another formula), and every order of up to
// three acts on them: typed, pasted, filled down, filled over the whole column, a word turned into a figure and back, a row put in or taken out, sorted, filtered, hidden, Undo, Redo, kept and read again. After each
// act every cell says what the very same sheet says that is worked out from nothing, and what the plain rule says of the rows themselves (`told`, no engine in it).
//   --of <folder>   the same asked of another checkout of the app;  --deep   four acts in a row (by hand, some minutes)
import fs from "fs"; import path from "path"; import { execFileSync } from "child_process"; import { fileURLToPath } from "url";
const HERE = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), arg = (k) => { const i = process.argv.indexOf(k); return i < 0 ? "" : process.argv[i + 1] || "1"; }, ROOT = arg("--of") ? path.resolve(arg("--of")) : HERE, DEEP = process.argv.includes("--deep") ? 4 : 3;
let bad = 0, n = 0; const check = (ok, name, said) => { n++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), J = JSON.stringify, script = (name) => execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", name], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 });
globalThis.window = globalThis; globalThis.PORTAL = { theme: JSON.parse(read("themes", "house.json")) };
new Function(script("canvas-model-rounding.js") + script("cells-table-rules.js") + script("cells-app-alone.js") + script("canvas.js"))(); for (const f of ["morefns.js", "morefns-handed.js", "fillfns.js", "fillfns-handed.js", "fpicks-functions-do-examples.js", "fpicks.js", "exact.js", "names-value-named-ordered.js", "names.js", "profile-findings-facts-said.js", "profile.js", "grid-pasted-text-split.js", "grid.js"]) new Function(read("templates", f))();
for (const f of ["filters-filter-said-words.js", "filters.js", "ledger.js", "ingest-file-plain-values.js", "ingest.js", "sources-columns-changes-headings.js", "sources.js"]) if (fs.existsSync(path.join(ROOT, "templates", f))) new Function(read("templates", f))();
const X = PORTAL.cells, F = PORTAL.formula, OWN = "follow01";
// a column typed here is figures where half of what it holds are, a figure with its power of ten among them, by the reader's own rule of a kind: as the page says it (`kindIn` of templates/views/data.js)
const kind = (label, words) => PORTAL.ingest.page.kindOf(label, words, true);
X.figuresOf(OWN, (s, c) => { const w = []; for (let r = 1; r < X.rows(s); r++) w.push(X.raw(s, r, c).charAt(0) === "=" ? X.shows(s, r, c) : X.raw(s, r, c)); return /^(sum|avg|num)$/.test(kind(X.shows(s, 0, c), w)); });
const S = (rows, own) => X.sheet(Object.assign({ rows: rows.map((r) => r.map((t) => (/^=/.test(t) ? { t: "", fm: t } : t))) }, own === null ? {} : { own: own || OWN }));
// the sheet as it is kept (its words and, beside them, its lists) and read in again: nothing of what was worked out before goes along
const again = (s) => { const k = Object.assign({ v: 2, n: X.rows(s), m: X.cols(s), plain: 1, own: s.own, rows: X.said(s) }, X.more(s, 0, X.rows(s) - 1)); return X.sheet(JSON.parse(J(k))); };
const all = (s) => { const o = []; for (let r = 0; r < X.rows(s); r++) { const l = []; for (let c = 0; c < X.cols(s); c++) l.push(String(X.shows(s, r, c))); o.push(l.join("|")); } return o; };

// ---- the plain answer, worked out from the rows with no engine: a figure, a word, or an error's sign; `null` where this small reader does not know the formula
const RC = (a) => { const m = /^\$?([A-Z]+)\$?(\d+)$/.exec(a); return [+m[2] - 1, m[1].charCodeAt(0) - 65]; };
function told(s) {
  const n = X.rows(s), m = X.cols(s), had = new Map(), figs = [], ERR = (e) => { throw { e }; };
  for (let c = 0; c < m; c++) figs.push(null);
  const plain = (r, c) => { const t = X.raw(s, r, c); return t.charAt(0) === "=" ? at(r, c) : t; };
  const isFig = (t) => typeof t === "number" || (/^-?[\d.]+(e\d+)?$/i.test(t) && isFinite(+t));
  // a column is figures where nine in ten of what it holds are: the lists below stand clear of the line on both sides
  const col = (c) => { if (figs[c] !== null) return figs[c]; figs[c] = true; let k = 0, w = 0; for (let r = 1; r < n; r++) { const t = plain(r, c); if (t === "" || t === undefined) continue; if (isFig(t)) k++; else w++; } return (figs[c] = k > 0 && k >= 9 * w); };
  const val = (r, c) => { if (r >= n || c >= m) return ""; const t = X.raw(s, r, c); if (t.charAt(0) === "=") return at(r, c); if (/^-?[\d.]+$/.test(t)) return +t; if (/^\d+e\d+$/i.test(t) && r > 0 && col(c)) return +t; return t; };
  const num = (v) => (v === "" ? 0 : typeof v === "number" ? v : /^#/.test(v) ? ERR(v) : /^-?[\d.]+$/.test(v) ? +v : ERR("#VALUE!"));
  const cells = (a, b) => { const [r0, c0] = RC(a), [r1, c1] = RC(b), o = []; for (let r = Math.min(r0, r1); r <= Math.max(r0, r1); r++) for (let c = Math.min(c0, c1); c <= Math.max(c0, c1); c++) o.push(val(r, c)); return o; };
  const sum = (l) => l.reduce((x, v) => (typeof v === "number" ? x + v : /^#/.test(v) ? ERR(v) : x), 0);
  const div = (a, b) => (b === 0 ? ERR("#DIV/0!") : a / b), A = "(\\$?[A-Z]+\\$?\\d+)";
  function at(r, c) {
    const k = r + "," + c; if (had.has(k)) return had.get(k); had.set(k, "#CYCLE!"); let v;
    try {
      const t = X.raw(s, r, c).slice(1); let q; if (t.includes("#REF!")) ERR("#REF!");
      const one = (x) => num(val(...RC(x)));
      if ((q = new RegExp("^SUM\\(" + A + ":" + A + "\\)$").exec(t))) v = sum(cells(q[1], q[2]));
      else if ((q = new RegExp("^" + A + "/SUM\\(" + A + ":" + A + "\\)$").exec(t))) { const a = one(q[1]); v = div(a, sum(cells(q[2], q[3]))); }
      else if ((q = new RegExp("^" + A + "([-+*])" + A + "$").exec(t))) { const a = one(q[1]), b = one(q[3]); v = q[2] === "-" ? a - b : q[2] === "+" ? a + b : a * b; }
      else if ((q = new RegExp("^" + A + "([-+*])(\\d+)$").exec(t))) { const a = one(q[1]); v = q[2] === "-" ? a - +q[3] : q[2] === "+" ? a + +q[3] : a * +q[3]; }
      else if ((q = new RegExp("^VLOOKUP\\(" + A + "," + A + ":" + A + ",2,0\\)$").exec(t))) { const w = val(...RC(q[1])), [r0, c0] = RC(q[2]), [r1] = RC(q[3]); if (/^#/.test(w)) ERR(w); v = "#N/A"; for (let i = r0; i <= r1; i++) if (w !== "" && String(val(i, c0)).toLowerCase() === String(w).toLowerCase()) { v = val(i, c0 + 1); if (v === "") v = 0; break; } }
      else v = null;
    } catch (e) { if (!e || !e.e) throw e; v = e.e; }
    had.set(k, v); return v;
  }
  const out = []; for (let r = 0; r < n; r++) { const l = []; for (let c = 0; c < m; c++) l.push(X.raw(s, r, c).charAt(0) === "=" ? at(r, c) : undefined); out.push(l); } return out;
}
const near = (a, b) => a === b || (isFinite(+a) && isFinite(+b) && a !== "" && b !== "" && Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b)));
// the small sheets: the column A.. typed, the rest formulas; `fx` the column a formula is filled into, `typed` the one typed in
const SHEETS = {
  "a running total": { rows: [["Item", "Units", "So far"], ["Lamp", "1e3", "=SUM(B$2:B2)"], ["Chair", "3", "=SUM(B$2:B3)"], ["Desk", "9", "=SUM(B$2:B4)"], ["Rug", "4", "=SUM(B$2:B5)"]], typed: 1, fx: 2 },
  "a share of the total": { rows: [["Item", "Units", "Share"], ["Lamp", "1e3", "=B2/SUM(B$2:B$5)"], ["Chair", "3", "=B3/SUM(B$2:B$5)"], ["Desk", "9", "=B4/SUM(B$2:B$5)"], ["Rug", "4", "=B5/SUM(B$2:B$5)"]], typed: 1, fx: 2 },
  "a look-up": { rows: [["Item", "Units", "Found", "Key", "Worth"], ["Lamp", "1e3", "=VLOOKUP(A2,$D$2:$E$5,2,0)", "Desk", "5"], ["Chair", "3", "=VLOOKUP(A3,$D$2:$E$5,2,0)", "Lamp", "1e2"], ["Desk", "9", "=VLOOKUP(A4,$D$2:$E$5,2,0)", "Rug", "7"], ["Rug", "4", "=VLOOKUP(A5,$D$2:$E$5,2,0)", "Chair", "8"]], typed: 4, fx: 2 },
  "a change on the row above": { rows: [["Item", "Units", "Change"], ["Lamp", "1e3", ""], ["Chair", "3", "=B3-B2"], ["Desk", "9", "=B4-B3"], ["Rug", "4", "=B5-B4"]], typed: 1, fx: 2 },
  "one that reads one that reads, and a $": { rows: [["Units", "Next", "Then"], ["1e3", "=A2+1", "=B2*2"], ["3", "=A3+$A$2", "=B3*2"], ["9", "=A4+$A$2", "=B4*2"], ["4", "=A5+$A$2", "=B5*2"]], typed: 0, fx: 1 }
};
const ACTS = (d) => { const c = d.typed, f = d.fx, last = (s) => X.rows(s) - 1; return {
  "fill down": (s) => X.act(s, { k: "fill", from: { r0: 2, r1: 2, c0: f, c1: f }, to: { r0: 2, r1: last(s), c0: f, c1: f } }),
  "fill the whole column": (s) => X.act(s, { k: "edit", box: { r0: 1, r1: last(s), c0: f, c1: f }, t: X.raw(s, 1, f).charAt(0) === "=" ? X.raw(s, 1, f) : "=" + "ABCDE"[c] + "2*2" }),
  "a formula beside": (s) => X.act(s, { k: "put", at: [1, 5], t: "=" + "ABCDE"[c] + "2+1" }),
  "a word": (s) => X.act(s, { k: "put", at: [2, c], t: "tbc" }),
  "the figure back": (s) => X.act(s, { k: "put", at: [2, c], t: "3" }),
  "words pasted": (s) => X.act(s, { k: "paste", at: [2, c], text: "x\ny" }),
  "figures pasted": (s) => X.act(s, { k: "paste", at: [2, c], text: "2e2\n6" }),
  "emptied": (s) => X.act(s, { k: "clear", box: { r0: 2, r1: 3, c0: c, c1: c }, what: "words" }),
  "a row put in": (s) => X.act(s, { k: "insert", what: "row", at: 3 }),
  "a row taken out": (s) => X.act(s, { k: "delete", what: "row", from: 2, to: 2 }),
  "sorted": (s) => X.act(s, { k: "sort", by: [{ c, down: 1 }], head: 1 }),
  "filtered": (s) => X.act(s, { k: "filter", c: 0, head: 1, f: X.filterOf(0, { in: [d.typed ? "Lamp" : "1e3", d.typed ? "Desk" : "9"] }) }),
  "a row hidden": (s) => X.act(s, { k: "hide", what: "row", box: { r0: 2, r1: 2, c0: 0, c1: 0 } }),
  "a look": (s) => X.act(s, { k: "look", box: { r0: 1, r1: 2, c0: c, c1: c }, f: { b: X.look(s, 1, c) && X.look(s, 1, c).b ? undefined : 1 } }),
  "Undo": null, "Redo": null, "kept and read again": again
}; };
if (arg("--try")) { let s = S([["New", "Next", "Then"], ["1e3", "=A2+1", "=B2*2"], ["", "", ""], ["", "", ""]]); console.log(all(s)); for (const [r, t] of [[2, "x"], [3, "y"], [2, "5"], [3, "6"]]) { s = X.act(s, { k: "put", at: [r, 0], t }); console.log(t, all(s), all(again(s))); } process.exit(); }
for (const name of Object.keys(SHEETS)) {
  const d = SHEETS[name], A = ACTS(d), names = Object.keys(A), acted = {}, wrong = [], seen = new Map(); let runs = 0, unknown = 0;
  const first = d.rows.map((r) => r.concat(Array.from({ length: 6 - r.length }, () => "")));
  const go = (list) => {
    runs++; let line = [S(first)], p = 0; all(line[0]);
    for (let i = 0; i < list.length; i++) {
      const k = list[i], was = line[p]; if (k === "Undo") p = Math.max(0, p - 1); else if (k === "Redo") p = Math.min(line.length - 1, p + 1); else { const to = A[k](was); if (to !== was) { acted[k] = 1; line = line.slice(0, p + 1).concat([to]); p++; } }
      const now = all(line[p]), key = list.slice(0, i + 1).join(" > "); if (seen.has(key)) continue; seen.set(key, 1);
      const anew = all(again(line[p])); if (J(now) !== J(anew)) { if (wrong.length < 400) wrong.push([key, "worked out anew", now.filter((l, j) => l !== anew[j]).join(" ; ") + " for " + anew.filter((l, j) => l !== now[j]).join(" ; ")]); continue; }
      told(line[p]).forEach((l, r) => l.forEach((v, c) => { if (v === undefined) return; if (v === null) { unknown++; return; } const x = X.shows(line[p], r, c); if (!near(typeof v === "number" ? v : v, x) && wrong.length < 400) wrong.push([key, "the plain rule", F.addr(r, c) + " " + X.raw(line[p], r, c) + " says " + x + " for " + v]); }));
    }
  };
  const walk = (l) => { if (l.length === DEEP) { go(l); return; } names.forEach((k) => walk(l.concat([k]))); }; walk([]);
  const idle = names.filter((k) => A[k] && !acted[k]); check(!idle.length, name + ": every act does something", J(idle)); check(!wrong.length, `${name}: ${runs} orders of ${DEEP} acts, ${seen.size} states, each as worked out anew and by the plain rule`, wrong.length + " wrong, the first: " + J(wrong.slice(0, 3))); if (unknown) check(false, name + ": every formula is known to the plain rule", String(unknown));
}

// Part 2 (F452): the formulas of a sheet that stands, said for the table that rows are added to (PORTAL.sources.stoodFm): no title or one of one, two or four lines, a Total row, an empty row among the lines, a rate in the
// title, the table one column in; each formula in its own row, each figure the one it was, whole or, where it reads what the table does not hold, kept with why
{
  const LINES = [["Lamp", 2, 10.1], ["Chair", 3, 20.35], ["Desk", 1, 70.7], ["Shelf", 5, 4], ["Rug", 7, 3.3]], wrong = [], KIN = ["worth", "so far", "share", "change", "of the total", "row"]; let runs = 0, dead = 0, live = 0;
  if (!PORTAL.sources.stoodFm) check(false, "F452: the formulas that stand are said anew by one rule"); else {
  for (const t of [0, 1, 2, 4]) for (const total of [0, 1]) for (const gap of [0, 1]) for (const rate of [0, 1]) for (const off of [0, 1]) {
    if (rate && !t) continue; runs++; const L = (c) => "ABCDEFGHIJ"[c + off], h = t, at = LINES.map((x, i) => h + 1 + i + (gap && i > 1 ? 1 : 0)), z = at[4], M = 10 + off, G = []; for (let r = 0; r < z + 1 + total; r++) G.push(Array.from({ length: M }, () => ""));
    for (let r = 0; r < t; r++) G[r][off] = "A title"; if (rate) G[0][off + 2] = "2"; ["Item", "Units", "Price", "Worth", "So far", "Share", "Change", "Of all", "No", "Whole"].forEach((w, c) => { G[h][c + off] = w; });
    LINES.forEach((x, i) => { const r = at[i], n = r + 1, a = at[0] + 1; [x[0], String(x[1]), String(x[2]), `=${L(1)}${n}*${L(2)}${n}`, `=SUM(${L(3)}$${a}:${L(3)}${n})`, `=${L(3)}${n}/SUM(${L(3)}$${a}:${L(3)}$${z + 1})`, i ? `=${L(3)}${n}-${L(3)}${at[i - 1] + 1}` : "", total ? `=${L(3)}${n}/${L(3)}$${z + 2}` : "", rate ? `=${L(1)}${n}*${L(2)}$1` : `=ROW()-${h + 1}`, `=${L(3)}${n}/SUM(${L(3)}:${L(3)})`].forEach((w, c) => { G[r][c + off] = w; }); });
    if (total) { G[z + 1][off] = "Total"; G[z + 1][off + 3] = `=SUM(${L(3)}${at[0] + 1}:${L(3)}${z + 1})`; }
    const s0 = S(G, null), fm = []; G.forEach((l, r) => l.forEach((w, c) => { if (/^=/.test(w)) fm.push([r, c, w]); }));
    const cols = Array.from({ length: 10 }, (x, c) => c + off), q = PORTAL.sources.stoodFm({ fm }, { at, head: h, cols, n: G.length, m: M, words: (r, c) => X.shows(s0, r, c), was: (r, c) => X.result(s0, r, c) }), by = new Map(q.fm.map((x) => [x[0] + "," + x[1], x]));
    // two rows more under them, each with formulas of its own: none of those that stood says another figure for it
    const T = [["Item", "Units", "Price", "Worth", "So far", "Share", "Change", "Of all", "No", "Whole"]].concat(at.map((r) => cols.map((c) => X.shows(s0, r, c))), [["Sofa", "1", "300", "=B7*C7", "=SUM(D$7:D7)", "=D7/SUM(D$7:D$8)", "", "", "", ""], ["Pot", "4", "25", "=B8*C8", "=SUM(D$7:D8)", "=D8/SUM(D$7:D$8)", "=D8-D7", "", "", ""]]);
    q.fm.forEach((x) => { if (!x[3]) T[x[0]][x[1]] = x[2]; }); const s1 = S(T, null), name = `title ${t}, Total ${total}, gap ${gap}, rate ${rate}, from column ${off}`, plain = told(s1);
    at.forEach((r, i) => cols.forEach((c, j) => {
      const w = G[r][c], x = by.get((i + 1) + "," + j), was = X.shows(s0, r, c), now = X.shows(s1, i + 1, j); if (j === 9) { const all = LINES.reduce((y, l) => y + l[1] * l[2], 0) + 300 + 100; if (!near(LINES[i][1] * LINES[i][2] / all, now)) wrong.push([name, w, "the share of the whole column does not follow: " + now]); } else if (!near(now, was)) wrong.push([name, w, now + " for " + was]); if (/^=/.test(w) !== !!x) wrong.push([name, w, "no formula kept"]); if (!x) return;
      const stays = !total && !gap && !t && !off, keeps = !stays && ((j === 7) || (j === 8 && rate)); if (x[3]) dead++; else live++; if (!!x[3] !== !!keeps) wrong.push([name, w + " -> " + x[2], keeps ? "should keep its figure" : "should live on"]);
      if (x[3] && (x[2] !== w || q.by[j] !== "cell")) wrong.push([name, w, "kept without its words or its why"]); if (!x[3] && j < 8 && plain[i + 1][j] !== null && !near(plain[i + 1][j], now)) wrong.push([name, x[2], "the plain rule: " + plain[i + 1][j] + " for " + now]);
    }));
    if (q.fm.some((x) => x[0] < 1 || x[0] > 5)) wrong.push([name, "", "a formula outside the rows that stood"]);
  }
  check(!wrong.length && runs === 56 && dead && live, `F452: ${runs} sheets, each formula in its own row with the figure it had (${live} live on, ${dead} keep theirs with why)`, wrong.length + " wrong, the first: " + J(wrong.slice(0, 4)));
  }
}
// Part 2b (F452): the same for every form an answer has: per cents, money, thousands, days, hours, months, codes with leading noughts, ticks, errors, very small and very large figures, each under forms that draw it short, in
// the three languages. A formula lives on whatever it is drawn as, says the same figure to its last digit, and follows a cell typed after; one whose figure is another by less than its form shows keeps the one it had
{
  const pct = (d) => ({ k: "pct", d }), num = (d) => ({ k: "num", d }), cur = { k: "cur", cur: "USD", d: 2 }, day = { k: "date" }, dur = { k: "dur" }, sci = { k: "sci", d: 1 }, wrong = []; let live = 0, asked = 0, followed = 0;
  const LINES = [["Lamp", "100", "12.3%", "2026-03-05", "007", "TRUE"], ["Chair", "150", "7.5%", "2026-04-30", "0042", "FALSE"], ["Desk", "250", "100%", "2026-05-01", "A-01", "TRUE"], ["Shelf", "80", "0.05%", "2027-01-31", "120", "FALSE"], ["Pot", "121", "33.3333333333333%", "2026-03-05", "1e3", "TRUE"]];
  // `{r}` the row's own number, `{p}` the one over it, `{a}` and `{z}` the first and the last of the data; each with the forms its answer may wear
  const FORMS = [
    ["=B{r}/SUM(B${a}:B${z})", [pct(0), pct(1), pct(2), num(0), num(2), null, sci]], ["=B{r}/B{p}-1", [pct(0), pct(1), null, num(1)]], ["=C{r}", [pct(0), pct(1), pct(2), null]], ["=1-C{r}", [pct(0), pct(1), null]], ["=MAX(C${a}:C{r})", [pct(0), pct(1)]], ["=AVERAGE(C${a}:C${z})", [pct(0), pct(1), null]],
    ["=IF(B{r}>100,C{r},0)", [pct(0), pct(1)]], ["=VLOOKUP(A{r},$A${a}:$C${z},3,0)", [pct(0), pct(1), null]], ["=B{r}/3", [cur, num(0), num(2), { k: "num", d: 0, th: 1 }, null]], ["=-B{r}/7", [cur, { k: "acc", cur: "USD", d: 2 }, num(0)]], ["=B{r}*1234567/7", [cur, { k: "short" }, sci, null]],
    ["=D{r}+30", [day, null, num(0)]], ["=EOMONTH(D{r},1)", [day, null]], ["=D{r}-D${a}", [num(0), null]], ["=D{r}+B{r}/1000", [day, null, num(1)]], ["=B{r}/1440", [dur, { k: "dur", p: "s" }, null]], ["=TEXT(D{r},\"mmmm yyyy\")", [null]], ["=TEXT(D{r},\"dddd\")", [null]], ["=YEAR(D{r})&\"-\"&MONTH(D{r})", [null]],
    ["=E{r}", [null, { k: "text" }]], ["=E{r}&\"\"", [null, { k: "text" }]], ["=RIGHT(\"0000\"&E{r},4)", [null]], ["=F{r}", [null]], ["=NOT(F{r})", [null]], ["=B{r}>100", [null]], ["=B{r}/0", [null, pct(1)]], ["=VLOOKUP(\"none\",$A${a}:$B${z},2,0)", [null, cur]], ["=A{r}*2", [null, pct(0)]],
    ["=B{r}/3e9", [null, pct(1), num(2), sci]], ["=B{r}/7e14", [null, num(0)]], ["=B{r}*7e11/3", [null, sci, cur]], ["=IF(B{r}>100,\"\",B{r}/3)", [null, pct(1)]], ["=C{r}*B{r}", [cur, pct(1), num(0)]], ["=ROUND(C{r},2)", [pct(0), pct(1)]]
  ], say = (t, r, a, z) => t.replace(/\{r\}/g, r).replace(/\{p\}/g, r - 1).replace(/\{a\}/g, a).replace(/\{z\}/g, z);
  const same = (x, y, nf) => (nf && nf.k === "text" ? String(x) === String(y) : x && x.e ? !!y && x.e === y.e : typeof x === "number" && typeof y === "number" ? Math.abs(x - y) <= 1e-12 * Math.max(Math.abs(x), Math.abs(y)) : x === y);
  if (PORTAL.sources.stoodFm) for (const tg of ["en", "fr", "es"]) for (const [t, total] of [[0, 1], [2, 0], [2, 1]]) for (const [text, worn] of FORMS) for (const nf of worn) {
    const sheet = (rows, col, at) => X.sheet(Object.assign({ v: 2, rows, plain: 1, own: OWN, fm: col }, tg === "en" ? {} : { tg }, nf && at ? { nf: at.map((r) => [r, 6, nf]), pc: 1 } : {}));
    const a = t + 2, z = t + 6, at = LINES.map((l, i) => t + 1 + i), top = Array.from({ length: t }, () => ["Orders", "", "", "", "", "", ""]), head = ["Item", "Cost", "Rate", "Day", "Code", "Tick", "Out"], G = top.concat([head], LINES.map((l) => l.concat([""])), total ? [["Total", "701", "", "", "", "", ""]] : []), first = /\{p\}/.test(text) ? 1 : 0;
    const fm = at.slice(first).map((r) => [r, 6, say(text, r + 1, a, z)]), s0 = sheet(G, fm, at), q = PORTAL.sources.stoodFm(Object.assign({ fm }, tg === "en" ? {} : { tg }), { at, head: t, cols: head.map((h, c) => c), n: G.length, m: 7, own: OWN, words: (r, c) => X.shows(s0, r, c), was: (r, c) => X.result(s0, r, c), nf: (r, c) => X.cell(s0, r, c).nf || null }), name = [tg, "title " + t, "Total " + total, J(nf)].join(", ");
    const T = [head].concat(LINES.map((l) => l.concat([""])), [["Sofa", "80", "4%", "2026-06-01", "9", "TRUE", ""], ["Rug", "45", "5%", "2026-06-02", "010", "FALSE", ""]]), alive = q.fm.filter((x) => !x[3]), s1 = sheet(T, alive);
    asked += fm.length; live += alive.length; if (alive.length !== fm.length) { wrong.push([text, name, (fm.length - alive.length) + " of " + fm.length + " kept still"]); continue; }
    fm.forEach((f, i) => { const x = X.result(s0, f[0], 6), y = X.result(s1, i + first + 1, 6); if (!same(x.v, y.v, nf)) wrong.push([f[2], name, J(y.v) + " for " + J(x.v)]); if (alive[i][2] !== say(text, i + first + 2, 2, 6)) wrong.push([f[2], name, "said as " + alive[i][2]]); });
    // a figure typed after: the sheet with its title and the table under it say one thing
    const t0 = X.act(s0, { k: "put", at: [at[2], 1], t: "1000" }), t1 = X.act(s1, { k: "put", at: [3, 1], t: "1000" }), moved = X.result(t0, at[2], 6); fm.forEach((f, i) => { if (!same(X.result(t0, f[0], 6).v, X.result(t1, i + first + 1, 6).v, nf)) wrong.push([f[2], name, "after 1000 typed: " + J(X.result(t1, i + first + 1, 6).v)]); }); if (/B\{r\}/.test(text) && !same(moved.v, X.result(s0, at[2], 6).v)) followed++;
  }
  check(!wrong.length && live && live === asked && followed, `F452: ${live} formulas under every form, in three languages, live on with their figure and follow a cell typed after (${followed} forms seen to move)`, wrong.length + " wrong, the first: " + J(wrong.slice(0, 5)));
  // the other half of the rule: an answer that is another one keeps its figure, also where its form draws both alike
  const off = [], one = (nf, small, text) => { const G = [["Orders", "", ""], ["Rate", small, ""], ["Item", "Cost", "Out"], ["a", "100", ""], ["b", "300", ""]], fm = [[3, 2, text]], s0 = X.sheet(Object.assign({ v: 2, rows: G, plain: 1, own: OWN, fm }, nf ? { nf: [[3, 2, nf]], pc: 1 } : {})), q = PORTAL.sources.stoodFm({ fm }, { at: [3, 4], head: 2, cols: [0, 1, 2], n: 5, m: 3, own: OWN, words: (r, c) => X.shows(s0, r, c), was: (r, c) => X.result(s0, r, c), nf: () => nf }); if (!q.fm[0][3] || q.by[2] !== "cell") off.push([text, J(nf), small]); };
  if (PORTAL.sources.stoodFm) { [null, pct(0), pct(1), num(0), num(2), cur].forEach((nf) => { one(nf, "0.0004", "=SUM(B1:B4)/800"); one(nf, "0.001", "=SUM(B1:B5)/3"); one(nf, "0.0000001", "=SUM(B1:B4)/800"); }); check(!off.length, "F452: a figure that is another by less than its form shows keeps the one it had", J(off)); }
}
// Part 3 (F451): what the whole column takes, by PORTAL.formula.rise, asked as the card asks it. `cells over the data` by their kind; the formula, the row it is pressed in (as the sheet numbers it), and for each kind the
// cell that stands in its way: "." it is filled (as `main` filled it, rightly), "-" one over the sheet (#REF!). The words of a column with no heading are those it is given as it is filled
const ITS = "Out of it", rise = (rows, a, t, r, o, own) => {
  const s = S(rows.map((l) => l.slice()), own || null), m = rows[0].length - 1, bare = a > 0 && !rows[a - 1][m], ask = (x, y, cells) => X.trial(s, x, y, m, null, cells);
  const q = F.rise(t, r - 1, o ? o.next(a) : a, rows.length - 1, a, Object.assign({ words: (y, c) => (bare && y === a - 1 && c === m ? ITS : c < X.cols(s) ? X.shows(s, y, c) : ""), figure: (w) => !!X.rules.tnum(w) || F.day(w) || /^(TRUE|FALSE)$/i.test(w), ask }, o)), g = rows.map((l) => l.slice()); if (bare) g[a - 1][m] = ITS; for (let y = a; y < rows.length; y++) g[y][m] = F.shift(t, y - r + 1, 0);
  return { q, z: S(g, own || null), said: q ? (q.r + 1) + " " + (q.at ? F.addr(q.at[0], q.at[1]) : "-") : "." };
};
if (!F.rise) check(false, "F451: what the whole column takes is one rule"); else {
  const D = [["a", "10", ""], ["a", "20", ""], ["b", "35", ""], ["c", "5", ""]], KIND = [["Item", "Cost", "Out"], ["Item", "Cost", ""], ["", "Cost", "Out"], ["", "", ""], ["Item", "2024", "Out"], ["2023", "2024", "2025"], ["Item", "Mar 2026", "Out"], ["Item", "5 Mar 2026", "Out"], ["Item", "20%", "Out"], ["Item", "TRUE", "Out"], ["Item", "#N/A", "Out"]], n1 = "worded, no heading, blank corner, all empty, a year, three years, a month, a day, a rate, a tick, an error".split(", "), wrong = [], over = [];
  const ALL = (x) => Array(11).fill(x), ROWS = [      // in the order of KIND
    ["=SUM(C1,B2)", 2, ". . . . . C1 . . . . ."], ["=N(C1)+B2", 2, ". . . . . C1 . . . . ."], ["=IF(A2=A1,C1+1,1)", 2, ". . . . . . . . . . ."], ["=IF(A2=A1,C1,N(C1)+1)", 2, ". . . . . C1 . . . . ."], ["=C1+B2", 2, ALL("C1").join(" ")],
    ["=IF(A2=A1,\"\",\"new\")", 2, ALL(".").join(" ")], ["=IF(A2<>A1,A2,\"\")", 2, ALL(".").join(" ")], ["=A1&\"-\"&A2", 2, ALL(".").join(" ")], ["=ROW(A3)", 3, ALL(".").join(" ")], ["=ROWS(B$2:B3)", 3, ALL(".").join(" ")], ["=COUNTIF(A1:A2,A2)", 2, ALL(".").join(" ")], ["=SUMIF(A1:A2,A2,B1:B2)", 2, ALL(".").join(" ")],
    ["=IF(ROW()=2,\"\",B2-B1)", 2, ALL(".").join(" ")], ["=IF(ISNUMBER(B1),B2-B1,\"\")", 2, ". . . . B1 B1 B1 B1 B1 . ."], ["=IFERROR(B2/B1-1,\"\")", 2, ". . . . B1 B1 B1 B1 B1 B1 ."], ["=IFERROR(B2-B1,0)", 2, ". . . . B1 B1 B1 B1 B1 B1 ."],
    ["=B2-B1", 2, "B1 B1 B1 . B1 B1 B1 B1 B1 B1 B1"], ["=B4-B3", 4, "B1 B1 B1 . B1 B1 B1 B1 B1 B1 B1"], ["=B2/B1-1", 2, ALL("B1").join(" ")], ["=SUM(B1:B2)", 2, ". . . . B1 B1 . . B1 . B1"], ["=MAX(B1:B2)", 2, ". . . . B1 B1 . . . . B1"], ["=COUNTA(B1:B2)", 2, ALL(".").join(" ")], ["=LEN(B1)+B2", 2, ". . . . . . . . . . B1"], ["=B1*2", 2, "B1 B1 B1 . B1 B1 B1 B1 B1 B1 B1"],
    ["=VLOOKUP(A1,$A$2:$B$5,2,0)", 2, ALL("A1").join(" ")], ["=IFERROR(VLOOKUP(A1,$A$2:$B$5,2,0),0)", 2, ALL(".").join(" ")], ["=B4*B2", 4, ALL("-").join(" ")], ["=INDEX(B2,99)", 4, ALL("-").join(" ")], ["=SUM(B2:B4)", 4, ALL("-").join(" ")], ["=B4*2", 4, ALL(".").join(" ")], ["=B4*B$2", 4, ALL(".").join(" ")], ["=SUM(B$2:B4)", 4, ALL(".").join(" ")], ["=B4/SUM(B:B)", 4, ALL(".").join(" ")]
  ]; let n2 = 0;
  ROWS.forEach(([t, r, want]) => { const w = want.split(" "); if (w.length !== KIND.length) wrong.push([t, "the case itself"]); KIND.forEach((h, k) => { n2++; const x = rise([h].concat(D), 1, t, r), to = w[k] === "." ? "." : "2 " + w[k]; if (x.said !== to) wrong.push([t, n1[k], x.said + " for " + to]);
    // nothing is let through that `main` would write wrong, by the plain eye: no #REF!, and no error in the first row that a row under it has not
    if (!x.q) { const l = [1, 2, 3, 4].map((y) => String(X.shows(x.z, y, 2))); if (l.some((v) => /^#/.test(v)) && !/^#/.test(l[r - 2])) over.push([t, n1[k], l.join(" ")]); } }); });
  // a data source's own sheet, whose first row is its headings to every range and every test, whatever they say: there a year, a day or a rate over the data does no harm to a sum, and what `main` fills rightly is filled
  [["=SUM(C1,B2)", ALL(".").join(" ")], ["=N(C1)+B2", ALL(".").join(" ")], ["=SUM(B1:B2)", ALL(".").join(" ")], ["=MAX(B1:B2)", ALL(".").join(" ")], ["=COUNT(B1:B2)", ALL(".").join(" ")], ["=SUBTOTAL(9,B1:B2)", ALL(".").join(" ")], ["=IF(ISNUMBER(B1),B2-B1,\"\")", ALL(".").join(" ")], ["=IF(ROW()=2,\"\",B2-B1)", ALL(".").join(" ")],
    ["=IF(A2=A1,C1+1,1)", ALL(".").join(" ")], ["=IF(A2=A1,\"\",\"new\")", ALL(".").join(" ")], ["=A1&\"-\"&A2", ALL(".").join(" ")], ["=B2-B1", "B1 B1 B1 . B1 B1 B1 B1 B1 B1 B1"], ["=IFERROR(B2/B1-1,\"\")", ". . . . B1 B1 B1 B1 B1 . ."], ["=C1+B2", ALL("C1").join(" ")]].forEach(([t, want]) => KIND.forEach((h, k) => { n2++; const x = rise([h].concat(D), 1, t, 2, null, OWN), w = want.split(" ")[k], to = w === "." ? "." : "2 " + w; if (x.said !== to) wrong.push(["a source's " + t, n1[k], x.said + " for " + to]); }));
  // what the first rows say where it is filled, worked out by hand: a running total, a group's number, new or not, over a heading not there yet, an empty corner, a year that nobody reads
  const BY = [[1, "=SUM(C1,B2)", "10 30 65 70"], [3, "=SUM(C1,B2)", "10 30 65 70"], [1, "=IF(A2=A1,C1+1,1)", "1 2 1 1"], [2, "=IF(A2=A1,\"same\",\"new\")", "new same new new"], [2, "=A1&\"-\"&A2", "-a a-a a-b b-c"], [4, "=IF(ROW()=2,0,B2-B1)", "0 10 15 -30"], [3, "=B2-B1", "10 10 15 -30"], [6, "=SUM(B1:B2)", "10 30 55 40"]];
  BY.forEach(([k, t, want]) => { const x = rise([KIND[k]].concat(D), 1, t, 2), l = [1, 2, 3, 4].map((y) => X.shows(x.z, y, 2)).join(" "); if (x.q || l !== want) wrong.push([t, n1[k], (x.q ? "refused" : l) + " for " + want]); });
  // an error of the row's own is no fault of the cell over it; rows a filter leaves out are not asked; a title with a rate; a cell of another place held by its $
  const tbc = [["Item", "Cost", "Out"], ["a", "tbc", ""], ["a", "20", ""], ["b", "35", ""]], T2 = [["Orders", "0.2", ""], ["", "", ""], ["Item", "Cost", "Day"]].concat(D), only = (l) => ({ next: (r) => { const y = l.filter((v) => v >= r)[0]; return y === undefined ? -1 : y; } });
  [[tbc, 1, "=IF(A2=A1,\"\",B2*2)", 2, "."], [T2, 3, "=B6*$B$1", 6, "."], [T2, 3, "=B6*B$1", 6, "."], [T2, 3, "=B6*B3", 6, "4 B1"], [T2, 3, "=B6-B5", 6, "4 B3"], [T2, 3, "=SUM(B4:B6)", 6, "."], [T2, 3, "=SUM(B4:B7)", 7, "4 B1"], [T2, 3, "=B4*B1", 4, "4 B1"], [T2, 3, "=INDEX(B4,1)", 6, "."], [T2, 3, "=B4*$B2", 4, "5 B3"], [[["Item", "Cost", "Out"]].concat(D), 1, "=B5-B3", 5, "2 -"], [[["Item", "Cost", "Out"]].concat(D), 1, "=B5-B3", 5, "3 B1", only([2, 4])], [[["Item", "Cost", "Out"]].concat(D), 1, "=B5-B4", 5, ".", only([2, 4])]].forEach(([rows, a, t, r, want, o]) => { n2++; const x = rise(rows, a, t, r, o); if (x.said !== want) wrong.push([t, "row " + r, x.said + " for " + want]); });
  check(!wrong.length, `F451: ${n2} formulas pressed under ${KIND.length} kinds of cell over the data: refused only where the first row would be wrong, by its row and cell`, wrong.length + " wrong, the first: " + J(wrong.slice(0, 8))); check(!over.length, "F451: nothing that is filled says an error in any row", J(over.slice(0, 6)));
}
console.log(bad ? bad + " of " + n + " failed" : "all passed (" + n + ")"); process.exit(bad ? 1 : 0);
