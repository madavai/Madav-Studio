/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: dmove
uses on PORTAL cards.js: cards
uses on PORTAL places.js: places
uses on PORTAL dctl.js: dctl
*/

// A dashboard's tiles asked as things (PORTAL.dmove; plan step OL-3 of docs/plan-editor.md, section 17; the owner's observations 247,
// 253, 274 and 288: "every kind of thing uses the same code"; a shape or an icon "As tiles in the grid", "connectors join one tile to
// another and follow them when tiles move"; motion "On opening and on its step"; "When a capability is developed in the future, always
// make it available for all capabilities ... it should be one core"). Nothing here names a screen or touches a page: values in, values
// out. It owns no rule of motion, of a recipe, of a look or of a line: a tile is handed to the motion engine (PORTAL.motion), the
// recipes (PORTAL.recipes), the looks (PORTAL.looks) and the canvas's rule for joined lines (PORTAL.canvas.join) as the thing it is,
// as PORTAL.dsteps hands the tiles to the canvas's `step`. What differs between a slide and a dashboard is only where a thing stands:
// a slide's thing keeps its own place in inches, a tile is laid by the grid, so its box is read from the page each time (pixels in,
// inches at PX a inch out).
//
// A tile keeps, beside what it shows: `mo` (its motion), `rc` (its recipes, "When … then"), `on` (what a click on it does): each the
// same values a slide's thing keeps, cleaned by the same cleaners. An arrangement keeps, beside `items`, `tabs` and `steps`: `joins`,
// its connectors, [{ id: "j1".., a, b: the two tiles' ids, sa?, sb?: the side of each it leaves by (0 its top, 1 its left side, 2 its
// foot, 3 its right side; none said: the sides that face one another as the tiles stand now), p: "elbow" | "curve" | "line", a1?, a2?:
// its ends, f?: its look, as the canvas's line keeps them }], twenty at most.
//
//   PX, LIM, TID
//   kind(tile)              what a tile is for the engines: the kind of the thing it holds ("text", "pic", "shape", "icon"), "chart"
//                           (a chart of the one engine), "text" with its figure (a big figure: it may count), "table", "blk" (a
//                           living block), "" (a place kept, a tile a page draws by its own code: it follows nothing)
//   thing(tile, box, o)     the tile as a thing: { id, k, x, y, w, h (inches), mo?, rc?, on?, paras?, f?, p? (what a tile's own thing
//                           says: its words, its look, a shape's form) }; null: none. `fol`: what it may follow from a
//                           controller; a block that compares says `cmp`
//   fol(tile)               what a tile may follow from a controller by itself (plan step CT1c): PORTAL.dctl.follows of its kind for a
//                           chart of the one engine and a living block, else nothing
//   ctls(items), followers(items)   the controller tiles' ids; the tiles that follow one that stands: [{ id, k, mo }]
//   follow(fols, things, lists) -> { id: { mi?, li?, top?, side?, play? } }: what each shows now, by PORTAL.motion.state (`things`:
//                           the controllers as they stand now; `lists`: { id: { months, members } } a chart tile picks from)
//   worn(def, st, L)        a chart tile's description as it stands in that state, by PORTAL.motion.wear
//   things(items, boxes, o) every tile that is shown and has a box (`boxes`: { id: { x, y, w, h } } in pixels of the page)
//   clean(tile, o)          -> { mo?, rc?, on? }: what the tile may keep, by the engines' own cleaners (o.ids: the tiles there are,
//                           so a click or a recipe never names one that is gone)
//   held(arr)               the arrangement with what names a tile that is gone dropped (a recipe's, a click's, a connector's)
//   joins(arr), joinAdd(arr, a, b, o), joinPut(arr, id, vals), joinRemove(arr, id)   the connectors, cleaned; one added (refused:
//                           the same two tiles twice, a tile with itself, a tile that is not there, the twenty-first), changed,
//                           removed: each a new arrangement, what came in is not changed
//   more(raw, items, o)     what a view keeps as `mv`: { joins, looks, free } cleaned against its tiles, or null (nothing to keep); `free`: the
//                           person chose Free canvas under Layout, so its tiles never close up by themselves (step FX23)
//   lookThing(tile), lookThings(items), lookItems(items, things)   a tile as the thing the looks ask (its place in the grid's units,
//                           hidden, its own thing's look), and the things written back on their tiles
//   looksClean(looks, items), looksNorm(items, looks)   a dashboard's looks cleaned; as they are kept (the first look in hand)
//   sides(A, B, o)          the sides two boxes face one another by, as they stand now -> [sa, sb]; o.narrow (one column, a
//                           phone): both leave by the side nearest the page's edge
//   path(j, boxes, o)       where a connector lies now -> { pts, d, head: { x, y, a: degrees }, sa, sb, thing: the line as a thing of the
//                           canvas (a shape "elbow", "curve" or "line", in inches, its ends and look: the canvas draws it) } or null
//                           (a tile is not shown here: another tab, hidden). The canvas's own rule lays it (`join`: out of the side,
//                           round the tiles between, in); o.narrow (a phone, one column): both ends leave by the side nearest the
//                           page's edge, so the rule runs it out, down the margin and back in, never across a tile's words;
//                           o.margin: how far it runs out of a side first
//   lineOf(j)               a connector's kind, ends and look, cleaned by the canvas (none said: an elbow with an arrowhead)
PORTAL.dmove = (function () {
  var PX = 96, LIM = { joins: 20 }, TID = /^[A-Za-z][\w-]{0,39}$/, JID = /^j[1-9][0-9]?$/, OUT = [[0, -1], [-1, 0], [0, 1], [1, 0]];
  var FIG = { kpi: 1, figure: 1, big: 1 };
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function copy(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
  function C() { return PORTAL.canvas; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function tid(v) { return typeof v === "string" && TID.test(v); }

  // ---- what a tile is
  function kind(t) {
    if (!isObj(t)) return "";
    if (isObj(t.ob) && typeof t.ob.k === "string") return { text: "text", pic: "pic", shape: "shape", icon: "icon", ctl: "ctl" }[t.ob.k] || "";      // a controller tile (plan step CT1): the one mover finds and drives it
    if (t.type === "far") return "chart";
    if (t.type !== "kpi") return "";                                 // a tile a page draws by its own code (the standard tiles of the built-in blocks): it follows nothing
    if (t.form === "text") return t.kind === "table" ? "table" : t.kind === "block" ? "blk" : t.kind === "lchart" ? "chart" : t.kind === "text" || !t.kind ? "text" : "";
    var k = PORTAL.cards && PORTAL.cards.kind ? PORTAL.cards.kind(t) : "chart";
    return k === "figure" ? "text" : k === "table" ? "table" : "chart";
  }
  function isFigure(t) { return isObj(t) && !t.ob && t.form !== "text" && !!PORTAL.cards && PORTAL.cards.kind(t) === "figure"; }
  // (a chart tile's month, lit member and How many follow a controller alone, plan step CT1c: `chart` is said only for a motion a
  // controller drives; time and the pointer move and fade a chart tile, decision 2533)
  function opts(t, ctl) { return { figure: isFigure(t) || (isObj(t.ob) && t.ob.k === "text") ? 1 : 0, chart: ctl && fol(t).length ? 1 : 0, breathe: 0, tile: 1 }; }
  // what a tile may follow from a controller by itself (plan step CT1c; PORTAL.dctl.follows: what it shows, never its place, size or
  // fade): a chart of the one engine its month, lit member and how many; a living block its playing, its side and how many
  function fol(t) {
    var k = kind(t), DC = PORTAL.dctl; if (!DC || !isObj(t) || t.type !== "kpi") return [];
    if (k === "chart" && t.form === "text") return [];                 // a linked chart reads its table
    return k === "chart" || k === "blk" ? DC.follows(k) : [];
  }

  // ---- what a tile may keep
  function clean(t, o) {
    var k = kind(t), out = {}, M = PORTAL.motion, R = PORTAL.recipes, ids = o && Array.isArray(o.ids) ? o.ids : null;
    if (!k || !isObj(t)) return out;
    var byCtl = isObj(t.mo) && isObj(t.mo.by) && t.mo.by.d === "ctl", mo = M && t.mo ? M.clean(t.mo, k, opts(t, byCtl)) : null;
    // a tile follows a controller by itself (plan step CT1c) by what it shows alone, and only while that controller stands (`o.ctls`:
    // the controller tiles there are; not given: not asked)
    if (mo && mo.by.d === "ctl") mo = !fol(t).length || mo.by.id === t.id || (o && Array.isArray(o.ctls) && o.ctls.indexOf(mo.by.id) < 0) ? null : PORTAL.dctl.mo(mo, k);
    if (mo) out.mo = mo;
    var rc = R && t.rc ? R.clean(t.rc, k, { figure: opts(t).figure, id: typeof t.id === "string" ? t.id : "" }) : null;
    if (rc && ids) rc = rc.filter(function (r) { return !(r.of && ids.indexOf(r.of) < 0) && !(r.ctl && ids.indexOf(r.ctl) < 0); }).map(function (r) { if (!Array.isArray(r.things)) return r; var x = copy(r); x.things = x.things.filter(function (id) { return ids.indexOf(id) >= 0; }); return x.things.length ? x : null; }).filter(Boolean);
    if (rc && rc.length) out.rc = rc;
    if (isObj(t.on) && C() && typeof C().onOf === "function") {         // what a click does: the canvas's own cleaner
      var on = C().onOf(t.on, { tile: 1, id: TID }); if (on && ids && Array.isArray(on.things)) { on.things = on.things.filter(function (id) { return ids.indexOf(id) >= 0; }); if (!on.things.length) on = null; }
      if (on) out.on = on;
    }
    return out;
  }

  // ---- a tile as a thing
  function thing(t, box, o) {
    var k = kind(t); if (!k || !isObj(t) || typeof t.id !== "string" || !isObj(box) || !(box.w > 0) || !(box.h > 0)) return null;
    var q = { id: t.id, k: k, x: r2(box.x / PX), y: r2(box.y / PX), w: r2(box.w / PX), h: r2(box.h / PX) }, c = clean(t, o);
    if (c.mo) q.mo = c.mo; if (c.rc) q.rc = c.rc; if (c.on) q.on = c.on;
    if (isObj(t.ob) && Array.isArray(t.ob.paras)) q.paras = t.ob.paras;
    if (isObj(t.ob) && isObj(t.ob.f)) q.f = t.ob.f;
    if (isObj(t.ob) && t.ob.k === "shape" && t.ob.p) q.p = t.ob.p;
    var fl = fol(t); if (fl.length) { q.fol = fl; if (k === "blk" && isObj(t.bk) && t.bk.cmp) q.cmp = t.bk.cmp; }      // what it may follow from a controller; a block that compares (its switch's side)
    if (k === "ctl") ["ck", "nm", "lo", "hi", "list", "at", "s", "sh", "at2", "lo2", "hi2", "nx", "ny"].forEach(function (n) { if (t.ob[n] !== undefined) q[n] = t.ob[n]; }); if (k === "ctl" && isObj(t.dv)) q.dv = copy(t.dv);      // a controller's own values (its list and its place as the page gives them now: whoever asks lays them over, PORTAL.dctl.thing)
    return q;
  }
  function things(items, boxes, o) {
    var ids = (Array.isArray(items) ? items : []).filter(function (t) { return isObj(t) && typeof t.id === "string"; }).map(function (t) { return t.id; }), oo = Object.assign({}, o || {}, { ids: ids, ctls: ctls(items) });
    return (Array.isArray(items) ? items : []).map(function (t) { return isObj(t) && !t.hide && isObj(boxes) ? thing(t, boxes[t.id], oo) : null; }).filter(Boolean);
  }

  // ---- tiles that follow a controller by themselves (plan step CT1c; the owner's observation 274: one core). Nothing is decided
  // here: the followers and the controllers as they stand are handed to the motion engine's own `state`, and a chart's description
  // is worn by its own `wear` (its month is its month filter, its lit member its "Lit", how many its "Largest only": for the moment)
  function ctls(items) { return (Array.isArray(items) ? items : []).filter(function (t) { return isObj(t) && typeof t.id === "string" && kind(t) === "ctl"; }).map(function (t) { return t.id; }); }
  function followers(items) {
    var cs = ctls(items); if (!cs.length) return [];
    return (Array.isArray(items) ? items : []).map(function (t) {
      if (!isObj(t) || !isObj(t.mo) || !isObj(t.mo.by) || t.mo.by.d !== "ctl" || typeof t.id !== "string") return null;
      var c = clean(t, { ctls: cs }); return c.mo && c.mo.by.d === "ctl" ? { id: t.id, k: kind(t), mo: c.mo } : null;
    }).filter(Boolean);
  }
  function follow(fols, things, lists) {
    var M = PORTAL.motion; if (!M || !Array.isArray(fols) || !fols.length) return {};
    var cs = (Array.isArray(things) ? things : []).filter(function (q) { return isObj(q) && q.k === "ctl" && typeof q.id === "string"; });
    return M.state(cs.concat(fols), null, { lists: lists || {} }).things;
  }
  function worn(def, st, L) {
    var M = PORTAL.motion; if (!M || !isObj(def) || !isObj(st)) return def;
    var ls = {}; ls.t = L || {}; var r = M.wear({ k: "chart", id: "t", kpi: def }, st, { lists: ls });
    return r && isObj(r.kpi) ? r.kpi : def;
  }

  // ---- the connectors
  function side(v) { return v === 0 || v === 1 || v === 2 || v === 3; }
  // a connector's look is a line's: its kind ("elbow", "curve", "line"), its ends and its look, cleaned by the canvas's own cleaner
  function lineOf(j) {
    var Cv = C(), p = isObj(j) && typeof j.p === "string" ? j.p : "elbow";
    var t = Cv && typeof Cv.obj === "function" ? Cv.obj({ k: "shape", p: p, x: 0, y: 0, w: 1, h: 1, a1: j && j.a1, a2: j && ("a2" in j || j.p) ? j.a2 : "tri", f: isObj(j && j.f) ? j.f : undefined }, "slide") : null;
    if (!t || t.k !== "shape" || !Cv.LINES || Cv.LINES.indexOf(t.p) < 0) return { p: "elbow", a2: "tri" };
    var o = { p: t.p === "arrow" ? "line" : t.p }; if (t.a1) o.a1 = t.a1; if (t.a2) o.a2 = t.a2; if (isObj(t.f) && Object.keys(t.f).length) o.f = t.f;
    return o;
  }
  function joinOne(j, ids) {
    if (!isObj(j) || !tid(j.a) || !tid(j.b) || j.a === j.b || ids.indexOf(j.a) < 0 || ids.indexOf(j.b) < 0) return null;
    var x = { id: typeof j.id === "string" && JID.test(j.id) ? j.id : "", a: j.a, b: j.b }, L = lineOf(j);
    if (side(j.sa)) x.sa = j.sa; if (side(j.sb)) x.sb = j.sb;
    x.p = L.p; if (L.a1) x.a1 = L.a1; if (L.a2) x.a2 = L.a2; if (L.f) x.f = L.f;
    return x;
  }
  function joins(arr) {
    var ids = (arr && Array.isArray(arr.items) ? arr.items : []).filter(function (t) { return isObj(t) && tid(t.id); }).map(function (t) { return t.id; }), out = [], used = {}, pair = {};
    (arr && Array.isArray(arr.joins) ? arr.joins : []).forEach(function (j) {
      var x = out.length < LIM.joins ? joinOne(j, ids) : null; if (!x) return;
      var pk = x.a < x.b ? x.a + "|" + x.b : x.b + "|" + x.a; if (pair[pk]) return; pair[pk] = 1;
      if (x.id && used[x.id]) x.id = ""; if (x.id) used[x.id] = 1; out.push(x);
    });
    out.forEach(function (x) { if (x.id) return; for (var i = 1; i <= 99; i++) if (!used["j" + i]) { x.id = "j" + i; used[x.id] = 1; return; } });
    return out;
  }
  function withJoins(arr, list) { var o = {}; Object.keys(arr || {}).forEach(function (k) { if (k !== "joins") o[k] = arr[k]; }); if (list.length) o.joins = list; return o; }
  function joinAdd(arr, a, b, vals) {
    var was = joins(arr), next = joins(withJoins(arr, was.concat([Object.assign({}, isObj(vals) ? vals : {}, { id: "", a: a, b: b })])));
    return next.length > was.length ? withJoins(arr, next) : arr;
  }
  function joinPut(arr, id, vals) {
    var was = joins(arr), hit = false, next = was.map(function (j) { if (j.id !== id) return j; hit = true; var x = copy(j); ["sa", "sb", "f", "p", "a1", "a2"].forEach(function (k) { if (!isObj(vals) || !(k in vals)) return; if (vals[k] == null) delete x[k]; else x[k] = vals[k]; }); return x; });
    return hit ? withJoins(arr, joins(withJoins(arr, next))) : arr;
  }
  function joinRemove(arr, id) { var was = joins(arr), next = was.filter(function (j) { return j.id !== id; }); return next.length < was.length ? withJoins(arr, next) : arr; }
  // what names a tile that is gone is dropped: a connector, a recipe's and a click's things
  function held(arr) {
    if (!isObj(arr) || !Array.isArray(arr.items)) return arr;
    var ids = arr.items.filter(function (t) { return isObj(t) && tid(t.id); }).map(function (t) { return t.id; });
    var items = arr.items.map(function (t) {
      if (!isObj(t) || (!t.mo && !t.rc && !t.on)) return t;
      var c = clean(t, { ids: ids, ctls: ctls(arr.items) }), x = {}; Object.keys(t).forEach(function (k) { if (k !== "mo" && k !== "rc" && k !== "on") x[k] = t[k]; });
      if (c.mo) x.mo = c.mo; if (c.rc) x.rc = c.rc; if (c.on) x.on = c.on; return x;
    });
    return withJoins(Object.assign({}, arr, { items: items }), joins(arr));
  }

  // the sides two tiles face one another by: beside one another, across; one above the other, down; else by the longer way
  function sides(A, B, o) {
    if (o && o.narrow) { var left = !(o.edge > (A.x + A.w / 2)); return left ? [1, 1] : [3, 3]; }
    var gx = B.x >= A.x + A.w ? B.x - (A.x + A.w) : A.x >= B.x + B.w ? A.x - (B.x + B.w) : -1, gy = B.y >= A.y + A.h ? B.y - (A.y + A.h) : A.y >= B.y + B.h ? A.y - (B.y + B.h) : -1;
    var across = gx >= 0 && (gy < 0 || gx >= gy);
    if (across) return B.x >= A.x ? [3, 1] : [1, 3];
    if (gy >= 0) return B.y >= A.y ? [2, 0] : [0, 2];
    var dx = (B.x + B.w / 2) - (A.x + A.w / 2), dy = (B.y + B.h / 2) - (A.y + A.h / 2);      // they overlap: by the longer way between their middles
    return Math.abs(dx) >= Math.abs(dy) ? (dx >= 0 ? [3, 1] : [1, 3]) : (dy >= 0 ? [2, 0] : [0, 2]);
  }
  function dot(box, d) { var m = [[0.5, 0], [0, 0.5], [0.5, 1], [1, 0.5]][d]; return { x: box.x + box.w * m[0], y: box.y + box.h * m[1], out: OUT[d], box: { x: box.x, y: box.y, w: box.w, h: box.h } }; }
  function svg(pts) { return pts.map(function (p, i) { return (i ? "L" : "M") + r2(p.x) + " " + r2(p.y); }).join(""); }
  function tidOf(id) { var n = parseInt(String(id).slice(1), 10) || 0; return "oj" + ("00000" + n).slice(-6); }      // the line's name on the canvas
  function path(j, boxes, o) {
    o = o || {}; var A = isObj(boxes) && isObj(j) ? boxes[j.a] : null, B = isObj(boxes) && isObj(j) ? boxes[j.b] : null, J = C() && C().join;
    if (!isObj(A) || !isObj(B) || !(A.w > 0) || !(B.w > 0) || typeof J !== "function") return null;
    var auto = sides(A, B, o), sa = !o.narrow && side(j.sa) ? j.sa : auto[0], sb = !o.narrow && side(j.sb) ? j.sb : auto[1], from = dot(A, sa), to = dot(B, sb), m = o.margin > 0 ? o.margin : 12, L = lineOf(j);
    var bent = (C().BENDS || ["elbow", "curve"]).indexOf(L.p) >= 0;
    var others = o.narrow ? [] : Object.keys(boxes).filter(function (id) { return id !== j.a && id !== j.b && isObj(boxes[id]); }).map(function (id) { return boxes[id]; });
    var line = J({ op: "lay", from: from, to: to, bends: bent, margin: m, avoid: others, step: 0.5 }); if (!line) return null;
    var shape = Object.assign({}, line, { bends: bent ? L.p : "" }), pp = J({ op: "path", line: shape }), pts = pp && Array.isArray(pp.pts) && pp.pts.length > 1 ? pp.pts : [{ x: from.x, y: from.y }, { x: to.x, y: to.y }];
    var n = pts.length, p1 = pts[n - 1], p0 = pts[n - 2];
    // the line as a thing of the canvas (inches): whoever draws it asks the canvas's own drawing of a line
    var thing = { id: tidOf(j.id), k: "shape", p: L.p, x: r2(line.x / PX), y: r2(line.y / PX), w: r2(line.w / PX), h: r2(line.h / PX) };
    if (line.fh) thing.fh = 1; if (line.fv) thing.fv = 1; if (line.way) thing.way = line.way; if (Array.isArray(line.bend)) thing.bend = line.bend.map(function (v) { return r2(v / PX); });
    if (L.a1) thing.a1 = L.a1; if (L.a2) thing.a2 = L.a2; if (L.f) thing.f = copy(L.f);
    return { pts: pts, d: svg(pts), head: { x: r2(p1.x), y: r2(p1.y), a: r2(Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180 / Math.PI) }, sa: sa, sb: sb, thing: thing };
  }

  // ---- a dashboard's looks (plan step OL-3b; the owner's observations 97, 145, 274 and 288, use 5 "Looks for audiences"). The rules
  // are the looks' own (PORTAL.looks), asked with the tiles as things: a tile says its place and size in the grid's units (where the
  // dashboard is laid freely), hidden, and what the thing it holds takes (opacity, colour, text size). Kept beside the connectors
  // (`mv.looks`) as a slide keeps them: the first look is the arrangement as it is kept, every later look what differs from it
  var OWN = { text: 1, shape: 1, icon: 1, pic: 1 };
  function lookThing(t) {
    if (!isObj(t) || !tid(t.id)) return null;
    var ob = isObj(t.ob) && OWN[t.ob.k] ? t.ob : null, q = { id: t.id, k: ob ? ob.k : "chart", tile: ob ? 2 : 1 }, a = PORTAL.places ? PORTAL.places.clean(t.at) : null;
    if (a) { q.x = a[0]; q.y = a[1]; q.w = a[2]; q.h = a[3]; }
    if (t.hide) q.hide = 1;
    if (ob && isObj(ob.f)) q.f = copy(ob.f);
    return q;
  }
  function lookThings(items) { return (Array.isArray(items) ? items : []).map(lookThing).filter(Boolean); }
  // the things written back on their tiles: a new list, what came in is not changed
  function lookItems(items, things) {
    var by = {}; (Array.isArray(things) ? things : []).forEach(function (q) { if (isObj(q)) by[q.id] = q; });
    return (Array.isArray(items) ? items : []).map(function (t) {
      var q = isObj(t) ? by[t.id] : null; if (!q) return t;
      var x = copy(t), a = typeof q.x === "number" && PORTAL.places ? PORTAL.places.clean([q.x, q.y, q.w, q.h]) : null;
      if (a && x.at) x.at = a;
      if (q.hide) x.hide = 1; else delete x.hide;
      if (q.tile === 2 && isObj(x.ob)) { if (isObj(q.f) && Object.keys(q.f).length) x.ob.f = copy(q.f); else delete x.ob.f; }
      return x;
    });
  }
  function looksClean(looks, items) { var L = PORTAL.looks; return L && isObj(looks) ? L.clean(looks, lookThings(items)) : null; }
  // as it is kept: the first look in hand, cleaned -> { items, looks (null: fewer than two) }
  function looksNorm(items, looks) {
    var L = PORTAL.looks; if (!L || !isObj(looks) || L.ids(looks).length < 2) return { items: items, looks: null };
    var r = L.norm(lookThings(items), looks); return { items: lookItems(items, r.objs), looks: r.looks || null };
  }

  // what an arrangement keeps beside its tiles, steps and tabs: { joins, looks } cleaned against the tiles there are, or null.
  // `stood`: how a tab's tiles stood when one was hidden, a hidden tile each, so that the eye pressed again puts them back (step WK-A;
  // made and made safe by the places' own rule, PORTAL.places.stood and kept)
  // `o.hand`: the looks as the page holds them now (one of them may be in hand, `on`): they were made by the looks' own rules
  function more(raw, items, o) {
    var js = joins({ items: items, joins: isObj(raw) ? raw.joins : null }), out = {}, L = PORTAL.looks;
    if (js.length) out.joins = js;
    var lk = isObj(raw) && isObj(raw.looks) && L ? (o && o.hand && L.ids(raw.looks).length > 1 ? raw.looks : looksClean(raw.looks, items)) : null;
    if (lk) out.looks = lk;
    if (isObj(raw) && raw.free) out.free = 1;
    var sd = isObj(raw) && raw.stood && PORTAL.places && PORTAL.places.kept ? PORTAL.places.kept(raw.stood, items) : null;
    if (sd) out.stood = sd;
    return Object.keys(out).length ? out : null;
  }

  return { PX: PX, LIM: LIM, TID: TID, kind: kind, thing: thing, things: things, clean: clean, fol: fol, ctls: ctls, followers: followers, follow: follow, worn: worn, held: held, joins: joins, joinAdd: joinAdd, joinPut: joinPut, joinRemove: joinRemove, lineOf: lineOf, more: more, sides: sides, path: path, lookThing: lookThing, lookThings: lookThings, lookItems: lookItems, looksClean: looksClean, looksNorm: looksNorm };
})();
