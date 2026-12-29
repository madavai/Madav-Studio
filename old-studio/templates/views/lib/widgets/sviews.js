  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: nothing
  offers on PORTAL: sviews
  */
  // ---- the same tools on a slide's charts as on a dashboard (plan step U9; the owner's observation 91: "the same top-bar tools on both"):
  // what a saved view of a slide holds and applying one, as values. Pure rules: no page, no screen, no
  // store. A saved view's name, how many a page keeps and what a filter is are the dashboard's own rules, kept here once: the engine's saved
  // views ask `named`, `fOf` and `N` too, so a view is named, counted and filtered by one rule on a dashboard and a slide.
  //   N                       -> how many views a page keeps (12), a dashboard's and a slide's
  //   named(names, n, skip)   -> a view's name: one line, at most 40 characters, "My view" when empty, never "Standard", never one of `names`
  //                              (but the one at `skip`); a name taken gets " 2", " 3"…
  //   fOf(f)                  -> a filter as a view keeps it: { months: [...], F: { grouping: [names] } }, or null when nothing is filtered
  //   take(o)                 -> what a slide's view holds now: o { f: { page: filter }, d: { chart id: description } } (the filters a click
  //                              set on the charts of each page that stand on the slide, and each chart's head changed for the moment, as
  //                              U5's one head keeps them: PORTAL.farNode.held) -> { f, d } with only what is set
  //   clean(list)             -> the views a slide keeps, cleaned: [{ id, name, f, d }], at most N, no two of one name or id
  //   save(list, name, now, id) -> { list, at, said }: `now` (take's answer) saved under `name`, over the view of that name when there is one
  //   apply(v, have)          -> what a view gives the slide as it stands: `have` { pages: [page keys], charts: [chart ids] } -> { f, d, gone }
  //                              (`gone`: how much of the view no longer stands on the slide)
  //   remove(list, i)         -> the list without the view at `i`
  //   says(v)                 -> the view's line in the list: "2 filters · 1 chart changed"
  // What a dashboard's view keeps of its tiles as they show (step SV2, the point F494; decision 10067): what was changed in a tile's head
  // while it was read is part of the view's tiles, as if it had been changed on the editing screen; where a tile stood besides is `vs`.
  //   given(name), quoted(v)  -> whether a name is the one a dashboard gives by itself; a view's name in a sentence, a typed one never translated
  //   PLACE                   -> what a tile keeps of where it stands: never a chart's change
  //   tile(it, held)          -> the tile as it shows: `held`, what its head was changed to for the moment, in the tile's place
  //   stand(vs)               -> { tile id: { s, d, o, h, t, c } } cleaned, or null when nothing stands: `s` the name its own list says, `d` the
  //                              names gone down through, `o` [a column's key, 1 | -1] the order pressed on a table's heading, `h` the colours put away on its legend, `t` a typed
  //                              table's filters and groups shut, `c` the side a block's Compare switch was turned to
PORTAL.sviews = (function () {
  var N = 12, ID = /^[a-z0-9]{4,12}$/, KEY = /^[\w-]{1,40}$/;
  function one(t, n) { return String(t == null ? "" : t).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function named(names, n, skip) {
    n = one(n, 40) || "My view"; names = Array.isArray(names) ? names : [];
    function taken(x) { return x.toLowerCase() === "standard" || names.some(function (v, i) { return i !== skip && String(v).toLowerCase() === x.toLowerCase(); }); }
    if (!taken(n)) return n;
    for (var i = 2; i < 99; i++) if (!taken(n.slice(0, 36) + " " + i)) return n.slice(0, 36) + " " + i;
    return n;
  }
  // the name a dashboard gives the view it keeps by itself, with its number where one is there already: said in the reader's language. One a
  // person typed (`st`) never is, also between quotation marks: a mark nobody sees keeps the list from it (step WO1, F542)
  function given(n) { return /^My view(?: \d+)?$/.test(n); }
  function quoted(v) { return "\u201c" + v.name + (v.st && given(v.name) ? "\u2060" : "") + "\u201d"; }
  function fOf(f) {
    if (!f || typeof f !== "object") return null; var F = {}, n = 0, src = f.F && typeof f.F === "object" ? f.F : {};
    Object.keys(src).forEach(function (k) { if (Array.isArray(src[k]) && src[k].length) { F[k] = src[k].map(String); n++; } else { var r = PORTAL.filters.rule(src[k]) ? PORTAL.filters.clean(src[k]) : null; if (r) { F[k] = r; n++; } } });      // a rule (step FL1) is kept as it is
    var ms = Array.isArray(f.months) ? f.months.map(String) : []; return n || ms.length ? { months: ms, F: F } : null;
  }
  // a description as a value: a plain object of values (the engine cleans it again by its own rule where the chart is drawn)
  function desc(d) { if (!d || typeof d !== "object" || Array.isArray(d)) return null; try { var t = JSON.stringify(d); return t.length <= 20000 ? JSON.parse(t) : null; } catch (e) { return null; } }
  function take(o) {
    o = o || {}; var f = {}, d = {};
    Object.keys(o.f || {}).forEach(function (k) { var x = fOf(o.f[k]); if (KEY.test(k) && x) f[k] = x; });
    Object.keys(o.d || {}).forEach(function (k) { var x = desc(o.d[k]); if (KEY.test(k) && x) d[k] = x; });
    return { f: f, d: d };
  }
  function vid(used) { var s; do { s = ""; while (s.length < 8) s += Math.random().toString(36).slice(2); s = s.slice(0, 8).replace(/[^a-z0-9]/g, "a"); } while (used[s]); return s; }
  function clean(list) {
    var out = [], used = {};
    (Array.isArray(list) ? list : []).forEach(function (v) {
      if (out.length >= N || !v || typeof v !== "object") return;
      var t = take(v), id = ID.test(String(v.id)) && !used[v.id] ? String(v.id) : vid(used); used[id] = 1;
      out.push({ id: id, name: named(out.map(function (x) { return x.name; }), v.name), f: t.f, d: t.d });
    });
    return out;
  }
  function save(list, name, now, id) {
    list = clean(list); var n = one(name, 40); if (!n) return { list: list, at: -1, said: "" };
    var i = -1; list.forEach(function (v, x) { if (v.name.toLowerCase() === n.toLowerCase()) i = x; });
    if (i < 0 && list.length >= N) return { list: list, at: -1, said: "A slide keeps up to " + N + " views. Remove one first." };
    var t = take(now), used = {}; list.forEach(function (v) { used[v.id] = 1; });
    if (i < 0) { list.push({ id: ID.test(String(id || "")) && !used[id] ? String(id) : vid(used), name: named(list.map(function (v) { return v.name; }), n), f: t.f, d: t.d }); i = list.length - 1; }
    else { list[i].f = t.f; list[i].d = t.d; }
    return { list: list, at: i, said: "Saved as the view " + quoted({ name: list[i].name, st: 1 }) + "." };
  }
  function apply(v, have) {
    var t = take(v || {}), pg = (have && have.pages) || [], ch = (have && have.charts) || [], f = {}, d = {}, gone = 0;
    Object.keys(t.f).forEach(function (k) { if (pg.indexOf(k) >= 0) f[k] = t.f[k]; else gone++; });
    Object.keys(t.d).forEach(function (k) { if (ch.indexOf(k) >= 0) d[k] = t.d[k]; else gone++; });
    return { f: f, d: d, gone: gone };
  }
  function remove(list, i) { list = clean(list); if (i >= 0 && i < list.length) list.splice(i, 1); return list; }
  function says(v) {
    var t = take(v || {}), nf = 0; Object.keys(t.f).forEach(function (k) { var x = t.f[k]; nf += (x.months.length ? 1 : 0) + Object.keys(x.F).length; });
    var nd = Object.keys(t.d).length, out = [];
    if (nf) out.push(nf + (nf === 1 ? " filter" : " filters")); if (nd) out.push(nd + (nd === 1 ? " chart changed" : " charts changed"));
    return out.join(" · ") || "As the slide keeps it";
  }
  var PLACE = ["id", "tab", "at", "over", "size", "hide", "memo", "shows", "se", "pk"];
  function tile(it, held) { if (!held) return it; var o = JSON.parse(JSON.stringify(held)); PLACE.forEach(function (k) { if (it[k] != null) o[k] = it[k]; else delete o[k]; }); return o; }
  function word(x) { return typeof x === "string" ? x.replace(/[\u0000-\u001f]/g, " ").slice(0, 400) : null; }
  function marks(t) {      // a typed table's filters by its id, and the groups shut by its id and "~g": plain values, what a value may be said by the table's own rule
    var out = {}, n = 0; if (!t || typeof t !== "object" || Array.isArray(t)) return null;
    Object.keys(t).slice(0, 8).forEach(function (k) {
      if (!/^[\w-]{1,40}(~g)?$/.test(k) || !Array.isArray(t[k])) return;
      out[k] = /~g$/.test(k) ? t[k].slice(0, 500).map(function (x) { return word(String(x)); }) : t[k].slice(0, 60).map(function (f) {
        if (!f || typeof f !== "object" || typeof f.c !== "number" || typeof f.k !== "string") return null; var o = { c: f.c, k: f.k.slice(0, 8) };
        if (Array.isArray(f.v)) o.v = f.v.slice(0, 1000).map(function (x) { return word(String(x)); }); ["n", "a", "b"].forEach(function (y) { if (typeof f[y] === "number" ? isFinite(f[y]) : typeof f[y] === "string") o[y] = typeof f[y] === "string" ? word(f[y]) : f[y]; }); return o;
      }).filter(Boolean); n++;
    });
    return n ? out : null;
  }
  function stand(vs) {
    if (!vs || typeof vs !== "object" || Array.isArray(vs)) return null; var out = {}, n = 0;
    Object.keys(vs).slice(0, 400).forEach(function (id) {
      var v = vs[id], o = {}; if (!KEY.test(id) || !v || typeof v !== "object") return;
      if (word(v.s) != null) o.s = word(v.s); if (Array.isArray(v.d)) { var d = v.d.slice(0, 8).map(word); if (d.length && d.every(function (x) { return x != null; })) o.d = d; }
      if (Array.isArray(v.o) && word(v.o[0]) != null && (v.o[1] === 1 || v.o[1] === -1)) o.o = [word(v.o[0]), v.o[1]];
      if (Array.isArray(v.h)) { var h = v.h.slice(0, 60).map(word).filter(function (x) { return x != null; }); if (h.length) o.h = h; }
      var t = marks(v.t); if (t) o.t = t; if (v.c === 0 || v.c === 1) o.c = v.c;
      if (Object.keys(o).length) { out[id] = o; n++; }
    });
    return n ? out : null;
  }
  return { PLACE: PLACE, tile: tile, stand: stand, N: N, named: named, given: given, quoted: quoted, fOf: fOf, take: take, clean: clean, save: save, apply: apply, remove: remove, says: says };
})();
