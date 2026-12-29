/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: dsteps
uses on PORTAL tabs.js: tabs
*/
// Steps on a dashboard as values (plan step U6; the owner's observation 94: "I like bringing the steps concept into the dashboard. That
// way, a user can build a dashboard like a storyline", chosen "Each step lights its tiles"; observation 88, step N16: each step's own
// colour, 1 2 3 or A B C, the circles' font; observation 90: a dashboard's steps work as a slide's; rules first, observation 108).
// Nothing here names a screen or touches a page: values in, values out, so the dashboard as it is read, the editing screen, Undo, a
// presentation and a downloaded file ask the same rules. What a step does to each tile is the canvas's one rule, PORTAL.canvas.step,
// asked with the tiles as its things; a strip is cleaned by the canvas's own cleaning of a slide's strip (`obj`); never a second rule.
//
// An arrangement is { items, tabs?, steps? }: `steps` the dashboard's one strip, { steps: [{ id, name?, c? }], num?, font?, pt?, out? }
// (as a slide's strip keeps them, nine steps at most; `out` "hide" or "stay", none said: dimmed); each tile says the steps it shows in,
// `shows` (step ids, in the strip's order). A dashboard with no strip has no steps.
//
//   strip(s)                a kept strip made safe -> the strip, or null (none, or no step left)
//   shows(list, order)      a tile's steps made safe: step ids, each once, in the strip's order (those it names) -> a list, or null
//   tidy(arr)               the arrangement with its strip and every tile's `shows` made safe (a tile in a step the strip lacks loses it)
//   thing(arr)              the strip handed as a thing (plan step AF-B; the owner's observations 249 and 274: one code): the slide's
//                           strip's own values ({ id: "steps", k: "steps", tile: 1, steps, num?, font?, pt?, out?, tm?, play?, s? }), a
//                           copy the slide's makers read and change; null where the dashboard has no strip
//   of(it)                  what a tile keeps of the steps ({ shows?, se?, pk? }, copies), for the tile handed as a thing
//   keep(arr, strip, tiles) the one way a change is kept (plan step AF-B): the arrangement with the strip as it was changed (a thing or
//                           a strip's values; null: no strip any more, and every tile's place in it gone) and each tile named in
//                           `tiles` ({ <tile>: { shows?, se?, pk? } }) as it was changed, all made safe by the rules above; a new
//                           value, or what came in where nothing changed. Every change itself (a step added, named, removed, put
//                           in order, coloured, timed; a tile put in a step, how it comes in, what it points at) is made by the
//                           slide's own code on the things handed (editor/steps.js): nothing here adds, names or removes a step
//   chips(arr, at)          the strip as it is drawn: [{ id, i, mark, name, c, n, on, done }] (`mark` 1 2 3 or A B C, `n` its tiles)
//   show(arr, at, now)      what each tile does while step `at` is chosen, the canvas's `step` asked with the tiles shown as things
//                           -> its answer { at, i, n, ways, next, prev } and `tab`: the tab that shows (with tabs, a step whose tiles
//                           stand on none of the tab shown moves to the tab of its first tile; decision 1313)
// Drawing the strip, laying a step on the tiles, walking and playing the steps are not here and not in the page's engine: they are the
// canvas's one drawer and one player (plan step AF-B2: `stripTile`, `stepShow`, `stepper`, asked to find tiles), so `walk` and `secs`
// are deleted with the engine's `stepRow`, `stepPaint`, `FLOW` and `flowTick`; a spotlight step's light is PORTAL.spotlight.round
// (plan step AF-B3: `spot` deleted). What stays is reading and keeping
PORTAL.dsteps = (function () {
  var ID = /^s[a-z0-9]{1,8}$/;
  function C() { return PORTAL.canvas; }
  function max() { return C() && C().LIMITS ? C().LIMITS.steps : 9; }
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function strip(s) {
    if (!isObj(s) || !C()) return null;
    var q = C().obj({ k: "steps", x: 0, y: 0, w: 6, h: 0.4, steps: s.steps, num: s.num, font: s.font, pt: s.pt, out: s.out, tm: s.tm, play: s.play, s: s.s, by: s.by, mc: s.mc, rp: s.rp, r0: s.r0, rs: s.rs, sc: s.sc }, "slide");      // the slide's strip's own cleaning
    if (!q || !Array.isArray(q.steps) || !q.steps.length) return null;
    var o = { steps: q.steps }; ["num", "font", "pt", "out", "tm", "play", "s", "by", "mc", "rp", "r0", "rs", "sc"].forEach(function (k) { if (q[k] !== undefined) o[k] = q[k]; });      // Play the flow and its seconds (plan step ST4); each step's own seconds and note ride on `steps`
    return o;
  }
  // how a tile comes in on its step and goes out after it (plan step ST1): the canvas's own cleaning; a tile takes all eight ways
  // (plan step OL-3: letters one by one and an outline drawn too)
  function enter(se) { return C() && C().enterClean ? C().enterClean(se, "tile") || null : null; }
  function ids(s) { return s && Array.isArray(s.steps) ? s.steps.map(function (x) { return x.id; }) : []; }
  function shows(list, order) {
    var out = (Array.isArray(list) ? list : []).filter(function (x, i, a) { return typeof x === "string" && ID.test(x) && a.indexOf(x) === i; });
    if (Array.isArray(order)) out = order.filter(function (id) { return out.indexOf(id) >= 0; });
    out = out.slice(0, max());
    return out.length ? out : null;
  }
  function copy(v) { return JSON.parse(JSON.stringify(v)); }
  // the arrangement after a change: its items copied, each tile's `shows` as the strip now says, the strip kept or gone
  function out(arr, items, s) {
    var o = {}; Object.keys(arr || {}).forEach(function (k) { if (k !== "items" && k !== "steps") o[k] = arr[k]; });
    var st = strip(s), order = ids(st);
    o.items = (items || []).map(function (it) { var c = {}; Object.keys(it || {}).forEach(function (k) { if (k !== "shows" && k !== "se" && k !== "pk") c[k] = it[k]; }); var sh = st ? shows(it && it.shows, order) : null; if (sh) { c.shows = sh; var se = enter(it && it.se); if (se) c.se = se; var pk = C() && C().partClean ? C().partClean(it && it.pk, sh) : undefined; if (pk) c.pk = pk; } return c; });
    if (st) o.steps = st;
    return o;
  }
  function sig(arr) { return JSON.stringify([(arr && arr.items || []).map(function (it) { return [it.id, it.shows || null, it.se || null, it.pk || null]; }), arr && arr.steps || null]); }      // `se`: how a tile comes in and goes out (plan step ST1)
  function done(arr, next) { return sig(arr) === sig(next) ? arr : next; }
  function tidy(arr) { arr = arr || {}; return out(arr, arr.items, arr.steps); }
  function thing(arr) {
    var s = strip(arr && arr.steps); if (!s) return null;
    var q = copy(s); q.id = "steps"; q.k = "steps"; q.tile = 1; return q;
  }
  function of(it) { var o = {}; if (!isObj(it)) return o; var sh = shows(it.shows); if (sh) { o.shows = sh; var se = enter(it.se); if (se) o.se = copy(se); if (isObj(it.pk)) o.pk = copy(it.pk); } return o; }
  function keep(arr, s, tiles) {
    arr = arr || {};
    var items = (arr.items || []).map(function (it) {
      var v = it && isObj(tiles) ? tiles[it.id] : null; if (!isObj(v)) return it;
      var c = {}; Object.keys(it).forEach(function (k) { c[k] = it[k]; });
      ["shows", "se", "pk"].forEach(function (k) { if (v[k] != null) c[k] = v[k]; else delete c[k]; });
      return c;
    });
    return done(arr, out(arr, items, isObj(s) ? s : null));
  }
  function chips(arr, at) {
    var s = strip(arr && arr.steps); if (!s) return [];
    var order = ids(s), k = order.indexOf(at);
    return s.steps.map(function (x, i) {
      var n = (arr.items || []).filter(function (it) { return it && !it.hide && (shows(it.shows) || []).indexOf(x.id) >= 0; }).length, o = { id: x.id, i: i, mark: C().stepMark(i, s.num), n: n, on: i === k, done: k > i };
      if (x.name) o.name = x.name; if (x.c) o.c = x.c; return o;
    });
  }
  function show(arr, at, now) {
    var s = strip(arr && arr.steps), order = ids(s), items = (arr && arr.items || []).filter(function (it) { return it && !it.hide; });
    var r = C().step({ order: order, things: items.map(function (it) { var t = { id: it.id }, sh = shows(it.shows, order), se = sh ? enter(it.se) : null; if (sh) t.shows = sh; if (se && se["in"]) t.en = 1; if (se && se.out) t.ex = 1; return t; }), at: at, out: s ? s.out : "dim" });
    var tab = now == null ? "" : String(now), T = PORTAL.tabs, ts = T ? T.list(items, arr && arr.tabs) : [];
    if (r.at && ts.length) {
      var mine = items.filter(function (it) { return r.ways[it.id] === "lit"; });
      if (mine.length && !mine.some(function (it) { return (it.tab || "") === tab; })) tab = T.show(ts, mine[0].tab || "");
    }
    r.tab = tab; return r;
  }
  // (a spotlight step's light on a dashboard is the spotlight's own rule since plan step AF-B3: PORTAL.spotlight.round, asked by the
  // canvas's `stepShow` with the step's tiles as they stand; `spot` is deleted)
  return { strip: strip, shows: shows, tidy: tidy, thing: thing, of: of, keep: keep, enter: enter, chips: chips, show: show, max: max };
})();
