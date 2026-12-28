// The one sheet of a data source, drawn (PORTAL.grid.sheet; steps DA4a2 to TE2d of the one table engine). The part of PORTAL.grid (templates/grid.js) that lays a sheet of
// PORTAL.cells: the same call, `PORTAL.grid(host, { mode: "read" | "edit", sheet, ... })`, in a file of its own because the first screen needs none of it: it is read after the
// shell, with the rule that makes the sheet (templates/sheetface.js), and a downloaded file carries neither. What it shares with the other drawings (a heading, a filter's
// list, an edge dragged, the rows in view) it asks of `PORTAL.grid.kit`, never a second one. Its look: templates/styles/gridedit.css.
(function () {
  "use strict";
  var P = window.PORTAL, K = P.grid.kit, list = K.list, h = K.h, rowsOf = K.rowsOf, edgeDrag = K.edgeDrag, dropOff = K.dropOff, dropMark = K.dropMark, headCell = K.headCell, headSet = K.headSet, filterList = K.filterList,
    low = K.low, field = K.field, TALL = K.TALL, PLUS = K.PLUS;
  // ---- edit mode, a handmade sheet (step DA4a2 of docs/plan-data.md, Part A, A7; the owner's requirements of docs/handoff-data.md, D-6):
  // PORTAL.grid(host, { mode: "edit", id, sheet, label, note, icon, flat, kinds(id), kindOf(label, words), count(n), said: { change(), select(), menu({ x, y }), line() } })      (`flat`: a file's rows, never merged; `kinds`: what the column of that number is, { is, what, icon } or null; `kindOf`: what a new one is; `made(sheet, c)`: the words of the formula that makes its column c, "" for none)
  //   -> { el, cells(), sheet(), chosen(), act(a | [a, ...], o), pick(how), undo(), redo(), can(), copy(), paste(), stand(),
//        ask(fn | null), lit([{ box, n }]), shows(r, c) }   (step DA4b: `ask` makes the next click or drag in the sheet answer `fn`
//        with its box and leaves the cell in hand; `lit` lights the cells a formula names, each in its colour 0 to 3)
  //   aim(a | null)      what a formula in hand reads and would give, before it is kept (step FV1; values as PORTAL.fcard's `aim` gives them: `use`, `skip`, `give`): the cells it reads
  //        lit, the rows it leaves out pale, its answers in their cells in the brand colour. Never written into the sheet; worked out for the rows in view alone
  //   notes({ row, col, say } | null), noteGo(r, number)   (step VS1b, for an earlier version) what was changed since the version before it, marked in the rows in view and said on hover; one of them led to
  //   choose(r, c), marks(fn | null, box), became(sheet)   (step TE2f, for PORTAL.findbar, which `said.find(replace)` asks for: a cell chosen
  //        with the keys left where they are; the cells found, marked in the rows in view; a sheet several acts made, one step of Undo)
  // The same table of typed cells (`input[data-r][data-c]`, row 0 the headings, `#<id>-row`, `#<id>-col`, the note) over a sheet of
  // PORTAL.cells: every change is one of its acts (`act`), a formula is worked out by PORTAL.formula, Undo is one line of
  // PORTAL.history. Column letters and row numbers stand at the edges, the corner chooses all; a click, a drag and a shift-click
  // choose cells, a head chooses its column or row, a drag on a chosen head moves it, a head's edge sizes it (a double click fits
  // it); the square at the selection's corner fills; a right click, a head's small arrow and a long press on a head ask the place
  // for its menu (`said.menu`); the place hears what is chosen (`said.select`). Only the rows and the columns in view are elements.
  // (step TE2a) Chosen and moved as in the best spreadsheet program: one selection or a list of them (PORTAL.cells `select`, `box`: Ctrl or
  // Cmd adds one, Shift grows the last), drawn as a few frames over the sheet and never as a class on its cells; a click chooses, a double
  // click or F2 edits; a drag follows the pointer by where it is, so it scrolls on past the sheet's edge; a range is moved by its frame,
  // copied and cut with a moving one; the line `#<id>-tot` says what is chosen and adds it up, once a selection and never at a scroll.
  // (step TE2b) What a sheet wears is drawn as the same table's on a slide: PORTAL.cells says it of the line and the cell that come into view (`plan`, `draws`), the
  // colours are the slides' own on the app's own ground, light or dark; here it is only laid: `wear` a cell, `group` a group's row of subtotals, `mergeLay` a merged cell
  // (one box over what it covers, never a cell of the table), `grow` a row as high as its wrapped words, a first column that stays (`FZ`) with layers of its own.
  var DOWN = ["M6 9l6 6 6-6"], INCH = 96, CW = 96, ROWS = { compact: 28, normal: 34, tall: 44 }, NUMS = 46, FITS = 4, FIT_ROWS = 1000, FIT_RUN = 20000;
  var NOFIT = { colour: 1, look: 1, size: 1, border: 1, cv: 1, dv: 1, hide: 1, show: 1, filter: 1, set: 1 };      // acts that change no column's words
  // (step OE1) A sheet that takes looks alone (PORTAL.cells `looks`) is typed in nowhere (`SHUT`): a key, a paste, a fill says why and the ways out (`desc.why`, `desc.out`); a cell
  // pressed chooses its column (`OFCOL`: so chosen, until a range is drawn from it), since a look goes on whole columns there; its acts are every other sheet's
  var ONCOL = "Here a look goes on the whole column: a newer file keeps it by its column, and could not keep that of one cell.";
  // whether the reader's last press was a key (step XH1, `keysBack`)
  var KEYED = false; document.addEventListener("keydown", function () { KEYED = true; }, true); document.addEventListener("pointerdown", function () { KEYED = false; }, true);
  var TOLD = 0;      // what a sheet that is read said over the bar of a phone: it goes as its Edit opens (point F236)
  function sheetEdit(host, desc) {
    if (TOLD && desc.mode !== "read") { P.said.hush(TOLD); TOLD = 0; }
    var X = P.cells, F = P.formula, id = desc.id, said = desc.said || {}, READ = desc.mode === "read", S0 = X.sheet(desc.sheet), s = S0, LOOKS = !READ && !!X.looks(S0), SHUT = READ || LOOKS, OFCOL = false, PLAIN = !!desc.plain, LINE = P.history.make({ change: function () { if (said.line) said.line(); }, back: function () { commit(); back(LINE.undo(now)); } });
    var sel = X.select(s, null, { cell: [X.rows(s) > 1 ? 1 : 0, 0] }), cur = sel.a.slice(), typing = false, was0 = null, dirty = false, quiet = false, HS = null, CX = null, win = [0, 0], drag = null, fillTo = null, tick = 0, press = 0, asking = null, askBox = null, lits = [], FIT = null, PEND = [], FIT_OF = typeof WeakMap === "function" ? new WeakMap() : null;
    var note = h("small", { cls: "gd-note", role: "status", text: desc.note }), top = h("thead"), body = h("tbody"), ft = h("tfoot"), tbl = h("table", { cls: "gd-et", "aria-label": desc.label }, [top, body, ft]);
    // (step TE2d) read: the same drawing with nothing to type in. `st` the reader's own order (a search, a filter a column, a sort, the rows a place names; a column by its number),
    // `ORD` the rows it lets through (null: every row in its place) and then `s` those rows as a sheet (`PORTAL.cells.picked`), `S0` the sheet itself; `CALM`: the cell in hand wears no
    // frame until the reader chooses; `HOLD` how many columns stay at the left; `RH` how high a row is (Compact, Normal, Tall)
    var st = { q: "", key: -1, dir: 1, filters: {}, only: null }, ORD = null, DOC = null, VIS = null, MEMO = {}, CALM = READ, HOLD = desc.hold | 0, RH0 = ROWS[desc.rows] || ROWS.normal, RH = RH0, FOOT = null, FOOTN = 0, FOOT1 = false;
    // what lies over the sheet (step TE2a): under the cell in hand what is chosen is tinted, over it stand the frames; the row of headings, which
    // stays while the rest scrolls, has the two of its own
    // (step TE2b) the same three of each part of the sheet: its rows, the row of headings, and both of them where the first column stays: the merged cells, the low layer, the high one
    var layer = function (cls, m) { return h("div", { cls: cls, "aria-hidden": m ? null : "true" }); }, LAY = { body: [layer("gd-lm gd-et", 1), layer("gd-la"), layer("gd-lb")], head: [layer("gd-lh gd-lhm gd-et", 1), layer("gd-lh"), layer("gd-lh gd-lhb")], bodyL: [layer("gd-lc gd-lcm gd-et", 1), layer("gd-lc"), layer("gd-lc gd-lcb")], headL: [layer("gd-lh gd-ld gd-ldm gd-et", 1), layer("gd-lh gd-ld"), layer("gd-lh gd-ld gd-ldb")] }, LA = LAY.body[1], LB = LAY.body[2], OVER = {};
    var NW = NUMS, TIE = null, LANE = window.matchMedia && window.matchMedia("(pointer:coarse)").matches ? 30 : 18;      // (step GR1) the room of the numbers, with that of the groups by hand; those groups as they are drawn
    var LN = null, TBL = false, NEED = [], SUMR = -1, DV = {}, HID = {}, SC = [], FZ = -1, MH = new Map(), MG = {}, DYE = null, NEW = 0, HH = 0, OWE = [], OWT = 0, SOON = 20000;      // how the sheet is drawn (`ready`)
    var tot = h("div", { cls: "gd-tot", id: id + "-tot" }), hear = h("span", { cls: "gd-hear", role: "status" });
    var SO = new WeakMap(), FLT = { key: "", t: 0 }, HR = 33;      // (step TE2c) the column a sheet's rows were last put in order by, with the sheet; the line of its filters; how high its headings are (`lay`)
    var MOVED = false, trail = null, finger = false, creepT = 0, CLIP = null, TOT = { t: 0, n: 0, key: "" }, hearT = 0, VER = new WeakMap(), FOUND = null, FOUNDIN = null, NOTE = null, AIM = null, AIMED = new Map(), MAC = typeof navigator !== "undefined" && /Mac|iP(hone|ad|od)/.test(navigator.platform || "");
    var sc = h("div", { cls: "gd-esc" }, [LA].concat(LAY.head, LAY.bodyL, LAY.headL, tbl, LAY.body[0], LB));      // what stays while the sheet scrolls stands before the table, where it stays from; after it a merged heading stood under the last row (mended in step TE2c)
    function add(text, what) { var b = h("button", { type: "button", cls: "btn gd-add", id: id + "-" + what }, [desc.icon(PLUS), h("span", { text: text })]); if (LOOKS && what === "row") { b.setAttribute("aria-disabled", "true"); b.title = X.looks(S0); } else if (LOOKS) b.title = "Add a column worked out by a formula"; b.addEventListener("click", function () { var len = what === "col" ? X.cols(s) : X.rows(s), z = what === "col" ? -1 : X.footRow(s); if (LOOKS && what === "row") shutTo(); else if (act({ k: "insert", what: what, at: len })) { if (z > 0) len = z; /* over the total row, which stays the last */ stand(what === "col" ? (LOOKS ? 1 : 0) : len, what === "col" ? len : 0); told(); } }); return b; }
    var addR = add("Row", "row"), addC = add("Column", "col"), flt = h("div", { cls: "gd-flt", id: id + "-flt", hidden: "" }), none = h("p", { cls: "muted gd-nil", hidden: "" }), el = h("div", { cls: "gd-ed gd-sh" + (LOOKS ? " gd-lk" : "") + (READ ? " gd-kept" : ""), id: id }, [flt, h("div", { cls: "gd-box" }, [sc, none, tot]), h("div", { cls: "gd-efoot" }, READ ? [note] : [addR, addC, note]), hear]);
    if (READ) el.classList.add("gd-seen"); el.classList.toggle("gd-low", RH < 34);
    // where the scroll stands among all the rows, and a place it is led to: past the browser's tallest element the scroll is scaled (`rowsOf`), `off()` what is then between the two
    function Y() { return sc.scrollTop * W.k(); }
    function toY(v) { sc.scrollTop = W.k() > 1 ? v / W.k() : v; }
    function footH() { return ft.firstChild ? ft.offsetHeight : 0; }
    // the row a line of what is drawn is on the sheet itself, and its number at the left edge
    function srcRow(r) { return ORD && r ? ORD[r - 1] : r; }
    // (step OE1) where looks are all a sheet takes, its heading's arrow is the reader's own order here as in the view: `DOC` the sheet itself, no row of it moved, `s` the same rows in the
    // order asked (`ORD`), and every look goes on both; what is kept, and a step taken back, are the sheet's
    function doc() { return DOC || s; }
    function numOf(r) { return srcRow(r) + 1; }
    function active() { var root = el.getRootNode ? el.getRootNode() : document, a = root.activeElement; return a && a.hasAttribute && a.hasAttribute("data-r") && sc.contains(a) ? a : null; }
    function rc(inp) { return [+inp.getAttribute("data-r"), +inp.getAttribute("data-c")]; }
    function holder(inp) { return inp.closest("td,.gd-mi"); }      // the cell a field stands in: a heading's stands beside its icon and its buttons
    function cell(r, c) { return sc.querySelector('[data-r="' + r + '"][data-c="' + c + '"]'); }
    // a column's width: its own (`cw`) where the reader sized it, else as wide as its heading and its cells need by the head's
    // fitting rule (`PORTAL.cells.wide`), never under the default nor past FITS inches; nothing is kept for it (step DA4b2)
    function cwPx(c) { if (HID[c]) return 0; var w = X.width(s, c); return w > 0 ? Math.max(36, Math.round(w * INCH)) : Math.max(CW, Math.round(Math.min(FITS, X.wide(FIT ? FIT.n[c] || 0 : 0)) * INCH), Math.min(FITS * INCH, headPx(FIT ? FIT.h[c] || 0 : 0))); }
    function headPx(letters) { return Math.round(X.wide(letters) * INCH) + 24 + 2 * (HR - 1); }      // a heading's name with its icon before it and its two buttons after it
    // the letters each column needs (what its cells show, the heading too), worked out once as the sheet is shown and then only for
    // the columns an act changed and those holding a formula (whose results may follow any cell), once a sheet, as it is laid out
    // (`lay`); a column measured is counted (`sheetFit`); a sheet laid before (Undo, Redo) keeps what was worked out for it
    function measure(c, again) {
      // (step DA4a3: of a long sheet its heading and its first FIT_ROWS rows are read, so a sheet of 250,000 rows opens at once; the
      // head's double click fits a column to all of its rows)
      if (P.ledger) P.ledger.did("sheetFit"); var m = 0, n = Math.min(X.rows(s), FIT_ROWS), L;
      var nf = X.holds(s, "nf", { c: c }); FIT.h[c] = (nf ? X.tells(s, 0, c).t : val(0, c)).length; FIT.k[c] = again ? null : undefined; for (var r = 1; r < n; r++) { L = (nf ? X.tells(s, r, c).t : val(r, c)).length; if (L > m) m = L; }
      FIT.n[c] = m; FIT.f[c] = X.has(s, c) || (FIT.ov && FIT.ov[c]) ? 1 : 0;
    }
    function fitOps(a, was) {      // what an act changed, for the widths: columns to measure again, or the columns found again
      var k = a && a.k, col = a && a.what === "col";
      if (k === "put") return { cols: [a.at && +a.at[1]] };
      var ends = function (b) { b = b || {}; var x = +b.c0, y = b.c1 == null ? x : +b.c1; return [Math.min(x, y), Math.max(x, y)]; };
      if (k === "edit") { var e = ends(a.box); return { from: e[0], to: e[1] }; }
      if (k === "fill") { var f = ends(a.from), t = ends(a.to); return { from: Math.min(f[0], t[0]), to: Math.max(f[1], t[1]) }; }
      if (k === "carry") { var g1 = ends(a.from), g2 = ends(a.to); return { from: Math.min(g1[0], g2[0]), to: Math.max(g1[1], g2[1]) }; }
      if (k === "paste") return { from: a.at ? +a.at[1] : 0, to: Infinity };
      if (NOFIT[k] || (!col && (k === "insert" || k === "move"))) return {};
      if (k === "replace" && a.cells) return { cols: a.cells.map(function (p) { return p[1]; }) };
      if (col && (k === "insert" || k === "delete" || k === "move")) return { remap: was };      // the columns found again by their own numbers (`PORTAL.cells.colId`)
      return { all: true };
    }
    function fitted() {
      var m = X.cols(s), kept = FIT_OF && FIT_OF.get(s), ops = PEND, c, i; PEND = [];
      if (kept) { FIT = kept; return; }
      var all = !FIT || ops.some(function (o) { return o.all || (o.from != null && !isFinite(o.from)) || (o.cols && !o.cols.every(isFinite)); }), was = FIT, redo = {};
      FIT = { n: [], f: [], h: [], k: [], ov: {} }; X.lying(s, [0, Math.min(X.rows(s), FIT_ROWS) - 1]).forEach(function (q) { for (var y = q[1]; y < q[1] + q[3]; y++) FIT.ov[y] = 1; });      // (step FN2) a column an answer lies in follows other cells as one of formulas does: its width and its kind
      if (!all) {
        var at = was.n.map(function (v, j) { return j; });                      // at[c]: the column it was before the acts
        ops.forEach(function (o) {
          if (o.cols) o.cols.forEach(function (x) { redo[x] = 1; });
          if (o.from != null) for (i = o.from; i <= Math.min(o.to, m - 1); i++) redo[i] = 1;
          if (o.remap) { var by = new Map(), q, m0 = X.cols(o.remap); for (q = 0; q < m0; q++) by.set(X.colId(o.remap, q), at[q]); at = []; for (q = 0; q < m; q++) at.push(by.has(X.colId(s, q)) ? by.get(X.colId(s, q)) : -1); }
        });
        for (c = 0; c < m; c++) { var j = c < at.length ? at[c] : -1; if (j == null || j < 0 || j >= was.n.length || redo[c] || was.f[j] || FIT.ov[c]) redo[c] = 1; else { FIT.n[c] = was.n[j]; FIT.f[c] = was.f[j]; FIT.h[c] = was.h[j]; FIT.k[c] = was.k[j]; } }
      }
      for (c = 0; c < m; c++) if (all || redo[c]) measure(c, !!was);
      if (FIT_OF) FIT_OF.set(s, FIT);
    }
    function rhPx(r) { var v = X.height(s, r); return v > 0 ? Math.max(22, Math.round(v * INCH)) : MH.get(r) || (r ? RH : HR); }
    function val(r, c) { return X.reads(s, r, c); }                                                       // what a cell shows: a formula its result, worked out when it is asked (step DA4a3)
    function raw(r, c) { var d = doc(), q = DOC ? srcRow(r) : r, t = X.raw(d, q, c), y = t ? null : X.lies(d, q, c); return y ? y.t : t; }      // what is typed in it; a cell another one's formula fills shows what it shows (step FN2)
    // where each row and each column begins: once after a change of the sheet (a formula is worked out when its cell is drawn)
    // where a row under the headings begins (`at`: 0 the first of them): the one height times its place, and the difference of
    // every row above it whose height was set (the heights that were set, summed once a sheet: never a list a row)
    // (step TE2b) `at` is a line of the sheet as it is drawn: a row where every row shows in its place; else `LN` says which row or group each line is, and `yOf` where a row begins
    function topOf(at) { var a = HS.r, lo = 0, hi = a.length, mid; while (lo < hi) { mid = (lo + hi) >> 1; if (a[mid] <= at) lo = mid + 1; else hi = mid; } return at * RH + (lo ? HS.sum[lo - 1] : 0); }
    function lay() {
      var m = X.cols(s), i;
      dirty = false; HR = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--ctl-h")) || 32) + 1;      // as high as the view's heading: a control and its line (a finger's reach by touch)
      RH = X.height(s, 1) && !X.heights(s).some(function (q) { return q[0] === 1; }) ? Math.max(22, Math.round(X.height(s, 1) * INCH)) : RH0;      // one height of every row, where a look says it (step OE1)
      ready(); fitted(); stack();
      CX = [0]; for (i = 0; i < m; i++) CX.push(CX[i] + cwPx(i));
    }
    function yOf(r) { return topOf(LN.at(r)); }
    function endOf(r) { var at = LN.at(r); return topOf(LN.has(r) ? at + 1 : at); }
    // the heights that differ, by line: those that were set, and those a row's wrapped words took when it was in view
    function stack() {
      var n = X.rows(s), l = [], sum = 0, put = function (r, px) { if (r > 0 && r < n && LN.has(r)) l.push([LN.at(r), px]); };
      X.heights(s).forEach(function (q) { put(q[0], Math.max(22, Math.round(q[1] * INCH))); }); MH.forEach(function (px, r) { if (!X.height(s, r)) put(r, px); });
      if (MH.size) l.sort(function (a, b) { return a[0] - b[0]; }); HS = { r: [], sum: [] }; l.forEach(function (q) { HS.r.push(q[0] + 1); HS.sum.push(sum += q[1] - RH); }); el.style.setProperty("--gd-hh", rhPx(0) - 1 + "px");      // (since step TE3b here, so the headings' cells follow their row as it grows and as it is one line again)
    }
    // what the sheet needs drawn beyond its words, once a change of it: its lines, whether it is dressed as a table, the columns whose cells wear or mean something, those hidden, the one that stays
    function ready() {
      var V = X.values(s), m = X.cols(s), p = X.plan(s), k0 = p ? (p.row[0] === 0 ? 0 : p.row[1] === 0 ? 1 : Infinity) : 0, by = {}, all, c;
      LN = p ? { p: p, n: p.n - (k0 < Infinity ? 1 : 0), line: function (i) { return i < k0 ? i : i + 1; }, row: function (i) { var l = i < k0 ? i : i + 1; return p.row[l] < 0 ? p.sub[l] : p.row[l]; }, at: function (r) { var l = p.at(r); return l > k0 ? l - 1 : l; }, has: function (r) { return !r || p.has(r); } }
        : { p: null, n: X.rows(s) - 1, line: function (i) { return i + 1; }, row: function (i) { return i + 1; }, at: function (r) { return r - 1; }, has: function () { return true; } };
      TBL = X.asTable(s); all = TBL || X.holds(s, "bd") || X.merges(s).length > 0; DV = {}; (V.dv || []).forEach(function (r) { DV[r.c] = r; }); (V.cv || []).forEach(function (r) { by[r.c] = 1; });
      SUMR = X.sumRow(s); for (NEED = [], c = 0; c < m; c++) NEED.push(!!(all || by[c] || DV[c] || ["f", "nf", "runs", "r"].some(function (k) { return X.holds(s, k, { c: c }); })));
      OWE = []; SC = X.columns(s); HID = {}; if (SC.length < m) { for (c = 0; c < m; c++) HID[c] = 1; SC.forEach(function (c) { delete HID[c]; }); } c = Math.min(Math.max(HOLD, V.fzc ? 1 : 0), SC.length - 1); FZ = c > 0 ? SC[c - 1] : -1;
      tieReady(); FLT.on = !!X.runs(s); el.classList.toggle("gd-table", TBL); el.classList.toggle("gd-fz", FZ >= 0);
    }
    // ---- groups made by hand (step GR1): a fine line beside the numbers (over the letters) along a group's lines, a lane a depth, and at its end, on the line after it, the sign that puts them away
    // or brings them back; where no line follows it stands on the line before. 1, 2, 3 at the corner put a whole level away. The room is there only where a group is. What stands at a line is looked
    // up for that line alone
    function tieReady() {
      var T = X.ties(s), side = function (l, deep) {      // (as many lanes as groups stand deep: the last of the levels stands over the numbers, or the letters)
        var by = [], ends = [], shut = []; l.forEach(function (q) { while (shut.length && shut[shut.length - 1][1] < q[0]) shut.pop(); if (shut.length) return; (by[q[3] - 1] || (by[q[3] - 1] = [])).push(q); ends.push(q); if (q[2]) shut.push(q); }); return { by: by, ends: ends.sort(function (a, b) { return a[1] - b[1]; }), deep: deep, n: deep }; };
      if (!TIE || TIE.of !== T) TIE = { of: T, row: side(T.r, T.deep[0]), col: side(T.c, T.deep[1]) }; NW = NUMS + TIE.row.n * LANE; el.style.setProperty("--gd-nw", NW + "px"); el.style.setProperty("--gd-tw", TIE.row.n * LANE + "px"); el.style.setProperty("--gd-th", TIE.col.n * LANE + "px"); el.style.setProperty("--gd-tl", LANE + "px");
    }
    function tieNext(col, i, d) { var k, r; if (col) { k = SC.indexOf(i) + d; return k < 0 ? -1 : k >= SC.length ? Infinity : SC[k]; } k = (i ? LN.at(i) : -1) + d; if (k === -1) return i ? 0 : -1; if (k < -1) return -1; if (k >= LN.n) return Infinity; r = LN.row(k); return typeof r === "number" ? r : i; }
    function tiesHere(th, col, i) {
      var S = TIE[col ? "col" : "row"], prev, next, from = function (l, v, k) { var lo = 0, hi = l.length, m; while (lo < hi) { m = (lo + hi) >> 1; if (l[m][k] < v) lo = m + 1; else hi = m; } return lo; }; if (!S.n) return th; prev = tieNext(col, i, -1); next = tieNext(col, i, 1);
      S.by.forEach(function (l, d) { var q = l[from(l, i, 1)]; if (q && q[0] <= i && (!q[2] || col)) { var e = h("i", { cls: "gd-tie" + (prev < q[0] ? " gd-tie0" : ""), "aria-hidden": "true" }); e.style[col ? "top" : "left"] = d * LANE + "px"; th.appendChild(e); } });
      var over1 = {}, under = {}, k; for (k = from(S.ends, prev, 1); k < S.ends.length && S.ends[k][1] < i; k++) (over1[S.ends[k][3]] || (over1[S.ends[k][3]] = [])).push(S.ends[k]);
      for (k = S.ends.length - 1; k >= 0 && S.ends[k][1] >= tieLast(col); k--) if (S.ends[k][0] > i && next >= S.ends[k][0]) (under[S.ends[k][3]] || (under[S.ends[k][3]] = [])).push(S.ends[k]);
      [over1, under].forEach(function (o, z) { Object.keys(o).forEach(function (d) { th.appendChild(tieSign(col, o[d], d - 1, z ? (over1[d] ? 2 : 0) : under[d] ? 1 : 0)); }); }); return th;
    }
    function tieT(t) { var L = P.shell && P.shell.lang; return L && L.t ? L.t(t) : t; }
    function tieLast(col) { if (col) return SC[SC.length - 1]; for (var k = LN.n - 1; k >= 0; k--) if (typeof LN.row(k) === "number") return LN.row(k); return 0; }      // the last line that shows
    function tieSign(col, l, d, half) {
      var shut1 = !!l[0][2], q = l[0], z = l[l.length - 1][1], nm = col ? [F.colAZ(q[0]), F.colAZ(z)] : [numOf(q[0]), numOf(z)], what = tieT(shut1 ? (col ? "Open columns" : "Open rows") : col ? "Fold columns" : "Fold rows") + " " + (z > q[0] ? nm.join("\u2013") : nm[0]);
      var b = h("button", { type: "button", cls: "gd-tieb" + (half ? " gd-tie" + half : ""), tabindex: "-1", "data-tie": (col ? "col" : "row") + ":" + l.map(function (q) { return q[0] + "-" + q[1]; }).join(","), title: what, "aria-label": what, "aria-expanded": String(!shut1) }, [h("span", {}, [desc.icon(shut1 ? ["M6 12h12", "M12 6v12"] : ["M6 12h12"])])]); b.style[col ? "top" : "left"] = d * LANE + "px"; return b;
    }
    function tieLevels(corner) {
      ["row", "col"].forEach(function (what) { for (var N = TIE[what].n ? TIE[what].n + 1 : 0, i = 1; i <= N; i++) { var col = what === "col", words = tieT(i === N ? (col ? "Open every group of columns" : "Open every group of rows") : i === 1 ? (col ? "Fold every group of columns" : "Fold every group of rows") : col ? "Fold the columns from depth" : "Fold the rows from depth") + (i > 1 && i < N ? " " + i : ""), b = h("button", { type: "button", cls: "gd-lv gd-lv-" + what + (i === N ? " gd-lvz" : ""), tabindex: "-1", "data-lv": what + ":" + i, title: words, "aria-label": words, text: String(i) }); b.style[what === "col" ? "top" : "left"] = (i - 1) * LANE + "px"; corner.appendChild(b); } }); return corner;
    }
    // a fold is a look: in the view it is done at once and handed on to be kept, while the cells are typed in it is a step of Undo
    function tieDo(l, hold) { if (READ) { var to = l.reduce(function (z, a) { return X.act(z, a); }, S0); if (to === S0) return; S0 = to; s = ORD ? X.picked(S0, ORD) : S0; if (FIT_OF) FIT_OF.set(s, FIT); lay(); fixed(); redraw(true); if (hold) hold(); if (said.folded) said.folded(S0); return; } act(l, { still: true }); if (hold) hold(); told(); }
    // the sheet stays still under a sign that is pressed (step GR1): after the fold the line its sign stands on is where it was, whatever cell is in hand and however long the group; `at`: the group
    function held(y, find, at) {
      return function () {
        var z = X.rows(s) - 1, r = at[1] + 1; while (r <= z && !LN.has(r)) r++; if (r > z) for (r = at[0] - 1; r > 0 && !LN.has(r); r--); if (r > 0) { var v = sc.getBoundingClientRect().top + sc.clientTop + headH(); toY(Math.max(0, yOf(r) - (y - v))); } redraw(true); paintSel();
        var e = find(), d = e ? e[0].getBoundingClientRect().top - y : 0; if (e && Math.abs(d) >= 1) { sc.scrollTop += d; redraw(true); }
      };
    }
    function tiePress(t) {
      var b = t.closest(".gd-tieb"), v = t.closest(".gd-lv"), q; if (!b && !v) return false; leave(); commit();
      if (v) { q = v.getAttribute("data-lv").split(":"); tieDo([{ k: "fold", what: q[0], level: +q[1] }]); return true; }
      q = b.getAttribute("data-tie").split(":"); var shut1 = b.getAttribute("aria-expanded") === "true" ? 1 : 0, l = q[1].split(",").map(function (x) { return { k: "fold", what: q[0], at: x.split("-").map(Number), shut: shut1 }; }), why = l.map(function (a) { return X.why(s, a); }).filter(Boolean)[0]; if (why) { once(why); return true; }
      tieDo(l, q[0] === "row" ? held(b.getBoundingClientRect().top, function () { var e = el.querySelector('[data-tie="' + q.join(":") + '"]'); return e ? [e, 0] : null; }, l[0].at) : null); return true;
    }
    // a cell in a folded line asked for (what is found, a formula's cell): its groups are opened first, and it is said
    function tieShow(r, c) { var l = X.unfolds(s, r, c); if (!l.length) return; tieDo(l); note.textContent = l.length > 1 ? "The groups it stands in were opened." : "The group it stands in was opened."; }
    // a cell that needs its whole column read (a colour by value, a total, a subtotal) shows its words first where that is much to read; the columns are then read a run of
    // cells at a time, the page given its turn, and each drawn again once it is known
    function owes(c) { if (OWE[c] === undefined) { OWE[c] = X.owed(s, c, LN.p) > SOON; if (OWE[c] && !OWT) OWT = setTimeout(know, 0); } return OWE[c]; }
    function know() {
      OWT = 0; if (!el.isConnected) return; var c = OWE.indexOf(true), t0 = Date.now(), ok = false; if (c < 0) return;
      while (!ok && Date.now() - t0 < 12) { if (P.ledger) P.ledger.did("sheetFacts"); ok = X.warm(s, c, LN.p, SOON); }      // `sheetFacts`: a run of a column's values read for its facts, counted
      if (ok) { OWE[c] = false; Array.prototype.forEach.call(sc.querySelectorAll('[data-r][data-c="' + c + '"]'), function (i) { dress(i); }); if (X.values(s).total) Array.prototype.forEach.call(sc.querySelectorAll('[data-r="' + (X.rows(s) - 1) + '"]'), function (i) { dress(i); }); regroup(); if (grow()) { grow(); mergeLay(); paintSel(); } }
      if (OWE.indexOf(true) >= 0) OWT = setTimeout(know, 0);
    }
    function regroup() { Array.prototype.forEach.call(body.querySelectorAll("tr.gd-grp"), function (tr) { var i = +tr.getAttribute("data-at"), g = LN.row(i); if (g && typeof g !== "number") body.replaceChild(group(g, i), tr); }); }
    // the slides' own colours, and the app's own ground they stand on here: light or dark, as the app is
    function dye() { if (!DYE) { var C = P.canvas, F0 = C.tileFace(), f = ((P.theme || {}).faces || {})[F0.dark ? "dark" : "light"] || {}; DYE = { P: C.palette(), dark: F0.dark, ground: C.hex(f.panel) || F0.ground }; } return DYE; }
    // the columns in view and a few around them (every column of a sheet of forty at most)
    function colsWin() {
      var m = X.cols(s), left = sc.scrollLeft - NW, w = sc.clientWidth || 1200, a = 0, b;
      if (m <= 40) return [0, m];
      while (a < m && CX[a + 1] <= left) a++; b = a; while (b < m && CX[b] < left + w) b++;
      return [Math.max(0, a - 4), Math.min(m, b + 4)];
    }
    // what is wrong with a formula and what to press, one after the other, in the language in use (D70; the words are PORTAL.formula's `why` and `how.mend`, as the panel says them)
    function amiss(e) { var t = P.shell && P.shell.lang && P.shell.lang.t || String, m = F.how ? F.how.mend(e) : ""; return t(F.why(e)) + (m ? " " + t(m) : ""); }
    // a cell as it stands: what it shows (what is typed in it while it is in hand), its colour, its weight, where its words stand
    function dress(inp, left) {
      var p = rc(inp), box = holder(inp); if (!(p[0] < X.rows(s) && p[1] < X.cols(s))) return;
      var er = ORD ? X.result(DOC || S0, srcRow(p[0]), p[1]) : X.result(s, p[0], p[1]), why = er && er.aw ? F.whyAway(er.aw) : er && er.v && er.v.e && er.v.why && F.whyAway(er.v.why) ? F.whyAway(er.v.why) : er && er.v && er.v.e && F.why ? amiss(er.v) : ""; box.classList.toggle("gd-aw", !!(er && er.aw));
      if (!why && F.whyKept) { var kc = ORD ? X.cell(DOC || S0, srcRow(p[0]), p[1]) : X.cell(s, p[0], p[1]); if (kc.ff && typeof kc.fm === "string") why = desc.kept ? desc.kept(X.colId(s, p[1]), kc.fm) : F.whyKept(kc.fm); }      // a formula the file worked out and the app does not: its figure is the file's, and its hover says so (step MS1b; `desc.kept(the column's own name in the sheet, the formula)`: the place's own words, with what it knows of the column and of what was changed)
      if (!why && X.otherwise) why = X.otherwise(DOC || S0, ORD ? srcRow(p[0]) : p[0], p[1]);      // (step FM2) what the file says where the app's own answer is another
      if (!why && p[0] && p[0] === X.footRow(s)) { var n1 = showing(); if (n1[0] < n1[1]) why = (desc.count || String)(n1[0]) + " of " + (desc.count || String)(n1[1]) + (n1[1] === 1 ? " row" : " rows"); }      // the total row adds up the rows that show, and says how many they are (step OE1)
      if (!why && NOTE) { why = NOTE.say(srcRow(p[0]), X.colId(s, p[1])); if (why) asSaid(inp, why); }
      // a cell whose formula names a web address (HYPERLINK, step FN3): its words are underlined; a press opens it where the sheet is read, with Ctrl where it is changed
      var web = (er && er.web) || ""; box.classList.toggle("gd-web", !!web); if (web && !why) why = READ ? web : (P.shell && P.shell.lang && P.shell.lang.t || String)("Press with Ctrl to open") + " " + web;
      if (inp.title !== why) inp.title = why;      // a formula that cannot be worked out says why, in an order of the reader's own too
      var held = !left && !SHUT && inp === active() && WORN !== p.join(); if (left && inp.tagName === "TEXTAREA") inp = asLine(inp); var need = NEED[p[1]] || p[0] === SUMR, t0 = need ? "" : val(p[0], p[1]) || (er && er.aw === "rules" ? "\u2026" : ""); if (need || t0.indexOf("\n") >= 0) { wear(box, inp, p[0], p[1], held); return; }
      if (box._w) { box.style.cssText = box._at || ""; inp.removeAttribute("style"); if (box._v) box._v.remove(); box._w = box._v = null; box.classList.remove("gd-raw", "gd-no", "gd-tl", "gd-ink"); }
      if (!held) inp.value = t0; else if (!typing) { inp.value = raw(p[0], p[1]); inp.select(); }
      box.classList.toggle("gd-nr", !!p[0] && figured(p[1], inp.value));
    }
    // (step TE2c) in a column of figures a cell that reads as a figure stands at the right, under its heading, as in the page's view, with a style as without (step TE3); a table brought
    // from a slide keeps its own (its cells say which are figures), and where the words stand by hand wins
    function figured(c, t, nf) { return fig(kindAt(c)) && !(TBL && X.holds(s, "r", { c: c })) && !!X.rules.tfig({ t: t, nf: nf }); }
    // the total row says what it is in its first cell that is empty and adds nothing up: a hint, never kept (step TE3); -1: none, or not known yet (a column still being read)
    function totalAt() { for (var i = 0, n = X.rows(s) - 1; i < SC.length; i++) { if (owes(SC[i])) return -1; if (!/\S/.test(raw(n, SC[i])) && !X.tells(s, n, SC[i], { rows: LN.p ? LN.p.rows : undefined }).total) return SC[i]; } return -1; }
    var SVG = "http://www.w3.org/2000/svg";
    function draw1(tag, at, into) { var e = document.createElementNS(SVG, tag), k; for (k in at) e.setAttribute(k, at[k]); if (into) into.appendChild(e); return e; }
    function px(pt) { return pt * INCH / 72; }
    function face(e, f) { if (f.font) e.style.fontFamily = f.font + ", var(--font)"; }
    function said1(r, c, o) { var y = dye(), i = typeof r !== "number" ? o.i : r ? LN.at(r) : -1; if (P.ledger) P.ledger.did("sheetLook"); return X.draws(s, r, c, { P: y.P, ground: y.ground, dark: y.dark, plan: LN.p, hand: !TBL, heads: 1, late: owes(c), line: i < 0 ? (LN.p ? LN.p.at(0) : 0) : LN.line(i), up: i < 0 ? null : i ? LN.row(i - 1) : 0, down: i + 1 < LN.n ? LN.row(i + 1) : null }); }      // `sheetLook`: a cell's look asked, counted (the budget: a scroll asks the cells that come into view)
    // what a cell wears, laid on its box (a cell of the table, or a merged cell's): its ground, its lines (each once: the one under it and the one after it, the sheet's first ones too), its words'
    // look; words that a field cannot show as they are (wrapped, of several looks, a list, an arrow, a small line, a tick) stand in a view of their own over it, and give way to it while they are typed
    function wear(box, inp, r, c, held, D) {
      D = D || said1(r, c); var y = dye(), S = box.style, K = D.K, f = D.f, L = D.line, V = X.values(s), says = D.says, tick = says.tick != null, w = K.fill || K.fill2, bg = D.bg, v = null, i, b, B;
      box._w = 1; S.cssText = box._at || ""; if (w || TBL || box.className.indexOf("gd-mi") >= 0) S.background = !w ? y.ground : K.fill2 ? "linear-gradient(180deg," + bg[0] + "," + bg[1] + ")" : bg[0];
      if (K.bar) { b = X.mixed(K.bar.c, bg[0], K.bar.a); i = Math.round(K.bar.v * 1000) / 10; S.backgroundImage = "linear-gradient(90deg," + b + " 0," + b + " " + i + "%,transparent " + i + "%)" + (K.fill2 ? ",linear-gradient(180deg," + bg[0] + "," + bg[1] + ")" : ""); S.backgroundSize = "100% 62%" + (K.fill2 ? ",100% 100%" : ""); S.backgroundPosition = "0 50%"; S.backgroundRepeat = "no-repeat"; }
      [["b", "Bottom", 1], ["r", "Right", 1], ["t", "Top", r === 0], ["l", "Left", c === SC[0]]].forEach(function (q) { var e = L[q[0]]; if (q[2] && e) S["border" + q[1]] = Math.max(1, Math.round(px(e.w))) + "px " + (e.d === "dash" ? "dashed" : e.d === "dot" ? "dotted" : "solid") + " " + X.mixed(e.c, bg[0], e.a); });
      var one1 = D.runs && D.runs.map(function (x) { return x.t; }).join("") === says.t ? D.runs : null, turn = f.dir === "v90" || f.dir === "v270", ang = /45$/.test(f.dir), e, many = says.t.indexOf("\n") >= 0, tall = f.wrap || many || f.list || turn || ang || f.pt || f.lh || (K.spark && says.t) || (one1 && one1.some(function (x) { return x.sz; }));
      var right = r !== 0 && figured(c, typeof r === "number" ? X.shows(s, r, c) : says.t, typeof r === "number" ? X.cell(s, r, c).nf : 0), col = says.red ? X.inkOn(K, y.P.bad ? "bad" : "strong", y.P) : TBL || w || f.c ? K.ink : "", put = function (e) {
        var z = e.style; z.color = col; z.fontWeight = f.fw ? String(f.fw) : f.b != null ? (f.b ? "700" : "400") : TBL ? (K.bold ? "600" : "400") : ""; z.fontStyle = f.i ? "italic" : ""; z.textDecoration = [f.u ? "underline" : "", f.s ? "line-through" : ""].join(" ").trim(); face(e, f);
        if (f.pt) z.fontSize = px(f.pt) + "px"; if (f.lh) z.lineHeight = String(f.lh); if (f["case"]) z.textTransform = f["case"] === "upper" ? "uppercase" : "capitalize"; z.textAlign = f.al || (tick ? "center" : D.num || right ? "right" : ""); if (D.num || right) z.fontVariantNumeric = "tabular-nums";
        if (V.cpad) z.padding = V.cpad.map(function (q) { return q * INCH + "px"; }).join(" ");
        if (f.ind) { i = z.textAlign === "right" ? 1 : 3; z[i > 1 ? "paddingLeft" : "paddingRight"] = "calc(" + (V.cpad ? V.cpad[i] * INCH + "px" : "var(--sp-8)") + " + " + f.ind * 0.9 + "em)"; }      // its words stand in (step TE3b)
      };
      if (box._v) box._v.remove(); if (inp) { inp.removeAttribute("style"); put(inp); } if (box._hd) { box.classList.toggle("gd-ink", !!col); S.color = col; }      // a heading of a style's own: its icon and buttons in its words' colour
      if (!inp || one1 || (D.runs && D.runs[0]) || K.icon || K.spark || tick || says.total || says.how || tall || f.hl || f.an || says.lr || typeof r !== "number") {
        v = h("span", { cls: "gd-v", "aria-hidden": inp ? "true" : null }); b = v.appendChild(h("span", { cls: "gd-vi" + (f.wrap || many ? " gd-wr" : "") })); put(v); if (f.an) v.style.alignItems = f.an === "t" ? "flex-start" : f.an === "b" ? "flex-end" : ""; if (turn) { b.style.writingMode = f.dir === "v90" ? "vertical-rl" : "sideways-lr"; if (!b.style.writingMode) b.style.writingMode = "vertical-rl"; }
        words(b, D, one1 || [Object.assign({}, D.runs ? D.runs[0] : null, { t: says.t })], y); if (says.lr && !tick) P.canvas.laid(b, says.lr, "", !!K.icon); else if (ang) { P.canvas.laid(b, null, f.dir); v.style.overflow = "visible"; } if (says.how && !ang) { b.style.flexGrow = "1"; P.howmade.lay(b, says.how, f.al || (D.num || right ? "" : "left")); } e = inp && box._hd ? inp.parentNode : box; e.insertBefore(v, e.firstChild);
      }
      box._v = v; box.classList.toggle("gd-tl", !!(v && tall)); if (!inp) return;
      i = r === X.rows(s) - 1 && r > 0 && !!V.total && totalAt() === c; inp.placeholder = i ? "Total" : r || PLAIN ? "" : "Heading"; inp.classList.toggle("gd-hint", i);
      B = X.body(s); i = DV[c]; b = says.t.trim().toLowerCase(); box.classList.toggle("gd-no", !!i && i.k === "list" && r >= Math.max(1, B[0]) && r < B[1] && !!b && !i.v.some(function (q) { return q.trim().toLowerCase() === b; }));      // words that are none of the list's
      b = raw(r, c); box.classList.toggle("gd-raw", held && !tick && !!b && b !== says.t); if (!held) inp.value = inp.tagName === "TEXTAREA" ? says.t : X.flat(says.t); else if (!typing) { inp.value = b; inp.select(); }
      (box._tw || []).forEach(function (q) { wear(q, null, r, c, false, D); });
    }
    // the words of a view: their runs or a list's lines, an arrow or a dot before them, a small line or bars, a tick's box
    function words(b, D, runs, y) {
      var K = D.K, f = D.f, at = b, n = 0, hl = P.canvas.ink(f.hl, y.P), acc = P.canvas.ink("brand", y.P) || y.P.strong, e, z;
      if (D.says.tick != null) {
        z = D.says.tick; e = draw1("svg", { viewBox: "0 0 16 16", "class": "gd-tk" }, b); draw1("rect", { x: 1.5, y: 1.5, width: 13, height: 13, rx: 3, fill: z ? acc : "none", stroke: z ? acc : X.inkOn(K, "grey", y.P), "stroke-width": 1.4 }, e);
        if (z) draw1("path", { d: "M4.4 8.3l2.4 2.4 4.8-5.2", fill: "none", stroke: "#FFFFFF", "stroke-width": 1.9, "stroke-linecap": "round", "stroke-linejoin": "round" }, e); return;
      }
      if (K.icon) { e = draw1("svg", { viewBox: "0 0 12 12", "class": "gd-ic" }, b); if (K.icon.s === "dot") draw1("circle", { cx: 6, cy: 6, r: 4.2, fill: K.icon.c }, e); else draw1("path", { d: X.rules.signOf(K.icon.s), fill: K.icon.c, "fill-rule": "evenodd" }, e); if (K.icon.say) { e.setAttribute("role", "img"); e.setAttribute("aria-label", K.icon.say); } }
      var li = function () { if (f.list) at = b.appendChild(h("span", { cls: "gd-li", "data-n": f.list === "number" ? ++n + "." : "\u2022" })); }; if (runs.some(function (x) { return x.t; })) li();
      runs.forEach(function (x) { x.t.split("\n").forEach(function (t, k) {
        if (k) { if (f.list) li(); else at.appendChild(document.createTextNode("\n")); } if (!t) return; var g = at.appendChild(h("span", { text: t, translate: "no" })), q = g.style, m = P.canvas.ink(x.hl, y.P) || hl;
        if (x.b != null) q.fontWeight = x.b ? "700" : "400"; if (x.i) q.fontStyle = "italic"; if (x.u || x.s) q.textDecoration = [x.u ? "underline" : "", x.s ? "line-through" : ""].join(" ").trim(); if (x.sup || x.sub) { q.verticalAlign = x.sup ? "super" : "sub"; q.fontSize = ".7em"; }
        if (x.w) q.fontWeight = String(x.w); if (x.cs) q.textTransform = { upper: "uppercase", title: "capitalize" }[x.cs] || "none"; if (x.c) q.color = X.inkOn(K, x.c, y.P); if (m) q.background = m; face(g, { font: x.f }); if (x.sz) q.fontSize = px(x.sz) + "px";
      }); });
      if (K.spark) {
        e = draw1("svg", { viewBox: "0 0 100 24", preserveAspectRatio: "none", "class": "gd-sk" }, b); z = K.spark.v; var one2 = 100 / z.length, z0 = 22 - K.spark.z * 20;
        if (K.spark.s === "bar") z.forEach(function (q, k) { var y1 = 22 - q * 20; draw1("rect", { x: k * one2 + one2 * 0.14, width: one2 * 0.72, y: Math.min(y1, z0), height: Math.max(0.6, Math.abs(z0 - y1)), fill: K.spark.c }, e); });
        else draw1("polyline", { points: z.map(function (q, k) { return (z.length > 1 ? k * 100 / (z.length - 1) : 50) + "," + (22 - q * 20); }).join(" "), fill: "none", stroke: K.spark.c, "stroke-width": 1.6, "stroke-linejoin": "round", "stroke-linecap": "round", "vector-effect": "non-scaling-stroke" }, e);
      }
    }
    function cell1(r, c) { var i = field(r, c, 32767); if (PLAIN && !r) i.placeholder = ""; if (SHUT) i.readOnly = true; if (X.isOwn(s, c)) i.classList.add("gd-own"); return i; }      // (step TE2d) read, the very field with nothing to type in; what is worked out is quieter
    function mark(th, what, i) {
      if (READ && (what === "row" || !said.look)) return th; var name = what === "col" ? "column " + F.colAZ(i) : "row " + (i + 1);
      th.appendChild(h("button", { type: "button", cls: "gd-hm", tabindex: "-1", title: "More", "aria-label": "What can be done with " + name }, [desc.icon(DOWN)]));
      th.appendChild(h("i", { cls: "gd-rz", "aria-hidden": "true" }));
      return th;
    }
    function gap(k) { return h("td", { cls: "gd-gap", colspan: String(k), "aria-hidden": "true" }); }
    // a row of cells: row 0, the headings, stands in the head; its number at the left edge
    function line(r) {
      if (P.ledger) P.ledger.did("sheetRows");      // a row made an element, counted (the budget: only what shows is drawn)
      var tr = h("tr", { cls: r === 0 && !PLAIN ? "gd-eh" : "", "data-at": r ? String(LN.at(r)) : null }, [mark(h("th", { cls: "gd-rn", scope: "row", "data-row": String(r) }, [h("span", { text: String(numOf(r)) })]), "row", r)]); tiesHere(tr.firstChild, false, r); if (NOTE) noteHead(tr.firstChild, srcRow(r), null); tr.setAttribute("aria-rowindex", String(r ? LN.at(r) + 2 : 1));
      if (LN.p && r > 1 && LN.p.left(r - 1) && (!FLT.on || (X.values(s).hr || []).indexOf(r - 1) >= 0)) tr.firstChild.classList.add("gd-hid");      // rows hidden before it (those a filter leaves out are said by the numbers' colour)
      tr.style.height = rhPx(r) + "px"; NEW++;
      across(tr, r, function (td, c) { if (X.merged(s, r, c)) { td.className += " gd-un"; return; } var inp = cell1(r, c); if (r || PLAIN) td.appendChild(inp); else heading(td, inp, c); dress(inp, true); });      // `desc.plain` (step WB1): a workbook's sheet as it is, whose first row is a title and no row of headings: a cell as any other, with no icon, no order and no filter
      return tr;
    }
    // ---- the row of headings (step TE2c): each cell the one heading cell the page's view draws (`headCell`), its name the field it is typed in. What a column is: as the
    // place says by the column's own number (`desc.kinds`: the record's), a column that is new by the reader's own rule over its first rows (`desc.kindOf`), asked once
    // and again only when the column changed (`measure`); so is one of the record's whose words are no longer what they were (`desc.kinds(id, label)`: what they read as when the sheet was opened)
    var KD = { s: null, f: null, k: [] };      // read, a column is what it is until the sheet is another one: asked once a column, never a cell (step TE2d)
    function kindAt(c) { if (!READ) return kind0(c); if (KD.s !== s || KD.f !== desc.kinds) KD = { s: s, f: desc.kinds, k: [] }; return KD.k[c] || (KD.k[c] = kind0(c)); }
    function kind0(c) {
      var k = desc.kinds ? desc.kinds(X.colId(s, c)) : null, w = [], r, n, rd = desc.kindOf && X.readAs(s, c); if (rd === "text") return desc.kindOf(val(0, c), ["a"]); if (!desc.kindOf) return k || { is: "text" }; if (k && FIT.k[c] === undefined) return k; if (FIT.k[c]) return FIT.k[c];
      for (r = 1, n = Math.min(X.rows(s), FIT_ROWS); r < n; r++) w.push(rd ? rd(val(r, c)) : val(r, c)); if (P.ledger) P.ledger.did("sheetKind");      // `sheetKind`: a column's kind asked of its words, counted
      if (k && k.is === "dim") { var q = desc.kindOf(val(0, c), w); return (FIT.k[c] = q.is === "dim" || desc.kinds(X.colId(s, c), val(0, c)).is === q.is ? k : q); }      // words typed over with figures are figures, as Save reads them; digits that were a grouping before stay one
      if (k) { var l = w.filter(function (t) { return /\S/.test(t); }), R1 = X.rules; if (l.filter(k.is === "month" ? R1.monthKey : function (t) { return !!R1.tnum(t); }).length >= l.length * 0.9) return (FIT.k[c] = k); }
      return (FIT.k[c] = desc.kindOf(val(0, c), w));
    }
    // a column a formula makes (step FV2): the place says it in words (`desc.made(sheet, c)`, "" for none), asked once a column of a sheet; its sign stands in the slot of its kind's icon
    var MD = { s: null, k: [] }, FXI = ["M9 20c2 0 2.5-1.5 3-4l1.5-8c.5-2.5 1-4 3-4", "M8 11h7"];
    function madeAt(c) { var s1 = READ && S0 ? S0 : doc(); if (!desc.made) return ""; if (MD.s !== s1) MD = { s: s1, k: [] }; if (MD.k[c] == null) { MD.k[c] = desc.made(s1, c); if (P.ledger) P.ledger.did("sheetMade"); } return MD.k[c]; }
    function kindSaid(c) { var k = kindAt(c), m = madeAt(c); return m ? { is: k.is, what: m + (k.what ? ". " + P.shell.lang.t(k.what) : ""), icon: FXI, fx: true } : k; }
    function fig(k) { return k.is === "sum" || k.is === "avg" || k.is === "num"; }
    function flAt(c) { var V = X.values(s); return (V.fr && V.fl || []).filter(function (f) { return f.c === c; })[0] || null; }
    // how the rows stand by a column: 1, -1, or 0: only the column they were last put in order by says so, and only while they still stand so
    function dirOf(c) { var k = X.colId(s, c), l = lev(); for (var i = 0; i < l.length; i++) if (l[i][0] === k) return l[i][1]; return 0; }
    function levOf(c) { var k = X.colId(s, c), l = lev(); return l.length > 1 ? l.map(function (x) { return x[0]; }).indexOf(k) + 1 : 0; }      // which level it is, 0 where there is one alone
    function headName(c) { return val(0, c).trim() || "column " + F.colAZ(c); }
    // a column with nothing under its heading has no icon and none of the two buttons, but where its own filter is on
    function headState(c) { var on = !!st.filters[X.colId(s, c)] || (!READ && !!flAt(c)), none = X.bare(S0 && READ ? S0 : s, c) && !on; return { label: headName(c), bare: none, k: none ? {} : kindSaid(c), dir: dirOf(c), lv: levOf(c), on: on, open: FLT.c === X.colId(s, c), draw: desc.icon, tab: -1 }; }
    function heading(td, inp, c) {
      var o = headState(c); o.name = h("span", { cls: "gd-nm" }, [inp]); td._hd = headCell(o); td.classList.add("gd-he"); td.appendChild(td._hd.el); td.appendChild(bandOf(c)); headAs(td, o);
    }
    // a column's health in its heading (step DA5a): what the place says of it (`desc.band(number)` -> { t: "ok" | "found", text } or nothing): quiet where all holds, the house's amber where something was found
    function bandOf(c) {
      var b = desc.band ? desc.band(X.colId(s, c)) : null, e = h("span", { cls: "gd-b", "aria-hidden": b && b.text ? null : "true" });
      if (b && b.t) { e.setAttribute("data-t", b.t === "found" ? "found" : "ok"); if (b.text) { e.title = b.text; e.setAttribute("role", "img"); e.setAttribute("aria-label", b.text); } } return e;
    }
    function headAs(td, o) { headSet(td._hd, o); td.classList.toggle("num", fig(o.k)); if (td.tagName === "TD") { td.setAttribute("role", "columnheader"); td.setAttribute("aria-sort", o.dir ? (o.dir > 0 ? "ascending" : "descending") : "none"); } }
    function heads() { Array.prototype.forEach.call(sc.querySelectorAll(".gd-he"), function (td) { headAs(td, headState(rc(td.querySelector("[data-r]"))[1])); }); flLine(); }
    var SORTED = { text: ["Rows sorted, A to Z", "Rows sorted, Z to A"], num: ["Rows sorted, the smallest first", "Rows sorted, the largest first"], month: ["Rows sorted, the oldest first", "Rows sorted, the newest first"] };
    // the arrow: the rows put in order by the column, the smallest first, then the largest first: one act that moves whole rows
    // (`to`: that way whatever way it stands now, true the largest first: the panel's two tiles, step TE3)
    // The levels (step FL2, D35 and D36): first by, then by, then by. `lev()` how the rows stand: [[column's number, 1 | -1, "az" where a column with an order of one's own stands from A to Z all the same]]; a sheet that is
    // looked at keeps them in its state (`key`, `dir`, `how`, `then`), one that is typed in knows them of its last sort (`SO`), whose rows stand so until a word is changed (`plainer`)
    function lev() {
      if (SHUT) return st.key >= 0 ? [[st.key, st.dir, st.how || ""]].concat(st.then || []) : []; var m = SO.get(s); if (!m) return []; if (m.l) return m.l;
      for (var c = 0; c < X.cols(s) && X.colId(s, c) !== m.id; c++); return c < X.cols(s) && X.stood(s, c, m.down) ? [[m.id, m.down ? -1 : 1, ownAt(m.id) ? "az" : ""]] : [];
    }
    function plainer(by) { return by && by.l ? (/^c:/.test(by.l[0][2]) || (by.l[0][2] === "" && ownAt(by.l[0][0])) ? null : { id: by.l[0][0], down: by.l[0][1] < 0 }) : by; }
    function ownAt(cid) { return desc.mine ? desc.mine(cid) : null; }
    function levBy(l, d) { var at = {}, c; for (c = 0; c < X.cols(d); c++) at[X.colId(d, c)] = c; return l.filter(function (x) { return at[x[0]] !== undefined; }).map(function (x) { return { c: at[x[0]], down: x[1] < 0, top: /^c:/.test(x[2]) ? x[2].slice(2) : undefined, hand: x[2] ? null : ownAt(x[0]) }; }); }
    function sortedSaid(l) { if (!l.length) return ""; if (l.length > 1) return "Rows sorted by " + l.length + " columns"; for (var c = 0; c < X.cols(s) && X.colId(s, c) !== l[0][0]; c++); var up = l[0][1] > 0; if (/^c:/.test(l[0][2])) return up ? "Rows sorted, one colour on top" : "Rows sorted, one colour at the end"; if (!l[0][2] && ownAt(l[0][0])) return up ? "Rows sorted in your own order" : "Rows sorted in your own order, turned round"; return SORTED[fig(kindAt(c)) ? "num" : kindAt(c).is === "month" ? "month" : "text"][up ? 0 : 1]; }
    // the rows put in order by these levels, one act on a sheet that is typed in (whole rows move); none: the rows as they came, which there is Undo's
    var ASKED = null, J1 = JSON.stringify, MERGED1 = "Merged cells stand in the way. Press again to take them apart, each row with its word, and sort.";
    function sortAll(l) {
      var d = LOOKS ? doc() : s, by, no, a, was1; l = l.map(function (x) { return [x[0], x[1] < 0 ? -1 : 1, x[2] || ""]; }).filter(function (x, i) { return levBy([x], d).length && !l.slice(0, i).some(function (y) { return y[0] === x[0]; }); }); by = levBy(l, d);
      if (SHUT) {
        no = !l.length ? "" : LOOKS ? X.lineup(d, by) : READ && desc.whyOrder ? desc.whyOrder("sort") : ""; if (typeof no === "string" && no) { once(no); return false; }
        st.key = l.length ? l[0][0] : -1; st.dir = l.length ? l[0][1] : 1; st.how = l.length ? l[0][2] : ""; st.then = l.slice(1); if (READ) work(); else { by = lined1(); if (by) lineUp(by); else plain1(); once(sortedSaid(lev())); } return true;
      }
      if (!l.length) { SO.delete(s); heads(); return true; } a = { k: "sort", by: by, head: 1 }; no = X.why(s, a); by = { id: l[0][0], down: l[0][1] < 0 }; if (l.length > 1 || l[0][2] || ownAt(l[0][0])) by.l = l; was1 = s;
      if (no && X.aparts(s, a)) { no = J1(l); if (ASKED && ASKED[0] === s && ASKED[1] === no) { a.apart = 1; no = ""; } else { ASKED = [s, no]; no = MERGED1; } }      // cells merged over rows (step FF2): said, and done at the second press, both one step of Undo
      if (no) { note.textContent = no; return false; }
      if (act(a, { by: by })) note.textContent = X.stayed(was1, a) || sortedSaid(l); else { SO.set(s, by); heads(); note.textContent = "These rows already stand in that order."; } return true;
    }
    // the arrow of a heading: the column alone, or, where it is one of the levels, that level turned round; `more` (Shift): one more level after the others
    function sortBy(c, to, more) {
      var k0 = X.colId(s, c), l = lev(), i = l.map(function (x) { return x[0]; }).indexOf(k0), own = !!ownAt(k0), first = own || !fig(kindAt(c)) || !SHUT ? 1 : -1;
      if (to !== undefined) { sortAll([[k0, to ? -1 : 1, own ? "az" : ""]]); return; }
      if (i >= 0) { l = l.map(function (x) { return x.slice(); }); l[i][1] = -l[i][1]; sortAll(l); return; }
      sortAll(more ? l.concat([[k0, first, ""]]) : [[k0, first, ""]]);
    }
    function mineList(O, cid, w) { var own = ownAt(cid); if (!own || !Array.isArray(O.list) || O.kind === "num") return O; var c = P.names.sorter(O.list.map(function (x) { return String(w(x[0])); }), own); return Object.assign({}, O, { list: O.list.slice().sort(function (a, b) { return c(String(w(a[0])), String(w(b[0]))); }) }); }      // a filter's list in the order of one's own of its column
    // ---- the ways beside a column's ticks (step FL2, the points D39 and D38): the app's one maker of them (PORTAL.filterways), whose rules are the one rule's (PORTAL.filters). A plain list and two ends stay the
    // grid's own form, everything else is kept as { r: rule }. `W9`: what the place says of the column (PORTAL.sheetface `ways`); get, press: the filter as it stands, and a new one put on
    function waysOn(o, O, W9, get, press) {
      var FL = P.filters, kind = O.kind === "num" ? "figure" : O.kind === "text" ? "word" : W9.days ? "day" : "month", K = {}, M1 = null, A = { top: W9.top, now: W9.now, day: P.cells.rules.flAsks(null).day }, lit = {}, f0 = o.f, set0 = o.set, per = O.per && kind === "figure" ? 100 : 1;
      var names = function (l) { return l.map(function (v) { return FL.bare(W9.raw(v)); }); }, times = function (r, by) { r = Object.assign({}, r); ["min", "max"].forEach(function (k) { if (r[k] !== undefined) r[k] = +(r[k] * by).toPrecision(15); }); return r; };
      var rule = function () { var g = get(); if (!g || g.dye) return null; if (g.r) return kind === "figure" ? times(g.r, per) : g.r; return kind === "figure" ? times(g, per) : g.in && kind === "word" ? names(g.in) : null; };
      var grid1 = function (v) { v = FL.clean(v); if (!v) return null; if (Array.isArray(v)) { v = v.map(W9.id).filter(function (x) { return x !== null; }); return v.length ? { in: v } : null; } if (kind === "figure") { v = times(v, 1 / per); return v.most || v.over ? { r: v } : v; } return { r: v }; };
      var put = function (v) { press(grid1(v)); if (M1 && M1.el.marks) M1.el.marks(); };
      // what is ticked under a rule: the names it says, or the months and the days its time holds
      var ticks = function () {
        var r = get(), sg; if (r && r.dye) return {}; r = r && r.r; if (kind === "figure") { r = f0(); return r.r ? {} : r; } if (!r) return f0(); if (kind === "word") return r.in ? { in: r.in.map(W9.id).filter(function (x) { return x !== null; }) } : {};
        sg = FL.sig(r); if (lit.s !== sg) { var ok = FL.sieve(r, A), l = []; lit = { s: sg }; (O.list || []).forEach(function (x) { if (ok(x[0])) l.push(x[0]); else (x[2] || []).forEach(function (y) { if (ok(y[0])) l.push(y[0]); }); }); lit.l = l; }
        return { in: lit.l };
      };
      o.f = ticks; o.set = function (g) {
        var r = get(); r = r && r.r; if (kind !== "word" || !(r || K.not)) { set0(g); if (w) w.paint(); return; }
        r = Object.assign({}, r); if (g && g.in) r.in = names(g.in); else delete r.in; if (K.not) r.not = 1; set0(grid1(r)); w.paint();
      };
      var w = P.filterways.of({ id: id + "-w-", kind: kind, still: true, open: true, ends: kind === "figure", keep: K, get: rule, put: put, months: W9.months, now: kind === "month" ? (W9.now || "").slice(0, 7) : W9.now, top: W9.top, month: W9.month, by: W9.by,
        day: function (k) { return P.sources.dayWords(FL.dayNo(k)); }, empties: kind === "word" && W9.id("") !== null, root: function () { return el.getRootNode().host ? document : el.getRootNode(); },
        focus: function (k) { var l = M1 && M1.el.querySelectorAll(".popfs input"), n = l && l[k === "max" ? 1 : 0]; if (n) { n.focus({ preventScroll: true }); n.select(); } } });
      // the colours the column wears, as samples over its values: one pressed leaves the rows that wear it, pressed again it is taken off (step FL2, D40)
      var DY = P.dyes && W9.dyes && W9.dyes.length ? W9.dyes : [], hue = function (n) { return P.canvas.ink(n, dye().P) || ""; }, lit9 = function () { var g = get(); return g && g.dye || []; }, D9 = !DY.length ? null : P.panel.rows([{ ctl: "tiles", id: id + "-w-dye", key: "dye", name: "Colours", kind: "acts", cols: 4, tall: DY.length > 8 ? 2 : null,
        opts: DY.map(function (d) { return [d[0], P.dyes.say(d[0], hue, true), function () { return P.dyes.icon(d[0], hue); }, (desc.count ? desc.count(d[1]) : d[1]) + (d[1] === 1 ? " row" : " rows")]; }), on: function (c, k) { return lit9().indexOf(k) >= 0; },
        act: function (c, k) { var l = lit9(), i = l.indexOf(k); l = i < 0 ? l.concat([k]) : l.filter(function (x) { return x !== k; }); press(l.length ? { dye: l } : null); if (M1 && M1.el.marks) M1.el.marks(); paint9(); } }]), paint9 = function () { w.paint(); if (D9) D9.paint(); };
      var L = P.filterways.lend, R = el.getRootNode(); return { days: kind === "day", above: L(R, (D9 ? [D9.el] : []).concat(w.above), "gw-a"), below: L(R, w.below, "gw-b"), flush: w.flush, paint: paint9, stood: function (m) { M1 = m; }, shut: function () { w.flush(); if (R.host) Array.prototype.forEach.call(R.host.querySelectorAll(':scope > .fw[slot^="gw-"]'), function (n) { n.remove(); }); } };
    }
    // the ways are read as the first filter is opened; `again`: the filter that asked opens then
    function waysHere(again) { if (P.filterways && P.panel) return true; if (P.late) P.late.ask("shell-filterways", function () { if (el.isConnected) again(); }); return !P.late; }
    // the button: the column's filter, by the list the view has, on the app's one list of things to tick; each tick is the act `filter`, those of one sitting one step of Undo
    function filterBy(c) {
      el.classList.remove("gd-nofl");      // (step XH1) asked for by the keys while the buttons are off, they stand there again
      if (!waysHere(function () { filterBy(c); })) return; if (READ) { filterRead(c); return; } var cid = X.colId(s, c), at = function () { for (var c1 = 0; c1 < X.cols(s); c1++) if (X.colId(s, c1) === cid) return c1; return -1; }, btn = function () { var i = cell(0, at()), b = i && holder(i); return b && b._hd ? b._hd.filt : null; }, by = btn(), why = X.why(s, { k: "filter", c: c, f: { k: "v", v: [] }, head: 1 }), wait = 0, next, M;
      if (why) { note.textContent = why; return; } if (!by || by.hidden || !P.ticks) return; if (st.filters[cid]) { var f0 = st.filters[cid]; liftVisit(cid); act({ k: "filter", c: at(), head: 1, f: flAt(at()) || Object.assign({}, f0, { c: at() }) }, { list: 1 }); c = at(); by = btn(); if (!by) return; }
      var now = flAt(c), k = kindAt(c), O = X.offer(s, c, now && now.k !== "r" && now.k !== "dye" && !(now.k === "v" && k.is === "month") ? (now.k === "v" ? "text" : now.k === "mo" ? "month" : "num") : fig(k) ? "num" : k.is === "month" ? "month" : "text", true), own = now && !X.filterAs(now) ? flSaid(now) : "", w = X.writes(s, c); O = mineList(O, cid, O.kind === "month" ? monthOr(w) : w);
      var press = function (g) { var c1 = at(); clearTimeout(wait); wait = 0; if (c1 < 0) return; act({ k: "filter", c: c1, head: 1, f: X.filterOf(c1, g) }, { burst: "fl" + cid, list: 1 }); stood(); if (w9) w9.paint(); }, w9 = null;
      var again = P.menu.row({ id: id + "-again", ic: ["M4 12a8 8 0 1 1 2.6 5.9", "M4 19v-5h5"], t: "Apply again", stay: true, title: "The rows as they stand now", fn: function () { act({ k: "filter", again: 1 }, { list: 1 }); } }); var stood = function () { again.style.display = flAt(at()) ? "" : "none"; }; stood();
      var src = { kind: O.kind, label: headName(c), own: true, list: O.list, text: O.kind === "month" ? monthOr(w) : w, lo: O.lo, hi: O.hi, per: O.per, count: desc.count, f: function () { if (wait) return next || {}; var f = flAt(at()); return X.filterAs(f) || {}; }, clear: function () { press(null); P.menu.shut(M.el); },
        set: function (g) { if (O.kind !== "num") { press(g); return; } next = g; clearTimeout(wait); wait = setTimeout(function () { press(next); }, 180); } }, o = filterList(src);      // two ends are typed: a moment after the last key
      w9 = desc.ways ? waysOn(src, O, Object.assign(desc.ways(cid, O, s, c), { dyes: X.dyesIn(LOOKS ? doc() : s, c) }), function () { var f = flAt(at()); return f ? X.filterAs(f) : null; }, press) : null; if (w9 && w9.days) o.fields = null;
      o.by = by; o.at = btn; o.host = el.getRootNode(); o.id = id + "-fl"; o.cls = "gd-pop" + (w9 && w9.days ? " gd-days" : ""); o.label = P.shell && P.shell.lang ? P.shell.lang.say("Filter " + low(headName(c)), low(headName(c))) : "Filter " + low(headName(c)); o.above = (own ? [{ head: own }] : []).concat(w9 ? w9.above : []); o.below = (w9 ? w9.below : []).concat(again); o.back = function () { stand(cur[0], cur[1], { keep: true, still: true }); };
      o.shut = function () { if (wait) press(next); if (w9) w9.shut(); FLT.c = null; heads(); }; FLT.c = cid; M = P.ticks.open(o); if (w9) w9.stood(M); if (!M) FLT.c = null; heads();
    }
    // read, the same list (step TE2d): what the column offers and what a filter says are the place's (`desc.offer`, `desc.chip`, by the column's number), the filter the reader's own
    function filterRead(c) {
      var no = desc.whyOrder ? desc.whyOrder("filter") : ""; if (no) { once(no); return; } var cid = X.colId(s, c), at = function () { for (var c1 = 0; c1 < X.cols(s); c1++) if (X.colId(s, c1) === cid) return c1; return -1; }, btn = function () { var i = cell(0, at()), b = i && holder(i); return b && b._hd ? b._hd.filt : null; }, by = btn(), O = desc.offer ? desc.offer(cid) : null, wait = 0, next, M; if (!by || by.hidden || !P.ticks || !O) return; O = mineList(O, cid, O.text);
      var press = function (g) { clearTimeout(wait); wait = 0; if (g) st.filters[cid] = g; else delete st.filters[cid]; work(true); if (w) w.paint(); };
      var src = { kind: O.kind, label: headName(c), own: true, list: O.list, text: O.text, lo: O.lo, hi: O.hi, per: O.per, count: desc.count, f: function () { return (wait ? next : st.filters[cid]) || {}; }, clear: function () { press(null); P.menu.shut(M.el); },
        set: function (g) { if (O.kind !== "num") { press(g); return; } next = g; clearTimeout(wait); wait = setTimeout(function () { press(next); }, 180); } }, o = filterList(src);
      var w = desc.ways ? waysOn(src, O, Object.assign(desc.ways(cid, O), { dyes: desc.dyes ? desc.dyes(cid) : [] }), function () { return st.filters[cid]; }, press) : null; if (w) { o.above = w.above; o.below = w.below; if (w.days) o.fields = null; }
      o.by = by; o.at = btn; o.host = el.getRootNode(); o.id = id + "-fl"; o.cls = "gd-pop" + (w && w.days ? " gd-days" : ""); o.label = P.shell && P.shell.lang ? P.shell.lang.say("Filter " + low(headName(c)), low(headName(c))) : "Filter " + low(headName(c)); o.back = function () { stand(cur[0], cur[1], { keep: true, still: true }); };
      o.shut = function () { if (wait) press(next); if (w) w.shut(); FLT.c = null; heads(); }; FLT.c = cid; M = P.ticks.open(o); if (w) w.stood(M); if (!M) FLT.c = null; heads();
    }
    function chipsRead() {
      var on = Object.keys(st.filters).filter(function (k) { return st.filters[k]; }), t = st.only ? String(st.only.text || "Chosen rows") : "", l = [], n = ORD ? counted(ORD) : 0, all = desc.rows1 != null ? desc.rows1 : X.rows(S0) - 1, narrowed = !!(on.length || st.only), key = narrowed ? JSON.stringify([on, st.filters, t, n]) : "", num = desc.count || String;
      if (key === FLT.key) return; FLT.key = key; flt.hidden = !narrowed; el.classList.toggle("gd-fon", narrowed); flt.textContent = ""; if (!narrowed) return;
      if (st.only) l.push([t, "Remove the filter " + t, function () { st.only = null; work(); if (said.only) said.only(); }]);
      on.forEach(function (k) { var f = st.filters[k], c = 0; if (f.k) while (c < X.cols(s) - 1 && X.colId(s, c) !== +k) c++; var w = f.k ? flSaid(Object.assign({}, f, { c: c })) : desc.chip(+k, f); l.push([w, "Remove the filter " + w, function () { delete st.filters[k]; work(); }]); });
      if (P.kpiHost && P.kpiHost.chips) flt.appendChild(P.kpiHost.chips({ F: {}, none: "", clear: function () { st.filters = {}; st.only = null; work(); if (said.only) said.only(); }, before: l }));
      flt.appendChild(h("span", { cls: "gd-fn", id: id + "-fn", role: "status", text: n ? num(n) + " of " + num(all) + (all === 1 ? " row" : " rows") : "No row passes these filters." })); flt.appendChild(h("small", { cls: "gd-fw", text: "Charts still count every row." }));
    }
    function counted(l) { var z = X.footRow(S0); return desc.counts ? desc.counts(l) : l.length - (z > 0 && l[l.length - 1] === z ? 1 : 0); }      // how many of them the place counts as rows (a sheet's own total row is none)
    // the reader's order worked out (`desc.order(state, memo)` -> the sheet's rows in their order, or null where nothing is asked) and the sheet of it drawn from its first rows, or where it stood
    // (`keep`); the widths stay those of the sheet itself, so nothing moves sideways
    function work(keep, place1) {
      hush(); var l = desc.order ? desc.order(st, MEMO) : null, slot = X.colId(s, cur[1]), whole = !Array.isArray(sel) && sel.by === "cols" && !CALM ? [sel.a[1], sel.b[1]] : null, c, fit0 = FIT; ORD = l; s = l ? X.picked(S0, l) : S0; if (FIT_OF && fit0) FIT_OF.set(s, fit0);
      for (c = 0; c < X.cols(s) && X.colId(s, c) !== slot; c++); cur = [X.rows(s) > 1 ? 1 : 0, c < X.cols(s) ? c : 0]; sel = X.select(s, null, { cell: cur }); if (whole) { cur = [0, whole[0]]; sel = X.select(s, X.select(s, null, { col: whole[0] }), { col: whole[1], shift: true }); keep = true; }      // whole columns stay chosen, whatever order their rows stand in
      if (!place1) CALM = !keep || CALM; el.classList.toggle("gd-jump", !!l); MH.clear();
      none.textContent = l && !counted(l) && desc.none ? desc.none(st) : ""; none.hidden = !none.textContent; tbl.setAttribute("aria-rowcount", String(X.rows(s) + 1));
      footAsk(); lay(); fixed(); sc.scrollTop = 0; drawRows(); if (said.count) said.count(ORD ? counted(ORD) : null, !!(st.q || narrowedBy()));
    }
    // (step OE1) the sheet drawn in that order: what is chosen, its columns, stays chosen
    function ordered1(l) { DOC = doc(); ORD = l; s = X.picked(DOC, l, true); VER.set(s, {}); if (FIT_OF && FIT) FIT_OF.set(s, FIT); }
    // the order and the filters the view stood in as Edit was pressed: the reader's own here too (`st.filters`: by the column's number, a filter as the sheet's own are written), so they narrow what is drawn (`VIS`: the rows they let
    // through), are taken off by their chips and are never kept; a filter of the sheet itself (the act) stands beside them
    // the Total row put on or taken off under that order (point F310): the order and the rows let through take it in, last, or let it go, in an act, Undo and Redo alike
    function footed1(d, was) { if (!ORD || !LOOKS || X.rows(d) === was) return false; var n = X.rows(d), z = X.footRow(d); ORD = ORD.filter(function (r) { return r < n && r !== z; }); if (z > 0) ORD.push(z); if (VIS) { var v = new Uint8Array(n); v.set(VIS.subarray(0, Math.min(n, VIS.length))); if (z > 0) v[z] = 1; VIS = v; } return true; }
    function begin1() { visits(); var l = lined1(); if (l) ordered1(l); }
    function visits() { var d = doc(), l = [], c, f; for (c = 0; c < X.cols(d); c++) if ((f = st.filters[X.colId(d, c)])) l.push(Object.assign({}, f, { c: c })); VIS = l.length ? X.order(X.act(d, { k: "filter", c: null, f: null }), { head: 1, fl: l, by: [] }, {}) : null; if (VIS) { l = new Uint8Array(X.rows(d)); VIS.forEach(function (r) { l[r] = 1; }); c = X.body(d, 1); for (f = c[1]; f < l.length; f++) l[f] = 1; VIS = l; } }
    function lined1() { var d = doc(), c, l = null, r; for (c = 0; c < X.cols(d) && X.colId(d, c) !== st.key; c++); if (st.key >= 0 && c < X.cols(d)) l = X.lineup(d, levBy(lev(), d)); if (typeof l === "string") l = null; if (!l) { st.key = -1; st.then = []; } if (!VIS) return l; if (!l) for (l = [], r = 1; r < X.rows(d); r++) l.push(r); return l.filter(function (r) { return VIS[r]; }); }
    function liftVisit(k) { commit(); if (k == null) st.filters = {}; else delete st.filters[k]; visits(); var l = lined1(); if (l) { lineUp(l); return; } plain1(); }
    function plain1() { PEND.push({ all: true }); s = doc(); DOC = ORD = null; el.classList.remove("gd-jump"); MH.clear(); lay(); fixed(); sc.scrollTop = 0; drawRows(); heads(); tell(); }
    function lineUp(l) { PEND.push({ all: true }); ordered1(l); el.classList.add("gd-jump"); MH.clear(); lay(); fixed(); sc.scrollTop = 0; drawRows(); heads(); tell(); }
    function narrowedBy() { return !!st.only || Object.keys(st.filters).some(function (k) { return st.filters[k]; }); }
    // ---- the line of totals (step TE2d): the last line of the table, held at its foot: what the place says of each column by its number (`desc.foot(rows, sheet, later)` -> { number: words }, or
    // null while it is added up: `later` gives it then; false: this sheet has none)
    function footAsk() {
      if (!desc.foot) return; var n = ++FOOTN, f = desc.foot(ORD, READ ? S0 : s, function (x) { if (n === FOOTN && el.isConnected) { FOOT = x; FOOT1 = false; footDraw(); } }); if (f !== null || !FOOT) FOOT = f; FOOT1 = f === null; footDraw();
    }
    function footDraw() {
      var tr, had = !!ft.firstChild; ft.textContent = ""; if (!FOOT && !FOOT1) { if (had) W.draw(true); return; }
      tr = ft.appendChild(h("tr", { cls: "gd-ft", "aria-busy": FOOT1 ? "true" : null }, [h("th", { cls: "gd-rn", scope: "row", "aria-label": "Total" })])); for (var a0 = 0; a0 < SC.length - 1 && FOOT && FOOT[X.colId(s, SC[a0])] != null; a0++); across(tr, -1, function (td, c) { var t = FOOT ? FOOT[X.colId(s, c)] : ""; if (c === SC[a0] && FOOT && t == null) t = FOOT.all; td.className += (fig(kindAt(c)) ? " num" : ""); td.setAttribute("data-c", String(c)); td.textContent = FOOT1 || t == null ? "" : t.t === undefined ? t : t.t; if (!FOOT1 && t && t.how) P.howmade.lay(td, t.how); });      // (`{ t, how }`: a total that says how it is made, step R-Total-3)
    }
    // the line over the sheet while a filter is on: each a chip with its cross, how many rows show, and once that the charts still count every row
    // how many rows of the data show, and of how many: the reader's own filters and the sheet's, in the view and in Edit
    function showing() { var K = READ ? null : X.runs(s), B = X.body(READ ? S0 : doc(), 1), all = READ && desc.rows1 != null ? desc.rows1 : B[1] - B[0]; B = X.body(s, 1); return [READ ? (ORD ? counted(ORD) : all) : K ? K.rows.length : B[1] - B[0], all]; }
    function monthSaid(k) { return P.cells.rules.MON[+k.slice(5) - 1] + " " + k.slice(0, 4); }
    function monthOr(w) { return function (v) { return /^\d{4}-\d{2}$/.test(v) ? monthSaid(v) : w(v); }; }      // a month of a column of dates by its name, a day as its cell writes it
    function flSaid(f) {
      if (f.k === "dye") return headName(f.c) + ": " + f.v.map(function (k) { return P.dyes.say(k, function (n) { return P.canvas.ink(n, dye().P) || ""; }); }).join(", ");
      var g = X.filterAs(f), per = f.k !== "v" && f.k !== "mo" && f.k !== "top" && X.offer(s, f.c, "num").per, num = function (v) { return (per ? +(v * 100).toPrecision(15) : v).toLocaleString("en-US", { maximumFractionDigits: 4 }) + (per ? "%" : ""); }, col = { label: headName(f.c), kind: f.k === "v" ? "text" : f.k === "mo" ? "month" : "num", write: f.k === "v" ? (kindAt(f.c).is === "month" ? monthOr(X.writes(s, f.c)) : X.writes(s, f.c)) : f.k === "mo" ? monthSaid : num };
      return f.k === "v" && !f.v.length ? col.label + ": none" : g ? P.grid.chip(col, g, f.k === "r" ? X.saidOf(s, f.c, desc.count) : { count: desc.count }) : col.label + ": " + (f.k === "top" ? "the largest " + f.n : (f.k === "gt" ? "greater than " : "less than ") + num(f.a));
    }
    function lift(c) { commit(); act({ k: "filter", c: c, f: null }); stand(cur[0], cur[1], { keep: true, still: true }); told(); }      // a chip's cross, and Clear all: the keys are the sheet's again
    function flLine() {
      if (READ) { chipsRead(); return; }
      var V = X.values(s), own = V.fr && V.fl || [], ks = Object.keys(st.filters), on = !!(own.length || ks.length), n = showing(), all = n[1], k = n[0], key = on ? JSON.stringify([own, own.map(function (f) { return headName(f.c); }), k, all, ks]) : ""; if (key === FLT.key) return; FLT.key = key;
      flt.hidden = !on; el.classList.toggle("gd-fon", on); flt.textContent = ""; if (!on) return; el.classList.remove("gd-nofl"); var num = desc.count || String;
      if (P.kpiHost && P.kpiHost.chips) flt.appendChild(P.kpiHost.chips({ F: {}, none: "", clear: function () { if (own.length) lift(null); if (ks.length) liftVisit(); }, before: own.map(function (f) { var t = flSaid(f); return [t, "Remove the filter " + t, function () { lift(f.c); }]; }).concat(ks.map(function (k1) { for (var c = 0; c < X.cols(s) - 1 && X.colId(s, c) !== +k1; c++); var t = flSaid(Object.assign({}, st.filters[k1], { c: c })); return [t, "Remove the filter " + t, function () { liftVisit(k1); }]; })) }));
      flt.appendChild(h("span", { cls: "gd-fn", id: id + "-fn", role: "status", text: k ? num(k) + " of " + num(all) + (all === 1 ? " row" : " rows") : "No row passes these filters." })); flt.appendChild(h("small", { cls: "gd-fw", text: "Charts still count every row." }));
    }
    // the cells of a line in view, those left out one empty cell each side: a column hidden has none, the one that stays and the one of the cell in hand always have theirs
    function across(tr, r, make) {
      var list = [], next = 0, c, k; for (k = 0; k < SC.length; k++) { c = SC[k]; if ((c >= win[0] && c < win[1]) || c <= FZ || (r === cur[0] && c === cur[1])) list.push(k); }
      list.forEach(function (k) { if (k > next) tr.appendChild(gap(k - next)); var td = tr.appendChild(h("td", { cls: SC[k] <= FZ ? "gd-stay" + (SC[k] === FZ ? " gd-stay1" : "") : "" })); if (SC[k] <= FZ) { td._at = "left:" + (NW + CX[SC[k]]) + "px"; td.style.cssText = td._at; } make(td, SC[k]); next = k + 1; });
      if (SC.length > next) tr.appendChild(gap(SC.length - next));
    }
    // a group's row of subtotals, over its rows: its words after the button that opens and shuts it
    function group(g, i) {
      if (P.ledger) P.ledger.did("sheetRows"); NEW++;
      var tr = h("tr", { cls: "gd-grp", "data-at": String(i) }, [h("th", { cls: "gd-rn", scope: "row" })]), by = X.values(s).gb.c, words = g.shut ? "Open the group" : "Shut the group"; tr.style.height = RH + "px";
      across(tr, g, function (td, c) { wear(td, null, g, c, false, said1(g, c, { i: i })); if (c === by) td._v.firstChild.insertBefore(h("button", { type: "button", cls: "gd-gt" + (g.shut ? " shut" : ""), "data-g": g.key, tabindex: "-1", title: words, "aria-label": words, "aria-expanded": g.shut ? "false" : "true" }, [desc.icon(DOWN)]), td._v.firstChild.firstChild); });
      return tr;
    }
    // ---- merged cells: each one box over what it covers, in the part of the sheet it stands in (cut in two where it runs on under the headings or past the column that stays: the first
    // part holds its field, the others show the same). Only those a drawn line meets, and the one in hand
    function mergeLay() {
      var want = {}, k, any = X.merges(s).length, add = function (r, c) { var w = X.merged(s, r, c); if (w) want[w[0] + "," + w[1]] = w; };
      if (any) { add(cur[0], cur[1]); var rows = [0]; Array.prototype.forEach.call(body.querySelectorAll("tr[data-at]"), function (tr) { var r = LN.row(+tr.getAttribute("data-at")); if (typeof r === "number") rows.push(r); }); rows.forEach(function (r) { for (var f = 0; f <= FZ; f++) add(r, f); for (var c = win[0]; c < win[1]; c++) add(r, c); }); }
      for (k in MG) if (!want[k]) { MG[k].forEach(function (e) { e.remove(); }); delete MG[k]; }
      for (k in want) {
        var w = want[k], b = { r0: w[0], r1: w[0] + w[2] - 1, c0: w[1], c1: w[1] + w[3] - 1 }, P2 = parts(b, true), keys = ["headL", "head", "bodyL", "body"].filter(function (x) { return P2[x]; }), old = MG[k], name = keys.join(), full = [CX[b.c0] + NW, b.r0 ? yOf(b.r0) : 0, CX[b.c1 + 1] - CX[b.c0], (b.r0 ? 0 : rhPx(0)) + (b.r1 ? endOf(b.r1) - (b.r0 ? yOf(b.r0) : 0) : 0)], l = old;
        if (!old || old.name !== name) {
          if (old) old.forEach(function (e) { e.remove(); });
          l = MG[k] = keys.map(function (x, i) { var e = h("div", { cls: "gd-mg", "data-rc": k }, [h("div", { cls: "gd-mi" })]); LAY[x][0].appendChild(e); if (!i) { var inp = cell1(w[0], w[1]); if (w[0] || PLAIN) e.firstChild.appendChild(inp); else heading(e.firstChild, inp, w[1]); } return e; }); l.name = name;
          l[0].firstChild._tw = l.slice(1).map(function (e) { return e.firstChild; }); dress(l[0].firstChild.querySelector("[data-r]"));
        }
        keys.forEach(function (x, i) { var q = P2[x], y0 = x.indexOf("head") === 0 ? 0 : headH() - (b.r0 ? 0 : rhPx(0)) + full[1] + W.off(); l[i].style.cssText = "left:" + q.x + "px;top:" + q.y + "px;width:" + q.w + "px;height:" + q.h + "px"; var m = l[i].firstChild, was = m._at; m._at = "left:" + (full[0] - q.x) + "px;top:" + (y0 - q.y) + "px;width:" + full[2] + "px;height:" + full[3] + "px"; if (was !== m._at) ["left", "top", "width", "height"].forEach(function (z, j) { m.style[z] = [full[0] - q.x, y0 - q.y, full[2], full[3]][j] + "px"; }); });
      }
    }
    // rows with no height of their own as high as their wrapped words need, measured where they are in view and kept until measured again; the first row in view stays where it stood
    function grow() {
      var need = new Map(), on = false, first, off; Array.prototype.forEach.call(sc.querySelectorAll(".gd-tl"), function (b) { if (!b._v || !b.contains(b._v)) return; var i = b.querySelector("[data-r]"), p = i && rc(i), w = p && X.merged(s, p[0], p[1]); if (p && !(w && w[2] > 1)) need.set(p[0], Math.max(need.get(p[0]) || 0, b._v.firstChild.offsetHeight + (X.values(s).cpad ? 12 : 10))); });
      var ta = sc.querySelector(".gd-ta"); if (ta) need.set(rc(ta)[0], Math.max(need.get(rc(ta)[0]) || 0, ta._h || 0));
      if (!need.size && !MH.size) return; var trs = [top.lastChild].concat(Array.prototype.slice.call(body.querySelectorAll("tr[data-at]:not(.gd-grp)"))), rowAt0 = function (tr) { return tr === top.lastChild ? 0 : LN.row(+tr.getAttribute("data-at")); };
      first = lineAt(Y()); off = Y() - topOf(first);
      trs.forEach(function (tr) { var r = rowAt0(tr), px = need.get(r) || 0; if (X.height(s, r)) return; px = px > (r ? RH : HR) ? Math.ceil(px) : 0; if ((MH.get(r) || 0) === px) return; if (px) MH.set(r, px); else MH.delete(r); tr.style.height = rhPx(r) + "px"; on = true; });
      if (!on) return; stack(); if (sc.scrollTop) toY(topOf(first) + off); W.draw(true); return true;
    }
    // the lines in view drawn, their rows as high as they need, the merged cells over them
    function roll(force, spare) { NEW = force ? 1 : 0; W.draw(force, spare); if (!NEW && HH === headH()) return; if (grow()) grow(); mergeLay(); HH = headH(); }      // (`HH`: drawn before it stood on the page, it is measured once it does)
    // the row of the cell in hand stays an element wherever the sheet is scrolled to, so the keys stay with it
    function typedRow() { var tr = cur[0] > 0 && body.querySelector('tr[data-at="' + LN.at(cur[0]) + '"]'); return tr || null; }
    var W = rowsOf(sc, body, { n: function () { return LN.n; }, row: function (at) { var r = LN.row(at); return typeof r === "number" ? line(r) : group(r, at); }, span: function () { return SC.length + 1; }, kept: typedRow, tops: function () { return topOf; }, pad: function () { return headH() + footH(); }, rest: function () { roll(false, true); paintSel(); } });
    function inBox(b, r, c) { return !!b && r >= b.r0 && r <= b.r1 && c >= b.c0 && c <= b.c1; }
    // one selection or a list of them, read as one is needed: all of them, the last (what Shift, the fill square and a move work on), its box
    function sels() { return Array.isArray(sel) ? sel : [sel]; }
    function lastSel() { var l = sels(); return l[l.length - 1]; }
    function setLast(x) { sel = Array.isArray(sel) ? sel.slice(0, -1).concat([x]) : x; }
    var BOXED = {};
    function boxes() { if (BOXED.s !== s || BOXED.sel !== sel) BOXED = { s: s, sel: sel, l: sels().map(function (x) { var b = X.box(s, x); return x.by === "cells" ? X.framed(s, b)[0] : b; }) }; return BOXED.l; }      // a range takes a merged cell whole, as every act does
    function lastBox() { var l = boxes(); return l[l.length - 1]; }
    function one() { var b = lastBox(), w = X.merged(s, b.r0, b.c0); return !Array.isArray(sel) && (w ? w[0] === b.r0 && w[1] === b.c0 && w[2] === b.r1 - b.r0 + 1 && w[3] === b.c1 - b.c0 + 1 : b.r0 === b.r1 && b.c0 === b.c1); }
    function inAny(r, c) { return boxes().some(function (b) { return inBox(b, r, c); }); }
    // where a box stands over the sheet: its part in the row of headings and its part under it, each in two where the first column stays (`headL`, `bodyL`), each { x, y, w, h, and the
    // sides it ends at }; the part under it is cut to what is in view and a good way round it (`all`: never cut), so a column of 250,000 rows is one small element
    function headH() { return top.offsetHeight; }
    function parts(b, all) {
      var out = {}, o = 1200, hold = FZ >= 0 && b.c0 <= FZ, put = function (k, q) {
        var cols = hold ? (b.c1 > FZ ? [["L", b.c0, FZ], ["", FZ + 1, b.c1]] : [["L", b.c0, b.c1]]) : [["", b.c0, b.c1]];
        cols.forEach(function (x) { var x0 = NW + CX[x[1]], w = NW + CX[x[2] + 1] - x0; if (w > 0) out[k + x[0]] = Object.assign({ x: x0, w: w, l: x[1] === b.c0, r: x[2] === b.c1 }, q); });
      };
      if (b.r0 === 0) put("head", { y: 0, h: rhPx(0), t: 1, b: b.r1 === 0 });
      if (b.r1 > 0) { var hh = headH(), y0 = yOf(Math.max(1, b.r0)), y1 = endOf(b.r1), lo = Y() - o, hi = Y() + sc.clientHeight + o, p0 = all ? y0 : Math.max(y0, lo), p1 = all ? y1 : Math.min(y1, hi); if (p1 > p0) put("body", { y: hh + p0 + W.off(), h: p1 - p0, t: b.r0 > 0 && p0 === y0, b: p1 === y1 }); }
      return out;
    }
    // one thing laid over a box, kept as the element it is while it stays (a press on it is not lost when the frames are drawn again)
    function over(key, cls, b, low, make) {
      var P2 = parts(b), M = X.rows(s) - 1, m = X.cols(s) - 1;
      Object.keys(P2).forEach(function (k) {
        var q = P2[k], id2 = key + k, e = OVER[id2]; if (!e) { e = OVER[id2] = { el: h("div", {}), on: 0 }; LAY[k][low ? 1 : 2].appendChild(e.el); if (make) make(e.el); }
        e.on = 1; e.el.className = cls + (q.t ? " t" : "") + (q.b ? " b" : "") + (q.l ? "" : " nl") + (q.r ? "" : " nr") + (b.r1 === M ? " lb" : "") + (b.c1 === m ? " lr" : ""); e.el.setAttribute("data-box", [b.r0, b.c0, b.r1, b.c1].join());
        e.el.style.cssText = "left:" + q.x + "px;top:" + q.y + "px;width:" + q.w + "px;height:" + q.h + "px";
      });
    }
    function grips(e) { ["t", "r", "b", "l"].forEach(function (k) { e.appendChild(h("i", { cls: "gd-mv gd-mv" + k })); }); }
    function frames() {
      var L = boxes(), b = L[L.length - 1], many = L.length > 1, single = one(), k, x, typed = typing;
      for (k in OVER) OVER[k].on = 0;
      x = "width:" + tbl.style.width + ";height:" + (headH() + Math.min(TALL, topOf(LN.n))) + "px"; if (LA.getAttribute("style") !== x) [LA, LB].forEach(function (y) { y.setAttribute("style", x); });
      foundMarks(); if (NOTE) noteMarks(); if (AIM) aimMarks(); if (!single) L.forEach(function (y, i) { over("tint" + i, "gd-tint", y, true); });
      L.forEach(function (y, i) { over("fr" + i, "gd-fr", y, false, grips); });
      lits.forEach(function (y, i) { over("lit" + i, "gd-lt gd-r" + y.n, y.box, false); }); if (askBox) over("ask", "gd-ak", askBox, false);      // the ranges a formula names, each one frame in its colour (step TE2b), and the one being named
      if (single && !asking && !typed && (x = X.spill(doc(), DOC ? srcRow(cur[0]) : cur[0], cur[1])) && !DOC) over("fills", "gd-fl", x, false);      // (step FN2) the cells one answer fills, from its first cell or from any of them
      if (!SHUT && !many && !asking && !typed && !finger) spot("fh", "gd-fh", b.r1, b.c1, 1, 1);
      if (finger && !many && !asking && !typed) { x = lastSel().by; if (x === "cols") { spot("ha", "gd-knob", 0, b.c0, 0, 0.5); spot("hb", "gd-knob", 0, b.c1, 1, 0.5); } else if (x === "rows") { spot("ha", "gd-knob", b.r0, 0, 0.5, 0); spot("hb", "gd-knob", b.r1, 0, 0.5, 1); } else if (x === "cells") { spot("ha", "gd-knob", b.r0, b.c0, 0, 0); spot("hb", "gd-knob", b.r1, b.c1, 1, 1); } }
      if (single && !SHUT && !asking && !typed && listAt(cur)) spot("dd", "gd-dd", b.r0, b.c1, 1, 0.5, function (e) { e.title = "Choose from the list"; e.appendChild(desc.icon(DOWN)); });
      if (fillTo) over("fill", "gd-gh", fillTo, false);
      if (drag && drag.k === "carry" && drag.to) over("carry", "gd-gh" + (drag.copy ? " gd-cp" : ""), drag.to, false);
      if (drag && drag.k === "carry" && drag.gap) { x = drag.gap; var g0 = x.what === "row", w1 = g0 ? drag.from.c1 - drag.from.c0 : drag.from.r1 - drag.from.r0, z1 = x.at >= (g0 ? X.rows(s) : X.cols(s)), a1 = z1 ? x.at - 1 : x.at; over("gap", "gd-in " + (g0 ? "gd-inr" : "gd-inc") + (z1 ? " gd-ina" : ""), g0 ? { r0: a1, r1: a1, c0: x.to, c1: x.to + w1 } : { r0: x.to, r1: x.to + w1, c0: a1, c1: a1 }, false); }
      if (CLIP && CLIP.on && CLIP.ver === VER.get(s)) over("ants", "gd-ants", CLIP.box, false);
      for (k in OVER) if (!OVER[k].on) { OVER[k].el.remove(); delete OVER[k]; }
      el.classList.toggle("gd-free", !SHUT && !many && !asking && !typed && !finger && lastSel().by === "cells");      // its frame can be taken hold of
    }
    // the cells found (step TE2f), in the rows in view alone: those beside each other one mark, and runs of the same width on lines under each other too; a
    // merged cell one mark over all of it, also where it begins out of view, and the column that stays has its own (step TE2b)
    function foundMarks() {
      (FOUNDIN || []).forEach(function (b, i) { over("fin" + i, "gd-fin", b, true); }); if (!FOUND) return;
      var n = X.rows(s) - 1, l = [], up = [], big = {}, v = Y(), cols = [[win[0], win[1] - 1]]; if (FZ >= 0 && FZ < win[0]) cols.unshift([0, FZ]);
      var take1 = function (p) { var w = X.merged(s, p[0], p[1]), q = l[l.length - 1]; if (w) big[w.join()] = { r0: w[0], r1: w[0] + w[2] - 1, c0: w[1], c1: w[1] + w[3] - 1 }; else if (q && q.r0 === p[0] && q.c1 === p[1] - 1) q.c1++; else l.push({ r0: p[0], r1: p[0], c0: p[1], c1: p[1] }); };
      [[0, 0]].concat(n > 0 ? [[Math.max(1, rowAt(v)), rowAt(v + sc.clientHeight)]] : []).forEach(function (b) { cols.forEach(function (c) { FOUND({ r0: b[0], r1: b[1], c0: c[0], c1: c[1] }).forEach(take1); }); });
      Object.keys(MG).forEach(function (k) { var p = rc(MG[k][0].querySelector("[data-r]")); FOUND({ r0: p[0], r1: p[0], c0: p[1], c1: p[1] }).forEach(take1); });
      l.forEach(function (q) { var u = up.filter(function (x) { return x.r0 > 0 && q.r0 > 0 && LN.at(x.r1) === LN.at(q.r0) - 1 && x.c0 === q.c0 && x.c1 === q.c1; })[0]; if (u) u.r1 = q.r1; else up.push(q); });
      up.concat(Object.keys(big).map(function (k) { return big[k]; })).forEach(function (b, i) { over("found" + i, "gd-found", b, true); });
    }
    // (step VS1b) what was changed since the version before, over the rows and columns in view alone (`notes`): NOTE.row(r), NOTE.col(number) -> { cls, cells: { number: cls }, out: "" | "over" | "under" | "left" | "right" }
    // or null, by the sheet's own row and the column's own number, so an order of the reader's own keeps them; NOTE.say(r, number, "row" | "col") the words as the pointer rests there
    function noteHead(th, r, id1) { var t = NOTE.say(r, id1, id1 === null ? "row" : "col"); if (t) { asSaid(th, t); th.title = t; th.classList.add("gd-noted"); } }
    function asSaid(e, t) { var L = P.shell && P.shell.lang; if (L && L.own) L.own(e, function () { return { has: function (x) { return x === t; } }; }); }      // in the reader's language already, the cells' words in it as they were typed: never put into another language again
    function noteMarks() {
      var n = X.rows(s) - 1, m = X.cols(s) - 1, v = Y(), l = [0], cs = [], r, c, z = n > 0 ? rowAt(v + sc.clientHeight) : 0; for (r = n > 0 ? Math.max(1, rowAt(v)) : 1; r <= z; r++) if (LN.has(r)) l.push(r); for (c = 0; c <= m; c++) if (!HID[c] && (c <= FZ || (c >= win[0] && c < win[1]))) cs.push(c);
      cs.forEach(function (c) { var q = NOTE.col(X.colId(s, c)), b = { r0: 0, r1: n, c0: c, c1: c }; if (!q) return; if (q.cls) over("nc" + c, "gd-nt " + q.cls, b, true); if (q.out) over("ncx" + c, "gd-ntx " + q.out, b, false); });
      l.forEach(function (r) {
        var q = NOTE.row(srcRow(r)), b = { r0: r, r1: r, c0: 0, c1: m }; if (!q) return; if (q.cls) over("nr" + r, "gd-nt " + q.cls, b, true); if (q.out) over("nrx" + r, "gd-ntx " + q.out, b, false); if (!q.cells) return;
        cs.forEach(function (c) { var k = q.cells[X.colId(s, c)], w = k && X.merged(s, r, c); if (k) over("n" + r + "_" + c, "gd-nt " + k, w ? { r0: w[0], r1: w[0] + w[2] - 1, c0: w[1], c1: w[1] + w[3] - 1 } : { r0: r, r1: r, c0: c, c1: c }, true); });
      });
    }
    // led to one of them: its cell chosen, in the reader's order and out of a group that was shut; "" once there, else why it does not show: "hidden" or "left"
    function noteGo(r, id1) {
      var c = 0, i = r; while (c < X.cols(s) && X.colId(s, c) !== id1) c++; if (id1 === undefined || c >= X.cols(s)) for (c = 0; c < X.cols(s) - 1 && HID[c]; c++); if (ORD && r) { i = ORD.indexOf(r) + 1; if (!i) return "left"; } if (i >= X.rows(s)) i = X.rows(s) - 1;
      if (HID[c]) return "hidden"; CALM = false; choose(i, c); return cur[0] === i || X.merged(s, i, c) ? "" : "hidden";
    }
    // (step FV1) what a formula in hand reads and would give, over the rows in view: each row asked once while the sheet and the formula stay the same (`sheetAim`, counted)
    function aimed(k, fn) { var v = AIMED.get(k); if (v === undefined) { if (P.ledger) P.ledger.did("sheetAim"); AIMED.set(k, v = fn()); } return v; }
    function aimMarks() {
      if (AIMED.s !== s) { AIMED.clear(); AIMED.s = s; } var n = X.rows(s) - 1, v = Y(), a = n > 0 ? Math.max(1, rowAt(v)) : 0, b = n > 0 ? rowAt(v + sc.clientHeight) : 0, S = AIM.skip, G = AIM.give, r, i = 0, run, at;
      var pale = function (r) { return !!S && r >= S.r0 && r <= S.r1 && aimed("s" + r, function () { var x = X.trial(s, S.text(r), cur[0], cur[1]).v; return !(typeof x === "number" && x); }); };
      AIM.use.forEach(function (u) {
        for (r = Math.max(a, u.r0), run = null; r <= Math.min(b, u.r1); r++) { if (!LN.has(r)) continue; at = pale(r); if (run && run.p === at) run.r1 = r; else { put(run); run = { p: at, r0: r, r1: r, c0: u.c0, c1: u.c1 }; } } put(run); if (u.r0 === 0 && u.r1 === 0) put({ r0: 0, r1: 0, c0: u.c0, c1: u.c1 });
      });
      function put(q) { if (q) over((q.p ? "pale" : "use") + i++, q.p ? "gd-pale" : "gd-use", q, !q.p); }
      if (AIM.fills) over("aimfl", "gd-fl", { r0: AIM.fills.r0, r1: Math.min(AIM.fills.r1, X.rows(s) - 1), c0: AIM.fills.c0, c1: Math.min(AIM.fills.c1, X.cols(s) - 1) }, false);      // (step FN2) the cells it would fill, their words in those that show
      if (AIM.fills) (AIM.fills.rows || []).forEach(function (l, i) { var r = AIM.fills.r0 + i; if (r < a || r > b || !LN.has(r)) return; l.forEach(function (t, j) { var c = AIM.fills.c0 + j; if ((i || j) && c >= win[0] && c < win[1]) gives(r, c, t); }); });
      if (!G) return; for (r = G.r0 === G.r1 ? G.r0 : Math.max(a, G.r0); r <= (G.r0 === G.r1 ? G.r0 : Math.min(b, G.r1)); r++) {
        if (!LN.has(r)) continue; var t = aimed("g" + r, function () { var f = F.shift(G.text, r - G.at, 0), nf = X.cell(s, r, G.c).nf || G.nf; if (F.home(raw(r, G.c)) === f) return null; var x = X.trial(s, f, r, G.c, nf); return !nf && G.r1 > G.r0 && typeof x.v !== "string" && X.asFigures(s, f, G.c) ? X.figured(x.t) : x.t; }); if (t === null) continue;
        gives(r, G.c, t);
      }
      function gives(r, c, t) { var id2 = "give" + r + "_" + c; over(id2, "gd-give" + (X.rules.tnum(t) ? " gd-gn" : ""), { r0: r, r1: r, c0: c, c1: c }, false); ["head", "body", "headL", "bodyL"].forEach(function (k) { var e = OVER[id2 + k]; if (e && e.t !== t) { e.t = t; e.el.textContent = t; e.el.setAttribute("translate", "no"); } }); }
    }
    // a square or a handle at a corner of a cell (`fx`, `fy`: 0 its left or upper edge, 1 the other, 0.5 the middle)
    function spot(key, cls, r, c, fx, fy, make) {
      var q = parts({ r0: r, r1: r, c0: c, c1: c }), k = Object.keys(q)[0], p = q[k]; if (!p) return;
      var e = OVER[key + k]; if (!e) { e = OVER[key + k] = { el: h("i", { "aria-hidden": "true" }) }; LAY[k][2].appendChild(e.el); if (make) make(e.el); }
      e.on = 1; e.el.className = cls + (r === X.rows(s) - 1 && fy === 1 ? " lb" : "") + (c === X.cols(s) - 1 && fx === 1 ? " lr" : "") + (c === 0 && fx === 0 ? " ll" : ""); e.el.setAttribute("data-h", key); e.el.style.cssText = "left:" + (p.x + p.w * fx) + "px;top:" + (p.y + p.h * fy) + "px";
    }
    // the chosen, shown: the frames (those of a formula being named too: `lit`, `ask`), the heads they run under, the cell in hand
    function paintSel() {
      var L = boxes(), S = sels(), now = cell(cur[0], cur[1]), box = now && holder(now); Array.prototype.forEach.call(sc.querySelectorAll(".gd-cur"), function (x) { if (x !== box) x.classList.remove("gd-cur"); }); if (box) box.classList.add("gd-cur");
      var light = function (th, what, i) { var on = false, all = false; L.forEach(function (b, k) { if (i < b[what + "0"] || i > b[what + "1"]) return; on = true; if (S[k].by === "all" || S[k].by === (what === "c" ? "cols" : "rows")) all = true; }); th.classList.toggle("on", on); th.classList.toggle("all", all); };
      Array.prototype.forEach.call(tbl.querySelectorAll("th[data-col]"), function (th) { light(th, "c", +th.getAttribute("data-col")); });
      Array.prototype.forEach.call(tbl.querySelectorAll("th[data-row]"), function (th) { light(th, "r", +th.getAttribute("data-row")); });
      el.classList.toggle("gd-calm", CALM); el.classList.toggle("gd-typing", typing); if (said.typing) said.typing(typing); el.classList.toggle("gd-touch", finger); frames(); add_up();
    }
    // ---- the line under the sheet: what is chosen, and what it adds up to. Asked once a selection of a sheet's value (never at a scroll), a run
    // of cells at a time where there are many, so the page keeps its turn; what was read of a column is kept by the rules (PORTAL.cells.totals)
    var FIGS = [["sum", "Sum"], ["avg", "Average"], ["count", "Count"], ["lo", "Smallest"], ["hi", "Largest"]], IDS = typeof WeakMap === "function" ? new WeakMap() : null, IDN = 0;
    function add_up() {
      var no = IDS.get(s); if (!no) IDS.set(s, no = ++IDN);
      var S = sels(), n = X.rows(s), L = boxes().map(function (b, i) { return n > 1 && (S[i].by === "cols" || S[i].by === "all") ? Object.assign({}, b, { r0: 1 }) : b; }).filter(function (b) { return b.r0 !== b.r1 || b.r0 !== X.footRow(s); }), key = no + "|" + JSON.stringify(sel.length ? S.map(function (x) { return [x.by, x.a, x.b]; }) : [sel.by, sel.a, sel.b]);      // whole columns: the cells under their headings, as a letter clicked into a formula names them
      if (key === TOT.key) return; TOT.key = key; TOT.n++; clearTimeout(TOT.t);
      var nm = X.says(s, sel), mine = TOT.n, put = function (o, busy) {
        tot.textContent = ""; tot.appendChild(h("span", { cls: "gd-tn" }, [h("span", { text: nm[0] }), nm[1] ? h("span", { translate: "no", text: nm[1] }) : null])); if (busy) { tot.appendChild(h("span", { cls: "gd-tw", text: "Adding up\u2026" })); return; }
        if (o) FIGS.forEach(function (f) { if (kept1()[f[0]] === 0) return; var v = f[0] === "count" ? o.count : o[f[0]]; if (v == null) return; tot.appendChild(h("button", { type: "button", cls: "gd-tv", tabindex: "-1", "data-k": f[0], "data-v": String(v), title: "Copy" }, [h("span", { text: f[1] }), h("b", { translate: "no", text: f[0] === "count" ? Number(v).toLocaleString("en-US") : o.say[f[0]] })])); });
      };
      clearTimeout(hearT); hearT = setTimeout(function () { hear.textContent = ""; if (one()) return; hear.appendChild(h("span", { text: nm[0] })); if (nm[1]) { hear.appendChild(document.createTextNode(" ")); hear.appendChild(h("span", { translate: "no", text: nm[1] })); } }, 400);
      if (one() || !L.length) { put(); return; }      // the total row alone: it is its rows' sum already
      if (P.ledger) P.ledger.did("sheetSum");      // the totals asked once a selection, counted; `sheetRead`: a run of 20,000 cells at most read for them
      var T = X.totals(s, L), more = function () { if (P.ledger) P.ledger.did("sheetRead"); return T.more(20000); }; if (more()) { put(T.sum()); return; }
      put(null, true);
      (function run() { TOT.t = setTimeout(function () { if (mine !== TOT.n) return; var t0 = Date.now(), ok = false; while (!(ok = more()) && Date.now() - t0 < 12); if (ok) put(T.sum()); else run(); }, 0); })();
    }
    // (step XH1) which of them show, chosen by a right click there and kept on this device: { sum: 0 } is one that does not
    function kept1(k, on) { var o = {}; try { o = JSON.parse(localStorage.getItem("portal.sums") || "{}") || {}; if (k) { if (on) delete o[k]; else o[k] = 0; localStorage.setItem("portal.sums", JSON.stringify(o)); } } catch (e) {} return o; }
    tot.addEventListener("contextmenu", function (e) {
      e.preventDefault(); if (!P.ticks) return; var again = function () { TOT.key = ""; add_up(); };      // the app's one list of things to tick; Clear shows all of them again
      P.ticks.open({ at: { x: e.clientX, y: e.clientY }, id: id + "-sums", cls: "gd-pop", label: "What this line says", list: FIGS.map(function (f) { return [f[0], null, f[1]]; }), on: function (k) { return kept1()[k] !== 0; }, toggle: function (k) { kept1(k, kept1()[k] === 0); again(); }, clear: function () { FIGS.forEach(function (f) { kept1(f[0], true); }); again(); }, back: function () { stand(cur[0], cur[1], { keep: true, still: true }); } });
    });
    tot.addEventListener("mousedown", function (e) { e.preventDefault(); });      // the keys stay with the sheet
    tot.addEventListener("click", function (e) {
      var b = e.target.closest("[data-k]"), v = b && b.getAttribute("data-v"); if (!b) return;
      var ok = function () { note.textContent = ""; note.appendChild(h("span", { text: "Copied" })); note.appendChild(h("span", { translate: "no", text: ": " + v })); }, no = function () { note.textContent = "This browser did not let the page copy."; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(ok, no); else no();
    });
    function paint() {
      regroup(); Array.prototype.forEach.call(sc.querySelectorAll("[data-r]"), function (inp) { dress(inp); }); widths(); if (grow()) grow(); mergeLay(); heads(); paintSel();
    }
    // the letters' widths as laid out (a heading changed changes its column's width)
    function widths() { var m = X.cols(s); Array.prototype.forEach.call(top.querySelectorAll("th.gd-cl"), function (th) { var c = +th.getAttribute("data-col"), w = cwPx(c) + "px"; if (th.style.width !== w) th.style.width = w; }); tbl.style.width = (NW + CX[m]) + "px"; }
    // the table drawn again from its sheet: the letters, the headings, the rows in view
    function drawRows() {
      var m = X.cols(s), tr = h("tr", { cls: "gd-el" }, [tieLevels(h("th", { cls: "gd-corner" }, [h("button", { type: "button", cls: "gd-all", tabindex: "-1", title: "Select the whole sheet", "aria-label": "Select the whole sheet" })]))]), c, th;
      var w0 = win, row0; win = colsWin(); row0 = FLT.c != null && w0.join() === win.join() && top.childNodes.length > 1 ? top.lastChild : null;      // the list of a filter stands by its heading's button: the headings stay the elements they are
      for (c = 0; c < m; c++) { if (HID[c]) continue; th = mark(h("th", { cls: "gd-cl" + (c <= FZ ? " gd-stay" + (c === FZ ? " gd-stay1" : "") : "") + (HID[c - 1] && (X.values(s).hc || []).indexOf(c - 1) >= 0 ? " gd-hid" : ""), scope: "col", "data-col": String(c) }, [h("span", { text: F.colAZ(c) })]), "col", c); tiesHere(th, true, c); if (NOTE) noteHead(th, -1, X.colId(s, c)); th.style.width = cwPx(c) + "px"; if (c <= FZ) th.style.left = NW + CX[c] + "px"; tr.appendChild(th); }
      tbl.style.width = (NW + CX[m]) + "px";
      // (step DA4a3: the table keeps its height while its rows are made again, or the scroll would fall back to the first rows)
      tbl.style.minHeight = tbl.offsetHeight + "px"; top.textContent = ""; top.appendChild(tr); top.appendChild(row0 || line(0)); if (row0) { row0.style.height = rhPx(0) + "px"; Array.prototype.forEach.call(row0.querySelectorAll("[data-r]"), function (i) { dress(i); }); } body.textContent = ""; if (cur[0] > 0 && cur[0] < X.rows(s) && LN.has(cur[0])) body.appendChild(line(cur[0])); roll(true); Object.keys(MG).forEach(function (k) { dress(MG[k][0].firstChild.querySelector("[data-r]")); }); tbl.style.minHeight = ""; heads(); paintSel();
    }
    // `still` (a scroll asked for it): the cell in hand is not brought back into view, the reader's scroll stands
    function redraw(still) { var a = active(), caret = a && typing ? [a.selectionStart, a.selectionEnd, a.value] : null; drawRows(); if (a) stand(cur[0], cur[1], { keep: true, caret: caret, still: still }); }
    function show(r, c) {
      if (!sc.clientHeight) return;
      if (r > 0) { var hh = top.offsetHeight, y0 = yOf(r), y1 = endOf(r), see1 = sc.clientHeight - footH(); if (y0 < Y()) toY(y0); else if (hh + y1 > Y() + see1) toY(hh + y1 - see1); }
      if (c <= FZ) return; var hw = heldW(); if (CX[c] - hw < sc.scrollLeft) sc.scrollLeft = CX[c] - hw; else if (NW + CX[c + 1] > sc.scrollLeft + sc.clientWidth) sc.scrollLeft = Math.min(CX[c] - hw, NW + CX[c + 1] - sc.clientWidth);      // one wider than what shows begins at its left edge
    }
    function heldW() { return FZ >= 0 ? CX[FZ + 1] : 0; }      // how wide the column that stays is
    // a merged cell for any place in it; a place that shows for one that is hidden (the way it was going, else the other)
    function home(r, c) { var w = X.merged(s, r, c); return w ? [w[0], w[1]] : [r, c]; }
    function seen(r, c, dr, dc) {
      var n = X.rows(s), m = X.cols(s), i = r, j = c; dr = dr || 1; dc = dc || 1;
      while (i > 0 && i < n && !LN.has(i)) i += dr; if (i >= n) for (i = r; i > 0 && !LN.has(i); i--); while (j >= 0 && j < m && HID[j]) j += dc; if (j < 0 || j >= m) for (j = c; HID[j] && j >= 0 && j < m; j -= dc); return [i, j];
    }
    // one step from a cell, from the far side of a merged one, over what is hidden; past the sheet's edge where there is no more
    function next1(r, c, dr, dc) {
      var w = X.merged(s, r, c), n = X.rows(s), m = X.cols(s); if (w) { r = dr > 0 ? w[0] + w[2] - 1 : dr < 0 ? w[0] : r; c = dc > 0 ? w[1] + w[3] - 1 : dc < 0 ? w[1] : c; }
      r += dr; c += dc; while (dr && r > 0 && r < n && !LN.has(r)) r += dr; while (dc && c >= 0 && c < m && HID[c]) c += dc; return [r, c];
    }
    // a cell with a new line in it is typed in a box of several lines (step XH2), over its cell and as high as its words, at most eight lines in view; left, it is a cell's one field again. Every other cell keeps its field
    function swap(from, to, v) {
      ["data-r", "data-c", "maxlength", "aria-label", "placeholder"].forEach(function (k) { if (from.hasAttribute(k)) to.setAttribute(k, from.getAttribute(k)); }); to.value = v; quiet = true; from.replaceWith(to); quiet = false; return to;
    }
    function asLine(box) { return swap(box, field(+box.getAttribute("data-r"), +box.getAttribute("data-c"), 1), box.value); }
    function asLines(inp, v, a, b) { var x = inp.tagName === "TEXTAREA" ? inp : swap(inp, h("textarea", { cls: "gd-ta", rows: "1" }), v); x.value = v; hold(x); try { x.setSelectionRange(a, b == null ? a : b); } catch (e) {} high(x); return x; }
    // its row is as high as its words while they are typed, as it will be once they are kept; a row sized by hand keeps its height and the box stands over the rows under it
    function high(x) { x.style.height = "0"; x._h = Math.min(x.scrollHeight, 160); x.style.height = x._h + "px"; if (grow()) { grow(); show(cur[0], cur[1]); paintSel(); } }
    // a cell taken in hand: it has the keys. Touched by a finger it brings no keyboard up until it is edited (a second tap)
    function hold(to) { quiet = true; if (finger && !typing) to.setAttribute("inputmode", "none"); else to.removeAttribute("inputmode"); try { to.focus({ preventScroll: true }); } catch (e) { to.focus(); } quiet = false; }
    // stand on a cell: brought into view first, so that it is an element; o { keep: what is chosen stays, caret: the typing goes on }
    function stand(r, c, o) {
      o = o || {}; WORN = null; r = Math.max(0, Math.min(X.rows(s) - 1, r)); c = Math.max(0, Math.min(X.cols(s) - 1, c)); cur = seen(r, c); cur = home(cur[0], cur[1]); r = cur[0]; c = cur[1];
      if (!o.still) show(r, c); var w = colsWin(); if (w[0] !== win[0] || w[1] !== win[1]) drawRows(); else roll();
      var to = cell(r, c); if (!to && !o.still) { drawRows(); to = cell(r, c); } if (!to) return;
      if (to.tagName === "TEXTAREA" && !o.caret) to = asLine(to);
      hold(to); if (SHUT) { typing = false; if (!o.keep) sel = X.select(s, null, { cell: [r, c] }); paintSel(); return; }
      if (o.caret) { typing = true; if (/\n/.test(o.caret[2])) to = asLines(to, o.caret[2], o.caret[0], o.caret[1]); else to.value = o.caret[2]; try { to.setSelectionRange(o.caret[0], o.caret[1]); } catch (e) {} } else { typing = false; to.value = raw(r, c); to.select(); }
      if (!o.keep) sel = X.select(s, null, { cell: [r, c] });
      paintSel();
    }
    // (step OE1) one cell chosen where looks go on whole columns: its column is, the cell stays the one in hand and its place is where a range is drawn from
    function ofCol() { if (!LOOKS || drag || Array.isArray(sel) || sel.by !== "cells" || !cur[0] || !one() || X.takes(s, cur[1])) return false; sel = X.select(s, null, { col: cur[1] }); return (OFCOL = true); }
    // (step OE1) a column's name typed where it stands, by the app's one way to name (PORTAL.inplace): a double click on it, or F2; every reader follows by the column's key.
    // `desc.name(number, words)` -> { t, why }: the name as it is kept, or why it cannot be given. A step of Undo as every act
    var NAMING = null;
    function nameIt(c) {
      var i = cell(0, c), n = i && i.closest(".gd-nm"), id = X.colId(s, c), q; if (!n || !desc.name) { shutTo(); return; } if (NAMING) return; hush(); if (CALM) CALM = false;
      NAMING = P.inplace.edit(n, { was: String(X.shows(s, 0, c)), over: n, max: 60, id: desc.id + "-name", cls: "gd-in", label: "The column\u2019s name", keep: function (v) { q = desc.name(id, v); for (c = 0; c < X.cols(s) - 1 && X.colId(s, c) !== id; c++); return !q.why && act({ k: "put", at: [0, c], t: q.t, name: 1 }); }, empty: function (w) { q = { why: w }; },
        done: function (kept, key) { NAMING = null; if (key) stand(0, c, { still: true }); if (q && q.why) once(q.why); } });
    }
    function ofCell() { if (OFCOL && !Array.isArray(sel) && sel.by === "cols") sel = X.select(s, null, { cell: cur }); OFCOL = false; }
    function told(how) { var stay = HELD && how === "key"; if (!stay) { HELD = false; hush(); } MOVED = false; OFCOL = OFCOL && !Array.isArray(sel) && sel.by === "cols" && sel.a[1] === cur[1] && sel.b[1] === cur[1]; if (ofCol()) { paintSel(); if (!stay) once(ONCOL); } if (CALM) { CALM = false; paintSel(); } if (said.select) said.select(how); }
    // (step TE2d) the line of totals follows what was changed, a moment after the last key
    var footT = 0; function tell() { if (desc.foot) { clearTimeout(footT); footT = setTimeout(function () { if (el.isConnected) footAsk(); }, 180); } if (said.change) said.change(); }
    // the choice kept inside what the sheet has and shows. Where it had to move (a filter leaves the cell in hand out, Apply again, a cross, Undo) the place is told, once: by who
    // called where that one says it, else as soon as this task is done
    function fix() {
      var was = JSON.stringify([cur, sel]); fixed(); if (JSON.stringify([cur, sel]) === was || MOVED) return; MOVED = true; Promise.resolve().then(function () { if (MOVED && el.isConnected) told(); });
    }
    function shown1(b) { var r = b.r0, c = b.c0; while (r <= b.r1 && r && !LN.has(r)) r++; while (c <= b.c1 && HID[c]) c++; return r <= b.r1 && c <= b.c1; }
    function fixed() {
      var n = X.rows(s) - 1, m = X.cols(s) - 1, p = function (a) { return [Math.max(0, Math.min(n, a[0])), Math.max(0, Math.min(m, a[1]))]; };
      var fit = function (x) { return { by: x.by, a: p(x.a), b: p(x.b) }; }; sel = Array.isArray(sel) ? sel.map(fit) : fit(sel); cur = p(cur); var K = X.runs(s); if (K && ![].concat(X.box(s, sel)).some(function (b) { return K.many(b.r0, b.r1) > 0; })) sel = X.select(s, null, { cell: seen(cur[0], cur[1]) }); if (![].concat(X.box(s, sel)).some(shown1)) sel = X.select(s, null, { cell: seen(cur[0], cur[1]) }); cur = seen(cur[0], cur[1]);      // (step GR1) what was chosen went out of sight whole, by whatever act: the cell in hand, the panel, a copy and Delete mean one that shows
      cur = home(cur[0], cur[1]);
    }
    // a formula's result or a cell typed may move lines (a filter, a group): then the sheet is drawn again in the next frame, the cell in hand kept
    // (step FN2) a formula typed to its end gets the rows its answer lacks, in the same step of Undo
    function rooms() { var g = LOOKS || READ || DOC ? s : X.act(s, { k: "room" }); if (g === s) return false; X.asOne(was0 || s, g); PEND.push({ all: true }); VER.set(g, {}); s = g; return true; }
    function settle() { var was = LN.p, grew = rooms(); lay(); paint(); if (grew || LN.p !== was) requestAnimationFrame(function () { if (el.isConnected) { fix(); redraw(true); } }); }
    function commit() { var w = dirty && was0 ? X.footTyped(was0, s) : ""; typing = false; if (dirty) settle(); if (w) note.textContent = w; }
    // one act of PORTAL.cells: a step of the line of Undo, the sheet drawn where it changed, what it could not do said in words
    var WHOLE = { insert: 1, "delete": 1, move: 1, size: 1, paste: 1, fill: 1, carry: 1, lay: 1, take: 1, merge: 1, split: 1, hide: 1, show: 1, group: 1, tie: 1, untie: 1, fold: 1, filter: 1, sort: 1, set: 1, once: 1, parts: 1 }, LINED = { insert: 1, "delete": 1, move: 1, sort: 1, take: 1, once: 1, parts: 1 };
    // `a` one act, or a list of them in their order (one act a range): one step of the line of Undo either way
    // (step TE2d) read, a key typed, a paste, a cut: said in a quiet line, `desc.why` how the cells are opened
    function shutTo() { HELD = true; if (!LOOKS && P.shell.say && window.innerWidth <= 640) TOLD = P.shell.say(desc.why ? desc.why() : ""); /* on a phone that line lies behind the bar at the foot */ once(desc.why ? desc.why() : ""); if (desc.out) { note.textContent = ""; note.appendChild(h("span", { text: desc.why() })); note.appendChild(desc.out()); } if (said.typed) said.typed(); return false; }
    // (step OE1) a cell of a column a formula makes, in a sheet that takes looks alone: its formula is written in the row over the sheet (`said.formula`), a value typed in it says why not
    function opens1(k) { if (!LOOKS || !cur[0] || !X.takes(s, cur[1]) || !said.formula) return shutTo(); if (k === "" || k === "F2" || k === "=") said.formula(k); else once(X.why(s, { k: "put", at: cur, t: k })); return false; }
    function unordered() { ORD = DOC = null; st.key = -1; st.then = []; }      // such a formula reads the rows as they stand in the source: an order to look at ends
    // such a line stands until the reader's next act: a press in the sheet, a cell chosen by the keys, another order of the rows
    var HELD = false;      // (step OE1) a refusal: it stays as the keys move on, too
    var ONCE = false; function once(t) { note.textContent = t; ONCE = true; } function hush() { if (ONCE) { ONCE = false; note.textContent = desc.note || ""; } }
    // (step FN2) a cell another one's formula fills is typed in nowhere: the line says whose it is, with a button that goes to that formula
    function goes(t, at) { HELD = true; once(t); note.textContent = ""; note.appendChild(h("span", { text: t })); var b = h("button", { type: "button", cls: "ds-out", id: desc.id + "-owner", text: "Go to " + F.addr(at[0], at[1]) }); b.addEventListener("click", function () { choose(at[0], at[1]); stand(at[0], at[1]); }); note.appendChild(b); }
    function belongs() { var at = READ || !X.lies(s, cur[0], cur[1]) ? null : X.owner(s, { k: "put", at: cur, t: "0" }); if (!at) return false; goes(X.why(s, { k: "put", at: cur, t: "0" }), at); return true; }
    // (step OE1) where looks go on whole columns: rows chosen take none, said why; a range is its columns from the look on
    var WORNS = { look: 1, colour: 1, nf: 1, border: 1, cv: 1, clear: 1 };
    function rowed() { return LOOKS && sels().some(function (x) { return x.by === "rows" && Math.max(x.a[0], x.b[0]) > 0; }); }
    function wide1() { if (!sels().some(function (x) { return x.by === "cells" && Math.max(x.a[0], x.b[0]) > 0; })) return; var l = sels().map(function (x) { return x.by === "cells" && Math.max(x.a[0], x.b[0]) > 0 ? X.select(s, X.select(s, null, { col: x.a[1] }), { col: x.b[1], shift: true }) : x; }); sel = Array.isArray(sel) ? l : l[0]; }
    function act(a, o) {
      // the name a column put in there has until it is given one, and the frames of the one its formula proposes, as the reader reads them
      if (LOOKS && P.shell && P.shell.lang && P.shell.lang.word) a = (Array.isArray(a) ? a : [a]).map(function (x) { var say = function (f) { return P.shell.lang.word(f, P.shell.lang.now()); }; return x && x.k === "insert" && x.what === "col" ? Object.assign({}, x, { word: say("New column") }) : x && (x.k === "put" || x.k === "edit") ? Object.assign({}, x, { say: say }) : x; });
      if (READ) return shutTo(); o = o || {}; var l = Array.isArray(a) ? a : [a], why = "", to = s, whole = false, lined = false, from = s, step1 = now(), D = DOC, x0;
      if (rowed() && (why = l.map(function (x) { return WORNS[x.k] && (x.k !== "clear" || x.what === "look") ? X.why(s, Object.assign({}, x, { rows: 1 })) : ""; }).filter(Boolean)[0])) { once(why); HELD = true; return false; }
      if (DOC && l.some(function (x) { return X.grows(s, x) === ""; })) { to = DOC; D = null; unordered(); whole = true; }
      l.forEach(function (x) { var w = X.why(to, x), y = X.act(to, x); why = why || w; if (y === to) return; PEND.push(fitOps(x, to)); if (WHOLE[x.k] || X.rows(y) !== X.rows(to) || X.cols(y) !== X.cols(to)) whole = true; if (LINED[x.k]) lined = true; to = y; if (D) D = X.act(D, x); if (P.ledger) P.ledger.did("sheetAct"); });
      if (to === s) { if (why) { x0 = l.map(function (x) { return X.owner(s, x); }).filter(Boolean)[0]; if (x0) goes(why, x0); else note.textContent = why; } return false; } HELD = false; if (l.length > 1) { X.asOne(s, to); if (D) X.asOne(DOC, D); }
      if (CLIP && !o.clip) CLIP.on = false; if (!o.typed && !o.clip && !o.list && l.every(function (x) { return AGAIN[x.k] && !x.by; })) LASTED = l;      // (step XH1) a change ends the moving line; what F4 does again
      // one entry, one step, however slowly it is typed: from its first key to the Enter that ends it, with the row that Enter adds (`join`; step WC1)
      stepped(!(o.join || (o.typed && typing && LINE.since(from0) > 0)) && LINE.push(step1, o.burst ? { burst: o.burst } : undefined), !l.every(function (x) { return NOFIT[x.k]; })); s = to; if (D && footed1(D, X.rows(DOC))) s = X.picked(D, ORD, true); DOC = D; if (LOOKS && l.some(function (x) { return WORNS[x.k]; })) wide1(); stands1(from, o.by, !l.every(function (x) { return NOFIT[x.k]; })); VER.set(s, lined ? {} : VER.get(from));      // a sheet whose lines are where they were has the same mark: what was copied can still be laid with its formulas
      if (o.typed) dirty = true; else { if (!o.join && l.every(function (x) { return x.k === "insert" && x.what === l[0].what; })) taken(l); lay(); fix(); if (whole || LN.p) redraw(o.still); else paint(); TURND = desc.turned ? desc.turned(from, s, l) : ""; note.textContent = why || X.footTyped(from, s) || TURND || l.map(function (x) { return X.copied(from, x); }).filter(Boolean)[0] || desc.note; }
      tell(); return true;
    }
    // what was just put in is what is chosen, all of it and only it, wherever it was put in from: whole rows (columns) where whole ones were chosen, else the chosen cells' part of them; the
    // first of them has the keys, so what is typed or taken out next never meets a line that was there (step WC1)
    function taken(l) {
      var row = l[0].what !== "col", k = row ? 0 : 1, runs = [], b = lastBox(), all = sels().every(function (x) { return x.by === (row ? "rows" : "cols"); });
      l.forEach(function (x) { var n = Math.max(1, x.n | 0), at = +x.at; runs.forEach(function (q) { if (q[0] >= at) { q[0] += n; q[1] += n; } }); runs.push([at, at + n - 1]); }); runs.sort(function (p, q) { return p[0] - q[0]; });
      sel = runs.map(function (q) { var a = {}, z = { shift: true }; if (all) { a[l[0].what] = q[0]; z[l[0].what] = q[1]; } else { a.cell = row ? [q[0], b.c0] : [b.r0, q[0]]; z.cell = row ? [q[1], b.c1] : [b.r1, q[1]]; } return X.select(s, X.select(s, null, a), z); });
      cur = cur.slice(); cur[k] = runs[0][0]; if (sel.length < 2) sel = sel[0];
    }
    // ---- (step XH1) the everyday habits. The last act done again on what is chosen now (F4): a look, a form, lines, a mass edit, a merge, lines put in, taken out, sized or hidden
    var AGAIN = { look: 1, colour: 1, nf: 1, border: 1, clear: 1, edit: 1, merge: 1, split: 1, insert: 1, "delete": 1, size: 1, hide: 1 }, LASTED = null;
    function again1() {
      if (!LASTED) return; var L = boxes(), a = LASTED[0], runs1 = function (what) { return X.lines(s, sel, what).reverse(); }, by = { insert: function (p) { return { at: p[0], n: p[1] - p[0] + 1 }; }, "delete": function (p) { return { from: p[0], to: p[1] }; }, size: function (p) { return { from: p[0], to: p[1] }; } }[a.k];
      if (act(by ? runs1(a.what).map(function (p) { return Object.assign({}, a, by(p)); }) : LASTED.map(function (x) { return Object.assign({}, x, { box: L.length > 1 ? L : L[0] }); }))) { stand(cur[0], cur[1], { keep: true, still: true }); told("key"); }
    }
    function lined(what, one1, many) { var n = X.lines(s, sel, what).reduce(function (k, p) { return k + p[1] - p[0] + 1; }, 0); return n > 1 ? n.toLocaleString("en-US") + " " + many : one1; }      // "3 rows above"
    // (step XH1) after an act asked for from outside the sheet (a tile of the panel, the quick bar, a menu's line, Undo's button) the keys are the cell in hand's again, here once for
    // all of them: Undo, the arrows and typing go on at once. A field that is typed in, a window or a menu still open keeps them, and so does a button the reader came to by the keys
    // (`WORN`: the cell in hand then shows what the act gave it, a form of a figure say, not what is typed in it, until it is typed in or another cell is chosen)
    var WORN = null;
    function keysBack(done, sure) {
      if (!READ) setTimeout(function () {
        if (!el.isConnected || typing || asking) return; var a = document.activeElement; while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement;
        if (a && a !== document.body && a !== document.documentElement && (a.closest(".mn,dialog,[role=dialog]") || !sure && (KEYED || el.contains(a) && a.hasAttribute("data-r") || a.matches("input:not([type=checkbox]):not([type=radio]),textarea,select,[contenteditable]")))) return;
        stand(cur[0], cur[1], { keep: true, still: true }); a = active(); if (a) { WORN = cur.join(); dress(a); a.select(); }
      }, 0); return done;
    }
    // whole rows or columns put in before those chosen, as many as they are, or taken out; with cells alone chosen it is asked which
    function lineKeys(more) {
      var S = sels(), by = S.every(function (x) { return x.by === "rows"; }) ? "row" : S.every(function (x) { return x.by === "cols"; }) ? "col" : "", go = function (what) {
        if (act(X.lines(s, sel, what).reverse().map(function (p) { return more ? { k: "insert", what: what, at: p[0], n: p[1] - p[0] + 1 } : { k: "delete", what: what, from: p[0], to: p[1] }; }))) { stand(cur[0], cur[1], { keep: true, still: true }); told("key"); }
      };
      if (by) { go(by); return; } var i = cell(cur[0], cur[1]); if (!i) return;
      P.menu.open({ by: i, id: id + "-ask", label: more ? "Put in" : "Take out", rows: [["row", more ? lined("row", "Row above", "rows above") : "Delete the row"], ["col", more ? lined("col", "Column left", "columns left") : "Delete the column"]].map(function (q) { return { t: q[1], fn: function () { go(q[0]); } }; }), back: function () { stand(cur[0], cur[1], { keep: true, still: true }); } });
    }
    // the rows or the columns of what is chosen hidden, or shown again where some are hidden among them or right beside them
    function hideKeys(what, show1) {
      var L = X.lines(s, sel, what), n = what === "col" ? X.cols(s) : X.rows(s), box1 = function (p) { return what === "col" ? { r0: 0, r1: X.rows(s) - 1, c0: p[0], c1: p[1] } : { r0: p[0], r1: p[1], c0: 0, c1: X.cols(s) - 1 }; };
      if (READ) { if (what === "col" && said.look) said.look({ k: show1 ? "show" : "hide", ids: L.reduce(function (o, p) { for (var c = Math.max(0, p[0] - (show1 ? 1 : 0)); c <= Math.min(n - 1, p[1] + (show1 ? 1 : 0)); c++) if (!!HID[c] === !!show1) o.push(X.colId(s, c)); return o; }, []) }); else shutTo(); return; }
      if (act(L.map(function (p) { return { k: show1 ? "show" : "hide", what: what, box: box1(show1 ? [Math.max(0, p[0] - 1), Math.min(n - 1, p[1] + 1)] : p), head: 1 }; }))) { fix(); stand(cur[0], cur[1], { keep: true, still: true }); told("key"); }
    }
    // a double line between two letters (two numbers) pressed twice: what is hidden there shows again
    function unhide(e) {
      var th = Array.prototype.filter.call(tbl.querySelectorAll("th.gd-hid"), function (x) { var q = x.getBoundingClientRect(); return x.hasAttribute("data-col") ? e.clientY >= q.top && e.clientY < q.bottom && e.clientX >= q.left && e.clientX < q.left + 8 : e.clientX < q.right && e.clientY >= q.top && e.clientY < q.top + 7; })[0]; if (!th) return false;
      var col = th.hasAttribute("data-col"), z = +th.getAttribute(col ? "data-col" : "data-row") - 1, a = z, ids = []; if (col) while (a >= 0 && HID[a] && (X.values(s).hc || []).indexOf(a) >= 0) { ids.push(X.colId(s, a)); a--; } else while (a > 0 && !LN.has(a)) a--;
      if (READ) { if (col && said.look) said.look({ k: "show", ids: ids }); else shutTo(); return true; }
      act({ k: "show", what: col ? "col" : "row", box: col ? { r0: 0, r1: X.rows(s) - 1, c0: a + 1, c1: z } : { r0: a + 1, r1: z, c0: 0, c1: X.cols(s) - 1 } }); told(); return true;
    }
    // the filters' buttons taken off the headings, and every filter with them; again, and the buttons stand there again (for the visit)
    function filtersKey() {
      var off = !el.classList.contains("gd-nofl"); el.classList.toggle("gd-nofl", off); if (off && READ && narrowedBy()) { st.filters = {}; st.only = null; work(); if (said.only) said.only(); } else if (off && !READ && flt.hidden === false) lift(null);
      once(off ? "Filters are off. Ctrl+Shift+L brings them back." : "Filters are on.");
    }
    // a column copied by its letter with Ctrl held (a row by its number): put in between where it is dropped
    function copyLines(what, from, to, at) {
      var n = to - from + 1, f = at <= from ? from + n : from, N = X.rows(s) - 1, M = X.cols(s) - 1, b = function (a) { return what === "col" ? { r0: 0, r1: N, c0: a, c1: a + n - 1 } : { r0: a, r1: a + n - 1, c0: 0, c1: M }; }; if (at > from && at <= to) at = to + 1;
      if (!act([{ k: "insert", what: what, at: at, n: n }, { k: "carry", from: b(f), to: b(at), copy: 1 }])) return false;
      sel = what === "col" ? { by: "cols", a: [0, at], b: [N, at + n - 1] } : { by: "rows", a: [at, 0], b: [at + n - 1, M] }; stand(sel.a[0], sel.a[1], { keep: true, still: true }); return true;
    }
    // where chosen cells dragged with Shift would be put in: before or after the cell under the pointer, by the edge of it that is nearest (`what`: rows or columns move on)
    function gapAt(E, p, b) {
      var v = view(), x = E.clientX - v.l + sc.scrollLeft, y = E.clientY - v.t + Y(), up1 = p[0] ? y - yOf(p[0]) : 1e6, dn = (p[0] ? endOf(p[0]) : 0) - y, lf = x - CX[p[1]], rt = CX[p[1] + 1] - x, row = Math.min(up1, Math.abs(dn)) <= Math.min(lf, rt), n = X.rows(s), m = X.cols(s);
      return row ? { what: "row", at: Math.max(1, up1 < dn ? p[0] : p[0] + 1), to: Math.max(0, Math.min(m - 1 - b.c1 + b.c0, p[1] - drag.dc)) } : { what: "col", at: lf < rt ? p[1] : p[1] + 1, to: Math.max(0, Math.min(n - 1 - b.r1 + b.r0, p[0] - drag.dr)) };
    }
    function put_in(b, g, copy) {
      var q = X.between(s, b, { what: g.what, at: g.at, to: g.to, copy: copy }); if (q.why) { note.textContent = q.why; return; } if (q.same) return; became(q.to); VER.set(s, {}); redraw(true);
      sel = { by: "cells", a: [q.box.r0, q.box.c0], b: [q.box.r1, q.box.c1] }; stand(q.box.r0, q.box.c0, { keep: true }); note.textContent = copy ? "Copied in between." : "Moved in between.";
    }
    // the word of the column offered as its first letters are typed (PORTAL.cells `wordFor`): the rest of it stands chosen behind the caret, so going on typing writes over it and Delete
    // takes it away; Enter or Tab takes it, written as it stands in the column
    var OFFER = null;
    function offered(inp, e) {
      OFFER = null; var t = inp.value, w; if (!e || !/^insertText$/.test(e.inputType || "") || e.isComposing || t[0] === "=" || inp.selectionStart !== t.length) return t; w = !P.grid.guesses() || fig(kindAt(cur[1])) ? "" : X.wordFor(s, cur[0], cur[1], t); if (!w) return t;
      inp.value = t + w.slice(t.length); try { inp.setSelectionRange(t.length, w.length); } catch (x) {} OFFER = { v: inp.value, w: w }; return inp.value;
    }
    function takeOffer(inp) { var o = OFFER; OFFER = null; if (o && typing && inp.value === o.v && o.v !== o.w) { inp.value = o.w; act({ k: "put", at: cur.slice(), t: o.w }, { typed: true }); } }
    function stands1(from, by, words) { by = by || (words ? plainer(SO.get(from)) : SO.get(from)); if (by) SO.set(s, by); }      // which column the rows were last put in order by goes along with the sheet; Undo gives back the one before
    // which steps of the line changed a cell's words, a row or a column, and not a look alone (`worded()`: a figure kept from a file says that it does not
    // follow what is changed here only once something it could read was changed, never after bold alone: the coordinator's hand press, F130)
    var WSTEP = [], PUSHED = 0; function stepped(took, words) { if (took) { PUSHED = Date.now(); WSTEP.length = Math.max(0, LINE.size() - 1); WSTEP.push(!!words); } else if (words && LINE.size()) WSTEP[LINE.size() - 1] = true; }
    // a sheet several acts made elsewhere (a replace of every one found, in runs; what was kept unsaved): laid as one act is
    function became(to, trail) {
      commit(); if (to === s) return false; PEND.push({ all: true }); if (!trail) X.asOne(DOC || s, to);
      if (trail && trail.length) trail.forEach(function (t) { var a = DOC ? null : t.at; LINE.push({ s: t.s, sel: a ? X.select(t.s, null, { cell: a }) : sel, cur: a || cur, doc: t.s, ord: null, at: Date.now() }); stepped(true, true); }); else stepped(LINE.push(now()), true);      // (`trail`, step SV1: the steps that made it, each a step of Undo, each the sheet itself: `back` puts it in the order that stands)
      VER.set(to, VER.get(s)); var from = s; if (DOC) { DOC = to; s = X.picked(to, ORD, true); } else s = to; stands1(from); lay(); fix(); redraw(true); note.textContent = desc.note; if (P.ledger) P.ledger.did("sheetAct"); tell(); return true; }
    // a cell chosen while another field has the keys: brought into view, never taken in hand
    function choose(r, c) { commit(); if (X.ties(s).r.length || X.ties(s).c.length) tieShow(r, c); trail = null; cur = seen(r, c); cur = home(cur[0], cur[1]); r = cur[0]; c = cur[1]; sel = X.select(s, null, { cell: cur }); show(r, c); var w = colsWin(); if (w[0] !== win[0] || w[1] !== win[1] || !cell(r, c)) drawRows(); else roll(); paintSel(); told(); }
    function back(p) { if (!p) return false; if (CLIP) CLIP.on = false; PEND.push({ all: true }); if (DOC) footed1(p.doc || p.s, X.rows(DOC)); s = p.s; sel = p.sel; cur = p.cur; if (LOOKS && ORD && X.growing(p.doc || s).length) unordered(); if (LOOKS && p.ord !== ORD) s = ORD ? X.picked(p.doc || s, ORD, true) : p.doc || s; DOC = ORD ? p.doc || p.s : null; typing = false; trail = null; lay(); fix(); redraw(); note.textContent = desc.note; tell(); told(); return true; }
    // The sheet's line and the place's own step as one (a data source's tabs keep a line of their own: point D12, the hand press's F126 and
    // F127). `said.undone(at)`: the place takes back what it did after the sheet's last step, of `at`; `said.redone(at, pushed)`: it gives again
    // what it took back after the sheet's last step taken back, and after the sheet's last new step; `said.pushed()`: when the place last
    // took a new step, which lets go what the sheet took back before it. So the last act goes first, always, whichever line holds it
    function stepBack() { var t = LINE.top(); return said.undone && said.undone(t ? t.at || 0 : 0) ? true : back(LINE.undo(now)); }
    function stepFore() {
      var nx = LINE.next(), at = nx ? nx.at || 0 : 0; if (said.redone && said.redone(at, PUSHED)) return true;
      if (nx && said.pushed && at <= said.pushed()) { LINE.cut(); return false; } return back(LINE.redo(now));
    }
    function now() { return { s: s, sel: sel, cur: cur, doc: DOC, ord: ORD, at: Date.now() }; }      // `at`: when the step was taken (on the line of Undo), or taken back (on the line of Redo)
    // the caret of another field (the formula bar, a field of the side panel) leaves it before another cell is chosen: what it holds goes where it was meant
    function leave() { var root = el.getRootNode ? el.getRootNode() : document; [root, document].forEach(function (R) { var a = R.activeElement; if (a && a !== document.body && a !== root.host && !el.contains(a) && a.blur) a.blur(); }); }
    // chosen by a click, a head or the keys: `how` as PORTAL.cells.select takes it, `add` a range of its own beside those chosen
    function pick(how) {
      leave(); var x = X.select(s, how.shift ? lastSel() : null, how), fc = X.cols(s) <= 40 ? 0 : colAt(sc.scrollLeft); typing = false; trail = null;
      if (how.shift) setLast(x); else {
        sel = how.add ? sels().concat([x]) : x; var c = how.cell ? x.a : how.col != null ? [0, x.a[1]] : how.row != null ? [x.a[0], fc] : [0, fc], to;
        if (how.cell) stand(c[0], c[1], { keep: true }); else { cur = c; to = cell(c[0], c[1]); if (to) { hold(to); if (!SHUT) { to.value = raw(c[0], c[1]); to.select(); } } }
      }
      paintSel(); if (!drag) told();
    }
    // the cell in hand edited where it stands (a double click, F2, a second tap): the caret where it was pressed, else at the end; Escape gives its words back
    var from0 = 0;
    function begin() { typing = true; WORN = null; was0 = s; last = null; OFFER = null; if (CLIP) CLIP.on = false; from0 = LINE.mark(); LINE.calm(); }
    function editCell(e) {
      var to = cell(cur[0], cur[1]), at = null, p; if (!to || belongs()) return; if (finger) to.blur(); begin(); if (/\n/.test(raw(cur[0], cur[1]))) { at = raw(cur[0], cur[1]).length; asLines(to, raw(cur[0], cur[1]), at); paintSel(); return; } hold(to); to.value = raw(cur[0], cur[1]); at = to.value.length;
      if (e && document.caretPositionFromPoint) { try { p = document.caretPositionFromPoint(e.clientX, e.clientY, { shadowRoots: [el.getRootNode()] }); if (p && p.offsetNode === to) at = p.offset; } catch (x) {} }
      try { to.setSelectionRange(at, at); } catch (x) {} paintSel();
    }
    // words written where the caret stands in the cell being typed in: a new line (Alt and Enter), words pasted that have one
    function addText(t) {
      var i = active(), a, v; if (!i) return; OFFER = null; a = i.selectionStart; v = i.value.slice(0, a) + t + i.value.slice(i.selectionEnd);
      i = asLines(i, v, a + t.length); last = null; act({ k: "put", at: cur.slice(), t: v, was: was0, hold: 1 }, { typed: true }); paintSel();
    }
    // a formula typed in the cell in hand takes cells by a click and a drag, as the formula bar does and by its one rule of where a name can go
    // (PORTAL.formula.insert): `last` the span of the name a click just wrote, which the next click replaces; null: no name can go there
    var last = null;
    function naming() {
      var i = active(), v = i && i.value, a = i && i.selectionStart, at; if (!typing || !i || !/^=/.test(v) || a == null) return null;
      at = { text: v.slice(0, a) + v.slice(i.selectionEnd), caret: a, last: a === i.selectionEnd ? last : null }; return F.insert(at.text, at.caret, "A1", at.last) ? at : null;
    }
    function named(at, b) {
      var r = F.insert(at.text, at.caret, F.nameOf(b), at.last), i = active(); if (!r || !i) return;
      i.value = r.text; i.setSelectionRange(r.caret, r.caret); act({ k: "put", at: cur.slice(), t: r.text, hold: 1 }, { typed: true }); last = r.span;
    }
    function hit(t, e) {
      if (!t || !t.closest) return null;
      var mg = t.closest(".gd-mg"); if (mg) return { cell: mg.getAttribute("data-rc").split(",").map(Number) };
      if (t.closest(".gd-la,.gd-lb,.gd-lh,.gd-lc")) return e ? { cell: place(e.clientX, e.clientY) } : null;
      var th = t.closest("th[data-col],th[data-row]"), td = t.closest("td"), inp = td && td.querySelector("[data-r]");
      if (t.closest(".gd-corner")) return { all: true };
      if (th) return th.hasAttribute("data-col") ? { col: +th.getAttribute("data-col"), th: th } : { row: +th.getAttribute("data-row"), th: th };
      return inp ? { cell: rc(inp) } : null;
    }
    // where a point of the screen is on the sheet, by how the sheet is laid and never by what is drawn there: a drag goes on past an edge
    function colAt(x) { var lo = 0, hi = X.cols(s) - 1, mid; while (lo < hi) { mid = (lo + hi + 1) >> 1; if (CX[mid] <= x) lo = mid; else hi = mid - 1; } return lo; }
    function lineAt(y) { var lo = 0, hi = LN.n - 1, mid; while (lo < hi) { mid = (lo + hi + 1) >> 1; if (topOf(mid) <= y) lo = mid; else hi = mid - 1; } return Math.max(0, lo); }
    function rowAt(y) { var i = lineAt(y), j = i, r; if (!LN.n) return 0; for (; i < LN.n; i++) if (typeof (r = LN.row(i)) === "number") return r; for (; j >= 0; j--) if (typeof (r = LN.row(j)) === "number") return r; return 0; }      // on a group's own line: its first row that shows, else the next
    function view() { var q = sc.getBoundingClientRect(), y = q.top + sc.clientTop, x = q.left + sc.clientLeft; return { l: x + NW, r: Math.min(x + sc.clientWidth, window.innerWidth), n: y + headH() - rhPx(0), t: y + headH(), b: Math.min(y + sc.clientHeight - footH(), window.innerHeight) }; }
    function place(x, y) {
      var v = view(), dx = Math.max(v.l, Math.min(v.r - 1, x)) - v.l, c = colAt(dx < heldW() ? dx : dx + sc.scrollLeft);
      var r = y < v.t ? (!sc.scrollTop || (drag ? drag.top : y >= v.n) ? 0 : rowAt(Y())) : rowAt(Math.min(v.b - 1, y) - v.t + Y()); return drag && drag.k === "heads" ? [r, c] : home(r, c);      // (whole columns or rows drawn over: the one under the pointer, whatever is merged across them)
    }
    // what was pointed at is chosen, unless it stands inside what is chosen already
    function into(x) {
      var held = function (by, i, a, z) { return sels().some(function (q) { var b = X.box(s, q); return (q.by === by || q.by === "all") && i >= b[a] && i <= b[z]; }); }; leave();
      if (x.all) { if (!sels().some(function (q) { return q.by === "all"; })) pick({ all: true }); }
      else if (x.col != null) { if (!held("cols", x.col, "c0", "c1")) pick({ col: x.col }); }
      else if (x.row != null) { if (!held("rows", x.row, "r0", "r1")) pick({ row: x.row }); }
      else if (!inAny(x.cell[0], x.cell[1])) pick({ cell: x.cell });
    }
    // what a cell draws and is pressed (step TE2b): the list of the cell in hand, a tick, a group's button
    function listAt(p) { var r = DV[p[1]], B = r && r.k === "list" ? X.body(s) : null; return B && p[0] >= Math.max(1, B[0]) && p[0] < B[1] ? r : null; }
    function tickAt(p) { return !!DV[p[1]] && DV[p[1]].k === "tick" && p[0] > 0 && X.tells(s, p[0], p[1]).tick != null; }
    function tick1() { act({ k: "put", at: cur.slice(), t: X.tells(s, cur[0], cur[1]).tick ? "FALSE" : "TRUE" }); stand(cur[0], cur[1], { keep: true, still: true }); told(); }
    function shut(key) { var l = (X.values(s).gb.shut || []).slice(), i = l.indexOf(key); if (i < 0) l.push(key); else l.splice(i, 1); if (READ) { s = S0 = X.act(S0, { k: "group", shut: l.length ? l : null }); if (FIT_OF) FIT_OF.set(s, FIT); lay(); fixed(); redraw(true); return; } act({ k: "group", shut: l.length ? l : null }, { still: true }); told(); }
    function list1() {
      var at = cur.slice(), r = listAt(at), by = OVER.ddbody || OVER.ddbodyL, now = val(at[0], at[1]).trim().toLowerCase(), put = function (w) { return function () { act({ k: "put", at: at, t: w }); stand(at[0], at[1]); told(); }; }; if (!r || !by) return;
      P.menu.open({ by: by.el, side: "end", cls: "gd-list", label: "Choose from the list", rows: r.v.map(function (w) { return { t: w, own: true, on: w.toLowerCase() === now, fn: put(w) }; }).concat([null, { t: "Empty the cell", fn: put("") }]), back: function () { stand(at[0], at[1], { keep: true, still: true }); } });
    }
    function menu(x, y) { commit(); if (said.menu) said.menu({ x: x, y: y }); }
    // the fill handle drawn from a box to a cell: down or up, right or left, whichever is further
    function fillBox(f, r, c) {
      var dv = r > f.r1 ? r - f.r1 : r < f.r0 ? f.r0 - r : 0, dh = c > f.c1 ? c - f.c1 : c < f.c0 ? f.c0 - c : 0;
      if (!dv && !dh) return null;
      return dv >= dh ? { r0: Math.min(r, f.r0), r1: Math.max(r, f.r1), c0: f.c0, c1: f.c1 } : { r0: f.r0, r1: f.r1, c0: Math.min(c, f.c0), c1: Math.max(c, f.c1) };
    }
    function unmark() { dropOff(tbl); }
    // Ctrl, or Cmd on a Mac (there Ctrl and a click is the menu): another range beside those chosen, a copy left by a move
    function plus(e) { return !!(e.metaKey || (e.ctrlKey && !MAC)); }
    // a drag under way (`drag`), followed over the whole window: what it comes to is asked of where the pointer is; past an edge of the sheet it
    // scrolls on, the further out and the longer the faster
    function follow(e) { if (!drag) return; drag.at0 = { clientX: e.clientX, clientY: e.clientY }; drag.copy = plus(e); drag.put = e.shiftKey; goOn(); if (!creepT) creepT = requestAnimationFrame(creep); }
    function creep(t) {
      creepT = 0; var E = drag && drag.at0; if (!E || !drag.went || (drag.k === "ask" && !drag.a)) return;
      var v = view(), dx = drag.what === "row" ? 0 : E.clientX < v.l ? E.clientX - v.l : Math.max(0, E.clientX - v.r + 12), dy = drag.what === "col" ? 0 : E.clientY < v.t ? (drag.top ? 0 : E.clientY - v.t) : Math.max(0, E.clientY - v.b + 10), x = sc.scrollLeft, y = sc.scrollTop;
      if (!dx && !dy) { drag.t0 = 0; return; } drag.t0 = drag.t0 || t; var by = function (d) { return d ? (d < 0 ? -1 : 1) * Math.min(3000, (5 + Math.abs(d) * 0.5) * (1 + Math.pow((t - drag.t0) / 500, 2))) : 0; };
      sc.scrollLeft += by(dx); sc.scrollTop += by(dy); if (sc.scrollLeft !== x || sc.scrollTop !== y) goOn();
      creepT = requestAnimationFrame(creep);
    }
    function goOn() {
      var E = drag.at0, p = place(E.clientX, E.clientY), i = drag.what === "row" ? p[0] : p[1], b, x;
      if (!drag.went) { if (Math.abs(E.clientX - drag.x0) < 4 && Math.abs(E.clientY - drag.y0) < 4) return; drag.went = true; }
      if (drag.k === "cells") setLast(X.select(s, lastSel(), { cell: p, shift: true }));
      else if (drag.k === "heads") setLast(X.select(s, lastSel(), drag.what === "col" ? { col: i, shift: true } : { row: i, shift: true }));
      else if (drag.k === "fill") fillTo = fillBox(drag.from, p[0], p[1]);
      else if (drag.k === "ask") { if (!drag.a) { if (drag.all) askBox = drag.all === "col" ? Object.assign({}, askBox, { c0: Math.min(drag.i, p[1]), c1: Math.max(drag.i, p[1]) }) : Object.assign({}, askBox, { r0: Math.min(drag.i, p[0]), r1: Math.max(drag.i, p[0]) }); paintSel(); return; } askBox = { r0: Math.min(drag.a[0], p[0]), r1: Math.max(drag.a[0], p[0]), c0: Math.min(drag.a[1], p[1]), c1: Math.max(drag.a[1], p[1]) }; }
      else if (drag.k === "move") { x = tbl.querySelector("th[data-" + drag.what + '="' + i + '"]'); if (x) drag.at = dropMark(tbl, x, E, drag.what !== "col") ? i + 1 : i; return; }
      else if (drag.k === "carry") { b = drag.from; drag.gap = drag.put ? gapAt(E, p, b) : null; if (drag.gap) { drag.to = null; paintSel(); return; } var h = b.r1 - b.r0, w = b.c1 - b.c0, r = Math.max(0, Math.min(X.rows(s) - 1 - h, p[0] - drag.dr)), c = Math.max(0, Math.min(X.cols(s) - 1 - w, p[1] - drag.dc)); drag.to = { r0: r, r1: r + h, c0: c, c1: c + w }; }
      paintSel();
    }
    function places1(a, z) { var l = []; for (; a <= z; a++) if (!HID[a]) l.push(X.colId(s, a)); return l; }      // the columns a..z that show, by their numbers
    // (step XH1) a divider is every chosen column's (row's): where its own is chosen whole, all that are, by the corner, by runs or by Ctrl; else its own alone. As runs [from, to]
    function sized(what, i) {
      var S = sels().filter(function (x) { return x.by === "all" || x.by === (what === "col" ? "cols" : "rows"); }), l = S.length ? X.lines(s, S, what) : [];
      return l.some(function (p) { return i >= p[0] && i <= p[1]; }) ? l : [[i, i]];
    }
    function ids1(l) { return [].concat.apply([], l.map(function (p) { return places1(p[0], p[1]); })); }
    // a divider pressed twice: each of those columns fitted to its words, each of those rows its own height again
    function fitHead(what, i) {
      var l = sized(what, i); if (READ) { if (what === "col") said.look({ k: "fit", ids: ids1(l) }); return; }
      if (what === "col") fitCols(l); else { act(l.map(function (p) { return { k: "size", what: what, from: p[0], to: p[1], v: 0 }; })); told(); }
    }
    // a head's edge dragged: the one way of dragging an edge (`edgeDrag`), then one act for the columns or rows chosen with it. By a finger two taps are the double click
    var TAP = null;
    function sizeHead(e, what, i, th) {
      var was = what === "col" ? cwPx(i) : rhPx(i); drag = { k: "size" };
      var touch = e.pointerType === "touch", twice = touch && TAP && TAP.what === what && TAP.i === i && Date.now() - TAP.t < 400, one1 = twice ? TAP.sel : null, tap = TAP = touch && !twice ? { what: what, i: i, t: Date.now() } : null;
      edgeDrag(e, what !== "col", was, function (px) { if (what === "col") th.style.width = px + "px"; else th.parentNode.style.height = px + "px"; },
        function (px, lost) {
          drag = null; if (lost) { redraw(true); return; } if (touch && px != null && Math.abs(px - was) < 4) { px = null; redraw(true); } if (px != null && px !== was) { var l = sized(what, i); TAP = null; if (READ) { said.look({ k: "size", ids: ids1(l), v: px / INCH }); return; } act(l.map(function (p) { return { k: "size", what: what, from: p[0], to: p[1], v: px / INCH }; })); } else if (twice) { if (one1) { sel = one1; paintSel(); } fitHead(what, i); return; } else if (touch) { if (tap) tap.sel = sel; pick(what === "col" ? { col: i } : { row: i }); return; } told();      // (step MN1) a finger that only taps there means the number or the letter: its row or column is chosen; a second tap fits what was chosen before the first
        });
    }
    function lines(what, i) { var b = lastBox(), q = lastSel().by, on = q === (what === "col" ? "cols" : "rows") || q === "all", lo = what === "col" ? b.c0 : b.r0, hi = what === "col" ? b.c1 : b.r1; return on && i >= lo && i <= hi ? [lo, hi] : [i, i]; }
    function rest() { ["mousemove", "pointermove"].forEach(function (k) { window.removeEventListener(k, follow); }); ["mouseup", "pointerup", "pointercancel"].forEach(function (k) { window.removeEventListener(k, up); }); window.removeEventListener("keydown", quit, true); if (creepT) cancelAnimationFrame(creepT); creepT = 0; }
    function up(e) {
      var d = drag, b, t; drag = null; rest(); if (!d) return;
      if (d.k === "ask") { var ab = askBox; askBox = null; paintSel(); if (ab && d.nm) named(d.nm, ab); else if (asking && ab) asking(ab); return; }
      if (d.k === "fill") { var to = fillTo; fillTo = null; if (to && act({ k: "fill", from: d.from, to: to, flip: e && plus(e) ? 1 : 0 })) sel = { by: "cells", a: [to.r0, to.c0], b: [to.r1, to.c1] }; paintSel(); }
      else if (d.k === "move") { unmark(); if (d.at != null && d.copy && !READ) copyLines(d.what, d.from, d.to, d.at); else if (d.at == null && d.add) { told(); return; } else if (d.at != null) { move(d.what, d.from, d.to, d.at); if (READ) return; } else if (!d.went && d.to > d.from) pick(d.what === "col" ? { col: d.i } : { row: d.i }); else if (!d.went && said.again) { said.again(); return; } }      // a chosen head pressed and let go is chosen alone
      else if (d.k === "carry" && !d.went && d.shift) { pick({ cell: d.shift, shift: true }); return; }
      else if (d.k === "carry" && d.gap) put_in(d.from, d.gap, !!(e && plus(e)));
      else if (d.k === "carry" && d.to) { b = d.from; t = { k: "carry", from: b, to: d.to, copy: e && e.type === "mouseup" ? plus(e) : false }; laid([t], t.copy ? "Copied." : "Moved.", [cur[0] - b.r0, cur[1] - b.c0]); }
      else if (d.tick && e && e.type !== "pointercancel" && one() && cur[0] === d.tick[0] && cur[1] === d.tick[1]) { tick1(); return; }
      told();
    }
    // Escape while something is dragged lets it go where it was
    function quit(e) { if (e.key !== "Escape" || !drag) return; e.preventDefault(); e.stopPropagation(); drag = null; fillTo = null; askBox = null; rest(); unmark(); paintSel(); told(); }
    function watch(e, touch) { drag.x0 = e.clientX; drag.y0 = e.clientY; window.addEventListener(touch ? "pointermove" : "mousemove", follow); if (touch) { window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up); } else window.addEventListener("mouseup", up); window.addEventListener("keydown", quit, true); }
    // ranges carried: where they now stand is chosen, and what they were laid over is said (Undo gives it back)
    // what a paste says of itself is followed by what the act turned beside it (a column of per cents averaged from now on, `desc.turned`: step R-Total-2)
    var TURND = ""; function turnToo() { if (TURND) { note.appendChild(document.createTextNode(" ")); note.appendChild(h("span", { text: TURND })); } return true; }
    function laid(l, words, off, by) {
      var to = l.map(function (a) { return X.lands(s, a); }), last = to[to.length - 1], n = 0, few = to.reduce(function (k, b) { return k + (b.r1 - b.r0 + 1) * (b.c1 - b.c0 + 1); }, 0) < 200000, count = function (b) { var T = X.totals(s, b); T.more(Infinity); return T.sum().count; };
      if (few) n = l[0].copy ? count(to) : count([l[0].from].concat(to)) - count(l[0].from);
      if (!act(l, { clip: 1 })) { paintSel(); return false; }
      sel = to.map(function (b) { return { by: by || "cells", a: [b.r0, b.c0], b: [b.r1, b.c1] }; }); if (sel.length === 1) sel = sel[0];
      stand(last.r0 + (off ? off[0] : 0), last.c0 + (off ? off[1] : 0), { keep: true }); note.textContent = ""; note.appendChild(h("span", { text: words })); if (n > 0) { note.appendChild(document.createTextNode(" ")); note.appendChild(h("span", { text: "What stood there was replaced: Undo gives it back." })); } return turnToo();
    }
    // the fill square pressed twice: filled down as far as the column beside goes
    function fillDown() { var b = lastBox(), r = X.beside(s, b), to = Object.assign({}, b, { r1: r }); if (r > b.r1 && act({ k: "fill", from: b, to: to })) { sel = { by: "cells", a: [b.r0, b.c0], b: [r, b.c1] }; paintSel(); told(); } }
    // columns fitted to the words of all of their rows (the head's double click, the panel's Fit): a sheet of FIT_RUN rows at most
    // at once, as before; a longer one in runs of that many rows, the screen given its turn between them and the note saying which
    // column is being read (step DA4a3: never 250,000 cells read in one task)
    // (step XH1) `l` the runs of columns, [from, to]: read one after another, then sized by one act, so one Undo takes them all back; asked again while they are read, the others wait their turn
    var FITS1 = null;
    function fitCols(l) {
      var ids = ids1(l), slow = X.rows(s) > FIT_RUN, r = 1, m = 0, wide = []; if (FITS1) { FITS1.push.apply(FITS1, ids); return; }
      var at = function (id) { for (var c = 0; c < X.cols(s); c++) if (X.colId(s, c) === id) return c; return -1; }, end = function () {
        FITS1 = null; act({ k: "size", what: "col", by: wide.map(function (w) { return [at(w[0]), w[1]]; }) }, { burst: "fit" }); if (slow) note.textContent = desc.note; told();
      };
      FITS1 = ids;
      (function run() {
        for (var t0 = Date.now(); ids.length;) {
          var c = at(ids[0]), n = X.rows(s), z = Math.min(n, r + FIT_RUN); if (c < 0) { ids.shift(); r = 1; m = 0; continue; }
          if (P.ledger) P.ledger.did("sheetFitRun"); if (r < z) m = Math.max(m, X.letters(s, c, r, z - 1)); r = z;      // `sheetFitRun`: a run of a column's cells read for its width, counted
          if (r >= n) { wide.push([ids.shift(), Math.max(X.wide(m), headPx(X.letters(s, c, 0, 0)) / INCH)]); r = 1; m = 0; }      // its heading with its icon and its buttons too
          if (slow && ids.length && Date.now() - t0 > 12) { c = at(ids[0]); if (!el.isConnected) { FITS1 = null; return; } note.textContent = "Fitting column " + F.colAZ(Math.max(0, c)) + "\u2026"; setTimeout(run, 0); return; }
        }
        end();
      })();
    }
    // columns or rows moved to stand before `at`: what is chosen goes with them
    function move(what, from, to, at) {
      if (READ) { if (what === "col" && said.look) said.look({ k: "move", ids: places1(from, to), to: at < X.cols(s) ? X.colId(s, at) : null }); return false; }
      if (!act({ k: "move", what: what, from: from, to: to, at: at })) return false;
      var len = to - from + 1, k = at > to ? at - len : at, n = X.rows(s) - 1, m = X.cols(s) - 1;
      sel = what === "col" ? { by: "cols", a: [0, k], b: [n, k + len - 1] } : { by: "rows", a: [k, 0], b: [k + len - 1, m] }; stand(sel.a[0], sel.a[1], { keep: true, still: true }); told(); if (!LOOKS && X.holds(s, "fm")) note.textContent = "Moved. The formulas that read these cells follow them."; return true;
    }
    // a heading's arrow and its button (step TE2c): what was typed is put first; while a formula takes cells by clicks a heading is a cell as any other
    function onHead(t) { return t.closest(".gd-so,.gd-f"); }
    sc.addEventListener("click", function (e) {
      var b = onHead(e.target), c, x = !b && !asking && !typing && !e.shiftKey && (READ || e.ctrlKey || e.metaKey) ? hit(e.target, e) : null, er = x && x.cell ? (ORD ? X.result(DOC || S0, srcRow(x.cell[0]), x.cell[1]) : X.result(s, x.cell[0], x.cell[1])) : null;
      if (er && er.web) { window.open(er.web, "_blank", "noopener,noreferrer"); return; } if (!b || asking || typing) return; c = rc(holder(b).querySelector("[data-r]"))[1]; if (b.classList.contains("gd-so")) sortBy(c, undefined, e.shiftKey); else filterBy(c);
    });
    sc.addEventListener("mousedown", function (e) {
      hush(); var t = e.target, x = hit(t, e), add = plus(e), what, i, p, b;
      if (t.closest(".gd-hm")) return; if (e.button === 0 && onHead(t) && !asking && !naming()) { e.preventDefault(); leave(); commit(); return; }
      if (e.button === 2 || (e.button === 0 && MAC && e.ctrlKey)) { if (x) e.preventDefault(); return; }      // the menu's press: what is chosen stays as it is until the menu asks
      if (e.button !== 0) return;
      // while the place waits for cells (`ask`: a part of a formula picked in the sheet) or a formula is typed in the cell in hand, a click or a drag answers it: a cell, a run
      // of cells, a letter its column under the headings, a number its row, a drag over several all of them (`all`: named whole, C:E and 2:4, step WC1); the cell in hand stays where it is
      var nm = asking || (x && x.cell && x.cell[0] === cur[0] && x.cell[1] === cur[1]) ? null : naming();
      if (asking || nm) {
        e.preventDefault(); if (!x || x.all) return; var an = X.rows(s) - 1, am = X.cols(s) - 1;
        askBox = x.cell ? { r0: x.cell[0], r1: x.cell[0], c0: x.cell[1], c1: x.cell[1] } : x.col != null ? { r0: Math.min(1, an), r1: an, c0: x.col, c1: x.col, all: "col" } : { r0: x.row, r1: x.row, c0: 0, c1: am, all: "row" };
        drag = { k: "ask", a: x.cell || null, all: askBox.all, i: x.col != null ? x.col : x.row, nm: nm, top: !!x.cell && x.cell[0] === 0 }; paintSel(); watch(e); return;
      }
      if (t.closest(".gd-rz") && x && x.th) { e.preventDefault(); what = x.col != null ? "col" : "row"; i = what === "col" ? x.col : x.row; sizeHead(e, what, i, x.th); return; }
      if (t.closest(".gd-knob")) { e.preventDefault(); return; }
      if (t.closest(".gd-fh")) { e.preventDefault(); leave(); commit(); b = lastBox(); drag = { k: "fill", from: b, top: b.r0 === 0 }; watch(e); return; }
      if (t.closest(".gd-dd")) { e.preventDefault(); leave(); commit(); list1(); return; }
      if (t.closest(".gd-tieb,.gd-lv")) { e.preventDefault(); tiePress(t); return; }
      if (t.closest(".gd-gt")) { e.preventDefault(); leave(); commit(); shut(t.closest(".gd-gt").getAttribute("data-g")); return; }
      if (!x) return;
      if (t.closest(".gd-tk") && !SHUT && !e.shiftKey && !add) { e.preventDefault(); leave(); commit(); drag = { k: "cells", top: x.cell[0] === 0, tick: x.cell }; pick({ cell: x.cell }); watch(e); return; }      // a tick turns as it is let go on its own cell (`up`); dragged from there it chooses as from any cell (step SV1)
      if (x.all) { e.preventDefault(); commit(); pick({ all: true }); return; }
      if (x.th) {
        e.preventDefault(); leave(); commit(); what = x.col != null ? "col" : "row"; i = what === "col" ? x.col : x.row; p = lines(what, i);
        if (!e.shiftKey && (!add || !READ) && !Array.isArray(sel) && sel.by === (what === "col" ? "cols" : "rows") && i >= p[0] && i <= p[1] && inBox(lastBox(), what === "col" ? 0 : i, what === "col" ? i : 0) && (!READ || (what === "col" && said.look))) { drag = { k: "move", what: what, from: p[0], to: p[1], i: i, at: null, add: add }; watch(e); return; }      // a chosen head dragged moves what is chosen
        drag = { k: "heads", what: what }; pick(what === "col" ? { col: i, shift: e.shiftKey, add: add } : { row: i, shift: e.shiftKey, add: add }); watch(e); return;
      }
      // read (step TE2d), a heading is its column's as its letter is: pressed, the column is chosen, head and cells; pressed again the place hears it; nothing is typed there
      if (READ && !x.cell[0] && !e.shiftKey && !add) {
        e.preventDefault(); leave(); i = x.cell[1]; if (e.detail > 1) { shutTo(); return; } if (!CALM && !Array.isArray(sel) && sel.by === "cols" && sel.a[1] === i && sel.b[1] === i) { if (said.again) said.again(); return; }
        drag = { k: "heads", what: "col" }; pick({ col: i }); watch(e); return;
      }
      if (NAMING) NAMING._end(true); if (LOOKS && !x.cell[0] && (e.detail > 1 || (finger && one() && !cur[0] && cur[1] === x.cell[1]))) { e.preventDefault(); nameIt(x.cell[1]); return; } if (LOOKS && (e.shiftKey || add)) ofCell();
      var same = cur[0] === x.cell[0] && cur[1] === x.cell[1] && !e.shiftKey && !add;
      if (typing && same) return;      // the caret goes where it is pressed
      e.preventDefault(); leave();
      var twice = e.detail > 1 || (LOOKS && finger); if (same && (e.detail > 1 || (finger && (one() || OFCOL))) && active()) { if (!SHUT) editCell(e); else if (twice) opens1(""); if (!SHUT || twice) return; }
      commit();
      if (t.closest(".gd-mv") && !LOOKS && !Array.isArray(sel) && (!add || !one())) { b = lastBox(); p = [Math.max(b.r0, Math.min(b.r1, x.cell[0])), Math.max(b.c0, Math.min(b.c1, x.cell[1]))]; drag = { k: "carry", from: b, dr: p[0] - b.r0, dc: p[1] - b.c0, top: true, to: null, shift: e.shiftKey ? x.cell : null }; watch(e); return; }      // its frame: what is chosen is moved
      drag = { k: "cells", top: (e.shiftKey ? lastSel().a[0] : x.cell[0]) === 0 }; pick({ cell: x.cell, shift: e.shiftKey, add: add }); watch(e);
    });
    // a finger: a tap chooses (a second one edits), the two round handles of what is chosen are dragged, a long press opens the menu
    sc.addEventListener("pointerdown", function (e) {
      var was = finger; finger = e.pointerType === "touch"; if (was !== finger) paintSel(); var hd = e.target.closest(".gd-knob"), rz = finger && !asking && e.target.closest(".gd-rz") && hit(e.target);
      if (rz && rz.th) { e.preventDefault(); clearTimeout(press); hush(); leave(); commit(); try { sc.setPointerCapture(e.pointerId); } catch (q) {} sizeHead(e, rz.col != null ? "col" : "row", rz.col != null ? rz.col : rz.row, rz.th); return; } if (!hd || asking) return;
      e.preventDefault(); clearTimeout(press); commit(); var x = lastSel(), b = lastBox(), first = hd.getAttribute("data-h") === "ha", a = first ? [b.r1, b.c1] : [b.r0, b.c0], z = first ? [b.r0, b.c0] : [b.r1, b.c1];
      setLast({ by: x.by, a: x.by === "cols" ? [0, a[1]] : x.by === "rows" ? [a[0], 0] : a, b: z }); drag = x.by === "cells" ? { k: "cells", top: a[0] === 0 } : { k: "heads", what: x.by === "cols" ? "col" : "row" };
      try { sc.setPointerCapture(e.pointerId); } catch (q) {} watch(e, true);
    });
    sc.addEventListener("dragstart", function (e) { e.preventDefault(); });      // a drag chooses cells; it never carries a cell's chosen words into another
    sc.addEventListener("dblclick", function (e) {
      if (e.target.closest(".gd-fh")) { fillDown(); return; } if (unhide(e)) return;
      var x = hit(e.target); if (!x || !x.th || !e.target.closest(".gd-rz")) return;
      fitHead(x.col != null ? "col" : "row", x.col != null ? x.col : x.row);
    });
    tbl.addEventListener("click", function (e) {
      var hm = e.target.closest(".gd-hm"), x = hm && hit(hm); if (!x) return;
      e.stopPropagation(); into(x); var q = hm.getBoundingClientRect(); menu(q.left, q.bottom + 4);
    });
    sc.addEventListener("contextmenu", function (e) { var x = hit(e.target, e); if (!x) return; e.preventDefault(); into(x); menu(e.clientX, e.clientY); });
    // a long press (a phone has no hover and no right click)
    sc.addEventListener("touchstart", function (e) {
      var t = e.touches[0]; clearTimeout(press); if (!t || e.touches.length > 1 || e.target.closest(".gd-knob,.gd-rz") || typing) return;
      var px = t.clientX, py = t.clientY, x = hit(e.target, t); if (!x) return; press = setTimeout(function () { into(x); menu(px, py); }, 550);
    }, { passive: true });
    ["touchmove", "touchend", "touchcancel"].forEach(function (k) { sc.addEventListener(k, function () { clearTimeout(press); }, { passive: true }); });
    sc.addEventListener("focusin", function (e) {
      var inp = e.target; if (quiet || !inp.hasAttribute || !inp.hasAttribute("data-r")) return;
      var p = rc(inp), back0 = p[0] === cur[0] && p[1] === cur[1] && !one(); cur = p; typing = false; if (!SHUT) { inp.value = raw(cur[0], cur[1]); inp.select(); } if (back0) return;      // the window comes back to the front: what was chosen stays chosen
      trail = null; sel = X.select(s, null, { cell: cur }); paintSel(); if (!drag) told();
    });
    sc.addEventListener("focusout", function (e) {
      var inp = e.target; if (!inp.hasAttribute || !inp.hasAttribute("data-r")) return;
      if (dirty) settle(); if (inp.isConnected) dress(inp, true);
    });
    sc.addEventListener("input", function (e) {
      var inp = e.target; if (!inp.hasAttribute || !inp.hasAttribute("data-r")) return;
      // the browser's own Undo and Redo, asked for with the keys elsewhere or from its menu, never type in a cell (step MN1): the cell shows what it holds, and one step of the sheet's own line goes
      if (/^history/.test(e.inputType || "")) { dress(inp, true); if (!SHUT && el.isConnected) { commit(); keysBack(back(e.inputType === "historyRedo" ? LINE.redo(now) : LINE.undo(now))); } return; }
      var p = rc(inp); last = null; if (!typing) { if (belongs()) { inp.value = raw(cur[0], cur[1]); inp.select(); return; } begin(); paintSel(); } if (inp.tagName === "TEXTAREA") high(inp); act({ k: "put", at: p, t: offered(inp, e), was: was0, hold: 1 }, { typed: true }); note.textContent = desc.note;
    });
    // ---- the keys, as the best spreadsheet program has them
    // the range grown to a cell (Shift with a key), or the cell stood on
    function goTo(r, c, grow) {
      if (!r) sc.scrollTop = 0;      // the headings always show: led to them, the sheet shows its first rows
      if (!grow) { stand(r, c); told("key"); return; }
      var L = lastSel(), x = X.select(s, L, L.by === "cols" ? { col: c, shift: true } : L.by === "rows" ? { row: r, shift: true } : { cell: [r, c], shift: true }); typing = false; setLast(x); show(L.by === "cols" ? cur[0] : r, L.by === "rows" ? cur[1] : c); roll(); paintSel(); told("key");
    }
    // the first row (column) of what is chosen carried down (right) through it; one row alone takes what stands above it (at its left)
    function fillIn(down) {
      var S = sels(), n = X.rows(s), l = boxes().map(function (b, i) { return n > 1 && b.r0 === 0 && (S[i].by === "cols" || S[i].by === "all") ? Object.assign({}, b, { r0: 1 }) : b; }).map(function (b) { var K = X.runs(s); return K ? Object.assign({}, b, { r0: K.next(b.r0), r1: K.back(b.r1) }) : b; }).map(function (b) {      // a whole column is filled under its heading; while a filter is on, the rows that show
        var a = down ? "r0" : "c0", z = down ? "r1" : "c1", f = Object.assign({}, b), to = b; if (b[a] === b[z]) { if (!b[a]) return null; to = Object.assign({}, b); if (down) to[a] = (X.runs(s) || { back: Number }).back(b[a] - 1); else to[a]--; f = Object.assign({}, to); } f[z] = f[a]; return { k: "fill", from: f, to: to, copy: true };
      }).filter(Boolean);
      if (l.length && act(l)) { stand(cur[0], cur[1], { keep: true, still: true }); told("key"); }
    }
    var WORDS1 = false; function time() { var d = new Date(), two = function (v) { return (v < 10 ? "0" : "") + v; }; return two(d.getHours()) + ":" + two(d.getMinutes()); }
    function today() { var d = new Date(), R = X.rules; return R.tdfmt(R.dayNo(d.getFullYear(), d.getMonth(), d.getDate()), "d"); }
    sc.addEventListener("keydown", function (e) {
      var inp = e.target; if (!inp.hasAttribute || !inp.hasAttribute("data-r")) return;
      var r = cur[0], c = cur[1], k = e.key, mod = (e.ctrlKey || e.metaKey) && !e.altKey, low = k.length === 1 ? k.toLowerCase() : k, dr = 0, dc = 0, n = X.rows(s), m = X.cols(s), arrow = k.indexOf("Arrow") === 0, L = lastSel(), at, own = function () { e.preventDefault(); e.stopPropagation(); };
      if (k === "Control" || k === "Meta" || k === "Shift" || k === "Alt" || e.isComposing || e.keyCode === 229) return;      // a letter being composed (an accent, another writing system) has its own Enter, arrows and Escape
      if (k !== "Tab" && k !== "Enter" && (k.length > 1 || mod)) trail = null;
      if (LOOKS) {      // a look by its keys, a step taken back, copying and finding are as in every sheet
        if (e.shiftKey && (arrow || k === "Home" || k === "End" || k.indexOf("Page") === 0)) { ofCell(); L = lastSel(); }
        if (k === "F2" && !r) { own(); nameIt(c); return; }
        if (k === "Delete" || k === "Backspace" || k === "F2" || (mod && !e.shiftKey && /^[drxvh;]$/.test(low)) || (k.length === 1 && !mod && !(e.altKey && k !== "=") && k !== " ") || (k === "Enter" && e.altKey)) { if (!(mod && /^[xv]$/.test(low))) own(); if (mod || k === "Enter") shutTo(); else opens1(k); return; }
      }
      if (READ) {
        if (mod && /^[zyf]$/.test(low)) return;      // the page's own: a step of the look taken back, its search
        if (k === "Delete" || k === "Backspace" || k === "F2" || (mod && /^[drxvhbiu;:+=1-]$/.test(low) && !(low === "=" && !e.shiftKey)) || (mod && k === "Enter") || k === "F4" || (k.length === 1 && !mod && !e.altKey && !(k === " " && e.shiftKey))) { if (!(mod && /^[xv]$/.test(low))) own(); shutTo(); return; }      // (a cut and a paste say it themselves)
        if (k === "Enter" && !r && !PLAIN && !e.shiftKey && !X.bare(S0, c)) { own(); sortBy(c); at = cell(0, c); cur = [0, c]; sel = X.select(s, null, { cell: cur }); if (at) hold(at); paintSel(); return; }      // on a heading: its arrow
      }
      if (mod && (low === "z" || low === "y")) { own(); commit(); if (low === "y" || e.shiftKey) stepFore(); else stepBack(); return; }
      if (mod && low === "a" && !typing) { own(); at = X.block(s, r, c); var b = lastBox(), all = at.r0 === 0 && at.c0 === 0 && at.r1 === n - 1 && at.c1 === m - 1, held = b.r0 === at.r0 && b.r1 === at.r1 && b.c0 === at.c0 && b.c1 === at.c1; if (all || held) { sel = X.select(s, null, { all: true }); } else sel = { by: "cells", a: [at.r0, at.c0], b: [at.r1, at.c1] }; paintSel(); told("key"); return; }      // the table round the cell; again, the whole sheet
      if (mod && !e.shiftKey && (low === "f" || low === "h") && said.find) { own(); commit(); said.find(low === "h"); return; }
      if (!READ && mod && said.keys && said.keys(e)) { own(); commit(); said.keys(e, true); stand(cur[0], cur[1], { keep: true, still: true }); return; }      // how a figure is written and what a cell wears, by the keys (step TE3b)
      if (mod && !e.shiftKey && (low === "d" || low === "r")) { own(); commit(); fillIn(low === "d"); return; }
      if (mod && (k === "9" || k === "0" || e.code === "Digit9" || e.code === "Digit0")) { own(); commit(); hideKeys(k === "0" || e.code === "Digit0" ? "col" : "row", e.shiftKey); return; }
      if (mod && low === "l" && e.shiftKey) { own(); commit(); filtersKey(); return; }
      if (mod && !typing && (k === "+" || k === "-" || (k === "=" && e.shiftKey))) { own(); lineKeys(k !== "-"); return; }
      if (k === "F4" && !e.altKey && !mod) { own(); var hd = typing && F.hold ? F.hold(inp.value, inp.selectionStart) : null; if (hd) { inp.value = hd.text; inp.setSelectionRange(hd.caret, hd.caret); last = null; act({ k: "put", at: [r, c], t: hd.text }, { typed: true }); } else if (!typing) again1(); return; }
      if (mod && k === "Enter") { own(); if (!typing) return; takeOffer(inp); var all1 = inp.value; if (LINE.since(from0) > 0) back(LINE.back(from0)); typing = false; act({ k: "edit", box: boxes(), t: all1 }); stand(r, c, { keep: true, still: true }); told("key"); return; }
      if (k === "Enter" && !typing && !e.shiftKey && !e.altKey && !SHUT && CLIP && CLIP.on && CLIP.ver === VER.get(s)) { own(); pasted(CLIP.text, false); if (CLIP) CLIP.on = false; paintSel(); return; }      // what is copied, pasted once, as every paste is
      if (typing && (k === "Enter" || k === "Tab")) takeOffer(inp);
      if (typing && k === "Enter" && !e.altKey && !dirty && /^=/.test(inp.value) && !(LINE.since(from0) > 0)) act({ k: "anew", box: { r0: r, r1: r, c0: c, c1: c } });      // (step FN2) a formula kept from before, opened and put again as it is, is worked out as one typed now
      if (mod && low === "v" && e.shiftKey) { WORDS1 = true; return; } WORDS1 = false;      // the browser's own paste follows: the values alone
      if (mod && (k === ";" || k === ":")) { own(); var w = e.shiftKey || k === ":" ? time() : today(); if (typing) { inp.setRangeText(w, inp.selectionStart, inp.selectionEnd, "end"); act({ k: "put", at: [r, c], t: inp.value }, { typed: true }); } else { act({ k: "put", at: [r, c], t: w }); stand(r, c, { keep: true }); } return; }
      if (k === " " && !typing && (e.ctrlKey || e.shiftKey)) { own(); at = lastBox(); sel = e.ctrlKey && e.shiftKey ? X.select(s, null, { all: true }) : e.ctrlKey ? X.select(s, X.select(s, null, { col: at.c0 }), { col: at.c1, shift: true }) : X.select(s, X.select(s, null, { row: at.r0 }), { row: at.r1, shift: true }); paintSel(); told("key"); return; }
      if (k === " " && !SHUT && !typing && !mod && tickAt([r, c])) { own(); tick1(); return; }
      if (e.altKey && !mod && (k === "=" || e.code === "Equal")) { own(); if (SHUT) { shutTo(); return; } commit(); if (said.sum) said.sum(); return; }      // a sum in one press (step FN1)
      if (k === "ArrowDown" && e.altKey && !typing && !r) { own(); filterBy(c); return; }      // on a heading: its filter, as on a slide's table
      if (k === "ArrowDown" && e.altKey && !SHUT && !typing && listAt([r, c])) { own(); list1(); return; }
      if (k === "F2") { own(); if (typing) typing = false; else editCell(); paintSel(); return; }
      if (k === "Escape") {
        if (typing) { own(); if (LINE.since(from0) > 0) back(LINE.back(from0)); typing = false; stand(cur[0], cur[1], { keep: true }); } else if (CLIP && CLIP.on) { own(); CLIP.on = false; paintSel(); } return;
      }
      if (k === "Enter" && e.altKey) { own(); if (!typing) editCell(); if (typing) addText("\n"); return; }
      if ((k === "Delete" || k === "Backspace") && !typing) { own(); act({ k: "edit", box: boxes(), t: "" }); return; }
      if (typing && (k === "Home" || k === "End" || k === "ArrowLeft" || k === "ArrowRight" || (arrow && (mod || inp.tagName === "TEXTAREA")))) return;      // the caret's own keys
      var grow = e.shiftKey && k !== "Enter" && k !== "Tab", from = grow && L.by === "cells" ? L.b : grow && L.by === "cols" ? [r, L.b[1]] : grow && L.by === "rows" ? [L.b[0], c] : [r, c];
      if (k === "Home" || k === "End" || k === "PageUp" || k === "PageDown") {
        own(); commit(); var page = Math.max(1, Math.floor((sc.clientHeight - headH() - footH()) / RH) - 1);
        if (k === "Home") at = mod ? [0, 0] : [from[0], 0]; else if (k === "End") { if (mod) at = X.last(s); else { at = [from[0], m - 1]; if (!X.stands(s, from[0], m - 1)) at = X.jump(s, from[0], m - 1, 0, -1); if (!X.stands(s, at[0], at[1])) at = [from[0], m - 1]; } } else at = [Math.max(0, Math.min(n - 1, from[0] + (k === "PageUp" ? -page : page))), from[1]];
        at = seen(at[0], at[1], k === "PageUp" || (k === "End" && mod) ? -1 : 1, k === "End" ? -1 : 1); goTo(at[0], at[1], grow); return;
      }
      if (k === "Enter") dr = e.shiftKey ? -1 : 1; else if (k === "Tab") dc = e.shiftKey ? -1 : 1; else if (k === "ArrowDown") dr = 1; else if (k === "ArrowUp") dr = -1;
      else if (k === "ArrowLeft") dc = -1; else if (k === "ArrowRight") dc = 1; else return;
      if (e.altKey && e.shiftKey && !mod && !typing && (k === "ArrowRight" || k === "ArrowLeft")) { own(); if (READ) { shutTo(); return; } if (said.tie) said.tie(k === "ArrowRight"); return; }      // Group and Ungroup (step GR1)
      if (arrow && e.altKey) return;
      if (arrow && (grow || mod)) { own(); commit(); if (grow && (L.by === "all" || (L.by === "cols" && dr) || (L.by === "rows" && dc))) return; at = mod ? X.jump(s, from[0], from[1], dr, dc) : next1(from[0], from[1], dr, dc); at = seen(Math.max(0, Math.min(n - 1, at[0])), Math.max(0, Math.min(m - 1, at[1])), dr, dc); goTo(at[0], at[1], grow); return; }
      at = next1(r, c, dr, dc); if (k === "Tab" && (at[1] < 0 || at[1] >= m)) return;                                  // past the sheet's edge the Tab key leaves it
      own(); var one1 = typing && LINE.since(from0) > 0; commit();
      if (k === "Tab" && trail == null) trail = c;
      if (k === "Enter" && dr > 0 && trail != null) { at = next1(r, trail, dr, 0); trail = null; }      // back under the first cell of a run of Tabs
      if (SHUT && at[0] >= n) return; if (k === "Enter" && dr > 0 && at[0] >= n && X.values(s).total) { at = next1(r, c, 0, 1); if (at[1] >= m) at = seen(r, 0); }      // under the total row there is none (step SV1): on along it, so the next word never replaces the one just typed (point F124)
      if (k === "Enter" && dr > 0 && at[0] >= n && !act({ k: "insert", what: "row", at: n }, { join: one1 })) return;
      if (at[0] < 0 || at[0] >= X.rows(s) || at[1] < 0 || at[1] >= m) return;
      stand(at[0], at[1]); told("key");
    });
    // cells copied out as a spreadsheet program takes them; what is pasted is laid from the cell in hand and grows the sheet
    function lay_in(at, text, own) {
      var got = P.grid.paste([], 0, 0, text, { rows: Infinity, cols: Infinity }); if (!got && own) return false;      // one cell's text is pasted as usual
      var a = { k: "paste", at: at, text: text }, why = X.why(s, a), D = got ? X.rowsFrom(s, at[0], got.rows) : null; commit(); if (!act(a)) { K.pasted(); return true; }
      K.pasted();
      if (got) sel = { by: "cells", a: at.slice(), b: [D ? D[D.length - 1] : Math.min(X.rows(s) - 1, at[0] + got.rows - 1), Math.min(X.cols(s) - 1, at[1] + got.cells[0].length - 1)] };
      if (cur[0] !== at[0] || cur[1] !== at[1]) stand(at[0], at[1], { keep: true, still: true });
      note.textContent = why || (got ? got.rows + (got.rows === 1 ? " row" : " rows") + " pasted." : desc.note); paintSel(); told(); return true;
    }
    // what was copied or cut here (step TE2a): its range wears a moving frame until it is pasted or Escape, and the sheet as it stood is
    // kept with the text given to the clipboard, so a paste of that very text lays the range itself (its formulas shifted, its look, its merged
    // cells), a cut one moved; once a row or a column was put in, taken out or moved it is pasted as the words it is
    function plainly(t) { return String(t).replace(/\r\n?/g, "\n").replace(/\n$/, ""); }
    function take(cut) {
      if (Array.isArray(sel)) { note.textContent = X.why(s, { k: "carry", from: boxes(), to: [0, 0] }); return null; }
      commit(); var b = lastBox(), t = X.text(s, b); CLIP = { text: plainly(t), s: s, box: b, by: lastSel().by, cut: cut, ver: VER.get(s), on: true, at: K.next() }; paintSel(); return t;
    }
    // a slide's or a dashboard's table copied there (`PORTAL.grid.hold`, step TE2b), pasted here with all it wears
    function brought(at) {
      commit(); var HELD = K.held(), l = X.brings(s, HELD.s, HELD.box, at, desc.flat), n = HELD.box.r1 - HELD.box.r0 + 1, D = X.rowsFrom(s, at[0], n), why = X.why(s, l[0]); if (!act(l)) { if (why) note.textContent = why; return true; }
      sel = { by: "cells", a: at.slice(), b: [D ? D[n - 1] : Math.min(X.rows(s) - 1, at[0] + n - 1), Math.min(X.cols(s) - 1, at[1] + HELD.box.c1 - HELD.box.c0)] }; stand(at[0], at[1], { keep: true, still: true });
      note.textContent = n + (n === 1 ? " row" : " rows") + " pasted."; told(); return true;
    }
    function put(text, own) {
      var q = CLIP, HELD = K.held(), L = boxes(), b = L[L.length - 1], n, l; if (own && typing && !/\t/.test(plainly(text))) { var w1 = plainly(text), g1 = P.grid.paste([], 0, 0, w1, { rows: 2, cols: 1 }); if (!/\n/.test(w1)) return false; addText(g1 && g1.rows === 1 ? g1.cells[0][0] : w1); return true; }      // words into the words being typed
      if (HELD && plainly(text) === HELD.text && !(q && q.text === HELD.text && q.at > HELD.at)) return brought([b.r0, b.c0]);
      if (!q || q.ver !== VER.get(s) || plainly(text) !== q.text) return lay_in([b.r0, b.c0], text, own);
      if (q.by === "cols") L = L.map(function (x) { return { r0: 0, c0: x.c0, r1: q.box.r1, c1: x.c1 }; }); else if (q.by === "rows") L = L.map(function (x) { return { r0: x.r0, c0: 0, r1: x.r1, c1: q.box.c1 }; }); else if (q.by === "all") L = [q.box];
      commit(); l = q.cut ? [{ k: "carry", from: q.box, to: L[L.length - 1] }] : L.map(function (x) { return { k: "carry", from: q.box, to: x, copy: 1, of: q.s }; }); b = X.lands(s, l[l.length - 1]); n = b.r1 - b.r0 + 1; if (q.cut) q.on = false;
      if (laid(l, n + (n === 1 ? " row" : " rows") + " pasted.", null, q.by) && q.cut) CLIP = null; paintSel(); told(); return true;
    }
    // (step XH1) what was copied laid another way: its values alone, its look alone, or turned. From what was copied here while its moving frame could still be pasted, else from the
    // words the clipboard holds (their values, or turned; a look goes with cells of this sheet alone)
    function pasteAs(how, text) {
      var q = CLIP, b = lastBox(), mine = q && q.ver === VER.get(s) && (text == null || plainly(text) === q.text), got, a; if (SHUT) return shutTo(); commit();
      if (!mine) {
        if (text != null && how !== "look" && !P.pasteany.takes({ text: text }, "cell").take) { note.textContent = P.pasteany.takes({ text: text }, "cell").say; return false; }
        if (how === "look" || text == null) { note.textContent = how === "look" ? "Copy cells of this sheet first: their look goes with them." : "Copy cells first."; return false; } if (how === "words") return lay_in([b.r0, b.c0], text, false);
        got = P.grid.paste([], 0, 0, text, { rows: Infinity, cols: Infinity }); return lay_in([b.r0, b.c0], got ? got.cells[0].map(function (x, j) { return got.cells.slice(0, got.rows).map(function (r) { return r[j]; }).join("\t"); }).join("\n") : text, false);
      }
      a = { k: "lay", of: q.s, from: q.box, to: q.by === "cells" ? b : [q.by === "cols" ? 0 : b.r0, q.by === "rows" ? 0 : b.c0], only: how === "turn" ? undefined : how, turn: how === "turn" ? 1 : 0 }; if (how === "turn" && q.by !== "cells") a.from = X.block(q.s, q.box.r0, q.box.c0);
      if (!act(a, { clip: 1 })) return false; stand(b.r0, b.c0, { keep: true, still: true }); note.textContent = how === "words" ? (q.cut ? "The values are pasted. Copied, not moved." : "The values are pasted.") : how === "look" ? "The look is pasted." : "Pasted turned."; turnToo(); paintSel(); told(); return true;
    }
    // `files`: the kinds of the files the clipboard holds. What a cell takes, and the words where a paste brings nothing, are the one rule's (step SV1, PORTAL.pasteany.takes); an empty cell copied here is pasted as one
    function pasted(text, own, files) {
      var T = P.pasteany.takes({ text: text, files: files, own: !(files && files.length) && !!CLIP && CLIP.text === "" && CLIP.ver === VER.get(s) }, "cell"); if (!T.take) { note.textContent = T.say; return true; }
      var on = put(text, own); if (on && said.pasted) said.pasted(); return on;
    }      // the place hears it (step NE1: a sheet started empty asks once what its first row is)
    sc.addEventListener("copy", function (e) { if (typing || !e.clipboardData) return; var t = take(false); if (t != null) e.clipboardData.setData("text/plain", t); e.preventDefault(); });
    sc.addEventListener("cut", function (e) { if (typing || !e.clipboardData) return; if (SHUT) { e.preventDefault(); shutTo(); return; } var t = take(true); if (t != null) e.clipboardData.setData("text/plain", t); e.preventDefault(); });
    sc.addEventListener("paste", function (e) {
      var inp = e.target; if (!inp.hasAttribute || !inp.hasAttribute("data-r")) return; if (SHUT) { e.preventDefault(); shutTo(); return; }
      var words1 = WORDS1; WORDS1 = false; if (words1 && !typing) { e.preventDefault(); pasteAs("words", (e.clipboardData || window.clipboardData).getData("text")); return; }
      var D = e.clipboardData || window.clipboardData; if (pasted(D.getData("text"), true, [].map.call(D.files || [], function (f) { return f.type; }))) e.preventDefault();
    });
    sc.addEventListener("scroll", function () {
      if (tick) return; tick = requestAnimationFrame(function () { tick = 0; if (said.rolled) said.rolled(); var w = colsWin(); if (w[0] !== win[0] || w[1] !== win[1]) redraw(true); else { roll(); paintSel(); } });
    });
    // the app's face changed, light or dark: the colours stand on its other ground
    var faced = function () { if (!el.isConnected) { if (EYE) EYE.disconnect(); if (MQ) MQ.removeEventListener("change", faced); return; } DYE = null; paint(); }, MQ = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null, EYE = typeof MutationObserver === "function" ? new MutationObserver(faced) : null;
    if (EYE) EYE.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] }); if (MQ && MQ.addEventListener) MQ.addEventListener("change", faced);
    if (desc.state) Object.assign(st, desc.state); VER.set(s, {}); if (LOOKS) begin1(); lay(); fixed(); if (READ) work(true, true); else { footAsk(); drawRows(); } host.textContent = ""; host.appendChild(el); requestAnimationFrame(function () { if (!el.isConnected) return; if (grow()) { grow(); paintSel(); } mergeLay(); HH = headH(); });      // measured once it stands on the page
    // where the sheet stands, by its rows' and columns' own numbers, so that it is found again in the other mode and after a save (step TE2d): the row that keeps its place on the screen (the cell in
    // hand where it is in view, else the first row in view), how far it stands under the headings, how far the sheet is scrolled sideways, the cell in hand, whether the reader chose it
    function place0() {
      var hh = headH(), y = Y(), see = sc.clientHeight - hh - footH(), r = cur[0], top1 = r > 0 ? yOf(r) - y : -1; if (!(top1 >= 0 && top1 < see) || CALM) { r = X.rows(s) > 1 ? rowAt(y) : 0; top1 = yOf(Math.max(1, r)) - y; }
      return { row: srcRow(r), dy: top1, top: !sc.scrollTop, x: sc.scrollLeft, at: [srcRow(cur[0]), X.colId(s, cur[1])], calm: CALM, whole: !Array.isArray(sel) && sel.by === "cols" ? places1(sel.a[1], sel.b[1]) : null };
    }
    function put0(p) {
      if (!p) return; var find = function (r) { if (!ORD || !r) return Math.min(r, X.rows(s) - 1); var i = ORD.indexOf(r); return i < 0 ? -1 : i + 1; }, r = find(p.row), a = find(p.at[0]), c = 0; while (c < X.cols(s) && X.colId(s, c) !== p.at[1]) c++;
      if (a >= 0 && c < X.cols(s)) { cur = home(a, c); cur = seen(cur[0], cur[1]); sel = X.select(s, null, { cell: cur }); }
      if (p.whole) { r = p.whole.map(function (id) { for (var k = 0; k < X.cols(s); k++) if (X.colId(s, k) === id) return k; return -1; }).sort(function (x, y) { return x - y; }); if (r[0] >= 0 && r[r.length - 1] - r[0] === r.length - 1) { cur = [0, r[0]]; sel = X.select(s, X.select(s, null, { col: r[0] }), { col: r[r.length - 1], shift: true }); } r = find(p.row); }      // whole columns chosen stay so, wherever they stand now
      CALM = READ && p.calm; drawRows(); if (r > 0 && !p.top) { toY(yOf(r) - p.dy); W.draw(true); toY(yOf(r) - p.dy); } sc.scrollLeft = p.x; redraw(true);
    }
    // the sheet as another look has it (`desc.hold`, `desc.rows` with it), or as it now is, drawn where it stands: no order is asked again
    function set0(to, o) {
      o = o || {}; var p = place0(), f = FIT, was = s, by = {}, i; if (o.hold != null) HOLD = o.hold | 0; if (o.rows) RH = RH0 = ROWS[o.rows] || ROWS.normal; el.classList.toggle("gd-low", RH < 34); if (f) for (i = 0; i < X.cols(was); i++) by[X.colId(was, i)] = i;
      if (!DOC) { if (READ && (S0.og || o.ties)) to = X.tiesLaid(to, S0, o.ties); S0 = to; s = ORD ? X.picked(S0, ORD) : S0; } if (f) { FIT = { n: [], f: [], h: [], k: [] }; for (i = 0; i < X.cols(s); i++) ["n", "f", "h", "k"].forEach(function (k) { FIT[k][i] = f[k][by[X.colId(s, i)]]; }); if (FIT_OF) FIT_OF.set(s, FIT); }
      MH.clear(); lay(); put0(p); footDraw();
    }
    // the rows as they show, for the browser's own print (step SV1): a plain table of `most` at the most, the headings its head, so every page of paper has them; `rest` how many more there are
    function paper(most) {
      var n = 0, all = 0, i, r, tb = h("tbody"), cellOf = function (tag, r, c) { var t = !r ? X.shows(s, 0, c) : NEED[c] || !READ ? X.tells(s, r, c, { rows: LN.p ? LN.p.rows : undefined }).t : val(r, c); return h(tag, { cls: (r ? figured(c, X.shows(s, r, c), X.cell(s, r, c).nf) : fig(kindAt(c))) ? "num" : null, translate: "no", text: t }); };
      for (i = 0; i < LN.n; i++) { r = LN.row(i); if (typeof r !== "number" || !r) continue; all++; if (n >= most) continue; n++; tb.appendChild(h("tr", {}, SC.map(function (c) { return cellOf("td", r, c); }))); }
      return { el: h("table", {}, [h("thead", {}, [h("tr", {}, SC.map(function (c) { return cellOf("th", 0, c); }))]), tb]), rows: n, rest: all - n };
    }
    // the rows and the columns that show, by the sheet's own numbers, the first row first (step WB1: a file's sheet is downloaded as it stands on the page)
    function asShown() { var l = [0], i, r; for (i = 0; i < LN.n; i++) { r = LN.row(i); if (typeof r === "number" && r > 0) l.push(r); } return { rows: l, cols: SC.slice() }; }
    return { el: el, paper: paper, showing: asShown, made: function (id) { for (var c = 0; c < X.cols(s); c++) if (X.colId(s, c) === id) return madeAt(c); return ""; }, place: place0, put: put0, set: set0, state: st, work: work, order: function () { return ORD; }, search: function (q) { st.q = String(q == null ? "" : q).trim(); work(); }, only: function (rows, text, id1) { st.only = Array.isArray(rows) ? { rows: rows, text: String(text || ""), id: id1 } : null; work(); }, heads: function () { Array.prototype.forEach.call(sc.querySelectorAll(".gd-he"), function (td) { var b = td.querySelector(".gd-b"); td.replaceChild(bandOf(rc(td.querySelector("[data-r]"))[1]), b); }); heads(); }, foot: footAsk, inHand: function () { return !!active(); }, cells: function () { return X.said(s); }, sheet: function () { return s; }, doc: doc, chosen: function () { return { sel: sel, box: X.box(s, sel), last: lastBox(), cur: cur.slice() }; },
      ask: function (fn) { asking = typeof fn === "function" ? fn : null; askBox = null; el.classList.toggle("gd-asking", !!asking); paintSel(); },
      // (a whole column's frame ends with the sheet)
      lit: function (list) { var an = X.rows(s) - 1, am = X.cols(s) - 1; lits = (Array.isArray(list) ? list : []).map(function (y) { return y.box.r1 <= an && y.box.c1 <= am ? y : Object.assign({}, y, { box: Object.assign({}, y.box, { r1: Math.min(y.box.r1, Math.max(an, y.box.r0)), c1: Math.min(y.box.c1, Math.max(am, y.box.c0)) }) }); }); paintSel(); },
      aim: function (a) { var k = a ? JSON.stringify([a.use, a.fills, a.give, a.skip && [a.skip.r0, a.skip.r1, a.skip.text(a.skip.r0)]]) : ""; if (!a && !AIM) return; if (!a || AIMED.k !== k || AIMED.s !== s) { AIMED = new Map(); AIMED.k = k; AIMED.s = s; } AIM = a; paintSel(); }, shows: function (r, c) { commit(); return val(r, c); },
      act: function (a, o) { commit(); return keysBack(act(a, o)); }, fit: function (c0, c1) { commit(); fitCols([[c0, c1]]); keysBack(); }, pick: pick, near: function () { show(0, cur[1]); }, move: function (what, from, to, at) { return keysBack(move(what, from, to, at)); }, choose: choose, became: became, again: function () { settle(); }, marks: function (fn, box) { FOUND = fn || null; FOUNDIN = box || null; paintSel(); }, notes: function (o) { NOTE = o || null; drawRows(); }, noteGo: noteGo, stand: function (still) { stand(cur[0], cur[1], { keep: true, still: still === true }); },
      typed: function (t) { var a = cell(cur[0], cur[1]); if (!a) return; dress(a); if (t == null) { if (grow()) { grow(); paintSel(); } return; } var b = holder(a), v = b._v; if (t.indexOf("\n") < 0) { a.value = t; b.classList.add("gd-raw"); return; }
        if (!v) { v = b._v = h("span", { cls: "gd-v", "aria-hidden": "true" }, [h("span", { cls: "gd-vi" })]); b._w = 1; (b._hd ? a.parentNode : b).insertBefore(v, (b._hd ? a.parentNode : b).firstChild); } v.firstChild.textContent = t; v.firstChild.classList.add("gd-wr"); b.classList.add("gd-tl"); b.classList.remove("gd-raw"); if (grow()) { grow(); paintSel(); } },      // what is being typed in the line on top, shown in the cell in hand too; null: as it stands
      filters: function (go) { if (go) { commit(); filtersKey(); } return !el.classList.contains("gd-nofl"); }, filter: function (c) { commit(); filterBy(c); },      // (step RC1) whether the headings wear their filter buttons, turned over; a column's filter opened
      keys: function (sure) { keysBack(null, sure); },      // the panel's press that is no act (a card's heading): the keys are the cell in hand's again
      undo: function () { commit(); return keysBack(stepBack()); }, redo: function () { commit(); return keysBack(stepFore()); }, can: function () { return LINE.can(); }, worded: function () { return WSTEP.slice(0, LINE.size()).some(Boolean); },
      sort: function (c, down) { commit(); sortBy(c, down); keysBack(); }, sorted: function (c) { var k = X.colId(s, c), l = lev(), i = l.map(function (x) { return x[0]; }).indexOf(k); return i < 0 ? "" : l.length > 1 ? "Level " + (i + 1) + " of " + l.length : sortedSaid([l[i]]); },
      filterTo: function (c, g) { commit(); if (READ) { var k = X.colId(s, c); if (g) st.filters[k] = g; else delete st.filters[k]; work(true); } else act({ k: "filter", c: c, head: 1, f: X.filterOf(c, g) }, { list: 1 }); keysBack(); },      // a column's filter put on by the place (step FL2, D40: Only this value)
      levels: function () { return lev().map(function (x) { return x.slice(); }); }, sortBy: function (l) { commit(); var on = sortAll(l); heads(); return on; }, why: function () { return note.textContent; },      // (step FL2) the levels the rows are sorted by, and new ones      // (step CC1) how the rows stand by a column, in words
      colours: dye, inches: function (what, i) { return (what === "col" ? cwPx(i) : rhPx(i)) / INCH; },      // for the panel's cards (step TE3): the colours the sheet is drawn in, how wide a column and how high a row stand
      copy: function (cut) { var t = take(cut === true); keysBack(); return t != null && navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t) : Promise.reject(new Error("no clipboard")); },
      held: function () { return !!CLIP && CLIP.ver === VER.get(s); }, pasteAs: function (how) { var go = function (t) { keysBack(pasteAs(how, t)); }; return navigator.clipboard && navigator.clipboard.readText ? navigator.clipboard.readText().then(go, function () { go(null); }) : Promise.resolve(go(null)); },
      paste: function () { return navigator.clipboard && navigator.clipboard.readText ? navigator.clipboard.readText().then(function (t) {      // no words there: what else it holds is asked, so that a picture is told from nothing at all
        return t || !navigator.clipboard.read ? [] : navigator.clipboard.read().then(function (l) { return [].concat.apply([], [].map.call(l, function (x) { return x.types; })); }, function () { return []; }).then(function (l) { return l.filter(function (y) { return !/^text\//.test(y); }); });
      }).then(function (files) { return navigator.clipboard.readText().then(function (t) { keysBack(pasted(t, false, files)); }); }) : Promise.reject(new Error("no clipboard")); } };
  }
  P.grid.sheet = sheetEdit;
  // whether a word of the column is offered while its first letters are typed (step XH1), kept on this device: `PORTAL.grid.guesses()` says it, `PORTAL.grid.guesses(false)` turns it off
  P.grid.guesses = function (on) { try { if (on === false) localStorage.setItem("portal.offers", "0"); else if (on) localStorage.removeItem("portal.offers"); return localStorage.getItem("portal.offers") !== "0"; } catch (e) { return on !== false; } };
  P.shell.lang.more([
    // a row of the data that holds a total (step R-Twice)
    ["Make it the Total row", "En faire la ligne Total", "Convertirlo en la fila Total"], ["Leave it out", "Ne pas la compter", "No contarla"], ["Leave it as it is", "Laisser tel quel", "Dejarlo como está"],
    ["The total stands in the Total row now.", "Le total se trouve maintenant dans la ligne Total.", "El total está ahora en la fila Total."], ["A row that holds a total is not counted any more.", "Une ligne qui contient un total n’est plus comptée.", "Una fila que contiene un total ya no se cuenta."],
    ["Merged cells stand in the way. Press again to take them apart, each row with its word, and sort.", "Des cellules fusionnées gênent. Appuyez encore pour les séparer, chaque ligne avec son mot, et trier.", "Hay celdas combinadas en medio. Pulse otra vez para separarlas, cada fila con su palabra, y ordenar."],
    ["Newest day", "Dernier jour", "Último día"], ["The day before", "La veille", "El día anterior"], ["This week", "Cette semaine", "Esta semana"], ["Last week", "La semaine dernière", "La semana pasada"], ["Last 7 days", "7 derniers jours", "Últimos 7 días"], ["Last quarter", "Le trimestre dernier", "El trimestre pasado"],
    ["Today", "Aujourd’hui", "Hoy"], ["Yesterday", "Hier", "Ayer"],
    ["Put in", "Insérer", "Insertar"], ["Take out", "Supprimer", "Quitar"], ["Filters are off. Ctrl+Shift+L brings them back.", "Les filtres sont retirés. Ctrl+Maj+L les remet.", "Los filtros están quitados. Ctrl+Mayús+L los devuelve."], ["Filters are on.", "Les filtres sont en place.", "Los filtros están puestos."],
    ["Copied in between.", "Copié entre les autres.", "Copiado entre las demás."], ["Moved in between.", "Déplacé entre les autres.", "Movido entre las demás."], ["Moved. The formulas that read these cells follow them.", "Déplacé. Les formules qui lisent ces cellules les suivent.", "Movido. Las fórmulas que leen estas celdas las siguen."], ["Copy cells of this sheet first: their look goes with them.", "Copiez d’abord des cellules de cette feuille : leur aspect les suit.", "Copie antes celdas de esta hoja: su aspecto va con ellas."],
    ["Copy cells first.", "Copiez d’abord des cellules.", "Copie antes unas celdas."], ["The values are pasted.", "Les valeurs sont collées.", "Los valores están pegados."], ["The look is pasted.", "L’aspect est collé.", "El aspecto está pegado."], ["Pasted turned.", "Collé en tournant.", "Pegado girado."],
    ["What this line says", "Ce que dit cette ligne", "Lo que dice esta línea"], ["Drop them clear of where they stand, or above or below in the same columns.", "Déposez-les hors de leur place, ou plus haut ou plus bas dans les mêmes colonnes.", "Suéltelas fuera de su sitio, o más arriba o más abajo en las mismas columnas."]
  ], [
    [/^Row ([\d,]+) holds a total of the rows over it and is counted as a row itself\.$/, ["La ligne $1 contient un total des lignes au-dessus et est elle-même comptée comme une ligne.", "La fila $1 contiene un total de las filas de arriba y se cuenta también como una fila."]],
    [/^([\d,]+) rows hold a total of the rows over them and are counted as rows themselves: ([\d, \u2026]+)\.$/, ["$1 lignes contiennent un total des lignes au-dessus et sont elles-mêmes comptées comme des lignes : $2.", "$1 filas contienen un total de las filas de arriba y se cuentan también como filas: $2."]]
  ]);
})();
