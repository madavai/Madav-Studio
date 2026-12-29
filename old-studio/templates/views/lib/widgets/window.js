  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: BKCMP, BKHOLD, BKKIND, blockFigs, blockPlay, blockShow, closeWin, figsLead, figsOf, fxBase, fxClean, fxOn, fxStyle, LOOKS, lookTile,
    openFigures, part, partNew, tcOf, TFS, THING, thingClean, thingName, thingSays, tileTb, win
  offers on PORTAL: fxFile
  uses model.js: ctlFollow, ctlThing, D, DIMS, env, h, KINDS, LIVE, root, view, X
  uses lines.js: isOn, LENS
  uses kpi.js: at, can, copy, layout, state, tabNow, tabsOf
  uses hand.js: askEdit, blockSet, editOn, GRID, select, TBED
  uses heads.js: coreOk
  uses on PORTAL cards.js: cards
  uses on PORTAL tables.js: tables
  uses on PORTAL model.js: farNode, farNode.head, figuresWin
  set by hand.js: BKCMP. Why: the side a living block's Compare was turned to for the moment: a new engine takes it over while the dashboard is edited
    (`took`). Taken apart: with HOLD, BKHOLD, BKKIND, BKCMP and TFS it is one thing, what the visit holds, and gets one holder.
  set by hand.js: BKHOLD. Why: the figures a reader gave a living block for the moment: a new engine takes them over (`took`). Taken apart: as for
    BKCMP.
  set by hand.js: BKKIND. Why: the kind a reader gave a living block for the moment: a new engine takes it over (`took`). Taken apart: as for BKCMP.
  set by hand.js: TFS. Why: the filters a reader set on a table for the moment: a new engine takes them over (`took`). Taken apart: as for BKCMP.
  set by standing.js: BKCMP. Why: emptied when another view opens. Taken apart: as for hand.js, the holder offers to empty what the visit holds.
  set by standing.js: BKHOLD. Why: emptied when another view opens, or when it became part of a saved view. Taken apart: as for BKCMP.
  set by standing.js: BKKIND. Why: emptied when another view opens, or when it became part of a saved view. Taken apart: as for BKCMP.
  set by standing.js: TFS. Why: emptied when another view opens. Taken apart: as for BKCMP.
  set by options.js: win. Why: the window of options just opened, so that `closeWin` can close it. Taken apart: whoever opens it hands it over, and
    the closing stays in one place.
  */
  // ---- the window that adds or changes a KPI. Only what can be drawn is offered; what cannot is said in words, and the
  // KPI is shown as it will look before it is added.

  // ---- a component of a reader's own slide (the owner: "inside that slide the user should be able to add components"): a
  // heading, a text, a list, numbered steps, a statement, a figure typed by hand, a table or a picture. A description like
  // every KPI (a text tile with a `kind`), so it is kept, moved, sized, shared and carried as one; there is no data behind it.
  // ---- a table tile is the one table (step N15e; the owner's observation 84: "The same table everywhere: one central table component;
  // a dashboard tile can be this table with the same panel and every option above, and its filters may filter the whole dashboard").
  // What is kept is a value of the dashboard's arrangement: the tile's `tb`, a table cleaned by the canvas's table rule (its cells, its
  // look, its filters, formats, formulas and tools of steps N15a to N15d), and `fd` 1 where its filters filter the dashboard. A tile
  // of words typed in a grid before keeps them in `note` until it is first typed in place, when they become its `tb`. Since plan step U3b
  // (the owner's observation 110) it is typed where it stands, on the dashboard's own editing screen, with the slide's whole Table panel:
  // "Open the table's panel" (the table icon on the tile's head, or a double click on it) opens that screen with the tile chosen; every
  // change there is kept with the tile, and the visit is one step of the dashboard's Undo. No separate table screen.
  var TFS = {}, LKP = {};
  // ---- THE ONE TEXT AND THE ONE PICTURE on a tile (plan step OL2; the owner's observations 247 and 253: "Converted once, old code
  // deleted": "from then on the slide's text and picture (styles, lists, letters, crop, fit, alt text) everywhere"). A tile of words
  // (`kind: "text"`) or a picture (`kind: "pic"`) keeps the canvas's own thing as `ob` ({ k: "text", paras, f, to } or { k: "pic", src,
  // crop, fit, op, alt, f }), as a table tile keeps `tb` and a living block `bk`: cleaned by the canvas's rule (`thingClean`), drawn by
  // the canvas's renderer (PORTAL.canvas.thingTile), changed on the editing screen by the slide's own stage laid over the tile, with the
  // slide's cards. A tile kept before (a heading, a text, a list, steps, a statement, a figure typed, a link, a picture: `title`,
  // `note`, `val`, `runs`, `fx`, `img`) is read once into that thing by the canvas's own carry (`partNew`: PORTAL.canvas.tileThing), and
  // a table typed as lines into the one table. No second drawing of words or of a picture stands here.
  var THING = { text: 1, pic: 1, shape: 1, icon: 1, ctl: 1 };      // a controller as a tile (plan step CT1): the slide's own controller, PORTAL.dctl says what it drives on the page
  //      // a shape and an icon as tiles in the grid (plan step OL-3; the owner's observations 247 and 253)
  var PARTOLD = { head: 1, para: 1, list: 1, steps: 1, quote: 1, fig: 1, link: 1, pic: 1 }, TOB = "otile000";
  function thingClean(ob, k) {
    var C9 = PORTAL.canvas; if (!C9 || !C9.obj || !ob || typeof ob !== "object" || !THING[k] || ob.k !== k) return null;
    var q = C9.obj(Object.assign({}, ob, { id: TOB, x: 0, y: 0 }), "slide"); if (!q || q.k !== ob.k) return null;
    if (q.k === "ctl") { ["shows", "se", "pk", "on", "mo", "rc", "memo", "hide", "g", "rot", "src"].forEach(function (n) { delete q[n]; }); return q; }      // a controller keeps its name; on a dashboard it reads no chart of a slide (its months are the dashboard's: `dv`), and steps through the dashboard's looks (`lk`, step AF-E2)
    var rot9 = (q.k === "shape" || q.k === "icon") && typeof q.rot === "number" ? q.rot : 0;      // a shape or an icon turned inside its tile (plan step OL-3b; the tile itself never turns: the owner's observation 323)
    ["shows", "se", "pk", "on", "mo", "rc", "memo", "hide", "g", "nm", "rot"].forEach(function (n) { if (n !== "memo" || q.k !== "text") delete q[n]; }); if (rot9) q.rot = rot9;      // a text keeps its Note, the line under it (observation 361)      // a tile's own: its steps, its note, hidden; what a click does and what it follows come to dashboards with plan step OL-3
    if (q.k === "pic" && !q.src) return null;
    if (q.k === "icon" && !q.ic) return null;
    if (q.k === "shape") { ["j1", "j2", "br"].forEach(function (n) { delete q[n]; }); /* `kf` stays: a shape that fills to a figure fills on a tile too (plan step OL-3b) */ if (PORTAL.canvas.LINES && PORTAL.canvas.LINES.indexOf(q.p) >= 0) return null; }      // a line between two tiles is a connector of the dashboard (PORTAL.dmove), never a tile
    if (q.k === "text") { q.w = 4; q.h = 1; }      // its tile gives a text its width and its words its height: no size of its own is kept
    return q;
  }
  function thingName(ob) { var p = ob && Array.isArray(ob.paras) ? ob.paras.filter(function (x) { return x && String(x.t || "").trim(); })[0] : null; return p ? String(p.t).replace(/\s+/g, " ").trim().slice(0, 80) : ""; }
  function thingSays(ob) { return !!(ob && (ob.k === "shape" || ob.k === "icon" || ob.k === "ctl" ? true : ob.k === "pic" ? ob.src : (ob.paras || []).some(function (p) { return String(p.t || "").trim(); }))); }
  function partNew(d) {
    var C9 = PORTAL.canvas; if (!d || d.form !== "text" || d.ob || !C9) return d;
    if (d.kind === "table" && !d.tb && String(d.note || "").trim() && C9.obj) { var n0 = {}; Object.keys(d).forEach(function (x) { if (x !== "note") n0[x] = d[x]; }); n0.tb = tileTb(d); n0.note = ""; return n0.tb ? n0 : d; }
    if (!d.kind) d = Object.assign({}, d, { kind: "para" });      // the form "Text" kept with no kind (a title and a note) was drawn as a paragraph: read into the one text as one (step WK2)
    if (!PARTOLD[d.kind] || !C9.tileThing) return d;
    var t = C9.tileThing(d, { name: function (key) { return PORTAL.shell && PORTAL.shell.title ? PORTAL.shell.title(key) || "" : ""; } }); if (!t) return d;
    var n = {}; Object.keys(d).forEach(function (x) { if (!/^(note|val|runs|fx|img|to|tsz|tw|tc|align|title)$/.test(x)) n[x] = d[x]; });
    n.kind = t.ob.k === "pic" ? "pic" : "text"; n.ob = t.ob; n.title = t.title || ""; if (t.memo && !String(d.memo || "").trim()) n.memo = t.memo;
    return n;
  }
  // the box a tile of the one text wears is drawn by the canvas's own rule where the tile is drawn (PORTAL.canvas.thingTile with
  // `box`: the renderer's `boxLook`, as on a slide): the second drawing of it that stood here (`thingBox`) is deleted (step AF-D,
  // audit finding F9); a picture's border, corner and effects are the picture's own, drawn on it as on a slide
  // the canvas's look as a chart's tile keeps one (Copy the look from a tile of the one text or picture to a chart's tile): the
  // same values, by the one cleaner
  function lookTile(f) { return fxClean(f); }
  // where a text or a picture leads (its thing's `to`): a page of the portal, or a saved view; one this file does not hold is said
  function leadCan(to) { var R = PORTAL.shell.routes || {}; return !!R[to] || (/^bm-/.test(to) && !!PORTAL.shell.bookmarks && PORTAL.shell.bookmarks.list().some(function (b) { return "bm-" + b.id === to; })); }
  function leadGo(to) { if (/^bm-/.test(to) && PORTAL.shell.bookmarks) { PORTAL.shell.bookmarks.go(to.slice(3)); return; } if ((PORTAL.shell.routes || {})[to]) location.hash = "#" + to; }
  // a table tile's filter set for the moment: the linked charts that follow it are drawn again (plan step U3c)
  function lkFollow(id) { (LKP[id] || []).forEach(function (x) { if (x.n.isConnected) x.f(); }); }
  function tileTb(def) {
    if (def.tb) return JSON.parse(JSON.stringify(def.tb));
    var rows = String(def.note || "").split("\n").filter(function (l) { return l.trim(); }).map(function (l) { return l.split("|").map(function (c) { return c.trim(); }); });
    var n = rows.reduce(function (a, r) { return Math.max(a, r.length); }, 0) || 3; if (!rows.length) rows = [["", "", ""], ["", "", ""]];
    var C9 = PORTAL.canvas, cells = rows.slice(0, C9.LIMITS.rows).map(function (r) { var out = []; for (var i = 0; i < Math.min(n, C9.LIMITS.cols); i++) { var t = r[i] || "", c = { t: t }; if (t && C9.tnum(t)) c.r = "v"; out.push(c); } return out; });
    return C9.obj({ k: "table", head: 1, rows: cells, x: 0.5, y: 0.6, w: 6, h: Math.max(0.5, cells.length * 0.34) }, "slide");
  }
  function tileTableTools(pn, def) {
    if (!can || !PORTAL.editor || !PORTAL.canvas || !PORTAL.canvas.table || document.documentElement.hasAttribute("data-file")) return;
    var hd = pn.querySelector(":scope > .panel-head"), hr = (hd || pn).querySelector(":scope > .wg-hr");
    if (!hr) { hr = h("div", { cls: "wg-hr" + (hd ? "" : " wg-hrf") }); (hd || pn).appendChild(hr); }
    var b = h("button", { type: "button", cls: "wg-hib wg-tbed app-only", id: "wg-tbed-" + def.id, title: "Open the table's panel", "aria-label": "Open the table's panel" }, [X.icon(["M3.5 4.5h17v15h-17z", "M3.5 9.5h17", "M3.5 14.5h17", "M9.17 4.5v15", "M14.83 4.5v15"])]);
    b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); tileTableOpen(def.id); });
    hr.insertBefore(b, hr.firstChild);
    if (def.tb) pn.addEventListener("dblclick", function (e) { if (e.target.closest && e.target.closest(".cv-tfb, .cv-tgb, .cv-tfm, button, a")) return; e.preventDefault(); tileTableOpen(def.id); });
  }
  function tileTableOpen(id) {
    /*app<*/
    var x = at(id); if (x < 0) return;
    if (editOn()) { select(id); return; }                           // on the editing screen already: the tile chosen, its table in hand
    if (!askEdit({ choose: id }) && PORTAL.shell.say) PORTAL.shell.say("The table's panel cannot be opened here.");
    /*>app*/
  }
  // its filters filter the whole dashboard (`fd`): a column whose heading names one of the dashboard's groupings (any capitals) and
  // whose filter keeps values sets that grouping's filter to the same values; a filter taken off takes the grouping's off
  function tileFilters(def, fl) {
    if (!PORTAL.kpiHost.filtOn(LENS ? "slides" : "dashboards")) return;      // Page filters switched off here: its filters filter the table alone (the core engine's row `filt`, step AF-E1)
    PORTAL.tables.tofilt(def.tb, fl, DIMS).forEach(function (t) {      // which column sets which grouping: the one rule of a slide's table and a tile's (step AF-E1)
      var want = t.want, names = (D && D.dims && D.dims[t.dim]) || [], pairs = [];
      names.forEach(function (nm, i) { var on = isOn(t.dim, i), should = !!want && want.indexOf(String(X.name(t.dim, i)).toLowerCase()) >= 0; if (on !== should) pairs.push([t.dim, i]); });
      if (pairs.length) env.choose(pairs);
    });
  }
  // ---- a living block on a tile (plan step LD1; the owner's observation 161: "I need these blocks also in dashboards on the bottom
  // options"). What is kept is a value of the dashboard's arrangement, as a table tile's `tb` is: the tile's `bk`, a block cleaned by the
  // blocks' own rule (PORTAL.blocks.tile: its kind and options, where its figures come from, its motion: the time of its "Plays"
  // follower, which is its speed). No second block engine: the figures are this page's own (`figs`, read under the page's filters, so
  // the block follows them; of another source, under a view of its own as a chart of that source is), the drawing is the canvas's
  // (`blockTile`), the play is L1's mover on the motion engine. It plays as the dashboard opens (or a tab shows it, or the presentation
  // starts), keeps its time while a filter draws it again, stands finished on the editing screen (its card's Play plays it there) and
  // with reduced motion.
  var BKCMP = {};                                                     // the side a tile's Compare switch was turned to, for the moment (plan step LO2)
  var BKT = {}, BKL = {}, BKHOLD = {}, BKKIND = {}, BKNAV = 0;      // BKKIND: a kind picked in a tile's head where it is read, for the moment (plan step L7)
  if (typeof window !== "undefined") window.addEventListener("hashchange", function () { BKNAV++; });
  // the show begins on the page that stands: it is not drawn again, so its blocks are painted once more and play from their start (step FX22);
  // as each further page of the dashboard comes (`data-pz-page`, step HD1 of the ten) those on it do
  var BKSHOW = 0, BKPRES = false, BKPAGE = "";
  function blockShow() {
    var on = PORTAL.presenting(), pg = root.host.getAttribute("data-pz-page") || "", go = on && (!BKPRES || pg !== BKPAGE); BKPRES = on; BKPAGE = pg; if (!go || root.host.hidden) return; BKSHOW++;
    Object.keys(BKT).forEach(function (id) { var n = BKT[id].n; if (n && n.isConnected && n._cvPaint && !n.closest("[data-out]")) n._cvPaint(); });
  }
  function blockFigs(b) {
    var BL = PORTAL.blocks, F = null; if (!b) return null;
    if (b.from === view && b.kpi) { try { var E0 = LIVE.eng[view]; F = E0 && E0.figs ? BL.figs(E0.figs({ kpi: b.kpi, mx: b.mx }, false)) : null; } catch (e) { F = null; } return F || b.fg || BL.sample(b.bk); }
    return PORTAL.canvas.blkFigs({ id: "otile000", bk: b.bk, from: b.from, kpi: b.kpi, fg: b.fg, mx: b.mx }, BKL);
  }
  function blockPaint(def, host, again, plain) {
    var BL = PORTAL.blocks, C9 = PORTAL.canvas; if ((!host.isConnected && !plain) || !def.bk) return;
    var b0 = BKKIND[def.id] || def.bk, q = BL.thing(b0, "", host.clientWidth || 560); if (!q) return;
    q.fg = blockFigs(BKHOLD[def.id] ? Object.assign({}, b0, { kpi: BKHOLD[def.id], fg: null }) : b0); delete q.from; delete q.kpi; if (def.title) q.name = def.title;
    if (BKCMP[def.id] != null) q.cmpNow = BKCMP[def.id]; host._bkCmpSet = function (sd) { BKCMP[def.id] = sd; };
    // a block tile that follows a controller by itself (plan step CT1c): its mover is handed the tile's motion and the controller as
    // it stands, and lays the block as on a slide (its playing, its side, how many: the mover's own `blkLay`)
    var fo9 = plain ? null : ctlFollow(), fm9 = fo9 ? fo9.mo[def.id] : null, fc9 = fm9 ? fo9.ctl[fm9.by.id] : null; if (fc9) q.mo = fm9;
    C9.blockTile(host, q, {});
    host._cvPaint = function () { blockPaint(def, host); };
    var de = document.documentElement, ed = editOn(), ts = tabsOf(), T0 = BKT[def.id];
    var sig = JSON.stringify([def.bk.bk, def.bk.mo || null, BKNAV, ts.length ? tabNow(ts) : "", BKSHOW, ed, fc9 ? fm9 : 0]);
    if (plain || de.hasAttribute("data-plain-out")) return;            // nothing plays in the PDF report: it stands finished
    if (fc9) { if (!T0) { T0 = BKT[def.id] = { n: host, sig: sig, play: false }; T0.mv = C9.mover({ root: function () { return T0.n && T0.n.isConnected ? T0.n : null; }, host: root, px: 96 }); } else if (T0.sig !== sig) { T0.mv.reset(); T0.sig = sig; } T0.n = host; T0.mv.take([q, fc9], { px: 96 }); T0.mv.paint(); return; }      // where its controller stands, on the editing screen too
    if (ed && !(T0 && T0.play) && !again) { if (T0) { T0.mv.reset(); delete BKT[def.id]; } return; }      // on the editing screen it stands finished
    // it plays as it comes into view (plan step LO1): the mover's own first-seen rule waits for it, as on a slide (`waits1`: a block's
    // `vw`; step AF-G, the tile's own observer deleted)
    if (!T0) { T0 = BKT[def.id] = { n: host, sig: sig, play: !!again }; T0.mv = C9.mover({ root: function () { return T0.n && T0.n.isConnected ? T0.n : null; }, host: root, px: 96 }); }
    else if (T0.sig !== sig || again) { T0.mv.reset(); T0.sig = sig; if (again) T0.play = true; }
    if (!ed) T0.play = false;
    T0.n = host; T0.mv.take([q], { px: 96 }); T0.mv.paint();
  }
  // a chart tile's own small head on a block's tile (the owner's observation 200, chosen "Add the head": "Follow the same principles
  // as any other chart that gets added ... Use the same codebase and logic"): Measure and By by the one head of a chart
  // (PORTAL.farNode.head, PORTAL.chead), each choice checked by the page's own rule. Its form button is left out: a block's kind is
  // its form. On the editing screen a choice is kept with the tile (one step of Undo); read, it is for the moment, as a chart's
  function blockKpi(def) { return BKHOLD[def.id] || def.bk.kpi; }
  function blockHead(pn, def) {
    var b = def.bk, FN = PORTAL.farNode; if (!b || !b.from || !b.kpi || !FN || !FN.head || document.documentElement.hasAttribute("data-plain-out") || !coreOk("blk")) return;      // not while Living blocks is switched off here (plan step OL1)
    var E1 = LIVE.eng[b.from] || null, A1 = null; if (!E1 || !E1.about || !E1.put || !E1.art) return;
    try { A1 = E1.about({ kpi: blockKpi(def) }, true); } catch (x) { A1 = null; } if (!A1 || !A1.d) return;
    // since plan step L7 (the owner's observation 230: "Yes, the same head": "Measure, By, filter, the chart icon"): the form button is the
    // block's kind, drawn by its own small drawing (a click lists the living blocks; one picked is `PORTAL.blocks.retype`); kept or held as
    // Measure and By are; its filter is the head's own button (plan step FT1)
    var BL = PORTAL.blocks, kb = BKKIND[def.id] || b;
    // only the kinds that can draw this tile's own figures (observation 345: "only allow blocks that are relevant and can work"): the blocks'
    // own rule (`suits`) asked of the tile's measure, groupings and the page's months; the kind kept and the one shown always stay listed
    var K0 = blockKpi(def) || {}, mOwn = [K0.m, K0.m2].filter(Boolean).map(String), dOwn = (Array.isArray(K0.dims) ? K0.dims : []).map(String);
    var AOWN = { measures: (A1.measures || []).filter(function (x) { return x && mOwn.indexOf(String(x[0])) >= 0; }), dims: (A1.dims || []).filter(function (x) { return x && dOwn.indexOf(String(x[0])) >= 0; }), months: A1.months };
    if (!AOWN.measures.length) AOWN.measures = (A1.measures || []).slice(0, 1);
    function fitsOwn(k) { try { return !BL.suits || BL.suits(k, AOWN).ok; } catch (x) { return true; } }
    function keep(nb, said) { if (editOn()) { delete BKHOLD[def.id]; delete BKKIND[def.id]; blockSet(def.id, nb, { said: said }); } else { BKKIND[def.id] = nb; delete BKHOLD[def.id]; env.render(); } }
    var hd = FN.head(pn, { e: E1, a: A1, it: { id: def.id }, kept: editOn(), set: function (d2) {
      if (editOn()) { delete BKHOLD[def.id]; var nb = copy(def.bk); nb.kpi = copy(d2); delete nb.fg; delete nb.pa; delete nb.pb; blockSet(def.id, nb, { said: "The block's figures were changed." }); }
      else { BKHOLD[def.id] = copy(d2); env.render(); }
    }, kinds: BL && BL.retype ? { now: kb.bk, home: b.bk, art: BL.ART, list: BL.KINDS.filter(function (k) { return k === kb.bk || k === b.bk || fitsOwn(k); }).map(function (k) { return [k, k === kb.bk ? BL.called(kb) : BL.NAMES[k]]; }), pick: function (k) { var nb = BL.retype(kb, k); if (nb) { if (BKHOLD[def.id]) nb.kpi = copy(BKHOLD[def.id]); delete nb.fg; keep(nb, "The block is drawn another way."); } } } : null });
    if (!hd) return; pn.classList.add("wg-own", "wg-bkh");
  }
  // the block of a tile played again from its start where it stands (its card's Play, on the editing screen)
  function blockPlay(id) { var n = GRID ? GRID.querySelector('[data-wg="' + id + '"] .wp-bk') : null, x = at(id); if (!n || x < 0 || !layout[x].bk) return false; blockPaint(layout[x], n, true); return true; }
  function part(def, why) {
    // a component not yet written (placed from the insert bar): its place on the page, saying what it waits for
    // a place a template keeps (a chart, a picture, a link still to choose) says what goes there in the template's words
    if (why) return X.panel(def.size + " wg-kpi wg-text wg-part wg-pempty wg-p-" + def.kind + (def.ph ? " wp-ph" : "") + (TBED && TBED.id === def.id ? " wg-pted" : ""), "", "", h("div", { cls: "wp wp-wait app-only" }, [X.icon(PICON[def.kind === "text" ? "para" : def.kind] || PICON.para), h("span", {}, [h("b", { text: (def.ph && def.title) || KINDS[def.kind] || "Chart" }), h("small", { text: def.ph && def.note && def.kind !== "table" ? def.note + " " + why : why })])]));
    var k = def.kind, body;
    if (THING[k] && def.ob && PORTAL.canvas && PORTAL.canvas.thingTile) {      // the one text, the one picture (plan step OL2): the canvas's own thing, drawn as on a slide
      var xh = h("div", { cls: "wp-cvt wp-xt" + (TBED && TBED.id === def.id ? " wp-cved" : "") }), lead = def.ob.to || "";
      var paintX = function () {
        if (!xh.isConnected && !document.documentElement.hasAttribute("data-plain-out")) return;
        PORTAL.canvas.thingTile(xh, k === "ctl" ? Object.assign({}, def.ob, ctlThing(def)) : def.ob, { box: px0 });      // a controller: its list the page's own and where it stands now (plan step CT1); a text's box worn by the tile (step AF-D)
        var go = lead ? (k === "pic" ? xh : xh.querySelector(".cv-go")) : null; if (!go) return;
        if (leadCan(lead)) { go.setAttribute("role", "link"); go.tabIndex = 0; go.classList.add("wp-leads"); } else go.title = "This page is not part of this file";
      };
      if (lead) {
        var leadOn = function (e) { if (editOn() || !leadCan(lead)) return; var t = e.target, g = k === "pic" ? xh : t && t.closest ? t.closest(".cv-go") : null; if (!g || (e.type === "keydown" && e.key !== "Enter")) return; e.preventDefault(); e.stopPropagation(); leadGo(lead); };
        xh.addEventListener("click", leadOn); xh.addEventListener("keydown", leadOn);
      }
      var px0 = X.panel(def.size + " wg-kpi wg-text wg-part wg-p-" + k + (def.ph ? " wp-ph" : ""), k === "pic" ? def.title || "" : "", "", h("div", { cls: "wp wp-cvw" }, [xh]));
      if (document.documentElement.hasAttribute("data-plain-out")) paintX();      // written to the PDF report: at once
      px0._paint = paintX; setTimeout(paintX, 0);      // (`_paint`: drawn at once where its file is written, step FX12)
      if (typeof ResizeObserver === "function") { var lastX = 0; new ResizeObserver(function () { var w0 = xh.clientWidth; if (w0 && Math.abs(w0 - lastX) > 2) { lastX = w0; paintX(); } }).observe(xh); }
      return px0;
    }
    var atOnce = null;
    if (k === "table" && def.tb && PORTAL.canvas && PORTAL.canvas.tableTile) {      // the one table (step N15e): drawn as on a slide, every option of its panel
      var host = h("div", { cls: "wp-cvt" + (TBED && TBED.id === def.id ? " wp-cved" : "") }), TF0 = TFS[def.id] || (TFS[def.id] = {});      // typed in place on the editing screen: the screen draws it there, its own drawing keeps its room (plan step U3b)
      body = h("div", { cls: "wp wp-cvw" }, [host]);      // under the row of its icons, inside the tile's padding on every side (PORTAL.tables.inset, plan step U15f)
      var paintT = function () { if (!host.isConnected) return; PORTAL.canvas.tableTile(host, def.tb, { tf: TF0, done: function (id, fl) { if (def.fd) tileFilters(def, fl); lkFollow(def.id); } }); };
      setTimeout(paintT, 0); atOnce = paintT;
      if (typeof ResizeObserver === "function") { var lastW = 0; new ResizeObserver(function () { var w0 = host.clientWidth; if (w0 && Math.abs(w0 - lastW) > 2) { lastW = w0; paintT(); } }).observe(host); }
    }
    else if (k === "lchart" && PORTAL.canvas && PORTAL.canvas.chartTile) {      // a linked chart (plan step U3c): the canvas's own chart of its table tile's figures and filters, as on a slide
      var lh = h("div", { cls: "wp-cvt wp-lk" });
      body = h("div", { cls: "wp wp-cvw" }, [lh]);
      var paintL = function () {
        if (!lh.isConnected) return; var tid = def.lk && def.lk.tb, x0 = tid ? at(tid) : -1, tt = x0 >= 0 && layout[x0].kind === "table" ? layout[x0] : null, tb = tt && tt.tb ? tt.tb : null;
        var w = Math.max(2, (lh.clientWidth || 480) / 96), list = PORTAL.tables.linkObjs(def.lk, tb, { w: w, h: Math.max(2.2, Math.min(3.6, w * 0.5)) });
        if (!list) return; PORTAL.canvas.chartTile(lh, list, { tf: tt ? TFS[tt.id] || (TFS[tt.id] = {}) : {} });
      };
      if (def.lk) (LKP[def.lk.tb] = (LKP[def.lk.tb] || []).filter(function (f) { return f.n.isConnected; })).push({ n: lh, f: paintL });
      setTimeout(paintL, 0); atOnce = paintL;
      if (typeof ResizeObserver === "function") { var lastL = 0; new ResizeObserver(function () { var w0 = lh.clientWidth; if (w0 && Math.abs(w0 - lastL) > 2) { lastL = w0; paintL(); } }).observe(lh); }
    }
    else if (k === "block" && def.bk && PORTAL.canvas && PORTAL.canvas.blockTile && PORTAL.blocks) {      // a living block (plan step LD1): the canvas's own block, drawn and played as on a slide
      var bh = h("div", { cls: "wp-cvt wp-bk" });
      body = h("div", { cls: "wp wp-cvw" }, [bh]);
      var paintB = function () { blockPaint(def, bh); };
      if (document.documentElement.hasAttribute("data-plain-out")) blockPaint(def, bh, false, true);      // written to the PDF report: at once, in its finished state
      else setTimeout(paintB, 0);
      if (typeof ResizeObserver === "function") { var lastB = 0; new ResizeObserver(function () { var w0 = bh.clientWidth; if (w0 && Math.abs(w0 - lastB) > 2) { lastB = w0; paintB(); } }).observe(bh); }
    }
    else body = h("p", { cls: "wg-note", text: def.note });
    var named = k === "table" || k === "block";
    // a tile can lead to a page of the portal (the owner: "a user should be able to link pages to other pages"): a pill with the page's
    // name under it (a table, a block; a text and a picture say it themselves, by their thing's own `to`). A page this file does not
    // hold is said, not linked.
    if (def.to) {
      var there = !!(PORTAL.shell.routes || {})[def.to], bm = /^bm-/.test(def.to) && PORTAL.shell.bookmarks ? PORTAL.shell.bookmarks.list().filter(function (b) { return "bm-" + b.id === def.to; })[0] : null, arrow = X.icon(["M5 12h14", "M13 6l6 6-6 6"]);
      var tn = bm ? bm.name : there ? PORTAL.shell.title(def.to) : "", go = bm || there ? h("button", { type: "button", cls: "wp-go", title: bm ? "Open " + bm.page + " in this saved view" : "Open " + tn }, [h("span", { text: "Open " + tn }), arrow])
        : h("span", { cls: "wp-go off", title: "This page is not part of this file" }, [h("span", { text: "A page that is not here" })]);
      if (bm || there) go.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); leadGo(def.to); });
      body.appendChild(h("p", { cls: "wp-goline" }, [go]));
    }
    var pn = X.panel(def.size + " wg-kpi wg-text wg-part wg-p-" + k + (def.ph ? " wp-ph" : ""), named ? def.title || "" : "", "", body);
    if (atOnce) pn._paint = atOnce;      // a table and a linked chart, as a picture above: drawn at once where the file is written (step FX14)
    if (k === "table") tileTableTools(pn, def);
    if (k === "block") blockHead(pn, def);
    return pn;
  }
  // ---- the format of a tile (the owner, 9 December 2026, observation 6, item t: "I want all of this as a central capability. We
  // will use this inside the dashboard, inside slides when creating an individual slide"; chosen: "the ribbon replaces the format
  // bar of 7 December" and "whole box, and selected words while typing"). The editing screen's panel acts on the tile chosen (plan step U3), a component's
  // window has the format ribbon (templates/ribbon.js, PORTAL.ribbon); (deleted since plan step OL2); here are the values, kept on the tile, and how
  // they are drawn. Values only, never HTML or code:
  //   fx    the whole box, by the ribbon's names: font, pt, b, i, u, s, c, hl, va (a text component's words, or a tile's title),
  //         al, an, lh, ls, ind, sb, sa (a text component's paragraphs; a title takes al), fill, fill2, fa, ln, lw, ld, pad, r,
  //         sh (the tile's box, any tile). A text component's `pt` is its main text's size; the rest of it follows in proportion.
  //   runs  { title | note | val: [{ t, b, i, u, s, c, hl, sup, sub, f, sz }] }: the words of a field formatted while typing,
  //         kept only while they spell the field exactly (a text changed elsewhere carries them by what stayed the same)
  // A colour is one of the theme's by its name (TOKS) or a #RRGGBB picked with the app's one colour control. A component
  // formatted with the bar of 7 December (`tsz`, `tw`, `align`, `tc`) is read into these values by `clean`.
  // a colour's name as this page draws it: a page's own names by its properties, the canvas's names by theirs (plan step OL2: one
  // rule of names, PORTAL.canvas; nothing kept changes colour)
  var TOKV = { brand: "var(--brand)", strong: "var(--brand-strong)", title: "var(--brand-title)", tx: "var(--tx)", tx2: "var(--tx2)", s2: "var(--s2)", s3: "var(--s3)", warn: "var(--warn)", bad: "var(--bad)",
    ink: "var(--brand-ink)", deep: "var(--brand-deep)", dark: "var(--tx)", grey: "var(--tx3)", white: "#FFFFFF", panel: "var(--panel)" };
  // the look's fields, limits, cleaner, reader and writer are the canvas's own (PORTAL.canvas.fmt, lookRead, lookWrite: plan step OL2)
  var LOOKS = PORTAL.cards;
  function tcOf(v) { return TOKV[v] || (/^#[0-9a-fA-F]{6}$/.test(String(v || "")) ? String(v) : ""); }
  var FXTB = 12;      // a tile's title, in points
  function fxFam(f) { return '"' + String(f).replace(/["\\;]/g, "") + '", var(--font)'; }
  function fxClean(f) { return PORTAL.canvas.fmt(f); }
  // what the box shows before anything is set: a tile's title, the house theme's look
  function fxBase(d) { return { pt: FXTB, b: 0, i: 0, u: 0, s: 0, al: "left", an: "t", sh: 1, lh: 1.25, ls: 0, sb: 0, sa: 0 }; }
  // the box's values on the tile; what is set here is taken off again before it is set anew (`node._fx`)
  function fxOff(n) {
    var o = n && n._fx; if (!o) return;
    o.cls.forEach(function (c) { n.classList.remove(c); }); o.st.forEach(function (p) { n.style.removeProperty(p); });
    if (o.t) o.tst.forEach(function (p) { o.t.style.removeProperty(p); }); n._fx = null;
  }
  function fxPaint(c, a) {
    var css = tcOf(c); if (!css || a == null || a >= 1) return css; var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(css);
    return m ? "rgba(" + parseInt(m[1], 16) + "," + parseInt(m[2], 16) + "," + parseInt(m[3], 16) + "," + a + ")" : "color-mix(in srgb, " + css + " " + Math.round(a * 100) + "%, transparent)";
  }
  // the same format in a page's downloaded file (PORTAL.filePanel: a text written by the viewer): the box's and the words' look
  // as plain style declarations made of the cleaned values, and the words formatted while typing as [words, their style]
  // a chart tile's own colour and the colour of the members it does not light, for a page's downloaded file (plan step OL1b): the two
  // colours as values (a colour of the app's own, or a hexadecimal one, at its strength), which the viewer sets as the two properties
  // the app's tile wears (`fxOn`): a chart is coloured one way in the app and in its file
  PORTAL.fxTone = function (d) {
    var f = d && d.fx; if (!f || !(f.acc || f.oth || f.oa != null)) return null;
    var o = {}, a = f.acc ? fxPaint(f.acc, 1) : "", t = fxPaint(f.oth || f.acc || "brand", (100 - (f.oa != null ? f.oa : 55)) / 100);
    if (a) o.acc = a; if (t) o.oth = t;
    return o.acc || o.oth ? o : null;
  };
  // a shape's or an icon's finished drawing as values (plan step OL-3d): { w, h (pixels as drawn), rot?, vb: its drawing's own room,
  // els: [[mark, { its geometry }, its turnings, fill, border, border width, dashes, ends, joins, how strong the fill, the border and
  // the mark show, the fill's rule]], t?: its words, ts?: their size and colour }. Read from the canvas's own drawing (`thingTile`), so
  // no rule of a shape is written twice; a fill that is no plain colour (a gradient, a picture) goes as the colour the mark is drawn
  // on first
  var FX_GEO = { path: ["d"], rect: ["x", "y", "width", "height", "rx", "ry"], circle: ["cx", "cy", "r"], ellipse: ["cx", "cy", "rx", "ry"], line: ["x1", "y1", "x2", "y2"], polygon: ["points"], polyline: ["points"] };
  function fxShape(ob) {
    var C9 = PORTAL.canvas, host = h("div"), out = null; if (!C9 || !C9.thingTile || !document.body) return null;
    var W = Math.max(8, Math.round((+ob.w || 1) * 96)); host.style.cssText = "position:fixed;left:-99999px;top:0;visibility:hidden;pointer-events:none;width:" + W + "px";
    (typeof root !== "undefined" && root && root.appendChild ? root : document.body).appendChild(host);      // beside the page's own tiles, so the canvas's styles reach it
    try {
      var q = JSON.parse(JSON.stringify(ob)), rot = typeof q.rot === "number" ? q.rot : 0; delete q.rot; C9.thingTile(host, q, {});
      var sv = null, bestA = 0; Array.prototype.forEach.call(host.querySelectorAll("svg"), function (s) { var r = s.getBoundingClientRect(), a = r.width * r.height; if (a > bestA) { bestA = a; sv = s; } });
      if (sv) {
        var vbv = sv.viewBox && sv.viewBox.baseVal, br = sv.getBoundingClientRect(), vb = vbv && vbv.width > 0 && vbv.height > 0 ? [vbv.x, vbv.y, vbv.width, vbv.height] : [0, 0, br.width, br.height], els = [];
        var col = function (v) { v = String(v || ""); return /^(none|rgba?\([\d., ]+\))$/.test(v) ? v.replace(/\s+/g, "") : ""; }, n3 = function (v) { v = parseFloat(v); return isFinite(v) ? Math.round(v * 1000) / 1000 : 1; };
        Array.prototype.forEach.call(sv.querySelectorAll("path,rect,circle,ellipse,line,polygon,polyline"), function (e) {
          if (els.length >= 60 || e.closest("defs,clipPath,mask,pattern,marker,symbol")) return;
          var cs = getComputedStyle(e); if (cs.display === "none") return;      // (the holder itself is out of sight: what is hidden inside it is not asked)
          var tag = e.tagName.toLowerCase(), a = {}, tf = [], p = e; FX_GEO[tag].forEach(function (k) { var v = e.getAttribute(k); if (v != null && v !== "") a[k] = String(v).slice(0, 6000); });
          while (p && p !== sv) { var t = p.getAttribute && p.getAttribute("transform"); if (t) tf.unshift(t); p = p.parentNode; }
          var fill = col(cs.fill), st = col(cs.stroke);
          if (!fill && /^url\(/.test(cs.fill)) { var g9 = null; try { g9 = sv.querySelector(cs.fill.replace(/^url\(["']?/, "").replace(/["']?\)$/, "")); } catch (x) { g9 = null; } var s9 = g9 && g9.querySelector ? g9.querySelector("stop") : null; fill = s9 ? col(getComputedStyle(s9).stopColor) : ""; }
          els.push([tag, a, tf.join(" ").slice(0, 400), fill || "none", st || "none", n3(cs.strokeWidth), String(cs.strokeDasharray || "").replace(/px/g, "").slice(0, 60), cs.strokeLinecap, cs.strokeLinejoin, n3(cs.fillOpacity), n3(cs.strokeOpacity), n3(cs.opacity), cs.fillRule]);
        });
        if (els.length) {
          out = { w: Math.round(br.width) || W, h: Math.round(br.height) || Math.round((+ob.h || 1) * 96), vb: vb.map(n3), els: els }; if (rot) out.rot = Math.round(rot * 10) / 10;
          var words = Array.isArray(ob.paras) ? ob.paras.map(function (p) { return p && p.t != null ? String(p.t) : (p && p.runs || []).map(function (x) { return x.t || ""; }).join(""); }).join("\n").trim() : "";
          if (words) { var tn = host.querySelector(".cv-t, [translate=no] p, p"), tcs = tn ? getComputedStyle(tn) : null; out.t = words.slice(0, 2000); if (tcs) out.ts = [n3(tcs.fontSize), col(tcs.color) || "", /^(left|right|center)$/.test(tcs.textAlign) ? tcs.textAlign : "center", /^[1-9]00$/.test(tcs.fontWeight) ? tcs.fontWeight : "400"]; }
        }
      }
    } catch (e) { out = null; }
    host.remove(); return out;
  }
  // a tile of the one text or picture in a page's downloaded file (PORTAL.filePanel; plan step OL2): its thing as plain values the
  // file's small viewer draws without the canvas (observation 271: the file keeps its own viewer): the box's look and the words' look
  // as plain style declarations made of the cleaned values, each paragraph as [its role, its style, its words as [words, their style]],
  // a picture as its address, its size in pixels, its crop, its corner and its transparency. A colour of the canvas is one of the
  // file's own (brand, strong, text, quiet text), white, or a hexadecimal value; any other is left to the file's stylesheet
  PORTAL.fxFile = function (d) {
    var ob = d && d.ob, C9 = PORTAL.canvas; if (!ob || !C9 || !THING[d.kind]) return null;
    if (ob.k === "ctl") return null;      // a controller (plan step CT1): the file holds the lines it let through at the download
    var b = h("section"), f = ob.f || {}; if (ob.k === "text" && C9.thingTile) C9.thingTile(h("div"), ob, { box: b });      // a text's box by the canvas's own rule, as the tile wears it (step AF-D)
    var out = { box: b.getAttribute("style") || "" };
    // a shape and an icon (plan step OL-3d; decided: "drawn still, as values"; observation 271: the file's small viewer carries no
    // canvas): the canvas draws the thing once, out of sight, and its finished outline is read as plain values: the drawing's own
    // room, each mark's geometry, its fill, its border and how strong it shows, then the thing's words. Nothing moves there; a shape
    // that fills to a figure stands at the figure of the day the file was made
    if (ob.k === "shape" || ob.k === "icon") { var shp = fxShape(ob); if (!shp) return null; out.shape = shp; return out; }
    function ck(c) { var m = { brand: "brand", strong: "strong", ink: "tx", dark: "tx", deep: "tx", grey: "tx2" }[c]; return m ? tcOf(m) : /^#[0-9a-f]{6}$/i.test(String(c || "")) ? String(c) : c === "white" ? "#FFFFFF" : ""; }
    function px(pt) { return Math.round(pt * 4 / 3 * 100) / 100 + "px"; }
    function deco(x) { return [x.u ? "underline" : "", x.s ? "line-through" : ""].join(" ").trim(); }
    if (ob.k === "pic") {
      out.pic = { src: ob.src, alt: ob.alt || "", w: Math.max(1, Math.round(ob.w * 96)), h: Math.max(1, Math.round(ob.h * 96)) };
      if (ob.fit === "crop" && ob.crop) out.pic.crop = ob.crop.slice(); else if (ob.fit === "fit") out.pic.fit = "fit";
      if (f.r != null) out.pic.r = f.r; if (f.op != null && f.op < 100) out.pic.op = f.op;
      return out;
    }
    var S0 = C9.look(C9.house()).sizes, body = f.pt || S0.body, kk = body / S0.body, n = h("p"), ns = n.style, RS = { h: S0.heading, v: S0.title * 1.2, q: S0.heading * 1.3, by: S0.small };
    if (f.font) ns.fontFamily = fxFam(f.font); ns.fontSize = px(body); ns.lineHeight = String(f.lh || 1.2);
    if (f.fw || f.b != null) ns.fontWeight = String(f.fw || (f.b ? 700 : 400)); if (f.i) ns.fontStyle = "italic"; if (deco(f)) ns.textDecoration = deco(f);
    if (ck(f.c)) ns.color = ck(f.c); if (f.al) ns.textAlign = f.al; if (f.ls != null) ns.letterSpacing = px(f.ls);
    out.ns = n.getAttribute("style") || "";
    out.paras = (PORTAL.figs ? PORTAL.figs.live(ob.paras || [], PORTAL.figs.now) : ob.paras || []).map(function (p) {      // a live figure as of the download (plan step Y1)
      var r = p.r || (f.list === "bullet" ? "b" : f.list === "number" ? "n" : ""), e = h("p"), es = e.style;
      if (RS[r]) es.fontSize = px(RS[r] * kk); if (r === "v") es.color = ck(f.c || "strong"); if (r === "by") es.color = ck("grey");
      if (r === "b" && p.lv) es.marginLeft = p.lv * 24 + "px"; if (f.sb != null) es.paddingTop = px(f.sb); if (f.sa != null) es.paddingBottom = px(f.sa); if (f.ind) es.paddingLeft = f.ind * 24 + "px";
      return [r, e.getAttribute("style") || "", (p.runs || [{ t: p.t || "" }]).map(function (x) {
        var sp = h("span"), ss = sp.style; if (x.b != null) ss.fontWeight = x.b ? "700" : "400"; if (x.i) ss.fontStyle = "italic"; if (deco(x)) ss.textDecoration = deco(x);
        if (x.sup || x.sub) { ss.verticalAlign = x.sup ? "super" : "sub"; ss.fontSize = ".7em"; } if (ck(x.c)) ss.color = ck(x.c); if (ck(x.hl)) ss.background = ck(x.hl);
        if (x.f) ss.fontFamily = fxFam(x.f); if (x.sz) ss.fontSize = px(x.sz);
        return [String(x.t || ""), sp.getAttribute("style") || ""];
      })];
    });
    if (typeof ob.memo === "string" && ob.memo.trim()) { var em = h("p"); em.style.fontSize = px(RS.by * kk); em.style.color = ck("grey"); out.paras.push(["by", em.getAttribute("style") || "", [[ob.memo.trim(), ""]]]); }      // its Note, the line under it, in the file too (observation 361)
    return out;
  };
  // a tile dressed by the one rule of a box's look (PORTAL.canvas.boxStyle: plan step OL2, decision 2519), the same a chart on a
  // slide is dressed by; here a colour is the page's own property (so it follows the reader's face), a point 4/3 of a pixel
  function fxStyle(f, span) {                                         // -> { box: [[property, value]], title: [...] }: what a tile wears here and in its page's file (step FX12)
    var r2 = function (v) { return Math.round(v * 100) / 100; };
    return PORTAL.canvas.boxStyle(f, { paint: function (c, a) { return fxPaint(c, a); }, pt: function (v, least) { return Math.max(least || 0, r2(v * 4 / 3)) + "px"; }, inch: function (v) { return Math.round(v * 96) + "px"; },
      rad: function (r) { return r + "px"; }, size: function (v) { return "calc(" + r2(v * 4 / 3) + "px * var(--fs,1))"; }, fam: fxFam, shadow: "var(--shadow)", bold: "var(--fw-640)", plain: "var(--fw-400)", span: span || 0 });
  }
  function fxOn(n, d) {
    if (!n) return; fxOff(n); var f = d && d.fx; if (!f) return;      // a tile of the one text wears its thing's own box, drawn by the canvas where the tile is drawn (step AF-D)
    var o = { cls: [], st: [], tst: [], t: null }, st = fxStyle(f, Math.min(n.offsetWidth || 0, n.offsetHeight || 0));
    st.box.forEach(function (x) { n.style.setProperty(x[0], x[1]); o.st.push(x[0]); });
    var t = n.querySelector(":scope > .panel-head h3, :scope > .panel-head h4");
    if (t) { o.t = t; st.title.forEach(function (x) { t.style.setProperty(x[0], x[1]); o.tst.push(x[0]); }); if (f.al) { n.classList.add("wx-tw"); o.cls.push("wx-tw"); } }
    n._fx = o;
  }
  var PICON = { para: ["M4 6h16", "M4 10h16", "M4 14h16", "M4 18h10"], table: ["M4 5h16v14H4z", "M4 10h16", "M10 5v14"], pic: ["M4 5h16v14H4z", "M4 16l5-5 4 4 3-3 4 4", "M9 9.5h.01"], chart: ["M4 19h16", "M7 16v-5", "M12 16V7", "M17 16v-8"] };      // what a place still to fill shows
  var win = null;
  function closeWin() { if (win) { win.close(); win = null; } }
  // The figures of a chart of the reader's own, changed where the chart stands (on a slide, on a dashboard, on its own page):
  // the same grid they were typed into, filled with them. Saved, they are read by the same fixed rules and put under the keys
  // the charts already use, so every chart drawn from them keeps its form, size and place and shows the new figures at once.
  function figsOf(key) { var P = PORTAL.shell.pages, m = /^page-([a-z0-9]{4,12})$/.exec(String(key || "")); return m && P && P.figures && P.can && P.can() ? P.figures(m[1]) : null; }
  // On a dashboard they are edited in the Data Factory (step DA4h; the owner, 20 December 2026: "Its figures become a small sheet"):
  // the data source's page of those figures with its sheet open, and a line back to this dashboard for the visit; the window is a slide's
  function figsLead(key) { var P = PORTAL.shell.pages, m = /^page-([a-z0-9]{4,12})$/.exec(String(key || "")); if (m && P && P.sources && figsOf(key)) P.sources(m[1], { edit: true, back: { name: LIVE.pages[view] || env.title || "", hash: location.hash || "#" + view } }); }
  function openFigures(key, mount, done) {
    /*app<*/
    key = key || view;
    var P = PORTAL.shell.pages, id = String(key).replace(/^page-/, ""), cells = figsOf(key); if (!cells) return;
    closeWin();
    var was = JSON.stringify(cells), name = LIVE.pages[key] || "Your figures";
    // a press outside (observation 457, "Keep and close"): figures changed are kept as Save keeps them, the note's Undo puts back those before
    function save(g, out, back) {
      F.busy(true); F.say("Reading the figures\u2026");
      P.retype(id, g).then(function (r) {
        if (!out) closeWin(); else if (!back && PORTAL.shell.kept) PORTAL.shell.kept(function () { save(JSON.parse(was), true, true); });
        state.said = "The figures of \u201c" + name + "\u201d were changed: every chart drawn from them shows them now." + (r.gone.length ? " No longer there: " + r.gone.join(", ") + ". A chart that used " + (r.gone.length === 1 ? "it" : "one of them") + " says so in its tile." : "");
        if (typeof done === "function") { try { done(r, back ? g : JSON.parse(was), back ? JSON.parse(was) : g); } catch (e) {} } else env.render();      // the figures before and after: the place that asked keeps them as a step of its Undo (step HF9, point F440)
      }, function (e) { var t = (e && e.message) || "The figures could not be read."; F.busy(false); F.say(t); if (out && PORTAL.shell.say) PORTAL.shell.say(t); });
    }
    var F = PORTAL.figuresWin(X.icon, { root: mount || root, id: "wg-fig", key: "figures", title: "Edit the figures", line: h("p", { translate: "no", text: name }), cells: cells, go: { id: "wg-fig-save", words: "Save the figures" },
      caps: [h("span", { text: "Every chart drawn from these figures, here and on other pages, shows the change and keeps its form, size and place." }), " ", h("span", { text: "A column of dates gives the months; a column of figures is added up; every other column is a grouping." })],
      done: function (g) { save(g); }, out: function (g, changed) { closeWin(); if (changed) save(g, true); } });
    win = F.win;
    var f1 = win.el.querySelector('#wg-fig-grid [data-r="1"][data-c="0"]'); if (f1) f1.focus();
    /*>app*/
  }
