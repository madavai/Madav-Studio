// A mini-dashboard on a slide (plan step Y8; the owner's observation 95, idea L, "a Filter chip added beside charts"): a group of live
// charts with one shared filter chip the audience can press. Nothing is built again: the chip is the slide's Chips controller (step L1)
// whose list is the members of one grouping of a page (`fl`: [page, grouping], kept by the motion engine's cleaner, its first word
// "All", the members by name as a chart's lit member is kept); pressed, the view every live chart of that page on the slide is drawn
// under (the slide's lens, the one its page filters and a click on a mark set: step OL-3c) is filtered to that member, so every chart of
// the page answers at once, as on a dashboard. What a reader or the audience presses is the visit's: the chip comes in where it is kept.
// Which filters a chip may offer (decided, plan step Y8): the groupings of a page whose live charts stand on the slide, never its months
// (time is stepped by a controller of a chart's months and by Y5's then and now); the members by how many lines each holds, the largest
// first, seven at most, after "All". Allowed by the core engine's row `chipf` (Settings > Admin Control).
//
//   pick(list, name, max)  -> the members a chip offers, named: `list` the page's own list of a grouping ([[k, lines]]), `name(k)` its name
//   dims(objs, filt)       -> [{ pg, dim, label }] every grouping a chip may offer on a slide: `filt(pg)` the page's engine's `filt()`
//   chip(q)                -> its [page, grouping] when `q` is a filter chip, else null
//   members(pg, dim)       -> the chip's list as its page gives it now ([names]; impure: it asks the page's engine)
//   lay(objs, lenses, at)  -> true when a view was changed: each filter chip's member put into the view of its page (`at(id)`: where the
//                             chip stands now, else where it is kept); laid once a member, so a click on a mark or the page filters
//                             between two presses stand
// A slide's controller that drives (step AF-G2; AU2 row 26, the owner's choice 326): "Drives" on a slide is this same path. A slider, a
// dial, a play bar or chips (which kind may drive a month or a member is the dashboard's one rule, PORTAL.dctl.fits) keeps `fl` [page,
// grouping] or [page, "month"]; its list "All" then the members (the months in order, the latest twenty-three); moved, read or
// presented, the member or the month at its place is put into the slide's view of that page, the view its page filters set, as a
// dashboard's controller narrows its page through the page's own filters. Chips are allowed by the row `chipf`, the others by `ctl`.
// A what-if has no place in a slide's view (a slide's chart keeps no levers): it stays a dashboard's.
//   drives(q)              -> "month" | "member" | "" : what a controller with `fl` drives (chip(q) its [page, grouping])
// tools/check-chipf.mjs runs the pure rules in Node; tests/test_chipf.py runs it.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};
  var MAX = 7, LIST = 23, LONG = 59, KEY = /^[\w-]{1,60}$/;      // LONG: a dropdown's and a list's members after "All" (plan step CT3)
  function pick(list, name, max) {
    var out = [], seen = {}; max = max || MAX;
    (Array.isArray(list) ? list : []).slice().sort(function (a, b) { return (+b[1] || 0) - (+a[1] || 0); }).forEach(function (x) {
      if (out.length >= max || !Array.isArray(x)) return; var n = ""; try { n = String(name(x[0]) == null ? "" : name(x[0])).replace(/\s+/g, " ").trim().slice(0, 40); } catch (e) { n = ""; }
      if (!n || seen[n]) return; seen[n] = 1; out.push(n);
    });
    return out;
  }
  function dims(objs, filt, o) {
    var mon = !!(o && o.month);
    var out = [], pgs = {};
    (Array.isArray(objs) ? objs : []).forEach(function (q) {
      if (!q || q.k !== "chart" || typeof q.from !== "string" || !KEY.test(q.from) || pgs[q.from]) return; pgs[q.from] = 1;
      var f = null; try { f = filt(q.from); } catch (e) { f = null; }
      ((f && f.dims) || []).forEach(function (d) { if (d && (mon || d.key !== "month") && KEY.test(String(d.key))) out.push({ pg: q.from, dim: String(d.key), label: String(d.label || d.key) }); });
    });
    return out;
  }
  function fits(ck, d) { var D = G.PORTAL.dctl; return D && D.fits ? D.fits(ck, d) : ck === "chips"; }      // the dashboard's one rule of which kind drives what
  function chip(q) { return q && q.k === "ctl" && Array.isArray(q.fl) && q.fl.length === 2 && Array.isArray(q.list) && fits(q.ck, q.fl[1] === "month" ? "month" : "member") ? q.fl : null; }
  function drives(q) { var fl = chip(q); return !fl ? "" : fl[1] === "month" ? "month" : "member"; }
  // ---- what asks a page's engine
  function eng(k) { var e = null; try { e = G.PORTAL.farWake ? G.PORTAL.farWake(k) : null; } catch (x) { e = null; } return e && e.filt && e.lens ? e : null; }
  function members(pg, dim, max) {
    var e = eng(pg), f = null; if (!e) return []; try { f = e.filt(null); } catch (x) { f = null; } if (!f) return [];
    if (dim === "month") return f.list("month").map(function (x) { return String(x[0]); }).sort().slice(-LIST).map(function (k) { return String(f.name("month", k)); });      // the months in order, the latest
    return pick(f.list(dim), function (k) { return f.name(dim, k); }, max);
  }
  function monthKey(e, nm) { var f = null; try { f = e.filt(null); } catch (x) { f = null; } if (!f) return null; var L = f.list("month"); for (var i = 0; i < L.length; i++) if (String(f.name("month", L[i][0])) === nm) return String(L[i][0]); return null; }
  var DONE = typeof WeakMap === "function" ? new WeakMap() : null;
  function lay(objs, lenses, at) {
    if (!lenses || !DONE) return false; var P = G.PORTAL, ok = function (q) { return !P.core || !P.core.allowed || P.core.allowed(q.ck === "chips" ? "chipf" : "ctl", "slides"); };
    var was = DONE.get(lenses) || {}, any = false; DONE.set(lenses, was);
    (Array.isArray(objs) ? objs : []).forEach(function (q) {
      var fl = chip(q); if (!fl || !ok(q)) return;
      var i = typeof at === "function" ? at(q.id) : undefined;
      if (q.ck === "range" && fl[1] === "month") {                     // a range (plan step CT3): the window of months between its two handles, laid as one value of the view
        var ab = Array.isArray(i) && i.length === 2 ? i : [q.at || 0, q.at2 == null ? q.list.length - 1 : q.at2], n9 = q.list.length, c9 = function (x) { return Math.max(0, Math.min(n9 - 1, Math.round(+x || 0))); }, a9 = Math.min(c9(ab[0]), c9(ab[1])), b9 = Math.max(c9(ab[0]), c9(ab[1]));
        var sg = fl[0] + "|month|" + a9 + "-" + b9; if (was[q.id] === sg) return; var e9 = eng(fl[0]); if (!e9) return; var L9 = lenses[fl[0]] || (lenses[fl[0]] = e9.lens()), keys = [];
        for (var j = a9; j <= b9; j++) { var k9 = monthKey(e9, String(q.list[j])); if (k9) keys.push(k9); }
        if (!keys.length) return; try { if (a9 === 0 && b9 === n9 - 1 && was[q.id] === undefined) { was[q.id] = sg; return; } L9.set("month", keys); } catch (x) { return; }      // the whole window as the slide comes in: what its page filters keep stands
        was[q.id] = sg; any = true; return;
      }
      if (typeof i !== "number") i = q.at || 0; i = Math.max(0, Math.min(q.list.length - 1, Math.round(i)));
      var nm = i > 0 ? String(q.list[i]) : "", sig = fl[0] + "|" + fl[1] + "|" + nm; if (was[q.id] === sig) return;
      if (!nm && was[q.id] === undefined) { was[q.id] = sig; return; }      // "All" as the slide comes in: what its page filters keep stands
      var e = eng(fl[0]); if (!e) return; var L = lenses[fl[0]] || (lenses[fl[0]] = e.lens());
      var put = nm && fl[1] === "month" ? monthKey(e, nm) : nm; if (nm && !put) return;      // a month is set by its key, named as its page names it
      try { if (nm) L.set(fl[1], [put]); else L.drop(fl[1]); } catch (x) { return; }
      was[q.id] = sig; any = true;
    });
    return any;
  }
  G.PORTAL.chipf = { MAX: MAX, LIST: LIST, LONG: LONG, pick: pick, dims: dims, chip: chip, drives: drives, members: members, lay: lay };
})();
