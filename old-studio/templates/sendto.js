// Send to any dashboard; no special My dashboard (plan step U18; the owner's observation 126): the pure rules. Values in, values out; no
// page, no screen, no element and no browser call. The engine's tile (`lib/widgets/heads.js`), a slide's "Put it in a presentation"
// (`shell/decks.js`) and the shell's one-time move (`shell/documents.js`) ask them; tools/check-sendto.mjs checks them, run by
// tests/test_sendto.py.
//
// The owner (14 December 2026): "I should be able to send any KPI from any dashboard to the tile I created on the homepage as new...
// (like we have the send-to option in slides). Let's keep it simple. The separate special My Dashboard is confusing for users."
//
//   PORTAL.sendto.targets(list, here) -> [{ key, name }]
// The one rule of a Send to list, a tile's and a slide's alike: every entry of `list` ({ key, name, has }) in its order, once, but the
// one it stands on (`here`) and one that already holds it (`has`); an entry without a key or a name is left out.
//   PORTAL.sendto.dashboards(docs) -> [{ key, name }]
// The dashboards of the home a tile can be sent to, by the key of the page that draws them: `docs` the home's documents ({ key, kind,
// name }). A dashboard of one's own (made with New, brought in or moved from an old My dashboard: "page-<id>") is its own key. A
// presentation is none.
//   PORTAL.sendto.land(tile, from, id) -> { id, type: "far", from, kpi | std, size } | null
// What lands on the dashboard chosen: the tile as a live reference to its page and KPI (drawn there by that page from its own data,
// under its own filters), never a copy of its figures. A tile that is itself sent from elsewhere lands as a reference to where it comes
// from; a part (words, a picture) or a tile without a KPI lands nowhere (null).
//   PORTAL.sendto.moveMine(widgets, id) -> { widgets, page: { id, title } | null, moved }
// The one-time move of an old My dashboard (its tiles were kept under "mine" in the engine's store): one that held tiles becomes an
// ordinary empty dashboard holding them ("page-<id>", titled "My dashboard", nothing lost), one that held none simply goes. Run again on its
// own answer it changes nothing (`moved` false).
//   PORTAL.sendto.rekey(value, from, to) -> value
// A stored value with every mention of an old key (an exact string, an object's key) put to the new key, or taken out (`to` null): how
// the home's order, folders, archive and recent list follow the move.
(function () {
  var P = (window.PORTAL = window.PORTAL || {});
  var OLD = "mine", WS = ["w3", "w4", "w5", "w6", "w8", "w9", "w12"];
  function text(v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function okKey(k) { return /^[a-z0-9][a-z0-9-]{0,60}$/.test(String(k || "")); }
  function copy(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
  function targets(list, here) {
    var seen = {}, out = []; here = String(here == null ? "" : here);
    (Array.isArray(list) ? list : []).forEach(function (x) {
      if (!x || typeof x !== "object") return; var k = String(x.key == null ? "" : x.key), n = text(x.name, 80);
      if (!k || !n || k === here || x.has || seen[k]) return; seen[k] = 1; out.push({ key: k, name: n });
    });
    return out;
  }
  function dashboards(docs) {
    var out = [];
    (Array.isArray(docs) ? docs : []).forEach(function (d) {
      if (!d || d.kind !== "dashboard") return; var key = String(d.key || "");
      if (/^page-[a-z0-9]{4,12}$/.test(key)) out.push({ key: key, name: text(d.name, 80) });
    });
    return targets(out, null);
  }
  function land(t, from, id) {
    if (!t || typeof t !== "object" || t.kind) return null;
    var far = t.type === "far", src = far ? String(t.from || "") : String(from || ""); if (!okKey(src)) return null;
    var o = { id: String(id || ""), type: "far", from: src, size: WS.indexOf(t.size) >= 0 ? t.size : "w6" };
    if (far && /^[\w-]{1,40}$/.test(String(t.std || ""))) o.std = String(t.std);
    else if (far && t.kpi && typeof t.kpi === "object") o.kpi = copy(t.kpi);
    else if (!far && t.std) o.std = String(t.std);
    else if (!far && t.form) o.kpi = copy(t);
    else return null;
    if (o.kpi) { delete o.kpi.id; delete o.kpi.tab; delete o.kpi.at; delete o.kpi.over; delete o.kpi.size; delete o.kpi.hide; delete o.kpi.shows; }
    if (o.std != null && !/^[\w-]{1,40}$/.test(o.std)) return null;
    return o;
  }
  function holds(m) {
    if (!m || typeof m !== "object") return false;
    if (Array.isArray(m.inbox) && m.inbox.length) return true;
    if (Array.isArray(m.items) && m.items.length) return true;
    return (Array.isArray(m.views) ? m.views : []).some(function (v) { return v && Array.isArray(v.items) && v.items.length; });
  }
  function moveMine(w, id) {
    var all = w && typeof w === "object" && !Array.isArray(w) ? copy(w) : {};
    if (!Object.prototype.hasOwnProperty.call(all, OLD)) return { widgets: all, page: null, moved: false };
    var m = all[OLD]; delete all[OLD];
    if (!holds(m) || !/^[a-z0-9]{4,12}$/.test(String(id || ""))) return { widgets: all, page: null, moved: true };
    var key = "page-" + id; m.at = "#" + key; m.page = "My dashboard"; m.key = "";
    all[key] = m;
    return { widgets: all, page: { id: String(id), title: "My dashboard" }, moved: true };
  }
  function rekey(v, from, to) {
    if (typeof v === "string") return v === from ? to : v;
    if (Array.isArray(v)) return v.filter(function (x) { return !(to === null && x === from); }).map(function (x) { return rekey(x, from, to); });
    if (!v || typeof v !== "object") return v;
    var o = {}; Object.keys(v).forEach(function (k) { var nk = k === from ? to : k; if (nk === null) return; o[nk] = rekey(v[k], from, to); });
    return o;
  }
  P.sendto = { targets: targets, dashboards: dashboards, land: land, moveMine: moveMine, rekey: rekey };
})();
