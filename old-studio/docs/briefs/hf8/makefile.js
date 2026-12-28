// A made-up sales file for HF8's measures: n rows by 20 columns: words, days, figures, per cents and three columns of formulas.
// node makefile.js <out.xlsx|out.csv> <rows>
const fs = require("fs"), zlib = require("zlib");
function rand(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const REGION = ["North", "South", "East", "West", "Central"], CHANNEL = ["Online", "Dealer", "Shop", "Phone", "Partner", "Fair", "Tender", "Other"], SEG = ["Home", "Office", "School", "Clinic", "Hotel", "Farm"];
const A = ["Ar", "Bel", "Cor", "Dan", "El", "Fen", "Gar", "Hol", "Iv", "Jor", "Kel", "Lor", "Mar", "Nor", "Ol", "Per", "Quin", "Ros", "Sel", "Tor"], B = ["a", "en", "ia", "o", "us", "ar", "el", "in", "on", "ey"], C = ["dale", "ford", "mont", "wick", "stead", "ham", "by", "ton", "well", "field"];
const name = (i) => A[i % 20] + B[Math.floor(i / 20) % 10] + C[Math.floor(i / 200) % 10] + (i >= 2000 ? " " + A[Math.floor(i / 2000) % 20] + C[Math.floor(i / 40000) % 10] : "");
const HEAD = ["Order ID", "Order date", "Region", "Channel", "Country", "Product", "Segment", "Customer", "Seller", "Units", "Price", "Revenue", "Cost", "Margin", "Margin share", "Discount share", "Rating", "Freight", "Weight", "Returns"];
// kinds: s word, d day (a day's number), n figure, p per cent (a share 0..1), f formula [text, value]
function* rows(n, seed) {
  const R = rand(seed || 7), cust = Math.max(50, Math.min(20000, Math.round(n / 10)));
  for (let i = 0; i < n; i++) {
    const r = i + 2, units = 1 + Math.floor(R() * 40), price = Math.round(R() * 50000) / 100, rev = Math.round(units * price * 100) / 100, cost = Math.round(rev * (0.4 + R() * 0.5) * 100) / 100;
    yield [["s", "ORD-" + String(i + 1).padStart(7, "0")], ["d", 45658 + Math.floor(i * 730 / n)], ["s", REGION[Math.floor(R() * 5)]], ["s", CHANNEL[Math.floor(R() * 8)]], ["s", "Country " + String(1 + Math.floor(R() * 40)).padStart(2, "0")], ["s", "Product " + String(1 + Math.floor(R() * 500)).padStart(3, "0")], ["s", SEG[Math.floor(R() * 6)]], ["s", name(Math.floor(R() * cust))], ["s", name(Math.floor(R() * 2000)) + " & Co"],
      ["n", units], ["n", price], ["f", "J" + r + "*K" + r, rev], ["n", cost], ["f", "L" + r + "-M" + r, Math.round((rev - cost) * 100) / 100], ["fp", "IF(L" + r + "=0,0,N" + r + "/L" + r + ")", rev ? (rev - cost) / rev : 0],
      R() < 0.7 ? ["n", ""] : ["p", Math.round(R() * 30) / 100], R() < 0.1 ? ["n", ""] : ["n", 1 + Math.floor(R() * 5)], ["n", Math.round(R() * 9000) / 100], ["n", Math.round(R() * 5000) / 10], ["n", R() < 0.9 ? 0 : 1 + Math.floor(R() * 3)]];
  }
}
const ended = (s) => new Promise((ok, no) => { s.on("finish", ok); s.on("error", no); s.end(); });
const wrote = (s, t) => (s.write(t) ? null : new Promise((ok) => s.once("drain", ok)));
async function csv(file, n) {
  const s = fs.createWriteStream(file); let buf = HEAD.join(",") + "\n", k = 0;
  const day = (v) => new Date((v - 25569) * 86400000).toISOString().slice(0, 10);
  for (const r of rows(n)) { buf += r.map((c) => c[0] === "d" ? day(c[1]) : c[0] === "p" ? (c[1] === "" ? "" : Math.round(c[1] * 100) + "%") : c[0] === "fp" ? (Math.round(c[2] * 10000) / 100) + "%" : c[0] === "f" ? c[2] : c[1]).join(",") + "\n"; if (++k % 5000 === 0) { const w = wrote(s, buf); buf = ""; if (w) await w; } }
  s.write(buf); await ended(s); return fs.statSync(file).size;
}
async function xlsx(file, n) {
  const out = fs.createWriteStream(file), parts = []; let at = 0;
  const put = async (b) => { at += b.length; const w = wrote(out, b); if (w) await w; };
  const headOf = (nm, crc, size, raw, flags, method) => { const h = Buffer.alloc(30); h.writeUInt32LE(0x04034b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(flags, 6); h.writeUInt16LE(method, 8); h.writeUInt32LE(0x00210000, 10); h.writeUInt32LE(crc, 14); h.writeUInt32LE(size, 18); h.writeUInt32LE(raw, 22); h.writeUInt16LE(Buffer.byteLength(nm), 26); return Buffer.concat([h, Buffer.from(nm)]); };
  const small = async (nm, text) => { const raw = Buffer.from(text), z = zlib.deflateRawSync(raw), crc = zlib.crc32(raw); parts.push({ nm, crc, size: z.length, raw: raw.length, at, flags: 0 }); await put(headOf(nm, crc, z.length, raw.length, 0, 8)); await put(z); };
  const X0 = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>', MAIN = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", PKG = "http://schemas.openxmlformats.org/package/2006";
  await small("[Content_Types].xml", X0 + `<Types xmlns="${PKG}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`);
  await small("_rels/.rels", X0 + `<Relationships xmlns="${PKG}/relationships"><Relationship Id="rId1" Type="${REL}/officeDocument" Target="xl/workbook.xml"/></Relationships>`);
  await small("xl/workbook.xml", X0 + `<workbook xmlns="${MAIN}" xmlns:r="${REL}"><sheets><sheet name="Sales" sheetId="1" r:id="rId1"/></sheets></workbook>`);
  await small("xl/_rels/workbook.xml.rels", X0 + `<Relationships xmlns="${PKG}/relationships"><Relationship Id="rId1" Type="${REL}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${REL}/styles" Target="styles.xml"/></Relationships>`);
  await small("xl/styles.xml", X0 + `<styleSheet xmlns="${MAIN}"><fonts count="1"><font><sz val="11"/><name val="Arial"/></font></fonts><fills count="1"><fill><patternFill patternType="none"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3">` + [0, 14, 10].map((q) => `<xf numFmtId="${q}" fontId="0" fillId="0" borderId="0" xfId="0"${q ? ' applyNumberFormat="1"' : ""}/>`).join("") + "</cellXfs></styleSheet>");
  const nm = "xl/worksheets/sheet1.xml", start = at; await put(headOf(nm, 0, 0, 0, 8, 8));
  const z = zlib.createDeflateRaw({ level: 6 }); let crc = 0, raw = 0, size = 0;
  const piped = new Promise((ok, no) => { z.on("data", (b) => { size += b.length; at += b.length; if (!out.write(b)) { z.pause(); out.once("drain", () => z.resume()); } }); z.on("end", ok); z.on("error", no); });
  const feed = (t) => { const b = Buffer.from(t); crc = zlib.crc32(b, crc); raw += b.length; return z.write(b) ? null : new Promise((ok) => z.once("drain", ok)); };
  const L = (c) => String.fromCharCode(65 + c), esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const line = (r, i) => { let s = '<row r="' + i + '">'; for (let c = 0; c < r.length; c++) { const k = r[c][0], v = r[c][1], a = L(c) + i; if (v === "") continue;
    s += k === "s" ? '<c r="' + a + '" t="inlineStr"><is><t>' + esc(v) + "</t></is></c>" : k === "d" ? '<c r="' + a + '" s="1"><v>' + v + "</v></c>" : k === "p" ? '<c r="' + a + '" s="2"><v>' + v + "</v></c>" : k === "f" ? '<c r="' + a + '"><f>' + esc(v) + "</f><v>" + r[c][2] + "</v></c>" : k === "fp" ? '<c r="' + a + '" s="2"><f>' + esc(v) + "</f><v>" + r[c][2] + "</v></c>" : '<c r="' + a + '"><v>' + v + "</v></c>"; } return s + "</row>"; };
  await feed(X0 + `<worksheet xmlns="${MAIN}"><sheetData>` + line(HEAD.map((h) => ["s", h]), 1));
  let buf = "", k = 0;
  for (const r of rows(n)) { buf += line(r, k + 2); if (++k % 2000 === 0) { const w = feed(buf); buf = ""; if (w) await w; } }
  await feed(buf + "</sheetData></worksheet>"); z.end(); await piped;
  parts.push({ nm, crc, size, raw, at: start, flags: 8 });
  const dd = Buffer.alloc(16); dd.writeUInt32LE(0x08074b50, 0); dd.writeUInt32LE(crc, 4); dd.writeUInt32LE(size, 8); dd.writeUInt32LE(raw, 12); await put(dd);
  const dirAt = at; let dirSize = 0;
  for (const p of parts) { const h = Buffer.alloc(46); h.writeUInt32LE(0x02014b50, 0); h.writeUInt16LE(20, 4); h.writeUInt16LE(20, 6); h.writeUInt16LE(p.flags, 8); h.writeUInt16LE(8, 10); h.writeUInt32LE(0x00210000, 12); h.writeUInt32LE(p.crc, 16); h.writeUInt32LE(p.size, 20); h.writeUInt32LE(p.raw, 24); h.writeUInt16LE(Buffer.byteLength(p.nm), 28); h.writeUInt32LE(p.at, 42); const b = Buffer.concat([h, Buffer.from(p.nm)]); dirSize += b.length; await put(b); }
  const e = Buffer.alloc(22); e.writeUInt32LE(0x06054b50, 0); e.writeUInt16LE(parts.length, 8); e.writeUInt16LE(parts.length, 10); e.writeUInt32LE(dirSize, 12); e.writeUInt32LE(dirAt, 16); await put(e);
  await ended(out); return fs.statSync(file).size;
}
module.exports = { HEAD, rows, csv, xlsx };
if (require.main === module) { const [file, n] = process.argv.slice(2); (/\.xlsx$/i.test(file) ? xlsx : csv)(file, +n).then((b) => console.log(JSON.stringify({ file, rows: +n, bytes: b }))); }
