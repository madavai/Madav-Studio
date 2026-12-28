// node same.js <ingest A> <ingest B> [big|<k>/<n>]  (big: the 93,781-row sources alone; 0/3, 1/3, 2/3: a third of all the others each, to run side by side; nothing: all but the big ones): every reader's answer of A against B on: tests/messy.py's files, the twelve workbooks, tests/days.json's cells as columns, awkward made-up tables, and (big) the 93,781-row sources
const fs = require("fs"), path = require("path"), os = require("os"), cp = require("child_process"), crypto = require("crypto");
const ROOT = path.resolve(__dirname, "../../.."), S = process.env.S || __dirname;      // S: the folder of the two large files
const load = (f) => { globalThis.PORTAL = {}; new Function(fs.readFileSync(f, "utf8"))(); return PORTAL.ingest; };
const A = load(process.argv[2]), B = load(process.argv[3]), BIG = process.argv[4] === "big", SHARD = /^\d+\/\d+$/.test(process.argv[4] || "") ? process.argv[4].split("/").map(Number) : null;
const said = async (p) => { try { const g = await p(); return JSON.stringify(g); } catch (e) { return "error: " + e.message; } };
const h = (t) => crypto.createHash("sha1").update(t).digest("hex").slice(0, 10);
let n = 0, bad = 0, ta = 0, tb = 0;
const both = async (what, fa, fb) => { let t = Date.now(); const a = await said(fa); ta += Date.now() - t; t = Date.now(); const b = await said(fb); tb += Date.now() - t; n++; if (a !== b) { bad++; let i = 0; while (i < a.length && a[i] === b[i]) i++; console.log("DIFFERS  " + what + "\n   A: " + a.slice(Math.max(0, i - 80), i + 120) + "\n   B: " + b.slice(Math.max(0, i - 80), i + 120)); } return a; };
let at = 0;
const jobs = async (name, bytes) => {
  const mine = at++; if (BIG || (SHARD && mine % SHARD[1] !== SHARD[0])) return;
  const kind = (/^(team|plan|chr|inc)-/.exec(name) || [])[1];
  await both(name + " tables", () => A.tables(name, bytes), () => B.tables(name, bytes));
  await both(name + " reader", () => (kind ? A.kinds[kind].read(name, bytes) : A.read(name, bytes)), () => (kind ? B.kinds[kind].read(name, bytes) : B.read(name, bytes)));
  await both(name + " sheets", () => A.sheets(name, bytes), () => B.sheets(name, bytes));
  const any = await both(name + " any", () => A.any(name, bytes), () => B.any(name, bytes));
  // as a save reads it: the record as it stood goes along, the row of names told, counted both ways, every kind forced in turn
  if (any.indexOf("error") === 0) return; const d = JSON.parse(any).data, light = {}; Object.keys(d).forEach((q) => { if (q !== "rows" && q !== "dims" && q !== "typed" && q !== "sheet") light[q] = d[q]; });
  for (const map of [{ old: light }, { old: light, head: 0, count: true }, { old: light, month: d.month ? d.labels[d.month] : "", kinds: Object.fromEntries(d.cols.slice(0, 3).map((k, i) => [d.labels[k], ["dim", "sum", "avg"][i]])) }, { head: 1, skip: [1] }, { kinds: Object.fromEntries(d.cols.map((k) => [d.labels[k], "dim"])) }])
    await both(name + " retyped " + JSON.stringify(map).slice(0, 60), () => A.retyped(name, bytes, map), () => B.retyped(name, bytes, map));
  await both(name + " any blob", () => A.any(name, new Blob([bytes])), () => B.any(name, new Blob([bytes])));
};
(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "hf8-same-"));
  cp.execFileSync("python3", [path.join(ROOT, "tests", "messy.py"), dir], { stdio: "ignore" });
  for (const f of fs.readdirSync(dir).filter((x) => !/\.expected\.json$/.test(x)).sort()) await jobs(f, new Uint8Array(fs.readFileSync(path.join(dir, f))));
  for (const f of fs.readdirSync(path.join(ROOT, "tests", "workbooks")).filter((x) => /\.xls[xm]$/.test(x)).sort()) await jobs(f, new Uint8Array(fs.readFileSync(path.join(ROOT, "tests", "workbooks", f))));
  for (const d of ["sample/made-up/inbox", "tests/templates", "docs/briefs/wb1"]) { const p = path.join(ROOT, d); if (!fs.existsSync(p)) continue; const walk = (q) => fs.readdirSync(q, { withFileTypes: true }).forEach((e) => { const x = path.join(q, e.name); if (e.isDirectory()) walk(x); else if (/\.(csv|tsv|txt|xlsx|xlsm|json|html)$/i.test(e.name) && fs.statSync(x).size < 3e6) files.push(x); }); var files = []; walk(p); for (const x of files) await jobs(path.basename(x), new Uint8Array(fs.readFileSync(x))); }
  // every cell of tests/days.json and a list of awkward ones, as columns of a table: alone, beside figures, beside words, under several headings
  const cells = new Set(); const dig = (o) => { if (typeof o === "string") cells.add(o); else if (Array.isArray(o)) o.forEach(dig); else if (o && typeof o === "object") Object.keys(o).forEach((k) => { cells.add(k); dig(o[k]); }); };
  dig(JSON.parse(fs.readFileSync(path.join(ROOT, "tests", "days.json"), "utf8")));
  ["", " ", "-", "n/a", "N/A", "#DIV/0!", "0", "00012", "007", "1", "-1", "(12)", "(1,234.50)", "1.234,50", "1,234.50", "1.234", "1,234", "1.234.567", "1,234,567", "12,5", "12.5", "1e3", "1E-3", "+49 170 1234567", "1234567890123456", "12345678901234567", "25%", "7.5 %", "12,5%", "$3 m", "3 M€", "300K", "3.5M", "2bn", "5 m", "300 K", "12kg", "12 kg", "1A", "10 am", "3 Main Street", "7 Broadway", "1 day", "2 days", "3 boxes", "1 box", "€ 12.50", "12,50 €", "EUR 5", "Rs. 5", "USD12", "£1,000", "¥500", "Item 2", "Q1", "Q4 2026", "Week 3 2026", "12 of 30", "1 Jan 2026", "Jan 5, 2026", "2026-02-15", "15/02/2026", "02/15/2026", "15.02.2026", "31.12.25", "2026-02", "Feb 2026", "février 2026", "20251231", "01.2026", "14:30", "1:02:03", "TRUE", "false", "\u00a012\u00a0345,6\u00a0", " 12 ", "\ufeff5", "1\u2009234", "−5", "5-", "+5", "' 5", "a\r\nb", "a\nb", "x".repeat(130), "1/2", "1 1/2", "0.1", ".5", "5.", "1,5 kg", "1.5 kg", "2 g", "3 kg", "ORD-0000001", "AB12", "A-1", "ab_12", "1900", "2026", "2100", "2101", "1,000.00 USD", "(5%)", "50 %", "0%", "1.2.3", "1,2,3", "12 pcs", "12pcs", "5 hrs", "5h", "100 Wh", "3 m", "3 M", "1 person", "2 people", "1e999", "-1e999", "1e3", "#ERROR!", "#cycle!", "#CYCLE!", "Not given", "Not given\u200b", "#Getting_Data", "#getting_data!", "None", "NaN"].forEach((c) => cells.add(c));
  const L = [...cells], csv = (rows) => rows.map((r) => r.map((x) => '"' + String(x).replace(/"/g, '""') + '"').join(",")).join("\n"), enc = (t) => new TextEncoder().encode(t);
  const heads = ["Value", "Date", "Amount", "Share", "Rate %", "Name", "Created", "Price", "Code", "Hours"];
  let k = 0;
  for (const c of L) { const hd = heads[k++ % heads.length];
    await jobs("one-" + h(c) + ".csv", enc(csv([["Id", hd, "Other"]].concat([0, 1, 2, 3, 4, 5].map((i) => ["r" + i, c, i * 2])))));                     // the cell on every row
    await jobs("mix-" + h(c) + ".csv", enc(csv([["Id", hd, "Other"]].concat([0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => ["r" + i, i === 3 ? c : String(100 + i * 7), i])))));   // among figures
    await jobs("wrd-" + h(c) + ".csv", enc(csv([["Id", hd, "Other"]].concat([0, 1, 2, 3, 4, 5].map((i) => ["r" + i, i % 2 ? c : "word " + "abc"[i % 3], "x"])))));   // among words
  }
  // pairs of awkward cells in one column (two units, two currencies, days both ways)
  let seed = 11; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
  for (let t = 0; t < 600; t++) { const a = L[Math.floor(rnd() * L.length)], b = L[Math.floor(rnd() * L.length)], c = L[Math.floor(rnd() * L.length)], hd = heads[t % heads.length], rows = [["Id", hd, "Second", "Third"]]; for (let i = 0; i < 12; i++) rows.push(["r" + i, rnd() < 0.5 ? a : b, rnd() < 0.3 ? c : String(Math.round(rnd() * 1e5) / 100), rnd() < 0.2 ? "" : a]); await jobs("pair-" + t + ".csv", enc(csv(rows))); }
  if (BIG) for (const f of ["s93.csv", "s93.xlsx"]) { const bytes = new Uint8Array(fs.readFileSync(path.join(S, f))); const a = await both(f + " any", () => A.any(f, bytes), () => B.any(f, bytes)); const d = JSON.parse(a).data, light = {}; Object.keys(d).forEach((q) => { if (q !== "rows" && q !== "dims") light[q] = d[q]; }); await both(f + " retyped", () => A.retyped(f, bytes, { old: light, head: 0 }), () => B.retyped(f, bytes, { old: light, head: 0 })); await both(f + " sheets", () => A.sheets(f, bytes), () => B.sheets(f, bytes)); }
  console.log(JSON.stringify({ compared: n, differ: bad, msA: ta, msB: tb }));
  process.exit(bad ? 1 : 0);
})();
