// Scenes (PORTAL.scenes; plan steps CT8 and LO2's Scenes of docs/plan-editor.md, section 17; the owner's observations 163, "Scenes"
// (several blocks playing as one piece), and 174, "C12 scenes of controllers"): the pure rules. Values in, values out; no page, no
// screen, no element, no clock and no browser call: the same values always give the same answer. The controller's one cleaner
// (`templates/motion.js`, PORTAL.motion.ctl), the live drawing (`canvas/moving.js`, PORTAL.canvas.mover), the Controller card
// (`editor/motion.js`) and a dashboard's controller tiles (PORTAL.dctl) ask them; tools/check-frd.mjs checks them, run by
// tests/test_frd.py.
//
// A scene is where every controller of a slide or a dashboard stands, kept under a name. Scenes are values on a controller: chips that
// step through Scenes keep `sc` (values, never code), and their list is the scenes' names:
//   sc: [{ nm: its name, at: { <a controller's id>: a value | [a, b] (a range, a pad) } }]        one to eight
// A press on a chip glides every controller named from where it stands to where the scene keeps it; everything that follows a
// controller follows on the way. A controller of scenes is never part of a scene.
// Beside the looks (PORTAL.looks), the difference in words (`said`): a look keeps where things stand and how they look; a scene keeps
// where every controller stands.
//
//   LIM, GLIDE              limits (how many, a name's length, how many controllers a scene names); the milliseconds a glide takes
//   clean(sc)               a controller's scenes cleaned (null: none)
//   names(sc)               their names, in order (a chips controller's list)
//   take(ctls, cur)         -> { id: value }: where the controllers stand now; `ctls` [{ id, at, at2?, sc? }] as kept, `cur` { id: a
//                           live value } where the reader moved one; one that keeps scenes is left out
//   add(sc, nm, at)         -> the scenes with one more (its name made free: "Scene 3"); null when full or nothing to keep
//   remove(sc, i), rename(sc, i, nm), retake(sc, i, at)     one taken away, named, kept again as the controllers stand now
//   held(sc, ids)           the scenes with the controllers that are gone dropped (`ids` { id: true })
//   at(from, to, k, ease, whole) -> the value at the progress k (0 to 1) between two (two values each on their own; `whole`: a place
//                           in a list, rounded), eased by the motion engine's `ease` handed in (none: even)
//   said                    the difference between a look and a scene, in words;  line(sc) in a few words: "3 scenes"
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var LIM = { n: 8, nm: 24, ctls: 24 }, GLIDE = 800, ID = /^[A-Za-z][\w-]{0,39}$/;
  var said = "A look keeps where things stand and how they look. A scene keeps where every controller stands.";
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function words(t, n) { return typeof t === "string" ? t.replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function r4(v) { return Math.round(v * 10000) / 10000; }
  function c01(k) { k = +k; return k > 0 ? (k < 1 ? k : 1) : 0; }
  function val(v) { return fin(v) ? r4(v) : Array.isArray(v) && v.length === 2 && fin(v[0]) && fin(v[1]) ? [r4(v[0]), r4(v[1])] : undefined; }
  function ats(at) {
    var out = {}, n = 0; if (!isObj(at)) return out;
    Object.keys(at).forEach(function (id) { if (n >= LIM.ctls || !ID.test(id)) return; var v = val(at[id]); if (v === undefined) return; out[id] = v; n++; });
    return out;
  }
  function free(list, want) { var seen = {}; list.forEach(function (s) { seen[s.nm] = 1; }); if (want && !seen[want]) return want; for (var i = list.length + 1; i < 99; i++) if (!seen["Scene " + i]) return "Scene " + i; return "Scene"; }
  function clean(sc) {
    if (!Array.isArray(sc)) return null; var out = [];
    sc.forEach(function (s) { if (out.length >= LIM.n || !isObj(s)) return; var nm = words(s.nm, LIM.nm); out.push({ nm: free(out, nm), at: ats(s.at) }); });
    return out.length ? out : null;
  }
  function names(sc) { return (clean(sc) || []).map(function (s) { return s.nm; }); }
  function take(ctls, cur) {
    var out = {}; cur = isObj(cur) ? cur : {};
    (Array.isArray(ctls) ? ctls : []).forEach(function (c) {
      if (!isObj(c) || typeof c.id !== "string" || !ID.test(c.id) || c.sc) return;
      var v = val(cur[c.id]); if (v === undefined) v = fin(c.at2) && fin(c.at) ? val([c.at, c.at2]) : val(c.at);
      if (v !== undefined) out[c.id] = v;
    });
    return ats(out);
  }
  function add(sc, nm, at) { var list = clean(sc) || []; if (list.length >= LIM.n) return null; var a = ats(at); if (!Object.keys(a).length) return null; list.push({ nm: free(list, words(nm, LIM.nm)), at: a }); return list; }
  function remove(sc, i) { var list = clean(sc) || []; if (!(i >= 0 && i < list.length)) return list.length ? list : null; list.splice(i, 1); return list.length ? list : null; }
  function rename(sc, i, nm) { var list = clean(sc) || []; nm = words(nm, LIM.nm); if (!list[i] || !nm || list.some(function (s, k) { return k !== i && s.nm === nm; })) return list.length ? list : null; list[i].nm = nm; return list; }
  function retake(sc, i, at) { var list = clean(sc) || [], a = ats(at); if (!list[i] || !Object.keys(a).length) return list.length ? list : null; list[i].at = a; return list; }
  function held(sc, ids) {
    var list = clean(sc); if (!list) return null; ids = isObj(ids) ? ids : {};
    list.forEach(function (s) { Object.keys(s.at).forEach(function (id) { if (!ids[id]) delete s.at[id]; }); });
    return list;
  }
  function at(from, to, k, ease, whole) {
    var e = typeof ease === "function" ? ease("soft", c01(k)) : c01(k), m = function (a, b) { var v = a + (b - a) * e; return whole ? Math.round(v) : r4(v); };
    if (c01(k) >= 1) return to;
    var fa = Array.isArray(from), ta = Array.isArray(to);
    if (ta) return [m(fa ? from[0] : +from || 0, to[0]), m(fa ? from[1] : +from || 0, to[1])];
    return m(fa ? from[0] : +from || 0, +to || 0);
  }
  function line(sc) { var n = (clean(sc) || []).length; return n === 1 ? "1 scene" : n + " scenes"; }
  P.scenes = { LIM: LIM, GLIDE: GLIDE, clean: clean, names: names, take: take, add: add, remove: remove, rename: rename, retake: retake, held: held, at: at, said: said, line: line };
})();
