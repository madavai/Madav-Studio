// A record of a file as it goes on: a newer file under the page's keys, rows added, a column's kind changed, another table of its sheet counted, a column averaged by an act on its form.
// Values in, values out. The readers of a file stand in packages/ground-reading; what this piece asks of them, and of the page, is handed in by the old line.
import type { Raw } from '@madav-studio/ground-figures';

// What is handed in. The reader's rules (packages/ground-reading), each taken once as the set is made: the reader is there first. And four questions to the page, asked each time a rule
// needs one, as the old lines asked: the page's own sources, names, cells and signs of money, or nothing where there is none (beside the page, in a check)
export interface RecordAsk {
  has: Raw; pgLow: Raw; tablesKnown: Raw; byFile: Raw; faceWays: Raw; faceKept: Raw; pgBides: Raw; JOBS: Raw; inParts: Raw; keptIn: Raw; forgetCells: Raw; cellNames: Raw; isoOf: Raw; PLAIN: Raw; namesAt: Raw; kindOfForm: Raw; pgStood: Raw; A_KINDS: Raw; plainIn: Raw; pgCalled: Raw; bookOf: Raw; faceSet: Raw; coinSaid: Raw; unitsOf: Raw; number: Raw; coinWord: Raw; coinsOf: Raw; bare1: Raw; coinIn: Raw; figure: Raw; clean: Raw; unitIn: Raw; decs: Raw; isNum: Raw; I_MON3: Raw; faces: Raw; kept0: Raw; european: Raw; signIn: Raw; unitAt: Raw; entire: Raw; named0: Raw; text: Raw; toldIn: Raw; ownFig: Raw; colKind: Raw; dayFirst: Raw; month: Raw; ownSlot: Raw; ownDays: Raw; mayDate: Raw; slot: Raw; Unreadable: Raw;
  sources(): Raw; names(): Raw; cells(): Raw; signs(): Raw;
}

export function recordNewerFile(ask: RecordAsk) {
  var has = ask.has, pgLow = ask.pgLow, tablesKnown = ask.tablesKnown, byFile = ask.byFile, faceWays = ask.faceWays, faceKept = ask.faceKept, pgBides = ask.pgBides, JOBS = ask.JOBS, inParts = ask.inParts, keptIn = ask.keptIn, forgetCells = ask.forgetCells, cellNames = ask.cellNames, isoOf = ask.isoOf, PLAIN = ask.PLAIN, namesAt = ask.namesAt, kindOfForm = ask.kindOfForm, pgStood = ask.pgStood, A_KINDS = ask.A_KINDS, plainIn = ask.plainIn, pgCalled = ask.pgCalled, bookOf = ask.bookOf, faceSet = ask.faceSet, coinSaid = ask.coinSaid, unitsOf = ask.unitsOf, number = ask.number, coinWord = ask.coinWord, coinsOf = ask.coinsOf, bare1 = ask.bare1, coinIn = ask.coinIn, figure = ask.figure, clean = ask.clean, unitIn = ask.unitIn, decs = ask.decs, isNum = ask.isNum, I_MON3 = ask.I_MON3, faces = ask.faces, kept0 = ask.kept0, european = ask.european, signIn = ask.signIn, unitAt = ask.unitAt, entire = ask.entire, named0 = ask.named0, text = ask.text, toldIn = ask.toldIn, ownFig = ask.ownFig, colKind = ask.colKind, dayFirst = ask.dayFirst, month = ask.month, ownSlot = ask.ownSlot, ownDays = ask.ownDays, mayDate = ask.mayDate, slot = ask.slot, Unreadable = ask.Unreadable;
  // ---- a column of figures averaged by an act on its form (step R-Total-2, decision 10235): made a per cent as a whole, it is averaged as long as that stands. The record holds the act alone, by the column's key, in its
  // look: `per` { key: 1 the act stands, 2 its kind among `kinds` was written down by Add and chosen by nobody, 3 both }. `avg` is what every reader of the record asks: what the reader or a person says, and these beside it.
  //   pgBare(d)    the record as it is without the act: every reading (a Save, a newer file, rows added) is made on this one, so the act is in no choice, no `kinds` and no `waits`, and nothing of it is left once it is taken off
  //   pgNoted(d)   the act laid on again, on the record itself, once it is read; it yields to a kind a person chose for the heading its column comes back under, and to a column averaged by itself
  function pgPer(d: Raw) { var p: Raw = d && d.look && d.look.per; return p && typeof p === "object" ? p : {}; }
  function pgBare(d: Raw) {
    var p: Raw = pgPer(d), av: Raw = (d && d.avg) || [], l: Raw = av.filter(function (k: Raw) { return !(has(p, k) && p[k] & 1); }), o: Raw; if (l.length === av.length) return d;
    o = Object.assign({}, d); if (l.length) o.avg = l; else delete o.avg; return o;
  }
  function pgNoted(d: Raw) { var p: Raw = pgPer(d), av: Raw = d.avg || [], is = function (k: Raw) { return has(p, k) && p[k] & 1; }, on = function (k: Raw) { return is(k) && av.indexOf(k) < 0 && !(has(d.kinds || {}, d.labels[k]) && !(p[k] & 2)); }, P1: Raw;
    if (d.sums.some(function (k: Raw) { return is(k) && !on(k); })) { P1 = Object.assign({}, p); d.sums.forEach(function (k: Raw) { if (is(k) && !on(k)) { if (p[k] & 2) P1[k] = 2; else delete P1[k]; } }); d.look = Object.assign({}, d.look, { per: P1 }); if (!Object.keys(P1).length) delete d.look.per; if (!Object.keys(d.look).length) delete d.look; }
    if (d.sums.some(on)) d.avg = d.sums.filter(function (k: Raw) { return on(k) || av.indexOf(k) >= 0; }); return d; }
  // Another table of a kept sheet counted (step R-Read-1, "Count that table", decision 10204): the sheet as its file gave it (`keptIn`) goes through the one reader with that table chosen, and what it says is put on the source as a newer
  // file is (`pgAlign`), so whatever a person set since goes along as it does there. The sheet stays the one that is kept; its days and per cents alone are written as the table that is counted reads them, as with a file. `k` the table's place in
  // `source.tables`, -1 the sheet as one -> a promise of { data: the record as it is to be kept, notes }. `big`: a sheet with more cells than the page reads by itself (its `PG_BIG`), read by the reading worker
  // What a person chose belongs to the reading it was chosen on (step R-Read-1, the review 8120036553). Each table of a sheet, and the whole sheet, is a reading with columns and choices of its own; as another is counted, all of the one left is put aside as it is,
  // and the one counted takes up what it left itself, or, counted for the first time, stands as if nobody had chosen anything. Nothing goes from one reading to another, in no direction: two columns of one heading are two columns, also where the whole sheet holds both.
  // `data.apart` [{ whole: 1 | none, on: [[which table it is, as `tablesKnown` numbers them, [[name in its file, name on the sheet, how the reading calls it], ...]], ...], and of the record READING, `dims` without their names, `table`: `source.table` }], one entry a reading that is not
  // counted. What they share is the key of a column of the same heading and kind (`pgSleep`), so a chart, its filter and its look go on. A reading is known by its table's names, those of now and those of its file (`file` of `source.tables`: a heading typed anew)
  // -> { d: the record as the reading at `k` left it, for `pgAlign` and the reader, exactly as a newer file finds its source; first: that reading was not counted before }
  var CHOSEN: Raw = ["avg", "was", "face", "lost", "kinds", "waits", "alias"], READING: Raw = ["cols", "sums", "labels", "month", "said", "told"].concat(CHOSEN);      // of the record, what says what its columns are; CHOSEN: what somebody chose of them, or what followed from it
  var IN_LOOK: Raw = ["tot", "per"];      // and of its look, by a column's key: the Kind of a figure of one's own (`tot`) and a column made a per cent as a whole (`per`), which say by the key two readings may share how it is counted (put aside as `look` of the entry; all else of the look is how a thing is drawn, and stays)
  // (the form that act laid on the column, `wear`, goes with it: on the other table nobody made it a per cent). `pgLookOf(look, mine)`: a look with what belongs to a reading taken from `mine` -> null where nothing is left of it
  function pgPerWorn(look: Raw) { var p: Raw = (look || {}).per || {}, w: Raw = (look || {}).wear || {}, o: Raw = {}; Object.keys(p).forEach(function (k: Raw) { if (p[k] & 1 && has(w, k)) o[k] = w[k]; }); return o; }
  function pgLookOf(look: Raw, mine: Raw) {
    var l: Raw = Object.assign({}, look), w: Raw = Object.assign({}, l.wear); Object.keys(pgPerWorn(look)).forEach(function (k: Raw) { delete w[k]; }); Object.assign(w, pgPerWorn(mine)); if (Object.keys(w).length) l.wear = w; else delete l.wear;
    IN_LOOK.forEach(function (f: Raw) { if ((mine || {})[f]) l[f] = mine[f]; else delete l[f]; }); return Object.keys(l).length ? l : null;
  }
  function pgRaw(x: Raw, t: Raw) { var l: Raw = pgLow(t), m: Raw; return x.keys.indexOf(l) >= 0 ? l : (m = l.replace(/ \d+$/, "")) !== l && x.keys.indexOf(m) >= 0 ? m : null; }      // the heading on the sheet of a column called `t` ("Qty 2")
  function pgFile(x: Raw, w: Raw) { return x.file && has(x.file, w) ? x.file[w] : w; }
  // `e` instead of `k`: the entry of `apart` itself, where a newer file is read whose sheet the source has not (`pgOthers`); `blank`: the source knows that table and it was never counted
  function pgTurn(old: Raw, k: Raw, e0?: Raw) {
    old = pgBare(old);      // (a column made a per cent as a whole is averaged by that act alone, which goes with its reading, step R-Total-2)
    var src: Raw = old.source || {}, T: Raw = src.tables || {}, L: Raw = T.list || [], at: Raw = L.length ? T.at : -1, gone: Raw = src.table && src.table.away === 1, S: Raw = old.sheet || {}, ap: Raw = (old.apart || []).slice(), o: Raw = Object.assign({}, old), e: Raw = e0 || null, E: Raw;
    if (!e0 && L.length && k === at && !(at < 0 && gone)) return { d: old }; var KN: Raw = tablesKnown(old);
    var on = function (x: Raw, i: Raw) { return [i, x.names.map(function (n: Raw) { var w: Raw = pgRaw(x, n); return w === null || w.charAt(0) === "#" ? null : [pgFile(x, w), w, pgLow(n)]; }).filter(Boolean)]; };
    // `one`: the record is no table of the list, nor the whole sheet: a file with that table alone, or the table pressed while its sheet is read as one (`away` 1; 2: that is the whole sheet). It is one of `knew`, or becomes one
    var row: Raw = Array.isArray(S.at) ? S.at[T.h] : T.h, one: Raw = at < 0 && (gone || !L.length), H: Raw = (old.cols || []).map(function (c: Raw) { return pgLow(old.labels[c]); }), id: Raw = one ? (KN.cur !== null ? KN.cur : L.length ? KN.own : null) : at, N1: Raw = L.length && src.table ? src.table.names : H;
    if (one && id === null) { id = -2 - (old.knew || []).length; o.knew = (old.knew || []).concat([{ names: N1, file: N1.map(function (w: Raw) { return byFile(old.alias, w); }) }]); }
    E = { on: one ? [[id, N1.map(function (w: Raw) { return [byFile(old.alias, w), w, w]; })]] : at >= 0 ? [on(L[at], at)] : L.map(function (x: Raw, i: Raw) { return x.box && x.box[4] === row ? on(x, i) : null; }).filter(Boolean), table: one ? { names: N1, beside: [] } : src.table, dims: {} }; if (at < 0 && !one) E.whole = 1; if (src.line && !src.names) E.line = src.line;
    READING.forEach(function (f: Raw) { if (old[f] != null) E[f] = old[f]; }); E.face = faceWays(old); Object.keys(old.dims || {}).forEach(function (c: Raw) { E.dims[c] = []; faceKept(E.face, c, old, null); });
    ap = ap.filter(function (q: Raw) { var mine: Raw = e0 ? q === e0 : k < 0 ? !!q.whole : !q.whole && q.on[0][0] === k; if (mine && !e) e = q; return !mine; }); ap.push(E); o.given = keysGiven(old); o.apart = ap;
    var l9: Raw = pgLookOf(null, old.look), l8: Raw = pgLookOf(old.look, e && e.look); if (l9) E.look = l9; if (l8) o.look = l8; else delete o.look; CHOSEN.forEach(function (f: Raw) { delete o[f]; }); o.source = Object.assign({}, old.source, L.length ? { tables: Object.assign({}, T, { at: e0 ? -1 : k }) } : null); delete o.source.table;
    // counted for the first time it is a new source: its columns' names go by the sheet from the start (`face` there and empty: missing means a source from before that rule) and no name stands yet (`dims`), which one of the other reading would be taken for
    if (!e || e.blank) { o.face = {}; o.dims = {}; Object.keys(old.dims || {}).forEach(function (c: Raw) { o.dims[c] = []; }); return { d: o, first: true }; }
    READING.concat(["dims"]).forEach(function (f: Raw) { if (e[f] != null) o[f] = e[f]; else delete o[f]; }); if (e.table) o.source.table = e.table;
    // each of its columns goes by the name it has now, whatever came between (typed anew, given back by a file, "Qty 2" that is "Qty"), its choices with it; the name its file gives a column that has another stays beside it (`alias`)
    var to: Raw = [], N: Raw = {}, A: Raw = {}, B: Raw = o.alias || {}; e.on.forEach(function (q: Raw) { var x: Raw = L[q[0]]; if (x) q[1].forEach(function (w: Raw) { x.names.forEach(function (t: Raw) { var r: Raw = pgRaw(x, t); if (r === null || pgFile(x, r) !== w[0] || has(N, w[2])) return; N[w[2]] = t; if (pgLow(t) !== w[2]) to.push([w[2], t, t]); if (r !== w[1] && w[1] === w[0]) A[w[2]] = t; }); }); });
    if (to.length) {
      Object.keys(B).forEach(function (f: Raw) { var l: Raw = pgLow(B[f]); if (!has(A, f)) A[f] = has(N, l) ? N[l] : B[f]; }); o = calledSo(o, to); if (o.source.table && o.source.table.names && L[k]) { var as: Raw = {}, t9: Raw = o.source.table = Object.assign({}, o.source.table, { names: L[k].keys, as: as }); L[k].names.forEach(function (n: Raw) { var w: Raw = pgRaw(L[k], n); if (w !== null && w !== pgLow(n)) as[w] = n; }); if (!Object.keys(as).length) delete t9.as; }
      if (Object.keys(A).length) o.alias = A; else delete o.alias;
    } return { d: o, first: false };
  }
  // the other tables a source knows, for the reader of a newer file: one that brings another of them alone, or brings the one back that was away, is read by what was chosen on that one, never by what was chosen on the table counted last
  // -> [{ id: as `tablesKnown` has it, k | e: as `pgTurn` takes it, kinds, line, bides }], none for a source of one table
  function pgOthers(d: Raw) {
    var T: Raw = ((d || {}).source || {}).tables || {}, L: Raw = T.list || [], out: Raw = [], KN: Raw = d && tablesKnown(d), add = function (id: Raw, k: Raw, e?: Raw) {
      var o: Raw = pgTurn(d, k, e), x: Raw = o.d, b: Raw = pgBides(x, true), z: Raw = b[b.length - 1], w: Raw = k < 0 && !e; if (o.first) z = b[b.length - 1] = { table: w ? { whole: 1 } : z.table, heads: w ? [] : KN.l.filter(function (k: Raw) { return k.id === id; })[0].names, stood: {}, sheet: z.sheet }; z.known = { l: KN.l, own: KN.own, held: KN.held, cur: w ? null : id };
      out.push({ whole: w ? 1 : 0, id: w ? null : id, k: k, e: e ? (d.apart || []).indexOf(e) : -1, blank: e && e.blank ? e : null, kinds: x.kinds, line: k >= 0 ? L[k].line : e && e.line, bides: b }); };
    if (d && !((d.source || {}).table || {}).whole) { if (T.at >= 0) L.forEach(function (x: Raw, i: Raw) { if (i !== T.at) add(i, i); }); (d.apart || []).forEach(function (e: Raw) { if (!e.whole && e.on[0][0] < 0) add(e.on[0][0], -1, e); }); KN.l.forEach(function (k: Raw) { if (k.id < 0 && k.id !== KN.cur && !out.some(function (x: Raw) { return x.id === k.id; })) add(k.id, -1, { blank: 1, on: [[k.id, []]], line: k.line }); }); if (out.length) add(null, -1); } return out;
  }
  // the columns of the readings that are not counted, as `lost` has one: a column of the same heading and kind that comes in finds its key here, and nothing else
  function pgSleep(d: Raw) {
    var out: Raw = {}; (d.apart || []).forEach(function (e: Raw) { var l: Raw = e.lost || {}, g: Raw = Object.keys(e.dims || {}); e.cols.forEach(function (c: Raw) { var s: Raw = (e.sums || []).indexOf(c) >= 0, q: Raw = s ? e.sums : g; if (c !== "month") out[c] = out[c] || { n: String(e.labels[c]), k: s ? "sum" : "dim", a: q[q.indexOf(c) - 1] || "" }; }); Object.keys(l).forEach(function (c: Raw) { out[c] = out[c] || { n: l[c].n, k: l[c].k, a: l[c].a }; }); }); return out;
  }
  function pgCounted(old: Raw, k: Raw, big: Raw, adds: Raw) {      // `adds`: the lines of the sheet that add up others by their formulas alone, asked for the table that is counted now (step R-Twice); null: the source has no such list
    var now: Raw = old, TN: Raw = pgTurn(old, k), src: Raw = old.source || {}, s: Raw = old.sheet || {}, T: Raw = src.tables, at: Raw = T.at, want: Raw = T.list[k], rows: Raw = old.typed, name: Raw = src.file || "Figures.csv"; old = TN.d;
    var map: Raw = { table: k, kinds: old.kinds, count: old.counted === 1, bides: TN.first ? [] : pgBides(old), kept: { rows: rows, at: Array.isArray(s.at) && s.at.length === rows.length ? s.at : null, wr: s.wr, nf: s.nf, mg: s.mg, fm: (s.fm || []).map(function (q: Raw) { return [q[0], q[1]]; }), tables: T } }; if (adds) map.adds = adds; if (src.again) map.again = src.again; if (want && want.line) map.line = want.line;
    return (big ? inParts("counted", name, new Blob(["-"]), map) : Promise.resolve().then(function () { var r: Raw = JOBS.counted(name, keptIn(map.kept), map); forgetCells(); return r; })).then(function (got: Raw) {
      if (src.sheet) got.data.source.sheet = src.sheet; cellNames(got); var nt: Raw = got.notes, G: Raw = nt.grid, d: Raw = pgAlign(old, got.data, false, nt).data, N: Raw = got.data.source, was: Raw = src.names ? null : src.line, W: Raw = rows, days: Raw = [];
      if (TN.first) delete d.lost; d.title = old.title; var hr: Raw = Array.isArray(s.at) ? s.at[nt.tables.h] : nt.tables.h;
      // a heading of it typed anew while another reading was counted: the name its file gives stays beside it, as after a Save of its own
      nt.tables.list.forEach(function (x: Raw, i: Raw) { if (x.file && (k < 0 ? x.box[4] === hr : i === k)) Object.keys(x.file).forEach(function (w: Raw) { var n: Raw = x.names.filter(function (t: Raw) { return pgRaw(x, t) === w; })[0], l: Raw = pgLow(x.file[w]); if (n && !has(d.alias || {}, l)) (d.alias = Object.assign({}, d.alias))[l] = n; }); }); d.sheet = old.sheet; d.source = Object.assign({}, src, { rows: N.rows, tables: N.tables || nt.tables }); ["table", "under", "head", "fresh", "missing", "names", "line", "wear"].forEach(function (x: Raw) { delete d.source[x]; }); if (adds) d.source.adds = adds; else delete d.source.adds; if (N.table) d.source.table = N.table; if (N.under) d.source.under = N.under; if (N.again) d.source.again = N.again;
      // which line the names of the table left were read by goes with it for the way back, and how the file wrote its figures, which stays with a column until a newer file as it does over a Save (one cell typed "30%" among 25.0%)
      d.source.tables = Object.assign({}, d.source.tables, { list: d.source.tables.list.map(function (x: Raw, i: Raw) { x = Object.assign({}, x); if (i === at) { if (was) x.line = was; else delete x.line; delete x.forms; Object.keys(now.forms || {}).forEach(function (c: Raw) { (x.forms = x.forms || {})[pgLow(now.labels[c])] = now.forms[c]; }); } return x; }) });
      if (want && want.forms) d.sums.forEach(function (c: Raw) { var f: Raw = want.forms[pgLow(d.labels[c])], n: Raw = (d.forms || {})[c]; if (f && !(d.mixed || {})[c] && (n ? n.k === f.k && n.cur === f.cur : f.k !== "pct")) (d.forms = d.forms || {})[c] = f; });
      T.list.forEach(function (x: Raw) { x.keys.forEach(function (w: Raw, i: Raw) { var c: Raw = x.box[2] + i; if (days.indexOf(c) < 0 && (x.how["^"] || []).concat(x.how[w] || []).some(function (z: Raw) { return /^(day|day time|month|year|pct .*)$/.test(z); })) days.push(c); }); });
      // (a day "5 Jan 2026" or "2026-01-05", and a per cent "25%" or 0.25 that wears one: the same cell, written for the table that is counted)
      var same = function (a: Raw, b: Raw) { var day = function (t: Raw) { return isoOf(t) || /^[0-9]{4}(-[0-9]{2})?$/.test(t); }, p = /%$/; return p.test(a) !== p.test(b) ? PLAIN.test(p.test(a) ? b : a) : !!day(a) && !!day(b); }, gf: Raw = null, nf: Raw = null;
      if (G && G.rows.length === rows.length) G.rows.forEach(function (g: Raw, i: Raw) { days.forEach(function (c: Raw) {
        var a: Raw = rows[i][c], b: Raw = g[c], n: Raw; if (a === b || !a || !b || !same(a, b)) return; if (W === rows) W = rows.slice(); if (W[i] === rows[i]) W[i] = rows[i].slice(); W[i][c] = b; if (!/%$/.test(a + b) && !/%$/.test(a)) return;
        if (!gf) { gf = new Map(); (G.nf || []).forEach(function (q: Raw) { gf.set(q[0] * 16384 + q[1], q); }); nf = new Map(); (s.nf || []).forEach(function (q: Raw) { nf.set(q[0] * 16384 + q[1], q); }); } n = G.at[i] * 16384 + c;
        var of = function (l: Raw) { var q: Raw = (l || []).filter(function (x: Raw) { return x[0] === c; })[0]; return (q && q[1] && q[1].nf) || 0; }, wears: Raw = gf.has(n) ? gf.get(n)[2] || 0 : of(G.wr); if (JSON.stringify(wears) === JSON.stringify(of(s.wr))) nf["delete"](n); else nf.set(n, [G.at[i], c, wears]);      // (its own form, where the column wears another: never "25%" under dollars)
      }); });
      if (nf) { d.sheet = Object.assign({}, s, { nf: Array.from(nf.values()), pc: 1 }); if (!nf.size) delete d.sheet.nf; }
      d.typed = W; if (nt.tables.h !== namesAt(W.slice(0, 25))) d.source.head = nt.tables.h;
      // which form of a column is the file's (`source.wear`), so one a person chose by hand stays theirs with the next file: the sheet's, where the file wrote it, else the one its reader says
      var wr: Raw = (s.wr || []).map(function (q: Raw) { var f: Raw = q[1] && q[1].nf; return f && T.list.some(function (x: Raw) { var w: Raw = x.keys[q[0] - x.box[2]]; return w && (x.how[w] || []).indexOf(kindOfForm(f)) >= 0; }) ? q : ((G && G.wr) || []).filter(function (g: Raw) { return g[0] === q[0]; })[0]; }).filter(Boolean);
      var we: Raw = src.whole && wr.length && ask.sources() ? ask.sources().worn(Object.assign({}, d, { sheet: { wr: wr } })) : null; if (we) d.source.wear = we; return { data: d, notes: nt };
    });
  }
  // ---- a newer file for a page made from a file (the owner chose "refresh a page's file"). A page's KPIs know its columns by
  // their keys, so the new file's columns are put under the keys the page has: a column is the same one when its name and its
  // kind (a grouping, a figure, the month) are the same. What is new gets a key not in use; what is gone is named.
  function pgKind(d: Raw, k: Raw) { return k === "month" ? "month" : d.sums.indexOf(k) >= 0 ? "sum" : "dim"; }
  // The kinds a person chose stay (step R-Filter-2, the point F492, decision 10239). One rule: a choice belongs to the column it was made on. Every reading leads it once to the heading that column has now: at a Save by the
  // column's place in the sheet (`old.went`: { the heading it had: the one it has }), with a file by the source's own columns. The choice of a column that is not there waits; a column that comes new under its heading takes it
  // up, one that stood in the source never does, whatever it is called now. What waits stands among the kinds as it always did, under the heading its column had; where another column has that heading, in `waits` beside them
  // A column whose heading was typed anew has two names, the one it has now and the one its file gives it, for the program that writes the file knows nothing of the new one: `data.alias` ({ a heading a file gave, in small letters: the
  // one its column has now }). Its choice answers to both until another column has the old heading; a name typed and typed over, which no file ever gave, is forgotten (so a column a file had under two names says both, each its own too)
  // `pgWent(old, was, now, at)`: at a Save, `was` and `now` the sheet's headings as the reader names them, `at(j)` the place the column at `j` stood in -> { went, moved: { its key: the heading it was given } }
  function pgWent(old: Raw, was: Raw, now: Raw, at: Raw) {
    var out: Raw = { went: {} }; now.forEach(function (t: Raw, j: Raw) { var c: Raw = at(j), k: Raw; if (c >= was.length) return; out.went[pgLow(was[c])] = t; k = was[c] !== t ? old.cols.filter(function (x: Raw) { return old.labels[x] === was[c]; })[0] : null; if (k) (out.moved = out.moved || {})[k] = t; }); return out;
  }
  // `pgWhere(old)`: a heading as it was kept -> the one its column has now, null where no column stood under it or it is gone
  function pgWhere(old: Raw) {
    var W: Raw = old.went, M: Raw = old.moved || {}, L: Raw = {}; (old.cols || []).forEach(function (k: Raw) { L[pgLow((old.labels || {})[k])] = M[k] || (old.labels || {})[k]; });
    return function (t: Raw) { var l: Raw = pgLow(t), O: Raw = W || L; return has(O, l) ? O[l] : null; };
  }
  // for the reader, before it knows what each column is: `force` the kinds asked for by heading, of them `mine` a person's kept ones, `there` the headings of columns that stood in the source, `waits` the choices of those away,
  // `other` where this sheet is told another kind than was kept. `map.kinds`: with a Save (`map.old`) what the sheet itself says by the headings it has now (a column under Text), else the source's choices or those of a window
  function pgKept(map: Raw) {
    var od: Raw = map && map.old, B: Raw = ((map && map.bides) || []).filter(function (t: Raw) { return t && t.stood; })[0], stood: Raw = od ? pgStood(od) : (B && B.stood) || {}, W: Raw = (od || map || {}).went, out: Raw = { force: {}, mine: {}, there: {}, waits: {}, other: {} };
    var now: Raw = od || W ? pgWhere(od || map) : B ? function (t: Raw) { return has(stood, pgLow(t)) ? t : null; } : function (t: Raw) { return t; }, each = function (o: Raw, fn: Raw) { if (o && typeof o === "object") Object.keys(o).forEach(function (t: Raw) { if (A_KINDS[o[t]]) fn(t, pgLow(t), o[t]); }); };
    Object.keys(W ? {} : stood).forEach(function (t: Raw) { out.there[t] = 1; }); Object.keys(W || {}).forEach(function (t: Raw) { out.there[pgLow(W[t])] = 1; });
    each(od ? od.kinds : map && map.kinds, function (t: Raw, l: Raw, k: Raw) { var n: Raw = now(t); if (n === null) out.waits[l] = k; else { out.force[pgLow(n)] = k; out.mine[pgLow(n)] = 1; } }); each(od ? od.waits : B && B.waits, function (t: Raw, l: Raw, k: Raw) { if (!out.waits[l]) out.waits[l] = k; });
    if (od) each(map.kinds, function (t: Raw, l: Raw, k: Raw) { var w: Raw = out.force[l] || (!out.there[l] && out.waits[l]); if (w && w !== k) out.other[l] = 1; out.force[l] = k; });
    var AL: Raw = (od ? od.alias : B && B.alias) || {}, KN: Raw = {}; each(od ? od.kinds : map && map.kinds, function (t: Raw, l: Raw, k: Raw) { KN[l] = k; });      // the other name of a column: with a file always, in a sheet saved, or another table of it counted, only where its column is not in it
    Object.keys(AL).forEach(function (f: Raw) { var k: Raw = KN[pgLow(AL[f])]; if (k && !out.waits[f] && !((od || W || (map && map.kept)) && now(AL[f]) !== null)) out.waits[f] = k; }); return out;
  }
  // and for what is kept: the choices of `old`, and the names its columns go by, under the headings `data` has. `now`: what this reading was told and would have read otherwise; it stands before what was kept
  function pgChose(data: Raw, old: Raw, now?: Raw) {
    var by: Raw = {}, K: Raw = {}, W: Raw = {}, H: Raw = {}, mine: Raw = {}, was: Raw = {}, at: Raw = pgWhere(old), sheet: Raw = old.went || old.moved, A: Raw = old.alias || {}, late: Raw = []; now = now || {};
    data.cols.forEach(function (k: Raw) { by[pgLow(data.labels[k])] = data.labels[k]; }); Object.keys(now).forEach(function (t: Raw) { if (!has(by, pgLow(t))) by[pgLow(t)] = t; }); Object.keys(old.went || {}).forEach(function (t: Raw) { mine[pgLow(old.went[t])] = 1; });
    (old.cols || []).forEach(function (k: Raw) { var t: Raw = old.labels[k], n: Raw = !sheet && data.cols.indexOf(k) >= 0 ? data.labels[k] : at(t); was[pgLow(t)] = n; if (n !== null) mine[pgLow(n)] = 1; });
    // the column kept under `t` -> { h: its heading, to: the same in `data`, undefined where it is away, more: the headings of new columns that are its other names }
    var led = function (t: Raw) {
      var l: Raw = pgLow(t), n: Raw = has(was, l) ? was[l] : at(t), h: Raw = n === null ? t : n, to: Raw = n === null && mine[l] ? undefined : by[pgLow(h)];
      return { h: h, to: to, more: to !== undefined && old.went ? [] : Object.keys(A).filter(function (f: Raw) { return pgLow(A[f]) === l && has(by, f) && !mine[f]; }).map(function (f: Raw) { return by[f]; }) };
    }, put = function (h: Raw, k: Raw) { if (!has(K, h)) K[h] = has(now, h) ? now[h] : k; }, wait = function (h: Raw, k: Raw) { if (!has(by, pgLow(h)) && !has(K, h)) K[h] = k; else if (!has(W, h)) W[h] = k; };
    [old.kinds, old.waits].forEach(function (o: Raw, away: Raw) { var last: Raw = {}; Object.keys(o || {}).forEach(function (t: Raw) { last[pgLow(t)] = t; }); Object.keys(o || {}).forEach(function (t: Raw) {
      if (last[pgLow(t)] !== t) return; var q: Raw = away ? { h: t, to: mine[pgLow(t)] ? undefined : by[pgLow(t)], more: [] } : led(t); if (q.to !== undefined) put(q.to, o[t]); late.push([q, t, o[t], away]);
    }); });
    late.forEach(function (x: Raw) {
      var q: Raw = x[0]; q.more.forEach(function (h: Raw) { put(h, x[2]); }); if (q.to !== undefined || q.more.length) return; wait(q.h, x[2]);
      if (!x[3] && has(by, pgLow(q.h))) Object.keys(A).forEach(function (f: Raw) { if (pgLow(A[f]) === pgLow(x[1]) && !has(by, f)) wait(f, x[2]); });      // another column has its heading now: it waits under its other names by itself
    });
    var Q: Raw = {}; Object.keys(now).concat(Object.keys(K)).forEach(function (t: Raw) { Q[t] = has(K, t) ? K[t] : now[t]; }); if (Object.keys(Q).length) data.kinds = Q; else delete data.kinds; if (Object.keys(W).length) data.waits = W; else delete data.waits;
    // the names: a heading typed anew leaves the one a file gave beside it, asleep while another column has it and gone once that one goes away with it; the one a file gives is noted too, for a column that has another
    var two: Raw = {}; Object.keys(A).forEach(function (f: Raw) { var q: Raw = led(A[f]), l: Raw = pgLow(A[f]), n: Raw = q.to !== undefined ? q.to : q.more[0]; two[l] = 1; if ((n === undefined && has(by, pgLow(q.h))) || (l !== f && has(was, f) && (was[f] === null || !has(by, pgLow(was[f]))))) return; H[f] = n || q.h; if (n && !old.went) H[l] = n; });
    Object.keys(old.went || {}).forEach(function (l: Raw) { if (l && !two[l] && !has(A, l) && pgLow(old.went[l]) !== l) H[l] = old.went[l]; }); if (!old.went) Object.keys(H).forEach(function (f: Raw) { if (has(by, f)) H[f] = by[f]; });
    if (Object.keys(H).length) data.alias = H; else delete data.alias;
  }
  function pgObjs(d: Raw) {                                                // every row as { key: a name, a month or a figure }
    return d.rows.map(function (r: Raw) { var o: Raw = {}; d.cols.forEach(function (k: Raw, i: Raw) { o[k] = pgKind(d, k) === "dim" ? d.dims[k][r[i]] : r[i]; }); (d.said || []).forEach(function (k: Raw, i: Raw) { o["~" + k] = r[d.cols.length + i]; }); return o; });      // a date's day (step IN2) under "~" and its column's key
  }
  // `like.said`: the columns whose dates have their day; `like.was`: the record it stands in the place of, whose groupings and figures keep their order beside a new order of columns, so a dashboard keeps the tiles it opens with (F280)
  function pgPack(like: Raw, cols: Raw, kinds: Raw, labels: Raw, objs: Raw) {
    var W: Raw = like.was, old: Raw = W ? (W.sums || []).concat(Object.keys(W.dims || {})) : [], stood: Raw = old.filter(function (k: Raw) { return cols.indexOf(k) >= 0; }), list: Raw = stood.concat(cols.filter(function (k: Raw) { return stood.indexOf(k) < 0; }));
    var days: Raw = (like.said || []).filter(function (k: Raw, i: Raw, l: Raw) { return l.indexOf(k) === i && cols.indexOf(k) >= 0; });
    var out: Raw = { title: like.title, source: like.source, dims: {}, cols: cols, sums: list.filter(function (k: Raw) { return kinds[k] === "sum"; }), labels: {}, month: cols.indexOf("month") >= 0 ? "month" : "", rows: [] }, at: Raw = {};
    cols.forEach(function (k: Raw) { out.labels[k] = labels[k]; }); list.forEach(function (k: Raw) { if (kinds[k] === "dim") { out.dims[k] = []; at[k] = {}; } });
    if (days.length) { out.said = days; var told: Raw = days.filter(function (k: Raw) { return kinds[k] === "dim" && !objs.some(function (o: Raw) { return typeof o["~" + k] === "number"; }); }); if (told.length) out.told = told; }      // `told`: a grouping's own words, no day among them
    objs.forEach(function (o: Raw) {
      out.rows.push(cols.map(function (k: Raw) {
        if (kinds[k] === "sum") return typeof o[k] === "number" ? o[k] : null;      // a blank stays no value (plan step NF1)
        if (kinds[k] === "month") return o[k] || "";
        var t: Raw = o[k] == null || o[k] === "" ? "Not given" : String(o[k]); if (!has(at[k], t)) { at[k][t] = out.dims[k].length; out.dims[k].push(t); } return at[k][t];
      }).concat(days.map(function (k: Raw) { var v: Raw = o["~" + k]; return v == null ? null : v; })));
    });
    return out;
  }
  // values by a column's key, put under the keys the columns have now (step DC2): `to` { old key: new key }; a key with none goes
  function pgKeyed(o: Raw, to: Raw) { var out: Raw = {}; Object.keys(o || {}).forEach(function (k: Raw) { if (has(to, k)) out[to[k]] = o[k]; }); return out; }
  // `old.keys` as it stands after a file whose columns got new keys: what a formula of another source finds its column by (PORTAL.sources.keyNow)
  function went(old: Raw, data: Raw, place: Raw) {
    var ks: Raw = Object.assign({}, old.keys || {}), now: Raw = {}; Object.keys(place).forEach(function (k: Raw) {
      if (data.cols.indexOf(k) >= 0) return; var to: Raw = data.cols.filter(function (n: Raw) { return old.cols.indexOf(n) < 0 && pgLow(data.labels[n]) === pgLow(place[k]); })[0]; if (to) { ks[k] = to; now[k] = to; }
    }); if (Object.keys(ks).length) data.keys = ks;
    // what the column wears, its width and its place go with it to its new key (F335): the look is kept by the columns' keys, by its one rule
    var L: Raw = ask.sources() && ask.sources().look; if (data.look && L && L.follow && Object.keys(now).length) data.look = L.follow(data.look, now);
  }
  // `stays`: the same sheet read again (a Save, a copy), so a day the app wrote ("2 Mar 2026") is still the day it was written as before; a newer file says its own
  // `nt` (step FF1, F538): what the reader said of the file; where the source's names were a row of the list (`nt.places`), each column goes by the name that stands over it now, so its key, its kind and all that reads it stay
  function placed(old: Raw, places: Raw) {
    var to: Raw = {}, L: Raw = {}, N: Raw = null, K: Raw = null; places.forEach(function (q: Raw) { to[q[0]] = q[1]; }); Object.keys(old.labels || {}).forEach(function (k: Raw) { var t: Raw = pgLow(old.labels[k]); L[k] = has(to, t) ? to[t] : old.labels[k]; });
    if (old.names) { N = {}; Object.keys(old.names).forEach(function (k: Raw) { var h: Raw = old.names[k], t: Raw = h && pgLow(h.from); if (!h || !has(to, t)) N[k] = h; else if (pgLow(to[t]) !== pgLow(h.to)) N[k] = { from: to[t], to: h.to }; }); }
    if (old.kinds) { K = {}; Object.keys(old.kinds).forEach(function (t: Raw) { K[has(to, pgLow(t)) ? to[pgLow(t)] : t] = old.kinds[t]; }); }
    return Object.assign({}, old, { labels: L }, N ? { names: N } : null, K ? { kinds: K } : null);
  }
  // the same for a name that stood in two tables of a sheet (`nt.called`, step R-Read-1): where its column stood in the sheet (`went`) and its other names (`alias`) go by the new one too, so the kind a person chose stays with it (step R-Filter-2)
  function calledSo(old: Raw, l: Raw) {
    var to: Raw = {}, o: Raw = placed(old, l), W: Raw, A: Raw; l.forEach(function (q: Raw) { to[q[0]] = q[1]; }); if (old.went) { W = {}; Object.keys(old.went).forEach(function (t: Raw) { if (!has(to, t)) W[t] = old.went[t]; }); Object.keys(old.went).forEach(function (t: Raw) { if (has(to, t)) W[pgLow(to[t])] = old.went[t]; }); o.went = W; }
    if (old.waits) { o.waits = {}; Object.keys(old.waits).forEach(function (t: Raw) { var h: Raw = pgLow(t); o.waits[has(to, h) ? to[h] : t] = old.waits[t]; }); }
    if (old.lost) { o.lost = {}; Object.keys(old.lost).forEach(function (k: Raw) { var h: Raw = pgLow(old.lost[k].n); o.lost[k] = has(to, h) ? Object.assign({}, old.lost[k], { n: to[h] }) : old.lost[k]; }); }      // (the columns of the table that is away)
    if (old.alias) { A = {}; Object.keys(old.alias).forEach(function (t: Raw) { var h: Raw = pgLow(old.alias[t]); A[has(to, t) ? pgLow(to[t]) : t] = has(to, h) ? to[h] : old.alias[t]; }); o.alias = A; } return o;
  }
  // what the source goes on knowing of its tables: each is numbered as `tablesKnown` has it from now on, in what was put aside too, and one that is not on this sheet is kept in `knew`. A table once known stays known, so none is taken for another one that
  // shares its headings (the review 8126631718). Its end (10200): one that somebody pressed or chose something on stays, and so does one with the headings of such a one; of all others the last KNEW, the newest first. One let go leaves
  // its columns' keys behind, as a column that is gone does (`lost`), and the note of it goes. A source on whose tables nothing was ever counted by itself keeps none
  var KNEW = 6;
  function tablesKept(data: Raw, KN: Raw, nt: Raw) {
    var M: Raw = nt.met, to: Raw = {}, ap: Raw = data.apart || [], need: Raw = {}, knew: Raw = [], n = 0, any: Raw = ap.length > 0, put = function (id: Raw, v: Raw) { if (id !== null && id !== undefined) { need[id] = v; any = true; } }; M.from.forEach(function (id: Raw, j: Raw) { if (id !== null && id !== undefined) to[id] = j; });
    ap.forEach(function (e: Raw) { if (!e.whole && ((e.table || {}).by || (e.line || {}).by || ["kinds", "waits", "alias"].some(function (f: Raw) { return e[f] && Object.keys(e[f]).length; }) || (e.look && Object.keys(e.look).length))) put(e.on[0][0], 1); }); put(M.own, 1); put(M.here, 1);
    KN.l.forEach(function (k: Raw) { if (!need[k.id]) KN.l.some(function (x: Raw) { return need[x.id] === 1 && [x.names, x.file].some(function (l: Raw) { return String(l) === String(k.file) || String(l) === String(k.names); }) && (need[k.id] = 2); }); });
    KN.l.forEach(function (k: Raw) { if (has(to, k.id) || !any || (!need[k.id] && ++n > KNEW)) return; to[k.id] = -2 - knew.length; var x: Raw = { names: k.names, file: k.file }; if (k.id === M.here && M.names) { x.names = M.names; x.file = M.names.map(function (w: Raw) { return byFile(data.alias, w); }); } if (k.spot) x.spot = k.spot; if (k.line) x.line = k.line; if (k.id === M.own) x.own = 1; if (k.id === M.here) x.here = 1; knew.push(x); });
    var gone: Raw = ap.filter(function (e: Raw) { return !e.whole && !has(to, e.on[0][0]); }), left: Raw = pgSleep({ apart: gone }); ap = ap.filter(function (e: Raw) { return gone.indexOf(e) < 0; }); Object.keys(left).forEach(function (c: Raw) { if (data.cols.indexOf(c) < 0 && !has(data.lost || {}, c)) data.lost = Object.assign({}, data.lost, function (o: Raw) { o[c] = left[c]; return o; }({})); });
    if (ap.length) data.apart = ap.map(function (e: Raw) { return Object.assign({}, e, { on: e.on.map(function (q: Raw) { return [has(to, q[0]) ? to[q[0]] : -1].concat(q.slice(1)); }) }); }); else delete data.apart; if (knew.length) data.knew = knew; else delete data.knew;
  }
  // rows added, a copy as a free sheet: the sheet is laid anew from the table that is counted and holds it alone from then on; what was put aside of the others waits as over a file without them
  function tablesAlone(data: Raw, old: Raw) { var KN: Raw = tablesKnown(old); if (KN.l.length) tablesKept(data, KN, { met: { from: [], here: KN.cur, own: ((old.source || {}).table || {}).by || KN.held ? KN.own : null } }); return data; }
  function pgAlign(old: Raw, nw: Raw, stays?: Raw, nt?: Raw) {                                      // -> { data: the new file under the page's keys, gone: [names], fresh: [names] }
    var take: Raw = {}, taken: Raw = {}, gone: Raw = [], fresh: Raw = [], inUse: Raw = {}, kinds: Raw = {}, labels: Raw = {}, cols: Raw = [], G: Raw, nd: Raw, nm: Raw, TN: Raw = nt && nt.turned ? pgTurn(old, nt.turned.k, nt.turned.blank || (old.apart || [])[nt.turned.e]) : null; if (TN) old = TN.d; G = keysGiven(old); nd = G.d; nm = G.m; var KN: Raw = nt && nt.met ? tablesKnown(old) : null; old = pgBare(old); if (nt && nt.places) old = placed(old, nt.places); if (nt && nt.called) old = calledSo(old, nt.called);      // (never both)
    // a renamed column is found by the file's own name for it, by the name it has now, and by the one it was given (point F239, decision 9901): each column by its own heading first, then those left by the
    // name given, so a file that holds both keeps the file's own as the column and the other is a new one
    // a column this file no longer holds leaves its key behind with its heading and kind (`data.lost`; step HF9, point F408, decision 10038): when the heading comes back, of the same kind, it is the same
    // column under the same key, so the tiles, filters, formulas and links that read it wake up instead of standing dead beside a second one
    var lost: Raw = Object.assign({}, old.lost), sleep: Raw = pgSleep(old); Object.keys(sleep).forEach(function (k: Raw) { if (has(lost, k) || old.cols.indexOf(k) >= 0) delete sleep[k]; else lost[k] = sleep[k]; });      // (`sleep`: of the readings of its sheet that are not counted, step R-Read-1)
    var held: Raw = old.names || {}, called: Raw = {}, met: Raw = {}, other: Raw = {}, find = function (k: Raw, t: Raw) { var kd: Raw = pgKind(old, k); if (!met[k]) met[k] = nw.cols.filter(function (n: Raw) { return !taken[n] && pgKind(nw, n) === kd && (kd === "month" || pgLow(nw.labels[n]) === pgLow(t)); })[0]; if (met[k]) taken[met[k]] = 1; };
    old.cols.forEach(function (k: Raw) { var h: Raw = held[k], l: Raw = pgLow(old.labels[k]); if (h && h.from && h.to && (l === pgLow(h.from) || l === pgLow(h.to))) called[k] = h; });
    old.cols.forEach(function (k: Raw) { inUse[k] = 1; if (called[k]) find(k, called[k].from); }); old.cols.forEach(function (k: Raw) { find(k, old.labels[k]); }); old.cols.forEach(function (k: Raw) { if (called[k]) find(k, called[k].to); });
    old.cols.forEach(function (k: Raw) {
      var hit: Raw = met[k]; if (hit) { take[hit] = k; cols.push(k); kinds[k] = pgKind(old, k); labels[k] = nw.labels[hit]; if (called[k] && pgLow(labels[k]) !== pgLow(old.labels[k])) other[k] = 1; } else gone.push(old.labels[k] || k);
    });
    nw.cols.forEach(function (n: Raw) {
      if (taken[n]) return; var kd: Raw = pgKind(nw, n), k: Raw;
      // a renamed column whose header was missing from the file before (step DA3h) comes back under its key, so its rename holds again
      // (its key is given to no other column meanwhile)
      var backBy = function (y: Raw) { return Object.keys(held).filter(function (w: Raw) { return !inUse[w] && held[w] && pgLow(held[w][y]) === pgLow(nw.labels[n]) && w.charAt(0) === (kd === "sum" ? "m" : "d") && w !== "month" && (y === "from" || !nw.cols.some(function (q: Raw) { return !taken[q] && pgLow(nw.labels[q]) === pgLow(held[w].from); })); })[0]; }, back: Raw = backBy("from") || backBy("to");
      if (!back && kd !== "month") back = Object.keys(lost).filter(function (w: Raw) { return !inUse[w] && lost[w] && lost[w].k === kd && pgLow(lost[w].n) === pgLow(nw.labels[n]); })[0];
      if (kd !== "month" && back) k = back; else
      if (kd === "month") k = "month"; else do { k = kd === "sum" ? "m" + nm++ : "d" + nd++; } while (inUse[k] || has(held, k) || has(lost, k) || has(old.keys || {}, k));
      inUse[k] = 1; take[n] = k; cols.push(k); kinds[k] = kd; labels[k] = nw.labels[n]; fresh.push(nw.labels[n]);
    });
    cols = nw.cols.map(function (n: Raw) { return take[n]; });      // in the order of the file that is used now (step IN2)
    (nw.said || []).forEach(function (n: Raw) { take["~" + n] = "~" + take[n]; });
    var objs: Raw = pgObjs(nw).map(function (o: Raw) { var x: Raw = {}; Object.keys(o).forEach(function (n: Raw) { x[take[n]] = o[n]; }); return x; });
    // the names of its groupings go the way their column goes (step KN1): the older way as the reader read them, else as the sheet shows them; and each by the one name its amount has in this source (`pgCalled`)
    var FW: Raw = faceWays(old), AR: Raw = nw.asRead, NF: Raw = nw.face || {}, plainly: Raw = {}; nw.cols.forEach(function (n: Raw, j: Raw) {
      var k: Raw = take[n], l: Raw, one: Raw, of: Raw; if (kinds[k] !== "dim") return; if ((FW[k] === undefined || FW[k] === 3) && NF[n] !== undefined) FW[k] = FW[k] === 3 || (met[k] && plainIn((old.dims || {})[k])) ? 2 : NF[n];
      if ((FW[k] === 0 || FW[k] === 2) && AR && AR.dims[n] !== nw.dims[n]) { plainly[n] = 1; objs.forEach(function (o: Raw, i: Raw) { var t: Raw = AR.dims[n][AR.rows[i][j]]; if (t != null) o[k] = t; }); }
      if (stays && !old.dims) return;      // (a Save, a copy as a sheet: named as its sheet is read, `shown0`)
      l = plainly[n] ? AR.dims[n] : nw.dims[n]; one = pgCalled(FW, k, l, (old.dims || {})[k], stays ? "again" : bookOf(nw) ? "book" : "list"); if (!one) return;
      of = new Map(); l.forEach(function (t: Raw, i: Raw) { of.set(t, one[i]); }); objs.forEach(function (o: Raw) { if (of.has(o[k])) o[k] = of.get(o[k]); }); if (FW[k] === 1 && !FW["~" + k] && NF["~" + n]) FW["~" + k] = NF["~" + n];
    });
    old.cols.forEach(function (k: Raw) { if (!met[k] && k !== "month") lost[k] = { n: String(old.labels[k] || k), k: pgKind(old, k), a: stood(k) }; });
    // and it stands where it stood among the figures or the names (`a`: the one before it), so a dashboard built of them leads with it again
    var was: Raw = Object.assign({}, old, { sums: (old.sums || []).slice(), dims: Object.assign({}, old.dims) }), names: Raw = Object.keys(old.dims || {});
    function stood(k: Raw) { var l: Raw = pgKind(old, k) === "sum" ? old.sums || [] : Object.keys(old.dims || {}); return l[l.indexOf(k) - 1] || ""; }
    function put(k: Raw) { var l: Raw = lost[k].k === "sum" ? was.sums : names, a: Raw = lost[k].a; if (l.indexOf(k) >= 0) return; l.push(k); while (a && l.indexOf(a) < 0 && lost[a]) { if (cols.indexOf(a) >= 0) put(a); else a = lost[a].a; } l.splice(l.indexOf(k), 1); l.splice(a ? l.indexOf(a) + 1 : 0, 0, k); }
    Object.keys(lost).forEach(function (k: Raw) { if (cols.indexOf(k) >= 0) put(k); }); names.forEach(function (k: Raw, i: Raw) { if (!i) was.dims = {}; was.dims[k] = 1; });
    Object.keys(lost).forEach(function (k: Raw) { if (cols.indexOf(k) >= 0) delete lost[k]; });
    var fm1: Raw = pgKeyed(nw.forms, take);
    var data: Raw = pgPack({ was: was, title: old.title, source: nw.source, said: (nw.said || []).map(function (n: Raw) { return take[n]; }) }, cols, kinds, labels, objs);
    PG_CARRY.forEach(function (k: Raw) { if (old[k] != null) data[k] = old[k]; });      // the page's own columns, links and choices stay with it
    Object.keys(sleep).forEach(function (k: Raw) { delete lost[k]; }); if (Object.keys(lost).length && !(TN && TN.first)) data.lost = lost; else delete data.lost;
    if (Object.keys(fm1).length) data.forms = fm1;      // how the file writes its figures: the file's that is used now
    var W0: Raw = old.was || {}, W1: Raw = pgKeyed(AR ? Object.keys(nw.was || {}).reduce(function (o: Raw, n: Raw) { var x: Raw = plainly[n] ? (AR.was || {})[n] : nw.was[n]; if (x) o[n] = x; return o; }, {}) : nw.was, take), WS: Raw = {}; Object.keys(W0).concat(Object.keys(W1)).forEach(function (k: Raw) {      // how each column was written before its kind was changed (step HF4)
      var a: Raw = Object.assign({}, W0[k], W1[k]), dy: Raw = Object.assign({}, stays && W0[k] && W0[k].days, W1[k] && W1[k].days); delete a.days; if (Object.keys(dy).length) a.days = dy; if (Object.keys(a).length) WS[k] = a;
    }); if (Object.keys(WS).length) data.was = WS; else delete data.was;
    if (old.dims) Object.keys(Object.assign({}, old.dims, data.dims)).forEach(function (k: Raw) { faceKept(FW, k, old, data.dims[k]); }); faceSet(data, FW, !!old.face || !!nw.face);
    pgChose(data, old, nw.kinds);
    if (nw.counted) data.counted = 1;                                // the title and total rows counted, as the reader chose (step NE1: a save let the choice go)
    // a formula of another source that reads a column follows it to its new key (step FS2): its kind is another one now, or its heading was typed anew
    // (`old.moved`: { its key: the heading at its place now }, handed by a save of the sheet)
    var place: Raw = {}; old.cols.forEach(function (k: Raw) { place[k] = (old.moved && old.moved[k]) || old.labels[k]; }); if (gone.length && fresh.length) went(old, data, place);
    if (nw.words) data.words = pgKeyed(nw.words, take); if (nw.mixed) data.mixed = pgKeyed(nw.mixed, take); if (nw.unit) data.unit = pgKeyed(nw.unit, take);
    if (fresh.length) data.source = Object.assign({}, nw.source, { fresh: cols.filter(function (k: Raw) { return old.cols.indexOf(k) < 0; }) });      // the columns that came new with this file, by key (step DC2)
    var av: Raw = (nw.avg || []).map(function (n: Raw) { return take[n]; }).filter(function (k: Raw) { return k && data.sums.indexOf(k) >= 0 && !other[k]; }); (old.avg || []).forEach(function (k: Raw) { if (other[k] && data.sums.indexOf(k) >= 0) av.push(k); }); if (av.length) data.avg = av; else delete data.avg;      // under its other name an averaged column stays one (F239)
    if (KN && KN.l.length) tablesKept(data, KN, nt);
    data = keepGiven(old, pgNoted(data)); if (nt && nt.places) Object.defineProperty(data, "placed", { value: nt.places, configurable: true }); else if (nt && nt.called) Object.defineProperty(data, "recalled", { value: nt.called, configurable: true });      // said to Add and to the window (`newSaid`), never kept
    return { data: data, gone: gone, fresh: fresh };
  }
  // Add, by one fixed rule: with a month column, the months of the new file take the place of the same months and every other
  // month stays; without one, the new rows are put after the rows that are there. A column only one of the two has stays, empty in the other.
  // two tables joined: what a column's rows are written with now says whether it is added up (F210), never what either table said before. `at`: the place each row of `a` had in the old one
  function pgUnits(old: Raw, nw: Raw, a: Raw, b: Raw, at: Raw, cols: Raw, kinds: Raw) {
    var M: Raw = {}, one: Raw = {}, said: Raw = []; cols.forEach(function (k: Raw) {
      // rows whose currency is another than that of those that stand: nothing of the column is added up from here on, and each cell keeps its words (step RD1, F286)
      var CC: Raw = kinds[k] === "sum" ? pgCoins(old, nw, a, b, at, k) : null; if (CC) { M[k] = { u: coinSaid(CC.codes), w: CC.words }; a.concat(b).forEach(function (o: Raw, i: Raw) { o[k] = null; o["~" + k] = CC.words[i]; }); said.push(k); return; }
      if (kinds[k] !== "sum" || ![old, nw].some(function (d: Raw) { return (d.mixed || {})[k] || (d.unit || {})[k]; })) return;
      var say = function (d: Raw, o: Raw, i: Raw) { var m: Raw = (d.mixed || {})[k], u: Raw = (d.unit || {})[k]; return m ? m.w[i] : o[k] == null ? null : o[k] + (u ? " " + u : ""); }, L: Raw = a.map(function (o: Raw, i: Raw) { return say(old, o, at[i]); }).concat(b.map(function (o: Raw, i: Raw) { return say(nw, o, i); }));
      var U: Raw = unitsOf(L.filter(function (v: Raw) { return v != null; })), all: Raw = a.concat(b), many: Raw = U.said.length > 1; if (many) M[k] = { u: U.said.slice(0, 4), w: L }; else if (U.said.length) one[k] = U.said[0];
      all.forEach(function (o: Raw, i: Raw) { o[k] = many || L[i] == null ? null : number(L[i], false); });
    });
    return { mixed: M, unit: one, said: said };
  }
  // the currencies of a column of two tables joined, where there is more than one: { codes, words: every row's cell as it says itself }, else null. A cell's currency is its own words', else its table's form
  function pgCoins(old: Raw, nw: Raw, a: Raw, b: Raw, at: Raw, k: Raw) {
    var T: Raw = [[old, a], [nw, b]], S: Raw = ask.sources(), words: Raw = [], F: Raw = T.map(function (t: Raw) { return (t[0].forms || {})[k] || null; }), plain = function (f: Raw) { return !f || f.k !== "cur"; };
    if (!T.some(function (t: Raw, i: Raw) { return (t[0].mixed || {})[k] || (t[0].said || []).indexOf(k) >= 0 || !plain(F[i]); })) return null;
    if (!T.some(function (t: Raw) { return (t[0].mixed || {})[k] || (t[0].said || []).indexOf(k) >= 0; }) && (plain(F[0]) || plain(F[1]) || F[0].cur === F[1].cur)) return null;
    T.forEach(function (t: Raw, i: Raw) { var m: Raw = (t[0].mixed || {})[k], f: Raw = F[i]; t[1].forEach(function (o: Raw, n: Raw) { var w: Raw = o["~" + k]; words.push(typeof w === "string" ? w : m ? m.w[i ? n : at[n]] : o[k] == null ? null : f && S && S.figWords ? S.figWords(o[k], f) : f && f.k === "cur" ? coinWord(o[k], "cur " + f.cur + " " + (f.d || 0)) : String(o[k])); }); });
    var C: Raw = coinsOf(words); return C.codes.length > 1 ? { codes: C.codes, words: words } : null;
  }
  // a kept sheet read again (a Save, a working out anew): a workbook's cell of money is typed as its bare figure ("20", drawn $20.00 by its number format), so beside a "\u20ac30.00" it would be read as a figure with no sign, which is the
  // other one's (RD1), and dollars were added to euros (step R-Drawn-1, F502; decision 10220). So where a column holds two currencies the reader is handed each bare figure with the sign its cell wears, and says the rest by its one rule
  // (`coinsOf`). `d` the record as it stood, `keys` the key each column of `g` had, `g` the sheet's rows of words, their headings with them -> [null | { cur, two }] a column: `two`, the record has two currencies in it already, so what a
  // cell wears says which; `cur`, the file's one currency, beside which a cell holds another now. A form chosen by hand only draws (F334): it never says what money a figure is. `coined(t, nf, C)`: the word of one cell for the reader
  function coins2(d: Raw, keys: Raw, g: Raw) {
    return keys.map(function (k: Raw, j: Raw) {
      if (!k) return null; var f: Raw = (d.forms || {})[k], names: Raw = (d.dims || {})[k], u: Raw = (d.mixed || {})[k], cur: Raw = f && f.k === "cur" ? f.cur : "", i: Raw, t: Raw, c: Raw, seen: Raw = -1, dig = function (n: Raw) { return n >= 48 && n <= 57; };
      if (coinsOf(u ? u.u : Array.isArray(names) ? names : []).codes.length > 1) return { cur: "", two: 1 }; if (!cur) return null;
      for (i = 1; i < g.length; i++) {      // (a sign met before with nothing but its figure after it is not read again: 250,000 rows of "$10.50")
        t = g[i][j]; if (!t || bare1(t) || (t.charCodeAt(0) === seen && dig(t.charCodeAt(1)) && dig(t.charCodeAt(t.length - 1)) && !/[A-Za-z]/.test(t))) continue;
        if ((c = coinIn(t)) && c !== cur) return { cur: cur }; if (c && !/[A-Za-z0-9.,+\-\s(]/.test(t.charAt(0))) seen = t.charCodeAt(0);
      } return null;
    });
  }
  function coined(t: Raw, nf: Raw, C: Raw) {
    var S: Raw = ask.sources(), cur: Raw = nf && nf.k === "cur" ? (C.two ? nf.cur : C.cur) : ""; return cur && S && t !== "" && PLAIN.test(t) ? S.figWords(+t, { k: "cur", cur: cur, d: nf.d }) : t;
  }
  // how two tables joined write their figures (step HF4, decision 10057): adding rows never changes how a row that stands is drawn, and a new row is drawn as its own cell says. So a column has one form only where every cell of
  // both tables is drawn by it as its own table drew it (`draw`, the sheet's own rule); else it has none, as a file with two signs has none, and each cell keeps the words it showed beside its figure ("$10.50" beside "\u20ac30.00",
  // "25" beside "25%"). A table with no form whose cells hold their words has two signs, never none: its words are asked, not its missing form. In a column that is words by itself (`own`) a cell keeps the words it is named by.
  // A form a person chose for the column (`look.wear`, or by hand on its sheet) stays the one it is drawn by, over these: what its figures are worth and how its cells are named is asked of the files' forms alone (F334), so an
  // added 25% is a quarter under Money, and $10.50 one name whatever it wears. `a`, `b` their rows by key -> { forms, said: the columns whose rows hold words now }
  function pgSigns(old: Raw, nw: Raw, a: Raw, b: Raw, cols: Raw, kinds: Raw, own: Raw) {
    var PP: Raw = { sources: ask.sources(), cells: ask.cells() }, S: Raw = PP.sources, R: Raw = PP.cells && PP.cells.rules, write: Raw = S && S.figWords ? S.figWords : function (v: Raw) { return String(v); }, draw: Raw = R && R.tword ? function (t: Raw, f: Raw) { return f ? R.tword({ t: t, nf: f }).t : t; } : function (t: Raw) { return t; }, F: Raw = {}, said: Raw = [];
    cols.forEach(function (k: Raw) {
      if (kinds[k] !== "sum") return; var tail: Raw = "~" + k, raw: Raw = (old.forms || {})[k] || null, nums = function (l: Raw) { return l.filter(function (o: Raw) { return typeof o[k] === "number"; }); };
      var T: Raw = [{ f: raw, rows: nums(a) }, { f: (nw.forms || {})[k] || null, rows: nums(b) }], fa: Raw = T[0].f, fb: Raw = T[1].f, J: Raw = null, says = function (o: Raw, f: Raw) { return o[tail] != null ? String(o[tail]) : write(o[k], f); };
      if (!T[0].rows.length || !T[1].rows.length || JSON.stringify(fa) === JSON.stringify(fb)) J = (T[0].rows.length ? fa : fb) || null;
      else J = [fa, fb, fa && fb && fa.k === "pct" && fb.k === "pct" ? { k: "pct" } : null].filter(function (f: Raw) {
        return f && T.every(function (x: Raw) { return x.rows.every(function (o: Raw) { return draw(says(o, f), f) === draw(says(o, x.f), x.f) && (!own[k] || says(o, f) === says(o, x.f)); }); });
      })[0] || null;
      if (J) { F[k] = J; return; }
      if (!fa && !fb) return;
      T.forEach(function (x: Raw, i: Raw) { x.rows.forEach(function (o: Raw) {      // (a new cell says its words too where the form of what stood, which a kept sheet still wears, would write it otherwise)
        var w: Raw = says(o, x.f), t: Raw = own[k] ? w : draw(w, x.f), v: Raw = t === w ? null : figure(t.replace(/%$/, ""), false, ""); if (t !== w && v !== o[k]) t = w;      // (a form that hides decimals, 1.1 drawn as $1: the words that hold the figure)
        if (t === String(o[k]) && !(i && fa && write(o[k], fa) !== t)) return; if (o[tail] === t) return; o[tail] = t; if (said.indexOf(k) < 0) said.push(k);
      }); });
    });
    return { forms: F, said: said };
  }
  // rows added under a kept sheet are typed as the rows that stand there are (step HF4): a workbook's cell of money or hours holds its bare figure ("10.5", drawn $10.50 by its number format), a list's its words ("$10.50"), and a
  // column is named by what is typed in it, so the two ways side by side would be two names of one amount. `d` the joined record, `g` its sheet's rows with their headings, `from` the first new one; a cell with words of its own keeps them
  function pgTyped(d: Raw, g: Raw, from: Raw) {
    var S: Raw = ask.sources(); if (!S) return g; (d.sums || []).forEach(function (k: Raw) {
      var f: Raw = (d.forms || {})[k], c: Raw = d.cols.indexOf(k), j: Raw = S.saidAt(d, k), bare: Raw = null, r: Raw, fig = function (r: Raw) { var o: Raw = d.rows[r - 1]; return !!o && typeof o[c] === "number" && !(j >= 0 && o[j] != null) && !!g[r] && String(g[r][c]).trim() !== ""; }; if (!f || !/^(cur|dur)$/.test(f.k)) return;
      for (r = 1; r < from && bare === null; r++) if (fig(r)) bare = PLAIN.test(String(g[r][c]).trim());
      if (bare !== null) for (r = from; r < g.length; r++) if (fig(r) && PLAIN.test(String(g[r][c]).trim()) !== bare) g[r][c] = bare ? String(d.rows[r - 1][c]) : S.figWords(d.rows[r - 1][c], f);
    }); return g;
  }
  // A column whose heading both hold and the two files read as another kind (amounts and a word in the one, amounts alone in the other): the rows added follow the kind it has in the source (step DW1, the point F590, decision
  // 10121), by the one rule of a changed kind (`pgRekind`), so no second column of one name comes in beside it and no figure of either is lost: names keep every amount under its name, figures are added up and a word among them keeps
  // its place in its cell. `nw` as `pgAlign` hands it. -> { data: the rows added under the source's kinds, turned: [the columns whose kind follows] }
  function signedAs(names: Raw, f: Raw) {
    var N: Raw = ask.names(), S: Raw = ask.signs() || {}, w: Raw = !f ? null : f.cur ? [String(f.cur).toUpperCase(), String(S[f.cur] || f.cur).trim().toUpperCase()] : ({ pct: ["%"], dur: [":"] } as Raw)[f.k] || null, any = false; if (!N || !w || !Array.isArray(names)) return false;
    return names.every(function (t: Raw) { var q: Raw = N.sign(t); if (q === null) return true; any = true; return w.indexOf(q) >= 0; }) && any;
  }
  var MET: Raw = typeof WeakMap !== "undefined" ? new WeakMap() : null;
  function pgMeet(old: Raw, nw: Raw) {
    var was: Raw = MET && MET.get(nw); if (was && was.old === old) return was;
    var kinds: Raw = {}, turned: Raw = [], names: Raw = old.names || {}, faced: Raw = faceWays(old), as: Raw = null, given: Raw = {};
    old.cols.forEach(function (k: Raw) {
      if (nw.cols.indexOf(k) >= 0) return; var h: Raw = names[k] || {}, heads: Raw = [h.from, old.labels[k], h.to].filter(Boolean).map(pgLow), kd: Raw = pgKind(old, k), n: Raw = null;
      heads.some(function (t: Raw) { n = nw.cols.filter(function (q: Raw) { return old.cols.indexOf(q) < 0 && !kinds[q] && pgLow(nw.labels[q]) === t; })[0] || null; return !!n; }); if (!n || (kd === "month" && nw.cols.indexOf("month") >= 0)) return;
      kinds[n] = kd === "sum" && (old.avg || []).indexOf(k) >= 0 ? "avg" : kd; turned.push(k);
      // named the older way in the source: so named here (step KN1); a figure the source writes as money, a per cent or an hour is read and written so where the names of the file have that sign and no other
      if (kd === "dim" && faced[k] !== undefined && faced[k] !== 1) given[n] = { older: faced[k] || 1 }; else if (kd === "sum" && signedAs((nw.dims || {})[n], (old.forms || {})[k])) given[n] = { form: old.forms[k] };
    });
    if (turned.length) {
      as = Object.assign({}, nw, { was: Object.assign({}, nw.was) }); Object.keys(given).forEach(function (n: Raw) { as.was[n] = Object.assign({}, as.was[n], given[n]); }); as = pgRekind(as, kinds);
      // a list's figures made names are written by the app here, for the file's own words are not kept with them: with their thousands apart, and an amount that has a name in the source by that one. All else of naming is `pgAlign`'s (step KN1)
      var NM: Raw = ask.names(); if (NM) turned.forEach(function (k: Raw, i: Raw) {
        var n: Raw = Object.keys(kinds)[i], q: Raw = (as.keys || {})[n] || n, l: Raw = (as.dims || {})[q], st: Raw = (old.dims || {})[k]; if (!Array.isArray(l) || !Array.isArray(st) || (given[n] || {}).older) return;
        as.dims[q] = NM.one(l.map(function (t: Raw) { return NM.sign(t) && !/[%:]/.test(NM.sign(t)) && t.indexOf(",") < 0 ? t.replace(/\d+/, function (w: Raw) { return w.replace(/\B(?=(\d{3})+$)/g, ","); }) : t; }), st, bookOf(nw) ? "book" : "list");
      });
      as = pgAlign(old, as).data;
    }
    was = { old: old, data: as || nw, turned: turned }; if (MET) MET.set(nw, was); return was;
  }
  // what the rows added hold that their column cannot count, said before they are added: a word where a figure or a date is asked for. -> [{ key, label, kind: "sum" | "month", n: how many cells, words: the first three, each once, turned: 1 }]
  function pgUnread(old: Raw, nw: Raw) {
    var m: Raw = pgMeet(old, nw), d: Raw = m.data, out: Raw = []; d.cols.forEach(function (k: Raw) {
      var kd: Raw = pgKind(d, k), at: Raw = d.cols.indexOf(k), j: Raw = (d.said || []).indexOf(k), n = 0, l: Raw = [], add = function (r: Raw) { n++; var t: Raw = j < 0 ? null : r[d.cols.length + j]; if (typeof t === "string" && l.length < 3 && l.indexOf(t) < 0) l.push(t); }; if (kd === "dim" || old.cols.indexOf(k) < 0) return;
      if (kd === "sum") ((d.words || {})[k] || []).forEach(function (i: Raw) { if (d.rows[i]) add(d.rows[i]); }); else if (j >= 0) d.rows.forEach(function (r: Raw) { if (!r[at] && typeof r[d.cols.length + j] === "string") add(r); });
      if (n) out.push(Object.assign({ key: k, label: d.labels[k], kind: kd, n: n, words: l }, m.turned.indexOf(k) >= 0 ? { turned: 1 } : null));
    }); return out;
  }
  // days a source kept from before step RD1 has the wrong way round (05.01.2026 as 1 May: `dayFirst`), met by a newer file that reads them right: said, never turned in silence. A column whose days in the source all stand on
  // one day of the month, in several months, as that fault left them, half of them or more days of the file with day and month changed over, and none a day of the file as it is. `nw` as `pgAlign` hands it. -> [{ key, label, was, now: a day's number each }]
  function pgSwapped(old: Raw, nw: Raw) {
    var out: Raw = [], daysOf = function (d: Raw, k: Raw) {
      var c: Raw = d.cols.indexOf(k), j: Raw = (d.said || []).indexOf(k), s: Raw = new Set(), last: Raw = null, names: Raw = (d.dims || {})[k]; if (c < 0) return s;
      d.rows.forEach(function (r: Raw) { var t: Raw = j < 0 ? null : r[d.cols.length + j], m: Raw; if (typeof t === "number") { t = Math.floor(t); if (t !== last) s.add(last = t); return; } if (t != null) return; m = /^([0-9]{4})-([0-9]{2})$/.exec(String(names ? names[r[c]] : r[c])); if (m) s.add(Date.UTC(+m[1], m[2] - 1, 1) / 86400000 + 25569); }); return s;
    }, over = function (n: Raw) { var x: Raw = new Date(Date.UTC(1970, 0, 1) + (n - 25569) * 86400000), d: Raw = x.getUTCDate(), m: Raw = x.getUTCMonth() + 1; return d > 12 || d === m ? null : Date.UTC(x.getUTCFullYear(), d - 1, m) / 86400000 + 25569; };
    nw.cols.forEach(function (k: Raw) {
      if ((nw.said || []).indexOf(k) < 0 || old.cols.indexOf(k) < 0 || (k !== "month" && !(nw.dims || {})[k])) return;
      var was: Raw = daysOf(old, k), now: Raw = daysOf(nw, k), n = 0, hit = 0, one: Raw = null, same = false, on: Raw = {}; was.forEach(function (d: Raw) { on[new Date(Date.UTC(1970, 0, 1) + (d - 25569) * 86400000).getUTCDate()] = 1; if (over(d) !== null) n++; }); if (Object.keys(on).length !== 1 || was.size < 2) return;
      now.forEach(function (d: Raw) { var o: Raw = over(d); if (o === null) return; if (was.has(d)) same = true; if (was.has(o)) { hit++; if (one === null) one = [o, d]; } }); if (hit && !same && hit * 2 >= n) out.push({ key: k, label: nw.labels[k], was: one[0], now: one[1] });
    }); return out;
  }
  function pgAdd(old: Raw, nw: Raw) {
    old = pgBare(old); if (nw.placed) old = placed(old, nw.placed); else if (nw.recalled) old = calledSo(old, nw.recalled);      // (step FF1) the names came right with this file: the rows that stand go under them too
    var met: Raw = pgMeet(old, pgBare(nw)); nw = met.data;
    var kinds: Raw = {}, labels: Raw = {}, cols: Raw = old.cols.slice(), a: Raw = pgObjs(old), b: Raw = pgObjs(nw), seen: Raw = {}, stay: Raw = {}, n = 0, at: Raw = [];
    old.cols.forEach(function (k: Raw) { kinds[k] = pgKind(old, k); labels[k] = old.labels[k]; });
    nw.cols.forEach(function (k: Raw) { if (!(k in kinds)) { cols.push(k); kinds[k] = pgKind(nw, k); } labels[k] = nw.labels[k]; });
    if (kinds.month) { b.forEach(function (o: Raw) { if (o.month) seen[o.month] = 1; }); a = a.filter(function (o: Raw, i: Raw) { var on: Raw = !o.month || !seen[o.month]; if (on) { stay[i] = n++; at.push(i); } return on; }); } else { n = a.length; at = a.map(function (o: Raw, i: Raw) { return i; }); }
    var WA: Raw = Object.assign({}, nw.was, old.was), OW: Raw = {}; Object.keys(WA).forEach(function (k: Raw) { if (WA[k] && WA[k].words) OW[k] = 1; });
    var FO: Raw = pgSigns(old, nw, a, b, cols, kinds, OW), UN: Raw = pgUnits(old, nw, a, b, at, cols, kinds);
    var data: Raw = pgPack({ was: old, title: old.title, source: { file: nw.source.file, rows: a.length + b.length, sheet: nw.source.sheet }, said: (old.said || []).concat(nw.said || [], FO.said, UN.said) }, cols, kinds, labels, a.concat(b));
    PG_CARRY.forEach(function (k: Raw) { if (old[k] != null) data[k] = old[k]; });
    // which way the names go (step KN1): the source's, and of a column that had none what the new rows brought; they were named as the file was put under the source's columns (`pgAlign`)
    var FA: Raw = faceWays(old), NF: Raw = nw.face || {}; Object.keys(NF).forEach(function (k: Raw) { if ((NF[k] === 1 || NF[k] === 2) && (FA[k] === undefined || FA[k] === 3)) { FA[k] = NF[k]; if (NF["~" + k]) FA["~" + k] = NF["~" + k]; } });
    Object.keys(data.dims).forEach(function (k: Raw) { faceKept(FA, k, old, data.dims[k]); }); faceSet(data, FA, !!old.face || !!nw.face); UN.said.forEach(function (k: Raw) { delete FO.forms[k]; }); if (Object.keys(FO.forms).length) data.forms = FO.forms;
    pgChose(data, old);      // (step R-Filter-2) a column that comes back with these rows has its choice again
    met.turned.forEach(function (k: Raw) { if (!has(data.kinds || {}, data.labels[k])) data.look = Object.assign({}, data.look, { per: Object.assign({}, pgPer(data), function (o: Raw) { o[k] = pgPer(data)[k] | 2; return o; }({})) });      // (chosen by nobody, step R-Total-2)
      (data.kinds = Object.assign({}, data.kinds))[data.labels[k]] = pgKind(data, k) === "sum" && (old.avg || []).indexOf(k) >= 0 ? "avg" : pgKind(data, k); });      // the column stays what it is here at the next Save and with the next file too, whatever most of its cells hold by then
    var mA: Raw = ((old.was || {}).month || {}).days, mB: Raw = ((nw.was || {}).month || {}).days, dA: Raw = {}; if (mA) a.forEach(function (o: Raw) { var id: Raw = String(o["~month"]); if (has(mA, id)) dA[id] = mA[id]; });      // the days of the rows that stay as they were written, the new file's as it writes them (step HF4)
    if (WA.month && (mA || mB)) { dA = Object.assign(dA, mB); WA.month = Object.assign({}, WA.month); delete WA.month.days; if (Object.keys(dA).length) WA.month.days = dA; } if (Object.keys(WA).length) data.was = WA;
    Object.defineProperty(data, "stood", { value: old.rows.map(function (r: Raw, i: Raw) { return !kinds.month ? i : stay[i] == null ? -1 : stay[i]; }) });      // where each row that stood stands now, -1: gone (step GR1); said to the one act that keeps it, never kept
    // (step DC2) the rows of words of both, each where it stands now (known only where both know theirs); the columns new with this file and those it has not
    ["mixed", "unit"].forEach(function (w: Raw) { if (Object.keys(UN[w]).length) data[w] = UN[w]; else delete data[w]; });
    var fresh: Raw = nw.cols.filter(function (k: Raw) { return old.cols.indexOf(k) < 0; }), missing: Raw = old.cols.filter(function (k: Raw) { return nw.cols.indexOf(k) < 0; });
    if (fresh.length) data.source.fresh = fresh; if (missing.length) data.source.missing = missing;
    data.sums.forEach(function (k: Raw) {
      var x: Raw = fresh.indexOf(k) >= 0 ? [] : (old.words || {})[k], y: Raw = missing.indexOf(k) >= 0 ? [] : (nw.words || {})[k]; if (!x || !y) return;
      (data.words = data.words || {})[k] = x.map(function (i: Raw) { return kinds.month ? stay[i] : i; }).filter(function (i: Raw) { return i != null; }).concat(y.map(function (i: Raw) { return i + n; }));
    });
    var av: Raw = (old.avg || []).concat(nw.avg || []).filter(function (k: Raw, i: Raw, l: Raw) { return l.indexOf(k) === i && data.sums.indexOf(k) >= 0; }); if (av.length) data.avg = av; else delete data.avg;
    if (old.counted) data.counted = 1;      // (step R-Twice) "Count them" stands: the rows it was said of stay, so the word for them does
    return keepGiven(old, tablesAlone(pgNoted(data), old));
  }
  var PG_CARRY: Raw = ["calc", "calcN", "links", "kinds", "filters", "built", "tpl", "names", "checks", "look", "keys", "given", "was", "lost", "waits", "alias", "apart", "knew"];      // was: how a column made a grouping or the month was written as a figure, by its key (step HF4)      // given: how many keys of a kind were given out where the columns alone do not say it (`keysGiven`)
  // A column's key once given is never given to another, whatever goes and comes back (a newer file, an earlier version: the hand check's F146): charts are drawn by it. -> { d, m } the first
  // numbers never given, from the columns that stand and what is kept beside them
  function keysGiven(d: Raw) {
    var g: Raw = d.given || {}, o: Raw = { d: +g.d || 0, m: +g.m || 0 }; (d.cols || []).concat(Object.keys(d.keys || {}), Object.keys(d.names || {})).forEach(function (k: Raw) { var x: Raw = /^([dm])(\d+)$/.exec(k); if (x) o[x[1]] = Math.max(o[x[1]], +x[2] + 1); }); return o;
  }
  function keepGiven(old: Raw, data: Raw) {      // written only where a key was given that no column shows any more
    var a: Raw = keysGiven(old), n: Raw = Object.assign({}, data, { given: null }), b: Raw = keysGiven(n), m: Raw = { d: Math.max(a.d, b.d), m: Math.max(a.m, b.m) }; if (m.d > b.d || m.m > b.m) data.given = m; else delete data.given; return data;
  }      // look: the table's look on its page (step DA4e1), by the columns' keys      // tpl: the template the dashboard is laid out by (piece 8)
  // How a column writes its figures (step IN2, decision 9797), one rule: the reader asks it of every figure column of a file, Column kinds of a column made a figure (step HF4). One currency, or per
  // cents, or a workbook's own number format, on every figure that has a sign is the column's own form; with two signs each cell keeps its own words (`fig` 2), and so does a cell that holds words and no figure
  // (`words`: "n/a" too, an empty cell for what is added up, never for what the sheet shows). `cell(v, k, pd)` once a cell that holds something: `v` as it is given, `k` its sign or its format ("cur USD 2",
  // "pct 1", "num 2 1", "" none), `pd` a per cent's decimals where the workbook's format says them, else null (as typed); `end(half)` -> { form | null, fig, words } (`half`: a column half of per cents)
  function figForm(eu: Raw) {
    var kinds: Raw = {}, most = 0, least = 9, words = false, apart = false;
    return { cell: function (v: Raw, k: Raw, pd: Raw) {
      var p: Raw, dd: Raw; if (typeof v === "string" && !k && !words && clean(v) && (number(v, eu) === null || unitIn(v))) words = true;
      if (!k) return;
      p = k.split(" "); if (p[0] === "pct") { dd = pd === null ? decs(v, eu) : pd; most = Math.max(most, dd); least = Math.min(least, dd); kinds.pct = 1; } else if (p[0] === "num") { most = Math.max(most, +p[1]); apart = apart || p[2] === "1"; kinds.num = 1; } else { most = Math.max(most, isNum(v) ? +p[2] : decs(v, eu)); kinds[p[1]] = 1; }
    }, end: function (half: Raw) {
      var l: Raw = Object.keys(kinds); if (l.length > 1 && kinds.num) { delete kinds.num; l = Object.keys(kinds); } if (half) l = ["pct", ""];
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
  function pgRekind(d: Raw, kinds: Raw) {
    var objs: Raw = pgObjs(d), cols: Raw = [], kd: Raw = {}, labels: Raw = {}, inUse: Raw = {}, rename: Raw = {}, G: Raw = keysGiven(d), nd: Raw = G.d, nm: Raw = G.m, avg: Raw = [], chosen: Raw = {}, words: Raw = {}, forms: Raw = {}, units: Raw = {}, blends: Raw = {}, was: Raw = {}, worn: Raw = {}, theirs: Raw = [], face: Raw = Object.assign({}, faceWays(d)), days: Raw = (d.said || []).slice(), k0: Raw;
    // the one writing of a cell's words, of a figure in its form and of a day (templates/sources.js), and the sheet's own reading of hours and fractions (templates/cells.js); without them (a check of this file alone) a figure is written plainly
    var P: Raw = { sources: ask.sources(), cells: ask.cells(), names: ask.names() }, S: Raw = P && P.sources, says: Raw = S && S.says, figW: Raw = S && S.figWords ? S.figWords : function (v: Raw) { return v == null ? "" : String(v); }, dayW: Raw = S && S.dayWords ? S.dayWords : String;
    var monW = function (m: Raw) { return I_MON3[parseInt(m.slice(5), 10) - 1] + " " + m.slice(0, 4); }, asForm = function (w: Raw, nf: Raw) { var x: Raw = null; try { x = P && P.cells && P.cells.rules && nf && /^(dur|frac|sci)$/.test(nf.k) ? P.cells.rules.tfig({ t: w, nf: nf }) : null; } catch (e) {} return x ? x.v : null; };
    for (k0 in d.kinds || {}) if (has(d.kinds, k0)) chosen[k0] = d.kinds[k0];
    // the record's own sheet (`typed`) is what it shows (step HF4, decision 10056). A figure made a grouping is named by the words the reader reads there (`read`: "1.10", "$10.50" of a list; a workbook's cell by its bare figure, 10.5 and
    // 0.25, as every row it brings later is named); made a figure again, a cell is what its sheet shows (`shows`: "25%", "7:30") and counts as the figure it is (`fig`: 25 for 25%). Where the sheet is not kept beside the record, a workbook's
    // figures made a grouping say so (`was`: `bare`). `put` a word given back is written in the sheet too, so the sheet and what draws on it say the same
    var AT: Raw = null, TN: Raw = null, book: Raw = !!d.source && (!!d.source.whole || !!d.source.sheet || /\.xls[xm]$/i.test(d.source.file || "")), per0 = function (t: Raw, eu: Raw) { t = t.slice(0, -1); return PLAIN.test(t) ? +t : number(t, eu); }, pct1 = function (t: Raw) { return String(+(per0(t, false) / 100).toPrecision(15)); }, typedOf = function (k: Raw, H: Raw) {
      if (!AT) AT = faces(d, kept0(d)); var F: Raw = AT(k), nf: Raw = book && !F && S && S.formOf ? S.formOf(d, k) : null, W: Raw = F ? d.rows.map(function (r: Raw, i: Raw) { return F.word(i); }) : null, eu: Raw = F && !book ? european(W.filter(function (t: Raw) { return !PLAIN.test(t); })) : false, FG: Raw = [], KW: Raw = [], unit: Raw = (d.unit || {})[k], N: Raw = P && P.names, sheet: Raw = !!N && !H.older;      // `sheet`: made a grouping its names are what the sheet shows (step KN1); a column that was named the older way is so again
      return { form: F ? F.wr : null, face: 0, read: function (oi: Raw, v: Raw, w: Raw, kept: Raw) {
        if (sheet && v != null) {
          var n: Raw = null, t0: Raw = F ? W[oi] : ""; if (!F && book && N.sign(w)) n = /%$/.test(w) ? w : N.show(String(v), /:/.test(w) ? { k: "dur" } : nf && nf.k === "cur" ? nf : null) || w; else if (/%$/.test(t0)) n = book && per0(t0, eu) === v ? t0 : null; else if (PLAIN.test(t0)) n = Math.abs(F.figure(oi) - v) <= 1e-9 * Math.max(1, Math.abs(v)) ? F.called(oi) : null;
          if (n !== null && N.sign(n)) { this.face = 1; return n; } }
        if (!F) { if (!book || v == null || (kept && !signIn(w))) return w; if (kept) KW[oi] = w; return /%$/.test(w) ? pct1(w) : kept || nf ? String(v) : w; }
        var t: Raw = W[oi]; if (!t || v == null) return w; if (/%$/.test(t)) return per0(t, eu) !== v ? w : book ? pct1(t) : t; var x: Raw = figure(t, eu, unit ? unitAt(t) : ""); return x !== null && entire(x) === v ? t : w; },
        shows: function (oi: Raw, w: Raw) { if (sheet && !F && H.form && H.form.k === "cur" && /,/.test(w) && N.sign(w)) return figW(N.fig(w), H.form); if (!F) return !H.bare || !PLAIN.test(w) ? w : H.form.k === "pct" ? String(+(number(w, false) * 100).toPrecision(15)) + "%" : /^(cur|dur)$/.test(H.form.k) ? figW(number(w, false), H.form) : w; var t: Raw = W[oi], n: Raw; if (!t) return w; n = F.name(oi); if (n === null || (w !== t && !(sheet && (w === n || w === F.called(oi))) && !(/%$/.test(t) && w === pct1(t)))) return w; FG[oi] = F.figure(oi); return n; },
        word: function (oi: Raw) { return KW[oi] || null; },      // what a cell with no sheet beside it says otherwise than its name ("25%", named 0.25): told beside the name, so called a figure again it is 25
        fig: function (oi: Raw) { var x: Raw = FG[oi]; return x === undefined ? null : x; },
        under: F && F.under,
        put: function (oi: Raw, w: Raw) { var i: Raw = F ? F.line(oi) : -1; if (i < 0 || (F.under && F.under.has(oi)) || d.typed[i][F.c] === w) return; if (!TN) TN = d.typed.slice(); if (TN[i] === d.typed[i]) TN[i] = TN[i].slice(); TN[i][F.c] = w; } };
    };
    var toMonth: Raw = Object.keys(kinds).filter(function (k: Raw) { return kinds[k] === "month" && k !== "month"; })[0];
    d.cols.forEach(function (k: Raw) { inUse[k] = 1; });
    d.cols.forEach(function (k: Raw) {
      var kind0: Raw = pgKind(d, k), now: Raw = kinds[k] || (d.avg && d.avg.indexOf(k) >= 0 ? "avg" : kind0);
      if (k === "month" && toMonth && now === "month") now = "dim";
      var to: Raw = now === "avg" ? "sum" : now;
      if (now !== (d.avg && d.avg.indexOf(k) >= 0 ? "avg" : kind0) || (kinds[k] && has(pgPer(d), k))) { chosen[d.labels[k]] = now; theirs.push(k); }      // from now on it is the person's, and no act on its form touches it (step R-Total-2)
      if (to === "off") return;
      var key: Raw = k;
      if (to !== kind0) { if (to === "month") key = "month"; else do { key = to === "sum" ? "m" + nm++ : "d" + nd++; } while (inUse[key] || has(d.keys || {}, key)); inUse[key] = 1; }
      rename[k] = key; cols.push(key); kd[key] = to; labels[key] = d.labels[k]; if (now === "avg") avg.push(key);
      var H: Raw = (d.was || {})[k] || {}, keep: Raw = {};
      if (to !== "dim" && (H.older || (kind0 === "dim" && (face[k] === 0 || face[k] === 2 || face[k] === 3)))) keep.older = H.older || face[k] || 1; if (to === "dim" && H.older) face[key] = H.older > 1 ? H.older : 0;      // which way its names go stays with it while it is no grouping
      if (to === kind0) { if (has(d.was || {}, k) && (to !== "sum" || d.was[k].words || d.was[k].older)) was[key] = d.was[k]; return; }      // how it was written before stays with it while it is no figure
      if (to !== "dim" && H.words) keep.words = 1;      // words by itself, whatever it is called: the next file is read so too (`ownFig`, `ownDays`)
      if (to !== "sum") ["form", "unit", "worn"].forEach(function (x: Raw) { if (H[x]) keep[x] = H[x]; });
      var at: Raw = d.cols.indexOf(k), tail: Raw = "~" + k, any = false, beside = false, held: Raw = objs.some(function (o: Raw) { return typeof o[tail] === "number"; }), TY: Raw = typedOf(k, H), wrote = function (t: Raw) { return typeof t !== "number" ? null : H.days && has(H.days, String(t)) ? H.days[String(t)] : H.words ? dayW(t) : null; };      // a day as its cell wrote it before it was the month
      if (kind0 === "sum") { var f0: Raw = (d.forms || {})[k], u0: Raw = (d.unit || {})[k], c0: Raw = (((d.look || {}).wear || {})[k] || {}).nf; if (f0) keep.form = f0; if (u0) keep.unit = u0; if (c0) keep.worn = c0; }      // the file's own form, which says what its figures are worth, and apart from it the one a person chose, which only draws them (F334)
      if (to !== "sum" && keep.form && (H.bare || (kind0 === "sum" && book))) keep.bare = 1;
      if (Object.keys(keep).length) was[key] = keep;
      if (to === "dim" && kind0 === "month") {      // its days stay where they stand, after the row's columns; a cell that holds words and no day, or a day that was a word before, is named by its words
        objs.forEach(function (o: Raw, oi: Raw) { var w: Raw = wrote(o[tail]); if (w === null) return; o[tail] = w; TY.put(oi, w); });
        var dayed: Raw = objs.some(function (o: Raw) { return typeof o[tail] === "number"; });
        objs.forEach(function (o: Raw) { var v: Raw = o[k], t: Raw = o[tail]; o[k] = typeof t === "string" ? (named0(text(t)) || "Not given").slice(0, 120) : v ? monW(v) : "Not given"; if (!dayed && typeof t === "string") o[tail] = toldIn(t); any = any || o[tail] != null; });
        if (!any && days.indexOf(k) >= 0) days.splice(days.indexOf(k), 1); return;
      }
      // every cell's own words, as the sheet shows them: read by the reader's rules for the kind chosen, and kept wherever that kind would write them otherwise
      var say: Raw = says ? says(d.look ? Object.assign({}, d, { look: null }) : d, k) : function (v: Raw, r: Raw) { var t: Raw = r[d.cols.length + (d.said || []).indexOf(k)]; return (d.said || []).indexOf(k) >= 0 && t != null ? String(t) : v == null ? "" : kind0 === "dim" ? (d.dims[k][v] === "Not given" ? "" : String(d.dims[k][v])) : String(v); };
      var W: Raw = objs.map(function (o: Raw, oi: Raw) { var w: Raw = wrote(o[tail]), r: Raw = d.rows[oi]; if (w !== null) { o[tail] = w; TY.put(oi, w); return w; } w = say(r[at], r); return kind0 === "sum" ? (to === "dim" ? TY.read(oi, r[at], w, o[tail] != null) : w) : to === "sum" ? TY.shows(oi, w) : w; }), full: Raw;
      if (TY.under && kind0 === "sum" ? to !== "sum" : TY.under && to === "sum") TY.under.forEach(function (o: Raw, oi: Raw) { W[oi] = to === "sum" ? "" : W[o]; });      // called a name, what is written in a merged cell counts for each row it covers; called a figure, once (step FF2)
      full = W.filter(function (w: Raw) { return w !== ""; });
      if (to === "sum") {
        var eu: Raw = european(full), U: Raw = unitsOf(full), FF: Raw = figForm(eu); full.forEach(function (w: Raw) { FF.cell(w, signIn(w), null); });
        var form: Raw = H.form || FF.end(false).form, unit: Raw = U.unit, write = function (v: Raw, f: Raw) { return figW(v, f, form || null); }; if (H.worn) worn[key] = H.worn;
        // two currencies are no sum, whoever calls them a figure: each cell keeps its words and the column says why (step RD1, F286)
        var CC: Raw = coinsOf(full).codes; if (CC.length > 1) { blends[key] = { u: coinSaid(CC), w: W.map(function (w: Raw) { return w === "" ? null : w; }) }; words[key] = []; objs.forEach(function (o: Raw, oi: Raw) { o[k] = null; o[tail] = W[oi] === "" ? null : W[oi]; any = any || o[tail] != null; }); (was[key] = was[key] || {}).words = 1; if (any && days.indexOf(k) < 0) days.push(k); return; }
        words[key] = []; if (form) forms[key] = form; if (unit) units[key] = U.said[0];      // two units in one column: no cell of them is a figure, each keeps its words (step SV1)
        objs.forEach(function (o: Raw, oi: Raw) {
          var w: Raw = W[oi], x: Raw = w === "" ? null : TY.fig(oi); if (x === null && w !== "") x = figure(w, eu, unit); if (x === null && /%\s*$/.test(w)) x = number(w.replace(/%\s*$/, ""), eu); if (x === null && w !== "") x = asForm(w, form && /^(dur|frac|sci)$/.test(form.k) ? form : TY.form);
          if (x === null && w !== "" && text(w) !== null) words[key].push(oi);      // words where a figure was asked for (step DC2): no value, and the column's card says how many
          o[k] = x === null ? null : entire(x); o[tail] = ownFig(w, o[k], TY.form || form, write); any = any || o[tail] != null; beside = beside || (x !== null && o[tail] != null);
        });
        if (!H.form && (beside || !/^(sum|avg)$/.test(colKind(d.labels[k], full, full, false).kind))) (was[key] = was[key] || {}).words = 1;
      } else if (to === "month") {
        var dfk: Raw = dayFirst(full), list: Raw = [], DO: Raw;
        objs.forEach(function (o: Raw, oi: Raw) {
          var w: Raw = W[oi], t: Raw; if (typeof o[tail] === "number") { o[k] = (kind0 === "dim" ? month(o[k], null, dfk) : null) || month(w, null, dfk) || ""; any = true; return; }      // a day the reader kept stays the day
          t = w === "" ? null : ownSlot(w, dfk); if (typeof t === "number") list.push([oi, t, w]);      // a day stays the day (step IN2), and how it was written is remembered for the way back
          o[k] = (w === "" ? null : month(w, null, dfk)) || ""; o[tail] = t; any = any || t != null;
        });
        DO = ownDays(list); Object.keys(DO.rows).forEach(function (oi: Raw) { objs[oi][tail] = W[oi]; }); if (DO.days) (was[key] = was[key] || {}).days = DO.days;      // one day written two ways, or more days than can be kept beside the column: those cells keep their words in the row instead
        if (DO.days || (kind0 === "dim" && !held && !colKind(d.labels[k], full, full, true).dated)) (was[key] = was[key] || {}).words = 1;
      } else {      // a figure made a grouping: named as its cell is written; where its cells are dates, by their months with the day after the row's columns, as the reader has a second date
        var KD: Raw = mayDate(d.labels[k], full) ? colKind(d.labels[k], full, full, false) : { dated: false, df: null };
        objs.forEach(function (o: Raw, oi: Raw) {
          var w: Raw = W[oi], m: Raw = KD.dated && w !== "" ? month(w, null, KD.df) : null, t: Raw = w === "" ? null : m ? slot(w, KD.df) : TY.word(TY.under && TY.under.has(oi) ? TY.under.get(oi) : oi) || toldIn(w);
          if (m && (t == null ? "" : typeof t === "number" ? dayW(t) : t) !== w) { m = null; t = toldIn(w); }      // a date written otherwise than the app writes a day stays the words it is
          o[k] = (m || named0(text(w)) || "Not given").slice(0, 120); o[tail] = t; any = any || t != null;
        });
        if (TY.face) { var l1: Raw = Array.from(new Set(objs.map(function (o: Raw) { return o[k]; }))), t1: Raw = P.names.one(l1, []), of1: Raw = new Map(l1.map(function (t: Raw, i: Raw) { return [t, t1[i]]; })); face[key] = 1; if (l1 = P.names.look(t1)) face["~" + key] = l1; objs.forEach(function (o: Raw) { o[k] = of1.get(o[k]); }); }
      }
      if (any && days.indexOf(k) < 0) days.push(k); if (!any && days.indexOf(k) >= 0) days.splice(days.indexOf(k), 1);
    });
    if (!cols.some(function (k: Raw) { return kd[k] === "dim" || kd[k] === "month"; })) throw Unreadable("A page needs something to group its rows by: keep one grouping or the month.");
    var moved: Raw = objs.map(function (o: Raw) { var x: Raw = {}; Object.keys(rename).forEach(function (k: Raw) { x[rename[k]] = o[k]; }); days.forEach(function (k: Raw) { x["~" + rename[k]] = o["~" + k]; }); return x; });
    var data: Raw = pgPack({ was: d, title: d.title, source: d.source, said: days.map(function (k: Raw) { return rename[k]; }) }, cols, kd, labels, moved);
    PG_CARRY.forEach(function (k: Raw) { if (d[k] != null) data[k] = d[k]; });
    if (Object.keys(was).length) data.was = was; else delete data.was; faceSet(data, face, !!d.face);
    if (Object.keys(worn).length) { var LW: Raw = Object.assign({}, (d.look || {}).wear); Object.keys(worn).forEach(function (k: Raw) { LW[k] = Object.assign({}, LW[k], { nf: worn[k] }); }); data.look = Object.assign({}, d.look, { wear: LW }); }      // the form a person chose comes back with the figures
    if (d.names) { data.names = {}; Object.keys(d.names).forEach(function (k: Raw) { data.names[rename[k] || k] = d.names[k]; }); }      // a rename follows its column to its new key (step DA3h)
    // what is kept by a column's key follows it to its new key (step DC2): the rows of words, the count of cells changed by hand, new and missing columns
    var ws: Raw = Object.assign(pgKeyed(d.words, rename), words); Object.keys(ws).forEach(function (k: Raw) { if (data.sums.indexOf(k) < 0) delete ws[k]; }); if (Object.keys(ws).length) data.words = ws;
    // how a figure is written, its unit and what two units say follow the column too, and a column made a figure says its own (step HF4): the kind of one column never takes the money or the per cent off another
    [["mixed", blends], ["unit", units], ["forms", forms]].forEach(function (q: Raw) { var w: Raw = q[0], mx: Raw = Object.assign(pgKeyed(d[w], rename), q[1]); Object.keys(mx).forEach(function (k: Raw) { if (data.sums.indexOf(k) < 0) delete mx[k]; }); if (Object.keys(mx).length) data[w] = mx; });
    if (d.source && (d.source.fresh || d.source.missing || (d.source.edits && d.source.edits.by))) {
      var sr: Raw = data.source = Object.assign({}, d.source); ["fresh", "missing"].forEach(function (w: Raw) { if (sr[w]) sr[w] = sr[w].map(function (k: Raw) { return rename[k]; }).filter(function (k: Raw) { return k; }); });
      if (sr.edits && sr.edits.by) sr.edits = Object.assign({}, sr.edits, { by: pgKeyed(sr.edits.by, rename) });
    }
    if (d.typed) data.typed = TN || d.typed;
    if (d.reads) data.reads = d.reads;
    Object.keys(rename).forEach(function (k: Raw) { if (rename[k] !== k) (data.keys = Object.assign({}, data.keys))[k] = rename[k]; });      // where a column went, for a formula of another source (step FS2)
    if (d.sheet) data.sheet = d.sheet;                                   // a handmade sheet's formulas and look stay with its figures (step DA4a2)
    if (avg.length) data.avg = avg;
    if (theirs.some(function (k: Raw) { return has(pgPer(d), k); })) { var PR: Raw = Object.assign({}, pgPer(d)); theirs.forEach(function (k: Raw) { delete PR[k]; }); data.look = Object.assign({}, data.look, { per: PR }); if (!Object.keys(PR).length) delete data.look.per; if (!Object.keys(data.look).length) delete data.look; }
    if (Object.keys(chosen).length) data.kinds = chosen; else delete data.kinds;
    return keepGiven(d, data);
  }
  return { pgBare: pgBare, pgFile: pgFile, pgOthers: pgOthers, pgKept: pgKept, figForm: figForm, pgCounted: pgCounted, pgAlign: pgAlign, tablesAlone: tablesAlone, keysGiven: keysGiven, pgWent: pgWent, pgAdd: pgAdd, pgMeet: pgMeet, pgUnread: pgUnread, pgSwapped: pgSwapped, pgTyped: pgTyped, coins2: coins2, coined: coined, pgRekind: pgRekind, pgNoted: pgNoted, pgLookOf: pgLookOf };
}
