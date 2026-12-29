    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: cmGet, cmOn, cmOver, cmPut, cmSec
    uses head.js: C, chosen, colon, coreOn, cv, E, edit, el, look, P, T
    uses screen.js: say
    uses steps.js: stepById, stepEdit, stepMk, stepNo, stripObj
    uses spotstep.js: spStep, spTile
    */
    // ---- the camera (plan steps FX1 and F1; the owner's observations 163, "the camera flying through one world", and 174, "X1 the
    // camera (a step moves the view)"). A step keeps the view it shows (`cm`, PORTAL.camera's values): none (the whole slide), its things
    // (the box round the things that show in it, wherever they stand), or a place of its own (its middle and its zoom). With a step in
    // hand (or the strip chosen: the step its card says) its view stands on the slide as a frame, dragged to move it, its handle to zoom;
    // the card "Step n's camera" chooses which.
    // Where the slide is read or presented, walking the steps flies the view from one to the next (the one drawer, `stepShow`); the
    // editing screen itself never moves. ONE card and ONE rule on a slide and a dashboard (observation 274): on a dashboard's strip the
    // same card says Whole or Its tiles (the tiles flow with the window, so a view there always follows them: a tour from tile to tile)
    function cmOn() { var q = stripObj(); return !!(q && P.camera && coreOn("camera") && (q.tile || E.mode === "slide")); }      // where it is allowed: the core engine's one table (its row "camera")
    function cmBoxes(id) { return (cv().objs || []).filter(function (x) { return x.k !== "steps" && x.shows && x.shows.indexOf(id) >= 0; }).map(function (x) { return { x: x.x, y: x.y, w: x.w, h: x.h }; }); }
    function cmMode(st) { var c = st ? P.camera.clean(st.cm) : undefined; return !c ? "" : c.f ? "f" : "own"; }
    function cmView(st) { return P.camera.view(st && st.cm, st ? cmBoxes(st.id) : [], C.size(look())); }
    function cmSet(fn, o) { var st = spStep(); if (!st) return;
      if (spTile()) { stepEdit(function () { fn(st); E.changed = true; }, { burst: !!(o && o.burst) }); return; }
      edit(function () { fn(st); E.changed = true; }, { burst: !!(o && o.burst), quiet: !!(o && o.quiet) }); }
    function cmOwn(st, v) { var S = C.size(look()), c = P.camera.view({ x: v.x, y: v.y, z: v.z }, [], S); st.cm = { x: c.x, y: c.y, z: c.z }; }
    // the frame on the slide: the view of the step in hand, dragged by its body, zoomed by its handle
    function cmOver(O) {
      if (!cmOn() || spTile()) return;
      var st = E.stepIn ? stepById(E.stepIn) : chosen().some(function (x) { return x.k === "steps"; }) ? spStep() : null; if (!st || !cmMode(st)) return;      // the step in hand, else (the strip chosen) the step its card says
      var S = C.size(look()), v = cmView(st), z = E.ppi, w = S.w / v.z * z, h = S.h / v.z * z;
      var fr = el("div", { class: "ed-cam", id: "ed-cam", role: "img", "aria-label": colon(T("Camera of step"), stepMk(stepNo(st.id) - 1)) }), tag = el("span", { class: "ed-camt", text: T("Camera") });
      fr.style.cssText = "left:" + (v.x * z - w / 2) + "px;top:" + (v.y * z - h / 2) + "px;width:" + w + "px;height:" + h + "px";
      var hd = el("i", { class: "ed-spoth", "data-cmh": "1", "aria-hidden": "true" }); fr.appendChild(tag); fr.appendChild(hd);
      fr.addEventListener("pointerdown", function (e) {
        if (e.button > 0) return; e.stopPropagation(); e.preventDefault(); try { fr.setPointerCapture(e.pointerId); } catch (x) {}
        var size = e.target === hd, x0 = e.clientX, y0 = e.clientY, moved = false, Zs = P.camera.Z;
        function mv(ev) { var dx = (ev.clientX - x0) / z, dy = (ev.clientY - y0) / z; if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) > 2) moved = true; if (!moved) return;
          var n = size ? { x: v.x, y: v.y, z: Math.max(Zs[0], Math.min(Zs[1], S.w / Math.max(S.w / Zs[1], S.w / v.z + dx * 2))) } : { x: v.x + dx, y: v.y + dy, z: v.z };
          n = P.camera.view(n, [], S); fr._n = n; var ww = S.w / n.z * z, hh = S.h / n.z * z; fr.style.left = (n.x * z - ww / 2) + "px"; fr.style.top = (n.y * z - hh / 2) + "px"; fr.style.width = ww + "px"; fr.style.height = hh + "px"; }
        function up() { fr.removeEventListener("pointermove", mv); fr.removeEventListener("pointerup", up); fr.removeEventListener("pointercancel", up); var n = fr._n; if (!moved || !n) return; cmSet(function (q) { cmOwn(q, n); }); say(size ? "The view is zoomed." : "The view stands here on this step."); }
        fr.addEventListener("pointermove", mv); fr.addEventListener("pointerup", up); fr.addEventListener("pointercancel", up);
      });
      O.appendChild(fr);
    }
    // the card of the strip's panel: what the step shows, its zoom, laid round its things again
    function cmSec() {
      var tl = spTile(), Zs = P.camera.Z;
      var IW = ["M4 6h16v12H4z"], IT = ["M4 6h16v12H4z", "M9 10h6v4H9z"], IO = ["M4 6h16v12H4z", "M12 9v6", "M9 12h6"];
      return { id: "cam", title: function () { var st = spStep(); return T("Step " + stepMk(st ? stepNo(st.id) - 1 : 0) + "'s camera"); }, when: cmOn,
        summary: function () { var m = cmMode(spStep()); return T(m === "f" ? (tl ? "Its tiles" : "Its things") : m === "own" ? "A place of its own" : "Whole"); },
        note: tl ? "Walking the steps tours the dashboard: the view moves to each step's tiles, wherever they stand." : "Walking the steps flies the view from one step to the next. Take a step in hand: its view stands on the slide as a frame; drag it to move it, its handle to zoom.",
        rows: [{ ctl: "seg", key: "sp.cmm", label: "View", id: "ed-sp-cmm", only: true, say: false, opts: tl ? [["", "Whole", IW], ["f", "Its tiles", IT]] : [["", "Whole", IW], ["f", "Its things", IT], ["own", "A place of its own", IO]] },
          { ctl: "slider", key: "sp.cmz", label: "Zoom", unit: "×", min: Zs[0], max: Zs[1], step: 0.1, dec: 1, id: "ed-sp-cmz", when: function () { return !tl && cmMode(spStep()) === "own"; } }] };
    }
    function cmGet(k) { var st = spStep(); if (!st) return undefined; return k === "sp.cmm" ? cmMode(st) : cmView(st).z; }
    function cmPut(k, v, o) {
      if (k === "sp.cmm") {
        if (v === cmMode(spStep())) return;
        cmSet(function (q) { if (v === "f") q.cm = { f: 1 }; else if (v === "own" && !spTile()) { var w = cmView(q.cm ? q : { id: q.id, cm: { f: 1 } }); cmOwn(q, { x: w.x, y: w.y, z: Math.max(w.z, w.z > 1.01 ? w.z : P.camera.Z[2]) }); } else delete q.cm; });
        say(v === "f" ? (spTile() ? "This step's view follows its tiles." : "This step's view follows its things.") : v === "own" ? "This step's view is a place of its own: drag its frame on the slide." : "This step shows the whole."); return;
      }
      if (k === "sp.cmz") { var r = +v; if (!(r >= 1)) return; cmSet(function (q) { var w = cmView(q); cmOwn(q, { x: w.x, y: w.y, z: r }); }, { burst: true, quiet: !!(o && o.live) }); }
    }
