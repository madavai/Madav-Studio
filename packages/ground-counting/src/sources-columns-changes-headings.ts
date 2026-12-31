// The rules of a data source that count: its own columns (a group, a range, a figure worked out, a formula's column) and how each is totalled, what a save of its sheet
// changed, which row is its headings, an answer that fills several cells, a short summary, and its health. Values in, values out: no page, no store.
// The rules ask each other as one closed set; what stays with the data source and the page is handed in once (`ask`), and asked each time, for some of it comes later.

type Loose = Record<string, any>;                                    // a kept record, a column of one's own, a sheet: as it lies in the store
type Rows = readonly (readonly unknown[])[];
// A division's two columns, and what their totals (`n`, `m`) and a sheet's cells (`sn`, `sm`) are multiplied and divided by; `each`: a list of single rows shows it.
export interface Division { a: string; b: string; n: number; m: number; sn: number; sm: number; each?: number }
export interface Edits { cells: number; rows: number; cols: number; out: { rows: number; cols: number }; in: { rows: number; cols: number }; at?: [string, string, number][] }
export interface Pairs { pairs: [number, number][]; out: number; in: number }
export interface Brief { rows: number; by: string; figs: Record<string, { label: string; total: number; top: [string, number][] }> }
type Fill = [row: number, column: number, rows: number, columns: number];
type Says = string | { own: string };
type Part = { u: string[]; d: string[]; n: number; m: number };                     // a part of a formula: the columns over and under the line, and its plain numbers

export interface SourceAsk {
  ownKey(column: Loose): string; keyNow(d: Loose, key: string): string | null | undefined; renamed(d: Loose): Loose; fmStands(d: Loose, column: Loose): boolean; perKept(d: Loose, key: string): boolean; written(name: unknown): string;
  page(): boolean; rated(name: string, o: { op: unknown; two: boolean; amount: boolean }): boolean;      // is the reader's rule of a rate there, and what it says of a name
  signed(name: unknown): unknown; namesAt(rows: Rows): number;                                            // is a name written with a sign of money; the row a file's reader takes for the headings
  wides(): boolean; wide(formula: unknown): boolean; before(formula: unknown): boolean; colAZ(column: number): string;
  first(groupings: { k: string; n: number }[], rows: number): string; once<T>(rows: unknown, key: string, make: () => T): T;
  datarules(): { check(table: Loose, checks: unknown): unknown; clean(checks: unknown): unknown[]; health(issues: unknown): unknown } | null;
}

export function sourcesRules(ask: SourceAsk) {
  function holds(o: unknown, k: string): boolean { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function text(v: unknown, n: number): string { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function isCut(v: any): boolean { return !!v && typeof v === "object" && !Array.isArray(v) && v.n >= 0 && v.parts >= 0; }
  var TOTS: Record<string, number> = { sum: 1, avg: 1 };      // the two kinds of a figure: what a person can choose for one of their own
  // ---- the reader's own columns and the links, in words (step DA3c1)
  // named in the language they were made in (`l`, kept with the column as `nl`; step LN1, decision 6149), so a chart, a filter and a file say the same names
  var RANGES: Record<string, string[]> = { en: ["Below $1", "$1 to $2", "$1 and above"], fr: ["Moins de $1", "$1 à $2", "$1 et plus"], es: ["Menos de $1", "$1 a $2", "$1 y más"] };
  function ranges(e: readonly number[], l?: unknown): string[] {
    var W = RANGES[l === "fr" || l === "es" ? l : "en"]!, f = function (i: number, a: number, b?: number) { return W[i]!.replace("$1", e[a]!.toLocaleString("en-US")).replace("$2", b == null ? "" : e[b]!.toLocaleString("en-US")); }, out = [f(0, 0)];
    for (var j = 1; j < e.length; j++) out.push(f(1, j - 1, j)); out.push(f(2, e.length - 1)); return out;
  }
  // whether a calculated column is averaged: the reader's one rule, told what the column is made of (step RF2); never what it holds, so it says the same before its rows are read
  // A column of a formula by the same rule (step OE1c): two figures and a sign as the older window's, a larger one by its name alone; a name the app proposed ("From Price and Units") says nothing of it
  var PLAINF = /^=\{([^{}<:^]+)\}([-+*/])(?:\{([^{}<:^]+)\}|\(?-?\d+(?:\.\d+)?%?\)?)$/, OURS = /^(From|D\u2019apr\u00e8s|A partir de|Running total of|Total cumul\u00e9 de|Total acumulado de|Share of|Part de|Parte de) /;
  // What a person chose for it comes first (step R-Total-1, decision 10205): the column's Kind, kept by its key in the source's look (`tot`), so a rename, a changed formula and a newer file leave it, and a step of Undo takes it back
  function chosen(c: Loose, d: Loose | null | undefined): string { var t = d && d.look && d.look.tot, k = ask.ownKey(c); return t && holds(t, k) && TOTS[t[k]] === 1 ? t[k] : perMade(d, k) ? "avg" : ""; }
  function hand(c: Loose, d: Loose | null | undefined): boolean { var t = d && d.look && d.look.tot, k = ask.ownKey(c); return !!t && holds(t, k) && TOTS[t[k]] === 1; }      // (a per cent put on a division is its form alone: it stays the total by the total, step R-Total-3)
  // A column of figures made a per cent as a whole is averaged from that act on, as one whose cells a file writes in per cent is (step R-Total-2, the point F459, decision 10235). The look notes the act (`per`: { its key: 1 }) and
  // nothing else says it: a file's column has it in `avg` by `IN.page.noted`, one's own by `isRate`, so whatever draws on the source reads one value. A kind chosen by hand is a person's, and the act and it never stand together
  function perOf(d: Loose | null | undefined, k: string): number { var p = d && d.look && d.look.per; return p && holds(p, k) ? p[k] : 0; }
  function perMade(d: Loose | null | undefined, k: string): boolean { return (perOf(d, k) & 1) === 1; }
  // whether a person chose the kind of a column of figures; what Add wrote down is nobody's choice (2 of the note). A choice is led to the heading its column has now by the reader (`pgChose`), so `kinds` alone says it
  function handKind(d: Loose | null | undefined, k: string): boolean { var h = d && d.kinds, t = d && d.look && d.look.tot, l = String(((d || {}).labels || {})[k]); return !!(h && holds(h, l) && !(perOf(d, k) & 2)) || !!(t && holds(t, k)); }
  function isRate(c: Loose, d: Loose, deep?: number): boolean {
    var IN = ask.page(), own = chosen(c, d), adds = function (k: string): boolean { var o = (d.calc || []).filter(function (x: Loose) { return x && x !== c && x.id && x.name && ask.ownKey(x) === k; })[0]; return !k || (o ? (deep || 0) > 20 || !isRate(o, d, (deep || 0) + 1) : (d.avg || []).indexOf(ask.keyNow(d, k) || k) < 0); }, m;
    if (own || c.is === "avg" || c.avg) return own !== "sum";
    if (c.kind === "fm") { m = PLAINF.exec(c.fm); if (!m && OURS.test(c.name)) return false; c = m ? { name: c.name, op: m[2], a: m[1], b: m[3] || "" } : { name: c.name }; }
    return !!IN && ask.rated(String(c.name), { op: c.op, two: !!c.b, amount: adds(c.a) && adds(c.b) });
  }
  // ---- a column of one's own that is one division (step R-Total-3, the point F421, decision 10262): its total is the total of what stands over the line by the total of what stands under it, both over the rows in
  // which the column itself has a figure. One division: one column that adds up by one column that adds up, a plain number beside it only multiplying or dividing (times 100). `ratio(text)` reads a kept formula
  // -> { a, b: the two columns, n, m: times n, by m }, null for any other
  function ratio(text: unknown): { a: string; b: string; n: number; m: number } | null {
    var T = String(text == null ? "" : text).replace(/^\s*=/, "").match(/\s*(\{[^{}<:^]+\}|\d+(?:\.\d+)?(?:[eE][-+]?\d+)?|[-+*\/()%]|\S)/g) || [] as string[], i = 0, bad = false, X: Part;
    T = T.map(function (t) { return t.trim(); });
    function times(x: Part, y: Part, by: boolean): Part { return { u: x.u.concat(by ? y.d : y.u), d: x.d.concat(by ? y.u : y.d), n: x.n * (by ? y.m : y.n), m: x.m * (by ? y.n : y.m) }; }
    function one(): Part {
      var t = T[i++], x: Part; if (t === "-" || t === "+") { x = one(); if (t === "-") x.n = -x.n; return x; } if (t === "(") { x = many(); if (T[i++] !== ")") bad = true; }
      else if (t && t.charAt(0) === "{") x = { u: [t.slice(1, -1)], d: [], n: 1, m: 1 }; else if (t && /^\d/.test(t)) x = { u: [], d: [], n: +t, m: 1 }; else { bad = true; return { u: [], d: [], n: 1, m: 1 }; }
      while (T[i] === "%") { i++; x.m *= 100; } return x;
    }
    function many(): Part { var x = one(), t: string | undefined; while (!bad && (T[i] === "*" || T[i] === "/")) { t = T[i++]; x = times(x, one(), t === "/"); } return x; }
    X = many(); return bad || i !== T.length || X.u.length !== 1 || X.d.length !== 1 || !X.n || !X.m || !isFinite(X.n) || !isFinite(X.m) ? null : { a: X.u[0]!, b: X.d[0]!, n: X.n, m: X.m };
  }
  // the division a column of one's own is (`c`) where nobody chose its Kind and both its sides add up: { a, b: the two columns' keys now, n, m: what their totals are multiplied and divided by; sn, sm: the same of
  // the cells a sheet shows, which writes 25% where the record keeps 25 }; null for any other column, which is as it was
  function divided(c: Loose | null | undefined, d: Loose | null | undefined, deep?: number, any?: boolean): Division | null {      // `any`: whatever Kind was chosen for it
    if (!c || !d || (c.kind !== "calc" && c.kind !== "fm") || c.is === "dim" || (deep || 0) > 20 || (!any && hand(c, d))) return null;
    var q: any = c.kind === "fm" ? ratio(c.fm) : c.op === "/" && c.b ? { a: c.a, b: c.b, n: 1, m: 1 } : null, k = 1; if (!q) return null;
    var own = function (y: string): Loose | undefined { return (d.calc || []).filter(function (x: Loose) { return x && x !== c && x.id && x.name && ask.ownKey(x) === y; })[0]; }, sums = d.sums || [];
    var side = function (y: string): string | null { var o = own(y), z: string; if (o) return (o.kind === "calc" || o.kind === "fm") && o.is !== "dim" && !divided(o, d, (deep || 0) + 1) && !isRate(o, d) ? y : null; z = ask.keyNow(d, y) || y; return sums.indexOf(z) >= 0 && (d.avg || []).indexOf(z) < 0 && !(d.mixed || {})[z] ? z : null; };
    q = { a: side(q.a), b: side(q.b), n: q.n, m: q.m, sn: q.n, sm: q.m }; if (!q.a || !q.b) return null;
    // (a file's per cent is kept as it is written, 25 for 25%: a formula reads it as a quarter, the older window's column as 25)
    if (!own(q.a) && ask.perKept(d, q.a)) { if (c.kind === "fm") q.m *= 100; else q.sn *= 100; } if (!own(q.b) && ask.perKept(d, q.b)) { if (c.kind === "fm") q.n *= 100; else q.sm *= 100; } return q;
  }
  function derive(d: Loose): Loose {
    d = ask.renamed(d);      // a column renamed is shown by its name (step DA3h)
    var calc = (d.calc || []).filter(function (c: Loose) { return c && c.id && c.name; }); if (!calc.length) return d;
    var C: Record<string, number> = {}; d.cols.forEach(function (n: string, i: number) { C[n] = i; });
    // a head alone (step DA3p2b: its rows not read yet) gives the columns, their names and kinds, and no row: its count stays as it is
    var all = Array.isArray(d.rows), each = function (fn: (row: any[]) => void) { if (all) out.rows.forEach(fn); };
    var days = Array.isArray(d.said) && d.said.length ? d.said : null, w = d.cols.length;      // the days stand after the columns, one's own among them (step IN2)
    var out: Loose = { title: d.title, source: d.source, dims: {}, cols: d.cols.slice(), sums: d.sums.slice(), labels: {}, month: d.month, rows: all ? d.rows.map(function (r: unknown[]) { return days ? r.slice(0, w) : r.slice(); }) : d.rows, links: d.links, own: {} }, k; if (d.words) out.words = d.words; if (d.filed) out.filed = Object.assign({}, d.filed);
    // what the file's figures are and which groupings are filters go along unchanged (plan step NF1): an averaged figure stays
    // averaged, a filter switched off stays off; a column of one's own adds up, but where its name says a rate it is averaged, by the reader's own rule (step RF2, decision 9906)
    if (Array.isArray(d.avg)) out.avg = d.avg.slice(); if (d.mixed) out.mixed = d.mixed;
    if (Array.isArray(d.filters)) out.filters = d.filters.slice(); if (d.face) out.face = Object.assign({}, d.face); if (d.look && d.look.mine) out.mine = d.look.mine;
    for (k in d.dims) out.dims[k] = d.dims[k]; for (k in d.labels) out.labels[k] = d.labels[k];
    var rate = function (c: Loose, key: string) { var q = divided(c, d); if (q || divided(c, d, 0, true)) (out.divs = out.divs || {})[key] = 1; if (q) { (out.over = out.over || {})[key] = q; if (!isRate(c, d)) q.each = 1; } if (q || isRate(c, d)) out.avg = (out.avg || []).concat([key]); };      // a division is among those that never add up, and says what its total is made of; `each`: by its name it is no rate, so a list of single rows shows it (PORTAL.figures.each)
    calc.forEach(function (c: Loose) {
      var key = ask.ownKey(c), i: number, j: number, names: string[], at: any;
      if (c.kind === "group" && d.dims[c.of]) {
        i = C[c.of]!; names = []; at = {};
        var to = (Array.isArray(d.dims[c.of]) ? d.dims[c.of] : []).map(function (v: string) { var n = c.map && Object.prototype.hasOwnProperty.call(c.map, v) ? c.map[v] : c.rest || v; if (!Object.prototype.hasOwnProperty.call(at, n)) { at[n] = names.length; names.push(n); } return at[n]; });
        if ((d.face || {})[c.of] === 1 && !c.rest && !Object.keys(c.map || {}).some(function (v) { return ask.signed(c.map[v]); })) out.face[key] = 1;      // what stands in no group keeps its own name (step KN1)
        out.dims[key] = names; each(function (r) { r.push(to[r[i]]); });
      } else if (c.kind === "band" && C[c.of] != null && d.sums.indexOf(c.of) >= 0 && c.edges && c.edges.length) {
        i = C[c.of]!; var e = c.edges, none = -1; names = ranges(e, c.nl);      // a cell with no figure stands in no range, never in the one a nought falls in (step OE1c, F350): under "Not given", after them, where there is one
        out.dims[key] = names; each(function (r) { var x = r[i], b = 0; if (x == null) { if (none < 0) none = names.push("Not given") - 1; r.push(none); return; } while (b < e.length && x >= e[b]) b++; r.push(b); });
      } else if (c.kind === "calc" && C[c.a] != null && (c.b ? C[c.b] != null : typeof c.num === "number")) {
        i = C[c.a]!; j = c.b ? C[c.b]! : -1;
        each(function (r) { var a = r[i], b = j < 0 ? c.num : r[j], v = c.op === "+" ? a + b : c.op === "-" ? a - b : c.op === "*" ? a * b : b ? a / b : null; r.push(a == null || b == null || v === null ? null : Math.round(v * 10000) / 10000); });      // an empty cell gives no value (NF1), nor does a division by nothing (step RF2, decision 9909); 0 divided by 5 is 0
        out.sums.push(key); rate(c, key);
      } else if (c.kind === "fm" && ask.fmStands(d, c)) {      // (step OE1) its values as they were worked out: words a grouping, figures added up or averaged
        var l = d.made && Array.isArray(d.made[c.id]) ? d.made[c.id] : []; i = 0;
        if (c.is === "dim") { names = []; at = new Map(); each(function (r) { var v = l[i++]; v = v == null || v === "" ? "Not given" : String(v); j = at.get(v); if (j === undefined) { at.set(v, j = names.length); names.push(v); } r.push(j); }); out.dims[key] = names; }
        else { each(function (r) { var v = l[i++]; r.push(typeof v === "number" ? v : null); }); out.sums.push(key); rate(c, key); if (c.is === "avg") (out.filed = out.filed || {})[key] = c.name + " %"; }      // written as a per cent: so it is in a chart, averaged or, where a person chose it, added up
      } else return;
      out.cols.push(key); out.labels[key] = c.name; out.own[key] = c.id;
      if (out.filters && out.dims[key]) out.filters.push(key);      // a grouping of one's own starts as a filter, as every grouping does
    });
    // (a side that is not in the table after all: its column is averaged, never divided by nothing)
    Object.keys(out.over || {}).forEach(function (k) { if (out.sums.indexOf(out.over[k].a) < 0 || out.sums.indexOf(out.over[k].b) < 0) delete out.over[k]; }); if (out.over && !Object.keys(out.over).length) delete out.over;
    if (days) { out.said = days; if (d.told) out.told = d.told; if (all) d.rows.forEach(function (r: unknown[], i: number) { for (var j = 0; j < days!.length; j++) out.rows[i].push(r[w + j]); }); }
    return out;
  }
  function links(d: Loose | null | undefined, at: unknown): { id: string; text: string }[] {
    var C: Record<string, number> = {}, said: { id: string; text: string }[] = []; d = d || {}; (d.cols || []).forEach(function (n: string, i: number) { C[n] = i; });
    (d.links || []).forEach(function (l: Loose) {
      var o = l && typeof at === "function" ? at(l.to) : null; if (!o || C[l.a] == null || !d!.dims[l.a] || !o.dims || !o.dims[l.b]) return;
      said.push({ id: l.id, text: text((d!.labels || {})[l.a], 120) + " \u2192 " + text(o.title, 120) });
    });
    return said;
  }
  // ---- what a save of the sheet changed, its headings, and an answer that fills several cells
  // two lists of words set side by side, walked once: where they part, the nearest place they meet again says what happened between
  // (so many taken out of the first, so many put into the second, or so many that read otherwise in both); where they never meet
  // again the rest is set side by side by place. -> { pairs: [[i, j]], out, in }
  function beside(a: readonly string[], b: readonly string[]): Pairs {
    var n = a.length, m = b.length, i = 0, j = 0, pairs: [number, number][] = [], res = { pairs: pairs, out: 0, in: 0 }, d: number, t: number, hit: number;
    while (i < n && j < m) {
      if (a[i] === b[j]) { pairs.push([i++, j++]); continue; }
      hit = 0;
      for (d = 1; !hit && (i + d < n || j + d < m); d++) {
        if (i + d < n && a[i + d] === b[j]) hit = 1; else if (j + d < m && a[i] === b[j + d]) hit = 2; else if (i + d < n && j + d < m && a[i + d] === b[j + d]) hit = 3;
        if (hit) break;
      }
      if (hit === 1) { res.out += d; i += d; } else if (hit === 2) { res.in += d; j += d; }
      else { if (!hit) d = Math.min(n - i, m - j); for (t = 0; t < d; t++) pairs.push([i + t, j + t]); i += d; j += d; }
    }
    res.out += n - i; res.in += m - j;
    return res;
  }
  //   edits(before, after) -> { cells, rows, cols, out: { rows, cols }, in: { rows, cols } }: what a save of the sheet changed. Both
  //     are cells as rows of words, row 0 the headings. A column is the same by its heading, a row by its words in the columns both
  //     have; a row or a column taken out or put in counts once (`rows`, `cols`: both ways added up), never as its cells; `cells`
  //     the cells that read otherwise in the rows and columns both have (a heading written anew is one).
  //     `at` (step DC2; only where a cell changed): [[the column's name before, after, how many of its cells changed]], its heading one of them
  //   editsKept(old, now, e) -> `source.edits` as it is kept after a save (step DC2): the three counts added to those before and `by`, the
  //     cells changed by hand of each column by its key in `now`, a column followed by its heading, also one written anew. A source whose
  //     cells were changed before this was counted keeps no `by`: nothing is said of its columns rather than a wrong figure
  //   editsSaid(e) -> what the page says after Save, as words in order; edited(n) -> the head's line of a source edited by hand
  //   alike(before, after) -> a rule that says whether row i of the first (0 its first row under the headings) reads as row j of the
  //     second, in the columns both have. A long sheet's save counts with it, in slices, how many rows read the same from the top
  //     and from the end, and hands both counts to `edits` (`o.top`, `o.end`), which then walks neither (step DA4a3)
  function alike(before: unknown, after: unknown): (was: number, now: number) => boolean {
    var B = Array.isArray(before) ? before : [], A = Array.isArray(after) ? after : [], cp = beside((B[0] || []).map(String), (A[0] || []).map(String)).pairs;
    var ci = cp.map(function (q) { return q[0]; }), cj = cp.map(function (q) { return q[1]; }), s = function (v: unknown) { return v == null ? "" : String(v); };
    return function (i, j) { var rb = B[i + 1] || [], ra = A[j + 1] || []; for (var c = 0; c < ci.length; c++) { var x = rb[ci[c]], y = ra[cj[c]]; if (x !== y && s(x) !== s(y)) return false; } return true; };
  }
  function edits(before: unknown, after: unknown, o?: { top?: number; end?: number; follows?(r0: number, c0: number, r1: number, c1: number): unknown } | null): Edits {
    var B = Array.isArray(before) ? before : [], A = Array.isArray(after) ? after : [], w = function (r: any, i: number) { var v = r ? r[i] : ""; return v == null ? "" : String(v); };
    var hb = (B[0] || []).map(String), ha = (A[0] || []).map(String), cm = beside(hb, ha), cp = cm.pairs, cells = 0, per: number[] = cp.map(function () { return 0; });
    var key = function (r: any, side: 0 | 1) { var o = ""; for (var c = 0; c < cp.length; c++) o += w(r, cp[c]![side]) + "\u0001"; return o; };
    // (step DA4a3) the rows that read the same at the top and at the end of both are set side by side without a key each, so a sheet
    // of 250,000 rows with a few changed makes keys for those few
    var same = alike(B, A), nb = Math.max(0, B.length - 1), na = Math.max(0, A.length - 1), most = Math.min(nb, na), top = 0, end = 0;
    if (o && o.top! >= 0 && o.end! >= 0 && o.top! + o.end! <= most) { top = Math.floor(o.top!); end = Math.floor(o.end!); }
    else { while (top < most && same(top, top)) top++; while (end < most - top && same(nb - 1 - end, na - 1 - end)) end++; }
    var Bm = B.slice(1 + top, 1 + nb - end), Am = A.slice(1 + top, 1 + na - end);
    var kb = Bm.map(function (r) { return key(r, 0); }), ka = Am.map(function (r) { return key(r, 1); }), rm = beside(kb, ka);
    cp.forEach(function (c, i) { if (hb[c[0]] !== ha[c[1]]) { cells++; per[i]!++; } });
    rm.pairs.forEach(function (q) { if (kb[q[0]] === ka[q[1]]) return; var rb = Bm[q[0]], ra = Am[q[1]]; for (var c = 0; c < cp.length; c++) if (w(rb, cp[c]![0]) !== w(ra, cp[c]![1]) && !(o && o.follows && o.follows(1 + top + q[0], cp[c]![0], 1 + top + q[1], cp[c]![1]))) { cells++; per[c]!++; } });      // (`follows`, step MN1: a formula's answer that came out otherwise is no change by hand)
    var out: Edits = { cells: cells, rows: rm.out + rm.in, cols: cm.out + cm.in, out: { rows: rm.out, cols: cm.out }, in: { rows: rm.in, cols: cm.in } };
    if (cells) { hb = labelled(hb); ha = labelled(ha); out.at = []; cp.forEach(function (c, i) { if (per[i]) out.at!.push([hb[c[0]]!, ha[c[1]]!, per[i]!]); }); }
    return out;
  }
  // the names a file's reader gives a row of headings, by their place: 60 characters, "Column 3" for an empty one, a second one of a
  // name "Name 2" (PORTAL.ingest's own rule of a column's label)
  function labelled(head: readonly unknown[]): string[] {
    var used = Object.create(null);
    return head.map(function (t, i) { var b = String(t).replace(/\s+/g, " ").trim().slice(0, 60) || "Column " + (i + 1), l = b, n = 1; while (used[l.toLowerCase()]) l = b + " " + (++n); used[l.toLowerCase()] = 1; return l; });
  }
  // ---- which row of a sheet is its headings, told to the reader at every save and never guessed again (step SV1). `rows` are the sheet's rows that hold something, as they are saved
  //   headAt(d)                 of a kept record: its headings' place among its rows of words (`source.head`, else what the reader found: PORTAL.ingest.page.namesAt)
  //   headRow(was, at, rows)    after a change: `was` the headings as they were last read, `at` their place then. The same place, whatever is empty in it; where they stand further down now
  //     (a row was put in over them) they are followed by their own words, but a row over them that fills as many columns is the new one; where they stand further up, there
  //   headFirst(rows)           at the first save of a sheet started empty, whose first row says "Heading" from the start: that row; -1 (found as a file's is) only where it holds one cell or none and
  //     a row under it holds more: a title pasted over a table
  //   headless(rows, h, o)      the columns with no heading, by their place: [{ c, name }] one that holds something, named "Column D" by its letter (the next free one; `o.word` the word "Column"
  //     in the reader's language; `o.known(c)` the name such a column has in the record already, which it keeps), [{ c, out: true }] one that holds nothing: none of the table.  `o.holds(c)` whether it does
  // whether a file's sheet that stands as it does in its file (step WB1) holds its headings lower than its first row: under a title, or under rows with nothing in them
  // (by the sheet's own rows: a row with nothing is not kept), or holds none at all
  // (step HF5, point F342) a kept sheet in which two rows of words stand at one row: a workbook whose rows named no address was read a part at a time and each part's rows were counted from the
  // first again, so later rows stand on earlier ones and the sheet shows fewer rows than the record holds. Told from the record alone: its rows of words hold fewer places than there are of them
  // (rows that are only written out of their order each have a place of their own: no pile) -> null | { shown: the places its rows of words hold, of: its rows of words }.
  // `piledSaid(p, d, edit)`: what the page says of it, as words in order, the rows counted as the page counts them (the rows of the table, the headings and titles left out); in Edit, where no
  // Upload stands, it says how to get there. `PILED`: why a Save of it is refused; `PILED_ADD`: why a newer file is not added to it; `PILED_DOWN`: what its download holds
  function piled(d: Loose | null | undefined): { shown: number; of: number } | null {
    var t = d && d.typed, at = d && d.sheet && d.sheet.at, n = Array.isArray(at) ? at.length : 0, i, seen; if (!Array.isArray(t) || !n || n !== t.length) return null;
    for (i = 1; i < n; i++) if (!(at[i] > at[i - 1])) break; if (i >= n) return null;      // places that only rise are each their own: nothing more is asked of a sound record
    seen = new Set(at); return seen.size < n ? { shown: seen.size, of: n } : null;
  }
  function piledSaid(p: { shown: number; of: number }, d: Loose | null | undefined, edit?: unknown): Says[] {
    var held = d && Array.isArray(d.rows) && d.rows.length && d.rows.length <= p.of ? d.rows.length : p.of, n = function (v: number) { return { own: " " + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",") + ". " }; };
    return ["Rows this sheet shows:", n(Math.max(0, held - (p.of - p.shown))), "Rows this data source holds:", n(held), edit ? "Its file was not read whole when it came in, so nothing typed here can be saved. Press Cancel, then Upload, choose the file again, then Replace the existing data." : "Its file was not read whole when it came in. Press Upload, choose the file again, then Replace the existing data: then every row is here."];
  }
  var PILED = "Nothing was saved: this sheet does not show every row this data source holds, and a save would take the others out. Press Cancel, then Upload, choose the file again, then Replace the existing data.";
  var PILED_ADD = "Add is not offered: this data source was not read whole when it came in. Replace its data with the file first; a file can be added after that.";
  var PILED_DOWN = ": every row this data source holds, one under the other; its sheet shows fewer";
  // (step DW1, the point F590) a source to which rows were added before their column followed the kind it has here: one heading stands twice, as names and as figures (or the month), "Fee" and "Fee" (after a Save "Fee 2"), and no row
  // holds something in both, so a chart by the one counts a part of the rows. Nothing of it is changed; the page says so and how it is put right -> [the headings that stand so]
  function twins(d: Loose | null | undefined): string[] {
    if (!d || !Array.isArray(d.cols) || !Array.isArray(d.rows) || !d.rows.length) return []; var kind = function (k: string) { return k === "month" ? "month" : (d.sums || []).indexOf(k) >= 0 ? "sum" : "dim"; }, low = function (t: unknown) { return String(t == null ? "" : t).toLowerCase(); };
    return d.cols.filter(function (a: string, i: number) {
      return d.cols.some(function (b: string, j: number) {
        if (a === b || kind(a) === kind(b)) return false; var x = low((d.labels || {})[a]), y = low((d.labels || {})[b]), one = 0, two = 0; if (!x || !(x === y && i < j) && y !== x + " 2") return false;
        var has = function (r: any[], k: string, at: number) { return kind(k) === "dim" ? ask.written(((d.dims || {})[k] || [])[r[at]]) !== "" : r[at] !== null && r[at] !== undefined && r[at] !== ""; };
        return d.rows.every(function (r: any[]) { var p = has(r, a, i), q = has(r, b, j); if (p) one++; if (q) two++; return !(p && q); }) && one > 0 && two > 0;
      });
    }).map(function (k: string) { return d.labels[k]; });
  }
  // whether a working out anew says nothing but what its formulas say now (step DW1, decision 10126): `old` and `d` the record before and after. With no column: as many rows, the same columns by their
  // headings, the same choice of what is counted. With one: no more of its rows read otherwise than cells of it changed on the sheet (`by`: how many a column of the sheet, `heads` its headings)
  function anewHolds(old: Loose, d: Loose, k?: string, by?: Record<number, number>, heads?: readonly unknown[]): boolean {
    var name = function (r: Loose, q: string) { return String((r.labels || {})[q]); }, L = function (r: Loose): string[] { return r.cols.map(function (q: string) { return name(r, q); }); }, word = function (x: unknown) { return x == null || x === "Not given" ? "" : String(x); };
    if (k === undefined) return old.rows.length === d.rows.length && !old.counted === !d.counted && String(L(old)) === String(L(d)) && (old.month ? name(old, old.month) : "") === (d.month ? name(d, d.month) : "");
    if (old.rows.length !== d.rows.length) return false; var j = d.cols.indexOf(k), i = L(old).indexOf(name(d, k)), H = labelled(heads || []), c = H.indexOf(name(d, k)), most = 0, n = 0, a, b, r, x, y; if (i < 0) return false;
    H.forEach(function (t, z) { if (z === c || c < 0) most += by![z] || 0; }); a = (old.dims || {})[old.cols[i]]; b = (d.dims || {})[k];
    for (r = 0; r < d.rows.length && n <= most; r++) { x = old.rows[r][i]; y = d.rows[r][j]; if (a) x = a[x]; if (b) y = b[y]; if (x !== y && word(x) !== word(y)) n++; }
    return n <= most;
  }
  function twinsSaid(l: readonly string[]): string[] { return ["The column " + l[0] + " stands here twice: rows added earlier hold it as another kind, so a chart by it counts only a part of the rows.", " ", "To put it right: Earlier versions, Bring back the one from before those rows, then add their file again."]; }
  function headLow(d: Loose | null | undefined): boolean { if (!d || !d.source || !d.source.whole) return false; var h = headAt(d), at = rowsAt(d); return !(d.cols && d.cols.length) || (at ? at[h] : h) > 0; }
  // the sheet's row each row of a record's words stands in (step WB1b): a list where some row between them is empty, null where they stand one after another. The one reading of `sheet.at`
  function rowsAt(d: Loose | null | undefined): number[] | null { var t = d && d.typed, a = d && d.sheet && d.sheet.at; return Array.isArray(t) && Array.isArray(a) && a.length === t.length ? a : null; }
  function headAt(d: Loose | null | undefined): number {
    var n = d && d.source ? d.source.head : null, t = d && d.typed; if (!Array.isArray(t) || !t.length) return 0; if (typeof n === "number" && n >= 0 && n < t.length) return n;
    return ask.namesAt(t.slice(0, 25));
  }
  // ---- an answer that fills several cells, in a record (step FN2, decision 9663): `sheet.ov` where each answer lies ([row, column, how many rows, how many columns], its formula's cell the first), its words among the
  // rows' own words, so a chart reads them as figures typed
  //   laidOver(k) -> (r, c) => the answer that lies over that cell of the kept sheet `k`, false where none does (never its formula's own): such a cell was not typed, so it is no change made by hand
  //   fillsKept(d) -> [[rows, columns, a short count of its words]] of each answer; kept as `built.fills`, which an app from before this step hands on untouched (its record's keys are copied, `PG_CARRY`), though it drops `ov`
  //   refilled(k, g, built) -> { ov, fa } found again after such an app saved the sheet: the words beside a formula that still make that count are its answer's; null where nothing is to be found
  function laidOver(k: Loose | null | undefined): (row: number, column: number) => Fill | false {
    var one = new Map<number, Fill[]>(), tall: Fill[] = [], l: Fill[] = k && Array.isArray(k.ov) ? k.ov : []; l.forEach(function (q) { if (!Array.isArray(q)) return; if (q[2] === 1) { var x = one.get(q[0]); if (x) x.push(q); else one.set(q[0], [q]); } else tall.push(q); });
    var on = function (q: Fill, r: number, c: number) { return r >= q[0] && r < q[0] + q[2] && c >= q[1] && c < q[1] + q[3] && (r !== q[0] || c !== q[1]); };
    return function (r, c) { if (!l.length) return false; var x = one.get(r); var is = function (q: Fill) { return on(q, r, c); }; return (x && x.filter(is)[0]) || tall.filter(is)[0] || false; };
  }
  function fillSum(q: Fill, word: (row: number, column: number) => unknown): number { var h = 7, r, c, t, i; for (r = 0; r < q[2]; r++) for (c = 0; c < q[3]; c++) { if (!r && !c) continue; t = String(word(q[0] + r, q[1] + c)); for (i = 0; i < t.length; i++) h = (Math.imul(h, 31) + t.charCodeAt(i)) | 0; h = (Math.imul(h, 31) + 1) | 0; } return h >>> 0; }
  function wordAt(k: Loose, g: Rows): (row: number, column: number) => unknown { var at = k && Array.isArray(k.at) && k.at.length === g.length ? new Map() : null; if (at) k.at.forEach(function (r: number, i: number) { at!.set(r, i); }); return function (r, c) { var i = at ? at.get(r) : r, t = i === undefined || !g[i] ? "" : g[i]![c]; return t == null ? "" : t; }; }
  function fillsKept(d: Loose): [number, number, number][] | null {
    var k = d && d.sheet, l: Fill[] = k && Array.isArray(k.ov) ? k.ov : [], w: (row: number, column: number) => unknown, had: Record<string, number> = {}, out: [number, number, number][] = []; if (!l.length || !Array.isArray(d.typed)) return null; w = wordAt(k, d.typed);
    l.forEach(function (q) { var x: [number, number, number] = [q[2], q[3], fillSum(q, w)], s = x.join(); if (!had[s] && out.length < 5000) { had[s] = 1; out.push(x); } }); return out;
  }
  function refilled(k: Loose | null | undefined, g: Rows, built: Loose | null | undefined): { ov: Fill[]; fa: [number, number][] } | null {
    var B = built && Array.isArray(built.fills) ? built.fills : null, w: (row: number, column: number) => unknown, out: Fill[] = [], fa: [number, number][] = []; if (!B || !k || k.ov || !Array.isArray(k.fm) || !ask.wides()) return null; w = wordAt(k, g);
    k.fm.forEach(function (q: [number, number, unknown, unknown]) { if (q[3] || !ask.wide(q[2])) return; for (var i = 0; i < B!.length; i++) { var b: Fill = [q[0], q[1], B![i][0], B![i][1]]; if (fillSum(b, w) === B![i][2]) { out.push(b); if (ask.before(q[2])) fa.push([q[0], q[1]]); return; } } }); return out.length ? { ov: out.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }), fa: fa } : null;
  }
  // whether two formulas are the same but for the rows they stand in and read, so a row put in over them changes neither (step MN1)
  function sameFormula(a: unknown, b: unknown): boolean { var f = function (t: unknown) { return String(t).replace(/(\$?[A-Za-z]{1,3})\$?\d+/g, "$1#"); }; return !!a && !!b && f(a) === f(b); }
  function headFirst(rows: Rows): number {
    var full = function (r: readonly unknown[]) { return r.filter(function (t) { return String(t == null ? "" : t).trim(); }).length; };
    return full(rows[0] || []) < 2 && rows.some(function (r, i) { return i && full(r) > 1; }) ? -1 : 0;
  }
  function headRow(was: readonly unknown[] | null | undefined, at: number, rows: Rows): number {
    var low = function (t: unknown) { return String(t == null ? "" : t).replace(/\s+/g, " ").trim().toLowerCase(); }, full = function (r: readonly unknown[]) { return r.filter(function (t) { return low(t); }).length; }, L: Record<string, number> = Object.create(null), n = 0, i: number, k: number, best: number, most: number, top: number;
    at = Math.min(Math.max(0, at | 0), Math.max(0, rows.length - 1)); (was || []).forEach(function (x) { var t = low(x); if (t && !L[t]) { L[t] = 1; n++; } }); if (!n || !rows.length) return at;
    var same = function (r: readonly unknown[]) { var had: Record<string, number> = Object.create(null), k = 0; r.forEach(function (x) { var t = low(x); if (L[t] && !had[t]) { had[t] = 1; k++; } }); return k; };
    best = at; most = same(rows[at]!); for (i = 0, k = Math.min(rows.length, at + 25); i < k; i++) { var q = i === at ? 0 : same(rows[i]!); if (q > most && q * 2 >= n) { best = i; most = q; } }
    if (best > at) for (top = full(rows[best]!), i = at; i < best; i++) if (full(rows[i]!) >= top) return i; return best;
  }
  function headless(rows: Rows, h: number, o: { word?: string; known?(column: number): string; holds(column: number): unknown }): { c: number; name?: string; out?: boolean }[] {
    var used: Record<string, number> = Object.create(null), out: { c: number; name?: string; out?: boolean }[] = [], H = rows[h] || [], word = o.word || "Column", w = H.length;
    var bare = function (c: number) { return !String(H[c] == null ? "" : H[c]).trim(); }, c: number, k: string, n: number; for (c = 0; c < w; c++) if (!bare(c)) used[String(H[c]).trim().toLowerCase()] = 1;
    for (c = 0; c < w; c++) { k = bare(c) && o.known ? o.known(c) : ""; if (k) used[k.toLowerCase()] = 1; }
    for (c = 0; c < w; c++) {
      if (!bare(c) || (o.known && o.known(c))) continue; if (!o.holds(c)) { out.push({ c: c, out: true }); continue; }
      n = c; do { k = word + " " + ask.colAZ(n++); } while (used[k.toLowerCase()]); used[k.toLowerCase()] = 1; out.push({ c: c, name: k });
    } return out;
  }
  function editsKept(old: Loose | null | undefined, now: Loose, e: Loose): Loose {
    var src = (old && old.source) || {}, had = src.edits || {}, n = function (v: any) { return +v || 0; }, out: Loose = { cells: n(had.cells) + n(e.cells), rows: n(had.rows) + n(e.rows), cols: n(had.cols) + n(e.cols) }, by: Record<string, number> = {}, was: Record<string, string> = {}, L = now.labels || {}, at: Record<string, [string, string, number]> = {};
    if (n(had.cells) && !had.by) return out;      // cells were changed before their columns were counted: no count rather than a wrong one
    Object.keys((old && old.labels) || {}).forEach(function (k) { was[old!.labels[k]] = k; }); (e.at || []).forEach(function (x: [string, string, number]) { at[x[1]] = x; });
    now.cols.forEach(function (k: string) { var x = at[L[k]] || [L[k], L[k], 0], v = n((had.by || {})[was[x[0]]!]) + x[2]; if (v) by[k] = v; });
    if (out.cells) out.by = by; return out;
  }
  function editsSaid(e: Loose | null | undefined): string[] {
    var bits: string[] = [], n = function (v: number) { return v.toLocaleString("en-US"); }, put = function (v: number, one: string, many: string) { if (v > 0) bits.push(v === 1 ? one : n(v) + many); };
    e = e || {}; var o = e.out || {}, i = e.in || {};
    put(+e.cells || 0, "1 cell changed", " cells changed"); put(+o.rows || 0, "1 row deleted", " rows deleted"); put(+i.rows || 0, "1 row added", " rows added");
    put(+o.cols || 0, "1 column deleted", " columns deleted"); put(+i.cols || 0, "1 column added", " columns added");
    if (!bits.length) return ["Nothing was changed."];
    var out: string[] = []; bits.forEach(function (b, k) { if (k) out.push(", "); out.push(b); }); out.push(".");
    return out;
  }
  // how many changes a record says were made by hand since its newest file was loaded (`source.edits`: the three counts added up
  // save after save; a record kept before has none and reads as never edited)
  function edited(d: Loose | null | undefined): number { var e = d && d.source && d.source.edits; return e ? Math.max(0, Math.floor((+e.cells || 0) + (+e.rows || 0) + (+e.cols || 0))) : 0; }
  // a newer file for a source edited by hand (the owner: "Replace: your 12 edits are lost" or "Keep mine: the new file is set aside")
  var KEEP_MINE = "Keep mine: the new file is set aside";
  function replaceSaid(n: number): string { return n === 1 ? "Replace: your 1 change stays in Earlier versions" : "Replace: your " + Math.max(0, n).toLocaleString("en-US") + " changes stay in Earlier versions"; }
  function editedSaid(n: number): string { return n > 0 ? "Edited by hand: " + (n === 1 ? "1 change" : n.toLocaleString("en-US") + " changes") + " since the file was loaded." : ""; }
  // ---- a short summary of a source, and its health
  //   brief(d) -> { rows, by, figs: { measure: { label, total, top: [[name, figure]] }, rows: … } } | null: what the home's tile of a
  //     dashboard says of its source (the owner, 21 December 2026, DA3p2b-1: "Keep a small summary"; each figure since step FX29,
  //     decision 5910): of every figure that is added up and of the rows counted, the total and its three largest values of the first
  //     grouping whose values are few and repeat (PORTAL.inserts.first, the engine's one rule: never a number on every row), `by` that
  //     grouping; none is left: `by` "month" and the last twelve months in their order; no month either: `by` "" and none. Which figure
  //     a tile shows is the home's to say (PORTAL.homeplan.lead). Made from a whole record (null for a head or a record with no
  //     column), kept beside the source with its head when it is saved, so the tile reads no row as the app opens
  function brief(d: Loose | null | undefined): Brief | null {
    if (!d || !Array.isArray(d.rows) || !Array.isArray(d.cols) || !d.cols.length) return null;
    var C: Record<string, number> = {}; d.cols.forEach(function (n: string, i: number) { C[n] = i; });
    var dims = d.dims && typeof d.dims === "object" ? d.dims : {}, avg = Array.isArray(d.avg) ? d.avg : [], labels = d.labels || {};
    var ms: string[] = (Array.isArray(d.sums) ? d.sums : []).filter(function (m: string) { return avg.indexOf(m) < 0 && C[m] != null; }).slice(0, 40).concat(["rows"]);
    var g = ask.first(Object.keys(dims).map(function (k) { return { k: k, n: Array.isArray(dims[k]) ? dims[k].length : 0 }; }), d.rows.length), by = g || (C.month != null ? "month" : ""), at = C[by]!;
    var tot = ms.map(function () { return 0; }), of: Record<string, number[]> = {}, i: number, s: number, r: any[], k: any, v: number, sums: number[] | null;
    for (i = 0; i < d.rows.length; i++) {
      r = d.rows[i]; k = by ? r[at] : null; sums = k == null || k === "" ? null : of[k] || (of[k] = tot.map(function () { return 0; }));
      for (s = 0; s < ms.length; s++) { v = ms[s] === "rows" ? 1 : +r[C[ms[s]!]!] || 0; tot[s]! += v; if (sums) sums[s]! += v; }
    }
    var keys = Object.keys(of), figs: Brief["figs"] = {}; if (!g) keys = keys.sort().slice(-12); else keys = keys.filter(function (k) { return dims[g][k] != null && dims[g][k] !== ""; });
    ms.forEach(function (m, s) {
      var top = keys.map(function (k): [string, number] { return [g ? text(dims[g][k], 120) : k, of[k]![s]!]; });
      figs[m] = { label: m === "rows" ? "Rows" : text(labels[m], 120) || "Total", total: tot[s]!, top: g ? top.sort(function (a, b) { return b[1] - a[1]; }).slice(0, 3) : top };
    });
    return { rows: d.rows.length, by: by, figs: figs };
  }
  //   briefOf(v) -> a kept summary cleaned (values only), or null; one kept before it held each figure is null too: it is made again
  //     when its source is next read, and the tile says the rows counted meanwhile
  function briefOf(v: any): Brief | null {
    if (!v || typeof v !== "object" || !v.figs || typeof v.figs !== "object" || !(v.rows >= 0)) return null;
    var figs: Brief["figs"] = {}; Object.keys(v.figs).slice(0, 41).forEach(function (m) {
      var f = v.figs[m]; if (!/^\w{1,40}$/.test(m) || !f || typeof f !== "object" || typeof f.total !== "number" || !isFinite(f.total)) return;
      figs[m] = { label: text(f.label, 120) || "Total", total: f.total, top: (Array.isArray(f.top) ? f.top : []).slice(0, 12).filter(function (x: unknown) { return Array.isArray(x) && typeof x[1] === "number" && isFinite(x[1]); }).map(function (x: [unknown, number]): [string, number] { return [text(x[0], 120), x[1]]; }) };
    });
    return figs.rows ? { rows: Math.floor(v.rows), by: text(v.by, 40), figs: figs } : null;
  }
  function rowsOf(d: Loose | null | undefined): number { var r = d && d.rows; return Array.isArray(r) ? r.length : isCut(r) ? r.n : 0; }
  // ---- a source's health kept with its head (step DA5b, decisions 9256 to 9261; the owner's D-13: "no row is read for a tile").
  //   issuesOf(d, table, checks) -> the issues of a whole record's kept checks, worked out once per list of rows and list of checks
  //     (the ledger's `once`, the very key the page's record asks under, so a save and the page that shows after it share one pass), on
  //     the table the page shows: `table`, or where it is null `derive(d)` (renamed, the reader's own columns after the file's), made
  //     inside that one pass, so a check of a column of one's own is worked out like any other
  //   health(d) -> { pass, found } | null: the record's health by the same rule, made from a whole record as it is kept (null for a
  //     head, for no column or no check kept); kept beside the head as `health` (the store's `cutFor`), so the home's tile
  //     reads no row as the app opens
  //   healthOf(v) -> a kept health cleaned (two counts), or null
  function issuesOf(d: Loose | null | undefined, table: Loose | null, checks: unknown): unknown {
    var DR = ask.datarules(); if (!DR || !d || !Array.isArray(d.rows)) return null;
    var f = function () { return { issues: DR!.check(table || derive(d), checks) }; };
    return ask.once(d.rows, "checks:" + JSON.stringify([checks, d.calc || 0]), f).issues;
  }
  function health(d: Loose | null | undefined): unknown {
    var DR = ask.datarules(); if (!DR || !d || !Array.isArray(d.rows) || !Array.isArray(d.cols) || !d.cols.length) return null;
    var cs = DR.clean(d.checks); if (!cs.length) return null;
    var x = issuesOf(d, null, cs); return x ? DR.health(x) : null;
  }
  function healthOf(v: any): { pass: number; found: number } | null {
    var n = function (x: unknown) { return typeof x === "number" && isFinite(x) && x >= 0 ? Math.floor(x) : -1; };
    if (!v || typeof v !== "object") return null; var a = n(v.pass), b = n(v.found); return a < 0 || b < 0 || !(a + b) ? null : { pass: a, found: b };
  }
  return { ranges: ranges, chosen: chosen, hand: hand, perOf: perOf, perMade: perMade, handKind: handKind, isRate: isRate, ratio: ratio, divided: divided, derive: derive, links: links, beside: beside, alike: alike, edits: edits, labelled: labelled, piled: piled, piledSaid: piledSaid, PILED: PILED, PILED_ADD: PILED_ADD, PILED_DOWN: PILED_DOWN, twins: twins, anewHolds: anewHolds, twinsSaid: twinsSaid, headLow: headLow, rowsAt: rowsAt, headAt: headAt, laidOver: laidOver, fillsKept: fillsKept, refilled: refilled, sameFormula: sameFormula, headFirst: headFirst, headRow: headRow, headless: headless, editsKept: editsKept, editsSaid: editsSaid, edited: edited, KEEP_MINE: KEEP_MINE, replaceSaid: replaceSaid, editedSaid: editedSaid, brief: brief, briefOf: briefOf, rowsOf: rowsOf, issuesOf: issuesOf, health: health, healthOf: healthOf };
}
