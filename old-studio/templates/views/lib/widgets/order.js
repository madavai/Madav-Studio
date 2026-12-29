/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: order
uses on PORTAL plot.js: plot
*/
// The order a chart's members stand in (PORTAL.order; step CP1b, point C7), pure: values in, an order out; the app and a downloaded page ask it alike.
// What a chart keeps:   sort  "value" (largest first), "name", "data" (as its rows have them), "by" (another figure: `sb`, a measure's key), "hand"
//                       up    1: turned round (smallest first, Z to A ...)        tl   1: of `top` so many, the smallest rather than the largest
//                       hand  { <a grouping, or "*" where several stand together>: [names in the order given by hand] }; a member it does not name stands last
//                       so    1: the colours of a split, their legend and a funnel's stages stand in that order too (whatever was ordered since this step)
//   HOWS                   the ways, in the order of their tiles: [[value, word, its word turned round]]
//   clean(d, meas)         -> those keys of a description made safe ({} where it stands as ever); meas(k): is there such a measure
//   plain(d)               is it an order kept before this step ("value", "name", "data", not turned)
//   for2(d)                the same description for the colours of its split: in the chart's order, or, where `so` is not said, the largest first as ever
//   sort(keys, d, o)       -> the keys in order, "~" (the rest) last. o: val(k) its figure, by(k) the other figure, name(k) its name as it is kept, at(k) its place in a
//                          list by name (o.sorter, a collation of the names: PORTAL.names.sorter), hand: the list for these members
//   which(d, stood)        -> "largest", "smallest" or "first": the word for the members of an order that find room; `stood`: they stand over time or as in the data, so the first of them are
//                          drawn, whatever their figures (a funnel says so; step R-Drawn-2, point F409)
//   moved(list, from, to)  -> the list with one of them at another place
PORTAL.order = (function () {
  "use strict";
  var HOWS = [["value", "Largest first", "Smallest first"], ["name", "By name", "Z to A"], ["data", "As in the data", "Last row first"], ["by", "By another figure", "Its smallest first"], ["hand", "By hand", "Turned round"]], ALL = "*", MOST = 300;
  function names(l) { var seen = {}; return (Array.isArray(l) ? l : []).map(String).filter(function (n) { if (n.length > 200 || seen["=" + n]) return false; seen["=" + n] = 1; return true; }).slice(0, MOST); }
  function plain(d) { return !d.up && !d.so && d.sort !== "by" && d.sort !== "hand"; }
  function clean(d, meas) {
    var o = {}, h = {}; if (d.sort === "by" || d.sort === "hand") o.sort = d.sort; if (d.sort === "by") { if (d.sb && meas(String(d.sb))) o.sb = String(d.sb); else delete o.sort; }
    if (d.hand && typeof d.hand === "object" && !Array.isArray(d.hand)) Object.keys(d.hand).slice(0, 6).forEach(function (k) { var l = names(d.hand[k]); if (l.length && /^[\w~:*-]{1,40}$/.test(k)) h[k] = l; });
    if (o.sort === "hand") { if (Object.keys(h).length) o.hand = h; else delete o.sort; }
    if (d.up) o.up = 1; if (d.tl && +d.top) o.tl = 1; if (d.so && (o.up || o.sort || d.sort === "name" || d.sort === "data")) o.so = 1; return o;
  }
  function for2(d) { return d.sort === "data" && !d.up ? { sort: "data" } : d.so ? d : { sort: "value" }; }
  function sort(keys, d, o) {
    var how = d.sort || "value", rest = keys.indexOf("~") >= 0, l = keys.filter(function (k) { return k !== "~"; }), turn = d.up ? -1 : 1, IN = PORTAL.plot.inData, at = {}, nm = {};
    function figs(f) { l.sort(function (x, y) { var a = f(x), b = f(y); if (a == null || b == null) return a == null && b == null ? IN(x, y) : a == null ? 1 : -1; return (b - a) * turn || IN(x, y); }); }
    if (how === "hand" && o.hand) {
      o.hand.forEach(function (n, i) { at["=" + n] = i + 1; }); l.forEach(function (k) { nm[k] = at["=" + o.name(k)] || 0; });
      l.sort(function (x, y) { var a = nm[x], b = nm[y]; return !a || !b ? (a ? -1 : b ? 1 : IN(x, y)) : (a - b) * turn; });
    } else if (how === "name") { l.forEach(function (k) { nm[k] = String(o.name(k)); }); l.sort(function (x, y) { return (o.sorter ? o.sorter(nm[x], nm[y]) : nm[x].localeCompare(nm[y])) * turn; }); }
    else if (how === "data") l.sort(function (x, y) { return IN(x, y) * turn; });
    else if (how === "by" && o.by) figs(o.by); else figs(o.val);
    return rest ? l.concat("~") : l;
  }
  // which of them show, in one word: "The 8 largest of 12."
  function which(d, stood) { d = d || {}; return stood || d.sort === "name" || d.sort === "by" || d.sort === "hand" || (d.up && d.sort === "data") ? "first" : d.up && (d.sort || "value") === "value" ? "smallest" : "largest"; }
  function moved(list, from, to) { var l = list.slice(), x = l.splice(from, 1)[0]; if (x !== undefined) l.splice(Math.max(0, Math.min(l.length, to)), 0, x); return l; }
  return { HOWS: HOWS, ALL: ALL, clean: clean, plain: plain, for2: for2, sort: sort, which: which, moved: moved };
})();
