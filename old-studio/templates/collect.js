// Collect while reading (PORTAL.collect; step OL-SD of docs/plan-editor.md, section 17; the owner's observation 286, chosen idea 2: "a
// Collect pin on every tile, a floating basket that follows the reader"): the pure rules of the basket and where it is kept. Values in,
// values out; the only browser call is the one name it is kept under. The engine's tile (`lib/widgets/heads.js`: a row of its three
// dots), a slide's chart (`editor/pane.js`) and the shell's basket (`shell/basket.js`) ask them; tools/check-collect.mjs checks them.
//
// A piece is what lands anywhere (PORTAL.sendto.land's shape, without a place): { from (the page that draws it), std (one of that
// page's own tiles, by its id) | kpi (a chart, by its description), name, at (the page it was collected on) }. The basket is a list of
// pieces in the order collected, each once, forty at most, and one choice: whether it is emptied once it was used.
//   clean(raw) -> { list, keep }           what is kept, made safe (anything else is dropped)
//   has(b, piece), add(b, piece) -> { b, added, full }, drop(b, piece) -> b, empty(b) -> b, keeping(b, on) -> b
//   pages(b) -> how many pages the pieces were collected on;  says(b) -> "5 from 3 dashboards"
//   tile(piece, id) -> the piece as a tile of a dashboard or a slide ({ id, type: "far", from, std | kpi, name, size })
//   read() -> the basket of this browser;  keep(b) (tells `portal:basket`);  count(), holds(piece): the same, asked cheaply at every drawing
(function () {
  var P = (window.PORTAL = window.PORTAL || {});
  var MAX = 40;
  function text(v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function okKey(k) { return /^[a-z0-9][a-z0-9-]{0,60}$/.test(String(k || "")); }
  function one(p) {
    if (!p || typeof p !== "object" || Array.isArray(p) || !okKey(p.from)) return null;
    var o = { from: String(p.from) };
    if (/^[\w-]{1,40}$/.test(String(p.std || ""))) o.std = String(p.std);
    else if (p.kpi && typeof p.kpi === "object" && !Array.isArray(p.kpi)) {
      var k = ""; try { k = JSON.stringify(p.kpi); } catch (e) { return null; } if (k.length > 6000) return null;
      o.kpi = JSON.parse(k); ["id", "tab", "at", "over", "hide", "shows", "se", "pk"].forEach(function (f) { delete o.kpi[f]; });
    } else return null;
    var n = text(p.name, 80); if (n) o.name = n;
    if (okKey(p.at)) o.at = String(p.at);
    return o;
  }
  function sig(p) { return p.from + "\u0001" + (p.std ? "s" + p.std : "k" + JSON.stringify(p.kpi)); }
  function clean(raw) {
    var l = raw && typeof raw === "object" && Array.isArray(raw.list) ? raw.list : [], seen = {}, out = [];
    l.forEach(function (x) { var p = one(x); if (!p || out.length >= MAX) return; var s = sig(p); if (seen[s]) return; seen[s] = 1; out.push(p); });
    return { list: out, keep: raw && raw.keep ? 1 : 0 };
  }
  function has(b, p) { var q = one(p); if (!q) return false; var s = sig(q); return clean(b).list.some(function (x) { return sig(x) === s; }); }
  function add(b, p) {
    var c = clean(b), q = one(p); if (!q || has(c, q)) return { b: c, added: false, full: false };
    if (c.list.length >= MAX) return { b: c, added: false, full: true };
    c.list.push(q); return { b: c, added: true, full: false };
  }
  function drop(b, p) { var c = clean(b), q = one(p); if (!q) return c; var s = sig(q); c.list = c.list.filter(function (x) { return sig(x) !== s; }); return c; }
  function empty(b) { var c = clean(b); c.list = []; return c; }
  function keeping(b, on) { var c = clean(b); c.keep = on ? 1 : 0; return c; }
  function pages(b) { var at = {}; clean(b).list.forEach(function (x) { at[x.at || x.from] = 1; }); return Object.keys(at).length; }
  function says(b) { var n = clean(b).list.length, m = pages(b); return n + " from " + m + (m === 1 ? " dashboard" : " dashboards"); }
  function tile(p, id) {
    var q = one(p); if (!q) return null;
    var o = { id: String(id || ""), type: "far", from: q.from, size: "w6" };
    if (q.std) { o.std = q.std; if (q.name) o.name = q.name; } else { o.kpi = q.kpi; if (q.kpi.size && /^w(3|4|5|6|8|9|12)$/.test(String(q.kpi.size))) o.size = q.kpi.size; delete o.kpi.size; }
    return o;
  }
  // what is kept, read once and held until it changes: packages/ground-keeping, collect-read-kept.ts. The browser's small store is asked for each time, and the page is told here
  var KEPT = P.cutKeepingAppAlone.basketKept({ small: function () { return localStorage; }, clean: clean, one: one, sig: sig, told: function () { document.dispatchEvent(new CustomEvent("portal:basket")); } });
  P.collect = { KEY: KEPT.KEY, MAX: MAX, clean: clean, count: KEPT.count, holds: KEPT.holds, has: has, add: add, drop: drop, empty: empty, keeping: keeping, pages: pages, says: says, tile: tile, read: KEPT.read, keep: KEPT.keep };
})();
