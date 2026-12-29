  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: heldDrop, heldNow, shownNow, standKeep, standKey, standOf, standPut, standText, turned, unsaved, visitDrop
  offers on PORTAL: nothing
  uses model.js: D, has, LIVE, MI, view, X
  uses lines.js: clean, text
  uses kpi.js: copy, cur (set), keep, layout (set), refresh, SEEDOWN, star (set), state, syncStar, views (set)
  uses hand.js: editOn, HOLD (set)
  uses window.js: BKCMP (set), BKHOLD (set), BKKIND (set), blockFigs, TFS (set)
  uses on PORTAL sviews.js: sviews
  */
  // ---- what a dashboard shows beside what is kept of it (step SV2, the point F494; decisions 10067 and 10068). What a reader changes on a
  // tile while the dashboard is read is the visit's: its head's changes (`HOLD`: filters, Stands apart, form, Measure, By, stickers, From
  // and To, a pivot's boxes), a living block's figures and kind (`BKHOLD`, `BKKIND`), a borrowed chart's own months and pivot, a pivot's
  // order and groups, and where a tile stands: the name its own list says, the level gone down to, the order pressed on a table's heading,
  // the colours put away on a legend, a typed table's filters, a block's side. "Save what shows" asks `shownNow` for all of it, opening a view lets go of all of it
  // (`visitDrop`) and puts the view's own (`standPut`): never a second list. A what-if is never kept: a view opens on the real figures.
  // Names are kept, never a member's number, and read afresh at each drawing (`standKey`): one the data no longer has stays, over no line.
  var VISIT = ["slice", "drill", "two", "ord", "hid", "what", "mk", "pv"];
  function standAt(it) { return (it.type === "far" ? it.from : view) + "|" + it.id; }
  function standName(dim, k) { var a = PORTAL.filters.away(k), l = D && D.dims && D.dims[dim]; return a !== null ? a : dim !== "month" && l && l[k] !== undefined ? String(l[k]) : String(k); }
  function standKey(dim, k) { var a = PORTAL.filters.away(k), i; if (a === null) return k; if (dim === "month") return has(MI, a) ? a : k; i = ((D && D.dims && D.dims[dim]) || []).indexOf(a); return i >= 0 ? i : k; }
  function standText(dim, k, long) { var a = PORTAL.filters.away(k); return a !== null ? (dim === "month" ? X.monYear(a) : a) : text(dim, k, long); }
  // the order pressed on a table's heading in this visit: [a column's key, 1 | -1] or null; given one, kept. A column that stands for a member
  // of the split ("c" and its number) is kept by that member's name, so a newer file never moves the order to another; `gone` its name where the
  // data has it no more: the table then stands in its own order and says so
  function turned(def) {
    var k = view + "|" + def.id, sp = def.split, A = PORTAL.filters.AWAY;
    return function (w) {
      var O = LIVE.ord || (LIVE.ord = {}), o, a; if (w) O[k] = sp && /^c(\d+|\d{4}-\d\d)$/.test(w[0]) ? ["c" + A + standName(sp, w[0].slice(1)), w[1]] : w; o = O[k]; if (!o) return null;
      if (!sp || o[0].slice(0, 1 + A.length) !== "c" + A) return o; a = standKey(sp, o[0].slice(1)); o = ["c" + a, o[1]]; if (PORTAL.filters.away(a) !== null) o.gone = String(standText(sp, a)); return o;
    };
  }
  // a chart of this engine as it stands in the visit: its description with what may be kept in it, and where it stands besides
  function standOf(id, d) {
    var live = view + "|" + id, v = {}, two = (LIVE.two || {})[live], st = (LIVE.pv || {})[live], PV = PORTAL.pivot, dr = LIVE.drill[live], o = (LIVE.ord || {})[live], d2 = d;
    if (two && d.cmp === "pick") d2 = Object.assign({}, d2, { two: two.slice() });
    if (st && PV && PV.stand && d.form === "pivot") { var base = st.pv && st.of === JSON.stringify(d.pv || 0) ? st.pv : d.pv || PV.read(d), p2 = PV.stand(base, st); if (p2 !== d.pv && JSON.stringify(p2) !== JSON.stringify(d.pv || PV.read(d))) d2 = Object.assign({}, d2, { pv: p2 }); }
    if (d.slice && LIVE.slice[live] != null) v.s = standName(d.slice, LIVE.slice[live]);
    if (d.drill && dr && dr.length) v.d = dr.map(function (k, j) { return standName(d.dims[j], k); });
    if (o) v.o = o.slice(); o = Object.keys((LIVE.hid || {})[live] || {}); if (o.length) v.h = o.map(function (k) { return k === "~" || !d.split ? k : standName(d.split, k); });
    return { d: d2, v: v };
  }
  /*app<*/
  function standing(it) {
    var n = PORTAL.sviews.tile(it, HOLD[it.id]), v = {}, r = null, far1 = n.type === "far", E = far1 ? LIVE.eng[n.from] : null, b;
    if (far1 && E && E.stand) { b = n.kpi; if (!b && n.std) { try { b = E.about({ std: n.std }, true).d; } catch (e) { b = null; } } if (b) { r = E.stand(n.id, b); if (r.d !== b) { n = Object.assign({}, n, { kpi: r.d }); delete n.std; } } }
    else if (n.type === "kpi" && !n.kind && n.form !== "text") { r = standOf(n.id, n); n = r.d; }
    else if (n.kind === "block" && n.bk && (BKHOLD[n.id] || BKKIND[n.id])) {
      b = copy(BKKIND[n.id] || n.bk); if (BKHOLD[n.id]) { b.kpi = copy(BKHOLD[n.id]); ["fg", "pa", "pb"].forEach(function (k) { delete b[k]; }); }
      b = PORTAL.blocks.tile(b); if (b) { if (b.from && b.from !== view) { var f = blockFigs(b); if (f) b.fg = f; } n = Object.assign({}, n, { bk: b }); }
    }
    if (r) v = r.v; if (TFS[n.id]) v.t = TFS[n.id]; if (BKCMP[n.id] != null) v.c = BKCMP[n.id];
    return { it: n, v: v };
  }
  // a tile as one text, its chart as the engine cleans it: a filter set and taken off again is no change
  function sayOf(it) { var E = it.type === "far" ? LIVE.eng[it.from] : null; try { return JSON.stringify(it.type === "kpi" ? clean(copy(it)) : E && E.about && it.kpi ? Object.assign({}, it, { kpi: E.about({ kpi: it.kpi }, true).d }) : it); } catch (e) { return JSON.stringify(it); } }
  // -> { items: the tiles as they show, vs: where they stand (null: as each starts), changed: whether that is more than what is kept }
  function shownNow() {
    var vs = {}, items = (layout || []).map(function (it) { var s = standing(it); vs[it.id] = s.v; return s.it === it || sayOf(s.it) === sayOf(it) ? it : s.it; }); vs = PORTAL.sviews.stand(vs);
    var was = cur >= 0 ? views[cur].vs || null : null;
    return { items: items, vs: vs, changed: items.some(function (n, i) { return n !== layout[i]; }) || JSON.stringify(vs) !== JSON.stringify(was) };
  }
  // what became part of the tiles is the visit's no more: the rest goes on as it stands
  function heldDrop() { HOLD = {}; BKHOLD = {}; BKKIND = {}; (layout || []).forEach(function (it) { var k = standAt(it), p = (LIVE.pv || {})[k]; if (LIVE.two) delete LIVE.two[k]; if (p) LIVE.pv[k] = { sort: null, q: p.q || "", open: {} }; }); }
  // what becomes part of a saved view's tiles, for the step of Undo that takes the saving back
  function heldNow() { var o = { h: HOLD, bh: BKHOLD, bk: BKKIND, two: {}, pv: {} }; (layout || []).forEach(function (it) { var k = standAt(it); ["two", "pv"].forEach(function (m) { if (LIVE[m] && LIVE[m][k]) o[m][k] = LIVE[m][k]; }); }); return copy(o); }
  // a saved view taken back (`u`: the state before it, `u.vi` what the visit held then): the saving alone. The view goes, or is as it was; another
  // view opened since stays; a tile changed since keeps that change, every other shows for the moment what it showed for the moment before
  function unsaved(u) {
    var to = u.vi.to, here = cur >= 0 ? views[cur].id : "", was = u.c >= 0 ? u.v[u.c].id : "", old = u.v.filter(function (v) { return v.id === to; })[0], idx = function (id) { for (var i = 0; i < views.length; i++) if (views[i].id === id) return i; return -1; };
    views = views.map(function (v) { return v.id === to ? old : v; }).filter(Boolean); if (star === to && !old) star = idx(u.s) >= 0 ? u.s : "";
    cur = idx(here === to ? was : here);
    if (here === to) {
      if (!editOn()) u.l.forEach(function (it) {
        var id = it.id, k = standAt(it), p = (LIVE.pv || {})[k], p0 = u.vi.pv[k];
        if (!HOLD[id] && u.vi.h[id]) HOLD[id] = u.vi.h[id];
        if (!BKHOLD[id] && !BKKIND[id]) { if (u.vi.bh[id]) BKHOLD[id] = u.vi.bh[id]; if (u.vi.bk[id]) BKKIND[id] = u.vi.bk[id]; }
        if (u.vi.two[k] && !(LIVE.two && LIVE.two[k])) (LIVE.two || (LIVE.two = {}))[k] = u.vi.two[k];
        if (p0) { p = p || { q: "", open: {} }; (LIVE.pv || (LIVE.pv = {}))[k] = Object.assign({}, p0, { q: p.q || "", open: Object.assign({}, p0.open, p.open) }, p.own ? { own: true, sort: p.sort } : {}, p.pv ? { pv: p.pv, of: JSON.stringify((it.kpi || it).pv || 0) } : {}); }
      });
      layout = u.l;
    }
    state.said = ""; syncStar(); keep(); refresh();
  }
  function visitDrop() { HOLD = {}; BKHOLD = {}; BKKIND = {}; BKCMP = {}; TFS = {}; VISIT.forEach(function (m) { (layout || []).forEach(function (it) { if (LIVE[m]) delete LIVE[m][standAt(it)]; }); }); }
  // a view's tiles changed on the page: where one stood is kept while it is the same chart, else let go
  function standKeep(v, items) {
    if (!v.vs) return; var sig = function (it) { var o = Object.assign({}, it); SEEDOWN.forEach(function (k) { delete o[k]; }); return JSON.stringify(o); }, was = {}, vs = {};
    (v.items || []).forEach(function (it) { was[it.id] = sig(it); }); items.forEach(function (it) { if (v.vs[it.id] && was[it.id] === sig(it)) vs[it.id] = v.vs[it.id]; }); vs = PORTAL.sviews.stand(vs); if (vs) v.vs = vs; else delete v.vs;
  }
  /*>app*/
  function standPut(vs) {
    var A = PORTAL.filters.AWAY; if (!vs) return;
    (layout || []).forEach(function (it) {
      var v = vs[it.id], k = standAt(it); if (!v) return;
      if (v.s != null) LIVE.slice[k] = A + v.s; if (v.d) LIVE.drill[k] = v.d.map(function (x) { return A + x; }); if (v.o) (LIVE.ord || (LIVE.ord = {}))[k] = v.o.slice(); if (v.h) { (LIVE.hid || (LIVE.hid = {}))[k] = {}; v.h.forEach(function (x) { LIVE.hid[k][A + x] = 1; }); } if (v.t) TFS[it.id] = copy(v.t); if (v.c != null) BKCMP[it.id] = v.c;
    });
  }
