  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: compares, EACHM, EACHP, eachSays, itself, keysOf, lineAt, monthsIn, perOf, pvPer, runOf, soFar
  offers on PORTAL: nothing
  uses model.js: C, DIM, eff, inner, MEAS, NODIM
  uses lines.js: cube, own
  uses times.js: timely, tmFn
  uses pivots.js: pvDay, pvFig
  uses goals.js: goalRows
  uses on PORTAL figures.js: figures
  uses on PORTAL goal.js: goal
  uses on PORTAL ledger.js: ledger
  */
  // ---- what compares two periods ranks each of them by itself (step R-Filter-3, the point F684; decisions 10259 and 10260). A tile's own filter that ranks (the 2 largest, above
  // average) picks its rows over all that shows. A change between two periods read off those rows is not the change of the two largest: they may be others in each. So:
  // ONLY a figure known to compare two periods is counted with each of those periods ranked by itself (`own` with `each`; PORTAL.filters.apiece says where not: beside the names of
  // the ranked members), and everything else on the tile keeps the rows it has.
  //   itself(def, also)   does it hold here; `also`: the columns it was gone down through or is narrowed to
  //   perOf(dim)          the periods of a grouping over time, as `own` takes them      soFar(ms)   two: the last year so far, the same months a year before
  //   compares(def)       what a chart's own calculation or a "What changed" compares: "each" (one period of its axis on another), "far" (the year so far on the year before),
  //                       "run" (the same, at every point of its axis), "" nothing. The change beside a figure, a table's and a pivot's are asked where they are drawn
  //   pvPer(pv, ...)      the periods a pivot's Change stands between: its last field across, where that is a date
  function tmBase(k) { return DIM[k] && DIM[k].tm ? DIM[k].tm.k : k; }
  function itself(def, also) {
    var pv = def.form === "pivot" && def.pv, l = pv ? (pv.r || []).concat(pv.c || [], (pv.f || []).filter(function (e) { return Object.keys(e).some(function (k) { return k !== "k"; }); })).map(function (e) { return e.k; }) : NODIM[def.form] ? [] : def.dims.concat(def.split || [], def.multi || []);
    return C.month !== undefined && PORTAL.filters.apiece(def.f, l.concat(also || []).map(tmBase));
  }
  function atMonth(r) { return r[C.month]; }
  function perOf(dim) { return dim === "month" ? { key: "month", of: atMonth } : { key: dim, of: tmFn(dim) }; }
  function soFar(ms) {
    var last = ms[ms.length - 1] || "", y = last.slice(0, 4), was = String(+y - 1), now = {}, old = {}; ms.forEach(function (k) { if (k.slice(0, 4) === y) { now[k] = 1; old[was + k.slice(4)] = 1; } });
    return { key: "far|" + Object.keys(now).join(","), of: function (r) { var k = atMonth(r); return now[k] ? "b" : old[k] ? "a" : ""; } };
  }
  function monthsIn(rows) { var s = {}; rows.forEach(function (r) { if (r[C.month]) s[atMonth(r)] = 1; }); return Object.keys(s).sort(); }
  function compares(def) {
    var c = def.calc; if (def.form === "bridge") return def.cmp === "pick" ? "" : def.cmp === "ytd" ? "far" : "each";
    if (def.form === "figure" || def.form === "gauge") return c === "prev" || c === "prevp" ? "each" : c === "yoy" || c === "yoyp" ? "far" : "";
    return !timely(def) ? "" : c === "ytdy" ? "run" : { prev: 1, prevp: 1, yoy: 1, yoyp: 1 }[c] ? "each" : "";
  }
  // the year so far at each period of an axis, ranked as one (PORTAL.filters `running`, one pass over the lines). `prep(rows, 1)` leaves the lines the tile was gone down to or its own list lets
  // through; `of`: a small chart's own member. Only what adds up is ever offered this calculation (`calcsFor`), so a line's part of the figure is what the measure adds for it alone
  // (the same lines asked the same again, a filter taken off: the kept answer, as `cube`'s; `mk` names the member of `of`)
  function runOf(def, per, prep) {
    var o = own(def, "", null, { of: per.of, run: 1 }), left = prep(o.rows, true), on = left === o.rows ? null : new Set(left), flat = inner(def, { form: "figure", calc: "" }), m = eff(flat), fig = def.op ? null : pvFig(MEAS[def.m]);
    return function (of, mk) { return function (keys) {
      function work() { return o.run(keys, { one: function (r) { return m.add(undefined, r); }, has: fig && function (r) { return PORTAL.figures.value(fig(r)) !== null; }, on: on || of ? function (r) { return (!on || on.has(r)) && (!of || of(r)); } : null, all: function (rs) { return cube(rs, flat, 0, 0).total; } }); }
      return on ? work() : PORTAL.ledger.once(o.rows, PORTAL.ledger.sig(["so", def.m, def.ag, def.f, def.xf, per.key, def.multi, mk, keys]), work);
    }; };
  }
  function lineAt(every) { return PORTAL.ledger.once(every, "ix9", function () { var m = new Map(); every.forEach(function (r, i) { m.set(r, i); }); return { at: m }; }).at; }      // a line's place in the page's list
  function pvPer(pv, every, group) {
    var on = PORTAL.pivot.periods(pv, function (e) { return !!pvDay(e.k) || e.k === "month"; }); if (!on) return null;
    var G = on.map(group), ix = lineAt(every);
    return { key: "pv|" + JSON.stringify(on), month: on.every(function (e) { return (e.g || "m") === "m" || e.g === "y"; }) && on.some(function (e) { return (e.g || "m") === "m"; }), of: G.length === 1 ? function (r) { return G[0].at[ix.get(r)]; } : function (r) { var i = ix.get(r); return G.map(function (g) { return g.at[i]; }).join("|"); } };
  }
  var EACHM = "The change ranks each month by itself.", EACHP = "The change ranks each period by itself.";
  // the words under the tile: which of its figures picks its rows anew in every period; "" where none does, or where nothing stands beside a period to compare it with
  function keysOf(rows, per) { return PORTAL.ledger.once(rows, "ks|" + (per && per.key || "month"), function () { var s = {}, of = per && per.of || atMonth; rows.forEach(function (r) { var k = of(r); if (k != null && k !== "") s[k] = 1; }); return Object.keys(s).sort(); }); }      // (asked once of the same lines)
  function eachSays(def, o, c, per) {
    var P = PORTAL.figures.pairs, how = c === "far" ? "far" : def.form === "bridge" && def.cmp === "yoy" ? "lasty" : /^yoy/.test(def.calc) || c === "run" ? "yoy" : "prev", l, m;
    if (c) return P(how, c === "far" || per === 1 ? keysOf(o.rows, per) : cube(c === "run" ? o.over : o.rows, inner(def, { form: "columns", dims: def.dims }), 0, 0).keys1.filter(Boolean)) ? c === "each" && (per === 1 || per.key === "month") ? EACHM : EACHP : "";
    if (PORTAL.goal.on(def) && (!def.calc || def.calc === "avg") && (def.cw || (def.chg || def.sm ? "month" : "none")) === "month") { l = keysOf(o.each(1)); m = keysOf(goalRows(def, o)); return l.length && m[0] < l[l.length - 1] ? EACHM : ""; }
    return ((def.form === "table" || (def.form === "spark" && !PORTAL.goal.on(def))) && def.chg || (def.form === "figs" && (def.figs || []).some(function (f) { return f.calc === "latest" || f.calc === "inmonth"; }))) && P("prev", keysOf(o.each(1))) ? EACHM : "";
  }
