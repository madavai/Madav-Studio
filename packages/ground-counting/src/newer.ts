// Compares a data source before and after a newer file: rows and columns new or gone, values never seen, figures far off, likely duplicates, totals that moved, each with what one can do about it.
// Two kept records in, values out. What is kept of a comparison is cleaned elsewhere.
//
// One way to compare, never two: the columns are matched and the rows told apart by the rules a Save and Earlier versions are told by, and every fact of a column is the one profile's; all are
// handed in and never written again. The rows go by the column that names its rows where both tables have one, else by what they hold.
//   By name: a name that stands on one row in both tables is that row. One that stands on several rows in either is told apart among them: a row that stands there word for word is that row,
//   the others are paired as they stand, what is left over is new or gone. A row with no name is told by what it holds alone. So the rows before, with those new and without those gone, are
//   always the rows now.
// A value never seen is a name the column did not hold before, empty names aside; one that is a look-alike of a name it held is said under `alike`. Far off is news only on a row that is new,
// or where that cell holds another figure than before. A total moved far: by more than a quarter more than the number of rows did, or it changed its sign, or it stood at nothing and does
// not now; an averaged figure is not judged, nor a column that holds words among its figures.

type Loose = Record<string, any>;
interface Sheet { d: any; cols: string[]; n: number; head: string[] }
type Watch = Loose;                                                   // a column that is watched as the rows are read: its values never seen, its look-alikes, its names twice
export type Slices = (n: number, size: number, step: (from: number, to: number) => void) => Promise<any>;      // works through many rows a run at a time, the page keeping its turn between them
export interface NewerFinding {
  kind: string; n: number; acts: string[];                            // `acts`: what one can do about it, by the names of what the app has already
  rows?: number[] | null; examples: any[]; [more: string]: any;
}
export interface Difference {
  v: number; first: boolean;                                          // `first`: there was no table before, and nothing is compared
  rows: { was: number; now: number; in: number; out: number; changed: number }; by: string;      // `by`: the key of the column that names the rows
  finds: NewerFinding[];
}
export interface NewerAsked { facts?: { before?: any; after?: any } | null }      // two profiles that are worked out already
export interface NewerAsk { versions(): any; sources(): any; profile(): any; twice(): ((rows: readonly any[]) => number) | null | undefined }      // the comparing of two versions, a record's cells, the one profile, the one count of the lines that stand twice

export function newerRules(ask: NewerAsk) {
  var MOVED = 0.25, EX = 3, RUN = 4000, SAYS = 4;
  var KINDS = ["rows-in", "rows-out", "rows-changed", "cols-in", "cols-out", "cols-renamed", "values", "far", "twice", "alike", "total"];
  var ACTS = { show: "Show them", versions: "Earlier versions", rename: "Rename a column", kinds: "Column kinds", check: "Checks", once: "Remove duplicates", alike: "Make look-alikes one" };
  var FITS: Record<string, string[]> = { "rows-in": ["show"], "rows-out": ["versions"], "rows-changed": ["show", "versions"], "cols-in": ["kinds"], "cols-out": ["versions"], "cols-renamed": ["rename"], values: ["show", "check"], far: ["show", "check"], twice: ["show", "once", "check"], alike: ["show", "alike"], total: ["versions"] };
  function has(o: object, k: string): boolean { return Object.prototype.hasOwnProperty.call(o, k); }
  function list(v: any): any[] { return Array.isArray(v) ? v : []; }
  function tidy(t: any): string { return t == null ? "" : String(t).replace(/\s+/g, " ").trim(); }
  function whole(n: number, size: number, step: (from: number, to: number) => void): Promise<void> { for (var a = 0; a < n; a += size) step(a, Math.min(n, a + size)); return Promise.resolve(); }
  function table(d: any): Sheet {
    var ok = !!d && typeof d === "object" && Array.isArray(d.cols) && Array.isArray(d.rows); d = ok ? d : { cols: [], rows: [] }; var L = d.labels || {};
    return { d: d, cols: d.cols, n: d.rows.length, head: d.cols.map(function (k: string) { return String(L[k] == null ? k : L[k]); }) };
  }
  function acts(f: any): string[] { return f && has(FITS, f.kind) ? FITS[f.kind].filter(function (a: string) { return a === "show" ? Array.isArray(f.rows) && f.rows.length > 0 : a === "check" ? !!f.check : true; }) : []; }

  function compare(was: any, now: any, slices?: Slices | null, o?: NewerAsked | null): Promise<Difference> {
    o = o || {}; var run: Slices = typeof slices === "function" ? slices : whole, V = ask.versions(), S = ask.sources(), F = ask.profile(), B = table(was), A = table(now);
    var D: Difference = { v: 1, first: !B.cols.length, rows: { was: B.n, now: A.n, in: 0, out: 0, changed: 0 }, by: "", finds: [] };
    if (D.first) return Promise.resolve(D);
    var M = V.match(B.head, A.head), pairs = M.heads, LB = S.labelled(B.head), LA = S.labelled(A.head), inB: Record<number, number> = {}, inA: Record<number, number> = {}, fb: any[] = [], fa: any[] = [], idP: number = -1, F0: Record<string, any[]> = {};
    pairs.forEach(function (q: any) { inB[q[0]] = 1; inA[q[1]] = 1; });
    var given: any = function (side: 'before' | 'after', key: string) { var pr = o.facts && o.facts[side]; return pr && !pr.lean && pr.by && has(pr.by, key) ? pr.by[key] : null; };
    var words = function (T: Sheet, j: number) { return S.cells(T.d, { from: j, to: j + 1, head: false })[0].map(tidy); };
    var says = function (T: Sheet, j: number, first: number) { var w: any = words(T, j), out = first >= 0 && w[first] ? [w[first]] : []; for (var c = 0; c < w.length && out.length < SAYS; c++) if (c !== first && w[c]) out.push(w[c].slice(0, 60)); return out; };
    var put = function (f: any) { f.acts = acts(f); F0[f.kind] = F0[f.kind] || []; F0[f.kind].push(f); };
    // what a grouping holds: its names with their counts, the empty ones too
    var held = function (c: any) { var m: Map<string, any> = new Map(); c.all.forEach(function (t: any) { m.set(t.name, t); }); c.blank.forEach(function (t: any) { if (!m.has(t.name)) m.set(t.name, t); }); return m; };
    var kw: string[] = new Array(B.n), kn: string[] = new Array(A.n), watch: Watch[] = [], id: any = null, twiceB: number = 0, twiceA: number = 0, rowsIn: any = [], rowsOut: any = [], rowsChanged: any = [], fresh: any = null, fromRow: any = null, groups: Map<number, { b: number[]; a: number[] }> = new Map();
    var among = function (name: number) { var g = groups.get(name); if (!g) groups.set(name, g = { b: [], a: [] }); return g; };
    var wordy = function (T: any, key: string) { return !!F.rows && F.rows(T, key, "words").length > 0; };      // words among a column's figures, as the profile knows them

    // 1. the facts of the columns both have, a column a run
    return run(pairs.length, 1, function (a: number, b: number) {
      for (var p = a; p < b; p++) { var kb = B.cols[pairs[p][0]], ka = A.cols[pairs[p][1]]; fb[p] = given("before", kb) || F.one(B.d, kb); fa[p] = given("after", ka) || F.one(A.d, ka); }
    }).then(function () {
      // 2. the column that names the rows, the values never seen and the look-alikes among them: from the profile's own lists, no row read
      for (var p = 0; p < pairs.length && idP < 0; p++) if (F.id && fb[p].kind === "dim" && fa[p].kind === "dim" && F.id(fb[p]) && F.id(fa[p])) idP = p;
      // (each column's work in three runs: what it held, the look-alikes among what it never held, what that makes of its rows: a column of 250,000 names is never one long task)
      var jobs: (() => void)[] = [];
      pairs.forEach(function (q: any, p: any) {
        var cb = fb[p], ca = fa[p], at = q[1], key = A.cols[at], w: any = { p: p, at: at, key: key, label: A.head[at], flags: null, months: null, vals: [], like: [], rv: [], rl: [], rt: [] }, never: any;
        if (cb.kind === "month" && ca.kind === "month") {
          jobs.push(function () {
            var hadM: Record<string, number> = {}; cb.months.forEach(function (m: any) { hadM[m[0]] = 1; }); w.vals = ca.months.filter(function (m: any) { return !hadM[m[0]]; }).map(function (m: any) { return { name: m[0], n: m[1] }; });
            if (w.vals.length) { w.months = {}; w.vals.forEach(function (t: any) { w.months[t.name] = 1; }); watch.push(w); }
          });
          return;
        }
        if (cb.kind !== "dim" || ca.kind !== "dim") return;
        jobs.push(function () { w.hb = held(cb); never = ca.all.filter(function (t: any) { return !w.hb.has(t.name); }); w.names = list(A.d.dims && A.d.dims[key]); w.flags = new Uint8Array(w.names.length); });
        jobs.push(function () {
          if (!never.length || !F.alike) return;
          F.alike(cb.all.map(function (t: any) { return { name: t.name, n: t.n, ix: t.ix }; }).concat(never.map(function (t: any) { return { name: t.name, n: t.n, ix: t.ix, nw: 1 }; }))).forEach(function (g: any) {
            var known = g.filter(function (t: any) { return !t.nw; })[0]; if (known) g.forEach(function (t: any) { if (t.nw) { w.like.push({ name: t.name, like: known.name, n: t.n, ix: t.ix }); w.flags[t.ix] |= 2; } });
          });
        });
        jobs.push(function () {
          if (p === idP) {
            var ha = held(ca), nb = list(B.d.dims && B.d.dims[B.cols[q[0]]]);
            id = w; w.atB = q[0]; w.gone = new Uint8Array(nb.length); w.rowOf = new Int32Array(nb.length).fill(-1); w.many = new Uint8Array(nb.length); w.group = new Int32Array(w.names.length).fill(-1);
            never.forEach(function (t: any) { w.flags[t.ix] |= 1; });
            // a name that stands on one row in both tables is that row. One that stands on several rows in either is told apart among them (8, `many` 1); a row with no name is told by what it holds (`many` 2)
            cb.blank.forEach(function (t: any) { w.many[t.ix] = 2; }); ca.blank.forEach(function (t: any) { w.flags[t.ix] |= 8; });
            cb.all.forEach(function (t: any) { var a = ha.get(t.name); if (!a) w.gone[t.ix] = 1; else if (t.n > 1 || a.n > 1) { w.many[t.ix] = 1; w.flags[a.ix] |= 8; w.group[a.ix] = t.ix; } });
            w.twice = ca.all.filter(function (t: any) { var k: any = w.hb.get(t.name); return t.n > 1 && !(k && k.n > 1); }); w.twice.forEach(function (t: any) { w.flags[t.ix] |= 4; });
          } else { w.vals = never.filter(function (t: any) { return !(w.flags[t.ix] & 2); }); w.vals.forEach(function (t: any) { w.flags[t.ix] |= 1; }); }
          if (p === idP || w.vals.length || w.like.length) watch.push(w);
        });
      });
      return run(jobs.length, 1, function (a: number, b: number) { for (var x: any = a; x < b; x++) jobs[x](); });
    }).then(function () {
      // 3. the rows before: each one's key, and with a naming column where each name stands and which are gone
      if (!pairs.length) return null;
      return run(B.n, RUN, function (a: number, b: number) {
        var ws = S.cells(B.d, { from: a, to: b, head: false }), i: any, v: any, m;
        for (i = a; i < b; i++) {
          kw[i] = V.rowKey(ws[i - a].map(tidy), 0, M); if (!id) continue;
          v = B.d.rows[i][id.atB]; m = typeof v === "number" && v >= 0 && v < id.many.length ? id.many[v] : 2;
          if (m) among(m === 2 ? -1 : v).b.push(i); else if (id.gone[v]) rowsOut.push(i); else if (id.rowOf[v] < 0) id.rowOf[v] = i;
        }
      });
    }).then(function () {
      // 4. the rows now: new, changed or as they were; and the rows each value never seen, look-alike and name twice stands on
      if (!pairs.length) return null;
      if (id) { fresh = new Uint8Array(A.n); fromRow = new Int32Array(A.n).fill(-1); }
      return run(A.n, RUN, function (a: number, b: number) {
        var ws = S.cells(A.d, { from: a, to: b, head: false }), j: any, k: any, x: any, w: any, v: any, r: any, f: any, t: any, i: any;
        for (j = a; j < b; j++) {
          k = kn[j] = V.rowKey(ws[j - a].map(tidy), 1, M); r = A.d.rows[j];
          for (x = 0; x < watch.length; x++) {
            w = watch[x]; v = r[w.at];
            if (w.months) { if (typeof v === "string" && w.months[v]) w.rv.push(j); continue; }
            f = typeof v === "number" && v >= 0 && v < w.flags.length ? w.flags[v] : -1;
            if (w === id) {
              if (f < 0) { among(-1).a.push(j); continue; }
              if (f & 8) among(w.group[v]).a.push(j);
              else if (f & 1) { fresh[j] = 1; rowsIn.push(j); }
              else { t = w.hb.get(w.names[v]); i = t ? w.rowOf[t.ix] : -1; if (i < 0) { fresh[j] = 1; rowsIn.push(j); } else { fromRow[j] = i; if (kw[i] !== k) { fresh[j] = 2; rowsChanged.push(j); } } }
              if (f & 4) w.rt.push(j);
            } else if (f > 0 && f & 1) w.rv.push(j);
            if (f > 0 && f & 2) w.rl.push(j);
          }
        }
      });
    }).then(function () {
      // 5. the rows told apart
      var up = function (x: number, y: number) { return x - y; };
      if (!pairs.length) { D.rows.in = A.n; D.rows.out = B.n; rowsIn = null; rowsOut = null; rowsChanged = null; return; }
      if (id) {
        // the names that stand on several rows, and the rows with no name: a row that stands there word for word is that row; of the others a name's rows are paired as they stand
        // (a row with no name is no row of before: it is new, and one of before that is not found is gone). So the rows before, with those new and without those gone, are the rows now
        groups.forEach(function (g: any, name: number) {
          var by: Map<string, any> = new Map(), left: number[] = [], rest: number[] = [], x: any;
          g.b.forEach(function (i: number) { var q = by.get(kw[i]); if (q) q.l.push(i); else by.set(kw[i], { l: [i], at: 0 }); });
          g.a.forEach(function (j: number) { var q = by.get(kn[j]); if (q && q.at < q.l.length) fromRow[j] = q.l[q.at++]; else left.push(j); });
          by.forEach(function (q: any) { for (var y = q.at; y < q.l.length; y++) rest.push(q.l[y]); }); rest.sort(up);
          for (x = 0; x < left.length; x++) { if (name >= 0 && x < rest.length) { fromRow[left[x]] = rest[x]; fresh[left[x]] = 2; rowsChanged.push(left[x]); } else { fresh[left[x]] = 1; rowsIn.push(left[x]); } }
          for (x = name >= 0 ? left.length : 0; x < rest.length; x++) rowsOut.push(rest[x]);
        });
        if (groups.size) { rowsIn.sort(up); rowsOut.sort(up); rowsChanged.sort(up); }
        D.by = id.key; D.rows.in = rowsIn.length; D.rows.out = rowsOut.length; D.rows.changed = rowsChanged.length; return;
      }
      // with no naming column: by what they hold, by the one rule a Save is told by
      var split = function (t: string) { return t.split("\u0001"); }, e = V.changed(kw, kn, function (i: number, j: number) { var x: any = split(kw[i]), y = split(kn[j]), n = 0; for (var c = 0; c < x.length; c++) if (x[c] !== y[c]) n++; return n; }, M), j: any;
      D.rows.in = e.in.rows; D.rows.out = e.out.rows;
      fresh = new Uint8Array(A.n); fromRow = new Int32Array(A.n).fill(-1);
      for (j = 0; j < kn.length; j++) { fromRow[j] = e.rows.from[j]; if (fromRow[j] < 0) { fresh[j] = 1; rowsIn.push(j); } }
      rowsOut = Array.prototype.slice.call(e.rows.gone).sort(up); rowsChanged = Array.prototype.slice.call(e.rows.near).sort(up); rowsChanged.forEach(function (j: number) { fresh[j] = 2; }); D.rows.changed = rowsChanged.length;
    }).then(function () {
      // 5b. the rows that stand a second time, word for word: the app's one count of them, a table a run; never counted here
      var twice = ask.twice(); if (id || !pairs.length || !twice) return null;
      return run(2, 1, function (a: number, b: number) { for (var x: any = a; x < b; x++) { if (x) twiceA = twice!(A.d.rows); else twiceB = twice!(B.d.rows); } });
    }).then(function () {
      // 6. the figures: far off, a column a run; and a total that moved far
      var figs: number[] = []; pairs.forEach(function (q: any, p: any) { if ((fa[p].kind === "sum" || fa[p].kind === "avg") && fb[p].kind === fa[p].kind) figs.push(p); });
      return run(figs.length, 1, function (a: number, b: number) {
        for (var x: any = a; x < b; x++) {
          var p = figs[x], at = pairs[p][1], atB = pairs[p][0], key = A.cols[at], ca = fa[p], cb = fb[p], m = F.more ? F.more(A.d, key, ca) : null, news: number[] = [];
          if (m && m.far && m.far.n) {
            F.rows(A.d, key, "far", m).forEach(function (j: number) {
              if (fresh[j] === 1 || (fromRow[j] >= 0 && B.d.rows[fromRow[j]][atB] !== A.d.rows[j][at])) news.push(j);
            });
            if (news.length) put({ kind: "far", key: key, label: A.head[at], n: news.length, low: m.far.low, high: m.far.high, rows: news, check: "between:" + key,
              examples: news.slice(0, EX).map(function (j: number) { return { row: j, v: A.d.rows[j][at], says: says(A, j, id ? id.at : -1) }; }) });
          }
          if (ca.kind === "sum" && B.n && ca.sum !== null && cb.sum !== null && ca.sum !== cb.sum && !wordy(A.d, key) && !wordy(B.d, B.cols[atB])) {
            var share = cb.sum ? (ca.sum - cb.sum) / Math.abs(cb.sum) : null, more = (A.n - B.n) / B.n;
            if (share === null || (ca.sum < 0) !== (cb.sum < 0) || Math.abs(share - more) > MOVED) put({ kind: "total", key: key, label: A.head[at], n: 1, was: cb.sum, now: ca.sum, had: B.n, has: A.n, examples: [] });
          }
        }
      });
    }).then(function () {
      // 7. the findings, in their order
      var row = function (T: Sheet, first: number) { return function (j: number) { return { row: j, says: says(T, j, first) }; }; }, top = function (l: any[]) { return l.slice(0, EX).map(function (t: any) { return { name: t.name, n: t.n }; }); }, sum = function (l: any[]) { return l.reduce(function (n: number, t: any) { return n + t.n; }, 0); };
      if (D.rows.in) put({ kind: "rows-in", n: D.rows.in, rows: rowsIn, examples: rowsIn ? rowsIn.slice(0, EX).map(row(A, id ? id.at : -1)) : [] });
      if (D.rows.out) put({ kind: "rows-out", n: D.rows.out, rows: rowsOut, examples: rowsOut ? rowsOut.slice(0, EX).map(row(B, id ? id.atB : -1)) : [] });
      if (D.rows.changed) put({ kind: "rows-changed", n: D.rows.changed, rows: rowsChanged, examples: rowsChanged.slice(0, EX).map(row(A, id ? id.at : -1)) });
      var cin: { key: string; label: string }[] = [], cout: { key: string; label: string }[] = [], ren: any[] = []; A.cols.forEach(function (k: string, j: number) { if (!inA[j]) cin.push({ key: k, label: A.head[j] }); }); B.cols.forEach(function (k: string, i: number) { if (!inB[i]) cout.push({ key: k, label: B.head[i] }); });
      pairs.forEach(function (q: any) { if (LB[q[0]] !== LA[q[1]]) ren.push({ key: A.cols[q[1]], was: B.head[q[0]], now: A.head[q[1]] }); });
      if (cin.length) put({ kind: "cols-in", n: cin.length, cols: cin.map(function (c: any) { return c.key; }), examples: cin.slice(0, EX) });
      if (cout.length) put({ kind: "cols-out", n: cout.length, cols: cout.map(function (c: any) { return c.key; }), examples: cout.slice(0, EX) });
      if (ren.length) put({ kind: "cols-renamed", n: ren.length, examples: ren.slice(0, EX) });
      watch.forEach(function (w: Watch) {
        if (w.vals.length) { var f: any = { kind: "values", key: w.key, label: w.label, n: w.vals.length, of: sum(w.vals), rows: w.rv, examples: top(w.vals) }; if (w.months) f.month = 1; else f.check = "list:" + w.key; put(f); }
        if (w === id && w.twice.length) put({ kind: "twice", key: w.key, label: w.label, n: w.twice.length, of: sum(w.twice), rows: w.rt, check: "unique:" + w.key, examples: top(w.twice) });
        if (w.like.length) put({ kind: "alike", key: w.key, label: w.label, n: w.like.length, of: sum(w.like), rows: w.rl, examples: w.like.slice(0, EX).map(function (t: any) { return { name: t.name, like: t.like, n: t.n }; }) });
      });
      if (twiceA > twiceB) put({ kind: "twice", n: twiceA, was: twiceB, rows: null, examples: [] });
      KINDS.forEach(function (k: string) { if (F0[k]) D.finds = D.finds.concat(F0[k]); });
      return D;
    });
  }
  return { KINDS: KINDS, ACTS: ACTS, MOVED: MOVED, compare: compare, acts: acts };
}
