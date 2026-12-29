/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: COVER, current, downloadsReady, el, HOSTED, hosts, icon, isPage, label, LABELS, labels, labelStamp, labelSubs, mounted, pagesOnly, providers,
  ROUTES, SET, tellLabels, used, VIEWS
set by bar.js: current. Why: current says which view shows. A page that does not show is sometimes drawn ahead (PORTAL.shell.mount: the home, a page
  whose charts another one asks for), and bar.js puts back the view that was there before the drawing. Whoever takes one of the two out decides who
  keeps the view that shows, and gives mount a way to draw without changing it.
set by views.js: current. Why: every change of page ends in show() of views.js, which writes here which view shows now. Whoever takes one of the two
  out decides whether the name moves to views.js, the one that truly changes it, or head.js offers a way to say it.
set by slides.js: labels. Why: another tab changed the name of a page or a tile, and slides.js, which joins what the tabs keep, takes all the names as
  joined. Whoever takes one of the two out has head.js hand over its own way to take them, together with labelStamp.
set by slides.js: labelStamp. Why: the time the names were last changed comes in with them from another tab. It decides whether names from the shared
  database are newer, so whoever takes one of the two out keeps it in one act with labels.
*/
// The shell: the bar on top and the router underneath. It never leaves this page: every view is part of this
// one file, and moving between them only changes the #name at the end of the address.
(function () {
  var HOSTED = !!(window.claude && window.claude.use);          // inside a Claude artifact
  var downloadsReady = HOSTED ? window.claude.use("downloads").catch(function () { return null; }) : Promise.resolve(null);
  var NS = "http://www.w3.org/2000/svg";
  var VIEWS = { home: "css-portal", sheet: "css-portal", data: "css-portal" };
  // Where each address lives, and the trail shown in the bar. Anything not listed belongs to the front page.
  var ROUTES = {
    home: { view: "home", trail: [] }
  };
  // The front page's sections and the pages their tiles lead to are named in data/sections.json (block sx-data): the bar's
  // trail takes those names, so another company's sections and pages are named by its file, not by this code. A section
  // the file adds that this code does not know is a section of the front page too.
  (function () {
    var sx = null; try { sx = JSON.parse(document.getElementById("sx-data").textContent || "{}").sections; } catch (e) {}
    var named = {};
    (sx || []).forEach(function (s) {
      if (!s || !s.id || !s.name || s.id === "home") return;
      named[s.id] = s.name;
      if (!ROUTES[s.id]) ROUTES[s.id] = { view: "home", trail: [[s.id, s.name]] };
      (s.tiles || []).forEach(function (t) { if (t.page && t.trail && ROUTES[t.page]) named[t.page] = t.trail; });
    });
    Object.keys(ROUTES).forEach(function (id) { ROUTES[id].trail = ROUTES[id].trail.map(function (c) { return named[c[0]] ? [c[0], named[c[0]]] : c; }); });
  })();
  var hosts = {}, mounted = {}, providers = {}, used = {}, current = null;
  function isPage(h) { return ROUTES[h] && ROUTES[h].view !== "home" && ROUTES[h].view !== "data"; }      // a data source's own page is no page to present or download (step DA3a)
  // the list of pages the show and Download hold is made by the presentation from every route as it starts (present/deck.js): an address
  // that is no page (a data source's own, made with the shell or as it begins) is taken out of it by the one rule, isPage (step DA3c4d)
  function pagesOnly() { var P = PORTAL.shell.present; if (P && P.page) Object.keys(ROUTES).forEach(function (r) { if (ROUTES[r].view !== "home" && !isPage(r)) P.page(r, false); }); }
  // A file downloaded with some pages chosen carries `data-pages="a,b,c"`: it holds those pages only, in that order, and
  // has no front page; it opens on the first of them.
  // (a slide of one's own that the file carries is one of its pages too, plan step S12d: its address is made further down, from the file's
  // own list of slides, so it is known here by that list; before, a file of a presentation's slides held no page at all)
  var SET_OWN = {}; try { if (document.documentElement.hasAttribute("data-pages")) (JSON.parse(document.getElementById("fp-data").textContent || "{}").slides || []).forEach(function (x) { if (x && /^[a-z0-9]{4,12}$/.test(String(x.id))) SET_OWN["slide-" + x.id] = 1; }); } catch (e) {}
  var SET = (document.documentElement.getAttribute("data-pages") || "").split(",").filter(function (id) { return isPage(id) || SET_OWN[id] === 1; }); if (!SET.length) SET = null;
  // ...and what the person who downloaded it wrote for its cover: title, presenter, date
  var COVER = null; try { COVER = SET ? JSON.parse(document.documentElement.getAttribute("data-cover") || "null") : null; } catch (e) {}
  // ---- names the owner can change: a page's name (in the trail and the organizer) and a tile's name and
  // text. Kept in this browser and, in the published link, in its database for everyone (pages/labels).
  var labels = {}, labelStamp = "", labelDb = null, labelEdit = !HOSTED, labelSubs = [];
  try { var keptL = JSON.parse(localStorage.getItem("portal-labels") || "null"); if (keptL && keptL.labels) { labels = keptL.labels; labelStamp = keptL.updated || ""; } } catch (e) {}
  function label(id, key, fallback) { var l = labels[id]; return l && l[key] ? l[key] : fallback; }
  function tellLabels() { labelSubs.forEach(function (f) { try { f(); } catch (e) {} }); }
  var LABELS = {
    get: label, canEdit: function () { return labelEdit && !(PORTAL.shell.viewer && PORTAL.shell.viewer()); }, listen: function (f) { labelSubs.push(f); },
    set: function (id, key, value, fallback) {                      // an empty name, or the built-in one, means "as built"
      value = String(value == null ? "" : value).trim(); var l = labels[id] || (labels[id] = {});
      if (!value || value === fallback) delete l[key]; else l[key] = value;
      if (!Object.keys(l).length) delete labels[id];
    },
    save: function () {
      labelStamp = new Date().toISOString();
      try { localStorage.setItem("portal-labels", JSON.stringify({ labels: labels, updated: labelStamp })); } catch (e) {}
      if (labelDb && labelEdit) labelDb.doc("pages/labels").set({ json: JSON.stringify(labels), updated: labelStamp }).then(function () {}, function () {});
      tellLabels();
    }
  };
  if (HOSTED) {
    window.claude.use("db").then(function (d) {
      if (!d) return null;
      labelDb = d;
      d.doc("pages/labels").onSnapshot(function (sn) {
        if (!sn || !sn.exists) return;
        var v = sn.data(); if (!v || !v.json || !(v.updated > labelStamp)) return;
        try { labels = JSON.parse(v.json) || {}; labelStamp = v.updated; tellLabels(); } catch (e) {}
      }, function () {});
      return window.claude.use("user");
    }).then(function (u) { return u ? u.canEdit() : false; }).then(function (ok) { labelEdit = !!ok; tellLabels(); }, function () {});
  }

  function el(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    for (k in attrs || {}) { if (k === "text") e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function icon(paths) {
    var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    paths.forEach(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); });
    return s;
  }

  // ---- one divider, everywhere (step N6; the owner's observations 80 and 87, the mock's sections 8 and 14): a thin line between two
  // sides of a place that is dragged to size one of them. PORTAL.divider(o) owes nothing to slides or KPIs: a place hands it
  //   o.name     what it is remembered under on this device (portal.dividers, { <name>: { w, away } }: LOCAL in workspace.js)
  //   o.side     "before" (the side sized stands before the line: dragged right it widens) or "after" (dragged left it widens)
  //   o.now()    the side's width as it stands (the default is the place's own, so nothing set leaves today's look exactly)
  //   o.min, o.max   numbers or functions: the least and the most it may be
  //   o.away     the side may be put away: dragged well under its least (or Home) it goes, and o.apply(null, true) is told so
  //   o.apply(w, away)   lays the width out (w null: the default); called live while dragged, by the keys and once as it is made
  //   o.label    what a screen reader calls it
  // -> { el, width(), set(w, away), reset() }. The line shows its grip under the pointer ("Drag · double click: default") and turns
  // the brand colour while dragged; the arrows move it 16 pixels (Shift 64), Home and End to its least and most, Enter gives the
  // default; a double click gives the default; a touch drag works. Its look is the block "one divider" in shell.css, taken into a
  // view's shadow root when it stands in one (adopt). A new divider goes through it, never a line of its own.
  PORTAL.divider = (function () {
    var KEY = "portal.dividers";
    function all() { try { var v = JSON.parse(localStorage.getItem(KEY) || "{}"); return v && typeof v === "object" && !Array.isArray(v) ? v : {}; } catch (e) { return {}; } }
    function keep(name, v) { var a = all(); if (v) a[name] = v; else delete a[name]; try { if (Object.keys(a).length) localStorage.setItem(KEY, JSON.stringify(a)); else localStorage.removeItem(KEY); } catch (e) {} }
    function kept(name) { var v = all()[name]; if (!v || typeof v !== "object") return null; var w = +v.w; return { w: isFinite(w) && w > 0 ? Math.round(w) : null, away: !!v.away }; }
    function adopt(node) {
      var r = node.getRootNode && node.getRootNode();
      if (!r || typeof ShadowRoot === "undefined" || !(r instanceof ShadowRoot) || PORTAL.sheets.get(r, "dvd") != null) return;
      var css = "";
      try { Array.prototype.forEach.call(document.styleSheets, function (sh) { try { Array.prototype.forEach.call(sh.cssRules || [], function (x) { if (/\.dvd/.test(x.cssText.slice(0, 300))) css += x.cssText + "\n"; }); } catch (e) {} }); } catch (e) {}
      PORTAL.sheets.put(r, "dvd", css);                                // a shared sheet of the root (plan step PF7)
    }
    function make(o) {
      var num = function (v, d) { v = typeof v === "function" ? v() : v; return isFinite(+v) ? +v : d; };
      var before = o.side === "before";
      var line = el("div", { class: "dvd" + (before ? " dvd-b" : " dvd-a"), role: "separator", tabindex: "0", "aria-orientation": "vertical", "aria-label": o.label || "Divider", "data-dvd": o.name }, [el("b", { class: "dvd-grip", "aria-hidden": "true" }), el("span", { class: "dvd-tip", "aria-hidden": "true", text: "Drag · double click: default" })]);
      var st = kept(o.name) || { w: null, away: false };
      function lo() { return Math.round(num(o.min, 0)); }
      function hi() { return Math.max(lo(), Math.round(num(o.max, 4000))); }
      function clamp(w) { return Math.max(lo(), Math.min(hi(), Math.round(w))); }
      function width() { return st.away ? 0 : st.w != null ? clamp(st.w) : Math.round(num(o.now, lo())); }
      function aria() { var w = width(); line.setAttribute("aria-valuemin", String(o.away ? 0 : lo())); line.setAttribute("aria-valuemax", String(hi())); line.setAttribute("aria-valuenow", String(w)); }
      function lay() { o.apply(st.away ? null : st.w != null ? clamp(st.w) : null, st.away); aria(); adopt(line); }
      function set(w, away, save) {
        st = away && o.away ? { w: st.w, away: true } : { w: w == null ? null : clamp(w), away: false };
        lay(); if (save !== false) keep(o.name, st.w != null || st.away ? { w: st.w, away: st.away ? 1 : 0 } : null);
      }
      function reset() { set(null, false); }
      // the pointer: from where it was pressed, the side widened or narrowed by as much; well under its least it is put away
      line.addEventListener("pointerdown", function (e) {
        if (e.button !== 0) return; e.preventDefault(); line.focus({ preventScroll: true });
        var x0 = e.clientX, w0 = width(), was = { w: st.w, away: st.away }, moved = false, raf = 0, last = null;
        try { line.setPointerCapture(e.pointerId); } catch (x) {}
        line.classList.add("on"); document.documentElement.classList.add("dvd-drag");
        function go(ev) {
          var dx = ev.clientX - x0; if (!moved && Math.abs(dx) < 2) return; moved = true;
          var w = w0 + (before ? dx : -dx); last = w;
          if (raf) return; raf = requestAnimationFrame(function () { raf = 0; if (o.away && last < lo() * 0.55) set(null, true, false); else set(last, false, false); });
        }
        function end(ev) {
          line.removeEventListener("pointermove", go); line.removeEventListener("pointerup", end); line.removeEventListener("pointercancel", end); line.removeEventListener("lostpointercapture", end);
          if (raf) { cancelAnimationFrame(raf); raf = 0; if (last != null) { if (o.away && last < lo() * 0.55) set(null, true, false); else set(last, false, false); } }
          line.classList.remove("on"); document.documentElement.classList.remove("dvd-drag");
          if (ev && ev.type === "pointercancel") { st = was; lay(); return; }
          if (moved) keep(o.name, st.w != null || st.away ? { w: st.w, away: st.away ? 1 : 0 } : null);
        }
        line.addEventListener("pointermove", go); line.addEventListener("pointerup", end); line.addEventListener("pointercancel", end); line.addEventListener("lostpointercapture", end);
      });
      line.addEventListener("dblclick", function (e) { e.preventDefault(); reset(); });
      line.addEventListener("keydown", function (e) {
        var k = e.key, step = e.shiftKey ? 64 : 16, w = width();
        if (k === "ArrowLeft" || k === "ArrowRight") { var grow = (k === "ArrowRight") === before; if (st.away && grow) set(lo()); else if (!grow && o.away && w <= lo()) set(null, true); else set(w + (grow ? step : -step)); }
        else if (k === "Home") { if (o.away) set(null, true); else set(lo()); }
        else if (k === "End") set(hi());
        else if (k === "Enter" || k === " ") reset();
        else return;
        e.preventDefault(); e.stopPropagation();
      });
      adopt(line); lay();
      return { el: line, width: width, set: set, reset: reset, away: function () { return st.away; }, adopt: function () { adopt(line); } };
    }
    make.kept = kept;
    return make;
  })();

  // ---- one side panel, everywhere (step AS1; the owner's observations 289 and 291: "Right pane: make it the same as the slides right
  // pane and the Ask [Madav] right pane, same design"). PORTAL.sidePane(o) gives a panel docked beside a page (the assistant's, the
  // front page's "Your front page" and "The band") what the slides' right pane has: its card is the class `fl-pane` and its head
  // `fl-ph` (shell.css, "the floating pane"); its width is the app's one divider at its left edge, each panel its own (o.name, kept on
  // this device), from o.min (its width as it always was) to half the window, written to the root as o.prop (the page makes room by it).
  //   o.pane  the panel (an element with `fl-pane`)   o.name  the divider's name   o.prop  the width variable   o.min  pixels
  //   o.host  where the divider and the variable stand (the slides' editing screen; the page's body and root when left out)
  //   o.label  what a screen reader calls it   o.then(w)  told each width laid out (the editing screen lays its room out again)
  // -> { el: the divider, width(), shown(on), drop() }. The divider shows only while the panel does; a phone has none (shell.css).
  PORTAL.sidePane = function (o) {
    var R = o.host || document.documentElement, min = o.min || 380, DV = PORTAL.divider;
    if (o.pane) o.pane.classList.add("fl-pane");
    var dv = DV ? DV({ name: o.name, side: "after", label: o.label || "Width of the panel", now: function () { return min; }, min: min, max: function () { return Math.max(min, Math.round(window.innerWidth / 2)); },
      apply: function (w) { R.style.setProperty(o.prop, (w || min) + "px"); if (o.then) o.then(w || min); } }) : null;
    if (dv) { dv.el.classList.add("fl-dv"); dv.el.id = o.name + "-dv"; if (!o.host) { dv.el.hidden = true; document.body.appendChild(dv.el); } }
    return { el: dv ? dv.el : null, width: function () { return dv ? dv.width() : min; },
      shown: function (on) { if (dv) dv.el.hidden = !on; },
      drop: function () { if (dv) dv.el.remove(); R.style.removeProperty(o.prop); } };
  };

  // ---- a phone's navigation (observation 367, the owner: "what you're building should align with [tablet] also"; chosen "Touch screen to
  // 1366"): a phone (640 and narrower), or a screen worked by a finger up to 1366 wide (a tablet, portrait and landscape; never a laptop
  // with a mouse) takes the phone's way about the app: the bar with its three lines and sheet, the tab bar, pages that slide, large
  // titles and glass, the touch feel. Its pages keep their own layout at their width (a tablet's tiles). The stylesheets write the same
  // query (shell.css, "a phone's navigation")
  PORTAL.phoneNav = window.matchMedia ? window.matchMedia("(max-width:640px), (pointer:coarse) and (hover:none) and (max-width:1366px)") : null;
  // ---- a tablet (observation 444, chosen "Tools on the bar"; it narrows observation 367 for the page's tools): the phone's navigation
  // wider than a phone (641 to 1366, worked by a finger). There the page's own tools stand where a computer has them (`PORTAL.barplan`'s
  // `tablet`); a phone (640 and narrower) and a computer unchanged. One rule for every place that asks
  PORTAL.tabletNav = window.matchMedia ? window.matchMedia("(min-width:641px) and (pointer:coarse) and (hover:none) and (max-width:1366px)") : null;
  // ---- a pop-up in the middle, the page behind still (observation 455, chosen "Centred, page still"; first given to the band's panel on a
  // tablet, observation 454): PORTAL.popMid(card) stands the card in the middle of what the screen shows (above a keyboard: the visual
  // viewport), as wide as the tablet's sheet at most, scrolling inside itself when longer than the screen; while it stands the page
  // behind does not move: no scroll, no bounce, no shift (`html.pop-still`, a finger's or the wheel's move outside a part of the card
  // that scrolls is not taken). Its look is shell.css's block "a pop-up in the middle". One rule for every pop-up that asks for it.
  //   o.stay  the card keeps its own place (a window in its veil, a phone's window from the foot, a menu under its key): only the page
  //           behind holds still and the card scrolls itself; a window's veil is laid over what the screen shows (above a keyboard)
  // -> { release() }: the card back to its own place, the page free again (when the last one goes)
  // Every pop-up of the app is given it by itself (observation 455, "reviewed across the application"): a window (`.pz-back`), the
  // Colours and icon windows, Actions and decisions (`.ac-box`), Settings and the bar's menus (`body > .menu`) and a phone's
  // sheet (`.bm-sheet`) hold the page still while they show, each in its own place; on a tablet Actions and decisions and
  // Settings stand in the middle (`MID`). The side panels docked beside a page (Ask Madav, Your front page) are work panels: the page
  // stays free beside them (observation 451, "Work panels stay"), but Ask Madav, a sheet over the page on a phone, holds it still
  // there; the band's panel on a tablet asks for it itself (views/home.js).
  PORTAL.popMid = (function () {
    var held = 0, DE = document.documentElement;
    function scrolls(n, card) { for (; n && n !== card.parentNode; n = n.parentNode || n.host) { if (n.nodeType !== 1) continue; var cs = getComputedStyle(n); if ((/(auto|scroll)/.test(cs.overflowY) && n.scrollHeight > n.clientHeight + 1) || (/(auto|scroll)/.test(cs.overflowX) && n.scrollWidth > n.clientWidth + 1)) return true; } return false; }
    function stop(ev) { var cs = PORTAL.popMid.cards, t = ev.composedPath ? ev.composedPath()[0] : ev.target; for (var i = 0; i < cs.length; i++) if ((cs[i].contains(ev.target) || (ev.composedPath && ev.composedPath().indexOf(cs[i]) >= 0)) && scrolls(t, cs[i])) return; if (ev.cancelable) ev.preventDefault(); }
    function hold(on) {
      held += on ? 1 : -1; if (held < 0) held = 0;
      if (on && held === 1) { DE.classList.toggle("pop-gut", window.innerWidth > DE.clientWidth); DE.classList.add("pop-still"); document.addEventListener("touchmove", stop, { passive: false }); document.addEventListener("wheel", stop, { passive: false }); }
      if (!on && !held) { DE.classList.remove("pop-still", "pop-gut"); document.removeEventListener("touchmove", stop); document.removeEventListener("wheel", stop); }
    }
    function make(card, o) {
      var vv = window.visualViewport, gone = false, cls = o && o.stay ? "pop-hold" : "pop-mid";
      function fit() { card.style.setProperty("--pm-top", (vv ? vv.offsetTop : 0) + "px"); card.style.setProperty("--pm-h", (vv ? vv.height : window.innerHeight) + "px"); }
      card.classList.add(cls); make.cards.push(card); fit(); hold(true);
      if (vv) { vv.addEventListener("resize", fit); vv.addEventListener("scroll", fit); } else window.addEventListener("resize", fit);
      return { release: function () { if (gone) return; gone = true; card.classList.remove(cls); card.style.removeProperty("--pm-top"); card.style.removeProperty("--pm-h");
        var i = make.cards.indexOf(card); if (i >= 0) make.cards.splice(i, 1);
        if (vv) { vv.removeEventListener("resize", fit); vv.removeEventListener("scroll", fit); } else window.removeEventListener("resize", fit); hold(false); } };
    }
    make.cards = [];
    // every pop-up by itself: given the rule while it shows, let go as it goes (taken out, hidden or shut)
    var POPS = ".pz-back, .ac-box, body > .menu, .bm-sheet, dialog.cw, dialog.icp, .as-pane", MID = ".ac-box, .menu.set", auto = [];
    var PH = window.matchMedia ? window.matchMedia("(max-width:640px)") : null;      // Ask Madav is a work panel beside the page, but a sheet over it on a phone
    function mid(n) { return !!(PORTAL.tabletNav && PORTAL.tabletNav.matches && n.matches(MID)); }
    function shown(n) { return n.isConnected && !n.hidden && (n.tagName !== "DIALOG" || n.open) && n.getClientRects().length > 0 && (!n.classList.contains("as-pane") || !!(PH && PH.matches)); }
    function sync() {
      var now = Array.prototype.slice.call(document.querySelectorAll(POPS)).concat(PORTAL.win ? PORTAL.win.views() : []).filter(shown);      // a window in a view's own root too
      auto = auto.filter(function (e) { if (now.indexOf(e.n) >= 0 && e.mid === mid(e.n)) return true; e.h.release(); return false; });
      now.forEach(function (n) { if (auto.some(function (e) { return e.n === n; })) return; var m = mid(n); auto.push({ n: n, mid: m, h: make(n, { stay: !m }) }); });
    }
    make.sync = sync;
    function start() {
      if (!window.MutationObserver) return; var M = new MutationObserver(sync);
      M.observe(document.body, { childList: true }); M.observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ["hidden", "open"] });
      [PORTAL.tabletNav, PH].forEach(function (q) { if (q && q.addEventListener) q.addEventListener("change", sync); });
    }
    if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
    return make;
  })();
  // ---- one sheet from below on a phone (observation 356, steps PHN1 and PHN2; chosen "Sheet from below" and "One Filters sheet"; in
  // the house's own objects and tokens alone): PORTAL.phoneSheet(o) slides up the one side panel's card (step AS1,
  // `fl-pane`, its head `fl-ph`) from the bottom, 8 px from the edges and above the home bar, over a veil: its grabber, its head (a ‹
  // when `o.back` is given, its name, its ×) and `o.body`. Dragged down by the grabber or the head past a third of its height, Escape,
  // the × or a tap on the veil shut it (`o.shut()` is told); Tab stays inside. It stands in the document, so its look is shell.css's
  // block "the phone's menu" (`.bm-*`) alone, also for a page's view that opens one (its Filters). The bar's menu and a page's Filters
  // use it; a new sheet on a phone goes through it, never a sheet of its own. `quiet()` takes it away without telling (a redraw).
  //   o.id  o.name  o.label (a screen reader's name)  o.body (an element)  o.back() (optional)  o.shut()
  // -> { el, shut(), quiet() }
  PORTAL.phoneSheet = function (o) {
    var host = document.body, x = el("button", { class: "ib", type: "button", "aria-label": "Close", title: "Close" }, [icon(["M6 6l12 12", "M18 6L6 18"])]);
    // a back key at the head's left always (observation 371: "always add a back arrow with the house theme tile format"): it takes the
    // sheet's own way back where it has one (`o.back`, a list back to its rows), else shuts the sheet, back to the screen it came from
    var bk = el("button", { class: "ib bm-back", type: "button", "aria-label": "Back", title: "Back" }, [icon(["M15 6l-6 6 6 6"])]);
    var head = el("div", { class: "fl-ph bm-ph" }, [bk, el("span", { class: "fl-pn", text: o.name || "" }), x]);
    var veil = el("div", { class: "bm-veil", "aria-hidden": "true" }), body = el("div", { class: "bm-body" }, [o.body]);
    var card = el("div", { class: "fl-pane bm-sheet", role: "dialog", "aria-modal": "true", "aria-label": o.label || o.name || "" }, [el("span", { class: "bm-grab", "aria-hidden": "true" }), head, body]);
    if (o.id) card.id = o.id;
    var gone = false;
    // Escape shuts it wherever the focus is (on a touch screen nothing inside takes the focus when it opens)
    function esc(ev) { if (ev.key === "Escape" && !gone) { ev.preventDefault(); ev.stopPropagation(); shut(); } }
    function off() { gone = true; document.removeEventListener("keydown", esc, true); veil.remove(); card.remove(); if (PORTAL.away) PORTAL.away.done(card); }
    function shut() { if (gone) return; off(); if (o.shut) o.shut(); }
    veil.addEventListener("click", function (ev) { ev.stopPropagation(); shut(); });
    x.addEventListener("click", function (ev) { ev.stopPropagation(); shut(); });
    bk.addEventListener("click", function (ev) { ev.stopPropagation(); if (o.back) o.back(); else shut(); });
    card.addEventListener("click", function (ev) { ev.stopPropagation(); });
    // swiped down by its grabber or its head (the one swipe, below)
    PORTAL.phoneSheet.swipe(card, function (t) { return t === card.firstChild || head.contains(t); }, { shut: shut });
    card.addEventListener("keydown", function (ev) {
      if (ev.key !== "Tab") return;
      var f = Array.prototype.filter.call(card.querySelectorAll("button:not(:disabled), input"), function (b) { return b.offsetParent; }); if (!f.length) return;
      var at = (card.getRootNode ? card.getRootNode() : document).activeElement;
      if (ev.shiftKey && at === f[0]) { ev.preventDefault(); f[f.length - 1].focus(); }
      else if (!ev.shiftKey && at === f[f.length - 1]) { ev.preventDefault(); f[0].focus(); }
    });
    host.appendChild(veil); host.appendChild(card); document.addEventListener("keydown", esc, true);
    if (PORTAL.away) PORTAL.away.open(card, { by: o.by, shut: shut });      // a tap outside it, the veil included, or on another key shuts it (observation 451)
    return { el: card, shut: shut, quiet: off };
  };
  // PORTAL.phoneSheet.swipe(card, grip, o): the one swipe of whatever rises from the foot on a phone (a sheet, a window, the editing
  // screen's Properties). A press where `grip(target)` says yes (never on a button, a field or a link) and a drag: the card follows the
  // finger down (pulled up it gives a little and resists, as a phone's sheet does); let go past a third of its own height, or flicked
  // down fast (observation 365, "Touch feel": a quick flick shuts it), it slides away and `o.shut()` is asked; else it springs back
  // (`--spring-t`, `--spring-ease`: the owner's exception to HT5 on a phone). `o.drop(d, t, v)` takes the release instead where a
  // place has more to do (the Properties sheet pulled up or let down; `t` what was pressed, so a press that does not move is a tap; `v`
  // the speed, points a millisecond, down positive); `o.move(d)` the following.
  //   o: { shut(), drop(d, t, v), move(d) }
  // a phone's browser lights a pressed key (:active) only once the page listens to touches: the keys' press (observation 365)
  document.addEventListener("touchstart", function () {}, { passive: true });
  PORTAL.phoneSheet.FLICK = 0.5;      // points a millisecond: a release at least this fast downwards is a flick
  PORTAL.phoneSheet.swipe = function (card, grip, o) {
    var y0 = null, t0 = null, last = null, v = 0;
    function settle() { card.classList.add("bm-settle"); card.style.translate = ""; setTimeout(function () { card.classList.remove("bm-settle"); }, 420); }
    function away() {      // it slides on down out of sight, then shuts by its own way
      card.classList.add("bm-away"); card.style.translate = "0 " + (card.offsetHeight + 24) + "px";
      setTimeout(function () { card.classList.remove("bm-away"); card.style.translate = ""; o.shut(); }, 200);
    }
    card.addEventListener("pointerdown", function (ev) {
      var t = ev.target; if (ev.button > 0 || (t.closest && t.closest("button, input, select, textarea, a, [role=tab], [contenteditable]")) || !grip(t)) return;
      ev.preventDefault(); y0 = ev.clientY; t0 = t; last = { y: ev.clientY, at: ev.timeStamp }; v = 0; card.classList.add("bm-drag");      // nothing of the card is selected by the drag (a selection pressed again is dragged by the browser)
      try { card.setPointerCapture(ev.pointerId); } catch (e) {}
    });
    card.addEventListener("pointermove", function (ev) {
      if (y0 === null) return; var d = ev.clientY - y0, dt = ev.timeStamp - last.at;
      if (dt > 0) { v = 0.6 * ((ev.clientY - last.y) / dt) + 0.4 * v; last = { y: ev.clientY, at: ev.timeStamp }; }
      if (o.move) o.move(d); else card.style.translate = "0 " + (d >= 0 ? d : -Math.min(24, 2 * Math.sqrt(-d))) + "px";
    });
    function drop(ev) {
      if (y0 === null) return; var d = ev.type === "pointercancel" ? 0 : ev.clientY - y0; y0 = null; card.classList.remove("bm-drag");
      if (last && ev.timeStamp - last.at > 80) v = 0;      // held still before letting go: no flick
      if (o.drop) { card.style.translate = ""; o.drop(d, t0, v); } else if (d > card.offsetHeight / 3 || (d > 12 && v >= PORTAL.phoneSheet.FLICK)) away(); else settle();
    }
    card.addEventListener("pointerup", drop); card.addEventListener("pointercancel", drop);
  };
  // PORTAL.phoneSheet.grab(card, o): the sheet's grabber on a card that is not a sheet (a window, the editing screen's Properties): it
  // stands over the card's top, out of its layout (a window's rows are a grid), put back whenever the card's own code draws it again;
  // a drag by it or by the card's head (`o.head`, a selector) is the one swipe. On a phone alone (640 and narrower).
  //   o: { head, shut(), drop(d, t), move(d) }  -> the grabber
  PORTAL.phoneSheet.grab = function (card, o) {
    var g = card.querySelector(":scope > .bm-wgrab"); if (g) return g;
    g = el("span", { class: "bm-wgrab", "aria-hidden": "true" }); card.insertBefore(g, card.firstChild);
    new MutationObserver(function () { if (g.parentNode !== card && card.isConnected) card.insertBefore(g, card.firstChild); }).observe(card, { childList: true });
    PORTAL.phoneSheet.swipe(card, function (t) { if (!g.offsetParent) return false; return t === g || !!(o.head && t.closest && t.closest(o.head) && card.contains(t.closest(o.head))); }, o);
    return g;
  };
  // windows on a phone (observation 359 (b), chosen "Add grabber and swipe"): every window that rises from the foot (`.pz-back`'s card,
  // Actions and decisions `.ac-box`, Settings `.menu.set`) takes the grabber, and a swipe down shuts it by its own way: its
  // Close, else Escape, which every window answers (each keeps its × and its own shutting code)
  PORTAL.phoneSheet.look = (function () {
    var PH = window.matchMedia ? window.matchMedia("(max-width:640px)") : null;
    function shutOf(card) {
      var own = card.querySelector(":scope > .pz-top > .pz-x"); if (own) { own.click(); return; }      // a window of the one maker (PORTAL.win.open)
      var x = Array.prototype.filter.call(card.querySelectorAll("button"), function (b) { return /^close$/i.test((b.getAttribute("aria-label") || b.title || b.textContent || "").trim()) && b.offsetParent; })[0];
      if (x) x.click(); else document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }));
    }
    function take(n) {
      var card = n.classList.contains("pz-back") ? n.querySelector(":scope > .pz-card") : n;
      if (card) PORTAL.phoneSheet.grab(card, { head: ".pz-top, .ac-head, .hd", shut: function () { shutOf(card); } });
    }
    // a back key at every window's head on a phone and a tablet (observation 371, chosen "Back arrow always takes back to the previous
    // screen from where it was navigated from"): it shuts the window by its own way and, where a key of a sheet opened it, opens that
    // sheet again (`PORTAL.phoneSheet.from`, set by the key a moment before); put back when the window draws its head again
    function backOf(n) {
      var card = n.classList.contains("pz-back") ? n.querySelector(":scope > .pz-card") : n; if (!card || card._back) return;
      var F = PORTAL.phoneSheet.from; card._from = F && Date.now() - F.at < 2000 ? F.fn : null; PORTAL.phoneSheet.from = null;
      var b = el("button", { class: "ib bm-back win-back", type: "button", "aria-label": "Back", title: "Back" }, [icon(["M15 6l-6 6 6 6"])]); card._back = b;
      b.addEventListener("click", function (ev) { ev.stopPropagation(); var from = card._from; shutOf(card); if (from) setTimeout(from, 0); });
      function put() { var hd = card.querySelector(".pz-top, .ac-head, .hd"); if (hd && b.parentNode !== hd) hd.insertBefore(b, hd.firstChild); }
      put(); new MutationObserver(put).observe(card, { childList: true, subtree: true });
    }
    function look(n) {
      if (n.nodeType !== 1 || !n.matches(".pz-back, .ac-box, .menu.set")) return;
      if (!PH || PH.matches) take(n);
      if (PORTAL.phoneNav && PORTAL.phoneNav.matches) backOf(n);
    }
    function start() { new MutationObserver(function (ms) { ms.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, look); }); }).observe(document.body, { childList: true }); }
    if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
    return look;      // asked by PORTAL.win for a window that stands in a view's own root
  })();
  // PORTAL.phoneSheet.key(src, o): a key of a sheet for a button that stands hidden on a phone (the bar's, a tile's head's, the show's):
  // its icon (the button's own drawing, else `o.icon`), its name under it (a pill's "Measure: Amount", else its own name, never the
  // sentence after it), lit when the button is, its count kept; a press shuts the sheet (`o.shut`) and presses the button itself
  //   o: { shut(), icon (an element), mine (a class), back() (opens this sheet again: the way back of a window the key opens) }  -> the key (`.bm-t`, `data-for` the button's id)
  PORTAL.phoneSheet.key = function (src, o) {
    o = o || {};
    var em = src.querySelector(":scope > em"), sp = src.querySelector(":scope > span:not(.wg-cic):not(.wg-fdot):not(.bell-n)");
    var name = em && sp ? em.textContent + ": " + sp.textContent : (src.getAttribute("aria-label") || src.title || (src.textContent || "").trim()).split(": ")[0].split(" (")[0];
    var k = el("span", { class: "bm-k", "aria-hidden": "true" }), pic = src.querySelector("svg, img");
    var tx = (src.textContent || "").trim();
    if (pic) k.appendChild(pic.cloneNode(true)); else if (o.icon) k.appendChild(o.icon); else if (tx && tx.length <= 3) k.appendChild(el("b", { class: "bm-gl", text: tx }));      // a button of a short word (A−, A+) wears it
    var n = src.querySelector(".bell-n"); if (n && n.textContent) k.appendChild(el("i", { class: "bell-n bm-bn", text: n.textContent }));
    var on = src.classList.contains("on") || src.getAttribute("aria-pressed") === "true";
    var t = el("button", { type: "button", class: "bm-t" + (on ? " on" : "") + (o.mine ? " " + o.mine : ""), "data-for": src.id || null, title: name, "aria-label": name }, [k, el("span", { class: "bm-n", text: name })]);
    if (src.disabled) t.disabled = true;
    if (src.getAttribute("aria-disabled") === "true") { t.setAttribute("aria-disabled", "true"); t.title = src.title || name; }      // greyed where the button is, its reason on hover; a press says it, as the button does
    t.addEventListener("click", function (ev) { ev.stopPropagation(); if (o.shut) o.shut(); PORTAL.phoneSheet.from = o.back ? { fn: o.back, at: Date.now() } : null; src.click(); });      // a window it opens goes back to this sheet (observation 371)
    return t;
  };

  // ---- one colour control, everywhere (the owner, 9 December 2026, item z; redesigned as Madav's own by round step R19, observation
  // 51, the mock's section 5, "confirmed as drawn"). PORTAL.colour(input, o) takes the <input type="color"> a place already has, with
  // its listeners, and shows nothing beside it: the colour is its circle alone (the place's own swatch, o.swatch, a label round the
  // input; else a round swatch of the control's own, which is returned). A click on the circle opens the app's one Colours window
  // (`open`, also PORTAL.colour.open for a place with no input of its own, the format ribbon's "More colours…"), in one view: on the
  // left the theme's colours, a tone grid (eleven hues in six strengths and a grey, then a row of greys, white to black) and the
  // colours used lately on this device (`portal.colour-last`, twelve, kept on OK); on the right the field (saturation across,
  // brightness down) with its ring, the hue bar with its knob, the hash code with the eyedropper beside it where the browser has one,
  // the colour model (RGB or HSL) and its three fields with their arrows, the transparency only where the place can use it
  // (o.alpha = { get, set }), New beside Current; Cancel and Use it. While a colour is chosen it is set on the input and said as the
  // device's picker says it (`input`); Use it says `change` once; Cancel or Escape gives the colour back. A value or `disabled` the
  // place's own code sets shows on the circle at once. A code is taken with or without its #, three digits are doubled, case does not
  // matter, a pasted rgb(…) counts; what is not a colour is marked and never applied. The circle's look is the block "one colour
  // control" in shell.css and styles/portal.css (a view's root has the second: change the two together); the window lives in the
  // document, in the top layer, so it is drawn by shell.css alone, over a view, a window or a presentation.
  PORTAL.colour = (function () {
    var VAL = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value"), OFF = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "disabled");
    var BAD = "Not a colour: a hash code is # and six digits, 0 to 9 or A to F";
    var CW_IC = { up: ["M7 14l5-5 5 5"], dn: ["M7 10l5 5 5-5"],
      drop: ["M14.5 4.5l5 5", "M17 2.5a2.1 2.1 0 0 1 3 3l-2.5 2.5-3-3z", "M15.5 7.5L7 16l-1 3 3-1 8.5-8.5"] };
    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
    function h2(v) { v = clamp(Math.round(v), 0, 255).toString(16).toUpperCase(); return v.length < 2 ? "0" + v : v; }
    function hexOf(s, short) {                                       // "#3366cc", "3366CC", " #36c " -> "#3366CC"; three digits only when typing is done
      s = String(s == null ? "" : s).trim().replace(/^#/, "");
      if (short && /^[0-9a-f]{3}$/i.test(s)) s = s.replace(/./g, "$&$&");
      return /^[0-9a-f]{6}$/i.test(s) ? "#" + s.toUpperCase() : "";
    }
    function rgbOf(s) {                                              // "rgb(51, 102, 204)", "51,102,204", "51 102 204" -> "#3366CC"
      var m = /^\s*(?:rgba?\s*\()?\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*[,\s]\s*(\d{1,3})\s*(?:[,\/]\s*[\d.]+%?\s*)?\)?\s*$/i.exec(String(s || ""));
      if (!m || +m[1] > 255 || +m[2] > 255 || +m[3] > 255) return "";
      return "#" + h2(+m[1]) + h2(+m[2]) + h2(+m[3]);
    }
    function anyOf(s) { return hexOf(s, true) || rgbOf(s); }
    function parts(h) { return [0, 2, 4].map(function (i) { return parseInt(h.substr(1 + i, 2), 16); }); }
    function hexP(p) { return "#" + p.map(h2).join(""); }
    function toHsl(p) {                                              // [r, g, b] 0-255 -> [hue 0-360, saturation 0-100, lightness 0-100]
      var r = p[0] / 255, g = p[1] / 255, b = p[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn, h = 0, s = 0;
      if (d) { s = d / (1 - Math.abs(2 * l - 1)); h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360; }
      return [h, s * 100, l * 100];
    }
    function fromHsl(h, s, l) {
      s /= 100; l /= 100; var c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2, k = Math.floor(((h % 360) + 360) % 360 / 60);
      var q = [[c, x, 0], [x, c, 0], [0, c, x], [0, x, c], [x, 0, c], [c, 0, x]][k];
      return q.map(function (v) { return Math.round((v + m) * 255); });
    }
    function toHsv(h) { var l = h[2] / 100, v = l + h[1] / 100 * Math.min(l, 1 - l); return [h[0], v ? 200 * (1 - l / v) : 0, v * 100]; }      // [hue, saturation, lightness] -> [hue, its saturation, brightness]
    function fromHsv(h, s, v) { s /= 100; v /= 100; var l = v * (1 - s / 2), m = Math.min(l, 1 - l); return [h, m ? (v - l) / m * 100 : 0, l * 100]; }
    // the tone grid: eleven hues in six strengths, pale on top and deep below, each row ending in a grey; then a row of greys, white to black
    var TONES = null;
    function tones() {
      if (TONES) return TONES;
      var out = [], H = [0, 30, 60, 90, 120, 150, 180, 220, 250, 280, 310];
      for (var r = 0; r < 6; r++) for (var c = 0; c < 12; c++) out.push(hexP(c < 11 ? fromHsl(H[c], 78, 90 - r * 14) : fromHsl(0, 0, 90 - r * 14)));
      for (var g = 0; g < 12; g++) out.push(hexP([255, 255, 255].map(function (v) { return v - g * 255 / 11; })));
      TONES = out; return out;
    }
    var COLS = 12, RECENT = "portal.colour-last", MODEL = "rgb", W = null;      // the colour model chosen last, this visit; the window that is open
    function recent() { try { var l = JSON.parse(localStorage.getItem(RECENT) || "[]"); return Array.isArray(l) ? l.map(function (c) { return hexOf(c); }).filter(Boolean).slice(0, COLS) : []; } catch (e) { return []; } }
    function keep(c) { try { localStorage.setItem(RECENT, JSON.stringify([c].concat(recent().filter(function (x) { return x !== c; })).slice(0, COLS))); } catch (e) {} }
    // every key while the window is open is the window's: heard first of all (the window, in its capture), so nothing under it (a slide,
    // a tile, the theme's screen) acts on an arrow, Escape or Enter; typing in a field still types (only the event's path stops here)
    window.addEventListener("keydown", function (e) { if (W) W.key(e); }, true);
    function open(o) {
      if (W) W.cancel();
      o = o || {};
      var start = hexOf(o.value, true) || "#000000", A = o.alpha != null && isFinite(+o.alpha), a0 = A ? clamp(Math.round(+o.alpha), 0, 100) : 0;
      var p = parts(start), hsl = toHsl(p), a = a0, said = start + "|" + a0;
      // the theme's colours: the place's own first, then the brand's shades, each once
      var theme = [], seen = {};
      (o.theme || []).concat([["brand", "Brand"], ["strong", "Titles and figures"], ["ink", "Small coloured text"], ["deep", "Dark background"]].map(function (t) { return [(o.theme && PORTAL.canvas ? PORTAL.canvas.worn() : (PORTAL.company || {}).colours || {})[t[0]], t[1]]; }))      // a place of a slide (it gives its theme's colours): the slides' shades; any other: the app's
        .forEach(function (t) { var c = hexOf(t && t[0]); if (c && !seen[c]) { seen[c] = 1; theme.push([c, t[1]]); } });
      function swatch(c, name) {                                       // a colour to take: a click takes it, a double click takes it and is OK
        var b = el("button", { type: "button", class: "cw-th", "data-c": c, title: name, "aria-label": name });
        if (name === c) b.setAttribute("translate", "no");      // a colour named by its code stays as it is; a named shade of the theme speaks the language in use
        b.style.setProperty("--c", c); b.addEventListener("click", function () { setRgb(parts(c)); }); b.addEventListener("dblclick", function () { setRgb(parts(c)); ok(); }); return b;
      }
      var thRow = el("div", { class: "cw-theme", role: "group", "aria-label": "The theme's colours" }, theme.map(function (t) { return swatch(t[0], t[1]); }));
      // the tone grid (one focus, the arrows move the choice)
      var TN = tones(), grid = el("div", { class: "cw-tones", role: "listbox", tabindex: "0", "aria-label": "Tones", "data-k": "tones" });
      var cells = TN.map(function (c, i) {
        var g = el("span", { class: "cw-cell", role: "option", id: "cw-c-" + i, "data-c": c, "aria-label": c, "aria-selected": "false", translate: "no" });
        g.style.setProperty("--c", c);
        g.addEventListener("click", function () { hiAt(i); setRgb(parts(c)); });
        g.addEventListener("dblclick", function () { hiAt(i); setRgb(parts(c)); ok(); });
        grid.appendChild(g); return g;
      });
      var hi = -1;
      function hiAt(i) { hi = i; if (i >= 0) grid.setAttribute("aria-activedescendant", "cw-c-" + i); cells.forEach(function (c, j) { c.classList.toggle("hi", j === i); }); }
      var used = recent(), usedRow = used.length ? el("div", { class: "cw-theme cw-used", role: "group", "aria-label": "Used lately" }, used.map(function (c) { return swatch(c, c); })) : null;
      var left = el("div", { class: "cw-lt" }, [theme.length ? el("b", { class: "cw-sub", text: "The theme's colours" }) : null, theme.length ? thRow : null,
        el("b", { class: "cw-sub", text: "Tones" }), grid, usedRow ? el("b", { class: "cw-sub", text: "Used lately" }) : null, usedRow]);
      // the field (saturation across, brightness down) with its ring, the hue bar with its knob
      var cross = el("i", { class: "cw-cross", "aria-hidden": "true" });
      var sq = el("div", { class: "cw-sq", role: "slider", tabindex: "0", "aria-label": "The colour field: saturation across, brightness down", "data-k": "sq" }, [cross]);
      var knob = el("i", { class: "cw-knob", "aria-hidden": "true" });
      var hue = el("div", { class: "cw-hue", role: "slider", tabindex: "0", "aria-label": "Hue", "aria-valuemin": "0", "aria-valuemax": "359", "data-k": "hue" }, [knob]);
      function drag(box, fn) {
        box.addEventListener("pointerdown", function (e) {
          if (e.button > 0) return; e.preventDefault(); box.focus({ preventScroll: true }); try { box.setPointerCapture(e.pointerId); } catch (x) {}
          var at = function (ev) { var r = box.getBoundingClientRect(); fn(clamp((ev.clientX - r.left) / r.width, 0, 1), clamp((ev.clientY - r.top) / r.height, 0, 1)); };
          at(e); box.classList.add("held");
          var mv = function (ev) { at(ev); }, up = function () { box.classList.remove("held"); box.removeEventListener("pointermove", mv); box.removeEventListener("pointerup", up); box.removeEventListener("pointercancel", up); };
          box.addEventListener("pointermove", mv); box.addEventListener("pointerup", up); box.addEventListener("pointercancel", up);
        });
      }
      var fsv = null;                                                // the field's own saturation while the brightness is nought (black keeps none of its own)
      function setHsv(s, v) { var n = fromHsv(hsl[0], s, v); setHsl(n[0], n[1], n[2]); fsv = v <= 0.01 ? s : null; if (fsv != null) paint(); }
      function hsvNow() { var v = toHsv(hsl); if (v[2] <= 0.01 && fsv != null) v[1] = fsv; return v; }
      drag(sq, function (x, y) { setHsv(x * 100, (1 - y) * 100); });
      drag(hue, function (x) { setHsl(x * 360 >= 360 ? 359.9 : x * 360, hsl[1], hsl[2]); });
      // the hash code, typed with or without its #, and the eyedropper beside it where the browser has one
      var hx = el("input", { type: "text", id: "cw-hex", class: "cw-hex", autocomplete: "off", spellcheck: "false", "aria-label": "Hash code", placeholder: "#RRGGBB", maxlength: "24", "data-k": "hex", translate: "no" });
      hx.addEventListener("input", function () {
        var t = hx.value.trim(), v = hexOf(t) || (/[(,]/.test(t) ? rgbOf(t) : "");
        mark1(hx, !!t && !v && (/[^#0-9a-f]/i.test(t) || t.replace(/^#/, "").length > 6), BAD); if (v) setRgb(parts(v), [hx]);
      });
      hx.addEventListener("blur", function () { hexDone(); });
      function hexDone() { var t = hx.value.trim(), v = anyOf(t); if (v) { setRgb(parts(v), [hx]); hx.value = hexP(p); mark1(hx, false); return true; } if (t) { mark1(hx, true, BAD); return false; } hx.value = hexP(p); mark1(hx, false); return true; }
      var drop = null;
      if (window.EyeDropper) {
        drop = el("button", { type: "button", class: "tb cw-drop", id: "cw-drop", title: "Pick a colour from the screen", "aria-label": "Pick a colour from the screen" }, [icon(CW_IC.drop)]);
        drop.addEventListener("click", function () { try { new window.EyeDropper().open().then(function (r) { var v = hexOf(r && r.sRGBHex); if (v) setRgb(parts(v)); }, function () {}); } catch (e) {} });
      }
      var hexRow = el("div", { class: "cw-hrow" }, [el("label", { class: "cw-l", for: "cw-hex", text: "Hex" }), el("span", { class: "cw-num cw-hexw" }, [hx]), drop]);
      // the colour model, and its three fields with their arrows
      var mRgb = el("button", { type: "button", class: "seg-b", role: "radio", id: "cw-rgb", "data-v": "rgb", translate: "no" }, [el("span", { text: "RGB" })]), mHsl = el("button", { type: "button", class: "seg-b", role: "radio", id: "cw-hsl", "data-v": "hsl", translate: "no" }, [el("span", { text: "HSL" })]);
      var model = el("span", { class: "seg cw-seg", role: "radiogroup", "aria-label": "Colour model", "data-k": "model" }, [mRgb, mHsl]);
      [mRgb, mHsl].forEach(function (b) { b.addEventListener("click", function () { MODEL = b.getAttribute("data-v"); paint(); }); });
      var NAMES = { rgb: [["Red", 255, ""], ["Green", 255, ""], ["Blue", 255, ""]], hsl: [["Hue", 359, "°"], ["Saturation", 100, "%"], ["Lightness", 100, "%"]] };
      var nl = [], nf = [0, 1, 2].map(function (i) {
        var f = el("input", { type: "text", id: "cw-n" + i, class: "cw-n", inputmode: "numeric", autocomplete: "off", spellcheck: "false", role: "spinbutton", "aria-valuemin": "0", "data-k": "n", "data-i": String(i) });
        f.addEventListener("input", function () { var v = nOk(i, f.value); mark1(f, f.value.trim() !== "" && v == null, nBad(i)); if (v != null) fromFields(); });
        f.addEventListener("blur", function () { nBack(f, i); });
        return f;
      });
      function nMax(i) { return NAMES[MODEL][i][1]; }
      function nBad(i) { return "A whole number from 0 to " + nMax(i); }
      function nOk(i, t) { t = String(t).trim().replace(/[°%]$/, "").trim(); return /^\d{1,3}$/.test(t) && +t <= nMax(i) ? +t : null; }
      function nNow(i) { return MODEL === "rgb" ? p[i] : Math.round(hsl[i]) % (i ? 101 : 360); }
      function nBack(f, i) { if (nOk(i, f.value) == null) { if (f.value.trim() === "") { f.value = String(nNow(i)); mark1(f, false); } } else f.value = String(nNow(i)); }
      function fromFields() {
        var v = nf.map(function (f, i) { var x = nOk(i, f.value); return x == null ? nNow(i) : x; });
        if (MODEL === "rgb") setRgb(v, nf); else setHsl(v[0], v[1], v[2], nf);
      }
      function step(i, d, big) { var v = clamp(nNow(i) + d * (big ? 10 : 1), 0, nMax(i)); nf[i].value = String(v); mark1(nf[i], false); fromFields(); }
      function stepB(i, d) {
        var b = el("button", { type: "button", class: "cw-stb", tabindex: "-1", "aria-label": d > 0 ? "Increase" : "Decrease", title: d > 0 ? "Increase (Shift: ten steps)" : "Decrease (Shift: ten steps)" }, [icon(d > 0 ? CW_IC.up : CW_IC.dn)]), t = null, rep = null;
        function stop() { clearTimeout(t); clearInterval(rep); t = rep = null; }
        b.addEventListener("pointerdown", function (e) { if (e.button > 0) return; e.preventDefault(); var big = e.shiftKey; step(i, d, big); t = setTimeout(function () { rep = setInterval(function () { step(i, d, big); }, 70); }, 380); });
        ["pointerup", "pointerleave", "pointercancel"].forEach(function (k) { b.addEventListener(k, stop); });
        b.addEventListener("click", function (e) { if (e.detail === 0) step(i, d, e.shiftKey); });
        return b;
      }
      var fields = el("div", { class: "cw-fields" }, nf.map(function (f, i) {
        var lab = el("label", { class: "cw-fl", for: "cw-n" + i }); nl.push(lab);
        var unit = el("small", { class: "cw-u" }); f._u = unit;
        return el("div", { class: "cw-fd" }, [lab, el("span", { class: "cw-num" }, [f, unit, el("span", { class: "cw-steps" }, [stepB(i, 1), stepB(i, -1)])])]);
      }));
      // the transparency, where the place can use it
      var ar = null, an = null, alphaRow = null;
      if (A) {
        ar = el("input", { type: "range", id: "cw-alpha", min: "0", max: "100", step: "1", "aria-label": "Transparency", "data-k": "alpha" });
        an = el("input", { type: "text", id: "cw-alpha-n", class: "cw-n", inputmode: "numeric", autocomplete: "off", "aria-label": "Transparency, in per cent", "data-k": "alphan" });
        ar.addEventListener("input", function () { a = +ar.value; paint([ar]); live(); });
        an.addEventListener("input", function () { var t = an.value.trim().replace(/%$/, "").trim(), ok1 = /^\d{1,3}$/.test(t) && +t <= 100; mark1(an, !!t && !ok1, "A whole number from 0 to 100"); if (ok1) { a = +t; paint([an]); live(); } });
        an.addEventListener("blur", function () { an.value = String(a); mark1(an, false); });
        alphaRow = el("div", { class: "cw-arow" }, [el("label", { class: "cw-l", for: "cw-alpha", text: "Transparency" }), el("span", { class: "cw-alpha" }, [ar, el("span", { class: "cw-num cw-an" }, [an, el("small", { class: "cw-u", text: "%" })])])]);
      }
      // New beside Current; a click on Current takes it again
      var nw = el("i", { class: "cw-nw" }), cu = el("button", { type: "button", class: "cw-cu", id: "cw-current", title: "Current: take it again", "aria-label": "Current colour: take it again" });
      cu.style.setProperty("--c", start); if (A) cu.style.opacity = String(1 - a0 / 100);
      cu.addEventListener("click", function () { a = a0; setRgb(parts(start)); });
      var code = el("output", { class: "cw-code", id: "cw-code", translate: "no" });
      var side = el("div", { class: "cw-side" }, [el("div", { class: "cw-ncb" }, [el("span", { class: "cw-ncs" }, [nw, el("span", { class: "cw-nl", text: "New" })]), el("span", { class: "cw-ncs" }, [cu, el("span", { class: "cw-nl", text: "Current" })])]), code]);
      var right = el("div", { class: "cw-rt" }, [sq, hue, hexRow, el("div", { class: "cw-mrow" }, [el("span", { class: "cw-l", text: "Colour model" }), model]), fields, alphaRow, side]);
      var okB = el("button", { type: "button", class: "tb pz-go cw-ok", id: "cw-ok", text: "Use it" }), noB = el("button", { type: "button", class: "tb cw-no", id: "cw-cancel", text: "Cancel" });
      // the default of the place that opened the window (step PN1, observation 217: a colour's row is one round swatch, and "Theme
      // colour" to go back stands here): `o.def` { hex, words } and `o.ondef(hex)`; pressed, the window closes and the place takes it
      var dfx = o.def && hexOf(o.def.hex), defB = dfx ? el("button", { type: "button", class: "tb cw-def", id: "cw-def", title: (o.def.words || "Default") + ": " + dfx, "aria-pressed": String(dfx === start && !a0) }, [el("span", { class: "cpk-dot", "aria-hidden": "true" }), el("span", { text: o.def.words || "Default" })]) : null;
      if (defB) { defB.firstChild.style.setProperty("--c", dfx); defB.classList.toggle("on", dfx === start && !a0); defB.addEventListener("click", function () { shut(); if (o.ondef) { try { o.ondef(dfx); } catch (e) {} } }); }
      // the one maker's window in the top layer; apart from the closing rule: its backdrop is its Cancel (observation 457)
      var win = PORTAL.win.open({ top: true, apart: true, back: "cw", id: "cw", cls: "cw-card", x: "cw-x", title: "Colours", line: o.label || "Take one, or make your own.", body: el("div", { class: "cw-main" }, [left, right]), foot: [defB, noB, okB], esc: function () { cancel(); } }), dlg = win.back;
      // the window keeps what is done in it: a click in it closes no menu or window under it
      ["pointerdown", "mousedown", "click", "input", "change", "focusin", "paste"].forEach(function (k) { dlg.addEventListener(k, function (e) { e.stopPropagation(); }); });
      var downBack = false; dlg.addEventListener("pointerdown", function (e) { downBack = e.target === dlg; }, true);
      dlg.addEventListener("click", function (e) { if (e.target === dlg && downBack) cancel(); });      // a click on the backdrop is Cancel
      dlg.addEventListener("paste", function (e) {                    // a code pasted in any field is the whole colour
        var f = e.target, t = (e.clipboardData || window.clipboardData).getData("text") || "", v = anyOf(t);
        if (v && f && f.tagName === "INPUT" && f !== ar && (f === hx || !/^\s*\d{1,3}\s*%?\s*$/.test(t))) { e.preventDefault(); setRgb(parts(v)); if (f.select) f.select(); }
      }, true);
      noB.addEventListener("click", function () { cancel(); }); okB.addEventListener("click", function () { ok(); });
      function mark1(f, bad, why) { f.classList.toggle("bad", !!bad); if (bad) { f.setAttribute("aria-invalid", "true"); f.title = why || BAD; } else { f.removeAttribute("aria-invalid"); f.removeAttribute("title"); } }
      function setRgb(q, keep) { fsv = null; p = q.map(function (v) { return clamp(Math.round(v), 0, 255); }); var n = toHsl(p); if (n[1] < 0.01) { n[0] = hsl[0]; if (n[2] < 0.01 || n[2] > 99.99) n[1] = hsl[1]; } hsl = n; paint(keep); live(); }
      function setHsl(h, s, l, keep) { hsl = [clamp(h, 0, 359.99), clamp(s, 0, 100), clamp(l, 0, 100)]; p = fromHsl(hsl[0], hsl[1], hsl[2]); paint(keep); live(); }
      function live() { var k = hexP(p) + "|" + a; if (k === said) return; said = k; if (o.oninput) { try { o.oninput(hexP(p), a); } catch (e) {} } }
      function paint(keep) {
        keep = keep || []; var hex = hexP(p), act = dlg.ownerDocument.activeElement, v = hsvNow();
        // the tone of this colour, if there is one
        var at = -1; cells.forEach(function (c, i) { var on = c.getAttribute("data-c") === hex; c.setAttribute("aria-selected", String(on)); c.classList.toggle("on", on); if (on && at < 0) at = i; });
        if (at >= 0) hiAt(at); else if (hi < 0) hiAt(0);
        [thRow].concat(usedRow ? [usedRow] : []).forEach(function (r) { Array.prototype.forEach.call(r.children, function (b) { var on = b.getAttribute("data-c") === hex; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); }); });
        // the field and its ring, the hue bar and its knob
        sq.style.setProperty("--h", hexP(fromHsl(hsl[0], 100, 50)));
        cross.style.left = v[1] + "%"; cross.style.top = (100 - v[2]) + "%"; cross.style.setProperty("--c", hex);
        sq.setAttribute("aria-valuetext", "Saturation " + Math.round(v[1]) + "%, brightness " + Math.round(v[2]) + "%");
        knob.style.left = (hsl[0] / 360 * 100) + "%"; knob.style.setProperty("--c", hexP(fromHsl(hsl[0], 100, 50))); hue.setAttribute("aria-valuenow", String(Math.round(hsl[0]) % 360));
        [mRgb, mHsl].forEach(function (b) { var on = b.getAttribute("data-v") === MODEL; b.classList.toggle("on", on); b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1; });
        nf.forEach(function (f, i) {
          var N = NAMES[MODEL][i]; if (f._m !== N[0]) { f._m = N[0]; nl[i].textContent = N[0]; f.setAttribute("aria-label", N[0]); f.setAttribute("aria-valuemax", String(N[1])); f._u.textContent = N[2]; }
          f.setAttribute("aria-valuenow", String(nNow(i))); if (keep.indexOf(f) < 0 && act !== f) { f.value = String(nNow(i)); mark1(f, false); }
        });
        if (keep.indexOf(hx) < 0 && act !== hx) { hx.value = hex; mark1(hx, false); }
        if (ar) { if (keep.indexOf(ar) < 0) ar.value = String(a); ar.style.setProperty("--at", a + "%"); ar.style.setProperty("--c", hex); if (keep.indexOf(an) < 0 && act !== an) an.value = String(a); }
        nw.style.setProperty("--c", hex); nw.style.opacity = String(1 - a / 100);
        code.textContent = hex + (A && a ? " · " + a + "%" : "");
      }
      function shut() { W = null; win.close(); if (o.from && o.from.isConnected) { try { o.from.focus({ preventScroll: true }); } catch (e) {} } }
      function ok() {
        var f = dlg.ownerDocument.activeElement;                      // a field still being typed in counts as it stands, unless it holds no colour
        if (f === hx && !hexDone()) { hx.focus(); return; }
        var hex = hexP(p); keep(hex); shut(); if (o.ondone) { try { o.ondone(hex, a); } catch (e) {} }
      }
      function cancel() { shut(); if (o.oncancel) { try { o.oncancel(start, a0); } catch (e) {} } }
      function toneKey(e) {
        var i = hi < 0 ? 0 : hi, n = TN.length, to = e.key === "ArrowLeft" ? (i % COLS ? i - 1 : i) : e.key === "ArrowRight" ? ((i + 1) % COLS ? i + 1 : i) : e.key === "ArrowUp" ? i - COLS : e.key === "ArrowDown" ? i + COLS : e.key === "Home" ? i - i % COLS : e.key === "End" ? i - i % COLS + COLS - 1 : i;
        if (to >= 0 && to < n && to !== i) { hiAt(to); setRgb(parts(TN[to])); }
      }
      W = {
        cancel: cancel,
        key: function (e) {
          var t = e.composedPath ? e.composedPath()[0] : e.target, k = t && t.getAttribute ? t.getAttribute("data-k") : null, inW = t && dlg.contains(t);
          e.stopPropagation();
          if (e.key === "Tab") return;
          if (e.key === "Escape") {                                   // a field that holds a wrong entry is given back first; then the window is cancelled
            e.preventDefault();
            if (inW && t.tagName === "INPUT" && (t.classList.contains("bad") || (t === hx && anyOf(hx.value) !== hexP(p)))) { if (t === hx) { hx.value = hexP(p); mark1(hx, false); } else if (t === an) { an.value = String(a); mark1(an, false); } else { t.value = String(nNow(+t.getAttribute("data-i"))); mark1(t, false); } t.select(); return; }
            cancel(); return;
          }
          if (!inW) return;
          if (e.key === "Enter") { if (t.tagName === "BUTTON") return; e.preventDefault(); if (k === "n") { nBack(t, +t.getAttribute("data-i")); if (t.classList.contains("bad")) return; } ok(); return; }
          var up = e.key === "ArrowUp", dn = e.key === "ArrowDown", lf = e.key === "ArrowLeft", rt = e.key === "ArrowRight", big = e.shiftKey, hm = e.key === "Home", en = e.key === "End";
          if (k === "tones" && e.key === " ") { e.preventDefault(); return; }
          if (!(up || dn || lf || rt || hm || en || e.key === "PageUp" || e.key === "PageDown")) return;
          if (k === "sq" || k === "tones" || k === "hue") e.preventDefault();
          if (k === "n" && (up || dn)) { e.preventDefault(); step(+t.getAttribute("data-i"), up ? 1 : -1, big); }
          else if (k === "alphan" && (up || dn)) { e.preventDefault(); a = clamp(a + (up ? 1 : -1) * (big ? 10 : 1), 0, 100); paint(); live(); }
          else if (k === "tones") { e.preventDefault(); toneKey(e); }
          else if (k === "sq" && (up || dn || lf || rt)) { e.preventDefault(); var s1 = big ? 10 : 1, hv = hsvNow(); setHsv(clamp(hv[1] + (lf ? -s1 : rt ? s1 : 0), 0, 100), clamp(hv[2] + (up ? s1 : dn ? -s1 : 0), 0, 100)); }
          else if (k === "hue") { e.preventDefault(); setHsl(hm ? 0 : en ? 359 : (hsl[0] + (up || rt || e.key === "PageUp" ? 1 : -1) * (big || /Page/.test(e.key) ? 10 : 1) + 360) % 360, hsl[1], hsl[2]); }
          else if (t.getAttribute("role") === "radio" && (lf || rt)) { e.preventDefault(); var g = t.parentNode, bs = Array.prototype.slice.call(g.children), n = bs[(bs.indexOf(t) + (rt ? 1 : bs.length - 1)) % bs.length]; n.click(); n.focus(); }
        }
      };
      paint();
      try { (at0() ? grid : sq).focus({ preventScroll: true }); } catch (e) {}
      function at0() { return cells.some(function (c) { return c.classList.contains("on"); }); }
      return { el: dlg, ok: ok, cancel: cancel };
    }
    function attach(inp, o) {
      o = o || {};
      if (inp._cpk) return inp._cpkOwn ? inp._cpk : document.createDocumentFragment();
      var own = !o.swatch, sw = o.swatch || el("label", { class: "cpk-sw" });
      if (own) { inp.parentNode && inp.parentNode.removeChild(inp); sw.appendChild(inp); }
      var name = o.label || inp.getAttribute("aria-label") || "Colour";
      var now = function () { return (VAL.get.call(inp) || "#000000").toUpperCase(); };
      function look() { var v = now(), off = OFF.get.call(inp); if (own) { sw.style.setProperty("--c", v); sw.title = name + ": " + v; } sw.classList.toggle("cpk-off", !!off); }
      Object.defineProperty(inp, "value", { configurable: true, get: function () { return VAL.get.call(this); }, set: function (v) { VAL.set.call(this, v); look(); } });
      Object.defineProperty(inp, "disabled", { configurable: true, get: function () { return OFF.get.call(this); }, set: function (v) { OFF.set.call(this, v); look(); } });
      inp.addEventListener("input", look); inp.addEventListener("change", look);
      function go(e) {
        if (e) { e.preventDefault(); e.stopPropagation(); }
        if (OFF.get.call(inp) || getComputedStyle(inp).pointerEvents === "none") return;      // a colour that follows another (a shade that follows the brand) does not open
        var start = now(), a0 = o.alpha ? +o.alpha.get() || 0 : null;
        function say(hex) { if (hex === now()) return false; VAL.set.call(inp, hex.toLowerCase()); look(); inp.dispatchEvent(new Event("input", { bubbles: true })); return true; }
        open({ value: start, alpha: a0, label: name, theme: o.theme, from: inp,
          oninput: function (hex, a) { if (o.alpha && a !== +o.alpha.get()) o.alpha.set(a); say(hex); },
          ondone: function (hex, a) { if (o.alpha && a !== a0) o.alpha.set(a, true); say(hex); if (now() !== start) inp.dispatchEvent(new Event("change", { bubbles: true })); },
          oncancel: function () { if (o.alpha && +o.alpha.get() !== a0) o.alpha.set(a0); say(start); } });
      }
      inp.addEventListener("click", go);                             // the device's picker never opens: the window does
      if (!sw.contains(inp)) sw.addEventListener("click", go);
      inp._cpk = sw; inp._cpkOwn = own; look();
      return own ? sw : document.createDocumentFragment();
    }
    // ---- one default colour and "Pick a colour", everywhere a colour is chosen (step N4, the owner's observation 82: "Just propose the
    // default Madav color and then an option for the user to choose his own color"). `def(o)` is the one rule of the default: on a slide
    // (o.palette, the colours the slide or theme wears; o.slide, the default theme's as the slides wear it) the brand colour of its
    // theme, "Theme colour"; elsewhere the app colour (Settings > App colour, else Madav's blue), "App colour". `two(o)` draws the two
    // buttons from a description: { id, label, def: { hex, words } or a function, now() -> { hex, alpha, words, low, hint }, take(hex)
    // (the default pressed), and for "Pick a colour" either `input` (a place's own <input type="color">, attached to the circle here)
    // or `pick(button)` (the place opens the Colours window itself); off() greys both } -> { el, paint }. The pick is lit while the
    // colour in force is one of one's own, the default while it is the default. The Colours window is unchanged (its theme colours,
    // Tones and Used lately keep every colour a row of swatches once offered). Its look: the block "one default colour" of shell.css
    // and styles/portal.css (change the two together).
    function def(o) {
      o = o || {};
      var C = PORTAL.canvas, pal = o.palette || (o.slide && C && C.worn ? C.worn() : null);
      var b = pal && hexOf(pal.brand);
      if (b) return { hex: b, words: "Theme colour" };
      return { hex: hexOf((PORTAL.company.colours || {}).brand) || hexOf((PORTAL.theme || {}).accent) || "#06AEFE", words: "App colour" };
    }
    function two(o) {
      o = o || {};
      var D = function () { var d = typeof o.def === "function" ? o.def() : o.def; return d && hexOf(d.hex) ? { hex: hexOf(d.hex), words: d.words || "Default" } : def(); };
      var dd = el("span", { class: "cpk-dot", "aria-hidden": "true" }), dw = el("span", { class: "cpk-tw" });
      var db = el("button", { type: "button", class: "seg-b cpk-tb cpk-def", id: o.id ? o.id + "-def" : null, "aria-pressed": "false" }, [dd, dw]);
      var pd = el("span", { class: "cpk-dot cpk-rb", "aria-hidden": "true" }), pw = el("span", { class: "cpk-tw", text: "Pick a colour" }), said = el("span", { class: "pn-sr cpk-said pn-cv" });
      var low = el("span", { class: "cpk-low", hidden: "" }, [icon(["M12 4l9 16H3z", "M12 10v4", "M12 17v.5"])]);
      var pb;
      if (o.input) { if (o.input.parentNode) o.input.parentNode.removeChild(o.input); pb = el("label", { class: "seg-b cpk-tb cpk-pick", id: o.id || null }, [pd, pw, low, said, o.input]); attach(o.input, { swatch: pb, label: o.label, alpha: o.alpha, theme: o.theme }); }
      else {
        pb = el("button", { type: "button", class: "seg-b cpk-tb cpk-pick", id: o.id || null, "aria-haspopup": "dialog" }, [pd, pw, low, said]);
        pb.addEventListener("click", function () { if (o.pick) o.pick(pb); });
      }
      db.addEventListener("click", function () { if (o.take) o.take(D().hex); });
      var box = el("div", { class: "seg cpk-two", role: "group", "aria-label": o.label || "Colour" }, [db, pb]);
      function paint() {
        var d = D(), n = (o.now ? o.now() : null) || {}, hx = hexOf(n.hex) || (o.input ? hexOf(VAL.get.call(o.input)) : ""), al = +n.alpha || 0;
        var isDef = !!hx && hx === d.hex && !al, mine = !!hx && !isDef, off = !!(o.off && o.off());
        dd.style.setProperty("--c", d.hex); dw.textContent = d.words; db.title = d.words + ": " + d.hex;
        db.classList.toggle("on", isDef); db.setAttribute("aria-pressed", String(isDef)); pb.classList.toggle("on", mine);
        pd.classList.toggle("cpk-has", mine); pd.style.setProperty("--c", mine ? (al ? "rgba(" + parts(hx).join(",") + "," + (1 - al / 100) + ")" : hx) : "transparent");
        (isDef ? db : pb).appendChild(low); said.textContent = n.words || (hx || ""); pb.setAttribute("data-hex", hx || ""); low.hidden = !n.low; low.title = n.low || "";
        var tip = [n.words || hx, n.hint].filter(Boolean).join(" · ");
        pb.title = n.hint || tip || "Pick a colour"; pb.setAttribute("aria-label", o.label || "Colour");      // named as its row (a screen reader hears the colour in force from its hover words)
        db.disabled = off; if (pb.tagName === "BUTTON") pb.disabled = off; pb.classList.toggle("cpk-off", off);
        if (o.input) o.input.disabled = off;
      }
      if (o.input) { o.input.addEventListener("input", paint); o.input.addEventListener("change", paint); }
      paint();
      return { el: box, paint: paint, def: db, pick: pb };
    }
    // a logo hard to see on the ground it stands on (step FX28; a logo is never recoloured, so a person is told): more than half of its visible
    // pixels below 2 to 1 against every colour of the ground (`on`: a gradient has several); a picture with a ground of its own (no see-through
    // part) never is; one that moves is read as its finished picture -> a promise of whether, worked out once
    var HARD = {};
    function hard(src, on) {
      var C = PORTAL.canvas, LS = PORTAL.logoStill, key = on.join() + "|" + src;
      if (!HARD[key]) HARD[key] = (LS && LS.moves(src) ? LS.still(src) : Promise.resolve(src)).then(function (s) { return new Promise(function (ok, no) {
        var img = new Image(); img.onerror = no; img.src = s || src;
        img.onload = function () { try {
          var c = document.createElement("canvas"), x = c.getContext("2d"), n = 0, low = 0; c.width = c.height = 48; x.drawImage(img, 0, 0, 48, 48); var q = x.getImageData(0, 0, 48, 48).data;
          for (var i = 0; i < q.length; i += 4) if (q[i + 3] > 40) { n++; var hx = "#" + [q[i], q[i + 1], q[i + 2]].map(function (v) { return ("0" + v.toString(16)).slice(-2); }).join(""); if (on.every(function (g) { return C.contrast(hx, g) < 2; })) low++; }
          ok(n > 0 && n < 48 * 48 && low > n / 2);
        } catch (e) { no(e); } };
      }); }).then(null, function () { return false; });
      return HARD[key];
    }
    attach.hard = hard; attach.open = open; attach.hexOf = hexOf; attach.def = def; attach.two = two;
    return attach;
  })();

