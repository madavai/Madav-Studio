/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: beside
uses on PORTAL plot.js: plot
*/
// Two or three measures of a chart beside each other (step CP1a, point C1: "Two or three measures dropped into Values stand beside each other"):
// on columns, bars, a line, an area and a radar each measure is a colour of its own with its name in the legend. One rule for the app and a
// downloaded file: no engine, no page of its own. A chart keeps the further measures as `xm`, as a table keeps its further columns.
//
//   on(d)            does this description show several measures (its form can, it has some, and it is not split by colour)
//   keep(list, m, has)  the further measures cleaned: known ones, none twice, never the first, MORE at most
//   cube(q, L)       the figures as the drawings take them: the first measure's (`q`), the others L: [{ m, v1 }] -> { keys2: ["=0", "=1" ...], cell, ms:
//                    each one's measure, m, v1, keys1 ... as they were }. The names are `PORTAL.beside.name(key)` while it is drawn
//   years(q, all, m) a year's own months beside those of the years before and after it (step CP1b, point C40): `q` counted by the period without its year and split
//                    by the year, `all` the whole axis (PORTAL.periods.all) -> the same with that axis, each year a colour beside the others: what a year has no line of is empty
//   rest(q, keep)    which members stand apart where only the largest are kept: a function of a member's key -> its key or "~"
//   bars(o)          bars beside each other: { of(b)? (what a colour is called, where it is no measure: a year), q, keys, sc (the scale to stand on: a lens over the chart), h, name(k), long(k), colour, press(row, k) -> can it filter, tip, cls(k) } -> the rows, `sc` on them the scale they stand on
//   cut(q, hid, count)  the figures without the colours a reader put away by a press on the legend (point C4): hid { key: 1 }; count(keys) gives { v1, total } of
//                    what still shows where the parts do not add up to them, else null. -> q with keys2 what shows, all2 every colour, off: whether some are away
//   flip(hid, k, all)  the press itself: away, or back; the last one that shows brings them all back
//   key(node, hid, k, name, press)  a word of the legend made that press; press(node, fn): how the place hears it
//   left(q, name)    the quiet line that says what is away, or ""
PORTAL.beside = (function () {
  // the figures stand in widgets-beside-figures-several-measures.js (step 39), reached through the bridge; the names a chart is drawn with stay here
  var FORMS = PORTAL.cutWidgetsBesideFiguresSeveralMeasures.BESIDE_FORMS, MORE = PORTAL.cutWidgetsBesideFiguresSeveralMeasures.BESIDE_MORE, NAMES = {};
  function on(d) { return PORTAL.cutWidgetsBesideFiguresSeveralMeasures.besideOn.apply(this, arguments); }
  function keep(list, m, has) { return PORTAL.cutWidgetsBesideFiguresSeveralMeasures.besideKeep.apply(this, arguments); }
  function cube(q, L) { return PORTAL.cutWidgetsBesideFiguresSeveralMeasures.besideCube(q, L, function (n) { NAMES = n; }); }
  function years(q, all, m) { return PORTAL.cutWidgetsBesideFiguresSeveralMeasures.besideYears.apply(this, arguments); }
  function rest(q) { return PORTAL.cutWidgetsBesideFiguresSeveralMeasures.besideRest.apply(this, arguments); }
  function bars(o) {
    var q = o.q, h = o.h, vs = [0]; Object.keys(q.cell).forEach(function (k) { vs.push(q.cell[k]); }); var lo = Math.min.apply(null, vs), hi = Math.max.apply(null, vs) || (lo < 0 ? 0 : 1); if (o.sc) { lo = o.sc.lo; hi = o.sc.hi; } var AL = PORTAL.plot.along(lo, hi), rows = o.keys.map(function (a) {
      var v = q.keys2.map(function (b) { var x = q.cell[a + "|" + b]; return x == null ? null : x; }), said = q.keys2.map(function (b, i) { return [o.of ? o.of(b) : NAMES[b], " ", v[i] == null ? "No figure" : q.ms[b].full(v[i])]; });
      var r = h("button", { cls: "rk wg-bes" + (o.cls ? o.cls(a) : ""), type: "button" }, [h("span", { cls: "lab", text: o.name(a) }),
        h("span", { cls: "wg-bet" }, q.keys2.map(function (b, i) { return h("span", { cls: "track" + (lo < 0 ? " wg-both" : ""), style: lo < 0 ? "--z:" + AL.zero + "%" : null }, [h("i", { cls: v[i] < 0 ? "neg" : null, style: AL.bar(v[i] || 0) + ";--c:" + o.colour[b] + ";background-color:" + o.colour[b] })]); })),
        h("span", { cls: "wg-bev" }, q.keys2.map(function (b, i) { return h("span", { cls: "val", text: v[i] == null ? "\u2013" : q.ms[b].fmt(v[i]) }); }))]);
      if (o.press(r, a)) said.push("Click to show only this"); else r.disabled = true; o.tip(r, o.long(a), said); return r;
    }); rows.sc = { k: "bars", lo: lo, hi: hi }; return rows;
  }
  function cut(q, hid, count) {
    var o = {}, on = q.keys2.filter(function (k) { return !(hid && hid[k]); }); Object.keys(q).forEach(function (k) { o[k] = q[k]; }); o.all2 = q.keys2; o.off = on.length > 0 && on.length < q.keys2.length; if (!o.off) return o;
    o.keys2 = on; if (q.ms) return o; var c = count ? count(on) : null; if (c) { o.v1 = c.v1; o.total = c.total; return o; }
    o.v1 = {}; o.total = null; q.keys1.forEach(function (a) { var t = null; on.forEach(function (b) { var v = q.cell[a + "|" + b]; if (v != null) t = PORTAL.exact.add(t || 0, v); }); o.v1[a] = t; if (t != null) o.total = PORTAL.exact.add(o.total || 0, t); }); return o;
  }
  function flip(hid, k, all) { if (hid[k]) delete hid[k]; else { hid[k] = 1; if (all.every(function (x) { return hid[x]; })) all.forEach(function (x) { delete hid[x]; }); } }
  function key(n, hid, k, name, press) {
    var off = !!(hid && hid[k]); n.setAttribute("role", "button"); n.setAttribute("tabindex", "0"); n.setAttribute("aria-pressed", String(!off)); n.title = (off ? "Show \u201c" : "Hide \u201c") + name + "\u201d"; n.classList.add("wg-lk"); if (off) n.classList.add("off"); press(n); return n;
  }
  function left(q, name) { if (!q.off) return ""; var l = q.all2.filter(function (k) { return q.keys2.indexOf(k) < 0; }).map(name); return "Hidden: " + l.join(", ") + (q.ms ? "." : ". The totals leave " + (l.length > 1 ? "them" : "it") + " out."); }
  return { years: years, cut: cut, flip: flip, key: key, left: left, on: on, keep: keep, cube: cube, rest: rest, bars: bars, name: function (k) { return NAMES[k] || ""; }, FORMS: FORMS, MORE: MORE };
})();
