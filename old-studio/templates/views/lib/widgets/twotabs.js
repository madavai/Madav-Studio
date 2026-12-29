  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: farFirst, farHeard, farIn, farStood, firstId, MINE9
  offers on PORTAL: nothing
  uses model.js: env, KEY, LIVE, view
  uses kpi.js: at, canV, CLOSE0 (set), copy, cur (set), DL, DS, layout (set), LINE, MV, mvSt (set), named, persist, picFrom, PL, recOf, refresh,
    standardItems, star (set), state, stateOf, stepSt (set), syncStar, tabOrd (set), tileRead, undoLast, vid, views (set), viewsIn, wearK (set),
    wholeNow
  uses hand.js: dashTell, GRID, mark, sel (set)
  uses on PORTAL places.js: places
  uses on PORTAL dsteps.js: dsteps
  uses on PORTAL dlook.js: dlook
  set by kpi.js: MINE9. Why: the keeping failed, so what this browser tab last kept is put back to what it was. Taken apart: the joining of two
    browser tabs offers to take its last step back.
  */
  // ---- the same dashboard open in two tabs of the browser (step HF13, point F665; decision 6124). Each tab holds the dashboard and keeps it whole, and none heard the other: the tab that
  // changed something last wrote its tiles over what the other had made or taken in. The one rule of two tabs' work (PORTAL.join, step HF6) held here:
  //   - what stands in the browser is asked before every keep (`farIn` in `persist`), and joined with what this tab holds: tile by tile, view by view, a tile's values each by itself;
  //   - told of the other tab's keep (`LIVE.far`, by the shell's `tabWay`) the dashboard that shows takes it in at once, unless a hand holds something: then as soon as it lets go;
  //   - the other tab's work is laid under every step of this dashboard's line, so Undo takes back this tab's own alone; a tile both changed is the later one's, said, and Undo brings back this tab's
  // `STAND9`: the record as the browser held it when this tab last read or kept it; `MINE9`: the same moment as this tab writes it, what a join starts from
  var STAND9 = "", MINE9 = null, FARWAIT = 0, OPEN9 = function (at) { return /^\/views\/[^/]+\/(items\/[^/]+\/(?!fx$)[^/]+|f|vs|ct|th)$/.test(at); };
  // a dashboard's first view, made from Standard by its first change, has the same name in every tab: both first changes stand in it, never two views each with half of them
  function first9() { var h = 5381, i; for (i = 0; i < view.length; i++) h = ((h * 33) ^ view.charCodeAt(i)) >>> 0; return ("v" + h.toString(36) + "aaaa").slice(0, 8); }
  function firstId() { return !views.length ? first9() : vid(); }
  // that view as it was before anything was changed: what two first changes made in one moment have in common. With nothing in common every tile of the later tab stood, those it never touched too, over what the
  // other had changed. So it is what a join of two first changes starts from (`farIn`), and what the first change is said to change (`farFirst`); it is
  // never said to be a change itself, or it would lie over the other tab's
  function built9() { var v0 = views, out; views = []; try { out = recOf([{ id: first9(), name: named("My view"), items: standardItems() }], first9()); } finally { views = v0; } return out; }
  function farFirst(all) {
    if (!PORTAL.join || !PORTAL.shell.tabs) return; var o = {}, stood = all[view] && all[view].views;
    if (!views.length) { if (stood) { o[view] = built9(); PORTAL.shell.tabs.from(KEY, o); } return; }      // its one change taken back: it stands as built again
    if (MINE9 || stood || !views.some(function (v) { return v.id === first9(); })) return; MINE9 = o[view] = built9(); PORTAL.shell.tabs.from(KEY, o);
  }
  function farStood(rec, own) {      // `own`: `rec` is what this tab has just written, made by `recOf`
    STAND9 = rec ? JSON.stringify(rec) : ""; if (!own) { MINE9 = recOf(views, star); return; } MINE9 = rec && rec.views ? Object.assign({}, rec) : undefined; if (MINE9) delete MINE9.inbox;
  }
  // the views and the star a kept record holds, read as the dashboard reads them when it opens
  function farViews(rec) { var v0 = views, s0 = star, c0 = cur, out; views = []; star = ""; cur = -1; try { if (rec) viewsIn(rec); out = { v: views, s: star }; } finally { views = v0; star = s0; cur = c0; } return out; }
  function byId(l, id) { return (l || []).filter(function (x) { return x && x.id === id; })[0] || null; }
  // the values of a tile, each by itself as a join takes them: its look value by value, everything else whole; and some of them written into a tile
  function worth(t) { var o = {}; Object.keys(t).forEach(function (k) { if (k !== "fx") o[k] = t[k]; else Object.keys(t.fx || {}).forEach(function (f) { o["fx/" + f] = t.fx[f]; }); }); return o; }
  function worthPut(t, l) {
    l.forEach(function (p) { var f = /^fx\/(.+)$/.exec(p[0]), o = t, k = p[0]; if (f) { o = t.fx = t.fx || {}; k = f[1]; } if (p[1] === undefined) delete o[k]; else o[k] = copy(p[1]); }); if (t.fx && !Object.keys(t.fx).length) delete t.fx;
  }
  // no tile lies on another only because each tab put one in the same place: the same answer in every tab
  function farApart(items) {
    var by = {}, tabs = {}, moved = false; items.forEach(function (it) { if (it.at && !it.hide) { by[it.id] = it; (tabs[it.tab || ""] = tabs[it.tab || ""] || []).push(it); } });
    Object.keys(tabs).forEach(function (t) { PL.apart(tabs[t]).forEach(function (o) { if (JSON.stringify(by[o.id].at) !== JSON.stringify(o.at)) { by[o.id].at = o.at; moved = true; } }); }); return moved;
  }
  // a state of the line with the other tab's work, from `base` to `theirs`, laid under it
  function farUnder(pic, base, theirs) {
    var u = stateOf(pic), J = PORTAL.join, on = u.c >= 0 && u.v[u.c] ? u.v[u.c].id : "", first = !on && !u.v.length && base && base.views && base.views.length ? base.views[0] : null;
    var vs = first ? [Object.assign({}, first, { items: u.l })] : u.v.map(function (v) { return v.id === on ? Object.assign({}, v, { items: u.l }) : v; });      // from Standard: the first view as it stood before its first change
    var got = farViews(J.three(base, recOf(vs, first ? first.id : u.s), theirs, { one: OPEN9 })), me = byId(got.v, first ? first.id : on); if (first && JSON.stringify((me || {}).items) === JSON.stringify(farViews(recOf(vs, "")).v[0].items)) return pic;
    u.v = got.v; u.s = got.s; u.c = me ? got.v.indexOf(me) : -1; if (me) { farApart(me.items); u.l = copy(me.items); u.t = me.tabs ? me.tabs.slice() : null; u.st = me.steps ? DS.strip(me.steps) : null; u.w = DL.clean(me.th); u.mv = me.mv ? MV(me.mv) : null; } else if (on) u.l = standardItems();
    return picFrom(u);
  }
  // the record that stands (`rec`) taken in -> whether anything here changed
  function farIn(rec) {
    var J = PORTAL.join, text = rec ? JSON.stringify(rec) : ""; if (!J || !canV || !layout || env.kept || text === STAND9) return false;
    var mine = recOf(views, star), base = MINE9 || (mine && byId(mine.views, first9()) && byId(rec && rec.views, first9()) ? built9() : undefined), far = farViews(rec), theirs = recOf(far.v, far.s), was = cur >= 0 ? views[cur].id : "", none = !views.length, tab = LIVE.tab[view]; STAND9 = text; if (J.same(theirs, base)) return false;
    var B9 = base && byId(base.views, first9()) ? built9() : undefined, under = theirs || B9, joined = J.three(base, mine || B9, under, { one: OPEN9 }); if (B9 && J.same(joined, B9)) joined = undefined;      // no view of one's own: as it was built
    var got = farViews(joined && copy(joined)), on = byId(got.v, was) || (none || was ? byId(got.v, got.s) : null), h0 = byId((base || {}).views, was), h1 = byId((mine || {}).views, was), h2 = byId((theirs || {}).views, was);
    // a value of a tile the other tab changed that this tab had changed in this visit too: the later stands, and this tab's own is a step of its line. Value by value (a tile only pushed aside
    // here and named there is no such thing: Undo took the other's name away)
    var lost = !on || on.id !== was || !h0 || !h1 || !h2 ? [] : h1.items.map(function (it) {
      var t0 = byId(h0.items, it.id), t2 = byId(h2.items, it.id), t3 = byId(on.items, it.id), v0, v1, v2, v3, l; if (!t0 || !t2 || !t3 || J.same(t2, t0) || J.same(it, t2)) return null;
      v0 = worth(t0); v1 = worth(it); v2 = worth(t2); v3 = worth(t3); l = Object.keys(Object.assign({}, v0, v2)).filter(function (k) { return !J.same(v2[k], v0[k]) && J.same(v3[k], v2[k]) && !J.same(v1[k], v2[k]); });
      if (l.length) l = l.filter(function (k) { return LINE.some(function (p) { var x = p.p["l/" + it.id]; return !!x && !J.same(worth(tileRead(JSON.parse(x)))[k], v0[k]); }); });
      return l.length ? { id: it.id, put: l.map(function (k) { return [k, v1[k]]; }) } : null;
    }).filter(Boolean);
    LINE.lay(function (p) { return farUnder(p, base, under); });
    views = got.v; star = got.s; cur = on ? views.indexOf(on) : -1; var ap = !!on && farApart(on.items);
    if (on) { layout = copy(on.items); tabOrd = on.tabs ? on.tabs.slice() : null; stepSt = on.steps ? DS.strip(on.steps) : null; wearK = DL.clean(on.th); mvSt = on.mv ? MV(on.mv) : null; LIVE.shown[view] = on.shown ? on.shown.slice() : null; }
    else if (was) { layout = standardItems(); tabOrd = null; stepSt = null; wearK = ""; mvSt = null; LIVE.shown[view] = null; }
    if (lost.length) { var own = JSON.parse(JSON.stringify({ l: layout, v: views })); lost.forEach(function (t) { [own.l, own.v[cur].items].forEach(function (l) { worthPut(byId(l, t.id), t.put); }); }); LINE.push(picFrom(Object.assign(wholeNow(), own))); }
    if (tab !== undefined) LIVE.tab[view] = tab; MINE9 = theirs; CLOSE0 = null;
    if (lost.length || (was && !on)) Promise.resolve().then(function () { PORTAL.said.say(lost.length ? "Changed in another tab: the later change is kept. Undo brings yours back." : "This view was removed in another tab.", lost.length ? { ms: 8000, undo: function () { undoLast(); } } : { undo: false }); });
    return ap || !J.same(joined, theirs) ? "keep" : true;
  }
  // told that another tab kept something of the dashboards: the one that shows takes it in, once no hand holds anything of it
  function farHeard() {
    clearTimeout(FARWAIT); if (!canV || !layout || !GRID || !GRID.isConnected || !PORTAL.shell.tabs) return; var all = PORTAL.shell.tabs.value(KEY) || {}, rec = all[view] || null; if ((rec ? JSON.stringify(rec) : "") === STAND9) return;
    if (state.editing || (PORTAL.shell.tabs.busy && PORTAL.shell.tabs.busy())) { FARWAIT = setTimeout(farHeard, 300); return; }
    var got = farIn(JSON.parse(JSON.stringify(rec))); if (!got) return; if (got === "keep") persist();
    if (sel && at(sel) < 0) { sel = ""; mark(); } syncStar(); refresh(); dashTell();
  }
