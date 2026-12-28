// A data source as the one sheet its page shows (PORTAL.sheetface; step TE2d of the one table engine; the owner, 23 December 2026, D-24: "For me, data source view and
// edit cells view should be the same ... At any given time, it has to be the same view. Just in edit cells, the user can edit the cells ... Do not create two engines; it
// should be one"). Values in, values out: no page, no element, no clock, no store. The kept record is laid as a sheet of PORTAL.cells (a file's rows read as they are asked,
// a typed table and one edited by hand as it is kept), and what the page asks of its rows is answered here: the reader's own order, what a column's filter offers, the line
// of totals, the look laid on the sheet, and what of the sheet a save keeps. The drawing is PORTAL.grid's (templates/gridsheet.js, read with this file), the acts PORTAL.cells'; the profile, the checks and the
// order go on reading the record's own lists. Checked by tools/check-sheetface.mjs (tests/test_sheetface.py).
// Read after the shell (templates/shell.html, the script `shell-tcards`): the page asks PORTAL.late before it draws.
//
//   of({ rec, raw, table, seen, facts, rowsIn, kind, figure, month, count }) -> F
//     rec    the source as values (PORTAL.sources.record);  raw  its kept record;  table  the same with the reader's own columns worked out (PORTAL.sources.derive)
//     seen   { sheet, at, words } the sheet the source keeps (typed, pasted or edited by hand), or null: its rows are laid as one
//     facts(key) a column's facts;  rowsIn(words) which typed lines are rows (PORTAL.ingest.page.rowsIn);  kind(label, words) what a column the record does not know is
//     figure, month, count   how a figure, a month and a count are written;  was  the face before this one, whose readings are kept where the rows are the very same
//   F.cols, F.desc     the record's columns and its description for PORTAL.grid.order and the page's cards, as they always were (a column by its place in `cols`)
//   F.keys             the columns of the sheet in its order, by key ("#3": one the record does not know, by its number);  slot(key), key(slot), col(slot)
//   F.start            the filters the sheet keeps, as the reader's own state begins (by number): the reader may lift one for the visit, what is kept stays
//   sheet(look, edit)  the sheet as it is drawn: the look laid on it; `edit`: with the filters it keeps, as it is typed in
//   F.hold, F.rows     how many columns stand held and the rows' size as the page has them now: a save reads them
//   look()             what the record and the sheet's own values say of the columns together: one look
//   order(st, memo)    the rows of the sheet the reader's state lets through, in its order, or null where nothing is asked;  shown() the same as rows of the record
//   whyOrder("sort" | "filter")  why no order of the reader's own can be asked, in words, or ""
//   offer(slot), chip(slot, f)   what a column's filter offers, and the words of one in use;  foot(rows, sheet, later)   the line of totals
//   kind(slot, label, words)     what a column is, for its heading: the record's, else the reader's own rule
//   kept(sheet)        { sheet, look(d) }: what a save keeps: no column that is worked out, a renamed heading as the file has it, a file's columns in their order; the look
//                      as the sheet stood, by the keys of the record the save makes
//
// A data source started empty (step NE1; the owner, 23 December 2026: "a new sheet, and the user can paste there, or the user can manually input"):
//   begins(s)          { row, col, more }: where what stands in the sheet begins (row -1: nothing does), and whether a second row holds something
//   cut(s)             the sheet as its first save keeps it: only what was typed or pasted, without the empty rows and columns round it, which the app put there
//   unnamed(s, word)   the acts that give its columns usual names (Column A, Column B…) in a row of their own, for a first row that is data; `word` "Column" as the reader reads it
//
// A column a formula makes in a source whose data is not changed here (step OE1; PORTAL.cells `grows`, `keyed`):
//   F.mades(sheet)     what a save keeps of the columns made or changed: { calc, calcN, keys: { number: key }, anew: [ids to work out anew], said: [words for the history], none: [the names of
//                      those with no formula yet, which are not kept] }, or null where there is none
//   works(d, wait, all)  a promise of { id: [a value a row] } of every such column of a kept record that has none for its rows (`all`: of every one): laid as the sheet that shows them and
//                      worked out by the one engine, a part at a time (`wait(fn)` between two); settles what each gives (`is`) where that is not known yet
PORTAL.sheetface = (function () {
  "use strict";
  var P = PORTAL, LATE = 300000, SMALL = 50000, NO = {};
  function low(t) { return String(t == null ? "" : t).toLowerCase(); }
  var LAST = new WeakMap();      // the last order worked out over a record's rows, by their description
  // lines({ at, words }, n, counted, rowsIn) -> { to, turned }: the sheet's row of each of a record's `n` rows, where they are not simply one after another (`to` null: they are), and whether months across the
  // columns were turned, so no row of the record is one of the sheet
  function lines(seen, n, counted, rowsIn) {
    var T = seen.words, ax = seen.at, ln = T.length - 1 !== n || counted ? rowsIn(T) : null, to = null; if (ln || ax) { to = new Int32Array(ln ? ln.at.length : n); to.forEach(function (x, i) { var t = ln ? ln.at[i] : i + 1; to[i] = ax ? ax[t] : t; }); }
    return { to: to, turned: !!ln && (ln.across || ln.at.length !== n), tot: ln && !ln.tot ? null : ln ? ln.tot.map(function (t) { return ax ? ax[t] : t; }) : [] };
  }
  function of(o) {
    var X = P.cells, G = P.grid, S = P.sources, rec = o.rec, raw = o.raw || {}, d = o.table, n = d.rows.length, C = {}, file = !!rec.file, seen = o.seen, F = { n: n, list: null, seen: !!seen };
    d.cols.forEach(function (k, i) { C[k] = i; });
    // the record's columns, each with how its values are written and searched
    var cols = F.cols = rec.cols.map(function (c) {
      var g = { key: c.key, label: c.label, is: c.kind, over: (d.over || NO)[c.key] || null, what: c.what, icon: c.icon, own: c.own !== undefined, at: C[c.key] };
      var dy = S.dayAt(d, c.key), nm = dy < 0 || c.kind === "month" ? null : d.dims[c.key] || [];
      // a date with its day (step IN2): the day's number, its words where it is none, its month where the file gave a month alone; the filter, the order and the words of its cell are a date's
      if (dy >= 0) { g.kind = "month"; g.get = function (i) { var r = d.rows[i], v = r[dy]; return v != null ? v : nm ? S.written(nm[r[g.at]]) : r[g.at]; }; g.write = function (v) { return typeof v === "number" ? S.dayWords(v) : /^\d{4}-\d{2}$/.test(v) ? o.month(v) : v == null ? "" : String(v); }; g.find = function (v) { return g.write(v) + " " + G.monthOf(v); }; }
      else if (c.kind === "month") { g.kind = "month"; g.write = o.month; g.find = function (v) { return v ? o.month(v) + " " + v : ""; }; }
      else if (c.kind === "dim") { var names = d.dims[c.key] || []; g.kind = "text"; g.asks = { name: function (v) { return names[v] == null ? "" : String(names[v]); } }; g.raw = function (v) { return names[v]; }; g.write = function (v) { var t = names[v]; return t == null ? "" : P.filters ? P.filters.called(t, names) : String(t); }; g.find = g.says = function (v) { return S.written(names[v]); }; var tl = c.own === undefined ? S.saidAt(d, c.key) : -1; if (tl >= 0) { g.says1 = function (i) { var r = d.rows[i]; return r[tl] != null ? String(r[tl]) : S.written(names[r[g.at]]); }; } }      // `says`: what its cell shows, empty where the file's is (step SV1); a filter, a chart and the profile name it "Not given"
      else {
        g.kind = "num"; g.nf = c.own === undefined ? S.formOf(raw, c.key) : null; g.nf0 = c.own === undefined ? S.filed(raw, c.key) : null; var fy = c.own === undefined ? S.saidAt(d, c.key) : -1, pc = (g.nf && g.nf.k !== "num") || (g.nf0 && g.nf0.k !== "num");      // how its figures are written, and the words of a cell that holds none ("n/a", step IN2)
        if (fy >= 0 || pc) g.says1 = function (i) { var r = d.rows[i]; return fy >= 0 && r[fy] != null ? String(r[fy]) : S.figWords(r[g.at], g.nf, g.nf0); };
        g.write = o.figure; g.find = function (v) { return v == null ? "" : String(v); }; }
      return g;
    });
    // the face the page had a moment ago, over the very same rows and columns (into Edit and out of it, a look changed): what it read down a column and added up is kept
    var prev = o.was, same = prev && prev.table && prev.table.rows === d.rows && prev.table.dims === d.dims && prev.cols.length === cols.length && cols.every(function (c, i) { var w = prev.cols[i]; return w.key === c.key && w.label === c.label && w.is === c.is && w.at === c.at && JSON.stringify(w.over) === JSON.stringify(c.over); }) && JSON.stringify(prev.calc) === JSON.stringify(raw.calc);
    F.table = d; F.calc = raw.calc;
    var D = F.desc = same ? prev.desc : { n: n, cols: cols, at: function (i, c) { var k = cols[c], v = k.get ? k.get(i) : d.rows[i][k.at]; return v === undefined ? null : v; } };
    // a cell's words as they would be typed: a figure its digits, a month and a grouping's value as they are written
    var say = function (c, i) { var v = D.at(i, c); return cols[c].says1 ? cols[c].says1(i) : cols[c].kind === "num" ? (v == null ? "" : digits(v)) : (cols[c].says || cols[c].write)(v); };
    // the same for a run of a column's rows, read down the record's own list: a band of the sheet at once
    var run = function (c, from, many) { var q = cols[c], R = d.rows, k = q.at, num = q.kind === "num", w = q.kind === "dim" ? d.dims[q.key] || [] : null, a = new Array(many), i, v; for (i = 0; i < many; i++) { v = q.get ? q.get(from + i) : R[from + i][k]; if (q.says1) a[i] = q.says1(from + i); else if (num) a[i] = v == null ? "" : digits(v); else if (w) { v = w[v]; a[i] = v == null ? "" : String(v); } else a[i] = (q.says || q.write)(v === undefined ? null : v); } return a; };
    var slotOf = {}, colOf = {}, way = {}, heads = {}, B, rowOf = function (i) { return i + 1; }, recOf = function (r) { return r - 1; }, mask = false, counted = null;
    var put = function (slot, c) { slotOf[cols[c].key] = slot; colOf[slot] = c; if (cols[c].kind === "num" && (cols[c].own || !seen || file)) way[slot] = 1; };
    // (step R-Read-1) of a sheet of several tables the columns of the source are named in the line of names of the one that is counted, wherever it stands by now, and in its own columns: never in the sheet's first row, which may be another table's
    var T9 = seen && raw && raw.source && raw.source.table && raw.source.table.c, H9 = T9 ? (seen.at ? seen.at[S.headAt(raw)] : S.headAt(raw)) : 0, top = function (s) { var r = T9 ? X.rowNow(s, H9) : 0; return r > 0 ? r : 0; };
    if (!seen) {
      var own = null; cols.forEach(function (c, i) { put(i, i); if (c.own) (own = own || {})[i] = 1; else if (rec.cols[i].was) heads[i] = { was: rec.cols[i].was, now: c.label }; });
      // the sheet as the file gives it wears the file's own forms (`nf0`); one chosen in the app is laid over it with the look, so a save tells the two apart and keeps the chosen one (F334: it took the chosen one for the file's and dropped it at the next save)
      var wear = {}; cols.forEach(function (c, i) { if (c.nf0) wear[i] = c.nf0; }); B = X.lazy({ n: n + 1, m: cols.length, own: own, way: way, nf: wear, tg: raw && raw.sheet && raw.sheet.tg, whose: rec.id, all: !!raw && raw.counted === 1, at: function (slot, r) { return r ? say(slot, r - 1) : cols[slot].label; }, run: function (slot, r, many) { return run(slot, r - 1, many); } });
    } else {
      B = seen.sheet; var by = {}, had = {}, m = X.cols(B), c, L = raw.labels || {}, mine = [];
      cols.forEach(function (q, i) { if (q.own) mine.push(i); else by[low(L[q.key] == null ? q.key : L[q.key])] = i; });
      // a column of the sheet and one of the record are the same by the name the reader gave its heading: none is "Column 3", one met before has its number
      for (c = 0; c < m; c++) { var l0 = String(X.shows(B, H9, c)).replace(/\s+/g, " ").trim().slice(0, 60) || "Column " + (c + 1), l = l0, k = 1; while (had[low(l)]) l = l0 + " " + (++k); had[low(l)] = 1; if (by[low(l)] !== undefined && !(T9 && (c < T9[0] || c > T9[1]))) put(X.colId(B, c), by[low(l)]); }
      // a renamed column shows its name; the file's own stands again when the sheet is kept
      cols.forEach(function (q) { var slot = slotOf[q.key], at = slot === undefined ? -1 : place(B, slot), was, now; if (at < 0 || !(d.labels || NO)[q.key]) return; was = X.shows(B, H9, at); if (low(L[q.key]) === low(q.label)) return; now = X.act(B, { k: "put", at: [H9, at], t: q.label }); heads[slot] = { was: was, now: X.shows(now, H9, at) }; B = now; });
      // which lines are rows of the record: every one of them, but a title, a total and an empty one the reader left out; none where months across the columns were turned
      var LS = lines(seen, n, raw.counted, o.rowsIn), to = LS.to, turned = LS.turned, rows = X.rows(B);
      if (to) {
        var back = new Int32Array(rows).fill(-1); to.forEach(function (x, i) { back[x] = i; });
        mask = true; counted = back; rowOf = function (i) { return to[i]; }; recOf = function (r) { return r < rows ? back[r] : -1; };
      }
      if (turned) recOf = null; var adds9 = ((raw.source || NO).adds || []).map(function (t) { return seen.at ? seen.at[t] : t; });      // those it left out by their formulas alone, which the sheet finds for itself
      if (mine.length && !turned) { var first = m; B = X.plus(B, mine.length, function (i, r) { if (!r) return cols[mine[i]].label; var x = recOf(r); return x < 0 || x >= n ? "" : say(mine[i], x); }); mine.forEach(function (ci, i) { put(X.colId(B, first + i), ci); }); }
      if (Object.keys(way).length) B = X.asFile(B, way);
      if (!turned && !raw.counted && LS.tot) X.addsKnown(B, LS.tot.filter(function (r) { return adds9.indexOf(r) < 0; }));      // which of its rows hold a word for a total is known since it was read (step R-Twice)
      if (X.merges(B).length) { var mf = {}; cols.forEach(function (q) { if (slotOf[q.key] !== undefined) mf[slotOf[q.key]] = q.kind === "num"; }); var hq = S.headAt(raw); B = X.namesIn(B, mf, seen.at ? seen.at[hq] : hq); }      // which of its columns hold figures, for what a merged cell says of the rows it covers (step FF2)
    }
    if (!seen) X.addsKnown(B, []);      // a file's own rows, its totals left out as it was read
    if (recOf) recOf = (function (was) { return function (r) { var i = was(r); return i < n ? i : -1; }; })(recOf);      // the total row of a look is no row of the record (step OE1)
    function place(s, slot) { for (var c = 0, m = X.cols(s); c < m; c++) if (X.colId(s, c) === slot) return c; return -1; }
    var slots = []; for (var j = 0; j < X.cols(B); j++) slots.push(X.colId(B, j)); var keyOf = function (slot) { return colOf[slot] === undefined ? "#" + slot : cols[colOf[slot]].key; }, slotAt = function (key) { return slotOf[key] !== undefined ? slotOf[key] : /^#\d+$/.test(key) ? +key.slice(1) : -1; };
    function placesOf(c, list) { var by1 = {}; (d.dims[cols[c].key] || []).forEach(function (t, i) { by1[t] = i; }); return list.map(function (t) { return t === "Not given" && by1[t + "\u200b"] !== undefined ? by1[t + "\u200b"] : by1[t === "" ? "Not given" : t]; }).filter(function (v) { return v !== undefined; }); }      // a grouping's words as their places in its list
    F.unticks = function (c, list) { return seen || cols[c].get ? placesOf(c, list) : list; };
    F.keys = slots.map(keyOf); F.slot = slotAt; F.key = keyOf; F.col = function (slot) { return colOf[slot] === undefined ? -1 : colOf[slot]; }; F.place = place; F.row = function (i) { return rowOf(i); }; F.own = function (slot) { return colOf[slot] !== undefined && cols[colOf[slot]].own; };
    // what its columns wear, by their keys (step OE1): kept with the record's look, so a newer file wears it too, and laid on the sheet before anything is asked of it
    var B0 = B;      // the sheet as its file writes it, before any look of the reader's
    B = X.wearing(B, S.look.clean(raw.look, F.keys), slotAt, function (slot) { return colOf[slot] === undefined || cols[colOf[slot]].over ? "" : cols[colOf[slot]].is; });      // (a column that is one division is no average there: its total is said right below, step R-Total-3)
    // a column the reader's formula works out has its sum in a total row that stands already, as every other (point F235): it is none of what a save keeps
    if (X.values(B).total) cols.forEach(function (q) { var c = q.own ? place(B, slotOf[q.key]) : -1, z = X.rows(B) - 1, A = P.formula.addr; if (c >= 0 && z > 1 && /^(sum|avg)$/.test(q.is) && !X.raw(B, z, c)) B = X.act(B, { k: "put", at: [z, c], t: q.over && place(B, slotOf[q.over.a]) >= 0 && place(B, slotOf[q.over.b]) >= 0 ? X.divSay({ a: place(B, slotOf[q.over.a]), b: place(B, slotOf[q.over.b]), n: q.over.sn, m: q.over.sm }, z - 1) : "=SUBTOTAL(" + (q.is === "sum" ? 9 : 1) + "," + A(1, c) + ":" + A(z - 1, c) + ")", own: 1 }); });
    // whether its table does not stand in it row under row from the second one on: headings lower down, months across, a total or a title between the rows. A formula of a whole column would then read other rows
    // here than the table has, so a column is made on the table itself, laid as the app reads it (`o.table1`, decision 9940)
    F.apart = !!seen && (S.headLow(raw) || !recOf || (mask && (function () { var used = {}, i, h = S.headAt(raw), T = seen.words; for (i = 0; i < n; i++) if (rowOf(i) !== i + 1) return true; for (i = n + 1; i < X.rows(B); i++) used[i] = 1;
      return T.some(function (r, t) { return t > h && used[seen.at ? seen.at[t] : t] && r.some(function (w) { return /\S/.test(String(w == null ? "" : w)); }); }); })()));
    if (F.apart || o.table1) B = X.owned(B, F.apart ? null : mo, F.apart ? "This sheet is not one table from its first row on. Press Add a column, then Calculate: the column is made on its table." : "", !!o.table1);
    // the filters the sheet keeps begin the reader's own state; the sheet that is read has them lifted
    var mo = null, nowAt = function (k) { return slotAt(S.keyNow(raw, k) || k); }; (raw.calc || []).forEach(function (c) { var k = c && S.ownKey(c); if (slotOf[k] !== undefined) (mo = mo || {})[slotOf[k]] = { fm: S.asFormula(raw, c), fa: c.fa, by: F.apart ? "" : X.rekeyed(S.readAs(raw, c), function (y) { var x = nowAt(y); return x >= 0 ? "s" + x : null; }), of: (c.kind === "fm" ? S.fmKeys(c.fm) : [c.of || c.a, c.b]).map(nowAt).filter(function (x) { return x >= 0; }) }; }); if (mo) B = X.owned(B, mo);
    // the formula of a cell of such a column, as the formula row shows it where the sheet holds its values (step OE1): "" none
    F.formula = function (s, r, c) { var q = mo && mo[X.colId(s, c)], t = q && q.fm && r ? X.unkeyed(q.fm, X.body(s, 1)[1] - 1, function (k) { return place(s, nowAt(k)); }) : ""; return t ? P.formula.shift(t, r - 1, 0) : ""; };
    var V = X.values(B), U = B, W = B; F.start = {};
    if (V.fr && V.fl && !X.why(B, { k: "sort", by: [{ c: 0 }], head: 1, look: 1 })) { V.fl.forEach(function (f) { var g = X.filterAs(f) || Object.assign({}, f), sl = X.colId(B, f.c); if (!seen && g.in && colOf[sl] !== undefined) g.in = placesOf(colOf[sl], g.in).map(String); F.start[sl] = g; }); U = X.act(B, { k: "filter", c: null, f: null }); }
    // the look: what the record keeps of the columns, with what the sheet's own values say of them (one hidden, the first held), one look for the drawing
    F.look = function () {
      var l = S.look.clean(raw.look, F.keys), hc = V.hc ? V.hc.map(function (c) { return keyOf(X.colId(B, c)); }) : []; if (!hc.length && !V.fzc) return l; l = JSON.parse(JSON.stringify(l));
      if (hc.length) l.hide = (l.hide || []).concat(hc.filter(function (k) { return (l.hide || []).indexOf(k) < 0; })); if (V.fzc && !l.hold) l.hold = 1; return S.look.clean(l, F.keys);
    };
    F.sheet = function (look, edit) {
      var l = S.look.clean(look, F.keys), cw = {}, s = edit ? W : U; if (V.hc || V.fzc) s = X.act(s, { k: "set", v: { hc: 0, fzc: 0 } }); Object.keys(l.cw || {}).forEach(function (k) { cw[slotAt(k)] = l.cw[k]; });
      return l.order || l.cw || l.hide ? X.laid(s, { order: (l.order || F.keys).map(slotAt), cw: cw, hide: (l.hide || []).map(slotAt) }) : s;
    };
    // ---- the reader's own order: a file's rows by the record's own lists (PORTAL.grid.order), a typed table by what its cells show (PORTAL.cells.order); nothing is moved
    // a file's own per cents (F334): the record keeps 25 where the cell holds a quarter, so a filter of the reader's own is in the cell's figures, in the view as in Edit, and is asked of the record a hundred
    // times that; `per` whether the column shows them in per cent, so the filter is typed and said in per cent
    function perOf(c) { return cols[c].kind === "num" && !!cols[c].nf0 && cols[c].nf0.k === "pct"; }
    function times(v, by) { return typeof v === "number" || (v !== "" && v != null && isFinite(+v)) ? +(v * by).toPrecision(15) : v; }
    function inRecord(c, f) { if (f.r) return perOf(c) && P.filters.figure(f.r) ? { r: inRecord(c, f.r) } : f; if (!perOf(c) || !("min" in f || "max" in f)) return f; var o = Object.assign({}, f); if ("min" in f) o.min = times(f.min, 100); if ("max" in f) o.max = times(f.max, 100); return o; }
    // the levels a state is sorted by, the first one first (step FL2, D35 and D36): `key` and `dir` with `how`, then `then` [[slot, dir, how]]; a column with an order of one's own stands in it, but where its
    // level says "az"; `F.mine`: that order by the column's number
    F.setMine = function (mine) { F.mine = {}; Object.keys(mine || {}).forEach(function (k) { var sl = slotAt(k); if (sl >= 0) F.mine[sl] = mine[k]; }); }; F.setMine(S.look.clean(raw.look, F.keys).mine);
    F.mines = function () { var o = {}, n = 0; Object.keys(F.mine).forEach(function (k) { o[keyOf(+k)] = F.mine[k]; n++; }); return n ? o : undefined; };
    F.levels = function (st, at) { return (st.key >= 0 ? [[st.key, st.dir, st.how]].concat(st.then || []) : []).map(function (l) { var top = /^c:/.test(l[2] || "") ? l[2].slice(2) : "", c = at(l[0]), T; if (top && !seen) { T = new Set(X.dyed(U, place(U, l[0]), [top])); return { c: c, down: l[1] < 0, rank: function (i) { return T.has(i + 1) ? 0 : 1; } }; } return { c: c, down: l[1] < 0, top: top || undefined, hand: l[2] ? null : F.mine[l[0]] || null }; }).filter(function (l) { return l.c !== undefined && l.c >= 0; }); };
    var asked = function (st) { return !!(st.q || st.key >= 0 || st.only || Object.keys(st.filters).some(function (k) { return st.filters[k]; })); };
    var narrows = function (st) { return asked({ q: st.q, key: -1, only: st.only, filters: st.filters }); };      // (a sort alone shows the same rows: their line of totals stands)
    F.order = function (st, memo) {
      F.found = null; F.list = null; if (!asked(st)) return null; var out, i, l, fl = {};
      if (!seen) {
        var only = st.only, on = null; Object.keys(st.filters).forEach(function (k) { var f = st.filters[k], h; if (!f || !f.dye) return; h = X.dyed(U, place(U, +k), f.dye).map(function (r) { return r - 1; }); if (on) { var H = new Set(h); on = on.filter(function (r) { return H.has(r); }); } else on = h; });
        if (on) { if (only) { var H0 = new Set(only.rows); on = on.filter(function (r) { return H0.has(r); }); } only = { rows: on }; }      // (step FL2, D40) the colours first, so what ranks ranks among them
        Object.keys(st.filters).forEach(function (k) { if (st.filters[k] && !st.filters[k].dye && colOf[k] !== undefined) fl[colOf[k]] = inRecord(colOf[k], st.filters[k]); });
        // the page left and opened again over the very same rows (the same `D`) with the filter and the order it kept (step FL2, D41): the answer it had stands, worked out once; one that names rows or puts a colour on top is asked anew
        var lv = F.levels(st, function (k) { return colOf[k]; }), sig = only || lv.some(function (x) { return x.rank; }) ? "" : JSON.stringify([st.q || "", lv, fl, P.kpiHost && P.kpiHost.today ? P.kpiHost.today() : ""]), had = sig ? LAST.get(D) : null;
        if (had && had.sig === sig) { l = had.l; memo.g = had.g; } else { l = G.order(D, { q: st.q, by: lv, filters: fl, only: only }, memo.g || (memo.g = {})); if (sig) LAST.set(D, { sig: sig, l: l, g: memo.g, rows: memo.g.rows }); }
        F.list = l; F.found = narrows(st) ? (had && had.l === l ? had.rows : memo.g.rows) : null; out = new Array(l.length); for (i = 0; i < l.length; i++) out[i] = l[i] + 1; if (V.total && X.rows(U) > n + 1) out.push(n + 1); return out;      // the total row its looks put on stands last too
      }
      l = X.order(U, { head: 1, q: st.q, fl: Object.keys(st.filters).filter(function (k) { return st.filters[k]; }).map(function (k) { var c = place(U, +k), f = st.filters[k]; return f.k ? Object.assign({}, f, { c: c }) : X.filterOf(c, f); }).filter(Boolean), by: F.levels(st, function (k) { return place(U, k); }),
        only: st.only ? { rows: st.only.rows.map(rowOf) } : null }, memo);
      F.found = narrows(st) ? memo.found : null; if (counted) l = l.filter(function (r) { return counted[r] >= 0; }); if (recOf) F.list = l.map(recOf);
      return V.total && X.rows(U) > 1 && l[l.length - 1] !== X.rows(U) - 1 ? l.filter(function (r) { return r !== X.rows(U) - 1; }).concat([X.rows(U) - 1]) : l;      // the total row stands last, the whole table's; searched or filtered, the line of totals under it speaks for the rows that show (step SV1)
    };
    F.counts = function (l) { return V.total && l.length && l[l.length - 1] === X.rows(U) - 1 ? l.length - 1 : l.length; };      // how many of the rows an order gives are rows of the data (step SV1)
    F.shown = function () { return F.list; };
    // whether the rows can be put in an order of the reader's own, and why not: a cell across rows holds them together
    F.whyOrder = function (k) { return seen && (B.low || X.merges(B).length) ? X.why(B, k === "filter" ? { k: "filter", c: 0, f: { k: "v", v: [] }, head: 1 } : { k: "sort", by: [{ c: 0 }], head: 1, look: 1 }) : ""; };
    function monthOr(w) { return function (v) { return /^\d{4}-\d{2}$/.test(v) ? o.month(v) : w(v); }; }      // a month a filter names among a column's values, as the page writes it
    // what the ways beside the ticks ask of a column (step FL2; PORTAL.filterways): its newest day and today, whether it holds days, and a value's name with its way back
    F.ways = function (slot, O, s, at) {      // `s`, `at`: in Edit, the sheet as it stands and the column's place in it
      var c = colOf[slot], own = seen || !!s, A = own ? X.asks(s || U, s ? at : place(U, slot)) : G.askOf(D, c), L = O.list || [], raw = !own && O.kind === "text" ? A.name : String, by = own ? X.byAsk(s || U) : -1;
      return { days: L.some(function (x) { return x[2]; }), months: L.map(function (x) { return x[0]; }).filter(function (m) { return /^\d{4}-\d{2}$/.test(m); }), get top() { return O.kind === "month" ? A.top : ""; }, now: A.now, month: o.month, raw: raw,
        id: function (nm) { var b = P.filters.bare, x = L.filter(function (y) { return b(raw(y[0])) === b(nm); })[0]; return x ? String(x[0]) : null; }, by: own ? (by >= 0 ? String(X.shows(s || U, 0, by)).trim() : "") : (cols.filter(function (q) { return q.kind === "num" && q.is !== "avg"; })[0] || NO).label || "" };
    };
    function fileSaid(c) { var A = G.askOf(D, c); return { count: o.count, old: !!A.now && A.top < A.now, kept: G.kept(D, c) }; }
    F.offer = function (slot) {
      var c = colOf[slot], k = c === undefined ? null : cols[c]; if (!seen && k.get) return { kind: "month", list: k.offer || (k.offer = G.dated(G.column(D, c))), text: k.write };
      if (!seen) { var f = o.facts(k.key), by = perOf(c) ? 0.01 : 1; return { kind: k.kind, list: G.offers(f), text: function (v) { return k.write(v); }, lo: f ? times(f.min, by) : undefined, hi: f ? times(f.max, by) : undefined, per: by !== 1 && (k.nf || NO).k === "pct" }; }
      var at = place(U, slot), O = X.offer(U, at, k ? k.kind : F.kind(slot).is === "month" ? "month" : /^(sum|avg)$/.test(F.kind(slot).is) ? "num" : "text", true); // a total row and a title the reader leaves out are none of the rows it can let through
      if (counted && O.kind !== "num") { var less = {}, any = false, r, t; for (r = 1; r < counted.length; r++) if (counted[r] < 0) { t = String(X.shows(U, r, at)).trim(); if (O.kind === "month" && X.rules.monthKey(t)) { less["~" + t] = (less["~" + t] || 0) + 1; t = X.rules.monthKey(t); } less["~" + t] = (less["~" + t] || 0) + 1; any = true; } var left = function (l) { return l.map(function (x) { return [x[0], x[1] - (less["~" + x[0]] || 0)].concat(x[2] ? [left(x[2])] : []); }).filter(function (x) { return x[1] > 0; }); }; if (any) O.list = left(O.list); }
      var fs = O.kind === "num" && counted && k && recOf ? o.facts(k.key) : null; if (fs && !O.per) { O.lo = fs.min; O.hi = fs.max; }
      return { kind: O.kind, list: O.list, text: O.kind === "month" ? monthOr(X.writes(U, at)) : X.writes(U, at), lo: O.lo, hi: O.hi, per: O.per };
    };
    // a filter of the reader's own as the sheet's own are written: a file's names a value by its number, the sheet by its words (step OE1: it goes along into Edit)
    F.asSheet = function (slot, f) { if (f.k) return f; var c = colOf[slot]; return X.filterOf(0, !seen && f["in"] ? { "in": f["in"].map(function (v) { return S.written((cols[c].raw || cols[c].write)(+v)); }) } : f); };
    // a grouping's value as a filter of this sheet names it: a file's by its number in the list, a typed one by its words (none: "" too, which the reader names "Not given")
    F.ticks = function (c, list) { if (cols[c].get) return list.map(function (v) { return typeof v === "number" ? S.written((d.dims[cols[c].key] || [])[v]) : String(v); }); if (!seen) return list.map(String); var out = []; var typed = (d.dims[cols[c].key] || []).indexOf("Not given\u200b") >= 0; list.forEach(function (v) { var t = (cols[c].raw || cols[c].write)(v); if (t == null) t = ""; if (t !== "Not given" || !typed) out.push(t === "Not given" ? t : S.written(t)); if (t === "Not given") out.push(""); }); return out; };
    F.dyes = function (slot) { return X.dyesIn(U, place(U, slot)); };
    F.chip = function (slot, f) {
      if (f.dye) return String(X.shows(U, 0, place(U, slot))).trim() + ": " + f.dye.map(o.dye || String).join(", ");
      var c = colOf[slot], k = c === undefined ? null : cols[c], g = f.r ? (P.filters.figure(f.r) ? "num" : "text") : "in" in f ? "text" : "from" in f || "to" in f ? "month" : "num", at = seen ? place(U, slot) : -1, label = k ? k.label : String(X.shows(U, 0, at)).trim(), per = g === "num" && (seen ? X.offer(U, at, "num").per : perOf(c) && (k.nf || NO).k === "pct");
      return G.chip({ label: label, kind: g, write: g === "month" ? o.month : g === "text" && !f.r ? (seen ? monthOr(X.writes(U, at)) : k.write) : function (v) { return o.figure(per ? +(v * 100).toPrecision(15) : v) + (per ? "%" : ""); } }, f, f.r ? (seen ? X.saidOf(U, at, o.count) : fileSaid(c)) : { count: o.count });
    };
    F.kind = function (slot, label, words) { var c = colOf[slot], q = c === undefined ? null : cols[c]; if (q) return { is: q.is, what: q.what, icon: q.icon }; return o.kind(label == null ? "" : label, words || []); };
    // ---- the line of totals: a column that is added up by the engine's exact sum over the rows that show, an averaged one left empty; read from the record, or, once a cell was typed over, from the sheet
    var FT = same && prev.all() || { key: null, words: null }, sums = cols.map(function (c, i) { return i; }).filter(function (i) { return cols[i].is === "sum" && slotOf[cols[i].key] !== undefined; }), OPEN = null, OUT = null;      // (`OUT`: how many of its rows added up others as Edit began, as many as `n` leaves out: a source it reads may change meanwhile, step R-Twice)
    F.opened = function (s) { OPEN = s; OUT = s ? X.adds(s).rows.length : null; }; var ALL = FT.key === "all" ? FT : null; F.all = function () { return ALL; };      // the whole table's own totals, kept: a filter or a search cleared adds nothing up again
    function summed(c, a) { var nf = cols[c].nf; return nf && nf.k !== "pct" ? X.rules.tword({ t: P.formula.numSay(a), nf: nf }, {}).t : o.figure(a); }      // a column of money adds up with its sign
    // a column that is one division says its two totals divided there too, with its word (step R-Total-3, F421): { t, how }; "" where no row has a figure of it
    var DIVS = cols.map(function (q, i) { return i; }).filter(function (i) { return cols[i].over && slotOf[cols[i].key] !== undefined; }), colAt = function (key) { for (var i = 0; i < cols.length; i++) if (cols[i].key === key) return i; return -1; };
    function dsaid(c, v) { var nf = c === undefined ? null : cols[c].nf; if (v === null) return ""; return { t: nf ? X.rules.tword({ t: P.formula.numSay(Math.round(v * (nf.k === "pct" ? 1e4 : 100)) / (nf.k === "pct" ? 1e4 : 100)), nf: nf }, {}).t : o.figure(v), how: "div" }; }
    function dadded(c, list) {
      var q = cols[c].over, va = G.column(D, colAt(q.a)), vb = G.column(D, colAt(q.b)), a = 0, b = 0, i, k, len = list ? list.length : n; for (i = 0; i < len; i++) { k = list ? list[i] : i; if (va[k] == null || !vb[k]) continue; a = P.exact.add(a, va[k]); b = P.exact.add(b, vb[k]); } return dsaid(c, b ? q.n * a / b / q.m : null);
    }
    function some(k) { return o.count(k) + " of " + o.count(n) + (n === 1 ? " row" : " rows"); }      // narrowed: how many of them show
    function known(key, l) { FT = { key: key, words: added(l) }; if (key === "all") ALL = FT; return FT.words; }
    function added(list) { var w = { all: list && F.found ? some(list.length) : "All " + o.count(list ? list.length : n) }; if (P.ledger) P.ledger.did("gridFoot"); sums.forEach(function (c) { if ((d.mixed || {})[cols[c].key]) { w[slotOf[cols[c].key]] = ""; return; } var vs = G.column(D, c), a = 0, i, len = list ? list.length : n, v; for (i = 0; i < len; i++) { v = vs[list ? list[i] : i]; if (v != null) a = P.exact.add(a, v); } w[slotOf[cols[c].key]] = summed(c, cols[c].nf0 && cols[c].nf0.k === "pct" && (cols[c].nf || NO).k !== "pct" ? +(a / 100).toPrecision(15) : a); }); DIVS.forEach(function (c) { w[slotOf[cols[c].key]] = dadded(c, list); }); return w; }      // `gridFoot`: a total's line added up, counted
    // the line under a sheet says nothing of an averaged column, of one that was made a per cent since it was opened neither (step R-Total-2)
    F.foot = function (list, s, later) {
      var less = function (w) { if (!w || !s || !OPEN || s === OPEN) return w; var o = null; for (var c = 0; c < X.cols(s); c++) { var x = X.colId(s, c); if (w[x] && (w[x].how || F.per(s, c) === "avg") && !F.overIn(s, c)) { o = o || Object.assign({}, w); o[x] = ""; } } return o || w; }; return less(foot0(list, s, later && function (w) { later(less(w)); }));
    };
    var foot0 = function (list, s, later) {
      var K1 = !F.found && s ? X.runs(s) : null; if ((!sums.length && !(OPEN && s && OPEN !== s && newSums(s).length)) || (list && !list.length) || (s && X.values(s).total && X.rows(s) > 1)) return false;      // with the total row on no second line says the same (step SV1): narrowed too, it adds up the rows that show (step OE1)
      if (K1 || (s && X.looks(s) && X.rows(s) < X.rows(B)) || !recOf || (OPEN && s && (X.looks(s) ? X.growing(s).length : !X.sameRows(OPEN, s)))) return typed(s, later);
      var key = F.found || "all"; if (key === "all" && ALL) FT = ALL; if (FT.key === key) return FT.words; var l = F.list, cells = (l ? l.length : n) * cols.filter(function (c) { return c.kind === "num"; }).length;
      if (cells <= LATE || !later) return known(key, l);
      if (FT.due === key) { FT.tell = later; return null; } FT = { key: null, words: null, due: key, tell: later };      // asked again before it is in: worked out once, the last one who asked hears it
      o.wait(function () { var tell = FT.tell; if (F.list !== l || FT.due !== key) return; tell(known(key, l)); }); return null;
    };
    // whether an act on a column's whole form says its kind (step R-Total-2, F459): "avg" it was made a per cent, here or before, and is one still; "sum" that was taken off here; "" no such act, or its kind was chosen by
    // hand. The act is noted by the sheet (`PORTAL.cells.perSet`) and by the record; no cell is asked
    F.per = function (s, c) {
      var slot = X.colId(s, c), q = colOf[slot] === undefined ? null : cols[colOf[slot]], had = !!q && S.perMade(raw, q.key), now = X.perSet(s, slot); if (q && S.handKind(raw, q.key)) return "";
      return (now === undefined ? had : now) ? "avg" : had ? "sum" : "";
    };
    // what column c of a sheet of this source is as it stands now: the record's, else by its own words (step SV1: a total row's sums; F312: a group's line), asked once a column of a sheet; an act on its whole form stands over it
    var KO = new WeakMap();
    F.kindIn = function (s, c) {
      var id = X.colId(s, c), k = KO.get(s), w = [], r, m, c0 = F.col(id), so = function (x) { return (k[c] = (/^(sum|avg)$/.test(x) && F.per(s, c)) || x); }; if (!k) KO.set(s, k = {}); if (k[c]) return k[c];
      if (X.looks(s) && (r = F.grownAs(s, c)) !== null) return so(r || "none");      // (step OE1c) a column of a formula, as it will be kept
      if (c0 >= 0 && (S.headLow(raw) || String(X.shows(s, 0, c)).trim() === String(cols[c0].label).trim())) { if (cols[c0].over && !X.looks(s) && !F.overIn(s, c)) return so(S.isRate((raw.calc || []).filter(function (x) { return x && S.ownKey(x) === cols[c0].key; })[0] || {}, raw) ? "avg" : "sum"); return so(F.kind(id).is); }      // (step RF2) headed otherwise since, it is another column: read off its words as typed, as Save reads it; its Total row is no row of its data, and is not read (point F347)
      for (r = 1, m = Math.min(X.footRow(s) > 0 ? X.footRow(s) : X.rows(s), 1000); r < m; r++) w.push(X.raw(s, r, c).charAt(0) === "=" ? X.shows(s, r, c) : X.raw(s, r, c)); r = F.kind(-1, X.shows(s, 0, c), w).is; if (c0 >= 0 && X.perSet(s, id) !== undefined && /^(sum|avg)$/.test(r) && /^(sum|avg)$/.test(cols[c0].is)) r = cols[c0].is; return so(r);      // (once its form was given or taken here it is what a Save keeps of it: the kind it has in the source)
    };
    // a column that is one division (step R-Total-3, F421), as it stands now: where its two columns are in this sheet and what their totals are multiplied and divided by; null for any other. One of a formula made or
    // changed there is asked as a save will keep it; one whose side is no longer added up there (its Kind, a per cent put on it) is none
    var OVS = new WeakMap();
    F.overIn = function (s, c) {
      var had = OVS.get(s), slot = X.colId(s, c), q = colOf[slot] === undefined ? null : cols[colOf[slot]], grew, M, r2, x, o, at, a, b; if (!had) OVS.set(s, had = {}); if (had[c] !== undefined) return had[c]; had[c] = null;
      grew = X.growing(s).length ? X.growing(s) : null; if (grew && (X.looks(s) ? grew.some(function (y) { return y.slot === slot; }) : true)) {
        M = MADE.get(s); if (!M) MADE.set(s, M = F.mades(s)); r2 = M && Object.assign({}, raw, { calc: M.calc }); x = M && M.keys[slot] && M.calc.filter(function (y) { return S.ownKey(y) === M.keys[slot]; })[0]; o = x ? S.divided(x, r2) : M && M.keys[slot] === undefined && q ? q.over : null;
        at = function (k) { for (var j in (M || NO).keys || NO) if (M.keys[j] === k) return place(s, +j); return slotOf[k] === undefined ? -1 : place(s, slotOf[k]); };
      } else { o = q && q.over; at = function (k) { return slotOf[k] === undefined ? -1 : place(s, slotOf[k]); }; }
      if (!o || (a = at(o.a)) < 0 || (b = at(o.b)) < 0 || F.kindIn(s, a) !== "sum" || F.kindIn(s, b) !== "sum") return null; return (had[c] = { a: a, b: b, n: o.sn, m: o.sm });
    };
    // the acts that stand, for the look (`named`: the keys by their slots); a column averaged by itself needs none
    function perOn(s, named) {
      var o = {}; for (var c = 0; c < X.cols(s); c++) {
        var slot = X.colId(s, c), k = named[slot], q = colOf[slot] === undefined ? null : cols[colOf[slot]], v = q ? S.perOf(raw, q.key) & 2 : 0; if (!k) continue;
        if (F.per(s, c) === "avg" && (q && (q.over || S.perMade(raw, q.key)) || (F.grownAs(s, c) || (q ? q.is : "")) !== "avg")) v |= 1; if (v) o[k] = v;
      } return o;
    }
    // the columns a formula made since the sheet was opened that are figures to add up, as a save will read them (step FV2): asked of its first 200 rows, once a sheet
    var NEWS = new WeakMap();
    // what a column of a formula made or changed there will be once it is kept (`works`, `PORTAL.sources.isRate`), so its sum or its average reads the same before a save and after it: "sum", "avg", "dim" where words
    // stand among its answers, "" where it has none yet; null: it is no such column
    var MADE = new WeakMap();
    F.grownAs = function (s, c) {
      if (!X.looks(s)) return null; var grew = X.growing(s), slot = X.colId(s, c), q = grew.filter(function (x) { return x.slot === slot; })[0], any = false, r, x; if (!q) return null; if (!q.t) return "";
      for (r = 1; r < Math.min(X.rows(s), 201); r++) { x = X.result(s, r, c); if (!x || x.v == null || x.v === "" || typeof x.v === "object") continue; if (typeof x.v !== "number" || x.w) return "dim"; any = true; }      // (its figure is asked, never the words its form writes: "125%"; `w`: a day)
      if (!any) return ""; var M = MADE.get(s), key; if (!M) MADE.set(s, M = F.mades(s)); key = M && M.keys[slot]; x = key && M.calc.filter(function (y) { return S.ownKey(y) === key; })[0];      // (with every other column of this Edit, not saved yet either)
      r = Object.assign({}, raw, { calc: M.calc, look: Object.assign({}, raw.look, { per: undefined }) }); return x && (S.divided(x, r) || S.isRate(x, r)) ? "avg" : "sum";      // (what an act on its form says stands beside it: `F.per`)
    };
    function newSums(s) {
      var l = NEWS.get(s), c, r, w, slot; if (l) return l; NEWS.set(s, l = []); var grew = X.growing(s); for (c = 0; c < X.cols(s); c++) { slot = X.colId(s, c); if ((colOf[slot] !== undefined && !grew.some(function (q) { return q.slot === slot && cols[colOf[slot]].is !== "sum"; })) || !X.made(s, c)) continue; if (X.looks(s) && grew.some(function (q) { return q.slot === slot; })) { if (F.grownAs(s, c) === "sum") l.push(slot); continue; } for (w = [], r = 1; r < Math.min(X.rows(s), 201); r++) w.push(X.shows(s, r, c)); if (F.kind(colOf[slot] === undefined ? slot : -1, String(X.shows(s, 0, c)), w).is === "sum") l.push(slot); } return l;
    }
    // how many rows more than were read: one put in counts once something stands in it (point F116); of a large sheet the empty ones at its end alone are looked for
    function grown(s, low1) {
      var was = OPEN || B, low0 = X.body(was, 1)[1] - 1, add = low1 - low0, blank = function (r) { return !/\S/.test(X.said(s, r, r)[0].join("")); }, none = function (q, z) { return X.said(q, 1, z).filter(function (r) { return !/\S/.test(r.join("")); }).length; };
      if (add <= 0) return add; if (X.rows(s) * X.cols(s) <= SMALL) return add - Math.min(add, Math.max(0, none(s, low1) - none(was, low0))); while (add > 0 && blank(low1)) { add--; low1--; } return add;
    }
    // the sheet's own cells added up, a run at a time (PORTAL.cells.totals); a total row the reader leaves out is left out here too while the sheet is small enough to be asked again
    function typed(s, later) {
      var A = X.adds(s), low1 = X.body(s, 1)[1] - 1, w = {}, boxes = [[1, low1]], l = null, now = 0; if (mask && X.rows(s) * X.cols(s) <= SMALL) { l = X.said(s, 0, low1); var at = [], full = l.filter(function (r, i) { var on = r.some(function (t) { return /\S/.test(t); }); if (on) at.push(i); return on; }), q = full.length > 1 ? o.rowsIn(full) : { at: [] }; boxes = []; q.at.forEach(function (t) { var r = at[t], z = boxes[boxes.length - 1]; if (A.has(r)) return; now++; if (z && z[1] === r - 1) z[1] = r; else boxes.push([r, r]); }); }
      var K1 = X.runs(s), less1 = X.looks(s) && X.rows(s) < X.rows(B); w.all = K1 ? some(K1.rows.length - (A.rows.length ? K1.rows.filter(A.has).length : 0)) : less1 ? some(low1 - A.rows.length) : "All " + o.count(l ? now : Math.max(0, n + grown(s, low1) - A.rows.length + (OUT === null ? X.adds(B).rows.length : OUT)));      // the sheet's own total row is none of them (step SV1), nor is a row that adds up those over it (step R-Twice)
      var k = sums.map(function (c) { return slotOf[cols[c].key]; }).filter(function (x) { return place(s, x) >= 0; }).concat(newSums(s)), i = 0, T = null, two = [], j = 0; if (!boxes.length) return false; for (var c9 = 0; c9 < X.cols(s); c9++) if (F.overIn(s, c9)) two.push([X.colId(s, c9), F.overIn(s, c9)]);
      var base = OPEN && recOf && !K1 && !less1 && X.addsAlike(OPEN, s) ? added(null) : null, run = function (most) {
        for (; i < k.length; i++) { if (base && X.sameColumn(OPEN, s, k[i])) { w[k[i]] = base[k[i]]; continue; } var c = place(s, k[i]); T = T || X.totals(s, boxes.map(function (b) { return { r0: b[0], r1: b[1], c0: c, c1: c }; })); if (!T.more(most)) return false; var x = T.sum(); w[k[i]] = x.n ? (colOf[k[i]] !== undefined ? summed(colOf[k[i]], x.sum) : o.figure(x.sum)) : ""; T = null; }
        for (; j < two.length; j++) { var q2 = two[j][1], x2 = two[j][0]; if (base && base[x2] !== undefined && X.sameColumn(OPEN, s, x2) && X.sameColumn(OPEN, s, X.colId(s, q2.a)) && X.sameColumn(OPEN, s, X.colId(s, q2.b))) { w[x2] = base[x2]; continue; } T = T || X.divTotals(s, q2, boxes); if (!T.more(most)) return false; w[x2] = dsaid(colOf[x2], T.sum()); T = null; } return true; };
      if (run(20000)) return w; if (!later) { while (!run(1e6)); return w; } (function on() { o.wait(function () { if (run(20000)) later(w); else on(); }); })(); return null;
    }
    // the columns renamed since the sheet was opened (step OE1): { key: name }
    F.named = function (s, fresh) { var o = {}; for (var c = 0; c < X.cols(s); c++) { var slot = X.colId(s, c), at = OPEN ? place(OPEN, slot) : -1, t = String(X.shows(s, top(s), c)); if (at >= 0 && t !== String(X.shows(OPEN, top(OPEN), at))) o[(fresh && fresh[slot]) || keyOf(slot)] = t; } return o; };
    function made1(c, q) { if (q.fa) c.fa = 1; return c; }      // (step FN2: its formula was typed since several cells are worked out one by one)
    F.mades = function (s) {
      var l = X.growing(s), calc = (raw.calc || []).slice(), n = Math.floor(+raw.calcN || 0), o = { keys: {}, anew: [], said: [], none: [] }, z = X.body(s, 1)[1] - 1, at = {}; if (!l.length) return null;
      calc.forEach(function (c) { var m = /^c(\d+)$/.exec(String(c && c.id)); if (m) n = Math.max(n, +m[1]); });
      l = l.filter(function (q) { if (!q.t) o.none.push(q.name); return !!q.t; }); l.forEach(function (q) { q.key = q.was ? "f" + keyOf(q.slot).slice(1) : "fc" + (++n);      /* (a grouping of one's own given a formula goes by a figure's key: nothing drew on it) */ o.keys[q.slot] = q.key; });
      for (var c = 0; c < X.cols(s); c++) at[c] = o.keys[X.colId(s, c)] || (F.col(X.colId(s, c)) < 0 ? null : keyOf(X.colId(s, c)));
      var takenBut = function (c0, t) { for (var j = 0; j < X.cols(s); j++) if (j !== c0 && low(X.shows(s, 0, j)).trim() === low(t)) return true; return false; };
      l.forEach(function (q) {
        var k = X.keyed(q.t, 1, z, function (i) { return at[i] == null ? null : at[i]; }), id = q.key.slice(1), i, c1, pc = ((X.cell(s, 1, place(s, q.slot)) || NO).nf || NO).k === "pct"; if (!k.t) { o.none.push(q.name); delete o.keys[q.slot]; return; }
        if (q.was) { for (i = 0; i < calc.length; i++) if (calc[i].id === id) { if (S.asFormula(raw, calc[i]) === k.t && calc[i].fa === q.fa) return; calc[i] = made1({ id: id, kind: "fm", name: calc[i].name, fm: k.t, avg: pc ? 1 : undefined }, q); c1 = calc[i]; } o.said.push("Column changed: " + c1.name); }
        else { q.name = X.freeName(S.tidy(q.name) || "New column", function (t) { return calc.some(function (c) { return low(c.name) === low(t); }) || takenBut(place(s, q.slot), t); }, 40); calc.push(made1({ id: id, kind: "fm", name: q.name, fm: k.t, avg: pc ? 1 : undefined }, q)); o.said.push("Column added: " + q.name); } o.anew.push(id); });
      // the columns that read one changed here are worked out again with it, what they are too, whether they were touched or not
      S.ownReaders(Object.assign({}, raw, { calc: calc }), l.filter(function (q) { return q.was && o.anew.indexOf(q.key.slice(1)) >= 0; }).map(function (q) { return q.key; })).forEach(function (c) { if (c.kind === "fm" && o.anew.indexOf(c.id) < 0) { calc[calc.indexOf(c)] = S.anew(c); o.anew.push(c.id); } });
      o.calc = calc; o.calcN = n; return o;
    };
    // ---- what a save keeps of the sheet
    // of a sheet that takes looks alone (step OE1) the look is all a save keeps, and what its cells wear beside it where the source keeps a sheet (`sheet`)
    // the columns made or changed there and not saved yet, by the columns' keys (decision 9943), so that they stand again on whatever rows the source has when it is opened next, and `regrown` lays them on a
    // sheet of looks: [{ key: the source's own column whose formula was changed, or at: its place, name, w: its width, hide, wear, top, end: its look } , t: its formula ("" none yet; "~1" in it the second of them)]
    F.grown = function (s) {
      var l = X.growing(s), z = X.body(s, 1)[1] - 1, mine = {}, W0 = l.length ? X.worns(s, function (x) { return "~" + x; }) : NO, show = {}; l.forEach(function (q, i) { if (!q.was) mine[q.slot] = "~" + i; }); X.columns(s, true).forEach(function (c) { show[c] = 1; });
      return l.map(function (q) {
        var c = place(s, q.slot), o = q.was ? { key: keyOf(q.slot) } : { at: c, name: q.name }, k = q.t ? X.keyed(q.t, 1, z, function (i) { var x = X.colId(s, i); return mine[x] || (F.col(x) < 0 ? null : keyOf(x)); }) : NO; o.t = k.t || ""; if (q.was) return o;
        if (X.width(s, c) > 0) o.w = X.width(s, c); if (!show[c]) o.hide = 1; if (X.perSet(s, q.slot)) o.per = 1; ["wear", "top", "end"].forEach(function (n) { var v = W0[n] && W0[n]["~" + q.slot]; if (v) o[n] = v; }); return o;
      });
    };
    F.regrown = function (s, l) {
      var slot = {}, z = X.body(s, 1)[1] - 1, find = function (k) { return slot[k] !== undefined ? place(s, slot[k]) : slotAt(S.keyNow(raw, k) || k) < 0 ? -1 : place(s, slotAt(S.keyNow(raw, k) || k)); }, act = function (a) { if (!X.why(s, a)) s = X.act(s, a); };
      l.map(function (q, i) { return [q, i]; }).filter(function (x) { return !x[0].key; }).sort(function (a, b) { return a[0].at - b[0].at; }).forEach(function (x) {
        var q = x[0], c = Math.min(q.at, X.cols(s)), n = X.cols(s), one = {}, id; act({ k: "insert", what: "col", at: c }); if (X.cols(s) === n) return; id = slot["~" + x[1]] = X.colId(s, c); act({ k: "put", at: [0, c], t: q.name, name: 1 });
        ["wear", "top", "end"].forEach(function (k) { if (q[k]) { one[k] = {}; one[k].x = q[k]; } }); s = X.wearing(s, one, function () { return id; }); if (q.per) s = X.perNoted(s, function (x) { return x === id ? 1 : undefined; }); if (q.w) act({ k: "size", what: "col", from: c, to: c, v: q.w }); if (q.hide) act({ k: "hide", what: "col", box: { r0: 0, r1: 0, c0: c, c1: c } });
      });
      l.forEach(function (q, i) { var c = find(q.key || "~" + i), t = c >= 0 && q.t ? X.unkeyed(q.t, z, find) : null; if (t && q.key && !X.takes(s, c)) s = X.turned(s, X.colId(s, c)); if (t) act({ k: "put", at: [1, c], t: t }); }); return s;
    };
    F.adds = function () { return X.addsHeld(B); };      // the rows that hold a total of the rows over them and are counted all the same (step R-Twice, F498)
    F.kept = function (s, fresh) {      // `fresh`: the keys of the columns made (`mades`)
      var s0 = s, full = file || !!X.looks(s); s = X.looks(s, ""); var t = X.columns(s, true), show = {}, order = [], hold, i, Q = X.values(s), hc, cw = {}, gone; t.forEach(function (c) { show[X.colId(s, c)] = 1; }); for (i = 0; i < X.cols(s); i++) order.push({ slot: X.colId(s, i), w: X.width(s, i), own: X.isOwn(s, i), name: null });
      Object.keys(heads).forEach(function (k) { var c = place(s, +k); if (c >= 0 && X.shows(s, top(s), c) === heads[k].now) s = X.act(s, { k: "put", at: [top(s), c], t: heads[k].was }); });
      if (Q.hc) s = X.act(s, { k: "set", v: { hc: 0 } }); order.forEach(function (q, c) { q.name = String(X.shows(s, top(s), c)).replace(/\s+/g, " ").trim().slice(0, 60); }); s = X.less(s);
      // a file's columns are kept in the order the source has them: another order is a look, never data; a column put in stands after the one it was put beside. So are those of a source whose cells are typed in where
      // the order is the one the view gave them and Edit moved none (step DY1, decision 10133): an order to look at moves no cell, so no formula, here or in another sheet, is said anew; moved in Edit they are moved for good
      var seenAs = (raw.look || {}).order ? F.look().order.map(slotAt).filter(function (x) { return x >= 0; }) : null, now1 = order.map(function (q) { return q.slot; }), eyed = !file && !!seenAs && seenAs.filter(function (x) { return now1.indexOf(x) >= 0; }).join() === now1.filter(function (x) { return seenAs.indexOf(x) >= 0; }).join();
      if (eyed && X.keptAs(s)) s = X.stays(X.laid(s, { order: X.keptAs(s) }), slots.filter(function (x) { return !(colOf[x] !== undefined && cols[colOf[x]].own); }));      // the order it was kept in, whatever one looked at (step FM2)
      else if (file || eyed) { var at = {}, want; slots.forEach(function (x, i) { at[x] = i; }); hc = []; for (i = 0; i < X.cols(s); i++) hc.push(X.colId(s, i)); want = hc.filter(function (x) { return at[x] !== undefined; }).sort(function (a, b) { return at[a] - at[b]; }); hc.forEach(function (x, i) { if (at[x] === undefined) want.splice(i ? want.indexOf(hc[i - 1]) + 1 : 0, 0, x); }); s = X.stays(X.laid(s, { order: want }), slots.filter(function (x) { return !(colOf[x] !== undefined && cols[colOf[x]].own); })); }
      hold = Math.max(F.hold | 0, full && Q.fzc ? 1 : 0); return { sheet: s, look: function (rec1) {
        var L = rec1.labels || {}, by = {}, l = { order: [], hide: [], cw: {}, rows: F.rows }, had = {}, named = {}; rec1.cols.forEach(function (k) { by[low(L[k])] = k; });
        // a column with no heading goes by the name this very save gave it (`headless`), read in its place among the words: else it would be in no order at all and stand behind the others (step FN2)
        var tops = Array.isArray(rec1.typed) ? rec1.typed[S.headAt(rec1)] || [] : [];
        order.forEach(function (q, i) { var nm = q.name || String(tops[place(s, q.slot)] || "").trim() || "Column " + (i + 1), m = nm, x = 1, key; if (!q.own) { while (had[low(m)]) m = nm + " " + (++x); had[low(m)] = 1; } key = fresh && fresh[q.slot] || (q.own || X.looks(s0) ? keyOf(q.slot) : by[low(m)]); if (key == null) return; named[q.slot] = key; if (full || eyed || order.some(function (x) { return x.own; })) l.order.push(key); if (!show[q.slot]) l.hide.push(key); if (q.w > 0 && (full || q.own)) l.cw[key] = q.w; });
        if (full) Object.assign(l, X.worns(s0, function (slot) { return named[slot] || "#" + slot; }));      // what a file's columns wear goes with them to its next file (step OE1)
        // a form is a look only where it is another than the file's: the file's own comes with each file (step IN2, decision 9799); "As typed" over it is said as that, but over a file's per cents, which as typed are the file's own "25%" (F334)
        if (full) { var FORM = {}, w0 = X.worns(B0, function (x) { return x; }).wear || {}; Object.keys(w0).forEach(function (x) { if (w0[x].nf) FORM[x] = w0[x].nf; }); Object.keys(FORM).forEach(function (x) {
          var k = named[x], alike = function (w) { return !!w && !!w.nf && JSON.stringify(X.rules.nfOf(w.nf)) === JSON.stringify(X.rules.nfOf(FORM[x])); }, w = k && l.wear && l.wear[k]; if (!k) return;
          if (!w || !w.nf) { if (FORM[x].k !== "pct") { l.wear = Object.assign({}, l.wear); l.wear[k] = Object.assign({}, w, { nf: S.TYPED }); } } else if (alike(w)) { delete w.nf; if (!Object.keys(w).length) delete l.wear[k]; }
          ["top", "end"].forEach(function (q) { if (l[q] && alike(l[q][k])) delete l[q][k].nf; });
        }); }
        var MI = {}; Object.keys(F.mine).forEach(function (x) { if (named[x]) MI[named[x]] = F.mine[x]; }); l.mine = MI; if (raw.look && raw.look.tot) l.tot = raw.look.tot; l.per = perOn(s0, named); if (hold) l.hold = hold; var keys = rec1.cols.concat(cols.filter(function (c) { return c.own; }).map(function (c) { return c.key; }), Object.keys(fresh || {}).map(function (k) { return fresh[k]; })); if (!order.some(function (q, i) { return q.slot !== slots[i]; })) delete l.order; return S.look.clean(l, keys); } };
    };
    return F;
  }
  // a figure as it would be typed: one smaller than 0.000001 with all its digits ("0.0000005"), never "5e-7", which a cell reads as words
  function digits(v) {
    if (typeof v !== "number" || !v || Math.abs(v) >= 1e-6) return String(v);
    var m = /^(-?)(\d)(?:\.(\d+))?e-(\d+)$/.exec(String(v)); return m ? m[1] + "0." + "0".repeat(+m[4] - 1) + m[2] + (m[3] || "") : String(v);
  }
  function works(d, wait, all) {
    var X = P.cells, S = P.sources, out = {}, n = d.rows.length, left = (d.calc || []).filter(function (c) { var h = d.made && d.made[c && c.id]; return c && c.kind === "fm" && c.id && c.name && (all || !Array.isArray(h) || h.length !== n); });
    var dd = Object.assign({}, d, { made: Object.assign({}, d.made) }), own = function (k) { return left.some(function (c) { return S.ownKey(c) === k; }); }; left.forEach(function (c) { delete dd.made[c.id]; });
    function one(c) {
      if (!S.fmStands(dd, c)) return Promise.resolve([]);
      // the columns of one's own it reads are laid with their formulas beside their values, and what those read with them, so a row of them without a value is handed on by the one rule Edit has (`whyless`)
      var keys = S.fmKeys(c.fm), form = {}, fas = {}, mo = null; for (var j = 0; j < keys.length; j++) { var o1 = (dd.calc || []).filter(function (x) { return x && x.id && x.name && S.ownKey(x) === keys[j]; })[0]; if (!o1 || !(form[j] = S.readAs(dd, o1))) continue; fas[j] = o1.fa; S.fmKeys(form[j]).forEach(function (k) { if (keys.indexOf(k) < 0) keys.push(k); }); }
      Object.keys(form).forEach(function (j) { (mo = mo || {})[j] = { fm: form[j], fa: fas[j], of: [], by: X.rekeyed(form[j], function (k) { return "s" + keys.indexOf(k); }) }; });
      var vals = keys.map(function (k) { return S.columnOf(dd, S.keyNow(dd, k) || k).vals; }), m = Math.max(1, keys.length), way = {}; vals.forEach(function (v, i) { if (v.some(function (x) { return typeof x === "number"; })) way[i] = 1; });
      var t = X.unkeyed(c.fm, n, function (k) { return keys.indexOf(k); }), s = X.lazy({ n: n + 1, m: m + 1, way: way, tg: d.sheet && d.sheet.tg, at: function (slot, r) { var v = r && vals[slot] ? vals[slot][r - 1] : null; return v == null ? "" : digits(v); } }), got = new Array(n), r = 1, text = false, z;
      s = X.act(s, { k: "edit", box: { r0: 1, r1: n, c0: m, c1: m }, t: X.guarded(t), asis: !c.fa }); if (mo) s = X.owned(X.looks(s, "-"), mo);
      return new Promise(function (go) { (function on() {
        for (z = Math.min(n, r + 20000 - 1); r <= z; r++) { var x = X.result(s, r, m), v = x ? x.v : null; if (v && typeof v === "object") v = null; else if (typeof v === "boolean") v = x.t; else if (typeof v === "number" && x.t !== "" && isNaN(+x.t)) v = x.t; if (v === "") v = null; if (typeof v === "string") text = true; got[r - 1] = v === undefined ? null : v; }      // a day is kept as it reads
        if (r <= n) { wait(on); return; }
        if (!c.is) c.is = text ? "dim" : c.avg ? "avg" : "sum"; delete c.avg; if (c.is === "dim") got.forEach(function (v, i) { if (typeof v === "number") got[i] = String(v); }); else if (text) got.forEach(function (v, i) { if (typeof v === "string") got[i] = null; }); go(got);
      })(); });
    }
    // a column that reads another of them waits for it; two that read each other give nothing
    return (function next() { if (!left.length) return Promise.resolve(out); var i = 0; while (i < left.length - 1 && S.fmKeys(left[i].fm).some(own)) i++; if (S.fmKeys(left[i].fm).some(own)) i = 0; var c = left.splice(i, 1)[0]; return one(c).then(function (l) { out[c.id] = dd.made[c.id] = l; return next(); }); })();
  }
  function begins(s) {
    var X = P.cells, n = X.rows(s), m = X.cols(s), r = 0, c = 0, at, full = function (i) { return X.said(s, i, i)[0].some(function (t) { return /\S/.test(t); }); }, q = function (i) { while (i < n && !full(i)) i++; return i; };
    r = q(0); if (r >= n) return { row: -1, col: -1, more: false };
    for (; c < m - 1; c++) { at = X.shows(s, 0, c) !== "" ? 0 : X.jump(s, 0, c, 1, 0)[0]; if (X.shows(s, at, c) !== "") break; }
    return { row: r, col: c, more: q(r + 1) < n };
  }
  function cut(s) {
    var X = P.cells, b = begins(s), z = X.last(s), off = function (what, from, to) { if (from <= to) s = X.act(s, { k: "delete", what: what, from: from, to: to }); }; if (b.row < 0) return s;
    off("row", z[0] + 1, X.rows(s) - 1); off("col", z[1] + 1, X.cols(s) - 1); off("row", 0, b.row - 1); off("col", 0, b.col - 1); return s;
  }
  function unnamed(s, word) {
    var X = P.cells, b = begins(s), l = [], c; if (b.row < 0) return l; l.push({ k: "insert", what: "row", at: b.row, n: 1 });
    for (c = b.col; c <= X.last(s)[1]; c++) l.push({ k: "put", at: [b.row, c], t: (word || "Column") + " " + P.formula.colAZ(c - b.col) }); return l;
  }
  return { of: of, lines: lines, works: works, begins: begins, cut: cut, unnamed: unnamed };
})();
