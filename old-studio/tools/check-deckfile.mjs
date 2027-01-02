// A presentation file as a presentation program wants it (plan step S3, docs/plan-editor.md section 7): the portal's own package
// (templates/deckfile.js, `pkg`) and a canvas's objects (`objects`) are checked for the mistakes that make a presentation program ask to repair
// a file, which LibreOffice forgives: a shape id or a rel id twice, a rel to a part that is not there, a part with no content
// type, a master or layout id below 2147483648 or twice, no notes size, a theme without its full set of formats, a text body
// without its properties, and the elements a presentation program reads in a fixed order out of it.
//
//   node tools/check-deckfile.mjs                     builds a deck in Node from `pkg` and `objects` (the house's own slides, and a
//                                                 theme with every kind on its canvases), checks it, and renders it with LibreOffice
//                                                 when the machine has it: the PDF must hold one page a slide (run by tests/test_deckfile.py)
//   node tools/check-deckfile.mjs <file.pptx> [n] [--render]
//                                                 checks a file (one the browser wrote: tools/check-start.js); n, the slides it holds;
//                                                 with --render LibreOffice must open it and give one page a slide
import fs from "fs";
import os from "os";
import path from "path";
import zlib from "zlib";
import { execFileSync } from "child_process";
import { fileURLToPath } from "url";
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const script = (name) => execFileSync(process.env.PYTHON || "python3", ["-m", "engine.parts", name], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 27 });   // a template by the one rule (engine/parts.py): the large scripts are folders of parts

// ---- a zip, both ways --------------------------------------------------------------------------------------------------------
export function unzip(buf) {
  const out = {}, b = Buffer.from(buf); let e = b.length - 22;
  while (e >= 0 && b.readUInt32LE(e) !== 0x06054b50) e--;
  if (e < 0) throw new Error("not a zip file");
  const n = b.readUInt16LE(e + 10); let at = b.readUInt32LE(e + 16);
  for (let i = 0; i < n; i++) {
    if (b.readUInt32LE(at) !== 0x02014b50) throw new Error("a broken central directory");
    const how = b.readUInt16LE(at + 10), size = b.readUInt32LE(at + 20), nl = b.readUInt16LE(at + 28), xl = b.readUInt16LE(at + 30), cl = b.readUInt16LE(at + 32), off = b.readUInt32LE(at + 42);
    const name = b.slice(at + 46, at + 46 + nl).toString("utf8"), lo = off + 30 + b.readUInt16LE(off + 26) + b.readUInt16LE(off + 28), raw = b.slice(lo, lo + size);
    if (Object.prototype.hasOwnProperty.call(out, name)) throw new Error("a part twice in the file: " + name);
    out[name] = how === 8 ? zlib.inflateRawSync(raw) : raw;
    at += 46 + nl + xl + cl;
  }
  return out;
}
const CRC = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc(u) { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
export function zip(files) {                                       // stored, as the page writes it (present.js, `zip`); [Content_Types].xml first
  const order = ["[Content_Types].xml"].concat(Object.keys(files).filter((f) => f !== "[Content_Types].xml").sort()), chunks = [], central = []; let off = 0;
  for (const name of order) {
    const data = Buffer.isBuffer(files[name]) ? files[name] : typeof files[name] === "string" ? Buffer.from(files[name], "utf8") : Buffer.from(files[name]), nm = Buffer.from(name, "utf8"), sum = crc(data);
    const head = Buffer.alloc(30); head.writeUInt32LE(0x04034b50, 0); head.writeUInt16LE(20, 4); head.writeUInt16LE(0x0800, 6); head.writeUInt16LE(0x21, 12); head.writeUInt32LE(sum, 14); head.writeUInt32LE(data.length, 18); head.writeUInt32LE(data.length, 22); head.writeUInt16LE(nm.length, 26);
    const cen = Buffer.alloc(46); cen.writeUInt32LE(0x02014b50, 0); cen.writeUInt16LE(20, 4); cen.writeUInt16LE(20, 6); cen.writeUInt16LE(0x0800, 8); cen.writeUInt16LE(0x21, 14); cen.writeUInt32LE(sum, 16); cen.writeUInt32LE(data.length, 20); cen.writeUInt32LE(data.length, 24); cen.writeUInt16LE(nm.length, 28); cen.writeUInt32LE(off, 42);
    chunks.push(head, nm, data); central.push(cen, nm); off += 30 + nm.length + data.length;
  }
  const size = central.reduce((a, c) => a + c.length, 0), end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(order.length, 8); end.writeUInt16LE(order.length, 10); end.writeUInt32LE(size, 12); end.writeUInt32LE(off, 16);
  return Buffer.concat(chunks.concat(central, [end]));
}

// ---- XML: a small reader (elements, attributes, children), which fails on what is not well formed --------------------------
export function parse(text, where) {
  const root = { name: "#root", attrs: {}, kids: [] }, stack = [root], re = /<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!\[CDATA\[[\s\S]*?\]\]>|<(\/?)([A-Za-z_][\w:.-]*)((?:\s+[A-Za-z_][\w:.-]*\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|<|[^<]+/g;
  let m;
  while ((m = re.exec(text))) {
    if (m[0] === "<") throw new Error(where + ": a < that opens nothing near " + JSON.stringify(text.slice(m.index, m.index + 60)));
    if (!m[2]) { if (m[0][0] !== "<" && /[^\s]/.test(m[0]) && stack.length === 1) throw new Error(where + ": words outside the document"); continue; }
    if (m[1]) { const top = stack.pop(); if (!top || top.name !== m[2]) throw new Error(where + ": </" + m[2] + "> closes <" + (top ? top.name : "nothing") + ">"); continue; }
    const attrs = {}, ar = /([A-Za-z_][\w:.-]*)\s*=\s*("([^"]*)"|'([^']*)')/g; let a;
    while ((a = ar.exec(m[3]))) { if (Object.prototype.hasOwnProperty.call(attrs, a[1])) throw new Error(where + ": an attribute twice on <" + m[2] + ">: " + a[1]); attrs[a[1]] = a[3] !== undefined ? a[3] : a[4]; }
    const el = { name: m[2], attrs, kids: [] }; stack[stack.length - 1].kids.push(el);
    if (!m[4]) stack.push(el);
  }
  if (stack.length !== 1) throw new Error(where + ": <" + stack[stack.length - 1].name + "> is never closed");
  if (root.kids.length !== 1) throw new Error(where + ": " + root.kids.length + " documents in one part");
  return root.kids[0];
}
function walk(el, fn) { fn(el); el.kids.forEach((k) => walk(k, fn)); }
function find(el, name) { const out = []; walk(el, (e) => { if (e.name === name) out.push(e); }); return out; }

// the order a presentation program reads the children of what the portal writes in (a group of names: any one of them, at most where it stands)
const ORDER = {
  "p:presentation": [["p:sldMasterIdLst"], ["p:notesMasterIdLst"], ["p:handoutMasterIdLst"], ["p:sldIdLst"], ["p:sldSz"], ["p:notesSz"], ["p:smartTags"], ["p:embeddedFontLst"], ["p:custShowLst"], ["p:photoAlbum"], ["p:custDataLst"], ["p:kinsoku"], ["p:defaultTextStyle"], ["p:modifyVerifier"], ["p:extLst"]],
  "p:sld": [["p:cSld"], ["p:clrMapOvr"], ["p:transition", "mc:AlternateContent"], ["p:timing"], ["p:extLst"]],
  "p:sldLayout": [["p:cSld"], ["p:clrMapOvr"], ["p:transition", "mc:AlternateContent"], ["p:timing"], ["p:hf"], ["p:extLst"]],
  "p:sldMaster": [["p:cSld"], ["p:clrMap"], ["p:sldLayoutIdLst"], ["p:transition", "mc:AlternateContent"], ["p:timing"], ["p:hf"], ["p:txStyles"], ["p:extLst"]],
  "p:cSld": [["p:bg"], ["p:spTree"], ["p:custDataLst"], ["p:controls"], ["p:extLst"]],
  "p:spTree": [["p:nvGrpSpPr"], ["p:grpSpPr"], ["p:sp", "p:grpSp", "p:graphicFrame", "p:cxnSp", "p:pic", "p:contentPart", "mc:AlternateContent"], ["p:extLst"]],
  "p:grpSp": [["p:nvGrpSpPr"], ["p:grpSpPr"], ["p:sp", "p:grpSp", "p:graphicFrame", "p:cxnSp", "p:pic", "p:contentPart", "mc:AlternateContent"], ["p:extLst"]],
  "p:sp": [["p:nvSpPr"], ["p:spPr"], ["p:style"], ["p:txBody"], ["p:extLst"]],
  "p:pic": [["p:nvPicPr"], ["p:blipFill"], ["p:spPr"], ["p:style"], ["p:extLst"]],
  "p:cxnSp": [["p:nvCxnSpPr"], ["p:spPr"], ["p:style"], ["p:extLst"]],
  "p:spPr": [["a:xfrm"], ["a:custGeom", "a:prstGeom"], ["a:noFill", "a:solidFill", "a:gradFill", "a:blipFill", "a:pattFill", "a:grpFill"], ["a:ln"], ["a:effectLst", "a:effectDag"], ["a:scene3d"], ["a:sp3d"], ["a:extLst"]],
  "p:blipFill": [["a:blip"], ["a:srcRect"], ["a:tile", "a:stretch"]],
  "p:txBody": [["a:bodyPr"], ["a:lstStyle"], ["a:p"]],
  "a:bodyPr": [["a:prstTxWarp"], ["a:noAutofit", "a:normAutofit", "a:spAutoFit"], ["a:scene3d"], ["a:sp3d"], ["a:flatTx"], ["a:extLst"]],
  "a:p": [["a:pPr"], ["a:r", "a:br", "a:fld"], ["a:endParaRPr"]],
  "a:pPr": [["a:lnSpc"], ["a:spcBef"], ["a:spcAft"], ["a:buClrTx", "a:buClr"], ["a:buSzTx", "a:buSzPct", "a:buSzPts"], ["a:buFontTx", "a:buFont"], ["a:buNone", "a:buAutoNum", "a:buChar", "a:buBlip"], ["a:tabLst"], ["a:defRPr"], ["a:extLst"]],
  "a:rPr": [["a:ln"], ["a:noFill", "a:solidFill", "a:gradFill", "a:blipFill", "a:pattFill", "a:grpFill"], ["a:effectLst", "a:effectDag"], ["a:highlight"], ["a:uLnTx", "a:uLn"], ["a:uFillTx", "a:uFill"], ["a:latin"], ["a:ea"], ["a:cs"], ["a:sym"], ["a:hlinkClick"], ["a:hlinkMouseOver"], ["a:rtl"], ["a:extLst"]],
  "a:ln": [["a:noFill", "a:solidFill", "a:gradFill", "a:pattFill"], ["a:prstDash", "a:custDash"], ["a:round", "a:bevel", "a:miter"], ["a:headEnd"], ["a:tailEnd"], ["a:extLst"]],
  "a:effectLst": [["a:blur"], ["a:fillOverlay"], ["a:glow"], ["a:innerShdw"], ["a:outerShdw"], ["a:prstShdw"], ["a:reflection"], ["a:softEdge"]],
  "a:theme": [["a:themeElements"], ["a:objectDefaults"], ["a:extraClrSchemeLst"], ["a:custClrLst"], ["a:extLst"]],
  "a:themeElements": [["a:clrScheme"], ["a:fontScheme"], ["a:fmtScheme"], ["a:extLst"]],
};
ORDER["a:endParaRPr"] = ORDER["a:defRPr"] = ORDER["a:rPr"];
// a table (plan step S13a): the presentation format's own, in a graphic frame
ORDER["p:graphicFrame"] = [["p:nvGraphicFramePr"], ["p:xfrm"], ["a:graphic"], ["p:extLst"]];
ORDER["a:tbl"] = [["a:tblPr"], ["a:tblGrid"], ["a:tr"]];
ORDER["a:tc"] = [["a:txBody"], ["a:tcPr"], ["a:extLst"]];
ORDER["a:txBody"] = ORDER["p:txBody"];
ORDER["a:tcPr"] = [["a:lnL"], ["a:lnR"], ["a:lnT"], ["a:lnB"], ["a:lnTlToBr"], ["a:lnBlToTr"], ["a:cell3D"], ["a:noFill", "a:solidFill", "a:gradFill", "a:blipFill", "a:pattFill", "a:grpFill"], ["a:headers"], ["a:extLst"]];
ORDER["a:lnL"] = ORDER["a:lnR"] = ORDER["a:lnT"] = ORDER["a:lnB"] = ORDER["a:ln"];
// a line that stays joined (plan step S6c): the presentation format's own connector, its start and its end naming a shape and one of its sites
ORDER["p:cNvCxnSpPr"] = [["a:cxnSpLocks"], ["a:stCxn"], ["a:endCxn"], ["a:extLst"]];
// what a click on a thing does (plan step S14c): the thing's own hyperlink in its non-visual properties; the slide's timing (its
// interactive sequences, then the shapes they build); an effect's parts in the order a presentation program reads them
ORDER["p:cNvPr"] = [["a:hlinkClick"], ["a:hlinkHover"], ["a:extLst"]];
ORDER["p:timing"] = [["p:tnLst"], ["p:bldLst"], ["p:extLst"]];
ORDER["p:seq"] = [["p:cTn"], ["p:prevCondLst"], ["p:nextCondLst"]];
ORDER["p:cTn"] = [["p:stCondLst"], ["p:endCondLst"], ["p:endSync"], ["p:iterate"], ["p:childTnLst"], ["p:subTnLst"]];
ORDER["p:cBhvr"] = [["p:cTn"], ["p:tgtEl"], ["p:attrNameLst"]];
ORDER["p:set"] = [["p:cBhvr"], ["p:to"]];
ORDER["p:animEffect"] = [["p:cBhvr"], ["p:progress"]];
// how many connection sites each form has: the canvas's own table (PORTAL.canvas.sites: each form's list, in the order a presentation
// file has them; round step R9), read once the canvas is loaded; a form it has no list for has the four of a rectangle
const SITES = new Proxy({}, { get: (t, k) => (globalThis.PORTAL && globalThis.PORTAL.canvas && typeof k === "string" ? globalThis.PORTAL.canvas.sites({ k: "shape", p: k, w: 2, h: 1 }).length : undefined) });
function within(el, parent, fn) { fn(el, parent); el.kids.forEach((k) => within(k, el, fn)); }
function ordered(el, where, fail) {
  walk(el, (e) => {
    const rule = ORDER[e.name]; if (!rule) return;
    let at = -1;
    e.kids.forEach((k) => {
      const i = rule.findIndex((g) => g.indexOf(k.name) >= 0); if (i < 0) return;      // what the portal never writes (a template's own extensions) is not judged
      if (i < at) fail(where + ": <" + k.name + "> stands after <" + rule[at][0] + "> in <" + e.name + ">");
      if (i > at) at = i; else if (i === at && rule[i].length === 1 && !/^(p:sp|a:p|a:r|a:pPr)$/.test(k.name) && ["p:spTree", "p:grpSp", "a:p", "p:txBody", "a:txBody", "a:tbl"].indexOf(e.name) < 0) fail(where + ": <" + k.name + "> twice in <" + e.name + ">");
    });
  });
}

// ---- the checks of a package (its parts by name) -> a list of what is wrong
export function check(parts, want) {
  const bad = [], fail = (s) => { if (bad.indexOf(s) < 0) bad.push(s); }, names = Object.keys(parts), text = (n) => Buffer.isBuffer(parts[n]) || parts[n] instanceof Uint8Array ? Buffer.from(parts[n]).toString("utf8") : String(parts[n]);
  const xml = {};
  names.filter((n) => /\.(xml|rels)$/.test(n)).forEach((n) => { try { xml[n] = parse(text(n), n); } catch (e) { fail(e.message); } });
  const ct = xml["[Content_Types].xml"]; if (!ct) { fail("no [Content_Types].xml"); return bad; }
  const defaults = {}, over = {};
  ct.kids.forEach((k) => { if (k.name === "Default") defaults[String(k.attrs.Extension).toLowerCase()] = k.attrs.ContentType; if (k.name === "Override") { const p = k.attrs.PartName.replace(/^\//, ""); if (over[p]) fail("an Override twice: " + p); over[p] = k.attrs.ContentType; } });
  Object.keys(over).forEach((p) => { if (!names.includes(p)) fail("an Override for a part that is not there: " + p); });
  names.forEach((n) => {
    if (n === "[Content_Types].xml" || /\/$/.test(n)) return;
    const ext = (n.split(".").pop() || "").toLowerCase();
    if (/^(ppt\/(slides|slideLayouts|slideMasters|theme|notesSlides|notesMasters)\/[^/]+\.xml|ppt\/(presentation|presProps|viewProps|tableStyles)\.xml|docProps\/[^/]+\.xml)$/.test(n) && !over[n]) fail("no Override for " + n);
    else if (!over[n] && !defaults[ext]) fail("no content type for " + n);
  });
  // relations: ids once each, every target there
  names.filter((n) => /\.rels$/.test(n)).forEach((n) => {
    const r = xml[n]; if (!r) return; const seen = {}, base = n.replace(/_rels\/[^/]*\.rels$/, ""), src = n.replace(/_rels\/([^/]+)\.rels$/, "$1");
    if (src !== n && !names.includes(src) && n !== "_rels/.rels") fail("relations of a part that is not there: " + n);
    r.kids.forEach((k) => {
      if (k.name !== "Relationship") return; const id = k.attrs.Id;
      if (seen[id]) fail(n + ": the rel id " + id + " twice"); seen[id] = 1;
      if (k.attrs.TargetMode === "External") return;
      const t = path.posix.normalize(k.attrs.Target.charAt(0) === "/" ? k.attrs.Target.slice(1) : path.posix.join(base, k.attrs.Target));
      if (!names.includes(t)) fail(n + ": " + id + " leads to " + t + ", which is not in the file");
    });
  });
  // every r:id a part uses is one of its relations
  names.filter((n) => /\.xml$/.test(n) && xml[n] && n !== "[Content_Types].xml").forEach((n) => {
    const rn = n.replace(/([^/]+)$/, "_rels/$1.rels"), r = xml[rn], ids = {};
    if (r) r.kids.forEach((k) => { ids[k.attrs.Id] = 1; });
    walk(xml[n], (e) => { Object.keys(e.attrs).forEach((a) => { if (/^r:(id|embed|link|pict)$/.test(a) && e.attrs[a] && !ids[e.attrs[a]]) fail(n + ": " + a + '="' + e.attrs[a] + '" is none of its relations'); }); });
  });
  // the presentation: masters and layouts above 2147483648 and each once, slides from 256, a notes size
  const pres = xml["ppt/presentation.xml"]; if (!pres) { fail("no ppt/presentation.xml"); return bad; }
  const big = {}, mark = (id, what) => { if (!(+id >= 2147483648)) fail(what + " id " + id + " is below 2147483648"); if (big[id]) fail("the id " + id + " stands twice among the masters and layouts"); big[id] = 1; };
  find(pres, "p:sldMasterId").forEach((e) => mark(e.attrs.id, "a master's"));
  names.filter((n) => /^ppt\/slideMasters\/[^/]+\.xml$/.test(n) && xml[n]).forEach((n) => {
    find(xml[n], "p:sldLayoutId").forEach((e) => mark(e.attrs.id, "a layout's"));
    if (!find(xml[n], "p:clrMap").length) fail(n + ": no colour map (p:clrMap)");
  });
  const sids = find(pres, "p:sldId").map((e) => e.attrs.id);
  sids.forEach((id, i) => { if (!(+id >= 256 && +id < 2147483648)) fail("a slide id out of range: " + id); if (sids.indexOf(id) !== i) fail("a slide id twice: " + id); });
  if (!find(pres, "p:notesSz").length) fail("no notes size (p:notesSz)");
  // a presentation's own sections (plan step NF4): where the file has a list of sections, every slide of it stands in exactly one, each named
  const secL = find(pres, "p14:section"), inSec = find(pres, "p14:sldId").map((e) => e.attrs.id);
  if (secL.length) {
    inSec.forEach((id, i) => { if (sids.indexOf(id) < 0) fail("a section names a slide the file does not hold: " + id); if (inSec.indexOf(id) !== i) fail("a slide in two sections: " + id); });
    sids.forEach((id) => { if (inSec.indexOf(id) < 0) fail("a slide in no section of the file's list of sections: " + id); });
    secL.forEach((e) => { if (!String(e.attrs.name || "").trim()) fail("a section with no name"); if (!/^\{[0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12}\}$/.test(String(e.attrs.id || ""))) fail("a section's id is no GUID: " + e.attrs.id); });
  }
  if (want != null && sids.length !== want) fail("the file holds " + sids.length + " slides, not " + want);
  // the theme: a presentation program's full set of formats
  names.filter((n) => /^ppt\/theme\/[^/]+\.xml$/.test(n) && xml[n]).forEach((n) => {
    const fs0 = find(xml[n], "a:fmtScheme")[0];
    if (!fs0) { fail(n + ": no a:fmtScheme"); return; }
    ["a:fillStyleLst", "a:lnStyleLst", "a:effectStyleLst", "a:bgFillStyleLst"].forEach((l) => { const e = fs0.kids.find((k) => k.name === l); if (!e || e.kids.length < 3) fail(n + ": " + l + " holds fewer than three"); });
  });
  // each slide, layout and master: shape ids once each and named; a text body with its properties; the order a presentation program reads
  names.filter((n) => /^ppt\/(slides|slideLayouts|slideMasters)\/[^/]+\.xml$/.test(n) && xml[n]).forEach((n) => {
    const seen = {};
    find(xml[n], "p:cNvPr").forEach((e) => { const id = e.attrs.id; if (!/^\d+$/.test(id || "")) fail(n + ": a shape id that is no number: " + id); else if (seen[id]) fail(n + ": the shape id " + id + " twice"); seen[id] = 1; if (e.attrs.name === undefined) fail(n + ": a shape without a name (id " + id + ")"); });
    find(xml[n], "p:txBody").forEach((t) => { if (!t.kids.length || t.kids[0].name !== "a:bodyPr") fail(n + ": a text body without its a:bodyPr first"); if (/^ppt\/slides\//.test(n) && (!t.kids[1] || t.kids[1].name !== "a:lstStyle")) fail(n + ": a text body without its a:lstStyle"); if (!t.kids.some((k) => k.name === "a:p")) fail(n + ": a text body with no paragraph"); });
    find(xml[n], "a:t").forEach((t) => { if (t.kids.length) fail(n + ": markup inside a:t"); });
    // a table (plan step S13a): every row as many cells as the grid has columns, each with its text body; a merged cell's span inside the
    // table, the cells under it marked (hMerge to its right, vMerge below it); its frame as wide as its columns and as high as its rows
    find(xml[n], "p:graphicFrame").forEach((g) => {
      const tb = find(g, "a:tbl")[0]; if (!tb) return;
      const cols = find(tb, "a:gridCol"), rows = tb.kids.filter((k) => k.name === "a:tr"), ext = find(g, "a:ext")[0], id = (find(g, "p:cNvPr")[0] || { attrs: {} }).attrs.id, at = n + ": the table " + id;
      if (!cols.length || !rows.length) { fail(at + " has no column or no row"); return; }
      if (g.kids.some((k) => k.name === "p:spPr") || !g.kids.some((k) => k.name === "p:xfrm")) fail(at + ": a graphic frame is placed by p:xfrm");
      const cells = rows.map((r) => r.kids.filter((k) => k.name === "a:tc"));
      cells.forEach((r, i) => { if (r.length !== cols.length) fail(at + ": row " + (i + 1) + " has " + r.length + " cells for " + cols.length + " columns"); r.forEach((c) => { if (!c.kids.length || c.kids[0].name !== "a:txBody") fail(at + ": a cell without its text body first"); }); });
      cells.forEach((r, ri) => r.forEach((c, ci) => {
        const gs = +(c.attrs.gridSpan || 1), rs = +(c.attrs.rowSpan || 1), cov = c.attrs.hMerge === "1" || c.attrs.vMerge === "1";
        if (cov && find(c, "a:t").length) fail(at + ": a cell under a merged cell holds words");
        if (cov) return;
        if (ci + gs > cols.length || ri + rs > rows.length) { fail(at + ": a merged cell reaches beyond the table"); return; }
        for (let i = ri; i < ri + rs; i++) for (let j = ci; j < ci + gs; j++) { if (i === ri && j === ci) continue; const x = (cells[i] || [])[j]; if (!x || (j > ci && x.attrs.hMerge !== "1") || (i > ri && x.attrs.vMerge !== "1")) fail(at + ": the cell at row " + (i + 1) + ", column " + (j + 1) + " lies under a merged cell and does not say so"); }
      }));
      cells.forEach((r, ri) => r.forEach((c, ci) => {                   // and no cell says it lies under one that is not there
        if (c.attrs.hMerge === "1" && !(ci > 0 && ((+(r[ci - 1].attrs.gridSpan || 1) > 1) || r[ci - 1].attrs.hMerge === "1"))) fail(at + ": a cell says hMerge with no merged cell on its left");
        if (c.attrs.vMerge === "1" && !(ri > 0 && ((+(cells[ri - 1][ci].attrs.rowSpan || 1) > 1) || cells[ri - 1][ci].attrs.vMerge === "1"))) fail(at + ": a cell says vMerge with no merged cell above it");
      }));
      const wsum = cols.reduce((a, c) => a + +c.attrs.w, 0), hsum = rows.reduce((a, r) => a + +r.attrs.h, 0);
      if (cols.some((c) => !(+c.attrs.w > 0)) || rows.some((r) => !(+r.attrs.h > 0))) fail(at + ": a column without a width or a row without a height");
      if (ext && (Math.abs(wsum - +ext.attrs.cx) > cols.length + 1 || Math.abs(hsum - +ext.attrs.cy) > rows.length + 1)) fail(at + ": its frame (" + ext.attrs.cx + " by " + ext.attrs.cy + ") is not its columns and rows together (" + wsum + " by " + hsum + ")");
    });
    // a line that stays joined (plan step S6c): its connections stand in the connector's own properties, each names a shape or a
    // picture of the same slide (never a table's frame, a group, a line or the connector itself) and one of the sites a presentation program
    // gives that shape (a preset's own; a free form's as it lists them)
    const things = {};
    walk(xml[n], (e) => { if (["p:sp", "p:pic", "p:graphicFrame", "p:grpSp", "p:cxnSp"].indexOf(e.name) < 0) return; const nv = e.kids.find((k) => /^p:nv\w+Pr$/.test(k.name)), c = nv && nv.kids.find((k) => k.name === "p:cNvPr"); if (c && c.attrs.id) things[c.attrs.id] = e; });
    within(xml[n], null, (e, up) => {
      if (e.name !== "a:stCxn" && e.name !== "a:endCxn") return;
      if (!up || up.name !== "p:cNvCxnSpPr") { fail(n + ": <" + e.name + "> stands in <" + (up ? up.name : "nothing") + ">, not in a connector's own properties"); return; }
      const t = things[e.attrs.id], idx = e.attrs.idx, own = Object.keys(things).find((k) => things[k].name === "p:cxnSp" && find(things[k], "p:cNvCxnSpPr")[0] === up);
      if (!t) { fail(n + ": a connector is joined to the shape " + e.attrs.id + ", which is not on the slide"); return; }
      if (e.attrs.id === own) { fail(n + ": the connector " + own + " is joined to itself"); return; }
      if (t.name !== "p:sp" && t.name !== "p:pic") { fail(n + ": a connector is joined to " + e.attrs.id + ", a <" + t.name + ">, which has no connection sites"); return; }
      if (!/^\d+$/.test(idx || "")) { fail(n + ": a connector joined to the shape " + e.attrs.id + " names no site (idx)"); return; }
      const pg = find(t, "a:prstGeom")[0], cg = find(t, "a:custGeom")[0], sites = cg ? find(cg, "a:cxn").length : pg ? SITES[pg.attrs.prst] : undefined;
      if (sites !== undefined && +idx >= sites) fail(n + ": a connector is joined to site " + idx + " of the shape " + e.attrs.id + ", which has " + sites);
    });
    // what a click does (plan step S14c): every shape an effect or a click names is a shape of the slide; a thing's hyperlink to a slide
    // of the file is a relation of the slide's own kind
    find(xml[n], "p:spTgt").forEach((e) => { if (!things[e.attrs.spid]) fail(n + ": an effect or a click names the shape " + e.attrs.spid + ", which is not on the slide"); });
    const rels = xml[n.replace(/([^/]+)$/, "_rels/$1.rels")], kinds = {};
    if (rels) rels.kids.forEach((k) => { if (k.name === "Relationship") kinds[k.attrs.Id] = k.attrs.Type || ""; });
    find(xml[n], "a:hlinkClick").forEach((e) => { if (e.attrs.action === "ppaction://hlinksldjump" && !/\/slide$/.test(kinds[e.attrs["r:id"]] || "")) fail(n + ": a hyperlink to a slide whose relation " + e.attrs["r:id"] + " is no slide's"); });
    ordered(xml[n], n, fail);
  });
  ["ppt/presentation.xml"].concat(names.filter((n) => /^ppt\/theme\/[^/]+\.xml$/.test(n))).forEach((n) => { if (xml[n]) ordered(xml[n], n, fail); });
  return bad;
}

// ---- LibreOffice: the file opens and gives one page a slide
export function render(file) {
  let soffice = ""; for (const p of ["/usr/bin/soffice", "/usr/local/bin/soffice", "/usr/bin/libreoffice", "/Applications/LibreOffice.app/Contents/MacOS/soffice"]) if (fs.existsSync(p)) { soffice = p; break; }
  if (!soffice) return null;
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "portal-deck-"));
  try {
    execFileSync(soffice, ["-env:UserInstallation=file://" + path.join(dir, "profile"), "--headless", "--convert-to", "pdf", "--outdir", dir, file], { stdio: "ignore", timeout: 240000 });
    const pdf = path.join(dir, path.basename(file).replace(/\.pptx$/i, ".pdf"));
    if (!fs.existsSync(pdf)) return 0;
    const t = fs.readFileSync(pdf, "latin1"), counts = [...t.matchAll(/\/Type\s*\/Pages\b[^>]*?\/Count\s+(\d+)/g)].map((m) => +m[1]);
    return counts.length ? Math.max(...counts) : (t.match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

// ---- a deck built in Node from the portal's own package, as present.js's export writes one --------------------------------
const PNG = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAQAAAACCAYAAAB/qH1jAAAAEUlEQVR4nGMQsdH4j4wZ0AUAvKYLuYEIuU8AAAAASUVORK5CYII=";
async function selfTest() {
  const failures = [], ok = (c, what, detail) => { console.log((c ? "  ok    " : "  FAIL  ") + what + (detail ? "  (" + String(detail).slice(0, 400) + ")" : "")); if (!c) failures.push(what); };
  globalThis.PORTAL = { theme: JSON.parse(fs.readFileSync(path.join(ROOT, "themes", "house.json"), "utf8")), company: { name: "A company of nobody's", product: "Nobody's portal", productShort: "NP", colours: { brand: "#2E7D9A", strong: "#1B5E78", ink: "#185369", deep: "#0E2A36" } } };
  for (const f of ["homeplan-written-figure-read.js", "homeplan-number-written-same.js", "homeplan.js"]) new Function("window", fs.readFileSync(path.join(ROOT, "templates", f), "utf8"))(globalThis);      // the one counting rule, which a figure that counts shares (plan step L1)
  new Function(fs.readFileSync(path.join(ROOT, "templates", "motion.js"), "utf8"))();        // the motion engine's rules: the file asks its twin
  new Function(fs.readFileSync(path.join(ROOT, "templates", "recipes.js"), "utf8"))();       // the recipes' rules (plan step L2): the file asks their twin
  new Function(fs.readFileSync(path.join(ROOT, "templates", "blocks.js"), "utf8"))();        // the living blocks' rules (plan step SH7: a shape that fills to a figure asks them)
  new Function(script("canvas-model-rounding.js"))(); new Function(script("cells-table-rules.js") + script("cells-app-alone.js") + script("canvas.js"))();
  new Function(fs.readFileSync(path.join(ROOT, "templates", "deckfile.js"), "utf8"))();
  new Function(fs.readFileSync(path.join(ROOT, "templates", "keeping-app-alone.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "icons-unpacking.js"), "utf8") + fs.readFileSync(path.join(ROOT, "templates", "icons.js"), "utf8"))();      // the one icon picker's shapes (step S11c), from the package's data
  { const it = fs.readFileSync(path.join(ROOT, "assets", "icons", "madav-icon-picker", "madav-icon-data.js"), "utf8"); globalThis.PORTAL.icons.take(JSON.parse(it.slice(it.indexOf("{"), it.lastIndexOf("}") + 1))); }
  const P = globalThis.PORTAL.deckfile, C = globalThis.PORTAL.canvas, files = { logo: PNG, logos: [PNG], spics: [PNG, PNG] };
  const J = (v) => JSON.stringify(v), pal0 = () => C.palette(globalThis.PORTAL.company.colours);
  ok(P && typeof P.pkg === "function" && typeof P.objects === "function" && typeof P.ids === "function", "templates/deckfile.js runs in Node and gives pkg, objects and ids");
  // one counter of ids: every call a new id, from 2
  const ctr = P.ids(); ok(ctr.next() === 2 && ctr.next() === 3 && P.ids(40).next() === 40, "ids: one counter a slide, from 2 unless told");
  const build = async (theme, ground, title, extra, opt) => {
    const K = await P.pkg({ theme, title, files, ground }), out = {}; let n = 0; const add = (x, rels) => { n++; out["ppt/slides/slide" + n + ".xml"] = x; out["ppt/slides/_rels/slide" + n + ".xml.rels"] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + rels + "</Relationships>"; };
    const sl = K.slides;
    add(sl.cover.xml.replace("@@TITLE@@", "A deck &amp; its title").replace("@@BYLINE@@", "Presented by: Someone   |   9 December 2026"), sl.cover.rels);
    // a content slide: the theme's Main around a page (its decoration from 2, then the title, the subtitle, the number)
    const F = C.frameOf(theme), deco = await P.objects((F.plan || {}).objs || [], { theme, files, name: "deco" }), media = {};
    deco.media.forEach((m) => { media["ppt/media/" + m.name] = Buffer.from(m.bytes); });
    for (let i = 0; i < 2; i++) {
      const c = P.ids(deco.next), t = '<p:sp><p:nvSpPr><p:cNvPr id="' + c.next() + '" name="Title"/><p:cNvSpPr><a:spLocks noGrp="1"/></p:cNvSpPr><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr><p:spPr><a:xfrm><a:off x="457200" y="411480"/><a:ext cx="8229600" cy="338328"/></a:xfrm></p:spPr><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:rPr lang="en-US" sz="2400" dirty="0"/><a:t>Page ' + (i + 1) + "</a:t></a:r></a:p></p:txBody></p:sp>";
      const page = await P.objects(extra && i === 0 ? extra : [{ id: "o0000aa1", k: "text", x: 0.5, y: 1.3, w: 9, h: 3.7, paras: [{ t: "A page's words", r: "h" }, { t: "A point" , r: "b" }, { t: "Another", r: "b", lv: 1 }] }], Object.assign({ theme, ids: c, name: "page" + i }, extra && i === 0 ? opt || {} : {}));
      page.media.forEach((m) => { media["ppt/media/" + m.name] = Buffer.from(m.bytes); });      // a page's own pictures (a picture a line is joined to, step S6c)
      add(sl.content.xml.replace("@@SHAPES@@", deco.xml + t + page.xml).replace("</p:sld>", (page.timing || "") + "</p:sld>"), sl.content.rels + deco.rels + page.rels);      // what a click does (step S14c): its timing after the slide's colours
      if (i === 0) build.last = page;
    }
    add(sl.closing.xml, sl.closing.rels);
    let ids = "", rels = "", types = "";
    for (let k = 1; k <= n; k++) { ids += '<p:sldId id="' + (255 + k) + '" r:id="rIdSlide' + k + '"/>'; rels += '<Relationship Id="rIdSlide' + k + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide' + k + '.xml"/>'; types += '<Override PartName="/ppt/slides/slide' + k + '.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>'; }
    Object.keys(K.parts).forEach((p) => { const v = K.parts[p]; out[p] = typeof v === "string" ? v.replace("@@SLIDE_IDS@@", ids).replace("@@SLIDE_RELS@@", rels).replace("@@SLIDE_TYPES@@", types) : Buffer.from(v); });
    Object.assign(out, media);
    return { parts: out, n, K, deco };
  };
  // 1. the house's own slides
  const H = await build(null, null, "A deck & its title");
  let bad = check(H.parts, 4);
  ok(!bad.length, "the house's own deck: every part has its type, every rel its part, every id once, the order a presentation program reads", bad.join(" | "));
  const cov = H.parts["ppt/slides/slide1.xml"], clo = H.parts["ppt/slides/slide4.xml"], pres = H.parts["ppt/presentation.xml"], theme1 = H.parts["ppt/theme/theme1.xml"];
  ok(/A deck &amp; its title/.test(cov) && /Presented by: Someone/.test(cov) && /<p:bg><p:bgPr><a:solidFill><a:srgbClr val="0E2A36"\/>/.test(cov) && !/prst="ellipse"/.test(cov) && !/<p:pic>/.test(cov),
    "the cover is the house's own, as the file's own shapes: the deck's title and the presenter's line where the roles stand, the deep ground, plain (no ovals since step N12); its logo box has no file of its own and writes nothing (no company's logo stands in by itself: round step R1)");
  ok(/>Thank you</.test(clo) && /<p:bg>/.test(clo) && !/@@/.test(clo), "the closing slide is the house's own: \"Thank you\" on the deep ground");
  // a ground's own gradient (observation 471): the slide's own background, a real gradient fill, never a picture
  {
    const HG = JSON.parse(JSON.stringify(C.house())); HG.main.ground = { c: "deep", pic: { g: { a: 45, s: [{ p: 0, c: "deep" }, { p: 40, c: "#112233", a: 50 }, { p: 100, c: "brand" }] } } }; HG.cover.ground = { c: "white", pic: { g: { k: "rad", s: [{ p: 0, c: "white" }, { p: 100, c: "brand" }] } } };
    const G = await build(C.clean(HG, "theme"), null, "A deck"), gbad = check(G.parts, 4), bgOf = (x) => (x.match(/<p:bg>[\s\S]*?<\/p:bg>/) || [""])[0], gm = bgOf(G.parts["ppt/slides/slide2.xml"]), gc = bgOf(G.parts["ppt/slides/slide1.xml"]), DF = globalThis.PORTAL.deckfile;
    ok(!gbad.length && /^<p:bg><p:bgPr><a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0"><a:srgbClr val="[0-9A-F]{6}"\/><\/a:gs><a:gs pos="40000"><a:srgbClr val="112233"><a:alpha val="50000"\/><\/a:srgbClr><\/a:gs><a:gs pos="100000">/.test(gm) && /<a:lin ang="2700000" scaled="0"\/><\/a:gradFill><a:effectLst\/><\/p:bgPr><\/p:bg>$/.test(gm) && !/blipFill|<p:pic>/.test(gm)
      && /<a:gs pos="0"><a:srgbClr val="FFFFFF"\/>/.test(gc) && /<a:path path="circle"><a:fillToRect l="50000" t="50000" r="50000" b="50000"\/><\/a:path>/.test(gc) && !/blipFill/.test(gc)
      && /<a:lin ang="5400000"/.test(DF.groundGrad({ s: [{ p: 0, c: "#000000" }, { p: 100, c: "#FFFFFF" }] })) && DF.groundGrad({ s: [{ p: 0, c: "#000000" }] }) === "" && DF.groundGrad({ s: [{ p: 0, c: "nope" }, { p: 100, c: "#FFFFFF" }] }) === "",
      "a ground's gradient is the slide's own background, a real gradient fill: its stops in their places with their transparency, linear at its angle (downwards where none is said) or radial from the middle, never a picture; the deck is still what a presentation program reads", gbad.join(" | ") + " " + gm.slice(0, 400) + " " + gc.slice(0, 300));
  }
  ok(/<p:sldSz cx="9144000" cy="5143500"\/>/.test(pres) && /<p:notesSz cx="6858000" cy="9144000"\/>/.test(pres) && /<p:sldMasterId id="2147483648"/.test(pres), "the presentation: 16:9 at 10 by 5.625 inches, a notes size, the master at 2147483648");
  const pal = C.palette(globalThis.PORTAL.company.colours), hex = (k) => pal[k].slice(1).toUpperCase(), fonts = globalThis.PORTAL.theme.fonts;
  ok(theme1.indexOf('<a:accent1><a:srgbClr val="' + hex("brand") + '"/>') > 0 && theme1.indexOf('<a:accent2><a:srgbClr val="' + hex("strong") + '"/>') > 0 && theme1.indexOf('<a:dk1><a:srgbClr val="' + hex("dark") + '"/>') > 0 &&
    theme1.indexOf('<a:majorFont><a:latin typeface="' + fonts.title.family + '"/>') > 0 && theme1.indexOf('<a:minorFont><a:latin typeface="' + fonts.reading.family + '"/>') > 0,
    "the theme: its colours are the design theme's shades and the house face's, its typefaces the house theme's (read, never typed)");
  ok(/type="titleOnly"/.test(H.parts["ppt/slideLayouts/slideLayout1.xml"]) && /<p:ph type="title"\/>/.test(H.parts["ppt/slideLayouts/slideLayout1.xml"]) && /type="blank"/.test(H.parts["ppt/slideLayouts/slideLayout2.xml"]), "two layouts: \"Main\" with the title's placeholder, and \"Blank\"");
  const s2 = H.parts["ppt/slides/slide2.xml"], ids2 = [...s2.matchAll(/<p:cNvPr id="(\d+)"/g)].map((m) => +m[1]).filter((v) => v > 1);
  ok(ids2[0] === 2 && new Set(ids2).size === ids2.length && /<p:ph type="title"\/>/.test(s2), "a content slide: the theme's decoration from id 2, then the page's shapes on the same counter", ids2.join(","));
  // 2. a theme with every kind on its canvases (tools/check-canvas.mjs, `good`) and a dark ground
  const good = (await import(new URL("./check-canvas.mjs", import.meta.url))).good, T = C.clean(good(), "theme");
  const words = [{ t: "A heading", r: "h" }, { t: "A point", r: "b" }, { t: "A step", r: "n" }, { t: "Another", r: "n" }, { t: "42", r: "v" }];
  const all = await P.objects(T.main.objs.concat([{ id: "o0000ee1", k: "text", x: 1, y: 1, w: 4, h: 2, paras: words, g: 7 }, { id: "o0000ee2", k: "shape", p: "star5", x: 6, y: 1, w: 1, h: 1, f: { fill: "brand" }, g: 7 }]), { theme: T, files, name: "main" });
  ok(all.left.length === 0, "a canvas's objects: every kind of a theme's canvases is written", all.left.join());
  const x = all.xml;
  ok(/<p:grpSp>/.test(x) && /prst="star5"/.test(x) && /prst="roundRect"/.test(x) && /<p:cxnSp>/.test(x) && /<a:headEnd type="oval"\/><a:tailEnd type="triangle"\/>/.test(x) && /<a:custGeom>/.test(x) && /<a:srcRect l="10000" t="0" r="20000" b="5000"\/>/.test(x) &&
    /<a:alphaModFix amt="80000"\/>/.test(x) && /<a:gradFill/.test(x) && /<a:buChar char="•"\/>/.test(x) && /<a:buAutoNum type="arabicPeriod"\/>/.test(x) && /<a:outerShdw/.test(x) && /<a:softEdge/.test(x) && />A Heading</.test(x),
    "every format is the presentation format's own: a group, presets, a line with its heads, an icon as a free form, a picture cut and see-through, a gradient, bullets and numbers, shadows and soft edges, words in title case");
  { const at = x.indexOf('descr="Lightbulb"'), sp = at > 0 ? x.slice(at, x.indexOf("</p:sp>", at)) : "", n = (sp.match(/<a:path /g) || []).length;
    ok(at > 0 && n === 3 && /<a:ln w="34290" cap="rnd">/.test(sp) && /<a:noFill\/>/.test(sp) && !/animat/i.test(sp),
      "an icon of the one picker (step S11c) is one editable freeform of its package's shapes (a lightbulb: three), at its weight (2.25 on a 0.4-inch icon: a line of 34290 EMU) and colour, standing still", sp.slice(0, 300)); }
  ok(!/hidden|o0000bbe/.test(x) && (x.match(/<p:cNvPr id="/g) || []).length === new Set([...x.matchAll(/<p:cNvPr id="(\d+)"/g)].map((m) => m[1])).size, "an object switched off is not written; ids once each");
  const dark = await P.objects([{ id: "o0000dd1", k: "text", x: 1, y: 1, w: 4, h: 1, paras: [{ t: "On the dark" }], f: { c: "deep" } }, { id: "o0000dd2", k: "text", x: 1, y: 2, w: 4, h: 1, paras: [{ t: "Can be read" }], f: { c: "#9AD9F0" } }], { theme: T, ground: "#0E2A36" });
  const said = (w) => { const a = dark.xml.indexOf(">" + w + "<"), s = dark.xml.lastIndexOf("<a:solidFill>", a); return (/val="([0-9A-F]{6})"/.exec(dark.xml.slice(s, a)) || [])[1]; };
  ok(said("On the dark") === "FFFFFF" && said("Can be read") === "9AD9F0", "on a dark ground a word that could not be read is white; one that can keeps its colour", said("On the dark") + " " + said("Can be read"));
  const D = await build(T, { a: "#0B1220", b: "#182744" }, "Every kind");
  bad = check(D.parts, 4);
  ok(!bad.length, "a theme with every kind and a dark ground: the deck is whole as a presentation program wants it", bad.join(" | "));
  ok(/<a:gradFill/.test(D.parts["ppt/slides/slide4.xml"]), "a closing slide with no picture of its own takes the deck's dark ground");
  // 2b. a slide of one's own (plan step S10b): its title the layout's title placeholder, its page number the presentation format's own field with its words,
  //     a note under a thing a line of small words, a live chart drawn by the caller (`drawn`) in its place, one it could not draw said
  const own = await P.objects([{ id: "title", k: "title", x: 0.5, y: 0.45, w: 9, h: 0.37, t: "A slide of one's own" }, { id: "num", k: "num", x: 0.5, y: 5.23, w: 1, h: 0.2, reads: "nof", start: 3 },
    { id: "o0000ff1", k: "text", x: 0.5, y: 1.3, w: 4, h: 1, paras: [{ t: "Its words" }], memo: "A note under it" }, { id: "o0000ff2", k: "chart", x: 5, y: 1.3, w: 4, h: 1.5, from: "people", std: "pe-drawn" },
    { id: "o0000ff3", k: "chart", x: 5, y: 3, w: 4, h: 2, from: "chargeback", std: "cb-trend" }],
    { theme: T, files, name: "own1", ph: { title: 'type="title"' }, num: { page: 2, pages: 6 }, drawn: (q, ids) => q.std === "pe-drawn" ? { xml: '<p:sp><p:nvSpPr><p:cNvPr id="' + ids.next() + '" name="Column"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:t>Drawn chart</a:t></a:r></a:p></p:txBody></p:sp>', rels: "" } : null });
  const ox = own.xml, tph = (/<p:sp>(?:(?!<\/p:sp>)[\s\S])*?<p:ph type="title"\/>[\s\S]*?<\/p:sp>/.exec(ox) || [""])[0];
  ok(/A slide of one's own|A slide of one&#39;s own/.test(tph) && /<a:spLocks noGrp="1"\/>/.test(tph) && !/txBox="1"/.test(tph) && /name="Page number \d+"[\s\S]*?<a:fld [^>]*type="slidenum">[\s\S]*?<a:t>4<\/a:t><\/a:fld><a:r>[\s\S]*?<a:t> of 8<\/a:t>/.test(ox)
    && />A note under it</.test(ox) && />Drawn chart</.test(ox) && own.left.join() === "chart" && ox.indexOf("Its words") < ox.indexOf("A note under it") && ox.indexOf("A note under it") < ox.indexOf("Drawn chart"),
    "a slide of one's own (step S10b): its title the layout's title placeholder, its number the presentation format's own field reading \"4 of 8\" from where it starts, a note under its thing, a chart drawn by the caller in its place, a chart it could not draw said", own.left.join() + " | " + tph.slice(0, 160));
  // 2b''. the footer (step PS1): the day it is shown is the format's own date field, a day typed is plain words, and a slide that switched it off has none
  ["figs-dates-clock.js", "figs.js"].forEach((f) => new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", f), "utf8"))(globalThis, globalThis));      // the one writer of a day
  const foot = async (ft, more) => (await P.objects([Object.assign({ id: "ofooter1", k: "text", ft, x: 1.3, y: 5.23, w: 6, h: 0.2, paras: [{ t: "Board meeting" }], f: { pt: 9, c: "grey", an: "m", pad: 0 } }, more)], { theme: T, files, name: "foot" })).xml, f0 = await foot(undefined, { ft: "day" }), f1 = await foot("2026-03-05"), f2 = await foot("none"), f3 = await foot("day", { hide: 1 });
  ok(/Board meeting[\s\S]*<a:fld id="\{[0-9A-F-]{36}\}" type="datetime3">[\s\S]*?<a:t>\d{1,2} \S+ \d{4}<\/a:t><\/a:fld>/.test(f0) && !/<a:fld/.test(f1) && /5 March 2026/.test(f1) && !/<a:fld/.test(f2) && />Board meeting</.test(f2) && !/Board meeting/.test(f3),
    "a footer (step PS1): the day it is shown is the presentation format's own date field, a day typed stands as typed, none has none; switched off it is not written", [f0, f1, f2].map((x) => (x.match(/<a:t>[^<]*<\/a:t>/g) || []).join("")).join(" | "));
  // 2b'. step N13: a logo box of a slide with its own file is that file's picture (the theme's file by its place where the slide has
  //     none), fitted in its box; a live object is the still picture of its first frame at its place and size, or said where no
  //     still can be made
  const n13 = await P.objects([{ id: "o0000lg1", k: "logo", x: 8, y: 0.3, w: 1.2, h: 0.4, lg: -1, src: PNG }, { id: "o0000lg2", k: "logo", x: 8, y: 1, w: 1.2, h: 0.4, lg: 0 }, { id: "o0000lg3", k: "logo", x: 8, y: 2, w: 1.2, h: 0.4, lg: -1 },
    { id: "o0000hx1", k: "html", x: 1, y: 1, w: 4, h: 2, src: "<div>live</div>", nm: "pulse.html" }], { theme: T, files: { logos: [PNG] }, name: "n13", still: (q) => q.k === "html" ? PNG : "" });
  const n13b = await P.objects([{ id: "o0000hx2", k: "html", x: 1, y: 1, w: 4, h: 2, src: "<div>live</div>" }], { theme: T, files, name: "n13b" });
  ok((n13.xml.match(/<p:pic>/g) || []).length === 3 && !n13.left.length && /descr="pulse\.html"|name="[^"]*"[^>]*>/.test(n13.xml) && !/&lt;div|<div/.test(n13.xml) && n13.media.length >= 1 && n13b.xml.indexOf("<p:pic>") < 0 && n13b.left.join() === "html",
    "N13: on a slide a logo box with its own file and one with the theme's are pictures, one with neither is not drawn; a live object is a still picture at its place, never its text; where no still can be made it is said left out", n13.left.join() + " | " + n13b.left.join() + " | " + (n13.xml.match(/<p:pic>/g) || []).length);
  // 2c. a table of a slide (plan step S13a; the owner's observation 12): the presentation format's own table in a graphic frame. Its columns at the
  //     widths the slide draws, its rows at the heights the caller measured (else the one it keeps, else a line of its words), a merged
  //     cell as gridSpan and rowSpan with the cells under it marked, its header row as firstRow, a figure standing right with its
  //     column's heading, a heading cell in the stronger weight, a line break kept, its lines and its tint as the slide shows them; it
  //     never stands inside a group; the deck with it is whole as a presentation program wants it and LibreOffice opens it
  const tbl = { id: "o0000tb1", k: "table", x: 0.5, y: 1.3, w: 9, h: 2.4, head: 1, band: 1, g: 4, cw: [0, 0, 0.9, 1.1, 1.1], rh: [0, 0.5, 0, 0], memo: "Figures of this year", rows: [
    [{ t: "Project" }, { t: "Centre" }, { t: "People" }, { t: "Started & ended", cs: 2 }, { t: "" }],
    [{ t: "Orchard", rs: 2 }, { t: "SAP" }, { t: "15", r: "v" }, { t: "Jan 2026" }, { t: "Jul 2028" }],
    [{ t: "" }, { t: "Two lines\nin a cell" }, { t: "14", r: "v" }, { t: "Oct 2026", runs: [{ t: "Oct", b: 1 }, { t: " 2026" }] }, { t: "Apr 2027" }],
    [{ t: "Both", cs: 2, rs: 1 }, { t: "" }, { t: "29", r: "v" }, { t: "<all>" }, { t: "" }]] };
  const tbo = await P.objects([{ id: "o0000tb0", k: "shape", p: "rect", x: 0.5, y: 4.2, w: 1, h: 0.5, g: 4, f: { fill: "brand" } }, tbl, { id: "o0000tb2", k: "shape", p: "ellipse", x: 2, y: 4.2, w: 1, h: 0.5, g: 4, f: { fill: "strong" } }],
    { theme: T, files, name: "tb", rows: (q) => [0.3, 0.5, 0.62, 0.3] });
  const tx = tbo.xml, gf = (/<p:graphicFrame>[\s\S]*?<\/p:graphicFrame>/.exec(tx) || [""])[0], gcs = [...gf.matchAll(/<a:gridCol w="(\d+)"\/>/g)].map((m) => +m[1]), trs = [...gf.matchAll(/<a:tr h="(\d+)">/g)].map((m) => +m[1]);
  const tcs = [...gf.matchAll(/<a:tc\b([^>]*)>/g)].map((m) => m[1].trim());
  ok(tbo.left.length === 0 && gf && !/<p:grpSp>(?:(?!<\/p:grpSp>)[\s\S])*<p:graphicFrame>/.test(tx) && /uri="http:\/\/schemas.openxmlformats.org\/drawingml\/2006\/table"/.test(gf) && /<a:tblPr firstRow="1" bandRow="1"\/>/.test(gf) && /<a:graphicFrameLocks noGrp="1"\/>/.test(gf),
    "a table of a slide is the presentation format's own table in a graphic frame (step S13a), its header row said as firstRow; it stands by itself, never inside a group, and nothing of it is left out", tbo.left.join() + " " + gf.slice(0, 200));
  ok(J(gcs) === J([2.95, 2.95, 0.9, 1.1, 1.1].map((v) => Math.round(v * 914400))) && J(trs) === J([0.3, 0.5, 0.62, 0.3].map((v) => Math.round(v * 914400))) && new RegExp('<p:xfrm><a:off x="457200" y="1188720"/><a:ext cx="8229600" cy="' + Math.round(1.72 * 914400) + '"/></p:xfrm>').test(gf),
    "its columns at the widths the slide draws (two share what the three with a width leave), its rows at the heights the caller measured, its frame as wide and as high as they are together", J([gcs, trs]));
  ok(tcs.length === 20 && tcs[3] === 'gridSpan="2"' && tcs[4] === 'hMerge="1"' && tcs[5] === 'rowSpan="2"' && tcs[10] === 'vMerge="1"' && tcs[15] === 'gridSpan="2"' && tcs[16] === 'hMerge="1"' && tcs.filter((t) => t).length === 6,
    "a merged cell says how many columns and rows it spans (gridSpan, rowSpan), and each cell under it says so (hMerge, vMerge): every row keeps as many cells as the table has columns", J(tcs));
  const cellOf = (w) => { const a = gf.indexOf(">" + w + "<"), s0 = gf.lastIndexOf("<a:tc", a), e0 = gf.indexOf("</a:tc>", a); return a < 0 ? "" : gf.slice(s0, e0); };
  ok(/algn="r"/.test(cellOf("15")) && /algn="r"/.test(cellOf("People")) && /algn="l"/.test(cellOf("SAP")) && / b="1"/.test(cellOf("Project")) && / b="0"/.test(cellOf("SAP")) && /<a:r>.*? b="1".*?<a:t>Oct<\/a:t><\/a:r><a:r>.*? b="0".*?<a:t> 2026<\/a:t>/.test(cellOf("Oct"))
    && /<a:t>Two lines<\/a:t><\/a:r><a:br>/.test(gf) && />&lt;all&gt;</.test(gf) && /anchor="ctr"/.test(cellOf("SAP")) && /marL="73152" marR="73152" marT="45720" marB="45720"/.test(cellOf("SAP")),
    "a cell's words as the slide shows them: a figure stands right with its column's heading, a heading cell in the stronger weight, words formatted one by one, a line break kept, markup as letters, the cell's padding as its margins, in the middle of its height");
  const greyHex = pal0(T).grey.slice(1).toUpperCase(), accHex = pal0(T).brand.slice(1).toUpperCase();
  const hair = (tag) => new RegExp("<a:" + tag + ' w="7144"[^>]*><a:solidFill><a:srgbClr val="' + greyHex + '"><a:alpha val="35000"/>');
  ok(new RegExp('<a:lnB w="10716"[^>]*><a:solidFill><a:srgbClr val="' + accHex + '"/>').test(cellOf("Project")) && hair("lnB").test(cellOf("SAP"))
    && new RegExp('<a:lnT w="10716"[^>]*><a:solidFill><a:srgbClr val="' + accHex + '"/>').test(cellOf("SAP")) && /<a:lnB w="0"><a:noFill\/><\/a:lnB>/.test(cellOf("Orchard"))
    && new RegExp('<a:solidFill><a:srgbClr val="' + greyHex + '"><a:alpha val="8000"/></a:srgbClr></a:solidFill></a:tcPr>').test(cellOf("15")) && /<a:noFill\/><\/a:tcPr>/.test(cellOf("14")),
    "its lines and its tint as the slide shows them: the theme's line under the header row, a hairline under every other row (none inside a merged cell), a banded row's tint", cellOf("SAP").slice(-700));
  // the dividers show (plan step S13b; the owner's observation 30a): a table with no style has a thin line between its columns as
  // between its rows, and round it; none runs through a merged cell
  ok(hair("lnL").test(cellOf("SAP")) && hair("lnR").test(cellOf("SAP")) && hair("lnL").test(cellOf("Project")) && hair("lnT").test(cellOf("Project")) && hair("lnR").test(cellOf("Jul 2028")) && hair("lnB").test(cellOf("&lt;all&gt;"))
    && /<a:lnR w="0"><a:noFill\/><\/a:lnR>/.test(cellOf("Started &amp; ended")) && /<a:tc hMerge="1">(?:(?!<\/a:tc>)[\s\S])*<a:lnL w="0"><a:noFill\/><\/a:lnL>/.test(gf),
    "the dividers show (step S13b): a table with no style has a hairline between its columns as between its rows and round it, none through a merged cell", cellOf("Project").slice(-700));
  // 2c'. a table's look (plan step S13b; decision 486): written as the cells' own properties, never a named table style. A style of the
  //      gallery with its switches (a header row filled in the strong shade with white words, a total row, a first column, banded rows),
  //      a cell's own fill running down to a second colour, its own words (family, size, italic, a colour, capitals), its alignment across
  //      and up and down, its line spacing, an edge set by hand (a dashed line two points wide, an edge taken off); the switches go along
  //      as the table's own; rounded corners and a shadow have no twin in the file
  const tbs = { id: "o0000ts1", k: "table", x: 0.5, y: 1.3, w: 6, h: 1.6, st: "accent", head: 1, total: 1, band: 1, fcol: 1, lcol: 1, bcol: 1, f: { r: 12, fx: [{ t: "drop", x: 0, y: 3, b: 6, c: "dark", a: 30 }] }, rows: [
    [{ t: "Region" }, { t: "Plan" }, { t: "Done" }],
    [{ t: "North", f: { fill: "#FFE08A", fill2: "white", c: "#7A1F1F", i: 1, font: "Georgia", pt: 14, case: "upper", al: "center", an: "b", lh: 1.5 }, bd: { r: { c: "#AA3300", w: 2, d: "dash" }, b: 0 } }, { t: "12", r: "v" }, { t: "9", r: "v" }],
    [{ t: "South" }, { t: "8", r: "v" }, { t: "8", r: "v", f: { al: "left", an: "t", b: 1, u: 1, s: 1, hl: "#FFFF00" } }],
    [{ t: "All" }, { t: "20", r: "v" }, { t: "17", r: "v" }]] };
  const tso = await P.objects([tbs], { theme: T, files, name: "ts", rows: () => [0.3, 0.5, 0.3, 0.3] }), sg = (/<p:graphicFrame>[\s\S]*?<\/p:graphicFrame>/.exec(tso.xml) || [""])[0];
  const sCell = (w) => { const a = sg.indexOf(">" + w + "<"), s0 = sg.lastIndexOf("<a:tc", a), e0 = sg.indexOf("</a:tc>", a); return a < 0 ? "" : sg.slice(s0, e0); };
  const strongHex = pal0(T).strong.slice(1).toUpperCase(), brandHex = pal0(T).brand.slice(1).toUpperCase(), darkHex = pal0(T).dark.slice(1).toUpperCase();
  ok(/<a:tblPr firstRow="1" firstCol="1" lastRow="1" lastCol="1" bandRow="1" bandCol="1"\/>/.test(sg) && !/tableStyleId/.test(sg) && !/outerShdw|roundRect/.test(sg) && tso.left.length === 0,
    "a table's look (step S13b): its switches go along as the table's own (firstRow, firstCol, lastRow, lastCol, bandRow, bandCol); no named table style; its rounded corners and its shadow have no twin in the file", sg.slice(0, 400));
  ok(new RegExp('<a:solidFill><a:srgbClr val="' + strongHex + '"/></a:solidFill></a:tcPr>').test(sCell("Region")) && / b="1"[^>]*><a:solidFill><a:srgbClr val="FFFFFF"\/>/.test(sCell("Region"))
    && new RegExp('<a:solidFill><a:srgbClr val="' + brandHex + '"><a:alpha val="10000"/></a:srgbClr></a:solidFill></a:tcPr>').test(sCell("12")) && /<a:noFill\/><\/a:tcPr>/.test(sCell("South")) && new RegExp('<a:srgbClr val="' + brandHex + '"><a:alpha val="10000"/></a:srgbClr></a:solidFill></a:tcPr>').test(sCell("8")) && / b="1"/.test(sCell("South")) && / b="1"/.test(sCell("All")) && / b="1"/.test(sCell("17")) && / b="0"/.test(sCell("12"))
    && new RegExp('<a:lnT w="10716"[^>]*><a:solidFill><a:srgbClr val="' + strongHex + '"/>').test(sCell("All")) && /<a:lnL w="0"><a:noFill\/>/.test(sCell("20")),
    "the style's own: a header row filled in the theme's strong shade with white bold words, a banded row's and a banded column's tint in the brand colour (a cell in neither has no fill), the total row, the first and the last column in the stronger weight, the style's line over the total row, no line between columns", sCell("Region").slice(-500));
  const north = sCell("NORTH") || sCell("North");
  ok(/<a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0"><a:srgbClr val="FFE08A"\/><\/a:gs><a:gs pos="100000"><a:srgbClr val="FFFFFF"\/><\/a:gs><\/a:gsLst><a:lin ang="5400000" scaled="0"\/><\/a:gradFill><\/a:tcPr>/.test(north)
    && /<a:pPr algn="ctr"><a:lnSpc><a:spcPct val="125000"\/><\/a:lnSpc><\/a:pPr>/.test(north) && /anchor="b"/.test(north) && / sz="1400"[^>]* i="1"[^>]* cap="all"/.test(north) && /<a:srgbClr val="7A1F1F"\/>/.test(north) && /typeface="Georgia"/.test(north)
    && /<a:lnR w="25400"[^>]*><a:solidFill><a:srgbClr val="AA3300"\/><\/a:solidFill><a:prstDash val="dash"\/>/.test(north) && /<a:lnB w="0"><a:noFill\/><\/a:lnB>/.test(north) && /<a:lnL w="25400"[^>]*><a:solidFill><a:srgbClr val="AA3300"\/>/.test(sCell("12")) && /<a:lnT w="0"><a:noFill\/><\/a:lnT>/.test(sCell("South")),
    "a cell's own look as its properties: a fill running down to a second colour, its alignment across and up and down, its line spacing, its words' family, size, italic, colour and capitals; an edge set by hand (a dashed line of two points, shared with the cell beside it) and an edge taken off (the cell under it has none either)", north.slice(0, 900));
  const s88 = sg.slice(sg.lastIndexOf("<a:tc", sg.lastIndexOf(">8<")), sg.indexOf("</a:tc>", sg.lastIndexOf(">8<")));
  ok(/<a:pPr algn="l"\/>/.test(s88) && /anchor="t"/.test(s88) && / b="1"[^>]* u="sng"[^>]* strike="sngStrike"/.test(s88) && /<a:highlight><a:srgbClr val="FFFF00"\/><\/a:highlight>/.test(s88) && new RegExp('<a:srgbClr val="' + darkHex + '"/>').test(s88),
    "a figure set left and to the top by hand, bold, underlined and struck through, highlighted, in the theme's text colour", s88.slice(0, 600));
  const TS = await build(T, null, "A table with a look", [tbs], { rows: () => [0.3, 0.5, 0.3, 0.3] });
  bad = check(TS.parts, 4);
  ok(!bad.length && /<a:gradFill/.test(TS.parts["ppt/slides/slide2.xml"]), "a deck with a styled table: whole as a presentation program wants it (each cell's lines before its fill, a paragraph's spacing in its place)", bad.join(" | "));
  // 2c''. a table's cells and the extras from a spreadsheet (plan step S13c): a cell is written as it shows (a figure by its format, a
  //      total worked out in the total row, as plain words); a column's colour scale is its cells' fills, its data bars are left out
  //      (no twin); the cells' margins are the table's own; words turned are the presentation format's own (`vert`); a list in a cell is one
  //      paragraph a line with the presentation format's own bullets or numbers; words a table shrank to fit are written at the size they were drawn
  const sign0 = globalThis.PORTAL.sign; globalThis.PORTAL.sign = () => "¤";      // the app's one rule gives the currency's sign: a stand-in here
  const tbx = { id: "o0000tx1", k: "table", x: 0.5, y: 1.3, w: 6, h: 1.6, head: 1, total: 1, fit: "shrink", cpad: [0.03, 0.12, 0.03, 0.12], cv: [{ c: 1, k: "scale" }, { c: 2, k: "bars", col: "#1F6FEB" }], rows: [
    [{ t: "Line" }, { t: "Cost", f: { dir: "v270" } }, { t: "Share" }],
    [{ t: "One\nTwo", f: { list: "bullet" } }, { t: "1200.5", r: "v", nf: { k: "cur", d: 2 } }, { t: "40%", r: "v", nf: { k: "pct" } }],
    [{ t: "Steps\nMore", f: { list: "number", dir: "v90" } }, { t: "800", r: "v", nf: { k: "num", d: 0 } }, { t: "60%", r: "v", nf: { k: "pct" } }],
    [{ t: "Total" }, { t: "" }, { t: "" }]] };
  const xOpt = { rows: () => [0.3, 0.5, 0.9, 0.3], fits: () => ({ "0,0": 0.7 }) };
  const txo = await P.objects([tbx], Object.assign({ theme: T, files, name: "tx" }, xOpt)), xg = (/<p:graphicFrame>[\s\S]*?<\/p:graphicFrame>/.exec(txo.xml) || [""])[0];
  const xCell = (w) => { const a = xg.indexOf(">" + w + "<"), s0 = xg.lastIndexOf("<a:tc", a), e0 = xg.indexOf("</a:tc>", a); return a < 0 ? "" : xg.slice(s0, e0); };
  const bodyPt = C.look(T).sizes.body, xRows = xg.split("</a:tr>"), xTot = (xRows[3] || "").split("</a:tc>");
  ok(xCell("¤1,200.50") && xCell("800") && xCell("40%") && xCell("60%") && />¤2,000\.50</.test(xTot[1] || "") && />100%</.test(xTot[2] || "") && / b="1"/.test(xTot[1] || "") && /<a:pPr algn="r"\/>/.test(xTot[1] || "") && !/1200\.5</.test(xg) && txo.left.length === 0,
    "a table's cells (step S13c): a figure is written as its format shows it (a currency with the app's sign and two decimals, a per cent, a whole number); an empty cell of the total row holds its column's total, written as the column's figures are, standing right in the stronger weight", (xTot[1] || "").slice(0, 400));
  ok(new RegExp('<a:solidFill><a:srgbClr val="' + brandHex + '"><a:alpha val="60000"/></a:srgbClr></a:solidFill></a:tcPr>').test(xCell("¤1,200.50")) && new RegExp('<a:srgbClr val="' + brandHex + '"><a:alpha val="8000"/></a:srgbClr></a:solidFill></a:tcPr>').test(xCell("800"))
    && /<a:noFill\/><\/a:tcPr>/.test(xCell("40%")) && /<a:noFill\/><\/a:tcPr>/.test(xCell("60%")) && !/1F6FEB/.test(xg) && /<a:noFill\/><\/a:tcPr>/.test(xTot[1] || ""),
    "colour by value: a colour scale is the cells' own fills (the largest figure strong, the least faint, never the total row); data bars have no twin in a presentation file table and are left out", xCell("800").slice(-260));
  ok(xg.split('marL="109728" marR="109728" marT="27432" marB="27432"').length === 13 && / vert="vert270"/.test(xCell("Cost")) && / vert="vert"/.test(xCell("Steps")) && !/ vert=/.test(xCell("Line")),
    "the cells' margins are the table's own on every cell (left and right, top and bottom); words turned a quarter are the presentation format's own direction (vert270 up the cell, vert down it)", (/<a:tcPr[^>]*>/.exec(xCell("Cost")) || [""])[0]);
  const one = xCell("One"), steps = xCell("Steps"), em = bodyPt / 72;
  ok(one.split("<a:p>").length === 3 && one.split('<a:buChar char="•"/>').length === 3 && new RegExp('<a:pPr marL="' + Math.round(1.15 * em * 914400) + '" indent="' + Math.round(-0.95 * em * 914400) + '" algn="l"><a:buClr><a:srgbClr val="' + brandHex + '"/></a:buClr><a:buFont typeface="Arial"/><a:buChar').test(one) && />Two</.test(one) && !/<a:br>/.test(one)
    && steps.split("<a:p>").length === 3 && steps.split('<a:buAutoNum type="arabicPeriod"/>').length === 3 && !/buChar/.test(steps),
    "a list in a cell is one paragraph a line, hanging, with the presentation format's own bullet in the theme's brand colour, or its own numbers; never a line break inside one paragraph", one.slice(0, 420));
  ok(new RegExp(' sz="' + Math.round(bodyPt * 0.7 * 100) + '"').test(xCell("Line")) && new RegExp(' sz="' + Math.round(bodyPt * 100) + '"').test(xCell("Share")),
    "words a table shrank to fit are written at the size the slide drew them (the caller says by cell how much smaller); every other cell at its own size", (/ sz="\d+"/.exec(xCell("Line")) || [""])[0]);
  // the newer forms (step TE3b): each as the slide shows it; accounting's figure at a tab at the cell's right edge, its sign at the left
  const tb3 = { id: "o0000t3b", k: "table", pc: 1, x: 0.5, y: 1.3, w: 6, h: 1, cw: [2, 1, 1, 1, 1], rows: [[{ t: "1234.5", nf: { k: "acc" } }, { t: "00123", nf: { k: "text" } }, { t: "26:30", nf: { k: "dur" } }, { t: "In", f: { ind: 2 } }, { t: "Up", f: { dir: "u45" } }], [{ t: "-5", nf: { k: "acc", d: 0 } }, { t: "1.5", nf: { k: "frac" } }, { t: "12", nf: { k: "own", suf: " kg", d: 1 } }, { t: "12345", nf: { k: "sci" } }, { t: "2026-12-15", nf: { k: "date", p: "w" } }]] };
  const t3b = (/<p:graphicFrame>[\s\S]*?<\/p:graphicFrame>/.exec((await P.objects([tb3], { theme: T, files, name: "t3" })).xml) || [""])[0], tabs = [...t3b.matchAll(/<a:tabLst><a:tab pos="(\d+)" algn="r"\/><\/a:tabLst><\/a:pPr>/g)].map((m) => +m[1] / 914400);
  ok(/>¤\t1,234\.50</.test(t3b) && />¤\t\(5\)</.test(t3b) && tabs.length === 2 && tabs[1] > 1.8 && tabs[1] < 1.84 && tabs[0] < tabs[1] && ["00123", "26:30", "1 1/2", "12.0 kg", "1.23E+04", "Tue 15 Dec 2026"].every((w) => t3b.includes(">" + w + "<")) && new RegExp('<a:pPr marL="' + Math.round(1.8 * bodyPt / 72 * 914400) + '" algn="l"/>').test(t3b) && / vert="vert270"/.test(t3b),
    "TE3b: a table's newer forms are written as the slide shows them, accounting's sign at the left and its figure at a tab at the right (a figure in brackets a bracket further), words that stand in as the paragraph's margin, words at an angle turned upright (the format's cells have no angle)", J([tabs, t3b.slice(0, 900)]));
  const TX = await build(T, null, "A table's cells", [tbx, tb3], xOpt);
  bad = check(TX.parts, 4);
  ok(!bad.length && /buAutoNum/.test(TX.parts["ppt/slides/slide2.xml"]), "a deck with such a table: whole as a presentation program wants it (a list's paragraphs in their order, each cell's properties in theirs)", bad.join(" | "));
  // a table's filters (step N15a): the file holds the rows the filter shows, each at the height the slide drew its row (read by its
  // place in the table), the total adding up the rows shown
  const tbf = { id: "o0000tf1", k: "table", x: 0.5, y: 1.3, w: 6, h: 1.6, head: 1, total: 1, fr: 1, fl: [{ c: 1, k: "v", v: ["India"] }], rows: [
    [{ t: "Name" }, { t: "Land" }, { t: "Cost" }], [{ t: "Orchard" }, { t: "Canada" }, { t: "1200", r: "v" }], [{ t: "Tulip" }, { t: "India" }, { t: "800", r: "v" }], [{ t: "Beacon" }, { t: "Mexico" }, { t: "2450", r: "v" }], [{ t: "Countryside" }, { t: "India" }, { t: "90", r: "v" }], [{ t: "Total" }, { t: "" }, { t: "" }]] };
  const tfo = await P.objects([tbf], { theme: T, files, name: "tf", rows: () => [0.31, 0.32, 0.33, 0.34, 0.35, 0.36] }), fg = (/<p:graphicFrame>[\s\S]*?<\/p:graphicFrame>/.exec(tfo.xml) || [""])[0];
  const fWords = (fg.match(/<a:t>([^<]*)<\/a:t>/g) || []).map((w) => w.slice(5, -6)).join("|"), fH = [...fg.matchAll(/<a:tr h="(\d+)">/g)].map((m) => Math.round(+m[1] / 914400 * 100) / 100);
  ok(fWords === "Name|Land|Cost|Tulip|India|800|Countryside|India|90|Total|890" && J(fH) === J([0.31, 0.33, 0.35, 0.36]) && !/Orchard|Beacon/.test(fg),
    "a table's filters (step N15a): the file holds the header row, the rows the filter shows and the total row, the total adding up the rows shown, each row at the height the slide drew it", fWords + " " + J(fH));
  if (sign0 === undefined) delete globalThis.PORTAL.sign; else globalThis.PORTAL.sign = sign0;
  // a table's formats (step N15b): each cell written as it shows: a date, a short figure in a column's own currency, a figure below zero
  // in brackets and in red (the run's colour), a cell a rule lights (its fill), an arrow by value a character in its colour; the small
  // line in a cell left out
  const signs0 = globalThis.PORTAL.SIGNS, sg1 = globalThis.PORTAL.sign; globalThis.PORTAL.SIGNS = { USD: "$" }; delete globalThis.PORTAL.sign;
  const PLb = C.palette({ brand: "#1F6FEB" }), tbz = { id: "o0000tz1", k: "table", x: 0.5, y: 1.3, w: 7, h: 1.2, head: 1, cv: [{ c: 2, k: "hi", op: "lt", a: 0, col: "strong" }, { c: 3, k: "icons" }, { c: 4, k: "spark" }], rows: [
    [{ t: "When" }, { t: "Sales" }, { t: "Change" }, { t: "Q1" }, { t: "Trend" }],
    [{ t: "2026-12-12", nf: { k: "date", p: "q" } }, { t: "1234567", r: "v", nf: { k: "short", cur: "USD" } }, { t: "-12.5", r: "v", nf: { k: "num", d: 1, ng: "rb" } }, { t: "40", r: "v" }, { t: "" }],
    [{ t: "5 Jan 2026", nf: { k: "date", p: "d" } }, { t: "-2500000", r: "v", nf: { k: "short", cur: "USD", ng: "b" } }, { t: "8", r: "v", nf: { k: "num", d: 1, ng: "rb" } }, { t: "5", r: "v" }, { t: "" }]] };
  const tzo = await P.objects([tbz], { theme: T, files, name: "tz", palette: PLb }), zg = (/<p:graphicFrame>[\s\S]*?<\/p:graphicFrame>/.exec(tzo.xml) || [""])[0];
  const zWords = (zg.match(/<a:t>([^<]*)<\/a:t>/g) || []).map((w) => w.slice(5, -6)).join("|"), zCells = zg.split("<a:tc>").slice(1);
  globalThis.PORTAL.SIGNS = signs0; if (sg1) globalThis.PORTAL.sign = sg1;
  const ch = zCells[7] || "", up = zCells[8] || "", dn = zCells[13] || "";
  ok(zWords === "When|Sales|Change|Q1|Trend|Q4 2026|$1.2M|(12.5)|▲ |40|5 Jan 2026|($2.5M)|8.0|▼ |5" && new RegExp('<a:srgbClr val="' + PLb.bad.slice(1) + '"').test(ch) && new RegExp('<a:solidFill><a:srgbClr val="' + PLb.strong.slice(1) + '"><a:alpha').test(ch)
    && new RegExp('<a:srgbClr val="' + PLb.ok.slice(1) + '"').test(up) && new RegExp('<a:srgbClr val="' + PLb.bad.slice(1) + '"').test(dn) && !/svg|polyline/.test(zg),
    "a table's formats (step N15b): each cell is written as it shows (Q4 2026, $1.2M in the column's own currency, (12.5) in red brackets in the theme's colour for what is bad, a cell a rule lights filled with the rule's colour, an arrow by value a character in its colour); the small line in a cell is left out",
    zWords + " " + ch.slice(0, 300));
  // a table's formulas (step N15c): each formula written as its result, by its cell's format (a presentation file's table has no
  // formulas: only a spreadsheet's has); a formula kept "from the file" as the result the file saved; what went wrong as its cell says it
  const tbq = { id: "o0000tf1", k: "table", x: 0.5, y: 1.3, w: 7, h: 1.2, head: 1, rows: [
    [{ t: "Item" }, { t: "Qty" }, { t: "Price" }, { t: "Amount" }],
    [{ t: "Pens" }, { t: "10", r: "v" }, { t: "1.5", r: "v" }, { t: "", fm: "=B2*C2", nf: { k: "num", d: 2 } }],
    [{ t: "Ink" }, { t: "4", r: "v" }, { t: "12", r: "v" }, { t: "stale", fm: "=B3*C3", nf: { k: "num", d: 2 } }],
    [{ t: "", fm: '=CONCAT("All ",COUNTA(A2:A3))' }, { t: "", fm: "=SUM(B2:B3)" }, { t: "312.4", fm: "=ACCRINT(0.08,B2:C3)", ff: 1 }, { t: "", fm: "=SUM(D2:D3)/0" }]] };
  const tqo = await P.objects([tbq], { theme: T, files, name: "tf" }), qg = (/<p:graphicFrame>[\s\S]*?<\/p:graphicFrame>/.exec(tqo.xml) || [""])[0];
  const fWordsF = (qg.match(/<a:t>([^<]*)<\/a:t>/g) || []).map((w) => w.slice(5, -6)).join("|");
  ok(fWordsF === "Item|Qty|Price|Amount|Pens|10|1.5|15.00|Ink|4|12|48.00|All 2|14|312.4|#DIV/0!" && !/=B2|=SUM|=ACCRINT|CONCAT/.test(qg),
    "a table's formulas (step N15c): each formula is written as its result, worked out as the file is written and written by its cell's format; one kept \"from the file\" as the result the file saved; no formula's text in the file", fWordsF);
  // a table's tools (step N15d): written as it shows: a hidden row and a hidden column left out (the file's grid as many columns as
  // show), the rows grouped with each group's row of subtotals over its rows and a group shut by that row alone, a tick as a box; frozen
  // changes nothing in a presentation program's table
  const tbt = { id: "o0000tt1", k: "table", x: 0.5, y: 1.3, w: 7, h: 1.6, head: 1, total: 1, fzr: 1, fzc: 1, hr: [2], hc: [1], gb: { c: 0, shut: ["West"] }, dv: [{ c: 3, k: "tick" }], rows: [
    [{ t: "Region" }, { t: "Item" }, { t: "Sales" }, { t: "Done" }], [{ t: "East" }, { t: "Pens" }, { t: "100", r: "v" }, { t: "yes" }], [{ t: "East" }, { t: "Ink" }, { t: "40", r: "v" }, { t: "" }],
    [{ t: "East" }, { t: "Paper" }, { t: "50", r: "v" }, { t: "" }], [{ t: "West" }, { t: "Clips" }, { t: "25", r: "v" }, { t: "TRUE" }], [{ t: "Total" }, { t: "", fm: "=SUM(C2:C5)" }, { t: "" }, { t: "" }]] };
  const tto = await P.objects([tbt], { theme: T, files, name: "tt" }), tg = (/<p:graphicFrame>[\s\S]*?<\/p:graphicFrame>/.exec(tto.xml) || [""])[0];
  const tWords = (tg.match(/<a:t>([^<]*)<\/a:t>/g) || []).map((w) => w.slice(5, -6)).join("|");
  ok(tWords === "Region|Sales|Done|East|150|East|100|\u2611|East|50|\u2610|West|25|Total|175" && (tg.match(/<a:gridCol /g) || []).length === 3 && (tg.match(/<a:tr /g) || []).length === 6 && !/Ink|Pens|Clips/.test(tg),
    "a table's tools (step N15d): the file holds the table as it shows: the hidden row and column left out, a row of subtotals over each group (a shut group by it alone), ticks as boxes, the total adding up the rows shown", tWords);
  // a chart linked to its table (step N15e), the table hidden: only the chart is written, drawn by the caller as a slide's charts are
  const lkt = { id: "o0000lk1", k: "table", x: 0.5, y: 1.3, w: 4, h: 1.2, head: 1, hide: 1, rows: [[{ t: "Region" }, { t: "Sales" }], [{ t: "East" }, { t: "100", r: "v" }], [{ t: "West" }, { t: "200", r: "v" }]] };
  const lkc = { id: "o0000lk2", k: "chart", tb: "o0000lk1", x: 5, y: 1.3, w: 4, h: 2.4 }, asked = [];
  const lko = await P.objects([lkt, lkc], { theme: T, files, name: "lk", drawn: (q, ids) => { asked.push(q.id + ":" + (q.tb || "")); return { xml: '<p:sp><p:nvSpPr><p:cNvPr id="' + ids.next() + '" name="Linked"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:t>Linked chart</a:t></a:r></a:p></p:txBody></p:sp>', rels: "" }; } });
  ok(asked.join() === "o0000lk2:o0000lk1" && />Linked chart</.test(lko.xml) && !/<p:graphicFrame>/.test(lko.xml) && !/Region|East/.test(lko.xml) && !lko.left.length,
    "a chart linked to its table (step N15e) with its table hidden: the chart is drawn by the caller in its place as a slide's charts are, the hidden table is left out of the file", asked.join() + " | " + lko.left.join());
  // a table brought in from a spreadsheet (step N15f; the workbook made by tools/make-sheetbook.py): written as it shows: each cell by its
  // format, a formula as its result (live or the file's), the row its filter leaves out and its hidden column left out, its merged cell,
  // its own fills and edges as the cells' own properties
  {
    const os = await import("os"), dirS = fs.mkdtempSync(path.join(os.tmpdir(), "sheetdeck-")), fileS = path.join(dirS, "Budget.xlsx"); let madeS = false;
    for (const py of ["python3", "python"]) { try { execFileSync(py, [path.join(ROOT, "tools", "make-sheetbook.py"), fileS], { stdio: "ignore" }); madeS = true; break; } catch (e) {} }
    if (!madeS) ok(false, "a table brought in from a spreadsheet (step N15f): the test workbook is made", "python not found");
    else {
      const partsS = unzip(fs.readFileSync(fileS)), CS = globalThis.PORTAL.canvas, BS = CS.sheet.book((n) => (partsS[n] ? partsS[n].toString("utf8") : ""), Object.keys(partsS)), RS = CS.sheet.table(BS, 0);
      const tbs = CS.obj(Object.assign({ id: "o0000sh1", x: 0.5, y: 1.3 }, RS.table), "slide"), so = await P.objects([tbs], { theme: T, files, name: "sh" }), sg = (/<p:graphicFrame>[\s\S]*?<\/p:graphicFrame>/.exec(so.xml) || [""])[0];
      const sRows = (sg.match(/<a:tr [\s\S]*?<\/a:tr>/g) || []).map((r) => (r.match(/<a:t>([^<]*)<\/a:t>/g) || []).map((w) => w.slice(5, -6)).join("|"));
      ok(sRows.length === 5 && sRows[0] === "Region|Q1|Q2|Q3|Total|Share|Status|Worth|Rate|Due" && sRows[1] === "North|120|135|150|405|35%|Open|348.3|8%|12 Dec 2025" && sRows[3].indexOf("East|76") === 0 && sRows[4].indexOf("All regions|354|395|411|1,160|n/a") === 0
          && !/West|Ask again|=SUM|=ACCRINT|Lookups/.test(sg) && (sg.match(/<a:gridCol /g) || []).length === 10 && /gridSpan="2"/.test(sg) && /1F4E79/.test(sg) && /F2F2F2/.test(sg) && !so.left.length,
        "a table brought in from a spreadsheet (step N15f): the file holds it as it shows: each cell by its format, a formula as its result (worked out, or the one the file saved), the row its filter leaves out and its hidden column left out, its merged cell, its own fills", sRows.join(" / "));
      try { fs.rmSync(dirS, { recursive: true, force: true }); } catch (e) {}
    }
  }
  const tbn = await P.objects([{ id: "o0000tb3", k: "table", x: 1, y: 1, w: 4, h: 1, rh: [0.6, 0], rows: [[{ t: "a" }, { t: "b" }], [{ t: "c" }, { t: "d" }]] }], { theme: T, name: "tbn" });
  const trn = [...tbn.xml.matchAll(/<a:tr h="(\d+)">/g)].map((m) => +m[1]), line1 = Math.round((C.look(T).sizes.body * 1.2 / 72 + 0.1) * 914400);
  ok(J(trn) === J([Math.round(0.6 * 914400), line1]) && /<a:tblPr\/>/.test(tbn.xml), "with no measure of the slide, a row is as high as it is kept, else one line of its words; a table with no header row says none", J(trn));
  const TD = await build(T, null, "A table", [tbl, { id: "o0000tb4", k: "text", x: 0.5, y: 4.4, w: 9, h: 0.5, paras: [{ t: "Under the table" }] }], { rows: () => [0.3, 0.5, 0.62, 0.3] });
  bad = check(TD.parts, 4);
  ok(!bad.length && /<p:graphicFrame>/.test(TD.parts["ppt/slides/slide2.xml"]), "a deck with a table: whole as a presentation program wants it (every row as many cells as columns, each merged cell's cells marked, its frame its columns and rows together)", bad.join(" | "));
  { const b1 = Object.assign({}, TD.parts), b2 = Object.assign({}, TD.parts);
    b1["ppt/slides/slide2.xml"] = b1["ppt/slides/slide2.xml"].replace('<a:tc hMerge="1">', "<a:tc>"); b2["ppt/slides/slide2.xml"] = b2["ppt/slides/slide2.xml"].replace(/<a:gridCol w="\d+"\/>/, "");
    const m1 = check(b1, 4).join(" | "), m2 = check(b2, 4).join(" | ");
    ok(/lies under a merged cell and does not say so/.test(m1) && /cells for 4 columns/.test(m2), "a broken table is said: a cell under a merged cell that does not say so, a row with more cells than the table has columns", (m1 + " || " + m2).slice(0, 400)); }
  // 2d. lines that stay joined (plan step S6c; the owner's observation 24b: "real connectors in presentation files"): a line whose end
  //     names a thing written as a shape or a picture is the presentation format's own connector, its start and its end naming that shape's id in
  //     this file and the site of the dot (the presentation format's own for each preset; a flipped shape's sites flipped with it; an icon's four
  //     dots as its free form's sites); an elbow or a curve takes a presentation program's connector of its way (one bend: bentConnector2,
  //     curvedConnector2; down first: the connector turned a quarter in a box as wide as the line is high, its start where the
  //     line's is); an end joined to a table, to a thing that is not written or to nothing is free; the deck with them is whole
  const jn = [
    { id: "o00000ja", k: "shape", p: "rect", x: 0.6, y: 1.5, w: 1.6, h: 0.9, f: { fill: "brand" } }, { id: "o00000jb", k: "shape", p: "ellipse", x: 4.2, y: 1.4, w: 1.6, h: 0.9, fh: 1, f: { fill: "strong" } },
    { id: "o00000jc", k: "shape", p: "triangle", x: 7.6, y: 3.4, w: 1.4, h: 1.2, f: { fill: "brand" } }, { id: "o00000jd", k: "icon", ic: "lightbulb", iw: 2, x: 0.9, y: 3.6, w: 0.8, h: 0.8, f: { c: "brand" } },
    { id: "o00000je", k: "pic", src: PNG, x: 3.2, y: 3.5, w: 1.6, h: 1, fit: "fill" }, { id: "o00000jf", k: "table", x: 5.4, y: 3.6, w: 1.8, h: 0.6, rows: [[{ t: "a" }, { t: "b" }]] },
    { id: "o00000jg", k: "text", x: 7.2, y: 1.5, w: 2, h: 0.6, paras: [{ t: "A text" }], f: { fill: "panel" } },
    { id: "o00000l1", k: "shape", p: "arrow", x: 2.2, y: 1.85, w: 2, h: 0.1, fv: 1, a2: "tri", j1: { id: "o00000ja", d: 3 }, j2: { id: "o00000jb", d: 1 }, f: { ln: "brand", lw: 2 } },
    { id: "o00000l2", k: "shape", p: "elbow", x: 5.8, y: 1.85, w: 2.5, h: 1.55, way: "hv", a2: "arrow", j1: { id: "o00000jb", d: 3 }, j2: { id: "o00000jc", d: 0 }, f: { ln: "strong", lw: 1.5 } },
    { id: "o00000l3", k: "shape", p: "curve", x: 1.3, y: 2.4, w: 2.7, h: 1.1, way: "v", fv: 1, j1: { id: "o00000jd", d: 0 }, j2: { id: "o00000je", d: 0 }, f: { ln: "brand", lw: 2 } },
    { id: "o00000l4", k: "shape", p: "elbow", x: 4.8, y: 3.9, w: 0.6, h: 0.1, j1: { id: "o00000je", d: 3 }, j2: { id: "o00000jf", d: 1 }, f: { ln: "brand", lw: 1 } },
    { id: "o00000l5", k: "shape", p: "curve", x: 8.2, y: 2.1, w: 0.1, h: 1.3, way: "vh", j1: { id: "o00000jg", d: 2 }, j2: { id: "o00000zz", d: 0 }, f: { ln: "brand", lw: 1 } },
    { id: "o00000l6", k: "shape", p: "line", x: 1.4, y: 2.4, w: 0, h: 1.2, j1: { id: "o00000ja", d: 2 }, f: { ln: "strong", lw: 1, ld: "dash" } }];
  const jo = await P.objects(jn, { theme: T, files, name: "jn" }), jx = parse("<x" + ' xmlns:a="a" xmlns:p="p" xmlns:r="r"' + ">" + jo.xml + "</x>", "joined lines");
  const idOf = (e) => (find(e, "p:cNvPr")[0] || { attrs: {} }).attrs.id, byPrst = (pr) => jx.kids.filter((e) => e.name === "p:sp" && (find(e, "a:prstGeom")[0] || { attrs: {} }).attrs.prst === pr).map(idOf)[0];
  const cx = jx.kids.filter((e) => e.name === "p:cxnSp").map((e) => ({ name: find(e, "p:cNvPr")[0].attrs.name, prst: find(e, "a:prstGeom")[0].attrs.prst, st: (find(e, "a:stCxn")[0] || {}).attrs, en: (find(e, "a:endCxn")[0] || {}).attrs, xf: find(e, "a:xfrm")[0].attrs, off: find(e, "a:off")[0].attrs, ext: find(e, "a:ext")[0].attrs }));
  const idA = byPrst("rect"), idB = byPrst("ellipse"), idC = byPrst("triangle"), idText = jx.kids.filter((e) => e.name === "p:sp" && /^Text /.test(find(e, "p:cNvPr")[0].attrs.name)).map(idOf)[0], icon = jx.kids.filter((e) => e.name === "p:sp" && find(e, "a:custGeom").length)[0], pic = jx.kids.filter((e) => e.name === "p:pic")[0];
  ok(jo.left.length === 0 && cx.length === 6 && idA && idB && idC && icon && pic && J(cx[0].st) === J({ id: idA, idx: "3" }) && J(cx[0].en) === J({ id: idB, idx: "6" }) && cx[0].prst === "straightConnector1",
    "a line joined at both ends is the presentation format's own connector: its start names the rectangle's id and the site of its right side (3), its end the oval's and the site of the dot it stands at (the oval is flipped across: its left dot is a presentation program's site 6)", J(cx[0]));
  ok(cx[1].prst === "bentConnector2" && J(cx[1].st) === J({ id: idB, idx: "2" }) && J(cx[1].en) === J({ id: idC, idx: "0" }) && !cx[1].xf.rot && cx[1].ext.cx === String(Math.round(2.5 * 914400)),
    "an elbow of one bend (across then down) is a presentation program's bentConnector2 as it lies; its ends name the flipped oval's right dot (its site 2) and the triangle's top (site 0)", J(cx[1]));
  ok(cx[2].prst === "curvedConnector3" && cx[2].xf.rot === "5400000" && cx[2].xf.flipH === "1" && cx[2].xf.flipV === "1" && cx[2].ext.cx === String(Math.round(1.1 * 914400)) && cx[2].ext.cy === String(Math.round(2.7 * 914400))
    && cx[2].off.x === String(Math.round((1.3 + 2.7 / 2 - 1.1 / 2) * 914400)) && cx[2].off.y === String(Math.round((2.4 + 1.1 / 2 - 2.7 / 2) * 914400)) && J(cx[2].st) === J({ id: idOf(icon), idx: "0" }) && J(cx[2].en) === J({ id: idOf(pic), idx: "0" }) && find(icon, "a:cxn").length === 4,
    "a curve that runs down first is a presentation program's curvedConnector3 turned a quarter in a box as wide as the line is high, about the same middle, flipped so that its start stands where the line's does; its ends name the icon (whose free form lists the four dots as its sites) and the picture", J(cx[2]));
  ok(cx[3].prst === "bentConnector3" && J(cx[3].st) === J({ id: idOf(pic), idx: "3" }) && !cx[3].en && cx[4].prst === "curvedConnector2" && cx[4].xf.rot === "5400000" && J(cx[4].st) === J({ id: idText, idx: "2" }) && !cx[4].en && cx[5].prst === "line" && J(cx[5].st) === J({ id: idA, idx: "2" }) && !cx[5].en
    && !/@@/.test(jo.xml) && find(jx, "a:custGeom").length === 1,
    "an end joined to a table (a presentation program gives a table's frame no sites), to a thing that is not there or to nothing is free: the line is written where it stands; a curve of one bend that runs down first is curvedConnector2 turned; nothing of the writer's marks is left", J(cx.slice(3)));
  { const plain = await P.objects(jn.filter((q) => q.id !== "o00000l3"), { theme: T, files, name: "jp" });
    ok(/<a:cxnLst\/>/.test(plain.xml) && !/<a:cxn /.test(plain.xml), "an icon no line is joined to keeps a free form with no sites, as before"); }
  // 2e. connectors redesigned (round step R9): a line's parts by its way are the connector of that many parts (two to five), where it
  //     bends the connector's own adjustments (each a part of the line's width or height from its start; beyond 100000 or below 0
  //     where the line swings out of its box); an end joined to a site of the thing's own names that site
  {
    const r9 = [{ id: "o00000ra", k: "shape", p: "ellipse", x: 1, y: 1.5, w: 2, h: 1, f: { fill: "brand" } }, { id: "o00000rb", k: "shape", p: "hexagon", x: 5, y: 3, w: 2, h: 1, f: { fill: "strong" } },
      { id: "o00000r1", k: "shape", p: "elbow", x: 3, y: 2, w: 4, h: 1.5, a2: "tri", bend: [4.25], j1: { id: "o00000ra", s: 6 }, j2: { id: "o00000rb", s: 0 }, f: { ln: "brand", lw: 1.5 } },
      { id: "o00000r2", k: "shape", p: "curve", x: 2, y: 2.5, w: 3.5, h: 1.5, way: "v4", bend: [0.4, 1.75], f: { ln: "brand", lw: 1.5 } },
      { id: "o00000r3", k: "shape", p: "elbow", x: 1, y: 2, w: 6, h: 1.5, way: "h5", bend: [-0.25, 0.75, 6.25], hb: 1, j1: { id: "o00000ra", s: 2 }, f: { ln: "strong", lw: 1 } },
      { id: "o00000r4", k: "shape", p: "elbow", x: 8, y: 1, w: 0, h: 2, bend: [0.5], f: { ln: "strong", lw: 1 } }, { id: "o00000r5", k: "shape", p: "elbow", x: 8.5, y: 1, w: 1, h: 2, f: { ln: "strong", lw: 1 } }];
    const ro = await P.objects(r9, { theme: T, files, name: "r9" }), rx = parse("<x" + ' xmlns:a="a" xmlns:p="p" xmlns:r="r"' + ">" + ro.xml + "</x>", "connectors redesigned");
    const rc = rx.kids.filter((e) => e.name === "p:cxnSp").map((e) => ({ prst: find(e, "a:prstGeom")[0].attrs.prst, av: find(e, "a:gd").map((g) => g.attrs.name + "=" + g.attrs.fmla), st: (find(e, "a:stCxn")[0] || {}).attrs, en: (find(e, "a:endCxn")[0] || {}).attrs, xf: find(e, "a:xfrm")[0].attrs, ext: find(e, "a:ext")[0].attrs }));
    ok(rc.length === 5 && rc[0].prst === "bentConnector3" && J(rc[0].av) === J(["adj1=val 106250"]) && rc[0].st.idx === "6" && rc[0].en.idx === "0"
      && rc[1].prst === "curvedConnector4" && J(rc[1].av) === J(["adj1=val 26667", "adj2=val 50000"]) && rc[1].xf.rot === "5400000"
      && rc[2].prst === "bentConnector5" && J(rc[2].av) === J(["adj1=val -4167", "adj2=val 50000", "adj3=val 104167"]) && rc[2].st.idx === "2"
      && rc[3].prst === "bentConnector3" && J(rc[3].av) === J(["adj1=val 5000000"]) && rc[3].ext.cx === String(Math.round(0.01 * 914400)) && rc[4].prst === "bentConnector3" && !rc[4].av.length,
      "connectors redesigned (R9): a line that swings out is the connector of three parts with its adjustment beyond the whole; four and five parts are the connectors of four and five with each bend as their own adjustment (down first: turned a quarter); a site of the thing's own is named by its place; a bend beside a line of no width is said against a sliver of width; a bend half way says nothing", J(rc));
  }
  // 2f. shapes handled as expected (round step R10): what an adjust handle set on a form is written as the form's own adjustments,
  //      each by its name, a form left alone with none
  {
    const r10 = [{ id: "o00000sa", k: "shape", p: "roundRect", x: 1, y: 1, w: 2, h: 1, av: { adj: 40000 }, f: { fill: "brand" } },
      { id: "o00000sb", k: "shape", p: "rightArrow", x: 4, y: 1, w: 2, h: 1, av: { adj1: 30000, adj2: 80000 }, f: { fill: "strong" } },
      { id: "o00000sc", k: "shape", p: "wedgeRectCallout", x: 1, y: 3, w: 2, h: 1, av: { adj1: 70000, adj2: -90000 }, f: { fill: "brand" } },
      { id: "o00000sd", k: "shape", p: "star5", x: 5, y: 3, w: 1.5, h: 1.5, f: { fill: "brand" } }];
    const so = await P.objects(r10, { theme: T, files, name: "r10" }), sx = parse("<x" + ' xmlns:a="a" xmlns:p="p" xmlns:r="r"' + ">" + so.xml + "</x>", "shapes adjusted");
    const sg = find(sx, "a:prstGeom").map((e) => [e.attrs.prst, find(e, "a:gd").map((g) => g.attrs.name + "=" + g.attrs.fmla)]);
    ok(J(sg) === J([["roundRect", ["adj=val 40000"]], ["rightArrow", ["adj1=val 30000", "adj2=val 80000"]], ["wedgeRectCallout", ["adj1=val 70000", "adj2=val -90000"]], ["star5", []]]),
      "shapes handled as expected (R10): a form's adjustments are written as its own, by their names; a form left alone has none", J(sg));
  }
  // 2f-2. the rest of a presentation program's gallery (plan step SH1): every shape of the eight new families is written as the
  //      presentation format's own preset by its name, with the adjustments an adjust handle set; never a picture, never a free form
  {
    const C = globalThis.PORTAL.canvas, fams = C.SHAPES.slice(6, 14), kinds = fams.reduce((l, f) => l.concat(f[1].map((x) => x[0])), []);
    const things = kinds.map((p, i) => ({ id: "o" + ("000000" + i.toString(36)).slice(-6) + "z", k: "shape", p, x: 1, y: 1, w: 2, h: 1.2, f: { fill: "brand" }, t: i % 9 ? "" : "Words" }));
    things[kinds.indexOf("cube")].av = { adj: 40000 }; things[kinds.indexOf("bentArrow")].av = { adj1: 20000, adj2: 30000, adj3: 20000, adj4: 50000 }; things[kinds.indexOf("borderCallout1")].av = { adj1: 18750, adj2: -8333, adj3: 140000, adj4: -60000 };
    const so = await P.objects(things, { theme: T, files, name: "sh1" }), sx = parse("<x" + ' xmlns:a="a" xmlns:p="p" xmlns:r="r"' + ">" + so.xml + "</x>", "the full gallery"), gs = find(sx, "a:prstGeom"), by = {};
    gs.forEach((e) => { by[e.attrs.prst] = find(e, "a:gd").map((g) => g.attrs.name + "=" + g.attrs.fmla); });
    ok(fams.length === 8 && kinds.length === 141 && gs.length === 141 && J(gs.map((e) => e.attrs.prst)) === J(kinds) && find(sx, "a:custGeom").length === 0 && find(sx, "p:pic").length === 0,
      "the full gallery (SH1): each of the 141 shapes of the eight new families is written as the presentation format's own preset, by its name, in the order it stands", J([fams.length, kinds.length, gs.length]));
    ok(J(by.cube) === J(["adj=val 40000"]) && J(by.bentArrow) === J(["adj1=val 20000", "adj2=val 30000", "adj3=val 20000", "adj4=val 50000"]) && J(by.borderCallout1) === J(["adj1=val 18750", "adj2=val -8333", "adj3=val 140000", "adj4=val -60000"]) && by.flowChartProcess.length === 0,
      "the full gallery (SH1): what an adjust handle set is written as the preset's own adjustments, by their names; a shape left alone has none", J([by.cube, by.bentArrow, by.borderCallout1]));
  }
  // 2g. fill and line (round step R11): a picture fill tiled, a texture, a pattern in its two colours, the slide's ground, a gradient from
  //      the middle as a rectangle and along the form, lines of every compound kind with their joins, a see-through line, a gradient
  //      line, arrowheads of each size
  const fl = [{ id: "o0r11p01", k: "shape", p: "rect", x: 0.5, y: 1.4, w: 2, h: 1.2, f: { fk: "pic", fpic: { p: 0, tile: 1, tw: 0.4, th: 0.2 }, ln: "dark" } },
    { id: "o0r11p02", k: "shape", p: "roundRect", x: 2.8, y: 1.4, w: 2, h: 1.2, f: { fk: "tex", tex: "wood", fill: "#8A5A2B" } },
    { id: "o0r11p03", k: "shape", p: "ellipse", x: 5.1, y: 1.4, w: 2, h: 1.2, f: { fk: "pat", pat: "diagCross", fill: "brand", fill2: "#FFFFFF" } },
    { id: "o0r11p04", k: "shape", p: "rect", x: 7.4, y: 1.4, w: 2, h: 1.2, f: { fk: "bg", ln: "grey" } },
    { id: "o0r11p05", k: "shape", p: "rect", x: 0.5, y: 2.9, w: 2, h: 1.2, f: { fill: "#FFFFFF", fill2: "#0B5E8E", grad: "rect", gs: [{ p: 0, c: "#FFFFFF" }, { p: 100, c: "#0B5E8E" }] } },
    { id: "o0r11p06", k: "shape", p: "hexagon", x: 2.8, y: 2.9, w: 2, h: 1.2, f: { fill: "#FFE08A", fill2: "#C0392B", grad: "path", ln: "#222222", lw: 6, cmpd: "tri", jn: "bev" } },
    { id: "o0r11p07", k: "shape", p: "rect", x: 5.1, y: 2.9, w: 2, h: 1.2, f: { ln: "#0B5E8E", lw: 8, cmpd: "dbl", jn: "mit", lt: 50, lgs: [{ p: 0, c: "#0B5E8E" }, { p: 100, c: "#E67E22" }], lga: 0, ld: "dash", dp: "lgDashDot" } },
    { id: "o0r11p08", k: "shape", p: "arrow", x: 7.4, y: 3.5, w: 2, h: 0, a1: "oval", a2: "tri", z1: "ss", z2: "ll", f: { ln: "#222222", lw: 2, cmpd: "thickThin" } }];
  const FL = await build(T, null, "Fill and line", fl, { files }), fs2 = FL.parts["ppt/slides/slide2.xml"];
  bad = check(FL.parts, 4);
  ok(!bad.length && /<a:blipFill dpi="0" rotWithShape="1"><a:blip r:embed="[^"]+"\/><a:srcRect\/><a:tile tx="0" ty="0" sx="\d+" sy="\d+" flip="none" algn="tl"\/><\/a:blipFill>/.test(fs2) &&
    (fs2.match(/<a:blipFill dpi="0"/g) || []).length === 2 && /<a:pattFill prst="diagCross"><a:fgClr><a:srgbClr val="[0-9A-F]{6}"\/><\/a:fgClr><a:bgClr><a:srgbClr val="FFFFFF"\/><\/a:bgClr><\/a:pattFill>/.test(fs2) &&
    /<p:sp useBgFill="1">/.test(fs2) && /<a:path path="rect">/.test(fs2) && /<a:path path="shape">/.test(fs2) && /cmpd="tri"><a:solidFill>[^]*?<a:bevel\/>/.test(fs2) &&
    /cmpd="dbl"><a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0"><a:srgbClr val="0B5E8E"><a:alpha val="50000"\/>[^]*?<a:prstDash val="lgDashDot"\/><a:miter lim="800000"\/>/.test(fs2) &&
    /<a:headEnd type="oval" w="sm" len="sm"\/><a:tailEnd type="triangle" w="lg" len="lg"\/>/.test(fs2) && /cmpd="thickThin"/.test(fs2),
    "fill and line (R11): a picture fill tiled and a texture as the shape's own picture fill, a pattern in its two colours, the slide's ground, gradients from the middle as a rectangle and along the form, compound lines with their joins, a see-through gradient line with its exact dash, arrowheads of each size", bad.join(" | ") || fs2.slice(0, 400));
  // 2h. effects (round step R12): a shadow of its own size, one in perspective, an inner shadow, a glow, soft edges, a reflection and
  //      the 3-D format and rotation, each in the file's own words and order
  const ef = [{ id: "o0r12p01", k: "shape", p: "roundRect", x: 0.5, y: 1.4, w: 2, h: 1.2, f: { fill: "brand", fx: [{ t: "drop", x: 2.12, y: 2.12, b: 4, c: "dark", a: 40, s: 110 }, { t: "glow", b: 8, c: "#FFC000", a: 60 }] } },
    { id: "o0r12p02", k: "shape", p: "ellipse", x: 2.8, y: 1.4, w: 2, h: 1.2, f: { fill: "#E8F1F8", fx: [{ t: "inner", x: 0, y: 3, b: 5, c: "dark", a: 50 }, { t: "refl", a: 50, s: 55, d: 4, b: 0.5 }] } },
    { id: "o0r12p03", k: "shape", p: "rect", x: 5.1, y: 1.4, w: 2, h: 1.2, f: { fill: "strong", fx: [{ t: "drop", x: 0, y: 0, b: 6, a: 20, sy: 23, kx: -36 }] } },
    { id: "o0r12p04", k: "shape", p: "rect", x: 7.4, y: 1.4, w: 2, h: 1.2, f: { fill: "brand", fx: [{ t: "3d", bv: "circle", bw: 6, bh: 4, dz: 12, dc: "#334455", cw: 1.5, cc: "#FFFFFF", mat: "metal", lit: "sunrise", rx: 20, ry: 10, rz: 0, pv: 45 }] } },
    { id: "o0r12p05", k: "text", x: 0.5, y: 3.2, w: 4, h: 0.8, paras: [{ t: "Soft edges and a glow" }], f: { fill: "#FFE08A", fx: [{ t: "blur", b: 3 }, { t: "glow", b: 5, c: "brand", a: 40 }] } }];
  const EF = await build(T, null, "Effects", ef, { files }), es2 = EF.parts["ppt/slides/slide2.xml"];
  bad = check(EF.parts, 4);
  ok(!bad.length && /<a:effectLst><a:glow rad="101600"><a:srgbClr val="FFC000"><a:alpha val="60000"\/><\/a:srgbClr><\/a:glow><a:outerShdw blurRad="50800" dist="\d+" dir="2700000" sx="110000" sy="110000" algn="ctr" rotWithShape="0">/.test(es2)
    && /<a:effectLst><a:innerShdw blurRad="63500" dist="38100" dir="5400000">[^]*?<\/a:innerShdw><a:reflection blurRad="6350" stA="50000" stPos="0" endA="0" endPos="55000" dist="50800" dir="5400000" sy="-100000" algn="bl" rotWithShape="0"\/><\/a:effectLst>/.test(es2)
    && /<a:outerShdw blurRad="76200" dist="0" dir="0" sy="23000" kx="-2160000" algn="b" rotWithShape="0">/.test(es2)
    && /<a:scene3d><a:camera prst="perspectiveFront" fov="2700000"><a:rot lat="600000" lon="1200000" rev="0"\/><\/a:camera><a:lightRig rig="sunrise" dir="t"\/><\/a:scene3d><a:sp3d extrusionH="152400" contourW="19050" prstMaterial="metal"><a:bevelT w="76200" h="50800" prst="circle"\/><a:extrusionClr><a:srgbClr val="334455"\/><\/a:extrusionClr><a:contourClr><a:srgbClr val="FFFFFF"\/><\/a:contourClr><\/a:sp3d><\/p:spPr>/.test(es2)
    && /<a:glow rad="63500">[^]*?<a:softEdge rad="38100"\/><\/a:effectLst>/.test(es2),
    "effects (R12): a glow, a shadow of its own size and one in perspective laid from its foot, an inner shadow, a reflection and soft edges in the effect list in the file's order; the 3-D rotation, lighting, bevel, depth, contour and material as the shape's scene and 3-D properties", bad.join(" | ") || es2.slice(es2.indexOf("o0r12") >= 0 ? 0 : 0, 0));
  // 2i. text options and word styles (round step R13): a gradient in the letters, hollow outlined letters, a shadow, a glow and a
  //      reflection on the words, two columns, stacked letters, four insets and one line, each the file's own property
  const tw = [{ id: "o0r13p01", k: "text", x: 0.5, y: 1.4, w: 4.5, h: 1, paras: [{ t: "Gradient words" }], f: { pt: 40, fw: 700, c: "brand", tfk: "grad", tc2: "deep", tga: 0, tfx: [{ t: "drop", x: 2, y: 2, b: 3, a: 45, c: "dark" }] } },
    { id: "o0r13p02", k: "text", x: 5.2, y: 1.4, w: 4.3, h: 1, paras: [{ t: "Hollow and glowing" }], f: { pt: 36, fw: 700, tfk: "none", tln: "strong", tlw: 1.5, tfx: [{ t: "glow", b: 8, a: 55, c: "brand" }, { t: "refl", a: 40, s: 45, d: 0, b: 0 }] } },
    { id: "o0r13p03", k: "text", x: 0.5, y: 2.7, w: 6, h: 1.6, paras: [{ t: "Two columns of words that run on from the first column into the second one, as a newspaper sets them, with room between." }], f: { pt: 14, cols: 2, cgap: 0.4, ins: [0.2, 0.1, 0.3, 0.05] } },
    { id: "o0r13p04", k: "shape", p: "rect", x: 7, y: 2.7, w: 0.8, h: 2.2, t: "TALL", f: { fill: "#E8F1F8", dir: "stk", wrap: "none", c: "dark" } }];
  const TW = await build(T, null, "Text options", tw), tw2 = TW.parts["ppt/slides/slide2.xml"];
  bad = check(TW.parts, 4);
  ok(!bad.length && /<a:rPr [^>]*><a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0">[^]*?<a:lin ang="0" scaled="0"\/><\/a:gradFill><a:effectLst><a:outerShdw /.test(tw2)
    && /<a:rPr [^>]*><a:ln w="19050"><a:solidFill>[^]*?<\/a:ln><a:noFill\/><a:effectLst><a:glow rad="101600">[^]*?<a:reflection /.test(tw2)
    && /<a:bodyPr wrap="square" lIns="182880" tIns="91440" rIns="274320" bIns="45720"[^>]* numCol="2" spcCol="365760">/.test(tw2) && /vert="wordArtVert"/.test(tw2) && /<a:bodyPr wrap="none"[^>]*vert="wordArtVert"/.test(tw2),
    "text options (R13): a gradient inside the letters and a shadow on them, hollow letters with an outline, a glow and a reflection, as each run's own properties in the file's order; two columns with their room, four insets, stacked letters on one line as the text body's own", bad.join(" | ") || "");
  // 2j. merged shapes (round step R14): a free form is one custom geometry, its runs the sub-paths of one path (a run inside another
  //      is a hole); a line joined to it finds its four sites
  const CM = globalThis.PORTAL.canvas, mo = (p, x, y, w, h, o) => CM.outline({ paths: CM.geom(p, w * 72, h * 72, {}).filter((a) => a[1]).map((a) => a[0]), box: Object.assign({ x, y, w, h }, o || {}) });
  const mg = (op, things, f, id) => CM.merge({ op, things, grid: 0.01, least: 0.05 }).pieces.map((p, i) => ({ id: id + i, k: "shape", p: "free", x: p.x, y: p.y, w: p.w, h: p.h, fp: p.fp, f }));
  const mw = mg("join", [mo("rect", 0.6, 1.5, 1.6, 1.6), mo("ellipse", 1.4, 2.3, 1.6, 1.6)], { fill: "brand", ln: "deep", lw: 1.5 }, "o0r14p0").concat(
    mg("combine", [mo("rect", 3.6, 1.5, 1.8, 1.8), mo("ellipse", 4, 1.9, 1, 1)], { fill: "strong", fx: [{ t: "drop", x: 2, y: 2, b: 4, a: 40, c: "dark" }] }, "o0r14p1"),
    mg("cut", [mo("star5", 6.2, 1.4, 2, 2, { rot: 15 }), mo("ellipse", 6.9, 2.1, 0.6, 0.6), mo("rect", 7.6, 1.3, 1, 0.6)], { fill: "#E8A33D", fill2: "#B8431F", grad: "lin" }, "o0r14p2"),
    mg("split", [mo("rect", 6, 3.7, 1.4, 1.2), mo("ellipse", 6.8, 3.9, 1.4, 1.2)], { fill: "#D9E6F2", ln: "dark", lw: 1 }, "o0r14p3"));
  mw.push({ id: "o0r14pl1", k: "shape", p: "arrow", x: 3, y: 2.4, w: 0.6, h: 0, a2: "tri", j1: { id: mw[0].id, s: 3 }, f: { ln: "dark", lw: 1.5 } });
  const MW = await build(T, null, "Merged shapes", mw), mw2 = MW.parts["ppt/slides/slide2.xml"], cg = (mw2.match(/<a:custGeom>[^]*?<\/a:custGeom>/g) || []).filter((x) => /<a:path w="100000" h="100000">/.test(x));
  bad = check(MW.parts, 4);
  ok(!bad.length && mw.length === 7 && cg.length === 6 && cg.every((x) => (x.match(/<a:path /g) || []).length === 1 && (x.match(/<a:moveTo>/g) || []).length === (x.match(/<a:close\/>/g) || []).length)
    && (cg[1].match(/<a:moveTo>/g) || []).length === 2 && (cg[0].match(/<a:cxn /g) || []).length === 4 && !/<a:cxn /.test(cg[1]) && /<a:stCxn id="\d+" idx="3"\/>/.test(mw2) && !/prst="free"/.test(mw2),
    "merged shapes (R14): each free form is one custom geometry of one path, its runs closed sub-paths (the hole of a combined form a second one); a line joined to a free form names one of its four sites", bad.join(" | ") || J([mw.length, cg.length, cg.map((x) => (x.match(/<a:moveTo>/g) || []).length)]));
  // 2k. edit points, a freeform and a scribble (round step R15): a free form with curves is one custom geometry whose curved sides
  //      are cubic curves; an open run a path of its own, not filled
  const PT = CM.points, wr = (runs, box) => Object.assign({ k: "shape", p: "free" }, PT({ op: "write", runs, box }));
  const ov = PT({ op: "move", runs: PT({ op: "read", p: "ellipse", w: 2, h: 1.6 }), r: 0, i: 1, part: "pt", to: { x: 1, y: -0.5 } }), ed = wr(ov, { x: 0.6, y: 1.6, w: 2, h: 1.6 });
  const ffr = [{ open: true, pts: [{ x: 0, y: 1 }, { x: 0.8, y: 0, ix: 0.8, iy: 0, ox: 1.3, oy: 0, k: 0 }, { x: 1.6, y: 1, ix: 1.6, iy: 0.4, ox: 1.6, oy: 1 }, { x: 2.4, y: 0.2 }] }], ff = wr(ffr, { x: 3.4, y: 1.8, w: 2.4, h: 1 });
  const sc = wr([CM.smooth({ pts: Array.from({ length: 120 }, (_, i) => [i / 40, 0.6 + Math.sin(i / 9) * 0.5]) })], { x: 6.2, y: 1.6, w: 3, h: 1.1 }), sc2 = wr([CM.smooth({ pts: Array.from({ length: 81 }, (_, i) => [0.7 + Math.cos(i / 40 * Math.PI) * 0.7 * (1 + 0.15 * Math.sin(i / 4)), 0.6 + Math.sin(i / 40 * Math.PI) * 0.6]), reach: 0.1 })], { x: 6.8, y: 3.4, w: 1.4, h: 1.2 });
  const pw = [Object.assign(ed, { id: "o0r15p01", f: { fill: "brand", ln: "deep", lw: 1.5 } }), Object.assign(ff, { id: "o0r15p02", f: { ln: "strong", lw: 2.5 } }), Object.assign(sc, { id: "o0r15p03", f: { ln: "#B8431F", lw: 3 } }), Object.assign(sc2, { id: "o0r15p04", f: { fill: "#E8A33D", ln: "dark", lw: 1 } })];
  const PW = await build(T, null, "Edit points", pw), pw2 = PW.parts["ppt/slides/slide2.xml"], cgp = (pw2.match(/<a:custGeom>[^]*?<\/a:custGeom>/g) || []).filter((x) => /<a:path w="100000" h="100000"/.test(x));
  bad = check(PW.parts, 4);
  ok(!bad.length && cgp.length === 4 && /<a:cubicBezTo>/.test(cgp[0]) && /<a:close\/>/.test(cgp[0]) && /<a:path w="100000" h="100000" fill="none"><a:moveTo>[^]*<a:lnTo>[^]*<a:cubicBezTo>/.test(cgp[1]) && !/<a:close\/>/.test(cgp[1])
    && /fill="none"/.test(cgp[2]) && (cgp[2].match(/<a:cubicBezTo>/g) || []).length >= 4 && !/fill="none"/.test(cgp[3]) && /<a:cubicBezTo>[^]*<a:close\/>/.test(cgp[3]),
    "edit points (R15): an oval with a point moved is one closed path of curves; a freeform left open a path that is not filled, its straight sides lines, its curved ones curves; a scribble a few curves, open or closed and filled", bad.join(" | ") || J(cgp.map((x) => x.length)));
  // 2k-2. a shape with depth (plan step SH10): ONE freeform, its front a path and each face a path of its own with the format's own shade
  //       (lighten, lighten less, darken, darken less), never a group; a gradient front keeps its fill (observation 238)
  const dp = [{ id: "o0sh10p1", k: "shape", p: "podium", x: 0.6, y: 1.6, w: 2.4, h: 1.6, t: "Winners", f: { fill: "brand" } }, { id: "o0sh10p2", k: "shape", p: "foldRibbon", x: 3.4, y: 1.6, w: 2.4, h: 1.4, f: { fill: "#E8A33D", fill2: "#B8431F", grad: "lin" } }];
  const DP = await build(T, null, "Depth", dp), dp2 = DP.parts["ppt/slides/slide2.xml"], cgd = (dp2.match(/<a:custGeom>[^]*?<\/a:custGeom>/g) || []).filter((x) => /w="100000"/.test(x));
  bad = check(DP.parts, 4);
  ok(!bad.length && cgd.length === 2 && !/<p:grpSp>/.test(dp2) && /<a:path w="100000" h="100000" fill="lightenLess">/.test(cgd[0]) && /<a:path w="100000" h="100000" fill="darkenLess">/.test(cgd[0]) && /fill="darken">/.test(cgd[1]) && (cgd[0].match(/<a:cxn /g) || []).length >= 3 && /<a:gradFill/.test(dp2),
    "a shape with depth (SH10): one freeform of the format, its front a path and its faces paths with the format's own shades, its own connection sites; no group", bad.join(" | ") || J(cgd.map((x) => x.slice(0, 300))));
  // 2k-3. a shape that fills to a figure (plan step SH7): the shape pale with the figure as its words, and its filled part a freeform at that
  //       day's figure (the canvas's own merge of its outline with the lower share of its box)
  const fgo = [{ id: "o0sh7fp1", k: "shape", p: "ellipse", x: 0.6, y: 1.6, w: 2, h: 2, kf: { v: 50 }, f: { fill: "#2B7BD8" } }];
  const FG = await build(T, null, "Fills", fgo), fg2 = FG.parts["ppt/slides/slide2.xml"];
  bad = check(FG.parts, 4);
  const fgFree = (fg2.match(/<a:custGeom>[^]*?<\/a:custGeom>/g) || []).filter((x) => /w="100000"/.test(x)), fgOff = [...fg2.matchAll(/<a:off x="(\d+)" y="(\d+)"\/><a:ext cx="(\d+)" cy="(\d+)"/g)].map((m) => m.slice(1).map(Number));
  ok(!bad.length && /prst="ellipse"/.test(fg2) && /<a:alpha val="25000"\/>/.test(fg2) && />50%</.test(fg2) && fgFree.length === 1 && fgOff.some((o) => Math.abs(o[3] - 914400) < 20000 && Math.abs(o[1] - (1.6 + 1) * 914400) < 20000),
    "a shape that fills to a figure (SH7): the shape pale with its figure as words, its filled part one freeform as high as the figure's share, at the foot of the shape", bad.join(" | ") || J([fgFree.length, fgOff]));
  // 2l. the list of everything (round step R16): a thing's own name is the shape's name in the file; a hidden thing is left out; an icon
  //      of one's own that holds a line and a filled mark is one freeform whose filled part draws no line and whose line is not filled
  if (globalThis.PORTAL.icons && globalThis.PORTAL.icons.take) globalThis.PORTAL.icons.take({ v: "t", icons: [["u-mine", "", "", ['<path d="M4 12L20 12"/>', '<path d="M8 8L16 8L16 16L8 16Z" fill="currentColor" stroke="none"/>'], "mine", "Mine"]] });
  const lw = [{ id: "o0r16p01", k: "shape", p: "rect", x: 0.6, y: 1.6, w: 2, h: 1, nm: "Corner badge", f: { fill: "brand" } }, { id: "o0r16p02", k: "shape", p: "ellipse", x: 3, y: 1.6, w: 2, h: 1, hide: 1, nm: "Gone mark", f: { fill: "strong" } },
    { id: "o0r16p03", k: "icon", ic: "u-mine", iw: 2, x: 6, y: 1.6, w: 1, h: 1, nm: "My icon", f: { c: "deep" } }];
  const LW = await build(T, null, "Everything", lw), lw2 = LW.parts["ppt/slides/slide2.xml"];
  bad = check(LW.parts, 4);
  const lwI = (/<p:sp><p:nvSpPr><p:cNvPr id="\d+" name="My icon"[^]*?<\/p:sp>/.exec(lw2) || [""])[0];
  ok(!bad.length && /name="Corner badge"/.test(lw2) && !/Gone mark/.test(lw2) && (lw2.match(/prst="ellipse"/g) || []).length === 0 && /<a:path w="2400" h="2400" fill="none">/.test(lwI) && /<a:path w="2400" h="2400" stroke="0">/.test(lwI) && /<a:solidFill>[^]*<a:ln w=/.test(lwI),
    "the list of everything (R16): a thing's own name is its shape's name; a hidden thing is left out; an icon of one's own with a line and a filled mark is one freeform, its mark filled with no line, its line not filled", bad.join(" | ") || lwI.slice(0, 400));
  const JD = await build(T, null, "Joined lines", jn);
  bad = check(JD.parts, 4);
  ok(!bad.length && /<a:stCxn /.test(JD.parts["ppt/slides/slide2.xml"]), "a deck with joined lines: whole as a presentation program wants it (each connection in its connector's own properties, naming a shape or a picture of the slide and one of its sites)", bad.join(" | "));
  { const s2j = JD.parts["ppt/slides/slide2.xml"], tid = (/<p:graphicFrame><p:nvGraphicFramePr><p:cNvPr id="(\d+)"/.exec(s2j) || [])[1], brk = (fn) => { const b = Object.assign({}, JD.parts); b["ppt/slides/slide2.xml"] = fn(s2j); return check(b, 4).join(" | "); };
    const m1 = brk((x) => x.replace(/(<a:endCxn id="\d+" idx=")0(")/, "$17$2")), m2 = brk((x) => x.replace(/<a:stCxn id="\d+"/, '<a:stCxn id="' + tid + '"')), m3 = brk((x) => x.replace(/<a:stCxn id="\d+"/, '<a:stCxn id="9999"')),
      m4 = brk((x) => x.replace(/<p:cNvCxnSpPr>(<a:stCxn [^>]*\/>)(<a:endCxn [^>]*\/>)<\/p:cNvCxnSpPr>/, "<p:cNvCxnSpPr>$2$1</p:cNvCxnSpPr>")), m5 = brk((x) => x.replace(/<p:cNvCxnSpPr>(<a:stCxn [^>]*\/>)/, "<p:cNvCxnSpPr>").replace("<p:nvPr/></p:nvCxnSpPr>", '<p:nvPr><a:stCxn id="2" idx="0"/></p:nvPr></p:nvCxnSpPr>'));
    ok(/joined to site 7 of the shape \d+, which has/.test(m1) && /a <p:graphicFrame>, which has no connection sites/.test(m2) && /the shape 9999, which is not on the slide/.test(m3) && /<a:stCxn> stands after <a:endCxn>/.test(m4) && /<a:stCxn> stands in <p:nvPr>/.test(m5),
      "a broken connection is said: a site the shape does not have, a table's frame, a shape that is not on the slide, the end before the start, a connection outside the connector's own properties", [m1, m2, m3, m4, m5].join(" || ").slice(0, 600)); }
  // 2f. what a click on a thing does (plan step S14c; decision 605): a show, a hide and a show-or-hide are the presentation format's own triggers (an
  //     interactive sequence started by a click on the thing, a Fade in, a Fade out, or both on its two clicks); a go to a slide the file
  //     holds is the thing's own hyperlink to that slide; a highlight and a page have no twin, and are counted. A group is clicked, shown
  //     and hidden as one shape; a thing and its note together; a live chart drawn by the caller is one group a click can name
  const clk = [
    { id: "o0000tr1", k: "shape", p: "rect", x: 0.5, y: 1.3, w: 1.5, h: 0.6, paras: [{ t: "Show it" }], on: { do: "show", things: ["o0000tr9"] } },
    { id: "o0000tr2", k: "shape", p: "ellipse", x: 2.2, y: 1.3, w: 1, h: 0.6, on: { do: "toggle", things: ["o0000tr3"] } },
    { id: "o0000tr3", k: "shape", p: "rect", x: 3.5, y: 1.3, w: 1, h: 0.6, g: 5, f: { fill: "brand" } }, { id: "o0000tr4", k: "shape", p: "rect", x: 4.6, y: 1.3, w: 1, h: 0.6, g: 5, f: { fill: "strong" } },
    { id: "o0000tr5", k: "pic", src: PNG, x: 6, y: 1.3, w: 1, h: 0.6, on: { do: "hide", things: ["o0000tr5"] } },
    { id: "o0000tr6", k: "shape", p: "rect", x: 0.5, y: 2.4, w: 1.5, h: 0.6, paras: [{ t: "Next" }], on: { go: "slide", to: "slide-next" } },
    { id: "o0000tr7", k: "shape", p: "rect", x: 2.2, y: 2.4, w: 1.5, h: 0.6, on: { do: "highlight", things: ["o0000tr9"] } },
    { id: "o0000tr8", k: "shape", p: "rect", x: 4, y: 2.4, w: 0.6, h: 0.6, on: { go: "page", to: "chargeback" } },
    { id: "o0000tr9", k: "text", x: 0.5, y: 3.4, w: 4, h: 0.6, paras: [{ t: "Shown by a click" }], memo: "and its note" },
    { id: "o0000trc", k: "chart", x: 5, y: 2.4, w: 3, h: 1.6, from: "people", std: "pe-drawn" },
    { id: "o0000trd", k: "shape", p: "rect", x: 8.2, y: 2.4, w: 1, h: 0.6, on: { do: "show", things: ["o0000trc"] } },
    { id: "o0000tre", k: "shape", p: "actionButtonForwardNext", x: 8.2, y: 3.4, w: 0.8, h: 0.6, on: { go: "rel", to: "next" } }];      // an action button with its action (plan step SH1)
  const trOpt = { link: (to) => to === "slide-next" ? "slide3.xml" : "", drawn: (q, ids) => q.std === "pe-drawn" ? { xml: '<p:sp><p:nvSpPr><p:cNvPr id="' + ids.next() + '" name="Column"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr/><p:txBody><a:bodyPr/><a:lstStyle/><a:p><a:r><a:t>Drawn chart</a:t></a:r></a:p></p:txBody></p:sp>', rels: "" } : null };
  const TR = await build(T, null, "Clicks", clk, trOpt), trPage = build.last;
  bad = check(TR.parts, 4);
  ok(!bad.length, "a deck with clicks on things: whole as a presentation program wants it (every shape an effect names on its slide, a hyperlink to a slide by the slide's own relation, the order a presentation program reads)", bad.join(" | "));
  {
    const s2r = TR.parts["ppt/slides/slide2.xml"], X2 = parse(s2r, "slide2"), idOf = (e) => (find(e, "p:cNvPr")[0] || { attrs: {} }).attrs.id, tops = find(X2, "p:spTree")[0].kids;
    const atXY = (x, y) => idOf(tops.find((e) => { const o = find(e, "a:off")[0]; return !!o && o.attrs.x === String(Math.round(x * 914400)) && o.attrs.y === String(Math.round(y * 914400)); }) || {});
    const seqs = find(X2, "p:seq").map((q) => { const c = q.kids.find((k) => k.name === "p:cTn"); return { src: (find(c.kids.find((k) => k.name === "p:stCondLst"), "p:spTgt")[0] || { attrs: {} }).attrs.spid,
      groups: c.kids.find((k) => k.name === "p:childTnLst").kids.filter((k) => k.name === "p:par").map((g) => find(g, "p:cTn").filter((t) => t.attrs.presetClass).map((t) => t.attrs.presetClass + ":" + (find(t, "p:spTgt")[0] || { attrs: {} }).attrs.spid)) }; });
    const tBtn = atXY(0.5, 1.3), ell = atXY(2.2, 1.3), tGrp = atXY(3.5, 1.3), pic = atXY(6, 1.3), tNext = atXY(0.5, 2.4), tChart = atXY(5, 2.4), lastBtn = atXY(8.2, 2.4), tShow = atXY(0.5, 3.4), tNote = atXY(0.5, 4);
    const exp = [{ src: tBtn, groups: [["entr:" + tShow, "entr:" + tNote]] }, { src: ell, groups: [["entr:" + tGrp], ["exit:" + tGrp]] }, { src: pic, groups: [["exit:" + pic]] }, { src: lastBtn, groups: [["entr:" + tChart]] }];
    const kinds = { grp: tops.find((e) => idOf(e) === tGrp), chart: tops.find((e) => idOf(e) === tChart) };
    const hl = (/<p:cNvPr id="(\d+)"[^>]*><a:hlinkClick r:id="([^"]+)" action="ppaction:\/\/hlinksldjump"\/><\/p:cNvPr>/.exec(s2r) || []), rel2 = TR.parts["ppt/slides/_rels/slide2.xml.rels"];
    ok(/<p:cNvPr id="\d+" name="[^"]*"><a:hlinkClick r:id="" action="ppaction:\/\/hlinkshowjump\?jump=nextslide"\/><\/p:cNvPr>/.test(s2r) && /prst="actionButtonForwardNext"/.test(s2r),
      "an action button with its action (SH1): the presentation format's own button, its click the format's own jump to the next slide, with no address of its own");
    ok(J(seqs) === J(exp) && /nodeType="interactiveSeq"/.test(s2r) && /evt="onClick"/.test(s2r) && /<p:bldLst>/.test(s2r) && s2r.indexOf("</p:clrMapOvr>") < s2r.indexOf("<p:timing>") && !!tChart && !!tGrp
      && kinds.grp && kinds.grp.name === "p:grpSp" && kinds.chart && kinds.chart.name === "p:grpSp" && [tBtn, ell, pic, tNext, lastBtn, tShow, tNote].every(Boolean),
      "a show, a show-or-hide (its two clicks: in, then out) and a hide are a presentation program's triggers, each an interactive sequence started by a click on its thing, with a Fade in or out on each thing it names: a text and its note together, a group as one shape, a live chart as the one group it is written as, a thing hiding itself", J(seqs) + " | want " + J(exp));
    ok(hl[1] === tNext && new RegExp('Id="' + hl[2] + '" Type="[^"]*/slide" Target="slide3.xml"').test(rel2) && trPage.clicks === 2,
      "a go to a slide the file holds is the thing's own hyperlink to that slide; a highlight and a go to a page have no twin and are counted (2)", J([hl.slice(1), trPage.clicks]));
  }
  // 2g. things that follow a driver (plan step L1; the owner's observation 97): the file asks the motion engine's twin and writes every
  //     follower in its finished state and every controller as plain shapes and words at its end, and says so; a slide with no motion
  //     says nothing
  {
    const mv = C.clean({ v: 1, slides: { s0001: { objs: [{ id: "oslider1", k: "ctl", x: 1, y: 4.4, w: 4, h: 0.6, ck: "slider", nm: "Month", list: ["Jan", "Feb", "Mar"], at: 0 },
      { id: "otext001", k: "text", x: 1, y: 1.4, w: 3, h: 0.8, paras: [{ t: "1,204 tickets" }], mo: { by: { d: "ctl", id: "oslider1" }, f: [{ p: "count", a: 0, b: 1204 }] } },
      { id: "oshape01", k: "shape", p: "ellipse", x: 6, y: 2, w: 1, h: 1, f: { fill: "grey" }, mo: { by: { d: "time", how: "loop", s: 2 }, f: [{ p: "size", a: 1, b: 2 }, { p: "colour", a: "grey", b: "#FF8800" }, { p: "fade", a: 20, b: 60 }] } }] } } }, "slide").slides.s0001.objs;
    const M1 = await P.objects(mv, { theme: T, files, name: "moves" }), M0 = await P.objects([{ id: "oplain01", k: "shape", p: "rect", x: 1, y: 1, w: 1, h: 1 }], { theme: T, files, name: "still" });
    const E2 = (v) => String(Math.round(v * 914400));
    ok(mv.length === 3 && M1.moved.length === 2 && /finished state/.test(M1.moved[0]) && /controller/.test(M1.moved[1]) && M0.moved.length === 0 && !M1.left.length,
      "a slide with motion: the file asks the motion engine's twin and says what stands finished; a slide with none says nothing", J([M1.moved, M1.left]));
    ok(M1.xml.indexOf("1,204 tickets") > 0 && M1.xml.indexOf("Month: Mar") > 0 && /FF8800/.test(M1.xml) && M1.xml.indexOf('<a:off x="' + E2(5.5) + '" y="' + E2(1.5) + '"/><a:ext cx="' + E2(2) + '" cy="' + E2(2) + '"/>') > 0 && /<a:alpha val="60000"\/>/.test(M1.xml),
      "each follower in its finished state (the figure at its end, the size about its middle, the colour and the opacity at their end), the controller at its last value with its name", M1.xml.slice(0, 300));
  }
  // 2h. recipes, "When … then …" (plan step L2; mock section 7: "click recipes become the format's own triggers"): the file asks the
  //     recipes' twin: a recipe on a click is the format's own trigger on that thing (Grow/Shrink, Spin, Fill Color, a Fade out, another
  //     thing's entrance), joined to the first click of S14c's own show on the same thing; every other recipe stands finished; said
  {
    const rv = C.clean({ v: 1, slides: { s0001: { objs: [
      { id: "obox0001", k: "shape", p: "rect", x: 1, y: 1, w: 1, h: 1, f: { fill: "grey" }, on: { do: "show", things: ["onote001"] }, rc: [{ w: "click", t: "grow", v: 150 }, { w: "click", t: "colour", c: "#FF8800" }, { w: "over", t: "glow" }] },
      { id: "onote001", k: "text", x: 3, y: 1, w: 3, h: 0.6, paras: [{ t: "A note" }] },
      { id: "ospin001", k: "shape", p: "ellipse", x: 1, y: 3, w: 1, h: 1, rc: [{ w: "click", t: "turn", v: 90 }, { w: "click", t: "show", do: "show", things: ["ofig0001"] }] },
      { id: "ofig0001", k: "text", x: 3, y: 3, w: 3, h: 0.8, paras: [{ t: "1,284 tickets closed" }], rc: [{ w: "in", t: "count" }, { w: "in", t: "path", pa: "line", dx: 1, dy: 0 }] }] } } }, "slide").slides.s0001.objs;
    const R1 = await P.objects(rv, { theme: T, files, name: "recipes" }), E2 = (v) => String(Math.round(v * 914400)), tm = R1.timing || "";
    const seqs = (tm.match(/nodeType="interactiveSeq"/g) || []).length, cls = (tm.match(/presetClass="(\w+)" presetSubtype="0"[^>]*nodeType="(\w+)"/g) || []).length;
    ok(rv.length === 4 && rv[0].rc.length === 3 && seqs === 2 && /presetID="6" presetClass="emph"/.test(tm) && /<p:by x="150000" y="150000"\/>/.test(tm) && /presetID="1" presetClass="emph"/.test(tm) && /<a:srgbClr val="FF8800"\/>/.test(tm) && /presetID="8" presetClass="emph"/.test(tm) && /<p:animRot by="5400000">/.test(tm)
      && (tm.match(/presetClass="entr"/g) || []).length === 2 && !/presetClass="exit"/.test(tm) && R1.clicks === 0,
      "recipes on a click: the format's own triggers on the thing clicked (Grow/Shrink to 150 %, Fill Color, Spin by 90°, another thing's entrance), each thing one interactive sequence that S14c's own show joins", tm.slice(0, 300));
    ok(R1.xml.indexOf("1,284 tickets closed") > 0 && R1.xml.indexOf('<a:off x="' + E2(4) + '" y="' + E2(3) + '"/>') > 0 && R1.moved.some((t) => /2 recipes on a click are|3 recipes on a click are|4 recipes on a click are/.test(t)) && R1.moved.some((t) => /stand in their finished state/.test(t)),
      "every other recipe stands in its finished state (the figure counted to its number, the path at its end) and the file says which are triggers and which stand finished", J(R1.moved));
  }
  // 2n. how a thing comes in on its step and goes out after it (plan step ST1; the owner's observations 174 and 191): a slide written
  //     whole has its steps as the clicks of the file's own main sequence: on a step's click the things that come in play the format's
  //     own entrance, those whose last step was the one before its own exit; when each starts is the canvas's rule; said. A slide per
  //     step (`enter` not asked) holds no such sequence
  {
    const sh = (id, x, o) => Object.assign({ id, k: "shape", p: "rect", x, y: 2, w: 1, h: 1, f: { fill: "grey" } }, o);
    const ev = C.clean({ v: 1, slides: { s0001: { objs: [
      { id: "ostrip01", k: "steps", x: 0.5, y: 0.5, w: 9, h: 0.45, steps: [{ id: "sa" }, { id: "sb" }], tm: "after" },
      sh("oin00001", 1, { shows: ["sa"], se: { in: "fly", from: "t", out: "zoom" } }), sh("oin00002", 3, { shows: ["sa"], se: { in: "wipe", from: "r", d: 0.5, s: 1 } }),
      sh("oin00003", 5, { shows: ["sb"], se: { in: "draw" } }), sh("oin00004", 7, { shows: ["sb"], se: { in: "rise" } }), sh("oin00005", 8.5, { shows: ["sb"] }),
      { id: "otx00001", k: "text", x: 1, y: 4, w: 4, h: 0.5, paras: [{ t: "Letters" }], shows: ["sb"], se: { in: "type", out: "split" } }] } } }, "slide").slides.s0001.objs;
    const E1 = await P.objects(ev, { theme: null, files: {}, name: "en1", enter: true }), tm = E1.timing, E0 = await P.objects(ev, { theme: null, files: {}, name: "en0" });
    const pars = tm.split('<p:cond delay="indefinite"/>').length - 1, fx = [...tm.matchAll(/presetID="(\d+)" presetClass="(\w+)" presetSubtype="(\d+)" fill="hold" grpId="0" nodeType="(\w+)"><p:stCondLst><p:cond delay="(\d+)"\/>/g)].map((m) => m.slice(1, 6).join(":"));
    ok(/nodeType="mainSeq"/.test(tm) && (tm.match(/nodeType="mainSeq"/g) || []).length === 1 && pars === 2 && /<p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt\/><\/p:tgtEl>/.test(tm),
      "entrances on steps: one main sequence, a click a step that has something coming in or going out", J([pars, tm.length]));
    ok(J(fx) === J(["2:entr:1:clickEffect:0", "22:entr:2:withEffect:1100", "53:exit:16:clickEffect:0", "22:entr:8:withEffect:0", "42:entr:0:withEffect:600", "22:entr:8:withEffect:1200"]),
      "step 1: a Fly In from the top on the click, then the Wipe from the right once it has ended and waited half a second; step 2: the first thing's zoom out, an outline drawn as a Wipe, a Rise, letters one by one, each after the one before", J(fx));
    ok(/ppt_y<\/p:attrName>[\s\S]*?<p:strVal val="0-#ppt_h\/2"\/>[\s\S]*?<p:strVal val="#ppt_y"\/>/.test(tm) && /filter="wipe\(right\)"><p:cBhvr><p:cTn id="\d+" dur="1000"\/>/.test(tm) && /<p:iterate type="lt">/.test(tm) && /transition="out" filter="fade"/.test(tm) && /<p:strVal val="hidden"\/>/.test(tm),
      "each is the format's own effect: the place animated from above the slide, the wipe a second long, the letters iterated, the exit ending hidden");
    ok(E1.moved.some((t) => /^6 things come in or go out by the file’s own effects, a click a step\. An outline that draws itself is a wipe in the file\.$/.test(t)) && !/mainSeq/.test(E0.timing || "") && !E0.moved.some((t) => /come in/.test(t)),
      "the file says so; a slide not written whole holds no such sequence", J([E1.moved, (E0.timing || "").length]));
    const ids = [...tm.matchAll(/<p:cTn id="(\d+)"/g)].map((m) => +m[1]);
    ok(new Set(ids).size === ids.length && (tm.match(/<p:par>/g) || []).length === (tm.match(/<\/p:par>/g) || []).length && (tm.match(/<p:childTnLst>/g) || []).length === (tm.match(/<\/p:childTnLst>/g) || []).length, "every time node has its own id and every element is closed");
  }
  // 2o. the script is the steps, the arrows are the steps (plan steps TD2 and TD5): steps made by PORTAL.stepby are ordinary steps, so a slide
  //     written whole has them as the clicks of the file's own main sequence, in the script's or the arrows' order; the strip's `by` is kept
  {
    new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "phrase.js"), "utf8"))(globalThis, globalThis);
    new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "stepby.js"), "utf8"))(globalThis, globalThis);
    const SB = globalThis.PORTAL.stepby, sh = (id, x, nm) => ({ id, k: "shape", p: "rect", x, y: 2, w: 1, h: 1, f: { fill: "grey" }, nm, se: { in: "fade" } });
    for (const by of ["say", "arrows"]) {
      const strip = { id: "ostrip01", k: "steps", x: 0.5, y: 0.5, w: 9, h: 0.45, steps: [{ id: "sa" }], by }, things = [sh("ocost001", 1, "Cost"), sh("ospend01", 4, "Spend"), sh("ofore001", 7, "Forecast")];
      const lines = [{ id: "oln00001", k: "shape", p: "line", x: 2, y: 2.5, w: 5, h: 0.01, j1: { id: "ofore001", s: 0 }, j2: { id: "ocost001", s: 0 } }];
      const r = by === "say" ? SB.script({ text: "Forecast first.\nThen the cost.", things: things.map((t) => ({ id: t.id, names: [t.nm] })) }) : null;
      const a = by === "arrows" ? SB.arrows({ things, lines: [{ id: "oln00001", a: "ofore001", b: "ocost001" }] }) : null;
      let n = 0; SB.put(strip, things, r ? r.steps : a.lit.map(() => ({})), r ? r.lit : a.lit, r ? r.pk : [], () => "sn" + (++n));
      const objs = C.clean({ v: 1, slides: { s0001: { objs: [strip].concat(things, by === "arrows" ? lines : []) } } }, "slide").slides.s0001.objs;
      const W = await P.objects(objs, { theme: null, files: {}, name: "td-" + by, enter: true }), tm = W.timing || "", pars = tm.split('<p:cond delay="indefinite"/>').length - 1;
      const order = [...tm.matchAll(/<p:spTgt spid="(\d+)"/g)].map((m) => +m[1]), st = objs.filter((q) => q.k === "steps")[0];
      ok(st && st.by === by && st.steps.length === 2 && pars === 2 && /nodeType="mainSeq"/.test(tm) && order.length >= 2 && order[0] !== order[order.length - 1] && !objs.filter((q) => q.id === "ospend01")[0].shows,
        "TD" + (by === "say" ? "2" : "5") + ": steps made " + (by === "say" ? "from the script" : "from the arrows") + " are the file's own clicks, two steps, the thing named first or the arrow's start first; the strip keeps `by`; a thing named nowhere stands outside the steps", J([st && st.by, pars, order]));
    }
  }
  // 2p. the camera and things that travel (plan steps FX1 and F1): a slide a stop as its view sees it (PORTAL.camera.frame with the canvas's own
  //     scaling), its things named alike from stop to stop; where things travel, a thing carries one name on every slide (PORTAL.travel.named):
  //     the names the format's morph moves by
  {
    for (const f of ["camera.js", "travel.js"]) new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", f), "utf8"))(globalThis, globalThis);
    const CAM = globalThis.PORTAL.camera, TV = globalThis.PORTAL.travel, S = { w: 10, h: 5.625 };
    const objs = C.clean({ v: 1, slides: { s0001: { objs: [{ id: "ostrip01", k: "steps", x: 0.5, y: 5, w: 9, h: 0.45, steps: [{ id: "sa", cm: { x: 7.5, y: 4.2, z: 2 } }, { id: "sb" }] }, { id: "ohero001", k: "shape", p: "rect", x: 7, y: 4, w: 1, h: 0.5, f: { fill: "grey" }, nm: "Hero", shows: ["sa"] }] } } }, "slide").slides.s0001.objs;
    const st = objs.filter((q) => q.k === "steps")[0], mine = objs.filter((q) => q.k !== "steps"), v = CAM.view(st.steps[0].cm, [], S);
    const seen = CAM.frame(mine, v, S, C.scaleObj).map((q) => Object.assign(q, { nm: "!!" + q.id })), W1 = await P.objects(seen, { theme: null, files: {}, name: "cam-1" }), W2 = await P.objects(mine.map((q) => Object.assign({}, q, { nm: "!!" + q.id })), { theme: null, files: {}, name: "cam-2" });
    const off = (x) => (/<a:off x="(\d+)" y="(\d+)"\/><a:ext cx="(\d+)" cy="(\d+)"/.exec(x) || []).slice(1).map(Number), o1 = off(W1.xml), o2 = off(W2.xml);
    ok(st.steps[0].cm.z === 2 && !st.steps[1].cm && o1[2] === o2[2] * 2 && o1[3] === o2[3] * 2 && o1[0] !== o2[0] && /name="!!ohero001"/.test(W1.xml) && /name="!!ohero001"/.test(W2.xml),
      "FX1: a slide a stop: the thing twice as large in the stop that zooms to two, one name on both slides for the format's morph", J([o1, o2]));
    const tA = TV.named([{ id: "oaaaaaa1", k: "shape", p: "rect", x: 1, y: 1, w: 1, h: 1, nm: "Hero", f: { fill: "grey" } }]), tB = TV.named([{ id: "obbbbbb1", k: "shape", p: "rect", x: 5, y: 2, w: 3, h: 2, nm: "Hero", f: { fill: "grey" } }]);
    const X1 = await P.objects(tA, { theme: null, files: {}, name: "tv-1" }), X2 = await P.objects(tB, { theme: null, files: {}, name: "tv-2" }), n1 = /name="(!![^"]+)"/.exec(X1.xml), n2 = /name="(!![^"]+)"/.exec(X2.xml);
    ok(n1 && n2 && n1[1] === n2[1], "F1: where things travel, the same thing carries one name on two slides", J([n1 && n1[1], n2 && n2[1]]));
  }
  // 2r. one endless canvas in the file (plan step AL7b; the owner's observation 176, "in a file the places as slides with morph"): every
  //     place's shapes named "!!m<place>-…" (PORTAL.deckfile.mapNames), each slide carrying its neighbour copied at the difference of the
  //     two places (PORTAL.deckfile.beside: moved, ids renumbered after its own, a picture's relationship copied), a whole map whose
  //     things carry the same names, scaled; the deck whole as a presentation program wants it
  {
    const K = await P.pkg({ theme: null, title: "A map", files, ground: null }), sl = K.slides, out = {}; let n = 0;
    const add = (x, rels) => { n++; out["ppt/slides/slide" + n + ".xml"] = x; out["ppt/slides/_rels/slide" + n + ".xml.rels"] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + rels + "</Relationships>"; };
    const thingsA = [{ id: "oaaa0r01", k: "shape", p: "rect", x: 1, y: 1, w: 2, h: 1, f: { fill: "grey" }, nm: "!!m1-oaaa0r01" }, { id: "oaaa0r02", k: "pic", src: PNG, x: 4, y: 1, w: 1.6, h: 1, fit: "fill", nm: "!!m1-oaaa0r02" }, { id: "oaaa0r03", k: "text", x: 1, y: 3, w: 4, h: 1, paras: [{ t: "Place one" }] }];
    const thingsB = [{ id: "obbb0r01", k: "shape", p: "ellipse", x: 2, y: 2, w: 1, h: 1, f: { fill: "brand" }, nm: "!!m2-obbb0r01" }];
    const A = await P.objects(thingsA, { theme: null, files: {}, name: "mapA" }), B = await P.objects(thingsB, { theme: null, files: {}, name: "mapB" });
    const media = {}; A.media.concat(B.media).forEach((m) => { media["ppt/media/" + m.name] = Buffer.from(m.bytes); });
    const XA = P.mapNames(sl.content.xml.replace("@@SHAPES@@", A.xml), "m1"), XB = P.mapNames(sl.content.xml.replace("@@SHAPES@@", B.xml), "m2"), rA = sl.content.rels + A.rels, rB = sl.content.rels + B.rels;
    const SA = P.beside(XA, rA, [{ xml: XB, rels: rB, dx: 10.16, dy: 0, tag: "m2" }]), SB = P.beside(XB, rB, [{ xml: XA, rels: rA, dx: -10.16, dy: 0, tag: "m1" }]);
    const names = (x) => [...x.matchAll(/<p:cNvPr id="\d+" name="([^"]+)"/g)].map((m) => m[1]).filter((v) => /^!!m/.test(v)).sort();
    const offOf = (x, nm) => { const at = x.indexOf('name="' + nm + '"'); return at < 0 ? null : (/<a:off x="(-?\d+)" y="(-?\d+)"/.exec(x.slice(at)) || []).slice(1).map(Number); };
    const embeds = (x, r) => [...x.matchAll(/r:embed="([^"]+)"/g)].every((m) => r.indexOf('Id="' + m[1] + '"') >= 0);
    const tA = names(XA), all = names(SA.xml);
    ok(tA.length === 3 && tA.indexOf("!!m1-oaaa0r01") >= 0 && tA.some((v) => /^!!m1-\d+$/.test(v)) && J(all) === J(names(SB.xml)) && all.length === 4,
      "AL7b: every place's shape one name \"!!m<place>-…\" (a thing's own kept, else its id); both slides hold the same four names, the format's morph pairs them", J([tA, all]));
    const bA = offOf(SA.xml, "!!m2-obbb0r01"), bB = offOf(SB.xml, "!!m2-obbb0r01"), aA = offOf(SA.xml, "!!m1-oaaa0r01"), aB = offOf(SB.xml, "!!m1-oaaa0r01");
    ok(bA && bB && aA && aB && bA[0] - bB[0] === Math.round(10.16 * 914400) && aA[0] - aB[0] === Math.round(10.16 * 914400) && bA[1] === bB[1],
      "AL7b: a neighbour stands beside the slide at the difference of the two places' boxes (10.16 inches to the right, and back)", J([aA, aB, bA, bB]));
    ok(embeds(SB.xml, SB.rels) && /rIdBm1/.test(SB.rels) && SB.xml.indexOf('name="!!m1-oaaa0r02"') > 0, "AL7b: a neighbour's picture is copied with its relationship under a new id, the media shared by name", SB.rels.slice(-300));
    const Fm = { k: 0.4, x: 0.5, y: 1 }, whole = await P.objects(thingsA.map((q) => C.scaleObj(JSON.parse(JSON.stringify(q)), Fm)).concat(thingsB.map((q) => C.scaleObj(JSON.parse(JSON.stringify(q)), { k: 0.4, x: 4.6, y: 1 }))).concat([{ id: "title", k: "title", x: 0.4, y: 0.3, w: 9.2, h: 0.5, t: "The whole map" }]), { theme: null, files: {}, name: "whole", ph: { title: 'type="title"' } });
    whole.media.forEach((m) => { media["ppt/media/" + m.name] = Buffer.from(m.bytes); });
    const wo = offOf(whole.xml, "!!m1-oaaa0r01");
    ok(wo && wo[0] === Math.round((0.5 + 1 * 0.4) * 914400) && whole.xml.indexOf('name="!!m2-obbb0r01"') > 0 && /The whole map/.test(whole.xml), "AL7b: the whole map: each place's things scaled into its box under the same names, its title the layout's", J(wo));
    add(sl.cover.xml.replace("@@TITLE@@", "A map").replace("@@BYLINE@@", ""), sl.cover.rels); add(SA.xml, SA.rels); add(SB.xml, SB.rels);
    add(sl.content.xml.replace("@@SHAPES@@", whole.xml), sl.content.rels + whole.rels); add(sl.closing.xml, sl.closing.rels);
    let ids = "", rels = "", types = "";
    for (let k = 1; k <= n; k++) { ids += '<p:sldId id="' + (255 + k) + '" r:id="rIdSlide' + k + '"/>'; rels += '<Relationship Id="rIdSlide' + k + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide' + k + '.xml"/>'; types += '<Override PartName="/ppt/slides/slide' + k + '.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>'; }
    Object.keys(K.parts).forEach((p) => { const v = K.parts[p]; out[p] = typeof v === "string" ? v.replace("@@SLIDE_IDS@@", ids).replace("@@SLIDE_RELS@@", rels).replace("@@SLIDE_TYPES@@", types) : Buffer.from(v); });
    out["ppt/presentation.xml"] = out["ppt/presentation.xml"].replace("</p:presentation>", P.sections([{ name: "A map", n: 5 }]) + "</p:presentation>");
    Object.assign(out, media);
    const bM = check(out, 5);
    ok(!bM.length, "AL7b: a deck of two places and the whole map: every id once, every rel its part, every slide in a section, as a presentation program wants it", bM.join(" | "));
    globalThis.AL7B_DECK = out;
  }
  // 2q. a recorded pace (plan step ST8; the owner's observation 174, S10 "File keeps: fully: the format's own rehearsed timings"): a strip
  //     with `rp` writes its steps as one group that starts with the slide, each step at the time the pace says, no click; without, clicks
  {
    new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "steptime.js"), "utf8"))(globalThis, globalThis);
    const sh = (id, x, sw) => ({ id, k: "shape", p: "rect", x, y: 2, w: 1, h: 1, f: { fill: "grey" }, shows: [sw], se: { in: "fade" } });
    const strip = (rp) => Object.assign({ id: "ostrip02", k: "steps", x: 0.5, y: 0.5, w: 9, h: 0.45, steps: [{ id: "sa", s: 4 }, { id: "sb", s: 7 }] }, rp ? { rp: 1, r0: 2 } : {});
    const objsOf = (rp) => C.clean({ v: 1, slides: { s0001: { objs: [strip(rp), sh("oaaa0001", 1, "sa"), sh("obbb0001", 4, "sb")] } } }, "slide").slides.s0001.objs;
    const R1 = await P.objects(objsOf(true), { theme: null, files: {}, name: "rp1", enter: true }), R0 = await P.objects(objsOf(false), { theme: null, files: {}, name: "rp0", enter: true });
    const t1 = R1.timing || "", t0 = R0.timing || "", st1 = objsOf(true)[0];
    ok(st1.rp === 1 && st1.r0 === 2 && /evt="onBegin"/.test(t1) && /<p:cond delay="2000"\/>/.test(t1) && /<p:cond delay="6000"\/>/.test(t1) && /nodeType="afterEffect"/.test(t1) && !/clickEffect/.test(t1) && /clickEffect/.test(t0) && !/onBegin/.test(t0) && (R1.moved || []).some((m) => /pace recorded/.test(m)),
      "ST8: a recorded pace is kept on the strip (`rp`, `r0`) and written as the format's own timings: the first step after 2 s, the next 4 s later, no click; without it each step is a click", J([st1.rp, st1.r0, (t1.match(/delay="\d+"/g) || []).slice(0, 6)]));
  }  // 2q. a story that forks and steps with a condition (plan steps FX3, FX4; the owner's observation 174, X2 "File keeps: fully, as the
  //     format's own links between slides", X3 "The steps that hold on the day of the download"): the file's things are PORTAL.forks.held's
  //     (a step out of the story and a thing only in it left out), and a choice's button is the format's own link to its step's slide
  {
    new Function("window", "globalThis", fs.readFileSync(path.join(ROOT, "templates", "forks.js"), "utf8"))(globalThis, globalThis);
    const FK = globalThis.PORTAL.forks, fg = { from: "spend", kpi: { m: "cost" } };
    const list = [{ id: "ostrip03", k: "steps", steps: [{ id: "sa", fk: [{ t: "Grow", to: "sb" }, { t: "Save", to: "sc" }] }, { id: "sb", wh: { fg, op: "gt", v: 100 } }, { id: "sc" }] },
      { id: "oaaa0002", k: "shape", shows: ["sb"] }, { id: "obbb0002", k: "shape", shows: ["sb", "sc"] }, { id: "occc0002", k: "shape" }];
    const H = FK.held(list, () => ({ v: 50, c: "" })), H2 = FK.held(list, () => null);
    const btn = C.obj({ id: "ofk000zz", k: "shape", p: "roundRect", x: 0.5, y: 1, w: 2, h: 0.45, paras: [{ t: "Save" }], f: { fill: "brand" }, on: { go: "slide", to: "zfk-sc" } }, "slide");
    const R = await P.objects([btn], { theme: null, files: {}, name: "fk1", link: (t) => t === "zfk-sc" ? "slide4.xml" : "" });
    ok(J(H[0].steps.map((s) => s.id)) === J(["sa", "sc"]) && H[0].steps[0].fk === undefined && !H.some((q) => q.id === "oaaa0002") && J(H.find((q) => q.id === "obbb0002").shows) === J(["sc"]) && H2.length === 4 && list[0].steps.length === 3
      && /ppaction:\/\/hlinksldjump/.test(R.xml) && /Target="slide4\.xml"/.test(R.rels),
      "FX3, FX4: the file holds the steps that hold today (a skipped step, its choice and a thing only in it left out; a figure not at hand keeps every step), and a choice is the format's own link to its step's slide", J([H[0].steps, R.rels.slice(0, 200)]));
  }

  // 2m. a presentation's own sections (plan step NF4; the owner's observation 150, fault 12): the presentation format's own list of sections,
  // closing the presentation part as its extension; every slide in exactly one, in order, the cover in the first and the closing in the last;
  // a name with "&" or "<" written escaped; a file with no section has no list; a list that leaves a slide out is said
  {
    const sx = P.sections([{ name: "Intro & <welcome>", n: 2 }, { name: "Results", n: 1 }, { name: "Next steps", n: 1 }]), S4 = Object.assign({}, H.parts);
    S4["ppt/presentation.xml"] = S4["ppt/presentation.xml"].replace("</p:presentation>", sx + "</p:presentation>");
    const bS = check(S4, 4), pS = S4["ppt/presentation.xml"], secs = [...pS.matchAll(/<p14:section name="([^"]*)" id="(\{[^}]+\})"><p14:sldIdLst>(.*?)<\/p14:sldIdLst>/g)].map((m) => [m[1], [...m[3].matchAll(/id="(\d+)"/g)].map((q) => +q[1])]);
    ok(!bS.length && J(secs) === J([["Intro &amp; &lt;welcome&gt;", [256, 257]], ["Results", [258]], ["Next steps", [259]]]) && /<\/p:defaultTextStyle><p:extLst><p:ext uri="\{521415D9-36F7-43E2-AB2F-B90AF26B5E84\}"><p14:sectionLst/.test(pS),
      "sections in the file: the format's own list of sections, the presentation part's last child, every slide in one in order (the cover in the first, the closing in the last), names escaped", bS.join(" | ") || J(secs));
    ok(P.sections([]) === "" && P.sections([{ name: "", n: 0 }]) === "" && /name="Untitled section"/.test(P.sections([{ name: "  ", n: 1 }])), "no section: no list; an empty name is \"Untitled section\"");
    const S5 = Object.assign({}, H.parts); S5["ppt/presentation.xml"] = S5["ppt/presentation.xml"].replace("</p:presentation>", P.sections([{ name: "A", n: 2 }, { name: "B", n: 1 }]) + "</p:presentation>");
    ok(/a slide in no section/.test(check(S5, 4).join(" | ")), "a list of sections that leaves a slide out is said", check(S5, 4).join(" | "));
    globalThis.NF4_SECS = S4;
  }
  // 3. what a broken file looks like to the check: it is said
  const broken = Object.assign({}, H.parts); broken["ppt/slides/slide2.xml"] = broken["ppt/slides/slide2.xml"].replace(/<p:cNvPr id="3"/, '<p:cNvPr id="2"').replace("<a:lstStyle/>", ""); delete broken["ppt/theme/theme1.xml"];
  const b2 = check(broken, 4).join(" | ");
  ok(/the shape id 2 twice/.test(b2) && /lstStyle/.test(b2) && /not in the file|not there/.test(b2), "a broken file is said: a shape id twice, a text body without its list style, a rel to a part that is gone", b2);
  // 5. a cover of a theme's own file made editable and changed (plan step S8): the file's first slide grafted onto the package as the page
  //    grafts it (templates/brand.js, `graft`), then patched with what the canvas holds (templates/deckfile.js, `patch`): a text retyped, a
  //    drawing moved and turned, a drawing an effect moves removed, a text added; its timeline keeps only what still stands
  ["brand-names-words-colours.js", "brand.js"].forEach((f) => new Function(fs.readFileSync(path.join(ROOT, "templates", f), "utf8"))());
  const BR = globalThis.PORTAL.brand, UPS = [], cp = (v) => JSON.parse(JSON.stringify(v));
  for (const rel of ["tests/templates/Animated.pptx", "tests/templates/Forms.pptx", "tests/templates/Focus.pptx", "tests/templates/Beehive.pptx"]) {
    const f = path.join(ROOT, rel), name = path.basename(f); if (!fs.existsSync(f)) continue;
    const cv = await BR.one(new Uint8Array(fs.readFileSync(f)), "cover", name), base = C.fromFile(cv, "cover"), objs = base.objs.map(cp), A = cv.screen.anim || { steps: [] };
    const moves = A.steps.flatMap((s) => s.fx.map((x) => x.sp)), arts = objs.filter((o) => ["art", "shape", "pic"].indexOf(o.k) >= 0), tx = objs.find((o) => o.k === "text" && !o.role);
    const mv = arts[0], rm = arts.filter((o) => o !== mv && moves.indexOf(o.sp) >= 0).pop() || arts.filter((o) => o !== mv).pop();
    if (tx) tx.paras = [{ t: "Retyped here" }, { t: "And a second line" }];
    if (mv) { mv.x = Math.round((mv.x + 0.5) * 100) / 100; mv.rot = 15; }
    const kept = objs.filter((o) => o !== rm).concat([{ id: "onew0001", k: "text", x: 1, y: 1, w: 3, h: 0.6, paras: [{ t: "Added on the canvas" }] }]);
    const K = BR.graft(await P.pkg({ title: "A deck", files }), cv), r = await P.patch(K.slides.cover.xml, { objs: kept, screen: cv.screen, which: "cover", colours: globalThis.PORTAL.company.colours, files });
    // the deck: the cover (as its file has it, or patched), a content slide, the closing slide
    const deckOf = (coverXml, coverRels, media) => {
      const out = {}; let n = 0; const add = (x, rels) => { n++; out["ppt/slides/slide" + n + ".xml"] = x; out["ppt/slides/_rels/slide" + n + ".xml.rels"] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + rels + "</Relationships>"; };
      add(coverXml.replace("@@TITLE@@", "A deck").replace("@@BYLINE@@", "Presented by: Someone"), coverRels);
      add(K.slides.content.xml.replace("@@SHAPES@@", ""), K.slides.content.rels); add(K.slides.closing.xml, K.slides.closing.rels);
      let ids = "", rels2 = "", types = "";
      for (let k = 1; k <= n; k++) { ids += '<p:sldId id="' + (255 + k) + '" r:id="rIdSlide' + k + '"/>'; rels2 += '<Relationship Id="rIdSlide' + k + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide' + k + '.xml"/>'; types += '<Override PartName="/ppt/slides/slide' + k + '.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>'; }
      Object.keys(K.parts).forEach((p) => { const v = K.parts[p]; out[p] = typeof v === "string" ? v.replace("@@SLIDE_IDS@@", ids).replace("@@SLIDE_RELS@@", rels2).replace("@@SLIDE_TYPES@@", types) : v && v.b64 ? Buffer.from(v.b64, "base64") : Buffer.from(v); });      // a file's picture as the page's reader keeps it
      (media || []).forEach((m) => { out["ppt/media/" + m.name] = Buffer.from(m.bytes); });
      return out;
    };
    // what the file's own parts hold that a presentation program would want otherwise (a test template LibreOffice wrote: decision 179) is the file's;
    // the patch adds nothing to it
    const bad0 = check(deckOf(K.slides.cover.xml, K.slides.cover.rels), 3), out = deckOf(r.xml, K.slides.cover.rels + r.rels, r.media);
    const s1 = out["ppt/slides/slide1.xml"], shapes = [...s1.matchAll(/<p:cNvPr id="(\d+)"/g)].map((m) => m[1]), tg = [...s1.matchAll(/<p:spTgt spid="(\d+)"/g)].map((m) => m[1]);
    const mvAt = mv ? new RegExp('<p:cNvPr id="' + mv.sp + '"[\\s\\S]*?<a:xfrm\\b([^>]*)>\\s*<a:off x="(\\d+)"').exec(s1) : null, at0 = s1.indexOf("Added on the canvas"), added = at0 > 0 ? /.*<p:cNvPr id="(\d+)"/s.exec(s1.slice(0, at0)) : null;
    const bad5 = check(out, 3).filter((x) => bad0.indexOf(x) < 0), why = [];
    if (r.said.length) why.push("said: " + r.said.join(", "));
    if (rm && shapes.indexOf(rm.sp) >= 0) why.push("the drawing removed is still there");
    if (tg.some((t) => shapes.indexOf(t) < 0)) why.push("an effect names a shape that is gone");
    if (rm && tg.indexOf(rm.sp) >= 0) why.push("the drawing removed still moves");
    if (mv && !(mvAt && /rot="900000"/.test(mvAt[1]) && Math.abs(+mvAt[2] - mv.x * 914400) < 2)) why.push("the drawing moved is not where the canvas has it");
    if (tx && !/>Retyped here</.test(s1)) why.push("the words retyped are not there");
    if (!added || +added[1] <= Math.max(...shapes.filter((s) => s !== added[1]).map(Number))) why.push("the text added has no id of its own above the file's");
    if (/@@/.test(s1) || new Set(shapes).size !== shapes.length) why.push("a mark left or an id twice");
    UPS.push(name + ": " + (bad5.length || why.length ? bad5.concat(why).join("; ") : "ok") + " (" + shapes.length + " shapes, " + tg.length + " targets" + (rm ? ", removed " + rm.sp : "") + (tx ? ", retyped " + tx.sp : "") + (bad0.length ? "; the file's own: " + bad0.length : "") + ")");
    ok(!bad5.length && !why.length, name + " as a cover, changed on the canvas: its own slide patched as a presentation program wants it, nothing wrong that its file did not hold (a text retyped, a drawing moved and turned, one an effect moved removed with its effects, a text added)", bad5.concat(why).join(" | "));
    {                                                                  // LibreOffice opens it: three pages
      const fp = path.join(os.tmpdir(), "portal-check-" + process.pid + "-" + name.replace(/\W/g, "") + ".pptx"); fs.writeFileSync(fp, zip(out));
      if (process.env.KEEP_DECK) fs.copyFileSync(fp, process.env.KEEP_DECK.replace(/\.pptx$/, "") + "-" + name.replace(/\W/g, "") + ".pptx");
      const pages = render(fp); fs.unlinkSync(fp);
      if (pages === null) console.log("  skip  LibreOffice is not on this machine: " + name + " is not rendered");
      else ok(pages === 3, "LibreOffice opens the deck with " + name + "'s cover patched: three pages", pages);
    }
  }
  ok(UPS.length === 4, "four made-up covers of a file of one's own patched (the owner's own deck left with the first company's files, step NV1)", UPS.join(" | "));
  // 5b. a file's things as the page's own kinds (round step R6b): a file made for the tests (tests/templates/Dial.pptx, a dial in one group: shapes with gradients,
  //     lines, pictures) as a cover. A shape of the group given another form and a gradient is written anew under its own id, in its
  //     group's frame; a picture's cuts are its own srcRect; the page's structure kept, the file's slide is patched (its group still
  //     the file's group). Once the page ungroups the group and orders two of its members otherwise, the slide's shapes are written in
  //     the page's own order, every one under its own id, with no group; nothing a program would ask to repair either way
  {
    const f = path.join(ROOT, "tests", "templates", "Dial.pptx");
    if (fs.existsSync(f)) {
      const S6 = { w: 10, h: 5.625 }, cv = await BR.one(new Uint8Array(fs.readFileSync(f)), "cover", "Dial.pptx"), base = C.fromFile(cv, "cover", S6), K = BR.graft(await P.pkg({ title: "A deck", files }), cv);      // its things fitted to the deck's slide, as the page keeps them
      const deck = (coverXml, coverRels, media) => {
        const out = {}; let n = 0; const add = (x, rels) => { n++; out["ppt/slides/slide" + n + ".xml"] = x; out["ppt/slides/_rels/slide" + n + ".xml.rels"] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + rels + "</Relationships>"; };
        add(coverXml.replace("@@TITLE@@", "A deck").replace("@@BYLINE@@", "Presented by: Someone"), coverRels); add(K.slides.content.xml.replace("@@SHAPES@@", ""), K.slides.content.rels); add(K.slides.closing.xml, K.slides.closing.rels);
        let ids = "", rels2 = "", types = "";
        for (let k = 1; k <= n; k++) { ids += '<p:sldId id="' + (255 + k) + '" r:id="rIdSlide' + k + '"/>'; rels2 += '<Relationship Id="rIdSlide' + k + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide' + k + '.xml"/>'; types += '<Override PartName="/ppt/slides/slide' + k + '.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>'; }
        Object.keys(K.parts).forEach((p) => { const v = K.parts[p]; out[p] = typeof v === "string" ? v.replace("@@SLIDE_IDS@@", ids).replace("@@SLIDE_RELS@@", rels2).replace("@@SLIDE_TYPES@@", types) : v && v.b64 ? Buffer.from(v.b64, "base64") : Buffer.from(v); });
        (media || []).forEach((m) => { out["ppt/media/" + m.name] = Buffer.from(m.bytes); });
        return out;
      };
      const bad0 = check(deck(K.slides.cover.xml, K.slides.cover.rels), 3), opt = { screen: cv.screen, size: S6, which: "cover", colours: globalThis.PORTAL.company.colours, files };
      const kinds = {}; base.objs.forEach((o) => { kinds[o.k] = (kinds[o.k] || 0) + 1; });
      // a. patched where it stands: a form and a gradient chosen, a picture cut
      const A1 = base.objs.map(cp), sh = A1.find((o) => o.k === "shape" && o.g && o.p === "ellipse" && o.f && o.f.fill), pc = A1.find((o) => o.k === "pic" && o.g);
      if (sh) { sh.p = "star5"; delete sh.av; sh.f = Object.assign({}, sh.f, { fill: "#112233", fill2: "#445566", grad: "lin" }); delete sh.f.gs; delete sh.f.ga; }
      if (pc) { pc.fit = "crop"; pc.crop = [0.1, 0.2, 0.1, 0.2]; }
      const r1 = await P.patch(K.slides.cover.xml, Object.assign({ objs: A1 }, opt)), o1 = deck(r1.xml, K.slides.cover.rels + r1.rels, r1.media), s1 = o1["ppt/slides/slide1.xml"], why = [];
      const ids1 = [...s1.matchAll(/<p:cNvPr id="(\d+)"/g)].map((m) => m[1]), el1 = sh ? new RegExp('<p:sp><p:nvSpPr><p:cNvPr id="' + sh.sp + '"[\\s\\S]*?</p:sp>').exec(s1) : null, pe1 = pc ? new RegExp('<p:cNvPr id="' + pc.sp + '"[\\s\\S]*?</p:(?:pic|sp)>').exec(s1) : null;
      if (r1.said.length) why.push("said: " + r1.said.join(", "));
      if (r1.flat) why.push("a page that keeps the file's structure was not patched where it stands");
      if (!sh || !el1 || !/prst="star5"/.test(el1[0]) || !/<a:gradFill[\s\S]*112233[\s\S]*445566/.test(el1[0])) why.push("the shape given another form and a gradient is not written so under its own id");
      if (!pc || !pe1 || !/<a:srcRect l="10000" t="20000" r="10000" b="20000"\/>/.test(pe1[0])) why.push("the picture's cuts are not its own");
      if (!/<p:grpSp>/.test(s1) || new Set(ids1).size !== ids1.length) why.push("the file's group is gone, or an id stands twice");
      const badA = check(o1, 3).filter((x) => bad0.indexOf(x) < 0);
      // b. the page's own order and groups: the group ungrouped, two of its members the other way round
      const B1 = base.objs.map(cp); B1.forEach((o) => { delete o.g; }); const gi = base.objs.map((o, i) => (o.g ? i : -1)).filter((i) => i >= 0), a = gi[2], b = gi[5]; if (a != null && b != null) { const t = B1[a]; B1[a] = B1[b]; B1[b] = t; }
      const r2 = await P.patch(K.slides.cover.xml, Object.assign({ objs: B1 }, opt)), o2 = deck(r2.xml, K.slides.cover.rels + r2.rels, r2.media), s2 = o2["ppt/slides/slide1.xml"], ids2 = [...s2.matchAll(/<p:cNvPr id="(\d+)"/g)].map((m) => m[1]);
      const want2 = B1.filter((o) => o.sp).map((o) => o.sp), got2 = ids2.filter((i) => want2.indexOf(i) >= 0), tg2 = [...s2.matchAll(/<p:spTgt spid="(\d+)"/g)].map((m) => m[1]);
      if (r2.said.length) why.push("flat, said: " + r2.said.join(", "));
      if (!r2.flat || /<p:grpSp>/.test(s2.slice(s2.indexOf("<p:spTree>")))) why.push("an ungrouped page is not written in the page's own order and groups");
      if (JSON.stringify(got2) !== JSON.stringify(want2)) why.push("the shapes do not stand in the page's order");
      if (new Set(ids2).size !== ids2.length || tg2.some((t) => ids2.indexOf(t) < 0)) why.push("an id twice, or an effect names a shape that is gone");
      const badB = check(o2, 3).filter((x) => bad0.indexOf(x) < 0);
      ok(!why.length && !badA.length && !badB.length && kinds.shape > 20 && kinds.pic > 10, "a file's things as the page's own kinds (round step R6b; " + JSON.stringify(kinds) + "): a shape of the file's group given another form and a gradient is written anew under its own id, a picture's cuts are its own, the group still the file's; ungrouped and reordered, the slide's shapes are written in the page's own order under their own ids; nothing a program would ask to repair", why.concat(badA, badB).join(" | "));
      for (const [nm, out] of [["own kinds", o1], ["page order", o2]]) {
        const fp = path.join(os.tmpdir(), "portal-check-" + process.pid + "-r6b" + nm.replace(/\W/g, "") + ".pptx"); fs.writeFileSync(fp, zip(out));
        if (process.env.KEEP_DECK) fs.copyFileSync(fp, process.env.KEEP_DECK.replace(/\.pptx$/, "") + "-r6b-" + nm.replace(/\W/g, "") + ".pptx");
        const pages = render(fp); fs.unlinkSync(fp);
        if (pages !== null) ok(pages === 3, "LibreOffice opens the deck with the dial's cover (" + nm + "): three pages", pages);
      }
    }
  }
  // 5c. (round step R6c: the owner's template as a cover) left with the first company's files in step NV1 ("Delete it, checks use made-up files")
  // 5d. what R6c left (round step R6d): the dial as a cover. Its connectors joined in the file, recoloured on the page, are written anew
  //     and stay joined (each end naming the file's own shape by its id); its double ring is a shape of the page with a double outline,
  //     written as one (the owner's template's words on a circle left with the first company's files, step NV1)
  {
    const f = path.join(ROOT, "tests", "templates", "Dial.pptx");
    if (fs.existsSync(f)) {
      const S6 = { w: 10, h: 5.625 }, cv = await BR.one(new Uint8Array(fs.readFileSync(f)), "cover", "Dial.pptx"), base = C.fromFile(cv, "cover", S6), K = BR.graft(await P.pkg({ title: "A deck", files }), cv);
      const opt = { screen: cv.screen, size: S6, which: "cover", colours: globalThis.PORTAL.company.colours, files }, why = [], A1 = base.objs.map(cp);
      const joined = A1.filter((o) => o.k === "shape" && (o.j1 || o.j2)), ring = A1.find((o) => o.k === "shape" && o.f && o.f.cmpd === "dbl");
      joined.forEach((o) => { o.f = Object.assign({}, o.f, { ln: "#C00000" }); });
      if (ring) ring.f = Object.assign({}, ring.f, { lw: 4 });
      const r1 = await P.patch(K.slides.cover.xml, Object.assign({ objs: A1 }, opt)), s1 = r1.xml, ids1 = [...s1.matchAll(/<p:cNvPr id="(\d+)"/g)].map((m) => m[1]);
      if (r1.said.length) why.push("said: " + r1.said.join(", "));
      if (joined.length < 3) why.push("the dial's joined connectors are not joined on the page (" + joined.length + ")");
      joined.forEach((o) => {
        const el = new RegExp('<p:cxnSp><p:nvCxnSpPr><p:cNvPr id="' + o.sp + '"[\\s\\S]*?</p:cxnSp>').exec(s1), byId = (j) => A1.find((x) => x.id === j.id);
        if (!el || !/C00000/.test(el[0])) { why.push("connector " + o.sp + " is not written anew"); return; }
        [["st", o.j1], ["end", o.j2]].forEach(([e, j]) => { if (!j) return; const t = byId(j), m = new RegExp("<a:" + e + 'Cxn id="(\\d+)" idx="\\d+"/>').exec(el[0]); if (!t || !m || m[1] !== t.sp || ids1.indexOf(m[1]) < 0) why.push("connector " + o.sp + "'s " + e + " is not joined to the file's own shape " + (t && t.sp)); });
      });
      const re = ring ? new RegExp('<p:cNvPr id="' + ring.sp + '"[\\s\\S]*?</p:sp>').exec(s1) : null;
      if (!ring || !re || !/cmpd="dbl"/.test(re[0])) why.push("the double ring is not a shape of the page written with a double outline");
      const out = {}; let n = 0; const add = (x, rels) => { n++; out["ppt/slides/slide" + n + ".xml"] = x; out["ppt/slides/_rels/slide" + n + ".xml.rels"] = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + rels + "</Relationships>"; };
      add(s1.replace("@@TITLE@@", "A deck").replace("@@BYLINE@@", "Presented by: Someone"), K.slides.cover.rels + r1.rels); add(K.slides.content.xml.replace("@@SHAPES@@", ""), K.slides.content.rels); add(K.slides.closing.xml, K.slides.closing.rels);
      let ids = "", rels2 = "", types = "";
      for (let k = 1; k <= n; k++) { ids += '<p:sldId id="' + (255 + k) + '" r:id="rIdSlide' + k + '"/>'; rels2 += '<Relationship Id="rIdSlide' + k + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slide" Target="slides/slide' + k + '.xml"/>'; types += '<Override PartName="/ppt/slides/slide' + k + '.xml" ContentType="application/vnd.openxmlformats-officedocument.presentationml.slide+xml"/>'; }
      Object.keys(K.parts).forEach((p) => { const v = K.parts[p]; out[p] = typeof v === "string" ? v.replace("@@SLIDE_IDS@@", ids).replace("@@SLIDE_RELS@@", rels2).replace("@@SLIDE_TYPES@@", types) : v && v.b64 ? Buffer.from(v.b64, "base64") : Buffer.from(v); });
      (r1.media || []).forEach((m) => { out["ppt/media/" + m.name] = Buffer.from(m.bytes); });
      const bad = check(out, 3);
      ok(!why.length && !bad.length, "what R6c left (round step R6d): the dial's joined connectors, recoloured, are written anew and stay joined to the file's own shapes; its double ring is written with a double outline; the template's circled words follow a circle in the file; nothing a program would ask to repair", why.concat(bad).join(" | "));
      const fp = path.join(os.tmpdir(), "portal-check-" + process.pid + "-r6d.pptx"); fs.writeFileSync(fp, zip(out));
      if (process.env.KEEP_DECK) fs.copyFileSync(fp, process.env.KEEP_DECK.replace(/\.pptx$/, "") + "-r6d.pptx");
      const pages = render(fp); fs.unlinkSync(fp);
      if (pages !== null) ok(pages === 3, "LibreOffice opens the deck with the dial's cover recoloured (round step R6d): three pages", pages);
    }
  }
  // 4. LibreOffice opens both, one page a slide
  for (const [name, deck] of [["house", H], ["every kind", D], ["table", TD], ["styled table", TS], ["table's cells", TX], ["joined lines", JD], ["clicks", TR], ["fill and line", FL], ["effects", EF], ["text options", TW], ["merged shapes", MW], ["edit points", PW], ["sections", { parts: globalThis.NF4_SECS }], ["one endless canvas", { parts: globalThis.AL7B_DECK, n: 5 }]]) {
    const want = deck.n || 4;
    const f = path.join(os.tmpdir(), "portal-check-" + process.pid + "-" + name.replace(/\W/g, "") + ".pptx"); fs.writeFileSync(f, zip(deck.parts));
    const back = unzip(fs.readFileSync(f)); ok(Object.keys(back).length === Object.keys(deck.parts).length && !check(back, want).length, "the " + name + " deck as a file: written and read back whole");
    if (process.env.KEEP_DECK) fs.copyFileSync(f, process.env.KEEP_DECK.replace(/\.pptx$/, "") + "-" + name.replace(/\W/g, "") + ".pptx");
    const pages = render(f); fs.unlinkSync(f);
    if (pages === null) console.log("  skip  LibreOffice is not on this machine: the " + name + " deck is not rendered");
    else ok(pages === want, "LibreOffice opens the " + name + " deck: " + (want === 4 ? "four" : want) + " pages, one a slide", pages);
  }
  console.log(failures.length ? failures.length + " check(s) failed" : "all passed");
  process.exit(failures.length ? 1 : 0);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2), rend = args.indexOf("--render") >= 0, [file, n] = args.filter((a) => a !== "--render");
  if (!file) selfTest();
  else {
    let bad;
    try { bad = check(unzip(fs.readFileSync(file)), n != null ? +n : null); } catch (e) { bad = [e.message]; }
    if (rend && !bad.length) { const pages = render(file); if (pages === null) console.log("  skip  LibreOffice is not on this machine"); else { console.log("  LibreOffice: " + pages + " pages"); if (n != null && pages !== +n) bad.push("LibreOffice gives " + pages + " pages, not " + n); } }
    bad.forEach((b) => console.log("  FAIL  " + b));
    console.log(bad.length ? bad.length + " problem(s) in " + file : "all passed: " + file);
    process.exit(bad.length ? 1 : 0);
  }
}
