    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: bkGet, bkNow, bkPut, bkSig, blkAdd, blkCan, blkCard, blkDesign, blkFigCards, blkSeed, blkWin, chAlive
    uses head.js: BK_IC, BLK, bringIn, C, colon, coreOn, cv, E, edit, el, IC, icon, MO, O_DASH, objOf, P, pal, prefs, prefsPut, preview, T, TOKN
    uses screen.js: say
    uses dash.js: dashCtx, dashPlace, dashSaid, dashSay
    uses insert.js: addAt, iconThemeCols
    uses drawing.js: chartWin, chEng, chFull, chOptRows, chPages, wgRoot
    uses gestures.js: choose, inSlide
    uses steps.js: MENU, menuAt, menuShut
    uses motion.js: ownSlide
    uses phrase.js: phBox, phPlace
    uses panel.js: colourEdit, one1, paintPanel, tokOf
    uses dashpanel.js: dColourDef, dFresh
    */
    // ---- living blocks (plan step L4; the owner's observation 97: "a gallery of living blocks filled from data"; kept simple: "Living
    // blocks and controllers are chips of the insert bar that exists; a block's figures are chosen in the chart's own chooser… A thing
    // comes alive in one or two clicks from a preset"). On a slide of one's own alone, as a controller. The Blocks chip opens the
    // gallery of the six in the app's one chooser, each drawn live from the figures it would be placed with (a page's own, else the
    // sample's); a pick places the block, alive at once (its preset: it plays as the slide comes in), and opens the engine's own window
    // for its figures (PORTAL.farNew: "Figures from", a measure, a grouping, the months), where a press of Cancel keeps the figures it was
    // placed with. Its card holds its options, one line a choice; On click, When … then and Motion stand under it as on any thing.
    // Every rule is the blocks' (PORTAL.blocks: values, their cleaner, what is drawn at a moment); nothing plays here (Preview shows it)
    // On a dashboard too (plan step LD1; the owner's observation 161: "I need these blocks also in dashboards on the bottom options"):
    // the same chip, gallery, phrase box and card; a pick places a tile holding the block (the dashboard's engine keeps it: `blockPut`,
    // `blockOf`, `blockSet`), filled from this dashboard's own figures first. `bkNow` and `bkEdit` are the block in hand and one change
    // to it, on a slide (the thing chosen, the screen's own step of Undo) and on a dashboard (the tile chosen, the dashboard's own)
    // where a block may stand is ONE rule (step AF-E1; the audit's finding F3, row 16): the core engine's table (its row `blk`: built
    // there, held by that kind of page, not switched off), and a page that takes a new thing now (`blkHome`: how each surface says so,
    // a slide of one's own, a dashboard that can be arranged here)
    function blkHome() { if (!E.dash) return ownSlide(); try { return typeof O_DASH.api.blockPut === "function" && !!dashCtx().can; } catch (e) { return false; } }
    function blkCan() { return coreOn("blk") && !!BLK && !!MO && blkHome(); }
    // the colours a block is drawn with where it stands, and its one colour control (step AF-E1): the same row on a slide and on a
    // dashboard, the theme's colours offered on both; only how a colour is kept is the place's (a slide's thing a theme colour's name,
    // a tile the colour itself), which `bkGet`, `bkPut` and the design options' reader and writer already say
    function bkPalNow() { return E.dash ? C.palette((PORTAL.company || {}).colours || {}) : pal(); }
    function bkTheme() { var P0 = bkPalNow(); return TOKN.slice(0, 7).filter(function (t) { return P0[t[0]]; }).map(function (t) { return [P0[t[0]], t[1]]; }); }
    function bkInkName(c, none) {
      if (!c) return none; var P0 = bkPalNow(), hx = /^#/.test(c) ? String(c).toUpperCase() : "";
      var t = TOKN.filter(function (x) { return x[0] === c || (!!hx && !!P0[x[0]] && String(P0[x[0]]).toUpperCase() === hx); })[0]; return t ? t[1] : "Your colour";
    }
    function bkInkNone() { var df = E.dash ? dColourDef() : null; return E.dash ? (df && df.words) || "App colour" : bkInkName("brand", "Brand"); }      // the colour a block has when none is chosen, as the place names it
    function bkColourRow(key, label, id, when, mine, none) {
      var row = { ctl: "colour", key: "bk." + key, label: label, id: id, theme: bkTheme, show: function () { var x = bkNow(); if (!x) return {}; var c = mine(x); return { hex: key === "c1" ? bkGet(x, "c1") : bkGetD(x, key), words: c ? bkInkName(c, "") : none() }; } };
      if (when) row.when = when; return row;
    }
    function blkPal() { return C.blkTones(bkPalNow(), C.tileFace().dark, ""); }      // a sample stands on a card of the app, in the app's face, whatever ground the slide has (step FX30b)
    function bkNow() { if (E.dash) { try { return O_DASH.api.blockOf() || null; } catch (e) { return null; } } var x = one1(); return x && x.k === "blk" ? x : null; }
    function bkEdit(q, fn, lo) {
      if (!E.dash) { edit(fn, lo); return; }
      fn(); try { O_DASH.api.blockSet(q, { burst: !!(lo && lo.burst) }); } catch (e) {}
      dFresh(); if (E.panel && !(lo && lo.quiet)) E.panel.paint();
    }
    // the figures a block is placed with: the first page of the engine that has what the block asks (months where it plays through
    // them, countries for the map), by the blocks' own rule (`wish`); none: the sample's
    function blkSeed(bk) {
      var pages = chPages(), best = null;
      if (E.dash) { var mine = null; try { mine = O_DASH.api.blockSeed(bk); } catch (x) { mine = null; } if (mine) return mine; }      // this dashboard's own figures first (plan step LD1)
      for (var i = 0; i < pages.length && i < 12; i++) {
        var e = chEng(pages[i][0]), A = null; if (!e || !e.about || !e.figs) continue;
        try { A = e.about({}, true); } catch (x) { A = null; }
        var d = A ? BLK.wish(bk, A) : null; if (!d) continue;
        var sc = ((A.months || []).length > 1 ? 2 : 0) + (bk === "map" && (A.dims || []).some(function (x) { return x[0] === d.dims[0] && /countr|nation|pays|pa[ií]s/i.test(String(x[0]) + " " + String(x[1])); }) ? 4 : 0);
        if (!best || sc > best.sc) best = { sc: sc, from: pages[i][0], kpi: d };
        if (best.sc >= (bk === "map" ? 6 : 2)) break;
      }
      return best ? { from: best.from, kpi: best.kpi } : null;
    }
    function blkFigsNow(q) { var F = null; if (E.dash && q && q.fg && q.k === "blk" && q.id === "otile000") return q.fg; try { F = C.blkFigs(q, null); } catch (x) { F = null; } return F; }
    // a card's drawing: the block itself, playing from its start again and again (standing finished with reduced motion)
    // the KPI strip's card (plan step Y10): three figures side by side, as the engine's row of figures stands
    function igStrip() {
      return P.chooser.live({ w: 460, shadow: true, draw: function () {
        var SV = "http://www.w3.org/2000/svg", svg = document.createElementNS(SV, "svg"), pal = blkPal() || {};
        svg.setAttribute("viewBox", "0 0 460 260"); svg.setAttribute("width", "460"); svg.setAttribute("height", "260"); svg.setAttribute("aria-hidden", "true");
        [["128", "Clients", "▲ 6%"], ["64", "Projects", "▲ 3%"], ["92%", "On time", "▼ 1%"]].forEach(function (f, i) {
          var x = 20 + i * 145, mk = function (t, a) { var e = document.createElementNS(SV, t); Object.keys(a).forEach(function (k) { e.setAttribute(k, a[k]); }); return e; };
          svg.appendChild(mk("rect", { x: x, y: 60, width: 130, height: 140, rx: 10, fill: pal.track || "currentColor", "fill-opacity": pal.track ? 1 : 0.08 }));
          var big = mk("text", { x: x + 65, y: 128, "text-anchor": "middle", "font-size": 40, "font-weight": 700, fill: pal.brand || "currentColor" }); big.textContent = f[0]; svg.appendChild(big);
          var nm = mk("text", { x: x + 65, y: 158, "text-anchor": "middle", "font-size": 16, fill: pal.text || "currentColor" }); nm.textContent = T(f[1]); svg.appendChild(nm);
          var ch = mk("text", { x: x + 65, y: 182, "text-anchor": "middle", "font-size": 14, fill: pal.mute || "currentColor" }); ch.textContent = f[2]; svg.appendChild(ch);
        });
        var n = el("div", { class: "ed-bkp", style: "position:relative;width:460px;height:260px" }); n.appendChild(svg); return n;
      } });
    }
    // a chart's own form offered among the blocks (plan step L19 and L20: a bullet lane, a table that heats, a box that opens): a still sketch of it
    function igForm(form) {
      return function () { return P.chooser.live({ w: 460, shadow: true, draw: function () {
        var SV = "http://www.w3.org/2000/svg", svg = document.createElementNS(SV, "svg"), pal = blkPal() || {}, br = pal.brand || "currentColor", tr = pal.track || "currentColor", tx = pal.text || "currentColor";
        var mk = function (t, a) { var e = document.createElementNS(SV, t); Object.keys(a).forEach(function (k) { e.setAttribute(k, a[k]); }); svg.appendChild(e); return e; };
        svg.setAttribute("viewBox", "0 0 460 260"); svg.setAttribute("width", "460"); svg.setAttribute("height", "260"); svg.setAttribute("aria-hidden", "true");
        if (form === "bullet") [0, 1, 2].forEach(function (i) { var y = 50 + i * 65, v = [0.72, 0.9, 0.55][i]; [1, 0.75, 0.5].forEach(function (f, j) { mk("rect", { x: 40, y: y, width: 380 * f, height: 36, fill: tr, "fill-opacity": 0.5 + j * 0.25 }); }); mk("rect", { x: 40, y: y + 12, width: 380 * v, height: 12, fill: br }); mk("rect", { x: 40 + 380 * 0.8 - 2, y: y + 4, width: 4, height: 28, fill: tx }); });
        else if (form === "heat") for (var r = 0; r < 5; r++) for (var c = 0; c < 8; c++) mk("rect", { x: 30 + c * 50, y: 20 + r * 45, width: 46, height: 41, rx: 4, fill: br, "fill-opacity": (0.12 + 0.85 * ((r * 3 + c * 5) % 9) / 8).toFixed(2) });
        else [0, 1, 2, 3].forEach(function (i) { var x = 70 + i * 100, lo = [150, 120, 160, 100][i], hi = [70, 50, 90, 40][i]; mk("path", { d: "M" + x + " " + (hi - 25) + "V" + (lo + 35) + "M" + (x - 14) + " " + (hi - 25) + "h28M" + (x - 14) + " " + (lo + 35) + "h28", stroke: tx, "stroke-width": 2, fill: "none" }); mk("rect", { x: x - 28, y: hi, width: 56, height: lo - hi, rx: 4, fill: br, "fill-opacity": 0.8 }); mk("path", { d: "M" + (x - 28) + " " + ((hi + lo) / 2) + "h56", stroke: pal.white || "#FFFFFF", "stroke-width": 3 }); });
        var n = el("div", { class: "ed-bkp", style: "position:relative;width:460px;height:260px" }); n.appendChild(svg); return n;
      } }); };
    }
    function blkShot(bk, seed, ex) {
      return function () { return P.chooser.live({ w: 460, shadow: true, draw: function () {
        var q = { k: "blk", id: "ed-bk-" + bk, bk: bk, x: 0, y: 0, w: 4.6, h: 2.6 }; if (seed) { q.from = seed.from; q.kpi = seed.kpi; } if (ex) Object.assign(q, ex);
        var n = el("div", { class: "cv-blk ed-bkp", "data-bk": bk, style: "position:relative;width:460px;height:260px" }), calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        C.blkDraw(n, q, blkFigsNow(q) || BLK.sample(bk), blkPal());
        function frame(ms) {                                          // while the card is in view (step SP4)
          var span = (bk === "count" ? 2.4 : 5) * 1000, k = Math.min(1, (ms % (span + 1600)) / span);
          C.blkLay(n, q, { k: bk === "wipe" ? null : k, at: bk === "wipe" ? 0.5 + 0.4 * Math.sin(ms / 900) : null, ms: BLK.loops(bk, q) ? ms : null });
        }
        if (!calm) setTimeout(function () { P.endless.loop(n, frame); }, 60);
        return n;
      } }); };
    }
    // the figures at hand, as their page's engine describes them (its measures, groupings and months): this dashboard's own, on a slide
    // the first page that has any; none: null (every block then stands on the sample's figures)
    function blkAbout() {
      var own = E.dash ? String((O_DASH.api || {}).key || "") : "", keys = (own ? [own] : chPages().slice(0, 12).map(function (p) { return p[0]; })), A = null;      // the page's own figures where it has some of its own to give (a dashboard); else the first page that has any
      for (var i = 0; i < keys.length && !A; i++) { var e = keys[i] ? chEng(keys[i]) : null; try { A = e && e.about ? e.about({}, true) : null; } catch (x) { A = null; } if (A && !(A.measures || []).length) A = null; }
      return A;
    }
    // a chart brought to life, and a block taken back to its chart (plan step LO2; the owner's observation 163: "one click turns a chart
    // into its living block and back"): the same figures, title, place and size; the kind is the blocks' rule (`alive`), the chart the
    // block's own (`chartOf`: the form it came from, else the form it stands as). One step of Undo each way
    function chAlive(id) {
      var q = objOf(id); if (!q || q.k !== "chart" || !BLK || !q.kpi || !q.from) return;
      var e = chEng(q.from), A = null; try { A = e && e.about ? e.about({}, true) : null; } catch (x) { A = null; }
      var dk = null; try { dk = e && e.as ? e.as(q.kpi, String(q.kpi.form || "")) : null; } catch (x) { dk = null; }      // the description as its page reads it (step LB-I): the kind the card offered
      var bk = BLK.alive(dk || q.kpi, A); if (!bk) { say("No living block draws this kind of chart."); return; }
      edit(function () { var objs = cv().objs, i = objs.indexOf(q); if (i < 0) return; var b = C.obj(Object.assign({}, q, { k: "blk", bk: bk, cf: String(q.kpi.form || ""), mo: BLK.mo(bk) }), E.which); if (!b) return; inSlide(b); objs.splice(i, 1, b); E.sel = [b.id]; E.changed = true; });
      say("The chart is a living block now: it plays in Preview. Undo gives the chart back.");
    }
    function blkChart(q) {
      var d = q ? BLK.chartOf(q) : null; if (!q || !d || !q.from) { say("This block has sample figures: choose its figures first."); return; }
      if (E.dash) { var tid = ""; try { tid = O_DASH.api.sel(); } catch (x) { tid = ""; } if (tid) dashPlace({ from: q.from, kpi: d }, tid); return; }
      edit(function () { var objs = cv().objs, i = objs.indexOf(q); if (i < 0) return; var o2 = {}; ["id", "x", "y", "w", "h", "from", "name", "shows", "g", "hide"].forEach(function (k) { if (q[k] != null) o2[k] = q[k]; }); o2.k = "chart"; o2.kpi = d; o2.w = Math.max(q.w, 3); o2.h = Math.max(q.h, 2.4); var ch = C.obj(o2, E.which); if (!ch) return; inSlide(ch); objs.splice(i, 1, ch); E.sel = [ch.id]; E.changed = true; });
      say("The block is a chart again: Undo gives the block back.");
    }
    function blkWin(at) {
      if (!blkCan()) { say(E.dash ? "This dashboard cannot take it here." : "Living blocks stand on slides of your own"); return; }
      if (!P.chooser) return;
      var st = { bk: "", ph: null }, seeds = {}, win = null;
      function seedOf(k) { if (!(k in seeds)) seeds[k] = blkSeed(k); return seeds[k]; }
      // suit the figures first (plan step LO2; the owner's observation 163: "the gallery ranks the blocks that fit the figures and says why
      // another cannot be used"; observation 201: nothing of the window changes but what can be picked): the figures at hand are this
      // dashboard's own (a dashboard's block is filled from its own figures first), on a slide the first page that has any; a block another page can feed is never greyed, on a slide and on a dashboard alike (step AF-E1); inside a family the blocks that fit stand first (the blocks' rule,
      // `suits`); one no page at hand can feed is greyed, cannot be picked and says why in its line
      var FA = blkAbout(), fitOf = {}, fit = function (k) { if (!(k in fitOf)) { var S = BLK.suits(k, FA); fitOf[k] = S.ok || !FA || seedOf(k) ? { ok: true, score: S.ok ? S.score : 0, why: "" } : S; } return fitOf[k]; };      // one rule on both (step AF-E1): a block another page can feed is never greyed, and with no figures at hand it stands on the sample's
      var ranked = function (list) { return list.map(function (k, i) { return { k: k, i: i, f: fit(k) }; }).sort(function (a, b) { return (b.f.ok ? 1 : 0) - (a.f.ok ? 1 : 0) || b.f.score - a.f.score || a.i - b.i; }).map(function (x) { return x.k; }); };
      var card0 = function (k) { var f = fit(k), at2 = { "data-bk": k }; if (!f.ok) { at2["aria-disabled"] = "true"; at2["data-why"] = f.why; at2.title = T(f.why); } return { key: k, name: T(BLK.NAMES[k]), line: f.ok ? T(BLK.LINES[k]) : T(f.why), live: true, attrs: at2, draw: blkShot(k, seedOf(k)) }; };
      var card = card0, W16 = BLK.W16 || [], W9 = BLK.W9 || [], W10 = BLK.W10 || [], W11 = BLK.W11 || [], WL12 = BLK.WL12 || [], WL21 = BLK.WL21 || [], WL14 = BLK.WL14 || [], LBF = BLK.LBF || {}, LBH = BLK.LBH || {}, fam = function (id) { return Object.keys(LBF).filter(function (k) { return LBF[k] === id; }).concat(Object.keys(LBH).filter(function (k) { return LBH[k].f === id; })); };      // L18's, L19's and L20's too (`LBH`)      // L13's and L15's join the families they belong to (plan steps L13 and L15)
      // infographics picked and placed, filled from data (plan step Y10; the owner's idea J: "a KPI strip, a progress bar, a timeline, a
      // comparison pair"): each one what the studio already draws, offered under its plain name, never drawn twice. Three are living
      // blocks in a look of their own (`IG`); the KPI strip is the engine's own row of figures, made in the chart's own chooser
      var IG = BLK.INFO || {}, offers = function (id) { return Object.keys(IG).filter(function (k) { return IG[k].fam === id; }).map(igCard); }, igOk = function (k) { var g = IG[k]; return !!g && (g.chart ? !!P.farNew : fit(g.bk).ok); };
      var igCard = function (k) { var g = IG[k]; if (g.chart) return { key: k, name: T(g.name), line: T(g.line), attrs: { "data-ig": k }, draw: g.chart === "figs" ? igStrip : igForm(g.chart) }; var c = card0(g.bk); c.key = k; c.name = T(g.name); c.line = c.attrs["aria-disabled"] ? c.line : T(g.line); var a9 = Object.assign({}, c.attrs, { "data-ig": k }); delete a9["data-bk"]; c.attrs = a9; c.draw = blkShot(g.bk, seedOf(g.bk), g.ex); return c; };      // its own key (no data-bk: the gallery's blocks are the kinds themselves)
      var groups = [{ id: "ed-blk-what", title: "", sig: function () { return "twelve"; }, items: function () { return ranked(BLK.KINDS.filter(function (k) { return W16.indexOf(k) < 0 && W9.indexOf(k) < 0 && W10.indexOf(k) < 0 && W11.indexOf(k) < 0 && WL12.indexOf(k) < 0 && WL21.indexOf(k) < 0 && WL14.indexOf(k) < 0 && !LBF[k] && !LBH[k]; })).map(card); } },
        // L7's and L8's waves, each a family of its own in the same gallery (plan steps L7 and L8; the owner's observation 163)
        { id: "ed-blk-cmp", title: T("Change and comparison"), sig: function () { return "l7"; }, items: function () { return ranked(W16.slice(0, 8).concat(WL14.slice(0, 4), fam("cmp"))).map(card); } },      // L14's second batch joins the families it belongs to (plan step L14)
        { id: "ed-blk-race", title: T("Races and rankings"), sig: function () { return "l8"; }, items: function () { return ranked(W16.slice(8).concat(WL14.slice(4, 7))).map(card); } },
        { id: "ed-blk-parts", title: T("Parts of a whole"), sig: function () { return "l9"; }, items: function () { return ranked(W9.concat(WL14.slice(7, 12), fam("parts"))).map(card); } },      // L9's wave (plan step L9)
        { id: "ed-blk-time", title: T("Time and rhythm"), sig: function () { return "l10"; }, items: function () { return ranked(W10.concat(WL14.slice(12), fam("time"))).map(card); } },      // L10's and L11's waves (plan steps L10 and L11)
        { id: "ed-blk-places", title: T("Places and connections"), sig: function () { return "l11"; }, items: function () { return ranked(W11.concat(fam("places"))).map(card); } },
        { id: "ed-blk-words", title: T("Moments and words"), sig: function () { return "l12"; }, items: function () { return ranked(WL12).map(card); } },      // L12's and L21's waves (plan steps L12 and L21)
        { id: "ed-blk-rates", title: T("Rates and counts"), sig: function () { return "l21"; }, items: function () { return ranked(WL21.concat(fam("rates"))).map(card); } },
        { id: "ed-blk-story", title: T("Stories and interaction"), sig: function () { return "l16"; }, items: function () { return ranked(fam("story")).map(card); } },      // L16's and L17's families of their own (plan steps L16 and L17)
        { id: "ed-blk-work", title: T("Work, money and customers"), sig: function () { return "l17"; }, items: function () { return ranked(fam("work")).map(card); } },
        // L19's and L20's families (plan steps L19 and L20): the blocks, then what a chart form or a block already draws, offered under its own name
        { id: "ed-blk-classic", title: T("Classic charts and tables"), sig: function () { return "l19"; }, items: function () { return ranked(fam("classic")).map(card).concat(offers("classic")); } },
        { id: "ed-blk-pics", title: T("Pictures and journeys"), sig: function () { return "l20"; }, items: function () { return ranked(fam("pics")).map(card).concat(offers("pics")); } }];
      if (coreOn("infog") && Object.keys(IG).length) groups.unshift({ id: "ed-blk-info", title: T("Infographics"), sig: function () { return "y10"; }, items: function () { return Object.keys(IG).filter(function (k) { return !IG[k].fam; }).map(igCard); } });      // first, under the phrase box (Settings > Admin Control: Infographics)
      // the phrase box (plan step L6; the owner's rule, observation 97: "the phrase box is one field inside the living blocks' gallery"):
      // one field at the top of the gallery, read by PORTAL.phrase as it is typed; a block of the reading lights its card
      if (P.phrase && P.register && P.register.reg) groups.unshift({ id: "ed-blk-say", title: T("Say it in a few words"), sig: function () { return "say"; }, body: function () {
        return phBox(at, function (R) { st.ph = R; var k = R && R.block && /^living:/.test(R.block.id) ? R.block.id.slice(7) : ""; if (k && BLK.KINDS.indexOf(k) >= 0 && st.bk !== k) { st.bk = k; if (win) win.paint(); } });
      } });
      win = P.chooser.open({ id: "ed-blk-win", title: T("Living blocks"), lede: T("Pick a block, then its figures: a measure, a grouping, the months, exactly as for a chart."), stateId: "ed-blk-state",
        go: { id: "ed-blk-make", words: T("Place the block") },
        groups: groups,
        chosen: function () { return st.bk; }, pick: function (g, k) { if (IG[k] && !igOk(k)) { say(IG[k].chart ? "" : fit(IG[k].bk).why); return; } if (k && BLK.KINDS.indexOf(k) >= 0 && !fit(k).ok) { say(fit(k).why); return; } st.bk = k; },
        state: function () { var full = E.dash ? chFull(null) : ""; if (full) return { text: full, ok: false }; return IG[st.bk] ? { text: T(IG[st.bk].line), ok: true } : st.bk ? { text: T(BLK.LINES[st.bk]), ok: true } : { text: T("Pick a block: its figures come next."), ok: false }; },      // a full tab says so before Add (step NF5)
        make: function () { var g = IG[st.bk]; if (g) { if (g.chart) chartWin(null, g.chart); else blkAdd(g.bk, at, seedOf(g.bk), g.ex); return; }
          if (st.bk && !fit(st.bk).ok) { say(fit(st.bk).why); return; } if (st.ph && st.ph.ok && st.ph.block.id === "living:" + st.bk) phPlace(st.ph, at); else if (st.bk) blkAdd(st.bk, at, seedOf(st.bk)); } });
    }
    // a block placed: at its kind's own size in the first free place (or where the chip was dropped), alive, chosen; then its figures
    function blkAdd(bk, at, seed, ex) {
      if (!blkCan() || BLK.KINDS.indexOf(bk) < 0) return;
      if (seed === undefined) seed = blkSeed(bk);
      if (E.dash) {                                                    // a tile of the dashboard, on the tab shown (plan step LD1); then its figures, as on a slide
        var lk0 = prefs().bklook; if (lk0 && !ex) ex = BLK.look(BLK.wear({ bk: bk }, lk0)), ex = Object.keys(ex).length ? ex : null;      // the look kept for new blocks (plan step LO1)
        var did = ""; try { did = O_DASH.api.blockPut(bk, seed, dashSaid(), null, ex || null); } catch (x) { did = ""; }
        dFresh(); dashSay(!!did, "This dashboard cannot take it here."); if (did && !ex) { var qd = bkNow(); if (qd && !qd.from) say("A living block with sample figures: choose its figures in its card."); if (qd) blkFigures(qd); }      // the sample's figures, said as on a slide (step AF-E1)
        return;
      }
      var n0 = (cv().objs || []).length;
      addAt("blk", null, { bk: bk, size: BLK.SIZE[bk], at: at || null, blk: seed, said: seed ? "A living block: it plays in Preview. Its figures are chosen as a chart's." : "A living block with sample figures: choose its figures in its card." });
      var q = one1(); if (!q || q.k !== "blk" || (cv().objs || []).length === n0) return;
      var lk1 = prefs().bklook; if (lk1 && Object.keys(lk1).length) edit(function () { BLK.wear(q, lk1); E.changed = true; }, { burst: true });      // the look kept for new blocks (plan step LO1)
      if (ex) edit(function () { Object.assign(q, ex); E.changed = true; }, { burst: true });      // an infographic's own look (plan step Y10: a progress bar is the thermometer drawn as a bar)
      blkFigures(q);
    }
    // its title as its figures change (step R-Behind, F721): one the app made names the new ones the way it named the old, one a person typed stays. Asked before the change; -> what lays it
    // on the new description, with the figures' page
    function blkTitles(q) {
      var e = q && q.from && q.kpi ? chEng(q.from) : null, tt = +((q || {}).kpi || {}).tt || 0, way = function (t, bit) { return e && e.titleWay && t && !(tt & bit) ? e.titleWay(q.kpi, t, true) : ""; }, kt = way((q.kpi || {}).title, 1), kn = way(q.name, 2);
      return function (d, e2, typed) {      // `typed`: the title was typed as the figures were chosen
        var say = function (w) { return (w && e2 && e2.titleSay && e2.titleSay(d, w)) || ""; }, a = typed ? "" : say(kt), b = say(kn), t2 = (typed ? 1 : tt & 1) | (tt & 2); if (a) d.title = a; else if (!typed && (tt & 1)) d.title = q.kpi.title; if (b) q.name = b; if (t2) d.tt = t2; else delete d.tt;
      };
    }
    // its figures, in the chart's own chooser (the engine's one builder): the source, a measure, a grouping, the months
    function blkFigures(q) {
      if (!P.farNew || !q) return;
      var id = q.id;
      if (E.dash) {
        var sid = ""; try { sid = O_DASH.api.sel(); } catch (x) {}
        P.farNew(wgRoot(), function (k2, d) {
          var now = ""; try { now = O_DASH.api.sel(); } catch (x) {} var x2 = now === sid ? bkNow() : null; if (E.shut || !x2 || !d) return;
          bkEdit(x2, function () { x2.from = k2; x2.kpi = d; delete x2.fg; delete x2.pa; delete x2.pb; });
          say("Its figures come from there now; they stay live and follow the filters.");
        }, { from: q.from || String(O_DASH.api.key || ""), seed: q.kpi ? Object.assign({}, q.kpi, { title: q.kpi.title || q.name || blkSaid(q) }) : null, seedFrom: q.from || "", only: { forms: BLK.forms(q.bk), why: "This living block cannot use that form." }, ok: "Use these figures", change: !!q.kpi });      // on a dashboard: what the button does there (WK1)
        return;
      }
      var qn = P.farTitled(q), kt0 = q.kpi && qn.kpi.title, t0 = q.kpi ? kt0 || qn.name || blkSaid(q) : "", e0 = q.kpi && q.from ? chEng(q.from) : null;      // the title that stands in the window, and the way the app made it ("" a person's: step R-Behind)
      P.farNew(wgRoot(), function (k2, d, typed) {
        var x = objOf(id); if (E.shut || !x || x.k !== "blk" || !d) return; var lay = blkTitles(x);
        edit(function () { lay(d, chEng(k2), typed); x.from = k2; x.kpi = d; delete x.fg; var F = blkFigsNow(x); if (F && x.from) x.fg = F; delete x.pa; delete x.pb; E.changed = true; });
        choose([id]); say("Its figures come from there now; they stay live and follow the filters.");
      }, { from: q.from || "", seed: q.kpi ? Object.assign({}, q.kpi, { title: t0 }) : null, seedFrom: q.from || "", made: e0 && e0.titleWay && !((+q.kpi.tt || 0) & (kt0 ? 1 : qn.name ? 2 : 0)) ? e0.titleWay(q.kpi, t0, true) : "", only: { forms: BLK.forms(q.bk), why: "This living block cannot use that form." }, change: !!q.kpi });
    }
    function blkSaid(q) { var F = q ? blkFigsNow(q) || q.fg : null; return !q ? "" : !q.from ? T("Sample figures") : F ? F.m + (F.by ? " · " + F.by : "") : T("Chart"); }
    function blkMonths(q) { var F = blkFigsNow(q) || q.fg || BLK.sample(q.bk); return F ? F.months.map(function (m, i) { return [m, F.names[i] || m]; }) : []; }
    function bkGet(q, k) {
      if (k.indexOf("o.") === 0) { var r0 = bkORow(q, k.slice(2)); return r0 ? r0.v : undefined; }      // one of the engine's own rows of its figures (observation 200)
      var dv = bkGetD(q, k); if (dv !== undefined) return dv;
      if (k === "bk") return q.bk; if (k === "name") return E.dash || !q.name ? q.name || "" : P.farTitle(q);
      if (k === "sp") return BLK.speed(q, blkFigsNow(q) || q.fg || BLK.sample(q.bk)).preset;
      if (k === "how") return q.mo && q.mo.by && q.mo.by.d === "time" ? q.mo.by.how : "in";
      if (k === "c1" && E.dash) { var df0 = dColourDef(); return q.c1 && /^#/.test(q.c1) ? q.c1 : (df0 && df0.hex) || C.ink("brand", C.palette((PORTAL.company || {}).colours || {})); } if (k === "top") return q.top || 6; if (k === "sh") return q.sh || "both";
      if (k === "tg") { var F = blkFigsNow(q) || q.fg || BLK.sample(q.bk); return q.tg || (q.bk === "icons" || q.bk === "since" ? 0 : q.bk === "rings" ? BLK.ringTarget(q, F) : BLK.aim ? BLK.aim(q, F) : BLK.target(q, F)); }
      if (k === "sd") return q.sd || BLK.SIDES[q.bk] || "mem";
      if (k === "dd") return q.dd || "";
      if (k === "wp") return BLK.wpOf(q);      // the lever's per cent (plan step L16)
      if (k === "st") return (q.st || []).join(", "); if (k === "ly") return q.ly || "tree";
      if (k === "per") { var F2 = blkFigsNow(q) || q.fg || BLK.sample(q.bk); return q.bk === "coins" ? BLK.coin(q, F2) : BLK.per(q, F2); }
      if (k === "c1") return C.ink(q.c1 || "brand", pal());
      return undefined;
    }
    // whether a figure of a block rests at 0: what its field reads with nothing typed (the automatic one) is 0, so a 0 typed there is that none, taken without a word (icons, the days since, the
    // break-even crossing; any other whose figures give it none). Asked of the block as it stands, never by a list of kinds (F333)
    function bkRests(q, k) { var x = Object.assign({}, q); delete x[k]; return !(+bkGet(x, k) > 0); }
    // a figure of a block that has an automatic one while none is kept: its target, what an icon or a coin is worth, the figure a colour rule tries (F333). Above zero it is
    // kept as typed; an empty field gives the automatic one back (null), and so does a 0 where the automatic one is 0 (`bkRests`); else a 0 is no figure of these: nothing changes and, once it is typed whole, the reader is told (undefined)
    function bkAuto(q, k, v, o) { if (v == null || v === "" || (+v === 0 && bkRests(q, k))) return null; if (isFinite(+v) && +v > 0) return +v; if (!o.live && isFinite(+v)) say("This figure is above zero. Empty the field for the automatic one."); return undefined; }
    function bkPut(q, k, v, o) {
      o = o || {}; var lo = { burst: true, quiet: !!o.live };
      if (k.indexOf("o.") === 0) { bkOPut(q, k.slice(2), v, o); return; }
      if (bkPutD(q, k, v, o)) return;                                  // its design options (plan step LO1)
      // its speed (plan step LD1; the owner's observation 162): one value on L1's engine, the time of its "Plays" follower
      if (k === "sp") { var m2 = BLK.paced(q, v); if (!m2) return; bkEdit(q, function () { q.mo = m2; E.changed = true; }); return; }
      if (k === "how") { if (!q.mo || q.mo.by.d !== "time" || ["in", "play", "loop"].indexOf(v) < 0) return; bkEdit(q, function () { q.mo.by.how = v; E.changed = true; }); return; }      // on a slide too (step AF-E1): the same value its Motion card keeps
      if (E.dash && k === "name") { try { O_DASH.api.field("title", o.live ? String(v || "") : String(v || "").trim()); } catch (x) {} dFresh(); return; }
      if (E.dash && k === "c1") { if (o.cancel) return; var df1 = dColourDef(), hx = String(v || "").toUpperCase(); if (!/^#[0-9A-F]{6}$/.test(hx)) return; bkEdit(q, function () { if (df1 && hx === String(df1.hex).toUpperCase()) delete q.c1; else q.c1 = hx; }, lo); return; }
      if (k === "bk") { if (BLK.KINDS.indexOf(v) < 0 || v === q.bk) return; bkEdit(q, function () { q.bk = v; ["top", "tg", "sh", "pa", "pb", "st", "ly", "per", "sd", "sa", "sb", "mx", "dd", "wp"].forEach(function (x) { delete q[x]; }); if (v === "icons" || v === "shapef") q.ic = q.ic || "user"; else delete q.ic; var m = BLK.mo(v); if (m && !q.mo) q.mo = m; if (!m && q.mo && q.mo.f.length === 1 && q.mo.f[0].p === "play" && q.mo.by.d === "time") delete q.mo; delete q.as; var bd = BLK.own(q) || {}; BLK.DESIGN.forEach(function (x) { delete q[x]; if (bd[x] !== undefined) q[x] = bd[x]; }); var sz = BLK.SIZE[v]; q.w = sz[0]; q.h = sz[1]; inSlide(q); E.changed = true; }); return; }
      if (k === "name") { var nm = String(v || "").replace(/\s+/g, " ").slice(0, 80); if (!o.live) nm = nm.trim(); bkEdit(q, function () { if (nm) q.name = nm; else delete q.name; if (q.kpi) { var t9 = (+q.kpi.tt || 0) & 1 | (nm ? 2 : 0); q.kpi = Object.assign({}, q.kpi); if (t9) q.kpi.tt = t9; else delete q.kpi.tt; } E.changed = true; }, lo); return; }      // (typed: step R-Behind)
      if (k === "top") { if (!isFinite(+v)) return; bkEdit(q, function () { var n = Math.max(BLK.LIM.top[0], Math.min(BLK.LIM.top[1], Math.round(+v))); if (n === 6) delete q.top; else q.top = n; E.changed = true; }, lo); if (o.live && E.panel) E.panel.paint(); return; }
      if (k === "tg" || k === "per") { var au = bkAuto(q, k, v, o); if (au === undefined || (au == null && q[k] == null)) return; bkEdit(q, function () { if (au) q[k] = au; else delete q[k]; E.changed = true; }, lo); if (o.live && E.panel) E.panel.paint(); return; }
      if (k === "st") { var st = String(v || "").split(/[,;\n]/).map(function (x) { return x.replace(/\s+/g, " ").trim().slice(0, BLK.LIM.stw); }).filter(Boolean).slice(0, BLK.LIM.st); if (o.live) return; bkEdit(q, function () { if (st.length >= 2) q.st = st; else delete q.st; E.changed = true; }); return; }
      if (k === "wp") { if (!isFinite(+v)) return; bkEdit(q, function () { var n = Math.max(-50, Math.min(50, Math.round(+v))); if (n === BLK.WP0) delete q.wp; else q.wp = n; E.changed = true; }, lo); if (o.live && E.panel) E.panel.paint(); return; }      // the lever's per cent, the what-if's limits (plan step L16)
      if (k === "dd") { if (o.live) return; var dd = String(v || "").trim(); if (dd && !/^\d{4}-\d{2}-\d{2}$/.test(dd)) return; bkEdit(q, function () { if (dd) q.dd = dd; else delete q.dd; E.changed = true; }); return; }      // the countdown's date (plan step L10)
      if (k === "ly") { bkEdit(q, function () { if (v === "org") q.ly = "org"; else delete q.ly; E.changed = true; }); return; }
      if (k === "ic") { if (typeof v !== "string" || !v) return; bkEdit(q, function () { q.ic = v; E.changed = true; }); return; }
      if (k === "sh") { bkEdit(q, function () { if (v === "fig" || v === "gauge") q.sh = v; else delete q.sh; E.changed = true; }); return; }
      if (k === "pa" || k === "pb") { bkEdit(q, function () { q[k] = String(v); E.changed = true; }); return; }
      if (k === "sd") { bkSet(q, { sd: v === "ms" ? "ms" : null, sa: null, sb: null }); return; }      // L7: two members or two measures (plan step L7)
      if (k === "sa" || k === "sb") { var P2 = {}; P2[k] = String(v || "") || null; var other = k === "sa" ? "sb" : "sa", S2 = BLK.sides(q, bkF(q)); if (S2.length === 2 && String(v) === S2[k === "sa" ? 1 : 0].n) P2[other] = S2[k === "sa" ? 0 : 1].n; bkEdit(q, function () { Object.keys(P2).forEach(function (z) { if (P2[z]) q[z] = P2[z]; else delete q[z]; }); E.changed = true; }); return; }
      if (k === "mx0" || k === "mx1") { var mx = (q.mx || []).slice(), ix = +k.slice(2); while (mx.length <= ix) mx.push(""); mx[ix] = String(v || ""); while (mx.length && !mx[mx.length - 1]) mx.pop(); bkEdit(q, function () { if (mx.length) q.mx = mx; else delete q.mx; delete q.fg; if (!E.dash) { var F = blkFigsNow(q); if (F && q.from) q.fg = F; } E.changed = true; }); return; }
      if (k === "c1") { colourEdit(function () { var t = o.cancel ? "" : tokOf(v); if (t === "brand") delete q.c1; else if (t) q.c1 = t; E.changed = true; }, o); }
    }
    function bkMenuRow(key, label, id, list, now) {
      return { ctl: "custom", key: "bk." + key, label: label, make: function (ctx, paint) {
        var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: id, "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
        b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; } var x = bkNow(); if (!x) return; var cur = now(x);
          menuAt(list(x).map(function (it) { return { k: id + "-" + it[0], t: it[1], key: !!it[3], ic: it[2] || null, s: cur === it[0] ? "✓" : "", fn: function () { ctx.set("bk." + key, it[0]); } }; }), b, { kind: id }); });
        paint(function () { var x = bkNow(), it = x ? list(x).filter(function (y) { return y[0] === now(x); })[0] : null; nm.textContent = it ? (it[3] ? it[1] : T(it[1])) : ""; if (it && it[3]) nm.setAttribute("translate", "no"); else nm.removeAttribute("translate"); b.setAttribute("aria-label", colon(T(label), nm.textContent)); });
        return b; } };
    }
    // its speed (plan step LD1; the owner's observation 162: "one line, presets Slow, Normal, Fast and the time it takes"): the row says
    // the preset and the seconds of the whole play; where it walks through months or stages, the seconds of each stand in its short
    // list (the three presets, each with the time it takes) and on hover (WF5's 4874, the owner's "Per-month time in menu": in French
    // the three parts did not fit the row). A block wiped by hand has no speed; one a controller drives follows that controller
    function bkSecs(v) { return (Math.round(v * 10) / 10) + " s"; }
    function bkSpeedOf(x) { return BLK.speed(x, blkFigsNow(x) || x.fg || BLK.sample(x.bk)); }
    function bkSpeedPer(S, s) { return S.n && s ? bkSecs(Math.round(s / S.n * 100) / 100) + " " + T(S.unit === "month" ? "a month" : "a stage") : ""; }
    function bkSpeedSaid(x) {
      var S = bkSpeedOf(x);
      if (!S.can) return T("Follows its controller");
      if (!S.s) return T("Stands still");
      return T(bkSpeedName(S.preset)) + " · " + bkSecs(S.s);
    }
    function bkSpeedName(p) { return { slow: "Slow", normal: "Normal", fast: "Fast" }[p] || "Its own time"; }
    function bkSpeedRow() {
      return { ctl: "custom", key: "bk.sp", label: "Speed", when: function () { var x = bkNow(); return !!x && !!BLK.mo(x.bk); }, make: function (ctx, paint) {
        var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-bk-sp", "aria-haspopup": "menu", title: T("How long its play takes") }), nm = el("span", { class: "pn-cv ed-trn" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
        b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; } var x = bkNow(); if (!x) return; var S = bkSpeedOf(x); if (!S.can) { say("A controller drives this block: its time is the controller's."); return; }
          menuAt(BLK.SPEEDS.map(function (p) { var s = BLK.secs(x.bk, p), per = bkSpeedPer(S, s); return { k: "ed-bk-sp-" + p, t: T(bkSpeedName(p)) + " · " + bkSecs(s) + (per ? " · " + per : ""), key: true, s: S.preset === p ? "✓" : "", fn: function () { ctx.set("bk.sp", p); } }; }), b, { kind: "ed-bk-sp" }); });
        paint(function () { var x = bkNow(), S = x ? bkSpeedOf(x) : null, per = S && S.can ? bkSpeedPer(S, S.s) : ""; nm.textContent = x ? bkSpeedSaid(x) : ""; b.setAttribute("aria-label", colon(T("Speed"), nm.textContent)); b.title = T("How long its play takes") + (per ? " · " + per : ""); });
        return b; } };
    }
    // ---- the design options of every living block (plan step LO1; the owner's observation 163: "make sure each of these has the
    // capability to change the color, control the speed, and has more options for the user to change the design"; "Always show ... only
    // the relevant ... so that the user does not pick and choose wrong options"). Seven more cards under the Block card, each row a value
    // of the block cleaned by the blocks' own rule (`bkSet`: PORTAL.blocks.own), each shown only where the block's kind takes it
    // (PORTAL.blocks.fits): a card with no row for the kind is not shown. On a slide and on a dashboard's tile alike.
    function bkF(x) { return blkFigsNow(x) || x.fg || BLK.sample(x.bk); }
    function bkMems(x) { return BLK.members(x, BLK.shaped(x, bkF(x))); }
    function bkMem(x) { var ms = bkMems(x); return ms.indexOf(E.bkMem) >= 0 ? E.bkMem : ms[0] || ""; }
    function bkSet(q, patch, lo) {
      bkEdit(q, function () {
        Object.keys(patch).forEach(function (k) { if (patch[k] == null || patch[k] === "") delete q[k]; else q[k] = patch[k]; });
        var b = BLK.own(q) || {}; BLK.DESIGN.forEach(function (k) { delete q[k]; if (b[k] !== undefined) q[k] = b[k]; });
        E.changed = true;
      }, lo);
    }
    function bkGetD(q, k) {
      var m;
      if (k === "sty") return BLK.styleOf(q);
      if (k === "as") return q.as || (BLK.AS[q.bk] || [""])[0];
      if (k === "pl") return q.pl || "one"; if (k === "hi") return q.hi || ""; if (k === "cr") return q.cr || "none";
      if (k === "cv") return q.cv || BLK.ruled(q, BLK.shaped(q, bkF(q))).at;
      if (k === "ln" || k === "lv" || k === "lp" || k === "lt") return q[k] !== 0;
      if (k === "lz") return q.lz || "m"; if (k === "lw") return q.lw || "page";
      if (k === "tn") return q.tn || 0; if (k === "ot") return !!q.ot; if (k === "or") return q.or || "data";
      if (k === "sq") return q.sq || (q.bk === "rings" ? "tog" : "seq"); if (k === "hd") return q.hd || "none";
      if (k === "rd" || k === "tk" || k === "gp") return q[k] || "std"; if (k === "bg") return q.bg || "none";
      if (k === "gh" || k === "vw" || k === "sy") return !!q[k]; if (k === "en") return q.en || "none";
      if (k === "cmp") return q.cmp || "none"; if (k === "cs") { var C9 = BLK.cmpOf(q, bkF(q)); return String(C9.can ? BLK.sideOf(q, bkF(q), null) : 0); }
      if (k === "spt") return q.stp ? q.stp.t : ""; if (k === "spr") return q.stp ? q.stp.r : "on";
      if (k === "mem") return bkMem(q);
      if (k === "mcc") { m = bkMem(q); var c = q.mc && q.mc[m]; return E.dash ? (c && /^#/.test(c) ? c : bkGet(q, "c1")) : C.ink(c || q.c1 || "brand", pal()); }
      if ((m = /^n([tao])(\d)$/.exec(k))) { var n = (q.nt || [])[+m[2]]; return m[1] === "t" ? (n ? n.t : "") : m[1] === "a" ? (n ? n.at : 1) : (n && n.to) || ""; }
      return undefined;
    }
    function bkPutD(q, k, v, o) {
      o = o || {}; var lo = { burst: true, quiet: !!o.live }, m, P1 = {};
      if (k === "sty") { var S = BLK.styled(q, v); if (S) bkSet(q, S); return true; }
      if (["as", "pl", "cr", "lz", "lw", "or", "sq", "hd", "rd", "tk", "gp", "bg", "en"].indexOf(k) >= 0) { P1[k] = ["none", "std", "one", "m", "page", "data"].indexOf(v) >= 0 ? null : v; bkSet(q, P1); return true; }
      if (k === "hi") { bkSet(q, { hi: v || null }); return true; }
      if (k === "cv") { var cv = bkAuto(q, "cv", v, o); if (cv !== undefined && !(cv == null && q.cv == null)) { bkSet(q, { cv: cv }, lo); if (o.live && E.panel) E.panel.paint(); } return true; }
      if (k === "ln" || k === "lv" || k === "lp" || k === "lt") { P1[k] = v ? null : 0; bkSet(q, P1); return true; }
      if (k === "tn") { bkSet(q, +v > 0 ? { tn: +v } : { tn: null, ot: null, otn: null }); return true; }
      if (k === "ot") { bkSet(q, { ot: v ? 1 : null, otn: v ? T("Other") : null }); return true; }
      if (k === "gh" || k === "vw" || k === "sy") { P1[k] = v ? 1 : null; bkSet(q, P1); return true; }
      if (k === "cmp") { bkSet(q, { cmp: v === "yr" || v === "ms" ? v : null, cs: null }); if (v !== "ms" && !BLK.MX[q.bk] && q.mx) bkEdit(q, function () { delete q.mx; delete q.fg; if (!E.dash) { var F9 = blkFigsNow(q); if (F9 && q.from) q.fg = F9; } E.changed = true; }, { burst: true }); return true; }      // LO2: its Compare switch
      if (k === "cs") { var C8 = BLK.cmpOf(q, bkF(q)); bkSet(q, { cs: C8.can && +v !== C8.def ? 1 : null }); return true; }
      if (k === "spt") { if (!o.live) { var st = String(v || "").replace(/\s+/g, " ").trim(); bkSet(q, { stp: st ? { t: st, r: q.stp ? q.stp.r : "on" } : null }); } return true; }
      if (k === "spr") { if (q.stp) bkSet(q, { stp: { t: q.stp.t, r: v } }); return true; }
      if (k === "mem") { E.bkMem = String(v); if (E.panel) E.panel.paint(); return true; }
      if (k === "mcc") {
        var mem = bkMem(q); if (!mem) return true;
        if (E.dash) { var hx = String(v || "").toUpperCase(); if (o.cancel || !/^#[0-9A-F]{6}$/.test(hx)) return true; var mc = Object.assign({}, q.mc || {}); mc[mem] = hx; bkSet(q, { mc: mc }, lo); return true; }
        colourEdit(function () { var t = o.cancel ? "" : tokOf(v); if (!t) return; var mc2 = Object.assign({}, q.mc || {}); mc2[mem] = t; q.mc = mc2; E.changed = true; }, o); return true;
      }
      if (k === "mc0") { var mem0 = bkMem(q), mc3 = Object.assign({}, q.mc || {}); delete mc3[mem0]; bkSet(q, { mc: Object.keys(mc3).length ? mc3 : null }); return true; }
      if ((m = /^n([tao])(\d)$/.exec(k))) {
        var i = +m[2], nt = (q.nt || []).map(function (x) { return Object.assign({}, x); });
        if (m[1] === "t") { if (o.live) return true; var tx = String(v || "").replace(/\s+/g, " ").trim(); if (tx) { if (nt[i]) nt[i].t = tx; else nt.push({ t: tx, at: 1 }); } else if (nt[i]) nt.splice(i, 1); else return true; }
        else if (!nt[i]) return true; else if (m[1] === "a") nt[i].at = +v; else if (v) nt[i].to = String(v); else delete nt[i].to;
        bkSet(q, { nt: nt.length ? nt : null }); return true;
      }
      return false;
    }
    // a member's picture: an icon of the one picker, or a picture of one's own made small (96 pixels a side) and kept with the block
    function bkPic(q, mem, val) { var pc = Object.assign({}, q.pic || {}); if (val) pc[mem] = val; else delete pc[mem]; bkSet(q, { pic: Object.keys(pc).length ? pc : null }); }
    function bkPicFile(mem) {
      bringIn({ from: "block", makes: ["pic"], done: function (f) {
        if (f) P.pictures.take(f, "block").then(function (g) { var x = bkNow(); if (x) { bkPic(x, mem, { src: g.src }); say("Its picture stands by its name."); } }, function (e) { say(T(e.message)); });
      } });
    }
    function bkMoments(x) {
      var F = bkF(x), b = BLK.beats(x, F);
      if (b.unit === "month" && F.names.length > 1) return F.names.map(function (n, i) { return [Math.round(i / (F.names.length - 1) * 1000) / 1000, n, null, 1]; });
      return [[0, "At the start"], [0.25, "A quarter in"], [0.5, "Halfway"], [0.75, "Three quarters in"], [1, "At the end"]];
    }
    function bkNear(list, v) { var best = list[0]; list.forEach(function (it) { if (Math.abs(it[0] - v) < Math.abs(best[0] - v)) best = it; }); return best ? best[0] : v; }
    function bkStyleShot(name) {
      return function () {
        var x = bkNow(); if (!x || !C.blkDraw) return null;
        var q = Object.assign({ k: "blk", id: "ed-bks-" + name, x: 0, y: 0 }, BLK.own(x) || { bk: x.bk }), S = BLK.styled(x, name) || {};
        Object.keys(S).forEach(function (k) { if (S[k] == null) delete q[k]; else q[k] = S[k]; });
        delete q.nt; delete q.stp; delete q.en; delete q.fg; delete q.pic; q.lt = 0; q.ln = 0; q.lv = 0; q.lp = 0; q.w = 2.2; q.h = 1.1;      // its shapes alone, small: the look is what it shows
        var n = el("span", { class: "cv-blk ed-bkst", "data-sty": name, style: "display:block;position:relative;width:100%;height:100%" }); try { C.blkDraw(n, q, bkF(x), blkPal()); } catch (e) { return null; }
        return n;
      };
    }
    // the short choices of a block's cards are icons of the house's one icon set (PORTAL.icons), each named on hover with its hint and to a
    // screen reader by its word, in every language (WF5, decision 4866: the owner's "Icons for the choices"; French words were cut in rows
    // of three or four words); a choice given as [name, weight] is drawn at that weight (Thickness)
    function bkIc(name, w) { return function () { if (!P.icons || !P.icons.node) return null; var e = P.icons.node({ name: name, weight: w || 1.8 }, { still: true }); e.style.strokeWidth = String(w || 1.8); return e; }; }
    function bkSeg(row, ics) { row.tiles = true; row.named = true; row.opts = row.opts.map(function (o, i) { var c = ics[i]; return [o[0], o[1], Array.isArray(c) ? bkIc(c[0], c[1]) : bkIc(c), o[3]]; }); return row; }
    function blkDesign() {
      var BK_AS = { bars: "Bars", lolly: "Lollipops", bands: "Bands", lines: "Lines", dial: "Dial", bar: "Bar", cols: "Columns", dots: "Dots", flags: "Flags", bubbles: "Bubbles", rings: "Rings", ring: "Ring", row: "Row", grid: "Grid", tube: "Tube", flaps: "Flaps", plain: "Plain", rows: "Rows", sankey: "Sankey", glass: "Glass", squares: "Squares", coins: "Coins" };
      var BK_STY = { clean: "Clean", bold: "Bold", outline: "Outline", soft: "Soft", hand: "Hand-drawn" };
      var fit = function (key, more) { return function () { var x = bkNow(); return !!x && BLK.fits(x.bk, key) && (!more || !!more(x)); }; };
      var any = function (keys) { return function () { var x = bkNow(); return !!x && keys.some(function (k) { return BLK.fits(x.bk, k); }); }; };
      var memRow = function (id) { return Object.assign(bkMenuRow("mem", "Member", id, function (x) { return bkMems(x).map(function (n) { return [n, n, null, 1]; }); }, function (x) { return bkMem(x); }), { when: function () { var x = bkNow(); return !!x && bkMems(x).length > 0 && (id === "ed-bk-mem" ? BLK.fits(x.bk, "mc") : BLK.fits(x.bk, "pic")); } }); };
      var noteRows = function (i) {
        var has = function () { var x = bkNow(); return !!x && !!(x.nt || [])[i]; }, room = function () { var x = bkNow(); return !!x && (x.nt || []).length >= i; };
        return [{ ctl: "text", key: "bk.nt" + i, label: i ? "Another note" : "Note", id: "ed-bk-nt" + i, max: BLK.LIM.note, when: room, place: function () { return T("A few words, shown at its moment"); } },
          Object.assign(bkMenuRow("na" + i, "Shown", "ed-bk-na" + i, function (x) { return bkMoments(x); }, function (x) { return bkNear(bkMoments(x), bkGetD(x, "na" + i)); }), { when: has }),
          Object.assign(bkMenuRow("no" + i, "Pinned to", "ed-bk-no" + i, function (x) { return [["", "The block"]].concat(bkMems(x).map(function (n) { return [n, n, null, 1]; })); }, function (x) { return bkGetD(x, "no" + i); }), { when: has })];
      };
      return [
        { id: "blks", title: "Style", when: function () { return !!bkNow(); }, summary: function () { var x = bkNow(), s = x ? BLK.styleOf(x) : ""; return x ? T(BK_STY[s] || "Your own") : ""; }, rows: [
          { ctl: "seg", key: "bk.sty", label: "Style", id: "ed-bk-sty", tiles: true, opts: BLK.STYLES.map(function (s) { return [s, BK_STY[s], bkStyleShot(s), BK_STY[s]]; }) },
          Object.assign(bkMenuRow("as", "Drawn as", "ed-bk-as", function (x) { return (BLK.AS[x.bk] || []).map(function (a) { return [a, BK_AS[a]]; }); }, function (x) { return bkGetD(x, "as"); }), { when: fit("as") }),
          { ctl: "button", key: "bk.keep", label: "New blocks", id: "ed-bk-keep", icon: IC.brush || IC.star, words: "Start like this one", hint: T("New blocks start with this look"), act: function () { var x = bkNow(); if (!x) return; var p = prefs(); p.bklook = BLK.look(x); prefsPut(p); say("New blocks start with this look."); } }] },
        { id: "blkc", title: "Colours", when: any(["pl", "cr"]), rows: [
          Object.assign(bkMenuRow("pl", "Palette", "ed-bk-pl", function () { return [["one", "One colour"], ["theme", "The theme's colours"], ["tints", "Shades of its colour"]]; }, function (x) { return bkGetD(x, "pl"); }), { when: fit("pl") }),
          Object.assign(bkMenuRow("hi", "Stands out", "ed-bk-hi", function (x) { return [["", "None"]].concat(bkMems(x).map(function (n) { return [n, n, null, 1]; })); }, function (x) { return bkGetD(x, "hi"); }), { when: fit("hi", function (x) { return !x.cr; }) }),
          Object.assign(bkMenuRow("cr", "By a rule", "ed-bk-cr", function (x) { return [["none", "None"]].concat(BLK.fits(x.bk, "hi") ? [["top", "The largest stands out"]] : []).concat([["tg", "Good from a figure on"]]); }, function (x) { return bkGetD(x, "cr"); }), { when: fit("cr") }),
          { ctl: "num", big: "typed", key: "bk.cv", label: "The figure", id: "ed-bk-cv", none: true, min: 0, max: BLK.LIM.tg[1], step: 1, dec: 2, when: fit("cr", function (x) { return x.cr === "tg"; }) },
          memRow("ed-bk-mem"),
          bkColourRow("mcc", "Its colour", "ed-bk-mcc", fit("mc", function (x) { return bkMems(x).length; }), function (x) { return x.mc && x.mc[bkMem(x)]; }, function () { return "The palette's"; }),      // the one colour control (step AF-E1)
          { ctl: "button", key: "bk.mc0", label: "Its colour", id: "ed-bk-mc0", words: "Back to the palette", when: function () { var x = bkNow(); return !!x && !!x.mc && !!x.mc[bkMem(x)]; }, act: function () { var x = bkNow(); if (x) bkPutD(x, "mc0"); } }] },
        { id: "blkl", title: "Labels and figures", when: function () { return !!bkNow(); }, rows: [
          { ctl: "switch", key: "bk.lt", words: "Title", id: "ed-bk-lt" },
          { ctl: "switch", key: "bk.ln", words: "Names", id: "ed-bk-ln", when: fit("ln") },
          { ctl: "switch", key: "bk.lv", words: "Figures", id: "ed-bk-lv", when: fit("lv") },
          { ctl: "switch", key: "bk.lp", words: "Shares and targets", id: "ed-bk-lp", when: fit("lp") },
          { ctl: "switch", key: "bk.sy", words: "Says itself in a sentence", id: "ed-bk-sy", when: fit("sy") },
          bkSeg({ ctl: "seg", key: "bk.lz", label: "Words", id: "ed-bk-lz", opts: [["s", "Small", null, "Smaller words"], ["m", "Normal", null, "Words at their own size"], ["l", "Large", null, "Larger words"]] }, ["a-arrow-down", "type", "a-arrow-up"]),
          bkSeg({ ctl: "seg", key: "bk.lw", label: "Figures as", id: "ed-bk-lw", when: fit("lw", function (x) { return x.lv !== 0; }), opts: [["page", "As their page writes them", null, null], ["short", "Short: 1.2k, 3.4M", null, null], ["whole", "Whole numbers", null, null]], short: { page: "As its page", short: "Short", whole: "Whole\u2060" } }, ["file-digit", "minimize-2", "decimals-arrow-left"])] },
        { id: "blkm", title: "Members", when: any(["tn", "pic"]), rows: [
          Object.assign(bkMenuRow("tn", "Shows", "ed-bk-tn", function () { return [[0, "All of them"], [3, "The 3 largest"], [5, "The 5 largest"], [8, "The 8 largest"], [10, "The 10 largest"]]; }, function (x) { return bkGetD(x, "tn"); }), { when: fit("tn") }),
          { ctl: "switch", key: "bk.ot", words: "The rest as one", id: "ed-bk-ot", when: fit("tn", function (x) { return x.tn; }) },
          Object.assign(bkMenuRow("or", "Order", "ed-bk-or", function () { return [["data", "As in the figures"], ["big", "Largest first"], ["small", "Smallest first"]]; }, function (x) { return bkGetD(x, "or"); }), { when: fit("tn") }),
          memRow("ed-bk-pmem"),
          { ctl: "custom", key: "bk.pic", label: "Its picture", when: fit("pic", function (x) { return bkMems(x).length; }), make: function (ctx, paint) {
            var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-bk-pic", "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
            b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; } var x = bkNow(); if (!x) return; var mem = bkMem(x);
              menuAt([{ k: "ed-bk-pic-ic", t: T("An icon"), key: true, fn: function () { if (P.icons && P.icons.open) P.icons.open({ value: { name: (x.pic && x.pic[mem] && x.pic[mem].ic) || "user" }, theme: iconThemeCols(), from: b }).then(function (rr) { var x3 = bkNow(); if (rr && rr.name && x3) bkPic(x3, mem, { ic: rr.name }); }); } },
                { k: "ed-bk-pic-up", t: T("A picture of your own"), key: true, fn: function () { bkPicFile(mem); } },
                { k: "ed-bk-pic-no", t: T("No picture"), key: true, s: x.pic && x.pic[mem] ? "" : "✓", fn: function () { var x3 = bkNow(); if (x3) bkPic(x3, mem, null); } }], b, { kind: "ed-bk-pic" }); });
            paint(function () { var x = bkNow(), pc = x && x.pic ? x.pic[bkMem(x)] : null; nm.textContent = T(pc ? (pc.ic ? "An icon" : "A picture of your own") : "No picture"); b.setAttribute("aria-label", colon(T("Its picture"), nm.textContent)); });
            return b; } }] },
        { id: "blkf", title: "Shape", when: function () { return !!bkNow(); }, rows: [
          bkSeg({ ctl: "seg", key: "bk.rd", label: "Corners", id: "ed-bk-rd", when: fit("rd"), opts: [["sq", "Sharp", null, "Square corners"], ["std", "Normal", null, "Its own corners"], ["rnd", "Curved", null, "Round ends"]] }, ["square", "squircle", "pill"]),
          bkSeg({ ctl: "seg", key: "bk.tk", label: "Thickness", id: "ed-bk-tk", when: fit("tk"), opts: [["thin", "Thin", null, "Thin lines"], ["std", "Normal", null, "Its own thickness"], ["thick", "Thick", null, "Thick lines"]] }, [["minus", 1], ["minus", 2], ["minus", 3]]),
          bkSeg({ ctl: "seg", key: "bk.gp", label: "Gaps", id: "ed-bk-gp", when: fit("gp"), opts: [["tight", "Tight", null, "Close together"], ["std", "Normal", null, "Its own gaps"], ["wide", "Wide", null, "Far apart"]] }, ["align-horizontal-justify-center", "align-horizontal-space-around", "align-horizontal-space-between"]),
          bkSeg({ ctl: "seg", key: "bk.bg", label: "Background", id: "ed-bk-bg", opts: [["none", "None", null, "No background of its own"], ["card", "Card", null, "A card with a fine line"], ["tint", "Tint", null, "A soft tint"]] }, ["square-dashed", "rectangle-horizontal", "paint-bucket"])] },
        { id: "blkp", title: "Motion style", when: any(["sq", "hd", "en"]), rows: [
          bkSeg({ ctl: "seg", key: "bk.sq", label: "Its parts", id: "ed-bk-sq", when: fit("sq"), opts: [["seq", "One by one", null, "One after another"], ["tog", "Together", null, "All at once"]] }, ["list-ordered", "layers"]),
          bkSeg({ ctl: "seg", key: "bk.hd", label: "At its end", id: "ed-bk-hd", when: fit("hd"), opts: [["none", "No pause", null, "It ends as its time ends"], ["short", "Brief", null, "A short pause at its end"], ["long", "Lasting", null, "A long pause at its end"]] }, ["timer-off", "timer", "hourglass"]),
          Object.assign(bkMenuRow("en", "Comes in", "ed-bk-en", function () { return [["none", "At once"], ["wait", "Waits for a click"], ["curtain", "A curtain drawn aside"], ["guess", "A guess first"], ["flip", "A card turned over"]]; }, function (x) { return bkGetD(x, "en"); }), { when: fit("en") }),
          { ctl: "switch", key: "bk.vw", words: "Plays as it comes into view", id: "ed-bk-vw", when: function () { var x = bkNow(); return !!x && BLK.fits(x.bk, "vw"); } }] },      // on a slide too (step AF-E1)
        { id: "blkn", title: "Notes and stamp", when: function () { return !!bkNow(); }, rows: [
          { ctl: "switch", key: "bk.gh", words: "The period before, faint behind", id: "ed-bk-gh", when: fit("gh") }]
          .concat(noteRows(0), noteRows(1), noteRows(2), [
          { ctl: "text", key: "bk.spt", label: "Stamp", id: "ed-bk-spt", max: BLK.LIM.stamp, place: function () { return T("A word or two: Record"); } },
          Object.assign(bkMenuRow("spr", "Stamped", "ed-bk-spr", function () { return [["on", "Always"], ["tg", "When the target is reached"], ["rec", "When the last month is the best"]]; }, function (x) { return bkGetD(x, "spr"); }), { when: function () { var x = bkNow(); return !!x && !!x.stp; } })]) }];
    }
    // ---- a block's figures changed as a chart's are (the owner's observation 200: "I don't have options to change the filters or the
    // dimensions ... Follow the same principles as any other chart that gets added ... Use the same codebase and logic, but only give
    // users options that are relevant for this kind of living block"; for every kind). The engine's own option rows of the block's
    // description (`opts`, set by `put`, exactly as a chart's cards: `chOptRows`), only the ones a block reads: what it counts (its
    // measure, what it is divided by), what it is grouped by (a second grouping where its kind reads one) and every filter of its own
    // (any column, several at once). No rule of a chart stands here; the Figures row still opens the chart's own window.
    function bkAbout(q) {                                              // the block as it stands, its page's engine and that page's data (plan step PF1: nothing by the clock)
      var e = q && q.from && q.kpi ? chEng(q.from) : null, sig = q ? JSON.stringify([q.id, q.from, q.kpi || null, q.name || ""]) : "", dat = e && e.print ? e.print() : null, M = E.bkMemo;
      if (M && M.sig === sig && M.e === e && M.dat === dat && dat) return M.v;
      var a = null, o = null; try { a = e && e.about ? e.about({ id: q.id, kpi: q.kpi, name: q.name }) : null; o = a && a.d && e.opts ? e.opts(a.d, { box: true }) : null; } catch (x) { a = null; o = null; }
      var v = { e: e, a: a, d: a && a.d, o: o }; E.bkMemo = { sig: sig, e: e, dat: dat, v: v }; return v;
    }
    function bkORow(q, k) { var O = bkAbout(q).o, hit = null; if (O) O.secs.forEach(function (s) { s.rows.forEach(function (r) { if (r.k === k) hit = r; }); }); return hit; }
    function bkOFits(bk, k) {                                         // which of the engine's rows a kind of block reads
      var solo = bk === "count" || bk === "icons" || bk === "thermo";
      if (k === "m" || k === "per" || k === "ap" || k.indexOf("f.") === 0) return true;
      if (k === "dim.0") return !solo; if (k === "dim.add") return bk === "flow" || bk === "tree" || bk === "pyr" || bk === "mosaic" || bk === "burst";      // a pyramid's split (plan step L7)
      return false;
    }
    function bkSig(q) { var O = q ? bkAbout(q).o : null; return O ? O.secs.map(function (s) { return s.rows.filter(function (r) { return bkOFits(q.bk, r.k); }).length; }).join(",") + ":" + q.bk : "-"; }
    function blkFigCards() {
      var x = bkNow(), O = x ? bkAbout(x).o : null; if (!O) return [];
      var out = [];
      O.secs.forEach(function (sc) {
        var mine = sc.rows.filter(function (r) { return bkOFits(x.bk, r.k); }).map(function (r) { var c = {}; Object.keys(r).forEach(function (k) { c[k] = r[k]; }); c.off = false; return c; }); if (!mine.length) return;      // (a column's long name stands whole over its filter since step PN2c: no name is cut in the new form)
        var rows = chOptRows({ rows: mine }, function (k) { var y = bkNow(); return y ? bkORow(y, k) : null; }, "bk.o.", "ed-bk-o-");
        rows.forEach(function (r, i) { var k = mine[i].k; r.when = function () { var y = bkNow(), rr = y ? bkORow(y, k) : null; return !!rr && !rr.off && bkOFits(y.bk, k); }; });
        out.push({ id: "blko-" + sc.id, title: sc.title, fold: !!sc.fold, when: function () { var y = bkNow(); return !!y && !!bkAbout(y).o; }, rows: rows });
      });
      return out;
    }
    function bkOPut(q, k, v, o) {
      var A = bkAbout(q); if (!A.e || !A.d || !A.e.put) return;
      var r1 = A.e.put(A.d, k, v);
      if (!r1 || r1.why || !r1.d) { say((r1 && r1.why) || "This block cannot be shown that way."); if (E.panel) E.panel.paint(); return; }
      var why = A.e.fits ? A.e.fits(r1.d) : ""; if (why) { say(why); if (E.panel) E.panel.paint(); return; }
      var lay = E.dash ? null : blkTitles(q);
      bkEdit(q, function () { if (lay) lay(r1.d, A.e); q.kpi = r1.d; delete q.fg; delete q.pa; delete q.pb; if (!E.dash) { var F = blkFigsNow(q); if (F && q.from) q.fg = F; } E.changed = true; }, { burst: true });
      E.bkMemo = null; if (!E.dash) paintPanel(); else if (E.panel) E.panel.paint();
    }
    // L7's and L8's rows (plan steps L7 and L8): the months a block compares, its two members, the measures of its page
    function bkSidesAre(w) { return function () { var x = bkNow(); return !!x && BLK.SIDES[x.bk] === w; }; }
    function bkTwoMonths() { var x = bkNow(); if (!x || !BLK.PAIRS[x.bk] || x.bk === "wipe" || x.sd === "ms") return false; var F = bkF(x); return F.months.length > 1 && !(x.bk === "pyr" && F.to); }
    function bkSideList(x) { var F = bkF(x); return F.rows.map(function (r) { return [r.n, r.n, null, 1]; }); }
    function bkMeasures(x, not) { var A = bkAbout(x).a, m = x.kpi && x.kpi.m; return A && A.measures ? A.measures.filter(function (z) { return z[0] !== m && z[0] !== not; }).map(function (z) { return [z[0], z[1], null, 1]; }) : []; }
    function blkCard() {
      var is = function (bk) { return function () { var x = bkNow(); return !!x && x.bk === bk; }; };
      var card = { id: "blk", title: "Block", summary: function () { var x = bkNow(); return x ? T(BLK.called(x)) + " · " + blkSaid(x) : ""; }, rows: [
        bkMenuRow("bk", "Kind", "ed-bk-kind", function (x) { return BLK.KINDS.map(function (k) { return [k, x && k === x.bk ? BLK.called(x) : BLK.NAMES[k], BK_IC[k]]; }); }, function (x) { return x.bk; }),
        { ctl: "custom", key: "bk.figs", label: "Figures", make: function (ctx, paint) {
          var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-bk-figs", title: T("Its figures: a measure, a grouping, the months, chosen as a chart's") }), nm = el("span", { class: "pn-cv ed-trn" }); b.appendChild(nm); b.appendChild(icon(IC.chart));
          b.addEventListener("click", function () { var x = bkNow(); if (x) blkFigures(x); });
          paint(function () { var x = bkNow(); nm.textContent = blkSaid(x); if (x && x.from) nm.setAttribute("translate", "no"); else nm.removeAttribute("translate"); b.setAttribute("aria-label", colon(T("Figures"), nm.textContent)); });
          return b; } },
        { ctl: "text", key: "bk.name", label: "Title", id: "ed-bk-name", max: 80, place: function () { var x = bkNow(), F = x ? blkFigsNow(x) || x.fg : null; return F ? F.m + (F.by ? " · " + F.by : "") : ""; } },
        { ctl: "num", key: "bk.top", label: "Bars", id: "ed-bk-top", min: BLK.LIM.top[0], max: BLK.LIM.top[1], step: 1, dec: 0, when: is("race") },
        // "Shows" in words (plan step L6, the fix L5 found: its buttons were icon-only with no icons, so they showed empty)
        bkSeg({ ctl: "seg", key: "bk.sh", label: "Shows", id: "ed-bk-sh", when: is("count"), opts: [["both", "Both", null, "The figure and the gauge"], ["fig", "Figure", null, "The figure alone"], ["gauge", "Gauge", null, "The gauge alone"]] }, ["circle-gauge", "hash", "gauge"]),
        { ctl: "num", big: true, key: "bk.tg", label: "Target", id: "ed-bk-tg", none: true, min: 0, max: BLK.LIM.tg[1], step: 1, dec: 2, when: function () { var x = bkNow(); return !!x && !!BLK.TARGET[x.bk] && !(x.bk === "count" && x.sh === "fig") && !(x.bk === "waffle" && bkF(x).rows.length); } },      // a waffle's target only where it counts the whole alone (plan step L9)
        // L5's own rows (plan step L5): a wheel's stages typed, a tree drawn as an organisation chart, an icon and how much each is worth
        { ctl: "text", key: "bk.dd", label: "By the date", id: "ed-bk-dd", max: 10, when: is("cdown"), place: function () { return T("A date: 2026-12-31"); } },      // the countdown's date (plan step L10)
        { ctl: "num", key: "bk.wp", label: "What if", unit: "%", id: "ed-bk-wp", min: -50, max: 50, step: 1, dec: 0, when: is("lever") },      // the lever's per cent, −50 to 50 as the dashboard's what-if (plan step L16)
        { ctl: "text", key: "bk.dd", label: "Since the date", id: "ed-bk-dds", max: 10, when: is("since"), place: function () { return T("A date: 2026-12-31"); } },      // days since a date typed; none: the last month past its threshold (plan step L15)
        { ctl: "text", key: "bk.st", label: "Stages", id: "ed-bk-st", max: 200, when: is("wheel"), place: function () { return T("From its figures, or typed with commas"); } },
        bkSeg({ ctl: "seg", key: "bk.ly", label: "Drawn as", id: "ed-bk-ly", when: is("tree"), opts: [["tree", "Tree", null, "Level by level, left to right"], ["org", "Org chart", null, "An organisation chart, top down"]], short: { org: "Org chart\u2060" } }, ["list-tree", "network"]),
        { ctl: "custom", key: "bk.ic", label: "Icon", when: function () { var x = bkNow(); return !!x && (x.bk === "icons" || x.bk === "shapef"); }, make: function (ctx, paint) {
          var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-bk-ic", title: T("Its icon, from the icons") }), nm = el("span", { class: "pn-cv ed-trn" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
          b.addEventListener("click", function () { var x = bkNow(); if (!x || !P.icons || !P.icons.open) return; P.icons.open({ value: { name: x.ic || "user" }, theme: iconThemeCols(), from: b }).then(function (r) { if (r && r.name) ctx.set("bk.ic", r.name); }); });
          paint(function () { var x = bkNow(), I = P.icons, w = x ? (I && I.label ? I.label(x.ic || "user") : "") || x.ic || "user" : ""; nm.textContent = w; nm.setAttribute("translate", "no"); b.setAttribute("aria-label", colon(T("Icon"), w)); });
          return b; } },
        { ctl: "num", big: "typed", key: "bk.per", label: "Each icon", id: "ed-bk-per", none: true, min: 0, max: BLK.LIM.tg[1], step: 1, dec: 2, when: is("icons") },
        { ctl: "num", big: "typed", key: "bk.per", label: "Each coin", id: "ed-bk-coin", none: true, min: 0, max: BLK.LIM.tg[1], step: 1, dec: 2, when: function () { var x = bkNow(); return !!x && x.bk === "coins" && x.as !== "bars"; } },      // L9: how much a coin is worth
        // L7's and L8's own rows (plan steps L7 and L8; the owner's observation 219): two months, two sides, a second and a third measure
        bkSeg({ ctl: "seg", key: "bk.sd", label: "Sides", id: "ed-bk-sd", when: bkSidesAre("mem"), opts: [["mem", "Two members", null, "The two largest, or two you choose"], ["ms", "Two measures", null, "Its measure against another, such as actual against budget"]] }, ["users", "scale"]),
        bkSeg({ ctl: "seg", key: "bk.sd", label: "Sides", id: "ed-bk-sdm", when: bkSidesAre("mo"), opts: [["mo", "Two months", null, "Two months of its figures"], ["ms", "Two measures", null, "Its measure against another, such as actual against budget"]] }, ["calendar-range", "scale"]),
        bkSeg({ ctl: "seg", key: "bk.sd", label: "Sides", id: "ed-bk-sds", when: bkSidesAre("sp"), opts: [["sp", "Its split", null, "Its second grouping, else two months"], ["ms", "Two measures", null, "Its measure against another, such as actual against budget"]] }, ["split", "scale"]),
        Object.assign(bkMenuRow("sa", "One side", "ed-bk-sa", function (x) { return bkSideList(x); }, function (x) { return BLK.sides(x, bkF(x)).map(function (s) { return s.n; })[0] || ""; }), { when: function () { var x = bkNow(); return !!x && BLK.SIDES[x.bk] === "mem" && x.sd !== "ms"; } }),
        Object.assign(bkMenuRow("sb", "Other side", "ed-bk-sb", function (x) { return bkSideList(x); }, function (x) { return BLK.sides(x, bkF(x)).map(function (s) { return s.n; })[1] || ""; }), { when: function () { var x = bkNow(); return !!x && BLK.SIDES[x.bk] === "mem" && x.sd !== "ms"; } }),
        Object.assign(bkMenuRow("mx0", "Against", "ed-bk-mx0", function (x) { return bkMeasures(x, ""); }, function (x) { return (x.mx || [])[0] || ""; }), { when: function () { var x = bkNow(); return !!x && !!BLK.SIDES[x.bk] && x.sd === "ms" && bkMeasures(x, "").length > 0; } }),
        // LO2's rows (plan step LO2): a Compare switch on any block (two periods, or its measure against another), the side that stands, and the way back to a chart
        Object.assign(bkMenuRow("cmp", "Compare", "ed-bk-cmp", function (x) { return [["none", "No switch"], ["yr", "Two periods"]].concat(BLK.own({ bk: x.bk, cmp: "ms" }).cmp && bkMeasures(x, "").length ? [["ms", "Two measures"]] : []); }, function (x) { return bkGetD(x, "cmp"); }), { when: function () { var x = bkNow(); return !!x && BLK.fits(x.bk, "cmp"); } }),
        Object.assign(bkMenuRow("mx0", "Against", "ed-bk-cmx", function (x) { return bkMeasures(x, ""); }, function (x) { return (x.mx || [])[0] || ""; }), { when: function () { var x = bkNow(); return !!x && x.cmp === "ms" && !BLK.SIDES[x.bk] && bkMeasures(x, "").length > 0; } }),
        Object.assign(bkMenuRow("cs", "Stands on", "ed-bk-cs", function (x) { var C7 = BLK.cmpOf(x, bkF(x)); return [["0", C7.a, null, 1], ["1", C7.b, null, 1]]; }, function (x) { return bkGetD(x, "cs"); }), { when: function () { var x = bkNow(); return !!x && !!x.cmp && BLK.cmpOf(x, bkF(x)).can; } }),
        { ctl: "custom", key: "bk.cmpw", label: "Compare", when: function () { var x = bkNow(); return !!x && !!x.cmp && !BLK.cmpOf(x, bkF(x)).can && !!BLK.cmpOf(x, bkF(x)).why; }, make: function (ctx, paint) {
          var nm = el("span", { class: "pn-cv ed-bkuse", id: "ed-bk-cmpw", role: "status" }); paint(function () { var x = bkNow(); nm.textContent = x ? T(BLK.cmpOf(x, bkF(x)).why) : ""; }); return nm; } },
        Object.assign(bkMenuRow("mx0", "Up", "ed-bk-up", function (x) { return [["", "Its change"]].concat(bkMeasures(x, "")); }, function (x) { return (x.mx || [])[0] || ""; }), { when: function () { var x = bkNow(); return !!x && (x.bk === "bubble" || x.bk === "spotlit" || x.bk === "corners"); } }),      // L11: a scatter's and four corners' up
        Object.assign(bkMenuRow("mx1", "Size", "ed-bk-size", function (x) { return [["", "The measure again"]].concat(bkMeasures(x, "")); }, function (x) { return (x.mx || [])[1] || ""; }), { when: function () { var x = bkNow(); return !!x && x.bk === "bubble"; } }),
        { ctl: "custom", key: "bk.use", label: "Uses", when: function () { var x = bkNow(); return !!x && x.bk === "bubble"; }, make: function (ctx, paint) {
          var nm = el("span", { class: "pn-cv ed-bkuse", id: "ed-bk-use", role: "status" }); paint(function () { var x = bkNow(), B2 = x ? BLK.bubbles(x, bkF(x)) : null; nm.textContent = B2 ? B2.use + (B2.more ? " · " + T(B2.more) : "") : ""; }); return nm; } },
        Object.assign(bkMenuRow("pa", "From", "ed-bk-fa", function (x) { return blkMonths(x).map(function (m) { return [m[0], m[1], null, 1]; }); }, function (x) { var F = bkF(x); return F.months[BLK.pairOf(x, F)[0]]; }), { when: bkTwoMonths }),
        Object.assign(bkMenuRow("pb", "To", "ed-bk-fb", function (x) { return blkMonths(x).map(function (m) { return [m[0], m[1], null, 1]; }); }, function (x) { var F = bkF(x); return F.months[BLK.pairOf(x, F)[1]]; }), { when: bkTwoMonths }),
        Object.assign(bkMenuRow("pa", "Before", "ed-bk-pa", function (x) { return blkMonths(x).map(function (m) { return [m[0], m[1], null, 1]; }); }, function (x) { var F = blkFigsNow(x) || x.fg || BLK.sample(x.bk); return F.months[BLK.pair(x, F)[0]]; }), { when: is("wipe") }),
        Object.assign(bkMenuRow("pb", "After", "ed-bk-pb", function (x) { return blkMonths(x).map(function (m) { return [m[0], m[1], null, 1]; }); }, function (x) { var F = blkFigsNow(x) || x.fg || BLK.sample(x.bk); return F.months[BLK.pair(x, F)[1]]; }), { when: is("wipe") }),
        bkColourRow("c1", "Colour", "ed-bk-c1", null, function (x) { return x.c1; }, bkInkNone),      // the one colour control (step AF-E1)
        bkSpeedRow(),
        // when it plays, the time driver's own three ways (L1): on a dashboard's tile since plan step LD1, on a slide since step AF-E1
        // (the same value its Motion card keeps there; a block a controller drives says so through its speed row)
        Object.assign(bkMenuRow("how", "Plays", "ed-bk-how", function () { return [["in", "On opening"], ["play", "On a click"], ["loop", "Again and again"]]; }, function (x) { return bkGet(x, "how"); }), { when: function () { var x = bkNow(); return !!x && !!BLK.mo(x.bk) && !!(x.mo && x.mo.by && x.mo.by.d === "time"); } }),
        { ctl: "button", key: "bk.chart", label: "Living block", id: "ed-bk-chart", icon: IC.blk || IC.chart, words: "Bring it to life", pressed: true, hint: T("Pressed: a click gives the chart it was back, with its settings"), when: function () { var x = bkNow(); return !!x && !!x.from && !!BLK.chartOf(x); }, act: function () { var x = bkNow(); if (x) blkChart(x); } },
        { ctl: "button", key: "bk.prev", label: "Preview", id: "ed-bk-prev", icon: IC.play, words: "Play", hint: T(E.dash ? "Play it here, from its start" : "Preview: this slide as it presents"), act: function () { if (E.dash) { try { O_DASH.api.blockPlay(); } catch (x) {} } else preview(); } }] };
      return card;
    }
