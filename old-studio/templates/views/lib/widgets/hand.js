  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: askEdit, ASKS, blockSet, boxesBut, byCol, canHand, colList, DASH, dashTell, dupOf, editOn, EDRAW, eyeSrc, fpDivider, fxJoin, fxUndo, GRID,
    guidesOff, handles, hands, HOLD, LAND, landNew, lookHold, mark, marksAt, monthsN, NEXT, noClick, PICK, picks0, REACH, sel, select, slideRows,
    slidesOf, snapCols, stepsChoose, STEPSEL, TBED, tileOf, unselect, wgOf
  offers on PORTAL: nothing
  uses model.js: ctlKey, ctlLive, ctlPage, ctlTiles, D, DIM, DIMS, env, h, KINDS, LIVE, M0, MEAS, MI, root, view, WS
  uses lines.js: auto, clean, fits, newId
  uses forms.js: tabOf
  uses kpi.js: apply, ASD, at, backTo, can, CARM, clickArm, clickTake, CLOSE0 (set), closeUp, colIn, copy, cur (set), DL, DROP (set), DS, fNow,
    freeMap, geoOf, HELD (set), here, ids, isFree, JARM, joinArm, joinChoose, joinDo, joinGeo, joinList, joinPaint, joinTake, JSEL (set), KEPT9,
    laidFree, layout (set), laySet, LB (set), LINE (set), lookClear, lookGo, lookLay, lookNow, move, movePreview, MOVER, MV, mvSt (set), mvWith,
    onGrid, persist, picFrom, PL, place, pushUndo, redoLast, REFUSED9, remFigs, roomWhy, ROWH, rowIn, saveNow, seat (set), seen, snapNow,
    standardItems, star (set), start, state, stateOf, STDBY, stepArr, stepDo, stepDrop, stepGo, stepNow, stepSt (set), STRIP, tabName, tabNow,
    tabOrd (set), TABS, tabsOf, tidy, undoLast, undoSnap (set), views (set), wearDo, wearK (set), wide, widthOf, wornNow
  uses goals.js: sizesOf
  uses heads.js: aliveGo, aliveKind, copyCan, coreOk, foreign, formsOf, giveTo, heard, ideaOf, ideaOpen, ideaPut, leftAt, nameOf, pageName, saidOf,
    showsOf, sizeOf, srcAt, stdAt, stdForms, wake, webOf, withTable
  uses reading.js: ENG, litCan, members
  uses several.js: arrowDo, countSaid, grabMany, handIds, inMany, laid, MANY (set), manyAbout, manyAll, manyDel, manyDo, manyFrame, manyLook,
    manyMenu, manyPress, manySet, moveSay, nodesOf, seqPut, shownOf, underThem, WITH (set)
  uses markmenu.js: tileMenu
  uses window.js: BKCMP (set), BKHOLD (set), BKKIND (set), blockFigs, blockPlay, closeWin, figsLead, figsOf, fxBase, fxClean, LOOKS, lookTile, tcOf,
    TFS (set), THING, thingClean, thingName, thingSays, tileTb
  uses handon.js: slideItem
  uses options.js: optsOf, putOpt, shape
  uses on PORTAL tabs.js: tabs
  uses on PORTAL inserts.js: inserts
  uses on PORTAL cards.js: cards
  uses on PORTAL places.js: places
  uses on PORTAL dsteps.js: dsteps
  uses on PORTAL tables.js: tables
  uses on PORTAL dlook.js: dlook
  uses on PORTAL model.js: farTile, farWake
  uses on PORTAL dctl.js: dctl
  uses on PORTAL dmove.js: dmove
  set by kpi.js: LAND. Why: the tile just added is to land at the place drawn for it. Taken apart: `here` answers with the place, and whoever adds the
    tile puts it there.
  set by kpi.js: NEXT. Why: the place drawn for the next tile is used up as the tile is made (`here`). Taken apart: as for LAND.
  set by kpi.js: sel. Why: the chosen tile is let go of when a connector is chosen. Taken apart: with JSEL, MANY and WITH it is one thing, what is in
    hand, and gets one holder.
  set by twotabs.js: sel. Why: the chosen tile was removed in another browser tab. Taken apart: as for kpi.js.
  set by reading.js: GRID. Why: the board just drawn, which the hands then work on. Taken apart: the drawing hands its board to the hands (`hands`),
    and who needs it asks for it.
  set by several.js: fxJoin. Why: on while a colour of several tiles follows the hand, so that all of it is one step of Undo. Taken apart: with
    lookHold it goes to the one rule of a look being tried.
  set by several.js: lookHold. Why: the state before a colour of several tiles is tried, for its Cancel, as for one tile. Taken apart: as for fxJoin.
  set by several.js: sel. Why: let go of when several tiles are chosen, or when the tab that shows does not hold it. Taken apart: as for kpi.js.
  set by standing.js: HOLD. Why: what a reader changed on the tiles for the moment is emptied when it is saved or another view opens. Taken apart:
    HOLD, BKHOLD, BKKIND, BKCMP and TFS are one thing, what the visit holds, and get one holder.
  */
  // ---- the tile chosen on the editing screen (plan steps U1 to U5; the studio frame that first held this was deleted from the
  // codebase by plan step D5, observation 91: "Deleted, after moving"). The editing screen holds the dashboard (`DASH.listen`) and asks
  // this engine for the rest: a click on a tile (not on one of its marks, which filter the page as always) chooses it, its options
  // stand in the screen's panel, a tile of the kind a chip or a seed names is placed and chosen (`tileAdd`), a chart chosen in Add a
  // chart is placed (`placeChart`). Every change shows on the tile at once, is kept, and is one step of the page's Undo.
  var sel = "", GRID = null, DASH = null, DASH_ON = null, MVSET = null, LKSET = null, STSET = null;
  // a chart changed in its head where the dashboard is read: held for the moment, never kept (plan step U5), let go once it is edited;
  // the editing screen's own windows (`ASKS`: { chart(into) }, the one Add a chart; take(id): a tile pressed takes the look in hand; type(id): a text's
  // tile clicked where its words are not, typed at their end), lent while it holds the dashboard
  var HOLD = {}, ASKS = null;
  function askEdit(o) { try { return !!(PORTAL.shell.dashOpen && PORTAL.shell.dashOpen(view, o)); } catch (e) { return false; } }
  function dashTell() { if (DASH_ON) Promise.resolve().then(function () { try { if (DASH_ON) DASH_ON(); } catch (e) {} }); }      // the editing screen is told: the page was drawn again, or a step was taken
  function canHand() { var d = document.documentElement; return can && !!layout && !d.hasAttribute("data-file") && !d.hasAttribute("data-viewer"); }
  // the editing screen holds the dashboard (plan steps U1 to U3): a tile is chosen and written there, its options in the screen's panel
  function editOn() { return !!DASH_ON && canHand(); }
  function mark() { dashTell(); if (!GRID) return; Array.prototype.forEach.call(GRID.querySelectorAll(":scope > [data-wg]"), function (n) { var one = !!sel && n.getAttribute("data-wg") === sel, on = one || inMany(n.getAttribute("data-wg")); n.classList.toggle("wg-sel", on); if (one || n.querySelector(":scope > .wg-hd")) handles(n, one && editOn()); if (on) n.setAttribute("aria-current", "true"); else n.removeAttribute("aria-current"); }); }
  // the strip of steps chosen on the editing screen (plan step U6): its panel shows; a tile chosen lets it go
  var STEPSEL = false;
  function stepsChoose(on) {
    on = !!on && !!stepSt && editOn(); if (on === STEPSEL) return;
    STEPSEL = on; if (on && (sel || MANY.length)) { sel = ""; MANY = []; mark(); }
    if (STRIP) STRIP.classList.toggle("wg-ssel", on); dashTell();
  }
  function select(id) {
    /*app<*/
    var it = layout ? layout[at(id)] : null; if (!it || !editOn()) return;
    if (CARM && clickTake(id)) return;                              // what a click acts on is in hand: this tile is put among it or taken out (plan step OL-3b)
    if (JARM && joinTake(id)) return;                               // a connector armed: this tile is one of its two ends (plan step OL-3)
    if (JSEL) { JSEL = ""; joinPaint(); } MANY = [];
    ECHART = null; stepsChoose(false); if (sel !== id) { closeWin(); sel = id; LINE.calm(); } mark();      // its options stand in the screen's panel (plan step U3)
    /*>app*/
  }
  function unselect() { sel = ""; MANY = []; WITH = false; mark(); }
  // a click on a tile selects it, unless it is on something of the tile that acts (a mark of a chart, a row, a button, a link)
  function picks0(node, it) {
    /*app<*/
    node.addEventListener("click", function (e) {
      if (!editOn()) return;
      if (sel !== it.id && ASKS && ASKS.take) ASKS.take(it.id);      // a look in hand (the screen's one Copy the look): the tile pressed takes it
      if (sel === it.id) { if (it.kind === "text" && ASKS && ASKS.type) ASKS.type(it.id); return; }      // chosen already: a text, a picture or a table is in hand on the screen's stage (plan steps U3b and OL2); a click anywhere in a text's tile types at the end of its words (observation 363, chosen "Click anywhere types")
      var p = e.composedPath ? e.composedPath() : [e.target];
      // a living block's drawing is not a chart's marks: nothing in it acts on a click, so a click on it chooses its tile (fault LF1, observation 232)
      var blk = it.kind === "block";
      for (var i = 0; i < p.length && p[i] !== node; i++) { var t = p[i]; if (t.nodeType === 1 && t.matches && t.matches("button,a,input,select,textarea,label,summary,svg,table,[role=button],[role=option],[tabindex],.col,.rk,.opt,.wg-sl,.wg-pt,.wg-hcell,.wg-cell")) { if (blk && t.matches("svg") && t.closest && t.closest(".wp-bk")) continue; return; } }
      select(it.id);
    });
    /*>app*/
  }
  // what the insert bar asks for (PORTAL.inserts.bar's `part`): a tile of words of the reader's own, placed at once and chosen; where a
  // place was drawn for it (`NEXT`), there
  // Since plan step OL2 (the owner's observation 253: "from then on the slide's text and picture everywhere") what the bar adds is the
  // canvas's own thing, made by the editing screen as a slide's is (its seed's words and roles, a picture's file): `kind` "text" or
  // "pic", `ob` that thing. A new text is `FRESH`: the screen types it at once, and left empty it goes as if never made
  var FRESH = "", FMARK = -1;
  function tileAdd(kind, said, ob) {
    /*app<*/
    var k = THING[kind] ? kind : "text", o1 = thingClean(ob || (k === "text" ? { k: "text", x: 0, y: 0, w: 4, h: 0.5, paras: [{ t: "" }] } : null), k);      // a text asked for with no thing: an empty one, to type in
    if (!editOn() || !o1 || isFull()) { NEXT = null; return false; }
    var r0 = k === "text" ? ((o1.paras || [])[0] || {}).r || "" : "", d = { id: newId(), type: "kpi", form: "text", kind: k, title: k === "text" ? thingName(o1) : "", note: "", val: "", size: k === "shape" || k === "icon" ? "w3" : k === "ctl" ? (o1.ck === "dial" || o1.ck === "stepper" ? "w3" : "w4") : k === "pic" ? "w4" : r0 === "h" || r0 === "q" ? "w12" : r0 === "v" ? "w4" : "w6", ob: o1 };
    if (NEXT && NEXT.a) { d.size = "w" + Math.min(12, Math.max(3, NEXT.a[2])); if (d.size === "w9" || d.size === "w10" || d.size === "w11") d.size = "w12"; if (WS.indexOf(d.size) < 0) d.size = "w4"; }
    if (k === "ctl" && PORTAL.dctl) {                                 // it does the work (observation 176): what the page offers it drives at once, named by it
      var tb9 = tabNow(tabsOf()) || "", dv9 = PORTAL.dctl.offer(o1.ck, ctlPage(), ctlTiles().filter(function (t) { return (t.tab || "") === tb9; }).map(function (t) { return t.dv; }));
      if (dv9) { d.dv = dv9; if (!o1.nm) { var g9 = dv9.d === "member" ? ctlPage().dims.filter(function (x) { return x.key === dv9.g; })[0] : null; o1.nm = String(dv9.d === "month" ? "Month" : (g9 && g9.label) || "").slice(0, 40); if (!o1.nm) delete o1.nm; } d.title = o1.nm || ""; }
    }
    FMARK = LINE.mark(); FRESH = k === "text" ? d.id : "";
    apply(function () { var d1 = here(d); if (k === "ctl" && !d1.at) { var tb = d1.tab || "", j = -1; layout.some(function (o, i) { if ((o.tab || "") === tb) { j = i; return true; } return false; }); if (j >= 0) { layout.splice(j, 0, d1); return; } } layout.push(d1); }, said || "Added.");      // a controller in a page laid in rows stands first in its tab, above the tiles it drives (plan step CT1)
    select(d.id);
    seen(d.id);
    return d.id;
    /*>app*/
  }
  // a chart chosen in Add a chart (plan step U2): `spec` { from, kpi | std, name } as the slide's window gives it. Of this page it is this
  // page's own KPI; of another source it stays that source's (a tile drawn by it), as a column dropped from it does. It lands on the tab
  // shown, after the others there (here); one step of Undo
  function placeChart(spec, said, any, into) {      // `any`: asked for by the plus where the dashboard is read; `into`: in the place of a tile (plan step U5)
    /*app<*/
    if (!spec || !spec.from || !canHand() || (!DASH_ON && !any)) return false;
    NEXT = !into && !any && ECHART ? ECHART : null; ECHART = null; var ix = into ? at(into) : -1;
    if (ix < 0 && isFull()) { NEXT = null; return false; }
    var item = chartItem(spec); if (typeof item === "string") { NEXT = null; state.said = item; env.render(); return false; }
    if (ix >= 0) { var was = layout[ix]; item.id = was.id; ["tab", "at", "over", "size", "hide", "memo", "shows"].forEach(function (f) { if (was[f] != null) item[f] = was[f]; }); apply(function () { var j = at(was.id); if (j >= 0) layout[j] = item; }, said || "Its figures come from there now; its place and size stay."); }
    else apply(function () { layout.push(here(item)); }, said || "A chart was added.");
    if (editOn()) select(item.id);                                  // on the editing screen the chart placed is chosen: its cards stand in the panel (plan step U3)
    seen(item.id);
    return item.id;
    /*>app*/
  }
  // the tile a chart picked in Add a chart becomes (one rule for one and for many): a chart of this dashboard is its own tile, a chart
  // of another source a tile drawn by that source; a description this dashboard cannot draw gives why, as words. A chart of another
  // source keeps where its figures come from (`type: "far"`, `from`, as a slide's chart keeps `from`) and is no kind of its own (step
  // AF-D, audit finding F2): the card table, the pane and the drawing ask what it is, a chart (`PORTAL.cards.kind`, `farOf`, PORTAL.farNode)
  // (step CD1) one ticked on a dashboard comes with what its tile wears, a copy or live, by the one rule (PORTAL.farTile)
  function chartItem(spec) {
    var item = PORTAL.farTile(spec, view, newId()), mine = spec.from === view;
    if (item) { item = item.type === "far" ? foreign(item) : clean(item); return !item ? "This chart cannot be drawn here." : item.type === "kpi" && fits(item) ? fits(item) : item; }
    if (mine && spec.kpi) { item = clean(copy(spec.kpi)); delete item.at; delete item.tab; item.id = newId(); if (fits(item)) return fits(item); }
    else if (mine && spec.std && ASD[spec.std]) { item = clean(copy(ASD[spec.std])); delete item.at; delete item.tab; item.id = newId(); item.title = item.title || spec.name || ""; }
    else { item = { id: newId(), type: "far", from: spec.from, size: (spec.kpi && spec.kpi.size) || "w6" }; if (spec.std) { item.std = spec.std; item.name = spec.name || ""; } else { var kk = copy(spec.kpi); delete kk.id; delete kk.at; delete kk.tab; item.kpi = kk; var E2 = LIVE.eng[spec.from]; item.name = spec.name || (E2 && E2.auto ? E2.auto(kk) || "" : ""); } }
    if (item.type === "far" && !item.whl && leftAt(item.from)) item.whl = 1;      // from the figures a deleted dashboard left behind: whole, never under the filters it had (step CD1)
    if (!item.size) item.size = "w6";
    return item;
  }
  // several charts picked at once in Add a chart (step AM1; the owner's observation 311: "one or many"): each an ordinary tile on the
  // tab shown, in the order picked, one step of Undo; what the tab has no room for, or what this dashboard cannot draw, is said, never
  // dropped silently. -> the ids placed (none: nothing placed)
  function placeAll(specs, said) {
    /*app<*/
    if (!Array.isArray(specs) || !specs.length || !canHand() || !DASH_ON) return [];
    var room = 0; while (room < specs.length && !roomWhy(room + 1)) room++;
    if (!room) { isFull(); return []; }
    var items = [], bad = 0; specs.slice(0, room).forEach(function (sp) { if (!sp || !sp.from) { bad++; return; } var it = chartItem(sp); if (typeof it === "string") bad++; else items.push(it); });
    if (!items.length) { state.said = "This dashboard cannot take them here."; env.render(); return []; }
    var left = specs.length - room, msg = left ? "The charts the tab had room for were added: it is full now." : bad ? "The charts were added; one or more could not be drawn here." : said || "The charts were added, in the order picked.";
    NEXT = null; ECHART = null;
    apply(function () { items.forEach(function (it) { layout.push(here(it)); }); }, msg);
    if (editOn()) select(items[items.length - 1].id);
    seen(items[0].id);
    return items.map(function (it) { return it.id; });
    /*>app*/
  }
  // a KPI put on a slide stays live there: a KPI of this page is drawn by this page, one drawn here by another page stays that
  // page's; words and pictures are copied, as they hold no figures. A new slide is made for it when the reader asks.
  function slidesOf() { var S = PORTAL.shell && PORTAL.shell.slides; return S && S.can && S.can() && !/^slide-/.test(view) ? S : null; }
  function onSlide(it, sid) {
    /*app<*/
    var S = slidesOf(); if (!S) return;
    var name = nameOf(it), d = slideItem(it);
    // the shell lays it on the slide's canvas (plan step S15: every way a slide is made writes its canvas); the reader stays here, told
    // where it went, with the way to it (the owner's observation 16a: "On <slide>" with "Open the slide")
    var r = S.put ? S.put(d, name, sid || "") : null;
    if (!r) { state.said = sid ? "The slide could not take it: this browser may have no room left." : "No room for another slide: remove one first."; state.go = null; env.render(); return; }
    var title = S.name ? S.name(S.get(r.id)) : (S.get(r.id) || { title: "" }).title;
    state.said = "On “" + title + "”"; state.go = { said: state.said, words: "Open the slide", id: "wg-qslide", act: function () { if (S.edit) S.edit("slide-" + r.id, { select: r.ids }); else location.hash = "#slide-" + r.id; } };
    env.render();
    /*>app*/
  }
  // the slides a tile can be put on, as the lines of a short list: each slide of the reader's own, then a new one
  function slideRows(it) { var S = slidesOf(); if (!S) return []; return S.list().map(function (s) { return [s.id, s.title, function () { onSlide(it, s.id); }, 1]; }).concat([["::new", "A new slide", function () { onSlide(it, ""); }]]); }
  // the divider between the chart side and the options of the Add window (step N6; the owner's observation
  // 87, the mock's section 14): the app's one divider (PORTAL.divider), remembered on this device under one name; dragged left, the
  // options widen and the gallery's cards and the chart shrink with them, live. Not below 900 pixels (one column there)
  function fpDivider(fp) {
    if (!PORTAL.divider) return fp;
    var pane = fp.querySelector(".wg-fp-pane"); if (!pane) return fp;
    var dv = PORTAL.divider({ name: "kpi-window", side: "after", label: "Width of the options",
      now: function () { return pane.getBoundingClientRect().width || 380; }, min: 330,
      max: function () { var cw = fp.clientWidth; return cw ? Math.max(330, Math.round(Math.min(cw - 300, cw * 0.62))) : 4000; },
      apply: function (w) { fp.classList.toggle("wg-sized", w != null); if (w != null) fp.style.setProperty("--wg-pw", w + "px"); else fp.style.removeProperty("--wg-pw"); } });
    dv.el.id = "wg-dv"; fp.classList.add("wg-dv"); fp.insertBefore(dv.el, pane); requestAnimationFrame(dv.adopt);      // its look is the shell's: taken into this root once it stands there
    return fp;
  }
  // ---- Making things by hand (piece 6 of the studio; since plan step D5 on the editing screen alone). A chip of the screen's insert
  // bar arms drawing (`DASH.draw`): a rectangle dragged out with Table draws a table of the rows and columns it covers, with Text a
  // tile of words written where it is, with Chart the place the chart chosen next takes; a click takes the kind's own size. A double
  // click on the empty dashboard writes a text there. A chosen tile moves by its body and is sized by its handles, with guides where
  // its edges meet another's; what it lands on moves aside, with Alt it lies over. A page in rows becomes a free canvas at the first
  // gesture. Every gesture is one step of Undo. By mouse and by touch (pointer events).
  var EDRAW = "", EPART = "", ECHART = null, TBED = null, TBPX = { row: 38, col: 118 };      // the editing screen's drawing tool armed by its bar, the table typed in place there and its step of Undo, a table's row and column in a dashboard's pixels (plan step U3b)
  var NEXT = null, LAND = null;
  var DEFAT = { text: [4, 2], pic: [4, 4], shape: [3, 3], icon: [2, 2], ctl: [4, 2], table: [6, 4], chart: [6, 5], blk: [6, 5] };
  function clampA(a) { var w = Math.max(2, Math.min(12, a[2])), c = Math.max(1, Math.min(13 - w, a[0])); return [c, Math.max(1, Math.min(400, a[1])), w, Math.max(1, Math.min(40, a[3]))]; }
  // a tile drawn or dropped at a place: the page becomes a free canvas (each tile where it shows), and what lies there moves down
  function landNew() {
    var id = LAND, x = at(id); LAND = null; if (x < 0) return;
    var a = layout[x].at, ov = !!layout[x].over; delete layout[x].at; delete layout[x].over;
    if (!isFree() && GRID) { var map = freeMap(GRID); seat = {}; layout.forEach(function (it) { if (map[it.id]) { it.at = map[it.id]; seat[it.id] = it.at.slice(); } }); }
    seat[id] = a; place(id, a, ov);
  }
  function tileOf(path) { for (var i = 0; i < path.length; i++) { var n = path[i]; if (n === GRID) break; if (n.nodeType === 1 && n.parentNode === GRID && n.hasAttribute("data-wg")) return n.getAttribute("data-wg"); } return ""; }
  function armKey(e) { if (e.key === "Escape" && EDRAW) { e.stopPropagation(); e.preventDefault(); arm(""); } }
  // the screen's bar arms a kind to draw ("" lets it go); `part`: which tile of words a place drawn with Text becomes
  function arm(k, part) {
    /*app<*/
    if (!DEFAT[k]) k = "";
    if (!k) NEXT = null; ECHART = null; EPART = k === "text" ? part || "text" : "";
    var was = EDRAW; EDRAW = k; if (GRID) { if (k) GRID.setAttribute("data-draw", k); else GRID.removeAttribute("data-draw"); }
    window.removeEventListener("keydown", armKey, true); if (k) window.addEventListener("keydown", armKey, true);      // Escape lets the armed kind go
    if (was !== k) dashTell();
    /*>app*/
  }
  // where a pointer is on the page, as a place of twelve columns and rows of one height (a page in rows counts its rows the same)
  function band(e, tool) {
    /*app<*/
    var G = geoOf(GRID), x0 = e.clientX, y0 = e.clientY, b = h("div", { cls: "wg-band", "aria-hidden": "true" }, [h("span", { cls: "wg-bandl" })]), moved = false, a = null, rc = null;
    GRID.appendChild(b); GRID.classList.add("wg-drawing");
    function boxOf(a) { var top = G.st[a[1] - 1] || 0, bot = (G.st[a[1] - 1 + a[3]] || top + a[3] * (ROWH + G.rg)) - G.rg; return { x: (a[0] - 1) * (G.cw + G.gap), y: top, w: a[2] * G.cw + (a[2] - 1) * G.gap, h: Math.max(24, bot - top) }; }
    function px(a) { var bx = boxOf(a); b.style.left = bx.x + "px"; b.style.top = bx.y + "px"; b.style.width = bx.w + "px"; b.style.height = bx.h + "px"; }
    // how many rows and columns the place drawn holds: the one rule of a drawn table, a slide's and a dashboard's (PORTAL.tables, plan step U3b), on the place in pixels
    function sizeOf2(a1) { var d = PORTAL.tables.drawn(a1 ? boxOf(a1) : null, TBPX, PORTAL.canvas.LIMITS); return [d.rows, d.cols, d.over]; }
    function at2(x, y) {
      if (!moved) { var d = DEFAT[tool], c0 = colIn(G, x0), r0 = rowIn(G, y0 - G.g.top); return clampA([c0, r0, d[0], d[1]]); }
      var c1 = colIn(G, Math.min(x0, x)), c2 = colIn(G, Math.max(x0, x)), r1 = rowIn(G, Math.min(y0, y) - G.g.top), r2 = rowIn(G, Math.max(y0, y) - G.g.top);
      return clampA([c1, r1, c2 - c1 + 1, r2 - r1 + 1]);
    }
    function lab() { var t = { text: "Text", chart: "Chart" }[tool]; if (tool === "table") { rc = sizeOf2(moved ? a : null); t = rc[0] + " rows × " + rc[1] + " columns"; } b.firstChild.textContent = t; }
    function mv(ev) { if (!moved && Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < 8) return; moved = true; a = at2(ev.clientX, ev.clientY); px(a); lab(); b.classList.add("on"); }
    function up(ev) {
      off(); a = at2(ev.clientX, ev.clientY); rc = sizeOf2(moved ? a : null); var bw = boxOf(a).w; b.remove(); GRID.classList.remove("wg-drawing"); noClick();
      var ov = !!ev.altKey, pt = EPART; arm("");
      if (tool === "table") newTableEd(a, rc, bw, ov);                  // the one table, typed in place (plan step U3b)
      else if (tool === "text") newText(a, ov);
      else if (ASKS) { ECHART = { a: a, over: ov }; ASKS.chart(""); }      // the chart chosen next in Add a chart takes the place drawn (`placeChart`); anything else done first lets the place go
    }
    function cancel() { off(); b.remove(); GRID.classList.remove("wg-drawing"); }
    function key(ev) { if (ev.key === "Escape") { ev.stopPropagation(); cancel(); arm(""); } }
    function off() { window.removeEventListener("pointermove", mv, true); window.removeEventListener("pointerup", up, true); window.removeEventListener("pointercancel", cancel, true); window.removeEventListener("keydown", key, true); }
    window.addEventListener("pointermove", mv, true); window.addEventListener("pointerup", up, true); window.addEventListener("pointercancel", cancel, true); window.addEventListener("keydown", key, true);
    a = at2(x0, y0); px(a); lab();
    /*>app*/
  }
  // one press of the editing screen's bar adds (plan step U15f, observation 136: "When I'm trying to add a table or a chart, I need to
  // click two times"): the kind's own size (DEFAT) at the first free place of the tab shown (PORTAL.places.free; a page in rows takes it
  // after the tab's tiles, its first free place), or where its chip was dropped (`pt`: the place under the point, as a click with the
  // armed kind gives it). Table: the one table, three by three, chosen and typed in place; a seed of Text: its tile, chosen; Chart: Add a
  // chart opens and the chart chosen there takes the place. One step of Undo, as drawing it is
  function addNow(k, part, pt, said) {
    /*app<*/
    if (!editOn() || !DEFAT[k] || !GRID) return false;
    var d0 = DEFAT[k], a = null, G = geoOf(GRID);
    if (pt) {
      var g = G.g; if (!(pt.x >= g.left && pt.x <= g.right && pt.y >= g.top - 8)) return false;
      a = clampA([colIn(G, pt.x), rowIn(G, pt.y - g.top), d0[0], d0[1]]);
    } else if (isFree()) { var t = tabNow(tabsOf()) || ""; a = PL.free(layout.filter(function (it) { return (it.tab || "") === t; }), d0); }
    arm("");
    if (k === "table") { var bw = a ? a[2] * G.cw + (a[2] - 1) * G.gap : GRID.clientWidth / 2; newTableEd(a, [PORTAL.tables.NEW[0], PORTAL.tables.NEW[1], false], bw, false); return true; }
    if (k === "ctl" && PORTAL.dctl && PORTAL.dctl.full(layout, tabNow(tabsOf()) || "")) { state.said = "A tab holds up to 6 controllers."; env.render(); return false; }      // six a tab, as a slide holds six (plan step CT1)
    if (THING[k]) { if (isFull()) return false; NEXT = a ? { a: a, over: false } : null; return !!tileAdd(k, said, part); }      // `part`: the canvas's own thing, made by the screen (plan step OL2)
    if (!ASKS) return false;
    ECHART = a ? { a: a, over: false } : null; ASKS.chart(""); return true;
    /*>app*/
  }
  // the click that ends a gesture does not also choose what lies under it
  function noClick() { var stop = function (e) { e.stopPropagation(); e.preventDefault(); }; window.addEventListener("click", stop, true); setTimeout(function () { window.removeEventListener("click", stop, true); }, 350); }
  function isFull() { var w = roomWhy(1); if (!w) return false; state.said = w; env.render(); return true; }      // the tab shown is full (step NF5): said, nothing added
  // a text written where the page was clicked (a double click on the empty dashboard, a place drawn): the one text, empty, typed at
  // once by the editing screen; left empty it goes away
  function newText(a, ov) {
    /*app<*/
    if (isFull() || !PORTAL.canvas) return;
    unselect(); NEXT = { a: a, over: ov };
    tileAdd("text", "", { k: "text", x: 0, y: 0, w: 4, h: 0.5, paras: [{ t: "" }] });
    /*>app*/
  }
  // a table drawn on the editing screen (plan step U3b; the owner's observation 110: "the same as the slide with table insert with mouse
  // drag and drop"): the tile at the place drawn, its table the canvas's one table made at once (as many rows and columns as the place
  // holds, a click three by three, its first row a header row), as wide in inches as the place at the screen's own measure, so its words
  // stand at their own size; chosen, so the screen types its first cell in place. One step of Undo
  function newTableEd(a, rc, bw, ov) {
    /*app<*/
    if (isFull()) return;
    var C9 = PORTAL.canvas, rows = [], i; for (i = 0; i < rc[0]; i++) { var r = []; while (r.length < rc[1]) r.push({ t: "" }); rows.push(r); }
    var tb = C9.obj({ k: "table", head: 1, rows: rows, x: 0.5, y: 0.6, w: Math.max(1, Math.min(10, Math.round(bw / 96 * 100) / 100)), h: Math.max(0.3, rc[0] * 0.34) }, "slide"); if (!tb) return;
    var d = { id: newId(), type: "kpi", form: "text", kind: "table", title: "", note: "", val: "", size: a ? "w" + Math.min(12, Math.max(3, a[2])) : "w6", tb: PORTAL.tables.kept(tb) };
    if (d.size === "w9" || d.size === "w10" || d.size === "w11") d.size = "w12"; if (WS.indexOf(d.size) < 0) d.size = "w6";
    unselect(); NEXT = a ? { a: a, over: ov } : null;
    apply(function () { layout.push(here(d)); }, rc[2] ? "A table holds up to 60 rows and 12 columns: what is beyond was left out." : "Click a cell to type in it; Tab moves on and adds a row at the end.");
    select(d.id); seen(d.id);
    /*>app*/
  }
  // ---- a tile's look as the editing screen's panel writes it (plan step U3: values on the tile, `fx`). `fxState()` what the tile chosen
  // shows over what it shows by itself, `fxSet(name, value)` one value (`undefined`: as the tile is drawn by itself). One Undo per
  // change. Since plan step OL2 a tile's words are the canvas's own text, typed and dressed by the slide's code on the screen's stage:
  // the dashboard's own typing (`typed`, `typeWrite`, the words chosen, `runs`) is deleted from the codebase.
  var fxJoin = false;
  function fxState() {
    /*app<*/
    var id = sel, x = id && layout ? at(id) : -1; if (x < 0 || !editOn()) return null;
    var it = layout[x], f = it.fx || {}, base = fxBase(it), v = {};
    Object.keys(base).forEach(function (k) { v[k] = base[k]; }); Object.keys(f).forEach(function (k) { v[k] = f[k]; });
    var node = GRID && GRID.querySelector('[data-wg="' + id + '"]'), main = node && node.querySelector(":scope > .panel-head h3, :scope > .panel-head h4");      // the font its title is written in by itself
    if (main) {
      var mcs = getComputedStyle(main), fam0 = (mcs.fontFamily || "").split(",")[0].replace(/["']/g, "").trim(); if (fam0) { base.font = fam0; if (!v.font) v.font = fam0; }
      var fs0 = parseFloat(getComputedStyle(root.host).getPropertyValue("--fs")) || 1; base.pt = Math.round(parseFloat(mcs.fontSize) * 0.75 / fs0 * 2) / 2; if (f.pt == null) v.pt = base.pt;
    }
    return { name: nameOf(it), kind: "tile", v: v, changed: Object.keys(f), base: base };
    /*>app*/
  }
  function fontsOf() { var F = (PORTAL.theme || {}).fonts || {}, fam = function (x) { return x && typeof x === "object" ? String(x.family || "") : ""; }; return { theme: [fam(F.title), fam(F.reading)].filter(Boolean), dev: PORTAL.shell.devFonts ? PORTAL.shell.devFonts() : [] }; }
  // one value of the panel on a tile's description (`undefined`: as the tile is drawn by itself): the one writer of a tile's look
  function fxChange(d, n, val) { var c = PORTAL.canvas.lookWrite(d.fx, n, val); if (c) d.fx = c; else delete d.fx; }
  function fxSet(n, val) {
    /*app<*/
    var id = sel, x = id && layout ? at(id) : -1; if (x < 0) return;
    if (/^[xywh]$/.test(n)) { fxPlace(id, n, val); return; }
    var it = layout[x], d = copy(it); fxChange(d, n, val); if (JSON.stringify(d) === JSON.stringify(it)) return;
    fxUndo(id, n); layout[x] = d; saveNow("", true);
    /*>app*/
  }
  // a change of the panel: one step, a burst of the same value of the same tile within 900 ms one step (the line's own rule); while a
  // colour is followed live and its step is taken, what follows joins it (`fxJoin`)
  function fxUndo(id, n) { if (fxJoin) return; if (pushUndo(snapNow, id + " " + n)) undoSnap = "1"; }
  // the place on a free canvas: column, row, columns wide, rows high (as a drag puts it)
  function fxPlace(id, n, val) {
    /*app<*/
    if (!isFree() || !wide() || typeof val !== "number") return; var x = at(id), a = (seat[id] || layout[x].at || [1, 1, 6, 6]).slice();
    a["xywh".indexOf(n)] = snapCols() ? Math.round(val) : Math.round(val * 4) / 4; a = clampA(a); if (seat[id] && a.join() === seat[id].join()) return;
    fxUndo(id, n); start(); place(id, a, !!layout[x].over); saveNow("", true);
    /*>app*/
  }
  // Copy the look (plan step OL2: one copier for slides and dashboards, the editing screen's `brush`; the owner's observation 271). The
  // look in hand is the screen's; this engine only says what a tile gives (`brushOf`: its kind and its look as values, a living
  // block's design options) and lays a look on a tile (`brushGive`: its box always, the words' look where the tile has words; what a
  // kind takes is the one rule PORTAL.cards.give), one step of Undo
  function brushOf(id) {
    /*app<*/
    var x = id ? at(id) : -1; if (x < 0) return null; var it = layout[x], th = !!THING[it.kind] && !!it.ob, b = LOOKS.brush(th ? it.ob.k : LOOKS.kind(it), th ? it.ob.f : it.fx); b.id = it.id;
    if (th) b.cv = 1;                                                // the look of the canvas's own thing (a text, a picture): the canvas's names
    if (it.kind === "block" && it.bk && PORTAL.blocks) b.bl = PORTAL.blocks.look(it.bk);
    return b;
    /*>app*/
  }
  function brushGive(id, b) {
    /*app<*/
    var x = at(id); if (x < 0 || !b || !editOn()) return false;
    var d = copy(layout[x]);
    if (THING[d.kind] && d.ob) {                                      // a tile of the one text or picture takes it as its thing's own look
      var fc = b.cv ? b.f : PORTAL.canvas && PORTAL.canvas.tileLook ? PORTAL.canvas.tileLook(b.f) : null, g = LOOKS.give({ k: b.k, f: fc }, d.ob.k === "pic" ? "pic" : "text"), ob = copy(d.ob);
      if (g) ob.f = g; else delete ob.f; ob = thingClean(ob, d.kind); if (!ob) return false; d.ob = ob;
    } else { var c = fxClean(LOOKS.give({ k: b.k, f: b.cv ? lookTile(b.f) : b.f }, LOOKS.kind(d))); if (c) d.fx = c; else delete d.fx; }
    if (b.bl && d.kind === "block" && d.bk && PORTAL.blocks) d.bk = PORTAL.blocks.tile(PORTAL.blocks.wear(d.bk, b.bl)) || d.bk;      // a living block takes a living block's design options too (plan step LO1)
    if (JSON.stringify(d) === JSON.stringify(layout[x])) return true;
    fxUndo(id, "brush"); layout[x] = d; saveNow("The format is laid on this tile. Undo takes it back.", true); return true;
    /*>app*/
  }
  // an option of a chart changed in the panel: the tile's look and the steps it shows in stay
  function fxKeep(done, now) {
    if (now.shows) done.shows = now.shows.slice(); else delete done.shows;      // the steps it shows in go along with every change of it (plan step U6)
    if (now.fx) done.fx = copy(now.fx); else delete done.fx;
    ["wn", "wo"].forEach(function (n) { if (now[n] && (done.form !== "text" || done.kind === "block")) done[n] = copy(now[n]); else delete done[n]; });      // its window (plan step SH4)
  }
  // a chosen tile: handles on its edges and corners size it; its body moves it (past a few pixels, so a click on a mark still filters).
  // On the editing screen (plan step U4: one way of moving and sizing). Where it lands is the rule of
  // values PORTAL.places (a box in pixels to a place: whole columns and rows with "Snap to columns" on, a quarter of each with it off)
  // after the canvas's one rule of lining up, PORTAL.canvas.snap, on the tiles' boxes: lines where edges or middles meet, arrows in
  // equal gaps, a mark on each tile of the same width or height. Alt lays it over what is there.
  var HDS = ["nw", "n", "ne", "e", "se", "s", "sw", "w"], REACH = 6;
  function snapCols() { if (LIVE.hand.snap == null) { var v = null; try { v = localStorage.getItem("portal.dash.snap"); } catch (e) {} LIVE.hand.snap = v !== "off"; } return !!LIVE.hand.snap; }
  function snapSet(on) { LIVE.hand.snap = !!on; try { localStorage.setItem("portal.dash.snap", on ? "on" : "off"); } catch (e) {} dashTell(); }
  function handles(n, on) {
    Array.prototype.forEach.call(n.querySelectorAll(":scope > .wg-hd"), function (x) { x.remove(); });
    if (!on || !wide()) return;
    HDS.forEach(function (k) { var d = h("i", { cls: "wg-hd wg-hd-" + k, "data-h": k, title: "Drag to size it", "aria-hidden": "true" }); d.addEventListener("pointerdown", function (e) { grab(e, n.getAttribute("data-wg"), k); }); n.appendChild(d); });
  }
  // the boxes of every other tile showing, in pixels on the grid (as PORTAL.places has them), and the grid itself as the frame
  function boxesBut(id, G) { var ids = [], bx = []; Object.keys(seat).forEach(function (k) { if (k === id) return; ids.push(k); bx.push(PL.box(seat[k], G)); }); return { ids: ids, others: bx, frames: [{ x: 0, y: 0, w: G.g.width, h: Math.max(G.g.height, 1) }] }; }
  function grab(e, id, mode) {
    /*app<*/
    if (e.button || !editOn() || !wide()) return; e.preventDefault(); e.stopPropagation();
    var snap0 = snapNow(), froze = false;
    if (!isFree()) { var map = freeMap(GRID); layout.forEach(function (it) { if (map[it.id]) it.at = map[it.id]; }); froze = true; env.render(); }
    var node = GRID.querySelector('[data-wg="' + id + '"]'), it = layout[at(id)]; if (!node || !seat[id] || !it) { if (froze) { layout = stateOf(snap0).l; env.render(); } return; }
    var G = geoOf(GRID), a0 = seat[id].slice(), to = a0.slice(), B0 = PL.box(a0, G), A = boxesBut(id, G), sx = e.clientX, sy = e.clientY, step = snapCols() ? 1 : 0.25;
    var ghost = h("div", { cls: "wg-ghost wg-ghost2", "aria-hidden": "true" }, [h("span", { cls: "wg-gsize" })]); GRID.appendChild(ghost); GRID.classList.add("wg-placing");
    node.classList.add(mode === "move" ? "wg-lift" : "wg-sizing"); handles(node, false);
    function cols(v) { return String(Math.round(v * 100) / 100); }
    function show(alt) { var sp = PL.span(to, G.f), fine = !snapCols() || G.f > 1; ghost.style.gridColumn = sp.col; ghost.style.gridRow = sp.row; if (fine && !GRID.classList.contains("wg-fine")) { var sp4 = PL.span(to, 1); ghost.style.gridColumn = sp4.col; ghost.style.gridRow = sp4.row; } ghost.firstChild.textContent = cols(to[2]) + " × " + cols(to[3]) + " columns" + (alt ? " · laid over" : ""); ghost.classList.toggle("wg-gover", !!alt); marksAt(id, to, G, A); }
    show(false);
    function mv(ev) {
      var dx = ev.clientX - sx, dy = ev.clientY - sy, r;
      if (mode === "move") {
        node.style.transform = "translate(" + dx + "px," + dy + "px)";
        r = PORTAL.canvas.snap({ op: "move", box: { x: B0.x + dx, y: B0.y + dy, w: B0.w, h: B0.h }, others: A.others, frames: A.frames, reach: REACH });
        to = PL.at(r, G, { step: step, keep: [a0[2], a0[3]] }) || to;
      } else {
        var b = { x: B0.x, y: B0.y, w: B0.w, h: B0.h };
        if (/e/.test(mode)) b.w = B0.w + dx; if (/w/.test(mode)) { b.x = B0.x + dx; b.w = B0.w - dx; }
        if (/s/.test(mode)) b.h = B0.h + dy; if (/n/.test(mode)) { b.y = B0.y + dy; b.h = B0.h - dy; }
        if (b.w < 0) { b.x += b.w; b.w = 0; } if (b.h < 0) { b.y += b.h; b.h = 0; }
        r = PORTAL.canvas.snap({ op: "size", edges: mode, box: b, others: A.others, frames: A.frames, reach: REACH, least: [2 * G.pitch - G.gap, 1] });
        to = PL.at(r, G, { step: step, edges: mode }) || to;
      }
      show(ev.altKey);
    }
    function done(ev, keepIt) {
      var drop = mode === "move" ? onGrid(node) : null; off(); ghost.remove(); guidesOff(); GRID.classList.remove("wg-placing"); node.style.transform = ""; node.classList.remove("wg-lift", "wg-sizing"); noClick();
      var ov = !!(ev && ev.altKey);
      if (keepIt && (to.join() !== a0.join() || ov !== !!it.over)) { pushUndo(snap0); undoSnap = "1"; DROP = drop; var stood = function () { return JSON.stringify(layout.map(function (o) { return [o.id, o.at, o.over]; })); }, was = stood(); start(); place(id, to, ov);
        saveNow(ov ? "Laid over what is there. Move it again without Alt to push aside." : "Kept where you put it.", true);
        if (stood() === was) { var said = state.said; LINE.drop(); undoSnap = LINE.size() ? "1" : null; backTo(stateOf(snap0)); state.said = said; env.render(); } }      // it stands as it stood (a tile that cannot be lower): no step, and rows stay rows
      else if (froze) { layout = stateOf(snap0).l; env.render(); } else handles(node, true);
    }
    function up(ev) { done(ev, true); }
    function cancel() { done(null, false); }
    function key(ev) { if (ev.key === "Escape") { ev.stopPropagation(); done(null, false); } }
    function off() { window.removeEventListener("pointermove", mv, true); window.removeEventListener("pointerup", up, true); window.removeEventListener("pointercancel", cancel, true); window.removeEventListener("keydown", key, true); }
    window.addEventListener("pointermove", mv, true); window.addEventListener("pointerup", up, true); window.addEventListener("pointercancel", cancel, true); window.addEventListener("keydown", key, true);
    /*>app*/
  }
  // what the canvas's rule says is true where the tile lands: the lines it shares, the equal gaps, the tiles of its width or height,
  // drawn over the grid as the slide's screen draws them (a line through what shares it, an arrow in each equal gap, a measure with "=")
  function guidesOff() { if (GRID) Array.prototype.forEach.call(GRID.querySelectorAll(".wg-marks"), function (x) { x.remove(); }); }
  function marksAt(id, a, G, A) {
    guidesOff(); if (!GRID) return;
    var B = PL.box(a, G), M = PORTAL.canvas.snap({ op: "move", box: B, others: A.others, frames: A.frames, reach: 0.5 }), S = PORTAL.canvas.snap({ op: "size", edges: "es", box: B, others: A.others, reach: 0.5 });
    var ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg"), W = G.g.width, H = Math.max(G.g.height, B.y + B.h);
    s.setAttribute("class", "wg-marks"); s.setAttribute("aria-hidden", "true"); s.setAttribute("width", String(W)); s.setAttribute("height", String(H));
    function path(cls, d) { var p = document.createElementNS(ns, "path"); p.setAttribute("class", cls); p.setAttribute("d", d); s.appendChild(p); }
    (M.guides || []).slice(0, 12).forEach(function (g) { var at0 = Math.round(g.at) + 0.5, f = Math.max(0, g.from - 8), t = Math.min(g.axis === "x" ? H : W, g.to + 8); path("wg-guide " + (g.axis === "x" ? "v" : "h"), g.axis === "x" ? "M" + at0 + " " + f + "V" + t : "M" + f + " " + at0 + "H" + t); });
    (M.gaps || []).forEach(function (g) {
      var p0 = g.from, p1 = g.to, at0 = Math.round(g.at) + 0.5, hd = p1 - p0 >= 16 ? 5 : 0; if (p1 - p0 < 2) return;
      path("wg-gap", g.axis === "x" ? "M" + p0 + " " + at0 + "H" + p1 + (hd ? "M" + (p0 + hd) + " " + (at0 - hd) + "L" + p0 + " " + at0 + "L" + (p0 + hd) + " " + (at0 + hd) + "M" + (p1 - hd) + " " + (at0 - hd) + "L" + p1 + " " + at0 + "L" + (p1 - hd) + " " + (at0 + hd) : "")
        : "M" + at0 + " " + p0 + "V" + p1 + (hd ? "M" + (at0 - hd) + " " + (p0 + hd) + "L" + at0 + " " + p0 + "L" + (at0 + hd) + " " + (p0 + hd) + "M" + (at0 - hd) + " " + (p1 - hd) + "L" + at0 + " " + p1 + "L" + (at0 + hd) + " " + (p1 - hd) : ""));
    });
    (S.sizes || []).forEach(function (m) {
      [B].concat(m.of.map(function (i) { return A.others[i]; })).forEach(function (q) {
        if (!q) return; var d;
        if (m.axis === "w") { var cy = Math.round(q.y + 10) + 0.5; d = "M" + q.x + " " + cy + "H" + (q.x + q.w) + "M" + (q.x + 0.5) + " " + (cy - 4) + "v8M" + (q.x + q.w - 0.5) + " " + (cy - 4) + "v8"; }
        else { var cx = Math.round(q.x + 10) + 0.5; d = "M" + cx + " " + q.y + "V" + (q.y + q.h) + "M" + (cx - 4) + " " + (q.y + 0.5) + "h8M" + (cx - 4) + " " + (q.y + q.h - 0.5) + "h8"; }
        path("wg-eq " + m.axis, d);
      });
    });
    if (s.childNodes.length) GRID.appendChild(s);
  }
  // a step being built (observation 347: "the moment the user decides to build a step, the rest of the objects should be static objects so
  // that the user can select the tile"; chosen "Only while a step is picked"): while the editing screen holds a step (`PICK`, set by
  // `api.pick`), every tile stands still (no filter, no mark, no typing, no drag) and shows a box at its top right, ticked when the tile
  // shows in that step; a press on a tile hands it to the screen (`fn`), which puts it in or out by the slide's own step rule
  var PICK = null;
  // the Hand on the editing screen (observations 344 and 352: "charts still react"): every tile's contents stand still, a press reaches the
  // tile itself, so it is chosen and dragged, and no chart, mark or control in it reacts
  var STILL = false;
  function stillSet(on) { /*app<*/ STILL = !!on; if (GRID) GRID.classList.toggle("wg-handon", STILL && editOn()); /*>app*/ }
  function pickSet(at, fn) { /*app<*/ PICK = at && typeof fn === "function" ? { at: String(at), fn: fn } : null; pickPaint(); /*>app*/ }
  function pickPaint() {
    /*app<*/
    if (PICK && !editOn()) PICK = null; if (!GRID) return;
    GRID.classList.toggle("wg-picking", !!PICK);
    Array.prototype.forEach.call(GRID.querySelectorAll(":scope > [data-wg]"), function (n) {
      var b = n.querySelector(":scope > .wg-pickbox"), it = layout ? layout[at(n.getAttribute("data-wg"))] : null;
      if (!PICK || !it) { if (b) b.remove(); return; }
      var on = Array.isArray(it.shows) && it.shows.indexOf(PICK.at) >= 0;
      if (!b) { b = h("span", { cls: "wg-pickbox", role: "checkbox", "aria-hidden": "true" }); n.appendChild(b); }
      b.classList.toggle("on", on); b.setAttribute("aria-checked", String(on)); n.setAttribute("data-pick", on ? "in" : "out");
    });
    /*>app*/
  }
  // the dashboard as a canvas on the editing screen: what the pointer does depends on what the screen's bar armed
  function wgOf(n) { return n.getAttribute("data-wg"); }
  function hands(grid) {
    /*app<*/
    if (!canHand()) return;
    grid.classList.toggle("wg-edit", editOn()); if (EDRAW && editOn()) grid.setAttribute("data-draw", EDRAW);
    // a page in rows: a tile is put elsewhere by its title, by the app's one drag (PORTAL.reorder, step EN10); on a free canvas it is put at a place (`grab`)
    if (!grid.classList.contains("wg-free")) PORTAL.reorder(grid, { of: "[data-wg]", grip: ".wg-qgrip", rest: true, key: wgOf, keys: function (n) { return PORTAL.presenting() ? [] : inMany(wgOf(n)) ? layout.filter(function (it) { return inMany(it.id); }).map(function (it) { return it.id; }) : [wgOf(n)]; }, to: function () { return Array.prototype.filter.call(grid.children, wgOf); }, again: function () { return GRID; },
      land: function (keys, to, after) { if (keys.length > 1) { var r9 = laid(snapNow(), function () { HELD = keys; seqPut(keys, to, after); }, "Moved: " + countSaid(keys.length), "They stand there already."); moveSay(r9); return; } var it = layout[at(keys[0])]; if (it) apply(function () { move(it.id, to, after); }, "Moved: " + nameOf(it)); } });
    Promise.resolve().then(pickPaint);
    grid.classList.toggle("wg-handon", STILL && editOn());
    ["pointerdown", "mousedown", "click", "dblclick", "pointerup", "pointermove", "pointerover", "mouseover", "mousemove"].forEach(function (ev) {      // a step being built: the tiles stand still (no hint, no hover), a press picks
      grid.addEventListener(ev, function (e) {
        if (!PICK || !editOn()) return; e.stopPropagation(); if (!/move|over/.test(ev)) e.preventDefault();
        if (ev !== "click") return; var tid = tileOf(e.composedPath ? e.composedPath() : [e.target]); if (tid) PICK.fn(tid);
      }, true);
    });
    grid.addEventListener("click", function (e) {                  // a connector's line pressed on the editing screen: it is chosen (plan step OL-3)
      if (!editOn()) return; var jn = e.target && e.target.closest ? e.target.closest(".wg-joins [data-join]") : null;
      if (jn) { e.stopPropagation(); e.preventDefault(); joinChoose(jn.getAttribute("data-join")); return; }
      // a part of a chart pressed (its axis, a figure, a column, the legend, a line, its title): its card opens in the panel, and nothing is filtered (point C4)
      if (!ASKS || !ASKS.part || EDRAW || STEPSEL || PICK || !coreOk("chbox")) return;
      var cp9 = e.composedPath ? e.composedPath() : [e.target], t9 = tileOf(cp9), x9 = t9 ? at(t9) : -1, i9 = x9 < 0 ? null : layout[x9]; if (!i9 || !(i9.type === "far" || (i9.type === "kpi" && i9.form !== "text" && i9.form !== "pivot"))) return;
      for (var c9 = 0; c9 < cp9.length && cp9[c9] !== grid; c9++) { var n9 = cp9[c9]; if (n9.nodeType === 1 && n9.matches && n9.matches("a,input,select,textarea,label,[contenteditable],.pager,.wg-sw,.wg-hr,.wg-hpop,.wg-mpop,.wg-bpop,.wg-menu,.wg-more,.wg-hd,.wg-size,.wg-tallh,.wg-corner,.wg-ctl,.wg-crumb,.wg-what,.wg-bd,.wg-bdcard,.wg-bdfoot,.wg-hdleg,.wg-sks,.wg-skb,.nt-say,.wg-sb,table,.tbl-foot")) return; }
      if (ASKS.part(t9, e, function () { if (sel !== t9) select(t9); })) { e.stopPropagation(); e.preventDefault(); }
    }, true);
    grid.addEventListener("pointerdown", function (e) {
      if (e.button || !editOn()) return;
      var path = e.composedPath ? e.composedPath() : [e.target], tid = tileOf(path), tool = EDRAW || "select";      // the screen draws only what its bar armed
      if (tool !== "select") { e.preventDefault(); e.stopPropagation(); band(e, tool); return; }
      if (!tid || (tid !== sel && !inMany(tid)) || !wide()) return;
      for (var i = 0; i < path.length && path[i] !== grid; i++) { var t = path[i]; if (t.nodeType === 1 && t.matches && t.matches("a,input,select,textarea,label,[contenteditable],.wg-hd,.wg-hr,.wg-more,.wg-corner,.wg-size,.wg-tallh,.wg-qgrip,.wg-fgrip,.gd-et,.wg-fromgo,.wg-fromall")) return; }
      var x0 = e.clientX, y0 = e.clientY;
      function mv(ev) { if (Math.abs(ev.clientX - x0) + Math.abs(ev.clientY - y0) < 6) return; off(); if (inMany(tid)) { grabMany({ clientX: x0, clientY: y0 }, tid); return; } grab({ button: 0, clientX: x0, clientY: y0, preventDefault: function () {}, stopPropagation: function () {} }, tid, "move"); }
      function off() { window.removeEventListener("pointermove", mv, true); window.removeEventListener("pointerup", off, true); window.removeEventListener("pointercancel", off, true); }
      window.addEventListener("pointermove", mv, true); window.addEventListener("pointerup", off, true); window.addEventListener("pointercancel", off, true);
    }, true);
    grid.addEventListener("dblclick", function (e) {
      if (EDRAW || !editOn()) return;
      var tid = tileOf(e.composedPath ? e.composedPath() : [e.target]);
      if (tid) return;      // a tile: its text is typed by the screen's stage
      if (e.target !== grid || !wide()) return;                        // the empty dashboard itself: a text is written where it was clicked
      e.preventDefault(); var G = geoOf(grid); newText(clampA([colIn(G, e.clientX), rowIn(G, e.clientY - G.g.top), DEFAT.text[0], DEFAT.text[1]]), !!e.altKey);
    });
    /*>app*/
  }
  // a column of a source, as a chart by the same fixed rules as a dashboard built from a file (PORTAL.kpiHost.auto): a figure
  // with its trend (or the figure alone), the main figure by month, a ring for a grouping of six values or fewer, bars otherwise
  function monthsN() { if (!DIM.month) return 0; var c0 = env.cur() || {}; try { return members("month", c0.every || c0.rows || []).length; } catch (e) { return 0; } }
  // the chart itself is the one rule of values PORTAL.inserts.column (plan step U2), also read by PORTAL.farCols
  function colOf(k) { return k === "month" && DIM.month ? { k: k, kind: "month" } : MEAS[k] ? { k: k, label: MEAS[k].label, kind: "m", ratio: !!MEAS[k].ratio } : DIM[k] ? { k: k, label: DIM[k].label, kind: "dim", n: (D.dims[k] || []).length } : null; }
  function byCol(k) {
    var c = colOf(k), r = c ? PORTAL.inserts.column(c, { m0: M0, m0label: (MEAS[M0] || {}).label || M0, months: monthsN() }) : null; if (!r) return null;
    var d = { form: r.form, m: r.m, size: r.size }; if (r.dims.length) d.dims = r.dims; if (r.chg) d.chg = r.chg; if (r.top) d.top = r.top;
    d = clean(d); return fits(d) ? null : d;
  }
  // a linked chart beside a table tile (plan step U3c): the rule of values PORTAL.tables.linkTile; one step of Undo, the chart chosen
  function linkMake(tid) {
    /*app<*/
    var x = at(tid); if (x < 0 || !editOn() || layout[x].kind !== "table" || isFull()) return "";
    var C9 = PORTAL.canvas, tb = layout[x].tb || tileTb(layout[x]); if (!C9 || !C9.tfigs || !C9.tfigs(tb, {})) return "";
    var free = isFree() && wide(), t0 = copy(layout[x]); if (free && seat[tid]) t0.at = seat[tid].slice();
    var d = PORTAL.tables.linkTile(t0, newId(), 12); if (!d) return ""; if (!free) delete d.at;
    unselect();
    apply(function () { var i = at(tid); if (i < 0) return; if (!layout[i].tb) layout[i].tb = PORTAL.tables.kept(tb); layout.splice(i + 1, 0, d); if (free && d.at) { seat[d.id] = d.at.slice(); place(d.id, d.at, false); } }, "A linked chart stands beside it, following its figures and filters.");
    select(d.id); seen(d.id); return d.id;
    /*>app*/
  }
  function linkSet(k, v) {
    /*app<*/
    var x = sel && layout ? at(sel) : -1; if (x < 0 || !editOn() || layout[x].kind !== "lchart") return false;
    var it = layout[x], lk = it.lk || {};
    if (k === "hide") { var t = at(lk.tb); if (t < 0) return false; return hideSet([lk.tb], !!+v); }      // its table hidden: the chart still follows it
    var l2 = PORTAL.tables.linkPut(lk, k, v); if (!l2 || JSON.stringify(l2) === JSON.stringify(lk)) return true;
    var d = copy(it); d.lk = l2; fxUndo(it.id, "l:" + k); layout[x] = d; saveNow("", true); return true;
    /*>app*/
  }
  // tiles laid beside one that stands here (a Duplicate, a paste), the last of them chosen, one step of Undo: on a free canvas in the first place
  // beside it with room, in rows right after it. `id`: the tile they stand beside; none: after the tab's tiles
  function layBeside(id, list, msg, all, seats) {      // `all`: every one of them chosen afterwards; `seats`: their places on a free canvas, where the caller says them
    var x = id ? at(id) : -1, free = isFree() && wide(), by = x >= 0 ? layout[x] : null, tab = by ? by.tab || "" : null, last = list[list.length - 1]; seats = seats || {};
    if (editOn()) unselect();
    if (by && free && seat[id] && !seats[last.id]) { var near = { id: id, size: by.size, at: seat[id] }; list.forEach(function (d) { var a = PORTAL.tables.linkTile(near, d.id, 12).at; if (a) { seats[d.id] = a; near = { id: d.id, size: d.size, at: a }; } }); }
    NEXT = null;
    apply(function () {
      var i = id ? at(id) : -1; if (i < 0) { list.forEach(function (d) { layout.push(here(d)); }); return; }
      list.forEach(function (d, n) { if (tab) d.tab = tab; else delete d.tab; if (seats[d.id]) d.at = seats[d.id]; layout.splice(i + 1 + n, 0, d); });
      list.forEach(function (d) { if (seats[d.id]) { seat[d.id] = seats[d.id].slice(); place(d.id, seats[d.id], false); } });
    }, msg);
    if (editOn()) { if (all && list.length > 1) manySet(list.map(function (d) { return d.id; })); else select(last.id); } seen((all ? list[0] : last).id); return last.id;
  }
  // a tile duplicated (plan step U3c; from its three dots too since step CD1): its copy stands beside it; a table's copy is a table of its own; one step of Undo
  function dupOf(id) {
    /*app<*/
    var x = id ? at(id) : -1; if (x < 0 || !canHand() || STDBY[id] || isFull()) return "";
    return layBeside(id, giveTo([layout[x]], view).tiles, "Duplicated: the copy stands beside it.");
    /*>app*/
  }
  function dupSel() {
    /*app<*/
    if (!editOn()) return ""; if (!MANY.length) return dupOf(sel);
    var L = layout.filter(function (it) { return inMany(it.id) && !STDBY[it.id]; }); if (!L.length) return ""; var full = roomWhy(L.length); if (full) { state.said = full; env.render(); return ""; }
    var ts = giveTo(L, view).tiles, st = underThem(L.map(function (it) { return it.id; }), ts);
    return layBeside(L[L.length - 1].id, ts, "Duplicated: the copies stand beside them.", true, st);
    /*>app*/
  }
  // a shape's plus on a dashboard (observation 343: "It should work like [a spreadsheet program]: a copy beside it, because that should work
  // for all shapes"): the tile chosen copied on the side its plus stands (on a free canvas in the place beside it, the others making room;
  // in rows before or after it), joined to it by the slide's connector, chosen; one step of Undo. `side`: "t" | "r" | "b" | "l"
  function growSel(side) {
    /*app<*/
    var id = sel, x = id ? at(id) : -1; if (x < 0 || !editOn() || STDBY[id] || isFull() || !/^[trbl]$/.test(String(side))) return "";
    var d = giveTo([layout[x]], view).tiles[0], free = isFree() && wide(), s0 = free ? seat[id] : null, a = null, back = side === "l" || side === "t"; delete d.shows; delete d.se; delete d.pk;
    if (s0) { var X = s0[0], Y = s0[1], W = s0[2], H = s0[3];
      a = side === "r" ? (X + W * 2 <= 13 ? [X + W, Y, W, H] : [X, Y + H, W, H]) : side === "l" ? (X - W >= 1 ? [X - W, Y, W, H] : [X, Y + H, W, H]) : side === "t" ? [X, Math.max(1, Y - H), W, H] : [X, Y + H, W, H]; }
    if (a) d.at = a; else delete d.at;
    unselect();
    apply(function () {
      var i = at(id); if (i < 0) return; layout.splice(back ? i : i + 1, 0, d); if (a) { seat[d.id] = a.slice(); place(d.id, a, false); }
      if (coreOk("shape")) { var arr = { items: layout, joins: joinList() }, nx = PORTAL.dmove.joinAdd(arr, back ? d.id : id, back ? id : d.id, { p: "elbow", a2: "tri" }); if (nx !== arr) mvSt = MV(Object.assign({}, mvSt || {}, { joins: nx.joins || [] }), true); }
    }, "A copy stands beside it, joined: its pluses add the next one.");
    select(d.id); seen(d.id); return d.id;
    /*>app*/
  }
  // ---- a living block placed on the dashboard (plan step LD1): the tile holding it, on the tab shown, in its first free place or
  // where its chip was dropped (`pt`), chosen; its figures as its seed says (`spec`: { from, kpi }), else this page's own by the blocks'
  // rule (`wish` on this page's measures and groupings), else the sample's. One step of Undo. A block's values changed (its card): the
  // tile's `bk` cleaned again by the blocks' rule, one step of Undo (a burst of the same value while it is dragged or typed is one step)
  function blockSeed(bk) {
    var BL = PORTAL.blocks, E0 = LIVE.eng[view], A = null; if (!BL || !E0 || !E0.about) return null;
    try { A = E0.about({}, true); } catch (e) { A = null; }
    var d = A ? BL.wish(bk, A) : null; return d ? { from: view, kpi: d } : null;
  }
  // a block's figures as they are now, asked once and only where they are read: the panel asks for the block at every one of its rows, and most read its options alone
  // (step BK1, point F702: some 1,400 times the same figures for one block chosen). Written to or taken off as any other value of it
  function figsLate(q, b) {
    function put(v) { Object.defineProperty(q, "fg", { value: v, enumerable: true, configurable: true, writable: true }); return v; }
    Object.defineProperty(q, "fg", { enumerable: true, configurable: true, get: function () { return put(blockFigs(b)); }, set: put });
  }
  function blockPut(bk, spec, said, pt, more) {
    /*app<*/
    var BL = PORTAL.blocks; if (!editOn() || !BL || BL.KINDS.indexOf(bk) < 0 || isFull()) return "";
    var seed = spec && spec.from && spec.kpi ? spec : blockSeed(bk), b = BL.tile(Object.assign({ bk: bk }, more || {}, seed ? { from: seed.from, kpi: seed.kpi } : {})); if (!b) return "";
    if (b.from && b.from !== view) { var f0 = blockFigs(b); if (f0) b.fg = f0; }      // of another source: the figures as last read, drawn where that source is not at hand
    var d0 = DEFAT.blk, a = null, G = GRID ? geoOf(GRID) : null;
    if (pt && G) { var g = G.g; if (!(pt.x >= g.left && pt.x <= g.right && pt.y >= g.top - 8)) return ""; a = clampA([colIn(G, pt.x), rowIn(G, pt.y - g.top), d0[0], d0[1]]); }
    else if (isFree()) { var t = tabNow(tabsOf()) || ""; a = PL.free(layout.filter(function (it) { return (it.tab || "") === t; }), d0); }
    var d = { id: newId(), type: "kpi", form: "text", kind: "block", title: "", note: "", val: "", size: BL.TARGET[bk] && bk !== "rings" ? "w4" : "w6", bk: b };
    arm(""); unselect(); NEXT = a ? { a: a, over: false } : null;
    apply(function () { layout.push(here(d)); }, said || "A living block was added.");
    select(d.id); seen(d.id);      // clear of the insert bar at the bottom
    return d.id;
    /*>app*/
  }
  var BKSET = null;
  function blockSet(id, b, o) {
    /*app<*/
    var x = at(id), BL = PORTAL.blocks; if (x < 0 || !editOn() || !BL || layout[x].kind !== "block") return false;
    var d = copy(layout[x]), nb = BL.tile(b); if (!nb) return false;
    delete nb.fg; if (nb.from && nb.from !== view) { var f1 = blockFigs(nb); if (f1) nb.fg = f1; }
    if (d.title && nb.name === d.title) delete nb.name;
    if (JSON.stringify(nb) === JSON.stringify(d.bk)) return true;
    var burst = !!(o && o.burst) && BKSET && BKSET.id === id && BKSET.n === LINE.mark();
    d.bk = nb;
    if (burst) { layout[x] = d; saveNow("", true, true); env.render(); }
    else { apply(function () { var j = at(id); if (j >= 0) layout[j] = d; }, (o && o.said) || ""); BKSET = o && o.burst ? { id: id, n: LINE.mark() } : null; }
    return true;
    /*>app*/
  }
  // a spreadsheet's table brought in (plan step U3c, step N15f on a dashboard): a table tile holding it, after the tab's tiles, chosen
  function tablePut(tb, said) {
    /*app<*/
    if (!editOn() || isFull() || !tb || tb.k !== "table") return "";
    var t = PORTAL.tables.kept(tb); if (!t) return "";
    if (t.w < 6) { var f = 6 / t.w; t.w = 6; if (Array.isArray(t.cw)) t.cw = t.cw.map(function (v) { return Math.round(v * f * 100) / 100; }); }      // as wide as a tile's table, so its words stand at their own size there
    var d = { id: newId(), type: "kpi", form: "text", kind: "table", title: "", note: "", val: "", size: t.w > 6.5 ? "w12" : "w6", tb: t };
    unselect();
    apply(function () { layout.push(here(d)); }, said || "The table was brought in: one step of Undo takes it away.");
    select(d.id); seen(d.id); return d.id;
    /*>app*/
  }
  // ---- the slide's keys on a dashboard (step AF-E2, audit AU2 F3; the owner's observation 326, "Accept the mock's proposals"): what the tile
  // chosen gives when copied, as it stands (a linked chart with its table), and those values laid beside it, or on another dashboard beside the tile
  // chosen there, by the one rule of a copy (`giveTo`, step CD1): there it reads its own data source, whatever that dashboard reads
  function clipOf() {
    var ids = handIds().filter(function (id) { return at(id) >= 0 && copyCan(layout[at(id)]); }); if (!ids.length) return null;
    var it = layout[at(ids[0])], L = [], names = {}; layout.filter(function (t) { return ids.indexOf(t.id) >= 0; }).forEach(function (t) { withTable(t).forEach(function (x) { if (L.indexOf(x) < 0) L.push(x); }); }); L.forEach(function (t) { names[t.id] = nameOf(t); });
    return { from: view, base: srcAt(view), at: it.id, names: names, all: layout.map(function (t) { return t.id; }), tiles: L.map(function (t) { return t.type ? copy(t) : Object.assign({}, stdAt(view, t.id), { id: t.id, type: "kpi", size: t.size }); }), name: ids.length > 1 ? countSaid(ids.length) : nameOf(it), n: ids.length };
  }
  function pasteTiles(c) {
    /*app<*/
    if (!c || !Array.isArray(c.tiles) || !c.tiles.length || !editOn()) return "";
    if (roomWhy(c.tiles.length)) { isFull(); return ""; }
    var mine = c.from === view, r = giveTo(c.tiles, view, c), tabs = tabsOf(), tn = tabs.length ? tabNow(tabs) || "" : "", on = function (id) { var x = id ? at(id) : -1; return x >= 0 && (!tabs.length || (layout[x].tab || "") === tn) ? id : ""; }, lost = r.lost.filter(function (x) { return x.what; });
    if (!r.tiles.length) { state.said = "This dashboard cannot take it here."; env.render(); return ""; }
    var by = (mine && on(c.at)) || on(sel);
    var they = c.n > 1 ? "Pasted: they stand " : "Pasted: it stands ", own = mine && by === c.at && c.n > 1 && c.tiles.every(function (t) { return on(t.id); }) ? c.tiles.map(function (t) { return t.id; }) : null;
    return layBeside(own ? own[own.length - 1] : by, r.tiles, (by ? they + "beside " + (own ? "those copied." : mine && by === c.at ? "the first." : "the tile you had chosen.") : they + "after this tab's tiles.") + (lost.length ? " It drives nothing here: this dashboard has no " + lost[0].what + "." : ""), c.n > 1, own ? underThem(own, r.tiles) : null);
    /*>app*/
  }
  // a tile renamed in the list of everything (a double click or F2, as a slide's thing): its own title, by the setter of its kind (a
  // chart's option, a linked chart's, a tile's own field), one step of Undo; a text is named by its words, a page's standard tile by its page
  function nameSet(id, v) {
    /*app<*/
    var x = at(id); if (x < 0 || !editOn()) return "";
    var it = layout[x], was = sel, why = ""; v = String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, 80);
    if (STDBY[it.id]) return "This tile keeps the name its page gives it.";
    sel = id;
    try {
      if (it.kind === "lchart") linkSet("title", v);
      else if (it.type === "far" || (it.type === "kpi" && !it.kind && it.form !== "text")) why = optSet("title", v) || "";
      else if (it.type === "kpi" && it.kind && it.kind !== "text") fieldSet("title", v);
      else why = "A text is named by its own words.";
    } finally { sel = was; }
    return why;
    /*>app*/
  }
  function delSel() { /*app<*/ if (!sel || at(sel) < 0) return; var id = sel, nm = saidOf(layout[at(id)]); unselect(); apply(function () { var i = at(id); if (i >= 0) layout.splice(i, 1); }, "“" + nm + "” was removed. Undo puts it back."); /*>app*/ }
  // a page's columns (PORTAL.farCols; plan step U2)
  function colList() {
    var out = [];
    DIMS.forEach(function (d) { out.push({ k: d.key, label: d.label, kind: d.key === "month" ? "month" : "dim" }); });
    Object.keys(MEAS).forEach(function (k) { if (!MEAS[k].per) out.push({ k: k, label: MEAS[k].label, kind: "m" }); });
    return out;
  }
  LIVE.wake = wake;
  // ---- the chosen tile for the editing screen's panel (plan step U3; the owner's observations 90 and 91: "one editor and panel, one
  // formatting model"). The tile chosen as values the screen's panel reads and writes:
  // `aboutSel` the tile chosen (its kind and its look by the rules of PORTAL.cards, its options by `optsOf`, its own fields), `lookSet`
  // one value of its look (through `fxSet`: the words chosen while typing take it alone), `optSet` one option of a
  // chart (`putOpt`, checked by the page's own rules), `fieldSet` a field of a tile of words, a note, a width, a standard tile's form.
  // Every change shows on the tile at once, is kept, and is one step of the page's Undo.
  function inkHex(v) {
    var c = tcOf(v); if (!c) return ""; if (c.charAt(0) === "#") return c.toUpperCase();
    // read with the theme the dashboard wears, as its tiles are (plan step U8)
    var p = h("i"); p.style.color = c; p.hidden = true; if (GRID && GRID._dlv && GRID._dlv.length) { p.className = "wg-worn"; GRID._dlv.forEach(function (d) { p.style.setProperty(d[0], d[1]); }); } root.appendChild(p); var m = /(\d+)[, ]+(\d+)[, ]+(\d+)/.exec(getComputedStyle(p).color || ""); p.remove();
    return m ? "#" + [m[1], m[2], m[3]].map(function (n) { n = (+n).toString(16); return n.length < 2 ? "0" + n : n; }).join("").toUpperCase() : "";
  }
  // a chart of another source as its own page's engine reads it (step AF-D, audit finding F2): its description, the forms that can show
  // it, that page's months and the members it can light, so its panel is a chart's (the Chart card and its option cards), as a slide's
  // chart of that page is; a change is that page's own rule (`put`, `as`) and is kept as this tile's description (`kpi`), one Undo
  function farOf(it) {
    if (!it || it.type !== "far") return null; var e = LIVE.eng[it.from]; if (!e) { wake(it.from); e = LIVE.eng[it.from]; } if (!e || !e.about) return null;
    var a = null; try { a = e.about({ id: it.id, std: it.std, kpi: it.kpi, name: it.name }); } catch (x) { a = null; }
    return a && a.d ? { e: e, a: a, d: a.d } : null;
  }
  function farPut(x, d, n) {
    var it = layout[x], nd = copy(it), kk = copy(d); ["id", "at", "tab", "size", "type"].forEach(function (n) { delete kk[n]; }); nd.kpi = kk;      // the tile keeps its own place and size
    if (nd.std) { if (!nd.name) nd.name = nameOf(it); delete nd.std; }
    if (JSON.stringify(nd) === JSON.stringify(it)) return "";
    fxUndo(it.id, n); layout[x] = nd; saveNow("", true); return "";
  }
  function aboutSel() {
    /*app<*/
    var id = sel, x = id && layout ? at(id) : -1; if (x < 0 || !editOn()) return null;
    var it = layout[x], st = fxState() || {}, k = LOOKS.kind(it), own = it.type === "kpi", chart = own && it.form !== "text", std = STDBY[it.id], node = GRID && GRID.querySelector('[data-wg="' + id + '"]');
    var base = st.base || fxBase(it), look = PORTAL.canvas.lookRead(it.fx, base), inks = {}, ts = tabsOf();
    if (st.v && st.v.pt != null && !(it.fx && it.fx.pt != null)) look.pt = st.v.pt;
    if (!look.font) look.font = (st.v && st.v.font) || fontsOf().theme[0] || "";
    ["c", "hl", "fill", "fill2", "ln", "acc", "oth"].forEach(function (n) { inks[n] = inkHex(look[n]); });
    var free = isFree() && wide(), a = free ? seat[id] || it.at : null;
    var o = { id: id, kind: k, name: st.name || nameOf(it), said: saidOf(it), part: own && it.kind ? it.kind : "", tab: ts.length ? it.tab || "" : "", look: look, inks: inks, set: Object.keys(it.fx || {}),
      size: it.size || (node ? sizeOf(node) : "") || "w6", sizes: sizesOf(it).map(function (z) { return [z[0], z[1]]; }), at: a ? a.slice() : null, memo: it.memo || "", slides: !!slidesOf(), fonts: fontsOf() };
    if (it.ob && it.ob.k === "shape" && a) o.zn = it.zn ? 1 : 0;      // a shape's tile on a free canvas may stand behind the tiles laid on it (a zone, plan step OL-3d)
    if (chart) { try { o.opts = optsOf(it, {}) || null; } catch (e) { o.opts = null; } o.form = it.form; o.title = it.title || "";
      var d0 = clean(copy(it)), FO = formsOf(d0); o.forms = FO.can.slice(); o.noforms = FO.not; }
    // what a chart's panel offers beside its options, as a chart's on a slide (plan step OL1): the months of this page, the months it
    // keeps to, the members it lights and (asked only when its list opens) those it can light; whether a living block can show it
    if (chart) { o.months = DIM.month ? Object.keys(MI || {}).sort() : []; o.fmonth = d0.f && Array.isArray(d0.f.month) ? d0.f.month.slice() : []; o.lit = Array.isArray(d0.lit) ? d0.lit.slice() : [];
      o.canLit = d0.dims.length === 1 && !d0.split; o.members = function () { return litCan(d0); }; o.alive = function () { return coreOk("blk") && !!aliveKind(it, d0); }; }      // asked once when its card is made, never at every reading of the tile
    if (own && it.kind) { o.fields = it.kind === "table" || it.kind === "pic" || it.kind === "chart" ? [{ k: "title", label: "Title", place: "Optional", lines: false, v: it.title || "" }] : []; o.tb = it.kind === "table" && !!it.tb; o.fd = !!it.fd; }      // a tile's own title (a table's, a picture's, a place's); its words are its thing's (plan step OL2)
    o.thing = own && (it.kind === "table" || (!!THING[it.kind] && !!it.ob));      // it holds the canvas's own thing (a table, a text, a picture): in hand on the screen's stage (plan steps U3b and OL2)
    if (own && it.kind === "block" && it.bk) { o.blk = copy(it.bk); o.title = it.title || ""; }      // a living block (plan step LD1): its values, for the slide's own Block card
    if (own && it.kind === "lchart") { var lx = it.lk ? at(it.lk.tb) : -1, lt0 = lx >= 0 && layout[lx].kind === "table" ? layout[lx] : null; o.lk = it.lk ? copy(it.lk) : null; o.lkt = lt0 ? lt0.id : ""; o.lkh = !!(lt0 && lt0.hide); o.lkn = lt0 ? lt0.title || KINDS.table : ""; }      // a linked chart: its table tile, there or gone, shown or hidden (plan step U3c)
    if (std) { o.as = it.as || ""; var shs = node ? showsOf(std, node) : null, alts = shs ? stdForms(std, shs, sizeOf(node)) : []; o.forms = alts.length ? [["", "As designed", shs[0].form]].concat(alts.map(function (z) { return [z[0][0], z[0][1], z[0][0]]; })) : []; }
    if (winCan(it)) { o.win = 1; if (it.wn) o.wn = copy(it.wn); if (it.wo) o.wo = it.wo.slice(); }      // a chart's or a block's window (plan step SH4)
    if (it.type === "far") { o.from = pageName(it.from); o.figs = !!figsOf(it.from);
      var F = farOf(it); if (F) { var fd = F.d, fa = F.a, mb = fa.members || []; try { o.opts = F.e.opts ? F.e.opts(fd, {}) || null : null; } catch (e) { o.opts = null; }
        o.form = fd.form; o.title = fd.title || ""; o.forms = fa.forms || []; o.noforms = fa.noforms || []; o.months = fa.months || []; o.fmonth = fd.f && Array.isArray(fd.f.month) ? fd.f.month.slice() : []; o.lit = Array.isArray(fd.lit) ? fd.lit.slice() : [];
        o.canLit = Array.isArray(fd.dims) && fd.dims.length === 1 && !fd.split; o.members = function () { return mb; }; o.alive = function () { return coreOk("blk") && !!aliveKind(it, fd); }; } }      // a chart of another source: a chart's panel (step AF-D)
    return o;
    /*>app*/
  }
  function lookSet(k, v, o) {
    /*app<*/
    o = o || {}; var id = sel, x = id && layout ? at(id) : -1; if (x < 0 || !editOn()) return false;
    // a colour followed while its window is open is one step, however long it stays open; Cancel gives back what stood before
    if (o.cancel) { var H = lookHold; lookHold = null; if (H && H.id === id && H.pushed) { LINE.drop(); backTo(stateOf(H.snap)); dashTell(); } return true; }
    if (/^[xywh]$/.test(k)) { fxPlace(id, k, v); return true; }
    if ((o.live || o.alpha != null) && !(lookHold && lookHold.id === id)) lookHold = { id: id, snap: snapNow(), pushed: false };
    if (k === "fill" && o.alpha != null && isFinite(+o.alpha)) lookOne(id, "fa", Math.max(0, Math.min(95, Math.round(+o.alpha))) || undefined);
    if (k === "oth" && o.alpha != null && isFinite(+o.alpha)) { var oa = Math.max(0, Math.min(95, Math.round(+o.alpha))); lookOne(id, "oa", oa === 55 ? undefined : oa); }      // the others' transparency (plan step OL1)
    lookOne(id, k, v); if (!o.live) lookHold = null;
    return true;
    /*>app*/
  }
  function lookOne(id, k, v) {
    var x = at(id), it = layout[x]; if (/^[bius]$/.test(k) || k === "sh") v = v ? 1 : 0;
    var base = (fxState() || {}).base || fxBase(it), f2 = PORTAL.canvas.lookWrite(it.fx, k, v, base); if (JSON.stringify(f2 || null) === JSON.stringify(it.fx || null)) return; v = f2 && f2[k] != null ? f2[k] : undefined;
    var H = lookHold && lookHold.id === id ? lookHold : null, n0 = LINE.mark();
    if (H) { if (H.pushed) fxJoin = true; else LINE.calm(); }
    try { fxSet(k, v); } finally { fxJoin = false; } if (H && LINE.mark() > n0) H.pushed = true;
  }
  var lookHold = null;
  var PVSTEP = 0;
  function optSet(k, v) {
    /*app<*/
    var x = sel && layout ? at(sel) : -1; if (x < 0 || !editOn()) return "";
    var it = layout[x], F = farOf(it), step = "o:" + k + (k === "pv" || k === "mv" ? ":" + (++PVSTEP) : "");      // a pivot's every act is a step of Undo of its own, however fast two follow (step PT1b)
    if (F) { var r9 = F.e.put ? F.e.put(F.d, k, v) : null; return !r9 || r9.why || !r9.d ? (r9 && r9.why) || "This chart cannot be shown that way." : farPut(x, r9.d, step); }      // a chart of another source: by its page's own rule (step AF-D)
    if (it.type !== "kpi" || it.form === "text") return "This tile has no options of a chart.";
    var r = putOpt(it, k, v); if (!r || r.why || !r.d) return (r && r.why) || "This chart cannot be shown that way.";
    var d = r.d; d.id = it.id; fxKeep(d, it); if (it.hide) d.hide = 1; if (JSON.stringify(d) === JSON.stringify(it)) return "";
    fxUndo(it.id, step); layout[x] = d; saveNow("", true); return "";
    /*>app*/
  }
  // a value of a chart's own description that is no option of the engine's rows (plan step OL1): the months it keeps to and the
  // members it lights, as a chart on a slide keeps them (`f.month`, `lit`); cleaned by the description's one rule, one step of Undo
  function ownSet(k, v) {
    /*app<*/
    var x = sel && layout ? at(sel) : -1; if (x < 0 || !editOn()) return false;
    var it = layout[x], F = farOf(it); if (!F && (it.type !== "kpi" || it.form === "text")) return false;
    var d = copy(F ? F.d : it), l = (Array.isArray(v) ? v : []).map(String).slice(0, 60);
    if (k === "months") { var rm = F ? (F.e.put ? F.e.put(F.d, "f.month", l) : null) : putOpt(it, "f.month", l); if (!rm || rm.why || !rm.d) return false; d = rm.d; }      // the engine's one writer, a slide's chart's too (step AF-G)
    else if (k === "lit") { if (l.length) d.lit = l; else delete d.lit; }
    else return false;
    if (F) { var d9 = F.e.as ? F.e.as(d, d.form) : null; if (d9) farPut(x, d9, "w:" + k); return !!d9; }      // a chart of another source: cleaned by its page's rule (step AF-D)
    d = clean(d); d.id = it.id; fxKeep(d, it); ["size", "memo", "tab", "at", "over", "hide", "pk", "wn", "wo"].forEach(function (n) { if (it[n] != null && d[n] == null) d[n] = copy(it[n]); });
    if (JSON.stringify(d) === JSON.stringify(it)) return true;
    fxUndo(it.id, "w:" + k); layout[x] = d; saveNow("", true); return true;
    /*>app*/
  }
  // any shape as a window on a dashboard (plan step SH4; the SH8 card on a chart tile and a block tile, observation 274): the window's
  // form (`p`: a shape of the gallery, "" none) or how what shows through stands (`x`, `y`, `z`: across, up and down, zoom), cleaned by the
  // canvas's one rule (`PORTAL.canvas.win`), one step of the dashboard's Undo (a burst of a slider one step)
  function winCan(it) { return !!it && !!(PORTAL.canvas && PORTAL.canvas.win) && (it.type === "far" || (it.type === "kpi" && (it.form !== "text" || (it.kind === "block" && !!it.bk)))) && coreOk("shwin"); }
  function winSet(k, v) {
    /*app<*/
    var x = sel && layout ? at(sel) : -1; if (x < 0 || !editOn()) return false;
    var it = layout[x], W = PORTAL.canvas.win; if (!winCan(it)) return false;
    var d = copy(it);
    if (k === "p") { var wn = v ? W.clean({ p: String(v) }) : undefined; if (wn) d.wn = wn; else { delete d.wn; delete d.wo; } }
    else if (/^[xyz]$/.test(k) && d.wn) { var m = (W.move(d.wo) || [0, 0, 1]).slice(), n = +v; if (!isFinite(n)) return false; m["xyz".indexOf(k)] = n; var wo = W.move(m); if (wo) d.wo = wo; else delete d.wo; }
    else return false;
    if (JSON.stringify(d) === JSON.stringify(it)) return true;
    fxUndo(it.id, "wn:" + k); layout[x] = d; saveNow("", true); return true;
    /*>app*/
  }
  function fieldSet(k, v) {
    /*app<*/
    var x = sel && layout ? at(sel) : -1; if (x < 0 || !editOn()) return false;
    var it = layout[x], d = copy(it);
    if (k === "memo") { v = String(v || "").replace(/\s+/g, " ").trim().slice(0, 400); if (v) d.memo = v; else delete d.memo; }
    else if (k === "size") { if (WS.indexOf(v) < 0) return false; d.size = v; }
    else if (k === "as" && STDBY[it.id]) { if (v) d.as = String(v); else delete d.as; }
    else if (k === "fd" && it.type === "kpi" && it.kind === "table") { if (v) d.fd = 1; else delete d.fd; }
    else if (k === "title" && it.type === "kpi" && it.kind && it.kind !== "text") { d.title = String(v == null ? "" : v); delete d.ph; d = clean(d); if (it.hide) d.hide = 1; }      // a tile's own title (a table's, a picture's, a place's)
    else return false;
    if (JSON.stringify(d) === JSON.stringify(it)) return true;
    fxUndo(it.id, "f:" + k); layout[x] = d; saveNow("", true); return true;
    /*>app*/
  }
  // a tile hidden: left out where the dashboard is read, presented and written to a file; its row in the list of everything shows it again
  // a zone (plan step OL-3d; the owner's observation 288, use 4: "shapes as zones (Inputs / Work / Results)"): a shape's tile on a free
  // canvas that stands behind the tiles laid on it. It is still a tile, drawn as every other (observation 323); it lies over what is
  // there (`over`, the grid's own rule: it pushes nothing and nothing pushes it) and is drawn under it (`zn`). One step of Undo
  function zoneSet(id, on) {
    /*app<*/
    var x = at(id); if (x < 0 || !canHand()) return false; var it = layout[x]; if (!(it.ob && it.ob.k === "shape") || !it.at || !!it.zn === !!on) return false;
    apply(function () { var j = at(id); if (j < 0) return; if (on) { layout[j].zn = 1; layout[j].over = 1; } else delete layout[j].zn; }, on ? "It stands behind the tiles now: lay tiles on it to group them." : "It lies over the tiles again. Move it without Alt to push them aside.");
    return true;
    /*>app*/
  }
  function hideSet(ids, on) {
    /*app<*/
    ids = (Array.isArray(ids) ? ids : [ids]).filter(function (id) { var x = at(id); return x >= 0 && !!layout[x].hide !== !!on; }); if (!ids.length || !canHand()) return false;      // also as the dashboard reads (plan step U15d): the eye list beside the page's line
    if (on && ids.indexOf(sel) >= 0) { sel = ""; }
    // The tiles go back as they stood (step WK-A; the owner on step FX23, 24 December 2026: "a hide keeps how the tab's tiles stood, and the
    // eye pressed again puts the tiles back as they stood"). The first hide keeps how the tab's tiles stood before it (`stood` of what the
    // arrangement keeps, under every tile hidden since); while nothing but eyes is pressed that stays the one way back: a further hide closes
    // the others up as ever, a show lays the tiles as they stood and closes up over those still hidden, and when the last of them shows
    // every tile stands where it stood, in whatever order they were hidden and shown. A tile moved, sized, added or deleted in between
    // ends it: from then on the others close up as ever
    var tab = layout[at(ids[0])].tab || "", one = ids.every(function (id) { return (layout[at(id)].tab || "") === tab; }), rec = one ? stoodRec(tab) : null;
    if (rec && !on && !ids.every(function (id) { return rec.held.indexOf(id) >= 0; })) rec = null;      // a tile hidden before all this shows: not a way back
    var base = rec ? rec.base : on && one ? stoodOf(tab) : null, held = (rec ? rec.held.filter(function (id) { return ids.indexOf(id) < 0; }) : []).concat(on ? ids : []);
    pushUndo(snapNow()); undoSnap = "1";
    layout = LOOKS.eye(layout, ids, !on);                             // the one rule of the eye (PORTAL.cards.eye)
    if (base && !on) stoodPut(base, tab);
    if (base && !held.length) CLOSE0 = null; else closeUp();          // every one back as it stood: nothing closes up over it
    var s = base && held.length ? PL.stood(base, stoodOf(tab)) : null, sd = Object.assign({}, (mvSt || {}).stood);
    (rec ? rec.held : []).concat(ids).forEach(function (id) { delete sd[id]; }); if (s) held.forEach(function (id) { sd[id] = s; });
    if (JSON.stringify(sd) !== JSON.stringify((mvSt || {}).stood || {})) mvSt = mvWith({ stood: Object.keys(sd).length ? sd : null });
    saveNow(on ? "Hidden: it is left out where the dashboard is read, presented and written to a file." : "Shown again.", true); return true;
    /*>app*/
  }
  // how a tab's tiles stand, as the places' rule reads it (PORTAL.places.stand); the way back there is: how the tab's tiles stood before
  // the first of the tiles hidden since (`base`) and those tiles (`held`), where the tiles stand now exactly as the last press of an eye
  // left them; else null
  function stoodOf(tab) { return layout.filter(function (it) { return (it.tab || "") === tab; }).map(function (it) { return { id: it.id, hide: !!it.hide, w: widthOf(it), at: it.at, over: !!it.over }; }); }
  function stoodRec(tab) {
    /*app<*/
    var sd = (mvSt || {}).stood || {}, now = stoodOf(tab), n = PL.stand(now), held = now.filter(function (x) { return x.hide && sd[x.id] && sd[x.id].n === n; }).map(function (x) { return x.id; }); if (!held.length) return null;
    var k = JSON.stringify(sd[held[0]]), base = PL.back(sd[held[0]], now); held = held.filter(function (id) { return JSON.stringify(sd[id]) === k; });
    return base ? { base: base, held: held } : null;
    /*>app*/
  }
  function stoodPut(back, tab) {
    /*app<*/
    var by = {}, i = 0; layout.forEach(function (it) { by[it.id] = it; });
    layout = layout.map(function (it) {
      if ((it.tab || "") !== tab) return it; var b = back[i++], d = copy(by[b.id]);
      if (b.at) { d.at = b.at; if (b.over) d.over = 1; else delete d.over; }
      return d;
    });
    /*>app*/
  }
  // ---- the eye list as the dashboard reads (plan step U15d; the owner's observation 133: "Show this icon with an eye icon even on the
  // previous screen. That way, the user can hide and unhide tiles without going to change mode"): what the one window (the shell's
  // PORTAL.shell.eyes) asks of this dashboard: its rows by the one rule (PORTAL.cards.rows, U3's list), a tile hidden or shown (the same
  // `hide` as the editing screen's eye), a tile put elsewhere among its tab's tiles (PORTAL.cards.place); each one step of the page's Undo
  function dashRows() { var ts = tabsOf(); return LOOKS.rows("dash", { items: layout || [], tabs: tabOrd }, { now: ts.length ? tabNow(ts) : "", name: function (it) { return it.type === "kpi" && it.kind ? it.title || KINDS[it.kind] || nameOf(it) : nameOf(it); } }); }
  function placeSet(id, to) {
    /*app<*/
    var R = dashRows(), me = R.filter(function (r) { return r.id === id; })[0], aim = R[Math.round(+to)]; if (!me || !aim || aim.tab !== me.tab || aim.id === id || !canHand()) return false;
    var mates = R.filter(function (r) { return r.tab === me.tab; }).map(function (r) { return r.id; });
    pushUndo(snapNow()); undoSnap = "1";
    layout = LOOKS.place(layout, id, mates.indexOf(aim.id), { tabs: tabOrd || [] });
    saveNow("Your order: the dashboard reads in it.", true); return true;
    /*>app*/
  }
  function eyeSrc() {
    return { title: "Everything on this dashboard", tip: "Everything on this dashboard: hide, show and order its tiles", what: "tile", rows: function () { return dashRows().map(function (r) { var it = layout[at(r.id)] || {}; r.kind = LOOKS.kind(it); r.own = it.type === "kpi" && !it.kind ? !!it.title && it.title !== auto(it) : !!(it.title || (it.kpi && it.kpi.title)); return r; }); },
      eye: function (id, on) { return hideSet([id], !on); }, move: function (id, to) { return placeSet(id, to); },
      undo: function () { undoLast(); }, canUndo: function () { return LINE.can().undo; } };
  }
  // ---- a dashboard in the slide's editing screen (plan step U1; the owner's observations 91 and 92): what the screen asks of this
  // engine: the dashboard's tabs as values (PORTAL.tabs.strip: which tab shows, for "Added on the tab …"; since plan step DT1 the tabs are
  // shown, added, renamed, removed and put elsewhere beside the title, `tabDo`), the page's Undo and Redo, and a word when the page was
  // drawn again or a step was taken (`listen`). Nothing of another document is in it.
  DASH = { key: view, name: function () { return LIVE.pages[view] || env.title || ""; },
    ctx: function () { return TABS.strip({ key: view, title: LIVE.pages[view] || env.title || "", can: canHand(), items: layout || [], tabs: tabOrd, now: LIVE.tab[view] }); },
    undo: function () { undoLast(); }, redo: function () { redoLast(); }, canUndo: function () { return LINE.can().undo; }, canRedo: function () { return LINE.can().redo; },
    said: function () { return state.said || ""; },
    room: function () { return roomWhy(1); },      // "" while the tab shown has room, else why not (step NF5): the chart window says it before Add
    // the insert bar (plan step U2): a tile of the kind a chip or a seed names (PORTAL.inserts.bar's `part`), and a chart chosen in Add a chart
    put: function (kind, said, ob) { return tileAdd(kind, said, ob) || false; }, place: function (spec, said, into) { return placeChart(spec, said, false, into); }, placeAll: function (specs, said) { return placeAll(specs, said); },
    // the panel, Copy the look and the list of everything (plan step U3): the tile chosen as values, one value of its look, one of its
    // options, one of its own fields; the rows of everything; a tile hidden or shown; its look taken and given
    sel: function () { var id = sel; return id && at(id) >= 0 ? id : ""; },
    choose: function (id) { if (!id) { unselect(); return; } var x = at(id); if (x < 0 || layout[x].hide) return; var ts = tabsOf(), t = layout[x].tab || ""; if (ts.length && ts.indexOf(t) >= 0 && tabNow(ts) !== t) { LIVE.tab[view] = t; env.render(); } select(id); var n = GRID && GRID.querySelector('[data-wg="' + id + '"]'); if (n && n.scrollIntoView) n.scrollIntoView({ block: "nearest" }); },
    fresh: function () { env.render(); },      // drawn again as it stands (a switch of Admin Control turned: plan step OL1)
    about: function () { return aboutSel(); }, table: function (id) { var i = at(id); return i >= 0 ? tabOf(layout[i]) : null; }, own: function (k, v) { return ownSet(k, v); }, win: function (k, v) { return winSet(k, v); },
    // the Chart card's two actions, the tile head's own code behind them (plan step OL1): where its figures come from (the one Add a
    // chart window, in its place) and Bring it to life
    from: function () { var x = sel ? at(sel) : -1; if (x < 0 || (layout[x].type !== "kpi" && layout[x].type !== "far") || (layout[x].form === "text" && ["chart", "text", "pic"].indexOf(layout[x].kind) < 0) || !ASKS) return false;      // a chart's figures, the chart a place kept for one takes, or a text or a picture changed into a chart (step AM1): the one Add a chart
      ASKS.chart(layout[x].id); return true; },
    alive: function () { var x = sel ? at(sel) : -1; if (x < 0) return false; var it = layout[x], F = farOf(it), d = F ? copy(F.d) : clean(copy(it)); return aliveGo(it, GRID && GRID.querySelector('[data-wg="' + it.id + '"]'), aliveKind(it, d), d); }, look: function (k, v, o) { return lookSet(k, v, o); }, opt: function (k, v) { return optSet(k, v); }, field: function (k, v) { return fieldSet(k, v); },
    art: function (form) { return shape(form); },
    rows: function () { return dashRows(); },      // the same rows as the eye list where the dashboard reads (plan step U15d)
    move: function (id, to) { return placeSet(id, to); },
    hide: function (ids, on) { return hideSet(ids, on); }, zoneSet: function (on) { return zoneSet(sel, on); },
    brushOf: function () { return brushOf(sel); }, brushGive: function (id, b) { return brushGive(id, b); },      // Copy the look: what the tile chosen gives, a look laid on a tile (the look in hand is the screen's, plan step OL2)
    // several tiles chosen (step PC1b): Shift and a press, a frame, all of the tab, a finger's "Choose with others"; what they share, one value of their look, one act on all
    many: function () { return manyAbout(); }, manyAll: function () { manyAll(); return MANY.length || (sel ? 1 : 0); }, manyPress: function (id) { if (!shownOf().some(function (it) { return it.id === id; })) return false; manyPress(id); return true; }, manyFrame: function (r, add) { manyFrame(r, add); }, manyLook: function (k, v, o) { return manyLook(k, v, o); }, manyDo: function (how, v) { return manyDo(how, v); }, withOff: function () { var was = WITH; WITH = false; return was; },
    del: function () { if (MANY.length) { manyDel(); return; } if (JSEL) { var jd = JSEL; JSEL = ""; joinDo(function (arr) { return PORTAL.dmove.joinRemove(arr, jd); }, "The connector was removed. Undo puts it back."); return; } delSel(); },
    slides: function () { var x = sel ? at(sel) : -1; return x >= 0 && slidesOf() ? slideRows(layout[x]).map(function (r) { return { k: r[0], words: r[1], go: r[2] }; }) : []; },
    figures: function () { var x = sel ? at(sel) : -1; if (x >= 0 && layout[x].type === "far") figsLead(layout[x].from); },      // in the Data Factory (step DA4h)
    // placing (plan step U4): an arrow's step, "Snap to columns" (this device's choice) and the layout, rows or canvas, as values
    nudge: function (way, far) { return arrowDo(way, far); }, snap: function () { return snapCols(); }, snapSet: function (on) { snapSet(on); },
    lay: function () { return isFree() && laidFree() ? "canvas" : "rows"; },      // tiles that took places by a drag close up as rows do: Free canvas is what was chosen (step FX23)
    laySet: function (v) { if (!wide() || !canHand()) return false; var was = JSON.stringify([PL.way(layout), laidFree()]); laySet(v === "canvas" ? "free" : "rows"); return JSON.stringify([PL.way(layout), laidFree()]) !== was; },
    // steps on a dashboard (plan step U6): the strip as values for the panel; the strip chosen (its panel), a step chosen (its tiles lit).
    // Every change is made by the slide's own code on the strip and the tiles handed as things (`stepThings`), and kept here by one
    // doorway (`stepsPut`, the rule PORTAL.dsteps.keep: one step of Undo), plan step AF-B
    steps: function () { var a = stepArr(); return stepSt ? { chips: DS.chips(a, stepNow()), num: stepSt.num || "123", out: stepSt.out || "dim", tm: stepSt.tm || "", font: stepSt.font || "", pt: stepSt.pt || 0, at: stepNow(), sel: STEPSEL, max: DS.max(),
      play: !!stepSt.play, s: stepSt.s || 2.5, pace: stepSt.steps.map(function (x) { return { id: x.id, s: x.s || 0, nt: x.nt || "" }; }) } : null; },      // Play the flow, its seconds, each step's own seconds and note (plan step ST4)
    // a step that changes the view (plan step Y6): the page's filters as they stand ({ <page>: filter }, the canvas's `stepView` shape)
    // and the saved views a step may name (those saved by name, with their filters)
    viewNow: function () {
      var f = fNow(), o = {}, ts = tabsOf(), tb = ts.length ? tabNow(ts) || "" : ""; if (f) o[view] = f;
      return { f: o, views: views.filter(function (v) { return v.st; }).map(function (v) { return { id: v.id, name: v.name }; }), tab: tb,      // the tab shown and its tiles (plan step Y7: a tab opened is a step that lights them)
        on: (layout || []).filter(function (it) { return it && !it.hide && (!ts.length || (it.tab || "") === tb); }).map(function (it) { return it.id; }) };
    },
    viewKey: function () { return view; },      // the page a step's view filters (plan step ST5: a chart's months as steps)
    stepsOf: function (id) { var x = at(id); return x >= 0 ? (layout[x].shows || []).slice() : []; },
    stepsStart: function () { var had = !!stepSt; if (!had) stepDo(function (a) { var CV = PORTAL.canvas, st = { steps: [] }; while (st.steps.length < 3) st.steps.push({ id: CV.stepId(st.steps.map(function (s) { return s.id; })) }); return DS.keep(a, st); }, "Three steps were added: choose a tile, then put it in a step in its panel."); stepsChoose(true); return !had; },      // three steps, as a slide's new strip has them
    // the strip as a thing (PORTAL.dsteps.thing; null: none) and every tile that shows as a thing: what it is (PORTAL.dmove.kind; a
    // tile a page draws by its own code: "tile"), where it stands on the page in inches, and what it keeps of the steps (`shows`,
    // `se`, `pk`). `stepsPut({ strip, tiles }, o)`: what was changed on them kept, made safe by the dashboard's rule: one step of Undo
    // (`o.burst`: a name typed or a value dragged in one go is one step; `o.said`: the line said). A strip handed back as null is removed
    remFigs: function () { return remFigs(); },      // each tile’s figures as its page counts them, for the remarkable’s steps (plan row AL4)
    stepThings: function () {
      var DM = PORTAL.dmove, g = GRID ? GRID.getBoundingClientRect() : null, k0 = 0;
      return { strip: DS.thing(stepArr()), things: (layout || []).filter(function (it) { return it && !it.hide; }).map(function (it) {
        var n = GRID ? GRID.querySelector(':scope > [data-wg="' + it.id + '"]') : null, r = n && g ? n.getBoundingClientRect() : null, q = { id: it.id, k: (DM && DM.kind(it)) || "tile", tile: 1 }, v = DS.of(it); k0++;
        if (r && (r.width || r.height)) { q.x = (r.left - g.left) / 96; q.y = (r.top - g.top) / 96; q.w = r.width / 96; q.h = r.height / 96; } else { q.x = 0; q.y = k0; q.w = 0; q.h = 0; }      // not drawn (another tab): in its turn, one under the other
        if (v.shows) q.shows = v.shows; if (v.se) q.se = v.se; if (v.pk) q.pk = v.pk;
        var tn = String(nameOf(it) || "").replace(/\s+/g, " ").trim(); if (tn) q.tnm = tn;      // its name and its members as drawn, for the steps made from the script (plan step TD2)
        if (n) { var mb = [], sn = {}; Array.prototype.forEach.call(n.querySelectorAll("[data-mb]"), function (m) { var nm = PORTAL.canvas.partName(m.getAttribute("data-mb")); if (nm && !sn[nm] && mb.length < 40) { sn[nm] = 1; mb.push(nm); } }); if (mb.length) q.mb = mb; }
        return q; }) };
    },
    stepsPut: function (v, o) {
      /*app<*/
      v = v || {}; o = o || {}; var before = stepArr(), after = DS.keep(before, v.strip || null, v.tiles || null);
      if (!after || after === before) return false;
      var burst = !!o.burst && STSET && STSET === LINE.mark(), lay = function () { layout = after.items; stepSt = after.steps || null; if (!stepSt || DS.chips(after, null).map(function (c) { return c.id; }).indexOf(LIVE.step[view]) < 0) stepDrop(); };
      if (burst) { lay(); saveNow("", true, true); env.render(); }
      else { apply(lay, o.said || ""); STSET = o.burst ? LINE.mark() : null; }
      if (!stepSt) stepsChoose(false);
      return true;
      /*>app*/
    },
    // what a tile points at on a step (plan step ST2), a tile's name as the list of everything says it
    // a chart tile's notes pinned to its points (plan step Y2): read, and kept as one step of Undo (cleaned by PORTAL.callouts)
    notesOf: function (id) { var x = at(id); return x >= 0 && Array.isArray(layout[x].co) ? JSON.parse(JSON.stringify(layout[x].co)) : []; },
    notesPut: function (id, co, said) {
      /*app<*/
      if (at(id) < 0 || !PORTAL.callouts) return false; var c = PORTAL.callouts.clean(co);
      apply(function () { var j = at(id); if (j < 0) return; var a = copy(layout[j]); if (c) a.co = c; else delete a.co; layout[j] = a; }, said || "");
      return true;
      /*>app*/
    },
    // a chart tile's then and now (plan step Y5): read, and kept as one step of Undo (cleaned by PORTAL.thenNow); null takes it off
    tnOf: function (id) { var x = at(id); return x >= 0 && layout[x].tn ? JSON.parse(JSON.stringify(layout[x].tn)) : null; },
    tnMonths: function (id) { var x = at(id); if (x < 0) return []; var it = layout[x], e = null, a = null; try { e = PORTAL.farWake(it.type === "far" ? it.from : view); a = e && e.about ? e.about(it.type === "far" ? { id: it.id, from: it.from, std: it.std, kpi: it.kpi } : it.type === "kpi" ? { id: it.id, kpi: it } : { id: it.id, std: it.id }, true) : null; } catch (er) { a = null; } return (a && a.months) || []; },
    tnPut: function (id, tn, said) {
      /*app<*/
      if (at(id) < 0 || !PORTAL.thenNow) return false; var c = tn ? PORTAL.thenNow.clean(tn) : null;
      apply(function () { var j = at(id); if (j < 0) return; var a = copy(layout[j]); if (c) a.tn = c; else delete a.tn; layout[j] = a; }, said || "");
      return true;
      /*>app*/
    },
    // a chart tile's play through time (plan step Y4): read, and kept as one step of Undo (cleaned by PORTAL.timePlay); null takes it off
    tpOf: function (id) { var x = at(id); return x >= 0 && layout[x].tp ? JSON.parse(JSON.stringify(layout[x].tp)) : null; },
    tpPut: function (id, tp, said) {
      /*app<*/
      if (at(id) < 0 || !PORTAL.timePlay) return false; var c = tp ? PORTAL.timePlay.clean(tp) : null;
      apply(function () { var j = at(id); if (j < 0) return; var a = copy(layout[j]); if (c) a.tp = c; else delete a.tp; layout[j] = a; }, said || "");
      return true;
      /*>app*/
    },
    // a chart tile's matter (plan rows AL1, BL1, BL8): read, and kept as one step of Undo (cleaned by PORTAL.matter); null takes it off
    mtOf: function (id) { var x = at(id); return x >= 0 && layout[x].mt ? JSON.parse(JSON.stringify(layout[x].mt)) : null; },
    mtPut: function (id, mt, said) {
      /*app<*/
      if (at(id) < 0 || !PORTAL.matter) return false; var c = mt ? PORTAL.matter.clean(mt) : null;
      apply(function () { var j = at(id); if (j < 0) return; var a = copy(layout[j]); if (c) a.mt = c; else delete a.mt; layout[j] = a; }, said || "");
      return true;
      /*>app*/
    },
    partsOf: function (tile, id) { var x = at(tile); return x >= 0 && layout[x].pk && layout[x].pk[id] ? layout[x].pk[id].slice() : []; },
        tileName: function (id) { var r = dashRows().filter(function (x) { return x.id === id; })[0]; return r ? r.name || "" : ""; },
    // how a tile comes in on its step and goes out after it (plan step ST1): values on the tile, read
    enterOf: function (id) { var x = at(id); return x >= 0 && layout[x].shows ? DS.enter(layout[x].se) || {} : null; },
    // what a tile follows and its recipes, "When … then" (plan step OL-3): the tile as the thing it is for the motion engine and the
    // recipes (PORTAL.dmove.thing, its box read from the page), and its values put back, cleaned by the engines' own cleaners: one
    // step of Undo. `movePlay`: its motion and its recipes played once from their start on the editing screen (the card's Preview)
    moveOf: function (id) {
      var x = at(id), DM = PORTAL.dmove, n = x >= 0 && GRID ? GRID.querySelector(':scope > [data-wg="' + id + '"]') : null; if (!n || !DM) return null;
      var g = GRID.getBoundingClientRect(), r = n.getBoundingClientRect();
      var q9 = DM.thing(layout[x], { x: r.left - g.left, y: r.top - g.top, w: r.width, h: r.height }, { view: view, ids: layout.map(function (it) { return it.id; }), ctls: DM.ctls(layout) });      // (a tile whose controller is gone follows nothing: `ctls`, plan step CT1c)
      if (q9 && q9.k === "ctl" && layout[x].dv) q9.dv = copy(layout[x].dv);      // what a controller tile drives on the page (plan step CT1)
      return q9;
    },
    moveAll: function () {
      var DM = PORTAL.dmove; if (!DM || !GRID) return []; var g = GRID.getBoundingClientRect(), boxes = {};
      Array.prototype.forEach.call(GRID.querySelectorAll(":scope > [data-wg]"), function (n) { var r = n.getBoundingClientRect(); if (r.width && r.height) boxes[n.getAttribute("data-wg")] = { x: r.left - g.left, y: r.top - g.top, w: r.width, h: r.height }; });
      return DM.things(layout, boxes, { view: view });
    },
    movePut: function (id, vals, o) {
      var x = at(id), DM = PORTAL.dmove; if (x < 0 || !DM || !vals || !DM.kind(layout[x])) return false;
      var c = copy(layout[x]); ["mo", "rc", "on"].forEach(function (k) { if (!(k in vals)) return; if (vals[k]) c[k] = vals[k]; else delete c[k]; });      // `on`: what a click on it does (plan step OL-3b)
      var ok = DM.clean(c, { ids: layout.map(function (it) { return it.id; }), ctls: DM.ctls(layout) }); ["mo", "rc", "on"].forEach(function (k) { if (ok[k]) c[k] = ok[k]; else delete c[k]; });
      if (JSON.stringify(c) === JSON.stringify(layout[x])) return false;
      // one step of Undo; a value dragged or typed in one go (a burst on the same tile) is one step, as a block's value is (`blockSet`)
      var burst = !!(o && o.burst) && MVSET && MVSET.id === id && MVSET.n === LINE.mark();
      if (burst) { layout[x] = c; saveNow("", true, true); env.render(); }
      else { apply(function () { var j = at(id); if (j >= 0) layout[j] = c; }, (o && o.said) || ""); MVSET = o && o.burst ? { id: id, n: LINE.mark() } : null; }
      return true;
    },
    movePlay: function (id) { return movePreview(id); },
    // what a click on a tile acts on, taken in hand on the editing screen (plan step OL-3b): armed, a tile chosen is put among it or
    // taken out; `tabNames` the dashboard's tabs a click may go to
    clickArm: function (id, verb) { return clickArm(id, verb); }, clickArmed: function () { return CARM ? CARM.src : ""; },
    tabNames: function () { return tabsOf().filter(function (t) { return !!t; }); },
    // a dashboard's looks (plan step OL-3b): what the editing screen's Looks cards, the slide's own, read and put. `lookObjs` the
    // tiles as the looks ask them (PORTAL.dmove.lookThings); `lookSet(r, o)` what the looks' own rules answered ({ objs?, looks }) put
    // back on the tiles and kept with the view: one step of Undo (a name typed or a slider dragged in one go: one step, `o.burst`);
    // `o.quiet`: a look taken in hand, nothing kept changes; what names a look that is gone goes with it (PORTAL.looks.held).
    // `lookShow(V)`: an in-between laid on the grid for the moment (Scrub, Play), null: as the grid lays it
    looks: function () { return lookNow(); },
    lookObjs: function () { return PORTAL.dmove ? PORTAL.dmove.lookThings(layout) : []; },
    lookFree: function () { return isFree(); },
    lookShow: function (V) { if (V) lookLay(V); else lookClear(); },
    lookGo: function (id) { return lookGo(id); },
    lookSet: function (r, o) {
      var DM = PORTAL.dmove, L = PORTAL.looks; if (!DM || !L || !r || !coreOk("look")) return false; o = o || {};
      var lk = r.looks && L.ids(r.looks).length > 1 ? r.looks : null;
      function put() {
        if (r.objs) layout = DM.lookItems(layout, r.objs);
        var st = stepSt && stepSt.steps.some(function (x) { return x && x.lk; }) ? copy(stepSt) : null, held = layout.map(function (t) { return t && t.rc ? copy(t) : t; });
        L.held(held.concat(st ? [{ k: "steps", steps: st.steps }] : []), lk); layout = held; if (st) stepSt = st;
        mvSt = mvWith({ looks: lk });
      }
      if (o.quiet) { lookClear(); put(); env.render(); dashTell(); return true; }
      var burst = !!o.burst && LKSET != null && LKSET === LINE.mark();
      if (burst) { put(); saveNow("", true, true); env.render(); }
      else { apply(put, o.said || ""); LKSET = o.burst ? LINE.mark() : null; }
      return true;
    },
    // "This step shows": the look a step of the dashboard's strip shows (`lk` on the step, as a slide's step keeps it)
    stepLookOf: function (id) { var x = stepSt ? stepSt.steps.filter(function (q) { return q.id === id; })[0] : null; return x && x.lk && lookNow() && PORTAL.looks.has(lookNow(), x.lk) ? x.lk : ""; },
    stepLookPut: function (id, lk) {
      if (!stepSt || !lookNow()) return false; var st = copy(stepSt), x = st.steps.filter(function (q) { return q.id === id; })[0]; if (!x) return false;
      if (lk && PORTAL.looks.has(lookNow(), lk)) x.lk = lk; else delete x.lk;
      apply(function () { stepSt = DS.strip(st); }, ""); return true;
    },
    // one controller on several tabs (plan step CT1; observation 239's row, for a dashboard's tabs: "This tab / These tabs…"): the
    // controller itself is put on the other tab (its kind, name, values and what it drives), the two one by a key they share (`sh`,
    // as on slides); taken off, the tile there goes. One step of Undo. Its position is one (kept by that key)
    ctlStand: function (id, tab, on) {
      var x = at(id), DC = PORTAL.dctl; if (x < 0 || !DC || layout[x].kind !== "ctl" || !editOn()) return "This is no controller.";
      var it = layout[x], t = tabName(tab) || "", ts = tabsOf(); if (ts.indexOf(t) < 0 || (it.tab || "") === t) return "This dashboard has no such tab.";
      var has = !!it.ob.sh && layout.some(function (o) { return o.kind === "ctl" && o.ob && (o.tab || "") === t && o.ob.sh === it.ob.sh; });
      if (on) {
        if (has) return "It stands there already."; if (DC.full(layout, t)) return "A tab holds up to 6 controllers."; var why = roomWhy(1, t); if (why) return why;
        var key = it.ob.sh || "s" + (Math.random().toString(36) + "0000000").slice(2, 9).replace(/[^a-z0-9]/g, "0");
        apply(function () { var j = at(id); if (j < 0) return; var a = copy(layout[j]), b = copy(a); a.ob.sh = key; layout[j] = a; b.id = newId(); b.ob.sh = key; if (t) b.tab = t; else delete b.tab; delete b.at; delete b.shows; delete b.se; delete b.pk; delete b.mo; delete b.rc; layout.push(b); }, "The controller stands on one more tab.");
        return "";
      }
      if (!has) return "It does not stand there.";
      apply(function () { layout = layout.filter(function (o) { return !(o.kind === "ctl" && o.ob && (o.tab || "") === t && o.ob.sh === it.ob.sh); }); }, "The controller was taken off a tab.");
      return "";
    },
    // a controller tile (plan step CT1): what its card reads (its thing as kept, what it drives, what the page offers it), and its
    // values put back: its thing cleaned by the canvas's own rule, what it drives by PORTAL.dctl's; one step of Undo, a value typed
    // or dragged in one go one step. The controllers it is one with on other tabs take the same values (`ctlStand`)
    // where every controller tile stands now, as values (plan steps CT8 and LO2's Scenes: what a scene keeps)
    ctlAll: function () {
      return (layout || []).filter(function (it) { return it && it.kind === "ctl" && it.ob && !it.hide; }).map(function (it) {
        var v = MOVER && MOVER.at ? MOVER.at(it.id) : undefined, two = Array.isArray(v) && v.length === 2;
        return { id: it.id, at: two ? v[0] : typeof v === "number" ? v : it.ob.at, at2: two ? v[1] : it.ob.at2, sc: it.ob.sc ? 1 : 0 };
      });
    },
    ctlOf: function (id) {
      var x = at(id), DC = PORTAL.dctl; if (x < 0 || !DC || layout[x].kind !== "ctl" || !layout[x].ob) return null; var it = layout[x], P9 = ctlPage(), L9 = DC.list(it.dv, P9, it.ob.ck);
      return { ob: copy(it.ob), dv: it.dv ? copy(it.dv) : null, n: L9 ? L9.words.length : 0, words: L9 ? L9.words.slice() : [], at: DC.at(it, {}, P9),
        months: P9.months.length, dims: P9.dims.filter(function (d) { return (d.names || []).length >= 2; }).map(function (d) { return [d.key, d.label]; }), measures: P9.measures.map(function (m) { return [m.key, m.label]; }),
        tabs: tabsOf().map(function (t) { return { tab: t, name: t || "Main", here: (it.tab || "") === t, on: (it.tab || "") === t || (!!it.ob.sh && layout.some(function (o) { return o.kind === "ctl" && o.ob && (o.tab || "") === t && o.ob.sh === it.ob.sh; })) }; }) };
    },
    ctlPut: function (id, vals, o) {
      var x = at(id), DC = PORTAL.dctl; if (x < 0 || !DC || !vals || layout[x].kind !== "ctl" || !editOn()) return false;
      var c = copy(layout[x]); if (vals.ob) { var o1 = thingClean(Object.assign({}, vals.ob, { k: "ctl", w: c.ob.w, h: c.ob.h }), "ctl"); if (!o1) return false; if (c.ob.sh) o1.sh = c.ob.sh; c.ob = o1; c.title = o1.nm || ""; }
      if ("start" in vals && c.dv) { var nm9 = DC.name(c, vals.start, ctlPage()); c.dv = copy(c.dv); if (nm9 == null || nm9 === 0) delete c.dv.v; else c.dv.v = nm9; }      // where it starts, kept by name
      if ("dv" in vals) {                                               // what it drives; a name it was given by what it drove follows (a name typed stays)
        var auto = function (d) { if (!d) return ""; var P9 = ctlPage(), l = d.d === "member" ? P9.dims.filter(function (x) { return x.key === d.g; })[0] : d.d === "what" || d.d === "span" ? P9.measures.filter(function (x) { return x.key === d.m; })[0] : null; return String(d.d === "month" ? "Month" : (l && l.label) || "").slice(0, 40); };
        var was9 = auto(c.dv), d1 = DC.dv(vals.dv, ctlPage()); if (d1 && DC.fits(c.ob.ck, d1.d)) c.dv = d1; else delete c.dv;
        if ((c.ob.nm || "") === was9) { var nm1 = auto(c.dv); if (nm1) c.ob.nm = nm1; else delete c.ob.nm; c.title = c.ob.nm || ""; }
      }
      if (c.dv && !DC.fits(c.ob.ck, c.dv.d)) delete c.dv;                // its kind changed to one that cannot drive it
      if (JSON.stringify(c) === JSON.stringify(layout[x])) return false;
      var key = c.ob.sh ? ctlKey(c) : "", mates = function (l) { if (key) l.forEach(function (t, j) { if (t.id === id || t.kind !== "ctl" || !t.ob || ctlKey(t) !== key) return; var m = copy(t); m.ob = Object.assign(copy(c.ob), { sh: t.ob.sh || c.ob.sh }); if (!m.ob.sh) delete m.ob.sh; if (c.dv) m.dv = copy(c.dv); else delete m.dv; m.title = c.title; l[j] = m; }); };
      var L = ctlLive(); delete L[ctlKey(c)];                           // it starts again where it is kept
      var burst = !!(o && o.burst) && MVSET && MVSET.id === id && MVSET.n === LINE.mark();
      if (burst) { layout[x] = c; mates(layout); saveNow("", true, true); env.render(); }
      else { apply(function () { var j = at(id); if (j >= 0) { layout[j] = c; mates(layout); } }, (o && o.said) || ""); MVSET = o && o.burst ? { id: id, n: LINE.mark() } : null; }
      return true;
    },
    // a tile in words (plan step OL-3: the card "In words" on a dashboard): its sentence by the idea engine's own rule (the one the
    // list of ideas shows in its head), a word's short list, a word chosen (one step of Undo), and its ideas opened beside it
    wordsOf: function (id) { var x = coreOk("words") ? ideaOf(id, null, true) : null, r = null; try { r = x ? PORTAL.ideas.tileSentence(x.d, x.about, x.o) : null; } catch (e) { r = null; } return r && Array.isArray(r.lines) ? r : { lines: [] }; },
    wordChoices: function (id, part) { var x = ideaOf(id, null, true), l = []; try { l = x ? PORTAL.ideas.tileChoices(x.d, part, x.about, x.o) : []; } catch (e) { l = []; } return l || []; },
    wordChoose: function (id, part, ch) { var x = ideaOf(id, null, true), d2 = null; try { d2 = x ? PORTAL.ideas.tileChoose(x.d, part, ch, x.about, x.o) : null; } catch (e) { d2 = null; } if (!d2) return false; return ideaPut(id, d2, true, "“" + saidOf(layout[at(id)]) + "” was changed. Undo takes it back."); },
    ideaCount: function (id) { var x = coreOk("ideas") ? ideaOf(id) : null; return x && x.list ? x.list.length : 0; }, ideaOpen: function (id, X) { if (coreOk("ideas")) ideaOpen(id, X); },
    // connectors between tiles (plan step OL-3): armed (the next two tiles chosen are joined), the one chosen, chosen by its id
    joinArm: function (p, f) { return joinArm(p, f); }, joinArmed: function () { return JARM ? { p: JARM.p, a: JARM.a } : null; },
    joinSel: function () { return JSEL && joinList().some(function (j) { return j.id === JSEL; }) ? JSEL : ""; }, joinChoose: function (id) { joinChoose(id); },
    joins: function () { return joinList().map(function (j) { return { id: j.id, a: j.a, b: j.b }; }); },
    stepGo: function (id) { return stepGo(id || null); }, stepsSel: function () { return STEPSEL && !!stepSt; }, stepsChoose: function (on) { stepsChoose(on); },
    // a table on a dashboard as on a slide (plan step U3b): the bar's Table armed (a drag or a click on the dashboard draws it), a table
    // tile's table as the canvas's table (PORTAL.tables), typed in place on the screen: its value, where its body stands, what is typed
    // kept with the tile (the visit one step of Undo, a step again after an Undo or a Redo), its own drawing put aside while it is typed
    draw: function (k, part) { if (!editOn() || (k && !DEFAT[k])) return false;
      if (k === "table" && EDRAW === "table") { arm(""); newTableEd(null, [PORTAL.tables.NEW[0], PORTAL.tables.NEW[1], false], GRID ? GRID.clientWidth / 2 : 600, false); return true; }      // pressed again: one by itself, three by three, after the tab's tiles
      if (k && sel) unselect();                                      // armed, nothing stays chosen: what is drawn next is chosen
      arm(k || "", part); return true; },
    // one press of the bar adds (plan step U15f): `k` table, text (`part` the seed's tile) or chart, at the first free place of the tab
    // shown, or where its chip was dropped (`pt`, a point on the screen; false when it is not over the dashboard)
    insert: function (k, part, pt, said) { return addNow(k, part, pt, said); },
    drawing: function () { return EDRAW; }, drawPart: function () { return EPART; },
    // a tile's thing in hand on the editing screen (plan steps U3b and OL2): its table, its text or its picture, the canvas's own, typed and
    // changed by the slide's own stage laid over the tile. `thingOf` what the tile holds ({ k, ob, fd, name, fresh }), `thingNode` where
    // it is drawn, `thingEd` which tile is in hand ("": none; a new text left empty goes as if never made), `thingKeep` the thing as it
    // now stands: each change one step of the dashboard's one Undo (`o.sess`: the words typed in one go are one step), as on a slide
    thingOf: function (id) {
      var jn = joinList().filter(function (j) { return j.id === id; })[0];
      if (jn) { var jg = joinGeo().filter(function (g) { return g.j.id === id; })[0]; return jg ? { k: "join", ob: copy(jg.P.thing), name: "Connector" } : null; }      // a connector in hand: its line as the canvas's own thing
      var x = at(id); if (x < 0 || layout[x].type !== "kpi") return null; var it = layout[x];
      if (it.kind === "table") return { k: "table", ob: tileTb(it), fd: !!it.fd, name: it.title || "" };
      if (THING[it.kind] && it.ob) { var fr = FRESH === id; if (fr) FRESH = ""; return { k: it.kind, ob: copy(it.ob), name: it.title || "", fresh: fr }; }
      return null; },
    // a place kept for a picture (a template's, a tile whose picture could not be read) takes the picture chosen for it: one step of Undo
    thingPut: function (id, ob) {
      var x = at(id); if (x < 0 || !editOn() || layout[x].type !== "kpi" || !THING[layout[x].kind]) return false;
      var o1 = thingClean(ob, layout[x].kind); if (!o1) return false;
      apply(function () { var j = at(id); if (j < 0) return; var d = copy(layout[j]); d.ob = o1; delete d.ph; layout[j] = d; }, "The picture is in its place."); return true; },
    thingNode: function (id) { var jl = GRID && joinList().some(function (j) { return j.id === id; }) ? GRID.querySelector(':scope > .wg-joins [data-join="' + id + '"]') : null; if (jl) return jl; var n = GRID && GRID.querySelector('[data-wg="' + id + '"]'); return n ? n.querySelector(".wp-cvt") || n.querySelector(".wp") : null; },
    thingEd: function (id) {
      var was = TBED; if (id && at(id) < 0) id = ""; if ((was ? was.id : "") === (id || "")) return true;
      var fresh = !!id && FMARK >= 0 && LINE.since(FMARK) === 1 && layout[at(id)].kind === "text";      // just placed, nothing done since: the words typed first are one step with it, as on a slide
      TBED = id ? { id: id, n: fresh ? LINE.mark() : -1, sess: fresh ? "t1" : "", mark: fresh && !thingSays(layout[at(id)].ob) ? FMARK : -1 } : null; FMARK = -1;
      if (GRID) { Array.prototype.forEach.call(GRID.querySelectorAll(".wg-pted"), function (n) { n.classList.remove("wg-pted"); }); var pn = id ? GRID.querySelector('[data-wg="' + id + '"].wg-pempty') : null; if (pn) pn.classList.add("wg-pted"); }      // an empty tile typed in: its own note stands away under the words (observation 363)
      var wx = was ? at(was.id) : -1;
      if (wx >= 0 && was.mark >= 0 && layout[wx].kind === "text" && !thingSays(layout[wx].ob)) { var s0 = LINE.back(was.mark); if (s0) { if (sel === was.id) sel = ""; backTo(stateOf(s0)); undoSnap = LINE.size() ? "1" : null; dashTell(); return true; } }
      env.render(); return true; },
    thingKeep: function (id, q, o) {
      if (JSEL && JSEL === id && q) { return joinDo(function (arr) { return PORTAL.dmove.joinPut(arr, id, { p: q.p, a1: q.a1 || null, a2: q.a2 || null, f: q.f || null }); }, ""); }      // a connector's kind, ends and look: the line's own values
      var x = at(id); if (x < 0 || !TBED || TBED.id !== id || !q) return false;
      var d = copy(layout[x]), sess = o && o.sess ? String(o.sess) : "";
      if (d.kind === "table") { var was = d.tb || null, t = PORTAL.tables.kept(q, was); if (!t || PORTAL.tables.same(t, was)) return true; d.tb = t; }
      else { var ob = thingClean(q, d.kind); if (!ob || JSON.stringify(ob) === JSON.stringify(d.ob)) return true; d.ob = ob; if (d.kind === "text") d.title = thingName(ob); delete d.ph; }
      if (!(sess && TBED.sess === sess && LINE.mark() === TBED.n)) { pushUndo(snapNow()); undoSnap = "1"; }
      TBED.sess = sess; TBED.n = LINE.mark();
      layout[x] = d; saveNow("", true, true); env.render(); return true; },
    // the words typed into a tile, let go (step FX30): their steps stay steps of the dashboard's one line, as a slide's do. `a`: the thing at each step after the
    // first, `b`: as it was at each step taken back, Redo's next last; with nothing typed that still stands, the step the typing took is no step
    thingWords: function (id, a, b) {
      var x = at(id), now = snapNow(), k = "l/" + id, was = now.p[k], CH = PORTAL.history.changed; if (x < 0 || !was || !TBED || TBED.id !== id) return false;
      function state(q) {
        var d = JSON.parse(was), ob = thingClean(q, d.kind), p = Object.assign({}, now.p), t; if (ob) { d.ob = ob; if (d.kind === "text") d.title = thingName(ob); } t = JSON.stringify(d);
        Object.keys(p).forEach(function (n) { if (p[n] === was && n.slice(n.indexOf("/") + 1) === id) p[n] = t; }); return { p: p, r: now.r };
      }
      if (!a.length && TBED.n === LINE.mark() && LINE.size()) { var c = CH(LINE.top(), now); if (!c.rest && !c.keys.length) LINE.drop(); }
      LINE.words(a.map(state), b.map(state)); TBED.sess = ""; dashTell(); return true; },
    // every table capability of a slide on a dashboard (plan step U3c; the owner's observation 112): a linked chart made beside a table tile
    // (PORTAL.tables.linkTile; one step of Undo, the chart chosen), one value of a linked chart's panel (PORTAL.tables.linkPut; its table
    // shown or hidden is the table tile's own `hide`), the tile chosen duplicated beside it, a spreadsheet's table placed as a table tile
    linkMake: function (id) { return linkMake(id); }, link: function (k, v) { return linkSet(k, v); }, dup: function () { return dupSel(); }, menu: function (pt, own) { if (MANY.length) { var r9 = GRID && nodesOf().filter(function (x) { return wgOf(x) === MANY[0]; })[0].getBoundingClientRect(); return !!manyMenu(pt || { x: r9.left + 16, y: Math.max(72, r9.top + 16) }); } var n = sel && GRID ? GRID.querySelector(':scope > [data-wg="' + sel + '"]') : null, r = n && n.getBoundingClientRect(); return !!r && !!tileMenu(sel, pt || { x: r.left + 16, y: Math.max(72, r.top + 16) }, null, own); }, grow: function (side) { return growSel(side); }, pick: function (step, fn) { pickSet(step, fn); return !!PICK; }, still: function (on) { stillSet(on); return STILL; }, grabSel: function (x, y) { if (!sel) return false; var no = function () {}; grab({ button: 0, clientX: x, clientY: y, preventDefault: no, stopPropagation: no }, sel, "move"); return true; },
    // copy, cut and paste by the slide's keys, a tile renamed in the list (step AF-E2)
    clip: function () { return clipOf(); }, paste: function (c) { return pasteTiles(c); }, name: function (id, v) { return nameSet(id, v); },
    tablePut: function (tb, said) { return tablePut(tb, said); },
    // living blocks on a dashboard (plan step LD1): the figures a kind would be placed with here, a block placed as a tile, the block of
    // the tile chosen as the canvas's thing with its figures as they are now, its values changed, played again where it stands
    blockSeed: function (bk) { return blockSeed(bk); }, blockPut: function (bk, spec, said, pt, more) { return blockPut(bk, spec, said, pt, more); },
    blockOf: function (id) { id = id || sel; var x = id ? at(id) : -1, BL = PORTAL.blocks; if (x < 0 || !BL || layout[x].kind !== "block" || !layout[x].bk) return null; var q = BL.thing(layout[x].bk, "", 560); if (q) { figsLate(q, layout[x].bk); if (layout[x].title) q.name = layout[x].title; } return q; },
    blockSet: function (b, o) { var id = sel; return id ? blockSet(id, b, o) : false; },
    blockPlay: function () { var id = sel; return id ? blockPlay(id) : false; },
    // the design theme the dashboard wears (plan step U8): its key ("" the house theme) and the default colour a tile's card offers
    // (PORTAL.dlook.def: the theme's brand, "Theme colour"; none with the house theme, whose default is the app colour); chosen, one step of Undo
    kept: function () { return KEPT9 ? "" : REFUSED9; },      // why what stands is not kept ("": it is)
    wear: function () { var L = wornNow(); return { key: wearK, def: DL.def(L, null), pal: L.worn ? L.palette : null }; }, wearSet: function (k) { return wearDo(k); },
    // a tile that lives anywhere (group FR-S, plan row F31): the chart tile chosen as another page reads it (the rule Collect uses, `landOf`)
    web: function () { var x = sel ? at(sel) : -1; return x < 0 ? null : webOf(layout[x]); },
    // ---- the dashboard's figures are other ones while it is edited (step R-Behind, F535): its view makes a new engine of them, and the screen hands on what the person has done.
    // `holds`: a hand holds something of this engine; `stays`: while it does, this engine still answers for the dashboard (its panel asks it), or no more; `over`: it is let go of -> what it holds, as values, with its line of Undo; `took`: the new engine takes that over. What the new data
    // brings (a tile for a new column) lies under every step of the line (`under`, by `tidy`, the rule a kept arrangement is read by), so Undo takes back the person's own work alone
    holds: function () { return !!(JARM || CARM || EDRAW || state.editing); },
    stays: function (on) { if (on) { if (!LIVE.eng[view]) LIVE.eng[view] = ENG; } else if (LIVE.eng[view] === ENG) delete LIVE.eng[view]; },
    over: function () {
      var w = { on: DASH_ON, asks: ASKS, now: snapNow(), std: JSON.stringify(standardItems()), seen: ids(), line: LINE, lb: LB, sel: sel, many: MANY, With: WITH, stepsel: STEPSEL, jsel: JSEL, tbed: TBED, fresh: FRESH, fmark: FMARK, next: NEXT, echart: ECHART, still: STILL, pick: PICK, kept: KEPT9, step: LIVE.step[view],
        visit: { h: HOLD, bh: BKHOLD, bk: BKKIND, cmp: BKCMP, tfs: TFS } };
      LINE.calm(); DASH_ON = ASKS = null; return w;
    },
    took: function (w) {
      /*app<*/
      function lost(l) { return l.some(function (it) { return it.type === "kpi" && / is not in this data\.$/.test(fits(it) || ""); }); }
      function under(u) {
        var std = u.c < 0 && JSON.stringify(u.l) === w.std, l = tidy(u.l, w.seen); u.l = std && !lost(l) ? standardItems() : l;
        u.v.forEach(function (v) { if (v && Array.isArray(v.items)) v.items = tidy(v.items, w.seen); }); return u;
      }
      var u = stateOf(w.now), built = u.c < 0 && !u.v.length && JSON.stringify(u.l) === w.std;      // left as built: it stands as this engine opened it (`init`, F408)
      if (!built) { u = under(u); layout = u.l; tabOrd = u.t || null; stepSt = u.st || null; wearK = DL.clean(u.w); mvSt = u.mv || null; views = u.v; cur = u.c; star = u.s || ""; LIVE.shown[view] = u.sh || null; }
      LINE = w.line; LB = w.lb; LB.undo = function () { undoLast(); }; LINE.lay(function (p) { return picFrom(under(stateOf(p))); }); undoSnap = LINE.size() ? "1" : null;
      sel = at(w.sel) >= 0 ? w.sel : ""; MANY = w.many.filter(function (id) { return at(id) >= 0; }); WITH = w.With; STEPSEL = w.stepsel && !!stepSt; JSEL = w.jsel; TBED = w.tbed; FRESH = w.fresh; FMARK = w.fmark; NEXT = w.next; ECHART = w.echart; STILL = w.still; PICK = w.pick;
      if (w.step !== undefined) LIVE.step[view] = w.step; HOLD = w.visit.h; BKHOLD = w.visit.bh; BKKIND = w.visit.bk; BKCMP = w.visit.cmp; TFS = w.visit.tfs;
      DASH_ON = w.on; ASKS = w.asks; if (!w.kept) persist(); env.render();
      /*>app*/
    },
    // the editing screen's one Add a chart, lent to the engine while the screen holds the dashboard (plan step U5): `{ chart(into) }`
    asks: function (o) { ASKS = o && typeof o.chart === "function" ? o : null; },
    listen: function (fn) { var was = !!DASH_ON; DASH_ON = typeof fn === "function" ? fn : null; if (!DASH_ON) { ASKS = null; STEPSEL = false; MANY = []; WITH = false; arm(""); stepDrop(); } else HOLD = {}; if (was !== !!DASH_ON) env.render(); if (was && !DASH_ON) heard(); } };      // the row of tabs beside the title stays on the editing screen too (plan step DT1)


