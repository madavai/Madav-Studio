  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: pivotForm, pvCards, pvCarry, pvDay, pvFig, pvIn, pvKnown, PVSTOOD, pvWhy, VDIMS
  offers on PORTAL: nothing
  uses model.js: C, D, DF (set), DIM, DIMS, eff, env, h, has, LIVE, MEAS, MI, root, view, X
  uses lines.js: clean, cube, isOn, keyFn, LENS, low, own, pick, press, ruleSays, text
  uses times.js: timed
  uses ways.js: wyPivot
  uses apiece.js: EACHM, EACHP, itself, keysOf, lineAt, pvPer
  uses forms.js: hdAgain
  uses more.js: later
  uses kpi.js: apply, at, copy, DRY, EXPORT, layout, said
  uses hand.js: dashTell, editOn, HOLD
  uses heads.js: coreOk, ownMeasures
  uses reading.js: board, bookData, openLines, RECS, ROWSOF
  uses markmenu.js: markOf
  uses on PORTAL figures.js: figures
  uses on PORTAL ledger.js: ledger
  uses on PORTAL columns.js: columns
  uses on PORTAL model.js: overRoot
  set by options.js: PVSTOOD. Why: on while a tile is drawn for a downloaded file, so that a pivot table stands whole in it. Taken apart: the drawing
    for a file says so to the pivot table.
  */
  // ---- the pivot table (step PT1; the owner, 23 December 2026: "the pivot table is not dynamic in our dashboards"; decisions 9696 to
  // 9719). Its rules are pure and stand after the shell (templates/pivot.js, PORTAL.pivot; templates/periods.js, PORTAL.periods): what is
  // kept (`pv`, the four boxes), a pivot kept before read, the tree of rows and columns, every figure and how it is shown. This part
  // hands them the page's lines as columns (PORTAL.columns, the engine's own), asks `cube` for a measure that is not a line's own figure,
  // and draws what they answer: any number of rows with sub-totals at every level that open and shut, up to two fields across, every
  // value under every column, filters in a row over the table and on each heading, the order by a press on a heading, a search, colour by
  // value, and what a figure is made of in its foot. Worked out once per list of lines and pivot (`pvOnce`, counted as `pivot`): an
  // open, a shut, an order, a search and a look walk no line. Past 200 rows only the rows in view are elements.
  var PVD = {}, VDIMS = {}, PVW = typeof WeakMap === "function" ? new WeakMap() : null, PVSTOOD = false;      // PVSTOOD: a tile is drawn for the page's file (board.stands)
  // a pivot's working out, kept with its list of lines: the last four, so a field dragged back and forth is answered from what was worked
  // out, and a list never holds every pivot a reader tried (each holds its columns' sums)
  function pvOnce(rows, key, work) {
    var m = PVW && rows && typeof rows === "object" ? PVW.get(rows) : null, i; if (PVW && !m && rows && typeof rows === "object") PVW.set(rows, m = []);
    if (m) for (i = 0; i < m.length; i++) if (m[i][0] === key) { m.push(m.splice(i, 1)[0]); return m[m.length - 1][1]; }
    PORTAL.ledger.did("pivot"); var w = work(); if (m) { m.push([key, w]); if (m.length > 4) m.shift(); } return w;
  }
  // the day a line's date gave (step IN2: it stands beside the month in the row; F74): fn(line) -> its number, or null where the file holds
  // the month alone; null: no day of that column is known
  function pvDays(k) { return (DIM[k] && env.day && env.day(k)) || null; }
  function pvDay(k) { if (pvDays(k)) return "d"; if (k === "month") return DIM.month ? "m" : ""; if (!DIM[k] || !D || !D.dims || !D.dims[k] || !PORTAL.periods) return ""; if (PVD[k] === undefined) PVD[k] = PORTAL.periods.holds(D.dims[k]); return PVD[k]; }      // a second date of a file groups by its months: a day field too
  // a line's own figure under a measure, or nothing where the measure is no figure of one line (people counted once, a ratio, a joined one)
  function pvFig(m) {
    if (!m || m.people || m.ids || m.join || m.one || m.count || (m.ratio && !m.avg)) return null;
    if (typeof m.of === "function") return m.of;
    if (m.avg) return function (r) { var a = m.add(undefined, r); return a && a[1] ? a[0] : null; };      // a file's rate or share: its line's value as the average reads it, an empty cell no value
    return typeof m.colsum === "number" ? function (r) { return r[m.colsum]; } : typeof m.col === "number" ? function (r) { return r[m.col]; } : null;
  }
  function pvKnown() { return { dim: function (k) { return !!DIM[k] && k !== "month" && !pvDay(k); }, day: pvDay, fig: function (k) { return k !== "rows" && !!pvFig(MEAS[k]); }, meas: function (k) { return !!MEAS[k]; } }; }
  // what is kept of a pivot, made safe, and the engine's own slots written from it: `clean` asks this before anything else, so every rule
  // that reads a description by its keys (a column gone, its title, a press that filters the page, a template, the assistant) reads true
  // values. A key the data does not hold stays, and `fits` says so (never silently dropped)
  function pvIn(d) {
    var PV = PORTAL.pivot, o = {}; Object.keys(d).forEach(function (k) { o[k] = d[k]; });
    if (!PV) { if (d.pv && typeof d.pv === "object") o.pv = copy(d.pv); else delete o.pv; return o; }      // the rules have not come yet: kept as it is, cleaned when it is drawn
    o.pv = PV.clean(d.pv && typeof d.pv === "object" ? d.pv : wyPivot(PV.read(d))); var s = PV.slots(o.pv, { dim: function (k) { return !(MEAS[k] && !DIM[k]); }, day: function () { return ""; } });
    ["dims", "split", "more", "pas", "top"].forEach(function (k) { o[k] = s[k]; }); if (s.m) ["m", "op", "mb", "per", "uname", "unit"].forEach(function (k) { o[k] = s[k]; });
    if (s.ag) o.ag = s.ag; else if (s.m) delete o.ag; delete o.by; delete o.by2; return o;
  }
  function pvWhy(def) {
    var pv = def.pv, K = pvKnown(), why = ""; if (!pv || !PORTAL.pivot) return "";
    (pv.r || []).concat(pv.c || [], pv.f || []).forEach(function (e) { if (!K.dim(e.k) && !K.day(e.k) && !K.fig(e.k)) why = why || "One of its fields is not in this data."; });
    (pv.v || []).forEach(function (x) { if (x.m ? !MEAS[x.m] || (x.mb && !MEAS[x.mb]) || (x.per && !MEAS[x.per]) : !DIM[x.k]) why = why || "One of its values is not in this data."; });
    return why;
  }
  // slots changed by their own keys (an option's row, a form taken): the pivot is read again from them, what they cannot say kept
  function pvCarry(d, was) { var PV = PORTAL.pivot, sl = function (x) { return JSON.stringify([x.m, x.op, x.mb, x.per, x.uname, x.unit, x.dims, x.split, x.more, x.pas, x.top]); }; if (PV && d.form === "pivot" && d.pv && was && sl(d) !== was) d.pv = PV.merge(PV.clean(d.pv), d); return d; }
  // a pivot's fields over a list of the page's lines, by the one rule (PORTAL.pivot.fields): what this engine holds of them. A member goes by its name, a day by its period
  function pvFields(every) {
    return PORTAL.ledger.once(every, "pvf", function () {
      return PORTAL.pivot.fields({ every: every, once: function (k, work) { return PORTAL.ledger.once(every, k, work); }, kind: function (k) { return pvDay(k) || (k === "month" && DIM.month) ? "day" : DIM[k] ? "word" : "fig"; },
        raw: function (k) { var c = C[k]; return function (r) { return r[c]; }; }, groups: function (k) { return PORTAL.columns.group(every, C[k]); }, sheet: function (k) { return PORTAL.names.by(DIM[k]) || false; },
        name: function (k, v) { return k !== "month" ? String(X.label(k, v)) : typeof v === "number" || /^\d{1,4}$/.test(String(v)) ? (X.M || [])[+v] || "" : v || ""; }, day: pvDays,
        fig: function (k) { return pvFig(MEAS[k]); }, fmt: function (k, v) { return MEAS[k].fmt(v); }, month: function (k) { return DIM.month ? String(text("month", k)) : ""; } });
    });
  }
  function pvGroup(every, e) { return pvFields(every).group(e); }
  // a member's place in its grouping by its name: what a press on it hands the page's filters
  function pvIx(every, k) { return PORTAL.ledger.once(every, "pvi|" + k, function () { var G = PORTAL.columns.group(every, C[k]) || PORTAL.pivot.group(every, C[k]), out = {}; G.keys.forEach(function (raw) { var n = String(X.label(k, raw)); if (!has(out, n)) out[n] = /^\d+$/.test(raw) ? +raw : raw; }); return out; }); }
  // what the rules are handed: the lines its filters let through, its fields and values as columns, and the engine's answer for a measure
  // that is not a line's own figure (`cube`, level pair by level pair, the lines grouped by the very members the tree holds)
  // `each`: the lines a Change between two periods is counted from, each period ranked by itself (step R-Filter-3)
  function pvSrc(def, pv, rows, each) {
    var PV = PORTAL.pivot, K = PORTAL.columns, every = (D && D.rows) || bookData(), ln = Array.isArray(every) ? K.lines(every, rows) : null, i, kept = null;
    if (!ln) { every = rows; ln = new Int32Array(rows.length); for (i = 0; i < ln.length; i++) ln[i] = i; }
    var FS = pvFields(every), all = ln, two = null; ln = FS.narrow(ln, pv); if (each) { two = PV.two(pv, ln, FS.narrow(K.lines(every, each) || numbered(every, each), pv), every.length); ln = two.ln; all = null; }
    function mine(vi) {
      if (two && two.on) { var w9 = two.on[vi], l9 = []; if (!kept) kept = []; if (kept[vi]) return kept[vi]; for (var y = 0; y < ln.length; y++) if (w9[ln[y]]) l9.push(every[ln[y]]); return (kept[vi] = l9); }
      if (!kept) { if (ln === all) kept = rows; else { kept = new Array(ln.length); for (var x = 0; x < ln.length; x++) kept[x] = every[ln[x]]; } } return kept; }
    // (a member as the engine groups by it: a person stands under one member only, `keyFn`)
    function path(fs, sets) { return FS.path(fs, sets, function (e, rs, m) { return e.k === "month" ? null : keyFn(rs, e.k, m); }); }
    return { ln: ln, on: two && two.on, every: every, byName: def.sort === "name",
      fields: pv.r.concat(pv.c).map(function (e) { return pvGroup(every, e); }),
      vals: pv.v.map(function (x) {
        if (x.k) { var cg = K.group(every, C[x.k]) || PV.group(every, C[x.k]), none = -1; cg.keys.forEach(function (raw, n) { var nm = String(X.label(x.k, raw)); if (nm === "" || nm === "Not given (empty)" || (nm === "Not given" && (D.dims[x.k] || [])[raw] !== PORTAL.filters.TYPED)) none = n; }); return { g: cg, none: none }; }      // none: the member that says nothing, never counted
        var m = MEAS[x.m]; if (x.op || x.per) return null; if (m.one || x.m === "rows") return { v: null, own: "count" };      // lines, or a file's rows: one a line
        if (!pvFig(m)) return null; var c = FS.column(x.m); return { v: c.v, has: c.has, unit: c.unit, gaps: c.gaps, own: m.over ? "div" : m.avg ? "avg" : "sum", two: m.over ? PORTAL.ledger.once(every, "pvo|" + x.m, function () { return PV.pairs(every, m.pair); }) : null, by: m.over ? m.by() : 1 };
      }),
      ask: function (vi, i, j, kr, kc, sig) {
        var x = pv.v[vi], id = "\u0002" + sig + "\u0002" + i + "\u0002" + j, vd = { form: "bars", m: x.m, per: x.per || "", op: x.op || "", mb: x.mb || "", uname: "", unit: "", split: "", dims: [], sort: "value", twice: def.twice };
        if (i) { VDIMS[id + "r"] = path(pv.r.slice(0, i), kr); vd.dims.push(id + "r"); } if (j) { VDIMS[id + "c"] = path(pv.c.slice(0, j), kc); vd.dims.push(id + "c"); }
        try { var q = cube(mine(vi), vd, 0, 0); return { v: q.v1, total: q.total }; } finally { delete VDIMS[id + "r"]; delete VDIMS[id + "c"]; }
      } };
  }
  board.timed = function (d) { return timed(clean(copy(d))); };      // a chart as it is drawn, for its page's file (step CP1b)
  // the months as a chart that says how they are written writes them (`df`), for its page's file: { "2026-01": "Jan 26" }
  board.months = function (df, list) { var was = DF, out = {}; DF = df; try { list.forEach(function (m) { out[m] = String(text("month", m)); }); } finally { DF = was; } return out; };
  // what the panel's cards of a pivot ask of the engine (templates/pivotcards.js, PORTAL.pivotCards, read after the first screen; step PT1b): the
  // source's fields with their kinds and a field's members. The cards are that file's; here only what the data holds is said, and the option rows
  // of before are handed on so that each keeps a place. Switched off in Admin Control (`pvbox`), the options stand as they did
  // a pivot on a slide, for the picture a presentation file takes of it (templates/present/export.js `drawn`; the reviewer's F68): what a file cannot
  // use is put away by the stylesheet (`[data-export]`); here, as the tile is fitted into its place (PORTAL.slideKit.fit asks), the table is measured
  // as the picture draws it: a little smaller where that alone makes it whole, else at its size, whole rows and whole columns only, and what is left
  // out counted in one line ("12 more rows, 3 more columns"). On the screen nothing is done: there it scrolls
  PORTAL.pvFit = function (t) {
    var b = t.querySelector(".wg-pvb"), hold = b && b.querySelector(".wg-pvw"), tb = hold && hold.querySelector("table.wg-pv"), root = t.getRootNode().host; if (!tb || !tb.tBodies[0] || !root || !root.hasAttribute("data-export")) return;
    t.parentNode.setAttribute("data-export", ""); b.style.setProperty("--pvz", "1"); b.style.removeProperty("--pvw"); hold.removeAttribute("data-more"); if (!hold.clientHeight || !hold.clientWidth) return;
    var rows = [].filter.call(tb.tBodies[0].rows, function (r) { r.classList.remove("wg-pvover"); return !r.hidden && !r.classList.contains("wg-pvsp"); }), n = Math.max(b._pvRows || 0, rows.length), W0 = hold.clientWidth, tw = tb.offsetWidth || 1, z = W0 / tw; z = z >= 1 || z < 0.75 ? 1 : z;
    var rh = (rows[0] ? rows[0].offsetHeight : 34) * z, hh = (tb.tHead ? tb.tHead.offsetHeight : 0) * z, H0 = hold.clientHeight, k = tb.getBoundingClientRect().width / tw || 1, x0 = tb.getBoundingClientRect().left, L = PORTAL.shell && PORTAL.shell.lang;
    var end = function (c) { return (c.getBoundingClientRect().right - x0) / k * z; }, say = function (n, one, many) { var w = n + (n === 1 ? one : many); return !n ? "" : L && L.t ? L.t(w) : w; };
    // the columns: a heading over several of the last ones keeps them together, so no figure stands under half a name
    var ends = rows[0] ? [].map.call(rows[0].cells, end) : [], left = 0, clip = 0;
    if (ends.length > 1 && ends[ends.length - 1] > W0 + 1) {
      var hs = tb.tHead ? tb.tHead.rows : [], over = hs.length > 1 ? [].filter.call(hs[hs.length - 2].cells, function (c) { return c.colSpan > 1; }).map(function (c) { return [end(c) - c.offsetWidth * z, end(c)]; }) : [];
      var fits = ends.filter(function (e) { return e <= W0 + 1; }), whole = fits.filter(function (e) { return !over.some(function (o) { return e > o[0] + 1 && e < o[1] - 1; }); });
      clip = (whole.length > 1 ? whole : fits).pop() || W0; left = ends.filter(function (e) { return e > clip; }).length;
    }
    // the rows: the line that counts takes a row's room, the total stays
    var fit = Math.max(1, Math.floor((H0 - hh - (left ? rh : 0)) / rh)); if (n > fit && !left) fit = Math.max(1, Math.floor((H0 - hh - rh) / rh));
    var more = Math.max(0, n - fit), total = rows.filter(function (r) { return r.classList.contains("sum"); })[0];
    rows.forEach(function (r, i) { r.classList.toggle("wg-pvover", more > 0 && r !== total && i >= fit - (total ? 1 : 0)); });
    b.style.setProperty("--pvz", String(Math.round(z * 1000) / 1000)); if (left) b.style.setProperty("--pvw", Math.floor(clip) + "px");
    // one line or two under it: what is left out, and what the figures are narrowed to (the filters' row is no part of the picture); a row more
    // gives way where they need its room
    var only = b._pvSays ? b._pvSays() : "", tell = function () { var w = [[say(more, " more row", " more rows"), say(left, " more column", " more columns")].filter(Boolean).join(", "), only].filter(Boolean).join("\n"); if (w) hold.setAttribute("data-more", w); }, vis = rows.filter(function (r) { return r !== total && !r.classList.contains("wg-pvover"); });
    tell(); while (only && vis.length > 1 && hold.scrollHeight > H0 + 1) { vis.pop().classList.add("wg-pvover"); more++; tell(); }
  };
  // the one place a pivot is worked out: the engine's lines handed to the rules (the table's, and a ready pivot's in small)
  function numbered(every, rows) { var m = lineAt(every); return Int32Array.from(rows, function (r) { return m.get(r); }); }
  function pvWork(def, pv, rows, each) { var PV = PORTAL.pivot, S = pvSrc(def, pv, rows, each), w = PV.work(pv, S); w.every = S.every; return w; }
  // what the date field of a pivot is called: the column's own heading where the page hands it (a file's "Order date"), else Month (the reviewer's F74)
  function pvDate() { return env.monthName || DIM.month.label; }
  // the tile's own filters in words
  function pvOwn(d) { var f = d.f && typeof d.f === "object" ? d.f : {}; return Object.keys(f).filter(function (k) { return PORTAL.filters.rule(f[k]) ? DIM[k] || MEAS[k] : Array.isArray(f[k]) && f[k].length && (k === "month" || DIM[k]); }).map(function (k) { return (k === "month" ? pvDate() : (DIM[k] || MEAS[k]).label) + ": " + (PORTAL.filters.rule(f[k]) ? ruleSays(f[k]) : f[k].length > 2 ? f[k].length + " " + (DIM[k] && DIM[k].many || "chosen") : f[k].map(function (v) { return k === "month" ? X.monYear(v) : X.label(k, v); }).join(", ")); }); }
  var PVPEEK = typeof WeakMap === "function" ? new WeakMap() : null;
  function pvCards(d, secs) {
    /*app<*/
    var PC = PORTAL.pivotCards, K = pvKnown(), F = [], yrs = {};
    if (d.form !== "pivot" || !PC || !PORTAL.pivot || !d.pv || !coreOk("pvbox")) return secs;
    (X.M || []).forEach(function (m) { yrs[String(m).slice(0, 4)] = 1; });
    DIMS.forEach(function (x) { var day = pvDay(x.key); F.push({ k: x.key, app: x.key === "month" && !env.monthName, label: x.key === "month" ? pvDate() : x.label, kind: day ? "day" : "word", days: day === "d", n: x.key === "month" ? (X.M || []).length : ((D.dims || {})[x.key] || []).length, years: Object.keys(yrs).length }); });
    Object.keys(MEAS).forEach(function (k) { F.push({ k: k, app: k === "rows", label: MEAS[k].label, kind: K.fig(k) ? "fig" : "own", adds: !MEAS[k].ratio }); });
    ownMeasures().forEach(function (x, i) { F.push({ k: "@" + i, label: x.name, kind: "own", adds: !x.per && x.op !== "pct" && !(MEAS[x.m] || {}).ratio, v: { m: x.m, op: x.op || "", mb: x.mb || "", per: x.per || "", uname: x.name, unit: x.unit || "" } }); });
    return PC.secs({ id: d.id, pv: d.pv, K: K, fields: F, num: function (n) { return X.grouped(n); },
      // the tile's own filters in words (the sentence says all that narrows the figures)
      own: function () { return pvOwn(d); }, days: PORTAL.periods.offers(F.some(function (f) { return f.days; })),
      // a ready pivot in small (Start from): its first three rows with their first figure, real, worked out when its card is opened and kept
      // for the list of lines (one level down the columns; never the pivot's own working out)
      peek: function (pv, across) {
        var PV = PORTAL.pivot, c0 = env.cur() || {}, rows = c0.rows || [], p1 = PV.clean(across && pv.c.length ? { r: [pv.c[0]], c: [], v: pv.v.slice(0, 1), f: [] } : { r: pv.r, c: [], v: pv.v.slice(0, 1), f: [] }, K); if (!p1 || !p1.r.length || !p1.v.length || !rows.length) return [];      // across: what stands across, down the side here (a year on year by its years)
        var m = PVPEEK && PVPEEK.get(rows), key = JSON.stringify(p1); if (PVPEEK && !m) PVPEEK.set(rows, m = {}); if (m && m[key]) return m[key];
        var w = pvWork(d, p1, rows), all = {}, x = p1.v[0], vm = x.k ? null : eff({ m: x.m, op: x.op || "", mb: x.mb || "", per: x.per || "", uname: "", unit: x.unit || "", nf: d.nf, dec: d.dec }), grand = { j: 0, b: 0, grand: true };
        w.groups().forEach(function (g) { all[g] = true; }); var l = w.rows({ open: all }).filter(function (r) { return !r.total; }), lv = p1.r.length > 1 && l.filter(function (r) { return r.i === 1; }).length < 2 ? 2 : 1;
        var out = l.filter(function (r) { return r.i === lv; }).slice(0, 3).map(function (r) { var v = w.raw(0, r, grand); return [String(w.label(false, r.i, r.a)), v == null ? "" : vm ? vm.fmt(v) : X.grouped(v)]; });
        if (m) m[key] = out; return out;
      },
      members: function (e) {
        var c0 = env.cur() || {}, G = pvGroup(c0.every || c0.rows || [], e), keys = PORTAL.pivot.listed(G);
        return { keys: keys, own: G.kind === "word", name: function (k) { return G.names ? G.names(k) : k; } };
      } }, secs);
    /*>app*/
  }
  function pivotForm(def, id, o, title, notes, cls) {
    var PV = PORTAL.pivot, PE = PORTAL.periods;
    if (!PV || !PE) {      // the rules stand after the shell (the start's size): drawn again when they have come
      if (PORTAL.late && PORTAL.late.of && !DRY) PORTAL.late.of("shell-pivot").then(function () { if (PORTAL.pivot) env.render(); });
      return DRY ? null : X.panel(cls, title, said(notes), h("p", { cls: "muted", "data-due": "shell-pivot", text: "\u2026" }));
    }
    var live = view + "|" + def.id, ALL = LIVE.pv || (LIVE.pv = {}), st = ALL[live] || (ALL[live] = { sort: null, q: "", open: {} }), mine = !LENS && at(def.id) >= 0;
    if (st.pv && st.of !== JSON.stringify(def.pv || 0)) delete st.pv;      // (what a visit changed stands on the pivot as it was then: changed in the panel since, the panel's word stands)
    var pv = PV.clean((!mine && st.pv) || def.pv || PV.read(def), pvKnown());
    if (DRY) return null;
    // whether it stands elsewhere than on its own page: its lists and its rows open over the screen then, never on the page that does not show (V21)
    var LENS0 = LENS, DR; function keeper() { var f = away() && DR.node.closest(".wg-far"); return (f && f._keep) || null; } function away() { return !!DR && !(root.contains && root.contains(DR.node)); }
    // a change of what is kept, made on the table itself (a filter): kept on the editing screen, one step of Undo; read, held for the
    // visit; on a slide or another page, for the visit (the rule of a tile's From and To)
    function put(p2, more) {
      if (keeper()) { delete st.pv; keeper()(Object.assign({}, def, { pv: p2 }, more || {})); return; }
      if (!mine) { st.pv = p2; st.of = JSON.stringify(def.pv || 0); if (away()) hdAgain(DR.node, LENS0); else env.render(); return; }      // (on a slide, or as another dashboard's chart: that chart alone is drawn again)
      var nd = clean(Object.assign({}, HOLD[def.id] || layout[at(def.id)], { pv: p2 }, more || {})); nd.id = def.id;
      if (editOn()) { delete HOLD[def.id]; apply(function () { var j = at(def.id); if (j >= 0) layout[j] = nd; }); } else { HOLD[def.id] = nd; env.render(); }
    }
    if (!pv.v.length) return X.panel(cls, title, said(notes), h("p", { cls: "muted", text: "Put a figure in Values and the table appears here." }));
    var src9 = (D && D.rows) || bookData(), per9 = itself(Object.assign({}, def, { pv: pv })) ? pvPer(pv, src9 = Array.isArray(src9) ? src9 : o.rows, function (e) { return pvGroup(src9, e); }) : null, each9 = per9 ? own(def, "", null, per9).rows : null;
    if (per9 && PORTAL.figures.pairs("prev", keysOf(each9, per9))) { o.says = per9.month ? EACHM : EACHP; if (LENS) notes.push(o.says.replace(/\.$/, "")); }
    var W = pvOnce(o.rows, PORTAL.ledger.sig([PV.core(pv), def.sort === "name" ? 1 : 0, def.twice ? 1 : 0, per9 ? per9.key : ""]), function () { return pvWork(def, pv, o.rows, each9); }).look(pv);      // its look alone changed: nothing is worked out again
    var every = W.every, summed = env.summed && MEAS.rows && MEAS.rows.of;
    // the lines behind the tile are the pivot's own: what its Filters box and the names it leaves out let through (the reviewer's F67), read when asked
    if (typeof ROWSOF === "object") Object.defineProperty(ROWSOF, def.id, { configurable: true, enumerable: true, get: function () { return W.own || (W.own = W.lines({ i: 0, a: 0 }, { j: 0, b: 0 }).map(function (j) { return every[j]; })); }, set: function (v) { Object.defineProperty(ROWSOF, def.id, { value: v, writable: true, configurable: true, enumerable: true }); } });
    PV.notes(pv, W).forEach(function (t) { notes.push(t); });
    var cap = said(notes);
    DR = PORTAL.pivotDraw({ pv: pv, W: W, st: st, put: put, h: h, icon: X.icon, grouped: X.grouped, pct: X.pct, low: low, t: function (w) { var L = PORTAL.shell && PORTAL.shell.lang; return L && L.t ? L.t(w) : w; }, base: function (k) { return k === "month" ? pvDate() : DIM[k] ? DIM[k].label : MEAS[k].label; },
      group: function (e) { return pvGroup(every, e); }, vals: pv.v.map(function (x) { return x.k ? null : eff({ m: x.m, op: x.op || "", mb: x.mb || "", per: x.per || "", uname: x.uname || "", unit: x.unit || "", nf: def.nf, dec: def.dec }); }),
      day: pvDay, dims: DIMS, recs: RECS, title: title, n: def.n, cf: def.cf, root: function () { return away() ? PORTAL.overRoot() : root; }, editing: function () { return !!(mine ? editOn() : keeper()); }, still: PVSTOOD, note: function (t) { notes.push(t); },
      // on the editing screen a heading pressed is also the part in hand: the right panel shows its card (templates/pivotcards.js; step PT1b)
      hand: function (part) { /*app<*/ var PC = PORTAL.pivotCards; if (!PC || !mine || !editOn() || !pv[part.charAt(0)][+part.slice(2)] || PC.hand(def.id) === part) return; PC.hand(def.id, part); dashTell(); /*>app*/ },
      // the tile's own filters, kept before by the names they keep
      tileOwn: Object.keys(def.f || {}).filter(function (k) { return !!DIM[k]; }).map(function (k) { return { label: DIM[k].label, names: PORTAL.filters.rule(def.f[k]) ? [ruleSays(def.f[k])] : def.f[k].map(function (n) { return k === "month" ? X.monYear(n) : n; }), drop: mine ? function () { var f2 = copy(def.f); delete f2[k]; put(copy(pv), { f: f2 }); } : null }; }),
      own: function () { return pvOwn(def); },
      // a member as the page's filters take it, or nothing where it is no member of a grouping (a quarter, a step)
      pair: function (e, m) { return e.k === "month" && (e.g || "m") === "m" && has(MI, m) ? ["month", m] : DIM[e.k] && e.k !== "month" && !pvDay(e.k) && has(pvIx(every, e.k), m) ? [e.k, pvIx(every, e.k)[m]] : null; },
      isOn: isOn, press: press, pick: pick, mark: markOf, lines: typeof openLines !== "function" ? null : function (ls, t, s) { openLines(ls.map(function (j) { return every[j]; }), t, s, away()); },      // (their window is the app's: a downloaded presentation holds none)
      // such a file holds some sources added up, each row saying how many it stands for (PORTAL.filecut): those are counted
      count: summed ? function (ls) { return ls.reduce(function (n, j) { return n + MEAS.rows.of(every[j]); }, 0); } : null });
    var sheet = DR.sheet();
    EXPORT[def.id] = later({ head: sheet.head }, sheet.rows);
    return X.panel(cls, title, cap, DR.node);
  }
