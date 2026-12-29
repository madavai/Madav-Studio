    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: sbByNotes, sbByOn, sbByPut, sbByRows, sbBySet, sbByText, sbByTidy
    uses head.js: C, coreOn, cv, E, el, O_DASH, P, T
    uses steps.js: stepEdit, steppable, stepThings, stripObj, tileSteps
    uses saynotes.js: ntPaint
    uses steptime.js: stTChartRow, stTMonths, stTSaid
    */
    // ---- the steps made from the script or from the arrows (plan steps TD2 and TD5; the owner's observation 176, T5 "The script is the
    // steps: write what you will say, a sentence a line. Each sentence is a step, and a thing lights when the sentence names it. Change the
    // words and the steps change" and T4 "The arrows are the steps: no strip and no numbers ... the app walks the arrows"; decisions 3610 to
    // 3623). One code for a slide and a dashboard, through the steps' one adapter (`stripObj`, `stepThings`, `stepEdit`): the strip's `by`
    // says where its steps come from, the pure rule PORTAL.stepby reads the script (the place's speaker notes) or the connectors and
    // writes ordinary steps; the canvas's one step rule, drawer and player do the rest. A part keeps its state on `E` (`E.byInfo`).
    //   sbByKey()        where the script is kept: the slide's notes (its key), a dashboard's page notes (its address)
    //   sbByRow(by)      the core engine's row of a way ("script", "arrows"); sbByOn(by) whether it is allowed here
    //   sbByMake()       the steps made again from the script or the arrows, written on the strip and the things (inside a change)
    //   sbByTidy()       a slide's every change: made again where the strip says so and its way is on (after `onTidy`)
    //   sbByNotes()      the script changed (a slide's Notes, the Script row): the steps made again, one step of Undo
    //   sbByFigs(things) the remarkable's figures (plan row AL4): each live chart's or block's as its page's engine counts them, in reading
    //                    order (a slide's: `PORTAL.farWake`; a dashboard's tiles: its engine's `remFigs`), for the one rule PORTAL.remark
    function sbByKey() { return E.dash ? String(O_DASH && O_DASH.at || "") : String(E.key || ""); }
    function sbByText() { var N = P.shell && P.shell.notes, k = sbByKey(); return N && k ? N.get(k) || "" : ""; }
    function sbByRow(by) { return by === "say" ? "script" : by === "arrows" ? "arrows" : by === "months" ? "msteps" : by === "rem" ? "remark" : ""; }
    function sbByOn(by) { return by === "say" ? coreOn("script") : by === "arrows" ? coreOn("arrows") : by === "months" ? coreOn("msteps") : by === "rem" ? coreOn("remark") : false; }      // the core engine's rows, asked by their names
    // a thing's names (decision 3617): its own name, a chart's or a block's title, the first words of a text (eight at most); its parts:
    // a chart's or a block's members as drawn (`data-mb`, the canvas's `partName`)
    function sbByNames(q) {
      var out = [], w = function (t) { t = String(t || "").replace(/\s+/g, " ").trim(); if (t) out.push(t.split(" ").slice(0, 8).join(" ")); };
      if (q.nm) w(q.nm); if (q.tile && q.tnm) w(q.tnm);
      if (q.kpi && q.kpi.title) w(P.farTitle(q)); if (q.name && q.k === "blk") w(P.farTitle(q));
      if (q.k === "text" || q.k === "title" || q.k === "subtitle" || q.k === "shape") { var p0 = q.k === "text" || q.k === "shape" ? ((q.paras || [])[0] || {}) : null, t = p0 ? (p0.t != null ? p0.t : (p0.runs || []).map(function (r) { return r.t || ""; }).join("")) : q.t; w(String(t || "").split("\n")[0]); }
      return out;
    }
    function sbByParts(q) {
      if (q.tile) return Array.isArray(q.mb) ? q.mb : [];
      var sr = E.host && E.host.shadowRoot, n = sr ? sr.querySelector('[data-cv="' + q.id + '"]') : null, seen = {}, out = [];
      if (n) Array.prototype.forEach.call(n.querySelectorAll("[data-mb]"), function (m) { var nm = C.partName(m.getAttribute("data-mb")); if (nm && !seen[nm] && out.length < 40) { seen[nm] = 1; out.push(nm); } });
      return out;
    }
    function sbByLines() {
      if (tileSteps()) { var js = []; try { js = O_DASH.api.joins() || []; } catch (e) { js = []; } return js.map(function (j) { return { id: j.id, a: j.a, b: j.b, k: false }; }); }
      return (cv().objs || []).filter(function (x) { return x.j1 && x.j2 && x.j1.id && x.j2.id; }).map(function (x) { return { id: x.id, a: x.j1.id, b: x.j2.id }; });
    }
    function sbByFigs(things) {
      if (tileSteps()) { var l = []; try { l = O_DASH.api.remFigs() || []; } catch (e) { l = []; } return l; }
      var ids = C.readOrder(things.filter(function (x) { return (x.k === "chart" || x.k === "blk") && x.from && x.kpi && !x.hide; })), out = [];
      ids.forEach(function (id) {
        var q = things.filter(function (x) { return x.id === id; })[0], e = null, F = null; try { e = P.farWake ? P.farWake(q.from) : null; } catch (x) { e = null; }
        if (e && typeof e.figs === "function") { try { F = e.figs({ id: q.id, kpi: q.kpi }, e.lens ? e.lens() : undefined); } catch (x) { F = null; } }
        if (F) out.push({ id: q.id, name: P.remark.name(q), F: F });
      });
      return out;
    }
    function sbByLang() { var l = P.shell && P.shell.lang && P.shell.lang.now ? P.shell.lang.now() : "en", R = P.register && P.register.reg ? P.register.reg.frames : null; return { lang: l, frames: R ? R[l] || R.en : null }; }
    function sbByMake(force) {
      var q = stripObj(), SB = P.stepby; if (!q || !q.by || !SB) return false;
      if (q.by === "months") return stTMonths(q);      // a chart's months as steps (plan step ST5: editor/steptime.js)
      var things = stepThings().filter(function (x) { return steppable(x); }), r, info = { by: q.by };
      if (q.by === "rem") {                                         // the remarkable (plan row AL4): the one rule finds it and writes the steps
        var RM = P.remark; if (!RM) return false; var figs = sbByFigs(things), L0 = sbByLang(), rr = RM.steps(figs, L0);
        info.n = rr.steps.length; info.charts = figs.length; E.byInfo = info;
        if (force) delete q.rs;
        return RM.stage(q, stepThings().filter(steppable), figs, { lang: L0.lang, frames: L0.frames, newId: C.stepId });
      }
      if (q.by === "say") {
        r = SB.script({ text: sbByText(), things: things.map(function (x) { return { id: x.id, names: sbByNames(x), parts: x.k === "chart" || x.k === "blk" || x.tile ? sbByParts(x) : [] }; }) });
        info.n = r.steps.length; info.none = r.none.length; info.twins = r.twins;
        if (!r.steps.length) { info.n = 0; E.byInfo = info; return false; }      // no sentence yet: the steps stand as they are
        r.put = [r.steps, r.lit, r.pk];
      } else {
        var lines = sbByLines(), ids = {}; lines.forEach(function (l) { ids[l.id] = 1; });
        var a = SB.arrows({ things: things.filter(function (x) { return !ids[x.id]; }).map(function (x) { return { id: x.id, x: x.x, y: x.y }; }), lines: lines });
        info.n = a.lit.length; info.fork = a.fork; info.loop = a.loop;
        if (!a.lit.length) { E.byInfo = info; return false; }      // no arrow yet: the steps stand as they are
        r = { put: [a.lit.map(function () { return {}; }), a.lit, []] };
      }
      E.byInfo = info;
      return SB.put(q, stepThings().filter(steppable), r.put[0], r.put[1], r.put[2], C.stepId);
    }
    function sbByTidy() { if (E.mode !== "slide" || E.dk || tileSteps()) return; var q = stripObj(); if (q && q.by && sbByOn(q.by)) sbByMake(); }
    function sbByAgain(said, o) { var q = stripObj(); if (!q || !q.by || !sbByOn(q.by)) return; o = o || {}; stepEdit(function () { if (tileSteps() || q.by === "rem") sbByMake(q.by === "rem"); E.changed = true; }, { said: said || "", burst: !!o.burst, quiet: !!o.quiet }); if (E.panel && !o.quiet) E.panel.paint(); }
    function sbByNotes(o) { var q = stripObj(); if (q && q.by === "say" && sbByOn("say")) sbByAgain("", o || { burst: true, quiet: true }); }
    function sbBySet(v) {
      var q = stripObj(); if (!q) return; v = v === "say" || v === "arrows" || v === "months" || v === "rem" ? v : "";
      if (v && !sbByOn(v)) return;
      stepEdit(function () { if (v) q.by = v; else { delete q.by; delete q.mc; } if (v !== "months") delete q.mc; if ((tileSteps() || v === "months") && v) sbByMake(); E.changed = true; },
        { said: v === "say" ? "The steps follow the script: each sentence is a step." : v === "arrows" ? "The steps follow the arrows between things." : v === "months" ? "Each click adds a month of the chart." : v === "rem" ? "The steps follow the remarkable: a step for each thing the rules find." : "The steps are set by hand again; they stay as they are." });
      if (E.panel) E.panel.paint();
    }
    function sbByPut(t) {
      var N = P.shell && P.shell.notes, k = sbByKey(); if (!N || !k || (N.can && !N.can())) return;
      N.set(k, String(t || "").slice(0, 4000)); sbByNotes({ burst: true, quiet: true }); if (!E.dash) ntPaint();
    }
    // what the card says it found (decision 3622): how many steps, a sentence that names nothing, two things of one name, a fork, a loop
    function sbBySaid() {
      var q = stripObj(), I = E.byInfo; if (!q || !q.by) return "";
      if (!sbByOn(q.by)) return T("Switched off in Admin Control: the steps stay as they are.");
      if (q.by === "rem" && (!I || I.by !== "rem") && P.remark) { var fz = sbByFigs(stepThings().filter(steppable)); I = E.byInfo = { by: "rem", n: P.remark.steps(fz, sbByLang()).steps.length, charts: fz.length }; }      // the card opened: what the rule finds now, read alone
      if (!I || I.by !== q.by) return "";
      if (q.by === "months") return stTSaid();      // (plan step ST5)
      if (q.by === "say") {
        if (!I.n) return T("Write a sentence a line in the script: each sentence is a step.");
        var s = [T(I.n === 1 ? "1 step" : I.n + " steps")];
        if (I.none) s.push(T(I.none === 1 ? "1 sentence names nothing yet" : I.none + " sentences name nothing yet"));
        if (I.twins && I.twins.length) s.push(T("Two things share a name: both light") + " (" + I.twins.slice(0, 2).join(", ") + ")");
        return s.join(" · ");
      }
      if (q.by === "rem") {
        if (!I.charts) return T("Place a live chart: the rules find what is remarkable in its figures.");
        if (!I.n) return T("Nothing remarkable yet: a chart needs two members, or two months for a riser.");
        return T(I.n === 1 ? "1 step" : I.n + " steps") + " · " + T(I.charts === 1 ? "1 chart read" : I.charts + " charts read");
      }
      if (!I.n) return T("Join things with lines: the arrows give the steps' order.");
      var a = [T(I.n === 1 ? "1 step" : I.n + " steps")]; if (I.fork) a.push(T("A fork: one branch, then the next")); if (I.loop) a.push(T("A loop ends where it began"));
      return a.join(" · ");
    }
    function sbByRows() {
      var now = function () { return (stripObj() || {}).by || ""; };
      var opts = [["", "By hand", ["M5 12l4 4 10-10"], "By hand"]];
      if (sbByOn("say") || now() === "say") opts.push(["say", "From the script", ["M5 6h14", "M5 10h14", "M5 14h9", "M5 18h6"], "From the script: each sentence of the notes is a step"]);
      if (sbByOn("rem") || now() === "rem") opts.push(["rem", "The remarkable", ["M12 3l2.4 5.2 5.6.6-4.2 3.8 1.2 5.6L12 15.4 7 18.2l1.2-5.6L4 8.8l5.6-.6z"], "The remarkable: the largest, the fastest riser, who fell, a share above half, a step each"]);
      if (sbByOn("arrows") || now() === "arrows") opts.push(["arrows", "From the arrows", ["M4 7h6", "M14 17h6", "M10 7l4 10", "M17 14l3 3-3 3"], "From the arrows: the lines between things give the order"]);
      if (coreOn("msteps") || now() === "months") opts.push(["months", "From a chart's months", ["M4 19h16", "M7 15v-3", "M12 15V9", "M17 15V6"], "From a chart's months: each click adds a month"]);      // (plan step ST5)
      if (opts.length === 1) return [];
      return [
        { ctl: "seg", key: "sp.by", label: "Steps from", id: "ed-sp-by", only: true, opts: opts, short: { rem: "The remarkable\u2060", months: "From months" } },
        { ctl: "text", key: "sp.say", label: "Script", id: "ed-sp-say", max: 4000, when: function () { return now() === "say" && sbByOn("say"); }, place: function () { return T("A sentence a line: what you will say"); } },
        stTChartRow(),
        { ctl: "custom", key: "sp.byf", label: "Found", when: function () { return !!now(); }, make: function (ctx, paint) { var s = el("span", { class: "pn-cv", id: "ed-sp-byf", "aria-live": "polite" }); paint(function () { s.textContent = sbBySaid(); }); return s; } },
        { ctl: "button", key: "sp.byg", label: "The steps", id: "ed-sp-byg", icon: ["M4 12a8 8 0 1 0 2.3-5.7", "M4 4v4h4"], words: "Make them again", when: function () { return !!now() && sbByOn(now()); }, act: function () { sbByAgain(now() === "say" ? "The steps were made again from the script." : now() === "months" ? "The steps were made again from the chart's months." : now() === "rem" ? "The steps were made again from the remarkable." : "The steps were made again from the arrows."); } }];
    }
