  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: appears, stepsHid
  uses model.js: enterClean, LIMITS
  uses objects.js: newId, newStep
  */
  // ---- Appears (step PS1; the points P69 to P71 of the deep dive: "Make a thing appear on the next press", "Bring in bullets one by one",
  // "Entrances and exits"; decisions 5930 to 5934). A row on a thing says when it comes where its slide is presented: with the slide, on
  // the next press, after the one before. What it writes is ordinary steps, so the one step rule (`step`), the one drawer and player
  // (`stepShow`, `stepper`), the timeline and the presentation file take them as they are; pure, on the slide's own list of things:
  //   on a thing: `ap` 1 (it waits for its step and stays once it has come), `pts` 1 (a text, point by point: one step a point)
  //   on a step:  `ow` 1 (made by such a row), `un` 1 (out of sight: the strip is full at nine), `au` 1 (it is taken by itself once the one before has come), `ex` 1 (a press in which a
  //               thing only goes)
  //   on the strip: `by` "rows": a slide with no strip of its own keeps its steps here, never drawn, chosen or listed (`stepsHid`)
  // Read, a slide shows everything; presented, a thing that waits is not there until its step (`step`'s `wait`).
  //   appears.of(list, id)        -> { way: "with" | "press" | "after", pts, points (how many), at, n (its press among the slide's; 0: none) }
  //   appears.set(list, ids, way) -> "" when kept, "full" when no step is left (`ids`: a thing with its group)
  //   appears.points(list, id, on) -> "" | "full"
  //   appears.tidy(list)          -> the list as it must stand: a text's steps as many as its points, a press for what goes and none
  //                                  after it, no step of a row's that nothing shows in, no strip kept for nothing
  //   appears.shut(list, strip?)  -> the strip taken off the slide: the steps the rows need stay, kept out of sight
  //   appears.groups(paras)       -> [[paragraph places]] a point: an indented paragraph, or an empty one, comes with the point above it
  function stepsHid(q) { return !!q && q.k === "steps" && q.by === "rows"; }
  var appears = (function () {
    function strip(list) { return list.filter(function (q) { return q && q.k === "steps" && q.of !== "theme"; })[0] || null; }
    function by(list, id) { return list.filter(function (q) { return q && q.id === id; })[0] || null; }
    function ids(sp) { return sp ? sp.steps.map(function (s) { return s.id; }) : []; }
    function stepOf(sp, id) { return sp ? sp.steps.filter(function (s) { return s.id === id; })[0] || null : null; }
    function mine(q) { return q && q.of !== "theme" && q.k !== "steps"; }
    function groups(paras) {
      var out = []; (Array.isArray(paras) ? paras : []).forEach(function (p, i) {
        var said = p && ((p.runs && p.runs.some(function (x) { return x.t; })) || p.t); if (out.length && (!said || p.lv)) out[out.length - 1].push(i); else out.push([i]);
      });
      return out;
    }
    function pointsOf(q) { return q && q.k === "text" ? groups(q.paras).length : 0; }
    function order(sp, q) { var o = ids(sp); q.shows = o.filter(function (x) { return (q.shows || []).indexOf(x) >= 0; }); if (!q.shows.length) delete q.shows; }
    function room(sp) { return sp.steps.length < LIMITS.rowsteps; }
    function add(sp, at, au) { var st = { id: newStep(ids(sp)), ow: 1 }; if (au) st.au = 1; sp.steps.splice(at, 0, st); return st; }
    function make(list) { var sp = strip(list); if (sp) return sp; sp = { id: newId(), k: "steps", by: "rows", x: 0, y: 0, w: 1, h: 0.3, steps: [] }; while (by(list, sp.id)) sp.id = newId(); return under(list, sp); }
    function under(list, sp) { var i = 0; while (i < list.length && list[i] && list[i].of === "theme") i++; list.splice(i, 0, sp); return sp; }      // under the slide's own things, so their order never meets it
    function end(sp) { var n = sp.steps.length; while (n && sp.steps[n - 1].ex) n--; return n; }
    // a press, not a step taken by itself, stands after the step `last`
    function pressAfter(sp, last) { return sp.steps.some(function (s, i) { return i > last && !s.au; }); }
    function tidy(list) {
      var sp = strip(list), goes = list.filter(function (q) { return mine(q) && q.se && q.se.out && (q.ap || !q.shows); });
      list.forEach(function (q) { if (!mine(q)) return; if (q.pts && (!q.ap || pointsOf(q) < 2)) { delete q.pts; if (q.ap && sp && q.shows) q.shows = q.shows.slice(0, 1); } });
      if (!sp) { if (goes.length) sp = make(list); else { list.forEach(function (q) { if (q) { delete q.ap; delete q.pts; } }); return list; } }
      list.forEach(function (q) {
        if (!mine(q) || !q.ap) return; order(sp, q); if (!q.shows) { delete q.ap; delete q.pts; return; }
        if (!q.pts) return;
        var n = pointsOf(q), first = stepOf(sp, q.shows[0]);
        while (q.shows.length < n && room(sp)) q.shows.push(add(sp, ids(sp).indexOf(q.shows[q.shows.length - 1]) + 1, first.au).id);
        q.shows = q.shows.slice(0, n); q.shows.forEach(function (x) { var s = stepOf(sp, x); if (s.ow && first.ow) { if (first.au) s.au = 1; else delete s.au; } });
      });
      var was = sp.steps.filter(function (s) { return s.ex; })[0], used = {}; list.forEach(function (q) { if (mine(q)) (q.shows || []).forEach(function (x) { used[x] = 1; }); });
      sp.steps = sp.steps.filter(function (s) { return !s.ow || used[s.id]; }); sp.steps.forEach(function (s) { delete s.ex; });
      var o = ids(sp), lone = goes.some(function (q) { return !pressAfter(sp, q.shows ? Math.max.apply(null, q.shows.map(function (x) { return o.indexOf(x); })) : -1); });
      if (lone && room(sp)) { var ex = add(sp, sp.steps.length); ex.ex = 1; if (was && ids(sp).indexOf(was.id) < 0) ex.id = was.id; }      // the same press keeps its name: a tidy slide tidied again is the same
      // a strip shows nine: what a row wrote beyond them is kept out of sight, so the row never fails
      var left = LIMITS.steps - sp.steps.filter(function (s) { return !s.ow; }).length; sp.steps.forEach(function (s) { if (s.ow && !stepsHid(sp) && left-- <= 0) s.un = 1; else delete s.un; });
      if (stepsHid(sp) && !sp.steps.length) list.splice(list.indexOf(sp), 1);
      return list;
    }
    function set(list, who, way) {
      var Q = who.map(function (id) { return by(list, id); }).filter(mine), sp = strip(list); if (!Q.length) return "";
      if (way !== "press" && way !== "after") {
        Q.forEach(function (q) { if (!q.ap) return; delete q.ap; delete q.pts; if (q.shows) { q.shows = q.shows.filter(function (x) { return !(stepOf(sp, x) || { ow: 1 }).ow; }); if (!q.shows.length) delete q.shows; } if (!q.shows && q.se) { q.se = q.se.out ? enterClean({ out: q.se.out, to: q.se.to, s: q.se.s, d: q.se.d }, q.k) : undefined; if (!q.se) delete q.se; } });
        tidy(list); return "";
      }
      sp = make(list); tidyEx(sp); var o = ids(sp), at = -1;
      Q.forEach(function (q) { (q.shows || []).forEach(function (x) { var i = o.indexOf(x); if (i >= 0 && (at < 0 || i < at)) at = i; }); });
      var st = at >= 0 ? sp.steps[at] : null, alone = st && st.ow && !list.some(function (q) { return mine(q) && Q.indexOf(q) < 0 && (q.shows || []).indexOf(st.id) >= 0; });
      if (!st || (!alone && (way === "after" || st.au))) {             // a step of its own: at the end, or right after the one it stood in with others
        if (!room(sp)) { tidy(list); return "full"; }
        var nw = add(sp, st ? at + 1 : end(sp), way === "after");
        Q.forEach(function (q) { q.shows = (q.shows || []).filter(function (x) { return !st || x !== st.id; }).concat([nw.id]); });
      } else if (alone) { if (way === "after") st.au = 1; else delete st.au; }
      Q.forEach(function (q) { if (!q.shows) q.shows = Q[0].shows.slice(); q.ap = 1; });
      tidy(list); return "";
    }
    function tidyEx(sp) { sp.steps = sp.steps.filter(function (s) { return !s.ex; }); }
    function points(list, id, on) {
      var q = by(list, id), sp = strip(list); if (!q || !q.ap || !sp) return "";
      if (!on) { delete q.pts; q.shows = q.shows.slice(0, 1); tidy(list); return ""; }
      var n = pointsOf(q); if (n < 2) return ""; tidyEx(sp); if (sp.steps.length + n - q.shows.length > LIMITS.rowsteps) { tidy(list); return "full"; }
      q.pts = 1; tidy(list); return "";
    }
    function of(list, id) {
      var q = by(list, id), sp = strip(list), out = { way: "with", pts: !!(q && q.pts), points: pointsOf(q), at: 0, n: 0, unseen: !!(q && q.ap && sp && !stepsHid(sp) && (q.shows || []).some(function (x) { return (stepOf(sp, x) || {}).un; })) }; if (sp) out.n = sp.steps.filter(function (s) { return !s.au; }).length;
      if (!q || !q.ap || !sp || !q.shows) return out; var o = ids(sp), i = o.indexOf(q.shows[0]); if (i < 0) return out;
      out.way = sp.steps[i].au ? "after" : "press"; out.at = sp.steps.slice(0, i + 1).filter(function (s) { return !s.au; }).length; return out;
    }
    function shut(list, off) {
      var sp = off || strip(list); if (!sp) return list; var keep = {}; list.forEach(function (q) { if (mine(q)) { if (q.ap) (q.shows || []).forEach(function (x) { keep[x] = 1; }); else { if (q.shows) delete q.se; delete q.shows; delete q.pk; } } });
      var st = sp.steps.filter(function (s) { return keep[s.id]; }).map(function (s) { var o = { id: s.id, ow: 1 }; if (s.au) o.au = 1; return o; });
      Object.keys(sp).forEach(function (k) { if (["id", "k", "x", "y", "w", "h"].indexOf(k) < 0) delete sp[k]; }); sp.by = "rows"; sp.steps = st;
      if (list.indexOf(sp) >= 0) list.splice(list.indexOf(sp), 1); if (st.length) under(list, sp); return tidy(list);
    }
    return { of: of, set: set, points: points, tidy: tidy, shut: shut, groups: groups, strip: strip };
  })();
