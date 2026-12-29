  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: nav, navCorner, navLook, navOn, navSoon, placeNav
  uses deck.js: F, PX
  uses mode.js: bar, ctl, on, parts, stage
  uses show.js: capBox, inkBar, notesBox, slHost, slLooks
  set by show.js: nav. Why: a start builds the two keys, the list of slides and Home; corner.js only finds their place. To decide: corner.js is handed
    the keys, or builds them itself.
  set by shapes.js: nav. Why: `stop` takes the two keys off the page and empties it. To decide with the line of show.js.
  */
  // ---- the slides' list and Home, the show's two keys at the top (step SW1; the owner's F190: "Clear of the slide's words"). They stand in the
  // slide's top left corner, above the title and in line with it (the owner moved them there from the bar at the foot), and where words stand
  // there, at the nearest place that is free of them: PORTAL.clearSpot (templates/presenting.js) says where; none is free: small, where they lie
  // on the least, and gone after a moment (`brief` of PORTAL.showBar). The place they have is kept from slide to slide while it is free. Looked at as they come and while they show, never while they are gone.
  // On a phone and a tablet (`PORTAL.phoneNav`) they stand in the screen's corner, off the slide (step PHN5; observation 442): the stylesheet
  // places them there and `fitOf` keeps the slide clear of them; a page that scrolls under them there has them gone sooner.
  var nav = null, navH = { x: 8, y: 4 }, navAt = null, navOn = false, navT = 0, navR = 0;
  function navCorner() { return !!(PORTAL.phoneNav && PORTAL.phoneNav.matches); }
  function placeNav(left, top, s) {
    if (!nav) return;
    if (navCorner()) navPut(null);
    else { var h = { x: Math.max(8, left + s * F.title.x * PX), y: Math.max(4, top + (s * F.title.y * PX - 32) / 2) }; if (h.x !== navH.x || h.y !== navH.y) { navH = h; navAt = null; } navPut(navAt || { x: h.x, y: h.y, size: 0 }); }
    navSoon();
  }
  function navPut(q) {
    var st = nav.style; st.left = q ? q.x + "px" : ""; st.top = q ? q.y + "px" : "";
    nav.classList.toggle("nav-col", !!q && !!q.col); nav.classList.toggle("nav-sm", !!q && !!q.size);
  }
  // what the keys keep clear of: the words of the slide that shows (those a step still holds back too, so nothing jumps as it comes), its keys and
  // logos, and what the show itself lays over it, never the tiles of a dashboard's other pages, which stand hidden in their places (`data-out` on a tile; a strip of steps says something else by it); `things`: its pictures and charts. A slide that is coming in is read where it will stand
  function navSees() {
    var words = [], things = [], hold = [], rg = document.createRange(), h = slHost(), map = document.querySelector("#pz-map.up"), KEY = "button,a,input,select,textarea,[role=slider],iframe,.pz-lgos img,[data-k=logo]", PIC = "img,svg,canvas,video";
    function box(r, L) { if (r.width > 2 && r.height > 2) L.push({ x: r.left, y: r.top, w: r.width, h: r.height }); }
    function read(n) {
      if (n.nodeType === 3) { if (n.nodeValue.trim()) { rg.selectNodeContents(n); Array.prototype.forEach.call(rg.getClientRects(), function (r) { box(r, words); }); } return; }
      if (n.nodeType !== 1 && n.nodeType !== 11) return; if (/^(STYLE|SCRIPT|TEMPLATE)$/.test(n.nodeName) || (n.nodeType === 1 && n.matches("[data-wg][data-out]"))) return;
      if (n.nodeType === 1) { if (n.matches(KEY)) box(n.getBoundingClientRect(), words); else if (n.matches(PIC)) box(n.getBoundingClientRect(), things); if (n.shadowRoot) read(n.shadowRoot); }
      for (var c = n.firstChild; c; c = c.nextSibling) read(c);
    }
    [h, parts.head, stage && stage.querySelector(".pz-special")].forEach(function (n) { if (n) n.getAnimations().forEach(function (a) { var t = a.currentTime, z = a.effect && a.effect.getComputedTiming().endTime; if (t == null || !(z < 1e7) || t >= z) return; hold.push([a, t]); a.currentTime = z - 0.01; }); });
    if (map) read(map);
    else {
      if (h && !h.hidden) read(h.shadowRoot || h);
      if (stage) Array.prototype.forEach.call(stage.children, function (n) { if (n.classList.contains("pz-out")) return; var c = window.getComputedStyle(n); if (c.visibility !== "hidden" && c.opacity !== "0") read(n); });
    }
    [capBox, notesBox, inkBar, slLooks, ctl].concat(Array.prototype.slice.call(document.querySelectorAll("#pz-filtbar,#pz-timebar"))).forEach(function (n) { if (n) box(n.getBoundingClientRect(), words); });
    hold.forEach(function (x) { x[0].currentTime = x[1]; });
    return { words: words, things: things };
  }
  function navLook() {
    cancelAnimationFrame(navR); navR = 0; if (!on || !nav || !bar) return;
    var V9 = navSees(), n = Array.prototype.filter.call(nav.children, function (b) { return !b.hidden; }).length, r;
    if (navCorner()) { r = nav.getBoundingClientRect(); navOn = V9.words.some(function (q) { return q.x < r.right && q.x + q.w > r.left && q.y < r.bottom && q.y + q.h > r.top; }); }
    // the place they have stays theirs from slide to slide while no word stands there: they never jump without need
    else { navAt = PORTAL.clearSpot({ home: navH, n: n, sizes: [[32, 8], [24, 4]], room: { w: window.innerWidth, h: window.innerHeight }, foot: 72, words: V9.words, things: V9.things, was: navAt && !navAt.size ? navAt : null }); navOn = navAt.on; navPut(navAt); }
    bar.look(); clearTimeout(navT); navT = setTimeout(function () { if (bar && bar.up()) navLook(); }, 500);      // what moves, what is drawn late and what the show lays over the slide: looked at again while they show
  }
  function navSoon() { if (!navR && bar && bar.up()) navR = requestAnimationFrame(navLook); }      // before the next picture of the page
