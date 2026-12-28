// Made-up workbooks, one a shape, for the check of every cell (tools/check-workbook.mjs; step WB1, docs/briefs/WB1.md: "a workbook opens here
// as it is there"). Each is written cell by cell at its own address, as a person keeps a sheet: a title and rows of totals above the
// headings, two tables on a sheet, a summary as a spreadsheet program lays it, gaps, hidden things, merged headings, awkward words and
// figures, days in several writings, and one formula of each family. Nothing of the app is used; nobody's file is in here.
//
//   books() -> [{ name, about, bytes, book }]      the small ones, in a fixed order (`book`: what each was written from)
//   large(rows, cols) -> { name, about, bytes }      a list of that size with formulas down its rows (63,000 by 95 by default; by hand)
//   write(book) -> bytes      book { sheets: [{ name, cells: { A1: cell }, hidden, hideRows: [3], hideCols: ["C"], merges: ["A1:C1"], pivot: "A3:E9",
//                                               tables: [{ name, ref: "A1:C5", cols: ["Name", "Team", "Salary"], totals: 0 }] }],
//                             names: { Rate: "Notes!$B$1" }, date1904 }
//   bare(o) -> { name, about, bytes, rows, cols, units, mb }      a list whose rows and cells name no address, as the app's own download writes one (step HF5, F342; see there)
//   node tools/workbooks.mjs <file.xlsx> '{"rows":60000,"cols":4}'      that list written to a file (a press of tests/points.json brings it in)
//     a cell: a number, a word, or { v, f: a formula's text, s: "day" | "pct" | "money" | "time" | "euro" | "thousand" | "hours" | "pct0" | "pct1" | "month" | "year" | "daytime" | "dollars", t: "e" an error | "b" true or false,
//             sh: [a shared formula's number, "F5:F10" on its first cell] }
import zlib from "node:zlib"; import fs from "node:fs"; import { pathToFileURL } from "node:url";
import { pack } from "./sheetsbook.mjs";
const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const X0 = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", PKG = "http://schemas.openxmlformats.org/package/2006/relationships";
export const colOf = (i) => { let t = ""; i++; while (i > 0) { t = String.fromCharCode(65 + (i - 1) % 26) + t; i = Math.floor((i - 1) / 26); } return t; };
export const colNo = (s) => { let n = 0; for (const ch of s.toUpperCase()) n = n * 26 + ch.charCodeAt(0) - 64; return n - 1; };
const FORMS = { day: 1, pct: 2, money: 3, time: 4, euro: 5, thousand: 6, hours: 7, pct0: 8, pct1: 9, month: 10, year: 11, daytime: 12, dollars: 13 };      // the place of each number form among the cell forms below
// a block of rows put down from an address on: put(cells, "B4", [["Item", "Units"], ["Pens", 2]])
export function put(cells, at, rows) { const m = /^([A-Z]+)([0-9]+)$/.exec(at), c0 = colNo(m[1]), r0 = +m[2]; rows.forEach((row, i) => row.forEach((v, j) => { if (v !== null && v !== undefined && v !== "") cells[colOf(c0 + j) + (r0 + i)] = v; })); return cells; }
export const day = (y, m, d) => Math.round((Date.UTC(y, m - 1, d) - Date.UTC(1899, 11, 30)) / 86400000);      // a day as the file counts it (from 1900)

export function write(book) {
  const strings = [], ix = new Map(), str = (t) => { if (!ix.has(t)) { ix.set(t, strings.length); strings.push(t); } return ix.get(t); };
  const sheetXml = (s) => {
    const byRow = new Map(); Object.keys(s.cells).forEach((a) => { const m = /^([A-Z]+)([0-9]+)$/.exec(a); if (!byRow.has(+m[2])) byRow.set(+m[2], []); byRow.get(+m[2]).push([colNo(m[1]), a, s.cells[a]]); });
    const rows = [...byRow.keys()].sort((a, b) => a - b).map((r) => `<row r="${r}"${(s.hideRows || []).indexOf(r) >= 0 ? ' hidden="1"' : ""}>` + byRow.get(r).sort((a, b) => a[0] - b[0]).map(([, a, c]) => {
      const o = c !== null && typeof c === "object" ? c : { v: c }, st = o.s ? ` s="${FORMS[o.s]}"` : "", f = o.f == null ? "" : o.sh ? `<f t="shared" si="${o.sh[0]}"${o.sh[1] ? ` ref="${o.sh[1]}"` : ""}>${o.sh[1] ? esc(o.f) : ""}</f>` : o.arr ? `<f t="array" ref="${o.arr}">${esc(o.f)}</f>` : `<f>${esc(o.f)}</f>`;
      const cm = o.cm ? ' cm="1"' : ""; if (o.t === "e") return `<c r="${a}"${cm} t="e"${st}>${f}<v>${esc(o.v)}</v></c>`; if (o.t === "b") return `<c r="${a}" t="b"${st}>${f}<v>${o.v ? 1 : 0}</v></c>`;
      if (typeof o.v === "number") return `<c r="${a}"${cm}${st}>${f}<v>${String(o.v)}</v></c>`;
      return o.f != null ? `<c r="${a}"${cm} t="str"${st}>${f}<v>${esc(o.v)}</v></c>` : `<c r="${a}" t="s"${st}><v>${str(String(o.v))}</v></c>`;
    }).join("") + "</row>").join("");
    const cols = (s.hideCols || []).map((c) => `<col min="${colNo(c) + 1}" max="${colNo(c) + 1}" hidden="1" width="9"/>`).join("");
    return X0 + `<worksheet xmlns="${MAIN}" xmlns:r="${REL}">` + (cols ? `<cols>${cols}</cols>` : "") + `<sheetData>${rows}</sheetData>` + ((s.merges || []).length ? `<mergeCells count="${s.merges.length}">` + s.merges.map((m) => `<mergeCell ref="${m}"/>`).join("") + "</mergeCells>" : "") +
      ((s.tables || []).length ? `<tableParts count="${s.tables.length}">` + s.tables.map((t, k) => `<tablePart r:id="rId${k + 1}"/>`).join("") + "</tableParts>" : "") + "</worksheet>";
  };
  const more = book.sheets.some((s) => Object.values(s.cells).some((c) => c && typeof c === "object" && FORMS[c.s] > 7));      // (forms few books ask for: a book without them is written as it ever was)
  const S = book.sheets, files = [], sheets = S.map(sheetXml), piv = S.map((s, i) => (s.pivot ? i : -1)).filter((i) => i >= 0);
  files.push(["[Content_Types].xml", X0 + `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>` + S.map((s, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join("") + `<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`]);
  files.push(["_rels/.rels", X0 + `<Relationships xmlns="${PKG}"><Relationship Id="rId1" Type="${REL}/officeDocument" Target="xl/workbook.xml"/></Relationships>`]);
  files.push(["xl/workbook.xml", X0 + `<workbook xmlns="${MAIN}" xmlns:r="${REL}">` + (book.date1904 ? '<workbookPr date1904="1"/>' : "") + "<sheets>" + S.map((s, i) => `<sheet name="${esc(s.name)}" sheetId="${i + 1}"${s.hidden ? ' state="hidden"' : ""} r:id="rId${i + 1}"/>`).join("") + "</sheets>" +
    (book.names ? "<definedNames>" + Object.keys(book.names).map((k) => `<definedName name="${esc(k)}">${esc(book.names[k])}</definedName>`).join("") + "</definedNames>" : "") + "</workbook>"]);
  files.push(["xl/_rels/workbook.xml.rels", X0 + `<Relationships xmlns="${PKG}">` + S.map((s, i) => `<Relationship Id="rId${i + 1}" Type="${REL}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join("") + `<Relationship Id="rId${S.length + 1}" Type="${REL}/sharedStrings" Target="sharedStrings.xml"/><Relationship Id="rId${S.length + 2}" Type="${REL}/styles" Target="styles.xml"/></Relationships>`]);
  files.push(["xl/styles.xml", X0 + `<styleSheet xmlns="${MAIN}"><numFmts count="${more ? 5 : 2}"><numFmt numFmtId="164" formatCode="&quot;$&quot;#,##0.00"/><numFmt numFmtId="165" formatCode="[$€-2]#,##0.00"/>${more ? '<numFmt numFmtId="166" formatCode="0.0%"/><numFmt numFmtId="167" formatCode="yyyy"/><numFmt numFmtId="168" formatCode="&quot;$&quot;#,##0"/>' : ""}</numFmts><fonts count="1"><font><sz val="11"/><name val="Arial"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="${more ? 14 : 8}">` +
    [0, 14, 10, 164, 20, 165, 4, 46].concat(more ? [9, 166, 17, 167, 22, 168] : []).map((n) => `<xf numFmtId="${n}" fontId="0" fillId="0" borderId="0" xfId="0"${n ? ' applyNumberFormat="1"' : ""}/>`).join("") + "</cellXfs></styleSheet>"]);
  sheets.forEach((x, i) => files.push([`xl/worksheets/sheet${i + 1}.xml`, x]));
  // a summary is a pivot table of the file: its description and where its rows come from, reached from its sheet as a spreadsheet program writes them
  piv.forEach((i, n) => {
    files.push([`xl/worksheets/_rels/sheet${i + 1}.xml.rels`, X0 + `<Relationships xmlns="${PKG}"><Relationship Id="rId1" Type="${REL}/pivotTable" Target="../pivotTables/pivotTable${n + 1}.xml"/></Relationships>`]);
    files.push([`xl/pivotTables/pivotTable${n + 1}.xml`, X0 + `<pivotTableDefinition xmlns="${MAIN}" name="PivotTable${n + 1}" cacheId="${n + 1}"><location ref="${S[i].pivot}" firstHeaderRow="1" firstDataRow="1" firstDataCol="1"/></pivotTableDefinition>`]);
    files.push([`xl/pivotTables/_rels/pivotTable${n + 1}.xml.rels`, X0 + `<Relationships xmlns="${PKG}"><Relationship Id="rId1" Type="${REL}/pivotCacheDefinition" Target="../pivotCache/pivotCacheDefinition${n + 1}.xml"/></Relationships>`]);
    files.push([`xl/pivotCache/pivotCacheDefinition${n + 1}.xml`, X0 + `<pivotCacheDefinition xmlns="${MAIN}" xmlns:r="${REL}"><cacheSource type="worksheet"><worksheetSource ref="A1:E9" sheet="${esc(S[i].from || S[0].name)}"/></cacheSource></pivotCacheDefinition>`]);
  });
  // a table the file names (a formula names it and its column): its description, reached from its sheet
  let tn = 0; S.forEach((s, i) => { if (!(s.tables || []).length) return;
    files.push([`xl/worksheets/_rels/sheet${i + 1}.xml.rels`, X0 + `<Relationships xmlns="${PKG}">` + s.tables.map((t, k) => `<Relationship Id="rId${k + 1}" Type="${REL}/table" Target="../tables/table${tn + k + 1}.xml"/>`).join("") + "</Relationships>"]);
    s.tables.forEach((t) => { tn++; files.push([`xl/tables/table${tn}.xml`, X0 + `<table xmlns="${MAIN}" id="${tn}" name="${esc(t.name)}" displayName="${esc(t.name)}" ref="${t.ref}"${t.totals ? ` totalsRowCount="${t.totals}"` : ""}><tableColumns count="${t.cols.length}">` + t.cols.map((c, k) => `<tableColumn id="${k + 1}" name="${esc(c)}"/>`).join("") + "</tableColumns></table>"]); }); });
  files.push(["xl/sharedStrings.xml", X0 + `<sst xmlns="${MAIN}" count="${strings.length}" uniqueCount="${strings.length}">` + strings.map((t) => `<si><t xml:space="preserve">${esc(t)}</t></si>`).join("") + "</sst>"]);
  return pack(files);
}

// ---- the books ----
const TEAMS = ["North", "South", "East", "West"], ITEMS = ["Pens", "Ink", "Pads", "Clips", "Tape", "Glue"];
// a list of sales: headings at `at`, n rows; Worth is Units times Price in every row (a formula where `fm`), shared down the column where `sh`
function list(cells, at, n, o) {
  o = o || {}; const m = /^([A-Z]+)([0-9]+)$/.exec(at), c0 = colNo(m[1]), r0 = +m[2], L = (j) => colOf(c0 + j);
  put(cells, at, [["Item", "Team", "Day", "Units", "Price", "Worth"]]);
  for (let i = 0; i < n; i++) { const r = r0 + 1 + i + (o.gap && i >= o.gap ? 1 : 0), u = (i % 5) + 1, p = [10.5, 3.25, 1, 0.2, 4.75, 12][i % 6];
    put(cells, L(0) + r, [[ITEMS[i % 6], TEAMS[i % 4], { v: day(2026, 1 + (i % 3), 3 + i), s: "day" }, u, { v: p, s: "money" }, o.fm ? { v: u * p, f: `${L(3)}${r}*${L(4)}${r}`, s: "money", sh: o.sh != null ? [o.sh, i ? "" : `${L(5)}${r0 + 1}:${L(5)}${r0 + n + (o.gap ? 1 : 0)}`] : null } : { v: u * p, s: "money" }]]); }
  return { first: r0 + 1, last: r0 + n + (o.gap ? 1 : 0), L };
}
const sumOf = (n, f) => { let t = 0; for (let i = 0; i < n; i++) t += f(i); return t; };
export function books() {
  const out = [], add = (name, about, book) => out.push({ name: name + ".xlsx", about, bytes: write(book), book });      // `book`: what it was written from, for the reader's own check
  // 1. a list with a title and two rows of totals above its headings, an empty row inside, a total row under it
  { const c = {}, t = list(c, "A4", 7, { fm: true, sh: 0, gap: 4 }), units = sumOf(7, (i) => (i % 5) + 1), worth = sumOf(7, (i) => ((i % 5) + 1) * [10.5, 3.25, 1, 0.2, 4.75, 12][i % 6]);
    put(c, "A1", [["Sales, first quarter (made up)", "Rate", 0.2]]); put(c, "C2", [["Seen", { v: units, f: `SUBTOTAL(9,D${t.first}:D${t.last})` }, null, { v: worth, f: `SUBTOTAL(9,F${t.first}:F${t.last})`, s: "money" }]]);
    put(c, "A" + (t.last + 1), [["Total", null, null, { v: units, f: `SUM(D${t.first}:D${t.last})` }, null, { v: worth, f: `SUM(F${t.first}:F${t.last})`, s: "money" }]]);
    for (let r = t.first; r <= t.last; r++) if (c["A" + r]) { const w = c["F" + r].v;
      put(c, "G" + r, [[{ v: w / worth, f: `F${r}/F$${t.last + 1}`, s: "pct" }, { v: w * 0.2, f: `F${r}*$C$1` }, { v: sumOf(7, (i) => (ITEMS[i % 6] === c["A" + r] ? ((i % 5) + 1) : 0)), f: `SUMIF($A:$A,A${r},$D:$D)` }, { v: c["E" + r].v, f: `VLOOKUP(A${r},$A$${t.first}:$F$${t.last},5,FALSE)`, s: "money" }]]); }
    put(c, "G4", [["Share", "Tax", "Units of the item", "Its price"]]);
    add("title-totals", "A list under a title and two rows of totals, an empty row inside it, a total row under it; formulas of the row's own cells shared down, a share of the total row, a cell of the title, SUMIF over whole columns, a look-up on the same sheet", { sheets: [{ name: "Sales", cells: c }] }); }
  // 2. two tables on a sheet: side by side, and one under the other
  { const a = {}, b = {}; list(a, "A1", 6); put(a, "I1", [["Team", "Target"], ["North", 40], ["South", 35], ["East", 20], ["West", 25]]);
    list(b, "A1", 4); put(b, "A8", [["Team", "Lead", "Since"], ["North", "Ada", { v: day(2024, 5, 1), s: "day" }], ["South", "Ben", { v: day(2025, 2, 14), s: "day" }]]);
    add("two-tables", "Two tables on a sheet, side by side; and on a second sheet one under the other", { sheets: [{ name: "Side by side", cells: a }, { name: "One under the other", cells: b }] }); }
  // 3. a summary as a spreadsheet program lays it: its filter on top, a column a month, groups with their name on the first row alone, a grand total; and one beside a list
  { const l = {}, s = {}, x = {}; list(l, "A1", 9); list(x, "A1", 5);
    put(s, "A1", [["Team", "(All)"]]); put(s, "A3", [["Sum of Worth", "Month"], ["Item", "Jan", "Feb", "Mar", "Grand Total"], ["Pens", 10.5, null, 21, 31.5], ["Ink", null, 6.5, 3.25, 9.75], ["Pads", 3, 4, null, 7], ["Grand Total", 13.5, 10.5, 24.25, 48.25]]);
    put(x, "I2", [["Row Labels", "Sum of Units"], ["North", 4], ["   Pens", 1], ["   Tape", 3], ["South", 2], ["   Ink", 2], ["Grand Total", 6]]);
    add("summary", "A summary alone on its sheet (its filter over it, a column a month, a grand total), the list it was made from, and a summary beside a list with the names of two groups nested", { sheets: [{ name: "List", cells: l }, { name: "By month", cells: s, pivot: "A3:E8", from: "List" }, { name: "Beside", cells: x, pivot: "I2:J8", from: "List" }] }); }
  // 4. gaps and what a file hides: empty rows and columns between, columns without a heading (with values, and with none), hidden rows, columns and a sheet, merged headings over two rows
  { const g = {}, h = {}; put(g, "A1", [["Order", "Item", null, "Units", null, null, "Note"], ["A-1", "Pens", "x", 2, null, null, "first"], [], ["A-2", "Ink", "y", 3, null, null, "after an empty row"], ["A-3", "Pads", null, 4, null, null, "hidden row"], ["A-4", "Tape", "z", 5]]);
    put(h, "A1", [["Order", "Figures", null, "Words"], [null, "Units", "Price", "Item"], ["B-1", 2, 10.5, "Pens"], ["B-2", 3, 3.25, "Ink"]]);
    add("gaps", "Empty rows and columns between, a column with values and no heading, columns with neither, a hidden row and column, a hidden sheet, headings merged over two rows", { sheets: [{ name: "Gaps", cells: g, hideRows: [5], hideCols: ["G"] }, { name: "Merged", cells: h, merges: ["B1:C1", "A1:A2"] }, { name: "Hidden", cells: put({}, "A1", [["Key", "Value"], ["a", 1]]), hidden: true }] }); }
  // 5. words and figures that are awkward: long, with breaks, "-", "N/A", errors, 15 digits, tiny and huge, per cents, money, noughts in front, days in five writings, a time
  { const w = {}, long = "word ".repeat(1000).trim();
    put(w, "A1", [["Code", "Words", "Figure", "Share", "Paid", "Day"], ["00012", long, 123456789.012345, { v: 0.125, s: "pct" }, { v: 1234.5, s: "money" }, { v: day(2026, 6, 14), s: "day" }], ["00013", "two\nlines", 0.000000123, { v: 1, s: "pct" }, { v: 0.05, s: "money" }, "14/06/2026"],
      ["0-7", "no\u00a0break", 9.99e20, "-", "N/A", "2026-06-14"], ["-", "N/A", { v: "#N/A", t: "e" }, { v: "#DIV/0!", t: "e" }, { v: true, t: "b" }, "14.06.2026"], ["A1", "  spaces round  ", -0.5, { v: 0.3333333333333333, s: "pct" }, { v: -12.34, s: "money" }, "June 14, 2026"], ["A2", "tab\there", 1e-7, null, 0, " 14/06/2026"], ["A3", "", 42, null, null, { v: 0.5625, s: "time" }]]);
    add("words", "Words of 5,000 letters, with a break in them, with a space that does not break; \"-\", \"N/A\" and errors; 15 digits, tiny and huge figures, per cents, money, noughts in front; days in five writings and a time", { sheets: [{ name: "Words", cells: w }] });
    add("percents", "Per cents beside figures that are none in one column, before and after them (step IN2)", { sheets: [{ name: "Assumptions", cells: put({}, "A1", [["Assumption", "Value"], ["Hours a year", 1720], ["Growth", { v: 0.03, s: "pct" }], ["Raise", { v: 0.025, s: "pct" }], ["Exchange", 1.08], ["Seats", 1200]]) }] });
    // money, thousands apart and hours, a column all in one form and a column whose cells differ, under a title with a year in it; a summary with money a month (F306)
    { const f = {}, m = {}; put(f, "A1", [["Paid in 2026", 2026, 2026], null, ["Item", "Worth", "Paid", "Units", "Hours", "Plain"], ["Pens", { v: 1234.5, s: "money" }, { v: 1234.5, s: "money" }, { v: 12000, s: "thousand" }, { v: 1.25, s: "hours" }, 1234.5], ["Ink", { v: 20, s: "money" }, { v: 20, s: "euro" }, { v: 7.5, s: "thousand" }, { v: 0.5, s: "hours" }, 20],
        ["Pads", { v: -3.456, s: "money" }, 15, { v: 3, s: "thousand" }, { v: 0.25, s: "hours" }, 15], ["Caps", { v: 2, s: "money" }, { v: 0.1, s: "pct" }, 4, { v: 0.75, s: "hours" }, 2], ["All", { v: 1253.044, f: "SUM(B4:B7)", s: "money" }, null, null, null, null]].map((r) => r || []));
      put(m, "A1", [["Team", "Jan 2026", "Feb 2026", "Mar 2026"], ["North", { v: 10, s: "money" }, { v: 20.5, s: "money" }, { v: 30, s: "money" }], ["South", { v: 1000, s: "money" }, { v: 5, s: "euro" }, { v: 6, s: "money" }]]);
      add("money", "Money, thousands apart and hours: a column in one form, a column whose cells differ, a title with a year in it, a formula's money, a summary with money a month", { sheets: [{ name: "Paid", cells: f }, { name: "By month", cells: m }] }); }
    add("days-1904", "A workbook that counts its days from 1904", { date1904: true, sheets: [{ name: "Days", cells: put({}, "A1", [["What", "Day"], ["first", { v: 0, s: "day" }], ["later", { v: 44725, s: "day" }]]) }] }); }
  // 6. one formula of each family, also on another sheet: a look-up, INDEX with MATCH, a running total, an array, a name
  { const p = {}, o = {}; put(p, "A1", [["Item", "Price"], ["Pens", 10.5], ["Ink", 3.25], ["Pads", 1]]);
    put(o, "A1", [["Item", "Units", "Price", "Worth", "Running", "By index", "Twice"]]);
    [["Pens", 2, 10.5], ["Ink", 3, 3.25], ["Pads", 4, 1]].forEach(([n, u, pr], i) => { const r = i + 2, run = [21, 30.75, 34.75][i];
      put(o, "A" + r, [[n, u, { v: pr, f: `VLOOKUP(A${r},Prices!$A:$B,2,FALSE)` }, { v: u * pr, f: `B${r}*C${r}` }, { v: run, f: `SUM(D$2:D${r})` }, { v: pr, f: `INDEX(Prices!$B$2:$B$4,MATCH(A${r},Prices!$A$2:$A$4,0))` }, { v: u * 2, f: "B2:B4*2", arr: i ? null : "G2:G4" }]]); if (i) delete o["G" + r].f; });
    put(o, "A6", [["With tax", null, null, { v: 34.75 * 1.2, f: "SUM(D2:D4)*(1+Rate)" }]]);
    add("formulas", "A look-up and INDEX with MATCH on another sheet, a running total, an array over a column, a name of the workbook", { sheets: [{ name: "Orders", cells: o }, { name: "Prices", cells: p }], names: { Rate: "0.2" } }); }
  // 6b. formulas that fill several cells (step FN2): one that grows by itself (the file's mark `cm`), one over a fixed range as the older kind is, one whose size the file says otherwise, one the app does not know, a name
  // of its own, and an older formula that names a list where one value belongs: there it means the cell of its own row
  { const c = {}, grow = (at, f, ref, vals) => { const m = /^([A-Z]+)([0-9]+)$/.exec(at); vals.forEach((l, i) => l.forEach((v, j) => { c[colOf(colNo(m[1]) + j) + (+m[2] + i)] = i || j ? v : { v, f, arr: ref, cm: 1 }; })); };
    put(c, "A1", [["Country", "Item", "Units", "France", "", "", "Order", "Twice", "Own row", "Short", "Cube", "Share"], ["France", "Pens", 40], ["Spain", "Paper", 15], ["France", "Ink", 25], ["Italy", "Pens", 60]]);
    grow("D2", '_xlfn._xlws.FILTER(A2:C5,A2:A5="France")', "D2:F3", [["France", "Pens", 40], ["France", "Ink", 25]]); grow("G2", "_xlfn._xlws.SORT(C2:C5)", "G2:G5", [[15], [25], [40], [60]]);
    put(c, "H2", [[{ v: 80, f: "C2:C5*2", arr: "H2:H5" }], [30], [50], [120]]); put(c, "I2", [[{ v: 80, f: "C2:C5*2" }], [{ v: 30, f: "C2:C5*2" }], [{ v: 50, f: "C2:C5*2" }], [{ v: 120, f: "C2:C5*2" }]]);
    grow("J2", "_xlfn.SEQUENCE(4)", "J2:J3", [[1], [2]]); grow("K2", 'CUBESET("Sales","x")', "K2:K3", [["a"], ["b"]]); put(c, "L2", [[{ v: 140, f: "_xlfn.LET(_xlpm.u,C2:C5,SUM(_xlpm.u))", arr: "L2", cm: 1 }]]);
    add("fills", "Formulas that fill several cells, growing by themselves and over a fixed range, a name of its own, an older one that means its own row", { sheets: [{ name: "Fills", cells: c }] }); }
  // 7. a summary printed on a sheet as plain cells, with no summary object behind it (the owner's workbook holds four, 24 December 2026): two
  // titles and a filter line on top, a column a month, two groupings nested (the first's name on its first row alone), a subtotal a group, a grand total
  { const s = {}, months = ["Jan 2026", "Feb 2026", "Mar 2026", "Apr 2026", "May 2026", "Jun 2026"], rows = [["Team", "Item", ...months, "Total"]], grand = months.map(() => 0), add0 = (a, b) => a + (b || 0);
    put(s, "A1", [["Worth by team and item (made up)"], ["Printed on 14 June 2026"], ["Team", "(All)"]]);
    TEAMS.slice(0, 3).forEach((t, g) => { const sub = months.map(() => 0);
      ITEMS.slice(g, g + 3).forEach((it, i) => { const f = months.map((m, k) => ((g + i + k) % 4 ? ((g * 7 + i * 3 + k * 5) % 9) * 10 + 5 : null)); f.forEach((v, k) => { sub[k] += v || 0; grand[k] += v || 0; }); rows.push([i ? null : t, it, ...f, f.reduce(add0, 0)]); });
      rows.push([t + " Total", null, ...sub, sub.reduce(add0, 0)]); });
    rows.push(["Grand Total", null, ...grand, grand.reduce(add0, 0)]); put(s, "A5", rows);
    add("printed-summary", "A summary printed on a sheet as plain cells: two titles and a filter line on top, a column a month, two groupings nested, a subtotal a group and a grand total", { sheets: [{ name: "By month", cells: s }] }); }
  return out;
}
export function large(rows, cols) {
  rows = rows || 63000; cols = cols || 95; const c = {}, L = colOf; put(c, "A1", [["Plan (made up)"]]); c["D2"] = { v: 0, f: `SUBTOTAL(9,D4:D${rows + 3})` };
  put(c, "A3", [Array.from({ length: cols }, (x, j) => (j === 0 ? "Line" : j === 1 ? "Key" : j === 2 ? "Units" : j === 3 ? "Rate" : j === 4 ? "Worth" : j === 5 ? "Units of key" : j % 7 === 6 ? null : "Field " + (j + 1)))]);
  let total = 0; for (let i = 0; i < rows; i++) { const r = i + 4, u = (i % 37) + 1, p = (i % 11) * 5; total += p; c["A" + r] = "L" + (i + 1); c["B" + r] = "K" + ((i % 500) + 1); c["C" + r] = u; c["D" + r] = p; c["E" + r] = { v: u > 0 ? u * p : 0, f: `IF(C${r}>0,C${r}*D${r},0)`, sh: [0, i ? "" : `E4:E${rows + 3}`] };
    if (i < 500) c["F" + r] = { v: 0, f: `SUMIF($B:$B,B${r},$C:$C)` }; for (let j = 6; j < cols; j++) if (j % 7 !== 6) c[L(j) + r] = j % 3 ? (i * 7 + j * 13) % 1000 : "v" + ((i * (j + 1)) % 50); }
  c["D2"].v = total; for (let i = 0; i < 500; i++) { let t = 0; for (let k = i; k < rows; k += 500) t += (k % 37) + 1; c["F" + (i + 4)].v = t; }
  return { name: "large.xlsx", about: rows + " rows by " + cols + " columns under a title and a row of SUBTOTAL, a shared formula down every row, SUMIF over whole columns", bytes: write({ sheets: [{ name: "Plan", cells: c }] }) };
}

// ---- a list whose rows and cells name no address (step HF5, point F342) ----
// A workbook's description lets a row leave its number out and a cell its address: the row then stands one after the row before it, the cell one after
// the cell before it. The app's own download is written so, and other programs write so too. Made a row at a time, so a large one is quick.
//   bare({ rows | mb, cols, addr, words, tag, stored, formula, late }) -> { name, about, bytes, rows (the headings among them), cols, units (the sum of the column Units), mb (the sheet's text) }
//     rows    how many rows under the headings (60,000);  mb: instead, as many as make the sheet's text at least that many MB
//     cols    4 to 26: Line (a word of its own a row), Shop, Units, Price, then words and figures in turn
//     addr    "none" | "rows" (a row names its number, its cells nothing) | "cells" (the other way round) | "all" |
//             "some": every 7th row names its number and stands one row further down than it would (a row left empty before it), the rows after it name none;
//                     in every 5th row the third cell is left out and the fourth names its address, the cells after it name none
//     words   "inline" (in the cell, as the app's download writes them) | "shared" (each word once in the workbook's list of words) | "long" (shared, and each row's own word 90 letters long: the list itself is read in parts)
//     tag     a prefix on every name of the sheet's and the list's text ("x": <x:row>), as some programs write
//     stored  the parts as they are, not packed (a program packs them as a rule)
//     formula the last column is Units times Price as a formula, with its figure
//     swap    with addr "rows" or "all": the row at this place (the headings are 0) and the one after it are written the other way round in the file, each with its own number (1, 2, 3, 5, 4, 6)
//     hollow  every 6th row is followed by a row written empty (<row/>), and every 4th row's second cell is written empty (<c/>): each still counts its place
//     late    a per cent appears in the column Price from this row on alone (what a column wears is first known late in the file)
//     quiet   with `late` and four columns: from this row to the first per cent the cell of Price is left out (a few plain figures on top, then nothing until the per cents)
export function packed(files) {      // a package whose files are packed, as a program writes a workbook
  const enc = new TextEncoder(), T = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; T[n] = c >>> 0; }
  const crc = (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = T[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }, parts = [], dir = []; let at = 0;
  for (const [name, text] of files) {
    const n = enc.encode(name), d = typeof text === "string" ? enc.encode(text) : text, z = new Uint8Array(zlib.deflateRawSync(d, { level: 1 })), c = crc(d), h = new DataView(new ArrayBuffer(30)), e = new DataView(new ArrayBuffer(46));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(8, 8, true); h.setUint32(14, c, true); h.setUint32(18, z.length, true); h.setUint32(22, d.length, true); h.setUint16(26, n.length, true);
    e.setUint32(0, 0x02014b50, true); e.setUint16(4, 20, true); e.setUint16(6, 20, true); e.setUint16(10, 8, true); e.setUint32(16, c, true); e.setUint32(20, z.length, true); e.setUint32(24, d.length, true); e.setUint16(28, n.length, true); e.setUint32(42, at, true);
    parts.push(new Uint8Array(h.buffer), n, z); dir.push(new Uint8Array(e.buffer), n); at += 30 + n.length + z.length;
  }
  const size = dir.reduce((s, x) => s + x.length, 0), end = new DataView(new ArrayBuffer(22)); end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, size, true); end.setUint32(16, at, true);
  const all = parts.concat(dir, [new Uint8Array(end.buffer)]), out = new Uint8Array(all.reduce((s, x) => s + x.length, 0)); let o = 0; for (const x of all) { out.set(x, o); o += x.length; } return out;
}
const HOLLOW = { hollow: 1 };
export function bare(o) {
  o = o || {}; const cols = Math.max(4, Math.min(26, o.cols || 4)), addr = o.addr || "none", words = o.words || "inline", p = o.tag ? o.tag + ":" : "", want = o.mb ? o.mb * 1048576 : 0, many = o.mb ? Infinity : o.rows == null ? 60000 : o.rows;
  const strings = [], ix = new Map(), str = (t) => { let k = ix.get(t); if (k === undefined) { ix.set(t, k = strings.length); strings.push(t); } return k; }, out = [], HEAD = ["Line", "Shop", "Units", "Price"]; let size = 0, units = 0, at = 0, n = 0;
  const word = (a, t) => (words === "inline" ? `<${p}c${a} t="inlineStr"><${p}is><${p}t>${esc(t)}</${p}t></${p}is></${p}c>` : `<${p}c${a} t="s"><${p}v>${str(t)}</${p}v></${p}c>`), fig = (a, v, s) => `<${p}c${a}${s ? ' s="' + s + '"' : ""}><${p}v>${v}</${p}v></${p}c>`;
  const row = (i, cells) => {      // i: the row's place in the list, from 0 (the headings)
    const jump = addr === "some" && i > 0 && i % 7 === 0, own = addr === "rows" || addr === "all" || jump; if (jump) at++;
    const t = `<${p}row${own ? ' r="' + (at + 1) + '"' : ""}>` + cells.map((c, j) => { if (c === null) return ""; const a = addr === "cells" || addr === "all" || (addr === "some" && i % 5 === 0 && j === 3) ? ` r="${colOf(j)}${at + 1}"` : ""; if (c === HOLLOW) return `<${p}c${a}/>`; return typeof c === "string" ? word(a, c) : c.f ? `<${p}c${a}><${p}f>${esc(c.f)}</${p}f><${p}v>${c.v}</${p}v></${p}c>` : fig(a, c.v, c.s); }).join("") + `</${p}row>`;
    at++; n++; size += t.length; out.push(t);
    if (o.hollow && i > 0 && i % 6 === 0) { const e = `<${p}row/>`; at++; size += e.length; out.push(e); }      // (a row written empty holds no cell: it is no row of the list's words, and the rows after it stand one further down)
  };
  row(0, Array.from({ length: cols }, (x, j) => HEAD[j] || (o.formula && j === cols - 1 ? "Worth" : "Field " + (j + 1))));
  for (let i = 0; i < many && !(want && size >= want); i++) {
    const u = (i % 9) + 1, pr = (i % 50) + 0.5, r = at + 1 + (addr === "some" && (i + 1) % 7 === 0 ? 1 : 0); units += u;
    row(i + 1, Array.from({ length: cols }, (x, j) => (j === 0 ? (words === "long" ? "Line " + (i + 1) + " " + "abcdefghi ".repeat(8) : "L" + (i + 1)) : j === 1 ? (o.hollow && (i + 1) % 4 === 0 ? HOLLOW : "Shop " + (i % 40)) : j === 2 ? (addr === "some" && (i + 1) % 5 === 0 ? null : { v: u }) : j === 3 ? (o.late && i + 1 >= o.late ? { v: pr / 100, s: 2 } : o.quiet && i + 1 >= o.quiet ? null : { v: pr })
      : o.formula && j === cols - 1 ? { v: addr === "some" && (i + 1) % 5 === 0 ? 0 : u * pr, f: `C${r}*D${r}` } : j % 2 ? { v: (i * 7 + j * 13) % 1000 } : "v" + ((i * (j + 1)) % 50))));
    if (addr === "some" && (i + 1) % 5 === 0) units -= u;      // (its cell of Units is left out)
  }
  if (o.swap > 0 && o.swap + 1 < out.length) { const t = out[o.swap]; out[o.swap] = out[o.swap + 1]; out[o.swap + 1] = t; }
  const sheet = X0 + `<${p}worksheet xmlns${o.tag ? ":" + o.tag : ""}="${MAIN}"><${p}sheetData>` + out.join("") + `</${p}sheetData></${p}worksheet>`, files = [];
  files.push(["[Content_Types].xml", X0 + `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>`]);
  files.push(["_rels/.rels", X0 + `<Relationships xmlns="${PKG}"><Relationship Id="rId1" Type="${REL}/officeDocument" Target="xl/workbook.xml"/></Relationships>`]);
  files.push(["xl/workbook.xml", X0 + `<workbook xmlns="${MAIN}" xmlns:r="${REL}"><sheets><sheet name="List" sheetId="1" r:id="rId1"/></sheets></workbook>`]);
  files.push(["xl/_rels/workbook.xml.rels", X0 + `<Relationships xmlns="${PKG}"><Relationship Id="rId1" Type="${REL}/worksheet" Target="worksheets/sheet1.xml"/></Relationships>`]);
  if (o.late) files.push(["xl/styles.xml", X0 + `<styleSheet xmlns="${MAIN}"><cellXfs count="3"><xf numFmtId="0"/><xf numFmtId="14"/><xf numFmtId="10"/></cellXfs></styleSheet>`]);
  if (words !== "inline") files.push(["xl/sharedStrings.xml", X0 + `<${p}sst xmlns${o.tag ? ":" + o.tag : ""}="${MAIN}" count="${strings.length}" uniqueCount="${strings.length}">` + strings.map((t) => `<${p}si><${p}t>${esc(t)}</${p}t></${p}si>`).join("") + `</${p}sst>`]);
  files.push(["xl/worksheets/sheet1.xml", sheet]);
  const mb = sheet.length / 1048576, name = "bare-" + [addr, words, o.tag || "", o.formula ? "formula" : "", o.late ? "late" : "", o.quiet ? "quiet" : "", o.swap ? "swap" : "", o.hollow ? "hollow" : "", o.stored ? "stored" : "", mb >= 1 ? mb.toFixed(1) + "mb" : n + "rows"].filter(Boolean).join("-") + ".xlsx";
  return { name, about: (n - 1) + " rows by " + cols + " columns, " + mb.toFixed(1) + " MB of sheet; addresses: " + addr + "; words: " + words, bytes: (o.stored ? pack : packed)(files), rows: n, last: at, cols, units, mb };
}
// by hand, and for a press: node tools/workbooks.mjs <file.xlsx> '<what bare() takes, as JSON>'
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) { const b = bare(JSON.parse(process.argv[3] || "{}")); fs.writeFileSync(process.argv[2], b.bytes); console.log(process.argv[2] + ": " + b.about + "; Units add up to " + b.units); }
