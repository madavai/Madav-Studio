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
  var KEY = "portal.basket", MAX = 40;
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
  // read once and kept until what is kept changes (a tile asks at every drawing: the common case, an empty basket, costs one look)
  var RAW = null, HELD = null, SIGS = null;
  function read() {
    var raw = ""; try { raw = localStorage.getItem(KEY) || ""; } catch (e) { raw = ""; }
    if (raw === RAW && HELD) return { list: HELD.list.slice(), keep: HELD.keep };
    try { HELD = clean(raw ? JSON.parse(raw) : null); } catch (e) { HELD = clean(null); }
    RAW = raw; SIGS = {}; HELD.list.forEach(function (x) { SIGS[sig(x)] = 1; });
    return { list: HELD.list.slice(), keep: HELD.keep };
  }
  function count() { var raw = ""; try { raw = localStorage.getItem(KEY) || ""; } catch (e) { raw = ""; } if (!raw) return 0; if (raw !== RAW || !HELD) read(); return HELD.list.length; }
  function holds(p) { if (!count()) return false; var q = one(p); return !!q && !!SIGS[sig(q)]; }
  function keep(b) {
    var c = clean(b);
    try { if (c.list.length || c.keep) localStorage.setItem(KEY, JSON.stringify(c)); else localStorage.removeItem(KEY); } catch (e) { return false; }
    try { document.dispatchEvent(new CustomEvent("portal:basket")); } catch (e) {}
    return true;
  }
  P.collect = { KEY: KEY, MAX: MAX, clean: clean, count: count, holds: holds, has: has, add: add, drop: drop, empty: empty, keeping: keeping, pages: pages, says: says, tile: tile, read: read, keep: keep };
})();
