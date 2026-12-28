// Recipes: "When … then …" (PORTAL.recipes; plan step L2 of docs/plan-editor.md, section 17; the owner's observations 97 and 143): the
// pure rules. Values in, values out; no page, no screen, no element, no clock and no browser call: the same values always give the same
// answer. It stands beside the motion engine (templates/motion.js, PORTAL.motion), whose easing, colour mix, counting and controllers it
// uses and never copies. The canvas's cleaner (`canvas/objects.js`), the live drawing (`canvas/moving.js`, PORTAL.canvas.mover), the
// editing screen's When … then card (`editor/recipes.js`) and the presentation file (`deckfile.js`) ask them; tools/check-recipes.mjs
// checks them, run by tests/test_recipes.py. It stands outside the app's marks, so a downloaded file plays what the app plays.
//
// The owner (observation 97, the brainstorm's way in B): "recipes, 'When ... then ...' built from menus (On click grown into On hover, On
// drag, While playing, When a value changes)"; (observation 143, chosen "Longer lists"): When the pointer is over it, it is clicked, the
// slide comes in, the pointer moves across the slide, a value changes, it is dragged, after another recipe ends; Then it grows, glows,
// counts up, turns, travels a path, changes colour, draws itself, fades, shakes, blinks, shows or hides another thing; "Kept with the On
// click there is today."
//
// A thing's recipes, kept on it as `rc` (values, never code), six at most:
//   [{ id: "r1".., w: when, ctl?: a controller's id (w "value"), of?, after? (w "after": the thing and the recipe it follows),
//      t: then, v?: how much (grows to v per cent of its size, turns by v degrees, counts up to v, shakes or blinks v times),
//      c?: a colour (glows, changes colour: one of the theme's by its name or a #RRGGBB), pa?: the path ("line", "arc", "wave", "loop")
//      with dx, dy (inches), io?: "in" | "out" (fades), "do"?: "show" | "hide" with things: [ids] (shows or hides another thing),
//      lk?: a look of the slide ("Goes to look", step L3: the slide moves to it; PORTAL.looks),
//      s?: how long in seconds (the Whens that run in time), ease?: "spring" | "steady" (none said: "soft", L1's three) }]
// `on` (step S14c, what a click shows, hides, toggles, highlights or where it goes) stays its own value, untouched: the card offers it as
// its first line, "On click" (decision 1530); `mo` (step L1) is untouched too.
//
//   WHENS, THENS, TIMED, PATHS, LIM, DFLT     the vocabulary, in the owner's order; the Whens that run in time; the paths; limits; defaults
//   can(kind, o)          the Thens a kind of thing may take (o.figure: its words say a figure, so it counts up)
//   clean(rc, kind, o)    a thing's recipes cleaned (o.id: its own id, so a recipe never follows itself), or null
//   held(objs)            a slide's things with what names a thing or a recipe that is gone dropped, and every recipe that waits on itself
//                         in a loop refused
//   key(id, r)            a recipe's name on the slide: "<thing id>:<recipe id>"
//   state(things, drive, o) -> { things: { id: { sc, rot, dx, dy, op, c?, glow?, n?, draw? } }, keys: { key: { k, e } }, looks: [{ key, lk, s?, ease? }]
//                         (the "Goes to look" recipes that have begun, step L3), busy }
//                         what every thing shows now. drive: { ms (since the slide came in), from?: { id: ms } (a thing's own beginning: a tile first seen), ptr: { x (0 to 1), over: [ids] } | null,
//                         ctl: { id: at }, k: { key: a place on its way (the pointer coming over a thing: whoever draws glides it) },
//                         fired: { key: ms since it was clicked or its drag began }, ended: { key: ms since a recipe the pointer or a value
//                         drives reached its end }, drag: { id: { dx, dy } inches } }; o: { calm (reduced motion: what time drives stands
//                         finished, a press, the pointer and a value act at once and nothing glides), done (every recipe at its end),
//                         pin: { key: k } (a recipe held at a place), palette, lists }. A recipe that follows another starts when that one
//                         ends: by rule, from the values given, never from a clock of its own. busy: something still runs in time
//   wear(q, st)           the thing as it stands in that state, as plain values (its place, size, turn, look, words)
//   twin(objs, o)         the presentation file's twin: { objs, clicks: [{ id, t, v?, c?, io?, s?, "do"?, things? }], said, n }: a recipe on a
//                         click that the format has as its own trigger (grows, turns, changes colour, fades out, shows or hides another
//                         thing) is that trigger, its thing as it stands before the click; every other recipe stands finished; said.
//                         o.still: a file that plays nothing (the PDF report): every recipe finished, no trigger
//   PRESETS               the presets as [When, Then] pairs (step RG1: the register's library marks them)
//   presets(q, o)         the recipes a thing comes alive with in one or two clicks: [{ k, w, t, rc }]
//   first(w, t, q, o)     a recipe's first values for a When and a Then;  line(r, o) -> a recipe in a few words, its When and its Then
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var WHENS = ["over", "click", "in", "across", "value", "drag", "after"];      // (a recipe kept with the When "Its figure crosses its mark", until step CL7, is let go: it read the alert)
  var THENS = ["grow", "glow", "count", "turn", "path", "colour", "draw", "fade", "shake", "blink", "show", "look"];
  var TIMED = { click: 1, "in": 1, drag: 1, after: 1 }, PATHS = ["line", "arc", "wave", "loop"];
  var WHEN_W = { over: "The pointer is over it", click: "It is clicked", "in": "The slide comes in", across: "The pointer moves across the slide", value: "A value changes", drag: "It is dragged", after: "Another recipe ends" };
  var THEN_W = { grow: "Grows", glow: "Glows", count: "Counts up", turn: "Turns", path: "Travels a path", colour: "Changes colour", draw: "Draws itself", fade: "Fades", shake: "Shakes", blink: "Blinks", show: "Shows or hides another thing", look: "Goes to look" };
  var LIM = { n: 6, s: [0.2, 20], grow: [20, 400], turn: [-1440, 1440], count: [0, 1e12], shake: [1, 12], blink: [1, 12], d: [-30, 30], things: 40 };
  var DFLT = { s: 0.8, grow: 120, turn: 360, shake: 4, blink: 3, c: "brand", pa: "line", dx: 2, dy: 0 };
  var KINDS = { shape: 1, text: 1, pic: 1, icon: 1, table: 1, chart: 1, blk: 1 }, TINT = { shape: 1, text: 1, icon: 1 };
  var TOKENS = ["brand", "strong", "ink", "deep", "dark", "grey", "white", "panel"], HEX = /^#[0-9A-Fa-f]{6}$/, ID = /^[A-Za-z][\w-]{0,39}$/, RID = /^r[1-9]$/, LID = /^k[1-9]$/;
  var SHAKE = 0.08;                                                   // how far a shake goes, inches
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function num(v, L) { return typeof v === "number" && isFinite(v) ? Math.max(L[0], Math.min(L[1], v)) : undefined; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function c01(k) { k = +k; return k > 0 ? (k < 1 ? k : 1) : 0; }
  function colour(c) { return typeof c === "string" && (TOKENS.indexOf(c) >= 0 || HEX.test(c)) ? (HEX.test(c) ? c.toUpperCase() : c) : ""; }
  function copy(v) { return JSON.parse(JSON.stringify(v)); }
  function M() { return P.motion; }
  function figAt(q) { var m = M(); return m && m.figAt ? m.figAt(q) : -1; }

  function can(kind, o) {
    if (!KINDS[kind]) return [];
    return THENS.filter(function (t) { return t === "count" ? kind === "text" && !!(o && o.figure) : t === "colour" ? !!TINT[kind] : true; });
  }
  function key(id, r) { return id + ":" + (r && r.id); }
  // "Its figure crosses its mark" (plan step OL-3d; the owner's observation 288, use 2, "Alerts that move": "a tile that crossed a mark
  // pulses once ... still otherwise"): a When of a thing that shows figures against a mark, a chart, a table of figures, a big figure
  // (`o.mark`). It runs once, in its seconds, when whoever draws says its thing came across its mark (`drive.fired`, as a click's);
  // never again while the thing stays there. Which things stand across their mark is the page's own alert rule, never decided here

  // ---- a thing's recipes and their cleaner
  function one(r, kind, o) {
    if (!isObj(r) || WHENS.indexOf(r.w) < 0 || THENS.indexOf(r.t) < 0 || can(kind, o).indexOf(r.t) < 0) return null;
    var x = { id: RID.test(r.id) ? r.id : "", w: r.w };
    if (r.w === "value") { if (typeof r.ctl !== "string" || !ID.test(r.ctl)) return null; x.ctl = r.ctl; }
    if (r.w === "after") { if (typeof r.of !== "string" || !ID.test(r.of) || !RID.test(r.after)) return null; if (o && r.of === o.id && r.after === r.id) return null; x.of = r.of; x.after = r.after; }
    x.t = r.t; var v;
    if (r.t === "grow" || r.t === "turn" || r.t === "shake" || r.t === "blink") { v = num(r.v, LIM[r.t]); x.v = v === undefined ? DFLT[r.t] : r.t === "shake" || r.t === "blink" ? Math.round(v) : r2(v); }
    else if (r.t === "count") { v = num(r.v, LIM.count); if (v !== undefined) x.v = r2(v); }
    else if (r.t === "glow" || r.t === "colour") x.c = colour(r.c) || DFLT.c;
    else if (r.t === "path") { x.pa = PATHS.indexOf(r.pa) >= 0 ? r.pa : DFLT.pa; var dx = num(r.dx, LIM.d), dy = num(r.dy, LIM.d); x.dx = dx === undefined ? DFLT.dx : r2(dx); x.dy = dy === undefined ? DFLT.dy : r2(dy); }
    else if (r.t === "fade") x.io = r.io === "out" ? "out" : "in";
    else if (r.t === "show") {
      var th = (Array.isArray(r.things) ? r.things : []).filter(function (id, i, a) { return typeof id === "string" && ID.test(id) && a.indexOf(id) === i && !(o && id === o.id && r["do"] !== "hide"); }).slice(0, LIM.things);
      if (!th.length) return null; x["do"] = r["do"] === "hide" ? "hide" : "show"; x.things = th;
    }
    else if (r.t === "look") { if (typeof r.lk !== "string" || !LID.test(r.lk)) return null; x.lk = r.lk; }      // the slide goes to that look (step L3: PORTAL.looks keeps it while the slide has it)
    if (TIMED[r.w]) { var s = num(r.s, LIM.s); x.s = s === undefined ? DFLT.s : r2(s); }
    if (r.ease === "spring" || r.ease === "steady") x.ease = r.ease;
    return x;
  }
  function clean(rc, kind, o) {
    if (!Array.isArray(rc) || !KINDS[kind]) return null;
    var out = [], used = {};
    rc.forEach(function (r) { if (out.length >= LIM.n) return; var x = one(r, kind, o); if (!x) return; if (x.id && used[x.id]) x.id = ""; if (x.id) used[x.id] = 1; out.push(x); });
    out.forEach(function (x) { if (x.id) return; for (var i = 1; i <= 9; i++) if (!used["r" + i]) { x.id = "r" + i; used[x.id] = 1; return; } });
    out.forEach(function (x) { if (x.w === "after" && o && x.of === o.id && x.after === x.id) x.drop = 1; });
    out = out.filter(function (x) { if (x.drop) return false; return true; });
    return out.length ? out : null;
  }
  // what names a thing that is gone is dropped: a value's controller, the things a recipe shows or hides, the recipe another follows;
  // a recipe that waits on itself, through however many others, is refused (each one of the loop)
  function held(objs) {
    var list = (Array.isArray(objs) ? objs : []).filter(isObj), by = {};
    list.forEach(function (q) { if (typeof q.id === "string") by[q.id] = q; });
    function has(id) { var q = by[id]; return !!q && q.k !== "steps"; }
    list.forEach(function (q) {
      if (!Array.isArray(q.rc)) return;
      q.rc = q.rc.filter(function (r) {
        if (!isObj(r)) return false;
        if (r.w === "value" && !(by[r.ctl] && by[r.ctl].k === "ctl")) return false;
        if (r.t === "show") { r.things = (r.things || []).filter(function (id) { return id !== q.id || r["do"] === "hide" ? has(id) : false; }); if (!r.things.length) return false; }
        return true;
      });
      if (!q.rc.length) delete q.rc;
    });
    function find(id, rid) { var q = by[id]; return q && Array.isArray(q.rc) ? q.rc.filter(function (r) { return r.id === rid; })[0] || null : null; }
    for (var pass = 0; pass < 8; pass++) {                             // a recipe whose recipe before it is gone goes too, so a chain goes link by link
      var gone = false;
      list.forEach(function (q) {
        if (!Array.isArray(q.rc)) return;
        q.rc = q.rc.filter(function (r) {
          if (r.w !== "after") return true;
          if (!find(r.of, r.after)) { gone = true; return false; }
          var seen = {}, at = { id: q.id, r: r };                     // walk back along what it follows: back on itself is a loop
          while (at && at.r.w === "after") { var k = at.id + ":" + at.r.id; if (seen[k]) break; seen[k] = 1; var nx = find(at.r.of, at.r.after); at = nx ? { id: at.r.of, r: nx } : null; }
          if (at && at.r.w === "after") { gone = true; return false; }
          return true;
        });
        if (!q.rc.length) delete q.rc;
      });
      if (!gone) break;
    }
    return objs;
  }

  // ---- what each thing shows now
  function hex(c, pal) { if (HEX.test(c || "")) return c.toUpperCase(); var h = pal && typeof pal[c] === "string" ? pal[c] : ""; return HEX.test(h) ? h.toUpperCase() : ""; }
  function own(q, pal) { var f = q.f || {}; return hex(q.k === "shape" ? f.fill || "brand" : f.c || "ink", pal) || hex("dark", pal) || "#808080"; }
  function state(things, drive, o) {
    things = (Array.isArray(things) ? things : []).filter(isObj); drive = drive || {}; o = o || {};
    var MO = M(), out = { things: {}, keys: {}, looks: [], busy: false }, recs = {}, ids = {};
    things.forEach(function (q) { if (typeof q.id === "string") ids[q.id] = q; if (!Array.isArray(q.rc) || !q.id) return; q.rc.forEach(function (r) { if (isObj(r) && r.id) recs[key(q.id, r)] = { q: q, r: r }; }); });
    if (!Object.keys(recs).length) return out;
    var spans = MO ? MO.state(things.filter(function (q) { return q.k === "ctl"; }), { ctl: drive.ctl || {} }, { done: o.done, lists: o.lists }).ctl : {};
    var pin = isObj(o.pin) ? o.pin : {}, KS = isObj(drive.k) ? drive.k : {}, fired = isObj(drive.fired) ? drive.fired : {}, ended = isObj(drive.ended) ? drive.ended : {}, FR = isObj(drive.from) ? drive.from : null;
    function dur(r) { return (r.s || DFLT.s) * 1000; }
    // how long since a recipe that runs in time began (undefined: not begun); a recipe that follows another begins as that one ends
    function since(k, depth) {
      var R = recs[k]; if (!R || depth > 12) return undefined; var r = R.r;
      if (o.done) return Infinity;
      if (r.w === "in") return o.calm ? Infinity : Math.max(0, (+drive.ms || 0) - (FR && typeof FR[R.q.id] === "number" ? FR[R.q.id] : 0));      // a thing with a beginning of its own (`drive.from`, plan step OL-3)
      if (r.w === "click" || r.w === "drag") return typeof fired[k] === "number" ? (o.calm ? Infinity : fired[k]) : undefined;
      if (r.w === "after") {
        var pk = r.of + ":" + r.after, PR = recs[pk]; if (!PR) return undefined;
        var t;
        if (TIMED[PR.r.w]) { var ps = since(pk, depth + 1); if (ps === undefined) return undefined; t = ps === Infinity ? Infinity : ps - dur(PR.r); }
        else t = typeof ended[pk] === "number" ? ended[pk] : undefined;
        if (t === undefined || t < 0) return undefined;
        return o.calm ? Infinity : t;
      }
      return undefined;
    }
    function place(k) {
      var R = recs[k], r = R.r, q = R.q;
      if (Object.prototype.hasOwnProperty.call(pin, k)) return c01(pin[k]);
      if (o.done) return 1;
      if (TIMED[r.w]) { var t = since(k, 0); if (t === undefined) return 0; var p = t === Infinity ? 1 : c01(t / dur(r)); if (p < 1) out.busy = true; return p; }
      if (r.w === "over") { var over = !!drive.ptr && (drive.ptr.over || []).indexOf(q.id) >= 0; return !o.calm && typeof KS[k] === "number" ? c01(KS[k]) : over ? 1 : 0; }
      if (r.w === "across") return drive.ptr ? c01(drive.ptr.x) : 0;
      if (r.w === "value") return spans[r.ctl] ? spans[r.ctl].k : 0;
      return 0;
    }
    function at(id) { return out.things[id] || (out.things[id] = { sc: 1, rot: 0, dx: 0, dy: 0, op: 1 }); }
    Object.keys(recs).forEach(function (k) {
      var R = recs[k], r = R.r, q = R.q;
      // "Goes to look" (step L3) changes nothing of its own thing: once it has begun, the slide goes there (`looks`: the latest begun
      // last); whoever draws asks the looks' one rule (PORTAL.looks.goes).
      if (r.t === "look") { var kl = place(k); out.keys[k] = { k: kl, e: kl }; if (kl > 0) out.looks.push({ key: k, lk: r.lk, s: r.s, ease: r.ease }); return; }
      var kk = place(k), e = MO ? MO.ease(r.ease, kk) : kk, st = at(q.id);
      out.keys[k] = { k: kk, e: e };
      if (r.t === "grow") st.sc *= 1 + (r.v / 100 - 1) * e;
      else if (r.t === "turn") st.rot += r.v * e;
      else if (r.t === "glow") { var gc = hex(r.c, o.palette) || own(q, o.palette); st.glow = { c: gc, a: Math.max(st.glow ? st.glow.a : 0, c01(e)) }; }
      else if (r.t === "colour") { var to = hex(r.c, o.palette); if (to && MO) st.c = MO.mix(own(q, o.palette), to, c01(e)); }
      else if (r.t === "count") { var end = r.v != null ? r.v : MO && figAt(q) >= 0 ? MO.reads(q.paras[figAt(q)].t) : null; if (end != null) st.n = end * c01(e); }
      else if (r.t === "draw") st.draw = Math.min(st.draw == null ? 1 : st.draw, c01(e));
      else if (r.t === "fade") st.op *= r.io === "out" ? 1 - c01(e) : c01(e);
      else if (r.t === "shake") { if (kk > 0 && kk < 1) st.dx += Math.sin(kk * Math.PI * 2 * r.v) * SHAKE * (1 - kk); }
      else if (r.t === "blink") { if (kk > 0 && kk < 1) st.op *= 0.55 + 0.45 * Math.cos(2 * Math.PI * r.v * kk); }
      else if (r.t === "path") { var w = path(r, e); st.dx += w[0]; st.dy += w[1]; }
      else if (r.t === "show") r.things.forEach(function (id) { if (!ids[id]) return; at(id).op *= r["do"] === "hide" ? 1 - c01(e) : c01(e); });
    });
    if (!o.done && isObj(drive.drag)) Object.keys(drive.drag).forEach(function (id) { var d = drive.drag[id]; if (!ids[id] || !isObj(d)) return; var st = at(id); st.dx += +d.dx || 0; st.dy += +d.dy || 0; });
    Object.keys(out.things).forEach(function (id) { var st = out.things[id]; st.sc = Math.round(st.sc * 10000) / 10000; st.rot = Math.round(st.rot * 10) / 10; st.dx = Math.round(st.dx * 1000) / 1000; st.dy = Math.round(st.dy * 1000) / 1000; st.op = Math.round(Math.max(0, Math.min(1, st.op)) * 1000) / 1000; if (st.glow) st.glow.a = Math.round(st.glow.a * 1000) / 1000; if (st.draw != null) st.draw = Math.round(st.draw * 1000) / 1000; });
    return out;
  }
  // a path, as an offset from where the thing stands, at its place e (0 to 1) on its way: a line, an arc over, a wave, a loop back home
  function path(r, e) {
    var dx = r.dx, dy = r.dy, len = Math.sqrt(dx * dx + dy * dy) || 1;
    if (r.pa === "arc") { var hgt = Math.max(0.5, len * 0.35); return [dx * e, dy * e - Math.sin(Math.PI * c01(e)) * hgt]; }
    if (r.pa === "wave") return [dx * e, dy * e + Math.sin(Math.PI * 4 * e) * Math.max(0.2, len * 0.12)];
    if (r.pa === "loop") { var rr = Math.max(0.3, len / 2), a = Math.PI * 2 * e; return [Math.sin(a) * rr * (dx < 0 ? -1 : 1), -(1 - Math.cos(a)) * rr]; }
    return [dx * e, dy * e];
  }
  function wear(q, st) {
    if (!isObj(q) || !st) return q;
    var r = copy(q), f;
    if (st.sc !== 1 && q.w > 0) { var w = q.w * st.sc, h = q.h * st.sc; r.x = r2(q.x - (w - q.w) / 2); r.y = r2(q.y - (h - q.h) / 2); r.w = r2(w); r.h = r2(h); }
    if (st.dx || st.dy) { r.x = r2((r.x || 0) + st.dx); r.y = r2((r.y || 0) + st.dy); }
    if (st.rot) { var rt = ((((+q.rot || 0) + st.rot) % 360) + 360) % 360; if (rt) r.rot = Math.round(rt * 10) / 10; else delete r.rot; }
    if (st.op < 0.01) r.hide = 1; else if (st.op < 1) { f = r.f = r.f || {}; f.op = Math.round((f.op != null ? f.op : 100) * st.op); }
    if (st.c) { f = r.f = r.f || {}; if (q.k === "shape") f.fill = st.c; else f.c = st.c; }
    if (st.glow && st.glow.a > 0.5) { f = r.f = r.f || {}; var fx = (Array.isArray(f.fx) ? f.fx : []).filter(function (e) { return !isObj(e) || e.t !== "glow"; }); fx.push({ t: "glow", b: 10, a: 40, c: st.glow.c }); f.fx = fx.slice(0, 8); }      // it glows: the canvas's own Glow effect
    if (st.n != null && Array.isArray(r.paras)) {
      var MO = M(), i = figAt(r);
      if (MO && i >= 0) { var p = r.paras[i], rn = Array.isArray(p.runs) ? p.runs.filter(function (x) { return isObj(x) && MO.reads(x.t) != null; })[0] : null; if (rn) { rn.t = MO.figure(rn.t, st.n); p.t = p.runs.map(function (x) { return x.t || ""; }).join(""); } else { p.t = MO.figure(p.t, st.n); delete p.runs; } }
    }
    delete r.rc;
    return r;
  }

  // ---- the presentation file's twin. The format's own triggers: a click on the thing plays an emphasis (grows, turns, a shape's fill
  // changes colour), an exit (it fades out) or another thing's entrance or exit (shows or hides another thing). A click that fades the
  // thing in has no twin: a thing a presentation program hides takes no click
  function twinOf(r, q) { return r.w === "click" && (r.t === "grow" || r.t === "turn" || (r.t === "colour" && q.k === "shape") || (r.t === "fade" && r.io === "out") || r.t === "show"); }
  function twin(objs, o) {
    objs = (Array.isArray(objs) ? objs : []).filter(isObj); o = o || {};
    var pin = {}, clicks = [], n = 0, f = 0;
    objs.forEach(function (q) {
      if (!Array.isArray(q.rc)) return;
      q.rc.forEach(function (r) {
        if (!isObj(r) || r.t === "look") return;                       // "Goes to look" is the looks' own: a slide a look in the file (step L3)
        if (!o.still && twinOf(r, q)) {
          n++; pin[key(q.id, r)] = r.t === "show" && r["do"] !== "hide" ? 1 : 0;      // what a trigger shows stands in the file as shown: the trigger hides it first, as on screen
          var c = { id: q.id, t: r.t }; if (r.v != null) c.v = r.v; if (r.t === "colour") c.c = hex(r.c, o.palette); if (r.io) c.io = r.io; if (r.s) c.s = r.s; if (r.t === "show") { c["do"] = r["do"]; c.things = r.things.slice(); }
          clicks.push(c);
        } else f++;
      });
    });
    if (!n && !f) return { objs: objs, clicks: [], said: [], n: 0 };
    var S = state(objs, null, { done: true, pin: pin, palette: o.palette, lists: o.lists }), out = objs.map(function (q) { var st = S.things[q.id]; return st ? wear(q, st) : q.rc ? (function () { var r = copy(q); delete r.rc; return r; })() : q; });
    var said = [];
    if (n) said.push(n === 1 ? "1 recipe on a click is the file's own trigger." : n + " recipes on a click are the file's own triggers.");
    if (f) said.push(f === 1 ? "1 recipe stands in its finished state." : f + " recipes stand in their finished state.");
    return { objs: out, clicks: clicks, said: said, n: n + f };
  }

  // ---- alive in one or two clicks: the presets, a recipe's first values, a recipe in a few words
  function first(w, t, q, o) {
    o = o || {}; var r = { w: w, t: t };
    if (w === "value") { if (!o.ctl) return null; r.ctl = o.ctl; }
    if (w === "after") { if (!o.of || !o.after) return null; r.of = o.of; r.after = o.after; }
    if (t === "show") { if (!o.things || !o.things.length) return null; r["do"] = o["do"] === "hide" ? "hide" : "show"; r.things = o.things.slice(); }
    if (t === "count" && q && figAt(q) >= 0 && M()) { var v = M().reads(q.paras[figAt(q)].t); if (v != null) r.v = v; }
    if (t === "glow" || t === "colour") r.c = t === "colour" ? (q && q.k === "shape" && (q.f || {}).fill === "strong" ? "brand" : "strong") : "brand";
    if (t === "path") { r.pa = "arc"; r.dx = 2; r.dy = 0; }
    if (t === "fade") r.io = w === "over" || w === "click" ? "out" : "in";
    if (t === "look") { if (!o.look) return null; r.lk = o.look; }
    return r;
  }
  var PRESETS = [["over", "grow"], ["click", "glow"], ["in", "fade"], ["in", "count"], ["click", "turn"], ["across", "path"], ["value", "colour"], ["in", "draw"]];
  function presets(q, o) {
    o = o || {}; var cn = can(q && q.k, { figure: figAt(q) >= 0 });
    return PRESETS.filter(function (p) { return cn.indexOf(p[1]) >= 0 && (p[0] !== "value" || !!o.ctl); }).map(function (p) { return { k: p[0] + "-" + p[1], w: p[0], t: p[1], rc: first(p[0], p[1], q, o) }; });
  }
  function line(r) { return r && WHEN_W[r.w] && THEN_W[r.t] ? WHEN_W[r.w] + " · " + THEN_W[r.t] : ""; }

  P.recipes = { WHENS: WHENS, THENS: THENS, TIMED: TIMED, PATHS: PATHS, LIM: LIM, DFLT: DFLT, WHEN_W: WHEN_W, THEN_W: THEN_W, can: can, key: key, clean: clean, held: held, state: state, path: path, wear: wear, twin: twin, twinOf: twinOf, first: first, PRESETS: PRESETS, presets: presets, line: line };
})();
