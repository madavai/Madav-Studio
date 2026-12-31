// Paste anything (plan step F18): node tools/check-pasteany.mjs
// templates/pasteany.js (PORTAL.pasteany) is pure: read here alone, words set out as a table must be parted into cells whatever parts
// them, a cell must be read as a number however it is written, a paste must be called figures only where it has a column of numbers
// and rows enough, a paste with no heading must be given one by rule, and what the figures become (the block, the slide's title) must
// follow the page's own measures, groupings and months.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const read = (f) => fs.readFileSync(path.join(ROOT, "templates", f), "utf8"), W = {}, SRC = read("pasteany.js");
new Function("window", "globalThis", SRC)(W, W); new Function("window", "globalThis", read("blocks.js"))(W, W); new Function("window", "globalThis", read("register-json-sentence-patterns-names.js"))(W, W); new Function("window", "globalThis", read("register-descriptions.js"))(W, W); new Function("window", "globalThis", read("register.js"))(W, W);
const PA = W.PORTAL.pasteany, B = W.PORTAL.blocks, J = JSON.stringify;
check(!/\b(document|localStorage|querySelector|addEventListener|Date|Math\.random|setTimeout)\b/.test(SRC.replace(/^\s*\/\/.*$/gm, "")), "the rule names no page, no screen, no store, no clock and no chance");
const want = [["Region", "Sales"], ["North", "1200"], ["South", "950"]];
check(J(PA.cells("Region\tSales\nNorth\t1200\nSouth\t950\n")) === J(want) && J(PA.cells("Region\tSales\r\nNorth\t1200\r\nSouth\t950")) === J(want), "cells parted by tabs (a spreadsheet's copy), whatever ends its lines");
check(J(PA.cells("Region;Sales\nNorth;1200\nSouth;950")) === J(want) && J(PA.cells("Region,Sales\nNorth,1200\nSouth,950")) === J(want) && J(PA.cells("Region|Sales\nNorth|1200\nSouth|950")) === J(want), "by semicolons, commas or bars");
check(J(PA.cells("| Region | Sales |\n|---|---:|\n| North | 1200 |\n| South | 950 |")) === J(want) && J(PA.cells("Region    Sales\nNorth     1200\nSouth     950")) === J(want), "a table drawn with bars and dashes; columns parted by two spaces or more");
check(J(PA.cells('Name,Sales\n"Smith, Ann","1,200"\n"O""Neil",950')) === J([["Name", "Sales"], ["Smith, Ann", "1,200"], ['O"Neil', "950"]]), "quotes hold a comma and a doubled quote");
check(J(PA.cells("A sentence of prose, with a comma.\nAnd another line without.")) === J([]) && J(PA.cells("one line only")) === J([]) && J(PA.cells("")) === J([]) && J(PA.cells(null)) === J([]), "prose is no table; one line is no table");
check(PA.num("1,234.50") === 1234.5 && PA.num("1.234,50") === 1234.5 && PA.num("1 234") === 1234 && PA.num("12,5") === 12.5 && PA.num("1,234") === 1234 && PA.num("1.234.567") === 1234567, "a number however its thousands and decimals are written");
check(PA.num("$1,200") === 1200 && PA.num("€ 950") === 950 && PA.num("45%") === 45 && PA.num("(300)") === -300 && PA.num("-12.5") === -12.5 && PA.num("−7") === -7 && PA.num("USD 80") === 80 && PA.num("80 EUR") === 80, "with a currency sign, per cent, brackets or a minus");
check(PA.num("North") === null && PA.num("") === null && PA.num("12 apples") === null && PA.num("1.2.3") === null && PA.num("Q1 2026") === null && PA.num("2026-01") === null, "words, a date and a mixed cell are no number");
const R = PA.read(want);
check(R.kind === "figures" && R.rows === 3 && R.cols === 2 && J(R.nums) === J([1]) && R.named === true && J(R.cells) === J(want), "a heading, a column of names and a column of numbers: figures", J(R));
check(PA.read([["North", "1200"], ["South", "950"], ["East", "400"]]).kind === "figures" && J(PA.read([["North", "1200"], ["South", "950"]]).cells[0]) === J(["Name", "Value"]) && J(PA.read([["a", "b", "1", "2"], ["c", "d", "3", "4"]]).cells[0]) === J(["Name", "Name 2", "Value", "Value 2"]), "no heading: the columns named by rule, in their order");
check(J(PA.read([["Region", "", "Sales", "Sales"], ["N", "x", "1", "2"], ["S", "y", "3", "4"]]).cells[0]) === J(["Region", "Column 2", "Sales", "Sales 2"]), "a heading left empty or said twice is named by rule");
check(PA.read([["Name", "Role"], ["Ann", "Lead"], ["Bo", "Dev"]]).kind === "table" && PA.read([["Region", "Sales"], ["North", "1200"]]).kind === "table" && PA.read([["Only"], ["1"], ["2"]]).kind === "" && PA.read([]).kind === "" && PA.read(null).kind === "", "words alone, or one row of data: a table as before; one column or nothing: nothing");
check(PA.read([["Item", "Note", "Cost"], ["A", "n/a", "12"], ["B", "ok", "x"], ["C", "", "7"], ["D", "", "9"]]).kind === "figures" && J(PA.read([["Item", "Cost"], ["A", "12"], ["B", "x"], ["C", "y"]]).nums) === J([]), "six in ten of a column's filled cells must be numbers");
check(J(PA.read([["  Region ", "Sales", ""], ["", "", ""], ["North", " 1 200 ", ""], ["South", "950", ""]]).cells) === J([["Region", "Sales"], ["North", "1 200"], ["South", "950"]]), "tidied: trimmed, empty rows and empty columns left out");
check(PA.csv([["a", 'b"c'], ["1,5", ""]]) === '"a","b""c"\n"1,5",""', "the cells as the reader takes them: every cell quoted");
const A = { measures: [["sales", "Sales"]], dims: [["month", "Month"], ["region", "Region"]], months: ["2026-01", "2026-02", "2026-03"] };
const A1 = { measures: [["sales", "Sales"]], dims: [["region", "Region"]], months: [] }, A2 = { measures: [["sales", "Sales"]], dims: [["month", "Month"]], months: ["2026-01", "2026-02"] }, A3 = { measures: [["sales", "Sales"]], dims: [], months: [] };
const p = (a) => PA.plan(a, B.alive);
check(p(A).bk === "race" && J(p(A).d) === J({ form: "bars", m: "sales", dims: ["region"] }) && p(A1).bk === "podium" && p(A2).bk === "line" && J(p(A2).d.dims) === J(["month"]) && p(A3).bk === "count" && p(A3).d.form === "figure" && PA.plan(null, B.alive) === null && PA.plan({ measures: [] }) === null,
  "the block by rule: months and a grouping race, a grouping alone a podium, months alone a line, neither the figure", J([p(A).bk, p(A1).bk, p(A2).bk, p(A3).bk]));
check([A, A1, A2, A3].every((a) => B.KINDS.indexOf(p(a).bk) >= 0 && B.KINDS.indexOf(PA.plan(a).bk) >= 0 && (B.wish(p(a).bk, a) || p(a).d)), "each is a living block of the gallery, with its own description of these figures");
check(PA.title(A, p(A).d) === "Sales by Region" && PA.title(A2, p(A2).d, { by: "par", month: "mois" }) === "Sales par mois" && PA.title(A3, p(A3).d) === "Sales" && PA.title(null, null) === "", "the slide's title by rule, the joining words in the language in use");
check(PA.name(R) === "Sales by Region" && PA.name(R, { by: "por" }, ["sales POR region", "x"]) === "Sales por Region 2" && PA.name(R, null, ["Sales by Region", "Sales by Region 2"]) === "Sales by Region 3" && PA.name(PA.read([["1", "2"], ["3", "4"], ["5", "6"]])) === "Value" && PA.name(null) === "", "the source's name from its own headings; a name already taken gets the next number");
check(J([{ text: "a\tb", files: ["image/png"] }, { text: "", own: true }, { text: "", files: ["image/png"] }, { text: "" }, null].map((c) => PA.takes(c, "cell"))) === J([{ take: "words", say: "" }, { take: "words", say: "" }].concat([{ take: "", say: "A picture cannot stand in a cell yet. Nothing was changed." }], Array(2).fill({ take: "", say: "There is nothing to paste. Nothing was changed." }))),
  "SV1: what a paste may bring to a cell: its words before a picture, an empty cell copied in the app; a picture brings nothing, in words, and so does an empty clipboard");
const slide = [{ text: "a word" }, { text: "", files: ["image/png"] }, { text: "" }, { text: "", own: true }, { text: "a word", files: ["image/png"] }, { text: "shot.png", files: ["image/png"], names: ["shot.png"] }, { text: " ", files: ["text/csv"] }].map((c) => PA.takes(c, "slide"));
check(J(slide.map((x) => x.take)) === J(["words", "picture", "", "words", "words", "picture", ""]) && slide.every((x) => !!x.say === !x.take) && [2, 6].every((i) => /^Nothing was pasted: /.test(slide[i].say)), "a slide takes words, a picture and what was copied on its screen; words go before a picture, but a picture's own file name is no word; nothing, and a file that is none of these, is said (step PC1)", J(slide));
const RAW = JSON.parse(read("register.json")), reg = W.PORTAL.register.take(RAW), core = JSON.parse(read("../../packages/ground-switchboard/src/register-table.json")).core.rows.filter((r) => r.id === "pasteany")[0];
check(["deck:pasteany", "dash:pasteany"].every((id) => reg.caps.some((c) => c.id === id && c.step === "F18" && c.words.fr.name && c.words.es.name)) && core && core.slides === "on" && core.dashboards === "on" && J(core.caps) === J(["deck:pasteany", "dash:pasteany"]), "described in the register for a slide and a dashboard, in three languages, step F18; its row of the core table switches both");
console.log(bad ? "\n" + bad + " failed" : "\nall passed");
process.exit(bad ? 1 : 0);
