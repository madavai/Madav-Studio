/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: axes, mixDraw
uses on PORTAL plot.js: plot
uses on PORTAL coldraw.js: flow, flow.runs
*/
// The scales of a chart with two of them, and the drawing of Combined (step R-Drawn-3, point C20; decisions 10254 to 10258): one code for the app's charts and for
// a downloaded page's. Pure: values in, values and elements out; no engine, no page of its own. The other charts take the same rule with their axes (point C5).
//
// THE RULE. A scale runs from its lowest to its highest. An end a person typed is never moved; an end that is empty is worked out from the figures, nought always among
// them. Both noughts stand on one line, as `PORTAL.plot.scales` lays them, and the ends worked out give way for that; where the typed ends leave no such line, each scale
// has its own nought, drawn and marked at its own side. What stands past an end is cut there with a mark; its hint and its figure say what it is.
//
//   PORTAL.axes: what a chart keeps of its scales is `ax`: { l: { t, lo, hi }, r: { ... } }: a title, a lowest and a highest, each only where a person gave it
//     clean(ax)            that value made safe, or null where nothing is left of it (two ends the wrong way round are read the right way round, two alike are let go)
//     put(ax, side, k, v)  one of them set -> { ax } or { why } in words
//     lay(ends, ax, room, foot)   ends: { l: [lowest, highest figure], r: [...] }, only the sides that stand; `room`, `foot` as `PORTAL.plot.scales` ->
//                          { y(s, v): how high a figure stands, in per cent of the plot, at(s, v): the same past the ends too, col(s, v): a column's style ("" where all of it
//                          is cut), cut(s, v): 1 over the highest, -1 under the lowest, 0, off(s): a column does not start at nought, which stands under this scale (-1) or over it (1), else 0, low: something may stand below nought, noughts: [{ y, s }] the lines to
//                          draw (`s`: whose, where the two differ), ends: { l: [lo, hi] } as laid, said: { l: [lo, hi] } as its words say them, typed }
//     trend(keys, v1, gap) the straight line through the figures that are there (least squares), as a function of the place, or null under two of them (`few`: one is enough, as the charts of one measure have it)
//     trim(d, top, foot)   a curve of `PORTAL.flow` cut at two heights -> { line: the parts within, area: the whole with its outer parts laid along the edge }
//     lineOf(d, keys2, text)  the member of a split chart drawn as a line (`sln`, its name), by its key, or null
//     word(fmt, e)         a scale in words: "Up to 70"; "From -90 to 70"; "From 100 to 500"
//     zeros(L, h), mark(y, how, c, on, seat)   the nought lines of a layout; the mark of a figure cut (`c` its colour, `on`: on its own column, `seat` that column's place)
//   PORTAL.mixDraw(K) -> draw(def, id, all, every, lens) -> the chart's body
//     all   every member; every: its layers [{ m: { label, fmt, full }, v: its figures by member, gap: its members with none, as, axis, c }]; lens: the places a year before leaves empty
//     K     h (an element), hid (the layers put away), timely, period, monthly, page, pager, height, on, text, text1, seen, signed (a measure written with its sign), tip, click, press, legend, key (a class for the figures that stay on a phone)
PORTAL.axes = (function () {
  var SIDES = ["l", "r"], MAX = 60;
  function fig(v) { return v == null || v === "" || typeof v === "boolean" || !isFinite(+v) ? null : +v; }
  function clean(ax) {
    var o = {}, any = false; SIDES.forEach(function (s) {
      var a = ax && typeof ax === "object" ? ax[s] : null, q = {}, lo, hi, t; if (!a || typeof a !== "object") return;
      t = String(a.t == null ? "" : a.t).replace(/[\u0000-\u001f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, MAX); lo = fig(a.lo); hi = fig(a.hi);
      if (lo != null && hi != null && lo >= hi) { var x = lo; lo = lo === hi ? null : hi; hi = lo == null ? null : x; }
      if (t) q.t = t; if (lo != null) q.lo = lo; if (hi != null) q.hi = hi; if (Object.keys(q).length) { o[s] = q; any = true; }
    }); return any ? o : null;
  }
  function put(ax, side, k, v) {
    var o = JSON.parse(JSON.stringify(ax || {})), a = o[side] = o[side] || {}; if (k === "t") a.t = String(v == null ? "" : v); else { v = fig(v); if (v == null) delete a[k]; else a[k] = v; }
    if (a.lo != null && a.hi != null && a.lo >= a.hi) return { why: "The highest of a scale stands above its lowest." }; return { ax: clean(o) };
  }
  function lay(ends, ax, room, foot) {
    var S = Object.keys(ends), typed = S.some(function (s) { var a = ax && ax[s]; return !!a && (a.lo != null || a.hi != null); }), E = {}, F = {}, said = {}, low, z;
    S.forEach(function (s) { E[s] = [Math.min(0, ends[s][0] || 0), Math.max(0, ends[s][1] || 0)]; });
    if (!typed) {
      var C = PORTAL.plot.scales(JSON.parse(JSON.stringify(E)), room, foot); low = S.some(function (s) { return E[s][0] < 0; });
      return { typed: false, y: C.y, at: C.y, col: C.col, cut: function () { return 0; }, off: function () { return 0; }, low: low, noughts: low ? [{ y: C.zero }] : [], ends: E, said: E };
    }
    // each side's own ends, and between which two places of the plot its nought may stand (0 its foot, 1 its top) without a typed end moving
    var from = 0, to = 1, dn = 0, up = 0, all = true, A = {}; S.forEach(function (s) {
      var a = (ax && ax[s]) || {}, lo = a.lo == null ? null : a.lo, hi = a.hi == null ? null : a.hi, L = E[s][0], H = E[s][1], f = 0, t = 1, l0, h0, tiny = 1e-9;
      l0 = lo != null ? lo : hi != null && L >= hi ? hi - (Math.abs(hi) || 1) : L; h0 = hi != null ? hi : lo != null && H <= lo ? lo + (Math.abs(lo) || 1) : H; A[s] = { lo: lo, hi: hi }; F[s] = [l0, h0]; said[s] = [l0, h0];
      if (l0 > 0 || h0 < 0) { all = false; return; }
      var own = -l0 / ((h0 - l0) || 1); if (lo != null && hi != null) f = t = own; else if (lo != null) { t = own; f = lo < 0 ? Math.min(own, tiny) : 0; if (!lo) f = t = 0; } else if (hi != null) { f = own; t = hi > 0 ? Math.max(own, 1 - tiny) : 1; if (!hi) f = t = 1; } else { if (L < 0) f = tiny; if (H > 0) t = 1 - tiny; }
      from = Math.max(from, f); to = Math.min(to, t); if (h0 > l0) { dn = Math.max(dn, -l0 / (h0 - l0)); up = Math.max(up, h0 / (h0 - l0)); }
    });
    if (all && from <= to + 1e-12) {
      z = Math.max(from, Math.min(to, dn ? dn / (dn + up) : 0)); S.forEach(function (s) {
        var a = A[s], e = F[s], k; if (a.lo != null && a.hi != null) return;
        if (a.lo != null) e[1] = z > 0 ? -a.lo * (1 - z) / z : e[1]; else if (a.hi != null) e[0] = z < 1 ? -a.hi * z / (1 - z) : e[0];
        else { k = Math.min(e[1] > 0 ? (1 - z) / e[1] : Infinity, e[0] < 0 ? z / -e[0] : Infinity); if (!isFinite(k)) k = 1; F[s] = [z ? -z / k : 0, (1 - z) / k]; }
      });
    } else all = false;
    S.forEach(function (s) { if (!(F[s][1] > F[s][0])) F[s] = [F[s][0], F[s][0] + 1]; });
    low = S.some(function (s) { return F[s][0] < 0 || E[s][0] < 0; }); var b0 = low ? foot || 0 : 0;
    function at(s, v) { return b0 + ((v || 0) - F[s][0]) / (F[s][1] - F[s][0]) * (room - b0); }
    function y(s, v) { return Math.max(b0, Math.min(room, at(s, v))); }
    function cut(s, v) { var e = F[s], d = (e[1] - e[0]) * 1e-9; v = v || 0; return v > e[1] + d ? 1 : v < e[0] - d ? -1 : 0; }
    var N = []; if (low) S.forEach(function (s) { if (F[s][0] <= 0 && F[s][1] >= 0 && !(all && N.length)) N.push(all ? { y: at(s, 0) } : { y: at(s, 0), s: s }); });
    return { typed: true, y: y, at: at, cut: cut, noughts: N, ends: F, said: said, off: function (s) { return F[s][0] > 0 ? -1 : F[s][1] < 0 ? 1 : 0; }, low: low,
      col: function (s, v) { var f = y(s, 0), t = y(s, v); if (cut(s, v) && Math.abs(t - f) < 1e-9) return ""; return PORTAL.plot.stand(f, t, v < 0 || F[s][1] < 0); } };
  }
  function trend(keys, v1, gap, few) {
    var T = 0, sx = 0, sy = 0, sxx = 0, sxy = 0; keys.forEach(function (k, i) { if (gap && gap[k]) return; T++; var v = v1[k] || 0; sx += i; sy += v; sxx += i * i; sxy += i * v; }); if (T < 2 && !few) return null;
    var slope = (T * sxy - sx * sy) / ((T * sxx - sx * sx) || 1), cut = (sy - slope * sx) / (T || 1); return function (i) { return cut + slope * i; };
  }
  function trim(d, top, foot) {
    var P = null, line = "", area = "", pen = false, f2 = function (p) { return p[0].toFixed(2) + " " + p[1].toFixed(2); }, keep = function (v) { return Math.max(top, Math.min(foot, v)); };
    function half(B, t) { var m = function (a, b) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }, a = m(B[0], B[1]), b = m(B[1], B[2]), c = m(B[2], B[3]), e = m(a, b), g = m(b, c), q = m(e, g); return [[B[0], a, e, q], [q, g, c, B[3]]]; }
    (d.match(/[MLC][^MLC]*/g) || []).forEach(function (part) {
      var n = (part.slice(1).match(/-?[\d.]+(?:e-?\d+)?/g) || []).map(Number), B, ts = [0, 1], i; if (part.charAt(0) === "M") { P = [n[0], n[1]]; area = "M" + P[0].toFixed(2) + " " + keep(P[1]).toFixed(2); pen = false; return; }
      B = n.length < 6 ? [P, [P[0] + (n[0] - P[0]) / 3, P[1] + (n[1] - P[1]) / 3], [P[0] + (n[0] - P[0]) * 2 / 3, P[1] + (n[1] - P[1]) * 2 / 3], [n[0], n[1]]] : [P, [n[0], n[1]], [n[2], n[3]], [n[4], n[5]]]; P = B[3];
      [top, foot].forEach(function (b) { if ((B[0][1] - b) * (B[3][1] - b) >= 0) return; var a = 0, e = 1, k, m; for (k = 0; k < 50; k++) { m = (a + e) / 2; if ((half(B, m)[0][3][1] - b) * (B[0][1] - b) > 0) a = m; else e = m; } ts.push((a + e) / 2); });      // (between two figures the curve only rises or only falls, so it meets a height once)
      ts.sort(function (a, b) { return a - b; }); for (i = 1; i < ts.length; i++) {
        if (ts[i] - ts[i - 1] < 1e-12) continue; var Q = ts[i - 1] ? half(B, ts[i - 1])[1] : B; if (ts[i] < 1) Q = half(Q, (ts[i] - ts[i - 1]) / (1 - ts[i - 1]))[0]; var mid = half(Q, 0.5)[0][3][1], c = "C" + f2(Q[1]) + " " + f2(Q[2]) + " " + f2(Q[3]);
        if (mid < top || mid > foot) { area += "L" + Q[3][0].toFixed(2) + " " + keep(Q[3][1]).toFixed(2); pen = false; } else { if (!pen) line += "M" + f2(Q[0]); line += c; area += c; pen = true; }
      }
    });
    return { line: line, area: area };
  }
  function word(fmt, e) { return e[0] ? "From " + fmt(e[0]) + " to " + fmt(e[1]) : "Up to " + fmt(e[1]); }
  function zeros(L, h) { return L.noughts.map(function (n) { return h("i", { cls: "wg-zero" + (n.s ? " wg-z0 wg-z" + n.s : ""), style: "bottom:" + n.y + "%" }, n.s ? [h("b", { text: "0" })] : []); }); }
  function mark(y, how, c, on, seat) {
    var NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path"); s.setAttribute("class", "wg-cut" + (how < 0 ? " dn" : "")); s.setAttribute("viewBox", "0 0 10 7"); s.setAttribute("aria-hidden", "true"); s.setAttribute("style", "bottom:" + y + "%" + (seat || ""));
    p.setAttribute("d", how < 0 ? "M0 0L10 0L5 7Z" : "M0 7L5 0L10 7Z"); p.setAttribute("style", "fill:" + (on ? "var(--panel)" : c)); s.appendChild(p); return s;
  }
  // the words of a figure cut, for its hint
  function told(how) { return how > 0 ? "over the highest of its scale, cut there" : "under the lowest of its scale, cut there"; }
  // the scales' line over a chart: each with its title, where it has one; `L`: { l: { fmt, e }, r }
  function head(h, ax, L) {
    function one(s) { var t = ax && ax[s] && ax[s].t, x = L[s] ? word(L[s].fmt, L[s].e) : ""; return t && L[s] ? h("span", { cls: "wg-axt" }, [h("b", { translate: "no", text: t, title: t }), h("span", { text: x })]) : h("span", { text: x }); }
    return h("div", { cls: "wg-scales" }, [one("l"), L.r ? one("r") : null]);
  }
  // what the legend says of a trend: whose it is, then how much a period
  function legend(h, name, c, m, tr, per, ahead) {
    return h("div", { cls: "legend" }, [h("span", {}, [h("i", { cls: "wg-dash", style: c ? "border-color:" + c : null }), name ? h("span", { translate: "no", text: name + "\u00a0\u00b7 " }) : null, "Trend: " + m.fmt(tr(1) - tr(0)) + " " + PORTAL.periods.a(per) + (ahead ? ", carried " + ahead + " " + PORTAL.periods.many(per) + " ahead" : "")])]);
  }
  // the one member of a split that is drawn as a line while the others stay columns (`sln`: its name, a period by its key) -> its key among those drawn, or null: gathered in the rest,
  // filtered away or put away, or the only one, there is none
  function lineOf(d, keys2, text) { if (!d.sln || keys2.length < 2 || d.mode === "full") return null; var t = !!PORTAL.plot.time(d.split), l = keys2.filter(function (b) { return b !== "~" && String(t ? b : text(d.split, b, true)) === d.sln; }); return l.length ? l[0] : null; }
  function one(k) { var o = {}; o[k] = 1; return o; }
  return { SIDES: SIDES, one: one, lineOf: lineOf, MAX: MAX, clean: clean, put: put, lay: lay, trend: trend, trim: trim, word: word, zeros: zeros, mark: mark, told: told, head: head, legend: legend };
})();
PORTAL.mixDraw = function (K) {
  var SVG = "http://www.w3.org/2000/svg", A = PORTAL.axes, h = K.h, NONE = {};
  function num(v) { return v || 0; }
  function box(cls) { var s = document.createElementNS(SVG, "svg"); s.setAttribute("class", "tr-svg " + cls); s.setAttribute("viewBox", "0 0 100 100"); s.setAttribute("preserveAspectRatio", "none"); s.setAttribute("aria-hidden", "true"); return s; }
  function path(svg, d, style) { var e = document.createElementNS(SVG, "path"); e.setAttribute("d", d); e.setAttribute("style", style); svg.appendChild(e); }
  return function (def, id, all, every, lens) {
    var hid = K.hid(def), layers = every.filter(function (L, i) { return !hid["=" + i]; }); if (!layers.length) layers = every;
    var time = K.timely(def), n = time ? PORTAL.plot.atOnce(24, def.sort) : def.n || PORTAL.plot.atOnce(12, def.sort), pg = K.page(id, n, all.length), keys = all.slice(pg * n, pg * n + n), H = 84;
    function goneOf(L) { return lens || (L.as !== "columns" && L.gap) || NONE; }      // the lens a year before leaves the same places of every layer empty; else a layer drawn as a line or an area leaves its own members with no figure at all empty (step HF9, point F435)
    // the trend of one of the figures, on its own scale: a month with no figure is none of its points; carried on past the last month
    var TL = def.trend && time && layers.indexOf(every[def.ta || 0]) >= 0 ? every[def.ta || 0] : null, tr = null, fk = [], j;
    if (TL) { var no = {}; all.forEach(function (k) { if (TL.v[k] == null || goneOf(TL)[k]) no[k] = 1; }); tr = A.trend(all, TL.v, no); if (tr && pg * n + n >= all.length) for (j = def.trend === "line" ? 0 : +def.trend; j > 0; j--) fk.push(PORTAL.periods.next(fk.length ? fk[fk.length - 1] : all[all.length - 1])); }
    var hiOf = { l: 0, r: 0 }, loOf = { l: 0, r: 0 }; function meet(s, v) { hiOf[s] = Math.max(hiOf[s], v); loOf[s] = Math.min(loOf[s], v); }
    layers.forEach(function (L) { all.forEach(function (k) { meet(L.axis, num(L.v[k])); }); }); if (tr) all.concat(fk).forEach(function (_, i) { meet(TL.axis, tr(i)); });
    var S9 = def._sc && def._sc.k === "mix" ? def._sc : null; if (S9) { hiOf = { l: S9.l, r: S9.r }; loOf = { l: S9.ll || 0, r: S9.lr || 0 }; }
    // what stands below zero hangs under one zero line, to its size, on either scale (step HF9, point F436); each scale from its lowest to its highest (point C20)
    var side = function (s) { return layers.filter(function (L) { return L.axis === s; })[0]; }, onL = side("l"), onR = side("r"), ends = {}; if (onL || !onR) ends.l = [loOf.l, hiOf.l]; if (onR) ends.r = [loOf.r, hiOf.r];
    var SC = A.lay(ends, def.ax, H, PORTAL.plot.base(-1)), low = SC.low; function y(L, v) { return SC.y(L.axis, num(v)); }
    var bars = layers.filter(function (L) { return L.as === "columns"; }), xs = keys.concat(fk).map(function (_, i) { return (i + 0.5) / (keys.length + fk.length) * 100; }), seat = function (L) { var i = bars.indexOf(L); return bars.length > 1 ? ";left:" + ((i + 0.5) / bars.length * 100).toFixed(2) + "%" : ""; };
    var cols = h("div", { cls: "cols full wg-cols2 drawn wg-lined", style: "--h:" + K.height(def) + "px" }), svg = box("wg-over"); cols._sc = { k: "mix", l: hiOf.l, r: hiOf.r, ll: loOf.l, lr: loOf.r }; A.zeros(SC, h).forEach(function (z) { cols.appendChild(z); });
    var G0 = goneOf(layers[0]), cutAny = function (L, run) { return SC.typed && run.some(function (i) { return SC.cut(L.axis, num(L.v[keys[i]])); }); };
    layers.forEach(function (L) {
      if (L.as === "columns" || keys.length < 2) return;
      PORTAL.flow.runs(keys, goneOf(L)).forEach(function (run) {      // the empty places of a year before (the lens) are left empty
        var d = PORTAL.flow(run.map(function (i) { return [xs[i], 100 - SC.at(L.axis, num(L.v[keys[i]]))]; })), part = cutAny(L, run) ? A.trim(d, 100 - H, 100 - SC.y(L.axis, SC.ends[L.axis][0])) : { line: d, area: d };
        if (L.as === "area") { var f = low ? (100 - y(L, 0)).toFixed(2) : "100"; path(svg, part.area + "L" + xs[run[run.length - 1]].toFixed(2) + " " + f + "L" + xs[run[0]].toFixed(2) + " " + f + "Z", "fill:" + L.c + ";stroke:none;opacity:.32"); }
        if (part.line) path(svg, part.line, "fill:none;stroke:" + L.c);
      });
    });
    keys.forEach(function (a, i) {
      var c = h("button", { cls: "col abs" + (K.on(def, a) ? " on" : ""), type: "button" }), F0 = layers[0], cuts = [];
      var gone = !!G0[a], end = !gone && (i === keys.length - 1 || !keys.slice(0, i).some(function (k) { return !G0[k]; }) || !keys.slice(i + 1).some(function (k) { return !G0[k]; }));
      if (!gone && (keys.length <= 12 || end)) c.appendChild(h("span", { cls: end && K.key ? "v " + K.key : "v", style: low && num(F0.v[a]) < 0 ? "top:calc(" + (100 - Math.min.apply(null, layers.map(function (L) { return y(L, L.v[a]); }))) + "% + 2px)" : "bottom:calc(" + Math.max.apply(null, layers.map(function (L) { return y(L, L.v[a]); })) + "% + 2px)", text: F0.v[a] == null ? "\u2013" : F0.m.fmt(F0.v[a]) }));
      bars.forEach(function (L) {
        var v = num(L.v[a]), s = v || (SC.off(L.axis) && L.v[a] != null) ? SC.col(L.axis, v) : "", how = L.v[a] == null ? 0 : SC.cut(L.axis, v);
        if (s) c.appendChild(h("div", { cls: "sg top" + (v < 0 ? " neg" : ""), style: "--c:" + L.c + ";" + s + (bars.length > 1 ? seat(L) + ";width:" + Math.max(6, 84 / bars.length).toFixed(1) + "%" : "") }));
        if (s && SC.off(L.axis)) c.appendChild(A.mark(SC.y(L.axis, 0), SC.off(L.axis), L.c, true, seat(L)));      // a column that does not start at nought says so where it starts
        if (how) { c.appendChild(A.mark(y(L, v), how, L.c, !!s, seat(L))); cuts.push([L, how]); }
      });
      layers.forEach(function (L) { if (L.as === "columns" || goneOf(L)[a]) return; var how = SC.cut(L.axis, num(L.v[a])); if (how) { c.appendChild(A.mark(y(L, L.v[a]), how, L.c)); cuts.push([L, how]); } else c.appendChild(h("i", { cls: "wg-pt", style: "--c:" + L.c + ";bottom:" + y(L, L.v[a]) + "%" })); });
      var lines = layers.map(function (L) { var v = goneOf(L)[a] ? null : L.v[a]; return [L.m.label, " ", v == null ? "No figure" : L.m.full(v)]; }).concat(cuts.map(function (x) { return [x[0].m.label, ", ", A.told(x[1])]; })), fn = K.click(def, a); if (fn) lines.push("Click to show only this"); else c.disabled = true;
      K.tip(c, K.text1(def, a, true), lines); K.press(c, fn); cols.appendChild(c);
    });
    cols.appendChild(svg);
    if (tr) {
      fk.forEach(function (k, i) {
        var v = tr(all.length + i), m = TL.m, how = SC.cut(TL.axis, v), s = TL.as === "columns" ? SC.col(TL.axis, v) : "", g = h("div", { cls: "col abs wg-fore", title: K.text(def.dims[0], k, true) + ": " + m.full(v) + ", if the trend goes on" });
        g.appendChild(h("span", { cls: "v", style: v < 0 ? "top:calc(" + (100 - y(TL, v)) + "% + 2px)" : "bottom:calc(" + y(TL, v) + "% + 2px)", text: m.fmt(v) })); if (s) g.appendChild(h("div", { cls: "sg top" + (v < 0 ? " neg" : ""), style: "--acc:" + TL.c + ";" + s + (bars.length > 1 ? seat(TL) + ";width:" + Math.max(6, 84 / bars.length).toFixed(1) + "%" : "") }));
        if (how) g.appendChild(A.mark(y(TL, v), how, TL.c, false, TL.as === "columns" ? seat(TL) : "")); else if (TL.as !== "columns") g.appendChild(h("i", { cls: "wg-pt", style: "--acc:" + TL.c + ";bottom:" + y(TL, v) + "%" })); cols.appendChild(g);
      });
      var b = pg * n, last = xs.length - 1, T9 = box("wg-trend"), d9 = "M" + xs[0].toFixed(2) + " " + (100 - SC.at(TL.axis, tr(b))).toFixed(2) + "L" + xs[last].toFixed(2) + " " + (100 - SC.at(TL.axis, tr(b + last))).toFixed(2);
      if (SC.cut(TL.axis, tr(b)) || SC.cut(TL.axis, tr(b + last))) d9 = A.trim(d9, 100 - H, 100 - SC.y(TL.axis, SC.ends[TL.axis][0])).line; if (d9) { path(T9, d9, "stroke:" + TL.c); cols.appendChild(T9); }
    }
    var ax = h("div", { cls: "axis" }); keys.forEach(function (a) { ax.appendChild(h("span", { text: K.text1(def, a), title: K.text1(def, a, true) })); }); fk.forEach(function (k) { ax.appendChild(h("span", { cls: "wg-forel", text: K.text(def.dims[0], k), title: K.text(def.dims[0], k, true) + ", projected" })); });
    if (K.monthly(def)) PORTAL.plot.months(ax, keys.concat(fk).map(K.seen)); else PORTAL.plot.names(ax, keys.concat(fk), time ? "time" : def.sort);
    return h("div", { cls: "wg-body" }, [K.legend(def, id, every), tr ? A.legend(h, TL.m.label, TL.c, K.signed(TL.m), tr, K.period(def), fk.length) : null,
      A.head(h, def.ax, { l: onL ? { fmt: onL.m.fmt, e: SC.said.l } : null, r: onR ? { fmt: onR.m.fmt, e: SC.said.r } : null }), h("div", {}, [PORTAL.plot.room(cols), ax]), K.pager(id, pg, n, all.length)]);
  };
};
