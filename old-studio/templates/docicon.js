// A document's icon (plan step U14; the owner's observation 119: "allow the user to change these icons on all pages. Icons will come from
// the icon picker. As of now, you will propose the default icons, but the user should be able to change from the icon picker"; rules first,
// observation 108). A pure rule of values: no page, no screen and no store named. Every place a document's icon stands (its tile on the
// home and in a folder, the trail, a page's head, Archive and Recently deleted) asks `of`; a choice is written with `set`.
//
//   KIND                    the default icon of each kind of document, as path data on the 24 by 24 grid: "dashboard", "presentation"
//   clean(map, rec)         the documents' chosen icons as kept ({ key: record }), each record cleaned by `rec` (the icon picker's one rule,
//                           PORTAL.icons.rec, given by the caller); a key is a document's key (letters, digits, . : _ -), at most 200
//   of(map, key, def)       what stands for a document: { own: its record } when one was chosen, else { def } (the default given: the
//                           section's own icon, or KIND of its kind; an unknown kind the dashboard's)
//   set(map, key, rec)      a new map with the record chosen for the key; `rec` null gives the default back ("As it was"); the map given
//                           is left as it was
(function () {
  var P = (typeof window !== "undefined" ? (window.PORTAL = window.PORTAL || {}) : this.PORTAL || (this.PORTAL = {}));
  var KIND = { dashboard: ["M4 4h7v9H4z", "M13 4h7v5h-7z", "M13 11h7v9h-7z", "M4 15h7v5H4z"], presentation: ["M3 4h18v12H3z", "M12 16v4", "M8 20h8", "M7 12l3-3 2 2 4-4"] };
  var KEY = /^[\w.:-]{1,80}$/, MAX = 200;
  function shape(v) { return v && typeof v === "object" && typeof v.ic === "string" && v.ic ? v : null; }
  function clean(map, rec) {
    var out = {}, f = typeof rec === "function" ? rec : shape;
    if (!map || typeof map !== "object" || Array.isArray(map)) return out;
    Object.keys(map).filter(function (k) { return KEY.test(k) && k !== "__proto__"; }).slice(0, MAX).forEach(function (k) { var r = f(map[k]); if (r) out[k] = r; });
    return out;
  }
  function defOf(def) { return Array.isArray(def) && def.length ? def.slice() : typeof def === "string" && KIND[def] ? KIND[def].slice() : KIND.dashboard.slice(); }
  function of(map, key, def) { var r = map && KEY.test(String(key || "")) ? shape(map[key]) : null; return r ? { own: r } : { def: defOf(def) }; }
  function set(map, key, rec) {
    var out = {}; Object.keys(map && typeof map === "object" ? map : {}).forEach(function (k) { out[k] = map[k]; });
    if (!KEY.test(String(key || ""))) return out;
    if (shape(rec)) { if (!(key in out) && Object.keys(out).length >= MAX) return out; out[key] = rec; } else delete out[key];
    return out;
  }
  P.docicon = { KIND: KIND, clean: clean, of: of, set: set };
})();
