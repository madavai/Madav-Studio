    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: ptAt, ptLargest, ptMarks, ptNode, ptPress, ptPut, ptRow, ptStep
    uses head.js: C, colon, E, el, IC, icon, O_DASH, objOf, T
    uses screen.js: say, sayOwn
    uses steps.js: inStep, MENU, menuAt, stepEdit, stepIds, stepObj
    uses dashpanel.js: dStepIn
    */
    // ---- a step points at a part (plan step ST2; the owner's observations 174, "S3 point at one part", and 235, "Hide, come back"). With a
    // step in hand a click on a mark of a chart, a table's row or a block's member puts that part in the step (the thing too), again takes it
    // out; a click on its ground puts the whole thing in (its parts let go). Without a step in hand a click on a mark stays the chart's (`e.wgMark`).
    // A thing's Steps card says what the step points at in one line ("Points at"): a short list of its parts to tick, and "Point at the
    // largest" (the owner's measure, "It should do the work for me": the part with the largest figure, else the largest mark, a fixed rule).
    // A part is named by the canvas's one rule (`partName`); what is kept is the thing's `pk` ({ step: [names] }), a tile's through
    // the dashboard's tile handed as a thing (`stepObj`, `stepEdit`: plan step AF-B); every change one step of Undo
    function ptNode(id) {
      if (E.dash) { try { var r = document.querySelector("#ed-dash > *"), sr = r && r.shadowRoot; return sr ? sr.querySelector('[data-wg="' + id + '"]') : null; } catch (e) { return null; } }
      var s = E.host && E.host.shadowRoot; return s ? s.querySelector('.cv-o[data-cv="' + id + '"]') : null;
    }
    // the parts a thing's drawing holds now: [{ n: name, v: its figure or null, a: its drawn area, el }], each name once
    function ptMarks(id) {
      var n = ptNode(id), out = [], seen = {}; if (!n) return out;
      Array.prototype.forEach.call(n.querySelectorAll("[data-mb]"), function (m) {
        var nm = C.partName(m.getAttribute("data-mb")), r = m.getBoundingClientRect(), a = r.width * r.height, v = parseFloat(m.getAttribute("data-v"));
        if (!nm) return; if (seen[nm]) { var o = seen[nm]; o.a = Math.max(o.a, a); if (o.v == null && isFinite(v)) o.v = v; return; }
        out.push(seen[nm] = { n: nm, v: isFinite(v) ? v : null, a: a, el: m });
      });
      return out;
    }
    // the part under the pointer: the smallest mark whose box holds it (a label over a column belongs to the column's mark only if inside)
    function ptAt(id, e) {
      var n = ptNode(id), best = null, area = Infinity; if (!n) return "";
      Array.prototype.forEach.call(n.querySelectorAll("[data-mb]"), function (m) {
        var r = m.getBoundingClientRect(); if (!(r.width || r.height) || e.clientX < r.left - 1 || e.clientX > r.right + 1 || e.clientY < r.top - 1 || e.clientY > r.bottom + 1) return;
        var a = r.width * r.height; if (a < area) { area = a; best = m; }
      });
      return best ? C.partName(best.getAttribute("data-mb")) : "";
    }
    // the largest part, by a fixed rule: the largest figure where the marks say theirs, else the largest mark as drawn
    function ptLargest(id) { var L = ptMarks(id), fig = L.filter(function (x) { return x.v != null; }); if (fig.length) L = fig; var best = null; L.forEach(function (x) { if (!best || (fig.length ? x.v > best.v : x.a > best.a)) best = x; }); return best ? best.n : ""; }
    // which step a thing's parts are set on: the step in hand where it shows in it, else its first step
    function ptStep(id) {
      if (E.dash) { var sh = []; try { sh = O_DASH.api.stepsOf(id); } catch (e) { sh = []; } var inH = dStepIn(); return inH && sh.indexOf(inH.id) >= 0 ? inH.id : sh[0] || ""; }
      var q = objOf(id); if (!q || !q.shows || !q.shows.length) return E.stepIn || ""; return q.shows.indexOf(E.stepIn) >= 0 ? E.stepIn : q.shows[0];
    }
    function ptNow(id, at) { if (E.dash) { try { return O_DASH.api.partsOf(id, at); } catch (e) { return []; } } var q = objOf(id); return q && q.pk && q.pk[at] ? q.pk[at].slice() : []; }
    // a part put in step `at` or taken out (`all`: the parts are `name`, a list; [] the whole thing): the thing in the step too
    function ptPut(id, at, name, all) {
      if (!at) return;
      var q = stepObj(id); if (!q || !(q.tile || C.PART_K[q.k])) return;      // a slide's thing, or a dashboard's tile handed as a thing: one code, kept where it lives (plan step AF-B)
      stepEdit(function () {
        var sh = (q.shows || []).slice(); if (sh.indexOf(at) < 0) { sh.push(at); q.shows = stepIds().filter(function (s) { return sh.indexOf(s) >= 0; }); }
        var pk = Object.assign({}, q.pk || {}), now = (pk[at] || []).slice(), nm = C.partName(name);
        if (all) now = (Array.isArray(name) ? name : []).map(C.partName).filter(Boolean); else if (nm) { var k = now.indexOf(nm); if (k >= 0) now.splice(k, 1); else now.push(nm); }
        if (now.length) pk[at] = now.slice(0, C.PART_N); else delete pk[at];
        if (Object.keys(pk).length) q.pk = pk; else delete q.pk; E.changed = true;
      });
    }
    // a press with a step in hand on a thing that holds parts: a mark under the pointer is put in or out; its ground: the whole thing
    function ptPress(id, e) {
      var q = objOf(id), at = E.stepIn; if (!q || !at || !C.PART_K[q.k]) return false;
      var nm = ptAt(id, e);
      if (nm) { var had = ptNow(id, at).indexOf(nm) >= 0; ptPut(id, at, nm, false); sayOwn(had ? colon(T("Taken out of this step"), nm) : colon(T("This step points at"), nm)); return true; }
      if (inStep(q, at) && ptNow(id, at).length) { ptPut(id, at, [], true); say(q.k === "table" ? "The whole table is in this step." : "The whole chart is in this step."); return true; }
      return false;
    }
    // the row of a thing's Steps card: "Points at" what (the whole thing, or its parts named), a short list to tick, Point at the largest
    function ptRow(sel) {
      return { ctl: "custom", key: "st.pk", label: "Points at", when: function () { var id = sel(); if (!id) return false; if (E.dash) return !!ptStep(id) && ptMarks(id).length > 0; var q = objOf(id); return !!(q && C.PART_K[q.k] && q.shows && q.shows.length); },
        make: function (ctx, paint) {
          var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-st-pk", "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn", translate: "no" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
          var big = el("button", { type: "button", class: "ib ed-pkb", id: "ed-st-pkb", title: T("Point at the largest"), "aria-label": T("Point at the largest") }, [icon(["M5 20V10", "M10 20V4", "M15 20v-7", "M20 20v-4", "M10 1.5v1"])]);
          b.addEventListener("click", function () {
            var id = sel(), at = ptStep(id), now = ptNow(id, at);
            var items = [{ k: "pk-all", t: E.dash ? "The whole tile" : "The whole thing", s: now.length ? "" : "✓", fn: function () { ptPut(id, at, [], true); } }, null].concat(ptMarks(id).slice(0, 40).map(function (x, i) { return { k: "pk-" + i, t: x.n, key: true, s: now.indexOf(x.n) >= 0 ? "✓" : "", fn: function () { ptPut(id, at, x.n, false); } }; }));
            menuAt(items, b);
            Array.prototype.forEach.call((MENU || document.createElement("i")).querySelectorAll("button span"), function (s, i) { if (i > 0) s.setAttribute("translate", "no"); });
          });
          big.addEventListener("click", function () { var id = sel(), at = ptStep(id), n0 = ptLargest(id); if (!n0) { say("Nothing to point at yet: the chart has no parts drawn."); return; } ptPut(id, at, [n0], true); sayOwn(colon(T("This step points at"), n0)); });
          paint(function () { var id = sel(), at = id ? ptStep(id) : "", now = id && at ? ptNow(id, at) : []; nm.textContent = now.length ? (now.length > 2 ? now.slice(0, 2).join(", ") + " +" + (now.length - 2) : now.join(", ")) : T(E.dash ? "The whole tile" : "The whole thing"); big.disabled = !id || !ptMarks(id).length; });
          return el("span", { class: "ed-pkr" }, [b, big]);
        } };
    }
