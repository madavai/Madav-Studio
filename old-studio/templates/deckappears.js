// A FILE'S ENTRANCES IN THE APP'S OWN ROW "APPEARS" (PORTAL.deckAppears; step OP1c, point P10 of the deep dive; decision 5986): the pure rule between what the one reading of
// a file gives of a slide's movements (`slide.anim`, templates/deckread.js: PORTAL.brand.anim's steps, what a click starts and each effect's thing, way, start and length) and the
// steps the canvas keeps (PORTAL.canvas.appears): the thing waits (`ap`) for its step (`shows`), comes in by one of the app's eight ways (`se`), a text point by point (`pts`).
// Values in, values out: no page, no element. It comes with templates/deckread.js, which asks it; tools/check-opendeck.mjs checks it.
//   lay(slide, laid) -> the slide as the canvas laid it (PORTAL.canvas.design), its things with their entrances and the strip that is never drawn; what cannot be as the file has it
//                       is counted in `laid.lost` by the keys of PORTAL.deckRead.LEFT (`e…`, `emph`); a movement of a thing that is not there moves nothing: the thing is named already, or the file never held it
//   way(effect, kind, letters) -> { way, side, near }: which of the eight ways plays an entrance for a thing of that kind, and the key that says it is only the nearest
// The rules:
//   - a click of the file is a press; what follows by itself, once the one before has ended, is a step taken by itself ("after the one before"); what starts together is one step, each
//     thing with its own wait;
//   - a thing that goes, goes at a press: at the very press of the file where another step can hold it until then, else at the next one, and that is said;
//   - a thing that stands from the start and goes at a later press waits for a step taken by itself as the slide opens, so that it can go when the file has it go: said;
//   - a text comes point by point where each of its points has a step of its own; where the file brings its lines in some other way it comes in whole, or, with lines that do not move,
//     stands whole from the start: said. Nothing ever waits that the file has standing there, and nothing is left hidden.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = G.PORTAL = G.PORTAL || {}, STRIP = "osteps00";
  function r1(v, lo, hi) { return Math.max(lo, Math.min(hi, Math.round(v / 100) / 10)); }
  // how many letters a paragraph of a text says, and how long a way takes with them: letters that come one by one each begin a little after the one before (point F724). Where a text
  // comes point by point, one point's letters count, not the whole text's
  function wordsOf(q, i) { var p = (q.paras || [])[i] || {}; return String(p.t || (p.runs || []).map(function (r) { return r.t; }).join("")).length; }
  function takes(f, how, letters, n) { return f.dur + (how === "type" && letters ? (letters.ms || letters.of * f.dur) * Math.max(0, n - 1) : 0); }
  var SIDE = { left: "l", right: "r", up: "t", down: "b" };
  function way(f, kind, letters) {
    var k = f.k, d = f.d || "", o = { way: "fade", side: "", near: "" }, odd = f.as ? "eNear" : "";
    if (k === "appear") { if (letters && kind === "text") o.way = "type"; else { o.way = ""; o.near = odd; } }
    else if (k === "fade") o.near = odd;
    else if (k === "fly") { o.way = "fly"; o.side = d.charAt(0) || "b"; o.near = d.length > 1 ? "eNear" : odd; }
    else if (k === "float") { o.way = "rise"; o.near = d === "d" ? "eNear" : odd; }
    else if (k === "wipe") { if (letters && kind === "text") o.way = "type"; else { o.way = "wipe"; o.side = SIDE[d] || "l"; } o.near = odd; }
    else if (k === "split") { o.way = "split"; o.near = d === "ov" ? odd : "eNear"; }
    else if (k === "zoom") { o.way = "zoom"; o.near = d === "o" ? "eNear" : odd; }
    else if (k === "grow" || k === "swivel") { o.way = "zoom"; o.near = "eTurn"; }
    else if (k === "bounce") { o.way = "rise"; o.near = "eBounce"; }
    else if (k === "blinds" || k === "bars") { o.way = "wipe"; o.side = "l"; o.near = "eStripes"; }
    else if (k === "shape") { o.way = "zoom"; o.near = "eShape"; }
    else if (k === "wheel" && d === "1" && (kind === "shape" || kind === "line")) { o.way = "draw"; o.near = odd; }
    else if (k === "wheel" || k === "wedge") o.near = "eRound";
    else o.near = "eNear";
    return o;
  }
  function lay(s, g) {
    var A = s.anim, C = P.canvas; if (!g || !A) return g; var lost = g.lost = g.lost || {}, byId = {}, of = {}, said = {};
    function lose(k, n) { lost[k] = (lost[k] || 0) + (n || 1); }
    function once(k, sp) { if (!k || said[k + sp]) return; said[k + sp] = 1; lose(k); }
    if (A.skip) lose("emph", A.skip); if (A.more > 0) lose("eMany", A.more); if (A.over > 0) lose("moves", A.over);
    g.objs.forEach(function (q) { byId[q.id] = q; });
    function put(name, sp) { var w = "o" + ("000000" + (+sp).toString(36)).slice(-6); [w + "b", w + "f"].forEach(function (id) { if (byId[id]) { of[name] = of[name] || []; if (of[name].indexOf(byId[id]) < 0) of[name].push(byId[id]); } }); }
    s.screen.items.forEach(function (it) { put(it.sp, it.sp); (it.grp || []).forEach(function (x) { put(x, it.sp); }); });
    function starts(sp) {                                             // the first of the canvas's paragraphs each paragraph of the file became (a line broken by hand is two)
      var it = s.screen.items.filter(function (x) { return x.sp === sp && x.text; })[0], n = 0; return (it ? it.text.paras : []).map(function (p) { var at = n; n += 1 + p.runs.reduce(function (m, r) { return m + String(r.t || "").split("\n").length - 1; }, 0); return at; });
    }

    // what starts together, in order: { au: it follows by itself, fx: [{ f: the effect, d: its own wait }] }
    var beats = [];
    A.steps.forEach(function (st) {
      var l = st.fx.map(function (f, i) { return [f, i]; }).sort(function (a, b) { return a[0].at - b[0].at || a[1] - b[1]; }).map(function (x) { return x[0]; }).filter(function (f) { if (f.c === "in" || f.c === "out") return true; lose("emph"); return false; }), cur = null, end = 0, base = 0;
      l.forEach(function (f) { if (!cur || (f.at > 0 && f.at >= end - 1)) { base = cur ? end : 0; cur = { au: cur ? 1 : st.on === "auto" ? 1 : 0, fx: [] }; beats.push(cur); } cur.fx.push({ f: f, d: f.at - base }); end = Math.max(end, f.at + f.dur); });
    });

    // what each thing does: when it comes in, whole or by its paragraphs, and when it goes
    var T = {}, order = [];
    beats.forEach(function (b, i) {
      b.fx.forEach(function (x) {
        var f = x.f, sp = f.sp, t = T[sp]; if (!of[sp]) return; if (!t) { t = T[sp] = { sp: sp, pts: [] }; order.push(t); }
        if (f.c === "in") { if (f.p) t.pts.push({ p: f.p, b: i, x: x }); else if (t.out !== undefined) once("eAgain", sp); else if (t.b === undefined) { t.b = i; t.x = x; } else if (A.parts[sp]) once("ePts", sp); else if (t.b !== i) once("eAgain", sp); }
        else if (f.p) once("eStay", sp); else if (t.out === undefined) { t.out = i; t.ox = x; } else once("eAgain", sp);
      });
    });
    order.forEach(function (t) {
      if (!t.pts.length) return; var q = of[t.sp].filter(function (o) { return o.k === "text"; })[0], first = t.pts.reduce(function (a, p) { return Math.min(a, p.b); }, 1e9), px = t.pts.filter(function (p) { return p.b === first; })[0].x, S = q ? starts(t.sp) : [], gs = q ? C.appears.groups(q.paras) : [], line = {}, by = {}, sub = 0;
      if (t.b !== undefined && t.b <= first) { first = t.b; px = t.x; }      // its box comes with its first line, or before it
      if (!q) { if (t.b === undefined) once("ePart", t.sp); return; }      // the words of a form of their own: the form stands, so its words do
      t.pts.forEach(function (p) { for (var i = p.p[0]; i <= p.p[1] && i < S.length; i++) for (var j = S[i]; j < (i + 1 < S.length ? S[i + 1] : q.paras.length); j++) if (line[j] === undefined) { line[j] = p.b; by[j] = p.x.f; } });
      function says(j) { var p = q.paras[j]; return !!p && (/\S/.test(p.t || "") || (p.runs || []).some(function (r) { return /\S/.test(r.t); })); }
      var all = gs.every(function (l) { return l.every(function (j) { return line[j] !== undefined || !says(j); }); }), at = gs.map(function (l) { return line[l[0]]; });
      if (!all) { if (t.b === undefined) { once("ePart", t.sp); t.none = 1; } return; }
      gs.forEach(function (l) { l.forEach(function (j) { if (says(j) && line[j] !== line[l[0]]) sub++; }); });
      t.b = first; t.x = px; if (gs.length < 2 || at.every(function (b) { return b === at[0]; })) { if (sub) once("ePts", t.sp); return; }
      if (at.every(function (b, i) { return i === 0 || b > at[i - 1]; }) && at.every(function (b) { return beats[b].au === beats[at[0]].au; })) {
        t.at = at; if (sub) once("eSub", t.sp); var how = gs.map(function (l) { var f = by[l[0]], w = way(f, "text", A.letters[t.sp]); return [w.way, w.side, r1(takes(f, w.way, A.letters[t.sp], wordsOf(q, l[0])), 0.2, 5)].join(); });
        if (how.some(function (h) { return h !== how[0]; })) once("eWays", t.sp);      // a text has one way for all of its points: the first one's
      } else once("ePts", t.sp);
    });

    // the steps that are used, sixty at the most; a thing beyond them stands from the start
    var L = order.filter(function (t) { return !t.none && (t.b !== undefined || t.out !== undefined); }), used = {}, most = (C.LIMITS || {}).rowsteps || 60, cover = false;
    L.forEach(function (t) { if (t.b === undefined) return; (t.at || [t.b]).forEach(function (b) { used[b] = 1; }); });
    function ids() { return Object.keys(used).map(Number).sort(function (a, b) { return a - b; }); }
    if (ids().length > most - 2) { var keep = ids().slice(0, most - 2), last = keep[keep.length - 1]; L = L.filter(function (t) { if (t.b === undefined || (t.at || [t.b]).every(function (b) { return b <= last; })) return true; lose("eMany"); return false; }); used = {}; L.forEach(function (t) { (t.at || (t.b === undefined ? [] : [t.b])).forEach(function (b) { used[b] = 1; }); }); }
    var steps = ids();
    // a thing that goes at the beat `o`: the step that holds it until then, "" where it goes at the very first press, null where no step holds it exactly so
    function hold(from, o) { if (beats[o].au) return null; var before = steps.filter(function (b) { return b < o; }), n = before[before.length - 1], next = steps.filter(function (b) { return b >= o && !beats[b].au; })[0]; if (next !== undefined && next !== o) return null; return n === undefined ? "" : n >= from ? n : null; }
    L.forEach(function (t) {
      if (t.out === undefined) return; var from = t.b === undefined ? -1 : t.at ? t.at[t.at.length - 1] : t.b, h = hold(from, t.out);
      if (t.b !== undefined) { if (h === null) once("eLater", t.sp); else if (h !== "" && h > from) t.till = h; return; }
      if (!steps.some(function (b) { return b < t.out && !beats[b].au; })) { if (h === null) once("eLater", t.sp); return; }      // no press before it: it goes at the first
      cover = true; t.cover = 1; t.till = h === null ? steps.filter(function (b) { return b < t.out; }).pop() : h; once(h === null ? "eLater" : "eCover", t.sp);
    });
    if (!L.length) return g; var room = steps.length || cover ? { id: STRIP, k: "steps", by: "rows", x: 0, y: 0, w: 1, h: 0.3, steps: [] } : null, name = function (b) { return "s" + (b + 1).toString(36) + "f"; };
    if (g.objs.length >= ((C.LIMITS || {}).pobjs || 240)) { lose("eMany", L.length); return g; }      // a slide so full has no place for its steps
    if (room) { if (cover) room.steps.push({ id: "s0f", ow: 1, au: 1 }); steps.forEach(function (b) { var x = { id: name(b), ow: 1 }; if (beats[b].au) x.au = 1; room.steps.push(x); }); }

    L.forEach(function (t) {
      var qs = of[t.sp], letters = A.letters[t.sp];
      qs.forEach(function (q) {
        var se = {}, kind = q.k === "shape" && C.LINES.indexOf(q.p) >= 0 ? "line" : q.k, w;
        if (t.b !== undefined) {
          w = way(t.x.f, kind, letters); once(w.near || (A.bounce[t.sp] ? "eNear" : ""), t.sp); if (t.x.f.dur > 5050 || t.x.d > 10050) once("eLong", t.sp); q.ap = 1; q.shows = (t.at || [t.b]).map(name); if (t.at && q.k === "text") q.pts = 1; else if (t.at) q.shows = q.shows.slice(0, 1);
          if (!w.way && t.x.d >= 100) w.way = "fade";                  // it is there at once, only later: the shortest fade holds its wait
          if (w.way) { se["in"] = w.way; if (w.side) se.from = w.side; se.s = t.x.f.dur ? r1(t.x.f.dur, 0.2, 5) : 0.2; if (w.way === "type") se.s = r1(takes(t.x.f, "type", letters, t.at ? wordsOf(q, C.appears.groups(q.paras)[0][0]) : (q.paras || []).reduce(function (n, p, i) { return n + wordsOf(q, i); }, 0)), 0.2, 5); if (t.x.d >= 100) se.d = r1(t.x.d, 0, 10); }
        }
        if (t.cover) { q.ap = 1; q.shows = ["s0f"]; }
        if (t.till !== undefined && q.shows.indexOf(name(t.till)) < 0) q.shows.push(name(t.till));
        if (t.out !== undefined) { w = way(t.ox.f, kind, false); if (w.near) once("eOut", t.sp); if (t.ox.f.dur > 5050) once("eLong", t.sp); se.out = w.way || "fade"; if (w.side) se.to = w.side; if (!se.s) se.s = t.ox.f.dur ? r1(t.ox.f.dur, 0.2, 5) : 0.2; }
        if (Object.keys(se).length) q.se = se;
      });
    });
    if (room) g.objs.unshift(room); if (g.objs.length > C.LIMITS.objs) g.pg = 1; return g;
  }
  P.deckAppears = { lay: lay, way: way };
})();
