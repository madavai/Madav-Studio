    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: sgWin
    uses head.js: C, chosen, CK_NAMES, CK_SIZE, colon, coreOn, E, edit, el, files, look, MO, O_DASH, objOf, P, pal, r2, T
    uses screen.js: say, sayOwn
    uses dash.js: dashSay
    uses insert.js: addAt, toolSet
    uses gestures.js: choose, focusSel
    uses steps.js: enterOf, enterPut, menuShut, SIDE_W, stepCtxSet, stepEdit, stepIds, stripObj
    uses stepparts.js: ptLargest, ptMarks, ptPut, ptStep
    uses motion.js: ctlAdd, ctls, moCan, moDrive, slideIn
    uses phrase.js: phLang
    uses panel.js: one1
    uses dashpanel.js: dFresh, dStepIn
    */
    // ---- the Steps window and the Controllers window (plan step SG1; the owner's observation 175: "When selected in Slides, I want the
    // option to be shown on possibilities/different options to use it like Living blocks with the preview, and then you select that";
    // chosen "One window per chip" and "Gallery only"; observation 214: today's Controller menu "Delete from the code"). The Steps chip
    // opens the window "Steps" (on a slide of one's own and on a dashboard), the Controller chip the window "Controllers" (a slide of
    // one's own): the app's one chooser as a gallery window (PORTAL.chooser, `wide`), never a window of its own. Its cards are the
    // register's (PORTAL.register.gallery: a capability described later is a card with no code here), each playing on a small slide drawn
    // by the slide's own renderer in the slide's colours: the steps walked by the canvas's own stepper (`enterPlay` for an entrance), a
    // controller moved by the mover with a thing following it. A card chosen shows its options in the panel at the right; the button
    // says what it does. Nothing is chosen for the user. What a card does is the editing screen's existing rules: a strip placed
    // (`addAt`), the strip's values (`stepCtxSet`), a thing's entrance (`enterPut`), a controller placed (`ctlAdd`) and followed
    // (`moDrive`); on a dashboard the dashboard's own api (PORTAL.dsteps through O_DASH.api).
    // the groups of each window, by the register's kinds; a card of a kind no group names stands in the last ("More")
    function sgGroups(which) {
      return which === "controllers" ? [["controller", "Controllers"]]
        : [["block", "A strip of steps"], ["enter", "How a thing comes in"], ["point", "A step points at a part"], ["follow", "Inside a step"], ["out", "Before and after the step"], ["pace", "Pace and notes"]];
    }
    function sgCards(which) {
      var R = P.register, reg = R && R.reg; if (!reg || !R.gallery) return [];
      var mine = which === "steps" && !E.dash ? enterOf() : [];      // the things chosen that show in a step: only the ways all of them take (letters one by one a text's, an outline a shape's)
      return R.gallery(reg, which, phLang()).filter(function (c) { return !(c.id === "out:spot" && !coreOn("spot")) && (c.kind !== "enter" || (E.dash ? C.enterCan(c.key, "tile") : mine.every(function (x) { return C.enterCan(c.key, x.k); }))); });      // a tile takes all eight ways (plan step OL-3)
    }
    function sgDash() { return !!E.dash; }
    // the thing a step may point at (plan step ST2): the one thing chosen that holds parts (a chart, a table, a block; a chart tile)
    function sgPoint() { if (sgDash()) { var t = ""; try { t = O_DASH.api.sel(); } catch (e) { t = ""; } return t && ptMarks(t).length ? t : ""; } var c0 = chosen(); return c0.length === 1 && C.PART_K[c0[0].k] ? c0[0].id : ""; }
    function sgStrip() { if (sgDash()) { try { return O_DASH.api.steps(); } catch (e) { return null; } } return stripObj(); }
    // the things chosen that show in a step (an entrance applies to them): on a slide the editing screen's own; on a dashboard the tile chosen
    function sgTargets() {
      return enterOf();      // (a dashboard: the tile chosen, handed as a thing; editor/steps.js)
    }
    // ---- the cards' live drawings: a small slide (4 by 2.25 inches) drawn by the slide's own renderer
    // (its size, 4 by 2.25 inches at 110 pixels an inch, written where it is used: this part's values are read before a `var` of it is set)
    function sgThing(id, x, c, st, extra) {
      var q = { id: id, k: "shape", p: "roundRect", x: x, y: 0.85, w: 1.05, h: 1, f: { fill: c }, t: String(st), shows: ["s" + st] };
      if (extra) Object.keys(extra).forEach(function (k) { q[k] = extra[k]; });
      return q;
    }
    function sgSample(card) {
      var k = card.kind, key = card.key, cs = ["brand", "strong", "ink"], strip = { id: "o0000s00", k: "steps", x: 0.25, y: 0.18, w: 3.5, h: 0.34, steps: [{ id: "s1" }, { id: "s2" }, { id: "s3" }] }, list = [], walk = "steps";
      if (k === "out") strip.out = key;
      if (k === "pace" && key === "secs") { strip.steps = [{ id: "s1", name: "1 s", s: 1 }, { id: "s2", name: "4 s", s: 4 }, { id: "s3", name: "1 s", s: 1 }]; walk = "flow"; }
      if (k === "pace" && key === "note") strip.steps = [{ id: "s1", nt: T("Open with the year") }, { id: "s2", nt: T("Point at the peak") }, { id: "s3", nt: T("Close on the plan") }];
      if (k === "pace" && key === "play") { strip.play = 1; walk = "flow"; }
      if (k === "follow") { strip.steps = [{ id: "s1" }]; if (key !== "together") strip.tm = key; walk = "one"; }
      // a step points at a part (plan step ST2): a table of three rows, each step lighting its own row, the rest faint
      if (card.id === "deck:point") { var rw = function (n, v) { return [{ t: T(n) }, { t: String(v), r: "v" }]; }; return { list: [strip, { id: "o0000p01", k: "table", x: 0.5, y: 0.75, w: 3, h: 1.3, head: 1, rows: [[{ t: T("Region") }, { t: T("Amount") }], rw("North", 42), rw("South", 30), rw("East", 18)], shows: ["s1", "s2", "s3"], pk: { s1: [T("North")], s2: [T("South")], s3: [T("East")] } }], walk: walk, note: false }; }
      [0, 1, 2].forEach(function (i) {
        var ex = null, st = k === "follow" ? 1 : i + 1;
        if (k === "enter") ex = { se: { "in": key, from: "l", s: 0.8 } };
        if (k === "follow") ex = { se: { "in": "rise", s: 0.7 } };
        var q = sgThing("o0000a0" + i, 0.25 + i * 1.25, cs[i], st, ex);
        if (k === "follow") { q.t = String(i + 1); q.shows = ["s1"]; }
        if (k === "enter" && key === "type") { q = { id: "o0000a0" + i, k: "text", x: 0.25 + i * 1.25, y: 1.05, w: 1.15, h: 0.5, paras: [{ t: [T("Plan"), T("Build"), T("Launch")][i], r: "h" }], shows: ["s" + st], se: ex.se }; }
        if (k === "enter" && key === "draw") { q.f = { ln: cs[i], lw: 3 }; q.p = "ellipse"; }
        list.push(q);
      });
      return { list: [strip].concat(list), walk: walk, note: k === "pace" && key === "note" };
    }
    function sgCtlSample(card) {
      var ck = card.key, z = CK_SIZE[ck] || [3, 0.6], w = Math.min(3.4, z[0]), h = z[1], c = { id: "o0000c00", k: "ctl", ck: ck, x: (4 - w) / 2, y: 0.15, w: w, h: h };
      var d = Math.max(0.6, Math.min(1.2, 2.25 - h - 0.55)), t = { id: "o0000c01", k: "shape", p: "ellipse", x: (4 - d) / 2, y: 0.25 + h + 0.15, w: d, h: d, f: { fill: "brand" } };
      var by = { d: "ctl", id: c.id }, f = MO.preset ? MO.preset(t, { ck: ck }) : [{ p: "size", a: 0.5, b: 1 }], m = MO.clean ? MO.clean({ by: by, f: f }, "shape") : null; if (m) t.mo = m;
      return { list: [c, t], ctl: c.id };
    }
    // a drawing of the card: drawn once, then played in a loop while it stands in the page; reduced motion: its middle state, still
    function sgDraw(card, px) {
      px = px || 110; var calm = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      var n = el("div", { class: "ed-sgv", "aria-hidden": "true", style: "position:relative;width:" + r2(4 * px) + "px;height:" + r2(2.25 * px) + "px" });
      var AF = C.tileFace(), opt = { px: px, look: look(), palette: pal(), files: files(), ground: AF.dark ? AF.ground : C.ink("white", pal()) || "#FFFFFF", night: AF.dark, which: E.which };      // on a card of the app: in the app's face
      // a drawing's loop stops once the drawing has left the page, or when it never came into it (plan step PF2b: the windows shut cleanly;
      // a drawing made but never put in the page played on unseen), its steps' own playing with it
      var ST = null;
      function alive(fn, ms) { var miss = 0, t = setInterval(function () { if (!n.isConnected) { if (n._sgSeen || ++miss > 2) { clearInterval(t); if (ST && ST.stop) ST.stop(); } return; } n._sgSeen = 1; if (P.endless.sees(n)) fn(); }, ms); return t; }
      if (card.kind === "controller") {
        var S0 = sgCtlSample(card), objs = S0.list.map(function (q) { return C.obj(q, "slide"); }).filter(Boolean), MV = C.mover ? C.mover({ root: function () { return n; }, host: n, px: px }) : null;
        try { var worn = MV ? MV.worn(objs, { palette: opt.palette }) : objs; C.draw(n, worn, Object.assign({ play: true }, opt)); if (MV) MV.paint(); } catch (e) {}
        var q0 = objs[0], L = MO.listOf(q0, {}), sp = MO.span(q0, L), beats = (card.preview && card.preview.beats) || [], k = 0;
        var vals = sp.n ? [0, Math.min(sp.n - 1, 1), Math.min(sp.n - 1, 2), sp.n - 1] : [q0.lo, q0.lo + (q0.hi - q0.lo) * 0.8, q0.lo + (q0.hi - q0.lo) * 0.2, q0.lo + (q0.hi - q0.lo) * 0.6];
        if (beats.some(function (b) { return b.a === "drag" && typeof b.v === "number"; }) && !sp.n) vals = [q0.lo].concat(beats.filter(function (b) { return b.a === "drag"; }).map(function (b) { return q0.lo + (q0.hi - q0.lo) * b.v; }));
        if (MO.two && MO.two(q0)) vals = q0.ck === "pad" ? [[q0.lo + (q0.hi - q0.lo) * 0.25, q0.lo2 + (q0.hi2 - q0.lo2) * 0.75], [q0.lo + (q0.hi - q0.lo) * 0.8, q0.lo2 + (q0.hi2 - q0.lo2) * 0.3], [q0.lo + (q0.hi - q0.lo) * 0.6, q0.lo2 + (q0.hi2 - q0.lo2) * 0.9]] : sp.n ? [[0, sp.n - 1], [2, Math.min(sp.n - 1, 7)], [4, Math.min(sp.n - 1, 5)]] : [[q0.lo, q0.hi], [q0.lo + (q0.hi - q0.lo) * 0.2, q0.lo + (q0.hi - q0.lo) * 0.6]];      // a range's window, a pad's point (plan steps CT3, CT6)
        if (MV && calm) MV.set(S0.ctl, vals[1], false);
        else if (MV) alive(function () { k = (k + 1) % vals.length; MV.set(S0.ctl, vals[k], true); MV.paint(); }, 1100);
        return n;
      }
      var S = sgSample(card), list = S.list.map(function (q) { return C.obj(q, "slide"); }).filter(Boolean);
      try { C.draw(n, list, opt); } catch (e) {}
      var cap = S.note ? el("p", { class: "ed-sgnote", translate: "no" }) : null; if (cap) n.appendChild(cap);
      ST = C.stepper ? C.stepper({ root: function () { return n; }, change: function (at) { if (cap) { var c = at ? n.querySelector('.cv-chip[data-step="' + at + '"]') : null; cap.textContent = c ? c.getAttribute("data-nt") || "" : ""; cap.hidden = !cap.textContent; } } }) : null;
      if (!ST) return n;
      if (calm) { ST.go(S.walk === "one" ? "s1" : "s2"); return n; }
      if (S.walk === "flow") { var go0 = function () { if (n.isConnected && !ST.playing()) ST.play(400); }; setTimeout(go0, 300); alive(go0, 900); return n; }
      if (S.walk === "one") { var on1 = false; ST.go(null); alive(function () { on1 = !on1; ST.go(on1 ? "s1" : null); }, 1700); return n; }
      alive(function () { if (!ST.walk(1)) ST.go(null); }, 1300);
      return n;
    }
    function sgShot(card) { return function () { return P.chooser.live({ w: 4 * 110, shadow: true, draw: function () { return sgDraw(card); } }); }; }
    // ---- the window. o: { at (where the chip was dropped, inches) }
    function sgWin(which, o) {
      o = o || {}; if (!P.chooser || !P.register || !P.register.reg) return;
      menuShut(); if (E.tool) toolSet("");
      var cards = sgCards(which), byId = {}, groups = [], kinds = sgGroups(which).map(function (g) { return g[0]; }), win = null;
      cards.forEach(function (c) { byId[c.id] = c; });
      var first = sgTargets()[0], thing = !sgDash() && which === "controllers" ? one1() : null, drives = !!thing && moCan(thing);
      var st = { id: "", mode: "in", side: (first && first.se && first.se.from) || "l", i: 0, secs: 0, note: "", drive: drives, flow: 2.5 };
      function kindOf(c) { return c.id === "block:steps" ? "block" : c.id === "deck:point" ? "point" : kinds.indexOf(c.kind) >= 0 ? c.kind : "more"; }
      sgGroups(which).concat([["more", "More"]]).forEach(function (g) {
        var mine = cards.filter(function (c) { return kindOf(c) === g[0]; }); if (!mine.length) return;
        groups.push({ id: "ed-sg-" + g[0], title: T(g[1]), sig: function () { return which + g[0]; }, items: function () {
          return mine.map(function (c) { return { key: c.id, name: c.name, line: c.line, find: c.syn.join(" "), live: true, attrs: { "data-sg": c.id }, draw: sgShot(c) }; }); } });
      });
      function card() { return byId[st.id] || null; }
      function stepList() { var s = sgStrip(); return s ? (sgDash() ? s.chips.map(function (c, i) { return { id: c.id, name: c.name, s: (s.pace[i] || {}).s || 0, nt: (s.pace[i] || {}).nt || "" }; }) : s.steps) : []; }
      function stepNow() { var L = stepList(); st.i = Math.max(0, Math.min(L.length - 1, st.i)); return L[st.i] || null; }
      function pickStep(i) { st.i = i; var s0 = stepNow(); st.secs = s0 && s0.s ? s0.s : 0; st.note = s0 && s0.nt ? s0.nt : ""; }
      function stepRow(label) { var L = stepList(); return L.length > 1 ? { ctl: "seg", id: "ed-sg-step", label: T(label), opts: L.map(function (x, i) { return [i, String(i + 1)]; }), get: function () { return st.i; }, set: function (v) { pickStep(+v); } } : null; }
      function side() {
        var c = card(); if (!c) return null;
        var rows = [], strip = sgStrip();
        if (c.kind === "enter") {
          rows.push({ ctl: "seg", id: "ed-sg-mode", label: T("It"), opts: [["in", T("Comes in")], ["out", T("Goes out")]], get: function () { return st.mode; }, set: function (v) { st.mode = v; } });
          if (C.ENTER_SIDED.indexOf(c.key) >= 0) rows.push({ ctl: "seg", id: "ed-sg-side", label: T(st.mode === "out" ? "Towards" : "From"), opts: C.ENTER_SIDES.map(function (s) { return [s, T(SIDE_W()[s][0])]; }), get: function () { return st.side; }, set: function (v) { st.side = v; } });
          var tg = sgTargets(), had = tg.length && tg[0].se && tg[0].se[st.mode];
          if (had) rows.push({ ctl: "button", wide: true, id: "ed-sg-none", words: T(st.mode === "out" ? "Take its exit away" : "Take its entrance away"), act: function () { sgApply(c, true); if (win) win.close(); } });
        }
        if (c.kind === "pace" && c.key === "secs" && strip) { rows.push(stepRow("Step")); rows.push({ ctl: "slider", id: "ed-sg-secs", label: T("Seconds"), min: C.STEP_S[0], max: C.STEP_S[1], step: 0.5, dec: 1, get: function () { return st.secs || (sgDash() ? strip.s : strip.s) || C.STEP_S[2]; }, set: function (v) { st.secs = v; } }); }
        if (c.kind === "pace" && c.key === "note" && strip) { rows.push(stepRow("Step")); rows.push({ ctl: "text", id: "ed-sg-note", label: T("Note"), lines: 3, max: C.STEP_NT, place: T("What you will say on this step"), get: function () { return st.note; }, set: function (v) { st.note = String(v || "").slice(0, C.STEP_NT); } }); }
        if (c.kind === "pace" && c.key === "play") rows.push({ ctl: "slider", id: "ed-sg-flow", label: T("Each step"), min: C.STEP_S[0], max: C.STEP_S[1], step: 0.5, dec: 1, get: function () { return st.flow; }, set: function (v) { st.flow = v; } });
        if (c.id === "block:steps" && !strip && !sgDash()) rows.push({ ctl: "button", wide: true, id: "ed-sg-draw", words: T("Draw it on the slide"), act: function () { if (win) win.close(); toolSet("steps"); E.toolO = {}; say("Draw the step strip on the slide, or click where it goes."); } });      // the strip drawn by hand, as its chip let it be (step S14b)
        if (c.kind === "controller" && thing && moCan(thing)) rows.push({ ctl: "seg", id: "ed-sg-drive", label: T("Drives"), opts: [[true, T("The thing chosen")], [false, T("Nothing yet")]], get: function () { return st.drive; }, set: function (v) { st.drive = !!v; } });
        return { title: c.name, line: c.line, draw: function (w) { return sgDraw(c, Math.round((w || 260) / 4)); }, rows: rows.filter(Boolean) };
      }
      function state() {
        var c = card(), strip = sgStrip();
        if (!c) return { text: T(which === "controllers" ? "Pick a controller: it is shown playing, its options come at the right." : "Pick a card: each is shown playing, its options come at the right."), ok: false };
        if (c.id === "block:steps" && strip) return { text: T(sgDash() ? "A dashboard holds one step strip: here it is." : "A slide holds one step strip: here it is."), ok: false };
        if (c.kind === "enter" && !sgTargets().length) return { text: T(sgDash() ? "Choose a tile that shows in a step first, then pick how it comes in." : "Choose a thing that shows in a step first, then pick how it comes in."), ok: false };
        if (c.kind === "pace" && c.key !== "play" && !strip) return { text: T("Place a strip of steps first: its steps take their own seconds and notes."), ok: false };
        if (c.id === "deck:point" && !strip && !sgDash()) return { text: T("Place a strip of steps first: then a step can point at a part."), ok: false };
        if (c.id === "deck:point" && !sgPoint()) return { text: T(sgDash() ? "Choose a chart tile first: the step then lights its largest part." : "Choose a chart, a table or a block first: the step then lights its largest part."), ok: false };      // plan step ST2
        return { text: c.line, ok: true };
      }
      function goWords() {
        var c = card(); if (!c) return T("Place it");
        return T(c.kind === "enter" ? (st.mode === "out" ? "Goes out like this" : "Comes in like this") : c.kind === "controller" || c.id === "block:steps" ? "Place it" : "Use it");
      }
      win = P.chooser.open({ id: "ed-sg", title: T(which === "controllers" ? "Controllers" : "Steps"), lede: T(which === "controllers" ? "Pick a controller, shown playing; it drives the thing chosen." : "Pick how a slide's things come in, follow each other and stay; each card plays."),
        stateId: "ed-sg-state", wide: true, full: { id: "ed-sg-full" }, marks: T(which === "controllers" ? "Controllers" : "Steps"), sideLabel: T("The card chosen"),
        sideNone: T("Choose a card to see it here, with its options."), search: { id: "ed-sg-find", placeholder: T("Search"), label: T("Search"), none: T("Nothing has that name.") },
        go: { id: "ed-sg-make", words: T("Place it") }, goWords: goWords, groups: groups,
        chosen: function () { return st.id; },
        pick: function (g, k) { st.id = k; var c = card(); if (c && c.kind === "pace") pickStep(st.i); },
        state: state, side: side, make: function () { var c = card(); if (c) sgApply(c, false); } });
      // ---- what a card does
      function sgApply(c, none) {
        if (c.id === "deck:point") { if (!sgStrip()) { if (sgDash()) { try { O_DASH.api.stepsStart(); } catch (e) {} } else return; } sgPointApply(); return; }
        if (sgDash() && c.kind === "controller") { ctlAdd(c.key, null); return; }      // a dashboard: a controller tile, alive at once by what the page offers (plan step CT1)
        if (sgDash()) { sgDashApply(c, none); return; }
        var strip = stripObj();
        if (c.id === "block:steps") { if (strip) return; addAt("steps", null, o.at ? { at: o.at } : null); return; }
        if (c.kind === "enter") {
          var k = st.mode; if (none) { enterPut(k, ""); say(k === "out" ? "It goes out no more." : "It comes in no more: it stands from its step."); return; }
          enterPut(k, c.key); if (C.ENTER_SIDED.indexOf(c.key) >= 0) enterPut(k === "out" ? "to" : "from", st.side);
          say(k === "in" ? "It comes in on its step." : "It goes out after its last step."); return;
        }
        if (c.kind === "controller") {
          var at = o.at || null, t = thing && objOf(thing.id);
          if (t && st.drive) { var S = slideIn(), z = CK_SIZE[c.key] || [3, 0.6]; at = { x: r2(Math.max(0.2, Math.min(S.w - z[0] - 0.2, t.x))), y: r2(Math.max(0.2, Math.min(S.h - z[1] - 0.2, t.y + t.h + 0.25))) }; }
          var n0 = ctls().length; ctlAdd(c.key, at); var made = ctls(); if (made.length === n0) return;
          var cq = made[made.length - 1];
          if (t && st.drive && moCan(t)) { moDrive(t, "ctl:" + cq.id); choose([cq.id]); focusSel(); sayOwn(colon(T(CK_NAMES[c.key]), T("it drives the thing chosen; drag it while you present."))); }
          return;
        }
        // the strip's own values: placed first where there is none (it does the work)
        var put = c.kind === "out" ? ["sp.out", c.key] : c.kind === "follow" ? ["sp.tm", c.key === "together" ? "" : c.key] : c.key === "play" ? ["sp.play", true] : null;
        if (!strip && put) { var ex = {}; ex[put[0].slice(3)] = put[1]; if (c.key === "play") ex.s = st.flow; addAt("steps", null, { at: o.at || null, strip: ex }); return; }      // placed with its value: its first name typed at once
        if (!strip) return;
        if (put) { stepCtxSet([strip], put[0], put[1]); if (c.key === "play") stepCtxSet([strip], "sp.s", st.flow); if (put[0] === "sp.tm") say(c.line); else if (c.key === "play") say("The steps play by themselves once the slide is in."); }
        else {
          var s0 = strip.steps[st.i]; if (!s0) return;
          edit(function () { if (c.key === "secs") { var v = Math.round(Math.max(C.STEP_S[0], Math.min(C.STEP_S[1], +st.secs || C.STEP_S[2])) * 10) / 10; s0.s = v; } else { var nt = String(st.note || "").trim().slice(0, C.STEP_NT); if (nt) s0.nt = nt; else delete s0.nt; } E.changed = true; });
          say(c.key === "secs" ? "This step keeps its own seconds when the flow plays." : "The note shows in your notes while this step is presented.");
        }
        choose([strip.id]); focusSel();
      }
      // "Point at the largest" applied (plan step ST2): the thing chosen's step points at its largest part, the thing put in a step where it was in none
      function sgPointApply() {
        var id = sgPoint(); if (!id) return; var at = ptStep(id) || (sgDash() ? ((dStepIn() || {}).id || "") : E.stepIn || (stepIds()[0] || "")), n0 = ptLargest(id);
        if (!at || !n0) { say("Nothing to point at yet: the chart has no parts drawn."); return; }
        ptPut(id, at, [n0], true); sayOwn(colon(T("This step points at"), n0));
      }
      // a dashboard (plan step AF-B): what a card changes is changed by the slide's own code (`enterPut`, `stepCtxSet`, `stepEdit`) on
      // the strip and the tile the dashboard hands as things; only how a strip comes to be there (three steps, none drawn) and what
      // is chosen after are the dashboard's
      function sgDashApply(c, none) {
        var A = O_DASH.api;
        try {
          if (c.id === "block:steps") { if (stripObj()) return; A.stepsStart(); dFresh(); dashSay(true); return; }
          if (c.kind === "enter") {
            if (!enterOf().length) return; var k = st.mode;
            if (none) enterPut(k, ""); else { enterPut(k, c.key); if (C.ENTER_SIDED.indexOf(c.key) >= 0) enterPut(k === "out" ? "to" : "from", st.side); }
            say(none ? (k === "out" ? "It goes out no more." : "It comes in no more: it stands from its step.") : k === "in" ? "It comes in on its step." : "It goes out after its last step."); return;
          }
          if (!stripObj()) { A.stepsStart(); dFresh(); if (!stripObj()) return; }
          if (c.kind === "out") stepCtxSet([stripObj()], "sp.out", c.key);
          else if (c.kind === "follow") stepCtxSet([stripObj()], "sp.tm", c.key === "together" ? "" : c.key);
          else if (c.key === "play") { stepCtxSet([stripObj()], "sp.play", true); stepCtxSet([stripObj()], "sp.s", st.flow); say("The dashboard's steps play by themselves when it is read."); }
          else {
            var s0 = stripObj().steps[st.i]; if (!s0) return;
            stepEdit(function () { if (c.key === "secs") s0.s = Math.round(Math.max(C.STEP_S[0], Math.min(C.STEP_S[1], +st.secs || C.STEP_S[2])) * 10) / 10; else { var nt = String(st.note || "").trim().slice(0, C.STEP_NT); if (nt) s0.nt = nt; else delete s0.nt; } E.changed = true; });
          }
          A.stepsChoose(true);
        } catch (e) {}
        dFresh();
      }
    }
