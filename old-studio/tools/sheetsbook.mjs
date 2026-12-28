// A workbook made from values, for the checks of step MS1a (tools/check-srctabs.mjs, the walk's block "MS1a"): what the table of cases
// (tests/sheets_cases.json) says a file holds, written as a spreadsheet file the app's own reader reads. Nothing of the app is used here, so
// the reader is checked against a file it did not write: sheets in the workbook's own order while their files are numbered otherwise,
// hidden sheets, hidden rows and columns, a sheet of charts alone, a title over the table, merged headings, a total row, a pivot table
// (alone on its sheet, with fields over it, or under a plain table, made from a sheet of the file or from outside it), charts drawn on a sheet.
//
//   book(sheets, tables) -> the file's bytes (Uint8Array)
//     sheets [{ name, table (a name of `tables`) | rows (so many made-up rows) | kind ("empty" | "charts" | "note"), hidden, hiddenRows: [the
//       sheet's rows from 1], hiddenCols: [columns from 1], title, merged: [[a heading a column]], total,
//       pivot: { from (a sheet's name; "" for data outside the file), over (so many fields over it), under (it stands under the sheet's
//       table, two rows the file does not write between them) }, charts (so many drawn on the sheet),
//       fm: { a column's letter: a formula's text, "{r}" the row's own number }, fmShared: [letters written once and shared down the column],
//       fmArray: [letters written as one array over the column], fmTotal (the total row's figures are sums of the rows over them) }]
//     tables { name: [[the row of names], [a row], ...] }
//   grid(sheet, tables) -> the sheet's cells as they are written, a row a list
const enc = new TextEncoder();
const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const col = (i) => { let t = ""; i++; while (i > 0) { t = String.fromCharCode(65 + (i - 1) % 26) + t; i = Math.floor((i - 1) / 26); } return t; };
let TABLE = null;
function crc(b) {
  if (!TABLE) { TABLE = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; TABLE[n] = c >>> 0; } }
  let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = TABLE[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0;
}
// a package of files, each stored as it is (no packing: the reader takes both)
export function pack(files) {
  const parts = [], dir = []; let at = 0;
  for (const [name, text] of files) {
    const n = enc.encode(name), d = typeof text === "string" ? enc.encode(text) : text, c = crc(d), h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint32(14, c, true); h.setUint32(18, d.length, true); h.setUint32(22, d.length, true); h.setUint16(26, n.length, true);
    const e = new DataView(new ArrayBuffer(46));
    e.setUint32(0, 0x02014b50, true); e.setUint16(4, 20, true); e.setUint16(6, 20, true); e.setUint32(16, c, true); e.setUint32(20, d.length, true); e.setUint32(24, d.length, true); e.setUint16(28, n.length, true); e.setUint32(42, at, true);
    parts.push(new Uint8Array(h.buffer), n, d); dir.push(new Uint8Array(e.buffer), n); at += 30 + n.length + d.length;
  }
  const size = dir.reduce((s, x) => s + x.length, 0), end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, size, true); end.setUint32(16, at, true);
  const all = parts.concat(dir, [new Uint8Array(end.buffer)]), out = new Uint8Array(all.reduce((s, x) => s + x.length, 0)); let o = 0;
  for (const x of all) { out.set(x, o); o += x.length; }
  return out;
}
const PIV = [["Region", "Sum of Sales"], ["North", "210"], ["South", "48"], ["Grand Total", "258"]];
// a sheet's rows as the file writes them ([{ n: the row's number from 1, r }]: a row left empty is not written, as a spreadsheet program
// leaves it out) and the cells its pivot table stands on (`ref`)
function placed(s, rows) {
  const p = s.pivot; let list = rows.map((r, i) => ({ n: i + 1, r })), ref = "";
  if (p && p.under) { const at = rows.length + 3; PIV.forEach((r, k) => list.push({ n: at + k, r: r.slice() })); ref = "A" + at + ":B" + (at + PIV.length - 1); }
  else if (p) {
    const d = p.over ? p.over + 1 : 0, w = Math.max(1, ...rows.map((r) => r.length)); list = list.map((x) => ({ n: x.n + d, r: x.r }));
    for (let k = p.over || 0; k > 0; k--) list.unshift({ n: k, r: ["Region", "(All)"] });
    ref = "A" + (1 + d) + ":" + col(w - 1) + (rows.length + d);
  }
  return { list, ref };
}
export function grid(s, tables) {
  if (s.kind === "empty" || s.kind === "charts") return [];
  if (s.kind === "note") return [["These figures are the year's, as they stood in March."]];      // words, and no row under them
  if (s.pivot && !s.pivot.under && !s.table) return PIV.map((r) => r.slice());      // a pivot table alone: the values it shows
  let rows = s.table ? tables[s.table].map((r) => r.slice()) : [["Line", "Month", "Region", "Amount"]];
  if (!s.table) for (let i = 0; i < (s.rows || 0); i++) rows.push(["L-" + (i + 1), "2026-" + String(1 + (i % 12)).padStart(2, "0"), ["North", "South", "West", "East"][i % 4], String(10 + (i % 97))]);
  if (s.total) rows.push(["Total"].concat(rows[0].slice(1).map((_, c) => { const v = rows.slice(1).map((r) => +r[c + 1]); return v.every((x) => isFinite(x)) && c + 1 >= rows[0].length - 2 ? String(v.reduce((a, b) => a + b, 0)) : ""; })));
  if (s.merged) rows = s.merged.map((r) => r.slice()).concat(rows);
  if (s.title) rows = [[s.title], []].concat(rows);
  return rows;
}
function sheetXml(s, tables) {
  const rows = grid(s, tables), hr = new Set(s.hiddenRows || []), hc = s.hiddenCols || [];
  // a cell's formula beside its figure (`fm`: { a column's letter: its text, "{r}" the row's own number }), written down a column as a
  // spreadsheet program does: by itself in every cell, or once and shared (`fmShared`), or as one array over the column (`fmArray`); the
  // total row's figures as sums of the rows over them (`fmTotal`)
  const h0 = (s.title ? 2 : 0) + (s.merged ? s.merged.length : 0), nb = s.table ? tables[s.table].length - 1 : s.rows || 0, F = s.fm || {}, sh = s.fmShared || [], ar = s.fmArray || [];
  const fOf = (r, c) => {
    const L = col(c), y = r + 1;
    if (s.total && s.fmTotal && r === h0 + nb + 1 && c > 0) return `<f>SUM(${L}${h0 + 2}:${L}${h0 + nb + 1})</f>`;
    if (!F[L] || r <= h0 || r > h0 + nb) return "";
    const t = esc(F[L].replace(/\{r\}/g, String(y)));
    if (ar.includes(L)) return r === h0 + 1 ? `<f t="array" ref="${L}${h0 + 2}:${L}${h0 + nb + 1}">${t}</f>` : "";
    if (sh.includes(L)) return r === h0 + 1 ? `<f t="shared" ref="${L}${h0 + 2}:${L}${h0 + nb + 1}" si="${sh.indexOf(L)}">${t}</f>` : `<f t="shared" si="${sh.indexOf(L)}"/>`;
    return `<f>${t}</f>`;
  };
  const cell = (v, r, c) => { const ref = col(c) + (r + 1), f = fOf(r, c); return v === "" || v == null ? "" : /^-?(0|[1-9]\d*)(\.\d+)?$/.test(v) ? `<c r="${ref}">${f}<v>${v}</v></c>` : f ? `<c r="${ref}" t="str">${f}<v>${esc(v)}</v></c>` : `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${esc(v)}</t></is></c>`; };
  // a merged heading holds its words in its first cell alone, as a spreadsheet program writes it
  const merges = []; (s.merged || []).forEach((r, i) => { const at = (s.title ? 2 : 0) + i; for (let c = 0; c < r.length; c++) { let e = c; while (e + 1 < r.length && r[e + 1] === r[c] && r[c]) e++; if (e > c) { merges.push(col(c) + (at + 1) + ":" + col(e) + (at + 1)); for (let k = c + 1; k <= e; k++) rows[at][k] = ""; c = e; } } });
  return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    (hc.length ? "<cols>" + hc.map((c) => `<col min="${c}" max="${c}" width="9" hidden="1"/>`).join("") + "</cols>" : "") + "<sheetData>" +
    placed(s, rows).list.map((x) => `<row r="${x.n}"${hr.has(x.n) ? ' hidden="1"' : ""}>` + x.r.map((v, c) => cell(v, x.n - 1, c)).join("") + "</row>").join("") + "</sheetData>" +
    (merges.length ? `<mergeCells count="${merges.length}">` + merges.map((m) => `<mergeCell ref="${m}"/>`).join("") + "</mergeCells>" : "") + "</worksheet>";
}
export function book(sheets, tables) {
  const REL = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", X0 = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n';
  // the sheets' files are numbered from the last to the first, so a reader that goes by the numbers gets the order wrong
  const work = sheets.filter((s) => s.kind !== "charts"), charts = sheets.filter((s) => s.kind === "charts"), fileOf = new Map();
  work.forEach((s, i) => fileOf.set(s, "worksheets/sheet" + (work.length - i) + ".xml")); charts.forEach((s, i) => fileOf.set(s, "chartsheets/sheet" + (i + 1) + ".xml"));
  const files = [["[Content_Types].xml", X0 + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
      sheets.map((s) => `<Override PartName="/xl/${fileOf.get(s)}" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.${s.kind === "charts" ? "chartsheet" : "worksheet"}+xml"/>`).join("") + "</Types>"],
    ["_rels/.rels", X0 + `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${REL}/officeDocument" Target="xl/workbook.xml"/></Relationships>`],
    ["xl/workbook.xml", X0 + `<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${REL}"><sheets>` + sheets.map((s, i) => `<sheet name="${esc(s.name)}" sheetId="${i + 1}"${s.hidden ? ' state="hidden"' : ""} r:id="rId${i + 1}"/>`).join("") + "</sheets></workbook>"],
    ["xl/_rels/workbook.xml.rels", X0 + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + sheets.map((s, i) => `<Relationship Id="rId${i + 1}" Type="${REL}/${s.kind === "charts" ? "chartsheet" : "worksheet"}" Target="${fileOf.get(s)}"/>`).join("") + "</Relationships>"]];
  // what a sheet holds beside its cells: its pivot table (its description, the cache that says where its rows come from) and its charts
  // (a drawing that holds them), each reached from the sheet's relations as a spreadsheet program writes them
  let np = 0, nd = 0, nc = 0;
  sheets.forEach((s) => {
    if (s.kind === "charts" || (!s.pivot && !s.charts)) return; const rel = [], f = fileOf.get(s).replace("worksheets/", "");
    if (s.pivot) {
      const n = ++np, ref = placed(s, grid(s, tables)).ref; rel.push(`<Relationship Id="rId${rel.length + 1}" Type="${REL}/pivotTable" Target="../pivotTables/pivotTable${n}.xml"/>`);
      files.push([`xl/pivotTables/pivotTable${n}.xml`, X0 + `<pivotTableDefinition xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" name="PivotTable${n}" cacheId="${n}"><location ref="${ref}" firstHeaderRow="1" firstDataRow="1" firstDataCol="1"${s.pivot.over ? ` rowPageCount="${s.pivot.over}" colPageCount="1"` : ""}/></pivotTableDefinition>`]);
      files.push([`xl/pivotTables/_rels/pivotTable${n}.xml.rels`, X0 + `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${REL}/pivotCacheDefinition" Target="../pivotCache/pivotCacheDefinition${n}.xml"/></Relationships>`]);
      files.push([`xl/pivotCache/pivotCacheDefinition${n}.xml`, X0 + `<pivotCacheDefinition xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="${REL}">` + (s.pivot.from ? `<cacheSource type="worksheet"><worksheetSource ref="A1:F5" sheet="${esc(s.pivot.from)}"/></cacheSource>` : '<cacheSource type="external" connectionId="1"/>') + "</pivotCacheDefinition>"]);
    }
    if (s.charts) {
      const n = ++nd, ch = []; for (let k = 0; k < s.charts; k++) { nc++; ch.push(`<Relationship Id="rId${k + 1}" Type="${REL}/chart" Target="../charts/chart${nc}.xml"/>`); files.push([`xl/charts/chart${nc}.xml`, X0 + '<c:chartSpace xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart"/>']); }
      rel.push(`<Relationship Id="rId${rel.length + 1}" Type="${REL}/drawing" Target="../drawings/drawing${n}.xml"/>`);
      files.push([`xl/drawings/drawing${n}.xml`, X0 + '<xdr:wsDr xmlns:xdr="http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing"/>']);
      files.push([`xl/drawings/_rels/drawing${n}.xml.rels`, X0 + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + ch.join("") + "</Relationships>"]);
    }
    files.push([`xl/worksheets/_rels/${f}.rels`, X0 + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + rel.join("") + "</Relationships>"]);
  });
  sheets.forEach((s) => files.push(["xl/" + fileOf.get(s), s.kind === "charts" ? X0 + '<chartsheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"/></sheetViews></chartsheet>' : sheetXml(s, tables)]));
  return pack(files);
}
// the sheets of a case as they are written: `times` writes one so many times, "{n}" in its name its number
export function sheetsOf(list) { const out = []; (list || []).forEach((s) => { const n = s.times || 1; for (let i = 0; i < n; i++) { const c = Object.assign({}, s, { name: String(s.name).replace("{n}", String(out.length + 1)) }); delete c.times; out.push(c); } }); return out; }
