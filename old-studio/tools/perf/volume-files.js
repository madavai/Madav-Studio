// Made-up files of known shape for the volume measures (plan step DA3p1 of docs/plan-data.md; the owner, 20 December 2026: "A data
// source should be able to handle a really good volume of data"). Pure and seeded: the same rows, columns and seed give the same file,
// byte for byte, on any machine. Nothing is kept in the repository: a file is written into the folder it is handed (a temporary one)
// and deleted by whoever asked for it.
//
//   const F = require("./volume-files.js");
//   F.head(cols)                      -> the column names (12 or more)
//   F.rows(n, cols, seed)             -> an iterator of rows, each a list of cells (a text, a number, or "" for an empty cell)
//   await F.csv(file, n, cols, seed)  -> writes the file as CSV; -> its size in bytes
//   await F.xlsx(file, n, cols, seed) -> writes it as a spreadsheet file (one sheet, text cells written in place); -> its size in bytes
//   node tools/perf/volume-files.js <file.csv|file.xlsx> <rows> <cols> [seed]
//
// The mix, as a file of orders has it: a month (24 of them), an ID different on every row, groupings of 5, 8, 40 and 500 values (a
// fifth, of 12, from 14 columns on), a customer's name (about a tenth as many as there are rows, 20,000 at most) and, from 14 columns
// on, a seller's name (2,000); every other column a figure, about one cell in twenty of the later ones empty.
const fs = require("fs"), zlib = require("zlib");

function rand(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const REGION = ["North", "South", "East", "West", "Central"], CHANNEL = ["Online", "Dealer", "Shop", "Phone", "Partner", "Fair", "Tender", "Other"];
const SEGMENT = ["Home", "Office", "School", "Clinic", "Hotel", "Farm", "Works", "Depot", "Studio", "Lab", "Port", "Yard"];
const A = ["Ar", "Bel", "Cor", "Dan", "El", "Fen", "Gar", "Hol", "Iv", "Jor", "Kel", "Lor", "Mar", "Nor", "Ol", "Per", "Quin", "Ros", "Sel", "Tor"], B = ["a", "en", "ia", "o", "us", "ar", "el", "in", "on", "ey"], C = ["dale", "ford", "mont", "wick", "stead", "holm", "bury", "field", "gate", "well"];
const name = (i) => A[i % 20] + B[Math.floor(i / 20) % 10] + C[Math.floor(i / 200) % 10] + (i >= 2000 ? " " + A[Math.floor(i / 2000) % 20] + C[Math.floor(i / 40000) % 10] : "");      // never a number at its end: the reader takes a word before a number for a figure's unit
const MONTHS = []; for (let y = 2025; y <= 2026; y++) for (let m = 1; m <= 12; m++) MONTHS.push(y + "-" + String(m).padStart(2, "0"));

function plan(cols) {
  cols = Math.max(12, cols | 0);
  const wide = cols >= 14, names = ["Month", "Order ID", "Region", "Channel", "Country", "Product"].concat(wide ? ["Segment"] : [], ["Customer"], wide ? ["Seller"] : []);
  const figs = cols - names.length, fig = ["Units", "Revenue", "Cost", "Discount", "Rating"];
  for (let i = 0; i < figs; i++) names.push(i < fig.length ? fig[i] : "Measure " + String(i - fig.length + 1).padStart(2, "0"));
  return { cols, wide, names, figs };
}
function head(cols) { return plan(cols).names; }
function* rows(n, cols, seed) {
  const P = plan(cols), R = rand(seed == null ? 1 : seed), customers = Math.max(50, Math.min(20000, Math.round(n / 10)));
  for (let i = 0; i < n; i++) {
    const r = [MONTHS[Math.floor(i * MONTHS.length / n)], "ORD-" + String(i + 1).padStart(7, "0"), REGION[Math.floor(R() * 5)], CHANNEL[Math.floor(R() * 8)], "Country " + String(1 + Math.floor(R() * 40)).padStart(2, "0"), "Product " + String(1 + Math.floor(R() * R() * 500)).padStart(3, "0")];
    if (P.wide) r.push(SEGMENT[Math.floor(R() * 12)]);
    r.push(name(Math.floor(R() * customers)));
    if (P.wide) r.push(name(Math.floor(R() * 2000)) + " & Co");
    for (let f = 0; f < P.figs; f++) {
      const x = R();
      if (f === 0) r.push(1 + Math.floor(x * 40));                                // units
      else if (f === 1) r.push(Math.round(x * 500000) / 100);                    // revenue, two decimals
      else if (f === 2) r.push(Math.round(x * 300000) / 100);                    // cost
      else if (f === 3) r.push(x < 0.7 ? "" : Math.round(x * 2000) / 100);       // a discount: most rows have none
      else if (f === 4) r.push(x < 0.1 ? "" : 1 + Math.floor(x * 5));            // a rating: some rows have none
      else r.push(x < 0.05 ? "" : f % 3 ? Math.floor(x * 10000) : Math.round(x * 1000000) / 100);
    }
    yield r;
  }
}
const ended = (s) => new Promise((ok, no) => { s.on("finish", ok); s.on("error", no); s.end(); });
const wrote = (s, t) => (s.write(t) ? null : new Promise((ok) => s.once("drain", ok)));

async function csv(file, n, cols, seed) {
  const s = fs.createWriteStream(file); let buf = head(cols).join(",") + "\n", k = 0;
  for (const r of rows(n, cols, seed)) { buf += r.join(",") + "\n"; if (++k % 5000 === 0) { const w = wrote(s, buf); buf = ""; if (w) await w; } }
  s.write(buf); await ended(s); return fs.statSync(file).size;
}
// a spreadsheet file: a zip of five parts, the sheet packed as it is written (never whole in memory), its sizes and its sum written
// after it and in the list at the file's end, as a spreadsheet program writes them
async function xlsx(file, n, cols, seed) {
  const out = fs.createWriteStream(file), parts = []; let at = 0;
  const put = async (b) => { at += b.length; const w = wrote(out, b); if (w) await w; };
  const headOf = (nm, crc, size, raw, flags, method) => { const h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(flags, 6); h.writeUInt16LE(method, 8); h.writeUInt32LE(0x00210000, 10); h.writeUInt32LE(crc, 14); h.writeUInt32LE(size, 18); h.writeUInt32LE(raw, 22); h.writeUInt16LE(nm.length, 26); return Buffer.concat([h, Buffer.from(nm)]); };
  const small = async (nm, text) => { const raw = Buffer.from(text), z = zlib.deflateRawSync(raw), crc = zlib.crc32(raw); parts.push({ nm, crc, size: z.length, raw: raw.length, at, flags: 0 }); await put(headOf(nm, crc, z.length, raw.length, 0, 8)); await put(z); };
  await small("[Content_Types].xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>');
  await small("_rels/.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
  await small("xl/workbook.xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Orders" sheetId="1" r:id="rId1"/></sheets></workbook>');
  await small("xl/_rels/workbook.xml.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/></Relationships>');
  // the sheet: packed piece by piece; its header says the sizes follow it (flag 8)
  const nm = "xl/worksheets/sheet1.xml", start = at; await put(headOf(nm, 0, 0, 0, 8, 8));
  const z = zlib.createDeflateRaw({ level: 6 }); let crc = 0, raw = 0, size = 0;
  const piped = new Promise((ok, no) => { z.on("data", (b) => { size += b.length; at += b.length; if (!out.write(b)) { z.pause(); out.once("drain", () => z.resume()); } }); z.on("end", ok); z.on("error", no); });
  const feed = (t) => { const b = Buffer.from(t); crc = zlib.crc32(b, crc); raw += b.length; return z.write(b) ? null : new Promise((ok) => z.once("drain", ok)); };
  const L = (c) => { let s = ""; c += 1; while (c > 0) { s = String.fromCharCode(65 + (c - 1) % 26) + s; c = Math.floor((c - 1) / 26); } return s; };
  const letters = head(cols).map((x, c) => L(c));
  const line = (r, i) => { let s = '<row r="' + i + '">'; for (let c = 0; c < r.length; c++) { const v = r[c]; if (v === "") continue; s += typeof v === "number" ? '<c r="' + letters[c] + i + '"><v>' + v + "</v></c>" : '<c r="' + letters[c] + i + '" t="inlineStr"><is><t>' + String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</t></is></c>"; } return s + "</row>"; };
  await feed('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>' + line(head(cols), 1));
  let buf = "", k = 0;
  for (const r of rows(n, cols, seed)) { buf += line(r, k + 2); if (++k % 2000 === 0) { const w = feed(buf); buf = ""; if (w) await w; } }
  await feed(buf + "</sheetData></worksheet>"); z.end(); await piped;
  parts.push({ nm, crc, size, raw, at: start, flags: 8 });
  const dd = Buffer.alloc(16); dd.writeUInt32LE(0x08074b50, 0); dd.writeUInt32LE(crc, 4); dd.writeUInt32LE(size, 8); dd.writeUInt32LE(raw, 12); await put(dd);
  const dirAt = at; let dirSize = 0;
  for (const p of parts) { const h = Buffer.alloc(46); h.writeUInt32LE(0x02014b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(20, 6); h.writeUInt16LE(p.flags, 8); h.writeUInt16LE(8, 10); h.writeUInt32LE(0x00210000, 12); h.writeUInt32LE(p.crc, 16); h.writeUInt32LE(p.size, 20); h.writeUInt32LE(p.raw, 24); h.writeUInt16LE(p.nm.length, 28); h.writeUInt32LE(p.at, 42); const b = Buffer.concat([h, Buffer.from(p.nm)]); dirSize += b.length; await put(b); }
  const e = Buffer.alloc(22); e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(parts.length, 8); e.writeUInt16LE(parts.length, 10); e.writeUInt32LE(dirSize, 12); e.writeUInt32LE(dirAt, 16); await put(e);
  await ended(out); return fs.statSync(file).size;
}
module.exports = { head, rows, csv, xlsx, plan };
if (require.main === module) {
  const [file, n, cols, seed] = process.argv.slice(2);
  if (!file || !(+n > 0)) { console.error("node tools/perf/volume-files.js <file.csv|file.xlsx> <rows> <cols> [seed]"); process.exit(2); }
  (/\.xlsx$/i.test(file) ? xlsx : csv)(file, +n, +cols || 12, seed == null ? 1 : +seed).then((b) => console.log(JSON.stringify({ file, rows: +n, cols: plan(+cols || 12).cols, bytes: b })), (e) => { console.error(e); process.exit(1); });
}
