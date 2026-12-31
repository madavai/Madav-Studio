  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: noted, ntCut, ntGrow, ntOver, SEEN
  offers on PORTAL: nothing
  uses model.js: C, D, DIM, DIMS, eff, env, MEAS, NODIM, num
  uses lines.js: apart, bareCur, clean, cube, hidOf, keyFn, LENS (set), lensMake, OVER, OWNIO, text
  uses times.js: isT, tmCan, tmDays, tmDim, tmOwn
  uses pivots.js: pvFig
  uses kpi.js: copy, derive, DRY (set), kpi
  uses reading.js: askOf, BOOK, bookData
  uses on PORTAL figures.js: figures
  uses on PORTAL ledger.js: ledger
  uses on PORTAL plot.js: plot
  uses on PORTAL beside.js: beside
  */
  // ---- what the line under a chart compares (PORTAL.notice; step FF3, observation 553 and point F698): the figures the tile itself is drawn from, never a count of its own.
  // The one drawer is run dry (`DRY`) up to the lines it would count (`SEEN`): its filters, the page's, a level gone down to, a controller it follows, all as drawn. Then:
  //   over time     (by day, week, month, quarter, year, or a year beside another) its whole, a figure a period as its axis has them, every year in its place
  //   by a name     each member month by month, and the whole; a month a member has no row in is null: it is not there, never 0
  // A calculation is the chart's own (PORTAL.figures.derive); one that only climbs (a running total, a year to date) says nothing. Of a last period that is not
  // over (PORTAL.notice.over) only what is high already is said, and only of a figure that can only grow (`ntGrow`); else the one before it speaks: over for the measure the line speaks of, by the rows that hold a figure of it (a plan to December beside
  // actual figures to July ends in July), of the whole source, never of the rows a filter leaves
  //   noted(it, L)   `it` { id, kpi }, `L` as `figs` takes it -> { g, time, months, names, tot: { v, s }, rows, late (how many of its last periods are not over), up (it can only grow) }, or null
  //   ntOver(keys)   { month: { "": { d, w, m, q, y }, m0: ... }, ... } the last period that is over, a date field and a measure each ("": by every row): what a downloaded page is told
  var SEEN = null;
  // which period is over and whether a figure can only grow stand in views/lib/widgets-noted-period-over-whether.js (step 40), reached through the bridge: made once an engine
  var NT = PORTAL.cutWidgetsNotedPeriodOverWhether.notedRules({ C: C, D: D, DIMS: DIMS, MEAS: MEAS, pvFig: pvFig, tmOwn: tmOwn, tmDays: tmDays, bookData: bookData, ntSpan: ntSpan, value: PORTAL.figures.value, once: PORTAL.ledger.once,
    ready: function () { return !!(PORTAL.notice && PORTAL.periods); }, over: function (l, g) { return PORTAL.notice.over(l, g); }, day: function (n) { return PORTAL.periods.day(n); } }),
    ntDays = NT.ntDays, ntBases = NT.ntBases, ntLast = NT.ntLast, ntGrow = NT.ntGrow, ntOver = NT.ntOver, ntLeast = NT.ntLeast;
  function noted(it, L, mark) {      // (`mark`: what the asker lays on the description as `pin` does, a month a controller lays on top)
    var d = it && it.kpi ? clean(copy(it.kpi)) : null, was = [LENS, DRY, SEEN], got = SEEN = {}; if (!d || !MEAS[d.m]) { SEEN = was[2]; return null; }
    if (it.id) d.id = String(it.id); if (mark) mark(d); if (L !== false) LENS = L || lensMake(); DRY = true;
    try { kpi(d, "wg-" + d.id); } catch (e) { got.rows = null; } finally { LENS = was[0]; DRY = was[1]; SEEN = was[2]; }
    if (!got.rows || !got.rows.length) return null; var q = got.d, m = eff(q), cut = got.cut === undefined ? null : got.cut, hid = PORTAL.beside.FORMS[q.form] ? Object.keys(hidOf(q)).sort() : [], up = !!got.up, work = function () { try { return notedOf(q, got.rows, hid, cut, up); } catch (e) { return null; } };
    return !m || m.join ? work() : BOOK.ask(got.rows, PORTAL.ledger.sig(["noted", askOf(q), hid, cut, up]), work);
  }
  // what a chart runs by: the date field `k`, its period `g`, the grouping `t` counted; `time`: along its axis (else its members' months are read)
  function ntAxis(d) {
    var k0 = NODIM[d.form] ? "" : (d.dims || [])[0] || "", p0 = DIM[k0] && DIM[k0].tm, pv = d.form === "pivot" && d.pv && d.pv.r && d.pv.r[0];
    if (p0) return { time: true, k: p0.k, g: d._sy || p0.g, t: d._sy ? tmDim(p0.k, d._sy) : k0 }; if (!k0 || !tmOwn(k0)) return { time: false, k: "month", g: "m", t: "month" };
    return pv && pv.k === k0 && pv.g && tmCan(k0, pv.g) ? { time: true, k: k0, g: pv.g, t: tmDim(k0, pv.g) } : { time: true, k: k0, g: tmOwn(k0), t: k0 };
  }
  // every line of the source under the filters on time alone (a chart's own among them), or null where time is not filtered: a filter on time can leave a period in part (a quarter
  // with two of its months chosen), and whoever has no row in December has a finished quarter all the same
  function ntSpan(d, k) {
    var c0 = OVER && OVER.bare ? bareCur() : env.cur() || {}, all = c0.every || c0.rows || [], mine = apart(d) || !!d._ap, past = c0.loose || c0.without, f = {}, rows,
      rest = DIMS.map(function (x) { return x.key; }).concat(Object.keys(MEAS)).filter(function (x) { return x !== "month" && x !== k; });
    rows = mine ? all : LENS ? LENS.rows(all, rest) : past ? past(rest) : c0.rows || all; if (OVER && !mine) rows = OVER.rows(rows, rest);
    ["month", k].forEach(function (x) { if (d.f && d.f[x]) f[x] = d.f[x]; }); if (Object.keys(f).length) rows = PORTAL.filters.own(rows, f, null, OWNIO).rows;
    return rows.length === all.length ? null : rows;
  }
  // the last period a chart may speak of: over in the whole source and under the filters on time; asked while the chart is run dry, under the view it stands in. `every`: by each period
  function ntCut(d, every) {
    var A = ntAxis(d), all = bookData(), some; if (C[A.k] === undefined || !all || !PORTAL.notice) return null; some = ntSpan(d, A.k);
    var at = function (g) { return ntLeast(ntBases(d).reduce(function (l, b) { return l.concat(ntLast(all, A.k, b)[g], some ? ntLast(some, A.k, b)[g] : null); }, [])); };
    if (!every) return at(A.g); var o = {}; ["d", "w", "m", "q", "y"].forEach(function (g) { var p = at(g); if (p !== null) o[g] = p; }); return o;
  }
  // the lines without the colours a reader put away on the legend, as the chart's own totals leave them out (`hid`: their keys, a chart split by colour); null: nothing is left to say
  function ntShown(d, rows, hid) {
    if (!hid.length) return rows; if (PORTAL.beside.on(d)) return hid.indexOf("=0") >= 0 ? null : rows; if (!d.split) return rows;
    var m = eff(d), all = cube(rows, d, 0, PORTAL.plot.apart(4, d.sort)).keys2, on = all.filter(function (k) { return hid.indexOf(k) < 0; }), kf = keyFn(rows, d.split, m); if (!on.length || on.length === all.length) return rows;
    return rows.filter(function (r) { var k = String(kf(r)); return on.indexOf(all.indexOf(k) >= 0 ? k : "~") >= 0; });
  }
  function notedOf(d, rows, hid, cut, up) {
    rows = ntShown(d, rows, hid || []); if (!rows || !rows.length) return null;
    var ds = d.dims || [], A = ntAxis(d), k = A.k, t = A.t, g = A.g, one = ds.length === 1 && !d.split;
    if (C[k] === undefined) return null; var time = A.time, calc = time && one ? d.calc : "", names = t === k ? ntDays(k) : null; if (/^(run|ytd|ytdy)$/.test(calc)) return null;
    var per = function (x) { return names ? String(names[x]) : String(x); }, base = Object.assign({}, d, { form: "bars", dims: [], split: "", calc: "" }), q = cube(rows, Object.assign({}, base, { dims: [t] }), 0, 0);
    q.keys1 = q.keys1.filter(function (x) { return x !== "~"; }).sort(function (x, y) { return per(x) < per(y) ? -1 : 1; }); if (calc) derive({ calc: calc }, q);
    var ks = q.keys1.filter(function (x) { return q.v1[x] != null; }), m = q.m, wr = function (v) { return v == null ? "\u2013" : String(m.fmt(v)); }, late = cut == null ? 0 : ks.filter(function (x) { return per(x) > cut; }).length;
    var out = { g: g, months: ks.map(per), names: ks.map(function (x) { return String(text(t, x)); }), tot: { v: ks.map(function (x) { return num(q.v1[x]); }), s: ks.map(function (x) { return wr(q.v1[x]); }) }, rows: [] }; if (time) out.time = 1; if (late) { out.late = late; if (up && !calc) out.up = 1; }
    var by = calc || NODIM[d.form] ? "" : ds.filter(function (x) { return DIM[x] && !isT(x) && !tmOwn(x); })[0]; if (!by || !ks.length) return out;
    var c = cube(rows, Object.assign({}, base, { dims: [by], split: t }), 0, 0),      // (asked in the very words `figs0` asks, so the two share their sums)
      at = function (a) { return function (x) { var v = c.cell[a + "|" + x]; return typeof v === "number" ? v : null; }; };
    var mem = c.keys1.filter(function (a) { return a !== "~" && c.v1[a] != null; }), few = d.top && mem.length > d.top + 1 ? mem.slice().sort(function (x, y) { return (c.v1[y] - c.v1[x]) * (d.tl ? -1 : 1); }).slice(0, d.top) : null;      // the largest (or smallest) the chart keeps
    mem.filter(function (a) { return !few || few.indexOf(a) >= 0; }).slice(0, 12)      // the first twelve in the chart's own order, those it shows first
      .forEach(function (a) { var v = ks.map(at(a)); out.rows.push({ n: String(text(by, a, true)), v: v, s: v.map(wr) }); });
    return out;
  }
