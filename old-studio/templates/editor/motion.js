    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: ctlAdd, ctlCan, ctlCard, ctlName, ctlOwn, ctlPut, ctls, easeIc, mcEdit, mcGet, mcOne, mcPut, moCan, moColour, moDrive, moEdit, moFor,
      moGet, moObj, moOne, moPeers, moPreview, moPut, moSig, moTidy, motionSec, ownSlide, slideIn, tileQ
    uses head.js: barKind, BY_IC, BY_W, C, CK_NAMES, CK_SIZE, colon, coreBuilt, coreOn, cv, E, edit, el, flush, histStep, IC, icon, look, MAXK, MAXW,
      MO, MO_IC, NS, O_DASH, P, pal, preview, SL, T, TOKN
    uses screen.js: paintStrip, paintTop, say, sayOwn
    uses dash.js: dashSaid, dashSay
    uses insert.js: addAt, isLine
    uses drawing.js: chAbout, isPlace
    uses gestures.js: inSlide
    uses typing.js: typeEnd
    uses steps.js: MENU, menuAt, menuShut
    uses forks.js: wfRows, wfSync
    uses looks.js: lkName, lkNow, lkTidy
    uses panel.js: colourEdit, fv, one1, sizeSec, tokName, tokOf
    uses dashpanel.js: dAbout, dashPanel, dFresh
    uses files.js: arrangeSec
    */
    // ---- things that follow a driver (plan step L1; the owner's observations 97 and 141: "an animation is values, never code: a driver
    // (what makes it move) x a follower (what moves) x a mapping (how one becomes the other)"; kept simple: "Motion is one card of the
    // Properties panel that exists, shut until wanted, with one line per choice... A thing comes alive in one or two clicks from a
    // preset"). On a slide of one's own alone: never on a theme's canvas, a page's layout, a cover or a closing, or a dashboard.
    // A controller (a slider, a dial, a play bar, chips) is placed by the insert bar's Controller chip (one chip with a menu of the
    // four: the bar has no room for four more) and is a thing of the slide like any other (moved, sized, removed, one Undo), with a card
    // of its own: its kind, its name, what it steps through (a range, values of its own, or a live chart's months) and where it starts.
    // A thing's Motion card: Driven by (a controller of the slide, a new slider placed with it, the pointer, time); Follows (each
    // property on or off, then one line each: from, to); Moves (Soft, Spring, Steady); Add what follows; Preview. Choosing a driver for a
    // thing that follows nothing fills what follows at once (the engine's preset: a figure counts, a live chart follows its month, any
    // other thing grows). Every rule is the motion engine's (PORTAL.motion: values, their cleaner, the mapping); nothing moves here
    // (Preview shows it, as steps and clicks do)
    // where each is allowed is the core engine's one table (plan step OL0: `coreOn`, its rows "motion", "ctl"); `ownSlide` and `moFits`
    // say what a slide's kinds of page and a thing are, the same on every surface. What is kept and tidied asks `moFits`, never the switch
    function ownSlide() { return E.mode === "slide" && !E.dk && !E.hero; }
    // ---- a dashboard's tile chosen (plan step OL-3; the owner's observations 247, 253 and 274: one code for both surfaces). The Motion
    // card and the When … then card are the slide's own, row for row: on a dashboard the thing they read and change is the tile, handed
    // by the dashboard's engine as the thing it is (`moveOf`: PORTAL.dmove.thing, marked `tile`), and what they change is put back
    // through the engine's doorway (`movePut`: cleaned by the same cleaners, one step of the dashboard's Undo). `moOne` the one thing
    // or tile chosen, `moPeers` the things or tiles there are, `moEdit` a change kept where the thing lives. A rule here asks what the
    // thing is (`q.tile`), never the surface. What the tile keeps of the steps (`shows`, `se`, `pk`) it carries too, laid on it by the
    // steps' adapter (`tileSteps`, editor/steps.js; plan step AF-B), so the slide's step makers read and change the same thing.
    // (both are read once for the tile as the screen last read it: `dAbout()` is a new value whenever the dashboard changed, so the
    // tile is measured and its neighbours gathered once a change, never at every painting of the pane)
    function tileQ() {
      if (!E.dash) return null; var A = dAbout(); if (!A) { E.tq = null; return null; }
      if (E.tq && E.tq.A === A) return E.tq.q;
      var q = null; try { q = O_DASH.api.moveOf(A.id); } catch (e) { q = null; }
      if (q) q.tile = 1; E.tq = { A: A, q: q, all: null }; return q;
    }
    function moOne() { return E.dash ? tileQ() : one1(); }      // on a dashboard what follows is the tile, also while its text, picture or table is in hand
    function moFor(q) { return tileQ() || q; }
    function moPeers() {
      if (!E.dash) return cv().objs || [];
      var me = tileQ(); if (me && E.tq.all) return E.tq.all;
      var l = []; try { l = O_DASH.api.moveAll() || []; } catch (e) { l = []; }
      l = l.map(function (x) { if (me && x.id === me.id) return me; x.tile = 1; return x; });
      if (me) E.tq.all = l; return l;
    }
    function moObj(id) { return moPeers().filter(function (x) { return x.id === id; })[0] || null; }
    function moEdit(fn, o) {
      var q = tileQ(); if (!q) return edit(fn, o);
      fn(); var ok = false; try { ok = O_DASH.api.movePut(q.id, { mo: q.mo || null, rc: q.rc || null, on: q.on || null }, { burst: !!(o && o.burst) }); } catch (e) { ok = false; }
      dFresh(); if (E.panel) E.panel.paint(); return ok;
    }
    function moColour(fn, o) { if (!tileQ()) return colourEdit(fn, o); if (o && o.cancel) { dFresh(); if (E.panel) E.panel.paint(); return; } moEdit(fn, { burst: true }); }
    function moPreview() { var q = tileQ(); if (!q) { preview(); return; } try { O_DASH.api.movePlay(q.id); } catch (e) {} }
    // a driver's words: a tile is on a dashboard, which opens and is scrolled, where a slide comes in (observation 253: "On opening")
    function byW(k, q) { return (q && q.tile && { "ptr:slide": "The pointer across the dashboard", "time:in": "Time, as it opens or comes into view" }[k]) || BY_W[k]; }
    function moFits(q) { return !!MO && !!q && (q.tile || ownSlide()) && q.of !== "theme" && !q.sp && !isPlace(q) && !isLine(q) && MO.can(q).length > 0; }
    function moCan(q) { return coreOn("motion") && moFits(q); }
    // (where a controller can stand is what the place is: a slide of one's own, or a grid of tiles that takes it as a tile, plan step
    // CT1; whether it is allowed there is the core engine's one question, `coreOn`)
    function tileHome() { return barKind() === "dash" && !!O_DASH && !!O_DASH.api && typeof O_DASH.api.ctlPut === "function"; }
    function ctlCan() { return !!MO && coreOn("ctl") && (ownSlide() || tileHome()); }
    function ctls() { return (moPeers() || []).filter(function (q) { return q.k === "ctl"; }); }
    // ---- a controller's card on both surfaces (plan step CT1; observation 274: one card): `mcOne` the controller chosen (a slide's
    // thing, or a dashboard's controller tile as the thing it is), `mcInfo` what its page offers it (asked once a change of the
    // dashboard, as `tileQ`), `mcEdit` a change kept where it lives (a tile: the engine's doorway `ctlPut`, one step of its Undo)
    function mcOne() { if (!E.dash) return one1(); var q = tileQ(); return q && q.k === "ctl" ? q : null; }
    function mcInfo() { var q = E.dash ? mcOne() : null; if (!q) return null; if (E.tq.ci === undefined) { try { E.tq.ci = O_DASH.api.ctlOf(q.id) || null; } catch (e) { E.tq.ci = null; } } return E.tq.ci; }
    function mcEdit(fn, o) {
      var q = E.dash ? mcOne() : null; if (!q) return edit(fn, o);
      fn(); var ob = {}; ["ck", "nm", "lo", "hi", "list", "at", "s", "lk", "at2", "lo2", "hi2", "nx", "ny", "sc", "wf"].forEach(function (k) { if (q[k] !== undefined) ob[k] = q[k]; });
      var ok = false; try { ok = O_DASH.api.ctlPut(q.id, { ob: ob, dv: q.dv || null }, { burst: !!(o && o.burst) }); } catch (e) { ok = false; }
      dFresh(); if (E.panel) E.panel.paint(); return ok;
    }
    function mcTilePut(vals, said) { var q = mcOne(), ok = false; if (!q) return; try { ok = O_DASH.api.ctlPut(q.id, vals, { said: said ? T(said) : "" }); } catch (e) { ok = false; } dFresh(); if (E.panel) E.panel.paint(); if (ok) dashSay(true); }      // what was chosen is said by the dashboard's own line
    // what a controller tile drives on its page (PORTAL.dctl): a month, a grouping's member, a measure's what-if, or nothing by itself
    function dvKey(d) { return !d ? "none" : d.d === "member" ? "g:" + d.g : d.d === "what" ? "w:" + d.m + (d.m2 ? "|" + d.m2 : "") : d.d === "span" ? "s:" + d.m : "month"; }
    function dvName(d, I) {
      if (!d) return T("Nothing by itself"); if (d.d === "month") return T("Month"); var mn = function (k) { var l9 = (I.measures || []).filter(function (x) { return x[0] === k; })[0]; return l9 ? l9[1] : k; };
      if (d.d === "span") return colon(T("Amounts"), mn(d.m));          // a range's window of a measure's amounts (plan step CT3)
      if (d.d === "what" && d.m2) return colon(T("What if"), mn(d.m) + " · " + mn(d.m2));      // a pad's two what-ifs (plan step CT6)
      var l = ((d.d === "member" ? I.dims : I.measures) || []).filter(function (x) { return x[0] === (d.d === "member" ? d.g : d.m); })[0]; return d.d === "what" ? colon(T("What if"), l ? l[1] : d.m) : l ? l[1] : d.g;
    }
    function dvMenu(q, from) {
      var I = mcInfo(); if (!I || !P.dctl) return; var cur = dvKey(q.dv), F = function (d) { return P.dctl.fits(q.ck, d); }, items = [];
      function it(k, t, ic, dv, key) { items.push({ k: "mc-dv-" + k.replace(/[^\w-]/g, "-"), t: t, key: !!key, raw: !!key, s: cur === k ? "✓" : "", ic: ic, fn: function () { mcTilePut({ dv: dv }, dv ? colon(T("It drives"), dvName(dv, I)) : "It drives nothing by itself."); } }); }
      if (F("month") && I.months > 1) it("month", "Month", MO_IC.month, { d: "month" });
      if (F("member") && (q.ck !== "chips" || coreOn("chipf"))) I.dims.forEach(function (d) { it("g:" + d[0], d[1], MO_IC.member || MO_IC.chips, { d: "member", g: d[0] }, true); });
      if (F("span")) { if (items.length) items.push(null); I.measures.forEach(function (m) { it("s:" + m[0], colon(T("Amounts"), m[1]), MO_IC.range, { d: "span", m: m[0] }, true); }); }      // a range: a window of amounts (CT3)
      if (F("what") && q.ck === "pad") { if (items.length) items.push(null); I.measures.forEach(function (m, i) { var m2 = I.measures[(i + 1) % I.measures.length]; it("w:" + m[0] + "|" + m2[0], colon(T("What if"), m[1] + " · " + m2[1]), MO_IC.pad, { d: "what", m: m[0], m2: m2[0] }, true); }); }      // a pad: two what-ifs (CT6)
      else if (F("what")) { if (items.length) items.push(null); I.measures.forEach(function (m) { it("w:" + m[0], colon(T("What if"), m[1]), MO_IC.count || MO_IC.slider, { d: "what", m: m[0] }, true); }); }
      if (items.length) items.push(null); it("none", "Nothing by itself", IC.none, null);
      menuAt(items, from, { kind: "mcdv" });
    }
    // "Drives" on a slide (step AF-G2; AU2 row 26, the owner's choice 326): the same row and menu; what it drives is the slide's page
    // filters, the view its charts of that page are drawn under (OL-3c's `pf`), kept as the filter chip's `fl` and laid by the one path
    // (PORTAL.chipf.lay) where the slide is read and presented; which kind may drive a month or a member is PORTAL.dctl.fits; a what-if
    // stays a dashboard's (a slide's chart keeps no levers)
    function sdvAll() { return P.chipf ? P.chipf.dims(moPeers() || [], function (pg) { var e = P.farWake ? P.farWake(pg) : null; return e && e.filt ? e.filt(null) : null; }, { month: true }) : []; }
    function sdvFits(q, d) { return !!P.dctl && P.dctl.fits(q.ck, d.dim === "month" ? "month" : "member") && (q.ck === "chips" ? coreOn("chipf") : coreOn("ctl")); }
    function sdvCan(q) { return !!q && !q.tile && !E.dash && ownSlide() && !q.lk && sdvAll().some(function (d) { return sdvFits(q, d); }); }
    function sdvName(q) { if (!q || !q.fl) return T("Nothing by itself"); if (q.fl[1] === "month") return T("Month"); var d = sdvAll().filter(function (y) { return y.pg === q.fl[0] && y.dim === q.fl[1]; })[0]; return d ? d.label : q.fl[1]; }
    function sdvPut(q, d) {
      if (!d) { var was = q.fl; if (!was) return; mcEdit(function () { ctlPut(q, { fl: null }); E.changed = true; }); say("It drives nothing by itself."); return; }
      var L = P.chipf.members(d.pg, d.dim, q.ck === "chips" ? P.chipf.MAX : q.ck === "drop" || q.ck === "list" ? P.chipf.LONG : P.chipf.LIST); if (L.length < (d.dim === "month" ? 2 : 1)) { say("This slide's charts have no grouping to filter by."); if (E.panel) E.panel.paint(); return; }
      var nm = d.dim === "month" ? T("Month") : d.label;
      mcEdit(function () { if (q.ck === "range") ctlPut(q, { fl: [d.pg, d.dim], src: null, lk: 0, list: L, at: Math.max(0, L.length - 6), at2: L.length - 1 }); else ctlPut(q, { fl: [d.pg, d.dim], src: null, lk: 0, list: [T("All")].concat(L), at: 0 }); q.nm = nm; E.changed = true; });      // a range: a window of months, no "All" (plan step CT3)
      sayOwn(colon(T("It drives"), nm));
    }
    function sdvMenu(q, from) {
      var cur = q.fl ? q.fl[0] + "|" + q.fl[1] : "", items = [], ds = sdvAll().filter(function (d) { return sdvFits(q, d); });
      ds.filter(function (d) { return d.dim === "month"; }).forEach(function (d, i) { items.push({ k: "mc-dv-month" + (i ? "-" + i : ""), t: "Month", s: cur === d.pg + "|" + d.dim ? "✓" : "", ic: MO_IC.month, fn: function () { sdvPut(q, d); } }); });
      ds.filter(function (d) { return d.dim !== "month"; }).forEach(function (d) { items.push({ k: "mc-dv-g-" + (d.pg + "-" + d.dim).replace(/[^\w-]/g, "-"), t: d.label, key: true, raw: true, s: cur === d.pg + "|" + d.dim ? "✓" : "", ic: MO_IC.member || MO_IC.chips, fn: function () { sdvPut(q, d); } }); });
      if (items.length) items.push(null); items.push({ k: "mc-dv-none", t: "Nothing by itself", s: cur ? "" : "✓", ic: IC.none, fn: function () { sdvPut(q, null); } });
      menuAt(items, from, { kind: "mcdv" });
    }
    function dvRow() {
      return { ctl: "custom", key: "mc.dv", label: "Drives", when: function () { return !!mcInfo() || sdvCan(mcOne()); }, make: function (ctx, paint) {
        var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-mc-dv", "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
        b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; } var x = mcOne(); if (x && x.tile) dvMenu(x, b); else if (x) sdvMenu(x, b); });
        paint(function () { var x = mcOne(), I = mcInfo(), own = !!x && !x.tile; nm.textContent = own ? sdvName(x) : x && I ? dvName(x.dv, I) : ""; if (own ? x.fl && x.fl[1] !== "month" : x && x.dv && x.dv.d !== "month") nm.setAttribute("translate", "no"); else nm.removeAttribute("translate"); b.setAttribute("aria-label", colon(T("Drives"), nm.textContent)); });
        return b; } };
    }
    // one controller on several tabs (observation 239's row on a dashboard): the tabs of the dashboard, a tick puts it on that tab
    function tabsSaid() { var I = mcInfo(), n = I ? I.tabs.filter(function (x) { return x.on; }).length : 1; return n > 1 ? n + " " + T("tabs") : T("This tab"); }
    function tabsMenu(q, from) {
      var I = mcInfo(); if (!I) return;
      menuAt(I.tabs.map(function (x, i) { return { k: "mc-on-" + i, t: x.tab ? x.name : T("Main"), key: true, raw: true, s: x.on ? "✓" : "", ic: IC.layers, off: x.here, fn: function () {
        var why = ""; try { why = O_DASH.api.ctlStand(q.id, x.tab, !x.on); } catch (e) { why = "It could not be put there."; }
        dFresh(); if (E.panel) E.panel.paint(); say(why ? why : x.on ? "It no longer stands on that tab." : "It stands on that tab too: one position, carried from tab to tab."); if (from && from.isConnected) from.focus(); } }; }), from, { kind: "mcon" });
    }
    // what a thing may follow (one list for "Follows", "Add what follows" and what a driver gives at once). A dashboard's tile (plan step
    // CT1c): from a controller what it shows alone (`q.fol`, PORTAL.dctl.follows: a chart's month, lit member and how many, a block's
    // playing, side and how many), never its place, size or fade; from time or the pointer a chart tile's month, lit member and how
    // many are not offered (they are a controller's there)
    function tileFol(q) { return q && q.tile && Array.isArray(q.fol) ? q.fol : null; }
    function moCanOf(q, by) {
      var can = MO.can(q); if (!q || !q.tile) return can;
      var m = moNow(q), d = by || (m ? m.by.d : ""), fl = tileFol(q) || [];
      if (d === "ctl") return fl.slice();
      return q.k === "chart" ? can.filter(function (p) { return fl.indexOf(p) < 0; }) : can;
    }
    function moMore(q, m) { var can = moCanOf(q); return MO.more(q, m).filter(function (p) { return can.indexOf(p) >= 0; }).concat(q.tile && m.by.d === "ctl" ? can.filter(function (p) { return !m.f.some(function (f) { return f.p === p; }) && MO.more(q, m).indexOf(p) < 0; }) : []); }
    // what a tile follows at once from the controller chosen: a block's side for a Compare switch (a block that compares), how many
    // for a Stepper, a chart's lit member where the controller steps through a grouping's members, else the first it may (a chart's
    // month, a block's playing)
    function tilePre(q, c) {
      var fl = tileFol(q) || [], p = c && c.ck === "switch" && q.cmp && fl.indexOf("side") >= 0 ? "side" : c && c.ck === "stepper" && fl.indexOf("top") >= 0 ? "top" : c && c.dv && c.dv.d === "member" && fl.indexOf("member") >= 0 ? "member" : fl[0];
      return p ? [{ p: p }] : [];
    }
    function ctlName(c) { return T(CK_NAMES[c.ck] || "Controller") + (c.nm ? " “" + c.nm + "”" : ""); }
    function moNow(q) { return q && q.mo && q.mo.by && Array.isArray(q.mo.f) && q.mo.f.length ? q.mo : null; }
    function moF(q, p) { var m = moNow(q); return m ? m.f.filter(function (f) { return f.p === p; })[0] || null : null; }
    function moSig(q) { return !q ? "" : q.k === "ctl" ? ":ctl:" + q.ck + ":" + (q.lk ? "k" : q.src ? "c" : q.list ? "l" : "r") + ":" + charts().length : moCan(q) ? ":mo:" + (moNow(q) ? q.mo.by.d + (q.mo.by.how || q.mo.by.at || "") + ":" + q.mo.f.map(function (f) { return f.p; }).join() : "") + ":" + moCanOf(q).join() : ""; }
    function byKey(m) { return !m ? "none" : m.by.d === "ctl" ? "ctl:" + m.by.id : m.by.d === "ptr" ? "ptr:" + m.by.on : m.by.d === "clock" ? "clock:" + m.by.at : m.by.d === "scroll" ? "scroll:page" : "time:" + m.by.how; }
    function byName(q) { var m = moNow(q), k = byKey(m); if (!m) return T("Nothing"); if (m.by.d === "ctl") { var c = moObj(m.by.id); return c ? ctlName(c) : T("Nothing"); } return T(byW(k, q)); }
    // the live charts of the slide a controller may read its months from, and a thing may follow by its month or its lit member
    function charts() { return (moPeers() || []).filter(function (q) { return q.k === "chart" && !!q.kpi && !!q.from && (((chAbout(q).a || {}).months) || []).length > 1; }); }
    function chartName(q) { return q.name || P.farTitle(q) || T("Chart"); }
    // a controller placed: at its kind's own size in the first free place (or where the chip was dropped), chosen, its card open
    function ctlAdd(ck, at) { if (!ctlCan()) { say("Controllers stand on slides of your own"); return; }
      if (E.dash) {                                                   // a dashboard: a tile of the grid holding the controller, alive at once by what the page offers (plan step CT1)
        var z = CK_SIZE[ck] || CK_SIZE.slider, ob = C.obj({ k: "ctl", ck: ck, x: 0, y: 0, w: z[0], h: z[1] }, "slide"), ok = false;
        try { ok = !!ob && O_DASH.api.insert("ctl", ob, null, dashSaid()); } catch (e) { ok = false; }
        dFresh(); if (ok) dashSay(true); else dashSay(false, "This dashboard cannot take it here."); return;
      }
      addAt("ctl", null, { ck: ck, size: CK_SIZE[ck], at: at || null, said: "A controller: things on the slide follow it. Choose a thing and open its Motion card." }); }
    // a driver chosen. A thing that followed nothing gets what follows at once (the preset); "new" places a slider under it in the same step
    function moDrive(q, key) {
      if (!moCan(q)) return;
      var OWNPRE = { "switch": 1, stepper: 1, range: 1, drop: 1, list: 1, knob: 1, pad: 1 }, OWNF = { side: 1, top: 1, window: 1, member: 1 };      // (inside: the editor's parts are joined after its first return, so a part's top-level value is never set)
      if (key === "none") { if (moNow(q)) { moEdit(function () { delete q.mo; E.changed = true; }); say("It follows nothing now."); } return; }
      if (key.indexOf("clock:") === 0 && !coreOn("clock")) return;      // the clock's drivers (plan row AL8): the core engine's row `clock`
      if (key.indexOf("scroll:") === 0 && !coreOn("scrolly")) return;      // the scroll (plan row ST6): the core engine's row `scrolly`
      var by = key === "new" ? null : key.indexOf("ctl:") === 0 ? { d: "ctl", id: key.slice(4) } : key.indexOf("ptr:") === 0 ? { d: "ptr", on: key.slice(4) } : key.indexOf("clock:") === 0 ? { d: "clock", at: key.slice(6) } : key.indexOf("scroll:") === 0 ? { d: "scroll" } : { d: "time", how: key.slice(5) }, fresh = null;
      if (key === "new" && q.tile) { moNewTile(q); return; }
      if (key === "new") {
        if (ctls().length >= MAXK.ctl) { say(MAXW.ctl); return; }
        var w = Math.max(2.4, Math.min(4, q.w)), S = slideIn();
        fresh = C.obj({ k: "ctl", ck: "slider", x: Math.max(0.2, Math.min(S.w - w - 0.2, q.x)), y: Math.min(S.h - 0.8, q.y + q.h + 0.25), w: w, h: 0.6 }, E.which); if (!fresh) return;
        if (!fresh.id) fresh.id = C.id(); by = { d: "ctl", id: fresh.id };
      }
      // a Compare switch drives a block's side and a stepper how many members show (plan step CT2): chosen as a thing's driver, that is what follows at once
      var cq0 = by && by.d === "ctl" ? moObj(by.id) : null, pre0 = cq0 && OWNPRE[cq0.ck] ? MO.preset(q, { ck: cq0.ck }) : null, own0 = pre0 && pre0[0] && (OWNF[pre0[0].p] || cq0.ck === "pad") ? pre0 : null;      // and a range's window, a dropdown's, a list's and a knob's member, a pad's two axes (plan steps CT3, CT6)
      var had = !!moNow(q), f = own0 || (had ? q.mo.f : MO.preset(q)), m = { by: by, f: f }; if (had && q.mo.ease) m.ease = q.mo.ease;
      if (q.tile) {                                                   // a tile (plan step CT1c): what it may follow from this kind of driver; what it followed and still may stays
        var can9 = moCanOf(q, by.d), kept9 = had ? q.mo.f.filter(function (x) { return can9.indexOf(x.p) >= 0; }) : [];
        m.f = f = by.d === "ctl" ? (kept9.length ? kept9 : tilePre(q, cq0)) : kept9.length ? kept9 : MO.preset(q, { chart: false }); had = had && kept9.length > 0;
        if (!f.length) { say("It cannot follow this."); return; }
      }
      if (fresh) m = { by: by, ease: m.ease, f: f };
      var ok = false;
      var put = moEdit(function () { if (fresh) moPeers().push(fresh); var c = q.tile ? m : MO.clean(m, q.k); if (c) { q.mo = c; ok = true; } E.changed = true; });      // (a tile's is cleaned where it is kept: the engine's doorway)
      if (q.tile) { q = moOne() || q; ok = put !== false && !!moNow(q) && byKey(moNow(q)) === key; if (!ok) say("It cannot follow this."); }
      if (ok && !had) sayOwn(colon(T("It follows"), byName(q)) + " · " + q.mo.f.map(function (x) { return T(MO.NAMES[x.p]); }).join(", "));
    }
    // "A new slider" for a dashboard's tile (step AF-E2, audit AU2 F3; observation 326): a slider tile placed on its tab by the controllers'
    // own doorway (`ctlAdd`), the tile chosen again and set to follow it: two steps of the dashboard's Undo, the first the slider
    function moNewTile(q) {
      var id = q.id, before = ctls().map(function (c) { return c.id; });
      ctlAdd("slider"); dFresh();
      var l = []; try { l = O_DASH.api.moveAll() || []; } catch (e) { l = []; }
      var c = l.filter(function (x) { return x.k === "ctl" && before.indexOf(x.id) < 0; })[0]; if (!c) return;
      try { O_DASH.api.choose(id); } catch (e) {} dFresh(); E.panelKind = "";
      var me = tileQ(); if (me) moDrive(me, "ctl:" + c.id); if (typeof dashPanel === "function") dashPanel();
    }
    function slideIn() { return C.size(look()); }
    function moGet(q, k) {
      var m = moNow(q); if (k === "by") return byKey(m);
      if (k === "ease") return (m && m.ease) || "soft";
      if (k === "s") return m && m.by.d === "time" ? m.by.s : 1.5;
      if (k.indexOf("has.") === 0) return !!moF(q, k.slice(4));
      var pr = k.split("."), f = moF(q, pr[0]); if (!f) return undefined;
      return pr[0] === "colour" ? C.ink(f[pr[1]], pal()) : f[pr[1]];
    }
    function moPut(q, k, v, o) {
      o = o || {}; var m = moNow(q); if (k === "by") { moDrive(q, v); return; }
      if (!m) return;
      if (k === "ease") { moEdit(function () { if (v === "spring" || v === "steady") q.mo.ease = v; else delete q.mo.ease; E.changed = true; }); return; }
      if (k === "s") { moEdit(function () { if (q.mo.by.d === "time") q.mo.by.s = Math.max(MO.LIM.s[0], Math.min(MO.LIM.s[1], +v || 1.5)); E.changed = true; }, { burst: true, quiet: !!o.live }); return; }
      if (k.indexOf("has.") === 0) {
        var p = k.slice(4), has = !!moF(q, p);
        if (!!v === has) return;
        if (!v && m.f.length === 1) { moEdit(function () { delete q.mo; E.changed = true; }); say("It follows nothing now."); return; }
        if (v && moCanOf(q).indexOf(p) < 0) return;
        moEdit(function () { if (v) { var d = MO.dflt(p, q, { pt: +fv(q, "pt") || 18 }); if (d && q.mo.f.length < MO.LIM.f) q.mo.f.push(d); } else q.mo.f = q.mo.f.filter(function (f) { return f.p !== p; }); if (!q.tile) q.mo = MO.clean(q.mo, q.k) || q.mo; E.changed = true; });
        return;
      }
      var pr = k.split("."), f = moF(q, pr[0]); if (!f || (pr[1] !== "a" && pr[1] !== "b")) return;
      if (pr[0] === "colour") { moColour(function () { var t = o.cancel ? "" : tokOf(v); if (t) { f[pr[1]] = t; E.changed = true; } }, o); return; }
      var L = MO.LIM[pr[0]]; if (!L || !isFinite(+v)) return;
      moEdit(function () { f[pr[1]] = Math.round(Math.max(L[0], Math.min(L[1], +v)) * 100) / 100; E.changed = true; }, { burst: true, quiet: !!o.live }); if (o.live && E.panel) E.panel.paint();
    }
    // the next property "Add what follows" adds: the engine's order, a menu when there are several
    function moAdd(q, from) {
      var m = moNow(q); if (!m) { moMenu(q, from); return; }
      var more = moMore(q, m); if (!more.length) return;
      menuAt(more.map(function (p) { return { k: "mo-" + p, t: MO.NAMES[p], ic: MO_IC[p], fn: function () { moPut(q, "has." + p, true); } }; }), from, { kind: "moadd" });
    }
    function moMenu(q, from) {
      var cur = byKey(moNow(q)), items = [{ k: "mo-none", t: "Nothing", ic: IC.none, fn: function () { moDrive(q, "none"); } }];
      // (a dashboard's controller drives its tab through the page's own filters, PORTAL.dctl, plan step CT1; a chart tile and a
      // block tile also follow one by themselves, by what they show, plan step CT1c: the controllers of the tab that shows)
      if (!q.tile || (tileFol(q) || []).length) ctls().filter(function (c) { return c.id !== q.id; }).forEach(function (c) { items.push({ k: "mo-ctl-" + c.id, t: ctlName(c), key: true, s: cur === "ctl:" + c.id ? "✓" : "", ic: MO_IC[c.ck], fn: function () { moDrive(q, "ctl:" + c.id); } }); });
      if (!q.tile || (tileFol(q) || []).length) items.push({ k: "mo-new", t: "A new slider", ic: IC.plus, fn: function () { moDrive(q, "new"); } });      // a tile: a slider tile placed on its tab, followed (step AF-E2)
      items.push(null);
      Object.keys(BY_W).forEach(function (b) { if ((b.indexOf("clock:") === 0 && !coreOn("clock") || b.indexOf("scroll:") === 0 && !coreOn("scrolly")) && cur !== b) return; items.push({ k: "mo-" + b.replace(":", "-"), t: byW(b, q), ic: MO_IC[BY_IC[b]], fn: function () { moDrive(q, b); } }); });
      menuAt(items, from, { kind: "moby" });
    }
    function easeIc(name) { return function () { var s = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path"), pts = MO.curve(name, 16); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "icon"); s.setAttribute("aria-hidden", "true"); p.setAttribute("d", pts.map(function (v, i) { return (i ? "L" : "M") + (4 + i) + " " + Math.round((19 - v * 13) * 100) / 100; }).join("")); s.appendChild(p); return s; }; }
    function folRows(q) {
      var m = moNow(q), out = []; if (!m) return out;
      m.f.forEach(function (f) {
        var p = f.p, L = MO.LIM[p], nm = MO.NAMES[p];
        if (f.ax === 2) nm = T(nm) + " " + T("(up)");                 // it follows a pad's second value (plan step CT6)
        if (p === "month" || p === "member" || p === "play" || p === "breathe" || p === "side" || p === "top" || p === "window") out.push({ ctl: "place", key: "mo.has." + p, label: nm, id: "ed-mo-" + p, show: function () { return p === "window" ? "The months between its two handles" : p === "side" ? "The side its switch stands on" : p === "top" ? "As many as its driver says" : p === "breathe" ? "Softly, there and back" : p === "play" ? "From its start to its end" : p === "month" ? "Its months, in order" : "Its members, in order"; } });      // a living block plays (step L4)
        else if (p === "colour") { ["a", "b"].forEach(function (e) { out.push({ ctl: "colour", key: "mo.colour." + e, label: e === "a" ? "Colour from" : "Colour to", id: "ed-mo-colour-" + e, show: function () { var x = moOne(), g = x ? moF(x, "colour") : null; return g ? { hex: C.ink(g[e], pal()), words: tokName(g[e]) } : {}; },
          theme: function () { var P0 = pal(); return TOKN.slice(0, 7).filter(function (t) { return P0[t[0]]; }).map(function (t) { return [P0[t[0]], t[1]]; }); } }); }); }
        else out.push({ ctl: "pair", label: nm, keys: ["mo." + p + ".a", "mo." + p + ".b"], letters: ["", "→"], ids: ["a", "b"], names: ["From", "To"], unit: MO.UNITS[p] || null, min: L[0], max: L[1], step: p === "x" || p === "y" || p === "size" ? 0.1 : p === "turn" ? 15 : p === "fade" ? 5 : 1, dec: p === "x" || p === "y" || p === "size" || p === "count" ? 2 : p === "pt" ? 1 : 0, id: "ed-mo-" + p });
      });
      return out;
    }
    // the Motion card of one thing: shut until wanted (folded while it follows nothing), one line a choice
    function motionSec(q) {
      var can = moCanOf(q);
      // its head's line says the driver in short (a time or a pointer driver by its first words: "Time", "The pointer"), so the card's
      // name and the line stand whole in every language (plan step L4: a living block is driven by time from the start)
      return { id: "motion", title: "Motion", fold: !moNow(q), summary: function () { var x = moOne(), m = x ? moNow(x) : null; return m ? (m.by.d === "ctl" ? byName(x) : byName(x).split(",")[0]) + " · " + m.f.map(function (f) { return T(MO.NAMES[f.p]); }).join(", ") : T("Nothing"); },
        add: { words: "Add what follows", act: function (ctx, b) { var x = moOne(); if (x) moAdd(x, b); }, off: function () { var x = moOne(), m = x ? moNow(x) : null; return !!m && !moMore(x, m).length; } },
        rows: [{ ctl: "custom", key: "mo.by", label: "Driven by", make: function (ctx, paint) {
          var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-mo-by", "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
          b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; } var x = moOne(); if (x) moMenu(x, b); });
          paint(function () { var x = moOne(), m = x ? moNow(x) : null; nm.textContent = x ? byName(x) : ""; if (m && m.by.d === "ctl" && (moObj(m.by.id) || {}).nm) nm.setAttribute("translate", "no"); else nm.removeAttribute("translate"); b.setAttribute("aria-label", colon(T("Driven by"), nm.textContent)); });
          return b;
        } },
        { ctl: "flags", key: "mo.has", label: "Follows", id: "ed-mo-has", say: false, when: function () { return !!moNow(moOne()); }, opts: can.map(function (p) { return ["mo.has." + p, MO.NAMES[p], MO_IC[p]]; }), pics: { "mo.has.side": "toggle-left", "mo.has.top": "list-ordered" } }]
          .concat(folRows(q), [
        { ctl: "slider", key: "mo.s", label: "Lasts", id: "ed-mo-s", min: 0.5, max: 20, step: 0.5, unit: "s", dec: 1, say: false, when: function () { var m = moNow(moOne()); return !!m && m.by.d === "time"; } },
        { ctl: "seg", tiles: true, cols: 3, key: "mo.ease", label: "Moves", id: "ed-mo-ease", say: false, when: function () { return !!moNow(moOne()); }, opts: [["soft", "Soft", easeIc("soft"), "Soft: gently in and out"], ["spring", "Spring", easeIc("spring"), "Spring: past its end and back"], ["steady", "Steady", easeIc("steady"), "Steady: evenly"]] },
        { ctl: "button", key: "mo.prev", label: "Preview", id: "ed-mo-prev", icon: IC.play, words: "Play", hint: T(q && q.tile ? "Preview: it plays once, here" : "Preview: this slide as it presents"), when: function () { return !!moNow(moOne()); }, act: function () { moPreview(); } }]) };
    }
    // ---- a controller's own card
    function ctlPut(q, patch) {
      if (q.sc && patch && !("sc" in patch) && ("list" in patch || "src" in patch || "lk" in patch || "fl" in patch)) patch = Object.assign({}, patch, { sc: null });      // it steps through something else now: its scenes go in the same step (plan step CT8)
      var c = MO.ctl(Object.assign({ id: q.id, wf: q.wf, ck: q.ck, nm: q.nm, lo: q.lo, hi: q.hi, list: q.list, src: q.src, at: q.at, s: q.s, lk: q.lk, sh: q.sh, fl: q.fl, at2: q.at2, lo2: q.lo2, hi2: q.hi2, nx: q.nx, ny: q.ny, sc: q.sc }, patch)); if (!c) return;
      ["ck", "nm", "lo", "hi", "list", "src", "at", "s", "lk", "sh", "fl", "at2", "lo2", "hi2", "nx", "ny", "sc", "wf"].forEach(function (x) { delete q[x]; }); Object.keys(c).forEach(function (x) { q[x] = c[x]; });
    }
    // ---- one controller on several slides (plan step CT1; the owner's observation 239, "A row in its card": "Stands on: This slide /
    // These slides…; choosing slides shows it on each, one position shared"). The row lists the presentation's slides; a tick puts the
    // controller itself on that slide (its kind, name, values and place), taking it away takes it off there: each one step of the
    // presentation's Undo (PORTAL.shell.slides.stand, as Apply to all slides). The rules are PORTAL.dctl's
    function standNow(q) { var S0 = SL && SL.stand && q && E.sid ? SL.stand.on(E.sid, q.id) : null; return S0 && S0.slides.length > 1 ? S0 : null; }
    function standSaid(q) { var S0 = standNow(q), n = S0 ? S0.slides.filter(function (x) { return x.on; }).length : 1; return n > 1 ? n + " " + T("slides") : T("This slide"); }
    function standSet(q, x, on, from) {
      if (E.typing) typeEnd();
      flush().then(function () {
        if (E.shut) return; var why = SL.stand.set(E.sid, q.id, x.id, on);
        if (why) { say(why); return; }
        E.line.push(histStep()); E.stripSig = ""; paintStrip(); paintTop(); if (E.panel) E.panel.paint();
        say(on ? "It stands on that slide too: one position, carried from slide to slide." : "It no longer stands on that slide."); if (from && from.isConnected) from.focus();
      });
    }
    function standMenu(q, from) {
      var S0 = standNow(q); if (!S0) return; if (S0.can) { say(S0.can); return; }
      menuAt(S0.slides.map(function (x) { return { k: "mc-on-" + x.id, t: x.n + " · " + (x.name || T("Slide")), key: true, raw: true, s: x.on ? "✓" : "", ic: IC.layers, off: x.here, fn: function () { if (!x.here) standSet(q, x, !x.on, from); } }; }), from, { kind: "mcon" });
    }
    function standRow() {
      return { ctl: "custom", key: "mc.on", label: "It stands on", when: function () { var I = mcInfo(); return I ? I.tabs.length > 1 : !E.dash && !!standNow(one1()); }, make: function (ctx, paint) {
        var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-mc-on", "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
        b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; } var x = mcOne(); if (x && E.dash) tabsMenu(x, b); else if (x) standMenu(x, b); });
        paint(function () { var x = mcOne(); nm.textContent = !x ? "" : E.dash ? tabsSaid() : standSaid(x); b.setAttribute("aria-label", colon(T("It stands on"), nm.textContent)); });
        return b; } };
    }
    // scenes (plan steps CT8 and LO2's Scenes): where the place's controllers stand now (a slide's as kept; a dashboard's as its page
    // has them), by the scenes' own rule; a controller of scenes is left out
    function scCtls(q) {
      if (q && q.tile) { var all = []; try { all = O_DASH.api.ctlAll() || []; } catch (e) { all = []; } return all.filter(function (c) { return c.id !== q.id; }); }
      return (cv().objs || []).filter(function (x) { return x.k === "ctl" && (!q || x.id !== q.id); }).map(function (x) { return { id: x.id, at: x.at, at2: x.at2, sc: x.sc ? 1 : 0 }; });
    }
    function scTake(q) { return P.scenes ? P.scenes.take(scCtls(q), {}) : {}; }
    function scOn(q) { return !!(q && q.sc && P.scenes); }
    function ctlSrc(q) { return q.sc ? "scenes" : q.lk ? "looks" : q.fl ? "filter" : q.src ? "chart" : q.list ? "list" : "range"; }
    // ---- a filter chip (plan step Y8; the owner's observation 95, idea L): Chips whose values are the members of one grouping of a page
    // whose live charts stand on this slide ("All" first); pressed where the slide is read or presented, its charts of that page answer
    // (PORTAL.chipf). Slides only, the core engine's row `chipf`: a dashboard's own filter bar is that already
    function flCan(q) { return !!P.chipf && !!q && q.ck === "chips" && !q.tile && coreOn("chipf"); }
    function flDims() { return P.chipf ? P.chipf.dims(moPeers() || [], function (pg) { var e = P.farWake ? P.farWake(pg) : null; return e && e.filt ? e.filt(null) : null; }) : []; }
    function flPut(q, d) {
      var L = d ? P.chipf.members(d.pg, d.dim) : []; if (!L.length) { say("This slide's charts have no grouping to filter by."); if (E.panel) E.panel.paint(); return; }
      mcEdit(function () { ctlPut(q, { fl: [d.pg, d.dim], src: null, lk: 0, list: [T("All")].concat(L), at: 0 }); q.nm = d.label; E.changed = true; });
      sayOwn(colon(T("Its charts are filtered by"), d.label));
    }
    function mcGet(q, k) {
      if (k === "ck") return q.ck; if (k === "nm") return q.nm || ""; if (k === "src") return ctlSrc(q);
      if (k === "scn") return scOn(q) ? P.scenes.names(q.sc).join(", ") : "";      // its scenes' names (plan step CT8)
      if (k === "lo") return q.lo; if (k === "hi") return q.hi; if (k === "list") return (q.list || []).join(", ");
      if (k === "at" && q.tile && q.dv) { var I9 = mcInfo(); return !I9 ? undefined : q.dv.d === "what" ? I9.at : I9.at + 1; }      // a controller tile that drives the page: where it starts in the page's own list (kept by name)
      if (k === "at") return q.list || q.src ? (q.at || 0) + 1 : q.at; if (k === "s") return q.s || 1;
      if (k === "at2") return q.list || q.src ? (q.at2 || 0) + 1 : q.at2; if (k === "lo2") return q.lo2; if (k === "hi2") return q.hi2; if (k === "nx") return q.nx || ""; if (k === "ny") return q.ny || "";      // a range's second handle, a pad's second axis (plan steps CT3, CT6)
      return undefined;
    }
    function mcPut(q, k, v, o) {
      o = o || {}; var lo = { burst: true, quiet: !!o.live };
      if (k === "ck") { if (!CK_NAMES[v] || v === q.ck) return; mcEdit(function () { var keep = v === "stepper" || v === "pad" ? { ck: v, list: null, src: null, lk: null, lo: null, hi: null, at: null, at2: null, fl: null } : (v === "drop" || v === "list" || v === "knob") && !q.list && !q.src ? { ck: v, list: null, lo: null, hi: null } : v === "switch" ? { ck: v, src: null, list: q.list && q.list.length >= 2 ? q.list.slice(0, 2) : null } : (v === "play" || v === "chips") && !q.list && !q.src ? { ck: v, list: null } : { ck: v }; ctlPut(q, keep); if (!q.tile) { var sz = CK_SIZE[v]; q.w = sz[0]; q.h = sz[1]; inSlide(q); } E.changed = true; }); return; }
      if (k === "nm") { var nm = String(v || "").replace(/\s+/g, " ").slice(0, MO.LIM.nm); if (!o.live) nm = nm.trim(); mcEdit(function () { if (nm) q.nm = nm; else delete q.nm; E.changed = true; }, lo); return; }
      if (k === "src") {
        if (v === ctlSrc(q)) return;
        // scenes (plan steps CT8 and LO2's Scenes): chips that keep where every controller stands; the first scene is where they stand now
        if (v === "scenes") {
          var at0 = scTake(q); if (!Object.keys(at0).length) { say(q.tile ? "This dashboard has no other controller yet: a scene keeps where the controllers stand." : "This slide has no other controller yet: a scene keeps where the controllers stand."); if (E.panel) E.panel.paint(); return; }
          mcEdit(function () { ctlPut(q, { ck: "chips", sc: P.scenes.add(null, T("Scene") + " 1", at0), src: null, list: null, lk: 0, fl: null, at: 0 }); if (q.tile) q.dv = null; if (!q.nm) q.nm = T("Scenes"); E.changed = true; });
          say(P.scenes.said); return;
        }
        // the slide's looks (plan step L3): it steps through their names and moves the slide between them
        if (q.tile && v === "chart") { mcTilePut({ dv: { d: "month" } }, "It steps through the months the dashboard's charts follow."); return; }      // a dashboard's charts follow its months together (the page's filters, PORTAL.dctl)
        if (q.tile && q.dv) q.dv = null;                              // its own values now: it no longer drives the page (kept with them, one step)
        if (v === "filter") { if (flCan(q)) flPut(q, flDims()[0]); return; }      // a filter chip (plan step Y8)
        if (v === "looks") { var lk0 = lkNow(); if (!lk0) { say("This slide has no looks yet: add one in the Looks card."); if (E.panel) E.panel.paint(); return; } mcEdit(function () { ctlPut(q, { lk: 1, src: null, list: P.looks.ids(lk0).map(lkName), at: 0, fl: null }); if (q.tile) q.dv = null; else lkTidy(); E.changed = true; }); say(q.tile ? "It moves the dashboard between its looks." : "It moves the slide between its looks."); return; }
        if (v === "chart") { var ch = charts()[0]; if (!ch) { say("This slide has no live chart with months yet."); if (E.panel) E.panel.paint(); return; } mcEdit(function () { ctlPut(q, { src: ch.id, list: null, at: 0, lk: 0, fl: null }); if (!q.nm) q.nm = T("Month"); E.changed = true; }); sayOwn(colon(T("It steps through the months of"), chartName(ch))); return; }
        mcEdit(function () { ctlPut(q, v === "list" ? { src: null, list: MO.ctl({ ck: "play" }).list, at: 0, lk: 0, fl: null } : { src: null, list: null, lo: 0, hi: 100, at: 0, lk: 0, fl: null }); E.changed = true; }); return;
      }
      if (k === "chart") { mcEdit(function () { ctlPut(q, { src: v, list: null, at: 0, fl: null }); E.changed = true; }); return; }
      if (k === "fl") { var d9 = flDims().filter(function (y) { return y.pg + "|" + y.dim === v; })[0]; if (d9 && flCan(q)) flPut(q, d9); return; }
      if (k === "lo" || k === "hi") { if (!isFinite(+v)) return; mcEdit(function () { var a = k === "lo" ? +v : q.lo, b = k === "hi" ? +v : q.hi; if (b > a) ctlPut(q, { lo: a, hi: b }); E.changed = true; }, lo); if (o.live && E.panel) E.panel.paint(); return; }
      if (k === "scn") {                                                // its scenes named again, in their order; a name taken away removes its scene
        if (!scOn(q)) return; var N = String(v || "").split(/[,;\n]/).map(function (w) { return w.replace(/\s+/g, " ").trim(); }).filter(Boolean); if (!N.length) return;
        mcEdit(function () { var sc = P.scenes.clean(q.sc) || []; sc = sc.slice(0, N.length); sc.forEach(function (s, i) { s.nm = "\u0001" + i; }); N.slice(0, sc.length).forEach(function (w, i) { sc[i].nm = w; }); ctlPut(q, { sc: sc, at: Math.min(q.at || 0, sc.length - 1) }); E.changed = true; }, lo); return;
      }
      if (k === "list") { var L = String(v || "").split(/[,;\n]/).map(function (w) { return w.replace(/\s+/g, " ").trim(); }).filter(Boolean); if (L.length < 2) return; mcEdit(function () { ctlPut(q, { list: L, src: null }); E.changed = true; }, lo); return; }
      if (k === "at" && q.tile && q.dv) { if (isFinite(+v)) mcTilePut({ start: q.dv.d === "what" ? +v : Math.round(+v) - 1 }); return; }
      if (k === "at") { if (!isFinite(+v)) return; mcEdit(function () { ctlPut(q, { at: q.list || q.src ? Math.round(+v) - 1 : +v }); wfSync(q); E.changed = true; }, lo); if (o.live && E.panel) E.panel.paint(); return; }
      if (k === "s") { mcEdit(function () { ctlPut(q, { s: +v || 1 }); E.changed = true; }, lo); }
      if (k === "at2") { if (!isFinite(+v)) return; mcEdit(function () { ctlPut(q, { at2: q.list || q.src ? Math.round(+v) - 1 : +v }); E.changed = true; }, lo); if (o.live && E.panel) E.panel.paint(); return; }
      if (k === "lo2" || k === "hi2") { if (!isFinite(+v)) return; mcEdit(function () { var a2 = k === "lo2" ? +v : q.lo2, b2 = k === "hi2" ? +v : q.hi2; if (b2 > a2) ctlPut(q, { lo2: a2, hi2: b2 }); E.changed = true; }, lo); if (o.live && E.panel) E.panel.paint(); return; }
      if (k === "nx" || k === "ny") { var an = String(v || "").replace(/\s+/g, " ").slice(0, MO.LIM.nm); if (!o.live) an = an.trim(); mcEdit(function () { var pp = {}; pp[k] = an || null; ctlPut(q, pp); E.changed = true; }, lo); return; }
    }
    function ctlOwn(list) { return [ctlCard(list[0]), sizeSec(list, true), arrangeSec(list)]; }
    function scIc() { return ["M4 6h7v5H4z", "M13 6h7v5h-7z", "M4 13h7v5H4z", "M13 15.5h7"]; }
    function ctlCard(q) {
      var drives = function (x) { return !!(x && (x.tile ? x.dv : x.fl && x.ck !== "chips")); }, hasList = q.ck === "play" || q.ck === "chips" || q.ck === "switch" || q.ck === "drop" || q.ck === "list" || q.ck === "knob", stp = q.ck === "stepper", n = function () { var x = mcOne(); if (!x) return 1; if (x.src) { var c = moObj(x.src), a = c ? chAbout(c).a : null; return Math.max(1, ((a && a.months) || []).length); } return x.list ? x.list.length : 1; };
      var srcs = (hasList ? [] : [["range", "A range", MO_IC.slider, "A range of figures"]]).concat([["list", "Values", MO_IC.chips, "Values of its own"]], (q.tile ? !!(mcInfo() && mcInfo().months > 1) : charts().length || q.src) && q.ck !== "switch" ? [["chart", "A chart's months", MO_IC.month, q.tile ? "The months of this dashboard's charts" : "The months of a live chart on this slide"]] : [], flCan(q) && (q.fl || flDims().length) ? [["filter", "A page filter", IC.filter || MO_IC.chips, "The members of a grouping of this slide's charts: pressed, they filter them"]] : [], (q.ck === "chips" && coreOn("scenes") && P.scenes) || q.sc ? [["scenes", "Scenes", scIc(), q.tile ? "Where every controller of this dashboard stands, kept by name: pressed, they glide back" : "Where every controller of this slide stands, kept by name: pressed, they glide back"]] : [], lkNow() || q.lk ? [["looks", "The looks", IC.looks, q.tile ? "The dashboard's looks: it moves the dashboard between them" : "The slide's looks: it moves the slide between them"]] : []);
      return { id: "ctl", title: "Controller", summary: function () { var x = mcOne(), I = x && x.tile ? mcInfo() : null; return x ? T(CK_NAMES[x.ck]) + " · " + (I && x.dv ? dvName(x.dv, I) : T(x.sc ? "Scenes" : x.lk ? "The looks" : x.src ? "A chart's months" : x.list ? "Values" : "A range")) : ""; }, rows: [
          { ctl: "seg", tiles: true, small: true, cols: 6, key: "mc.ck", label: "Kind", id: "ed-mc-ck", opts: MO.KINDS.map(function (k) { return [k, CK_NAMES[k], MO_IC[k]]; }), short: { play: "Play bar\u2060" } },
          { ctl: "text", key: "mc.nm", label: "Name", id: "ed-mc-nm", max: MO.LIM.nm, place: function () { return T("Month"); } },
          dvRow(),
          { ctl: "seg", key: "mc.src", label: "Steps through", id: "ed-mc-src", only: true, opts: srcs, short: { chart: "Months" }, when: function () { var x = mcOne(); return !!x && x.ck !== "stepper" && x.ck !== "pad" && !drives(x); } },
          { ctl: "custom", key: "mc.chart", label: "Chart", when: function () { var x = mcOne(); return !!x && !!x.src && charts().length > 1; }, make: function (ctx, paint) {
            var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-mc-chart", "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn", translate: "no" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
            b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; } menuAt(charts().map(function (c) { return { k: "mc-" + c.id, t: chartName(c), raw: true, ic: IC.chart, fn: function () { ctx.set("mc.chart", c.id); } }; }), b, { kind: "mcchart" }); });
            paint(function () { var x = mcOne(), c = x && x.src ? moObj(x.src) : null; nm.textContent = c ? chartName(c) : ""; b.setAttribute("aria-label", colon(T("Chart"), nm.textContent)); });
            return b; } },
          { ctl: "custom", key: "mc.fl", label: "Filter", when: function () { var x = mcOne(); return !!x && !!x.fl && x.ck === "chips" && flDims().length > 1; }, make: function (ctx, paint) {
            var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-mc-fl", "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn", translate: "no" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
            b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; } menuAt(flDims().map(function (d) { return { k: "fl-" + d.pg + "-" + d.dim, t: d.label, raw: true, ic: MO_IC.chips, fn: function () { ctx.set("mc.fl", d.pg + "|" + d.dim); } }; }), b, { kind: "mcfl" }); });
            paint(function () { var x = mcOne(), d = x && x.fl ? flDims().filter(function (y) { return y.pg === x.fl[0] && y.dim === x.fl[1]; })[0] : null; nm.textContent = d ? d.label : x && x.fl ? x.fl[1] : ""; b.setAttribute("aria-label", colon(T("Filter"), nm.textContent)); });
            return b; } },
          { ctl: "pair", label: "From, to", keys: ["mc.lo", "mc.hi"], letters: ["", "→"], ids: ["lo", "hi"], names: ["From", "To"], min: MO.LIM.range[0], max: MO.LIM.range[1], step: 1, dec: 2, id: "ed-mc-range", when: function () { var x = mcOne(); return !!x && ctlSrc(x) === "range" && !drives(x); } },
          { ctl: "text", key: "mc.list", label: "Values", id: "ed-mc-list", max: 600, hint: T("Its values, with a comma between them"), when: function () { var x = mcOne(); return !!x && ctlSrc(x) === "list" && !drives(x); } },
          { ctl: "text", key: "mc.scn", label: "Scenes", id: "ed-mc-scn", max: 300, hint: T("Their names, with a comma between them; a name taken away removes its scene"), when: function () { return scOn(mcOne()); } },
          { ctl: "button", key: "mc.sck", label: "Now", id: "ed-mc-sck", icon: scIc(), words: "Keep as a scene", hint: T(P.scenes ? P.scenes.said : ""), when: function () { return scOn(mcOne()); }, act: function () {
            var x = mcOne(); if (!scOn(x)) return; var a = scTake(x), nx = P.scenes.add(x.sc, T("Scene") + " " + (x.sc.length + 1), a);
            if (!nx) { say(x.sc.length >= P.scenes.LIM.n ? "A controller keeps eight scenes at most." : "No other controller stands here: nothing to keep."); return; }
            mcEdit(function () { ctlPut(x, { sc: nx, at: nx.length - 1 }); E.changed = true; }); say("Kept: where the controllers stand now is a scene."); } },
          { ctl: "button", key: "mc.scr", label: "The scene lit", id: "ed-mc-scr", icon: IC.redo || scIc(), words: "Keep it again", hint: T("The scene lit keeps where the controllers stand now"), when: function () { return scOn(mcOne()); }, act: function () {
            var x = mcOne(); if (!scOn(x)) return; var nx = P.scenes.retake(x.sc, x.at || 0, scTake(x)); if (!nx) return;
            mcEdit(function () { ctlPut(x, { sc: nx }); E.changed = true; }); say("The scene lit keeps where the controllers stand now."); } },
          { ctl: "pair", label: "Up, from, to", keys: ["mc.lo2", "mc.hi2"], letters: ["", "→"], ids: ["lo2", "hi2"], names: ["From", "To"], min: MO.LIM.range[0], max: MO.LIM.range[1], step: 1, dec: 2, id: "ed-mc-range2", when: function () { var x = mcOne(); return !!x && x.ck === "pad" && !drives(x); } },
          { ctl: "text", key: "mc.nx", label: "Across is", id: "ed-mc-nx", max: MO.LIM.nm, place: function () { return T("Across"); }, when: function () { var x = mcOne(); return !!x && x.ck === "pad"; } },
          { ctl: "text", key: "mc.ny", label: "Up is", id: "ed-mc-ny", max: MO.LIM.nm, place: function () { return T("Up"); }, when: function () { var x = mcOne(); return !!x && x.ck === "pad"; } },
          { ctl: "num", key: "mc.at", label: "Starts at", id: "ed-mc-at", step: 1, dec: 2, min: MO.LIM.range[0], max: MO.LIM.range[1] },
          { ctl: "num", key: "mc.at2", label: "Second at", id: "ed-mc-at2", step: 1, dec: 2, min: MO.LIM.range[0], max: MO.LIM.range[1], when: function () { var x = mcOne(); return !!x && MO.two(x) && !(x.tile && x.dv); } },      // a range's second handle, a pad's point up (plan steps CT3, CT6)
          { ctl: "slider", key: "mc.s", label: "Each value", id: "ed-mc-s", min: 0.2, max: 10, step: 0.2, unit: "s", dec: 1, when: function () { var x = mcOne(); return !!x && x.ck === "play"; } },
          standRow()].concat(wfRows()) };      // wired by a formula (plan step FX6)
    }
    // what follows a controller keeps following only while it stands; a controller reads a chart only while it stands (the engine's rule)
    function moTidy() { if (MO && E.mode === "slide" && !E.dk && coreBuilt("motion")) { var objs = cv().objs || []; objs.forEach(function (q) { if (q.mo && !moFits(q)) delete q.mo; }); MO.held(objs); } }
