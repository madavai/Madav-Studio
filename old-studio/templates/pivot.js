// What is kept of a pivot table, cleaned (PORTAL.pivot; for the cleaners), the ready pivots for a source (for Find) and a part moved between its boxes (for the chart's forms). The working out has moved:
// `packages/ground-counting/src/pivot.ts`, which says too what is kept. Pure: values in, values out; nothing here names a page, a screen or a store, and nothing goes by the clock
//
//   clean(pv, K)        what is kept, made safe; K (optional) says what the data holds: { dim(k), day(k) -> "" | "m" | "d", fig(k): a
//                       line's own figure, meas(k) }: a field or a value the data does not hold is left out
//   read(def)           the pivot of a description kept before this step (its dims, split, m, more, pas, top), as it looked
//   of(def)             the pivot of a description, whichever way it is kept; null where it is another chart
//   slots(pv, K)        the engine's own slots written from it ({ m, op, mb, per, uname, unit, dims, split, more, pas, top }), so every
//                       rule that reads a description by its keys reads true values
//   merge(pv, def)      a pivot read again from slots that were changed by their own keys, what they cannot say kept
//   ready(F)            the ready pivots that fit a source's columns: by place, over time, the best, year on year; two ways where fewer than three fit
PORTAL.pivot = (function () {
  var P = PORTAL;
  // the working out, a pivot's fields over a list of lines, and its words stand in pivot-said-sentences.js (steps 41 and 33), reached through the bridge
  var SAID = P.cutPivotSaidSentences, R = SAID.pivotRules({
    words: SAID,
    exact: function () { return { S: P.exact.S, add: P.exact.add }; }, sorter: function (l, on) { return P.names ? P.names.sorter(l, on) : null; },
    periods: function () { var E = P.periods; return { key: E.key, day: E.day, name: E.name }; }
  });
  var LIM = { r: 6, c: 2, v: 8, f: 8, out: 500, op: 200 }, KEY = /^[\w.:@-]{1,40}$/;
  var BOXES = [["f", "Filters", "Only some of the rows"], ["c", "Columns", "Across the top"], ["r", "Rows", "Down the side"], ["v", "Values", "What is worked out"]];
  var AGS = [["sum", "Sum"], ["avg", "Average"], ["count", "Count"], ["diff", "Different"], ["min", "Smallest"], ["max", "Largest"], ["med", "Middle"], ["sd", "Spread"]];
  var SHOWS = [["", "As it is"], ["row", "Share of row"], ["col", "Share of column"], ["tot", "Share of all"], ["par", "Share of its group"], ["run", "Running"], ["rup", "Running %"], ["dif", "Change"], ["pdf", "Change %"],
    ["rank", "Rank, high first"], ["rnk", "Rank, low first"], ["idx", "Weight in the whole"]];
  var OPS = { sub: 1, mul: 1, pct: 1 }, AG = {}, SH = {};
  AGS.forEach(function (x) { AG[x[0]] = x[1]; }); SHOWS.forEach(function (x) { SH[x[0]] = x[1]; });
  function line(t, n) { return String(t == null ? "" : t).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function low(t) { return P.exact && P.exact.word ? P.exact.word(t) : String(t); }
  function fid(e) { return e.k + "|" + (e.g || "") + "|" + (e.w || ""); }
  function vid(x) { return [x.m || "", x.k || "", x.op || "", x.mb || "", x.per || "", x.ag || "", x.as || ""].join("|"); }

  // ---- what is kept
  function field(e, K) {
    if (!e || typeof e !== "object" || !KEY.test(String(e.k == null ? "" : e.k))) return null;
    var k = String(e.k), day = K ? K.day(k) || "" : "m", fig = K ? !!K.fig(k) && !K.dim(k) && !day : true, o = { k: k };
    if (K && !day && !fig && !K.dim(k)) return null;
    if (day && P.periods.offers(!K || day === "d").indexOf(e.g) >= 0) o.g = e.g;
    if (fig && +e.w > 0 && isFinite(+e.w)) o.w = +e.w;
    if (+e.top >= 1 && +e.top <= 60 && Math.round(+e.top) === +e.top) o.top = +e.top;
    if (e.min !== "" && e.min != null && isFinite(+e.min)) o.min = +e.min;
    if (e.rest === 0 && (o.top || o.min != null)) o.rest = 0;      // "All others" left out of view (they stay in every total)
    if (Array.isArray(e.out)) { var seen = {}, out = []; e.out.forEach(function (n) { n = String(n).slice(0, 120); if (!seen[n] && out.length < LIM.out) { seen[n] = 1; out.push(n); } }); if (out.length) o.out = out; }
    return o;
  }
  function value(x, K) {
    if (!x || typeof x !== "object") return null; var o;
    if (x.m != null && x.m !== "") {
      if (!KEY.test(String(x.m)) || (K && !K.meas(String(x.m)))) return null; o = { m: String(x.m) };
      if (OPS[x.op] && x.mb && KEY.test(String(x.mb)) && String(x.mb) !== o.m && (!K || K.meas(String(x.mb)))) { o.op = String(x.op); o.mb = String(x.mb); }
      else if (x.per && KEY.test(String(x.per)) && String(x.per) !== o.m && (!K || K.meas(String(x.per)))) o.per = String(x.per);
      var un = line(x.uname, 30), ut = line(x.unit, 8); if (un) o.uname = un; if (ut && (o.op || o.per)) o.unit = ut;
      if (!o.op && !o.per && AG[x.ag] && (!K || K.fig(o.m))) o.ag = x.ag;
    } else if (x.k != null && KEY.test(String(x.k))) { if (K && !K.dim(String(x.k))) return null; o = { k: String(x.k) }; if (x.ag === "diff") o.ag = "diff"; }
    else return null;
    if (x.as && SH[x.as]) o.as = x.as;
    return o;
  }
  function list(a, n, one, K, id) { var seen = {}, out = []; (Array.isArray(a) ? a : []).forEach(function (e) { var o = one(e, K); if (!o || seen[id(o)] || out.length >= n) return; seen[id(o)] = 1; out.push(o); }); return out; }
  function clean(pv, K) {
    if (!pv || typeof pv !== "object") return null;
    var out = { r: list(pv.r, LIM.r, field, K, fid), c: list(pv.c, LIM.r + LIM.c, field, K, fid), v: list(pv.v, LIM.v, value, K, vid), f: list(pv.f, LIM.f, field, K, fid) }, inR = {};
    out.r.forEach(function (e) { inR[fid(e)] = 1; }); out.c = out.c.filter(function (e) { return !inR[fid(e)]; }).slice(0, LIM.c);      // a field stands down the side or across, never both
    out.f.forEach(function (e) { delete e.top; delete e.min; delete e.rest; });
    if (out.r.length > 1 && +pv.cut >= 1 && +pv.cut <= 60 && Math.round(+pv.cut) === +pv.cut && !out.r.some(function (e) { return e.top || e.min != null; })) out.cut = +pv.cut;      // gone once a row field keeps its own largest
    if (pv.lay === "side") out.lay = "side"; if (pv.tot === 0 || pv.tot === "0" || pv.tot === false) out.tot = 0; if (pv.xv === "tot") out.xv = "tot"; if (pv.st === "shut") out.st = "shut";
    if ((out.r.length > 1 || out.c.length > 1) && (pv.sub === 0 || pv.sub === "0" || pv.sub === false)) out.sub = 0;      // sub-totals hidden, apart from the totals of all
    var so = pv.so && typeof pv.so === "object" ? pv.so : null, sd = so && (so.dir === 1 || so.dir === -1) ? so.dir : 0;      // the order a heading was pressed into on the editing screen
    if (sd && so.name) out.so = { name: 1, dir: sd }; else if (sd && typeof so.c === "string" && so.c.length <= 400 && so.v >= 0 && so.v < out.v.length && Math.round(so.v) === so.v) out.so = { c: so.c, v: so.v, dir: sd };
    if (out.r.length > 1 && Array.isArray(pv.op)) {                    // the groups that stand the other way than `st` says: opened one by one, or shut
      var ops = {}, ol = []; pv.op.forEach(function (s) { s = String(s); if (/^\d:/.test(s) && s.length <= 400 && !ops[s] && ol.length < LIM.op) { ops[s] = 1; ol.push(s); } }); if (ol.length) out.op = ol;
    }
    return out;
  }
  // a pivot kept before this step: its groupings down the side, the one it was split by across (its twelve largest, as it drew them),
  // its measure as it was shown, its further measures beside the total alone, its groups shut
  function read(d) {
    d = d && typeof d === "object" ? d : {};
    var split = d.split ? String(d.split) : d.by2 ? String(d.by2) : "", r = [], v = [];
    (Array.isArray(d.dims) ? d.dims : d.by ? [d.by] : []).forEach(function (k) { k = String(k); if (k !== split && !r.some(function (e) { return e.k === k; })) r.push({ k: k }); });
    if (r.length === 1 && +d.top) r[0].top = +d.top;
    var ways = d.ag && typeof d.ag === "object" ? d.ag : {};      // a chart's values as an average, a count ... (step CP1b)
    if (d.m) { var v0 = { m: String(d.m), ag: ways[d.m], op: d.op, mb: d.mb, per: d.per, uname: d.uname, unit: d.unit }; if (d.pas) v0.as = String(d.pas); v.push(v0); }
    (Array.isArray(d.more) ? d.more : []).forEach(function (L) { if (L && L.m) v.push({ m: String(L.m), ag: ways[L.m] }); });
    return clean({ r: r, c: split ? [{ k: split, top: 12 }] : [], v: v, f: [], st: "shut", xv: split && v.length > 1 ? "tot" : "", cut: r.length > 1 ? +d.top : 0 });
  }
  // the pivot a chart's description holds, one kept before its boxes read too; null: it is another chart
  function of(d) { return d && typeof d === "object" && d.form === "pivot" ? clean(d.pv && typeof d.pv === "object" ? d.pv : read(d)) : null; }
  function slots(pv, K) {
    var o = { m: "", op: "", mb: "", per: "", uname: "", unit: "", dims: [], split: "", more: [], pas: "", top: 0 }, real = function (k) { return !K || !!K.dim(k) || !!K.day(k); };
    var v0 = pv.v.filter(function (x) { return x.m; })[0];
    if (v0) { o.m = v0.m; o.op = v0.op || ""; o.mb = v0.mb || ""; o.per = v0.per || ""; o.uname = v0.uname || ""; o.unit = v0.unit || ""; o.pas = { row: 1, col: 1, tot: 1, run: 1 }[v0.as] ? v0.as : ""; }
    pv.r.forEach(function (e) { if (real(e.k) && o.dims.indexOf(e.k) < 0) o.dims.push(e.k); });
    pv.c.forEach(function (e) { if (!o.split && real(e.k) && o.dims.indexOf(e.k) < 0) o.split = e.k; });
    pv.v.forEach(function (x) { if (x.m && x.m !== o.m && !o.more.some(function (L) { return L.m === x.m; })) o.more.push({ m: x.m }); });
    pv.v.forEach(function (x) { if (x.m && !x.op && !x.per && x.ag && x.ag !== "sum" && !(o.ag || {})[x.m]) (o.ag = o.ag || {})[x.m] = x.ag; });
    if (pv.cut) o.top = pv.cut; else if (pv.r[0] && pv.r[0].top) o.top = pv.r[0].top;
    return o;
  }
  // a pivot whose slots were changed by their own keys (a measure, a grouping, the split of a description): read again from them, and
  // what the slots cannot say kept where the same field or measure still stands (its days' group, its names left out, how it is worked
  // out and shown), with the Filters box and its look
  function merge(old, d) {
    var pv = read(d); if (!old) return pv; pv.v = values(old, d, pv.v);
    var take = function (list, was, id, keys) { var used = {}; list.forEach(function (e) { was.some(function (w, i) { if (used[i] || id(w) !== id(e)) return false; used[i] = 1; keys.forEach(function (k) { if (w[k] != null && e[k] == null) e[k] = w[k]; }); return true; }); }); };
    // the largest only: the slot says one number (the first row field's, or the combinations' of a pivot kept before). Where it was not
    // changed, every field keeps its own as it stood; where it was, the slot's word stands for the first field or the combinations
    var same = (+d.top || 0) === (old.cut || (old.r[0] && old.r[0].top) || 0);
    if (same) { delete pv.cut; pv.r.forEach(function (e) { delete e.top; }); if (old.cut) pv.cut = old.cut; }
    take(pv.r, old.r.concat(old.c), function (e) { return e.k; }, ["g", "w", "min", "out", "rest"]); take(same ? pv.r : pv.r.slice(1), old.r.concat(old.c), function (e) { return e.k; }, ["top"]); take(pv.c, old.c.concat(old.r), function (e) { return e.k; }, ["g", "w", "min", "out", "top", "rest"]);
    pv.f = old.f; ["lay", "tot", "sub", "op", "so"].forEach(function (k) { if (old[k] != null) pv[k] = old[k]; }); if (old.st) pv.st = old.st; else delete pv.st; if (old.xv) pv.xv = old.xv; else delete pv.xv;
    return clean(pv);
  }
  // the Values box after a measure of the slots was changed (a chart's head, Measure; Further measures): only the value that was changed
  // changes, worked out and shown as it was; every other stays as it stood, a share of the same measure among them (F269)
  function values(old, d, now) {
    var was = slots(old), v = JSON.parse(JSON.stringify(old.v)), own = ["m", "op", "mb", "per", "uname", "unit"], at = -1, more = (Array.isArray(d.more) ? d.more : []).map(function (L) { return L && String(L.m || ""); }).filter(Boolean), had = was.more.map(function (L) { return L.m; });
    v.forEach(function (x, i) { if (at < 0 && x.m) at = i; });
    if (at < 0) return now;                                            // no measure stood in Values: as the slots say
    if (own.some(function (k) { return String(d[k] || "") !== String(was[k] || ""); }) && now[0]) { var y = {}; own.concat(["ag", "as"]).forEach(function (k) { var z = own.indexOf(k) < 0 ? v[at][k] : now[0][k]; if (z) y[k] = z; }); v[at] = y; }
    if (String(d.pas || "") !== String(was.pas || "")) { if (d.pas) v[at].as = String(d.pas); else delete v[at].as; }
    if (more.join("|") !== had.join("|")) {
      if (more.length === had.length) had.forEach(function (m, i) { if (m !== more[i]) v.some(function (x, j) { if (j === at || x.m !== m) return false; x.m = more[i]; return true; }); });
      else { v = v.filter(function (x, j) { return j === at || !x.m || had.indexOf(x.m) < 0 || more.indexOf(x.m) >= 0; }); more.forEach(function (m) { if (had.indexOf(m) < 0) v.push({ m: m }); }); }
    }
    return v;
  }

  // ---- in words
  function valueName(x, label) { return P.cutPivotSaidSentences.pivotValue(x, label, low, x.as ? SH[x.as] : ""); }
  function fieldName(e, label) { return P.cutPivotSaidSentences.pivotField(e, label, e.g ? P.periods.word(e.g) : "", low); }
  // ---- the ready pivots, worked out from the source's own columns: F [{ k, label, kind: "word"|"day"|"fig"|"own", n: its different
  // members, years (a day), place: it names places }] -> [{ id, name, pv }], only those that fit
  var PLACE = /(^|[^a-z])(countr(y|ies)|region|city|cities|state|province|market|territor(y|ies)|site|location|place|area|zone|continent|pays|pa[i\u00ed]s|r[e\u00e9]gi[o\u00f3]n|ville|ciudad)([^a-z]|$)/i;
  function ready(F) {
    F = F || []; var words = F.filter(function (c) { return c.kind === "word" && c.n > 1; }), day = F.filter(function (c) { return c.kind === "day"; })[0], fig = F.filter(function (c) { return c.kind === "fig" || c.kind === "own"; })[0], out = [];
    if (!fig) return out;
    var val = function (as) { var v = Object.assign({}, fig.v || { m: fig.k }); if (as) v.as = as; return v; }, few = function (a, b) { return a.n - b.n; }, f = function (c, g) { var e = { k: c.k }; if (g) e.g = g; return e; };
    var places = words.filter(function (c) { return c.place || PLACE.test(c.label); }).sort(few).slice(0, 2), fine = words.filter(function (c) { return c.n <= 200; }).sort(function (a, b) { return b.n - a.n; })[0], small = words.filter(function (c) { return c.n <= 8; }).sort(few)[0];
    var broad = words.slice().sort(few).slice(0, 2);
    if (places.length) out.push({ id: "place", name: "By place", pv: { r: places.map(function (c) { return f(c); }), c: day ? [f(day, "q")] : [], v: [val()], f: [] } });
    if (day) out.push({ id: "time", name: "Over time", pv: { r: [f(day, "y"), f(day, "q")], c: small ? [f(small)] : [], v: small ? [val(), val("row")] : [val()], f: [] } });
    if (fine) out.push({ id: "best", name: "The best", pv: { r: [f(fine)], c: [], v: [val(), val("tot"), val("rank")], f: [] } });
    if (day && day.years > 1 && broad.length) out.push({ id: "two", name: "Year on year", pv: { r: broad.map(function (c) { return f(c); }), c: [f(day, "y")], v: [val(), val("pdf")], f: [] } });
    // a source with neither places nor days would offer one alone: two of its groupings, the smaller across
    var over = words.filter(function (c) { return c.n <= 8 && places.indexOf(c) < 0; }).sort(few)[0], down = over ? words.filter(function (c) { return c !== over && c.n <= 200; }).sort(function (a, b) { return b.n - a.n; })[0] : null;      // (never a place across its own places)
    if (out.length < 3 && down) out.push({ id: "cross", name: "Two ways", pv: { r: [f(down)], c: [f(over)], v: [val()], f: [] } });
    return out.map(function (o) { o.pv = clean(o.pv); return o; });
  }
  // ---- a part moved, by a drag, a press or the keys alike: one rule of where it may stand and what it becomes there.
  //   what: { box, ix } a part that stands in a box, or { field: { k, kind: "word" | "day" | "fig" | "own", v: a named measure's value } } one
  //         of the source's fields, added;  K: what the data holds (as `clean` asks it);  days: the day groups the source offers
  //   why(pv, what, box, K) -> "" or the words of why it cannot stand there (a limit, a kind that does not fit: said, never silent)
  //   move(pv, what, box, at, K, days) -> { pv, ix: where it stands now } or { why }
  //   out(pv, box, ix) -> the pivot without it
  var FULL = { r: "Rows holds six fields at most.", c: "Columns holds two fields at most.", v: "Values holds eight at most.", f: "Filters holds eight at most." };
  function partOf(pv, what, box, K, days) {
    var src = what.field ? null : (pv[what.box] || [])[what.ix], f = what.field, same = !f && what.box === box, k, kind, o;
    if (!f && !src) return { why: "It is no longer there." };
    if (same) return { part: src };
    if (f) { k = f.k; kind = f.kind; }
    else if (what.box === "v") { if (src.k) { k = src.k; kind = "word"; } else if (!src.op && !src.per && K.fig(src.m)) { k = src.m; kind = "fig"; } else { k = src.m; kind = "own"; } }
    else { k = src.k; kind = K.day(k) ? "day" : K.dim(k) ? "word" : "fig"; }
    if (box === "v") {
      if (kind === "day") return { why: "A date groups the rows or the columns: it is not worked out as a value." };
      if (f && f.v) return { part: Object.assign({}, f.v) };
      return { part: kind === "word" ? { k: k } : { m: k } };
    }
    if (kind === "own") return { why: "This measure is worked out from the rows: it cannot group them." };
    if (src && what.box !== "v") { o = { k: src.k }; ["g", "w", "out"].forEach(function (n) { if (src[n] != null) o[n] = src[n]; }); if (box !== "f") ["top", "min", "rest"].forEach(function (n) { if (src[n] != null) o[n] = src[n]; }); }
    else o = { k: k };
    // a field stands once down the side or across, and once among the filters: a date a second time takes the next group that is free
    var there = (box === "f" ? pv.f : pv.r.concat(pv.c)).filter(function (e) { return e !== src; }), has = function (e) { return there.some(function (t) { return fid(t) === fid(e); }); };
    if (kind === "day" && !o.g) o.g = "y";
    if (has(o) && kind === "day") { var g = P.periods.offers(K.day(k) === "d").filter(function (x) { return !has({ k: o.k, g: x }); })[0]; if (g) o.g = g; }
    if (has(o)) return { why: box === "f" ? "It already filters this pivot." : "It already stands in Rows or Columns." };
    return { part: o };
  }
  function why(pv, what, box, K, days) {
    var p = partOf(pv, what, box, K, days); if (p.why) return p.why;
    if (!(what.box === box && !what.field) && pv[box].length >= LIM[box]) return FULL[box];
    return "";
  }
  function move(pv, what, box, at, K, days) {
    var w = why(pv, what, box, K, days); if (w) return { why: w };
    var p2 = JSON.parse(JSON.stringify(pv)), part = JSON.parse(JSON.stringify(partOf(pv, what, box, K, days).part)), l = p2[box], id, ix = -1;
    if (!what.field) p2[what.box].splice(what.ix, 1); if (box === "r" || what.box === "r") delete p2.op;      // other rows: what was open one by one is no more
    if (box === "v" && (what.field || what.box !== "v")) {      // a figure a second time comes shown another way (its share of all, of its row...), the first that is free
      var free = ["", "tot", "row", "col", "rank"].filter(function (as) { var t = Object.assign({}, part); if (as) t.as = as; else delete t.as; return !l.some(function (x) { return vid(x) === vid(t); }); });
      if (!free.length) return { why: "It already stands in Values, shown every way that is offered at once." }; if (free[0]) part.as = free[0]; else delete part.as;
    }
    at = at == null || at > l.length ? l.length : Math.max(0, at); l.splice(at, 0, part); id = box === "v" ? vid(part) : fid(part);
    var out = clean(p2, K); out[box].forEach(function (e, i) { if ((box === "v" ? vid(e) : fid(e)) === id) ix = i; });
    return ix < 0 ? { why: "It cannot stand there." } : { pv: out, ix: ix };
  }
  // a pivot as a visit left it, as what is kept of it (a saved view, step SV2): the order pressed (`so`) and the groups opened or shut (`op`); its search is no part of it
  function stand(pv, st) {
    var p2 = JSON.parse(JSON.stringify(pv)), shut = p2.st === "shut", open = (st && st.open) || {}, by = {}, op; if (st && st.own) { if (st.sort) p2.so = JSON.parse(JSON.stringify(st.sort)); else delete p2.so; }
    (p2.op || []).forEach(function (id) { by[id] = 1; }); Object.keys(open).forEach(function (id) { if (!!open[id] === shut) by[id] = 1; else delete by[id]; });
    op = Object.keys(by); if (op.length > LIM.op) { if (shut) delete p2.st; else p2.st = "shut"; op = Object.keys(open).filter(function (id) { return !by[id]; }); }      // nearly all of them turned: it starts the other way
    if (op.length) p2.op = op; else delete p2.op; return p2;
  }
  function out(pv, box, ix) { var p2 = JSON.parse(JSON.stringify(pv)); p2[box].splice(ix, 1); if (box === "r") delete p2.op; return clean(p2); }
  return { LIM: LIM, BOXES: BOXES, AGS: AGS, SHOWS: SHOWS, REST: R.REST, SEP: R.SEP, CUT: R.CUT, clean: clean, read: read, of: of, slots: slots, merge: merge, group: R.group, column: R.column, pairs: R.pairs, regroup: R.regroup, bins: R.bins, step: R.step, narrow: R.narrow, fields: R.fields, listed: R.listed,
    notes: R.notes, periods: R.periods, two: R.two, work: R.work, valueName: valueName, fieldName: fieldName, says: R.says, narrows: R.narrows, ready: ready, why: why, move: move, stand: stand, out: out, core: R.core };
})();
