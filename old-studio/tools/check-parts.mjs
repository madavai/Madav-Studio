// Reading in parts (templates/ingest.js) against reading whole: node tools/check-parts.mjs
// Every untidy test file of tests/messy.py, and texts made at random with every awkward thing a delimited file can hold
// (quotes, doubled quotes, line breaks inside quotes, \r\n split between two pieces, letters of two and four bytes), is read
// whole and in pieces of a few bytes up to the standard size. The tables and every reader's result must be the same.
import fs from "fs";
import os from "os";
import path from "path";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url"; import { reader } from "./sourcekit.mjs";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
globalThis.PORTAL = {};
new Function(fs.readFileSync(path.join(ROOT, "templates", "ingest-file-plain-values.js"), "utf8") + "\n" + fs.readFileSync(path.join(ROOT, "templates", "ingest.js"), "utf8"))();
const IN = PORTAL.ingest;
const kindOf = (n) => (/^(team|plan|chr|inc)-/.exec(n) || [])[1];
const said = async (p) => { try { const g = await p; return JSON.stringify(g) + "|" + JSON.stringify(g && g.match || null); } catch (e) { return "error: " + e.message + "|" + JSON.stringify(e.match || null); } };
const tablesOf = async (name, src) => { try { const f = await IN.tables(name, src); return JSON.stringify([f[0], f[1], f[1].names || null, f[1].hidden || null, f[2]]); } catch (e) { return "error: " + e.message; } };

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "portal-parts-"));
execFileSync("python3", [path.join(ROOT, "tests", "messy.py"), dir], { stdio: "ignore" });
const files = fs.readdirSync(dir).filter((n) => !/\.expected\.json$/.test(n)).sort();
const SIZES = (n) => (n < 40000 ? [3, 7, 64, 1000, 0] : n < 150000 ? [61, 1000, 0] : [65537, 0]);      // pieces of a few bytes for the small files; the large ones are cut at odd places
let off = [];
for (const n of files) {
  const bytes = new Uint8Array(fs.readFileSync(path.join(dir, n))), k = kindOf(n), job = (src) => (k ? IN.kinds[k].read(n, src) : IN.read(n, src));
  const t0 = await tablesOf(n, bytes), w0 = await said(job(bytes)), s0 = await said(IN.sheets(n, bytes)), a0 = await said(IN.any(n, bytes));
  for (const size of SIZES(bytes.length)) {
    IN.piece = size;
    const blob = new Blob([bytes]);
    if (await tablesOf(n, blob) !== t0) off.push(n + " tables @" + size);
    if (size !== 0 && size !== SIZES(bytes.length)[0]) continue;      // the readers take the tables as they come: in the smallest pieces and the standard ones
    if (await said(job(blob)) !== w0) off.push(n + " reader @" + size);
    if (await said(IN.sheets(n, new Blob([bytes]))) !== s0) off.push(n + " sheets @" + size);
    if (await said(IN.any(n, new Blob([bytes]))) !== a0) off.push(n + " any @" + size);
  }
}
IN.piece = 0;
check(!off.length, "every untidy test file (" + files.length + ") reads the same in parts as whole, with every reader, in pieces of 3 bytes to 4 MB", off.slice(0, 8).join(", "));

// step SV1: the row of names is told, and a column with neither a name nor a value is left out
{
  const text = "Visit,City,Amount,,\na1,Lyon,10,,\na2,Porto,20,late,\na3,Oslo,30,,\n", b = new TextEncoder().encode(text), got = async (map) => (await IN.any("v.csv", b, map)).data, a = await got(), t = await got({ head: 0, skip: [4] }), p = await IN.any("v.csv", new Blob([b]), { head: 0, skip: [4] });
  check(a.rows.length === 1 && t.rows.length === 3 && JSON.stringify(Object.values(t.labels)) === JSON.stringify(["Visit", "City", "Column 4", "Amount"]) && JSON.stringify(p.data) === JSON.stringify(t) && JSON.stringify(await got({ head: 99 })) === JSON.stringify(a), "SV1: told which row is the names, the reader takes it whatever is empty in it, in parts too; told nothing it finds it as before", JSON.stringify([a.rows.length, t]));
}

// step SV1, the follow-up: a word with a digit in it is a word, from a file and at a save; money and one unit down a column are figures still; a sheet saved keeps its columns of figures
{
  const J = JSON.stringify, enc = (t) => new TextEncoder().encode(t), say = (d) => d.cols.map((c) => d.labels[c] + ":" + (d.dims[c] ? "names" : (d.avg || []).includes(c) ? "average" : "sum " + d.rows.reduce((a, r) => a + (r[d.cols.indexOf(c)] || 0), 0))).join(" ");
  const T = "Name,Amount,Time,Size,Paid\n" + ["Item 1,100,8 h,1.2k,EUR 5", "Item 2,Item 2,7.5 h,3M,6 EUR", "Q3,220,8 h,5,\u20ac7", "x,300,6 h,10,8 \u20ac", "y,1,7 h,2,9 EUR", "z,1,7 h,2,9", "w,1,7 h,2,9", "v,1,7 h,2,9", "u,1,7 h,2,9", "t,1,7 h,2,9"].join("\n") + "\n";
  const a = (await IN.any("v.csv", enc(T))).data; check(say(a) === "Name:names Amount:sum 626 Time:sum 71.5 Size:sum 3001227 Paid:sum 80" && J(a.words.m0) === "[1]", "a word with a digit in it counts nothing; money, one unit down a column and thousands written short are figures", say(a) + J(a.words));
  const B = "City,Amount\nLyon,100\nPorto,20\nOslo,200\nRiga,300\n", b = (await IN.any("b.csv", enc(B))).data; delete b.rows; const w = async (x) => (await IN.retyped("b.csv", enc(B.replace("Porto,20", "Porto," + x)), { old: b })).data;
  const c = await w("Item 2"), d = await w("2 items"), e = (await IN.any("b.csv", enc(B.replace("Porto,20", "Porto,Item 2")))).data; check(say(c) === "City:names Amount:sum 600" && J(c.words.m0) === "[1]" && say(d) === "City:names Amount:sum 602" && J(d.words.m0) === "[]" && say(e) === "City:names Amount:names", "a word typed in a small table leaves its column a column of figures at the save; a figure typed with its unit there is that figure", [c, d, e].map(say).join(" | "));
  // what a reviewer brought in (24 December 2026, F47, F48, F51): a size is money's, or written on the figure; one and many are one unit; two units make no sum; an address, a code and an hour are no figure
  const col = async (h, l, map) => { const d = (await IN.any("c.csv", enc("Name," + h + "\n" + l.map((x, i) => "n" + i + "x," + (/,/.test(x) ? '"' + x + '"' : x)).join("\n") + "\n"), map)).data, k = d.cols.find((c) => d.labels[c] === h); return d.dims[k] ? "words" : d.rows.reduce((a, r) => Math.round((a + (r[d.cols.indexOf(k)] || 0)) * 1e6) / 1e6, 0) + ((d.words[k] || []).length ? " and " + d.words[k].length + " words" : ""); };
  const days = Array.from({ length: 20 }, (x, i) => i + 1 + (i ? " days" : " day")), many = (w, l) => Array.from({ length: 20 - l.length }, (x, i) => i + 1 + w).concat(l), CASES = [
    ["Length", ["5 m", "12 m", "3.5 m", "8 m"], "28.5"], ["Temp", ["300 K", "310 K"], "610"], ["Length", ["5m", "12m"], "17"], ["Gain", ["3.5M", "300K", "2k", "1bn"], "1003802000"], ["Gain", ["3 m \u20ac", "\u20ac5 k", "3 M\u20ac", "EUR 2 M"], "8005000"], ["Gain", ["$3 m", "\u20ac5 k", "3 M\u20ac", "EUR 2 M"], "words"],
    ["Stay", days, "210"], ["Count", ["1 item", "2 items", "1 item", "1 item", "1 item", "4 items"], "10"], ["Count", ["1 box", "3 boxes", "2 boxes", "4 boxes"], "10"], ["Count", many(" pcs", ["6 boxes"]), "words"], ["Weight", many(" kg", ["500 g"]), "words"], ["Dauer", ["1 Tag", "3 Tage", "2 Tage"], "6"],
    ["Worth", many("", ["Item 2"]), "190 and 1 words"], ["Street", ["3 Main Street", "14 Main Street"], "words"], ["Room", ["1A", "2A", "3A"], "words"], ["Net", ["4G", "5G", "3G"], "words"], ["Start", ["10 am", "11 am", "9 pm"], "words"], ["Start", ["10 am", "11 am"], "words"], ["Version", ["1.2.3", "1.2.4"], "words"], ["Worth", ["1.234.567", "2.000.000"], "3234567"], ["Worth", ["1,234,567", "12,34,567"], "2469134"], ["Worth", ["12kg", "8kg"], "20"], ["Worth", ["8 h", "7.5 h"], "15.5"],
    // F139, F140, F142, F143: a unit beside plain figures; one and many in three languages; a phone number; an address
    ["Stay", ["4 days", "2"], "6"], ["Stay", ["4 days", "2", "5 kg"], "words"], ["Count", ["1 entry", "3 entries"], "4"], ["Count", ["1 person", "4 people"], "5"], ["Count", ["1 child", "2 children"], "3"], ["Count", ["1 glass", "2 glasses", "1 bus", "3 buses"], "words"], ["Count", ["1 bus", "3 buses"], "4"], ["Nombre", ["1 journal", "2 journaux"], "3"], ["Nombre", ["1 tableau", "2 tableaux"], "3"], ["Nombre", ["1 pi\u00e8ce", "2 pi\u00e8ces"], "3"], ["Cantidad", ["1 unidad", "2 unidades"], "3"], ["Cantidad", ["1 vez", "2 veces"], "3"], ["Cantidad", ["1 d\u00eda", "2 d\u00edas"], "3"], ["Cantidad", ["1 cami\u00f3n", "2 camiones"], "3"], ["Cantidad", ["1 mes", "2 meses"], "3"],
    ["Mobile", ["+49 170 1234567", "+49 171 7654321"], "words"], ["Tel", ["170 1234567", "171 7654321"], "words"], ["Worth", ["+1 234 567", "2 000"], "1236567"], ["Address", ["7 Broadway", "3 Highway"], "words"], ["Seats", Array.from({ length: 20 }, (x, i) => i + 1 + (i ? " places" : " place")), "210"], ["Seats", ["1 lane", "2 lanes", "3 lanes"], "6"], ["Stock", ["5 St", "3 St"], "8"]];
  const off = []; for (const [h, l, want] of CASES) { const g = await col(h, l); if (g !== want) off.push(h + " " + l.slice(-3).join("/") + ": " + g + ", not " + want); } check(!off.length, "a unit is a unit and a size a size (" + CASES.length + " columns): 5 m is 5, 300K is 300,000, 1 day and 2 days are one unit, kg and g make no sum, 3 Main Street, 1A, 10 am and 1.2.3 are words", off.join(" | "));
  // F141: a column charts use as a figure keeps its key when a newer file, or a save, brings a second unit: nothing of it is added up, and it says which units it holds; brought back to one unit it is a figure again
  { const file = (l) => "Name,Weight\n" + l.map((x, i) => "n" + i + "x," + x).join("\n") + "\n", L = Array.from({ length: 19 }, (x, i) => i + 1 + " kg"), one = (await IN.any("w.csv", enc(file(L.concat("20 kg"))))).data, figs = { weight: "sum" }, two = (await IN.sheets("w.csv", enc(file(L.concat("500 g"))), { figs }))[0].data, al = IN.page.align(one, two), back = IN.page.align(al.data, (await IN.sheets("w.csv", enc(file(L.concat("3 kg"))), { figs }))[0].data), old = Object.assign({}, one); delete old.rows; const sv = (await IN.retyped("w.csv", enc(file(L.concat("500 g"))), { old })).data, m = (d) => d.rows.reduce((a, r) => a + (r[d.cols.indexOf("m0")] || 0), 0);
    check(m(one) === 210 && !al.gone.length && !al.fresh.length && J(al.data.sums) === J(["m0"]) && J(al.data.mixed.m0.u) === J(["kg", "g"]) && m(al.data) === 0 && !back.data.mixed && m(back.data) === 193 && J(sv.mixed.m0.u) === J(["kg", "g"]) && J(sv.sums) === J(["m0"]), "a second unit in a newer file or at a save: the column keeps its key, nothing of it is added up, and it says which units it holds; with one unit again it adds up", J([al.gone, al.fresh, al.data.mixed, m(al.data), back.data.mixed, m(back.data), sv.mixed]));
    // F210: joined with Add, what stands in the rows says it: the month with the grams replaced, the other month's kilograms count again; grams that come or stay leave it mixed
    const mon = (o) => "Month,Item,Weight\n" + Object.keys(o).map((k) => o[k].map((x, i) => k + ",i" + i + "," + x).join("\n")).join("\n") + "\n", kgs = (...l) => l.map((x) => x + " kg"), rd = async (o, prev) => { const d = (await IN.sheets("w.csv", enc(mon(o)), prev ? { figs } : undefined))[0].data; return prev ? IN.page.align(prev, d).data : d; }, st = (d) => [d.mixed ? d.mixed.m0.u.join() : "", m(d), (d.unit || {}).m0 || ""].join(" ");
    const base = await rd({ "2026-01": kgs(1, 2, 3), "2026-02": kgs(4, 5, 6) }), bad = await rd({ "2026-01": kgs(1, 2, 3, 4, 5), "2026-02": kgs(4, 5).concat("500 g") }, base), j1 = IN.page.add(bad, await rd({ "2026-02": kgs(10, 20, 30) }, bad)), j2 = IN.page.add(bad, await rd({ "2026-03": kgs(10, 20, 30) }, bad)), j3 = IN.page.add(j2, await rd({ "2026-02": kgs(7, 8, 9) }, j2)), j4 = IN.page.add(base, await rd({ "2026-03": ["100 g", "200 g", "300 g"] }, base));
    check(st(bad) === "kg,g 0 " && st(j1) === " 75 kg" && st(j2) === "kg,g 0 " && st(j3) === " 99 kg" && st(j4) === "kg,g 0 ", "Add works the units out from the rows that stand: none of either table's old answer is carried on", J([bad, j1, j2, j3, j4].map(st))); }
  // a workbook's words with the marks its file writes them with, and no name of the reader given twice (a later one stood in the place of the table of those marks)
  const src = reader(ROOT).replace(/ +=/g, " =") + fs.readFileSync(path.join(ROOT, "templates", "ingest.js"), "utf8").replace(/ \w+ = READS\.\w+[,;]/g, ""), top = {}; src.split("\n").forEach((l) => { const m = /^  function (\w+)/.exec(l) || /^  var (\w+) =/.exec(l); [m && m[1]].concat(/^  var /.test(l) ? [...l.replace(/"(?:[^"\\]|\\.)*"/g, "").matchAll(/, ([A-Z][A-Z_0-9]*) = /g)].map((x) => x[1]) : []).filter(Boolean).forEach((n) => { top[n] = (top[n] || 0) + 1; }); });
  const twice = Object.keys(top).filter((n) => top[n] > 1), marks = await IN.any("m.html", enc("<table><tr><th>Shop &amp; Co</th><th>Worth</th></tr><tr><td>A &lt; B</td><td>5</td></tr><tr><td>&quot;C&quot;</td><td>7</td></tr></table>")); check(!twice.length && J(marks.data.labels) === J({ d0: "Shop & Co", m0: "Worth" }) && J(marks.data.dims.d0) === J(["A < B", '"C"']), "each name of the reader is given once, and &amp; &lt; &quot; are read as what they stand for", J([twice, marks.data.labels, marks.data.dims]));
  const codes = /var CODES = (\[[^\]]*\])/.exec(fs.readFileSync(path.join(ROOT, "templates", "ingest-file-plain-values.js"), "utf8"))[1], coins = /COINS = \/\^\(\?:([A-Z|]+)\)/.exec(fs.readFileSync(path.join(ROOT, "templates", "cells-table-rules.js"), "utf8"))[1]; check(J(JSON.parse(codes)) === J(coins.split("|")), "the sheet and the reader of a file know the same money by its three letters");
}

// step IN2: what a workbook's number format says a cell is, told alike by the page's reader and its twin in Python
{
  const F = IN.form, KINDS = {
    day: ["yyyy-mm-dd", "dd/mm/yyyy", "d-mmm-yy;@", "[$-F800]dddd\\,\\ mmmm\\ dd\\,\\ yyyy", "[$-409]mmmm d, yyyy", 'yyyy"年"m"月"d"日";@', "[$-411]ggge年m月d日", "dd\\.mm\\.yyyy", "d mmm", "dddd", "aaaa", "[Red]d/m/yy", "[$-41E]d/m/bbbb"],
    "day time": ["d/m/yyyy h:mm", 'yyyy-mm-dd"T"hh:mm:ss', "yyyy-mm-ddThh:mm:ss", "[$-409]m/d/yy h:mm AM/PM;@", "dd.mm.yyyy hh:mm:ss.000"],
    month: ["mmm-yy", "mmmm yyyy", "yyyy-mm", "mm/yy", "mmmm", 'yyyy"年"m"月"'], year: ["yyyy", "yy"],
    time: ["h:mm", "hh:mm:ss", "h:mm AM/PM", "mm:ss", "mm:ss.0", "[$-F400]h:mm:ss\\ AM/PM", 'h"h"mm'], dur: ["[h]:mm", "[hh]:mm:ss", "[mm]:ss", "[h]"],
    "zero 5": ["00000", "[$-409]00000", "00000;@"], "zero 3": ["000"],
    "": ["General", "general", "Standard", "0", "0.00", "#,##0", "#,##0.00\\ \"€\"", '_-* #,##0.00\\ "days"_-', "0%", "0.00E+00", "@", "# ?/?", '"Day "0', "[$$-409]#,##0.00", "[$SEK] #,##0", "[Red]-#,##0", '0"d"', ""],
  };
  const cases = []; for (const k in KINDS) for (const c of KINDS[k]) cases.push([c, k]);
  const wrong = cases.filter(([c, k]) => F.kind(c) !== k).map(([c, k]) => c + ": " + F.kind(c) + ", not " + k);
  check(!wrong.length, "a number format says day, month, year, time, duration, noughts or nothing (" + cases.length + " formats)", wrong.join(" | "));
  // a figure, its kind, counted from 1904, and what is read
  const VALUES = [[46068, "day", 0, "2026-02-15"], [46068.7, "day", 0, "2026-02-15"], [44606, "day", 1, "2026-02-15"], [0, "day", 1, "1904-01-01"], [0, "day", 0, 0], [0.5, "day", 0, 0.5], [-3, "day", 0, -3], [1, "day", 0, "1900-01-01"], [59, "day", 0, "1900-02-28"], [61, "day", 0, "1900-03-01"],
    [13150, "day", 0, "1936-01-01"], [73415, "day", 0, "2100-12-31"], [73416, "day", 0, 73416], [46068.604166666664, "day time", 0, "2026-02-15 14:30"], [46068.604513888889, "day time", 0, "2026-02-15 14:30:30"], [46068.999999999, "day time", 0, "2026-02-16 00:00"], [46068, "day time", 0, "2026-02-15 00:00"],
    [46082, "month", 0, "2026-03"], [46082, "year", 0, 2026], [0.604, "time", 0, 0.604], [1.5, "dur", 0, 1.5], [12, "zero 5", 0, "00012"], [123456, "zero 5", 0, "123456"], [1.5, "zero 5", 0, 1.5], [-12, "zero 5", 0, -12], [46068, "", 0, 46068]];
  const off2 = VALUES.filter((v) => F.said(v[0], v[1], !!v[2]) !== v[3]).map((v) => v.slice(0, 3).join(" ") + ": " + F.said(v[0], v[1], !!v[2]) + ", not " + v[3]);
  check(!off2.length, "a figure is said as its format has it: the day, its hour, the month, the noughts; days counted from 1904 land on their own day", off2.join(" | "));
  const xf = (a) => a.map((n) => '<x:xf numFmtId="' + n + '"/>').join(""), styles = '<x:styleSheet xmlns:x="m"><x:numFmts count="2"><x:numFmt numFmtId="164" formatCode="dd/mm/yyyy;@"/><x:numFmt numFmtId="30" formatCode="0.0"/></x:numFmts><x:cellStyleXfs>' + xf([14]) + "</x:cellStyleXfs><x:cellXfs>" + xf([0, 164, 14, 17, 22, 30, 31, 33, 46, 58]) + '</x:cellXfs><x:dxfs><x:dxf><x:numFmt numFmtId="165" formatCode="yyyy"/></x:dxf></x:dxfs></x:styleSheet>', wb = '<workbook><workbookPr filterPrivacy="1" date1904="1"/></workbook>';
  const want = [["", "day", "day", "month", "day time", "", "day", "time", "dur", "day"], true], g = F.formats(styles, wb), none = F.formats("", "");
  check(JSON.stringify([g.of, g.late]) === JSON.stringify(want) && g.any && !none.any && !none.late && !none.of.length, "the styles of a workbook are read once: its own formats, the ones known by number, a format of its own before the known one", JSON.stringify(g));
  const twin = JSON.parse(execFileSync("python3", ["-c", "import json,sys;sys.path.insert(0,sys.argv[1]);from engine.ingest import table as t;d=json.load(sys.stdin);print(json.dumps([[t.format_kind(c) for c in d[0]],[t.formatted(v[0],v[1],bool(v[2])) for v in d[1]],list(t.formats(d[2],d[3])),[t.format_of(n) for n in range(64)]]))", ROOT], { input: JSON.stringify([cases.map((c) => c[0]), VALUES, styles, wb]) }));
  const mine = [cases.map((c) => F.kind(c[0])), VALUES.map((v) => F.said(v[0], v[1], !!v[2])), [g.of, g.late], Array.from({ length: 64 }, (x, n) => F.of(n))];
  check(JSON.stringify(twin) === JSON.stringify(mine), "the twin in Python says the same of every one", JSON.stringify(twin).slice(0, 300));
}

// step IN2, part B: money and per cents, by the words of a text file and by the number formats of a workbook, are the column's own form; two currencies in one column leave each cell its own words and are no sum (step RD1)
{
  const F = IN.form, K = [['"$"#,##0.00', "cur USD 2"], ["[$\u20ac-407]#,##0.00", "cur EUR 2"], ['#,##0.00\\ "\u20ac"', "cur EUR 2"], ["_-* #,##0 [$\u20ac-40C]_-;", "cur EUR 0"], ["0%", "pct 0"], ["0.0%", "pct 1"], ["#,##0", "num 0 1"], ["0.00", "num 2 0"], ["#,##0.000;[Red]-#,##0.000", "num 3 1"], ['0.0" days"', ""], ["00000", ""], ["# ?/?", ""], ['"Day "0', ""], ["[$USD] #,##0", "cur USD 0"], ["$#,##0.00_);[Red]($#,##0.00)", "cur USD 2"], ["General", ""], ["dd/mm/yyyy", ""], ["0.00E+00", ""]];
  const off3 = K.filter(([c, k]) => F.fig(c) !== k).map(([c, k]) => c + ": " + F.fig(c) + ", not " + k); check(!off3.length, "a number format says which money a figure is, or a per cent, or how many decimals it shows", off3.join(" | "));
  const read = async (t, n) => (await IN.any(n || "v.csv", typeof t === "string" ? new TextEncoder().encode(t) : t)).data, J = JSON.stringify, by = (d, l) => { const k = d.cols.find((c) => d.labels[c] === l), i = d.cols.indexOf(k), s = (d.said || []).indexOf(k); return { form: (d.forms || {})[k] || null, figs: d.rows.map((r) => r[i]), said: s < 0 ? null : d.rows.map((r) => r[d.cols.length + s]) }; };
  const a = await read("Item,Cost,Tax,Paid,Both,Plain\nPens,$10.50,25%,\"1.234,50 \u20ac\",$1.50,1\nInk,$3.25,10%,\"10,00 \u20ac\",\u20ac2,2\nPads,n/a,5.5%,\"3,5 \u20ac\",3,3\nMats,-$2,1%,late,$4,4\nGum,$1,1%,\"2 \u20ac\",$5,5\nCap,$1,1%,\"2 \u20ac\",$5,5\nHat,$1,1%,\"2 \u20ac\",$5,5\nTie,$1,1%,\"2 \u20ac\",$5,5\nFan,$1,1%,\"2 \u20ac\",$5,5\nJar,$1,1%,\"2 \u20ac\",$5,5\n");
  const c = by(a, "Cost"), t = by(a, "Tax"), p = by(a, "Paid"), b = by(a, "Both"), q = by(a, "Plain");
  check(J(c.form) === '{"k":"cur","cur":"USD","d":2}' && J(c.figs.slice(0, 4)) === "[10.5,3.25,null,-2]" && J(c.said.slice(0, 4)) === '[null,null,"n/a",null]' && J(t.form) === '{"k":"pct"}' && J(t.figs.slice(0, 3)) === "[25,10,5.5]" && t.said === null && J(p.form) === '{"k":"cur","cur":"EUR","d":2}' && p.figs[0] === 1234.5 && p.said[3] === "late"
    && b.form === null && J(b.figs.slice(0, 3)) === "[0,1,2]" && J(Object.values(a.dims).pop().slice(0, 3)) === '["$1.50","\u20ac2","3"]' && b.said === null && q.form === null && q.said === null, "from a text file: one sign is the column's form, two make names, a word that is no figure stays in its cell", J([c, t, p, b, q]));
  const w = new Uint8Array(fs.readFileSync(path.join(dir, "workbook-money.xlsx"))), W = await read(w, "w.xlsx"), B = W && ["Budget", "Fee", "Share", "Paid"].map((l) => by(W, l)); IN.piece = 61; const W2 = await read(new Blob([w]), "w.xlsx"); IN.piece = 0;
  check(J(B) === J([{ form: { k: "cur", cur: "USD", d: 2 }, figs: [1234.5, 10, -4], said: null }, { form: { k: "cur", cur: "EUR", d: 1 }, figs: [10.5, 3.25, 1], said: null }, { form: { k: "pct", d: 2 }, figs: [25, 10, 5.5], said: null }, { form: null, figs: [0, 1, 2], said: null }]) && J(W) === J(W2), "from a workbook the same by its formats, read in parts as whole", J([B, J(W) === J(W2)]));
  const days = await read(new Uint8Array(fs.readFileSync(path.join(dir, "workbook-days.xlsx"))), "d.xlsx"), sh = by(days, "Shift"), csv = new TextEncoder().encode("Shift,Item\n0.604166666666667,a\n0.5,b\n0.25,c\n"), kept = async (m) => { const d = (await IN.any("v.csv", csv, m)).data; return d.rows[0][d.cols.findIndex((c) => d.labels[c] === "Shift")]; };
  check(J(sh.form) === '{"k":"dur"}' && sh.figs[0] === 0.604166666666667 && await kept() === 0.604166666666667, "an hour alone is a figure written as an hour, and a sheet saved keeps it whole", J([sh, await kept()]));
}

// step HF5 (point F342): a workbook whose rows and cells name no address, as the app's own download writes it. A row stands one after the row before it, in whichever part
// of the reading that row was: read in parts, every row keeps its own number, and every formula, day and form its place, as read whole. In pieces of a few bytes a part
// ends inside a row, a cell, a formula and a shared word; in the standard pieces a list of 8 MB is read in three parts.
{
  const { bare } = await import("./workbooks.mjs"), J = JSON.stringify;
  const deep = (f) => J(f[1].map((t) => { const at = new Map(); t.forEach((r, i) => at.set(r, i)); return [t, t.no, t.fx, t.dy, t.wk, t.tm, t.hidR, t.hidC, Object.keys(t.nf || {}).map((c) => [c, t.nf[c].k, [...t.nf[c].x].map((x) => [at.get(x[0]), x[1]])])]; }));
  const both = async (b, sizes) => { const w = [deep(await IN.tables(b.name, b.bytes)), await said(IN.sheets(b.name, b.bytes))], off = [];
    for (const size of sizes) { IN.piece = size; if (deep(await IN.tables(b.name, new Blob([b.bytes]))) !== w[0]) off.push("tables @" + size); else if (await said(IN.sheets(b.name, new Blob([b.bytes]))) !== w[1]) off.push("sheets @" + size); } IN.piece = 0; return { off, whole: await IN.tables(b.name, b.bytes) }; };
  const KINDS = [{}, { addr: "rows" }, { addr: "cells" }, { addr: "all" }, { addr: "some" }, { addr: "some", formula: true, cols: 6 }, { words: "shared" }, { words: "long", addr: "some" }, { tag: "x" }, { tag: "x", words: "shared", addr: "some" }, { stored: true }, { stored: true, words: "long", formula: true, cols: 5 }, { hollow: true }, { hollow: true, addr: "some", words: "shared", formula: true, cols: 5 }, { late: 30 }, { late: 30, addr: "all" }, { late: 44, addr: "some", words: "shared" }], off = [];
  for (const k of KINDS) { const b = bare(Object.assign({ rows: 45, cols: 4 }, k)), g = await both(b, [3, 7, 64, 1000, 0]), t = g.whole[1][0], units = t.slice(1).reduce((a, r) => a + (r[2] || 0), 0);
    if (g.off.length) off.push(b.name + ": " + g.off.join(", ")); const held = t.filter((r) => r.length).length; if (held !== b.rows || t.no[t.no.length - 1] !== b.last - 1 || units !== b.units || new Set(t.no).size !== t.length) off.push(b.name + ": read whole it holds " + held + " rows to row " + (t.no[t.no.length - 1] + 1) + ", Units " + units + "; written: " + b.rows + " to row " + b.last + ", Units " + b.units); }
  check(!off.length, "a workbook whose rows and cells name no address (" + KINDS.length + " kinds: none, the rows alone, the cells alone, some, shared words, a prefix, packed or not, formulas, rows and cells written empty, a column's first per cent late in the file: point F406) reads the same in pieces of 3 bytes to 4 MB as whole: every row at its own number", off.slice(0, 6).join(" | "));
  const big = bare({ mb: 8.3, cols: 4 }), g = await both(big, [0]), t = g.whole[1][0], p = (await IN.tables(big.name, new Blob([big.bytes])))[1][0], back = p.no.filter((n, i) => i && n !== p.no[i - 1] + 1).length;
  check(!g.off.length && t.length === big.rows && p.length === big.rows && new Set(p.no).size === big.rows && !back, "such a list of " + (big.rows - 1).toLocaleString("en") + " rows (" + big.mb.toFixed(1) + " MB of sheet, three parts of the reading): every row comes in at its own number, none on top of another", J([g.off, t.length, p.length, new Set(p.no).size, back, big.rows]));
  // point F406: a few plain figures on top of a column, nothing under them, and its first per cent in the second part of the reading (row 40,000 of 60,000): the plain figures are read as the file
  // holds them, in parts as whole. Before, the second part knew of no plain figure, the column was read as one of per cents alone and every figure of it stood 100 times too large (0.5 as 50)
  { const late = bare({ rows: 60000, cols: 4, addr: "all", quiet: 20, late: 40000 }), sum = (d) => { const k = d.cols.indexOf(d.cols.find((c) => d.labels[c] === "Price")); return [d.rows.reduce((a, r) => a + (r[k] || 0), 0), d.rows[0][k], d.rows[18][k], d.rows[39999][k]].map((v) => Math.round(v * 1e6) / 1e6); };
    const w = sum((await IN.any(late.name, late.bytes)).data), p = sum((await IN.any(late.name, new Blob([late.bytes]))).data), want = [5180.995, 0.5, 18.5, 0.495];      // worked out: the 19 plain rows hold 0.5 to 18.5 (180.5); the 20,001 per cents a hundredth of 0.5 to 49.5 over and over (0.495, and 400 fifties of 12.5)
    check(J(w) === J(want) && J(p) === J(want), "a column's first per cent in the second part of the reading leaves the plain figures of the first part what the file holds: 0.5 is 0.5 and never 50, the column adds up to 5,180.995, in parts as whole", J([w, p])); }
  // decision 10001: a part ends where the piece says. A workbook not packed, of one sheet: read in pieces of 64 bytes the reading says how far it is at least once for every 64 bytes of its sheet (the
  // browser alone hands the whole sheet over in one go: then these checks would end no part inside a row, and would not see a fault of this kind again)
  { const b = bare({ rows: 45, cols: 4, stored: true }), sheetBytes = Math.round(b.mb * 1048576); let steps = 0; const was = IN.progress; IN.progress = (st) => { if (st && st.phase === "read") steps++; };
    IN.piece = 64; await IN.tables(b.name, new Blob([b.bytes])); const small = steps; steps = 0; IN.piece = 0; await IN.tables(b.name, new Blob([b.bytes])); const one = steps; IN.progress = was;
    check(small >= Math.floor(sheetBytes / 64) && one < small / 10, "a part of a workbook ends where the piece says: a sheet of " + sheetBytes.toLocaleString("en") + " bytes read in pieces of 64 is read in " + Math.floor(sheetBytes / 64) + " parts at least (in the standard pieces: a few)", J([small, one, sheetBytes])); }
  // what the app's own download is: the rows it writes carry no address (the maker above is held to it)
  const kh = fs.readFileSync(path.join(ROOT, "templates", "views", "lib", "kpihost.js"), "utf8"); check(/put\(top0 \+ "<row>"/.test(kh) && !/<row r=/.test(kh + fs.readFileSync(path.join(ROOT, "..", "packages", "ground-words", "src", "kpihost-words.ts"), "utf8")), "the app's own download writes its rows without a number: the books above are of its kind");
}

// texts made at random: the delimited reader's every state, cut anywhere
let seed = 7; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
const BITS = ["a", "b", "1", "2,5", '"', '""', ",", ";", "\t", "|", "\n", "\r\n", "\r", " ", "é", "€", "日本", "😀", "x y", "-", "N/A"];
const encs = [["utf-8", (t) => new TextEncoder().encode(t)], ["utf-8 with its mark", (t) => new Uint8Array([0xef, 0xbb, 0xbf, ...new TextEncoder().encode(t)])],
  ["utf-16le", (t) => { const b = new Uint8Array(2 + t.length * 2); b[0] = 0xff; b[1] = 0xfe; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); b[2 + i * 2] = c & 255; b[3 + i * 2] = c >> 8; } return b; }],
  ["windows-1252", (t) => new Uint8Array([...t.replace(/[^\x00-\x7f]/g, "é")].map((c) => (c === "é" ? 0xe9 : c.charCodeAt(0))))]];
off = [];
for (let round = 0; round < 160; round++) {
  let t = ""; const len = 20 + Math.floor(rnd() * 400);
  while (t.length < len) t += BITS[Math.floor(rnd() * BITS.length)];
  if (round % 5 === 0) t = "Month,Amount\n" + t;
  const [en, enc] = encs[round % encs.length], bytes = enc(t), want = await tablesOf("r.csv", bytes);
  for (const size of [1, 2, 3, 5, 11, 0]) { IN.piece = size; if (await tablesOf("r.csv", new Blob([bytes])) !== want) { off.push(round + " (" + en + ") @" + size); break; } }
}
IN.piece = 0;
check(!off.length, "160 texts made at random (quotes, line breaks, delimiters, letters of up to four bytes; UTF-8, UTF-16, Windows-1252) are cut into the same rows in pieces of 1 byte and up", off.slice(0, 6).join(", "));

// a large file: read in parts in its standard pieces, the same as whole, and how long each takes here
{
  const head = "Month,Resource ID,Resource name,CoE,Country,Project,Work ID,Amount,Hours\n", rows = [];
  const C = ["France", "India", "United States", "Mexico", "Spain"], P = ["Atlas", "Borealis", "Cygnus", "Delta", "Eole"];
  for (let i = 0; i < 60000; i++) rows.push("2026-" + String(1 + (i % 10)).padStart(2, "0") + ",SESA" + (i % 900) + ",Person " + (i % 900) + ",CoE " + (i % 7) + "," + C[i % 5] + "," + P[i % 5] + ",WID_00" + (i % 40) + "," + ((i * 37) % 5000) / 10 + "," + (i % 9));
  const bytes = new TextEncoder().encode(head + rows.join("\n"));
  let t = Date.now(); const w = await said(IN.read("big.csv", bytes)), tw = Date.now() - t;
  t = Date.now(); const p = await said(IN.read("big.csv", new Blob([bytes]))), tp = Date.now() - t;
  check(w === p && !/^error/.test(w), "a file of 60,000 lines (" + (bytes.length / 1048576).toFixed(1) + " MB) reads the same in parts as whole", "whole " + tw + " ms, in parts " + tp + " ms");
  console.log("        whole " + tw + " ms, in parts " + tp + " ms");
}
// step IN2, F280: a newer file with its columns in another order and one more: the sheet's columns stand as that file has them, the groupings and the figures in the order the dashboard opened with
{
  const rd = async (l) => (await IN.any("s.csv", new TextEncoder().encode(l.join("\n") + "\n"))).data, a = await rd(["Shop,Item,Share,Rate", "North,Pens,25%,1.5", "South,Ink,10%,2.5"]), n = await rd(["Rate,Item,Fee,Share,Shop", "3.5,Pens,1,20%,North", "4.5,Ink,2,30%,South"]);
  const w = (d, l) => l.map((k) => d.labels[k]).join(), g = (d) => [w(d, d.cols), w(d, d.sums), w(d, Object.keys(d.dims))].join(" | "), al = IN.page.align(a, n).data, ad = IN.page.add(a, al);
  check(g(al) === "Rate,Item,Fee,Share,Shop | Share,Rate,Fee | Shop,Item" && / \| Share,Rate,Fee \| Shop,Item$/.test(g(ad)) && al.rows[0][0] === 3.5, "a newer file in another order: its columns as it has them, what a dashboard opens with as it was", g(al) + " ; " + g(ad));
}
{
  const book = async (n) => (await IN.tables(n, new Uint8Array(fs.readFileSync(path.join(dir, n)))))[1][0], a = await book("workbook-days.xlsx"), b = await book("workbook-1904.xlsx");
  const A = [["2026-02-15", 1234.5, "2025-12-31", "2026-02-15 14:30", 0.604166666666667, "00012", "2026-03"], ["2026-02-16", 10, "2026-01-01", "2026-02-16 12:00", 0.5, "00345", "2026-04"], ["2026-03-10", 7.25, null, "2026-03-10 06:00", 0.25, "06789", "2026-04"]], B = [["2026-02-15", 5, "2025-12-31"], ["2026-02-16", 6, "2026-01-01"], ["2026-03-10", 7, "2026-01-02"]];
  check(JSON.stringify(a.slice(1)) === JSON.stringify(A) && JSON.stringify(a.tm) === '{"4":3}' && JSON.stringify(b.slice(1)) === JSON.stringify(B), "a workbook's days are days under any heading, the same day when it counts from 1904 or wears the country's own format; its codes keep their noughts", JSON.stringify([a, a.tm, b]));
}

// step HF3 (F337, F338; the shapes and the made family: tools/check-headrow.mjs): what the reader says of the row of names and of a line one cell too long is the same in parts, by the line in the file; a line told; a newer file; a sheet saved
{
  const J = JSON.stringify, enc = (t) => new TextEncoder().encode(t), say = (g) => { const d = g.data; return d.cols.map((c) => d.labels[c]).join("|") + " # " + d.rows.length + " # " + d.sums.map((k) => d.rows.reduce((a, r) => a + (r[d.cols.indexOf(k)] || 0), 0)).join(", "); };
  const TWO = "Client,,Units\nAda,Rome,1\nBen,Oslo,2\nCara,Bonn,4\n", LONG = 'Client,Town,Units\n"Ada\nSample",Rome,1\n\nBen,Oslo,2\nSmith, John,Lyon,5\nEve,Kiel,6\n', files = [["two.csv", TWO], ["gap.csv", "Stock\n\n" + TWO], ["long.csv", LONG]], off = [];
  for (const [n, t] of files) { const whole = J(await IN.any(n, enc(t))); for (const size of [3, 7, 64, 0]) { IN.piece = size; if (J(await IN.any(n, new Blob([enc(t)]))) !== whole) off.push(n + " @" + size); } IN.piece = 0; }
  const a = await IN.any("two.csv", enc(TWO)), g = await IN.any("gap.csv", enc("Stock\n\n" + TWO)), l = await IN.any("long.csv", enc(LONG)), names = a.notes.names;
  check(!off.length && say(a) === "Ada|Rome|1 # 2 # 6" && names.line === 2 && names.rows === 2 && J(names.others) === J([{ at: 0, line: 1, names: ["Client", "Column 2", "Units"], rows: 3, is: { names: ["client", "units"], months: 0 } }]) && g.notes.names.line === 4 && g.notes.names.others[0].line === 3 && say(l) === "Client|Town|Units # 4 # 14" && J(l.notes.long) === J({ n: 1, lines: [[6, ["Smith", "John"]]] }) && l.notes.names.line === 1 && l.notes.names.others.length === 1 && l.notes.names.others[0].line === 2,
    "HF3: the lines that may hold the names, and the line one cell too long, are said by their line in the file (empty lines and line breaks in quotes counted), the same read in parts", off.join(", ") + J([say(a), names, g.notes.names, say(l), l.notes.long]));
  const told = await IN.any("two.csv", enc(TWO), { head: 0 }), next = await IN.any("two.csv", enc(TWO), { line: told.notes.line }), other = await IN.any("two.csv", enc(TWO), { line: a.notes.line }), wrong = await IN.any("two.csv", enc(TWO), { line: { names: ["ada", "client"], months: 0 } }), saved = await IN.any("two.csv", enc(LONG), { old: { cols: [], labels: {}, sums: [], dims: {} }, head: 0 });
  check(say(told) === "Client|Column 2|Units # 3 # 7" && told.notes.names.others[0].at === 1 && say(next) === say(told) && !(next.notes.names || {}).others && say(other) === say(a) && !other.notes.names && wrong.notes.names.others.length === 1 && J(told.notes.line) === J({ names: ["client", "units"], months: 0 }) && !saved.notes.long && !saved.notes.names && saved.data.cols.length === 4,
    "HF3: a line told is the names and the other is still offered; a newer file is read by the line its source keeps, unasked, and asked where that line is not in it; a sheet saved is never joined nor asked", J([say(told), told.notes.names, say(next), next.notes.names || 0, say(other), other.notes.names || 0, say(saved)]));
  const M1 = "Centre,,Jan 2026,Feb 2026,Mar 2026\nQuay,Rent,10,20,1\nCrane,Fuel,30,40,1\n", M2 = "Centre,,Jan 2026,Feb 2026,Mar 2026\nQuay,Rent,11,21,1\nCrane,Fuel,31,41,1\n", M3 = "Centre,,Jan 2026,Feb 2026,Mar 2026,Apr 2026\nQuay,Rent,11,21,1,5\nCrane,Fuel,31,41,1,5\n";
  const m0 = await IN.any("m.csv", enc(M1)), mk = (await IN.any("m.csv", enc(M1), { head: 0 })).notes.line, m1 = await IN.any("m.csv", enc(M1), { line: mk }), m2 = await IN.any("m.csv", enc(M2), { line: mk }), m3 = await IN.any("m.csv", enc(M3), { line: mk }), m4 = await IN.any("m.csv", enc(M2.replace("Centre", "Place")), { line: mk });
  check(!!m0.notes.names.others && J(mk) === J({ names: ["centre"], months: 1 }) && /# 6 # 102$/.test(say(m1)) && /# 6 # 106$/.test(say(m2)) && /# 8 # 116$/.test(say(m3)) && !(m2.notes.names || {}).others && !(m3.notes.names || {}).others && !!m4.notes.names.others,
    "HF3: with months across the columns the line kept is known again, with other figures (6 rows, 106) and with a month more (8 rows, 116), unasked; under another heading it is asked", J([say(m0), mk, say(m1), say(m2), m2.notes.names || 0, say(m3), say(m4)]));
  const page = await IN.any("list.html", enc("<table><tr><td>Shop</td><td></td><td>Sales</td></tr><tr><td>North</td><td>Rome</td><td>1</td></tr><tr><td>South</td><td>Rome</td><td>2</td></tr><tr><td>East</td><td>Oslo</td><td>4</td></tr></table>")), book = (await IN.sheets("06-stock-lookups.xlsx", new Uint8Array(fs.readFileSync(path.join(ROOT, "tests", "workbooks", "06-stock-lookups.xlsx"))))).filter((x) => x.sheet === "Answers")[0];
  check(say(page) === "Shop|Column 2|Sales # 3 # 7" && page.notes.names.row === 1 && !page.notes.names.others && book.data.rows.length === 18, "HF3: a table of a page by the same rule (a town that comes again: 3 rows, 7); a workbook's sheet read as before (18 rows)", J([say(page), page.notes.names, book.data.rows.length, book.notes.names || 0]));
}
fs.rmSync(dir, { recursive: true, force: true });
console.log(bad ? bad + " check(s) failed" : "all passed"); process.exit(bad ? 1 : 0);
