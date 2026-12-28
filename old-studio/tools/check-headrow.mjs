// The row of names of a file (step HF3, F337 and F338; decisions 10070 to 10072; templates/ingest.js `twoHeads`, `joinedRow`): node tools/check-headrow.mjs [how many files] [the ingest.js of another build]
// A made family of files, the same every time (fixed seeds; SEED another): headings that are words in four languages, words nobody listed, years, months, days, figures that rise, fall or repeat, 0,
// decimals, per cents, money, units; under no title, a title of one, two or three cells, one with a gap, a group's name, a label over the last figure, a form, a small table of its own; rows with cells
// left empty, rows cut short, figures as decimals and below zero; four separators, as a table of a page and as a workbook. A part of them holds one of the two faults: a name left empty, a line with a cell or two too
// many. What each file holds is known as it is made. Each is read by the reader and by the reader as it was before the step (the same source with the two rules taken out, or the file handed over), and
//   a file read otherwise than before is right by its own making: its headings, every row, every figure's sum;
//   a file read wrong whose other line would be right shows the question, that line in it, with the names and the rows it gives when it is read so;
//   and then the rule loosened, one condition after another: it is red each time, so each condition is held.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { write, put as cells } from "./workbooks.mjs";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), J = JSON.stringify, enc = (t) => new TextEncoder().encode(t);
let bad = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; };
const SRC = fs.readFileSync(path.join(ROOT, "templates", "ingest.js"), "utf8"), swap = (s, a, b) => { if (s.split(a).length !== 2) throw new Error("not once in ingest.js: " + a); return s.replace(a, () => b); };
const load = (src) => { globalThis.PORTAL = {}; new Function(src)(); return PORTAL.ingest; };
const JOIN = "function joinedRow(r, W, sep) {", TWO = "function twoHeads(best, sep) {";
const OLD = process.argv[3] ? fs.readFileSync(process.argv[3], "utf8") : swap(swap(SRC, JOIN, JOIN + " return null;"), TWO, TWO + " return { at: namesAt(best), others: [], was: namesAt(best) };");
const tot = (d, k) => d.rows.reduce((a, q) => a + (q[d.cols.indexOf(k)] || 0), 0), sayOf = (d) => d.cols.map((c) => d.labels[c]).join("|") + " # " + d.rows.length + " # " + d.sums.map((k) => d.labels[k] + " " + tot(d, k)).join(", ");
// a file's bytes: its text, or a workbook of its rows, a number a number and an empty cell none, so a row ends at its last filled cell
const bytesOf = (f) => f.bytes || (f.bytes = /xlsx$/.test(f.file) ? write({ sheets: [{ name: "List", cells: cells({}, "A1", JSON.parse(f.text).map((r) => r.map((v) => (/^-?\d+(\.\d+)?$/.test(v) ? +v : v)))) }] }) : enc(f.text));
const read = async (I, f, map) => { try { const g = await I.any(f.file, bytesOf(f), map); return { d: g.data, s: J(g.data), nt: g.notes }; } catch (e) { if (!e || !e.unreadable) throw e; return { s: "refused: " + e.message, nt: {} }; } };

// ---- the shapes the four reviews pressed (" / " a new line), answers worked out beforehand. `sure`: read so without a question; `ask`: read as before, the other line offered and right; `as`: read as before
const SURE = [      // read so whatever `main` did; the third value: the other line's reading, offered beside it ("" none: no second line could be the names)
  ["Shop,,Sales / North,a, / South,b,2 / East,c,4", "Shop|Column 2|Sales # 3 # Sales 6", "North|a|Column 3 # 2 # Column 3 6"], ["Shop,,Sales / North,a,n/a / South,b,2 / East,c,4", "Shop|Column 2|Sales # 3 # Sales 6", "North|a|Column 3 # 2 # Column 3 6"], ["Client,,Units / Ada,Rome,1 / Ben,Oslo,2 / Cara,Rome,4", "Client|Column 2|Units # 3 # Units 7", ""],
  ["Shop,Town,Sales / East,Kiel,6 / Miller, Ann,Bonn,5", "Shop|Town|Sales # 2 # Sales 11", "East|Kiel|6 # 1 # 6 5"], ["Shop,Town,Sales / Miller, Ann,Bonn,5", "Shop|Town|Sales # 1 # Sales 5", ""], ["Shop,Town,Sales / Miller, Ann,Bonn,5 / East,Kiel,6 / West,Bern,7", "Shop|Town|Sales # 3 # Sales 18", ""],
  ["Client,Town,Units / Ada,Rome,1 / Smith, John,Lyon,5 / Doe, Jane,Riga,8 / Eve,Kiel,6", "Client|Town|Units # 4 # Units 20", "Ada|Rome|1 # 3 # 1 19"], ["Name,Price / Miller, Ann,1.5 / Bob,3", "Name|Price # 2 # Price 4.5", ""], ["Shop,Town,Units,Price / East,Kiel,6,2 / Miller, Ann,Bonn,tbd,5 / West,Bern,7,1", "Shop|Town|Units|Price # 3 # Price 8", "East|Kiel|6|2 # 2 # 2 6"],
  ["Shop,Town, / North,Rome,1", "Shop|Town|Column 3 # 1 # Column 3 1", ""], ["Vendor,Town,10, / Alma,Ghent,,5 / Bruno,Lille,,6 / Chiara,Split,3,7", "Vendor|Town|10|Column 4 # 3 # 10 3, Column 4 18", "Alma|Ghent|Column 3|5 # 2 # Column 3 3, 5 13"], ["Price list,,pieces / Kind,Land, / Kim,Oslo,29 / Lea,Rome,3", "Price list|Column 2|pieces # 3 # pieces 32", "Kind|Land|Column 3 # 2 # Column 3 32"], ["Period,March,draft / Kind,Land,10% / Ben,Rome,58 / Smith, John,Oslo,59 / Kim,Kiel,53", "Period|March|draft # 4 # draft 180", "Kind|Land|10% # 3 # 10% 170"],
  ["Period,March,draft / Kind,Land,Pieces / Cara,Rome,3 / Dan,Oslo,4", "Period|March|draft # 3 # ", "Kind|Land|Pieces # 2 # Pieces 7"], ["Period,March,draft / Kind,,Pieces / Cara,Rome,3 / Dan,Oslo,4", "Period|March|draft # 3 # ", "Kind|Column 2|Pieces # 2 # Pieces 7"]];
const ASK = [
  ["Client,,Units / Ada,Rome,1 / Ben,Oslo,2 / Cara,Bonn,4", "Client|Column 2|Units # 3 # Units 7"], ["Client,,2025,2026 / Ada,x,1,2 / Ben,y,3,4", "Client|Column 2|2025|2026 # 2 # 2025 4, 2026 6"], ["Client,,100 g,250 g / Ada,x,1,2 / Ben,y,3,4", "Client|Column 2|100 g|250 g # 2 # 100 g 4, 250 g 6"],
  ["Name,,Town / a,x,Rome / b,y,Oslo / c,z,Bonn", "Name|Column 2|Town # 3 # "], ["Shop,Town, / North,Rome,1 / South,Oslo,2 / East,Kiel,4", "Shop|Town|Column 3 # 3 # Column 3 7"], [",Town,Units / Ada,Rome,1 / Ben,Oslo,2 / Cara,Bonn,4", "Column 1|Town|Units # 3 # Units 7"],
  ["Client,Town,Units / Ada,Rome,1 / Smith, John,Lyon,5 / Doe, Jane,Riga,8 / Roe, Jim,Kiel,3", "Client|Town|Units # 4 # Units 17"], ["Name,Sales / Smith, John,5 / Doe, Jane,7", "Name|Sales # 2 # Sales 12"], ["Client,Town / Ada,Rome / Smith, John,Lyon / Eve,Kiel", "Client|Town|Column 3 # 3 # "],
  ["Price list,,Weight / Tea,Blend,100 g / Assam,Strong,3 / Darjeeling,Light,4", null], ["Product,,Size / Fabric,38,40 / Red,3,4 / Blue,5,6", null], ["Stock,,Age / Bucket,0,30 / Tea,3,4 / Milk,5,6", null], ["Team,,Week / Metric,1,2 / Calls,30,40 / Mails,50,60", null], ["Region,,Discount / Tier,5%,10% / North,3,4 / South,5,6", null],
  ["Region,,Sales / Bank,Fund,$10 / Red,Slim,4 / Blue,Wide,6", null], ["Team,,Hours / Name,Town,7 / Ada,Rome,1 / Ben,Oslo,5", null], ["Made by,Ada Sample / Checked by,Ben / Name,Town,30 / Ada,Rome,1 / Ben,Oslo,5", null], ["Stock,,pieces,pieces / Name,Town,100,200 / Ada,Rome,1,2 / Ben,Oslo,3,4", null], [",Hours,Hours / Name,1,2 / Ada,5,6 / Ben,7,8", null],
  // where one condition of the rule alone keeps the file as it was: two cells that begin with a space, a figure after one, a figure without a name, a figure left empty with no whole row under it, a column that says "Yes" alone, the names said again
  ["Shop,Town,Sales / East,Kiel,6 / Miller, Ann, Bonn,5 / West,Bern,7", null], ["Name,Town,Sales / Lea,Oslo,1 / Ben,Kiel,2, 5 / Eve,Bonn,3", null], ["Report,,Days / Blau,,7 / Eve,3,18 / Hana,14,1", null],
  ["Shop,,Sales / North,a, / South,b,2 / East,,4", "Shop|Column 2|Sales # 3 # Sales 6"], ["Client,Units, / Ada,tbd, / Ben,2, / Cara,3,", null], ["Survey,,Answer / Name,Yes,No / Ada,Yes, / Ben,,No / Cara,Yes,", null], ["Team,,Hours / Kunde,Stadt,7 / Ada,Rome,1 / Kunde,Stadt,8 / Ben,Oslo,5", null]];
// the rule's row is a row of the list, and either of two rows over it may be the names: both are asked, the right one in force or offered (a line too long joined; a remark that fits as it stands, never joined)
const EITHER = [["Name,Units,Note / Ada,1,x / Ben,2,y, z / Cara,3,x", "Name|Units|Note|Column 4 # 3 # Units 6"], ["Client,,Units / Ada,x,1 / Smith, John,z,5 / Ben,y,2", "Client|Column 2|Units # 3 # Units 8"], ["Shop,,Sales / Ada,x,1 / Miller, Ann,z,5 / Ben,y,2 / Cara,y,3", "Shop|Column 2|Sales # 4 # Sales 11"]];
const AS = ["Faden,Blau,2026-01-15 / Ivo,n/a,154.75,late / Smith,John,Graz,0.25", "Shop,Town,Sales / Smith,John,Riga,8", "Report,March / Name,Town,Units", "Client,Town,Units / Ada,Rome,1 / Ben,Oslo,2 / Cara,Bonn,4", "Client,Weight / ,kg / Ada,5 / Ben,7", "Name,Units / Ada,tbd / Ben,2 / Cara,3 / Dan,tbd / Eve,5", "Kind,Land,Town,Units / a,,,tbd / b,Oslo,x,2 / c,Rome,y,3", "Name,Status,Units / Ada,open,1 / Ben,open,2 / Cara,done,4", "Invoice,Paid,Open / A1,100,20 / A2,pending,35, / A3,200,40", "Invoice,Paid,Open / A1,100,20 / A2,tbd,35, / A3,200,40", "Name,Units,Price / Ada,1,2 / Ben,tbd,35, / Dan,7,8 / Eve,9,1", "Report of the year / Name,Town,Units / a,Rome,1 / b,Oslo,2",
  "Report,March / Name,Town,Units / Ada,Rome,1 / Ben,Oslo,2", "Region:,North, / Name,Town,7 / Ada,Rome,1 / Ben,Oslo,2", "Open invoices,North / Client,Invoice,30,60,90 / Ada,A1,1,2,3 / Ben,B1,4,5,6", "Team,Report / Name,Town,7 day,30 / Ada,Rome,1,2 / Ben,Oslo,3,4", "Region,Count / North,3 / Client,Invoice,30,60,90 / Ada,A1,1,2,3 / Ben,B1,4,,6",
  "Shop,Count / North,3 / South,4 / Name,Town,30,60 / Ada,Rome,1,2 / Ben,Oslo,3", "Report,North / Year,2026 / Name,Town,Units,7 / Ada,Rome,1,2 / Ben,Oslo,3", "Aging,,,,Days / Client,Invoice,30,60,90 / Ada,A1,1,2,3 / Ben,B1,4,5,6", "Client,,Hours / Name,Town,Week 1,2 / Ada,Rome,1,3 / Ben,Oslo,2,4",
  "Client,,Weight / ,,kg / Ada,x,5 / Ben,y,7", "Start,2026-04-01,,note / Amount,250,,5 / Rate,3,,6", "Shop,Count / North,4 / South,2 / Kessel,Blau,Faden / Ada,1,2 / Ben,3,4"];
// ---- the family
let seed = +process.env.SEED || 20261225; const rnd = () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const int = (a, b) => a + Math.floor(rnd() * (b - a + 1)), of = (l) => l[int(0, l.length - 1)], some = (l, n) => { const c = l.slice(), o = []; while (o.length < n && c.length) o.push(c.splice(int(0, c.length - 1), 1)[0]); return o; };
const WORDS = [["Name", "Client", "Town", "Shop", "Item", "Country", "Status", "Owner", "Invoice", "Department", "Order no", "Product name", "Region"], ["Nom", "Ville", "Produit", "Catégorie", "Pays", "Équipe"], ["Cliente", "Ciudad", "Producto", "País", "Estado"], ["Kunde", "Stadt", "Artikel", "Abteilung", "Straße"]];
const FIGS = [["Units", "Sales", "Hours", "Price", "Amount", "Cost (EUR)", "Weight", "Quantity"], ["Montant", "Quantité", "Prix", "Heures"], ["Importe", "Cantidad", "Precio"], ["Menge", "Betrag", "Umsatz"]];
const ODD = ["Blau", "Zirkel", "Gruen", "Faden", "Kessel", "Mulde", "Rahmen"], WHO = ["Ada", "Ben", "Cara", "Dan", "Eve", "Finn", "Gus", "Hana", "Ivo", "Jo", "Kim", "Lea", "Max", "Nora"], WHERE = ["Rome", "Oslo", "Bonn", "Graz", "Kiel", "Bern", "Lyon", "Riga"], CODE = ["A1", "B7", "x", "y", "z", "K-20", "red", "blue"];
function headings(all) {      // { cells, fig: which columns hold figures }
  const own = all === "odd" || !/^odd/.test(all), kind = own ? all : all.slice(4), L = int(0, 3), n = int(1, 3), m = int(1, 3), w = some(kind === "odd" || !own ? ODD : WORDS[L], n), k = (l, f) => ({ cells: l, fig: f });
  const start = of([1, 5, 7, 10, 30]), step = of([1, 2, 7, 30]), num = { rise: (i) => start + i * step, fall: (i) => start + (m - i) * step, repeat: () => start, years: (i) => 2024 + i, zero: (i) => i * step, dec: (i) => start + i + 0.5, pct: (i) => (start + i * step) + "%", money: (i) => "$" + (start + i * step), unit: (i) => (start + i * step) + of([" g", " kg", " cm"]), days: (i) => "2026-0" + (i + 1) + "-15" }[kind];
  const f = kind === "words" || kind === "mixed" ? some(FIGS[L], m) : kind === "odd" ? some(ODD.filter((x) => w.indexOf(x) < 0), Math.min(m, 2)) : kind === "months" ? ["Jan", "Feb", "Mar"].slice(0, m) : Array.from({ length: m }, (_, i) => String(num(i)));
  if (kind === "mixed") { const at = int(0, f.length); f.splice(at, 0, String(start)); }
  if (kind === "odd" && rnd() < 0.7) f.push(String(start));
  const c = w.concat(f), fig = c.map((_, i) => i >= w.length); if (rnd() < 0.15 && kind !== "years" && kind !== "months") { c.push(of(kind === "odd" || !own ? ["Nadel"] : ["Note", "Comment"])); fig.push(false); }
  return k(c, fig);
}
function over(kind, H) {      // the rows over the headings
  const n = H.cells.length, first = H.fig.indexOf(true), last = H.fig.lastIndexOf(true), blank = Array(n).fill(""), g = of(["Hours", "Days", "Sales", "pieces"]);
  if (kind === "one") return [[of(["Open invoices", "Report of the year", "Client list", "Stock at the year's end"])]];
  if (kind === "two") return [of([["Open invoices", "North"], ["Made by", "Ada Sample"], ["Region", "Age"], ["Team", "Report"], ["Client", "Acme"], ["Sales by region", "Total"]])];
  if (kind === "three") return [of([["Made by", "Ada Sample", "today"], ["Period", "March", "draft"], ["Report", "Sales", "x"]])];
  if (kind === "notes") return [["Made by", "Ada Sample"], ["Checked by", "Ben"]];
  if (kind === "gap") { const r = blank.slice(); r[0] = of(["Team", "Price list", "Stock", "Client", "Department"]); r[last] = g; return [r]; }
  if (kind === "group") { const r = blank.slice(); for (let i = first; i <= last; i++) if (H.fig[i]) r[i] = g; if (r.filter(Boolean).length < 2 && first > 1) r[1] = "Site"; return [r]; }
  if (kind === "span") { const r = blank.slice(); r[0] = of(["Team", "Shop"]); r[first] = g; return [r]; }
  if (kind === "label") { const r = blank.slice(); r[0] = of(["Aging", "Report"]); r[last] = "Days"; return [r]; }
  if (kind === "form") return [["Report", "North"], ["Year", "2026"]].concat(rnd() < 0.5 ? [["Count", "15"]] : []);
  if (kind === "table") return [of([["Region", "Count"], ["Shop", "Count"], ["Status", "Units"]])].concat(some(["North", "South", "East", "West"], int(1, 3)).map((x) => [x, String(int(1, 9))]), rnd() < 0.4 ? [[]] : []);
  return [];
}
const OVERS = ["gap", "span", "table", "two", "group"];      // what may hold two words a heading is written with
const HK = ["words", "words", "words", "mixed", "mixed", "rise", "fall", "repeat", "years", "months", "odd", "odd rise", "odd fall", "odd repeat", "odd years"].concat(...["zero", "dec", "pct", "money", "unit", "days"].map((k) => [k, "odd " + k])), OK = ["none", "none", "one", "two", "three", "notes", "gap", "group", "span", "label", "form", "table"];
function made() {
  const hk = of(HK), ok = of(OK), H = headings(hk), n = H.cells.length, rows = [], sep = of([",", ",", ",", ";", "\t", "|"]), fault = of(["", "", "name", "long"]), few = rnd() < 0.7 ? int(1, 5) : int(6, 40), style = of(["int", "int", "dec", "mix"]), holes = of([0, 0, 0.1, 0.3]);
  for (let i = 0; i < few; i++) rows.push(H.fig.map((f, c) => (rnd() < holes && c ? of(["", "", "n/a"]) : f ? String(style === "int" ? int(1, 60) : style === "dec" ? int(1, 900) / 4 : of([int(1, 60), -int(1, 9), int(1, 99) + ".5"])) : c === 0 ? of(WHO) : of(rnd() < 0.7 ? WHERE : CODE))));
  if (!rows.some((r) => H.fig.some((f, c) => f && r[c] !== "" && r[c] !== "n/a"))) rows[0][H.fig.indexOf(true)] = "4";
  const names = H.cells.slice(), sum = H.fig.map(() => 0), miss = new Set(), longs = []; let quiet = false; rows.forEach((r) => H.fig.forEach((f, c) => { if (f) sum[c] += +r[c] || 0; }));
  if (fault === "name") for (const c of some(names.map((_, i) => i), rnd() < 0.8 || names.length < 3 ? 1 : 2)) { names[c] = ""; miss.add(c); }
  const sound = rows.map((r) => r.slice()), up = rows.map((r) => r.map((v, c) => (H.fig[c] && v !== "" && isFinite(+v) ? String(+v + 1) : v))); up.push(H.fig.map((f, c) => (f ? "3" : c ? "Oslo" : "Zoe")));
  if (fault === "long") for (const i of some(rows.map((_, i) => i), of([1, 1, 1, 2, 3]))) { const r = rows[i], kind = of(["space", "space", "space", "bare", "remark", "two"]); if (kind === "space") r.splice(0, 1, "Smith", " John"); else if (kind === "bare") r.splice(0, 1, "Smith", "John"); else if (kind === "two") r.splice(0, 1, "Smith", " John", " Jr"); else r.push("late"); if (kind === "space") sound[i][0] = "Smith" + sep + " John"; else if (kind === "bare") sound[i][0] = "Smith" + sep + "John"; else if (kind === "two") sound[i][0] = "Smith" + sep + " John" + sep + " Jr"; longs.push(kind); if (/^(n\/a)?$/.test(r[r.length - 1]) || (kind === "space" && !r.some((v, c) => !/^(n\/a)?$/.test(v) && isNaN(+v) === (c < H.fig.length && H.fig[c])))) quiet = true; }      // (`quiet`: a line too long whose last cell is empty, or whose empty cells stand just where its words and figures would be out of place, may fit as it stands: nobody can say it is one; its headings and rows are held, not its sums)
  if (rnd() < 0.3) rows.forEach((r, i) => { if (rnd() < 0.4 && !longs.length) while (r.length > 1 && r[r.length - 1] === "") r.pop(); });
  let word = false; if (!fault && rnd() < 0.1) { word = true; const r = of(rows); r[H.fig.indexOf(true)] = of(["tbd", "none yet"]); }      // a word where a figure stands, no fault of the two
  const top = over(ok, H), at = top.filter((r) => r.some((c) => c !== "")).length, ends = rnd() < 0.08, page = fault !== "long" && rnd() < 0.12, book = fault !== "long" && !page && rnd() < 0.2, name = page ? "list.html" : book ? "list.xlsx" : "list.csv", q = (v) => (v.indexOf(sep) >= 0 ? '"' + v + '"' : v);
  const text = (nm, l) => { const all = top.concat([nm], l); return book ? J(all) : page ? "<html><body><table>" + all.filter((r) => r.length).map((r) => "<tr>" + r.map((v) => "<td>" + v + "</td>").join("") + "</tr>").join("") + "</table></body></html>" : all.map((r) => r.map(q).join(sep) + (ends && r.length ? sep : "")).join("\n") + "\n"; };
  // `next`: the file that comes after it, the same rows over the same names before a line of it was made too long, each figure one more and a row more under them; three months across are the next three
  const quarter = hk === "months" && names.filter((c) => /^(Jan|Feb|Mar)$/.test(c)).length === 3 ? names.map((v) => ({ Jan: "Apr", Feb: "May", Mar: "Jun" }[v] || v)) : names;
  const next = { file: name, text: text(quarter, up), n: up.length, longs: [], quiet: false, bare: new Set(), sum: H.fig.map((f, c) => (f ? up.reduce((a, r) => a + (+r[c] || 0), 0) : 0)) };
  // `bare`: the columns with neither a name nor a value; nothing is asked of them. `one`: one of the two points as it is told, one name empty or lines one cell too long; `whole`: the same file without its fault: every name there, the cell that held the separator in its quotes
  return { hk, ok, at, word, one: miss.size === 1 || (longs.length > 0 && !quiet && longs.every((k) => k === "space")) || (longs.length === 1 && longs[0] !== "two"), fault, quiet, longs, miss, names: H.cells, fig: H.fig, bare: new Set([...miss].filter((c) => rows.every((r) => !r[c]))), next, n: rows.length, sum, file: name, text: text(names, rows), whole: { file: name, text: text(H.cells, sound) } };
}
// what the file holds, as it was made: its headings (one left empty has a plain name), every row, every figure's sum, short only where the reader said of a line that it is not counted there
function holds(f, r) {
  const d = r.d, across = r.nt.across ? r.nt.across.months : 1, most = f.longs.length * 2 > f.n; if (!d || (across === 1 && d.rows.length !== f.n)) return false; if (across > 1 && f.miss.size) return true;
  const label = d.cols.map((k) => d.labels[k]), hd = f.names.map((n, i) => (f.miss.has(i) ? "Column " + (i + 1) : n)).filter((n, i) => !f.bare.has(i) && (across === 1 || !f.fig[i])); if (!hd.every((n) => label.some((l) => l === n || l.replace(/ [2-9]$/, "") === n))) return false;
  if (across === 1 && label.filter((l) => !/^Column \d+$/.test(l)).length > hd.length) return false;
  if (most || f.quiet || f.longs.some((k) => k !== "space")) return true;      // (where most lines are longer than the names there is a column without a name: its headings and rows alone)
  if (across > 1) return !d.sums.length || Math.abs(tot(d, d.sums[0]) - f.sum.reduce((a, x) => a + x, 0)) < 1e-6;
  return f.fig.every((x, i) => { if (!x || f.bare.has(i)) return true; const seen = hd.slice(0, i).filter((n) => n === hd[i]).length, k = d.cols.filter((c) => d.labels[c] === hd[i] + (seen ? " " + (seen + 1) : ""))[0]; if (!k) return false; if (d.sums.indexOf(k) < 0) return true; return Math.abs(tot(d, k) - f.sum[i]) < 1e-6; });
}
const N = +process.argv[2] || 12000, FAM = Array.from({ length: N }, made), show = (f) => f.hk + " under " + f.ok + (f.fault ? ", " + f.fault + " " + (f.longs.join("+") || [...f.miss].join("+")) : "") + ": " + J(f.text.slice(0, 260));
const before = load(OLD), NOW = load(SRC), shape = (t) => ({ file: "list.csv", text: t.replace(/ \/ /g, "\n") + "\n" }), others = async (I, f, a) => { const l = []; for (const q of (a.nt.names || {}).others || []) l.push([q, await read(I, f, { head: q.at })]); return l; };
// (`limit`: the rule takes a title over the headings for the names, as wide as they are, with the fault or without: no matter of the two points)
for (const f of FAM) { f.was = await read(before, f); f.wasRight = holds(f, f.was); if (f.fault) { f.sound = await read(before, f.whole); f.limit = !holds(Object.assign({}, f, { miss: new Set(), longs: f.longs.filter((k) => k === "remark"), quiet: false }), f.sound) || NOW.page.namesAt((await NOW.tables(f.file, bytesOf(f)))[1][0].filter((r) => r.some((c) => c != null && String(c).trim() !== ""))) < f.at; } }
// what is wrong with a reading of the shapes and of the family: [] is right. `count`: what was found, for the line that is printed
async function shapes(I) {
  const off = [];
  for (const [t, want, also] of SURE) { const f = shape(t), a = await read(I, f), o = (await others(I, f, a)).map((x) => sayOf(x[1].d)).join(" ;; "); if (!a.d || sayOf(a.d) !== want || o !== also) off.push("read so: " + t + " -> " + (a.d ? sayOf(a.d) : a.s) + " or " + (o || "no question")); }
  for (const [t, want] of ASK) { const f = shape(t), a = await read(I, f), b = await read(before, f), o = await others(I, f, a); if (a.s !== b.s || !o.length || (want && !o.some((x) => sayOf(x[1].d) === want))) off.push("asked: " + t + " -> " + (a.d ? sayOf(a.d) : a.s) + " or " + (o.map((x) => sayOf(x[1].d)).join(" or ") || "no question")); }
  for (const [t, want] of EITHER) { const f = shape(t), a = await read(I, f), o = await others(I, f, a); if (!o.length || !o.concat([[0, a]]).some((x) => sayOf(x[1].d) === want)) off.push("either: " + t + " -> " + (a.d ? sayOf(a.d) : a.s)); }
  // a workbook's sheet of two columns whose second name is empty: its first row ends at its last filled cell
  { const f = { file: "list.xlsx", text: J([["Depot"], ["North", "10"], ["South", "20"], ["East", "40"]]) }, a = await read(I, f), o = await others(I, f, a); if (!o.some((x) => sayOf(x[1].d) === "Depot|Column 2 # 3 # Column 2 70")) off.push("asked: a workbook, Depot and an empty name -> " + sayOf(a.d)); }
  for (const t of AS) { const f = shape(t), a = await read(I, f), b = await read(before, f); if (a.s !== b.s || a.nt.names) off.push("as before: " + t + " -> " + (a.d ? sayOf(a.d) : a.s) + (a.nt.names ? ", a question" : "")); }
  return off;
}
// every row, and every figure added up under its own name to what the file holds: asked of each file, also of one `holds` lets pass because nobody can tell its long line
const exact = (f, x) => !!x.d && !x.nt.across && x.d.rows.length === f.n && f.fig.every((is, i) => !is || f.bare.has(i) || x.d.sums.some((k) => { const n = f.miss.has(i) ? "Column " + (i + 1) : f.names[i], l = x.d.labels[k]; return (l === n || l.replace(/ [2-9]$/, "") === n) && Math.abs(tot(x.d, k) - f.sum[i]) < 1e-6; }));
async function family(I, list) {
  const out = { off: [], changed: 0, mended: 0, two: 0, block: 0, opened: 0, asked: 0, right: 0, none: [], both: [] };
  for (const f of list) {
    const a = await read(I, f), ok = holds(f, a), o = await others(I, f, a), q = o.length > 0, oOk = o.some((x) => x[1].d && holds(f, x[1]));
    if (q) { out.asked++; if (ok || oOk) out.right++; else if (!f.limit && f.one) out.both.push(f); if (o.some(([w, x]) => !x.d || x.nt.names.rows !== w.rows || J(x.nt.names.names) !== J(w.names) || !(x.nt.names.others || []).some((y) => y.at === a.nt.names.at))) out.off.push("the question says another thing than its line gives: " + show(f)); }
    if (a.s === f.was.s) { if (!ok && !q) out.none.push(f); continue; }
    out.changed++; if (exact(f, f.was) && !exact(f, a)) { out.off.push("the sums were right before: " + show(f)); continue; } if (ok) { if (!f.wasRight) out.mended++; continue; }
    if (oOk && !f.wasRight) { out.two++; continue; }      // the row by the rule is a row of the list, and either of two rows over it may be the names: both are asked
    // under a block of two title rows or more that look like rows of the list ("Report,North / Year,2026 / Item,$7") any of them could be the names: wrong before and now, counted
    if (f.at > 1 && !f.wasRight) { out.block++; continue; }
    if (!f.was.d && !f.one) { out.opened++; continue; }      // refused before, several faults in one file: read by a line that is not its names
    out.off.push("read otherwise and wrong: " + show(f) + " -> " + (a.d ? sayOf(a.d) : a.s) + " for " + (f.was.d ? sayOf(f.was.d) : f.was.s));
  }
  return out;
}
const s0 = await shapes(NOW); check(!s0.length, "the shapes of the four reviews (" + (SURE.length + ASK.length + EITHER.length + AS.length) + "): " + SURE.length + " read so, with the other line where one could be the names, " + (ASK.length + EITHER.length) + " asked with both lines, " + AS.length + " as before", s0.join(" ;; "));
const r = await family(NOW, FAM);
// "wherever a second line of the file could be its names by the reader's own tests, the window shows both; silence only where no second line could be" (the coordinator, 25 December 2026): each file is right, or has its
// right line offered; what is left is counted by its kind
let shut = 0; const wide = [], left = [], plain = [], many = []; for (const f of FAM) {
  const a = await read(NOW, f), l = await others(NOW, f, a), ok = holds(f, a), oOk = l.some((x) => x[1].d && holds(f, x[1])); if (l.length > 3) many.push(f); if (l.length) f.kept = ([a].concat(l.map((x) => x[1])).filter((x) => x.d && holds(f, x))[0] || { nt: {} }).nt.line;
  if (!f.fault && f.ok === "none" && l.length) (f.word ? wide : plain).push(f); if (ok || oOk) continue; if (!a.d) { const w = await read(NOW, f, { head: f.at }); if (!w.d || !holds(f, w)) { shut++; continue; } } left.push(f); if (!a.d) f.shut = true;      // a file refused is asked the same: would it be right by the line its names stand in?
}
// what is left, by why: nothing in the file says which line it is, and it was read wrong before the step too
const why = (f) => (f.limit ? "under a title as wide as the names, cell for cell a plain list" : f.shut && f.longs.length ? "refused, a line too long that nothing joins" : !f.one ? "several faults in one file" : f.at > 1 ? "one fault under two title rows or more" : ""), by = {}; left.forEach((f) => { by[why(f)] = (by[why(f)] || 0) + 1; });
check(!r.off.length, "a made family of " + N + " files: " + r.changed + " read otherwise than before, " + r.mended + " of them mended, " + r.two + " with the right line offered, " + r.block + " wrong before too, under a block of title rows that look like rows of the list, " + r.opened + " with several faults refused before and read by another line than theirs now, the rest right before and now; no other is read otherwise and wrong without its right line offered, no sum that was right is lost, and every question says what its line gives", r.off.length + ": " + r.off.slice(0, +process.env.SHOW || 4).join(" ;; "));
check(!plain.length && !many.length, "a plain list with whole names is never asked about (" + FAM.filter((f) => !f.fault && f.ok === "none" && !f.word).length + " such files, none; of those with a word where a figure stands " + wide.length + " of " + FAM.filter((f) => !f.fault && f.ok === "none" && f.word).length + "), and never more than three other lines are offered", plain.concat(many).slice(0, 4).map(show).join(" ;; "));
// (the limit is a measure, not a wish: over six seeds of 12,000 files, SEED 20261225, 1, 3, 12, 21 and 22, refused files counted, 1,812 to 1,961 are left, 15.1 to 16.3 in a hundred, and one seed stands about 40 files from the next by chance alone, so 17.5 is what a seed never reaches. More than that is a rule that became worse)
const alone = left.filter((f) => !why(f)), worse = left.filter((f) => f.wasRight);
check(!alone.length && !worse.length && (r.block + r.opened) * 200 <= N && left.length * 1000 <= 175 * N, "a file with one of the two points is right or has its right line offered; what is left was wrong before too: " + left.length + " of " + N + " (" + Object.keys(by).sort().map((k) => by[k] + " " + k).join("; ") + "), " + left.filter((f) => f.shut).length + " of them refused as before; " + shut + " more are refused that no line would make right", alone.concat(worse).slice(0, 4).map(show).join(" ;; "));
// a newer file of the same shape is read by the line that was chosen for the one before, never asked again (`source.line`, `map.line`): by hand and from a folder alike, for both hand the reader that line
const again = { n: 0, across: 0, off: [] }, later = async (I, list, out) => { for (const f of list) if (f.kept) {
  const g = Object.assign({}, f, f.next, { bytes: null }), b = await read(I, g, { line: JSON.parse(J(f.kept)) }); out.n++; if (b.nt.across) out.across++;
  if (!b.d || (b.nt.names || {}).others || !holds(g, b)) out.off.push(show(f) + " -> " + (b.d ? sayOf(b.d) : b.s));
} return out; };
await later(NOW, FAM, again); check(again.n * 10 > N && again.across > 20 && !again.off.length, "a newer file of the same shape is read by the line chosen for the one before, not asked again: " + again.n + " files asked once, " + again.across + " of them with months across the columns", again.off.length + ": " + again.off.slice(0, 3).join(" ;; "));
const held2 = []; for (const [n, a, b] of [["three months across the columns are one mark", "Object.keys(m).length > 2", "false"], ["the line the source keeps is looked for", "if (sameLine(best[hk], map.line))", "if (false)"]]) { const o = await later(load(swap(SRC, a, b)), FAM.filter((f, i) => f.kept && (f.kept.months || i < 1000)), { n: 0, across: 0, off: [] }); if (!o.off.length) held2.push(n); }
check(!held2.length, "red without what a source keeps of its line (2)", "stays green without: " + held2.join("; "));
if (process.env.LEFT) left.forEach((f) => console.log("LEFT", why(f), "|", show(f)));
// ---- each condition of the rule taken out: red each time (only a file whose lines the loosened rule places otherwise is read again)
const LOOSE = [
  ["one cell alone begins with a space", "if (l.length !== 1 || !c", "if (!l.length || !c"],
  ["a line that fits as it stands is not touched", "n(figs, wordAt, j) + n(texts, figAt, j) < n(figs, wordAt, r) + n(texts, figAt, r) + (figAt(r, W) ? 1 : 0)", "true"],
  ["the rows under a line too long are as wide as the names", "(!under.length || slim(under, W))) {", "true) {"],
  ["a line that says it is a title is none of the two", "!r.some(function (v) { return /:\\s*$/.test(String(v == null ? \"\" : v)); })", "true"],
  ["no row between has a word under the figures", "return between.every(fits) && ", "return "],
  ["the rule's row is a row of that list", " && (fits(h) || (some && wide === W + 1 && slim(under, W) * 2 > under.length)); };", "; };"],
  ["the names name every figure", "(some && named && slim(under, W) > 0", "(some && slim(under, W) > 0"],
  ["a figure left empty over it says something only where a whole row stands under it", "(whole && words.every(", "(words.length > 1 && words.every("],
  ["a word said again is a value among others", "under.some(function (r) { return wordAt(r, c) && !same(r[c], h[c]); }) && ", ""],
  ["the names said again are no value", " && words.some(function (x) { return !wordAt(r, x) || !same(r[x], h[x]); }); }); }));", "; }); }));"],
  ["the row under the names is asked too", "others: next ? [k + 1] : []", "others: []"],
  ["under a title as wide as the names their row is asked", "while (z < at + 4 && says(z + 1)) z++;", ";"],
  ["a word said again under it is a value", " && !rows.slice(i + 1).some(function (r) { return c < r.length && text(r[c]) === text(rows[i][c]); })", ""],
  ["no more than one name missing under a title", "filled(r) < 2 || filled(r) + 1 < full", "filled(r) < 2"],
  ["a line mended is no row of names", "rows[i] === moved[i] && may(i)", "may(i)"],
  ["a row of figures is asked only where a line was mended", "if (moved) [at + 1", "moved = moved || rows; [at + 1"],
  ["a third line where a title stands over the names", "filled(rows[n]) >= less && goes", "false && goes"],
  ["a sheet's row goes as far as the table", "return sep ? r.length : all;", "return r.length;"],
  ["a file the rule would refuse is read by its other line", "return some || between.length ? {", "return false ? {"],
  ["a line too long that is the last of its file is not read under the names", "!(none && (goes(K) < goes(H) || ", "!(none && ("],
  ["a row with a figure among the words is no row of names in such a file", " || texts.some(function (c) { return figAt(K, c); })))) all1", "))) all1"],
];
const tab = async (I, f) => { const t = (await I.tables(f.file, bytesOf(f)))[1][0], l = t.filter((r) => r.some((c) => c != null && String(c).trim() !== "")); return [l, t.sep || ""]; };
const PART = FAM.slice(0, 4000); for (const f of PART) f.tab = await tab(NOW, f);
const put = (I, f) => { const x = I.page.twoHeads(f.tab[0], f.tab[1]); return J([x.at, x.others, x.rows ? 1 : 0]); }; for (const f of PART) f.put = put(NOW, f); const both0 = (await family(NOW, PART)).both.length;
const held = []; for (const [n, a, b] of LOOSE) {
  const I = load(swap(SRC, a, b)), s1 = await shapes(I); if (s1.length) { held.push([n, "a shape: " + s1[0]]); continue; }
  const moved = /joined|fits as it|begins with/.test(n) ? PART.filter((f) => f.longs.length) : PART.filter((f) => put(I, f) !== f.put), o = await family(I, moved);
  held.push([n, o.off[0] || (o.both.length > both0 + 5 ? "asked without the right line: " + o.both.length : "")]);
}
if (process.env.LEFT) held.forEach((h) => console.log("  without \"" + h[0] + "\": " + h[1].slice(0, 160)));
check(held.every((h) => h[1]), "red with each condition of the rule taken out (" + LOOSE.length + ")", "stays green without: " + held.filter((h) => !h[1]).map((h) => h[0]).join("; "));
console.log(bad ? bad + " check(s) failed" : "all passed"); process.exit(bad ? 1 : 0);
