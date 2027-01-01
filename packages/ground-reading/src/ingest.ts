// Reads any file of figures into plain values: a workbook, a text with any delimiter, a web page, a list in JSON. The file need not be tidy. Its twin in the page builder
// (`old-studio/engine/ingest/table.py`, `chargeback.py`) reads by the same rules: the two are kept in step.
// `fileReader` makes one reader from what it is handed. The page makes one, and the reader that works beside the page (a worker, started from the same script) makes its own.
// Its rules stand in three files that ask each other: the cells of a file (`ingest-cells.ts`), what a cell means (`ingest-figures.ts`), a table as a record (`ingest-tables.ts`).
// How a reading goes stands here: whole or a piece at a time, on the page or beside it, one after the other, told as it goes, and stopped.
import { fileCells, type AskedLater, type Loose, type Raw } from './ingest-cells.ts';
import { fileFigures } from './ingest-figures.ts';
import { fileTables } from './ingest-tables.ts';

export interface Counts { worked: number; asked: number }      // a cell's rules: worked out, and asked

// What the reader asks of others. Each is asked every time a rule runs: some of the page's scripts come later, and beside the page there are none.
export interface ReaderAsk {
  words(): Raw;                                    // the company's own words in a text (`{coe}`), as a function; nothing where there is none
  currency(): Raw;                                 // the currency of a source, as a function
  year(): number;                                  // the year of today, for months written without one
  headAt(): Raw;                                   // which line of a kept sheet holds the names, as a function
  sources(): Raw;                                  // three rules of a data source: `figWords`, `headAt`, `labelled`
  names(): Raw;                                    // how a name shows: `show`, `look`, `one`, `kept`, `sign`, `fig`
  // the rules of a record that has been read before, which have not moved yet: what was chosen for it, and by which names it was known
  pgBare(d: Raw): Raw;
  pgFile(x: Raw, w: string): string;
  pgOthers(d: Raw): Raw;
  pgKept(map: Raw): Raw;
  figForm(eu: Raw): Raw;                           // the number format a column of typed figures keeps
  // how a reading goes
  progress(): Raw;                                 // who listens how far a reading is, as a function; nothing where nobody does
  piece(): Raw;                                    // the bytes of a piece, where a check sets them
  alone(): boolean;                                // whether the page reads by itself (a check sets it)
  did(what: string): void;                         // one more of this was done: for the page's count of its work
  ruled(before: Counts, after: Counts): void;      // what a reading cost in cell rules, for the same count
  after(act: () => void, ms: number): Raw;         // does it once, so much later
  unafter(t: Raw): void;                           // and never, where it has not been done yet
  worker: {                                        // the reader beside the page: this same script, started a second time
    can(): boolean;                                // whether this page may start one
    text(): string;                                // the address of its script, made for it alone
    start(at: string): Raw;
    drop(at: string): void;                        // the address is no longer needed
  };
}

type Job = (name: string, tables: Raw, map: Raw) => Raw;                       // what is made of a file's tables
interface Said extends Error { unreadable?: boolean; cancelled?: boolean; match?: Raw }
interface Plain { message: string; name: string; unreadable: boolean; cancelled: boolean; match: Raw }      // the same, as it is sent from the worker to the page
interface Turn { id: string; name: string; blob: Blob; map: Raw; say: Raw; off: boolean; here?: boolean; ok(r: Raw): void; no(e: Raw): void }      // a reading that waits for its turn

// How a reading goes: one closed function, made once by `fileReader`. It remembers the file it read last, for a little while, and the readings that wait.
function readings(ask: ReaderAsk, cells: ReturnType<typeof fileCells>, figures: ReturnType<typeof fileFigures>, tables: ReturnType<typeof fileTables>) {
  const {
    readFile, forgetCells, RULED, Unreadable, starts, OLD, clean, delimiter, NOT_BOOK, NS, sheetNames, beside, bookForms, strings, sheet, isNum, worn, listed, openDoc, OTHER,
  } = cells, { squeeze, MATCH, pgNamed } = figures, { keptIn } = tables;
  // ---- reading in parts (the owner chose "read large files in parts": "a very large upload is read a piece at a time, not
  // refused and not freezing the tab"). A file handed over as itself (a Blob) is read a piece at a time: text is decoded piece
  // by piece and cut into lines as it comes, a workbook's sheets are unpacked as a stream and read row by row, so the whole
  // file is never one buffer or one string. The tables are then given to the same job as a file read whole. Where a worker can
  // be started, all of it runs there and only the result comes back, so the page goes on answering; where it cannot (a page
  // that forbids workers), the same reading runs here. Nothing is decided: the tables are word for word those readFile gives
  // (the walkthrough reads every untidy test file both ways, in pieces of a few bytes, and compares).
  var PIECE = 4194304, STOP: boolean | null = null, CACHE: Raw = null, CACHE_T: Raw = null, STEP: Raw = null;
  function isBlob(x: unknown): x is Blob { return typeof Blob !== "undefined" && x instanceof Blob; }
  function run(id: string, name: string, src: Blob | Uint8Array, map: Raw): Promise<Raw> {
    if (isBlob(src)) return inParts(id, name, src, map);
    return Promise.resolve().then(function () { return readFile(name, src); }).then(function (f) { var r0 = ruledNow(); if (src && src.length > READ_HERE) ask.did("readHere"); var r = JOBS[id](name, f, map); ask.ruled(r0, ruledNow()); return r; }).then(function (r) { forgetCells(); return r; }, function (e) { forgetCells(); throw e; });
  }
  // what a reading cost, counted for the budgets (step HF8; tools/perf/bigsave.js): `cellRule` a cell's rule worked out, `cellAsk` one asked (the page's ledger, `ask.ruled`, also of what the reading worker did:
  // it says its counts with its answer); `readHere`: a text of more than `READ_HERE` bytes read on the page's own thread, where the page stands still meanwhile
  var READ_HERE = 2097152;
  function ruledNow() { return { worked: RULED.worked, asked: RULED.asked }; }
  function piece(): number { var n = +ask.piece(); return n > 0 ? n : PIECE; }
  function halted() { var e: Said = new Error("Reading was stopped. Nothing was changed."); e.unreadable = true; e.cancelled = true; return e; }
  function tell(s: Loose) { var f = STEP || (NOWIN && NOWIN.here && NOWIN.say) || ask.progress(); if (typeof f === "function") try { f(s); } catch (e) {} }
  // each file handed over is known by itself, not by its name and size: two files of one name never share what was read
  var BLOBS = typeof WeakMap !== "undefined" ? new WeakMap<Blob, number>() : null, BLOB_N = 0;
  function idOf(blob: Blob) { if (!BLOBS) return ++BLOB_N; var k = BLOBS.get(blob); if (!k) { k = ++BLOB_N; BLOBS.set(blob, k); } return k; }
  // the same text, held by itself: a piece of a large text would otherwise keep the whole piece in memory; a value that comes
  // back (a country, a month, a type) is kept once per column
  function interner() {
    var maps: Map<string, string>[] = [];
    return function (k: number, s: Raw) {
      if (typeof s !== "string") return s;
      var m = maps[k] || (maps[k] = new Map()), v = m.get(s);
      if (v !== undefined) return v;
      v = s.length > 12 ? (" " + s).slice(1) : s;
      if (m.size < 20000) m.set(v, v);
      return v;
    };
  }
  // delimited(), fed a piece at a time: the same states (in quotes or not, the cell, the row), so the same rows. The last
  // character of a piece waits for the next one, which says whether a quote is doubled or a \r is followed by \n.
  function lines(d: string) {
    var rows: Raw = [], row: string[] = [], cell = "", q = false, carry = "", keep = interner();
    var SPECIAL = new RegExp('["\\r\\n' + (d === "\t" ? "\\t" : d === "|" ? "\\|" : d) + "]", "g");
    function put() { row.push(keep(row.length, cell)); cell = ""; }
    function brk(t: string) { for (var x = t.indexOf("\n"); x >= 0; x = t.indexOf("\n", x + 1)) (rows.gap || (rows.gap = [])).push(rows.length + 1); return t; }      // as `delimited` counts them
    function endRow() { put(); if (row.length > 1 || row[0] !== "") rows.push(row); else (rows.gap || (rows.gap = [])).push(rows.length); row = []; }
    rows.sep = d;
    function eat(s: string, last: boolean) {
      s = carry + s; carry = "";
      var n = s.length, lim = last ? n : n - 1, i = 0, j, m, c;
      while (i < lim) {
        if (q) {
          j = s.indexOf('"', i);
          if (j < 0 || j >= lim) { cell += brk(s.slice(i, lim)); i = lim; break; }
          cell += brk(s.slice(i, j));
          if (j + 1 < n && s.charAt(j + 1) === '"') { cell += '"'; i = j + 2; } else { q = false; i = j + 1; }
        } else {
          SPECIAL.lastIndex = i; m = SPECIAL.exec(s); j = m ? m.index : -1;
          if (j < 0 || j >= lim) { cell += s.slice(i, lim); i = lim; break; }
          cell += s.slice(i, j); c = s.charAt(j); i = j + 1;
          if (c === '"') q = true;
          else if (c === d) put();
          else { if (c === "\r" && i < n && s.charAt(i) === "\n") i++; endRow(); }
        }
      }
      carry = s.slice(i);
    }
    return { push: function (s: string) { eat(s, false); }, end: function () { eat("", true); endRow(); return rows; } };
  }
  // A Blob a piece at a time: each(bytes, the last piece?) for every piece, in order
  function pieces(blob: Blob, from: number, each: (bytes: Uint8Array, last: boolean) => void) {
    var size = blob.size, n = piece();
    function next(at: number): Promise<void> {
      if (STOP) return Promise.reject(halted());
      if (at >= size) return Promise.resolve();
      return blob.slice(at, Math.min(size, at + n)).arrayBuffer().then(function (buf) {
        var end = Math.min(size, at + n); each(new Uint8Array(buf), end >= size); tell({ phase: "read", done: end, total: size });
        return next(end);
      });
    }
    return next(from);
  }
  function whole(name: string, blob: Blob) { return blob.arrayBuffer().then(function (buf) { if (STOP) throw halted(); tell({ phase: "read", done: blob.size, total: blob.size }); return readFile(name, new Uint8Array(buf)); }); }
  var LONG = '<script type="application/json" id="sed-data">';
  // Text read in parts: decoded as decode() decodes it (its mark, UTF-16 by its zeros, UTF-8, failing that Windows-1252) and
  // cut into rows as delimited() cuts it. Only plain delimited text is read so: JSON, a page's own export and an HTML table
  // are read whole (in the worker all the same), so readFile's choice between them stays exactly as it is.
  function textParts(name: string, blob: Blob): Promise<Raw> {
    var size = blob.size;
    return blob.slice(0, Math.min(size, 65536)).arrayBuffer().then(function (buf) {
      var b = new Uint8Array(buf);
      if (size === 0) throw Unreadable("This file is empty.");
      if (starts(b, OLD)) return blob.arrayBuffer().then(function (all1) { return readFile(name, new Uint8Array(all1)); });      // the old spreadsheet format, a workbook locked with a password: said at once
      if (starts(b, [0x25, 0x50, 0x44, 0x46])) return readFile(name, b);      // a PDF too
      var enc = "utf-8", skip = 0, fatal = true, i, n = Math.min(size, 2000), odd = 0, even = 0;
      if (b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf) { skip = 3; fatal = false; }
      else if (b[0] === 0xff && b[1] === 0xfe) { enc = "utf-16le"; skip = 2; fatal = false; }
      else if (b[0] === 0xfe && b[1] === 0xff) { enc = "utf-16be"; skip = 2; fatal = false; }
      else if (n >= 4) {
        for (i = 0; i < n; i++) if (b[i] === 0) { if (i % 2) odd++; else even++; }
        if (odd * 10 > n * 3 && even * 10 < n) { enc = "utf-16le"; fatal = false; }
        else if (even * 10 > n * 3 && odd * 10 < n) { enc = "utf-16be"; fatal = false; }
      }
      var isJson = /\.json$/.test(name.toLowerCase());
      function pass(enc: string, fatal: boolean): Promise<Raw> {                                    // -> the rows, or "whole" when the text must be read whole
        var dec = fatal ? new TextDecoder(enc, { fatal: true, ignoreBOM: true }) : new TextDecoder(enc), head = "", p: Raw = null, tail = "", go = "";
        function feed(t: string, last: boolean) {
          if (go) return;
          var look = (tail + t).toLowerCase();
          if (look.indexOf("<table") >= 0 || (tail + t).indexOf(LONG) >= 0) { go = "whole"; return; }      // an HTML table or a page's own export, wherever it stands
          tail = (tail + t).slice(-LONG.length);
          if (!p) {
            head += t; if (head.length < 20000 && !last) return;
            var start = clean(head.slice(0, 200)).slice(0, 1);
            if (isJson || start === "{" || start === "[" || /<html\b|<!doctype/i.test(head.slice(0, 2000))) { go = "whole"; return; }
            p = lines(delimiter(head)); p.push(head); head = "";
            return;
          }
          p.push(t);
        }
        return pieces(blob, skip, function (bytes, last) { if (go) return; feed(dec.decode(bytes, { stream: !last }), last); }).then(function () {
          if (go) return go;
          if (!p) feed("", true); if (go) return go;
          return p.end();
        });
      }
      return pass(enc, fatal).then(null, function (e) {
        if (e && (e.cancelled || e.unreadable)) throw e;
        if (fatal && e instanceof TypeError) return pass("windows-1252", false);      // not UTF-8 after all: the whole text again as Windows-1252
        throw e;
      }).then(function (rows) { return rows === "whole" ? whole(name, blob) : ["text", [rows], {}]; });
    });
  }
  // A workbook read in parts: its table of contents from the end of the file, then each part it needs unpacked as a stream.
  // A sheet is cut after its last complete row and read by sheet(), so its rows are the ones sheet() finds in the whole.
  function xlsxParts(blob: Blob): Promise<Raw> {
    if (typeof DecompressionStream === "undefined") return Promise.reject(Unreadable("This browser cannot open Excel files. Save the sheet as CSV and choose that file."));
    var size = blob.size, from = Math.max(0, size - 66022), files: Record<string, { method: number; size: number; local: number }> = {}, done = 0;
    return blob.slice(from).arrayBuffer().then(function (buf) {
      var t = new Uint8Array(buf), v = new DataView(buf), end = -1, i;
      for (i = t.length - 22; i >= 0 && from + i >= size - 66000; i--) if (v.getUint32(i, true) === 0x06054b50) { end = i; break; }
      if (end < 0) throw 0;
      var count = v.getUint16(end + 10, true), at = v.getUint32(end + 16, true);
      return blob.slice(at, from + end).arrayBuffer().then(function (cb) {
        var c = new DataView(cb), o = 0;
        for (i = 0; i < count; i++) {
          if (c.getUint32(o, true) !== 0x02014b50) throw 0;
          var nameLen = c.getUint16(o + 28, true), nm = new TextDecoder("utf-8").decode(new Uint8Array(cb, o + 46, nameLen));
          files[nm] = { method: c.getUint16(o + 10, true), size: c.getUint32(o + 20, true), local: c.getUint32(o + 42, true) };
          o += 46 + nameLen + c.getUint16(o + 30, true) + c.getUint16(o + 32, true);
        }
      });
    }).then(null, function () { throw Unreadable(NOT_BOOK); }).then(function () {
      var total = 0; Object.keys(files).forEach(function (k) { total += files[k].size; });
      // a part of the workbook as text, a piece at a time: take(text, the last piece?)
      function open(nm: string, take: (text: string, last: boolean) => void): Promise<void> {
        var f = files[nm];
        return blob.slice(f.local, f.local + 30).arrayBuffer().then(function (h) {
          var hv = new DataView(h), start = f.local + 30 + hv.getUint16(26, true) + hv.getUint16(28, true), raw = blob.slice(start, start + f.size);
          if (f.method !== 0 && f.method !== 8) throw 0;
          // (step HF5) a part never holds more than a piece: what the browser hands in one go is cut there, so the checks that read in pieces of a few bytes end a part inside a row, a cell and a word of a workbook too
          var s = raw.stream().pipeThrough(new TransformStream({ transform: function (ch, ctl) { for (var n = piece(), o = 0, part; o < ch.length; o += n) { part = o || ch.length > n ? ch.subarray(o, o + n) : ch; done += part.length; tell({ phase: "read", done: Math.min(done, size), total: Math.max(total, 1) }); ctl.enqueue(part); } } }));      // (how far the reading is, is said a piece at a time: a check counts the pieces by it)
          if (f.method === 8) s = s.pipeThrough(new DecompressionStream("deflate-raw"));
          var rd = s.getReader(), dec = new TextDecoder("utf-8");
          function pump(): Promise<void> {
            return rd.read().then(function (r) {
              if (STOP) { try { rd.cancel(); } catch (e) {} throw halted(); }
              if (r.done) { take(dec.decode(), true); return; }
              take(dec.decode(r.value, { stream: true }), false); return pump();
            });
          }
          return pump();
        });
      }
      function text(nm: string) { var out: string[] = []; return open(nm, function (t) { out.push(t); }).then(function () { return out.join(""); }); }
      // the elements of one kind in a stream of XML (rows of a sheet, strings of the shared table): cut after the last whole one
      function each(nm: string, tag: string, read: (xml: string) => void) {
        var buf = "", END = new RegExp("</" + NS + tag + ">$");
        function cut(last: boolean) {
          if (last) { if (buf) read(buf); buf = ""; return; }
          var k = buf.length, at = -1;
          while ((k = buf.lastIndexOf(tag + ">", k - 1)) >= 0) { if (END.test(buf.slice(Math.max(0, k - 40), k + tag.length + 1))) { at = k + tag.length + 1; break; } if (k === 0) break; }
          if (at > 0) { read(buf.slice(0, at)); buf = buf.slice(at); }
        }
        return open(nm, function (t, last) { buf += t; if (buf.length >= piece() || last) cut(last); });
      }
      var SHEET = /^xl\/worksheets\/sheet([0-9]+)\.xml$/, names = Object.keys(files).filter(function (n) { return SHEET.test(n); }).sort(function (x, y) { return (SHEET.exec(x) as Raw)[1] - (SHEET.exec(y) as Raw)[1]; });
      if (!names.length) throw Unreadable("This file is not an Excel workbook (.xlsx): no sheet was found in it.");
      function titles(): Promise<Raw> {
        if (!files["xl/workbook.xml"]) return Promise.resolve({});
        return Promise.all([text("xl/workbook.xml"), files["xl/_rels/workbook.xml.rels"] ? text("xl/_rels/workbook.xml.rels") : ""]).then(function (x) { return sheetNames(x[0], x[1]); }).then(null, function () { return {}; });
      }
      var shared: Raw = [], tables: Raw = [], bs = {}, fm: Raw = null;
      return beside(names, function (n: Raw) { return !!files[n]; }, text).then(function (x) { bs = x; return bookForms(files, text); }).then(function (x) { fm = x; }).then(function () { return files["xl/sharedStrings.xml"] ? each("xl/sharedStrings.xml", "si", function (xml) { var got = strings(xml); for (var i = 0; i < got.length; i++) shared.push(got[i]); }) : null; }).then(function () {
        var k = 0;
        function next(): Promise<void> {
          if (k >= names.length) return Promise.resolve();
          var rows: Raw = [], keep = interner(); tables.push(rows); rows.fx = []; rows.dy = []; rows.no = []; rows.wk = {}; rows.mg = [];
          return each(names[k++], "row", function (xml) {
            // (step MS1b) every piece keeps its rows' own numbers: a piece cannot know whether a later one holds a formula; a piece's formulas stand by their rows' places in the whole list
            var had = Object.keys(rows.nf = rows.nf || {}), got = sheet(xml, shared, true, fm, rows.nf, rows.no.length ? rows.no[rows.no.length - 1] : -1), base = rows.length, q;
            // (step HF5, point F406) a per cent first met in this part says of the plain figures of that column in the earlier parts too that they are none, as it does of those before it in its own part
            Object.keys(rows.nf).forEach(function (c) { var x = rows.nf[c].x, mine; if (had.indexOf(c) >= 0 || rows.nf[c].k.charAt(0) !== "p" || !base) return; mine = Array.from(x); x.clear(); for (q = 0; q < base; q++) if (isNum(rows[q][c])) x.set(rows[q], ""); mine.forEach(function (e: Raw) { x.set(e[0], e[1]); }); }); rows.tm = rows.tm || {}; Object.keys(got.tm).forEach(function (c) { rows.tm[c] = (rows.tm[c] || 0) + got.tm[c]; }); rows.hidR = (rows.hidR || 0) + got.hidR; rows.hidC = (rows.hidC || []).concat(got.hidC);
            for (q = 0; q < got.mg.length; q++) rows.mg.push(got.mg[q]);
            for (q = 0; q < (got.no || []).length; q++) rows.no.push(got.no[q]); for (q = 0; q < got.fx.length; q++) { got.fx[q][0] += base; rows.fx.push(got.fx[q]); } for (q = 0; q < (got.dy || []).length; q++) { got.dy[q][0] += base; rows.dy.push(got.dy[q]); } Object.keys(got.wk).forEach(function (c) { for (q = 0; q < got.wk[c].length; q += 2) worn(rows.wk, c, got.wk[c][q] + base, got.wk[c][q + 1]); });      // (a piece that holds no row has no numbers)
            got.forEach(function (r: Raw) { for (var c = 0; c < r.length; c++) if (typeof r[c] === "string") r[c] = keep(c, r[c]); rows.push(r); });
          }).then(next);
        }
        return next();
      }).then(titles).then(function (by) {
        return ["xlsx", listed(names, tables, by, bs), {}];
      }).then(null, function (e) { throw e && e.unreadable ? e : Unreadable(NOT_BOOK); });
    });
  }
  function fileParts(name: string, blob: Blob): Promise<Raw> {
    if (blob.size === 0) return Promise.reject(Unreadable("This file is empty."));
    return blob.slice(0, 90).arrayBuffer().then(function (b: ArrayBuffer) { if (openDoc(new Uint8Array(b))) throw Unreadable(OTHER); return starts(new Uint8Array(b), [0x50, 0x4b]) ? xlsxParts(blob) : textParts(name, blob); });
  }
  // Here: the tables of the last file read in parts are kept a little while, so a second job on the same file (a match
  // of the columns) does not read it again
  function here(id: string, name: string, blob: Blob, map: Raw, key: number): Promise<Raw> {
    if (CACHE_T) { ask.unafter(CACHE_T); CACHE_T = null; }
    STOP = null;
    var got = map && map.kept ? Promise.resolve(keptIn(map.kept)) : CACHE && CACHE.key === key ? Promise.resolve(CACHE.f) : (CACHE = null, fileParts(name, blob).then(function (f) { CACHE = { key: key, f: f }; return f; }));
    return got.then(function (f) { tell({ phase: "build" }); return JOBS[id](name, f, map); }).then(function (r) { forgetSoon(); forgetCells(); return r; }, function (e) { forgetSoon(); forgetCells(); throw e; });
  }
  function forgetSoon() { if (CACHE_T) ask.unafter(CACHE_T); CACHE_T = ask.after(function () { CACHE = null; CACHE_T = null; }, 120000); }
  // The worker: this very script, started a second time beside the page. One job at a time; it is stopped after two minutes
  // without one, which frees what it held. A page that forbids workers reads here instead (the walkthrough checks both).
  var W: Raw = null, W_T: Raw = null, WHERE = "";
  function plainErr(e: Raw): Plain { return { message: e && e.message ? e.message : String(e), name: e && e.name || "", unreadable: !!(e && e.unreadable), cancelled: !!(e && e.cancelled), match: e && e.match || null }; }
  function fromErr(o: Plain) { var e: Said = new Error(o.message); e.unreadable = o.unreadable; if (o.cancelled) e.cancelled = true; if (o.match) e.match = o.match; if (o.name === "RangeError") e.name = "RangeError"; return e; }
  function worker(): Promise<Raw> {
    if (W === false || ask.alone()) return Promise.resolve(null);
    if (W) return Promise.resolve(W);
    return new Promise(function (ok) {
      var w: Raw, url: Raw, settled = false;
      function no() { if (settled) return; settled = true; try { if (w) w.terminate(); } catch (e) {} try { if (url) ask.worker.drop(url); } catch (e) {} W = false; ok(null); }
      if (!ask.worker.can()) { no(); return; }
      try { url = ask.worker.text(); w = ask.worker.start(url); } catch (e) { no(); return; }
      var t = ask.after(no, 5000);
      w.onmessage = function (ev: Raw) { if (settled || !ev.data || !ev.data.ready) return; settled = true; ask.unafter(t); W = { w: w, url: url, job: null }; w.onmessage = heard; w.onerror = broke; ok(W); };
      w.onerror = function () { ask.unafter(t); no(); };
    });
  }
  function heard(ev: Raw) {
    var q = W && W.job, m = ev.data || {}; if (!q) return;
    if (m.step) { if (typeof q.say === "function") try { q.say(m.step); } catch (e) {} else tell(m.step); return; }
    W.job = null; idleSoon();
    if (m.error) q.no(fromErr(m.error));
    else { if (m.ruled) ask.ruled(m.ruled[0], m.ruled[1]); var got = m.done; if (got && m.match) Object.defineProperty(got, "match", { value: m.match, enumerable: false }); q.ok(got); }
  }
  function broke(ev: Raw) {                                               // the worker stopped (out of memory, as a rule): said in words, and a new one next time
    var q = W && W.job, m = ev && ev.message ? String(ev.message) : "";
    try { W.w.terminate(); ask.worker.drop(W.url); } catch (e) {} W = null;
    if (q) { var e = new Error("The reader stopped while reading this file" + (m ? " (" + m + ")" : "") + ": it is too large for the memory of this device."); e.name = "RangeError"; q.no(e); }
  }
  function idleSoon() { if (W_T) ask.unafter(W_T); W_T = ask.after(function () { if (W && !W.job) { try { W.w.terminate(); ask.worker.drop(W.url); } catch (e) {} W = null; } }, 120000); }
  // One reading at a time, in the order they were asked (step HF8, decision 10016). The worker answers with no name on its answer, so a second large reading begun while the first still worked (a
  // Save while a copy or a file put away goes on) took the first one's answer as its own: the figures of the one stood in the other, and the first never ended. Each now waits for its turn,
  // gets its own answer, and tells how far it is to the one who asked it (`say`: who listened as it was asked). `LINE` those that wait, `NOWIN` the one that is read
  var LINE: Turn[] = [], NOWIN: Turn | null = null;
  function inParts(id: string, name: string, blob: Blob, map: Raw): Promise<Raw> {
    return new Promise(function (ok, no) {
      var q = { id: id, name: name, blob: blob, map: map, say: ask.progress(), off: false } as Turn;
      q.ok = function (r) { turned(q); ok(r); }; q.no = function (e) { turned(q); no(e); };
      LINE.push(q); nextIn();
    });
  }
  function turned(q: Turn) { if (NOWIN === q) { NOWIN = null; ask.after(nextIn, 0); } }
  function nextIn() {
    if (NOWIN || !LINE.length) return; var q = NOWIN = LINE.shift()!;
    worker().then(function (w) {
      if (q.off) return;      // stopped while the worker was starting
      WHERE = w ? "worker" : "page";
      if (!w) { var r0 = ruledNow(); q.here = true; if (q.blob.size > READ_HERE) ask.did("readHere"); here(q.id, q.name, q.blob, q.map, idOf(q.blob)).then(function (r) { ask.ruled(r0, ruledNow()); return r; }).then(q.ok, q.no); return; }      // no worker here: read on the page, in parts, and counted (step HF8)
      if (W_T) { ask.unafter(W_T); W_T = null; }
      w.job = q; w.w.postMessage({ id: q.id, name: q.name, blob: q.blob, map: q.map || null, piece: piece(), key: idOf(q.blob) });
    }).then(null, function (e) { if (W) W.job = null; q.no(e); });
  }
  // The reader's Cancel, of one reading and no other (step HF8, decision 10016): `who`, the one who listens to it (`say`, who listened as it was asked). Its reading leaves the line, or the
  // worker that reads it is stopped, or the reading here stops at its next piece; every other one in the line goes on. With nobody named: the one that is read now. Where nothing of theirs is read, nothing is stopped
  function stop(who?: Raw) {
    LINE.filter(function (q) { return !!who && q.say === who; }).forEach(function (q) { LINE.splice(LINE.indexOf(q), 1); q.no(halted()); });
    var q = NOWIN; if (who && (!q || q.say !== who)) return; STOP = true; if (!q || q.here) return; q.off = true;
    if (W && W.job === q) { W.job = null; try { W.w.terminate(); ask.worker.drop(W.url); } catch (e) {} W = null; } q.no(halted());
  }
  // inside the worker: the jobs the page sends, the steps of each, and its result or why it failed. `post` answers the page, `now` is the worker's clock; what is given back hears the page
  function serve(post: (said: Raw) => void, now: () => number) {
    STEP = (function () { var last = 0; return function (s: Loose) { var n = now(); if (s.phase === "read" && s.done < s.total && n - last < 120) return; last = n; post({ step: s }); }; })();
    return function (ev: Raw) {
      var q = ev.data || {}; if (q.piece) PIECE = q.piece;
      var r0 = ruledNow(); here(q.id, q.name, q.blob, q.map, q.key).then(function (got) { post({ done: got, match: got && got.match || null, ruled: [r0, ruledNow()] }); }, function (e) { post({ error: plainErr(e) }); });
    };
  }
  function where() { return WHERE; }      // where the last file read in parts was read: "worker" or "page"
  function readTables(name: string, src: Blob | Uint8Array): Promise<Raw> { return isBlob(src) ? (STOP = null, fileParts(name, src)) : Promise.resolve().then(function () { return readFile(name, src); }); }      // for the checks: the tables, read whole or in parts on this page
  // ---- what starts every reading: a job by its name, and what goes along with what was read
  function mapped(map: Raw, fn: () => Raw) {                                         // one read under a reader's own match of the columns; what it stood on goes along
    var m: Raw = null, k; if (map && typeof map === "object") { m = {}; for (k in map) if (Object.prototype.hasOwnProperty.call(map, k)) m[squeeze(String(k))] = String(map[k] || ""); }
    MATCH.told = m; MATCH.seen = null;
    try { var got = fn(); if (got && MATCH.seen) Object.defineProperty(got, "match", { value: MATCH.seen, enumerable: false }); return got; } finally { MATCH.told = null; }      // beside what was read, never part of it
  }
  // Every reader is a job on the tables a file holds: given the file's bytes it reads them whole, as always; given the file itself
  // (a Blob) it reads it in parts, in a worker where one can be started (`run`, above). The same job, the same rules, either way.
  var JOBS: Record<string, Job> = {};
  function job(id: string, fn: Job) { JOBS[id] = fn; return function (name: string, src: Blob | Uint8Array, map?: Raw) { return run(id, name, src, map).then(cellNames); }; }
  function cellNames(got: Raw) { (Array.isArray(got) ? got : [got]).forEach(function (o) { if (o && o.data && o.notes && o.notes.grid) pgNamed(o.data, o.notes.grid); else if (o && o.data && o.data.dims && !o.data.face) o.data.face = {}; }); return got; }      // on the page, where the one writing of a figure is, never in the reading worker
  return { tell, inParts, stop, where, serve, readTables, mapped, JOBS, job, cellNames };
}

export function fileReader(ask: ReaderAsk) {
  const tell = (step: Loose): void => parts.tell(step);      // asked while a file is read, when all four are there
  const later = {} as AskedLater, cells = fileCells(later), figures = fileFigures(ask, cells, later), tables = fileTables(ask, cells, figures, tell), parts = readings(ask, cells, figures, tables);
  later.currencyOf = figures.currencyOf;
  later.wideOf = tables.wideOf;
  later.wordAt = tables.wordAt;
  later.figCols = tables.figCols;
  later.sizeOf = tables.sizeOf;
  later.signOf = tables.signOf;
  later.linesOf = tables.linesOf;
  return Object.assign({}, Object.assign({}, cells, figures), tables, parts);
}
