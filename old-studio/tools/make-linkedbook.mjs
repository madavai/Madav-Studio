// Made-up workbooks whose sheets read each other, for the points D97, D98 and D99 (tests/points.json; step WB1b): written cell by cell by the one writer
// of the made-up books (tools/workbooks.mjs), nobody's file. Which one is said by the name of the file asked for:
//   budget.xlsx         a sheet of assumptions with two named cells, and a budget whose months, quarter and year hang on them
//   budget-newer.xlsx   the same a month on: another rate of growth
//   year.xlsx           twelve month sheets and a year that adds them up through the sheets
//   people.xlsx         a table the file names, and formulas that name it and its columns; a figure under the table that is none of it
//   circle.xlsx         two sheets that read each other
//   jours.xlsx          a workbook in French (step MN2): the days on one sheet, their months written by TEXT on a second, which reads the first, and a third that reads and looks up those names; every way a
//                       formula reaches a day of another sheet: its cell, a named cell, a table's column
//   jours-newer.xlsx    the same a month on: other figures, every row where it stood
//   sums.xlsx           step R-Form-1 (F153): orders on one sheet, and sums on a second that read its cells; sums-newer.xlsx: the same with 5 lamps
//   stale.xlsx          a workbook saved with an answer its own formula does not give (step FM2)
//
//   node tools/make-linkedbook.mjs <out.xlsx>
import fs from "fs"; import path from "path";
import { write, put, colOf, day } from "./workbooks.mjs";
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
export function linked(name) {
  if (/^budget/.test(name)) {
    const g = /newer/.test(name) ? 0.2 : 0.1, inf = 0.1, a = {}, b = {}, lines = [["Rent", 1000], ["Staff", 5000], ["Travel", 2000]], tot = [0, 0, 0, 0, 0];
    put(a, "A1", [["Assumption", "Value"], ["Growth", g], ["Inflation", inf]]);
    put(b, "A1", [["Line", "Base", "Jan", "Feb", "Mar", "Quarter", "Year"]]);
    lines.forEach(([n, base], i) => { const r = i + 2, jan = base * (1 + g), feb = jan * (1 + inf), mar = feb * (1 + inf), q = jan + feb + mar, v = [jan, feb, mar, q, q * 4]; v.forEach((x, k) => { tot[k] += x; });
      put(b, "A" + r, [[n, base, { v: jan, f: `B${r}*(1+Growth)` }, { v: feb, f: `C${r}*(1+Inflation)` }, { v: mar, f: `D${r}*(1+Assumptions!$B$3)` }, { v: q, f: `SUM(C${r}:E${r})` }, { v: q * 4, f: `F${r}*4` }]]); });
    put(b, "A5", [["Total", 8000].concat(tot.map((x, k) => ({ v: x, f: `SUM(${colOf(k + 2)}2:${colOf(k + 2)}4)` })))]);
    return write({ sheets: [{ name: "Assumptions", cells: a }, { name: "Budget", cells: b }], names: { Growth: "Assumptions!$B$2", Inflation: "Assumptions!$B$3" } });
  }
  if (/^year/.test(name)) {
    const sheets = MONTHS.map((m, i) => ({ name: m, cells: put({}, "A1", [["Line", "Worth"], ["Sales", 100 * (i + 1)], ["Costs", 40 * (i + 1)], ["Profit", { v: 60 * (i + 1), f: "B2-B3" }]]) }));
    sheets.push({ name: "Year", cells: put({}, "A1", [["Line", "Worth"], ["Sales", { v: 7800, f: "SUM(Jan:Dec!B2)" }], ["Costs", { v: 3120, f: "SUM(Jan:Dec!B3)" }], ["Profit", { v: 4680, f: "B2-B3" }], ["First half", { v: 2100, f: "SUM(Jan:Jun!B2)" }]]) });
    return write({ sheets });
  }
  if (/^people/.test(name)) {
    const p = {}, s = {}, pay = [1000, 2000, 3000, 4000];
    put(p, "A1", [["Name", "Team", "Salary", "Bonus"]]); ["Ada", "Ben", "Cy", "Dee"].forEach((n, i) => put(p, "A" + (i + 2), [[n, i % 2 ? "South" : "North", pay[i], { v: pay[i] * 0.1, f: "tblPeople[[#This Row],[Salary]]*0.1" }]]));
    put(p, "A7", [["Not of the table", null, 99999]]); put(p, "F1", [["Paid", { v: 10000, f: "SUM(tblPeople[Salary])" }]]);
    put(s, "A1", [["What", "Figure"], ["All salaries", { v: 10000, f: "SUM(tblPeople[Salary])" }], ["The mean", { v: 2500, f: "AVERAGE(tblPeople[Salary])" }], ["People", { v: 4, f: "COUNTA(tblPeople[Name])" }], ["Salaries and bonuses", { v: 11000, f: "SUM(tblPeople[[Salary]:[Bonus]])" }]]);
    return write({ sheets: [{ name: "People", cells: p, tables: [{ name: "tblPeople", ref: "A1:D5", cols: ["Name", "Team", "Salary", "Bonus"] }] }, { name: "Summary", cells: s }] });
  }
  if (/^jours/.test(name)) {
    const M = "janvier février mars avril mai juin juillet août septembre octobre novembre décembre".split(" "), more = /newer/.test(name) ? 1000 : 0, j = {}, m = {}, l = {}, sold = M.map((x, i) => 100 * (i + 1) + more);
    put(j, "A1", [["Rang", "Jour", "Ventes", "Nom"]]); put(m, "A1", [["Mois", "Ventes", "En mars"]]);
    M.forEach((x, i) => { const r = i + 2; put(j, "A" + r, [[i + 1, { v: day(2026, i + 1, i + 3), s: "day" }, sold[i], { v: x, f: 'TEXT(tblJours[[#This Row],[Jour]],"mmmm")' }]]);
      put(m, "A" + r, [[{ v: x, f: `TEXT(Jours!B${r},"mmmm")` }, { v: sold[i], f: `Jours!C${r}` }, { v: i === 2 ? sold[i] : 0, f: `IF(TEXT(Jours!B${r},"mmmm")="mars",Jours!C${r},0)` }]]); });
    put(l, "A1", [["Quoi", "Valeur"], ["Le premier mois", { v: "janvier 2026", f: 'Mois!A2&" 2026"' }], ["Le mois du jour choisi", { v: "avril", f: 'TEXT(Choisi,"mmmm")' }], ["Ses ventes", { v: sold[3], f: 'INDEX(Mois!$B$2:$B$13,MATCH(TEXT(Choisi,"mmmm"),Mois!$A$2:$A$13,0))' }], ["Ventes de mars", { v: sold[2], f: "SUM(Mois!C2:C13)" }]]);
    return write({ sheets: [{ name: "Jours", cells: j, tables: [{ name: "tblJours", ref: "A1:D13", cols: ["Rang", "Jour", "Ventes", "Nom"] }] }, { name: "Mois", cells: m }, { name: "Lecture", cells: l }], names: { Choisi: "Jours!$B$5" } });
  }
  // step DW1: a tab on which no table is found (F552); halves of a year written "2025E", and the next year's (F554); a sheet with Total twice, and the same with revised figures (F550)
  if (/^inputs/.test(name)) return write({ sheets: [{ name: "Plan", cells: put({}, "A1", [["What", "Value"], ["Base", 1000], ["Next", { v: 1100, f: "1000*(1+Inputs!B1)" }], ["Mine", 1]]) }, { name: "Inputs", cells: put({}, "A1", [["Growth", 0.1]]) }] });
  // the same step, after its review: no heading in the first row, so a sum reads that row too. A tab of one row, a tab of figures alone, a table under a line of its own (its headings in row 3)
  if (/^firstrow/.test(name)) return write({ sheets: [{ name: "Plan", cells: put({}, "A1", [["What", "Value"], ["Base", 2021], ["Figures", { v: 9, f: "SUM('Only figures'!A1:B3)" }], ["How many", { v: 6, f: "COUNT('Only figures'!A1:B3)" }], ["Under a line", { v: 721, f: "SUM(Titled!B1:B5)" }], ["Mine", 1]]) },
    { name: "One row", cells: put({}, "A1", [[7, 8, 9]]) }, { name: "Only figures", cells: put({}, "A1", [[1, 2], [3, 4], [5, -6]]) }, { name: "Titled", cells: put(put({}, "A1", [["Rate", 1]]), "A3", [["Item", "Cost", "Shop"], ["Rent", 700, "North"], ["Tea", 20, "South"]]) }] });
  if (/^halves/.test(name)) { const next = /next/.test(name); return write({ sheets: [{ name: "Halves", cells: put({}, "A1", [["Part", "State", "Rate"], ...["H1", "H2"].map((x, k) => [x, next ? "2026E" : "2025E", (k + 2 + (next ? 0.5 : 0)) / 10])]) }] }); }
  if (/^totals/.test(name)) { const more = /revised/.test(name) ? 1 : 0; return write({ sheets: [{ name: "Totals", cells: put({}, "A1", [["Item", "Cost"], ["VAT", 20 + more], ["Total", 20 + more], ["Tip", 5 + more], ["Total", 5 + more], ["Rent", 700 + more]]) }] }); }
  // step FM2 (F667): a workbook whose formulas were not worked out anew before it was saved: Rent says 600 in the file, where 2 at 350 are 700; the newer one says 25 for Tea, where 4 at 6 are 24
  if (/^stale/.test(name)) { const next = /newer/.test(name), L = [["Rent", 2, 350, next ? 700 : 600], ["Tea", 4, next ? 6 : 5, next ? 25 : 20], ["Gas", 8, 10, 80]]; return write({ sheets: [{ name: "Costs", cells: put({}, "A1", [["Item", "Qty", "Price", "Worth"], ...L.map(([n, q, p, w], i) => [n, q, p, { v: w, f: `B${i + 2}*C${i + 2}` }])]) }] }); }
  if (/^sums/.test(name)) { const n = /newer/.test(name) ? 5 : 14; return write({ sheets: [{ name: "Orders", cells: put({}, "A1", [["Item", "Units", "Price"], ["Lamp", n, 5], ["Chair", 3, 8], ["Desk", 9, 2], ["Shelf", 1, 7]]) }, { name: "Sums", cells: put({}, "A1", [["What", "Figure"], ["Three times the lamps", { v: n * 3, f: "Orders!B2*3" }], ["All units", { v: n + 13, f: "SUM(Orders!B2:B5)" }], ["Mine", 1]]) }] }); }
  if (/^circle/.test(name)) return write({ sheets: [{ name: "One", cells: put({}, "A1", [["What", "Figure"], ["Mine", 5], ["Theirs", { v: 7, f: "Two!B2" }]]) }, { name: "Two", cells: put({}, "A1", [["What", "Figure"], ["Mine", 7], ["Theirs", { v: 5, f: "One!B2" }]]) }] });
  throw new Error("no such book: " + name);
}
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) fs.writeFileSync(process.argv[2], linked(path.basename(process.argv[2])));
