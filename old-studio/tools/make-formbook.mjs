// Made-up workbooks whose rows hold formulas, for the points F451, F452 and F499 (tests/points.json; step R-Form-2): written cell by cell by the one writer of the made-up books (tools/workbooks.mjs),
// nobody's file. What each holds is said by the name of the file asked for, its parts one after another:
//   form            four lines of an order (Item, Units, Price, Worth) with Worth worked out in each row, a running total, a share of the total and a change on the row above
//   -t1 -t2 -t4     one, two or four lines of a title over the headings;  -total  a Total row under the list;  -gap  an empty row between its second and third line;  -rate  a rate in the title that Worth reads
//   -pct            the share in per cent, and the change on the row above as a growth in per cent
//   -more           the next file: two lines more, each with its own formulas
//
//   node tools/make-formbook.mjs <out.xlsx>
import path from "path"; import fs from "fs"; import { fileURLToPath } from "url";
import { write, put } from "./workbooks.mjs";
export const LINES = [["Lamp", 2, 10], ["Chair", 3, 20], ["Desk", 1, 70], ["Shelf", 5, 4]], MORE = [["Sofa", 1, 300], ["Rug", 4, 25]];
export function formed(name) {
  const on = (w) => new RegExp("-" + w + "(?=[-.]|$)").test(name), t = +((/-t(\d)/.exec(name) || [])[1] || 0), L = on("more") ? MORE : LINES, a = {}, h = t + 1, at = L.map((x, i) => h + 1 + i + (on("gap") && i > 1 ? 1 : 0)), end = at[at.length - 1], worth = L.map((x) => x[1] * x[2] * (on("rate") ? 2 : 1)), all = worth.reduce((x, y) => x + y, 0);
  for (let i = 0; i < t; i++) put(a, "A" + (i + 1), [[["Orders of the shop", "Made in March", "For the team", "All in one currency"][i]].concat(i === 0 && on("rate") ? ["Rate", 2] : [])]);
  put(a, "A" + h, [["Item", "Units", "Price", "Worth", "So far", "Share", "Change"]]); let sum = 0;
  L.forEach((x, i) => { const r = at[i]; sum += worth[i]; put(a, "A" + r, [[x[0], x[1], x[2], { v: worth[i], f: `B${r}*C${r}` + (on("rate") ? "*$C$1" : "") }, { v: sum, f: `SUM(D$${h + 1}:D${r})` }, { v: worth[i] / all, f: `D${r}/SUM(D$${h + 1}:D$${end})`, s: on("pct") ? "pct" : "" }].concat(i ? [on("pct") ? { v: worth[i] / worth[i - 1] - 1, f: `D${r}/D${at[i - 1]}-1`, s: "pct" } : { v: worth[i] - worth[i - 1], f: `D${r}-D${at[i - 1]}` }] : [])]); });
  if (on("total")) put(a, "A" + (end + 1), [["Total", { v: L.reduce((x, y) => x + y[1], 0), f: `SUM(B${h + 1}:B${end})` }, null, { v: all, f: `SUM(D${h + 1}:D${end})` }]]);
  return write({ sheets: [{ name: "Orders", cells: a }] });
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) fs.writeFileSync(process.argv[2], formed(path.basename(process.argv[2])));
