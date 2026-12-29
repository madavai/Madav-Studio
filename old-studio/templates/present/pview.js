  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: dark, numE, numGone, numKey, numT, openPresenter, presAt, pwBlank, pwGone, pwPaint, pwSay, pwSoon, tHeld, twins
  uses deck.js: el, F, FONT, icon, now, PX, R, S, SH, slides, special, SW, titleOf
  uses mode.js: bar, go, pzSay, root, stage, step
  uses pages.js: dashApp, fitOf, shownNo, specialBox
  uses paging.js: base, pgAt
  uses show.js: built, capBox, clock, faceOf, groundOf, ink, laser, lum, namedAt, nameOf, nextId, noteOf, notesBox, paintExtras, playAt (set),
    pres (set), show, showKeep, slHost, stepNote, t0 (set), themeWas, toggleNotes
  uses shapes.js: brandOn, stepsNow
  set by show.js: tHeld. Why: a start lets the clock run. To decide with `t0` of show.js: the clock goes to one file, which offers to start it.
  set by shapes.js: numE. Why: the browser ends full screen with the same Escape that cleared a typed number: shapes.js hears it, keeps the show, and
    forgets that Escape. To decide: pview.js offers the question, and forgets by itself.
  set by shapes.js: presAt. Why: the browser ends full screen when the presenter's window opens: shapes.js hears it, keeps the show, and forgets the
    opening. To decide with `numE`.
  */
  // ---- the presenter's window (step PW1; the owner's observation 495: "Build presenter view"; the points P78, P79 and P80): this slide
  // as the room sees it and the next one, the notes, the clock, every slide small to jump to, Blank the screen, a slide by its number. It
  // is a window of the app's own, written by this script, and everything it does goes through the show's own `step`, `go` and `clock`:
  // nothing in it brings the room's bar (step FX24). What it holds, `V`, can be thrown away at any moment: a window reloaded is written again.
  //   This slide is a TWIN of what stands in the room's window (the show's frame, the page that shows, its caption, what is drawn on it), the
  //   same nodes with the same stylesheets, kept in step as they change, so its live charts, its filters and its steps stand as they do
  //   there. It lies in a frame as large as the room's window, so every width is read as there, and is scaled as one.
  //   The next slide and the small ones are the app's one small drawing (the canvas's `mini`, the show's `specialBox`), their live charts drawn by their pages (`farNode`) under the filters the slide keeps. Each is made in this window as it
  //   comes into view, once a show, and its twin stands there.
  var V = null, dark = null, numT = "", numC = 0, SMALLW = 320;
  // twins of nodes in another window's document: `put(nodes, into)` makes `into` hold the twins of `nodes`, changing only what changed. A
  // node keeps its twin. `wide`: a width a stylesheet asks for is answered by THIS window (a small slide in a narrow presenter's window)
  function twins(D, wide) {
    var W = D.defaultView, TW = new WeakMap(), SH = new Map(), late = [];
    function sheet(t) {
      var s = SH.get(t); if (s) return s; s = new W.CSSStyleSheet(); s.replaceSync(t); SH.set(t, s);
      if (wide) Array.prototype.forEach.call(s.cssRules, function (r) { if (r.media && /width|height/.test(r.media.mediaText)) r.media.mediaText = window.matchMedia(r.media.mediaText).matches ? "all" : "not all"; });
      return s;
    }
    function rootOf(n) { return n.shadowRoot || null; }
    function attrs(a, b) {
      var i, x; for (i = 0; i < a.attributes.length; i++) { x = a.attributes[i]; if (b.getAttribute(x.name) !== x.value) b.setAttributeNS(x.namespaceURI, x.name, x.value); }
      if (b.attributes.length > a.attributes.length) for (i = b.attributes.length - 1; i >= 0; i--) if (!a.hasAttribute(b.attributes[i].name)) b.removeAttribute(b.attributes[i].name);
    }
    function lay(a, b) {                                            // `a` as it stands now, onto its twin
      if (a.nodeType !== 1) { if (b.nodeValue !== a.nodeValue) b.nodeValue = a.nodeValue; return; }
      attrs(a, b); var tag = a.nodeName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") { if (b.value !== a.value) b.value = a.value; if (b.checked !== a.checked) b.checked = a.checked; }
      if (tag === "CANVAS") { try { b.width = a.width; if (a.width && a.height) b.getContext("2d").drawImage(a, 0, 0); } catch (e) {} return; }
      if (tag === "IFRAME") return;
      if (a.scrollTop || a.scrollLeft || b._sc) late.push([b, a.scrollTop, a.scrollLeft]);
      var r = rootOf(a), s = b.shadowRoot;
      if (r) {
        if (!s) s = b.attachShadow({ mode: "open" });
        var L = PORTAL.sheets.ok() && r.__sh ? r.__sh.map(function (x) { return x[1]; }) : [];
        if (!s._l || s._l.length !== L.length || L.some(function (t, i) { return t !== s._l[i]; })) { s._l = L; s.adoptedStyleSheets = L.map(sheet); }
        fill(r.childNodes, s);
      }
      fill(a.childNodes, b);
    }
    function twin(a) { var b = D.importNode(a, false); TW.set(a, b); lay(a, b); return b; }
    function fill(kids, into) {
      var at = into.firstChild, i, a, b;
      for (i = 0; i < kids.length; i++) {
        a = kids[i]; if ((a.nodeType !== 1 && a.nodeType !== 3) || a.nodeName === "SCRIPT") continue;
        b = TW.get(a); if (b && b.parentNode === into) lay(a, b); else b = twin(a);
        if (b === at) at = at.nextSibling; else into.insertBefore(b, at);
      }
      while (at) { b = at.nextSibling; into.removeChild(at); at = b; }
    }
    return { put: function (nodes, into) {
      fill(nodes, into);
      late.splice(0).forEach(function (x) { x[0]._sc = !!(x[1] || x[2]); x[0].scrollTop = x[1]; x[0].scrollLeft = x[2]; });
    } };
  }
  // ---- the window: opened from the notes, written, and written again when it was reloaded
  var presAt = 0;                                                   // when it was opened out of full screen
  function openPresenter() {
    if (pres && !pres.closed) { if (notesBox) toggleNotes(); try { pres.focus(); } catch (e) {} return; }
    var w = null, sc = window.screen || {}; if (document.fullscreenElement) presAt = Date.now();
    try { w = window.open("", "portal.presenter", "popup=yes,width=" + Math.min(1360, (sc.availWidth || 1360) - 40) + ",height=" + Math.min(900, (sc.availHeight || 900) - 80)); if (w) w.document.title; } catch (e) { w = null; }
    if (!w) { presAt = 0; pzSay("This browser did not allow a second window here. The notes stay in this one."); return; }
    pres = w; if (notesBox) toggleNotes(); pwFill();                  // the notes stand there now, no longer over the slide the room sees (N brings them back)
  }
  function pwGone() { pres = null; V = null; numT = ""; pwBlank(false); }
  // the window was shut or reloaded: shut, the show goes on alone; reloaded, it stands empty and is written again. A page opened from a disk
  // cannot reach a window that was reloaded: that one is shut, and it is said
  function pwLost(w, n) {
    if (pres !== w) return; if (w.closed) { pwGone(); return; }
    try { if (!w.document.getElementById("pw") && w.document.readyState === "complete") { pwFill(); return; } }
    catch (e) { try { w.close(); } catch (x) {} pwGone(); pzSay("The presenter view was shut by its reload. The notes (N) open it again."); return; }
    if (n < 60) setTimeout(function () { pwLost(w, n + 1); }, 100); else pwGone();
  }
  window.addEventListener("pagehide", function () { if (pres) try { pres.close(); } catch (e) {} });      // the room's window left: the show is over
  function pwStyles(D) { Array.prototype.forEach.call(document.querySelectorAll("style"), function (s) { D.head.appendChild(D.importNode(s, true)); }); }
  function pwFace() {                                               // the app's own face and colours, whatever ground the show gives the room's
    var a = root, b = V.d.documentElement, th = themeWas === null ? a.getAttribute("data-theme") || "" : themeWas, st = a.style.cssText.replace(/(^|;)\s*--(bg|pz-[a-z]+)\s*:[^;]*/g, "$1");
    if (th) b.setAttribute("data-theme", th); else b.removeAttribute("data-theme");
    if (b.style.cssText !== st) b.style.cssText = st; if (b.lang !== a.lang) b.lang = a.lang;
  }
  function pwFill() {
    var w = pres, d = w.document; d.open(); d.write('<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + S.lang.t("Presenter view") + '</title></head><body class="pw-body"></body></html>'); d.close();
    V = { w: w, d: d, small: {}, src: {}, sig: null, next: null, t: 0, due: 0, ms: 0, said: "", saidT: 0 }; pwStyles(d);
    function b(id, words, name, cls, ic, fn, after) { var n = el("button", { type: "button", class: "tb" + cls, id: id, "aria-label": name }, after ? [el("span", { text: words }), icon(ic)] : [ic ? icon(ic) : null, el("span", { text: words })]); n.addEventListener("click", function (e) { if (e.detail > 0) n.blur(); fn(); }); return n; }      // pressed by a hand it keeps no focus: Space stays the next slide
    var hold = el("div", { class: "pw-hold", "aria-hidden": "true", translate: "no" }), fr = el("iframe", { tabindex: "-1", title: "This slide" }); fr.inert = true; hold.appendChild(fr);
    var page = el("main", { class: "pw", id: "pw" }, [
      el("h1", { class: "pw-sr", text: "Presenter view" }),
      el("header", { class: "pw-top" }, [el("span", { class: "pw-clock fig-t", id: "c", role: "timer", "aria-label": "Time since the show began" }), b("pw-pause", "Pause the clock", null, "", null, pwPause), b("pw-zero", "Start again at 0:00", null, "", null, pwZero),
        el("span", { class: "pw-hour", id: "pw-hour", title: "The hour now" }), el("span", { class: "pw-gap" }), el("b", { class: "pw-count sc-t", id: "k" }), b("pw-dark", "Blank the screen", null, "", ["M3 4h18v12H3z", "M8 20h8", "M4 3l16 18"], function () { pwBlank(!dark); })]),
      el("div", { class: "pw-mid", id: "pw-mid" }, [
        el("section", { class: "pw-now", "aria-label": "This slide" }, [el("p", { class: "pw-name" }, [el("span", { text: "This slide" }), el("b", { id: "t", translate: "no" })]), hold,
          el("div", { class: "pw-go" }, [b("p", "Back", null, "", ["M19 12H5", "M11 6l-6 6 6 6"], function () { step(-1); }), b("q", "Next", null, " pz-go", ["M5 12h14", "M13 6l6 6-6 6"], function () { step(1); }, true), el("span", { class: "pw-said", id: "pw-said", role: "status" })])]),
        el("div", { class: "pw-side" }, [
          el("section", { class: "pw-next", "aria-label": "The next slide" }, [el("div", { class: "pw-pic", id: "pw-pic", "aria-hidden": "true", translate: "no" }), el("div", { class: "pw-nx" }, [el("small", { id: "pw-nxw", text: "Next" }), el("b", { class: "sc-t", id: "x" })])]),
          el("section", { class: "cd pw-notes" }, [el("div", { class: "pw-nh" }, [el("h2", { class: "sc-t", text: "Your notes" }), b("pw-less", "A\u2212", "Smaller notes", " pw-a", null, function () { pwSize(-1); }), b("pw-more", "A+", "Larger notes", " pw-a", null, function () { pwSize(1); })]),
            el("div", { class: "pw-words", id: "pw-words", tabindex: "0", role: "region", "aria-label": "Your notes" }, [el("p", { id: "n" }), el("p", { id: "s", translate: "no", hidden: "" })])])])]),
      el("section", { class: "pw-jump" }, [el("h2", { class: "sc-t", text: "Jump to a slide" }), el("div", { class: "pw-row", id: "pw-row" })])]);
    d.body.appendChild(page); V.fr = fr; V.hold = hold;
    var fd = fr.contentDocument; fd.open(); fd.write("<!doctype html><html><head></head><body></body></html>"); fd.close(); V.fd = fd; pwStyles(fd);
    fd.head.appendChild(el("style", { text: PW_STILL })); V.now = twins(fd, false); V.pics = twins(d, true);
    if (PORTAL.shell.lang && PORTAL.shell.lang.root) PORTAL.shell.lang.root(d.body);
    PORTAL.swipe(hold, { can: function () { return true; }, go: step });      // a finger across this slide, as across the room's (step SW1)
    d.addEventListener("keydown", pwKey); w.addEventListener("resize", pwFit); w.addEventListener("pagehide", function () { V = null; setTimeout(function () { pwLost(w, 1); }, 60); });
    var row = d.getElementById("pw-row"); row.addEventListener("wheel", function (e) { if (row.scrollWidth > row.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); row.scrollLeft += e.deltaY; } }, { passive: false });
    V.mo = new MutationObserver(function () { pwSoon(); }); V.on = [];
    pwFace(); pwPaint(); pwFit(); try { w.focus(); } catch (e) {}
  }
  // the twin holds still: what comes in by a motion of a stylesheet stands as it ends
  var PW_STILL = "html,body{overflow:hidden!important}*,*::before,*::after{animation-duration:.001s!important;animation-delay:0s!important;animation-iteration-count:1!important;transition:none!important}";
  // ---- this slide: what stands in the room's window, and again soon after anything of it changed (never more than a fifth of the time)
  function pwRoom() { var h = slHost(); return [stage, h && !h.hidden ? h : null, capBox, ink, laser].filter(Boolean); }
  function pwSoon(at) {
    if (!V || (V.t && !at)) return; if (V.t) V.w.clearTimeout(V.t);
    var v = V; v.t = v.w.setTimeout(function () { v.t = 0; if (V === v) pwTwin(); }, at ? 0 : Math.max(40, v.ms * 5));
  }
  function pwTwin() {
    var t1 = performance.now(), L = pwRoom(), b = V.fd.documentElement, i, a;
    if (L.length !== V.on.length || L.some(function (n, j) { return n !== V.on[j]; })) {
      V.mo.disconnect(); V.on = L; var o = { subtree: true, childList: true, attributes: true, characterData: true }; V.mo.observe(root, { attributes: true });
      L.forEach(function (n) { V.mo.observe(n, o); if (n.shadowRoot) { V.mo.observe(n.shadowRoot, o); if (!n._pwSc) { n._pwSc = 1; n.shadowRoot.addEventListener("scroll", function () { pwSoon(); }, true); } } });
    }
    for (i = 0; i < root.attributes.length; i++) { a = root.attributes[i]; if (b.getAttribute(a.name) !== a.value) b.setAttribute(a.name, a.value); }
    for (i = b.attributes.length - 1; i >= 0; i--) if (!root.hasAttribute(b.attributes[i].name)) b.removeAttribute(b.attributes[i].name);
    V.now.put(L, V.fd.body); pwScale(); pwStep(); V.ms = performance.now() - t1;
  }
  function pwRect() { var f = fitOf(), h = V.on[1]; return h && h.hasAttribute && h.hasAttribute("data-pz-read") ? { x: 0, y: 0, w: window.innerWidth, h: window.innerHeight } : { x: f.left, y: f.top, w: SW * f.s, h: SH * f.s }; }
  function pwScale() {
    var r = pwRect(), k = V.hold.clientWidth / r.w, s = V.fr.style; V.hold.style.setProperty("--ar", String(r.w / r.h));
    s.width = window.innerWidth + "px"; s.height = window.innerHeight + "px"; s.transform = "scale(" + k + ") translate(" + -r.x + "px," + -r.y + "px)";
  }
  // the places measured: this slide as large as its room allows, the small ones as many to the row as fit it whole
  function pwFit() {
    if (!V) return; var d = V.d, mid = d.getElementById("pw-mid"), row = d.getElementById("pw-row"), pic = d.getElementById("pw-pic"), r = pwRect(), GAP = 8, n = Math.max(2, Math.floor((row.clientWidth + GAP) / (132 + GAP)));
    row.style.setProperty("--n", String(n)); var c = row.querySelector(".pw-shot"); if (c) row.style.setProperty("--k", String(c.clientWidth / SMALLW));
    V.hold.style.width = ""; mid.style.removeProperty("--now");
    if (V.w.getComputedStyle(mid).display === "grid") {              // side by side: this slide's height is what the window leaves
      var rest = 0; Array.prototype.forEach.call(V.hold.parentNode.children, function (x) { if (x !== V.hold) rest += x.offsetHeight + GAP; }); var most = (mid.clientHeight - rest) * r.w / r.h;
      mid.style.setProperty("--now", Math.max(280, Math.min(mid.clientWidth * .7, most)) + "px");
    }
    pic.style.setProperty("--k", String(pic.clientWidth / SMALLW)); pwScale(); pwSeen(true);
  }
  // ---- the small slides
  function pwDarkApp() { var th = themeWas === null ? root.getAttribute("data-theme") : themeWas; return th ? th === "dark" : !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches); }
  // a slide's small drawing, in this window, out of sight: made from the slide as it is, its live charts by their pages
  function pwSmall(id) {
    var g = id.charAt(0) === "@" ? null : groundOf(id), face = pwDarkApp() ? "dark" : "light", o = { now: true, face: face, ground: g && g.key ? g.a : "" }, n = null;
    if (id.charAt(0) === "@") {
      n = el("div"); brandOn(n); n.style.cssText += ";position:relative;overflow:hidden;width:" + SMALLW + "px;height:" + SMALLW * SH / SW + "px"; var hold = el("div"), sp = specialBox(id.slice(1));
      hold.style.cssText = "position:absolute;left:0;top:0;width:" + SW + "px;height:" + SH + "px;transform-origin:0 0;transform:scale(" + SMALLW / SW + ");font-family:" + FONT; sp.style.position = "absolute"; hold.appendChild(sp); n.appendChild(hold);
      return n;
    }
    // what its pages draw into it waits in `live` until the drawing stands in the page; the canvas may draw it once more (its icons came in): then again
    var live = [], more = function (x) { live.push(x); if (n && n._done) setTimeout(function () { pwLook(id, n); }, 0); };
    o.chart = function (q) { var b = el("div", { class: "pw-live", "data-look": "brand" }); more([b, q]); return b; };
    var dash = R[base(id)].view === "sheet";                               // a dashboard: its view draws the one at the address alone, so its figures are asked for (`pwDash`)
    n = dash ? null : R[id].own && /^slide-/.test(id) && S.slides && S.slides.mini ? S.slides.mini(id.slice(6), SMALLW, o) : null;
    if (dash) {                                                     // the frame of its slide, and its figures in Main's place
      var wr = S.slides.wear({ theme: "" }), m = F.main, box = el("div"), k = SMALLW / SW; box.style.cssText = "position:absolute;overflow:hidden;transform-origin:0 0;left:" + m.x * PX * k + "px;top:" + m.y * PX * k + "px;width:" + m.w * PX + "px;height:" + m.h * PX + "px;transform:scale(" + k + ")";
      n = PORTAL.canvas.mini({ theme: wr.doc, slide: { title: titleOf(id), lead: "", objs: [], own: { num: { hide: 1 } }, bg: o.ground }, colours: wr.colours, files: wr.files }, SMALLW, { now: true, face: face });
      if (n) { n.appendChild(box); live.push(box); n._live = function () { live = live.filter(function (x) { return x.isConnected && !pwDash(id, x, m); }); return live.length; }; }
    }
    if (!g && n && n.firstChild && (R[id].own || dash)) {                     // no ground of its own nor of the show: it stands on the app's face, as in the room
      var sid = /^slide-/.test(id) ? id.slice(6) : "", c = sid ? S.slides.canvas(sid) || {} : {}, w = sid ? S.slides.wear(sid) : { same: true }; if (w.same && !c.bg && !c.pic) n.firstChild.style.background = faceOf(face === "dark").canvas;
    }
    if (n && g && g.key && g.b && n.firstChild) n.firstChild.style.background = g.css;
    if (n && !n._live) n._live = function () { pwCharts(id.slice(6), live.splice(0).filter(function (x) { return x[0].isConnected; }), n); return 0; };
    return n;
  }
  // its live charts, once the drawing stands in the page: under the filters the slide keeps, fitted to their places as on the slide
  function pwCharts(sid, live, n) {
    if (!live.length) return; var C = PORTAL.canvas, tk = C.tokens(S.slides.wear(sid).colours), css = document.getElementById("css-portal"), put = S.slides.charts(sid);
    var gc = n.firstChild ? C.hex(n.firstChild.style.backgroundColor) || "" : "", dk = gc && lum(gc) < 0.2;
    live.forEach(function (x) {
      var b = x[0], q = x[1], sr = b.attachShadow({ mode: "open" }), at = el("div", { class: "pw-at" }); b.setAttribute("data-theme", dk ? "dark" : "light");
      PORTAL.sheets.put(sr, "base", css ? css.textContent : ""); PORTAL.sheets.put(sr, "own", ":host{display:block;position:absolute;inset:0;background:none;" + tk + "}.pw-at{height:100%}"); sr.appendChild(at);
      put(q, at);
    });
  }
  // a dashboard in its slide's small picture: the figures it opens on in the engine's own grid, laid out once at a dashboard's width and scaled into
  // Main by the one rule of a dashboard presented (PORTAL.dashfit)
  function pwDash(id, node, q) {
    var pg = pgAt(id); id = base(id); var e = PORTAL.farWake ? PORTAL.farWake(id) : null, L = e && e.tops ? e.tops(pg && pg.ids) : null, css = document.getElementById("css-portal"), SP = S.pages, rid = id.slice(5);
    if (!L || !L.tiles.length) { if (!L && SP && SP.state && SP.state(rid) === "reading") SP.load(rid); return false; }      // its rows first: asked again while the drawing waits (`pwLook`)
    var b = el("div", { class: "pw-live", "data-look": "brand", "data-theme": pwDarkApp() ? "dark" : "light" }), sr = b.attachShadow({ mode: "open" }), g = el("div", { class: "grid wg-grid" }), lens = {};
    PORTAL.sheets.put(sr, "base", css ? css.textContent : ""); PORTAL.sheets.put(sr, "own", ":host{display:block;position:absolute;inset:0;overflow:hidden;background:none}");
    L.tiles.slice(0, 24).forEach(function (t) { var nd = PORTAL.farNode({ id: t.id, type: "far", from: t.from, std: t.std, kpi: t.kpi, name: t.name }, null, { lenses: lens, dash: true }); if (!nd) return; nd.classList.remove("w3", "w4", "w5", "w6", "w7", "w8", "w12"); nd.classList.add("wg", t.size); g.appendChild(nd); });
    var app = el("div", null, [g]); sr.appendChild(app); if (PORTAL.smallChart) PORTAL.smallChart.dress(b, L.wear); node.textContent = ""; node.appendChild(b);
    PORTAL.dashfit.lay(app, { x: 0, y: 0, w: q.w * PX, h: q.h * PX }); return true;
  }
  function pwAsk(id) {                                              // its drawing made once, each in a task of its own
    if (!V || !id || V.src[id]) return; V.src[id] = { n: null }; var v = V;
    v.line = (v.line || Promise.resolve()).then(function () { return new Promise(function (ok) { setTimeout(ok, 0); }); }).then(function () { var n = null; if (V === v) { try { n = pwSmall(id); } catch (e) { n = null; } if (n) { v.src[id].n = n; pwLook(id, n); } } });
  }
  // it stands in this window, out of sight, until its figures and its page are in; its twin stands wherever it is shown, as it comes
  function pwLook(id, n) {
    var v = V; if (!v || !v.src[id] || v.src[id].n !== n || n._up) return; n._up = true; n._done = false;
    var out = el("div", { class: "pw-room", "aria-hidden": "true", translate: "no" }, [n]), i = 0; document.body.appendChild(out);
    (function look() {
      if (V !== v) { out.remove(); return; } var wait = n._live ? n._live() : 0; pwShow(id); i++;
      if (i < 4 || (i < 60 && (wait || Array.prototype.some.call(n.querySelectorAll(".pw-live"), function (b) { return b.shadowRoot && b.shadowRoot.querySelector(".wg-reading,[data-due]"); })))) v.w.setTimeout(look, i < 4 ? 60 * i : 250);
      else { out.remove(); n._up = false; n._done = true; }
    })();
  }
  function pwShow(id) {
    var n = V.src[id] && V.src[id].n, c = V.small[id]; if (!n) return;
    if (c) c._pics.put([n], c._shot); if (V.next === id) { if (!V.nx) V.nx = twins(V.d, true); V.nx.put([n], V.d.getElementById("pw-pic")); }
  }
  function pwRow(s) {                                               // the row, made again when the slides that play changed
    var D = S.decks, secs = s.map(function (id) { try { return D && D.sec ? D.sec(id) || "" : ""; } catch (e) { return ""; } }), sig = JSON.stringify([s, secs, s.map(nameOf)]); if (sig === V.sig) return; V.sig = sig;
    var row = V.d.getElementById("pw-row"), any = secs.some(Boolean); row.textContent = ""; row.classList.toggle("pw-secs", any); V.small = {}; if (V.io) V.io.disconnect();
    V.io = new V.w.IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { V.io.unobserve(e.target); pwAsk(e.target.getAttribute("data-id")); } }); }, { root: row, rootMargin: "0px 160px" });
    var ct = shownNo(); s.forEach(function (id, i) {
      var j = i + 1; if (secs[i] && secs[i] !== secs[i - 1]) { while (j < s.length && secs[j] === secs[i]) j++; var sc = el("span", { class: "pw-sec", translate: "no" }, [el("b", { text: secs[i] })]); sc.style.gridColumn = i + 1 + " / " + (j + 1); row.appendChild(sc); }
      var shot = el("span", { class: "pw-shot", "aria-hidden": "true", translate: "no" }), nm = nameOf(id), c = el("button", { type: "button", class: "pw-cell", "data-id": id, title: nm }, [shot, el("span", { class: "pw-cn" }, [el("i", { text: String((id === "@cover" ? ct.cover : ct.of[id]) || "") }), " ", el("span", { text: nm, translate: id.charAt(0) === "@" ? null : "no" })])]);
      c.style.gridColumn = String(i + 1); shot.style.aspectRatio = SW + " / " + SH; c._shot = shot; c._pics = V.pics; V.small[id] = c;
      c.addEventListener("click", function (e) { if (e.detail > 0) c.blur(); var k = slides().indexOf(id); if (k === slides().indexOf(now())) pwBlank(false); else if (k >= 0) go(k); });
      row.appendChild(namedAt(c, id)); V.io.observe(c); if (V.src[id]) pwShow(id);
    });
    pwFit();
  }
  function pwSeen(still) {                                          // this one in view, with the one before it where there is room
    var c = V.small[now()], row = V.d.getElementById("pw-row"); if (!c) return; var x = c.offsetLeft, l = row.scrollLeft, W = row.clientWidth;
    if (still || x < l || x + c.offsetWidth > l + W) row.scrollLeft = Math.max(0, x - (W > 3 * c.offsetWidth ? c.offsetWidth + 8 : 0));
  }
  // ---- the words of the window: the slide changed, a second passed, something was pressed
  function pwPut(id, t, hide) { var n = V.d.getElementById(id); if (n._t !== t) { n._t = t; n.textContent = t; } if (hide != null) n.hidden = hide; return n; }
  function pwSay(t) { if (!V) { pzSay(t); return; } V.said = t; clearTimeout(V.saidT); V.saidT = setTimeout(function () { if (V) { V.said = ""; pwPaint(); } }, 5000); pwPaint(); }
  function pwPaint() {
    if (!V) return; var id = now(), s = slides(), i = s.indexOf(id), nx = nextId(), note = noteOf(id), d = V.d, moved = V.id !== id; if (moved) V.said = "";
    pwFace(); pwRow(s); pwPut("c", clock()); pwPut("pw-hour", new Date().toLocaleTimeString(root.lang || "en", { hour: "2-digit", minute: "2-digit" }));
    var ct = shownNo(), no = id === "@cover" ? ct.cover : ct.of[id]; pwPut("k", !no && special ? (ct.last === 1 ? "1 slide" : ct.last + " slides") : "Slide " + (no || "\u2013") + " of " + ct.last); pwPut("t", nameOf(id)); pwPut("x", nx ? nameOf(nx) : "The show ends here"); d.getElementById("x").setAttribute("translate", nx && nx.charAt(0) !== "@" ? "no" : "yes");
    pwPut("n", note || "No notes for this slide.").classList.toggle("none", !note); d.getElementById("n").setAttribute("translate", note ? "no" : "yes"); pwStep();
    pwWord("pw-pause", tHeld ? "Go on" : "Pause the clock"); pwWord("pw-dark", dark ? "Show the slide again" : "Blank the screen");
    var db = d.getElementById("pw-dark"); db.setAttribute("aria-pressed", dark ? "true" : "false"); db.classList.toggle("pz-go", !!dark); V.hold.classList.toggle("pw-off", !!dark);
    pwPut("pw-said", numT ? "Enter goes to slide " + numT : V.said || (dark ? "The audience sees a dark screen." : "The audience sees this slide."));
    
    var z = pwZoom(0); d.getElementById("pw-words").setAttribute("data-size", String(z + 1)); d.getElementById("pw-less").disabled = !z; d.getElementById("pw-more").disabled = z === 4;
    if (V.next !== nx) { V.next = nx; d.getElementById("pw-pic").hidden = !nx; pwPut("pw-nxw", nx ? "Next" : "Last slide"); if (nx) { if (V.src[nx] && V.src[nx].n) pwShow(nx); else { d.getElementById("pw-pic").textContent = ""; pwAsk(nx); } } }
    if (moved) {
      V.id = id; d.getElementById("pw-words").scrollTop = 0; Object.keys(V.small).forEach(function (k) { var o = k === id; V.small[k].classList.toggle("on", o); if (o) V.small[k].setAttribute("aria-current", "true"); else V.small[k].removeAttribute("aria-current"); });
      pwSeen(); pwSoon(true); if (s[i + 2]) pwAsk(s[i + 2]);
    }
  }
  // as a step comes: its note, and whether Back and Next still lead anywhere (a last slide's own steps, a long dashboard's next screenful)
  function pwStep() {
    var t = stepNote(), sc = stepsNow(), h = slHost(), sb = special && stage ? stage.querySelector(".pz-special:not(.pz-out)") : null, app = h && h._pzDash && h._pzDash.long ? dashApp(h) : null; pwPut("s", t, !t);
    V.d.getElementById("p").disabled = slides().indexOf(now()) === 0 && !(sc && sc.at()) && !(app && app.scrollTop > 2);
    V.d.getElementById("q").disabled = !nextId() && slides().indexOf(now()) >= 0 && !(sc && sc.more()) && !(sb && sb._an && sb._an.more()) && !(built && built.shown < built.steps.length) && !(h && h._cvMotion && h._cvMotion()) && !(app && app.scrollTop + app.clientHeight < app.scrollHeight - 2);
  }
  function pwWord(id, t) { var n = V.d.getElementById(id).querySelector("span"); if (n._t !== t) { n._t = t; n.textContent = t; } }
  // ---- the notes' five sizes, kept with the show's own choices on this device
  function pwZoom(by) { var z = Math.max(0, Math.min(4, (show.notes == null ? 1 : show.notes) + by)); if (by) { show.notes = z; showKeep(); } return z; }
  function pwSize(by) { pwZoom(by); pwPaint(); }
  // ---- the clock: one for the notes in the show and for this window
  var tHeld = 0;                                                    // since when it is paused
  function pwPause() { if (tHeld) { t0 += Date.now() - tHeld; tHeld = 0; } else tHeld = Date.now(); paintExtras(); }
  function pwZero() { t0 = Date.now(); if (tHeld) tHeld = t0; paintExtras(); }
  // ---- Blank the screen: the dark ground of the house over all the room sees; the show's bar, asked for by a hand there, stands over it. It
  // goes when it is pressed again, when the show is moved and with this window
  function pwBlank(yes) {
    if (!yes === !dark) return;
    if (dark) { dark.remove(); dark = null; root.removeAttribute("data-pz-dark"); }
    else { dark = el("div", { class: "pz-dark", id: "pz-dark" }); dark.style.background = faceOf(true).canvas || "#000"; dark._id = now(); document.body.appendChild(dark); root.setAttribute("data-pz-dark", ""); if (bar) bar.rest(); }
    playAt = Date.now(); pwPaint();
  }
  // ---- a slide by its number, as the count counts ("3 / 17"): digits, then Enter, in the show or in this window. -> whether the key was taken
  function numKey(e, say) {
    if (e.altKey || e.ctrlKey || e.metaKey) return false;
    if (/^[0-9]$/.test(e.key)) { numT = (numT + e.key).slice(-4); clearTimeout(numC); numC = setTimeout(numGone, 5000); if (V) pwPaint(); return true; }
    if (!numT) return false;
    var n = +numT, s = slides(); if (e.key === "Shift") return false; if (e.key === "Escape") { numGone(); numE = Date.now(); return true; } if (e.key === "Backspace") { numT = numT.slice(0, -1); if (V) pwPaint(); return true; } numGone();
    if (e.key !== "Enter") return false;
    var ct = shownNo(), i = ct.cover && n === ct.cover ? 0 : s.findIndex(function (x) { return n > 0 && ct.of[x] === n; });      // the number the slide shows (step PS1)
    if (i < 0) say("There is no slide " + n + ". The last one is " + ct.last + ".");
    else if (s.indexOf(now()) === i) pwBlank(false); else go(i);
    return true;
  }
  var numE = 0;                                                      // when Escape cleared a typed number: the full screen the browser ends with the same key does not end the show (step PS1)
  function numGone() { clearTimeout(numC); numT = ""; if (V) pwPaint(); }
  function pwKey(e) {
    var onB = e.target && e.target.closest && e.target.closest("button"), k = e.key; if ((e.ctrlKey || e.metaKey) && /^a$/i.test(k)) e.preventDefault(); if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (numKey(e, pwSay)) { e.preventDefault(); return; }
    if (k === "ArrowRight" || k === "PageDown" || (k === " " && !onB)) { e.preventDefault(); step(1); } else if (k === "ArrowLeft" || k === "PageUp") { e.preventDefault(); step(-1); }
  }
