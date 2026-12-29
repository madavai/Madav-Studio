  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: apply, ASD, askName, at, atOf, backTo, barPaint, can, canV, capRow, CARM, change, clickArm, clickTake, CLOSE0, closes, closeUp, CMPAGE,
    CMPS, colIn, copy, cur, derive, dismiss, diveOpen, DL, DROP, DRY, DS, EXPORT, fill, filtSig, fNow, freeArrange, freeMap, full, geoOf, HELD, here,
    ids, init, inTab, isFree, isStandard, JARM, joinArm, joinChoose, joinDo, joinGeo, joinList, joinPaint, joinTake, JSEL, keep, kept, KEPT9, kpi,
    laidFree, layout, laySet, LB, LINE, LKFLY, lookClear, lookGo, lookLay, lookNow, lookRow, looksUp, migrate, migrated, months2, move, movePreview,
    MOVER, MV, mvSt, mvWith, named, NVIEW, ONEV, onGrid, ORD, pageLend, persist, picFrom, pickOf, pickRows, PL, place, playGo, playing, playStop,
    pushUndo, quick, readAll, recOf, redoLast, refresh, REFUSED9, remFigs, remKept, remOpen, REMS, REMW, roomWhy, ROWH, rowIn, said, saveNow, seat,
    SEED, seedBack, SEEDBY, seedDesc, seedId, SEEDJ, seedMine, SEEDNM, seedOf, SEEDOWN, SEEDSG, seeLend, seen, snapNow, standardItems, star, start,
    state, stateOf, STD, STDBY, stepArr, stepDo, stepDrop, stepGo, stepLay, stepNow, stepsLend, stepSt, stepStrip, stepViewOf, STRIP, svb, syncStar,
    tabName, tabNow, tabOrd, TABS, tabsKeep, tabsOf, tabStrip, tabsUp, tidy, tileRead, tileSay, undoLast, undoSnap, vid, views, viewsIn, WAIT, wearDo,
    wearK, wearPaint, wholeNow, wide, widthOf, wornNow
  offers on PORTAL: nothing
  uses model.js: adds, C, ctlCt, ctlFollow, ctlKey, ctlLive, ctlPage, ctlPins, ctlThing, ctlTiles, ctlView, DF (set), DIM, DIMS, dressed, DRILLF, eff,
    env, FORMS, h, has, HT, inner, insights, KEY, KINDS, leversOf, LIVE, MAX, MEAS, MI, MULTIF, NMULTI, NODIM, num, OPS, PAL, PCT, root, SAYS, SEP,
    signed, signedOf, SOLID, SPARK, SPCT, TOPF, TWO, view, whatBar, WHATS, whatWhy, WS, X, XA
  uses lines.js: apart, auto, blanks, clean, click1, cube, fits, hidOf, keyFn, KNOW (set), LAG (set), LENS, low, on1, own, parts, press, show, text,
    text1, wearIn, whole, winKeep, yearBack, yearPut
  uses times.js: calcWord, timed, timely, tmBy
  uses apiece.js: compares, eachSays, itself, monthsIn, perOf, runOf, soFar
  uses forms.js: bars, bdShape, boardForm, boxes, bullet, columns, falls, figure, funnel, gauge, hdFigs, heat, hist, mix, pie, radar, scatter, single,
    slicer, spark, sun, table, treemap, waterfall, world
  uses pivots.js: pivotForm, pvFig
  uses more.js: figsForm, flowForm, keysForm, later, linesForm, plain
  uses cforms.js: fillForm, pieTwoForm, stockForm
  uses twotabs.js: farFirst, farIn, farStood, firstId, MINE9 (set)
  uses goals.js: goalTile
  uses hand.js: boxesBut, canHand, DASH, dashTell, editOn, eyeSrc, GRID, guidesOff, HOLD, LAND (set), landNew, mark, marksAt, NEXT (set), sel (set),
    select, stepsChoose, STEPSEL, unselect
  uses heads.js: asForm, barPop, barState, barTool, bpShut, coreOk, foreign, liveLeft, nameOf, takeIn, TOOK, wake, XLS
  uses reading.js: aboutBox, aboutFrom, aboutOwn, closeAbout, lastKeep, LATE, lateAll, openAbout, ROWSOF, seatsOf
  uses noted.js: ntCut, ntGrow, SEEN
  uses several.js: placeMany
  uses standing.js: heldNow, standKeep, standKey, standPut, standText, unsaved
  uses window.js: closeWin, fxClean, fxOn, LOOKS, part
  uses handon.js: HAND
  uses on PORTAL tabs.js: tabs
  uses on PORTAL cards.js: cards
  uses on PORTAL places.js: places
  uses on PORTAL dsteps.js: dsteps
  uses on PORTAL dlook.js: dlook
  uses on PORTAL sviews.js: sviews
  uses on PORTAL figures.js: figures
  uses on PORTAL goal.js: goal
  uses on PORTAL tablook.js: tablook
  uses on PORTAL ledger.js: ledger
  uses on PORTAL plot.js: plot
  uses on PORTAL partcol.js: partCol
  uses on PORTAL beside.js: beside
  uses on PORTAL axes.js: axes
  uses on PORTAL small.js: smallChart
  uses on PORTAL model.js: farWake
  uses on PORTAL dctl.js: dctl
  uses on PORTAL dmove.js: dmove
  set by twotabs.js: CLOSE0. Why: another browser tab's work was taken in, so the picture of the tiles before the last change holds no longer. Taken
    apart: one function of the arrangement forgets it.
  set by twotabs.js: cur. Why: lent for a moment while a record is read, then given back; and which view shows once another browser tab's work is
    taken in. Taken apart: with `views`.
  set by twotabs.js: layout. Why: the tiles as another browser tab left them are taken in. Taken apart: the arrangement (layout, tabOrd, stepSt,
    wearK, mvSt, views, cur, star) gets one holder that reads it and changes it whole; this is the doorway step 29 asks for.
  set by twotabs.js: mvSt. Why: connectors, looks and motion another browser tab left are taken in with its tiles. Taken apart: with `layout`, by the
    one holder of the arrangement.
  set by twotabs.js: star. Why: lent for a moment while a record is read, then given back; and the star joined with another browser tab's. Taken
    apart: with `views`.
  set by twotabs.js: stepSt. Why: the strip of steps another browser tab left is taken in with its tiles. Taken apart: with `layout`, by the one
    holder of the arrangement.
  set by twotabs.js: tabOrd. Why: the order of the tabs another browser tab left is taken in with its tiles. Taken apart: with `layout`, by the one
    holder of the arrangement.
  set by twotabs.js: views. Why: lent for a moment to read or write a record as this dashboard would, then given back; and the views joined with
    another browser tab's. Taken apart: with `layout`; the reading of a record gets views of its own.
  set by twotabs.js: wearK. Why: the design theme another browser tab left is taken in with its tiles. Taken apart: with `layout`, by the one holder
    of the arrangement.
  set by hand.js: CLOSE0. Why: the last hidden tile shows again and all stand as they stood, so nothing may close up over them. Taken apart: the eye
    says to the arrangement that nothing closes up.
  set by hand.js: cur. Why: taken over with the whole arrangement by a new engine (`took`). Taken apart: with `views`.
  set by hand.js: DROP. Why: where the hand let a tile go, so that it glides from there to its place. Taken apart: it is handed to `place` with the
    tile.
  set by hand.js: HELD. Why: the tiles just dropped among the rows: the others close up round them. Taken apart: it is handed on with the change,
    never left lying.
  set by hand.js: JSEL. Why: which connector is chosen: let go of when a tile is chosen or the connector is deleted, and taken over by a new engine.
    Taken apart: with `sel`, MANY and WITH it is one thing, what is in hand, and gets one holder.
  set by hand.js: layout. Why: tiles hidden, put elsewhere, dressed or taken off a tab, their steps changed, a drag given up, or the whole taken over
    by a new engine. Taken apart: as for twotabs.js, each change goes through the one holder.
  set by hand.js: LB. Why: whose Undo is meant: a new engine takes the dashboard over while it is edited (`took`), and points it at itself. Taken
    apart: LINE and LB are handed over together, by the holder of the line of Undo.
  set by hand.js: LINE. Why: the line of Undo of the engine before is taken over by the new one while the dashboard is edited (`took`). Taken apart:
    as for LB.
  set by hand.js: mvSt. Why: a copy joined to its tile, how the tiles stood before one was hidden, the looks changed, or the whole taken over by a new
    engine. Taken apart: with `layout`.
  set by hand.js: seat. Why: where each tile stands is measured as a page in rows becomes a free one (`landNew`). Taken apart: the board that is drawn
    owns the places, and offers to read and to set them.
  set by hand.js: star. Why: taken over with the whole arrangement by a new engine (`took`). Taken apart: with `views`.
  set by hand.js: stepSt. Why: the steps changed on the editing screen, a step given a look, or the whole taken over by a new engine. Taken apart:
    with `layout`.
  set by hand.js: tabOrd. Why: taken over with the whole arrangement by a new engine (`took`). Taken apart: with `layout`.
  set by hand.js: undoSnap. Why: says that a change was just made or taken back, so that the line over the tiles offers Undo. Taken apart: the line of
    Undo says so itself, with `pushUndo` and the dropping of a step.
  set by hand.js: views. Why: taken over with the whole arrangement by a new engine (`took`). Taken apart: with `layout`.
  set by hand.js: wearK. Why: taken over with the whole arrangement by a new engine (`took`). Taken apart: with `layout`.
  set by heads.js: cur. Why: which saved view shows: another is opened, saved or removed, or the first is made for tiles sent here. Taken apart: with
    `views`.
  set by heads.js: layout. Why: tiles sent here come in or go again, another saved view is shown, or what shows is saved as a view. Taken apart: as
    for twotabs.js.
  set by heads.js: mvSt. Why: another saved view is shown, with its own connectors and looks. Taken apart: with `layout`.
  set by heads.js: quick. Why: a chart's options are opened from its dots while the page is read, so that closing them ends the editing too. Taken
    apart: the window of options keeps it, and answers whether it was kept or left.
  set by heads.js: star. Why: the view a page opens with: starred by a person, moved to a view just saved, given to the first view that tiles sent
    here make (`takeIn`), or gone with a view removed. Taken apart: with `views`.
  set by heads.js: stepSt. Why: another saved view is shown, with its own steps. Taken apart: with `layout`.
  set by heads.js: tabOrd. Why: another saved view is shown, with its own tabs. Taken apart: with `layout`.
  set by heads.js: undoSnap. Why: emptied when another view is shown or saved: no Undo is offered there. Taken apart: as for hand.js.
  set by heads.js: WAIT. Why: tiles sent here that found their tab full wait in it until one is removed (`takeIn`). Taken apart: it goes with
    `takeIn`, and the keeping asks for what waits.
  set by heads.js: wearK. Why: another saved view is shown, with the theme it wears. Taken apart: with `layout`.
  set by reading.js: DRY. Why: on while a tile's one figure is read without drawing the tile, then given back. Taken apart: the drawing takes `dry` as
    a value and answers with the figure.
  set by reading.js: EXPORT. Why: the tables behind the tiles are emptied each time the page's standard tiles are read in anew, before a board is
    drawn. Taken apart: the drawing offers to empty them. Others write into it too, each the table of the tile it draws (forms.js, cforms.js,
    goals.js, more.js, pivots.js), and handon.js takes out again what it only drew to read.
  set by reading.js: ONEV. Why: emptied before and after a dry drawing, which leaves the tile's one figure in it. Taken apart: the dry drawing answers
    with the figure, and the name goes.
  set by reading.js: ORD. Why: the page's own order of its tiles, read in each time the page hands over its standard tiles (`stdIn`). Taken apart:
    what a page opens with (ORD, SEED, SEEDBY, SEEDJ, SEEDSG, STD, STDBY) is one thing, set by one function.
  set by reading.js: REMW. Why: let go of as soon as the board shows and the remarkable's steps are asked for again. Taken apart: the drawing of the
    board calls one function of the steps, which knows whether it waits.
  set by reading.js: seat. Why: where each tile stands is worked out anew with each drawing of the board. Taken apart: as for hand.js.
  set by reading.js: SEED. Why: the page's opening charts, read in by `stdIn`. Taken apart: as for ORD.
  set by reading.js: SEEDBY. Why: the page's opening charts by their id, read in by `stdIn`. Taken apart: as for ORD.
  set by reading.js: SEEDJ. Why: the opening charts as text, by which an untouched one is known: emptied when they are read in anew (`stdIn`). Taken
    apart: as for ORD.
  set by reading.js: SEEDSG. Why: the opening charts' cleaned text, by which an untouched one is known: emptied when they are read in anew (`stdIn`).
    Taken apart: as for ORD.
  set by reading.js: STD. Why: the page's standard tiles, those its own code draws, read in by `stdIn`. Taken apart: as for ORD.
  set by reading.js: STDBY. Why: the page's standard tiles by their id, read in by `stdIn`. Taken apart: as for ORD.
  set by noted.js: DRY. Why: on while a chart is drawn dry to gather its figures by period, then given back. Taken apart: as for reading.js.
  set by several.js: HELD. Why: the tiles just moved, sized or put in a row together: the others close up round them. Taken apart: as for hand.js.
  set by several.js: JSEL. Why: the chosen connector is let go of when several tiles are chosen. Taken apart: as for hand.js.
  set by several.js: layout. Why: several tiles changed, put in order or removed at once; also changed for a moment to try an order, and given back.
    Taken apart: as for twotabs.js; the trying works on a copy.
  set by several.js: undoSnap. Why: says that several tiles were just changed, or that nothing moved after all. Taken apart: as for hand.js.
  set by standing.js: cur. Why: which view shows after a saving is taken back by Undo. Taken apart: with `views`.
  set by standing.js: layout. Why: a saved view is taken back by Undo, and the tiles stand as before the saving. Taken apart: as for twotabs.js.
  set by standing.js: star. Why: the starred view was made by the saving that Undo takes back: the star before it stands again. Taken apart: with
    `views`.
  set by standing.js: views. Why: a saved view is taken back by Undo: it goes, or is as it was. Taken apart: with `layout`.
  set by options.js: quick. Why: let go of once such a change is kept. Taken apart: as for heads.js.
  set by options.js: undoSnap. Why: the state before a change made in the window of options is taken as one step of Undo. Taken apart: as for hand.js.
  */
  // ---- Goals, a forecast and what changed (the owner chose "goals and scorecard", "forecast to year end" and "variance explained").
  // All three are fixed rules over the page's own figures; nobody decides anything and the same figures always give the same tile.
  var CMPS = [["", "The latest month on the month before"], ["yoy", "The latest month on the same month a year before"], ["ytd", "The year to date on the same months a year before"]];
  // the two months a page compares (its own choice, named here and never copied: plan step OL-5, decision 2603), where the page has them
  var CMPAGE = !!(X.cmp && X.setCompare && X.M); CMPS.push(["pick", "Two months of your choice"]);
  // Two months of the reader's choice on any dashboard (step FX14): the tile's own pair (`two`, two months as the data writes them), chosen on
  // the tile, in its panel, in "A new chart" and on a slide; until one is chosen the latest month on the one before. A page that has one
  // pair for all its tiles (`CMPAGE`) keeps it. The month the page is filtered to does not narrow such a tile: it says its months itself.
  //   pickOf(def, rows) -> [from, to] ("" where there is none); pickRows(def, o) the lines they are taken from
  function pickOf(def, rows) {
    if (CMPAGE) { var cp = X.cmp(); return [X.M[cp.a] || "", X.M[cp.b] || ""]; } if (def.two) return def.two;
    var seen = {}; rows.forEach(function (r) { if (r[C.month]) seen[r[C.month]] = 1; }); var ms = Object.keys(seen).sort(); return [ms[ms.length - 2] || "", ms[ms.length - 1] || ""];
  }
  function pickRows(def, o) {
    if (!def.slice && PORTAL.filters.ranks(def.f)) o = own(def, "", null, 1); if (o.alone || def.slice) return o.rows; var c = env.cur(); if (CMPAGE) return c.all || o.rows;
    var on = ctlPins().F.month || (env.monthPicked && Object.keys(MI).some(function (m) { return env.monthPicked(MI[m]); })); if (!on) return o.rows;
    return c.loose || typeof c.without === "function" ? own(def, "month").rows : o.rows;      // under its own filters all the same (step DW1, F626)
  }
  // From and To on the tile: kept with the tile on the editing screen, held for the visit where it is read, as its Measure is; where it
  // stands on a slide or on another page, for the visit
  var PICKO = null;      // the lines the tile drawn last was handed (`draw`), for the months its lists offer
  function pickCtl(def, id, live, o) {
    var P2 = pickOf(def, pickRows(def, o)), mine = !LENS && at(def.id) >= 0, has2 = {}; pickRows(def, o).forEach(function (r) { has2[r[C.month]] = 1; });
    function put(i, v) {
      var t = P2.slice(); t[i] = String(v); if (!mine) { (LIVE.two || (LIVE.two = {}))[live] = t; env.render(); return; }
      var nd = clean(Object.assign({}, HOLD[def.id] || layout[at(def.id)], { cmp: "pick", two: t })); nd.id = def.id;
      if (editOn()) { delete HOLD[def.id]; apply(function () { var j = at(def.id); if (j >= 0) layout[j] = nd; }); } else { HOLD[def.id] = nd; env.render(); }
    }
    return ["From", "To"].map(function (w, i) {
      var list = Object.keys(MI).sort().filter(function (m) { return has2[m] || m === P2[i]; }).map(function (m) { return [m, X.monYear(m)]; }); if (!P2[i]) list.unshift(["", "\u2013"]);
      return h("label", { cls: "by" }, [w, X.pick(list, P2[i], function (v) { if (v) put(i, v); }, { cls: "wg-fromto", id: id + (i ? "-b" : "-a"), "data-list": "", "aria-label": i ? "Compare to" : "Compare from" })]);
    });
  }
  function sumOf(q, ks) { var t = 0; ks.forEach(function (k) { t = XA(t, num(q.v1[k])); }); return t; }      // exactly (plan step PF9)
  // A scorecard: a line per measure with its figure, its goal and how far it is. On track from the goal, close from nine tenths
  // of it, behind below that; for a limit (less is better) the other way round. A measure without a goal shows its figure alone.
  function score(def, title, rows) {
    var list = [{ m: def.m, goal: def.target, low: def.limit, first: true }].concat(def.more), xr = [];
    var lines = list.filter(function (L) { return MEAS[L.m]; }).map(function (L) {
      var q = cube(rows, L.first ? inner(def, { form: "figure" }) : inner(def, { form: "figure", m: L.m, per: "", op: "", mb: "", uname: "", unit: "" }), 0, 0), v = q.total, m = dressed(def, q.m), has = L.goal != null && L.goal > 0 && v != null;
      var tone = !has ? "" : PORTAL.goal.rate(v, L.goal, L.low).tone, word = { g: "On track", a: "Close", r: "Behind", "": "No goal" }[tone];
      xr.push([m.label, PORTAL.exact.cell(v), has ? L.goal : "", has ? (L.low ? "Limit" : "Goal") : "", has ? Math.round(v / L.goal * 1000) / 10 : "", word]);
      return h("div", { cls: "wg-sc", title: v == null ? "No figure" : m.full(v) }, [h("span", { cls: "wg-sc-n", text: m.label }), h("b", { text: show(m, v) }),
        h("span", { cls: "wg-sc-g", text: has ? (L.low ? "limit " : "goal ") + m.fmt(L.goal) : "no goal set" }),
        h("span", { cls: "wg-sc-bar" }, [h("i", { style: "width:" + (has ? Math.max(2, Math.min(100, v / L.goal * 100)).toFixed(1) : 0) + "%" })]),
        h("span", { cls: "wg-sc-p", text: has ? PORTAL.goal.share(v, L.goal, X.pct) : "" }), h("span", { cls: "wg-sc-s", text: word })]);
    });
    EXPORT[def.id] = { head: ["Measure", "Figure", "Goal or limit", "Kind", "Percent of it", "Status"], rows: xr };
    return h("div", { cls: "wg-body wg-scs" }, lines);
  }
  // A forecast to the year's end: the year to date, and every month still to come at the average of the last three months that
  // have figures. Shown with the months themselves: those that are in as they are, those to come dashed.
  function fcast(def, title, rows) {
    var qm = cube(rows, inner(def, { form: "columns", dims: ["month"] }), 0, 0), ks = qm.keys1.filter(function (k) { return k !== "~" && qm.v1[k] != null; }).sort(), m = eff(def) || qm.m;      // written by the one number rule (plan step NF3)
    if (!ks.length) return null;
    var last = ks[ks.length - 1], year = last.slice(0, 4), cur = ks.filter(function (k) { return k.slice(0, 4) === year; }), ytd = sumOf(qm, cur), left = 12 - (+last.slice(5)), base = ks.slice(-3), avg = sumOf(qm, base) / base.length, end = ytd + avg * left;
    var before = String(+year - 1), old = ks.filter(function (k) { return k.slice(0, 4) === before; }), was = old.length === 12 ? sumOf(qm, old) : null, T = def.target;
    var sub = year + " to date " + m.fmt(ytd) + " in " + cur.length + (cur.length === 1 ? " month" : " months") + (left ? " · " + left + (left === 1 ? " month" : " months") + " to come at " + m.fmt(avg) + ", the average of the last " + (base.length === 1 ? "month" : base.length + " months") : " · the year is complete");
    if (T != null && T) sub += " · " + PORTAL.goal.share(end, T, X.pct) + " of the " + (def.limit ? "limit " : "target ") + m.fmt(T);
    if (was) sub += " · " + (end >= was ? "up " : "down ") + X.pct(Math.abs(end / was - 1) * 100) + " on " + before + " (" + m.fmt(was) + ")";
    var vals = [], hi = 0, lo = 0, i; for (i = 1; i <= 12; i++) { var k = year + "-" + (i < 10 ? "0" : "") + i, real = i <= +last.slice(5), v = real ? num(qm.v1[k]) : avg; vals.push({ k: k, v: v, real: real, no: real && qm.v1[k] == null }); hi = Math.max(hi, v); lo = Math.min(lo, v); }
    var cols = h("div", { cls: "cols full wg-cols2 wg-fcs", style: "--h:" + (HT(def) - 70) + "px" }), SC = PORTAL.plot.scale(lo, hi, 92);      // a month below zero hangs under the zero line, to its size (step HF9, point F436)
    if (lo < 0) cols.appendChild(h("i", { cls: "wg-zero", style: "bottom:" + SC.zero + "%" }));
    vals.forEach(function (x) {
      var c = h("div", { cls: "col abs" + (x.real ? "" : " wg-fc") }, [h("div", { cls: "sg top" + (x.v < 0 ? " neg" : ""), style: "--c:var(--acc);" + (lo < 0 ? SC.col(x.v) : "bottom:0;height:" + Math.max(0.6, SC.y(x.v)) + "%") })]);
      X.tipOn(c, X.monYear(x.k), [whole(m, x.no ? null : x.v), x.real ? "As charged" : "Forecast: the average of the last " + base.length + (base.length === 1 ? " month" : " months")]); cols.appendChild(c);
    });
    var ax = h("div", { cls: "axis" }, vals.map(function (x) { return h("span", { text: X.mon(x.k).slice(0, 3) }); }));
    EXPORT[def.id] = { head: ["Month", m.label, "Kind"], rows: vals.map(function (x) { return [X.monYear(x.k), x.no ? "" : PORTAL.exact.cell(x.v), x.real ? "Actual" : "Forecast"]; }).concat([["Year " + year, PORTAL.exact.cell(end), left ? "Forecast" : "Actual"]]) };
    return h("div", { cls: "wg-body" }, [h("div", { cls: "wg-fig" }, [h("b", { text: show(m, end) }), h("span", { text: (left ? "Forecast for " : "Total of ") + year + " · " + sub })]),
      h("div", { cls: "legend" }, [h("span", {}, [h("i", { style: "--c:var(--acc)" }), "As it is"]), left ? h("span", {}, [h("i", { cls: "wg-fci" }), "Still to come"]) : null]), h("div", {}, [cols, ax])]);
  }
  // What changed: one period against another, and which members of a dimension the change is made of. From the first period's
  // total, a step per member (the six largest changes, the rest together), to the second period's total. Its figures are written by
  // the engine's one number rule (`eff`: the tile's millions, thousands, decimals... as every other form; plan step NF3, fault 14)
  // the two months a change is read between: the page's own two where it compares two (`pick`), else the latest on the one before
  var M2C = null;      // the answer for the lines and the two months asked last: every tile of a page asks the same (plan step OL-5: no slower than the baseline)
  function months2(rows, cmp) {
    var ck = cmp + "|" + (cmp === "pick" && CMPAGE ? X.cmp().a + "," + X.cmp().b : ""); if (M2C && M2C.rows === rows && M2C.key === ck) return M2C.val;
    var out = months2of(rows, cmp); M2C = { rows: rows, key: ck, val: out }; return out;
  }
  function months2of(rows, cmp) {
    var seen = {}, A = {}, B = {}, nameA, nameB; rows.forEach(function (r) { seen[r[C.month]] = 1; }); var ms = Object.keys(seen).sort(), last = ms[ms.length - 1];
    if (!last) return "";
    if (cmp === "pick" && CMPAGE) { var cp = X.cmp(), ma = X.M[cp.a], mb = X.M[cp.b]; if (ma === mb || !ma || !mb) return "Pick two different months to compare."; A[ma] = 1; B[mb] = 1; nameA = X.mon(ma); nameB = X.mon(mb); }
    else { if (ms.length < 2) return "Two months are needed under these filters to say what changed."; B[last] = 1; A[ms[ms.length - 2]] = 1; nameB = X.mon(last); nameA = X.mon(ms[ms.length - 2]); }
    return { nameA: nameA, nameB: nameB, ma: Object.keys(A)[0], mb: Object.keys(B)[0], ra: rows.filter(function (r) { return A[r[C.month]]; }), rb: rows.filter(function (r) { return B[r[C.month]]; }) };
  }
  function bridge(def, id, title, rows) {      // `_mon`: the months of the year so far, where they are not those of `rows` (widgets/apiece.js)
    var seen = {}; rows.forEach(function (r) { seen[r[C.month]] = 1; }); var ms = def._mon || Object.keys(seen).sort(), last = ms[ms.length - 1], A = {}, B = {}, nameA, nameB;
    if (!last) return null;
    var yb = String(+last.slice(0, 4) - 1);
    if (def.cmp === "pick") { var P2 = pickOf(def, rows), ma = P2[0], mb = P2[1], mn = CMPAGE ? X.mon : X.monYear; if (ma === mb || !ma || !mb) return "Pick two different months to compare."; A[ma] = 1; B[mb] = 1; nameA = mn(ma); nameB = mn(mb); }
    else if (def.cmp === "yoy") { B[last] = 1; A[yb + last.slice(4)] = 1; nameB = X.monYear(last); nameA = X.monYear(yb + last.slice(4)); }
    else if (def.cmp === "ytd") { ms.forEach(function (k) { if (k.slice(0, 4) === last.slice(0, 4)) { B[k] = 1; A[yb + k.slice(4)] = 1; } }); nameB = last.slice(0, 4) + " to " + X.mon(last); nameA = yb + " to " + X.mon(last); }
    else { if (ms.length < 2) return "Two months are needed under these filters to say what changed."; B[last] = 1; A[ms[ms.length - 2]] = 1; nameB = X.monYear(last); nameA = X.monYear(ms[ms.length - 2]); }
    var ra = rows.filter(function (r) { return A[r[C.month]]; }), rb = rows.filter(function (r) { return B[r[C.month]]; });
    if (!ra.length && !def.list) return "No lines from " + nameA + " under these filters, so there is nothing to compare " + nameB + " with.";
    var d1 = inner(def, { form: "bars", dims: def.dims }), qa = cube(ra, d1, 0, 0), qb = cube(rb, d1, 0, 0), m = eff(def) || qb.m, sm = signedOf(m), ta = num(qa.total), tb = num(qb.total), ds = {}, keys = [];
    qa.keys1.concat(qb.keys1).forEach(function (k) { if (k !== "~" && !(k in ds)) { ds[k] = XA(num(qb.v1[k]), -num(qa.v1[k])); if (ds[k]) keys.push(k); } });
    keys.sort(function (a, b) { return Math.abs(ds[b]) - Math.abs(ds[a]); });
    if (def.list) return changes(def, id, { keys: keys, ds: ds, qa: qa, qb: qb, m: m, sm: sm, ta: ta, tb: tb, nameA: nameA, nameB: nameB });
    var topk = keys.slice(0, 6), rest = keys.slice(6), restV = 0; rest.forEach(function (k) { restV = XA(restV, ds[k]); });
    var steps = [{ k: null, from: 0, to: ta, label: show(m, qa.total), tip: [whole(m, qa.total)], whole: true, name: nameA }], level = ta;
    topk.forEach(function (k) { steps.push({ k: k, from: level, to: XA(level, ds[k]), label: sm.fmt(ds[k]), tip: [sm.full(ds[k]), [nameA, " ", whole(m, qa.v1[k])], [nameB, " ", whole(m, qb.v1[k])]] }); level = XA(level, ds[k]); });
    if (rest.length) { steps.push({ k: null, from: level, to: XA(level, restV), label: sm.fmt(restV), tip: [sm.full(restV), rest.length + " others together"], name: rest.length + " others" }); level = XA(level, restV); }
    steps.push({ k: null, from: 0, to: tb, label: show(m, qb.total), tip: [whole(m, qb.total)], whole: true, name: nameB });
    // the changes are small beside the totals: the scale is cut below the lowest level so that the steps show (the tile says so)
    var lv = []; steps.forEach(function (x) { lv.push(x.to); if (!x.whole) lv.push(x.from); }); var lmin = Math.min.apply(null, lv), lmax = Math.max.apply(null, lv), base = lmin - Math.max((lmax - lmin) * 0.6, lmax * 0.01);
    if (base > 0) { steps[0].from = base; steps[steps.length - 1].from = base; steps.cut = base; }
    var diff = XA(tb, -ta), ups = keys.filter(function (k) { return ds[k] > 0; }).slice(0, 2), downs = keys.filter(function (k) { return ds[k] < 0; }).slice(0, 2), nm = function (k) { return String(text1(def, k, true)) + " (" + sm.fmt(ds[k]) + ")"; };
    var say = [nameB + " is " + (diff ? m.fmt(Math.abs(diff)) + (diff > 0 ? " above " : " below ") + nameA + (ta ? " (" + (diff > 0 ? "+" : "-") + X.pct(Math.abs(diff / ta) * 100) + ")" : "") : "level with " + nameA) + "."];
    if (downs.length) say.push((downs.length === 1 ? "The largest fall: " : "The largest falls: ") + downs.map(nm).join(" and ") + ".");
    if (ups.length) say.push((ups.length === 1 ? "The largest rise: " : "The largest rises: ") + ups.map(nm).join(" and ") + ".");
    if (keys.length) say.push(keys.length + " of " + Object.keys(ds).length + " " + low(DIM[def.dims[0]].many) + " changed.");
    SAYS[def.id] = say;
    EXPORT[def.id] = { head: [DIM[def.dims[0]].label, nameA, nameB, "Change"], rows: keys.map(function (k) { return [String(text1(def, k, true)), PORTAL.exact.cell(qa.v1[k]), PORTAL.exact.cell(qb.v1[k]), PORTAL.exact.cell(ds[k])]; }).concat([["Total", PORTAL.exact.cell(ta), PORTAL.exact.cell(tb), PORTAL.exact.cell(diff)]]) };
    steps.less = PORTAL.plot.less(m.label);
    return falls(def, steps, [["var(--acc)", "The two periods"], [PORTAL.plot.tone(true, steps.less), "A rise"], [PORTAL.plot.tone(false, steps.less), "A fall"]]);
  }
  // What changed, as a list (plan step OL-5, the capability the pages' "Compare two months" was): every change, the largest first
  // whichever way it goes, some at a time with a pager; the bars keep one scale over all its parts. A row filters the page
  function changes(def, id, c) {
    var m = c.m, sm = c.sm, less = PORTAL.plot.less(m.label), least = m.sum ? 1 : 0.5, keys = c.keys.filter(function (k) { return Math.abs(c.ds[k]) >= least; });
    keys.sort(function (x, y) { return (+x) - (+y) || 0; }); keys.sort(function (x, y) { return c.ds[y] - c.ds[x]; }); keys.sort(function (x, y) { return Math.abs(c.ds[y]) - Math.abs(c.ds[x]); });      // of two changes as large, the rise first, then as the data lists them
    var n = def.n || 12, pg = env.pageOf(id, n, keys.length), shown = keys.slice(pg * n, pg * n + n).sort(function (x, y) { return c.ds[y] - c.ds[x]; });
    var max = keys.length ? Math.abs(c.ds[keys[0]]) || 1 : 1, box = h("div", { cls: "list" });
    shown.forEach(function (k) {
      var v = c.ds[k], r = h("button", { cls: "mv" + (on1(def, k) ? " on" : ""), type: "button" }, [h("span", { cls: "lab", text: text1(def, k) }),
        h("span", { cls: "ax" }, [h("i", { cls: v > 0 ? "up" : "dn", style: "background-color:" + PORTAL.plot.tone(v > 0, less) + ";width:" + (Math.abs(v) / max * 50) + "%" })]), h("span", { cls: "val", text: sm.fmt(v) })]);
      var fn = click1(def, k), tip = [[c.nameA, " ", whole(m, c.qa.v1[k])], [c.nameB, " ", whole(m, c.qb.v1[k])], ["Change", " ", sm.fmt(v)]]; if (fn) tip.push("Click to show only this"); else r.disabled = true;
      X.tipOn(r, text1(def, k, true), tip); press(r, fn); box.appendChild(r);
    });
    if (!shown.length) box.appendChild(h("p", { cls: "muted", text: "Nothing changed between the two months." }));
    var pgr = env.pagerOf(id, pg, n, keys.length); if (pgr) box.appendChild(pgr);
    EXPORT[def.id] = { head: [DIM[def.dims[0]].label, c.nameA, c.nameB, "Change"], rows: keys.map(function (k) { return [String(text1(def, k, true)), PORTAL.exact.cell(c.qa.v1[k]), PORTAL.exact.cell(c.qb.v1[k]), PORTAL.exact.cell(c.ds[k])]; }) };
    var body = h("div", { cls: "wg-body" }, [box, h("div", { cls: "legend" }, [h("span", {}, [h("i", { style: "--c:" + PORTAL.plot.tone(true, less) }), "Increase"]), h("span", {}, [h("i", { style: "--c:" + PORTAL.plot.tone(false, less) }), "Decrease"])])]);
    body._cap = c.nameA + " " + m.fmt(c.ta) + " \u2192 " + c.nameB + " " + m.fmt(c.tb) + ". Net " + sm.fmt(XA(c.tb, -c.ta)) + ". The largest changes first";
    return body;
  }
  var CUM = { label: "Running share", app: true, fmt: function (v) { return X.pct(v); }, full: function (v) { return X.pct(v) + " of the total, with the larger ones before it"; } };

  function said(notes) { return notes.map(function (t) { return t.charAt(0).toUpperCase() + t.slice(1) + "."; }).join(" "); }
  // ---- one KPI, drawn. Whatever goes wrong with one KPI stays inside its own tile: the page always opens.
  function broken(def, why, id) {
    return X.panel((def.size || "w6") + " wg-bad", def.title || auto(def), "", h("p", { cls: "wg-why", text: why + (state.editing || id === "wg-preview" ? "" : " Change or remove it from its menu.") }));
  }
  // What a calculation makes of a KPI's figures per member (no split: fits() sees to that): the one rule, a downloaded page's too (PORTAL.figures.derive)
  // `so`: the year so far at each of the periods handed to it (each ranked as one: step R-Filter-3, `runOf`)
  function derive(def, q, so) { PORTAL.figures.derive(def.calc, q, { pct: PCT, spct: SPCT, signed: signedOf, so: so }); }
  // A tile's one figure read without drawing it (step FX13): the one drawer run dry. `DRY` stops it where a tile of one figure knows what
  // it would write (`ONEV`, for a place that shows that figure alone) and before anything of the chart is made: the same lines, filters,
  // what-if and sums as a drawing, so the figure is the drawing's own; -> null
  var DRY = false, ONEV = null, DRAWN = "", OWNS = "", EACHS = "";      // `OWNS`: the filters of its own a tile was drawn under, in words; `EACHS`: that its change ranks each period by itself
  function kpi(def, id) {
    DF = def.df || ""; OWNS = EACHS = ""; LAG = false; DRAWN = ""; var know = KNOW; KNOW = { def: def, rows: null };
    try { var nd = kpi0(def, id); if (DRY) return null; PORTAL.ledger.did("kpiDraw"); if (nd && def.title && def.title !== auto(def)) ownName(nd); if (nd) PORTAL.partCol.paint(nd, def); if (def.sk && nd) skLabels(nd, def); if (nd && !LENS && OWNS) nd.appendChild(h("p", { cls: "wg-only", text: OWNS + (apart(def) ? ", whatever the page's filters say" : "") + "." }, EACHS ? [" ", h("span", { text: EACHS })] : []));      // its own filter, and that it stands apart, said on the tile to whoever reads it (step FL1b)
       if (def.align) { nd.classList.add("wg-ta-" + def.align); if (def.act) nd.classList.add("wg-act"); } if (PORTAL.plot.mute(DRAWN || def.form, def.lab)) nd.classList.add("wg-lb-off"); if (def.leg) nd.classList.add("wg-lg-" + def.leg); if (def.leg === "l" || def.leg === "r") PORTAL.plot.sides(nd); if (def.grid) nd.classList.add("wg-gr"); if (def.nalign) nd.classList.add("wg-na-" + def.nalign); fxOn(nd, def); return nd; } finally { DF = ""; LAG = false; KNOW = know; }
  }
  // a chart's own name is the reader's words, never the app's: no language is put on it (step FX20: "Discount, month par mois"); a name the
  // app gives itself (`auto`) is read in the reader's language
  var ownName = PORTAL.kpiHost.ownTitle;
  // the stickers a chart wears, under its title (plan step TD4): drawn wherever the chart is, a downloaded file too; the peel and the
  // tray are laid on by the place that holds the chart (PORTAL.farNode.stick), where the core table allows them
  function skLabels(nd, def) {
    var ph = nd.querySelector(":scope > .panel-head > div") || nd.querySelector(":scope > .panel-head"); if (!ph || !PORTAL.stickers) return;
    var row = h("div", { cls: "wg-sks", "aria-label": "Stickers" }); def.sk.forEach(function (k) { row.appendChild(h("span", { cls: "wg-sk", "data-sk": k, text: PORTAL.stickers.name(k, "en") })); });
    ph.appendChild(row);
  }
  function kpi0(def, id) {
    try {
      if (def.form === "text" && (KINDS[def.kind] || def.kind === "chart" || def.kind === "lchart" || def.kind === "block")) return part(def, fits(def));
      // a tile that follows a controller by itself (plan step CT1c): drawn from its description as its controller says now (its month,
      // its lit member, how many: the motion engine's own `wear`); what is kept is not changed
      var fo9 = ctlFollow(), fs9 = fo9 && def.form !== "text" ? fo9.st[def.id] : null;
      if (fs9) { def = PORTAL.dmove.worn(def, fs9, fo9.lists[def.id]); if (!TOPF[def.form]) def.top = 0; }      // (`_top`, a month laid on top: said by `wear` itself, step OF1)
      var why = fits(def); if (why) return DRY ? null : broken(def, why, id); def = timed(def);      // a date by its week, quarter ..., its years beside each other: drawn as any grouping (points C2, C40)
      if (def.form === "text") return X.panel(def.size + " wg-kpi wg-text", def.title || "", "", h("p", { cls: "wg-note", text: def.note }));
      if (def.cmp === "pick" && LIVE.two && LIVE.two[view + "|" + def.id]) def = Object.assign({}, def, { two: LIVE.two[view + "|" + def.id] });      // its two months as chosen in this visit where it is not kept (step FX14)
      var live = view + "|" + def.id, ctl = [], extra = [], title = def.title || auto(def), top = def, path = [];
      if (def.drill && def.dims.length > 1 && DRILLF[def.form]) {      // one dimension at a time: a click goes a level deeper, the line of names leads back up
        path = (LIVE.drill[live] || []).slice(0, def.dims.length - 1).map(function (k, j) { return standKey(top.dims[j], k); });
        var dd = {}; Object.keys(def).forEach(function (k) { dd[k] = def[k]; }); dd.dims = [def.dims[path.length]]; dd._dr = { key: live, dims: def.dims, path: path }; def = dd;
        var crumb = h("span", { cls: "wg-crumb" }), up = function (n, label) { var b = h("button", { type: "button", text: label, title: "Back up to here" }); b.addEventListener("click", function () { LIVE.drill[live] = path.slice(0, n); env.render(); }); return b; };
        if (path.length) { crumb.appendChild(up(0, "All " + DIM[top.dims[0]].many)); path.forEach(function (p, j) { crumb.appendChild(h("i", { text: "›" })); crumb.appendChild(j < path.length - 1 ? up(j + 1, String(standText(top.dims[j], p))) : h("b", { text: String(standText(top.dims[j], p)) })); }); ctl.push(crumb); }
        extra.push("by " + low(DIM[def.dims[0]].label) + (path.length < top.dims.length - 1 ? "; a click goes down to " + low(DIM[top.dims[path.length + 1]].label) : ""));
      }
      var also = path.map(function (p, j) { return top.dims[j]; }), cut9 = null, down = function (rows) { path.forEach(function (p, j) { var fn = keyFn(rows, top.dims[j], eff(top)); rows = rows.filter(function (r) { return String(fn(r)) === String(p); }); }); return rows; };
      var node = draw(def, id, title, function (rows, again) {
        if (again) return down(cut9 === null ? rows : rows.filter(function (r) { return String(r[C[top.slice]]) === cut9; }));      // the same narrowing on rows ranked otherwise (step R-Filter-3)
        if (top.slice && DIM[top.slice]) {                            // a filter on the tile itself: one value of a dimension, chosen in the tile
          var col = C[top.slice], seen = {}, vals = []; rows.forEach(function (r) { var k = r[col]; if (!seen[k]) { seen[k] = 1; vals.push(k); } });
          var curv = LIVE.slice[live], gone9; if (curv != null) curv = standKey(top.slice, curv); gone9 = PORTAL.filters.away(curv) !== null; if (curv != null && !seen[curv] && !gone9) curv = null;      // (a name a saved view keeps and the data no longer has: said, over no line)
          var opts = vals.map(function (k) { return [String(k), String(text(top.slice, k, true))]; }), byN = PORTAL.names.sorter(opts.map(function (x) { return x[1]; }), PORTAL.names.by(DIM[top.slice])); opts.sort(function (a, b) { return top.slice === "month" ? (a[0] < b[0] ? -1 : 1) : byN ? byN(a[1], b[1]) : a[1].localeCompare(b[1]); }); if (gone9) opts.push([String(curv), String(standText(top.slice, curv, true))]);
          ctl.unshift(X.pick([["", "All"]].concat(opts), curv == null ? "" : curv, function (v) { if (v === "") delete LIVE.slice[live]; else LIVE.slice[live] = v; env.render(); }, { cls: "mini wg-slicer", "data-list": "", "aria-label": DIM[top.slice].label + ", for this KPI only" }));
          if (curv != null) { cut9 = String(curv); also.push(top.slice); rows = rows.filter(function (r) { return String(r[col]) === cut9; }); }
        }
        return down(rows);
      }, extra, also);
      if (DRY) { delete WHATS[def.id]; delete SAYS[def.id]; return null; }
      if (WHATS[def.id]) { var wh = node.querySelector(".panel-head"); if (wh && wh.parentNode) wh.parentNode.insertBefore(WHATS[def.id], wh.nextSibling); else node.appendChild(WHATS[def.id]); delete WHATS[def.id]; }
      if (SAYS[def.id]) { node.appendChild(h("div", { cls: "wg-say" }, [X.icon(SPARK), h("ul", {}, SAYS[def.id].map(function (t) { return h("li", { text: t }); }))])); delete SAYS[def.id]; }
      if (def.form === "bridge" && def.cmp === "pick" && !CMPAGE) ctl = ctl.concat(pickCtl(def, id, live, PICKO));
      else if (def.form === "bridge" && def.cmp === "pick" && X.monthPick) { var cq = X.cmp(); ctl.push(X.by("From", X.monthPick(cq.a, function (v) { X.setCompare(v, X.cmp().b); }, id + "-a", "Compare from")), X.by("To", X.monthPick(cq.b, function (v) { X.setCompare(X.cmp().a, v); }, id + "-b", "Compare to"))); }      // the page's two months, chosen in the tile
      if (ctl.length) { var head = node.querySelector(".panel-head"); if (head) head.appendChild(h("div", { cls: "ctl wg-ctl" }, ctl)); }
      return node;
    } catch (e) { return DRY ? null : broken(def, "This KPI could not be drawn.", id); }
  }
  function draw(def, id, title, prep, extra, also) {
    var o; try { return draw0(); } finally { EACHS = o && o.says || ""; }
    function draw0() {
      o = own(def); var m = eff(def), cls = def.size + " wg-kpi wg-" + def.form + (def.look === "3d" && SOLID[def.form] ? " wg-3d" : "") + (def.tall ? " wg-" + def.tall : "");
      if (o.dead.length) return broken(def, "Its filter on " + o.dead.map(low).join(" and ") + " names only values that are not in this data.", id);
      var notes = [], form = def.form; o.rows = o.main = prep(o.rows);
      // what it compares, each period ranked by itself (step R-Filter-3, widgets/apiece.js): `o.rows` are then those rows, `o.main` the ones everything else on the tile keeps
      o.itself = itself(def, also); o.each = function (per, list) { return o.itself ? prep(own(def, "", list, per).rows, true) : o.main; };
      var CP = o.itself ? compares(def) : "", per9 = CP === "each" && timely(def) && !NODIM[form] && form !== "bridge" || CP === "run" ? perOf(def.dims[0]) : 1, all9 = { key: "all", plain: 1 };
      if (CP === "each") o.rows = o.each(per9); else if (CP === "far") { o.mon = monthsIn(o.each(all9)); o.rows = o.each(soFar(o.mon)); } else if (CP === "run") o.over = o.each(all9);
      if (o.itself) o.says = eachSays(def, o, CP, CP === "far" ? soFar(o.mon) : per9);
      var soOf = CP === "run" ? runOf(def, per9, prep) : function () { return null; };
      if (KNOW) KNOW.rows = o.rows; if (SEEN) { SEEN.d = def; SEEN.rows = o.rows; SEEN.cut = ntCut(def); SEEN.up = ntGrow(def); return null; } if (typeof ROWSOF === "object") ROWSOF[def.id] = o.rows;
      function none(t) { return X.panel(cls, title, said(notes), h("p", { cls: "muted", text: t || "Nothing to show under these filters." })); }
      if (o.said.length && o.foot) OWNS = "Only " + o.said.join(" \u00b7 ");
      var top9 = o.steer.concat(LENS || !o.foot ? o.said : []); if (top9.length) notes.push("Only " + top9.join(" · ") + (o.apart ? ", whatever the page's filters say" : "")); if (o.says && LENS) notes.push(o.says.replace(/\.$/, ""));
      if (o.miss) notes.push(o.miss + (o.miss === 1 ? " value of its filter is" : " values of its filter are") + " not in this data");
      if (o.gone) notes.push(PORTAL.filters.goneSaid(o.gone));
      if (!NODIM[form] && m.people && !adds(def) && !def.calc) notes.push("a resource in two groups counts in both");
      if (def.split && (m.people || m.count)) notes.push("the parts of a column can add up to more than its figure");
      if (!NODIM[form] && MEAS[def.m].note) notes.push(MEAS[def.m].note);
      if (def.m === "rate") notes.push("amount divided by hours; lines without hours are left out");
      if (def.per) notes.push(low(MEAS[def.m].label) + " divided by " + low(MEAS[def.per].label) + ", from the totals of each group");
      if (def.op) notes.push(low(MEAS[def.m].label) + " " + OPS[def.op] + " " + low(MEAS[def.mb].label) + ", from the totals of each group");
      extra.forEach(function (t) { notes.push(t); });
      if (!o.rows.length) return none();
      if ((form === "gauge" || form === "bullet") && !(def.target > 0)) return none();
      // (the cockpit, plan step CT1: a what-if controller of the page lays its per cent on every tile whose figure its measure
      // touches, by the tile's own levers and into the tile's one factor: PORTAL.dctl.levers, never a second scenario)
      var cwhat = o.alone || whatWhy(def) ? null : ctlPins().what, chas = !!cwhat && Object.keys(cwhat).length > 0;
      if ((def.what || chas) && !whatWhy(def)) {                    // what if: the sliders' factors on every figure of the tile
        var wkey = view + "|" + def.id, wv = (def.what && LIVE.what[wkey]) || {}, wf = 1, wsaid = [];
        if (def.what) leversOf(def).forEach(function (L) { var x = +wv[L[0]] || 0; if (x) { wf *= 1 + x / 100; wsaid.push(low(L[1]) + " " + (x > 0 ? "+" : "") + x + "%"); } });
        if (def.what && !DRY) WHATS[def.id] = whatBar(def, wkey);
        if (chas) { var cl = PORTAL.dctl.levers(cwhat, leversOf(def), def.m, ctlPage().measures); wf *= cl.f; cl.said.forEach(function (s) { wsaid.push(s); }); }
        if (wsaid.length) { var wd = {}; Object.keys(def).forEach(function (k) { wd[k] = def[k]; }); wd._wf = wf; def = wd; notes.push("what if " + wsaid.join(" and ") + ": the real figures stay beside it"); }
      }
      if (form === "pivot") return pivotForm(def, id, o, title, notes, cls);
      var YB = form === "spark" ? null : yearBack(def, o); if (YB) { o.rows = YB.rows; LAG = true; if (!o.rows.length) return none(); }      // the lens: a year before under its own months
      if (form === "stock") return stockForm(def, id, o, title, notes, cls, YB && YB.was);
      if (form === "figs") return figsForm(def, o);
      if (form === "lines") return linesForm(def, id, o, title, said(notes), cls);
      if (form === "keys") return keysForm(def, id, o, title, said(notes), cls);
      if (form === "flow") return X.panel(cls, title, said(notes), flowForm(def, id, o));
      if (form === "score") return X.panel(cls, title, said(notes), score(def, title, o.rows));
      if (form === "fcast") { var fc = fcast(def, title, o.rows); return fc ? X.panel(cls, title, said(notes.concat(["a month to come counts as the average of the last three months"])), fc) : none(); }
      if (form === "bridge") { PICKO = o; var br = bridge(o.mon ? Object.assign({}, def, { _mon: o.mon }) : def, id, title, def.cmp === "pick" ? pickRows(def, o) : o.rows); if (br && br._cap) return X.panel(cls + " wg-bl", title, said([br._cap].concat(notes)), br); return !br || typeof br === "string" ? none(br || "") : X.panel(cls, title, said(notes.concat([low(CMPS.filter(function (x) { return x[0] === def.cmp; })[0][1]) + "; the six largest changes, the rest together; the scale is cut so that the changes show"])), br); }
      if (NODIM[form]) {
        var one = single(def, o.rows, o.mon); if ((o.alone || def.f.month) && o.foot && !one.sub) one.sub = o.said.join(" · ");
        if (def._wf != null && one.v != null) { var real = one.v; one = { v: real * def._wf, m: one.m, sub: "what if · really " + one.m.fmt(real) + " · " + signed(one.m, real * def._wf - real) }; }
        if (DRY) { ONEV = { m: one.m, v: one.v, sub: one.sub || "" }; return null; } insights(def, o.rows, null);
        if (PORTAL.goal.on(def)) return X.panel(cls + (def.sm ? " wg-small" : ""), title, said(notes), goalTile(def, o, one, title));
        EXPORT[def.id] = { head: ["KPI", "Figure", "What it covers"], rows: [[title, PORTAL.exact.cell(one.v), one.sub || env.rangeText()]] };
        return X.panel(cls, title, said(notes), form === "bullet" ? bullet(def, one) : form === "gauge" ? gauge(def, one) : form === "spark" ? spark(def, one, def.chg && o.itself ? o.each(1) : o.rows, yearBack(def, o)) : figure(def, one));
      }
      var round = form === "pie" || form === "ring" || form === "treemap" || form === "pie2" || form === "sun";
      var log9 = def.sc === "log" && { columns: 1, line: 1, area: 1 }[form] ? notes.push("on a logarithmic scale") : 0; if (def.sc === "fit" && form === "line") notes.push("the scale is fitted to the figures, it does not start at zero");
      var keep1 = form === "pie" || form === "ring" ? 7 : form === "treemap" ? 14 : form === "waterfall" && !timely(def) ? 10 : 0, keep2 = def.split ? (form === "table" ? 6 : form === "heat" || form === "pivot" ? 12 : PORTAL.plot.apart(4, def.sort)) : 0;
      keep1 = PORTAL.plot.apart(keep1, def.sort);
      if (def.top && TOPF[form]) keep1 = def.top;
      var q = cube(o.over || o.rows, def, keep1, keep2);
      if (def._sy && PORTAL.beside.FORMS[form]) { q = PORTAL.beside.years(q, PORTAL.periods.all(def._sy), q.m); var dy = {}; Object.keys(def).forEach(function (k) { dy[k] = def[k]; }); dy.mode = form === "columns" ? "side" : ""; dy._v2 = {}; q.keys2.forEach(function (b) { dy._v2[b] = show(q.m, q.v2[b]); }); def = dy; }
      if (form === "bars" && def.split && !def._sy && q.m.ratio) { q = PORTAL.beside.years(q, [], q.m); var dr = {}; Object.keys(def).forEach(function (k) { dr[k] = def[k]; }); dr._bo = 1; dr.mode = ""; def = dr; }      // an average or a rate is not stacked: a bar for each colour, one under the other
      // a form that cannot show what stands below zero is drawn as one that can, and says so under it (step CP1f; the one rule of the app and a file)
      if (PORTAL.beside.on(def)) {      // two or three measures beside each other: each a colour, with its name (PORTAL.beside; point C1)
        var far = PORTAL.beside.rest(q), kf9 = far && def.dims.length === 1 ? keyFn(o.rows, def.dims[0], q.m) : null, bL = def.xm.map(function (k) {
          var d9 = inner(def, { form: "bars", m: k, per: "", op: "", mb: "", uname: "", unit: "", dims: def.dims, sort: def.sort }), c9 = cube(o.rows, d9, 0, 0), v9 = c9.v1;
          if (far) { v9 = {}; q.keys1.forEach(function (a) { if (a !== "~") v9[a] = c9.v1[a]; }); v9["~"] = cube(o.rows.filter(function (r) { return far(kf9 ? kf9(r) : def.dims.map(function (x) { return r[C[x]]; }).join(SEP)) === "~"; }), inner(def, { form: "figure", m: k, per: "", op: "", mb: "", uname: "", unit: "" }), 0, 0).total; }
          return { m: eff(Object.assign({}, def, d9)), v1: v9 }; });
        if (YB) { yearPut(def, q, YB.was); bL.forEach(function (x) { Object.keys(q.gap).forEach(function (a) { if (x.v1[a] != null) delete q.gap[a]; }); }); }      // the lens: under the chart's own months, a place empty where no measure has a figure
        q = PORTAL.beside.cube(q, bL); var db = {}; Object.keys(def).forEach(function (k) { db[k] = def[k]; }); db.split = "@"; db.mode = form === "columns" ? "side" : ""; def = db;
      }
      var IN = PORTAL.plot.instead(form, q.keys1.some(function (k) { return q.v1[k] < 0; }) || Object.keys(q.cell || {}).some(function (k) { return q.cell[k] < 0; }), { split: q.keys2.length > 0 && !q.ms, full: def.mode === "full" });
      if (log9 && (q.keys1.some(function (k) { return q.v1[k] < 0; }) || Object.keys(q.cell || {}).some(function (k) { return q.cell[k] < 0; }))) notes[log9 - 1] = "a figure stands below zero, so the scale is not logarithmic";      // said as it is drawn (point C43)
      if (IN) { form = DRAWN = IN.form; if (def.mode === "full") { var asIn = {}; Object.keys(def).forEach(function (k) { asIn[k] = def[k]; }); asIn.mode = IN.mode; def = asIn; } }
      if (round) {
        if (IN) { keep1 = 0; q = cube(o.rows, def, 0, 0); }
        else if (!q.keys1.some(function (k) { return q.v1[k] > 0; })) return none("Nothing above zero to show under these filters.");
      }
      if (keep1 && q.count > q.keys1.length) notes.push("the " + keep1 + (def.tl && def.top === keep1 ? " smallest of " : " largest of ") + q.count + ", the rest together");
      if (def.lo && def.dims.length === 1 && !def.split) { var ql = cube(o.main, plain(def.lo[0], def.dims), 0, 0).v1, was = q.keys1.length; q.keys1 = q.keys1.filter(function (k) { return k === "~" || num(ql[k]) >= def.lo[1]; }); if (q.keys1.length < was) notes.push("those under " + MEAS[def.lo[0]].full(def.lo[1]) + " are left out"); }
      if (def.count) q.keys1 = q.keys1.filter(function (k) { return k === "~" || num(q.v1[k]); });      // a list that counts its members lists those it counts: one with nothing under these filters is left out, as the count in its title and its downloaded file leave it (step S19)
      if (!q.keys1.length) return none();
      if (YB && !q.ms) yearPut(def, q, YB.was); else if (!YB) derive(def, q, soOf());
      if (form === "line" || form === "area") blanks(def, q);      // a member with no figure at all is a gap in a line, never a point at 0 (step HF9, point F435)
      if ((def.calc || YB) && !q.keys1.length) return none(PORTAL.figures.none(def.calc, timely(def) && tmBy(def) !== "m"));
      if ((form === "line" || form === "area") && q.keys1.every(function (k) { return q.v1[k] == null && !q.keys2.some(function (b) { return q.cell[k + "|" + b] != null; }); })) return none("No figure to show under these filters.");      // every place a gap: said, never an empty tile (step HF9, point F435)
      if ({ prev: 1, prevp: 1, yoy: 1, yoyp: 1, ma3: 1, ma6: 1, ytd: 1, ytdy: 1 }[def.calc]) notes.push(low(calcWord(def, def.calc)));
      if (def.mode === "full" && def.split) notes.push("each " + (form === "bars" ? "bar" : "column") + " as shares of its own total");
      if (def.calc === "run") notes.push(timely(def) && tmBy(def) !== "m" ? "each one with those before it" : "each month with the months before it");
      if (def._wf != null) { def._wim = {}; q.keys1.forEach(function (k) { if (q.v1[k] != null) def._wim[k] = q.v1[k] * def._wf; }); def._wimT = num(q.total) * def._wf; }
      if (def.hd && (form === "columns" || form === "bars")) { var hk9 = hdFigs(def, q); if (hk9) { var withHk = {}; Object.keys(def).forEach(function (k) { withHk[k] = def[k]; }); withHk._hk = hk9; def = withHk; notes.push(hk9.kind === "plan" ? "a plan, not data: the marks poured from one to another, the total kept" : "a what-if, not data: the marks dragged by hand"); } }      // plan steps CT4, TD3
      if (def.hd && document.documentElement.hasAttribute("data-file")) notes.push("a drag on its marks works in the app; this file keeps the data\u2019s own figures");
      if (def.count) title += " (" + q.keys1.filter(function (k) { return k !== "~" && num(q.v1[k]); }).length + ")";      // how many members it has, in its title (plan step OL-5)
      var BDON = !!(def.bd && PORTAL.board && !bdShape(def)); if (BDON) notes.push(document.documentElement.hasAttribute("data-file") ? "a board to decide at, as it starts: its moves are kept in the app, in the browser where they were made" : "a board to decide at: each column a rule on the figure");      // plan step TD6
      var cap = said(notes); if (DRY) return null; insights(def, o.rows, q);
      var q2 = TWO[form] ? cube(o.rows, { form: form, m: def.m2, per: "", dims: def.dims, split: "", sort: def.sort }, 0, 0) : null;
      if (form === "combo" && q2) blanks(def, q2);      // its line the same (F435)
      // what its download holds: every member, not only the part showing
      var head = def.dims.map(function (k) { return DIM[k].label; }).concat(q.keys2.map(function (b) { return text(def.split, b, true); }), q.ms ? [] : [q.keys2.length ? "Total" : q.m.label], q2 ? [q2.m.label] : []);
      function cellOf(v) { return PORTAL.exact.cell(v); }
      var xdef = def;      // (the rows of its download are worked out when asked for, plan step OL-5)
      EXPORT[def.id] = later({ head: head,
        // the workbook draws the same figures as a chart of a spreadsheet's own (one grouping: its first column names what is drawn)
        chart: def.dims.length === 1 && XLS[form] ? { kind: XLS[form], series: q.keys2.length ? q.keys2.map(function (_, i) { return i + 1; }) : [1], stacked: q.keys2.length > 0 && def.mode !== "side" && XLS[form] !== "line", full: q.keys2.length > 0 && def.mode === "full" } : null }, function () { var def = xdef; return q.keys1.map(function (k) {
        return (k === "~" ? def.dims.map(function (_, j) { return j ? "" : "All others"; }) : parts(def, k).map(function (p, j) { return String(text(def.dims[j], p, true)); }))
          .concat(q.keys2.map(function (b) { return cellOf(q.cell[k + "|" + b]); }), q.ms ? [] : [cellOf(q.v1[k])], q2 ? [cellOf(q2.v1[k])] : []);
      }); });
      if (BDON) return X.panel(cls + " wg-bdtile", title, cap, boardForm(def, id, q));      // drawn as a board to decide at (plan step TD6)
      if (form === "table" && (def.xm || def.chg)) {                  // a table's further columns (plan step OL-5): the other measures, the change between two months
        var td = {}; Object.keys(def).forEach(function (k) { td[k] = def[k]; });
        if (def.xm) td._xm = def.xm.filter(function (k) { return k !== def.m && MEAS[k]; }).map(function (k) { var y = cube(o.main, inner(def, { form: "bars", m: k, per: "", op: "", mb: "", uname: "", unit: "", dims: def.dims, sort: def.sort }), 0, 0); return { m: MEAS[k], k: k, v1: y.v1, tot: y.total }; });
        if (def.chg) { var c8 = env.cur(), tw = months2(CMPAGE && !o.alone && !def.slice && c8.all ? c8.all : o.itself ? o.each(1) : o.rows, CMPAGE ? "pick" : ""); if (typeof tw !== "string") { var d8 = inner(def, { form: "bars", dims: def.dims }); var qa = cube(tw.ra, d8, 0, 0), qb = cube(tw.rb, d8, 0, 0); if (o.itself && q.keys1.indexOf("~") < 0) { o.new9 = qa.keys1.concat(qb.keys1).filter(function (k, i, l) { return k !== "~" && q.keys1.indexOf(k) < 0 && l.indexOf(k) === i; }).map(function (k) { return [String(text1(def, k, true)), k]; }).sort(function (x, y) { return x[0] < y[0] ? -1 : 1; }).map(function (x) { return x[1]; }); if (o.new9.length) { q = Object.assign({}, q, { keys1: q.keys1.concat(o.new9), v1: Object.assign({}, q.v1) }); o.new9.forEach(function (k) { q.v1[k] = null; }); } }      /* a member only one of the two months ranks has its row, so the rows add up to the change of all */
          td._chg = { a: qa.v1, b: qb.v1, ta: qa.total, tb: qb.total, nameA: tw.nameA, nameB: tw.nameB }; } }
        def = td;
      }
      if (form === "table" && PORTAL.tablook.counts(def)) {            // which rows hold a figure at all, asked only where a rule colours them or the Total row averages or counts them (step GF1b)
        var th = {}, fk = def.dims.map(function (k) { return keyFn(o.rows, k, q.m); }), f2 = def.split ? keyFn(o.rows, def.split, q.m) : null, rk = function (r) { return fk.map(function (f) { return f(r); }).join(SEP); }; Object.keys(def).forEach(function (k) { th[k] = def[k]; });
        var of9 = def.op ? null : pvFig(MEAS[def.m]), rest9 = q.keys2.indexOf("~") >= 0, in9 = {}; q.keys2.forEach(function (b) { in9[b] = 1; });      // divided by another: without its own figure it has none; a column of the rest together holds what theirs hold
        th._had = { m: PORTAL.tablook.had(o.rows, rk, of9), c: f2 && PORTAL.tablook.had(o.rows, function (r) { var b = f2(r); return rk(r) + "|" + (rest9 && !in9[b] ? "~" : b); }, of9), x: (def._xm || []).map(function (x) { return PORTAL.tablook.had(o.rows, rk, pvFig(x.m)); }) }; if (o.new9 && th._had.m) { th._had.m = Object.assign({}, th._had.m); o.new9.forEach(function (k) { th._had.m[k] = 1; }); } def = th;
      }
      if (form === "table") return table(def, id, q, title, cap, cls);
      if (form === "mix") {
        var layers = [{ as: def.as0, axis: "l", q: q, c: PORTAL.partCol.of(def, m.label) || PAL[0] }].concat(def.more.map(function (L, i) { return { as: L.as, axis: L.axis, c: PORTAL.partCol.of(def, (MEAS[L.m] || {}).label) || PAL[(i + 1) % PAL.length], q: cube(o.rows, inner(def, { form: "columns", m: L.m, per: "", op: "", mb: "", uname: "", unit: "", dims: def.dims, sort: def.sort }), 0, 0) }; }));
        if (!layers.some(function (L) { return L.axis === "l"; })) layers[0].axis = "l";
        layers.forEach(function (L, i) { if (L.as !== "columns" && !YB) blanks(def, L.q); });      // a layer drawn as a line or an area leaves a member with no figure empty (F435)
        layers.forEach(function (L) { var c = (def.colors || {})[L.q.m.label]; if (c) L.c = c; });
        EXPORT[def.id] = { head: def.dims.map(function (k) { return DIM[k].label; }).concat(layers.map(function (L) { return L.q.m.label; })), rows: q.keys1.map(function (k) { return parts(def, k).map(function (p, j) { return String(text(def.dims[j], p, true)); }).concat(layers.map(function (L) { return cellOf(L.q.v1[k]); })); }), chart: def.dims.length === 1 ? { kind: "col", series: layers.map(function (_, i) { return i + 1; }) } : null };
        return X.panel(cls, title, cap, mix(def, id, layers));
      }
      if (def.multi && MULTIF[form]) {                              // the same chart once per member of a dimension, all on one scale
        var qm = cube(YB ? YB.was : o.rows, inner(def, { form: "bars", dims: [def.multi] }), 0, 0), mem = qm.keys1.filter(function (k) { return k !== "~"; }).slice(0, NMULTI), kf = keyFn(o.rows, def.multi, m), top1 = 0;
        var subs = mem.map(function (k) { var rs = (o.over || o.rows).filter(function (r) { return String(kf(r)) === String(k); }), sq = cube(rs, def, 0, 0); if (YB) yearPut(def, sq, YB.was.filter(function (r) { return String(kf(r)) === String(k); })); else derive(def, sq, soOf(function (r) { return String(kf(r)) === String(k); }, k)); if (form === "line" || form === "area") blanks(def, sq); sq.keys1.forEach(function (a) { top1 = Math.max(top1, num(sq.v1[a])); }); return { k: k, q: sq }; });
        var grid = h("div", { cls: "wg-multi" }, subs.map(function (sb) {
          var sd = {}; Object.keys(def).forEach(function (x) { sd[x] = def[x]; }); sd._hi = top1; sd.tall = "low"; sd._dr = { key: "", dims: [def.multi, def.dims[0]], path: [sb.k] };
          return h("div", { cls: "wg-mini" }, [h("b", { text: String(text(def.multi, sb.k)), title: String(text(def.multi, sb.k, true)) }), sb.q.keys1.some(function (a) { return sb.q.v1[a] != null || (sb.q.keys2 || []).some(function (b) { return sb.q.cell[a + "|" + b] != null; }); }) ? columns(sd, id + "-" + sb.k, sb.q, form) : h("p", { cls: "muted", text: "Nothing here." })]);
        }));
        return X.panel(cls, title, said(notes.concat(["one chart per " + low(DIM[def.multi].label) + ", the " + mem.length + " largest" + (qm.count > mem.length ? " of " + qm.count : "") + ", all on one scale"])), grid);
      }
      // the colours put away by a press on the legend (C4): everything before this line (its download, its sentences) knows them all
      var hd9 = hidOf(def); if (q.keys2.length && PORTAL.beside.FORMS[form]) { var sp9 = def.split, q0 = q, less9 = function (off) { return PORTAL.beside.cut(q0, off, q0.ms || (adds(def) && !q0.m.people) ? null : function (on) { var kf = keyFn(o.rows, sp9, q0.m), in9 = {}, all9 = {}; on.forEach(function (k) { in9[k] = 1; }); q0.keys2.forEach(function (k) { all9[k] = 1; });
        return cube(o.rows.filter(function (r) { var k = kf(r); return in9[all9[k] ? k : "~"]; }), inner(def, { form: "bars", dims: def.dims, sort: def.sort }), 0, 0); }); }; q = less9(hd9);
        var ln9 = form === "columns" && !def.mode && !q.ms ? PORTAL.axes.lineOf(def, q.keys2, text) : null; if (ln9 != null) q.lv = less9(Object.assign({}, hd9, PORTAL.axes.one(ln9))).v1;      // one member as a line: the total over a stack is of its columns alone (step R-Drawn-3)
      } q.hid = hd9;
      var cum = null;
      if (form === "pareto") { var runv = 0, cv = {}; q.keys1.forEach(function (k) { runv = XA(runv, num(q.v1[k])); cv[k] = q.total ? runv / q.total * 100 : null; }); cum = { m: CUM, v1: cv }; }
      var body = form === "funnel" ? funnel(def, id, q) : form === "pareto" ? columns(def, id, q, "columns", cum) : form === "bars" ? bars(def, id, q) : form === "pie" || form === "ring" ? pie(def, id, q, form === "ring") : form === "pie2" ? pieTwoForm(def, id, q) : form === "fmap" ? fillForm(def, id, q, o.rows) : form === "treemap" ? treemap(def, id, q) : form === "heat" ? heat(def, id, q) : form === "map" ? world(def, id, q)
        : form === "waterfall" ? waterfall(def, id, q) : form === "scatter" ? scatter(def, id, q, q2) : form === "bubble" ? scatter(def, id, q, q2, cube(o.rows, { form: "bars", m: def.mz, per: "", dims: def.dims, split: "", sort: def.sort }, 0, 0)) : form === "slicer" ? slicer(def, id, q, false) : form === "timeline" ? slicer(def, id, q, true) : form === "radar" ? radar(def, id, q) : form === "hist" ? hist(def, id, q) : form === "whisker" ? boxes(def, id, q) : form === "sun" ? sun(def, id, q) : form === "combo" ? columns(def, id, q, "columns", q2) : columns(def, id, q, form);
      return X.panel(cls, title, cap, IN ? h("div", { cls: "wg-body" }, [body, h("p", { cls: "wg-hint", text: IN.say })]) : body);
    }
  }

  // ---- the page's list of KPIs: the standard ones (by id) and the reader's own (descriptions), in the reader's order.
  // A reader may keep several arrangements of a page, each under a name ("views"), and switch between them; "Standard" is
  // always there and is the code's own list. A saved view keeps what the page shows under one name (the owner chose it from
  // the mock: "views and bookmarks are one thing"): the tiles, the filters and which filters show, and the tab.
  // A star marks the view the page opens with; the home's tile says Saved filters where that view keeps some (PORTAL.saved), its
  // figures stay the whole file's (decision 5778). Kept in the browser:
  // { v: 3, star: id, views: [{ id, name, items, seen, shown, st, f, tab, vs }] } (`vs`: where its tiles stood, standing.js): `st` says the view was saved by name, so it
  // also sets filters and tab; a view made by a change on a tile ("My view") keeps the tiles and the filters that show.
  var WAIT = [], state = { editing: false, snap: "", said: "", name: "" }, STD = [], STDBY = {}, SEED = [], SEEDBY = {}, SEEDAS = {}, ORD = [], SEEDNM = {}, SEEDJ = {}, SEEDSG = {}, CONV = false, ASD = {}, layout = null, can = env.can !== false && !!(PORTAL.saved && PORTAL.saved.can) && !document.documentElement.hasAttribute("data-file") && !document.documentElement.hasAttribute("data-viewer");
  // a viewer arranges nothing, and still keeps views of their own: the filters, which of them show and the tab
  var canV = can || (env.can !== false && !!(PORTAL.saved && PORTAL.saved.can) && !document.documentElement.hasAttribute("data-file"));
  // Arranging is for a reader of the web address or the installed app (the owner: "all the capabilities to play around with the
  // dashboard should be only possible for users logged in via web login or with the app, not for the already downloaded HTML"):
  // a downloaded file (one page or chosen pages: data-file) shows the KPIs it was saved with, and nothing to change them.
  var views = [], cur = -1, star = "", NVIEW = PORTAL.sviews.N, EXPORT = {}, tabOrd = null, stepSt = null, wearK = "", mvSt = null;      // `mvSt`: what the arrangement keeps beside its tiles for plan step OL-3 ({ joins: its connectors }, cleaned by PORTAL.dmove.more; kept with the view as `mv`)
  function MV(raw, hand) { return PORTAL.dmove && PORTAL.dmove.more ? PORTAL.dmove.more(raw, layout || [], hand ? { hand: 1 } : null) : null; }      // `wearK`: the design theme the dashboard wears, "" the house theme (plan step U8), kept with the view as `th`; `tabOrd`: the order of the named tabs, an empty one included (plan step U1), kept with the view as `tabs`
  LIVE.shown = LIVE.shown || {}; LIVE.opened = LIVE.opened || {};
  // Tabs inside a page (the owner chose "tabs inside a page"): a KPI of the arrangement may say which tab it stands in (`tab`),
  // and the page then shows one tab at a time, chosen in a row of names over the KPIs. The tabs are the names its KPIs carry, in
  // the order they first come; KPIs without one stand in "Main". A tab without a KPI does not exist. Which tab shows is not kept.
  // Since plan step U1 the rules are values (PORTAL.tabs, lib/widgets/tabs.js): a view also keeps the order of its named tabs, an
  // empty one included (`tabs`; a view kept before has none and reads as it always did), and adding, renaming, removing and
  // reordering a tab are one rule each, asked by this row, by the editing screen's strip and by Undo (`tabDo`).
  var TABS = PORTAL.tabs;
  function tabName(t) { return TABS.name(t); }
  function tabsOf() { return TABS.list(layout || [], tabOrd).map(function (x) { return x.tab; }); }
  function tabNow(tabs) { return TABS.show(tabs, LIVE.tab[view]); }
  function tabDo(op, a, b, msg) {
    /*app<*/
    var before = { items: layout, tabs: tabOrd }, after = op === "add" ? TABS.add(before, a) : op === "rename" ? TABS.rename(before, a, b) : op === "remove" ? TABS.remove(before, a) : op === "order" ? TABS.order(before, a) : before;
    if (!TABS.step(before, after)) return false;
    var shown = tabsOf().length ? tabNow(tabsOf()) : "";
    if (op === "add") LIVE.tab[view] = TABS.name(a); else if (op === "rename" && shown === a) LIVE.tab[view] = TABS.name(b); else if (op === "remove" && shown === a) delete LIVE.tab[view];
    apply(function () { layout = after.items; tabOrd = after.tabs || null; }, msg);
    return true;
    /*>app*/
  }
  // Steps on a dashboard (plan step U6; the owner's observation 94: "a user can build a dashboard like a storyline"): the strip is kept
  // with the view as `steps`, each tile says the steps it shows in (`shows`); what an operation gives is the rule of values PORTAL.dsteps
  // (lib/widgets/dsteps.js), what a step chosen lights, dims or hides the canvas's one rule it asks. The step chosen is the visit's, never kept.
  var DS = PORTAL.dsteps;
  LIVE.step = LIVE.step || {};
  function stepArr() { return { items: layout || [], tabs: tabOrd, steps: stepSt }; }
  function stepDo(fn, msg) {
    /*app<*/
    var before = stepArr(), after = fn(before);
    if (!after || after === before) return false;
    apply(function () { layout = after.items; stepSt = after.steps || null; if (!stepSt || DS.chips(after, null).map(function (c) { return c.id; }).indexOf(LIVE.step[view]) < 0) stepDrop(); }, msg);
    return true;
    /*>app*/
  }
  // the step chosen (the visit's): one the strip still has, else none
  function stepNow() { var S = stepper(), id = S ? S.at() : LIVE.step[view]; return stepSt && id && DS.chips(stepArr(), null).some(function (c) { return c.id === id; }) ? id : null; }
  function stepDrop() { delete LIVE.step[view]; if (VWGO) VWGO.drop(); if (ST) ST.set(null); }      // the step chosen let go, with nothing laid (the page is drawn next)
  var STRIP = null;                                                   // the strip as drawn now, over the tiles
  function stepInk(c) {                                               // a step's own colour as the page draws it (step N16); none: the app colour
    if (!c) return ""; if (/^#[0-9A-Fa-f]{6}$/.test(c)) return c;
    try { var CV = PORTAL.canvas; return CV.ink(c, CV.palette()) || ""; } catch (e) { return ""; }
  }
  // the design theme a dashboard wears (plan step U8; the owner's observation 91): what its tiles are drawn with is the rule of values
  // PORTAL.dlook (lib/widgets/dlook.js), asked by PORTAL.smallChart.wear (the home asks it alike) with the theme as slides wear it (PORTAL.shell.slides.wear: its Colours and its Look); a
  // theme removed since, or one a downloaded file does not carry, is the house theme again. Choosing one is one step of the page's Undo.
  var DL = PORTAL.dlook;
  function wornNow() { return PORTAL.smallChart.wear(wearK); }
  function wearPaint(node) { PORTAL.smallChart.dress(node, wearK); }
  function wearDo(k) {
    /*app<*/
    k = DL.clean(k); if (!DL.step(wearK, k)) return false;
    apply(function () { wearK = k; }, k ? "The dashboard wears this theme: its charts, figures, titles and fonts." : "The dashboard wears the house theme again.");
    return true;
    /*>app*/
  }
  // ---- ONE drawer and ONE player for a slide's steps and a dashboard's (plan step AF-B2, the audit's finding F1; the owner's
  // observations 249 and 274: "the codebase, the way the solution is rendered on the screen, and the controls should be unified").
  // Nothing of the steps is drawn or played here any more: the strip is drawn by the canvas's own drawer (`stripTile`), what a step
  // does to each tile is laid by `stepShow` and the steps are walked and played by `stepper`, the same that walks a slide's, asked
  // to find tiles (`STILE`) in the page's board. This part only says where the board is, what every laying is asked with (the
  // editing screen, what the page's clicks hid and lit, Admin Control's spotlight switch) and does the page's own work once a step is
  // laid: the tab that shows (PORTAL.dsteps.show, decision 1313), the grid's own marks, the mover, the connectors, the caption.
  // The step chosen is the visit's (`LIVE.step`), never kept; the stepper is kept across the page's drawings
  var ST = null, BOARD = null, STDRAW = 0, SPWAIT = 0, PLAYED = "", STILE = { sel: ".wg-grid > [data-wg]", attr: "data-wg", grid: ".wg-grid" };
  function stepper() {
    var CV = PORTAL.canvas; if (ST || !CV || !CV.stepper) return ST;
    ST = CV.stepper({ root: function () { return BOARD; }, tile: STILE, opts: stepOpts, change: stepLaid, things: clkThings, go: clkGo });
    if (LIVE.step[view]) ST.set(LIVE.step[view]);
    return ST;
  }
  function stepOpts() { if (ST && (ST.at() || ST.playing())) lateAll(); return { editor: editOn(), spot: coreOk("spot") }; }      // (a step laid reads every tile: those left for later are drawn first, step SP1)      // what clicks did is the player's own, as on a slide (step AF-G)
  // a step was laid (the stepper's word): the page's own work round it
  function stepLaid(at, run, shown) {
    if (at) LIVE.step[view] = at; else delete LIVE.step[view];
    var moved = false;
    if (at && !STDRAW) {                                              // the tab its tiles stand on shows: the page is drawn again there, and the step laid on it
      var ts = tabsOf(), now = ts.length ? tabNow(ts) : "", r = DS.show(stepArr(), at, now);
      if (ts.length && r.tab !== now) { LIVE.tab[view] = r.tab; moved = true; stepLays(); }
    }
    if (stepViewGo(at)) return;                                       // a step that changes the view: the page drawn again under it, on that tab, and the step laid there
    if (moved) { env.render(); return; }
    if (GRID) {
      var on = STRIP ? STRIP.querySelector(".cv-chip.on") : null, ink = on ? on.style.getPropertyValue("--wg-sc") : "";
      GRID.classList.toggle("wg-hasst", !!stepSt); GRID.classList.toggle("wg-stepping", !!at); GRID.classList.toggle("wg-stedit", editOn());
      if (ink) GRID.style.setProperty("--wg-sc", ink); else GRID.style.removeProperty("--wg-sc");      // the ring round a lit tile, in the step's own colour (step N16)
      if (stepSt) GRID.classList.toggle("wg-spot", !!(shown && shown.spot));
      if (TP) TP.relay();                                             // a dashboard played tile by tile (plan step OL-3d): its tile's turn laid again on the page drawn anew
      clickMark();                                                    // on the editing screen, what the chosen tile's click acts on (plan step OL-3b)
      movePaint();                                                    // what follows a driver and the recipes, laid over the step (plan step OL-3)
      joinPaint();                                                    // the connectors, where the tiles stand now
    }
    playMark(); capPaint();
    if (run && !STDRAW) dashTell();
  }
  // ---- steps that change the view (plan step Y6; the owner's observation 95, idea D: "a saved view or month per step, the charts
  // animating"): a step that keeps a view (`vw`, the canvas's `stepView`) puts its filters on the page as it is taken: the filters of
  // the saved view it names (only its filters: its tiles and steps stay as the page has them), else the filters it keeps for this page.
  // The page is drawn again through its own filter rule (`svb().set`), and every chart's marks are carried from the size they had to
  // the size they have now (the canvas's `markMorph`). A step that keeps no view leaves the filters as they stand, so a walk builds
  // its story; once the steps are let go the filters stand as they did before the first step that changed them. Nothing is kept.
  // (the walk itself is the canvas's one, `viewWalk`, as a slide's; what a view is and how it is put on are the page's own)
  var VWGO = null;
  // that a step put the page's filters or its tab (B34, decision 10170): counted, so what a dashboard leaves behind (`leaveAs` in kpihost.js, through `way.laid`) is told apart from what the reader set. `on`: false once the steps are let go. `show`: the show turned to another page of the dashboard, which is looked at alike
  function stepLays(show) { var L = LIVE.laid = LIVE.laid || {}; L[view] = { n: (L[view] ? L[view].n : 0) + 1, on: !!show || !!LIVE.step[view] }; }
  function stepViewOf(at) {
    var st = at && stepSt ? stepSt.steps.filter(function (x) { return x.id === at; })[0] : null, vw = st && st.vw; if (!vw) return undefined;
    var v = vw.v ? views.filter(function (x) { return x.id === vw.v; })[0] : null;
    return v ? fOf(v.f) : vw.f && vw.f[view] ? fOf(vw.f[view]) : undefined;
  }
  function stepViewGo(at) {
    var sb = svb(), CV = PORTAL.canvas; if (!sb || !sb.set || !CV || !CV.viewWalk) return false;
    if (!VWGO) VWGO = CV.viewWalk({ of: stepViewOf, now: fNow, root: function () { return GRID; }, put: function (f) { var b = svb(); if (b && b.set) { stepLays(); b.set(f); } },
      same: function (a, b) { var SA = PORTAL.saved; return !!(SA && SA.same && SA.same(a || {}, b || {})); } });
    return VWGO.go(at, ST ? ST.way() : null, !!ST && ST.landing());
  }
  // A lens you drag and a dashboard you dive into (group FR-O: plan rows F22 with FX2, and F24): this page lends its charts as they stand
  // (a tile of its own under the page's filters, a chart of another page as that page stands), PORTAL.glass and PORTAL.dive ask it
  function seeLend() {
    return { where: "dashboards",
      things: function () {
        lateAll(); var tabs = tabsOf(), tn = tabs.length ? tabNow(tabs) : null, out = []; if (!GRID) return out;
        (layout || []).forEach(function (it) {
          if (it.hide || (tabs.length && (it.tab || "") !== tn)) return; var far = it.type === "far", std = !far && it.type !== "kpi" && STDBY[it.id] ? it.id : "", d = far ? it.kpi : it.type === "kpi" && !it.kind ? HOLD[it.id] || it : null; if ((!d && !std) || (d && d.form === "text") || (far && !it.from)) return;
          var n = GRID.querySelector('[data-wg="' + it.id + '"]'), ht = n ? n.querySelector(".panel-head h3, .panel-head h4") : null; if (!n || n.classList.contains("wg-bad")) return;
          out.push({ id: it.id, node: n, from: far ? String(it.from) : view, kpi: d, std: std, name: (ht && ht.textContent) || (d && d.title) || "" });      // a standard tile by its id: the engine says what it shows (`about`), one drawn by its page alone has no such words
        });
        return out;
      },
      view: function (from) { var f = from === view ? fNow() : null; return f ? JSON.parse(JSON.stringify(f)) : { months: [], F: {} }; },
      eng: function (from) { return PORTAL.farWake ? PORTAL.farWake(from) : null; } };
  }
  function diveOpen(btn) {
    /*app<*/
    if (!PORTAL.dive || typeof barPop !== "function") return;
    barPop(btn, "wg-dive-pop", "Dive in", [h("b", { cls: "wg-dvh", text: "Dive in" }), PORTAL.dive.menu(seeLend(), { done: bpShut, back: btn })]);
    /*>app*/
  }
  // the page drawn: its board handed to the stepper, the step chosen laid on its tiles as they stand (no drawing again)
  function stepLay(board) {
    if (board) BOARD = board; if (!GRID) return;
    if (editOn()) { if (ST) ST.undo(); } else if (!GRID._clkW) { GRID._clkW = 1; GRID.addEventListener("click", clkPress); }
    var S = stepper(); STDRAW++; try { if (S) S.paint(); else stepLaid(null, false, null); } finally { STDRAW--; }
    // a spotlight step's light sits on the tiles as they stand: a board drawn but not on the page yet has no boxes, so it is laid once it is there
    if (S && stepSt && stepSt.out === "spot" && S.at() && !GRID.isConnected && !SPWAIT) SPWAIT = setTimeout(function () { SPWAIT = 0; if (GRID && GRID.isConnected && ST && ST.at()) { STDRAW++; try { ST.paint({ now: true }); } finally { STDRAW--; } } }, 60);
    setTimeout(scRide, 0);                                            // once the board is on the page
  }
  // a scrolling story (plan rows F10 and ST6; the owner's observation 163, "a dashboard as a page whose blocks play on scroll"): read, a
  // dashboard whose strip says Told by scrolling (`sc`) has its steps chosen by the scroll through the one player; a board that fits the
  // screen keeps its place over a track while the reader scrolls on, a taller one is its own scroll (PORTAL.scrolly.ride, one rule with a
  // slide's). Never on the editing screen or presented. Its switch off in Admin Control keeps a strip that rides riding (observation 333)
  var SCR = null;
  function scRide() {
    var SY = PORTAL.scrolly, on = !!(SY && BOARD && BOARD.isConnected && stepSt && stepSt.sc && !editOn());
    if (!on) { if (SCR) { SCR.stop(); SCR = null; } return; }
    if (SCR && SCR.host === BOARD) { SCR.lay(); return; }
    if (SCR) SCR.stop();
    SCR = SY.ride({ host: BOARD, steps: function () { return STRIP ? (STRIP.getAttribute("data-steps") || "").split(" ").filter(Boolean) : []; }, go: function (sid) { var S = stepper(); if (S && S.at() !== sid) { S.go(sid); dashTell(); } } });
  }
  // a step chosen (null: none), walked to, played: all the one player's
  function stepGo(id) { var S = stepper(); if (!S) return null; S.go(stepSt && id ? id : null); dashTell(); return stepNow(); }
  function stepWalk(by) { var S = stepSt ? stepper() : null; if (!S || !S.walk(by)) return false; dashTell(); return true; }
  // Play the flow on a dashboard (plan step ST4): read or presented, a strip that says Play by itself walks its steps from none, each
  // for its own seconds (else the strip's) or as long as its tiles take to come in, then shows everything again; the strip's Play
  // button plays or stops it; a step chosen by hand stops it. Never on the editing screen. The player is the canvas's own
  function flowPlay(delay) { var S = stepSt && !editOn() ? stepper() : null; if (S) S.play(delay); }
  function flowStop() { if (ST) ST.stop(); tileStop(); }
  // ---- Play this dashboard (plan step OL-3d; the owner's observation 288, use 1: "a dashboard that presents itself tile by tile,
  // always current"). One player: the canvas's, above. What is new: a Play among the page's tools (`lineRow`) on every dashboard that is
  // read, also where the strip does not say "Plays by itself"; with each step a caption under the strip says the lit tiles in words
  // (the idea engine's sentence of a tile, then the first of its plain-words lines); and a dashboard with no strip is walked tile
  // by tile, the tiles of the tab that shows in reading order, each a step for the visit (since plan step AF-F the canvas's one
  // thing-by-thing player, `PORTAL.canvas.thingPlay`, the same a slide plays its things by: `TP`, never kept), under the spotlight
  // where the spotlight step is switched on, else lit among the dimmed. A press on Stop, a step chosen by hand, Escape or the
  // editing screen stops it. Reduced motion: the steps change, nothing glides and nothing plays again
  var TP = null, CAPN = null, TSECS = 4;
  function tplay() { var CV = PORTAL.canvas; if (!TP && CV && CV.thingPlay) TP = CV.thingPlay({ ids: playTiles, lay: tileLay, secs: TSECS, can: function () { return !!GRID && GRID.isConnected && !editOn(); }, change: function () { capPaint(); playMark(); } }); return TP; }
  function calmNow() { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function playTiles() {
    if (!GRID || !layout || !GRID.isConnected) return []; var B = moveBoxes();
    return PORTAL.canvas.readOrder(Object.keys(B).filter(function (id) { var x = at(id), it = x >= 0 ? layout[x] : null; return !!it && !it.hide && !it.zn && !(it.ob && it.ob.k === "ctl"); }).map(function (id) { return { id: id, x: B[id].x, y: B[id].y }; }), 12);      // the canvas's one reading order (two tops nearer than 12 pixels on one line)
  }
  function playCan() { return !editOn() && !!layout && !!GRID && coreOk("steps") && (stepSt ? DS.chips(stepArr(), null).length > 0 : playTiles().length > 1); }
  function playing() { return !!(ST && ST.playing()) || !!(TP && TP.on()); }
  function playGo() { lateAll(); if (!playCan()) return false; if (stepSt) flowPlay(0); else tileStart(); playMark(); capPaint(); return true; }
  function playStop() { flowStop(); tileStop(); capPaint(); }
  function playKey(e) { if (e.key === "Escape" && playing()) playStop(); }
  function playMark() {
    var b = root.querySelector("#wg-play"), on = playing(); if (b) { b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); b.title = on ? "Stop" : "Play this dashboard"; b.setAttribute("aria-label", b.title); }
    var hs = root && root.host, told = hs && hs._cvPlayTold; if (typeof told === "function") { try { told(); } catch (e) {} }      // presented, the show's Play follows (plan step LB-D)
    if (on && !playKey.on) { playKey.on = 1; document.addEventListener("keydown", playKey); } else if (!on && playKey.on) { playKey.on = 0; document.removeEventListener("keydown", playKey); }
  }
  function tileStart() { var T = tplay(); if (T) T.start(); }
  function tileStop() { if (TP && TP.on()) TP.stop(); }
  // the tile whose turn it is, laid on the page as it stands (`fresh`: its turn begins: it is brought into view and plays from its start)
  function tileLay(id, fresh) {
    lateAll(); if (!GRID) return; id = id || ""; var SB = PORTAL.spotbox, spot = !!id && coreOk("spot") && !!SB && !!SB.dark && GRID.isConnected, lit = null;
    GRID.classList.toggle("wg-stepping", !!id);
    Array.prototype.forEach.call(GRID.querySelectorAll(":scope > [data-wg]"), function (n) {
      var me = n.getAttribute("data-wg") === id, w = !id ? "" : me ? "lit" : spot ? "" : "dim"; if (w) n.setAttribute("data-st", w); else n.removeAttribute("data-st"); if (me) lit = n;
    });
    if (spot && lit) { var sr = PORTAL.spotlight ? PORTAL.spotlight.round([moveBoxes()[id]], null, 8) : null; GRID.classList.toggle("wg-spot", !!sr); SB.dark(GRID, sr, { now: calmNow(), dim: 1 }); }
    else if (GRID._spotDark && SB && SB.dark) { SB.dark(GRID, null); GRID.classList.remove("wg-spot"); }
    if (fresh && lit) { try { lit.scrollIntoView({ block: "center", behavior: calmNow() ? "auto" : "smooth" }); } catch (e) {} if (MOVER && MOVER.again && !calmNow()) MOVER.again([id]); }
  }
  // a tile in words, for the caption of Play: its name, its In words sentence (the idea engine's own rule,
  // asked with the page's own names), the first of the plain-words lines under it. A tile of words: its first
  // paragraph; a picture: what its alternative text says
  function tileSay(id) {
    lateAll();                                                      // a tile drawn late is drawn before it is read (plan step PF5)
    var x = at(id), it = x >= 0 ? layout[x] : null, out = { id: id, name: "", words: "", say: "" }; if (!it) return out;
    var n = GRID ? GRID.querySelector(':scope > [data-wg="' + id + '"]') : null, hd = n ? n.querySelector(".panel-head h4") : null, I = PORTAL.ideas;
    out.name = String((hd && hd.textContent) || it.title || "").replace(/\s+/g, " ").trim();
    if (it.ob) { var p0 = Array.isArray(it.ob.paras) ? it.ob.paras.filter(function (p) { return p && (p.t || (p.runs || []).length); })[0] : null; out.words = p0 ? String(p0.t != null ? p0.t : (p0.runs || []).map(function (r) { return r.t || ""; }).join("")) : String(it.ob.alt || ""); }
    else if (it.type === "kpi" && !it.kind && it.form !== "text" && coreOk("words") && I && I.tileSentence) {
      try {
        var d = clean(copy(it)), lang = PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.now ? PORTAL.shell.lang.now() : "en";
        out.words = I.tileSentence(d, { forms: FORMS.map(function (f) { return [f[0], f[1]]; }), measures: Object.keys(MEAS).map(function (k) { return [k, MEAS[k].label]; }), dims: DIMS.map(function (q) { return [q.key, q.label]; }) }, { lang: lang }).text || "";
      } catch (e) { out.words = ""; }
    }
    var li = n ? n.querySelector(".wg-say li") : null; if (li) out.say = String(li.textContent || "").trim();
    return out;
  }
  // the story finds itself (plan row AL4; the owner's observation 176): a tile's figures as its page's engine counts them (a chart of this
  // page under the page's filters, a chart of another page under that page's), handed to the one rule PORTAL.remark; `remStage` makes the
  // remarkable's steps again as the dashboard opens, where what is found differs from what the strip was made from (its `rs`): restaged
  // when the data changes. The core engine's row `remark` off: the steps stand as they were made (observation 333)
  function remFigsOf(it) {
    try {
      if (it.type === "far" && it.kpi) { var e = LIVE.eng[it.from]; if (!e) { wake(it.from); e = LIVE.eng[it.from]; } return e && e.figs ? e.figs({ id: it.id, kpi: it.kpi }, false) : null; }
      if (it.type === "kpi" && !it.kind && it.form !== "text") { var E0 = LIVE.eng[view]; return E0 && E0.figs ? E0.figs({ id: it.id, kpi: clean(copy(it)) }, false) : null; }
    } catch (e) { return null; }
    return null;
  }
  function remFigs() { return (layout || []).filter(function (it) { return it && !it.hide; }).map(function (it) { var F = remFigsOf(it); return F ? { id: it.id, name: String(nameOf(it) || "").replace(/\s+/g, " ").trim(), F: F } : null; }).filter(Boolean); }
  function remStage(figs) {
    var RM = PORTAL.remark; if (!stepSt || stepSt.by !== "rem" || !RM || !coreOk("remark")) return false;
    try {
      var th = DS.thing(stepArr()); if (!th) return false;
      var things = (layout || []).filter(function (it) { return it && !it.hide; }).map(function (it) { var q = { id: it.id, k: "tile", tile: 1 }, v = DS.of(it); if (v.shows) q.shows = v.shows; if (v.se) q.se = v.se; if (v.pk) q.pk = v.pk; return q; });
      var lang = PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.now ? PORTAL.shell.lang.now() : "en", R0 = PORTAL.register && PORTAL.register.reg ? PORTAL.register.reg.frames : null;
      if (!RM.stage(th, things, figs || remFigs(), { lang: lang, frames: R0 ? R0[lang] || R0.en : null, newId: PORTAL.canvas.stepId })) return false;
      var tiles = {}; things.forEach(function (x) { tiles[x.id] = { shows: x.shows || null, se: x.se || null, pk: x.pk || null }; });
      var before = stepArr(), after = DS.keep(before, th, tiles); if (!after || after === before) return false;
      layout = after.items; stepSt = after.steps || null; return true;
    } catch (e) { return false; }
  }
  // The remarkable's steps as a dashboard opens (observation 476, step SP1; cause 2: every tile's figures were read in one task at each
  // first opening, and changed nothing). The steps as kept show at once (the last reading). After the page shows they are found again
  // only when what they are found from is other than when they were last found to stand: this page's lines, groupings and filters and
  // those of every page a borrowed chart reads (each engine's `stamp`: a print of its lines, never the clock), every tile and the strip
  // as kept, the language (`remKey`; kept with the page's last reading, so a later visit of this browser asks nothing either). Found
  // again, the tiles' figures are read a piece a task (24 ms of tiles a piece), after the tiles left for later and the readings, and
  // the steps are made by the one rule from them; a strip that then differs is drawn as before (never kept by a reading alone, so it
  // is found again at the next first opening). The editing screen's "Make them again" reads every tile at once, as before.
  var REMK = "", REMS = 0, REMN = 0;      // the key the kept steps were found to stand under; 0 not asked yet, 1 they stand, 2 they differ; the run in hand
  var REMW = false;      // asked once this dashboard draws its board: one made ready for a figure shown elsewhere shows no steps (step SP2)
  function remLast() { var K = PORTAL.keptAnswers, r = null; try { r = K && K.reading ? K.reading(view) : null; } catch (e) { r = null; } return r && typeof r.rem === "string" ? r.rem : ""; }
  function remKept() { return REMS === 2 ? "" : REMK || remLast(); }
  function remFar() { var out = {}; (layout || []).forEach(function (it) { if (it && !it.hide && it.type === "far" && it.kpi && it.from) out[it.from] = 1; }); return Object.keys(out).sort(); }
  function remKey() {
    try {
      var L = PORTAL.ledger, me = LIVE.eng[view], mine = me && me.stamp ? me.stamp() : "", far = remFar().map(function (k) { var e = LIVE.eng[k]; return [k, e && e.stamp ? e.stamp() : ""]; });
      if (!L || !L.print || !mine || far.some(function (x) { return !x[1]; })) return "";
      var lang = PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.now ? PORTAL.shell.lang.now() : "en";
      return L.print(JSON.stringify([mine, far, (layout || []).filter(function (it) { return it && !it.hide; }), stepSt, tabOrd, lang]));
    } catch (e) { return ""; }
  }
  function remOpen() {
    var n = ++REMN, RM = PORTAL.remark; if (!stepSt || stepSt.by !== "rem" || !RM || !coreOk("remark")) return;
    var tries = 0, again = 0, list = [], figs = [], key = "";
    function next(f, ms) { setTimeout(function () { if (n === REMN && layout && stepSt && stepSt.by === "rem") f(); }, ms || 0); }
    function busy() { return typeof LATE !== "undefined" && LATE && LATE.seen(); }      // what a reader sees comes first
    function begin() {
      if (busy()) return next(begin, 60);
      var asleep = remFar().filter(function (k) { return !LIVE.eng[k]; });
      if (asleep.length && tries++ < 40) { if (tries === 1) asleep.forEach(function (k) { wake(k); }); return next(begin, 250); }      // a borrowed chart's page made ready: its data, for its print, never its board (step SP2)
      key = remKey();
      if (key && key === (REMK || remLast())) { REMK = key; REMS = 1; PORTAL.ledger.did("remSame"); return; }      // found from the very same: the steps stand, nothing is read
      list = (layout || []).filter(function (it) { return it && !it.hide; }); figs = []; next(piece);
    }
    function piece() {
      if (busy()) return next(piece, 60);
      var t0 = Date.now();
      while (list.length) { var it = list.shift(), F = remFigsOf(it); if (F) figs.push({ id: it.id, name: String(nameOf(it) || "").replace(/\s+/g, " ").trim(), F: F }); if (Date.now() - t0 >= 24) break; }
      if (list.length) return next(piece);
      if (remKey() !== key) { if (again++ < 2) next(begin); return; }      // something changed meanwhile: asked again
      PORTAL.ledger.did("remStage");
      if (remStage(figs)) { REMS = 2; try { env.render(); } catch (e) {} } else { REMK = key; REMS = key ? 1 : 0; if (typeof lastKeep === "function") lastKeep(); }
    }
    if (typeof requestAnimationFrame === "function" && !document.hidden) requestAnimationFrame(function () { next(begin); }); else next(begin);
  }
  function capIds() {
    if (TP && TP.on()) return TP.at() ? [TP.at()] : [];
    if (!ST || !ST.playing() || !stepNow()) return []; var w = DS.show(stepArr(), stepNow(), "").ways || {};
    return Object.keys(w).filter(function (id) { return w[id] === "lit"; }).slice(0, 2);
  }
  function capPaint() {
    if (!CAPN || !CAPN.isConnected) return; var ids = capIds(); CAPN.textContent = ""; CAPN.hidden = !ids.length;
    ids.forEach(function (id) { var s = tileSay(id), t = s.words || s.name; if (t) CAPN.appendChild(h("span", { cls: "wg-capw", "data-cap": id, text: /[.!?…:]$/.test(t) ? t : t + "." })); if (s.say) CAPN.appendChild(h("span", { cls: "wg-caps", text: s.say })); });
    if (!CAPN.firstChild) CAPN.hidden = true;
  }
  function capRow() { CAPN = h("p", { cls: "wg-playcap", role: "status", "aria-live": "polite" }); CAPN.hidden = true; Promise.resolve().then(capPaint); return CAPN; }
  // the strip over the tiles: drawn by the canvas's one drawer (`stripTile`: a chip a step, its circle in its own colour, 1 2 3 or
  // A B C, its name, the arrows either side, Play the flow), handed the strip as a thing. A click on it is the one player's (`press`:
  // a chip chooses its step, again none; an arrow walks; Play plays or stops). On the editing screen a click on the strip also
  // chooses the strip itself (its panel) and nothing plays
  function stepStrip() {
    STRIP = null; var CV = PORTAL.canvas, q = stepSt && CV && CV.stripTile ? DS.thing(stepArr()) : null, row = q ? CV.stripTile(q, { ink: stepInk, icon: function (ps) { return X.icon(ps); }, edit: editOn() }) : null; if (!row) return null;
    if (STEPSEL && editOn()) row.classList.add("wg-ssel");
    row.addEventListener("click", function (e) {
      var t = e.target, ed = editOn(), S = stepper(), pick = function () { if (typeof stepsChoose === "function") stepsChoose(true); };
      if (t.closest(".cv-play")) { e.stopPropagation(); if (ed) pick(); else if (S) { tileStop(); S.press(t); } return; }
      if (t.closest(".cv-arr, .cv-chip")) { e.stopPropagation(); tileStop(); if (S) S.press(t); dashTell(); if (ed && t.closest(".cv-chip")) pick(); return; }      // a step chosen by hand stops the flow (the player's own rule)
      if (ed) { e.stopPropagation(); pick(); }
    });
    row.setAttribute("data-at", stepNow() || ""); STRIP = row;
    // a strip that says Play by itself plays once the dashboard is read (not on the editing screen, not while presented: the show starts it)
    var key = String(view) + "|" + q.steps.map(function (x) { return x.id; }).join();
    if (stepSt.play && !editOn() && PLAYED !== key && !PORTAL.presenting()) { PLAYED = key; setTimeout(function () { if (STRIP && STRIP.isConnected && ST && !ST.playing() && !stepNow()) flowPlay(0); }, 700); }
    if (!stepSt.play || editOn()) flowStop();
    return row;
  }
  // ---- tiles that follow a driver and tiles with recipes, "When … then" (plan step OL-3; the owner's observations 247, 253 and 274:
  // one code; "On opening and on its step ... never replays while someone is reading"). Nothing of motion is decided here: the tiles
  // are handed as things (PORTAL.dmove.things, their boxes read from the grid as it is laid) to the canvas's one mover, the same that
  // moves a slide's things, asked to find tiles (`tile`). It is kept across the page's drawings, so a tile that played does not play
  // again when a filter draws the page once more; a step taken plays its tiles from their start. On the editing screen every tile
  // stands finished (as a slide's things do); a capability switched off in Admin Control is not played, its values stay kept.
  var MOVER = null, MOVEAT = "", MOVEWAIT = 0;
  function moveBoxes() {
    var out = {}, g = GRID.getBoundingClientRect(), z = GRID.offsetWidth ? g.width / GRID.offsetWidth : 1;
    // a tile that breathes or trembles stands where its cell is, not where its breath has it at this moment (round its middle, step SP4);
    // one that a driver or a look has made larger stands as it shows
    Array.prototype.forEach.call(GRID.querySelectorAll(":scope > [data-wg]"), function (n) { var r = n.getBoundingClientRect(), w = r.width, k = r.height, lw = n.offsetWidth * z, lk = n.offsetHeight * z; if (!w || !k) return; if (n.style.scale || n.style.rotate || (Math.abs(w - lw) < 1 && Math.abs(k - lk) < 1)) { lw = w; lk = k; } out[n.getAttribute("data-wg")] = { x: r.left - g.left + (w - lw) / 2, y: r.top - g.top + (k - lk) / 2, w: lw, h: lk }; });
    return out;
  }
  // a reader moved a controller (the one mover's word): where it stands is kept for the visit by its key, and the page is drawn again
  // once the hand rests a moment (a drag draws the controller itself at once; the tiles follow in step with it)
  var CTLT = 0;
  function ctlMoved(id, at) {
    var x = at0(id); if (x < 0) return; var k = ctlKey(layout[x]), L = ctlLive(); if (L[k] === at || (Array.isArray(at) && JSON.stringify(L[k]) === JSON.stringify(at))) return; L[k] = at;      // two values: a range, a pad (plan steps CT3, CT6)
    if (CTLT) return; CTLT = setTimeout(function () { CTLT = 0; env.render(); }, 90);
  }
  function at0(id) { for (var i = 0; i < (layout || []).length; i++) if (layout[i] && layout[i].id === id) return i; return -1; }
  function moverMake() { var DM = PORTAL.dmove, CV = PORTAL.canvas; return CV.mover({ root: function () { return GRID && GRID.isConnected ? GRID : null; }, host: root, px: DM.PX, tile: { sel: "[data-wg]", attr: "data-wg", look: lookFly }, again: lookThere, onCtl: ctlMoved }); }
  function movePaint() {
    var DM = PORTAL.dmove, CV = PORTAL.canvas; if (!GRID || !DM || !CV || !CV.mover || !layout) return;
    var mo = coreOk("motion"), rc = coreOk("when"), ctl = coreOk("ctl"), LKN = lookNow(), live = !editOn() && ((mo || rc) && layout.some(function (it) { return it && !it.hide && ((mo && it.mo) || (rc && it.rc)); }) || (ctl && ctlTiles().some(function (it) { return !it.hide; })) || !!LKN);      // a controller tile is live where the page is read (plan step CT1)
    if (!live) { if (MOVER) { MOVER.reset(); MOVER.worn([], {}); MOVER.take([], {}); MOVEAT = ""; } LKFLY = null; if (joinList().length && (!GRID.isConnected || !GRID.getClientRects().length) && !MOVEWAIT) MOVEWAIT = setTimeout(function () { MOVEWAIT = 0; joinPaint(); }, 60); return; }
    if (!GRID.isConnected || !GRID.getClientRects().length) {          // drawn but not on the page yet: its tiles have no boxes; once it is laid
      if (!MOVEWAIT) MOVEWAIT = setTimeout(function () { MOVEWAIT = 0; if (GRID && GRID.isConnected && GRID.getClientRects().length) { movePaint(); joinPaint(); } }, 60);
      return;
    }
    if (!MOVER) MOVER = moverMake();
    MOVER.worn(LKN ? DM.lookThings(layout) : [], { looks: LKN });      // its looks (plan step OL-3b): the tiles as the looks ask them
    var things = DM.things(layout.map(function (it) { if (!it || (mo && rc)) return it; var c = copy(it); if (!mo) delete c.mo; if (!rc) delete c.rc; return c; }), moveBoxes(), { view: view });
    // a controller tile as the page gives it now: its list the page's own, its place the reader's; one switched off stands still
    things = things.map(function (q) { if (q.mo && q.mo.by.d === "ctl") delete q.mo;      // what follows a controller by itself is drawn by the page (`ctlFollow`), nothing of its place moves
      if (q.k !== "ctl") return q; var x = at0(q.id), th = ctl && x >= 0 ? ctlThing(layout[x]) : null; if (!th) return null; ["ck", "nm", "lo", "hi", "list", "at", "s", "lk"].forEach(function (n) { if (th[n] === undefined) delete q[n]; else q[n] = th[n]; }); return q; }).filter(Boolean);
    MOVER.take(things, { px: DM.PX, palette: CV.palette ? CV.palette() : null }); things.forEach(function (q) { if (q.k === "ctl" && MOVER.at && MOVER.at(q.id) !== q.at) MOVER.put(q.id, q.at); }); MOVER.paint();
    var at = stepNow() || "";
    if (at && at !== MOVEAT) { var ways = DS.show(stepArr(), at, "").ways || {}; MOVER.again(things.filter(function (q) { return ways[q.id] === "lit"; }).map(function (q) { return q.id; })); }      // its step taken: from its start
    if (LKN && at !== MOVEAT && coreOk("steps")) { var g9 = PORTAL.looks.goes(LKN, { step: PORTAL.looks.stepLook(stepSt ? stepSt.steps : [], LKN, at || null) }); if (g9 && g9.to && (at || MOVEAT)) MOVER.look({ click: g9.to }); }      // the look its step shows (the looks' one rule, as on a slide)
    MOVEAT = at;
  }
  // ---- what a click on a tile does (plan step OL-3b; the slide's step S14c on a dashboard; the owner's observations 25a, 251 and 274:
  // one card and one rule on both surfaces). A tile keeps `on` as a slide's thing does: show, hide, show or hide, or light other tiles
  // (`do`, `things`), or go to a step of the dashboard's strip, a tab of the dashboard or a page (`go`, `to`). Since step AF-G (the
  // audit's row 23) a click is pressed by the one player, the canvas's `stepper`, as a slide's thing's: the tiles handed to it as values
  // (`clkThings`), what the clicks of this visit changed kept by the player, never kept, and let go when a step is taken, as on a slide.
  // A click on a mark of a chart or on a control inside the tile stays theirs (decision 601). On the editing screen nothing acts: the
  // tiles a click acts on are taken in hand there (`CARM`: armed, a tile chosen is put among them or taken out, one step of Undo each)
  var CARM = null;
  function clkOn() { return coreOk("when") && !!layout && layout.some(function (it) { return it && !it.hide && it.on; }); }
  function clkThings() { return editOn() || !clkOn() ? [] : layout.filter(function (it) { return it && !it.hide; }).map(function (it) { return { id: it.id, on: it.on }; }); }
  // where a tile's click goes that is not a step: a tab of the dashboard, else a page
  function clkGo(g) {
    if (g.go === "tab") { if (tabsOf().indexOf(g.to) >= 0 && tabNow(tabsOf()) !== g.to) { LIVE.tab[view] = g.to; env.render(); } return; }
    var F = PORTAL.shell && PORTAL.shell.slides && PORTAL.shell.slides.follow; if (F) F(g.to); else location.hash = "#" + g.to;
  }
  function clkPress(e) {
    if (editOn() || e.wgMark || e.defaultPrevented || !clkOn()) return;
    var S = stepper(), was = S ? S.at() : null; if (!S || !S.press(e.target)) return;
    if (S.at() !== was) { tileStop(); dashTell(); }      // a click that goes to a step stops the dashboard played tile by tile
  }
  // armed from the editing screen: the tiles the click of `src` acts on are in hand (`verb`: what it does, while it names none yet)
  function clickArm(src, verb) { /*app<*/ CARM = src && at(src) >= 0 ? { src: src, "do": String(verb || "") } : null; if (GRID) clickMark(); return !!CARM; /*>app*/ }
  function clickTake(id) {
    /*app<*/
    if (!CARM) return false; var x = at(CARM.src); if (x < 0) { CARM = null; return false; }
    var R = PORTAL.canvas.onTake({ on: layout[x].on && layout[x].on["do"] ? layout[x].on : null, src: CARM.src, ids: [id], verb: CARM["do"] }), src = CARM.src;      // the canvas's one rule, a slide's thing's too (step AF-G)
    if (!R) { CARM = null; return false; }
    if (R.no === "self") { state.said = "A tile does not show itself: it would start hidden."; dashTell(); return true; }
    CARM["do"] = R.verb;
    apply(function () { var j = at(src); if (j < 0) return; var c = copy(layout[j]); if (R.on) c.on = R.on; else delete c.on; layout[j] = c; }, R.said);
    return true;
    /*>app*/
  }
  // on the editing screen: the tile whose click is in hand, and what it acts on, outlined
  function clickMark() {
    if (!GRID) return; var src = editOn() && CARM ? CARM.src : editOn() && sel ? sel : "", x = src ? at(src) : -1, th = x >= 0 && layout[x].on && Array.isArray(layout[x].on.things) ? layout[x].on.things : [];
    Array.prototype.forEach.call(GRID.querySelectorAll(":scope > [data-wg]"), function (n) {
      var id = n.getAttribute("data-wg"); n.classList.toggle("wg-cto", !!src && th.indexOf(id) >= 0); n.classList.toggle("wg-ccan", !!CARM && id !== CARM.src && th.indexOf(id) < 0); n.classList.toggle("wg-csrc", !!CARM && id === CARM.src);
    });
  }
  // ---- a dashboard's looks (plan step OL-3b; the owner's observations 97, 145, 274 and 288, use 5). The rules are PORTAL.looks, the
  // same a slide asks; the tiles are handed to them as things (PORTAL.dmove.lookThings: a tile's place and size in the grid's units).
  // `layout` is always the arrangement of the look the page stands in (`mvSt.looks.on`; none said: the first); what is kept is the
  // first look's arrangement and what each other look changes (`lookKeep`), so a page always opens in its first look. Moving from one
  // look to another is the one mover's (`lookGo`: the looks' own time and easing, at once with reduced motion): it says what every
  // tile shows on the way (`lookFly`) and the grid lays it: the tiles are laid as the look they go to has them, and each is carried
  // from where it stood (a tile that leaves stays drawn where it stood until it has faded). Where the page is one column (a phone,
  // a dashboard laid in rows) a look changes what shows, never a place
  var LKFLY = null, LKLAID = false;
  function lookNow() { var l = coreOk("look") && mvSt && mvSt.looks && PORTAL.looks ? mvSt.looks : null; return l && PORTAL.looks.ids(l).length > 1 ? l : null; }
  function mvWith(patch) { var m = Object.assign({}, mvSt || {}, patch); Object.keys(m).forEach(function (k) { if (m[k] == null) delete m[k]; }); return MV(m, true); }
  // the page stands in that look: its tiles as the look has them (nothing is kept: `lookKeep` writes the first look)
  function lookTurn(id) {
    var L = PORTAL.looks, DM = PORTAL.dmove, l = mvSt && mvSt.looks; if (!L || !DM || !l || !L.has(l, id) || L.inHand(l) === id) return false;
    var r = L.turn(DM.lookThings(layout), l, id); layout = DM.lookItems(layout, r.objs); mvSt = mvWith({ looks: r.looks }); return true;
  }
  // the in-between of two looks is laid by the canvas's one rule (`lookLay` with the tiles, step AF-G): the page says only where the
  // grid laid a tile and where its look puts it, in pixels, and how opaque its own thing is
  var LKTILE = { sel: ":scope > [data-wg]", attr: "data-wg", at: function (id, v) {
    var it = layout[at(id)] || {}, own = it.ob && it.ob.f && typeof it.ob.f.op === "number" ? it.ob.f.op : 100, s = seat[id], G = LKG;
    return { own: own, A: G && s && typeof v.x === "number" ? PL.box(s, G) : null, B: G && s && typeof v.x === "number" ? PL.box([v.x, v.y, v.w, v.h], G) : null };
  } };
  function lookClear() { if (!LKLAID || !GRID) return; LKLAID = false; PORTAL.canvas.lookUnlay(GRID, LKTILE); }
  // what every tile shows now (`V`: { id: values }), laid over the grid as it stands
  var LKG = null;      // the grid's measures, read once a laying
  function lookLay(V) { if (!GRID || !V) return; LKG = GRID.classList.contains("wg-free") ? geoOf(GRID) : null; if (PORTAL.canvas.lookLay(GRID, null, V, 0, null, LKTILE)) LKLAID = true; LKG = null; }
  // the mover says what every tile shows (each frame while the page goes to a look; where it stands, otherwise)
  function lookFly(V) {
    var s = MOVER && MOVER.looks ? MOVER.looks() : null; if (!s) return;
    if (!s.to) { if (!LKFLY) lookClear(); return; }
    if (!LKFLY) {                                                    // it leaves for a look: the grid is laid as that look has it, once this painting is over
      lateAll();                                                      // every tile flies from where it stands (step SP1: tiles wait on a page with looks too)
      var L = PORTAL.looks, from = L.stand(PORTAL.dmove.lookThings(layout), mvSt.looks, s.at), to = L.stand(PORTAL.dmove.lookThings(layout), mvSt.looks, s.to), out = {};
      Object.keys(from).forEach(function (id) { if (!from[id].hide && to[id] && to[id].hide && typeof from[id].x === "number") out[id] = [from[id].x, from[id].y, from[id].w, from[id].h]; else if (!from[id].hide && to[id] && to[id].hide) out[id] = 1; });
      LKFLY = { to: s.to, out: out, laid: false };
      setTimeout(function () { if (!LKFLY || LKFLY.laid) return; LKFLY.laid = true; lookTurn(LKFLY.to); env.render(); }, 0);
    }
    lookLay(V);
  }
  // it is there: the page drawn once more in that look, crisp
  function lookThere() {
    var s = MOVER && MOVER.looks ? MOVER.looks() : null; if (!s || s.to) return;
    var was = !!LKFLY, turned = lookNow() ? lookTurn(s.at) : false; LKFLY = null; lookClear();
    if (was || turned) env.render();
  }
  // where the dashboard is read, it goes to a look (a click on its name, plan step OL-3b)
  function lookGo(id) { if (!lookNow() || editOn()) return false; if (!MOVER) movePaint(); if (!MOVER || !MOVER.look) return false; MOVER.look({ click: id }); return true; }
  // Looks for audiences, the one click (plan step OL-3d; the owner's observation 288, use 5: "one click: Board, Team, Print"): where
  // the dashboard is read and has looks, a small row of their names stands on the title's row after the tabs; a click moves the page
  // to that look by the one mover (`lookGo`). Never on the editing screen (the Looks card is there), never while presented (a step
  // or a click moves it there), none where Looks is switched off for dashboards (`lookNow` asks the core engine's table)
  function lookRow() {
    var l = lookNow(), L = PORTAL.looks; if (!l || editOn()) return null;
    var ids = L.ids(l), now = LKFLY ? LKFLY.to : L.inHand(l) || L.first(l), row = h("div", { cls: "wg-looks", role: "group", "aria-label": "Looks" });
    ids.forEach(function (id, i) {
      var nm = L.name(l, id) || "Look " + (i + 1), b = h("button", { type: "button", cls: "wg-lookb" + (id === now ? " on" : ""), "data-look": id, "aria-pressed": String(id === now), title: "Show this look" }, [h("span", { text: nm })]);
      if (L.name(l, id)) b.setAttribute("translate", "no");
      b.addEventListener("click", function (e) { e.stopPropagation(); if (id === (LKFLY ? LKFLY.to : L.inHand(mvSt.looks) || L.first(mvSt.looks))) return; flowStop(); if (lookGo(id)) Array.prototype.forEach.call(row.querySelectorAll(".wg-lookb"), function (x) { var on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", String(on)); }); });
      row.appendChild(b);
    });
    return row;
  }
  function looksUp(row, grid) {
    Promise.resolve().then(function () {
      var r = grid.getRootNode && grid.getRootNode(), hm = r && r.querySelector && r.querySelector(".xp-headmain"); if (!hm) return;
      Array.prototype.forEach.call(hm.querySelectorAll(".wg-looks"), function (x) { if (x !== row) x.remove(); });
      if (!row || !row.isConnected) return;
      var tr = hm.querySelector(".xp-titlerow"); if (!tr) return;      // the tabs' strip made the row just before (`tabsUp`); a page without a head keeps the looks over its tiles
      tabRow(hm, tr).appendChild(row);      // after the tabs, on their row (observation 440)
    });
    return row;
  }
  // as a view keeps it: the first look's arrangement, each other look what differs from it (PORTAL.looks.norm, the tiles as things)
  function lookKeep(v) {
    var DM = PORTAL.dmove, lk = v && v.mv && v.mv.looks; if (!lk || !DM || !DM.looksNorm) return v;
    var r = DM.looksNorm(v.items, lk); v.items = r.items; if (r.looks) v.mv.looks = r.looks; else { delete v.mv.looks; if (!Object.keys(v.mv).length) delete v.mv; }
    return v;
  }
  // ---- connectors between tiles (plan step OL-3; the owner's observation 253: "connectors join one tile to another and follow them
  // when tiles move"). Kept with the view (`mvSt.joins`, cleaned by PORTAL.dmove). Each is laid by the canvas's own rule for joined
  // lines on the tiles' boxes as the grid stands now and drawn by the canvas's own drawing of a line, in one layer over the grid:
  // laid again whenever the page is drawn, a step is taken or the grid changes its size (a tile moved or resized, a tab changed, the
  // window narrowed: on a phone it runs down the page's margin). A connector to a tile that is not shown here is not drawn.
  var JSEL = "", JARM = null, JRO = null, JMO = null, JAT = "", JRAF = 0, JTO = 0, JFS = { view: "", sig: "", t: 0 };
  // what the page is filtered to now, as a view keeps it, with where its controllers stand (compared, never kept)
  function filtSig() { var s = ""; try { var sb = svb(); s = sb ? JSON.stringify(fOf(sb.now)) : ""; } catch (e) { s = ""; } try { s += "|" + JSON.stringify(ctlLive()); } catch (e) {} try { if (!s || s === "|") s = String(((env.cur() || {}).rows || []).length); } catch (e) {} return s; }
  function joinList() { return (mvSt && mvSt.joins) || []; }
  function joinGeo() { var DM = PORTAL.dmove, boxes = moveBoxes(), nar = !wide(); return joinList().map(function (j) { var P = DM.path(j, boxes, { narrow: nar, edge: 0, margin: nar ? 8 : 14 }); return P ? { j: j, P: P } : null; }).filter(Boolean); }
  // where the tiles stand: as the grid lays them, and where a hand, a driver or a look has moved them (never an animation's breath)
  function joinAt() { return [GRID.offsetWidth, GRID.offsetHeight].concat(Array.prototype.map.call(GRID.querySelectorAll(":scope > [data-wg]"), function (n) { var s = n.style; return [n.offsetLeft, n.offsetTop, n.offsetWidth, n.offsetHeight, s.transform, s.translate, s.scale, s.rotate].join(" "); })).join("|"); }
  // the lines laid again in the next frame, and in every frame for `ms`: a tile that was moved may glide to its place (its own transition)
  var JGLIDE = 400;
  function joinGo(ms) {
    JTO = Math.max(JTO, Date.now() + ms); if (JRAF) return;
    JRAF = requestAnimationFrame(function () { JRAF = 0; if (!GRID || !GRID.isConnected) return; joinPaint(); if (Date.now() < JTO) joinGo(0); });
  }
  function joinOff() { if (JRO) JRO.disconnect(); if (JMO) JMO.disconnect(); }
  function joinPaint() {
    var DM = PORTAL.dmove, CV = PORTAL.canvas; if (!GRID || !DM || !CV || !CV.draw) return;
    var lay = GRID.querySelector(":scope > .wg-joins"), L = coreOk("shape") ? joinList() : [];
    if (!L.length) { joinOff(); if (lay) lay.remove(); return; }
    if (!GRID.isConnected || !GRID.getClientRects().length) return;      // not on the page yet: `movePaint` comes back once it is laid
    var geo = joinGeo(), F = CV.tileFace ? CV.tileFace() : { dark: false, ground: "#FFFFFF" }, things = geo.map(function (x) { return x.P.thing; });
    if (!lay) { lay = h("div", { cls: "wg-joins", "aria-hidden": "true" }); GRID.appendChild(lay); }
    lay.textContent = ""; lay.classList.toggle("wg-jedit", editOn());
    try { CV.draw(lay, F.dark && CV.reface ? CV.reface(things, true) : things, { px: DM.PX, ground: F.ground, palette: CV.palette ? CV.palette() : null, tile: true }); } catch (e) {}
    geo.forEach(function (x) { var n = lay.querySelector('[data-cv="' + x.P.thing.id + '"]'); if (!n) return; n.setAttribute("data-join", x.j.id); n.classList.toggle("wg-jsel", editOn() && JSEL === x.j.id); });
    if (!MOVER && CV.mover && things.some(function (t) { return t.f && t.f.fl; })) MOVER = moverMake();
    if (MOVER && MOVER.flowOn) MOVER.flowOn(lay, things);      // a dashed connector's dashes flow on the dashboard's one mover (plan step SH9)
    // a cause-and-effect map (plan step OL-3d; the owner's observation 288, use 4): when the page's filters changed since the page was
    // last drawn (a controller moved counts), every connector shown pulses once from its first tile to the tile it leads to (the
    // canvas's own `linePulse`); never on opening, a step, a tab or the editing screen; Motion switched off for dashboards: nothing.
    // The layer may be drawn again while it pulses (the grid settles): the pulse goes on from where it was
    var fs = filtSig(), tnow = Date.now();
    if (JFS.view === view && JFS.sig !== fs && !editOn() && coreOk("motion") && CV.linePulse) JFS.t = tnow;
    JFS.view = view; JFS.sig = fs;
    if (JFS.t && tnow - JFS.t < (CV.PULSE_MS || 900) && !editOn()) geo.forEach(function (x) { var n = lay.querySelector('[data-cv="' + x.P.thing.id + '"]'); if (n) CV.linePulse(n, { at: tnow - JFS.t }); });
    // a size changed (the grid's, a tile's) or a tile was moved: laid again, but only where the tiles stand elsewhere than the lines were
    // laid for. A watcher put on again tells every size once more: laying on that alone laid the page out every frame, without an end (step SP4)
    var moved = function () { return !!GRID && GRID.isConnected && joinAt() !== JAT; }; JAT = joinAt(); joinOff();
    if (typeof ResizeObserver === "function") { if (!JRO) JRO = new ResizeObserver(function () { if (moved()) joinGo(0); }); JRO.observe(GRID); }
    if (!JMO) JMO = new MutationObserver(function () { if (moved()) joinGo(JGLIDE); });
    Array.prototype.forEach.call(GRID.querySelectorAll(":scope > [data-wg]"), function (n) { if (JRO) JRO.observe(n); JMO.observe(n, { attributes: true, attributeFilter: ["style"] }); });
  }
  // a connector chosen on the editing screen (its line in hand there), added between two tiles, changed, removed: each one step of Undo
  function joinDo(fn, msg) {
    /*app<*/
    var DM = PORTAL.dmove, before = { items: layout || [], joins: joinList() }, after = fn(before);
    if (!after || after === before) return false;
    apply(function () { mvSt = MV(Object.assign({}, mvSt || {}, { joins: after.joins || [] }), true); }, msg);
    return true;
    /*>app*/
  }
  function joinChoose(id) {
    /*app<*/
    id = id && joinList().some(function (j) { return j.id === id; }) && editOn() ? id : ""; if (id === JSEL) return;
    JSEL = id; if (id && sel) { sel = ""; mark(); } else dashTell(); joinPaint();
    /*>app*/
  }
  // armed from the editing screen: the next two tiles chosen are joined (the first, then the second); Escape or a chip lets go
  function joinArm(p, f) { /*app<*/ JARM = p ? { p: String(p), a: "", f: f && typeof f === "object" ? copy(f) : null } : null; if (JARM && sel) unselect(); return !!JARM; /*>app*/ }
  function joinTake(id) {
    /*app<*/
    if (!JARM) return false;
    if (!JARM.a) { JARM.a = id; state.said = "Now click the tile it leads to."; dashTell(); return true; }
    if (JARM.a === id) return true;
    var a = JARM.a, p = JARM.p, f0 = JARM.f; JARM = null;
    var was = joinList().map(function (j) { return j.id; }), ok = joinDo(function (arr) { return PORTAL.dmove.joinAdd(arr, a, id, { p: p === "arrow" ? "line" : p, a2: p === "line" ? "" : "tri", f: f0 }); }, "The two tiles are joined: the line follows them when they move.");
    if (!ok) { state.said = joinList().length >= PORTAL.dmove.LIM.joins ? "A dashboard holds twenty connectors at most." : "These two tiles are joined already."; dashTell(); return true; }
    var nw = joinList().filter(function (j) { return was.indexOf(j.id) < 0; })[0]; if (nw) joinChoose(nw.id);
    return true;
    /*>app*/
  }
  // on the editing screen, where every tile stands finished: one tile's motion and recipes played once from their start (Preview)
  var MOVEPV = null;
  function movePreview(id) {
    var DM = PORTAL.dmove, CV = PORTAL.canvas, x = at(id); if (!GRID || !DM || !CV || !CV.mover || x < 0) return false;
    var q = DM.things([layout[x]], moveBoxes(), { view: view })[0]; if (!q || (!q.mo && !q.rc)) return false;
    if (!MOVEPV) MOVEPV = CV.mover({ root: function () { return GRID && GRID.isConnected ? GRID : null; }, host: null, px: DM.PX, tile: { sel: "[data-wg]", attr: "data-wg" } });
    MOVEPV.reset(); MOVEPV.take([q], { px: DM.PX, palette: CV.palette ? CV.palette() : null }); MOVEPV.paint(); MOVEPV.again([id]);
    (q.rc || []).forEach(function (r) { if (r.w !== "in" && MOVEPV.recipe) MOVEPV.recipe(id, r.id); });
    return true;
  }
  // presented (templates/present/), the dashboard's steps are beats as a slide's: it comes in with none chosen, the arrows walk them first
  // and Play the flow plays them. The show is handed the one player itself (plan step AF-B2), as a slide hands its own.
  // Lent by the dashboard that draws its board, as it draws it (step SP2): the dashboards of the view "sheet" stand in one host, and one
  // only made ready for a figure of it shown elsewhere has nothing to present. `_cvOwn`: what the view itself had lent before
  function lent(hst) { return hst._cvOwn || (hst._cvOwn = { steps: hst._cvSteps, play: hst._cvPlay, end: hst._cvPlayEnd, looks: hst._cvLooks }); }
  function stepsLend(hst) {
    if (!hst) return;
    var was = lent(hst).steps;
    hst._cvSteps = function () { var S = stepSt ? stepper() : null; if (S && S.n()) return S; return typeof was === "function" ? was() : null; };
  }
  /*app<*/
  // presented, the show's bar offers this dashboard's own Play and the row of its looks' names (plan step LB-D; the
  // owner's observation 326, F4: "the same on both"): the dashboard lends its own (`playGo`, `tileSay`, `lookGo`), as a slide lends its
  // (views/lib/slide.js); `_cvDash` tells the show to ask the core engine's table for dashboards
  function pageLend(hst) {
    if (!hst) return;
    var own = lent(hst), wP = own.play, wE = own.end, wL = own.looks;
    function or(f) { return typeof f === "function" ? f() : null; }
    hst._cvDash = 1;
    // the presenter's remote (group FR-B, plan row LO2): its tiles' motion held where it stands and let go (K), and played from its start (R)
    hst._cvHold = function (on) { return MOVER && MOVER.hold ? MOVER.hold(!!on) : false; };
    hst._cvReplay = function () { if (!MOVER || !MOVER.has()) return false; MOVER.reset(); movePaint(); return true; };
    // its board, when the board is what the page shows presented: the show then lays the dashboard on the slide as one thing, by the
    // slide's own frame (plan step DP1, observation 348; a page that shows its summary as a slide has none)
    hst._cvBoard = function () { var b = layout && GRID && GRID.isConnected ? GRID.closest(".wg-board") : null; return b && getComputedStyle(b).display !== "none" ? b : null; };
    hst._cvPlay = function () { if (!playCan()) return or(wP); return { steps: !!stepSt, on: playing, go: playGo, stop: function () { playStop(); playMark(); } }; };
    hst._cvPlayEnd = function () { if (playing()) { playStop(); playMark(); } or(wE); };
    hst._cvLooks = function () {
      var l = lookNow(), L = PORTAL.looks; if (!l || editOn()) return or(wL);
      return { list: L.ids(l).map(function (id, i) { return { id: id, nm: L.name(l, id) || "", n: i + 1 }; }), now: function () { return LKFLY ? LKFLY.to : L.inHand(mvSt.looks) || L.first(mvSt.looks); }, go: function (id) { flowStop(); tileStop(); lookGo(id); } };
    };
  }
  /*>app*/
  // the tile limit (step NF5, the owner's observation 239, fault 13; chosen: "40 per tab"): each tab holds up to MAX tiles, Main as any
  // other; a tile lands on the tab shown (here). One rule, asked before anything is added: the chart window, the insert bar's chips and
  // Blocks, a copy, a duplicate, the assistant, Copy to and Show on (what lands on a full tab waits, said, never dropped)
  function tabShown() { var tabs = tabsOf(); return tabs.length ? tabNow(tabs) : ""; }
  function inTab(t) { t = t || ""; return (layout || []).filter(function (it) { return (it.tab || "") === t; }).length; }
  function roomWhy(n, t) {
    if (t === undefined) t = tabShown(); if (inTab(t) + (n || 1) <= MAX) return "";
    return (t || tabsOf().length ? "The tab “" + (t || "Main") + "” is full: it holds " + MAX + " tiles. Remove one, or show another tab." : "This page is full: it holds " + MAX + " tiles. Remove one, or add a tab.");
  }
  function here(o) { var tabs = tabsOf(), t = tabs.length ? tabNow(tabs) : ""; if (t) o.tab = t; else delete o.tab;
    if (NEXT && !o.at) { o.at = NEXT.a.slice(); if (NEXT.over) o.over = 1; else delete o.over; LAND = o.id; NEXT = null; }      // drawn or dropped at a place (piece 6)
    return o; }
  function askName(anchor, hint, ok, was, fn) {
    /*app<*/
    var inp = h("input", { type: "text", cls: "wg-tin", maxlength: "24", placeholder: hint, "aria-label": hint }); inp.value = was || "";
    var okB = h("button", { type: "button", cls: "btn wg-ok", text: ok }), no = h("button", { type: "button", cls: "btn", text: "Cancel" });
    var box = PORTAL.menu.card({ by: anchor, else: document.querySelector(".bar"), host: root, cls: "wg-mpop wg-tpop", label: hint, kids: [inp, h("div", { cls: "wg-prow" }, [no, okB])], out: function () { if (inp.value !== (was || "")) done(); else box.shut(); } });      // a press elsewhere keeps the name typed (observation 457)
    if (!box) return;
    function done() { var t = tabName(inp.value); box.shut(); if (t && t.toLowerCase() !== "main") fn(t); }
    okB.addEventListener("click", done); no.addEventListener("click", function () { box.shut(true); });
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") done(); }); inp.select();
    /*>app*/
  }
  // The tabs stand on a row of their own under the page's title and its tools, over the filters (observation 440: "Let's move tabs
  // as a row below the title. Below tabs will be filters"; it replaces "beside the title, on its row"). The strip is drawn over the
  // KPIs and moved up once the page stands; a page without a head keeps it over its KPIs. An earlier strip in the head is taken away
  // first. Plan step DT1 (observation 233): they stand there on the editing screen too.
  function tabRow(hm, row) {
    var tr = hm.querySelector(":scope > .xp-tabrow"); if (!tr) { tr = h("div", { cls: "xp-tabrow" }); hm.insertBefore(tr, row.nextSibling); }
    return tr;
  }
  function tabsUp(strip, grid) {
    Promise.resolve().then(function () {
      var r = grid.getRootNode && grid.getRootNode(), hm = r && r.querySelector && r.querySelector(".xp-headmain"); if (!hm) return;
      Array.prototype.forEach.call(hm.querySelectorAll(".wg-tabs"), function (x) { if (x !== strip) x.remove(); });
      if (!strip || !strip.isConnected) return;
      var row = hm.querySelector(".xp-titlerow");
      if (!row) { row = h("div", { cls: "xp-titlerow" }); var first = hm.firstElementChild; hm.insertBefore(row, first); if (first && !first.classList.contains("filters")) row.appendChild(first); }
      var tr = tabRow(hm, row); tr.insertBefore(strip, tr.firstChild);
      /*app<*/
      // a double click on the title renames the dashboard in place (step RN1, decision 2793), wherever its tabs may be renamed
      var t0 = row.querySelector(":scope > .xp-title"); if (t0 && !t0._ren && tabEd() && coreOk("dashname")) { t0._ren = 1; t0.title = "Double-click to rename"; t0.addEventListener("dblclick", function (e) { e.preventDefault(); titleRen(t0); }); }
      /*>app*/
    });
    return strip;
  }
  // Plan step DT1 (observation 233: "always provide tab options with a plus tab"; the side column of tabs deleted from the code): the
  // tabs beside the title do all the side column did. A click shows a tab; "+ Tab" adds one, also on a dashboard with no tab yet (then
  // "Main" stands alone before it); a double click or F2 renames; a drag, or Alt and an arrow, puts a tab elsewhere (Main stays first);
  // Delete removes it (its KPIs go back to Main); a right click opens the tab's menu; the arrows go from tab to tab; each tab says how
  // many tiles it holds. Who may change the page, on the editing screen and as it reads; every change is `tabDo`, one step of Undo.
  function tabEd() { return can; }
  function tabHeld() { return PORTAL.presenting(); }      // presented, its tabs are walked to and pressed, never changed (step FX20)
  function tabSay(t) { state.said = t; env.render(); }
  function tabRen(anchor, t) {
    /*app<*/
    if (!t) { tabSay("Main keeps its name."); return; }
    // in place on the tab itself, by the one rule of naming in place (step RN1, observation 302): Enter or a click away keeps, Escape
    // cancels; "Main" and a name in use are refused as before, one step of Undo through `tabDo`
    if (!PORTAL.inplace) return;
    // once the strip stands where it is moved after a drawing (`tabsUp`, a microtask): a first click that showed the tab drew it again,
    // and a field moved with its strip would lose its focus; the tab is then found as it stands now
    Promise.resolve().then(function () {
      var b = anchor && anchor.isConnected ? anchor : [].filter.call(root.querySelectorAll(".wg-tabs [role=tab]"), function (x) { return (x.getAttribute("data-tab") || "") === t; })[0];
      if (!b || root.querySelector("#wg-tab-name")) return;
      var said = "";
      PORTAL.inplace.edit(b, { was: t, max: 24, cls: "wg-tabin", id: "wg-tab-name", label: "Name of the tab",
        keep: function (n) { if (n.toLowerCase() === "main") { said = "Main keeps its name."; return false; } if (!tabDo("rename", t, n, "The tab is now “" + n + "”.")) { said = "A tab of that name is there already."; return false; } return true; },
        empty: function (w) { said = w; },
        done: function (kept) { if (said) tabSay(said); else if (!kept) env.render(); } });
    });
    /*>app*/
  }
  // a dashboard's title renamed where it stands, by the one rule of naming in place; what a name may be is the shell's (`dashRename`)
  function titleRen(t0) {
    /*app<*/
    var D = PORTAL.shell && PORTAL.shell.documents; if (tabHeld() || !PORTAL.inplace || !D || !D.dashRename || !t0.isConnected || root.querySelector("#wg-title-name")) return;
    var said = "";
    PORTAL.inplace.edit(t0, { was: t0.textContent, max: 60, cls: "wg-titlein", id: "wg-title-name", label: "Name of the dashboard",
      keep: function (v) { said = D.dashRename(view, v); if (said) return false; said = "The dashboard is now “" + v + "”."; return true; },
      empty: function (w) { said = w; },
      done: function (kept) { if (said) tabSay(said); else if (!kept) env.render(); } });
    /*>app*/
  }
  function tabDel(t) {
    /*app<*/
    if (!t) { tabSay("Main stays: every dashboard has it."); return; }
    tabDo("remove", t, null, "The tab “" + t + "” was removed. Its KPIs stand in Main.");
    /*>app*/
  }
  // a named tab one place to the left or right (`by` -1 or 1); Main stays first
  function tabStep(t, by) {
    /*app<*/
    var ns = tabsOf().filter(function (x) { return x; }), i = ns.indexOf(t), j = i + by;
    if (!t) { tabSay("Main stays first."); return; } if (i < 0 || j < 0 || j >= ns.length) return;
    ns.splice(j, 0, ns.splice(i, 1)[0]); LIVE.tabFocus = t;
    tabDo("order", ns, null, "The tab “" + t + "” was moved.");
    /*>app*/
  }
  // a tab dropped on another: before it, or after it where it was dropped on its right half (on Main: first of the named tabs)
  function tabDrop(t, on, after) {
    /*app<*/
    if (!t || t === on) return;
    var ns = tabsOf().filter(function (x) { return x && x !== t; }), i = on ? ns.indexOf(on) : -1;
    if (on && i < 0) return;
    ns.splice(on ? (after ? i + 1 : i) : 0, 0, t);
    if (ns.join("\n") === tabsOf().filter(function (x) { return x; }).join("\n")) return;
    tabDo("order", ns, null, "The tab “" + t + "” was moved.");
    /*>app*/
  }
  function tabMenu(b, t, x, y) {
    /*app<*/
    var ns = tabsOf().filter(function (q) { return q; }), i = ns.indexOf(t), on = (tabsOf().length ? tabNow(tabsOf()) : "") === t;
    PORTAL.menu.open({ by: b, at: { x: x, y: y }, host: root, cls: "wg-mmenu wg-tmenu", line: "wg-mi", label: "The tab " + (t || "Main"), rows: [
      on ? "" : { k: "open", t: "Show this tab", fn: function () { LIVE.tab[view] = t; env.render(); } },
      { k: "rename", t: "Rename", off: !t, fn: function () { tabRen(b, t); } },
      { k: "left", t: "Move left", off: !t || i <= 0, fn: function () { tabStep(t, -1); } },
      { k: "right", t: "Move right", off: !t || i < 0 || i >= ns.length - 1, fn: function () { tabStep(t, 1); } }, null,
      { k: "remove", cls: "wg-mx", bad: true, t: "Remove the tab", off: !t, fn: function () { tabDel(t); } }].filter(function (r) { return r !== ""; }) });
    /*>app*/
  }
  function tabHands(b, t, strip) {
    /*app<*/
    b.addEventListener("dblclick", function (e) { if (tabHeld() || !coreOk("dashname")) return; e.preventDefault(); e.stopPropagation(); tabRen(b, t); });      // Rename by a double click, a switch of Admin Control (step AF-A); its menu's Rename and F2 stay
    b.addEventListener("contextmenu", function (e) { if (tabHeld()) return; e.preventDefault(); e.stopPropagation(); tabMenu(b, t, e.clientX, e.clientY); });
    b.addEventListener("keydown", function (e) {
      var l = e.key === "ArrowLeft" || e.key === "ArrowUp", r = e.key === "ArrowRight" || e.key === "ArrowDown";
      if ((l || r) && !e.altKey) { e.preventDefault(); e.stopPropagation(); var all = Array.prototype.slice.call(strip.querySelectorAll("[role=tab]")), n = all[all.indexOf(b) + (l ? -1 : 1)]; if (n) n.focus(); return; }
      if (tabHeld()) return;                                           // presented: a tab is walked to and pressed, never changed (step FX20)
      if (e.key === "F2") { e.preventDefault(); e.stopPropagation(); tabRen(b, t); return; }
      if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); e.stopPropagation(); tabDel(t); return; }
      if (e.key === "ContextMenu" || (e.shiftKey && e.key === "F10")) { e.preventDefault(); e.stopPropagation(); var q = b.getBoundingClientRect(); tabMenu(b, t, q.left, q.bottom + 6); }
    });
    /*>app*/
  }
  function tabStrip(tabs, tnow) {
    var ed = tabEd();
    if (!tabs.length && !ed) return null;
    if (!tabs.length) tabs = [""];                                    // no named tab yet: Main alone, and "+ Tab" beside it
    var strip = h("div", { cls: "wg-tabs", role: "tablist", "aria-label": "Tabs of this page" });
    tabs.forEach(function (t) {
      var n = layout ? layout.filter(function (it) { return (it.tab || "") === t || (!t && tabs.length === 1); }).length : standardItems().length, on = t === (tnow || "");
      var b = h("button", { type: "button", role: "tab", cls: "wg-tab" + (on ? " on" : ""), "aria-selected": on ? "true" : "false", "data-tab": t, title: n === 1 ? "1 tile" : n + " tiles" }, [h("span", { text: t || "Main" })]);
      if (t) b.setAttribute("translate", "no");
      b.addEventListener("click", function () { if ((LIVE.tab[view] || "") === t || tabs.length === 1) return; LIVE.tab[view] = t; if (PORTAL.presenting()) stepLays(true); env.render(); });
      if (ed) tabHands(b, t, strip);
      strip.appendChild(b);
    });
    // a named tab is put elsewhere by the app's one drag (PORTAL.reorder, step EN10); dropped on Main it stands first of the named ones
    if (ed) PORTAL.reorder(strip, { of: "[role=tab]", key: function (b) { return b.getAttribute("data-tab"); }, keys: function (b) { var t = b.getAttribute("data-tab"); return t && !tabHeld() ? [t] : []; },
      aim: function (s) { return s.at.getAttribute("data-tab") ? s : { at: s.at, after: true }; }, land: function (keys, to, after) { tabDrop(keys[0], to, after); }, step: function (b, by) { tabStep(b.getAttribute("data-tab"), by); } });
    tabTools(strip, tabs, tnow);
    if (LIVE.tabFocus != null) { var ft = LIVE.tabFocus; LIVE.tabFocus = null; setTimeout(function () { var fb = strip.querySelector('[role=tab][data-tab="' + CSS.escape(ft) + '"]'); if (fb) fb.focus(); }, 0); }
    return strip;
  }
  function tabTools(strip, tabs, tnow) {
    /*app<*/
    if (!tabEd()) return;
    var add = h("button", { type: "button", cls: "wg-tab wg-tabadd", id: "wg-tabadd", title: "A new tab for this page" }, [h("span", { text: "+ Tab" })]);
    add.addEventListener("click", function (e) { e.stopPropagation(); askName(add, "Name of the new tab", "Add the tab", "", function (t) { if (!tabDo("add", t, null, "The tab “" + t + "” was added.")) tabSay(tabsOf().length >= TABS.MAX ? "A page holds up to " + TABS.MAX + " tabs." : "A tab of that name is there already."); }); });
    strip.appendChild(add);
    if (tnow) {
      var ren = h("button", { type: "button", cls: "wg-tabt", id: "wg-tabren", title: "Rename this tab", "aria-label": "Rename the tab " + tnow }, [X.icon(["M4 20h4l10-10-4-4L4 16z", "M13.5 6.5l4 4"])]);
      ren.addEventListener("click", function (e) { e.stopPropagation(); tabRen(ren, tnow); });
      var del = h("button", { type: "button", cls: "wg-tabt", id: "wg-tabdel", title: "Remove this tab: its KPIs go to Main", "aria-label": "Remove the tab " + tnow }, [X.icon(["M6 6l12 12", "M18 6L6 18"])]);
      del.addEventListener("click", function (e) { e.stopPropagation(); tabDel(tnow); });
      strip.appendChild(h("span", { cls: "wg-tabts" }, [ren, del]));
    }
    /*>app*/
  }
  // A free canvas (the owner chose "free-form canvas"): a tile stands where the reader put it, on the page's twelve columns
  // and on rows of one height, as wide and as high as they made it (`at`: column, row, columns wide, rows high). A page is a
  // free canvas once one of its tiles has a place; a tile without one stands after the others. Tiles never lie on each other:
  // what a moved tile lands on moves down. A tile is never lower than what it holds (a row grows), and a chart fills its tile.
  // What decides (a place kept, where a box lands, what a moved tile lands on, rows or canvas) is the rule of values PORTAL.places
  // (lib/widgets/places.js, plan step U4); this part measures the grid and draws.
  var ROWH = 56, SLACK = 8, seat = {}, PL = PORTAL.places;
  function atOf(a) { return PL.clean(a); }
  function isFree() { return PL.way(layout) === "canvas"; }
  function wide() { return window.innerWidth >= 1000; }
  // put one tile at a place: every tile showing keeps the place it has, and what the tile now lies on moves down
  // (piece 6) laid over: held Alt, or the strip's "Lay over", lays the tile over what is there; such a tile pushes nothing and is
  // pushed by nothing, until it is moved again without it
  function place(id, a, over) {
    /*app<*/
    HELD = id; if (!over && closes(layout[at(id)].tab)) {
      // a step up or down goes on past the next tile: a step that closing up gives back at once would move nothing
      var t = layout[at(id)].tab || "", s = seat[id], dy = a[1] - s[1], mates = layout.filter(function (it) { return seat[it.id] && (it.tab || "") === t && !it.hide; }), sat = mates.map(function (it) { return seat[it.id].join(); }).join("|");
      if (dy && Math.abs(dy) <= 1 && a[0] === s[0] && a[2] === s[2] && a[3] === s[3] && !layout[at(id)].over) for (var k = 1; k <= 48; k++) { var b = PL.clean([a[0], s[1] + dy * k, a[2], a[3]]), to = b ? shut(mates, id, b, seat) : null; if (!to) break; if (mates.map(function (it) { return to[it.id].join(); }).join("|") !== sat) { a = b; break; } }
      layout.forEach(function (it) { if (seat[it.id]) it.at = it.id === id ? a : seat[it.id]; }); delete layout[at(id)].over; return; }      // the others close up round it as it is kept (`closeUp`)
    var now = PL.settle(layout.filter(function (it) { return seat[it.id]; }).map(function (it) { return { id: it.id, at: it.id === id ? a : seat[it.id], over: it.over }; }), id, a, over), by = {};
    now.forEach(function (o) { by[o.id] = o; });
    layout.forEach(function (it) { var o = by[it.id]; if (!o) return; it.at = o.at; if (o.over) it.over = 1; else delete it.over; });
    /*>app*/
  }
  // ---- the tiles close up by themselves (step FX23; the owner's observation 490: "The space should be adjusted by the system", chosen
  // "Always, by itself"). After an act of the person that makes a tile larger or smaller, moves, deletes, adds, hides or shows one, or
  // brings one by a copy, the other tiles of its tab close up at once by the one rule PORTAL.places (`close` where tiles have places,
  // `fill` in rows); the tile in hand (`HELD`) keeps the place it was given. Every act passes here: its step of Undo says how the tiles
  // stood (`closeMark`, asked by `pushUndo`), what it keeps (`saveNow`) compares, so one Undo takes back the whole. Never as a dashboard
  // opens, as a view or a look is put on, or as the page's own arrangement comes back; not where Free canvas was chosen under Layout
  // (`free`, kept with the view) or a tab has a zone, which are laid by hand; in rows not on a phone, which has one column.
  var HELD = "", DROP = null, CLOSE0 = null, GLIDE = null, SHUT = null;      // `DROP`: where the hand let the tile go, on the grid
  function onGrid(n) { var r = n.getBoundingClientRect(), g = GRID.getBoundingClientRect(); return [r.left - g.left, r.top - g.top]; }
  function laidFree() { return !!(mvSt && mvSt.free); }
  function closes(t) { return !laidFree() && !(layout || []).some(function (it) { return it.zn && (it.tab || "") === (t || ""); }); }
  function widthOf(it) { var s = STDBY[it.id]; return +String(it.size || (s && s.size) || "w12").slice(1) || 12; }
  function closeMark() {
    /*app<*/
    HELD = ""; DROP = null; CLOSE0 = { cur: cur, look: mvSt && mvSt.looks && PORTAL.looks ? PORTAL.looks.inHand(mvSt.looks) : "", way: PL.way(layout), t: (layout || []).map(function (it) { var a = it.at || seat[it.id]; return { id: it.id, tab: it.tab || "", hide: !!it.hide, over: !!it.over, w: widthOf(it), at: a ? a.slice() : null }; }) };
    /*>app*/
  }
  // as wide as the page and no chart (a head, a section, a block): nothing passes it; a plain sentence (words with no heading) is passed as a chart is
  function full(it, w) { var k = LOOKS.kind(it); if (it.kind === "text") return w >= 12 && ((it.ob || {}).paras || []).some(function (p) { return p.r === "h"; }); return w >= 12 && (k === "std" || (it.type === "kpi" && !!it.kind && k !== "lchart")); }
  function shut(now, me, a, P) { var to = {}; PL.close(now.map(function (it) { return { id: it.id, at: P[it.id], over: it.over, wide: full(it, P[it.id][2]) }; }), me, a).forEach(function (o) { to[o.id] = o.at; }); return to; }
  function closeUp() {
    /*app<*/
    if (!CLOSE0) return; var was = CLOSE0, held = HELD, free = isFree(), by = {}; CLOSE0 = GLIDE = SHUT = null; HELD = "";
    var some = Array.isArray(held);                                  // several moved together (step PC1b): each keeps the place it was given
    if (held && free && (some || at(held) >= 0)) SHUT = { id: held, low: some ? 0 : by0(was, held) };
    if (!layout || was.cur !== cur || was.look !== (mvSt && mvSt.looks && PORTAL.looks ? PORTAL.looks.inHand(mvSt.looks) : "") || (was.way !== PL.way(layout) && !held) || (!free && !wide()) || isStandard()) return;
    was.t.forEach(function (o) { by[o.id] = o; });
    var tabs = {}; was.t.concat(layout).forEach(function (o) { tabs[o.tab || ""] = 1; });
    Object.keys(tabs).forEach(function (t) {
      if (!closes(t)) return;
      function here1(o) { return (o.tab || "") === t && !o.hide; }
      function was1(o) { return o.tab === from && !o.hide; }
      function sig(o) { return o.id + (o.over ? "o" : "") + ":" + (free && o.at ? o.at.join() : o.w || widthOf(o)); }
      var now = layout.filter(here1), from = now.length && by[now[0].id] && !was.t.some(here1) ? by[now[0].id].tab : t;      // a tab given another name is the same tab
      var old = was.t.filter(was1), news = now.filter(function (it) { return !by[it.id] || !was1(by[it.id]) || sig(it) !== sig(by[it.id]); });
      if (!now.length || (!news.length && now.length === old.length && now.every(function (it, i) { return it.id === old[i].id; }))) return;
      var me = some ? held.filter(function (id) { return now.some(function (it) { return it.id === id; }); }) : held && now.some(function (it) { return it.id === held; }) ? held : news.length === 1 && (news[0].at || !free) ? news[0].id : "";
      if (!free) {
        var order = PL.fill(now.map(function (it) { var w = widthOf(it); return { id: it.id, w: w, wide: full(it, w) }; }), me), of = {}, i = 0; now.forEach(function (it) { of[it.id] = it; });
        layout = layout.map(function (it) { return here1(it) ? of[order[i++]] : it; });
      } else {
        var S = seatsOf(now.map(function (it) { return [it, "w" + widthOf(it)]; })), a = me ? S[me] : null, to;
        if (some) { a = {}; me.forEach(function (id) { a[id] = S[id]; if (by[id] && was1(by[id]) && by[id].at) S[id] = by[id].at; }); }
        else if (me && by[me] && was1(by[me]) && by[me].at) S[me] = by[me].at; to = shut(now, me, a, S); if (me && (!some || me.length)) SHUT = { id: me, now: now, a: a, P: S, low: some ? 0 : by0(was, me) };
        now.forEach(function (it) { if (to[it.id]) it.at = to[it.id]; });
      }
      if (GRID && GRID.isConnected) { GLIDE = {}; Array.prototype.forEach.call(GRID.querySelectorAll(":scope > [data-wg]"), function (n) { var id = n.getAttribute("data-wg"); GLIDE[id] = id === held ? DROP : onGrid(n); }); }
    });
    /*>app*/
  }
  // the height a tile had before the act (0: it is new)
  function by0(was, id) { var o = was.t.filter(function (x) { return x.id === id; })[0]; return o && o.at ? o.at[3] : 0; }
  // A tile is as high as it was made, and never lower than what it holds: made lower than that, its rows would grow and every other tile
  // in them with it. So the tile in hand, drawn, takes the rows it needs, the others closed up round that. -> whether it was too low, with
  // the words where the person had made it lower
  function fits1() {
    /*app<*/
    if (SHUT && Array.isArray(SHUT.id)) return fitsAll();
    var W = SHUT, n = W && GRID && GRID.isConnected && GRID.classList.contains("wg-free") ? GRID.querySelector(':scope > [data-wg="' + W.id + '"]') : null, it = n ? layout[at(W.id)] : null; SHUT = null; if (!it || !it.at) return "";
    var G = geoOf(GRID), st = n.style.alignSelf; n.style.alignSelf = "start"; var need = Math.min(40, Math.ceil((n.offsetHeight + G.rg - SLACK) / (ROWH + G.rg) * G.f) / G.f); n.style.alignSelf = st;
    if (need <= it.at[3]) return "";
    var said = it.at[3] < W.low ? "A tile is never lower than what it holds." : " ", b = it.at.slice(); b[3] = need;
    if (W.now) { W.a = [W.a[0], W.a[1], W.a[2], need]; var to = shut(W.now, W.id, W.a, W.P); layout.forEach(function (o) { if (to[o.id]) o.at = to[o.id]; }); }
    else { place(W.id, b, !!it.over); HELD = ""; }
    return said;
    /*>app*/
  }
  // the same for several moved or sized together (step PC1b): each takes the rows it needs, the others closed up round them
  function fitsAll() {
    var W = SHUT, low = false; SHUT = null; if (!GRID || !GRID.isConnected || !GRID.classList.contains("wg-free")) return ""; var G = geoOf(GRID), to = {};
    W.id.forEach(function (id) { var n = GRID.querySelector(':scope > [data-wg="' + id + '"]'), it = layout[at(id)]; if (!n || !it || !it.at) return; var st = n.style.alignSelf; n.style.alignSelf = "start"; var need = Math.min(40, Math.ceil((n.offsetHeight + G.rg - SLACK) / (ROWH + G.rg) * G.f) / G.f); n.style.alignSelf = st;
      to[id] = it.at.slice(); if (need > it.at[3]) { to[id][3] = need; low = true; if (W.a && W.a[id]) W.a[id] = [W.a[id][0], W.a[id][1], W.a[id][2], need]; } });
    if (!low) return ""; if (W.now) { var at2 = shut(W.now, W.id, W.a, W.P); layout.forEach(function (o) { if (at2[o.id]) o.at = at2[o.id]; }); } else { placeMany(to); HELD = ""; }
    return " ";
  }
  // a tile brought into view, clear of the bars at the head and the foot (`gone`: only where nothing of it shows)
  function seen(id, gone) {
    /*app<*/
    setTimeout(function () {                                          // once the charts have taken their tiles' heights
      var n = GRID && GRID.querySelector(':scope > [data-wg="' + id + '"]'), r = n && n.getClientRects().length ? n.getBoundingClientRect() : null, H = window.innerHeight; if (!r || (gone ? r.bottom > 64 && r.top < H - 128 : r.top >= 64 && r.bottom <= H - 128)) return;
      n.scrollIntoView({ block: r.height < H - 256 ? "center" : "start", behavior: calmNow() ? "auto" : "smooth" });
    }, 30);
    /*>app*/
  }
  // what closed up moves there in view, from where it stood (the house's motion: at once where the person asked for less)
  function glide() {
    /*app<*/
    var W = GLIDE; GLIDE = null; if (!W || !GRID || !GRID.isConnected || !GRID.animate || calmNow()) return;
    var cs = getComputedStyle(GRID), ms = parseFloat(cs.getPropertyValue("--du-360")) || 0, moved = false;
    Array.prototype.map.call(GRID.querySelectorAll(":scope > [data-wg]"), function (n) { var p = W[n.getAttribute("data-wg")], q = p ? onGrid(n) : null; return p ? [n, p[0] - q[0], p[1] - q[1]] : null; }).forEach(function (m) {      // read first, then moved
      if (!m || Math.abs(m[1]) + Math.abs(m[2]) < 2) return; moved = true;
      m[0].animate([{ translate: m[1] + "px " + m[2] + "px" }, { translate: "0px 0px" }], { duration: ms, easing: cs.getPropertyValue("--ease").trim() || "ease" });
    });
    if (moved) joinGo(ms + 60);
    /*>app*/
  }
  // from rows to a free canvas: every tile showing takes the place it has on the screen; and back: the tiles in reading order
  function toFree(grid) {
    /*app<*/
    var map = freeMap(grid);
    apply(function () { if (!isFree()) layout = PL.toCanvas(layout, map); mvSt = mvWith({ free: 1 }); }, "This page is a free canvas now: drag a tile to any place, and its handles to any size.");
    /*>app*/
  }
  // where every tile showing stands on the screen, as places of a free canvas
  function freeMap(grid) {
    var g = grid.getBoundingClientRect(), gap = parseFloat(getComputedStyle(grid).columnGap) || 16, cw = (g.width - 11 * gap) / 12, lines = {}, map = {};
    Array.prototype.forEach.call(grid.querySelectorAll(".wg"), function (n) { var r = n.getBoundingClientRect(), k = Math.round(r.top); (lines[k] = lines[k] || []).push({ id: n.getAttribute("data-wg"), r: r }); });
    var row = 1;
    Object.keys(lines).map(Number).sort(function (a, b) { return a - b; }).forEach(function (k) {
      var hh = 1; lines[k].forEach(function (t) { hh = Math.max(hh, Math.min(40, Math.ceil((t.r.height + gap - SLACK) / (ROWH + gap)))); });
      lines[k].forEach(function (t) { var w = Math.max(2, Math.min(12, Math.round((t.r.width + gap) / (cw + gap)))), c = Math.max(1, Math.min(13 - w, Math.round((t.r.left - g.left) / (cw + gap)) + 1)); map[t.id] = [c, row, w, hh]; });
      row += hh;
    });
    return map;
  }
  function toRows() {
    /*app<*/
    apply(function () { layout = PL.toRows(layout, seat); mvSt = mvWith({ free: null }); }, "The tiles stand in rows again, in the order they had on the canvas.");
    /*>app*/
  }
  function laySet(v) {
    /*app<*/
    var grid = root.querySelector(".wg-grid"); if ((v === "free" ? laidFree() && isFree() : !isFree()) || !grid) return;
    if (v === "free") toFree(grid); else toRows();
    /*>app*/
  }
  // the lines of a grid: where each of its row tracks starts (tracks past the last one are of one height), its column pitch and fineness
  function geoOf(grid) {
    var g = grid.getBoundingClientRect(), cs = getComputedStyle(grid), gap = parseFloat(cs.columnGap) || 16, rg = parseFloat(cs.rowGap) || gap, free = grid.classList.contains("wg-free"), f = grid.classList.contains("wg-fine") ? PL.FINE : 1, tr = free ? String(cs.gridTemplateRows).split(" ").map(parseFloat).filter(isFinite) : [], st = [], acc = 0, i;
    for (i = 0; i < tr.length + 80 * f; i++) { st.push(acc); acc += (i < tr.length ? tr[i] : (ROWH + rg) / f - rg) + rg; }
    return { g: g, gap: gap, rg: rg, cw: (g.width - 11 * gap) / 12, pitch: (g.width + gap) / 12, st: st, f: f, rowh: ROWH };
  }
  function rowAt(G, y) { var best = 0, i; for (i = 1; i < G.st.length; i++) if (Math.abs(G.st[i] - y) < Math.abs(G.st[best] - y)) best = i; return best / G.f + 1; }
  function rowIn(G, y) { var i = 0; while (i + 1 < G.st.length && G.st[i + 1] <= y) i++; return Math.floor(i / G.f) + 1; }
  function colIn(G, x) { return Math.max(1, Math.min(12, Math.floor((x - G.g.left) / (G.cw + G.gap)) + 1)); }
  // a tile of a free canvas: its grip moves it to any place, its corner gives it any size
  function freeArrange(node, it, grid) {
    /*app<*/
    var G = null, ghost = null, to = null, mode = "", off = null;
    function geo() { return geoOf(grid); }
    function rowNear(y) { return rowAt(G, y); }
    function begin(e, m) {
      if (e.button) return; e.preventDefault(); e.stopPropagation(); try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) {}
      var r = node.getBoundingClientRect(); G = geo(); mode = m; off = { x: e.clientX, y: e.clientY, dx: e.clientX - r.left, dy: e.clientY - r.top, l: r.left }; to = seat[it.id].slice();
      ghost = h("div", { cls: "wg-ghost", "aria-hidden": "true" }); show(); grid.appendChild(ghost); grid.classList.add("wg-placing"); node.classList.add(m === "move" ? "wg-lift" : "wg-sizing");
    }
    function show() { var sp = PL.span(to, G.f); ghost.style.gridColumn = sp.col; ghost.style.gridRow = sp.row; }
    function moved(e) {
      if (!mode) return;
      if (mode === "move") {
        node.style.transform = "translate(" + (e.clientX - off.x) + "px," + (e.clientY - off.y) + "px)";
        to[0] = Math.max(1, Math.min(13 - to[2], Math.round((e.clientX - off.dx - G.g.left) / (G.cw + G.gap)) + 1)); to[1] = Math.min(400, rowNear(e.clientY - off.dy - G.g.top));
      } else {
        to[2] = Math.max(2, Math.min(13 - to[0], Math.round((e.clientX - off.l + G.gap) / (G.cw + G.gap)))); to[3] = Math.max(1, Math.min(40, rowNear(e.clientY - G.g.top + G.gap) - to[1]));
      }
      show(); marksAt(it.id, to, G, boxesBut(it.id, G));
    }
    function end(keepIt, e) {
      if (!mode) return; var was = seat[it.id], a = to, ov = !!(e && e.altKey), drop = mode === "move" ? onGrid(node) : null; mode = ""; node.style.transform = ""; node.classList.remove("wg-lift", "wg-sizing"); grid.classList.remove("wg-placing"); if (ghost) ghost.remove(); ghost = null; guidesOff();
      if (keepIt && (a.join() !== was.join() || ov !== !!it.over)) apply(function () { DROP = drop; place(it.id, a, ov); }, ov ? "Laid over what is there." : "Kept where you put it.");
    }
    Array.prototype.forEach.call(node.querySelectorAll(".wg-grip, .wg-qgrip"), function (gr) {
      gr.classList.add("wg-fgrip");
      gr.addEventListener("pointerdown", function (e) { begin(e, "move"); }); gr.addEventListener("pointermove", moved); gr.addEventListener("pointerup", function (e) { end(true, e); }); gr.addEventListener("pointercancel", function () { end(false); });
    });
    var corner = h("i", { cls: "wg-corner", title: "Drag to any size", "aria-hidden": "true" });
    corner.addEventListener("pointerdown", function (e) { begin(e, "size"); }); corner.addEventListener("pointermove", moved); corner.addEventListener("pointerup", function (e) { end(true, e); }); corner.addEventListener("pointercancel", function () { end(false); });
    node.appendChild(corner);
    /*>app*/
  }
  // on a free canvas a chart takes the height its tile has left
  function fill(grid) { PORTAL.dashfit.fill(grid); }      // the app's and a downloaded file's one rule (step FX12)
  function readAll() { try { var a = JSON.parse(localStorage.getItem(KEY) || "{}"); return a && typeof a === "object" ? a : {}; } catch (e) { return {}; } }
  // The tiles a dashboard left as built is shown with (step HF9, point F408; decision 10036), under a name of its own that is read as that dashboard opens
  // alone: among the arrangements (`portal.widgets`) every step on a slide read them again
  var BUILT = "portal.built." + view, B0AS = "";
  function builtRead() { try { var b = JSON.parse(localStorage.getItem(BUILT) || "null"); return b && Array.isArray(b.items) ? b : null; } catch (e) { return null; } }
  function sigOf(items) { var s = JSON.stringify(items), h = 5381; for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return s.length + "." + h.toString(36); }
  function builtKeep() { try { if (!views.length && SEED.length) localStorage.setItem(BUILT, JSON.stringify({ items: standardItems(), seen: ids() })); else if (views.some(function (v) { return v.ab; }) && (B0AS || (builtRead() || {}).as) === sigOf(views.filter(function (v) { return v.ab; })[0].items)) return;      // it stands as it was built, no hand on it: what it was built with stays remembered
    else if (localStorage.getItem(BUILT) != null) localStorage.removeItem(BUILT); } catch (e) {} }
  // What a page opens with: its standard tiles (drawn by the page's own code) by their ids, then its opening set of chart tiles
  // (`SEED`, plan step OT1): the descriptions a page made from a file was built with, each an ordinary chart tile.
  function standardItems() { return ORD.map(function (id) { return STDBY[id] ? { id: id } : copy(SEEDBY[id]); }); }
  function copy(x) { return JSON.parse(JSON.stringify(x)); }
  function ids() { return ORD.slice(); }
  // ---- one single logic for every tile (plan step OT1; the owner's observation 245: "Whether a tile is created via uploading a file or
  // whether it is created by the user by adding a tile doesn't matter... There should be one single logic"; chosen: "Made as ordinary
  // charts"). `seedOf(s)`: an entry of the opening set as the chart tile it is (its id, its name for a title, its width); an id a
  // description cannot carry is given a short one that never changes (`SEEDAS` leads there from the id it had).
  function seedOf(s) {
    var d = {}; Object.keys(s.kpi).forEach(function (k) { d[k] = s.kpi[k]; }); d.type = "kpi"; if (!d.title) d.title = s.name; if (!d.size && s.size) d.size = s.size;
    d.id = String(s.id); if (!/^[\w-]{1,40}$/.test(d.id)) { var hsh = 5381, i; for (i = 0; i < d.id.length; i++) hsh = ((hsh * 33) ^ d.id.charCodeAt(i)) >>> 0; SEEDAS[d.id] = "s" + hsh.toString(36); d.id = SEEDAS[d.id]; }
    return clean(d);
  }
  function seedId(id) { id = String(id == null ? "" : id); return has(SEEDBY, id) ? id : has(SEEDAS, id) && has(SEEDBY, SEEDAS[id]) ? SEEDAS[id] : ""; }
  // the chart a file made, by its id (a tile named by its id before OT1: on another dashboard, a slide, a home's block), or null
  function seedDesc(id) { var k = seedId(id); if (!k) return null; var d = clean(copy(SEEDBY[k])); delete d.tab; delete d.at; delete d.over; return MEAS[d.m] && !fits(d) ? d : null; }
  // what a chart is besides where it stands and how its tile looks: two tiles with the same words here are the same chart
  var SEEDOWN = ["id", "tab", "at", "over", "size", "hide", "memo", "shows", "se", "pk", "fx", "title", "hpx", "wn", "wo"];
  function seedSig(d) { var o = clean(copy(d)); SEEDOWN.forEach(function (f) { delete o[f]; }); return JSON.stringify(o); }
  // is this tile a chart its file made, changed since (its three dots then say "Back to the chart as designed")?
  function seedMine(it) {
    var k = it && it.type === "kpi" && !it.kind ? seedId(it.id) : ""; if (!k) return false;
    try { if (SEEDJ[k] === undefined) SEEDJ[k] = JSON.stringify(SEEDBY[k]); if (JSON.stringify(it) === SEEDJ[k]) return false;      // untouched: the same words, nothing to clean and compare
      return seedSig(it) !== (SEEDSG[k] || (SEEDSG[k] = seedSig(SEEDBY[k]))); } catch (e) { return false; }
  }
  // the chart as its file made it, standing where the tile stands (its place, width, note, title, look and steps are the tile's own)
  function seedBack(was) { var d = copy(SEEDBY[seedId(was.id)]); SEEDOWN.forEach(function (f) { if (f === "id") return; if (was[f] != null) d[f] = was[f]; else delete d[f]; }); return clean(d); }
  // a tile kept before OT1 as the page's standard one ({ id } with its width, note, tab, place, look, steps, the form chosen `as` and
  // the change of its head `kd`, plan step FT2), converted once: the same chart as a description, looking the same
  function seedTake(it) {
    var s = SEEDBY[seedId(it.id)], d = null, size = WS.indexOf(it.size) >= 0 ? it.size : s.size;
    if (it.kd && typeof it.kd === "object") { try { d = clean(Object.assign({}, copy(it.kd), { id: s.id, type: "kpi", title: s.title, size: size })); } catch (e) { d = null; } if (d && (!MEAS[d.m] || fits(d))) d = null; }
    if (!d && it.as) { try { d = asForm(Object.assign(copy(s), { size: size }), String(it.as)); } catch (e) { d = null; } }
    if (!d) d = copy(s);
    d.id = s.id; d.size = size; ["memo", "tab", "at", "over", "fx", "hide", "shows", "se", "pk", "wn", "wo"].forEach(function (f) { if (it[f] != null) d[f] = it[f]; });
    return clean(d);
  }
  // What was kept, brought up to date: a standard KPI that no longer exists is dropped, one that is new since the reader's
  // last visit is added after the standard KPI before it, and a reader's own KPI is cleaned. Anything unreadable is left out.
  function tidy(raw, seenList) {
    var seen = {}, used = {}, items = [];
    (Array.isArray(seenList) ? seenList : []).forEach(function (id) { seen[id] = 1; });
    (Array.isArray(raw) ? raw : []).slice(0, MAX * (TABS.MAX + 1)).forEach(function (it) {      // up to MAX on each tab, Main and the named ones (step NF5)
      if (!it || typeof it !== "object") return;
      if (it.type === "far") { var fr = foreign(it); if (fr && !used[fr.id] && !STDBY[fr.id]) { used[fr.id] = 1; items.push(fr); } return; }
      if (it.type === "kpi") { var d = clean(it); if (!used[d.id] && !STDBY[d.id]) { used[d.id] = 1; items.push(d); } return; }
      var sk = seedId(it.id); if (sk) { if (!used[sk]) { used[sk] = 1; items.push(seedTake(it)); CONV = true; } return; }      // kept before plan step OT1: converted once
      if (STDBY[it.id] && !used[it.id]) { used[it.id] = 1; var s = { id: it.id }; if (WS.indexOf(it.size) >= 0) s.size = it.size; if (it.memo) s.memo = String(it.memo).replace(/\s+/g, " ").trim().slice(0, 400); if (tabName(it.tab)) s.tab = tabName(it.tab); if (atOf(it.at)) s.at = atOf(it.at); if (it.over && s.at) s.over = 1; if (it.as && FORMS.some(function (f) { return f[0] === it.as; })) s.as = String(it.as); if (fxClean(it.fx)) s.fx = fxClean(it.fx); if (it.hide) s.hide = 1; if (DS.shows(it.shows)) { s.shows = DS.shows(it.shows); var se1 = DS.enter(it.se); if (se1) s.se = se1; var pk1 = PORTAL.canvas && PORTAL.canvas.partClean ? PORTAL.canvas.partClean(it.pk, s.shows) : null; if (pk1) s.pk = pk1; }
        wearIn(winKeep(s, it, true), it, true); items.push(s); }      // what it wears, as any tile (F682)      // the parts a step points at (plan step ST2)
    });
    var ALL = ORD.map(function (id) { return STDBY[id] || SEEDBY[id]; });      // new since the reader's last visit (a standard tile of the page, or a chart a newer file brought): added once, after the one before it
    ALL.forEach(function (s, i) {
      if (seen[s.id] || used[s.id]) return; if (Object.keys(SEEDAS).some(function (k) { return SEEDAS[k] === s.id && seen[k]; })) return;
      var at = 0; for (var j = i - 1; j >= 0 && !at; j--) items.forEach(function (it, x) { if (it.id === ALL[j].id) at = x + 1; });
      items.splice(at, 0, STDBY[s.id] ? { id: s.id } : copy(s)); used[s.id] = 1;
    });
    return items.slice(0, MAX * (TABS.MAX + 1));
  }
  function named(n, skip) { return PORTAL.sviews.named(views.map(function (v) { return v.name; }), n, skip); }      // a view's name: one line, short, not "Standard", not one already used (one rule with a slide's views, plan step U9)
  function vid() { return "v" + (Math.random().toString(36) + "aaaaaaa").slice(2, 9).replace(/[^a-z0-9]/g, "a"); }
  function fOf(f) { return PORTAL.sviews.fOf(f); }                  // a filter as a view keeps it (one rule with a slide's views)
  function svb() { return PORTAL.saved && PORTAL.saved.board ? PORTAL.saved.board[view] || null : null; }      // this page's filters: { key, now, set(saved), redraw }
  function fNow() { var sb = svb(); return sb ? fOf(sb.now) : null; }      // the filters as they stand, as a view keeps them: also in a downloaded file, where a step's view is walked (WF3)
  // what a kept view (`v`) holds beside its tiles, read onto `o`
  function viewIn(o, v) {
    if (TABS.clean(v.tabs)) o.tabs = TABS.clean(v.tabs);
    if (DS.strip(v.steps)) o.steps = DS.strip(v.steps);
    if (DL.clean(v.th)) o.th = DL.clean(v.th);
    if (v.mv && PORTAL.dmove && PORTAL.dmove.more) { var mv0 = PORTAL.dmove.more(v.mv, o.items); if (mv0) o.mv = mv0; }
    if (Array.isArray(v.shown)) o.shown = v.shown.filter(function (x) { return typeof x === "string"; }).slice(0, 40);
    if (v.st) { o.st = 1; o.f = fOf(v.f); o.tab = tabName(v.tab); }
    var ct0 = ctlCt(v.ct); if (ct0) o.ct = ct0;                     // where its controllers stood (plan step CT1)
    if (v.ab) { o.ab = 1; o.was = sigOf(v.items); }                                              // the tiles as they were built, kept when a newer file lost a column (step HF9, point F408)
    var vs0 = PORTAL.sviews.stand(v.vs); if (vs0) o.vs = vs0;      // where its tiles stood (step SV2)
    return o;
  }
  // the views a kept record holds, read into `views`, `cur` and `star` -> whether something of it is written otherwise today
  function viewsIn(k) {
    var moved = false;
    var list = Array.isArray(k.views) ? k.views : Array.isArray(k.items) ? [{ name: "My view", items: k.items, seen: k.seen }] : [], used = {};
    list.slice(0, NVIEW).forEach(function (v) {
      if (!v || typeof v !== "object" || !Array.isArray(v.items)) return;
      var o = viewIn({ id: /^[a-z0-9]{4,12}$/.test(String(v.id)) && !used[v.id] ? v.id : vid(), name: named(v.name), items: tidy(v.items, v.seen) }, v); used[o.id] = 1;
      if ("cmp" in v) moved = true;      // a comparison a browser kept before Compare was deleted (plan step U18): written again without it
      views.push(o);
    });
    if (k.v >= 3) views.forEach(function (v, i) { if (k.star === v.id) cur = i; });
    else views.forEach(function (v, i) { if (cur < 0 && (k.cur === v.name || !Array.isArray(k.views))) cur = i; });      // kept before the star: the view that showed last opens the page
    star = cur >= 0 ? views[cur].id : "";
    return moved;
  }
  function init(shown) {
    views = []; cur = -1; star = "";
    if (env.kept && typeof env.kept === "object") { layout = tidy(env.kept.items, env.kept.seen); tabOrd = TABS.clean(env.kept.tabs); stepSt = DS.strip(env.kept.steps); wearK = DL.clean(env.kept.th); mvSt = MV(env.kept.mv); return; }      // a downloaded page: the arrangement it was saved with
    var k = canV ? readAll()[view] : null, moved = false, BM = PORTAL.shell && PORTAL.shell.bookmarks;
    if (k && typeof k === "object") moved = viewsIn(k);
    if (canV) farStood(k);                                            // what stands, for what another tab of the browser keeps of it later (step HF13)
    // bookmarks kept before views and bookmarks became one thing: each is a view of its page now, under the same id (a slide's link to it holds)
    if (canV && BM && BM.legacy) BM.legacy(view).forEach(function (b) { if (views.length >= NVIEW) return; views.push({ id: b.id, name: named(b.name), items: standardItems(), st: 1, f: fOf(b.now), tab: tabName(b.tab) }); moved = true; });
    // A dashboard left as built keeps the promise an arranged one keeps (step HF9, point F408; decision 10036). Built at once, it has no tiles of its own:
    // they are made anew from the data's columns at every opening, so a newer file with a column renamed or gone gave every chart of that column another
    // column under a new title, in silence. The tiles it was last shown with are remembered (`builtKeep`); where one of them reads a column this data
    // no longer holds, they become its arrangement ("As it was built"): each tile stays and says that its measure is not in this data, what the newer
    // file brought is added once, as on an arranged one, and Standard in Saved views builds it anew
    // The tiles first remembered stay remembered while no hand has touched that arrangement (`as`: how it was last kept, in short): a column that comes back
    // wakes its tiles (its key is its own still, PORTAL.ingest.page.align), and with every column of them back the dashboard is the one left as built again
    var B0 = canV ? builtRead() : null, AB = views.filter(function (v) { return v.ab; })[0], free = !!(B0 && AB && B0.as && B0.as === AB.was) && !["st", "tabs", "steps", "th", "mv", "ct", "vs", "shown"].some(function (k) { return AB[k]; }); if (AB) delete AB.was;      // what was saved in it (step SV2), its tabs, steps or theme are a hand on it too
    if (B0 && (!views.length || free)) {
      var was = tidy(B0.items, B0.seen), lost = was.filter(function (it) { return it.type === "kpi" && / is not in this data\.$/.test(fits(it) || ""); }), as = lost.length ? sigOf(free ? AB.items : was) : "";
      if (free && !lost.length) { var x9 = views.indexOf(AB); views.splice(x9, 1); if (star === AB.id) star = ""; cur = cur === x9 ? -1 : cur > x9 ? cur - 1 : cur; moved = true; if (LIVE.stayed) LIVE.stayed[view] = 0;
        state.said = "What its tiles show is in this data again: the dashboard is as it was built."; }
      else if (free) { if (as !== B0.as) moved = true; }      // what another file brought in between stays, and says so once its column is gone
      else if (lost.length) { views.push({ id: vid(), name: named("As it was built"), items: was, ab: 1 }); cur = 0; star = views[0].id; moved = true;
        state.said = (lost.length === 1 ? "The data no longer holds what one tile shows" : "The data no longer holds what " + lost.length + " tiles show") + ": the dashboard stays as it was built, and " + (lost.length === 1 ? "it says" : "they say") + " so. Standard in Saved views builds it anew."; (LIVE.stayed = LIVE.stayed || {})[view] = state.said; }
      if (as && as !== B0.as) { B0.as = as; try { localStorage.setItem(BUILT, JSON.stringify({ items: B0.items, seen: B0.seen, as: as })); } catch (e) {} }
      B0AS = as;
    }
    var go = canV && BM && BM.engine ? BM.engine(view) : null;      // a view chosen from another page (a slide's link): it opens instead of the starred one
    if (go && go.vid) views.forEach(function (v, i) { if (v.id === go.vid) cur = i; });
    if (cur >= 0 && views[cur].ab) (LIVE.stayed = LIVE.stayed || {})[view] = LIVE.stayed[view] || 1; else if (LIVE.stayed && !moved) LIVE.stayed[view] = 0;      // what stands is what was built before, not what would be built now: the note "Built at once" stays away
    layout = cur >= 0 ? copy(views[cur].items) : standardItems(); tabOrd = cur >= 0 && views[cur].tabs ? views[cur].tabs.slice() : null; stepSt = cur >= 0 ? DS.strip(views[cur].steps) : null; wearK = cur >= 0 ? DL.clean(views[cur].th) : ""; mvSt = cur >= 0 ? MV(views[cur].mv) : null;
    if (cur >= 0) {
      var v0 = views[cur]; LIVE.shown[view] = v0.shown ? v0.shown.slice() : null;
      if (v0.st) { if (v0.tab && LIVE.tab[view] === undefined) LIVE.tab[view] = v0.tab; }
      if (v0.ct && !(LIVE.ctl && LIVE.ctl[view])) ctlView(v0);      // the view the page opens with puts its controllers where it kept them (plan step CT1)
    }
    if (cur >= 0 && !LIVE.opened[view]) standPut(views[cur].vs);      // and its tiles where they stood (step SV2)
    LIVE.opened[view] = 1;
    if (CONV) { CONV = false; moved = true; }      // tiles kept before plan step OT1 were converted: written again as ordinary charts
    var waiting = k && typeof k === "object" && Array.isArray(k.inbox) ? k.inbox : LIVE.inbox[view]; delete LIVE.inbox[view];
    if (waiting && waiting.length && !shown) { LIVE.inbox[view] = waiting; if (moved) persist(); }      // it comes in when the dashboard shows
    else if (waiting && waiting.length) { takeIn(waiting); if (!views.length) persist(); } else if (moved) persist();
    else if (canV && !views.length && SEED.length && JSON.stringify((B0 || {}).items || null) !== JSON.stringify(standardItems())) builtKeep();      // left as built: the tiles it is shown with are remembered (F408)
    REMW = !!(stepSt && stepSt.by === "rem");      // the remarkable’s steps found again as the dashboard opens, where what they are found from changed (plan row AL4; since step SP1 after the page shows, a piece a task)
  }
  function isStandard() { return !(tabOrd && tabOrd.length) && !stepSt && !wearK && !mvSt && JSON.stringify(layout) === JSON.stringify(standardItems()); }
  // The dashboard's state is a PICTURE (plan step OL-2p; PORTAL.history.picture: Undo as a list of changes, never whole copies): each tile
  // as its own text ("l/<id>"; a saved view's tile "v<n>/<id>") and the rest (the order of the tiles as their ids, the views' names,
  // the tabs, the steps, the theme worn) as one text. A picture shares with the one made before it the text of every tile that did not
  // change, so a step of the line keeps only the tiles that changed and the order. `stateOf` gives a picture back as values. Tiles that
  // cannot be told apart by an id (none should be) are kept whole, as one text ("!" first)
  var LASTPIC = null;
  function wholeNow() { return { l: layout, v: views, c: cur, s: star, sh: LIVE.shown[view] || null, t: tabOrd, st: stepSt, w: wearK, mv: mvSt }; }
  function snapNow(saved) {      // (`saved` { to }: a view of that id is saved next: with what the visit holds, which becomes part of its tiles, step SV2)
    var whole = wholeNow(); if (saved && saved.to) whole.vi = Object.assign(heldNow(), { to: saved.to }); return (LASTPIC = picFrom(whole));
  }
  function picFrom(whole) {
    var parts = {}, ok = true;
    function ids(list, pre) { return (list || []).map(function (it) { var id = it && it.id, k = pre + "/" + id; if (!id || typeof id !== "string" || k in parts) ok = false; else parts[k] = JSON.stringify(it); return id; }); }
    var lite = Object.assign({}, whole, { l: ids(whole.l, "l"), v: (whole.v || []).map(function (v, i) { return v && Array.isArray(v.items) ? Object.assign({}, v, { items: ids(v.items, "v" + i) }) : v; }) });
    return ok ? PORTAL.history.picture(parts, JSON.stringify(lite), LASTPIC) : PORTAL.history.picture({}, "!" + JSON.stringify(whole), LASTPIC);
  }
  function stateOf(pic) {
    if (pic.r.charAt(0) === "!") return JSON.parse(pic.r.slice(1));
    var u = JSON.parse(pic.r), put = function (list, pre) { return list.map(function (id) { return JSON.parse(pic.p[pre + "/" + id]); }); };
    u.l = put(u.l, "l"); u.v = (u.v || []).map(function (v, i) { if (v && Array.isArray(v.items)) v.items = put(v.items, "v" + i); return v; });
    return u;
  }
  // the starred view's filters are the page's saved filters: the page opens with them and the front page follows them
  var migrated = false;
  function migrate() {
    if (migrated || !canV) return; var sb = svb(); if (!sb) return; migrated = true;
    var had = fOf(PORTAL.saved.get(sb.key)), v = views.filter(function (x) { return x.id === star; })[0];
    if (!had || (v && v.st && v.f && PORTAL.saved.same(v.f, had))) return;
    // filters saved before views kept them: the view the page opens with takes them, or they become a view of their own
    if (v && !v.st) { v.st = 1; v.f = had; v.tab = ""; }
    else if (!v && views.length < NVIEW) { var on = cur < 0 && isStandard(); views.push({ id: vid(), name: named("Saved filters"), items: standardItems(), st: 1, f: had, tab: "" }); star = views[views.length - 1].id; if (on) cur = views.length - 1; }
    else return;
    persist(); barPaint();
  }
  function syncStar() {
    migrate(); var sb = svb(); if (!sb || !PORTAL.saved.set) return;
    var v = views.filter(function (x) { return x.id === star; })[0], f = v && v.st ? v.f : null, had = PORTAL.saved.get(sb.key);
    if (f) { if (!had || !PORTAL.saved.same(had, f)) PORTAL.saved.set(sb.key, f); } else if (had) PORTAL.saved.clear(sb.key);
  }
  var barsDue = false;
  function barPaint() { if (barsDue) return; barsDue = true; Promise.resolve().then(function () { barsDue = false; if (PORTAL.shell && PORTAL.shell.refreshEdit) PORTAL.shell.refreshEdit(); }); }
  function kept() { if (isStandard()) return null; var k = { v: 1, items: layout, seen: ids() }; if (tabOrd && tabOrd.length) k.tabs = tabOrd.slice(); if (stepSt) k.steps = stepSt; if (wearK) k.th = wearK; if (mvSt) { k.mv = copy(mvSt); lookKeep(k); } return k; }
  // the record a dashboard is kept as: its views, the one it opens with
  // THE RECORD AS IT IS KEPT IS THE RECORD AS IT IS READ (step HF13): a text, a shape, a table or a picture just made holds less than the same tile read back does (`clean` gives it every value a tile has), and
  // two tabs' work is told apart by comparing values: one tab's writing of the other's text in its full form read as a change of it, and a change stands over a removal: Undo and Delete did nothing.
  // Each tile is read once a form it has (`TREAD9`: the text it was, the text it is read as)
  var TREAD9 = {};
  function tileRead(it) {
    var t = JSON.stringify(it), r = TREAD9[it.id]; if (r && r[0] === t) return r[1];
    if (SEEDBY[it.id]) { if (SEEDJ[it.id] === undefined) SEEDJ[it.id] = JSON.stringify(SEEDBY[it.id]); if (t === SEEDJ[it.id]) return (TREAD9[it.id] = [t, JSON.parse(t)])[1]; }      // as built, untouched: the same words, nothing to clean
    var o = STDBY[it.id] ? tidy([it], ids())[0] : it.type === "far" ? foreign(it) : it.type === "kpi" ? clean(it) : null; r = TREAD9[it.id] = [t, o ? JSON.parse(JSON.stringify(o)) : JSON.parse(t)]; return r[1];
  }
  function viewOut(v) { var o = { id: v.id, name: v.name, items: v.items, seen: ids() }; if (v.tabs && v.tabs.length) o.tabs = v.tabs; if (v.steps) o.steps = v.steps; if (v.th) o.th = v.th; if (v.mv) o.mv = v.mv; if (v.shown) o.shown = v.shown; if (v.st) { o.st = 1; o.f = v.f || null; o.tab = v.tab || ""; } if (v.ct) o.ct = v.ct; if (v.vs) o.vs = v.vs; if (v.ab) o.ab = 1; return o; }
  function recOf(views, star) {
    if (!views.length) return undefined; var at = "#" + (/^page-/.test(view) ? view : env.ctx.view || view), sb = svb();
    return { v: 3, star: star, at: at, key: sb ? sb.key : "", page: LIVE.pages[view] || env.title || "", views: views.map(function (v) {
      var items = v.items.map(tileRead), more = JSON.parse(JSON.stringify(viewOut(Object.assign({}, v, { items: [] })))); more.items = [];
      var o = JSON.parse(JSON.stringify(viewOut(viewIn({ id: v.id, name: v.name, items: items }, more)))); o.items = items; return o; }) };      // (its tiles are shared and never changed: whoever changes one takes a copy)
  }
  // whether what stands here is kept (`KEPT9`): said wherever this dashboard says "Saved", and nowhere else (step HF13)
  var KEPT9 = true, REFUSED9 = "Your browser did not let the page keep this. It stays until you close the page.";
  function persist() { KEPT9 = persistNow(); if (!KEPT9) { state.said = REFUSED9; dashTell(); } return KEPT9; }
  function persistNow() {
    if (!canV) return true; var m0 = MINE9, m1 = m0;
    try {
      var held = PORTAL.shell && PORTAL.shell.tabs ? PORTAL.shell.tabs.hand(KEY) : null, all = held ? Object.assign({}, held) : readAll(), sent = all[view] && Array.isArray(all[view].inbox) ? all[view].inbox : []; farFirst(all); m1 = MINE9; farIn(all[view]);                          // what another tab kept of this dashboard since, first (step HF13, point F665)
      if (views.length) all[view] = recOf(views, star);
      else delete all[view];
      // tiles sent here that wait: for room on a full tab (step NF5), or for this dashboard to be seen, sent perhaps from another tab of the browser (step CD1): never written over
      var box9 = WAIT.concat(sent.filter(function (t) { return t && t.id && !TOOK[t.id] && !WAIT.some(function (w) { return w.id === t.id; }); })); if (box9.length) { all[view] = all[view] || {}; all[view].inbox = box9; }
      localStorage.setItem(KEY, JSON.stringify(all)); farStood(all[view], true); builtKeep(); return true;      // left as built, what it is shown with is remembered; arranged, its views hold it
    } catch (e) { if (MINE9 === m1) MINE9 = m0; return false; }
  }
  function keep() { if (PORTAL.shell && PORTAL.shell.trail) PORTAL.shell.trail("KPIs arranged", view); persist(); }
  function refresh() { env.render(); if (PORTAL.shell.refreshEdit) PORTAL.shell.refreshEdit(); }
  function change(fn) { state.said = ""; fn(); refresh(); }
  function at(id) { for (var i = 0; i < layout.length; i++) if (layout[i].id === id) return i; return -1; }
  // Between /*app<*/ and /*>app*/ stands what only the web address and the app use (arranging, the window that adds a KPI,
  // sharing, downloads of a KPI). A downloaded file is written without these parts (portalHtml in shell.js).
  function move(id, to, after) {                                     // put one KPI before or after another
    /*app<*/
    var x = at(id); if (x < 0 || id === to) return; var it = layout.splice(x, 1)[0], y = at(to); if (y < 0) { layout.splice(x, 0, it); return; }
    layout.splice(y + (after ? 1 : 0), 0, it);
    /*>app*/
  }
  function start() { state.editing = true; state.snap = JSON.stringify(layout); }

  // What the top bar does on this page: the plus adds a KPI, and the page tools (Saved views, rows or
  // canvas) are the bar's icons whose panels are drawn here (`pt` says what they show, `tool` opens one under its icon).
  // No pencil arranges a page of KPIs: a tile is changed on the tile itself and kept at once.
  (env.register || function (api) { if (PORTAL.shell.editor) PORTAL.shell.editor(env.ctx.view, api); })({
    can: function () { return can && !!layout; },      // presented too: the pencil on the show's bar opens the editing screen, the show stepping aside
    editing: function () { return false; },
    direct: function () { return !(canHand() && DASH); },      // since plan step U1 the pencil opens a dashboard in the editing screen (`dash`); where nothing can change, no pencil as before
    dash: function () { return canHand() ? DASH : null; },
    tip: function () { return canHand() && DASH ? "Edit this dashboard: the editing screen, its tabs beside the title" : ""; },
    start: function () {}, undo: function () {}, canUndo: function () { return false; }, dirty: function () { return false; }, save: function () {},
    pt: function () { return typeof barState === "function" ? barState() : null; },
    // the eye list of this dashboard, the top bar's icon after Download (step PT1, observation 304; on the page's own line since U15d)
    eyes: function () { /*app<*/ if (canHand() && PORTAL.shell.eyes) return eyeSrc(); /*>app*/ return null; },
    tool: function (k, btn, arg) { if (typeof barTool === "function") barTool(k, btn, arg); },
    // whether a chart can be added here (with the pencil, then the insert bar's Chart): the bar's `can().add` says it
    canAdd: function () { return true; },
    eng: function () { return view; },                               // the key of this page's engine (LIVE.eng): the assistant reads and adds through it
    hand: function () { return HAND; },                             // the dashboard handed on: slides from it, its figures as sheets (step HD1, handon.js)
    about: function () { if (aboutBox) closeAbout(); else openAbout(); },
    aboutCan: function () { return aboutOwn() || !!aboutFrom(); },      // a dashboard with no figures of its own tells where its tiles' come from (step FX21), or nothing (step OL-SD)
    cancel: function () {}
  });
  // another tab of the browser wrote what the dashboards keep (step CD1): the one that shows here takes what was sent to it
  if (canV && !LIVE.hears && !document.documentElement.hasAttribute("data-file")) { LIVE.hears = 1; window.addEventListener("storage", function (e) { if (e.key !== KEY) return; var E = LIVE.eng[String(location.hash).slice(1).split(/[?\/]/)[0]]; if (E && E.heard) E.heard(); }); }
  var quick = false, undoSnap = null, LB = { undo: function () { undoLast(); } }, LINE = PORTAL.history.make({ back: function () { LB.undo(); } });      // this dashboard's one line of Undo (PORTAL.history, plan step OL3); `LB`: whose Undo it is, the engine's that holds the line now (`took`)
  // undo everywhere (piece 6 of the studio): every change made on the page is a step that Undo takes back and Redo puts again,
  // fifty steps deep; `undoSnap` only says that a change was just made (the line over the KPIs shows its Undo for a moment). The line
  // itself is the one rule PORTAL.history (plan step OL3: one Undo for every document); `burst`: a key whose changes within 900 ms are
  // one step -> whether a step was taken
  function pushUndo(s, burst) { closeMark(); var took = LINE.push(s, burst ? { burst: burst } : null); if (took) dashTell(); return took; }
  // A change made straight on a tile, without the pencil (the owner: "inside the page, on that particular KPI tile, give an
  // option to remove it... resize that tile and position it on the screen"): it is kept at once, as the view that is showing
  // or, from Standard, as a view of the reader's own, and one Undo takes it back. While the pencil is on it is one more step.
  function apply(fn, msg) {
    /*app<*/
    undoSnap = snapNow(); pushUndo(undoSnap);
    start(); fn(); if (LAND) landNew(); saveNow(msg || "Kept" + (isStandard() ? "." : " in your view."));
    if (PORTAL.shell.refreshEdit) PORTAL.shell.refreshEdit();
    /*>app*/
  }
  function undoLast() {
    /*app<*/
    if (!LINE.size()) return; var s = LINE.undo(snapFor(false)); if (!s) return; s = stateOf(s); if (s.vi) unsaved(s); else backTo(s); undoSnap = LINE.size() ? "1" : null; dashTell();
    /*>app*/
  }
  function snapFor(redo) { var s = redo ? LINE.next() : LINE.top(); s = s && stateOf(s).vi; return s ? function () { return snapNow(s); } : function () { return snapNow(); }; }      // the way back of a saved view says which one too
  // a state kept before is the page's again: its tiles, views and the view that shows
  function backTo(u) { layout = u.l; tabOrd = u.t || null; stepSt = u.st || null; wearK = DL.clean(u.w); mvSt = u.mv || null; views = u.v; cur = u.c; star = u.s || ""; LIVE.shown[view] = u.sh || null; state.said = ""; syncStar(); keep(); refresh();
    if (sel) { var s0 = sel; if (at(s0) >= 0) setTimeout(function () { var c9 = CARM; CARM = null; select(s0); CARM = c9 && at(c9.src) >= 0 ? c9 : null; if (CARM && GRID) clickMark(); }, 0); else unselect(); } }      // chosen again as it was: never taken as a tile the click in hand acts on (plan step OL-3b)
  function redoLast() {
    /*app<*/
    if (!LINE.can().redo) return; var r = LINE.redo(snapFor(true)); if (!r) return; backTo(stateOf(r)); undoSnap = "1"; dashTell();
    /*>app*/
  }
  function tabsKeep(v) { if (tabOrd && tabOrd.length) v.tabs = tabOrd.slice(); else delete v.tabs; if (stepSt) v.steps = JSON.parse(JSON.stringify(stepSt)); else delete v.steps; if (wearK) v.th = wearK; else delete v.th; mvSt = MV(mvSt, true); if (mvSt) { v.mv = copy(mvSt); lookKeep(v); } else delete v.mv; }      // what names a tile that is gone goes with it      // a view keeps the order of its tabs with its tiles
  function saveNow(msg, stay, quiet) {
    /*app<*/
      msg = liveLeft(msg);
      closeUp();
      if (!quiet) { if (!stay) closeWin(); state.said = msg || ""; } state.editing = false;
      // kept as the view that shows; from Standard as a view of the reader's own ("My view"), which the page then opens with
      // unless another view has the star. A view that is the standard again, and was never saved by name, is not kept.
      var sh = LIVE.shown[view] ? LIVE.shown[view].slice() : null;
      if (isStandard() && !sh && (cur < 0 || !views[cur].st)) { if (cur >= 0) { if (star === views[cur].id) star = ""; views.splice(cur, 1); cur = -1; } }
      else if (cur >= 0) { standKeep(views[cur], layout); views[cur].items = copy(layout); tabsKeep(views[cur]); if (sh) views[cur].shown = sh; else delete views[cur].shown; }
      else if (views.length >= NVIEW) state.said = "A page keeps up to " + NVIEW + " views. Remove one in Saved views to keep this arrangement.";
      else { var nv = { id: firstId(), name: named("My view"), items: copy(layout) }; tabsKeep(nv); if (sh) nv.shown = sh; views.push(nv); cur = views.length - 1; if (!star) star = nv.id; }
      keep();
      if (!quiet) {
        var me = SHUT ? [].concat(SHUT.id)[0] || "" : ""; env.render();
        var low = fits1(); if (low) { saveNow(low === " " ? msg : low, stay); seen(me, true); return; }      // drawn again with the height it needs
        glide(); if (me) seen(me, true);
      }
      barPaint();
    /*>app*/
  }
  function dismiss() { closeWin(); if (quick) { quick = false; layout = JSON.parse(state.snap); state.editing = false; refresh(); } }

