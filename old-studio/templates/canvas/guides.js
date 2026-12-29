  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: DIM, join, orderOf, partClean, partName, RUNS_ON, stepMark
  uses model.js: BENDS, BEVELS, boxStyle, dash, DASHES, ENDS, ENTER_D, ENTER_LAP, ENTER_S, ENTER_SIDED, ENTER_SIDES, enterCan, enterClean, ENTERS,
    fixed, fmt, FORMS, FX_PRESETS, fxOne, G, gradOf, headSize, isObj, joins, KINDS, LIGHTS, LIMITS, LINES, lookRead, lookWrite, lstops, marksOf,
    MATERIALS, n, num, ON_DO, ON_GO, ON_REL, ON_TAB, OUTS, PAGE_INKS, paras, PART_FAINT, PART_K, PART_N, PATTERNS, patternTile, PRESETS, r2, ROLES,
    ROW_FAINT, shadowAt, SPOT_FS, STEP, STEP_FOLLOW, STEP_NT, STEP_PACE, STEP_PT, STEP_S, STEP_TMS, stepView, stops, stopsOf, texture, TEXTURES,
    TOKENS, TRAIL, WARPS, WAYN, WAYS, webOf, WORD_PT
  uses tables.js: CVS, FLS, formula, laid, NFS, roundUp, table, tbody, tcalc, tcols, tcover, tdate, tdays, tdfmt, tfmt, thid, tkey, tnum, TPAD, tput,
    tres, tsay, TSTYLES, ttick
  uses tabletools.js: csvText, LFORMS, sheet, tcsv, TF_OPEN, tfigs, tfind, tfMenu, tgroups, thash, tkeep, tlink, trepl, troom, tsheet, tshow, tspilt,
    tvals, tview, xfmt
  uses sheetbook.js: nfCode
  uses wordsin.js: wordsIn
  uses presetdefs.js: PDEFS
  uses objects.js: buttonGo, clean, defHandles, defOf, defParse, face, faceHas, faceKind, geom, HEADS, htmlDoc, htmlRule, htmlStill, IC, newId,
    newStep, NUMS, obj, onOf, pageFilt, preset, route, SHAPES, sites, spotClean, standIn, wordsBox
  uses slides.js: canvasOfT, carryBase, carryTheme, contrast, curve, curveBox, curveSvg, cvFace, cvFacts, framed, frameOf, hexOf, hintInk, house, ink,
    inkF, legible, lit, litShade, lookOf, looks, lum, mix, onAcc, paintOf, palette, reface, resolve, scratch, sizeOf, std, styled, TEXT_STYLES,
    textStyle, tilesBase, tlook, tokens, TS_KEYS, unfilled, WORD_STYLES, wordCss, wordStyle, worn, WS_KEYS
  uses files.js: animFor, carrySlide, design, fileKind, fitIn, fitted, flow, fresh, fromFile, groupIn, groupOut, lay, opened, owned, picDims, picTile,
    rehome, room, scaleObj, slFigure, slMain, tileLook, tileThing, toFlow
  uses headfit.js: headFit
  uses renderer.js: blockTile, byValue, chartTile, draw, fitCells, groundCss, groundPic, hash, mini, says, stepMarks, stripTile, tableTile, thingTile,
    TILE_PX, tileFace, tileScale
  uses moving.js: blkDraw, blkFigs, blkFrames, blkLay, blkTones, linePulse, lookLay, lookUnlay, moLists, mover, PULSE_MS, traceLen, traceOf
  uses appears.js: appears, stepsHid
  */
  // ---- steps on a slide (plan step S14b; the owner's observation 25: "one section is linked to the other section, where it makes an
  // animation. Very intuitive ... I want this capability for the user when creating new slides"; decisions 565 to 586). A slide's
  // parts shown step by step, as the Services delivery slide shows its flow: a step chosen lights its things, the rest step back.
  // One rule on plain values, which knows nothing of what the things are or where they stand: it is told the steps in their order,
  // the things with the steps each shows in (a group as one thing: what any of its members shows in, the whole group shows in), the
  // step chosen and what the things outside it do, and says what each thing does now. The renderer's drawing (`stepShow`), the
  // editing screen, a presentation and the presentation file read it; a dashboard can ask it as it is.
  //   step({ order: [ids], things: [{ id, shows?: [ids], g? }], at: an id or null, out: "dim" | "hide" | "stay" | "trail" | "build", skip?: [ids] })
  //     (`skip`, plan steps FX3 and FX4: steps out of the story; a thing that shows only in them "hide" while a step is chosen)
  //     -> { at, i, n, ways: { <id>: "lit" | "dim" | "faint" | "hide" | "" }, next, prev }
  //     at: the step chosen (null: none, or one the order does not hold); i: its place (-1 for none); n: how many steps there are;
  //     ways: "lit" in the step chosen; "dim" or "hide" outside it as `out` says ("dim" when it says nothing); with `out` "trail" a thing
  //     of a step already past "faint" and one of a step to come "hide"; with "build" the one past "" and the one to come "hide" (plan
  //     step ST4); "" as it is: a thing in
  //     no step, every thing while no step is chosen, and with `out` "stay" a thing outside the step;
  //     next: the step after the one chosen (from none, the first; after the last, undefined); prev: the one before (from the first,
  //     null: none; from none, undefined). Walking on from none to the last and back again is next and prev in turn
  // a step's mark on its circle (step N16, the owner's observation 88): its place in figures, or in letters where the strip says A B C
  function stepMark(i, numb) { i = Math.max(0, Math.floor(+i || 0)); return numb === "abc" ? String.fromCharCode(65 + (i % 26)) : String(i + 1); }
  // `wait` and `au` (step PS1): where the slide is presented, a thing marked `ap` is not there before its first step, also while none is
  // chosen, and stays once it has come (never dimmed or faint); `au` the steps taken by themselves. One that goes (`ex`) and is marked
  // so, or that stands with the slide, goes at the next press after it came, never at a step taken by itself
  function step(d) {
    d = isObj(d) ? d : {}; var au = Array.isArray(d.au) ? d.au : [], ap = {};
    var order = (Array.isArray(d.order) ? d.order : []).filter(function (x, k, a) { return typeof x === "string" && !!x && a.indexOf(x) === k; });
    var i = order.indexOf(d.at), at = i >= 0 ? order[i] : null, out = OUTS.indexOf(d.out) >= 0 ? d.out : "dim", ways = {}, held = {}, en = {}, ex = {};
    var things = (Array.isArray(d.things) ? d.things : []).filter(function (t) { return isObj(t) && typeof t.id === "string" && !!t.id; });
    function key(t) { return typeof t.g === "number" && t.g >= 1 ? "g" + Math.floor(t.g) : "i" + t.id; }
    // steps out of the story (plan steps FX3 and FX4: `skip`, a condition that does not hold or a path not taken): a thing that shows
    // only in such steps is not there while a step is taken; one that shows in others too follows those
    var skip = (Array.isArray(d.skip) ? d.skip : []).filter(function (x) { return typeof x === "string"; }), gone = {};
    things.forEach(function (t) { var k = key(t), sh0 = Array.isArray(t.shows) ? t.shows : []; held[k] = (held[k] || []).concat(sh0.filter(function (x) { return order.indexOf(x) >= 0 && skip.indexOf(x) < 0; })); if (skip.length && sh0.some(function (x) { return skip.indexOf(x) >= 0; })) gone[k] = 1; if (t.en) en[k] = 1; if (t.ex) ex[k] = 1; if (t.ap) ap[k] = 1; });
    function pressed(from) { for (var j = from + 1; j <= i; j++) if (au.indexOf(order[j]) < 0) return true; return false; }
    function waits(k, sh) { var at0 = sh.map(function (x) { return order.indexOf(x); }); return i < Math.min.apply(null, at0) || (ex[k] && pressed(Math.max.apply(null, at0))) ? "hide" : ""; }
    // one that comes in is not there before its first step, one that goes out is gone after its last (plan step ST1)
    function away(k, sh) { var at0 = sh.map(function (x) { return order.indexOf(x); }); return (en[k] && i < Math.min.apply(null, at0)) || (ex[k] && i > Math.max.apply(null, at0)); }
    // before and after the step (plan step ST4): with Trail a thing whose steps are past is faint and one still to come is not there yet;
    // with Build up the one past stands as it is and the one to come is not there yet
    function later(sh) { return sh.every(function (x) { return order.indexOf(x) > i; }); }
    function other(sh) { return out === "stay" || out === "spot" ? "" : out === "trail" ? (later(sh) ? "hide" : "faint") : out === "build" ? (later(sh) ? "hide" : "") : out; }
    things.forEach(function (t) { var sh = held[key(t)]; ways[t.id] = at === null ? (d.wait && ap[key(t)] ? "hide" : "") : !sh.length ? (gone[key(t)] || (ex[key(t)] && pressed(-1)) ? "hide" : "") : sh.indexOf(at) >= 0 ? "lit" : ap[key(t)] ? waits(key(t), sh) : away(key(t), sh) ? "hide" : other(sh); });
    return { at: at, i: i, n: order.length, ways: ways, next: at === null ? order[0] : order[i + 1], prev: at === null ? undefined : i > 0 ? order[i - 1] : null };
  }
  // ---- a timeline of the steps (plan step ST3; the owner's observations 174, "S4 timeline", and 235, "A band under the slide"). Pure:
  // values in, values out; the band under a slide and under a dashboard ask the same rules, never a rule of their own.
  //   stepMove(order, id, to) -> a new order: step `id` put at place `to` (0 the first; beyond the ends, at the end it reaches); the same
  //     list (not a copy) where nothing moves. The things keep their steps: they name a step by its id, only the strip's order changes
  //   stepRead({ order, things: [{ id, shows, x, y }] }) -> the order by where each step's things stand, as a page is read: top to bottom,
  //     then left to right (two tops nearer than READ_ROW inches stand on one line); a step stands where its first thing stands; a step
  //     with no thing keeps its turn after those with things ("It should do the work for me": one press, a fixed rule)
  //   stepTrack({ order, things: [{ id, shows, se }], tm, s, secs }) -> [{ id, bars: [{ id, d, s, now }], all, secs }]: each step's things
  //     as bars on a track, when each starts and how long it takes (`enterTimes`, the one rule; a thing with no entrance stands at once,
  //     `now`), the step's whole length and how long it stays while the flow plays (its own seconds `secs[id]`, else the strip's `s`)
  var READ_ROW = 0.25;
  function stepMove(order, id, to) {
    order = Array.isArray(order) ? order : []; var i = order.indexOf(id); if (i < 0) return order;
    to = Math.max(0, Math.min(order.length - 1, Math.floor(+to || 0))); if (to === i) return order;
    var out = order.slice(); out.splice(i, 1); out.splice(to, 0, id); return out;
  }
  function stepRead(d) {
    d = isObj(d) ? d : {}; var order = Array.isArray(d.order) ? d.order.slice() : [], first = {};
    function cmp(a, b) { var dy = (+a.y || 0) - (+b.y || 0); return Math.abs(dy) > READ_ROW ? dy : (+a.x || 0) - (+b.x || 0); }
    (Array.isArray(d.things) ? d.things : []).forEach(function (t) {
      if (!isObj(t)) return;
      (Array.isArray(t.shows) ? t.shows : []).forEach(function (s) { if (order.indexOf(s) < 0) return; if (!first[s] || cmp(t, first[s]) < 0) first[s] = t; });
    });
    var placed = order.filter(function (s) { return first[s]; }), rest = order.filter(function (s) { return !first[s]; });
    placed = placed.map(function (s, k) { return { s: s, k: k }; }).sort(function (a, b) { return cmp(first[a.s], first[b.s]) || a.k - b.k; }).map(function (x) { return x.s; });
    return placed.concat(rest);
  }
  function stepTrack(d) {
    d = isObj(d) ? d : {}; var order = Array.isArray(d.order) ? d.order : [], things = Array.isArray(d.things) ? d.things : [], secs = isObj(d.secs) ? d.secs : {};
    var pace = num(d.s, STEP_S[0], STEP_S[1]) || STEP_S[2];
    return order.map(function (id) {
      var mine = things.filter(function (t) { return isObj(t) && Array.isArray(t.shows) && t.shows.indexOf(id) >= 0; });
      var ins = mine.filter(function (t) { return isObj(t.se) && t.se["in"]; }), T = enterTimes({ list: ins.map(function (t) { return { id: t.id, d: t.se.d, s: t.se.s }; }), tm: d.tm });
      var bars = mine.map(function (t) { var a = T.at[t.id]; return a ? { id: t.id, d: a.d, s: a.s, now: false } : { id: t.id, d: 0, s: 0, now: true }; });
      return { id: id, bars: bars, all: T.all, secs: num(secs[id], STEP_S[0], STEP_S[1]) || pace };
    });
  }
  // ---- a step points at a part (plan step ST2; the owner's observations 174, "S3 point at one part", and 235, "Hide, come back": "as
  // with callouts (Y2), the step lights nothing while its part is filtered out and lights it again when it returns; a small mark on the step
  // strip says one step's part is hidden"). A part is named by its own words, never by its place: one rule, `partName`, for a chart's
  // member (as its grouping writes it; a month by its key, "2026-03"), a table's row (the words of its first cell) and a living block's
  // member; the KPI engine's lit member (S14b's Lit, L1's follower `member`) and Y2's callouts name a member by the same rule.
  //   partName(v) -> a part's name: its words on one line, 120 characters at most ("" none)
  //   partClean(pk, shows) -> { <step id>: [names] } kept only for a step the thing shows in, each name once, PART_N at most; or undefined
  //   partWays({ names, have }) -> { on: [the names that stand now], hid: true when none of them stands now (filtered away) }
  //   partLay(node, names, o) -> the parts lit on a thing's drawing (its marks say their part, `data-mb`): those named stand as themselves,
  //     the others faint (a row ROW_FAINT, a mark PART_FAINT); `names` null: every mark as the drawing left it. Laid again whenever the
  //     thing is drawn again (a filter), so a part filtered out and back comes back lit; o.hid(true | false) is told whether it is hidden
  function partName(v) { return v == null ? "" : String(v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 120); }
  function partClean(pk, shows) {
    if (!isObj(pk)) return undefined; var out = {}, any = false, sh = Array.isArray(shows) ? shows : [];
    Object.keys(pk).forEach(function (id) {
      if (!STEP.test(id) || sh.indexOf(id) < 0 || !Array.isArray(pk[id])) return;
      var ns = []; pk[id].forEach(function (x) { var n = partName(x); if (n && ns.indexOf(n) < 0 && ns.length < PART_N) ns.push(n); });
      if (ns.length) { out[id] = ns; any = true; }
    });
    return any ? out : undefined;
  }
  function partWays(d) {
    d = isObj(d) ? d : {}; var have = (Array.isArray(d.have) ? d.have : []).map(partName), names = (Array.isArray(d.names) ? d.names : []).map(partName).filter(Boolean);
    var on = names.filter(function (n, i) { return have.indexOf(n) >= 0 && names.indexOf(n) === i; });
    return { on: on, hid: names.length > 0 && !on.length };
  }
  function partLay(node, names, o) {
    o = o || {}; if (!node || typeof node.querySelectorAll !== "function") return null;
    function lay() {
      var marks = Array.prototype.slice.call(node.querySelectorAll("[data-mb]")), N = node._pkNames, W = N ? partWays({ names: N, have: marks.map(function (m) { return m.getAttribute("data-mb"); }) }) : null;
      marks.forEach(function (m) {
        if (m._pk0 === undefined) m._pk0 = m.style.opacity;
        var lit = !W || W.hid || W.on.indexOf(partName(m.getAttribute("data-mb"))) >= 0;
        m.style.opacity = lit ? m._pk0 : String(m.tagName === "TR" ? ROW_FAINT : PART_FAINT);
        if (W && !W.hid) m.setAttribute("data-pt", lit ? "lit" : "faint"); else m.removeAttribute("data-pt");
      });
      if (typeof node._pkSay === "function") node._pkSay(!!(W && W.hid));
      return W;
    }
    node._pkNames = Array.isArray(names) && names.length ? names.slice() : null; node._pkSay = o.hid || null;
    if (node._pkNames && !node._pkObs && G.MutationObserver) { node._pkObs = new G.MutationObserver(function () { if (node._pkBusy) return; node._pkBusy = 1; try { lay(); } finally { node._pkBusy = 0; } }); node._pkObs.observe(node, { childList: true, subtree: true }); }
    if (!node._pkNames && node._pkObs) { node._pkObs.disconnect(); node._pkObs = null; }
    return lay();
  }
  // ---- what a click does (plan step S14c; the owner's observation 25a: "The user can create images or some shapes, and then clicking on
  // that should trigger something else. Give that flexibility"; decisions 600 to 607). A thing a click acts on says what it does (`on`):
  // show, hide, show or hide, or light other things (`do`, `things`), or go to a step, a slide or a page (`go`, `to`), as a presentation program's
  // triggers. One rule on plain values says what shows after a click; it knows nothing of what the things are or where they stand: it is
  // told the things (each with what its click does, and its group) and what the clicks before changed, and says the new state. The
  // live drawing (`stepper`, below), the editing screen and the presentation file ask it; a dashboard can ask it as it is.
  //   trigger({ things: [{ id, on?: { do, things } | { go, to }, g? }], hid?: [ids], lit?: [ids], press?: id })
  //     -> { hid: [ids], lit: [ids], did: "" | "show" | "hide" | "toggle" | "highlight" | "go", to: [ids], go: null | { go, to } }
  //     hid and lit left out: the start, as the things come in: every thing a show or a toggle names is hidden (as a presentation program keeps a
  //     thing its trigger brings in), none lit. press: the thing clicked (a thing of a group with no click of its own acts as the first of
  //     its group that has one). What it acts on is the whole group of each thing it names, never itself for a show or a toggle. show takes
  //     them out of the hidden, hide puts them in, toggle puts each group in or out, highlight lights them (the same click again puts the
  //     light out; another highlight's go out); go says where to go and changes nothing (whoever asked goes there). to: what it acted on;
  //     a thing that does nothing, or no thing, leaves the state as it is (did "")
  function actOf(v) {                                                 // a click's action, read leniently (plain values: any id)
    if (!isObj(v)) return null;
    if (ON_DO.indexOf(v["do"]) >= 0 && Array.isArray(v.things)) return { "do": v["do"], things: v.things.filter(function (x) { return typeof x === "string" && !!x; }) };
    if ((ON_GO.indexOf(v.go) >= 0 || v.go === ON_TAB) && typeof v.to === "string" && v.to) return { go: v.go, to: v.to };      // "tab": a tab of a dashboard (plan step OL-3b), followed by whoever asked
    return null;
  }
  // what a click acts on, taken in hand on the editing screen (step AF-G, the audit's row 23: one rule for a slide's thing and a tile):
  //   onTake({ on, src, ids, verb }) -> { on: { do, things } | null, was, no, said }: `on` the click `src` keeps now, `ids` the thing
  //     pressed (with its whole group), `verb` what the click does while it names nothing yet; the ids are put among what it acts on, or
  //     taken out when one of them was there. no "self": a show or a toggle never names the thing clicked (it would start hidden);
  //     on null: the last one taken out (the verb waits for the next); said: what the screen says
  function onTake(d) {
    d = isObj(d) ? d : {}; var cur = isObj(d.on) && Array.isArray(d.on.things) ? d.on.things.slice() : [], verb = (isObj(d.on) && d.on["do"]) || d.verb, ids = Array.isArray(d.ids) ? d.ids.filter(function (x) { return typeof x === "string" && !!x; }) : [];
    if (ON_DO.indexOf(verb) < 0 || !ids.length) return null;
    if ((verb === "show" || verb === "toggle") && ids.indexOf(d.src) >= 0) return { on: isObj(d.on) ? d.on : null, was: false, no: "self", said: "" };
    var was = ids.some(function (x) { return cur.indexOf(x) >= 0; }), th = cur.filter(function (x) { return ids.indexOf(x) < 0; }).concat(was ? [] : ids);
    return { on: th.length ? { "do": verb, things: th } : null, was: was, no: "", verb: verb,
      said: was ? "Taken out of what the click acts on." : verb === "show" ? "The click shows it." : verb === "hide" ? "The click hides it." : verb === "toggle" ? "The click shows or hides it." : "The click highlights it." };
  }
  function trigger(d) {
    d = isObj(d) ? d : {};
    var things = (Array.isArray(d.things) ? d.things : []).filter(function (t) { return isObj(t) && typeof t.id === "string" && !!t.id; }), by = {}, groups = {};
    function gOf(t) { return typeof t.g === "number" && t.g >= 1 ? Math.floor(t.g) : 0; }
    things.forEach(function (t) { if (by[t.id]) return; by[t.id] = t; var g = gOf(t); if (g) (groups[g] = groups[g] || []).push(t.id); });
    function unit(id) { var t = by[id]; if (!t) return []; var g = gOf(t); return g ? groups[g] : [id]; }
    function list(a) { return (Array.isArray(a) ? a : []).filter(function (x, i, arr) { return typeof x === "string" && !!by[x] && arr.indexOf(x) === i; }); }
    function acts(t) { var v = actOf(t.on), g = gOf(t); if (v || !g) return v; for (var i = 0; i < groups[g].length; i++) { var w = actOf(by[groups[g][i]].on); if (w) return w; } return null; }
    // the groups a click acts on: of each thing named, once; never the thing clicked itself where it would start hidden
    function units(t, v) { var out = []; v.things.forEach(function (id) { if ((v["do"] === "show" || v["do"] === "toggle") && unit(id).indexOf(t.id) >= 0) return; var u = unit(id); if (u.length && !out.some(function (x) { return x[0] === u[0]; })) out.push(u); }); return out; }
    var start = !Array.isArray(d.hid), hid = start ? [] : list(d.hid), lit = start ? [] : list(d.lit);
    if (start) things.forEach(function (t) { var v = actOf(t.on); if (!v || (v["do"] !== "show" && v["do"] !== "toggle")) return; units(t, v).forEach(function (u) { u.forEach(function (x) { if (hid.indexOf(x) < 0) hid.push(x); }); }); });
    var out = { hid: hid, lit: lit, did: "", to: [], go: null }, p = typeof d.press === "string" ? by[d.press] || null : null, v = p ? acts(p) : null;
    if (!v) return out;
    if (v.go) { out.did = "go"; out.go = { go: v.go, to: v.to }; return out; }
    var us = units(p, v); us.forEach(function (u) { u.forEach(function (x) { out.to.push(x); }); });
    if (!us.length) return out;
    out.did = v["do"];
    if (v["do"] === "show") out.hid = hid.filter(function (x) { return out.to.indexOf(x) < 0; });
    else if (v["do"] === "hide") { out.hid = hid.slice(); out.to.forEach(function (x) { if (out.hid.indexOf(x) < 0) out.hid.push(x); }); }
    else if (v["do"] === "toggle") { out.hid = hid.slice(); us.forEach(function (u) { var all = u.every(function (x) { return out.hid.indexOf(x) >= 0; }); if (all) out.hid = out.hid.filter(function (x) { return u.indexOf(x) < 0; }); else u.forEach(function (x) { if (out.hid.indexOf(x) < 0) out.hid.push(x); }); }); }
    else { var same = lit.length === out.to.length && out.to.every(function (x) { return lit.indexOf(x) >= 0; }); out.lit = same ? [] : out.to.slice(); }
    return out;
  }
  //   stepShow(root, at, o) -> the rule's answer laid on what the renderer drew (each thing's node says the steps it shows in,
  //     `data-shows`, and its group, `data-g`; the strip says its steps, `data-steps`, and what the others do, `data-out`): a thing lit
  //     stands as itself with a soft glow of the theme's brand round its shape (`--cv-glow`), a thing dimmed at 40 per cent of its
  //     strength, a thing faint (a trail, plan step ST4) at 30 per cent, a thing hidden fades away and takes no click (its note under it goes with it); on the strip the chip of the step
  //     chosen is lit and those before it are done; the strip itself never steps back. `at` null: everything as the drawing left it.
  //     o: { editor (a thing that would be hidden stays faint, to be clicked), now (at once, with no motion), file (written to a file:
  //     a thing lit stands as itself, the glow is the screen's), hid, lit (what clicks hid and lit, step S14c: `trigger`'s state, laid
  //     over the step's: a thing hidden by a click is hidden, one lit by a click is lit) }
  //     -> the rule's answer, or null where the drawing holds no strip and no state of clicks is given
  //     ONE drawer for a slide and a dashboard (plan step AF-B2; the owner's observations 249 and 274): `o.tile` { sel, attr, grid }
  //     says how a dashboard's tiles are found in `root` (the page's board: the strip and the grid) in the place of a slide's
  //     things, each saying its steps on its node as a thing does (`stepMarks`, the renderer's). The rule, the entrances, the parts
  //     pointed at, the chips and the spotlight are the same lines; only how a way is worn differs: a tile says it on its node
  //     (`data-st`) and the page's stylesheet dresses it (a ring in the step's colour, dimmed, faint, gone), where a slide's thing is
  //     given its opacity and its glow here. `o.spot` false: the spotlight step is switched off there (Admin Control's switch)
  var DIM = 0.4, FAINT = 0.18, STRIP_SEL = ".cv-steps";                // the strip as the one drawer made it (`stripDraw`, the renderer's), on a slide's drawing or over a dashboard's tiles
  function stepShow(root, at, o) {
    o = o || {}; if (!root || typeof root.querySelector !== "function") return null;
    var TL = isObj(o.tile) && typeof o.tile.sel === "string" ? o.tile : null, ATTR = TL ? TL.attr || "data-cv" : "data-cv";
    var sp = root.querySelector(STRIP_SEL), hid = Array.isArray(o.hid) ? o.hid : null, lit = Array.isArray(o.lit) ? o.lit : null;
    if (!sp && !hid && !lit) return null;
    var GR = TL && TL.grid ? root.querySelector(TL.grid) : null;       // a dashboard's grid: where its tiles fly in from, what its spotlight darkens
    var order = sp ? (sp.getAttribute("data-steps") || "").split(" ").filter(Boolean) : [], things = [], nodes = {}, ses = {}, pks = {}, phid = {};
    // a step whose part is filtered away (plan step ST2, "Hide, come back"): a small mark on its chip, laid again as the thing is drawn again
    function partHid(id, h) { if (h) phid[id] = 1; else delete phid[id]; var c = sp && r && r.at ? sp.querySelector('.cv-chip[data-step="' + r.at + '"]') : null; if (c) { if (Object.keys(phid).length) c.setAttribute("data-ph", "1"); else c.removeAttribute("data-ph"); } }
    Array.prototype.forEach.call(root.querySelectorAll(TL ? TL.sel : ".cv-o[data-cv]"), function (n) {
      var id = n.getAttribute(ATTR); if (!id || n === sp) return;
      if (nodes[id]) { nodes[id].push(n); return; } nodes[id] = [n];
      var t = { id: id, shows: (n.getAttribute("data-shows") || "").split(" ").filter(Boolean) }, g = +n.getAttribute("data-g"); if (g >= 1) t.g = g;
      var se = enterRead(n.getAttribute("data-se")); if (se) { ses[id] = se; if (se["in"]) t.en = 1; if (se.out) t.ex = 1; }      // how it comes in and goes out (plan step ST1)
      if (n.hasAttribute("data-ap")) t.ap = 1;                        // it waits for its step (step PS1)
      var pk0 = n.getAttribute("data-pk"); if (pk0) { try { pks[id] = JSON.parse(pk0); } catch (e) {} }      // the parts it points at (plan step ST2)
      things.push(t);
    });
    Array.prototype.forEach.call(root.querySelectorAll("[data-cv-memo]"), function (n) { var id = n.getAttribute("data-cv-memo"); if (nodes[id]) nodes[id].push(n); });
    var skip = (sp && !o.editor ? (sp.getAttribute("data-skip") || "").split(" ").filter(Boolean) : []).concat(Array.isArray(o.skip) ? o.skip : []);      // out of the story (plan steps FX3, FX4)
    var r = step({ order: order, things: things, at: at, out: sp ? sp.getAttribute("data-out") : "dim", skip: skip, wait: !!o.wait, au: sp ? (sp.getAttribute("data-au") || "").split(" ").filter(Boolean) : [] }), quiet = !!sp && sp.getAttribute("data-by") === "rows";      // with no strip to follow, no glow marks the thing that has come
    var reduce = !!(G.matchMedia && G.matchMedia("(prefers-reduced-motion: reduce)").matches);
    if (!TL && (o.now || reduce)) root.classList.remove("cv-stepping");
    var atc = sp && r.at ? sp.querySelector('.cv-chip[data-step="' + r.at + '"]') : null, glow = (atc && atc.style.getPropertyValue("--cv-sg")) || "var(--cv-glow)";      // the step's own colour (step N16)
    function put(n, way) {
      if (TL) {                                                       // a tile: its way said on its node, dressed by the page's stylesheet
        if (way) n.setAttribute("data-st", way); else n.removeAttribute("data-st");
        if (way === "hide" && !o.editor) n.setAttribute("aria-hidden", "true"); else n.removeAttribute("aria-hidden");
        return;
      }
      if (!n._st0) n._st0 = { o: n.style.opacity, f: n.style.filter, p: n.style.pointerEvents, h: n.getAttribute("aria-hidden") };      // as the drawing left it
      var s0 = n._st0, base = s0.o === "" ? 1 : +s0.o || 0, gone = way === "hide" && !o.editor;
      n.style.opacity = way === "dim" || way === "faint" ? String(Math.round(base * (way === "faint" ? TRAIL : DIM) * 1000) / 1000) : way === "hide" ? (o.editor ? String(Math.round(base * FAINT * 1000) / 1000) : "0") : s0.o;
      n.style.filter = way === "lit" && !o.file && !quiet ? (s0.f ? s0.f + " " : "") + glow : s0.f;
      n.style.pointerEvents = gone ? "none" : s0.p;
      if (gone) n.setAttribute("aria-hidden", "true"); else if (s0.h == null) n.removeAttribute("aria-hidden"); else n.setAttribute("aria-hidden", s0.h);
      if (way) n.setAttribute("data-st", way); else n.removeAttribute("data-st");
    }
    var moves = !o.now && !reduce && !o.editor && !o.file, ins = [], outs = [], pins = [];
    things.forEach(function (t) {
      var way = hid && hid.indexOf(t.id) >= 0 ? "hide" : lit && lit.indexOf(t.id) >= 0 ? "lit" : r.ways[t.id];      // what clicks did stands over the step (step S14c)
      var was = nodes[t.id][0].getAttribute("data-st") || "", se = ses[t.id];
      nodes[t.id].forEach(function (n) { put(n, way); if (n._se) { try { n._se.cancel(); } catch (e) {} n._se = null; } });
      // the parts it points at on this step (plan step ST2): lit, the rest of it faint; filtered away, nothing lit and the chip says so
      var pk = pks[t.id], names = way === "lit" && pk && r.at && pk[r.at] ? pk[r.at] : null;
      if (pk || nodes[t.id][0]._pkNames) nodes[t.id].forEach(function (n) { if (n.hasAttribute(ATTR)) partLay(n, names, { hid: names ? function (h) { partHid(t.id, h); } : null }); });
      // it comes in as its step is taken, it goes out as the steps move past its last (plan step ST1)
      // a text point by point (step PS1): each point comes on its own step, the ones before stay; the text itself comes with its first
      var byPt = nodes[t.id][0].getAttribute("data-ap") === "pts";
      if (byPt) nodes[t.id].forEach(function (n) { Array.prototype.forEach.call(n.querySelectorAll("[data-pt-of]"), function (e) {
        var here = !r.at ? !o.wait : r.i >= order.indexOf(e.getAttribute("data-pt-of")) || !!o.editor, had = e.style.visibility !== "hidden";
        if (e._se) { try { e._se.cancel(); } catch (x9) {} e._se = null; }
        e.style.visibility = here ? "" : "hidden"; if (here && !had && moves && r.at && e.getAttribute("data-pt-of") === r.at) pins.push([e, se && se["in"] ? se : { "in": "fade", s: 0.4 }, n]);
      }); });
      if (se && moves && r.at) { if (way === "lit" && was !== "lit" && se["in"] && !byPt) ins.push(t.id); else if (way === "hide" && se.out && (was === "lit" || (was !== "hide" && (t.ap || !t.shows.length)))) outs.push(t.id); }
    });
    if (ins.length || outs.length) {
      var box = (GR || root).getBoundingClientRect(), tms = enterTimes({ list: ins.map(function (id) { return { id: id, d: ses[id].d, s: ses[id].s }; }), tm: sp ? sp.getAttribute("data-tm") : "" });
      var base = function (n) { var s0 = n._st0 || {}; return s0.o === "" || s0.o == null ? 1 : +s0.o || 0; };
      ins.forEach(function (id) { nodes[id].forEach(function (n) { enterPlay(n, ses[id], false, tms.at[id], { box: box, base: base(n) }); }); });
      outs.forEach(function (id) { nodes[id].forEach(function (n) { enterPlay(n, ses[id], true, { d: 0, s: ses[id].s || ENTER_S[2] }, { box: box, base: base(n) }); }); });
      r.takes = tms.all;
    }
    pins.forEach(function (x) { var bx = x[2].getBoundingClientRect(), s9 = x[1].s || ENTER_S[2], d9 = x[1].d || 0; enterPlay(x[0], x[1], false, { d: d9, s: s9 }, { box: bx, base: 1 }); r.takes = Math.max(r.takes || 0, d9 + s9); });
    if (sp) {
      Array.prototype.forEach.call(sp.querySelectorAll(".cv-chip"), function (c) {
        var k = order.indexOf(c.getAttribute("data-step")), on1 = k >= 0 && k === r.i;
        c.classList.toggle("on", on1); c.classList.toggle("done", k >= 0 && r.i > k); if (c.tagName === "BUTTON") c.setAttribute("aria-pressed", String(on1)); if (!on1) c.removeAttribute("data-ph"); else if (Object.keys(phid).length) c.setAttribute("data-ph", "1"); else c.removeAttribute("data-ph");
        var ln = c.previousElementSibling; if (ln && ln.classList.contains("cv-cl")) ln.classList.toggle("done", k >= 0 && r.i >= k);      // the line leading to a step reached (step N16)
      });
      sp.setAttribute("data-at", r.at || "");
    }
    // the light on a dashboard follows its tiles while it stands (step WF4): a tile still settling as its step is laid (a chart drawn late,
    // a row that goes) is lit round its size as it ends; `ns` the tiles lit, `again()` the light worked out anew
    function spotTrack(holder, ns, again, dim) {
      if (holder._spotRO) { holder._spotRO.disconnect(); holder._spotRO = null; }
      if (!ns.length || typeof G.ResizeObserver !== "function") return;
      var ro = holder._spotRO = new G.ResizeObserver(function () { if (holder._spotRO !== ro || !holder._spotDark) return; var rc = again(); if (rc) SB.dark(holder, rc, { now: true, dim: dim, over: null }); });
      ns.forEach(function (n) { ro.observe(n); });
    }
    // a spotlight step (plan step ST7; one rule with Y3): the dark laid over the slide, its light gliding to the step's own stop (the chip's
    // `data-sl`; a step with none yet: a circle round its things as drawn); no step chosen, or the strip saying anything else: no dark.
    // On a dashboard (plan step AF-B3; the owner's observation 327, "Same card, follows tiles"): the light always sits on the step's
    // tiles as they stand now, in the shape and the size the step keeps (PORTAL.spotlight.round); a step that says none: a box round them
    var SB = G.PORTAL && G.PORTAL.spotbox, SLR = G.PORTAL && G.PORTAL.spotlight;
    if (sp && SB && SB.dark && SLR && sp.parentNode) {
      var holder = TL ? GR : sp.parentNode;
      if (holder && sp.getAttribute("data-out") === "spot" && r.at && o.spot !== false && (!TL || holder.isConnected)) {
        var sc = sp.querySelector('.cv-chip[data-step="' + r.at + '"]'), sv = sc ? (sc.getAttribute("data-sl") || "").split(" ") : [], rect, bx = [], bn = [];
        var boxes = function (rel) { things.forEach(function (t) { var w0 = hid && hid.indexOf(t.id) >= 0 ? "hide" : lit && lit.indexOf(t.id) >= 0 ? "lit" : r.ways[t.id]; if (w0 !== "lit") return; nodes[t.id].forEach(function (n) { if (!n.hasAttribute(ATTR)) return; bn.push(n); if (!rel) { bx.push({ x: n.offsetLeft, y: n.offsetTop, w: n.offsetWidth, h: n.offsetHeight }); return; } var a = n.getBoundingClientRect(); if (a.width && a.height) bx.push({ x: a.left - rel.left, y: a.top - rel.top, w: a.width, h: a.height }); }); }); };
        if (TL) { var sop = sv.length >= 5 && isFinite(+sv[2]) ? { f: sv[4], w: +sv[2] } : null; boxes(holder.getBoundingClientRect()); rect = SLR.round(bx, sop); }
        else if (sv.length >= 4 && isFinite(+sv[2])) { var sw0 = +sv[2], sh0 = +sv[3]; rect = { x: Math.round(+sv[0] - sw0 / 2), y: Math.round(+sv[1] - sh0 / 2), w: Math.round(sw0), h: Math.round(sh0), f: sv[4] || "circle" }; }
        else { boxes(null); rect = SLR.stop(SLR.seed(bx, { w: holder.offsetWidth || 960, h: holder.offsetHeight || 540 }), 1); }
        SB.dark(holder, rect, { now: !!(o.now || reduce), dim: o.editor ? 0.6 : 1, over: TL ? null : sp });
        if (TL) spotTrack(holder, bn, function () { bx = []; bn = []; boxes(holder.getBoundingClientRect()); return SLR.round(bx, sop); }, o.editor ? 0.6 : 1); else spotTrack(holder, []);
        if (rect && !o.now && !reduce && !o.editor && !o.file) r.takes = Math.max(r.takes || 0, SLR.GLIDE / 1000);
        r.spot = rect;
      } else if (holder && holder._spotDark) { spotTrack(holder, []); SB.dark(holder, null); if (!TL) sp.style.zIndex = ""; }
    }
    // the camera (plan steps FX1 and F1; the owner's observations 163 and 174, "X1 the camera (a step moves the view)"): the step chosen
    // moves the view to the place it keeps (the chip's `data-cm`: "f" its things as they stand, or its middle in inches and its zoom), by
    // the camera's one rule (PORTAL.camera.view); a step that keeps none, and no step, show the whole. A slide's drawing is moved and
    // enlarged over its own fit, the strip staying where it is; a dashboard's board is toured from tile to tile (PORTAL.camera.tour: the
    // step's tiles fill what the window shows of the board). The editing screen and a file's drawing are never moved (the screen shows
    // the view as a frame; a file writes a slide a stop). `o.cam` false: switched off there, nothing made is lost (Admin Control)
    var CAM = G.PORTAL && G.PORTAL.camera;
    if (sp && CAM) {
      var cmc = r.at && o.cam !== false && !o.editor && !o.file ? sp.querySelector('.cv-chip[data-step="' + r.at + '"]') : null, cmw = cmc ? cmc.getAttribute("data-cm") || "" : "";
      var litNodes = function () { var out = []; things.forEach(function (t) { var w0 = hid && hid.indexOf(t.id) >= 0 ? "hide" : lit && lit.indexOf(t.id) >= 0 ? "lit" : r.ways[t.id]; if (w0 !== "lit") return; nodes[t.id].forEach(function (n) { if (n.hasAttribute(ATTR)) out.push(n); }); }); return out; };
      if (!TL) {
        var cpx = parseFloat(sp.getAttribute("data-px")) || 96, cW = root.offsetWidth, cH = root.offsetHeight, csz = { w: cW / cpx, h: cH / cpx }, cmv = null;
        if (cmw === "f") cmv = { f: 1 }; else if (cmw) { var cp = cmw.split(" "); cmv = { x: +cp[0], y: +cp[1], z: +cp[2] }; }
        var cbx = cmv && cmv.f ? litNodes().map(function (n) { return { x: n.offsetLeft / cpx, y: n.offsetTop / cpx, w: n.offsetWidth / cpx, h: n.offsetHeight / cpx }; }) : [];
        var cvw = CAM.view(cmv, cbx, csz), far = !!cmv && cW > 0 && !CAM.same(cvw, CAM.whole(csz));
        if (far || root._cam) {
          var cm0 = null; try { var tf = G.getComputedStyle(root).transform; cm0 = tf && tf !== "none" && typeof G.DOMMatrix === "function" ? new G.DOMMatrix(tf) : null; } catch (x5) { cm0 = null; }
          var fk = cm0 ? cm0.a || 1 : 1, fe = cm0 ? cm0.e : 0, ff = cm0 ? cm0.f : 0, S5 = far ? cvw.z : 1;
          var T5x = fe + fk * cW / 2 - S5 * (fe + fk * cvw.x * cpx), T5y = ff + fk * cH / 2 - S5 * (ff + fk * cvw.y * cpx);
          if (far) {
            if (!cm0) root.style.transformOrigin = "0 0";
            root.style.scale = String(S5); root.style.translate = Math.round(T5x * 100) / 100 + "px " + Math.round(T5y * 100) / 100 + "px";
            sp.style.transformOrigin = -sp.offsetLeft + "px " + -sp.offsetTop + "px"; sp.style.scale = String(Math.round(1000000 / S5) / 1000000);
            sp.style.translate = Math.round((fe - T5x - S5 * fe) / (S5 * fk) * 100) / 100 + "px " + Math.round((ff - T5y - S5 * ff) / (S5 * fk) * 100) / 100 + "px";
            root._cam = { x: cvw.x, y: cvw.y, z: cvw.z }; root.setAttribute("data-cam", [cvw.x, cvw.y, cvw.z].join(" ")); if (root.parentNode && root.parentNode.classList) root.parentNode.classList.add("cv-camon");
          } else {
            root.style.scale = ""; root.style.translate = ""; sp.style.scale = ""; sp.style.translate = ""; root._cam = null; root.removeAttribute("data-cam");
          }
          if (moves) r.takes = Math.max(r.takes || 0, CAM.GLIDE / 1000);
          r.cam = far ? cvw : null;
        }
      } else if (GR && (GR.isConnected || GR._cam)) {
        var tn = cmw && GR.isConnected ? litNodes() : [];
        if (tn.length || GR._cam) {
          var was = { t: GR.style.translate, s: GR.style.scale }, tr0 = GR.style.transition; GR.style.transition = "none"; GR.style.translate = ""; GR.style.scale = "";
          var gb = GR.getBoundingClientRect(), tb = tn.map(function (n) { var a = n.getBoundingClientRect(); return { x: a.left - gb.left, y: a.top - gb.top, w: a.width, h: a.height }; });
          var vw5 = G.innerWidth || gb.right, vh5 = G.innerHeight || gb.bottom, sx0 = Math.max(0, gb.left), sy0 = Math.max(0, gb.top);
          var tv = tn.length ? CAM.tour(tb, { x: sx0 - gb.left, y: sy0 - gb.top, w: Math.min(vw5, gb.right) - sx0, h: Math.min(vh5, gb.bottom) - sy0 }) : null;
          GR.style.translate = was.t; GR.style.scale = was.s; void GR.offsetWidth; GR.style.transition = tr0;
          if (o.now || reduce) { GR.style.transition = "none"; }
          GR.classList.add("wg-camgrid"); if (tv) { GR.style.transformOrigin = "0 0"; GR.style.scale = String(tv.s); GR.style.translate = tv.tx + "px " + tv.ty + "px"; GR._cam = tv; GR.setAttribute("data-cam", [tv.s, tv.tx, tv.ty].join(" ")); root.classList.add("wg-camon"); }
          else { GR.style.scale = ""; GR.style.translate = ""; GR._cam = null; GR.removeAttribute("data-cam"); root.classList.remove("wg-camon"); }
          if (o.now || reduce) { void GR.offsetWidth; GR.style.transition = tr0; }
          if (moves && (tv || was.s)) r.takes = Math.max(r.takes || 0, CAM.GLIDE / 1000);
          r.cam = tv;
        }
      }
    }
    if (!TL && !reduce && !root.classList.contains("cv-stepping")) { void root.offsetWidth; root.classList.add("cv-stepping"); }      // laid at once; what changes from now on moves
    return r;
  }
  // ---- How a thing comes in and goes out, and when (plan step ST1; the owner's observations 174 and 191). Pure: values in, values out.
  //   enterRead(words) -> a thing's `se` from what the renderer wrote on its node ("in from out to wait length")
  //   enterTimes({ list: [{ id, d, s }], tm }) -> { at: { id: { d, s } }, all }: when each thing of one step starts and how long it
  //     takes, in seconds: together (each after its own wait), "after" (each once the one before has ended), "lap" (each once the one
  //     before is 40 per cent through); `all` the step's whole length
  //   enterKeys({ way, side, back, curve, base, dx, dy, n }) -> { keys: [{ opacity, translate, scale, clipPath, offset }], steps }: what
  //     the thing shows from start to end, one frame a point of `curve` (the motion engine's own easing as numbers, plan step L1);
  //     `back` for going out; `base` the opacity it ends at; `dx`, `dy` how far a fly starts from, in pixels; `steps` the letters a
  //     typewriter shows one by one. A new way is a word of `ENTERS` and a branch here, never code in a screen.
  function enterRead(words) {
    var p = String(words || "").split(" "), v = function (x) { return x && x !== "-" ? x : undefined; };
    var q = { "in": v(p[0]), from: v(p[1]), out: v(p[2]), to: v(p[3]) }; if (v(p[4])) q.d = +p[4]; if (v(p[5])) q.s = +p[5];
    return q["in"] || q.out ? q : null;
  }
  function enterTimes(d) {
    d = isObj(d) ? d : {}; var tm = STEP_TMS.indexOf(d.tm) >= 0 ? d.tm : "", at = {}, t0 = 0, prev = null, all = 0;
    (Array.isArray(d.list) ? d.list : []).forEach(function (x) {
      if (!isObj(x) || typeof x.id !== "string" || !x.id || at[x.id]) return;
      var w = num(x.d, ENTER_D[0], ENTER_D[1]) || 0, s = num(x.s, ENTER_S[0], ENTER_S[1]) || ENTER_S[2];
      var st = !prev || !tm ? w : tm === "after" ? prev.d + prev.s + w : prev.d + prev.s * ENTER_LAP + w;
      prev = at[x.id] = { d: r2(st), s: s }; t0 = st + s; if (t0 > all) all = t0;
    });
    return { at: at, all: r2(all) };
  }
  function enterKeys(d) {
    d = isObj(d) ? d : {};
    var way = ENTERS.indexOf(d.way) >= 0 ? d.way : "fade", side = ENTER_SIDES.indexOf(d.side) >= 0 ? d.side : "l", base = typeof d.base === "number" ? Math.max(0, Math.min(1, d.base)) : 1;
    var cv = Array.isArray(d.curve) && d.curve.length > 1 ? d.curve : [0, 1], n = cv.length - 1, keys = [], pc = function (x) { return Math.round(x * 1000) / 10 + "%"; }, px = function (x) { return Math.round(x * 10) / 10 + "px"; };
    function pie(v) {      // an outline drawn round: a wedge from the top, clockwise
      var a = v * 360, pts = ["50% 50%", "50% -50%"], cs = [[45, "150% -50%"], [135, "150% 150%"], [225, "-50% 150%"], [315, "-50% -50%"]], r = a * Math.PI / 180, end = pc(0.5 + Math.sin(r) * 1.5) + " " + pc(0.5 - Math.cos(r) * 1.5);
      cs.forEach(function (c) { pts.push(a >= c[0] ? c[1] : end); }); pts.push(end); return "polygon(" + pts.join(",") + ")";
    }
    for (var j = 0; j <= n; j++) {
      var e = +cv[d.back ? n - j : j] || 0, v = Math.max(0, Math.min(1, e)), u = 1 - e, k = { offset: Math.round(j / n * 1000) / 1000 };
      if (way === "fade") k.opacity = r2(base * v);
      else if (way === "fly") { k.translate = px((+d.dx || 0) * u) + " " + px((+d.dy || 0) * u); k.opacity = r2(base * Math.min(1, v * 4)); }
      else if (way === "wipe") k.clipPath = "inset(" + [side === "b" ? pc(1 - v) : "0%", side === "l" ? pc(1 - v) : "0%", side === "t" ? pc(1 - v) : "0%", side === "r" ? pc(1 - v) : "0%"].join(" ") + ")";
      else if (way === "zoom") { k.scale = String(Math.max(0.01, r2(e))); k.opacity = r2(base * Math.min(1, v * 2)); }
      else if (way === "type") k.clipPath = "inset(0% " + pc(1 - v) + " 0% 0%)";
      else if (way === "split") k.clipPath = "inset(0% " + pc((1 - v) / 2) + " 0% " + pc((1 - v) / 2) + ")";
      else if (way === "rise") { k.translate = "0px " + px(36 * u); k.opacity = r2(base * Math.min(1, v * 2)); }
      else if (way === "draw") k.clipPath = pie(v);
      if (k.opacity === undefined) k.opacity = base;
      keys.push(k);
    }
    return { keys: keys, steps: way === "type" ? Math.max(2, Math.min(200, Math.round(+d.n || 12))) : 0 };
  }
  // the answer laid on a node, on the screen: the keys played by the browser, the thing resting where `stepShow` put it once they end
  function enterPlay(n, se, back, t, o) {
    o = o || {}; if (n._se) { try { n._se.cancel(); } catch (e0) {} n._se = null; }
    if (n._seT) { n._seT.forEach(function (a) { try { a.cancel(); } catch (e2) {} }); n._seT = null; }
    if (!se || typeof n.animate !== "function") return null;
    var way = back ? se.out : se["in"], side = back ? se.to : se.from; if (!way) return null;
    var M = G.PORTAL && G.PORTAL.motion, cv = M ? M.curve(way === "rise" && !back ? "spring" : way === "wipe" || way === "type" || way === "draw" ? "steady" : "soft", 16) : [0, 1];
    var dx = 0, dy = 0;
    if (way === "fly" && o.box) { var b = n.getBoundingClientRect(), r = o.box; side = side || "l"; dx = side === "l" ? r.left - b.right : side === "r" ? r.right - b.left : 0; dy = side === "t" ? r.top - b.bottom : side === "b" ? r.bottom - b.top : 0; }
    // drawn itself (plan step SH9): a thing of lines traces them from their start (`traceOf`, the recipe's rule too), staying as it is otherwise
    var TR = way === "draw" ? traceOf(n) : null, K = enterKeys({ way: TR ? "fade" : way, side: side, back: back, curve: TR ? [1, 1] : cv, base: o.base, dx: dx, dy: dy, n: (n.textContent || "").length }), tm = { duration: Math.max(1, t.s * 1000), delay: Math.max(0, t.d * 1000), fill: "backwards", easing: "linear" };
    try { n._se = n.animate(K.keys, Object.assign({}, tm, { easing: K.steps ? "steps(" + K.steps + ")" : "linear" })); } catch (e1) { n._se = null; }
    if (TR) n._seT = TR.map(function (p) { var L = traceLen(p); if (!L) return null; var fr = cv.map(function (e, j) { var u = Math.max(0, Math.min(1, +cv[back ? cv.length - 1 - j : j] || 0)); return { strokeDasharray: L + " " + L, strokeDashoffset: Math.round(L * (1 - u) * 100) / 100, offset: Math.round(j / (cv.length - 1) * 1000) / 1000 }; }); try { return p.animate(fr, tm); } catch (e3) { return null; } }).filter(Boolean);
    return n._se;
  }
  //   stepper({ root, change, go }) -> a drawing's steps made live, kept across its drawings (`root()`: the drawing as it stands now,
  //     asked each time): n() how many steps its strip has; at() the step chosen (null: none); go(id, o) a step chosen (o.keep: a flow
  //     that plays goes on); walk(by) one step on (1) or back (-1), through none: false where the steps end, so whoever asked moves on;
  //     play(delay) the flow: from none, each step in turn every so many seconds (the strip's), the first after `delay` ms, then
  //     everything shown again; stop(); playing(); plays() whether the strip says to play the flow by itself; paint(o) the step chosen
  //     and what clicks did laid on the drawing as it stands now (o: stepShow's); press(target) a click: on a chip its step chosen, again
  //     none; on the strip's Play button the flow played or stopped; on a thing that acts on a click (step S14c), what it does: the
  //     things it shows, hides or lights (`trigger`; the flow that plays stops), the step it goes to (chosen as a chip is), or the slide
  //     or the page it goes to, handed to `go({ go, to })` (-> true when the click was taken; a click on a control inside a thing, a link,
  //     a button or a field, stays that control's); reset() none, the flow stopped, what clicks did undone (the drawing as it came in);
  //     acts() whether a thing of the drawing acts on a click; changed() whether clicks changed what shows. A step chosen (by a chip, the
  //     arrows, the flow or a click that goes to it) undoes what clicks did (decision 607). `change(at, playing)` is told whenever
  //     either changes, with what `stepShow` answered.
  //     ONE player for a slide and a dashboard (plan step AF-B2): `o.tile` (stepShow's) says the drawing is a dashboard's board;
  //     `o.opts()` what every laying is asked with there (stepShow's o: the editing screen, what the page's clicks hid and lit,
  //     the spotlight's switch), asked each time; set(id) the step chosen with nothing laid (a drawing about to be made). On the
  //     strip an arrow (`data-way`) walks one step on or back, back from the first to none. A tile's own click is pressed by the same
  //     player (step AF-G, the audit's row 23): `o.things()` hands the tiles as values ({ id, on }; none while nothing may act), a
  //     press on a tile acts as on a slide's thing, and a step chosen undoes what clicks did, as on a slide (decision 3055 replaced);
  //     undo() lets what clicks did go with nothing laid (the editing screen)
  function stepper(o) {
    o = o || {}; var at = null, timer = null, run = false, hid = null, lit = [], api, TL = isObj(o.tile) && typeof o.tile.sel === "string" ? o.tile : null;
    function root() { var r = typeof o.root === "function" ? o.root() : o.root; return r && typeof r.querySelector === "function" ? r : null; }
    function strip() { var r = root(); return r ? r.querySelector(STRIP_SEL) : null; }
    function order() { var s = strip(); return s ? (s.getAttribute("data-steps") || "").split(" ").filter(Boolean) : []; }
    // how long the step `id` stays before the next: its own seconds (plan step ST4, written on its chip), else the strip's, else 2.5
    function secs(id) { var s = strip(), c = s && id ? s.querySelector('.cv-chip[data-step="' + id + '"]') : null, w = c ? parseFloat(c.getAttribute("data-s")) : NaN, v = s ? parseFloat(s.getAttribute("data-s")) : NaN; return w >= STEP_S[0] && w <= STEP_S[1] ? w : v >= STEP_S[0] && v <= STEP_S[1] ? v : STEP_S[2]; }
    // what each thing's click does, as the renderer wrote it on the drawing as it stands (its group too)
    function things() {
      if (TL) { var tv = typeof o.things === "function" ? o.things() : null; return Array.isArray(tv) ? tv : []; }      // a dashboard's tiles, handed as values by the page
      var r = root(), out = [], seen = {}; if (!r) return out;
      Array.prototype.forEach.call(r.querySelectorAll(".cv-o[data-cv]"), function (n) {
        var id = n.getAttribute("data-cv"); if (!id || seen[id] || n.getAttribute("data-k") === "steps") return; seen[id] = 1;
        var t = { id: id }, g = +n.getAttribute("data-g"), w = n.getAttribute("data-on"), to = n.getAttribute("data-on-to") || ""; if (g >= 1) t.g = g;
        if (ON_DO.indexOf(w) >= 0) t.on = { "do": w, things: to.split(" ").filter(Boolean) }; else if (ON_GO.indexOf(w) >= 0 && to) t.on = { go: w, to: to };
        out.push(t);
      });
      return out;
    }
    // the steps taken by themselves (step PS1: `data-au`): once the step before has come, on they go; a press while they do finishes
    // them at once and takes the next press; Back leaves the whole press
    var autoT = null;
    function autos() { var s = strip(); return s ? (s.getAttribute("data-au") || "").split(" ").filter(Boolean) : []; }
    function autoOff() { if (autoT) G.clearTimeout(autoT); autoT = null; }
    function autoOn(ms) {
      autoOff(); var nx = nextOf(at), au = autos(); if (!nx || au.indexOf(nx) < 0 || run) return;
      var calm = !!(G.matchMedia && G.matchMedia("(prefers-reduced-motion: reduce)").matches);
      autoT = G.setTimeout(function () { autoT = null; if (nextOf(at) !== nx || !root()) return; at = nx; walked(nx); undo(); paint(); autoOn(); }, ms != null ? ms : calm ? 0 : Math.round((took || 0.4) * 1000));
    }
    function undo() { hid = null; lit = []; }                        // what clicks did, undone: the drawing as it came in
    var took = 0;
    // a step that waits for a guess (plan step ST9; the owner's observation 174, S11 "The step moves on only when the room has answered"):
    // a chip that says `data-wt` names a controller of the drawing; a move forward onto its step is refused (taken, nothing moves) until
    // that controller has been moved since the drawing came in (PORTAL.stepTime.waits), heard here on the drawing itself; refused, the
    // controller wears a pulse. Taken, a step that keeps an answer (`data-wa`) lays "Your guess · The answer · Off by" on the controller
    var heard = {}, WAITING = "";
    function stepsOf() { var s = strip(); return s ? Array.prototype.map.call(s.querySelectorAll(".cv-chip[data-step]"), function (c) { var w = c.getAttribute("data-wt"); return { id: c.getAttribute("data-step"), wt: w ? { c: w } : undefined }; }) : []; }
    function ctlNode(cid) { var r = root(); if (!r || !cid) return null; return r.querySelector(TL ? TL.sel.split(",")[0].trim() + "[" + TL.attr + '="' + cid + '"]' : '.cv-o[data-cv="' + cid + '"]'); }
    function ear() {
      var r = root(); if (!r || r._wtEar) return; r._wtEar = 1;
      ["input", "change", "pointerup", "keyup"].forEach(function (t) { r.addEventListener(t, function (ev) {
        var n = ev.target && ev.target.closest ? ev.target.closest(TL ? TL.sel : ".cv-o[data-cv]") : null; if (!n) return;
        var id = n.getAttribute(TL ? TL.attr : "data-cv"); if (!id || heard[id] === 1) return; heard[id] = 1;
        if (WAITING === id) { WAITING = ""; n.classList.remove("cv-guess-wait"); if (run && !timer) timer = G.setTimeout(tick, 400); }
      }, true); });
    }
    function waitFor(to) { var ST = G.PORTAL && G.PORTAL.stepTime; if (!ST) return ""; ear(); return ST.waits(stepsOf(), at, to, heard); }
    function guessOf(n) {      // the figure the controller shows as it stands: its value's words (a slider's, a stepper's), else its place, else a field's
      if (!n) return NaN; var e = n.querySelector("[aria-valuetext]"), w = n.querySelector(".cv-mv"), f = n.querySelector("input:not([type=hidden]),select"), num = function (t) { var m = String(t || "").replace(/\s+/g, "").match(/-?\d+(?:[.,]\d+)?/); return m ? parseFloat(m[0].replace(",", ".")) : NaN; };
      var v = num(e && e.getAttribute("aria-valuetext")); if (!isFinite(v)) v = num(w && w.textContent); if (!isFinite(v)) v = num(n.getAttribute("data-at")); if (!isFinite(v) && f) v = num(f.value); return v;
    }
    function reveal() {
      var r = root(); if (!r) return; Array.prototype.forEach.call(r.querySelectorAll(".cv-guess"), function (x) { x.remove(); });
      var s = strip(), c = s && at ? s.querySelector('.cv-chip[data-step="' + at + '"][data-wt]') : null, ST = G.PORTAL && G.PORTAL.stepTime; if (!c || !ST || !c.hasAttribute("data-wa")) return;
      if (heard[c.getAttribute("data-wt")] === 2) return; var n = ctlNode(c.getAttribute("data-wt")), k = ST.close(guessOf(n), c.getAttribute("data-wa")); if (!n || !k) return;
      var LG = G.PORTAL.shell && G.PORTAL.shell.lang, T = function (x) { return LG ? LG.t(x) : x; }, b = G.document.createElement("div"); b.className = "cv-guess"; b.setAttribute("role", "status");
      b.textContent = T("Your guess") + " " + k.g + " · " + T("The answer") + " " + k.a + " · " + (k.exact ? T("Exactly right") : T("Off by") + " " + k.off); n.appendChild(b);
    }
    // a story that forks (plan step FX3; the owner's observation 174, X2 "A step asks the room. The answer chooses the next steps, and a
    // map shows the path taken"): a chip that says `data-fk` offers choices, laid as buttons on the strip (`.cv-fork`) while its step is
    // taken; a press takes that path. Next, Space, the arrows and Play the flow take the first choice, so a show never stalls; a chip's
    // `data-nx` says where the story goes after it. The path walked (`trail`) is the way back, its chips say `took`, and the steps of a
    // path not taken are out of this walk (PORTAL.forks.off, laid as `skip`). A strip with no fork and no jump walks as before
    var trail = [];
    function forked() { var s = strip(); return !!s && !!s.querySelector(".cv-chip[data-fk], .cv-chip[data-nx]"); }
    function story() { var s = strip(); if (!s) return []; return Array.prototype.map.call(s.querySelectorAll(".cv-chip[data-step]"), function (c) { var o1 = { id: c.getAttribute("data-step") }, f = c.getAttribute("data-fk"), x = c.getAttribute("data-nx"); if (f) { try { o1.fk = JSON.parse(f); } catch (e) {} } if (x) o1.nx = x; return o1; }); }
    function nextOf(id) { var FK = G.PORTAL && G.PORTAL.forks; if (!FK || !forked()) return step({ order: order(), at: id }).next; var sk = (strip() ? (strip().getAttribute("data-skip") || "").split(" ").filter(Boolean) : []).concat(story().map(function (x) { return x.id; }).filter(function (x) { return order().indexOf(x) < 0; })); return FK.next(story(), id, sk); }
    function prevOf(id) { if (!forked()) return step({ order: order(), at: id }).prev; if (id === null) return undefined; var i = trail.indexOf(id); return i > 0 ? trail[i - 1] : null; }
    function offNow() { var FK = G.PORTAL && G.PORTAL.forks; return FK && forked() ? FK.off(story(), trail, []) : []; }
    function choices() {
      var s = strip(); if (!s) return; Array.prototype.forEach.call(s.querySelectorAll(".cv-fork"), function (x) { x.remove(); });
      var c = at ? s.querySelector('.cv-chip[data-step="' + at + '"][data-fk]') : null; if (!c) return;
      var fk = []; try { fk = JSON.parse(c.getAttribute("data-fk")) || []; } catch (e) { fk = []; }
      var LG = G.PORTAL.shell && G.PORTAL.shell.lang, T = function (x) { return LG ? LG.t(x) : x; }, D = s.ownerDocument || G.document, box = D.createElement("div");
      box.className = "cv-fork" + (TL ? " wg-sfork" : ""); box.setAttribute("role", "group"); box.setAttribute("aria-label", T("Choose the next step"));
      fk.forEach(function (x, i) {
        if (!x || order().indexOf(x.to) < 0) return; var tc = s.querySelector('.cv-chip[data-step="' + x.to + '"] .cv-cht'), b = D.createElement("button");
        b.type = "button"; b.className = "cv-fkc" + (i ? "" : " first"); b.setAttribute("data-to", x.to); b.textContent = x.t || (tc ? tc.textContent : T("Choice") + " " + (i + 1)); b.setAttribute("translate", "no"); box.appendChild(b);
      });
      if (box.children.length) s.appendChild(box);
    }
    function mapLay() {
      var s = strip(); if (!s) return; var on = forked(), off = on ? offNow() : [];
      Array.prototype.forEach.call(s.querySelectorAll(".cv-chip[data-step]"), function (c) { var id = c.getAttribute("data-step"); c.classList.toggle("took", on && trail.indexOf(id) >= 0); c.classList.toggle("cv-offp", on && off.indexOf(id) >= 0); });
    }
    // the slide come back to (step SW1): its last step, laid with nothing on its way; where its story forks, the last of the path that was walked to its end,
    // else of the first choices. What waited for a guess was answered when it was passed: it holds nobody on the way through again
    var went = [], LANDING = false;
    function landed() {
      var L = order(), i, nx; if (!L.length || !root()) return; halt(); run = false; trail = [];
      if (!forked()) trail = L.slice(); else if (went.length && nextOf(went[went.length - 1]) === undefined && went.every(function (x) { return L.indexOf(x) >= 0; })) trail = went.slice();
      else for (i = 0, nx = nextOf(null); i < L.length && nx !== undefined && trail.indexOf(nx) < 0; i++, nx = nextOf(nx)) trail.push(nx);
      stepsOf().forEach(function (x) { if (x.wt) heard[x.wt.c] = 2; });      // (2: passed before; its controller came in anew, so no guess is read off it)
      at = trail[trail.length - 1] || null; undo(); LANDING = true; try { paint({ now: true }); } finally { LANDING = false; }
    }
    function walked(to) { if (to === null) { trail = []; return; } var i = trail.indexOf(to); if (i >= 0) trail = trail.slice(0, i + 1); else trail.push(to); }
    function blocked(to) { var w = waitFor(to); if (!w) return false; WAITING = w; var n = ctlNode(w); if (n) n.classList.add("cv-guess-wait"); return true; }
    function paint(p) {
      if (at !== null && order().indexOf(at) < 0) at = null;
      var r = root(), shown = null;
      if (r) {
        var ts = things(), T = ts.some(function (t) { return !!t.on; }) ? trigger({ things: ts, hid: hid === null ? undefined : hid, lit: lit }) : null, q = {};
        var p0 = typeof o.opts === "function" ? o.opts() : null; Object.keys(p0 || {}).forEach(function (k) { q[k] = p0[k]; });
        Object.keys(p || {}).forEach(function (k) { q[k] = p[k]; }); if (T) { q.hid = T.hid; q.lit = T.lit; } if (TL) q.tile = TL;
        var off0 = forked() ? offNow() : []; if (off0.length) q.skip = off0;      // the paths not taken (plan step FX3)
        shown = stepShow(r, at, q); took = shown && shown.takes || 0;      // how long its things take to come in (plan step ST1)
      }
      var b = r ? r.querySelector(STRIP_SEL + " .cv-play") : null;
      if (b) { b.classList.toggle("on", run); b.setAttribute("aria-pressed", String(run)); var w = b.querySelector(".cv-pw"); if (w) w.textContent = run ? "Stop" : "Play the flow"; }
      mapLay(); choices();
      if (typeof o.change === "function") o.change(at, run, shown || null);
    }
    function halt() { if (timer) G.clearTimeout(timer); timer = null; autoOff(); }
    function go(id, k) { if (!(k && k.keep)) { halt(); run = false; } var to = typeof id === "string" && order().indexOf(id) >= 0 ? id : null; if (to && blocked(to)) return false; at = to; walked(to); undo(); paint(k && k.now ? { now: true } : undefined); reveal(); if (to && !(k && k.back)) autoOn(); return true; }
    // on or back by one press (step PS1): on, past what is still coming by itself; back, before the press that brought it
    function pressTo(by) {
      var au = autos(), to, had = !!autoT; if (!au.length) return by > 0 ? nextOf(at) : prevOf(at);
      if (by > 0) { to = nextOf(at); var last; while (had && to !== undefined && au.indexOf(to) >= 0) { last = to; to = nextOf(to); } return to === undefined ? last : to; }
      to = at; while (to && au.indexOf(to) >= 0) to = prevOf(to); return to ? prevOf(to) : undefined;
    }
    function tick() { timer = null; if (!run) return; var nx = nextOf(at); if (nx !== undefined && blocked(nx)) return; undo(); if (nx === undefined) { run = false; at = null; walked(null); paint(); reveal(); return; } at = nx; walked(nx); paint(); reveal(); timer = G.setTimeout(tick, (autos().indexOf(nextOf(at)) >= 0 ? took || 0.4 : Math.max(secs(at), took + 0.4)) * 1000); }      // a step that waits holds the flow until answered (plan step ST9)      // the flow waits for a step's things to have come in
    var CTRL = "a,button,select,input,textarea,label,summary,[contenteditable],[role=button],[role=link],[role=slider]";
    api = {
      n: function () { return order().length; }, at: function () { return at; }, go: go, set: function (id) { at = typeof id === "string" && id ? id : null; }, playing: function () { return run; },
      note: function () { var s = strip(), c = s && at ? s.querySelector('.cv-chip[data-step="' + at + '"]') : null; return c ? c.getAttribute("data-nt") || "" : ""; },      // the note of the step chosen, for the presenter (plan step ST4)
      plays: function () { var s = strip(); return !!s && s.getAttribute("data-play") === "1" && order().length > 0; },
      walk: function (by) { var to = pressTo(by); if (to === undefined) return false; go(to, by < 0 ? { back: 1 } : undefined); return true; },      // along the story's forks and jumps (plan step FX3)
      // as its slide comes in where it is presented (step PS1): what comes by itself first starts after `ms`; come back to, it stands at its last step at once,
      // as it was left, and Back goes through them from there (step SW1, F430)
      landing: function () { return LANDING; },
      way: function () { var L = order(), i = L.indexOf(at); return at === null ? [] : forked() ? trail.slice() : L.slice(0, i + 1); },      // the steps that lead to the one that stands, itself the last (step SW2)
      begin: function (ms) { autoOn(ms || 0); }, land: function () { landed(); },
      more: function () { return nextOf(at) !== undefined; },      // whether a step is still to come (the presenter's window, step PW1)
      trail: function () { return trail.slice(); },      // a step that waits refuses and takes the press (plan step ST9)
      waiting: function () { return WAITING; },
      play: function (delay) { if (!order().length) return; halt(); run = true; at = null; trail = []; undo(); paint(); var s = strip(), r0 = s ? parseFloat(s.getAttribute("data-r0")) : NaN; timer = G.setTimeout(tick, Math.max(0, +delay || 0) + (r0 > 0 ? r0 * 1000 : 0)); },      // a recorded pace waits its first seconds (plan step ST8)
      stop: function () { halt(); if (run) { run = false; paint(); } },
      paint: function (p) { paint(p); },
      acts: function () { return things().some(function (t) { return !!t.on; }); },
      changed: function () { return hid !== null || lit.length > 0; }, undo: function () { undo(); },
      press: function (t) {
        if (!t || typeof t.closest !== "function") return false;
        var s = strip(), r = root();
        if (s && s.contains(t)) {
          if (t.closest(".cv-play")) { if (run) api.stop(); else api.play(0); return true; }
          var fc = t.closest(".cv-fkc"); if (fc) { go(fc.getAttribute("data-to")); return true; }      // a choice of a fork taken (plan step FX3)
          var ar = t.closest(".cv-arr"); if (ar) { var by = +ar.getAttribute("data-way"); if (!api.walk(by) && by < 0) go(null); return true; }      // an arrow of the strip (a dashboard's): one step on or back
          var c = t.closest(".cv-chip"); if (!c) return false;
          var id = c.getAttribute("data-step"); go(at === id ? null : id); return true;
        }
        var n = r ? t.closest(TL ? TL.sel : ".cv-o[data-cv]") : null; if (!n || !r.contains(n)) return false;
        var ctl = t.closest(CTRL); if (ctl && n.contains(ctl) && ctl !== n) return false;      // a control inside the thing is that control's
        var ts = things(); if (!ts.some(function (x) { return !!x.on; })) return false;
        var T = trigger({ things: ts, hid: hid === null ? undefined : hid, lit: lit, press: n.getAttribute(TL ? TL.attr : "data-cv") });
        if (!T.did) return false;
        if (T.did === "go") {
          if (T.go.go === "step") { if (order().indexOf(T.go.to) < 0) return false; go(T.go.to); return true; }
          if (typeof o.go !== "function") return false;
          o.go(T.go); return true;
        }
        halt(); run = false; hid = T.hid; lit = T.lit; paint(); return true;
      },
      reset: function () { halt(); run = false; if (trail.length) went = trail; at = null; trail = []; undo(); heard = {}; WAITING = ""; var r = root(); if (r) Array.prototype.forEach.call(r.querySelectorAll(".cv-guess, .cv-guess-wait"), function (x) { if (x.classList.contains("cv-guess")) x.remove(); else x.classList.remove("cv-guess-wait"); }); paint({ now: true }); }
    };
    return api;
  }


  // ---- the charts move between two states (plan step Y6; the owner's observation 95, idea D: "the charts animating"): a step that
  // changes the view draws its charts again under the new filters; each mark that stood before grows or shrinks from the size it had
  // to the size it has now, and a mark that is new rises as a chart always does. One rule for a slide and a dashboard, on the
  // drawing as it stands, keeping nothing. A chart's marks are found by the engine's own classes: a column's part (`.col .sg`, a stack
  // `.col .sgs`, `.col .bar`) grows upright, a bar's track (`.track i`, `.ax i`) across. Reduced motion: nothing moves.
  //   markSizes(root)          -> { "<thing>|<n>": [width, height] } of every mark drawn under `root` (its thing: the tile or thing it stands in)
  //   markMorph(root, was, ms) -> how many marks were carried from their size in `was` to the size they have now, in `ms` (600)
  var MARKS = ".col .sg, .col .sgs, .col .bar, .track i, .ax i";
  function markKeys(root) {
    var out = [], seen = {}; if (!root || !root.querySelectorAll) return out;
    Array.prototype.forEach.call(root.querySelectorAll(MARKS), function (m) {
      var t = m.closest("[data-wg], [data-id]"), k = t ? t.getAttribute("data-wg") || t.getAttribute("data-id") : "-"; seen[k] = (seen[k] || 0) + 1;
      out.push({ k: k + "|" + seen[k], m: m, up: !!m.closest(".col") });
    });
    return out;
  }
  function markSizes(root) { var o = {}; markKeys(root).forEach(function (x) { var r = x.m.getBoundingClientRect(); o[x.k] = [r.width, r.height]; }); return o; }
  function markMorph(root, was, ms) {
    if (!was || typeof window === "undefined" || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) return 0;
    var n = 0; ms = ms || 600;
    markKeys(root).forEach(function (x) {
      var b = was[x.k]; if (!b || typeof x.m.animate !== "function") return;
      var r = x.m.getBoundingClientRect(), a = x.up ? b[1] : b[0], z = x.up ? r.height : r.width; if (!(a > 0) || !(z > 0) || Math.abs(a - z) < 0.5) return;
      x.m.style.animation = "none"; var base = getComputedStyle(x.m).transform; base = base && base !== "none" ? base + " " : "";
      var f = Math.max(0.02, Math.min(50, a / z)), sc = x.up ? "scaleY(" : "scaleX(";
      x.m.animate([{ transform: base + sc + f + ")" }, { transform: base + sc + "1)" }], { duration: ms, easing: "cubic-bezier(.2,.7,.2,1)" }); n++;
    });
    return n;
  }
  // ---- a step's view walked (step AF-I; audit AU3 N2: one walk for a slide and a dashboard). As a step is taken the view it keeps is put
  // on; the view as it stood before the first step that changed it is kept, and given back once the steps are let go; a step that keeps
  // no view leaves the view as it stands, so a walk builds its story; the marks are carried from the size they had (`markMorph`). What
  // a view is and how it is put on is the surface's own (a slide's several pages, a dashboard's one page: `slide-filters`). Nothing kept.
  // Going back over a step that laid a view of its own (step SW2, point F637), the view is again the one the step gone back to was left under, a press of
  // the reader's on the way with it; where that step was not walked here (a chip pressed, the drawing come back to at its last step: `land`), it is what
  // the steps that lead to it lay, one over the other. `way`: those steps, `at` itself the last (the stepper's `way`).
  //   viewWalk({ of(at) -> the view the step keeps (undefined: none), now() -> the view as it stands, put(view, back), root() -> the
  //   drawing, same(a, b) -> true when two views are one, over(a, b)? -> the view `b` laid over `a` (none: `b` alone) }) -> { go(at, way, land) -> true when the view changed, drop() (the step it stands on forgotten, the view before kept), reset() (both let go) }
  function viewWalk(o) {
    var AT = null, BASE, WAY = [], LEFT = {};                        // WAY: the steps that led to the one that stands; LEFT: the view each of them was left under
    function laid(id) { return o.of(id) !== undefined; }
    function told(way) { return way.filter(laid).reduce(function (g, id) { var v = o.of(id); return o.over ? o.over(g, v) : v; }, BASE); }
    return { drop: function () { AT = null; WAY = []; }, reset: function () { AT = null; BASE = undefined; WAY = []; LEFT = {}; }, go: function (at, way, land) {
      at = at || null; if (at === AT) return false;
      var g, whole = !at, to = at ? WAY.indexOf(at) : -1, over = to >= 0 && WAY.slice(to + 1).some(laid);
      if (AT) LEFT[AT] = o.now();
      if (to >= 0) WAY.slice(to + 1).forEach(function (id) { delete LEFT[id]; });
      AT = at; WAY = !at ? [] : way && way.length ? way.slice() : [at]; if (!at) LEFT = {};
      if (at) {
        if (over || (land && WAY.some(laid))) { whole = true; if (BASE === undefined) BASE = o.now(); g = (over && LEFT[at]) || told(WAY); }
        else { g = to >= 0 && laid(at) && LEFT[at] || o.of(at); if (g === undefined) return false; if (BASE === undefined) BASE = o.now(); }
      }
      else { if (BASE === undefined) return false; g = BASE; BASE = undefined; }
      if (o.same && o.same(g, o.now())) return false;
      var R = o.root(), was = R && R.isConnected ? markSizes(R) : null;
      o.put(g, whole);
      R = o.root(); if (was && R && R.isConnected) markMorph(R, was);
      return true;
    } };
  }
  // ---- Play, thing by thing (plan step AF-F; audit AU2 F4, the owner's observation 326: "Build all three for slides"). ONE player of a
  //     drawing that has no steps of its own, for a dashboard's tiles and a slide's things alike: each thing in reading order (`readOrder`)
  //     takes its turn for `secs` seconds, the drawing lays it (`lay(id, fresh)`: "" when none), `change()` is told each turn. Nothing kept.
  //   readOrder([{ id, x, y }], row) -> [ids]: top to bottom, then left to right; two tops nearer than `row` stand on one line (stepRead's rule)
  //   thingPlay({ ids: () -> [ids], lay(id, fresh), secs, change(), can() }) -> { start(), stop(), on(), at(), relay() }
  function readOrder(list, row) {
    var r = +row > 0 ? +row : READ_ROW;
    return (Array.isArray(list) ? list : []).filter(function (t) { return isObj(t) && t.id; }).map(function (t, k) { return { t: t, k: k }; })
      .sort(function (a, b) { var dy = (+a.t.y || 0) - (+b.t.y || 0); return (Math.abs(dy) > r ? dy : (+a.t.x || 0) - (+b.t.x || 0)) || a.k - b.k; }).map(function (x) { return String(x.t.id); });
  }
  // ---- several things chosen (step PC1b, the points B9 and B10): one rule for a slide's things and a dashboard's tiles, on boxes alone
  //   picked(sel, ids)     Shift and a press: `ids` (a thing, a group's members) join what is chosen, or leave it where all of them were
  //   inFrame(r, boxes)    which of `boxes` ([{ id, x, y, w, h }]) stand whole in a frame drawn round them -> [ids]; `slack`: how far one may reach out
  //   lineUp(how, boxes, page)   how far each box moves -> [{ dx, dy }]: "aleft", "acenter", "aright", "atop", "amiddle", "abottom" to what holds them all (one
  //                        alone: to the page), "dh", "dv" the first and the last where they stand and the gaps between equal (three at least)
  function picked(sel, ids) { return ids.every(function (x) { return sel.indexOf(x) >= 0; }) ? sel.filter(function (x) { return ids.indexOf(x) < 0; }) : sel.concat(ids.filter(function (x) { return sel.indexOf(x) < 0; })); }
  function inFrame(r, boxes, slack) { var s = +slack || 0; return !r ? [] : boxes.filter(function (q) { return q.x >= r.x - s && q.y >= r.y - s && q.x + q.w <= r.x + r.w + s && q.y + q.h <= r.y + r.h + s; }).map(function (q) { return q.id; }); }
  function lineUp(how, boxes, page) {
    var out = boxes.map(function () { return { dx: 0, dy: 0 }; }), n = boxes.length; if (!n) return out;
    function low(k) { return Math.min.apply(null, boxes.map(function (b) { return b[k]; })); } function far(k, l) { return Math.max.apply(null, boxes.map(function (b) { return b[k] + b[l]; })); }
    if (how === "dh" || how === "dv") {
      if (n < 3) return out; var key = how === "dh" ? "x" : "y", len = how === "dh" ? "w" : "h", L = boxes.map(function (b, i) { return { b: b, i: i }; }).sort(function (a, b) { return a.b[key] - b.b[key]; });
      var first = L[0].b, last = L[n - 1].b, gap = (last[key] + last[len] - first[key] - L.reduce(function (s, u) { return s + u.b[len]; }, 0)) / (n - 1), at = first[key];
      L.forEach(function (u) { out[u.i][how === "dh" ? "dx" : "dy"] = at - u.b[key]; at += u.b[len] + gap; }); return out;
    }
    var x0 = low("x"), y0 = low("y"), T = n === 1 && page ? page : { x: x0, y: y0, w: far("x", "w") - x0, h: far("y", "h") - y0 };
    return boxes.map(function (b) { return { dx: how === "aleft" ? T.x - b.x : how === "acenter" ? T.x + T.w / 2 - (b.x + b.w / 2) : how === "aright" ? T.x + T.w - (b.x + b.w) : 0, dy: how === "atop" ? T.y - b.y : how === "amiddle" ? T.y + T.h / 2 - (b.y + b.h / 2) : how === "abottom" ? T.y + T.h - (b.y + b.h) : 0 }; });
  }
  function thingPlay(o) {
    o = o || {}; var P = null;
    function secs() { var v = typeof o.secs === "function" ? +o.secs() : +o.secs; return v >= STEP_S[0] && v <= STEP_S[1] ? v : 4; }
    function tell() { if (typeof o.change === "function") o.change(); }
    function lay(fresh) { if (typeof o.lay === "function") o.lay(P ? P.ids[P.i] || "" : "", !!fresh); }
    function tick() {
      if (!P) return; P.t = null; P.i++;
      if (P.i >= P.ids.length || (typeof o.can === "function" && !o.can())) { api.stop(); return; }
      lay(true); tell(); P.t = G.setTimeout(tick, secs() * 1000);
    }
    var api = {
      start: function () { api.stop(); var ids = typeof o.ids === "function" ? o.ids() : []; if (!Array.isArray(ids) || ids.length < 2) return false; P = { ids: ids.slice(), i: -1, t: null }; tick(); return true; },
      stop: function () { if (!P) return; if (P.t) G.clearTimeout(P.t); P = null; lay(false); tell(); },
      on: function () { return !!P; }, at: function () { return P ? P.ids[P.i] || "" : ""; },
      relay: function () { if (P) lay(false); }                     // the drawing was made again: the turn laid on it as it stands
    };
    return api;
  }

  G.PORTAL.canvas = {
    htmlRule: htmlRule, htmlDoc: htmlDoc, htmlStill: htmlStill,          // a live object (step N13): the fixed rule, what its locked frame shows, its still picture
    KINDS: KINDS, LIMITS: LIMITS, TOKENS: TOKENS, PRESETS: PRESETS, FORMS: FORMS, LINES: LINES, BENDS: BENDS, joins: joins, route: route, sites: sites, ENDS: ENDS, ROLES: ROLES,
    clean: clean, obj: obj, fmt: fmt, lookRead: lookRead, lookWrite: lookWrite, boxStyle: boxStyle, PAGE_INKS: PAGE_INKS, paras: paras, marksOf: marksOf, web: webOf, wordsIn: wordsIn, WORD_PT: WORD_PT, table: table, troom: troom, tspilt: tspilt, tcols: tcols, tcover: tcover, byValue: byValue, cvFacts: cvFacts, cvFace: cvFace, figure: slFigure, id: newId, TSTYLES: TSTYLES, tlook: tlook, tkey: tkey, laid: laid, tnum: tnum, tfmt: tfmt, tsay: tsay, tbody: tbody, tdate: tdate, tdfmt: tdfmt, NFS: NFS, CVS: CVS, FLS: FLS, tshow: tshow, tview: tview, tvals: tvals, tfigs: tfigs, LFORMS: LFORMS, thid: thid, tgroups: tgroups, ttick: ttick, tfind: tfind, trepl: trepl, tcsv: tcsv, csvText: csvText, tsheet: tsheet, numFmt: xfmt, thash: thash, tlink: tlink, sheet: sheet, tkeep: tkeep, tcalc: tcalc, tres: tres, tput: tput, formula: formula, tfMenu: tfMenu, tfShut: function () { if (TF_OPEN) TF_OPEN.shut(); }, tfit: fitCells, TPAD: TPAD,
    headFit: headFit, house: house, std: std, scratch: scratch, look: lookOf, size: sizeOf, resolve: resolve, frameOf: frameOf, draw: draw, mini: mini, says: says, canvas: canvasOfT, groundPic: groundPic, groundCss: groundCss, gradOf: gradOf,
    tiles: tilesBase, carry: { theme: carryTheme, base: carryBase, slide: carrySlide }, flow: flow, toFlow: toFlow, rehome: rehome, fresh: fresh, lay: lay, room: room, framed: framed, looks: looks, pageFilt: pageFilt,
    unfilled: unfilled, inkF: inkF, mainOf: function (theme) { return slMain(theme).m; }, stamp: function (v) { return hash(JSON.stringify(v === undefined ? null : v)); }, fromFile: fromFile, design: design, faceKind: faceKind, face: face, standIn: standIn, faceHas: faceHas, fitIn: fitIn, scaleObj: scaleObj, fitted: fitted, opened: opened, owned: owned, fileKind: fileKind, curve: curve, curveBox: curveBox, curveSvg: curveSvg, WARPS: WARPS, stops: stops, dash: dash, DASHES: DASHES, PATTERNS: PATTERNS, TEXTURES: TEXTURES, patternTile: patternTile, texture: texture, lstops: lstops, headSize: headSize, stopsOf: stopsOf, BEVELS: BEVELS, MATERIALS: MATERIALS, LIGHTS: LIGHTS, fxOne: fxOne, shadowAt: shadowAt, FX_PRESETS: FX_PRESETS, wordCss: wordCss, TEXT_STYLES: TEXT_STYLES, TS_KEYS: TS_KEYS, textStyle: textStyle, WORD_STYLES: WORD_STYLES, WS_KEYS: WS_KEYS, wordStyle: wordStyle, styled: styled, paintOf: paintOf, groupIn: groupIn, groupOut: groupOut, animFor: animFor,
    palette: palette, worn: worn, tokens: tokens, ink: ink, hintInk: hintInk, over: mix, lum: lum, contrast: contrast, legible: legible, onAcc: onAcc, lit: lit, litShade: litShade, reface: reface, tileFace: tileFace, tableTile: tableTile, chartTile: chartTile, blockTile: blockTile, thingTile: thingTile, TILE_PX: TILE_PX, tileThing: tileThing, tileLook: tileLook, picDims: picDims, picTile: picTile, tileScale: tileScale, tileFace: tileFace, hex: hexOf,
    mover: mover, linePulse: linePulse, PULSE_MS: PULSE_MS, moLists: moLists, lookLay: lookLay, lookUnlay: lookUnlay, blkFigs: blkFigs, blkFrames: blkFrames, blkDraw: blkDraw, blkLay: blkLay, blkTones: blkTones,      // things that follow a driver (plan step L1): templates/canvas/moving.js
    scaleObj: scaleObj, appears: appears, stepsHid: stepsHid, step: step, stepShow: stepShow, stepper: stepper, stepView: stepView, markSizes: markSizes, markMorph: markMorph, viewWalk: viewWalk, thingPlay: thingPlay, readOrder: readOrder, picked: picked, inFrame: inFrame, lineUp: lineUp, stripTile: stripTile, stepMarks: stepMarks, stepMark: stepMark, stepMove: stepMove, stepRead: stepRead, stepTrack: stepTrack, READ_ROW: READ_ROW, partName: partName, partClean: partClean, partWays: partWays, partLay: partLay, PART_K: PART_K, PART_N: PART_N, PART_FAINT: PART_FAINT, ROW_FAINT: ROW_FAINT, SPOT_FS: SPOT_FS, spotClean: spotClean, ENTERS: ENTERS, ENTER_SIDES: ENTER_SIDES, ENTER_SIDED: ENTER_SIDED, STEP_TMS: STEP_TMS, STEP_FOLLOW: STEP_FOLLOW, OUTS: OUTS, STEP_NT: STEP_NT, STEP_PACE: STEP_PACE, TRAIL: TRAIL, ENTER_D: ENTER_D, ENTER_S: ENTER_S, enterCan: enterCan, enterClean: enterClean, enterRead: enterRead, enterTimes: enterTimes, enterKeys: enterKeys, enterPlay: enterPlay, stepId: newStep, STEP_S: STEP_S, STEP_PT: STEP_PT, STEP_DIM: DIM, trigger: trigger, ON_DO: ON_DO, ON_GO: ON_GO, onOf: onOf, onTake: onTake, ON_TAB: ON_TAB, ON_REL: ON_REL, buttonGo: buttonGo,
    geom: geom, preset: preset, fixed: fixed, n: n,
    wordsBox: wordsBox,
    defs: { of: defOf, handles: defHandles, has: function (k) { return !!defParse(k); }, names: function () { return Object.keys(PDEFS); } },      // the format's own preset shapes, read from their table (plan step SH1)
    SHAPES: SHAPES, HEADS: HEADS, NUMS: NUMS, IC: IC
  };

  // the names that follow one another, and the order of words and figures (`order`, said with `series` below): the table's rules ask both
  // in a downloaded file too, so they stand before the part of the app alone (step EN11: a file with a table on a slide stopped)
  var RUNS_ON = [
    ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
    ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"],
    ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
    ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"],
    ["Q1", "Q2", "Q3", "Q4"]
  ];
  var ALIKE = new Intl.Collator(undefined, { numeric: true, sensitivity: "base" }).compare;      // localeCompare's order with these options, its reader made once: 250,000 words in a second and a half, not fifteen (step TE1c)
  function orderOf(d) {
    d = d || {};
    var keys = (Array.isArray(d.keys) ? d.keys : []).map(function (t) { return String(t == null ? "" : t).trim(); }), down = !!d.down;
    var rank = keys.map(function (t, i) { var x = orderOf.rank(t); x.i = i; return x; });
    rank.sort(function (a, b) { return orderOf.apart(a, b, down) || a.i - b.i; });
    return rank.map(function (r) { return r.i; });
  }
  // its two halves (step TE2c: whether a column still stands in the order it was put in is asked a pair at a time): what one value is, and how two stand apart
  orderOf.rank = function (t) { t = String(t == null ? "" : t).trim(); var f = t ? tnum(t) || tdate(t) : null; return { t: t, kind: !t ? 2 : f ? 0 : 1, v: f ? f.v : 0 }; };      // a date by its day (step N15b)
  orderOf.apart = function (a, b, down) {
    if (a.kind !== b.kind) return a.kind === 2 ? 1 : b.kind === 2 ? -1 : (a.kind - b.kind) * (down ? -1 : 1);
    var c = a.kind === 0 ? a.v - b.v : a.kind === 1 ? ALIKE(a.t, b.t) : 0; return down ? -c : c;
  };
  /*app<*/
  // ---- lining things up while they are moved or sized (plan step S6b; the owner's observation 24b, "Full smart guides": "lines when
  // edges or centres line up with another shape or the slide, equal-spacing arrows when three shapes are evenly spaced, and while
  // resizing a box snaps to the same width or height as a box"). One rule on plain boxes, in whatever unit they come in: it is told the
  // box that moves or is sized and what stands around it, and says where the box goes and what to draw. It keeps nothing, draws
  // nothing and knows nothing of what the boxes are (the editing screen draws what it returns on its own layer; any other place that
  // lays boxes out by hand can ask it the same way).
  //   snap({ op, box, edges, others, frames, reach, grid, base, least, ratio, match }) -> { x, y, w, h, guides, gaps, sizes, by }
  //     op      "move": the box goes where an edge or the middle of it meets a line, or where it stands evenly spaced;
  //             "size": the sides its handle moves (`edges`: of n, e, s, w) meet a line, or it becomes as wide or as high as another box
  //     box     { x, y, w, h }: where the pointer has it, before anything holds it
  //     others  the other boxes [{ x, y, w, h }]: lined up with, spaced against, sized as (one with no place, { w, h }, is only sized as)
  //     frames  boxes that are only lined up with [{ x, y, w, h }] (a page, its main area)
  //     reach   how near counts (none: nothing is lined up); grid, base: the step that holds where nothing is in reach and where it
  //             starts ({ x, y }; none: no step); least [w, h]: the least a sized box may be; ratio: its width over its height, kept
  //             (a corner's handle); match: false, a sized box is not set against the others' sizes (a line)
  //   -> the box's place and size, and what to draw:
  //      guides  [{ axis: "x" | "y", at, from, to }]: a line at `at` on that axis, from..to on the other, through every box that shares it
  //      gaps    [{ axis, from, to, at }]: an arrow along that axis from..to in a gap (`at` on the other axis); equal gaps come in twos
  //      sizes   [{ axis: "w" | "h", size, of: [places in `others`] }]: the boxes that are as wide (as high) as the box is now
  //      by      { x, y }: what holds each axis: "line", "gap", "size", "grid" or ""
  //   On each axis the nearest in reach wins (a line before a gap or a size that is as near); with nothing in reach the step holds.
  //   Equal spacing is against the nearest box on each side in the box's row (or column), or the two nearest on one side.
  // It is the app's alone (the editing screen asks it): a downloaded file, which changes nothing, does not carry it.
  var SNAP_AX = { x: ["x", "w", "y", "h"], y: ["y", "h", "x", "w"] };
  function snap(d) {
    d = isObj(d) ? d : {};
    function fin(v) { return typeof v === "number" && isFinite(v); }
    function boxOf(o, i) { return isObj(o) && fin(o.w) && fin(o.h) ? { x: o.x, y: o.y, w: Math.max(0, o.w), h: Math.max(0, o.h), i: i, at: fin(o.x) && fin(o.y) } : null; }
    var B = boxOf(d.box, -1), b = B && B.at ? { x: B.x, y: B.y, w: B.w, h: B.h } : { x: 0, y: 0, w: 0, h: 0 };
    var reach = fin(d.reach) && d.reach > 0 ? d.reach : 0, eps = Math.max(1e-9, reach / 1000), grid = fin(d.grid) && d.grid > 0 ? d.grid : 0, base = isObj(d.base) ? d.base : {};
    var O = reach ? (Array.isArray(d.others) ? d.others : []).map(boxOf).filter(Boolean) : [], F = reach ? (Array.isArray(d.frames) ? d.frames : []).map(boxOf).filter(function (o) { return o && o.at; }) : [];
    var L = O.filter(function (o) { return o.at; }).concat(F), out = { x: b.x, y: b.y, w: b.w, h: b.h, guides: [], gaps: [], sizes: [], by: { x: "", y: "" } };
    function linesOf(o, k) { var p = SNAP_AX[k][0], l = SNAP_AX[k][1]; return [o[p], o[p] + o[l] / 2, o[p] + o[l]]; }
    function step(v, k) {                                             // a value on the grid, which starts at `base`
      if (!grid) return v; var b0 = fin(base[k]) ? base[k] : 0, inv = Math.round(1 / grid);
      return Math.abs(inv * grid - 1) < 1e-9 ? b0 + Math.round((v - b0) * inv) / inv : b0 + Math.round((v - b0) / grid) * grid;
    }
    // the others in the box's row (axis x) or column (axis y): those before it and those after it, the nearest first
    function row(c, k) {
      var p = SNAP_AX[k][0], l = SNAP_AX[k][1], q = SNAP_AX[k][2], m = SNAP_AX[k][3];
      var R = O.filter(function (o) { return o.at && o[q] < c[q] + c[m] - eps && o[q] + o[m] > c[q] + eps; });
      return { a: R.filter(function (o) { return o[p] + o[l] <= c[p] + reach && o[p] < c[p]; }).sort(function (u, v) { return (v[p] + v[l]) - (u[p] + u[l]); }),
        z: R.filter(function (o) { return o[p] >= c[p] + c[l] - reach && o[p] + o[l] > c[p] + c[l]; }).sort(function (u, v) { return u[p] - v[p]; }) };
    }
    // where the box stands evenly spaced on an axis: between its nearest neighbours, or as far from the nearest as that one is from the next
    function spaced(c, k) {
      var p = SNAP_AX[k][0], l = SNAP_AX[k][1], R = row(c, k), A1 = R.a[0], Z1 = R.z[0], res = [], end = function (o) { return o[p] + o[l]; };
      if (A1 && Z1) { var free = Z1[p] - end(A1) - c[l]; if (free > 2 * eps) res.push({ at: end(A1) + free / 2, pairs: [[A1, null], [null, Z1]] }); }
      var A2 = A1 ? R.a.filter(function (o) { return o !== A1 && end(o) <= A1[p] + eps; })[0] : null, Z2 = Z1 ? R.z.filter(function (o) { return o !== Z1 && o[p] >= end(Z1) - eps; })[0] : null;
      if (A2 && A1[p] - end(A2) > eps) res.push({ at: end(A1) + (A1[p] - end(A2)), pairs: [[A2, A1], [A1, null]] });
      if (Z2 && Z2[p] - end(Z1) > eps) res.push({ at: Z1[p] - (Z2[p] - end(Z1)) - c[l], pairs: [[null, Z1], [Z1, Z2]] });
      return res;
    }
    // what to draw for the box where it stands now: the lines its own lines (`vals`) share with the others and the frames
    function guidesOf(c, k, vals) {
      var q = SNAP_AX[k][2], m = SNAP_AX[k][3], hits = [];
      L.forEach(function (o) { linesOf(o, k).forEach(function (at) { if (vals.some(function (v) { return Math.abs(at - v) <= eps; })) hits.push({ at: at, a: o[q], z: o[q] + o[m] }); }); });
      hits.sort(function (u, v) { return u.at - v.at; });
      var res = [], g = null;
      hits.forEach(function (h) { if (g && h.at - g.at <= eps) { g.from = Math.min(g.from, h.a); g.to = Math.max(g.to, h.z); } else { g = { axis: k, at: h.at, from: Math.min(c[q], h.a), to: Math.max(c[q] + c[m], h.z) }; res.push(g); } });
      return res;
    }
    function gapsOf(c, k) {
      var p = SNAP_AX[k][0], l = SNAP_AX[k][1], q = SNAP_AX[k][2], m = SNAP_AX[k][3], res = [];
      function mid(u, v) { var a = Math.max(u[q], v[q]), z = Math.min(u[q] + u[m], v[q] + v[m]); return z > a ? (a + z) / 2 : (u[q] + u[m] / 2 + v[q] + v[m] / 2) / 2; }
      spaced(c, k).forEach(function (s) {
        if (Math.abs(s.at - c[p]) > eps) return;
        var three = []; s.pairs.forEach(function (pr) { pr.forEach(function (o) { o = o || c; if (three.indexOf(o) < 0) three.push(o); }); });
        var a3 = Math.max.apply(null, three.map(function (o) { return o[q]; })), z3 = Math.min.apply(null, three.map(function (o) { return o[q] + o[m]; }));      // where the three stand side by side, the two arrows lie on one line
        s.pairs.forEach(function (pr) {
          var u = pr[0] || c, v = pr[1] || c, g = { axis: k, from: u[p] + u[l], to: v[p], at: z3 > a3 ? (a3 + z3) / 2 : mid(u, v) };
          if (!res.some(function (x) { return Math.abs(x.from - g.from) <= eps && Math.abs(x.to - g.to) <= eps; })) res.push(g);      // a gap two ways of standing evenly share is drawn once
        });
      });
      return res;
    }
    if (!B || !B.at) return out;
    if (d.op === "size") {
      var ed = String(d.edges || ""), least = Array.isArray(d.least) ? d.least : [], match = d.match !== false;
      var ax = {};                                                    // on each axis the handle moves: the side that stays, which way the other lies from it, how far
      if (ed.indexOf("e") >= 0 || ed.indexOf("w") >= 0) ax.x = ed.indexOf("e") >= 0 ? { f: b.x, sg: 1, len: b.w } : { f: b.x + b.w, sg: -1, len: b.w };
      if (ed.indexOf("s") >= 0 || ed.indexOf("n") >= 0) ax.y = ed.indexOf("s") >= 0 ? { f: b.y, sg: 1, len: b.h } : { f: b.y + b.h, sg: -1, len: b.h };
      var cands = function (k) {                                      // what a sized side has in reach: a line it meets, a size the box takes
        var A = ax[k], l = SNAP_AX[k][1], v = A.f + A.sg * A.len, res = [];
        L.forEach(function (o) { linesOf(o, k).forEach(function (at) { var n = (at - A.f) * A.sg; if (Math.abs(at - v) <= reach && n >= 0) res.push({ len: n, d: Math.abs(at - v), by: "line" }); }); });
        if (match) O.forEach(function (o) { if (o[l] > reach && Math.abs(o[l] - A.len) <= reach) res.push({ len: o[l], d: Math.abs(o[l] - A.len), by: "size" }); });
        return res.sort(function (u, w) { return Math.abs(u.d - w.d) > 1e-12 ? u.d - w.d : (u.by === "line" ? 0 : 1) - (w.by === "line" ? 0 : 1); })[0] || null;
      };
      var onGrid = function (k) { var A = ax[k]; if (!grid) return; A.len = Math.max(0, (step(A.f + A.sg * A.len, k) - A.f) * A.sg); out.by[k] = "grid"; };
      var ratio = fin(d.ratio) && d.ratio > 0 && ax.x && ax.y ? d.ratio : 0;
      if (ratio) {                                                    // its shape kept: the side the pointer leads decides, the other follows
        var lead = ax.x.len >= ax.y.len * ratio ? "x" : "y";
        if (lead === "x") ax.y.len = ax.x.len / ratio; else ax.x.len = ax.y.len * ratio;
        var cx = cands("x"), cy = cands("y"), pick = cx && cy ? (cy.d < cx.d - 1e-12 ? "y" : "x") : cx ? "x" : cy ? "y" : "";
        if (pick) { ax[pick].len = (pick === "x" ? cx : cy).len; out.by[pick] = (pick === "x" ? cx : cy).by; } else { pick = lead; onGrid(lead); }
        if (pick === "x") ax.y.len = ax.x.len / ratio; else ax.x.len = ax.y.len * ratio;
        var lw = Math.max(fin(least[0]) ? least[0] : 0, (fin(least[1]) ? least[1] : 0) * ratio);      // the least width at which both sides are as large as they must be, its shape kept: also when it is pulled to nothing, or past the corner across
        if (ax.x.len < lw - 1e-12) { ax.x.len = lw; ax.y.len = lw / ratio; out.by.x = out.by.y = ""; }
      } else ["x", "y"].forEach(function (k, i) {
        if (!ax[k]) return; var c = cands(k);
        if (c) { ax[k].len = c.len; out.by[k] = c.by; } else onGrid(k);
        if (fin(least[i]) && ax[k].len < least[i]) { ax[k].len = least[i]; out.by[k] = ""; }
      });
      if (ax.x) { out.w = ax.x.len; out.x = ax.x.sg > 0 ? ax.x.f : ax.x.f - ax.x.len; }
      if (ax.y) { out.h = ax.y.len; out.y = ax.y.sg > 0 ? ax.y.f : ax.y.f - ax.y.len; }
      ["x", "y"].forEach(function (k) {
        if (!ax[k] || !reach) return; var l = SNAP_AX[k][1];
        out.guides = out.guides.concat(guidesOf(out, k, [ax[k].f + ax[k].sg * ax[k].len]));
        var same = match ? O.filter(function (o) { return o[l] > reach && Math.abs(o[l] - out[l]) <= eps; }).map(function (o) { return o.i; }) : [];
        if (same.length) out.sizes.push({ axis: l, size: out[l], of: same });
      });
      return out;
    }
    ["x", "y"].forEach(function (k) {                                  // a move: on each axis the nearest line or even spacing, else the grid
      var p = SNAP_AX[k][0], l = SNAP_AX[k][1], v = b[p], best = null;
      L.forEach(function (o) { linesOf(o, k).forEach(function (at) { [v, v + b[l] / 2, v + b[l]].forEach(function (own) { var dd = at - own; if (Math.abs(dd) <= reach && (best === null || Math.abs(dd) < Math.abs(best) - 1e-12)) { best = dd; out.by[k] = "line"; } }); }); });
      spaced(b, k).forEach(function (s) { var dd = s.at - v; if (Math.abs(dd) <= reach && (best === null || Math.abs(dd) < Math.abs(best) - 1e-12)) { best = dd; out.by[k] = "gap"; } });
      if (best !== null) out[p] = v + best; else if (grid) { out[p] = step(v, k); out.by[k] = "grid"; }
    });
    if (reach) ["x", "y"].forEach(function (k) {
      var p = SNAP_AX[k][0], l = SNAP_AX[k][1];
      out.guides = out.guides.concat(guidesOf(out, k, [out[p], out[p] + out[l] / 2, out[p] + out[l]]));
      out.gaps = out.gaps.concat(gapsOf(out, k));
    });
    return out;
  }
  G.PORTAL.canvas.snap = snap;

  // ---- lines that stay joined (plan step S6c; the owner's observation 24b, "Stay joined, follow": "shapes show their connection dots
  // while a line is drawn; its end joins one and stays joined; moving or resizing either shape moves the line"), redesigned by round
  // step R9 (the owner's observation 50: "designed as a box rather than connecting points and reorganizing those connecting points";
  // chosen: a handle on the bend, routing out of the side and round, the whole line dragged, each form's own connection points).
  // One rule on plain boxes and points, in whatever unit they come in, beside `snap`: it says where the dots of a box are, which dot
  // an end let go at a point would join, where a line's two ends are, where a line lies from one point to another, which way it bends
  // and where, the corners it runs through and the handles that move its bends, and where the lines go whose ends name a box once the
  // boxes have moved. It keeps nothing, draws nothing and knows nothing of what the boxes are (the editing screen draws the dots and
  // asks it; whoever moves a box asks it to bring the lines along).
  //   a box: { x, y, w, h, rot, sites }. `sites`: its own dots, [{ x, y, out: [ux, uy] }], each a place in the box as parts of its
  //     width and height (0 to 1; a point may lie beyond the box) and the way a line leaves there; none: the middle of its top (0),
  //     of its left side (1), of its foot (2) and of its right side (3). A dot's `d` is its place in that list
  //   join({ op: "dots", box })                       -> [{ d, x, y, out }]
  //     the dots of a box, turned with a turned box (`rot`, degrees, about its middle)
  //   join({ op: "near", at, boxes, reach, skip })    -> { i, d, x, y, out } | null
  //     the dot an end let go at the point `at` would join: the nearest dot of `boxes` within `reach` (none beyond it, and none of
  //     `skip`: [{ i, d }], dots that may not be taken); `i`: its box's place in `boxes`
  //   join({ op: "ends", line })                      -> [{ x, y }, { x, y }]
  //     where a line's start and its end are: two corners of its box { x, y, w, h, fh, fv, rot } (flipped across: its start on the
  //     right; flipped up and down: at the foot), turned with a turned line
  //   join({ op: "lay", from, to, bends, way, bend, hand, was, margin, avoid, step }) -> { x, y, w, h, fh, fv, way, bend }
  //     a line's place from the point `from` to the point `to` ({ x, y, out, box }): the box round the two and the corner it starts at.
  //     `step`: what a place is kept to (each end is brought to it first, so both ends stand exactly where the box says). A line that
  //     bends (`bends`) is routed by its ends: an end joined to a dot (`out`: the way out there; `box`: the thing it belongs to, to
  //     keep clear of) leaves straight out of that side. Two dots that face one another: across, a bend half way, across (way "" or
  //     "v"); the far one behind: out, round between or beside the two things and in (five parts, "h5", "v5"). Two dots that face
  //     the same way: out beyond both things, across and back (three parts whose bend lies beyond the line's box). Two dots square
  //     to one another: one corner ("hv", "vh") where that leaves both straight out, else out, round and in (four parts, "h4",
  //     "v4"). An end joined to nothing follows the other; with neither joined the line keeps the `way` and the `bend` it is given.
  //     `margin`: how far a line runs out of a dot before it turns round a thing. `avoid`: boxes a bend half way keeps clear of
  //     where it can. `bend`: where the line bends, lengths from its start in its own frame (see `route`); returned only where it is
  //     not half way. `hand`: the bends given were set by hand: they stand while the line keeps its way, in proportion as the line
  //     grows or shrinks (`was`: { w, h } as it stood)
  //   join({ op: "follow", lines, boxes, step, margin, avoid }) -> [{ x, y, w, h, fh, fv, way, bend } | null]
  //     each line ({ x, y, w, h, fh, fv, rot, bends, way, bend, hand, from, to }) laid again as the boxes stand now: an end that
  //     names a box (`from`, `to`: { i, d }, the box's place in `boxes` and its dot) goes to that dot, an end that names none stays
  //     where it is. The place returned is upright (a turned line stands unturned from then on); a line that names no box: null
  //   join({ op: "path", line })                      -> { pts: [{ x, y }], handles: [{ i, x, y, axis }] }
  //     the corners a line runs through on the page (`line`: { x, y, w, h, fh, fv, rot, bends, way, bend }), and a handle for each of
  //     its bends: the middle of the part that bend moves, and the axis it moves along ("x" or "y", in the line's own frame)
  //   join({ op: "bend", line, i, at })               -> [lengths]
  //     the line's bends with bend `i` moved to the point `at`
  // It is the app's alone, as `snap` is: a downloaded file, which changes nothing, does not carry it.
  var JOIN_OUT = [[0, -1], [-1, 0], [0, 1], [1, 0]];                 // the way out of a box at each dot: its top, its left side, its foot, its right side
  function join(d) {
    d = isObj(d) ? d : {};
    function fin(v) { return typeof v === "number" && isFinite(v); }
    function boxOf(o) { return isObj(o) && fin(o.x) && fin(o.y) && fin(o.w) && fin(o.h) ? o : null; }
    function point(o) { return isObj(o) && fin(o.x) && fin(o.y) ? o : null; }
    function turn(p, c, deg) {                                        // a point turned about another, clockwise as the eye sees it
      if (!fin(deg) || !deg) return p;
      var t = deg * Math.PI / 180, ca = Math.cos(t), sa = Math.sin(t), x = p[0] - c[0], y = p[1] - c[1];
      return [c[0] + x * ca - y * sa, c[1] + x * sa + y * ca];
    }
    function dotsOf(b) {
      var c = [b.x + b.w / 2, b.y + b.h / 2], W = Math.max(0, b.w), H = Math.max(0, b.h), hw = W / 2, hh = H / 2;
      var own = Array.isArray(b.sites) ? b.sites.filter(function (s) { return isObj(s) && fin(s.x) && fin(s.y) && Array.isArray(s.out) && fin(s.out[0]) && fin(s.out[1]); }) : [];
      if (own.length) return own.map(function (s, i) { var p = turn([b.x + s.x * W, b.y + s.y * H], c, b.rot); return { d: i, x: p[0], y: p[1], out: turn(s.out, [0, 0], b.rot) }; });
      return JOIN_OUT.map(function (u, i) { var p = turn([c[0] + u[0] * hw, c[1] + u[1] * hh], c, b.rot); return { d: i, x: p[0], y: p[1], out: turn(u, [0, 0], b.rot) }; });
    }
    function endsOf(l) {
      var c = [l.x + l.w / 2, l.y + l.h / 2], a = turn([l.fh ? l.x + l.w : l.x, l.fv ? l.y + l.h : l.y], c, l.rot), z = turn([l.fh ? l.x : l.x + l.w, l.fv ? l.y : l.y + l.h], c, l.rot);
      return [{ x: a[0], y: a[1] }, { x: z[0], y: z[1] }];
    }
    function hullOf(b) {                                              // the upright box round a box that may be turned
      b = boxOf(b); if (!b) return null;
      var c = [b.x + b.w / 2, b.y + b.h / 2], P = [[b.x, b.y], [b.x + b.w, b.y], [b.x + b.w, b.y + b.h], [b.x, b.y + b.h]].map(function (p) { return turn(p, c, b.rot); });
      var xs = P.map(function (p) { return p[0]; }), ys = P.map(function (p) { return p[1]; });
      return { x0: Math.min.apply(null, xs), y0: Math.min.apply(null, ys), x1: Math.max.apply(null, xs), y1: Math.max.apply(null, ys) };
    }
    var st = fin(d.step) && d.step > 0 ? d.step : 0, inv = st ? Math.round(1 / st) : 0;
    function kept(v) { return !st ? v : Math.abs(inv * st - 1) < 1e-9 ? Math.round(v * inv) / inv : Math.round(v / st) * st; }
    function axisOf(p) {                                              // the way out of a dot, as one of the four straight ways ([1,0], [-1,0], [0,1], [0,-1]); null for an end joined to nothing
      if (!Array.isArray(p.out) || !fin(p.out[0]) || !fin(p.out[1]) || (!p.out[0] && !p.out[1])) return null;
      return Math.abs(p.out[0]) >= Math.abs(p.out[1]) ? [p.out[0] < 0 ? -1 : 1, 0] : [0, p.out[1] < 0 ? -1 : 1];
    }
    var M = fin(d.margin) && d.margin > 0 ? d.margin : 0.25, AV = (Array.isArray(d.avoid) ? d.avoid : []).map(hullOf).filter(Boolean);
    // the corners of a line that bends, on the page, from the dot `a` to the dot `z`: null where the way it is given stands
    function corners(a, z) {
      var da = axisOf(a), dz = axisOf(z); if (!da && !dz) return null;
      var ax = a.x, ay = a.y, zx = z.x, zy = z.y, eps = 1e-6;
      // an end joined to nothing follows the other: ahead of it, it is met straight on; behind it, the line comes back round
      if (!dz) dz = (zx - ax) * da[0] + (zy - ay) * da[1] > eps ? [-da[0], -da[1]] : [da[0], da[1]];
      if (!da) da = (ax - zx) * dz[0] + (ay - zy) * dz[1] > eps ? [-dz[0], -dz[1]] : [dz[0], dz[1]];
      // in the frame of the start's way out: u along it, v across it (to its right hand on the screen: down when u runs to the right)
      var ux = da[0], uy = da[1], vx = -uy, vy = ux, U = function (x, y) { return (x - ax) * ux + (y - ay) * uy; }, V = function (x, y) { return (x - ax) * vx + (y - ay) * vy; };
      var back = function (u, v) { return [ax + u * ux + v * vx, ay + u * uy + v * vy]; };
      var zu = U(zx, zy), zv = V(zx, zy), su = dz[0] * ux + dz[1] * uy, sv = dz[0] * vx + dz[1] * vy;
      var span = function (b) { var h = b ? hullOf(b) : null; if (!h) return null; var c = [[h.x0, h.y0], [h.x1, h.y0], [h.x1, h.y1], [h.x0, h.y1]], us = c.map(function (p) { return U(p[0], p[1]); }), vs = c.map(function (p) { return V(p[0], p[1]); }); return { u0: Math.min.apply(null, us), u1: Math.max.apply(null, us), v0: Math.min.apply(null, vs), v1: Math.max.apply(null, vs) }; };
      var A = span(a.box) || { u0: 0, u1: 0, v0: 0, v1: 0 }, Z = span(z.box) || { u0: zu, u1: zu, v0: zv, v1: zv }, pts;
      if (su < -0.5) {                                                // the two dots face one another
        if (zu > eps) {
          // across, a bend half way, across; the bend keeps clear of a thing in its way where there is room
          var bu = zu / 2, hits = function (u) { var p = back(u, 0), q = back(u, zv), x0 = Math.min(p[0], q[0]), x1 = Math.max(p[0], q[0]), y0 = Math.min(p[1], q[1]), y1 = Math.max(p[1], q[1]); return AV.some(function (h) { return x1 > h.x0 + eps && x0 < h.x1 - eps && y1 > h.y0 + eps && y0 < h.y1 - eps; }); };
          if (AV.length && Math.abs(zv) > eps && hits(bu)) { for (var k = 1; k <= 8; k++) { var t1 = zu / 2 - zu * k / 18, t2 = zu / 2 + zu * k / 18; if (!hits(t1)) { bu = t1; break; } if (!hits(t2)) { bu = t2; break; } } }
          pts = [[0, 0], [bu, 0], [bu, zv], [zu, zv]];
        } else {
          // the far dot behind: out, across between the two things (beside them where they stand level), back beyond the far one, in
          var vm = Z.v0 > A.v1 + eps ? (A.v1 + Z.v0) / 2 : Z.v1 < A.v0 - eps ? (A.v0 + Z.v1) / 2 : (Math.abs(Math.min(A.v0, Z.v0) - M) <= Math.abs(Math.max(A.v1, Z.v1) + M) ? Math.min(A.v0, Z.v0) - M : Math.max(A.v1, Z.v1) + M);
          pts = [[0, 0], [M, 0], [M, vm], [zu - M, vm], [zu - M, zv], [zu, zv]];
        }
      } else if (su > 0.5) {                                          // the two dots face the same way: out beyond both things, across and back
        var uo = Math.max(0, zu, A.u1, Z.u1) + M;
        if (zu > eps && Z.v0 < -eps && Z.v1 > eps && Z.u0 > eps) {      // the far thing stands in the way out: round it
          var m1 = Math.min(M, Z.u0 / 2), vo = Math.abs(Z.v0 - M) <= Math.abs(Z.v1 + M) ? Z.v0 - M : Z.v1 + M;
          pts = [[0, 0], [m1, 0], [m1, vo], [uo, vo], [uo, zv], [zu, zv]];
        } else if (zu < -eps && A.v0 < zv - eps && A.v1 > zv + eps && A.u1 > zu + eps && a.box) {      // the near thing stands in the way back: round it
          var vo2 = Math.abs(A.v0 - M - zv) <= Math.abs(A.v1 + M - zv) ? A.v0 - M : A.v1 + M, m2 = zu + Math.min(M, Math.max(eps, (A.u0 - zu) / 2));
          pts = [[0, 0], [uo, 0], [uo, vo2], [m2, vo2], [m2, zv], [zu, zv]];
        } else pts = [[0, 0], [uo, 0], [uo, zv], [zu, zv]];
      } else {                                                        // the two dots stand square to one another
        var s = sv < 0 ? -1 : 1;                                      // the side of the far dot its way out points to, across the start's way
        if (zu > eps && s * (0 - zv) > eps) pts = [[0, 0], [zu, 0], [zu, zv]];      // one corner leaves both straight out
        else {
          // out, to a level beyond the far thing on the side its dot looks to (half way to the near thing where that one stands
          // close on that side), across and in. The upright part stands between the two things where the far one is ahead, else
          // beyond whichever of them it would cross; the level part goes beyond the near thing too where it would cross it
          var v2 = (s > 0 ? Z.v1 : Z.v0) + s * M, ahead = Z.u0 > M * 2 - eps, u1 = ahead ? Z.u0 / 2 : Math.max(A.u1, 0) + M;
          if (a.box && s > 0 && A.v0 > Z.v1 + eps) v2 = Math.min(v2, (Z.v1 + A.v0) / 2); else if (a.box && s < 0 && A.v1 < Z.v0 - eps) v2 = Math.max(v2, (Z.v0 + A.v1) / 2);
          var lo = Math.min(0, v2), hi = Math.max(0, v2);
          if (!ahead && u1 > Z.u0 - eps && u1 < Z.u1 + eps && hi > Z.v0 + eps && lo < Z.v1 - eps) u1 = Math.max(A.u1, Z.u1, 0) + M;
          if (a.box && v2 > A.v0 - eps && v2 < A.v1 + eps && Math.min(u1, zu) < A.u1 - eps && Math.max(u1, zu) > A.u0 + eps) v2 = (s > 0 ? Math.max(Z.v1, A.v1) : Math.min(Z.v0, A.v0)) + s * M;
          pts = [[0, 0], [u1, 0], [u1, v2], [zu, v2], [zu, zv]];
        }
      }
      return pts.map(function (p) { return back(p[0], p[1]); });
    }
    // a line's way and bends from the corners it runs through on the page (its start first)
    function wayOf(P, x1, y1, x2, y2) {
      var sx = x1 > x2 ? -1 : 1, sy = y1 > y2 ? -1 : 1, L = P.map(function (p) { return [(p[0] - x1) * sx, (p[1] - y1) * sy]; }), n0 = L.length - 1, hz = Math.abs(P[1][1] - P[0][1]) < 1e-9 && !(Math.abs(P[1][0] - P[0][0]) < 1e-9 && n0 > 1 && Math.abs(P[2][0] - P[1][0]) > 1e-9);
      if (n0 === 2) return { way: hz ? "hv" : "vh" };
      var c = function (i, ax) { return L[i][ax]; }, a0 = hz ? 0 : 1, a1 = 1 - a0;
      if (n0 === 3) return { way: hz ? "" : "v", bend: [c(1, a0)] };
      if (n0 === 4) return { way: hz ? "h4" : "v4", bend: [c(1, a0), c(2, a1)] };
      return { way: hz ? "h5" : "v5", bend: [c(1, a0), c(2, a1), c(3, a0)] };
    }
    function lay(a, z, bends, way, o) {
      o = o || {};
      var x1 = kept(a.x), y1 = kept(a.y), x2 = kept(z.x), y2 = kept(z.y), w = kept(Math.abs(x2 - x1)), h = kept(Math.abs(y2 - y1));
      var r = { x: Math.min(x1, x2), y: Math.min(y1, y2), w: w, h: h, fh: x1 > x2, fv: y1 > y2, way: "" };
      if (!bends) return r;
      var given = WAYS.indexOf(way) >= 0 ? way : "", nb = WAYN[given], gb = Array.isArray(o.bend) && o.bend.length === nb && o.bend.every(fin) ? o.bend.slice() : null;
      var was = isObj(o.was) ? o.was : null, scale = function (b, wy) {     // bends kept in proportion as the line grows or shrinks
        if (!b || !was) return b; var down = wy.charAt(0) === "v";
        return b.map(function (v, i) { var across = (i % 2 === 0) !== down, e0 = across ? was.w : was.h, e1 = across ? w : h; return fin(e0) && Math.abs(e0) > 0.05 ? v * e1 / e0 : v; });
      };
      var P = corners({ x: x1, y: y1, out: a.out, box: a.box }, { x: x2, y: y2, out: z.out, box: z.box }), got = P ? wayOf(P, x1, y1, x2, y2) : { way: given, bend: scale(gb, given) };
      if (P && o.hand && gb && got.way === given) got.bend = scale(gb, given);      // bends set by hand stand while the line keeps its way
      r.way = got.way;
      var b = got.bend, half = b && b.length === 1 && Math.abs(b[0] - ((r.way === "v" ? h : w) / 2)) < 0.006;
      if (b && b.length && !half) r.bend = b.map(function (v) { return st ? kept(v) : v; });
      return r;
    }
    var B = Array.isArray(d.boxes) ? d.boxes : [];
    function dotAt(j) { var b = isObj(j) && fin(j.i) ? boxOf(B[j.i]) : null, dd = b ? dotsOf(b) : null; if (!dd || !fin(j.d) || !dd[j.d]) return null; var p = dd[j.d]; return { x: p.x, y: p.y, out: p.out, box: b }; }
    function local(l) {                                               // a line's corners on the page, by its way and its bends
      var P = l.bends ? route(l.w, l.h, WAYS.indexOf(l.way) >= 0 ? l.way : "", l.bend) : [[0, 0], [l.w, l.h]], c = [l.x + l.w / 2, l.y + l.h / 2];
      return P.map(function (p) { return turn([l.fh ? l.x + l.w - p[0] : l.x + p[0], l.fv ? l.y + l.h - p[1] : l.y + p[1]], c, l.rot); });
    }
    if (d.op === "dots") { var b0 = boxOf(d.box); return b0 ? dotsOf(b0) : []; }
    if (d.op === "ends") { var l0 = boxOf(d.line); return l0 ? endsOf(l0) : []; }
    if (d.op === "near") {
      var at = point(d.at), R = fin(d.reach) && d.reach > 0 ? d.reach : 0, skip = Array.isArray(d.skip) ? d.skip : [], best = null, far = Infinity;
      if (!at || !R) return null;
      B.forEach(function (b, i) {
        b = boxOf(b); if (!b) return;
        dotsOf(b).forEach(function (p) {
          if (skip.some(function (s) { return isObj(s) && s.i === i && s.d === p.d; })) return;
          var dd = Math.sqrt((p.x - at.x) * (p.x - at.x) + (p.y - at.y) * (p.y - at.y));
          if (dd <= R && dd < far - 1e-12) { far = dd; best = { i: i, d: p.d, x: p.x, y: p.y, out: p.out }; }
        });
      });
      return best;
    }
    if (d.op === "lay") { var a0 = point(d.from), z0 = point(d.to); return a0 && z0 ? lay(a0, z0, !!d.bends, d.way, d) : null; }
    if (d.op === "follow") return (Array.isArray(d.lines) ? d.lines : []).map(function (l) {
      l = boxOf(l); if (!l) return null;
      var a = dotAt(l.from), z = dotAt(l.to); if (!a && !z) return null;
      var E0 = endsOf(l);
      return lay(a || E0[0], z || E0[1], !!l.bends, l.way, { bend: l.bend, hand: l.hand, was: { w: l.w, h: l.h } });
    });
    if (d.op === "path") {
      var lp = boxOf(d.line); if (!lp) return null;
      var P1 = local(lp), wy = lp.bends ? (WAYS.indexOf(lp.way) >= 0 ? lp.way : "") : null, nh = wy === null ? 0 : WAYN[wy], down = wy !== null && wy.charAt(0) === "v", hs = [];
      for (var hi = 0; hi < nh; hi++) hs.push({ i: hi, x: (P1[hi + 1][0] + P1[hi + 2][0]) / 2, y: (P1[hi + 1][1] + P1[hi + 2][1]) / 2, axis: (hi % 2 === 0) !== down ? "x" : "y" });
      return { pts: P1.map(function (p) { return { x: p[0], y: p[1] }; }), handles: hs };
    }
    if (d.op === "bend") {
      var lb = boxOf(d.line), pb = point(d.at); if (!lb || !pb || !lb.bends) return null;
      var wb = WAYS.indexOf(lb.way) >= 0 ? lb.way : "", kb = WAYN[wb], ib = d.i; if (!(ib >= 0 && ib < kb)) return null;
      var R0 = route(lb.w, lb.h, wb, lb.bend), dn = wb.charAt(0) === "v", cur = [];
      for (var ci = 0; ci < kb; ci++) cur.push(R0[ci + 1][(ci % 2 === 0) !== dn ? 0 : 1]);
      var q0 = turn([pb.x, pb.y], [lb.x + lb.w / 2, lb.y + lb.h / 2], -(lb.rot || 0)), lx = lb.fh ? lb.x + lb.w - q0[0] : q0[0] - lb.x, ly = lb.fv ? lb.y + lb.h - q0[1] : q0[1] - lb.y;
      cur[ib] = kept((ib % 2 === 0) !== dn ? lx : ly);
      return cur;
    }
    return null;
  }
  G.PORTAL.canvas.join = join;

  // ---- a spreadsheet's two helps, on plain words (plan step S13c; the owner's observation 30c, "The fill handle, as a spreadsheet's": "one cell
  // copied, two or more cells continued as a series (1, 2 gives 3, 4; a step kept; months and weekdays by name; a text ending in a
  // number counted on)... Ctrl held copies instead"; observation 12, "sort by a column"). Two rules that are told words and say
  // words or an order: they keep nothing, draw nothing and know nothing of what the words stand in (the editing screen asks them for
  // the cells its fill handle passes and for the rows it sorts; any other grid of words can ask them the same way).
  //   series({ src, n, copy, back }) -> the `n` words that carry `src` on, outward from it
  //     src   the words a fill starts from, in their order ([text]); n: how many are asked for
  //     copy  true: they are only repeated, in their order (Ctrl held)
  //     back  true: the fill runs before the first of them (upwards, to the left): a series is counted back, a repeat keeps its order
  //     Figures (two or more): the straight line through them, carried on (1, 2 gives 3, 4; 5, 10 gives 15, 20), written as the
  //     first of them is (its currency's sign, its per cent, its thousands apart), each with the decimals it needs, between the
  //     fewest and the most they have. Names that follow one another
  //     (months and weekdays, whole and short, in English, French and Spanish; quarters): the next ones, by the step between them,
  //     round again after the last, in the capitals of the first. Words that end in a number with the same words before it
  //     ("Week 1", "Week 2"): counted on, by their step (noughts in front kept). One name or one such text alone is counted on
  //     too, as a spreadsheet does; one figure or any other word alone is repeated, and so is whatever follows no rule
  //   order({ keys, down }) -> the places of `keys` ([text]) in order: figures first, the smallest first (a date, `tdate`, by its day:
  //     step N15b), then words from A to Z
  //     (figures inside words by their size: "Item 2" before "Item 10"), nothing last; `down`: words from Z to A, then figures, the
  //     largest first, nothing last. What is equal keeps its order
  function seriesOf(d) {
    d = d || {};
    var src = (Array.isArray(d.src) ? d.src : []).map(function (t) { return String(t == null ? "" : t); }), k = src.length, n = Math.max(0, Math.min(1000, Math.floor(+d.n || 0))), out = [], i;
    var at = function (j) { return d.back ? -1 - j : k + j; };       // the place of the j-th word asked for, counted from the first of `src`
    var again = function () { for (i = 0; i < n; i++) out.push(src[((at(i) % k) + k) % k]); return out; };
    if (!k || !n) return out;
    if (d.copy) return again();
    // days written as days (step XH1): the table's one rule of them, never their last figures counted on (2026-01-30 was followed by 2026-01-34)
    var days = tdays(src, n, !!d.back); if (days) return days;
    var low = src.map(function (t) { return t.trim().toLowerCase(); });
    // names that follow one another, by the step between them
    for (var li = 0; li < RUNS_ON.length; li++) {
      var L = RUNS_ON[li], len = L.length, ix = low.map(function (t) { for (var x = 0; x < len; x++) if (L[x].toLowerCase() === t) return x; return -1; });
      if (ix.some(function (x) { return x < 0; })) continue;
      var st = k > 1 ? (((ix[1] - ix[0]) % len) + len) % len : 1, even = true;
      for (i = 2; i < k; i++) if ((((ix[i] - ix[i - 1]) % len) + len) % len !== st) even = false;
      if (!even || (k > 1 && !st)) break;
      var first = src[0].trim(), up = first === first.toUpperCase() && first !== first.toLowerCase() && !/\d/.test(first), cap = !up && first.charAt(0) !== first.charAt(0).toLowerCase();
      for (i = 0; i < n; i++) { var w = L[(((ix[0] + at(i) * st) % len) + len) % len]; out.push(up ? w.toUpperCase() : cap ? w.charAt(0).toUpperCase() + w.slice(1) : /\d/.test(w) ? w : w.toLowerCase()); }
      return out;
    }
    // figures: the straight line through them (two or more)
    // (per cents are carried on in hundredths, so 25%, 30% gives 35%: step TE1d)
    var figs = src.map(tnum), hun = !!figs[0] && figs[0].pct; if (hun) figs = figs.map(function (f) { return f && Object.assign({}, f, { v: +(f.v * 100).toPrecision(15), d: f.pct ? f.d : Math.max(0, f.d - 2) }); });
    if (k > 1 && figs.every(Boolean)) {
      var mx = (k - 1) / 2, my = figs.reduce(function (a, f) { return a + f.v; }, 0) / k, sxy = 0, sxx = 0;
      figs.forEach(function (f, x) { sxy += (x - mx) * (f.v - my); sxx += (x - mx) * (x - mx); });
      var slope = sxy / sxx, f0 = figs[0], dec = figs.reduce(function (a, f) { return Math.max(a, f.d); }, 0), least = figs.reduce(function (a, f) { return Math.min(a, f.d); }, 6), grp = figs.some(function (f) { return f.grp; });
      if (figs.some(function (f, x) { return Math.abs(my + slope * (x - mx) - f.v) > 1e-9 * Math.max(1, Math.abs(f.v)); })) dec = Math.min(6, dec + 2);      // no even step: the line between them, two decimals finer
      for (i = 0; i < n; i++) {
        // each with the decimals it needs: never more than the finest of them has, never fewer than the plainest (1.5, 2 gives 2.5, 3; 1.50, 2.00 gives 2.50, 3.00)
        var val = +roundUp(my + slope * (at(i) - mx), dec), dd = least; while (dd < dec && Math.abs(+roundUp(val, dd) - val) > 1e-9) dd++;
        out.push(tfmt({ v: hun ? val / 100 : val, d: dd, pre: f0.pre, suf: f0.suf, pct: f0.pct, grp: grp }, null));
      }
      return out;
    }
    // words that end in a number, with the same words before it
    var ends = src.map(function (t) { return /^([\s\S]*?)(\d+)\s*$/.exec(t); });
    if (!figs.some(Boolean) && ends.every(Boolean) && ends.every(function (e) { return e[1] === ends[0][1]; }) && /\S/.test(ends[0][1])) {
      var nums = ends.map(function (e) { return parseInt(e[2], 10); }), step = k > 1 ? nums[1] - nums[0] : 1, wide = /^0\d/.test(ends[0][2]) ? ends[0][2].length : 0, fine = true;
      for (i = 2; i < k; i++) if (nums[i] - nums[i - 1] !== step) fine = false;
      if (fine && step) {
        for (i = 0; i < n; i++) { var v = String(Math.abs(nums[0] + at(i) * step)); while (v.length < wide) v = "0" + v; out.push(ends[0][1] + v); }
        return out;
      }
    }
    return again();
  }
  G.PORTAL.canvas.series = seriesOf; G.PORTAL.canvas.order = orderOf; G.PORTAL.canvas.nfCode = nfCode;

  // ---- lengths in a unit (plan step S15b; the owner's item dd of observation 6: "change ruler sizes", chosen as units: inches,
  // centimetres or points). What is kept stays in inches, to a hundredth; a screen may say a length in any of the three. One rule says
  // each unit (how many of it to the inch, the decimals a figure of it is written to, the step of a field, the step things snap to,
  // its grid, and its ruler's figure, middle mark and tick) and the figure a length is said as: the simplest one, to as few decimals as
  // it takes, that is kept as the same length (1 in is 2.54 cm; 2.5 cm typed is kept as 0.98 in and said again as 2.5 cm). It keeps
  // nothing and names nothing of what is measured, so any place that shows lengths can ask it.
  //   unit(name) -> { name, k, dec, step, snap, grid, fig, mid, tick }: every length of it in the unit itself; another name is inches
  //   inUnit(v, name, typed) -> the figure v inches are said as in that unit (`typed`: a figure typed in that unit, said again while
  //     it is kept as v, so 3.64 cm typed stays 3.64 though 3.63 is as near);  ofUnit(f, name) -> the inches a figure of that unit is
  var UNIT_OF = { "in": [1, 2, 0.1, 0.1, 0.5, 1, 0.5, 0.1], cm: [2.54, 2, 0.1, 0.2, 1, 1, 0.5, 0.1], pt: [72, 1, 1, 6, 36, 72, 36, 6] };
  function unitOf(name) {
    var u = Object.prototype.hasOwnProperty.call(UNIT_OF, name) ? name : "in", a = UNIT_OF[u];
    return { name: u, k: a[0], dec: a[1], step: a[2], snap: a[3], grid: a[4], fig: a[5], mid: a[6], tick: a[7] };
  }
  function inUnit(v, name, typed) {
    var U = unitOf(name), x = typeof v === "number" ? v : NaN; if (!isFinite(x)) return NaN;
    var want = r2(x); if (typeof typed === "number" && isFinite(typed) && r2(typed / U.k) === want) return typed;
    for (var d = 0; d <= U.dec; d++) { var p = Math.pow(10, d), s = Math.round(x * U.k * p) / p; if (r2(s / U.k) === want) return s; }
    return Math.round(x * U.k * Math.pow(10, U.dec)) / Math.pow(10, U.dec);
  }
  function ofUnit(f, name) { var U = unitOf(name), x = typeof f === "number" ? f : NaN; return isFinite(x) ? x / U.k : NaN; }
  G.PORTAL.canvas.UNITS = Object.keys(UNIT_OF); G.PORTAL.canvas.unit = unitOf; G.PORTAL.canvas.inUnit = inUnit; G.PORTAL.canvas.ofUnit = ofUnit;
