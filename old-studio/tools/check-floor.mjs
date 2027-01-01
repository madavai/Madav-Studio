// What the reader gave before step RD1 is the floor (docs/briefs/RD1-cases.md, rule 12): node tools/check-floor.mjs
// Files of every kind are made at random from a seed (a list with commas, semicolons or tabs, a page of one or several tables, a JSON file with lists, groups, empties and further lists, cells handed over as text and saved again) and
// read as a new source and as the newer file of a source kept before. No row less and no column of figures less than the older reader gave, but for the reasons the points name, each known here because the file was made with it:
// a line the file marks as a note (F394; it must be told, with its count), two real currencies in one column (F286), a margin in money added up (F320). What the older reader gave stands in tests/floor_main.json;
// written anew from it by  node tools/check-floor.mjs --main <its ingest.js>, and with  --many <n>  beside it live over as many files as wished.
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), KEPT = path.join(ROOT, "tests", "floor_main.json"), J = JSON.stringify, arg = (k) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : null; };
const load = (f, made = "") => { globalThis.PORTAL = {}; new Function(made + fs.readFileSync(f, "utf8"))(); return PORTAL.ingest; }, IN = load(arg("--here") || path.join(ROOT, "templates", "ingest.js"), arg("--here") ? "" : fs.readFileSync(path.join(ROOT, "templates", "ingest-file-plain-values.js"), "utf8") + "\n"), M = arg("--main") ? load(arg("--main")) : null, enc = (t) => new TextEncoder().encode(t);

// how many of a table's last lines there is a reason to call notes, asked of the lines themselves and never of the reader: a line of one filled cell whose words say so ("Note:", "Source:", a star), or that begins the line and follows the one
// empty line or a total. `rows` with the names first
function marks(rows) {
  const full = rows.map((r) => r.filter((c) => !/^(|-|n\/a)$/.test(c))), says = (i) => /^"?(Note|Source):|^"?\*/.test(full[i][0] || ""); let k = rows.length, any = false; while (k > 1 && full[k - 1].length < 2 && !/^((grand |sub)?total|sum)$/i.test(full[k - 1][0] || "")) { k--; if (!full[k].length || says(k)) any = true; }
  const after = k > 1 && /^((grand )?total|sum)$/i.test(full[k - 1][0] || ""), name = rows[0].findIndex((c) => c !== ""); return any || after ? rows.slice(k).filter((r, i) => full[k + i].length && (says(k + i) || r.findIndex((c) => !/^(|-|n\/a)$/.test(c)) <= name)).length : 0;
}
// ---- a file from a seed -> { name, text, kind, notes: its marked lines, two: the columns with two currencies, money: the margins in money }
function made(seed) {
  let s = seed * 7919 + 13; const roll = (k) => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) % k; }, of = (l) => l[roll(l.length)];
  const word = () => of(["Ann", "Ben", "Cat", "Oslo", "North", "South", "Pen", "Ink", "net", "gross", "open", "offen", "Call Ben", "Project: Alpha", "(spare) cap", "A-12", "x", "Plan", "Follow up: call"]) + (roll(3) ? "" : " " + String.fromCharCode(97 + roll(26), 97 + roll(26))), odd = () => of(["total", "Total", "net total", "Subtotal", "Grand total", "Sum", "Note: made up", "* see above", "Source: ledger"]);
  const num = () => of([String(roll(900) + 1), String(roll(900) + 1), (roll(90000) / 100).toFixed(2), "-" + (roll(50) + 1), "0"]), pad = (n) => (n < 10 ? "0" : "") + n;
  const MONEY = [["$", ""], ["", " $"], ["US$", ""], ["", " k$"], ["", " M$"], ["", " \u20ac"], ["\u20ac", ""], ["\u00a3", ""], ["", " M\u00a3"], ["C$", ""], ["USD ", ""], ["", " EUR"], ["", " $ mn"], ["Rs. ", ""], ["", " k\u20ac"]], codeOf = (m) => { const t = m.join(""); return /C\$/.test(t) ? "CAD" : /\u20ac|EUR/.test(t) ? "EUR" : /\u00a3/.test(t) ? "GBP" : /Rs/.test(t) ? "INR" : "USD"; };
  const KINDS = ["word", "num", "num", "money", "pct", "date", "dots", "mixdate", "code", "year", "bool", "month", "empty"], HEADS = { word: ["Item", "Shop", "Status", "Owner", "Task"], num: ["Units", "Hours", "Qty", "Margin", "Price", "Score", "Worth", "Order"], money: ["Fee", "Cost", "Margin", "Price", "Amount"], pct: ["Growth %", "Margin", "Share"], date: ["Date", "Paid", "Due"], dots: ["Datum", "Paid on", "Worth"], mixdate: ["Paid", "Date", "Code"], code: ["Order", "SKU", "Code"], year: ["Year", "Since"], bool: ["Done", "Active"], month: ["Month", "Period"], empty: ["Remark", "Extra"] };
  const column = (kind) => { const m = of(MONEY), m2 = kind === "money" && !roll(5) ? of(MONEY) : m, df = roll(2); return { kind, head: of(HEADS[kind]), coins: kind === "money" ? [codeOf(m), codeOf(m2)] : [], cell: () => (kind === "word" ? (roll(40) ? word() : odd()) : kind === "num" ? num() : kind === "money" ? ((x) => x[0] + num().replace("-", "") + x[1])(roll(3) ? m : m2) : kind === "pct" ? (roll(400) / 10) + "%" : kind === "date" ? "202" + (4 + roll(3)) + "-" + pad(1 + roll(12)) + "-" + pad(1 + roll(28)) : kind === "dots" ? pad(1 + roll(28)) + of([".", "."]) + pad(1 + roll(12)) + ".2026" : kind === "mixdate" ? (roll(4) ? (df ? pad(1 + roll(28)) + "/" + pad(1 + roll(12)) : pad(1 + roll(12)) + "/" + pad(1 + roll(28))) + "/2026" : of(["offen", "tbc", "open", "", "-"])) : kind === "code" ? pad(roll(9)).slice(0, 1) + "00" + roll(90) : kind === "year" ? String(2019 + roll(9)) : kind === "bool" ? of(["yes", "no"]) : kind === "month" ? of(["Jan", "Feb", "Mar", "May", "Dec"]) + " 2026" : "") }; };
  const table = (min) => { const cols = [column("word")].concat(Array.from({ length: 1 + roll(4) }, () => column(of(KINDS)))), used = {}; cols.forEach((c) => { let h = c.head, n = 1; while (used[h.toLowerCase()]) h = c.head + " " + ++n; used[h.toLowerCase()] = 1; c.head = h; }); if (!roll(6)) cols.reverse(); return { cols, rows: Array.from({ length: min + roll(8) }, () => cols.map((c) => (roll(14) ? c.cell() : ""))) }; };
  const way = of(["csv", "csv", "page", "json", "json", "json", "text"]), out = { kind: way, notes: 0, two: {}, money: {} }, known = (T) => T.cols.forEach((c) => { if (c.coins.length > 1 && c.coins[0] !== c.coins[1]) out.two[c.head] = 1; if (c.kind === "money" && /^margin/i.test(c.head)) out.money[c.head] = 1; });
  if (way === "csv" || way === "text") {
    const T = table(1), sep = way === "text" ? "\t" : of([",", ";", ", "]), q = (c) => (/[",;\n]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c), line = (r) => r.map(q).join(sep), lines = [line(T.cols.map((c) => c.head))].concat(T.rows.map(line)); known(T);
    if (!roll(5)) lines.push(line(T.cols.map((c, i) => (i ? (c.kind === "num" ? num() : "") : "Total")))); if (!roll(6) && T.rows.length > 1) lines.splice(2 + roll(T.rows.length - 1), 0, "");
    // a line under the table: a name, or a note the file marks; which of them is one is the reader's to say, and all it leaves out it must tell
    if (!roll(3)) { if (roll(2)) lines.push(""); const n = 1 + (roll(3) ? 0 : roll(6)); for (let i = 0; i < n; i++) lines.push(line(T.cols.map((c, k) => (k ? "" : of([word(), odd(), "Note: made up", "Source: the ledger"]))))); out.notes = n; }
    out.notes = marks(lines.map((l) => l.split(sep.trim() || sep).map((c) => c.trim())));
    return Object.assign(out, { name: way === "csv" ? "list.csv" : "cells.txt", text: lines.join("\n") + "\n" });
  }
  if (way === "page") {
    const many = roll(3) ? 1 + roll(3) : 1, first = table(1); let page = ""; const coins = new Set(); known(first); first.cols.forEach((c) => c.coins.forEach((x) => coins.add(x)));
    for (let i = 0; i < many; i++) { const T = !i ? first : roll(2) ? Object.assign({}, first, { rows: Array.from({ length: 1 + roll(8) }, () => first.cols.map((c) => c.cell())) }) : table(1); if (i) { known(T); T.cols.forEach((c) => c.coins.forEach((x) => coins.add(x))); } const t = roll(2) ? "th" : "td", tr = (r, x) => "<tr>" + r.map((c) => "<" + x + ">" + c + "</" + x + ">").join("") + "</tr>"; page += (roll(2) ? "<h2>Part " + (i + 1) + "</h2>" : "") + "<table>" + (!i || roll(3) ? tr(T.cols.map((c) => c.head), t) : "") + T.rows.map((r) => tr(r, "td")).join("") + "</table>"; }
    out.many = coins.size > 1; const T = page.split("<table>").slice(1).map((t) => t.split("<tr>").slice(1).map((r) => r.split(/<t[hd]>/).slice(1).map((c) => c.replace(/<[\s\S]*$/, "").trim()))); out.notes = Math.max(marks([].concat(...T)), ...T.map(marks)); return Object.assign(out, { name: "page.html", text: "<!doctype html><html><body>" + page + "</body></html>" });
  }
  const leaf = () => of([roll(90), word(), odd(), null, "", true, roll(90) / 10, "2026-0" + (1 + roll(9)) + "-05"]), list = () => Array.from({ length: roll(4) }, () => (roll(6) ? leaf() : { p: word(), q: roll(9) })), group = (d) => { const o = {}; for (let i = roll(3); i >= 0; i--) o[of(["x", "y", "b", "kind", "name"])] = d && !roll(4) ? group(d - 1) : roll(5) ? leaf() : list(); return roll(8) ? o : {}; };
  const recs = () => { const T = table(1); known(T); return T.rows.map((r) => { const o = {}; T.cols.forEach((c, k) => { if (!roll(12)) return; const v = r[k]; o[c.head] = !roll(9) ? list() : !roll(12) ? group(1) : v === "" ? of([null, ""]) : c.kind === "num" && roll(5) ? +v : v; }); if (!roll(3)) o.tags = list(); if (!roll(3)) o.a = group(1); if (!roll(6)) o["a.b"] = leaf(); return roll(25) ? o : of([null, {}, word(), 5]); }); };
  let doc = recs(); if (roll(2)) { const o = {}; if (roll(2)) o.made = word(); o[of(["rows", "data", "items", "records"])] = doc; if (roll(2)) o[of(["more", "items", "lines"])] = roll(3) ? recs() : list(); if (!roll(4)) o.meta = group(1); doc = o; } else if (!roll(8)) { const T = table(1); known(T); doc = roll(2) ? { cols: T.cols.map((c) => c.head), rows: T.rows } : [T.cols.map((c) => c.head)].concat(T.rows); }
  return Object.assign(out, { name: "data.json", text: J(doc) });
}

const read = async (R, F, map) => { try { return (F.kind === "text" ? [await R.any(F.name, enc(F.text), map)].map((g) => ({ sheet: "", data: g.data, notes: g.notes })) : await R.sheets(F.name, enc(F.text), map)).filter((o) => o.data); } catch (e) { if (!e.unreadable) throw e; return null; } };
const figs = (d) => d.sums.map((k) => [d.labels[k], (d.avg || []).includes(k) ? "avg" : "sum", +d.rows.reduce((a, r) => a + (r[d.cols.indexOf(k)] || 0), 0).toPrecision(9)]);
// the cells handed over as text once more, as a Save of that source reads them
const saved = async (R, F, d) => { try { const x = (await R.retyped(F.name, enc(F.text), { old: Object.assign({}, d, { rows: [] }) })).data; return [x.rows.length, figs(x)]; } catch (e) { if (!e.unreadable) throw e; return 0; } };
// what the older reader gave, as the check needs it: its rows, its figures, what a newer file is met with, and what a Save of cells came to
const was = async (F) => { const l = await read(M, F); if (!l) return 0; const d = l[0].data; return [d.rows.length, figs(d), IN.page.bides(d), d.source.line || 0].concat(F.kind === "text" ? [await saved(M, F, d)] : []); };
const off = {}, wrong = (why, F, said) => { (off[why] = off[why] || []).push([F.text.length, said + "\n" + F.text]); };
async function asked(F, W) {
  if (!W) return 0; const [rows, old, bides, line, kept] = W;
  if (kept) { const l = await read(IN, F), x = l && await saved(IN, F, l[0].data); if (!x || x[0] !== kept[0]) wrong("a Save keeps every row and figure", F, (x && x[0]) + ", main " + kept[0]); else for (const [h, k, sum] of kept[1]) { const y = x[1].find((q) => q[0] === h); if (!F.two[h] && (!y || y[2] !== sum || (y[1] !== k && !F.money[h]))) wrong("a Save keeps every row and figure", F, h + " " + k + " " + sum + ": " + J(y)); } }
  for (const newer of [false, true]) {
    const l = await read(IN, F, newer ? { bides, line: line || undefined } : undefined); if (!l || !l.length) { wrong("a file read before is refused", F, "main " + rows + " rows"); continue; }
    const o = l[0], d = o.data, u = o.notes.out.under, n = u && !u.counted ? u.n : 0, told = IN.page.left(l, o), said = told.reduce((a, x) => a + (x.k === "note" ? 1 : x.k === "notes" ? x.n : 0), 0), pages = F.kind === "page" && !newer && l[0].of === "page";
    if (said !== n) wrong("a line left out is told, with its count", F, said + " of " + n); if (n && (n > F.notes || F.kind === "json" || F.kind === "text")) wrong("a line is a note only where the file has one", F, n + " of " + F.notes);
    if (pages) { const all = told.reduce((a, x) => a + (x.k === "table" ? x.rows + 1 : x.k === "beside" ? x.names.length : 0), 0); if (d.rows.length + n + all < rows - (F.text.match(/<table/g).length - 1) * 2) wrong("a page's rows are there or told", F, d.rows.length + " and " + all + ", main " + rows); continue; }
    if (d.rows.length + n !== rows) wrong(newer ? "a source in use has every row" : "a new source has every row", F, d.rows.length + " and " + n + ", main " + rows);
    const now = figs(d); for (const [h, k, sum] of old) {
      const x = now.find((y) => y[0] === h), key = Object.keys(d.labels).find((q) => d.labels[q] === h), two = F.two[h.replace(/ \d$/, "")] || F.two[h] || F.many; if (two && (!x || (d.mixed || {})[key])) { if (newer && !x) wrong("a source in use keeps its figure, two currencies too", F, h); continue; }
      if (!x) { wrong("a column of figures stays one", F, h); continue; } if ((d.mixed || {})[key]) { wrong("one currency is added up", F, h); continue; }
      if (x[1] !== k && !(F.money[h] && x[1] === "sum" && !newer)) wrong("added up or averaged as before", F, h + ": " + x[1] + ", main " + k); if (x[2] !== sum && !n) wrong("its figures come to what they came to", F, h + ": " + x[2] + ", main " + sum);
    }
  }
  return 1;
}
let bad = 0, n = 0; const check = (ok, name, said) => { console.log((ok ? "  ok    " : "  FAIL  ") + name + (ok || !said ? "" : "  (" + said + ")")); if (!ok) bad++; }, WHY = ["a file read before is refused", "a line left out is told, with its count", "a line is a note only where the file has one", "a page's rows are there or told", "a new source has every row", "a source in use has every row", "a column of figures stays one", "a source in use keeps its figure, two currencies too", "one currency is added up", "added up or averaged as before", "its figures come to what they came to", "a Save keeps every row and figure"];
const FEW = 1200, many = +arg("--many") || 0, from = +arg("--from") || 0;
if (M && !many) { const l = []; for (let i = 0; i < FEW; i++) l.push(J(await was(made(i)))); fs.writeFileSync(KEPT, "[\n" + l.join(",\n") + "\n]\n"); }
if (M && many) for (let i = from; i < from + many; i++) { const F = made(i); n += await asked(F, await was(F)); }
else { const kept = JSON.parse(fs.readFileSync(KEPT, "utf8")); for (let i = 0; i < kept.length; i++) n += await asked(made(i), kept[i]); }
for (const w of WHY) { const l = (off[w] || []).sort((a, b) => a[0] - b[0]); check(!l.length, w, l.length + ": " + (l[0] || [])[1]); }
check(n > (many || FEW) / 2, n + " files the older reader could read, each as a new source and as a newer file");
console.log(bad ? bad + " failed" : "All checks passed"); process.exit(bad ? 1 : 0);
