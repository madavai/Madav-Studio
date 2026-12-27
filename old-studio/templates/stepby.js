// The steps made by a rule (PORTAL.stepby; plan steps TD2 and TD5 of docs/plan-editor.md, section 22; the owner's observation 176, T5 "The
// script is the steps" and T4 "The arrows are the steps"; decisions 3610 to 3623). Pure: values in, values out; no page, no screen, no store,
// no clock, no chance and no model. What it makes is ordinary steps: the strip's `steps` and each thing's `shows` (and `pk`, the member a
// step points at), so the one step rule (PORTAL.canvas.step), the one drawer and player (`stepShow`, `stepper`), a dashboard's steps and the
// presentation file's click animations take them with no code of their own.
//
//   lines(text) -> [sentences]: each line of the script, cut again after ". ", "! ", "? "; trimmed; empty ones dropped; nine at most
//   script({ text, things: [{ id, names: [words], parts: [words] }], stem?, max? })
//     -> { steps: [{ name, said }], lit: [[ids] a step], pk: [{ <id>: [part names] } a step], twins: [names], none: [step places] }
//     A sentence is a step; a thing lights in it when one of its names stands there: the name's words, each by PORTAL.phrase's own stem,
//     one after another as whole words (never inside another word). The longest name wins at each place, so "Amount by CoE" is read before
//     "Amount" and a name inside one already read lights nothing more. A part (a chart's member as drawn) lights its thing and points at
//     that member. Two things of one name both light, and the name is said in `twins` (decision 3616).
//   arrows({ things: [{ id, x, y }], lines: [{ id, a, b, k? }], row? })
//     -> { lit: [[ids] a step], fork: bool, loop: bool, starts: n }
//     A line points from its first end `a` to its second `b`. The walk starts at a thing arrows leave and none arrive at, in reading order
//     (PORTAL.canvas.readOrder's rule); it follows each arrow to its thing, a fork's arrows in reading order of where they lead, one whole
//     branch before the next; a thing already reached is not stepped again (a loop ends there); a start not yet reached begins the next
//     run; with only loops, the first thing in reading order that an arrow leaves. Each step lights the thing reached and the line that led
//     there (`k` false: a line that is no thing of the place, a dashboard's connector, lights nothing).
//   put(strip, things, steps, lit, pk, newId) -> the strip and the things changed in place: the strip's steps as many as `steps` (a step
//     keeps its id, colour, seconds, note, look, spotlight stop and view by its place; a new one takes `newId(ids)`), each named by
//     `steps[i].name` where given (and its note `steps[i].nt`, plan row AL4); every thing's `shows` (and `pk`) as `lit` says; a thing in no step loses `shows`, `se` and `pk`.
//     Returns true when anything changed.
// tools/check-stepby.mjs checks it; run by tests/test_stepby.py.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var MAX = 9, NAME = 40, ROW = 0.25;
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function fold(s) { return String(s == null ? "" : s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }
  // the words of a text, each by the phrase box's own stem (its one rule: PORTAL.phrase.words); a plain fold where the reader is absent
  function stems(text, o) {
    var PH = P.phrase;
    if (o && typeof o.stem === "function") return (String(text || "").match(/[A-Za-zÀ-ÖØ-öø-ɏ]+|[0-9]+(?:[.,][0-9]+)?/g) || []).map(o.stem);
    if (PH && typeof PH.words === "function") return PH.words(text).map(function (w) { return w.s; });
    return (fold(text).match(/[a-z]+|[0-9]+(?:[.,][0-9]+)?/g) || []);
  }
  function lines(text) {
    var out = [];
    String(text == null ? "" : text).replace(/\r/g, "").replace(/([.!?])[ \t]+/g, "$1\n").split("\n").forEach(function (s) { s = s.replace(/\s+/g, " ").trim(); if (s && out.length < MAX) out.push(s); });
    return out;
  }
  function cut(s) { s = String(s || ""); return s.length <= NAME ? s : s.slice(0, NAME - 1).replace(/\s+\S*$/, "") + "…"; }
  function script(d) {
    d = isObj(d) ? d : {}; var sents = lines(d.text), names = [], byKey = {}, twins = [];
    (Array.isArray(d.things) ? d.things : []).forEach(function (t) {
      if (!isObj(t) || typeof t.id !== "string" || !t.id) return;
      var mine = {};
      function add(nm, part) {
        nm = String(nm == null ? "" : nm).replace(/\s+/g, " ").trim(); if (!nm || nm.length > 120) return;
        var st = stems(nm, d); if (!st.length || st.length > 8) return; var key = st.join(" ");
        if (mine[key + (part ? "|p" : "")]) return; mine[key + (part ? "|p" : "")] = 1;
        var e = { key: key, st: st, id: t.id, nm: nm, part: !!part }; names.push(e);
        if (!part) { (byKey[key] = byKey[key] || []); if (byKey[key].indexOf(t.id) < 0) byKey[key].push(t.id); }
      }
      (Array.isArray(t.names) ? t.names : []).forEach(function (n) { add(n, false); });
      (Array.isArray(t.parts) ? t.parts : []).slice(0, 60).forEach(function (n) { add(n, true); });
    });
    Object.keys(byKey).forEach(function (k) { if (byKey[k].length > 1) { var e = names.filter(function (x) { return x.key === k && !x.part; })[0]; if (twins.indexOf(e.nm) < 0) twins.push(e.nm); } });
    // the longest first; a thing's own name before a part of the same words
    names.sort(function (a, b) { return b.st.length - a.st.length || (a.part ? 1 : 0) - (b.part ? 1 : 0); });
    var lit = [], pk = [], none = [];
    sents.forEach(function (s, si) {
      var w = stems(s, d), used = [], L = [], K = {}, whole = {};
      for (var i = 0; i < w.length; i++) {
        if (used[i]) continue; var len = 0;
        names.forEach(function (e) {
          if (len && e.st.length < len) return;
          if (i + e.st.length > w.length) return;
          for (var j = 0; j < e.st.length; j++) if (used[i + j] || w[i + j] !== e.st[j]) return;
          len = e.st.length;
          if (L.indexOf(e.id) < 0) L.push(e.id);
          if (e.part) { K[e.id] = K[e.id] || []; if (K[e.id].indexOf(e.nm) < 0) K[e.id].push(e.nm); } else whole[e.id] = 1;
        });
        if (len) for (var k = 0; k < len; k++) used[i + k] = 1;
      }
      // a thing named whole in the sentence points at no member: its whole lights
      Object.keys(whole).forEach(function (id) { delete K[id]; });
      lit.push(L); pk.push(K); if (!L.length) none.push(si);
    });
    return { steps: sents.map(function (s) { return { name: cut(s), said: s }; }), lit: lit, pk: pk, twins: twins, none: none };
  }
  function order(list, row) {
    var r = +row > 0 ? +row : ROW;
    return list.map(function (t, k) { return { t: t, k: k }; }).sort(function (a, b) { var dy = (+a.t.y || 0) - (+b.t.y || 0); return (Math.abs(dy) > r ? dy : (+a.t.x || 0) - (+b.t.x || 0)) || a.k - b.k; }).map(function (x) { return x.t.id; });
  }
  function arrows(d) {
    d = isObj(d) ? d : {}; var things = (Array.isArray(d.things) ? d.things : []).filter(function (t) { return isObj(t) && typeof t.id === "string" && t.id; }), by = {};
    things.forEach(function (t) { by[t.id] = t; });
    var rank = {}; order(things, d.row).forEach(function (id, i) { rank[id] = i; });
    var outs = {}, ins = {};
    (Array.isArray(d.lines) ? d.lines : []).forEach(function (l) {
      if (!isObj(l) || !by[l.a] || !by[l.b] || l.a === l.b) return;
      (outs[l.a] = outs[l.a] || []).push(l); ins[l.b] = (ins[l.b] || 0) + 1;
    });
    Object.keys(outs).forEach(function (a) { outs[a].sort(function (x, y) { return rank[x.b] - rank[y.b]; }); });
    var heads = Object.keys(outs).sort(function (a, b) { return rank[a] - rank[b]; }), starts = heads.filter(function (a) { return !ins[a]; });
    if (!starts.length && heads.length) starts = [heads[0]];
    var seen = {}, lit = [], fork = false, loop = false, runs = 0;
    function walk(id, via) {
      if (lit.length >= MAX) return;
      seen[id] = 1; lit.push(via && via.k !== false && via.id ? [id, via.id] : [id]);
      var go = (outs[id] || []).filter(function (l) { return !seen[l.b]; });
      if (go.length > 1) fork = true;
      (outs[id] || []).forEach(function (l) { if (seen[l.b]) { loop = true; return; } walk(l.b, l); });
    }
    function from(list) { list.forEach(function (s) { if (!seen[s] && lit.length < MAX) { runs++; walk(s, null); } }); }
    from(starts);
    from(heads);                                                      // a part of the path that only loops, reached from no start
    return { lit: lit, fork: fork, loop: loop, starts: runs };
  }
  var KEEP = ["c", "s", "nt", "lk", "sl", "vw", "wt", "wh", "fk", "nx"];
  function put(strip, things, steps, lit, pk, newId) {
    if (!isObj(strip)) return false; var before = JSON.stringify([strip.steps, (things || []).map(function (t) { return [t && t.shows, t && t.pk]; })]);
    var was = Array.isArray(strip.steps) ? strip.steps : [], ids = [], out = [];
    (Array.isArray(steps) ? steps : []).slice(0, MAX).forEach(function (s, i) {
      var o = isObj(was[i]) ? was[i] : null, id = o && o.id ? o.id : (typeof newId === "function" ? newId(ids.concat(was.map(function (x) { return x && x.id; }))) : "s" + (i + 1)), st = { id: id };
      if (o) KEEP.forEach(function (k) { if (o[k] !== undefined) st[k] = o[k]; });
      if (isObj(s) && s.name) st.name = String(s.name).slice(0, NAME); else if (o && o.name) st.name = o.name;
      if (isObj(s) && typeof s.nt === "string" && s.nt) st.nt = s.nt.slice(0, 400);      // a step's note given with it (plan row AL4: the remarkable's sentence)
      ids.push(id); out.push(st);
    });
    strip.steps = out;
    (things || []).forEach(function (t) {
      if (!isObj(t) || t.k === "steps") return; var sh = [], k0 = {};
      (lit || []).forEach(function (L, i) { if (i < ids.length && Array.isArray(L) && L.indexOf(t.id) >= 0) { sh.push(ids[i]); var p = pk && isObj(pk[i]) ? pk[i][t.id] : null; if (Array.isArray(p) && p.length) k0[ids[i]] = p.slice(0, 6); } });
      if (sh.length) { t.shows = sh; if (Object.keys(k0).length) t.pk = k0; else delete t.pk; } else { delete t.shows; delete t.se; delete t.pk; }
    });
    return JSON.stringify([strip.steps, (things || []).map(function (t) { return [t && t.shows, t && t.pk]; })]) !== before;
  }
  P.stepby = { lines: lines, script: script, arrows: arrows, put: put, MAX: MAX, BY: ["say", "arrows"] };
})();
