// A link to a view of a dashboard (step FL3, the point B35; decisions 10165 to 10167; the owner's agreed mock: "Copy a link to this view"). What shows, its
// filters, its tab, its saved view and where its controllers stand, goes along in the page's own address after the "#", which no server is ever sent:
// "#page-<id>?view=<code>". Values only, cleaned by the one rule here on the way out and on the way in; the code is PORTAL.anywhere's (`pack`, `unpack`), never a
// second one. The way in: the address is caught before the shell reads it (`catch`), so the page opens by its plain address, and the page asks for what the link says as it
// is drawn (`take`; views/lib/kpihost.js `handed`). What the link says and the page does not have is said, never passed over.
//   clean(v)          -> { f: filters as a saved view keeps them (none of them: that nothing is filtered), l: { a filter's column: its name }, t: the tab ("" Main), w: the saved view's id ("" Standard), n: its name, c: where the controllers
//                        stand, by name } with only what is set, or null
//   code(v), read(s)  -> the text of it, "" where it is longer than MOST; the value read back, or null
//   of(hash)          -> { key, code } where an address holds a view, else null
//   address(base, key, v) -> the link, "" where there is none
//   base(o)           -> o { href, protocol, file, inClaude, own }: the address a link is built on: the page's own, at a web address or opened from disk; inside another app the
//                        company's own (its settings), else ""
//   behind()          what the link said is behind it: a person changed what shows
//   take(key), put(key, v)   what a page is to show as it is drawn next, handed over once
// tools/check-viewlink.mjs runs the pure rules in Node.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, PORTAL = G.PORTAL = G.PORTAL || {}, MOST = 6000, KEY = /^[A-Za-z][\w|-]{0,89}$/, ID = /^[a-z0-9]{4,12}$/;
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function word(v, n) { return typeof v === "string" || typeof v === "number" ? String(v).replace(/[\u0000-\u001f]/g, " ").slice(0, n) : ""; }
  function clean(v) {
    if (!isObj(v)) return null; var out = {}, F = {}, L = {}, f = isObj(v.f) ? v.f : {}, put = function (k, x) { x = PORTAL.filters.clean(x); if (!KEY.test(k) || !x || (Array.isArray(x) && !x.length)) return; F[k] = x; };
    Object.keys(isObj(f.F) ? f.F : {}).slice(0, 40).forEach(function (k) { put(k, f.F[k]); }); if (Array.isArray(f.months) && f.months.length && !F.month) put("month", f.months);
    if (isObj(v.f)) { out.f = { months: [], F: F }; Object.keys(F).forEach(function (k) { var w = isObj(v.l) && Object.prototype.hasOwnProperty.call(v.l, k) ? word(v.l[k], 200) : ""; if (w) L[k] = w; }); if (Object.keys(L).length) out.l = L; }
    if (typeof v.t === "string") out.t = word(v.t, 24); if (v.w === "" || ID.test(String(v.w || "-"))) out.w = v.w; if (out.w && word(v.n, 40)) out.n = word(v.n, 40);
    var c = {}, m = 0; if (isObj(v.c)) Object.keys(v.c).slice(0, 40).forEach(function (k) { var x = v.c[k]; if (!/^[A-Za-z][\w-]{0,60}$/.test(k)) return; if (typeof x === "number" && isFinite(x)) { c[k] = x; m++; } else if (typeof x === "string" && x) { c[k] = word(x, 80); m++; } }); if (m) out.c = c;
    return Object.keys(out).length ? out : null;
  }
  function code(v) { v = clean(v); var A = PORTAL.anywhere; if (!v || !A || JSON.stringify(v).length > MOST) return ""; return A.pack(v); }
  function read(s) { var A = PORTAL.anywhere; if (!A || typeof s !== "string" || !s || s.length > MOST * 4) return null; return clean(A.unpack(s)); }
  function of(hash) { var m = /^#(page-[a-z0-9]{4,12})\?view=([^&]*)$/.exec(String(hash || "")); return m ? { key: m[1], code: m[2] } : null; }
  function address(base, key, v) { var c = code(v); return base && c && /^page-[a-z0-9]{4,12}$/.test(key) ? base + "#" + key + "?view=" + c : ""; }
  function base(o) {
    o = o || {}; if (o.file) return ""; if (!o.inClaude && /^(https?|file):$/.test(o.protocol || "")) return String(o.href || "").replace(/[?#].*$/, "");
    return PORTAL.anywhere ? PORTAL.anywhere.baseOf({ own: o.own }) : "";
  }
  var WAIT = {}, R = PORTAL.viewlink = { MOST: MOST, clean: clean, code: code, read: read, of: of, address: address, base: base,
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
