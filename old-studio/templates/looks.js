// Looks (PORTAL.looks; plan step L3 of docs/plan-editor.md, section 17; the owner's observations 97 and 145): the pure rules. Values in,
// values out; no page, no screen, no element, no clock and no browser call: the same values always give the same answer. It stands on
// the motion engine (templates/motion.js, PORTAL.motion), whose easing (`ease`) and colour rule (`mix`) it asks and never copies. The
// canvas's cleaner (`canvas/slides.js`, a slide's own), the live drawing (`canvas/moving.js`, PORTAL.canvas.mover), the editing screen's
// Looks card (`editor/looks.js`) and the presentation file (`present/export.js`) ask them; tools/check-looks.mjs checks them, run by
// tests/test_looks.py. It stands outside the app's marks, so a downloaded file plays what the app plays.
//
// The owner (observation 97, the brainstorm's way in C): "states and morph: the user designs two or more looks of the same things and
// the app moves between them"; kept simple: "Looks stand beside Steps on the slide"; (observation 145, chosen "A step can show a look"):
// "Looks stand beside Steps; each step may pick a look, so walking the steps moves between looks; a click or a controller can also move
// between looks without steps."
//
// A slide's looks, kept on the slide beside its things as `looks` (values, never code):
//   { ease?: "spring" | "steady" (none said: "soft", L1's three), s?: seconds a move takes (none said: 0.8),
//     list: [{ id: "k1".., nm: its name, at?: { <thing id>: { x?, y?, w?, h?, rot?, op?, c?, pt?, hide?, fh?, fv? } } }] }   two to eight
// The slide's own arrangement is the first look: its things as they are kept. Every later look keeps, a thing, only what differs from
// the first (`at`): its place and size (inches), its turn (degrees), its opacity (per cent), its colour (a shape's fill, the colour of
// words or of an icon: one of the theme's by its name or a #RRGGBB), its text size (points), hidden (the thing is not in that look:
// it fades in or out on the way), flipped. A thing changed in the first look changes in every look that says nothing else of it.
// The editing screen alone holds a look "in hand" (`on`): the things then stand as that look has them and the first look's values wait
// in the first entry's `at`; what is kept never says `on` (`norm`).
// Who names a look: a step of the strip (`lk` on the step: "This step shows"), a recipe's Then "Goes to look" (`lk` on the recipe,
// PORTAL.recipes) and a controller that drives the looks (`lk: 1` on the controller, PORTAL.motion.ctl: its list is the looks' names).
//
//   LIM, PROPS, KINDS      limits; the values a look may keep, in their order; which a kind of thing takes
//   can(q)                 the values a thing takes in a look ([]: none: a theme's part, the step strip); a dashboard's tile
//                          (`q.tile`): its place and size in the grid's units where it has a place, hidden, and what its own thing takes
//   vals(q), put(q, v)     a thing's own values as a look keeps them; the thing with a look's values laid on it (plain values)
//   clean(looks, objs)     a slide's looks cleaned against its things (null: fewer than two)
//   held(objs, looks)      the things with what names a look that is gone dropped (a step's, a recipe's), a controller of the looks
//                          stepping through their names
//   ids(looks), first(looks), name(looks, id), has(looks, id), inHand(looks)
//   stand(objs, looks, id) -> { <thing id>: values }: every thing's values in that look
//   worn(objs, looks, id)  the things as they stand in that look
//   turn(objs, looks, id)  -> { objs, looks }: that look in hand (the editing screen);  norm(objs, looks) -> as it is kept
//   add(objs, looks, nm, n1), remove(objs, looks, id), move(objs, looks, id, to), rename(looks, id, nm), set(looks, { ease, s })
//                          -> { objs, looks, id? }: the current arrangement duplicated as a new look (taken in hand), a look removed,
//                          put elsewhere, named; how they move
//   mix(a, b, e, o)        one thing's values between two (e: the eased progress; a thing in one only fades in or out where it stands)
//   between(objs, looks, a, b, k, o) -> { id: values }: every thing's values at the progress k (0 to 1) from look a to look b, eased
//                          by the looks' easing (o.ease says another; o.palette resolves a theme's colour)
//   at(objs, looks, pos, o) -> the same at a place along the looks in their order (0: the first, 1: the second…): a scrub by hand, even
//   goes(looks, ev)        THE ONE RULE of where a slide goes: ev { step: the look its step shows, or none } | { click: a look } |
//                          { ctl: { i } (a value of its list) | { k } (its place, 0 to 1) } -> { to: id } | { pos } | null
//   stepLook(steps, looks, at) the look a step shows: its own, else the one the nearest step before it shows, else the first
//   frames(looks, steps, each) -> [{ look, step? }]: a presentation file's slides: one a look, or one a step in the look it shows
//   twin(objs, looks, o)   a file that plays nothing: { objs (the first look, or the look o.step shows), said }
//   line(looks)            in a few words: "3 looks · Soft"
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var LIM = { n: 8, nm: 40, s: [0.2, 6], x: [-30, 60], y: [-30, 60], w: [0.05, 60], h: [0.05, 60], rot: [0, 359.9], op: [0, 100], pt: [3, 96] }, S0 = 0.8;
  var PROPS = ["x", "y", "w", "h", "rot", "op", "c", "pt", "hide", "fh", "fv"];
  var KINDS = { shape: ["x", "y", "w", "h", "rot", "op", "c", "hide", "fh", "fv"], text: ["x", "y", "w", "h", "rot", "op", "c", "pt", "hide"], pic: ["x", "y", "w", "h", "rot", "op", "hide", "fh", "fv"],
    icon: ["x", "y", "w", "h", "rot", "op", "c", "hide"], table: ["x", "y", "op", "hide"], chart: ["x", "y", "op", "hide"], blk: ["x", "y", "op", "hide"], ctl: ["x", "y", "hide"] };
  var TOKENS = ["brand", "strong", "ink", "deep", "dark", "grey", "white", "panel"], HEX = /^#[0-9A-Fa-f]{6}$/, ID = /^o[a-z0-9]{7}$/, LID = /^k[1-9]$/, FLAG = { hide: 1, fh: 1, fv: 1 };
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function num(v, L) { return typeof v === "number" && isFinite(v) ? Math.max(L[0], Math.min(L[1], v)) : undefined; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function c01(k) { k = +k; return k > 0 ? (k < 1 ? k : 1) : 0; }
  function copy(v) { return JSON.parse(JSON.stringify(v)); }
  function words(t, n) { return typeof t === "string" ? t.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function colour(c) { return typeof c === "string" && (TOKENS.indexOf(c) >= 0 || HEX.test(c)) ? (HEX.test(c) ? c.toUpperCase() : c) : ""; }
  function hex(c, pal) { if (HEX.test(c || "")) return c.toUpperCase(); var h = pal && typeof pal[c] === "string" ? pal[c] : ""; return HEX.test(h) ? h.toUpperCase() : ""; }
  function M() { return P.motion; }
  // a dashboard's tile asked as a thing (plan step OL-3b; the owner's observations 249 and 274: one code for both surfaces): `tile` on
  // the thing says so (1: a tile; 2: a tile that holds a thing of its own, a text, a shape, an icon, a picture). What differs is only
  // where it stands: a tile's place and size are the grid's units (x: its column, y: its row, w: columns wide, h: rows high), kept
  // only where the dashboard is laid freely (a tile in rows has no place: its look keeps what else it may); a tile never turns or flips
  var TILE = { text: ["op", "c", "pt", "hide"], shape: ["op", "c", "hide"], icon: ["op", "c", "hide"], pic: ["op", "hide"] }, GRID = { x: [1, 12], y: [1, 400], w: [2, 12], h: [1, 40] };

  // ---- a thing's own values, as a look keeps them
  function can(q) {
    if (isObj(q) && q.tile && typeof q.id === "string") return (typeof q.x === "number" ? ["x", "y", "w", "h"] : []).concat(q.tile === 2 && TILE[q.k] ? TILE[q.k] : ["op", "hide"]);
    return isObj(q) && typeof q.id === "string" && q.of !== "theme" && !q.sp && !q.ph && KINDS[q.k] ? KINDS[q.k] : [];
  }
  function vals(q) {
    var ps = can(q), f = q && q.f || {}, v = {};
    ps.forEach(function (p) {
      if (p === "x" || p === "y" || p === "w" || p === "h") v[p] = +q[p] || 0;
      else if (p === "rot") v.rot = +q.rot || 0;
      else if (p === "op") v.op = f.op != null ? +f.op : 100;
      else if (p === "c") { var c = colour(q.k === "shape" ? f.fill : f.c); if (c) v.c = c; }
      else if (p === "pt") { if (typeof f.pt === "number") v.pt = f.pt; }
      else v[p] = q[p] ? 1 : 0;
    });
    return v;
  }
  function put(q, v) {
    if (!isObj(q) || !isObj(v)) return q;
    var ps = can(q), r = copy(q), f;
    ps.forEach(function (p) {
      if (v[p] === undefined) return;
      if (p === "x" || p === "y" || p === "w" || p === "h") r[p] = r2(v[p]);
      else if (p === "rot") { var rt = ((v.rot % 360) + 360) % 360; rt = Math.round(rt * 10) / 10; if (rt && rt < 360) r.rot = rt; else delete r.rot; }
      else if (p === "op") { f = r.f = r.f || {}; var op = Math.round(Math.max(0, Math.min(100, v.op))); if (op >= 100 && (q.f || {}).op == null) delete f.op; else f.op = op; }
      else if (p === "c") { if (!v.c) return; f = r.f = r.f || {}; if (q.k === "shape") f.fill = v.c; else f.c = v.c; }
      else if (p === "pt") { f = r.f = r.f || {}; f.pt = Math.round(v.pt * 10) / 10; }
      else if (v[p]) r[p] = 1; else delete r[p];
    });
    if (r.f && !Object.keys(r.f).length && !q.f) delete r.f;
    return r;
  }
  function one(p, x, q) {                                            // one value of a look, cleaned (undefined: none)
    if (FLAG[p]) return x === 1 || x === true ? 1 : x === 0 || x === false ? 0 : undefined;
    if (p === "c") return colour(x) || undefined;
    var v = num(x, q && q.tile && GRID[p] ? GRID[p] : LIM[p]); return v === undefined ? undefined : p === "rot" || p === "op" || p === "pt" ? Math.round(v * 10) / 10 : r2(v);
  }
  function same(p, a, b) { return a === b || (typeof a === "number" && typeof b === "number" && Math.abs(a - b) < 0.005); }
  function diff(v, base) { var d = {}; Object.keys(v).forEach(function (p) { if (v[p] !== undefined && !same(p, v[p], base[p])) d[p] = v[p]; }); return d; }
  function over(base, d) { var v = {}; Object.keys(base).forEach(function (p) { v[p] = base[p]; }); if (isObj(d)) Object.keys(d).forEach(function (p) { if (d[p] !== undefined) v[p] = d[p]; }); return v; }
  function seen(q, d) { var ps = can(q), o = {}; if (!isObj(d)) return o; ps.forEach(function (p) { var x = one(p, d[p], q); if (x !== undefined) o[p] = x; }); return o; }

  // ---- the looks
  function listOf(looks) { return isObj(looks) && Array.isArray(looks.list) ? looks.list.filter(isObj) : []; }
  function ids(looks) { return listOf(looks).map(function (l) { return l.id; }); }
  function first(looks) { var l = listOf(looks)[0]; return l ? l.id : ""; }
  function has(looks, id) { return typeof id === "string" && ids(looks).indexOf(id) >= 0; }
  function name(looks, id) { var l = listOf(looks).filter(function (x) { return x.id === id; })[0]; return l ? l.nm || "" : ""; }
  function inHand(looks) { return isObj(looks) && has(looks, looks.on) ? looks.on : first(looks); }
  function things(objs) { return (Array.isArray(objs) ? objs : []).filter(function (q) { return can(q).length > 0; }); }
  // every look whole: { ids, nms, maps: [{ thing id: values }], on: the place of the look the things stand in }
  function full(objs, looks) {
    var L = listOf(looks), on = Math.max(0, ids(looks).indexOf(inHand(looks))), ts = things(objs), maps = L.map(function () { return {}; });
    ts.forEach(function (q) {
      var own = vals(q), base = on === 0 ? own : over(own, seen(q, (L[0].at || {})[q.id]));
      L.forEach(function (l, i) { maps[i][q.id] = i === on ? own : i === 0 ? base : over(base, seen(q, (l.at || {})[q.id])); });
    });
    return { ids: L.map(function (l) { return l.id; }), nms: L.map(function (l) { return l.nm || ""; }), maps: maps, on: on };
  }
  // the same written back: the things as the look at `on` has them, the first look's values waiting where it is not the one in hand
  function pack(objs, F, looks, on) {
    var out = (Array.isArray(objs) ? objs : []).map(function (q) { return can(q).length && F.maps[on] && F.maps[on][q.id] ? put(q, F.maps[on][q.id]) : q; });
    if (F.ids.length < 2) return { objs: F.ids.length ? (Array.isArray(objs) ? objs : []).map(function (q) { return can(q).length && F.maps[0][q.id] ? put(q, F.maps[0][q.id]) : q; }) : out, looks: null };
    var lk = {}; if (isObj(looks) && (looks.ease === "spring" || looks.ease === "steady")) lk.ease = looks.ease;
    var s = isObj(looks) ? num(looks.s, LIM.s) : undefined; if (s !== undefined && r2(s) !== S0) lk.s = r2(s);
    if (on > 0) lk.on = F.ids[on];
    lk.list = F.ids.map(function (id, i) {
      var l = { id: id, nm: F.nms[i] || "Look " + (i + 1) }, at = {};
      if (i === on) return l;
      Object.keys(F.maps[i]).forEach(function (t) { var d = i === 0 ? F.maps[0][t] : diff(F.maps[i][t], F.maps[0][t]); if (Object.keys(d).length) at[t] = d; });
      if (Object.keys(at).length) l.at = at;
      return l;
    });
    return { objs: out, looks: lk };
  }
  function clean(looks, objs) {
    if (!isObj(looks) || !Array.isArray(looks.list)) return null;
    var used = {}, L = [], by = {};
    things(objs).forEach(function (q) { by[q.id] = q; });
    looks.list.forEach(function (l) {
      if (!isObj(l) || L.length >= LIM.n) return;
      var x = { id: typeof l.id === "string" && LID.test(l.id) && !used[l.id] ? l.id : "", nm: words(l.nm, LIM.nm) }, at = {};
      if (x.id) used[x.id] = 1;
      if (L.length && isObj(l.at)) Object.keys(l.at).forEach(function (t) { if (!by[t] || !(ID.test(t) || by[t].tile)) return; var d = diff(seen(by[t], l.at[t]), vals(by[t])); if (Object.keys(d).length) at[t] = d; });
      if (Object.keys(at).length) x.at = at;
      L.push(x);
    });
    if (L.length < 2) return null;
    L.forEach(function (x, i) { if (!x.id) for (var n = 1; n <= 9; n++) if (!used["k" + n]) { x.id = "k" + n; used[x.id] = 1; break; } if (!x.nm) x.nm = "Look " + (i + 1); });
    var out = {}; if (looks.ease === "spring" || looks.ease === "steady") out.ease = looks.ease;
    var s = num(looks.s, LIM.s); if (s !== undefined && r2(s) !== S0) out.s = r2(s);
    out.list = L; return out;
  }
  function held(objs, looks) {
    var L = ids(looks), nms = listOf(looks).map(function (l) { return l.nm || ""; });
    (Array.isArray(objs) ? objs : []).forEach(function (q) {
      if (!isObj(q)) return;
      if (q.k === "steps" && Array.isArray(q.steps)) q.steps.forEach(function (s) { if (isObj(s) && s.lk !== undefined && L.indexOf(s.lk) < 0) delete s.lk; });
      if (Array.isArray(q.rc)) { q.rc = q.rc.filter(function (r) { return !isObj(r) || r.t !== "look" || L.indexOf(r.lk) >= 0; }); if (!q.rc.length) delete q.rc; }
      if (q.k === "ctl" && q.lk) {
        if (L.length < 2) delete q.lk;
        else { delete q.src; delete q.lo; delete q.hi; q.list = nms.map(function (w, i) { return w.slice(0, 24) || "Look " + (i + 1); }); q.at = Math.max(0, Math.min(L.length - 1, Math.round(+q.at || 0))); }
      }
    });
    return objs;
  }
  function stand(objs, looks, id) { var F = full(objs, looks), i = F.ids.indexOf(id); return i < 0 ? {} : F.maps[i]; }
  function worn(objs, looks, id) {
    var list = Array.isArray(objs) ? objs : []; if (!has(looks, id) || id === inHand(looks)) return list;
    var m = stand(list, looks, id); return list.map(function (q) { return m[q.id] ? put(q, m[q.id]) : q; });
  }
  function turn(objs, looks, id) {
    if (!has(looks, id)) return { objs: objs, looks: looks || null };
    var F = full(objs, looks); return pack(objs, F, looks, F.ids.indexOf(id));
  }
  function norm(objs, looks) {
    if (listOf(looks).length < 2) return { objs: objs, looks: null };
    var r = turn(objs, looks, first(looks)); r.looks = clean(r.looks, r.objs); return r;
  }
  function freeId(F) { for (var n = 1; n <= 9; n++) if (F.ids.indexOf("k" + n) < 0) return "k" + n; return ""; }
  // "+ Look": the arrangement as it stands, duplicated as a new look after the one in hand, and taken in hand. A slide with no looks
  // yet gets its two first: the arrangement as it is (`n1`: its name) and its duplicate
  function add(objs, looks, nm, n1) {
    var F = listOf(looks).length >= 2 ? full(objs, looks) : { ids: ["k1"], nms: [words(n1, LIM.nm) || "Look 1"], maps: [stand0(objs)], on: 0 };
    if (F.ids.length >= LIM.n) return { objs: objs, looks: looks, id: "" };
    var id = freeId(F), at = F.on + 1;
    F.ids.splice(at, 0, id); F.nms.splice(at, 0, words(nm, LIM.nm) || "Look " + (F.ids.length)); F.maps.splice(at, 0, copy(F.maps[F.on]));
    var r = pack(objs, F, looks, at); r.id = id; return r;
  }
  function stand0(objs) { var m = {}; things(objs).forEach(function (q) { m[q.id] = vals(q); }); return m; }
  function remove(objs, looks, id) {
    var F = full(objs, looks), i = F.ids.indexOf(id); if (i < 0) return { objs: objs, looks: looks || null };
    F.ids.splice(i, 1); F.nms.splice(i, 1); F.maps.splice(i, 1);
    var on = F.on === i ? Math.min(i, F.ids.length - 1) : F.on > i ? F.on - 1 : F.on;
    return pack(objs, F, looks, Math.max(0, on));
  }
  function move(objs, looks, id, to) {
    var F = full(objs, looks), i = F.ids.indexOf(id); to = Math.max(0, Math.min(F.ids.length - 1, Math.round(+to || 0)));
    if (i < 0 || i === to) return { objs: objs, looks: looks || null };
    var onId = F.ids[F.on]; ["ids", "nms", "maps"].forEach(function (k) { var x = F[k].splice(i, 1)[0]; F[k].splice(to, 0, x); });
    return pack(objs, F, looks, F.ids.indexOf(onId));
  }
  function rename(looks, id, nm) { var r = copy(looks || null); listOf(r).forEach(function (l) { if (l.id === id) { var w = words(nm, LIM.nm); if (w) l.nm = w; } }); return r; }
  function set(looks, o) {
    var r = copy(looks || null); if (!isObj(r) || !isObj(o)) return r;
    if (o.ease !== undefined) { if (o.ease === "spring" || o.ease === "steady") r.ease = o.ease; else delete r.ease; }
    if (o.s !== undefined) { var s = num(+o.s, LIM.s); if (s === undefined || r2(s) === S0) delete r.s; else r.s = r2(s); }
    return r;
  }

  // ---- the in-between
  function mix(a, b, e, o) {
    if (!a) return b || {}; if (!b) return a;
    var MO = M(), pal = o && o.palette, k = c01(e), ha = !!a.hide, hb = !!b.hide, v = {};
    if (ha && hb) return over(a, { hide: 1 });
    if (ha !== hb) {                                                  // in one look only: it fades in or out where it stands
      var st = ha ? b : a, show = ha ? k : 1 - k; v = over(st, { hide: show <= 0.001 ? 1 : 0 });
      if (st.op !== undefined) v.op = Math.round(st.op * show * 10) / 10;
      return v;
    }
    Object.keys(a).forEach(function (p) {
      var x = a[p], y = b[p];
      if (y === undefined || x === undefined) { v[p] = x; return; }
      if (FLAG[p]) { v[p] = k < 0.5 ? x : y; return; }
      if (p === "c") { if (x === y) { v.c = x; return; } var c = MO ? MO.mix(hex(x, pal), hex(y, pal), k) : ""; v.c = c || (k < 0.5 ? x : y); return; }
      if (p === "rot") { var d = ((y - x + 540) % 360) - 180; v.rot = Math.round((x + d * e) * 10) / 10; return; }      // the short way round
      var n = x + (y - x) * (p === "op" ? k : e);
      v[p] = p === "w" || p === "h" ? Math.max(LIM.w[0], Math.round(n * 1000) / 1000) : p === "pt" ? Math.max(LIM.pt[0], Math.round(n * 10) / 10) : p === "op" ? Math.round(n * 10) / 10 : Math.round(n * 1000) / 1000;
    });
    return v;
  }
  function mixAll(A, B, e, o) { var out = {}; Object.keys(A).forEach(function (id) { out[id] = mix(A[id], B[id], e, o); }); return out; }
  function between(objs, looks, a, b, k, o) {
    o = o || {}; var F = full(objs, looks), i = F.ids.indexOf(a), j = F.ids.indexOf(b), MO = M();
    if (i < 0 && j < 0) return {}; if (i < 0) i = j; if (j < 0) j = i;
    k = c01(k); if (k <= 0) return F.maps[i]; if (k >= 1) return F.maps[j];                  // at its ends, the looks themselves
    return mixAll(F.maps[i], F.maps[j], MO ? MO.ease(o.ease || (looks && looks.ease), k) : k, o);
  }
  function at(objs, looks, pos, o) {
    var F = full(objs, looks), n = F.ids.length; if (!n) return {};
    pos = Math.max(0, Math.min(n - 1, +pos || 0)); var i = Math.min(n - 1, Math.floor(pos)), j = Math.min(n - 1, i + 1);
    return pos === i ? F.maps[i] : mixAll(F.maps[i], F.maps[j], pos - i, o);
  }

  // ---- where a slide goes: a step's look, a click's look and a controller's look, by one rule
  function goes(looks, ev) {
    var L = ids(looks); if (L.length < 2 || !isObj(ev)) return null;
    if ("step" in ev) return { to: L.indexOf(ev.step) >= 0 ? ev.step : L[0] };
    if ("click" in ev) return L.indexOf(ev.click) >= 0 ? { to: ev.click } : null;
    if (isObj(ev.ctl)) {
      if (typeof ev.ctl.k === "number") return { pos: c01(ev.ctl.k) * (L.length - 1) };
      if (typeof ev.ctl.i === "number") return { to: L[Math.max(0, Math.min(L.length - 1, Math.round(ev.ctl.i)))] };
    }
    return null;
  }
  function stepLook(steps, looks, at) {
    var L = ids(looks), S = (Array.isArray(steps) ? steps : []).filter(isObj), out = L[0] || "";
    if (at == null) return out;
    for (var i = 0; i < S.length; i++) { if (L.indexOf(S[i].lk) >= 0) out = S[i].lk; if (S[i].id === at) return out; }
    return L[0] || "";
  }
  function frames(looks, steps, each) {
    var L = ids(looks), S = (Array.isArray(steps) ? steps : []).filter(isObj);
    if (L.length < 2) return each && S.length ? S.map(function (s) { return { step: s.id, look: "" }; }) : [{ look: "" }];
    if (each && S.length) return S.map(function (s) { return { step: s.id, look: stepLook(S, looks, s.id) }; });
    return L.map(function (id) { return { look: id }; });
  }
  function twin(objs, looks, o) {
    var L = ids(looks); if (L.length < 2) return { objs: objs, said: [], n: 0 };
    var id = o && has(looks, o.look) ? o.look : L[0];
    return { objs: worn(objs, looks, id), said: [L.length + " looks: " + (id === L[0] ? "the first" : "“" + name(looks, id) + "”") + " is shown."], n: L.length };
  }
  function line(looks) { var n = ids(looks).length, e = looks && looks.ease; return n < 2 ? "" : n + " looks · " + (e === "spring" ? "Spring" : e === "steady" ? "Steady" : "Soft"); }

  P.looks = { LIM: LIM, S0: S0, PROPS: PROPS, KINDS: KINDS, can: can, vals: vals, put: put, clean: clean, held: held, ids: ids, first: first, name: name, has: has, inHand: inHand,
    stand: stand, worn: worn, turn: turn, norm: norm, add: add, remove: remove, move: move, rename: rename, set: set, mix: mix, between: between, at: at, goes: goes, stepLook: stepLook, frames: frames, twin: twin, line: line };
})();
