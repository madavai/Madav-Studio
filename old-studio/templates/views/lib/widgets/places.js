/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: places
*/
// A tile's place on a dashboard, as values (plan step U4; the owner's observation 91: "one way of placing (free with smart guides and
// same-size snapping on dashboards too, "Snap to columns" kept as a choice)"; rules first, observation 108). Nothing here names a screen
// or touches a page: values in, values out. The engine measures its grid once (`geo`) and asks these rules where a tile stands in
// pixels, where a box in pixels lands, what a moved tile lands on and which way the tiles are laid; where it lines up is the canvas's
// one rule, PORTAL.canvas.snap, asked on the boxes these give.
//
//   A place `at` is [column, row, columns wide, rows high] on twelve columns and rows of one height. With "Snap to columns" on, a
//   gesture lands on whole columns and rows; off, it lands free, kept to a quarter of a column and of a row (FINE): a dashboard with
//   such a place is drawn on a grid four times finer, which lays every whole place exactly where it stood.
//
//   clean(a)              a kept place made safe: quarters, at least 2 columns wide and 1 row high, inside the twelve columns; else null
//   fine(items)           whether a dashboard is drawn on the finer grid (one of its places is not whole): 4, else 1
//   span(a, f)            the grid's lines of a place on a grid `f` times finer: { col: "c / span w", row: "r / span h" }
//   box(a, G)             a place as a box in pixels on a grid measured as G { pitch, gap, rg, st, f } (`st`: where each of the grid's
//                         row tracks starts, `f` its fineness; a row past the measured ones is `rowh` high)
//   at(b, G, o)           where a box lands: o { step: 1 | 0.25, keep: [w, h] (a move: the size stays), edges } -> a clean place
//   settle(list, id, a, over)  one tile put at a place among those showing ([{ id, at, over? }]): every other keeps its place and what it
//                         lands on moves down (tiles never lie on each other); laid over (`over`), it pushes nothing. A new list.
//   apart(list)           tiles that two tabs of the browser put in one place (step HF13): in the order they are read each stands where it is, or under
//                         the one it would lie on; the same list, however ordered, gives the same places. A new list
//   close(list, id, a)    the tiles of a tab closed up after an act of the person (step FX23, observation 490: "The space should be adjusted by
//                         the system"): `list` [{ id, at, over?, wide? }] as they stood, the tile in hand (`id`, "" none) at the place it is
//                         given (`a`; none: where it stands). It keeps that place, or stands under a tile whose middle it was let go past and in the row of one it was let go over before it; every
//                         other, in the order they are read (row, then column), takes the first free place from the top that it fits, so a tile
//                         passes one before it only into a hole that one does not fit; nothing passes a tile that is `wide` (as wide as the page and
//                         no chart: a head, a section, a block); then every band empty across the page goes, the tile in hand coming up with the
//                         rest. No tile changes its size. A tile laid over others (`over`) goes with the tile it lies on, also as it is laid there.
//                         A new list
//   fill(list, id)        the same in rows, where a tile has a width alone: [{ id, w, wide? }] in their order -> the ids in the order that leaves
//                         no room in a row that a following tile fits; the tile in hand is never pulled up past another
//   stand(list)           how a tab's tiles stand, as one short word (step WK-A; the owner on FX23: a tile shown again stands where it stood):
//                         `list` [{ id, hide?, w, at?, over? }] in the order they are kept. The same word: the same tiles, hidden or shown, in the
//                         same order, of the same widths and at the same places
//   stood(before, after)  what a hide keeps so that the eye pressed again puts everything back: the tiles of the tab as they stood before
//                         the hide and as the hide and the closing up left them -> { n: stand(after), o: for each tile of before its number
//                         among those of after, a?: their places before, v?: which of them lay over others }; null where the two are not the same tiles
//   back(kept, now)       the eye pressed again: where the tiles stand now exactly as the hide left them (`n`), the tiles as they stood before
//                         it, [{ id, at?, over? }] in the order they are kept; where anything changed in between, null (they close up as ever)
//   kept(raw, items)      what a dashboard keeps of it, { a hidden tile's id: what `stood` gave }, made safe against the tiles there are
//                         (`items` [{ id, hide?, tab? }]): only for a tile that is there and hidden, the numbers a full order of its tab; else null
//   nudge(a, way, step)   an arrow: the place one step left, right, up or down (way "l" | "r" | "u" | "d"), kept inside the columns
//   free(items, size)     where a tile of `size` [w, h] added by one press lands (plan step U15f, observation 136): the first place, row by
//                         row from the top and column by column from the left, where it meets no tile of `items` ([{ at }], the tab shown);
//                         a clean place. The slide's own first free place is the editing screen's `freeAt`, by the same reading order.
//   way(items)            how a dashboard's tiles are laid: "canvas" (one has a place) or "rows"
//   toRows(items, seat)   the canvas back to rows: in the order they stood (row, then column), every place let go. A new list.
//   toCanvas(items, map)  rows to a canvas: each tile at the place it has on the screen (`map` by id). A new list.
PORTAL.places = (function () {
  var FINE = 4, COLS = 12, MAXR = 400, MAXH = 40;
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function q(v, st) { st = st || 1 / FINE; return Math.round(Math.round(v / st) * st * 1e6) / 1e6; }
  function clean(a) {
    if (!Array.isArray(a) || a.length !== 4) return null;
    var c = q(+a[0]), r = q(+a[1]), w = q(+a[2]), h = q(+a[3]);
    return [c, r, w, h].every(fin) && c >= 1 && w >= 2 && c + w <= COLS + 1 && r >= 1 && r <= MAXR && h >= 1 && h <= MAXH ? [c, r, w, h] : null;
  }
  function whole(a) { return a.every(function (v) { return Math.abs(v - Math.round(v)) < 1e-9; }); }
  function fine(items) { return (Array.isArray(items) ? items : []).some(function (it) { var a = it && clean(it.at); return a && !whole(a); }) ? FINE : 1; }
  function span(a, f) { f = f || 1; return { col: Math.round((a[0] - 1) * f + 1) + " / span " + Math.round(a[2] * f), row: Math.round((a[1] - 1) * f + 1) + " / span " + Math.round(a[3] * f) }; }
  // where a row line stands: `t` rows down from the top (a fraction between two measured tracks lies in proportion between them)
  function rowY(G, t) {
    var f = G.f || 1, st = G.st || [], k = t * f, i = Math.floor(k + 1e-9), pitch = ((fin(G.rowh) ? G.rowh : 56) + (G.rg || 0)) / f;
    var y = i < st.length ? st[i] : (st.length ? st[st.length - 1] : 0) + (i - Math.max(0, st.length - 1)) * pitch;
    var y2 = i + 1 < st.length ? st[i + 1] : y + pitch;
    return y + (k - i) * (y2 - y);
  }
  function box(a, G) {
    var P = G.pitch, x = (a[0] - 1) * P, y = rowY(G, a[1] - 1);
    return { x: x, y: y, w: a[2] * P - G.gap, h: rowY(G, a[1] - 1 + a[3]) - (G.rg || 0) - y };
  }
  // the row line nearest a height in pixels, on the step
  function rowNear(G, y, step) {
    var best = 0, bd = Infinity, n = Math.round(MAXR / step), lim = Math.max(1, ((G.st || []).length / (G.f || 1)) / step + 40);
    for (var k = 0; k <= Math.min(n, lim); k++) { var d = Math.abs(rowY(G, k * step) - y); if (d < bd) { bd = d; best = k * step; } else if (rowY(G, k * step) > y + 400) break; }
    return best;
  }
  function at(b, G, o) {
    o = o || {}; var step = o.step === 1 ? 1 : 1 / FINE, P = G.pitch, keep = Array.isArray(o.keep) ? o.keep : null;
    var c0 = q(b.x / P, step), c1 = q((b.x + b.w + G.gap) / P, step), r0 = rowNear(G, b.y, step), r1 = rowNear(G, b.y + b.h + (G.rg || 0), step);
    if (!keep) { c0 = Math.max(0, c0); c1 = Math.min(COLS, c1); r0 = Math.max(0, r0); }      // a side pulled past the columns or above the first row stops there
    var w = keep ? keep[0] : c1 - c0, h = keep ? keep[1] : r1 - r0, ed = String(o.edges || "");
    if (!keep && ed) {                                                // a side the handle does not move stays where it stood
      if (ed.indexOf("w") >= 0 && w < 2) { c0 = c1 - 2; w = 2; }
      if (ed.indexOf("n") >= 0 && h < 1) { r0 = r1 - 1; h = 1; }
    }
    w = Math.max(2, Math.min(COLS, w)); h = Math.max(1, Math.min(MAXH, h));
    var c = Math.max(1, Math.min(COLS + 1 - w, c0 + 1)), r = Math.max(1, Math.min(MAXR, r0 + 1));
    return clean([c, r, w, h]);
  }
  function hit(a, b) { var e = 1e-9; return a[0] < b[0] + b[2] - e && b[0] < a[0] + a[2] - e && a[1] < b[1] + b[3] - e && b[1] < a[1] + a[3] - e; }
  // several tiles put at once (step PC1b, B9): `id` a list of ids and `a` their places by id, in `settle` and `close` alike: each keeps the place it is given, the others make room
  function held(all, id, a) { return all.filter(function (o) { if (id.indexOf(o.id) < 0) return false; var p = clean((a || {})[o.id]); if (p) o.at = p; delete o.over; return true; }); }
  function settle(list, id, a, over) {
    var all = (Array.isArray(list) ? list : []).filter(function (it) { return it && it.id && clean(it.at); }).map(function (it) { var o = { id: it.id, at: clean(it.at).slice() }; if (it.over) o.over = 1; return o; });
    var many = Array.isArray(id) ? held(all, id, a) : null, me = many ? null : all.filter(function (it) { return it.id === id; })[0], pa = clean(a); if (!many && (!me || !pa)) return all;
    if (!many) { me.at = pa; if (over) { me.over = 1; return all; } delete me.over; }
    var fixed = many ? many.slice() : [me], rest = all.filter(function (it) { return fixed.indexOf(it) < 0; }).sort(function (x, y) { return x.at[1] - y.at[1] || x.at[0] - y.at[0]; });
    rest.forEach(function (o) { if (o.over) return; var again = true; while (again) { again = false; fixed.forEach(function (f) { if (hit(o.at, f.at)) { o.at[1] = f.at[1] + f.at[3]; again = true; } }); } fixed.push(o); });
    return all;
  }
  function apart(list) {
    var all = (Array.isArray(list) ? list : []).filter(function (it) { return it && it.id && clean(it.at); }).map(function (it) { var o = { id: it.id, at: clean(it.at) }; if (it.over) o.over = 1; return o; }), fixed = [];
    all.filter(function (o) { return !o.over; }).sort(function (x, y) { return x.at[1] - y.at[1] || x.at[0] - y.at[0] || (x.id < y.id ? -1 : 1); }).forEach(function (o) {
      for (var on = true; on;) { on = false; fixed.forEach(function (f) { if (hit(o.at, f.at)) { o.at[1] = f.at[1] + f.at[3]; on = true; } }); } fixed.push(o);
    });
    return all;
  }
  function close(list, id, a) {
    var was = {}, all = (Array.isArray(list) ? list : []).filter(function (it) { return it && it.id && clean(it.at); }).map(function (it) { var o = { id: it.id, at: clean(it.at) }; was[it.id] = o.at; if (it.over) o.over = 1; if (it.wide) o.wide = 1; return o; });
    var many = Array.isArray(id) ? held(all, id, a) : null, me = many ? null : all.filter(function (o) { return o.id === id; })[0] || null, pa = clean(a); if (me && pa) me.at = pa;
    if (me && !me.over) for (var n = 0, on1 = true; on1 && n < all.length; n++) { on1 = false; all.forEach(function (o) { if (o !== me && !o.over && hit(o.at, me.at) && o.at[1] + o.at[3] / 2 <= me.at[1]) { me.at = [me.at[0], o.at[1] + o.at[3], me.at[2], me.at[3]]; on1 = true; } }); }      // let go past the middle of a tile: it stands under it
    // let go before its middle, a tile moved or new takes the top of the one it lies on: dropped into a row it stands in that row
    if (me && !me.over && pa && was[id][2] === pa[2] && was[id][3] === pa[3]) me.at[1] = all.reduce(function (r, o) { return o !== me && !o.over && hit(o.at, me.at) ? Math.min(r, o.at[1]) : r; }, me.at[1]);
    var flow = all.filter(function (o) { return !o.over; }).sort(function (x, y) { return x.at[1] - y.at[1] || x.at[0] - y.at[0] || mine(y) - mine(x); }), put = many ? many.slice() : me && !me.over ? [me] : [], floor = 1, deep = 1;
    function mine(o) { return o === me || (!!many && many.indexOf(o) >= 0); }
    function foot(o) { return o.at[1] + o.at[3]; }
    function first(o) {                                               // the rows and columns a tile can start at: the top, and where one already placed ends
      var w = o.at[2], hh = o.at[3], R = [floor].concat(put.map(foot)).filter(function (r) { return r >= floor; }).sort(function (x, y) { return x - y; }), C = [1].concat(put.map(function (t) { return t.at[0] + t.at[2]; })).filter(function (c) { return c + w <= COLS + 1; }).sort(function (x, y) { return x - y; });
      for (var i = 0; i < R.length; i++) for (var j = 0; j < C.length; j++) { var b = [C[j], R[i], w, hh]; if (!put.some(function (t) { return hit(b, t.at); })) return b; }
      return o.at;
    }
    flow.forEach(function (o) {
      if (!mine(o)) { if (o.wide) floor = Math.max(floor, deep); o.at = first(o); put.push(o); }
      deep = Math.max(deep, foot(o)); if (o.wide) floor = Math.max(floor, foot(o));
    });
    var end = 1, up = 0;                                              // the bands empty across the page
    flow.sort(function (x, y) { return x.at[1] - y.at[1]; }).forEach(function (o) { var r = o.at[1]; if (r > end) up += r - end; end = Math.max(end, r + o.at[3]); o.at = [o.at[0], r - up, o.at[2], o.at[3]]; });
    all.forEach(function (o) {
      if (!o.over) return; var on = null, most = 0;
      flow.forEach(function (t) { var p = was[t.id], ar = Math.max(0, Math.min(o.at[0] + o.at[2], p[0] + p[2]) - Math.max(o.at[0], p[0])) * Math.max(0, Math.min(o.at[1] + o.at[3], p[1] + p[3]) - Math.max(o.at[1], p[1])); if (ar > most) { most = ar; on = t; } });
      if (on) o.at = [Math.max(1, Math.min(COLS + 1 - o.at[2], o.at[0] + on.at[0] - was[on.id][0])), Math.max(1, o.at[1] + on.at[1] - was[on.id][1]), o.at[2], o.at[3]];
    });
    return all;
  }
  function fill(list, id) {
    var rest = (Array.isArray(list) ? list : []).slice(), out = [], left = COLS;
    while (rest.length) {
      var j = 0; while (j < rest.length && (rest[j].w > left || (j && [].concat(id).indexOf(rest[j].id) >= 0))) { if (rest[j].wide) j = rest.length; else j++; }
      if (j >= rest.length) { left = COLS; j = 0; }
      left -= rest[j].w; out.push(rest.splice(j, 1)[0].id); if (left <= 0) left = COLS;
    }
    return out;
  }
  // tiles that fill the page's twelve columns side by side (B10): `n` of them -> their widths, whole columns, the wider ones first; more than six go on in a row of their own -> [[widths], ...]
  function shares(n) { var rows = Math.ceil(n / 6), out = []; for (var r = 0; r < rows; r++) { var k = Math.floor(n / rows) + (r < n % rows ? 1 : 0), w = Math.floor(COLS / k), l = []; for (var i = 0; i < k; i++) l.push(w + (i < COLS - w * k ? 1 : 0)); out.push(l); } return out; }
  function nudge(a, way, step) {
    var p = clean(a); if (!p) return null; step = step >= 1 ? Math.round(step) : 1 / FINE;
    var d = { l: [-step, 0], r: [step, 0], u: [0, -step], d: [0, step] }[way]; if (!d) return p;
    return clean([Math.max(1, Math.min(COLS + 1 - p[2], p[0] + d[0])), Math.max(1, Math.min(MAXR, p[1] + d[1])), p[2], p[3]]) || p;
  }
  function free(items, size) {
    var w = Math.max(2, Math.min(COLS, Math.round(+(size || [])[0] || 6))), hh = Math.max(1, Math.min(MAXH, Math.round(+(size || [])[1] || 4)));
    var taken = (Array.isArray(items) ? items : []).map(function (it) { return it && clean(it.at); }).filter(Boolean);
    for (var r = 1; r <= MAXR; r++) for (var c = 1; c + w <= COLS + 1; c++) { var a = [c, r, w, hh]; if (!taken.some(function (t) { return hit(a, t); })) return a; }
    return clean([1, MAXR, w, 1]);
  }
  // ---- a tile shown again stands where it stood (step WK-A, the full walk's fault A3; the owner, 24 December 2026, on step FX23: a hide
  // keeps how the tab's tiles stood, and the eye pressed again puts exactly that back where nothing else changed in between)
  function word(o) { var a = clean(o.at); return String(o.id) + (o.hide ? "-" : "+") + (a ? a.join(",") + (o.over ? "o" : "") : "w" + (+o.w || 0)); }
  function stand(list) {
    var s = (Array.isArray(list) ? list : []).filter(Boolean).map(word).join("|"), h1 = 5381, h2 = 52711, i, c;
    for (i = 0; i < s.length; i++) { c = s.charCodeAt(i); h1 = ((h1 << 5) + h1 + c) | 0; h2 = ((h2 << 5) - h2 + c * 31) | 0; }
    return ("0000000" + (h1 >>> 0).toString(16)).slice(-8) + ("0000000" + (h2 >>> 0).toString(16)).slice(-8);
  }
  function stood(before, after) {
    before = (Array.isArray(before) ? before : []).filter(Boolean); after = (Array.isArray(after) ? after : []).filter(Boolean);
    var of = {}, o, out; after.forEach(function (x, i) { of[x.id] = i; });
    o = before.map(function (x) { return of[x.id]; });
    if (!before.length || before.length !== after.length || o.some(function (j) { return j === undefined; }) || Object.keys(of).length !== after.length) return null;
    out = { n: stand(after), o: o };
    if (before.some(function (x) { return clean(x.at); })) { out.a = before.map(function (x) { return clean(x.at) || 0; }); if (before.some(function (x) { return x.over; })) out.v = before.map(function (x) { return x.over ? 1 : 0; }); }
    return out;
  }
  function order(o, n) { var seen = {}; return Array.isArray(o) && o.length === n && o.every(function (j) { var ok = j === (j | 0) && j >= 0 && j < n && !seen[j]; seen[j] = 1; return ok; }); }
  function back(kept, now) {
    now = (Array.isArray(now) ? now : []).filter(Boolean);
    if (!kept || typeof kept !== "object" || kept.n !== stand(now) || !order(kept.o, now.length)) return null;
    return kept.o.map(function (j, k) { var x = { id: now[j].id }, a = Array.isArray(kept.a) ? clean(kept.a[k]) : null; if (a) { x.at = a; if (Array.isArray(kept.v) && kept.v[k]) x.over = 1; } return x; });
  }
  function kept(raw, items) {
    var out = {}, by = {}, tabs = {};
    (Array.isArray(items) ? items : []).forEach(function (it) { if (!it || typeof it.id !== "string") return; by[it.id] = it; var t = String(it.tab || ""); tabs[t] = (tabs[t] || 0) + 1; });
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
    Object.keys(raw).forEach(function (id) {
      var it = Object.prototype.hasOwnProperty.call(by, id) ? by[id] : null, q = raw[id], n, x; if (!it || !it.hide || !q || typeof q !== "object") return;
      n = tabs[String(it.tab || "")];
      if (!/^[0-9a-f]{16}$/.test(q.n) || !order(q.o, n)) return;
      x = { n: q.n, o: q.o.slice() };
      if (Array.isArray(q.a) && q.a.length === n) { x.a = q.a.map(function (a) { return clean(a) || 0; }); if (Array.isArray(q.v) && q.v.length === n && q.v.some(Boolean)) x.v = q.v.map(function (v) { return v ? 1 : 0; }); }
      out[id] = x;
    });
    return Object.keys(out).length ? out : null;
  }
  function way(items) { return (Array.isArray(items) ? items : []).some(function (it) { return it && clean(it.at); }) ? "canvas" : "rows"; }
  function copy(x) { return JSON.parse(JSON.stringify(x)); }
  function toRows(items, seat) {
    seat = seat || {};
    var key = function (it) { var a = clean(it.at) || clean(seat[it.id]); return a ? a[1] * 100 + a[0] : 1e9; };
    return (Array.isArray(items) ? items : []).map(function (it, i) { return { it: copy(it), i: i, k: key(it) }; }).sort(function (x, y) { return x.k - y.k || x.i - y.i; }).map(function (x) { delete x.it.at; delete x.it.over; return x.it; });
  }
  function toCanvas(items, map) {
    map = map || {};
    return (Array.isArray(items) ? items : []).map(function (it) { var o = copy(it), a = clean(map[it.id]); if (a) o.at = a; return o; });
  }
  return { FINE: FINE, free: free, clean: clean, fine: fine, span: span, box: box, at: at, settle: settle, apart: apart, close: close, fill: fill, shares: shares, nudge: nudge, way: way, toRows: toRows, toCanvas: toCanvas, stand: stand, stood: stood, back: back, kept: kept };
})();
