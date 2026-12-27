// A story that forks and steps with a condition on the data (PORTAL.forks; group SC-I: plan rows FX3 and FX4 of docs/plan-editor.md,
// section 22; the owner's observation 174, X2 "A step asks the room. The answer chooses the next steps, and a map shows the path taken",
// X3 "A step has a condition. Over budget, the warning step is in the story; under budget, it is skipped. Next month the deck adapts by
// itself"; decisions 3870 to 3877). Pure: values in, values out; no page, no screen, no store, no clock, no chance and no model. What it
// keeps is values on a strip's steps, so the one step rule (PORTAL.canvas.step), the one drawer and player (`stripDraw`, `stepper`), a
// dashboard's strip (PORTAL.dsteps) and the presentation file take them with no rule of their own.
//
// A step may keep:
//   fk  [{ t: words, to: a step's id }]   two to four choices; the story goes on along the one chosen (FX3)
//   nx  a step's id | "end"               where the story goes after this step (none: the next in order): a path's end rejoins
//   wh  { fg, op, v? }                    the step is in the story only while its rule holds (FX4): `fg` a live figure as Y1 keeps it
//                                         (PORTAL.figs.clean), `op` gt | lt | ge | le (against the number `v`); a rule kept by a
//                                         figure's colour (r | a | g, until step CL7) is let go: its step is in the story
//
//   NCH, OPS                         the most choices (4); the conditions' words in order
//   fkClean(v, ids) -> [{ t, to }] | undefined      choices kept (`ids`: the strip's step ids; a choice to none of them dropped)
//   nxClean(v, ids) -> id | "end" | undefined
//   whClean(v, fgClean) -> { fg, op, v? } | undefined   (`fgClean`: the figures' own cleaner; none given: any plain object)
//   holds(wh, val)  -> true | false | null           `val` { v: the figure } (null: not at hand -> null)
//   skipped(steps, valOf) -> [ids]                   the steps whose rule does not hold now (`valOf(fg)` the figure; unknown: kept)
//   next(steps, at, skip) -> id | undefined          the story's next step: from none the first; a fork's first choice; `nx`; else
//                                                    the next in order; skipped steps passed over; undefined: the story ends
//   paths(steps, skip) -> [{ id, choices: [{ t, to, steps: [ids] }], join }]  the map: each fork, each choice's path up to where
//                                                    the paths meet again (`join`, "" where they never do)
//   off(steps, trail, skip) -> [ids]                 the steps of the paths not taken along `trail` (the steps walked, in order)
//   said(wh, val)  -> { k: "in" | "out" | "unknown", op, v, c }   why a step is in or out, as values the screen puts in words
//   held(list, valOf) -> a slide's things as a file keeps them: the steps that hold today, their things (decision 3877)
// tools/check-forks.mjs checks it; run by tests/test_forks.py.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var STEP = /^s[a-z0-9]{1,8}$/, NCH = 4, TMAX = 40, OPS = ["gt", "lt", "ge", "le"], MAXW = 40;
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function words(t) { return typeof t === "string" ? t.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, TMAX) : ""; }
  function okId(id, ids) { return typeof id === "string" && STEP.test(id) && (!Array.isArray(ids) || ids.indexOf(id) >= 0); }
  function fkClean(v, ids) {
    if (!Array.isArray(v)) return undefined; var out = [], seen = {};
    v.forEach(function (c) { if (out.length >= NCH || !isObj(c) || !okId(c.to, ids) || seen[c.to]) return; seen[c.to] = 1; out.push({ t: words(c.t) || "", to: c.to }); });
    return out.length >= 2 ? out : undefined;
  }
  function nxClean(v, ids) { return v === "end" ? "end" : okId(v, ids) ? v : undefined; }
  function num(v) { if (typeof v === "string" && v.trim() === "") return NaN; if (typeof v === "boolean" || v === null) return NaN; return +v; }
  function whClean(v, fgClean) {
    if (!isObj(v) || OPS.indexOf(v.op) < 0) return undefined;
    var fg = typeof fgClean === "function" ? fgClean(v.fg) : isObj(v.fg) ? v.fg : null; if (!fg) return undefined;
    var n = num(v.v); if (!isFinite(n)) return undefined;
    return { fg: fg, op: v.op, v: Math.round(n * 1e6) / 1e6 };
  }
  function holds(wh, val) {
    if (!isObj(wh) || !isObj(val) || OPS.indexOf(wh.op) < 0) return null;
    var x = num(val.v); if (!isFinite(x)) return null;
    return wh.op === "gt" ? x > wh.v : wh.op === "lt" ? x < wh.v : wh.op === "ge" ? x >= wh.v : x <= wh.v;
  }
  function said(wh, val) { var h = holds(wh, val); return { k: h === null ? "unknown" : h ? "in" : "out", op: wh && wh.op, v: wh && wh.v }; }
  function list(steps) { return (Array.isArray(steps) ? steps : []).filter(function (s) { return isObj(s) && typeof s.id === "string"; }); }
  function skipped(steps, valOf) {
    var out = []; list(steps).forEach(function (s) { if (!isObj(s.wh)) return; var v = null; try { v = typeof valOf === "function" ? valOf(s.wh.fg) : null; } catch (e) { v = null; } if (holds(s.wh, v) === false) out.push(s.id); });
    return out;
  }
  function next(steps, at, skip) {
    var L = list(steps), sk = Array.isArray(skip) ? skip : [], ids = L.map(function (s) { return s.id; });
    var live = function (id) { return ids.indexOf(id) >= 0 && sk.indexOf(id) < 0; };
    var after = function (i) { for (var j = i + 1; j < ids.length; j++) if (live(ids[j])) return ids[j]; return undefined; };
    if (at == null) return after(-1);
    var i = ids.indexOf(at); if (i < 0) return undefined;
    var s = L[i];
    if (Array.isArray(s.fk)) { var c = s.fk.filter(function (x) { return x && live(x.to); })[0]; if (c) return c.to; }
    if (s.nx === "end") return undefined;
    var k = s.nx ? ids.indexOf(s.nx) : -1; if (k >= 0) return after(k - 1);      // a skipped step to go to: the first in the story from there
    return after(i);
  }
  // a choice's walk: the steps from `to` on, by `next`, until the story ends, a step comes round again or another fork is met
  function walk(steps, to, skip) {
    var out = [], L = list(steps), by = {}; L.forEach(function (s) { by[s.id] = s; });
    var at = to; while (at && out.length < MAXW && out.indexOf(at) < 0) { out.push(at); if (by[at] && Array.isArray(by[at].fk)) break; at = next(L, at, skip); }
    return out;
  }
  function paths(steps, skip) {
    var L = list(steps), sk = Array.isArray(skip) ? skip : [], out = [];
    L.forEach(function (s) {
      if (!Array.isArray(s.fk) || sk.indexOf(s.id) >= 0) return;
      var cs = s.fk.filter(function (c) { return c && sk.indexOf(c.to) < 0; }).map(function (c) { return { t: c.t, to: c.to, w: walk(L, c.to, sk) }; });
      if (!cs.length) return;
      var join = "";                                                   // the first step of the first path every other path reaches too
      for (var i = 0; i < cs[0].w.length && !join; i++) { var x = cs[0].w[i]; if (cs.every(function (c) { return c.w.indexOf(x) >= 0; })) join = x; }
      out.push({ id: s.id, join: join, choices: cs.map(function (c) { var k = join ? c.w.indexOf(join) : -1; return { t: c.t, to: c.to, steps: k >= 0 ? c.w.slice(0, k) : c.w }; }) });
    });
    return out;
  }
  function off(steps, trail, skip) {
    var T = Array.isArray(trail) ? trail : [], out = [];
    paths(steps, skip).forEach(function (f) {
      var i = T.indexOf(f.id); if (i < 0) return; var took = T[i + 1];
      f.choices.forEach(function (c) { if (took !== undefined && c.steps.indexOf(took) >= 0) return; if (took === undefined) return; c.steps.forEach(function (id) { if (T.indexOf(id) < 0 && out.indexOf(id) < 0) out.push(id); }); });
    });
    return out;
  }
  // a slide's things as a presentation file keeps them (decision 3877, "The steps that hold on the day of the download"): the strip without
  // the steps out of the story now (`skipped`), a choice or a jump to one of them let go, a thing that shows only in them left out, the
  // others' `shows` without them. A new list; nothing handed in is changed
  function held(list, valOf) {
    var L = Array.isArray(list) ? list : [], sp = L.filter(function (q) { return isObj(q) && q.k === "steps" && Array.isArray(q.steps); })[0];
    var sk = sp ? skipped(sp.steps, valOf) : []; if (!sk.length) return L.slice();
    var copy = function (v) { return JSON.parse(JSON.stringify(v)); }, out = [];
    L.forEach(function (q) {
      if (!isObj(q)) return;
      if (q === sp) { var s2 = copy(q); s2.steps = s2.steps.filter(function (s) { return sk.indexOf(s.id) < 0; }); var ids = s2.steps.map(function (s) { return s.id; });
        s2.steps.forEach(function (s) { if (s.fk) { s.fk = fkClean(s.fk, ids.filter(function (x) { return x !== s.id; })); if (!s.fk) delete s.fk; } if (s.nx && s.nx !== "end" && ids.indexOf(s.nx) < 0) delete s.nx; });
        if (s2.steps.length) out.push(s2); return; }
      if (!Array.isArray(q.shows) || !q.shows.some(function (x) { return sk.indexOf(x) >= 0; })) { out.push(q); return; }
      var sh = q.shows.filter(function (x) { return sk.indexOf(x) < 0; }); if (!sh.length) return;
      var t = copy(q); t.shows = sh; out.push(t);
    });
    return out;
  }
  P.forks = { held: held, NCH: NCH, OPS: OPS, fkClean: fkClean, nxClean: nxClean, whClean: whClean, holds: holds, said: said, skipped: skipped, next: next, paths: paths, off: off };
})();
