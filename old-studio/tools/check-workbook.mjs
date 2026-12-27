// The check that holds a workbook brought in: every cell, not a sample (step WB1, docs/briefs/WB1.md; the owner, 24 December 2026: "the sheets
// created in the data source do not match ... we need to do detailed testing on all scenarios"; "the data source should replicate the same").
// The file is read by a second, small reader of its own (the zip and its sheets: nothing of the app's), then brought in through the app's own
// window in a browser, as a person does, with what the window ticks; then EACH CELL OF EACH SHEET is compared with the cell at the same
// address of the tab the sheet became: its value and its place, and a formula's figure once the app has worked it out.
//
//   node tools/check-workbook.mjs                 the made-up books (tools/workbooks.mjs) and the tests' own files (tests/workbooks/) against the list of what differs today (tests/workbooks.json)
//   node tools/check-workbook.mjs <file.xlsx>     any file: what differs, a sheet; nothing is held against a list (red where anything differs)
//   --large               the large made-up book too (63,000 by 95; by hand), and the list of 30 MB that names no address      --write   the list written anew from this run (by the step that mends, after reading it)
//   --self                the second reader alone, against what each made-up book was written from (no browser)
//   --page <file>         another built copy of the app than .test/index.html
//   --only <word>         the books whose name holds that word alone, then there and back (while a step is built; the whole list before it is called done)
//
// What differs, a cell, is one kind: missing (the file holds something, the tab's cell is empty) | extra (the other way round) | figure (not the
// same number, digit for digit) | word | spaces (the same word but for its spaces) | day (a day of the file that is not that day here) |
// dead (a formula of the file that is a plain figure here) | result (a formula alive here whose figure is not the file's). A sheet says its
// rows and columns there and here, its cells that differ by kind with the first addresses, the sum of its figures there and here, and
// what was left out with what the window said of it. Never more than 24 letters of a cell are printed.
import fs from "node:fs"; import path from "node:path"; import zlib from "node:zlib"; import { fileURLToPath } from "node:url"; import { createRequire } from "node:module";
import { books, large, bare, colNo, colOf } from "./workbooks.mjs";
const require = createRequire(import.meta.url), ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), ".."), ARGS = process.argv.slice(2);
const flag = (n) => { const i = ARGS.indexOf(n); return i >= 0 && !!ARGS.splice(i, 1); }, take = (n) => { const i = ARGS.indexOf(n); return i < 0 ? null : ARGS.splice(i, 2)[1]; };
const WRITE = flag("--write"), LARGE = flag("--large"), PAGE = take("--page"), ONLY = take("--only"), LIST = path.join(ROOT, "tests", "workbooks.json"), KINDS = ["missing", "extra", "figure", "word", "spaces", "day", "dead", "result"], CELLS = ["result"];      // `CELLS`: a kind the list holds cell by cell, each with the file's figure and the app's (step WB1b: a count alone would let any other cell pass in its place); its reason on paper is tools/check-halves.mjs
let chromium = null; try { chromium = require("playwright").chromium; } catch (e) {}

// ---- the second reader: a zip's files, a workbook's sheets, a sheet's cells; it knows nothing of the app ----
function unzip(b) {
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength), out = {}; let end = -1;
  for (let i = b.length - 22; i >= 0 && i >= b.length - 66000; i--) if (v.getUint32(i, true) === 0x06054b50) { end = i; break; }
  if (end < 0) throw new Error("not a workbook: no list of files in it");
  let at = v.getUint32(end + 16, true); const n = v.getUint16(end + 10, true);
  for (let i = 0; i < n; i++) { const nl = v.getUint16(at + 28, true), name = Buffer.from(b.subarray(at + 46, at + 46 + nl)).toString("utf8"), m = v.getUint16(at + 10, true), size = v.getUint32(at + 20, true), loc = v.getUint32(at + 42, true);
    const from = loc + 30 + v.getUint16(loc + 26, true) + v.getUint16(loc + 28, true), raw = b.subarray(from, from + size); out[name] = () => (m === 0 ? Buffer.from(raw) : zlib.inflateRawSync(raw)).toString("utf8"); at += 46 + nl + v.getUint16(at + 30, true) + v.getUint16(at + 32, true); }
  return out;
}
const ent = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(x?)([0-9a-fA-F]+);/g, (m, x, n) => String.fromCodePoint(parseInt(n, x ? 16 : 10))).replace(/&amp;/g, "&");
const attr = (tag, k) => { const m = new RegExp("(?:^|\\s)" + k + '="([^"]*)"').exec(tag); return m ? ent(m[1]) : ""; };
const words = (xml) => { let t = ""; const R = /<(?:\w+:)?t\b[^>]*>([\s\S]*?)<\/(?:\w+:)?t>/g; let m; const plain = xml.replace(/<(?:\w+:)?rPh\b[\s\S]*?<\/(?:\w+:)?rPh>/g, ""); while ((m = R.exec(plain))) t += ent(m[1]); return t; };
// a number form that writes a day or an hour: the file's own numbers of such forms, and a form of the file's own that holds d, m, y, h or s outside its quoted words
function dayForm(id, code) { if ((id >= 14 && id <= 22) || (id >= 45 && id <= 47)) return id >= 18 && id <= 21 || id >= 45 ? "time" : "day"; if (!code) return ""; const c = code.replace(/"[^"]*"|\[[^\]]*\]|\\./g, ""); return /[dy]/i.test(c) ? "day" : /[hs]/i.test(c) || /m/i.test(c) && /:/.test(c) ? "time" : /m/i.test(c) ? "day" : ""; }
export function read(bytes) {
  const Z = unzip(bytes), wb = Z["xl/workbook.xml"](), rels = Z["xl/_rels/workbook.xml.rels"] ? Z["xl/_rels/workbook.xml.rels"]() : "", to = {}, d1904 = /<(?:\w+:)?workbookPr\b[^>]*date1904="(?:1|true)"/.test(wb);
  (rels.match(/<Relationship\b[^>]*>/g) || []).forEach((r) => { to[attr(r, "Id")] = "xl/" + attr(r, "Target").replace(/^\/?(xl\/)?/, ""); });
  const shared = Z["xl/sharedStrings.xml"] ? (Z["xl/sharedStrings.xml"]().match(/<(?:\w+:)?si\b[\s\S]*?<\/(?:\w+:)?si>|<(?:\w+:)?si\s*\/>/g) || []).map(words) : [];
  const st = Z["xl/styles.xml"] ? Z["xl/styles.xml"]() : "", codes = {}; (st.match(/<(?:\w+:)?numFmt\b[^>]*>/g) || []).forEach((f) => { codes[attr(f, "numFmtId")] = attr(f, "formatCode"); });
  const xfs = ((/<(?:\w+:)?cellXfs\b[\s\S]*?<\/(?:\w+:)?cellXfs>/.exec(st) || [""])[0].match(/<(?:\w+:)?xf\b[^>]*>/g) || []).map((x) => { const id = +attr(x, "numFmtId") || 0; return dayForm(id, codes[id]); });
  // which cell forms write a per cent (the forms 9 and 10 every workbook knows, or a form of the file's own with % outside its quoted words): a cell shown as "50%" here is the file's 0.5 only where the file's cell wears one (point F406)
  const pcts = ((/<(?:\w+:)?cellXfs\b[\s\S]*?<\/(?:\w+:)?cellXfs>/.exec(st) || [""])[0].match(/<(?:\w+:)?xf\b[^>]*>/g) || []).map((x) => { const id = +attr(x, "numFmtId") || 0; return id === 9 || id === 10 || (!!codes[id] && /%/.test(codes[id].replace(/"[^"]*"|\\./g, ""))); });
  const iso = (n) => { const t = new Date(Date.UTC(d1904 ? 1904 : 1899, d1904 ? 0 : 11, d1904 ? 1 : 30) + Math.round(n * 86400) * 1000), p = (x) => String(x).padStart(2, "0"), d = t.getUTCFullYear() + "-" + p(t.getUTCMonth() + 1) + "-" + p(t.getUTCDate()); return n % 1 ? d + " " + p(t.getUTCHours()) + ":" + p(t.getUTCMinutes()) : d; };
  return (wb.match(/<(?:\w+:)?sheet\b[^>]*>/g) || []).map((s) => {
    const name = attr(s, "name"), file = to[attr(s, "r:id")], hidden = /^(hidden|veryHidden)$/.test(attr(s, "state")), cells = new Map(); let rows = 0, cols = 0, sum = 0;
    if (!file || !Z[file] || !/worksheets\//.test(file)) return { name, hidden, cells, rows, cols, sum, none: true };
    // (step HF5, F342) a row that names no number stands one after the row before it, a cell that names no address one after the cell before it: the file's description allows both, and the app's own download writes so
    const xml = Z[file](), RW = /<(?:\w+:)?row\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?row>)/g, C = /<(?:\w+:)?c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/(?:\w+:)?c>)/g, RN = /(?:^|\s)r="([0-9]+)"/, CA = /(?:^|\s)r="([A-Z]+)([0-9]+)"/; let m, w, rn = -1, cn;
    while ((w = RW.exec(xml))) { const own = RN.exec(w[1]), inner = w[2] || ""; rn = own ? +own[1] - 1 : rn + 1; cn = -1; C.lastIndex = 0;
     while ((m = C.exec(inner))) {
      const ad = CA.exec(m[1]), a = ad ? [0, ad[1], ad[2]] : [0, colOf(cn + 1), String(rn + 1)]; cn = colNo(a[1]); if (ad) rn = +ad[2] - 1; const body = m[2] || "", t = attr(m[1], "t"), vm = /<(?:\w+:)?v\b[^>]*>([\s\S]*?)<\/(?:\w+:)?v>/.exec(body), raw = vm ? ent(vm[1]) : "", f = /<(?:\w+:)?f\b/.test(body), form = xfs[+attr(m[1], "s") || 0] || "";
      let k, v; if (t === "s") { k = "s"; v = shared[+raw] || ""; } else if (t === "inlineStr") { k = "s"; v = words(body); } else if (t === "str") { k = "s"; v = raw; } else if (t === "b") { k = "b"; v = raw === "1" ? "TRUE" : "FALSE"; } else if (t === "e") { k = "e"; v = raw; }
      else if (raw === "") continue; else if (form === "day") { k = "d"; v = iso(+raw); } else { k = form === "time" ? "t" : "n"; v = +raw; }
      if (k === "s" && v === "" && !f) continue; const r = +a[2] - 1, c = colNo(a[1]); cells.set(r + "," + c, k === "n" && pcts[+attr(m[1], "s") || 0] ? [k, v, f ? 1 : 0, 1] : [k, v, f ? 1 : 0]); if (r + 1 > rows) rows = r + 1; if (c + 1 > cols) cols = c + 1; if (k === "n") sum += v;
     } }
    return { name, hidden, cells, rows, cols, sum };
  });
}

// --self: the second reader against what each made-up book was written from, cell by cell (two pieces of code that share nothing); no browser
if (flag("--self")) {
  const off = []; let n = 0;
  books().forEach((b) => { const got = read(b.bytes); b.book.sheets.forEach((s, i) => { const g = got[i], want = Object.keys(s.cells); if (!g || g.name !== s.name || !!g.hidden !== !!s.hidden) { off.push(b.name + ": the sheet " + s.name); return; }
    if (g.cells.size !== want.length) off.push(b.name + ", " + s.name + ": " + g.cells.size + " cells read, " + want.length + " written");
    want.forEach((a) => { const m = /^([A-Z]+)([0-9]+)$/.exec(a), x = g.cells.get(+m[2] - 1 + "," + colNo(m[1])), c = s.cells[a], o = c !== null && typeof c === "object" ? c : { v: c }; n++;
      const k = o.t === "e" ? "e" : o.t === "b" ? "b" : typeof o.v !== "number" ? "s" : o.s === "day" ? "d" : o.s === "time" || o.s === "hours" ? "t" : "n", v = k === "b" ? (o.v ? "TRUE" : "FALSE") : k === "d" ? x && x[1] : k === "s" || k === "e" ? String(o.v) : o.v;
      if (!x || x[0] !== k || x[1] !== v || !!x[2] !== (o.f != null) || (k === "d" && !/^\d{4}-\d{2}-\d{2}$/.test(x[1]))) off.push(b.name + ", " + s.name + " " + a + ": read " + JSON.stringify(x) + ", written " + JSON.stringify([k, v, o.f != null ? 1 : 0]).slice(0, 80)); }); }); });
  const d4 = read(books().filter((b) => b.name === "days-1904.xlsx")[0].bytes)[0].cells, d0 = read(books().filter((b) => b.name === "words.xlsx")[0].bytes)[0].cells;
  if (d4.get("1,1")[1] !== "1904-01-01" || d4.get("2,1")[1] !== "2026-06-14" || d0.get("1,5")[1] !== "2026-06-14") off.push("a day is not read as its day: " + JSON.stringify([d4.get("1,1"), d4.get("2,1"), d0.get("1,5")]));
  console.log(off.length ? "FAILED:\n  " + off.slice(0, 20).join("\n  ") : "all passed: the second reader reads every cell of every made-up book as it was written (" + n + " cells, " + books().length + " books)"); process.exit(off.length ? 1 : 0);
}
if (!chromium) { console.log("skipped: no browser to bring a workbook in with"); process.exit(0); }
// ---- the app's side: the file brought in through the window, then each tab's sheet asked cell by cell ----
const T = require("./testpage.js"), page0 = PAGE || T.file(), cut = (t) => { t = String(t).replace(/\s+/g, " "); return t.length > 24 ? t.slice(0, 24) + "…" : t; };
// in the page: rows [a, b) of the tab's sheet against the file's cells of those rows -> what differs, the figures' sum, the cells counted
function compare([id, a, b, cols, file]) {
  const P = PORTAL.shell.pages, X = PORTAL.cells, W = (window.__wb = window.__wb || {}); let s = W[id];
  if (!s) { const face = P.seen ? P.seen(id) : null; s = W[id] = face && face.sheet ? face.sheet : X.sheet({ v: 2, rows: PORTAL.sources.cells(P.data(id)), plain: 1 }); }
  const n = X.rows(s), m = X.cols(s), out = [], squash = (t) => String(t).replace(/\s+/g, " ").trim(), plain = (t) => (/^-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?$/.test(String(t).trim()) ? Number(t) : NaN), R = X.rules;
  // a cell in its form (step IN2: $10.50, 25 %, 3 Jan 2026) is the figure or the day it stands for, read by the table's own rule, still digit for digit
  const num = (t) => { const v = plain(t); if (!isNaN(v)) return v; const x = R.tnum(t) || R.tdate(t); return x && !x.day ? x.v : NaN; };
  const day = (t) => { const x = R.tdate(t); return !x || !x.day ? t : new Date(R.DAY0 + Math.round(x.v * 86400) * 1000).toISOString().slice(0, x.time ? 16 : 10).replace("T", " "); }; let sum = 0, seen = 0;
  for (let r = a; r < b; r++) for (let c = 0; c < Math.max(cols, m); c++) {
    const f = file[r + "," + c], raw = r < n && c < m ? X.raw(s, r, c) : "", over = raw === "" && r < n && c < m && X.lies ? X.lies(s, r, c) : null, alive = /^=./.test(raw) || !!over, q = over || (alive ? X.result(s, r, c) : null), here = alive ? (q ? (typeof q.v === "number" && !(f && f[0] === "d") ? String(q.v) : q.t) : X.shows(s, r, c)) : raw;
    if (!f && here === "") continue; seen++; const hn = num(here); if (!isNaN(hn) && (f ? f[0] === "n" || f[0] === "t" : String(hn) === String(here).trim())) sum += hn;      // a figure where the file holds a figure; a word such as "033" is none
    let k = "";
    if (!f) k = "extra"; else if ((here === "" || here == null) && !(alive && f[1] === "")) k = "missing";      // (a formula that answers nothing in the file and here is the same)
    else if (f[2] && !alive) k = "dead";
    else if (f[0] === "n" && !f[3] && !alive && /%\s*$/.test(here)) k = "figure";      // (point F406) the file's cell wears no per cent: "50%" here is not its 0.5
    else if (f[0] === "n" || f[0] === "t") k = isNaN(hn) ? "figure" : alive ? (Math.abs(hn - f[1]) <= 1e-9 * Math.max(1, Math.abs(f[1])) ? "" : "result") : hn === f[1] || (/%$/.test(here) && Math.abs(hn - f[1]) <= 1e-14 * Math.abs(f[1])) ? "" : "figure";      // (a per cent written "33.3333333333333%" says fifteen digits, as many as the program itself keeps)
    else if (f[0] === "d") k = day(here) === f[1] ? "" : "day";
    else k = here === f[1] ? "" : alive ? "result" : squash(here) === squash(f[1]) ? "spaces" : "word";
    if (k) out.push([r, c, k, f ? String(f[1]) : "", String(here)]);      // a cell is one kind, counted once: a formula that is a plain figure here is "dead", whether or not its figure differs too (its words there and here say which)
  }
  return { out: out.map((x) => [x[0], x[1], x[2], x[3].slice(0, 40), x[4].slice(0, 40)]), sum, seen, n, m };
}
async function bring(browser, name, bytes) {
  const cx = await browser.newContext({ viewport: { width: 1280, height: 800 } }), p = await cx.newPage(), errs = []; p.on("pageerror", (e) => errs.push(String(e).slice(0, 200)));
  const tmp = path.join(fs.mkdtempSync(path.join(require("os").tmpdir(), "wb-")), name); fs.writeFileSync(tmp, bytes);
  await p.goto("file://" + page0); await p.waitForFunction(() => window.PORTAL && PORTAL.shell && PORTAL.shell.pages && PORTAL.shell.pages.bringSource, null, { timeout: 60000 }); await p.waitForTimeout(800);
  const before = await p.evaluate(() => JSON.parse(localStorage.getItem("portal.pages") || "[]").map((x) => x.id));
  await p.evaluate(() => PORTAL.shell.pages.bringSource()); await p.waitForSelector("#br-choose"); await p.waitForTimeout(200);
  const fc = p.waitForEvent("filechooser"); await p.click("#br-choose"); await (await fc).setFiles(tmp);
  const state = await Promise.race([p.waitForSelector("#page-make:not([disabled])", { timeout: 900000 }).then(() => "made"), p.waitForSelector(".up-err, .br-err", { timeout: 900000 }).then(() => "refused")]).catch(() => "nothing");
  if (state !== "made") { const why = await p.evaluate(() => (document.querySelector(".up-err, .br-err") || {}).textContent || ""); await cx.close(); return { refused: why || "the window never offered to make it", tabs: [], errs }; }
  // what the window says of each sheet, and which it ticks
  const said = await p.evaluate(() => [...document.querySelectorAll(".sh-tabs > *, .sh-row")].map((r) => { const t = r.querySelector('[role="switch"], [role="checkbox"]'), n = r.querySelector("input[type=text]"), f = r.querySelector(".sh-t"); return { name: n ? n.value : "", on: t ? t.getAttribute("aria-checked") === "true" : null, text: (f || r).textContent.replace(/\s+/g, " ").trim(), all: r.textContent }; }).filter((x) => x.text));
  await p.click("#page-make"); await p.waitForFunction(() => /^#data-/.test(location.hash) && !document.querySelector("#page-make"), null, { timeout: 900000 }); await p.waitForTimeout(1200);
  const note = await p.evaluate(() => [...document.querySelectorAll(".sd-t")].map((x) => x.textContent).join(" "));
  const tabs = await p.evaluate((before) => JSON.parse(localStorage.getItem("portal.pages") || "[]").filter((x) => before.indexOf(x.id) < 0 && !x.tabs).map((x) => { const d = PORTAL.shell.pages.data(x.id) || {}; return { id: x.id, sheet: String((d.source || {}).sheet || ""), name: x.tab ? String(x.tab.name || "") : "", rows: (d.rows || []).length }; }), before);
  return { p, cx, tabs, said, note, errs };
}
async function check(browser, name, bytes, plant) {
  const sheets = read(bytes); if (plant) plant(sheets); const got = await bring(browser, name, bytes), out = { name, sheets: {}, note: got.note || "", refused: got.refused || "", errs: got.errs };
  for (const s of sheets) {
    const tab = got.tabs.filter((t) => t.sheet === s.name)[0] || (sheets.length === 1 || got.tabs.length === 1 && !got.tabs[0].sheet ? got.tabs[0] : null), o = (out.sheets[s.name] = { there: [s.rows, s.cols], sum: [s.sum, 0], kinds: {}, eg: {} });
    if (!s.cells.size) { o.empty = true; if (tab) o.kinds.extra = tab.rows; continue; }
    if (!tab) { const w = (got.said || []).filter((x) => x.name === s.name || x.all.indexOf(s.name) >= 0)[0]; o.left = w ? w.text : got.refused || "nothing is said of it"; o.kinds.missing = s.cells.size; continue; }
    const STEP = 2000; let n = 0, m = 0;
    for (let a = 0; a < Math.max(s.rows, n || 1); a += STEP) {
      const file = {}; for (let r = a; r < a + STEP; r++) for (let c = 0; c < s.cols; c++) { const x = s.cells.get(r + "," + c); if (x) file[r + "," + c] = x; }
      const g = await got.p.evaluate(compare, [tab.id, a, a + STEP, s.cols, file]); n = g.n; m = g.m; o.sum[1] += g.sum;
      g.out.forEach((x) => { o.kinds[x[2]] = (o.kinds[x[2]] || 0) + 1; if (CELLS.indexOf(x[2]) >= 0) ((o.cells = o.cells || {})[x[2]] = o.cells[x[2]] || {})[colOf(x[1]) + (x[0] + 1)] = [x[3], x[4]]; const e = (o.eg[x[2]] = o.eg[x[2]] || []); if (e.length < 4) e.push(colOf(x[1]) + (x[0] + 1) + " there “" + cut(x[3]) + "” here “" + cut(x[4]) + "”"); });
    }
    o.here = [n, m]; if (tab.name && tab.name !== s.name) o.as = tab.name;      // the tab goes by another name than its sheet: said
  }
  if (got.cx) await got.cx.close(); return out;
}
function print(r) {
  console.log("\n" + r.name + (r.refused ? "   REFUSED: " + cut(r.refused) : "") + (r.note ? "   (" + r.note.slice(0, 120) + ")" : "")); r.errs.forEach((e) => console.log("   a fault on the page: " + e));
  Object.keys(r.sheets).forEach((n) => { const o = r.sheets[n], k = KINDS.filter((x) => o.kinds[x]);
    console.log("  " + n + ": " + (o.empty ? "empty there" : o.there[0] + " rows by " + o.there[1] + " columns there") + (o.here ? ", " + o.here[0] + " by " + o.here[1] + " here" + (o.as ? " (its tab is named " + cut(o.as) + ")" : "") : o.left ? "; no tab: " + o.left.slice(0, 110) : "") + (o.here ? "; figures add up to " + +o.sum[0].toFixed(6) + " there, " + +o.sum[1].toFixed(6) + " here" : "") + (k.length ? "" : "; every cell the same"));
    k.forEach((x) => console.log("    " + x + " " + o.kinds[x] + (o.eg[x] ? ": " + o.eg[x].join("; ") : ""))); });
}

const browser = await chromium.launch({ args: ["--js-flags=--max-old-space-size=4096"] });
if (ARGS.length) {      // any file: nothing is held against a list
  let red = 0; for (const f of ARGS) { const r = await check(browser, path.basename(f), new Uint8Array(fs.readFileSync(f))); print(r); if (r.refused || r.errs.length) red++; Object.values(r.sheets).forEach((o) => { red += KINDS.reduce((n, k) => n + (o.kinds[k] || 0), 0); }); }
  await browser.close(); console.log(red ? "\n" + red + " differ" : "\nEvery cell of every sheet is the same"); process.exit(red ? 1 : 0);
}
// the made-up books against the list of what differs today: a sheet's count of a kind may fall, never rise; a kind the list does not hold is red
const list = fs.existsSync(LIST) ? JSON.parse(fs.readFileSync(LIST, "utf8")) : { books: {} }, now = {}, bad = [], less = [];
// the tests' own files beside the made-up ones: twelve workbooks of the kinds companies use (made up; tests/workbooks/, the coordinator's fresh reviewer, 24 December 2026)
const DIR = path.join(ROOT, "tests", "workbooks"), kept = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => /\.xls[xm]$/i.test(f)).sort().map((f) => ({ name: f, bytes: new Uint8Array(fs.readFileSync(path.join(DIR, f))) })) : [];
// lists whose rows and cells name no address, as the app's own download writes them (step HF5, point F342): under one part of the reading (3.9 MB of sheet), just over it (4.1), two parts and more with some
// addresses, rows left empty, cells left out, formulas and a list of shared words that is itself read in parts (8), and by hand 30 MB; where a part ends (inside a row, a cell, a word) is the browser's to say.
// The last is point F406's: every address, a few plain figures on top of a column, nothing under them, its first per cent in the second part of the reading (a plain 0.5 shown as "50%" is a figure that differs)
const BARE = [bare({ mb: 3.9, cols: 12 }), bare({ mb: 4.1, cols: 12 }), bare({ mb: 8, cols: 6, addr: "some", words: "long", formula: true }), bare({ rows: 60000, cols: 4, addr: "all", quiet: 20, late: 40000 })].concat(LARGE ? [bare({ mb: 30, cols: 12 })] : []);
for (const b of books().concat(kept, BARE, LARGE ? [large()] : []).filter((b) => !ONLY || b.name.indexOf(ONLY) >= 0)) {
  const r = await check(browser, b.name, b.bytes); print(r); now[b.name] = {}; if (r.refused && !(list.refused || {})[b.name]) bad.push(b.name + " was refused: " + cut(r.refused)); if (r.refused) (now["#refused"] = now["#refused"] || {})[b.name] = r.refused.slice(0, 160); r.errs.forEach((e) => bad.push(b.name + ": a fault on the page: " + e));
  Object.keys(r.sheets).forEach((n) => { const o = r.sheets[n], was = ((list.books[b.name] || {})[n]) || {}; now[b.name][n] = {}; KINDS.forEach((k) => {
    const v = o.kinds[k] || 0, w = was[k], got = (o.cells || {})[k] || {}; if (v) now[b.name][n][k] = CELLS.indexOf(k) >= 0 ? got : v;
    if (w && typeof w === "object") {      // held cell by cell: the same cells, the same two figures
      Object.keys(got).forEach((a) => { if (!w[a]) bad.push(b.name + ", " + n + " " + a + ": " + k + ", there “" + cut(got[a][0]) + "” here “" + cut(got[a][1]) + "”, and the list does not hold this cell"); else if (JSON.stringify(w[a]) !== JSON.stringify(got[a])) bad.push(b.name + ", " + n + " " + a + ": " + k + ", there “" + cut(got[a][0]) + "” here “" + cut(got[a][1]) + "”, the list holds " + JSON.stringify(w[a])); });
      Object.keys(w).forEach((a) => { if (!got[a]) less.push(b.name + ", " + n + " " + a + ": " + k + " no longer (the list holds it)"); }); return;
    }
    if (v > (w || 0)) bad.push(b.name + ", " + n + ": " + k + " " + v + ", the list holds " + (w || 0)); else if (v < (w || 0)) less.push(b.name + ", " + n + ": " + k + " " + v + " (the list holds " + w + ")"); }); });
}
// the check sees what it is there to see: a figure changed in what the file is said to hold, and a cell that only the file holds, are each found, and nothing else
if (!ONLY) { const f = books().filter((b) => b.name === "formulas.xlsx")[0], r = await check(browser, f.name, f.bytes, (sh) => { const c = sh.filter((x) => x.name === "Prices")[0].cells; c.set("1,1", ["n", 99, 0]); c.set("9,0", ["s", "there alone", 0]); }), k = r.sheets.Prices.kinds;
  if (JSON.stringify(k) !== JSON.stringify({ figure: 1, missing: 1 })) bad.push("a planted difference is not found as it is: " + JSON.stringify(k)); }
// ---- there and back (step HF5, point F342): what the app downloads comes in again as it left. A list of twelve columns is brought in through the window, downloaded "With its values" through the
// window Download, and that download brought in: every cell of the second sheet reads as the cell of the first (30,000 rows, five parts of the reading; 250,000 with --large, by hand)
{
  const rows = LARGE ? 250000 : 30000, AGAIN = ["A1,North,Lyon,Lamp,Web,2026-01,2,10.5,4,1.25,yes,first", "A2,South,Porto,Desk,Shop,2026-02,3,20,8.5,2,no,second", "A3,East,Oslo,Lamp,Web,2026-03,5,7.25,3,0.5,yes,third", "A4,West,Riga,Desk,Phone,2026-04,7,12,6,1,no,fourth"];
  const csv = new TextEncoder().encode("Order,Region,Town,Kind,Channel,Month,Units,Price,Cost,Tax,Paid,Note\n" + Array.from({ length: rows }, (x, i) => AGAIN[i % 4].replace(/^A\d/, "A" + (i + 1))).join("\n") + "\n");
  // in the page: the words of rows [a, b) of a tab's sheet as they show, and how many rows and columns it holds
  const words = ([id, a, b]) => { const P = PORTAL.shell.pages, X = PORTAL.cells, W = (window.__wb = window.__wb || {}); let s = W[id]; if (!s) { const face = P.seen ? P.seen(id) : null; s = W[id] = face && face.sheet ? face.sheet : X.sheet({ v: 2, rows: PORTAL.sources.cells(P.data(id)), plain: 1 }); }
    const n = X.rows(s), m = X.cols(s), out = []; for (let r = a; r < Math.min(b, n); r++) { const l = []; for (let c = 0; c < m; c++) l.push(String(X.shows(s, r, c))); out.push(l); } return { n, m, out }; };
  // a cell comes back as it left when it reads as it read in the first sheet, or as the list itself wrote it (a month the first sheet shows as "Jan 2026" stands in the list, in the download and in the sheet it comes back as, as "2026-01": counted apart and said)
  const HEADS = "Order,Region,Town,Kind,Channel,Month,Units,Price,Cost,Tax,Paid,Note".split(","), LINES = (i) => (i === 0 ? HEADS : i <= rows ? AGAIN[(i - 1) % 4].replace(/^A\d/, "A" + i).split(",") : []);
  const A = await bring(browser, "Orders.csv", csv); let B = null, off = [], seen = 0, sizes = [], sum = 0, other = 0;
  if (!A.p || !A.tabs.length) bad.push("there and back: the list was not taken: " + cut(A.refused || "no tab"));
  else {
    const R = (fn) => A.p.evaluate((f) => new Function("r", "return (" + f + ")(r)")(PORTAL.shell.hosts.data.shadowRoot), fn.toString()); await R((r) => r.getElementById("ds-download").click()); await A.p.waitForSelector(".pz-card.dl #dl-go"); await A.p.waitForTimeout(300);
    await A.p.evaluate(() => [...document.querySelectorAll(".pz-kinds [data-k]")].find((b) => b.textContent.trim() === "With its values").click()); const [d] = await Promise.all([A.p.waitForEvent("download", { timeout: 900000 }), A.p.click("#dl-go")]), file = path.join(fs.mkdtempSync(path.join(require("os").tmpdir(), "wb-")), d.suggestedFilename()); await d.saveAs(file);
    const bytes = new Uint8Array(fs.readFileSync(file)), there = read(bytes)[0]; B = await bring(browser, path.basename(file), bytes);
    if (!B.p || !B.tabs.length) bad.push("there and back: the app's own download was not taken: " + cut(B.refused || "no tab"));
    else for (let a = 0, n = 1; a < n; a += 2000) {
      const x = await A.p.evaluate(words, [A.tabs[0].id, a, a + 2000]), y = await B.p.evaluate(words, [B.tabs[0].id, a, a + 2000]); n = Math.max(x.n, y.n); sizes = [x.n, x.m, y.n, y.m, there.rows, there.cols];
      for (let r = 0; r < Math.max(x.out.length, y.out.length); r++) for (let c = 0; c < Math.max(x.m, y.m); c++) { const u = (x.out[r] || [])[c], v = (y.out[r] || [])[c], w = LINES(a + r)[c]; seen++; if (c === 6 && r + a > 0) sum += +v || 0; if (u !== v && v === w) other++; else if (u !== v && off.push(colOf(c) + (a + r + 1) + " left as “" + cut(u == null ? "" : u) + "” came back as “" + cut(v == null ? "" : v) + "”") > 400000) break; }
    }
    const want = rows / 4 * 17;      // Units: 2, 3, 5 and 7 over and over
    console.log("\nthere and back: " + rows.toLocaleString("en") + " rows by 12 columns; the first sheet " + sizes[0] + " by " + sizes[1] + ", the download " + sizes[4] + " by " + sizes[5] + ", the sheet it comes back as " + sizes[2] + " by " + sizes[3] + "; " + seen.toLocaleString("en") + " cells compared, " + off.length + " differ" + (off.length ? ": " + off.slice(0, 4).join("; ") : "") + (other ? "; " + other.toLocaleString("en") + " read as the list wrote them, not as the first sheet showed them (a month)" : "") + "; Units come back as " + sum + " (worked out: " + want + ")");
    if (off.length || sizes[0] !== rows + 1 || sizes[2] !== rows + 1 || sizes[4] !== rows + 1 || sizes[1] !== 12 || sizes[3] !== 12 || sizes[5] !== 12 || sum !== want || other > rows) bad.push("there and back: the app's own download does not come in again as it left: " + off.length + " cells differ, rows " + sizes[0] + " then " + sizes[4] + " in the file then " + sizes[2] + (off.length ? "; " + off.slice(0, 3).join("; ") : ""));
    A.errs.concat(B.errs).forEach((e) => bad.push("there and back: a fault on the page: " + e));
  }
  if (A.cx) await A.cx.close(); if (B && B.cx) await B.cx.close();
}
await browser.close();
const refused = now["#refused"] || {}; delete now["#refused"];
if (WRITE) { const keep = Object.assign({}, list.books); Object.keys(now).forEach((k) => { keep[k] = now[k]; }); fs.writeFileSync(LIST, JSON.stringify({ about: list.about || "What differs today between each made-up workbook (tools/workbooks.mjs) and what the app makes of it, a sheet and a kind, as `node tools/check-workbook.mjs` counts it (step WB1). A count may fall, never rise; the step that mends writes the list anew (--write) after reading what changed. Every count here is a fault that waits for its step. `refused`: a file the window does not take today, with its words.", why: list.why || {}, refused: refused, books: keep }, null, 1) + "\n"); console.log("\nThe list is written: tests/workbooks.json"); process.exit(0); }
if (less.length) console.log("\nFewer than the list holds (write it anew, --write):\n  " + less.join("\n  "));
if (bad.length) { console.log("\nFAILED:\n  " + bad.join("\n  ")); process.exit(1); }
console.log("\nall passed: no sheet differs more than the list holds, and the app's own download comes in again as it left");
