    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: tlPaint, tlRow
    uses head.js: C, colon, E, el, IC, icon, O_DASH, objOf, P, T
    uses screen.js: layout, say, sayOwn
    uses drawing.js: nameOf
    uses gestures.js: choose
    uses steps.js: stepById, stepColour, stepEdit, stepGroup, stepIds, stepMk, stepObj, stepThings, stripObj
    */
    // ---- a timeline of the steps (plan step ST3; the owner's observations 174, "S4 timeline", and 235, "A band under the slide": "a fold-up
    // band under the slide on the editing screen, opened from the step strip; rows drag to reorder"). One band for a slide and a dashboard:
    // a row a step (its mark, its name, its things as chips on a track, its seconds), dragged by its grip or moved by Earlier and Later;
    // the numbers follow at once and the things keep their steps (they name a step by its id; only the strip's order changes). The band is
    // the home of timing: each thing of a step a bar (when it starts, how long it lasts: the canvas's `stepTrack` on `enterTimes`), its
    // wait dragged by the bar and its length by its end, one value with the panel's Waits and Lasts; the step's own seconds (plan step ST4)
    // typed in its row. "In reading order" puts the steps in the order their things are read (the rule `stepRead`). What it asks is the
    // canvas's pure rules through `tlSrc()`, for the slide's strip or the dashboard's handed as a thing; every change one step of Undo
    function tlSrc() {
      // (plan step AF-B: one source. The strip and its things are asked through the steps' one adapter, editor/steps.js: a slide's own,
      // or the strip and the tiles a dashboard hands as things; a change is kept where the strip lives, `stepEdit`)
      var q = stripObj(); if (!q || !q.steps.length || E.mode !== "slide") return null;
      var tl = !!q.tile, things = stepThings().filter(function (x) { return x.k !== "steps" && x.shows && x.shows.length; }), secs0 = {};
      q.steps.forEach(function (x) { if (x.s) secs0[x.id] = x.s; });
      return { dash: tl, steps: q.steps.map(function (x, i) { return { id: x.id, mark: stepMk(i), name: x.name || "", c: stepColour(i).hex, s: x.s || 0 }; }),
        track: C.stepTrack({ order: stepIds(), things: things, tm: q.tm, s: q.s, secs: secs0 }), s: q.s || C.STEP_S[2],
        name: function (id) { if (tl) { var n = ""; try { n = O_DASH.api.tileName(id); } catch (e) { n = ""; } return n || T("A tile"); } var x = objOf(id); return x ? x.nm || nameOf(x) : ""; },
        order: function (ids) { var q1 = stripObj(); if (!q1) return; stepEdit(function () { var by = {}; q1.steps.forEach(function (x) { by[x.id] = x; }); q1.steps = ids.map(function (id) { return by[id]; }).filter(Boolean); stepThings().forEach(function (x) { if (x.shows) x.shows = ids.filter(function (id) { return x.shows.indexOf(id) >= 0; }); }); E.changed = true; }, { said: tl ? "The steps stand in their new order." : "" }); },
        read: function () { var next = C.stepRead({ order: stepIds(), things: stepThings().filter(function (x) { return x.k !== "steps" && x.shows && x.shows.length; }) }); if (next.join(" ") === stepIds().join(" ")) return false; this.order(next); return true; },
        time: function (id, k, v) { var x = stepObj(id); if (!x) return; stepEdit(function () { stepGroup(x.id).forEach(function (m) { var se = Object.assign({}, m.se || {}); if (v === "" || v == null) delete se[k]; else se[k] = v; se = C.enterClean(se, m.tile ? "tile" : m.k); if (se) m.se = se; else delete m.se; }); E.changed = true; }, { burst: true }); },
        secs: function (id, v) { var q1 = stripObj(), st = stepById(id); if (!q1 || !st) return; stepEdit(function () { var z = Math.round(Math.max(C.STEP_S[0], Math.min(C.STEP_S[1], +v || 0)) * 10) / 10; if (!(+v > 0) || z === (q1.s || C.STEP_S[2])) delete st.s; else st.s = z; E.changed = true; }, { burst: true }); },
        pick: function (id) { if (tl) { try { O_DASH.api.choose(id); } catch (e) {} return; } if (objOf(id)) choose([id]); }, has: function (id) { var x = stepObj(id); return !!(x && x.se && x.se["in"]); } };
    }
    // the strip's panel's row that opens the band (a slide's and a dashboard's): its name on the left, the button on the right
    function tlRow(id) { return { ctl: "button", key: "sp.tl", label: "Timeline", id: id, icon: ["M4 7h9", "M7 12h11", "M5 17h7", "M3 3v18"], words: function () { return E.tlOn ? "Fold the timeline" : "Open the timeline"; }, act: function () { tlOpen(); } }; }
    // the band opened or folded (from the strip's panel, or its own fold button); it stays open as long as there is a strip to show
    function tlOpen(on) { E.tlOn = on == null ? !E.tlOn : !!on; tlPaint(); if (E.panel) E.panel.paint(); if (E.tlOn) { var f = E.tl && E.tl.querySelector(".ed-tl-r .ed-tl-g"); if (f) f.focus({ preventScroll: true }); } }
    function tlPaint() {
      if (!E.room) return;
      var S = E.tlOn ? tlSrc() : null, was = E.tlH || 0;
      if (!E.tl) {
        E.tl = el("section", { class: "ed-tline", id: "ed-tl", "aria-label": T("Timeline of the steps"), hidden: "" });
        E.room.appendChild(E.tl);
      }
      E.tl.hidden = !S; E.tlH = 0;
      if (!S) { if (was) layout(false); return; }
      var B = E.tl, keep = document.activeElement && B.contains(document.activeElement) ? document.activeElement.id : "";
      B.textContent = "";
      var head = el("header", { class: "ed-tl-h" }, [el("b", { class: "ed-tl-t", text: T("Timeline") }), el("span", { class: "ed-tl-sub", text: T(S.steps.length === 1 ? "1 step" : S.steps.length + " steps") }), el("span", { class: "ed-grow" })]);
      var rd = el("button", { type: "button", class: "tb ed-tl-read", id: "ed-tl-read", title: T("Order the steps as their things are read: top to bottom, then left to right") }, [icon(["M4 6h16", "M4 12h10", "M4 18h6", "M18 13v6", "M15.5 16.5L18 19l2.5-2.5"]), el("span", { text: T("In reading order") })]);
      rd.addEventListener("click", function () { var moved = S.read(); say(moved ? "The steps stand in reading order." : "The steps already stand in reading order."); });
      var fold = el("button", { type: "button", class: "ib ed-tl-x", id: "ed-tl-x", title: T("Fold the timeline"), "aria-label": T("Fold the timeline") }, [icon(IC.chev)]);
      fold.addEventListener("click", function () { tlOpen(false); });
      head.appendChild(rd); head.appendChild(fold); B.appendChild(head);
      // the scale of the tracks: the longest step's things or seconds, at least the strip's pace
      var span = Math.max(1, S.s); S.track.forEach(function (r) { span = Math.max(span, r.all, r.secs || 0); }); span = Math.ceil(span);
      var list = el("ol", { class: "ed-tl-rows", id: "ed-tl-rows" }), ids = S.steps.map(function (x) { return x.id; });
      // a step put elsewhere by its grip (dragged, or an arrow on it), Alt and an arrow, Earlier and Later: the app's one drag (step EN10), one step of Undo
      var R = P.reorder(list, { of: ".ed-tl-r", grip: ".ed-tl-g", bare: true, key: function (r) { return r.getAttribute("data-step"); },
        order: function (next, keys) { next = C.stepMove(ids, keys[0], next.indexOf(keys[0])); S.order(next); sayOwn(colon(T("Step moved"), String(next.indexOf(keys[0]) + 1))); } });
      S.steps.forEach(function (st, i) {
        var tr = S.track.filter(function (r) { return r.id === st.id; })[0] || { bars: [], all: 0, secs: S.s }, nm = st.name || T("Step " + st.mark);
        var g = el("button", { type: "button", class: "ed-tl-g", id: "ed-tl-g-" + i, title: T("Drag to move this step"), "aria-label": colon(T("Move step"), st.mark) + " · " + T("Arrow up or down moves it") }, [icon(["M9 6h.01", "M15 6h.01", "M9 12h.01", "M15 12h.01", "M9 18h.01", "M15 18h.01"])]);
        var mk = el("span", { class: "ed-tl-m", text: st.mark }); mk.style.setProperty("--c", st.c);
        var lab = el("span", { class: "ed-tl-n", translate: st.name ? "no" : null, text: nm, title: nm });
        var trk = el("div", { class: "ed-tl-tk", role: "group", "aria-label": colon(T("What comes in on step"), st.mark) });
        trk.style.setProperty("--lanes", String(Math.max(1, tr.bars.length)));
        if (!tr.bars.length) trk.appendChild(el("span", { class: "ed-tl-none", text: T("Nothing shows in this step yet") }));
        tr.bars.forEach(function (b, j) { trk.appendChild(tlBar(S, b, j, span)); });
        var sec = el("input", { type: "number", class: "pn-in ed-tl-s", id: "ed-tl-s-" + i, min: String(C.STEP_S[0]), max: String(C.STEP_S[1]), step: "0.5", "aria-label": colon(T("Seconds of step"), st.mark), title: T("How long this step stays while the flow plays") });
        sec.value = String(st.s || S.s); sec.addEventListener("change", function () { S.secs(st.id, sec.value); });
        var up = el("button", { type: "button", class: "ib ed-tl-up", id: "ed-tl-up-" + i, title: T("Earlier"), "aria-label": colon(T("Earlier"), st.mark) }, [icon(["M12 19V5", "M6 11l6-6 6 6"])]);
        var dn = el("button", { type: "button", class: "ib ed-tl-dn", id: "ed-tl-dn-" + i, title: T("Later"), "aria-label": colon(T("Later"), st.mark) }, [icon(["M12 5v14", "M6 13l6 6 6-6"])]);
        up.disabled = i === 0; dn.disabled = i === ids.length - 1;
        up.addEventListener("click", function () { R.step(row, -1); });
        dn.addEventListener("click", function () { R.step(row, 1); });
        var row = el("li", { class: "ed-tl-r", "data-step": st.id }, [g, mk, lab, trk, el("span", { class: "ed-tl-sw" }, [sec, el("span", { class: "ed-tl-u", text: "s" })]), up, dn]);
        list.appendChild(row);
      });
      B.appendChild(list);
      // the ruler under the tracks: a mark a second
      var ru = el("div", { class: "ed-tl-ru" }); for (var k = 0; k <= span; k++) { var t = el("i", { text: k + " s" }); t.style.left = (k / span * 100) + "%"; ru.appendChild(t); }
      B.appendChild(el("div", { class: "ed-tl-r ed-tl-rr", "aria-hidden": "true" }, [el("span"), el("span"), el("span"), ru]));
      if (keep) { var back = document.getElementById(keep); if (back) back.focus({ preventScroll: true }); }
      E.tlH = B.offsetHeight + 8; if (E.tlH !== was) layout(false);
    }
    // a thing of a step as a bar: from when it starts to when it has come in; one with no way in a dot at the start (it stands at once)
    function tlBar(S, b, j, span) {
      var nm = S.name(b.id) || "", bar = el("button", { type: "button", class: "ed-tl-b" + (b.now ? " now" : ""), "data-id": b.id, translate: "no", title: b.now ? colon(nm, T("at once: give it a way in to time it")) : colon(nm, T("starts at") + " " + b.d + " s · " + T("lasts") + " " + b.s + " s") }, [el("span", { text: nm })]);
      bar.style.left = (b.d / span * 100) + "%"; bar.style.top = "calc(" + j + " * var(--ed-tl-lane))";
      if (!b.now) { bar.style.width = (b.s / span * 100) + "%"; var end = el("i", { class: "ed-tl-e", "aria-hidden": "true" }); bar.appendChild(end); }
      bar.addEventListener("pointerdown", function (e) {
        if (b.now) return; var r = bar.parentNode.getBoundingClientRect(), x0 = e.clientX, sz = e.target.classList.contains("ed-tl-e"), moved = false, per = span / Math.max(1, r.width);
        var se0 = { d: b.d, s: b.s }; e.preventDefault(); try { bar.setPointerCapture(e.pointerId); } catch (x) {}
        function mv(ev) { var dx = (ev.clientX - x0) * per; if (Math.abs(ev.clientX - x0) > 3) moved = true; if (!moved) return;
          if (sz) { var s = Math.round(Math.max(C.ENTER_S[0], Math.min(C.ENTER_S[1], se0.s + dx)) * 10) / 10; bar.style.width = (s / span * 100) + "%"; bar._v = ["s", s]; }
          else { var d = Math.round(Math.max(0, Math.min(C.ENTER_D[1], se0.d + dx)) * 10) / 10; bar.style.left = (d / span * 100) + "%"; bar._v = ["dd", d - se0.d]; } }
        function up() { bar.removeEventListener("pointermove", mv); bar.removeEventListener("pointerup", up); bar.removeEventListener("pointercancel", up);
          if (!moved) { S.pick(b.id); return; }
          var v = bar._v; if (!v) return;
          if (v[0] === "s") S.time(b.id, "s", v[1]);
          else { var wait = tlWait(S, b.id); S.time(b.id, "d", Math.round(Math.max(0, Math.min(C.ENTER_D[1], wait + v[1])) * 10) / 10); }      // the bar moves its own wait; where it starts follows the step's rule
        }
        bar.addEventListener("pointermove", mv); bar.addEventListener("pointerup", up); bar.addEventListener("pointercancel", up);
      });
      bar.addEventListener("keydown", function (e) {
        if (b.now || !(e.key === "ArrowLeft" || e.key === "ArrowRight")) return; e.preventDefault();
        var by = e.key === "ArrowRight" ? 0.1 : -0.1; if (e.shiftKey) S.time(b.id, "s", Math.round(Math.max(C.ENTER_S[0], Math.min(C.ENTER_S[1], b.s + by)) * 10) / 10);
        else S.time(b.id, "d", Math.round(Math.max(0, Math.min(C.ENTER_D[1], tlWait(S, b.id) + by)) * 10) / 10);
        var n = E.tl && E.tl.querySelector('.ed-tl-b[data-id="' + b.id + '"]'); if (n) n.focus({ preventScroll: true });
      });
      return bar;
    }
    // a thing's own wait as kept (the bar shows where it starts, which with One after another follows the thing before it)
    function tlWait(S, id) { var x = stepObj(id); return x && x.se && x.se.d || 0; }
