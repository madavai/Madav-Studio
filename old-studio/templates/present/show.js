  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: armT, arrive, brandGround, built, calm, capBox, clock, closeDrawer, darkFace, DIRS, drawer, drawRows, endExtras, faceOf, filtPaint,
    filtShut, flowKeep, gKeyOf, gLater, groundApply, groundCss, groundOf, GROUNDS, gWas, hex6, INFILE, ink, inkBar, inkMake, laser, leave, leaveEnd,
    leaving, lock, lookOf, lookSet, lum, mixHex, moveLay, moveSet, namedAt, nameOf, nextId, noteKey, noteOf, notesBox, paintExtras, pen, playAt,
    playFrom, playing, playT, plCorner, plSteps, pres, pzCard, pzShut, pzUp, SECS, show, showKeep, shown, slGone, slHost, slLooks, slPaint,
    slPlayStop, start, stepNote, storyOnly, strokes, t0, themeWas, toggleFilt, toggleInk, toggleNotes, TR, TR_MAX, TR_MIN, trDef, trEach, trEnd, TRG,
    trOf, TRS, trSecs, WALL_KEY, WALL_MS
  uses deck.js: auto (set), cols, DE (set), dkOfRow, el, EN, endOf, F, fontSet, here, icon, keepSec, now, pageList, PAGES, panel, R, S, sec (set),
    secList, SH, slides, solo (set), soloL (set), special, SW, tidySec, titleOf, upOf
  uses mode.js: at (set), bar (set), build, ctl (set), dir, go, label (set), on (set), paint, parts, prog (set), pzSay, root, stage, step
  uses pages.js: dashApp, drawSpecial, dressSpecial, fitOf, frame
  uses paging.js: base, PG, pgAt, pgName
  uses corner.js: nav (set), navLook, navOn
  uses pview.js: dark, numGone, openPresenter, pwBlank, pwGone, pwPaint, pwSoon, tHeld (set)
  uses time.js: tmButton, tmEnd
  uses map.js: mpBusy, mpButton, mpEnd, mpStart
  uses see.js: seeButtons, seeEnd
  uses shapes.js: dropBack, kept (set), lastAt (set), mark, optsOpen, ownFull (set), play, playPaint, resize (set), stepsNow, stop, toggleFull,
    transOpen
  set by mode.js: playAt. Why: a move by hand starts the seconds of auto-play anew. To decide: auto-play stands in shapes.js and offers "begin the
    count anew"; show.js only declares the name.
  set by pages.js: shown. Why: as the cover or the closing comes or goes no page shows as a slide, so it is emptied. To decide: show.js only declares
    the name; whoever keeps what shows now keeps this too.
  set by pview.js: playAt. Why: a screen that goes dark or comes back starts the seconds of auto-play anew. To decide with the line of mode.js.
  set by pview.js: pres. Why: the presenter's window: kept as it opens, emptied when it was shut or lost. To decide: it is pview.js's own, and show.js
    only asks whether it stands.
  set by pview.js: t0. Why: Go on after a pause moves the start of the clock by the pause, and the clock put back to zero starts now. To decide: the
    clock, `t0` with `tHeld`, goes to one file.
  set by shapes.js: armT. Why: the short wait before a slide's tiles are put away for its build steps. To decide: nothing but shapes.js uses it, so it
    is declared there.
  set by shapes.js: built. Why: the build steps of the slide that shows, made and let go in shapes.js; pview.js asks whether one is left. To decide:
    it is declared in shapes.js, which offers the answer.
  set by shapes.js: capBox. Why: the caption under the slide, made and taken away in shapes.js; show.js, corner.js and pview.js look where it stands.
    To decide: it is declared in shapes.js, which offers it.
  set by shapes.js: gLater. Why: the wait after which a slide's own ground is laid, once the slide is in. To decide: nothing but shapes.js uses it, so
    it is declared there.
  set by shapes.js: lock. Why: what keeps the screen awake while the slides play by themselves; it empties itself when the browser lets go. To decide:
    nothing but shapes.js uses it, so it is declared there.
  set by shapes.js: playAt. Why: the seconds of auto-play start anew as Play is pressed, a slide comes or their number is changed, and stand still
    while something is open. To decide: auto-play stands in shapes.js, so it is declared there.
  set by shapes.js: playFrom. Why: when Play was pressed: a wall screen loads the page afresh after an hour of it. To decide: nothing but shapes.js
    uses it, so it is declared there.
  set by shapes.js: playing. Why: `play` says whether the slides move on by themselves; show.js asks it for its button. To decide: it is declared in
    shapes.js, which offers the answer.
  set by shapes.js: playT. Why: the beat of auto-play, begun and ended by `play`. To decide: nothing but shapes.js uses it, so it is declared there.
  set by shapes.js: shown. Why: `mark` keeps the page that now shows as a slide, to know which one leaves next, and `stop` empties it. To decide with
    the line of pages.js.
  set by shapes.js: storyOnly. Why: the options of the show pass the slides without a caption, a wall screen that loaded itself afresh takes it up
    again, and the end of the show lets it go. To decide: deck.js asks it for the list of slides, so it goes with the running show.
  set by shapes.js: strokes. Why: back from a page a slide led to, what was drawn on the slides is there again. To decide: show.js offers to take
    drawings back, and to hand them over.
  */
  // While presenting, the three lines in the control bar bring the list of slides in from the left, over the slide: pick
  // one to go straight to it, and the list glides back. Esc, the cross or a click beside it closes it too.
  var drawer = null, scrim = null;
  function closeDrawer() {
    if (!drawer) return;
    var d = drawer, sc = scrim; drawer = scrim = null;
    d.classList.remove("in"); sc.classList.remove("in"); rowsUl = null;
    setTimeout(function () { d.remove(); sc.remove(); }, 420);
  }
  function jump(id) {                                               // to any page of the deck, also when one page was presented alone
    if (!soloL) { solo = null; DE = null; } var i = slides().indexOf(id); closeDrawer(); if (i >= 0) go(i);
  }
  // The list of slides is also where the flow is arranged: the one list of pages to present (`pageList`, deck.js).
  // Every change is kept at once.
  var rowsUl = null;
  function flowList() { return soloL || secList(); }
  function flowKeep() { keepSec(); drawRows(); if (on) paint(); }
  function rowsKeep() { if (!soloL) { flowKeep(); return; } solo = soloL.filter(function (p) { return p.on; }).map(function (p) { return p.id; }); drawRows(); if (on) paint(); }
  function drawRows() { if (rowsUl) rowsUl.paint(); }
  function openDrawer() {
    if (drawer) { closeDrawer(); return; }
    var shut = el("button", { type: "button", class: "ib", title: "Close (Esc)", "aria-label": "Close the list" }, [icon(["M6 6l12 12", "M18 6L6 18"])]);
    var ol = el("ol"), count = el("small"), many = " pages in this presentation";
    rowsUl = pageList(ol, { cls: "pz-drow", rows: flowList, keep: rowsKeep, least: true, cur: now, incl: function (t) { return "Show " + t + " in the flow"; }, named: function () { if (on) paint(); },
      go: function (p) { if (p.on) jump(p.id); else pzSay("Switch the page on to bring it into the flow first."); }, after: function (n, all) { count.textContent = n + " of " + all + many; } });
    var reset = el("button", { type: "button", class: "tb", id: "pz-flow-reset", text: "Reset order" });
    reset.addEventListener("click", function () { if (soloL) soloL.forEach(function (p) { p.on = true; }); else { sec = S.set ? null : tidySec(null, true); secList(); } rowsKeep(); });
    shut.addEventListener("click", closeDrawer);
    scrim = el("div", { class: "pz-scrim" }); scrim.addEventListener("click", closeDrawer);
    drawer = el("aside", { class: "pz-drawer", role: "dialog", "aria-label": "Slides" }, [el("div", { class: "pz-dhead" }, [el("b", { text: "Slides" }), count, PG ? null : rowsUl.pencil(), shut]), ol,
      el("div", { class: "pz-dfoot" }, [reset, el("small", { text: PG ? "For this show only. The dashboard stays as it is." : soloL ? "For this show only. The presentation stays as it is." : "Saved as you change it. It opens the same way next time." })])]);
    document.body.appendChild(scrim); document.body.appendChild(drawer);
    drawRows();
    void drawer.offsetWidth; drawer.classList.add("in"); scrim.classList.add("in");
    var cur = drawer.querySelector(".pz-jump.on"); if (cur) { cur.scrollIntoView({ block: "center" }); cur.focus(); }
  }
  function start(i, only, section) {
    if (on) return; if (S.slides && S.slides.unread && S.slides.unread(only) && [].concat(only || []).some(function (x) { return /^slide-/.test(x); })) {      // never a show of slides not read yet (step HF10), nor of a cover or a theme whose files are still on their way (step HF12): it begins once they are here
      S.slides.wait(only).then(function (ok) { if (ok) start(i, only, section); }); return; }
    dropBack();
    solo = only ? (Array.isArray(only) ? only.filter(function (x) { return R[x]; }) : [only]) : null; if (solo && !solo.length) solo = null; auto = !!section;
    soloL = solo && (solo.length > 1 || dkOfRow(solo[0])) ? solo.map(function (id) { return { id: id, on: true }; }) : null;
    // a presentation of one's own plays its own cover and closing (plan step S12d): the slide asked for by its place among the slides is
    // asked for by its address (the cover stands before the first); "@cover" or "@closing" asks for one of them (hidden: the first slide)
    DE = solo && S.decks && S.decks.ends ? S.decks.ends.play(solo) : null;
    if (typeof i === "number" && DE && solo) i = solo[Math.max(0, Math.min(solo.length - 1, i))];
    if (typeof i === "string") { var i0 = slides().indexOf(i); i = i0 < 0 && i.charAt(0) === "@" ? (i === "@closing" ? slides().length - 1 : 0) : i0; }
    if (!slides().length) { pzSay("Switch on at least one page to present."); return; }
    if (PORTAL.canvas && PORTAL.canvas.mover && PORTAL.canvas.mover.shared) PORTAL.canvas.mover.shared.clear();      // a show begins: a controller that stands on several slides starts where it is kept (plan step CT1)
    on = true; root.classList.add("presenting"); PORTAL.said.hush();      // what the app had said before is nothing for the room (F249)
    var prev = el("button", { type: "button", class: "ib pz-prev", title: "Previous (Left)", "aria-label": "Previous page" }, [icon(["M19 12H5", "M11 6l-6 6 6 6"])]);
    var next = el("button", { type: "button", class: "ib pz-next", title: "Next (Right or Space)", "aria-label": "Next page" }, [icon(["M5 12h14", "M13 6l6 6-6 6"])]);
    var org = el("button", { type: "button", class: "ib", id: "pz-menu", title: "Slides: go to another one", "aria-label": "Slides" }, [icon(["M4 6h16", "M4 12h16", "M4 18h16"])]);
    var out = el("button", { type: "button", class: "ib pz-exit", title: "Leave presentation (Esc)", "aria-label": "Leave presentation" }, [icon(["M6 6l12 12", "M18 6L6 18"])]);
    label = el("span", { class: "pz-label", "aria-live": "polite" });
    prev.addEventListener("click", function () { step(-1); }); next.addEventListener("click", function () { step(1); });
    org.addEventListener("click", openDrawer); out.addEventListener("click", stop);
    // Home leaves the presentation for the front page; a downloaded file has no front page, so no Home
    var homeB = !S.set && R.home ? el("button", { type: "button", class: "ib", id: "pz-home", title: PORTAL.company.productShort + " front page", "aria-label": PORTAL.company.productShort + " front page" }, [icon(["M4 11l8-7 8 7", "M6 10v10h12V10", "M10 20v-6h4v6"])]) : null;
    if (homeB) homeB.addEventListener("click", function () { stop("home"); });
    nav = el("div", { class: "pz-nav" }, homeB ? [org, homeB] : [org]);
    // Edit and the theme switch come down from the top bar (the owner took Download out of the slide's bar), which is hidden while presenting: the same buttons,
    // so they behave the same; they go back when the presentation ends
    kept = Array.prototype.slice.call(S.tools.children);
    var tools = ["portal-edit", "edit-undo", "edit-save", "edit-cancel", "portal-theme"].map(function (id) { return document.getElementById(id); }).filter(Boolean);
    // full screen, like a slide show: on and off with one button (and F); a browser that refuses it says so
    var full = el("button", { type: "button", class: "ib", id: "pz-full", title: "Full screen (F)", "aria-label": "Full screen" }, [icon(["M4 9V4h5", "M20 9V4h-5", "M4 15v5h5", "M20 15v5h-5"])]);
    full.addEventListener("click", toggleFull);
    // the slide's text size (the owner: "on a big screen the fonts look very small... in the bottom tools, give me an option to
    // increase/decrease the font size"): the text grows inside the same tiles, the slide is fitted again, and the size is kept
    var less = el("button", { type: "button", class: "ib pz-size", id: "pz-less", title: "Smaller text (-)", "aria-label": "Smaller text" }, [el("span", { text: "A\u2212" })]);
    var more = el("button", { type: "button", class: "ib pz-size", id: "pz-more", title: "Larger text (+)", "aria-label": "Larger text" }, [el("span", { text: "A+" })]);
    resize = function (by) {
      if (!S.slideSize) return;
      var r = S.slideSize(by); less.disabled = !r.less; more.disabled = !r.more;
      if (by) { pzSay("Slide text " + r.size + "%"); S.reframe(); }
    };
    less.addEventListener("click", function () { resize(-1); }); more.addEventListener("click", function () { resize(1); });
    resize(0);
    // notes for the speaker and drawing on the slide
    var notesB = el("button", { type: "button", class: "ib", id: "pz-notes", title: "Notes for the speaker (N)", "aria-label": "Notes for the speaker" }, [icon(["M5 4h14v12l-4 4H5z", "M15 20v-4h4", "M8 9h8", "M8 13h5"])]);
    var penB = el("button", { type: "button", class: "ib", id: "pz-pen", title: "Draw on the slide (D)", "aria-label": "Draw on the slide" }, [icon(["M4 20h4l10-10-4-4L4 16z", "M13.5 6.5l4 4", "M14 20h6"])]);
    notesB.addEventListener("click", toggleNotes); penB.addEventListener("click", toggleInk);
    // a slide's page filters while it is presented (plan step OL-3c; use 7 of the owner's observation 288, "Filter live while
    // presenting"): the button stands here on a slide that offers filters and opens the slide's own bar over the top (L does the same)
    filtB = el("button", { type: "button", class: "ib", id: "pz-filt", title: "Filter this slide\u2019s charts (L)", "aria-label": "Filter this slide\u2019s charts", "aria-expanded": "false", hidden: "" }, [icon(["M4 6h16l-6 7v5l-4 2v-7z"])]);
    filtB.addEventListener("click", function (e) { e.stopPropagation(); toggleFilt(); });
    // Play this slide (plan step AF-F): beside the slide's filters, only on a slide that offers it
    slPlayB = el("button", { type: "button", class: "ib", id: "pz-slplay", "aria-pressed": "false", hidden: "" });
    slPlayB.addEventListener("click", function (e) { e.stopPropagation(); slPlayToggle(); });
    // the show: Play, and its options (build steps, the seconds of auto-play, captions, the slide's ground)
    var playB = el("button", { type: "button", class: "ib", id: "pz-play" }), optsB = el("button", { type: "button", class: "ib", id: "pz-opts", title: "Options of the show: build steps, auto-play, captions, ground", "aria-label": "Options of the show", "aria-haspopup": "dialog" }, [icon(["M4 7h10", "M18 7h2", "M4 17h2", "M10 17h10", "M16 5v4", "M8 15v4"])]);
    var transB = el("button", { type: "button", class: "ib", id: "pz-trans", title: "Transitions: how this slide comes in, its direction and its speed", "aria-label": "Transitions", "aria-haspopup": "dialog" }, [icon(["M4 6h9v12H4z", "M16 8l4 4-4 4", "M13 12h7"])]);
    transB.addEventListener("click", function (e) { e.stopPropagation(); transOpen(); });
    playB.addEventListener("click", function () { play(!playing); }); optsB.addEventListener("click", function (e) { e.stopPropagation(); optsOpen(); });
    t0 = Date.now(); tHeld = 0; clearInterval(tick); tick = setInterval(function () { if (notesBox || pres) paintExtras(); }, 1000);
    // on a phone (observation 356, step PHN5; it replaces AF-F's bar that scrolled sideways on a phone): Back, the count, Next, Play, Full
    // screen and Leave stay as full keys; every other tool of the show is a key of the one sheet from below behind ⋯ (PORTAL.phoneSheet)
    var pzMore = el("button", { type: "button", class: "ib pz-more", id: "pz-moreb", title: "More", "aria-label": "More", "aria-haspopup": "dialog" }, [icon(["M5 12h.01", "M12 12h.01", "M19 12h.01"])]);
    [prev, next, playB, full, out, pzMore].forEach(function (b) { b.classList.add("pz-keep"); });
    pzMore.addEventListener("click", function (e) {
      e.stopPropagation(); if (!PORTAL.phoneSheet) return;
      var list = Array.prototype.filter.call(ctl.children, function (b) { return b.tagName === "BUTTON" && !b.classList.contains("pz-keep") && !b.hidden; }), grid = el("div", { class: "bm-grid", role: "group", "aria-label": "The show" }), sh = null;
      list.forEach(function (b) { grid.appendChild(PORTAL.phoneSheet.key(b, { shut: function () { if (sh) sh.shut(); } })); });
      sh = PORTAL.phoneSheet({ id: "pz-sheet", name: "The show", label: "The show", body: el("div", { class: "bm-g" }, [grid]) }); sh.el.classList.add("pz-sheet");
    });
    ctl = el("div", { class: "pz-ctl" }, [prev, label, next, el("span", { class: "pz-dots", id: "pz-dots", hidden: "", "aria-hidden": "true" }), playB, optsB, transB, full, less, more, notesB, penB, filtB, slPlayB, tmButton(), mpButton()].concat(seeButtons(), [el("span", { class: "pz-sep", "aria-hidden": "true" })]).concat(tools, [pzMore, out]));
    prog = el("i"); var line = el("div", { class: "pz-prog", "aria-hidden": "true" }, [prog]);
    build();
    document.body.appendChild(line); document.body.appendChild(ctl); document.body.appendChild(nav); ctl._bar = line;
    // the slide alone: the bar and the two keys at the top left come on a click or a move of the mouse and fade to nothing (PORTAL.showBar, step FX24)
    bar = PORTAL.showBar({ bars: [ctl, nav], hosts: function () { return Object.keys(S.hosts).map(function (v) { return S.hosts[v]; }); }, hand: function () { return pen; },
      came: navLook, brief: function (b) { return b === nav && navOn; },
      held: function () { return !!drawer || !!document.getElementById("pz-sheet") || !!(S.editing && S.editing()); } });
    if (!swOff) swOff = PORTAL.swipe(window, { can: swCan, go: step });      // a finger drawn across: Next and Back (step SW1, F433)
    // a deck started with Present takes the whole screen; a file of chosen pages that opens as slides by itself stays in the window
    ownFull = !auto && !document.fullscreenElement;                 // full screen that this presentation asked for ends with it; one the reader was already in stays
    if (!auto) { try { var f = root.requestFullscreen && root.requestFullscreen(); if (f && f.catch) f.catch(function () {}); } catch (e) {} }
    playPaint(); groundApply();
    if (PG) i = slides().indexOf(PG.now);                          // a dashboard starts on the tab that was open (step HD1 of the ten)
    at = -1; if (i >= 0) go(i); else paint();
    if (special) drawSpecial();                       // a page that is not in the flow still opens when asked for: the arrows lead back into the flow
    lastAt = here(); mark(S.hosts[R[here()] ? R[here()].view : "home"]);
    mpStart();                                                      // one endless canvas (plan step AL7): with the map on, the show starts on the whole
  }

  // a finger drawn across the slide is the show's (PORTAL.swipe says what stays the thing's it lands on): on the page that shows or beside it, never with
  // the pen in hand, on the show's own bars and cards, or while one of them, the list or an enlarged chart stands
  var swOff = null;
  function swCan(e) {
    if (!on || pen || drawer || panel || pzUp() || document.getElementById("pz-sheet") || (S.editing && S.editing()) || (PORTAL.spotbox && PORTAL.spotbox.on())) return false;
    var f = filtNow(), L = e.composedPath(), h = slHost(), m = document.getElementById("pz-map"); if (f && f.shown()) return false;
    return L[0] === document.body || L[0] === root || [h, m, capBox].some(function (n) { return n && L.indexOf(n) >= 0; });
  }

  // ---- notes for the speaker, a presenter window, and drawing on a slide (the owner chose "speaker notes and presenter view" and
  // "annotate while presenting"). Notes are one text per page, kept in the browser and carried by a file (S.notes). The notes
  // panel stands over the slide's lower right corner, with the time since the start and the name of the next slide; "Presenter
  // window" opens a second small window with the same, larger, for the speaker's own screen, while this window is what the room
  // sees. Drawing is a sheet over the slide: pen, highlighter and a laser point; what is drawn belongs to its slide while the
  // presentation runs, also with the pen put down, and is gone when it ends. Nothing here is written to the pages.
  var notesBox = null, pres = null, t0 = 0, tick = null, ink = null, inkBar = null, strokes = {}, inkTool = "pen", inkCol = "#DC2F3D", stroke = null, laser = null;
  // ---- a slide's page filters in the show (plan step OL-3c): what the slide that shows says of them (views/lib/slide.js, `_cvFilt`);
  // the button is there only on a slide that offers filters, lit while its bar is open
  var filtB = null;
  function filtNow() { if (special || !on) return null; var id = base(now()), h0 = R[id] ? S.hosts[R[id].view] : null; try { return h0 && h0._cvFilt ? h0._cvFilt() : null; } catch (e) { return null; } }
  function filtPaint() { if (!filtB) return; var f = filtNow(), open = !!(f && f.shown()); filtB.hidden = !f; filtB.classList.toggle("on", open); filtB.setAttribute("aria-expanded", open ? "true" : "false"); }
  function toggleFilt() { var f = filtNow(); if (!f) return; f.show(!f.shown()); filtPaint(); }
  function filtShut() { var f = filtNow(); if (!f || !f.shown()) return false; f.show(false); filtPaint(); return true; }
  // ---- Play this slide and the row of its looks' names (plan step AF-F; audit AU2 F4, the owner's observation 326:
  // "Build all three for slides"): what a dashboard offers where it is read, here for the slide that shows. The slide lends each
  // (views/lib/slide.js: `_cvPlay`, `_cvLooks`): the one player (its steps, or its things one after another by the canvas's
  // `thingPlay`) and the one mover of its looks. Each stands only where the core engine's row allows it on slides (`steps`, `look`);
  // Escape stops the play and the show goes on; leaving the slide lets all of it go
  var slPlayB = null, slLooks = null;
  function slHost() { if (special || !on) return null; var id = base(now()); return R[id] ? S.hosts[R[id].view] || null : null; }
  function slCore(row, h0) { var C = PORTAL.core; return !C || !C.allowed || C.allowed(row, h0 && h0._cvDash ? "dashboards" : "slides"); }      // a presented dashboard lends its own (plan step LB-D: `_cvDash`, widgets/kpi.js)
  function slPlayNow() { var h0 = slHost(); try { return h0 && h0._cvPlay && slCore("steps", h0) ? h0._cvPlay() : null; } catch (e) { return null; } }
  function slLooksNow() { var h0 = slHost(); try { return h0 && h0._cvLooks && slCore("look", h0) ? h0._cvLooks() : null; } catch (e) { return null; } }
  var slWas = null;
  function slPaint() {
    var h0 = slHost();
    if (slWas && slWas !== h0) { try { if (slWas._cvPlayEnd) slWas._cvPlayEnd(); } catch (e) {} slWas._cvPlayTold = null; }      // the slide left: what it played stops
    slWas = h0; if (h0) h0._cvPlayTold = slPlayMark;
    slPlayMark(); slLooksPaint();
  }
  function slPlayMark() {
    if (!slPlayB) return; var P = slPlayNow(), go = !!(P && P.on()); slPlayB.hidden = !P;
    slPlayB.classList.toggle("on", go); slPlayB.setAttribute("aria-pressed", go ? "true" : "false");
    var dk = !!(slWas && slWas._cvDash), t = go ? "Stop" : dk ? "Play this dashboard" : "Play this slide"; slPlayB.title = go ? "Stop" : P && P.steps ? t + ": its steps, one after another" : dk ? t + ": its tiles, one after another" : t + ": its things, one after another"; slPlayB.setAttribute("aria-label", t);      // a presented dashboard says itself (plan step LB-D)
    slPlayB.textContent = ""; slPlayB.appendChild(icon(go ? ["M8 6v12", "M16 6v12"] : ["M3.5 5h17v14h-17z", "M10 9v6l5-3z"]));
  }
  function slPlayToggle() { var P = slPlayNow(); if (!P) return; if (P.on()) P.stop(); else if (!P.go()) pzSay("Nothing to play on this slide yet."); slPlayMark(); }
  function slPlayStop() { var P = slPlayNow(); if (!P || !P.on()) return false; P.stop(); slPlayMark(); return true; }
  function slLooksPaint() {
    var L = slLooksNow();
    if (!L) { if (slLooks) { slLooks.remove(); slLooks = null; } return; }
    var cur = L.now(), sig = now() + "|" + L.list.map(function (x) { return x.id + ":" + x.nm; }).join();
    if (!slLooks || slLooks._sig !== sig) {
      if (slLooks) slLooks.remove();
      slLooks = el("div", { class: "pz-looks", id: "pz-looks", role: "group", "aria-label": "Looks of this slide" }); slLooks._sig = sig;
      L.list.forEach(function (x) {
        var b = el("button", { type: "button", class: "pz-lookb", "data-look": x.id, title: "Show this look" }, [el("span", { text: x.nm || "Look " + x.n })]);
        if (x.nm) b.setAttribute("translate", "no");
        b.addEventListener("click", function (e) { e.stopPropagation(); var L2 = slLooksNow(); if (!L2) return; L2.go(x.id); slLookMark(x.id); slPlayMark(); });
        slLooks.appendChild(b);
      });
      document.body.appendChild(slLooks);
    }
    slLookMark(cur);
  }
  function slLookMark(id) { if (!slLooks) return; Array.prototype.forEach.call(slLooks.querySelectorAll(".pz-lookb"), function (b) { var o = b.getAttribute("data-look") === id; b.classList.toggle("on", o); b.setAttribute("aria-pressed", o ? "true" : "false"); }); }
  // ---- the show's small cards (Options, Transitions, Time, A lens, Dive in): each the app's one small card
  // (PORTAL.menu.card, step EN3) over its own button, one at a time; on a phone, whose keys stand in a sheet, over the show's bar. Its keys
  // go on to the show, as the arrow that leads to the next slide; Escape shuts it and the show stays
  var pzC = null;
  function pzCard(b, id, title, kids, o) {
    pzC = PORTAL.menu.card(Object.assign({ by: b, else: ctl, id: id, title: title, kids: kids, keys: true, gap: 14 }, o)); return pzC;
  }
  function pzUp(id) { return pzC && pzC.el.isConnected && (!id || pzC.el.id === id) ? pzC : null; }
  function pzShut(id, back) { var c = pzUp(id); if (c) c.shut(back); return !!c; }
  document.addEventListener("portal:core", function () { if (on && ctl) slPaint(); });      // a switch of Admin Control follows at once
  function slGone() { try { if (slWas && slWas._cvPlayEnd) slWas._cvPlayEnd(); } catch (e) {} if (slLooks) { slLooks.remove(); slLooks = null; } if (slWas) slWas._cvPlayTold = null; slWas = null; }
  function two(n) { return (n < 10 ? "0" : "") + n; }
  function clock() { var s = Math.max(0, Math.floor(((tHeld || Date.now()) - t0) / 1000)), m = Math.floor(s / 60) % 60; return (s >= 3600 ? Math.floor(s / 3600) + ":" + two(m) : m) + ":" + two(s % 60); }
  function nameOf(id) { var p = pgAt(id); return p ? pgName(p, true) : !id ? "" : id === "@cover" ? "Cover page" : id === "@closing" ? "Closing slide" : PAGES[id] ? PAGES[id].title : titleOf(id); }
  // where the name of a slide or a page stands: a name a person gave is written as it is, "Cover page" and "Closing slide" are the app's own (step SW2)
  function namedAt(n, id) { return !id || id.charAt(0) === "@" ? S.lang.own(n, null) : S.lang.named(n, nameOf(id)); }
  function nextId() { var s = slides(), i = s.indexOf(now()); return i >= 0 ? s[i + 1] : null; }
  // a page's notes; a cover's and a closing's stand under the address of the presentation they belong to, else under their own mark (step PS1)
  function noteKey(id) { var e = id && id.charAt(0) === "@" ? EN() : null; return e && e.id ? id.slice(1) + "-" + e.id : id; }
  function noteOf(id) { return S.notes && id ? S.notes.get(noteKey(base(id))) : ""; }
  // the note of the step in hand on the slide that shows (plan step ST4): "Step 2 · Its name: the note", or nothing
  function stepNote() {
    var sc = null; try { sc = stepsNow(); } catch (e) { sc = null; } if (!sc || typeof sc.note !== "function" || !sc.at()) return "";
    var t = sc.note(); if (!t) return ""; var id = base(now()), h = R[id] ? S.hosts[R[id].view] : null, c = null;
    try { var hr = h ? h.shadowRoot || h : null; c = hr ? hr.querySelector('.cv-chip[data-step="' + sc.at() + '"], .wg-schip[data-step="' + sc.at() + '"]') : null; } catch (e) { c = null; }
    var nm = c ? ((c.querySelector(".cv-cht, .wg-sname") || {}).textContent || "") : "";
    return (nm ? nm + ": " : "") + t;
  }
  function paintExtras() {                                          // the slide changed, or a second passed
    var id = now(), s = slides(), i = s.indexOf(id), nx = nameOf(nextId());
    if (notesBox) {
      var ta = notesBox.querySelector("textarea");
      if (notesBox._id !== id) { notesBox._id = id; ta.value = noteOf(id); ta.readOnly = !(S.notes && S.notes.can()); ta.placeholder = ta.readOnly ? "No notes for this slide." : "Notes for this slide: what to say. Only you see them."; }
      namedAt(notesBox.querySelector(".pz-n-name"), id).textContent = nameOf(id); notesBox.querySelector(".pz-n-next").textContent = nx ? "Next: " + nx : "This is the last slide";
      notesBox.querySelector(".pz-n-time").textContent = clock();
      var sn = stepNote(), sb = notesBox.querySelector(".pz-n-step"); sb.hidden = !sn; sb.textContent = sn;      // the step in hand's note (plan step ST4)
    }
    if (pres && pres.closed) pwGone();
    if (dark && dark._id !== id) pwBlank(false);                    // another slide: the room sees it
    pwPaint();
    if (ink) inkDraw();
  }
  function toggleNotes() {
    var nb = document.getElementById("pz-notes"); if (nb) nb.classList.toggle("on", !notesBox);
    if (notesBox) { notesBox.remove(); notesBox = null; return; }
    var ta = el("textarea", { rows: "6", "aria-label": "Notes for this slide" }), shut = el("button", { type: "button", class: "ib", title: "Close the notes (N)", "aria-label": "Close the notes" }, [icon(["M6 6l12 12", "M18 6L6 18"])]);
    var win = el("button", { type: "button", class: "tb", id: "pz-presenter", text: "Presenter view", title: "This slide, the next one, your notes and the clock in a window of their own, for your own screen" });
    notesBox = el("aside", { class: "pz-notes", role: "complementary", "aria-label": "Notes for the speaker" }, [
      el("div", { class: "pz-n-head" }, [el("b", { text: "Notes" }), el("span", { class: "pz-n-name" }), el("span", { class: "pz-n-time", title: "Time since the presentation started" }), shut]), ta,
      el("p", { class: "pz-n-step", id: "pz-n-step", translate: "no", hidden: "" }),
      el("div", { class: "pz-n-foot" }, [el("span", { class: "pz-n-next" }), S.file ? null : win])]);
    ta.addEventListener("input", function () { if (S.notes && S.notes.can() && notesBox._id) { S.notes.set(noteKey(base(notesBox._id)), ta.value); if (pres) paintExtras(); } });
    shut.addEventListener("click", toggleNotes); win.addEventListener("click", openPresenter);
    document.body.appendChild(notesBox); paintExtras();
  }
  function faceOf(dark) { return ((PORTAL.theme || {}).faces || {})[dark ? "dark" : "light"] || {}; }      // the theme's face, for a window written by a script
  // drawing: a sheet over the slide (`ink`), there with the pen in hand (`pen`) and, once something was drawn, until the show ends: put down, the
  // pen leaves what it drew on its slide, no press stops at the sheet, and D takes it up again (step SW1, F194). Every line is kept as shares of the
  // slide, so it stays where it was drawn when the window changes its size, and moves with a page that scrolls
  var pen = false;
  function inkBox() {
    var f = fitOf(), h = slHost(), app = h && h._pzDash && h._pzDash.long ? dashApp(h) : null, rd = h && h.hasAttribute("data-pz-read");
    var q = rd ? { x: 0, y: -h.scrollTop, w: window.innerWidth, h: window.innerHeight } : { x: f.left, y: f.top - (app && app.offsetHeight ? app.scrollTop * app.getBoundingClientRect().height / app.offsetHeight : 0), w: SW * f.s, h: SH * f.s };
    if (app && !app._inkSc) { app._inkSc = 1; app.addEventListener("scroll", inkDraw); } if (rd && !h._inkSc) { h._inkSc = 1; h.addEventListener("scroll", inkDraw); }
    return q;
  }
  function inkSize() { if (!ink) return; var r = window.devicePixelRatio || 1; ink.width = Math.round(window.innerWidth * r); ink.height = Math.round(window.innerHeight * r); inkDraw(); }
  function inkDraw() {
    if (!ink) return;
    var c = ink.getContext("2d"), r = window.devicePixelRatio || 1, B = inkBox(), W = B.w * r, H = B.h * r, X = B.x * r, Y = B.y * r; c.clearRect(0, 0, ink.width, ink.height); c.lineCap = "round"; c.lineJoin = "round";
    (strokes[now()] || []).forEach(function (s) {
      c.globalAlpha = s.tool === "mark" ? 0.32 : 1; c.strokeStyle = s.col; c.lineWidth = (s.tool === "mark" ? 22 : 4) * r; c.beginPath();
      s.pts.forEach(function (p, i) { if (i) c.lineTo(X + p[0] * W, Y + p[1] * H); else c.moveTo(X + p[0] * W, Y + p[1] * H); });
      if (s.pts.length === 1) c.lineTo(X + s.pts[0][0] * W + 0.01, Y + s.pts[0][1] * H);
      c.stroke();
    });
    c.globalAlpha = 1;
    if (ink._id !== now()) { if (ink._id && !calm() && (strokes[now()] || []).length) ink.animate([{ opacity: 0 }, { opacity: 0, offset: 0.6 }, { opacity: 1 }], { duration: (parseFloat(root.style.getPropertyValue("--pz-dur")) || 0.6) * 1000 }); ink._id = now(); }      // the lines of a slide come once it is in
    pwSoon();                                                       // the presenter's window shows it as it is drawn (step FX30): no node changes with a line
    if (inkBar) { var n = (strokes[now()] || []).length; inkBar.querySelector("#pz-ink-undo").disabled = !n; inkBar.querySelector("#pz-ink-clear").disabled = !n; }
  }
  function inkPaintBar() {
    if (!inkBar) return;
    Array.prototype.forEach.call(inkBar.querySelectorAll("[data-tool]"), function (b) { var on = b.getAttribute("data-tool") === inkTool; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
    Array.prototype.forEach.call(inkBar.querySelectorAll("[data-col]"), function (b) { var on = b.getAttribute("data-col") === inkCol; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); });
    inkBar.querySelector(".pz-cols").classList.toggle("off", inkTool === "laser");
    if (ink) ink.classList.toggle("laser", inkTool === "laser"); if (laser && inkTool !== "laser") laser.hidden = true;
  }
  function inkOff() { if (!ink) return; window.removeEventListener("resize", inkSize); ink.remove(); ink = null; }
  function inkMake() {
    ink = el("canvas", { class: "pz-ink", "aria-label": "Drawing on the slide" });
    function at(e) { var B = inkBox(); return [(e.clientX - B.x) / B.w, (e.clientY - B.y) / B.h]; }
    ink.addEventListener("pointerdown", function (e) {
      if (inkTool === "laser") return;
      e.preventDefault(); try { ink.setPointerCapture(e.pointerId); } catch (x) {}
      stroke = { tool: inkTool, col: inkCol, pts: [at(e)] }; (strokes[now()] || (strokes[now()] = [])).push(stroke); inkDraw();
    });
    ink.addEventListener("pointermove", function (e) {
      if (inkTool === "laser") { laser.hidden = false; laser.style.left = e.clientX + "px"; laser.style.top = e.clientY + "px"; return; }
      if (stroke) { stroke.pts.push(at(e)); inkDraw(); }
    });
    function end() { stroke = null; }
    ink.addEventListener("pointerup", end); ink.addEventListener("pointercancel", end); ink.addEventListener("pointerleave", function () { if (laser) laser.hidden = true; });
    document.body.appendChild(ink); window.addEventListener("resize", inkSize); inkSize();
  }
  function toggleInk() {
    if (pen) {
      pen = false; inkBar.remove(); inkBar = null; laser.remove(); laser = null; stroke = null; ink.classList.remove("laser"); ink.classList.add("rest"); var b0 = document.getElementById("pz-pen"); if (b0) b0.classList.remove("on");
      if (!Object.keys(strokes).some(function (k) { return strokes[k].length; })) inkOff(); if (bar) bar.mark(); pwSoon(); return;
    }
    pen = true; if (ink) ink.classList.remove("rest"); else inkMake(); laser = el("i", { class: "pz-laser", "aria-hidden": "true" }); laser.hidden = true;
    function toolB(key, name, paths) { var b = el("button", { type: "button", class: "ib", "data-tool": key, title: name, "aria-label": name }, [icon(paths)]); b.addEventListener("click", function () { inkTool = key; inkPaintBar(); }); return b; }
    var cols = el("span", { class: "pz-cols", role: "group", "aria-label": "Colour" }, [[brandPen(), "The brand colour"], ["#DC2F3D", "Red"], ["#1F7AE0", "Blue"], ["#F5B400", "Yellow"]].map(function (c) {
      var b = el("button", { type: "button", class: "pz-col", "data-col": c[0], title: c[1], "aria-label": c[1] }); b.style.setProperty("--c", c[0]); b.addEventListener("click", function () { inkCol = c[0]; inkPaintBar(); }); return b; }));
    var undo = el("button", { type: "button", class: "ib", id: "pz-ink-undo", title: "Take the last line back", "aria-label": "Take the last line back" }, [icon(["M9 14L4 9l5-5", "M4 9h10a6 6 0 010 12h-3"])]);
    var clear = el("button", { type: "button", class: "ib", id: "pz-ink-clear", title: "Clear this slide", "aria-label": "Clear the drawing on this slide" }, [icon(["M5 7h14", "M10 7V5h4v2", "M7 7l1 12h8l1-12"])]);
    var done = el("button", { type: "button", class: "ib", id: "pz-ink-done", title: "Stop drawing (D)", "aria-label": "Stop drawing" }, [icon(["M6 6l12 12", "M18 6L6 18"])]);
    undo.addEventListener("click", function () { (strokes[now()] || []).pop(); inkDraw(); }); clear.addEventListener("click", function () { strokes[now()] = []; inkDraw(); }); done.addEventListener("click", toggleInk);
    inkBar = el("div", { class: "pz-inkbar", role: "toolbar", "aria-label": "Drawing" }, [
      toolB("pen", "Pen", ["M4 20h4l10-10-4-4L4 16z", "M13.5 6.5l4 4"]), toolB("mark", "Highlighter", ["M9 15l-4 4h6l2-2", "M9 15l8-9 4 4-8 9z"]), toolB("laser", "Laser point: it follows the pointer and leaves no line", ["M12 12h.01", "M12 4v3", "M12 17v3", "M4 12h3", "M17 12h3", "M6.5 6.5l2 2", "M15.5 15.5l2 2", "M6.5 17.5l2-2", "M15.5 8.5l2-2"]),
      el("span", { class: "pz-sep", "aria-hidden": "true" }), cols, el("span", { class: "pz-sep", "aria-hidden": "true" }), undo, clear, done]);
    document.body.appendChild(laser); document.body.appendChild(inkBar); inkDraw(); inkPaintBar();
    var b1 = document.getElementById("pz-pen"); if (b1) b1.classList.add("on"); if (bar) bar.mark();
  }
  function endExtras() {
    tmEnd(); mpEnd(); seeEnd();
    if (notesBox) { notesBox.remove(); notesBox = null; }
    if (pen) toggleInk(); inkOff(); if (swOff) { swOff(); swOff = null; }
    if (pres) { try { pres.close(); } catch (e) {} } pwGone(); numGone();
    clearInterval(tick); tick = null; strokes = {};
  }
  // ---- the show (the owner ticked "build steps on a slide", "auto-play for a wall screen", "guided story" and "slide themes").
  // All four are choices of the slide's bar (the Play button, and the options button beside it), kept in the browser (portal.show):
  //   build   a slide's tiles appear one at a time: Next shows the next tile, and the next slide once all are there. What a tile
  //           is, is read from the page as it is drawn (a box with a border and rounded corners that is not the whole page), so
  //           every page has steps without any work; more than eight tiles appear a row at a time.
  //   play    the slides move on by themselves every so many seconds and start again after the last: a wall screen. The screen
  //           is kept awake where the browser can, and at the web address the page loads itself afresh once an hour, so the
  //           screen shows the newest data, and goes on where it was.
  //   story   a caption per slide that everyone sees (the notes are the speaker's own): one or two sentences under the slide,
  //           kept in the browser and carried by a file (S.story); "Only the slides with a caption" plays them as a guided story.
  //   ground  the colour of the slide's ground: the theme's own, or a soft tint. Text, tiles and figures keep the theme's colours
  //           (on a dark ground the light look); the presentation file's content slides carry it as their own background.
  var INFILE = document.documentElement.hasAttribute("data-file");
  var SHOW_KEY = "portal.show", WALL_KEY = "portal.wall", WALL_MS = 3600000, show = { build: false, secs: 20, story: true, ground: "", own: "", move: "", dir: "", dur: 0, each: {}, map: false };
  // how one slide follows another (the owner: "an optional capability for transition from one slide to another slide, like a presentation program"):
  // one choice for the show, kept with it; the standard is the glide the portal always had; None for no motion at all
  // [key, name, group (s subtle, e exciting, m dynamic content), the kind of direction it has]. Both slides move: see `leave` below.
  var TR = [["none", "None", "s", ""], ["", "Glide", "s", "4"], ["fade", "Fade", "s", ""], ["push", "Push", "s", "4"], ["wipe", "Wipe", "s", "4"], ["split", "Split", "s", "hv"], ["reveal", "Reveal", "s", "lr"], ["shape", "Shape", "s", "sh"], ["uncover", "Uncover", "s", "4"], ["cover", "Cover", "s", "4"], ["rise", "Rise", "s", ""],
    ["zoom", "Zoom", "e", "io"], ["flip", "Flip", "e", "lr"], ["cube", "Cube", "e", "lr"], ["doors", "Doors", "e", "hv"], ["box", "Box", "e", ""], ["clock", "Clock", "e", "cw"], ["blinds", "Blinds", "e", "hv"], ["fall", "Fall over", "e", "lr"], ["gallery", "Gallery", "e", "lr"], ["switch", "Switch", "e", "lr"], ["random", "Random", "e", ""],
    ["pan", "Pan", "m", "4"], ["ferris", "Ferris wheel", "m", "lr"], ["conveyor", "Conveyor", "m", "lr"], ["rotate", "Rotate", "m", "lr"], ["orbit", "Orbit", "m", "lr"], ["fly", "Fly through", "m", "io"], ["travel", "Travel", "m", ""]];      // Travel (plan step F1): what is the same thing on both slides travels to its place, the rest fades (PORTAL.travel)
  var TRG = [["s", "Subtle"], ["e", "Exciting"], ["m", "Dynamic content"]];
  var DIRS = { "4": [["r", "From the right"], ["l", "From the left"], ["t", "From the top"], ["b", "From the bottom"]], hv: [["v", "Vertical"], ["h", "Horizontal"]], io: [["i", "In"], ["o", "Out"]], lr: [["r", "From the right"], ["l", "From the left"]], cw: [["c", "Clockwise"], ["a", "Counter-clockwise"]], sh: [["c", "Circle"], ["d", "Diamond"]] };
  var TRS = { fade: 0.7, flip: 0.8, cube: 0.8, clock: 0.9, blinds: 0.8, ferris: 0.9, orbit: 0.9, fall: 0.8, doors: 0.8, fly: 0.8, travel: 0.8 }, TR_MIN = 0.2, TR_MAX = 3;      // seconds a transition takes unless the reader says
  function trDef(m) { return TR.filter(function (t) { return t[0] === m; })[0] || null; }
  function trSecs(t) { return t.s || TRS[t.m] || 0.6; }
  function trEach(v) {                                              // a slide's own transition as kept: { m, d, s }; a word alone is one kept before
    if (typeof v === "string") v = { m: v }; if (!v || typeof v !== "object" || !trDef(v.m)) return null;
    var o = { m: v.m }; if (typeof v.d === "string" && /^[a-z]$/.test(v.d)) o.d = v.d; if (+v.s >= TR_MIN && +v.s <= TR_MAX) o.s = Math.round(+v.s * 10) / 10; return o;
  }
  var playing = false, playT = null, playAt = 0, playFrom = 0, capBox = null, built = null, armT = null, lock = null, storyOnly = false;
  // the slide's ground: the theme's own, seven plain tints, four soft gradients, two dark ones and a colour of the reader's own
  var SECS = [10, 20, 30, 60], GROUNDS = [["", "The theme's"], ["mist", "Mist", "#EFF8F1"], ["paper", "Paper", "#FAF6EE"], ["sky", "Sky", "#EDF5FA"], ["sand", "Sand", "#F5EEDF"], ["blush", "Blush", "#FBEEEE"], ["lilac", "Lilac", "#F2EEFA"], ["pearl", "Pearl", "#F1F2F4"],
    ["dawn", "Dawn", "#E6F6EB", "#FFFFFF"], ["lagoon", "Lagoon", "#E3F1FA", "#E9F7EE"], ["sunrise", "Sunrise", "#FDEEDD", "#FBF8EC"], ["meadow", "Meadow", "#DFF3E4", "#F5F9E6"],
    ["deep", "Deep", "#0B1220", "#182744"], ["night", "Night", "#0B1220", "#182744"]];
  brandGround();
  // the dark ground of the brand: its deep shade, running to a little of its colour; a pen in its strong colour. Both are read
  // from the company's colours (they follow Settings > Your company); "forest" is the name the dark ground had before.
  function hex6(v) { return /^#[0-9a-f]{6}$/i.test(v || "") ? v.toUpperCase() : ""; }
  function mixHex(a, b, t) { var p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16); return "#" + [16, 8, 0].map(function (s) { var v = Math.round((p >> s & 255) * (1 - t) + (q >> s & 255) * t); return (v < 16 ? "0" : "") + v.toString(16); }).join("").toUpperCase(); }
  function brandGround() {
    if (typeof GROUNDS === "undefined" || !GROUNDS) return;
    var C = cols() || {}, a = hex6(C.deep) || "#0B1220", b = hex6(C.brand) ? mixHex(a, hex6(C.brand), 0.2) : a, g = GROUNDS.filter(function (x) { return x[0] === "deep"; })[0];
    if (g) { g[2] = a; g[3] = b; }
  }
  function brandPen() { var C = cols() || {}; return hex6(C.strong) || hex6(C.brand) || "#1F7AE0"; }
  function gKey(k) { return k === "forest" ? "deep" : k; }
  // the show's choices as kept, cleaned -> values of their own
  function showOf(k) {
    var o = { build: false, secs: 20, story: true, ground: "", own: "", move: "", dir: "", dur: 0, each: {}, map: false }; if (!k || typeof k !== "object") return o;
    o.build = !!k.build; if (SECS.indexOf(+k.secs) >= 0) o.secs = +k.secs; o.story = k.story !== false; o.map = !!k.map; if (k.notes >= 0 && k.notes <= 4) o.notes = Math.round(k.notes);
    if (/^#[0-9a-f]{6}$/i.test(k.own || "")) o.own = k.own; if (GROUNDS.some(function (g) { return g[0] === gKey(k.ground); }) || (k.ground === "own" && o.own)) o.ground = gKey(k.ground);
    var t0 = trEach({ m: k.move == null ? "" : k.move, d: k.dir, s: k.dur }); if (t0) { o.move = t0.m; o.dir = t0.d || ""; o.dur = t0.s || 0; }
    // a transition of a slide's own, by the slide's id; the others follow the show's
    Object.keys(k.each && typeof k.each === "object" ? k.each : {}).slice(0, 200).forEach(function (x) { var e = trEach(k.each[x]); if (e) o.each[x] = e; }); return o;
  }
  function showTake(o) { Object.keys(show).forEach(function (k) { if (!(k in o)) delete show[k]; }); Object.keys(o).forEach(function (k) { show[k] = o[k]; }); }
  try { showTake(showOf(JSON.parse(localStorage.getItem(SHOW_KEY) || "{}"))); } catch (e) {}
  // held by every tab: another tab's choices, and how a slide comes in as it was chosen there, are joined with this tab's (step HF6; the one rule PORTAL.join.tabs)
  var showTabs = !INFILE && PORTAL.shell && PORTAL.shell.tabs; if (showTabs) try { showTabs.kept(SHOW_KEY, localStorage.getItem(SHOW_KEY), { now: function () { return show; }, clean: showOf, take: function (v) { showTake(showOf(v)); } }); } catch (e) { showTabs = null; }
  fontSet();
  // A presentation of the reader's own has a look of its own (piece 8, "Templates"; the owner chose "ground and transition"):
  // its ground and the way its slides come in, set by the template it was made from or in This slide. A slide of it follows
  // its own transition if it has one, else its presentation's, else the show's; its ground is its presentation's, else the show's.
  function lookOf(id) { try { var D = PORTAL.shell && PORTAL.shell.decks; return id && D && D.look ? D.look(id) : null; } catch (e) { return null; } }
  function trOf(id) {
    if (id) id = base(id);
    var e = id && Object.prototype.hasOwnProperty.call(show.each, id) ? show.each[id] : null; if (e) return { m: e.m, d: e.d || "", s: e.s || 0, own: true };
    var mv = trEnd(id); if (mv) return mv;
    var L = lookOf(id), t = L && L.move != null ? trEach({ m: L.move, d: L.dir, s: L.dur }) : null;
    return t ? { m: t.m, d: t.d || "", s: t.s || 0, own: false, deck: true } : { m: show.move, d: show.dir || "", s: show.dur || 0, own: false };
  }
  // the transition a cover or a closing slide brings itself, or null. One of a theme's own file comes in with the transition its file
  // gives (templates/brand.js, `transOf`); one the theme designs, with the one it sets (`move`: "glide" is the show's Glide)
  function trEnd(id) {
    var w = id === "@cover" || id === "@closing" ? id.slice(1) : "", dz = w ? endOf(w) : null; if (dz && dz.up) dz = null;      // a file made editable keeps its file's own transition
    var sc0 = w && !dz ? (upOf(w) || {}).screen : null;
    var ft = dz ? null : sc0 ? sc0.trans : null, fo = ft ? trEach({ m: ft.m, d: ft.d, s: ft.s }) : null;
    if (fo) return { m: fo.m, d: fo.d || "", s: fo.s || 0, own: false, file: true };
    var mv = dz && dz.move ? trEach({ m: dz.move.m === "glide" ? "" : dz.move.m, d: dz.move.d, s: dz.move.s }) : null;
    return mv ? { m: mv.m, d: mv.d || "", s: mv.s || 0, own: false, theme: true } : null;
  }
  // what the slide that arrives does: the transition as an attribute, its direction as two numbers and a letter, its seconds.
  // Going back, a transition with a side comes from the other side. Random picks one of all of them, and a direction, each time.
  function moveSet() {
    var d = document.documentElement, t = on ? trOf(now()) : null;
    if (!t) { ["data-pz-move", "data-pz-dir"].forEach(function (a) { d.removeAttribute(a); }); ["--pz-x", "--pz-y", "--pz-dur"].forEach(function (v) { d.style.removeProperty(v); }); return; }
    moveLay(d, t);
  }
  function moveLay(d, t) {                                          // laid on the page, or on the frame of one slide drawn by itself (a theme's Preview, step TH-G)
    var m = t.m, dr = t.d, secs = trSecs(t);
    if (mpBusy()) { m = "none"; dr = ""; }                           // one endless canvas (plan step AL7): the flight is this change's motion
    if (m === "random") { var pool = TR.filter(function (x) { return x[0] !== "none" && x[0] !== "random"; }), pk = pool[Math.floor(Math.random() * pool.length)], pd = DIRS[pk[3]]; m = pk[0]; dr = pd ? pd[Math.floor(Math.random() * pd.length)][0] : ""; if (!t.s) secs = TRS[m] || 0.6; }
    var def = trDef(m), ds = DIRS[def[3]]; if (!ds) dr = ""; else if (!ds.some(function (x) { return x[0] === dr; })) dr = ds[0][0];
    if (dir < 0 && (def[3] === "4" || def[3] === "lr")) dr = { r: "l", l: "r", t: "b", b: "t" }[dr];
    d.setAttribute("data-pz-move", m || "glide"); if (dr) d.setAttribute("data-pz-dir", dr); else d.removeAttribute("data-pz-dir");
    d.style.setProperty("--pz-x", dr === "r" ? "1" : dr === "l" ? "-1" : "0"); d.style.setProperty("--pz-y", dr === "b" ? "1" : dr === "t" ? "-1" : "0"); d.style.setProperty("--pz-dur", secs + "s");
  }
  // Both slides move, as in a presentation program (the owner's choice of 5 December). The slide that leaves stays what it is, live and
  // fitted by its own transform, takes the class pz-out and the motion that answers the arriving slide's (the keyframes pz-o-*
  // in shell.css), and is put away when that motion ends: hidden again, the class gone, nothing of it left. Where the slide
  // that leaves cannot lie as its transition asks (a cover under a page, a page with a see-through ground under another) it
  // fades instead ("soft"). `shown` is the page that shows as a slide now; `leaving` the one on its way out.
  var shown = null, leaving = null, UNDER = { wipe: 1, split: 1, shape: 1, box: 1, clock: 1, blinds: 1, doors: 1, cover: 1 };
  // the slide that arrives: its class says from which side, and pz-run stands on it only while its motion plays (Clock and
  // Blinds lay their mask on pz-run, so that nothing of it is on the slide afterwards)
  function arrive(node, by) {                                       // `by`: what its motion is laid on (none: the page)
    node.classList.remove("pz-in-next", "pz-in-prev", "pz-run"); void node.offsetWidth; clearTimeout(node._run);
    node.classList.add(dir > 0 ? "pz-in-next" : "pz-in-prev", "pz-run");
    if (!node._runEnd) { node._runEnd = function (e) { if (e.target === node && /^pz-(?!o-)/.test(e.animationName || "")) { clearTimeout(node._run); node.classList.remove("pz-run"); } }; node.addEventListener("animationend", node._runEnd); node.addEventListener("animationcancel", node._runEnd); }
    node._run = setTimeout(function () { node.classList.remove("pz-run"); }, (parseFloat((by || document.documentElement).style.getPropertyValue("--pz-dur")) || 0.6) * 1000 + 150);
  }
  function inside(a, b) { a = a.getBoundingClientRect(); b = b.getBoundingClientRect(); return a.left >= b.left - 3 && a.top >= b.top - 3 && a.right <= b.right + 3 && a.bottom <= b.bottom + 3; }
  function leaveEnd() {
    var l = leaving; leaving = null; if (!l) return;
    clearTimeout(l.t); l.node.removeEventListener("animationend", l.end); l.node.classList.remove("pz-out");
    if (l.head) l.head.remove();
    document.documentElement.removeAttribute("data-pz-two");
    if (l.ghost) { l.node.remove(); return; }
    var cur = R[here()] && S.hosts[R[here()].view];
    if (l.node !== cur) l.node.hidden = true;
    l.node.style.visibility = on && special ? "hidden" : "";
  }
  function leave(node, ghost, inc, head) {                          // `inc`: the page that arrives, when it is a page; `head`: a copy of the title that leaves
    leaveEnd();
    var d = document.documentElement, m = d.getAttribute("data-pz-move") || "glide", calm = false;
    try { calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
    if (!node || !on || m === "none" || calm) { if (node && ghost) node.remove(); return; }
    // the old slide stays as it is under the new one only where the new one covers it whole and can bring its ground along
    // (a slide of one's own of the theme the presentation wears covers the whole slide with nothing of its own under its things: the frame
    // stands still around it, so the old slide fades under it instead, step S10a)
    var g = groundOf(), soft = ghost ? m === "uncover" || !!UNDER[m] : !!UNDER[m] && (!!special || !inc || !!(g && g.b) || !inside(node, inc) || (inc.hasAttribute("data-canvas") && !(stage && stage.classList.contains("pz-own"))));
    node.classList.remove("pz-in-next", "pz-in-prev");
    if (!ghost) { node.hidden = false; node.style.visibility = ""; }
    void node.offsetWidth; node.classList.add("pz-out"); d.setAttribute("data-pz-two", soft ? "soft" : "");
    var l = leaving = { node: node, ghost: ghost, end: function (e) { if (e.target === node && leaving === l && /^pz-o-/.test(e.animationName || "")) leaveEnd(); } };
    node.addEventListener("animationend", l.end);
    l.t = setTimeout(function () { if (leaving === l) leaveEnd(); }, (parseFloat(d.style.getPropertyValue("--pz-dur")) || 0.6) * 1000 + 120);
    // the title that leaves: under a transition that lays the new slide over the old one it fades at once, since two titles
    // would stand in one place; otherwise it takes the page's own way out
    if (head && stage) { head.classList.add("pz-out"); if (soft || UNDER[m]) head.classList.add("pz-soft"); stage.insertBefore(head, parts.head); l.head = head; }
  }
  function showKeep() { if (showTabs) showTabs.keep(SHOW_KEY); }
  function calm() { try { return matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return false; } }
  function lum(hex) { return PORTAL.canvas.lum(hex); }               // a colour's light, by the rule of templates/canvas.js
  // the ground chosen: its one or two colours, and whether it is dark. One fixed rule: a ground whose colours are darker than a
  // fifth of white on average is dark; on it the text turns white and the tiles take the dark look.
  function groundOf(id) {
    if (id === undefined) id = on && !special ? here() : null;      // the page that shows: a slide of a presentation wears its presentation's ground
    var L = lookOf(id), gk = gKey(L && L.ground != null ? L.ground : show.ground), go = L && L.ground != null ? L.own : show.own;
    var g = gk === "own" && go ? ["own", "Your colour", go] : GROUNDS.filter(function (x) { return x[0] === gk; })[0];
    if (!g || !g[2]) {                                              // the theme's own: a Main that does not stand on white says its colour (`ground` of the frame)
      var hc = id && R[id] && S.hosts[R[id].view], cg = hc && hc._cvGround ? hc._cvGround() : "";      // a slide of one's own with a ground of its own (its own colour, or another theme's), under any ground chosen (step S10a)
      if (cg) return { key: "", a: cg, b: "", dark: lum(cg) < 0.2, css: cg, own: true, cv: true };
      var tg = F.ground || "";
      if (/^#[0-9a-f]{6}$/i.test(tg) && tg.toUpperCase() !== "#FFFFFF") return { key: "", a: tg, b: "", dark: lum(tg) < 0.2, css: tg, own: true };
      // a white slide is white as it is edited, read and written, never the app's own ground (step FX27); in the reader's dark face it stands on that face
      return on && /^slide-/.test(id || "") && !darkFace() ? { key: "", a: "#FFFFFF", b: "", dark: false, css: "#FFFFFF", own: true, paper: true } : null;
    }
    var a = g[2], b = g[3] || "", l = b ? (lum(a) + lum(b)) / 2 : lum(a);
    return { key: g[0], a: a, b: b, dark: l < 0.2, css: b ? "linear-gradient(155deg," + a + "," + b + ")" : a };
  }
  function darkFace() { var t = root.getAttribute("data-theme"); return t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; }      // the reader's choice, else the device's
  function groundCss() { var g = groundOf(); return g ? ";--bg:" + g.a + (g.dark ? "" : ";--panel:#FFFFFF") + (g.b ? ";background:transparent" : "") : ""; }
  var gWas = null, gLater = null;                                   // the ground applied last: a slide with a ground of its own applies it as it comes (mark)
  function gKeyOf(g) { return g ? g.key + ":" + g.a + ":" + g.b : ""; }
  var themeWas = null;                                              // the reader's own theme, while a ground sets the slide's look
  function lookSet(g) {
    var d = document.documentElement;
    if (g && on) { var want = g.dark ? "dark" : "light"; if (d.dataset.theme !== want) { if (themeWas === null) themeWas = d.dataset.theme || ""; d.dataset.theme = want; } }
    else if (themeWas !== null) { if (themeWas) d.dataset.theme = themeWas; else delete d.dataset.theme; themeWas = null; }
  }
  function groundApply() {
    var g = groundOf(), d = document.documentElement;
    gWas = gKeyOf(g); moveSet(); lookSet(g && g.paper ? null : g);
    if (g && on) { d.style.setProperty("--bg", g.a); d.style.setProperty("--pz-ground", g.css); d.setAttribute("data-ground", g.key); if (g.dark) d.setAttribute("data-ground-dark", ""); else d.removeAttribute("data-ground-dark"); }
    else { d.style.removeProperty("--bg"); d.style.removeProperty("--pz-ground"); d.removeAttribute("data-ground"); d.removeAttribute("data-ground-dark"); }
    if (on && !special && R[here()] && S.hosts[R[here()].view]) frame(S.hosts[R[here()].view]);
    dressSpecial();
  }
  // The tiles of a slide as the theme has them (PORTAL.canvas.frameOf: `tiles` of the frame's plan; the owner,
  // 9 December 2026, item v: "make it applicable only for the slide"): on the tiles a slide is found to hold (the rule of build
  // steps) a corner, a shadow, a border, a padding and a gap of their own; inside the slide, the corners of the boxes and small
  // marks, the controls' ends and their height. Only under :host([data-present]), the page as a slide, on screen and while the
  // presentation file is drawn (templates/deckfile.js reads the slide as laid out): never the app. A corner of the page's stylesheets is
  // a step named after its value in the house theme (engine/theme.py); one ladder moves each between the house theme's small and
  // box corners and the plan's, in proportion beyond them.
  function plSteps(sr) {                                            // the corner steps the page's stylesheets give (--rd-9, --rd-6_75...)
    if (sr._plSteps) return sr._plSteps;
    var seen = {}, re = /--rd-(\d+(?:_\d+)?):/g, m;
    var all = PORTAL.sheets.text(sr); re.lastIndex = 0; while ((m = re.exec(all))) seen[m[1]] = 1;      // its styles and shared sheets (plan step PF7)
    return (sr._plSteps = Object.keys(seen));
  }
  function plCorner(v, t, H) {
    var hs = +H.small || 0, hb = +H.box || 0;
    if (v <= hs) return hs ? v * t.small / hs : t.small;
    if (v < hb) return t.small + (v - hs) / (hb - hs) * (t.box - t.small);
    return hb ? v * t.box / hb : t.box;
  }
