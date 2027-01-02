// Hours typed as words are hours, what a cell holds is one answer, and the column decides whether two part numbers are one day (step FM2, points F703, F704 and F706): node tools/check-hourcases.mjs (run by tests/test_keptorder.py)
// The rule stands in docs/briefs/FM2-rules.md, its cases in tests/hour_cases.json, worked out by hand before the code: each on a data source's sheet and on a table of slides and dashboards, typed now and kept from
// before; every answer `main` gave over short, doubtful lists (tests/days_before.json) but the 27 this step changes, each listed (tests/days_since.json); what goes into a workbook alive or as its result. No page, no browser.
import fs from "fs";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), read = (...p) => fs.readFileSync(path.join(ROOT, ...p), "utf8"), J = JSON.stringify;
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + String(said).slice(0, 1800) + ")")); if (!ok) bad++; };
globalThis.window = globalThis; globalThis.PORTAL = { theme: JSON.parse(read("themes", "house.json")), SIGNS: { EUR: "\u20ac" } };
new Function(fs.readFileSync(path.join(ROOT, "templates", "canvas-model-rounding.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-table-rules.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "cells-app-alone.js"), "utf8") + execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", "canvas.js"], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 }))();
["exact", "grid-pasted-text-split", "grid", "morefns", "morefns-handed", "fillfns", "fillfns-handed", "fpicks-functions-do-examples", "fpicks", "sources-columns-changes-headings", "sources"].forEach((f) => new Function(read("templates", f + ".js"))());
const X = PORTAL.cells, F = PORTAL.formula, CV = PORTAL.canvas, S = PORTAL.sources, C = JSON.parse(read("tests", "day_cases.json")), H = JSON.parse(read("tests", "hour_cases.json"));
const cell = (t, was) => (/^=./.test(t) ? (was ? { t: "", fm: t } : { t: "", fm: t, fa: 1 }) : { t }), rowsOf = (g, was) => g.map((r) => r.map((t) => cell(t, was)));
// what a formula put beside a list says there: on a sheet and on a page's table, typed now and kept from before (`form`: what a cell wears)
const beside = (grid, f, form) => { const g = grid.map((r, i) => r.concat([i === 1 ? f : ""])), c = grid[0].length, out = []; [0, 1].forEach((was) => { const R = rowsOf(g, was); if (form) R.forEach((r, i) => r.forEach((q, j) => { if (form(i, j)) q.nf = { k: "text" }; }));
  out.push(X.shows(X.sheet({ pc: 1, own: "abcd1234", rows: R }), 1, c), CV.tsay(CV.table({ k: "table", pc: 1, head: 1, rows: R }), {})[1][c].t); }); return out; };
const all = (cases, grid, form) => cases.map(([f, w]) => [f, w, beside(grid, f, form)]).filter(([, w, l]) => l.some((x) => x !== w));
{
  let off = all(H.cases, H.grid); check(!off.length, H.cases.length + " formulas over hours typed as words, one past a whole day and a word among them, take them as hours (step FM2)", J(off));
  off = all(H.kinds, C.grid).concat(all(H.text, C.grid, (i, j) => i && j === 2)); check(!off.length, "what a cell holds is one answer: a typed day, month or hour is a figure to ISNUMBER, ISTEXT, TYPE and T as it is to COUNT; words of the form Text, a heading and words made by a formula are words (step FM2)", J(off));
  off = H.column.map(([l, f, w]) => [l, f, w, beside([["A", "B"]].concat(l.map((t, i) => [t, String(1 << i)])), f)]).filter(([, , w, l]) => l.some((x) => x !== w)); check(!off.length, "the column decides whether two that may be a part's number are one day: beside a code they are the words they are, else days, to a condition and a look-up (step FM2)", J(off));
  off = all(H.parts, C.grid); check(!off.length, "part numbers beside a code: 1-2-26 and 01-02-26 are two parts, counted and added up apart", J(off));
}
// ---- every answer `main` gave over short, doubtful lists, but those listed
{
  const B = JSON.parse(read("tests", "days_before.json")), W = JSON.parse(read("tests", "days_since.json")), off = []; let n = 0, since = 0;
  B.say.forEach((said, k) => { const L = B.lists[k % B.lists.length], text = k >= B.lists.length; B.forms.forEach((f, z) => { const g = [["A", "B"]].concat(L.map((t, i) => [t, String(1 << i)])), now = (W.say[f] || {})[k % B.lists.length] || (text ? undefined : (W.form0[f] || {})[k % B.lists.length]), w = now === undefined ? [].concat(said[z]) : [now], l = beside(g, "=" + f, text ? (i, j) => i && !j : null); n++; if (now !== undefined) { since++; if (said[z] === now) off.push(["said so before", f, k]); } if (l.some((x, i) => x !== w[w.length > 1 ? i % 2 : 0])) off.push([L, text, f, w, l]); }); });
  check(!off.length && n > 1900, n + " answers over short, doubtful lists (counted, added up where, the largest, a rank, a part of a day) are the ones they were, letter for letter, but " + since + " of part numbers written two ways and of ISNUMBER (tests/days_since.json, step FM2)", J([off.length, off.slice(0, 6)]));
}
// ---- a cell changed and changed back: a code put among them, and taken out again
{
  const g = [["Part", "", ""], ["1-2-26", "=COUNTIF(A2:A5,\"01-02-26\")", "=SUMPRODUCT((A2:A5=DATE(2026,2,1))*1)"], ["01-02-26", "", ""], ["5-3-26", "", ""], ["", "", ""]], s = X.sheet({ pc: 1, own: "abcd1234", rows: rowsOf(g) }), t = X.act(s, { k: "put", at: [4, 0], t: "3-4" }), u = X.act(t, { k: "put", at: [4, 0], t: "" });
  const say = (q) => [X.shows(q, 1, 1), X.shows(q, 1, 2)]; check(J([say(s), say(t), say(u)]) === J([["2", "2"], ["1", "2"], ["2", "2"]]), "a code put among them makes part numbers of 1-2-26 and 01-02-26 to a count (step FM2), taken out again they are days; beside a day worked out they are that day all the while", J([say(s), say(t), say(u)]));
}
// ---- into a workbook
{
  const out = (g, r, c) => S.sheet(null, { sheet: X.sheet({ pc: 1, own: "abcd1234", rows: rowsOf(g) }) }).rows[r][c];
  const put = (f) => C.grid.map((r, i) => r.concat([i === 1 ? f : ""])), T = (f) => CV.tsheet(CV.table({ k: "table", pc: 1, head: 1, rows: rowsOf(put(f)) }), { name: "T" })["xl/worksheets/sheet1.xml"], one = (x, a) => (new RegExp('<c r="' + a + '"[^>]*>.*?</c>').exec(x) || [""])[0];
  const wrong = H.alive.filter(([f, w]) => { const y = out(put(f), 0, 10); return !!(y && y.f != null) !== !!w || /<f[ >]/.test(one(T(f), "K2")) !== !!w; }); check(!wrong.length, "a formula over hours goes alive where another program says the same, else as its result: from a data source's sheet and from a table", J(wrong));
}
console.log(bad ? bad + " failed" : "all passed"); process.exit(bad ? 1 : 0);
