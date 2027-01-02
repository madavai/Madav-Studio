// A link to a view of a dashboard (step FL3, the point B35; decisions 10165 to 10167; the owner's agreed mock: "Copy a link to this view"). What shows, its
// filters, its tab, its saved view and where its controllers stand, goes along in the page's own address after the "#", which no server is ever sent:
// "#page-<id>?view=<code>". The rules (clean, code, read, of, address, base), values in and values out, stand in packages/ground-links/src/viewlink-view-in-address.ts
// and come with chapters-view-shown-linked.js, in the script `shell-chapters`, which is read before this one: this file makes them and hands in what they ask of the page.
// The code is PORTAL.anywhere's (`pack`, `unpack`), never a second one; a downloaded presentation has no PORTAL.anywhere, and so no link.
// The way in, here: the address is caught before the shell reads it (`catch`), so the page opens by its plain address, and the page asks for what the link says as it
// is drawn (`take`; views/lib/kpihost.js `handed`). What the link says and the page does not have is said, never passed over.
//   here()            the address a link is built on, as this page stands
//   behind()          what the link said is behind it: a person changed what shows
//   take(key), put(key, v)   what a page is to show as it is drawn next, handed over once
// tools/check-viewlink.mjs runs the pure rules in Node.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, PORTAL = G.PORTAL = G.PORTAL || {};
  var V = PORTAL.cutChaptersViewShownLinked.viewLinks({ filter: function (v) { return PORTAL.filters.clean(v); },
    anywhere: function () { var A = PORTAL.anywhere; return A ? { pack: A.pack, unpack: A.unpack, baseOf: A.baseOf } : null; } }), read = V.read, of = V.of, base = V.base;
  var WAIT = {}, R = PORTAL.viewlink = { MOST: V.MOST, clean: V.clean, code: V.code, read: read, of: of, address: V.address, base: base,
    take: function (k) { var v = WAIT[k] || null; delete WAIT[k]; return v; }, put: function (k, v) { WAIT[k] = v; } };
  if (typeof document === "undefined" || document.documentElement.hasAttribute("data-file")) return;
  R.here = function () { return base({ href: location.href, protocol: location.protocol, inClaude: !!(G.claude && G.claude.use), own: PORTAL.company && PORTAL.company.address || "" }); };
  // ---- the way in: before the shell reads the address, and before it hears of another one. What the link says stays with this step of the browser's own history,
  // so the page read again shows it again
  function say(t) { setTimeout(function () { if (PORTAL.said && PORTAL.said.say) PORTAL.said.say(t, { here: true, as: "dash" }); }, 900); }
  R.catch = function () {
    var g = of(location.hash), h = G.history, was = null; try { was = h.state && h.state.view9; } catch (e) {}
    if (!g) { if (typeof was !== "string" || R.on) return; g = { key: location.hash.slice(1), code: was }; }
    var v = read(g.code); try { h.replaceState(v ? { view9: g.code } : null, "", "#" + g.key); } catch (e) { return; }
    if (v) WAIT[g.key] = v; else say("This link could not be read whole: the page opens as it does by itself.");
    if (v) document.addEventListener("portal:route", function once() { document.removeEventListener("portal:route", once); var S = PORTAL.shell && PORTAL.shell.shown; if (S && S.h !== g.key) { delete WAIT[g.key]; say("The dashboard of this link is not in this browser."); } });
  };
  R.behind = function () { try { if (G.history.state && G.history.state.view9) G.history.replaceState(null, "", location.href); } catch (e) {} };      // something else shows since: read again, the page is not set back to what the link said
  R.catch(); R.on = 1; window.addEventListener("hashchange", R.catch, true);
})();
