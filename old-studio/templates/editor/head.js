/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: animNow, AREA, asFile, barKind, biWhere, BK_IC, BLENDS, BLK, bringIn, BVN, BY_IC, BY_W, C, CANVASES, CARRY, CH_IC, CH_ID, CH_MON, chipOf,
  chosen, CK_NAMES, CK_SIZE, CMPD_IC, COLK, colon, colourDef, copy, coreBuilt, coreHeld, coreOf, coreOffSaid, coreOn, coreRow, cv, darkGround,
  DASH_NAMES, DIR_IC, DKE, docName, docPic, dress, E, ED, edit, editable, eff, el, facts, ffOf, fileOf, files, finish, fitKept, flush, FROM_FILE,
  fromFile, FXD, FXK, FXN, FXW, glyph, GN, gridKey, gridOn, groundNow, handKeep, HANDT, HEADZW, histStep, hold, IC, icon, isEnd, JOINED, keep,
  keepFirst, KIC, LATER, LAYS, lockNow, logosOf, look, LOOKK, LTN, MAIN_PT, MAXK, MAXW, MERGE, MO, MO_IC, MTN, NAMES, nameSync, NS, o, O_DASH, O_HERO,
  objOf, ON_KS, open, OWN, P, pal, partChanged, partClean, PAT_NAMES, picOf, placeName, PPT, prefs, prefsPut, preview, PRN, pushUndo, PX, QUICK, r2,
  railAsk, railChip, railRead, railTools, RB, RC_IC, RC_SHORT, RCP, redo, refresh, restore, RFP, ROT, sameAs, samePic, save, scratchOf, sectHero,
  SEED, SEED_LINK, SEEDS, SHEET_ACC, shutNow, SL, SL_IC, slideCanvas, snap, T, tabLay, TB_COL0, TB_COLS, TB_IC, TB_KEYS, TB_MERGED, TB_ROWS, tbFm,
  tbGrown, TEX_NAMES, TFXD, TH, themePart, themeParts, TIPS, titleOf, TOKN, TOOLS, TYPO, undo, UNITW, upNow, valuesOut, VERBS, wearGone, wearHit,
  wearName, wearSet, WHERE, WK, wordsWas, ZOOMS
uses screen.js: build, ctxNow, firstFocus, flash, histSaid, keptSig, layout, miniLate, onCore, onHist, onResize, onSelChange, paintStrip, paintTop,
  say, unsay
uses dash.js: dashDrawn, dashDraws, dashGive
uses hero.js: heroDark, heroDoc, heroJoined, heroKeep, heroMidOff, heroWear
uses ground.js: bgDone
uses insert.js: pick, rejoinAll
uses drawing.js: drawAll
uses gestures.js: focusSel
uses typing.js: brushSet, canType, cropEnd, onKeysAt, typeEnd, typeStart, wordsBack, wordsStep
uses tables.js: tbNow
uses tabletools.js: tbLinkAll
uses steps.js: away, menuShut, onNow, onTidy, outer
uses saynotes.js: ntFar, ntStep
uses stepsby.js: sbByTidy
uses motion.js: moTidy
uses looks.js: lkTidy
uses phrase.js: phLang
uses ends.js: playEnd
uses layoutcard.js: layHook
uses sections.js: isTheme, onOv, sectClean, sectOf
uses preview.js: themeView
uses panel.js: paintPanel
uses dashtable.js: dtEnd, dtPin
uses pastein.js: outerClip
set by screen.js: CARRY. Why: the line of Undo of the screen that shuts itself, left for the screen that opens next: it has to outlive the one and be
  there before the other, so it stands beside both.
set by dash.js: HANDT. Why: a tile copied or cut on a dashboard waits for every dashboard's screen: it is kept beside the screens, and the copying is
  done in dash.js.
set by recipes.js: RCP. Why: asked for once more at its first use, where the page had no recipes yet as this file was read.
set by panel.js: GN. Why: one count for the whole page, so that no two drawn icons have the same id; panel.js draws them and counts on.
*/
// The editing screen (PORTAL.editor; docs/plan-editor.md, section 5; observation 6, items bb and cc: "the editing screen: the slide
// large in the middle, a strip of slides on the left ... a quiet side panel"; "keep the canvas with its rulers in inches, its grid";
// "you click on the object, and the panel shows on the right with details"). One full-window layer (#ed) in the document, in the
// house theme's own parts (the bar's icon buttons, the lit primary, a row of buttons, the switch, the Colours window, the font
// list, the right-click menu): a top line (the way back, where it is, Saved, Undo and Redo, Rulers, Grid, Sample content, Preview,
// Done, the panel), the strip of a theme's three canvases (Cover, Main, Closing) as live drawings, the stage (the slide at its true
// shape, drawn by the canvas's renderer in a shadow root that wears the pages' stylesheet; rulers as slim bands, their corner a
// button whose menu switches them and chooses the unit every length is said in (step S15b: inches, centimetres or points, kept in
// inches), a grid of half an inch, a centimetre or 36 points, zoom), the insert bar in the component kinds' chips, and the Properties panel (templates/panel.js). On the stage a click chooses
// (Shift adds, a marquee takes what it covers), one box of eight handles moves and sizes, a handle above it turns, smart guides show
// where edges and middles meet, where things stand evenly spaced and where one is as wide or as high as another (step S6b: the
// canvas's one rule, PORTAL.canvas.snap), the unit's step is the snap where nothing is near (a tenth of an inch, two millimetres,
// 6 points; Alt free); the keys, a right-click's
// menu, Undo and Redo as the old screen had them. What is changed is kept as it is made (400 ms after a change: the theme's
// values, `canvas` beside what it held, and its files), and Done leaves.
//
//   PORTAL.editor.open({ mode: "theme", theme: { id }, start?: "main" | "cover" | "closing", back?(), way? }) -> { close(), ready }
//     `back`: where Done and the arrow lead (none: Settings > Design themes), `way` the same as a value, for a fresh page (TH.fresh)
//   PORTAL.editor.open({ mode: "slide", slide: id }) -> { close(), ready, slide }
//
// Step S11: a slide of one's own is made and changed on the same screen (observation 13: "a slide is changed in the same new screen it
// was created in"; "no cover or closing page while making or changing a slide"; "the theme's parts on a slide are editable per slide";
// "on a slide only the editing screen"). It stands over the slide's own address (views/lib/slide.js opens it for an editor, on every
// width; another address closes it). What is worked on is one list: the parts of the main page of the theme the slide wears (its
// title and subtitle with the slide's words, typed on the slide; its page number, logo boxes and shapes, each as the theme has it or
// as this slide changed it), then the slide's own things (texts with their seeds and a link, shapes, pictures of its own, icons; a
// table and a live chart carried from before, moved and sized here). Nothing chosen, the panel is the Slide's: the theme it wears
// (the themes as cards; another theme keeps what stands on the slide, placed in its main area), its transition, its background, its
// notes and caption, where it stands, and what is done with it (laid out again, duplicated, kept as a layout or a template, presented,
// removed). The strip holds its presentation's slides. Kept as it is made (PORTAL.shell.slides.keep: its line and its canvas).
//
// Step S4 of the plan: the theme's frame, its Look and the gestures on its objects. The insert bar's tools that come later are drawn
// and say so; since step S9 the Design themes list opens this screen, and the old theme screen it replaced was deleted at step D1. Step S8: a cover or a
// closing slide of the theme's own file is made editable (its shapes, words and pictures are objects drawn from it). Not for a viewer,
// not in a file, not while presenting. The words speak French and Spanish (WORDS in shell.js); the user's own words carry
// translate="no". This device keeps its own Rulers, the unit, Grid, Sample content, the panel open or not and the banners put away
// (`portal.editor`, LOCAL in templates/workspace.js).
(function () {
  "use strict";
  var P = window.PORTAL = window.PORTAL || {}, NS = "http://www.w3.org/2000/svg", KEY = "portal.editor", PX = 128, ED = null, CARRY = null;
  var KEEP_LATEST = 1600;      // how old a change not kept may be as the next one comes, in milliseconds: with that key and the wait for an idle moment (200) no change waits longer than two seconds (step HF6, decision 6061)
  // THE LINES OF STEPS OF THE SLIDES LEFT (step HF6, point F426, decisions 6062 to 6064). A slide's line of Undo used to end with its screen: once another
  // slide was opened in the strip, or Done was pressed, nothing made on it before could be taken back. Now the line of a slide of one's own, or of a
  // presentation's cover or closing, is put aside as its screen shuts (`lineAside`) and taken up again when the slide is opened next (`lineBack`), for as
  // long as the page stands: only where the slide as it is kept is still what the line ended at (`sig`: it was changed since by another way, a step of
  // the page of slides, another tab: a step would put an older picture over that, so the line is let go). What was done with slides meanwhile (the
  // page of slides' own line, `SL.hist`) is newer than every step put aside: it is laid on the line as its marks, in order, so the last act is taken
  // back first; a mark whose step was taken back elsewhere is passed over (`h`: the step it stands for). `LINES_MOST` slides at the most.
  var LINES = { by: {}, order: [] }, LINES_MOST = 40;
  // WHAT WAS CUT OR COPIED ON A SLIDE WAITS FOR EVERY SLIDE (step HF6, point F425, decision 6065). It used to live in the one slide's screen: on the next slide
  // Paste was greyed and a thing that was cut was gone. `HAND` holds it beside the screens, with what the screen knew of the browser's own
  // clipboard (`mark`, `markAt`: which of the two is the newer), for the screens of slides of one's own and of a presentation's cover and closing;
  // a design theme's screen and a dashboard's keep their own as before
  var HAND = null, HANDT = null;      // `HANDT`: a tile copied or cut on a dashboard waits for every dashboard's screen the same way (step CD1)
  var EAR = false;      // the store tells once for all screens that another tab kept something (step HF6, point F418): the screen that is open is asked
  function earOn() { if (EAR || !P.shell || !P.shell.stored) return; EAR = P.shell.stored(function (k, far) { if (far && ED && ED.heard) ED.heard(); }) || true; }
  function lineAside(key, box, sig, steps) { box.undo = function () {}; /* the screen that shut is let go: the next one gives the line its Undo */ if (!key || !sig) return; delete LINES.by[key]; LINES.order = LINES.order.filter(function (k) { return k !== key; }); LINES.by[key] = { b: box, sig: sig, hs: steps || [] }; LINES.order.push(key); while (LINES.order.length > LINES_MOST) delete LINES.by[LINES.order.shift()]; }
  function lineBack(key, sig, steps) {
    var x = key ? LINES.by[key] : null; if (!x) return null; delete LINES.by[key]; LINES.order = LINES.order.filter(function (k) { return k !== key; });
    if (!sig || x.sig !== sig || !x.b.line) return null;
    var i = 0, now = steps || []; while (i < now.length && i < x.hs.length && now[i] === x.hs[i]) i++;
    for (; i < now.length; i++) x.b.line.push({ hist: 1, h: now[i] });      // what was done with slides since: newer than all of it
    return x.b;
  }
  var ZOOMS = [25, 33, 50, 67, 75, 80, 90, 100, 110, 125, 150, 175, 200, 250, 300];
  function el(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    for (k in attrs || {}) { if (attrs[k] == null || attrs[k] === false) continue; if (k === "text") e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function icon(paths) {
    var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    (paths || []).forEach(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); });
    return s;
  }
  function copy(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
  function r2(x) { return Math.round(x * 100) / 100; }
  function T(s) { return P.shell && P.shell.lang ? P.shell.lang.t(s) : s; }      // the app's own words, in the language in use
  // a name and what follows it, joined as the language in use writes it: French puts a space before the colon ("Contraste faible : 3.9 : 1")
  function colon(a, b) { var L = P.shell && P.shell.lang, s = a + (L && L.now && L.now() === "fr" ? " : " : ": ") + b; return L && L.said ? L.said(s) : s; }
  var IC = {
    code: ["M8 8l-4 4 4 4", "M16 8l4 4-4 4", "M14 5l-4 14"],      // an HTML object (step N13)
    pencil: ["M4 20h4L18.5 9.5a2.1 2.1 0 0 0-3-3L5 17v3z", "M14 7.5l3 3"], fileup: ["M14 3H6v18h12V7z", "M14 3v4h4", "M12 17.5v-6", "M9.5 14L12 11.5 14.5 14"],
    replay: ["M4 12a8 8 0 1 0 2.4-5.7", "M4 4v4h4"], click: ["M6 3.5l12 7-5.2 1.5L10.5 17z", "M13 12.5l4.5 5.5"], clock: ["M12 21a9 9 0 1 0 0-18a9 9 0 1 0 0 18z", "M12 7v5l3.5 2"],
    cover: ["M3 5h18v14H3z", "M7 10h7", "M7 14h4", "M17.5 8.5h.01"], closing: ["M3 5h18v14H3z", "M9 12l2.2 2.2L15.5 10"], move: ["M3 6h10v12H3z", "M13 9h4v6h-4", "M17 12h4", "M19 10l2 2-2 2"],
    back: ["M19 12H5", "M11 6l-6 6 6 6"], chev: ["M9 6l6 6-6 6"], secadd: ["M4 6h16", "M4 12h10", "M4 18h10", "M18 15v6", "M15 18h6"], fold: ["M6 9l6 6 6-6"],      // a presentation's own sections (plan step NF4)
    check: ["M5 12.5l4.5 4.5L19 7"], undo: ["M9 14L4 9l5-5", "M4 9h10.5a5.5 5.5 0 0 1 0 11H11"], redo: ["M15 14l5-5-5-5", "M20 9H9.5a5.5 5.5 0 0 0 0 11H13"],
    rulers: ["M3 16.5L16.5 3 21 7.5 7.5 21z", "M7 13l2 2", "M10 10l1.5 1.5", "M12.5 7.5l2 2"], grid: ["M3.5 3.5h17v17h-17z", "M3.5 9.17h17", "M3.5 14.83h17", "M9.17 3.5v17", "M14.83 3.5v17"],
    sample: ["M3 4.5h18v15H3z", "M6 8h8", "M6 11.5h5v5H6z", "M13 11.5h5v5h-5z"], play: ["M7.5 4.5v15l12-7.5z"], panel: ["M3 4.5h18v15H3z", "M14.5 4.5v15"], x: ["M6 6l12 12", "M18 6L6 18"],
    look: ["M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-.5-.2-.8-.4-1.1-.3-.3-.4-.6-.4-1 0-.9.7-1.5 1.6-1.5H16a5 5 0 0 0 5-5c0-4.3-4-7.8-9-7.8z", "M7.5 11.5h.01", "M10 7.5h.01", "M14.5 7.5h.01"],
    text: ["M5 7V5h14v2", "M12 5v14", "M9 19h6"], shape: ["M8 3l4.5 7.5h-9z", "M14 13.5h6.5V20H14z", "M7 13.5a3.25 3.25 0 1 0 0 6.5a3.25 3.25 0 1 0 0-6.5z"],
    table: ["M3.5 4.5h17v15h-17z", "M3.5 9.5h17", "M3.5 14.5h17", "M9.17 4.5v15", "M14.83 4.5v15"], chart: ["M4 3.5V20h16.5", "M8.5 16.5V12", "M13 16.5V7.5", "M17.5 16.5V10"],
    pic: ["M3.5 5h17v14h-17z", "M3.5 16.5l5-5 4 4 2.5-2.5 5.5 5.5", "M16.5 8.5a1.5 1.5 0 1 1-3 0a1.5 1.5 0 1 1 3 0z"], star: ["M12 3.75l2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 17.35 6.6 20.25l1.2-6L3.3 10.05l6.1-.7z"],
    stamp: ["M9.5 11.1V7.9a2.5 2.5 0 1 1 5 0V11.1", "M5 11.1h14v4H5z", "M7 18.6h10"], spark: ["M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z", "M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"],
    minus: ["M5 12h14"], plus: ["M12 5v14", "M5 12h14"], wide: ["M2 7h20v10H2z"], square: ["M5 5h14v14H5z"], cut: ["M6 9a3 3 0 1 0 0-6a3 3 0 1 0 0 6z", "M6 21a3 3 0 1 0 0-6a3 3 0 1 0 0 6z", "M20 4L8.1 15.9", "M14.5 14.5L20 20", "M8.1 8.1L12 12"],
    area: ["M4 5h16v14H4z", "M7 9h10", "M7 13h6"], sub: ["M4 8h16", "M4 12h11", "M4 16h14"], num: ["M9 4L7 20", "M17 4l-2 16", "M4 9h16", "M3 15h16"], box: ["M4 5h16v14H4z", "M8 9h8v6H8z"],
    layers: ["M12 4.5l9 5-9 5-9-5z", "M3 14.5l9 5 9-5"], lrows: ["M4 5h16v5H4z", "M4 14h16v5H4z"], lfree: ["M4 4h9v7H4z", "M15 4h5v4h-5z", "M4 13h5v7H4z", "M11 13h9v7h-9z"], grip: ["M9 6h.01", "M15 6h.01", "M9 12h.01", "M15 12h.01", "M9 18h.01", "M15 18h.01"], eye: ["M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z", "M12 15a3 3 0 1 0 0-6a3 3 0 0 0 0 6z"], eyeOff: ["M3 3l18 18", "M10.6 6.1A10.6 10.6 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3 3.6", "M6.6 6.6A17 17 0 0 0 2 12s3.6 6 10 6a10 10 0 0 0 5.4-1.6", "M9.9 9.9a3 3 0 0 0 4.2 4.2"], round: ["M7 7h10a5 5 0 0 1 0 10H7a5 5 0 0 1 0-10z"], boxy: ["M4.5 7h15A2.5 2.5 0 0 1 22 9.5v5a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 14.5v-5A2.5 2.5 0 0 1 4.5 7z"],
    fill: ["M3 5h18v14H3z", "M3 5l18 14", "M21 5L3 19"], fit: ["M3 5h18v14H3z", "M8 8h8v8H8z"], stretch: ["M3 5h18v14H3z", "M6 12h12", "M8 10l-2 2 2 2", "M16 10l2 2-2 2"], tile: ["M3 5h18v14H3z", "M12 5v14", "M3 12h18"],
    busy: ["M20 12a8 8 0 1 1-2.34-5.66", "M20 4v4h-4"], warn: ["M12 4l9 16H3z", "M12 10v4", "M12 17h.01"], more: ["M5 12h.01", "M12 12h.01", "M19 12h.01"],
    bold: ["M7 5h6a3.5 3.5 0 0 1 0 7H7z", "M7 12h7a3.5 3.5 0 0 1 0 7H7z"], italic: ["M10 5h8", "M6 19h8", "M14.5 5l-5 14"], under: ["M7 4v7a5 5 0 0 0 10 0V4", "M5 20h14"],
    strike: ["M16 7.5c-.6-1.6-2.2-2.5-4-2.5-2.4 0-4 1.3-4 3.2 0 1.3.8 2.2 2.2 2.8", "M4 12h16", "M8 16.5c.6 1.6 2.2 2.5 4 2.5 2.4 0 4-1.3 4-3.2"],
    sup: ["M4 9l7 9", "M11 9l-7 9", "M15 8a1.5 1.5 0 1 1 2.7 .9L15 11.5h3.5"], sub: ["M4 6l7 9", "M11 6l-7 9", "M15 16a1.5 1.5 0 1 1 2.7 .9L15 19.5h3.5"],
    al: ["M4 6h16", "M4 10h10", "M4 14h16", "M4 18h10"], ac: ["M4 6h16", "M7 10h10", "M4 14h16", "M7 18h10"], ar: ["M4 6h16", "M10 10h10", "M4 14h16", "M10 18h10"], aj: ["M4 6h16", "M4 10h16", "M4 14h16", "M4 18h16"],
    at: ["M5 4h14", "M8.5 8h7v5h-7z"], am: ["M5 4h14", "M5 20h14", "M8.5 9.5h7v5h-7z"], ab: ["M5 20h14", "M8.5 11h7v5h-7z"],
    none: ["M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 1 0 0-17z", "M6 6l12 12"], solid: ["M4 12h16"], dash: ["M4 12h4", "M10 12h4", "M16 12h4"], dot: ["M5 12h.01", "M9.67 12h.01", "M14.33 12h.01", "M19 12h.01"],
    drop: ["M4 5h16v14H4z", "M4 15l4.5-4.5 4 4 2.5-2.5L20 17", "M15 9.5h.01", "M18 2v6", "M15 5h6"],
    para: ["M4 6h16", "M4 10h16", "M4 14h16", "M4 18h10"], head: ["M6 5v14", "M16 5v14", "M6 12h10", "M19.5 19v-6l-1.5 1"], quote: ["M5 8h5v5c0 3-2 5-4.5 5.5", "M14 8h5v5c0 3-2 5-4.5 5.5"],
    fig: ["M4 18V7l-2 1.5", "M8 9.5a2.5 2.5 0 1 1 4.3 1.7L8 18h5", "M16 7h4l-2.5 4a2.6 2.6 0 1 1-2.3 4"], crop: ["M6 2v15a1 1 0 0 0 1 1h15", "M2 6h15a1 1 0 0 1 1 1v15"],
    search: ["M10.5 17a6.5 6.5 0 1 0 0-13a6.5 6.5 0 1 0 0 13z", "M15.5 15.5L21 21"], folder: ["M3 6h6l2 2h10v11H3z"], brush: ["M4 4h12v5H4z", "M16 6.5h3v5h-8v3", "M11 14.5V20"],
    // steps on a slide (plan step S14b): the strip's chip (three steps joined by a line), and what the things outside the step chosen do:
    // dimmed (a sun turned low), hidden (an eye shut), as they are (an eye open)
    looks: ["M3.5 8.5h8v8h-8z", "M14.5 5.5h6v6h-6z", "M13 17.5h7.5", "M18 15l2.5 2.5-2.5 2.5"],      // looks (plan step L3): the same thing twice, the app moving between
    blk: ["M3.25 8h8", "M3.25 13.5h13", "M3.25 19h6", "M17.75 5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z"],      // living blocks (plan step L4): bars that race, and a spark; its ink centred in its frame (BG1 bug 2, observation 298)
    ctl: ["M3 12h3.5", "M11.5 12H21", "M9 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z"],      // a controller (plan step L1): a knob on its track
    steps: ["M5 9.7a2.3 2.3 0 1 0 0 4.6a2.3 2.3 0 1 0 0-4.6z", "M12 9.7a2.3 2.3 0 1 0 0 4.6a2.3 2.3 0 1 0 0-4.6z", "M19 9.7a2.3 2.3 0 1 0 0 4.6a2.3 2.3 0 1 0 0-4.6z", "M7.3 12h2.4", "M14.3 12h2.4"],
    sdim: ["M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z", "M12 4h.01", "M20 12h.01", "M12 20h.01", "M4 12h.01", "M17.66 6.34h.01", "M17.66 17.66h.01", "M6.34 17.66h.01", "M6.34 6.34h.01"],
    shide: ["M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z", "M12 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z", "M4 4l16 16"],
    sstay: ["M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z", "M12 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z"],
    // what a click on a thing does (plan step S14c): shows things (an eye open), hides them (an eye shut), shows or hides them (a switch),
    // goes somewhere (an arrow out of its box), to a slide (a slide with its stand) or a page (a sheet with its lines); a thing that acts
    // on a click wears a bolt on the slide
    oshow: ["M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z", "M12 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z"],
    otoggle: ["M7 7h10a5 5 0 0 1 0 10H7a5 5 0 0 1 0-10z", "M16 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z"],
    ogo: ["M14 4h6v6", "M20 4l-9 9", "M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"], oslide: ["M3 5h18v12H3z", "M9 21h6", "M12 17v4", "M10 8.5l4 2.5-4 2.5z"],
    opage: ["M14 3H6v18h12V7z", "M14 3v4h4", "M9 12h6", "M9 16h6"], bolt: ["M13 2L4 14h7l-1 8 9-12h-7z"]
  };
  // what a click on a thing does (plan step S14c): the kinds of things a click may act on, and the words of what it does to things
  var ON_KS = { shape: 1, text: 1, pic: 1, icon: 1, table: 1, chart: 1, blk: 1 }, VERBS = { show: "Shows things", hide: "Hides things", toggle: "Shows or hides things", highlight: "Highlights things" };
  // a word drawn as the icon of a choice (a weight shown in that weight, a case shown as it writes): the drawing of its own words
  function glyph(t, css, cls) { return function () { var g = el("span", { class: "pn-gl" + (cls ? " " + cls : ""), "aria-hidden": "true", translate: "no", text: t }); if (css) g.style.cssText = css; return g; }; }
  var NAMES = { title: "Title", subtitle: "Subtitle", main: "Main area", num: "Page number", logo: "Logo box", box: "A place for content", shape: "Shape", text: "Text box", pic: "Picture", icon: "Icon", table: "Table", chart: "Chart", art: "From your file", ctl: "Controller", blk: "Living block", html: "HTML object", steps: "Step strip" };
  var KIC = { title: IC.text, subtitle: IC.sub, main: IC.area, num: IC.num, logo: IC.stamp, box: IC.box, shape: IC.shape, text: IC.text, pic: IC.pic, icon: IC.star, table: IC.table, chart: IC.chart, art: IC.pic, html: IC.code, steps: IC.steps, ctl: IC.ctl, blk: IC.blk };
  var WHERE = { cover: "On the cover page", main: "On the main page", closing: "On the closing page", slide: "On this slide" }, CANVASES = [["cover", "Cover page"], ["main", "Main page"], ["closing", "Closing page"]];
  var SHEET_ACC = ".xlsx,.xlsm,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";      // a spreadsheet workbook (step N15f)
  var TOOLS = [["text", "Text", IC.text], ["shape", "Shape", IC.shape], ["table", "Table", IC.table], ["chart", "Chart", IC.chart], ["blk", "Blocks", IC.blk], ["steps", "Steps", IC.steps], ["ctl", "Controller", IC.ctl], ["pic", "Picture", IC.pic], ["icon", "Icon", IC.star], ["hand", "Hand", ["M18 11V6a2 2 0 0 0-4 0v5", "M14 10V4a2 2 0 0 0-4 0v6", "M10 10.5V6a2 2 0 0 0-4 0v8", "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.9-6-2.3l-3.6-3.6a2 2 0 0 1 2.8-2.8L7 15"]], ["logo", "Logo", IC.stamp]];
  // the rail's chips, made by one rule for the editing screen's rail and the rail opened from reading (plan step RL1, observation 281):
  // a tool's chip (its icon over its word; `idp` the id's start), Ask Madav's (the app's own mark, the M, on its quiet tile: observation
  // 282), and the tools that are on for a kind of page in the core engine's one order
  function railChip(t, idp) { return el("button", { type: "button", class: "ed-tool", id: idp + t[0], "data-tool": t[0] }, [el("span", { class: "ed-chip" }, [icon(t[2])]), el("span", { class: "ed-tw", text: t[1] })]); }
  function railAsk(id) {
    var MK = typeof P.mark === "string" && /^data:image\/(png|svg\+xml);base64,/.test(P.mark) ? P.mark : "";
    return el("button", { type: "button", class: "ed-tool ed-ask", id: id, "aria-disabled": "true", title: T("Ask Madav: soon") }, [el("span", { class: "ed-chip" + (MK ? " ed-mk" : "") }, [MK ? el("img", { src: MK, alt: "" }) : icon(IC.spark)]), el("span", { class: "ed-tw", text: "Ask\u00a0Madav" }), el("span", { class: "ed-soon", text: "Soon" })]);
  }
  function railTools(kind) { return (P.inserts && P.inserts.rail ? P.inserts.rail(kind) : []).filter(function (c) { return c.on; }).map(function (c) { return TOOLS.filter(function (x) { return x[0] === c.k; })[0] || [c.k, c.word, IC.plus]; }); }
  // the rail as it opens from reading: the same chips, Ask Madav and a ×, in the same tinted glass; it only clicks (no drag while reading)
  function railRead(kind) {
    var bar = el("div", { class: "ed-bar rr-bar", id: "rr-bar", role: "toolbar", "aria-label": "Add to this page" });
    railTools(kind).forEach(function (t) { bar.appendChild(railChip(t, "rr-tool-")); });
    bar.appendChild(el("span", { class: "ed-vr ed-vr-b", "aria-hidden": "true" })); bar.appendChild(railAsk("rr-ask"));
    bar.appendChild(el("button", { type: "button", class: "ib rr-x", id: "rr-x", title: T("Close (Escape)"), "aria-label": T("Close") }, [icon(IC.x)]));
    return bar;
  }
  var ROT = { shape: 1, text: 1, pic: 1, icon: 1, art: 1 }, AREA = { title: 1, subtitle: 1, main: 1, num: 1, logo: 1, box: 1 }, LATER = "Comes in a later step";
  // a cover's or a closing page's own (step S7): a presentation file of the theme's own stands as it is (one locked layer) until step S8
  var JOINED = "This line is joined: drag it, or one of its ends, to free it.";      // a line with a joined end is laid by its things (plan step S6c): it is not dragged or nudged by itself
  var FROM_FILE = "A slide from your file stands as it is", PPT = ".pptx,.potx,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/vnd.openxmlformats-officedocument.presentationml.template";
  // a transition's directions drawn: where the new slide comes from (an arrow from that side), its bars, in or out, a turn, a circle or a diamond
  var DIR_IC = { r: ["M19 12H5", "M11 6l-6 6 6 6"], l: ["M5 12h14", "M13 6l6 6-6 6"], t: ["M12 5v14", "M6 13l6 6 6-6"], b: ["M12 19V5", "M6 11l6-6 6 6"], v: ["M8 4v16", "M16 4v16"], h: ["M4 8h16", "M4 16h16"],
    i: ["M4 4l6 6", "M20 4l-6 6", "M4 20l6-6", "M20 20l-6-6"], o: ["M10 10L4 4", "M14 10l6-6", "M10 14l-6 6", "M14 14l6 6"], c: ["M20 12a8 8 0 1 1-2.3-5.7", "M20 4v4.5h-4.5"], a: ["M4 12a8 8 0 1 0 2.3-5.7", "M4 4v4.5h4.5"], d: ["M12 3l9 9-9 9-9-9z"] };
  // what a drawing tool places: its own size in inches when a click places it, and how many a page holds (a logo box on any of a
  // theme's pages, a place for content on its main page)
  // the words' look of a title or a subtitle (what "As the Look has it" gives back), and the format's names that are colours
  var TYPO = ["font", "pt", "fw", "b", "i", "u", "s", "sup", "c", "hl", "case"], COLK = { c: 1, hl: 1, fill: 1, fill2: 1, ln: 1, tc2: 1, tln: 1 };
  // the size a tile's words are drawn at on a slide, which the main area's own size scales them from (present.js, mainCss)
  var MAIN_PT = 10.5;
  // a table on a slide (step S13a): what its tools draw (a row put in over or under, a column to the left or the right, a row or a column
  // removed, cells merged and split again, rows and columns made even, the grip that moves it), what a click places (three rows by three
  // columns, 6 inches wide), about how wide a column is when a table is drawn (a drag of 1.25 inches a column), and what is said at its limit
  var TB_IC = {
    move: ["M12 3v18", "M3 12h18", "M9.5 5.5L12 3l2.5 2.5", "M9.5 18.5L12 21l2.5-2.5", "M5.5 9.5L3 12l2.5 2.5", "M18.5 9.5L21 12l-2.5 2.5"],
    gopen: ["M6 9l6 6 6-6"],
    tick: ["M4 4h16v16H4z", "M8 12.5l3 3 5-6"],
    find: ["M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z", "M15.5 15.5L20 20"], sheet: ["M4 4h16v16H4z", "M4 9h16", "M4 14.5h16", "M9.5 4v16"], csv: ["M6 3h9l4 4v14H6z", "M14 3v5h5", "M9 13h6", "M9 17h6"],
    link: ["M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1", "M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"], unlink: ["M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1", "M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1", "M4 4l16 16"],
    refresh: ["M20 11a8 8 0 1 0-2.3 5.7", "M20 5v6h-6"],
    filter: ["M4 5h16l-6.2 7.2V18l-3.6 2v-7.8z"], flclear: ["M4 5h11l-4.6 5.4V17l-2.8 1.6v-8.2z", "M15 13l5 5", "M20 13l-5 5"],      // a table's filter row, its filters cleared (step N15a)
    // rows put in order by the heading's button (either way, the smallest first, the largest first)
    sort: ["M8 19V5", "M5 8l3-3 3 3", "M16 5v14", "M13 16l3 3 3-3"], sortup: ["M6 5v14", "M3 16l3 3 3-3", "M13 7h3", "M13 12h5", "M13 17h8"], sortdown: ["M6 5v14", "M3 16l3 3 3-3", "M13 7h8", "M13 12h5", "M13 17h3"] };
  var TB_COL0 = 1.25, TB_ROWS = "A table holds up to 60 rows.", TB_COLS = "A table holds up to 12 columns.", TB_MERGED = "A merged cell is in the way: split it first.";      // the last one: what a fill says when a merged cell lies where it would write (plan step S13c)
  // a table's own values, laid back from the one engine's sheet (step TE4a: `tbPut`)
  var TB_KEYS = ["head", "band", "total", "fcol", "lcol", "bcol", "st", "fit", "cpad", "cw", "rh", "cv", "fr", "fl", "fzr", "fzc", "fd", "hr", "hc", "gb", "dv", "kd", "ln", "pc"];
  var MERGE = [["join", "Join\u2060"], ["combine", "Combine"], ["split", "Split"], ["overlap", "Overlap only"], ["cut", "Cut out"]];      // merge shapes (round step R14)
  var OWN = { logo: [1.2, 0.4], box: [3, 1.5], icon: [0.6, 0.6], table: [6, 0.96], chart: [6, 3.2], steps: [6, 0.45], ctl: [3.2, 0.6], blk: [6, 3.4] }, MAXK = { logo: 8, box: 12, ctl: 6, blk: 6 }, MAXW = { logo: "A slide holds up to 8 logos.", box: "A slide holds up to 12 boxes.", ctl: "A slide holds up to 6 controllers.", blk: "A slide holds up to 6 living blocks." };
  // the Text chip's seeds (docs/plan-editor.md 3.5): what a new text holds, in the app's own words (all chosen once it is placed, so the
  // first letter typed takes their place), each paragraph its role, and its own size in inches. A link leads to a page: slides only
  var SEEDS = [["text", "Text", IC.para], ["heading", "Heading", IC.head], ["list", "List", ["M10 6h10", "M10 12h10", "M10 18h10", "M5 6h.01", "M5 12h.01", "M5 18h.01"]],
    ["steps", "Steps", ["M11 6h9", "M11 12h9", "M11 18h9", "M4.5 4.5l1.5-1v5", "M4 14.5a1.5 1.5 0 0 1 3 0c0 1.4-3 2-3 3.5h3"]], ["statement", "Statement", IC.quote], ["figure", "Figure", IC.fig]];
  // a slide's own seed: a link, a pill that leads to a page of the portal (its panel says which)
  var SEED_LINK = ["link", "Link", ["M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1", "M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"]];
  var SEED = { link: [2.6, 0.5, [["go", "Open a page"]]], text: [3, 0.5, [["", ""]]], heading: [4, 0.6, [["h", "A heading"]]], list: [3.6, 1.2, [["b", "First point"], ["b", "Second point"], ["b", "Third point"]]],
    steps: [3.6, 1.4, [["n", "First step"], ["n", "Second step"], ["n", "Third step"]]], statement: [5, 1, [["q", "A statement worth remembering"], ["by", "Who said it"]]],
    figure: [2.4, 1.2, [["v", "42%"], ["by", "What the figure counts"]]] };
  // the Shape chip's quick gallery (the commonest sixteen, four to a row); "Every shape" opens the usual six families (PORTAL.canvas.SHAPES)
  var QUICK = ["rect", "roundRect", "ellipse", "diamond", "triangle", "pentagon", "hexagon", "star5", "rightArrow", "leftArrow", "upArrow", "downArrow", "line", "arrow", "wedgeRectCallout", "chevron"];
  // effects (docs/plan-editor.md 3.4): their names and what a new one starts with (offsets and blur in points, strength in per cent)
  var FXN = { drop: "Drop shadow", inner: "Inner shadow", glow: "Glow", blur: "Soft edges", refl: "Reflection", "3d": "3-D format and rotation", bgblur: "Background blur" }, FXK = ["drop", "inner", "glow", "blur", "refl", "3d", "bgblur"];
  var FXW = { drop: "Shadow", inner: "Inner shadow", glow: "Glow", blur: "Soft edges", refl: "Reflection", "3d": "3-D", bgblur: "Background blur" };      // their words under an effect's tile (round step R3; R12 added four)
  var TFXD = { drop: { x: 2, y: 2, b: 3, a: 45, c: "dark" }, glow: { b: 8, a: 55, c: "brand" }, refl: { a: 40, s: 45, d: 0, b: 0 } };      // the words' own effects as they start (round step R13)
  var FXD = { drop: { x: 0, y: 3, b: 6, c: "dark", a: 30 }, inner: { x: 0, y: 2, b: 4, c: "dark", a: 35 }, glow: { b: 8, c: "brand", a: 60 }, blur: { b: 3 }, refl: { a: 50, s: 50, d: 0, b: 0.5 },
    "3d": { bv: "circle", bw: 6, bh: 6, mat: "warmMatte", lit: "threePt", rx: 20, ry: 10 }, bgblur: { b: 8 } };
  // round step R12: the names said for the 3-D format's bevels, materials and lightings (their values are the file format's own)
  var BVN = { circle: "Round", relaxedInset: "Relaxed inset", cross: "Cross", coolSlant: "Cool slant", angle: "Angle", softRound: "Soft round", convex: "Convex", slope: "Slope", divot: "Divot", riblet: "Riblet", hardEdge: "Hard edge", artDeco: "Art deco" };
  var MTN = { matte: "Matte", warmMatte: "Warm matte", plastic: "Plastic", metal: "Metal", dkEdge: "Dark edge", softEdge: "Soft edge", flat: "Flat", softmetal: "Soft metal", clear: "Clear\u2060", powder: "Powder" };
  var LTN = { threePt: "Three point", balanced: "Balanced", soft: "Soft", harsh: "Harsh", flood: "Flood", contrast: "Contrasting", morning: "Morning", sunrise: "Sunrise", sunset: "Sunset", chilly: "Chilly", freezing: "Freezing", flat: "Flat", twoPt: "Two point", glow: "Glow", brightRoom: "Bright room" };
  var PRN = { br: "Offset: bottom right", b: "Offset: bottom", bl: "Offset: bottom left", r: "Offset: right", c: "Offset: centre", l: "Offset: left", tr: "Offset: top right", t: "Offset: top", tl: "Offset: top left", ul: "Perspective: upper left", ur: "Perspective: upper right", below: "Perspective: below", ll: "Perspective: lower left", lr: "Perspective: lower right" };
  var RFP = [["tight", "Tight reflection, touching", { s: 35, d: 0 }], ["half", "Half reflection, touching", { s: 55, d: 0 }], ["full", "Full reflection, touching", { s: 90, d: 0 }], ["tight4", "Tight reflection, 4 pt offset", { s: 35, d: 4 }], ["half4", "Half reflection, 4 pt offset", { s: 55, d: 4 }], ["full4", "Full reflection, 4 pt offset", { s: 90, d: 4 }]];
  // things that follow a driver (plan step L1): the motion engine, the controllers' names, sizes and drawings, the drivers' words
  // living blocks (plan step L4): the blocks' rule, a drawing of each kind for its menu
  var BLK = P.blocks, BK_IC = BLK ? BLK.ART : {};      // each kind's small drawing: the blocks' own data since plan step L7 (a block tile's head draws them too)
  var MO = P.motion, CK_NAMES = { slider: "Slider", dial: "Dial", play: "Play bar", chips: "Chips", switch: "Compare switch", stepper: "Stepper", range: "Range", drop: "Dropdown", list: "List", pad: "Pad", knob: "Knob" }, CK_SIZE = { slider: [3.2, 0.6], dial: [1.2, 1.2], play: [3.6, 0.9], chips: [3, 0.42], switch: [2.4, 0.42], stepper: [2, 0.46], range: [3.6, 0.6], drop: [2.4, 0.42], list: [2, 1.8], pad: [2.6, 1.8], knob: [1.3, 1.3] };      // plan steps CT3 and CT6: a range, a dropdown, a list, a pad, a knob      // plan step CT2: a Compare switch and a Stepper
  var MO_IC = { slider: IC.ctl, dial: ["M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z", "M12 12l3.5-3.5"], play: ["M5 7v10l7-5z", "M14.5 12H21"], chips: ["M3 9h7.5v6H3z", "M13.5 9H21v6h-7.5z"], switch: ["M3 8h18v8H3z", "M12 8v8", "M6 12h3"], stepper: ["M3 8h18v8H3z", "M6 12h3", "M15 12h3", "M16.5 10.5v3"], range: ["M3 12h18", "M7 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z", "M17 9.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 1 0 0-5z"], drop: ["M3 8h18v8H3z", "M14.5 11l2 2 2-2"], list: ["M4 5h16v14H4z", "M7 9h10", "M7 12h10", "M7 15h6"], pad: ["M4 4h16v16H4z", "M13 9a2 2 0 1 0 0 4a2 2 0 1 0 0-4z", "M4 15h4"], knob: ["M12 5a7 7 0 1 0 0 14a7 7 0 1 0 0-14z", "M12 12l-3-4", "M3 12h1", "M12 2.5v1", "M21 12h-1"], window: ["M3 18h18", "M6 18V9", "M10 18V6", "M14 18V8", "M18 18v-5", "M8 4h8"],
    ptr: ["M6 4l12 7-5 1.5L10.5 18z"], hover: ["M6 4l12 7-5 1.5L10.5 18z", "M15 16h5v4h-5z"], tin: ["M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z", "M12 8v4l3 2"], loop: ["M17 2l4 4-4 4", "M3 11V9a3 3 0 0 1 3-3h15", "M7 22l-4-4 4-4", "M21 13v2a3 3 0 0 1-3 3H3"], press: ["M8 5.5v13l10.5-6.5z"],
    x: ["M4 12h16", "M16 8l4 4-4 4"], y: ["M12 4v16", "M8 16l4 4 4-4"], size: ["M4 20h7v-7H4z", "M13 4h7v7", "M20 4l-6.5 6.5"], turn: ["M19 12a7 7 0 1 1-2.5-5.4", "M19 4v4h-4"], fade: ["M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z", "M12 4v16", "M15.5 5v14", "M18.5 8v8"],
    colour: ["M12 3.5c3.5 4.2 6 7.2 6 10a6 6 0 0 1-12 0c0-2.8 2.5-5.8 6-10z"], pt: ["M3 18l5-12 5 12", "M5 14h6", "M18 8v10", "M15.5 10.5L18 8l2.5 2.5"], count: ["M5 18V8l-2 2", "M10 8h4v5h-4v5h4", "M17 8h4l-3 10"],
    month: ["M4 6h16v14H4z", "M4 10h16", "M8 3v4", "M16 3v4"], member: ["M5 20v-8", "M10 20V6", "M15 20v-9", "M20 20V9"] };
  var BY_W = { "ptr:slide": "The pointer across the slide", "ptr:thing": "The pointer over it", "time:in": "Time, as the slide comes in", "time:loop": "Time, in a loop", "time:play": "Time, on a press", "clock:min": "The clock, each minute", "clock:day": "The time of day", "clock:year": "The date, through the year", "scroll:page": "The scroll" }, BY_IC = { "ptr:slide": "ptr", "ptr:thing": "hover", "time:in": "tin", "time:loop": "loop", "time:play": "press", "clock:min": "clk", "clock:day": "clk", "clock:year": "cal", "scroll:page": "scr" };      // the clock's three (plan row AL8: the real world feeds the slide)
  MO_IC.scr = ["M7 3h10v18H7z", "M12 7v6", "M10 11l2 2 2-2"];      // the scroll (plan row ST6): where the drawing stands as the reader scrolls
  MO_IC.clk = ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M12 7v5l3 2"]; MO_IC.cal = ["M4 6h16v14H4z", "M4 10h16", "M8 3v5", "M16 3v5", "M8 14h3"];
  // recipes (plan step L2): the rule, a When in a few words for a recipe's line, and the drawings of the Whens, the Thens and the paths
  var RCP = P.recipes, RC_SHORT = { over: "Pointer over", click: "Clicked", "in": "Slide comes in", across: "Pointer across", value: "A value changes", drag: "Dragged", after: "After a recipe", mark: "Crosses its mark" };
  var RC_IC = { over: MO_IC.hover, click: IC.click, "in": MO_IC.tin, across: MO_IC.ptr, value: MO_IC.slider, drag: ["M12 3v18", "M3 12h18", "M9 6l3-3 3 3", "M9 18l3 3 3-3", "M6 9l-3 3 3 3", "M18 9l3 3-3 3"], after: ["M4 12h11", "M11 8l4 4-4 4", "M19 5v14"], mark: ["M3 17l5-5 4 3 8-9", "M3 9h18", "M16 6h4v4"],
    grow: MO_IC.size, glow: ["M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10z", "M12 2v2", "M12 20v2", "M2 12h2", "M20 12h2", "M4.9 4.9l1.4 1.4", "M17.7 17.7l1.4 1.4", "M4.9 19.1l1.4-1.4", "M17.7 6.3l1.4-1.4"], count: MO_IC.count, turn: MO_IC.turn,
    path: ["M4 18c4-12 12-12 16 0", "M17 15l3 3 3-3"], colour: MO_IC.colour, draw: ["M4 20l3-1 11-11-2-2L5 17z", "M14 6l2 2"], fade: MO_IC.fade, shake: ["M8 4v16", "M16 4v16", "M3 8l2 4-2 4", "M21 8l-2 4 2 4"], blink: ["M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z", "M12 10a2 2 0 1 0 0 4a2 2 0 1 0 0-4z"], show: IC.oshow,
    line: ["M4 12h16"], arc: ["M4 16c4-10 12-10 16 0"], wave: ["M3 12c3-6 6 6 9 0s6 6 9 0"], loop: ["M12 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14z"] };
  RC_IC.look = IC.looks;                                             // "Goes to look" (plan step L3)
  var BLENDS = [["", "Normal"], ["multiply", "Multiply"], ["screen", "Screen"], ["overlay", "Overlay"], ["darken", "Darken"], ["lighten", "Lighten"]];
  // what each tool of the insert bar does, said on its chip
  // a chart on a slide (plan step S14): the forms its panel offers first, the months as the app writes them, its chooser's icons
  var CH_ID = { m: "ed-ch-m", "dim.0": "ed-ch-by", lab: "ed-ch-lab", leg: "ed-ch-leg", look: "ed-ch-look" };      // the rows a chart's panel always had keep their ids
  var CH_MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var CH_IC = { db: ["M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z", "M4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6", "M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"], up: ["M12 20V9", "M7 13l5-5 5 5", "M5 4h14"],
    grid: ["M3 5h18v14H3z", "M3 10h18", "M3 14.5h18", "M10 5v14"], col: ["M7 4v16", "M12 4v16", "M17 4v16", "M4 4h16"], fig: ["M5 18V8l-2 2", "M10 8h4v5h-4v5h4", "M17 8h4l-3 10"],
    lgb: ["M4 4h16v11H4z", "M6 19h2", "M10 19h3", "M15 19h3"], lga: ["M4 9h16v11H4z", "M6 5h2", "M10 5h3", "M15 5h3"], lgn: ["M4 6h16v12H4z", "M4 18L20 6"] };
  var TIPS = { hand: "Hand: a click chooses and a drag moves; nothing starts typing. Press it again or Escape to edit", logo: "Logo: draw a box for a logo on the slide, or click where it goes", shape: "Shape: draw a shape on the slide", text: "Text: words of your own, typed on the slide", pic: "Picture: a picture of your own", icon: "Icon: choose one in the icon picker, still or animated", table: "Table: one press adds three by three; drag it onto the page to place it", ctl: "Controller: a slider, a dial, a play bar or chips that things on the slide follow", blk: "Blocks: living blocks filled from your figures, as a chart is", chart: "Chart: a live chart of a page, or of figures of your own", steps: "Steps: a strip of named steps, each lighting its part of the slide" };
  // the format's names of a word's own look (a run's names: the canvas's runs)
  var WK = { font: "f", pt: "sz", b: "b", i: "i", u: "u", s: "s", sup: "sup", sub: "sub", c: "c", hl: "hl", fw: "w", "case": "cs", ls: "ls" };
  var GN = 0;                                                       // the gradients drawn as icons, each its own id
  var RB = 16, UNITW = { "in": "Inches", cm: "Centimetres", pt: "Points" };      // a ruler's band, in pixels; the units' names (plan step S15b)
  // how what stands on a slide is laid out again (the slide's panel): one, two or three columns, a large one and the rest beside it
  var LAYS = [["1", "One column", ["M5 5h14v14H5z"]], ["2", "Two columns", ["M4 5h7v14H4z", "M13 5h7v14h-7z"]], ["3", "Three columns", ["M3 5h5v14H3z", "M9.5 5h5v14h-5z", "M16 5h5v14h-5z"]], ["big", "A large one and the rest beside it", ["M3 5h11v14H3z", "M16 5h5v6h-5z", "M16 13h5v6h-5z"]]];
  var SL_IC = { slide: ["M3 4.5h18v12H3z", "M12 16.5v3.5", "M8 20h8"], copy: ["M9 9h10v10H9z", "M5 15V5h10"], lay: ["M5 4h11l3 3v13H5z", "M8 4v6h7V4", "M8 20v-6h8v6"], tpl: ["M4 4h7v7H4z", "M13 4h7v4h-7z", "M13 10h7v10h-7z", "M4 13h7v7H4z"], bin: ["M5 7h14", "M10 7V5h4v2", "M7 7l1 12h8l1-12"], deck: ["M3 5h18v12H3z", "M8 21h8", "M12 17v4"], out: ["M6 6l12 12", "M18 6L6 18"], down: ["M12 4v11", "M7 10l5 5 5-5", "M5 20h14"], note: ["M5 4h14v16H5z", "M8 8h8", "M8 12h8", "M8 16h5"] };
  // the things whose look can be copied, and given (Copy the look)
  var LOOKK = { text: 1, shape: 1, pic: 1, icon: 1, title: 1, subtitle: 1, box: 1, blk: 1 };      // a living block's look is its design options (plan step LO1: PORTAL.blocks.look and wear)
  // the theme's colours by their names (a colour chosen that is one of them is kept by its name, so it follows the theme)
  // fill and line (round step R11): the names of the compound kinds' bands, the arrowheads' sizes, the patterns, the textures, the dash types
  var CMPD_IC = { "": [[8, 6]], dbl: [[5, 2.5], [11, 2.5]], thickThin: [[5, 4], [11.5, 1.5]], thinThick: [[4.5, 1.5], [11, 4]], tri: [[3.5, 1.5], [8, 3], [12.5, 1.5]] };
  var HEADZW = { s: "small", m: "medium", l: "large" };
  var PAT_NAMES = { pct10: "10 per cent", pct25: "25 per cent", pct50: "50 per cent", pct75: "75 per cent", ltHorz: "Light across", dkHorz: "Dark across", ltVert: "Light down", dkVert: "Dark down", ltDnDiag: "Light downward slant", ltUpDiag: "Light upward slant",
    dkDnDiag: "Dark downward slant", dkUpDiag: "Dark upward slant", smGrid: "Small grid", lgGrid: "Large grid", diagCross: "Diagonal cross", smCheck: "Small check", lgCheck: "Large check", dotGrid: "Dotted grid", horzBrick: "Bricks",
    diagBrick: "Slanted bricks", weave: "Weave", wave: "Wave", zigZag: "Zigzag", trellis: "Trellis", plaid: "Plaid", divot: "Divot", sphere: "Spheres", shingle: "Shingles" };
  var TEX_NAMES = { paper: "Paper", canvas: "Canvas", linen: "Linen", sand: "Sand", granite: "Granite", wood: "Wood", cork: "Cork", mesh: "Mesh" };
  var DASH_NAMES = { sysDash: "Short dashes", sysDot: "Round dots", dash: "Dashes", dot: "Dots", lgDash: "Long dashes", dashDot: "Dash and dot", lgDashDot: "Long dash and dot", sysDashDot: "Short dash and dot", lgDashDotDot: "Long dash, dot, dot", sysDashDotDot: "Short dash, dot, dot" };
  var TOKN = [["strong", "Titles and figures"], ["brand", "Brand"], ["ink", "Small coloured text"], ["deep", "Dark background"], ["dark", "The house's text"], ["grey", "Quiet text"], ["white", "White"], ["panel", "The theme's tile"]];

  // ---- this device's own choices: the rulers, the unit every length of the screen is said in (inches until changed: one for a theme's
  // pages and a slide's, plan step S15b), the grid (on a theme's canvases, on a slide), sample content, the panel open, the banners put away
  function prefs() { var o = null; try { o = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {} o = o && typeof o === "object" && !Array.isArray(o) ? o : {};
    return { rulers: o.rulers !== false, units: P.canvas && P.canvas.UNITS && P.canvas.UNITS.indexOf(o.units) >= 0 ? o.units : "in", grid: { theme: !(o.grid && o.grid.theme === false), slide: !!(o.grid && o.grid.slide) }, sample: o.sample !== false, panel: o.panel !== false, notes: o.notes === 0 || o.notes === 1 ? o.notes : undefined, banners: o.banners && typeof o.banners === "object" ? { "new": o.banners["new"] ? 1 : 0, tpl: Array.isArray(o.banners.tpl) ? o.banners.tpl.filter(function (x) { return /^t[a-z0-9]{7}$/.test(x); }).slice(-50) : [] } : { "new": 0, tpl: [] } }; }
  function prefsPut(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  // the old theme screen's own choices (`portal.theme-screen`: where its divider stood, the whole window, With content or Empty layout),
  // carried once into this screen's when the page opens (plan step D1, which deleted that screen): an empty layout chosen there is Sample
  // content switched off here, unless this screen has a choice of its own already; the old key is then removed
  (function carryOld() {
    try {
      var t = localStorage.getItem("portal.theme-screen"); if (t == null) return;
      var o = null; try { o = JSON.parse(t); } catch (e) {}
      if (o && typeof o === "object" && o.plView === "empty") {
        var p = null; try { p = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
        p = p && typeof p === "object" && !Array.isArray(p) ? p : {};
        if (!("sample" in p)) { p.sample = false; localStorage.setItem(KEY, JSON.stringify(p)); }
      }
      localStorage.removeItem("portal.theme-screen");
    } catch (e) {}
  })();

  // a whole dashboard (plan step U1): the slides' store stood in for by the dashboard (`D`: { api, host, name, at, back() }; `api` is the
  // page's engine's `dash()`): one slide that is never kept as a slide (it holds a table tile's table while it is typed in place, plan
  // step U3b, kept with the tile by `held`), the strip's context the dashboard's own tabs (`ops.ctx`),
  // nothing to order, copy or delete but its tabs, and the line of Undo the dashboard's own (`hist`)
  function dashSL(D) {
    var real = P.shell && P.shell.slides || {}, sh = Object.create(real), H = P.canvas.house(), s = { id: "dash", name: String(D.name || ""), title: "", lead: "", theme: "dash" };
    var doc = { v: 2, look: H.look, main: { objs: [], ground: { c: "white" } } };
    sh.get = function (id) { return id === "dash" ? s : null; };
    sh.canvas = function () { return { objs: [] }; };
    sh.keep = function (id, out) { if (typeof sh.held === "function") sh.held(out); };
    sh.wearOf = function () { var w = real.wear ? real.wear({ theme: "" }) : {}; return Promise.resolve({ key: "dash", doc: doc, files: {}, colours: w.colours || P.canvas.worn(), same: false }); };
    sh.themes = function () { return Promise.resolve([]); };
    sh.up = function () { return "home"; };
    sh.name = function () { return String(D.name || "") || "Dashboard"; };
    sh.read = function () { if (D.back) D.back(); };
    sh.edit = function () {};
    sh.ops = { key: function () { return "dash"; }, ctx: function () { return D.api.ctx(); }, canPaste: function () { return false; } };
    sh.hist = { can: function () { return { undo: !!D.api.canUndo(), redo: !!D.api.canRedo() }; }, undo: function () { D.api.undo(); }, redo: function () { D.api.redo(); }, said: function () { return null; },
      listen: function (fn) { D.api.listen(fn); }, unlisten: function () { D.api.listen(null); } };      // (`D.api`: the engine that stands now, `dashDrawn`)
    return sh;
  }
  // ---- the home's band on the slide's editing screen (observation 458; the owner, 21 December 2026: "It should use the same engine that
  // is used by slides, and dashboards"; chosen "Band on the slide engine" and "Like slides"). The band is opened as a slide of its own
  // size with no theme's parts on it: the slides' store is stood in for by the band (`heroSL`, as a dashboard's `dashSL`), which hands
  // the band's things, the files the house gives them (its logo, its mark) and the app's own colours, and takes what the screen keeps
  // (`held`, set by the screen: the things, the ground, the height). `H` is what the home hands (templates/views/home.js `heroStart`):
  // { rec (the record `v: 2`), files { logo, logos }, colours, deep and brand (the house's ground and brand colour), pic(file),
  // fresh(), keep(values), back() }. Nothing of the home is named here.
  function heroSL(H) {
    var real = P.shell && P.shell.slides || {}, sh = Object.create(real), C = P.canvas, PXI = (P.filelook && P.filelook.PX) || 96, rec = H.rec || {};
    var s = { id: "hero", name: "", title: "", lead: "", theme: "hero" }, hh = +rec.h > 0 ? +rec.h : 124;
    var doc = { v: 2, look: Object.assign({}, C.house().look || {}, { wh: [(+rec.w0 || 1200) / PXI, hh / PXI] }), main: { objs: [], ground: { c: "white" } } };
    sh.get = function (id) { return id === "hero" ? s : null; };
    sh.canvas = function () { return { objs: copy(rec.objs || []) }; };
    sh.keep = function (id, out) { if (typeof sh.held === "function") sh.held(out); };
    sh.wearOf = function () { return Promise.resolve({ key: "hero", doc: doc, files: H.files || {}, colours: H.colours || C.worn(), same: false }); };
    sh.themes = function () { return Promise.resolve([]); };
    sh.up = function () { return "home"; };
    sh.name = function () { return "The band"; };
    sh.read = function () { if (H.back) H.back(); };
    sh.edit = function () {};
    sh.ops = { key: function () { return ""; }, ctx: function () { return null; }, canPaste: function () { return false; } };
    sh.hist = { can: function () { return { undo: false, redo: false }; }, undo: function () {}, redo: function () {}, said: function () { return null; }, listen: function () {}, unlisten: function () {} };
    return sh;
  }
  function open(o) {
    o = o || {};
    if (ED) ED.close();
    // a dashboard tile's table is typed in place on the dashboard's own screen since plan step U3b (dashtable.js): no screen of its own
    var DASH = o.mode === "dash" && !!(o.dash && o.dash.host && o.dash.api && typeof o.dash.api.ctx === "function" && typeof o.dash.api.listen === "function");
    if (DASH) { o = Object.assign({}, o, { mode: "slide", slide: "dash" }); }
    var HERO = o.mode === "hero" && !!(o.hero && o.hero.rec && typeof o.hero.keep === "function" && P.filelook && P.filelook.carry);      // the home's band (observation 458)
    if (HERO) { o = Object.assign({}, o, { mode: "slide", slide: "hero" }); }
    var TH = P.shell && P.shell.themes, C = P.canvas, SL = DASH ? dashSL(o.dash) : HERO ? heroSL(o.hero) : P.shell && P.shell.slides, SLIDE = o.mode === "slide";
    // a presentation's own cover or closing (plan step S12d; `mode: "end"`, `deck`, `end`): made as a theme's cover or closing page is
    // (every rule of that page holds: its words and things, its ground, its transition), in the frame of a slide (the presentation's
    // strip, its name on the top line, Back and Done to the page as it reads), and kept on the presentation alone (`E.dk`): the theme
    // it was copied from gives its look, its main page, its files and its colours to draw with, and nothing here writes them
    var DKE = P.shell && P.shell.decks && P.shell.decks.ends, END = o.mode === "end" && (o.end === "cover" || o.end === "closing") && !!o.deck;
    if (!TH || !TH.load || !C || (P.shell.viewer && P.shell.viewer()) || document.documentElement.hasAttribute("data-file")) return null;
    if (END ? !(DKE && DKE.load && SL && SL.ops && DKE.at(o.end + "-" + o.deck)) : SLIDE ? !(SL && SL.keep && SL.wearOf && SL.get(o.slide)) : o.mode !== "theme" || !o.theme) return null;
    var E = { mode: SLIDE ? "slide" : "theme", which: END ? o.end : SLIDE ? "slide" : o.start === "cover" || o.start === "closing" ? o.start : "main", sel: [], words: P.history.make({ limit: 500 }), line: null, clip: null, zoom: 0, ppi: 64, pref: prefs(), state: "saved", why: "", t: 0, shut: false, after: {}, need: false, tool: "", lens: {} };
    // the line of steps: a new one, or the one of the screen that shut a moment ago because words were replaced through the presentation (`E.carry`, step
    // PS1), so what was done before that is still taken back after it, each in its turn
    // (step HF6, point F426) else the one this slide's screen put aside when it was left, where the slide is still as that line left it
    var LKEY = END ? o.end + "-" + o.deck : SLIDE && !DASH && !HERO ? "slide-" + o.slide : "", LSIG = !LKEY ? "" : END ? lineSigEnd() : lineSigSlide(), LOLD = lineBack(LKEY, LSIG, SL.hist && SL.hist.steps ? SL.hist.steps() : []);
    var LB = CARRY && CARRY.k === (END ? o.end + "-" + o.deck : "slide-" + o.slide) ? CARRY.b : LOLD || {}; CARRY = null; E.lineB = LB; E.lineKey = LKEY; LB.undo = function () { undo(); }; E.line = LB.line = LB.line || P.history.make({ back: function () { LB.undo(); } });
    function lineSigSlide() { try { var s9 = SL.get(o.slide) || {}; return JSON.stringify([s9.title, s9.lead, s9.theme || "", SL.canvas(o.slide)]); } catch (x) { return ""; } }      // as `keptSig` says it
    function lineSigEnd() { try { return JSON.stringify(DKE.raw(o.deck, o.end)); } catch (x) { return ""; } }
    if (LKEY && HAND) { E.clip = HAND.clip; E.clipAt = HAND.at; E.sheetMark = HAND.mark; E.sheetAt = HAND.markAt; } else if (DASH && HANDT) { E.clip = HANDT.clip; E.clipAt = HANDT.at; }      // what was cut or copied on another slide (step HF6, point F425)
    function handKeep() { if (E.lineKey) HAND = { clip: E.clip, at: E.clipAt, mark: E.sheetMark, markAt: E.sheetAt }; }
    // a step of the page of slides taken on this screen's line, in its order: the mark knows which step it stands for (`h`)
    function histStep(keep) { var H9 = SL.hist, m = { hist: 1, h: H9 && H9.at ? H9.at() : null }; if (keep) m.keep = 1; return m; }
    // the right-hand panel stands open whenever the editing screen opens (plan step U15f, observation 137: "By default, show the right bar,
    // but the user can hide it using that icon"): its icon on the top line hides it for this visit; moving on to another slide of the
    // strip (the screen opened over the one before, `o.old`) keeps it as it was
    if (!o.old && !E.pref.panel) { E.pref.panel = true; prefsPut(E.pref); }
    var O_DASH = DASH ? o.dash : null, O_HERO = HERO ? o.hero : null;
    if (HERO) { E.hero = true; SL.held = function (out) { heroKeep(out); }; o.hero.joined = function (b, t) { heroJoined(b, t); }; if (o.hero.theme && typeof o.hero.theme.go === "function") { E.ht = o.hero.theme; E.sect = "hero"; } }      // `E.ht`: the band opened as a design theme's section Hero, the theme's rail at its left (step DT2)
    // the register's library (every idea a thing could take, templates/editor/ideas.js `idOpts`) readied at the first idle moment of the
    // editing screen, so the first thing chosen does not make it (plan step PF12; made once per register, kept as `E.idLib`)
    if (P.register && P.register.library && typeof requestIdleCallback === "function") requestIdleCallback(function () { if (!E.shut && !E.idLib) { try { E.idLib = P.register.library(); } catch (x) {} } }, { timeout: 1000 });
    if (DASH) E.dash = true;
    var api = { step: function (fn) { var m9 = { hist: 1, keep: 1 }; E.line.push(m9); E.carry = true; var ok = fn(); E.carry = false; if (!ok) E.line.drop(); else m9.h = SL.hist && SL.hist.at ? SL.hist.at() : null; if (!E.shut) paintTop(); return ok; }, undo: function () { undo(); }, redo: function () { redo(); },      // words replaced through the presentation: one step of this screen's line, in its order
      close: function () { finish(true); }, heard: function () { if (!E.shut) { ntFar(); tabIn(); } }, typing: function () { return !E.shut && !!E.typing; }, files: function (kind) { if (E.shut) return; if (E.hero) { if (/^(hero|theme:)/.test(kind) && o.hero.far) o.hero.far(); return; } if (E.dk ? kind === "deckend:" + E.which + "-" + E.dk.id : false) endFiles(0); else if (isTheme() && (kind === "company" || kind === "theme:" + E.id)) TH.files(E.id).then(filesFar, function () {}); }, changed: function () { return !E.shut && (!!E.t || !!E.typing || E.line.size() > 0 || !!(P.inplace && E.layer && P.inplace.on(E.layer))); }, /* `changed`: something was made on it in this visit (asked by the list of slides as another tab deletes it) */ say: function (t) { if (E.layer && !E.shut) say(t); }, hold: function () { return hold(); }, layouts: function () { return E.shut ? null : layHook(); }, kept: function () { if (!E.shut && E.t) { if (E.typing) typeEnd(); save(); } }, cell: function () { return !E.shut && (E.mode !== "slide" && !E.dk || (!E.typing && !!tbNow())); } };      // `kept`, `cell`: asked by find through the presentation (PORTAL.deckfind, step PS1)
    // a tool picked on the rail opened from reading (plan step RL1, observation 281): it acts here as its chip on this screen's rail does
    api.tool = function (k) { if (E.shut || !E.bar) return false; if (k === "ask") { say("Ask Madav: soon"); return true; } var b = (E.tools || []).filter(function (x) { return x.getAttribute("data-tool") === k; })[0]; if (!b) return false; pick(k, b); return true; };
    api.redraw = function () { if (!E.shut && E.draw) drawAll(); };      // the whole stage drawn again from its values (a check holds the part redraw of plan step OL-2p against it)
    // a source its charts, tables and blocks draw on has other figures or names (step R-Behind, F535): the stage, the strip's small pictures and the panel say them; what is being typed or
    // dragged is let go first, never drawn over. Nothing of the slide changes, but a table linked to
    // that source is filled again as when the slide is opened (`tbLinkAll`: said, one step of Undo)
    if (DASH) api.draws = dashDraws;      // a dashboard is drawn by its own view, once no hand holds it (F535)
    else if (SLIDE) api.figures = function late() {
      if (E.shut || !E.draw) return; if (E.typing || E.crop || (E.grip && E.grip.held()) || (E.inHand && E.inHand())) { clearTimeout(E.figT); E.figT = setTimeout(late, 300); return; }
      E.chMemo = E.bkMemo = null; tbLinkAll(); drawAll(); E.stripSig = ""; paintStrip();
      if (E.pane && E.pane.contains(document.activeElement) && /^(INPUT|TEXTAREA)$/.test(document.activeElement.nodeName)) { if (E.panel) E.panel.paint(); } else { E.panelKind = ""; paintPanel(); }
    };
    if (SLIDE) api.slide = o.slide;
    if (END) { E.dk = { id: o.deck, which: o.end, title: "" }; E.key = o.end + "-" + o.deck; E.sid = ""; api.end = E.key; }
    ED = api; earOn();
    // what waits to be kept is kept as the browser hides the page or it goes away (step HF6, point F343); the keeper's script comes after the shell
    (function ear() { if (E.shut || E.goOff) return; if (P.unsaved && P.unsaved.leaving) E.goOff = P.unsaved.leaving(keepGone); else if (P.late && P.late.due("shell-tcards")) P.late.of("shell-tcards").then(ear); })();
    // the screen that was open on another slide of the same strip (plan step S12b: `o.old`, its layer, held where it stood): it goes
    // when this one is built over it, or when this one cannot be opened
    function oldOff() { if (!o.old) return; var x = o.old; o.old = null; if (x.parentNode) x.remove(); if (!ED) document.documentElement.removeAttribute("data-ed"); }
    api.ready = END ? DKE.load(o.deck, o.end).then(function (t) { if (E.shut) { oldOff(); return; } try { startEnd(t); } catch (e) { if (ED === api) ED = null; oldOff(); throw e; } return api; }, function (e) { if (ED === api) ED = null; oldOff(); if (P.shell && P.shell.say) P.shell.say(e && e.message || "This page could not be opened."); throw e; })
      : SLIDE ? SL.wearOf(SL.get(o.slide).theme || "").then(function (w) { if (E.shut) { oldOff(); return; } try { startSlide(w); } catch (e) { if (ED === api) ED = null; oldOff(); throw e; } return api; }, function (e) { if (ED === api) ED = null; oldOff(); throw e; })
      : TH.load(o.theme.id).then(function (t) { if (E.shut) return; start(t); return api; }, function (e) { if (ED === api) ED = null; if (P.shell && P.shell.say) P.shell.say(e && e.message || "This theme could not be opened."); throw e; });
    return api;

    // ---- the theme as it is made: its values (names, colours, canvas), its files, its canvases all present while it is made
    function start(t) {
      var H = C.house();
      E.id = t.id; E.name = E.lastName = E.nameKept = t.name; E.def = !!t.def; E.values = copy(t.values || {}); E.rec = E.recBase = t.rec || {}; E.fresh = !!t.fresh; E.tpl = !!t.tpl; E.built = t.built || {};
      var bs = P.brand && P.brand.basics ? P.brand.basics(E.values.basics) : null; if (bs) E.values.basics = bs; else delete E.values.basics;      // Basics, kept only while the slides set their own (step DT1)
      sectClean();                                                    // its sections Dashboards and Data, each kept only while it sets its own (step DT3)
      E.sect = o.sect && sectOf(o.sect) && sectOf(o.sect).mid !== "band" ? o.sect : o.back || o.start ? "slides" : "basics";      // opened from a slide it wears, or on one of its pages: the slides' own section; coming back from its section Hero: the section chosen there (step DT2)
      E.band = t.band || {}; E.need = !!o.need;                       // the band the theme holds (Basics' overview draws it), and a fresh page that still waits from before the section Hero was opened (step DT2)
      E.logo0 = mainLogo();                                           // the main logo as it was: the front page's band shows it, and reads it as the page opens
      E.follows = t.follows && t.follows.main ? t.follows : H;        // what the theme follows where nothing is set by hand (the Look's marks compare with it)
      var c = t.canvas || { v: 2 };
      E.doc = { v: 2, look: copy(c.look || {}), cover: copy(c.cover || H.cover), main: copy(c.main || H.main), closing: copy(c.closing || H.closing) };
      // a cover or a closing slide uploaded before the canvas (a file in the theme's record, the canvas as the house has it) is its file's
      ["cover", "closing"].forEach(function (w) { var f = fileOf(w); if (!c[w] && f) { E.doc[w].made = "upload"; E.doc[w].from = facts(f); } });
      // a file in force kept before step S8 (its page's objects are the page as designed here): made editable, that design kept aside
      ["cover", "closing"].forEach(function (w) { var d = E.doc[w]; if (d.made === "upload" && fileOf(w) && !d.alt && editable(w)) asFile(d, w); });
      fitKept();
      if (E.which !== "main" && E.doc[E.which] && E.doc[E.which].off) E.which = "main";      // a page the theme has none of (round step R5)
      build();
      document.documentElement.setAttribute("data-ed", "theme");
      if (E.swapped) { try { layout(false); drawAll(); } catch (e) {} }      // over the section Hero that was open: drawn at once (step DT2)
      if (TH.now) E.thWas = JSON.stringify(TH.now(E.id));             // the theme's values as they stand: what another tab's keep is held against (step HF13)
      requestAnimationFrame(function () { if (E.shut) return; layout(false); drawAll(); E.layer.classList.add("in"); (onOv() ? E.rail.querySelector(".on") : E.over).focus({ preventScroll: true }); });
    }
    // ---- a presentation's own cover or closing as it is made (plan step S12d): the page itself, and the theme it was copied from to draw
    // it with (never kept: its look, its main page, its files, its colours)
    function startEnd(t) {
      var w = E.which;
      E.id = ""; E.name = E.lastName = ""; E.def = false; E.values = {}; E.rec = E.recBase = t.rec || {}; E.fresh = false; E.tpl = false; E.built = { colours: t.colours };
      E.dk.title = t.title; E.dk.th = t.th; E.dk.fl = !!t.fl; E.follows = C.house();
      E.doc = { v: 2, look: copy(t.look || {}), main: copy(t.main), cover: { objs: [] }, closing: { objs: [] } }; E.doc[w] = copy(t.page);
      if (E.doc[w].made === "upload" && fileOf(w) && !E.doc[w].alt && editable(w)) asFile(E.doc[w], w);
      fitKept();
      E.dkWas = JSON.stringify([t.page, t.th, t.fl ? 1 : 0]);                     // the page as the presentation holds it (and the theme it came from): what the screen started from
      build();
      document.documentElement.setAttribute("data-ed", "slide");
      if (E.swapped) { try { layout(false); drawAll(); } catch (e) {} }
      requestAnimationFrame(function () { if (E.shut) return; layout(false); drawAll(); E.layer.classList.add("in"); firstFocus(); histSaid(true); });
    }
    // ---- a slide of one's own as it is made (step S11): the theme it wears (`E.W`: its main page, its look, its files, its colours) and one
    // list of what stands on it: the theme's parts first (marked `of: "theme"`; the title and the subtitle carry the slide's words as
    // `t`), then the slide's own things. A part the slide took off is named in `gone`; its own ground is `ground.c`; the transition it
    // comes in with (the show's, for this slide) is `move`, as a cover's is. The key of the theme it wears is in the document, so Undo
    // takes a change of theme back with everything it changed
    function wearSet(w, key) { E.W = w && w.doc && w.doc.main ? w : Object.assign({}, w || {}, { doc: Object.assign({}, C.house(), { files: (w || {}).files }) }); E.wearKey = key || ""; }      // the built-in look is the house's own
    function themeParts() { return (C.canvas(E.W.doc, "main").objs || []).filter(function (q) { return q.k !== "main" && !q.hide && (q.k !== "box" || C.looks(q)); }); }
    function themePart(id) { return themeParts().filter(function (q) { return q.id === id; })[0] || null; }
    function slideCanvas(w, c, s) {
      var own = c.own || {}, parts = [], gone = [], out;
      (C.canvas(w.doc, "main").objs || []).forEach(function (q) {
        if (q.k === "main" || q.hide || (q.k === "box" && !C.looks(q))) return;
        var x = own[q.id], mine = x && typeof x.k === "string" && x.k === q.k;
        if (x && !mine && x.hide) { gone.push(q.id); return; }
        var p = copy(mine ? x : q); p.id = q.id; p.of = "theme";
        if (p.k === "title") p.t = s.title || ""; else if (p.k === "subtitle") p.t = s.lead || ""; else delete p.t;
        if (p.t === "") delete p.t;
        parts.push(p);
      });
      out = { objs: parts.concat(copy(c.objs || [])) }; if (gone.length) out.gone = gone;
      if (c.looks) out.looks = copy(c.looks);                       // its looks (step L3): the first in hand, as it is kept
      if (c.pf) out.pf = copy(c.pf);                                // its page filters (step OL-3c)
      if (c.bg || c.pic) { out.ground = {}; if (c.bg) out.ground.c = c.bg; if (c.pic) out.ground.pic = copy(c.pic); }      // its own ground: a colour, a picture kept inside the slide (step S12c)
      return out;
    }
    function startSlide(w) {
      var s = SL.get(o.slide), c = SL.canvas(o.slide), PS = P.shell.present, tr = PS && PS.look && PS.look.trans ? PS.look.trans("slide-" + o.slide) : null;
      E.wide = !!(c && c.pg);                                          // a slide made of a delivered page holds what the page held (round step R8b)
      E.sid = E.id = o.slide; E.key = "slide-" + o.slide; E.def = false; E.values = {}; E.rec = {}; E.built = {}; E.fresh = false; E.tpl = false;
      E.name = E.lastName = s.name || ""; E.themes = null; wearSet(w, s.theme || "");      // its name, never the title written on it (round step R2)
      w = E.W; E.doc = { v: 2, wear: E.wearKey, look: copy(w.doc.look || {}), slide: slideCanvas(w, c, s) };
      if (E.hero) heroDoc();                                         // the band's ground and the roles of its things, kept with the document (so Undo carries them)
      E.keptSig = keptSig(); baseTake();
      if (tr && tr.own) { E.doc.slide.move = { m: tr.m === "" ? "glide" : tr.m }; if (tr.d) E.doc.slide.move.d = tr.d; if (tr.s) E.doc.slide.move.s = tr.s; }
      build();
      document.documentElement.setAttribute("data-ed", "slide");
      if (E.swapped) { try { layout(false); drawAll(); } catch (e) {} }      // over the screen that was open: drawn at once, nothing of the page under it shows between
      requestAnimationFrame(function () { if (E.shut) return; layout(false); drawAll(); E.layer.classList.add("in"); firstFocus(); headFirst(); histSaid(true); tbLinkAll(); });      // a table linked to a data set comes up to what it holds now (step N15d)
      SL.themes().then(function (list) { if (E.shut) return; E.themes = list; paintPanel(); }, function () {});
    }
    // a slide just made from a theme in the New slide window (plan step S12; `select: "title"`, `type: true`): its title chosen and, with
    // `type`, typed at once (decision 341: an empty title starts from nothing, the first letter is its first)
    function headFirst() {
      if (E.shut) return;
      // what was just put on the slide from elsewhere (a tile put on a slide from a dashboard: plan step S15), chosen as the screen opens
      if (Array.isArray(o.select)) { var ids = o.select.filter(function (id) { return !!objOf(id); }); if (ids.length) { E.sel = ids; refresh(); focusSel(); } return; }
      if (o.select !== "title") return;
      var q = (cv().objs || []).filter(function (x) { return x.of === "theme" && x.k === "title"; })[0]; if (!q) return;
      if (o.type && canType(q)) typeStart(q.id, "all"); else { E.sel = [q.id]; refresh(); }
    }
    function wordsWas() { return SL.get(E.sid) || {}; }      // the slide's words as they are kept
    // what is kept of a slide: its words, the theme it wears, its own things, what it changes of its theme's parts (a part that differs
    // from the theme's own, whole; a part taken off), its own ground. The transition it comes in with is the show's, for this slide
    function partClean(q) { var x = copy(q); delete x.of; delete x.t; delete x.mine; return C.obj(x, "main", "", true); }      // as a part this slide has (`own`): a logo box keeps the slide's own file for it (step N13)
    function partChanged(q) { var b = themePart(q.id); return !!b && JSON.stringify(partClean(q)) !== JSON.stringify(partClean(b)); }
    function slideOut() {
      var c = cv(), own = {}, mine = [], t = null, l = null;
      (c.gone || []).forEach(function (id) { if (themePart(id)) own[id] = { hide: 1 }; });
      (c.objs || []).forEach(function (q) {
        if (q.of !== "theme") { mine.push(q); return; }
        if (q.k === "title") t = q.t || ""; if (q.k === "subtitle") l = q.t || "";
        if (partChanged(q)) { var x = partClean(q); if (x) { delete x.id; own[q.id] = x; } }
      });
      // its looks (step L3): kept as the first look's arrangement and what each other look changes, whatever look is in hand (`norm`)
      var LN = c.looks && P.looks ? P.looks.norm(mine, c.looks) : null; if (LN) mine = LN.objs;
      var s = wordsWas(), had = c.had || {}, out = { title: t != null ? t : had.title != null ? had.title : s.title, lead: l != null ? l : had.subtitle != null ? had.subtitle : s.lead, theme: E.wearTo != null ? E.wearTo : E.doc.wear || "", objs: copy(mine) }; if (LN && LN.looks) out.looks = copy(LN.looks);
      if (c.pf) out.pf = copy(c.pf);                                // its page filters (step OL-3c): the filters it offers and what is chosen to start with
      if (Object.keys(own).length) out.own = own; if (c.ground && c.ground.c) out.bg = c.ground.c; if (c.ground && c.ground.pic) out.pic = c.ground.pic;
      return out;
    }
    function nameSync() { if (E.mode !== "slide") return; var s0 = SL.get(E.sid); E.name = s0 ? s0.name || "" : ""; }
    // the name the screen says: a slide never named is named by its place, "Slide 3" (round step R2, the owner's observation 48: in the
    // language in use, never kept as words)
    function placeName() { var s0 = E.sid ? SL.get(E.sid) : null; return s0 ? T(SL.name({ id: s0.id, name: "" })) : T("Slide 1"); }
    // the kind of document the insert bar stands on, and its chips by the rule of values (plan step U2)
    function barKind() { return E.dash ? "dash" : E.dk || E.hero ? "end" : E.mode === "slide" ? "slide" : "theme"; }      // the home's band is a designed page as a cover is: no table, chart or steps (observation 458)
    function barNow() { return P.inserts ? P.inserts.bar(barKind()) : []; }
    function railNow() { return P.inserts && P.inserts.rail ? P.inserts.rail(barKind()) : []; }      // every place of the rail in the one order, each saying whether it is on (plan step OL0; the screen draws only those on, plan step RL1)
    // The core engine's one question (plan step OL0; the owner's observations 249 to 253): whether a capability is allowed where this
    // screen stands: built on this surface (and held by this kind of page's rail) and not switched off in Settings > Admin Control.
    // `id` is a row of the table (templates/register.json, `core`). A capability's own rule asks this, never the surface; tests of the
    // surface still stand in some rules of the screen (`E.dash`, `E.mode`: audit AU2, finding F3), each one to become a row of the table
    // or to be deleted (step AF-A corrected this line, which said none were left)
    function coreOn(id) { return !P.core || P.core.allowed(id, barKind()); }
    // the one engine of bringing a file in (PORTAL.bringin; step OL-4): every place of the editing screen that brings a file in goes
    // through it, on the surface in hand (slides or dashboards: which ways stand there is Admin Control's); no place makes a picker of its
    // own. Each place is one control: one click shows its Upload, Folder and Drive as the one rail right under it, each acting at once
    // (observation 393: no window over the screen; one way allowed: at once); what cannot be done is said on the screen's own line
    function biWhere() { return E.hero ? "" : P.core && P.core.surface ? P.core.surface(barKind()) : ""; }      // the home's band is a place of neither surface: a way that is on for either
    function bringIn(o) { o = o || {}; if (!o.where) o.where = biWhere(); if (!o.said) o.said = function (t) { say(t); }; return P.bringin ? (o.way ? P.bringin.go(o.way, o) : P.bringin.offer(o)) : false; }
    function coreBuilt(id) { return !P.core || P.core.built(id, barKind()); }      // it stands on this surface at all, switched on or not: what is kept and tidied asks this, never the switch
    function coreOffSaid(id) { var r = P.core && P.core.row(id), l = phLang(); return r ? T("{1} is switched off here. Settings > Admin Control turns it on.").replace("{1}", (r.words[l] || r.words.en).name) : ""; }
    // a thing's row of the table, by its kind (a tile of a dashboard: by what it is)
    function coreRow(k) { return { text: "text", shape: "shape", pic: "pic", icon: "icon", table: "table", chart: "chart", blk: "blk", steps: "steps", ctl: "ctl", logo: "logo" }[k] || ""; }
    function coreOf(q) { return q ? coreRow(q.k) : ""; }
    // a thing already made whose capability is switched off here: it stays drawn, chosen, moved, sized, ordered and removed, and its
    // own cards and its typing in place are not offered (one card says so)
    function coreHeld(q) { var id = coreOf(q); return !!id && !!P.core && P.core.built(id, P.core.surface(barKind())) && P.core.can(id, barKind()) && P.core.off(id, barKind()); }
    function chipOf(k) { return barNow().filter(function (c) { return c.k === k; })[0] || null; }
    function docName() { return E.ht ? String(E.ht.name || "") : E.hero ? T("The band") : E.dash ? String(O_DASH.name || "") || T("Dashboard") : E.dk ? T(E.which === "cover" ? "Cover page" : "Closing page") : E.name || (E.mode === "slide" ? placeName() : ""); }
    // the theme the slide wears by its name, as its panel says it
    // (a slide whose theme was removed since wears the default one, as it is drawn everywhere: PORTAL.shell.slides.wear; its panel says so)
    function wearHit() { var k = E.doc.wear, L = E.themes || []; if (k === "none") return null; return (k ? L.filter(function (t) { return t.key === k; })[0] : null) || L.filter(function (t) { return t.def; })[0] || null; }
    function wearGone() { var k = E.doc.wear; return !!k && k !== "none" && !!E.themes && !E.themes.some(function (t) { return t.key === k; }); }
    function wearName() { var k = E.doc.wear, hit = wearHit(); return k === "none" ? "" : hit ? hit.name : k === "std" ? "Standard" : ""; }
    // ---- what is kept: the canvases that differ from the house's, its look; the names, the colours, the files
    function slim() {
      var H = C.house(), out = { v: 2 }, L = copy(E.doc.look) || {};
      ["sizes", "fonts", "tiles"].forEach(function (k) { if (L[k] && !Object.keys(L[k]).length) delete L[k]; });
      if (Object.keys(L).length) out.look = L;
      ["cover", "main", "closing"].forEach(function (w) { var pc = pageClean(w); if (pc && JSON.stringify(pc) !== JSON.stringify(H[w])) out[w] = pc; });
      return C.clean(out, "theme");
    }
    // one page as it is kept: cleaned by the canvas's rule. A file's slide made editable says whether it was changed since (step S8): a
    // presentation draws it then from its objects and the presentation file patches the file's own slide; left as its file has it, it
    // stands as before
    function pageClean(w) {
      var one = {}; one[w] = E.doc[w]; var c = C.clean(Object.assign({ v: 2 }, one), "theme"); if (!c || !c[w]) return null;
      if (isEnd(w)) { var ff = c[w].made === "upload" && c[w].alt && fileOf(w) ? ffOf(w) : null; if (ff && JSON.stringify(c[w].objs) !== JSON.stringify(ff.objs)) c[w].changed = 1; else delete c[w].changed; }
      return c[w];
    }
    function valuesOut() { var v = copy(E.values); v.canvas = slim(); return v; }
    function look() { return C.look(E.doc); }
    function eff() {                                                  // the colours this theme's slides wear: the brand's shades by contrast, those set by hand kept
      if (E.mode === "slide") return copy(E.W.colours || C.worn());
      var c = E.values.colours;
      return c && /^#[0-9A-Fa-f]{6}$/.test(c.brand || "") && P.brand && P.brand.colours ? P.brand.colours(c) : copy((E.built || {}).colours || C.worn());
    }
    function pal() { return C.palette(eff()); }
    // a colour row's default (step N4, observation 82): the brand colour of the theme this page or slide wears, "Theme colour"
    // (the home's band wears no design theme: its default is the app's own colour, "App colour", observation 458)
    function colourDef() { return P.colour && P.colour.def ? (E.hero ? P.colour.def() : P.colour.def({ palette: eff() })) : null; }
    // a slide's ground: its own colour, else the ground of the main page of the theme it wears; its own picture, else (while it has no
    // colour of its own) its theme's: as the slide is drawn where it is read (PORTAL.canvas.resolve)
    function groundNow() {
      if (E.hero) return { c: heroDark() ? "dark" : "white" };      // the band's own ground is drawn by `heroBg`; here only whether its words read white or dark on it
      var g = cv().ground; if (E.mode !== "slide") return g || {};
      var th = C.canvas(E.W.doc, "main").ground || { c: "white" }; if (!g || (!g.c && !g.pic)) return th;
      var out = g.c ? { c: g.c } : copy(th); if (g.pic) out.pic = g.pic;
      return out;
    }
    function darkGround() { return C.lum(C.hex(C.ink(groundNow().c, pal()) || "#FFFFFF") || "#FFFFFF") < 0.2; }      // the page's ground is dark: words and tiles turn light on it
    function gridKey() { return E.dk ? "slide" : E.mode; }           // a presentation's own cover or closing stands in a slide's frame: the slides' choice of the grid
    function gridOn() { return !!E.pref.grid[gridKey()]; }
    // the theme's files as its pages draw them: its logos (its list, else the one logo kept before there was a list), its pictures, and
    // a logo box with no file of its own is an empty place (round step R1: no company's logo stands in by itself)
    function logosOf(r) { r = r || {}; return (Array.isArray(r.logos) ? r.logos : r.logo ? [r.logo] : []).slice(0, TH.LOGOS || 8).map(function (x) { return x && typeof x.src === "string" ? { name: String(x.name || "Logo"), src: x.src } : { name: "", src: "" }; }); }
    function files() {
      if (E.mode === "slide") return Object.assign({ logos: [], spics: [], psize: [] }, (E.hero && heroWear() ? heroWear().files : E.W.files) || {});      // the band's given files by what it wears: Basics' logo while it follows (step DT2)
      var r = E.rec || {}, sp = Array.isArray(r.spics) ? r.spics : [], gp = r.gpic && /^data:image\//.test(r.gpic.src || "") ? r.gpic : null;
      return { logos: logosOf(r).map(function (x) { return x.src; }), spics: sp.map(function (x) { return x && x.src || ""; }), psize: sp.map(function (x) { return x ? { w: +x.w || 800, h: +x.h || 600 } : null; }),
        gpic: gp ? gp.src : "", gsize: gp ? { w: +gp.w || 1600, h: +gp.h || 900 } : null };
    }
    function titleOf() { if (E.dk) { var c0 = ctxNow(); return c0 ? c0.title : E.dk.title; } return String(E.values.product || E.values.name || "").trim(); }      // a presentation's own cover says the presentation's name until a title is typed on it
    function mainLogo() { var r = E.rec || {}; return r.logo && typeof r.logo.src === "string" ? r.logo.src : ""; }
    function cv() { return E.doc[E.which]; }
    function objOf(id) { var L = cv().objs || []; for (var i = 0; i < L.length; i++) if (L[i].id === id) return L[i]; return null; }
    function chosen() { return E.gIn ? [E.gIn] : E.sel.map(objOf).filter(Boolean); }      // `E.gIn`: what stands in hand for the moment of a row's own rule (a ground asked by the fill rows: the card Background, `bgIn`)
    // ---- a cover and a closing page (step S7): designed here (the canvas), or a presentation file of the theme's own: its first slide kept
    // whole in the theme's record (`cover`, `closing`: { name, data, raw }, read by templates/brand.js `one`), with its animations and the
    // transition it comes in with, one locked layer on the canvas until step S8 makes it editable. Which one is in force is the canvas's
    // `made`; its file's facts are `from` (docs/canvas-contract.md)
    function isEnd(w) { w = w || E.which; return w === "cover" || w === "closing"; }
    function fileOf(w) { var f = (E.rec || {})[w]; return f && f.data && f.data.slide && f.data.parts ? f : null; }
    function upNow(w) { w = w || E.which; var c = E.doc && E.doc[w]; return isEnd(w) && c && c.made === "upload" ? fileOf(w) : null; }
    // step S8: a file's slide in force is made editable (its shapes, words and pictures are objects of the page, drawn from the file by
    // their ids: PORTAL.canvas.fromFile), the page designed here kept aside (`alt`) so the switch goes back to it as it was. A slide of
    // more than 600 things of its own stands whole and locked (`lockNow`; round step R6: a group of the file comes in opened, each member a thing)
    function ffOf(w) {                                                // what the canvas started from: the file's objects (by its first slide's shapes), kept per file
      var f = fileOf(w); if (!f || !f.data.screen) return null; var S = C.size(look()), key = w + "|" + f.name + "|" + (f.raw ? f.raw.length : 0) + "|" + (f.data.screen.items || []).length + "|" + S.w + "x" + S.h;
      E.ff = E.ff || {}; if (!E.ff[w] || E.ff[w].key !== key) E.ff[w] = { key: key, v: C.fromFile(f.data, w, S) };      // scaled to fit the theme's slide, centred (round step R5)
      return E.ff[w].v;
    }
    function editable(w) { var ff = ffOf(w); return !!ff && !ff.more; }
    function lockNow(w) { w = w || E.which; return !!upNow(w) && !E.doc[w].alt; }
    function fromFile(w) { return !!upNow(w) && !!E.doc[w || E.which].alt; }
    function scratchOf(c) { return c.made === "upload" && c.alt ? c.alt : { objs: c.objs || [], ground: c.ground, move: c.move }; }      // the page as designed here
    function asFile(c, w) { var ff = ffOf(w), sc = scratchOf(c); if (ff && !ff.more) { c.alt = copy(sc); c.objs = copy(ff.objs); delete c.ground; delete c.move; } else { c.objs = sc.objs; if (sc.ground) c.ground = sc.ground; else delete c.ground; if (sc.move) c.move = sc.move; else delete c.move; delete c.alt; } delete c.changed; }
    // the animations of the file's slide by what stands on the page now (an effect whose shape is gone is left out: PORTAL.canvas.animFor)
    function animNow(w) { w = w || E.which; var f = upNow(w), ff = ffOf(w); if (!f) return null; var A = (f.data.screen || {}).anim; return !A ? null : lockNow(w) ? A : C.animFor(A, E.doc[w].objs || [], ff ? ff.pmap : null, ff ? ff.groups : null); }
    // a file's things kept before round step R5 stood at the file's own size: scaled to fit the theme's slide, centred (PORTAL.canvas.fitted)
    function fitKept() { ["cover", "closing"].forEach(function (w) { var f = fileOf(w), d = E.doc[w]; if (f && f.data.screen && d && d.from) E.doc[w] = C.fitted(d, f.data.screen, C.size(look())); }); }
    function facts(f) {
      var sc = f.data.screen || {}, o = { name: String(f.name || "").slice(0, 120), at: new Date().toISOString() };
      if (f.raw && f.raw.length) o.size = f.raw.length; if (sc.anim && sc.anim.steps) o.anim = sc.anim.steps.length; if (sc.trans && /^[a-z][A-Za-z0-9]{0,23}$/.test(sc.trans.m || "")) o.trans = sc.trans.m;
      var S0 = C.size(look()); o.fit = [Math.round(S0.w * 100) / 100, Math.round(S0.h * 100) / 100];      // the slide its things stand fitted to (round step R5)
      if (sc.v >= 5) o.own = 3; else if (sc.v >= 4) o.own = 2; else if (sc.v >= 3) o.own = 1;          // its things are made as the page's own kinds (round step R6b; 2: as R6c makes them; 3: as R6d does)
      return o;
    }

    // ---- the line of Undo (the one rule PORTAL.history, plan step OL3: one Undo for every document; `E.line`): one step a gesture, a key, a burst of the panel's changes (900 ms), an action; fifty steps. A step holds the
    // theme's files (its record) as they were, without the record's own stamp (`when`, written when the files are kept): a stamp is no file
    function recOf(r) { var o = {}; Object.keys(r || {}).forEach(function (k) { if (k !== "when") o[k] = r[k]; }); return o; }
    function sameRec(a, b) { return Object.keys(a).concat(Object.keys(b)).every(function (k) { return k === "when" || a[k] === b[k]; }); }
    // A state is a PICTURE of the document (plan step OL-2p; PORTAL.history.picture): each thing of each canvas as its own text under
    // "<canvas>/<id>", and the rest (the order of the things as their ids, the look, the ground, the theme worn, the looks…) as one text.
    // A picture shares with the one made before it the text of every thing that did not change, so a step of the line keeps only the
    // things that changed and the order, never the whole slide fifty times. A document whose things cannot be told apart by an id
    // (none should be) is kept whole, as one text ("!" first)
    function docPic() { return (E.lastPic = picOf(E.doc, E.lastPic)); }
    function picOf(doc, before) {
      var parts = {}, lite = {}, ok = true;
      Object.keys(doc).forEach(function (w) {
        var c = doc[w];
        if (!c || typeof c !== "object" || !Array.isArray(c.objs)) { lite[w] = c; return; }
        lite[w] = Object.assign({}, c, { objs: c.objs.map(function (q) { var id = q && q.id, k = w + "/" + id; if (!id || typeof id !== "string" || k in parts) ok = false; else parts[k] = JSON.stringify(q); return id; }) });
      });
      return ok ? P.history.picture(parts, JSON.stringify(lite), before) : P.history.picture({}, "!" + JSON.stringify(doc), before);
    }
    // ---- ANOTHER TAB'S WORK ON THIS SLIDE TAKEN IN (step HF6, point F418, decisions 6068 and 6069). The same slide open in two tabs: each screen holds the
    // slide and keeps it whole, so the tab that changed something last wrote its slide over what the other had drawn. THE ONE RULE, for every branch below:
    //   1. what stands here and is not kept yet is never let go: nothing opens the screen afresh, or takes a page in its place, before it is joined and kept;
    //   2. what is joined is three pictures of the document by PORTAL.join: the slide as this screen last kept or read it, this one, the other tab's;
    //   3. what one tab alone changed stands; of a value both changed the later: what is not kept here yet, else the other tab's;
    //   4. the other tab's work is laid under every step of this slide's line, so a step taken back here never takes it away; what gave way here is a step too;
    //   5. where a value gave way, a line says so, with the way back.
    // The screen is told by the store as another tab's keep arrives, and asks once more before every keep. Another theme given there: the slide is kept as
    // wearing it from then on, whatever is typed goes on, and the screen puts it on (`dress`) once no words, crop or gesture is in hand
    function moveKept() { var tr = !E.dk && P.shell.present && P.shell.present.look && P.shell.present.look.trans ? P.shell.present.look.trans(E.key) : null; if (!tr || !tr.own) return null; var m = { m: tr.m === "" ? "glide" : tr.m }; if (tr.d) m.d = tr.d; if (tr.s) m.s = tr.s; return m; }
    function keptDoc(c, s, mv, W, key) { var sl = slideCanvas(W || E.W, c, s); if (mv) sl.move = copy(mv); return { v: 2, wear: W ? key : E.wearKey, look: W ? copy(W.doc.look || {}) : E.doc.look, slide: sl }; }
    function baseTake() { if (!E.lineKey || E.dk) return; var s = SL.get(E.sid) || {}; E.baseCv = SL.canvas(E.sid); E.baseLine = { title: s.title, lead: s.lead, theme: s.theme || "" }; E.baseMove = moveKept(); }
    function endPage(p9) { var d = Object.assign({}, E.doc); d[E.which] = p9; return d; }
    // the other tab's work, from `base` to `theirs`, laid on what stands here and under every step -> { got, lost: the things of this visit that gave way }
    function tabLay(base, theirs) {
      var J = P.join, mine = docPic(), got = J.pictures(base, mine, theirs), under = function (st) { if (st && st.pic) st.pic = J.pictures(base, st.pic, theirs).pic; }, all = E.line.all();
      // a thing the other tab changed that this tab had made or changed in this visit too (a step of its line holds another form of it): the later is kept,
      // and this tab's own form is a step of its line, so Undo here brings it back (decision 6068)
      var lost = P.history.changed(base, theirs).keys.filter(function (k) { return k in theirs.p && k in mine.p && got.pic.p[k] === theirs.p[k] && mine.p[k] !== theirs.p[k] && all.undos.some(function (st) { return !!st && !!st.pic && st.pic.p[k] !== base.p[k]; }); });
      all.undos.forEach(under); all.redos.forEach(under); if (E.typing) under(E.typing.before);
      if (lost.length) { var own = snap(), op = {}; Object.keys(got.pic.p).forEach(function (k) { op[k] = got.pic.p[k]; }); lost.forEach(function (k) { op[k] = mine.p[k]; }); own.pic = { p: op, r: got.pic.r }; pushUndo(own); }
      docPut(got.pic); if (tabAside(base, mine, theirs)) got.pic = docPic(); nameSync(); E.sel = E.sel.filter(objOf); return { got: got, lost: lost };
    }
    // a thing made in each tab in the very same place (a picture comes in the middle of its slide) would lie one under the other and look lost: the one whose name reads last stands a little aside, as a pasted
    // one does, moved by the tab that made it alone (step HF13). `mine`: this tab's own things of this visit, a step of its line does not have them
    function tabAside(base, mine, theirs) {
      var any = false, box = function (t) { var q = JSON.parse(t); return q.at ? "" : [q.k, q.x, q.y, q.w, q.h].join(); };
      Object.keys(mine.p).forEach(function (k) { if (!E.line.all().undos.some(function (st) { return !!st && !!st.pic && !(k in st.pic.p); })) return; var w = k.slice(0, k.indexOf("/")), at = box(mine.p[k]); if (!at) return;
        Object.keys(theirs.p).forEach(function (n) { if (n in base.p || n in mine.p || n.indexOf(w + "/") || k < n || box(theirs.p[n]) !== at) return; var id = k.slice(w.length + 1), q = ((E.doc[w] || {}).objs || []).filter(function (x) { return x.id === id; })[0]; if (q) { q.x = r2(q.x + 0.25); q.y = r2(q.y + 0.25); any = true; } }); });
      return any;
    }
    // THE SAME DESIGN THEME OPEN IN TWO TABS (step HF13): its values and its canvases as the other tab kept them, joined with what stands here by the one rule above
    function thDoc(v) { var H = C.house(), c = (v && v.canvas) || {}; return { v: 2, look: copy(c.look || {}), cover: copy(c.cover || H.cover), main: copy(c.main || H.main), closing: copy(c.closing || H.closing) }; }
    function tabTheme() {
      var now = E.thWas && TH.now ? TH.now(E.id) : null, text = now ? JSON.stringify(now) : ""; if (!now || text === E.thWas) return false;
      var was = JSON.parse(E.thWas), J = P.join, base = picOf(thDoc(was), null), theirs = picOf(thDoc(now), base), all = E.line.all(), col = JSON.stringify(E.values.colours), nm = E.name, th9;
      placed9(thDoc(was), thDoc(now), true); E.thWas = text; valKeys().forEach(function (k) { if (k === "name") return; var v = J.three(was[k], E.values[k], now[k]); if (v === undefined) delete E.values[k]; else E.values[k] = copy(v); });
      all.undos.concat(all.redos).forEach(function (s) { if (!s || typeof s.values !== "string") return; var v = JSON.parse(s.values); valKeys().forEach(function (k) { var x = J.three(was[k], v[k], now[k]); if (x === undefined) delete v[k]; else v[k] = x; }); s.values = JSON.stringify(v); });
      var L = samePic(base, theirs) ? null : tabLay(base, theirs); if (JSON.stringify(E.values.colours) !== col) E.after.colours = true; E.panelKind = ""; layout(false); refresh();
      if (JSON.stringify(valuesOut()) !== text) keep();
      if (L && L.lost.length) say("Changed in another tab: the later change is kept. Undo brings yours back.", { act: "undo", ms: 8000 }); else if (L && L.got.both) say("Changed in another tab too: what you changed here is kept."); return true;
    }
    // THE FILES OF A COVER, A CLOSING OR A THEME THAT TWO TABS GAVE IT (step HF13, point F650). A page names a picture and a logo by the number of its place among the files (`p`, `lg`), and each tab gave its new one
    // the same number. `T`: the files as they stand in the browser, from the ones this screen last read or kept (`E.recBase`). PORTAL.join.files says what stands; a file of this tab whose place the other
    // took stands in the next free one, and what this tab made with it names it there: here and in every step of the line, under which the other tab's files are laid
    function names9(c, k, i, to, who, pre) {                         // the things of a page that name a place (`to` null), or renamed: those of `who`
      var out = []; if (!c || typeof c !== "object") return out; pre = pre || "";
      function one(id, on, set) { if (on !== i) return; if (to == null) out.push(id); else if (who.indexOf(id) >= 0) set(); }
      (c.objs || []).forEach(function (q) {
        if (k === "logos") { one(pre + q.id, q.lg, function () { q.lg = to; }); return; }
        if (q.k === "pic" || q.k === "art") one(pre + q.id, q.p, function () { q.p = to; }); if (q.f && q.f.fpic) one(pre + q.id + "|f", q.f.fpic.p, function () { q.f.fpic.p = to; });
      });
      if (k === "spics" && c.ground && c.ground.pic) one(pre + "|g", c.ground.pic.p, function () { c.ground.pic.p = to; });
      return c.alt ? out.concat(names9(c.alt, k, i, to, who, pre + "alt/")) : out;
    }
    // which things got their place from the other tab (`E.far9`), and which from this one: a thing whose number differs between two states of the document
    function placed9(a, b, theirs) {
      (E.dk ? [E.which] : ["cover", "main", "closing"]).forEach(function (w) { ["spics", "logos"].forEach(function (k) {
        for (var i = 0; i < 8; i++) { var had = names9(a[w], k, i); names9(b[w], k, i).forEach(function (x) { if (had.indexOf(x) >= 0) return; E.far9 = E.far9 || {}; if (theirs) E.far9[w + "/" + k + "/" + x] = 1; else delete E.far9[w + "/" + k + "/" + x]; }); }
      }); });
    }
    function sameFiles(a, b) { return P.join.sameFiles(a, b); }
    function filesLay(T) {
      var J = P.join, B = E.recBase || {}, M = E.rec || {}, got = J.files(B, M, T), pages = E.dk ? [E.which] : ["cover", "main", "closing"], who = {}, far = E.far9 || {}, at = function (r, k, i) { return Array.isArray(r[k]) ? r[k][i] : null; };
      function each(fn) { [got.moved, got.full].forEach(function (m, full) { Object.keys(m).forEach(function (k) { (full ? m[k] : Object.keys(m[k]).map(Number)).forEach(function (i) { fn(k, i, full ? -1 : m[k][i]); }); }); }); }
      each(function (k, i) { pages.forEach(function (w) { who[k + i + w] = names9(E.doc[w], k, i).filter(function (x) { return !far[w + "/" + k + "/" + x]; }); }); });
      function lay(rec, doc) {
        var r = Object.assign({}, rec), mine = []; each(function (k, i, to) { if (to >= 0 && J.sameFile(at(rec, k, i), at(M, k, i))) mine.push([k, i, to]); });
        mine.forEach(function (x) { r[x[0]] = r[x[0]].slice(); r[x[0]][x[1]] = at(B, x[0], x[1]) || null; }); mine.forEach(function (x) { r[x[0]][x[2]] = at(rec, x[0], x[1]); });
        if (doc) mine.forEach(function (x) { pages.forEach(function (w) { names9(doc[w], x[0], x[1], -2 - x[2], who[x[0] + x[1] + w]); }); });      // (by way of a number no place has, so that one renamed is not renamed again)
        if (doc) mine.forEach(function (x) { pages.forEach(function (w) { names9(doc[w], x[0], -2 - x[2], x[2], who[x[0] + x[1] + w]); }); });
        return J.files(B, r, T).rec;
      }
      var all = E.line.all(), any = Object.keys(got.moved).length > 0; all.undos.concat(all.redos).forEach(function (s) { if (!s || !s.rec) return; var d = any ? docOf(s.pic) : null; s.rec = lay(s.rec, d); if (d) s.pic = picOf(d, s.pic); });
      E.rec = lay(M, E.doc); if (E.typing && E.typing.before && E.typing.before.rec) E.typing.before.rec = recOf(E.rec);
      each(function (k, i, to) { if (to >= 0) return; pages.forEach(function (w) { var l = who[k + i + w]; E.doc[w].objs = E.doc[w].objs.filter(function (q) { return l.indexOf(q.id) < 0 || E.typing; }); }); });      // no place left: this tab's own goes, and that is said
      if (Object.keys(got.full).length) say("A theme holds up to 8 pictures: take a picture off a page first."); E.sel = E.sel.filter(objOf); E.recBase = T; return any || Object.keys(got.full).length > 0;
    }
    function docOf(pic) { if (pic.r.charAt(0) === "!") return JSON.parse(pic.r.slice(1)); var d = JSON.parse(pic.r); Object.keys(d).forEach(function (w) { var c = d[w]; if (c && typeof c === "object" && Array.isArray(c.objs)) c.objs = c.objs.map(function (id) { return JSON.parse(pic.p[w + "/" + id]); }); }); return d; }
    // the files another tab kept, read as they stand; and this tab's own as they were kept: joined there with what stood in that moment
    function filesFar(T) { if (E.shut || !T || sameFiles(T, E.recBase)) return; filesLay(T); if (!sameFiles(E.rec, T)) E.filesDirty = true; refresh(); if (E.filesDirty) keep(); }
    function filesKept(got) {
      if (!got) return;
      if (E.shut) {                                                   // Done was pressed a moment before: what gave way there is named where it stands now, on the page as it is kept
        if (!E.dk || sameFiles(got.theirs, E.recBase) || !filesLay(got.theirs)) return; var raw = DKE.at(E.key) ? DKE.raw(E.dk.id, E.which) : null, pg = raw && pageClean(E.which);
        if (pg) try { DKE.keep(E.dk.id, E.which, P.join.three(JSON.parse(E.dkWas)[0], pg, raw[0]), got.fl ? 1 : 0); } catch (e) {} return;
      }
      var far = !sameFiles(got.theirs, E.recBase), named = far && filesLay(got.theirs); E.recBase = got.rec; if (E.dk) E.dk.fl = !!got.fl;
      if (!sameFiles(E.rec, got.rec)) E.filesDirty = true; if (far) refresh(); if (named || E.filesDirty) return save();
    }
    function tabIn() {
      if (!E.shut && E.mode === "theme" && !E.dk && P.join && E.doc) return tabTheme();
      if (E.shut || !E.lineKey || !P.join || !E.doc) return false; var base, theirs;
      if (E.dk) {                                                     // a presentation's own cover or closing: the page as the presentation holds it, against the one this screen kept or read last (`E.dkWas`)
        var at = E.dkWas ? DKE.at(E.key) : null, raw = at && !at.off ? DKE.raw(E.dk.id, E.which) : null, was = raw ? JSON.parse(E.dkWas) : null;
        if (!raw || JSON.stringify(raw) === E.dkWas) return false;
        base = picOf(endPage(was[0]), null); theirs = picOf(endPage(raw[0]), base); placed9(endPage(was[0]), endPage(raw[0]), true); E.dkWas = JSON.stringify(raw);
        E.dk.fl = !!P.join.three(was[2], E.dk.fl ? 1 : 0, raw[2]); if (raw[1] !== was[1] || (was[2] && !raw[2])) E.wearTo = raw[1]; else if (raw[2]) endFiles(400);
      } else {
        if (!E.baseCv) return false;
        var s = SL.get(E.sid), c = s ? SL.canvas(E.sid) : null, B = E.baseLine, mv0 = E.baseMove, mv1 = s ? moveKept() : null; if (!s) return false;      // removed in the other tab: the list says what becomes of it
        if (c === E.baseCv && s.title === B.title && s.lead === B.lead && (s.theme || "") === B.theme && JSON.stringify(mv0) === JSON.stringify(mv1)) return false;
        if ((s.theme || "") !== B.theme) E.wearTo = (s.theme || "") === E.wearKey ? null : s.theme || "";
        base = picOf(keptDoc(E.baseCv, B, mv0), null); theirs = picOf(keptDoc(c, s, mv1), base); baseTake(); E.keptSig = keptSig();
      }
      if (!samePic(base, theirs)) {
        var L = tabLay(base, theirs); refresh({ part: true }); E.miniDue = true;
        if (!samePic(L.got.pic, theirs)) keep(); else if (!E.t) miniLate();      // what this tab had made and not kept yet is kept with it
        if (L.lost.length) say("Changed in another tab: the later change is kept. Undo brings yours back.", { act: "undo", ms: 8000 }); else if (L.got.both) say("Changed in another tab too: what you changed here is kept.");
      } else if (E.wearTo == null) return false;
      if (E.wearTo != null) dress(); return true;
    }
    // the theme another tab gave this slide (or the theme's page it gave this cover) put on where the screen stands: its parts, its look, its files; the line of steps stays, each step wearing it
    function dress() {
      var k = E.wearTo; if (E.shut || k == null || E.typing || E.crop || (E.inHand && E.inHand()) || (P.inplace && P.inplace.wait(E.pane, dress))) return;
      (E.dk ? DKE.load(E.dk.id, E.which) : SL.wearOf(k)).then(function (w) {
        if (E.shut || E.wearTo !== k || E.typing || E.crop || (E.inHand && E.inHand())) return; if (E.t) save(); if (E.shut || E.wearTo !== k) return; var base, theirs, page;
        if (E.dk) {
          page = JSON.parse(E.dkWas)[0]; base = picOf(endPage(page), null); theirs = endPage(page); theirs.look = copy(w.look || {}); theirs.main = copy(w.main); theirs = picOf(theirs, null);
          E.rec = E.recBase = w.rec || {}; E.built = { colours: w.colours }; E.dk.th = w.th; E.dk.fl = !!w.fl;
        } else {
          var s = SL.get(E.sid), c = SL.canvas(E.sid), mv = moveKept(); if (!s) return; base = picOf(keptDoc(c, s, mv), null); wearSet(w, k); theirs = picOf(keptDoc(c, s, mv, E.W, E.wearKey), null);
        }
        E.wearTo = null; var L = tabLay(base, theirs); E.panelKind = ""; layout(false); refresh(); if (!E.dk) { E.keptSig = keptSig(); baseTake(); } if (!samePic(L.got.pic, theirs)) keep();
      }, function () { E.wearTo = null; });
    }
    // before the screen opens afresh on a page that a step of this tab's own changed under it: what waits here is joined with that page and kept (rule 1)
    function keepFirst() { if (E.typing) typeEnd(); if (E.crop) cropEnd(); if (E.t) { tabIn(); if (!E.shut && E.t) save(); } }
    // the files of a cover or a closing (a picture, a logo of its own) that another tab gave it, read once that tab has written them; what this tab has not kept yet stands
    function endFiles(ms) { clearTimeout(E.dkT); E.dkT = setTimeout(function () { if (E.shut || !E.dk) return; DKE.reread(E.dk.id, E.which).then(filesFar); }, ms); }
    // a picture put back: only the things whose text differs are made again from it (the others stay the very things they are); the rest
    // (the order, the ground…) only where it differs
    function docPut(pic) {
      var now = docPic(), ch = P.history.changed(now, pic);
      if (pic.r.charAt(0) === "!") { E.doc = JSON.parse(pic.r.slice(1)); return; }
      if (!ch.rest) { ch.keys.forEach(function (k) { var i = k.indexOf("/"), objs = E.doc[k.slice(0, i)].objs, id = k.slice(i + 1); for (var j = 0; j < objs.length; j++) if (objs[j].id === id) { objs[j] = JSON.parse(pic.p[k]); break; } }); return; }
      var d = JSON.parse(pic.r), cur = {};
      if (now.r.charAt(0) !== "!") Object.keys(E.doc).forEach(function (w) { var c = E.doc[w]; if (c && typeof c === "object" && Array.isArray(c.objs)) c.objs.forEach(function (q) { cur[w + "/" + q.id] = q; }); });
      Object.keys(d).forEach(function (w) { var c = d[w]; if (c && typeof c === "object" && Array.isArray(c.objs)) c.objs = c.objs.map(function (id) { var k = w + "/" + id; return cur[k] && now.p[k] === pic.p[k] ? cur[k] : JSON.parse(pic.p[k]); }); });
      E.doc = d;
    }
    // the theme's values a step holds: its names, its colours and whatever its sections keep, the sections' keys read from the core
    // engine's table (step DT5: a value `snap` did not name was taken for no change, never kept and no step of Undo; so no list here)
    function valKeys() { return ["name", "short", "product", "productShort", "colours"].concat(P.core.sectKeys()); }
    function snap() { var v = {}; valKeys().forEach(function (k) { v[k] = E.values[k]; }); return { pic: docPic(), name: E.name, values: JSON.stringify(v), rec: recOf(E.rec) }; }
    function samePic(a, b) { var ch = P.history.changed(a, b); return !ch.rest && !ch.keys.length; }
    function sameAs(a, b) { return samePic(a.pic, b.pic) && a.name === b.name && a.values === b.values && sameRec(a.rec, b.rec); }
    function pushUndo(s, burst) { if (E.dt) return;      // a tile's thing in hand on a dashboard: its changes are steps of the dashboard's one line (`dtKeep`, plan step OL3)
      if (!E.line.push(s, burst ? { burst: burst } : null)) return; if ((E.mode === "slide" || E.dk) && SL.hist && SL.hist.cut) SL.hist.cut(); }
    // a step taken back or given again: the canvases, the names, the colours and the files as they were then. Files that differ are
    // written to the theme's record at the next keep, as an upload or a removal is; the page is opened afresh on Done only for what
    // the step really changed (names, colours, files)
    function restore(s) {
      docPut(s.pic);
      if (E.mode === "slide") {
        nameSync(); E.sel = E.sel.filter(objOf);
        if (E.trigIn && !(E.sel.length === 1 && E.sel[0] === E.trigIn)) E.trigIn = "";      // what a click acts on stays in hand while its thing is there and chosen (step S14c)
        if (E.trigPend && (!objOf(E.trigPend.id) || onNow(objOf(E.trigPend.id)))) E.trigPend = null;
        if (E.doc.wear !== E.wearKey) { var wk = E.doc.wear; E.wearTo = null; SL.wearOf(wk).then(function (w) { if (E.shut || E.doc.wear !== wk) return; wearSet(w, wk); refresh(); }); }
        if (E.hero) layout(false);                                   // the band's height taken back: the stage at its size again
        refresh({ part: true }); keep(); return;
      }
      if (s.name !== E.name) { E.name = s.name; TH.rename(E.id, E.name); }
      var v = JSON.parse(s.values), J = JSON.stringify;
      if (["name", "short", "product", "productShort"].some(function (k) { return J(v[k]) !== J(E.values[k]); })) E.after.title = true;
      if (J(v.colours) !== J(E.values.colours)) E.after.colours = true;
      if (P.core.sectKeys().some(function (k) { return k !== "basics" && J(v[k]) !== J(E.values[k]); })) E.changed = true;      // a section's own values taken back or given again (step DT3)
      valKeys().forEach(function (k) { if (v[k] === undefined) delete E.values[k]; else E.values[k] = v[k]; });
      if (!sameRec(E.rec, s.rec)) { E.rec = Object.assign({}, s.rec); E.filesDirty = true; E.after.files = true; }
      E.sel = E.sel.filter(objOf);
      refresh(); keep();
    }
    // A figure changed in the window Edit the figures is one step of the screen's Undo (step HF9, point F440; decision 10035): { fg: { from, was, now } } on its line, as a
    // visit of the notes is. The figures are a data source's, not the slide's: taken back or given again, they are read in by the rule that keeps them
    // (`pages.retype`), so every chart drawn from them, here and on other pages, shows them; Redo brings the change again
    function fgStep(s, way) {
      var id = String(s.from || "").replace(/^page-/, ""), pg = P.shell && P.shell.pages; if (!pg || !pg.retype) return;
      pg.retype(id, s[way]).then(function () { if (E.shut) return; E.chMemo = null; drawAll(); if (E.panel) E.panel.paint(); say(way === "was" ? "The figures are as they were before the change." : "The figures are changed again."); },
        function (e) { say((e && e.message) || "The figures could not be read."); });
    }
    function undo() {
      var T1 = E.typing; if (T1) { if (wordsBack("undo")) return; typeEnd(); if (T1.fresh && !objOf(T1.id)) { paintTop(); return; } }      // the last words typed first (step FX27); a new text with none left goes away, and that is all
      if (E.crop) cropEnd();
      // what was done with slides in the strip (deleted, duplicated, pasted, put elsewhere) is a step of the same line, taken back by
      // the shell; with nothing changed on this slide, the last step done with slides on this page of slides is taken back
      var top = E.line.top(), H = E.mode === "slide" || E.dk ? SL.hist : null;
      if (top && top.hist && top.h && H && H.at && H.at() !== top.h) { E.line.drop(); undo(); return; }      // its step was taken back elsewhere since (another slide's screen): passed over (step HF6)
      if (top && top.hist) { E.line.undo(top); E.carry = !!top.keep; if (H) H.undo(); E.carry = false; return; }
      if (top && top.nt) { E.line.undo(top); ntStep(top, "was"); paintTop(); return; }      // a visit of the notes under the slide (step PS1)
      if (top && top.fg) { E.line.undo(top); fgStep(top.fg, "was"); paintTop(); return; }      // figures changed in the window Edit the figures (step HF9, point F440)
      if (!E.line.size()) { if (H && H.can().undo) flush().then(function () { H.undo(); }); return; }
      restore(E.line.undo(snap));
    }
    function redo() {
      if (E.typing) { if (wordsBack("redo") || E.typing.line && E.typing.line.size()) return; typeEnd(); } if (E.crop) cropEnd();
      var top = E.line.next(), H = E.mode === "slide" || E.dk ? SL.hist : null;
      if (top && top.hist && top.h && H && H.nextAt && H.nextAt() !== top.h) { E.line.cut(); redo(); return; }      // the step it stands for is no longer the next one given again (step HF6)
      if (top && top.hist) { E.line.redo(top); E.carry = !!top.keep; if (H) H.redo(); E.carry = false; return; }
      if (top && top.nt) { E.line.redo(top); ntStep(top, "now"); paintTop(); return; }
      if (top && top.fg) { E.line.redo(top); fgStep(top.fg, "now"); paintTop(); return; }
      if (!E.line.can().redo) { if (H && H.can().redo) flush().then(function () { H.redo(); }); return; }
      restore(E.line.redo(snap));
    }
    // a change: its step on the stack (a burst of the panel's changes is one), the screen drawn again, kept 400 ms later
    function edit(fn, o) {
      o = o || {}; if (E.typing) o.held = true;                     // while words are typed, the typing session is the one step
      playEnd();                                                      // a replay of the file's animations gives the slide back to what is changed
      if (E.gIn) fn = bgDone(fn, E.gIn);                              // a ground in hand (the card Background): what its row did is written into the page's ground in the same step
      var before = snap(); fn(); rejoinAll(); onTidy(); sbByTidy(); moTidy(); lkTidy(); tbCalc(); dtPin();             // whatever the change moved, sized, turned or removed: the lines joined to it go along (step S6c); what a click acts on keeps only what stands (step S14c)
      var after = snap(); if (sameAs(before, after)) { if (E.typing && !o.quiet) E.typing.wrun = false; return false; }
      if (!o.held) pushUndo(before, o.burst ? "panel" : "");      // a burst of the panel's changes within 900 ms is one step (the line's own rule)
      // the picture just taken is the document as the stage is about to draw it: handed on, never made a second time (plan step PF2)
      E.changed = true; E.picNow = after.pic; try { refresh({ quiet: o.quiet, part: true }); } finally { E.picNow = null; } if (E.typing) wordsStep(o.burst ? "panel" : "", !!o.quiet); keep(); return true;
    }
    // `part` (plan step OL-2p): the caller says nothing but the document's values changed since the stage was drawn, so only the things
    // that differ from what it drew are drawn again where that can be done (`drawPart`), and the strip's small copy with the save
    function refresh(o) {
      o = o || {}; var gi = E.gIn; E.gIn = null;                      // what is drawn and painted is what is really chosen
      try { drawAll(o.part ? { part: true, also: o.also } : null); if (!o.quiet) paintPanel(); paintTop(); } finally { E.gIn = gi; }
    }
    // every table's formulas worked out again after a change, their results kept as their cells' words (step N15c: PORTAL.canvas.tput);
    // never while a cell is typed (its words are then its formula's letters)
    // (step FN2) the same as a table is drawn whole: another data source gave its answer more rows since, or a step of Undo leads back to where it had too few. No step of its own and nothing kept
    // for it: read and presented the table grows by itself too, and the next change keeps it so
    function tbGrown() { if (E.mode !== "slide" || !E.doc || E.typing) return; (cv().objs || []).forEach(function (q) { if (q && q.k === "table" && Array.isArray(q.rows) && C.troom(q) !== q) { C.troom(q, true); C.tput(q); } }); }
    function tbCalc() { if (E.mode !== "slide" || (E.typing && E.typing.kind === "cell")) return; (cv().objs || []).forEach(function (q) { if (q && q.k === "table" && Array.isArray(q.rows)) { C.troom(q, true); C.tput(q); } }); }      // (step FN2) an answer of several cells gets the rows it lacks in the very step that made it longer
    // a cell's words taken as typed: from "=" on they are its formula (worked out by the canvas's rule), else plain words
    function tbFm(c) { var t = String(c.t || "").replace(/\n/g, " ").trim(); delete c.fa; delete c.ol; if (/^=./.test(t)) { c.fm = P.formula.home(t).slice(0, C.LIMITS.fm); if (P.formula.before(c.fm)) c.fa = 1; delete c.runs; delete c.ff; } else { delete c.fm; delete c.ff; } }      // (`fa`: typed now, it works out all its cells; one kept from before answers as it did, step FN2)

    // ---- kept as it is made: 400 ms after a change, the theme's values and its files; the top line says Saved, Saving… or why not
    // (plan step PF3, second part: the save waits for a moment the browser is idle, never more than 200 ms past the 400, so it does not
    // fall in the frame of the next key or move)
    // (step HF6, point F343, decisions 6060 and 6061) Nothing made waits longer than that: a change that follows the one before within the 400 ms starts the
    // wait again, so steady typing was kept only at its first pause; now what is not kept yet is kept in the next idle moment once its first
    // change is `KEEP_LATEST` old (`late`: without the strip's small copy, which goes on waiting for the pause), and at once as the browser
    // hides the page or the page goes away (`PORTAL.unsaved.leaving`, the one hearing of it: `keepGone`), as a sheet's typing is
    function keep() {
      var now = Date.now(); if (!E.t) E.t1 = now; var late = now - E.t1 >= KEEP_LATEST;
      E.state = "saving"; paintTop(); if (late && E.keepDue) return; clearTimeout(E.t); idleOff(); E.keepDue = late;      // a keep that is due is never put off by the next key: it comes within 200 ms (keys faster than that called off every one)
      E.t = setTimeout(function () { if (window.requestIdleCallback) E.ti = requestIdleCallback(function () { E.ti = 0; if (E.t && !E.shut) save(late); }, { timeout: 200 }); else save(late); }, late ? 0 : 400);
    }
    function keepGone() { if (!E.shut && E.t && (E.mode === "slide" || E.dk)) save(); }
    function idleOff() { if (E.ti && window.cancelIdleCallback) cancelIdleCallback(E.ti); E.ti = 0; }
    function save(late) {
      if ((E.mode === "slide" || E.dk) && tabIn() && E.shut) return Promise.resolve();      // what another tab kept of this slide since, first (step HF6, point F418)
      clearTimeout(E.t); E.t = 0; E.keepDue = false; idleOff();
      if (E.mode === "slide") {                                       // a slide: its line and its canvas, at once (this browser's storage)
        try {
          var out = slideOut();
          SL.keep(E.sid, out); E.keptSig = keptSig(); baseTake();
          E.kept = true; E.state = "saved"; E.why = "";
          if (late !== true) miniLate(); else setTimeout(function () { if (!E.t) miniLate(); }, 450);      // the strip's small copy of this slide, once a burst of changes has settled (plan step OL-2p); after a late keep, once nothing more came
          var PS = E.hero ? null : P.shell.present, mv = cv().move;
          if (PS && PS.look && PS.look.setEach) PS.look.setEach(E.key, mv ? { m: mv.m === "glide" ? "" : mv.m, d: mv.d || "", s: mv.s || 0 } : null);
          if (E.lineKey) E.baseMove = moveKept(); if (E.wearTo != null) dress();
        } catch (e) { E.state = "bad"; E.why = e && e.message || "This browser does not let the page keep it here."; flash(colon(T("Not saved"), T(E.why))); }
        paintTop(); return Promise.resolve();
      }
      if (E.dk) {                                                     // a presentation's own cover or closing: the page alone, on the presentation (this browser's storage); never the theme
        try {
          if (E.filesDirty) placed9(endPage(JSON.parse(E.dkWas)[0]), E.doc, false); var own9 = E.filesDirty ? DKE.own(E.dk.id, E.which, E.rec, E.recBase) : null; if (own9) { E.dk.fl = own9.fl; E.filesDirty = false; E.filesP = own9.kept.then(filesKept); }      // its files (step N12): what differs from its theme's, in its own record
          DKE.keep(E.dk.id, E.which, pageClean(E.which), E.dk.fl ? 1 : 0); E.dkWas = JSON.stringify(DKE.raw(E.dk.id, E.which)); E.state = "saved"; E.why = ""; if (E.wearTo != null) dress(); }
        catch (e) { E.state = "bad"; E.why = e && e.message || "This browser does not let the page keep it here."; flash(colon(T("Not saved"), T(E.why))); }
        paintTop(); return own9 ? E.filesP : Promise.resolve();
      }
      tabTheme(); clearTimeout(E.t); E.t = 0; var v = null, fl = !!E.filesDirty; E.filesDirty = false;
      if (E.name && E.name !== E.nameKept) { TH.rename(E.id, E.name); E.nameKept = E.name; }                            // the theme's name in the list of themes, as it stands now
      if (fl) placed9(thDoc(JSON.parse(E.thWas || "null")), E.doc, false);
      return TH.save(E.id, function () { tabTheme(); return (v = valuesOut()); }, E.rec, { files: fl, was: E.recBase }).then(function (got) { E.state = "saved"; E.why = ""; E.values.canvas = v.canvas; E.thWas = JSON.stringify(TH.now(E.id)); paintTop(); return filesKept(got); },
        function (e) { E.state = "bad"; E.why = e && e.message || "This browser does not let the page keep it here."; if (fl) E.filesDirty = true; flash(colon(T("Not saved"), T(E.why))); });
    }
    function flush() { return E.t ? save() : Promise.resolve(); }
    // Preview: a slide, or a presentation's own cover or closing, presents (below); a design theme shows what it designs, with sample
    // content, in a view of its own over this screen (`themeView`, editor/preview.js; observation 474)
    function preview(first) {      // `first`: from the presentation's first slide (F5), not from this one
      if (isTheme()) { themeView(); return; }
      if (E.typing) typeEnd(); if (E.crop) cropEnd(); playEnd(); menuShut();
      // a slide: it presents as it stands, alone, or its presentation's slides from it; never a cover or a closing slide (observation 13b)
      // The screen shuts first (plan step S12b; the owner: "when a presentation mode completes and ends, the screen ends in slide editing
      // mode, which is wrong"): when the presentation ends the slide shows as it reads, and the pencil alone opens the screen again
      if (E.mode === "slide") {
        var PS0 = P.shell.present, D0 = P.shell.decks, key0 = E.key, ids0 = D0 && D0.of ? D0.of(key0) : null;
        if (!PS0 || !PS0.deck) { say("The preview could not start."); return; }
        finish(true, function () {
          SL.read(key0);                                                // the slide as it reads, under the presentation (its name on the bar as it stands now)
          PS0.deck(ids0 && ids0.length > 1 ? ids0 : [key0], first ? undefined : key0);
        });
        return;
      }
      // a presentation's own cover or closing: the presentation plays from it (its cover, its slides, its closing); the screen shuts first
      if (E.dk) {
        var PSd = P.shell.present, Dd = P.shell.decks, kd = E.key, idsd = Dd && Dd.of ? Dd.of(kd) : null;
        if (!PSd || !PSd.deck || !idsd || !idsd.length) { say(idsd && !idsd.length ? "This presentation has no slide yet." : "The preview could not start."); return; }
        finish(true, function () { SL.read(kd); PSd.deck(idsd, first ? undefined : E.which === "cover" ? "@cover" : "@closing"); });
      }
    }
    // leaving: what is pending is kept; the default theme is shared with everyone when the shared store is on; a change of its names,
    // its colours or its files opens the page afresh once, so the whole app wears them ("Applying the colours everywhere…")
    function finish(quiet, then) {
      if (E.shut) return;
      playEnd(); if (E.typing) typeEnd(); if (E.crop) cropEnd(); brushSet(null);
      // a slide is kept in this browser at once: its screen shuts in the same turn, so the address that follows finds no screen open
      if (E.mode === "slide" || E.dk) { if (E.t) save(); shutNow(quiet, then, false); return; }
      settle().then(function (again) { shutNow(quiet, then, again); }).then(null, function () {});
    }
    // a theme's pending changes kept and, the default's, shared -> a promise of whether the page must be opened afresh for them
    function settle() {
      return flush().then(function () {
        // the slides wear the default theme at once (applyTheme, plan step S9); only what the page reads as it opens needs a fresh page:
        // the Title, the brand colour and its shades, a default swapped that needs one, and the main logo (the front page's band)
        var again = E.def && (E.after.title || E.after.colours || E.need || mainLogo() !== E.logo0), send = E.def && E.changed && TH.send && !E.sendFailed;
        return (send ? TH.send().then(null, function (e) { E.sendFailed = true; E.state = "bad"; E.why = (e && e.message ? T(e.message) + " " : "") + T("It is kept in this browser; press Done again to leave."); flash(colon(T("Not saved"), E.why)); throw e; }) : Promise.resolve()).then(function () { return !!again; });
      });
    }
    // the theme's section Hero (step DT2): its band on this same screen in the mode `hero` (observation 458), opened over this one by the
    // shell's one opener. What is pending is kept first, as on leaving; a fresh page the theme's changes wait for is carried along
    // (`need`) and given when the theme is left
    function sectHero() {
      var HR = P.shell && P.shell.hero; if (E.shut || !HR || !HR.open) return;
      playEnd(); if (E.typing) typeEnd(); if (E.crop) cropEnd(); brushSet(null); menuShut();
      settle().then(function (again) {
        var L0 = E.layer, id = E.id, lost = function () { if (L0.parentNode) L0.remove(); if (!ED) { document.documentElement.removeAttribute("data-ed"); TH.edit(id, { sect: "basics", need: again, back: o.back, way: o.way }); } };
        E.held = true; shutNow(true, null, false); L0.inert = true; L0.removeAttribute("id"); L0.classList.add("ed-held");
        HR.open({ id: id, rail: true, need: again, old: L0, back: o.back, way: o.way }).then(function (h) { if (!h) lost(); }, lost);
      }).then(null, function () {});
    }
    // the screen moves on to another slide or page of its strip (plan step S12b): what is pending is kept and the screen shuts, its
    // layer left where it stands, inert, for the next screen to be built over (`o.old` there) -> that layer, or null
    function hold() {
      if (E.shut || (E.mode !== "slide" && !E.dk) || !E.layer) return null;
      playEnd(); if (E.typing) typeEnd(); if (E.crop) cropEnd(); brushSet(null);
      if (E.t) save();
      var L0 = E.layer; E.held = true; shutNow(true, null, false);
      L0.inert = true; L0.removeAttribute("id"); L0.classList.add("ed-held");
      return L0;
    }
    function shutNow(quiet, then, again) {
      unsay(); P.said.away("pane"); E.shut = true; var mine = ED === api; if (mine) ED = null; clearTimeout(E.t); clearTimeout(E.chT);
      document.removeEventListener("keydown", outer, true); document.removeEventListener("paste", outerClip, true); document.removeEventListener("pointerdown", away, true); window.removeEventListener("resize", onResize); document.removeEventListener("selectionchange", onSelChange); document.removeEventListener("focusin", onKeysAt); document.removeEventListener("focusout", onKeysAt); document.removeEventListener("portal:core", onCore); if (E.pfOut) document.removeEventListener("click", E.pfOut, true);
      if (E.ro) E.ro.disconnect(); menuShut(); if (E.tv) E.tv.shut();
      if (E.hero) { heroMidOff(); if (E.hMq && P.tabletNav && P.tabletNav.removeEventListener) P.tabletNav.removeEventListener("change", E.hMq); }      // the band's pop-up on a tablet let go (observation 454)
      if (E.goOff) { E.goOff(); E.goOff = null; }
      if (E.lineKey) lineAside(E.lineKey, E.lineB, E.dk ? lineSigEnd() : E.keptSig || "", SL.hist && SL.hist.steps ? SL.hist.steps() : []);      // this slide's line of steps waits for its next screen (step HF6, point F426)
      if (E.dash) dashDrawn(true);                                    // figures that wait for a hand stand as the screen shuts (step R-Behind)
      if (E.histOn) { E.histOn = false; if (SL.hist && SL.hist.unlisten) SL.hist.unlisten(onHist); }
      if (E.dt) dtEnd();                                             // a table typed in place on a dashboard is kept and let go (plan step U3b)
      if (E.dash) dashGive();                                         // and a dashboard's (plan step U1)
      if (E.grip) E.grip.off();
      if (o.old) { var x0 = o.old; o.old = null; if (x0.parentNode) x0.remove(); }      // shut before it was built over the screen that was open
      // a screen that moves on to another slide of its strip keeps its layer where it stands (`hold`): the next one is built over it
      if (E.layer && !E.held) { E.layer.classList.remove("in"); var L0 = E.layer; setTimeout(function () { L0.remove(); }, quiet ? 0 : 160); }
      if (mine && !E.held) document.documentElement.removeAttribute("data-ed");
      if (again) { TH.fresh(!then ? "" : o.back ? o.way : "themes"); return; }      // the way back is kept over the fresh page (observation 475), but not where another address shut the screen
      if (E.mode === "theme" && E.def && (E.changed || E.after.files) && TH.apply) TH.apply();      // the default theme on the slides, its cover and its closing slide, as a presentation and its files now show them
      if (then) then();
    }

