    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: spGet, spOn, spOver, spPut, spSec, spSeedAll, spStep, spTile
    uses head.js: C, colon, coreOn, cv, E, edit, el, look, P, T
    uses screen.js: say
    uses steps.js: stepAt, stepById, stepEdit, stepMk, stepNo, stripObj
    */
    // ---- a spotlight step (plan step ST7; the owner's observation 174, "S9 spotlight": "A step lights a place on the slide, not a thing: a
    // circle of light glides from one spot to the next and the rest goes dark"). The strip's Outside the step says Spotlight (`out` "spot");
    // each step keeps its stop (`sl`: its middle and size in inches, its shape), taken once from where its things stand when the spotlight is
    // turned on (PORTAL.spotlight.seed), then a value of its own: with a step in hand its stop stands on the slide as a ring, dragged to move
    // it, its handle to size it; the card "Step n's spotlight" chooses its shape (Circle, Oval, Box; icons named on hover) and lays it round
    // the step's things again. The dark and the glide are Y3's one rule (PORTAL.spotlight, PORTAL.spotbox.dark); every change one step of Undo.
    // ONE card and ONE rule on a slide and a dashboard (plan step AF-B3; the owner's observation 327, "Same card, follows tiles"): on a
    // dashboard's strip the same card chooses the light's shape and its size; its place is never kept there (the tiles flow with the
    // window): the light always sits on the step's tiles as they stand (PORTAL.spotlight.round), so there is no ring to drag and no
    // "Round its things". What a step keeps there is its `sl` too: its shape `f` and, as `w`, how large the light is against its
    // tiles (1: just round them); a step that keeps none: a box round them, as a dashboard's spotlight step always was
    function spOn() { var q = stripObj(); return !!(q && q.out === "spot" && coreOn("spot") && (q.tile || E.mode === "slide")); }      // where it is allowed: the core engine's one table (plan step OL0, its row "spot")
    // the step a stop is set for: the one in hand, else the strip's step whose card stands open (its first)
    function spStep() { var q = stripObj(); if (!q) return null; return stepById(E.stepIn) || q.steps[stepAt()] || null; }
    // a step's first stop: a circle round the things that show in it, by the spotlight's rule
    function spSeed(id) { var S = C.size(look()), boxes = (cv().objs || []).filter(function (x) { return x.k !== "steps" && x.shows && x.shows.indexOf(id) >= 0; }).map(function (x) { return { x: x.x, y: x.y, w: x.w, h: x.h }; }); return P.spotlight ? P.spotlight.seed(boxes, S) : { x: S.w / 2, y: S.h / 2, w: 2.5, h: 2.5 }; }
    // the spotlight turned on: every step with no stop of its own is given one (the work done for the user), in the same step of Undo
    function spSeedAll(q) { q.steps.forEach(function (st) { if (!st.sl) { var sd = spSeed(st.id); if (sd) st.sl = sd; } }); }
    function spTile() { var q = stripObj(); return !!(q && q.tile); }      // the strip over a dashboard's tiles: its light follows them
    function spRound(st) { var R = P.spotlight && P.spotlight.ROUND_S || [0.5, 3, 1], sl = st && st.sl || {}; return { f: !(st && st.sl) ? "box" : C.SPOT_FS.indexOf(sl.f) >= 0 ? sl.f : "circle", w: sl.w >= R[0] && sl.w <= R[1] ? sl.w : R[2] }; }
    function spSet(fn, o) { var st = spStep(); if (!st) return;
      if (spTile()) { stepEdit(function () { var v = spRound(st); fn(v); st.sl = { x: 0, y: 0, w: v.w, h: v.w, f: v.f }; E.changed = true; }, { burst: !!(o && o.burst) }); return; }
      edit(function () { var sl = Object.assign({}, st.sl || spSeed(st.id)); fn(sl); var S = C.size(look()), c = P.spotlight ? P.spotlight.stopClean(sl, S) : sl; if (c) st.sl = c; E.changed = true; }, { burst: !!(o && o.burst), quiet: !!(o && o.quiet) }); }
    // the ring on the slide: the stop of the step in hand, dragged by its body, sized by its handle (Shift keeps a box's or an oval's shape)
    function spOver(O) {
      if (!spOn() || spTile() || !E.stepIn) return; var st = stepById(E.stepIn); if (!st) return;
      var sl = st.sl || spSeed(st.id), z = E.ppi, f = sl.f || "circle", w = sl.w * z, h = (f === "circle" ? sl.w : sl.h || sl.w) * z;
      var ring = el("div", { class: "ed-spot" + (f === "box" ? " box" : ""), id: "ed-spot", role: "img", "aria-label": colon(T("Spotlight of step"), stepMk(stepNo(st.id) - 1)) });
      ring.style.cssText = "left:" + (sl.x * z - w / 2) + "px;top:" + (sl.y * z - h / 2) + "px;width:" + w + "px;height:" + h + "px";
      var hd = el("i", { class: "ed-spoth", "data-sph": "1", "aria-hidden": "true" }); ring.appendChild(hd);
      ring.addEventListener("pointerdown", function (e) {
        if (e.button > 0) return; e.stopPropagation(); e.preventDefault(); try { ring.setPointerCapture(e.pointerId); } catch (x) {}
        var size = e.target === hd, x0 = e.clientX, y0 = e.clientY, s0 = { x: sl.x, y: sl.y, w: sl.w, h: f === "circle" ? sl.w : sl.h || sl.w }, moved = false;
        function mv(ev) { var dx = (ev.clientX - x0) / z, dy = (ev.clientY - y0) / z; if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) > 2) moved = true; if (!moved) return;
          var n = size ? { x: s0.x, y: s0.y, w: Math.max(0.3, s0.w + dx * 2), h: Math.max(0.3, s0.h + dy * 2) } : { x: s0.x + dx, y: s0.y + dy, w: s0.w, h: s0.h };
          if (size && (f === "circle" || ev.shiftKey)) { var k = Math.max(n.w / s0.w, n.h / s0.h); n.w = s0.w * k; n.h = s0.h * k; }
          ring._n = n; var ww = n.w * z, hh = (f === "circle" ? n.w : n.h) * z; ring.style.left = (n.x * z - ww / 2) + "px"; ring.style.top = (n.y * z - hh / 2) + "px"; ring.style.width = ww + "px"; ring.style.height = hh + "px"; }
        function up() { ring.removeEventListener("pointermove", mv); ring.removeEventListener("pointerup", up); ring.removeEventListener("pointercancel", up); var n = ring._n; if (!moved || !n) return; spSet(function (q) { q.x = n.x; q.y = n.y; q.w = n.w; q.h = n.h; }); say(size ? "The light is sized." : "The light stands here on this step."); }
        ring.addEventListener("pointermove", mv); ring.addEventListener("pointerup", up); ring.addEventListener("pointercancel", up);
      });
      O.appendChild(ring);
    }
    // the card of the strip's panel: the step's light's shape, its size, laid round its things again
    function spSec() {
      var tl = spTile(), R = P.spotlight && P.spotlight.ROUND_S || [0.5, 3, 1];
      return { id: "spot", title: function () { var st = spStep(); return T("Step " + stepMk(st ? stepNo(st.id) - 1 : 0) + "'s spotlight"); }, when: spOn,
        summary: function () { var st = spStep(), f = tl ? spRound(st).f : st && st.sl && st.sl.f || "circle"; return T(f === "box" ? "Box" : f === "oval" ? "Oval" : "Circle"); },
        note: tl ? "The light always sits on the step's tiles, wherever they stand." : "Take a step in hand: its light stands on the slide; drag it to move it, its handle to size it.",
        rows: [{ ctl: "seg", key: "sp.slf", label: "Shape", id: "ed-sp-slf", only: true, say: false, opts: [["circle", "Circle", ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z"]], ["oval", "Oval", ["M12 6c5.5 0 10 2.7 10 6s-4.5 6-10 6S2 15.3 2 12s4.5-6 10-6z"]], ["box", "Box", ["M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"]]] },
          { ctl: "num", key: "sp.slw", label: "Size", unit: "in", min: 0.3, max: 20, step: 0.1, dec: 2, id: "ed-sp-slw", when: function () { return !tl; } },
          { ctl: "slider", key: "sp.slk", label: "Size", unit: "%", min: R[0] * 100, max: R[1] * 100, step: 5, mark: true, id: "ed-sp-slk", when: function () { return tl; } },      // against its tiles (100: just round them)
          { ctl: "button", key: "sp.slr", when: function () { return !tl; }, label: "Place", id: "ed-sp-slr", icon: ["M12 3v3", "M12 18v3", "M3 12h3", "M18 12h3", "M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z"], words: "Round its things", act: function () { var st = spStep(); if (!st) return; var sd = spSeed(st.id); spSet(function (q) { q.x = sd.x; q.y = sd.y; q.w = sd.w; q.h = sd.h; }); say("The light stands round the step's things."); } }] };
    }
    function spGet(k) { if (spTile()) { var v = spRound(spStep()); return k === "sp.slf" ? v.f : Math.round(v.w * 100); } var st = spStep(), sl = st && (st.sl || spSeed(st.id)); if (!sl) return undefined; return k === "sp.slf" ? sl.f || "circle" : sl.w; }
    function spPut(k, v, o) {
      if (spTile()) { if (k === "sp.slf") spSet(function (q) { q.f = v; }); else if (k === "sp.slk" && +v > 0) spSet(function (q) { q.w = Math.round(+v) / 100; }, { burst: true }); return; }
      if (k === "sp.slf") { spSet(function (q) { q.f = v; if (v === "circle") q.h = q.w; else if (v !== "circle" && (!q.h || q.h === q.w)) q.h = Math.max(0.3, Math.round(q.w * (v === "oval" ? 0.6 : 0.7) * 100) / 100); }); return; }
      if (k === "sp.slw") { var r = +v; if (!(r > 0)) return; spSet(function (q) { var k0 = r / (q.w || r); q.w = r; q.h = (q.f || "circle") === "circle" ? r : Math.max(0.3, (q.h || r) * k0); }, { burst: true, quiet: !!(o && o.live) }); }
    }
