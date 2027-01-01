// Days written with a month's name, and cells that hold two numbers, are no figure (templates/ingest.js `parts`; step IN1): node tools/check-days.mjs
// The cells are tests/days.json, which tests/test_days.py gives the Python reader (engine/ingest/table.py) too; it runs this as well.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), C = JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "days.json"), "utf8")), J = JSON.stringify;
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
globalThis.PORTAL = {};
new Function(fs.readFileSync(path.join(ROOT, "templates", "ingest-file-plain-values.js"), "utf8") + "\n" + fs.readFileSync(path.join(ROOT, "templates", "ingest.js"), "utf8"))();
const IN = PORTAL.ingest, bytes = (rows) => new TextEncoder().encode(rows.map((r) => r.join(";")).join("\n"));
// a small file whose columns are given, read as any file is: each column's kind and its kept values
const read = async (heads, cols) => {
  const g = await IN.any("t.csv", bytes([["Item"].concat(heads)].concat(cols[0].map((_, i) => ["Item " + "abcdefghijklmnopqrstuvwxyz"[i]].concat(cols.map((c) => c[i])))))), d = g.data;
  return heads.map((h) => { const k = d.cols.find((x) => d.labels[x] === h), at = d.cols.indexOf(k); return { kind: g.notes.cols.find((c) => c.label === h).kind, vals: d.rows.map((r) => (d.dims[k] ? d.dims[k][r[at]] : r[at])) }; });
};
let off = [];
for (const h of C.headings) for (let i = 0; i < C.days.length; i++) {
  const [one] = await read([h, "Qty"], [C.days[i], ["2", "3", "4"]]); if (one.kind !== "month" || J(one.vals) !== J(C.months[i])) off.push(h + ": " + C.days[i][0] + " " + J(one));
  const two = (await read(["Date", h, "Qty"], [["2026-01-05", "2026-02-05", "2026-03-05"], C.days[i], ["2", "3", "4"]]))[1]; if (two.kind !== "dim" || J(two.vals) !== J(C.months[i])) off.push(h + " second: " + C.days[i][0] + " " + J(two));
}
check(!off.length, C.headings.length + " headings by " + C.days.length + " ways of writing a day: the month, and after another date a grouping by its months, never a figure", off.slice(0, 4).join(", "));
off = [];
for (const w of C.words) { const [one] = await read(["Note", "Qty"], [[w, w + " ", w], ["2", "3", "4"]]); if (one.kind === "sum" || one.kind === "avg") off.push(w + " " + J(one)); }
check(!off.length, "a cell with letters between two numbers is no figure: " + C.words.join(", "), off.join(", "));
off = [];
for (const w of C.short) { const [one] = await read(["Eta", "Qty"], [[w, w + " ", w], ["2", "3", "4"]]); if (one.kind !== "dim" || one.vals[0] !== w) off.push(w + " " + J(one)); }
check(!off.length, "a day or a month's name with one figure and no whole year groups by its words: " + C.short.join(", "), off.join(", "));
off = [];
for (const [w, v] of C.figures) { const [one] = await read(["Sales", "Qty"], [[w, w, w], ["2", "3", "4"]]), g = await IN.any("t.csv", bytes([["Item", "Sales"], ["a", w]]), { kinds: { Sales: "sum" } }), x = g.data.rows[0][g.data.cols.indexOf("m0")]; if (x !== v) off.push(w + " " + x); if (one.kind === "dim" && !/^[A-Za-z]+[ ]?[0-9]+$/.test(w)) off.push(w + " " + J(one)); }
check(!off.length, "a cell with one figure stays that figure, with its money before or after it or a unit after it (" + C.figures.length + " cells)", off.join(", "));
// step SV1: eight digits that are a day, and a column whose values begin with a nought, under any heading
off = [];
for (const h of C.headings.concat(["Ordered", "Nummer"])) { const [one] = await read([h, "Qty"], [C.packed[0], ["2", "3", "4"]]); if (one.kind !== "month" || J(one.vals) !== J(C.packed[1])) off.push(h + " " + J(one)); }
{ const [amount] = await read(["Budget", "Qty"], [["20251231", "20260299", "45000000"], ["2", "3", "4"]]); if (amount.kind !== "sum") off.push("a column of figures " + J(amount)); }
check(!off.length, "a column of nothing but days written as eight digits is days; one figure among them that is no day leaves it figures", off.join(", "));
off = [];
for (const h of C.names) for (const vals of [["00012", "00013", "00140"], ["12", "007", "140"], ["0612345678", "0698765432", "0711111111"], ["00045123", "00045124", "00045125"]]) { const [one] = await read([h, "Qty"], [vals, ["2", "3", "4"]]); if (one.kind !== "dim" || J(one.vals) !== J(vals)) off.push(h + " " + J(one)); }
{ const [m] = await read(["Billed", "Qty"], [["01.2026", "02.2026", "12.2026"], ["2", "3", "4"]]); if (m.kind !== "month" || J(m.vals) !== J(["2026-01", "2026-02", "2026-12"])) off.push(J(m)); }
{ const [f] = await read(["Share", "Qty"], [["0.5", "0,25", "0"], ["2", "3", "4"]]); if (f.kind !== "sum") off.push(J(f)); }
check(!off.length, "a column where a value begins with a nought and another digit names things, its noughts kept, whatever its heading; 0.5 stays a figure and 01.2026 a month", off.join(", "));
console.log(bad ? bad + " failed" : "All checks passed"); process.exit(bad ? 1 : 0);
