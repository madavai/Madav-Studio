// The reader's memory of a cell's rules (step HF8, decisions 10011 and 10018; templates/ingest.js `fact`) gives the answer its rule gives: a text is one day under one order of days and another under the
// other, one figure under each decimal sign, and both may stand in one file. Two ways:
//   - columns whose answers were worked out by hand, side by side in one file, in either order: 03/04 beside 13/04 (the day first) and beside 04/13 (the month first); 1.000 beside 1,5 and beside 1,000.5; sizes, spaces of other kinds, cells that say nothing;
//   - a file of many awkward columns read whole, against each column read by itself in a reading of its own (no memory of the others): cell for cell the same.
// The memory and the rules it stands on, broken on purpose seven ways in a copy of the reader, are each seen, so the check cannot sleep.
// Run by tests/test_cellrules.py.
//   node tools/check-cellrules.mjs
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url"; import { asPage, reader, swap } from "./sourcekit.mjs";
const SRC = reader(path.join(path.dirname(fileURLToPath(import.meta.url)), "..")) + fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "templates", "ingest.js"), "utf8"), J = JSON.stringify;
const load = (src) => { globalThis.PORTAL = {}; new Function(src)(); return PORTAL.ingest; };
const csv = (rows) => new TextEncoder().encode(rows.map((r) => r.map((x) => '"' + String(x).replace(/"/g, '""') + '"').join(",")).join("\n"));
// a column of what was read, by its heading: its kind and each row's value, a grouping's by its word, with what stands beside it (a day, a cell's own words)
const column = (d, name) => { const k = d.cols.find((c) => d.labels[c] === name), i = d.cols.indexOf(k), s = (d.said || []).indexOf(k); return { kind: k === d.month ? "month" : d.dims[k] ? "dim" : (d.avg || []).includes(k) ? "avg" : "sum", unit: (d.unit || {})[k], form: (d.forms || {})[k], v: d.rows.map((r) => (d.dims[k] ? d.dims[k][r[i]] : r[i])), said: s < 0 ? null : d.rows.map((r) => r[d.cols.length + s]) }; };
const KNOWN = [["Day first", ["03/04/2026", "13/04/2026", "03/04/2026", "05/06/2026"], ["2026-04", "2026-04", "2026-04", "2026-06"]], ["Month first", ["03/04/2026", "04/13/2026", "03/04/2026", "05/06/2026"], ["2026-03", "2026-04", "2026-03", "2026-05"]],
  ["Comma", ["1.000", "1,5", "1.000", "2,25"], [1000, 1.5, 1000, 2.25]], ["Point", ["1.000", "1,000.5", "1.000", "2.25"], [1, 1000.5, 1, 2.25]],
  ["Sizes", ["$5 m", "$3 m", "$5 m", "$2 m"], [5e6, 3e6, 5e6, 2e6]], ["Spaces", ["\u00a01\u00a0500", "1\u2009500", " 7 ", "\ufeff2"], [1500, 1500, 7, 2]], ["Empties", ["#cycle!", "N/A", "4", "-"], [null, null, 4, null]], ["Codes", ["AB-1", "AB-2", "\u00a0AB-1", "AB-2\r\n"], ["AB-1", "AB-2", "AB-1", "AB-2"]]];
// awkward columns: pools of cells that say one thing in one column and another in the next
const POOLS = [["03/04/2026", "13/04/2026", "01/02/2026"], ["03/04/2026", "04/13/2026", "01/02/2026"], ["1.000", "1,5", "2.000,25"], ["1.000", "1,000.5", "2,000.25"], ["1.000", "2.000"], ["5 m", "3 m", "12 m"], ["$5 m", "$3 m", "$12 m"], ["12 kg", "5 kg", "1,5 kg"], ["12 kg", "5 g", "1.5 kg"], ["25%", "7.5%", "12,5%"],
  ["Q1", "Q2", "12"], ["007", "012", "1"], ["2026", "2025", "1.000"], ["Item 2", "3 Main Street", "03/04/2026"], ["(12)", "-5", "1,234"], ["n/a", "-", "1.000"], ["Feb 2026", "03/04/2026", "2026-02-15"], ["3.5M", "300K", "1.000"], ["1 day", "2 days", "03/04/2026"], ["12 of 30", "1e3", "1,5"]];
async function seen(src) {
  const IN = load(src), off = [], read = async (rows) => (await IN.any("Cells.csv", csv(rows))).data;
  for (const order of [KNOWN, KNOWN.slice().reverse()]) {
    const d = await read([["Name"].concat(order.map((c) => c[0]))].concat([0, 1, 2, 3].map((i) => ["r" + i].concat(order.map((c) => c[1][i])))));
    order.forEach((c) => { const got = column(d, c[0]).v; if (J(got) !== J(c[2])) off.push(c[0] + ": " + J(got) + " for " + J(c[2])); });
  }
  let seed = 5; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  // the first column is a day of its own, so that whether a column is the month never hangs on which others stand beside it
  for (let t = 0; t < 40; t++) {
    const cols = [0, 1, 2, 3, 4, 5].map((k) => { const p = POOLS[Math.floor(rnd() * POOLS.length)]; return ["C" + k].concat(Array.from({ length: 12 }, () => p[Math.floor(rnd() * p.length)])); }), first = [["When"].concat(Array.from({ length: 12 }, (x, i) => "2026-" + String(i + 1).padStart(2, "0") + "-15")), ["Name"].concat(Array.from({ length: 12 }, (x, i) => "r" + i))];
    const turn = (list) => list[0].map((x, i) => list.map((c) => c[i])), whole = await read(turn(first.concat(cols)));
    for (const c of cols) { const a = J(column(whole, c[0])), b = J(column(await read(turn(first.concat([c]))), c[0])); if (a !== b) off.push("file " + t + ", " + J(c.slice(1, 5)) + ": beside the others " + a.slice(0, 160) + ", alone " + b.slice(0, 160)); }
  }
  return off;
}
let bad = 0; const check = (ok, name, extra) => { if (!ok) bad++; console.log((ok ? "  ok    " : "  FAIL  ") + name + (extra ? "  (" + extra + ")" : "")); };
const now = await seen(asPage(path.join(path.dirname(fileURLToPath(import.meta.url)), ".."))); check(!now.length, "every column beside others is read as it is by itself, and as worked out by hand: both orders of days, both decimal signs, units, sizes, per cents", now.slice(0, 3).join(" | "));
for (const [what, from, to] of [["one month for both orders of days", "dayfirst !== false ? f.md : f.mm", "f.md !== undefined ? f.md : f.mm"], ["one figure for both decimal signs", "x = eu ? f.nu : f.ne;", "x = f.nu !== undefined ? f.nu : f.ne;"], ["the record of the text before for one as long", "if (s === FACT_LAST) return FACT_REC;", "if (FACT_LAST && s.length === FACT_LAST.length) return FACT_REC;"],
  ["a size lost", "v = f.sz = sizeIn0(s);", "v = f.sz = null;"], ["a record found by its place alone", "if (RUN[i] !== s) { RULED.looked += 3;", "if (i >= RUN.length) { RULED.looked += 3;"], ["a space of another kind not cleaned", "\\u00a0\\u202f\\u2007\\u2009\\r]|^", "\\r]|^"], ["a word that says nothing not looked up", "s.length > EMPTY_LEN", "s.length > 4"]]) {
  let cut = null; try { cut = swap(SRC, from, to); } catch (e) {} check(cut, "the reader still says " + JSON.stringify(from)); if (cut) { const got = await seen(cut).catch((e) => ["stopped: " + e.message]); check(got.length > 0, "broken on purpose, it is seen: " + what, got.length + " differ"); }
}
console.log(bad ? bad + " check(s) failed" : "all passed"); process.exit(bad ? 1 : 0);
