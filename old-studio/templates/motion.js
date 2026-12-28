// The motion engine (PORTAL.motion; plan step L1 of docs/plan-editor.md, section 17; the owner's observations 97 and 141): the pure
// rules. Values in, values out; no page, no screen, no element, no clock and no browser call: the same values always give the same
// answer. The canvas's cleaner (`canvas/objects.js`), the live drawing (`canvas/moving.js`, PORTAL.canvas.mover), the editing screen's
// Motion card (`editor/motion.js`) and the presentation file (`deckfile.js`) ask them; tools/check-motion.mjs checks them, run by
// tests/test_motion.py. It stands outside the app's marks, so a downloaded file plays what the app plays.
//
// The owner (13 December 2026): "How can we design an ecosystem in this application where, based on a certain prompt or maybe preset
// rules, all these animations can be included in slides? We had this on the location mix, where the user drags the mouse, and the font
// and the maps change, but I don't want to restrict it to that particular example." The brainstorm's principle: "an animation is
// values, never code: a driver (what makes it move) x a follower (what moves) x a mapping (how one becomes the other)."
//
// A thing's motion, kept on it as `mo` (values, never code):
//   { by: { d: "ctl", id } | { d: "ptr", on: "slide" | "thing" } | { d: "time", how: "in" | "loop" | "play", s } | { d: "clock", at: "min" | "day" | "year" } | { d: "scroll" },
//     ease?: "spring" | "steady" (none said: "soft"),  f: [{ p, a?, b? }] }
//   by: the driver: a controller on the same slide by its id; the pointer across the slide (its place from left to right) or over the
//       thing itself; time, as the slide comes in, in a loop (there and back), or played by a press on the thing, in `s` seconds
//   f:  the followers, one to a property: place across and down (`x`, `y`, inches), size (`size`: its width in inches, its height in
//       proportion, about its middle), turn (`turn`, degrees), fade (`fade`, opacity in per cent), colour (`colour`: one of the theme's
//       by its name or a #RRGGBB), text size (`pt`, points), a figure that counts (`count`: the number its words say), a live chart's
//       month (`month`) and lit member (`member`), which pick from the chart's own lists and keep no from and to; a living block
//       plays (`play`, step L4: its own place from its start to its end, PORTAL.blocks), which keeps no from and to either; a soft
//       form by rule breathes (`breathe`, step SH6: its outline moves softly there and back, PORTAL.canvas.own), no from and to
// A controller is a thing of the slide (kind "ctl") with its own values:
//   { ck: "slider" | "dial" | "play" | "chips", nm?: its name, lo, hi (a range) | list: [words] | src: a chart's id (that chart's
//     months), at: where it stands (a figure of its range, or a place in its list), s?: a play bar's seconds a value,
//     lk?: 1 (step L3: it drives the slide's looks; its list is their names, kept so by PORTAL.looks.held),
//     fl?: [page, grouping] (plan step Y8: chips that filter the slide's charts of that page; its list "All" and the members by name;
//          step AF-G2: a slider, a dial or a play bar too, the grouping "month" its months, "Drives" on a slide) }
//
//   KINDS, EASES, PROPS, NAMES, UNITS, LIM          the vocabulary: controllers, easings, properties in their order, their words, units, limits
//   DRIVERS               the drivers by key ("ctl", "ptr-slide", "ptr-thing", "time-in", "time-loop", "time-play"; step RG1: the register
//                         describes each, tools/check-register.mjs holds that `byOf` knows no other; plan row AL8: "clock-min", "clock-day",
//                         "clock-year", the real world's clock, `drive.now` the time's parts, `clockK(by, now)`; plan row ST6: "scroll", where the
//                         drawing stands in the reader's scroll, `drive.scroll` 0 to 1, or { id: 0 to 1 } a tile each, PORTAL.scrolly.of);  by(key, id) -> that driver's values
//   props(kind, o)        the properties a kind of thing may follow (o.figure: its words say a figure; o.chart: a chart by its description)
//   ctl(o)                a controller's own values cleaned (null: no kind);  clean(mo, kind) -> a thing's motion cleaned, or null
//                         (clean's `o`: { figure, chart, breathe } what the thing is; `tile`: it is a dashboard's tile, whose controller
//                         is named by its tile's id, plan step CT1c)
//   held(objs)            a slide's things with what names a thing that is gone dropped (a driver's controller, a controller's chart)
//   span(c, list)         where a controller stands: { n, i, k, label, labels } (n 0 for a range; k its place from 0 to 1)
//   put(c, k, list)       the value at the place k (0 to 1) of its range or list;  next(c, list) the play bar's next value, round again
//   ease(name, k)         the easing curves as numbers (soft: in and out; spring: past its end and back; steady: even);  curve(name, n)
//   pick(k, n)            the place in a list of n that the driver's place k picks;  mix(a, b, k) a colour between two (#RRGGBB)
//   figure(text, v)       the words with their figure written as `v` (the home's counting rule, PORTAL.homeplan);  reads(text) -> the figure or null
//   time(by, ms)          a time driver's place after `ms` milliseconds (in: once; loop: there and back; play: once from its press)
//   state(things, drive, o) -> { things: { id: { k, e, x?, y?, w?, rot?, op?, c?, pt?, n?, month?, member?, mi?, li? } }, ctl: { id: span } }
//                         what every thing that follows shows now. drive: { ctl: { id: at }, ptr: { x (0 to 1), over: [ids] } | null,
//                         ms, from?: { id: ms: a thing's own beginning (a dashboard's tile first seen: its time driver counts from there) }, play: { id: ms }, k: { id: a place on its way (a controller's between two values of its list, a thing's
//                         as the pointer comes over it): whoever draws moves it there in a few frames }, stood?: { id: ms a loop has stood still so far, out of view (step SP4) } }; o: { calm (reduced motion: time and the pointer stand finished, controllers still
//                         work), done (the finished state: every driver at its end), palette, lists: { chartId: { months, names, members } } }
//   wear(thing, st, o)    the thing as it stands in that state, as plain values (its place, size, turn, look, words, a chart's view)
//   twin(objs, o)         the presentation file's twin: { objs, said, n }: every follower in its finished state, every controller as
//                         plain shapes and words at its end, and what is said about it
//   preset(thing, o), more(thing, mo, o), dflt(p, thing, o)   what follows at once when a driver is chosen; the next property
//                         "Add what follows" adds; a property's first from and to, read from the thing itself
//   line(f, o)            a follower in a few words: "Size · 0.4 in → 1.6 in" (o.colour(c) names a colour, o.unit(v) writes a length)
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var KINDS = ["slider", "dial", "play", "chips", "switch", "stepper", "range", "drop", "list", "pad", "knob"], EASES = ["soft", "spring", "steady"], PROPS = ["x", "y", "size", "turn", "fade", "colour", "pt", "count", "month", "member", "play", "breathe", "side", "top", "window"];      // plan steps CT3 and CT6: a two-handle range, a dropdown, a list, a pad for two values, a knob with stops; a chart shows a window of months
  var TWO = { range: 1, pad: 1 }, ALL = { drop: 1, list: 1 };        // the controllers with two values (CT3, CT6); those whose first choice is "All" (CT3)      // plan step CT2: a Compare switch (two states) and a Stepper (− n +); a block shows a side, a block or a chart shows so many members
  var DRIVERS = ["ctl", "ptr-slide", "ptr-thing", "time-in", "time-loop", "time-play", "clock-min", "clock-day", "clock-year", "scroll"];
  var CLOCKS = ["min", "day", "year"];      // the real world feeds the slide (plan row AL8): the clock's minute, the time of day, the date through the year
  var NAMES = { x: "Place across", y: "Place down", size: "Size", turn: "Turn", fade: "Fade", colour: "Colour", pt: "Text size", count: "Counts", month: "Month", member: "Lit member", play: "Plays", breathe: "Breathes", side: "Side shown", top: "How many", window: "Window of months" };
  var NOAB = { month: 1, member: 1, play: 1, breathe: 1, side: 1, top: 1, window: 1 };      // followers that keep no from and to: they take what their driver says
  var UNITS = { x: "in", y: "in", size: "in", turn: "°", fade: "%", pt: "pt" };
  var DRIVE = { slider: 1, dial: 1, play: 1, chips: 1, range: 1, drop: 1, list: 1, knob: 1 };      // and since plan steps CT3 and CT6 a range (a window of months), a dropdown, a list and a knob            // the kinds that may drive a slide's page filters (step AF-G2)
  var LIM = { x: [-30, 60], y: [-30, 60], size: [0.05, 60], turn: [-720, 720], fade: [0, 100], pt: [3, 96], count: [0, 1e12], s: [0.3, 20], ps: [0.2, 10], range: [-1e9, 1e9], list: 24, long: 60, word: 24, nm: 40, f: 6, src: 60 };
  var TOKENS = ["brand", "strong", "ink", "deep", "dark", "grey", "white", "panel"], HEX = /^#[0-9A-Fa-f]{6}$/, ID = /^o[a-z0-9]{7}$/, TILE = /^[A-Za-z][\w-]{0,39}$/, SH = /^s[a-z0-9]{7}$/, FL = /^[\w-]{1,60}$/;
  var FOLLOWS = { shape: ["x", "y", "size", "turn", "fade", "colour"], text: ["x", "y", "size", "turn", "fade", "colour", "pt"], pic: ["x", "y", "size", "turn", "fade"], icon: ["x", "y", "size", "turn", "fade", "colour"], table: ["x", "y", "fade"], chart: ["x", "y", "fade"], blk: ["x", "y", "fade", "play", "side", "top"] };      // a living block (step L4) plays: its own place from its start to its end
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], LIST0 = { play: MONTHS, chips: ["One", "Two", "Three"], switch: ["First", "Second"], range: MONTHS, drop: ["All", "One", "Two", "Three"], list: ["All", "One", "Two", "Three"], knob: ["Cautious", "Base", "Bold"] }, STEP0 = [3, 10];
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function num(v, lo, hi) { return typeof v === "number" && isFinite(v) ? Math.max(lo, Math.min(hi, v)) : undefined; }
  function r2(v) { return Math.round(v * 100) / 100; }
  function c01(k) { k = +k; return k > 0 ? (k < 1 ? k : 1) : 0; }
  function words(t, n) { return typeof t === "string" ? t.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function colour(c) { return typeof c === "string" && (TOKENS.indexOf(c) >= 0 || HEX.test(c)) ? (HEX.test(c) ? c.toUpperCase() : c) : ""; }
  function copy(v) { return JSON.parse(JSON.stringify(v)); }

  // ---- the vocabulary a kind of thing may follow
  function props(kind, o) {
    o = o || {}; var out = (FOLLOWS[kind] || []).slice();
    if (kind === "text" && o.figure) out.push("count");
    if (kind === "chart" && o.chart) { out.push("month"); out.push("member"); out.push("top"); out.push("window"); }      // a window of months (plan step CT3): a range's two handles
    if (kind === "shape" && o.breathe) out.push("breathe");            // a soft form by rule (plan step SH6): its outline breathes, there and back
    return out;
  }

  // ---- a controller's own values
  // a numeric controller wired by a formula (plan step FX6): `wf` kept by PORTAL.wired's own cleaner, on a Slider, a Dial or a Stepper
  // with a range (no list), never naming itself
  function ctl(o) {
    var c = ctl0(o), W = P.wired; if (!c || !W || !isObj(o.wf) || W.KINDS.indexOf(c.ck) < 0 || c.list || c.src) return c;
    var wf = W.clean(o.wf, null, typeof o.id === "string" ? o.id : null); if (wf) c.wf = wf; return c;
  }
  function ctl0(o) {
    if (!isObj(o) || KINDS.indexOf(o.ck) < 0) return null;
    var c = { ck: o.ck }, nm = words(o.nm, LIM.nm); if (nm) c.nm = nm;
    if (typeof o.sh === "string" && SH.test(o.sh)) c.sh = o.sh;      // one controller on several slides (plan step CT1): the controller it is one with (PORTAL.dctl.bond)
    var list = Array.isArray(o.list) ? o.list.map(function (w) { return words(w, LIM.word); }).filter(Boolean).slice(0, o.ck === "switch" ? 2 : ALL[o.ck] ? LIM.long : LIM.list) : [];      // a dropdown and a list hold the long lists (plan step CT3: beyond the chips' 24)
    if (o.ck === "pad") {                                               // a pad (plan step CT6): across one range, up another; a point at two values
      var px0 = rng(o.lo, o.hi), py0 = rng(o.lo2, o.hi2); c.lo = px0[0]; c.hi = px0[1]; c.lo2 = py0[0]; c.hi2 = py0[1];
      var pa = num(o.at, c.lo, c.hi), pb = num(o.at2, c.lo2, c.hi2); c.at = pa === undefined ? (c.lo + c.hi) / 2 : pa; c.at2 = pb === undefined ? (c.lo2 + c.hi2) / 2 : pb;
      var nx = words(o.nx, LIM.nm), ny = words(o.ny, LIM.nm); if (nx) c.nx = nx; if (ny) c.ny = ny; return c;
    }
    // scenes (plan steps CT8 and LO2's Scenes): chips that keep where every controller stands under a name; their list is the scenes'
    // names, cleaned by the scenes' own rule (PORTAL.scenes)
    var SC = G.PORTAL.scenes, sc = o.ck === "chips" && SC ? SC.clean(o.sc) : null;
    if (sc) { c.sc = sc; c.list = SC.names(sc); var sat = num(o.at, 0, c.list.length - 1); c.at = sat === undefined ? 0 : Math.round(sat); return c; }
    if (ALL[o.ck] && list.length >= 1 && list[0] !== "All" && !(o.fl && o.fl.length)) { list.unshift("All"); list = list.slice(0, LIM.long); }      // a dropdown and a list start with "All" (CT3)
    if (o.ck === "stepper") {                                           // a stepper (plan step CT2): whole numbers between two limits, one at a time
      var sl = num(o.lo, 0, 999), sh2 = num(o.hi, 1, 1000); sl = sl === undefined ? STEP0[0] : Math.round(sl); sh2 = sh2 === undefined ? STEP0[1] : Math.round(sh2); if (!(sh2 > sl)) { sl = STEP0[0]; sh2 = STEP0[1]; }
      c.lo = sl; c.hi = sh2; var sa = num(o.at, sl, sh2); c.at = sa === undefined ? Math.min(sh2, Math.max(sl, 5)) : Math.round(sa); return c;
    }
    if (typeof o.src === "string" && ID.test(o.src) && o.ck !== "switch") c.src = o.src;
    else if (list.length >= 2) c.list = list;
    else if (LIST0[c.ck] && !(c.ck === "range" && typeof o.lo === "number" && typeof o.hi === "number")) c.list = LIST0[c.ck].slice();      // a range with two limits is a window of amounts              // a play bar and chips always step through a list
    if (c.src || c.list) { var n = c.list ? c.list.length : 60, at = num(o.at, 0, n - 1); c.at = at === undefined ? 0 : Math.round(at); if (c.ck === "range") { var b2 = num(o.at2, 0, n - 1); c.at2 = b2 === undefined ? n - 1 : Math.round(b2); } }
    else {
      var r0 = rng(o.lo, o.hi), lo = r0[0], hi = r0[1];
      c.lo = lo; c.hi = hi; var a2 = num(o.at, lo, hi); c.at = a2 === undefined ? lo : a2;
      if (c.ck === "range") { var b3 = num(o.at2, lo, hi); c.at2 = b3 === undefined ? hi : b3; }      // a window of amounts (observation 239: "Months and amounts")
    }
    if (c.ck === "play") { var s = num(o.s, LIM.ps[0], LIM.ps[1]); if (s !== undefined && s !== 1) c.s = r2(s); }
    if (o.lk === 1 && c.list) c.lk = 1;                              // it drives the slide's looks (step L3): its list is their names (PORTAL.looks.held)
    // a filter chip (plan step Y8): chips whose list is the members of one grouping of a page (its first word "All"), kept by name as a
    // chart's lit member is; pressed, the slide's charts of that page are filtered to the member (PORTAL.chipf)
    // since step AF-G2 a slider, a dial and a play bar too ("Drives" on a slide: its grouping, or "month"; PORTAL.chipf asks PORTAL.dctl.fits)
    if (DRIVE[c.ck] && c.list && !c.lk && Array.isArray(o.fl) && o.fl.length === 2 && FL.test(String(o.fl[0])) && FL.test(String(o.fl[1]))) c.fl = [String(o.fl[0]), String(o.fl[1])];
    return c;
  }
  function rng(a, b) { var lo = num(a, LIM.range[0], LIM.range[1]), hi = num(b, LIM.range[0], LIM.range[1]); return lo === undefined || hi === undefined || !(hi > lo) ? [0, 100] : [lo, hi]; }
  // where a controller with two values stands (plan steps CT3, CT6): `at` and `at2`, or a reader's [a, b]
  function two(c) { return !!c && !!TWO[c.ck]; }
  function pair(v) { return Array.isArray(v) && v.length === 2 && typeof v[0] === "number" && typeof v[1] === "number" && isFinite(v[0]) && isFinite(v[1]) ? [v[0], v[1]] : null; }
  function listOf(c, lists) { return c && c.src ? (((lists || {})[c.src] || {}).names || []).slice(0, 60) : c && c.list ? c.list : null; }
  function span(c, list) {
    if (!c) return { n: 0, i: 0, k: 0, label: "", labels: [] };
    var pv = pair(c.at); if (pv) { c = Object.assign({}, c, { at: pv[0], at2: pv[1] }); }
    if (c.ck === "pad") {                                               // a pad: two figures, each of its own range; `label` both, `la`/`lb` each
      var sa = span({ ck: "slider", lo: c.lo, hi: c.hi, at: c.at }), sb = span({ ck: "slider", lo: c.lo2, hi: c.hi2, at: c.at2 });
      return { n: 0, i: 0, k: sa.k, k2: sb.k, label: sa.label + " · " + sb.label, la: sa.label, lb: sb.label, labels: [], two: 1 };
    }
    if (c.src || c.list) {
      list = Array.isArray(list) ? list : c.list || []; var n = list.length, cl = function (v) { return n ? Math.max(0, Math.min(n - 1, Math.round(+v || 0))) : 0; }, i = cl(c.at), s = { n: n, i: i, k: n > 1 ? i / (n - 1) : 0, label: n ? String(list[i]) : "", labels: list.slice() };
      if (c.ck === "range") { var j = cl(c.at2 == null ? n - 1 : c.at2), a = Math.min(i, j), b = Math.max(i, j); s.i2 = j; s.k2 = n > 1 ? j / (n - 1) : 0; s.a = a; s.b = b; s.two = 1; s.label = n ? (a === b ? String(list[a]) : String(list[a]) + " to " + String(list[b])) : ""; }      // the window: from the smaller to the larger (the handles may cross)
      if (ALL[c.ck]) s.all = n && /^all$/i.test(String(list[0])) ? 1 : 0;
      return s;
    }
    var d = c.hi - c.lo, dec = c.ck === "stepper" ? 0 : d <= 10 ? 1 : 0, cut = function (v) { var x = Math.max(c.lo, Math.min(c.hi, +v || 0)); return c.ck === "stepper" ? Math.round(x) : x; }, at = cut(c.at), out = { n: 0, i: 0, k: d > 0 ? (at - c.lo) / d : 0, label: at.toFixed(dec), labels: [] };
    if (c.ck === "range") { var at2 = cut(c.at2 == null ? c.hi : c.at2), lo = Math.min(at, at2), hi = Math.max(at, at2); out.k2 = d > 0 ? (at2 - c.lo) / d : 0; out.two = 1; out.l1 = at.toFixed(dec); out.l2 = at2.toFixed(dec); out.va = lo; out.vb = hi; out.label = lo.toFixed(dec) + " to " + hi.toFixed(dec); }
    return out;
  }
  function put(c, k, list, hand) {
    if (c && c.ck === "pad" && Array.isArray(k)) return [put({ ck: "slider", lo: c.lo, hi: c.hi }, k[0]), put({ ck: "slider", lo: c.lo2, hi: c.hi2 }, k[1])];      // a pad: [across, up]
    if (c && c.ck === "range" && hand) { var cur = pair(c.at) || [c.at, c.at2 == null ? (c.list || c.src ? 1e9 : c.hi) : c.at2], v1 = put({ ck: "slider", lo: c.lo, hi: c.hi, list: c.list, src: c.src }, k, list); return hand === 2 ? [cur[0], v1] : [v1, cur[1]]; }      // a range: the handle moved (1 or 2), the other where it stands
    k = c01(k); if (!c) return 0;
    if (c.src || c.list) { list = Array.isArray(list) ? list : c.list || []; return pick(k, list.length); }
    var d = c.hi - c.lo, v = c.lo + k * d; return c.ck === "stepper" ? Math.round(v) : d <= 10 ? Math.round(v * 10) / 10 : Math.round(v);
  }
  function step(c, by) { if (!c || c.ck !== "stepper") return c ? c.at : 0; return Math.max(c.lo, Math.min(c.hi, Math.round((+c.at || 0) + (by < 0 ? -1 : 1)))); }      // a stepper's − and +
  // a knob's stops (plan step CT6): a press goes to the next, a turn snaps to the nearest (`put` picks the nearest place of its list)
  function stop(c, list) { var s = span(c, list); return s.n ? (s.i + 1) % s.n : 0; }
  function next(c, list) { var s = span(c, list); if (s.n) return (s.i + 1) % s.n; var st = (c.hi - c.lo) / 20, v = c.at + st; return v > c.hi + 1e-9 ? c.lo : Math.min(c.hi, Math.round(v * 100) / 100); }

  // ---- a thing's motion
  function byOf(b, o) {
    if (!isObj(b)) return null;
    if (b.d === "ctl") return typeof b.id === "string" && (ID.test(b.id) || (!!o && !!o.tile && TILE.test(b.id))) ? { d: "ctl", id: b.id } : null;      // a dashboard's tile follows a controller tile by its tile's id (plan step CT1c: `o.tile`)
    if (b.d === "ptr") return { d: "ptr", on: b.on === "thing" ? "thing" : "slide" };
    if (b.d === "clock") return { d: "clock", at: CLOCKS.indexOf(b.at) >= 0 ? b.at : "day" };      // the clock (plan row AL8): no seconds of its own, the world's
    if (b.d === "scroll") return { d: "scroll" };      // the scroll (plan row ST6): where the drawing stands in the reader's scroll, the reader's own hand
    if (b.d === "time") { var how = b.how === "loop" || b.how === "play" ? b.how : "in", s = num(b.s, LIM.s[0], LIM.s[1]); return { d: "time", how: how, s: s === undefined ? (how === "loop" ? 3 : 1.5) : r2(s) }; }
    return null;
  }
  function by(key, id) { var k = String(key || "").split("-"); return DRIVERS.indexOf(key) < 0 ? null : byOf(k[0] === "ctl" ? { d: "ctl", id: id } : k[0] === "ptr" ? { d: "ptr", on: k[1] } : k[0] === "clock" ? { d: "clock", at: k[1] } : k[0] === "scroll" ? { d: "scroll" } : { d: "time", how: k[1] }); }
  // where the clock stands, from 0 to 1 (plan row AL8): the parts of the time handed in (`now`: { y, mo (1 to 12), d, h, mi, s }, the
  // mover's, the device's own time), never read here. "min": the seconds of the minute; "day": the time of day from midnight; "year": the
  // day of the year from the first of January (a leap year counts 366)
  function clockK(by, now) {
    if (!by || by.d !== "clock" || !isObj(now)) return 0;
    var h = +now.h || 0, mi = +now.mi || 0, sec = +now.s || 0;
    if (by.at === "min") return c01(sec / 60);
    if (by.at === "day") return c01((h * 3600 + mi * 60 + sec) / 86400);
    var y = +now.y || 2000, mo = Math.max(1, Math.min(12, +now.mo || 1)), d = Math.max(1, +now.d || 1), leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
    var before = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334][mo - 1] + (leap && mo > 2 ? 1 : 0);
    return c01((before + d - 1 + (h * 3600 + mi * 60 + sec) / 86400) / (leap ? 366 : 365));
  }
  function clean(m, kind, o) {
    if (!isObj(m) || !FOLLOWS[kind]) return null;
    var by = byOf(m.by, o), can = props(kind, o || { figure: 1, chart: 1, breathe: 1 }), seen = {}, f = [];
    if (!by || !Array.isArray(m.f)) return null;
    m.f.forEach(function (x) {
      if (!isObj(x) || can.indexOf(x.p) < 0 || seen[x.p] || f.length >= LIM.f) return;
      var p = x.p, a, b;
      if (NOAB[p]) { seen[p] = 1; f.push({ p: p }); return; }
      var ax = x.ax === 2 ? 2 : 0;                                      // it follows the second value of a pad or a range (plan step CT6)
      if (p === "colour") { a = colour(x.a); b = colour(x.b); if (!a || !b) return; }
      else { a = num(x.a, LIM[p][0], LIM[p][1]); b = num(x.b, LIM[p][0], LIM[p][1]); if (a === undefined || b === undefined) return; a = r2(a); b = r2(b); }
      seen[p] = 1; var fo = { p: p, a: a, b: b }; if (ax) fo.ax = 2; f.push(fo);
    });
    if (!f.length) return null;
    var out = { by: by }; if (m.ease === "spring" || m.ease === "steady") out.ease = m.ease;
    out.f = f; return out;
  }
  // what names a thing that is gone is dropped: a driver whose controller no longer stands on the slide takes its motion with it; a
  // controller that read a chart's months steps through a list of its own again
  function held(objs) {
    var by = {}; (Array.isArray(objs) ? objs : []).forEach(function (q) { if (isObj(q) && typeof q.id === "string") by[q.id] = q.k; });
    (Array.isArray(objs) ? objs : []).forEach(function (q) {
      if (!isObj(q)) return;
      if (q.mo && q.mo.by && q.mo.by.d === "ctl" && by[q.mo.by.id] !== "ctl") delete q.mo;
      if (q.k === "ctl" && q.sc && G.PORTAL.scenes) { var ctls = {}; Object.keys(by).forEach(function (id) { if (by[id] === "ctl" && id !== q.id) ctls[id] = true; }); var hs = G.PORTAL.scenes.held(q.sc, ctls); if (hs) q.sc = hs; }      // a scene never names a controller that is gone (plan step CT8)
      if (q.k === "ctl" && q.src && by[q.src] !== "chart") { delete q.src; var c = ctl(q) || {}; ["list", "lo", "hi", "at"].forEach(function (x) { if (c[x] !== undefined) q[x] = c[x]; else delete q[x]; }); }
    });
    return objs;
  }

  // ---- the mapping
  function ease(name, k) {
    k = c01(k);
    if (name === "steady") return k;
    if (name === "spring") { var c1 = 1.70158, c3 = c1 + 1, u = k - 1; return 1 + c3 * u * u * u + c1 * u * u; }
    return k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  }
  function curve(name, n) { n = Math.max(2, Math.min(64, Math.round(+n || 12))); var out = []; for (var i = 0; i <= n; i++) out.push(Math.round(ease(name, i / n) * 1000) / 1000); return out; }
  function pick(k, n) { n = Math.floor(+n || 0); return n > 1 ? Math.max(0, Math.min(n - 1, Math.round(c01(k) * (n - 1)))) : 0; }
  function hex(c, pal) { if (HEX.test(c || "")) return c.toUpperCase(); var h = pal && typeof pal[c] === "string" ? pal[c] : ""; return HEX.test(h) ? h.toUpperCase() : ""; }
  function mix(a, b, k) {
    if (!HEX.test(a || "") || !HEX.test(b || "")) return "";
    k = c01(k); var out = "#";
    for (var i = 1; i < 7; i += 2) { var x = parseInt(a.slice(i, i + 2), 16), y = parseInt(b.slice(i, i + 2), 16), v = Math.round(x + (y - x) * k).toString(16); out += v.length < 2 ? "0" + v : v; }
    return out.toUpperCase();
  }
  function reads(text) { var H = P.homeplan, c = H && H.count ? H.count(text) : null; return c ? c.end : null; }
  function figure(text, v) { var H = P.homeplan, c = H && H.count ? H.count(text) : null; return c ? H.write(c, Math.max(0, +v || 0)) : String(text == null ? "" : text); }
  function time(by, ms) {
    if (!by || by.d !== "time") return 0; ms = +ms; if (!(ms > 0)) return 0;
    var p = ms / (by.s * 1000);
    if (by.how === "loop") { p = p % 2; return p <= 1 ? p : 2 - p; }
    return c01(p);
  }
  // the words of a thing that say its figure: the first paragraph that holds one
  function figAt(q) { var ps = (q && q.paras) || []; for (var i = 0; i < ps.length; i++) if (ps[i] && reads(ps[i].t) != null) return i; return -1; }

  function state(things, drive, o) {
    things = (Array.isArray(things) ? things : []).filter(isObj); drive = drive || {}; o = o || {};
    var out = { things: {}, ctl: {} }, lists = o.lists || {}, KS = isObj(drive.k) ? drive.k : null, FR = isObj(drive.from) ? drive.from : null;
    things.forEach(function (q) {
      if (q.k !== "ctl" || !q.id) return;
      var L = listOf(q, lists), c = { ck: q.ck, lo: q.lo, hi: q.hi, lo2: q.lo2, hi2: q.hi2, list: q.list, src: q.src, at: q.at, at2: q.at2 }, dv = drive.ctl ? drive.ctl[q.id] : undefined;
      if (o.done) { if (!two(q)) c.at = put(c, 1, L); } else if (typeof dv === "number") c.at = dv; else if (pair(dv) && two(q)) { c.at = dv[0]; c.at2 = dv[1]; }      // a file holds a range and a pad where they stand (their window, their point)
      out.ctl[q.id] = span(c, L);
    });
    things.forEach(function (q) {
      var m = q.mo, k; if (!m || !m.by || !Array.isArray(m.f) || !q.id) return;
      if (o.done) k = 1;
      else if (m.by.d === "ctl") { if (!out.ctl[m.by.id]) return; k = KS && typeof KS[m.by.id] === "number" ? c01(KS[m.by.id]) : out.ctl[m.by.id].k; }
      else if (m.by.d === "clock") k = clockK(m.by, drive.now);      // the clock is the world's, not a motion: it stands where the time is, also with reduced motion
      else if (m.by.d === "scroll") k = c01(isObj(drive.scroll) ? drive.scroll[q.id] : drive.scroll);      // the scroll (plan row ST6) is the reader's hand, as a controller is: it works with reduced motion too; none said: its start
      else if (o.calm) k = 1;
      else if (m.by.d === "ptr") { var pt = drive.ptr; k = m.by.on === "thing" && KS && typeof KS[q.id] === "number" ? c01(KS[q.id]) : !pt ? 0 : m.by.on === "thing" ? ((pt.over || []).indexOf(q.id) >= 0 ? 1 : 0) : c01(pt.x); }
      else k = m.by.how === "play" ? (drive.play && typeof drive.play[q.id] === "number" ? time(m.by, drive.play[q.id]) : 0) : time(m.by, Math.max(0, (+drive.ms || 0) - (FR && typeof FR[q.id] === "number" ? FR[q.id] : 0) - (m.by.how === "loop" && isObj(drive.stood) ? +drive.stood[q.id] || 0 : 0)));      // a thing with a beginning of its own (`drive.from`: a tile first seen, plan step OL-3) counts its time from there
      var e = ease(m.by.d === "clock" && !m.ease ? "steady" : m.ease, k), st = { k: k, e: e }, L2 = lists[q.id] || {}, cs = m.by.d === "ctl" ? out.ctl[m.by.id] : null, k2 = cs && cs.k2 != null ? (o.done ? 1 : cs.k2) : k, e2 = ease(m.ease, k2);
      m.f.forEach(function (f) {
        var p = f.p, k0 = k, e0 = e; if (f.ax === 2) { k = k2; e = e2; }
        try { one(f, p); } finally { k = k0; e = e0; }
      });
      function one(f, p) {
        if (p === "window") {                                         // a window of months (plan step CT3): the range's two handles; any other controller's one place a window of one
          var MN = L2.months || [], nn = MN.length; if (!nn) return; var ka = cs && cs.two ? Math.min(cs.k, cs.k2) : k, kb = cs && cs.two ? Math.max(cs.k, cs.k2) : k;
          if (cs && cs.two && cs.n === nn) { st.wa = cs.a; st.wb = cs.b; } else { st.wa = pick(ka, nn); st.wb = pick(kb, nn); } return;
        }
        if (p === "member" && cs && cs.all != null) {                  // a dropdown or a list (CT3): "All" lights nothing; a member by its name, else by its place after "All"
          st.member = k; var MB = L2.members || []; if (!MB.length) return; if (cs.all && cs.i === 0) { st.all = 1; return; }
          var hit = MB.indexOf(cs.label); st.li = hit >= 0 ? hit : pick(cs.all ? (cs.n > 2 ? (cs.i - 1) / (cs.n - 2) : 0) : k, MB.length); return;
        }
        if (p === "month") { st.month = k; if (L2.months && L2.months.length) st.mi = pick(k, L2.months.length); return; }
        if (p === "member") { st.member = k; if (L2.members && L2.members.length) st.li = pick(k, L2.members.length); return; }
        if (p === "breathe") { st.br = o.done ? 0 : Math.round(c01(e) * 10000) / 10000; return; }      // a soft form (step SH6): where it stands in its breath; at rest in a file
        if (p === "side") { st.side = k >= 0.5 ? 1 : 0; return; }      // a block's Compare switch (plan step CT2): the side it shows, one rule with the block's own (PORTAL.blocks.compared)
        if (p === "top") { var sp9 = m.by.d === "ctl" ? out.ctl[m.by.id] : null; st.top = Math.max(1, sp9 ? (sp9.n ? sp9.i + 1 : Math.round(+sp9.label || 0)) : 1 + Math.round(c01(k) * 9)); return; }      // how many members show: a stepper's figure, a list's place, else one to ten
        if (p === "play") { st.play = Math.round(c01(e) * 100000) / 100000; return; }      // a living block (step L4): where it stands from its start to its end (PORTAL.blocks.marks)
        if (p === "colour") { var c = mix(hex(f.a, o.palette), hex(f.b, o.palette), e); if (c) st.c = c; return; }
        var v = f.a + (f.b - f.a) * (p === "count" || p === "fade" ? c01(e) : e); v = Math.max(LIM[p][0], Math.min(LIM[p][1], v));
        if (p === "x") st.x = r2(v); else if (p === "y") st.y = r2(v); else if (p === "size") st.w = Math.round(v * 1000) / 1000; else if (p === "turn") st.rot = Math.round(v * 10) / 10;
        else if (p === "fade") st.op = Math.round(v * 10) / 10; else if (p === "pt") st.pt = Math.round(v * 10) / 10; else if (p === "count") st.n = v;
      }
      out.things[q.id] = st;
    });
    return out;
  }
  function wear(q, st, o) {
    if (!isObj(q)) return q; if (!st) return q;
    var r = copy(q), f; o = o || {};
    if (st.x != null) r.x = st.x; if (st.y != null) r.y = st.y;
    if (st.w != null && q.w > 0) { var sc = st.w / q.w, h = q.h * sc; r.x = r2(r.x - (st.w - q.w) / 2); r.y = r2(r.y - (h - q.h) / 2); r.w = r2(st.w); r.h = r2(h); }
    if (st.rot != null) { var rt = ((st.rot % 360) + 360) % 360; if (rt) r.rot = rt; else delete r.rot; }
    if (st.op != null) { f = r.f = r.f || {}; f.op = Math.round(st.op); }
    if (st.c) { f = r.f = r.f || {}; if (q.k === "shape") f.fill = st.c; else f.c = st.c; }
    if (st.pt != null) { f = r.f = r.f || {}; f.pt = st.pt; }
    if (st.n != null && Array.isArray(r.paras)) {
      var i = figAt(r);
      if (i >= 0) { var p = r.paras[i], rn = Array.isArray(p.runs) ? p.runs.filter(function (x) { return isObj(x) && reads(x.t) != null; })[0] : null; if (rn) { rn.t = figure(rn.t, st.n); p.t = p.runs.map(function (x) { return x.t || ""; }).join(""); } else { p.t = figure(p.t, st.n); delete p.runs; } }
    }
    if (q.k === "chart" && isObj(r.kpi)) {
      var L = (o.lists || {})[q.id] || {};
      // a month on a chart with no filter of its own is laid on top of the filters it stands under (`_top`: plan step CT1c, observation
      // 238 "Adds on top"; said here once for a dashboard's tile and a slide's chart, step OF1); with filters of its own it is one of them
      if (st.mi != null && L.months && L.months[st.mi] != null) { var bare = !isObj(r.kpi.f) || !Object.keys(r.kpi.f).length; r.kpi.f = isObj(r.kpi.f) ? r.kpi.f : {}; r.kpi.f.month = [String(L.months[st.mi])]; if (bare) r.kpi._top = 1; }
      if (st.wa != null && L.months && L.months.length) { var bare2 = !isObj(r.kpi.f) || !Object.keys(r.kpi.f).length; r.kpi.f = isObj(r.kpi.f) ? r.kpi.f : {}; r.kpi.f.month = L.months.slice(st.wa, st.wb + 1).map(String); if (bare2) r.kpi._top = 1; }      // a window of months (plan step CT3), laid as one month is
      if (st.li != null && L.members && L.members[st.li] != null) r.kpi.lit = [String(L.members[st.li])];
      if (st.all) delete r.kpi.lit;                                    // "All": the whole, nothing lit
      if (st.top != null) r.kpi.top = st.top;                          // its largest members only, the rest together (the chart's own "Largest only")
    }
    delete r.mo;
    return r;
  }

  // ---- the presentation file's twin: the finished state, as plain things, and what is said
  function still(q, s, used) {
    var out = [], n = 0, lab = (q.nm ? q.nm + (s.label ? ": " : "") : "") + s.label;
    function id() { var v; do { v = "o" + ("0000000" + (hash(q.id) + n++).toString(36)).slice(-7); } while (used[v]); used[v] = 1; return v; }
    function hash(t) { var h = 7; for (var i = 0; i < String(t).length; i++) h = (h * 31 + String(t).charCodeAt(i)) % 60466176; return h; }
    function sh(p, x, y, w, h, f, paras) { var t = { k: "shape", id: id(), p: p, x: r2(q.x + x), y: r2(q.y + y), w: r2(Math.max(0.05, w)), h: r2(Math.max(0.05, h)), f: f }; if (paras) t.paras = paras; out.push(t); }
    function tx(t, x, y, w, h, al) { if (t) out.push({ k: "text", id: id(), x: r2(q.x + x), y: r2(q.y + y), w: r2(Math.max(0.05, w)), h: r2(Math.max(0.05, h)), paras: [{ t: t }], f: { pt: Math.max(6, Math.min(40, Math.round(h * 72 * 0.6))), al: al || "left", an: "m", c: "dark", pad: 0 } }); }
    var on = { fill: "brand", ln: "none" }, off = { fill: "grey", fa: 70, ln: "none" };
    if (q.ck === "stepper") {                                           // − n + as three plain things, at its figure
      var bw9 = Math.min(q.h, q.w * 0.28), pt9 = Math.max(6, Math.min(28, Math.round(q.h * 72 * 0.42)));
      sh("roundRect", 0, 0, bw9, q.h, { fill: "none", ln: "grey", lw: 1, c: "dark", pt: pt9 }, [{ t: "−" }]); tx(lab, bw9, 0, q.w - 2 * bw9, q.h, "center"); sh("roundRect", q.w - bw9, 0, bw9, q.h, { fill: "none", ln: "grey", lw: 1, c: "dark", pt: pt9 }, [{ t: "+" }]);
    } else if (q.ck === "range") {                                      // a range (plan step CT3): the track, the window lit between its two handles
      var th2 = Math.max(0.03, q.h * 0.08), kn2 = Math.min(q.h * 0.36, 0.3), tw2 = q.w, ty2 = q.h * 0.5, ka2 = Math.min(s.k, s.k2), kb2 = Math.max(s.k, s.k2);
      tx(lab, 0, 0, q.w, q.h * 0.42, "left");
      sh("roundRect", 0, ty2 + (q.h * 0.5 - th2) / 2, tw2, th2, off);
      sh("roundRect", (tw2 - kn2) * ka2 + kn2 / 2, ty2 + (q.h * 0.5 - th2) / 2, Math.max(0.05, (tw2 - kn2) * (kb2 - ka2)), th2, on);
      sh("ellipse", (tw2 - kn2) * ka2, ty2 + (q.h * 0.5 - kn2) / 2, kn2, kn2, on); sh("ellipse", (tw2 - kn2) * kb2, ty2 + (q.h * 0.5 - kn2) / 2, kn2, kn2, on);
    } else if (q.ck === "drop") {                                       // a dropdown (CT3): its box with the choice and its arrow
      var pt3 = Math.max(6, Math.min(24, Math.round(Math.min(q.h, 0.5) * 72 * 0.42)));
      sh("roundRect", 0, 0, q.w, q.h, { fill: "none", ln: "grey", lw: 1, c: "dark", pt: pt3, al: "left" }, [{ t: lab }]); sh("triangle", q.w - Math.min(q.h, 0.5) * 0.7, q.h * 0.4, Math.min(q.h, 0.5) * 0.36, q.h * 0.2, { fill: "grey", ln: "none" });
      out[out.length - 1].rot = 180;
    } else if (q.ck === "list") {                                       // a list (CT3): its choices one under the other, the chosen lit (the first that fit)
      var rows = s.labels.length ? s.labels : [s.label], rh = Math.min(0.4, q.h / Math.max(1, rows.length)), fit = Math.max(1, Math.floor(q.h / rh)), from = Math.max(0, Math.min(rows.length - fit, s.i - fit + 1));
      rows.slice(from, from + fit).forEach(function (w, j) { var i = from + j, pt4 = Math.max(6, Math.min(20, Math.round(rh * 72 * 0.45))); sh("roundRect", 0, j * rh, q.w, rh * 0.92, i === s.i ? { fill: "brand", ln: "none", c: "white", pt: pt4, al: "left" } : { fill: "none", ln: "none", c: "dark", pt: pt4, al: "left" }, [{ t: String(w) }]); });
    } else if (q.ck === "pad") {                                        // a pad (CT6): a square, its point at the two values, each axis named
      var dd = Math.min(q.w, q.h), m5 = dd * 0.08;
      sh("roundRect", 0, 0, dd, dd, { fill: "none", ln: "grey", lw: 1 });
      sh("ellipse", s.k * (dd - m5), (1 - s.k2) * (dd - m5), m5, m5, on);
      tx((q.nx || "Across") + " " + s.la, 0, dd, dd, Math.max(0.15, Math.min(0.3, q.h - dd)) || 0.2, "left");
      if (q.w - dd > 0.3) { tx(q.ny || "Up", dd + 0.08, 0, q.w - dd - 0.08, 0.3, "left"); tx(s.lb, dd + 0.08, 0.3, q.w - dd - 0.08, 0.3, "left"); tx(q.nx || "Across", dd + 0.08, 0.66, q.w - dd - 0.08, 0.3, "left"); tx(s.la, dd + 0.08, 0.96, q.w - dd - 0.08, 0.3, "left"); }
    } else if (q.ck === "chips" || q.ck === "switch") {
      var L = s.labels.length ? s.labels : [s.label], g = q.ck === "switch" ? 0 : 0.08, cw = (q.w - g * (L.length - 1)) / L.length;
      L.forEach(function (w, i) { sh("roundRect", i * (cw + g), 0, cw, q.h, i === s.i ? { fill: "brand", ln: "none", c: "white", pt: Math.max(6, Math.min(24, Math.round(q.h * 72 * 0.38))) } : { fill: "none", ln: "grey", lw: 1, c: "dark", pt: Math.max(6, Math.min(24, Math.round(q.h * 72 * 0.38))) }, [{ t: String(w) }]); });
    } else if (q.ck === "dial" || q.ck === "knob") {                    // a knob (CT6) is a dial that steps through its named stops
      var d = Math.min(q.w, q.h), a = (-135 + 270 * s.k) * Math.PI / 180, m = d * 0.12, cx = q.w / 2 + Math.sin(a) * (d / 2 - m * 0.9), cy = q.h / 2 - Math.cos(a) * (d / 2 - m * 0.9);
      sh("ellipse", (q.w - d) / 2, (q.h - d) / 2, d, d, { fill: "none", ln: "grey", lw: 3 }); sh("ellipse", cx - m / 2, cy - m / 2, m, m, on);
      tx(lab, (q.w - d) / 2 + d * 0.15, q.h / 2 - d * 0.14, d * 0.7, d * 0.28, "center");
    } else {
      var pl = q.ck === "play" ? Math.min(q.h * 0.5, q.w * 0.2) : 0, top = q.h * 0.5, th = Math.max(0.03, q.h * 0.08), kn = Math.min(q.h * 0.36, 0.3), tw = q.w - pl - (pl ? 0.1 : 0), x0 = pl + (pl ? 0.1 : 0);
      tx(lab, x0, 0, tw, q.h * 0.42, "left");
      if (pl) sh("triangle", 0, top + (q.h * 0.5 - pl) / 2, pl, pl, on);
      sh("roundRect", x0, top + (q.h * 0.5 - th) / 2, tw, th, off);
      sh("roundRect", x0, top + (q.h * 0.5 - th) / 2, Math.max(0.05, (tw - kn) * s.k + kn / 2), th, on);
      sh("ellipse", x0 + (tw - kn) * s.k, top + (q.h * 0.5 - kn) / 2, kn, kn, on);
      if (pl) out[1].rot = 90;
    }
    return out;
  }
  function twin(objs, o) {
    objs = (Array.isArray(objs) ? objs : []).filter(isObj); o = o || {};
    var S = state(objs, null, { done: true, palette: o.palette, lists: o.lists }), used = {}, out = [], n = 0, c = 0;
    objs.forEach(function (q) { if (typeof q.id === "string") used[q.id] = 1; });
    objs.forEach(function (q) {
      if (q.k === "ctl") { c++; still(q, S.ctl[q.id] || span(null), used).forEach(function (t) { if (q.g) t.g = q.g; if (q.shows) t.shows = q.shows.slice(); out.push(t); }); return; }
      if (q.mo && S.things[q.id]) { n++; out.push(wear(q, S.things[q.id], o)); return; }
      if (q.mo) { var r = copy(q); delete r.mo; out.push(r); return; }
      out.push(q);
    });
    var said = [];
    if (n) said.push(n === 1 ? "1 thing that moves stands in its finished state." : n + " things that move stand in their finished state.");
    if (c) said.push(c === 1 ? "1 controller is drawn as it stands at its end." : c + " controllers are drawn as they stand at their end.");
    return { objs: out, said: said, n: n + c };
  }

  // ---- alive in one or two clicks: what follows at once, the next property, a property's first values
  function dflt(p, q, o) {
    o = o || {}; q = q || {}; var f = q.f || {};
    if (NOAB[p]) return { p: p };
    if (p === "x") return { p: p, a: r2(+q.x || 0), b: r2((+q.x || 0) + 2) };
    if (p === "y") return { p: p, a: r2(+q.y || 0), b: r2((+q.y || 0) + 1) };
    if (p === "size") return { p: p, a: r2(Math.max(LIM.size[0], (+q.w || 1) * 0.5)), b: r2(+q.w || 1) };
    if (p === "turn") return { p: p, a: +q.rot || 0, b: (+q.rot || 0) + 180 };
    if (p === "fade") return { p: p, a: 30, b: f.op != null ? +f.op : 100 };
    if (p === "colour") { var own = colour(q.k === "shape" ? f.fill : f.c) || "brand"; return { p: p, a: own === "grey" ? "brand" : "grey", b: own }; }
    if (p === "pt") { var pt = +f.pt || +o.pt || 18; return { p: p, a: r2(Math.max(LIM.pt[0], pt * 0.6)), b: r2(pt) }; }
    if (p === "count") { var i = figAt(q), v = i >= 0 ? reads(q.paras[i].t) : null; return { p: p, a: 0, b: v == null ? 100 : Math.min(LIM.count[1], v) }; }
    return null;
  }
  function canOf(q, o) { return props(q && q.k, { figure: figAt(q) >= 0, chart: !!(q && q.k === "chart" && isObj(q.kpi) && !(o && o.chart === false)), breathe: !!(q && q.k === "shape" && P.canvas && P.canvas.own && P.canvas.own.breathes(q.p)) }); }
  function preset(q, o) {
    var can = canOf(q, o), ck = o && o.ck;
    if (ck === "pad" && can.indexOf("x") >= 0 && can.indexOf("y") >= 0) { var dy = dflt("y", q, o); dy.ax = 2; dy.a = r2((+q.y || 0) + 1); dy.b = r2(+q.y || 0); return [dflt("x", q, o), dy]; }      // a pad (CT6): across follows across, up follows up (up means more)
    if (ck === "range" && can.indexOf("window") >= 0) return [{ p: "window" }];      // a range (CT3) on a chart: its window of months
    if ((ck === "drop" || ck === "list" || ck === "knob") && can.indexOf("member") >= 0) return [{ p: "member" }];      // a dropdown, a list, a knob on a chart: the member it names lit
    var p = ck === "switch" && can.indexOf("side") >= 0 && q.cmp ? "side" : ck === "stepper" && can.indexOf("top") >= 0 ? "top" : can.indexOf("play") >= 0 ? "play" : can.indexOf("count") >= 0 ? "count" : can.indexOf("month") >= 0 ? "month" : can.indexOf("size") >= 0 ? "size" : can.indexOf("fade") >= 0 ? "fade" : "";
    return p ? [dflt(p, q, o)] : [];
  }
  function more(q, m, o) {
    var has = ((m && m.f) || []).map(function (f) { return f.p; }), can = canOf(q, o).filter(function (p) { return has.indexOf(p) < 0; });
    var order = ["play", "side", "top", "count", "month", "window", "member", "size", "colour", "fade", "x", "y", "turn", "pt", "breathe"].filter(function (p) { return can.indexOf(p) >= 0; });
    return has.length >= LIM.f ? [] : order;
  }
  function line(f, o) {
    o = o || {}; if (!f || !NAMES[f.p]) return "";
    if (NOAB[f.p]) return NAMES[f.p];
    function say(v) {
      if (f.p === "colour") return typeof o.colour === "function" ? o.colour(v) : String(v);
      if (UNITS[f.p] === "in" && typeof o.unit === "function") return o.unit(v);
      var u = UNITS[f.p] || ""; return String(Math.round(v * 100) / 100) + (u === "°" || u === "%" ? u : u ? " " + u : "");
    }
    return NAMES[f.p] + (f.ax === 2 ? " (up)" : "") + " · " + say(f.a) + " → " + say(f.b);
  }

  P.motion = { KINDS: KINDS, EASES: EASES, DRIVERS: DRIVERS, CLOCKS: CLOCKS, clockK: clockK, by: by, PROPS: PROPS, NAMES: NAMES, UNITS: UNITS, LIM: LIM, props: props, ctl: ctl, clean: clean, held: held, listOf: listOf, span: span, put: put, next: next, step: step, stop: stop, two: two, TWO: TWO, ALL: ALL,
    ease: ease, curve: curve, pick: pick, mix: mix, figure: figure, reads: reads, figAt: figAt, time: time, state: state, wear: wear, twin: twin, preset: preset, more: more, dflt: dflt, can: canOf, line: line };
})();
