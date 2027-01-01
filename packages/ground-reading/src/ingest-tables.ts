// Any table of a file as a page of its own: which lines hold the names, the several tables of one sheet told apart, which lines are rows and which are totals or notes, what
// each column is (a figure, a month, a grouping, a rate), and the record made of it (`anyRead`), with everything said that was not taken as a row.
// One closed function, made once by `fileReader` (`ingest.ts`). The sheet last read (`bestT`) stands beside the rules and is kept from one reading to the next.
import type { fileCells, Loose, Raw } from './ingest-cells.ts';
import type { fileFigures } from './ingest-figures.ts';
import type { ReaderAsk } from './ingest.ts';

export function fileTables(ask: ReaderAsk, cells: ReturnType<typeof fileCells>, figures: ReturnType<typeof fileFigures>, tell: (step: Loose) => void) {
  var bestT: Raw;
  const {
    pgLow, has, text, clean, isNum, factRun, coversIn, coversOf, mergesOf, PLAIN, wears1, I_MON3, Unreadable, saysIn, entire,
  } = cells, {
    SIGNED, month, european, number, unitsOf, dayFirst, figure, dayOf, SHORT, packedDay, padded, coinsOf, coinSaid, P_INT, unitAt, decs, currencyOf,
    ownSlot, slot, signIn, coinWord, sized, figSaid, ownDays, bookOf,
  } = figures;
  function blank(r: Raw[]) { return r.every(function (c) { return c == null || (typeof c === "string" && clean(c) === ""); }); }
  function stem(name: string) { return name.replace(/\.[^.]+$/, ""); }
  // the names of the columns of a kept record that are read so, for the reader of a newer file (`map.bides`); a Save hands the record itself
  // what a source's columns are, by their headings in small letters: "month", "sum", "avg", "days", a second date, or "word", a grouping by its own words with no day among them. A newer file is told it with `bides`, whose last entry it is, so every
  // way a file comes in tells it alike
  function pgStood(d: Loose) { d = ask.pgBare(d); var o: Loose = {}; ((d && d.cols) || []).forEach(function (k: string) { var h = String((d.moved || {})[k] || (d.labels || {})[k] || "").toLowerCase(); if (!h) return; if (k === "month") o[h] = "month"; else if ((d.sums || []).indexOf(k) >= 0) o[h] = (d.avg || []).indexOf(k) >= 0 ? "avg" : "sum"; else o[h] = (d.said || []).indexOf(k) < 0 || (d.told || []).indexOf(k) >= 0 ? "word" : "days"; }); return o; }
  function byFile(A: Raw, w: Raw) { return Object.keys(A || {}).filter(function (o) { return pgLow(A[o]) === w && !has(A, w); })[0] || w; }
  // of the names a source has and those its file gave them, the ones a sheet's tables have more of
  function nearer(L: Raw, now: Raw, file: Raw) { var n = function (l: Raw) { return L.reduce(function (a: Raw, x: Raw) { return Math.max(a, x.names.filter(function (w: Raw) { return l.indexOf(w) >= 0; }).length); }, 0); }; return file && n(file) > n(now) ? file : now; }
  // ---- which table is which: a table is a place on the sheet first, its names second, and one place is never two tables. Everything that has to know it asks here: a Save, a table
  // pressed, a newer file, and what was put aside of a reading.
  //   tablesKnown(d)      what the source knows: { l: [{ id, names: its headings now, file: as its file gave them, spot: [its line of names, first column, last column] in its file, line }], own: the one that is to be counted (pressed, or proved),
  //                       cur: the one that is, held: a person pressed `own` and it is one of `knew` }. `id`: its place in `source.tables`, or -2, -3 ... in `d.knew`, the tables that are not on this sheet: { names, file, spot, own: 1 the one pressed, here: 1 the file is this one alone }
  //   tablesMet(K, L, own)  of a file: for each of the tables `L` ({ names, spot }) the `id` of the one it is, null where it is a new one. The names say it (half of them, those the file gave before those typed since); tables of the
  //                       same headings are told apart by their places: as many as were known are the same ones in their order, whatever was put in over them; are there fewer, the one that is counted comes first, else each takes the nearest
  //   tablesNow(T, R, C)  the tables of a sheet that is saved, each where it stands now: `R`, `C` where a row and a column of the kept sheet went, -1 taken out. `keys` lie by the columns as they stand now, "" one that was put in
  //   tablesHeld(t, od, TB)  at a Save: each of them at its place, whatever is typed there now (`TB` what the reader finds by itself, whose bounds are taken where it finds the same)
  function tablesKnown(d: Loose) {
    var S = (d || {}).source || {}, T = S.tables || {}, out: Loose = { l: [], own: null, cur: T.list && T.at >= 0 ? T.at : null, held: false };
    (T.list || []).forEach(function (x: Raw, i: Raw) { out.l.push({ id: i, names: x.keys, file: x.keys.map(function (w: Raw) { return ask.pgFile(x, w); }), spot: x.spot || (x.box ? [x.box[4], x.box[2], x.box[3]] : null), line: x.line }); }); out.own = out.cur;
    ((d || {}).knew || []).forEach(function (x: Raw, i: Raw) { out.l.push({ id: -2 - i, names: x.names, file: x.file || x.names, spot: x.spot, line: x.line }); if (x.own) { out.own = -2 - i; out.held = true; } if (x.here) out.cur = -2 - i; }); if (out.own === null) out.own = out.cur; return out;
  }
  function tablesMet(K: Raw, L: Raw, own: Raw) {
    var out = L.map(function () { return null; }), free = K.slice(), many = function (l: Raw, n: Raw) { return l.filter(function (w: Raw) { return w && n.indexOf(w) >= 0; }).length; };
    var say = function (k: Raw, x: Raw) { return [k.names, k.file].reduce(function (m, l, f) { var n = many(l, x.names); return !n || n * 2 < Math.min(l.length, x.names.length) ? m : Math.max(m, (n * 2 + f) * 1000 - Math.min(999, l.length + x.names.length - 2 * n)); }, 0); };
    var S = free.map(function (k: Raw) { return L.map(function (x: Raw) { return say(k, x); }); }), first = function (a: Raw, b: Raw) { a = a || [0, 0, 0]; b = b || [0, 0, 0]; return a[2] < b[1] || b[2] < a[1] ? a[1] - b[1] : a[0] - b[0]; }, far = function (a: Raw, b: Raw) { return a && b ? Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) : 1e9; };
    for (;;) {
      var top = 0, has1 = null, l: Raw, g; free.forEach(function (k: Raw, i: Raw) { if (k) S[i].forEach(function (n: Raw, j: Raw) { if (out[j] === null && n > top) { top = n; has1 = i; } }); }); if (has1 === null) break;
      var of = function (i: Raw) { return L.map(function (x: Raw, j: Raw) { return j; }).filter(function (j: Raw) { return out[j] === null && S[i][j] === top; }); }; l = of(has1); g = free.map(function (k: Raw, i: Raw) { return i; }).filter(function (i: Raw) { return free[i] && String(of(i)) === String(l); });
      var put = function (i: Raw, j: Raw) { out[j] = K[i].id; free[i] = null; }, near = function (i: Raw, js: Raw) { return js.slice().sort(function (a: Raw, b: Raw) { return far(K[i].spot, L[a].spot) - far(K[i].spot, L[b].spot); })[0]; };
      if (g.length > l.length) { g.sort(function (a: Raw, b: Raw) { return (K[b].id === own ? 1 : 0) - (K[a].id === own ? 1 : 0) || Math.min.apply(null, l.map(function (j: Raw) { return far(K[a].spot, L[j].spot); })) - Math.min.apply(null, l.map(function (j: Raw) { return far(K[b].spot, L[j].spot); })); }); g = g.slice(0, l.length); }
      if (g.length === l.length) { g.sort(function (a: Raw, b: Raw) { return first(K[a].spot, K[b].spot); }); l.sort(function (a: Raw, b: Raw) { return first(L[a].spot, L[b].spot); }); g.forEach(function (i: Raw, n: Raw) { put(i, l[n]); }); }
      else g.forEach(function (i: Raw) { var j = near(i, l); l.splice(l.indexOf(j), 1); put(i, j); });
    }
    // one table that holds every heading of the one that is counted and those of another beside them (the empty column between was left out) is the counted one's
    if (own !== null && own !== undefined && out.indexOf(own) < 0) K.filter(function (k: Raw) { return k.id === own; }).forEach(function (k: Raw) { L.some(function (x: Raw, j: Raw) { return [k.file, k.names].some(function (l) { var o = K.filter(function (q: Raw) { return q.id === out[j]; })[0]; return o && l.length > 0 && many(l, x.names) === l.length && l.some(function (w: Raw) { return o.names.indexOf(w) < 0 && o.file.indexOf(w) < 0; }) && (out[j] = own) !== null; }); }); }); return out;
  }
  function tablesNow(T: Raw, R: Raw, C: Raw) {
    return !T || !T.list ? T : Object.assign({}, T, { list: T.list.map(function (x: Raw) {
      var b = x.box, h, c, to = [], lo = Infinity, hi = -1, y: Raw; if (!b) return x; h = R(b[4]); for (c = b[2]; c <= b[3]; c++) { var n = C(c); if (n >= 0) { to.push([n, x.keys[c - b[2]]]); lo = Math.min(lo, n); hi = Math.max(hi, n); } } y = Object.assign({}, x, { spot: x.spot || [b[4], b[2], b[3]] }); if (h < 0 || hi < 0) { delete y.box; return y; }
      y.keys = []; for (c = lo; c <= hi; c++) y.keys.push(""); to.forEach(function (q) { y.keys[q[0] - lo] = q[1]; }); var up = R(b[0]), z = b[1]; while (z > b[4] && R(z) < 0) z--; y.box = [up < 0 || up > h ? h : up, Math.max(h, R(z)), lo, hi, h];
      if (x.odd) y.odd = x.odd.map(function (q: Raw) { var r = R(q[0]), k = q[1], c9; if (k.charAt(0) === "^" && k.length > 1) { c9 = C(+k.slice(1) + b[2]); k = c9 < 0 ? k : "^" + (c9 - lo); } return [r < 0 ? q[0] : r, k].concat(q.slice(2)); }); return y;
    }) });
  }
  function tablesHeld(t: Raw, od: Raw, TB: Raw) {
    var T = (od.source || {}).tables, ix: Raw, W = 0, K: Raw, some = function (r: Raw, c: Raw) { return r && c < r.length && text(r[c]) !== null; }; if (!T || !T.list) return TB; if (t.no) { ix = new Map(); t.no.forEach(function (n: Raw, i: Raw) { ix.set(n, i); }); } t.forEach(function (r: Raw) { if (r && r.length > W) W = r.length; });
    K = T.list.map(function (x: Raw, id: Raw) { var b = x.box, h = b ? (ix ? ix.get(b[4]) : b[4]) : undefined, up, c, on = false; if (h === undefined || h >= t.length) return null; for (c = b[2]; c <= b[3] && !on; c++) on = some(t[h], c); up = ix ? ix.get(b[0]) : b[0]; return on ? { id: id, h: h, r0: up === undefined || up > h ? h : up, r1: t.length - 1, c0: b[2], c1: b[3] } : null; }).filter(Boolean);
    var over = function (a: Raw, b: Raw) { return a.c0 <= b.c1 && b.c0 <= a.c1; }, meets = function (a: Raw, b: Raw) { return over(a, b) && a.r0 <= b.r1 && b.r0 <= a.r1; }, row = function (b: Raw) { var l = [], c; for (c = b.c0; c <= b.c1; c++) if (some(t[b.h], c)) l.push(pgLow(text(t[b.h][c]))); return l; };
    K.forEach(function (a: Raw) { K.forEach(function (b: Raw) { if (b !== a && b.h > a.h && over(a, b)) a.r1 = Math.min(a.r1, Math.max(a.h, b.r0 - 1)); }); });
    K = K.filter(function (a: Raw) { if (a.id !== T.at) return true; for (var i = a.h + 1; i <= a.r1; i++) for (var c = a.c0; c <= a.c1; c++) if (some(t[i], c)) return true; return false; });      // (a line of names with nothing under it cannot be counted)
    var kept = (od.apart || []).some(function (e: Raw) { return !e.whole && e.on[0][0] >= 0; }) || T.at >= 0, fresh = TB ? TB.list : [], used: Raw[] = [], all = true, find = function (a: Raw) { return fresh.filter(function (f: Raw) { return f.h === a.h && f.c0 === a.c0 && f.c1 >= a.c1 && !K.some(function (b: Raw) { return b !== a && b.h >= f.r0 && b.h <= f.r1 && b.c0 >= f.c0 && b.c0 <= f.c1; }); })[0]; };
    if (!kept || !K.length) { if (TB) TB.from = fresh.map(function (f: Raw) { var a = K.filter(function (k: Raw) { return k.h === f.h && k.c0 === f.c0; })[0]; return a ? a.id : null; }); return TB; }
    K.forEach(function (a: Raw) { var f = find(a); if (f) { used.push(f); a.f = f; } else all = false; });
    if (all && fresh.length === K.length) { TB.from = fresh.map(function (f: Raw) { return K.filter(function (a: Raw) { return a.f === f; })[0].id; }); return TB; }
    K.forEach(function (a: Raw) {
      if (a.f) return; var z = W - 1, i, on; K.forEach(function (b: Raw) { if (b !== a && b.c0 > a.c1 && b.r0 <= a.r1 && a.r0 <= b.r1) z = Math.min(z, b.c0 - 1); }); for (on = false; z > a.c1 && !on;) { for (i = a.r0; i <= a.r1 && !on; i++) on = some(t[i], z); if (!on) z--; } a.c1 = z;
    });
    var list = K.map(function (a: Raw) { return Object.assign(a.f || { r0: a.r0, r1: a.r1, c0: a.c0, c1: a.c1, h: a.h, names: row(a), n: 1 }, { id9: a.id }); }); fresh.forEach(function (f: Raw) { if (used.indexOf(f) < 0 && !list.some(function (b: Raw) { return meets(b, f); })) list.push(f); });
    if (list.length < 2) return TB; return { sure: all && TB ? TB.sure : true, list: list, from: list.map(function (b: Raw) { var n = b.id9; delete b.id9; return n === undefined ? null : n; }) };
  }
  // (a table whose headings were typed anew is known by the names its file gives as well, `file`, the tables beside it too)
  function tableTold(d: Loose) {
    var S = (d || {}).source || {}, t = S.table, L = (S.tables || {}).list || [], A = (d || {}).alias || {}, x = L[(S.tables || {}).at], f, b; if (!t || !t.names) return t;
    f = t.names.map(function (w: Raw) { return x && x.file && has(x.file, w) ? x.file[w] : byFile(A, w); });
    b = L.filter(function (y: Raw) { return y !== x && y.file; }).map(function (y: Raw) { return y.keys.map(function (w: Raw) { return ask.pgFile(y, w); }); }); if (b.length) t = Object.assign({}, t, { beside: (t.beside || []).concat(b) });
    return f.some(function (w: Raw, i: Raw) { return w !== t.names[i]; }) ? Object.assign({}, t, { file: f }) : t;
  }
  function pgBides(d: Raw, bare: Raw) { var O = bare ? [] : ask.pgOthers(d); return bidesOf(d).concat([{ again: !!((d || {}).source || {}).again, table: tableTold(d), known: tablesKnown(d), stood: pgStood(d), waits: (d || {}).waits, alias: (d || {}).alias, sheet: String(((d || {}).source || {}).sheet || ""), heads: ((d || {}).cols || []).map(function (k: Raw) { return String(((d || {}).labels || {})[k] || ""); }) }].map(function (x: Raw) { return O.length ? Object.assign(x, { others: O, kinds: d.kinds }) : x; })); }      // what a newer file is told of its source, and a kept sheet of the reading that is counted again
  function readOnce(map?: Loose) { return ((map && map.bides) || []).some(function (t: Loose) { return t && t.stood && !t.sheet; }); }      // whether a newer file is met by a source with no table's name: its page was read as one
  // what of a file stays out of the source in hand, for every place that says it: `all` what the job `sheets` gave, `got` the one taken -> [{ k: "note", line, t } | { k: "notes", n, line: the first, t: the first three } | { k: "beside", names } | { k: "table", of ("sheet": it stands on the same sheet), name, rows }]
  function leftOut(all: Raw[], got: Loose) {
    var n = (got && got.notes) || {}, u = n.out && !n.out.counted && n.out.under, l = !u ? [] : u.n > u.lines.length ? [{ k: "notes", n: u.n, line: u.lines[0][0], t: u.lines.map(function (x: Raw[]) { return x[1]; }) }] : u.lines.map(function (x: Raw[]) { return { k: "note", line: x[0], t: x[1] }; }), pg = n.out && !n.out.counted && n.pages, v = (n.inside || []).concat(n.values || []); if (pg) l = (pg.n > pg.lines.length ? [{ k: "notes", n: pg.n, line: pg.lines[0], again: pg.n }] : pg.lines.map(function (x: number) { return { k: "note", line: x, again: pg.n }; })).concat(l); if (v.length) l.push({ k: "beside", names: v });
    (all || []).forEach(function (o) { if (o !== got && o.of && o.data) l.push({ k: "table", of: o.of, name: o.sheet, rows: o.data.rows.length }); });
    if (n.tables && n.tables.at >= 0) n.tables.list.forEach(function (x: Loose, i: number) { if (i !== n.tables.at) l.push({ k: "table", of: "sheet", name: x.names.slice(0, 8).join(", "), rows: x.rows }); }); return l;      // the other tables of its own sheet, which no chart counts
  }
  function bidesOf(d: Loose) { var w = (d && d.was) || {}; return Object.keys(w).filter(function (k) { return w[k] && w[k].words && has(d.labels || {}, k); }).map(function (k) { return pgLow((d.moved || {})[k] || d.labels[k]); }); }
  function signOf(code: string) { for (var i = 0; i < SIGNED.length; i++) if (SIGNED[i][1] === code) return SIGNED[i][0]; return code + " "; }
  function toldIn(v: Raw) { if (typeof v !== "string") return null; var t = clean(v); return t && (t.length > 120 || text(v) === null) ? t : null; }
  function named0(t: string | null) { return t === "Not given" ? t + "\u200b" : t; }      // those very words typed in a cell: a name of their own beside the empty one (filters.TYPED; `clean` takes the mark off again)
  function dayIn(x: number | string | null) { return typeof x === "string" || (x !== null && x !== undefined && (x !== Math.floor(x) || new Date(Date.UTC(1970, 0, 1) + (x - 25569) * 86400000).getUTCDate() !== 1)); }      // says more than its month does
  var NO = ["false", "0", "no", "n", "f", "non", "nein"];
  function flag(v: Raw) {                                                 // a yes/no cell: a line counts unless it says no
    if (v == null) return true;
    if (v === true || v === false) return v;
    if (isNum(v)) return v !== 0;
    return typeof v !== "string" || NO.indexOf(clean(v).toLowerCase()) < 0;
  }
  // ---- the reader's own uploads, kept in this browser only, for this copy of the page: one per kind of file
  // ---- any table as a page of its own. A reader's own file, read in the app only:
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
  var A_KINDS = { month: 1, dim: 1, sum: 1, avg: 1, off: 1, word: 1 };      // word: a grouping by its own words, a day among them the day it is, never its month
  // Months written across the columns (Jan, Feb, Mar... or Jan 2026, 2026-02), as a budget or a P&L is often kept: one row per
  // account, one column per month. By a fixed rule they become one month column and one figure, a row per account and month,
  // so the page counts by month as with any other file. The year of a heading without one is the row's own "Year" column, else
  // the year written in the title lines over the table or in the file's name, else this year (and the notes say so).
  // a heading that is a month -> { own: with its year ("2026-01") | null, mon: without one ("01") | null }, null where it is none
  function monthHead(c: string | number) {
    var t: Raw = text(c), own = null, bare; if (t === null || (typeof c === "number" ? !(c > 20000) : /^[0-9]+$/.test(t))) return null;
    own = month(typeof c === "number" ? c : t, null); if (own === null && typeof c !== "number") bare = month(t, 2000); return own !== null ? { own: own, mon: null } : bare ? { own: null, mon: bare.slice(5) } : null;
  }
  function across(name: string, above: Raw[][], head: Raw[], body: Raw[][], named?: Raw, under?: Raw) {      // `under(a row, a column)`: what a merged cell over that row says in a column of names, else undefined
    var yc = -1, hint: Raw = null, at: Raw[] = [], seen: Loose = {};
    head.forEach(function (c, j) { var t = text(c); if (t !== null && A_YEARCOL.test(t)) yc = j; });
    above.concat([[stem(name)]]).some(function (r) { return r.some(function (c) { var m = /(?:^|[^0-9])((?:19|20)[0-9]{2})(?![0-9])/.exec(text(c) || ""); if (m) { hint = parseInt(m[1], 10); return true; } return false; }); });
    head.forEach(function (c, j) {
      if (j === yc) return;
      var m = monthHead(c); if (!m) return;
      var vals: Raw[] = [], nums = 0; body.forEach(function (r) { var v = j < r.length ? r[j] : null; if (text(v) !== null) vals.push(v); });
      var eu = european(vals); vals.forEach(function (v) { if (number(v, eu) !== null) nums++; });
      if (vals.length && nums / vals.length < 0.9) return;
      var key = m.own || "-" + m.mon; if (seen[key]) return; seen[key] = 1;
      at.push({ j: j, own: m.own, mon: m.mon, eu: eu });
    });
    if (at.length < 3) return null;
    var mine: Loose = {}; at.forEach(function (a) { mine[a.j] = 1; });
    var keep: Raw[] = [], dropped = [], width = head.length; body.forEach(function (r) { width = Math.max(width, r.length); });
    for (var j = 0; j < width; j++) {
      if (mine[j] || j === yc) continue;
      var t = text(head[j]);
      if (t !== null && A_ACROSS.test(t)) { dropped.push(t); continue; }
      keep.push(j);
    }
    var guessed = false, nowY = ask.year();
    var title = above.map(function (r) { return r.map(text).filter(function (x) { return x !== null; }).join(" "); }).filter(function (x) { return x; })[0] || "";
    title = title.replace(/\bFY\s?[0-9]{2,4}\b|\b(19|20)[0-9]{2}\b/gi, "").replace(/\s+/g, " ").replace(/^[\s:,;-]+|[\s:,;-]+$/g, "");
    var label = title && title.length <= 30 && !/[0-9]{3,}/.test(title) ? title : "Value";
    var h2 = keep.map(function (k) { return head[k]; }).concat(["Month", label]), b2: Raw[] = [];
    body.forEach(function (r) {
      var uy: Raw = yc >= 0 && under ? under(r, yc) : undefined, y = yc >= 0 ? number(uy !== undefined ? uy : yc < r.length ? r[yc] : null) : null; if (!(y >= 1900 && y <= 2100)) y = null;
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
  // ---- Which rows are not counted: the lines over the
  // row of names (a title) and the rows that add up the others (a total, a sub-total, a grand total) are listed with their counts
  // and not counted, so figures are not doubled; nothing is left out without being said. With `count` on (the window's switch
  // "Count them") they are rows like any other: a title line first, each total where it stands. Values in, values out.
  //   rowsOut(above, body, count) -> { body, title, total, sub, grand, counted, kept: the title and total rows that are counted }
  // the one question whether a row adds up the rows over it: by a word for a total in one of its cells, or, where its sheet says so of its formulas (`body.adds`:
  // the rows that hold nothing but sums of the rows over them, cells.adds), without one. Asked of a file, a Save, a kept sheet's lines and, a cell at a time (`totalWord`), of a sheet being typed in
  function totalWord(t: string | number) { var x = typeof t === "string" ? text(t) : null; return x !== null && A_TOTAL.test(x); }
  function rowsOut(above: Raw[][], body: Raw, count: boolean) {      // `body.pages`: the names said again and the titles over them (`pagesIn`), no rows either; `body.cov`: which of them stand under a merged cell (`coversOf`): one under "Total" is a total too
    var cov = (body && body.cov) || null, adds = (body && body.adds) || null, pages = (body && body.pages) || null;
    var o: Loose = { body: [], title: 0, total: 0, sub: 0, grand: 0, counted: !!count, kept: [] }, tops = (above || []).filter(function (r) { return r && !blank(r); });
    o.title = tops.length;
    // a group's total row names its group ("North Total"): the rows over it, back to the one that says that name in the same column, are the group's, and those with nothing there
    // take it (`named`: a row -> { column: name }), where months across are turned into a list
    var groupOf = function (r: Raw[], t: string) {
      var g = text(t.replace(/\b(?:sub-?\s?)?total\b:?/i, "")), c = r.findIndex(function (x: Raw) { return text(x) === t; }), i: Raw, l: Raw[] = [], x; if (g === null || c < 0) return;
      for (i = o.body.length - 1; i >= 0 && (x = text(c < o.body[i].length ? o.body[i][c] : null)) === null; i--) l.push(o.body[i]);
      if (i >= 0 && x === g && l.length) l.forEach(function (q) { o.named = o.named || new Map(); var m = o.named.get(q) || {}; m[c] = o.body[i][c]; o.named.set(q, m); });
    };
    if (pages) { o.again = pages.names; o.title += pages.title; }
    (body || []).forEach(function (r: Raw[]) {
      if (pages && pages.rows.has(r)) { if (count) { o.kept.push(r); o.body.push(r); } return; }
      var t = null; r.some(function (c) { var x = text(c); if (typeof c === "string" && x !== null && A_TOTAL.test(x)) { t = x; return true; } return false; }); if (t === null && adds && adds.has(r)) t = "Total"; var cv = t === null && cov && cov.get(r); if (cv) Object.keys(cv).some(function (c) { var x = typeof cv[c][0] === "string" ? text(cv[c][0]) : null; if (x !== null && A_TOTAL.test(x)) { t = x; return true; } return false; });
      if (t !== null) { if (/\bgrand\s*total/i.test(t)) o.grand++; else if (/sub-?\s?total/i.test(t)) o.sub++; else o.total++; if (!count) { groupOf(r, t); return; } o.kept.push(r); }
      o.body.push(r);
    });
    if (count) { o.body = tops.concat(o.body); o.kept = tops.concat(o.kept); }      // `kept`: the rows counted by the switch (they never decide what a column is)
    return o;
  }
  // ---- a list printed page by page: a row under the names that says the whole line of names again, each in its own column and nothing beside them (two names at least; capitals and spaces
  // do not count), is no row where the file itself shows it: one of its names is a word over a column of figures or days, or no word of it is a value of its own column anywhere else ("Anna, Sales" twice in a list with no names is a row
  // twice). Never where the names hold a figure over figures (`figured`), nor, in a list of words, a code over codes (`asRow`): that is a row taken for the names. The lines over it that are the ones over the first names, place by place, go with it.
  // `was`: the line as the file said it again (`source.again`, as `lineAs` has it), so one heading typed anew or a column put in makes no row of the others; `by`: the lines of names of the
  // tables the sheet was found to hold, where the file wrote the same names over each (`namesBy`), so one typed anew in such a line makes no row of it either
  // -> { rows: a Set of such rows, names: how many say the names, title: how many are titles over them } | null: none, and everything is read as if this were not asked
  function sameCells(a: string[], b: string[]) { for (var j = 0, n = Math.max(a.length, b.length); j < n; j++) if (pgLow(text(j < a.length ? a[j] : null)) !== pgLow(text(j < b.length ? b[j] : null))) return false; return true; }
  function saysNames(head: string[], rest: Raw[][], all: Raw) {      // whether a line like the names is no row: `rest` rows of the list, `all` every one of them, where words alone have to say it
    var on: Raw[] = []; head.forEach(function (v, j) { if (text(v) !== null) on.push(j); }); if (!rest.length || figured(head, rest, wideOf(head))) return false; var day = function (v: Raw) { return !figLike(v) && month(v, null) !== null; }, said = function (v: string | number) { return figLike(v) || day(v); };
    if (on.some(function (c) { var n = 0; if (!day(head[c])) return false; rest.forEach(function (r) { var x = c < r.length ? r[c] : null; if (text(x) !== null) n += day(x) ? 1 : -1; }); return n > 0; })) return false;      // a day over days: a row
    return on.some(function (c) { var n = 0; if (said(head[c])) return false; rest.forEach(function (r) { var x = c < r.length ? r[c] : null; if (text(x) !== null) n += said(x) ? 1 : -1; }); return n > 0; })
      || (!asRow([head].concat(rest), 0) && !all.some(function (r: string[]) { return on.some(function (c) { return c < r.length && r[c] != null && pgLow(text(r[c])) === pgLow(text(head[c])); }); }));
  }
  function notedOf(body: Raw[][], pages: Raw, n: number) { if (!pages || !n) return n; for (var i = body.length - 1; i >= 0 && !pages.rows.has(body[i]); i--); return Math.max(0, Math.min(n, body.length - i - 2)); }      // of `n` notes under a list the ones that are: a line right under names said again is a row of that page
  function namesBy(list: Raw, was: Raw, row: Raw) { var l = was ? list.filter(function (x: Raw) { return x && x.file && sameLine(x.file, was); }).map(row).filter(Boolean) : []; return l.length ? new Set(l) : null; }
  function pagesIn(above: Raw[][], head: Raw[], body: Raw[][], was: Raw, by: Raw, wide?: Raw) {      // `wide`: it is not known yet that the names stand here (`pagesOff`), so the lines over it have a say too
    var at: Raw[] = [], rows = new Set(), rest = [], j, i, k, w, v, had, is = false, title = 0, on = 0, W: Raw = null; for (j = head.length - 1, k = -1; j >= 0; j--) if (text(head[j]) !== null) { on++; k = j; } if (on < 2 || totalWord(head[k])) return null; j = k; w = pgLow(text(head[j]));
    for (i = 0; i < body.length; i++) { v = j < body[i].length ? body[i][j] : null; if (v == null) continue; if (v !== had) { had = v; is = pgLow(text(v)) === w; } if (is && sameCells(body[i], head)) { at.push(i); rows.add(body[i]); } }
    // the lines over it that are the ones over the first names, each at its place: never asked what a row says
    var tops = function (fn: Raw) { var on1 = new Set(at); at.forEach(function (i) { for (k = 1; k <= above.length && k <= i && !on1.has(i - k); k++) if (sameCells(body[i - k], above[above.length - k])) fn(body[i - k]); }); }, top = new Set();
    if (at.length) { tops(function (r: string[]) { top.add(r); }); rest = body.filter(function (r) { return !rows.has(r) && !top.has(r); }); if (!(was && sameLine(head, was)) && !saysNames(head, (wide = wide ? above.filter(function (r) { return r.filter(function (v) { return text(v) !== null; }).length > 1; }).concat(rest) : rest).slice(0, 200), wide)) { at = []; rows = new Set(); } }
    if (was && was.names && !sameLine(head, was)) { W = new Set(was.names); body.forEach(function (r, i) { for (var c = 0; c < r.length && (r[c] == null || r[c] === ""); c++); if (c < r.length && !rows.has(r) && (W.has(pgLow(text(r[c])).slice(0, 80)) || (was.months && monthHead(r[c]))) && sameLine(r, was)) { at.push(i); rows.add(r); } }); }
    if (by && by.size) body.forEach(function (r, i) { if (by.has(r) && !rows.has(r)) { at.push(i); rows.add(r); } });
    if (!at.length) return null;
    tops(function (r: Raw) { if (!rows.has(r)) { rows.add(r); title++; } });
    return rows.size < body.length ? { rows: rows, names: at.length, title: title } : null;
  }
  // the rows whose names are looked for (`twoHeads`, `asRow`), each line said again on a later page taken out, with the lines over it: else no column of the list holds one kind of cell. Only the first rows are ever asked for that
  // -> { rows, at: the place of each among `best` } | null; `best.off` which they are, for `asRow`
  function pagesOff(best: Raw) {
    var top = best.slice(0, 400), off = new Set(), c, p; for (c = 0; c < 25 && c < top.length - 1; c++) if (!off.has(top[c]) && (p = pagesIn(top.slice(0, c), top[c], top.slice(c + 1), null, null, true))) p.rows.forEach(function (r) { off.add(r); });
    if (!off.size) return null; var at: Raw[] = []; best.forEach(function (r: Raw[], i: number) { if (!off.has(r)) at.push(i); }); best.off = off; return { rows: at.map(function (i) { return best[i]; }), at: at };
  }
  // ---- a note under the table: lines at the very end with one filled cell, words and no day, are no rows where the file itself says so, and nothing else makes them none: no row is ever lost to a look.
  // It says so by its one plain total, which closes the table; by the one empty line it has, before them; by the word a note begins with ("Note:", "Source:"; `A_NOTE`), where no other row says that or has a name alone; by the star
  // or dagger a heading or a cell over it refers to. A line with a second filled cell is a row, always; a line after a note that says nothing of itself is one, and then so is the note. Asked of a file alone, never of what a person
  // types; a source remembers its notes' words (`source.under`, where its sheet is kept as it stands, notes and all), so a Save finds them again. -> how many of the last rows are notes
  //   o: { lines(rows) -> the line of each in the file, was: the notes a source knows (a Save) }
  var A_NOTE = /^(?:notes?|n\.?b\.?|sources?|remarks?|footnotes?|disclaimer|remarques?|notas?|fuentes?|observaci(?:\u00f3n|ones)|anmerkung(?:en)?|hinweise?|quellen?)\s*:/i, A_STAR = /^([*\u2020\u2021]+)\s*\S/, A_CLOSED = /^(?:grand\s+)?totals?\s*:?$|^(?:sum|overall)\s*:?$/i;
  function note1(r: Raw[]) { return noteIn(r); }
  function noteIn(r: Raw[]) {      // the words of a line that has one filled cell, else null
    var at = -1, i, t: Raw; for (i = 0; i < r.length; i++) if (text(r[i]) !== null) { if (at >= 0) return null; at = i; } if (at < 0 || typeof r[at] !== "string") return null;
    t = clean(r[at]); return figLike(t) || month(t, null) !== null || A_TOTAL.test(t) ? null : t;
  }
  function notesUnder(head: string[], body: Raw[][], o: Loose) {      // o.cov: which rows stand under a merged cell (`coversOf`): such a row says something of its own beside that cell, so it is a row
    var noteIn: Raw = o.cov ? function (r: Raw[]) { var q = o.cov.get(r); return q && Object.keys(q).some(function (c) { return text(q[c][0]) !== null; }) ? null : note1(r); } : note1;
    var from = body.length, n = 0, i, t: Raw, L; if (head.filter(function (c) { return text(c) !== null; }).length < 2) return 0;
    while (from > 1 && noteIn(body[from - 1]) !== null) from--; if (from === body.length) return 0;
    if (o.was) {      // a sheet saved: the notes it had, by their words, or written anew: marked as a note is, or with the first word it had. Any other line is a row, so a name typed there is never lost
      var was = o.was.slice(), low = function (w: string) { return String(w).split(/\s/)[0].toLowerCase(); }; for (i = body.length - 1; i >= from && was.length; i--) { var w = noteIn(body[i]).slice(0, 300); t = was.indexOf(w); if (t < 0) t = was.findIndex(function (x: string) { return A_NOTE.test(w) || low(x) === low(w); }); if (t < 0) break; was.splice(t, 1); n++; } return n;
    }
    var says = function (r: string[], re: RegExp) { return r.some(function (c: string) { return typeof c === "string" && text(c) !== null && re.test(text(c)); }); }, over = body.slice(0, from); if (over.every(function (r) { return says(r, A_TOTAL); })) return 0;      // nothing but totals over them: no table of which they could be the note
    var F: Raw = body[from - 1], at = F.findIndex(function (c: string) { return text(c) !== null; }), closes = from > 1 && typeof F[at] === "string" && A_CLOSED.test(text(F[at])) && F.some(function (c: string, k: number) { return k > at && figAt(F, k); });      // its first cell says Total, and it has a figure
    var begins = head.findIndex(function (c) { return text(c) !== null; }), first = function (r: string[]) { return r.findIndex(function (c: string) { return text(c) !== null; }) <= begins; };      // a line that begins further in is a row whose name is missing: neither a total nor an empty line over it makes it a note
    if (closes && body.slice(from).every(first) && over.filter(function (r) { return says(r, A_TOTAL); }).length === 1) return body.length - from;      // the one total of the table, under a row of it: with one for each group the next group may follow
    L = o.lines([head].concat(body)); var even = from > 1; for (i = 1; i <= from && even; i++) even = L[i] <= L[i - 1] + 1; L = L.slice(1);      // two rows at least, and no empty line between them nor over them: else one before the last says nothing
    var alone = over.some(function (r) { return noteIn(r) !== null; }), named = says(head, A_NOTE) || over.some(function (r) { return says(r, A_NOTE); });
    var star = function (t: string) { var m = A_STAR.exec(t), q: Raw = m && m[1]; return !!m && [head].concat(over).some(function (r) { return r.some(function (c) { var x = typeof c === "string" ? clean(c) : ""; return x.length > q.length && x.slice(-q.length) === q; }); }); };
    for (i = body.length - 1; i >= from; i--) {
      t = noteIn(body[i]); if ((even && L[i] > L[i - 1] + 1 && first(body[i])) || star(t) || (A_NOTE.test(t) && !named && !alone && body.slice(from, i).every(function (r) { return A_NOTE.test(noteIn(r)); }))) n++; else break;
    } return n;
  }
  // What a column is by the fixed rules, from its name and its words alone (`vals` its cells that hold something, `raw` their words): the first column of
  // dates is the month (`first`: none before it is); a column of figures is added up (averaged when it is a share or a rate), unless its name says it
  // names something or its figures are all years; a code is no figure; anything else groups. A rule of its own since: the reader asks it of every
  // column, a sheet's heading of a column that is new there (`ingest.page.kindOf`)
  // Since (docs/reference/ingest.md, "What a column's cells say"): days with words among them are days under any heading (`loose`, `daysAmong`), two currencies are no sum (`money`), and amounts under a heading that
  // says margin or per cent are added up (`rated`). `signs`: a workbook's number formats, a cell each
  function colKind(label: Raw, vals: Raw[], raw: string[], first: boolean, typed?: boolean, signs?: string[] | null) { factRun(vals); try { return colKind0(label, vals, raw, first, typed, signs); } finally { factRun(null); } }      // the column's cells in hand while it is asked what it is
  function colKind0(label: string, vals: Raw[], raw: string[], first: boolean, typed?: boolean, signs?: string[] | null) {
    var eu = european(vals), U = unitsOf(vals), unit = U.unit, nums = 0, years = 0, mons = 0, pcts = 0, given = 0, dfj = dayFirst(vals);
    vals.forEach(function (v) { var x = figure(v, eu, unit); if (x === null && typeof v === "string" && /%\s*$/.test(v) && number(v.replace(/%\s*$/, ""), eu) !== null) { x = number(v.replace(/%\s*$/, ""), eu); pcts++; } if (x !== null) { nums++; if (x === Math.floor(x) && x >= 1900 && x <= 2100) years++; } if (month(v, null, dfj) !== null) { mons++; if (typeof v === "string" && dayOf(v, dfj) !== null) given++; } });
    var share = nums / vals.length, textual = vals.some(function (v) { return typeof v === "string" && figure(v, eu, unit) === null && !/%\s*$/.test(v) && !SHORT.test(clean(v)); });
    var codes = 0; raw.forEach(function (t) { var m = /^([A-Za-z]{1,8})[-_ ]?[0-9]+$/.exec(t); if (m && !A_MONEY.test(m[1])) codes++; });
    // a column called a date where more than half of what is written is a day is dates, whatever words stand among them ("soon"): they keep their place
    var dated = (A_DATE.test(label) && given * 2 > vals.length) || mons / vals.length >= 0.9 && (A_DATE.test(label) || textual || vals.every(packedDay) || vals.some(function (v) { return padded(v) && v.indexOf(".") > 0; }));      // "01.2026" is a month under any heading, "00045123" none
    var loose = !dated && given > 0 && daysAmong(vals, dfj); if (loose) dated = true;
    var C = share >= 0.5 && !dated ? coinsOf(vals, signs) : { n: 0, codes: [] }, money = C.codes.length > 1, per = pcts * 2 > vals.length;
    return { eu: eu, unit: unit, two: U.two || money, money: money, said: money ? coinSaid(C.codes) : U.said, share: share, df: dfj, dated: dated, loose: loose, per: per, kind: dated && first ? "month" : dated ? "dim"      // a second date (Resolved beside Created) is no figure: it groups by its months
      : share >= 0.9 && !money && !vals.some(padded) && !A_NAMING.test(label) && years < nums && codes * 2 < vals.length ? (rated(label, { per: per, typed: typed, money: C.n * 2 > vals.length }) ? "avg" : "sum") : "dim" };
  }
  // days with words among them, whatever the heading: more than half of the cells are whole days, each written so that it can be nothing else (never eight digits, nor 3-4-25, which may be a part), and no other cell
  // holds a digit ("offen"; not 12, not 45.13.2026)
  // The half is counted of the cells that say something: one that only stands for a day not known yet ("tbc", "tbd", "?"; "-" and "n/a" are blanks everywhere) says neither yes nor no
  var LATER = { tbc: 1, tbd: 1, tba: 1, na: 1, "n.a.": 1, "(none)": 1, "?": 1, "??": 1, "--": 1, "tbc.": 1, "\u2013": 1, "\u2014": 1, "...": 1, "\u2026": 1 };
  function later(t: Raw) { return t.length < 7 && has(LATER, t.toLowerCase()); }
  function daysAmong(vals: Raw[], df: boolean | null, few?: boolean) {      // `few`: one day is enough (a column that holds days in its source)
    var n = 0, of = 0; return vals.every(function (v) { var t = typeof v === "string" ? clean(v) : ""; if (later(t)) return true; of++; if (month(v, null, df) === null) return !!t && !/[0-9]/.test(t); if (dayOf(v, df) !== null && !P_INT.test(t) && !/^[0-9]{1,2}-[0-9]{1,2}-[0-9]{2}$/.test(t)) n++; return true; }) && (few ? n > 0 : n * 2 > of);
  }
  // whether a column's words can be dates at all, before the whole rule is asked: no once more of them than `colKind` lets stand among dates are none (half). Each word is looked at once
  function mayDate(label: string, words: Raw[]) {
    var most = words.filter(function (w) { return !later(w); }).length * 0.5, seen = new Map(), no = 0, i, w, is; for (i = 0; i < words.length; i++) { w = words[i]; is = seen.get(w); if (is === undefined) seen.set(w, is = month(w, null, true) !== null || month(w, null, false) !== null); if (!is && !later(w) && ++no > most) return false; } return true;
  }
  // Whether a column is a rate, which is averaged and never added up: the reader's ONE rule of it, asked of a file's column, a calculated one and a table typed on a
  // slide or a dashboard alike. By its name (`A_AVG`; a product, "Price \u00d7 Units", is none), or `of.per`, most of its cells written in per cent. Every per cent is one: neither what its figures come to
  // (five regions that grow by 20 % come to 100) nor a word such as share ("Market share %", "% of target") tells the parts of one whole from a rate; a person says it, by the column's Kind (`map.kinds`).
  // What it is made of comes first:
  //   `of.op`, `of.two`, `of.amount` (a calculated column): a product of two under the app's own words ("Price times Units") is a product; one added-up figure plus or minus another (Margin: Sales less
  //   Cost) an amount, unless its name says per cent
  //   `of.typed` (a table linked to no source, which has no Kind): a per cent, or a name that says a rate itself (`A_RATE`); a typed list of prices or scores has its total, and so has a column called a
  //   share, the one word of it, as such tables always had
  //   `of.money`: most cells carry a sign of money: under a heading whose only word for a rate is margin or per cent the cells say it first, and they are added up. Plain figures say nothing, whatever their size: the
  //   heading decides. A price, a score, an average or a rate of money stays averaged
  var A_SOFT = /margins?|%|percent(?:age)?|\bpct\b/gi;
  var A_PER = /%|percent|\bpct\b/i, A_RATE = /\brate\b|\bratio\b|\baverage\b|\bavg\b|\bmean\b/i;
  function rated(label: string, of: Loose) {
    of = of || {}; label = String(label); if (of.op === "*" && of.two) label = label.replace(/ (times|fois|por) /, " \u00d7 ");
    var per = !!of.per || A_PER.test(label);
    if (/^[+-]$/.test(of.op || "") && of.amount && !per) return false;
    if (of.typed && (/\bshares?\b/i.test(label) || (!per && !A_RATE.test(label)))) return false;
    if (of.money && !of.per && !A_AVG.test(label.replace(A_SOFT, " "))) return false;
    return !!of.per || (A_AVG.test(label) && label.indexOf(" \u00d7 ") < 0);
  }
  // the same of a column of typed cells: its heading and its words; one with nothing in it groups, as the reader has it
  function kindOf(label: string, words: string[], first: boolean, typed?: boolean) { var vals: Raw[] = [], raw: Raw[] = []; (words || []).forEach(function (v) { var t = text(v); if (t !== null) { vals.push(v); raw.push(t); } }); return vals.length ? colKind(text(label) || "", vals, raw, first !== false, typed).kind : "dim"; }
  // `map.kinds`, by a column's name as read: the kind the reader chose for it in the window that shows what was read
  // (month, dim: a grouping, sum: a figure added up, avg: a figure averaged, off: left out). Without it the fixed rules decide.
  // Every column of the file is listed and kept: one empty
  // or the same on every row is a grouping that says so (`note`), a second date a grouping by its months; only the reader sets a
  // column to "Left out". Every grouping starts as a filter (`filter`, chosen "All on"). `map.count`: the switch that counts the
  // title and total rows (rowsOut above).
  // the row of names of a table (its rows that hold something): of the first 25 the first that holds the most
  function namesAt(best: Raw[][]) {
    var top = best.slice(0, 25), full = 0, i; function filled(r: Raw[]) { var n = 0; r.forEach(function (c) { if (text(c) !== null) n++; }); return n; }
    top.forEach(function (r) { full = Math.max(full, filled(r)); }); for (i = 0; i < top.length; i++) if (filled(top[i]) === full) return i; return 0;
  }
  // ---- a row of names with an empty name, and a line one cell too long. `namesAt` is the rule, as it always was. It is
  // left only where the file itself proves it wrong, never for what a word means: a shape alone tells nothing ("Client,,Units" over "Ada,Rome,1" is cell for cell "Price list,,Weight" over
  // "Tea,Blend,100 g"), so where both readings hold the rule stands and the other line is handed over to be asked (10071)
  // whether a cell is a figure as a person reads it: a number, money, a per cent, a figure with its unit; never a day, a code or "3 Main Street"
  function figLike(v: string | number) { if (isNum(v)) return isFinite(v); if (typeof v !== "string") return false; var s = v.replace(/%\s*$/, ""); return (number(s, false) !== null || number(s, true) !== null) && unitAt(s) !== "?"; }
  function wordAt(r: Raw[], c: number) { return c < r.length && text(r[c]) !== null && !figLike(r[c]); }
  function figAt(r: Raw[], c: number) { return c < r.length && text(r[c]) !== null && figLike(r[c]); }
  function wideOf(r: Raw) { for (var c = r.length; c > 0; c--) if (text(r[c - 1]) !== null) return c; return 0; }
  function spaced(r: Raw[]) { var l: Raw[] = []; r.forEach(function (v, c) { if (typeof v === "string" && /^[ \t]+[^ \t]/.test(v)) l.push(c); }); return l; }      // the cells that begin with a space, as the second half of "Miller, Ann" does
  // a line one cell longer than the names (`W`) whose separator stood in a cell without quotes ("Miller, Ann,Bonn,5"): the two cells read as one, where one join alone can be meant, the one whose second half
  // begins with a space. Never a word that stands by itself where a figure belongs ("A2,pending,35,"). -> the row with the two as one, null where nothing is sure
  function joinedRow(r: Raw[], W: number, sep: string) {
    var l = sep && wideOf(r) === W + 1 ? spaced(r) : [], c = l[0]; if (l.length !== 1 || !c || text(r[c - 1]) === null) return null;
    return r.slice(0, c - 1).concat([r[c - 1] + sep + r[c]], r.slice(c + 1));
  }
  // the columns among the first W that hold figures: more figures than words in the first 200 rows, a line one cell too long counted with its two cells as one, a longer one not at all (`words`: those that hold more words)
  function figCols(rows: Raw, W: number, sep: string, words?: boolean) {
    var n = new Array(W).fill(0), out: Raw[] = []; rows.slice(0, 200).forEach(function (r: Raw[]) { r = joinedRow(r, W, sep) || r; if (wideOf(r) <= W) for (var c = 0; c < W; c++) n[c] += figAt(r, c) ? 1 : wordAt(r, c) ? -1 : 0; });
    n.forEach(function (v, c) { if (words ? v < 0 : v > 0) out.push(c); }); return out;
  }
  // the rows with each line one cell too long read so, where fewer of its cells stand where they do not belong then, a word under the figures or a figure under the words (`under`: the rows that say what the columns hold)
  function mended(rows: Raw[][], W: number, sep: string, under: Raw[][]) {
    var figs = figCols(under, W, sep), texts = figCols(under, W, sep, true), n = function (l: number[], at: Raw, r: string[]) { return l.filter(function (c: number) { return at(r, c); }).length; };
    return !sep || !figs.length ? rows : rows.map(function (r) {
      var j = joinedRow(r, W, sep); return j && n(figs, wordAt, j) + n(texts, figAt, j) < n(figs, wordAt, r) + n(texts, figAt, r) + (figAt(r, W) ? 1 : 0) ? j : r;
    });
  }
  // whether a row holds a figure where the rows under it hold figures; a year over figures that are none is a name ("2025" over 12, 7, 30)
  function aYear(v: string | number) { return /^\s*(?:19|20)\d\d(?!\d)/.test(String(v)); }
  function figured(r: Raw[], under: Raw, W: number) {
    return figCols(under, W, "").some(function (c) { return figAt(r, c) && !(aYear(r[c]) && under.some(function (q: Raw[]) { return figAt(q, c) && !aYear(q[c]); })); });
  }
  // -> { at: the row the names are read from, others: the rows they may stand in as well (none: no question; one, seldom two or three), was: the row by the rule, rows: the first rows with a line too long read as it was meant, where that was sure }
  function twoHeads(best: Raw[][], sep: string) {
    var x: Raw = headsOver(best, sep), rows; if (x.others.length) return x;
    rows = x.rows || mended(best.slice(0, x.at + 201), wideOf(best[x.at]), spaced(best[x.at]).length ? "" : sep, best.slice(x.at + 1, x.at + 201));
    x.others = headsUnder(rows, x.at, rows.some(function (r: Raw[], i: number) { return i > x.at && r !== best[i]; }) ? best : null); return x;
  }
  // a title as wide as the names is the fullest row before them ("Period,March,draft" over "Kind,Land,Pieces"): the row under it may be the names too where it has a word over every column of figures, none of them a value further
  // down, and no more than one name missing (of several such rows the last); and, where a line under it was mended (`moved`: the file's own rows), the first under it and the next one, where they hold figures and were not mended themselves. Never a plain list: its first row has figures there
  function headsUnder(rows: Raw, at: number, moved: Raw) {
    var l: Raw[] = [], z = at, filled = function (r: Raw[]) { return r.filter(function (v: Raw) { return text(v) !== null; }).length; }, full = filled(rows[at]), figs: Raw, may = function (c: number) { var r = rows[c]; if (c + 1 >= rows.length || (moved && spaced(r).length) || filled(r) < 2 || filled(r) + 1 < full) return false; figs = figCols(rows.slice(c + 1), Math.max(wideOf(rows[at]), wideOf(r)), ""); return figs.length > 0; };
    var says = function (i: number) { return may(i) && figs.every(function (c: number) { return wordAt(rows[i], c) && !rows.slice(i + 1).some(function (r: string[]) { return c < r.length && text(r[c]) === text(rows[i][c]); }); }); }, i;
    while (z < at + 4 && says(z + 1)) z++; if (z > at) l.push(z); if (moved) for (i = z + 1; i < 25 && i < rows.length; i++) if (says(i)) z = i;
    if (z > at && l.indexOf(z) < 0) l.push(z); if (moved) [at + 1, z + 1].forEach(function (i) { if (l.indexOf(i) < 0 && rows[i] === moved[i] && may(i) && figs.some(function (c: number) { return figAt(rows[i], c); })) l.push(i); });
    return l.slice(0, 3);
  }
  function headsOver(best: Raw[][], sep: string) {
    var was = namesAt(best), at = was, rows = best.slice(0, was + 201), one: Loose = { at: was, others: [], was: was }, k = -1, i; if (!was) return one;
    var filled = function (r: Raw[]) { return r.filter(function (v: string | number | null) { return text(v) !== null; }).length; }, slim = function (l: Raw[][], W: number) { return l.filter(function (r: Raw[]) { return wideOf(r) <= W; }).length; };
    // how far a row goes: in a delimited file its own separators say it; a sheet's or a table's row ends at its last filled cell, so there it goes as far as the table
    var all = 0, goes = function (r: Raw[]) { return sep ? r.length : all; }; rows.forEach(function (r) { all = Math.max(all, wideOf(r)); });
    // the fullest row is a line one cell too long, and the rows under it are only as wide as the lines before: it is no row of names; the rule is asked again of the rows as they were meant
    var under = rows.slice(was + 1), W = wideOf(rows[was]) - 1, J = joinedRow(rows[was], W, sep), out = false;
    if (J && !spaced(rows[0]).length && (!under.length || slim(under, W))) {
      var m = mended(rows, W, sep, under.length ? under : [J]); if (m[was] !== rows[was] && slim(m.slice(0, 25), W) === Math.min(25, m.length) && (!under.length || slim(m.slice(was + 1), W) * 2 > under.length)) { rows = m; one.rows = m; at = namesAt(rows); out = at === was; under = rows.slice(at + 1); }      // (another line too long that nothing can join: it stays as it was)
    }
    var H = rows[at], full = filled(H), wide = wideOf(H), some = H.some(figLike), end = { at: out ? was : at, others: [], was: was, rows: one.rows }, K: Raw, figs: Raw, texts: Raw, h: Raw, between: Raw, long = !!joinedRow(H, wide - 1, sep);
    var bare = function (r: Raw[]) { return !r.some(function (v: string | null) { return /:\s*$/.test(String(v == null ? "" : v)); }); };
    var may = function (r: Raw[]) { var n = filled(r); return !joinedRow(r, wideOf(r) - 1, sep) && (n > 1 && n * 2 >= full && bare(r)) || (n === 1 && full === 2 && goes(r) > 1 && some); };
    // names of which two or more are missing: the row holds words in its first cells and nothing after them, and goes as far as the table ("Town,," over "Oslo,A,1"; five names over a list with a block of its own
    // beside it). Asked wherever the rule's row holds figures over figures, unless those are years over figures that are none; where it holds none, only where a word of it is a value further down
    var leads = function (r: Raw[]) { var n = filled(r); return n > 0 && wideOf(r) === n && !r.some(figLike) && bare(r) && !joinedRow(r, wideOf(r) - 1, sep); };
    var years = some && !figured(H, under, wide), few = false;
    var fits = function (r: Raw[]) { return !figs.some(function (c: number) { return wordAt(r, c); }); }, set = function (i: number) { K = rows[i]; W = wideOf(K); var q: Raw = [under.length ? under : rows.slice(i + 1, at + 1), long && W < wide ? W : Math.max(W, wide), long ? sep : ""]; figs = figCols(q[0], q[1], q[2]); texts = figCols(q[0], q[1], q[2], true); };
    // does the reading by row i hold? No row of it has a word where the figures stand or a figure where the words do, and the row by the rule is a row of it: as wide, or a column more that has no name, or a line one cell too long
    var holds = function (i: number) { set(i); h = (long && joinedRow(H, W, sep)) || H; between = rows.slice(i + 1, at).map(function (r) { return (long && joinedRow(r, W, sep)) || r; }); return between.every(fits) && !between.some(function (r: Raw[]) { return texts.some(function (c: number) { return figAt(r, c); }); }) && wideOf(h) <= (few ? goes(K) : W + 1) && (fits(h) || (some && wide === W + 1 && slim(under, W) * 2 > under.length)); };
    var same = function (a: string | boolean, b: string) { return clean(String(a)).toLowerCase() === clean(String(b)).toLowerCase(); }, words: Raw;
    // a word of the rule's row is a value of its own column, among others, in a row that is not the names said again
    var again = function () { words = h.map(function (v: string | number | null, c: number) { return c; }).filter(function (c: number) { return wordAt(h, c); });
      return (words.length > 1 && words.some(function (c: number) { return under.some(function (r) { return wordAt(r, c) && !same(r[c], h[c]); }) && under.some(function (r) { return wordAt(r, c) && same(r[c], h[c]) && words.some(function (x: number) { return !wordAt(r, x) || !same(r[x], h[x]); }); }); })); };
    // three names or more, each figure of theirs named, and beside them a block of its own that no row of names covers: it begins with a word after them, or a column with nothing in it parts the two, and it ends before the list does
    var apart = function () {
      var c = W, l, past = 0, out1 = function (r: Raw[]) { return wideOf(r) > W; }; if (W < 3 || wide < W + 2 || !figs.some(function (x: number) { return x < W; })) return false; while (c < wide && text(H[c]) === null) c++;
      if (c === W && !wordAt(H, c)) return false; l = under.map(out1); past = l.indexOf(false); return past >= 0 && l.indexOf(true, past) < 0;
    };
    // of the rows over it whose reading holds, the one with the fewest names missing; of two alike the one that goes as far as the table, then the one with a word over a column of figures; else the first
    // (where the rule leaves no row under the names, a row with a figure among the words is a row of the list, and one the last row is longer than says that this is a line too long, which nothing joins: the file stays refused)
    var none = !under.length, all1 = []; for (i = 0; i < at; i++) if (may(rows[i]) && holds(i) && !(none && (goes(K) < goes(H) || texts.some(function (c: number) { return figAt(K, c); })))) all1.push([filled(K) * 4 + (goes(K) >= wideOf(h) ? 2 : 0) + (figs.some(function (c: number) { return wordAt(K, c); }) ? 1 : 0), i]);
    all1.sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; }); if (all1.length) k = all1[0][1];
    // none of them, or one that leaves a figure without a name: bare names may stand over it. Of several the one with the most names, of two alike the nearest to the table; but one that has every word of the list and
    // lacks only its figures ("Oslo,A," under "Town,,") is a row of it, where another stands over it. Asked with what was asked before;
    // read by it only where the file proves the rule's row a row of the list, else the rule's row stands
    if (k >= 0) holds(k); if ((k < 0 || (some && figs.some(function (c: number) { return !wordAt(K, c); }))) && !long && !out && !none) {
      few = true; var all2 = [], row1 = function (i: number) { return texts.length > 1 && texts.every(function (c: number) { return wordAt(rows[i], c); }) ? 1 : 0; }; for (i = (k < 0 ? at : k) - 1; i >= 0; i--) if (leads(rows[i]) && holds(i) && ((some && !years) || again())) all2.push([row1(i), -filled(rows[i]), all2.length, i]);
      all2.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1] || a[2] - b[2]; });
      if (all2.length) {
        var k2 = all2[0][3], sure: Raw; holds(k2); sure = between.every(function (r: Raw[]) { return text(r[0]) !== null || (texts.some(function (c: number) { return wordAt(r, c); }) && figs.some(function (c: Raw) { return figAt(r, c); })); }) && (again() || apart());
        return { at: sure ? k2 : at, others: [at].concat(all2.map(function (x) { return x[3]; }), all1.map(function (x) { return x[1]; })).filter(function (n, x, l) { return n !== (sure ? k2 : at) && l.indexOf(n) === x; }).slice(0, 3), was: was, rows: one.rows, few: 1 };
      }
      few = false;
    }
    if (k < 0) return end; holds(k);
    // the file proves the rule's row to be no row of names: it is that row of a list, as wide as the names, and
    var proved = again(), whole = words.length > 1 && under.some(function (r) { return words.every(function (c: number) { return wordAt(r, c); }) && figs.every(function (c: number) { return figAt(r, c); }); }), named = figs.length > 0 && figs.every(function (c: number) { return wordAt(K, c); });
    // by the rule there is no row under the names at all, and the file would be refused: it is read by that row, and a row over it and the first under it, which may be the names as well, are asked
    if (!out && none) return some || between.length ? { at: k, others: all1.map(function (x) { return x[1]; }).filter(function (n) { return n < k || n === k + 1; }).slice(0, 2), was: was, rows: one.rows } : end;
    if (!out && fits(h) && wideOf(h) <= W) out =
      // rows of the same table stand over it, under a row that names each of its figures: figures where the figures stand, or every word in its place and only the figures left empty, where a whole row of the table stands under it (`whole`);
      (some && named && slim(under, W) > 0 && between.some(function (r: string[]) { return figs.some(function (c: number) { return figAt(r, c); }) || (whole && words.every(function (c: number) { return wordAt(r, c); })); }))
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
  // which lines of a sheet's words are rows: `rows` the lines that hold something, the
  // names among them -> { at: the line of each row in its order, tot: the lines that add up those over them, across: whether they are turned (months across the columns), so a line is no row of the record }
  // the rows a Save found to add up by their formulas alone, by their places among its lines (`source.adds`), laid on a list of rows for `rowsOut`
  function addsOf(body: Raw, rows: Raw, l: Raw) { if (Array.isArray(l) && l.length) body.adds = new Set(l.map(function (i) { return rows[i]; })); }
  function linesOf(name: string, rows: Raw[][], count: boolean, head: Raw, of1: Raw): Raw {      // `of1`: the source the rows are of, which knows how many notes stand under its table
    var tb1 = of1 && of1.source && of1.source.table; if (tb1 && tb1.c && tb1.r && tb1.r[1] < rows.length) {      // of several tables on the sheet the one the source is read by
      var C1 = cutTo(rows, { r0: tb1.r[0], r1: tb1.r[1], c0: tb1.c[0], c1: tb1.c[1] }), keep: Raw[] = [], R1: Raw[] = [], s1 = of1.sheet || {}, L1; C1.forEach(function (r: Raw, i: Raw) { if (r.length && !blank(r)) { keep.push(i); R1.push(r); } });
      L1 = linesOf(name, R1, count, keep.indexOf(head) >= 0 ? keep.indexOf(head) : undefined, { typed: R1, source: { under: of1.source.under, again: of1.source.again, rows: of1.source.rows, adds: of1.typed === rows ? (of1.source.adds || []).map(function (i: Raw) { return keep.indexOf(i); }).filter(function (i: Raw) { return i >= 0; }) : null }, sheet: { mg: s1.mg, at: keep.map(function (i) { return s1.at ? s1.at[i] : i; }) } }); return { at: L1.at.map(function (i: Raw) { return keep[i]; }), across: L1.across, tot: null };      // (`tot` null: which rows of the other tables hold a word for a total is not asked here)
    }
    var hi = headIn(rows, head), body: Raw = rows.slice(hi + 1), un = !count && of1 && of1.source && of1.source.under, k1 = (of1 && of1.sheet) || {}, cov = k1.mg && k1.mg.length ? coversIn(rows, hi, coversOf(Object.assign(rows.slice(), { no: k1.at || null, mg: k1.mg }))) : null, pages: Raw = body.length ? pagesIn(rows.slice(0, hi), rows[hi], body, of1 && of1.source && of1.source.again, of1 && of1.typed === rows && of1.source && of1.source.again && of1.source.tables ? namesBy((of1.source.tables.list || []).map(function (x: Raw) { return x.box && x.keys && { file: x.keys.map(function (w: Raw) { return ask.pgFile(x, w); }), h: x.box[4] }; }), of1.source.again, function (x: Raw) { return rows[k1.at ? k1.at.indexOf(x.h) : x.h]; }) : null) : null, own = pages ? body.filter(function (r: Raw) { return !pages.rows.has(r); }) : body, cut = un && body.length ? notedOf(body, pages, notesUnder(rows[hi], own, { was: un, cov: cov })) : 0; if (cut) { own = own.slice(own.length - cut); body = body.filter(function (r: string[]) { return own.indexOf(r) < 0; }); }
    if (cov) body.cov = cov; if (of1 && of1.typed === rows) addsOf(body, rows, of1.source && of1.source.adds);      // (its own kept lines alone: of a sheet being typed in the sheet knows them itself)
    if (pages) body.pages = pages; var ro = rowsOut(rows.slice(0, hi), body, !!count), was0 = pages && !count && of1 && of1.typed === rows && of1.source && of1.source.rows, of = new Map(); if (was0 > ro.body.length) { delete body.pages; was0 = rowsOut(rows.slice(0, hi), body, false); if (was0.body.length === of1.source.rows) ro = was0; }      // (a source kept before whose record counts the lines that say its names again: it stands as it was until its next Save or file)
    rows.forEach(function (r, i) { of.set(r, i); });
    return { at: ro.body.map(function (r: string[]) { return of.get(r); }), tot: ro.body.length < body.length ? (function (S) { return body.filter(function (r: Raw) { return !S.has(r); }).map(function (r: Raw) { return of.get(r); }); })(new Set(ro.body)) : [], across: !!across(name, rows.slice(0, hi), rows[hi], ro.body) };
  }
  // the row of names as it is told, else as it is found
  // a line of names as it is kept with a source, so that the same line is known again in a newer file: its words, those left empty left out, and three months or more across it as one
  // mark, for the next file has a month more -> { names, months: 1 | 0 }; `sameLine`: whether a row is that line, whatever the order of its columns
  function lineAs(r: Raw[]) {
    var l: Raw[] = [], w: Raw[] = [], m: Loose = {}; r.forEach(function (c) { var t = text(c), q = t === null ? null : monthHead(c); if (t === null) return; t = pgLow(t).slice(0, 80); l.push(t); if (q) m[q.own || q.mon] = 1; else w.push(t); });
    var on = Object.keys(m).length > 2; return { names: (on ? w : l).slice(0, 400), months: on ? 1 : 0 };
  }
  function sameLine(r: Raw[], line: Loose) { var a = lineAs(r), b = line && Array.isArray(line.names) ? line.names : []; return a.names.length + a.months > 0 && a.months === (line.months ? 1 : 0) && a.names.slice().sort().join("\n") === b.slice().sort().join("\n"); }
  // `lineAs` as a source keeps it: `by` stands where it was asked about and has a row over it, or names a table two or more of whose names are missing (`few`); such a line without it, met where the reader asks
  // now, was taken in silence and chosen by nobody, so the file is asked
  function lineKept(r: Raw[], by: boolean) { var l: Raw = lineAs(r); if (by) l.by = 1; return l; }
  // the columns' names as they are read off a row: one left empty by its place, one that stands twice with a number. `left`: the columns that are none of the table
  function labelsOf(r: Raw[], W: number, left?: Raw) {
    var used: Loose = {}, out = [], j, n, t, b; for (j = 0; j < W; j++) { out.push(null); if (left && left.indexOf(j) >= 0) continue; b = t = (text(r[j]) || "Column " + (j + 1)).replace(/\s+/g, " ").slice(0, 60); n = 1; while (used[t.toLowerCase()]) t = b + " " + (++n); used[t.toLowerCase()] = 1; out[j] = t; } return out;
  }
  // a source whose names were a row of the list meets a file read by its names: that row, found in the file by all it says, says which column is which; where it is gone or changed,
  // the places do, if the file is as wide and each name that is a figure stood over figures, which no figure names here
  // -> [[the name the source has in small letters, the name in this file, the name as the source writes it]], null where nothing says so. `heads`: the source's names
  function turnedOf(rows: Raw, hi: number, W: number, heads: string[]) {
    var now = labelsOf(rows[hi], W), low = now.map(pgLow), H = heads.map(pgLow), word: Raw, i, l: Raw, of; if (!H.length || H.every(function (t) { return low.indexOf(t) >= 0; })) return null;
    of = function (r: Raw[]) { l = labelsOf(r, W).map(pgLow); return H.every(function (t) { return l.indexOf(t) >= 0; }); }; word = heads.filter(function (t) { return !figLike(t); }).map(pgLow)[0];
    for (i = 0; i < rows.length; i++) if (i !== hi && (word === undefined || rows[i].some(function (c: string | number) { return typeof c === "string" && c.length < 200 && pgLow(c) === word; })) && of(rows[i])) return H.map(function (t, i) { return [t, now[l.indexOf(t)], heads[i]]; });
    var fig = heads.map(function (t) { return figLike(t) || figLike(t.replace(/ \d+$/, "")); });      // ("45 2": the second of two columns named 45)
    if (H.length !== W || fig.indexOf(true) < 0) return null; l = figCols(rows.slice(hi + 1), W, "");
    return fig.every(function (f, c) { return f === (l.indexOf(c) >= 0) && !(f && figAt(rows[hi], c)); }) ? H.map(function (t, c) { return [t, now[c], heads[c]]; }) : null;
  }
  // whether the row the source's names were read from, in silence, is a row of the list by the way one of its cells is written, though no word of it comes again: a day over a column of days, or a code written as
  // every code under it ("P-001" over "P-002"; one letter alone over single letters; a total and a note under the table are no rows of it). No name is written so. Words and plain figures say nothing: "Client,30,60,90" under a title is cell for cell "Oslo,5,6,9" under "Town"
  function asRow(rows: Raw, hi: number) {
    var code = function (v: string | number) {
      var t = typeof v === "string" ? clean(v) : ""; if (!t || t.length > 40 || figLike(t)) return "";
      return /^[^\W\d_]$/.test(t) ? "a" : /\d/.test(t) && /[A-Za-z]/.test(t) && !/\s/.test(t) ? t.replace(/[0-9]+/g, "9").replace(/[a-z]/g, "a").replace(/[A-Z]/g, "A") : "";
    };
    var under = rows.slice(hi + 1, hi + 201).filter(function (r: Raw[]) { return !(rows.off && rows.off.has(r)) && !r.some(totalWord) && r.filter(function (x: string | number | null) { return text(x) !== null; }).length > 1; }), day = function (v: string | number) { return typeof v === "string" && !figLike(v) && dayOf(v, true) !== null; };
    return rows[hi].some(function (v: string | number, c: number) { var is: Raw = day(v) ? day : code(v) ? function (x: string) { return code(x) === code(v); } : null, l = is ? under.map(function (r: Raw[]) { return c < r.length ? r[c] : null; }).filter(function (x: string) { return text(x) !== null; }) : []; return l.length > 1 && l.every(is); });
  }
  // ---- several tables on one sheet. `tablesIn(t)` -> { sure, list: [{ r0, r1, c0, c1: a table's box, by its
  // place in `t`, h: its row of names, names: their words, n: how many cells hold something }] } | null: one table. Side by side a column with nothing in it parts them, one under the other a row with nothing in it; that alone tells
  // nothing (a list with an empty column in its middle is one list), so each has a row of names of its own, every column named by a word, over figures, and the file proves them two (`sure`, 10200):
  //   side by side: the names of the one stand lower than the other's, and every line of it down to them stands beside a row of the other with a figure of its own; or the one at the right ends with a Total that adds up its own figures, beside a row
  //   of the one at the left, which goes on below; or tables under each other stand beside one that stood over the empty row and goes on
  //   one under the other: words stand under figures or figures under words in a column of both, and the lower one's figures under no figures (or one of them under nothing at all); or nothing at all
  //   stands over its columns
  // Each of them is only what no single list looks like: a Total at the left is the whole list's, whatever stands beside it, a next section may begin with words, in a later column, or turn a column, and a list printed by pages says its names again, one of them otherwise
  // Nor are a few facts over a list one ("Department, North / Cost centre, 4100"), whose names stand in one line with those of its other columns
  // Where nothing proves it (two side by side with their names in one row, of one length or not: cell for cell one list in two groups of columns, the last ones not filled yet; a title and names under a list: cell for cell a section and its first row, "Cid, pending") the sheet is read as one, as ever, and the tables are handed over to be chosen (`sure` false, 10201).
  // cells.tables finds the tables of a sheet in hand for a formula by every empty column and row, which here would cut a list in two; and it reads the sheet's own model, which the reading worker has not
  function tablesIn(t: Raw) {
    var n = t.length, PL = t.no || null, gi = 0, W = 0; if (!PL && t.gap && t.gap.length) PL = t.map(function (r: string[], i: number) { while (gi < t.gap.length && t.gap[gi] <= i) gi++; return i + gi; });
    var place = function (i: number) { return PL ? PL[i] : i; }, some = function (v: string | number) { return v != null && v !== "" && (typeof v !== "string" || /\S/.test(v)); }, name1 = function (v: string) { return text(v) !== null && (!figLike(v) || aYear(v)); }, low = function (v: string) { return pgLow(text(v)); };
    var count = function (r: string[], b: Loose) { var k = 0; for (var c = b.c0; r && c <= b.c1 && c < r.length; c++) if (some(r[c])) k++; return k; }, total = function (r: Raw[], b: Loose) { for (var c = b.c0; r && c <= b.c1 && c < r.length; c++) if (typeof r[c] === "string" && A_TOTAL.test(text(r[c]) || "")) return true; return false; };
    // the runs of columns of a box that hold something, and its rows that do
    // (a sheet is gone through for a proof and once more for what may be offered, whole and by its groups of columns: what a piece of it said is kept, so a sheet of many sections is not read over and over; nothing changes what these give)
    var once = function (fn: Raw) { var had = new Map(); return function (b: Loose) { var a = b.r0 * 67108864 + b.r1, c = b.c0 * 16384 + b.c1, m = had.get(a), x; if (!m) had.set(a, m = new Map()); x = m.get(c); if (x === undefined) m.set(c, x = fn(b)); return x; }; };
    var runs = once(function (b: Loose) {
      var left = [], on = [], out: Raw[] = [], i, k, r; for (k = b.c0; k <= b.c1; k++) left.push(k);
      for (i = b.r0; i <= b.r1 && left.length; i++) { r = t[i]; if (r) for (k = left.length - 1; k >= 0; k--) if (left[k] < r.length && some(r[left[k]])) on.push(left.splice(k, 1)[0]); }
      on.sort(function (x, y) { return x - y; }).forEach(function (c) { var g = out[out.length - 1]; if (g && g.c1 === c - 1) g.c1 = c; else out.push({ r0: b.r0, r1: b.r1, c0: c, c1: c }); }); return out;
    });
    var lines = function (b: Loose) { var l = []; for (var i = b.r0; i <= b.r1; i++) { var r = t[i]; if (r) for (var c = b.c0; c <= b.c1 && c < r.length; c++) if (some(r[c])) { l.push(i); break; } } return l; };
    var hull = function (b: Loose) { var g = runs(b), l; if (!g.length) return b; b = { r0: b.r0, r1: b.r1, c0: g[0].c0, c1: g[g.length - 1].c1 }; l = lines(b); b.r0 = l[0]; b.r1 = l[l.length - 1]; return b; };
    var named = function (r: string[], b: Loose) { var had: Loose = {}, c, w; for (c = b.c0; c <= b.c1; c++) { if (!r || c >= r.length || !some(r[c])) continue; if (!name1(r[c]) || had["~" + (w = low(r[c]))]) return false; had["~" + w] = 1; } return true; };
    // a box as a table: its row of names, the first of its rows with every column filled (`strict`), else one with half of them; null where it has none, or no figure under them
    var table = once(function (b: Loose) {
      var w = b.c1 - b.c0 + 1, l: Raw, i, h = -1, strict = false, k: Raw, q: Raw, u: Raw, figs = [], words = []; if (w < 2) return null; l = lines(b); if (l.length < 2) return null;
      for (i = 0; i < l.length - 1 && i < 25; i++) if (count(t[l[i]], b) === w) { strict = named(t[l[i]], b); if (strict) h = i; break; }
      if (h < 0) for (i = 0; i < l.length - 1 && i < 25; i++) { k = count(t[l[i]], b); if (k > 1 && k * 2 >= w) { if (named(t[l[i]], b)) h = i; break; } }
      if (h < 0 || l.length - h < 3) return null; u = l.slice(h + 1); for (k = b.c0; k <= b.c1; k++) { q = 0; u.slice(0, 200).forEach(function (r: number) { q += figAt(t[r], k) ? 1 : wordAt(t[r], k) ? -1 : 0; }); if (q > 0) figs.push(k); else if (q < 0) words.push(k); }
      if (figs.some(function (k) { return aYear(t[l[h]][k]) && u.some(function (i: number) { return aYear((t[i] || [])[k]); }); })) return null;      // a year over years is a row of the list
      return figs.length ? { b: b, l: l, i: h, h: l[h], strict: strict, figs: figs, words: words, names: t[l[h]].slice(b.c0, b.c1 + 1).filter(some).map(low) } : null;
    });
    var row = function (T: Raw, i: Raw) { return count(t[i], T.b) * 2 >= Math.max(3, T.b.c1 - T.b.c0 + 1) && !total(t[i], T.b); };      // a row of the table, no Total, no note
    var amount = function (v: Raw) { if (isNum(v)) return isFinite(v) ? v : null; if (typeof v !== "string") return null; var x = number(v.replace(/%\s*$/, ""), false); return x !== null ? x : number(v.replace(/%\s*$/, ""), true); };
    // whether a name of `Y`, in one of the columns `ks`, is said again in its own column by a row of the tables `Ts`: then it is a word of the list ("open", "late"), no name
    var again = function (Y: Loose, ks: number[], Ts: Raw[]) { return ks.some(function (k: number) { var w = low(t[Y.h][k]); return Ts.some(function (T: Loose) { return T.l.some(function (i: number) { return i > T.h && k < t[i].length && some(t[i][k]) && low(t[i][k]) === w; }); }); }); };
    var tables = function (b: Loose) { return runs(b).map(table).filter(Boolean); };
    // a row of the table that says something of its own: a word in a column of names and a figure, no year, in one of figures; no Total, no second line of a heading ("Name, 2025"), no footer ("Net", 10)
    var full = function (T: Loose, i: number) { var r = t[i]; return !!r && !total(r, T.b) && T.words.some(function (k: number) { return wordAt(r, k); }) && T.figs.some(function (k: number) { return figAt(r, k) && !aYear(r[k]); }) && !T.figs.some(function (k: number) { return wordAt(r, k); }); };
    // whether the figures of row `z` add up what stands over it: in one column of figures at least, never nought
    var adds = function (T: Loose, z: number) { return T.figs.some(function (k: number) { var a = 0, n = 0, v = t[z] && k < t[z].length ? amount(t[z][k]) : null; if (!v) return false; T.l.forEach(function (i: number) { var q = i > T.h && i < z && !total(t[i], T.b) && k < t[i].length ? amount(t[i][k]) : null; if (q !== null) { a += q; n++; } }); return n > 1 && Math.abs(a - v) <= 0.006 * n; }); };
    // the table at the right (`S`) ends with a Total that adds up its own figures, beside a row of the one at its left, whose rows it does not add up and which goes on below. A Total at the left may be the whole list's, whatever stands
    // beside it ("EUR", an average); a "Total" that adds up nothing is a word ("Total loss"). That a table ends is no proof: a list whose last columns are filled for its first rows only ("Refund reason", "Refund") is the same (10201)
    var ends = function (S: Loose, G: Loose) { var z = S.l[S.l.length - 1]; return S.strict && G.strict && S.b.c0 > G.b.c1 && total(t[z], S.b) && adds(S, z) && full(G, z) && !adds(G, z) && G.l.some(function (i: number) { return i > z; }); };
    // the names of `V` stand lower than those of `U`, and every line of it from its first cell down to its names stands beside a row of `U` that carries a figure of its own (a word and a figure, or a Total and its sum). That proves two: a list
    // has one line of names over its whole width, so beside its names stand names, or nothing where a column has none, never a row with its figure. Rows of `U` further up prove nothing: they may be facts over the list ("Cost centre, 4100")
    var lower = function (U: Raw, V: Raw) {
      var own = function (i: Raw) { return full(U, i) || (total(t[i], U.b) && U.figs.some(function (k: Raw) { return figAt(t[i], k) && !aYear(t[i][k]); })); };
      return U.words.length > 0 && V.words.length > 0 && V.l.slice(0, V.i + 1).every(function (i: Raw) { return i > U.h && own(i); }) && U.l.some(function (i: Raw) { return i > U.h && (U.b.c0 < V.b.c0 ? i <= V.h : i < V.h) && full(U, i); }) && !again(V, V.figs.concat(V.words), [V]);
    };
    var beside = function (x: Loose, y: Loose, weak: boolean) {
      var px = under(x, weak), py = under(y, weak), X = table(hull(px[0])), Y = table(hull(py[0])), one = function (P: Raw[], G: Loose) { return P.length > 1 && G.strict && P.slice(1).some(function (p: Raw, i: Raw) { return G.h <= P[i].r1 && G.l.some(function (r: Raw) { return r > P[i].r1 && r <= p.r1 && row(G, r); }); }); }; if (!X || !Y) return false;
      if (weak) return X.strict && Y.strict && X.words.length > 0 && Y.words.length > 0;
      if (X.strict && Y.strict && X.h !== Y.h && (X.h < Y.h ? lower(X, Y) : lower(Y, X))) return true;
      return one(py, X) || one(px, Y) || ends(Y, X);
    };
    // whether the rows of `B` are a table of their own under the tables `up` of the box `over0`: every group of its columns that stands under something is one (a title of one cell apart), else it is the list's next section with something beside it
    var below = function (up: Raw[], over0: Loose, B: Loose, weak: boolean) {
      var on0 = over0.on = over0.on || {}, seen = 0, bare = function (k: number) { for (var i = over0.r0; !on0[k] && i <= over0.r1; i++) if (t[i] && k < t[i].length && some(t[i][k])) on0[k] = 1; return !on0[k]; };      // (what is over it only grows: a column found to hold something is not looked through again)
      if (weak) return tables(B).some(function (Y: Loose) { return Y.strict && apart(Y, up, bare, true); });
      return runs(B).every(function (g: Loose) { var Y = table(g), k, on = 0; if (Y && Y.strict && apart(Y, up, bare, false)) { seen++; return true; } for (k = g.c0; k <= g.c1; k++) if (!bare(k)) on++; return (!on && seen > 0) || (g.c0 === g.c1 && lines(g).length === 1); }) && seen > 0;      // (a column alone at the left of the lower names is the list's first one, never a remark)
    };
    // one of them under those over it: nothing at all stands over its columns; or a column of words above holds figures alone here (or the other way
    // round) while its own figures stand under no figures, or one of them under nothing at all. Its names are then no words of the list: a section's first row ("Cid, pending") reads as a row of names, and a column of a list may turn too
    var apart = function (Y: Loose, up: Raw[], bare: Raw, weak: boolean) {
      var over = up.filter(function (X: Loose) { return X.b.c0 <= Y.b.c1 && Y.b.c0 <= X.b.c1; }), X = over[0], say, k, kind = function (T: Loose, k: number, fn: Raw) { return T.l.slice(T.i + 1, T.i + 201).every(function (i: number) { return !some(t[i][k]) || total(t[i], T.b) || fn(t[i], k); }); };
      if (!X) { for (k = Y.b.c0; k <= Y.b.c1; k++) if (!bare(k)) return false; return up.length > 0; } if (weak) return true;
      say = Y.names.filter(function (w: string) { return X.names.indexOf(w) >= 0; }).length; if (!Y.words.length || !X.words.length || (say === X.names.length && say === Y.names.length)) return false;
      if (!Y.figs.some(bare) && !Y.figs.every(function (k: Raw) { return X.words.indexOf(k) >= 0; })) return false;
      for (k = Y.b.c0; k <= Y.b.c1; k++) if (((X.words.indexOf(k) >= 0 && Y.figs.indexOf(k) >= 0 && kind(X, k, wordAt) && kind(Y, k, figAt)) || (X.figs.indexOf(k) >= 0 && Y.words.indexOf(k) >= 0 && kind(X, k, figAt) && kind(Y, k, wordAt))) && !again(Y, [k], [X, Y])) return true;
      return false;
    };
    // a box parted by its empty rows, or by its empty columns: the pieces that are tables of their own, what is none stays with the piece before it
    function under(b: Loose, weak: boolean) {
      var l = lines(b), out: Raw[] = [], cur: Raw = null, up: Raw = null, tries = 0, i, from = 0, put = function (a: number, z: number) {
        var p = { r0: l[a], r1: l[z], c0: b.c0, c1: b.c1 }; if (!cur) { cur = p; return; }
        if ((!up || !up.length) && tries < 40) { up = tables(cur); if (!up.length) tries++; } if (up && up.length && z > a && below(up, cur, p, weak)) { out.push(cur); cur = p; up = null; tries = 0; } else { cur.r1 = p.r1; if (p.r1 - cur.r0 < 2000) up = null; }      // (what was over it is looked at again with the section it grew by: facts alone would be another table than the list under them)
      };
      for (i = 1; i <= l.length; i++) if (i === l.length || place(l[i]) - place(l[i - 1]) > 1) { put(from, i - 1); from = i; } if (cur) out.push(cur); return out;
    }
    function aside(b: Loose, weak: boolean) { var out: Raw[] = [], of: Raw[] = []; runs(b).forEach(function (g: Loose) { var p = out[out.length - 1]; if (p && !of.some(function (x) { return x.c1 > x.c0 && g.c1 > g.c0 && beside(x, g, weak); })) { p.c1 = g.c1; of.push(g); } else { out.push(Object.assign({}, g)); of = [g]; } }); return out; }
    function parted(b: Loose, weak: boolean, deep: number): Raw[] { var l; b = hull(b); if (deep > 5) return [b]; l = under(b, weak); if (l.length < 2) l = aside(b, weak); return l.length < 2 ? [b] : ([] as Raw[]).concat.apply([], l.map(function (p) { return parted(p, weak, deep + 1); })); }
    t.forEach(function (r: Raw[]) { if (r && r.length > W) W = r.length; }); if (n < 3 || W < 2) return null;
    var all = { r0: 0, r1: n - 1, c0: 0, c1: W - 1 }, sure = true, list: Raw = parted(all, false, 0); if (list.length < 2) { sure = false; list = parted(all, true, 0); } if (list.length < 2 || (!sure && list.length > 6)) return null;
    // the one that would be counted must be a table that names something: else the sheet is read as one
    if (sure) { var most1 = list.reduce(function (m: Raw[], b: Loose) { var k = lines(b).reduce(function (q, i) { return q + count(t[i], b); }, 0); return k > m[0] ? [k, b] : m; }, [0, null])[1], T1 = table(most1); if (!T1 || !T1.words.length) sure = false; }
    // a few facts over a list ("Week, 12, Ben") may look like a table: up to five lines, or words among its figures, over the line the sheet as one is read from. Such a block is never counted unasked, and where it reaches further out than the list, or the list has
    // months across it, which take their year and their name from the lines over them, the sheet stays one
    if (sure) {
      var at1: Raw[] = [], first1 = t.filter(function (r: Raw[], i: number) { var is = !!r && !blank(r); if (is) at1.push(i); return is; }), z1 = at1[namesAt(first1)], facts = function (b: Loose) { var T = table(b); return b.r1 < z1 && (lines(b).length <= 5 || !T || T.l.some(function (i: Raw) { return i > T.h && T.figs.some(function (k: Raw) { return wordAt(t[i], k); }); })); }, months = (t[z1] || []).some(monthHead);
      if (facts(most1) || list.some(function (b: Loose) { return b !== most1 && b.r1 < most1.r0 && (b.c0 < most1.c0 || b.c1 > most1.c1 || months) && facts(b); })) sure = false;
    }
    // of tables told apart, the largest stays as it is; what stands beside it may be two again, of the same length: each is offered by itself
    if (sure) { var big = list.reduce(function (m: Raw[], b: Loose) { var k = lines(b).reduce(function (q, i) { return q + count(t[i], b); }, 0); return k > m[0] ? [k, b] : m; }, [0, null])[1]; list = [].concat.apply([], list.map(function (b: Loose) { var l = b === big ? [b] : parted(b, true, 0); return l.length > 6 ? [b] : l; })); }
    return { sure: sure, list: list.map(function (b: Loose) { var T = table(b), k = 0; for (var i = b.r0; i <= b.r1; i++) if (t[i]) for (var c = b.c0; c <= b.c1 && c < t[i].length; c++) if (text(t[i][c]) !== null) k++; return Object.assign(b, { h: T ? T.h : b.r0, names: T ? T.names : [], n: k }); }) };
  }
  function asSheet(t: Raw) { var g = 0; if (t.fx) return; t.fx = []; if (t.gap && t.gap.length) t.no = t.map(function (r: Raw, i: Raw) { while (g < t.gap.length && t.gap[g] <= i) g++; return i + g; }); }      // a text file that is kept as a sheet, each line at its row
  function lineOf0(t: Raw, i: number) { var g = 0; if (t.no) return t.no[i]; while (t.gap && g < t.gap.length && t.gap[g] <= i) g++; return i + g; }      // a row's line in its file, from 0
  // a sheet's rows with one table's cells alone (`b`, its box), every row and column at its own place, so whatever reads the sheet reads that table; `all`: the sheet whole, whose rows and forms they are (`of`: a row -> the sheet's own)
  function cutTo(t: Raw, b: Loose) {
    var of = new Map(), out: Raw = t.map(function (r: Raw[], i: number) { var q: Raw[] = [], c; if (!r || i < b.r0 || i > b.r1) return q; for (c = 0; c <= b.c1 && c < r.length; c++) q.push(c < b.c0 ? null : r[c]); of.set(q, r); return q; });
    ["no", "gap", "sep", "mg", "fx"].forEach(function (k: string) { if (t[k]) out[k] = t[k]; }); mergesOf(t); if (t.mgs) out.mgs = t.mgs; out.of = of; out.nf = t.nf; out.tm = t.tm;
    // what its figures wear, and its hours, by its own cells: a column may hold money in the one table and plain figures in the other
    if (t.wk && t.nf) { out.nf = {}; out.tm = {}; for (var c = b.c0; c <= b.c1; c++) { var l = t.wk[c] || [], q = 0, e = null, i, v, kind; for (i = b.r0; i <= b.r1; i++) { while (q < l.length && l[q] <= i) q += 2; v = out[i][c]; if (!q || !isNum(v)) continue; kind = l[q - 1]; if (kind === "dur") { out.tm[c] = (out.tm[c] || 0) + 1; kind = ""; } if (!e && !kind) continue; if (!e) { e = out.nf[c] = { k: kind, x: new Map() }; if (kind.charAt(0) === "p") for (var z = b.r0; z < i; z++) if (isNum(out[z][c])) e.x.set(out[z], ""); } else if (e.k !== kind && (kind || e.k.charAt(0) === "p")) e.x.set(out[i], kind); } } }
    return out;
  }
  // a source's table on a sheet whose tables nothing parts any more (the empty column between them was filled in): found by its own row of names, and it goes as far as the other tables it knew, by theirs, so what is typed at its
  // right is a column of it and the other table stays the other one. `K` what the source knows (`tablesKnown`): every line that holds the names of one of them is a table, and which is whose says `tablesMet`; one line is never two
  // -> as `tablesIn`, null where its names or the others' are not there
  function tablesBy(t: Raw, K: Raw) {
    var W = 0, z: Raw, names: Raw[] = [], first = new Map(), mem = new Map(), occ: Raw[] = [], low = function (v: Raw) { var w; if (typeof v !== "string") return v == null ? "" : pgLow(text(v)); w = mem.get(v); if (w === undefined) mem.set(v, w = pgLow(text(v))); return w; }; if (K.own === null || K.l.length < 2) return null;
    K.l.forEach(function (k: Raw) { [k.file, k.names].forEach(function (l) { if (l.length && l.every(function (w: Raw) { return w && w.charAt(0) !== "#"; }) && !names.some(function (n) { return String(n) === String(l); })) names.push(l); }); }); names.sort(function (a, b) { return b.length - a.length; }).forEach(function (l) { first.set(l[0], (first.get(l[0]) || []).concat([l])); });
    t.forEach(function (r: Raw, i: Raw) {
      if (!r) return; if (r.length > W) W = r.length; for (var c = 0; c < r.length; c++) { var f = first.get(low(r[c])); if (f) f.some(function (l: Raw) { for (var k = 1; k < l.length && low(r[c + k]) === l[k]; k++); if (k < l.length) return false; occ.push({ r0: i, r1: t.length - 1, c0: c, c1: c + k - 1, h: i, names: l, spot: [t.no ? t.no[i] : i, c, c + k - 1] }); c += k - 1; return true; }); } mem.size > 5000 && mem.clear();
    });
    var of = tablesMet(K.l, occ, K.own), own = occ[of.indexOf(K.own)], L = occ.filter(function (b, i) { return b !== own && of[i] !== null; }); if (!own || !L.length) return null; z = W - 1;
    L.forEach(function (b) { if (b.c0 > own.c1) z = Math.min(z, b.c0 - 1); else if (b.c1 < own.c0) return; else if (b.h > own.h) own.r1 = Math.min(own.r1, b.h - 1); else b.r1 = Math.min(b.r1, own.h - 1); });
    var holds = function (c: Raw) { return t.some(function (r: Raw, i: Raw) { return i >= own.r0 && i <= own.r1 && r && c < r.length && text(r[c]) !== null; }); }; while (z > own.c1 && !holds(z)) z--; own.c1 = z;
    return { sure: true, list: [own].concat(L).sort(function (x, y) { return x.h - y.h || x.c0 - y.c0; }).map(function (b) { b.n = b === own ? 1 : 0; delete b.spot; return b; }) };
  }
  // What the words of a kept sheet do not say, though the reader of a file goes by it: a per cent's decimals, a day that was a day and not the same words typed, a month or a year written of one, digits that
  // were words, and which money or hours are the file's own and none a person chose by hand to draw with. Kept with the short list of the sheet's tables as each file is read: `how` { a column's heading (its place, "#2", where it has none
  // or one of two; "^" the row of names itself): what its cells wore, the most of them first }, a column of plain figures and words left out. `howOf(t, x)` one table's, off the file's own cells; `howKept` at a Save or a press, where only
  // the kept sheet is at hand: the list the source has, found by the headings; a column it knows nothing of (typed here since) by the record's forms (`od`)
  function howKeys(t: Raw[][], x: Loose) { var l = [], had: Loose = {}, c, w; for (c = x.c0; c <= x.c1; c++) { w = pgLow(text((t[x.h] || [])[c])); had["~" + w] = (had["~" + w] || 0) + 1; l.push(w); } return l.map(function (w, i) { return w && had["~" + w] === 1 ? w : "#" + i; }); }
  // A column that holds both (a day typed as words among days, "25%" as words among per cents, a month among days) is never decided by what most of its cells are: `odd` names each cell that is not what `asKept` takes its word for,
  // [the sheet's row, the column's key, its word, what it is ("words", "figure" or a form), the first word of its row]; at a Save each goes on to the cell that holds its word (`oddKept`). More than 5,000 in a table: those columns
  // are read as their words stand ("?"), as every column is of which nothing is known (a source kept before this was): what the sheet shows, its money and hours with it, and nothing more is said of it
  function howOf(t: Raw, x: Loose) {
    var keys = howKeys(t, x), out: Loose = {}, N: Loose = {}, dq = new Map(), both: Loose = {}, odd: Raw[] = [], each = function (fn: Raw) {
      for (var c = x.c0; c <= x.c1; c++) { var l = (t.wk || {})[c] || [], q = 0, i, v, k; for (i = x.r0; i <= x.r1; i++) {
        while (q < l.length && l[q] <= i) q += 2; v = (t[i] || [])[c]; if (v == null || v === "" || i < x.h) continue; k = dq.get(i * 16384 + c); fn(i, c, i === x.h ? "^" : keys[c - x.c0], v, k ? k[0] : isNum(v) ? (q ? l[q - 1] : "") : typeof v === "string" && (PLAIN.test(v) || PCT1.test(v) || isoOf(v)) ? "words" : null, k);
      } }
    };
    (t.dy || []).forEach(function (d: Raw[]) { var v = (t[d[0]] || [])[d[1]]; dq.set(d[0] * 16384 + d[1], [isNum(v) ? "year" : String(v).length === 7 ? "month" : String(v).length === 10 ? "day" : "day time", d[2]]); });
    each(function (i: number, c: number, id: string, v: Raw, k: string | null) { if (k === null) return; var n = N[id] || (N[id] = {}); if (k === "words") { both[id] = 1; if (PLAIN.test(v)) k = "text"; else return; } n[k] = (n[k] || 0) + 1; });
    Object.keys(N).forEach(function (id) { var k = Object.keys(N[id]).sort(function (a, b) { return N[id][b] - N[id][a]; }); if (k.length > 1) both[id] = 1; if (k.length > 1 || k[0] !== "") out[id] = k; });
    if (t.wk) each(function (i: number, c: number, id: string, v: Raw, k: string | null, d?: string[]) {
      if (!both[id] || k === null) return; var w = d ? d[1] : k.charAt(0) === "p" ? String(+(v * 100).toPrecision(15)) + "%" : String(v), g = asKept(out[id] || [""], w), is = k !== "words" && !DAY1.test(k) && k.charAt(0) !== "p" ? "figure" : k;
      if (g !== is) odd.push([t.no ? t.no[i] : i, id === "^" ? "^" + (c - x.c0) : id, wordOf(w), is, firstOf(t[i], x)]);
    }); if (odd.length > 5000) { odd.forEach(function (q) { out[q[1].replace(/^\^\d+$/, "^")] = ["?"]; }); odd = []; } return { how: out, odd: odd };
  }
  var DAY1 = /^(day|day time|month|year)$/, PCT1 = /^-?[0-9.]+(?:[eE][-+]?[0-9]+)?%$/;
  // what the reader takes a kept word for, in a column whose cells wore `l`: a day, a per cent, a "figure", else "words"
  function asKept(l: Raw, w: Raw) {
    var z = null, p = null, d, i; if (l[0] === "?") return PLAIN.test(w) ? "figure" : "words"; if (PLAIN.test(w)) return l[0] === "text" ? "words" : l.indexOf("year") >= 0 && /^[0-9]{4}$/.test(w) && l.indexOf("") < 0 ? "year" : "figure";
    if (PCT1.test(w)) { d = decs(w, false); for (i = 0; i < l.length; i++) if (l[i].charAt(0) === "p") { p = p || l[i]; if (+l[i].split(" ")[1] >= d) return l[i]; } return p || "words"; }
    if (isoOf(w) || /^[0-9]{4}-[0-9]{2}$/.test(w)) for (i = 0; i < l.length && !z; i++) if (DAY1.test(l[i])) z = l[i]; return z || "words";
  }
  function wordOf(w: Raw) { var d = isoOf(w); return d ? d.slice(0, 10) : /^[0-9]{4}-[0-9]{2}$/.test(w) ? w + "-01" : w; }
  function firstOf(r: Raw, x: Raw) { for (var c = x.c0; r && c <= x.c1; c++) if (typeof r[c] === "string" && r[c] !== "" && !isoOf(r[c]) && !PCT1.test(r[c]) && !PLAIN.test(r[c])) return r[c]; return ""; }
  // at a Save: the cell that holds the word, first the one at its place, then one whose row begins the same, then the nearest; a word that is gone was typed over
  function oddKept(odd: Raw, t: Raw, x: Raw, keys: Raw, was: Raw) {
    var out: Raw[] = [], had = new Set(); (odd || []).forEach(function (q: Raw) {
      var c = q[1].charAt(0) === "^" ? +q[1].slice(1) : was.indexOf(q[1]), best = -1, most = -Infinity, i, r, no, k; if (c < 0) return; var id = q[1].charAt(0) === "^" ? q[1] : keys[c]; c += x.c0;
      for (i = x.r0; i <= x.r1; i++) { r = t[i]; if (!r || (i === x.h) !== (q[1].charAt(0) === "^") || r[c] == null || wordOf(String(r[c])) !== q[2] || had.has(i * 16384 + c)) continue; no = t.no ? t.no[i] : i; k = (firstOf(r, x) === q[4] ? 2e7 : 0) + (no === q[0] ? 1e7 : 0) - Math.abs(no - q[0]); if (k > most) { most = k; best = i; } }
      if (best >= 0) { had.add(best * 16384 + c); out.push([t.no ? t.no[best] : best, id, q[2], q[3], q[4]]); }
    }); return out;
  }
  // the tables of a kept sheet are the ones the source has: found as its file was read or as it was saved, each at the box it has on the sheet since, so the one pressed is the one its button names -> as `tablesIn`
  function tablesOf(t: Raw, was: Raw) {
    var ix = new Map(); (t.no || []).forEach(function (n: Raw, i: Raw) { ix.set(n, i); }); return { sure: was.sure, list: was.list.map(function (o: Raw) { var b = o.box, h = ix.get(b[4]); return { r0: ix.get(b[0]), r1: ix.get(b[1]), c0: b[2], c1: b[3], h: h, names: (t[h] || []).slice(b[2], b[3] + 1).filter(function (v: Raw) { return text(v) !== null; }).map(function (v: Raw) { return pgLow(text(v)); }), n: 1 }; }) };
  }
  // the names a file gave the tables of a kept sheet, where a heading was typed anew since (`file` of `source.tables`: { the name now: the file's }): at a Save by the place its column had, for the table that is not counted too, so a reading is
  // known by both and a choice made under the new name answers to the file's (`pgTurn`). `was` the key each of its columns had (`keysWere`), `keys` their names now
  function fileKept(o: Raw, keys: Raw, was: Raw) {
    var F: Loose = {}; if (!o) return null; keys.forEach(function (w: Raw, i: Raw) { var v = was[i]; if (w.charAt(0) === "#" || !v || v.charAt(0) === "#") return; v = ask.pgFile(o, v); if (v !== w) F[w] = v; }); return Object.keys(F).length ? F : null;
  }
  function keysWere(o: Raw, x: Raw, keys: Raw) { return keys.map(function (w: Raw, i: Raw) { return !o ? "" : o.box ? o.keys[x.c0 + i - o.box[2]] || "" : o.keys.indexOf(w) >= 0 ? w : ""; }); }      // the key each column of a table had before (`o` the table as it was, null: none), "" one that is new
  function howKept(o: Raw, t: Raw, x: Raw, od: Raw) {
    var keys = howKeys(t, x), was = keysWere(o, x, keys), out: Loose = {}, plain = function (k: Raw) { return (od.sums || []).indexOf(k) >= 0 && !(od.mixed || {})[k] && (od.said || []).indexOf(k) < 0; }; keys.concat("^").forEach(function (w, i) {
      var v = w === "^" ? w : was[i]; if (o && v) { if (o.how[v]) out[w] = o.how[v]; return; } var k = od && Object.keys(od.labels || {}).filter(function (c) { return pgLow(od.labels[c]) === w; })[0], f = k && (od.forms || {})[k]; if (f) out[w] = [kindOfForm(f)]; else if (!k || !plain(k)) out[w] = ["?"];      // (a column of plain figures: what it wears was chosen by hand)
    }); return { how: out, odd: !o ? [] : od ? oddKept(o.odd, t, x, keys, was) : o.odd || [], file: fileKept(o, keys, was) };
  }
  function kindOfForm(f: Raw) { return f.k === "cur" ? "cur " + f.cur + " " + (f.d || 0) : f.k === "pct" ? "pct " + (f.d || 0) : f.k === "num" ? "num " + (f.d || 0) + (f.th === 0 ? " 0" : " 1") : /^dur$/.test(f.k) ? "dur" : ""; }      // an app's form as the reader says a file's (`dressOf` the other way round)
  // A kept sheet as the reader of a file gets it: the way back of `gridOf`, so a table pressed on a source's page is read by the very way a file with that table chosen is read, and by none of its own.
  // `k` { rows: the kept words, at: the sheet's row of each (null: its place), wr, nf: what its cells wear, mg: its merged cells, fm: [[row, column]] its formulas, tables: the source's list (`how`, `sep`, `set`) } -> a file's tables, as
  // `readFile` gives them. A text file's cells are their words; a workbook's a figure with the form the file gave it (`how`: one a person chose only draws), a day, or words
  function keptIn(k: Raw) {
    var T = k.tables || {}, no = k.at ? k.at.slice() : k.rows.map(function (r: Raw, i: Raw) { return i; }), t: Raw = [], own = new Map(), wr: Loose = {}, L: Raw[] = [], ix = new Map(), set = T.set || []; t.no = no; t.fx = []; t.mg = (k.mg || []).slice();
    if (T.sep != null) { k.rows.forEach(function (r: Raw) { t.push(r.slice()); }); t.sep = T.sep; return ["text", [t], {}]; }
    t.dy = []; t.tm = {}; t.nf = {}; t.wk = {}; if (set.length) t.set = set; (k.nf || []).forEach(function (q: Raw) { own.set(q[0] * 16384 + q[1], q[2] || 0); }); (k.wr || []).forEach(function (q: Raw) { if (q[1] && q[1].nf) wr[q[0]] = q[1].nf; });
    (T.list || []).forEach(function (o: Raw) { if (o.box) L.push({ r0: o.box[0], r1: o.box[1], c0: o.box[2], c1: o.box[3], h: o.box[4], keys: o.keys, how: o.how || {}, odd: (o.odd || []).reduce(function (m: Raw, q: Raw) { return m.set(q[0] + q[1], q[3]); }, new Map()) }); }); no.forEach(function (n: Raw, i: Raw) { ix.set(n, i); });
    (k.fm || []).forEach(function (q: Raw) { var i = ix.get(q[0]); if (i !== undefined) t.fx.push([i, q[1], null]); });
    var wearing = function (sr: Raw, c: Raw) { var n = sr * 16384 + c; return own.has(n) ? own.get(n) : wr[c]; };
    // a column of which nothing was noted: every cell of it shows a per cent, some as words ("80%"), the others as a figure that wears one (0.3): then it is a column of per cents. All of them figures that wear one prove nothing: a
    // person may have chosen that form by hand (0.3 stays 0.3, as it stands in the source)
    L.forEach(function (o) { o.pct = o.keys.map(function (w: Raw, j: Raw) {
      if ((o.how[w] || [""])[0] !== "?") return false; var said = false, all1 = true, c = o.c0 + j; k.rows.forEach(function (r: Raw, i: Raw) { var t = r[c], f; if (no[i] <= o.h || no[i] > o.r1 || !t) return; if (PCT1.test(t)) said = true; else if (PLAIN.test(t)) { f = wearing(no[i], c); if (!f || f.k !== "pct") all1 = false; } }); return said && all1;
    }); });
    k.rows.forEach(function (r: Raw, i: Raw) {
      var sr = no[i], row: Raw[] = [], here = L.filter(function (o) { return sr >= o.r0 && sr <= o.r1; }); t.push(row);
      r.forEach(function (w: Raw, c: Raw) {
        if (w == null || w === "") { row.push(null); return; } if (set.some(function (p: Raw) { return sr >= p[0] && c >= p[1] && sr <= p[2] && c <= p[3]; })) { (t.aside = t.aside || []).push([sr, c, w]); row.push(null); return; }
        var o = here.length === 1 && c >= here[0].c0 && c <= here[0].c1 ? here[0] : here.filter(function (q) { return c >= q.c0 && c <= q.c1; })[0], id = o && (sr === o.h ? "^" : o.keys[c - o.c0]), l = (o && o.how[id]) || [o && sr >= o.h ? "" : "?"], f = wearing(sr, c), d: Raw, x, kind;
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
  function isoOf(w: string) { var m: Raw = /^([1-9][0-9]?) ([A-Z][a-z]{2}) ([0-9]{4})( [0-9]{2}:[0-9]{2}(?::[0-9]{2})?)?$/.exec(w), n = m ? I_MON3.indexOf(m[2]) + 1 : 0; return n ? m[3] + (n < 10 ? "-0" : "-") + n + (m[1].length < 2 ? "-0" : "-") + m[1] + (m[4] || "") : /^[0-9]{4}-[0-9]{2}-[0-9]{2}( [0-9]{2}:[0-9]{2}(:[0-9]{2})?)?$/.test(w) ? w : ""; }
  function dayWord(d: Raw) { return +d.slice(8, 10) + " " + I_MON3[+d.slice(5, 7) - 1] + " " + d.slice(0, 4) + d.slice(10).replace(/ 00:00$/, ""); }
  // which of a sheet's tables is read -> its place in the list, -1: the sheet as one. `m`: { at: the one pressed (-1: as one), was: what the source keeps (`source.table`: { names, c, r } | { whole: 1 }), heads: the names of a source
  // that keeps nothing of it, typed: a Save, stands: at a Save, the one at the place of the table counted, whatever was typed there; best: the one the source's table is (`tablesMet`), -1 none }. One that keeps nothing goes on with what it has: with one table where its columns are that one's alone, else with the
  // sheet as one; a file met for the first time takes the largest where the file proves them two
  // With nothing pressed no reading of a source that stands loses a column the source has and the new cells still hold (`stays`): where names of the source stand outside the part found for it, and the sheet as one has them (`m.whole()`, its
  // names), it is read as one. A part is the source's table only while nothing of it stands outside; and on a sheet that proves nothing only while a table it knew (`was.beside`) stands beside or under it and nothing it did not know (a new
  // column behind an empty one, a next section), else the sheet as one is what it always was. A person's press wins (`was.by`): its table is kept whatever else came, and a name the other table had too is that one's
  function tableOf1(T: Loose, m: Loose) {
    var L = T.list, big = 0, best = -1; L.forEach(function (x: Loose, i: number) { if (x.n > L[big].n) big = i; }); if (m.at != null) return m.at >= 0 && m.at < L.length ? m.at : -1;
    if (m.was && m.was.whole) return -1; var by = !!(m.was && m.was.by), knew = (m.was && m.was.beside) || [], stays = function (i: Raw, names: Raw) {
      if (i < 0 || !m.whole) return i; var x = L[i], mine = by ? names.filter(function (w: Raw) { return x.names.indexOf(w) >= 0 || !knew.some(function (l: Raw) { return l.indexOf(w) >= 0; }); }) : names, out = mine.filter(function (w: Raw) { return x.names.indexOf(w) < 0; }), W: Raw, held: Raw;
      var others = L.filter(function (y: Raw) { return y !== x; }), known = function (y: Raw) { return knew.some(function (l: Raw) { var k = same(y, l); return k > 0 && k * 2 >= Math.max(l.length, y.names.length); }); }, alone = !by && !T.sure && !(others.every(known) && others.some(function (y: Raw) { return y.r1 >= x.r0; }));
      if (!out.length && !alone) return i; W = m.whole(); if (!W) return i; held = mine.filter(function (w: Raw) { return W.indexOf(w) >= 0; }); return alone ? (mine.every(function (w: Raw) { return x.names.indexOf(w) < 0 || held.indexOf(w) >= 0; }) ? -1 : i) : held.length > mine.length - out.length ? -1 : i;
    }, same = function (x: Raw, names: Raw) { return x.names.filter(function (w: Raw) { return names.indexOf(w) >= 0; }).length; };
    if (m.stands >= 0) return m.stands; best = m.best; if (m.was && m.was.names) return best >= 0 || m.typed ? stays(best, m.was.names) : T.sure ? stays(big, m.was.names) : -1;
    if (!m.known || !T.sure) best = -1; if (m.heads && m.heads.length) { if (best < 0) L.forEach(function (x: Raw, i: Raw) { if (best < 0 && T.sure && same(x, m.heads) * 2 >= m.heads.length && !L.some(function (y: Raw, k: Raw) { return k !== i && y.names.some(function (w: Raw) { return x.names.indexOf(w) < 0 && m.heads.indexOf(w) >= 0; }); })) best = i; }); return T.sure ? stays(best, m.heads) : best; }
    return T.sure && !m.typed ? big : -1;
  }
  function calledIn(x: Loose, r: string[], lb: Raw) { var l = [], c, w, n: Loose = {}; for (c = x.c0; c <= x.c1; c++) if ((w = pgLow(text(r[c]))) && lb[c]) { n["~" + w] = (n["~" + w] || 0) + 1; l.push([w, lb[c]]); } return l.filter(function (q) { return n["~" + q[0]] === 1; }); }      // how a table's names are called over the whole row of names: [[as written, as called]]
  function headIn(rows: Raw[][], head?: Raw) { return head >= 0 && head < rows.length && Math.floor(head) === head ? head : namesAt(rows); }
  // a sheet's own words: a row for each of its rows that holds something -> { rows, at: the sheet's row of each, head: which of them is
  // the row of headings (-1: none), n, m }. `back`: cells the reader emptied (a summary beside the table), by "row,column"
  // `says(row, column)`: a per cent as the table reads it, "12.5%", so a save by hand reads the same figure again
  function gridOf(t: Raw, nn: number, mm: number, back: Map<Raw, Raw>, head: Raw[] | null, says?: Raw, read?: Raw, span?: number[] | null) {      // `read(column, row)`: a day there stays as the table reads it (a heading, a grouping's cell); `span`: the columns the row of headings holds them in, beside which another table's row may stand
    var no = t.no || null, dy = t.dy || [], top = function (r: Raw[], c: number) { return r === head && (!span || (c >= span[0] && c <= span[1])); }, dq = 0, gR: Raw[] = [], gA: Raw[] = [], gH = -1;
    t.forEach(function (r: Raw[], i: number) { var sr = no ? no[i] : i, w = new Array(mm), any = false, c, v; for (c = 0; c < mm; c++) { v = r && c < r.length ? r[c] : null; if ((v == null || v === "") && back && back.size) v = back.get(sr + "," + c); if (says && isNum(v) && !top(r, c) && r[c] === v) v = says(r, c); w[c] = v == null ? "" : typeof v === "string" ? v : v === true ? "TRUE" : v === false ? "FALSE" : Math.abs(v) >= 1e15 ? v.toExponential() : String(v); if (w[c] !== "") any = true; } for (; dq < dy.length && dy[dq][0] <= i; dq++) if (dy[dq][0] === i && dy[dq][1] < mm && w[dy[dq][1]] !== "" && !(read && /^\d{4}-\d\d-\d\d/.test(w[dy[dq][1]]) && read(dy[dq][1], r))) w[dy[dq][1]] = dy[dq][2]; if (!any) return; if (head && r === head) gH = gR.length; gR.push(w); gA.push(sr); });
    var mg = (mergesOf(t) || []).filter(function (q: number[]) { return q[0] < nn && q[1] < mm; }).map(function (q: number[]) { return [q[0], q[1], Math.min(q[2], nn - q[0]), Math.min(q[3], mm - q[1])]; }).filter(function (q: number[]) { return q[2] * q[3] > 1; });      // its merged cells, cut where the sheet ends
    return Object.assign({ rows: gR, at: gA, head: gH, n: nn, m: mm }, mg.length ? { mg: mg } : null, dressOf(t, mm, back, function (r: Raw[], c: number) { return !!says && !top(r, c) && typeof says(r, c) === "string"; }));
  }
  // what the sheet's figures wear: money, thousands apart and hours as the file's number format says them, in the app's own forms -> { wr: [column, { nf }], nf: [the sheet's row, column, form | 0] },
  // each only where there is one: a column wears the form most of its figures have, and a cell that differs says its own, or 0 for none (a day is said by its words, and so is a per cent the table reads as one, `told(row, column)`: "12.5%"; one the table reads as a plain figure wears it)
  function dressOf(t: Raw, mm: number, back: Map<Raw, Raw>, told: Raw) {
    var wk = t.wk || {}, no = t.no || null, W: Raw[] = [], L: Raw[] = [], F: Loose = {}, form = function (k: string) { var p = k.split(" "); return F[k] || (F[k] = p[0] === "pct" ? { k: "pct", d: +p[1] } : p[0] === "cur" ? { k: "cur", d: +p[2], cur: p[1] } : p[0] === "dur" ? (p[1] ? { k: "dur", p: "s" } : { k: "dur" }) : p[2] === "1" ? { k: "num", d: +p[1] } : { k: "num", d: +p[1], th: 0 }); };
    Object.keys(wk).forEach(function (c: Raw) {
      c = +c; var l = wk[c], n: Loose = {}, most = "", each = function (fn: Raw) { var q = 0, kind = ""; t.forEach(function (r: Raw[], i: number) { while (q < l.length && l[q] <= i) { kind = l[q + 1]; q += 2; } var v = r && c < r.length ? r[c] : null, sr = no ? no[i] : i; if ((v == null || v === "") && back && back.size) v = back.get(sr + "," + c); if (v == null || v === "") return; var k = !isNum(v) || (kind.charAt(0) === "p" && r && r[c] === v && told(r, c)) ? "" : kind === "dur" && Math.round(v * 86400) % 60 ? "dur s" : kind; fn(k, sr, v); }); };
      if (c >= mm || !l.some(function (k: number | string, i: number) { return i % 2 && k; })) return;
      each(function (k: string, sr: number, v: string | number) { if (isNum(v)) n[k] = (n[k] || 0) + 1; }); Object.keys(n).forEach(function (k) { if (k.charAt(0) !== "p" && n[k] > (n[most] || 0)) most = k; });      // never a whole column of per cents: a plain 5 in it would read as 5 %
      if (most) W.push([c, { nf: form(most) }]); each(function (k: string, sr: number, v: string | number) { if (k !== most && (k || isNum(v) || /[0-9]/.test(v))) L.push([sr, c, k ? form(k) : 0]); });
    });
    return Object.assign(W.length ? { wr: W } : {}, L.length ? { nf: L } : {});
  }
  // how many rows and columns of a sheet hold something, by the sheet's own rows -> { n, m }
  // `back`: the cells set aside of the table (a summary's), by "row,column", which stand in the sheet all the same
  function extentOf(t: Raw) { var no = t.no || null, n = 0, m = 0, back = new Map(); (t.aside || []).forEach(function (q: Raw) { back.set(q[0] + "," + q[1], q[2]); if (q[0] + 1 > n) n = q[0] + 1; if (q[1] + 1 > m) m = q[1] + 1; }); t.forEach(function (r: Raw[], i: number) { (r || []).forEach(function (v: string | number, c: number) { if (v == null || v === "") return; var sr = no ? no[i] : i; if (sr + 1 > n) n = sr + 1; if (c + 1 > m) m = c + 1; }); }); return { n: n, m: m, back: back }; }
  // a sheet's formulas by the sheet's own rows: [[row, column, text | null, a shared formula's number?, 1 for an array over several cells, 2 for an array formula of one cell, its own error?]]
  function sizeOf(ref: string) { var m = /^\$?([A-Z]{1,3})\$?(\d+):\$?([A-Z]{1,3})\$?(\d+)$/.exec(ref), no = function (w: string) { return w.split("").reduce(function (n: number, x: string) { return n * 26 + x.charCodeAt(0) - 64; }, 0); }; return m ? [Math.abs(+m[4] - +m[2]) + 1, Math.abs(no(m[3]) - no(m[1])) + 1] : 1; }      // how many rows and columns an array formula fills
  function fmList(t: Raw) { var no = t.no || null; return t.fx.map(function (q: Raw[]) { var x = [no ? no[q[0]] : q[0], q[1], q[2]]; if (q[3] != null || q[4] || q[5]) x.push(q[3]); if (q[4] || q[5]) x.push(q[4] || null); if (q[5]) x.push(q[5]); return x; }); }      // (2: an array formula of one cell)
  // A sheet of a workbook that holds cells and no table comes in as a sheet
  // replicate the same"): a record with no column, so nothing of it is counted or offered for a chart, and its cells where they stood
  function sheetOnly(name: string, sn: string, t: Raw) {
    var ex = extentOf(t), notes: Loose = { rows: 0, sums: [], dims: [], month: "" };
    notes.grid = gridOf(t, ex.n, ex.m, ex.back, null);
    if (t.fx && t.fx.length) notes.fm = { list: fmList(t), rows: [], cols: [] };
    return { data: { title: String(sn).replace(/\s+/g, " ").trim().slice(0, 60) || "Sheet", source: { file: name, rows: 0, sheet: sn }, dims: {}, cols: [], sums: [], labels: {}, rows: [] }, notes: notes };
  }
  function anyRead(name: string, kind: string, tables: Raw[][], map?: Raw, file?: boolean) {      // `file`: the tables of a file a person brought in, never what was typed
    var KC = ask.pgKept(map), force = KC.force, waits = KC.waits, there = KC.there, waited = function (t: Raw) { return !there[t] && waits[t] || ""; };
    var best: Raw = null, size = 0; tables = tables.map(function (t: Raw) { return (t && t.laid) || t; });
    tables.forEach(function (t: Raw) { var rows: Raw = (t || []).filter(function (r: Raw[]) { return r && !blank(r); }), n = 0; rows.tm = (t || {}).tm; rows.nf = (t || {}).nf; if (map && map.told) n = 1; else rows.forEach(function (r: Raw[]) { r.forEach(function (c: Raw) { if (text(c) !== null) n++; }); }); if (n > size) { size = n; best = rows; bestT = t; } });
    if (!best || best.length < 2) throw Unreadable("This file holds no table: a page needs a row of column names and at least one row under it.");
    // a sheet that holds several tables is read by one of them: the others' cells are set aside (`cutTo`) and stand in the sheet all the same. `TB` what it holds, `TI` which is read (-1: the sheet as one), `RH` the rows
    // of `best` by their place among the sheet's own rows that hold something, which a line of names is told by
    if (map && Array.isArray(map.at) && map.at.length === bestT.length && !bestT.no) bestT.no = map.at;      // the words of a kept sheet: the sheet's own row of each
    var PR9 = map && map.kept, map0 = map, whole0: Raw = bestT, TB = map && map.told ? map.told : map && map.kept ? tablesOf(bestT, map.kept.tables) : kind === "xlsx" || kind === "text" ? tablesIn(bestT) : null, TI = -1, bd = ((map && map.bides) || []).filter(function (t: Loose) { return t && t.heads; })[0], od1 = map && map.old, RH: Raw = null;
    // which of them is which table of the source (`tablesMet`): `KN` what the source knows, `from` of each table of the sheet the one it is
    var kept9 = od1 ? (od1.source || {}).table : bd && bd.table, KN = map && map.told ? null : od1 ? tablesKnown(od1) : PR9 ? tablesKnown({ source: { tables: PR9.tables } }) : (bd && bd.known) || null; if (KN && !KN.l.length) KN = null; if (od1 && KN) TB = tablesHeld(bestT, od1, TB);
    var spots = function (T: Raw) { return T.list.map(function (x: Raw) { return { names: x.names, spot: [bestT.no ? bestT.no[x.h] : lineOf0(bestT, x.h), x.c0, x.c1] }; }); }, metIn = function (T: Raw) {
      if (!T || !KN) return null; if (PR9) return T.list.map(function (x: Raw, i: Raw) { return i; }); var on = (T.from || []).slice(), left = KN.l.filter(function (k: Raw) { return on.indexOf(k.id) < 0; }), S9 = spots(T), rest = S9.filter(function (x: Raw, i: Raw) { return on[i] == null; }), m = tablesMet(left, rest, KN.own), n = 0; return S9.map(function (x: Raw, i: Raw) { return on[i] == null ? m[n++] : on[i]; });
    }, from9 = metIn(TB), stands9 = od1 && TB && TB.from && KN.cur !== null ? TB.from.indexOf(KN.cur) : -1;
    if (KN && !PR9 && KN.own !== null && kept9 && kept9.names && (kind === "xlsx" || kind === "text") && (!from9 || from9.indexOf(KN.own) < 0)) { var TB2 = tablesBy(bestT, KN); if (TB2) { TB = TB2; from9 = metIn(TB); } }
    var whole9 = function () { try { return anyRead(name, kind, [whole0], Object.assign({}, map0, { table: -1, told: TB }), file).names; } catch (e: Raw) { if (!e || !e.unreadable) throw e; return null; } };      // the names the sheet read as one has, by the same reader
    var kept8 = TB && !od1 && kept9 && kept9.file ? Object.assign({}, kept9, { names: nearer(TB.list, kept9.names, kept9.file) }) : kept9;      // by which of its names the source's table is known here
    var best9 = from9 && KN.own !== null ? from9.indexOf(KN.own) : -1, came9 = best9 >= 0 && KN.held && (KN.own !== KN.cur || !(kept9 && kept9.names)) && !(kept9 && kept9.away);      // `came9`: the table pressed was away and another one was counted since, or rows were added to it: it is here again among others
    var cur9 = best9 >= 0 && KN.own === KN.cur && !(kept9 && kept9.names) ? KN.l.filter(function (k: Raw) { return k.id === KN.cur; })[0] : null;      // a table the last file held alone, which nobody pressed
    if (TB) TI = map && map.pick != null ? map.pick : came9 && !PR9 ? best9 : tableOf1(TB, { whole: whole9, at: map && map.table != null ? map.table : null, was: kept8, stands: stands9, best: best9, heads: od1 || !bd ? null : cur9 ? nearer([TB.list[best9]], cur9.names, cur9.file) : nearer(TB.list, bd.heads.map(pgLow), bd.heads.map(function (h: Raw) { return byFile(bd.alias, pgLow(h)); })), known: !!cur9, typed: !!od1 });
    if (TB && kind === "text" && file && !(map && map.told) && !whole0.fx && (TI >= 0 || (TB.sure && !bd))) asSheet(whole0);      // a text file of two tables stands as a sheet, as a workbook's does: the other table is not lost
    if (TI >= 0) {
      var cutT: Raw = cutTo(bestT, TB.list[TI]), all1 = -1; RH = [];
      cutT.forEach(function (r: Raw[], i: number) { if (bestT[i] && !blank(bestT[i])) { all1++; if (r.length && !blank(r)) RH.push(all1); } }); best = cutT.filter(function (r: Raw[]) { return r.length && !blank(r); }); best.nf = cutT.nf; best.tm = cutT.tm; bestT = cutT;
      if (map && map.head != null) map = Object.assign({}, map, { head: RH.indexOf(map.head) >= 0 ? RH.indexOf(map.head) : null });
    }
    // a sheet saved or typed is told its names (`map.old`) and its cells are cells. A file's are found: the line told (`map.head`), else, with a newer file, the line its source keeps (`map.line`, as
    // `lineAs` says it): the choice made once is the answer, never the source's column names, which months across, a rename or a column of one's own make others. Else what `twoHeads` says
    var sep = kind === "text" && !(map && map.old) ? (bestT && bestT.sep) || "" : "", PB: Raw = (map && map.old) || !/^(xlsx|text)$/.test(kind) ? null : pagesOff(best), two: Raw = map && map.old ? null : twoHeads(PB ? PB.rows : best, sep), told = map && map.head != null, hi = two && !told ? two.at : headIn(best, map ? map.head : null), asked = !!two && two.others.length > 0, quiet = false;      // `quiet`: the source's own line taken again, unasked: nobody chose it, so it gets no mark
    if (PB) {      // what was said without the lines that say the names again is said by its place among all of them
      ["at", "was"].forEach(function (k) { two[k] = PB.at[two[k]]; }); two.others = two.others.map(function (i: Raw) { return PB.at[i]; }); if (two.rows) { var all2 = best.slice(0, PB.at[two.rows.length - 1] + 1); two.rows.forEach(function (r: Raw, i: Raw) { all2[PB.at[i]] = r; }); two.rows = all2; } if (!told) hi = two.at;
    }
    if (two && !told && map && map.line) {
      for (var hk = 0; hk < 25 && hk < best.length - 1; hk++) if (sameLine(best[hk], map.line)) { if (two.few && !map.line.by && hk > two.at) break; if (hk === two.at && two.few && !map.line.by && asRow(best, hk)) break; hi = hk; asked = false; quiet = !map.line.by; break; }
    } else if (two && !told && !(two.few && asRow(best, hi)) && two.few && two.at === two.was && ((map && map.bides) || []).some(function (t: Loose) { return t && t.heads && t.heads.length && t.heads.every(function (n: string) { return labelsOf(best[hi], best[hi].length).map(pgLow).indexOf(pgLow(n)) >= 0; }); })) { asked = false; quiet = true; }      // a source from before, which kept no line, met by its own names
    var head = best[hi], body: Raw = best.slice(hi + 1), width = 0;
    if (!body.length) throw Unreadable("This file has a row of column names and nothing under it.");
    var notes: Loose = { rows: 0, left: [], totals: 0, cols: [] }, skip = map && Array.isArray(map.skip) ? map.skip : [], od0 = (map && map.old) || null, count = !!(map && map.count === true);
    var lineOf = function (rows: Raw[][]) {                                   // a row's line in its file (a sheet's or a table's own row), counted with the lines that hold nothing
      var at = new Map(), gap = (bestT && bestT.gap) || [], no = bestT && bestT.no; rows.forEach(function (r: Raw[]) { at.set(r, -1); });
      for (var li = 0, gi = 0; li < bestT.length; li++) { while (gi < gap.length && gap[gi] <= li) gi++; if (at.get(bestT[li]) === -1) at.set(bestT[li], (no ? no[li] : li + gi) + 1); }
      return rows.map(function (r: Raw[]) { return at.get(r); });
    };
    // a line one cell too long whose word stands where the figures do, read with two cells as one, said by its line: `notes.long` { n: how many, lines: the first three, [its line, the two cells] }
    var W0 = wideOf(head), long: Raw[] = [], bodyF = body; if (sep && !spaced(head).length) {
      if (two && two.rows) body = two.rows.slice(hi + 1).concat(best.slice(Math.max(hi + 1, two.rows.length)));
      body = mended(body, W0, sep, body); body.forEach(function (r: string[], i: number) { if (r !== bodyF[i]) long.push(bodyF[i]); });
      if (long.length) notes.long = { n: long.length, lines: lineOf(long.slice(0, 3)).map(function (n: number, i: number) { var r = long[i], c = spaced(r)[0]; return [n, [clean(r[c - 1]), clean(r[c])]]; }) };
    }
    // what is written in cells merged over several rows: `CV` a row under one -> { its column: [what is written, its row] }, asked only of a column of names or days (`names1`)
    var CV: Raw = coversIn(best, hi, coversOf(bestT, map && map.mg && Array.isArray(map.mg.l) ? map.mg : null)), names1: Loose = {}, up1 = function (r: Raw[], j: number) { var o = names1[j] && CV && CV.get(r), v; if (!o || !o[j]) return undefined; v = j < r.length ? r[j] : null; return v == null || v === "" ? o[j][0] : undefined; };
    // a title over the table and a total written into the file are listed and not counted, unless the reader counts them
    var known = od0 ? (od0.source || {}).under || [] : null, was2 = (map && map.again) || (od0 && (od0.source || {}).again) || null, pages: Raw = /^(xlsx|text)$/.test(kind) ? pagesIn(best.slice(0, hi), head, body, was2, TB && TI < 0 && from9 ? namesBy(TB.list.map(function (x: Raw, i: Raw) { var k = KN.l.filter(function (q: Raw) { return q.id === from9[i]; })[0]; return k && { file: k.file, h: x.h }; }), was2, function (x: Raw) { return bestT[x.h]; }) : null) : null, own1 = pages ? body.filter(function (r: Raw[]) { return !pages.rows.has(r); }) : body, noted = known || (file && kind !== "json") ? notedOf(body, pages, notesUnder(head, own1, known ? { was: known, cov: CV } : { lines: lineOf, cov: CV })) : 0, under: Raw = noted ? own1.slice(own1.length - noted) : []; if (noted && !count) body = pages ? body.filter(function (r: Raw) { return under.indexOf(r) < 0; }) : body.slice(0, body.length - noted);
    if (pages && kind === "text" && file && !(map0 && map0.told)) asSheet(whole0);      // a text file with such lines stands as a sheet, so they are seen on it and can be counted again
    if (CV) { body = body.slice(); body.cov = CV; }
    if (map && map.adds) { if (!CV) body = body.slice(); addsOf(body, bestT, map.adds); }
    if (pages) { if (body === bodyF) body = body.slice(); body.pages = pages; }
    var ro: Raw = rowsOut(best.slice(0, hi), body, count); body = ro.body; if (count) ro.kept = ro.kept.concat(under);
    notes.out = { title: ro.title, total: ro.total, sub: ro.sub, grand: ro.grand, counted: ro.counted }; if (pages) { notes.out.again = ro.again; notes.pages = { n: pages.rows.size, lines: lineOf(best.filter(function (r: Raw[]) { return pages.rows.has(r); }).slice(0, 3)) }; } if (noted) notes.out.under = { n: noted, lines: lineOf(under.slice(0, 3)).map(function (n: number, i: number) { return [n, noteIn(under[i])]; }) }; notes.totals = count ? 0 : ro.total + ro.sub + ro.grand;
    var head0: Raw = head, ac = across(name, best.slice(0, hi), head, body, ro.named, CV && function (r: Raw, j: Raw) {
      if (!CV.get(r)) return undefined; if (names1[j] === undefined) { var hd: Raw = (text(head0[j]) || "").replace(/\s+/g, " ").slice(0, 60), vs: Raw[] = [], rw: Raw[] = []; body.forEach(function (q: Raw) { var v = j < q.length ? q[j] : null, t = text(v); if (t !== null) { vs.push(v); rw.push(t); } }); names1[j] = !/^(sum|avg)$/.test(force[hd.toLowerCase()] || waited(hd.toLowerCase()) || (vs.length ? colKind(hd, vs, rw, true).kind : "dim")); }
      return up1(r, j);
    });      // `head0`: the sheet's own row of headings, also where months across it are turned into a list
    if (ac) { CV = null; head = ac.head; body = ac.body; notes.across = { months: ac.n, label: ac.label, dropped: ac.dropped, year: ac.year, guessed: ac.guessed }; }
    if (!body.length) throw Unreadable("This file has a row of column names and nothing under it but totals.");
    notes.rows = body.length; if (map0 && map0.told) return { rows: notes.rows, names: head0.map(function (v: string | null) { return pgLow(text(v)); }).concat(labelsOf(head0, head0.length).map(pgLow)).filter(Boolean) };      // asked for the count alone (`rowsOf9`), or the names (`whole9`)
    var plain = body; if (ro.kept.length && !ac) { var KS = new Set(ro.kept); plain = body.filter(function (r: string[]) { return !KS.has(r); }); }      // what a column is is read from the table's own rows
    width = head.length; body.forEach(function (r: Raw[]) { width = Math.max(width, r.length); });
    // a cell with the sign its workbook writes it with: a per cent there is a figure of one (0.25), here so many per cent, as "25%" typed is
    // a workbook's column where some figures are per cents by their form and others are none (3 %, 1.08): 3 would stand beside 1.08 as if both were one, so all stay the file's own figures (0.03, 1.08) and each cell keeps its words
    var halves: Loose = {}, half = function (j: number) { if (j in halves) return halves[j]; var p = false, q = false; if (!ac && best.nf && best.nf[j]) plain.forEach(function (r: Raw[]) { var v = j < r.length ? r[j] : null; if (isNum(v) && v !== 0) { if (wears(r, j).charAt(0) === "p") p = true; else q = true; } }); return halves[j] = p && q; };
    var wears: Raw = function (r: Raw[], j: number) { var nf = TI >= 0 && !bestT.of.has(r) ? whole0.nf : best.nf, e = !ac && nf ? nf[j] : null; var x = e && e.x.get(r); return !e ? "" : x === undefined ? e.k : x; }, given = function (r: Raw[], j: number) { var v = j < r.length ? r[j] : null; return isNum(v) && wears(r, j).charAt(0) === "p" && !half(j) ? String(+(v * 100).toPrecision(15)) + "%" : v; };
    var outC = function (j: number) { return TI >= 0 && !ac && (j < TB.list[TI].c0 || j > TB.list[TI].c1); }, LB = labelsOf((TI >= 0 && !ac && bestT.of.get(head)) || head, width, ac ? null : skip), cols = [], monthAt = -1, df: Raw = null, mine = -1, cellsOf = function (j: number) { var v: Raw[] = [], raw: Raw[] = []; plain.forEach(function (r: Raw[]) { var x = given(r, j), w = text(x); if (w !== null) { v.push(x); raw.push(w); } }); return { vals: v, raw: raw }; };
    // a sheet saved (`map.old`, the record it was): a column of figures stays one while half of its cells are, so a word typed in a small table takes no chart its measure; one a person chose for and took out says nothing of another that has its heading now
    var stood: Loose = {}, od = ask.pgBare(map && map.old); if (od) (od.sums || []).forEach(function (k: string) { if (!od.went || !has(od.kinds || {}, od.labels[k]) || has(od.went, pgLow(od.labels[k]))) stood[String((od.moved || {})[k] || (od.labels || {})[k] || "").toLowerCase()] = (od.avg || []).indexOf(k) >= 0 ? "avg" : "sum"; });
    // two units in a column that charts use as a figure (`map.old` at a save, `map.figs` with a newer file: { its heading: "sum" | "avg" }): it stays that figure, so its key and its tiles stay, but nothing of it is added up,
    // and `data.mixed` ({ m0: { u: ["kg", "g"], w: each row's figure with its unit } }) says why wherever it would be; `data.unit` ({ m0: "kg" }) is the unit of a column that has one
    var figs = Object.assign({}, map && map.figs, stood);
    // a source in use keeps its kinds: which column is its month, and which hold days among words that it keeps as words (`pgStood`; at a Save read off the record itself), so a newer file or a Save turns none round
    var held = od ? pgStood(od) : ((map && map.bides) || []).reduce(function (o: Loose, t: Loose) { return t && t.stood ? Object.assign(o, t.stood) : o; }, {}); figs = Object.assign(Object.keys(held).reduce(function (o: Loose, t) { if (held[t] === "sum" || held[t] === "avg") o[t] = held[t]; return o; }, {}), figs);
    // `map.names`: the page's renames ({ key: { from, to } }): what was chosen for a column under one of its two names holds where the file has it under the other alone
    // columns that are words by themselves and were called a figure or the month (`ownFig`): known by the record (`map.old` at a Save, `map.bides` with a newer file), or chosen so for this file
    var bide: Loose = {}, chose = KC.mine; (od ? bidesOf(od) : (map && map.bides) || []).forEach(function (t: Loose) { if (typeof t === "string") bide[t] = 1; });
    // the names come right: what the source holds of a column under the word that stood for its name holds under its name (`notes.places`, by which `pgAlign` keeps its key)
    var PL = asked && !ac ? ((map && map.bides) || []).reduce(function (o: Raw, t: Loose) { return t && t.heads ? turnedOf(best, hi, width, t.heads) : o; }, null) : null;
    // a name that stands in two tables of a sheet is "Qty" and "Qty 2" by their order: where the other table went, came or changed its place, the source's table is known by its names all the same, and so is each column (`notes.called`)
    // `own9`: the names of the table that is read over the whole row of names; of a sheet that holds it alone, that row (never while `kept9` is the one pressed, which is away); `one9`: which of the source's tables such a sheet is, at a Save the one it was
    var row9 = (TI >= 0 && bestT.of.get(head0)) || head0, low9 = row9.map(function (v: string | number) { return pgLow(text(v)); }).filter(Boolean), one9 = !KN || TB || ac ? null : od1 ? KN.cur : tablesMet(KN.l, [{ names: low9, spot: null }], KN.own)[0];
    var own9: Raw = ac ? null : TI >= 0 ? calledIn(TB.list[TI], row9, LB) : kept9 && kept9.names && one9 !== null && one9 === KN.cur && !(kept9.away && KN.own !== KN.cur) ? calledIn({ c0: 0, c1: row9.length - 1 }, row9, LB) : null;
    // the file is another table of the source than the one it counts (`pgOthers`): read as a newer file of that one, by its choices; `notes.turned` says so to `pgAlign`. Which one it is says `tablesMet`, and the table pressed is still the one that is remembered
    if (bd && bd.others && KN && !od1 && !(map && (map.told || map.once || PR9 || map.table != null))) {
      var read9 = TI >= 0 ? TB.list[TI].names : TB ? TB.list.reduce(function (l: Raw, x: Raw) { return l.concat(x.names); }, []) : low9, like9 = function (l: Raw) { return l.filter(function (w: Raw) { return w && read9.indexOf(w) >= 0; }).length; }, turn9 = null, is9 = TI >= 0 ? from9[TI] : one9;
      // (a sheet of tables read as one, for the table pressed is not on it, also not cut in two: that is the whole sheet, a reading of its own)
      if (TB && TI < 0) turn9 = kept9 && kept9.by && kept9.names && kept9.away !== 2 && ![kept9.names, kept9.file || kept9.names].some(function (l) { return like9(l) === l.length; }) ? bd.others.filter(function (o: Raw) { return o.whole; })[0] || null : null;
      else if (is9 !== null && is9 !== KN.cur) turn9 = bd.others.filter(function (o: Raw) { return o.id === is9 && (is9 === KN.own || KN.l.some(function (k: Raw) { var n = Math.max(like9(k.names), like9(k.file)); return k.id === is9 && n * 2 >= read9.length && (KN.cur !== null || n > like9(bd.heads.map(pgLow))); })); })[0] || null;
      if (!turn9 && TI >= 0 && is9 !== KN.cur && is9 !== KN.own) from9[TI] = null;      // read as the next file of the table that was counted, so it is that one's from now on
      if (turn9) {
        var K8 = Object.assign({}, turn9.kinds); Object.keys((map && map.kinds) || {}).forEach(function (t) { if ((bd.kinds || {})[t] !== map.kinds[t]) K8[t] = map.kinds[t]; });
        var got9: Raw = anyRead(name, kind, tables, Object.assign({}, map0, { kinds: K8, bides: turn9.bides, line: turn9.line, figs: null, pick: TB ? TI : null, still: kept9 && kept9.by && kept9.names && is9 !== KN.own ? Object.assign({}, kept9, { away: turn9.whole ? 2 : 1 }) : null }), file); got9.notes.turned = { k: turn9.k, e: turn9.e, blank: turn9.blank }; return got9;
      }
    }
    var as9 = function () { var o: Loose = {}; own9.forEach(function (q: string[]) { if (pgLow(q[1]) !== q[0]) o[q[0]] = q[1]; }); return Object.keys(o).length ? { as: o } : null; };
    var by1 = !PL && own9 && kept9 && kept9.names ? own9.filter(function (q: Raw) { return kept9.names.indexOf(q[0]) >= 0; }).map(function (q: Raw) { var w = (kept9.as || {})[q[0]] || q[0]; return [pgLow(w), q[1], w]; }).filter(function (q: Raw) { return q[0] !== pgLow(q[1]); }) : [];
    // (a heading typed anew has the file's name beside it, `alias`: that one too is "Qty" or "Qty 2" by what else stands on the sheet)
    if (!PL && own9 && kept9 && kept9.names) Object.keys(waits).forEach(function (w) { var m = w.replace(/ \d+$/, ""), q; if (own9.some(function (x: Raw) { return pgLow(x[1]) === w; }) || by1.some(function (x: Raw) { return x[0] === w; })) return; q = own9.filter(function (x: Raw) { return x[0] === w || x[0] === m; })[0]; if (q && !waits[pgLow(q[1])]) by1.push([w, q[1], w]); });
    by1.slice().forEach(function (q: Raw) { var t = pgLow(q[1]); if (!by1.some(function (x: Raw) { return x[0] === t; })) by1.push([t, q[2], q[1]]); });      // (what waits for the other table under that name goes by the one that is free now)
    if (by1.length) { PL = by1; var W1 = Object.assign({}, waits); PL.forEach(function (q: Raw) { delete waits[q[0]]; }); PL.forEach(function (q: Raw) { if (W1[q[0]]) waits[pgLow(q[1])] = W1[q[0]]; }); }
    if (PL) { notes.places = PL; [force, figs, held, bide, chose].concat([there]).forEach(function (o) { if ((map.went || (od && od.went)) && [figs, held, bide].indexOf(o) < 0) return; var was = Object.assign({}, o); PL.forEach(function (q: string[]) { delete o[q[0]]; }); PL.forEach(function (q: string[]) { if (was[q[0]]) o[pgLow(q[1])] = was[q[0]]; }); }); } if (by1.length) { notes.called = by1; delete notes.places; }
    if (map && map.names) { var HD: Loose = {}; head.forEach(function (x: string | number) { HD[String(text(x) || "").replace(/\s+/g, " ").slice(0, 60).toLowerCase()] = 1; }); Object.keys(map.names).forEach(function (k) { var a = pgLow(map.names[k].from), b = pgLow(map.names[k].to); if (HD[a] && HD[b]) return; [force, figs, bide, held, there, waits].forEach(function (o) { if (HD[b] && !o[b] && o[a]) o[b] = o[a]; if (HD[a] && !o[a] && o[b]) o[a] = o[b]; }); }); }
    Object.keys(waits).forEach(function (t) { if (waited(t) && !force[t]) { force[t] = waits[t]; chose[t] = 1; } });      // the choice of a column that was away, for one that comes new under its heading, never for one that stood in the source (`pgKept`)
    // `map.month`: the heading of the column that is the month already: it stays the month while it holds days, so days put into a column before it never take the charts' months along
    var monthIs: Raw = (map && map.month) || Object.keys(held).filter(function (t) { return held[t] === "month"; })[0]; if (monthIs) { head.forEach(function (x: string, i: number) { if (mine < 0 && String(text(x) || "").replace(/\s+/g, " ").slice(0, 60).toLowerCase() === String(monthIs).toLowerCase()) mine = i; }); if (mine >= 0) { var M0 = cellsOf(mine); if (!M0.vals.length || !(colKind(String(monthIs), M0.vals, M0.raw, true).dated || daysAmong(M0.vals, dayFirst(M0.vals), true))) mine = -1; } }
    // days with words among them are the month only where no column after them holds nothing but days: the charts' months are those every row has
    var purer = function (j: number) {
      for (var i = j + 1; i < width; i++) { var t: Raw = (text(head[i]) || "").replace(/\s+/g, " ").slice(0, 60), w = force[t.toLowerCase()], c; if (w === "month") return true; if (w || outC(i) || (!ac && skip.indexOf(i) >= 0)) continue; c = cellsOf(i); if (!c.vals.length || !mayDate(t, c.vals)) continue; c = colKind(t, c.vals, c.raw, true); if (c.dated && !c.loose) return true; } return false;
    };
    for (var j: Raw = 0; j < width; j++) {
      tell({ phase: "build", done: Math.floor(j * 700 / width), total: 1000 });      // how far the columns are read: the page says it, so a large sheet's reading never looks like a page that stands still
      if (outC(j) || (!ac && skip.indexOf(j) >= 0)) continue;                     // a column of a sheet with no heading and nothing in it: none of the table
      var label: Raw = LB[j];
      var vals: Raw[] = [], raw: Raw[] = [], sample: Raw[] = [], signs: Raw = !ac && best.nf && best.nf[j] ? [] : null; plain.forEach(function (r: Raw) { var v = given(r, j), t = text(v); if (t !== null) { vals.push(v); raw.push(t); if (signs) signs.push(wears(r, j)); if (sample.length < 3 && sample.indexOf(t) < 0) sample.push(t.slice(0, 40)); } });
      var want = force[label.toLowerCase()] || "", info: Loose = { label: label, sample: sample, kind: "", auto: "", why: "", note: "", filter: false };
      notes.cols.push(info);
      if (!vals.length) {                                            // empty on every row: kept, as a grouping that says so
        info.auto = "dim"; info.note = "empty"; info.kind = want === "off" ? "off" : "dim";
        if (info.kind === "off") { info.why = "chosen"; notes.left.push(label); continue; }
        info.filter = true; cols.push({ j: j, label: label, kind: "dim", info: info, forced: true }); continue;
      }
      var KD = colKind(label, vals, raw, mine >= 0 ? j === mine : monthAt < 0, undefined, signs), low = label.toLowerCase();
      // a source kept while the lines that say its names again were rows: a column those words made a grouping stays one, as if a person had said so, and so no chart loses it; Column kinds says another
      if (pages && !was2 && !PR9 && !(bd && bd.again) && !want && KD.kind !== "dim" && /^(word|days)$/.test(held[low])) want = force[low] = held[low] === "word" ? "word" : "dim";
      if (!KD.dated && (j === mine || held[low] === "days") && daysAmong(vals, KD.df, true)) { KD.dated = true; KD.kind = j === mine ? "month" : "dim"; }      // days in the source are days here, however many words stand among them by now
      if (KD.loose && held[low] === "word") { KD.dated = false; KD.kind = "dim"; } else if (KD.loose && KD.kind === "month" && j !== mine && !force[low] && purer(j)) KD.kind = "dim";
      var eu = KD.eu, dfj = KD.df, dated = KD.dated, auto = KD.kind;
      if (auto === "dim" && !dated && !KD.money && KD.share >= 0.5 && stood[low]) auto = stood[label.toLowerCase()];
      var mixed = auto === "dim" && !dated && KD.two && (figs[low] || (KD.money && /^(sum|avg)$/.test(want))) ? KD.said.slice(0, 4) : null; if (mixed) auto = figs[low] || "dim"; else if (figs[low] && auto !== figs[low] && (auto === "sum" || (auto === "avg" && !KD.per))) auto = figs[low];      // added up or averaged as it stands in the source; per cents are averaged whatever stood
      info.auto = auto; if (KD.two && auto === "dim") info.note = "units";
      var k = want === "word" ? "dim" : want || auto;
      if (k === "month" && monthAt >= 0) k = "dim";                  // one month column: a second one chosen is a grouping
      info.kind = k;
      if (dated) { var seenM: Loose = {}; info.sample = []; vals.forEach(function (v) { var mo = month(v, null, dfj); if (mo && !seenM[mo] && info.sample.length < 3) { seenM[mo] = 1; info.sample.push(mo); } }); }
      if (dated && auto === "dim") info.note = "date";
      if (k === "off") { info.why = "chosen"; notes.left.push(label); continue; }
      if (k === "month" || k === "dim") names1[j] = true;
      if (k === "month") { monthAt = j; df = dfj; cols.push({ j: j, label: label, kind: "month", info: info, own: !!bide[pgLow(label)] || (!!chose[pgLow(label)] && !dated) }); continue; }
      if (k === "sum" || k === "avg") { cols.push({ j: j, label: label, kind: "sum", avg: k === "avg", eu: eu, unit: KD.unit, said: KD.said, mixed: mixed, money: KD.money, info: info, own: !!bide[pgLow(label)] || (!!chose[pgLow(label)] && KD.kind !== "sum" && KD.kind !== "avg") }); continue; }
      info.filter = true;
      cols.push({ j: j, label: label, kind: "dim", info: info, forced: want === "dim" || want === "word", dates: dated && want !== "word" ? dfj : undefined, word: want === "word" });
    }
    var dimsC = cols.filter(function (c) { return c.kind === "dim"; }), sums = cols.filter(function (c) { return c.kind === "sum"; }), mon = cols.filter(function (c) { return c.kind === "month"; })[0] || null;
    var cell = function (r: Raw[], j: number) { var u = CV ? up1(r, j) : undefined; return u !== undefined ? u : j < r.length ? r[j] : null; };      // a cell of a column of names or days: under a merged cell what that one says
    // a column with one value on every row is kept as a grouping that says so ("same on every row"); no column is left out by itself
    var keep: Raw[] = [];
    dimsC.forEach(function (c: Loose) {
      var seen: Loose = {}, n = 0; body.forEach(function (r: Raw[]) { var t = text(cell(r, c.j)) || ""; if (!seen[t]) { seen[t] = 1; n++; } });
      c.n = n; keep.push(c); if (n === 1 && !c.info.note) c.info.note = "same";
    });
    if (!keep.length && !mon) throw Unreadable("This file has nothing to group its rows by: every column is a figure. Add a column that names something.");
    var out: Loose = { title: stem(name).replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 60).replace(/^[a-z]/, function (c) { return c.toUpperCase(); }) || "My file", source: Object.assign({ file: name, rows: body.length }, noted && (od0 || (bestT && bestT.fx)) ? { under: under.map(function (r: string[]) { return noteIn(r).slice(0, 300); }) } : null, pages || was2 ? { again: was2 || lineAs(head0) } : null), dims: {}, cols: [], sums: [], labels: {}, month: mon ? "month" : "", rows: [] };
    var ix: Raw = keep.map(function (c, k) { var key: Raw = "d" + k; out.dims[key] = []; out.cols.push(key); out.labels[key] = c.label; return { key: key, c: c, at: {} }; });
    if (mon) { out.cols.push("month"); out.labels.month = mon.label; }
    sums.forEach(function (c, k) { var key: Raw = "m" + k; out.cols.push(key); out.sums.push(key); out.labels[key] = c.label; if (c.avg) (out.avg = out.avg || []).push(key); if (c.mixed) (out.mixed = out.mixed || {})[key] = { u: c.mixed, w: [] }; else if (c.unit) (out.unit = out.unit || {})[key] = c.said[0]; });
    // the columns stand in the file's own order, in the record as in every row; what groups, the month and what is added up are read from `dims`, `month` and `sums`
    var stand = ix.map(function (d: Loose) { return d.c.j; }).concat(mon ? [mon.j] : [], sums.map(function (c) { return c.j; })), order = stand.map(function (j: number, i: number) { return i; }).sort(function (a: number, b: number) { return stand[a] - stand[b]; }), moved = order.some(function (i: number, k: number) { return i !== k; });
    if (moved) out.cols = order.map(function (i: number) { return out.cols[i]; });
    // the rows where a figure's cell held words and no figure, by the figure's key; a
    // figure with none has an empty list, so a source kept before, which has no list, says nothing
    if (sums.length) { out.words = {}; out.sums.forEach(function (k: string) { out.words[k] = []; }); }
    for (var cu = 0; cu < sums.length && !out.source.currency; cu++) { var said = currencyOf(sums[cu].label); if (said) out.source.currency = said; }     // "Amount" with a sign in brackets: the money's own name says its currency; none: the company's
    // the day each date gave stands in the row after its columns, in the order of `said`, and in no column of its own: what is grouped, drawn and
    // counted is the month as before. A column whose dates are months, or all the first of one, has none
    var days: Raw = (mon ? [{ key: "month", j: mon.j, df: df, own: mon.own }] : []).concat(ix.filter(function (d: Loose) { return d.c.dates !== undefined; }).map(function (d: Loose) { return { key: d.key, j: d.c.j, df: d.c.dates }; }))
      .filter(function (c) { return body.some(function (r: Raw[]) { return c.own ? ownSlot(cell(r, c.j), c.df) !== null : dayIn(slot(cell(r, c.j), c.df, c.key)); }); });
    // how a column's figures are written: one currency, or per cents, on every figure that has a sign is the column's own form, the one the panel's card Number sets (`forms`);
    // with two signs in one column each cell keeps its own words (per cents of several lengths, 25% and 7.5%, each stand as typed), and so does a cell that holds words and no figure ("n/a"): they stand after the columns, as a date's day does
    sums.forEach(function (c: Loose, si) {
      tell({ phase: "build", done: 700 + Math.floor(si * 100 / sums.length), total: 1000 });
      var key: Raw = "m" + si, FF = ask.figForm(c.eu); body.forEach(function (r: Raw[]) {
        var v = given(r, c.j), k = isNum(v) ? wears(r, c.j) : typeof v === "string" ? signIn(v) : ""; if (v === null || v === undefined) return;
        FF.cell(v, k, k.charAt(0) === "p" && c.j < r.length && isNum(r[c.j]) ? +wears(r, c.j).split(" ")[1] : null);
      });
      var E: Raw = FF.end(half(c.j)); if (E.form) (out.forms = out.forms || {})[key] = E.form;
      if (E.words || E.fig > 1 || c.own || (c.mixed && c.money)) days.push({ key: key, j: c.j, fig: E.fig, money: !!(c.mixed && c.money), eu: c.eu, unit: c.unit, own: c.own, form: E.form || null });
      if (c.own) (out.was = out.was || {})[key] = { words: 1 };
    });
    // a grouping's cell that says more than its name: "-", "N/A" or an error, which group as "Not given", and words of more than 120 letters, whose first 120 name the group (`told`,, the point D91)
    ix.forEach(function (d: Raw) { if (d.c.dates === undefined && !d.c.word && body.some(function (r: Raw[]) { return toldIn(cell(r, d.c.j)); })) { days.push({ key: d.key, j: d.c.j, told: 1 }); (out.told = out.told || []).push(d.key); } });
    if (days.length) out.said = days.map(function (c: Loose) { return c.key; });
    var hours = sums.map(function (c) { return !ac && !!best.tm && best.tm[c.j] > 0; });
    // a column whose every figure is an hour or a time taken by its format is written as one (14:30), with its seconds where a cell has some
    sums.forEach(function (c, si) {
      if (!hours[si] || (out.forms || {})["m" + si]) return; var n = 0, secs = false; body.forEach(function (r: Raw[]) { var v = cell(r, c.j); if (!isNum(v)) return; n++; if (Math.round(v * 86400) % 60) secs = true; });
      if (c.own && body.some(function (r: Raw) { var v = cell(r, c.j); return typeof v === "string" && figure(v, c.eu, c.unit) !== null; })) return;      // a column that is words by itself: "1.10" beside 14:30 is no hour
      if (n && best.tm[c.j] >= n) (out.forms = out.forms || {})["m" + si] = secs ? { k: "dur", p: "s" } : { k: "dur" };
    });
    var nomonth = 0, notnum = 0, seenDays: Raw[] = [];      // `seenDays`: how each day of a month that is words by itself was written
    body.forEach(function (r: Raw[]) {
      if (!(out.rows.length & 8191)) tell({ phase: "build", done: 800 + Math.floor(out.rows.length * 200 / body.length), total: 1000 });      // and how far its rows are made
      var row: Raw = ix.map(function (d: Loose) { var v0 = cell(r, d.c.j); var t = (d.c.dates !== undefined ? month(v0, null, d.c.dates) : null) || named0((d.c.word && v0 != null ? String(v0).replace(/\s+/g, " ").trim() : null) || text(v0)) || "Not given"; t = t.slice(0, 120); if (!has(d.at, t)) { d.at[t] = out.dims[d.key].length; out.dims[d.key].push(t); } return d.at[t]; });
      if (mon) { var m = month(cell(r, mon.j), null, df); if (m === null) nomonth++; row.push(m || ""); }
      sums.forEach(function (c, si) { var v = given(r, c.j), x = figure(v, c.eu, c.unit); if (x === null && typeof v === "string" && /%\s*$/.test(v)) x = number(v.replace(/%\s*$/, ""), c.eu); if (c.mixed) { x = null; out.mixed["m" + si].w.push(c.money ? coinWord(v, wears(r, c.j)) : sized(v, c.eu)); } else if (x === null && saysIn(v) && text(v) !== null) { notnum++; out.words["m" + si].push(out.rows.length); } row.push(x === null ? null : entire(x)); });      // an empty cell is kept as no value (null), never 0 (plan)
      if (moved) { var as = row; row = new Array(as.length); for (var o1 = 0; o1 < order.length; o1++) row[o1] = as[order[o1]]; }
      days.forEach(function (c: Loose) { if (c.own && !c.fig) { var w1 = cell(r, c.j), t1 = ownSlot(w1, c.df); if (typeof t1 === "number" && typeof w1 === "string") seenDays.push([out.rows.length, t1, clean(w1), row.length]); row.push(t1); return; } row.push(c.told ? toldIn(cell(r, c.j)) : c.money ? coinWord(given(r, c.j), wears(r, c.j)) : c.fig ? figSaid(given(r, c.j), wears(r, c.j), c) : slot(cell(r, c.j), c.df, c.key)); });      // words that are no day stay in its place
      out.rows.push(row);
    });
    if (mon && mon.own) { var OD: Raw = ownDays(seenDays); seenDays.forEach(function (q) { if (OD.rows[q[0]]) out.rows[q[0]][q[3]] = q[2]; }); (out.was = out.was || {}).month = OD.days ? { words: 1, days: OD.days } : { words: 1 }; }
    var chosen: Loose = {}; notes.cols.forEach(function (c: Loose) { var t = c.label.toLowerCase(); if (force[t] && (force[t] !== c.auto || KC.other[t])) chosen[c.label] = force[c.label.toLowerCase()]; });
    if (Object.keys(chosen).length) out.kinds = chosen;              // kept with the page: a newer file is read with the same choices
    if (count) out.counted = 1;                                      // so is the switch that counts the title and total rows
    notes.dims = keep.map(function (c) { return c.label; }); notes.sums = sums.map(function (c) { return c.label; }); notes.month = mon ? mon.label : ""; notes.nomonth = nomonth; notes.notnum = notnum;
    // a workbook's formulas, handed on with where the table came from in its sheet, so each is said anew for where its cells stand here
    // (sources.formulas): the sheet's row of the headings and of each kept row, the sheet's column of each column of the table. Months
    // written across the columns are laid another way: their formulas keep the file's figures
    // The sheet as it is: `notes.at`
    // says where the table stands in its sheet ({ rows: the sheet's row of the headings, then of each kept row; cols: the sheet's column of
    // each column of the table; n, m: how many rows and columns the sheet holds }), `notes.outside` every cell of the sheet that is no cell of the
    // table's own rows, by its address ([the sheet's row, its column, its word]: a title, rows above the headings, a total row, a second
    // table, what stands beside; in the row of headings, a cell over no column of the table). Table and `outside` together are the whole sheet.
    // Months across the columns (a summary printed on a sheet): the table for charts is the list they
    // are turned into, made beside the sheet, never in its place: the sheet's own words are handed as they stand (`grid`), with its formulas
    if (bestT && bestT.fx && ac) {
      var ex = extentOf(whole0); notes.grid = gridOf(whole0, ex.n, ex.m, ex.back, (TI >= 0 && bestT.of.get(head0)) || head0); if (whole0.fx.length) notes.fm = { list: fmList(whole0), rows: [], cols: [] };
    }
    if (bestT && bestT.fx && !ac) {
      var ofRow = new Map(), no = whole0.no || null, headS = (TI >= 0 && bestT.of.get(head)) || head, byKey: Loose = {}; bestT.forEach(function (r: Raw[], i: number) { ofRow.set(r, i); });
      var rowNo = function (r: Raw[]) { var i = ofRow.get(r); return i == null ? -1 : no ? no[i] : i; };
      ix.forEach(function (d: Loose) { byKey[d.key] = d.c.j; }); if (mon) byKey.month = mon.j; sums.forEach(function (c, k) { byKey["m" + k] = c.j; });
      var atR = [rowNo(head)].concat(body.map(rowNo)), atC = out.cols.map(function (k: string) { return byKey[k]; }), inR = new Set(atR), inC = new Set(atC), outside: Raw[] = [], nn = 0, mm = 0;
      whole0.forEach(function (r: Raw[], i: number) { var sr = no ? no[i] : i, tr = inR.has(sr); (r || []).forEach(function (v: Raw, c: number) { if (v == null || v === "") return; if (sr + 1 > nn) nn = sr + 1; if (c + 1 > mm) mm = c + 1; if (!(tr && inC.has(c))) outside.push([sr, c, typeof v === "string" ? v : String(v)]); }); });
      (whole0.aside || []).forEach(function (q: Raw) { outside.push([q[0], q[1], typeof q[2] === "string" ? q[2] : String(q[2])]); if (q[0] + 1 > nn) nn = q[0] + 1; if (q[1] + 1 > mm) mm = q[1] + 1; });      // a summary beside the table: left out of the table, there in the sheet
      notes.at = { rows: atR, cols: atC, n: nn, m: mm }; if (outside.length) notes.outside = outside;
      // the sheet's own words, a row for each of its rows that holds something (`grid`: { rows, at: the sheet's row of each, head: which of them is the row of headings }): what a sheet started empty keeps as `typed`
      var back = new Map(); (whole0.aside || []).forEach(function (q: Raw) { back.set(q[0] + "," + q[1], q[2]); });
      // a column of the table that is no column of dates is grouped by its cells' own words: its days stay as they are read ("2026-02-09"), so a save finds the same names again
      var plainCol: Loose = {}; out.cols.forEach(function (k: string) { if ((out.said || []).indexOf(k) < 0) plainCol[byKey[k]] = 1; });
      if (TI >= 0) whole0.forEach(function (r: Raw[], i: number) { ofRow.set(r, i); }); var span9 = TI >= 0 ? [TB.list[TI].c0, TB.list[TI].c1] : null, atop = function (r: Raw[], c: number) { return r === headS && (!span9 || (c >= span9[0] && c <= span9[1])); };
      notes.grid = gridOf(whole0, nn, mm, back, headS, given, function (c: number, r: Raw[]) { return atop(r, c) || (plainCol[c] && inR.has(rowNo(r))); }, span9);
      // a cell with a formula that answers a per cent wears it (`nf`), so its result is kept as the table reads it; never a whole column: a plain 5 or a day in it would read as 5 %
      var nf1: Raw[] = []; whole0.fx.forEach(function (q: Raw[]) { var r = whole0[q[0]], p = r && !atop(r, q[1]) && isNum(r[q[1]]) && !half(q[1]) ? wears(r, q[1]) : ""; if (p.charAt(0) === "p") nf1.push([no ? no[q[0]] : q[0], q[1], { k: "pct", d: +p.split(" ")[1] || 0 }]); });
      if (nf1.length) notes.grid.nf = (notes.grid.nf || []).concat(nf1);
      if (whole0.fx.length) notes.fm = { list: fmList(whole0), rows: atR, cols: atC };
    }
    // what the sheet holds, for the window that asks and for the source's page: `notes.tables` { at: which is read (-1: the sheet as one), sure, h: its row of names, by its place among the rows that hold something, list: [{ line: of its names, cell: its first name's address, names, rows }] };
    // `source.table` what the next file and a Save find it again by, with its box among the sheet's rows that hold something, for whatever reads the kept sheet; `source.tables` the list, where the page can read the sheet again
    if (TB) {
      var ord: Raw[] = [], k9 = 0, back9 = notes.grid && notes.grid.at.length ? new Map(notes.grid.at.map(function (x: number, i: number) { return [x, i]; })) : null, sr9 = function (i: number) { return whole0.no ? whole0.no[i] : i; }; whole0.forEach(function (r: Raw[], i: number) { ord[i] = k9; if (r && !blank(r)) k9++; });
      var ix9 = function (i: number) { var x = back9 && back9.get(sr9(i)); return x === undefined || !back9 ? ord[i] : x; }, lt = function (c: number) { var w = ""; for (c += 1; c > 0; c = Math.floor((c - 1) / 26)) w = String.fromCharCode(65 + (c - 1) % 26) + w; return w; };
      var K9 = PR9, was9 = (od1 ? (od1.source || {}).tables : K9 ? K9.tables : null) || {}, know = od1 || K9, was1 = function (i: number) { var id = from9 ? from9[i] : null; return id === null || !KN ? null : know && id >= 0 ? was9.list[id] : KN.l.filter(function (k: Raw) { return k.id === id; })[0]; }, hows = TB.list.map(function (x: Loose, i: number) { var o = was1(i); return know ? howKept(o && o.how ? o : null, whole0, x, od1) : howOf(whole0, x); }), lines9 = TB.list.map(function (x: Loose, i: number) { return was1(i); }).map(function (x: Raw) { return x && (x.line || (know && x.forms)) ? Object.assign({}, x.line ? { line: x.line } : null, know && x.forms ? { forms: x.forms } : null) : null; });
      // how many rows a table that is not counted has: what this same reader counts of it once it is pressed (its line of names, its notes, its totals, months across it), so the count said is the count one gets; at a Save as the page will read it, by the kept sheet
      var rowsOf9 = function (x: Loose, i: number) {
        var m9 = Object.assign({}, map0, { table: i, told: TB, head: null, count: count }, lines9[i] && lines9[i].line ? { line: lines9[i].line } : null); if (od1) { delete m9.old; delete m9.at; delete m9.line; if (lines9[i] && lines9[i].line) m9.line = lines9[i].line; }
        try { return anyRead(name, kind, [whole0], m9, true).rows; } catch (e: Raw) { if (!e || !e.unreadable) throw e; return 0; }
      };
      var spotOf = function (x: Loose, i: number) { var o = know && was1(i), p = o && (o.spot || (o.box && [o.box[4], o.box[2], o.box[3]])); return p && (p[0] !== sr9(x.h) || p[1] !== x.c0) ? { spot: p } : null; };      // where its file has it, once a Save moved it
      notes.tables = { at: TI, sure: TB.sure, h: ix9(whole0.indexOf((TI >= 0 && bestT.of.get(head0)) || head0)), list: TB.list.map(function (x: Loose, i: number) {
        var o9 = Object.assign({ box: [sr9(x.r0), sr9(x.r1), x.c0, x.c1, sr9(x.h)], keys: howKeys(whole0, x), how: hows[i].how }, hows[i].odd.length ? { odd: hows[i].odd } : null, hows[i].file ? { file: hows[i].file } : null, spotOf(x, i), lines9[i]);
        if (i === TI) return Object.assign({ cell: lt(x.c0) + (lineOf0(whole0, x.h) + 1), names: notes.cols.map(function (c: Loose) { return c.label; }), rows: notes.rows }, o9);
        return Object.assign({ cell: lt(x.c0) + (lineOf0(whole0, x.h) + 1), names: labelsOf(whole0[x.h], x.c1 + 1).slice(x.c0), rows: rowsOf9(x, i) }, o9);
      }) }; 
      var sep9 = K9 || was9.list ? was9.sep : od1 ? (bookOf(od1) ? null : ",") : kind === "text" ? whole0.sep || "" : null, set9 = know ? was9.set : whole0.set; if (sep9 != null) notes.tables.sep = sep9; if (set9 && set9.length) notes.tables.set = set9;
      if (TI >= 0) { var b9 = TB.list[TI], by9 = (map0 && map0.table != null) || (from9 && from9[TI] === KN.own && ((kept8 && kept8.by) || KN.held)); out.source.table = { names: b9.names.slice(0, 60), beside: TB.list.filter(function (x: Loose) { return x !== b9 && x.names.length; }).map(function (x: Loose) { return x.names.slice(0, 60); }), c: [b9.c0, b9.c1], r: [ix9(b9.r0), ix9(b9.r1)], h: ix9(b9.h) }; if (by9) out.source.table.by = 1; if (own9) Object.assign(out.source.table, as9()); } else if ((map0 && map0.table != null) || (kept9 && kept9.whole)) out.source.table = { whole: 1 };
      if (notes.grid || od1 || (map0 && map0.table != null && !file)) out.source.tables = notes.tables;
    }
    if (KN) notes.met = { from: TB ? from9 : [], here: one9 !== null && one9 === KN.cur ? one9 : null, names: low9, own: map0 && map0.table != null ? (TI >= 0 ? from9[TI] : null) : KN.held || (map0 && map0.still) || (KN.own === KN.cur && kept9 && kept9.by) ? KN.own : null };      // for `pgAlign`: which table each one is, which one the file is alone, and which one a person pressed
    // the table a person pressed is not on this sheet: it is remembered by its names alone (`away`; by those of now where the file is that table alone), so the next file that has it is read by it again
    if (map0 && map0.still) { kept9 = map0.still; own9 = null; }
    if (TI < 0 && kept9 && kept9.by && kept9.names && !(map0 && map0.table != null)) out.source.table = Object.assign({ names: own9 && !TB ? own9.map(function (q: Raw) { return q[0]; }) : kept9.names, beside: kept9.beside || [], by: 1, away: kept9.away || 1 }, own9 ? as9() : kept9.as ? { as: kept9.as } : null); else if (TI < 0 && kept9 && kept9.whole && !(map0 && map0.table != null)) out.source.table = { whole: 1 };
    // which line the names are in, said where the rule was left or both lines may hold them: `notes.names` { at, line, names, rows, is: the line as a source keeps it, row: 1 for a sheet's or a table's row }, and with it where it is to be
    // asked `others`, the same of the other line (seldom two), read the same way, and `over`: the file's rows down to the names in force, for a source that is read again on its own page
    // (a kept sheet's line by the names its file gave: the next file has them, whatever was typed over them since)
    var line9 = best[hi], h9 = PR9 && TB ? whole0.indexOf((TI >= 0 && bestT.of.get(line9)) || line9) : -1; if (h9 >= 0) line9 = line9.map(function (v: Raw, c: Raw) { var i = -1, w = pgLow(text(v)); TB.list.forEach(function (x: Raw, j: Raw) { if (x.h === h9 && c >= x.c0 && c <= x.c1) i = j; }); return i < 0 || !w ? v : ask.pgFile(PR9.tables.list[i], w) === w ? v : ask.pgFile(PR9.tables.list[i], w); });
    if (two) notes.line = lineKept(line9, !quiet && (two.few || (asked && hi > 0)));
    if (two && !(map && map.once) && (asked || hi !== two.was)) {
      var says = function (at: number, nt: Loose) { var x: Loose = { at: RH ? RH[at] : at, line: lineOf([best[at]])[0], names: nt.cols.map(function (c: Loose) { return c.label; }), rows: nt.rows, is: lineKept(best[at], two.few || at > 0) }; if (kind !== "text") x.row = 1; if (nt.places) x.places = nt.places; return x; }, lines = [two.at].concat(two.others);
      notes.names = says(hi, notes);
      if (asked && lines.indexOf(hi) >= 0) {
        notes.names.others = []; lines.forEach(function (at) { if (at !== hi) try { notes.names.others.push(says(at, anyRead(name, kind, tables, Object.assign({}, map0, { head: RH ? RH[at] : at, once: 1 }), file).notes)); } catch (e: Raw) { if (!e || !e.unreadable) throw e; } });
        if (!notes.names.others.length) delete notes.names.others; else if (!ac) notes.names.over = best.slice(0, hi + 1).map(function (r: Raw[]) { return r.map(function (c: string | number | null) { return c == null ? "" : String(c); }); });
      }
      if (!notes.names.others && hi === two.was) delete notes.names;
    }
    // a row of figures over figures read as the names with nothing to ask (a file with no names at all, "30, 60, 90"): said, never in silence. `notes.named`: as `notes.names`; not said again of a line the source keeps
    if (two && !notes.names && !ac && !(map && (map.once || map.line)) && figured(head, best.slice(hi + 1, hi + 201), width)) notes.named = { at: hi, line: lineOf([best[hi]])[0], names: notes.cols.map(function (c: Loose) { return c.label; }), rows: notes.rows };
    if (notes.named && kind !== "text") notes.named.row = 1;
    if (notes.named && RH) notes.named.at = RH[hi];
    return { data: out, notes: notes };
  }
  return {
    pgStood, byFile, tablesKnown, tablesNow, pgBides, readOnce, leftOut, signOf, toldIn, named0, flag, blank, stem, A_KINDS, totalWord, rowsOut,
    saysNames, colKind, mayDate, rated, kindOf, namesAt, wordAt, wideOf, figCols, twoHeads, linesOf, sameLine, kindOfForm, keptIn, isoOf, sizeOf,
    sheetOnly, anyRead,
  };
}
