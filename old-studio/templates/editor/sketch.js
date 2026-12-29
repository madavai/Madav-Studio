    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: handTool, skArm, skDrop, skMake, skMove, skOn, skPress, skUp
    uses head.js: BLK, C, colon, copy, coreOn, cv, E, edit, NS, O_DASH, P, r2, T
    uses screen.js: say, sayOwn
    uses dash.js: dashPlace, dashSay
    uses insert.js: dashAdd1, ffGhost, freeMake, newF, ptsEnd, seedThing, toolSet
    uses drawing.js: chEng, chPages, objMax
    uses gestures.js: focusSel, inSlide
    uses tables.js: tbBlank
    uses blocks.js: blkAdd, blkCan, blkSeed
    uses dashpanel.js: dFresh
    uses dashtable.js: dtDel, dtEnd
    */
    // ---- sketch to slide (plan step F17; the owner's observation 163, second round: "Sketch to slide" (rough finger drawings become
    // real, filled blocks and charts; a limited set of simple shapes)). A tool beside Freeform and Scribble: strokes drawn with a finger
    // or the pointer stay on the slide as they are drawn; the line at the top says what they read as, by the fixed rules of
    // PORTAL.sketch (templates/sketch.js: no model reads anything); "Make it real" (or Enter) makes each drawing what it reads as, where
    // it was drawn: a shape, a table, a text, or a chart filled by rule from the figures at hand (none at hand: its living block with the
    // sample's figures). What is not read stays as the scribble it is, never lost. One step of Undo. On a dashboard, as a form drawn by
    // hand there (plan step OL-3b): a tile opens as the place to draw in, and the first reading takes the tile's place.
    function skOn() { return coreOn("sketch") && !!P.sketch; }
    function handTool(p) { return p === "freeform" || p === "scribble" || p === "sketch"; }
    function skStrokes() { var st = E.sk; return st ? st.strokes.concat(st.cur ? [st.cur] : []) : []; }
    function skGhost() {
      var gh = E.over ? E.over.querySelector(".ed-skg") : null, S = skStrokes(); if (!S.length) { if (gh) gh.remove(); return; }
      if (!gh) { gh = document.createElementNS(NS, "svg"); gh.setAttribute("class", "ed-skg"); gh.setAttribute("aria-hidden", "true"); gh.appendChild(document.createElementNS(NS, "path")); E.over.appendChild(gh); }
      var z = E.ppi, d = ""; S.forEach(function (s) { s.forEach(function (p, i) { d += (i ? " L" : " M") + (p[0] * z).toFixed(1) + " " + (p[1] * z).toFixed(1); }); });
      gh.firstChild.setAttribute("d", d.trim());
    }
    function skDrop() { if (!E.sk) return; E.sk = null; skGhost(); }
    function skArm() {
      E.ffd = null; ffGhost(null); if (E.pts) ptsEnd(); toolSet("shape"); E.preset = "sketch"; E.toolO = { p: "sketch" }; E.sk = { strokes: [], cur: null };
      say(E.dt ? "Sketch inside the tile: columns, bars, a wave, a circle, a box. Then Make it real." : "Sketch on the slide: columns, bars, a wave, a circle, a box, a grid. Then Make it real.", { ms: 600000 });
    }
    function skPress(at) { if (!E.sk) E.sk = { strokes: [], cur: null }; E.sk.cur = [[at.x, at.y]]; skGhost(); }
    function skMove(at) { var c = E.sk && E.sk.cur; if (!c) return; var l = c[c.length - 1]; if (Math.hypot(at.x - l[0], at.y - l[1]) * E.ppi >= 2 && c.length < 4000) { c.push([at.x, at.y]); skGhost(); } }
    function skUp() {
      var st = E.sk; if (!st) return; var c = st.cur; st.cur = null;
      if (c && c.length > 1 && st.strokes.length < 60) st.strokes.push(c);
      skGhost(); skSaid();
    }
    function skNames(R) { return R.things.map(function (t) { return T(P.sketch.NAMES[t.as]); }).join(", "); }
    function skSaid() {
      var st = E.sk; if (!st || !st.strokes.length) return; var R = P.sketch.read(st.strokes);
      var words = R.things.length ? colon(T("Reads as"), skNames(R)) + (R.left.length ? " · " + T("the rest stays as drawn") : "") : T("Not read yet: draw on, or keep it as drawn.");
      say(words, { ms: 600000, act: { id: "ed-sk-go", words: "Make it real", fn: skMake } });
    }
    // the figures at hand: the pages of the engine with a measure (on a dashboard its own first), as each describes them; a chart is
    // filled from the first of them that has what it asks (`skFill`)
    function skFigs() {
      var pages = chPages().map(function (p) { return p[0]; }), own = "", out = [];
      if (E.dash) { try { own = String(O_DASH.api.key || ""); } catch (x) { own = ""; } if (own) pages = [own].concat(pages.filter(function (k) { return k !== own; })); }
      for (var i = 0; i < pages.length && i < 12; i++) {
        var e = chEng(pages[i]), A = null; if (!e || !e.about || !e.figs) continue;
        try { A = e.about({}, true); } catch (x) { A = null; }
        if (A && (A.measures || []).length) out.push({ from: pages[i], about: A });
      }
      return out;
    }
    function skFill(as, F) { for (var i = 0; i < (F || []).length; i++) { var d = P.sketch.fill(as, F[i].about); if (d) return { from: F[i].from, kpi: d }; } return null; }
    // one reading as a thing of the page, where it was drawn (a chart no smaller than it can be read)
    function skThing(t, F) {
      var b = t.box, SK = P.sketch, base = null;
      if (SK.CHARTS.indexOf(t.as) >= 0) {
        var w = r2(Math.max(2.4, b.w)), h = r2(Math.max(1.6, b.h)), x = r2(b.x - (w - b.w) / 2), y = r2(b.y - (h - b.h) / 2), d = skFill(t.as, F);
        if (d) base = { k: "chart", x: x, y: y, w: w, h: h, from: d.from, kpi: d.kpi };
        else if (BLK && blkCan()) {
          var bk = SK.BLOCK[t.as], seed = blkSeed(bk); base = { k: "blk", bk: bk, x: x, y: y, w: w, h: h };
          if (seed) { base.from = seed.from; base.kpi = seed.kpi; var f0 = null; try { f0 = C.blkFigs(base, null); } catch (e) { f0 = null; } if (f0) base.fg = f0; }
          var m0 = BLK.mo(bk); if (m0) base.mo = m0;
        }
      }
      else if (t.as === "table") { var rows = []; while (rows.length < t.rows) rows.push(tbBlank(t.cols)); base = { k: "table", x: b.x, y: b.y, w: r2(Math.max(b.w, t.cols * 0.7)), h: r2(Math.max(b.h, t.rows * 0.3)), rows: rows, head: 1 }; }
      else if (t.as === "text") { base = seedThing("text"); base.x = b.x; base.y = b.y; base.w = r2(Math.max(1.2, b.w)); base.h = r2(Math.max(0.4, b.h)); }
      else {
        var p = { rect: "rect", oval: "ellipse", triangle: "triangle", diamond: "diamond", arrow: "arrow", straight: "line" }[t.as]; if (!p) return null;
        base = { k: "shape", p: p, x: b.x, y: b.y, w: b.w, h: b.h, f: newF(p) };
        if (p === "arrow") base.a2 = "tri"; if (t.fh) base.fh = 1; if (t.fv) base.fv = 1;
        if (p !== "line" && p !== "arrow") { base.w = r2(Math.max(0.3, b.w)); base.h = r2(Math.max(0.3, b.h)); }
      }
      return base ? C.obj(base, E.dt ? "slide" : E.which) : null;
    }
    // a stroke kept as drawn: the free line a scribble makes (round step R15)
    function skFree(s) {
      var run = s && s.length > 2 ? C.smooth({ pts: s, reach: 10 / E.ppi }) : null, w = run ? C.points({ op: "write", runs: [run], box: { x: 0, y: 0, w: 0, h: 0 }, least: 0.05 }) : null; if (!w) return null;
      return C.obj({ k: "shape", p: "free", x: w.x, y: w.y, w: w.w, h: w.h, fp: w.fp, fq: w.fq, f: newF("line") }, E.dt ? "slide" : E.which);
    }
    function skMake() {
      var st = E.sk; if (!st || !skOn()) return; var S = st.strokes.slice();
      if (!S.length) { say("Draw first: columns, bars, a wave, a circle, a box."); return; }
      var R = P.sketch.read(S), F = skFigs();
      if (E.dt && E.dtDraw) { skTile(R, S, F); return; }
      skDrop(); toolSet("");
      var objs = cv().objs, room = objMax() - objs.filter(function (x) { return !x.sp; }).length, made = [], left = R.left.slice(), sample = 0, names = [];
      R.things.forEach(function (t) {
        var q = made.length < room ? skThing(t, F) : null;
        if (q) { inSlide(q); made.push(q); names.push(T(P.sketch.NAMES[t.as])); if (q.k === "blk") sample++; } else left = left.concat(t.ids);
      });
      var kept = 0; left.forEach(function (i) { var q = made.length < room ? skFree(S[i]) : null; if (q) { inSlide(q); made.push(q); kept++; } });
      if (!made.length) { say("A page holds up to 80 things."); return; }
      edit(function () { made.forEach(function (q) { objs.push(q); }); E.sel = made.map(function (q) { return q.id; }); E.changed = true; });
      E.panelKind = ""; focusSel();
      sayOwn((names.length ? colon(T("Made real"), names.join(", ")) + ". " : "") + (kept ? T("What was not read stays as drawn.") + " " : "") + (sample ? T("No page has figures here: a living block with sample figures stands for the chart.") + " " : "") + T("Undo takes it away."), { ms: 9000 });
    }
    // on a dashboard: the first reading takes the place of the tile it was drawn in (a chart or a living block as a tile of the
    // dashboard, a table or a text as its own tile, a shape as the tile's shape); what is not read is the free line a scribble makes
    function skTile(R, S, F) {
      var t = R.things[0] || null, SK = P.sketch, objs = cv().objs, was = objs[0];
      skDrop(); toolSet("");
      var swap = function (q, said) { E.dtDraw = ""; if (!q || !was) return; q.id = was.id; q.x = 0; q.y = 0; edit(function () { objs.length = 0; objs.push(q); E.sel = [q.id]; E.changed = true; }); focusSel(); say(said); };
      if (!t || t.as === "straight" || t.as === "arrow") {
        var runs = S.map(function (s) { return s.length > 2 ? C.smooth({ pts: s, reach: 10 / E.ppi }) : null; }).filter(Boolean);
        if (runs.length) freeMake(runs, false); else { E.dtDraw = ""; }
        if (!t) say("Not read: kept as drawn, on a tile of its own."); return;
      }
      if (t.as === "rect" || t.as === "oval" || t.as === "triangle" || t.as === "diamond") { swap(skThing(t, F), colon(T("Made real"), T(SK.NAMES[t.as])) + ". " + T("On a tile of its own.")); return; }
      // a tile of another kind: the tile drawn in goes, the dashboard places the new one
      E.dtDraw = ""; dtDel(); if (E.dt) dtEnd();
      var name = T(SK.NAMES[t.as]);
      if (SK.CHARTS.indexOf(t.as) >= 0) {
        var d = skFill(t.as, F);
        if (d) dashPlace(d); else if (BLK && blkCan()) blkAdd(SK.BLOCK[t.as], null, undefined, {});
      }
      else if (t.as === "table") { var rows = []; while (rows.length < t.rows) rows.push(tbBlank(t.cols)); var tq = C.obj({ k: "table", x: 0, y: 0, w: Math.max(3, t.cols * 0.9), h: t.rows * 0.32, rows: rows, head: 1 }, "slide"), got = ""; try { got = tq ? O_DASH.api.tablePut(copy(tq), "") : ""; } catch (e) { got = ""; } dFresh(); if (!got) { dashSay(false, "This dashboard cannot take another tile here."); return; } }
      else if (t.as === "text") dashAdd1("text", "text");
      sayOwn(colon(T("Made real"), name) + ". " + T("Undo takes it away."), { ms: 9000 });
    }
