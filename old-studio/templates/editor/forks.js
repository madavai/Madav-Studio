    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: fkSec, wfRows, wfSync
    uses head.js: C, colon, coreOn, cv, E, el, IC, icon, P, T
    uses screen.js: say
    uses steps.js: MENU, menuAt, menuShut, stepAt, stepEdit, stepIds, stepMk, stripObj
    uses steptime.js: stTMenu
    uses motion.js: ctlPut, mcEdit, mcOne, moPeers
    uses figin.js: figHere
    */
    // ---- a story that forks, steps with a condition on the data, controllers wired by a formula (group SC-I: plan rows FX3, FX4, FX6;
    // the owner's observation 174, X2 "A step asks the room. The answer chooses the next steps, and a map shows the path taken", X3 "A step
    // has a condition. Over budget, the warning step is in the story; under budget, it is skipped", X6 "Price × volume = revenue. Move any
    // one and the others follow by the formula"; decisions 3870 to 3882). One code for a slide and a dashboard, through the steps' one
    // adapter (`stripObj`, `stepThings`, `stepEdit`, `stepAt`) and the controller's one card (`mcOne`, `mcEdit`, `ctlPut`); every rule is
    // the pure PORTAL.forks' and PORTAL.wired's. A part keeps its state on `E`, never in a `var` of its own (this part stands after the
    // screen's `return api`).
    //   fkSec()          the card "Step n's path": its choices, where it goes after, the story's map, and while it is in the story
    //   wfRows()         the rows "Worked out from", "Formula" and "Gives way" of a controller's card (the result of a small model)
    //   wfSync(q)        the editing screen's values of the model set again as `q` is set (a slide: one step of Undo with it)
    function fkStep() { var x = stripObj(); return x ? x.steps[stepAt()] || null : null; }
    function fkLabel(id) { var ids = stepIds(), i = ids.indexOf(id), st = i >= 0 ? stripObj().steps[i] : null; return st ? T("Step") + " " + stepMk(i) + (st.name ? " · " + st.name : "") : T("None"); }
    function fkOthers() { var me = fkStep(); return stepIds().filter(function (id) { return !me || id !== me.id; }); }
    function fkPut(fn, said) { stepEdit(function () { var s1 = fkStep(); if (!s1) return; fn(s1); E.changed = true; }, { said: said || "" }); if (E.panel) E.panel.paint(); }
    function fkRow(kids) { return el("div", { class: "ed-fx-row" }, kids); }
    // FX3: the step's choices, each a path of steps; where the story goes after it; the map of every path
    function fkChoices() {
      var s = fkStep(), box = el("div", { class: "ed-fx-list", id: "ed-sp-fk" }); if (!s) return box;
      var ok = coreOn("fork");
      (s.fk || []).forEach(function (c, i) {
        var f = el("input", { type: "text", class: "pn-in ed-fx-t", maxlength: "40", placeholder: T("Its words"), "aria-label": T("Choice") + " " + (i + 1) }); f.value = c.t || "";
        f.addEventListener("change", function () { if (!ok) return; var v = f.value; fkPut(function (s1) { if (s1.fk && s1.fk[i]) s1.fk[i].t = v; }); });
        var to = stTMenu("ed-sp-fk" + i, "Goes to", fkOthers().map(function (id) { return [id, fkLabel(id)]; }), c.to, function (v) { if (!ok) return; fkPut(function (s1) { if (s1.fk && s1.fk[i] && !s1.fk.some(function (y, j) { return j !== i && y.to === v; })) s1.fk[i].to = v; }); });
        var rm = el("button", { type: "button", class: "pn-in ed-fx-rm", "aria-label": T("Remove this choice"), title: T("Remove this choice") }, [icon(C.IC.remove)]);
        rm.addEventListener("click", function () { fkPut(function (s1) { if (!s1.fk) return; s1.fk.splice(i, 1); if (s1.fk.length < 2) delete s1.fk; }, "The choice was removed."); });
        box.appendChild(fkRow([f, to, rm]));
      });
      var free = fkOthers().filter(function (id) { return !(s.fk || []).some(function (c) { return c.to === id; }); });
      if (ok && free.length && (s.fk || []).length < P.forks.NCH) {
        var add = el("button", { type: "button", class: "pn-in ed-fx-add", id: "ed-sp-fkadd" }, [icon(IC.plus), el("span", { text: T(s.fk ? "Add a choice" : "Offer a choice") })]);
        add.addEventListener("click", function () {
          fkPut(function (s1) { var ids = stepIds(), at = ids.indexOf(s1.id), after = fkOthers().filter(function (id) { return ids.indexOf(id) > at; }).concat(fkOthers()), used = (s1.fk || []).map(function (c) { return c.to; }), pick = after.filter(function (id, k, a) { return used.indexOf(id) < 0 && a.indexOf(id) === k; });
            if (!s1.fk) s1.fk = pick.slice(0, 2).map(function (id) { return { t: "", to: id }; }); else if (pick[0]) s1.fk.push({ t: "", to: pick[0] }); if (s1.fk.length < 2) delete s1.fk; }, "The room chooses here: each choice goes on along its own steps.");
        });
        box.appendChild(add);
      }
      return box;
    }
    function fkMap() {
      var x = stripObj(), box = el("div", { class: "ed-fx-map", id: "ed-sp-map", role: "list" }); if (!x) return box;
      var ids = stepIds(), mk = function (id) { var i = ids.indexOf(id); return i >= 0 ? stepMk(i) : "?"; };
      P.forks.paths(x.steps).forEach(function (f) {
        box.appendChild(el("p", { class: "ed-fx-mh", role: "listitem", text: T("Step") + " " + mk(f.id) + " " + T("asks") }));
        f.choices.forEach(function (c) { box.appendChild(el("p", { class: "ed-fx-mp", role: "listitem", translate: "no", text: (c.t || fkLabel(c.to)) + " → " + c.steps.map(mk).join(" → ") + (f.join ? " → " + mk(f.join) : "") })); });
      });
      return box;
    }
    // FX4: the step is in the story only while its figure's rule holds
    function fkOps() { return [["gt", "Above"], ["lt", "Below"], ["ge", "At least"], ["le", "At most"]]; }
    function fkFigName(fg) { var t = fg && fg.kpi ? fg.kpi.title || fg.kpi.name || "" : ""; return String(t || T("A figure")); }
    function fkFigMenu(from, done) {
      var all = []; try { all = P.figs.entries(P.farPages(), function (k) { return P.farTiles(k); }, figHere()); } catch (e) { all = []; }
      if (!all.length) { say("No dashboard has figures yet"); return; }
      menuAt(all.slice(0, 60).map(function (x, i) { return { k: "fx-fg-" + i, t: (x.here ? "" : x.page + " · ") + x.name, raw: true, ic: IC.chart, fn: function () {
        var spec = P.farCopy ? P.farCopy(x.spec, "copy") : x.spec, fg = spec && spec.kpi ? P.figs.clean({ from: spec.from || x.from, kpi: spec.kpi, whl: spec.whl }) : null;
        if (!fg) { say("This KPI gives no single figure to put in words: choose another."); return; } done(fg);
      } }; }), from, { kind: "fx-fg" });
    }
    function fkSaid(s) {
      if (!s || !s.wh) return ""; var v = null; try { v = P.figs.val(s.wh.fg); } catch (e) { v = null; }
      var k = P.forks.said(s.wh, v), op = fkOps().filter(function (o) { return o[0] === s.wh.op; })[0], rule = T(op ? op[1] : "") + (s.wh.v !== undefined ? " " + s.wh.v : "");
      var fig = fkFigName(s.wh.fg) + (v ? " " + (v.s || v.v) : "");
      return k.k === "unknown" ? T("The figure is not at hand: the step stays in the story.") : colon(T(k.k === "in" ? "In the story now" : "Skipped now"), fig + " · " + rule.toLowerCase());
    }
    function fkSec() {
      var st = function () { return fkStep(); }, forkOn = function () { var s = st(); return coreOn("fork") || !!(s && (s.fk || s.nx)); }, ifOn = function () { var s = st(); return coreOn("stepif") || !!(s && s.wh); };
      if (!forkOn() && !ifOn()) return null;      // both switched off in Admin Control and nothing made: no card (observation 333 keeps what was made)
      return { id: "stepfx", title: function () { return T("Step " + stepMk(stepAt()) + "'s path"); }, summary: function () { var s = st(); return !s ? "" : s.fk ? T(s.fk.length + " choices") : s.wh ? T("With a condition") : T("In order"); },
        rows: [
          { ctl: "custom", key: "sp.fk", label: "Choices", id: "ed-sp-fk", when: function () { return forkOn() && stepIds().length > 2; }, make: function () { return fkChoices(); } },
          { ctl: "custom", key: "sp.nx", label: "Then goes to", id: "ed-sp-nx", when: function () { var s = st(); return forkOn() && stepIds().length > 1 && !(s && s.fk); }, make: function () {
            var s = st(); return stTMenu("ed-sp-nx", "Then goes to", [["", T("The next step")]].concat(fkOthers().map(function (id) { return [id, fkLabel(id)]; }), [["end", T("The end")]]), s && s.nx ? s.nx : "", function (v) {
              if (v && !coreOn("fork")) return; fkPut(function (s1) { if (v) s1.nx = v; else delete s1.nx; }, v === "end" ? "The story ends after this step." : v ? "After this step the story goes on there." : "After this step comes the next one.");
            }); } },
          { ctl: "custom", key: "sp.map", label: "The story's map", id: "ed-sp-map", when: function () { var x = stripObj(); return forkOn() && !!x && P.forks.paths(x.steps).length > 0; }, make: function () { return fkMap(); } },
          { ctl: "custom", key: "sp.wh", label: "In the story", id: "ed-sp-wh", when: ifOn, make: function () {
            var s = st(); return stTMenu("ed-sp-wh", "In the story", [["", T("Always")], ["on", T("While a figure holds")]], s && s.wh ? "on" : "", function (v) {
              if (!v) { fkPut(function (s1) { delete s1.wh; }, "This step is always in the story."); return; }
              if (!coreOn("stepif")) return; var b = document.getElementById("ed-sp-wh");
              fkFigMenu(b || document.body, function (fg) { var v0 = null; try { v0 = P.figs.val(fg); } catch (e) { v0 = null; } fkPut(function (s1) { var w = P.forks.whClean({ fg: fg, op: "gt", v: v0 ? Math.round(v0.v) : 0 }, P.figs.clean); if (w) s1.wh = w; }, "This step is in the story only while its rule holds."); });
            }); } },
          { ctl: "custom", key: "sp.whf", label: "Figure", id: "ed-sp-whf", when: function () { var s = st(); return ifOn() && !!(s && s.wh); }, make: function () {
            var s = st(), b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-sp-whf", "aria-haspopup": "menu" }), w = s && s.wh ? fkFigName(s.wh.fg) : "";
            b.appendChild(el("span", { class: "pn-cv ed-trn", text: w, translate: "no" })); b.appendChild(icon(IC.chev)); b.setAttribute("aria-label", colon(T("Figure"), w));
            b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; } if (!coreOn("stepif")) return; fkFigMenu(b, function (fg) { fkPut(function (s1) { if (!s1.wh) return; var w2 = P.forks.whClean({ fg: fg, op: s1.wh.op, v: s1.wh.v }, P.figs.clean); if (w2) s1.wh = w2; }); }); });
            return b; } },
          { ctl: "custom", key: "sp.whop", label: "Rule", id: "ed-sp-whop", when: function () { var s = st(); return ifOn() && !!(s && s.wh); }, make: function () {
            var s = st(); return stTMenu("ed-sp-whop", "Rule", fkOps().map(function (o) { return [o[0], T(o[1])]; }), s && s.wh ? s.wh.op : "", function (v) {
              if (!coreOn("stepif")) return; fkPut(function (s1) { if (!s1.wh) return; var w = P.forks.whClean({ fg: s1.wh.fg, op: v, v: s1.wh.v !== undefined ? s1.wh.v : 0 }, P.figs.clean); if (w) s1.wh = w; });
            }); } },
          { ctl: "custom", key: "sp.whv", label: "Number", id: "ed-sp-whv", when: function () { var s = st(); return ifOn() && !!(s && s.wh && s.wh.v !== undefined); }, make: function () {
            var s = st(), f = el("input", { type: "number", class: "pn-in", id: "ed-sp-whv", step: "any", "aria-label": T("Number") }); f.value = s && s.wh && s.wh.v !== undefined ? String(s.wh.v) : "";
            f.addEventListener("change", function () { if (!coreOn("stepif") || f.value === "") return; fkPut(function (s1) { if (!s1.wh) return; var w = P.forks.whClean({ fg: s1.wh.fg, op: s1.wh.op, v: f.value }, P.figs.clean); if (w) s1.wh = w; }); });
            return f; } },
          { ctl: "custom", key: "sp.whs", label: "Now", id: "ed-sp-whs", when: function () { var s = st(); return ifOn() && !!(s && s.wh); }, make: function () { return el("p", { class: "ed-fx-said", id: "ed-sp-whs", role: "status", translate: "no", text: fkSaid(st()) }); } }] };
    }
    // FX6: a numeric controller as the result of a small model: its inputs, its formula (the tables' own words), the one that gives way
    function wfCtls(self) { return (moPeers() || []).filter(function (x) { var ck = x && (x.ob ? x.ob.ck : x.ck); return x && x.k === "ctl" && x.id !== self && P.wired.KINDS.indexOf(ck) >= 0 && !x.list && !x.src && !(x.dv && x.dv.d !== "what"); }); }
    function wfName(x, i) { return String((x && (x.nm || (x.ob && x.ob.nm) || x.tnm)) || T("Controller") + " " + (i + 1)); }
    function wfNames(wf) { var all = wfCtls(""); return (wf ? wf["in"] : []).map(function (id, i) { var x = all.filter(function (y) { return y.id === id; })[0]; return x ? wfName(x, i) : id; }); }
    function wfSet(q, wf, said) { mcEdit(function () { ctlPut(q, { wf: wf || null }); wfSync(q); E.changed = true; }); if (said) say(said); }
    function wfRows() {
      var q0 = function () { return mcOne(); }, fits = function () { var q = q0(); return !!q && !!P.wired && P.wired.KINDS.indexOf(q.ck) >= 0 && !q.list && !q.src && !(q.tile && q.dv && q.dv.d !== "what"); };
      var on = function () { var q = q0(); return fits() && (coreOn("wired") || !!(q && q.wf)); };
      return [
        { ctl: "custom", key: "mc.wf", label: "Worked out from", id: "ed-mc-wf", when: function () { return on() && wfCtls(q0().id).length >= 2; }, make: function () {
          var q = q0(), box = el("div", { class: "ed-fx-list", id: "ed-mc-wf" }); if (!q) return box; var cs = wfCtls(q.id);
          [0, 1, 2].forEach(function (i) {
            var now = q.wf ? q.wf["in"][i] || "" : "", items = (i >= 2 ? [["", T("None")]] : i === 0 ? [["", T("Nothing: set by hand")]] : []).concat(cs.map(function (x, j) { return [x.id, wfName(x, j)]; }));
            if (i > 0 && !q.wf) return; if (i === 2 && cs.length < 3) return;
            box.appendChild(fkRow([el("span", { class: "ed-fx-k", text: "ABC".charAt(i) + "1" }), stTMenu("ed-mc-wf" + i, "Worked out from", items, now, function (v) {
              if (v && !coreOn("wired")) return; var ins = q.wf ? q.wf["in"].slice() : [];
              if (!v && i === 0) { wfSet(q, null, "It is set by hand again."); return; }
              if (!v) ins = ins.slice(0, i); else { ins[i] = v; if (ins.length < 2) { var o2 = cs.filter(function (x) { return ins.indexOf(x.id) < 0; })[0]; if (o2) ins[1] = o2.id; } }
              ins = ins.filter(function (x, k, a) { return x && a.indexOf(x) === k; });
              var op = q.wf ? P.wired.opOf(q.wf.fm, q.wf["in"].length) : "mul", fm = op || !q.wf ? P.wired.make(op || "mul", ins.length) : q.wf.fm;
              wfSet(q, P.wired.clean({ fm: fm, "in": ins, gw: q.wf ? q.wf.gw : 0 }, null, q.id), "Move any one and the others follow by the formula.");
            })]));
          });
          return box; } },
        { ctl: "custom", key: "mc.wfm", label: "Formula", id: "ed-mc-wfm", when: function () { var q = q0(); return on() && !!(q && q.wf); }, make: function (ctx, paint, tiles) {
          var q = q0(), row = el("div", { class: "ed-fx-list" }); if (!q || !q.wf) return row;      // a row is made before it is shown: nothing yet without a formula
          var wf = q.wf, n = wf["in"].length, now = P.wired.opOf(wf.fm, n), W4 = { mul: "Times", add: "Plus", sub: "Minus", div: "Divided by" };
          var seg = tiles({ ctl: "acts", id: "ed-mc-wfo", opts: P.wired.OPS.map(function (o) { return [o[0], W4[o[0]], function () { return el("span", { class: "pn-gl", translate: "no", text: o[2] }); }]; }), on: function (c, k) { return k === now; },
            act: function (c, k) { if (!coreOn("wired")) return; wfSet(q, P.wired.clean({ fm: P.wired.make(k, n), "in": wf["in"], gw: wf.gw }, null, q.id)); } });      // the four signs are the panel's own tiles (step PN2c)
          var f = el("input", { type: "text", class: "pn-in ed-fx-fm", id: "ed-mc-wfm", maxlength: "200", spellcheck: "false", "aria-label": T("Formula") }); f.value = wf.fm;
          f.addEventListener("change", function () { if (!coreOn("wired")) return; var w = P.wired.clean({ fm: f.value, "in": wf["in"], gw: wf.gw }, null, q.id); if (!w) { say("A formula starts with = and names A1, B1, C1."); f.value = wf.fm; return; } wfSet(q, w); });
          row.appendChild(seg); row.appendChild(f); row.appendChild(el("p", { class: "ed-fx-said", id: "ed-mc-wfs", translate: "no", text: (q.nm || T("This controller")) + " = " + P.wired.words(wf.fm, wfNames(wf)) }));
          return row; } },
        { ctl: "custom", key: "mc.wfg", label: "Gives way", id: "ed-mc-wfg", when: function () { var q = q0(); return on() && !!(q && q.wf); }, make: function () {
          var q = q0(); if (!q || !q.wf) return el("span");
          var names = wfNames(q.wf);
          return stTMenu("ed-mc-wfg", "Gives way", names.map(function (nm, i) { return [String(i), nm]; }), String(q.wf.gw || 0), function (v) { if (!coreOn("wired")) return; wfSet(q, P.wired.clean({ fm: q.wf.fm, "in": q.wf["in"], gw: +v }, null, q.id), "Moving this controller sets that one by the formula."); });
        } }];
    }
    function wfSync(q) {
      var W = P.wired; if (!W || !q || q.tile || E.dash || typeof C.tcalc !== "function") return;      // a dashboard's model follows where it is read (the one mover)
      var all = (cv().objs || []).filter(function (x) { return x.k === "ctl" && W.KINDS.indexOf(x.ck) >= 0 && !x.list && !x.src; });
      if (!all.some(function (x) { return x.wf; })) return;
      var f = W.follow(all.map(function (x) { return { id: x.id, ck: x.ck, lo: x.lo, hi: x.hi, at: x.at, wf: x.wf }; }), q.id, q.at, C.tcalc);
      all.forEach(function (x) { if (f[x.id] !== undefined) x.at = f[x.id]; });
    }
