    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: growLay, manyGet, manySecs, manySet, manySig, shapesWin, shCards, shGet, shKey, shrUsed, shSet
    uses head.js: C, colon, coreOn, cv, E, edit, el, files, IC, icon, look, O_DASH, objOf, P, pal, r2, SL, T
    uses screen.js: ctxNow, say
    uses dash.js: dashSay
    uses insert.js: arm, boxQ, dashThing, drawnArt, formGal, freeAt, freeTools, isLine, meets, newF, ptsOn, shapeGal, shapeName, shapePick, shOwnAll,
      shOwnOf, toolSet
    uses drawing.js: frameBox, objMax, wgRoot
    uses gestures.js: choose, focusSel, inSlide
    uses typing.js: grow
    uses steps.js: menuShut
    uses window.js: wnPair
    uses sketch.js: handTool, skOn
    uses panel.js: row, smpGround
    uses dashpanel.js: dFresh
    uses dashtable.js: dtEnd
    */
    // ---- the Shapes window (plan step SH1; the owner's observations 172 and 173: "when the user clicks on a shape ... a very similar design
    // theme like Living Blocks, where the user can preview and see the options ... rather than just showing a shape form"; "Everything in
    // one scroll with search and family categorization options ... the option to make that screen bigger, maybe full screen"). It is the
    // app's one chooser as a gallery window (PORTAL.chooser, `wide`): the user's own shapes, then every family of the gallery as small
    // tiles in one scroll, each drawn by the slide's own renderer in the colours the slide wears; the family in view marked; a panel at
    // the right with the shape chosen, drawn small, and what it is placed with: its words (dragged in the drawing to where they belong),
    // a look, an effect, its size, how many, its colour. Every one of those is the value the right bar keeps (`t`, `f`, `f.fx`, `f.ins`,
    // `w` and `h`), set early, and stays changeable there. A line and a form drawn by hand are drawn on the slide, as before.
    // what the panel offers, as values (read where they are used: this part stands after the screen has started)
    function shwSet() { return { looks: [["solid", "Solid"], ["line", "Outline"], ["grad", "Soft gradient"], ["tint", "Tint with an edge"], ["hand", "Hand-drawn"], ["stripes", "Stripes"], ["hatch", "Cross-hatch"]], fx: [["none", "None"], ["shadow", "Shadow"], ["glow", "Glow"], ["glass", "Glass"]], sizes: [[0.6, "Small"], [1, "Medium"], [1.6, "Large"]], gap: 0.2 }; }
    function shwLine(p) { return C.LINES.indexOf(p) >= 0 || handTool(p); }
    // the size a shape is placed at by itself: a flowchart's box and a banner wider than high, a button small, the rest as before
    function shwOwn(p, own) {
      if (own) { var v = shOwnOf(own), rr = v ? v.r : 1; return rr >= 1 ? [1.6, r2(Math.max(0.1, 1.6 / rr))] : [r2(Math.max(0.1, 1.6 * rr)), 1.6]; }
      if (C.LINES.indexOf(p) >= 0) return C.BENDS.indexOf(p) >= 0 ? [1.6, 0.8] : [2, 0];
      var oz = C.own && C.own.size ? C.own.size(p) : null; if (oz) return oz;      // a shape by rule says the size it is placed at (plan step SH3)
      if (/^actionButton/.test(p)) return [0.9, 0.7];
      if (/^(upArrow|downArrow|upDownArrow|leftBracket|rightBracket|leftBrace|rightBrace|verticalScroll|curvedLeftArrow|curvedRightArrow|lightningBolt|moon)$/.test(p)) return /Bracket|Brace/.test(p) ? [0.4, 1.4] : [1, 1.5];
      if (/^flowChart(Connector|Or|SummingJunction|Collate|Sort|Extract|Merge|OffpageConnector)$/.test(p)) return [0.9, 0.9];
      if (/Arrow|chevron|homePlate|Callout|allout\d|^flowChart|ibbon|Scroll|[wW]ave|Rect$|^math|parallelogram|trapezoid|plaque|bracePair|bracketPair|cloud|funnel/.test(p)) return [1.6, 1];
      return [1.2, 1.2];
    }
    // what a shape is placed with, as the right bar keeps it: its look in a colour (a token of the theme or a colour of one's own), an effect
    // ONE RULE OF LOOKS for the window's Look row and the right bar's (plan step SH6; the owner's observation 235: a hatched fill "Yes, with
    // the looks": "one more look beside solid, outline, gradient, hand-drawn and glass"): a look lays the format's own values on a shape's
    // format in a colour, and leaves its effects, its words' place and its transparency under glass as they are. Hand-drawn is the
    // format's `hw` (the canvas's one unsteadiness, a marker's outline); Stripes and Cross-hatch are the pattern fill already built
    // (`fk` "pat": the format's own pattern in a file)
    function shwLook(f, look, c, p) {
      var base = newF(p), glass = shwGlass(f);
      ["fill", "fill2", "grad", "gs", "ga", "fk", "pat", "fpic", "tex", "hw", "hs", "ln", "lw", "c"].forEach(function (k) { delete f[k]; }); if (!glass) delete f.fa;
      Object.keys(base).forEach(function (k) { f[k] = base[k]; });
      if (!("fill" in base)) { f.ln = c; if (look === "hand") f.hw = 16; return f; }
      if (look === "line") { delete f.fill; f.ln = c; f.lw = 2; f.c = "strong"; }
      else if (look === "grad") { f.fill = c; f.fill2 = "white"; f.grad = "lin"; f.ln = c; f.c = "strong"; }
      else if (look === "tint") { f.fill = c; if (!glass) f.fa = 80; f.ln = c; f.lw = 2; f.c = "strong"; }
      else if (look === "hand") { f.fill = c; if (!glass) f.fa = 75; f.ln = "dark"; f.lw = 1.75; f.hw = 16; f.c = "strong"; }
      else if (look === "stripes" || look === "hatch") { f.fk = "pat"; f.pat = look === "stripes" ? "dkUpDiag" : "diagCross"; f.fill = c; f.fill2 = "white"; f.ln = c; f.lw = 1.5; f.c = "strong"; }
      else f.fill = c;
      if (glass) { f.ln = "white"; f.lw = 1; }
      return f;
    }
    // the look a format wears, or "" where it wears none of the list
    function shwLookOf(f) {
      f = f || {}; var fill = f.fill && f.fill !== "none";
      if (f.hw > 0) return "hand";
      if (f.fk === "pat") return f.pat === "dkUpDiag" ? "stripes" : f.pat === "diagCross" ? "hatch" : "";
      if (f.fk) return "";
      if (!fill) return f.ln && f.ln !== "none" ? "line" : "";
      if (f.fill2 && f.fill2 !== "none") return "grad";
      if (f.fa >= 50 && f.ln && f.ln !== "none" && !shwGlass(f)) return "tint";
      return "solid";
    }
    // glass (SH1's decision 1912, grown by plan step SH6): a half-clear fill, a white edge and the canvas's own background blur; its
    // frost is that blur's amount, its glow the canvas's own glow; never a second glass
    function shwGlass(f) { return !!(f && Array.isArray(f.fx) && f.fx.some(function (e) { return e.t === "bgblur"; })); }
    function shwGlassPut(f, on, c) {
      f.fx = (f.fx || []).filter(function (e) { return e.t !== "bgblur"; });
      if (on) { f.fa = Math.max(f.fa || 0, 55); f.ln = "white"; f.lw = 1; f.fx.push({ t: "bgblur", b: 10 }); }
      else { if (f.fa === 55) delete f.fa; if (f.ln === "white") { f.ln = c || "strong"; } }
      if (!f.fx.length) delete f.fx;
    }
    function shwF(p, st) {
      var c = st.c || "brand", f = newF(p), line = !("fill" in f);
      shwLook(f, st.look, c, p);
      if (line) return f;
      if (st.fx === "shadow") f.fx = [{ t: "drop", x: 0, y: 3, b: 6, a: 35 }];
      else if (st.fx === "glow") f.fx = [{ t: "glow", b: 8, a: 60, c: c }];
      else if (st.fx === "glass") shwGlassPut(f, true, c);
      if (st.ins) f.ins = st.ins.slice();
      return f;
    }
    // ---- a shape's dials and looks on the right bar (plan step SH6; the owner's observation 172, ideas 1 to 4: "One shape, endless forms",
    // "Soft shapes", "A hand-drawn look", "Glass and glow"; observation 217: a row's name on the left, its controls on the right). The dials
    // are the canvas's own description (`PORTAL.canvas.own.dials`: the shape's adjust values), the same rows as the Shapes window's panel;
    // a blob and a wave breathe through the motion engine (its follower `breathe`, time in a loop); the looks are `shwLook`'s, the window's
    // own list; glass is the one glass. Every change is one step of Undo.
    function shColour(q) { var f = q.f || {}; return f.fill && f.fill !== "none" ? f.fill : f.ln && f.ln !== "none" && f.ln !== "white" && !(f.hw > 0) ? f.ln : "brand"; }
    function shBreathes(q) { return !!(q && q.mo && q.mo.by && q.mo.by.d === "time" && (q.mo.f || []).some(function (x) { return x.p === "breathe"; })); }
    function shKey(k) { return /^(av\.adj[1-8]?|sh\.(look|hw|hs|glass|frost|clear|glow|br|again|kf|kftg|kfv|kffrom|kffm|kfgr|kfam))$/.test(k); }
    function shGet(q, k) {
      var f = q.f || {};
      if (k.indexOf("av.") === 0) { var a = k.slice(3), d = C.own.dials(q.p).filter(function (x) { return x.a === a; })[0]; return d ? (q.av && typeof q.av[a] === "number" ? Math.max(d.lo, Math.min(d.hi, q.av[a])) : d.d) : undefined; }
      if (k === "sh.look") return shwLookOf(f);
      if (k === "sh.hw") return f.hw || 0;
      if (k === "sh.glass") return shwGlass(f);
      if (k === "sh.frost") { var e = (f.fx || []).filter(function (x) { return x.t === "bgblur"; })[0]; return e ? e.b || 0 : 0; }
      if (k === "sh.clear") return f.fa || 0;
      if (k === "sh.glow") return (f.fx || []).some(function (x) { return x.t === "glow"; });
      if (k === "sh.br") return shBreathes(q);
      if (k === "sh.kf") return !!q.kf;
      if (k === "sh.kftg") return q.kf && q.kf.tg ? q.kf.tg : 0;
      if (k === "sh.kfv") return q.kf && typeof q.kf.v === "number" ? q.kf.v : P.blocks.FILL_V;
      if (k === "sh.kffm") return q.kf && q.kf.fm ? q.kf.fm : "fill";
      if (k === "sh.kfgr" || k === "sh.kfam") { var t9 = q.kf && q.kf[k.slice(5)]; return typeof t9 === "number" ? t9 : null; }
      return undefined;
    }
    function shSet(q, k, v, o) {
      edit(function () {
        var f = q.f = q.f || {}, c = shColour(q);
        if (k.indexOf("av.") === 0) { var a = k.slice(3), d = C.own.dials(q.p).filter(function (x) { return x.a === a; })[0]; if (d) { q.av = q.av || {}; q.av[a] = Math.round(Math.max(d.lo, Math.min(d.hi, +v || 0))); } }
        else if (k === "sh.again") q.av = C.own.next(q.p, q.av);
        else if (k === "sh.kf") { if (v) q.kf = q.kf || { v: P.blocks.FILL_V }; else delete q.kf; }
        else if (k === "sh.kftg" && q.kf) { var tg = +v; if (tg > 0 && isFinite(tg)) q.kf.tg = tg; else delete q.kf.tg; }
        else if (k === "sh.kfv" && q.kf) q.kf.v = Math.round(Math.max(0, Math.min(100, +v || 0)));
        else if (k === "sh.kffm" && q.kf) { if (P.blocks.FMS.indexOf(v) >= 0) q.kf.fm = v; else { delete q.kf.fm; delete q.kf.gr; delete q.kf.am; } if (v !== "col") { delete q.kf.gr; delete q.kf.am; } }      // what the figure moves (plan step Y9)
        else if ((k === "sh.kfgr" || k === "sh.kfam") && q.kf) { var a9 = k.slice(5), n9 = v == null || v === "" ? NaN : +v; if (isFinite(n9)) q.kf[a9] = n9; else delete q.kf[a9]; }      // a colour rule's threshold (none: the target's)
        else if (k === "sh.look") shwLook(f, v, c, q.p);
        else if (k === "sh.hw") { f.hw = Math.round(Math.max(1, Math.min(40, +v || 16))); }
        else if (k === "sh.hs") f.hs = ((f.hs || 0) + 1) % 100;
        else if (k === "sh.glass") shwGlassPut(f, !!v, c);
        else if (k === "sh.frost") { (f.fx || []).forEach(function (x) { if (x.t === "bgblur") x.b = Math.max(0, Math.min(24, +v || 0)); }); }
        else if (k === "sh.clear") f.fa = Math.max(0, Math.min(95, Math.round(+v || 0)));
        else if (k === "sh.glow") { f.fx = (f.fx || []).filter(function (x) { return x.t !== "glow"; }); if (v) f.fx.push({ t: "glow", b: 12, a: 60, c: c }); if (!f.fx.length) delete f.fx; }
        else if (k === "sh.br") {
          var MO = P.motion;
          if (v && MO) { var m = MO.clean({ by: { d: "time", how: "loop", s: 4 }, f: [{ p: "breathe" }] }, "shape"); if (m) q.mo = m; }
          else if (q.mo) { q.mo.f = (q.mo.f || []).filter(function (x) { return x.p !== "breathe"; }); if (!q.mo.f.length) delete q.mo; }
        }
        E.changed = true;
      }, { burst: /^(av\.|sh\.(hw|frost|clear|kfv|kftg|kfgr|kfam)$)/.test(k), quiet: !!(o && o.live) });
    }
    // a look drawn small on the shape chosen, for the right bar's Look row
    function shLookArt(v) { return function () { var q = objOf(E.sel[0]); if (!q) return null; var k = Math.min(1 / Math.max(q.w, 0.01), 1 / Math.max(q.h, 0.01)), w = Math.max(q.w * k, 0.02), h = Math.max(q.h * k, 0.02), t = { k: "shape", p: q.p, x: (1.2 - w) / 2, y: (1.2 - h) / 2, w: w, h: h, f: shwLook({}, v, shColour(q), q.p) }; ["av", "fp", "fq"].forEach(function (a) { if (q[a] != null) t[a] = q[a]; }); return shwDraw([C.obj(t, E.which)], 1.2, 1.2, 22); }; }
    // the cards: Dials (a shape by rule alone), then Look (every shape that is no line)
    // the figure a shape fills to, in words (its page's measure, as a block says it), and its figures chosen in the chart's own chooser
    function shFigSaid(q) { var F = null; try { F = q.kf.from ? C.blkFigs({ id: q.id, from: q.kf.from, kpi: q.kf.kpi }, null) : null; } catch (x) { F = null; } var fl = P.blocks.shapeFill(q.kf, F); return (F && F.m ? F.m + " · " : "") + fl.s + " · " + (fl.t ? T({ ok: "Green", warn: "Amber", bad: "Red" }[fl.t]) : Math.round(fl.k * 100) + "%"); }
    function shFigFrom(q) {
      if (!P.farNew || !q || !q.kf) return; var id = q.id;
      P.farNew(wgRoot(), function (k2, d) {
        var x = objOf(id); if (E.shut || !x || !x.kf || !d) return;
        edit(function () { x.kf.from = k2; x.kf.kpi = d; delete x.kf.v; E.changed = true; });
        choose([id]); say("It fills to that figure now; it stays live and follows its page's filters.");
      }, { from: q.kf.from || "", seed: q.kf.kpi || null, seedFrom: q.kf.from || "", ok: E.dash ? "Use these figures" : "", change: !!q.kf.kpi });
    }
    function shCards(q) {
      var out = [], own = C.own && C.own.has(q.p), is = function (fn) { return function () { var x = objOf(E.sel[0]); return !!x && fn(x); }; };
      if (own) {
        var rws = C.own.dials(q.p).map(function (d) {
          return d.seed ? { ctl: "button", key: "sh.again", label: d.n, id: "ed-o-again", icon: IC.shape, words: function () { return "Deal"; }, hint: T("Another one: a new form of its kind; the same number always gives the same form"), act: function () { shSet(objOf(E.sel[0]), "sh.again"); } }
            : { ctl: "slider", key: "av." + d.a, label: d.n, min: d.lo, max: d.hi, step: 1, dec: 0, id: "ed-o-dial-" + d.a };
        });
        if (C.own.breathes(q.p) && E.mode === "slide") rws.push({ ctl: "switch", key: "sh.br", label: "Breathes", words: "Breathes", id: "ed-o-br", hint: T("Its form moves softly, there and back, while the slide is read or presented") });
        if (rws.length) out.push({ id: "dials", title: "Dials", summary: function () { var x = objOf(E.sel[0]); return x ? shapeName(x.p) : ""; }, rows: rws });
      }
      // it fills to a figure (plan step SH7; the owner's observation 172, idea 5; observation 238: "Any dashboard's"): the figures chosen in
      // the chart's own chooser, as a living block's (every KPI of every dashboard and page, this one's first), live, its page's filters with
      // them; its share by the blocks' own rule (`PORTAL.blocks.shapeFill`)
      if ((E.mode === "slide" || E.dt) && P.blocks && P.blocks.shapeFig) out.push({ id: "shfig", title: "Fills to a figure", fold: !q.kf, summary: function () { var x = objOf(E.sel[0]); return x && x.kf ? shFigSaid(x) : T("Off"); }, rows: [
        { ctl: "switch", key: "sh.kf", label: "Fills to a figure", words: "Fills to a figure", id: "ed-o-kf", hint: T("It fills like a glass to its figure's share of the target, and moves when the data does") },
        { ctl: "button", key: "sh.kffrom", label: "Figures from", id: "ed-o-kffrom", icon: IC.chart || IC.shape, words: function () { var x = objOf(E.sel[0]); return x && x.kf && x.kf.from ? shFigSaid(x) : "Choose the figures"; }, when: is(function (x) { return !!x.kf; }), act: function () { shFigFrom(objOf(E.sel[0])); } },
        { ctl: "num", big: true, key: "sh.kftg", label: "Target", min: 0, max: 1e12, step: 1, dec: 2, id: "ed-o-kftg", when: is(function (x) { return !!(x.kf && x.kf.from); }) },
        { ctl: "slider", key: "sh.kfv", label: "Filled", unit: "%", min: 0, max: 100, step: 1, dec: 0, id: "ed-o-kfv", when: is(function (x) { return !!(x.kf && !x.kf.from); }) },
        // what the figure moves (plan step Y9; the owner's idea I: "colour, size or fill following a KPI: traffic lights, progress rings,
        // pictograms, arrows that turn"): one choice on the one figure; the thresholds its own, green from and amber from
        { ctl: "seg", key: "sh.kffm", label: "Follows by", id: "ed-o-kffm", short: { fill: "Fill\u2060" }, pics: { fill: "glass-water", col: "palette", size: "scaling", turn: "rotate-cw" }, when: is(function (x) { return !!x.kf && coreOn("shfollow"); }), opts: [["fill", "Fill", null, "It fills like a glass to its share of the target"], ["col", "Colour", null, "Green, amber or red by its thresholds: a traffic light"], ["size", "Size", null, "It grows to its share of the target, from its middle"], ["turn", "Turn", null, "It turns up or down with the change on the month before: an arrow that turns"]] },
        { ctl: "num", big: true, key: "sh.kfgr", label: "Green from", min: -1e12, max: 1e12, step: 1, dec: 2, none: true, place: "At the target", id: "ed-o-kfgr", when: is(function (x) { return !!(x.kf && x.kf.fm === "col") && coreOn("shfollow"); }) },
        { ctl: "num", big: true, key: "sh.kfam", label: "Amber from", min: -1e12, max: 1e12, step: 1, dec: 2, none: true, place: "90% of the target", id: "ed-o-kfam", hint: T("Green below amber: less is better"), when: is(function (x) { return !!(x.kf && x.kf.fm === "col") && coreOn("shfollow"); }) }] });
      out.push({ id: "shlook", title: "Look", fold: !own, summary: function () { var x = objOf(E.sel[0]), l = x ? shwLookOf(x.f) : "", nm = shwSet().looks.filter(function (o) { return o[0] === l; })[0]; return T(nm ? nm[1] : "Its own") + (x && shwGlass(x.f) ? " · " + T("Glass") : ""); }, rows: [
        { ctl: "seg", tiles: true, small: true, cols: 7, key: "sh.look", label: "Look", id: "ed-o-look", say: false, ground: smpGround, opts: shwSet().looks.map(function (o) { return [o[0], o[1], shLookArt(o[0]), o[1]]; }) },
        { ctl: "slider", key: "sh.hw", label: "Roughness", min: 1, max: 40, step: 1, dec: 0, id: "ed-o-hw", when: is(function (x) { return (x.f || {}).hw > 0; }) },
        { ctl: "button", key: "sh.hs", label: "Hand", id: "ed-o-hs", icon: IC.pencil, words: function () { return "Another hand"; }, when: is(function (x) { return (x.f || {}).hw > 0; }), act: function () { shSet(objOf(E.sel[0]), "sh.hs"); } },
        { ctl: "switch", key: "sh.glass", label: "Glass", words: "Glass", id: "ed-o-glass", hint: T("Frosted glass: it blurs what lies behind it") },
        { ctl: "slider", key: "sh.frost", label: "Frost", min: 0, max: 24, step: 1, dec: 0, id: "ed-o-frost", when: is(function (x) { return shwGlass(x.f); }) },
        { ctl: "slider", key: "sh.clear", label: "See-through", unit: "%", min: 0, max: 95, step: 5, dec: 0, id: "ed-o-clear", when: is(function (x) { return shwGlass(x.f); }) },
        { ctl: "switch", key: "sh.glow", label: "Glow", words: "Glow", id: "ed-o-glow", when: is(function (x) { return shwGlass(x.f); }) }] });
      return out;
    }
    // one thing of the gallery as the canvas keeps it, in a box of w by h inches at x, y
    function shwThing(key, st, x, y, w, h) {
      var own = /^own:/.test(key) ? key.slice(4) : "", p = own ? "free" : key, base = { k: "shape", p: p, x: x, y: y, w: w, h: h, f: shwF(p, st) };
      if (own) { var so = shOwnOf(own); if (!so) return null; base.fp = so.fp; if (so.fq) base.fq = so.fq; }
      if (p === "arrow") base.a2 = "tri";
      if (st.av && C.own && C.own.has(p)) base.av = Object.assign({}, st.av);      // a shape by rule with its dials as the panel has them (plan step SH6)
      if (st.t && !shwLine(p)) base.t = st.t;
      if (!base.t && C.own && C.own.seed) { var sd = C.own.seed(p, base.av && typeof base.av.adj1 === "number" ? base.av.adj1 : undefined); if (sd) base.t = sd; }      // a ready-made diagram: its parts numbered, a line a part (plan step SH11)
      if (C.own && C.own.grows && C.own.grows(p)) { base.f.fit = "grow"; base.f.wrap = "none"; }      // a label fits its words, on one line (plan step SH7)
      if (st.kf && !shwLine(p) && P.blocks && P.blocks.shapeFig) base.kf = { v: P.blocks.FILL_V };      // it fills to a figure (plan step SH7): placed at the sample share, its figures chosen on the right bar
      var bg = E.mode === "slide" && C.buttonGo ? C.buttonGo(p) : null; if (bg) base.on = bg;
      return C.obj(base, E.which);
    }
    // things drawn by the slide's own renderer on a piece of slide of w by h inches, `px` pixels to the inch; `ground`: a ground of the theme's own behind (glass: its deep colour)
    function shwDraw(list, w, h, px, ground) {
      var n = el("div", { class: "ed-shv", "aria-hidden": "true", style: "position:relative;width:" + r2(w * px) + "px;height:" + r2(h * px) + "px" });
      try { C.draw(n, list.filter(Boolean), { px: px, look: look(), palette: pal(), files: files(), ground: ground || "#FFFFFF", which: E.which }); } catch (e) {}
      return n;
    }
    function shwTile(key) {
      if (handTool(key)) { var ft = freeTools().filter(function (x) { return x[0] === key; })[0], sv = drawnArt(ft[2]); sv.setAttribute("class", "ed-shd"); return sv; }
      var own = /^own:/.test(key) ? key.slice(4) : "", z = shwOwn(own ? "free" : key, own), k = Math.min(1.1 / Math.max(z[0], 0.01), 0.74 / Math.max(z[1], 0.01)), w = Math.max(z[0] * k, 0.02), h = z[1] * k;
      return shwDraw([shwThing(key, { look: "solid", fx: "none", c: "" }, (1.2 - w) / 2, (0.8 - h) / 2, w, h)], 1.2, 0.8, 80);
    }
    // ---- finding a shape (plan step SH2; the owner's observation 172: idea 12 "Find a shape by describing it", "Recent and pinned": "one
    // row of the last 12 shapes, a pin on any shape keeps it there for good, kept for the user across presentations"). Recent and pinned
    // are kept in this browser under `portal.shapes-recent` (the workspace's document carries every key of the portal's own, Back up too),
    // so they are the user's in every presentation: { v: 1, recent: [keys, the newest first], pin: [keys] }
    // (no `var` here: this part stands after the screen has started, so only its functions are there when they are called)
    function shrKey() { return "portal.shapes-recent"; }
    function shwKeys() { var m = {}; (C.SHAPES || []).forEach(function (fam) { fam[1].forEach(function (x) { m[x[0]] = 1; }); }); m.freeform = 1; m.scribble = 1; if (skOn()) m.sketch = 1; return m; }
    function shwOk(k) { return typeof k === "string" && (/^own:/.test(k) ? !!shOwnOf(k.slice(4)) : !!shwKeys()[k]); }
    function shrGet() {
      var v = null; try { v = JSON.parse(localStorage.getItem(shrKey()) || "null"); } catch (e) { v = null; } v = v && typeof v === "object" && !Array.isArray(v) ? v : {};
      function list(a) { return (Array.isArray(a) ? a : []).filter(function (k, i, all) { return shwOk(k) && all.indexOf(k) === i; }).slice(0, 12); }
      return { v: 1, recent: list(v.recent), pin: list(v.pin) };
    }
    function shrPut(v) { try { localStorage.setItem(shrKey(), JSON.stringify({ v: 1, recent: v.recent.slice(0, 12), pin: v.pin.slice(0, 12) })); } catch (e) {} }
    // a shape placed (the window, the quick sixteen, a line or a form drawn by hand) is the newest of the recent ones
    function shrUsed(k) { if (!shwOk(k)) return; var v = shrGet(); v.recent = [k].concat(v.recent.filter(function (x) { return x !== k; })); shrPut(v); }
    function shrPin(k, on) { if (!shwOk(k)) return; var v = shrGet(); v.pin = v.pin.filter(function (x) { return x !== k; }); if (on) v.pin.push(k); shrPut(v); }
    // the row: the pinned first, then the newest, twelve in all
    function shrRow() { var v = shrGet(); return v.pin.concat(v.recent.filter(function (k) { return v.pin.indexOf(k) < 0; })).slice(0, 12); }
    // the shapes this design theme uses: the gallery's kinds that stand on its own pages (cover, main, closing) and on the slides of this
    // presentation that wear it, in the order they are met, twelve at most
    function shwTheme() {
      var keys = shwKeys(), out = [], doc = E.mode === "slide" ? (E.W || {}).doc || {} : E.doc || {};
      function add(objs) { (objs || []).forEach(function (q) { if (!q) return; if (q.k === "shape" && keys[q.p] && out.indexOf(q.p) < 0 && out.length < 12) out.push(q.p); if (Array.isArray(q.objs)) add(q.objs); }); }
      ["cover", "main", "closing"].forEach(function (k) { add((doc[k] || {}).objs); });
      if (E.mode === "slide" && typeof ctxNow === "function") {
        var c = null; try { c = ctxNow(); } catch (e) { c = null; }
        ((c && c.items) || []).forEach(function (it) {
          if (it.kind !== "slide" || !/^slide-/.test(it.key)) return; var id = it.key.slice(6), s = SL.get(id); if (!s || (s.theme || "") !== (E.wearKey || "")) return;
          add(it.key === E.key ? cv().objs : (SL.canvas(id) || {}).objs);
        });
      }
      return out;
    }
    // every shape of the gallery with its names in the three languages, for the shape reader (PORTAL.phrase.shape)
    function shwNames() {
      var L = P.shell && P.shell.lang && P.shell.lang.word ? P.shell.lang.word : function (s) { return s; }, out = [];
      function three(en) { return { en: en, fr: L(en, "fr"), es: L(en, "es") }; }
      shOwnAll().forEach(function (v) { out.push({ key: "own:" + v.id, n: { en: v.t, fr: v.t, es: v.t } }); });
      (C.SHAPES || []).forEach(function (fam) { fam[1].forEach(function (x) {
        var e = { key: x[0], n: three(x[1]) };
        // a shape by rule: its dials' words in the three languages, for the reader (plan step SH6)
        if (C.own && C.own.has(x[0])) e.dials = C.own.dials(x[0]).filter(function (d) { return d.w; }).map(function (d) { var w = []; d.w.forEach(function (y) { var en = Array.isArray(y) ? y[0] : y, v = Array.isArray(y) ? y[1] : null; [en, L(en, "fr"), L(en, "es")].forEach(function (t) { w.push(v == null ? t : [t, v]); }); }); return { a: d.a, lo: d.lo, hi: d.hi, q: d.q, fig: d.fig, w: w }; });
        out.push(e); }); if (fam[1].some(function (x) { return C.LINES.indexOf(x[0]) >= 0; })) freeTools().forEach(function (x) { out.push({ key: x[0], n: three(x[1]) }); }); });
      return out;
    }
    function shapesWin() {
      if (!P.chooser) { shapeGal(E.bar || { x: 8, y: 8 }, {}, true); return; }
      menuShut(); if (E.tool) toolSet("");
      var st = { key: "", name: "", fam: "", t: "", look: "solid", fx: "none", size: 1, n: 1, c: "", ins: null, av: null }, win = null, names = {};
      var groups = [], own = shOwnAll(), fams = {};
      (C.SHAPES || []).forEach(function (fam) { fam[1].forEach(function (x) { fams[x[0]] = [T(x[1]), T(fam[0])]; }); if (fam[1].some(function (x) { return C.LINES.indexOf(x[0]) >= 0; })) freeTools().forEach(function (x) { fams[x[0]] = [T(x[1]), T(fam[0])]; }); });
      own.forEach(function (v) { fams["own:" + v.id] = [v.t, T("Your shapes")]; });
      // the two rows at the top (plan step SH2): recent and pinned, then the shapes this design theme uses; each put away while empty
      function fromKeys(list, gid) { return list.filter(function (k) { return fams[k]; }).map(function (k) { names[k] = fams[k]; return { key: k, name: fams[k][0], own: /^own:/.test(k), find: /^own:/.test(k) ? "" : k, attrs: { "data-sh": k, "data-in": gid }, draw: function () { return shwTile(k); } }; }); }
      groups.push({ id: "ed-shw-rec", title: T("Recent and pinned"), size: "tile", sig: function () { return "rec" + shrRow().join(","); }, items: function () { return fromKeys(shrRow(), "rec"); } });
      var thm = shwTheme();
      groups.push({ id: "ed-shw-thm", title: T("This design theme's shapes"), size: "tile", sig: function () { return "thm" + thm.join(","); }, items: function () { return fromKeys(thm, "thm"); } });
      if (own.length) groups.push({ id: "ed-shw-own", title: T("Your shapes"), size: "tile", sig: function () { return "own" + own.length; },
        items: function () { return own.map(function (v) { names["own:" + v.id] = [v.t, T("Your shapes")]; return { key: "own:" + v.id, name: v.t, own: true, attrs: { "data-sh": "own" }, draw: function () { return shwTile("own:" + v.id); } }; }); } });
      (C.SHAPES || []).forEach(function (fam, i) {
        var list = fam[1].map(function (x) { return [x[0], x[1]]; }); if (fam[1].some(function (x) { return C.LINES.indexOf(x[0]) >= 0; })) freeTools().forEach(function (x) { list.push([x[0], x[1]]); });
        groups.push({ id: "ed-shw-f" + i, title: T(fam[0]), size: "tile", sig: function () { return "f" + i; },
          items: function () { return list.map(function (x) { names[x[0]] = [T(x[1]), T(fam[0])]; return { key: x[0], name: T(x[1]), find: x[0], attrs: { "data-sh": x[0] }, draw: function () { return shwTile(x[0]); } }; }); } });
      });
      // the panel's drawing: the shapes as they would be placed, small, on a piece of slide; the words dragged in it are the shape's insets
      function prevBox() {
        var key = st.key, own = /^own:/.test(key) ? key.slice(4) : "", z = shwOwn(own ? "free" : key, own), n = shwLine(key) ? 1 : st.n, w = z[0] * st.size, h = Math.max(z[1] * st.size, 0.02), total = n * w + (n - 1) * shwSet().gap;
        var PW = 4.4, PH = 2.2, k = Math.min(1, (PW - 0.5) / total, (PH - 0.5) / Math.max(h, 0.05));
        return { n: n, w: w * k, h: Math.max(h * k, shwLine(key) ? 0 : 0.02), gap: shwSet().gap * k, k: k, PW: PW, PH: PH, x0: (PW - (n * w * k + (n - 1) * shwSet().gap * k)) / 2, y0: (PH - h * k) / 2 };
      }
      function preview(width) {
        var B = prevBox(), px = (width || 260) / B.PW, list = [], i, host = el("div", { class: "ed-shp" + (st.t ? " ed-shpw" : "") });
        var s2 = Object.assign({}, st); if (st.ins) s2.ins = st.ins.map(function (v) { return v * B.k; });
        for (i = 0; i < B.n; i++) list.push(shwThing(st.key, s2, B.x0 + i * (B.w + B.gap), B.y0, B.w, B.h));
        var fill = function () { host.textContent = ""; var s3 = Object.assign({}, st); if (st.ins) s3.ins = st.ins.map(function (v) { return v * B.k; }); list = []; for (var j = 0; j < B.n; j++) list.push(shwThing(st.key, s3, B.x0 + j * (B.w + B.gap), B.y0, B.w, B.h)); host.appendChild(shwDraw(list, B.PW, B.PH, px, st.fx === "glass" ? C.ink("deep", pal()) || C.ink("dark", pal()) : "")); };
        fill();
        // the words dragged: where they stand in the shape is its four insets (the side they move away from grows), as the right bar's Text options keep them
        var hold = null;
        host.addEventListener("pointerdown", function (e) { if (!st.t) return; hold = { x: e.clientX, y: e.clientY, ins: (st.ins || [0.1, 0.05, 0.1, 0.05]).slice() }; try { host.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); });
        host.addEventListener("pointermove", function (e) {
          if (!hold) return; var z = shwOwn(/^own:/.test(st.key) ? "free" : st.key, /^own:/.test(st.key) ? st.key.slice(4) : ""), dx = (e.clientX - hold.x) / px / B.k, dy = (e.clientY - hold.y) / px / B.k, I = hold.ins, cx = (I[0] - I[2]) / 2 + dx, cy = (I[1] - I[3]) / 2 + dy;
          var tb = C.wordsBox({ k: "shape", p: st.key, w: z[0] * st.size, h: z[1] * st.size }) || [0, 0, 1, 1];
          st.ins = C.wordsIns(cx, cy, (tb[2] - tb[0]) * z[0] * st.size, (tb[3] - tb[1]) * z[1] * st.size); fill();      // the canvas's one rule of words moved by hand
        });
        ["pointerup", "pointercancel"].forEach(function (nm) { host.addEventListener(nm, function () { hold = null; }); });
        return host;
      }
      function lookArt(v) { return function () { var z = shwOwn(/^own:/.test(st.key) ? "free" : st.key, /^own:/.test(st.key) ? st.key.slice(4) : ""), k = Math.min(1 / z[0], 1 / Math.max(z[1], 0.01)), w = z[0] * k, h = Math.max(z[1] * k, 0.02); return shwDraw([shwThing(st.key, { look: v, fx: "none", c: st.c }, (1.2 - w) / 2, (1.2 - h) / 2, w, h)], 1.2, 1.2, 30); }; }
      function side() {
        if (!st.key) return null;
        var line = shwLine(st.key), hand = handTool(st.key), rows = [];
        // a shape by rule: its own dials as rows, and "Another one" (plan step SH6; the canvas's one description of them)
        if (C.own && C.own.has(st.key)) C.own.dials(st.key).forEach(function (d) {
          if (d.seed) rows.push({ ctl: "button", id: "ed-shw-again", label: T(d.n), words: T("Another one"), act: function () { st.av = C.own.next(st.key, st.av || {}); } });
          else rows.push({ ctl: "slider", id: "ed-shw-d-" + d.a, label: T(d.n), min: d.lo, max: d.hi, step: 1, get: function () { return st.av && typeof st.av[d.a] === "number" ? st.av[d.a] : d.d; }, set: function (v) { st.av = st.av || {}; st.av[d.a] = Math.round(v); } });
        });
        if (!line) rows.push({ ctl: "text", id: "ed-shw-t", label: T("Words on the shape"), place: T("Words on the shape"), max: 60, get: function () { return st.t; }, set: function (v) { st.t = String(v || "").replace(/[\u0000-\u001f<>]+/g, " ").slice(0, 60); if (!st.t) st.ins = null; } });
        // it fills to a figure (plan step SH7; the owner's observation 172, idea 5; the review's note: "the figure" as one more row before placing)
        if (!line && P.blocks && P.blocks.shapeFig) rows.push({ ctl: "seg", id: "ed-shw-kf", label: T("Fills to a figure"), opts: [[0, T("Off")], [1, T("On")]], get: function () { return st.kf ? 1 : 0; }, set: function (v) { st.kf = +v ? 1 : 0; } });
        if (!line) rows.push({ ctl: "seg", tiles: true, id: "ed-shw-look", label: T("Look"), opts: shwSet().looks.map(function (o) { return [o[0], T(o[1]), lookArt(o[0])]; }), get: function () { return st.look; }, set: function (v) { st.look = v; } });
        if (!line) rows.push({ ctl: "seg", id: "ed-shw-fx", label: T("Effect"), opts: shwSet().fx.map(function (o) { return [o[0], T(o[1])]; }), get: function () { return st.fx; }, set: function (v) { st.fx = v; } });
        if (!line) rows.push({ ctl: "seg", id: "ed-shw-size", label: T("Size"), opts: shwSet().sizes.map(function (o) { return [o[0], T(o[1])]; }), get: function () { return st.size; }, set: function (v) { st.size = v; st.ins = null; } });
        if (!line) rows.push({ ctl: "seg", id: "ed-shw-n", label: T("How many"), opts: [[1, "1"], [2, "2"], [3, "3"], [4, "4"]], get: function () { return st.n; }, set: function (v) { st.n = v; } });
        if (!hand) rows.push({ ctl: "colour", id: "ed-shw-c", label: T("Colour"), def: function () { return { hex: C.ink("brand", pal()), words: "Theme colour" }; },
          show: function () { return { hex: /^#/.test(st.c) ? st.c : "" }; }, get: function () { return st.c; }, set: function (v) { v = String(v || "").toUpperCase(); st.c = /^#[0-9A-F]{6}$/.test(v) && v !== C.ink("brand", pal()).toUpperCase() ? v : ""; } });
        // a pin keeps the shape in the row "Recent and pinned" for good (plan step SH2); a second press lets it go
        rows.push({ ctl: "button", id: "ed-shw-pin", label: T("Pin"), words: shrGet().pin.indexOf(st.key) >= 0 ? T("Pinned: press to let go") : T("Pin this shape"), pressed: function () { return shrGet().pin.indexOf(st.key) >= 0; },
          act: function () { var on = shrGet().pin.indexOf(st.key) < 0; shrPin(st.key, on); if (win) win.paint(); say(on ? "Pinned: it stays in Recent and pinned." : "No longer pinned."); } });
        // drawn on the slide by hand, at any size and place, as the gallery always let a shape be drawn: the tool in hand, the window shut
        if (!line) rows.push({ ctl: "button", wide: true, id: "ed-shw-draw", words: T("Draw it on the slide"), act: function () { var k = st.key; if (win) win.close(); if (/^own:/.test(k)) { shrUsed(k); arm("shape", { p: "free", own: k.slice(4) }, "Draw the shape on the slide, or click for its own size."); } else shapePick(k); } });
        return { title: st.name, own: /^own:/.test(st.key), line: hand ? T(st.key === "sketch" ? "Draw roughly: columns, bars, a wave, a circle, a box, a grid. Fixed rules read each drawing; Make it real turns it into a shape, a table or a chart filled with figures." : st.key === "freeform" ? "Click point by point; drag at a click for a curve. Double click or Enter ends; a click on the first point closes it." : "Draw by hand on the slide; let go to keep it.")
          : line ? T("Draw the line; an end on a thing's dot stays joined to it.") : st.t ? T("Drag the words in the drawing to where they belong on this shape.") : st.fam + T(": connectors join it, Change shape turns it into any other."),
          draw: hand ? function () { var v = shwTile(st.key), b = el("div", { class: "ed-shp ed-shph" }, [v]); return b; } : preview, rows: rows };
      }
      win = P.chooser.open({ id: "ed-shw", title: T("Shapes"), lede: T("Pick a shape, try its options, then place it. A double click places it at once."), stateId: "ed-shw-state", wide: true,
        full: { id: "ed-shw-full" }, marks: T("Families of shapes"), sideLabel: T("The shape chosen"), sideNone: T("Choose a shape to see it here, with its options."),
        say: { id: "ed-shw-say", label: T("Say it in a few words"), placeholder: T("For example: a star with five points"), go: { id: "ed-shw-saygo", words: T("Place it") }, none: T("No shape has that name. Say it another way."),
          // the words read by the shape reader (plan step SH2): the shape it reads is chosen and drawn in the panel before anything is
          // placed, the cards as good as it kept, the words it does not understand said, never guessed
          read: function (words) {
            if (!String(words || "").trim()) return { text: "" };
            var r = P.phrase && P.phrase.shape ? P.phrase.shape(words, { shapes: shwNames() }) : null;
            if (!r || !r.ok) return { keys: [], text: r && r.not.length ? colon(T("Not understood"), r.not.join(", ")) : "" };
            if (r.key !== st.key || r.av) { st.av = r.av || null; } if (r.key !== st.key) { st.ins = null; st.key = r.key; var nm = fams[r.key] || [r.key, ""]; st.name = nm[0]; st.fam = nm[1]; names[r.key] = nm; }
            return { keys: r.keys, chose: true, text: colon(T("Read as"), st.name) + (r.not.length ? " · " + colon(T("Not understood"), r.not.join(", ")) : "") };
          } },
        go: { id: "ed-shw-make", words: T("Place the shape") }, groups: groups,
        chosen: function () { return st.key; },
        pick: function (g, k) { if (k !== st.key) { st.ins = null; st.av = null; } st.key = k; var nm = names[k] || [k, ""]; st.name = nm[0]; st.fam = nm[1]; },
        state: function () { return st.key ? { text: (st.n > 1 && !shwLine(st.key) ? st.n + " × " : "") + st.name + (st.fam ? " · " + st.fam : ""), ok: true } : { text: T("Pick a shape: its options come at the right."), ok: false }; },
        side: side, make: function () { shwPlace(st); } });
    }
    // the first place free of everything on the slide, shapes too (a shape placed after another from the window stands beside it, never
    // on it); with no such place, where a new shape has always stood (`freeAt`)
    function shwFree(w, h) {
      var S = C.size(look()), all = (E.drawn || []).filter(function (q) { return q.k !== "main" && !q.hide; }), m, x, y, hit = function (x, y) { return all.some(function (q) { return meets(q, x - 0.1, y - 0.1, w + 0.2, h + 0.2); }); };
      for (m = 0.4; m >= 0.1; m -= 0.3) for (y = m; y + h <= S.h - m + 1e-6; y = r2(y + 0.1)) for (x = m; x + w <= S.w - m + 1e-6; x = r2(x + 0.1)) if (!hit(x, y)) return { x: r2(x), y: r2(y) };
      return freeAt("shape", w, h);
    }
    // the shape of the window placed: a line or a form drawn by hand takes its tool, as its gallery did; any other stands in the first free
    // place at its size, as many as were asked in a row, evenly spaced, chosen: one step of Undo
    function shwPlace(st) {
      var key = st.key; if (!key) return;
      if (shwLine(key)) { shapePick(key); return; }
      if (E.dash) {                                                  // on a dashboard each is a tile in the grid (plan step OL-3): the same shape, made by the same rule
        var zo = /^own:/.test(key) ? key.slice(4) : "", zd = shwOwn(zo ? "free" : key, zo), done = 0;
        for (var di = 0; di < st.n; di++) if (dashThing(shwThing(key, st, 0, 0, r2(zd[0] * st.size), r2(zd[1] * st.size)))) done++;
        if (done) shrUsed(key); return;
      }
      var own = /^own:/.test(key) ? key.slice(4) : "", objs = cv().objs, z = shwOwn(own ? "free" : key, own), w = r2(z[0] * st.size), h = r2(z[1] * st.size), n = st.n, room = objMax() - objs.filter(function (x) { return !x.sp; }).length;
      if (room < 1) { say("A page holds up to 80 things."); return; }
      n = Math.min(n, room);
      var total = n * w + (n - 1) * shwSet().gap, at = shwFree(total, h), made = [], i, q;
      for (i = 0; i < n; i++) { q = shwThing(key, st, r2(at.x + i * (w + shwSet().gap)), at.y, w, h); if (q) { inSlide(q); made.push(q); } }
      if (!made.length) return;
      shrUsed(key);
      edit(function () { made.forEach(function (x) { objs.push(x); }); E.sel = made.map(function (x) { return x.id; }); E.changed = true; });
      made.forEach(function (x) { if (x.t && C.own && C.own.grows && C.own.grows(x.p)) grow(x); });      // a label placed with its words fits them at once (plan step SH7)
      focusSel(); say(made.length > 1 ? "The shapes are placed, in a row: every one is changed in the panel." : "The shape is placed: its fill, line, effects and words are in the panel.");
    }
    // ---- a diagram grown from a shape (plan step SH5; the owner's observation 172, idea 10: "Grow a diagram from a shape ... I should be
    // able to change the box to square, rectangle, or circle, change the arrow heads, arrow end, start, everything. Keep it flexible like
    // that"; "Next free place"; observation 216: "On every chosen shape", "Half the shape's size"). Whenever one shape of the slide's own is
    // chosen, a small plus sits on each of its free sides, quiet until pointed at; pressed, the next shape stands there, its form and look
    // the same, joined by an ordinary connector from the side's own site to the new shape's facing one (the joining rule lays it), and is
    // chosen: one step of Undo. Where it stands and which sides are free is the canvas's rule (PORTAL.canvas.grow); what grows is
    // ordinary shapes and lines, so the right bar changes them as any other.
    function growCan(q) {
      return E.mode === "slide" && !!q && q.k === "shape" && !isLine(q) && !q.sp && !q.rot && q.of !== "theme" && !q.hide && E.sel.length === 1 && E.sel[0] === q.id
        && !(E.typing && E.typing.id === q.id) && E.crop !== q.id && !ptsOn(q) && !E.tool;
    }
    // the ends of lines joined to a shape, as the rule reads them
    function growJoins(q) { var out = []; (cv().objs || []).forEach(function (l) { if (!isLine(l)) return; ["j1", "j2"].forEach(function (e) { var j = l[e]; if (j && j.id === q.id) out.push(j.s != null ? { s: j.s } : { d: j.d }); }); }); return out; }
    function growSides(q) { return growCan(q) ? C.grow({ op: "sides", sites: C.sites(q), joins: growJoins(q) }) : []; }
    // the pluses on the frame of the one shape chosen (laid with its adjust handles)
    function growLay(f, q) {
      var ss = growSides(q).filter(function (s) { return s.free; }), old = f.querySelectorAll(".ed-gplus"), z = E.ppi, b = frameBox(q), gap = 16;
      Array.prototype.forEach.call(old, function (x) { if (!ss.some(function (s) { return s.side === x.getAttribute("data-side"); })) x.remove(); });
      ss.forEach(function (s) {
        var n = f.querySelector('.ed-gplus[data-side="' + s.side + '"]');
        if (!n) { n = el("button", { type: "button", class: "ed-gplus", id: "ed-grow-" + s.side, "data-side": s.side, title: T("Grow the diagram this way"), "aria-label": T("Grow the diagram this way") }, [icon(["M12 5v14", "M5 12h14"])]);
          n.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); growFrom(q.id, s.side); }); f.appendChild(n); }
        var mx = (q.x + q.w / 2) * z - b.left, my = (q.y + q.h / 2) * z - b.top;
        n.style.left = (s.side === "l" ? q.x * z - b.left - gap : s.side === "r" ? (q.x + q.w) * z - b.left + gap : s.side === "t" ? mx + 30 : mx) + "px";      // the top's beside the turning handle, which stands over the middle
        n.style.top = (s.side === "t" ? q.y * z - b.top - gap : s.side === "b" ? (q.y + q.h) * z - b.top + gap : my) + "px";
      });
    }
    // the line a growth is joined by: the look of a line already joined to the shape it grows from, else an elbow connector with an arrowhead
    function growLine(q) {
      var was = (cv().objs || []).filter(function (l) { return isLine(l) && ((l.j1 && l.j1.id === q.id) || (l.j2 && l.j2.id === q.id)); })[0];
      if (!was) return { p: "elbow", f: newF("elbow"), a2: "tri" };
      var o = { p: was.p, f: JSON.parse(JSON.stringify(was.f || newF(was.p))) }; ["a1", "a2", "z1", "z2"].forEach(function (k) { if (was[k] != null) o[k] = was[k]; }); return o;
    }
    function growFrom(id, side) {
      var q = objOf(id), objs = cv().objs; if (!growCan(q)) return;
      // a shape on a dashboard is a tile of its own (observation 323): its plus copies the tile beside it, joined (observation 343), by the
      // dashboard's own rule; the slide's grows inside the slide
      if (E.dt) { dtEnd(); var got = ""; try { got = O_DASH.api.grow ? O_DASH.api.grow(side) : ""; } catch (e) { got = ""; } dFresh(); if (got) dashSay(true); else dashSay(false, "This dashboard cannot take another tile here."); return; }
      if (objs.filter(function (x) { return !x.sp; }).length + 2 > objMax()) { say("A page holds up to 80 things."); return; }
      var S = C.size(look()), others = (E.drawn || []).filter(function (x) { return x.k !== "main" && !x.hide && !isLine(x); }).map(boxQ);
      var at = C.grow({ op: "place", box: { x: q.x, y: q.y, w: q.w, h: q.h }, side: side, others: others, page: { w: S.w, h: S.h }, margin: 0.05 });
      if (!at) { say("No free place on that side of the slide: nothing is placed."); return; }
      var base = { k: "shape", p: q.p, x: at.x, y: at.y, w: q.w, h: q.h }; ["av", "fp", "fq", "fh", "fv"].forEach(function (k) { if (q[k] != null) base[k] = JSON.parse(JSON.stringify(q[k])); });
      if (q.f) { base.f = JSON.parse(JSON.stringify(q.f)); delete base.f.ins; }      // the look copied; its words are not
      var nq = C.obj(base, E.which); if (!nq) return;
      var back = { t: "b", b: "t", l: "r", r: "l" }[side], D = { t: 0, l: 1, b: 2, r: 3 }, s1 = C.grow({ op: "site", sites: C.sites(q), side: side }), s2 = C.grow({ op: "site", sites: C.sites(nq), side: back });
      var lk = growLine(q), lb = Object.assign({ k: "shape", x: Math.min(q.x, nq.x), y: Math.min(q.y, nq.y), w: 0.1, h: 0.1 }, lk);
      lb.j1 = s1 >= 0 ? { id: q.id, s: s1 } : { id: q.id, d: D[side] }; lb.j2 = s2 >= 0 ? { id: nq.id, s: s2 } : { id: nq.id, d: D[back] };
      var ln = C.obj(lb, E.which); if (!ln) return; ln.j1 = lb.j1; ln.j2 = lb.j2;
      edit(function () { objs.push(nq); objs.push(ln); E.sel = [nq.id]; E.changed = true; });
      focusSel(); say(at.k > 1 || at.j ? "That place was taken: the shape stands in the next free place, its connector bends round." : "The next shape is placed and joined: its pluses grow the diagram further.");
    }
    // several shapes and lines chosen together (a grown diagram, chosen with Shift): one card, "Shapes and lines", whose Form turns every
    // chosen shape into another and whose Start, End and Width set every chosen line's heads and stroke; the rows are the panel's own
    // (a line's a1, a2, the border's width), each one step of Undo for all of them
    function manySecs(list) {
      var sh = list.filter(function (x) { return x.k === "shape" && !isLine(x) && !x.sp; }), ln = list.filter(function (x) { return isLine(x) && !x.sp; }), rws = [];
      if (E.mode !== "slide" || (!sh.length && !ln.length)) return [];
      if (sh.length) rws.push({ ctl: "button", key: "mform", label: "Form", id: "ed-o-mform", icon: IC.shape, words: function () { var ps = sh.map(function (x) { return x.p; }); return ps.every(function (p) { return p === ps[0]; }) ? shapeName(ps[0]) : T("Several forms"); }, act: function (ctx, b) { formGal(b); } });
      if (ln.length) ["a1", "a2"].forEach(function (k) { var r0 = row(k, ln[0]); rws.push(Object.assign({}, r0, { key: "m" + k, id: "ed-o-m" + k, mark: false })); });
      if (ln.length) rws.push({ ctl: "num", key: "mlw", label: "Width", unit: "pt", min: 0.25, max: 12, step: 0.25, dec: 2, id: "ed-o-mlw" });
      return [{ id: "many", title: sh.length && ln.length ? "Shapes and lines" : sh.length ? "Shapes" : "Lines", rows: rws }];
    }
    // what makes the card change: shapes, lines or both among the things chosen
    function manySig(list) { return ":" + (list.some(function (x) { return x.k === "shape" && !isLine(x); }) ? "s" : "") + (list.some(isLine) ? "l" : "") + (wnPair(list) ? "w" : ""); }
    function manyGet(list, k) {
      var ln = list.filter(function (x) { return isLine(x) && !x.sp; }), vs = ln.map(function (x) { return k === "mlw" ? +((x.f || {}).lw || 1) : x[k.slice(1)] || "none"; });
      return vs.length && vs.every(function (v) { return v === vs[0]; }) ? vs[0] : undefined;
    }
    function manySet(list, k, v, o) {
      var ln = list.filter(function (x) { return isLine(x) && !x.sp; }); if (!ln.length) return;
      edit(function () { ln.forEach(function (x) { if (k === "mlw") { x.f = x.f || {}; x.f.lw = Math.max(0.25, Math.min(12, +v || 1)); } else { var a = k.slice(1); if (v && v !== "none") x[a] = v; else delete x[a]; } }); E.changed = true; }, { burst: k === "mlw", quiet: !!(o && o.live) });
    }
