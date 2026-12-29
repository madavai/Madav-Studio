/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: tables
*/
// A table on a dashboard as on a slide (plan step U3b; the owner's observation 110: "We agreed to have the same as the slide with table
// insert with mouse drag and drop and all of its capabilities on the right panel"; rules first, observation 108). Nothing here names a
// screen or touches a page: values in, values out, so a slide and a dashboard ask the same rules.
//
//   NEW                     a table placed by a click: [rows, columns], three by three
//   drawn(box, unit, lim)   a drawn place to a table: `box` { w, h } (null or nothing: a click), `unit` { row, col } how high a row and how
//                           wide a column stand in the box's own unit (a slide's inches, a dashboard's pixels), `lim` { rows, cols } the
//                           most a table holds (60 and 12) -> { rows, cols, over } (`over`: the place held more than a table can, so
//                           what is beyond was left out); as many rows and columns as the place holds, at least one of each
//   inPlace(tb)             a dashboard tile's table (its `tb`, the canvas's table) as the one thing of the canvas it is typed on in place:
//                           at the canvas's corner, never hidden; every other value as kept (its cells, look, filters, formats, formulas,
//                           tools) -> a new table
//   kept(q, was)            the table typed in place back as the tile keeps it: every value as it now stands, its place on the tile's own
//                           canvas and its being hidden as the tile kept them (`was`; none: where a table made for a tile stands) -> a new
//                           table. kept(inPlace(tb), tb) is tb, whole
//   same(a, b)              whether two tables are the same value (what a tile keeps against what is typed in place)
//
// Every table capability of a slide on a dashboard, one engine (plan step U3c; the owner's observation 112: "every capability of the
// table and its related topics that are available in the slide, in the dashboard... It should be the same engine"):
//   actions()               the actions on a table, in order: ONE list for a slide and a dashboard's tile (step AF-E1; the audit's
//                           finding F3, row 13; the owner's observation 326: "a table of one's own's actions (both)"). The second
//                           allowance table that stood here (`OWN`, `TILE`, `cards`) is deleted: what a place may not show is asked of
//                           the core engine's table where it is offered ("fd", its filters filter the page: the row `filt`; a click on
//                           it: the row `when`), and what a grid has by nature (a tile's size, no order) is the one card table's
//   has(k)                  whether a table has action k
//   tofilt(tb, fl, dims)    its filters as the page's ("fd"): a column whose heading names one of the page's groupings (`dims`:
//                           [{ key, label }], any capitals; never the months) -> [{ dim, want (the values kept, in small letters),
//                           vals (as typed) }]; `want` and `vals` null where that column has no filter of values (the grouping's
//                           filter is taken off). One rule for a dashboard's tile and a slide's table
//   link(o)                 a linked chart's values made safe: { tb (the table it follows: on a slide the table's id, on a dashboard the
//                           table tile's id), lf (its form), lt (its title), c1 (its colour) } -> the values, or null
//   linkGet(lk, hid, k)     one value of a linked chart's panel ("form", "title", "hide": its table hidden, `hid`) -> its value
//   linkPut(lk, k, v)       one value of its panel written ("form", "title", "colour") -> the values as they then stand
//   beside(q, room)         where a linked chart stands on a slide: to its table's right where the slide has room, else under it, else over
//                           its lower right; `q` the table's { x, y, w, h }, `room` the slide's { w, h } in inches -> { x, y, w, h }
//   linkTile(t, id, cols)   the linked chart of a dashboard's table tile `t`: a tile of its own, `id`, beside it (the next in its tab's
//                           order; on a free canvas to its right where the `cols` columns have room, else under it), as wide -> a tile
//   linkObjs(lk, tb, box)   what a linked chart tile draws: the canvas's own table (`tb`, hidden, at the corner) and the canvas's own chart
//                           that names it, of `box` { w, h } inches -> [table, chart] ([chart] where the table is gone: it says so); the canvas draws the chart from the table's figures
//                           and filters as on a slide (`tfigs`)
//
// A table with room round it on a dashboard's tile (plan step U15f; the owner's observation 136: "leave enough space on the left, top,
// bottom, and right so it's user-friendly"):
//   inset(o)                where a table stands on its tile, in pixels: { pad, head, gap, top, side, bottom } -- the tile's own padding on
//                           every side (`pad`), above the table a row as high as a control (`head`) that holds its icons and three dots
//                           inside the padding (never on the tile's corner, edge or handles), then the tile's own gap (`gap`); `top` where the table
//                           begins, `side` and `bottom` its room at the sides and under it. `o` { pad, ctl, gap } the house's values
//                           (16, 32, 12 when none are given)
PORTAL.tables = (function () {
  var NEW = [3, 3], AT = { x: 0.5, y: 0.6 };
  function copy(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function pos(v) { return typeof v === "number" && isFinite(v) && v > 0; }
  function drawn(box, unit, lim) {
    lim = lim || {}; var LR = pos(lim.rows) ? Math.floor(lim.rows) : 60, LC = pos(lim.cols) ? Math.floor(lim.cols) : 12;
    if (!box || !pos(box.w) || !pos(box.h) || !unit || !pos(unit.row) || !pos(unit.col)) return { rows: Math.min(NEW[0], LR), cols: Math.min(NEW[1], LC), over: false };
    var r = Math.round(box.h / unit.row), c = Math.round(box.w / unit.col), over = r > LR || c > LC;
    return { rows: Math.max(1, Math.min(LR, r)), cols: Math.max(1, Math.min(LC, c)), over: over };
  }
  function inPlace(tb) {
    if (!tb || typeof tb !== "object" || tb.k !== "table" || !Array.isArray(tb.rows)) return null;
    var q = copy(tb); q.x = 0; q.y = 0; delete q.hide; return q;
  }
  function kept(q, was) {
    if (!q || typeof q !== "object" || q.k !== "table" || !Array.isArray(q.rows)) return null;
    var t = copy(q), w = was && typeof was === "object" ? was : null;
    t.x = w && typeof w.x === "number" ? w.x : AT.x; t.y = w && typeof w.y === "number" ? w.y : AT.y;
    if (w && w.hide) t.hide = w.hide; else delete t.hide;
    return t;
  }
  function same(a, b) { return JSON.stringify(a == null ? null : a) === JSON.stringify(b == null ? null : b); }
  // ---- which actions a place offers (plan step U3c): one list, a place's own at its end
  var ACTS = ["lchart", "chart", "sheet", "dup", "del", "fd"];
  function actions() { return ACTS.slice(); }
  function has(k) { return ACTS.indexOf(k) >= 0; }
  function tofilt(tb, fl, dims) {
    var head = tb && tb.head && Array.isArray(tb.rows) && Array.isArray(tb.rows[0]) ? tb.rows[0].map(function (c) { return String((c && c.t) || "").trim().toLowerCase(); }) : [], out = [];
    (Array.isArray(dims) ? dims : []).forEach(function (d) {
      if (!d || d.key === "month" || !String(d.label || "").trim()) return; var c = head.indexOf(String(d.label).trim().toLowerCase()); if (c < 0) return;
      var f = (Array.isArray(fl) ? fl : []).filter(function (x) { return x && x.c === c && x.k === "v" && Array.isArray(x.v); })[0];
      out.push({ dim: String(d.key), want: f ? f.v.map(function (v) { return String(v).toLowerCase(); }) : null, vals: f ? f.v.map(String) : null });
    });
    return out;
  }
  // ---- a linked chart as values (step N15e's link, one rule for a slide and a dashboard)
  var FORMS = ["columns", "bars", "line", "area", "pie"], ID = /^[\w-]{1,40}$/;
  function words(v, n) { return String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, n); }
  function ink(v) { v = String(v == null ? "" : v); return /^#[0-9a-fA-F]{6}$/.test(v) ? v.toUpperCase() : /^[a-z][a-z0-9]{0,15}$/.test(v) ? v : ""; }
  function link(o) {
    if (!o || typeof o !== "object" || !ID.test(String(o.tb || ""))) return null;
    var l = { tb: String(o.tb) }, lt = words(o.lt, 80), c1 = ink(o.c1);
    if (FORMS.indexOf(o.lf) > 0) l.lf = o.lf; if (lt) l.lt = lt; if (c1) l.c1 = c1;
    return l;
  }
  function linkGet(lk, hid, k) { var l = link(lk) || {}; if (k === "form") return l.lf || "columns"; if (k === "title") return l.lt || ""; if (k === "hide") return hid ? 1 : 0; if (k === "colour") return l.c1 || ""; return undefined; }
  function linkPut(lk, k, v) {
    var l = link(lk); if (!l) return null;
    if (k === "form") { if (FORMS.indexOf(v) > 0) l.lf = v; else delete l.lf; }
    else if (k === "title") { var t = words(v, 80); if (t) l.lt = t; else delete l.lt; }
    else if (k === "colour") { var c = ink(v); if (c) l.c1 = c; else delete l.c1; }
    return l;
  }
  function r2(v) { return Math.round(v * 100) / 100; }
  function beside(q, S) {
    var w = r2(Math.min(6, Math.max(3, q.w * 0.8))), h = r2(Math.min(3.6, Math.max(2.2, q.h))), x, y;
    if (q.x + q.w + 0.25 + w <= S.w - 0.2) { x = q.x + q.w + 0.25; y = q.y; }
    else if (q.y + q.h + 0.25 + h <= S.h - 0.2) { x = q.x; y = q.y + q.h + 0.25; w = r2(Math.min(q.w, Math.max(w, 3))); }
    else { w = r2(Math.min(w, S.w * 0.45)); h = r2(Math.min(h, S.h * 0.5)); x = Math.max(0.2, Math.min(S.w - w - 0.2, q.x + q.w - w)); y = Math.max(0.2, Math.min(S.h - h - 0.2, q.y + q.h - h)); }
    return { x: r2(x), y: r2(y), w: w, h: h };
  }
  function linkTile(t, id, cols) {
    if (!t || typeof t !== "object" || !ID.test(String(t.id || "")) || !ID.test(String(id || ""))) return null;
    var d = { id: String(id), type: "kpi", form: "text", kind: "lchart", title: "", note: "", val: "", size: /^w([1-9]|1[0-2])$/.test(String(t.size || "")) ? t.size : "w6", lk: { tb: String(t.id) } };
    if (t.tab) d.tab = t.tab;
    var a = Array.isArray(t.at) && t.at.length === 4 ? t.at : null, n = +cols > 0 ? +cols : 12;
    if (a) d.at = a[0] + a[2] * 2 <= n + 1 ? [a[0] + a[2], a[1], a[2], a[3]] : [a[0], a[1] + a[3], a[2], a[3]];
    return d;
  }
  function linkObjs(lk, tb, box) {
    var l = link(lk); if (!l) return null;
    var ok = !!tb && typeof tb === "object" && tb.k === "table" && Array.isArray(tb.rows), t = ok ? JSON.parse(JSON.stringify(tb)) : null;
    if (t) { t.x = 0; t.y = 0; t.hide = 1; if (!/^o[a-z0-9]{7}$/.test(String(t.id || ""))) t.id = "otile000"; }
    var tid = t ? t.id : "otile000", W = box && box.w > 0 ? box.w : 6, H = box && box.h > 0 ? box.h : 3.4, c = { k: "chart", id: "olk" + tid.slice(-5), tb: tid, x: 0, y: 0, w: r2(W), h: r2(H) };
    if (l.lf) c.lf = l.lf; if (l.lt) c.lt = l.lt; if (l.c1) c.c1 = l.c1;
    return t ? [t, c] : [c];      // its table gone: the chart alone, which says so
  }
  function inset(o) {
    o = o || {}; var n = function (v, d) { v = +v; return isFinite(v) && v >= 0 && v <= 64 ? v : d; };
    var pad = n(o.pad, 16), head = n(o.ctl, 32), gap = n(o.gap, 12);
    return { pad: pad, head: head, gap: gap, top: pad + head + gap, side: pad, bottom: pad };
  }
  return { NEW: NEW.slice(), inset: inset, drawn: drawn, inPlace: inPlace, kept: kept, same: same, actions: actions, has: has, tofilt: tofilt,
    FORMS: FORMS.slice(), link: link, linkGet: linkGet, linkPut: linkPut, beside: beside, linkTile: linkTile, linkObjs: linkObjs };
})();
