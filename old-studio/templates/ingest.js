// Reading a chargeback export in the page itself: the same rules as engine/ingest/table.py and chargeback.py, so that a
// file the reader uploads gives exactly what `python3 -m engine ingest chargeback <file>` gives (the browser check
// reads the sample source and the untidy files of tests/messy.py both ways and compares). The file need not be tidy:
// other names for the columns, spreadsheet, any delimiter, European numbers, months written any way. Nothing leaves the device: the file is read here and the result is kept in
// this browser (IndexedDB), per copy of the page. KEEP THE TWO IN STEP: a rule changed in the Python adapter is
// changed here too, and the other way round.
//
//   PORTAL.ingest.read(name, bytes)     -> a promise of { data (data/chargeback.json), notes (how the file was read) }
//   PORTAL.ingest.front(cb)             -> the parts of the front page's data that come from it
//   PORTAL.ingest.kept() / keep(record) / forget()   the reader's own upload, kept in this browser
(function () {
  // Python's round(): to the nearest, and an exact half goes to the even neighbour. Number.toFixed takes the larger
  // neighbour on an exact half, so those are found from the number's exact decimal expansion and settled here.
  function entire(x) { return x === Math.floor(x) ? x : +x.toPrecision(15); }      // a figure as a file has it: its fifteen digits, never cut (step IN2)
  function round(x, d) {
    if (!isFinite(x)) return x;
    var neg = x < 0, a = Math.abs(x), long = a.toFixed(d + 60), cut = long.length - 60, rest = long.slice(cut);
    var out;
    if (/^50*$/.test(rest)) {                                        // exactly half way
      var head = long.slice(0, cut).replace(".", ""), last = +head.charAt(head.length - 1), n = Number(long.slice(0, cut));
      out = last % 2 === 0 ? n : Number((n + Math.pow(10, -d)).toFixed(d));
    } else out = Number(a.toFixed(d));
    return neg ? -out : out;
  }
  // ================================================================ reading a table out of any file
  // The same rules as engine/ingest/table.py, function by function: what is accepted is listed there. Characters are
  // named one by one (no \s, no \d) because the two languages do not agree on what those mean.
  // A text that holds none of what is cleaned out of it is itself (step HF8, decision 10010): one look says so, and the four passes are made only where there is something to clean
  var DIRTY = /[\ufeff\u200b\u00a0\u202f\u2007\u2009\r]|^[ \t\n]|[ \t\n]$/;
  function clean(s) { return DIRTY.test(s) ? s.replace(/[\ufeff\u200b]/g, "").replace(/[\u00a0\u202f\u2007\u2009]/g, " ").replace(/^[ \t\r\n]+|[ \t\r\n]+$/g, "").replace(/\r\n?/g, "\n") : s; }      // a new line in it is one mark (step XH2)
  // ---- a cell's rules are worked out once a text (step HF8, decision 10011). The reader asks the same cell what it is many times over (is it a figure, with which decimal sign, a unit, a
  // size, a month: for what its column is, again for the column's form, again for its row); each of these rules answers by the text alone, so its answer is kept with the text while a file is
  // read and given again. `fact(s)`: the one record of a text, its answers on it as they are first worked out (`undefined`: not yet). A text with no digit in it is no figure, has no unit, no
  // size and no month, whatever else it says: every such text has the one record that says so (`FACT_WORDS`), and none of its own; one with no letter in it has no unit and no size (both are
  // letters after the digits), said as its record is made. The record of the text asked last is at hand at once; a
  // column asked from its top several times over finds each record by its cell's place (`factRun`, `RUN`); the others stand in a table of two places a mark of the text (the
  // newer takes the older's place, so the table never grows past `FACT_MOST` and a file of any size is read with the same room; a text that lost its place is worked out again, to the same
  // answer). An answer that is a list is the very list again: nobody changes one. `forgetCells()` lets them all go as a reading ends, so nothing of a file stays behind.
  // `PORTAL.ingest.ruled()`: how often a rule was worked out, how often one was asked and how many places were looked at for it, counted for the budgets (tools/perf/budget.js)
  var FACT_K = null, FACT_R = null, FACT_N = 0, FACT_IN = 0, FACT_MOST = 262144, FACT_LAST = null, FACT_REC = null, RUN = null, RUN_R = null, RUN_AT = 0, RULED = { worked: 0, asked: 0, looked: 0 };
  var FACT_WORDS = { pa: null, ne: null, nu: null, un: "", sz: null, md: null, mm: null, st: null }, DIGIT = /[0-9]/, LETTER = /[A-Za-z\u00c0-\u024f]/;
  function factRoom(n) { FACT_N = n; FACT_K = new Array(n * 2); FACT_R = new Array(n * 2); FACT_IN = 0; }
  // a column's cells in hand (`colKind`: it asks them from the top several times over): the record of each stands beside it by its place, so one asked in its turn is found without a look in the table.
  // Its texts alone, one that repeats at once written once (figures are never asked, a repeat is the text asked last): the next text stands at the next place, and none is ever walked for (step HF8,
  // decision 10018: a word again after 47,000 figures sent the place back to the top, and every code after it walked those figures anew). `RULED.looked`: how many places were looked at (tools/perf/shapes.js)
  function factRun(vals) { var i, v, last; RUN = vals ? [] : null; if (vals) for (i = 0; i < vals.length; i++) { v = vals[i]; if (typeof v === "string" && v !== last) { RUN.push(v); last = v; } } RUN_R = vals ? new Array(RUN.length) : null; RUN_AT = 0; }
  function fact(s) {
    RULED.asked++; if (s === FACT_LAST) return FACT_REC;
    var r, i;
    if (RUN) {
      i = RUN_AT; RULED.looked++;
      if (RUN[i] !== s) { RULED.looked += 3; i = RUN[0] === s ? 0 : i > 0 && RUN[i - 1] === s ? i - 1 : RUN[i + 1] === s ? i + 1 : -1; }      // the column again from its top, the one just asked, or one that was not asked passed over; none of them: the table says
      if (i >= 0) { r = RUN_R[i]; if (r === undefined) r = RUN_R[i] = factOf(s); RUN_AT = i + 1; FACT_LAST = s; FACT_REC = r; return r; }
    }
    r = factOf(s); FACT_LAST = s; FACT_REC = r; return r;
  }
  function factOf(s) {
    if (!DIGIT.test(s)) return FACT_WORDS;
    if (!FACT_K) factRoom(4096); else if (FACT_IN > FACT_N && FACT_N < FACT_MOST) factRoom(FACT_N * 8);      // more texts than places: a larger table, begun anew
    var h = 2166136261 ^ s.length, n = s.length, i, a, r;
    if (n <= 40) for (i = 0; i < n; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); else { for (i = 0; i < 24; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); for (i = n - 16; i < n; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); }
    a = ((h ^ (h >>> 15)) & (FACT_N - 1)) * 2;
    if (FACT_K[a] === s) return FACT_R[a];
    if (FACT_K[a + 1] === s) { r = FACT_R[a + 1]; FACT_K[a + 1] = FACT_K[a]; FACT_R[a + 1] = FACT_R[a]; FACT_K[a] = s; FACT_R[a] = r; return r; }
    r = { pa: undefined, ne: undefined, nu: undefined, un: undefined, sz: undefined, md: undefined, mm: undefined, st: undefined };
    if (!LETTER.test(s)) { r.un = ""; r.sz = null; }
    FACT_K[a + 1] = FACT_K[a]; FACT_R[a + 1] = FACT_R[a]; FACT_K[a] = s; FACT_R[a] = r; FACT_IN++; return r;
  }
  function forgetCells() { FACT_K = FACT_R = FACT_LAST = FACT_REC = RUN = RUN_R = null; FACT_N = FACT_IN = RUN_AT = 0; }
  var EMPTY = ["", "null", "none", "n/a", "nan", "-", "#n/a", "#null!", "#div/0!", "#value!", "#ref!", "#name?", "#num!", "#getting_data", "#spill!", "#calc!", "#error!", "#cycle!"];      // nothing to group by or to add up; what such a cell says stays in the sheet (`saysIn`, step IN2)
  // what says nothing, by its length and its first letter (step HF8): taken from the list, so a word added there is looked up too
  var EMPTY_LEN = 0, EMPTY_AT = []; EMPTY.forEach(function (w) { EMPTY_LEN = Math.max(EMPTY_LEN, w.length); if (w) EMPTY_AT[w.charCodeAt(0)] = EMPTY_AT[w.toUpperCase().charCodeAt(0)] = 1; });
  function isNum(v) { return typeof v === "number"; }
  function saysIn(v) { return typeof v === "string" ? clean(v) : v == null ? "" : text(v) || ""; }      // what a cell says, "-", "N/A" and an error too
  function text(v) {                                                 // a cell as text, or null when it holds nothing
    if (v == null) return null;
    if (v === true || v === false) return v ? "TRUE" : "FALSE";
    if (isNum(v)) return isFinite(v) ? String(v) : null;
    if (typeof v !== "string") return null;
    var s = clean(v), c;
    if (s.length > EMPTY_LEN) return s; c = s.charCodeAt(0); if (c === c && !EMPTY_AT[c]) return s;      // (step HF8) longer than any word that says nothing, or begun as none of them is: it is not looked up
    return EMPTY.indexOf(s.toLowerCase()) >= 0 ? null : s;
  }
  function decode(b) {                                               // UTF-8, UTF-16 (with or without its mark) or, failing those, Windows-1252
    if (b[0] === 0xef && b[1] === 0xbb && b[2] === 0xbf) return new TextDecoder("utf-8").decode(b.subarray(3));
    if (b[0] === 0xff && b[1] === 0xfe) return new TextDecoder("utf-16le").decode(b.subarray(2));
    if (b[0] === 0xfe && b[1] === 0xff) return new TextDecoder("utf-16be").decode(b.subarray(2));
    var n = Math.min(b.length, 2000), odd = 0, even = 0, i;
    if (n >= 4) {
      for (i = 0; i < n; i++) if (b[i] === 0) { if (i % 2) odd++; else even++; }
      if (odd * 10 > n * 3 && even * 10 < n) return new TextDecoder("utf-16le").decode(b);
      if (even * 10 > n * 3 && odd * 10 < n) return new TextDecoder("utf-16be").decode(b);
    }
    try { return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(b); }
    catch (e) { return new TextDecoder("windows-1252").decode(b); }
  }
  var NAMED = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
  function entities(s) {
    if (s.indexOf("&") < 0) return s;
    return s.replace(/&(#[xX][0-9a-fA-F]+|#[0-9]+|[a-zA-Z]+);/g, function (all, e) {
      if (e.charAt(0) !== "#") return Object.prototype.hasOwnProperty.call(NAMED, e) ? NAMED[e] : all;
      var n = /[xX]/.test(e.charAt(1)) ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return n > 0 && n <= 0x10ffff && !(n >= 0xd800 && n <= 0xdfff) ? String.fromCodePoint(n) : all;
    });
  }
  function delimiter(source) {                                       // comma, semicolon, tab or bar: whichever the first lines use most outside quotes
    var lines = [], all = source.slice(0, 20000).split(/\r\n|\r|\n/), i, j, best = ",", top = 0;
    for (i = 0; i < all.length && lines.length < 20; i++) if (clean(all[i]) !== "") lines.push(all[i]);
    [",", ";", "\t", "|"].forEach(function (d) {
      var n = 0;
      lines.forEach(function (line) { var q = false; for (j = 0; j < line.length; j++) { var c = line.charAt(j); if (c === '"') q = !q; else if (c === d && !q) n++; } });
      if (n > top) { best = d; top = n; }
    });
    return best;
  }
  function delimited(source, d) {                                    // quotes may hold the delimiter, line breaks and doubled quotes
    var rows = [], row = [], cell = "", q = false, i, c, n = source.length;
    function endRow() { row.push(cell); cell = ""; if (row.length > 1 || row[0] !== "") rows.push(row); else (rows.gap || (rows.gap = [])).push(rows.length); row = []; }      // `gap`: how many rows stood before each line with nothing on it, so a row can be said by its line in the file (step HF3)
    rows.sep = d;
    for (i = 0; i < n; i++) {
      c = source.charAt(i);
      if (q) { if (c === '"') { if (source.charAt(i + 1) === '"') { cell += '"'; i++; } else q = false; } else { cell += c; if (c === "\n") (rows.gap || (rows.gap = [])).push(rows.length + 1); } }      // a line break inside quotes: the rows after it stand a line further down
      else if (c === '"') q = true;
      else if (c === d) { row.push(cell); cell = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && source.charAt(i + 1) === "\n") i++; endRow(); }
      else cell += c;
    }
    endRow();
    return rows;
  }
  function all(re, s, fn) { var m; re.lastIndex = 0; while ((m = re.exec(s))) fn(m); }
  function htmlTable(source) {
    var rows = [];
    all(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi, source, function (r) {
      var row = []; rows.push(row);
      all(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi, r[1], function (c) { row.push(entities(c[1].replace(/<[^>]*>/g, ""))); });
    });
    if (/<t[dh]\b[^>]*\b(?:row|col)span\s*=/i.test(source)) rows.laid = htmlLaid(source); return rows;
  }
  // the same rows for a file that becomes a data source (step FF2, decision 10198), each cell where the page shows it: one that reaches over several columns or rows (`colspan`, `rowspan`) leaves those it covers empty, so what
  // follows it stands in its own column. `cov`: what is written over a row from one above it, { its column: [the word, the row it is written in] } a row. The built-in readers keep the cells one after another, as before
  function htmlLaid(source) {
    var rows = [], cov = new Map(), over = [];
    all(/<tr\b[^>]*>([\s\S]*?)<\/tr>|<\/table\b/gi, source, function (r) {
      if (r[1] === undefined) { over = []; return; }      // nothing reaches out of its table
      var row = [], at = 0, on = {}, next = [], free = function () { while (over[at]) row[at++] = ""; }; rows.push(row);
      all(/<t[dh]\b([^>]*)>([\s\S]*?)<\/t[dh]>/gi, r[1], function (c) {
        var v = entities(c[2].replace(/<[^>]*>/g, "")), n = function (k) { var m = new RegExp("(?:^|\\s)" + k + "\\s*=\\s*[\"']?\\s*([0-9]+)", "i").exec(c[1]); return m ? Math.max(1, Math.min(+m[1], k === "colspan" ? 1000 : 65534)) : 1; }, w = n("colspan"), h = n("rowspan"), i;
        free(); for (i = 0; i < w; i++) { row[at] = i ? "" : v; if (h > 1) next[at] = { n: h - 1, v: i ? "" : v, r: row }; at++; }
      });
      for (at = 0; at < over.length || at < row.length; at++) { if (over[at]) { if (row[at] === undefined) row[at] = ""; if (text(over[at].v) !== null) on[at] = [over[at].v, over[at].r]; if (over[at].n > 1 && !next[at]) next[at] = { n: over[at].n - 1, v: over[at].v, r: over[at].r }; } else if (row[at] === undefined) row[at] = ""; }
      if (Object.keys(on).length) cov.set(row, on); over = next;
    });
    if (cov.size) rows.cov = cov; return rows;
  }
  // ---- cells merged over several rows (step FF2, the point D102, decision 10198; its cases: docs/briefs/FF2-rules.md). What is written in them counts for each row they cover where their column holds names or days, and once, on
  // its first row, where it holds figures: which it is, the one rule of a column's kind says (`colKind`, or the kind a person chose). The sheet keeps the word once, with its merges beside it (`mg`).
  //   coveredIn(rows, no, mg, fn): fn(the place of a covered row, the column, the place of the row it is written in) for each merge [row, column, rows, columns]; `no` the sheet's own number of each row (null: its place). A merge over several columns too counts in its first
  //   mergesOf(t): the merges of a sheet as it is read, without those over cells that hold something of their own (other programs leave it there): such cells stand as they are, so nothing is hidden and no formula reads another figure
  function coveredIn(rows, no, mg, fn) {
    var n = rows.length, find = function (r) { var a = 0, b = n, m; if (!no) return r; while (a < b) { m = (a + b) >> 1; if (no[m] < r) a = m + 1; else b = m; } return a; };
    (mg || []).forEach(function (q) { if (!Array.isArray(q) || !(q[2] > 1)) return; var i0 = find(q[0]), i, v; if (!(i0 >= 0 && i0 < n) || (no && no[i0] !== q[0])) return; v = (rows[i0] || [])[q[1]]; if (v == null || v === "") return; for (i = i0 + 1; i < n && (no ? no[i] : i) < q[0] + q[2]; i++) fn(i, q[1], i0); });
  }
  function mergesOf(t) {
    if (!t || !t.mg || !t.mg.length) return null; if (t.mgs) return t.mgs; var no = t.no || null, own = new Set(), n = t.length, key = function (r, c) { return r * 16384 + c; };
    (t.fx || []).forEach(function (q) { own.add(key(no ? no[q[0]] : q[0], q[1])); }); (t.aside || []).forEach(function (q) { own.add(key(q[0], q[1])); });
    return t.mgs = t.mg.filter(function (q) {
      var a = 0, b = n, i, c, r, sr; while (a < b) { i = (a + b) >> 1; if ((no ? no[i] : i) < q[0]) a = i + 1; else b = i; }
      for (i = a; i < n && (sr = no ? no[i] : i) < q[0] + q[2]; i++) { r = t[i] || []; for (c = q[1]; c < q[1] + q[3] && (c < r.length || own.size) && c < 16384; c++) { if (sr === q[0] && c === q[1]) continue; if ((r[c] != null && r[c] !== "") || own.has(key(sr, c))) return false; } } return true;
    });
  }
  // the rows of a table that stand under such a cell -> a row -> { its column: [what is written, the row it is written in] }, null where none does. `mg`: those of a sheet kept here (a Save), { l: its merges, at: the sheet's own number of each row (null: its place) }
  function coversOf(t, mg) {
    if (t && t.cov) return t.cov; var M = new Map(), l = mg ? mg.l : mergesOf(t); if (!t || !l) return null;
    coveredIn(t, mg ? mg.at || null : t.no || null, l, function (i, c, i0) { var o = M.get(t[i]); if (!o) M.set(t[i], o = {}); if (!o[c]) o[c] = [t[i0][c], t[i0]]; }); return M.size ? M : null;
  }
  // those of them that count for the rows of a list: what is written in the row of names or over it (a title, a heading over two lines) is no row's
  function coversIn(rows, hi, cov) {
    if (!cov) return null; var top = new Set(rows.slice(0, hi + 1)), M = new Map(); cov.forEach(function (o, r) { var k = Object.keys(o), l = k.filter(function (c) { return !top.has(o[c][1]); }), x; if (!l.length) return; if (l.length < k.length) { x = {}; l.forEach(function (c) { x[c] = o[c]; }); o = x; } M.set(r, o); }); return M.size ? M : null;
  }
  // ---- the tables of a page, each by itself (step RD1, F389, decision 10149), for a file that becomes a data source; the built-in readers keep every row of the page as one (`htmlTable`). A table within a table is one of its own. What
  // was cut in two stays one table: the names alone in a table over the rows, a table that says the same names again, one with no names whose columns hold what those over it hold, each with no heading between them. A table's name
  // is its caption, else the heading over it, else "Table 2". A table's first row is its names only where it can be told from a row (decision 10153). -> [rows, …] with `names` and `beside`, null where the page has one table;
  // of a table `joined` [[the name of one that went on with it, its rows]], `bare`: its columns have no names
  function htmlTables(source) {
    var S = source.replace(/<!--[\s\S]*?-->|<(script|style|template)\b[\s\S]*?<\/\1\s*>/gi, ""), open = [], found = [], heads = [], words = function (t) { return clean(entities(t.replace(/<[^>]*>/g, " "))).replace(/\s+/g, " ").slice(0, 60); };
    all(/<(\/?)table\b[^>]*>|<(h[1-6])\b[^>]*>([\s\S]*?)<\/\2\s*>/gi, S, function (m) {
      if (m[2]) { if (words(m[3])) heads.push({ at: m.index, t: words(m[3]) }); return; }
      if (!m[1]) { var t = { a: m.index, b: S.length, kids: [], up: open[open.length - 1] || null }; if (t.up) t.up.kids.push(t); open.push(t); found.push(t); } else if (open.length) open.pop().b = m.index;
    });
    if (found.length < 2) return null;
    var full = function (r) { return r.filter(function (c) { return text(c) !== null; }).length; }, wide = function (l) { return l.reduce(function (n, r) { return Math.max(n, wideOf(r)); }, 0); }, last = {}, out = [], names = [];
    found.forEach(function (t) {
      var own = "", at = t.a, cap; t.kids.forEach(function (k) { own += S.slice(at, k.a); at = k.b; }); own += S.slice(at, t.b); cap = /<caption\b[^>]*>([\s\S]*?)<\/caption/i.exec(own);
      var l0 = htmlTable(own), l = (l0.laid || l0).filter(full), cov = (l0.laid || l0).cov, h = heads.filter(function (x) { return x.at < t.a; }).pop(), id = t.up ? t.up.a : -1, p = last[id], first = /<tr\b[^>]*>([\s\S]*?)<\/tr>/i.exec(own), th = !!first && /<th\b/i.test(first[1]) && !/<td\b/i.test(first[1]); if (!l.length) return;
      if (cov) l.cov = cov;
      var x = { rows: l, name: (cap && words(cap[1])) || "", h: h && (!p || h.at > p.a) ? h.t : "", a: t.a, joined: [] }, said = !!x.name || (p && !!x.h);
      // whether the first row can be told from a row: marked as headings, or words over columns of figures. Where it cannot it stays a row: of the table over it where the columns are the same, else under names of the app's own (`bare`)
      var W = wide(l), figs = figCols(l.slice(1), W, ""), told = th || (figs.length > 0 && figs.every(function (c) { return wordAt(l[0], c); })), low = function (r) { return r.map(function (c) { return clean(c).toLowerCase(); }).join("\n"); };
      if (p && !t.kids.length && wide(p.rows) === W) {
        var again = low(p.rows[0]) === low(l[0]), over = p.rows.length > 1 ? figCols(p.rows.slice(1), W, "") : [];
        if ((again && !said) || (!told && over.every(function (c) { return !wordAt(l[0], c); }))) {
          var more = again ? l.slice(1) : l; more.forEach(function (r) { p.rows.push(r); }); if (cov) { if (p.rows.cov) cov.forEach(function (o, r) { p.rows.cov.set(r, o); }); else p.rows.cov = cov; } if (said) p.joined.push([x.name || x.h, more.length]); p.a = t.a; return;
        }
      }
      if (out.length && !told && l.length > 1) { x.bare = true; x.rows = [Array.from({ length: W }, function (n, c) { return "Column " + (c + 1); })].concat(l); if (cov) x.rows.cov = cov; }
      last[id] = x; out.push(x);
    });
    // a table of one row is no table of its own: its words are named as not brought in, never dropped unsaid (`beside`)
    var small = out.filter(function (x) { return x.rows.length < 2; }).map(function (x) { return x.rows[0].filter(function (c) { return text(c) !== null; }).map(clean).join(" ").slice(0, 60); });
    out = out.filter(function (x) { return x.rows.length > 1; }); if (!out.length) return null; out.forEach(function (x) { if (x.joined.length) x.rows.joined = x.joined; if (x.bare) x.rows.bare = 1; });
    var l = out.map(function (x) { return x.rows; }); l.beside = small; l.names = out.map(function (x, i) { var t = x.name || x.h || "Table " + (i + 1), n = 1, b = t; while (names.indexOf(t.toLowerCase()) >= 0) t = b.slice(0, 56) + " " + (++n); names.push(t.toLowerCase()); return t; }); return l;
  }
  var NS = "(?:[a-zA-Z0-9]+:)?", PLAIN = /^-?[0-9]*\.?[0-9]+([eE][-+]?[0-9]+)?$/, HID = /\bhidden="(1|true)"/;
  function inner(xml) {                                              // the text of every <t> in a piece of a workbook, without phonetic runs
    var out = "";
    all(new RegExp("<" + NS + "t\\b[^>]*>([\\s\\S]*?)</" + NS + "t>", "g"), xml.replace(new RegExp("<" + NS + "rPh\\b[\\s\\S]*?</" + NS + "rPh>", "g"), ""), function (m) { out += m[1]; });
    return entities(out);
  }
  // ---- what a workbook's number format says a cell is (step IN2, decision 9784). A day in a workbook is a number whose format alone says
  // so; the formats are read once a file (`xl/styles.xml`), for days, times and leading noughts alone:
  //   "day", "day time" (the format shows the hour too), "month" (a month and a year, no day), "year", "time" (an hour of the day),
  //   "dur" (hours counted past 24), "zero <n>" (a figure shown with n digits, 00012), "" (any other: the figure as it is)
  function formatKind(code) {
    var c = String(code).replace(/"[^"]*"|\\.|_.|\*./g, "").split(";")[0].toLowerCase();      // words, single signs and what fills the cell are no part of it; the first form is the one of a day
    if (/\[(h+|m+|s+)\]/.test(c)) return "dur";
    c = c.replace(/\[[^\]]*\]/g, "").trim();                                               // a colour, a country, a condition
    if (/^0{2,}$/.test(c)) return "zero " + c.length;
    c = c.replace(/am\/pm|a\/p/g, "h").replace(/a{3,}/g, "d").replace(/(s)\.0+/g, "$1").replace(/(d)t(h)/g, "$1 $2");
    if (/[0#?@]/.test(c) || /[a-z]/.test(c.replace(/[ymdhsgeb]/g, ""))) return "";       // a figure's form, or a word ("General")
    c = c.replace(/(h[^a-z]*)m+/g, "$1").replace(/m+([^a-z]*s)/g, "$1");                   // minutes stand beside an hour or a second
    var hour = /[hs]/.test(c), day = /d/.test(c), mon = /m/.test(c), year = /[yegb]/.test(c);
    return day ? (hour ? "day time" : "day") : mon ? "month" : year ? "year" : hour ? "time" : "";
  }
  // the formats every workbook knows by number, never written in the file; 27 to 36 and 50 to 58 are those of the reader's own country
  function formatOf(id) {
    return id === 17 ? "month" : id === 22 ? "day time" : (id >= 14 && id <= 16) || (id >= 27 && id <= 31) || (id >= 34 && id <= 36) || (id >= 50 && id <= 58) ? "day"
      : (id >= 18 && id <= 21) || id === 32 || id === 33 || id === 45 || id === 47 ? "time" : id === 46 ? "dur" : "";
  }
  // what a number format says of a figure (part B, decision 9797): "cur USD 2" its money's sign and how many decimals, "pct 1" a per cent, "num 2 1" a figure with two decimals, its thousands apart, "" none. For a page's own reader alone: a form is how a
  // column is written, never what is added up, so the readers of a fixed shape and the twin in Python ask nothing of it
  function figureKind(code) {
    var c = String(code), bare = c.replace(/"[^"]*"|\\.|\[[^\]]*\]|_.|\*./g, "").split(";")[0], d = (/\.([0#?]+)/.exec(bare) || ["", ""])[1].length, sign = (c.split(";")[0].match(/\[\$[^\]-]*|"[^"]*"|\\?[$\u20ac\u00a3\u00a5\u20b9\u20a9\u20aa\u20ab\u20b1]/g) || []).join(" ").replace(/\[\$(?=[^ ])/g, ""), cur;
    if (!/[0#?]/.test(bare)) return ""; if (bare.indexOf("%") >= 0) return "pct " + d; cur = sign ? currencyOf(sign) : null; if (cur) return "cur " + cur + " " + d;
    return /[eE?\/]/.test(bare) || /^\s*0{2,}\s*$/.test(bare) || /"[^"]*[^\s"][^"]*"|\\[A-Za-z]/.test(c.split(";")[0]) ? "" : "num " + d + (/,[0#]/.test(bare) ? " 1" : " 0");      // words beside the figure, a fraction, a power of ten, leading noughts: none of the app's forms
  }
  function figureOf(id) { return id === 5 || id === 6 || id === 42 ? "cur USD 0" : id === 7 || id === 8 || id === 44 ? "cur USD 2" : id === 9 ? "pct 0" : id === 10 ? "pct 2" : id === 1 ? "num 0 0" : id === 2 ? "num 2 0" : id === 3 || id === 37 || id === 38 || id === 41 ? "num 0 1" : id === 4 || id === 39 || id === 40 || id === 43 ? "num 2 1" : ""; }
  // -> { of: a cell's style number -> what it is, fig: the same for its money and per cents, late: the workbook counts its days from 1904, any: whether a style says anything }
  function formats(styles, wb) {
    var own = {}, figs = {}, of = [], fig = [], any = false, at = function (tag, k) { var q = new RegExp("[ \\t\\r\\n]" + k + '="([^"]*)"').exec(tag); return q ? entities(q[1]) : ""; };
    var part = function (tag) { var m = new RegExp("<" + NS + tag + "\\b[^>]*>([\\s\\S]*?)</" + NS + tag + ">").exec(styles || ""); return m ? m[1] : ""; };
    all(new RegExp("<" + NS + "numFmt\\b[^>]*>", "g"), part("numFmts"), function (m) { own[at(m[0], "numFmtId")] = formatKind(at(m[0], "formatCode")); figs[at(m[0], "numFmtId")] = figureKind(at(m[0], "formatCode")); });
    all(new RegExp("<" + NS + "xf\\b[^>]*>", "g"), part("cellXfs"), function (m) { var id = at(m[0], "numFmtId"), k = has(own, id) ? own[id] : formatOf(+id); if (k) any = true; of.push(k); k = has(figs, id) ? figs[id] : figureOf(+id); if (k) any = true; fig.push(k); });
    return { of: of, fig: fig, late: /<(?:[a-zA-Z0-9]+:)?workbookPr\b[^>]*[ \t\r\n]date1904="(1|true)"/.test(wb || ""), any: any };
  }
  // a workbook's formats, read once: open(part) -> a promise of its text; a part that is not there or cannot be read says nothing
  function bookForms(files, open) {
    var part = function (n) { return files[n] ? Promise.resolve().then(function () { return open(n); }).then(null, function (e) { if (e && e.unreadable) throw e; return ""; }) : ""; };
    return Promise.all([part("xl/styles.xml"), part("xl/workbook.xml")]).then(function (x) { return formats(x[0], x[1]); });
  }
  // a figure as its format says it: "2026-02-15", "2026-02-15 14:30", "2026-02", 2026, "00012"; what is no day of 1900 to 2100, a time and a
  // duration stay the figure
  function formatted(v, kind, late) {
    if (!kind || kind === "time" || kind === "dur") return v;
    if (kind.slice(0, 4) === "zero") { if (v < 0 || v !== Math.floor(v) || v > 1e15) return v; var t = String(v); while (t.length < +kind.slice(5)) t = "0" + t; return t; }
    var secs = kind === "day time" ? Math.round((v - Math.floor(v)) * 86400) : 0, n = Math.floor(v) + (late ? 1462 : 0) + (secs === 86400 ? 1 : 0); if (secs === 86400) secs = 0;
    if (v < (late ? 0 : 1) || n > 73415) return v;
    if (n < 60) n++;                                                                        // the count holds a 29 February 1900 that never was
    var d = new Date((n - 25569) * 86400000).toISOString().slice(0, 10), two = function (x) { return (x < 10 ? "0" : "") + x; };
    if (kind === "year") return +d.slice(0, 4);
    if (kind === "month") return d.slice(0, 7);
    return kind === "day" ? d : d + " " + two(Math.floor(secs / 3600)) + ":" + two(Math.floor(secs / 60) % 60) + (secs % 60 ? ":" + two(secs % 60) : "");
  }
  // the same cell in words, for the sheet that stands as it does in its file (step WB1): "5 Jan 2026", "5 Jan 2026 14:30", the whole day whatever part of it the format shows; "" where it is none
  function dayText(v, late) {
    var d = formatted(v, v !== Math.floor(v) ? "day time" : "day", late); if (typeof d !== "string") return "";
    return +d.slice(8, 10) + " " + I_MON3[+d.slice(5, 7) - 1] + " " + d.slice(0, 4) + d.slice(10).replace(/ 00:00$/, "");
  }
  function strings(xml) {
    var out = [];
    all(new RegExp("<" + NS + "si\\b[^>]*?(?:/>|>([\\s\\S]*?)</" + NS + "si>)", "g"), xml, function (m) { out.push(inner(m[1] || "")); });
    return out;
  }
  // `fm` (step IN2): what the workbook's styles say (`formats`), so a day is a day under any heading; `tm` how many cells of a column are an hour or a duration
  // `wk` what each figure of a column wears, cell by cell, kept short (step WB1, F306): { column: [the row's place in this list, its kind, ...] }, a pair only where the kind changes
  // `nf` what the figures of a column wear (`figureKind`): { column: { k: the first one met, x: the rows of another } }, `into` the one the sheet's earlier parts filled
  // `after` (step HF5, F342): the own number of the last row read before this text, where a sheet is read a part at a time; a row that carries no number stands one after the row before it, in whichever part that row was
  function sheet(xml, shared, num, fm, into, after) {      // `num`: the rows' own numbers are kept too (`no`, from 0; an array's `at` is its own), for a sheet whose pivot tables stand on cells named by them
    var rows = [], CELL = new RegExp("<" + NS + "c\\b([^>]*?)(?:/>|>([\\s\\S]*?)</" + NS + "c>)", "g"), V = new RegExp("<" + NS + "v\\b[^>]*>([\\s\\S]*?)</" + NS + "v>");
    // a cell's formula beside its last figure (step MS1b: a workbook's formulas come in alive): `fx` [[the row's place in this list, the column, its
    // text | null, a shared formula's number | null, 1 for an array over several cells]]; a shared formula's first cell holds the text, the others
    // none. Nothing of it is read here: what it becomes is the formula rules' to say (PORTAL.formula.come), once the table is kept
    var FX = new RegExp("<" + NS + "f\\b([^>]*?)(?:/>|>([\\s\\S]*?)</" + NS + "f>)"), fms = xml.indexOf("f>") >= 0 || /<(?:[a-zA-Z0-9]+:)?f[\s\/]/.test(xml); rows.fx = [];
    // what the file hides is a look, read as any row and column (step MS1a): the hidden rows that hold a cell are counted (`hidR`) and the
    // hidden columns' places kept (`hidC`: [first, last] from 0), so a workbook's sheet can say that they were read too, never in silence
    rows.mg = []; rows.dy = []; rows.hidR = 0; rows.hidC = []; rows.tm = {}; rows.nf = into || {}; rows.wk = {};
    var sd = xml.search(new RegExp("<" + NS + "sheetData\\b"));
    if (sd > 0) all(new RegExp("<" + NS + "col\\b([^>]*?)/?>", "g"), xml.slice(0, sd), function (c) {
      var a = /\bmin="([0-9]+)"/.exec(c[1]), b = /\bmax="([0-9]+)"/.exec(c[1]); if (a && b && HID.test(c[1])) rows.hidC.push([+a[1] - 1, +b[1] - 1]);
    });
    all(new RegExp("<" + NS + "row\\b([^>]*?)(?:/>|>([\\s\\S]*?)</" + NS + "row>)", "g"), xml, function (r) {
      var row = [], at = 0; rows.push(row); if (r[2] && HID.test(r[1])) rows.hidR++;
      { var rn = /\br="([0-9]+)"/.exec(r[1]); if (!rows.no) rows.no = []; rows.no.push(rn ? +rn[1] - 1 : rows.no.length ? rows.no[rows.no.length - 1] + 1 : after >= 0 ? after + 1 : 0); }      // every row's own number, always (step WB1: the sheet as it is; another sheet's formula names a row of this one)
      all(CELL, r[2] || "", function (c) {
        var attrs = c[1], body = c[2] || "", ref = /\br="([A-Z]+)[0-9]+"/.exec(attrs), kind = /\bt="([a-zA-Z]+)"/.exec(attrs), v = V.exec(body), raw = v ? v[1] : null, value, i;
        if (ref) { at = 0; for (i = 0; i < ref[1].length; i++) at = at * 26 + ref[1].charCodeAt(i) - 64; at -= 1; }
        kind = kind ? kind[1] : "n";
        if (kind === "inlineStr") value = inner(body);
        else if (raw === null) value = null;
        else if (kind === "e") value = entities(raw);                 // an error as the file shows it: no figure and no name (`EMPTY`)
        else if (kind === "s") value = /^[0-9]+$/.test(raw) && +raw < shared.length ? shared[+raw] : null;
        else if (kind === "b") value = raw === "1";
        else if (kind === "str" || kind === "d") value = entities(raw);
        else {
          value = PLAIN.test(raw) ? Number(raw) : null;
          if (fm && fm.any && value !== null) { i = /\bs="([0-9]+)"/.exec(attrs); wears1(rows, row, at, fm.fig[i ? +i[1] : 0] || (/^(time|dur)$/.test(fm.of[i ? +i[1] : 0]) ? "dur" : ""));
          i = fm.of[i ? +i[1] : 0]; if (i === "time" || i === "dur") rows.tm[at] = (rows.tm[at] || 0) + 1; else if (i) { kind = i.slice(0, 4) === "zero" ? "" : dayText(value, fm.late); if (kind && at < 16384) rows.dy.push([rows.length - 1, at, kind]); value = formatted(value, i, fm.late); } }      // `dy`: [the row's place in this list, the column, the day in words]
        }
        if (at < 16384) { while (row.length < at) row.push(null); row.push(value); }
        if (fms && at < 16384 && body.indexOf("f") >= 0) { var fx = FX.exec(body); if (fx) { var fk = /\bt="([a-zA-Z]+)"/.exec(fx[1]), si = /\bsi="([0-9]+)"/.exec(fx[1]), fr = /\bref="([^"]*)"/.exec(fx[1]), ft = fx[2] ? entities(fx[2]) : null;
          if (ft || si) rows.fx.push([rows.length - 1, at, ft, fk && fk[1] === "shared" && si ? +si[1] : null, fk && fk[1] === "array" ? (fr && /:/.test(fr[1]) && fr[1].split(":")[0] !== fr[1].split(":")[1] ? sizeOf(fr[1]) : 2) : null].concat(kind === "e" && raw ? [entities(raw)] : [])); } }      // (2, step WB1b: an array formula of one cell; its own error, where that is the file's answer: point F171)
        at += 1;
      });
    });
    // the merged cells stand after the rows (step FF2): `mg` [the sheet's row, the column, how many rows, how many columns]
    if (xml.indexOf("mergeCell ") >= 0) all(new RegExp("<" + NS + "mergeCell\\b[^>]*?\\bref=\"\\$?([A-Z]{1,3})\\$?([0-9]+):\\$?([A-Z]{1,3})\\$?([0-9]+)\"", "g"), xml, function (m) {
      var col = function (w) { for (var n = 0, i = 0; i < w.length; i++) n = n * 26 + w.charCodeAt(i) - 64; return n - 1; }, a = col(m[1]), b = col(m[3]), q = [Math.min(+m[2], +m[4]) - 1, Math.min(a, b), Math.abs(+m[4] - +m[2]) + 1, Math.abs(b - a) + 1]; if (q[0] >= 0 && q[1] < 16384 && q[2] * q[3] > 1) rows.mg.push(q);
    });
    return rows;
  }
  // what one figure of a workbook wears, put into the lists of its sheet (`wk`, `nf`): asked as a file's cell is read and as a kept sheet is made the reader's own again (`keptIn`). The row is the last of `rows`
  function wears1(rows, row, at, kind) {
    worn(rows.wk, at, rows.length - 1, kind); if (kind === "dur") kind = ""; if (!kind && !(rows.nf[at] && rows.nf[at].k.charAt(0) === "p")) return;
    if (!rows.nf[at]) { rows.nf[at] = { k: kind, x: new Map() }; if (kind.charAt(0) === "p") rows.forEach(function (o) { if (isNum(o[at])) rows.nf[at].x.set(o, ""); }); } else if (rows.nf[at].k !== kind) rows.nf[at].x.set(row, kind);      // beside per cents a figure with no form says so: 1200 is not 120000 %
  }
  function worn(wk, c, i, kind) { var l = wk[c] || (wk[c] = []); if (!l.length || l[l.length - 1] !== kind) l.push(i, kind); }
  function sheetNames(wb, rels) {                                    // { "xl/worksheets/sheetN.xml": { name, hidden } } from the workbook's own list and its relations
    var rel = {}, by = {}, m, n = 0, R = /<Relationship\b[^>]*>/g, S2 = /<sheet\b[^>]*>/g, at = function (tag, k) { var q = new RegExp("(?:^|\\s)" + k + '="([^"]*)"').exec(tag); return q ? q[1].replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'") : ""; };
    while ((m = R.exec(rels))) rel[at(m[0], "Id")] = at(m[0], "Target").replace(/^\/?(xl\/)?/, "xl/");
    while ((m = S2.exec(wb))) { var f = rel[at(m[0], "r:id")]; if (f) by[f] = { name: at(m[0], "name"), hidden: /^(hidden|veryHidden)$/.test(at(m[0], "state")), at: n++ }; }
    Object.defineProperty(by, "defined", { value: bookNames(wb) }); return by;      // (beside the list, never one of its sheets)
  }
  // the workbook's names (step WB1b; first read in MS1b's part B): { all: { WORD: what it stands for }, at: { a sheet's place in the workbook's list: { WORD: … } } } (a
  // name of one sheet alone); the file's own (print areas, filters), hidden ones and one that points nowhere are none
  function bookNames(wb) {
    var out = { all: {}, at: {} }, D = /<definedName\b([^>]*)>([^<]*)<\/definedName>/g, m, k = 0;
    while ((m = D.exec(wb)) && k++ < 2000) {
      var nm = /(?:^|\s)name="([^"]*)"/.exec(m[1]), loc = /(?:^|\s)localSheetId="([0-9]+)"/.exec(m[1]), t = entities(m[2]).trim();
      if (!nm || /^_xlnm\./i.test(nm[1]) || /(?:^|\s)hidden="(?:1|true)"/.test(m[1]) || !t || /#REF!/.test(t) || t.length > 500 || !/^[A-Za-z_\\][A-Za-z0-9_.\\]*$/.test(nm[1])) continue;
      var to = loc ? (out.at[loc[1]] || (out.at[loc[1]] = {})) : out.all; to[nm[1].toUpperCase()] = t;
    }
    return out;
  }
  // A workbook's tables as its own list has them (step MS1a): in the workbook's order, never the order of their files' numbers (a sheet
  // moved in the file stands where it was moved to); `names`, `hidden`; `hid` what each hides and holds ({ rows, cols }: read too, and said);
  // `charts` the sheets that hold charts alone, which are no table and were not listed before ([{ name, hidden, at: how many tables stand
  // before it }]), so the reader is told why such a sheet is no tab. (the sheets' files by number, their tables, `sheetNames`' answer)
  // What a sheet holds beside its cells (step MS1a; the owner, 23 December 2026: "a data source holds data alone, never a pivot or a chart"):
  // its pivot tables, each with the cells it stands on (`ref`: [first row, first column, last row, last column] from 0, the fields over it
  // too) and where its rows come from (`from` a sheet's name; `inside`: they are this file's), and how many charts are drawn on it. Read
  // from the sheet's relations: has(part), text(part) -> a promise of its text; a part that cannot be read is passed over.
  // -> a promise of { "<the sheet's file>": { pivots: [{ ref, from, inside }], charts: n } }, a sheet with neither left out
  function beside(names, has, text) {
    var out = {}, at = function (tag, k) { var q = new RegExp("(?:^|\\s)" + k + '="([^"]*)"').exec(tag); return q ? entities(q[1]) : ""; };
    var path = function (from, to) { if (to.charAt(0) === "/") return to.slice(1); var p = from.split("/").slice(0, -1); to.split("/").forEach(function (x) { if (x === "..") p.pop(); else if (x !== ".") p.push(x); }); return p.join("/"); };
    var rels = function (part) {
      var p = part.replace(/([^\/]+)$/, "_rels/$1.rels"); if (!has(p)) return Promise.resolve([]);
      return text(p).then(function (x) { var l = [], m, R = /<Relationship\b[^>]*>/g; while ((m = R.exec(x))) l.push({ type: at(m[0], "Type"), to: path(part, at(m[0], "Target")) }); return l; });
    };
    var cell = function (a) { var m = /^\$?([A-Z]+)\$?([0-9]+)$/.exec(a), c = 0, i; if (!m) return null; for (i = 0; i < m[1].length; i++) c = c * 26 + m[1].charCodeAt(i) - 64; return [+m[2] - 1, c - 1]; };
    var pivot = function (part) {
      return text(part).then(function (x) {
        var loc = new RegExp("<" + NS + "location\\b[^>]*>").exec(x), ref = loc ? at(loc[0], "ref").split(":") : [], a = cell(ref[0] || ""), b = cell(ref[1] || ref[0] || ""); if (!a || !b) return null;
        var over = +at(loc[0], "rowPageCount") || 0, p = { ref: [Math.max(0, a[0] - (over ? over + 1 : 0)), a[1], b[0], Math.max(b[1], a[1] + (over ? 1 : 0))], from: "", inside: false, body: a[0] };      // the fields over a pivot table stand above it, a row left empty between (`body`: its own first row)
        return rels(part).then(function (l) { var c = l.filter(function (r) { return /\/pivotCacheDefinition$/.test(r.type); })[0]; return c && has(c.to) ? text(c.to) : ""; }).then(function (d) {
          var src = new RegExp("<" + NS + "cacheSource\\b[^>]*>").exec(d), ws = new RegExp("<" + NS + "worksheetSource\\b[^>]*>").exec(d);
          if (src && at(src[0], "type") === "worksheet" && ws && !at(ws[0], "r:id")) { p.inside = true; p.from = at(ws[0], "sheet"); }
          return p;
        });
      }).then(null, function () { return null; });
    };
    // a table the file names (step WB1b, point D99: a formula names it and its column): { name, r0, r1, c0, cols: [its columns' names], head, foot: its rows of headings and of totals }
    var named = function (part) {
      return text(part).then(function (x) {
        var tg = new RegExp("<" + NS + "table\\b[^>]*>").exec(x), ref = tg ? at(tg[0], "ref").split(":") : [], a = cell(ref[0] || ""), b = cell(ref[1] || ref[0] || ""), nm = tg ? at(tg[0], "displayName") || at(tg[0], "name") : "", cols = [], m, C = new RegExp("<" + NS + "tableColumn\\b[^>]*>", "g"); if (!a || !b || !nm) return null;
        while ((m = C.exec(x)) && cols.length < 2000) cols.push(at(m[0], "name").replace(/_x000a_/gi, "\n")); if (cols.length !== b[1] - a[1] + 1) return null;
        var hd = at(tg[0], "headerRowCount"), ft = at(tg[0], "totalsRowCount"); return { name: nm, r0: a[0], r1: b[0], c0: a[1], cols: cols, head: hd === "" ? 1 : +hd || 0, foot: +ft || 0, filtered: new RegExp("<" + NS + "filterColumn\\b").test(x) };
      }).then(null, function () { return null; });
    };
    return Promise.all(names.map(function (n) {
      return rels(n).then(function (l) {
        var pv = l.filter(function (r) { return /\/pivotTable$/.test(r.type) && has(r.to); }), dr = l.filter(function (r) { return /\/drawing$/.test(r.type) && has(r.to); }), tb = l.filter(function (r) { return /\/table$/.test(r.type) && has(r.to); });
        return Promise.all([Promise.all(pv.map(function (r) { return pivot(r.to); })), Promise.all(dr.map(function (r) { return rels(r.to).then(function (k) { return k.filter(function (c) { return /\/chart(Ex)?$/.test(c.type); }).length; }); })), Promise.all(tb.map(function (r) { return named(r.to); }))]);
      }).then(function (x) { var pivots = x[0].filter(Boolean), charts = x[1].reduce(function (q, v) { return q + v; }, 0), tabled = x[2].filter(Boolean); if (pivots.length || charts) out[n] = { pivots: pivots, charts: charts }; if (tabled.length) Object.defineProperty(out, "tabled", { value: (out.tabled || []).concat(tabled.map(function (t) { t.part = n; return t; })), configurable: true }); }, function () {});
    })).then(function () { return out; });
  }
  function listed(names, tables, by, bs) {
    var ix = names.map(function (n, i) { return i; }), place = function (i) { var b = by[names[i]]; return b && b.at >= 0 ? b.at : 1e6 + i; };
    ix.sort(function (x, y) { return place(x) - place(y); });
    var out = ix.map(function (i) { return tables[i]; });
    out.names = ix.map(function (i) { return (by[names[i]] && by[names[i]].name) || "Sheet " + (i + 1); });
    out.hidden = ix.map(function (i) { return !!(by[names[i]] && by[names[i]].hidden); });
    // the workbook round each sheet (step WB1b): its names as that sheet reads them (the workbook's own, then the sheet's), the tables it names, each with its sheet's name
    var df = by && by.defined, nameOf = function (part) { return (by[part] && by[part].name) || "Sheet " + (names.indexOf(part) + 1); };
    out.defined = ix.map(function (i) { var at = by[names[i]] ? by[names[i]].at : -1, l = df && df.at[String(at)]; return df && (l || Object.keys(df.all).length) ? Object.assign({}, df.all, l || null) : null; });
    out.tabled = ((bs && bs.tabled) || []).map(function (t) { return { name: t.name, sheet: nameOf(t.part), r0: t.r0, r1: t.r1, c0: t.c0, cols: t.cols, head: t.head, foot: t.foot, filtered: !!t.filtered }; });
    out.hid = out.map(function (t) { var w = 0, c = 0; (t || []).forEach(function (r) { if (r.length > w) w = r.length; }); ((t || []).hidC || []).forEach(function (x) { c += Math.max(0, Math.min(x[1], w - 1) - x[0] + 1); }); return { rows: (t || []).hidR || 0, cols: c }; });
    // what a sheet holds beside its cells (`beside`): `drawn` its charts, which are never brought in; `pivot` its summaries: one that stands
    // alone on its sheet ({ alone, from, inside }: listed, and read as the values it shows only where the reader asks for it), or
    // summaries beside a table ({ beside: n }): their cells are emptied here, so the table is read without them
    bs = bs || {};
    out.drawn = ix.map(function (i) { return bs[names[i]] ? bs[names[i]].charts : 0; });
    out.pivot = ix.map(function (i, k) {
      var b = bs[names[i]], t = out[k] || [], no = t.no || null, r, c, n, far = false; if (!b || !b.pivots.length) return null;
      var hit = function (r, c) { return b.pivots.some(function (p) { return r >= p.ref[0] && r <= p.ref[2] && c >= p.ref[1] && c <= p.ref[3]; }); };
      // a title or a filter line over the summary (at most two cells a row, every one above its first row) is no table: the summary stands alone (step WB1)
      var top = Math.min.apply(null, b.pivots.map(function (p) { return p.ref[0]; })), k1;
      for (r = 0; r < t.length && !far; r++) for (c = 0, k1 = 0, n = no ? no[r] : r; c < t[r].length; c++) if (t[r][c] != null && t[r][c] !== "" && !hit(n, c) && (n >= top || ++k1 > 2)) { far = true; break; }
      if (!far) {      // the fields over it are no row of its values: emptied, so its own row of names is read as one
        for (r = 0; r < t.length; r++) for (c = 0, n = no ? no[r] : r; c < t[r].length; c++) if (b.pivots.some(function (p) { return n >= p.ref[0] && n < p.body && c >= p.ref[1] && c <= p.ref[3]; })) { if (t[r][c] != null && t[r][c] !== "") (t.aside = t.aside || []).push([n, c, t[r][c]]); t[r][c] = null; }      // (they stand in the sheet as it is all the same: `aside`, step WB1)
        t.set = b.pivots.filter(function (p) { return p.body > p.ref[0]; }).map(function (p) { return [p.ref[0], p.ref[1], p.body - 1, p.ref[3]]; });      // (`set`: the cells emptied here, by which a kept sheet is read again, `keptIn`)
        return { alone: true, from: b.pivots[0].from, inside: b.pivots[0].inside };
      }
      for (r = 0; r < t.length; r++) for (c = 0, n = no ? no[r] : r; c < t[r].length; c++) if (hit(n, c)) { if (t[r][c] != null && t[r][c] !== "") (t.aside = t.aside || []).push([n, c, t[r][c]]); t[r][c] = null; }      // (`aside`: its cells still stand in the sheet as it is, step WB1; they are none of the table)
      if (t.fx && t.fx.length) t.fx = t.fx.filter(function (q) { return !hit(no ? no[q[0]] : q[0], q[1]); });
      t.set = b.pivots.map(function (p) { return p.ref.slice(0, 4); }); return { beside: b.pivots.length };
    });
    out.charts = Object.keys(by).filter(function (f) { return /^xl\/chartsheets\//.test(f); }).sort(function (x, y) { return by[x].at - by[y].at; })
      .map(function (f) { return { name: by[f].name, hidden: by[f].hidden, at: ix.filter(function (i) { return place(i) < by[f].at; }).length }; });
    return out;
  }
  function Unreadable(message) { var e = new Error(message); e.unreadable = true; return e; }
  var NOT_BOOK = "This Excel file could not be opened. If it is protected with a password, save a copy without one.";
  function workbook(b) {                                             // every sheet of a spreadsheet workbook, in the order of their numbers -> a promise of tables
    if (typeof DecompressionStream === "undefined") return Promise.reject(Unreadable("This browser cannot open Excel files. Save the sheet as CSV and choose that file."));
    var files = {}, v = new DataView(b.buffer, b.byteOffset, b.byteLength), end = -1, i;
    try {
      for (i = b.length - 22; i >= 0 && i >= b.length - 66000; i--) if (v.getUint32(i, true) === 0x06054b50) { end = i; break; }
      if (end < 0) throw 0;
      var count = v.getUint16(end + 10, true), at = v.getUint32(end + 16, true);
      for (i = 0; i < count; i++) {
        if (v.getUint32(at, true) !== 0x02014b50) throw 0;
        var nameLen = v.getUint16(at + 28, true), name = new TextDecoder("utf-8").decode(b.subarray(at + 46, at + 46 + nameLen));
        files[name] = { method: v.getUint16(at + 10, true), size: v.getUint32(at + 20, true), local: v.getUint32(at + 42, true) };
        at += 46 + nameLen + v.getUint16(at + 30, true) + v.getUint16(at + 32, true);
      }
    } catch (e) { return Promise.reject(Unreadable(NOT_BOOK)); }
    function open(name) {
      var f = files[name], start = f.local + 30 + v.getUint16(f.local + 26, true) + v.getUint16(f.local + 28, true), raw = b.subarray(start, start + f.size);
      if (f.method === 0) return Promise.resolve(new TextDecoder("utf-8").decode(raw));
      if (f.method !== 8) return Promise.reject(0);
      return new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer().then(function (a) { return new TextDecoder("utf-8").decode(a); });
    }
    var SHEET = /^xl\/worksheets\/sheet([0-9]+)\.xml$/, names = Object.keys(files).filter(function (n) { return SHEET.test(n); }).sort(function (x, y) { return SHEET.exec(x)[1] - SHEET.exec(y)[1]; });
    if (!names.length) return Promise.reject(Unreadable("This file is not an Excel workbook (.xlsx): no sheet was found in it."));
    // the sheets' own names and which are hidden (xl/workbook.xml and its relations), for a workbook read sheet by sheet: `names`
    // on the list of tables. A workbook without them still reads: its sheets are then "Sheet 1", "Sheet 2"...
    function titles() {
      if (!files["xl/workbook.xml"]) return Promise.resolve({});
      return Promise.all([open("xl/workbook.xml"), files["xl/_rels/workbook.xml.rels"] ? open("xl/_rels/workbook.xml.rels") : ""]).then(function (x) { return sheetNames(x[0], x[1]); }).then(null, function () { return {}; });
    }
    return Promise.resolve().then(function () { return Promise.all([files["xl/sharedStrings.xml"] ? open("xl/sharedStrings.xml").then(strings) : [], bookForms(files, open)]); }).then(function (x) {
      var shared = x[0], fm = x[1];
      return beside(names, function (n) { return !!files[n]; }, open).then(function (bs) {
        return Promise.all([Promise.all(names.map(function (n) { return open(n).then(function (xml) { return sheet(xml, shared, !!bs[n], fm); }); })), titles(), bs]);
      });
    }).then(function (x) {
      return listed(names, x[0], x[1], x[2]);
    }).then(null, function (e) { throw e && e.unreadable ? e : Unreadable(NOT_BOOK); });
  }
  var LISTS = ["rows", "data", "records", "items", "lines"], BAD_JSON = "This JSON file could not be read: it is not complete or not valid.";
  function isRecord(r) { return !!r && typeof r === "object" && !Array.isArray(r); }
  function records(doc) {                                            // a JSON document as one table
    var rows = null, i;
    if (isRecord(doc) && Array.isArray(doc.cols) && Array.isArray(doc.rows)) return [doc.cols.slice()].concat(doc.rows.filter(Array.isArray));
    if (Array.isArray(doc)) rows = doc;
    else if (isRecord(doc)) for (i = 0; i < LISTS.length; i++) if (Array.isArray(doc[LISTS[i]])) { rows = doc[LISTS[i]]; break; }
    if (rows === null) throw Unreadable("This file does not have the shape of an export: its columns and rows were not found.");
    if (rows.length && rows.every(Array.isArray)) return rows;
    var keys = [], seen = new Set();
    rows.forEach(function (r) { if (isRecord(r)) Object.keys(r).forEach(function (k) { if (!seen.has(k)) { seen.add(k); keys.push(k); } }); });
    return [keys].concat(rows.filter(isRecord).map(function (r) { return keys.map(function (k) { return r[k] === undefined ? null : r[k]; }); }));
  }
  // ---- everything a JSON file holds (step RD1, F392, decision 10150), for a file that becomes a data source. A list is read by `records`, cell for cell as the built-in readers read it, so a record is a record and no column is changed by what
  // stands beside it. Each further list, at any depth of the file's groups, is a table of its own. What is brought in by none is named: `beside` the values outside every list, each table's `inside` the lists and groups within its records (a
  // list of records with how many it holds), and what stands among its records and is none. -> [rows, …] with `names` and `beside`, null where the file is one plain list, as `records` reads it
  function jsonTables(doc) {
    var out = [], names = [], beside = [], word = function (v) { return String(typeof v === "object" ? JSON.stringify(v) : v).slice(0, 40); }, held = function (v) { return !!v && typeof v === "object" && (Array.isArray(v) ? v.length : Object.keys(v).length) > 0; };
    function table(name, list, all) {      // `all`: the document whose columns and rows stand apart, read whole
      if (!list.length) return; var T, own = list.filter(isRecord), says = [], many = {};
      if (all || own.length || list.every(Array.isArray)) T = records(all || list); else T = [[name.split(".").pop() || "Value"]].concat(list.map(function (v) { return [v]; }));
      if (own.length && !all) { own.forEach(function (r) { Object.keys(r).forEach(function (k) { if (held(r[k])) many[k] = (many[k] || 0) + (Array.isArray(r[k]) ? r[k].filter(isRecord).length : 0); }); }); says = Object.keys(many).map(function (k) { return many[k] ? k + " (" + many[k] + ")" : k; }).concat(list.filter(function (v) { return !isRecord(v) && v !== null; }).map(word)); }
      T = T.slice(); T.inside = says; out.push(T); names.push(name);
    }
    function walk(o, pre) {
      var whole = !pre && Array.isArray(o.cols) && Array.isArray(o.rows);
      Object.keys(o).forEach(function (k) {
        var v = o[k]; if (whole && k === "cols") return; if (Array.isArray(v)) table(pre + k, v, whole && k === "rows" ? o : null); else if (isRecord(v)) walk(v, pre + k + "."); else beside.push(pre + k);
      });
    }
    if (Array.isArray(doc)) table("", doc); else if (isRecord(doc)) walk(doc, "");
    var ix = out.map(function (t, i) { return i; }), L, pick = Array.isArray(doc) ? undefined : ix.filter(function (i) { return LISTS.indexOf(names[i]) >= 0; }).sort(function (a, b) { return LISTS.indexOf(names[a]) - LISTS.indexOf(names[b]); })[0];
    if (pick !== undefined) ix = [pick].concat(ix.filter(function (i) { return i !== pick; }));      // the list a file was read by before stands first, so a source kept from it goes on with it
    L = ix.map(function (i) { return out[i]; }); if (!L.length || (L.length === 1 && !L[0].inside.length && !beside.length && (Array.isArray(doc) || LISTS.indexOf(names[ix[0]]) >= 0))) return null;
    L.names = ix.map(function (i) { return names[i] || "List"; }); L.beside = beside; return L;
  }
  // a file's tables as its built-in readers take them, with those of the whole file beside them (`apart`), which the job `sheets` reads
  function withApart(tables, apart) { if (apart) Object.defineProperty(tables, "apart", { value: apart }); return tables; }
  function starts(b, sig) { for (var i = 0; i < sig.length; i++) if (b[i] !== sig[i]) return false; return b.length >= sig.length; }
  // the wrapping of the old spreadsheet format; a workbook locked with a password is one too, and names in it the part that holds the locked file
  var OLD = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1];
  function locked(b) { var w = "EncryptedPackage", i = 0, k; while ((i = b.indexOf(69, i)) >= 0) { for (k = 0; k < w.length && b[i + 2 * k] === w.charCodeAt(k) && b[i + 2 * k + 1] === 0; ) k++; if (k === w.length) return true; i++; } return false; }
  // another program's workbook, or one of an older kind: what helps is said, never that it does not fit (step IN2, D106)
  var OTHER = "This kind of workbook cannot be read here. Save it as .xlsx and bring it in again.";
  function openDoc(b) { return starts(b, [0x50, 0x4b]) && String.fromCharCode.apply(null, Array.prototype.slice.call(b, 30, 90)).indexOf("opendocument") >= 0; }
  function readFile(name, b) {                                       // a file's bytes -> a promise of [kind, tables, doc]
    if (b.length === 0) throw Unreadable("This file is empty.");
    if (openDoc(b)) throw Unreadable(OTHER);
    if (starts(b, [0x50, 0x4b])) return workbook(b).then(function (tables) { return ["xlsx", tables, {}]; });
    if (starts(b, OLD) && locked(b)) throw Unreadable("This file is locked with a password. Open it, save it without one, and bring it in again.");
    if (starts(b, OLD)) throw Unreadable(OTHER);
    if (starts(b, [0x25, 0x50, 0x44, 0x46])) throw Unreadable("This is a PDF. Choose the export as Excel, CSV, HTML or JSON.");
    var source = decode(b), m = /<script type="application\/json" id="sed-data">([\s\S]*?)<\/script>/.exec(source), doc, isJson = /\.json$/.test(name.toLowerCase());
    if (m) {
      try { doc = JSON.parse(m[1]); } catch (e) { throw Unreadable("The data inside this HTML file could not be read: it is not complete."); }
      return Promise.resolve(["page", [records(doc)], isRecord(doc) ? doc : {}]);
    }
    var start = clean(source.slice(0, 200)).slice(0, 1);
    if (start === "{" || start === "[") {
      doc = undefined;
      try { doc = JSON.parse(source); } catch (e) { if (isJson) throw Unreadable(BAD_JSON); }
      if (doc !== undefined && doc !== null) { var J = jsonTables(doc), one; try { one = [records(doc)]; } catch (e) { if (!J) throw e; one = [J[0]]; } return Promise.resolve(["json", withApart(one, J), isRecord(doc) ? doc : {}]); }
    } else if (isJson) throw Unreadable(BAD_JSON);
    if (/<table\b/i.test(source)) return Promise.resolve(["table", withApart([htmlTable(source)], htmlTables(source)), {}]);
    if (/<html\b|<!doctype/i.test(source.slice(0, 2000))) throw Unreadable("No data was found inside this HTML file. It should be the page as exported, or hold a table.");
    return Promise.resolve(["text", [delimited(source, delimiter(source))], {}]);
  }
  // ---- finding the columns
  function squeeze(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, ""); }
  // Columns a reader matched by hand (the owner chose "ask me to match columns": a file need not use the template's names). MAPPED
  // is { the header's name, squeezed: a field's key, or "" for a column to leave alone }, set only while one file is read; a field
  // matched by hand is taken from that column alone. SEEN is the header row the last read stood on, for the window that matches.
  var MAPPED = null, SEEN = null;
  function seenOf(table, ri, row, col) {
    var labels = [], sample = {}, at = {}, k, ci, r;
    for (ci = 0; ci < row.length; ci++) {
      if (typeof row[ci] !== "string" || clean(row[ci]) === "") continue;
      var lb = clean(row[ci]); if (labels.indexOf(lb) >= 0) continue;
      labels.push(lb); sample[lb] = [];
      for (r = ri + 1; r < table.length && r < ri + 400 && sample[lb].length < 3; r++) {
        var v = table[r] ? table[r][ci] : null; if (v === null || v === undefined) continue;
        v = clean(String(v)); if (v !== "" && sample[lb].indexOf(v) < 0) sample[lb].push(v.length > 28 ? v.slice(0, 27) + "\u2026" : v);
      }
    }
    for (k in col) if (typeof row[col[k]] === "string") at[k] = clean(row[col[k]]);
    return { header: labels.slice(0, 200), sample: sample, col: at };
  }
  // The company's own words in a reader's columns (engine/company.py, TERMS; PORTAL.words in the boot script, handed to the worker
  // too): a name written "{coe}" in a field's list stands for every form the company gives that word (one and many, in English,
  // French and Spanish; "{chr} number" for the one in each language), and "the {coe}" in what a field is says the company's word.
  // The same rule stands in engine/ingest/table.py (termed): change the two together.
  function TW(s) { return PORTAL.words ? PORTAL.words(s) : s; }
  function termed(fields) {
    return fields.map(function (f) {
      var more = [];
      f[2].forEach(function (n) {
        if (n.indexOf("{") < 0 || !PORTAL.words) { more.push(n); return; }
        var alone = /^\{_?[A-Za-z]+\}$/.test(n);
        ["en", "fr", "es"].forEach(function (l) { (alone ? [n, n.replace(/\{(_?)([A-Za-z]+)\}/, "{$1$2+}")] : [n]).forEach(function (x) { var w = PORTAL.words(x, l).toLowerCase(); if (more.indexOf(w) < 0) more.push(w); }); });
      });
      return [f[0], TW(f[1]), more];
    });
  }
  function findHeader(tables, fields, need) {                        // -> [table number, row number, {key: column}, the header's cells]
    fields = termed(fields);
    var exact = {}, other = {}, best = null, wide = null, map = MAPPED || {}, held = {}, known = {}, ti, ri;
    fields.forEach(function (f) { known[f[0]] = 1; });
    Object.keys(map).forEach(function (k) { if (map[k] && known[map[k]]) held[map[k]] = 1; });
    fields.forEach(function (f) { exact[squeeze(f[0])] = f[0]; });
    fields.forEach(function (f) { f[2].forEach(function (nm, n) { if (!(squeeze(nm) in other)) other[squeeze(nm)] = [f[0], n]; }); });      // an earlier name is preferred
    for (ti = 0; ti < tables.length; ti++) for (ri = 0; ri < tables[ti].length && ri < 50; ri++) {
      var row = tables[ti][ri], col = {}, sure = {}, shown = [], count = 0, rank = {}, ci;
      for (ci = 0; ci < row.length; ci++) {
        if (typeof row[ci] !== "string") continue;
        var label = clean(row[ci]), tries = [squeeze(label), squeeze(label.replace(/\([^)]*\)|\[[^\]]*\]/g, ""))], t, s;
        if (label !== "") shown.push(label);
        if (Object.prototype.hasOwnProperty.call(map, tries[0])) {     // matched by hand: this column is that field, or is left alone
          var mk = map[tries[0]];
          if (mk && known[mk] && !sure[mk]) { if (!(mk in col)) count++; col[mk] = ci; sure[mk] = true; }
          continue;
        }
        for (t = 0; t < 2; t++) {
          s = tries[t];
          if (Object.prototype.hasOwnProperty.call(exact, s) && held[exact[s]]) break;
          if (Object.prototype.hasOwnProperty.call(other, s) && !Object.prototype.hasOwnProperty.call(exact, s) && held[other[s][0]]) break;
          if (Object.prototype.hasOwnProperty.call(exact, s)) { if (!sure[exact[s]]) { if (!(exact[s] in col)) count++; col[exact[s]] = ci; sure[exact[s]] = true; } break; }
          if (Object.prototype.hasOwnProperty.call(other, s)) {
            var ok = other[s][0], on = other[s][1];
            if (!sure[ok] && (!(ok in col) || on < rank[ok])) { if (!(ok in col)) count++; col[ok] = ci; rank[ok] = on; }      // "CB in EUR" before "Cost", wherever they stand
            break;
          }
        }
      }
      if (need.every(function (k) { return k in col; })) { SEEN = seenOf(tables[ti], ri, row, col); return [ti, ri, col, row]; }
      if (shown.length && (best === null || count > best[0])) best = [count, shown, col];
      // the row a reader would call the header: the one with the most names known, and of those the one with the most names
      if (shown.length > 1 && (wide === null || count > wide[0] || (count === wide[0] && shown.length > wide[1]))) wide = [count, shown.length, ti, ri, row, col];
    }
    if (best === null) throw Unreadable("This file has no lines.");
    fields.forEach(function (f) {
      if (need.indexOf(f[0]) >= 0 && !(f[0] in best[2])) {
        var e = Unreadable("The column with " + f[1] + " was not found. It can be called: " + [f[0]].concat(f[2]).join(", ") + ". The columns of this file are: " + best[1].slice(0, 40).join(", ") + ".");
        if (wide) e.match = seenOf(tables[wide[2]], wide[3], wide[4], wide[5]);
        throw e;
      }
    });
    throw Unreadable("This file has no lines.");
  }
  // ---- numbers
  var EXPONENT = /^[-+]?[0-9]*\.?[0-9]+[eE][-+]?[0-9]+$/;
  var BROKEN = /[0-9][^0-9A-Za-z]*[A-Za-z][^0-9]*[0-9]/;             // letters between two groups of digits ("1 Jan 2026", "12 of 30"): no figure (step IN1)
  var APART = /[0-9][.,]? +(?!(?:[0-9]{2} )*[0-9]{3}(?![0-9]))[0-9]/;      // beside a word, a space that parts no thousands ("Week 3 2026", "Jan 5, 2026"): none either
  // a month's own name or its usual abbreviation, whole ("12 marks" names none): beside one figure it is a day or a month, no figure ("1 Jan", "Feb 2")
  var NAMES = "(jan|janv|january|janvier|januar|feb|fev|f\u00e9v|fevr|f\u00e9vr|february|fevrier|f\u00e9vrier|februar|mar|m\u00e4r|march|mars|m\u00e4rz|apr|avr|april|avril|may|mai|jun|june|juin|juni"
    + "|jul|july|juil|juillet|juli|aug|august|aou|ao\u00fb|aout|ao\u00fbt|sep|sept|september|septembre|oct|okt|october|octobre|oktober|nov|november|novembre|dec|d\u00e9c|dez|december|decembre|d\u00e9cembre|dezember)";
  var DAYED = new RegExp("^(?:(?:[0-9]{1,2}(?:st|nd|rd|th|er|\\.)?|[0-9]{4})[ \\-]*" + NAMES + "\\.?|" + NAMES + "\\.?[ \\-]*(?:[0-9]{1,2}(?:st|nd|rd|th)?|[0-9]{4}))$", "i"),
    SHORT = new RegExp("^" + NAMES + "\\.?[ \\-]*[0-9]{1,2}(?:st|nd|rd|th)?$", "i");      // "Jan 26": a day or a year, so it says of no column that it is a date
  // a day written with full stops ("31.12.2025", "2026.1.5"): its groups are no thousands, so it is no figure under any heading (step SV1; "1.234,50" stays one)
  var DOTTED = /^(?:[0-9]{1,2}\.[0-9]{1,2}\.(?:[0-9]{4}|[0-9]{2})|[0-9]{4}\.[0-9]{1,2}\.[0-9]{1,2})(?:[ T].*)?$/;
  // a value that begins with a nought and another digit ("00012") names a thing: a SKU, an invoice, an order. A column that holds one is no figure, whatever its
  // heading (step SV1); a workbook's own figure has no such nought. The same rules as engine/ingest/table.py (DOTTED, padded): change the two together
  function padded(v) { return typeof v === "string" && /^0[0-9]/.test(clean(v)); }
  // eight digits that are a day ("20251231"): a column of nothing else is days
  function packedDay(v) { var m = /^((?:19|20)[0-9]{2})([0-9]{2})([0-9]{2})$/.exec(typeof v === "number" ? String(v) : typeof v === "string" ? clean(v) : ""); return !!m && +m[2] >= 1 && +m[2] <= 12 && +m[3] >= 1 && +m[3] <= 31; }
  var WORDED = /^[-+' ]*([A-Za-z\u00c0-\u024f][^0-9]*)[0-9]/, TAILED = /([0-9])[.,]?( ?)([A-Za-z\u00c0-\u024f][A-Za-z\u00c0-\u024f .]*)$/, COINS = {};
  function coin(w) { if (!has(COINS, w)) COINS[w] = new RegExp("^(?:" + CODES.join("|") + "|EUROS?|RS\\.?|[A-Z]{1,3}[$\u00a3\u00a5])[ .:]*[-+(]?[ .]*$", "i").test(w.trim()); return COINS[w]; }      // whether these letters are money and nothing else
  function parts(s) { var f = fact(s), v = f.pa; if (v === undefined) { v = f.pa = parts0(s); RULED.worked++; } return v; }
  function parts0(s) {                                               // a written number as [negative, digits with their dots and commas], or null
    s = clean(s).replace(/\u2212/g, "-");
    if (EXPONENT.test(s) || BROKEN.test(s) || DAYED.test(s) || DOTTED.test(s) || APART.test(s) || (s.charAt(0) === "+" && s.replace(/[^0-9]/g, "").length >= 10 && !/[.,]/.test(s)) || /^[-+]?[0-9]{16,}$/.test(s)) return null;      // (sixteen digits or more name a card or an account, and no figure holds them all: F282; "+49 170 1234567": its groups are no thousands, so it is a phone number, step SV1)
    var neg = false;
    if (s.charAt(0) === "(" && s.slice(-1) === ")") { neg = true; s = s.slice(1, -1); }
    var nm = WORDED.exec(s); if (nm) { if (!coin(nm[1])) return null; s = s.replace(nm[1], nm[1].replace(/[A-Za-z. :]/g, "")); }      // "Item 2", "Q1": a word before the digits names a thing, unless it is money (step SV1); "Rs. 5" is 5, never .5
    s = s.replace(/[A-Za-z\u00c0-\u024f\u20ac$\u00a3\u00a5\u20b9' ]/g, "");
    if (s.charAt(0) === "-") { neg = !neg; s = s.slice(1); }
    else if (s.charAt(0) === "+") s = s.slice(1);
    else if (s.slice(-1) === "-") { neg = true; s = s.slice(0, -1); }
    return /^[0-9.,]*[0-9][0-9.,]*$/.test(s) && inThrees(s) ? [neg, s] : null;
  }
  function inThrees(b) {      // several dots or commas part thousands, or it is no figure ("1.2.3")
    var d = b.split(".").length - 1, c = b.split(",").length - 1; if (d < 2 && c < 2) return true; var k = Math.max(b.lastIndexOf("."), b.lastIndexOf(",")), w = d && c ? b.slice(0, k) : b;
    return /^[0-9]{1,3}(?:\.[0-9]{3})+$/.test(w) || /^[0-9]{1,3}(?:,[0-9]{2,3})*,[0-9]{3}$/.test(w);
  }
  function style(body) {                                             // "eu": the comma is plainly the decimal sign; "en": the dot is; null: either
    var dots = body.split(".").length - 1, commas = body.split(",").length - 1;
    if (dots && commas) return body.lastIndexOf(",") > body.lastIndexOf(".") ? "eu" : "en";
    if (!dots && !commas) return null;
    var sep = commas ? "," : ".", many = commas || dots, mine = commas ? "eu" : "en", theirs = commas ? "en" : "eu";
    if (many > 1) return theirs;                                     // 1,234,567: the sign groups thousands
    var two = body.split(sep);
    if (two[1].length !== 3 || two[0] === "" || two[0] === "0" || two[0].length > 3) return mine;
    return null;                                                     // 1,234 or 1.234
  }
  function styled(v) { var f = fact(v), st = f.st, p; if (st === undefined) { p = parts(v); st = f.st = p ? style(p[1]) : null; RULED.worked++; } return st; }      // the style of a cell's figure, null where it is none or says neither
  function european(values) {
    var eu = false, en = false;
    values.forEach(function (v) { if (typeof v !== "string") return; var st = styled(v); eu = eu || st === "eu"; en = en || st === "en"; });
    return eu && !en;
  }
  // The currency a column's name says, or null: a three-letter code standing as a word ("CB in EUR", "Amount (USD)"), "euro" or
  // "euros", or a sign ("Effort(€)"). The same rule as engine/ingest/table.py (currency_of): change the two together.
  var CODES = ["EUR", "USD", "GBP", "JPY", "CNY", "INR", "KRW", "BRL", "CAD", "AUD", "MXN", "NZD", "HKD", "ILS", "VND", "PHP", "TWD",
    "CHF", "SEK", "NOK", "DKK", "PLN", "CZK", "HUF", "ZAR", "SGD", "TRY", "AED", "SAR", "IDR", "THB", "MYR", "EGP", "NGN"];
  var SIGNED = [["\u20ac", "EUR"], ["\u00a3", "GBP"], ["\u20b9", "INR"], ["\u00a5", "JPY"], ["\u20a9", "KRW"], ["\u20aa", "ILS"], ["\u20ab", "VND"], ["\u20b1", "PHP"], ["$", "USD"]];
  function currencyOf(h) {
    if (typeof h !== "string") return null;
    var t = h.toUpperCase(), i;
    if (/(^|[^A-Z])EUROS?(?![A-Z])/.test(t)) return "EUR";
    for (i = 0; i < CODES.length; i++) if (new RegExp("(^|[^A-Z])" + CODES[i] + "(?![A-Z])").test(t)) return CODES[i];
    for (i = 0; i < SIGNED.length; i++) if (h.indexOf(SIGNED[i][0]) >= 0) return SIGNED[i][1];
    return null;
  }
  function codeOf(d) { var P = typeof PORTAL !== "undefined" ? PORTAL : null; return P && P.currency ? P.currency(d && d.source) : (d && d.source && d.source.currency) || "EUR"; }      // as the page writes it
  function number(v, eu) {
    if (typeof v !== "string") return number0(v, eu); var f = fact(v), x = eu ? f.nu : f.ne; if (x === undefined) { x = number0(v, eu); if (eu) f.nu = x; else f.ne = x; RULED.worked++; } return x;
  }
  function number0(v, eu) {
    if (v == null || v === true || v === false) return null;
    if (isNum(v)) return isFinite(v) ? v : null;
    if (typeof v !== "string") return null;
    var s = clean(v);
    if (EXPONENT.test(s)) { var pw = Number(s); return isFinite(pw) ? pw : null; }      // (1e999 is no figure: no value, never one without end; point F347)
    var p = parts(s); if (!p) return null;
    var st = (p[1] === s ? styled(s) : style(p[1])) || (eu ? "eu" : "en"), body = st === "eu" ? p[1].replace(/\./g, "").replace(/,/g, ".") : p[1].replace(/,/g, "");      // (step HF8) the digits are the cell as it stands: their style is known
    if (!PLAIN.test(body)) return null;
    return p[0] ? -Number(body) : Number(body);
  }
  // a figure of a column that is read by its own words (step SV1). A size is money's ("$3 m", "3 M\u20ac"), or written on the figure ("300K", "3.5M", "2bn"); "5 m" and "300 K" are 5 and 300 of a unit. A word after
  // the digits is a unit where the column agrees on it: one word, one and many the same ("1 day", "2 days"), written on the figure only as a measure is ("12kg", never "1A"); an hour ("10 am") and several words ("3 Main
  // Street") are none. `unitsOf` gives the one unit, "" where there is none or where there are two (`two`; `said`: as they are written): then nothing is added up and each cell keeps its words
  var SIZED = /^(.*?[0-9][.,]?)( ?)(k|K|m|M|bn) ?([A-Z]{3}|[\u20ac$\u00a3\u00a5\u20b9\u20a9\u20aa\u20ab\u20b1])?$/, SIZE = { k: 1e3, K: 1e3, m: 1e6, M: 1e6, bn: 1e9 };
  var NEAR = /^(?:[munkcd]?m|[mk]?g|t|[mcd]?l|L|m?s|min|h|hrs?|d|[kMG]?Wh?|[kKMGT]B|px|pts?|pcs?|ha|lbs?|oz|ft|yd|[kMG]?Hz|bar|x)$/;
  var WAY = /^(?:[a-z]*way|street|st|road|rd|avenue|ave|lane|square|place|rue|boulevard|bd|calle|plaza|avenida|[a-z]*stra(?:ss|\u00df)e|[a-z]*weg|[a-z]*platz)$/i;      // words of an address: they speak only where a column's words after the digits differ ("7 Broadway", "3 Highway"), so 1 place and 20 places are 21 places (F209)
  function money(w) { return /^[\u20ac$\u00a3\u00a5\u20b9\u20a9\u20aa\u20ab\u20b1]$/.test(w) || coin(w); }
  function sizeIn(s) { var f = fact(s), v = f.sz; if (v === undefined) { v = f.sz = sizeIn0(s); RULED.worked++; } return v; }
  function sizeIn0(s) {      // -> [the figure's words without its size, times] or null
    var m = SIZED.exec(s), w; if (!m) return null; w = /^[-+(' ]*([^0-9.,]*)/.exec(m[1])[1].trim();
    return (w && money(w)) || (m[4] && money(m[4])) || (!m[2] && !m[4] && m[3] !== "m") ? [m[1], SIZE[m[3]]] : null;
  }
  // one word for one and many, in the three languages: "days", "entries", "boxes", "journaux", "tableaux", "unidades", "veces", "Stunden"; the few that go their own way by name
  var MANY1 = { people: "person", persons: "person", men: "man", women: "woman", children: "child", feet: "foot", teeth: "tooth", mice: "mouse", geese: "goose", halves: "half", shelves: "shelf", loaves: "loaf", knives: "knife", leaves: "leaf", yeux: "oeil" };
  function oneOf(w) {
    w = w.toLowerCase(); if (w.length < 3) return w; if (w.normalize) w = w.normalize("NFD").replace(/[\u0300-\u036f]/g, ""); if (has(MANY1, w)) return MANY1[w];
    w = w.replace(/ies?$/, "y").replace(/(eau|eu)x$/, "$1").replace(/aux$/, "al").replace(/z$/, "c").replace(/(..)s+$/, "$1").replace(/(...)en$/, "$1").replace(/(..)e$/, "$1").replace(/(..)s+$/, "$1"); return w;
  }
  function unitAt(v) { if (typeof v !== "string") return ""; var f = fact(v), u = f.un; if (u === undefined) { u = f.un = unitAt0(v); RULED.worked++; } return u; }
  function unitAt0(v) {      // the unit a cell is written with, as one word for one and many; "" none; "?" a word that is no unit
    if (typeof v !== "string") return ""; var s = clean(v), m = TAILED.exec(s), w; if (!m || coin(m[3]) || sizeIn(s)) return ""; w = m[3].replace(/\.$/, "").trim();
    return /[ .]/.test(w) || /^[ap]m$/i.test(w) || (!m[2] && !NEAR.test(w)) ? "?" : oneOf(w);
  }
  // the one rule of what a unit is to the cells it stands among (step SV1, F138 to F140), asked by the reader of a file, by a sum in the sheet, by its foot and its card (`PORTAL.ingest.units`): `by` { unit: how many cells
  // are written with it }, `w` how many cells hold something, `n` how many of them are plain figures. One unit, on more than half of them or beside figures alone, is counted; two are never added up
  function unitFor(by, w, n) { var l = Object.keys(by), k = l.reduce(function (a, u) { return a + by[u]; }, 0); return l.length === 1 && (k * 2 > w || k + n === w) ? l[0] : ""; }
  function unitsOf(vals) {
    var by = {}, n = 0, k = 0, m = 0, said = {}; vals.forEach(function (v) { var u = unitAt(v); if (!u) { if (typeof v !== "string" || number(v) !== null) n++; return; } if (u === "?") return; k++; by[u] = (by[u] || 0) + 1; if (!said[u]) said[u] = TAILED.exec(clean(v))[3].replace(/\.$/, "").trim(); });
    m = Object.keys(by).length; return { unit: unitFor(by, vals.length, n), two: m > 1 && k * 2 > vals.length && !Object.keys(said).some(function (u) { return WAY.test(said[u]); }), said: Object.keys(said).map(function (u) { return said[u]; }) };
  }
  // a cell as a figure in the reader's own writing with its unit ("1,5 kg" of a European file: "1.5 kg"), or null
  function sized(v, eu) { if (typeof v !== "string") return isNum(v) ? String(v) : null; var u = unitAt(v), x = number(v, eu); return x === null || u === "?" ? null : x + (u ? " " + TAILED.exec(clean(v))[3].replace(/\.$/, "").trim() : ""); }
  function bareOf(v) { var s = clean(v), m = TAILED.exec(s); return m ? s.slice(0, m.index + 1) : s; }      // the figure's words without its unit
  function figure(v, eu, unit) {
    if (typeof v !== "string") return number(v, eu); var s = clean(v), b = s.charCodeAt(0) === 40 ? /^\((.*)\)$/.exec(s) : null, z = sizeIn(b ? b[1] : s), u, x; if (z) { x = number(z[0], eu); return x === null ? null : entire((b ? -x : x) * z[1]); }
    u = unitAt(v); return !u || u === unit ? number(v, eu) : null;
  }
  // ---- months
  var MONTHS = { jan: 1, janv: 1, feb: 2, fev: 2, "f\u00e9v": 2, mar: 3, "m\u00e4r": 3, apr: 4, avr: 4, may: 5, mai: 5, jun: 6, juin: 6, juni: 6, jul: 7, juil: 7, juli: 7,
    aug: 8, aou: 8, "ao\u00fb": 8, sep: 9, oct: 10, okt: 10, nov: 11, dec: 12, "d\u00e9c": 12, dez: 12 };
  var WORD = "([^0-9 \\-/.,']+)";
  var P_YM = new RegExp("^([0-9]{4})[-/._ ]([0-9]{1,2})$"), P_YMD = new RegExp("^([0-9]{4})[-/.]([0-9]{1,2})[-/.]([0-9]{1,2})(?:[ T].*)?$"),
    P_MY = new RegExp("^([0-9]{1,2})[-/._ ]([0-9]{4})$"), P_DMY = new RegExp("^([0-9]{1,2})[-/.]([0-9]{1,2})[-/.]([0-9]{4}|[0-9]{2})(?:[ T].*)?$"),
    P_NAME_Y = new RegExp("^" + WORD + "\\.?[ \\-/.,']*([0-9]{4}|[0-9]{2})$"), P_Y_NAME = new RegExp("^([0-9]{4})[ \\-/.,]*" + WORD + "\\.?$"),
    P_D_NAME_Y = new RegExp("^([0-9]{1,2})[ \\-/.,]*" + WORD + "\\.?[ \\-/.,']*([0-9]{4}|[0-9]{2})(?:[ T].*)?$"), P_NAME = new RegExp("^" + WORD + "\\.?$"),
    P_NAME_D_Y = new RegExp("^" + NAMES + "\\.? *([0-9]{1,2})(?:st|nd|rd|th)?,? +([0-9]{4})(?:[ T].*)?$", "i"), P_INT = /^[0-9]+$/;
  function named(word) { var w = word.toLowerCase(); function at(k) { return Object.prototype.hasOwnProperty.call(MONTHS, k) ? MONTHS[k] : 0; } return at(w) || at(w.slice(0, 4)) || at(w.slice(0, 3)); }
  function pad(n, w) { n = String(n); while (n.length < w) n = "0" + n; return n; }
  function ym(y, m) { y = parseInt(y, 10); if (y < 100) y += 2000; return m && y >= 1900 && y <= 2100 && m >= 1 && m <= 12 ? pad(y, 4) + "-" + pad(m, 2) : null; }
  function yearOf(v) {
    if (typeof v === "string") { v = clean(v).replace(/\.0+$/, ""); v = P_INT.test(v) && v.length <= 4 ? parseInt(v, 10) : null; }      // "2026.0", as a sheet saved as text writes a year
    if (v == null || v === true || v === false || !isNum(v) || v !== Math.floor(v)) return null;
    return v >= 1900 && v <= 2100 ? v : v >= 0 && v < 100 ? v + 2000 : null;
  }
  function serial(n) {                                               // a spreadsheet date number as [year, month] (days since 30 December 1899)
    var D = Math.floor, z = n - 25569 + 719468, era = D(z / 146097), doe = z - era * 146097,
      yoe = D((doe - D(doe / 1460) + D(doe / 36524) - D(doe / 146096)) / 365), doy = doe - (365 * yoe + D(yoe / 4) - D(yoe / 100)),
      mp = D((5 * doy + 2) / 153), m = mp < 10 ? mp + 3 : mp - 9;
    return [yoe + era * 400 + (m <= 2 ? 1 : 0), m];
  }
  function counted(n, whole, year) {
    if (whole && n >= 190001 && n <= 210012) return ym(Math.floor(n / 100), n % 100);
    if (whole && n >= 19000101 && n <= 21001231) return ym(Math.floor(n / 10000), Math.floor(n / 100) % 100);
    if (n >= 20000 && n <= 80000) { var s = serial(n); return ym(s[0], s[1]); }
    if (whole && n >= 1 && n <= 12 && year !== null) return ym(year, n);
    return null;
  }
  function dayFirst(values) {                                        // how a column writes 03/04/2026: true day first, false month first, null no such date
    var first = new Set(), second = new Set(), top1 = 0, top2 = 0, stops = false;
    values.forEach(function (v) {
      var m = typeof v === "string" ? P_DMY.exec(clean(v)) : null;
      if (m) { stops = stops || clean(v).charAt(m[1].length) === "."; first.add(+m[1]); second.add(+m[2]); top1 = Math.max(top1, +m[1]); top2 = Math.max(top2, +m[2]); }
    });
    if (!first.size) return null;
    if (top1 > 12) return true;
    if (top2 > 12) return false;
    if (stops) return true;      // written with full stops the day stands first, wherever that is usual: 05.01.2026 and 06.01.2026 are two days of January (step RD1)
    if (second.size === 1 && first.size > 1) return false;
    return true;
  }
  function month(v, year, dayfirst) {
    if (typeof v !== "string" || year != null) return month0(v, year, dayfirst); var f = fact(v), m = dayfirst !== false ? f.md : f.mm;
    if (m === undefined) { m = month0(v, null, dayfirst); if (dayfirst !== false) f.md = m; else f.mm = m; RULED.worked++; } return m;
  }
  function month0(v, year, dayfirst) {                               // a cell as "YYYY-MM", or null
    if (v == null || v === true || v === false) return null;
    year = yearOf(year);
    if (isNum(v)) return isFinite(v) ? counted(Math.floor(v), v === Math.floor(v), year) : null;
    if (typeof v !== "string") return null;
    var s = clean(v), m;
    if (P_INT.test(s)) return s.length <= 8 ? counted(parseInt(s, 10), true, year) : null;
    if ((m = P_YM.exec(s) || P_YMD.exec(s))) return ym(m[1], parseInt(m[2], 10));
    if ((m = P_MY.exec(s))) return ym(m[2], parseInt(m[1], 10));
    if ((m = P_DMY.exec(s))) return ym(m[3], parseInt(m[dayfirst !== false ? 2 : 1], 10));
    if ((m = P_NAME_Y.exec(s))) return ym(m[2], named(m[1]));
    if ((m = P_Y_NAME.exec(s))) return ym(m[1], named(m[2]));
    if ((m = P_D_NAME_Y.exec(s))) return ym(m[3], named(m[2]));
    if ((m = P_NAME_D_Y.exec(s))) return ym(m[3], named(m[1]));      // "Jan 5, 2026" (step IN1)
    if ((m = P_NAME.exec(s)) && year !== null) return ym(year, named(m[1]));
    return null;
  }
  // the day a cell gives, beside its month (step IN2, decision 9785): a day's number as a spreadsheet counts it, its hour the part of a day after it;
  // null where the cell is a month alone, or no day there is (31 February). `month` above says what it is grouped by
  function dayOf(v, dayfirst) {
    var s, m, y, mo, d, h, x; if (isNum(v)) { if (!isFinite(v)) return null; s = String(Math.floor(v)); } else if (typeof v === "string") s = clean(v); else return null;
    if (P_INT.test(s)) { if (s.length === 8) { y = +s.slice(0, 4); mo = +s.slice(4, 6); d = +s.slice(6); } else return +s >= 20000 && +s <= 80000 ? +s : null; }
    else if ((m = P_YMD.exec(s))) { y = m[1]; mo = +m[2]; d = +m[3]; }
    else if ((m = P_DMY.exec(s))) { y = m[3]; mo = +m[dayfirst !== false ? 2 : 1]; d = +m[dayfirst !== false ? 1 : 2]; }
    else if ((m = P_D_NAME_Y.exec(s))) { y = m[3]; mo = named(m[2]); d = +m[1]; }
    else if ((m = P_NAME_D_Y.exec(s))) { y = m[3]; mo = named(m[1]); d = +m[2]; }
    else return null;
    if (!ym(y, mo)) return null; y = +y < 100 ? +y + 2000 : +y; x = new Date(Date.UTC(y, mo - 1, d)); if (x.getUTCMonth() !== mo - 1 || x.getUTCDate() !== d) return null;
    m = /[ T]([0-9]{1,2}):([0-9]{2})(?::([0-9]{2}))?(?:\.[0-9]+)? *([ap]m)?/i.exec(s); h = m ? +m[1] : 0; if (m && m[4]) h = h % 12 + (/p/i.test(m[4]) ? 12 : 0);
    return Math.round(x.getTime() / 86400000) + 25569 + (m && h < 24 && +m[2] < 60 && +(m[3] || 0) < 60 ? round((h * 3600 + m[2] * 60 + +(m[3] || 0)) / 86400, 5) : 0);
  }
  // what stands in a row for a date's day: the day; its words where they are neither a day nor a month ("soon", "-"); null: its month says all
  function slot(v, df) { var x = dayOf(v, df); return x === null && month(v, null, df) === null ? saysIn(v) || null : x; }
  // the same of a month that is words by itself (step HF4): a month written otherwise than the app writes one ("2026-03") keeps its words too
  function ownSlot(v, df) { var x = slot(v, df), w = typeof v === "string" ? clean(v) : "", m; if (x !== null || !w) return x; m = month(v, null, df); return m && I_MON3[parseInt(m.slice(5), 10) - 1] + " " + m.slice(0, 4) === w ? null : w; }
  // the sign a figure is typed with, by what stands about its digits, each such text read once: "cur USD", "pct", "" none
  var SIGNS_IN = {};
  function signIn(t) {
    if (PLAIN.test(t)) return ""; var r = t.replace(/[0-9.,' ()+\-\u2212\u00a0\u202f\u2009]/g, ""); if (!r || r.length > 6) return ""; if (!has(SIGNS_IN, r)) { var c = r === "%" ? "" : currencyOf(r); SIGNS_IN[r] = r === "%" ? "pct" : c ? "cur " + c : ""; } return SIGNS_IN[r];
  }
  // the currency one cell is written in, as its code, for telling two of them apart in one column (step RD1, F286): "$", "US$", "USD" and "USD$" are one, "C$", "CAD" and "5 $ CA" another; "" none
  // Only a sign or letters of the closed lists (CODES, SIGNED, DOLLARS) tell a currency: letters that are none of them ("5 k$", "3 M\u00a3", "5 $ mn") say how much, never what money
  var DOLLARS = { US: "USD", C: "CAD", CA: "CAD", A: "AUD", AU: "AUD", NZ: "NZD", HK: "HKD", S: "SGD", R: "BRL", MX: "MXN", NT: "TWD", CN: "CNY", JP: "JPY", UK: "GBP", GB: "GBP" };
  function coinOf(w) { w = w.toUpperCase(); return CODES.indexOf(w) >= 0 ? w : has(DOLLARS, w) ? DOLLARS[w] : /^[KMBT]./.test(w) ? coinOf(w.slice(1)) : ""; }
  function coinIn(t) { var k = signIn(t), m = /^cur /.test(k) ? /([A-Za-z]{1,3})[$\u00a3\u00a5]/.exec(t) || /[$\u00a3\u00a5] *([A-Za-z]{2,3})(?![A-Za-z])/.exec(t) : null; return !/^cur /.test(k) ? (/^[-+( ]*rs\b/i.test(t) ? "INR" : "") : (m && coinOf(m[1])) || k.slice(4); }
  function bare1(v) { var a = v.charCodeAt(0), z = v.charCodeAt(v.length - 1); return (a === 45 || a === 46 || (a >= 48 && a <= 57)) && z >= 48 && z <= 57; }      // it begins and ends with a figure's own marks: no sign on it, asked of every cell of a large column
  // the currencies of a column (`signs`: a workbook's cell by its number format, "cur USD 2") -> { n: how many cells have one, codes: each once }
  function coinsOf(vals, signs) {
    var by = {}, n = 0; vals.forEach(function (v, i) { var c = isNum(v) ? (signs && /^cur /.test(signs[i] || "") ? signs[i].split(" ")[1] : "") : typeof v === "string" && !bare1(v) ? coinIn(v) : ""; if (c) { by[c] = 1; n++; } }); return { n: n, codes: Object.keys(by) };
  }
  function coinWord(v, k) { if (!isNum(v)) return typeof v === "string" ? clean(v) || null : null; k = String(k || "").split(" "); return k[0] !== "cur" ? String(entire(v)) : signOf(k[1]) + (+k[2] > 0 ? v.toFixed(+k[2]) : String(entire(v))); }      // a figure of such a column as its cell says it, with its currency
  function coinSaid(l) { return l.slice(0, 4).map(function (c) { return signOf(c).trim(); }); }
  function unitIn(v) { return !!unitAt(v) || !!sizeIn(clean(v)); }      // written with a word after its digits ("8 h", "1.2k"): its cell keeps it
  function decs(t, eu) { var p = parts(String(t).replace(/%\s*$/, "")), s = p ? p[1] : "", st = style(s) || (eu ? "eu" : "en"), i = s.lastIndexOf(st === "eu" ? "," : "."); return i < 0 ? 0 : Math.min(6, s.length - i - 1); }      // the decimals it was typed with ("10.50": 2)
  // what a figure's cell says where the column's form does not say it: its words where it is no figure, its own sign where the column has two; else null
  function figSaid(v, k, c) {
    if (c.own && isNum(v)) return c.form && c.form.k !== "num" ? String(entire(v)) : null;      // a workbook's figure: its name is read off its sheet (`pgNamed`)
    if (c.own && typeof v === "string") { var x0 = figure(v, c.eu, c.unit); if (x0 === null && /%\s*$/.test(v)) x0 = number(v.replace(/%\s*$/, ""), c.eu); return ownFig(clean(v), x0 === null ? null : entire(x0), unitIn(v) || (c.fig > 1 && signIn(v)) ? { k: "cur" } : c.form); }
    if (typeof v === "string" ? !clean(v) : !isNum(v)) return null; if (isNum(v)) { k = k.split(" "); if (c.fig > 1 && k[0] === "pct") return String(+(v * 100).toPrecision(15)) + "%"; return c.fig < 2 || k[0] !== "cur" ? null : signOf(k[1]) + (+k[2] > 0 ? v.toFixed(+k[2]) : String(v)); }
    var x = figure(v, c.eu, c.unit); if (x === null && /%\s*$/.test(v)) x = number(v.replace(/%\s*$/, ""), c.eu); return x === null || unitIn(v) || (c.fig > 1 && signIn(v)) ? clean(v) : null;
  }
  // A column that is words by itself and was called a figure or the month (step HF4, decision 10055): one rule for its cells, asked by the reader of a file, by a Save (the same reader) and by Column kinds, so the kind set
  // back gives every word back whatever came between. `ownFig` what stays beside a figure: the cell's words wherever the figure does not write back as the same words ("007", "1e5", "10.50"), and where it is none; `write` how the
  // column writes a figure (a reader beside the page has none: there a column with a sign keeps every cell's words). `ownDays` the days of the month: `list` [[row, day, words]] -> { days: { day: its words }
  // | null, rows: { row: 1 } the cells whose words must stay in the row: a day written two ways, or more than 5,000 days written otherwise than the app writes one ("2 Mar 2026", `appDay`) }
  function ownFig(w, x, form, write) { return w === "" || (x !== null && (write ? write(x, form) : form && form.k !== "num" ? null : String(x)) === w) ? null : w; }
  function appDay(w) { var m = /^[1-9][0-9]? ([A-Z][a-z]{2}) [0-9]{4}(?: [0-9]{2}:[0-9]{2}(?::(?!00)[0-9]{2})?)?$/.exec(w); return !!m && I_MON3.indexOf(m[1]) >= 0 && !/ 00:00$/.test(w); }
  function ownDays(list) {
    var how = {}, two = {}, rows = {}, many = 0; list.forEach(function (q) { var id = String(q[1]); if (!has(how, id)) { how[id] = q[2]; if (!appDay(q[2])) many++; } else if (how[id] !== q[2]) two[id] = 1; });
    list.forEach(function (q) { if ((many > 5000 || two[String(q[1])]) && !appDay(q[2])) rows[q[0]] = 1; });
    Object.keys(how).forEach(function (id) { if (many > 5000 || two[id] || appDay(how[id])) delete how[id]; }); return { days: Object.keys(how).length ? how : null, rows: rows };
  }
  // ---- a workbook's cell in its own sheet (step HF4, decisions 10056 and 10057). `showsAs` what the cell shows, by its words there (`t`: "10.5", a per cent the reader reads as one already "25%") and its own number format `f` ("$10.50", "7:30"),
  // null where its words are all it shows. `faces(d, g)(k)` a record's column in its sheet, a cell a row: { word, form: its number format, name: what it shows, figure }, null where the sheet does not stand row by row beside the record;
  // `g` { rows, at, head, wr, nf }, the reader's `notes.grid` or a kept sheet (`kept0`)
  function showsAs(t, f) {
    var S = typeof PORTAL !== "undefined" && PORTAL.sources, x; if (!t) return null; if (/%$/.test(t)) return !PLAIN.test(t.slice(0, -1)) && number(t.slice(0, -1), false) === null ? null : t; if (!f || !/^(cur|dur|pct)$/.test(f.k)) return null;
    x = number(t, false); if (x === null || !PLAIN.test(t)) return null; return f.k === "pct" ? String(+(x * 100).toPrecision(15)) + "%" : S && S.figWords ? S.figWords(x, f) : null;
  }
  function kept0(d) { return Array.isArray(d.typed) && d.typed.length > 1 && typeof PORTAL !== "undefined" && PORTAL.sources && PORTAL.sources.headAt ? { rows: d.typed, at: d.sheet && d.sheet.at, mg: d.sheet && d.sheet.mg, head: PORTAL.sources.headAt(d), wr: d.sheet && d.sheet.wr, nf: d.sheet && d.sheet.nf } : null; }
  function faces(d, g) {
    var S = typeof PORTAL !== "undefined" && PORTAL.sources, ln, H; if (!S || !g || !(g.head >= 0) || !Array.isArray(d.rows)) return function () { return null; };
    // (its rows one to one under its headings need no search, as on the source's page: PORTAL.sheetface)
    ln = g.head === 0 && g.rows.length - 1 === d.rows.length && !d.counted ? { at: null } : linesOf((d.source && d.source.file) || "Typed figures.csv", g.rows, d.counted === 1, g.head, { typed: g.rows, sheet: g.mg ? g : null, source: Object.assign({ adds: (d.source || {}).adds, again: (d.source || {}).again, rows: d.rows.length }, (d.source || {}).table ? { table: d.source.table, under: d.source.under } : null) }); if (ln.at && (ln.across || ln.at.length !== d.rows.length)) return function () { return null; }; H = S.labelled(g.rows[g.head]);
    return function (k) {
      var c = H.indexOf(d.labels[k]), own = new Map(), wr = null; if (c < 0) return null; (g.nf || []).forEach(function (q) { if (q[1] === c) own.set(q[0], q[2] || null); }); (g.wr || []).forEach(function (q) { if (q[0] === c) wr = (q[1] && q[1].nf) || null; });
      var under = null, inv = null, names = (d.sums || []).indexOf(k) < 0, line = function (i) { return ln.at ? ln.at[i] : i + 1; }; coveredIn(g.rows, g.at || null, g.mg, function (l, j, l0) { if (j !== c || l0 <= g.head) return; if (ln.at && !inv) { inv = new Map(); ln.at.forEach(function (x, i) { inv.set(x, i); }); } var a = ln.at ? inv.get(l) : l - 1, b = ln.at ? inv.get(l0) : l0 - 1; if (a !== undefined && b !== undefined) (under = under || new Map()).set(a, b); });      // the rows under a merged cell of this column, and the row it is written in (step FF2): a name stands on each of them
      var up = function (i) { return names && under && under.has(i) ? under.get(i) : i; }, seen = new Map(), word = function (i) { var t = (g.rows[line(up(i))] || [])[c], w; if (t == null || t === "") return ""; if (PLAIN.test(t)) return String(t); w = seen.get(t); if (w === undefined) seen.set(t, w = clean(String(t))); return w; };
      var F = { c: c, wr: wr, line: line, under: under, word: word, form: function (i) { var r = line(up(i)); if (g.at) r = g.at[r]; return own.size && own.has(r) ? own.get(r) : wr; },
        name: function (i) { return showsAs(word(i), F.form(i)); }, figure: function (i) { var t = word(i); return PLAIN.test(t) ? number(t, false) : null; },
        called: function (i) { var N = PORTAL.names; return N ? N.show(word(i), F.form(i)) : null; } }; return F;      // its name where it is used as one ("$1,234.50"; step KN1)
    };
  }
  // a record kept with its sheet (step FF2): `pgUnder(d, key)` which of its rows stand under a merged cell of that column (null: none), for a formula, which reads such a cell as empty; `pgOver(d, fn)` the lines of its kept words
  // that do in its columns of names and days, fn(the line, the column, the line the word is written in), for a table that shows them without their merges
  function pgUnder(d, key) { var g = d && d.sheet && d.sheet.mg ? kept0(d) : null, F = g ? faces(d, g)(key) : null; return F ? F.under : null; }
  function pgOver(d, fn) {
    var g = d && d.sheet && d.sheet.mg ? kept0(d) : null, H; if (!g) return; H = PORTAL.sources.labelled(g.rows[g.head] || []).map(function (t) { var k = (d.cols || []).filter(function (x) { return d.labels[x] === t; })[0]; return !!k && (d.sums || []).indexOf(k) < 0; });
    coveredIn(g.rows, g.at || null, g.mg, function (l, c, l0) { if (l0 > g.head && H[c]) fn(l, c, l0); });
  }
  // the words kept beside a workbook's figures (a column that is words by itself, one of two signs), read off its sheet as its reading comes back: what each cell shows, wherever the column's form would write it otherwise. And the names
  // of a grouping, where its column goes that way (`pgFaced`, step KN1). -> the record
  function pgNamed(d, g) {
    var N = typeof PORTAL !== "undefined" && PORTAL.names; if (d && N && d.dims && Array.isArray(d.rows)) pgFaced(d, g, N);
    if (!d || !g || !d.said || !Array.isArray(d.rows) || !Array.isArray(g.rows)) return d; var S = typeof PORTAL !== "undefined" && PORTAL.sources, all = null, R = d.rows, put = function (i, j, v) { if (R === d.rows) R = d.rows.slice(); if (R[i] === d.rows[i]) R[i] = R[i].slice(); R[i][j] = v; }; if (!S) return d;
    var H = S.labelled(g.rows[g.head] || []), signed = function (q) { return !!q && /^(cur|dur|pct)$/.test(q.k); }, of = function (k) {
      var c = H.indexOf(d.labels[k]); if (c < 0) return null; if (!(g.wr || []).some(function (q) { return q[0] === c && signed(q[1] && q[1].nf); }) && !(g.nf || []).some(function (q) { return q[1] === c && signed(q[2]); }) && !g.rows.some(function (r) { return /%\s*$/.test(r[c]); })) return null;
      all = all || faces(d, g); return all(k); };
    (d.said || []).forEach(function (k, j) {
      if ((d.sums || []).indexOf(k) < 0) return; var F = of(k), at = d.cols.indexOf(k), tl = d.cols.length + j, own = !!((d.was || {})[k] || {}).words, f = (d.forms || {})[k] || null; if (!F) return;
      d.rows.forEach(function (r, i) { var v = r[at], w; if (typeof v !== "number" || (r[tl] == null && !own)) return; w = F.name(i); if (w === null && F.figure(i) !== null) w = F.word(i); if (w === null) return; w = ownFig(w, v, f, S.figWords); if (w !== r[tl]) put(i, tl, w); });
    });
    d.rows = R; return d;
  }
  // Which way a grouping's names go (step KN1, decisions 10090 and 10096; the rule: templates/names.js). The reader names a workbook's cell by its bare figure (0.25, 10.5); `face` of the record says of a column whether its
  // workbook's cells are named as the sheet shows them (1: 25%, $10.50) or stay named so (0, the older way; 2, a list's own plain figures stood there first, in a source made from now on: a workbook's come in as plainly, one name an amount; 3, a list's plain figures stood there and no workbook's came yet: 2 as one comes); under "~" and its key what the column keeps of its names (`faceKept`). A column goes the older way that holds such a name already, or may have: of a source from before there was a
  // `face` (every reading carries one since) any but a list's that has figures written with their sign alone; the others take the sheet's look as the first figures of a workbook come in as names. Once written it stays, also while a file does not bring the column
  function bookOf(d) { var s = d.source || {}; return !!(s.whole || s.sheet) || /\.xls[xm]$/i.test(s.file || ""); }
  function faceWay(d, k) { var f = d.face, l = (d.dims || {})[k]; return f && has(f, k) ? f[k] : !f && Array.isArray(l) && (bookOf(d) || plainIn(l) || !l.some(function (t) { return SIGNLIKE.test(t); })) ? 0 : undefined; }
  function plainIn(l) { return Array.isArray(l) && l.some(function (t) { return PLAIN.test(t); }); }
  var SIGNLIKE = /^-?(?:[^\d\s.,:%-]{1,4} ?[\d.][\d,.]*|[\d.][\d,.]*%|\d+:\d\d(?::\d\d)?)$/;      // a figure written with its sign, as a list writes one: $10.50, 25%, 7:30
  function faceWays(d) { var f = Object.assign({}, d.face); Object.keys(d.dims || {}).forEach(function (k) { var w = faceWay(d, k); if (w !== undefined) f[k] = w; if (w === 1 && !f["~" + k] && typeof PORTAL !== "undefined" && PORTAL.names && (w = PORTAL.names.look(d.dims[k]))) f["~" + k] = w; }); return f; }      // (a column without its look: read off the names that stand)
  function faceSet(d, f, on) { var g = {}; Object.keys(f).forEach(function (k) { var c = k.replace(/^~/, ""); if (f[k] != null && ((d.dims || {})[c] || (d.lost || {})[c]) && (c === k || f[c] === 1 || f[c] === 2)) g[k] = f[k]; }); if (on || Object.keys(g).length) d.face = g; else delete d.face; }
  // The one place where names come into a source (step KN1, decision 10099): another file's rows (`pgAlign`: Replace, Add, a watched folder, a drive, Refresh) and the same sheet read once more (`shown0`: a Save, a copy as a sheet, worked out
  // again). `l` the names that come into the column `k` of `old` -> each one's own (PORTAL.names.one), null where the column does not go so. `faceKept` what the column keeps of its names then (PORTAL.names.kept), written into `F`, the
  // ways of the record: `old` the record before, `now` the names that stand; a list's column of a source from before that holds a plain figure from now on goes the older way; `now` null: another reading of its sheet is counted (`pgTurn`), so each of its amounts is remembered as it was called
  function pgCalled(F, k, l, stood, how) { var N = typeof PORTAL !== "undefined" && PORTAL.names; return N && (F[k] === 1 || F[k] === 2) && Array.isArray(l) ? N.one(l, stood || [], how === "again" && F[k] === 2 ? "typed" : how, F["~" + k]) : null; }
  function faceKept(F, k, old, now) {
    var N = typeof PORTAL !== "undefined" && PORTAL.names, stood = (old.dims || {})[k]; if (!N) return; if (F[k] === undefined && !old.face && plainIn(now)) F[k] = 0; if (F[k] === undefined && plainIn(stood) && !plainIn(now)) F[k] = 3;
    if (F[k] === 1 || F[k] === 2 || (F[k] !== 0 && now === null)) { var M = N.kept(stood, now, F["~" + k], F[k] === 1 ? N.look((stood || []).concat(now || [])) : null, F[k] === 2); if (M) F["~" + k] = M; else delete F["~" + k]; }
  }
  // a reading's names (or a sheet's, read again) as the sheet shows them, in every column that does not go the older way; what the reader called them stays beside the reading (`asRead`, never kept) for the source that does
  function pgFaced(d, g, N) {
    var S = PORTAL.sources, all = null, R = d.rows, H = S && g && Array.isArray(g.rows) ? S.labelled(g.rows[g.head] || []) : null, face = Object.assign({}, d.face), dims = null, was = d.was, signed = function (q) { return !!q && /^(cur|dur|pct)$/.test(q.k); };
    if (!H) { faceSet(d, face, true); return d; }
    Object.keys(d.dims).forEach(function (k) {
      var old = d.dims[k], at = d.cols.indexOf(k), c = H.indexOf(d.labels[k]), F, by, to, any = false, hrs = false, names, ix, of, least = 9, th, at1; if (face[k] === 0 || face[k] === 2 || face[k] === 3 || !Array.isArray(old) || at < 0 || c < 0 || !old.some(function (t) { return PLAIN.test(t); })) return;
      if (!(g.wr || []).some(function (q) { return q[0] === c && signed(q[1] && q[1].nf); }) && !(g.nf || []).some(function (q) { return q[1] === c && signed(q[2]); }) && !g.rows.some(function (r) { return typeof r[c] === "string" && r[c].charCodeAt(r[c].length - 1) === 37; })) return;
      all = all || faces(d, g); F = all(k); if (!F) return; by = new Map();      // a cell a row, each way a figure is written worked out once
      to = R.map(function (r, i) {
        var t = old[r[at]], f, id, n; if (!PLAIN.test(t)) return t; f = F.form(i); id = F.word(i) + "|" + (f ? f.k + (f.cur || "") + (f.d == null ? "" : f.d) + (f.p || "") + (f.th === 0 ? "-" : "") : ""); n = by.get(id);
        if (n === undefined) { n = F.called(i); if (n !== null && (!N.sign(n) || Math.abs(N.fig(n) - +t) > 1e-9 * Math.max(1, Math.abs(+t)))) n = null; by.set(id, n); } if (n === null) return t; any = true; if (N.sign(n) === ":") hrs = true; else if (f && f.k === "cur") { least = Math.min(least, f.d == null ? 2 : f.d); if (f.th === 0) th = 0; } return n; });
      if (!any) return; face[k] = 1; names = []; ix = new Map(); of = new Map(); to.forEach(function (n) { if (!of.has(n)) { of.set(n, of.size); names.push(n); } }); pgOne(names, N.one(names, []), of, ix); at1 = of; names = Array.from(ix.keys()); if (!face["~" + k]) { of = N.look(names, least < 9 ? least : null, th); if (of) face["~" + k] = of; }
      if (hrs && !((d.was || {})[k] || {}).form) { d.was = Object.assign({}, d.was); d.was[k] = Object.assign({ form: { k: "dur" } }, d.was[k]); }      // read back as hours where the sheet is not kept beside the record
      if (R === d.rows) R = d.rows.slice(); to.forEach(function (n, i) { var v = ix.get(at1.get(n)); if (R[i][at] === v) return; if (R[i] === d.rows[i]) R[i] = R[i].slice(); R[i][at] = v; }); (dims = dims || Object.assign({}, d.dims))[k] = names;
    });
    if (dims) { Object.defineProperty(d, "asRead", { value: { dims: d.dims, rows: d.rows, was: was }, enumerable: false, configurable: true }); d.dims = dims; d.rows = R; } faceSet(d, face, true); return d;
  }
  // each name of `list` put to its own (`one`, as long): `of` from a name to the one that stands, `ix` their places
  function pgOne(list, one, of, ix) { list.forEach(function (n, i) { if (!ix.has(one[i])) ix.set(one[i], ix.size); of.set(n, one[i]); }); }
  // a sheet read again as it is kept (a Save, a copy, the line of its names changed): `old` the record it was. A figure whose cell alone was given another form keeps the name it has
  function shown0(d, rows, head, sheet, old) {
    var s = sheet || {}, N = typeof PORTAL !== "undefined" && PORTAL.names, f0 = d.face, f1 = Object.assign({}, f0), held = []; if (old && d.dims) Object.keys(d.dims).forEach(function (k) { if (!has(f1, k) && plainIn((old.dims || {})[k])) { f1[k] = 3; held.push(k); } });
    if (held.length) d.face = f1;      // (a typed column of plain figures given a form alone keeps its names)
    pgNamed(d, { rows: rows, at: s.at, mg: s.mg, head: head, wr: s.wr, nf: s.nf }); if (held.length) { held.forEach(function (k) { delete d.face[k]; }); if (!f0 && !Object.keys(d.face).length) delete d.face; } if (!N || !old || !d.face) return d;
    var F = Object.assign({}, d.face); Object.keys(d.dims).forEach(function (k) {
      var l = d.dims[k], at = d.cols.indexOf(k), one = pgCalled(F, k, l, (old.dims || {})[k], "again"), ix, of; if (!one || one.every(function (t, i) { return t === l[i]; })) return;
      ix = new Map(); of = new Map(); pgOne(l, one, of, ix); var to = l.map(function (t) { return ix.get(of.get(t)); }); d.rows = d.rows.map(function (r) { if (r[at] == null || to[r[at]] === r[at]) return r; r = r.slice(); r[at] = to[r[at]]; return r; }); d.dims = Object.assign({}, d.dims); d.dims[k] = Array.from(ix.keys());
    }); Object.keys(Object.assign({}, old.dims, d.dims)).forEach(function (k) { faceKept(F, k, old, d.dims[k]); }); faceSet(d, F, true); return d;
  }
  // the names of the columns of a kept record that are read so, for the reader of a newer file (`map.bides`); a Save hands the record itself
  // what a source's columns are, by their headings in small letters (step RD1): "month", "sum", "avg", "days", a second date, or "word", a grouping by its own words with no day among them. A newer file is told it with `bides`, whose last entry it is, so every
  // way a file comes in tells it alike
  // ---- a column of figures averaged by an act on its form (step R-Total-2, decision 10235): made a per cent as a whole, it is averaged as long as that stands. The record holds the act alone, by the column's key, in its
  // look: `per` { key: 1 the act stands, 2 its kind among `kinds` was written down by Add and chosen by nobody, 3 both }. `avg` is what every reader of the record asks: what the reader or a person says, and these beside it.
  //   pgBare(d)    the record as it is without the act: every reading (a Save, a newer file, rows added) is made on this one, so the act is in no choice, no `kinds` and no `waits`, and nothing of it is left once it is taken off
  //   pgNoted(d)   the act laid on again, on the record itself, once it is read; it yields to a kind a person chose for the heading its column comes back under, and to a column averaged by itself
  function pgPer(d) { var p = d && d.look && d.look.per; return p && typeof p === "object" ? p : {}; }
  function pgBare(d) {
    var p = pgPer(d), av = (d && d.avg) || [], l = av.filter(function (k) { return !(has(p, k) && p[k] & 1); }), o; if (l.length === av.length) return d;
    o = Object.assign({}, d); if (l.length) o.avg = l; else delete o.avg; return o;
  }
  function pgNoted(d) { var p = pgPer(d), av = d.avg || [], is = function (k) { return has(p, k) && p[k] & 1; }, on = function (k) { return is(k) && av.indexOf(k) < 0 && !(has(d.kinds || {}, d.labels[k]) && !(p[k] & 2)); }, P1;
    if (d.sums.some(function (k) { return is(k) && !on(k); })) { P1 = Object.assign({}, p); d.sums.forEach(function (k) { if (is(k) && !on(k)) { if (p[k] & 2) P1[k] = 2; else delete P1[k]; } }); d.look = Object.assign({}, d.look, { per: P1 }); if (!Object.keys(P1).length) delete d.look.per; if (!Object.keys(d.look).length) delete d.look; }
    if (d.sums.some(on)) d.avg = d.sums.filter(function (k) { return on(k) || av.indexOf(k) >= 0; }); return d; }
  function pgStood(d) { d = pgBare(d); var o = {}; ((d && d.cols) || []).forEach(function (k) { var h = String((d.moved || {})[k] || (d.labels || {})[k] || "").toLowerCase(); if (!h) return; if (k === "month") o[h] = "month"; else if ((d.sums || []).indexOf(k) >= 0) o[h] = (d.avg || []).indexOf(k) >= 0 ? "avg" : "sum"; else o[h] = (d.said || []).indexOf(k) < 0 || (d.told || []).indexOf(k) >= 0 ? "word" : "days"; }); return o; }
  function byFile(A, w) { return Object.keys(A || {}).filter(function (o) { return pgLow(A[o]) === w && !has(A, w); })[0] || w; }
  // of the names a source has and those its file gave them, the ones a sheet's tables have more of
  function nearer(L, now, file) { var n = function (l) { return L.reduce(function (a, x) { return Math.max(a, x.names.filter(function (w) { return l.indexOf(w) >= 0; }).length); }, 0); }; return file && n(file) > n(now) ? file : now; }
  // ---- which table is which (step R-Read-1, decision 10204, the review 8122160842): a table is a place on the sheet first, its names second, and one place is never two tables. Everything that has to know it asks here: a Save, a table
  // pressed, a newer file, and what was put aside of a reading.
  //   tablesKnown(d)      what the source knows: { l: [{ id, names: its headings now, file: as its file gave them, spot: [its line of names, first column, last column] in its file, line }], own: the one that is to be counted (pressed, or proved),
  //                       cur: the one that is, held: a person pressed `own` and it is one of `knew` }. `id`: its place in `source.tables`, or -2, -3 ... in `d.knew`, the tables that are not on this sheet: { names, file, spot, own: 1 the one pressed, here: 1 the file is this one alone }
  //   tablesMet(K, L, own)  of a file: for each of the tables `L` ({ names, spot }) the `id` of the one it is, null where it is a new one. The names say it (half of them, those the file gave before those typed since); tables of the
  //                       same headings are told apart by their places: as many as were known are the same ones in their order, whatever was put in over them; are there fewer, the one that is counted comes first, else each takes the nearest
  //   tablesNow(T, R, C)  the tables of a sheet that is saved, each where it stands now: `R`, `C` where a row and a column of the kept sheet went, -1 taken out. `keys` lie by the columns as they stand now, "" one that was put in
  //   tablesHeld(t, od, TB)  at a Save: each of them at its place, whatever is typed there now (`TB` what the reader finds by itself, whose bounds are taken where it finds the same)
  function tablesKnown(d) {
    var S = (d || {}).source || {}, T = S.tables || {}, out = { l: [], own: null, cur: T.list && T.at >= 0 ? T.at : null, held: false };
    (T.list || []).forEach(function (x, i) { out.l.push({ id: i, names: x.keys, file: x.keys.map(function (w) { return pgFile(x, w); }), spot: x.spot || (x.box ? [x.box[4], x.box[2], x.box[3]] : null), line: x.line }); }); out.own = out.cur;
    ((d || {}).knew || []).forEach(function (x, i) { out.l.push({ id: -2 - i, names: x.names, file: x.file || x.names, spot: x.spot, line: x.line }); if (x.own) { out.own = -2 - i; out.held = true; } if (x.here) out.cur = -2 - i; }); if (out.own === null) out.own = out.cur; return out;
  }
  function tablesMet(K, L, own) {
    var out = L.map(function () { return null; }), free = K.slice(), many = function (l, n) { return l.filter(function (w) { return w && n.indexOf(w) >= 0; }).length; };
    var say = function (k, x) { return [k.names, k.file].reduce(function (m, l, f) { var n = many(l, x.names); return !n || n * 2 < Math.min(l.length, x.names.length) ? m : Math.max(m, (n * 2 + f) * 1000 - Math.min(999, l.length + x.names.length - 2 * n)); }, 0); };
    var S = free.map(function (k) { return L.map(function (x) { return say(k, x); }); }), first = function (a, b) { a = a || [0, 0, 0]; b = b || [0, 0, 0]; return a[2] < b[1] || b[2] < a[1] ? a[1] - b[1] : a[0] - b[0]; }, far = function (a, b) { return a && b ? Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) : 1e9; };
    for (;;) {
      var top = 0, has1 = null, l, g; free.forEach(function (k, i) { if (k) S[i].forEach(function (n, j) { if (out[j] === null && n > top) { top = n; has1 = i; } }); }); if (has1 === null) break;
      var of = function (i) { return L.map(function (x, j) { return j; }).filter(function (j) { return out[j] === null && S[i][j] === top; }); }; l = of(has1); g = free.map(function (k, i) { return i; }).filter(function (i) { return free[i] && String(of(i)) === String(l); });
      var put = function (i, j) { out[j] = K[i].id; free[i] = null; }, near = function (i, js) { return js.slice().sort(function (a, b) { return far(K[i].spot, L[a].spot) - far(K[i].spot, L[b].spot); })[0]; };
      if (g.length > l.length) { g.sort(function (a, b) { return (K[b].id === own ? 1 : 0) - (K[a].id === own ? 1 : 0) || Math.min.apply(null, l.map(function (j) { return far(K[a].spot, L[j].spot); })) - Math.min.apply(null, l.map(function (j) { return far(K[b].spot, L[j].spot); })); }); g = g.slice(0, l.length); }
      if (g.length === l.length) { g.sort(function (a, b) { return first(K[a].spot, K[b].spot); }); l.sort(function (a, b) { return first(L[a].spot, L[b].spot); }); g.forEach(function (i, n) { put(i, l[n]); }); }
      else g.forEach(function (i) { var j = near(i, l); l.splice(l.indexOf(j), 1); put(i, j); });
    }
    // one table that holds every heading of the one that is counted and those of another beside them (the empty column between was left out) is the counted one's
    if (own !== null && own !== undefined && out.indexOf(own) < 0) K.filter(function (k) { return k.id === own; }).forEach(function (k) { L.some(function (x, j) { return [k.file, k.names].some(function (l) { var o = K.filter(function (q) { return q.id === out[j]; })[0]; return o && l.length > 0 && many(l, x.names) === l.length && l.some(function (w) { return o.names.indexOf(w) < 0 && o.file.indexOf(w) < 0; }) && (out[j] = own) !== null; }); }); }); return out;
  }
  function tablesNow(T, R, C) {
    return !T || !T.list ? T : Object.assign({}, T, { list: T.list.map(function (x) {
      var b = x.box, h, c, to = [], lo = Infinity, hi = -1, y; if (!b) return x; h = R(b[4]); for (c = b[2]; c <= b[3]; c++) { var n = C(c); if (n >= 0) { to.push([n, x.keys[c - b[2]]]); lo = Math.min(lo, n); hi = Math.max(hi, n); } } y = Object.assign({}, x, { spot: x.spot || [b[4], b[2], b[3]] }); if (h < 0 || hi < 0) { delete y.box; return y; }
      y.keys = []; for (c = lo; c <= hi; c++) y.keys.push(""); to.forEach(function (q) { y.keys[q[0] - lo] = q[1]; }); var up = R(b[0]), z = b[1]; while (z > b[4] && R(z) < 0) z--; y.box = [up < 0 || up > h ? h : up, Math.max(h, R(z)), lo, hi, h];
      if (x.odd) y.odd = x.odd.map(function (q) { var r = R(q[0]), k = q[1], c9; if (k.charAt(0) === "^" && k.length > 1) { c9 = C(+k.slice(1) + b[2]); k = c9 < 0 ? k : "^" + (c9 - lo); } return [r < 0 ? q[0] : r, k].concat(q.slice(2)); }); return y;
    }) });
  }
  function tablesHeld(t, od, TB) {
    var T = (od.source || {}).tables, ix, W = 0, K, some = function (r, c) { return r && c < r.length && text(r[c]) !== null; }; if (!T || !T.list) return TB; if (t.no) { ix = new Map(); t.no.forEach(function (n, i) { ix.set(n, i); }); } t.forEach(function (r) { if (r && r.length > W) W = r.length; });
    K = T.list.map(function (x, id) { var b = x.box, h = b ? (ix ? ix.get(b[4]) : b[4]) : undefined, up, c, on = false; if (h === undefined || h >= t.length) return null; for (c = b[2]; c <= b[3] && !on; c++) on = some(t[h], c); up = ix ? ix.get(b[0]) : b[0]; return on ? { id: id, h: h, r0: up === undefined || up > h ? h : up, r1: t.length - 1, c0: b[2], c1: b[3] } : null; }).filter(Boolean);
    var over = function (a, b) { return a.c0 <= b.c1 && b.c0 <= a.c1; }, meets = function (a, b) { return over(a, b) && a.r0 <= b.r1 && b.r0 <= a.r1; }, row = function (b) { var l = [], c; for (c = b.c0; c <= b.c1; c++) if (some(t[b.h], c)) l.push(pgLow(text(t[b.h][c]))); return l; };
    K.forEach(function (a) { K.forEach(function (b) { if (b !== a && b.h > a.h && over(a, b)) a.r1 = Math.min(a.r1, Math.max(a.h, b.r0 - 1)); }); });
    K = K.filter(function (a) { if (a.id !== T.at) return true; for (var i = a.h + 1; i <= a.r1; i++) for (var c = a.c0; c <= a.c1; c++) if (some(t[i], c)) return true; return false; });      // (a line of names with nothing under it cannot be counted)
    var kept = (od.apart || []).some(function (e) { return !e.whole && e.on[0][0] >= 0; }) || T.at >= 0, fresh = TB ? TB.list : [], used = [], all = true, find = function (a) { return fresh.filter(function (f) { return f.h === a.h && f.c0 === a.c0 && f.c1 >= a.c1 && !K.some(function (b) { return b !== a && b.h >= f.r0 && b.h <= f.r1 && b.c0 >= f.c0 && b.c0 <= f.c1; }); })[0]; };
    if (!kept || !K.length) { if (TB) TB.from = fresh.map(function (f) { var a = K.filter(function (k) { return k.h === f.h && k.c0 === f.c0; })[0]; return a ? a.id : null; }); return TB; }
    K.forEach(function (a) { var f = find(a); if (f) { used.push(f); a.f = f; } else all = false; });
    if (all && fresh.length === K.length) { TB.from = fresh.map(function (f) { return K.filter(function (a) { return a.f === f; })[0].id; }); return TB; }
    K.forEach(function (a) {
      if (a.f) return; var z = W - 1, i, on; K.forEach(function (b) { if (b !== a && b.c0 > a.c1 && b.r0 <= a.r1 && a.r0 <= b.r1) z = Math.min(z, b.c0 - 1); }); for (on = false; z > a.c1 && !on;) { for (i = a.r0; i <= a.r1 && !on; i++) on = some(t[i], z); if (!on) z--; } a.c1 = z;
    });
    var list = K.map(function (a) { return Object.assign(a.f || { r0: a.r0, r1: a.r1, c0: a.c0, c1: a.c1, h: a.h, names: row(a), n: 1 }, { id9: a.id }); }); fresh.forEach(function (f) { if (used.indexOf(f) < 0 && !list.some(function (b) { return meets(b, f); })) list.push(f); });
    if (list.length < 2) return TB; return { sure: all && TB ? TB.sure : true, list: list, from: list.map(function (b) { var n = b.id9; delete b.id9; return n === undefined ? null : n; }) };
  }
  // (a table whose headings were typed anew is known by the names its file gives as well, `file`, the tables beside it too)
  function tableTold(d) {
    var S = (d || {}).source || {}, t = S.table, L = (S.tables || {}).list || [], A = (d || {}).alias || {}, x = L[(S.tables || {}).at], f, b; if (!t || !t.names) return t;
    f = t.names.map(function (w) { return x && x.file && has(x.file, w) ? x.file[w] : byFile(A, w); });
    b = L.filter(function (y) { return y !== x && y.file; }).map(function (y) { return y.keys.map(function (w) { return pgFile(y, w); }); }); if (b.length) t = Object.assign({}, t, { beside: (t.beside || []).concat(b) });
    return f.some(function (w, i) { return w !== t.names[i]; }) ? Object.assign({}, t, { file: f }) : t;
  }
  function pgBides(d, bare) { var O = bare ? [] : pgOthers(d); return bidesOf(d).concat([{ again: !!((d || {}).source || {}).again, table: tableTold(d), known: tablesKnown(d), stood: pgStood(d), waits: (d || {}).waits, alias: (d || {}).alias, sheet: String(((d || {}).source || {}).sheet || ""), heads: ((d || {}).cols || []).map(function (k) { return String(((d || {}).labels || {})[k] || ""); }) }].map(function (x) { return O.length ? Object.assign(x, { others: O, kinds: d.kinds }) : x; })); }      // what a newer file is told of its source, and a kept sheet of the reading that is counted again
  function readOnce(map) { return ((map && map.bides) || []).some(function (t) { return t && t.stood && !t.sheet; }); }      // whether a newer file is met by a source with no table's name: its page was read as one
  // what of a file stays out of the source in hand (step RD1, rule 10), for every place that says it: `all` what the job `sheets` gave, `got` the one taken -> [{ k: "note", line, t } | { k: "notes", n, line: the first, t: the first three } | { k: "beside", names } | { k: "table", of ("sheet": it stands on the same sheet), name, rows }]
  function leftOut(all, got) {
    var n = (got && got.notes) || {}, u = n.out && !n.out.counted && n.out.under, l = !u ? [] : u.n > u.lines.length ? [{ k: "notes", n: u.n, line: u.lines[0][0], t: u.lines.map(function (x) { return x[1]; }) }] : u.lines.map(function (x) { return { k: "note", line: x[0], t: x[1] }; }), pg = n.out && !n.out.counted && n.pages, v = (n.inside || []).concat(n.values || []); if (pg) l = (pg.n > pg.lines.length ? [{ k: "notes", n: pg.n, line: pg.lines[0], again: pg.n }] : pg.lines.map(function (x) { return { k: "note", line: x, again: pg.n }; })).concat(l); if (v.length) l.push({ k: "beside", names: v });
    (all || []).forEach(function (o) { if (o !== got && o.of && o.data) l.push({ k: "table", of: o.of, name: o.sheet, rows: o.data.rows.length }); });
    if (n.tables && n.tables.at >= 0) n.tables.list.forEach(function (x, i) { if (i !== n.tables.at) l.push({ k: "table", of: "sheet", name: x.names.slice(0, 8).join(", "), rows: x.rows }); }); return l;      // the other tables of its own sheet, which no chart counts (step R-Read-1)
  }
  function bidesOf(d) { var w = (d && d.was) || {}; return Object.keys(w).filter(function (k) { return w[k] && w[k].words && has(d.labels || {}, k); }).map(function (k) { return pgLow((d.moved || {})[k] || d.labels[k]); }); }
  function signOf(code) { for (var i = 0; i < SIGNED.length; i++) if (SIGNED[i][1] === code) return SIGNED[i][0]; return code + " "; }
  function toldIn(v) { if (typeof v !== "string") return null; var t = clean(v); return t && (t.length > 120 || text(v) === null) ? t : null; }
  function named0(t) { return t === "Not given" ? t + "\u200b" : t; }      // those very words typed in a cell: a name of their own beside the empty one (PORTAL.filters.TYPED; `clean` takes the mark off again)
  function dayIn(x) { return typeof x === "string" || (x !== null && x !== undefined && (x !== Math.floor(x) || new Date((x - 25569) * 86400000).getUTCDate() !== 1)); }      // says more than its month does
  var NO = ["false", "0", "no", "n", "f", "non", "nein"];
  function flag(v) {                                                 // a yes/no cell: a line counts unless it says no
    if (v == null) return true;
    if (v === true || v === false) return v;
    if (isNum(v)) return v !== 0;
    return typeof v !== "string" || NO.indexOf(clean(v).toLowerCase()) < 0;
  }
  // ================================================================ the chargeback export (engine/ingest/chargeback.py)
  var FIELDS = [
    ["period", "the month", ["month", "year month", "month year", "posting period", "fiscal period", "calendar month", "date", "posting date"]],
    ["year", "the year", ["fiscal year", "calendar year", "yr"]],
    ["amount_base", "the amount", ["cb in eur", "cb eur", "chargeback in eur", "chargeback eur", "cb amount", "amount", "amount eur", "amount base eur", "base amount", "amount in base currency", "cost", "total cost", "total amount", "chargeback amount", "charge", "value"]],
    ["total_hours", "the hours", ["hours", "hrs", "hours worked", "effort", "effort hours"]],
    ["chargeback", "whether the line is charged back", ["is chargeback", "chargeable", "billable"]],
    ["resource_ref_pid", "the person's ID", ["resource id", "person id", "employee id", "emp id", "sesa", "sesa id", "pid", "{personId}"]],
    ["resource_pid", "the person's name", ["resource", "resource name", "person", "person name", "employee", "employee name", "name"]],
    ["competence_center", "the {coe}", ["competence centre", "coe", "coe bp", "center of excellence", "centre of excellence", "{coe}"]],
    ["resource_type", "internal or external (the resource)", ["e type", "type"]],
    ["employee_type", "internal or external (the employee)", ["employment type"]],
    ["location", "the location", ["site", "city", "office"]],
    ["country", "the country", []],
    ["management_scope_3", "the function", ["managerial scope 3", "management scope", "managerial scope", "scope 3", "function", "business function"]],
    ["project_name", "the project", ["project", "project title"]],
    ["work_id", "the project's ID", ["work id", "project id", "eole id", "wbs", "wbs element", "{workId}", "{projectId}"]],
    ["work_type", "the type of work", ["type of work", "activity type"]],
    ["charged_cost_center", "the cost centre", ["fpc/costcenter", "fpc cost center", "fpc cost centre", "charged cost centre", "cost center", "cost centre", "charged cc"]],      // "FPC/CostCenter" is who is charged; "Cost Center" is where the person belongs
    ["vendor", "the vendor", ["vendor name", "supplier", "supplier name", "partner"]],
    ["resource_manager_pid", "the manager", ["resource manager", "manager", "manager name", "line manager"]],
    ["finance_controller_pid", "the finance controller", ["finance controller", "business finance controller", "controller", "finance controller name", "fc"]]
  ];
  var NEED = ["period", "amount_base"], OPTIONAL = ["year", "work_type", "work_id"];
  var TEXTS = ["resource_ref_pid", "resource_pid", "competence_center", "resource_type", "employee_type", "location", "country",
    "management_scope_3", "project_name", "work_id", "work_type", "charged_cost_center", "vendor", "resource_manager_pid", "finance_controller_pid"];
  function load(name, kind, tables, doc) {                           // -> [meta, rows, notes]
    var h = findHeader(tables, FIELDS, NEED), col = h[2], header = h[3], body = tables[h[0]].slice(h[1] + 1);
    function get(r, f) { return f in col && col[f] < r.length && r[col[f]] !== undefined ? r[col[f]] : null; }
    var figures = [], periods = [];
    body.forEach(function (r) { figures.push(get(r, "amount_base"), get(r, "total_hours")); periods.push(get(r, "period")); });
    var eu = european(figures), dayfirst = dayFirst(periods), rows = [], skipped = 0, noAmount = 0;
    body.forEach(function (r) {
      if (r.every(function (c) { return c == null || (typeof c === "string" && clean(c) === ""); })) return;
      var period = month(get(r, "period"), get(r, "year"), dayfirst);
      if (!period) { skipped++; return; }                            // a total line, a note under the table: no month, no line
      var o = { period: period };
      TEXTS.forEach(function (f) { o[f] = text(get(r, f)); });
      ["resource_type", "employee_type"].forEach(function (f) { if (o[f] && /^(internal|external)$/.test(o[f].toLowerCase())) o[f] = o[f].charAt(0).toUpperCase() + o[f].slice(1).toLowerCase(); });
      if (!("resource_type" in col)) o.resource_type = o.employee_type;      // an export with one type column only: it serves for both
      o.amount_base = number(get(r, "amount_base"), eu); o.total_hours = number(get(r, "total_hours"), eu); o.chargeback = flag(get(r, "chargeback"));
      if (o.amount_base === null) noAmount++;
      rows.push(o);
    });
    if (!rows.length) throw Unreadable("This file has no lines with a month that could be read.");
    var used = {}, k; for (k in col) used[col[k]] = true;
    var months = rows.map(function (r) { return r.period; }).sort(), nn = function (v) { return v === undefined ? null : v; };
    var meta = { view: nn(doc.view), generated: nn(doc.generated), range: nn(doc.range), currency: nn(doc.currency), org: isRecord(doc.brand) ? nn(doc.brand.title) : null };
    if (kind !== "page" && kind !== "json") meta.generated = "";
    if (!meta.currency && "amount_base" in col) meta.currency = currencyOf(header[col.amount_base]);     // "CB in EUR", "Amount (USD)": the amount's own name says it
    meta.view = meta.view || name.replace(/\.[^.]+$/, "");
    meta.range = meta.range || months[0] + " to " + months[months.length - 1];
    return [meta, rows, {
      kind: kind, headerRow: h[1] + 1,
      columns: FIELDS.filter(function (f) { return f[0] in col; }).map(function (f) { return [f[0], clean(header[col[f[0]]])]; }),
      missing: FIELDS.filter(function (f) { return !(f[0] in col) && OPTIONAL.indexOf(f[0]) < 0; }).map(function (f) { return f[0]; }),
      ignored: header.map(function (c, i) { return !used[i] && typeof c === "string" && clean(c) !== "" ? clean(c) : null; }).filter(function (c) { return c !== null; }),
      skipped: skipped, noAmount: noAmount, dates: dayfirst === null ? null : dayfirst ? "day first" : "month first", decimalComma: eu
    }];
  }
  function place(loc, country) {
    var parts = country ? country.split("-") : [], c = country ? parts[parts.length - 1] : "";
    if (!loc) return c || "Location not given";
    var city = loc.indexOf("_") >= 0 ? loc.slice(loc.indexOf("_") + 1) : loc;
    return c && c !== city ? city + ", " + c : city;
  }
  var WORK_RULES = [                                                 // first match wins; anything else is a project
    ["Travel expenses", /travel/],
    ["Change request", /(^|[\s_-])chr($|[\s_-])|change request/],
    ["Run", /(^|[\s_-])run($|[\s_-])|ticketing|monitoring|support|maintenance|licen[sc]e/]
  ];
  function workType(given, project) {
    given = String(given || "").trim();
    if (given) return [given, false];
    var name = String(project || "").toLowerCase(), i;
    for (i = 0; i < WORK_RULES.length; i++) if (WORK_RULES[i][1].test(name)) return [WORK_RULES[i][0], true];
    return ["Project", true];
  }
  function vendorName(v) {
    if (!v || !/[A-Za-z]/.test(v)) return null;
    v = v.replace(/\s+/g, " ").trim();
    v = v.replace(/\b(pvt\.?|private|ltd\.?|limited|inc\.?|llc|corp\.?|\(india\))\b/gi, "");
    v = v.replace(/[.,]+/g, " ").replace(/\b(llp|india)\b/gi, "");
    v = v.replace(/\(\s*\)/g, "");
    return v.replace(/\s+/g, " ").trim().split(" ").map(function (w) {
      var upper = w !== w.toLowerCase() && w === w.toUpperCase();    // has letters, and all of them capitals
      return upper && w.length <= 4 ? w : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();      // short all-caps words are acronyms
    }).join(" ");
  }
  function last(text, sep) { var p = String(text || "").split(sep); return p[p.length - 1]; }
  function build(meta, rows) {
    var KEYS = ["coe", "type", "place", "project", "fn", "cc", "vendor", "person", "manager", "work", "country", "fc", "wid"], dims = {}, index = {}, personIds = [];
    KEYS.forEach(function (k) { dims[k] = []; index[k] = new Map(); });
    function ix(dim, value) {
      value = value || "Unassigned";
      if (!index[dim].has(value)) { index[dim].set(value, dims[dim].length); dims[dim].push(value); }
      return index[dim].get(value);
    }
    function person(r) {                                             // one entry per person, keyed by ID so two people with one name stay apart
      var pid = r.resource_ref_pid, name = r.resource_pid, key = pid || name || "No person (lump charge)";
      if (!index.person.has(key)) { index.person.set(key, dims.person.length); dims.person.push(name || key); personIds.push(pid || ""); }
      return index.person.get(key);
    }
    var groups = new Map(), monthPeople = {}, monthPlace = {}, everyone = new Set(), vendors = new Map(), costCenters = new Map(), guessed = false, given = false;
    rows.forEach(function (r) {
      if (!r.chargeback) return;
      var typ = r.resource_type || "Other"; if (typ !== "Internal" && typ !== "External") typ = "Other";
      var wt = workType(r.work_type, r.project_name), pl = place(r.location, r.country);
      var key = [r.period, ix("coe", r.competence_center), ix("type", typ), ix("place", pl), ix("project", r.project_name),
        ix("fn", last(r.management_scope_3, " - ").trim() || null), ix("cc", r.charged_cost_center),
        ix("vendor", typ === "External" ? (vendorName(r.vendor) || "Vendor not named") : "Not external"),
        person(r), ix("manager", r.resource_manager_pid || "No manager given"), ix("work", wt[0]),
        ix("country", last(r.country, "-").trim() || "Country not given"), ix("fc", r.finance_controller_pid || "No finance controller given"), ix("wid", r.work_id || "No project ID given")];
      guessed = guessed || wt[1]; given = given || !wt[1];
      var id = key.join("\u0001"), g = groups.get(id); if (!g) { g = { key: key, amount: 0, hours: 0 }; groups.set(id, g); }
      g.amount += r.amount_base || 0; g.hours += r.total_hours || 0;
      var pid = r.resource_ref_pid;
      if (pid) {
        var et = r.employee_type, mp = monthPeople[r.period] || (monthPeople[r.period] = { Internal: new Set(), External: new Set() });
        if (et === "Internal" || et === "External") mp[et].add(pid);
        everyone.add(pid);
        var ml = monthPlace[r.period] || (monthPlace[r.period] = new Map()); if (!ml.has(pl)) ml.set(pl, new Set()); ml.get(pl).add(pid);
      }
      if (typ === "External") { var vn = vendorName(r.vendor); if (vn) vendors.set(vn, (vendors.get(vn) || 0) + (r.amount_base || 0)); }
      if (r.charged_cost_center) costCenters.set(r.charged_cost_center, (costCenters.get(r.charged_cost_center) || 0) + (r.amount_base || 0));
    });
    var list = Array.from(groups.values()).sort(function (a, b) {
      if (a.key[0] !== b.key[0]) return a.key[0] < b.key[0] ? -1 : 1;
      for (var i = 1; i < a.key.length; i++) if (a.key[i] !== b.key[i]) return a.key[i] - b.key[i];
      return 0;
    });
    var months = list.map(function (g) { return g.key[0]; }).filter(function (v, i, a) { return i === 0 || a[i - 1] !== v; });
    var headcount = {}; months.forEach(function (m) { var p = monthPeople[m] || { Internal: new Set(), External: new Set() }; headcount[m] = [p.Internal.size, p.External.size]; });
    function ranked(map) { return Array.from(map.entries()).sort(function (a, b) { return b[1] - a[1]; }); }      // largest first; equal ones keep their order
    var lastPlaces = months.length && monthPlace[months[months.length - 1]] ? Array.from(monthPlace[months[months.length - 1]].entries()).map(function (e) { return [e[0], e[1].size]; }).sort(function (a, b) { return b[1] - a[1]; }) : [];
    return {
      source: { kind: "file", name: meta.view || "Chargeback export", org: meta.org === undefined ? null : meta.org, generated: meta.generated === undefined ? null : meta.generated,
        range: meta.range === undefined ? null : meta.range, currency: meta.currency || null, rowsRead: rows.length },      // only what the file says; none: the company's
      months: months, dims: dims, personIds: personIds,
      cols: ["month", "coe", "type", "place", "project", "fn", "cc", "vendor", "person", "manager", "work", "country", "fc", "wid", "amount", "hours"],
      workFromNames: guessed && !given,
      rows: list.map(function (g) { return g.key.concat([round(g.amount, 2), round(g.hours, 1)]); }),
      headcount: headcount, peopleTotal: everyone.size, peopleByPlace: lastPlaces,
      vendors: ranked(vendors).slice(0, 12).map(function (e) { return [e[0], round(e[1], 2)]; }),
      costCenters: ranked(costCenters).map(function (e) { return [e[0], round(e[1], 2)]; })
    };
  }
  // The front page's figures that come from the chargeback data (engine/build/frontpage.py).
  // With `match` (a line passes or not) and `months` (the months that count), the same figures for those lines only: what
  // the front page shows for a page whose filters the reader saved. What the data file counted beforehand (people per month,
  // vendors, cost centres) is then counted again from the lines.
  function front(cb, match, months) {
    var col = {}; cb.cols.forEach(function (n, i) { col[n] = i; });
    var rows = match ? cb.rows.filter(match) : cb.rows, ms = months && months.length ? months : cb.months;
    function total(by) {
      var out = new Map();
      rows.forEach(function (r) { var k = by(r); out.set(k, PORTAL.exact.add(out.get(k), r[col.amount])); });      // exactly (plan step PF9), as engine/exact.py
      return Array.from(out.entries()).sort(function (a, b) { return b[1] - a[1]; });
    }
    function whole(list) { return list.map(function (e) { return [e[0], PORTAL.exact.whole(e[1])]; }); }      // whole units as the page writes them (PF9)
    var monthly = new Map(total(function (r) { return r[col.month]; })), sum = 0;
    monthly.forEach(function (v) { sum = PORTAL.exact.add(sum, v); });
    var head = cb.headcount, all = cb.peopleTotal, places = cb.peopleByPlace, nv = cb.vendors.length, ncc = cb.costCenters.length, np = cb.dims.project.length;
    if (match) {
      var mp = {}, every = new Set(), pl = new Map(), vs = new Set(), ccs = new Set(), ps = new Set(), lastM = ms[ms.length - 1];
      rows.forEach(function (r) {
        var m = r[col.month], t = cb.dims.type[r[col.type]], pid = cb.personIds[r[col.person]], v = cb.dims.vendor[r[col.vendor]];
        ps.add(r[col.project]); ccs.add(r[col.cc]);
        if (t === "External" && v !== "Vendor not named" && v !== "Not external") vs.add(v);
        if (!pid) return;
        var q = mp[m] || (mp[m] = { Internal: new Set(), External: new Set() }); if (q[t]) q[t].add(pid);
        every.add(pid);
        if (m === lastM) { var k = cb.dims.place[r[col.place]]; if (!pl.has(k)) pl.set(k, new Set()); pl.get(k).add(pid); }
      });
      head = {}; ms.forEach(function (m) { var q = mp[m]; head[m] = q ? [q.Internal.size, q.External.size] : [0, 0]; });
      all = every.size; nv = vs.size; ncc = ccs.size; np = ps.size;
      places = Array.from(pl.entries()).map(function (e) { return [e[0], e[1].size]; }).sort(function (a, b) { return b[1] - a[1]; });
    }
    return {
      source: cb.source,
      chargeback: { months: ms, monthly: ms.map(function (m) { return PORTAL.exact.whole(monthly.get(m) || 0); }), total: PORTAL.exact.whole(sum),
        byType: whole(total(function (r) { return cb.dims.type[r[col.type]]; })), byCoe: whole(total(function (r) { return cb.dims.coe[r[col.coe]]; })),
        byFunction: whole(total(function (r) { return cb.dims.fn[r[col.fn]]; })), costCenters: ncc, vendors: nv },
      projects: { count: np, top: whole(total(function (r) { return cb.dims.project[r[col.project]]; }).slice(0, 10)) },
      people: { months: ms, headcount: ms.map(function (m) { return head[m]; }), total: all, byPlace: places }
    };
  }
  // ================================================================ the other files a reader can upload
  // The people roster, the project plan and the list of CHRs, read with the same table reader and the same rules as their
  // Python adapters (engine/ingest/resources.py, projectplan.py, chr.py), function by function. KEEP IN STEP: a rule
  // changed there is changed here too; tests/messy.py gives both readers the same files and the browser check compares.
  var P_DAY_YMD = /^([0-9]{4})[-/.]([0-9]{1,2})[-/.]([0-9]{1,2})/, P_DAY_DMY = /^([0-9]{1,2})[-/.]([0-9]{1,2})[-/.]([0-9]{4}|[0-9]{2})/;
  function iso(y, m, d) {                                            // a real day as "YYYY-MM-DD", or "" when there is no such day
    if (!(y >= 1 && y <= 9999 && m >= 1 && m <= 12 && d >= 1)) return "";
    var t = new Date(Date.UTC(2000, m - 1, d)); t.setUTCFullYear(y);
    return t.getUTCMonth() === m - 1 && t.getUTCDate() === d ? pad(y, 4) + "-" + pad(m, 2) + "-" + pad(d, 2) : "";
  }
  function day(v, dayfirst) {                                        // a cell as "YYYY-MM-DD", or "" when it holds no date
    if (v == null || v === true || v === false) return "";
    if (isNum(v)) {
      if (!(v >= 1 && v < 80000)) return "";
      var t = new Date(Date.UTC(1899, 11, 30) + Math.trunc(v) * 86400000);
      return pad(t.getUTCFullYear(), 4) + "-" + pad(t.getUTCMonth() + 1, 2) + "-" + pad(t.getUTCDate(), 2);
    }
    var s = clean(String(v)), m = P_DAY_YMD.exec(s);
    if (m) return iso(+m[1], +m[2], +m[3]);
    m = P_DAY_DMY.exec(s);
    if (m) { var y = +m[3], a = +m[1], b = +m[2]; return dayfirst !== false ? iso(y < 100 ? y + 2000 : y, b, a) : iso(y < 100 ? y + 2000 : y, a, b); }
    return "";
  }
  function blank(r) { return r.every(function (c) { return c == null || (typeof c === "string" && clean(c) === ""); }); }
  function getter(col) { return function (r, f) { return f in col && col[f] < r.length && r[col[f]] !== undefined ? r[col[f]] : null; }; }
  function columnsOf(fields, col, header) { return fields.filter(function (f) { return f[0] in col; }).map(function (f) { return [f[0], clean(header[col[f[0]]])]; }); }
  function missingOf(fields, col) { return fields.filter(function (f) { return !(f[0] in col); }).map(function (f) { return f[0]; }); }
  function indexer(keys) {
    var dims = {}, index = {}; keys.forEach(function (k) { dims[k] = []; index[k] = new Map(); });
    return { dims: dims, ix: function (dim, value) { if (!index[dim].has(value)) { index[dim].set(value, dims[dim].length); dims[dim].push(value); } return index[dim].get(value); } };
  }
  function cmp(a, b) { for (var i = 0; i < a.length; i++) { if (a[i] < b[i]) return -1; if (a[i] > b[i]) return 1; } return 0; }
  function stem(name) { return name.replace(/\.[^.]+$/, ""); }

  // ---- the people roster (engine/ingest/resources.py)
  function colsOf(d) { var c = {}; d.cols.forEach(function (n, i) { c[n] = i; }); return c; }
  function dimOf(d, c, r, k, none) { var v = c[k] === undefined || !d.dims || !d.dims[k] ? undefined : d.dims[k][r[c[k]]]; return v === undefined || v === null || v === "" ? none : v; }
  var T_FIELDS = [
    ["sesa", "the person's ID", ["sesa id", "sesaid", "id", "employee id", "resource id", "person id", "{personId}"]],
    ["consultant", "the person's name", ["name", "resource name", "employee", "employee name", "resource", "person"]],
    ["coe", "the {coe}", ["competence center", "competence centre", "coe bp", "center of excellence", "{coe}"]],
    ["expertise", "the expertise", ["skill", "skills", "technology", "competency"]],
    ["type", "the resource type", ["resource type", "employee type", "e type", "contract", "contract type"]],
    ["status", "the status", ["state", "active"]],
    ["country", "the country", ["location country"]],
    ["manager", "the manager", ["resource manager", "line manager", "manager name"]],
    ["leader", "the leader", ["coe leader", "lead", "head"]],
    ["joined", "the join date", ["join date", "joining date", "date joined", "hire date", "start date", "joined se"]],
    ["left", "the leave date", ["left se", "leave date", "exit date", "end date", "left on", "date left"]],
    ["work", "the work type", ["work type", "type of work", "allocation", "project allocation"]]
  ];
  var T_TEXTS = ["coe", "expertise", "type", "country", "manager", "leader", "work"], T_GONE = ["inactive", "left", "no", "exit", "exited", "terminated", "resigned", "closed", "false", "0"];
  function teamPack(name, list) {                                    // the people, one each -> the data file
    list = list.slice().sort(function (a, b) { return cmp([a.consultant.toLowerCase(), a.sesa], [b.consultant.toLowerCase(), b.sesa]); });
    var X = indexer(T_TEXTS), all = [];
    list.forEach(function (p) { if (p.joined) all.push(p.joined); if (p.left) all.push(p.left); });
    var rows = list.map(function (p) { return [p.sesa, p.consultant].concat(T_TEXTS.map(function (k) { return X.ix(k, p[k]); }), [p.status === "Active" ? 1 : 0, p.joined, p.left]); });
    return { source: { kind: "file", name: stem(name), file: name, people: rows.length }, title: "Resources", asOf: all.length ? all.slice().sort()[all.length - 1] : "", dims: X.dims,
        cols: ["sesa", "name"].concat(T_TEXTS, ["active", "joined", "left"]), rows: rows };
  }
  function teamUnpack(d) {
    var c = colsOf(d);
    return d.rows.map(function (r) {
      var o = { sesa: String(r[c.sesa]), consultant: r[c.name] || String(r[c.sesa]), status: r[c.active] ? "Active" : "Inactive", joined: r[c.joined] || "", left: r[c.left] || "" };
      T_TEXTS.forEach(function (k) { o[k] = dimOf(d, c, r, k, "Not assigned"); });
      return o;
    });
  }
  function teamRead(name, kind, tables) {
    var h = findHeader(tables, T_FIELDS, ["sesa"]), col = h[2], header = h[3], body = tables[h[0]].slice(h[1] + 1), get = getter(col), dates = [];
    body.forEach(function (r) { dates.push(get(r, "joined"), get(r, "left")); });
    var dayfirst = dayFirst(dates), people = new Map(), skipped = 0, twice = 0;
    body.forEach(function (r) {
      if (blank(r)) return;
      var sesa = text(get(r, "sesa"));
      if (!sesa) { skipped++; return; }
      var o = { sesa: sesa, consultant: text(get(r, "consultant")) || sesa };
      T_TEXTS.forEach(function (f) { var t = text(get(r, f)); o[f] = !t || t.toLowerCase() === "(none)" || t.toLowerCase() === "none" ? "Not assigned" : t; });
      o.status = T_GONE.indexOf((text(get(r, "status")) || "").toLowerCase()) >= 0 ? "Inactive" : "Active";
      o.joined = day(get(r, "joined"), dayfirst); o.left = day(get(r, "left"), dayfirst);
      if (people.has(sesa)) {
        twice++; var was = people.get(sesa);
        if (cmp([o.status === "Active" ? 1 : 0, o.joined], [was.status === "Active" ? 1 : 0, was.joined]) <= 0) return;      // the Active row is kept, and of two alike the one that joined last
      }
      people.set(sesa, o);
    });
    if (!people.size) throw Unreadable("This file has no people: no row carries an ID.");
    return { data: teamPack(name, Array.from(people.values())),
      notes: { kind: kind, headerRow: h[1] + 1, columns: columnsOf(T_FIELDS, col, header), missing: missingOf(T_FIELDS, col), skipped: skipped, twice: twice } };
  }

  // ---- the project plan (engine/ingest/projectplan.py)
  var L_FIELDS = [
    ["project", "the project", ["project name", "project title", "program", "programme"]],
    ["wid", "the project's ID", ["eole id", "work id", "project id", "wbs", "wbs element", "{projectId}", "{workId}"]],
    ["sesa", "the person's ID", ["sesa id", "sesaid", "employee id", "resource id", "person id", "{personId}"]],
    ["name", "the person's name", ["consultant", "resource", "resource name", "employee", "person"]],
    ["coe", "the {coe}", ["competence center", "competence centre", "coe bp", "{coe}"]],
    ["app", "the application", ["application", "system", "platform"]],
    ["region", "the region", []],
    ["country", "the country", ["location country"]],
    ["expertise", "the expertise", ["skill", "skills", "role"]],
    ["start", "the start date", ["start date", "from", "begin", "start"]],
    ["end", "the end date", ["end date", "to", "finish", "end"]],
    ["planned", "the planned cost", ["planned cost", "plan", "budget", "planned amount", "planned cost eur"]]
  ];
  var L_TEXTS = ["project", "wid", "coe", "app", "region", "country", "expertise"], L_EMPTY = ["", "tbd", "tba", "na", "n/a", "(none)", "none", "-"];
  function planPack(name, out) {                                     // the plan's lines -> the data file
    out = out.slice().sort(function (a, b) { return cmp([a.project.toLowerCase(), a.wid, a.name.toLowerCase(), a.start], [b.project.toLowerCase(), b.wid, b.name.toLowerCase(), b.start]); });
    var X = indexer(L_TEXTS), rows = out.map(function (o) { return L_TEXTS.map(function (k) { return X.ix(k, o[k]); }).concat([o.sesa, o.name, o.start, o.end, o.planned === null ? null : round(o.planned, 2)]); });
    return { source: { kind: "file", name: stem(name), file: name, rows: rows.length }, dims: X.dims, cols: L_TEXTS.concat(["sesa", "name", "start", "end", "planned"]), rows: rows };
  }
  function planUnpack(d) {
    var c = colsOf(d);
    return d.rows.map(function (r) {
      var o = { sesa: r[c.sesa] || "", name: r[c.name] || "Open position", start: r[c.start] || "", end: r[c.end] || "", planned: typeof r[c.planned] === "number" ? r[c.planned] : null };
      L_TEXTS.forEach(function (k) { o[k] = dimOf(d, c, r, k, k === "wid" ? "No project ID yet" : "Not given"); });
      return o;
    });
  }
  function planRead(name, kind, tables) {
    var h = findHeader(tables, L_FIELDS, ["project", "wid"]), col = h[2], header = h[3], body = tables[h[0]].slice(h[1] + 1), apps = [], group = null;
    header.forEach(function (c, i) { if (typeof c === "string" && squeeze(c) === "application") apps.push(i); });
    if (apps.length > 1) { group = apps[0]; col.app = apps[apps.length - 1]; }      // two Application columns: the first is the group, the last the application
    var get = getter(col);
    function said(v) { var t = text(v); return t === null || L_EMPTY.indexOf(t.toLowerCase()) >= 0 ? null : t; }
    var coeFilled = body.some(function (r) { return !!said(get(r, "coe")); });
    var monthFirst = ["start", "end"].some(function (f) { return f in col && typeof header[col[f]] === "string" && header[col[f]].toLowerCase().indexOf("mm/dd") >= 0; });
    var dates = [], costs = [];
    body.forEach(function (r) { dates.push(get(r, "start"), get(r, "end")); costs.push(get(r, "planned")); });
    var dayfirst = monthFirst ? false : dayFirst(dates), eu = european(costs), out = [], skipped = 0;
    body.forEach(function (r) {
      if (blank(r)) return;
      var project = said(get(r, "project"));
      if (!project) { skipped++; return; }
      var o = { project: project.replace(/\s+/g, " ") };
      o.wid = said(get(r, "wid")) || "No project ID yet";
      o.coe = coeFilled ? said(get(r, "coe")) : (group !== null && group < r.length ? said(r[group]) : null);
      ["app", "region", "country", "expertise"].forEach(function (f) { o[f] = said(get(r, f)); });
      ["coe", "app", "region", "country", "expertise"].forEach(function (f) { o[f] = o[f] || "Not given"; });
      o.name = said(get(r, "name")) || "Open position";
      o.sesa = o.name !== "Open position" ? (said(get(r, "sesa")) || "") : "";
      o.start = day(get(r, "start"), dayfirst); o.end = day(get(r, "end"), dayfirst);
      var cost = get(r, "planned");
      o.planned = cost == null || (typeof cost === "string" && clean(cost) === "") ? null : number(cost, eu);
      out.push(o);
    });
    if (!out.length) throw Unreadable("This file has no projects: no row carries a project name.");
    return { data: planPack(name, out),
      notes: { kind: kind, headerRow: h[1] + 1, columns: columnsOf(L_FIELDS, col, header), missing: missingOf(L_FIELDS, col), skipped: skipped } };
  }

  // ---- the list of CHRs (engine/ingest/chr.py)
  var C_FIELDS = [
    ["no", "the {chr}'s number", ["chr", "chr no", "chr number", "chr id", "number", "id", "{chr}", "{chr} no", "{chr} number", "{chr} id"]],
    ["details", "what the {chr} is", ["chr details", "description", "title", "summary", "{chr} details"]],
    ["gsc", "the GSC ID", ["gsc id", "gsc"]],
    ["region", "the region", []],
    ["domain", "the domain", ["stream", "area"]],
    ["system", "the system", ["application", "platform"]],
    ["country", "the country", []],
    ["consultant", "the consultant", ["functional consultant", "owner"]],
    ["developer", "the developer", ["abap", "dev"]],
    ["integration", "the integration consultant", ["integration consultant"]],
    ["fbp", "the finance business partner", ["finance business partner", "business partner"]],
    ["hfm", "the HFM code", ["hfm code"]],
    ["cc", "the cost centre", ["cost center", "cost centre"]],
    ["days", "the effort in days", ["effort days", "effort", "days", "man days"]],
    ["eur", "the effort in euros", ["effort eur", "effort €", "effort euro", "cost", "amount"]],
    ["date", "the deployed date", ["deployed date", "deployment date", "deployed", "go live", "go live date"]]
  ];
  var C_TEXTS = ["region", "domain", "system", "country", "consultant", "developer", "integration", "fbp", "hfm", "cc"], C_PEOPLE = ["consultant", "developer", "integration", "fbp"];
  var C_EMPTY = ["", "(none)", "none", "na", "n/a", "-", "tbd"], C_USA = ["us", "u.s.", "u.s", "usa", "u.s.a.", "united states", "united states of america"];
  function cased(c) { return c.toLowerCase() !== c.toUpperCase(); }
  function titled(t) { var out = "", prev = false; Array.from(t).forEach(function (c) { out += cased(c) ? (prev ? c.toLowerCase() : c.toUpperCase()) : c; prev = cased(c); }); return out; }      // JOSE -> Jose
  function allCaps(t) { return t === t.toUpperCase() && t !== t.toLowerCase(); }
  function chrOrder(no) { var m = /([0-9]+)[ \t\r\n]*$/.exec(no); return [no.replace(/[0-9]+[ \t\r\n]*$/, "").toLowerCase(), m ? parseInt(m[1], 10) : 0, no]; }
  function chrPack(name, out, cur) {                                 // the CHRs, one each -> the data file
    out = out.slice().sort(function (a, b) { return cmp([a.date || "9999"].concat(chrOrder(a.no)), [b.date || "9999"].concat(chrOrder(b.no))); });
    var X = indexer(C_TEXTS), rows = out.map(function (o) { return [o.no, o.details, o.gsc].concat(C_TEXTS.map(function (f) { return X.ix(f, o[f]); }), [round(o.days, 2), round(o.eur, 2), o.date]); });
    var ds = out.map(function (o) { return o.date; }).filter(Boolean).sort();
    var src = { kind: "file", name: stem(name), file: name, chrs: rows.length }; if (cur) src.currency = cur;     // what the effort's column names; none: the company's
    return { source: src, from: ds.length ? ds[0].slice(0, 7) : "", to: ds.length ? ds[ds.length - 1].slice(0, 7) : "", dims: X.dims,
        cols: ["no", "details", "gsc"].concat(C_TEXTS, ["days", "eur", "date"]), rows: rows };
  }
  function chrUnpack(d) {
    var c = colsOf(d);
    return d.rows.map(function (r) {
      var o = { no: String(r[c.no]), details: r[c.details] || "", gsc: r[c.gsc] || "", days: +r[c.days] || 0, eur: +r[c.eur] || 0, date: r[c.date] || "" };
      C_TEXTS.forEach(function (k) { o[k] = dimOf(d, c, r, k, "Not given"); });
      return o;
    });
  }
  function chrRead(name, kind, tables) {
    var h = findHeader(tables, C_FIELDS, ["no", "date"]), col = h[2], header = h[3], taken = [], k, i;
    if (!("eur" in col)) {                                           // "Effort(€)": the currency is all that tells it from the days
      for (k in col) taken.push(col[k]);
      for (i = 0; i < header.length; i++) if (typeof header[i] === "string" && currencyOf(header[i]) && taken.indexOf(i) < 0) { col.eur = i; break; }
    }
    if ("days" in col && "eur" in col && col.days === col.eur) delete col.eur;
    var body = tables[h[0]].slice(h[1] + 1), get = getter(col), dates = [], figures = [];
    function said(v) { var t = text(v); return t === null || C_EMPTY.indexOf(t.toLowerCase()) >= 0 ? null : t.replace(/\s+/g, " "); }
    body.forEach(function (r) { dates.push(get(r, "date")); figures.push(get(r, "days"), get(r, "eur")); });
    var dayfirst = dayFirst(dates), eu = european(figures), out = [], seen = {}, skipped = 0, twice = 0;
    body.forEach(function (r) {
      if (blank(r)) return;
      var no = said(get(r, "no"));
      if (!no) { skipped++; return; }
      if (Object.prototype.hasOwnProperty.call(seen, no)) { twice++; return; }
      seen[no] = 1;
      var o = { no: no, details: said(get(r, "details")) || "", gsc: said(get(r, "gsc")) || "" };
      C_TEXTS.forEach(function (f) {
        var t = said(get(r, f)) || "Not given";
        if (f === "country" && C_USA.indexOf(t.toLowerCase()) >= 0) t = "USA";
        if (C_PEOPLE.indexOf(f) >= 0 && allCaps(t) && t.length > 3) t = titled(t);
        o[f] = t;
      });
      o.days = number(get(r, "days"), eu) || 0; o.eur = number(get(r, "eur"), eu) || 0; o.date = day(get(r, "date"), dayfirst);
      out.push(o);
    });
    if (!out.length) throw Unreadable(TW("This file has no {chr+}: no row carries a number."));
    var cur = "eur" in col ? currencyOf(header[col.eur]) : null;
    return { data: chrPack(name, out, cur),
      notes: { kind: kind, headerRow: h[1] + 1, columns: columnsOf(C_FIELDS, col, header), missing: missingOf(C_FIELDS, col), skipped: skipped, twice: twice, currency: cur } };
  }
  // ---- the tickets by month (engine/ingest/incidents.py)
  var I_MONTHS = ["january", "february", "march", "april", "may", "june", "july", "august", "september", "october", "november", "december"];
  var I_FIELDS = [
    ["year", "the year", ["yr", "calendar year", "fiscal year"]],
    ["type", "the type of ticket", ["ticket type", "issue type", "category"]],
    ["coe", "the {coe}", ["competence center", "competence centre", "coe bp", "{coe}"]],
    ["cluster", "the {_cluster}", ["team", "application", "domain", "group", "{cluster}"]],
    ["wid", "the {workId}", ["work id", "eole id", "project id", "wbs", "{workId}", "{projectId}"]]
  ].concat(I_MONTHS.map(function (m, i) { return ["m" + (i + 1), "the tickets of " + m.charAt(0).toUpperCase() + m.slice(1), [m, m.slice(0, 3)].concat(m === "september" ? ["sept"] : [])]; }));
  var I_TEXTS = ["type", "coe", "cluster"], I_EMPTY = ["", "(none)", "none", "na", "n/a", "-", "tbd"];
  function incYear(v) {
    if (v == null || v === true || v === false) return null;
    if (isNum(v)) return v >= 1990 && v <= 2100 && Math.floor(v) === v ? v : null;
    var m = /^(?:fy)?[ ]?((?:19|20)[0-9]{2})(?:\.0+)?$/.exec(clean(String(v)).toLowerCase());
    return m ? parseInt(m[1], 10) : null;
  }
  function incKey(o) { return [o.year, o.type, o.coe, o.cluster, o.wid].join("\u0001"); }
  function incPack(name, order) {                                    // the rows of tickets -> the data file
    order = order.slice().sort(function (a, b) { return cmp([a.year, a.type.toLowerCase(), a.coe.toLowerCase(), a.cluster.toLowerCase(), a.wid], [b.year, b.type.toLowerCase(), b.coe.toLowerCase(), b.cluster.toLowerCase(), b.wid]); });
    var X = indexer(I_TEXTS), rows = order.map(function (o) { return [o.year].concat(I_TEXTS.map(function (f) { return X.ix(f, o[f]); }), [o.wid, o.m.map(function (v) { return round(v, 2); })]); });
    var ys = {}, years; order.forEach(function (o) { ys[o.year] = 1; }); years = Object.keys(ys).map(Number).sort(function (a, b) { return a - b; });
    var last = 0; order.forEach(function (o) { if (o.year === years[years.length - 1]) o.m.forEach(function (v, j) { if (v && j > last) last = j; }); });
    return { source: { kind: "file", name: stem(name), file: name, rows: rows.length }, years: years, to: years[years.length - 1] + "-" + pad(last + 1, 2), dims: X.dims, cols: ["year"].concat(I_TEXTS, ["wid", "m"]), rows: rows };
  }
  function incUnpack(d) {
    var c = colsOf(d);
    return d.rows.map(function (r) {
      var o = { year: +r[c.year], wid: r[c.wid] || "", m: [] }, k, m = Array.isArray(r[c.m]) ? r[c.m] : [];
      for (k = 0; k < 12; k++) o.m.push(+m[k] || 0);
      I_TEXTS.forEach(function (f) { o[f] = dimOf(d, c, r, f, "Not given"); });
      return o;
    }).filter(function (o) { return o.year; });
  }
  function incRead(name, kind, tables) {
    var h = findHeader(tables, I_FIELDS, ["year", "type"]), col = h[2], header = h[3], body = tables[h[0]].slice(h[1] + 1), get = getter(col), figures = [], i;
    function said(v) { var t = text(v); return t === null || I_EMPTY.indexOf(t.toLowerCase()) >= 0 ? null : t.replace(/\s+/g, " "); }
    body.forEach(function (r) { for (i = 1; i <= 12; i++) figures.push(get(r, "m" + i)); });
    var eu = european(figures), seen = new Map(), order = [], skipped = 0, twice = 0;
    body.forEach(function (r) {
      if (blank(r)) return;
      var year = incYear(get(r, "year"));
      if (year === null) { skipped++; return; }
      var o = { year: year, wid: said(get(r, "wid")) || "" }, k;
      I_TEXTS.forEach(function (f) { o[f] = said(get(r, f)) || "Not given"; });
      o.m = []; for (k = 1; k <= 12; k++) o.m.push(Math.max(0, number(get(r, "m" + k), eu) || 0));
      var key = [o.year, o.type, o.coe, o.cluster, o.wid].join("\u0001");
      if (seen.has(key)) { twice++; var was = seen.get(key); was.m = was.m.map(function (a, j) { return a + o.m[j]; }); return; }
      seen.set(key, o); order.push(o);
    });
    if (!order.length) throw Unreadable("This file has no tickets: no row carries a year.");
    return { data: incPack(name, order),
      notes: { kind: kind, headerRow: h[1] + 1, columns: columnsOf(I_FIELDS, col, header), missing: missingOf(I_FIELDS, col), skipped: skipped, twice: twice } };
  }
  function words(fields) { var w = {}; fields.forEach(function (f) { w[f[0]] = TW(f[1]); }); return w; }
  function mapped(map, fn) {                                         // one read under a reader's own match of the columns; what it stood on goes along
    var m = null, k; if (map && typeof map === "object") { m = {}; for (k in map) if (Object.prototype.hasOwnProperty.call(map, k)) m[squeeze(String(k))] = String(map[k] || ""); }
    MAPPED = m; SEEN = null;
    try { var got = fn(); if (got && SEEN) Object.defineProperty(got, "match", { value: SEEN, enumerable: false }); return got; } finally { MAPPED = null; }      // beside what was read, never part of it
  }
  // Every reader is a job on the tables a file holds: given the file's bytes it reads them whole, as always; given the file itself
  // (a Blob) it reads it in parts, in a worker where one can be started (run, below). The same job, the same rules, either way.
  var JOBS = {};
  function job(id, fn) { JOBS[id] = fn; return function (name, src, map) { return run(id, name, src, map).then(cellNames); }; }
  // Another table of a kept sheet counted (step R-Read-1, "Count that table", decision 10204): the sheet as its file gave it (`keptIn`) goes through the one reader with that table chosen, and what it says is put on the source as a newer
  // file is (`pgAlign`), so whatever a person set since goes along as it does there. The sheet stays the one that is kept; its days and per cents alone are written as the table that is counted reads them, as with a file. `k` the table's place in
  // `source.tables`, -1 the sheet as one -> a promise of { data: the record as it is to be kept, notes }. `big`: a sheet with more cells than the page reads by itself (its `PG_BIG`), read by the reading worker
  // What a person chose belongs to the reading it was chosen on (step R-Read-1, the review 8120036553). Each table of a sheet, and the whole sheet, is a reading with columns and choices of its own; as another is counted, all of the one left is put aside as it is,
  // and the one counted takes up what it left itself, or, counted for the first time, stands as if nobody had chosen anything. Nothing goes from one reading to another, in no direction: two columns of one heading are two columns, also where the whole sheet holds both.
  // `data.apart` [{ whole: 1 | none, on: [[which table it is, as `tablesKnown` numbers them, [[name in its file, name on the sheet, how the reading calls it], ...]], ...], and of the record READING, `dims` without their names, `table`: `source.table` }], one entry a reading that is not
  // counted. What they share is the key of a column of the same heading and kind (`pgSleep`), so a chart, its filter and its look go on. A reading is known by its table's names, those of now and those of its file (`file` of `source.tables`: a heading typed anew)
  // -> { d: the record as the reading at `k` left it, for `pgAlign` and the reader, exactly as a newer file finds its source; first: that reading was not counted before }
  var CHOSEN = ["avg", "was", "face", "lost", "kinds", "waits", "alias"], READING = ["cols", "sums", "labels", "month", "said", "told"].concat(CHOSEN);      // of the record, what says what its columns are; CHOSEN: what somebody chose of them, or what followed from it
  var IN_LOOK = ["tot", "per"];      // and of its look, by a column's key: the Kind of a figure of one's own (`tot`) and a column made a per cent as a whole (`per`), which say by the key two readings may share how it is counted (put aside as `look` of the entry; all else of the look is how a thing is drawn, and stays)
  // (the form that act laid on the column, `wear`, goes with it: on the other table nobody made it a per cent). `pgLookOf(look, mine)`: a look with what belongs to a reading taken from `mine` -> null where nothing is left of it
  function pgPerWorn(look) { var p = (look || {}).per || {}, w = (look || {}).wear || {}, o = {}; Object.keys(p).forEach(function (k) { if (p[k] & 1 && has(w, k)) o[k] = w[k]; }); return o; }
  function pgLookOf(look, mine) {
    var l = Object.assign({}, look), w = Object.assign({}, l.wear); Object.keys(pgPerWorn(look)).forEach(function (k) { delete w[k]; }); Object.assign(w, pgPerWorn(mine)); if (Object.keys(w).length) l.wear = w; else delete l.wear;
    IN_LOOK.forEach(function (f) { if ((mine || {})[f]) l[f] = mine[f]; else delete l[f]; }); return Object.keys(l).length ? l : null;
  }
  function pgRaw(x, t) { var l = pgLow(t), m; return x.keys.indexOf(l) >= 0 ? l : (m = l.replace(/ \d+$/, "")) !== l && x.keys.indexOf(m) >= 0 ? m : null; }      // the heading on the sheet of a column called `t` ("Qty 2")
  function pgFile(x, w) { return x.file && has(x.file, w) ? x.file[w] : w; }
  // `e` instead of `k`: the entry of `apart` itself, where a newer file is read whose sheet the source has not (`pgOthers`); `blank`: the source knows that table and it was never counted
  function pgTurn(old, k, e0) {
    old = pgBare(old);      // (a column made a per cent as a whole is averaged by that act alone, which goes with its reading, step R-Total-2)
    var src = old.source || {}, T = src.tables || {}, L = T.list || [], at = L.length ? T.at : -1, gone = src.table && src.table.away === 1, S = old.sheet || {}, ap = (old.apart || []).slice(), o = Object.assign({}, old), e = e0 || null, E;
    if (!e0 && L.length && k === at && !(at < 0 && gone)) return { d: old }; var KN = tablesKnown(old);
    var on = function (x, i) { return [i, x.names.map(function (n) { var w = pgRaw(x, n); return w === null || w.charAt(0) === "#" ? null : [pgFile(x, w), w, pgLow(n)]; }).filter(Boolean)]; };
    // `one`: the record is no table of the list, nor the whole sheet: a file with that table alone, or the table pressed while its sheet is read as one (`away` 1; 2: that is the whole sheet). It is one of `knew`, or becomes one
    var row = Array.isArray(S.at) ? S.at[T.h] : T.h, one = at < 0 && (gone || !L.length), H = (old.cols || []).map(function (c) { return pgLow(old.labels[c]); }), id = one ? (KN.cur !== null ? KN.cur : L.length ? KN.own : null) : at, N1 = L.length && src.table ? src.table.names : H;
    if (one && id === null) { id = -2 - (old.knew || []).length; o.knew = (old.knew || []).concat([{ names: N1, file: N1.map(function (w) { return byFile(old.alias, w); }) }]); }
    E = { on: one ? [[id, N1.map(function (w) { return [byFile(old.alias, w), w, w]; })]] : at >= 0 ? [on(L[at], at)] : L.map(function (x, i) { return x.box && x.box[4] === row ? on(x, i) : null; }).filter(Boolean), table: one ? { names: N1, beside: [] } : src.table, dims: {} }; if (at < 0 && !one) E.whole = 1; if (src.line && !src.names) E.line = src.line;
    READING.forEach(function (f) { if (old[f] != null) E[f] = old[f]; }); E.face = faceWays(old); Object.keys(old.dims || {}).forEach(function (c) { E.dims[c] = []; faceKept(E.face, c, old, null); });
    ap = ap.filter(function (q) { var mine = e0 ? q === e0 : k < 0 ? !!q.whole : !q.whole && q.on[0][0] === k; if (mine && !e) e = q; return !mine; }); ap.push(E); o.given = keysGiven(old); o.apart = ap;
    var l9 = pgLookOf(null, old.look), l8 = pgLookOf(old.look, e && e.look); if (l9) E.look = l9; if (l8) o.look = l8; else delete o.look; CHOSEN.forEach(function (f) { delete o[f]; }); o.source = Object.assign({}, old.source, L.length ? { tables: Object.assign({}, T, { at: e0 ? -1 : k }) } : null); delete o.source.table;
    // counted for the first time it is a new source: its columns' names go by the sheet from the start (`face` there and empty: missing means a source from before that rule) and no name stands yet (`dims`), which one of the other reading would be taken for
    if (!e || e.blank) { o.face = {}; o.dims = {}; Object.keys(old.dims || {}).forEach(function (c) { o.dims[c] = []; }); return { d: o, first: true }; }
    READING.concat(["dims"]).forEach(function (f) { if (e[f] != null) o[f] = e[f]; else delete o[f]; }); if (e.table) o.source.table = e.table;
    // each of its columns goes by the name it has now, whatever came between (typed anew, given back by a file, "Qty 2" that is "Qty"), its choices with it; the name its file gives a column that has another stays beside it (`alias`)
    var to = [], N = {}, A = {}, B = o.alias || {}; e.on.forEach(function (q) { var x = L[q[0]]; if (x) q[1].forEach(function (w) { x.names.forEach(function (t) { var r = pgRaw(x, t); if (r === null || pgFile(x, r) !== w[0] || has(N, w[2])) return; N[w[2]] = t; if (pgLow(t) !== w[2]) to.push([w[2], t, t]); if (r !== w[1] && w[1] === w[0]) A[w[2]] = t; }); }); });
    if (to.length) {
      Object.keys(B).forEach(function (f) { var l = pgLow(B[f]); if (!has(A, f)) A[f] = has(N, l) ? N[l] : B[f]; }); o = calledSo(o, to); if (o.source.table && o.source.table.names && L[k]) { var as = {}, t9 = o.source.table = Object.assign({}, o.source.table, { names: L[k].keys, as: as }); L[k].names.forEach(function (n) { var w = pgRaw(L[k], n); if (w !== null && w !== pgLow(n)) as[w] = n; }); if (!Object.keys(as).length) delete t9.as; }
      if (Object.keys(A).length) o.alias = A; else delete o.alias;
    } return { d: o, first: false };
  }
  // the other tables a source knows, for the reader of a newer file: one that brings another of them alone, or brings the one back that was away, is read by what was chosen on that one, never by what was chosen on the table counted last
  // -> [{ id: as `tablesKnown` has it, k | e: as `pgTurn` takes it, kinds, line, bides }], none for a source of one table
  function pgOthers(d) {
    var T = ((d || {}).source || {}).tables || {}, L = T.list || [], out = [], KN = d && tablesKnown(d), add = function (id, k, e) {
      var o = pgTurn(d, k, e), x = o.d, b = pgBides(x, true), z = b[b.length - 1], w = k < 0 && !e; if (o.first) z = b[b.length - 1] = { table: w ? { whole: 1 } : z.table, heads: w ? [] : KN.l.filter(function (k) { return k.id === id; })[0].names, stood: {}, sheet: z.sheet }; z.known = { l: KN.l, own: KN.own, held: KN.held, cur: w ? null : id };
      out.push({ whole: w ? 1 : 0, id: w ? null : id, k: k, e: e ? (d.apart || []).indexOf(e) : -1, blank: e && e.blank ? e : null, kinds: x.kinds, line: k >= 0 ? L[k].line : e && e.line, bides: b }); };
    if (d && !((d.source || {}).table || {}).whole) { if (T.at >= 0) L.forEach(function (x, i) { if (i !== T.at) add(i, i); }); (d.apart || []).forEach(function (e) { if (!e.whole && e.on[0][0] < 0) add(e.on[0][0], -1, e); }); KN.l.forEach(function (k) { if (k.id < 0 && k.id !== KN.cur && !out.some(function (x) { return x.id === k.id; })) add(k.id, -1, { blank: 1, on: [[k.id, []]], line: k.line }); }); if (out.length) add(null, -1); } return out;
  }
  // the columns of the readings that are not counted, as `lost` has one: a column of the same heading and kind that comes in finds its key here, and nothing else
  function pgSleep(d) {
    var out = {}; (d.apart || []).forEach(function (e) { var l = e.lost || {}, g = Object.keys(e.dims || {}); e.cols.forEach(function (c) { var s = (e.sums || []).indexOf(c) >= 0, q = s ? e.sums : g; if (c !== "month") out[c] = out[c] || { n: String(e.labels[c]), k: s ? "sum" : "dim", a: q[q.indexOf(c) - 1] || "" }; }); Object.keys(l).forEach(function (c) { out[c] = out[c] || { n: l[c].n, k: l[c].k, a: l[c].a }; }); }); return out;
  }
  JOBS.counted = function (name, f, map) { return anyRead(name, f[0], f[1], map, true); };
  function pgCounted(old, k, big, adds) {      // `adds`: the lines of the sheet that add up others by their formulas alone, asked for the table that is counted now (step R-Twice); null: the source has no such list
    var now = old, TN = pgTurn(old, k), src = old.source || {}, s = old.sheet || {}, T = src.tables, at = T.at, want = T.list[k], rows = old.typed, name = src.file || "Figures.csv"; old = TN.d;
    var map = { table: k, kinds: old.kinds, count: old.counted === 1, bides: TN.first ? [] : pgBides(old), kept: { rows: rows, at: Array.isArray(s.at) && s.at.length === rows.length ? s.at : null, wr: s.wr, nf: s.nf, mg: s.mg, fm: (s.fm || []).map(function (q) { return [q[0], q[1]]; }), tables: T } }; if (adds) map.adds = adds; if (src.again) map.again = src.again; if (want && want.line) map.line = want.line;
    return (big ? inParts("counted", name, new Blob(["-"]), map) : Promise.resolve().then(function () { var r = JOBS.counted(name, keptIn(map.kept), map); forgetCells(); return r; })).then(function (got) {
      if (src.sheet) got.data.source.sheet = src.sheet; cellNames(got); var nt = got.notes, G = nt.grid, d = pgAlign(old, got.data, false, nt).data, N = got.data.source, was = src.names ? null : src.line, W = rows, days = [];
      if (TN.first) delete d.lost; d.title = old.title; var hr = Array.isArray(s.at) ? s.at[nt.tables.h] : nt.tables.h;
      // a heading of it typed anew while another reading was counted: the name its file gives stays beside it, as after a Save of its own
      nt.tables.list.forEach(function (x, i) { if (x.file && (k < 0 ? x.box[4] === hr : i === k)) Object.keys(x.file).forEach(function (w) { var n = x.names.filter(function (t) { return pgRaw(x, t) === w; })[0], l = pgLow(x.file[w]); if (n && !has(d.alias || {}, l)) (d.alias = Object.assign({}, d.alias))[l] = n; }); }); d.sheet = old.sheet; d.source = Object.assign({}, src, { rows: N.rows, tables: N.tables || nt.tables }); ["table", "under", "head", "fresh", "missing", "names", "line", "wear"].forEach(function (x) { delete d.source[x]; }); if (adds) d.source.adds = adds; else delete d.source.adds; if (N.table) d.source.table = N.table; if (N.under) d.source.under = N.under; if (N.again) d.source.again = N.again;
      // which line the names of the table left were read by goes with it for the way back, and how the file wrote its figures, which stays with a column until a newer file as it does over a Save (one cell typed "30%" among 25.0%)
      d.source.tables = Object.assign({}, d.source.tables, { list: d.source.tables.list.map(function (x, i) { x = Object.assign({}, x); if (i === at) { if (was) x.line = was; else delete x.line; delete x.forms; Object.keys(now.forms || {}).forEach(function (c) { (x.forms = x.forms || {})[pgLow(now.labels[c])] = now.forms[c]; }); } return x; }) });
      if (want && want.forms) d.sums.forEach(function (c) { var f = want.forms[pgLow(d.labels[c])], n = (d.forms || {})[c]; if (f && !(d.mixed || {})[c] && (n ? n.k === f.k && n.cur === f.cur : f.k !== "pct")) (d.forms = d.forms || {})[c] = f; });
      T.list.forEach(function (x) { x.keys.forEach(function (w, i) { var c = x.box[2] + i; if (days.indexOf(c) < 0 && (x.how["^"] || []).concat(x.how[w] || []).some(function (z) { return /^(day|day time|month|year|pct .*)$/.test(z); })) days.push(c); }); });
      // (a day "5 Jan 2026" or "2026-01-05", and a per cent "25%" or 0.25 that wears one: the same cell, written for the table that is counted)
      var same = function (a, b) { var day = function (t) { return isoOf(t) || /^[0-9]{4}(-[0-9]{2})?$/.test(t); }, p = /%$/; return p.test(a) !== p.test(b) ? PLAIN.test(p.test(a) ? b : a) : !!day(a) && !!day(b); }, gf = null, nf = null;
      if (G && G.rows.length === rows.length) G.rows.forEach(function (g, i) { days.forEach(function (c) {
        var a = rows[i][c], b = g[c], n; if (a === b || !a || !b || !same(a, b)) return; if (W === rows) W = rows.slice(); if (W[i] === rows[i]) W[i] = rows[i].slice(); W[i][c] = b; if (!/%$/.test(a + b) && !/%$/.test(a)) return;
        if (!gf) { gf = new Map(); (G.nf || []).forEach(function (q) { gf.set(q[0] * 16384 + q[1], q); }); nf = new Map(); (s.nf || []).forEach(function (q) { nf.set(q[0] * 16384 + q[1], q); }); } n = G.at[i] * 16384 + c;
        var of = function (l) { var q = (l || []).filter(function (x) { return x[0] === c; })[0]; return (q && q[1] && q[1].nf) || 0; }, wears = gf.has(n) ? gf.get(n)[2] || 0 : of(G.wr); if (JSON.stringify(wears) === JSON.stringify(of(s.wr))) nf["delete"](n); else nf.set(n, [G.at[i], c, wears]);      // (its own form, where the column wears another: never "25%" under dollars)
      }); });
      if (nf) { d.sheet = Object.assign({}, s, { nf: Array.from(nf.values()), pc: 1 }); if (!nf.size) delete d.sheet.nf; }
      d.typed = W; if (nt.tables.h !== namesAt(W.slice(0, 25))) d.source.head = nt.tables.h;
      // which form of a column is the file's (`source.wear`), so one a person chose by hand stays theirs with the next file: the sheet's, where the file wrote it, else the one its reader says
      var wr = (s.wr || []).map(function (q) { var f = q[1] && q[1].nf; return f && T.list.some(function (x) { var w = x.keys[q[0] - x.box[2]]; return w && (x.how[w] || []).indexOf(kindOfForm(f)) >= 0; }) ? q : ((G && G.wr) || []).filter(function (g) { return g[0] === q[0]; })[0]; }).filter(Boolean);
      var we = src.whole && wr.length && typeof PORTAL !== "undefined" && PORTAL.sources ? PORTAL.sources.worn(Object.assign({}, d, { sheet: { wr: wr } })) : null; if (we) d.source.wear = we; return { data: d, notes: nt };
    });
  }
  function cellNames(got) { (Array.isArray(got) ? got : [got]).forEach(function (o) { if (o && o.data && o.notes && o.notes.grid) pgNamed(o.data, o.notes.grid); else if (o && o.data && o.data.dims && !o.data.face) o.data.face = {}; }); return got; }      // on the page, where the one writing of a figure is, never in the reading worker
  function reads(id, fn) { return job(id, function (name, f, map) { return mapped(map, function () { return fn(name, f[0], f[1]); }); }); }
  function count(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  // ---- adding a file to the data that is there (only in the page: the inbox always replaces)
  // The rule is fixed per kind, so nobody decides anything: what the new file holds takes the place of the same thing in the
  // data showing (a month of chargeback, a person, a project, a CHR, a row of tickets) and everything else stays.
  function adder(unpack, pack, join) {
    return function (old, nw, name) {
      var before; try { before = old && old.rows && old.rows.length && old.cols ? unpack(old) : []; } catch (e) { before = []; }
      if (!before.length) return nw;
      var out = pack(name, join(before, unpack(nw))), cur = (nw.source || {}).currency || (old.source || {}).currency;
      if (cur && out.source) out.source.currency = cur;              // the currency a file named goes along
      return out;
    };
  }
  function addChargeback(old, nw) {                                  // the months of the new file take the place of the same months; the other months stay
    if (!old || !old.rows || !old.rows.length || !old.cols || !old.dims || !old.months) return nw;
    var KEYS = nw.cols.filter(function (k) { return k !== "month" && k !== "amount" && k !== "hours"; }), NONE = { manager: "No manager given", country: "Country not given", fc: "No finance controller given", wid: "No project ID given", vendor: "Not external", type: "Other" };
    var dims = {}, index = {}, pids = [], fresh = {}, groups = new Map();
    KEYS.forEach(function (k) { dims[k] = []; index[k] = new Map(); });
    nw.months.forEach(function (m) { fresh[m] = 1; });
    function ix(k, v, pid) {
      var key = k === "person" ? pid || v : v;
      if (!index[k].has(key)) { index[k].set(key, dims[k].length); dims[k].push(v); if (k === "person") pids.push(pid || ""); }
      return index[k].get(key);
    }
    function take(d, keep) {
      var c = colsOf(d), ids = d.personIds || [];
      d.rows.forEach(function (r) {
        if (!keep(r[c.month])) return;
        var key = [r[c.month]].concat(KEYS.map(function (k) { return ix(k, dimOf(d, c, r, k, NONE[k] || "Unassigned"), k === "person" ? ids[r[c[k]]] : null); }));
        var id = key.join("\u0001"), g = groups.get(id); if (!g) { g = { key: key, amount: 0, hours: 0 }; groups.set(id, g); }
        g.amount += +r[c.amount] || 0; g.hours += +r[c.hours] || 0;
      });
    }
    take(old, function (m) { return !fresh[m]; }); take(nw, function () { return true; });
    var list = Array.from(groups.values()).sort(function (a, b) {
      if (a.key[0] !== b.key[0]) return a.key[0] < b.key[0] ? -1 : 1;
      for (var i = 1; i < a.key.length; i++) if (a.key[i] !== b.key[i]) return a.key[i] - b.key[i];
      return 0;
    });
    var months = list.map(function (g) { return g.key[0]; }).filter(function (v, i, a) { return i === 0 || a[i - 1] !== v; }), lastM = months[months.length - 1];
    var at = {}; ["type", "place", "vendor", "person", "cc"].forEach(function (k) { at[k] = 1 + KEYS.indexOf(k); });
    var headcount = {}, everyone = new Set(), places = new Map(), vendors = new Map(), ccs = new Map();
    months.forEach(function (m) { headcount[m] = (fresh[m] ? nw.headcount : old.headcount || {})[m] || [0, 0]; });
    list.forEach(function (g) {
      var pid = pids[g.key[at.person]], t = dims.type[g.key[at.type]], v = dims.vendor[g.key[at.vendor]], cc = dims.cc[g.key[at.cc]], pl = dims.place[g.key[at.place]];
      if (pid) { everyone.add(pid); if (g.key[0] === lastM) { if (!places.has(pl)) places.set(pl, new Set()); places.get(pl).add(pid); } }
      if (t === "External" && v !== "Vendor not named" && v !== "Not external") vendors.set(v, (vendors.get(v) || 0) + g.amount);
      if (cc !== "Unassigned") ccs.set(cc, (ccs.get(cc) || 0) + g.amount);
    });
    function ranked(map) { return Array.from(map.entries()).sort(function (a, b) { return b[1] - a[1]; }); }
    return {
      source: { kind: "file", name: nw.source.name, org: nw.source.org, generated: nw.source.generated, range: months[0] + " to " + lastM, currency: nw.source.currency || (old.source || {}).currency || null,
        rowsRead: ((old.source || {}).rowsRead || 0) + (nw.source.rowsRead || 0), file: nw.source.file },
      months: months, dims: dims, personIds: pids, cols: ["month"].concat(KEYS, ["amount", "hours"]),
      workFromNames: !!(old.workFromNames && nw.workFromNames),
      rows: list.map(function (g) { return g.key.concat([round(g.amount, 2), round(g.hours, 1)]); }),
      headcount: headcount, peopleTotal: everyone.size, peopleByPlace: Array.from(places.entries()).map(function (e) { return [e[0], e[1].size]; }).sort(function (a, b) { return b[1] - a[1]; }),
      vendors: ranked(vendors).slice(0, 12).map(function (e) { return [e[0], round(e[1], 2)]; }),
      costCenters: ranked(ccs).map(function (e) { return [e[0], round(e[1], 2)]; })
    };
  }
  // The template of each file: the header row a reader fills in. Every name is one the readers know, so a filled template is read without a question.
  var CB_TEMPLATE = { period: "Month", amount_base: "Amount", total_hours: "Hours", resource_ref_pid: "Resource ID", resource_pid: "Resource name", competence_center: TW("{coe}"), resource_type: "Resource type",
    employee_type: "Employee type", location: "Location", country: "Country", management_scope_3: "Function", project_name: "Project", work_id: TW("{workId}"), work_type: "Work type",
    charged_cost_center: "FPC/CostCenter", vendor: "Vendor", resource_manager_pid: "Resource manager", finance_controller_pid: "Finance controller" };
  // What each kind of file is: the block of the page it fills, how it is named to the reader, and what the window says it holds.
  var KINDS = {
    inc: { add: adder(incUnpack, incPack, function (old, nw) { var seen = {}; nw.forEach(function (o) { seen[incKey(o)] = 1; }); return old.filter(function (o) { return !seen[incKey(o)]; }).concat(nw); }),
      adds: TW("Rows of the same year, type, {coe}, {cluster} and {workId} are replaced by this file's; every other row stays."), file: "run-support-template.xlsx", sheet: "Run Support",
      template: ["Year", "Type", TW("{coe}"), TW("{cluster}"), TW("{workId}"), "January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      block: "in-data", name: "tickets file", what: words(I_FIELDS), need: ["year", "type"], read: reads("inc", incRead), left: "no year (a total, a note)", twice: "rows came twice: their months were added",
      holds: function (d) { var m = d.cols.indexOf("m"), w = d.cols.indexOf("wid"); return [["Years", d.years.join(", ")], ["Rows", count(d.rows.length)], ["Tickets", count(Math.round(d.rows.reduce(function (s, r) { return s + r[m].reduce(function (a, b) { return a + b; }, 0); }, 0)))], ["Latest month", d.to], [TW("{workId+}"), String(Object.keys(d.rows.reduce(function (o, r) { if (r[w]) o[r[w]] = 1; return o; }, {})).length)]]; } },
    team: { add: adder(teamUnpack, teamPack, function (old, nw) { var seen = {}; nw.forEach(function (o) { seen[o.sesa] = 1; }); return old.filter(function (o) { return !seen[o.sesa]; }).concat(nw); }),
      adds: "A person already there (the same ID) is replaced by this file's row; everyone else stays.", file: "people-roster-template.xlsx", sheet: "People",
      template: [TW("{personId}"), "Name", TW("{coe}"), "Expertise", "Resource type", "Status", "Country", "Manager", "Leader", "Join date", "Leave date", "Work type"],
      block: "rs-data", name: "people roster", what: words(T_FIELDS), need: ["sesa"], read: reads("team", teamRead), left: "no ID (an empty row, a total)", twice: "IDs came twice: one row was kept for each",
      holds: function (d) { var a = d.cols.indexOf("active"); return [["People", count(d.rows.length)], ["Active", count(d.rows.filter(function (r) { return r[a]; }).length)], [TW("{coe+}"), String(d.dims.coe.length)], ["Countries", String(d.dims.country.length)], ["As of", d.asOf || "no date in the file"]]; } },
    plan: { add: adder(planUnpack, planPack, function (old, nw) { var k = function (o) { return o.project.toLowerCase() + "\u0001" + o.wid; }, seen = {}; nw.forEach(function (o) { seen[k(o)] = 1; }); return old.filter(function (o) { return !seen[k(o)]; }).concat(nw); }),
      adds: "A project already there (the same name and ID) is replaced by this file's lines; every other project stays.", file: "project-plan-template.xlsx", sheet: "Projects",
      template: ["Project", TW("{projectId}"), TW("{personId}"), "Name", TW("{coe}"), "Application", "Region", "Country", "Expertise", "Start date", "End date"],
      block: "pl-data", name: "project plan", what: words(L_FIELDS), need: ["project", "wid"], read: reads("plan", planRead), left: "no project name",
      holds: function (d) { var n = d.cols.indexOf("name"); return [["Projects", String(d.dims.project.length)], ["Lines", count(d.rows.length)], ["Project IDs", String(d.dims.wid.filter(function (w) { return w !== "No project ID yet"; }).length)], ["Open positions", count(d.rows.filter(function (r) { return r[n] === "Open position"; }).length)]]; } },
    chr: { add: adder(chrUnpack, chrPack, function (old, nw) { var seen = {}; nw.forEach(function (o) { seen[o.no] = 1; }); return old.filter(function (o) { return !seen[o.no]; }).concat(nw); }),
      adds: TW("A {chr} already there (the same number) is replaced by this file's row; every other {chr} stays."), file: "chrs-template.xlsx", sheet: TW("{chr+}"),
      template: [TW("{chr} number"), TW("{chr} details"), "GSC ID", "Region", "Domain", "System", "Country", "Consultant", "Developer", "Integration consultant", "Finance business partner", "HFM code", "Cost center", "Effort (days)", "Effort (EUR)", "Deployed date"],
      block: "ch-data", name: TW("list of {chr+}"), what: words(C_FIELDS), need: ["no", "date"], read: reads("chr", chrRead), left: "no number", twice: "numbers came twice: the first row was kept for each",
      holds: function (d) { var e = d.cols.indexOf("eur"), t = d.cols.indexOf("date"); return [[TW("{chr+}"), count(d.rows.length)], ["Deployed", d.from ? d.from + " to " + d.to : "no deployed date in the file"], ["Not deployed yet", count(d.rows.filter(function (r) { return !r[t]; }).length)], ["Effort", count(Math.round(d.rows.reduce(function (s, r) { return s + r[e]; }, 0))) + " " + codeOf(d)]]; } }
  };

  // ---- the reader's own uploads, kept in this browser only, for this copy of the page: one per kind of file
  // ---- any table as a page of its own (the owner chose "any spreadsheet as a new page"). A reader's own file, read in the app only:
  // nothing is built from it and no adapter reads it, so these rules stand here alone. Nobody decides anything: the table with
  // the most cells; its header is the first of the fullest rows on top; a column of figures is something to add up, unless its
  // name says it is a number that names something (an ID, a year, a code) or its figures are all years; the first column of
  // dates is the month; every other column is something to group and filter by. A row always counts as one ("Rows").
  var A_MONEY = /^(eur|usd|gbp|chf|inr|cny|jpy|cad|aud|brl|mxn|sek|nok|dkk|pln|sgd|hkd|aed|zar|k|m|bn|rs)$/i;
  var A_NAMING = /(^|[^a-z])(id|ids|no|nr|num|number|code|year|yr|zip|postcode|phone|sesa|sesaid|ref|key)([^a-z]|$)/i;
  // a column of dates is told by its name (raw exports say "Created", "Opened", "Resolved", "Posting date") or by text in it
  var A_DATE = /date|month|period|day|when|time|created|opened|closed|resolved|start|end|due|posted|booked|week/i;
  // a figure that is a share, a rate or an average says so in its name or its cells: it is averaged, never added up
  var A_AVG = /%|percent|\bpct\b|\brate\b|ratio|margin|average|\bavg\b|\bmean\b|score|index|satisfaction|\bnps\b|\bprice\b|per unit|unit cost|\b(hours|days|minutes|mins|weeks|time) to\b|duration|lead time|cycle time|response time|\bage\b/i;
  // a line that adds up the others (a total written into the file) is left out: the page adds up by itself
  var A_TOTAL = /^(grand\s+|sub-?\s?)?totals?\s*:?$|^(sum|overall)\s*:?$|\s(sub-?\s?)?total\s*:?$|^(grand|sub-?)\s?total\b/i;
  // beside months written across the columns, a column that adds them up (Total, FY, YTD, an average) is left out
  var A_ACROSS = /total|\bsum\b|^fy\b|ytd|full year|annual|average|\bavg\b/i, A_YEARCOL = /^(fiscal |calendar )?(year|yr)$/i;
  var A_KINDS = { month: 1, dim: 1, sum: 1, avg: 1, off: 1, word: 1 };      // word: a grouping by its own words, a day among them the day it is, never its month (step OP1: the names along a chart of a presentation file)
  // Months written across the columns (Jan, Feb, Mar... or Jan 2026, 2026-02), as a budget or a P&L is often kept: one row per
  // account, one column per month. By a fixed rule they become one month column and one figure, a row per account and month,
  // so the page counts by month as with any other file. The year of a heading without one is the row's own "Year" column, else
  // the year written in the title lines over the table or in the file's name, else this year (and the notes say so).
  // a heading that is a month -> { own: with its year ("2026-01") | null, mon: without one ("01") | null }, null where it is none
  function monthHead(c) {
    var t = text(c), own = null, bare; if (t === null || (typeof c === "number" ? !(c > 20000) : /^[0-9]+$/.test(t))) return null;
    own = month(typeof c === "number" ? c : t, null); if (own === null && typeof c !== "number") bare = month(t, 2000); return own !== null ? { own: own, mon: null } : bare ? { own: null, mon: bare.slice(5) } : null;
  }
  function across(name, above, head, body, named, under) {      // `under(a row, a column)`: what a merged cell over that row says in a column of names, else undefined (step FF2)
    var yc = -1, hint = null, at = [], seen = {};
    head.forEach(function (c, j) { var t = text(c); if (t !== null && A_YEARCOL.test(t)) yc = j; });
    above.concat([[stem(name)]]).some(function (r) { return r.some(function (c) { var m = /(?:^|[^0-9])((?:19|20)[0-9]{2})(?![0-9])/.exec(text(c) || ""); if (m) { hint = parseInt(m[1], 10); return true; } return false; }); });
    head.forEach(function (c, j) {
      if (j === yc) return;
      var m = monthHead(c); if (!m) return;
      var vals = [], nums = 0; body.forEach(function (r) { var v = j < r.length ? r[j] : null; if (text(v) !== null) vals.push(v); });
      var eu = european(vals); vals.forEach(function (v) { if (number(v, eu) !== null) nums++; });
      if (vals.length && nums / vals.length < 0.9) return;
      var key = m.own || "-" + m.mon; if (seen[key]) return; seen[key] = 1;
      at.push({ j: j, own: m.own, mon: m.mon, eu: eu });
    });
    if (at.length < 3) return null;
    var mine = {}; at.forEach(function (a) { mine[a.j] = 1; });
    var keep = [], dropped = [], width = head.length; body.forEach(function (r) { width = Math.max(width, r.length); });
    for (var j = 0; j < width; j++) {
      if (mine[j] || j === yc) continue;
      var t = text(head[j]);
      if (t !== null && A_ACROSS.test(t)) { dropped.push(t); continue; }
      keep.push(j);
    }
    var guessed = false, nowY = new Date().getFullYear();
    var title = above.map(function (r) { return r.map(text).filter(function (x) { return x !== null; }).join(" "); }).filter(function (x) { return x; })[0] || "";
    title = title.replace(/\bFY\s?[0-9]{2,4}\b|\b(19|20)[0-9]{2}\b/gi, "").replace(/\s+/g, " ").replace(/^[\s:,;-]+|[\s:,;-]+$/g, "");
    var label = title && title.length <= 30 && !/[0-9]{3,}/.test(title) ? title : "Value";
    var h2 = keep.map(function (k) { return head[k]; }).concat(["Month", label]), b2 = [];
    body.forEach(function (r) {
      var uy = yc >= 0 && under ? under(r, yc) : undefined, y = yc >= 0 ? number(uy !== undefined ? uy : yc < r.length ? r[yc] : null) : null; if (!(y >= 1900 && y <= 2100)) y = null;
      at.forEach(function (a) {
        var v = a.j < r.length ? r[a.j] : null; if (text(v) === null) return;
        var x = number(v, a.eu); if (x === null) return;
        var ym = a.own; if (!ym) { var yy = y || hint; if (!yy) { yy = nowY; guessed = true; } ym = yy + "-" + a.mon; }
        var nm = named && named.get(r) || {}; b2.push(keep.map(function (k) { var up = under ? under(r, k) : undefined; return up !== undefined ? up : nm[k] !== undefined ? nm[k] : k < r.length ? r[k] : null; }).concat([ym, x]));
      });
    });
    if (!b2.length) return null;
    return { head: h2, body: b2, n: at.length, label: label, dropped: dropped, year: yc >= 0 ? "row" : hint ? String(hint) : guessed ? String(nowY) : "", guessed: guessed };
  }
  // ---- Which rows are not counted (plan step U10; the owner's observation 93, chosen "Shown, not counted"): the lines over the
  // row of names (a title) and the rows that add up the others (a total, a sub-total, a grand total) are listed with their counts
  // and not counted, so figures are not doubled; nothing is left out without being said. With `count` on (the window's switch
  // "Count them") they are rows like any other: a title line first, each total where it stands. Values in, values out.
  //   rowsOut(above, body, count) -> { body, title, total, sub, grand, counted, kept: the title and total rows that are counted }
  // the one question whether a row adds up the rows over it (step R-Twice, F460, F497, F498; decision 10248): by a word for a total in one of its cells, or, where its sheet says so of its formulas (`body.adds`:
  // the rows that hold nothing but sums of the rows over them, PORTAL.cells.adds), without one. Asked of a file, a Save, a kept sheet's lines and, a cell at a time (`totalWord`), of a sheet being typed in
  function totalWord(t) { var x = typeof t === "string" ? text(t) : null; return x !== null && A_TOTAL.test(x); }
  function rowsOut(above, body, count) {      // `body.pages`: the names said again and the titles over them (`pagesIn`), no rows either; `body.cov`: which of them stand under a merged cell (`coversOf`): one under "Total" is a total too
    var cov = (body && body.cov) || null, adds = (body && body.adds) || null, pages = (body && body.pages) || null;
    var o = { body: [], title: 0, total: 0, sub: 0, grand: 0, counted: !!count, kept: [] }, tops = (above || []).filter(function (r) { return r && !blank(r); });
    o.title = tops.length;
    // a group's total row names its group ("North Total"): the rows over it, back to the one that says that name in the same column, are the group's, and those with nothing there
    // take it (`named`: a row -> { column: name }), where months across are turned into a list (F293: a chart by the group counted its first row alone)
    var groupOf = function (r, t) {
      var g = text(t.replace(/\b(?:sub-?\s?)?total\b:?/i, "")), c = r.findIndex(function (x) { return text(x) === t; }), i, l = [], x; if (g === null || c < 0) return;
      for (i = o.body.length - 1; i >= 0 && (x = text(c < o.body[i].length ? o.body[i][c] : null)) === null; i--) l.push(o.body[i]);
      if (i >= 0 && x === g && l.length) l.forEach(function (q) { o.named = o.named || new Map(); var m = o.named.get(q) || {}; m[c] = o.body[i][c]; o.named.set(q, m); });
    };
    if (pages) { o.again = pages.names; o.title += pages.title; }
    (body || []).forEach(function (r) {
      if (pages && pages.rows.has(r)) { if (count) { o.kept.push(r); o.body.push(r); } return; }
      var t = null; r.some(function (c) { var x = text(c); if (typeof c === "string" && x !== null && A_TOTAL.test(x)) { t = x; return true; } return false; }); if (t === null && adds && adds.has(r)) t = "Total"; var cv = t === null && cov && cov.get(r); if (cv) Object.keys(cv).some(function (c) { var x = typeof cv[c][0] === "string" ? text(cv[c][0]) : null; if (x !== null && A_TOTAL.test(x)) { t = x; return true; } return false; });
      if (t !== null) { if (/\bgrand\s*total/i.test(t)) o.grand++; else if (/sub-?\s?total/i.test(t)) o.sub++; else o.total++; if (!count) { groupOf(r, t); return; } o.kept.push(r); }
      o.body.push(r);
    });
    if (count) { o.body = tops.concat(o.body); o.kept = tops.concat(o.kept); }      // `kept`: the rows counted by the switch (they never decide what a column is)
    return o;
  }
  // ---- a list printed page by page (step R-Read-3, D107, decisions 10232 to 10234): a row under the names that says the whole line of names again, each in its own column and nothing beside them (two names at least; capitals and spaces
  // do not count), is no row where the file itself shows it: one of its names is a word over a column of figures or days, or no word of it is a value of its own column anywhere else ("Anna, Sales" twice in a list with no names is a row
  // twice). Never where the names hold a figure over figures (`figured`), nor, in a list of words, a code over codes (`asRow`): that is a row taken for the names. The lines over it that are the ones over the first names, place by place, go with it.
  // `was`: the line as the file said it again (`source.again`, as `lineAs` has it), so one heading typed anew or a column put in makes no row of the others; `by`: the lines of names of the
  // tables the sheet was found to hold, where the file wrote the same names over each (`namesBy`), so one typed anew in such a line makes no row of it either
  // -> { rows: a Set of such rows, names: how many say the names, title: how many are titles over them } | null: none, and everything is read as without the step
  function sameCells(a, b) { for (var j = 0, n = Math.max(a.length, b.length); j < n; j++) if (pgLow(text(j < a.length ? a[j] : null)) !== pgLow(text(j < b.length ? b[j] : null))) return false; return true; }
  function saysNames(head, rest, all) {      // whether a line like the names is no row: `rest` rows of the list, `all` every one of them, where words alone have to say it
    var on = []; head.forEach(function (v, j) { if (text(v) !== null) on.push(j); }); if (!rest.length || figured(head, rest, wideOf(head))) return false; var day = function (v) { return !figLike(v) && month(v, null) !== null; }, said = function (v) { return figLike(v) || day(v); };
    if (on.some(function (c) { var n = 0; if (!day(head[c])) return false; rest.forEach(function (r) { var x = c < r.length ? r[c] : null; if (text(x) !== null) n += day(x) ? 1 : -1; }); return n > 0; })) return false;      // a day over days: a row
    return on.some(function (c) { var n = 0; if (said(head[c])) return false; rest.forEach(function (r) { var x = c < r.length ? r[c] : null; if (text(x) !== null) n += said(x) ? 1 : -1; }); return n > 0; })
      || (!asRow([head].concat(rest), 0) && !all.some(function (r) { return on.some(function (c) { return c < r.length && r[c] != null && pgLow(text(r[c])) === pgLow(text(head[c])); }); }));
  }
  function notedOf(body, pages, n) { if (!pages || !n) return n; for (var i = body.length - 1; i >= 0 && !pages.rows.has(body[i]); i--); return Math.max(0, Math.min(n, body.length - i - 2)); }      // of `n` notes under a list the ones that are: a line right under names said again is a row of that page
  function namesBy(list, was, row) { var l = was ? list.filter(function (x) { return x && x.file && sameLine(x.file, was); }).map(row).filter(Boolean) : []; return l.length ? new Set(l) : null; }
  function pagesIn(above, head, body, was, by, wide) {      // `wide`: it is not known yet that the names stand here (`pagesOff`), so the lines over it have a say too
    var at = [], rows = new Set(), rest = [], j, i, k, w, v, had, is = false, title = 0, on = 0, W = null; for (j = head.length - 1, k = -1; j >= 0; j--) if (text(head[j]) !== null) { on++; k = j; } if (on < 2 || totalWord(head[k])) return null; j = k; w = pgLow(text(head[j]));
    for (i = 0; i < body.length; i++) { v = j < body[i].length ? body[i][j] : null; if (v == null) continue; if (v !== had) { had = v; is = pgLow(text(v)) === w; } if (is && sameCells(body[i], head)) { at.push(i); rows.add(body[i]); } }
    // the lines over it that are the ones over the first names, each at its place: never asked what a row says
    var tops = function (fn) { var on1 = new Set(at); at.forEach(function (i) { for (k = 1; k <= above.length && k <= i && !on1.has(i - k); k++) if (sameCells(body[i - k], above[above.length - k])) fn(body[i - k]); }); }, top = new Set();
    if (at.length) { tops(function (r) { top.add(r); }); rest = body.filter(function (r) { return !rows.has(r) && !top.has(r); }); if (!(was && sameLine(head, was)) && !saysNames(head, (wide = wide ? above.filter(function (r) { return r.filter(function (v) { return text(v) !== null; }).length > 1; }).concat(rest) : rest).slice(0, 200), wide)) { at = []; rows = new Set(); } }
    if (was && was.names && !sameLine(head, was)) { W = new Set(was.names); body.forEach(function (r, i) { for (var c = 0; c < r.length && (r[c] == null || r[c] === ""); c++); if (c < r.length && !rows.has(r) && (W.has(pgLow(text(r[c])).slice(0, 80)) || (was.months && monthHead(r[c]))) && sameLine(r, was)) { at.push(i); rows.add(r); } }); }
    if (by && by.size) body.forEach(function (r, i) { if (by.has(r) && !rows.has(r)) { at.push(i); rows.add(r); } });
    if (!at.length) return null;
    tops(function (r) { if (!rows.has(r)) { rows.add(r); title++; } });
    return rows.size < body.length ? { rows: rows, names: at.length, title: title } : null;
  }
  // the rows whose names are looked for (`twoHeads`, `asRow`), each line said again on a later page taken out, with the lines over it: else no column of the list holds one kind of cell. Only the first rows are ever asked for that
  // -> { rows, at: the place of each among `best` } | null; `best.off` which they are, for `asRow`
  function pagesOff(best) {
    var top = best.slice(0, 400), off = new Set(), c, p; for (c = 0; c < 25 && c < top.length - 1; c++) if (!off.has(top[c]) && (p = pagesIn(top.slice(0, c), top[c], top.slice(c + 1), null, null, true))) p.rows.forEach(function (r) { off.add(r); });
    if (!off.size) return null; var at = []; best.forEach(function (r, i) { if (!off.has(r)) at.push(i); }); best.off = off; return { rows: at.map(function (i) { return best[i]; }), at: at };
  }
  // ---- a note under the table (step RD1, F394, decision 10148): lines at the very end with one filled cell, words and no day, are no rows where the file itself says so, and nothing else makes them none: no row is ever lost to a look.
  // It says so by its one plain total, which closes the table; by the one empty line it has, before them; by the word a note begins with ("Note:", "Source:"; `A_NOTE`), where no other row says that or has a name alone; by the star
  // or dagger a heading or a cell over it refers to. A line with a second filled cell is a row, always; a line after a note that says nothing of itself is one, and then so is the note. Asked of a file alone, never of what a person
  // types; a source remembers its notes' words (`source.under`, where its sheet is kept as it stands, notes and all), so a Save finds them again. -> how many of the last rows are notes
  //   o: { lines(rows) -> the line of each in the file, was: the notes a source knows (a Save) }
  var A_NOTE = /^(?:notes?|n\.?b\.?|sources?|remarks?|footnotes?|disclaimer|remarques?|notas?|fuentes?|observaci(?:\u00f3n|ones)|anmerkung(?:en)?|hinweise?|quellen?)\s*:/i, A_STAR = /^([*\u2020\u2021]+)\s*\S/, A_CLOSED = /^(?:grand\s+)?totals?\s*:?$|^(?:sum|overall)\s*:?$/i;
  function note1(r) { return noteIn(r); }
  function noteIn(r) {      // the words of a line that has one filled cell, else null
    var at = -1, i, t; for (i = 0; i < r.length; i++) if (text(r[i]) !== null) { if (at >= 0) return null; at = i; } if (at < 0 || typeof r[at] !== "string") return null;
    t = clean(r[at]); return figLike(t) || month(t, null) !== null || A_TOTAL.test(t) ? null : t;
  }
  function notesUnder(head, body, o) {      // o.cov: which rows stand under a merged cell (`coversOf`): such a row says something of its own beside that cell, so it is a row
    var noteIn = o.cov ? function (r) { var q = o.cov.get(r); return q && Object.keys(q).some(function (c) { return text(q[c][0]) !== null; }) ? null : note1(r); } : note1;
    var from = body.length, n = 0, i, t, L; if (head.filter(function (c) { return text(c) !== null; }).length < 2) return 0;
    while (from > 1 && noteIn(body[from - 1]) !== null) from--; if (from === body.length) return 0;
    if (o.was) {      // a sheet saved: the notes it had, by their words, or written anew: marked as a note is, or with the first word it had. Any other line is a row, so a name typed there is never lost
      var was = o.was.slice(), low = function (w) { return String(w).split(/\s/)[0].toLowerCase(); }; for (i = body.length - 1; i >= from && was.length; i--) { var w = noteIn(body[i]).slice(0, 300); t = was.indexOf(w); if (t < 0) t = was.findIndex(function (x) { return A_NOTE.test(w) || low(x) === low(w); }); if (t < 0) break; was.splice(t, 1); n++; } return n;
    }
    var says = function (r, re) { return r.some(function (c) { return typeof c === "string" && text(c) !== null && re.test(text(c)); }); }, over = body.slice(0, from); if (over.every(function (r) { return says(r, A_TOTAL); })) return 0;      // nothing but totals over them: no table of which they could be the note
    var F = body[from - 1], at = F.findIndex(function (c) { return text(c) !== null; }), closes = from > 1 && typeof F[at] === "string" && A_CLOSED.test(text(F[at])) && F.some(function (c, k) { return k > at && figAt(F, k); });      // its first cell says Total, and it has a figure
    var begins = head.findIndex(function (c) { return text(c) !== null; }), first = function (r) { return r.findIndex(function (c) { return text(c) !== null; }) <= begins; };      // a line that begins further in is a row whose name is missing: neither a total nor an empty line over it makes it a note
    if (closes && body.slice(from).every(first) && over.filter(function (r) { return says(r, A_TOTAL); }).length === 1) return body.length - from;      // the one total of the table, under a row of it: with one for each group the next group may follow
    L = o.lines([head].concat(body)); var even = from > 1; for (i = 1; i <= from && even; i++) even = L[i] <= L[i - 1] + 1; L = L.slice(1);      // two rows at least, and no empty line between them nor over them: else one before the last says nothing
    var alone = over.some(function (r) { return noteIn(r) !== null; }), named = says(head, A_NOTE) || over.some(function (r) { return says(r, A_NOTE); });
    var star = function (t) { var m = A_STAR.exec(t), q = m && m[1]; return !!m && [head].concat(over).some(function (r) { return r.some(function (c) { var x = typeof c === "string" ? clean(c) : ""; return x.length > q.length && x.slice(-q.length) === q; }); }); };
    for (i = body.length - 1; i >= from; i--) {
      t = noteIn(body[i]); if ((even && L[i] > L[i - 1] + 1 && first(body[i])) || star(t) || (A_NOTE.test(t) && !named && !alone && body.slice(from, i).every(function (r) { return A_NOTE.test(noteIn(r)); }))) n++; else break;
    } return n;
  }
  // What a column is by the fixed rules, from its name and its words alone (`vals` its cells that hold something, `raw` their words): the first column of
  // dates is the month (`first`: none before it is); a column of figures is added up (averaged when it is a share or a rate), unless its name says it
  // names something or its figures are all years; a code is no figure; anything else groups. A rule of its own since step TE2c: the reader asks it of every
  // column, a sheet's heading of a column that is new there (`PORTAL.ingest.page.kindOf`)
  // Since step RD1 (docs/reference/ingest.md, "What a column's cells say"): days with words among them are days under any heading (`loose`, `daysAmong`), two currencies are no sum (`money`), and amounts under a heading that
  // says margin or per cent are added up (`rated`). `signs`: a workbook's number formats, a cell each
  function colKind(label, vals, raw, first, typed, signs) { factRun(vals); try { return colKind0(label, vals, raw, first, typed, signs); } finally { factRun(null); } }      // (step HF8) the column's cells in hand while it is asked what it is
  function colKind0(label, vals, raw, first, typed, signs) {
    var eu = european(vals), U = unitsOf(vals), unit = U.unit, nums = 0, years = 0, mons = 0, pcts = 0, given = 0, dfj = dayFirst(vals);
    vals.forEach(function (v) { var x = figure(v, eu, unit); if (x === null && typeof v === "string" && /%\s*$/.test(v) && number(v.replace(/%\s*$/, ""), eu) !== null) { x = number(v.replace(/%\s*$/, ""), eu); pcts++; } if (x !== null) { nums++; if (x === Math.floor(x) && x >= 1900 && x <= 2100) years++; } if (month(v, null, dfj) !== null) { mons++; if (typeof v === "string" && dayOf(v, dfj) !== null) given++; } });
    var share = nums / vals.length, textual = vals.some(function (v) { return typeof v === "string" && figure(v, eu, unit) === null && !/%\s*$/.test(v) && !SHORT.test(clean(v)); });
    var codes = 0; raw.forEach(function (t) { var m = /^([A-Za-z]{1,8})[-_ ]?[0-9]+$/.exec(t); if (m && !A_MONEY.test(m[1])) codes++; });
    // a column called a date where more than half of what is written is a day is dates, whatever words stand among them ("soon"): they keep their place (step IN2)
    var dated = (A_DATE.test(label) && given * 2 > vals.length) || mons / vals.length >= 0.9 && (A_DATE.test(label) || textual || vals.every(packedDay) || vals.some(function (v) { return padded(v) && v.indexOf(".") > 0; }));      // "01.2026" is a month under any heading, "00045123" none
    var loose = !dated && given > 0 && daysAmong(vals, dfj); if (loose) dated = true;
    var C = share >= 0.5 && !dated ? coinsOf(vals, signs) : { n: 0, codes: [] }, money = C.codes.length > 1, per = pcts * 2 > vals.length;
    return { eu: eu, unit: unit, two: U.two || money, money: money, said: money ? coinSaid(C.codes) : U.said, share: share, df: dfj, dated: dated, loose: loose, per: per, kind: dated && first ? "month" : dated ? "dim"      // a second date (Resolved beside Created) is no figure: it groups by its months
      : share >= 0.9 && !money && !vals.some(padded) && !A_NAMING.test(label) && years < nums && codes * 2 < vals.length ? (rated(label, { per: per, typed: typed, money: C.n * 2 > vals.length }) ? "avg" : "sum") : "dim" };
  }
  // days with words among them, whatever the heading (step RD1, F283): more than half of the cells are whole days, each written so that it can be nothing else (never eight digits, nor 3-4-25, which may be a part), and no other cell
  // holds a digit ("offen"; not 12, not 45.13.2026)
  // The half is counted of the cells that say something: one that only stands for a day not known yet ("tbc", "tbd", "?"; "-" and "n/a" are blanks everywhere) says neither yes nor no
  var LATER = { tbc: 1, tbd: 1, tba: 1, na: 1, "n.a.": 1, "(none)": 1, "?": 1, "??": 1, "--": 1, "tbc.": 1, "\u2013": 1, "\u2014": 1, "...": 1, "\u2026": 1 };
  function later(t) { return t.length < 7 && has(LATER, t.toLowerCase()); }
  function daysAmong(vals, df, few) {      // `few`: one day is enough (a column that holds days in its source)
    var n = 0, of = 0; return vals.every(function (v) { var t = typeof v === "string" ? clean(v) : ""; if (later(t)) return true; of++; if (month(v, null, df) === null) return !!t && !/[0-9]/.test(t); if (dayOf(v, df) !== null && !P_INT.test(t) && !/^[0-9]{1,2}-[0-9]{1,2}-[0-9]{2}$/.test(t)) n++; return true; }) && (few ? n > 0 : n * 2 > of);
  }
  // whether a column's words can be dates at all, before the whole rule is asked: no once more of them than `colKind` lets stand among dates are none (half). Each word is looked at once
  function mayDate(label, words) {
    var most = words.filter(function (w) { return !later(w); }).length * 0.5, seen = new Map(), no = 0, i, w, is; for (i = 0; i < words.length; i++) { w = words[i]; is = seen.get(w); if (is === undefined) seen.set(w, is = month(w, null, true) !== null || month(w, null, false) !== null); if (!is && !later(w) && ++no > most) return false; } return true;
  }
  // Whether a column is a rate, which is averaged and never added up: the reader's ONE rule of it (step RF2, decisions 9906 and 9907), asked of a file's column, a calculated one and a table typed on a
  // slide or a dashboard alike. By its name (`A_AVG`; a product, "Price \u00d7 Units", is none), or `of.per`, most of its cells written in per cent. Every per cent is one: neither what its figures come to
  // (five regions that grow by 20 % come to 100) nor a word such as share ("Market share %", "% of target") tells the parts of one whole from a rate; a person says it, by the column's Kind (`map.kinds`).
  // What it is made of comes first:
  //   `of.op`, `of.two`, `of.amount` (a calculated column): a product of two under the app's own words ("Price times Units") is a product; one added-up figure plus or minus another (Margin: Sales less
  //   Cost) an amount, unless its name says per cent
  //   `of.typed` (a table linked to no source, which has no Kind): a per cent, or a name that says a rate itself (`A_RATE`); a typed list of prices or scores has its total, and so has a column called a
  //   share, the one word of it, as such tables always had
  //   `of.money` (step RD1, F320): most cells carry a sign of money: under a heading whose only word for a rate is margin or per cent the cells say it first, and they are added up. Plain figures say nothing, whatever their size: the
  //   heading decides. A price, a score, an average or a rate of money stays averaged
  var A_SOFT = /margins?|%|percent(?:age)?|\bpct\b/gi;
  var A_PER = /%|percent|\bpct\b/i, A_RATE = /\brate\b|\bratio\b|\baverage\b|\bavg\b|\bmean\b/i;
  function rated(label, of) {
    of = of || {}; label = String(label); if (of.op === "*" && of.two) label = label.replace(/ (times|fois|por) /, " \u00d7 ");
    var per = !!of.per || A_PER.test(label);
    if (/^[+-]$/.test(of.op || "") && of.amount && !per) return false;
    if (of.typed && (/\bshares?\b/i.test(label) || (!per && !A_RATE.test(label)))) return false;
    if (of.money && !of.per && !A_AVG.test(label.replace(A_SOFT, " "))) return false;
    return !!of.per || (A_AVG.test(label) && label.indexOf(" \u00d7 ") < 0);
  }
  // the same of a column of typed cells: its heading and its words; one with nothing in it groups, as the reader has it
  function kindOf(label, words, first, typed) { var vals = [], raw = []; (words || []).forEach(function (v) { var t = text(v); if (t !== null) { vals.push(v); raw.push(t); } }); return vals.length ? colKind(text(label) || "", vals, raw, first !== false, typed).kind : "dim"; }
  // `map.kinds`, by a column's name as read: the kind the reader chose for it in the window that shows what was read
  // (month, dim: a grouping, sum: a figure added up, avg: a figure averaged, off: left out). Without it the fixed rules decide.
  // Every column of the file is listed and kept (plan step U10, the owner's observation 93, chosen "All listed and kept"): one empty
  // or the same on every row is a grouping that says so (`note`), a second date a grouping by its months; only the reader sets a
  // column to "Left out". Every grouping starts as a filter (`filter`, chosen "All on"). `map.count`: the switch that counts the
  // title and total rows (rowsOut above).
  // the row of names of a table (its rows that hold something): of the first 25 the first that holds the most
  function namesAt(best) {
    var top = best.slice(0, 25), full = 0, i; function filled(r) { var n = 0; r.forEach(function (c) { if (text(c) !== null) n++; }); return n; }
    top.forEach(function (r) { full = Math.max(full, filled(r)); }); for (i = 0; i < top.length; i++) if (filled(top[i]) === full) return i; return 0;
  }
  // ---- a row of names with an empty name, and a line one cell too long (step HF3, F337 and F338; docs/reference/ingest.md, "The row of names of a file"). `namesAt` is the rule, as it always was. It is
  // left only where the file itself proves it wrong (decision 10070), never for what a word means: a shape alone tells nothing ("Client,,Units" over "Ada,Rome,1" is cell for cell "Price list,,Weight" over
  // "Tea,Blend,100 g"), so where both readings hold the rule stands and the other line is handed over to be asked (10071)
  // whether a cell is a figure as a person reads it: a number, money, a per cent, a figure with its unit; never a day, a code or "3 Main Street"
  function figLike(v) { if (isNum(v)) return isFinite(v); if (typeof v !== "string") return false; var s = v.replace(/%\s*$/, ""); return (number(s, false) !== null || number(s, true) !== null) && unitAt(s) !== "?"; }
  function wordAt(r, c) { return c < r.length && text(r[c]) !== null && !figLike(r[c]); }
  function figAt(r, c) { return c < r.length && text(r[c]) !== null && figLike(r[c]); }
  function wideOf(r) { for (var c = r.length; c > 0; c--) if (text(r[c - 1]) !== null) return c; return 0; }
  function spaced(r) { var l = []; r.forEach(function (v, c) { if (typeof v === "string" && /^[ \t]+[^ \t]/.test(v)) l.push(c); }); return l; }      // the cells that begin with a space, as the second half of "Miller, Ann" does
  // a line one cell longer than the names (`W`) whose separator stood in a cell without quotes ("Miller, Ann,Bonn,5"): the two cells read as one, where one join alone can be meant, the one whose second half
  // begins with a space (decision 10072). Never a word that stands by itself where a figure belongs ("A2,pending,35,"). -> the row with the two as one, null where nothing is sure
  function joinedRow(r, W, sep) {
    var l = sep && wideOf(r) === W + 1 ? spaced(r) : [], c = l[0]; if (l.length !== 1 || !c || text(r[c - 1]) === null) return null;
    return r.slice(0, c - 1).concat([r[c - 1] + sep + r[c]], r.slice(c + 1));
  }
  // the columns among the first W that hold figures: more figures than words in the first 200 rows, a line one cell too long counted with its two cells as one, a longer one not at all (`words`: those that hold more words)
  function figCols(rows, W, sep, words) {
    var n = new Array(W).fill(0), out = []; rows.slice(0, 200).forEach(function (r) { r = joinedRow(r, W, sep) || r; if (wideOf(r) <= W) for (var c = 0; c < W; c++) n[c] += figAt(r, c) ? 1 : wordAt(r, c) ? -1 : 0; });
    n.forEach(function (v, c) { if (words ? v < 0 : v > 0) out.push(c); }); return out;
  }
  // the rows with each line one cell too long read so, where fewer of its cells stand where they do not belong then, a word under the figures or a figure under the words (`under`: the rows that say what the columns hold)
  function mended(rows, W, sep, under) {
    var figs = figCols(under, W, sep), texts = figCols(under, W, sep, true), n = function (l, at, r) { return l.filter(function (c) { return at(r, c); }).length; };
    return !sep || !figs.length ? rows : rows.map(function (r) {
      var j = joinedRow(r, W, sep); return j && n(figs, wordAt, j) + n(texts, figAt, j) < n(figs, wordAt, r) + n(texts, figAt, r) + (figAt(r, W) ? 1 : 0) ? j : r;
    });
  }
  // whether a row holds a figure where the rows under it hold figures; a year over figures that are none is a name ("2025" over 12, 7, 30)
  function aYear(v) { return /^\s*(?:19|20)\d\d(?!\d)/.test(String(v)); }
  function figured(r, under, W) {
    return figCols(under, W, "").some(function (c) { return figAt(r, c) && !(aYear(r[c]) && under.some(function (q) { return figAt(q, c) && !aYear(q[c]); })); });
  }
  // -> { at: the row the names are read from, others: the rows they may stand in as well (none: no question; one, seldom two or three), was: the row by the rule, rows: the first rows with a line too long read as it was meant, where that was sure }
  function twoHeads(best, sep) {
    var x = headsOver(best, sep), rows; if (x.others.length) return x;
    rows = x.rows || mended(best.slice(0, x.at + 201), wideOf(best[x.at]), spaced(best[x.at]).length ? "" : sep, best.slice(x.at + 1, x.at + 201));
    x.others = headsUnder(rows, x.at, rows.some(function (r, i) { return i > x.at && r !== best[i]; }) ? best : null); return x;
  }
  // a title as wide as the names is the fullest row before them ("Period,March,draft" over "Kind,Land,Pieces"): the row under it may be the names too where it has a word over every column of figures, none of them a value further
  // down, and no more than one name missing (of several such rows the last); and, where a line under it was mended (`moved`: the file's own rows), the first under it and the next one, where they hold figures and were not mended themselves. Never a plain list: its first row has figures there
  function headsUnder(rows, at, moved) {
    var l = [], z = at, filled = function (r) { return r.filter(function (v) { return text(v) !== null; }).length; }, full = filled(rows[at]), figs, may = function (c) { var r = rows[c]; if (c + 1 >= rows.length || (moved && spaced(r).length) || filled(r) < 2 || filled(r) + 1 < full) return false; figs = figCols(rows.slice(c + 1), Math.max(wideOf(rows[at]), wideOf(r)), ""); return figs.length > 0; };
    var says = function (i) { return may(i) && figs.every(function (c) { return wordAt(rows[i], c) && !rows.slice(i + 1).some(function (r) { return c < r.length && text(r[c]) === text(rows[i][c]); }); }); }, i;
    while (z < at + 4 && says(z + 1)) z++; if (z > at) l.push(z); if (moved) for (i = z + 1; i < 25 && i < rows.length; i++) if (says(i)) z = i;
    if (z > at && l.indexOf(z) < 0) l.push(z); if (moved) [at + 1, z + 1].forEach(function (i) { if (l.indexOf(i) < 0 && rows[i] === moved[i] && may(i) && figs.some(function (c) { return figAt(rows[i], c); })) l.push(i); });
    return l.slice(0, 3);
  }
  function headsOver(best, sep) {
    var was = namesAt(best), at = was, rows = best.slice(0, was + 201), one = { at: was, others: [], was: was }, k = -1, i; if (!was) return one;
    var filled = function (r) { return r.filter(function (v) { return text(v) !== null; }).length; }, slim = function (l, W) { return l.filter(function (r) { return wideOf(r) <= W; }).length; };
    // how far a row goes: in a delimited file its own separators say it; a sheet's or a table's row ends at its last filled cell, so there it goes as far as the table
    var all = 0, goes = function (r) { return sep ? r.length : all; }; rows.forEach(function (r) { all = Math.max(all, wideOf(r)); });
    // the fullest row is a line one cell too long, and the rows under it are only as wide as the lines before: it is no row of names; the rule is asked again of the rows as they were meant
    var under = rows.slice(was + 1), W = wideOf(rows[was]) - 1, J = joinedRow(rows[was], W, sep), out = false;
    if (J && !spaced(rows[0]).length && (!under.length || slim(under, W))) {
      var m = mended(rows, W, sep, under.length ? under : [J]); if (m[was] !== rows[was] && slim(m.slice(0, 25), W) === Math.min(25, m.length) && (!under.length || slim(m.slice(was + 1), W) * 2 > under.length)) { rows = m; one.rows = m; at = namesAt(rows); out = at === was; under = rows.slice(at + 1); }      // (another line too long that nothing can join: it stays as it was)
    }
    var H = rows[at], full = filled(H), wide = wideOf(H), some = H.some(figLike), end = { at: out ? was : at, others: [], was: was, rows: one.rows }, K, figs, texts, h, between, long = !!joinedRow(H, wide - 1, sep);
    var bare = function (r) { return !r.some(function (v) { return /:\s*$/.test(String(v == null ? "" : v)); }); };
    var may = function (r) { var n = filled(r); return !joinedRow(r, wideOf(r) - 1, sep) && (n > 1 && n * 2 >= full && bare(r)) || (n === 1 && full === 2 && goes(r) > 1 && some); };
    // (step FF1, F537) names of which two or more are missing: the row holds words in its first cells and nothing after them, and goes as far as the table ("Town,," over "Oslo,A,1"; five names over a list with a block of its own
    // beside it). Asked wherever the rule's row holds figures over figures, unless those are years over figures that are none; where it holds none, only where a word of it is a value further down
    var leads = function (r) { var n = filled(r); return n > 0 && wideOf(r) === n && !r.some(figLike) && bare(r) && !joinedRow(r, wideOf(r) - 1, sep); };
    var years = some && !figured(H, under, wide), few = false;
    var fits = function (r) { return !figs.some(function (c) { return wordAt(r, c); }); }, set = function (i) { K = rows[i]; W = wideOf(K); var q = [under.length ? under : rows.slice(i + 1, at + 1), long && W < wide ? W : Math.max(W, wide), long ? sep : ""]; figs = figCols(q[0], q[1], q[2]); texts = figCols(q[0], q[1], q[2], true); };
    // does the reading by row i hold? No row of it has a word where the figures stand or a figure where the words do, and the row by the rule is a row of it: as wide, or a column more that has no name, or a line one cell too long
    var holds = function (i) { set(i); h = (long && joinedRow(H, W, sep)) || H; between = rows.slice(i + 1, at).map(function (r) { return (long && joinedRow(r, W, sep)) || r; }); return between.every(fits) && !between.some(function (r) { return texts.some(function (c) { return figAt(r, c); }); }) && wideOf(h) <= (few ? goes(K) : W + 1) && (fits(h) || (some && wide === W + 1 && slim(under, W) * 2 > under.length)); };
    var same = function (a, b) { return clean(String(a)).toLowerCase() === clean(String(b)).toLowerCase(); }, words;
    // a word of the rule's row is a value of its own column, among others, in a row that is not the names said again
    var again = function () { words = h.map(function (v, c) { return c; }).filter(function (c) { return wordAt(h, c); });
      return (words.length > 1 && words.some(function (c) { return under.some(function (r) { return wordAt(r, c) && !same(r[c], h[c]); }) && under.some(function (r) { return wordAt(r, c) && same(r[c], h[c]) && words.some(function (x) { return !wordAt(r, x) || !same(r[x], h[x]); }); }); })); };
    // three names or more, each figure of theirs named, and beside them a block of its own that no row of names covers: it begins with a word after them, or a column with nothing in it parts the two, and it ends before the list does
    var apart = function () {
      var c = W, l, past = 0, out1 = function (r) { return wideOf(r) > W; }; if (W < 3 || wide < W + 2 || !figs.some(function (x) { return x < W; })) return false; while (c < wide && text(H[c]) === null) c++;
      if (c === W && !wordAt(H, c)) return false; l = under.map(out1); past = l.indexOf(false); return past >= 0 && l.indexOf(true, past) < 0;
    };
    // of the rows over it whose reading holds, the one with the fewest names missing; of two alike the one that goes as far as the table, then the one with a word over a column of figures; else the first
    // (where the rule leaves no row under the names, a row with a figure among the words is a row of the list, and one the last row is longer than says that this is a line too long, which nothing joins: the file stays refused)
    var none = !under.length, all1 = []; for (i = 0; i < at; i++) if (may(rows[i]) && holds(i) && !(none && (goes(K) < goes(H) || texts.some(function (c) { return figAt(K, c); })))) all1.push([filled(K) * 4 + (goes(K) >= wideOf(h) ? 2 : 0) + (figs.some(function (c) { return wordAt(K, c); }) ? 1 : 0), i]);
    all1.sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }); if (all1.length) k = all1[0][1];
    // (step FF1) none of them, or one that leaves a figure without a name: bare names may stand over it. Of several the one with the most names, of two alike the nearest to the table; but one that has every word of the list and
    // lacks only its figures ("Oslo,A," under "Town,,") is a row of it, where another stands over it. Asked with what was asked before;
    // read by it only where the file proves the rule's row a row of the list, else the rule's row stands (decision 10196)
    if (k >= 0) holds(k); if ((k < 0 || (some && figs.some(function (c) { return !wordAt(K, c); }))) && !long && !out && !none) {
      few = true; var all2 = [], row1 = function (i) { return texts.length > 1 && texts.every(function (c) { return wordAt(rows[i], c); }) ? 1 : 0; }; for (i = (k < 0 ? at : k) - 1; i >= 0; i--) if (leads(rows[i]) && holds(i) && ((some && !years) || again())) all2.push([row1(i), -filled(rows[i]), all2.length, i]);
      all2.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; });
      if (all2.length) {
        var k2 = all2[0][3], sure; holds(k2); sure = between.every(function (r) { return text(r[0]) !== null || (texts.some(function (c) { return wordAt(r, c); }) && figs.some(function (c) { return figAt(r, c); })); }) && (again() || apart());
        return { at: sure ? k2 : at, others: [at].concat(all2.map(function (x) { return x[3]; }), all1.map(function (x) { return x[1]; })).filter(function (n, x, l) { return n !== (sure ? k2 : at) && l.indexOf(n) === x; }).slice(0, 3), was: was, rows: one.rows, few: 1 };
      }
      few = false;
    }
    if (k < 0) return end; holds(k);
    // the file proves the rule's row to be no row of names: it is that row of a list, as wide as the names, and
    var proved = again(), whole = words.length > 1 && under.some(function (r) { return words.every(function (c) { return wordAt(r, c); }) && figs.every(function (c) { return figAt(r, c); }); }), named = figs.length > 0 && figs.every(function (c) { return wordAt(K, c); });
    // by the rule there is no row under the names at all, and the file would be refused: it is read by that row, and a row over it and the first under it, which may be the names as well, are asked
    if (!out && none) return some || between.length ? { at: k, others: all1.map(function (x) { return x[1]; }).filter(function (n) { return n < k || n === k + 1; }).slice(0, 2), was: was, rows: one.rows } : end;
    if (!out && fits(h) && wideOf(h) <= W) out =
      // rows of the same table stand over it, under a row that names each of its figures: figures where the figures stand, or every word in its place and only the figures left empty, where a whole row of the table stands under it (`whole`);
      (some && named && slim(under, W) > 0 && between.some(function (r) { return figs.some(function (c) { return figAt(r, c); }) || (whole && words.every(function (c) { return wordAt(r, c); })); }))
      // or a word of it is a value further down (`again`)
      || ((named || (!figs.length && !between.length)) && proved);
    var less = filled(K), far = wideOf(h), next = between[0];
    // the rule's row may be the names too: it stands, and that row is asked, with one or two between where they hold as well and have no more names missing (a title over names one of which is left empty): the first
    // under it, and where the title is narrower than the table the first that is not, else the last
    if (!out) {
      for (i = k + 1; W < far && i < at - 1 && wideOf(rows[i]) < far;) i++;
      return { at: at, others: [k].concat([k + 1, i].filter(function (n, x, l) { return n > k && n < at && l.indexOf(n) === x && filled(rows[n]) >= less && goes(rows[n]) >= far && holds(n); })), was: was, rows: one.rows };
    }
    // it is a row of the list: the names are read from that row, and the first under it is asked, which may be the names as well under a title ("Shop,,Sales" over "North,a," is cell for cell "Price list,,pieces" over "Kind,Land,")
    return { at: k, others: next ? [k + 1] : [], was: was, rows: one.rows };
  }
  // which lines of a sheet's words are rows (step TE2d: a data source's page shows the sheet itself, and says of its rows what the record says): `rows` the lines that hold something, the
  // names among them -> { at: the line of each row in its order, tot: the lines that add up those over them (step R-Twice), across: whether they are turned (months across the columns), so a line is no row of the record }
  // the rows a Save found to add up by their formulas alone, by their places among its lines (`source.adds`), laid on a list of rows for `rowsOut` (step R-Twice)
  function addsOf(body, rows, l) { if (Array.isArray(l) && l.length) body.adds = new Set(l.map(function (i) { return rows[i]; })); }
  function linesOf(name, rows, count, head, of1) {      // `of1`: the source the rows are of, which knows how many notes stand under its table (step RD1)
    var tb1 = of1 && of1.source && of1.source.table; if (tb1 && tb1.c && tb1.r && tb1.r[1] < rows.length) {      // (step R-Read-1) of several tables on the sheet the one the source is read by
      var C1 = cutTo(rows, { r0: tb1.r[0], r1: tb1.r[1], c0: tb1.c[0], c1: tb1.c[1] }), keep = [], R1 = [], s1 = of1.sheet || {}, L1; C1.forEach(function (r, i) { if (r.length && !blank(r)) { keep.push(i); R1.push(r); } });
      L1 = linesOf(name, R1, count, keep.indexOf(head) >= 0 ? keep.indexOf(head) : undefined, { typed: R1, source: { under: of1.source.under, again: of1.source.again, rows: of1.source.rows, adds: of1.typed === rows ? (of1.source.adds || []).map(function (i) { return keep.indexOf(i); }).filter(function (i) { return i >= 0; }) : null }, sheet: { mg: s1.mg, at: keep.map(function (i) { return s1.at ? s1.at[i] : i; }) } }); return { at: L1.at.map(function (i) { return keep[i]; }), across: L1.across, tot: null };      // (`tot` null: which rows of the other tables hold a word for a total is not asked here, step R-Twice)
    }
    var hi = headIn(rows, head), body = rows.slice(hi + 1), un = !count && of1 && of1.source && of1.source.under, k1 = (of1 && of1.sheet) || {}, cov = k1.mg && k1.mg.length ? coversIn(rows, hi, coversOf(Object.assign(rows.slice(), { no: k1.at || null, mg: k1.mg }))) : null, pages = body.length ? pagesIn(rows.slice(0, hi), rows[hi], body, of1 && of1.source && of1.source.again, of1 && of1.typed === rows && of1.source && of1.source.again && of1.source.tables ? namesBy((of1.source.tables.list || []).map(function (x) { return x.box && x.keys && { file: x.keys.map(function (w) { return pgFile(x, w); }), h: x.box[4] }; }), of1.source.again, function (x) { return rows[k1.at ? k1.at.indexOf(x.h) : x.h]; }) : null) : null, own = pages ? body.filter(function (r) { return !pages.rows.has(r); }) : body, cut = un && body.length ? notedOf(body, pages, notesUnder(rows[hi], own, { was: un, cov: cov })) : 0; if (cut) { own = own.slice(own.length - cut); body = body.filter(function (r) { return own.indexOf(r) < 0; }); }
    if (cov) body.cov = cov; if (of1 && of1.typed === rows) addsOf(body, rows, of1.source && of1.source.adds);      // (its own kept lines alone: of a sheet being typed in the sheet knows them itself)
    if (pages) body.pages = pages; var ro = rowsOut(rows.slice(0, hi), body, !!count), was0 = pages && !count && of1 && of1.typed === rows && of1.source && of1.source.rows, of = new Map(); if (was0 > ro.body.length) { delete body.pages; was0 = rowsOut(rows.slice(0, hi), body, false); if (was0.body.length === of1.source.rows) ro = was0; }      // (a source kept before step R-Read-3 whose record counts the lines that say its names again: it stands as it was until its next Save or file)
    rows.forEach(function (r, i) { of.set(r, i); });
    return { at: ro.body.map(function (r) { return of.get(r); }), tot: ro.body.length < body.length ? (function (S) { return body.filter(function (r) { return !S.has(r); }).map(function (r) { return of.get(r); }); })(new Set(ro.body)) : [], across: !!across(name, rows.slice(0, hi), rows[hi], ro.body) };
  }
  // the row of names as it is told (step SV1: `map.head`, its place among the rows that hold something: a save knows it, PORTAL.sources.headRow), else as it is found
  // a line of names as it is kept with a source (step HF3, `source.line`), so that the same line is known again in a newer file: its words, those left empty left out, and three months or more across it as one
  // mark, for the next file has a month more -> { names, months: 1 | 0 }; `sameLine`: whether a row is that line, whatever the order of its columns
  function lineAs(r) {
    var l = [], w = [], m = {}; r.forEach(function (c) { var t = text(c), q = t === null ? null : monthHead(c); if (t === null) return; t = pgLow(t).slice(0, 80); l.push(t); if (q) m[q.own || q.mon] = 1; else w.push(t); });
    var on = Object.keys(m).length > 2; return { names: (on ? w : l).slice(0, 400), months: on ? 1 : 0 };
  }
  function sameLine(r, line) { var a = lineAs(r), b = line && Array.isArray(line.names) ? line.names : []; return a.names.length + a.months > 0 && a.months === (line.months ? 1 : 0) && a.names.slice().sort().join("\n") === b.slice().sort().join("\n"); }
  // `lineAs` as a source keeps it: `by` stands where it was asked about and has a row over it, or names a table two or more of whose names are missing (`few`, step FF1); such a line without it, met where the reader asks
  // now, was taken in silence and chosen by nobody, so the file is asked (F538)
  function lineKept(r, by) { var l = lineAs(r); if (by) l.by = 1; return l; }
  // the columns' names as they are read off a row: one left empty by its place, one that stands twice with a number. `left`: the columns that are none of the table
  function labelsOf(r, W, left) {
    var used = {}, out = [], j, n, t, b; for (j = 0; j < W; j++) { out.push(null); if (left && left.indexOf(j) >= 0) continue; b = t = (text(r[j]) || "Column " + (j + 1)).replace(/\s+/g, " ").slice(0, 60); n = 1; while (used[t.toLowerCase()]) t = b + " " + (++n); used[t.toLowerCase()] = 1; out[j] = t; } return out;
  }
  // (step FF1, F538) a source whose names were a row of the list meets a file read by its names: that row, found in the file by all it says, says which column is which; where it is gone or changed,
  // the places do, if the file is as wide and each name that is a figure stood over figures, which no figure names here
  // -> [[the name the source has in small letters, the name in this file, the name as the source writes it]], null where nothing says so. `heads`: the source's names
  function turnedOf(rows, hi, W, heads) {
    var now = labelsOf(rows[hi], W), low = now.map(pgLow), H = heads.map(pgLow), word, i, l, of; if (!H.length || H.every(function (t) { return low.indexOf(t) >= 0; })) return null;
    of = function (r) { l = labelsOf(r, W).map(pgLow); return H.every(function (t) { return l.indexOf(t) >= 0; }); }; word = heads.filter(function (t) { return !figLike(t); }).map(pgLow)[0];
    for (i = 0; i < rows.length; i++) if (i !== hi && (word === undefined || rows[i].some(function (c) { return typeof c === "string" && c.length < 200 && pgLow(c) === word; })) && of(rows[i])) return H.map(function (t, i) { return [t, now[l.indexOf(t)], heads[i]]; });
    var fig = heads.map(function (t) { return figLike(t) || figLike(t.replace(/ \d+$/, "")); });      // ("45 2": the second of two columns named 45)
    if (H.length !== W || fig.indexOf(true) < 0) return null; l = figCols(rows.slice(hi + 1), W, "");
    return fig.every(function (f, c) { return f === (l.indexOf(c) >= 0) && !(f && figAt(rows[hi], c)); }) ? H.map(function (t, c) { return [t, now[c], heads[c]]; }) : null;
  }
  // (step R-Read-2, F538) whether the row the source's names were read from, in silence, is a row of the list by the way one of its cells is written, though no word of it comes again: a day over a column of days, or a code written as
  // every code under it ("P-001" over "P-002"; one letter alone over single letters; a total and a note under the table are no rows of it). No name is written so. Words and plain figures say nothing: "Client,30,60,90" under a title is cell for cell "Oslo,5,6,9" under "Town" (decision 10229)
  function asRow(rows, hi) {
    var code = function (v) {
      var t = typeof v === "string" ? clean(v) : ""; if (!t || t.length > 40 || figLike(t)) return "";
      return /^[^\W\d_]$/.test(t) ? "a" : /\d/.test(t) && /[A-Za-z]/.test(t) && !/\s/.test(t) ? t.replace(/[0-9]+/g, "9").replace(/[a-z]/g, "a").replace(/[A-Z]/g, "A") : "";
    };
    var under = rows.slice(hi + 1, hi + 201).filter(function (r) { return !(rows.off && rows.off.has(r)) && !r.some(totalWord) && r.filter(function (x) { return text(x) !== null; }).length > 1; }), day = function (v) { return typeof v === "string" && !figLike(v) && dayOf(v, true) !== null; };
    return rows[hi].some(function (v, c) { var is = day(v) ? day : code(v) ? function (x) { return code(x) === code(v); } : null, l = is ? under.map(function (r) { return c < r.length ? r[c] : null; }).filter(function (x) { return text(x) !== null; }) : []; return l.length > 1 && l.every(is); });
  }
  // ---- several tables on one sheet (step R-Read-1, D88 and F295, decisions 10200 to 10204; docs/reference/ingest.md, "A sheet that holds two tables"). `tablesIn(t)` -> { sure, list: [{ r0, r1, c0, c1: a table's box, by its
  // place in `t`, h: its row of names, names: their words, n: how many cells hold something }] } | null: one table. Side by side a column with nothing in it parts them, one under the other a row with nothing in it; that alone tells
  // nothing (a list with an empty column in its middle is one list), so each has a row of names of its own, every column named by a word, over figures, and the file proves them two (`sure`, 10200):
  //   side by side: the names of the one stand lower than the other's, and every line of it down to them stands beside a row of the other with a figure of its own; or the one at the right ends with a Total that adds up its own figures, beside a row
  //   of the one at the left, which goes on below; or tables under each other stand beside one that stood over the empty row and goes on
  //   one under the other: words stand under figures or figures under words in a column of both, and the lower one's figures under no figures (or one of them under nothing at all); or nothing at all
  //   stands over its columns
  // Each of them is only what no single list looks like: a Total at the left is the whole list's, whatever stands beside it, a next section may begin with words, in a later column, or turn a column, and a list printed by pages says its names again, one of them otherwise
  // Nor are a few facts over a list one ("Department, North / Cost centre, 4100"), whose names stand in one line with those of its other columns
  // Where nothing proves it (two side by side with their names in one row, of one length or not: cell for cell one list in two groups of columns, the last ones not filled yet; a title and names under a list: cell for cell a section and its first row, "Cid, pending") the sheet is read as one, as ever, and the tables are handed over to be chosen (`sure` false, 10201).
  // PORTAL.cells.tables finds the tables of a sheet in hand for a formula by every empty column and row, which here would cut a list in two; and it reads the sheet's own model, which the reading worker has not
  function tablesIn(t) {
    var n = t.length, PL = t.no || null, gi = 0, W = 0; if (!PL && t.gap && t.gap.length) PL = t.map(function (r, i) { while (gi < t.gap.length && t.gap[gi] <= i) gi++; return i + gi; });
    var place = function (i) { return PL ? PL[i] : i; }, some = function (v) { return v != null && v !== "" && (typeof v !== "string" || /\S/.test(v)); }, name1 = function (v) { return text(v) !== null && (!figLike(v) || aYear(v)); }, low = function (v) { return pgLow(text(v)); };
    var count = function (r, b) { var k = 0; for (var c = b.c0; r && c <= b.c1 && c < r.length; c++) if (some(r[c])) k++; return k; }, total = function (r, b) { for (var c = b.c0; r && c <= b.c1 && c < r.length; c++) if (typeof r[c] === "string" && A_TOTAL.test(text(r[c]) || "")) return true; return false; };
    // the runs of columns of a box that hold something, and its rows that do
    // (a sheet is gone through for a proof and once more for what may be offered, whole and by its groups of columns: what a piece of it said is kept, so a sheet of many sections is not read over and over; nothing changes what these give)
    var once = function (fn) { var had = new Map(); return function (b) { var a = b.r0 * 67108864 + b.r1, c = b.c0 * 16384 + b.c1, m = had.get(a), x; if (!m) had.set(a, m = new Map()); x = m.get(c); if (x === undefined) m.set(c, x = fn(b)); return x; }; };
    var runs = once(function (b) {
      var left = [], on = [], out = [], i, k, r; for (k = b.c0; k <= b.c1; k++) left.push(k);
      for (i = b.r0; i <= b.r1 && left.length; i++) { r = t[i]; if (r) for (k = left.length - 1; k >= 0; k--) if (left[k] < r.length && some(r[left[k]])) on.push(left.splice(k, 1)[0]); }
      on.sort(function (x, y) { return x - y; }).forEach(function (c) { var g = out[out.length - 1]; if (g && g.c1 === c - 1) g.c1 = c; else out.push({ r0: b.r0, r1: b.r1, c0: c, c1: c }); }); return out;
    });
    var lines = function (b) { var l = []; for (var i = b.r0; i <= b.r1; i++) { var r = t[i]; if (r) for (var c = b.c0; c <= b.c1 && c < r.length; c++) if (some(r[c])) { l.push(i); break; } } return l; };
    var hull = function (b) { var g = runs(b), l; if (!g.length) return b; b = { r0: b.r0, r1: b.r1, c0: g[0].c0, c1: g[g.length - 1].c1 }; l = lines(b); b.r0 = l[0]; b.r1 = l[l.length - 1]; return b; };
    var named = function (r, b) { var had = {}, c, w; for (c = b.c0; c <= b.c1; c++) { if (!r || c >= r.length || !some(r[c])) continue; if (!name1(r[c]) || had["~" + (w = low(r[c]))]) return false; had["~" + w] = 1; } return true; };
    // a box as a table: its row of names, the first of its rows with every column filled (`strict`), else one with half of them; null where it has none, or no figure under them
    var table = once(function (b) {
      var w = b.c1 - b.c0 + 1, l, i, h = -1, strict = false, k, q, u, figs = [], words = []; if (w < 2) return null; l = lines(b); if (l.length < 2) return null;
      for (i = 0; i < l.length - 1 && i < 25; i++) if (count(t[l[i]], b) === w) { strict = named(t[l[i]], b); if (strict) h = i; break; }
      if (h < 0) for (i = 0; i < l.length - 1 && i < 25; i++) { k = count(t[l[i]], b); if (k > 1 && k * 2 >= w) { if (named(t[l[i]], b)) h = i; break; } }
      if (h < 0 || l.length - h < 3) return null; u = l.slice(h + 1); for (k = b.c0; k <= b.c1; k++) { q = 0; u.slice(0, 200).forEach(function (r) { q += figAt(t[r], k) ? 1 : wordAt(t[r], k) ? -1 : 0; }); if (q > 0) figs.push(k); else if (q < 0) words.push(k); }
      if (figs.some(function (k) { return aYear(t[l[h]][k]) && u.some(function (i) { return aYear((t[i] || [])[k]); }); })) return null;      // a year over years is a row of the list
      return figs.length ? { b: b, l: l, i: h, h: l[h], strict: strict, figs: figs, words: words, names: t[l[h]].slice(b.c0, b.c1 + 1).filter(some).map(low) } : null;
    });
    var row = function (T, i) { return count(t[i], T.b) * 2 >= Math.max(3, T.b.c1 - T.b.c0 + 1) && !total(t[i], T.b); };      // a row of the table, no Total, no note
    var amount = function (v) { if (isNum(v)) return isFinite(v) ? v : null; if (typeof v !== "string") return null; var x = number(v.replace(/%\s*$/, ""), false); return x !== null ? x : number(v.replace(/%\s*$/, ""), true); };
    // whether a name of `Y`, in one of the columns `ks`, is said again in its own column by a row of the tables `Ts`: then it is a word of the list ("open", "late"), no name
    var again = function (Y, ks, Ts) { return ks.some(function (k) { var w = low(t[Y.h][k]); return Ts.some(function (T) { return T.l.some(function (i) { return i > T.h && k < t[i].length && some(t[i][k]) && low(t[i][k]) === w; }); }); }); };
    var tables = function (b) { return runs(b).map(table).filter(Boolean); };
    // a row of the table that says something of its own: a word in a column of names and a figure, no year, in one of figures; no Total, no second line of a heading ("Name, 2025"), no footer ("Net", 10)
    var full = function (T, i) { var r = t[i]; return !!r && !total(r, T.b) && T.words.some(function (k) { return wordAt(r, k); }) && T.figs.some(function (k) { return figAt(r, k) && !aYear(r[k]); }) && !T.figs.some(function (k) { return wordAt(r, k); }); };
    // whether the figures of row `z` add up what stands over it: in one column of figures at least, never nought
    var adds = function (T, z) { return T.figs.some(function (k) { var a = 0, n = 0, v = t[z] && k < t[z].length ? amount(t[z][k]) : null; if (!v) return false; T.l.forEach(function (i) { var q = i > T.h && i < z && !total(t[i], T.b) && k < t[i].length ? amount(t[i][k]) : null; if (q !== null) { a += q; n++; } }); return n > 1 && Math.abs(a - v) <= 0.006 * n; }); };
    // the table at the right (`S`) ends with a Total that adds up its own figures, beside a row of the one at its left, whose rows it does not add up and which goes on below. A Total at the left may be the whole list's, whatever stands
    // beside it ("EUR", an average); a "Total" that adds up nothing is a word ("Total loss"). That a table ends is no proof: a list whose last columns are filled for its first rows only ("Refund reason", "Refund") is the same (10201)
    var ends = function (S, G) { var z = S.l[S.l.length - 1]; return S.strict && G.strict && S.b.c0 > G.b.c1 && total(t[z], S.b) && adds(S, z) && full(G, z) && !adds(G, z) && G.l.some(function (i) { return i > z; }); };
    // the names of `V` stand lower than those of `U`, and every line of it from its first cell down to its names stands beside a row of `U` that carries a figure of its own (a word and a figure, or a Total and its sum). That proves two: a list
    // has one line of names over its whole width, so beside its names stand names, or nothing where a column has none, never a row with its figure. Rows of `U` further up prove nothing: they may be facts over the list ("Cost centre, 4100")
    var lower = function (U, V) {
      var own = function (i) { return full(U, i) || (total(t[i], U.b) && U.figs.some(function (k) { return figAt(t[i], k) && !aYear(t[i][k]); })); };
      return U.words.length > 0 && V.words.length > 0 && V.l.slice(0, V.i + 1).every(function (i) { return i > U.h && own(i); }) && U.l.some(function (i) { return i > U.h && (U.b.c0 < V.b.c0 ? i <= V.h : i < V.h) && full(U, i); }) && !again(V, V.figs.concat(V.words), [V]);
    };
    var beside = function (x, y, weak) {
      var px = under(x, weak), py = under(y, weak), X = table(hull(px[0])), Y = table(hull(py[0])), one = function (P, G) { return P.length > 1 && G.strict && P.slice(1).some(function (p, i) { return G.h <= P[i].r1 && G.l.some(function (r) { return r > P[i].r1 && r <= p.r1 && row(G, r); }); }); }; if (!X || !Y) return false;
      if (weak) return X.strict && Y.strict && X.words.length > 0 && Y.words.length > 0;
      if (X.strict && Y.strict && X.h !== Y.h && (X.h < Y.h ? lower(X, Y) : lower(Y, X))) return true;
      return one(py, X) || one(px, Y) || ends(Y, X);
    };
    // whether the rows of `B` are a table of their own under the tables `up` of the box `over0`: every group of its columns that stands under something is one (a title of one cell apart), else it is the list's next section with something beside it
    var below = function (up, over0, B, weak) {
      var on0 = over0.on = over0.on || {}, seen = 0, bare = function (k) { for (var i = over0.r0; !on0[k] && i <= over0.r1; i++) if (t[i] && k < t[i].length && some(t[i][k])) on0[k] = 1; return !on0[k]; };      // (what is over it only grows: a column found to hold something is not looked through again)
      if (weak) return tables(B).some(function (Y) { return Y.strict && apart(Y, up, bare, true); });
      return runs(B).every(function (g) { var Y = table(g), k, on = 0; if (Y && Y.strict && apart(Y, up, bare, false)) { seen++; return true; } for (k = g.c0; k <= g.c1; k++) if (!bare(k)) on++; return (!on && seen > 0) || (g.c0 === g.c1 && lines(g).length === 1); }) && seen > 0;      // (a column alone at the left of the lower names is the list's first one, never a remark)
    };
    // one of them under those over it: nothing at all stands over its columns; or a column of words above holds figures alone here (or the other way
    // round) while its own figures stand under no figures, or one of them under nothing at all. Its names are then no words of the list: a section's first row ("Cid, pending") reads as a row of names, and a column of a list may turn too
    var apart = function (Y, up, bare, weak) {
      var over = up.filter(function (X) { return X.b.c0 <= Y.b.c1 && Y.b.c0 <= X.b.c1; }), X = over[0], say, k, kind = function (T, k, fn) { return T.l.slice(T.i + 1, T.i + 201).every(function (i) { return !some(t[i][k]) || total(t[i], T.b) || fn(t[i], k); }); };
      if (!X) { for (k = Y.b.c0; k <= Y.b.c1; k++) if (!bare(k)) return false; return up.length > 0; } if (weak) return true;
      say = Y.names.filter(function (w) { return X.names.indexOf(w) >= 0; }).length; if (!Y.words.length || !X.words.length || (say === X.names.length && say === Y.names.length)) return false;
      if (!Y.figs.some(bare) && !Y.figs.every(function (k) { return X.words.indexOf(k) >= 0; })) return false;
      for (k = Y.b.c0; k <= Y.b.c1; k++) if (((X.words.indexOf(k) >= 0 && Y.figs.indexOf(k) >= 0 && kind(X, k, wordAt) && kind(Y, k, figAt)) || (X.figs.indexOf(k) >= 0 && Y.words.indexOf(k) >= 0 && kind(X, k, figAt) && kind(Y, k, wordAt))) && !again(Y, [k], [X, Y])) return true;
      return false;
    };
    // a box parted by its empty rows, or by its empty columns: the pieces that are tables of their own, what is none stays with the piece before it
    function under(b, weak) {
      var l = lines(b), out = [], cur = null, up = null, tries = 0, i, from = 0, put = function (a, z) {
        var p = { r0: l[a], r1: l[z], c0: b.c0, c1: b.c1 }; if (!cur) { cur = p; return; }
        if ((!up || !up.length) && tries < 40) { up = tables(cur); if (!up.length) tries++; } if (up && up.length && z > a && below(up, cur, p, weak)) { out.push(cur); cur = p; up = null; tries = 0; } else { cur.r1 = p.r1; if (p.r1 - cur.r0 < 2000) up = null; }      // (what was over it is looked at again with the section it grew by: facts alone would be another table than the list under them)
      };
      for (i = 1; i <= l.length; i++) if (i === l.length || place(l[i]) - place(l[i - 1]) > 1) { put(from, i - 1); from = i; } if (cur) out.push(cur); return out;
    }
    function aside(b, weak) { var out = [], of = []; runs(b).forEach(function (g) { var p = out[out.length - 1]; if (p && !of.some(function (x) { return x.c1 > x.c0 && g.c1 > g.c0 && beside(x, g, weak); })) { p.c1 = g.c1; of.push(g); } else { out.push(Object.assign({}, g)); of = [g]; } }); return out; }
    function parted(b, weak, deep) { var l; b = hull(b); if (deep > 5) return [b]; l = under(b, weak); if (l.length < 2) l = aside(b, weak); return l.length < 2 ? [b] : [].concat.apply([], l.map(function (p) { return parted(p, weak, deep + 1); })); }
    t.forEach(function (r) { if (r && r.length > W) W = r.length; }); if (n < 3 || W < 2) return null;
    var all = { r0: 0, r1: n - 1, c0: 0, c1: W - 1 }, sure = true, list = parted(all, false, 0); if (list.length < 2) { sure = false; list = parted(all, true, 0); } if (list.length < 2 || (!sure && list.length > 6)) return null;
    // the one that would be counted must be a table that names something: else the sheet is read as one
    if (sure) { var most1 = list.reduce(function (m, b) { var k = lines(b).reduce(function (q, i) { return q + count(t[i], b); }, 0); return k > m[0] ? [k, b] : m; }, [0, null])[1], T1 = table(most1); if (!T1 || !T1.words.length) sure = false; }
    // a few facts over a list ("Week, 12, Ben") may look like a table: up to five lines, or words among its figures, over the line the sheet as one is read from. Such a block is never counted unasked, and where it reaches further out than the list, or the list has
    // months across it, which take their year and their name from the lines over them, the sheet stays one
    if (sure) {
      var at1 = [], first1 = t.filter(function (r, i) { var is = !!r && !blank(r); if (is) at1.push(i); return is; }), z1 = at1[namesAt(first1)], facts = function (b) { var T = table(b); return b.r1 < z1 && (lines(b).length <= 5 || !T || T.l.some(function (i) { return i > T.h && T.figs.some(function (k) { return wordAt(t[i], k); }); })); }, months = (t[z1] || []).some(monthHead);
      if (facts(most1) || list.some(function (b) { return b !== most1 && b.r1 < most1.r0 && (b.c0 < most1.c0 || b.c1 > most1.c1 || months) && facts(b); })) sure = false;
    }
    // of tables told apart, the largest stays as it is; what stands beside it may be two again, of the same length: each is offered by itself
    if (sure) { var big = list.reduce(function (m, b) { var k = lines(b).reduce(function (q, i) { return q + count(t[i], b); }, 0); return k > m[0] ? [k, b] : m; }, [0, null])[1]; list = [].concat.apply([], list.map(function (b) { var l = b === big ? [b] : parted(b, true, 0); return l.length > 6 ? [b] : l; })); }
    return { sure: sure, list: list.map(function (b) { var T = table(b), k = 0; for (var i = b.r0; i <= b.r1; i++) if (t[i]) for (var c = b.c0; c <= b.c1 && c < t[i].length; c++) if (text(t[i][c]) !== null) k++; return Object.assign(b, { h: T ? T.h : b.r0, names: T ? T.names : [], n: k }); }) };
  }
  function asSheet(t) { var g = 0; if (t.fx) return; t.fx = []; if (t.gap && t.gap.length) t.no = t.map(function (r, i) { while (g < t.gap.length && t.gap[g] <= i) g++; return i + g; }); }      // a text file that is kept as a sheet, each line at its row
  function lineOf0(t, i) { var g = 0; if (t.no) return t.no[i]; while (t.gap && g < t.gap.length && t.gap[g] <= i) g++; return i + g; }      // a row's line in its file, from 0
  // a sheet's rows with one table's cells alone (`b`, its box), every row and column at its own place, so whatever reads the sheet reads that table; `all`: the sheet whole, whose rows and forms they are (`of`: a row -> the sheet's own)
  function cutTo(t, b) {
    var of = new Map(), out = t.map(function (r, i) { var q = [], c; if (!r || i < b.r0 || i > b.r1) return q; for (c = 0; c <= b.c1 && c < r.length; c++) q.push(c < b.c0 ? null : r[c]); of.set(q, r); return q; });
    ["no", "gap", "sep", "mg", "fx"].forEach(function (k) { if (t[k]) out[k] = t[k]; }); mergesOf(t); if (t.mgs) out.mgs = t.mgs; out.of = of; out.nf = t.nf; out.tm = t.tm;
    // what its figures wear, and its hours, by its own cells: a column may hold money in the one table and plain figures in the other
    if (t.wk && t.nf) { out.nf = {}; out.tm = {}; for (var c = b.c0; c <= b.c1; c++) { var l = t.wk[c] || [], q = 0, e = null, i, v, kind; for (i = b.r0; i <= b.r1; i++) { while (q < l.length && l[q] <= i) q += 2; v = out[i][c]; if (!q || !isNum(v)) continue; kind = l[q - 1]; if (kind === "dur") { out.tm[c] = (out.tm[c] || 0) + 1; kind = ""; } if (!e && !kind) continue; if (!e) { e = out.nf[c] = { k: kind, x: new Map() }; if (kind.charAt(0) === "p") for (var z = b.r0; z < i; z++) if (isNum(out[z][c])) e.x.set(out[z], ""); } else if (e.k !== kind && (kind || e.k.charAt(0) === "p")) e.x.set(out[i], kind); } } }
    return out;
  }
  // a source's table on a sheet whose tables nothing parts any more (the empty column between them was filled in): found by its own row of names, and it goes as far as the other tables it knew, by theirs, so what is typed at its
  // right is a column of it and the other table stays the other one. `K` what the source knows (`tablesKnown`): every line that holds the names of one of them is a table, and which is whose says `tablesMet`; one line is never two
  // -> as `tablesIn`, null where its names or the others' are not there
  function tablesBy(t, K) {
    var W = 0, z, names = [], first = new Map(), mem = new Map(), occ = [], low = function (v) { var w; if (typeof v !== "string") return v == null ? "" : pgLow(text(v)); w = mem.get(v); if (w === undefined) mem.set(v, w = pgLow(text(v))); return w; }; if (K.own === null || K.l.length < 2) return null;
    K.l.forEach(function (k) { [k.file, k.names].forEach(function (l) { if (l.length && l.every(function (w) { return w && w.charAt(0) !== "#"; }) && !names.some(function (n) { return String(n) === String(l); })) names.push(l); }); }); names.sort(function (a, b) { return b.length - a.length; }).forEach(function (l) { first.set(l[0], (first.get(l[0]) || []).concat([l])); });
    t.forEach(function (r, i) {
      if (!r) return; if (r.length > W) W = r.length; for (var c = 0; c < r.length; c++) { var f = first.get(low(r[c])); if (f) f.some(function (l) { for (var k = 1; k < l.length && low(r[c + k]) === l[k]; k++); if (k < l.length) return false; occ.push({ r0: i, r1: t.length - 1, c0: c, c1: c + k - 1, h: i, names: l, spot: [t.no ? t.no[i] : i, c, c + k - 1] }); c += k - 1; return true; }); } mem.size > 5000 && mem.clear();
    });
    var of = tablesMet(K.l, occ, K.own), own = occ[of.indexOf(K.own)], L = occ.filter(function (b, i) { return b !== own && of[i] !== null; }); if (!own || !L.length) return null; z = W - 1;
    L.forEach(function (b) { if (b.c0 > own.c1) z = Math.min(z, b.c0 - 1); else if (b.c1 < own.c0) return; else if (b.h > own.h) own.r1 = Math.min(own.r1, b.h - 1); else b.r1 = Math.min(b.r1, own.h - 1); });
    var holds = function (c) { return t.some(function (r, i) { return i >= own.r0 && i <= own.r1 && r && c < r.length && text(r[c]) !== null; }); }; while (z > own.c1 && !holds(z)) z--; own.c1 = z;
    return { sure: true, list: [own].concat(L).sort(function (x, y) { return x.h - y.h || x.c0 - y.c0; }).map(function (b) { b.n = b === own ? 1 : 0; delete b.spot; return b; }) };
  }
  // What the words of a kept sheet do not say, though the reader of a file goes by it (step R-Read-1, decision 10203): a per cent's decimals, a day that was a day and not the same words typed, a month or a year written of one, digits that
  // were words, and which money or hours are the file's own and none a person chose by hand to draw with. Kept with the short list of the sheet's tables as each file is read: `how` { a column's heading (its place, "#2", where it has none
  // or one of two; "^" the row of names itself): what its cells wore, the most of them first }, a column of plain figures and words left out. `howOf(t, x)` one table's, off the file's own cells; `howKept` at a Save or a press, where only
  // the kept sheet is at hand: the list the source has, found by the headings; a column it knows nothing of (typed here since) by the record's forms (`od`)
  function howKeys(t, x) { var l = [], had = {}, c, w; for (c = x.c0; c <= x.c1; c++) { w = pgLow(text((t[x.h] || [])[c])); had["~" + w] = (had["~" + w] || 0) + 1; l.push(w); } return l.map(function (w, i) { return w && had["~" + w] === 1 ? w : "#" + i; }); }
  // A column that holds both (a day typed as words among days, "25%" as words among per cents, a month among days) is never decided by what most of its cells are: `odd` names each cell that is not what `asKept` takes its word for,
  // [the sheet's row, the column's key, its word, what it is ("words", "figure" or a form), the first word of its row]; at a Save each goes on to the cell that holds its word (`oddKept`). More than 5,000 in a table: those columns
  // are read as their words stand ("?"), as every column is of which nothing is known (a source from before this step): what the sheet shows, its money and hours with it, and nothing more is said of it
  function howOf(t, x) {
    var keys = howKeys(t, x), out = {}, N = {}, dq = new Map(), both = {}, odd = [], each = function (fn) {
      for (var c = x.c0; c <= x.c1; c++) { var l = (t.wk || {})[c] || [], q = 0, i, v, k; for (i = x.r0; i <= x.r1; i++) {
        while (q < l.length && l[q] <= i) q += 2; v = (t[i] || [])[c]; if (v == null || v === "" || i < x.h) continue; k = dq.get(i * 16384 + c); fn(i, c, i === x.h ? "^" : keys[c - x.c0], v, k ? k[0] : isNum(v) ? (q ? l[q - 1] : "") : typeof v === "string" && (PLAIN.test(v) || PCT1.test(v) || isoOf(v)) ? "words" : null, k);
      } }
    };
    (t.dy || []).forEach(function (d) { var v = (t[d[0]] || [])[d[1]]; dq.set(d[0] * 16384 + d[1], [isNum(v) ? "year" : String(v).length === 7 ? "month" : String(v).length === 10 ? "day" : "day time", d[2]]); });
    each(function (i, c, id, v, k) { if (k === null) return; var n = N[id] || (N[id] = {}); if (k === "words") { both[id] = 1; if (PLAIN.test(v)) k = "text"; else return; } n[k] = (n[k] || 0) + 1; });
    Object.keys(N).forEach(function (id) { var k = Object.keys(N[id]).sort(function (a, b) { return N[id][b] - N[id][a]; }); if (k.length > 1) both[id] = 1; if (k.length > 1 || k[0] !== "") out[id] = k; });
    if (t.wk) each(function (i, c, id, v, k, d) {
      if (!both[id] || k === null) return; var w = d ? d[1] : k.charAt(0) === "p" ? String(+(v * 100).toPrecision(15)) + "%" : String(v), g = asKept(out[id] || [""], w), is = k !== "words" && !DAY1.test(k) && k.charAt(0) !== "p" ? "figure" : k;
      if (g !== is) odd.push([t.no ? t.no[i] : i, id === "^" ? "^" + (c - x.c0) : id, wordOf(w), is, firstOf(t[i], x)]);
    }); if (odd.length > 5000) { odd.forEach(function (q) { out[q[1].replace(/^\^\d+$/, "^")] = ["?"]; }); odd = []; } return { how: out, odd: odd };
  }
  var DAY1 = /^(day|day time|month|year)$/, PCT1 = /^-?[0-9.]+(?:[eE][-+]?[0-9]+)?%$/;
  // what the reader takes a kept word for, in a column whose cells wore `l`: a day, a per cent, a "figure", else "words"
  function asKept(l, w) {
    var z = null, p = null, d, i; if (l[0] === "?") return PLAIN.test(w) ? "figure" : "words"; if (PLAIN.test(w)) return l[0] === "text" ? "words" : l.indexOf("year") >= 0 && /^[0-9]{4}$/.test(w) && l.indexOf("") < 0 ? "year" : "figure";
    if (PCT1.test(w)) { d = decs(w, false); for (i = 0; i < l.length; i++) if (l[i].charAt(0) === "p") { p = p || l[i]; if (+l[i].split(" ")[1] >= d) return l[i]; } return p || "words"; }
    if (isoOf(w) || /^[0-9]{4}-[0-9]{2}$/.test(w)) for (i = 0; i < l.length && !z; i++) if (DAY1.test(l[i])) z = l[i]; return z || "words";
  }
  function wordOf(w) { var d = isoOf(w); return d ? d.slice(0, 10) : /^[0-9]{4}-[0-9]{2}$/.test(w) ? w + "-01" : w; }
  function firstOf(r, x) { for (var c = x.c0; r && c <= x.c1; c++) if (typeof r[c] === "string" && r[c] !== "" && !isoOf(r[c]) && !PCT1.test(r[c]) && !PLAIN.test(r[c])) return r[c]; return ""; }
  // at a Save: the cell that holds the word, first the one at its place, then one whose row begins the same, then the nearest; a word that is gone was typed over
  function oddKept(odd, t, x, keys, was) {
    var out = [], had = new Set(); (odd || []).forEach(function (q) {
      var c = q[1].charAt(0) === "^" ? +q[1].slice(1) : was.indexOf(q[1]), best = -1, most = -Infinity, i, r, no, k; if (c < 0) return; var id = q[1].charAt(0) === "^" ? q[1] : keys[c]; c += x.c0;
      for (i = x.r0; i <= x.r1; i++) { r = t[i]; if (!r || (i === x.h) !== (q[1].charAt(0) === "^") || r[c] == null || wordOf(String(r[c])) !== q[2] || had.has(i * 16384 + c)) continue; no = t.no ? t.no[i] : i; k = (firstOf(r, x) === q[4] ? 2e7 : 0) + (no === q[0] ? 1e7 : 0) - Math.abs(no - q[0]); if (k > most) { most = k; best = i; } }
      if (best >= 0) { had.add(best * 16384 + c); out.push([t.no ? t.no[best] : best, id, q[2], q[3], q[4]]); }
    }); return out;
  }
  // the tables of a kept sheet are the ones the source has: found as its file was read or as it was saved, each at the box it has on the sheet since, so the one pressed is the one its button names -> as `tablesIn`
  function tablesOf(t, was) {
    var ix = new Map(); (t.no || []).forEach(function (n, i) { ix.set(n, i); }); return { sure: was.sure, list: was.list.map(function (o) { var b = o.box, h = ix.get(b[4]); return { r0: ix.get(b[0]), r1: ix.get(b[1]), c0: b[2], c1: b[3], h: h, names: (t[h] || []).slice(b[2], b[3] + 1).filter(function (v) { return text(v) !== null; }).map(function (v) { return pgLow(text(v)); }), n: 1 }; }) };
  }
  // the names a file gave the tables of a kept sheet, where a heading was typed anew since (`file` of `source.tables`: { the name now: the file's }): at a Save by the place its column had, for the table that is not counted too, so a reading is
  // known by both and a choice made under the new name answers to the file's (`pgTurn`). `was` the key each of its columns had (`keysWere`), `keys` their names now
  function fileKept(o, keys, was) {
    var F = {}; if (!o) return null; keys.forEach(function (w, i) { var v = was[i]; if (w.charAt(0) === "#" || !v || v.charAt(0) === "#") return; v = pgFile(o, v); if (v !== w) F[w] = v; }); return Object.keys(F).length ? F : null;
  }
  function keysWere(o, x, keys) { return keys.map(function (w, i) { return !o ? "" : o.box ? o.keys[x.c0 + i - o.box[2]] || "" : o.keys.indexOf(w) >= 0 ? w : ""; }); }      // the key each column of a table had before (`o` the table as it was, null: none), "" one that is new
  function howKept(o, t, x, od) {
    var keys = howKeys(t, x), was = keysWere(o, x, keys), out = {}, plain = function (k) { return (od.sums || []).indexOf(k) >= 0 && !(od.mixed || {})[k] && (od.said || []).indexOf(k) < 0; }; keys.concat("^").forEach(function (w, i) {
      var v = w === "^" ? w : was[i]; if (o && v) { if (o.how[v]) out[w] = o.how[v]; return; } var k = od && Object.keys(od.labels || {}).filter(function (c) { return pgLow(od.labels[c]) === w; })[0], f = k && (od.forms || {})[k]; if (f) out[w] = [kindOfForm(f)]; else if (!k || !plain(k)) out[w] = ["?"];      // (a column of plain figures: what it wears was chosen by hand)
    }); return { how: out, odd: !o ? [] : od ? oddKept(o.odd, t, x, keys, was) : o.odd || [], file: fileKept(o, keys, was) };
  }
  function kindOfForm(f) { return f.k === "cur" ? "cur " + f.cur + " " + (f.d || 0) : f.k === "pct" ? "pct " + (f.d || 0) : f.k === "num" ? "num " + (f.d || 0) + (f.th === 0 ? " 0" : " 1") : /^dur$/.test(f.k) ? "dur" : ""; }      // an app's form as the reader says a file's (`dressOf` the other way round)
  // A kept sheet as the reader of a file gets it (step R-Read-1, decision 10204): the way back of `gridOf`, so a table pressed on a source's page is read by the very way a file with that table chosen is read, and by none of its own.
  // `k` { rows: the kept words, at: the sheet's row of each (null: its place), wr, nf: what its cells wear, mg: its merged cells, fm: [[row, column]] its formulas, tables: the source's list (`how`, `sep`, `set`) } -> a file's tables, as
  // `readFile` gives them. A text file's cells are their words; a workbook's a figure with the form the file gave it (`how`: one a person chose only draws, F334), a day, or words
  function keptIn(k) {
    var T = k.tables || {}, no = k.at ? k.at.slice() : k.rows.map(function (r, i) { return i; }), t = [], own = new Map(), wr = {}, L = [], ix = new Map(), set = T.set || []; t.no = no; t.fx = []; t.mg = (k.mg || []).slice();
    if (T.sep != null) { k.rows.forEach(function (r) { t.push(r.slice()); }); t.sep = T.sep; return ["text", [t], {}]; }
    t.dy = []; t.tm = {}; t.nf = {}; t.wk = {}; if (set.length) t.set = set; (k.nf || []).forEach(function (q) { own.set(q[0] * 16384 + q[1], q[2] || 0); }); (k.wr || []).forEach(function (q) { if (q[1] && q[1].nf) wr[q[0]] = q[1].nf; });
    (T.list || []).forEach(function (o) { if (o.box) L.push({ r0: o.box[0], r1: o.box[1], c0: o.box[2], c1: o.box[3], h: o.box[4], keys: o.keys, how: o.how || {}, odd: (o.odd || []).reduce(function (m, q) { return m.set(q[0] + q[1], q[3]); }, new Map()) }); }); no.forEach(function (n, i) { ix.set(n, i); });
    (k.fm || []).forEach(function (q) { var i = ix.get(q[0]); if (i !== undefined) t.fx.push([i, q[1], null]); });
    var wearing = function (sr, c) { var n = sr * 16384 + c; return own.has(n) ? own.get(n) : wr[c]; };
    // a column of which nothing was noted: every cell of it shows a per cent, some as words ("80%"), the others as a figure that wears one (0.3): then it is a column of per cents. All of them figures that wear one prove nothing: a
    // person may have chosen that form by hand (0.3 stays 0.3, as it stands in the source)
    L.forEach(function (o) { o.pct = o.keys.map(function (w, j) {
      if ((o.how[w] || [""])[0] !== "?") return false; var said = false, all1 = true, c = o.c0 + j; k.rows.forEach(function (r, i) { var t = r[c], f; if (no[i] <= o.h || no[i] > o.r1 || !t) return; if (PCT1.test(t)) said = true; else if (PLAIN.test(t)) { f = wearing(no[i], c); if (!f || f.k !== "pct") all1 = false; } }); return said && all1;
    }); });
    k.rows.forEach(function (r, i) {
      var sr = no[i], row = [], here = L.filter(function (o) { return sr >= o.r0 && sr <= o.r1; }); t.push(row);
      r.forEach(function (w, c) {
        if (w == null || w === "") { row.push(null); return; } if (set.some(function (p) { return sr >= p[0] && c >= p[1] && sr <= p[2] && c <= p[3]; })) { (t.aside = t.aside || []).push([sr, c, w]); row.push(null); return; }
        var o = here.length === 1 && c >= here[0].c0 && c <= here[0].c1 ? here[0] : here.filter(function (q) { return c >= q.c0 && c <= q.c1; })[0], id = o && (sr === o.h ? "^" : o.keys[c - o.c0]), l = (o && o.how[id]) || [o && sr >= o.h ? "" : "?"], f = wearing(sr, c), d, x, kind;
        var is = (o && o.odd.size && o.odd.get(sr + (id === "^" ? "^" + (c - o.c0) : id))) || asKept(l, w); if (o && o.pct[c - o.c0] && sr > o.h) { if (PCT1.test(w)) is = "pct " + decs(w, false); else if (PLAIN.test(w)) is = kindOfForm(f); }
        if (DAY1.test(is)) { d = isoOf(w) || (/^\d{4}-\d\d$/.test(w) ? w + "-01" : ""); if (d || /^\d{4}$/.test(w)) { wears1(t, row, c, ""); row.push(!d ? +w : is === "month" ? d.slice(0, 7) : is === "year" ? +d.slice(0, 4) : is === "day" ? d.slice(0, 10) : d.length > 10 ? d : d + " 00:00"); if (d) t.dy.push([i, c, dayWord(d)]); return; } }
        x = (is === "figure" || is.charAt(0) === "p") && PLAIN.test(w) ? Number(w) : null; if (x !== null && (Math.abs(x) >= 1e15 ? x.toExponential() : String(x)) === w) {
          kind = f ? kindOfForm(f) : ""; if (is.charAt(0) === "p") kind = is; else if (l[0] === "?") kind = kind.charAt(0) === "p" ? "" : kind; else if (l.indexOf(kind) < 0) kind = DAY1.test(l[0]) || l[0] === "text" || l[0].charAt(0) === "p" ? "" : l[0];
          wears1(t, row, c, kind); row.push(x); if (kind === "dur") t.tm[c] = (t.tm[c] || 0) + 1; return;
        }
        if ((l.indexOf("dur") >= 0 || (l[0] === "?" && f && kindOfForm(f) === "dur")) && (d = /^([0-9]+):([0-5][0-9])(?::([0-5][0-9]))?$/.exec(w))) { wears1(t, row, c, "dur"); t.tm[c] = (t.tm[c] || 0) + 1; row.push((d[1] * 3600 + d[2] * 60 + +(d[3] || 0)) / 86400); return; }      // typed over an hour of the file
        if (is.charAt(0) === "p" && PCT1.test(w)) { wears1(t, row, c, is); row.push(+(Number(w.slice(0, -1)) / 100).toPrecision(15)); return; }
        row.push(w === "TRUE" ? true : w === "FALSE" ? false : w);
      });
    });
    return ["xlsx", [t], {}];
  }
  // a day as the sheet or the reader writes it ("5 Jan 2026 14:30", "2026-01-05 14:30") -> "2026-01-05 14:30", "" where it is none; and the other way
  function isoOf(w) { var m = /^([1-9][0-9]?) ([A-Z][a-z]{2}) ([0-9]{4})( [0-9]{2}:[0-9]{2}(?::[0-9]{2})?)?$/.exec(w), n = m ? I_MON3.indexOf(m[2]) + 1 : 0; return n ? m[3] + (n < 10 ? "-0" : "-") + n + (m[1].length < 2 ? "-0" : "-") + m[1] + (m[4] || "") : /^[0-9]{4}-[0-9]{2}-[0-9]{2}( [0-9]{2}:[0-9]{2}(:[0-9]{2})?)?$/.test(w) ? w : ""; }
  function dayWord(d) { return +d.slice(8, 10) + " " + I_MON3[+d.slice(5, 7) - 1] + " " + d.slice(0, 4) + d.slice(10).replace(/ 00:00$/, ""); }
  // which of a sheet's tables is read -> its place in the list, -1: the sheet as one. `m`: { at: the one pressed (-1: as one), was: what the source keeps (`source.table`: { names, c, r } | { whole: 1 }), heads: the names of a source
  // that keeps nothing of it, typed: a Save, stands: at a Save, the one at the place of the table counted, whatever was typed there; best: the one the source's table is (`tablesMet`), -1 none }. One that keeps nothing goes on with what it has: with one table where its columns are that one's alone, else with the
  // sheet as one (decision 10202); a file met for the first time takes the largest where the file proves them two
  // With nothing pressed no reading of a source that stands loses a column the source has and the new cells still hold (`stays`): where names of the source stand outside the part found for it, and the sheet as one has them (`m.whole()`, its
  // names), it is read as one. A part is the source's table only while nothing of it stands outside; and on a sheet that proves nothing only while a table it knew (`was.beside`) stands beside or under it and nothing it did not know (a new
  // column behind an empty one, a next section), else the sheet as one is what it always was. A person's press wins (`was.by`): its table is kept whatever else came, and a name the other table had too is that one's
  function tableOf1(T, m) {
    var L = T.list, big = 0, best = -1; L.forEach(function (x, i) { if (x.n > L[big].n) big = i; }); if (m.at != null) return m.at >= 0 && m.at < L.length ? m.at : -1;
    if (m.was && m.was.whole) return -1; var by = !!(m.was && m.was.by), knew = (m.was && m.was.beside) || [], stays = function (i, names) {
      if (i < 0 || !m.whole) return i; var x = L[i], mine = by ? names.filter(function (w) { return x.names.indexOf(w) >= 0 || !knew.some(function (l) { return l.indexOf(w) >= 0; }); }) : names, out = mine.filter(function (w) { return x.names.indexOf(w) < 0; }), W, held;
      var others = L.filter(function (y) { return y !== x; }), known = function (y) { return knew.some(function (l) { var k = same(y, l); return k > 0 && k * 2 >= Math.max(l.length, y.names.length); }); }, alone = !by && !T.sure && !(others.every(known) && others.some(function (y) { return y.r1 >= x.r0; }));
      if (!out.length && !alone) return i; W = m.whole(); if (!W) return i; held = mine.filter(function (w) { return W.indexOf(w) >= 0; }); return alone ? (mine.every(function (w) { return x.names.indexOf(w) < 0 || held.indexOf(w) >= 0; }) ? -1 : i) : held.length > mine.length - out.length ? -1 : i;
    }, same = function (x, names) { return x.names.filter(function (w) { return names.indexOf(w) >= 0; }).length; };
    if (m.stands >= 0) return m.stands; best = m.best; if (m.was && m.was.names) return best >= 0 || m.typed ? stays(best, m.was.names) : T.sure ? stays(big, m.was.names) : -1;
    if (!m.known || !T.sure) best = -1; if (m.heads && m.heads.length) { if (best < 0) L.forEach(function (x, i) { if (best < 0 && T.sure && same(x, m.heads) * 2 >= m.heads.length && !L.some(function (y, k) { return k !== i && y.names.some(function (w) { return x.names.indexOf(w) < 0 && m.heads.indexOf(w) >= 0; }); })) best = i; }); return T.sure ? stays(best, m.heads) : best; }
    return T.sure && !m.typed ? big : -1;
  }
  function calledIn(x, r, lb) { var l = [], c, w, n = {}; for (c = x.c0; c <= x.c1; c++) if ((w = pgLow(text(r[c]))) && lb[c]) { n["~" + w] = (n["~" + w] || 0) + 1; l.push([w, lb[c]]); } return l.filter(function (q) { return n["~" + q[0]] === 1; }); }      // how a table's names are called over the whole row of names: [[as written, as called]]
  function headIn(rows, head) { return head >= 0 && head < rows.length && Math.floor(head) === head ? head : namesAt(rows); }
  // a sheet's own words (step WB1): a row for each of its rows that holds something -> { rows, at: the sheet's row of each, head: which of them is
  // the row of headings (-1: none), n, m }. `back`: cells the reader emptied (a summary beside the table), by "row,column"
  // `says(row, column)` (step IN2's rule): a per cent as the table reads it, "12.5%", so a save by hand reads the same figure again
  function gridOf(t, nn, mm, back, head, says, read, span) {      // `read(column, row)`: a day there stays as the table reads it (a heading, a grouping's cell); `span`: the columns the row of headings holds them in, beside which another table's row may stand (step R-Read-1)
    var no = t.no || null, dy = t.dy || [], top = function (r, c) { return r === head && (!span || (c >= span[0] && c <= span[1])); }, dq = 0, gR = [], gA = [], gH = -1;
    t.forEach(function (r, i) { var sr = no ? no[i] : i, w = new Array(mm), any = false, c, v; for (c = 0; c < mm; c++) { v = r && c < r.length ? r[c] : null; if ((v == null || v === "") && back && back.size) v = back.get(sr + "," + c); if (says && isNum(v) && !top(r, c) && r[c] === v) v = says(r, c); w[c] = v == null ? "" : typeof v === "string" ? v : v === true ? "TRUE" : v === false ? "FALSE" : Math.abs(v) >= 1e15 ? v.toExponential() : String(v); if (w[c] !== "") any = true; } for (; dq < dy.length && dy[dq][0] <= i; dq++) if (dy[dq][0] === i && dy[dq][1] < mm && w[dy[dq][1]] !== "" && !(read && /^\d{4}-\d\d-\d\d/.test(w[dy[dq][1]]) && read(dy[dq][1], r))) w[dy[dq][1]] = dy[dq][2]; if (!any) return; if (head && r === head) gH = gR.length; gR.push(w); gA.push(sr); });
    var mg = (mergesOf(t) || []).filter(function (q) { return q[0] < nn && q[1] < mm; }).map(function (q) { return [q[0], q[1], Math.min(q[2], nn - q[0]), Math.min(q[3], mm - q[1])]; }).filter(function (q) { return q[2] * q[3] > 1; });      // its merged cells, cut where the sheet ends (step FF2)
    return Object.assign({ rows: gR, at: gA, head: gH, n: nn, m: mm }, mg.length ? { mg: mg } : null, dressOf(t, mm, back, function (r, c) { return !!says && !top(r, c) && typeof says(r, c) === "string"; }));
  }
  // what the sheet's figures wear (F306): money, thousands apart and hours as the file's number format says them, in the app's own forms -> { wr: [column, { nf }], nf: [the sheet's row, column, form | 0] },
  // each only where there is one: a column wears the form most of its figures have, and a cell that differs says its own, or 0 for none (a day is said by its words, and so is a per cent the table reads as one, `told(row, column)`: "12.5%"; one the table reads as a plain figure wears it)
  function dressOf(t, mm, back, told) {
    var wk = t.wk || {}, no = t.no || null, W = [], L = [], F = {}, form = function (k) { var p = k.split(" "); return F[k] || (F[k] = p[0] === "pct" ? { k: "pct", d: +p[1] } : p[0] === "cur" ? { k: "cur", d: +p[2], cur: p[1] } : p[0] === "dur" ? (p[1] ? { k: "dur", p: "s" } : { k: "dur" }) : p[2] === "1" ? { k: "num", d: +p[1] } : { k: "num", d: +p[1], th: 0 }); };
    Object.keys(wk).forEach(function (c) {
      c = +c; var l = wk[c], n = {}, most = "", each = function (fn) { var q = 0, kind = ""; t.forEach(function (r, i) { while (q < l.length && l[q] <= i) { kind = l[q + 1]; q += 2; } var v = r && c < r.length ? r[c] : null, sr = no ? no[i] : i; if ((v == null || v === "") && back && back.size) v = back.get(sr + "," + c); if (v == null || v === "") return; var k = !isNum(v) || (kind.charAt(0) === "p" && r && r[c] === v && told(r, c)) ? "" : kind === "dur" && Math.round(v * 86400) % 60 ? "dur s" : kind; fn(k, sr, v); }); };
      if (c >= mm || !l.some(function (k, i) { return i % 2 && k; })) return;
      each(function (k, sr, v) { if (isNum(v)) n[k] = (n[k] || 0) + 1; }); Object.keys(n).forEach(function (k) { if (k.charAt(0) !== "p" && n[k] > (n[most] || 0)) most = k; });      // never a whole column of per cents: a plain 5 in it would read as 5 %
      if (most) W.push([c, { nf: form(most) }]); each(function (k, sr, v) { if (k !== most && (k || isNum(v) || /[0-9]/.test(v))) L.push([sr, c, k ? form(k) : 0]); });
    });
    return Object.assign(W.length ? { wr: W } : {}, L.length ? { nf: L } : {});
  }
  // how many rows and columns of a sheet hold something, by the sheet's own rows -> { n, m }
  // `back`: the cells set aside of the table (a summary's), by "row,column", which stand in the sheet all the same
  function extentOf(t) { var no = t.no || null, n = 0, m = 0, back = new Map(); (t.aside || []).forEach(function (q) { back.set(q[0] + "," + q[1], q[2]); if (q[0] + 1 > n) n = q[0] + 1; if (q[1] + 1 > m) m = q[1] + 1; }); t.forEach(function (r, i) { (r || []).forEach(function (v, c) { if (v == null || v === "") return; var sr = no ? no[i] : i; if (sr + 1 > n) n = sr + 1; if (c + 1 > m) m = c + 1; }); }); return { n: n, m: m, back: back }; }
  // a sheet's formulas by the sheet's own rows: [[row, column, text | null, a shared formula's number?, 1 for an array over several cells, 2 for an array formula of one cell, its own error?]]
  function sizeOf(ref) { var m = /^\$?([A-Z]{1,3})\$?(\d+):\$?([A-Z]{1,3})\$?(\d+)$/.exec(ref), no = function (w) { return w.split("").reduce(function (n, x) { return n * 26 + x.charCodeAt(0) - 64; }, 0); }; return m ? [Math.abs(+m[4] - +m[2]) + 1, Math.abs(no(m[3]) - no(m[1])) + 1] : 1; }      // how many rows and columns an array formula fills (step FN2)
  function fmList(t) { var no = t.no || null; return t.fx.map(function (q) { var x = [no ? no[q[0]] : q[0], q[1], q[2]]; if (q[3] != null || q[4] || q[5]) x.push(q[3]); if (q[4] || q[5]) x.push(q[4] || null); if (q[5]) x.push(q[5]); return x; }); }      // (2: an array formula of one cell, step WB1b)
  // A sheet of a workbook that holds cells and no table comes in as a sheet (step WB1; the owner, 24 December 2026: "the data source should
  // replicate the same"): a record with no column, so nothing of it is counted or offered for a chart, and its cells where they stood
  function sheetOnly(name, sn, t) {
    var ex = extentOf(t), notes = { rows: 0, sums: [], dims: [], month: "" };
    notes.grid = gridOf(t, ex.n, ex.m, ex.back, null);
    if (t.fx && t.fx.length) notes.fm = { list: fmList(t), rows: [], cols: [] };
    return { data: { title: String(sn).replace(/\s+/g, " ").trim().slice(0, 60) || "Sheet", source: { file: name, rows: 0, sheet: sn }, dims: {}, cols: [], sums: [], labels: {}, rows: [] }, notes: notes };
  }
  function anyRead(name, kind, tables, map, file) {      // `file`: the tables of a file a person brought in, never what was typed
    var KC = pgKept(map), force = KC.force, waits = KC.waits, there = KC.there, waited = function (t) { return !there[t] && waits[t] || ""; };
    var best = null, size = 0; tables = tables.map(function (t) { return (t && t.laid) || t; });
    tables.forEach(function (t) { var rows = (t || []).filter(function (r) { return r && !blank(r); }), n = 0; rows.tm = (t || {}).tm; rows.nf = (t || {}).nf; if (map && map.told) n = 1; else rows.forEach(function (r) { r.forEach(function (c) { if (text(c) !== null) n++; }); }); if (n > size) { size = n; best = rows; bestT = t; } });
    if (!best || best.length < 2) throw Unreadable("This file holds no table: a page needs a row of column names and at least one row under it.");
    // (step R-Read-1) a sheet that holds several tables is read by one of them: the others' cells are set aside (`cutTo`) and stand in the sheet all the same. `TB` what it holds, `TI` which is read (-1: the sheet as one), `RH` the rows
    // of `best` by their place among the sheet's own rows that hold something, which a line of names is told by
    if (map && Array.isArray(map.at) && map.at.length === bestT.length && !bestT.no) bestT.no = map.at;      // the words of a kept sheet: the sheet's own row of each
    var PR9 = map && map.kept, map0 = map, whole0 = bestT, TB = map && map.told ? map.told : map && map.kept ? tablesOf(bestT, map.kept.tables) : kind === "xlsx" || kind === "text" ? tablesIn(bestT) : null, TI = -1, bd = ((map && map.bides) || []).filter(function (t) { return t && t.heads; })[0], od1 = map && map.old, RH = null;
    // which of them is which table of the source (`tablesMet`): `KN` what the source knows, `from` of each table of the sheet the one it is
    var kept9 = od1 ? (od1.source || {}).table : bd && bd.table, KN = map && map.told ? null : od1 ? tablesKnown(od1) : PR9 ? tablesKnown({ source: { tables: PR9.tables } }) : (bd && bd.known) || null; if (KN && !KN.l.length) KN = null; if (od1 && KN) TB = tablesHeld(bestT, od1, TB);
    var spots = function (T) { return T.list.map(function (x) { return { names: x.names, spot: [bestT.no ? bestT.no[x.h] : lineOf0(bestT, x.h), x.c0, x.c1] }; }); }, metIn = function (T) {
      if (!T || !KN) return null; if (PR9) return T.list.map(function (x, i) { return i; }); var on = (T.from || []).slice(), left = KN.l.filter(function (k) { return on.indexOf(k.id) < 0; }), S9 = spots(T), rest = S9.filter(function (x, i) { return on[i] == null; }), m = tablesMet(left, rest, KN.own), n = 0; return S9.map(function (x, i) { return on[i] == null ? m[n++] : on[i]; });
    }, from9 = metIn(TB), stands9 = od1 && TB && TB.from && KN.cur !== null ? TB.from.indexOf(KN.cur) : -1;
    if (KN && !PR9 && KN.own !== null && kept9 && kept9.names && (kind === "xlsx" || kind === "text") && (!from9 || from9.indexOf(KN.own) < 0)) { var TB2 = tablesBy(bestT, KN); if (TB2) { TB = TB2; from9 = metIn(TB); } }
    var whole9 = function () { try { return anyRead(name, kind, [whole0], Object.assign({}, map0, { table: -1, told: TB }), file).names; } catch (e) { if (!e || !e.unreadable) throw e; return null; } };      // the names the sheet read as one has, by the same reader
    var kept8 = TB && !od1 && kept9 && kept9.file ? Object.assign({}, kept9, { names: nearer(TB.list, kept9.names, kept9.file) }) : kept9;      // by which of its names the source's table is known here
    var best9 = from9 && KN.own !== null ? from9.indexOf(KN.own) : -1, came9 = best9 >= 0 && KN.held && (KN.own !== KN.cur || !(kept9 && kept9.names)) && !(kept9 && kept9.away);      // `came9`: the table pressed was away and another one was counted since, or rows were added to it: it is here again among others
    var cur9 = best9 >= 0 && KN.own === KN.cur && !(kept9 && kept9.names) ? KN.l.filter(function (k) { return k.id === KN.cur; })[0] : null;      // a table the last file held alone, which nobody pressed
    if (TB) TI = map && map.pick != null ? map.pick : came9 && !PR9 ? best9 : tableOf1(TB, { whole: whole9, at: map && map.table != null ? map.table : null, was: kept8, stands: stands9, best: best9, heads: od1 || !bd ? null : cur9 ? nearer([TB.list[best9]], cur9.names, cur9.file) : nearer(TB.list, bd.heads.map(pgLow), bd.heads.map(function (h) { return byFile(bd.alias, pgLow(h)); })), known: !!cur9, typed: !!od1 });
    if (TB && kind === "text" && file && !(map && map.told) && !whole0.fx && (TI >= 0 || (TB.sure && !bd))) asSheet(whole0);      // a text file of two tables stands as a sheet, as a workbook's does (decision 10203): the other table is not lost
    if (TI >= 0) {
      var cutT = cutTo(bestT, TB.list[TI]), all1 = -1; RH = [];
      cutT.forEach(function (r, i) { if (bestT[i] && !blank(bestT[i])) { all1++; if (r.length && !blank(r)) RH.push(all1); } }); best = cutT.filter(function (r) { return r.length && !blank(r); }); best.nf = cutT.nf; best.tm = cutT.tm; bestT = cutT;
      if (map && map.head != null) map = Object.assign({}, map, { head: RH.indexOf(map.head) >= 0 ? RH.indexOf(map.head) : null });
    }
    // (step HF3) a sheet saved or typed is told its names (`map.old`) and its cells are cells. A file's are found: the line told (`map.head`), else, with a newer file, the line its source keeps (`map.line`, as
    // `lineAs` says it): the choice made once is the answer, never the source's column names, which months across, a rename or a column of one's own make others. Else what `twoHeads` says
    var sep = kind === "text" && !(map && map.old) ? (bestT && bestT.sep) || "" : "", PB = (map && map.old) || !/^(xlsx|text)$/.test(kind) ? null : pagesOff(best), two = map && map.old ? null : twoHeads(PB ? PB.rows : best, sep), told = map && map.head != null, hi = two && !told ? two.at : headIn(best, map ? map.head : null), asked = !!two && two.others.length > 0, quiet = false;      // `quiet`: the source's own line taken again, unasked: nobody chose it, so it gets no mark
    if (PB) {      // (step R-Read-3) what was said without the lines that say the names again is said by its place among all of them
      ["at", "was"].forEach(function (k) { two[k] = PB.at[two[k]]; }); two.others = two.others.map(function (i) { return PB.at[i]; }); if (two.rows) { var all2 = best.slice(0, PB.at[two.rows.length - 1] + 1); two.rows.forEach(function (r, i) { all2[PB.at[i]] = r; }); two.rows = all2; } if (!told) hi = two.at;
    }
    if (two && !told && map && map.line) {
      for (var hk = 0; hk < 25 && hk < best.length - 1; hk++) if (sameLine(best[hk], map.line)) { if (two.few && !map.line.by && hk > two.at) break; if (hk === two.at && two.few && !map.line.by && asRow(best, hk)) break; hi = hk; asked = false; quiet = !map.line.by; break; }
    } else if (two && !told && !(two.few && asRow(best, hi)) && two.few && two.at === two.was && ((map && map.bides) || []).some(function (t) { return t && t.heads && t.heads.length && t.heads.every(function (n) { return labelsOf(best[hi], best[hi].length).map(pgLow).indexOf(pgLow(n)) >= 0; }); })) { asked = false; quiet = true; }      // a source from before step HF3, which kept no line, met by its own names
    var head = best[hi], body = best.slice(hi + 1), width = 0;
    if (!body.length) throw Unreadable("This file has a row of column names and nothing under it.");
    var notes = { rows: 0, left: [], totals: 0, cols: [] }, skip = map && Array.isArray(map.skip) ? map.skip : [], od0 = (map && map.old) || null, count = !!(map && map.count === true);
    var lineOf = function (rows) {                                   // a row's line in its file (a sheet's or a table's own row), counted with the lines that hold nothing
      var at = new Map(), gap = (bestT && bestT.gap) || [], no = bestT && bestT.no; rows.forEach(function (r) { at.set(r, -1); });
      for (var li = 0, gi = 0; li < bestT.length; li++) { while (gi < gap.length && gap[gi] <= li) gi++; if (at.get(bestT[li]) === -1) at.set(bestT[li], (no ? no[li] : li + gi) + 1); }
      return rows.map(function (r) { return at.get(r); });
    };
    // a line one cell too long whose word stands where the figures do, read with two cells as one (F338), said by its line: `notes.long` { n: how many, lines: the first three, [its line, the two cells] }
    var W0 = wideOf(head), long = [], bodyF = body; if (sep && !spaced(head).length) {
      if (two && two.rows) body = two.rows.slice(hi + 1).concat(best.slice(Math.max(hi + 1, two.rows.length)));
      body = mended(body, W0, sep, body); body.forEach(function (r, i) { if (r !== bodyF[i]) long.push(bodyF[i]); });
      if (long.length) notes.long = { n: long.length, lines: lineOf(long.slice(0, 3)).map(function (n, i) { var r = long[i], c = spaced(r)[0]; return [n, [clean(r[c - 1]), clean(r[c])]]; }) };
    }
    // what is written in cells merged over several rows (step FF2): `CV` a row under one -> { its column: [what is written, its row] }, asked only of a column of names or days (`names1`)
    var CV = coversIn(best, hi, coversOf(bestT, map && map.mg && Array.isArray(map.mg.l) ? map.mg : null)), names1 = {}, up1 = function (r, j) { var o = names1[j] && CV && CV.get(r), v; if (!o || !o[j]) return undefined; v = j < r.length ? r[j] : null; return v == null || v === "" ? o[j][0] : undefined; };
    // a title over the table and a total written into the file are listed and not counted, unless the reader counts them
    var known = od0 ? (od0.source || {}).under || [] : null, was2 = (map && map.again) || (od0 && (od0.source || {}).again) || null, pages = /^(xlsx|text)$/.test(kind) ? pagesIn(best.slice(0, hi), head, body, was2, TB && TI < 0 && from9 ? namesBy(TB.list.map(function (x, i) { var k = KN.l.filter(function (q) { return q.id === from9[i]; })[0]; return k && { file: k.file, h: x.h }; }), was2, function (x) { return bestT[x.h]; }) : null) : null, own1 = pages ? body.filter(function (r) { return !pages.rows.has(r); }) : body, noted = known || (file && kind !== "json") ? notedOf(body, pages, notesUnder(head, own1, known ? { was: known, cov: CV } : { lines: lineOf, cov: CV })) : 0, under = noted ? own1.slice(own1.length - noted) : []; if (noted && !count) body = pages ? body.filter(function (r) { return under.indexOf(r) < 0; }) : body.slice(0, body.length - noted);
    if (pages && kind === "text" && file && !(map0 && map0.told)) asSheet(whole0);      // (step R-Read-3, decision 10234) a text file with such lines stands as a sheet, so they are seen on it and can be counted again
    if (CV) { body = body.slice(); body.cov = CV; }
    if (map && map.adds) { if (!CV) body = body.slice(); addsOf(body, bestT, map.adds); }
    if (pages) { if (body === bodyF) body = body.slice(); body.pages = pages; }
    var ro = rowsOut(best.slice(0, hi), body, count); body = ro.body; if (count) ro.kept = ro.kept.concat(under);
    notes.out = { title: ro.title, total: ro.total, sub: ro.sub, grand: ro.grand, counted: ro.counted }; if (pages) { notes.out.again = ro.again; notes.pages = { n: pages.rows.size, lines: lineOf(best.filter(function (r) { return pages.rows.has(r); }).slice(0, 3)) }; } if (noted) notes.out.under = { n: noted, lines: lineOf(under.slice(0, 3)).map(function (n, i) { return [n, noteIn(under[i])]; }) }; notes.totals = count ? 0 : ro.total + ro.sub + ro.grand;
    var head0 = head, ac = across(name, best.slice(0, hi), head, body, ro.named, CV && function (r, j) {
      if (!CV.get(r)) return undefined; if (names1[j] === undefined) { var hd = (text(head0[j]) || "").replace(/\s+/g, " ").slice(0, 60), vs = [], rw = []; body.forEach(function (q) { var v = j < q.length ? q[j] : null, t = text(v); if (t !== null) { vs.push(v); rw.push(t); } }); names1[j] = !/^(sum|avg)$/.test(force[hd.toLowerCase()] || waited(hd.toLowerCase()) || (vs.length ? colKind(hd, vs, rw, true).kind : "dim")); }
      return up1(r, j);
    });      // `head0`: the sheet's own row of headings, also where months across it are turned into a list
    if (ac) { CV = null; head = ac.head; body = ac.body; notes.across = { months: ac.n, label: ac.label, dropped: ac.dropped, year: ac.year, guessed: ac.guessed }; }
    if (!body.length) throw Unreadable("This file has a row of column names and nothing under it but totals.");
    notes.rows = body.length; if (map0 && map0.told) return { rows: notes.rows, names: head0.map(function (v) { return pgLow(text(v)); }).concat(labelsOf(head0, head0.length).map(pgLow)).filter(Boolean) };      // asked for the count alone (`rowsOf9`), or the names (`whole9`)
    var plain = body; if (ro.kept.length && !ac) { var KS = new Set(ro.kept); plain = body.filter(function (r) { return !KS.has(r); }); }      // what a column is is read from the table's own rows
    width = head.length; body.forEach(function (r) { width = Math.max(width, r.length); });
    // a cell with the sign its workbook writes it with (step IN2, part B): a per cent there is a figure of one (0.25), here so many per cent, as "25%" typed is
    // a workbook's column where some figures are per cents by their form and others are none (3 %, 1.08): 3 would stand beside 1.08 as if both were one, so all stay the file's own figures (0.03, 1.08) and each cell keeps its words
    var halves = {}, half = function (j) { if (j in halves) return halves[j]; var p = false, q = false; if (!ac && best.nf && best.nf[j]) plain.forEach(function (r) { var v = j < r.length ? r[j] : null; if (isNum(v) && v !== 0) { if (wears(r, j).charAt(0) === "p") p = true; else q = true; } }); return halves[j] = p && q; };
    var wears = function (r, j) { var nf = TI >= 0 && !bestT.of.has(r) ? whole0.nf : best.nf, e = !ac && nf ? nf[j] : null; var x = e && e.x.get(r); return !e ? "" : x === undefined ? e.k : x; }, given = function (r, j) { var v = j < r.length ? r[j] : null; return isNum(v) && wears(r, j).charAt(0) === "p" && !half(j) ? String(+(v * 100).toPrecision(15)) + "%" : v; };
    var outC = function (j) { return TI >= 0 && !ac && (j < TB.list[TI].c0 || j > TB.list[TI].c1); }, LB = labelsOf((TI >= 0 && !ac && bestT.of.get(head)) || head, width, ac ? null : skip), cols = [], monthAt = -1, df = null, mine = -1, cellsOf = function (j) { var v = [], raw = []; plain.forEach(function (r) { var x = given(r, j), w = text(x); if (w !== null) { v.push(x); raw.push(w); } }); return { vals: v, raw: raw }; };
    // a sheet saved (`map.old`, the record it was): a column of figures stays one while half of its cells are, so a word typed in a small table takes no chart its measure (step SV1); one a person chose for and took out says nothing of another that has its heading now (step R-Filter-2)
    var stood = {}, od = pgBare(map && map.old); if (od) (od.sums || []).forEach(function (k) { if (!od.went || !has(od.kinds || {}, od.labels[k]) || has(od.went, pgLow(od.labels[k]))) stood[String((od.moved || {})[k] || (od.labels || {})[k] || "").toLowerCase()] = (od.avg || []).indexOf(k) >= 0 ? "avg" : "sum"; });
    // two units in a column that charts use as a figure (`map.old` at a save, `map.figs` with a newer file: { its heading: "sum" | "avg" }): it stays that figure, so its key and its tiles stay, but nothing of it is added up,
    // and `data.mixed` ({ m0: { u: ["kg", "g"], w: each row's figure with its unit } }) says why wherever it would be (step SV1, F141); `data.unit` ({ m0: "kg" }) is the unit of a column that has one
    var figs = Object.assign({}, map && map.figs, stood);
    // (step RD1) a source in use keeps its kinds: which column is its month, and which hold days among words that it keeps as words (`pgStood`; at a Save read off the record itself), so a newer file or a Save turns none round
    var held = od ? pgStood(od) : ((map && map.bides) || []).reduce(function (o, t) { return t && t.stood ? Object.assign(o, t.stood) : o; }, {}); figs = Object.assign(Object.keys(held).reduce(function (o, t) { if (held[t] === "sum" || held[t] === "avg") o[t] = held[t]; return o; }, {}), figs);
    // `map.names`: the page's renames ({ key: { from, to } }): what was chosen for a column under one of its two names holds where the file has it under the other alone (point F239)
    // columns that are words by themselves and were called a figure or the month (`ownFig`, step HF4): known by the record (`map.old` at a Save, `map.bides` with a newer file), or chosen so for this file
    var bide = {}, chose = KC.mine; (od ? bidesOf(od) : (map && map.bides) || []).forEach(function (t) { if (typeof t === "string") bide[t] = 1; });
    // (step FF1, F538) the names come right: what the source holds of a column under the word that stood for its name holds under its name (`notes.places`, by which `pgAlign` keeps its key)
    var PL = asked && !ac ? ((map && map.bides) || []).reduce(function (o, t) { return t && t.heads ? turnedOf(best, hi, width, t.heads) : o; }, null) : null;
    // (step R-Read-1) a name that stands in two tables of a sheet is "Qty" and "Qty 2" by their order: where the other table went, came or changed its place, the source's table is known by its names all the same, and so is each column (`notes.called`)
    // `own9`: the names of the table that is read over the whole row of names; of a sheet that holds it alone, that row (never while `kept9` is the one pressed, which is away); `one9`: which of the source's tables such a sheet is, at a Save the one it was
    var row9 = (TI >= 0 && bestT.of.get(head0)) || head0, low9 = row9.map(function (v) { return pgLow(text(v)); }).filter(Boolean), one9 = !KN || TB || ac ? null : od1 ? KN.cur : tablesMet(KN.l, [{ names: low9, spot: null }], KN.own)[0];
    var own9 = ac ? null : TI >= 0 ? calledIn(TB.list[TI], row9, LB) : kept9 && kept9.names && one9 !== null && one9 === KN.cur && !(kept9.away && KN.own !== KN.cur) ? calledIn({ c0: 0, c1: row9.length - 1 }, row9, LB) : null;
    // the file is another table of the source than the one it counts (`pgOthers`): read as a newer file of that one, by its choices; `notes.turned` says so to `pgAlign`. Which one it is says `tablesMet`, and the table pressed is still the one that is remembered
    if (bd && bd.others && KN && !od1 && !(map && (map.told || map.once || PR9 || map.table != null))) {
      var read9 = TI >= 0 ? TB.list[TI].names : TB ? TB.list.reduce(function (l, x) { return l.concat(x.names); }, []) : low9, like9 = function (l) { return l.filter(function (w) { return w && read9.indexOf(w) >= 0; }).length; }, turn9 = null, is9 = TI >= 0 ? from9[TI] : one9;
      // (a sheet of tables read as one, for the table pressed is not on it, also not cut in two: that is the whole sheet, a reading of its own)
      if (TB && TI < 0) turn9 = kept9 && kept9.by && kept9.names && kept9.away !== 2 && ![kept9.names, kept9.file || kept9.names].some(function (l) { return like9(l) === l.length; }) ? bd.others.filter(function (o) { return o.whole; })[0] || null : null;
      else if (is9 !== null && is9 !== KN.cur) turn9 = bd.others.filter(function (o) { return o.id === is9 && (is9 === KN.own || KN.l.some(function (k) { var n = Math.max(like9(k.names), like9(k.file)); return k.id === is9 && n * 2 >= read9.length && (KN.cur !== null || n > like9(bd.heads.map(pgLow))); })); })[0] || null;
      if (!turn9 && TI >= 0 && is9 !== KN.cur && is9 !== KN.own) from9[TI] = null;      // read as the next file of the table that was counted, so it is that one's from now on
      if (turn9) {
        var K8 = Object.assign({}, turn9.kinds); Object.keys((map && map.kinds) || {}).forEach(function (t) { if ((bd.kinds || {})[t] !== map.kinds[t]) K8[t] = map.kinds[t]; });
        var got9 = anyRead(name, kind, tables, Object.assign({}, map0, { kinds: K8, bides: turn9.bides, line: turn9.line, figs: null, pick: TB ? TI : null, still: kept9 && kept9.by && kept9.names && is9 !== KN.own ? Object.assign({}, kept9, { away: turn9.whole ? 2 : 1 }) : null }), file); got9.notes.turned = { k: turn9.k, e: turn9.e, blank: turn9.blank }; return got9;
      }
    }
    var as9 = function () { var o = {}; own9.forEach(function (q) { if (pgLow(q[1]) !== q[0]) o[q[0]] = q[1]; }); return Object.keys(o).length ? { as: o } : null; };
    var by1 = !PL && own9 && kept9 && kept9.names ? own9.filter(function (q) { return kept9.names.indexOf(q[0]) >= 0; }).map(function (q) { var w = (kept9.as || {})[q[0]] || q[0]; return [pgLow(w), q[1], w]; }).filter(function (q) { return q[0] !== pgLow(q[1]); }) : [];
    // (a heading typed anew has the file's name beside it, `alias`: that one too is "Qty" or "Qty 2" by what else stands on the sheet)
    if (!PL && own9 && kept9 && kept9.names) Object.keys(waits).forEach(function (w) { var m = w.replace(/ \d+$/, ""), q; if (own9.some(function (x) { return pgLow(x[1]) === w; }) || by1.some(function (x) { return x[0] === w; })) return; q = own9.filter(function (x) { return x[0] === w || x[0] === m; })[0]; if (q && !waits[pgLow(q[1])]) by1.push([w, q[1], w]); });
    by1.slice().forEach(function (q) { var t = pgLow(q[1]); if (!by1.some(function (x) { return x[0] === t; })) by1.push([t, q[2], q[1]]); });      // (what waits for the other table under that name goes by the one that is free now)
    if (by1.length) { PL = by1; var W1 = Object.assign({}, waits); PL.forEach(function (q) { delete waits[q[0]]; }); PL.forEach(function (q) { if (W1[q[0]]) waits[pgLow(q[1])] = W1[q[0]]; }); }
    if (PL) { notes.places = PL; [force, figs, held, bide, chose].concat([there]).forEach(function (o) { if ((map.went || (od && od.went)) && [figs, held, bide].indexOf(o) < 0) return; var was = Object.assign({}, o); PL.forEach(function (q) { delete o[q[0]]; }); PL.forEach(function (q) { if (was[q[0]]) o[pgLow(q[1])] = was[q[0]]; }); }); } if (by1.length) { notes.called = by1; delete notes.places; }
    if (map && map.names) { var HD = {}; head.forEach(function (x) { HD[String(text(x) || "").replace(/\s+/g, " ").slice(0, 60).toLowerCase()] = 1; }); Object.keys(map.names).forEach(function (k) { var a = pgLow(map.names[k].from), b = pgLow(map.names[k].to); if (HD[a] && HD[b]) return; [force, figs, bide, held, there, waits].forEach(function (o) { if (HD[b] && !o[b] && o[a]) o[b] = o[a]; if (HD[a] && !o[a] && o[b]) o[a] = o[b]; }); }); }
    Object.keys(waits).forEach(function (t) { if (waited(t) && !force[t]) { force[t] = waits[t]; chose[t] = 1; } });      // the choice of a column that was away, for one that comes new under its heading, never for one that stood in the source (`pgKept`)
    // `map.month`: the heading of the column that is the month already (step SV1: a save knows it): it stays the month while it holds days, so days put into a column before it never take the charts' months along
    var monthIs = (map && map.month) || Object.keys(held).filter(function (t) { return held[t] === "month"; })[0]; if (monthIs) { head.forEach(function (x, i) { if (mine < 0 && String(text(x) || "").replace(/\s+/g, " ").slice(0, 60).toLowerCase() === String(monthIs).toLowerCase()) mine = i; }); if (mine >= 0) { var M0 = cellsOf(mine); if (!M0.vals.length || !(colKind(String(monthIs), M0.vals, M0.raw, true).dated || daysAmong(M0.vals, dayFirst(M0.vals), true))) mine = -1; } }
    // days with words among them are the month only where no column after them holds nothing but days (step RD1): the charts' months are those every row has
    var purer = function (j) {
      for (var i = j + 1; i < width; i++) { var t = (text(head[i]) || "").replace(/\s+/g, " ").slice(0, 60), w = force[t.toLowerCase()], c; if (w === "month") return true; if (w || outC(i) || (!ac && skip.indexOf(i) >= 0)) continue; c = cellsOf(i); if (!c.vals.length || !mayDate(t, c.vals)) continue; c = colKind(t, c.vals, c.raw, true); if (c.dated && !c.loose) return true; } return false;
    };
    for (var j = 0; j < width; j++) {
      tell({ phase: "build", done: Math.floor(j * 700 / width), total: 1000 });      // how far the columns are read (step HF8): the page says it, so a large sheet's reading never looks like a page that stands still
      if (outC(j) || (!ac && skip.indexOf(j) >= 0)) continue;                     // a column of a sheet with no heading and nothing in it: none of the table (step SV1)
      var label = LB[j];
      var vals = [], raw = [], sample = [], signs = !ac && best.nf && best.nf[j] ? [] : null; plain.forEach(function (r) { var v = given(r, j), t = text(v); if (t !== null) { vals.push(v); raw.push(t); if (signs) signs.push(wears(r, j)); if (sample.length < 3 && sample.indexOf(t) < 0) sample.push(t.slice(0, 40)); } });
      var want = force[label.toLowerCase()] || "", info = { label: label, sample: sample, kind: "", auto: "", why: "", note: "", filter: false };
      notes.cols.push(info);
      if (!vals.length) {                                            // empty on every row: kept, as a grouping that says so
        info.auto = "dim"; info.note = "empty"; info.kind = want === "off" ? "off" : "dim";
        if (info.kind === "off") { info.why = "chosen"; notes.left.push(label); continue; }
        info.filter = true; cols.push({ j: j, label: label, kind: "dim", info: info, forced: true }); continue;
      }
      var KD = colKind(label, vals, raw, mine >= 0 ? j === mine : monthAt < 0, undefined, signs), low = label.toLowerCase();
      // (step R-Read-3) a source kept while the lines that say its names again were rows: a column those words made a grouping stays one, as if a person had said so, and so no chart loses it; Column kinds says another
      if (pages && !was2 && !PR9 && !(bd && bd.again) && !want && KD.kind !== "dim" && /^(word|days)$/.test(held[low])) want = force[low] = held[low] === "word" ? "word" : "dim";
      if (!KD.dated && (j === mine || held[low] === "days") && daysAmong(vals, KD.df, true)) { KD.dated = true; KD.kind = j === mine ? "month" : "dim"; }      // days in the source are days here, however many words stand among them by now
      if (KD.loose && held[low] === "word") { KD.dated = false; KD.kind = "dim"; } else if (KD.loose && KD.kind === "month" && j !== mine && !force[low] && purer(j)) KD.kind = "dim";
      var eu = KD.eu, dfj = KD.df, dated = KD.dated, auto = KD.kind;
      if (auto === "dim" && !dated && !KD.money && KD.share >= 0.5 && stood[low]) auto = stood[label.toLowerCase()];
      var mixed = auto === "dim" && !dated && KD.two && (figs[low] || (KD.money && /^(sum|avg)$/.test(want))) ? KD.said.slice(0, 4) : null; if (mixed) auto = figs[low] || "dim"; else if (figs[low] && auto !== figs[low] && (auto === "sum" || (auto === "avg" && !KD.per))) auto = figs[low];      // (step RD1) added up or averaged as it stands in the source; per cents are averaged whatever stood
      info.auto = auto; if (KD.two && auto === "dim") info.note = "units";
      var k = want === "word" ? "dim" : want || auto;
      if (k === "month" && monthAt >= 0) k = "dim";                  // one month column: a second one chosen is a grouping
      info.kind = k;
      if (dated) { var seenM = {}; info.sample = []; vals.forEach(function (v) { var mo = month(v, null, dfj); if (mo && !seenM[mo] && info.sample.length < 3) { seenM[mo] = 1; info.sample.push(mo); } }); }
      if (dated && auto === "dim") info.note = "date";
      if (k === "off") { info.why = "chosen"; notes.left.push(label); continue; }
      if (k === "month" || k === "dim") names1[j] = true;
      if (k === "month") { monthAt = j; df = dfj; cols.push({ j: j, label: label, kind: "month", info: info, own: !!bide[pgLow(label)] || (!!chose[pgLow(label)] && !dated) }); continue; }
      if (k === "sum" || k === "avg") { cols.push({ j: j, label: label, kind: "sum", avg: k === "avg", eu: eu, unit: KD.unit, said: KD.said, mixed: mixed, money: KD.money, info: info, own: !!bide[pgLow(label)] || (!!chose[pgLow(label)] && KD.kind !== "sum" && KD.kind !== "avg") }); continue; }
      info.filter = true;
      cols.push({ j: j, label: label, kind: "dim", info: info, forced: want === "dim" || want === "word", dates: dated && want !== "word" ? dfj : undefined, word: want === "word" });
    }
    var dimsC = cols.filter(function (c) { return c.kind === "dim"; }), sums = cols.filter(function (c) { return c.kind === "sum"; }), mon = cols.filter(function (c) { return c.kind === "month"; })[0] || null;
    var cell = function (r, j) { var u = CV ? up1(r, j) : undefined; return u !== undefined ? u : j < r.length ? r[j] : null; };      // a cell of a column of names or days: under a merged cell what that one says
    // a column with one value on every row is kept as a grouping that says so ("same on every row"); no column is left out by itself
    var keep = [];
    dimsC.forEach(function (c) {
      var seen = {}, n = 0; body.forEach(function (r) { var t = text(cell(r, c.j)) || ""; if (!seen[t]) { seen[t] = 1; n++; } });
      c.n = n; keep.push(c); if (n === 1 && !c.info.note) c.info.note = "same";
    });
    if (!keep.length && !mon) throw Unreadable("This file has nothing to group its rows by: every column is a figure. Add a column that names something.");
    var out = { title: stem(name).replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 60).replace(/^[a-z]/, function (c) { return c.toUpperCase(); }) || "My file", source: Object.assign({ file: name, rows: body.length }, noted && (od0 || (bestT && bestT.fx)) ? { under: under.map(function (r) { return noteIn(r).slice(0, 300); }) } : null, pages || was2 ? { again: was2 || lineAs(head0) } : null), dims: {}, cols: [], sums: [], labels: {}, month: mon ? "month" : "", rows: [] };
    var ix = keep.map(function (c, k) { var key = "d" + k; out.dims[key] = []; out.cols.push(key); out.labels[key] = c.label; return { key: key, c: c, at: {} }; });
    if (mon) { out.cols.push("month"); out.labels.month = mon.label; }
    sums.forEach(function (c, k) { var key = "m" + k; out.cols.push(key); out.sums.push(key); out.labels[key] = c.label; if (c.avg) (out.avg = out.avg || []).push(key); if (c.mixed) (out.mixed = out.mixed || {})[key] = { u: c.mixed, w: [] }; else if (c.unit) (out.unit = out.unit || {})[key] = c.said[0]; });
    // the columns stand in the file's own order, in the record as in every row (step IN2, decision 9787); what groups, the month and what is added up are read from `dims`, `month` and `sums`
    var stand = ix.map(function (d) { return d.c.j; }).concat(mon ? [mon.j] : [], sums.map(function (c) { return c.j; })), order = stand.map(function (j, i) { return i; }).sort(function (a, b) { return stand[a] - stand[b]; }), moved = order.some(function (i, k) { return i !== k; });
    if (moved) out.cols = order.map(function (i) { return out.cols[i]; });
    // the rows where a figure's cell held words and no figure, by the figure's key (step DC2: a column's card counts and shows them); a
    // figure with none has an empty list, so a source kept before, which has no list, says nothing
    if (sums.length) { out.words = {}; out.sums.forEach(function (k) { out.words[k] = []; }); }
    for (var cu = 0; cu < sums.length && !out.source.currency; cu++) { var said = currencyOf(sums[cu].label); if (said) out.source.currency = said; }     // "Amount (€)": the money's own name says its currency; none: the company's
    // the day each date gave stands in the row after its columns, in the order of `said`, and in no column of its own: what is grouped, drawn and
    // counted is the month as before (step IN2, decision 9785). A column whose dates are months, or all the first of one, has none
    var days = (mon ? [{ key: "month", j: mon.j, df: df, own: mon.own }] : []).concat(ix.filter(function (d) { return d.c.dates !== undefined; }).map(function (d) { return { key: d.key, j: d.c.j, df: d.c.dates }; }))
      .filter(function (c) { return body.some(function (r) { return c.own ? ownSlot(cell(r, c.j), c.df) !== null : dayIn(slot(cell(r, c.j), c.df, c.key)); }); });
    // how a column's figures are written (step IN2, decision 9797): one currency, or per cents, on every figure that has a sign is the column's own form, the one the panel's card Number sets (`forms`);
    // with two signs in one column each cell keeps its own words (per cents of several lengths, 25% and 7.5%, each stand as typed), and so does a cell that holds words and no figure ("n/a"): they stand after the columns, as a date's day does
    sums.forEach(function (c, si) {
      tell({ phase: "build", done: 700 + Math.floor(si * 100 / sums.length), total: 1000 });
      var key = "m" + si, FF = figForm(c.eu); body.forEach(function (r) {
        var v = given(r, c.j), k = isNum(v) ? wears(r, c.j) : typeof v === "string" ? signIn(v) : ""; if (v === null || v === undefined) return;
        FF.cell(v, k, k.charAt(0) === "p" && c.j < r.length && isNum(r[c.j]) ? +wears(r, c.j).split(" ")[1] : null);
      });
      var E = FF.end(half(c.j)); if (E.form) (out.forms = out.forms || {})[key] = E.form;
      if (E.words || E.fig > 1 || c.own || (c.mixed && c.money)) days.push({ key: key, j: c.j, fig: E.fig, money: !!(c.mixed && c.money), eu: c.eu, unit: c.unit, own: c.own, form: E.form || null });
      if (c.own) (out.was = out.was || {})[key] = { words: 1 };
    });
    // a grouping's cell that says more than its name: "-", "N/A" or an error, which group as "Not given", and words of more than 120 letters, whose first 120 name the group (`told`, step IN2, the point D91)
    ix.forEach(function (d) { if (d.c.dates === undefined && !d.c.word && body.some(function (r) { return toldIn(cell(r, d.c.j)); })) { days.push({ key: d.key, j: d.c.j, told: 1 }); (out.told = out.told || []).push(d.key); } });
    if (days.length) out.said = days.map(function (c) { return c.key; });
    var hours = sums.map(function (c) { return !ac && !!best.tm && best.tm[c.j] > 0; });
    // a column whose every figure is an hour or a time taken by its format is written as one (14:30), with its seconds where a cell has some
    sums.forEach(function (c, si) {
      if (!hours[si] || (out.forms || {})["m" + si]) return; var n = 0, secs = false; body.forEach(function (r) { var v = cell(r, c.j); if (!isNum(v)) return; n++; if (Math.round(v * 86400) % 60) secs = true; });
      if (c.own && body.some(function (r) { var v = cell(r, c.j); return typeof v === "string" && figure(v, c.eu, c.unit) !== null; })) return;      // a column that is words by itself: "1.10" beside 14:30 is no hour (step HF4)
      if (n && best.tm[c.j] >= n) (out.forms = out.forms || {})["m" + si] = secs ? { k: "dur", p: "s" } : { k: "dur" };
    });
    var nomonth = 0, notnum = 0, seenDays = [];      // `seenDays`: how each day of a month that is words by itself was written
    body.forEach(function (r) {
      if (!(out.rows.length & 8191)) tell({ phase: "build", done: 800 + Math.floor(out.rows.length * 200 / body.length), total: 1000 });      // and how far its rows are made (step HF8)
      var row = ix.map(function (d) { var v0 = cell(r, d.c.j); var t = (d.c.dates !== undefined ? month(v0, null, d.c.dates) : null) || named0((d.c.word && v0 != null ? String(v0).replace(/\s+/g, " ").trim() : null) || text(v0)) || "Not given"; t = t.slice(0, 120); if (!has(d.at, t)) { d.at[t] = out.dims[d.key].length; out.dims[d.key].push(t); } return d.at[t]; });
      if (mon) { var m = month(cell(r, mon.j), null, df); if (m === null) nomonth++; row.push(m || ""); }
      sums.forEach(function (c, si) { var v = given(r, c.j), x = figure(v, c.eu, c.unit); if (x === null && typeof v === "string" && /%\s*$/.test(v)) x = number(v.replace(/%\s*$/, ""), c.eu); if (c.mixed) { x = null; out.mixed["m" + si].w.push(c.money ? coinWord(v, wears(r, c.j)) : sized(v, c.eu)); } else if (x === null && saysIn(v) && text(v) !== null) { notnum++; out.words["m" + si].push(out.rows.length); } row.push(x === null ? null : entire(x)); });      // an empty cell is kept as no value (null), never 0 (plan step NF1)
      if (moved) { var as = row; row = new Array(as.length); for (var o1 = 0; o1 < order.length; o1++) row[o1] = as[order[o1]]; }
      days.forEach(function (c) { if (c.own && !c.fig) { var w1 = cell(r, c.j), t1 = ownSlot(w1, c.df); if (typeof t1 === "number" && typeof w1 === "string") seenDays.push([out.rows.length, t1, clean(w1), row.length]); row.push(t1); return; } row.push(c.told ? toldIn(cell(r, c.j)) : c.money ? coinWord(given(r, c.j), wears(r, c.j)) : c.fig ? figSaid(given(r, c.j), wears(r, c.j), c) : slot(cell(r, c.j), c.df, c.key)); });      // words that are no day stay in its place
      out.rows.push(row);
    });
    if (mon && mon.own) { var OD = ownDays(seenDays); seenDays.forEach(function (q) { if (OD.rows[q[0]]) out.rows[q[0]][q[3]] = q[2]; }); (out.was = out.was || {}).month = OD.days ? { words: 1, days: OD.days } : { words: 1 }; }
    var chosen = {}; notes.cols.forEach(function (c) { var t = c.label.toLowerCase(); if (force[t] && (force[t] !== c.auto || KC.other[t])) chosen[c.label] = force[c.label.toLowerCase()]; });
    if (Object.keys(chosen).length) out.kinds = chosen;              // kept with the page: a newer file is read with the same choices
    if (count) out.counted = 1;                                      // so is the switch that counts the title and total rows
    notes.dims = keep.map(function (c) { return c.label; }); notes.sums = sums.map(function (c) { return c.label; }); notes.month = mon ? mon.label : ""; notes.nomonth = nomonth; notes.notnum = notnum;
    // a workbook's formulas (step MS1b), handed on with where the table came from in its sheet, so each is said anew for where its cells stand here
    // (PORTAL.sources.formulas): the sheet's row of the headings and of each kept row, the sheet's column of each column of the table. Months
    // written across the columns are laid another way: their formulas keep the file's figures
    // The sheet as it is (step WB1, docs/briefs/WB1.md; the owner, 24 December 2026: "the data source should replicate the same"): `notes.at`
    // says where the table stands in its sheet ({ rows: the sheet's row of the headings, then of each kept row; cols: the sheet's column of
    // each column of the table; n, m: how many rows and columns the sheet holds }), `notes.outside` every cell of the sheet that is no cell of the
    // table's own rows, by its address ([the sheet's row, its column, its word]: a title, rows above the headings, a total row, a second
    // table, what stands beside; in the row of headings, a cell over no column of the table). Table and `outside` together are the whole sheet.
    // Months across the columns (a summary printed on a sheet: the owner's workbook, 24 December 2026): the table for charts is the list they
    // are turned into, made beside the sheet, never in its place: the sheet's own words are handed as they stand (`grid`), with its formulas
    if (bestT && bestT.fx && ac) {
      var ex = extentOf(whole0); notes.grid = gridOf(whole0, ex.n, ex.m, ex.back, (TI >= 0 && bestT.of.get(head0)) || head0); if (whole0.fx.length) notes.fm = { list: fmList(whole0), rows: [], cols: [] };
    }
    if (bestT && bestT.fx && !ac) {
      var ofRow = new Map(), no = whole0.no || null, headS = (TI >= 0 && bestT.of.get(head)) || head, byKey = {}; bestT.forEach(function (r, i) { ofRow.set(r, i); });
      var rowNo = function (r) { var i = ofRow.get(r); return i == null ? -1 : no ? no[i] : i; };
      ix.forEach(function (d) { byKey[d.key] = d.c.j; }); if (mon) byKey.month = mon.j; sums.forEach(function (c, k) { byKey["m" + k] = c.j; });
      var atR = [rowNo(head)].concat(body.map(rowNo)), atC = out.cols.map(function (k) { return byKey[k]; }), inR = new Set(atR), inC = new Set(atC), outside = [], nn = 0, mm = 0;
      whole0.forEach(function (r, i) { var sr = no ? no[i] : i, tr = inR.has(sr); (r || []).forEach(function (v, c) { if (v == null || v === "") return; if (sr + 1 > nn) nn = sr + 1; if (c + 1 > mm) mm = c + 1; if (!(tr && inC.has(c))) outside.push([sr, c, typeof v === "string" ? v : String(v)]); }); });
      (whole0.aside || []).forEach(function (q) { outside.push([q[0], q[1], typeof q[2] === "string" ? q[2] : String(q[2])]); if (q[0] + 1 > nn) nn = q[0] + 1; if (q[1] + 1 > mm) mm = q[1] + 1; });      // a summary beside the table: left out of the table, there in the sheet
      notes.at = { rows: atR, cols: atC, n: nn, m: mm }; if (outside.length) notes.outside = outside;
      // the sheet's own words, a row for each of its rows that holds something (`grid`: { rows, at: the sheet's row of each, head: which of them is the row of headings }): what a sheet started empty keeps as `typed`
      var back = new Map(); (whole0.aside || []).forEach(function (q) { back.set(q[0] + "," + q[1], q[2]); });
      // a column of the table that is no column of dates is grouped by its cells' own words: its days stay as they are read ("2026-02-09"), so a save finds the same names again
      var plainCol = {}; out.cols.forEach(function (k) { if ((out.said || []).indexOf(k) < 0) plainCol[byKey[k]] = 1; });
      if (TI >= 0) whole0.forEach(function (r, i) { ofRow.set(r, i); }); var span9 = TI >= 0 ? [TB.list[TI].c0, TB.list[TI].c1] : null, atop = function (r, c) { return r === headS && (!span9 || (c >= span9[0] && c <= span9[1])); };
      notes.grid = gridOf(whole0, nn, mm, back, headS, given, function (c, r) { return atop(r, c) || (plainCol[c] && inR.has(rowNo(r))); }, span9);
      // a cell with a formula that answers a per cent wears it (`nf`), so its result is kept as the table reads it; never a whole column: a plain 5 or a day in it would read as 5 %
      var nf1 = []; whole0.fx.forEach(function (q) { var r = whole0[q[0]], p = r && !atop(r, q[1]) && isNum(r[q[1]]) && !half(q[1]) ? wears(r, q[1]) : ""; if (p.charAt(0) === "p") nf1.push([no ? no[q[0]] : q[0], q[1], { k: "pct", d: +p.split(" ")[1] || 0 }]); });
      if (nf1.length) notes.grid.nf = (notes.grid.nf || []).concat(nf1);
      if (whole0.fx.length) notes.fm = { list: fmList(whole0), rows: atR, cols: atC };
    }
    // (step R-Read-1) what the sheet holds, for the window that asks and for the source's page: `notes.tables` { at: which is read (-1: the sheet as one), sure, h: its row of names, by its place among the rows that hold something, list: [{ line: of its names, cell: its first name's address, names, rows }] };
    // `source.table` what the next file and a Save find it again by, with its box among the sheet's rows that hold something, for whatever reads the kept sheet; `source.tables` the list, where the page can read the sheet again
    if (TB) {
      var ord = [], k9 = 0, back9 = notes.grid && notes.grid.at.length ? new Map(notes.grid.at.map(function (x, i) { return [x, i]; })) : null, sr9 = function (i) { return whole0.no ? whole0.no[i] : i; }; whole0.forEach(function (r, i) { ord[i] = k9; if (r && !blank(r)) k9++; });
      var ix9 = function (i) { var x = back9 && back9.get(sr9(i)); return x === undefined || !back9 ? ord[i] : x; }, lt = function (c) { var w = ""; for (c += 1; c > 0; c = Math.floor((c - 1) / 26)) w = String.fromCharCode(65 + (c - 1) % 26) + w; return w; };
      var K9 = PR9, was9 = (od1 ? (od1.source || {}).tables : K9 ? K9.tables : null) || {}, know = od1 || K9, was1 = function (i) { var id = from9 ? from9[i] : null; return id === null || !KN ? null : know && id >= 0 ? was9.list[id] : KN.l.filter(function (k) { return k.id === id; })[0]; }, hows = TB.list.map(function (x, i) { var o = was1(i); return know ? howKept(o && o.how ? o : null, whole0, x, od1) : howOf(whole0, x); }), lines9 = TB.list.map(function (x, i) { return was1(i); }).map(function (x) { return x && (x.line || (know && x.forms)) ? Object.assign({}, x.line ? { line: x.line } : null, know && x.forms ? { forms: x.forms } : null) : null; });
      // how many rows a table that is not counted has: what this same reader counts of it once it is pressed (its line of names, its notes, its totals, months across it), so the count said is the count one gets; at a Save as the page will read it, by the kept sheet
      var rowsOf9 = function (x, i) {
        var m9 = Object.assign({}, map0, { table: i, told: TB, head: null, count: count }, lines9[i] && lines9[i].line ? { line: lines9[i].line } : null); if (od1) { delete m9.old; delete m9.at; delete m9.line; if (lines9[i] && lines9[i].line) m9.line = lines9[i].line; }
        try { return anyRead(name, kind, [whole0], m9, true).rows; } catch (e) { if (!e || !e.unreadable) throw e; return 0; }
      };
      var spotOf = function (x, i) { var o = know && was1(i), p = o && (o.spot || (o.box && [o.box[4], o.box[2], o.box[3]])); return p && (p[0] !== sr9(x.h) || p[1] !== x.c0) ? { spot: p } : null; };      // where its file has it, once a Save moved it
      notes.tables = { at: TI, sure: TB.sure, h: ix9(whole0.indexOf((TI >= 0 && bestT.of.get(head0)) || head0)), list: TB.list.map(function (x, i) {
        var o9 = Object.assign({ box: [sr9(x.r0), sr9(x.r1), x.c0, x.c1, sr9(x.h)], keys: howKeys(whole0, x), how: hows[i].how }, hows[i].odd.length ? { odd: hows[i].odd } : null, hows[i].file ? { file: hows[i].file } : null, spotOf(x, i), lines9[i]);
        if (i === TI) return Object.assign({ cell: lt(x.c0) + (lineOf0(whole0, x.h) + 1), names: notes.cols.map(function (c) { return c.label; }), rows: notes.rows }, o9);
        return Object.assign({ cell: lt(x.c0) + (lineOf0(whole0, x.h) + 1), names: labelsOf(whole0[x.h], x.c1 + 1).slice(x.c0), rows: rowsOf9(x, i) }, o9);
      }) }; 
      var sep9 = K9 || was9.list ? was9.sep : od1 ? (bookOf(od1) ? null : ",") : kind === "text" ? whole0.sep || "" : null, set9 = know ? was9.set : whole0.set; if (sep9 != null) notes.tables.sep = sep9; if (set9 && set9.length) notes.tables.set = set9;
      if (TI >= 0) { var b9 = TB.list[TI], by9 = (map0 && map0.table != null) || (from9 && from9[TI] === KN.own && ((kept8 && kept8.by) || KN.held)); out.source.table = { names: b9.names.slice(0, 60), beside: TB.list.filter(function (x) { return x !== b9 && x.names.length; }).map(function (x) { return x.names.slice(0, 60); }), c: [b9.c0, b9.c1], r: [ix9(b9.r0), ix9(b9.r1)], h: ix9(b9.h) }; if (by9) out.source.table.by = 1; if (own9) Object.assign(out.source.table, as9()); } else if ((map0 && map0.table != null) || (kept9 && kept9.whole)) out.source.table = { whole: 1 };
      if (notes.grid || od1 || (map0 && map0.table != null && !file)) out.source.tables = notes.tables;
    }
    if (KN) notes.met = { from: TB ? from9 : [], here: one9 !== null && one9 === KN.cur ? one9 : null, names: low9, own: map0 && map0.table != null ? (TI >= 0 ? from9[TI] : null) : KN.held || (map0 && map0.still) || (KN.own === KN.cur && kept9 && kept9.by) ? KN.own : null };      // for `pgAlign`: which table each one is, which one the file is alone, and which one a person pressed
    // the table a person pressed is not on this sheet: it is remembered by its names alone (`away`; by those of now where the file is that table alone), so the next file that has it is read by it again
    if (map0 && map0.still) { kept9 = map0.still; own9 = null; }
    if (TI < 0 && kept9 && kept9.by && kept9.names && !(map0 && map0.table != null)) out.source.table = Object.assign({ names: own9 && !TB ? own9.map(function (q) { return q[0]; }) : kept9.names, beside: kept9.beside || [], by: 1, away: kept9.away || 1 }, own9 ? as9() : kept9.as ? { as: kept9.as } : null); else if (TI < 0 && kept9 && kept9.whole && !(map0 && map0.table != null)) out.source.table = { whole: 1 };
    // which line the names are in, said where the rule was left or both lines may hold them (step HF3): `notes.names` { at, line, names, rows, is: the line as a source keeps it, row: 1 for a sheet's or a table's row }, and with it where it is to be
    // asked `others`, the same of the other line (seldom two), read the same way, and `over`: the file's rows down to the names in force, for a source that is read again on its own page
    // (a kept sheet's line by the names its file gave: the next file has them, whatever was typed over them since)
    var line9 = best[hi], h9 = PR9 && TB ? whole0.indexOf((TI >= 0 && bestT.of.get(line9)) || line9) : -1; if (h9 >= 0) line9 = line9.map(function (v, c) { var i = -1, w = pgLow(text(v)); TB.list.forEach(function (x, j) { if (x.h === h9 && c >= x.c0 && c <= x.c1) i = j; }); return i < 0 || !w ? v : pgFile(PR9.tables.list[i], w) === w ? v : pgFile(PR9.tables.list[i], w); });
    if (two) notes.line = lineKept(line9, !quiet && (two.few || (asked && hi > 0)));
    if (two && !(map && map.once) && (asked || hi !== two.was)) {
      var says = function (at, nt) { var x = { at: RH ? RH[at] : at, line: lineOf([best[at]])[0], names: nt.cols.map(function (c) { return c.label; }), rows: nt.rows, is: lineKept(best[at], two.few || at > 0) }; if (kind !== "text") x.row = 1; if (nt.places) x.places = nt.places; return x; }, lines = [two.at].concat(two.others);
      notes.names = says(hi, notes);
      if (asked && lines.indexOf(hi) >= 0) {
        notes.names.others = []; lines.forEach(function (at) { if (at !== hi) try { notes.names.others.push(says(at, anyRead(name, kind, tables, Object.assign({}, map0, { head: RH ? RH[at] : at, once: 1 }), file).notes)); } catch (e) { if (!e || !e.unreadable) throw e; } });
        if (!notes.names.others.length) delete notes.names.others; else if (!ac) notes.names.over = best.slice(0, hi + 1).map(function (r) { return r.map(function (c) { return c == null ? "" : String(c); }); });
      }
      if (!notes.names.others && hi === two.was) delete notes.names;
    }
    // a row of figures over figures read as the names with nothing to ask (a file with no names at all, "30, 60, 90"): said, never in silence (step FF1). `notes.named`: as `notes.names`; not said again of a line the source keeps
    if (two && !notes.names && !ac && !(map && (map.once || map.line)) && figured(head, best.slice(hi + 1, hi + 201), width)) notes.named = { at: hi, line: lineOf([best[hi]])[0], names: notes.cols.map(function (c) { return c.label; }), rows: notes.rows };
    if (notes.named && kind !== "text") notes.named.row = 1;
    if (notes.named && RH) notes.named.at = RH[hi];
    return { data: out, notes: notes };
  }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  // ---- a newer file for a page made from a file (the owner chose "refresh a page's file"). A page's KPIs know its columns by
  // their keys, so the new file's columns are put under the keys the page has: a column is the same one when its name and its
  // kind (a grouping, a figure, the month) are the same. What is new gets a key not in use; what is gone is named.
  function pgKind(d, k) { return k === "month" ? "month" : d.sums.indexOf(k) >= 0 ? "sum" : "dim"; }
  // The kinds a person chose stay (step R-Filter-2, the point F492, decision 10239). One rule: a choice belongs to the column it was made on. Every reading leads it once to the heading that column has now: at a Save by the
  // column's place in the sheet (`old.went`: { the heading it had: the one it has }), with a file by the source's own columns. The choice of a column that is not there waits; a column that comes new under its heading takes it
  // up, one that stood in the source never does, whatever it is called now. What waits stands among the kinds as it always did, under the heading its column had; where another column has that heading, in `waits` beside them
  // A column whose heading was typed anew has two names, the one it has now and the one its file gives it, for the program that writes the file knows nothing of the new one: `data.alias` ({ a heading a file gave, in small letters: the
  // one its column has now }). Its choice answers to both until another column has the old heading; a name typed and typed over, which no file ever gave, is forgotten (so a column a file had under two names says both, each its own too)
  // `pgWent(old, was, now, at)`: at a Save, `was` and `now` the sheet's headings as the reader names them, `at(j)` the place the column at `j` stood in -> { went, moved: { its key: the heading it was given } }
  function pgWent(old, was, now, at) {
    var out = { went: {} }; now.forEach(function (t, j) { var c = at(j), k; if (c >= was.length) return; out.went[pgLow(was[c])] = t; k = was[c] !== t ? old.cols.filter(function (x) { return old.labels[x] === was[c]; })[0] : null; if (k) (out.moved = out.moved || {})[k] = t; }); return out;
  }
  // `pgWhere(old)`: a heading as it was kept -> the one its column has now, null where no column stood under it or it is gone
  function pgWhere(old) {
    var W = old.went, M = old.moved || {}, L = {}; (old.cols || []).forEach(function (k) { L[pgLow((old.labels || {})[k])] = M[k] || (old.labels || {})[k]; });
    return function (t) { var l = pgLow(t), O = W || L; return has(O, l) ? O[l] : null; };
  }
  // for the reader, before it knows what each column is: `force` the kinds asked for by heading, of them `mine` a person's kept ones, `there` the headings of columns that stood in the source, `waits` the choices of those away,
  // `other` where this sheet is told another kind than was kept. `map.kinds`: with a Save (`map.old`) what the sheet itself says by the headings it has now (a column under Text), else the source's choices or those of a window
  function pgKept(map) {
    var od = map && map.old, B = ((map && map.bides) || []).filter(function (t) { return t && t.stood; })[0], stood = od ? pgStood(od) : (B && B.stood) || {}, W = (od || map || {}).went, out = { force: {}, mine: {}, there: {}, waits: {}, other: {} };
    var now = od || W ? pgWhere(od || map) : B ? function (t) { return has(stood, pgLow(t)) ? t : null; } : function (t) { return t; }, each = function (o, fn) { if (o && typeof o === "object") Object.keys(o).forEach(function (t) { if (A_KINDS[o[t]]) fn(t, pgLow(t), o[t]); }); };
    Object.keys(W ? {} : stood).forEach(function (t) { out.there[t] = 1; }); Object.keys(W || {}).forEach(function (t) { out.there[pgLow(W[t])] = 1; });
    each(od ? od.kinds : map && map.kinds, function (t, l, k) { var n = now(t); if (n === null) out.waits[l] = k; else { out.force[pgLow(n)] = k; out.mine[pgLow(n)] = 1; } }); each(od ? od.waits : B && B.waits, function (t, l, k) { if (!out.waits[l]) out.waits[l] = k; });
    if (od) each(map.kinds, function (t, l, k) { var w = out.force[l] || (!out.there[l] && out.waits[l]); if (w && w !== k) out.other[l] = 1; out.force[l] = k; });
    var AL = (od ? od.alias : B && B.alias) || {}, KN = {}; each(od ? od.kinds : map && map.kinds, function (t, l, k) { KN[l] = k; });      // the other name of a column: with a file always, in a sheet saved, or another table of it counted, only where its column is not in it
    Object.keys(AL).forEach(function (f) { var k = KN[pgLow(AL[f])]; if (k && !out.waits[f] && !((od || W || (map && map.kept)) && now(AL[f]) !== null)) out.waits[f] = k; }); return out;
  }
  // and for what is kept: the choices of `old`, and the names its columns go by, under the headings `data` has. `now`: what this reading was told and would have read otherwise; it stands before what was kept
  function pgChose(data, old, now) {
    var by = {}, K = {}, W = {}, H = {}, mine = {}, was = {}, at = pgWhere(old), sheet = old.went || old.moved, A = old.alias || {}, late = []; now = now || {};
    data.cols.forEach(function (k) { by[pgLow(data.labels[k])] = data.labels[k]; }); Object.keys(now).forEach(function (t) { if (!has(by, pgLow(t))) by[pgLow(t)] = t; }); Object.keys(old.went || {}).forEach(function (t) { mine[pgLow(old.went[t])] = 1; });
    (old.cols || []).forEach(function (k) { var t = old.labels[k], n = !sheet && data.cols.indexOf(k) >= 0 ? data.labels[k] : at(t); was[pgLow(t)] = n; if (n !== null) mine[pgLow(n)] = 1; });
    // the column kept under `t` -> { h: its heading, to: the same in `data`, undefined where it is away, more: the headings of new columns that are its other names }
    var led = function (t) {
      var l = pgLow(t), n = has(was, l) ? was[l] : at(t), h = n === null ? t : n, to = n === null && mine[l] ? undefined : by[pgLow(h)];
      return { h: h, to: to, more: to !== undefined && old.went ? [] : Object.keys(A).filter(function (f) { return pgLow(A[f]) === l && has(by, f) && !mine[f]; }).map(function (f) { return by[f]; }) };
    }, put = function (h, k) { if (!has(K, h)) K[h] = has(now, h) ? now[h] : k; }, wait = function (h, k) { if (!has(by, pgLow(h)) && !has(K, h)) K[h] = k; else if (!has(W, h)) W[h] = k; };
    [old.kinds, old.waits].forEach(function (o, away) { var last = {}; Object.keys(o || {}).forEach(function (t) { last[pgLow(t)] = t; }); Object.keys(o || {}).forEach(function (t) {
      if (last[pgLow(t)] !== t) return; var q = away ? { h: t, to: mine[pgLow(t)] ? undefined : by[pgLow(t)], more: [] } : led(t); if (q.to !== undefined) put(q.to, o[t]); late.push([q, t, o[t], away]);
    }); });
    late.forEach(function (x) {
      var q = x[0]; q.more.forEach(function (h) { put(h, x[2]); }); if (q.to !== undefined || q.more.length) return; wait(q.h, x[2]);
      if (!x[3] && has(by, pgLow(q.h))) Object.keys(A).forEach(function (f) { if (pgLow(A[f]) === pgLow(x[1]) && !has(by, f)) wait(f, x[2]); });      // another column has its heading now: it waits under its other names by itself
    });
    var Q = {}; Object.keys(now).concat(Object.keys(K)).forEach(function (t) { Q[t] = has(K, t) ? K[t] : now[t]; }); if (Object.keys(Q).length) data.kinds = Q; else delete data.kinds; if (Object.keys(W).length) data.waits = W; else delete data.waits;
    // the names: a heading typed anew leaves the one a file gave beside it, asleep while another column has it and gone once that one goes away with it; the one a file gives is noted too, for a column that has another
    var two = {}; Object.keys(A).forEach(function (f) { var q = led(A[f]), l = pgLow(A[f]), n = q.to !== undefined ? q.to : q.more[0]; two[l] = 1; if ((n === undefined && has(by, pgLow(q.h))) || (l !== f && has(was, f) && (was[f] === null || !has(by, pgLow(was[f]))))) return; H[f] = n || q.h; if (n && !old.went) H[l] = n; });
    Object.keys(old.went || {}).forEach(function (l) { if (l && !two[l] && !has(A, l) && pgLow(old.went[l]) !== l) H[l] = old.went[l]; }); if (!old.went) Object.keys(H).forEach(function (f) { if (has(by, f)) H[f] = by[f]; });
    if (Object.keys(H).length) data.alias = H; else delete data.alias;
  }
  function pgLow(t) { return String(t == null ? "" : t).toLowerCase().replace(/\s+/g, " ").trim(); }
  function pgObjs(d) {                                                // every row as { key: a name, a month or a figure }
    return d.rows.map(function (r) { var o = {}; d.cols.forEach(function (k, i) { o[k] = pgKind(d, k) === "dim" ? d.dims[k][r[i]] : r[i]; }); (d.said || []).forEach(function (k, i) { o["~" + k] = r[d.cols.length + i]; }); return o; });      // a date's day (step IN2) under "~" and its column's key
  }
  // `like.said`: the columns whose dates have their day; `like.was`: the record it stands in the place of, whose groupings and figures keep their order beside a new order of columns, so a dashboard keeps the tiles it opens with (F280)
  function pgPack(like, cols, kinds, labels, objs) {
    var W = like.was, old = W ? (W.sums || []).concat(Object.keys(W.dims || {})) : [], stood = old.filter(function (k) { return cols.indexOf(k) >= 0; }), list = stood.concat(cols.filter(function (k) { return stood.indexOf(k) < 0; }));
    var days = (like.said || []).filter(function (k, i, l) { return l.indexOf(k) === i && cols.indexOf(k) >= 0; });
    var out = { title: like.title, source: like.source, dims: {}, cols: cols, sums: list.filter(function (k) { return kinds[k] === "sum"; }), labels: {}, month: cols.indexOf("month") >= 0 ? "month" : "", rows: [] }, at = {};
    cols.forEach(function (k) { out.labels[k] = labels[k]; }); list.forEach(function (k) { if (kinds[k] === "dim") { out.dims[k] = []; at[k] = {}; } });
    if (days.length) { out.said = days; var told = days.filter(function (k) { return kinds[k] === "dim" && !objs.some(function (o) { return typeof o["~" + k] === "number"; }); }); if (told.length) out.told = told; }      // `told`: a grouping's own words, no day among them
    objs.forEach(function (o) {
      out.rows.push(cols.map(function (k) {
        if (kinds[k] === "sum") return typeof o[k] === "number" ? o[k] : null;      // a blank stays no value (plan step NF1)
        if (kinds[k] === "month") return o[k] || "";
        var t = o[k] == null || o[k] === "" ? "Not given" : String(o[k]); if (!has(at[k], t)) { at[k][t] = out.dims[k].length; out.dims[k].push(t); } return at[k][t];
      }).concat(days.map(function (k) { var v = o["~" + k]; return v == null ? null : v; })));
    });
    return out;
  }
  // values by a column's key, put under the keys the columns have now (step DC2): `to` { old key: new key }; a key with none goes
  function pgKeyed(o, to) { var out = {}; Object.keys(o || {}).forEach(function (k) { if (has(to, k)) out[to[k]] = o[k]; }); return out; }
  // `old.keys` as it stands after a file whose columns got new keys: what a formula of another source finds its column by (PORTAL.sources.keyNow)
  function went(old, data, place) {
    var ks = Object.assign({}, old.keys || {}), now = {}; Object.keys(place).forEach(function (k) {
      if (data.cols.indexOf(k) >= 0) return; var to = data.cols.filter(function (n) { return old.cols.indexOf(n) < 0 && pgLow(data.labels[n]) === pgLow(place[k]); })[0]; if (to) { ks[k] = to; now[k] = to; }
    }); if (Object.keys(ks).length) data.keys = ks;
    // what the column wears, its width and its place go with it to its new key (F335): the look is kept by the columns' keys, by its one rule
    var L = PORTAL.sources && PORTAL.sources.look; if (data.look && L && L.follow && Object.keys(now).length) data.look = L.follow(data.look, now);
  }
  // `stays`: the same sheet read again (a Save, a copy), so a day the app wrote ("2 Mar 2026") is still the day it was written as before; a newer file says its own
  // `nt` (step FF1, F538): what the reader said of the file; where the source's names were a row of the list (`nt.places`), each column goes by the name that stands over it now, so its key, its kind and all that reads it stay
  function placed(old, places) {
    var to = {}, L = {}, N = null, K = null; places.forEach(function (q) { to[q[0]] = q[1]; }); Object.keys(old.labels || {}).forEach(function (k) { var t = pgLow(old.labels[k]); L[k] = has(to, t) ? to[t] : old.labels[k]; });
    if (old.names) { N = {}; Object.keys(old.names).forEach(function (k) { var h = old.names[k], t = h && pgLow(h.from); if (!h || !has(to, t)) N[k] = h; else if (pgLow(to[t]) !== pgLow(h.to)) N[k] = { from: to[t], to: h.to }; }); }
    if (old.kinds) { K = {}; Object.keys(old.kinds).forEach(function (t) { K[has(to, pgLow(t)) ? to[pgLow(t)] : t] = old.kinds[t]; }); }
    return Object.assign({}, old, { labels: L }, N ? { names: N } : null, K ? { kinds: K } : null);
  }
  // the same for a name that stood in two tables of a sheet (`nt.called`, step R-Read-1): where its column stood in the sheet (`went`) and its other names (`alias`) go by the new one too, so the kind a person chose stays with it (step R-Filter-2)
  function calledSo(old, l) {
    var to = {}, o = placed(old, l), W, A; l.forEach(function (q) { to[q[0]] = q[1]; }); if (old.went) { W = {}; Object.keys(old.went).forEach(function (t) { if (!has(to, t)) W[t] = old.went[t]; }); Object.keys(old.went).forEach(function (t) { if (has(to, t)) W[pgLow(to[t])] = old.went[t]; }); o.went = W; }
    if (old.waits) { o.waits = {}; Object.keys(old.waits).forEach(function (t) { var h = pgLow(t); o.waits[has(to, h) ? to[h] : t] = old.waits[t]; }); }
    if (old.lost) { o.lost = {}; Object.keys(old.lost).forEach(function (k) { var h = pgLow(old.lost[k].n); o.lost[k] = has(to, h) ? Object.assign({}, old.lost[k], { n: to[h] }) : old.lost[k]; }); }      // (the columns of the table that is away)
    if (old.alias) { A = {}; Object.keys(old.alias).forEach(function (t) { var h = pgLow(old.alias[t]); A[has(to, t) ? pgLow(to[t]) : t] = has(to, h) ? to[h] : old.alias[t]; }); o.alias = A; } return o;
  }
  // what the source goes on knowing of its tables: each is numbered as `tablesKnown` has it from now on, in what was put aside too, and one that is not on this sheet is kept in `knew`. A table once known stays known, so none is taken for another one that
  // shares its headings (the review 8126631718). Its end (10200): one that somebody pressed or chose something on stays, and so does one with the headings of such a one; of all others the last KNEW, the newest first. One let go leaves
  // its columns' keys behind, as a column that is gone does (`lost`), and the note of it goes. A source on whose tables nothing was ever counted by itself keeps none
  var KNEW = 6;
  function tablesKept(data, KN, nt) {
    var M = nt.met, to = {}, ap = data.apart || [], need = {}, knew = [], n = 0, any = ap.length > 0, put = function (id, v) { if (id !== null && id !== undefined) { need[id] = v; any = true; } }; M.from.forEach(function (id, j) { if (id !== null && id !== undefined) to[id] = j; });
    ap.forEach(function (e) { if (!e.whole && ((e.table || {}).by || (e.line || {}).by || ["kinds", "waits", "alias"].some(function (f) { return e[f] && Object.keys(e[f]).length; }) || (e.look && Object.keys(e.look).length))) put(e.on[0][0], 1); }); put(M.own, 1); put(M.here, 1);
    KN.l.forEach(function (k) { if (!need[k.id]) KN.l.some(function (x) { return need[x.id] === 1 && [x.names, x.file].some(function (l) { return String(l) === String(k.file) || String(l) === String(k.names); }) && (need[k.id] = 2); }); });
    KN.l.forEach(function (k) { if (has(to, k.id) || !any || (!need[k.id] && ++n > KNEW)) return; to[k.id] = -2 - knew.length; var x = { names: k.names, file: k.file }; if (k.id === M.here && M.names) { x.names = M.names; x.file = M.names.map(function (w) { return byFile(data.alias, w); }); } if (k.spot) x.spot = k.spot; if (k.line) x.line = k.line; if (k.id === M.own) x.own = 1; if (k.id === M.here) x.here = 1; knew.push(x); });
    var gone = ap.filter(function (e) { return !e.whole && !has(to, e.on[0][0]); }), left = pgSleep({ apart: gone }); ap = ap.filter(function (e) { return gone.indexOf(e) < 0; }); Object.keys(left).forEach(function (c) { if (data.cols.indexOf(c) < 0 && !has(data.lost || {}, c)) data.lost = Object.assign({}, data.lost, function (o) { o[c] = left[c]; return o; }({})); });
    if (ap.length) data.apart = ap.map(function (e) { return Object.assign({}, e, { on: e.on.map(function (q) { return [has(to, q[0]) ? to[q[0]] : -1].concat(q.slice(1)); }) }); }); else delete data.apart; if (knew.length) data.knew = knew; else delete data.knew;
  }
  // rows added, a copy as a free sheet: the sheet is laid anew from the table that is counted and holds it alone from then on; what was put aside of the others waits as over a file without them
  function tablesAlone(data, old) { var KN = tablesKnown(old); if (KN.l.length) tablesKept(data, KN, { met: { from: [], here: KN.cur, own: ((old.source || {}).table || {}).by || KN.held ? KN.own : null } }); return data; }
  function pgAlign(old, nw, stays, nt) {                                      // -> { data: the new file under the page's keys, gone: [names], fresh: [names] }
    var take = {}, taken = {}, gone = [], fresh = [], inUse = {}, kinds = {}, labels = {}, cols = [], G, nd, nm, TN = nt && nt.turned ? pgTurn(old, nt.turned.k, nt.turned.blank || (old.apart || [])[nt.turned.e]) : null; if (TN) old = TN.d; G = keysGiven(old); nd = G.d; nm = G.m; var KN = nt && nt.met ? tablesKnown(old) : null; old = pgBare(old); if (nt && nt.places) old = placed(old, nt.places); if (nt && nt.called) old = calledSo(old, nt.called);      // (never both)
    // a renamed column is found by the file's own name for it, by the name it has now, and by the one it was given (point F239, decision 9901): each column by its own heading first, then those left by the
    // name given, so a file that holds both keeps the file's own as the column and the other is a new one
    // a column this file no longer holds leaves its key behind with its heading and kind (`data.lost`; step HF9, point F408, decision 10038): when the heading comes back, of the same kind, it is the same
    // column under the same key, so the tiles, filters, formulas and links that read it wake up instead of standing dead beside a second one
    var lost = Object.assign({}, old.lost), sleep = pgSleep(old); Object.keys(sleep).forEach(function (k) { if (has(lost, k) || old.cols.indexOf(k) >= 0) delete sleep[k]; else lost[k] = sleep[k]; });      // (`sleep`: of the readings of its sheet that are not counted, step R-Read-1)
    var held = old.names || {}, called = {}, met = {}, other = {}, find = function (k, t) { var kd = pgKind(old, k); if (!met[k]) met[k] = nw.cols.filter(function (n) { return !taken[n] && pgKind(nw, n) === kd && (kd === "month" || pgLow(nw.labels[n]) === pgLow(t)); })[0]; if (met[k]) taken[met[k]] = 1; };
    old.cols.forEach(function (k) { var h = held[k], l = pgLow(old.labels[k]); if (h && h.from && h.to && (l === pgLow(h.from) || l === pgLow(h.to))) called[k] = h; });
    old.cols.forEach(function (k) { inUse[k] = 1; if (called[k]) find(k, called[k].from); }); old.cols.forEach(function (k) { find(k, old.labels[k]); }); old.cols.forEach(function (k) { if (called[k]) find(k, called[k].to); });
    old.cols.forEach(function (k) {
      var hit = met[k]; if (hit) { take[hit] = k; cols.push(k); kinds[k] = pgKind(old, k); labels[k] = nw.labels[hit]; if (called[k] && pgLow(labels[k]) !== pgLow(old.labels[k])) other[k] = 1; } else gone.push(old.labels[k] || k);
    });
    nw.cols.forEach(function (n) {
      if (taken[n]) return; var kd = pgKind(nw, n), k;
      // a renamed column whose header was missing from the file before (step DA3h) comes back under its key, so its rename holds again
      // (its key is given to no other column meanwhile)
      var backBy = function (y) { return Object.keys(held).filter(function (w) { return !inUse[w] && held[w] && pgLow(held[w][y]) === pgLow(nw.labels[n]) && w.charAt(0) === (kd === "sum" ? "m" : "d") && w !== "month" && (y === "from" || !nw.cols.some(function (q) { return !taken[q] && pgLow(nw.labels[q]) === pgLow(held[w].from); })); })[0]; }, back = backBy("from") || backBy("to");
      if (!back && kd !== "month") back = Object.keys(lost).filter(function (w) { return !inUse[w] && lost[w] && lost[w].k === kd && pgLow(lost[w].n) === pgLow(nw.labels[n]); })[0];
      if (kd !== "month" && back) k = back; else
      if (kd === "month") k = "month"; else do { k = kd === "sum" ? "m" + nm++ : "d" + nd++; } while (inUse[k] || has(held, k) || has(lost, k) || has(old.keys || {}, k));
      inUse[k] = 1; take[n] = k; cols.push(k); kinds[k] = kd; labels[k] = nw.labels[n]; fresh.push(nw.labels[n]);
    });
    cols = nw.cols.map(function (n) { return take[n]; });      // in the order of the file that is used now (step IN2)
    (nw.said || []).forEach(function (n) { take["~" + n] = "~" + take[n]; });
    var objs = pgObjs(nw).map(function (o) { var x = {}; Object.keys(o).forEach(function (n) { x[take[n]] = o[n]; }); return x; });
    // the names of its groupings go the way their column goes (step KN1): the older way as the reader read them, else as the sheet shows them; and each by the one name its amount has in this source (`pgCalled`)
    var FW = faceWays(old), AR = nw.asRead, NF = nw.face || {}, plainly = {}; nw.cols.forEach(function (n, j) {
      var k = take[n], l, one, of; if (kinds[k] !== "dim") return; if ((FW[k] === undefined || FW[k] === 3) && NF[n] !== undefined) FW[k] = FW[k] === 3 || (met[k] && plainIn((old.dims || {})[k])) ? 2 : NF[n];
      if ((FW[k] === 0 || FW[k] === 2) && AR && AR.dims[n] !== nw.dims[n]) { plainly[n] = 1; objs.forEach(function (o, i) { var t = AR.dims[n][AR.rows[i][j]]; if (t != null) o[k] = t; }); }
      if (stays && !old.dims) return;      // (a Save, a copy as a sheet: named as its sheet is read, `shown0`)
      l = plainly[n] ? AR.dims[n] : nw.dims[n]; one = pgCalled(FW, k, l, (old.dims || {})[k], stays ? "again" : bookOf(nw) ? "book" : "list"); if (!one) return;
      of = new Map(); l.forEach(function (t, i) { of.set(t, one[i]); }); objs.forEach(function (o) { if (of.has(o[k])) o[k] = of.get(o[k]); }); if (FW[k] === 1 && !FW["~" + k] && NF["~" + n]) FW["~" + k] = NF["~" + n];
    });
    old.cols.forEach(function (k) { if (!met[k] && k !== "month") lost[k] = { n: String(old.labels[k] || k), k: pgKind(old, k), a: stood(k) }; });
    // and it stands where it stood among the figures or the names (`a`: the one before it), so a dashboard built of them leads with it again
    var was = Object.assign({}, old, { sums: (old.sums || []).slice(), dims: Object.assign({}, old.dims) }), names = Object.keys(old.dims || {});
    function stood(k) { var l = pgKind(old, k) === "sum" ? old.sums || [] : Object.keys(old.dims || {}); return l[l.indexOf(k) - 1] || ""; }
    function put(k) { var l = lost[k].k === "sum" ? was.sums : names, a = lost[k].a; if (l.indexOf(k) >= 0) return; l.push(k); while (a && l.indexOf(a) < 0 && lost[a]) { if (cols.indexOf(a) >= 0) put(a); else a = lost[a].a; } l.splice(l.indexOf(k), 1); l.splice(a ? l.indexOf(a) + 1 : 0, 0, k); }
    Object.keys(lost).forEach(function (k) { if (cols.indexOf(k) >= 0) put(k); }); names.forEach(function (k, i) { if (!i) was.dims = {}; was.dims[k] = 1; });
    Object.keys(lost).forEach(function (k) { if (cols.indexOf(k) >= 0) delete lost[k]; });
    var fm1 = pgKeyed(nw.forms, take);
    var data = pgPack({ was: was, title: old.title, source: nw.source, said: (nw.said || []).map(function (n) { return take[n]; }) }, cols, kinds, labels, objs);
    PG_CARRY.forEach(function (k) { if (old[k] != null) data[k] = old[k]; });      // the page's own columns, links and choices stay with it
    Object.keys(sleep).forEach(function (k) { delete lost[k]; }); if (Object.keys(lost).length && !(TN && TN.first)) data.lost = lost; else delete data.lost;
    if (Object.keys(fm1).length) data.forms = fm1;      // how the file writes its figures: the file's that is used now
    var W0 = old.was || {}, W1 = pgKeyed(AR ? Object.keys(nw.was || {}).reduce(function (o, n) { var x = plainly[n] ? (AR.was || {})[n] : nw.was[n]; if (x) o[n] = x; return o; }, {}) : nw.was, take), WS = {}; Object.keys(W0).concat(Object.keys(W1)).forEach(function (k) {      // how each column was written before its kind was changed (step HF4)
      var a = Object.assign({}, W0[k], W1[k]), dy = Object.assign({}, stays && W0[k] && W0[k].days, W1[k] && W1[k].days); delete a.days; if (Object.keys(dy).length) a.days = dy; if (Object.keys(a).length) WS[k] = a;
    }); if (Object.keys(WS).length) data.was = WS; else delete data.was;
    if (old.dims) Object.keys(Object.assign({}, old.dims, data.dims)).forEach(function (k) { faceKept(FW, k, old, data.dims[k]); }); faceSet(data, FW, !!old.face || !!nw.face);
    pgChose(data, old, nw.kinds);
    if (nw.counted) data.counted = 1;                                // the title and total rows counted, as the reader chose (step NE1: a save let the choice go)
    // a formula of another source that reads a column follows it to its new key (step FS2): its kind is another one now, or its heading was typed anew
    // (`old.moved`: { its key: the heading at its place now }, handed by a save of the sheet)
    var place = {}; old.cols.forEach(function (k) { place[k] = (old.moved && old.moved[k]) || old.labels[k]; }); if (gone.length && fresh.length) went(old, data, place);
    if (nw.words) data.words = pgKeyed(nw.words, take); if (nw.mixed) data.mixed = pgKeyed(nw.mixed, take); if (nw.unit) data.unit = pgKeyed(nw.unit, take);
    if (fresh.length) data.source = Object.assign({}, nw.source, { fresh: cols.filter(function (k) { return old.cols.indexOf(k) < 0; }) });      // the columns that came new with this file, by key (step DC2)
    var av = (nw.avg || []).map(function (n) { return take[n]; }).filter(function (k) { return k && data.sums.indexOf(k) >= 0 && !other[k]; }); (old.avg || []).forEach(function (k) { if (other[k] && data.sums.indexOf(k) >= 0) av.push(k); }); if (av.length) data.avg = av; else delete data.avg;      // under its other name an averaged column stays one (F239)
    if (KN && KN.l.length) tablesKept(data, KN, nt);
    data = keepGiven(old, pgNoted(data)); if (nt && nt.places) Object.defineProperty(data, "placed", { value: nt.places, configurable: true }); else if (nt && nt.called) Object.defineProperty(data, "recalled", { value: nt.called, configurable: true });      // said to Add and to the window (`newSaid`), never kept
    return { data: data, gone: gone, fresh: fresh };
  }
  // Add, by one fixed rule: with a month column, the months of the new file take the place of the same months and every other
  // month stays; without one, the new rows are put after the rows that are there. A column only one of the two has stays, empty in the other.
  // two tables joined: what a column's rows are written with now says whether it is added up (F210), never what either table said before. `at`: the place each row of `a` had in the old one
  function pgUnits(old, nw, a, b, at, cols, kinds) {
    var M = {}, one = {}, said = []; cols.forEach(function (k) {
      // rows whose currency is another than that of those that stand: nothing of the column is added up from here on, and each cell keeps its words (step RD1, F286)
      var CC = kinds[k] === "sum" ? pgCoins(old, nw, a, b, at, k) : null; if (CC) { M[k] = { u: coinSaid(CC.codes), w: CC.words }; a.concat(b).forEach(function (o, i) { o[k] = null; o["~" + k] = CC.words[i]; }); said.push(k); return; }
      if (kinds[k] !== "sum" || ![old, nw].some(function (d) { return (d.mixed || {})[k] || (d.unit || {})[k]; })) return;
      var say = function (d, o, i) { var m = (d.mixed || {})[k], u = (d.unit || {})[k]; return m ? m.w[i] : o[k] == null ? null : o[k] + (u ? " " + u : ""); }, L = a.map(function (o, i) { return say(old, o, at[i]); }).concat(b.map(function (o, i) { return say(nw, o, i); }));
      var U = unitsOf(L.filter(function (v) { return v != null; })), all = a.concat(b), many = U.said.length > 1; if (many) M[k] = { u: U.said.slice(0, 4), w: L }; else if (U.said.length) one[k] = U.said[0];
      all.forEach(function (o, i) { o[k] = many || L[i] == null ? null : number(L[i], false); });
    });
    return { mixed: M, unit: one, said: said };
  }
  // the currencies of a column of two tables joined, where there is more than one: { codes, words: every row's cell as it says itself }, else null. A cell's currency is its own words', else its table's form
  function pgCoins(old, nw, a, b, at, k) {
    var T = [[old, a], [nw, b]], S = typeof PORTAL !== "undefined" && PORTAL.sources, words = [], F = T.map(function (t) { return (t[0].forms || {})[k] || null; }), plain = function (f) { return !f || f.k !== "cur"; };
    if (!T.some(function (t, i) { return (t[0].mixed || {})[k] || (t[0].said || []).indexOf(k) >= 0 || !plain(F[i]); })) return null;
    if (!T.some(function (t) { return (t[0].mixed || {})[k] || (t[0].said || []).indexOf(k) >= 0; }) && (plain(F[0]) || plain(F[1]) || F[0].cur === F[1].cur)) return null;
    T.forEach(function (t, i) { var m = (t[0].mixed || {})[k], f = F[i]; t[1].forEach(function (o, n) { var w = o["~" + k]; words.push(typeof w === "string" ? w : m ? m.w[i ? n : at[n]] : o[k] == null ? null : f && S && S.figWords ? S.figWords(o[k], f) : f && f.k === "cur" ? coinWord(o[k], "cur " + f.cur + " " + (f.d || 0)) : String(o[k])); }); });
    var C = coinsOf(words); return C.codes.length > 1 ? { codes: C.codes, words: words } : null;
  }
  // a kept sheet read again (a Save, a working out anew): a workbook's cell of money is typed as its bare figure ("20", drawn $20.00 by its number format), so beside a "\u20ac30.00" it would be read as a figure with no sign, which is the
  // other one's (RD1), and dollars were added to euros (step R-Drawn-1, F502; decision 10220). So where a column holds two currencies the reader is handed each bare figure with the sign its cell wears, and says the rest by its one rule
  // (`coinsOf`). `d` the record as it stood, `keys` the key each column of `g` had, `g` the sheet's rows of words, their headings with them -> [null | { cur, two }] a column: `two`, the record has two currencies in it already, so what a
  // cell wears says which; `cur`, the file's one currency, beside which a cell holds another now. A form chosen by hand only draws (F334): it never says what money a figure is. `coined(t, nf, C)`: the word of one cell for the reader
  function coins2(d, keys, g) {
    return keys.map(function (k, j) {
      if (!k) return null; var f = (d.forms || {})[k], names = (d.dims || {})[k], u = (d.mixed || {})[k], cur = f && f.k === "cur" ? f.cur : "", i, t, c, seen = -1, dig = function (n) { return n >= 48 && n <= 57; };
      if (coinsOf(u ? u.u : Array.isArray(names) ? names : []).codes.length > 1) return { cur: "", two: 1 }; if (!cur) return null;
      for (i = 1; i < g.length; i++) {      // (a sign met before with nothing but its figure after it is not read again: 250,000 rows of "$10.50")
        t = g[i][j]; if (!t || bare1(t) || (t.charCodeAt(0) === seen && dig(t.charCodeAt(1)) && dig(t.charCodeAt(t.length - 1)) && !/[A-Za-z]/.test(t))) continue;
        if ((c = coinIn(t)) && c !== cur) return { cur: cur }; if (c && !/[A-Za-z0-9.,+\-\s(]/.test(t.charAt(0))) seen = t.charCodeAt(0);
      } return null;
    });
  }
  function coined(t, nf, C) {
    var S = typeof PORTAL !== "undefined" && PORTAL.sources, cur = nf && nf.k === "cur" ? (C.two ? nf.cur : C.cur) : ""; return cur && S && t !== "" && PLAIN.test(t) ? S.figWords(+t, { k: "cur", cur: cur, d: nf.d }) : t;
  }
  // how two tables joined write their figures (step HF4, decision 10057): adding rows never changes how a row that stands is drawn, and a new row is drawn as its own cell says. So a column has one form only where every cell of
  // both tables is drawn by it as its own table drew it (`draw`, the sheet's own rule); else it has none, as a file with two signs has none, and each cell keeps the words it showed beside its figure ("$10.50" beside "\u20ac30.00",
  // "25" beside "25%"). A table with no form whose cells hold their words has two signs, never none: its words are asked, not its missing form. In a column that is words by itself (`own`) a cell keeps the words it is named by.
  // A form a person chose for the column (`look.wear`, or by hand on its sheet) stays the one it is drawn by, over these: what its figures are worth and how its cells are named is asked of the files' forms alone (F334), so an
  // added 25% is a quarter under Money, and $10.50 one name whatever it wears. `a`, `b` their rows by key -> { forms, said: the columns whose rows hold words now }
  function pgSigns(old, nw, a, b, cols, kinds, own) {
    var PP = typeof PORTAL !== "undefined" ? PORTAL : {}, S = PP.sources, R = PP.cells && PP.cells.rules, write = S && S.figWords ? S.figWords : function (v) { return String(v); }, draw = R && R.tword ? function (t, f) { return f ? R.tword({ t: t, nf: f }).t : t; } : function (t) { return t; }, F = {}, said = [];
    cols.forEach(function (k) {
      if (kinds[k] !== "sum") return; var tail = "~" + k, raw = (old.forms || {})[k] || null, nums = function (l) { return l.filter(function (o) { return typeof o[k] === "number"; }); };
      var T = [{ f: raw, rows: nums(a) }, { f: (nw.forms || {})[k] || null, rows: nums(b) }], fa = T[0].f, fb = T[1].f, J = null, says = function (o, f) { return o[tail] != null ? String(o[tail]) : write(o[k], f); };
      if (!T[0].rows.length || !T[1].rows.length || JSON.stringify(fa) === JSON.stringify(fb)) J = (T[0].rows.length ? fa : fb) || null;
      else J = [fa, fb, fa && fb && fa.k === "pct" && fb.k === "pct" ? { k: "pct" } : null].filter(function (f) {
        return f && T.every(function (x) { return x.rows.every(function (o) { return draw(says(o, f), f) === draw(says(o, x.f), x.f) && (!own[k] || says(o, f) === says(o, x.f)); }); });
      })[0] || null;
      if (J) { F[k] = J; return; }
      if (!fa && !fb) return;
      T.forEach(function (x, i) { x.rows.forEach(function (o) {      // (a new cell says its words too where the form of what stood, which a kept sheet still wears, would write it otherwise)
        var w = says(o, x.f), t = own[k] ? w : draw(w, x.f), v = t === w ? null : figure(t.replace(/%$/, ""), false, ""); if (t !== w && v !== o[k]) t = w;      // (a form that hides decimals, 1.1 drawn as $1: the words that hold the figure)
        if (t === String(o[k]) && !(i && fa && write(o[k], fa) !== t)) return; if (o[tail] === t) return; o[tail] = t; if (said.indexOf(k) < 0) said.push(k);
      }); });
    });
    return { forms: F, said: said };
  }
  // rows added under a kept sheet are typed as the rows that stand there are (step HF4): a workbook's cell of money or hours holds its bare figure ("10.5", drawn $10.50 by its number format), a list's its words ("$10.50"), and a
  // column is named by what is typed in it, so the two ways side by side would be two names of one amount. `d` the joined record, `g` its sheet's rows with their headings, `from` the first new one; a cell with words of its own keeps them
  function pgTyped(d, g, from) {
    var S = typeof PORTAL !== "undefined" && PORTAL.sources; if (!S) return g; (d.sums || []).forEach(function (k) {
      var f = (d.forms || {})[k], c = d.cols.indexOf(k), j = S.saidAt(d, k), bare = null, r, fig = function (r) { var o = d.rows[r - 1]; return !!o && typeof o[c] === "number" && !(j >= 0 && o[j] != null) && !!g[r] && String(g[r][c]).trim() !== ""; }; if (!f || !/^(cur|dur)$/.test(f.k)) return;
      for (r = 1; r < from && bare === null; r++) if (fig(r)) bare = PLAIN.test(String(g[r][c]).trim());
      if (bare !== null) for (r = from; r < g.length; r++) if (fig(r) && PLAIN.test(String(g[r][c]).trim()) !== bare) g[r][c] = bare ? String(d.rows[r - 1][c]) : S.figWords(d.rows[r - 1][c], f);
    }); return g;
  }
  // A column whose heading both hold and the two files read as another kind (amounts and a word in the one, amounts alone in the other): the rows added follow the kind it has in the source (step DW1, the point F590, decision
  // 10121), by the one rule of a changed kind (`pgRekind`), so no second column of one name comes in beside it and no figure of either is lost: names keep every amount under its name, figures are added up and a word among them keeps
  // its place in its cell. `nw` as `pgAlign` hands it. -> { data: the rows added under the source's kinds, turned: [the columns whose kind follows] }
  function signedAs(names, f) {
    var N = typeof PORTAL !== "undefined" && PORTAL.names, S = (typeof PORTAL !== "undefined" && PORTAL.SIGNS) || {}, w = !f ? null : f.cur ? [String(f.cur).toUpperCase(), String(S[f.cur] || f.cur).trim().toUpperCase()] : { pct: ["%"], dur: [":"] }[f.k] || null, any = false; if (!N || !w || !Array.isArray(names)) return false;
    return names.every(function (t) { var q = N.sign(t); if (q === null) return true; any = true; return w.indexOf(q) >= 0; }) && any;
  }
  var MET = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  function pgMeet(old, nw) {
    var was = MET && MET.get(nw); if (was && was.old === old) return was;
    var kinds = {}, turned = [], names = old.names || {}, faced = faceWays(old), as = null, given = {};
    old.cols.forEach(function (k) {
      if (nw.cols.indexOf(k) >= 0) return; var h = names[k] || {}, heads = [h.from, old.labels[k], h.to].filter(Boolean).map(pgLow), kd = pgKind(old, k), n = null;
      heads.some(function (t) { n = nw.cols.filter(function (q) { return old.cols.indexOf(q) < 0 && !kinds[q] && pgLow(nw.labels[q]) === t; })[0] || null; return !!n; }); if (!n || (kd === "month" && nw.cols.indexOf("month") >= 0)) return;
      kinds[n] = kd === "sum" && (old.avg || []).indexOf(k) >= 0 ? "avg" : kd; turned.push(k);
      // named the older way in the source: so named here (step KN1); a figure the source writes as money, a per cent or an hour is read and written so where the names of the file have that sign and no other
      if (kd === "dim" && faced[k] !== undefined && faced[k] !== 1) given[n] = { older: faced[k] || 1 }; else if (kd === "sum" && signedAs((nw.dims || {})[n], (old.forms || {})[k])) given[n] = { form: old.forms[k] };
    });
    if (turned.length) {
      as = Object.assign({}, nw, { was: Object.assign({}, nw.was) }); Object.keys(given).forEach(function (n) { as.was[n] = Object.assign({}, as.was[n], given[n]); }); as = pgRekind(as, kinds);
      // a list's figures made names are written by the app here, for the file's own words are not kept with them: with their thousands apart, and an amount that has a name in the source by that one. All else of naming is `pgAlign`'s (step KN1)
      var NM = typeof PORTAL !== "undefined" && PORTAL.names; if (NM) turned.forEach(function (k, i) {
        var n = Object.keys(kinds)[i], q = (as.keys || {})[n] || n, l = (as.dims || {})[q], st = (old.dims || {})[k]; if (!Array.isArray(l) || !Array.isArray(st) || (given[n] || {}).older) return;
        as.dims[q] = NM.one(l.map(function (t) { return NM.sign(t) && !/[%:]/.test(NM.sign(t)) && t.indexOf(",") < 0 ? t.replace(/\d+/, function (w) { return w.replace(/\B(?=(\d{3})+$)/g, ","); }) : t; }), st, bookOf(nw) ? "book" : "list");
      });
      as = pgAlign(old, as).data;
    }
    was = { old: old, data: as || nw, turned: turned }; if (MET) MET.set(nw, was); return was;
  }
  // what the rows added hold that their column cannot count, said before they are added: a word where a figure or a date is asked for. -> [{ key, label, kind: "sum" | "month", n: how many cells, words: the first three, each once, turned: 1 }]
  function pgUnread(old, nw) {
    var m = pgMeet(old, nw), d = m.data, out = []; d.cols.forEach(function (k) {
      var kd = pgKind(d, k), at = d.cols.indexOf(k), j = (d.said || []).indexOf(k), n = 0, l = [], add = function (r) { n++; var t = j < 0 ? null : r[d.cols.length + j]; if (typeof t === "string" && l.length < 3 && l.indexOf(t) < 0) l.push(t); }; if (kd === "dim" || old.cols.indexOf(k) < 0) return;
      if (kd === "sum") ((d.words || {})[k] || []).forEach(function (i) { if (d.rows[i]) add(d.rows[i]); }); else if (j >= 0) d.rows.forEach(function (r) { if (!r[at] && typeof r[d.cols.length + j] === "string") add(r); });
      if (n) out.push(Object.assign({ key: k, label: d.labels[k], kind: kd, n: n, words: l }, m.turned.indexOf(k) >= 0 ? { turned: 1 } : null));
    }); return out;
  }
  // days a source kept from before step RD1 has the wrong way round (05.01.2026 as 1 May: `dayFirst`), met by a newer file that reads them right: said, never turned in silence. A column whose days in the source all stand on
  // one day of the month, in several months, as that fault left them, half of them or more days of the file with day and month changed over, and none a day of the file as it is. `nw` as `pgAlign` hands it. -> [{ key, label, was, now: a day's number each }]
  function pgSwapped(old, nw) {
    var out = [], daysOf = function (d, k) {
      var c = d.cols.indexOf(k), j = (d.said || []).indexOf(k), s = new Set(), last = null, names = (d.dims || {})[k]; if (c < 0) return s;
      d.rows.forEach(function (r) { var t = j < 0 ? null : r[d.cols.length + j], m; if (typeof t === "number") { t = Math.floor(t); if (t !== last) s.add(last = t); return; } if (t != null) return; m = /^([0-9]{4})-([0-9]{2})$/.exec(String(names ? names[r[c]] : r[c])); if (m) s.add(Date.UTC(+m[1], m[2] - 1, 1) / 86400000 + 25569); }); return s;
    }, over = function (n) { var x = new Date((n - 25569) * 86400000), d = x.getUTCDate(), m = x.getUTCMonth() + 1; return d > 12 || d === m ? null : Date.UTC(x.getUTCFullYear(), d - 1, m) / 86400000 + 25569; };
    nw.cols.forEach(function (k) {
      if ((nw.said || []).indexOf(k) < 0 || old.cols.indexOf(k) < 0 || (k !== "month" && !(nw.dims || {})[k])) return;
      var was = daysOf(old, k), now = daysOf(nw, k), n = 0, hit = 0, one = null, same = false, on = {}; was.forEach(function (d) { on[new Date((d - 25569) * 86400000).getUTCDate()] = 1; if (over(d) !== null) n++; }); if (Object.keys(on).length !== 1 || was.size < 2) return;
      now.forEach(function (d) { var o = over(d); if (o === null) return; if (was.has(d)) same = true; if (was.has(o)) { hit++; if (one === null) one = [o, d]; } }); if (hit && !same && hit * 2 >= n) out.push({ key: k, label: nw.labels[k], was: one[0], now: one[1] });
    }); return out;
  }
  function pgAdd(old, nw) {
    old = pgBare(old); if (nw.placed) old = placed(old, nw.placed); else if (nw.recalled) old = calledSo(old, nw.recalled);      // (step FF1) the names came right with this file: the rows that stand go under them too
    var met = pgMeet(old, pgBare(nw)); nw = met.data;
    var kinds = {}, labels = {}, cols = old.cols.slice(), a = pgObjs(old), b = pgObjs(nw), seen = {}, stay = {}, n = 0, at = [];
    old.cols.forEach(function (k) { kinds[k] = pgKind(old, k); labels[k] = old.labels[k]; });
    nw.cols.forEach(function (k) { if (!(k in kinds)) { cols.push(k); kinds[k] = pgKind(nw, k); } labels[k] = nw.labels[k]; });
    if (kinds.month) { b.forEach(function (o) { if (o.month) seen[o.month] = 1; }); a = a.filter(function (o, i) { var on = !o.month || !seen[o.month]; if (on) { stay[i] = n++; at.push(i); } return on; }); } else { n = a.length; at = a.map(function (o, i) { return i; }); }
    var WA = Object.assign({}, nw.was, old.was), OW = {}; Object.keys(WA).forEach(function (k) { if (WA[k] && WA[k].words) OW[k] = 1; });
    var FO = pgSigns(old, nw, a, b, cols, kinds, OW), UN = pgUnits(old, nw, a, b, at, cols, kinds);
    var data = pgPack({ was: old, title: old.title, source: { file: nw.source.file, rows: a.length + b.length, sheet: nw.source.sheet }, said: (old.said || []).concat(nw.said || [], FO.said, UN.said) }, cols, kinds, labels, a.concat(b));
    PG_CARRY.forEach(function (k) { if (old[k] != null) data[k] = old[k]; });
    // which way the names go (step KN1): the source's, and of a column that had none what the new rows brought; they were named as the file was put under the source's columns (`pgAlign`)
    var FA = faceWays(old), NF = nw.face || {}; Object.keys(NF).forEach(function (k) { if ((NF[k] === 1 || NF[k] === 2) && (FA[k] === undefined || FA[k] === 3)) { FA[k] = NF[k]; if (NF["~" + k]) FA["~" + k] = NF["~" + k]; } });
    Object.keys(data.dims).forEach(function (k) { faceKept(FA, k, old, data.dims[k]); }); faceSet(data, FA, !!old.face || !!nw.face); UN.said.forEach(function (k) { delete FO.forms[k]; }); if (Object.keys(FO.forms).length) data.forms = FO.forms;
    pgChose(data, old);      // (step R-Filter-2) a column that comes back with these rows has its choice again
    met.turned.forEach(function (k) { if (!has(data.kinds || {}, data.labels[k])) data.look = Object.assign({}, data.look, { per: Object.assign({}, pgPer(data), function (o) { o[k] = pgPer(data)[k] | 2; return o; }({})) });      // (chosen by nobody, step R-Total-2)
      (data.kinds = Object.assign({}, data.kinds))[data.labels[k]] = pgKind(data, k) === "sum" && (old.avg || []).indexOf(k) >= 0 ? "avg" : pgKind(data, k); });      // the column stays what it is here at the next Save and with the next file too, whatever most of its cells hold by then
    var mA = ((old.was || {}).month || {}).days, mB = ((nw.was || {}).month || {}).days, dA = {}; if (mA) a.forEach(function (o) { var id = String(o["~month"]); if (has(mA, id)) dA[id] = mA[id]; });      // the days of the rows that stay as they were written, the new file's as it writes them (step HF4)
    if (WA.month && (mA || mB)) { dA = Object.assign(dA, mB); WA.month = Object.assign({}, WA.month); delete WA.month.days; if (Object.keys(dA).length) WA.month.days = dA; } if (Object.keys(WA).length) data.was = WA;
    Object.defineProperty(data, "stood", { value: old.rows.map(function (r, i) { return !kinds.month ? i : stay[i] == null ? -1 : stay[i]; }) });      // where each row that stood stands now, -1: gone (step GR1); said to the one act that keeps it, never kept
    // (step DC2) the rows of words of both, each where it stands now (known only where both know theirs); the columns new with this file and those it has not
    ["mixed", "unit"].forEach(function (w) { if (Object.keys(UN[w]).length) data[w] = UN[w]; else delete data[w]; });
    var fresh = nw.cols.filter(function (k) { return old.cols.indexOf(k) < 0; }), missing = old.cols.filter(function (k) { return nw.cols.indexOf(k) < 0; });
    if (fresh.length) data.source.fresh = fresh; if (missing.length) data.source.missing = missing;
    data.sums.forEach(function (k) {
      var x = fresh.indexOf(k) >= 0 ? [] : (old.words || {})[k], y = missing.indexOf(k) >= 0 ? [] : (nw.words || {})[k]; if (!x || !y) return;
      (data.words = data.words || {})[k] = x.map(function (i) { return kinds.month ? stay[i] : i; }).filter(function (i) { return i != null; }).concat(y.map(function (i) { return i + n; }));
    });
    var av = (old.avg || []).concat(nw.avg || []).filter(function (k, i, l) { return l.indexOf(k) === i && data.sums.indexOf(k) >= 0; }); if (av.length) data.avg = av; else delete data.avg;
    if (old.counted) data.counted = 1;      // (step R-Twice) "Count them" stands: the rows it was said of stay, so the word for them does
    return keepGiven(old, tablesAlone(pgNoted(data), old));
  }
  var I_MON3 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var PG_CARRY = ["calc", "calcN", "links", "kinds", "filters", "built", "tpl", "names", "checks", "look", "keys", "given", "was", "lost", "waits", "alias", "apart", "knew"];      // was: how a column made a grouping or the month was written as a figure, by its key (step HF4)      // given: how many keys of a kind were given out where the columns alone do not say it (`keysGiven`)
  // A column's key once given is never given to another, whatever goes and comes back (a newer file, an earlier version: the hand check's F146): charts are drawn by it. -> { d, m } the first
  // numbers never given, from the columns that stand and what is kept beside them
  function keysGiven(d) {
    var g = d.given || {}, o = { d: +g.d || 0, m: +g.m || 0 }; (d.cols || []).concat(Object.keys(d.keys || {}), Object.keys(d.names || {})).forEach(function (k) { var x = /^([dm])(\d+)$/.exec(k); if (x) o[x[1]] = Math.max(o[x[1]], +x[2] + 1); }); return o;
  }
  function keepGiven(old, data) {      // written only where a key was given that no column shows any more
    var a = keysGiven(old), n = Object.assign({}, data, { given: null }), b = keysGiven(n), m = { d: Math.max(a.d, b.d), m: Math.max(a.m, b.m) }; if (m.d > b.d || m.m > b.m) data.given = m; else delete data.given; return data;
  }      // look: the table's look on its page (step DA4e1), by the columns' keys      // tpl: the template the dashboard is laid out by (piece 8)
  // How a column writes its figures (step IN2, decision 9797), one rule: the reader asks it of every figure column of a file, Column kinds of a column made a figure (step HF4). One currency, or per
  // cents, or a workbook's own number format, on every figure that has a sign is the column's own form; with two signs each cell keeps its own words (`fig` 2), and so does a cell that holds words and no figure
  // (`words`: "n/a" too, an empty cell for what is added up, never for what the sheet shows). `cell(v, k, pd)` once a cell that holds something: `v` as it is given, `k` its sign or its format ("cur USD 2",
  // "pct 1", "num 2 1", "" none), `pd` a per cent's decimals where the workbook's format says them, else null (as typed); `end(half)` -> { form | null, fig, words } (`half`: a column half of per cents)
  function figForm(eu) {
    var kinds = {}, most = 0, least = 9, words = false, apart = false;
    return { cell: function (v, k, pd) {
      var p, dd; if (typeof v === "string" && !k && !words && clean(v) && (number(v, eu) === null || unitIn(v))) words = true;
      if (!k) return;
      p = k.split(" "); if (p[0] === "pct") { dd = pd === null ? decs(v, eu) : pd; most = Math.max(most, dd); least = Math.min(least, dd); kinds.pct = 1; } else if (p[0] === "num") { most = Math.max(most, +p[1]); apart = apart || p[2] === "1"; kinds.num = 1; } else { most = Math.max(most, isNum(v) ? +p[2] : decs(v, eu)); kinds[p[1]] = 1; }
    }, end: function (half) {
      var l = Object.keys(kinds); if (l.length > 1 && kinds.num) { delete kinds.num; l = Object.keys(kinds); } if (half) l = ["pct", ""];
      return { form: l.length !== 1 ? null : l[0] === "num" ? (apart ? { k: "num", d: most } : { k: "num", d: most, th: 0 }) : l[0] === "pct" ? (least === most ? { k: "pct", d: most } : { k: "pct" }) : { k: "cur", cur: l[0], d: most }, fig: l.length > 1 ? 2 : 1, words: words };
    } };
  }
  // The kind of a kept column changed (the reader's choice in "Column kinds"): one fixed rule per change, and a kind changed never
  // changes what a cell holds (step HF4, the point F339). Each cell's own words (PORTAL.sources.says: what the sheet shows) are read
  // by the reader's own rules for the new kind, as a file read with that choice is: under a figure's kind a cell that is no figure
  // is no value (null, never 0: plan step NF1); under the month's kind a cell that is no date has no month; a figure that becomes a
  // grouping is named as its cell is written ("$10.50", "25%"); the month that becomes a grouping is written "Mar 2026". Wherever
  // the new kind would write a cell otherwise than it stood ("word", "007", "10.50"), its words stand in the row after its
  // columns, as a day's do, so the sheet shows the cell as it was and the kind set back reads it as it was: every word is back.
  // A date among words made the month keeps its day, as every date does (step IN2), and is written as the app writes a day; how
  // each day was written is kept with the column (`was.days`), so set back it is the word and the name it was ("2026-02-03").
  // A figure made a grouping or the month is given back how it was written (`was`: its money, its per cent, its hours, its
  // unit), so its figures come back as figures. A column left out goes. There is one month: a second one chosen makes the first a
  // grouping. A column whose kind changes gets a new key, so a KPI that used it says so in its tile.
  // `kinds`: { key: "dim" | "sum" | "avg" | "month" | "off" } -> the data, changed.
  function pgRekind(d, kinds) {
    var objs = pgObjs(d), cols = [], kd = {}, labels = {}, inUse = {}, rename = {}, G = keysGiven(d), nd = G.d, nm = G.m, avg = [], chosen = {}, words = {}, forms = {}, units = {}, blends = {}, was = {}, worn = {}, theirs = [], face = Object.assign({}, faceWays(d)), days = (d.said || []).slice(), k0;
    // the one writing of a cell's words, of a figure in its form and of a day (templates/sources.js), and the sheet's own reading of hours and fractions (templates/cells.js); without them (a check of this file alone) a figure is written plainly
    var P = typeof PORTAL !== "undefined" ? PORTAL : null, S = P && P.sources, says = S && S.says, figW = S && S.figWords ? S.figWords : function (v) { return v == null ? "" : String(v); }, dayW = S && S.dayWords ? S.dayWords : String;
    var monW = function (m) { return I_MON3[parseInt(m.slice(5), 10) - 1] + " " + m.slice(0, 4); }, asForm = function (w, nf) { var x = null; try { x = P && P.cells && P.cells.rules && nf && /^(dur|frac|sci)$/.test(nf.k) ? P.cells.rules.tfig({ t: w, nf: nf }) : null; } catch (e) {} return x ? x.v : null; };
    for (k0 in d.kinds || {}) if (has(d.kinds, k0)) chosen[k0] = d.kinds[k0];
    // the record's own sheet (`typed`) is what it shows (step HF4, decision 10056). A figure made a grouping is named by the words the reader reads there (`read`: "1.10", "$10.50" of a list; a workbook's cell by its bare figure, 10.5 and
    // 0.25, as every row it brings later is named); made a figure again, a cell is what its sheet shows (`shows`: "25%", "7:30") and counts as the figure it is (`fig`: 25 for 25%). Where the sheet is not kept beside the record, a workbook's
    // figures made a grouping say so (`was`: `bare`). `put` a word given back is written in the sheet too, so the sheet and what draws on it say the same
    var AT = null, TN = null, book = !!d.source && (!!d.source.whole || !!d.source.sheet || /\.xls[xm]$/i.test(d.source.file || "")), per0 = function (t, eu) { t = t.slice(0, -1); return PLAIN.test(t) ? +t : number(t, eu); }, pct1 = function (t) { return String(+(per0(t, false) / 100).toPrecision(15)); }, typedOf = function (k, H) {
      if (!AT) AT = faces(d, kept0(d)); var F = AT(k), nf = book && !F && S && S.formOf ? S.formOf(d, k) : null, W = F ? d.rows.map(function (r, i) { return F.word(i); }) : null, eu = F && !book ? european(W.filter(function (t) { return !PLAIN.test(t); })) : false, FG = [], KW = [], unit = (d.unit || {})[k], N = P && P.names, sheet = !!N && !H.older;      // `sheet`: made a grouping its names are what the sheet shows (step KN1); a column that was named the older way is so again
      return { form: F ? F.wr : null, face: 0, read: function (oi, v, w, kept) {
        if (sheet && v != null) {
          var n = null, t0 = F ? W[oi] : ""; if (!F && book && N.sign(w)) n = /%$/.test(w) ? w : N.show(String(v), /:/.test(w) ? { k: "dur" } : nf && nf.k === "cur" ? nf : null) || w; else if (/%$/.test(t0)) n = book && per0(t0, eu) === v ? t0 : null; else if (PLAIN.test(t0)) n = Math.abs(F.figure(oi) - v) <= 1e-9 * Math.max(1, Math.abs(v)) ? F.called(oi) : null;
          if (n !== null && N.sign(n)) { this.face = 1; return n; } }
        if (!F) { if (!book || v == null || (kept && !signIn(w))) return w; if (kept) KW[oi] = w; return /%$/.test(w) ? pct1(w) : kept || nf ? String(v) : w; }
        var t = W[oi]; if (!t || v == null) return w; if (/%$/.test(t)) return per0(t, eu) !== v ? w : book ? pct1(t) : t; var x = figure(t, eu, unit ? unitAt(t) : ""); return x !== null && entire(x) === v ? t : w; },
        shows: function (oi, w) { if (sheet && !F && H.form && H.form.k === "cur" && /,/.test(w) && N.sign(w)) return figW(N.fig(w), H.form); if (!F) return !H.bare || !PLAIN.test(w) ? w : H.form.k === "pct" ? String(+(number(w, false) * 100).toPrecision(15)) + "%" : /^(cur|dur)$/.test(H.form.k) ? figW(number(w, false), H.form) : w; var t = W[oi], n; if (!t) return w; n = F.name(oi); if (n === null || (w !== t && !(sheet && (w === n || w === F.called(oi))) && !(/%$/.test(t) && w === pct1(t)))) return w; FG[oi] = F.figure(oi); return n; },
        word: function (oi) { return KW[oi] || null; },      // what a cell with no sheet beside it says otherwise than its name ("25%", named 0.25): told beside the name, so called a figure again it is 25
        fig: function (oi) { var x = FG[oi]; return x === undefined ? null : x; },
        under: F && F.under,
        put: function (oi, w) { var i = F ? F.line(oi) : -1; if (i < 0 || (F.under && F.under.has(oi)) || d.typed[i][F.c] === w) return; if (!TN) TN = d.typed.slice(); if (TN[i] === d.typed[i]) TN[i] = TN[i].slice(); TN[i][F.c] = w; } };
    };
    var toMonth = Object.keys(kinds).filter(function (k) { return kinds[k] === "month" && k !== "month"; })[0];
    d.cols.forEach(function (k) { inUse[k] = 1; });
    d.cols.forEach(function (k) {
      var kind0 = pgKind(d, k), now = kinds[k] || (d.avg && d.avg.indexOf(k) >= 0 ? "avg" : kind0);
      if (k === "month" && toMonth && now === "month") now = "dim";
      var to = now === "avg" ? "sum" : now;
      if (now !== (d.avg && d.avg.indexOf(k) >= 0 ? "avg" : kind0) || (kinds[k] && has(pgPer(d), k))) { chosen[d.labels[k]] = now; theirs.push(k); }      // from now on it is the person's, and no act on its form touches it (step R-Total-2)
      if (to === "off") return;
      var key = k;
      if (to !== kind0) { if (to === "month") key = "month"; else do { key = to === "sum" ? "m" + nm++ : "d" + nd++; } while (inUse[key] || has(d.keys || {}, key)); inUse[key] = 1; }
      rename[k] = key; cols.push(key); kd[key] = to; labels[key] = d.labels[k]; if (now === "avg") avg.push(key);
      var H = (d.was || {})[k] || {}, keep = {};
      if (to !== "dim" && (H.older || (kind0 === "dim" && (face[k] === 0 || face[k] === 2 || face[k] === 3)))) keep.older = H.older || face[k] || 1; if (to === "dim" && H.older) face[key] = H.older > 1 ? H.older : 0;      // which way its names go stays with it while it is no grouping
      if (to === kind0) { if (has(d.was || {}, k) && (to !== "sum" || d.was[k].words || d.was[k].older)) was[key] = d.was[k]; return; }      // how it was written before stays with it while it is no figure
      if (to !== "dim" && H.words) keep.words = 1;      // words by itself, whatever it is called: the next file is read so too (`ownFig`, `ownDays`)
      if (to !== "sum") ["form", "unit", "worn"].forEach(function (x) { if (H[x]) keep[x] = H[x]; });
      var at = d.cols.indexOf(k), tail = "~" + k, any = false, beside = false, held = objs.some(function (o) { return typeof o[tail] === "number"; }), TY = typedOf(k, H), wrote = function (t) { return typeof t !== "number" ? null : H.days && has(H.days, String(t)) ? H.days[String(t)] : H.words ? dayW(t) : null; };      // a day as its cell wrote it before it was the month
      if (kind0 === "sum") { var f0 = (d.forms || {})[k], u0 = (d.unit || {})[k], c0 = (((d.look || {}).wear || {})[k] || {}).nf; if (f0) keep.form = f0; if (u0) keep.unit = u0; if (c0) keep.worn = c0; }      // the file's own form, which says what its figures are worth, and apart from it the one a person chose, which only draws them (F334)
      if (to !== "sum" && keep.form && (H.bare || (kind0 === "sum" && book))) keep.bare = 1;
      if (Object.keys(keep).length) was[key] = keep;
      if (to === "dim" && kind0 === "month") {      // its days stay where they stand, after the row's columns; a cell that holds words and no day, or a day that was a word before, is named by its words
        objs.forEach(function (o, oi) { var w = wrote(o[tail]); if (w === null) return; o[tail] = w; TY.put(oi, w); });
        var dayed = objs.some(function (o) { return typeof o[tail] === "number"; });
        objs.forEach(function (o) { var v = o[k], t = o[tail]; o[k] = typeof t === "string" ? (named0(text(t)) || "Not given").slice(0, 120) : v ? monW(v) : "Not given"; if (!dayed && typeof t === "string") o[tail] = toldIn(t); any = any || o[tail] != null; });
        if (!any && days.indexOf(k) >= 0) days.splice(days.indexOf(k), 1); return;
      }
      // every cell's own words, as the sheet shows them: read by the reader's rules for the kind chosen, and kept wherever that kind would write them otherwise
      var say = says ? says(d.look ? Object.assign({}, d, { look: null }) : d, k) : function (v, r) { var t = r[d.cols.length + (d.said || []).indexOf(k)]; return (d.said || []).indexOf(k) >= 0 && t != null ? String(t) : v == null ? "" : kind0 === "dim" ? (d.dims[k][v] === "Not given" ? "" : String(d.dims[k][v])) : String(v); };
      var W = objs.map(function (o, oi) { var w = wrote(o[tail]), r = d.rows[oi]; if (w !== null) { o[tail] = w; TY.put(oi, w); return w; } w = say(r[at], r); return kind0 === "sum" ? (to === "dim" ? TY.read(oi, r[at], w, o[tail] != null) : w) : to === "sum" ? TY.shows(oi, w) : w; }), full;
      if (TY.under && kind0 === "sum" ? to !== "sum" : TY.under && to === "sum") TY.under.forEach(function (o, oi) { W[oi] = to === "sum" ? "" : W[o]; });      // called a name, what is written in a merged cell counts for each row it covers; called a figure, once (step FF2)
      full = W.filter(function (w) { return w !== ""; });
      if (to === "sum") {
        var eu = european(full), U = unitsOf(full), FF = figForm(eu); full.forEach(function (w) { FF.cell(w, signIn(w), null); });
        var form = H.form || FF.end(false).form, unit = U.unit, write = function (v, f) { return figW(v, f, form || null); }; if (H.worn) worn[key] = H.worn;
        // two currencies are no sum, whoever calls them a figure: each cell keeps its words and the column says why (step RD1, F286)
        var CC = coinsOf(full).codes; if (CC.length > 1) { blends[key] = { u: coinSaid(CC), w: W.map(function (w) { return w === "" ? null : w; }) }; words[key] = []; objs.forEach(function (o, oi) { o[k] = null; o[tail] = W[oi] === "" ? null : W[oi]; any = any || o[tail] != null; }); (was[key] = was[key] || {}).words = 1; if (any && days.indexOf(k) < 0) days.push(k); return; }
        words[key] = []; if (form) forms[key] = form; if (unit) units[key] = U.said[0];      // two units in one column: no cell of them is a figure, each keeps its words (step SV1)
        objs.forEach(function (o, oi) {
          var w = W[oi], x = w === "" ? null : TY.fig(oi); if (x === null && w !== "") x = figure(w, eu, unit); if (x === null && /%\s*$/.test(w)) x = number(w.replace(/%\s*$/, ""), eu); if (x === null && w !== "") x = asForm(w, form && /^(dur|frac|sci)$/.test(form.k) ? form : TY.form);
          if (x === null && w !== "" && text(w) !== null) words[key].push(oi);      // words where a figure was asked for (step DC2): no value, and the column's card says how many
          o[k] = x === null ? null : entire(x); o[tail] = ownFig(w, o[k], TY.form || form, write); any = any || o[tail] != null; beside = beside || (x !== null && o[tail] != null);
        });
        if (!H.form && (beside || !/^(sum|avg)$/.test(colKind(d.labels[k], full, full, false).kind))) (was[key] = was[key] || {}).words = 1;
      } else if (to === "month") {
        var dfk = dayFirst(full), list = [], DO;
        objs.forEach(function (o, oi) {
          var w = W[oi], t; if (typeof o[tail] === "number") { o[k] = (kind0 === "dim" ? month(o[k], null, dfk) : null) || month(w, null, dfk) || ""; any = true; return; }      // a day the reader kept stays the day
          t = w === "" ? null : ownSlot(w, dfk); if (typeof t === "number") list.push([oi, t, w]);      // a day stays the day (step IN2), and how it was written is remembered for the way back
          o[k] = (w === "" ? null : month(w, null, dfk)) || ""; o[tail] = t; any = any || t != null;
        });
        DO = ownDays(list); Object.keys(DO.rows).forEach(function (oi) { objs[oi][tail] = W[oi]; }); if (DO.days) (was[key] = was[key] || {}).days = DO.days;      // one day written two ways, or more days than can be kept beside the column: those cells keep their words in the row instead
        if (DO.days || (kind0 === "dim" && !held && !colKind(d.labels[k], full, full, true).dated)) (was[key] = was[key] || {}).words = 1;
      } else {      // a figure made a grouping: named as its cell is written; where its cells are dates, by their months with the day after the row's columns, as the reader has a second date
        var KD = mayDate(d.labels[k], full) ? colKind(d.labels[k], full, full, false) : { dated: false, df: null };
        objs.forEach(function (o, oi) {
          var w = W[oi], m = KD.dated && w !== "" ? month(w, null, KD.df) : null, t = w === "" ? null : m ? slot(w, KD.df) : TY.word(TY.under && TY.under.has(oi) ? TY.under.get(oi) : oi) || toldIn(w);
          if (m && (t == null ? "" : typeof t === "number" ? dayW(t) : t) !== w) { m = null; t = toldIn(w); }      // a date written otherwise than the app writes a day stays the words it is
          o[k] = (m || named0(text(w)) || "Not given").slice(0, 120); o[tail] = t; any = any || t != null;
        });
        if (TY.face) { var l1 = Array.from(new Set(objs.map(function (o) { return o[k]; }))), t1 = P.names.one(l1, []), of1 = new Map(l1.map(function (t, i) { return [t, t1[i]]; })); face[key] = 1; if (l1 = P.names.look(t1)) face["~" + key] = l1; objs.forEach(function (o) { o[k] = of1.get(o[k]); }); }
      }
      if (any && days.indexOf(k) < 0) days.push(k); if (!any && days.indexOf(k) >= 0) days.splice(days.indexOf(k), 1);
    });
    if (!cols.some(function (k) { return kd[k] === "dim" || kd[k] === "month"; })) throw Unreadable("A page needs something to group its rows by: keep one grouping or the month.");
    var moved = objs.map(function (o) { var x = {}; Object.keys(rename).forEach(function (k) { x[rename[k]] = o[k]; }); days.forEach(function (k) { x["~" + rename[k]] = o["~" + k]; }); return x; });
    var data = pgPack({ was: d, title: d.title, source: d.source, said: days.map(function (k) { return rename[k]; }) }, cols, kd, labels, moved);
    PG_CARRY.forEach(function (k) { if (d[k] != null) data[k] = d[k]; });
    if (Object.keys(was).length) data.was = was; else delete data.was; faceSet(data, face, !!d.face);
    if (Object.keys(worn).length) { var LW = Object.assign({}, (d.look || {}).wear); Object.keys(worn).forEach(function (k) { LW[k] = Object.assign({}, LW[k], { nf: worn[k] }); }); data.look = Object.assign({}, d.look, { wear: LW }); }      // the form a person chose comes back with the figures
    if (d.names) { data.names = {}; Object.keys(d.names).forEach(function (k) { data.names[rename[k] || k] = d.names[k]; }); }      // a rename follows its column to its new key (step DA3h)
    // what is kept by a column's key follows it to its new key (step DC2): the rows of words, the count of cells changed by hand, new and missing columns
    var ws = Object.assign(pgKeyed(d.words, rename), words); Object.keys(ws).forEach(function (k) { if (data.sums.indexOf(k) < 0) delete ws[k]; }); if (Object.keys(ws).length) data.words = ws;
    // how a figure is written, its unit and what two units say follow the column too, and a column made a figure says its own (step HF4): the kind of one column never takes the money or the per cent off another
    [["mixed", blends], ["unit", units], ["forms", forms]].forEach(function (q) { var w = q[0], mx = Object.assign(pgKeyed(d[w], rename), q[1]); Object.keys(mx).forEach(function (k) { if (data.sums.indexOf(k) < 0) delete mx[k]; }); if (Object.keys(mx).length) data[w] = mx; });
    if (d.source && (d.source.fresh || d.source.missing || (d.source.edits && d.source.edits.by))) {
      var sr = data.source = Object.assign({}, d.source); ["fresh", "missing"].forEach(function (w) { if (sr[w]) sr[w] = sr[w].map(function (k) { return rename[k]; }).filter(function (k) { return k; }); });
      if (sr.edits && sr.edits.by) sr.edits = Object.assign({}, sr.edits, { by: pgKeyed(sr.edits.by, rename) });
    }
    if (d.typed) data.typed = TN || d.typed;
    if (d.reads) data.reads = d.reads;
    Object.keys(rename).forEach(function (k) { if (rename[k] !== k) (data.keys = Object.assign({}, data.keys))[k] = rename[k]; });      // where a column went, for a formula of another source (step FS2)
    if (d.sheet) data.sheet = d.sheet;                                   // a handmade sheet's formulas and look stay with its figures (step DA4a2)
    if (avg.length) data.avg = avg;
    if (theirs.some(function (k) { return has(pgPer(d), k); })) { var PR = Object.assign({}, pgPer(d)); theirs.forEach(function (k) { delete PR[k]; }); data.look = Object.assign({}, data.look, { per: PR }); if (!Object.keys(PR).length) delete data.look.per; if (!Object.keys(data.look).length) delete data.look; }
    if (Object.keys(chosen).length) data.kinds = chosen; else delete data.kinds;
    return keepGiven(d, data);
  }
  // ---- reading in parts (the owner chose "read large files in parts": "a very large upload is read a piece at a time, not
  // refused and not freezing the tab"). A file handed over as itself (a Blob) is read a piece at a time: text is decoded piece
  // by piece and cut into lines as it comes, a workbook's sheets are unpacked as a stream and read row by row, so the whole
  // file is never one buffer or one string. The tables are then given to the same job as a file read whole. Where a worker can
  // be started, all of it runs there and only the result comes back, so the page goes on answering; where it cannot (a page
  // that forbids workers), the same reading runs here. Nothing is decided: the tables are word for word those readFile gives
  // (the walkthrough reads every untidy test file both ways, in pieces of a few bytes, and compares).
  var PIECE = 4194304, STOP = null, CACHE = null, CACHE_T = null, STEP = null;
  function isBlob(x) { return typeof Blob !== "undefined" && x instanceof Blob; }
  function run(id, name, src, map) {
    if (isBlob(src)) return inParts(id, name, src, map);
    return Promise.resolve().then(function () { return readFile(name, src); }).then(function (f) { var r0 = ruledNow(); if (src && src.length > READ_HERE) didPart("readHere"); var r = JOBS[id](name, f, map); ruledDid(r0, ruledNow()); return r; }).then(function (r) { forgetCells(); return r; }, function (e) { forgetCells(); throw e; });
  }
  // what a reading cost, counted for the budgets (step HF8; tools/perf/bigsave.js): `cellRule` a cell's rule worked out, `cellAsk` one asked (the page's ledger, also of what the reading worker did:
  // it says its counts with its answer); `readHere`: a text of more than `READ_HERE` bytes read on the page's own thread, where the page stands still meanwhile
  var READ_HERE = 2097152;
  function ruledNow() { return { worked: RULED.worked, asked: RULED.asked }; }
  function ruledDid(a, b) { try { var d = PORTAL.ledger && PORTAL.ledger.done; if (d && a && b) { d.cellRule = (d.cellRule || 0) + (b.worked - a.worked); d.cellAsk = (d.cellAsk || 0) + (b.asked - a.asked); } } catch (e) {} }
  function piece() { var n = PORTAL.ingest && +PORTAL.ingest.piece; return n > 0 ? n : PIECE; }
  function halted() { var e = new Error("Reading was stopped. Nothing was changed."); e.unreadable = true; e.cancelled = true; return e; }
  function tell(s) { var f = STEP || (NOWIN && NOWIN.here && NOWIN.say) || (PORTAL.ingest && PORTAL.ingest.progress); if (typeof f === "function") try { f(s); } catch (e) {} }
  // each file handed over is known by itself, not by its name and size: two files of one name never share what was read
  var BLOBS = typeof WeakMap !== "undefined" ? new WeakMap() : null, BLOB_N = 0;
  function idOf(blob) { if (!BLOBS) return ++BLOB_N; var k = BLOBS.get(blob); if (!k) { k = ++BLOB_N; BLOBS.set(blob, k); } return k; }
  // the same text, held by itself: a piece of a large text would otherwise keep the whole piece in memory; a value that comes
  // back (a country, a month, a type) is kept once per column
  function interner() {
    var maps = [];
    return function (k, s) {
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
  function lines(d) {
    var rows = [], row = [], cell = "", q = false, carry = "", keep = interner();
    var SPECIAL = new RegExp('["\\r\\n' + (d === "\t" ? "\\t" : d === "|" ? "\\|" : d) + "]", "g");
    function put() { row.push(keep(row.length, cell)); cell = ""; }
    function brk(t) { for (var x = t.indexOf("\n"); x >= 0; x = t.indexOf("\n", x + 1)) (rows.gap || (rows.gap = [])).push(rows.length + 1); return t; }      // as `delimited` counts them
    function endRow() { put(); if (row.length > 1 || row[0] !== "") rows.push(row); else (rows.gap || (rows.gap = [])).push(rows.length); row = []; }
    rows.sep = d;
    function eat(s, last) {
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
    return { push: function (s) { eat(s, false); }, end: function () { eat("", true); endRow(); return rows; } };
  }
  // A Blob a piece at a time: each(bytes, the last piece?) for every piece, in order
  function pieces(blob, from, each) {
    var size = blob.size, n = piece();
    function next(at) {
      if (STOP) return Promise.reject(halted());
      if (at >= size) return Promise.resolve();
      return blob.slice(at, Math.min(size, at + n)).arrayBuffer().then(function (buf) {
        var end = Math.min(size, at + n); each(new Uint8Array(buf), end >= size); tell({ phase: "read", done: end, total: size });
        return next(end);
      });
    }
    return next(from);
  }
  function whole(name, blob) { return blob.arrayBuffer().then(function (buf) { if (STOP) throw halted(); tell({ phase: "read", done: blob.size, total: blob.size }); return readFile(name, new Uint8Array(buf)); }); }
  var LONG = '<script type="application/json" id="sed-data">';
  // Text read in parts: decoded as decode() decodes it (its mark, UTF-16 by its zeros, UTF-8, failing that Windows-1252) and
  // cut into rows as delimited() cuts it. Only plain delimited text is read so: JSON, a page's own export and an HTML table
  // are read whole (in the worker all the same), so readFile's choice between them stays exactly as it is.
  function textParts(name, blob) {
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
      function pass(enc, fatal) {                                    // -> the rows, or "whole" when the text must be read whole
        var dec = fatal ? new TextDecoder(enc, { fatal: true, ignoreBOM: true }) : new TextDecoder(enc), head = "", p = null, tail = "", go = "";
        function feed(t, last) {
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
  function xlsxParts(blob) {
    if (typeof DecompressionStream === "undefined") return Promise.reject(Unreadable("This browser cannot open Excel files. Save the sheet as CSV and choose that file."));
    var size = blob.size, from = Math.max(0, size - 66022), files = {}, done = 0;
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
      function open(nm, take) {
        var f = files[nm];
        return blob.slice(f.local, f.local + 30).arrayBuffer().then(function (h) {
          var hv = new DataView(h), start = f.local + 30 + hv.getUint16(26, true) + hv.getUint16(28, true), raw = blob.slice(start, start + f.size);
          if (f.method !== 0 && f.method !== 8) throw 0;
          // (step HF5) a part never holds more than a piece: what the browser hands in one go is cut there, so the checks that read in pieces of a few bytes end a part inside a row, a cell and a word of a workbook too
          var s = raw.stream().pipeThrough(new TransformStream({ transform: function (ch, ctl) { for (var n = piece(), o = 0, part; o < ch.length; o += n) { part = o || ch.length > n ? ch.subarray(o, o + n) : ch; done += part.length; tell({ phase: "read", done: Math.min(done, size), total: Math.max(total, 1) }); ctl.enqueue(part); } } }));      // (how far the reading is, is said a piece at a time: a check counts the pieces by it)
          if (f.method === 8) s = s.pipeThrough(new DecompressionStream("deflate-raw"));
          var rd = s.getReader(), dec = new TextDecoder("utf-8");
          function pump() {
            return rd.read().then(function (r) {
              if (STOP) { try { rd.cancel(); } catch (e) {} throw halted(); }
              if (r.done) { take(dec.decode(), true); return; }
              take(dec.decode(r.value, { stream: true }), false); return pump();
            });
          }
          return pump();
        });
      }
      function text(nm) { var out = []; return open(nm, function (t) { out.push(t); }).then(function () { return out.join(""); }); }
      // the elements of one kind in a stream of XML (rows of a sheet, strings of the shared table): cut after the last whole one
      function each(nm, tag, read) {
        var buf = "", END = new RegExp("</" + NS + tag + ">$");
        function cut(last) {
          if (last) { if (buf) read(buf); buf = ""; return; }
          var k = buf.length, at = -1;
          while ((k = buf.lastIndexOf(tag + ">", k - 1)) >= 0) { if (END.test(buf.slice(Math.max(0, k - 40), k + tag.length + 1))) { at = k + tag.length + 1; break; } if (k === 0) break; }
          if (at > 0) { read(buf.slice(0, at)); buf = buf.slice(at); }
        }
        return open(nm, function (t, last) { buf += t; if (buf.length >= piece() || last) cut(last); });
      }
      var SHEET = /^xl\/worksheets\/sheet([0-9]+)\.xml$/, names = Object.keys(files).filter(function (n) { return SHEET.test(n); }).sort(function (x, y) { return SHEET.exec(x)[1] - SHEET.exec(y)[1]; });
      if (!names.length) throw Unreadable("This file is not an Excel workbook (.xlsx): no sheet was found in it.");
      function titles() {
        if (!files["xl/workbook.xml"]) return Promise.resolve({});
        return Promise.all([text("xl/workbook.xml"), files["xl/_rels/workbook.xml.rels"] ? text("xl/_rels/workbook.xml.rels") : ""]).then(function (x) { return sheetNames(x[0], x[1]); }).then(null, function () { return {}; });
      }
      var shared = [], tables = [], bs = {}, fm = null;
      return beside(names, function (n) { return !!files[n]; }, text).then(function (x) { bs = x; return bookForms(files, text); }).then(function (x) { fm = x; }).then(function () { return files["xl/sharedStrings.xml"] ? each("xl/sharedStrings.xml", "si", function (xml) { var got = strings(xml); for (var i = 0; i < got.length; i++) shared.push(got[i]); }) : null; }).then(function () {
        var k = 0;
        function next() {
          if (k >= names.length) return Promise.resolve();
          var rows = [], keep = interner(); tables.push(rows); rows.fx = []; rows.dy = []; rows.no = []; rows.wk = {}; rows.mg = [];
          return each(names[k++], "row", function (xml) {
            // (step MS1b) every piece keeps its rows' own numbers: a piece cannot know whether a later one holds a formula; a piece's formulas stand by their rows' places in the whole list
            var had = Object.keys(rows.nf = rows.nf || {}), got = sheet(xml, shared, true, fm, rows.nf, rows.no.length ? rows.no[rows.no.length - 1] : -1), base = rows.length, q;
            // (step HF5, point F406) a per cent first met in this part says of the plain figures of that column in the earlier parts too that they are none, as it does of those before it in its own part
            Object.keys(rows.nf).forEach(function (c) { var x = rows.nf[c].x, mine; if (had.indexOf(c) >= 0 || rows.nf[c].k.charAt(0) !== "p" || !base) return; mine = Array.from(x); x.clear(); for (q = 0; q < base; q++) if (isNum(rows[q][c])) x.set(rows[q], ""); mine.forEach(function (e) { x.set(e[0], e[1]); }); }); rows.tm = rows.tm || {}; Object.keys(got.tm).forEach(function (c) { rows.tm[c] = (rows.tm[c] || 0) + got.tm[c]; }); rows.hidR = (rows.hidR || 0) + got.hidR; rows.hidC = (rows.hidC || []).concat(got.hidC);
            for (q = 0; q < got.mg.length; q++) rows.mg.push(got.mg[q]);
            for (q = 0; q < (got.no || []).length; q++) rows.no.push(got.no[q]); for (q = 0; q < got.fx.length; q++) { got.fx[q][0] += base; rows.fx.push(got.fx[q]); } for (q = 0; q < (got.dy || []).length; q++) { got.dy[q][0] += base; rows.dy.push(got.dy[q]); } Object.keys(got.wk).forEach(function (c) { for (q = 0; q < got.wk[c].length; q += 2) worn(rows.wk, c, got.wk[c][q] + base, got.wk[c][q + 1]); });      // (a piece that holds no row has no numbers)
            got.forEach(function (r) { for (var c = 0; c < r.length; c++) if (typeof r[c] === "string") r[c] = keep(c, r[c]); rows.push(r); });
          }).then(next);
        }
        return next();
      }).then(titles).then(function (by) {
        return ["xlsx", listed(names, tables, by, bs), {}];
      }).then(null, function (e) { throw e && e.unreadable ? e : Unreadable(NOT_BOOK); });
    });
  }
  function fileParts(name, blob) {
    if (blob.size === 0) return Promise.reject(Unreadable("This file is empty."));
    return blob.slice(0, 90).arrayBuffer().then(function (b) { if (openDoc(new Uint8Array(b))) throw Unreadable(OTHER); return starts(new Uint8Array(b), [0x50, 0x4b]) ? xlsxParts(blob) : textParts(name, blob); });
  }
  // Here: the tables of the last file read in parts are kept a little while, so a second job on the same file (a match
  // of the columns) does not read it again
  function here(id, name, blob, map, key) {
    if (CACHE_T) { clearTimeout(CACHE_T); CACHE_T = null; }
    STOP = null;
    var got = map && map.kept ? Promise.resolve(keptIn(map.kept)) : CACHE && CACHE.key === key ? Promise.resolve(CACHE.f) : (CACHE = null, fileParts(name, blob).then(function (f) { CACHE = { key: key, f: f }; return f; }));
    return got.then(function (f) { tell({ phase: "build" }); return JOBS[id](name, f, map); }).then(function (r) { forgetSoon(); forgetCells(); return r; }, function (e) { forgetSoon(); forgetCells(); throw e; });
  }
  function forgetSoon() { if (CACHE_T) clearTimeout(CACHE_T); CACHE_T = setTimeout(function () { CACHE = null; CACHE_T = null; }, 120000); }
  // The worker: this very script, started a second time beside the page. One job at a time; it is stopped after two minutes
  // without one, which frees what it held. A page that forbids workers reads here instead (the walkthrough checks both).
  var W = null, W_T = null, WHERE = "";
  function plainErr(e) { return { message: e && e.message ? e.message : String(e), name: e && e.name || "", unreadable: !!(e && e.unreadable), cancelled: !!(e && e.cancelled), match: e && e.match || null }; }
  function fromErr(o) { var e = new Error(o.message); e.unreadable = o.unreadable; if (o.cancelled) e.cancelled = true; if (o.match) e.match = o.match; if (o.name === "RangeError") e.name = "RangeError"; return e; }
  function worker() {
    if (W === false || (PORTAL.ingest && PORTAL.ingest.worker === false)) return Promise.resolve(null);
    if (W) return Promise.resolve(W);
    return new Promise(function (ok) {
      var src = typeof document !== "undefined" && document.getElementById("shell-ingest"), w, url, settled = false;
      function no() { if (settled) return; settled = true; try { if (w) w.terminate(); } catch (e) {} try { if (url) URL.revokeObjectURL(url); } catch (e) {} W = false; ok(null); }
      if (!src || typeof Worker === "undefined" || typeof URL === "undefined" || !URL.createObjectURL) { no(); return; }
      try { url = URL.createObjectURL(new Blob(["var PORTAL = " + JSON.stringify({ company: { terms: (PORTAL.company || {}).terms || {} } }).replace(/</g, "\\u003c") + ";\nPORTAL.words = " + (PORTAL.words ? String(PORTAL.words) : "null") + ";\n" + (PORTAL.code ? PORTAL.code("shell-ingest") : src.textContent)], { type: "text/javascript" })); w = new Worker(url); } catch (e) { no(); return; }
      var t = setTimeout(no, 5000);
      w.onmessage = function (ev) { if (settled || !ev.data || !ev.data.ready) return; settled = true; clearTimeout(t); W = { w: w, url: url, job: null }; w.onmessage = heard; w.onerror = broke; ok(W); };
      w.onerror = function () { clearTimeout(t); no(); };
    });
  }
  function heard(ev) {
    var q = W && W.job, m = ev.data || {}; if (!q) return;
    if (m.step) { if (typeof q.say === "function") try { q.say(m.step); } catch (e) {} else tell(m.step); return; }
    W.job = null; idleSoon();
    if (m.error) q.no(fromErr(m.error));
    else { if (m.ruled) ruledDid(m.ruled[0], m.ruled[1]); var got = m.done; if (got && m.match) Object.defineProperty(got, "match", { value: m.match, enumerable: false }); q.ok(got); }
  }
  function broke(ev) {                                               // the worker stopped (out of memory, as a rule): said in words, and a new one next time
    var q = W && W.job, m = ev && ev.message ? String(ev.message) : "";
    try { W.w.terminate(); URL.revokeObjectURL(W.url); } catch (e) {} W = null;
    if (q) { var e = new Error("The reader stopped while reading this file" + (m ? " (" + m + ")" : "") + ": it is too large for the memory of this device."); e.name = "RangeError"; q.no(e); }
  }
  function idleSoon() { if (W_T) clearTimeout(W_T); W_T = setTimeout(function () { if (W && !W.job) { try { W.w.terminate(); URL.revokeObjectURL(W.url); } catch (e) {} W = null; } }, 120000); }
  // One reading at a time, in the order they were asked (step HF8, decision 10016). The worker answers with no name on its answer, so a second large reading begun while the first still worked (a
  // Save while a copy or a file put away goes on) took the first one's answer as its own: the figures of the one stood in the other, and the first never ended. Each now waits for its turn,
  // gets its own answer, and tells how far it is to the one who asked it (`say`: who listened as it was asked). `LINE` those that wait, `NOWIN` the one that is read
  var LINE = [], NOWIN = null;
  function inParts(id, name, blob, map) {
    return new Promise(function (ok, no) {
      var q = { id: id, name: name, blob: blob, map: map, say: PORTAL.ingest && PORTAL.ingest.progress, off: false };
      q.ok = function (r) { turned(q); ok(r); }; q.no = function (e) { turned(q); no(e); };
      LINE.push(q); nextIn();
    });
  }
  function turned(q) { if (NOWIN === q) { NOWIN = null; setTimeout(nextIn, 0); } }
  function nextIn() {
    if (NOWIN || !LINE.length) return; var q = NOWIN = LINE.shift();
    worker().then(function (w) {
      if (q.off) return;      // stopped while the worker was starting
      WHERE = w ? "worker" : "page";
      if (!w) { var r0 = ruledNow(); q.here = true; if (q.blob.size > READ_HERE) didPart("readHere"); here(q.id, q.name, q.blob, q.map, idOf(q.blob)).then(function (r) { ruledDid(r0, ruledNow()); return r; }).then(q.ok, q.no); return; }      // no worker here: read on the page, in parts, and counted (step HF8)
      if (W_T) { clearTimeout(W_T); W_T = null; }
      w.job = q; w.w.postMessage({ id: q.id, name: q.name, blob: q.blob, map: q.map || null, piece: piece(), key: idOf(q.blob) });
    }).then(null, function (e) { if (W) W.job = null; q.no(e); });
  }
  // The reader's Cancel, of one reading and no other (step HF8, decision 10016): `who`, the one who listens to it (`say`, what `PORTAL.ingest.progress` was as it was asked). Its reading leaves the line, or the
  // worker that reads it is stopped, or the reading here stops at its next piece; every other one in the line goes on. With nobody named: the one that is read now. Nothing of his is read: nothing is stopped
  function stop(who) {
    LINE.filter(function (q) { return !!who && q.say === who; }).forEach(function (q) { LINE.splice(LINE.indexOf(q), 1); q.no(halted()); });
    var q = NOWIN; if (who && (!q || q.say !== who)) return; STOP = true; if (!q || q.here) return; q.off = true;
    if (W && W.job === q) { W.job = null; try { W.w.terminate(); URL.revokeObjectURL(W.url); } catch (e) {} W = null; } q.no(halted());
  }
  // inside the worker: the jobs the page sends, the steps of each, and its result or why it failed
  if (typeof document === "undefined" && typeof importScripts === "function" && typeof postMessage === "function") {
    STEP = (function () { var last = 0; return function (s) { var now = Date.now(); if (s.phase === "read" && s.done < s.total && now - last < 120) return; last = now; postMessage({ step: s }); }; })();
    onmessage = function (ev) {
      var q = ev.data || {}; if (q.piece) PIECE = q.piece;
      var r0 = ruledNow(); here(q.id, q.name, q.blob, q.map, q.key).then(function (got) { postMessage({ done: got, match: got && got.match || null, ruled: [r0, ruledNow()] }); }, function (e) { postMessage({ error: plainErr(e) }); });
    };
    postMessage({ ready: true });
  }
  // the files kept in this browser; kept before under the name dtc-portal-data, they are carried over once (then that store is removed)
  var DB = "portal.data", OLD_DB = "dtc-portal-data", STORE = "uploads", DBP = null;
  // Whose records these are, the end of every key: at a web address and in a file, this address's; inside the Claude artifact, where
  // every published version opens at an address of its own, the whole origin's, one place as the browser's small store is (step FX3)
  var IN_ART = typeof window !== "undefined" && !!(window.claude && window.claude.use), TAIL = "|" + (IN_ART ? "artifact" : typeof location !== "undefined" ? location.pathname : "");
  function keyOf(kind) { return (kind || "chargeback") + TAIL; }
  // A data source is kept in parts (step DA3p2a, decisions 9095 to 9099): the browser's store takes at most about 127 MB as one
  // value, so a record of the kind `page:<id>` is its head under the kind's key and each part (`PORTAL.sources.parts`: slices of
  // its rows, then of a long grouping) under `page:<id>#<n>|<path>`, a form no kind takes. Nobody above this file knows: `kept`
  // and `everything` give the record whole, `keep` and `restore` write it in parts, `forget` deletes them. A record kept before
  // (one value, its rows inside) reads as it is and is written in parts the next time it is kept.
  var PARTED = /^page:/, PART_KEY = /^(page:[^#|]+)#(\d+)$/;
  // a source's small summary for the home's tile goes with its head (step DA3p2b, the owner's DA3p2b-1: "Keep a small summary"),
  // made by the one rule from the whole record as it is kept (`tile`)
  function cutFor(kind, record) {
    var S = PORTAL.sources; if (!(S && S.parts && PARTED.test(kind || ""))) return { head: record, parts: [] };
    var whole = record && record.data && Array.isArray(record.data.rows), t = S.brief && whole ? S.brief(record.data) : null;
    // and its health (step DA5b): the two counts of its kept checks, by the record's own rule (PORTAL.sources.health), none where no check is kept
    var hl = S.health && whole ? S.health(record.data) : null;
    if (t || hl || (whole && record.health)) { var r2 = {}; Object.keys(record).forEach(function (k) { if (k !== "health" && (k !== "tile" || !t)) r2[k] = record[k]; }); if (t) r2.tile = t; if (hl) r2.health = hl; record = r2; }
    return S.parts(record);
  }
  function piecesOf(kind, head) { var S = PORTAL.sources; return S && S.pieces && PARTED.test(kind || "") ? S.pieces(head) : 0; }
  // the store says what it does with parts, as the engines count their work (PF11): `partPut` a part written, `partGet` one read
  function didPart(k) { try { if (PORTAL.ledger && PORTAL.ledger.did) PORTAL.ledger.did(k); } catch (e) {} }
  // (the store, a kind, its record): the head and each part put; the parts a smaller record no longer has deleted (their keys
  // alone are read, never a value).
  // A save that changes no row writes the head alone (step DA3p2d, decision 9146), decided here and never by the caller: the lists
  // a record is cut from (`PORTAL.sources.bulk`: its rows, a long grouping, a handmade sheet's cells) are the very lists this page
  // wrote or read as that kind's parts (HELD, by the rows' list itself, held weakly: no save changes a kept list in place, it hands
  // over a new one), and the head in the store still carries the mark of that writing (`rows.v`, given anew each time the parts
  // are written: another tab that wrote other rows since has left another mark). Then no part is read, cut or written: `headPut`
  // counts it. In any other case everything is written, as before. A record kept before this step has no mark, so its first save
  // writes it whole.
  var HELD = typeof WeakMap === "function" ? new WeakMap() : null;
  function heldAs(kind, of, v) { if (HELD && v && of.length) HELD.set(of[0], { kind: kind, of: of, v: v }); }
  // how a head says its record is cut (each { n, parts } in its place): equal for the head in the store and the head to write, or everything is written
  function cutsOf(head) {
    var d = (head && head.data) || {}, m = function (c) { return c && typeof c === "object" && !Array.isArray(c) ? [c.n, c.parts] : null; }, dm = d.dims && typeof d.dims === "object" ? d.dims : {};
    return JSON.stringify([m(d.rows), Object.keys(dm).map(function (g) { return m(dm[g]) && [g].concat(m(dm[g])); }).filter(Boolean), m(d.typed)].concat(["rows"].concat(PORTAL.sources.SHEET_LISTS).map(function (k) { return m(d.sheet && d.sheet[k]); })).concat(PORTAL.sources.MAPS.map(function (x) { var o = d[x] && typeof d[x] === "object" ? d[x] : {}; return Object.keys(o).map(function (g) { return m(o[g]) && [g].concat(m(o[g])); }).filter(Boolean); })));
  }
  function markOf(head) { var r = head && head.data && head.data.rows; return (r && typeof r.v === "string" && r.v) || ""; }
  // A source with earlier versions (step VS1; PORTAL.versions, read after the shell) is written by their rule, which shares the parts: `o` { was: the record as this page holds it, made: what the
  // save did }. Every write asks the head first, so no part a version still names is written over: where the rule has not come yet, nothing is written and `o.wait` says so
  function putParted(st, kind, record, then, o) {
    if (!PARTED.test(kind || "")) { putPlain(st, kind, record, then); return; }
    if (o.made && PORTAL.versions) { PORTAL.versions.put(st, VT, kind, record, o, then); return; }
    var q = st.get(keyOf(kind)); q.onsuccess = function () { var h = q.result, r = h && h.data && h.data.rows; if (!(h && h.made) && !(r && r.names)) putPlain(st, kind, record, then); else if (PORTAL.versions) PORTAL.versions.put(st, VT, kind, record, o, then); else o.wait = true; };
  }
  var VT = { get tail() { return TAIL; }, key: keyOf, cut: cutFor, mark: markOf, held: function (rows) { var h = HELD && HELD.get(rows); return h ? h.v : ""; }, did: didPart, drop: dropParts, tx: function (mode, fn, once) { return tx(mode, fn, once); } };
  // Whose writing a record in memory is of (step WB1b, after its second review): `when` of the record it was read from or written by, held weakly by its data; and the last writing of each kind this
  // window made. The record in the store is another window's where its `when` is neither: what that window saved is never written over by a copy that is behind (`keep` with `on`, `behind`)
  var WHENS = typeof WeakMap === "function" ? new WeakMap() : null, WROTE = {}, BEHIND = "behind";
  // the kinds whose last reading failed (step HF12; "none": the browser opened no database). A data source has its own guard (`behind`, and its rows said not to be read)
  var LOST = {}, NOTREAD = "This has not been read yet. It is still kept, and nothing was changed.";
  function unreadOf(kind) { return !LOST[kind] || PARTED.test(kind || "") ? null : new Error(LOST[kind] === "none" ? "This browser does not let the page keep files here (a private window, or storage switched off or full)." : NOTREAD); }
  function whenHeld(v) { if (WHENS && v && v.data && typeof v.data === "object") WHENS.set(v.data, String(v.when || "")); return v; }
  function isBehind(kind, h, data) { var w = WHENS && data ? WHENS.get(data) : undefined; return !!h && w !== undefined && String(h.when || "") !== w && String(h.when || "") !== WROTE[kind]; }
  // another tab is told that a record of files was kept (`portal.records-by`, this browser's alone): the kind, whose, when
  function tellAll(kind) { try { localStorage.setItem("portal.records-by", kind + " " + Math.random().toString(36).slice(2, 10)); } catch (e) {} }
  function versed() { return PORTAL.versions || !PORTAL.late ? Promise.resolve() : PORTAL.late.of("shell-versions"); }
  function putPlain(st, kind, record, then) {
    var c = cutFor(kind, record), parted = PARTED.test(kind || ""), S = PORTAL.sources, of = parted && S && S.bulk ? S.bulk(record) : [], h = HELD && of.length ? HELD.get(of[0]) : null;
    var all = function () {
      var v = c.parts.length ? Date.now().toString(36) + Math.random().toString(36).slice(2, 8) : "";
      if (v) c.head.data.rows.v = v;
      st.put(c.head, keyOf(kind)); c.parts.forEach(function (p, i) { st.put(p, kind + "#" + i + TAIL); didPart("partPut"); });
      if (parted) dropParts(st, kind, c.parts.length);
      if (then) then(of, v);
    };
    if (!(h && h.kind === kind && of.length === h.of.length && of.every(function (l, i) { return l === h.of[i]; }))) return all();
    var q = st.get(keyOf(kind));
    q.onsuccess = function () {
      var was = q.result; if (markOf(was) !== h.v || cutsOf(was) !== cutsOf(c.head)) return all();
      c.head.data.rows.v = h.v; st.put(c.head, keyOf(kind)); didPart("headPut");
    };
  }
  function dropParts(st, kind, from) {
    var q = st.getAllKeys(IDBKeyRange.bound(kind + "#", kind + "#\uffff"));
    q.onsuccess = function () { (q.result || []).forEach(function (k) { var s = splitKey(k), m = s && PART_KEY.exec(s.kind); if (m && s.tail === TAIL && m[1] === kind && +m[2] >= from) st["delete"](k); }); };
  }
  function opened(name) { return PORTAL.dbOpen(name, [STORE]); }      // the one opener of the browser's database (templates/dbopen.js, step EN11)
  function carry(d) {
    return opened(OLD_DB).then(function (o) {
      var old = o.d;
      if (o.made) { old.close(); try { indexedDB.deleteDatabase(OLD_DB); } catch (e) {} return; }
      return new Promise(function (ok) {
        var all = [], t = old.transaction(STORE, "readonly"), c = t.objectStore(STORE).openCursor();
        c.onsuccess = function () { var r = c.result; if (r) { all.push([r.key, r.value]); r["continue"](); } };
        t.oncomplete = function () {
          old.close(); if (!all.length) { try { indexedDB.deleteDatabase(OLD_DB); } catch (e) {} ok(); return; }
          var w = d.transaction(STORE, "readwrite"), ws = w.objectStore(STORE);
          all.forEach(function (x) { ws.put(x[1], x[0]); });
          w.oncomplete = function () { try { indexedDB.deleteDatabase(OLD_DB); } catch (e) {} ok(); }; w.onerror = w.onabort = function () { ok(); };
        };
        t.onerror = t.onabort = function () { try { old.close(); } catch (e) {} ok(); };
      });
    }, function () {});
  }
  // Inside the Claude artifact (step BX7, observation 432: "What happened to dashboards? They just vanished from my homepage"; step
  // FX3, the owner: "why is it getting replaced with default every time something is getting merged?") a record kept before FX3 stands
  // under the address of the version that wrote it. As the store opens, a kind whose newest copy (its `when`) stands under an address is
  // moved from there to the one place (TAIL), its parts with it. Nothing else is touched: an older copy under an address stays where it
  // is, never deleted unread, and goes only when the person removes that kind (`forget`) or restores a backup. The keys are read first;
  // values only of the kinds an address holds. Elsewhere (a web address, a file) each address keeps its own records, as before.
  function splitKey(k) { k = String(k); var i = k.lastIndexOf("|"); return i < 0 ? null : { key: k, kind: k.slice(0, i), tail: k.slice(i) }; }
  function follow(d) {
    if (!IN_ART) return Promise.resolve();
    return new Promise(function (ok) {
      var t, any = false; try { t = d.transaction(STORE, "readwrite"); } catch (e) { ok(); return; }
      var st = t.objectStore(STORE), q = st.getAllKeys();
      q.onsuccess = function () {
        var at = {}, away = {};
        (q.result || []).map(splitKey).forEach(function (s) { if (!s || PART_KEY.test(s.kind)) return; (at[s.kind] = at[s.kind] || []).push(s.tail); if (s.tail !== TAIL) away[s.kind] = 1; });
        Object.keys(away).forEach(function (kind) {
          var tails = at[kind].sort(function (a, b) { return (b === TAIL) - (a === TAIL); }), best = null, from = "", when = -1, n = 0;      // the one place first: on the same date it stays
          tails.forEach(function (tail) { var g = st.get(kind + tail); g.onsuccess = function () {
            var v = g.result, s = v && typeof v === "object" ? Date.parse(v.when) || 0 : 0; if (v != null && s > when) { when = s; best = v; from = tail; }
            if (++n < tails.length || best == null || from === TAIL) return;
            any = true; st.put(best, kind + TAIL); st["delete"](kind + from); dropParts(st, kind, piecesOf(kind, best));
            for (var i = 0; i < piecesOf(kind, best); i++) (function (i) { var pg = st.get(kind + "#" + i + from); pg.onsuccess = function () { if (pg.result != null) { st.put(pg.result, kind + "#" + i + TAIL); st["delete"](kind + "#" + i + from); } }; })(i);
          }; });
        });
      };
      t.oncomplete = function () { if (any) moved(); ok(); }; t.onerror = t.onabort = function () { ok(); };
    });
  }
  // the keys the person's own removal reaches: this copy's; inside the artifact, an older copy left under an address too, so that what
  // is removed never comes back
  function mineKey(s) { return !!s && (IN_ART || s.tail === TAIL); }
  function db() {
    if (DBP) return DBP;
    DBP = opened(DB).then(function (o) { return o.made ? carry(o.d).then(function () { return o.d; }) : o.d; }).then(function (d) { return follow(d).then(function () { return d; }, function () { return d; }); }).then(null, function (e) { try { e.none = true; } catch (x) {} throw e; });
    DBP.then(function (d) { d.onversionchange = function () { d.close(); DBP = null; }; }, function () { DBP = null; });
    return DBP;
  }
  function moved() { try { if (PORTAL.workspace && PORTAL.workspace.touch) PORTAL.workspace.touch(); } catch (e) {} }
  function tx(mode, fn, once) {
    return tx1(mode, fn).then(null, function (e) {      // no room: the oldest earlier versions make some, whatever is being kept (step VS1)
      if (once || mode !== "readwrite" || !e || e.name !== "QuotaExceededError") throw e;
      return versed().then(function () { return PORTAL.versions ? PORTAL.versions.room() : 0; }).then(null, function () { return 0; }).then(function (n) { if (!n) throw e; return tx(mode, fn); });
    });
  }
  function tx1(mode, fn) {
    return db().then(function (d) {
      return new Promise(function (ok, no) {
        var t = d.transaction(STORE, mode), q = fn(t.objectStore(STORE));
        t.oncomplete = function () { ok(q && q.result); }; t.onerror = t.onabort = function () { no(t.error); };
      });
    });
  }
  PORTAL.ingest = {
    units: { at: unitAt, one: unitFor, bare: bareOf },
    ruled: function () { return { worked: RULED.worked, asked: RULED.asked, looked: RULED.looked }; },      // how often a cell's rule was worked out, and how often one was asked (step HF8)
    read: job("chargeback", function (name, f, map) {                // (name, bytes or the file, map) -> a promise of { data, notes }; refused with an Error that says why
      return mapped(map, function () {
        var lm = load(name, f[0], f[1], f[2]), data = build(lm[0], lm[1]);
        if (!data.rows.length) throw Unreadable("This file has no chargeback lines: every line says it is not charged back.");
        data.source.file = name;
        return { data: data, notes: lm[2] };
      });
    }),
    need: NEED, name: "chargeback lines",
    what: (function () { var w = {}; FIELDS.forEach(function (f) { w[f[0]] = f[1]; }); return w; })(),   // each column in words, for the window that shows how a file was read
    front: front,
    add: addChargeback,                                              // (the data showing, the data of a new file) -> both together
    adds: "The months in this file take the place of the same months; every other month stays.",
    template: Object.keys(CB_TEMPLATE).map(function (k) { return CB_TEMPLATE[k]; }), file: "chargeback-template.xlsx", sheet: "Chargeback",
    // A workbook with several sheets, sheet by sheet (the owner: "what if a user uploads a spreadsheet with multiple sheets? Our
    // solution should be able to handle that without any hassle, with all possible error handling"): each sheet read by the
    // same fixed rules as a file of one table, or the reason it cannot become a page. A hidden sheet is read too and said so.
    // -> a promise of [{ sheet, hidden, data, notes } | { sheet, hidden, why }]; a file that is no workbook gives one entry.
    sheets: job("sheets", function (name, f, map) {
      {
        // what a sheet's formulas may name beyond its own cells (step WB1b): { names: { WORD: what it stands for }, tables: [the workbook's named tables], sheets: [its sheets' names in their order] }, null where there is nothing
        var bookOf = function (T, i) { var nm = T.defined && T.defined[i], tb = T.tabled && T.tabled.length ? T.tabled : null; return nm || tb || (T.names && T.names.length > 1) ? { names: nm || null, tables: tb, sheets: (T.names || []).slice() } : null; };
        // `map.by` (step MS1a): a data source of several tabs reads each sheet with its own tab's choices, { the sheet's name: { kinds } }
        var tables = f[1] || [], many = f[0] === "xlsx" && tables.length > 1, apart = tables.apart || null, by = map && map.by && typeof map.by === "object" ? map.by : null, mapOf = function (sn) { return by ? (Object.prototype.hasOwnProperty.call(by, sn) ? by[sn] : undefined) : map; };
        // a page of several tables, a JSON file of several lists (step RD1, F389 and F392): each is read by itself; of a page the largest is taken and the others are offered (`offered`), a file's lists are all taken
        // a source kept from a page that was read as one table goes on being read so, every table's rows (step RD1, rule 10: a source in use never loses rows unsaid)
        if (apart && f[0] !== "json" && readOnce(by ? by[""] || by[Object.keys(by)[0]] : map)) apart = null;
        if (apart) {
          // `lost`: what the file holds beside its tables, and a table that cannot be read as one, with its rows: said with the table that stands first
          var got1 = [], top = 0, lost = []; apart.forEach(function (t, i) { var sn = apart.names ? apart.names[i] : "", g; try { g = anyRead(name, f[0], [t], mapOf(sn), true); } catch (e) { if (!e || !e.unreadable || apart.length === 1) throw e; lost.push(sn + " (" + Math.max(0, t.length - 1) + ")"); return; } var n = 0; t.forEach(function (r, k) { if (k || !t.bare) r.forEach(function (c) { if (text(c) !== null) n++; }); }); top = Math.max(top, n); got1.push({ sheet: sn, hidden: false, of: f[0] === "json" ? "json" : "page", n: n, data: g.data, notes: g.notes }); if (t.joined) g.notes.joined = t.joined; if (t.bare) g.notes.bare = 1; if (t.inside && t.inside.length) g.notes.inside = t.inside; });
          if (!got1.length) throw Unreadable("This file holds no table: a page needs a row of column names and at least one row under it.");
          var big = got1.filter(function (o) { return o.n === top; })[0], first = f[0] === "json" ? got1[0] : big; lost = lost.concat(apart.beside || []); if (lost.length) first.notes.values = lost; got1.forEach(function (o) { if (o.of === "page" && o !== big) o.offered = true; delete o.n; if (got1.length > 1) { o.data.title = o.sheet; o.data.source.sheet = o.sheet; } else if (o.sheet) o.data.source.sheet = o.sheet; });      // (one table alone keeps its name too, as a workbook's one sheet does)
          return got1.filter(function (o) { return o === big || !o.offered; }).concat(got1.filter(function (o) { return o !== big && o.offered; }));      // the one taken first: a source kept from a page read as one table goes on with it
        }
        if (!many) { var one = anyRead(name, f[0], tables, mapOf((tables.names && tables.names[0]) || ""), true);
          if (f[0] === "xlsx" && tables.length === 1 && tables.names && tables.names[0]) one.data.source.sheet = tables.names[0];      // a workbook of one sheet keeps its sheet's name too (step MS1a): a newer file of several sheets finds it by name
          var bk1 = bookOf(tables, 0); if (bk1) one.notes.book = bk1;      // the workbook's names and tables (step WB1b)
          var b1 = { pivot: (tables.pivot || [])[0] || null, drawn: (tables.drawn || [])[0] || 0 }; if (b1.pivot || b1.drawn) one.notes.beside = b1;      // a summary or a chart on a file's one sheet is said too (`brRead`)
          return [{ sheet: (tables.names && tables.names[0]) || "", hidden: false, data: one.data, notes: one.notes }]; }
        var out = tables.map(function (t, i) {
          var sn = tables.names[i], o = { sheet: sn, hidden: !!tables.hidden[i] }, hd = tables.hid && tables.hid[i];
          if (hd && (hd.rows || hd.cols)) o.hid = { rows: hd.rows, cols: hd.cols };      // what the file hides on this sheet, read too (step MS1a)
          if (tables.pivot && tables.pivot[i]) o.pivot = tables.pivot[i]; if (tables.drawn && tables.drawn[i]) o.drawn = tables.drawn[i];      // its summaries and its charts (`listed`)
          if (!(t || []).some(function (r) { return r && !blank(r); })) { o.why = "This sheet is empty."; return o; }
          try { var got = anyRead(name, "xlsx", [t], mapOf(sn), true); got.data.title = String(sn).replace(/\s+/g, " ").trim().slice(0, 60) || got.data.title; got.data.source.sheet = sn; o.data = got.data; o.notes = got.notes; }
          catch (e) { if (e && e.unreadable) { var bare = sheetOnly(name, sn, t); o.data = bare.data; o.notes = bare.notes; } else o.why = "This sheet could not be read."; }
          var bk = o.notes ? bookOf(tables, i) : null; if (bk) o.notes.book = bk;      // the workbook round the sheet (step WB1b): its names, its tables, its sheets in their order      // no table on it: it comes in as a sheet (step WB1)
          return o;
        });
        // a sheet of charts alone stands where the workbook has it and says why it is no table (step MS1a)
        (tables.charts || []).slice().reverse().forEach(function (c) { out.splice(Math.min(out.length, c.at), 0, { sheet: c.name, hidden: !!c.hidden, charts: true, why: "This sheet holds charts alone: there is no table to read." }); });
        if (!out.some(function (o) { return o.data && o.data.cols.length; })) throw Unreadable("None of the " + out.length + " sheets of this workbook holds a table: a page needs a row of column names and at least one row under it.");
        return out;
      }
    }),
    counted: pgCounted,
    any: job("any", function (name, f, map) { return anyRead(name, f[0], f[1], map); }),      // any table, as a page of its own
    // (step DA4a3) a sheet's words read as typed figures are and put under the keys the charts already use (`pgAlign`), as one job:
    // where the words are many (handed over as a Blob) both are done by the reading worker, so a save never holds the page.
    // `map.old`: the record as it stood, without its rows. -> a promise of { data, gone, fresh, notes }
    retyped: job("retyped", function (name, f, map) { var got = anyRead(name, f[0], f[1], map), al = pgAlign(map.old, got.data, true, { called: got.notes.called, met: got.notes.met }); al.notes = got.notes; return al; }),
    // (step HF8, decision 10012) a copy as a free sheet: its cells read as typed figures are (`any`'s own reading, the same choices handed in) and put under the original's keys (`pgAlign`), as one
    // job, so that the reading worker does both where the cells are many and a copy never holds the page. `map.old`: the copy's record without its cells; the reader is handed the rest of `map`
    // alone, so it reads as `any` does. -> a promise of { data, gone, fresh }
    copied: job("copied", function (name, f, map) { var m = {}, k; for (k in map) if (has(map, k) && k !== "old") m[k] = map[k]; if (((map.old || {}).source || {}).again) m.again = map.old.source.again; var al = pgAlign(map.old, anyRead(name, f[0], f[1], m).data, true); tablesAlone(al.data, map.old); return al; }),
    totalWord: totalWord, rowsOut: rowsOut,                                                // which rows are not counted (U10): a pure rule, values in and out
    other: OTHER,
    page: { sameLine: sameLine, saysNames: saysNames, given: keysGiven, went: pgWent, bides: pgBides, left: leftOut, named: pgNamed, under: pgUnder, over: pgOver, shown: shown0, faces: faceWays, align: pgAlign, add: pgAdd, meet: pgMeet, unread: pgUnread, swapped: pgSwapped, typed: pgTyped, coins: coins2, coined: coined, tabled: tablesNow, rekind: pgRekind, bare: pgBare, noted: pgNoted, lookOf: pgLookOf, kindOf: kindOf, rated: rated, namesAt: namesAt, twoHeads: twoHeads, rowsIn: linesOf, adds: "With a month column, the months in this file take the place of the same months and every other month stays; without one, its rows are put after the rows that are there." },
    // What was typed and not saved yet (step SV1, PORTAL.unsaved): beside the records and none of them, so no backup, no other device and no list has it. The head under `unsaved:<id>`, each part under
    // `unsaved:<id>#<n>`: `put` writes the head and at most one part and takes away those past it (`going`: the page goes away and the browser may not finish it, so it is written beside the store too, at once,
    // and put in its place before anything is read again; `was`: whose parts it took over); `head`, `get` (with its parts), `heads` every one, the newest first: [{ id, head, live: open in another window now }]; `drop`
    // Each window keeps its own (step IN2, F54): the head's `by` is the window that wrote it, a mark it holds in the browser's list of locks for as long as it is open. What a window that is open has kept is
    // never given to another one nor written over: where it stands under `unsaved:<id>` the next window's stands under `unsaved:<id>~<mark>`. A window loaded again finds its own first (`MINE`: the marks this
    // window had before), else what a closed one left. `room()` false: the browser has no room left beside the store, so the last half second of typing could not be kept (F55)
    unsaved: (function () {
      var OLD = "portal.unsaved", SLOT = "unsaved.last.", ROOM = "unsaved.room", TAB = "unsaved.window", WIN = Math.random().toString(36).slice(2, 10), MINE = [], AT = {}, BY = {}, held = false, more = 0, all = function (k) { return IDBKeyRange.bound(k + "#", k + "#\uffff"); };
      try { MINE = String(sessionStorage.getItem(TAB) || "").split(",").filter(Boolean); } catch (e) {}
      function locks() { try { return typeof navigator === "object" && navigator.locks && navigator.locks.query ? navigator.locks : null; } catch (e) { return null; } }
      function hold() {      // from the first thing kept or asked for on: this window's mark, and room beside the store for its last words
        if (held) return; held = true; var L = locks(); if (L) L.request(SLOT + WIN, function () { return new Promise(function () {}); })["catch"](function () {});
        try { sessionStorage.setItem(TAB, MINE.concat(WIN).slice(-8).join(",")); } catch (e) {} spare();
      }
      function spare() { try { if (localStorage.getItem(ROOM) == null) localStorage.setItem(ROOM, new Array(65537).join(" ")); return true; } catch (e) { return false; } }
      function open() { var L = locks(); return L ? L.query().then(function (q) { var o = {}; q.held.forEach(function (x) { if (x.name.indexOf(SLOT) === 0) o[x.name.slice(SLOT.length)] = 1; }); delete o[WIN]; return o; }, function () { return {}; }) : Promise.resolve({}); }
      function atOnce(id, v) {      // what a page that goes away writes beside the store, a slot for each window and each thing; where there is no room for it, that it was lost
        var k = SLOT + WIN + "." + id, set = function (x) { try { localStorage.setItem(k, JSON.stringify(x)); return true; } catch (e) { return false; } };
        try { if (!v) { if (localStorage.getItem(k) != null) localStorage.removeItem(k); return; } if (set(v)) return; localStorage.removeItem(ROOM); if (!set(v)) set(Object.assign({}, v, { lost: 1, acts: [], keep: v.keep, head: Object.assign({}, v.head, { lost: 1, bar: undefined }) })); } catch (e) {}
      }
      function slots() { var out = []; try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k !== OLD && k.indexOf(SLOT) !== 0) continue; var v = JSON.parse(localStorage.getItem(k) || "null"); out.push({ k: k, t: v && v.id && v.head && Array.isArray(v.acts) ? v : null }); } } catch (e) {} return out; }
      function every() {
        var out = []; return tx("readonly", function (s) {
          var c = s.openCursor(IDBKeyRange.bound("unsaved:", "unsaved:\uffff")); c.onsuccess = function () { var r = c.result, k = r && String(r.key); if (!r) return; if (k.slice(-TAIL.length) === TAIL && k.indexOf("#") < 0) out.push({ id: k.slice(8, -TAIL.length), head: r.value }); r["continue"](); }; return null;
        }).then(function () { return open(); }).then(function (o) { out.forEach(function (x) { x.live = !!o[x.head.by]; }); return out.sort(function (a, b) { return a.head.when < b.head.when ? 1 : -1; }); });
      }
      // what this window goes on with for `id`: its own first, else the newest a closed window left; of a thing that is another one since, only what stands under its very name (it is put aside then). `base`: what the thing is known by now, or a function that says it
      function pick(l, id, base, mine) {
        l = l.filter(function (x) { return !x.live && (x.id === id || x.id.indexOf(id + "~") === 0); }); if (!l.length) return null; var b = typeof base === "function" ? base() : base, rank = function (x) { return mine.lastIndexOf(x.head.by); };
        return l.filter(function (x) { return b == null || x.head.base === b; }).sort(function (x, y) { return rank(y) - rank(x); })[0] || l.filter(function (x) { return x.id === id; })[0] || null;
      }
      function find(id, base) { return first().then(every).then(function (l) { var x = pick(l, id, base, MINE.concat(WIN)); if (x) { AT[id] = x.id; BY[id] = x.head.by; } else delete AT[id]; return x; }); }
      function write(rid, head, keep, acts, was, token) {
        var ok = true; return tx("readwrite", function (s) {
          var k = "unsaved:" + rid, on = !!(acts && acts.length), q = s.get(k + TAIL); q.onsuccess = function () {
            var r = q.result, theirs = r && r.by !== head.by && !(was && (r.by || "-") === was);
            if (keep < 0) { if (r && r.token === token) return; var c0 = s.count(all(k)); c0.onsuccess = function () { if (on) s.put(acts, k + "#" + pad(r ? c0.result : 0, 6) + TAIL); s.put(Object.assign({}, head, { token: token }), k + TAIL); }; return; }      // after whatever is kept there: written as the page went away, before that was known
            if (theirs || (keep && !r)) { ok = false; return; }
            if (on) { s.put(acts, k + "#" + pad(keep, 6) + TAIL); didPart("unsavedPut"); } s.put(head, k + TAIL); s["delete"](IDBKeyRange.bound(k + "#" + pad(keep + (on ? 1 : 0), 6), k + "#\uffff"));
          }; return null;
        }).then(function () { return ok; });
      }
      function nextTo(id, by) { return id + "~" + by + (more++ ? "." + more : ""); }
      function apart(rid) {
        return tx("readwrite", function (s) {
          var k = "unsaved:" + rid, q = s.get(k + TAIL); if (rid.indexOf("~") > 0) return null; q.onsuccess = function () {
            if (!q.result) return; var to = k + "~" + String(q.result.when).replace(/[^0-9]/g, ""), c = s.openCursor(all(k)); s.put(q.result, to + TAIL); s["delete"](k + TAIL);
            c.onsuccess = function () { var r = c.result, key = r && String(r.key); if (!r) return; if (key.slice(-TAIL.length) === TAIL) { s.put(r.value, to + key.slice(k.length)); r["delete"](); } r["continue"](); };
          }; return null;
        });
      }
      function settle(x) {      // one slot into the store
        var t = x.t, id = t && String(t.id), rid = t && String(t.at || t.id), gone = function () { try { localStorage.removeItem(x.k); } catch (e) {} }; if (!t) { gone(); return Promise.resolve(); }
        return (t.keep < 0 ? every().then(function (l) {
          var p = pick(l, id, t.head.base, t.mine || []); if (p && p.head.base === t.head.base) return write(p.id, t.head, -1, t.acts, "", x.k + t.head.when); return write(l.some(function (y) { return y.id === id; }) ? beside(id, t.head.by || "0") : id, t.head, 0, t.acts);
        }) : write(rid, t.head, t.keep | 0, t.acts, t.was).then(function (on) { return on || t.keep ? on : write(nextTo(id, t.head.by || "0"), t.head, 0, t.acts); })).then(gone, function () {});
      }
      // one window at a time puts away what closed ones wrote as they went
      function first() { var go = function () { return slots().reduce(function (p, x) { return p.then(function () { return settle(x); }); }, Promise.resolve()); }, L = locks(); if (!slots().length) return Promise.resolve(); return L ? L.request(SLOT + "put", go).then(null, function () {}) : go(); }
      return { settle: first, room: function () { hold(); return spare(); },
        heads: function () { return first().then(every).then(null, function () { return []; }); },
        // what was kept of a thing that is another one since, put away under `<id>~<when>`, so nothing typed after it is ever written over it: it goes only when it is let go, or with the thing itself (`drop` with `all1`)
        aside: function (id) { var rid = AT[id] || id; delete AT[id]; return first().then(function () { return apart(rid); }).then(null, function () {}); },
        // -> false where another window's stands there: the next one goes beside it, whole. (`keep` -1: after what is kept, written as the page goes away before that is known; into the store as things are read again)
        put: function (id, head, keep, acts, going, was) {
          hold(); head = Object.assign({}, head, { by: WIN }); atOnce(id, going ? { id: id, at: AT[id], head: head, keep: keep, acts: acts || [], was: was, mine: MINE } : null); if (keep < 0) return Promise.resolve(true);
          return write(AT[id] || id, head, keep, acts, was).then(function (on) { if (!on) AT[id] = nextTo(id, WIN); return on; });
        },
        head: function (id, base) { return find(id, base).then(function (x) { return x && x.head; }, function () { return null; }); },
        get: function (id, base) {
          var parts = [], x; hold(); return find(id, base).then(function (y) { x = y; return x && tx("readonly", function (s) {
            var c = s.openCursor(all("unsaved:" + x.id)); c.onsuccess = function () { var r = c.result; if (!r) return; if (String(r.key).slice(-TAIL.length) === TAIL) parts.push(r.value); r["continue"](); }; return null;
          }); }).then(function () { return x ? { head: x.head, parts: parts } : null; }, function () { return null; });
        },
        drop: function (id, all1) { var rid = AT[id] || id, by = AT[id] ? BY[id] : WIN; delete AT[id]; atOnce(id); return tx("readwrite", function (s) {
            var k = "unsaved:" + rid, q = s.get(k + TAIL), away = function (x) { s["delete"](all(x)); s["delete"](x + TAIL); }; if (all1) { s["delete"](IDBKeyRange.bound("unsaved:" + id + "~", "unsaved:" + id + "~\uffff")); away("unsaved:" + id); return null; }
            q.onsuccess = function () { if (q.result && (q.result.by === WIN || q.result.by === by)) away(k); }; return null;      // never what another window keeps there
          }).then(null, function () {}); }
      };
    })(),
    // Everything kept for this copy of the page, by kind, and all of it put back (the backup): { kind: record }
    everything: function () {
      return db().then(function (d) {
        return new Promise(function (ok, no) {
          var out = {}, tail = TAIL, t = d.transaction(STORE, "readonly"), q = t.objectStore(STORE).openCursor();
          var parts = {};                                              // a source's parts are no kind: each kind once, whole (step DA3p2a)
          q.onsuccess = function () { var c = q.result; if (!c) return; var k = String(c.key); if (k.slice(-tail.length) === tail) { k = k.slice(0, -tail.length); var m = PART_KEY.exec(k); if (m) (parts[m[1]] = parts[m[1]] || [])[+m[2]] = c.value; else if (!/^(unsaved|was):/.test(k)) out[k] = c.value; } c.continue(); };
          t.oncomplete = function () { Object.keys(out).forEach(function (k) { if (piecesOf(k, out[k])) out[k] = PORTAL.sources.whole(out[k], parts[k] || []); }); ok(out); }; t.onerror = t.onabort = function () { no(t.error); };
        });
      });
    },
    restore: function (all) {
      // every key of this copy goes, a source's parts with its head (their keys alone are read), then every given kind is put
      return tx("readwrite", function (st) {
        var q = st.getAllKeys();
        q.onsuccess = function () {
          (q.result || []).forEach(function (k) { if (mineKey(splitKey(k))) st["delete"](k); });
          Object.keys(all).forEach(function (k) { var c = cutFor(k, all[k]); st.put(c.head, keyOf(k)); c.parts.forEach(function (p, i) { st.put(p, k + "#" + i + TAIL); didPart("partPut"); }); });
        };
        return null;
      });
    },
    versions: VT,                                                    // what PORTAL.versions keeps with (step VS1)
    kinds: KINDS,                                                                  // the other files: team (the roster), plan (the project plan), chr (the CHRs)
    // reading in parts: progress(step) is told { phase: "read", done, total } (bytes) and { phase: "build" }; cancel() stops the
    // reading. piece (bytes a piece) and worker (false: read on this page) are set only by the checks.
    progress: null, cancel: stop, piece: 0, where: function () { return WHERE; },      // where the last file read in parts was read: "worker" or "page"
    day: dayOf,
    form: { kind: formatKind, fig: figureKind, of: formatOf, formats: formats, said: formatted },      // for the checks: what a workbook's number format says a cell is
    tables: function (name, src) { return isBlob(src) ? (STOP = null, fileParts(name, src)) : Promise.resolve().then(function () { return readFile(name, src); }); },      // for the checks: the tables, read whole or in parts on this page
    // `sure` (step HF12): it fails where the record could not be read, in place of the null that says none is kept: asked by whatever writes the record anew. Either way a record
    // whose reading failed is written over and taken away by nobody (`unreadOf`) until it has been read: not read is never taken for empty
    kept: function (kind, sure) {
      var parts = [];
      return tx("readonly", function (s) {
        var q = s.get(keyOf(kind));
        q.onsuccess = function () { for (var n = piecesOf(kind, q.result), i = 0; i < n; i++) (function (i) { var g = s.get(kind + "#" + i + TAIL); g.onsuccess = function () { parts[i] = g.result; didPart("partGet"); }; })(i); };
        return q;
      }).then(function (v) { if (!v) return null; if (!piecesOf(kind, v)) return whenHeld(v); var w = PORTAL.sources.whole(v, parts); heldAs(kind, PORTAL.sources.bulk ? PORTAL.sources.bulk(w) : [], markOf(v)); return whenHeld(w); }).then(function (v) { delete LOST[kind]; return v; }, function (e) { LOST[kind] = e && e.none ? "none" : 1; if (sure) throw e || new Error(NOTREAD); return null; });
    },
    NOTREAD: NOTREAD, unread: function (kind) { return !!unreadOf(kind); },      // (its last reading failed: a write would be refused)
    // a record's head alone (step DA3p2b, decision 9114): the kind's key and never a part, so a source's rows stay where they are kept
    // until its page or a dashboard of it is opened (`kept` then gives it whole). A record kept before in the single form is its own
    // head, its rows in it. Counted: `headGet` a head read (`partGet` stays the count of parts read)
    // the mark of the writing a list of rows was read from or written by (step SP3, observation 476: the name a file's lines are kept under between visits); "" where it has none
    mark: function (rows) { var h = HELD && rows && typeof rows === "object" ? HELD.get(rows) : null; return h ? h.v : ""; },
    head: function (kind) {
      return tx("readonly", function (s) { didPart("headGet"); return s.get(keyOf(kind)); }).then(function (v) { return v == null ? null : whenHeld(v); }, function () { return null; });
    },
    // whether another window kept this kind since the record in hand (`data`) was read or written here (step WB1b): one head read; a record not kept yet is not behind
    behind: function (kind, data) { return tx("readonly", function (s) { didPart("headGet"); return s.get(keyOf(kind)); }).then(function (h) { return isBehind(kind, h, data); }, function () { return false; }); },
    BEHIND: BEHIND,
    // a source kept before this summary was, read once in a visit (step DA3p2b): its summary written beside its head, nothing else;
    // and a source kept before its health was (step DA5b): `hl` its two counts written beside its head where none stands
    tile: function (kind, t, hl) {
      if (!PARTED.test(kind || "") || !(t || hl)) return Promise.resolve(null);
      return tx("readwrite", function (s) { var q = s.get(keyOf(kind)); q.onsuccess = function () { var h = q.result, ch = false; if (h && typeof h === "object" && h.data) { if (t && !(PORTAL.sources && PORTAL.sources.briefOf(h.tile))) { h.tile = t; ch = true; } if (hl && !h.health) { h.health = hl; ch = true; } if (ch) s.put(h, keyOf(kind)); } }; return null; }).then(null, function () { return null; });
    },
    // the rules a source's formulas are worked out by now, written in its head and nothing else (step DW1, F579): its rows stand, no other tab has anything to read again
    marked: function (kind, mark, data) {
      return tx("readwrite", function (s) { var q = s.get(keyOf(kind)); q.onsuccess = function () { var h = q.result; if (h && h.data && h.data.source && !isBehind(kind, h, data)) { h.data = Object.assign({}, h.data, { source: Object.assign({}, h.data.source, { ruled: mark }) }); s.put(h, keyOf(kind)); } }; return null; }).then(null, function () { return null; });
    },
    // a record kept or forgotten is a change of the workspace (step DS1: what Keep my work in my drive saves). A head alone is never
    // kept as a record (step DA3p2b): it would stand for a source with no rows and its parts would be deleted
    // `o` (step VS1): what the save did, so what stood before it joins the earlier versions
    // `o.join` (step HF13): `join(what stands)` -> the record to put in its place (null: none), asked in the very transaction that writes, so another tab's writing cannot come between the two. The promise
    // then gives what was put; the other tabs of the browser are told (`tellAll`)
    // `o.on` (step WB1b): the record's data the new one was made from. Where the store holds another window's writing since, nothing is written and the promise fails with `BEHIND`: asked in the very transaction that writes
    keep: function (record, kind, o) {
      if (piecesOf(kind, record)) return Promise.reject(new Error("A data source's rows are not read yet: nothing was kept."));
      var no = unreadOf(kind); if (no) return Promise.reject(no);
      var held = null; o = o || {};
      if (o.join) return tx("readwrite", function (s) { var q = s.get(keyOf(kind)); q.onsuccess = function () { record = o.join(q.result || null); if (record) s.put(record, keyOf(kind)); else s["delete"](keyOf(kind)); }; return null; }).then(function () { moved(); tellAll(kind); return record; });
      var go = function () { return tx("readwrite", function (s) {
        var put = function () { putParted(s, kind, record, function (of, v) { held = [of, v]; }, o); }; o.wait = o.late = false; if (!o.on) { put(); return null; }
        var q = s.get(keyOf(kind)); q.onsuccess = function () { if (isBehind(kind, q.result, o.on)) o.late = true; else put(); }; return null;
      }).then(function (v) { if (o.late) throw new Error(BEHIND); if (!o.wait) { whenHeld(record); if (PARTED.test(kind || "")) WROTE[kind] = String((record && record.when) || ""); } if (o.wait) return versed().then(function () { if (!PORTAL.versions) throw new Error("kept"); return go(); }); if (held) heldAs(kind, held[0], held[1]); moved(); return v; }); };
      return o.made ? versed().then(go) : go();
    },
    forget: function (kind) {
      var no = unreadOf(kind); if (no) return Promise.reject(no);
      return tx("readwrite", function (s) {
        if (PARTED.test(kind || "")) { dropParts(s, kind, 0); var w = "was:" + kind, qw = s.getAllKeys(IDBKeyRange.bound(w, w + "\uffff")); qw.onsuccess = function () { (qw.result || []).forEach(function (k) { var x = splitKey(k); if (mineKey(x) && x.kind.split(/[~#]/)[0] === w) s["delete"](k); }); }; }      // its earlier versions with it
        if (IN_ART) { var q = s.getAllKeys(), own = keyOf(kind).slice(0, -TAIL.length); q.onsuccess = function () { (q.result || []).forEach(function (k) { var x = splitKey(k), m = x && PART_KEY.exec(x.kind); if (x && (m ? m[1] : x.kind) === own) s["delete"](k); }); }; }
        return s["delete"](keyOf(kind));
      }).then(function (v) { moved(); return v; });
    }
  };
  // ---- the company's own blocks of Ops KPIs (`ops` in its settings, audit 4.1; the owner chose "app upload only for now"): each
  // takes a file of any shape, read by the rules of a page from a file (anyRead above, so there is no Python twin), kept in this
  // browser as the portal's own blocks' files are (kind "ob-<id>"), with Replace or Add by the rule of a page from a file.
  var OWN = typeof document !== "undefined" && PORTAL.company && Array.isArray(PORTAL.company.ops) ? PORTAL.company.ops : [];
  OWN.forEach(function (b) {
    if (!b || typeof b !== "object" || !/^[a-z0-9-]{1,24}$/.test(b.id || "")) return;
    KINDS["ob-" + b.id] = { own: b, block: "ob-" + b.id, name: "file for " + b.name, what: {}, need: [], template: [], left: "a total of the others", twice: "",
      adds: "With a month column, the months in this file take the place of the same months and every other month stays; without one, its rows are put after the rows that are there.",
      read: function (name, src, map) {
        return PORTAL.ingest.any(name, src, map).then(function (got) {
          var nt = got.notes || {}; got.data.title = b.name;
          return { data: got.data, notes: { columns: [], missing: [], skipped: nt.totals || 0, cols: nt.cols, dims: nt.dims, sums: nt.sums, month: nt.month } };
        });
      },
      add: function (old, nw) { return old && old.cols && old.rows && old.rows.length ? pgAdd(old, pgAlign(old, nw).data) : nw; },
      holds: function (d) {
        var lab = function (ks) { return ks.map(function (k) { return d.labels[k]; }); }, ms = d.cols.indexOf("month") >= 0 ? d.rows.map(function (r) { return r[d.cols.indexOf("month")]; }).filter(Boolean).sort() : [];
        var out = [["Rows", count(d.rows.length)]];
        if (ms.length) out.push(["Months", ms[0] + " to " + ms[ms.length - 1]]);
        if (d.sums.length) out.push(["Figures", lab(d.sums).slice(0, 4).join(", ") + (d.sums.length > 4 ? " and " + (d.sums.length - 4) + " more" : "")]);
        var dims = Object.keys(d.dims); if (dims.length) out.push(["Grouped by", lab(dims).slice(0, 4).join(", ") + (dims.length > 4 ? " and " + (dims.length - 4) + " more" : "")]);
        var J = PORTAL.kpiHost && PORTAL.kpiHost.joinOn ? PORTAL.kpiHost.joinOn(d, b, (function () { try { return JSON.parse(document.getElementById("cb-data").textContent); } catch (e) { return null; } })()) : null;
        if (J) out.push(["Joined on", J.why ? J.why : J.label + ": " + count(J.found) + " of " + count(J.ids) + " in the chargeback lines"]);
        return out;
      } };
  });
})();
