// What changed since the last file (PORTAL.newer; step DA10r of docs/briefs/RULES3.md, the point D126: "After a newer file: rows new and gone, columns new and gone, values never seen, figures
// far off, likely duplicates, each with what one can do about it."). RULES BUILT, SCREEN TO COME: pure rules, two kept records of one data source in (the one before the newer file and the one
// after it), values out; no page, no element, no store, no clock, no model. Not yet read by the page (no line of templates/shell.html): its screen is a step of its own. Decisions 9988 to 9991
// (docs/reference/data.md). Checked by tools/check-newer.mjs (tests/test_newer.py).
//
// ONE WAY TO COMPARE, NEVER TWO. Two tables are set side by side by the rules a Save and Earlier versions are told by (PORTAL.versions, PORTAL.versdiff), asked here and never written again:
//   the columns     PORTAL.versions.match (two rows of headings: the columns both have, those put in, those gone, one given another name)
//   a row's words   PORTAL.sources.cells (a record's cells as the page writes them), tidied as the comparing of two versions tidies them, and its key PORTAL.versions.rowKey
//   the rows        by the column that names its rows where both tables have one (PORTAL.profile.id, the one rule of such a column: the first of them in the newer file's order); else by
//                   what they hold: PORTAL.versions.changed, so the rows new and gone here are the very counts Earlier versions says for the same two tables
//                   BY NAME: a name that stands on one row in both tables is that row. One that stands on several rows in either is told apart among them: a row that stands there
//                   word for word is that row, the others are paired as they stand (they read otherwise), what is left over is new or gone. A row with no name is told by what it
//                   holds alone: found word for word it is that row, else it is new, and one of before that is not found is gone. So the rows before, with those new and without
//                   those gone, are always the rows now
// What Earlier versions answers stays its own (which cell was changed, a row moved, a sort, the look); what is answered here it does not ask: what a newer FILE brought.
// EVERY FACT IS THE ONE PROFILE'S (PORTAL.profile), asked a column at a time and never worked out here: a column's values and their counts (`one`), "Far off" (`more`, `rows`),
// "More than once" (the counts of `one`), "Look-alikes" (`alike`), a total (`sum`), the words among a column's figures (`rows`). The rows that stand a second time word for word are
// the app's one count of them, PORTAL.ledger.twice (what About this data is handed), never counted here. The profile's facts may be handed in where they are worked out already (`o.facts`).
//
//   compare(before, after, slices, o) -> a promise of a difference. `slices(n, size, step(from, to))` works through many rows a run at a time, the page keeping its turn between them
//     (a promise; the shell's `pgSlices`, as PORTAL.versdiff.compare takes it); without one everything is one run. o: { facts: { before, after } } two profiles (PORTAL.profile.of, not lean).
//     { v: 1, first (there was no table before: nothing is compared), rows: { was, now, in, out, changed }, by: the key of the column that names the rows ("" for none), finds: [finding] }
//     No table now: every row and every column of before is gone.
//   A finding, in this order (a kind that found nothing is not there):
//     rows-in       { n, rows: [row of `after`], examples: [{ row, says: [its first words] }] }
//     rows-out      { n, rows: [row of `before`], examples: [{ row, says }] }
//     rows-changed  the rows that are neither, and read otherwise in the columns both tables have: { n, rows: [row of `after`], examples: [{ row, says }] }
//     cols-in       { n, cols: [key of `after`], examples: [{ key, label }] }
//     cols-out      { n, cols: [key of `before`], examples: [{ key, label }] }
//     cols-renamed  { n, examples: [{ key, was, now }] }
//     values        a grouping's or the month's values never seen before: { key, label, n (values), of (the rows they stand on), month: 1 (they are months), rows, examples: [{ name, n }], check }
//     far           a figure's values far off, on a row that is new or where that very cell changed: { key, label, n, low, high, rows, examples: [{ row, v, says }], check }
//     twice         likely duplicates. With a column that names the rows: its values that stand more than once now and did not before { key, label, n (values), of (rows), rows,
//                   examples: [{ name, n }], check }; with none: the rows that stand a second time word for word, where there are more of them than before { n, was, rows: null, examples: [] }
//                   (the one count names no row, so none is listed: Remove duplicates finds them)
//     alike         likely duplicates too: values never seen that are probably one already there, written otherwise { key, label, n, of, rows, examples: [{ name, like, n }] }
//     total         a total that moved far: { key, label, n: 1, was, now, had, has (the rows before and now), examples: [] }
//   Each carries `acts`: what one can do about it, by the names of what the app has already (ACTS): "show" (Show them: the grid's own state `only`, with `rows`), "versions" (Earlier
//   versions holds the file before), "rename" (Rename a column), "kinds" (Column kinds), "check" (a check of PORTAL.datarules, its id in `check`), "once" (Remove duplicates) and
//   "alike" (Make look-alikes one), the sheet's two acts. `rows` are in their order; with no naming column they are the rows PORTAL.versions.changed names (its `rows`: `from`, `gone`, `near`).
//   With no column in common no row is listed (`rows` null): every row is new and every row is gone.
//   A VALUE NEVER SEEN is a name the column did not hold before, empty names aside; one that is a look-alike of a name it held is said under `alike` and not under `values`.
//   FAR OFF is news only on a row that is new, or where that cell holds another figure than before (decision 9988).
//   A TOTAL MOVED FAR (decision 9989): it moved by more than a quarter (MOVED) more than the number of rows did, or it changed its sign, or it stood at nothing and does not now. An averaged
//   figure is not judged (as About this data judges none), nor a column that holds words among its figures in either table (the record's `words`, asked of the profile).
//   acts(finding)       the acts that fit a finding, as above
//   say(finding, o)     -> { text: [piece], sub: [piece] }: its words as pieces for the app's languages: a string is words of the app (WORDS: English, French, Spanish), { own } the
//                       person's own or a figure. o: { count(n), figure(key, v) } how the place that draws writes them
//   line(difference, o) -> [piece] all of it in one line ("12 new rows, 3 rows are gone, 1 new column"), or that nothing changed
//   keep(difference)    -> what a record may keep of it: the counts and the examples, never a list of rows;   clean(value) -> the same cleaned (the one rule of what is kept), or null
//     for what is no such value: a value kept before, or by a later form, reads calmly as nothing
(function () {
  "use strict";
  var P = (window.PORTAL = window.PORTAL || {});
  var MOVED = 0.25, EX = 3, RUN = 4000, MOST = 80, SAYS = 4;
  var KINDS = ["rows-in", "rows-out", "rows-changed", "cols-in", "cols-out", "cols-renamed", "values", "far", "twice", "alike", "total"];
  var ACTS = { show: "Show them", versions: "Earlier versions", rename: "Rename a column", kinds: "Column kinds", check: "Checks", once: "Remove duplicates", alike: "Make look-alikes one" };
  var FITS = { "rows-in": ["show"], "rows-out": ["versions"], "rows-changed": ["show", "versions"], "cols-in": ["kinds"], "cols-out": ["versions"], "cols-renamed": ["rename"], values: ["show", "check"], far: ["show", "check"], twice: ["show", "once", "check"], alike: ["show", "alike"], total: ["versions"] };
  // the words, [English, French, Spanish]; those the app has already are said as it says them (tools/check-newer.mjs holds it)
  var WORDS = [
    [" new row", " nouvelle ligne", " fila nueva"], [" new rows", " nouvelles lignes", " filas nuevas"],
    [" row is gone", " ligne a disparu", " fila ya no está"], [" rows are gone", " lignes ont disparu", " filas ya no están"],
    [" row reads otherwise", " ligne se lit autrement", " fila se lee de otro modo"], [" rows read otherwise", " lignes se lisent autrement", " filas se leen de otro modo"],
    [" new column", " nouvelle colonne", " columna nueva"], [" new columns", " nouvelles colonnes", " columnas nuevas"],
    [" column is gone", " colonne a disparu", " columna ya no está"], [" columns are gone", " colonnes ont disparu", " columnas ya no están"],
    [" column has a new name", " colonne a un nouveau nom", " columna tiene otro nombre"], [" columns have a new name", " colonnes ont un nouveau nom", " columnas tienen otro nombre"],
    [" value never seen before", " valeur jamais vue", " valor nunca visto"], [" values never seen before", " valeurs jamais vues", " valores nunca vistos"],
    [" figure far off", " chiffre très éloigné", " cifra muy alejada"], [" figures far off", " chiffres très éloignés", " cifras muy alejadas"],
    [" value stands more than once now", " valeur figure maintenant plus d’une fois", " valor aparece ahora más de una vez"], [" values stand more than once now", " valeurs figurent maintenant plus d’une fois", " valores aparecen ahora más de una vez"],
    [" row stands a second time, word for word", " ligne figure une seconde fois, mot pour mot", " fila aparece una segunda vez, palabra por palabra"], [" rows stand a second time, word for word", " lignes figurent une seconde fois, mot pour mot", " filas aparecen una segunda vez, palabra por palabra"],
    [" new value looks like one already there", " nouvelle valeur ressemble à une valeur déjà présente", " valor nuevo se parece a uno que ya está"], [" new values look like one already there", " nouvelles valeurs ressemblent à une valeur déjà présente", " valores nuevos se parecen a uno que ya está"],
    ["the total moved from ", "le total est passé de ", "el total pasó de "], [" to ", " à ", " a "], [": ", " : ", ": "], [", ", ", ", ", "],
    ["On ", "Sur ", "En "], [" row", " ligne", " fila"], [" rows", " lignes", " filas"], ["Outside ", "Hors de ", "Fuera de "], [" before", " avant", " antes"],
    ["The rows went from ", "Les lignes sont passées de ", "Las filas pasaron de "],
    ["Nothing changed since the last file.", "Rien n’a changé depuis le dernier fichier.", "Nada ha cambiado desde el último archivo."],
    ["The first file: there is none before it to compare with.", "Le premier fichier : aucun avant lui à comparer.", "El primer archivo: no hay ninguno anterior con el que comparar."],
    ["Show them", "Les afficher", "Mostrarlos"], ["Earlier versions", "Versions antérieures", "Versiones anteriores"], ["Rename a column", "Renommer une colonne", "Cambiar el nombre de una columna"],
    ["Column kinds", "Natures des colonnes", "Tipos de columna"], ["Checks", "Contrôles", "Comprobaciones"], ["Remove duplicates", "Supprimer les doublons", "Quitar duplicados"], ["Make look-alikes one", "Réunir les semblables", "Unir los parecidos"]];
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function list(v) { return Array.isArray(v) ? v : []; }
  function tidy(t) { return t == null ? "" : String(t).replace(/\s+/g, " ").trim(); }
  function whole(n, size, step) { for (var a = 0; a < n; a += size) step(a, Math.min(n, a + size)); return Promise.resolve(); }
  function table(d) {
    var ok = !!d && typeof d === "object" && Array.isArray(d.cols) && Array.isArray(d.rows); d = ok ? d : { cols: [], rows: [] }; var L = d.labels || {};
    return { d: d, cols: d.cols, n: d.rows.length, head: d.cols.map(function (k) { return String(L[k] == null ? k : L[k]); }) };
  }
  function acts(f) { return f && has(FITS, f.kind) ? FITS[f.kind].filter(function (a) { return a === "show" ? Array.isArray(f.rows) && f.rows.length > 0 : a === "check" ? !!f.check : true; }) : []; }

  function compare(was, now, slices, o) {
    o = o || {}; var run = typeof slices === "function" ? slices : whole, V = P.versions, S = P.sources, F = P.profile, B = table(was), A = table(now);
    var D = { v: 1, first: !B.cols.length, rows: { was: B.n, now: A.n, in: 0, out: 0, changed: 0 }, by: "", finds: [] };
    if (D.first) return Promise.resolve(D);
    var M = V.match(B.head, A.head), pairs = M.heads, LB = S.labelled(B.head), LA = S.labelled(A.head), inB = {}, inA = {}, fb = [], fa = [], idP = -1, F0 = {};
    pairs.forEach(function (q) { inB[q[0]] = 1; inA[q[1]] = 1; });
    var given = function (side, key) { var pr = o.facts && o.facts[side]; return pr && !pr.lean && pr.by && has(pr.by, key) ? pr.by[key] : null; };
    var words = function (T, j) { return S.cells(T.d, { from: j, to: j + 1, head: false })[0].map(tidy); };
    var says = function (T, j, first) { var w = words(T, j), out = first >= 0 && w[first] ? [w[first]] : []; for (var c = 0; c < w.length && out.length < SAYS; c++) if (c !== first && w[c]) out.push(w[c].slice(0, 60)); return out; };
    var put = function (f) { f.acts = acts(f); F0[f.kind] = F0[f.kind] || []; F0[f.kind].push(f); };
    // what a grouping holds: its names with their counts, the empty ones too
    var held = function (c) { var m = new Map(); c.all.forEach(function (t) { m.set(t.name, t); }); c.blank.forEach(function (t) { if (!m.has(t.name)) m.set(t.name, t); }); return m; };
    var kw = new Array(B.n), kn = new Array(A.n), watch = [], id = null, twiceB = 0, twiceA = 0, rowsIn = [], rowsOut = [], rowsChanged = [], fresh = null, fromRow = null, groups = new Map();
    var among = function (name) { var g = groups.get(name); if (!g) groups.set(name, g = { b: [], a: [] }); return g; };
    var wordy = function (T, key) { return !!F.rows && F.rows(T, key, "words").length > 0; };      // words among a column's figures, as the profile knows them

    // 1. the facts of the columns both have, a column a run
    return run(pairs.length, 1, function (a, b) {
      for (var p = a; p < b; p++) { var kb = B.cols[pairs[p][0]], ka = A.cols[pairs[p][1]]; fb[p] = given("before", kb) || F.one(B.d, kb); fa[p] = given("after", ka) || F.one(A.d, ka); }
    }).then(function () {
      // 2. the column that names the rows, the values never seen and the look-alikes among them: from the profile's own lists, no row read
      for (var p = 0; p < pairs.length && idP < 0; p++) if (F.id && fb[p].kind === "dim" && fa[p].kind === "dim" && F.id(fb[p]) && F.id(fa[p])) idP = p;
      // (each column's work in three runs: what it held, the look-alikes among what it never held, what that makes of its rows: a column of 250,000 names is never one long task)
      var jobs = [];
      pairs.forEach(function (q, p) {
        var cb = fb[p], ca = fa[p], at = q[1], key = A.cols[at], w = { p: p, at: at, key: key, label: A.head[at], flags: null, months: null, vals: [], like: [], rv: [], rl: [], rt: [] }, never;
        if (cb.kind === "month" && ca.kind === "month") {
          jobs.push(function () {
            var hadM = {}; cb.months.forEach(function (m) { hadM[m[0]] = 1; }); w.vals = ca.months.filter(function (m) { return !hadM[m[0]]; }).map(function (m) { return { name: m[0], n: m[1] }; });
            if (w.vals.length) { w.months = {}; w.vals.forEach(function (t) { w.months[t.name] = 1; }); watch.push(w); }
          });
          return;
        }
        if (cb.kind !== "dim" || ca.kind !== "dim") return;
        jobs.push(function () { w.hb = held(cb); never = ca.all.filter(function (t) { return !w.hb.has(t.name); }); w.names = list(A.d.dims && A.d.dims[key]); w.flags = new Uint8Array(w.names.length); });
        jobs.push(function () {
          if (!never.length || !F.alike) return;
          F.alike(cb.all.map(function (t) { return { name: t.name, n: t.n, ix: t.ix }; }).concat(never.map(function (t) { return { name: t.name, n: t.n, ix: t.ix, nw: 1 }; }))).forEach(function (g) {
            var known = g.filter(function (t) { return !t.nw; })[0]; if (known) g.forEach(function (t) { if (t.nw) { w.like.push({ name: t.name, like: known.name, n: t.n, ix: t.ix }); w.flags[t.ix] |= 2; } });
          });
        });
        jobs.push(function () {
          if (p === idP) {
            var ha = held(ca), nb = list(B.d.dims && B.d.dims[B.cols[q[0]]]);
            id = w; w.atB = q[0]; w.gone = new Uint8Array(nb.length); w.rowOf = new Int32Array(nb.length).fill(-1); w.many = new Uint8Array(nb.length); w.group = new Int32Array(w.names.length).fill(-1);
            never.forEach(function (t) { w.flags[t.ix] |= 1; });
            // a name that stands on one row in both tables is that row. One that stands on several rows in either is told apart among them (8, `many` 1); a row with no name is told by what it holds (`many` 2)
            cb.blank.forEach(function (t) { w.many[t.ix] = 2; }); ca.blank.forEach(function (t) { w.flags[t.ix] |= 8; });
            cb.all.forEach(function (t) { var a = ha.get(t.name); if (!a) w.gone[t.ix] = 1; else if (t.n > 1 || a.n > 1) { w.many[t.ix] = 1; w.flags[a.ix] |= 8; w.group[a.ix] = t.ix; } });
            w.twice = ca.all.filter(function (t) { var k = w.hb.get(t.name); return t.n > 1 && !(k && k.n > 1); }); w.twice.forEach(function (t) { w.flags[t.ix] |= 4; });
          } else { w.vals = never.filter(function (t) { return !(w.flags[t.ix] & 2); }); w.vals.forEach(function (t) { w.flags[t.ix] |= 1; }); }
          if (p === idP || w.vals.length || w.like.length) watch.push(w);
        });
      });
      return run(jobs.length, 1, function (a, b) { for (var x = a; x < b; x++) jobs[x](); });
    }).then(function () {
      // 3. the rows before: each one's key, and with a naming column where each name stands and which are gone
      if (!pairs.length) return null;
      return run(B.n, RUN, function (a, b) {
        var ws = S.cells(B.d, { from: a, to: b, head: false }), i, v, m;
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
      return run(A.n, RUN, function (a, b) {
        var ws = S.cells(A.d, { from: a, to: b, head: false }), j, k, x, w, v, r, f, t, i;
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
      var up = function (x, y) { return x - y; };
      if (!pairs.length) { D.rows.in = A.n; D.rows.out = B.n; rowsIn = null; rowsOut = null; rowsChanged = null; return; }
      if (id) {
        // the names that stand on several rows, and the rows with no name: a row that stands there word for word is that row; of the others a name's rows are paired as they stand
        // (a row with no name is no row of before: it is new, and one of before that is not found is gone). So the rows before, with those new and without those gone, are the rows now
        groups.forEach(function (g, name) {
          var by = new Map(), left = [], rest = [], x;
          g.b.forEach(function (i) { var q = by.get(kw[i]); if (q) q.l.push(i); else by.set(kw[i], { l: [i], at: 0 }); });
          g.a.forEach(function (j) { var q = by.get(kn[j]); if (q && q.at < q.l.length) fromRow[j] = q.l[q.at++]; else left.push(j); });
          by.forEach(function (q) { for (var y = q.at; y < q.l.length; y++) rest.push(q.l[y]); }); rest.sort(up);
          for (x = 0; x < left.length; x++) { if (name >= 0 && x < rest.length) { fromRow[left[x]] = rest[x]; fresh[left[x]] = 2; rowsChanged.push(left[x]); } else { fresh[left[x]] = 1; rowsIn.push(left[x]); } }
          for (x = name >= 0 ? left.length : 0; x < rest.length; x++) rowsOut.push(rest[x]);
        });
        if (groups.size) { rowsIn.sort(up); rowsOut.sort(up); rowsChanged.sort(up); }
        D.by = id.key; D.rows.in = rowsIn.length; D.rows.out = rowsOut.length; D.rows.changed = rowsChanged.length; return;
      }
      // with no naming column: by what they hold, by the one rule a Save is told by
      var split = function (t) { return t.split("\u0001"); }, e = V.changed(kw, kn, function (i, j) { var x = split(kw[i]), y = split(kn[j]), n = 0; for (var c = 0; c < x.length; c++) if (x[c] !== y[c]) n++; return n; }, M), j;
      D.rows.in = e.in.rows; D.rows.out = e.out.rows;
      fresh = new Uint8Array(A.n); fromRow = new Int32Array(A.n).fill(-1);
      for (j = 0; j < kn.length; j++) { fromRow[j] = e.rows.from[j]; if (fromRow[j] < 0) { fresh[j] = 1; rowsIn.push(j); } }
      rowsOut = Array.prototype.slice.call(e.rows.gone).sort(up); rowsChanged = Array.prototype.slice.call(e.rows.near).sort(up); rowsChanged.forEach(function (j) { fresh[j] = 2; }); D.rows.changed = rowsChanged.length;
    }).then(function () {
      // 5b. the rows that stand a second time, word for word: the app's one count of them (PORTAL.ledger.twice, what About this data is handed), a table a run; never counted here
      if (id || !pairs.length || !P.ledger || !P.ledger.twice) return null;
      return run(2, 1, function (a, b) { for (var x = a; x < b; x++) { if (x) twiceA = P.ledger.twice(A.d.rows); else twiceB = P.ledger.twice(B.d.rows); } });
    }).then(function () {
      // 6. the figures: far off, a column a run; and a total that moved far
      var figs = []; pairs.forEach(function (q, p) { if ((fa[p].kind === "sum" || fa[p].kind === "avg") && fb[p].kind === fa[p].kind) figs.push(p); });
      return run(figs.length, 1, function (a, b) {
        for (var x = a; x < b; x++) {
          var p = figs[x], at = pairs[p][1], atB = pairs[p][0], key = A.cols[at], ca = fa[p], cb = fb[p], m = F.more ? F.more(A.d, key, ca) : null, news = [];
          if (m && m.far && m.far.n) {
            F.rows(A.d, key, "far", m).forEach(function (j) {
              if (fresh[j] === 1 || (fromRow[j] >= 0 && B.d.rows[fromRow[j]][atB] !== A.d.rows[j][at])) news.push(j);
            });
            if (news.length) put({ kind: "far", key: key, label: A.head[at], n: news.length, low: m.far.low, high: m.far.high, rows: news, check: "between:" + key,
              examples: news.slice(0, EX).map(function (j) { return { row: j, v: A.d.rows[j][at], says: says(A, j, id ? id.at : -1) }; }) });
          }
          if (ca.kind === "sum" && B.n && ca.sum !== null && cb.sum !== null && ca.sum !== cb.sum && !wordy(A.d, key) && !wordy(B.d, B.cols[atB])) {
            var share = cb.sum ? (ca.sum - cb.sum) / Math.abs(cb.sum) : null, more = (A.n - B.n) / B.n;
            if (share === null || (ca.sum < 0) !== (cb.sum < 0) || Math.abs(share - more) > MOVED) put({ kind: "total", key: key, label: A.head[at], n: 1, was: cb.sum, now: ca.sum, had: B.n, has: A.n, examples: [] });
          }
        }
      });
    }).then(function () {
      // 7. the findings, in their order
      var row = function (T, first) { return function (j) { return { row: j, says: says(T, j, first) }; }; }, top = function (l) { return l.slice(0, EX).map(function (t) { return { name: t.name, n: t.n }; }); }, sum = function (l) { return l.reduce(function (n, t) { return n + t.n; }, 0); };
      if (D.rows.in) put({ kind: "rows-in", n: D.rows.in, rows: rowsIn, examples: rowsIn ? rowsIn.slice(0, EX).map(row(A, id ? id.at : -1)) : [] });
      if (D.rows.out) put({ kind: "rows-out", n: D.rows.out, rows: rowsOut, examples: rowsOut ? rowsOut.slice(0, EX).map(row(B, id ? id.atB : -1)) : [] });
      if (D.rows.changed) put({ kind: "rows-changed", n: D.rows.changed, rows: rowsChanged, examples: rowsChanged.slice(0, EX).map(row(A, id ? id.at : -1)) });
      var cin = [], cout = [], ren = []; A.cols.forEach(function (k, j) { if (!inA[j]) cin.push({ key: k, label: A.head[j] }); }); B.cols.forEach(function (k, i) { if (!inB[i]) cout.push({ key: k, label: B.head[i] }); });
      pairs.forEach(function (q) { if (LB[q[0]] !== LA[q[1]]) ren.push({ key: A.cols[q[1]], was: B.head[q[0]], now: A.head[q[1]] }); });
      if (cin.length) put({ kind: "cols-in", n: cin.length, cols: cin.map(function (c) { return c.key; }), examples: cin.slice(0, EX) });
      if (cout.length) put({ kind: "cols-out", n: cout.length, cols: cout.map(function (c) { return c.key; }), examples: cout.slice(0, EX) });
      if (ren.length) put({ kind: "cols-renamed", n: ren.length, examples: ren.slice(0, EX) });
      watch.forEach(function (w) {
        if (w.vals.length) { var f = { kind: "values", key: w.key, label: w.label, n: w.vals.length, of: sum(w.vals), rows: w.rv, examples: top(w.vals) }; if (w.months) f.month = 1; else f.check = "list:" + w.key; put(f); }
        if (w === id && w.twice.length) put({ kind: "twice", key: w.key, label: w.label, n: w.twice.length, of: sum(w.twice), rows: w.rt, check: "unique:" + w.key, examples: top(w.twice) });
        if (w.like.length) put({ kind: "alike", key: w.key, label: w.label, n: w.like.length, of: sum(w.like), rows: w.rl, examples: w.like.slice(0, EX).map(function (t) { return { name: t.name, like: t.like, n: t.n }; }) });
      });
      if (twiceA > twiceB) put({ kind: "twice", n: twiceA, was: twiceB, rows: null, examples: [] });
      KINDS.forEach(function (k) { if (F0[k]) D.finds = D.finds.concat(F0[k]); });
      return D;
    });
  }

  // ---- the words
  function ways(o) {
    o = o || {}; var str = function (v) { return String(v); };
    return { count: typeof o.count === "function" ? o.count : str, figure: typeof o.figure === "function" ? o.figure : function (k, v) { return String(v); } };
  }
  var ONE = { "rows-in": [" new row", " new rows"], "rows-out": [" row is gone", " rows are gone"], "rows-changed": [" row reads otherwise", " rows read otherwise"], "cols-in": [" new column", " new columns"], "cols-out": [" column is gone", " columns are gone"], "cols-renamed": [" column has a new name", " columns have a new name"],
    values: [" value never seen before", " values never seen before"], far: [" figure far off", " figures far off"], twice: [" value stands more than once now", " values stand more than once now"],
    rows2: [" row stands a second time, word for word", " rows stand a second time, word for word"], alike: [" new value looks like one already there", " new values look like one already there"] };
  function say(f, o) {
    if (!f || KINDS.indexOf(f.kind) < 0) return null;
    var w = ways(o), own = function (t) { return { own: String(t) }; }, n = own(w.count(f.n)), many = function (k) { return ONE[k][f.n === 1 ? 0 : 1]; }, on = function (v) { return ["On ", own(w.count(v)), v === 1 ? " row" : " rows"]; };
    var fig = function (v) { return own(w.figure(f.key, v)); }, out = { text: [], sub: [] };
    if (f.kind === "total") { out.text = [own(f.label), ": ", "the total moved from ", fig(f.was), " to ", fig(f.now)]; if (f.had !== f.has) out.sub = ["The rows went from ", own(w.count(f.had)), " to ", own(w.count(f.has))]; return out; }
    if (f.kind === "twice" && !f.key) { out.text = [n, many("rows2")]; if (f.was) out.sub = [own(w.count(f.was)), " before"]; return out; }
    out.text = f.key ? [own(f.label), ": ", n, many(f.kind)] : [n, many(f.kind)];
    if (f.kind === "far") out.sub = ["Outside ", fig(f.low), " to ", fig(f.high)];
    else if ((f.kind === "values" || f.kind === "twice" || f.kind === "alike") && f.of) out.sub = on(f.of);
    return out;
  }
  function line(d, o) {
    if (!d || d.first) return ["The first file: there is none before it to compare with."];
    var out = []; list(d.finds).forEach(function (f) { var s = say(f, o); if (!s) return; if (out.length) out.push(", "); out = out.concat(s.text); });
    return out.length ? out : ["Nothing changed since the last file."];
  }

  // ---- what is kept
  function text(v, n) { return typeof v === "string" || typeof v === "number" ? tidy(v).slice(0, n).trim() : ""; }
  function int(v) { return typeof v === "number" && isFinite(v) && v > 0 ? Math.floor(v) : 0; }
  function num(v) { return typeof v === "number" && isFinite(v) ? v : null; }
  function example(kind, f, e) {
    if (!e || typeof e !== "object") return null; var o = {}, s;
    if (kind === "cols-in" || kind === "cols-out") { o.key = text(e.key, 40); o.label = text(e.label, 60); return o.key ? o : null; }
    if (kind === "cols-renamed") { o.key = text(e.key, 40); o.was = text(e.was, 60); o.now = text(e.now, 60); return o.key ? o : null; }
    if (kind === "values" || kind === "alike" || (kind === "twice" && f.key)) { o.name = text(e.name, 120); if (kind === "alike") o.like = text(e.like, 120); o.n = int(e.n); return o.name && o.n ? o : null; }
    o.row = int(e.row); if (kind === "far") { o.v = num(e.v); if (o.v === null) return null; }
    s = list(e.says).map(function (t) { return text(t, 60); }).filter(Boolean).slice(0, SAYS); o.says = s; return o;
  }
  function clean(v) {
    if (!v || typeof v !== "object" || Array.isArray(v) || v.v !== 1 || !Array.isArray(v.finds)) return null;
    var r = v.rows && typeof v.rows === "object" ? v.rows : {}, out = { v: 1, rows: { was: int(r.was), now: int(r.now), in: int(r.in), out: int(r.out), changed: int(r.changed) }, by: text(v.by, 40), finds: [] };
    if (v.first === true) out.first = true;
    v.finds.forEach(function (f) {
      if (!f || typeof f !== "object" || KINDS.indexOf(f.kind) < 0 || !int(f.n) || out.finds.length >= MOST) return;
      var o = { kind: f.kind, n: int(f.n) }, col = f.kind === "values" || f.kind === "far" || f.kind === "alike" || f.kind === "total" || (f.kind === "twice" && text(f.key, 40));
      if (col) { o.key = text(f.key, 40); o.label = text(f.label, 60); if (!o.key) return; }
      if (f.kind === "values" || f.kind === "alike" || (f.kind === "twice" && col)) o.of = int(f.of);
      if (f.kind === "values" && f.month === 1) o.month = 1;
      if (f.kind === "twice" && !col) o.was = int(f.was);
      if (f.kind === "far") { o.low = num(f.low); o.high = num(f.high); if (o.low === null || o.high === null) return; }
      if (f.kind === "total") { o.was = num(f.was); o.now = num(f.now); o.had = int(f.had); o.has = int(f.has); if (o.was === null || o.now === null) return; }
      if (typeof f.check === "string" && /^(list|between|unique):/.test(f.check) && f.check.slice(f.check.indexOf(":") + 1) === o.key) o.check = f.check;
      o.examples = list(f.examples).slice(0, EX).map(function (e) { return example(f.kind, o, e); }).filter(Boolean);
      out.finds.push(o);
    });
    out.finds.sort(function (a, b) { return KINDS.indexOf(a.kind) - KINDS.indexOf(b.kind); });
    return out;
  }
  function keep(d) { return clean(d); }

  P.newer = { KINDS: KINDS, ACTS: ACTS, WORDS: WORDS, MOVED: MOVED, compare: compare, acts: acts, say: say, line: line, keep: keep, clean: clean };
  if (P.shell && P.shell.lang && P.shell.lang.more) P.shell.lang.more(WORDS);
})();
