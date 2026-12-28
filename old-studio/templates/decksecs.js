// A presentation's own sections (plan step NF4; the owner's observation 150, fault 12: "a presentation has no sections of its own; the
// slide panel's 'Where it stands > Section' lists the home's folders"). A pure rule: values in, values out; no page, no screen and no
// element named. The shell keeps them on the presentation's own line of `portal.decks` (templates/shell/decks.js `dkTidy` asks `clean`)
// and every change is one step of the page of slides' Undo; the editing screen's strip and the slide panel only ask.
// tools/check-decksecs.mjs checks it (run by tests/test_decksecs.py).
//
// What is kept: `secs`, a list of { id, name, at, fold? } in the order the sections stand. `at` is the id of the section's FIRST slide:
// a section holds its first slide and every slide after it, up to the next section's first slide. So a slide is in at most one section,
// the order of the slides is the presentation's own, and nothing else needs to be kept. The slides before the first section are in none
// (a presentation program puts them in a default section; here they simply stand above the first heading).
//
//   clean(secs, slides) -> secs     names plain text (spaces folded, 60 characters at most, "Untitled section" when empty), ids
//                                   of four to twelve small letters and digits (a doubled one dropped), `fold` 1 or nothing; a
//                                   section whose first slide is no slide of the presentation has no slide and is DROPPED, and of
//                                   two that start at the same slide the first kept is kept; sorted by where they start; 50 at most
//   groups(secs, slides) -> [{ id, name, fold, slides }]   the runs in order; the slides in no section first, as id "" (only if any)
//   of(secs, slides, sid) -> id     the section a slide stands in, "" for none
//   add(secs, slides, at, name, id) -> secs | null      a section that starts at slide `at` (null: no such slide, or one starts there)
//   rename(secs, id, name) -> secs | null
//   fold(secs, id, on) -> secs | null
//   move(secs, slides, id, by) -> { secs, slides } | null     a whole section and its slides one section up (-1) or down (1)
//   moveTo(secs, slides, id, before) -> { secs, slides } | null     before section `before` ("": at the end)
//   remove(secs, slides, id) -> secs | null      its slides stay: they join the section before, or none
//   removeWith(secs, slides, id) -> { secs, slides, gone } | null      the section and its slides (`gone`: their ids)
//   put(secs, slides, sid, id) -> { secs, slides } | null      a slide moved to the end of section `id` ("": to the slides in none)
//   follow(secs, before, after) -> secs      the slides changed another way (moved, deleted, added): a slide that stayed in its
//                                            place keeps its section, one moved or new joins the section of the slide before it
(function () {
  var MAX = 50, NAME_MAX = 60, UNTITLED = "Untitled section", ID = /^[a-z0-9]{4,12}$/;
  function name(v) { var s = String(v == null ? "" : v).replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, NAME_MAX).trim(); return s || UNTITLED; }
  function ids(slides) { return (Array.isArray(slides) ? slides : []).map(String); }
  function copy(secs) { return secs.map(function (s) { var o = { id: s.id, name: s.name, at: s.at }; if (s.fold) o.fold = 1; return o; }); }
  function clean(secs, slides) {
    var sl = ids(slides), seen = {}, at = {}, out = [];
    (Array.isArray(secs) ? secs : []).forEach(function (s) {
      if (!s || typeof s !== "object" || out.length >= MAX) return;
      var id = String(s.id || ""), a = String(s.at || ""); if (!ID.test(id) || seen[id] || sl.indexOf(a) < 0 || at[a]) return;
      seen[id] = 1; at[a] = 1; var o = { id: id, name: name(s.name), at: a }; if (s.fold) o.fold = 1; out.push(o);
    });
    out.sort(function (x, y) { return sl.indexOf(x.at) - sl.indexOf(y.at); });
    return out;
  }
  function groups(secs, slides) {
    var sl = ids(slides), ss = clean(secs, sl), out = [], cur = { id: "", name: "", fold: 0, slides: [] }, by = {};
    ss.forEach(function (s) { by[s.at] = s; });
    sl.forEach(function (id) { if (by[id]) { if (cur.id || cur.slides.length) out.push(cur); var s = by[id]; cur = { id: s.id, name: s.name, fold: s.fold ? 1 : 0, slides: [] }; } cur.slides.push(id); });
    if (cur.id || cur.slides.length) out.push(cur);
    return out;
  }
  function of(secs, slides, sid) { var g = groups(secs, slides).filter(function (x) { return x.slides.indexOf(String(sid)) >= 0; })[0]; return g ? g.id : ""; }
  function newId(secs) { var n = secs.length, id; do { n++; id = "sec" + n.toString(36); while (id.length < 4) id += "0"; } while (secs.some(function (s) { return s.id === id; })); return id; }
  function add(secs, slides, at, nm, id) {
    var sl = ids(slides), ss = clean(secs, sl); at = String(at || "");
    if (sl.indexOf(at) < 0 || ss.some(function (s) { return s.at === at; }) || ss.length >= MAX) return null;
    id = ID.test(String(id || "")) && !ss.some(function (s) { return s.id === id; }) ? String(id) : newId(ss);
    return clean(ss.concat([{ id: id, name: nm, at: at }]), sl);
  }
  function rename(secs, id, nm) { var ss = copy(secs || []), s = ss.filter(function (x) { return x.id === id; })[0]; if (!s || s.name === name(nm)) return null; s.name = name(nm); return ss; }
  function fold(secs, id, on) { var ss = copy(secs || []), s = ss.filter(function (x) { return x.id === id; })[0]; if (!s || !!s.fold === !!on) return null; if (on) s.fold = 1; else delete s.fold; return ss; }
  // the slides laid out again from groups in a new order (the slides in none always first: nothing stands above them)
  function lay(gs) { var sl = []; gs.forEach(function (g) { sl = sl.concat(g.slides); }); return sl; }
  function moveTo(secs, slides, id, before) {
    var sl = ids(slides), ss = clean(secs, sl), gs = groups(ss, sl), me = gs.filter(function (g) { return g.id === id && id; })[0]; if (!me) return null;
    var rest = gs.filter(function (g) { return g !== me; }), i = before ? rest.map(function (g) { return g.id; }).indexOf(before) : rest.length;
    if (i < 0) return null; if (i === 0 && rest.length && rest[0].id === "") i = 1;      // never above the slides in none
    rest.splice(i, 0, me); var out = lay(rest); if (out.join() === sl.join()) return null;
    return { secs: clean(ss, out), slides: out };
  }
  function move(secs, slides, id, by) {
    var sl = ids(slides), gs = groups(secs, sl).filter(function (g) { return g.id; }), i = gs.map(function (g) { return g.id; }).indexOf(id), j = i + (by < 0 ? -1 : 1);
    if (i < 0 || j < 0 || j >= gs.length) return null;
    return moveTo(secs, sl, id, by < 0 ? gs[j].id : (gs[j + 1] || { id: "" }).id);
  }
  function remove(secs, slides, id) { var ss = clean(secs, slides); if (!ss.some(function (s) { return s.id === id; })) return null; return ss.filter(function (s) { return s.id !== id; }); }
  function removeWith(secs, slides, id) {
    var sl = ids(slides), ss = clean(secs, sl), g = groups(ss, sl).filter(function (x) { return x.id === id && id; })[0]; if (!g) return null;
    var out = sl.filter(function (s) { return g.slides.indexOf(s) < 0; });
    return { secs: clean(ss.filter(function (s) { return s.id !== id; }), out), slides: out, gone: g.slides.slice() };
  }
  function put(secs, slides, sid, id) {
    var sl = ids(slides), ss = clean(secs, sl); sid = String(sid); id = String(id || "");
    if (sl.indexOf(sid) < 0 || (id && !ss.some(function (s) { return s.id === id; })) || of(ss, sl, sid) === id) return null;
    var me = ss.filter(function (s) { return s.at === sid; })[0], held = me ? groups(ss, sl).filter(function (g) { return g.id === me.id; })[0].slides : null;
    if (me && held.length === 1) ss = ss.filter(function (s) { return s !== me; });      // the only slide of its section leaves it: the section has no slide left and goes
    else if (me) me.at = held[1];                                     // its first slide leaves: the section starts at its next slide
    var rest = sl.filter(function (s) { return s !== sid; }), gs = groups(ss, rest), g = gs.filter(function (x) { return x.id === id; })[0], i;
    if (g) i = rest.indexOf(g.slides[g.slides.length - 1]) + 1;        // after the last slide of the section
    else if (id) i = rest.indexOf(ss.filter(function (s) { return s.id === id; })[0].at);      // (a section left with no slide of its own: cannot be)
    else i = gs.length && gs[0].id === "" ? rest.indexOf(gs[0].slides[gs[0].slides.length - 1]) + 1 : 0;      // in none: after the slides in none, above the first heading
    rest.splice(i, 0, sid);
    return { secs: clean(ss, rest), slides: rest };
  }
  // the slides that kept their place: the longest run that stands in the same order before and after (a slide dragged elsewhere is not in it)
  function stayed(before, after) {
    var a = after.filter(function (s) { return before.indexOf(s) >= 0; }), p = a.map(function (s) { return before.indexOf(s); }), n = p.length, len = [], prev = [], best = -1;
    for (var i = 0; i < n; i++) { len[i] = 1; prev[i] = -1; for (var j = 0; j < i; j++) if (p[j] < p[i] && len[j] + 1 > len[i]) { len[i] = len[j] + 1; prev[i] = j; } if (best < 0 || len[i] > len[best]) best = i; }
    var keep = {}; for (var k = best; k >= 0; k = prev[k]) keep[a[k]] = 1;
    return keep;
  }
  function follow(secs, before, after) {
    var b = ids(before), a = ids(after), ss = clean(secs, b); if (!ss.length || b.join() === a.join()) return clean(ss, a);
    var by = {}; groups(ss, b).forEach(function (g) { g.slides.forEach(function (s) { by[s] = g.id; }); });
    var keep = stayed(b, a), cur = "", first = {};
    a.forEach(function (s) { cur = keep[s] ? by[s] : cur; if (cur && first[cur] == null) first[cur] = s; });
    return clean(ss.filter(function (s) { return first[s.id] != null; }).map(function (s) { var o = { id: s.id, name: s.name, at: first[s.id] }; if (s.fold) o.fold = 1; return o; }), a);
  }
  var P = (typeof window !== "undefined" ? window : this).PORTAL = (typeof window !== "undefined" ? window : this).PORTAL || {};
  P.decksecs = { clean: clean, groups: groups, of: of, add: add, rename: rename, fold: fold, move: move, moveTo: moveTo, remove: remove, removeWith: removeWith, put: put, follow: follow, UNTITLED: UNTITLED, MAX: MAX };
})();
