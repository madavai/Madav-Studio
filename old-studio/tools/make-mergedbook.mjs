// A made-up workbook with merged cells (step FF2, the point D102), for the presses of tests/points.json and the walk: node tools/make-mergedbook.mjs <file.xlsx> '{"rows": [["Region", "Sales"], ["North", 1], [null, 2]], "merges": ["A2:A3"]}'
//   rows: its cells from A1 on (null: empty; a cell as tools/workbooks.mjs has it: { "v": 46027, "s": "day" }); every: n, a merge of so many rows down the first column; count: those rows over and over, so many of them in all; more: [{ "name": "Notes", "rows": [[..]] }], further sheets behind it (step R-Behind)
import fs from "node:fs";
import { write, put } from "./workbooks.mjs";
const out = process.argv[2], o = JSON.parse(process.argv[3] || "{}"), head = o.rows.slice(0, 1), body = o.rows.slice(1), n = o.count || body.length, rows = head.concat(Array.from({ length: n }, (x, i) => body[i % body.length])), merges = (o.merges || []).slice();
if (o.every) for (let i = 0; i + o.every <= n; i += o.every) merges.push("A" + (i + 2) + ":A" + (i + 1 + o.every));
fs.writeFileSync(out, write({ sheets: [{ name: o.name || "List", cells: put({}, "A1", rows), merges }].concat((o.more || []).map((x) => ({ name: x.name, cells: put({}, "A1", x.rows) }))) }));
