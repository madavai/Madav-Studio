// A dashboard comes back as it was left (step FL3, the point B34; decisions 10168 to 10170): the filters, the tab, the saved view and the controllers a person left it with stand
// again when it is next opened, on this device alone. What is kept is the very value a link to a view holds (PORTAL.viewlink `clean`), taken in the same way
// (views/lib/kpihost.js `handed`, `landed`), so what the dashboard does not have any more is said. Two stores, one name:
//   the browser tab's own (sessionStorage)   what this tab showed: a page read again shows it, whatever another tab did meanwhile
//   the browser's (localStorage)             what was left last, in whichever tab: the next visit, a new tab. Only what a person changed (`d`: f the filters, t the tab, w the view, c the
//                                            controllers), one value a dashboard: two tabs' filters are never mixed into a view nobody chose. Read anew before every
//                                            writing, so a tab never takes away what another left of another dashboard
// `p` is a print of the dashboard's own arrangement as it was left: where it is another by the next opening, the arrangement shows, and the tab and the view left are not put over it
//   PORTAL.leftAs.read(key) -> { v: the value with its print `p`, d }, or null;  stands(key, l): it opened so in this tab (null: as it does by itself): read again it does the same, whatever another tab left;  keep(key, { v, p, d }, hand): it shows so now, `hand`: by a person's own act in this tab;  hand(): how many
//   presses there were;  drop(key, gone): the star was pressed, which says how the next visit opens (the later of the two
//   counts); `gone`: the dashboard is removed for good
(function () {
  "use strict";
  var PORTAL = window.PORTAL = window.PORTAL || {}, NAME = "portal.left", MOST = 200, ROOM = 400000;
  if (document.documentElement.hasAttribute("data-file")) return;
  function all(s) { try { var v = JSON.parse(s().getItem(NAME) || "{}"); return v && typeof v === "object" && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } }
  function tab() { return sessionStorage; } function own() { return localStorage; }
  function put(s, key, v) {
    var a = all(s), ks, t; delete a[key]; if (v) a[key] = v;      // the last one stands last: the oldest goes first where there are more than a browser needs
    ks = Object.keys(a); while (ks.length > MOST) delete a[ks.shift()]; t = JSON.stringify(a); while (t.length > ROOM && ks.length > 1) { delete a[ks.shift()]; t = JSON.stringify(a); }
    try { if (ks.length) s().setItem(NAME, t); else s().removeItem(NAME); } catch (e) {}      // no room: the page opens as it does by itself
  }
  // a person's own presses and keys in this tab, counted: a tab drawn anew because another one brought a newer file in was left by nobody, and takes no other's place in the browser's store
  var HAND = 0; ["pointerdown", "keydown", "drop"].forEach(function (k) { window.addEventListener(k, function () { HAND++; }, true); });
  // as it is kept: the value with its print `p` and the letters of what a person changed `d`; of that value those parts alone
  function flat(v, l) { return Object.assign({}, v, { p: l.p || v.p || "", d: l.d }); }
  function parts(v, d) { var o = {}; [["f", "f"], ["f", "l"], ["t", "t"], ["w", "w"], ["w", "n"], ["c", "c"]].forEach(function (x) { if (d.indexOf(x[0]) >= 0 && v[x[1]] !== undefined) o[x[1]] = v[x[1]]; }); return o; }
  function whole(x) { var v = PORTAL.viewlink.clean(x), d = x && typeof x.d === "string" && /^[ftwc]{1,4}$/.test(x.d) ? x.d : ""; if (!v || !d) return null; v.p = typeof x.p === "string" ? x.p.slice(0, 80) : ""; return { v: v, d: d }; }
  // is what the browser's store holds of a dashboard what this very tab left? Then what changed with it since (its arrangement, a name gone) goes along without another press
  var MINE = {}; function mine(key) { return !!MINE[key] && JSON.stringify(all(own)[key]) === MINE[key]; }
  PORTAL.leftAs = {
    hand: function () { return HAND; },
    read: function (key) { var has = Object.prototype.hasOwnProperty, a = all(tab); if (has.call(a, key)) return whole(a[key]); a = all(own); return has.call(a, key) ? whole(a[key]) : null; },
    keep: function (key, l, hand) { if (!l || !l.v) return; put(tab, key, flat(l.v, l)); if (hand || mine(key)) { put(own, key, flat(parts(l.v, l.d), l)); MINE[key] = JSON.stringify(all(own)[key]); } PORTAL.viewlink.behind(); },      // what the link said is behind it now
    stands: function (key, l) { put(tab, key, l ? flat(l.v, l) : {}); },
    drop: function (key, gone) { put(own, key, null); if (gone) put(tab, key, null); }
  };
})();
