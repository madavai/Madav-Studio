    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: stTChartRow, stTMenu, stTMonths, stTPaceRows, stTSaid, stTWaitRows
    uses head.js: C, colon, coreOn, E, el, IC, icon, O_DASH, objOf, P, T
    uses screen.js: say
    uses steps.js: MENU, menuAt, menuShut, stepAt, stepEdit, stepHold, stepIds, steppable, stepThings, stripObj, tileSteps
    uses thennow.js: tnMonths
    */
    // ---- a chart's months as steps, a step that waits for a guess, record my pace (group SC-H: plan rows ST5, ST9, ST8; the owner's
    // observation 174, round two: S7 "Each click adds one month. The chart is its own step strip: no strip to build", S11 "The step moves
    // on only when the room has answered: set your guess, then the slide reveals the answer and how close you were", S10 "Walk the steps
    // once as you would speak. The app keeps your rhythm and replays the slide by itself at that pace"; decisions 3760 to 3779). One code
    // for a slide and a dashboard, through the steps' one adapter (`stripObj`, `stepThings`, `stepEdit`, `stepHold`); every rule is the
    // pure PORTAL.stepTime's; what is made is ordinary steps and values on the strip. A part keeps its state on `E` (`E.pace`), never in
    // a `var` of its own (this part stands after the screen's `return api`).
    //   stTCharts()       the monthly charts of the place ({ id, name, months }): a slide's live charts, a dashboard's chart tiles
    //   stTPage(id)       the page a chart's months are filtered on: a slide's chart its own page, a tile the dashboard
    //   stTMonths(q)      the steps made again from the chart `q.mc` (inside a change); sets E.byInfo
    //   stTChartRow()     the row "Chart" of Steps from while From a chart's months
    //   stTWaitRows()     the rows "Waits for" and "The answer" of the step in hand's card
    //   stTPaceRows()     the rows "Record my pace" (then Next step and Stop while recording), "Clear the pace"
    function stTCharts() {
      return stepThings().filter(function (x) { return x && (x.tile ? x.k === "chart" : x.k === "chart" && x.from && x.kpi); }).map(function (x, i) {
        var M = P.timePlay ? P.timePlay.months(tnMonths(x.id)) : tnMonths(x.id);
        return { id: x.id, name: String((x.tile ? x.tnm : (x.nm || P.farTitle(x))) || T("Chart") + " " + (i + 1)), months: M };
      }).filter(function (c) { return c.months.length >= 2; });
    }
    function stTPage(id) { if (tileSteps()) { var v = ""; try { v = O_DASH.api.viewKey(); } catch (e) { v = ""; } return v; } var q = objOf(id); return q && q.from ? q.from : ""; }
    function stTMonths(q) {
      var ST = P.stepTime, cs = stTCharts(), c = cs.filter(function (x) { return x.id === q.mc; })[0], info = { by: "months", charts: cs.length };
      if (!c && cs.length && !q.mc) { q.mc = cs[0].id; c = cs[0]; }
      if (!ST || !c) { info.gone = !!q.mc; E.byInfo = info; return false; }      // no monthly chart (any more): the steps stand as they are
      var page = stTPage(c.id); if (!page) { E.byInfo = info; return false; }
      info.n = ST.months(c.months).length; info.m = c.months.length; info.name = c.name; E.byInfo = info;
      return ST.byMonths(q, stepThings().filter(steppable), c.id, page, c.months, C.stepId);
    }
    function stTSaid() {
      var I = E.byInfo; if (!I || I.by !== "months") return "";
      if (!I.charts) return T("Put a monthly chart here: its months become the steps.");
      if (I.gone && !I.n) return T("The chart is gone: the steps stay as they are.");
      if (!I.n) return "";
      return T(I.n === 1 ? "1 step" : I.n + " steps") + " · " + (I.m > I.n ? T("each step adds a period of months") : T("each step adds a month"));
    }
    function stTMenu(id, label, items, now, put) {      // a row's button that opens the one menu (`menuAt`) of `items` ([value, words])
      var nowIt = items.filter(function (x) { return x[0] === now; })[0], b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: id, "aria-haspopup": "menu" }), w = nowIt ? nowIt[1] : T("None");
      b.appendChild(el("span", { class: "pn-cv ed-trn", text: w, title: w, translate: "no" })); b.appendChild(icon(IC.chev)); b.setAttribute("aria-label", colon(T(label), w));      // its words are said already, a step's or a controller's name among them; whole on hover (step LN1, F678)
      b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; }
        menuAt(items.map(function (x, i) { return { k: id + "-" + i, t: x[1], raw: true, ic: x[0] === now ? IC.check : null, fn: function () { put(x[0]); } }; }), b, { kind: id }); });
      return b;
    }
    function stTChartRow() {
      return { ctl: "custom", key: "sp.mc", label: "Chart", id: "ed-sp-mc", when: function () { var q = stripObj(); return !!q && q.by === "months" && coreOn("msteps"); }, make: function () {
        var q = stripObj(), cs = stTCharts();
        return stTMenu("ed-sp-mc", "Chart", cs.map(function (c) { return [c.id, c.name]; }), q ? q.mc : "", function (v) {
          stepEdit(function () { var x = stripObj(); if (!x) return; x.mc = v; stTMonths(x); E.changed = true; }, { said: "Each click adds a month of this chart." }); if (E.panel) E.panel.paint();
        });
      } };
    }
    // ST9: the step in hand waits for a controller of the place to be moved (a guess), then reveals; its answer says how close it came
    function stTCtls() { return stepThings().filter(function (x) { return x && x.k === "ctl"; }).map(function (x, i) { return [x.id, String((x.tile ? x.tnm : x.nm) || T("Controller") + " " + (i + 1))]; }); }
    function stTWaitRows() {
      var st = function () { var x = stripObj(); return x ? x.steps[stepAt()] || null : null; };
      var on = function () { var s = st(); return coreOn("guess") || !!(s && s.wt); };
      return [
        { ctl: "custom", key: "sp.wt", label: "Waits for", id: "ed-sp-wt", when: on, make: function () {
          var s = st(), cs = stTCtls();
          return stTMenu("ed-sp-wt", "Waits for", [["", T("Nothing: it comes on a click")]].concat(cs), s && s.wt ? s.wt.c : "", function (v) {
            if (v && !coreOn("guess")) return;
            stepEdit(function () { var s1 = st(); if (!s1) return; if (v) s1.wt = P.stepTime.wtClean({ c: v, a: s1.wt ? s1.wt.a : undefined }); else delete s1.wt; E.changed = true; },
              { said: v ? "This step waits until the controller is moved: a guess, then it reveals." : "This step comes on a click again." });
            if (E.panel) E.panel.paint();
          });
        } },
        { ctl: "custom", key: "sp.wa", label: "The answer", id: "ed-sp-wa", when: function () { var s = st(); return on() && !!(s && s.wt); }, make: function () {
          var s = st(), f = el("input", { type: "number", class: "pn-in", id: "ed-sp-wa", step: "any", "aria-label": T("The answer"), placeholder: T("None") });
          f.value = s && s.wt && s.wt.a !== undefined ? String(s.wt.a) : "";
          f.addEventListener("change", function () { if (!coreOn("guess")) return; stepEdit(function () { var s1 = st(); if (!s1 || !s1.wt) return; var w = P.stepTime.wtClean({ c: s1.wt.c, a: f.value }); if (w) s1.wt = w; E.changed = true; }, { said: f.value === "" ? "" : "Revealed, the slide says how close the guess came." }); });
          return f;
        } }];
    }
    // ST8: walk the steps once at your own pace; the timings are kept on the strip and the place replays by itself at that pace
    function stTPaceGo(act) {
      var q = stripObj(), ids = stepIds(), now = Date.now(); if (!q || !ids.length) return;
      if (act === "stop") { E.pace = null; stepHold(""); say("The recording was dropped: nothing was kept."); return; }
      if (act === "start") { if (!coreOn("pace")) return; E.pace = { t: [now] }; stepHold(""); say("Recording your pace: press Next step as you would speak."); return; }
      var R = E.pace; if (!R) return; R.t.push(now);
      var k = R.t.length - 1; if (k <= ids.length) { stepHold(ids[k - 1]); return; }
      var tk = P.stepTime.took(R.t); E.pace = null; stepHold(""); if (!tk) return;
      stepEdit(function () { var x = stripObj(); if (!x) return; x.rp = 1; x.r0 = tk.r0; x.play = 1; x.steps.forEach(function (s, i) { if (tk.s[i] !== undefined) s.s = tk.s[i]; }); E.changed = true; },
        { said: "Your pace is kept: read or presented, the steps play by themselves at it." });
    }
    function stTPaceRows() {
      if (!coreOn("pace") && !E.pace) return [];
      var n = function () { return stepIds().length; }, rec = function () { return !!E.pace; };
      return [
        { ctl: "button", key: "sp.rp", label: "My pace", id: "ed-sp-rp", when: function () { return !rec() && n() > 0; }, icon: ["M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10z", "M12 9v3l2 1.5"], words: "Record my pace", hint: T("Walk the steps once as you would speak: the app keeps your rhythm"), act: function () { stTPaceGo("start"); } },
        { ctl: "button", key: "sp.rpn", label: "My pace", id: "ed-sp-rpn", when: rec, icon: ["M9 6l6 6-6 6"], words: function () { var k = E.pace ? E.pace.t.length : 1; return k > n() ? T("End the recording") : T("Next step") + " (" + k + " / " + n() + ")"; }, act: function () { stTPaceGo("next"); } },
        { ctl: "button", key: "sp.rps", label: "Recording", id: "ed-sp-rps", when: rec, icon: ["M7 7h10v10H7z"], words: "Stop", act: function () { stTPaceGo("stop"); } },
        { ctl: "button", key: "sp.rpc", label: "Recorded", id: "ed-sp-rpc", when: function () { var q = stripObj(); return !rec() && !!(q && q.rp); }, icon: C.IC.remove, words: "Clear the pace",
          act: function () { stepEdit(function () { var x = stripObj(); if (!x) return; delete x.rp; delete x.r0; x.steps.forEach(function (s) { delete s.s; }); E.changed = true; }, { said: "The recorded pace was cleared." }); } }];
    }
