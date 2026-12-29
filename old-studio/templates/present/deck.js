/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: addPage, all, asSlides, auto, changedOf, close, cols, DE, dkOfRow, el, EN, endCols, endLook, endOf, F, fileData, flowStart, FONT, fontSet,
  framed, framedIds, here, HOSTED, icon, keepSec, MARK, now, offEnd, open, OWNF, pageList, PAGES, panel, PV, PX, R, retake, RFAM, S, sec, secList, SH,
  slides, slides0, solo, soloL, special, SW, T, TFAM, TFONT, tidySec, titleOf, upOf, worn, wornFiles, XE
uses mode.js: on, paint, parts, stage
uses pages.js: numBase
uses paging.js: pgAt, pgName, pgNow
uses show.js: brandGround, drawer, drawRows, nameOf, start, storyOnly
uses shapes.js: brandOn, capOf, stepsOf, stop
uses paper.js: written
uses export.js: asPictures, exportDeck, stoodSaid
set by mode.js: special. Why: going to a slide (`go`) puts the cover or the closing here when it is the next one, and empties it for any other slide.
  It says what shows now, so whoever parts the two decides whether the show keeps it and the deck asks.
set by paging.js: solo. Why: a dashboard presented alone becomes its own pages: once its first slide is laid, and again when the window's size gives
  other pages. To decide: a way to hand the show another set of slides.
set by paging.js: soloL. Why: the same pages as `solo`, as the rows of the show's list. The two are always given together there, and move together.
set by show.js: auto. Why: each start says whether a file of chosen pages opened by itself (true) or somebody pressed Present (false). To decide: it
  belongs to the running show, and the deck only asks it which slides there are.
set by show.js: DE. Why: a start keeps the cover and the closing of the presentation it presents, and a pick in the list that leaves a page presented
  alone lets them go. To decide: it goes with the running show, and `EN` is handed it.
set by show.js: sec. Why: Reset order in the show's list gives the flow of all pages its first order again. To decide: the deck offers that as an act
  of its own.
set by show.js: solo. Why: a start says which pages are presented alone (none: the whole flow), a tick in the show's list takes one in or out, and a
  pick there lets a single page go for the whole flow. To decide: which slides a show has goes with the running show.
set by show.js: soloL. Why: a start makes the list's rows of the slides presented alone. It moves with `solo`.
set by shapes.js: auto. Why: `stop` empties it, and a file that opens as slides says true for the moment it asks for its first slide, just before the
  start. To decide: that question is asked with a value handed over, not by setting this.
set by shapes.js: DE. Why: `stop` lets the presentation's own cover and closing go. To decide with `solo`: one end of the show that empties all it was
  given.
set by shapes.js: solo. Why: `stop` empties it, so the next show is the whole flow unless it says otherwise. To decide: start and stop stand in two
  files, and what the one fills the other empties; they belong together.
set by shapes.js: soloL. Why: `stop` empties it with `solo`.
set by shapes.js: special. Why: `stop` empties it, and so does an address that is asked for while the cover or the closing shows. To decide with the
  line of mode.js: who says what shows now.
set by paper.js: XE. Why: while sheets are drawn for a print, a PDF or pictures, `EN` answers with the cover and closing of what is on paper; emptied
  when the last sheet is there or one failed. To decide: paper.js and export.js share this one place, so each is better handed its own.
set by export.js: PV. Why: while a design theme's Preview draws a cover or a closing, that theme stands in the place of the slides' own, and is taken
  away in the same moment. To decide: the drawing is handed the theme it wears.
set by export.js: sec. Why: a slide made or removed while the page is open joins or leaves the flow, and Undo of what was done with slides gives the
  flow back. To decide: the deck offers both as acts of its own.
set by export.js: XE. Why: while a presentation file is written, `EN` answers with the cover and closing of the presentation in it; emptied when the
  file is there or failed. To decide with the line of paper.js.
*/
// Presenting from the portal, and exporting it. The pages become a deck: the organizer sets which pages are in
// it and in what order (drag a row, or use its arrows).
//   Present: each page is shown as a slide in the house's own Main frame (themes/house.json "slides", PORTAL.canvas.frameOf):
//     the title and subtitle in their areas, the page's content scaled to fit the main area and never outside it, the page
//     number, what the Main draws around a page (its logo box with the company's logo), and the animated emblem top right
//     (on screen only).
//   Export: the same deck as a presentation file, the portal's own package (templates/deckfile.js, `pkg`): its cover, one content
//     slide per page (title and subtitle as text, the content as shapes) and its closing slide.
// The subtitle area is the flexible one: with no subtitle, a long title may run into it, or tall content may use it.
//   Keys while presenting: Right, Space or Page Down = next · Left or Page Up = previous · Home / End · Esc = leave.
(function () {
  var S = PORTAL.shell, R = S.routes, KEY = "portal-deck", NS = "http://www.w3.org/2000/svg";
  var HOSTED = !!(window.claude && window.claude.use), db = null, canSave = false;
  // No slide template (plan step D2 deleted it): a page wears the default design theme's main page (plan step S9: `theme` in sl-data, its
  // look and main page with the files that page names, read by PORTAL.canvas.frameOf: its title, subtitle and content areas, its page
  // number and what it draws around a page, its logo boxes, its places for content, the slides' tiles, its ground), else the house's own
  // Main (themes/house.json "slides"); a downloaded presentation opens with the theme's cover and ends with its closing slide (the house's
  // own unless the theme designs or uploads its own), and the presentation file is the portal's own package (templates/deckfile.js, `pkg`).
  // sl-data is the page's alone: the shell writes into it the default design theme (`theme`, `ends`, `up`: applyTheme) before the first
  // page is drawn and says "portal.brand" when it changes; everything read from it here is read again. A theme's Preview (the editing
  // screen's) lays another theme in its place while its cover or closing is drawn (`PV`) and gives it back at once (`S.present.sheet`).
  var T, F, PX = 128, SW, SH, PV = null;                            // the slide on screen: 128 pixels to the inch, then scaled to the window
  function retake() {
    T = {}; try { T = JSON.parse(document.getElementById("sl-data").textContent); } catch (e) {}
    if (PV) T = PV.sl;
    var th = worn();
    F = PORTAL.canvas.frameOf(th, { colours: cols(), files: th ? th.files : null });
    SW = F.w * PX; SH = F.h * PX;
    fontSet();
    brandGround();
    if (stage) brandOn(stage);
  }
  // the theme the slides wear (its look, its main page and the files that page names), or none: the house's own; and its colours (the
  // company's, which are the default theme's; a theme previewed brings its own)
  function worn() { var th = T && T.theme; return th && th.main && Array.isArray(th.main.objs) ? th : null; }
  function cols() { return T && T.colours || PORTAL.canvas.worn(); }      // a theme's colours act on slides only (round step R1): the default theme's, never the app's own colour
  function wornFiles() { var th = worn(); return th && th.files ? th.files : null; }
  // The fonts of a slide (the owner, 9 December 2026: "the font comes from the chosen font in title [and] reading. If that font
  // does not exist, then the Madav Display Standard font is applied"): no font comes from a slide template. A slide's title and
  // subtitle are written in the house theme's title font, everything else on it in its reading font, both carried in the page
  // (engine/theme.py), so every device has them; the presentation file names the same two families.
  var HF = (PORTAL.theme || {}).fonts || {}, FONT, TFONT;
  function famOf(f) { return f && typeof f === "object" ? String(f.family || "").replace(/["\\;]/g, "") : ""; }
  function stackOf(f) { var fam = famOf(f); return (fam ? '"' + fam + '", ' : "") + (f && typeof f === "object" && f.fallback ? f.fallback : "system-ui, sans-serif"); }
  var TFAM = famOf(HF.title), RFAM = famOf(HF.reading), OWNF = null;
  // a theme that chooses its two typefaces (decision 3: its slides only, never the app) has its titles in its heading typeface and the
  // rest of a slide in its body typeface, the house theme's standing in for them where the device lacks them
  function fontSet() {
    var ff = F && F.fonts || {}, fam = function (v) { return String(v || "").replace(/["\\;]/g, ""); };
    OWNF = ff.heading || ff.body ? ff : null;
    FONT = ff.body ? '"' + fam(ff.body) + '", ' + stackOf(HF.reading) : stackOf(HF.reading); TFONT = ff.heading ? '"' + fam(ff.heading) + '", ' + stackOf(HF.title) : stackOf(HF.title);
    TFAM = fam(ff.heading) || famOf(HF.title); RFAM = fam(ff.body) || famOf(HF.reading);
    if (typeof stage !== "undefined" && stage) { stage.style.fontFamily = FONT; if (parts.head) parts.head.style.fontFamily = ff.heading ? TFONT : ""; }
  }
  retake(); document.addEventListener("portal.brand", retake);
  var MARK = 0.79;                                                  // the emblem, on screen: it ends above the subtitle line on every slide (the owner's choice), so a page with no subtitle can start there
  var PAGES = {};
  function addPage(id) { var t = R[id].trail; if (R[id].view !== "home" && !PAGES[id]) { PAGES[id] = { group: t.length > 1 ? t[0][1] : "" }; Object.defineProperty(PAGES[id], "title", { get: function () { return S.title(id); } }); } }
  Object.keys(R).forEach(addPage);      // a page's name can be changed by the owner
  // a page's title, one rule for a slide and a dashboard of one's own (plan step NF2, fault 16): the one the bar says
  // (PORTAL.shell.title: its label over its trail); a dashboard made from a file is no page of the deck's list, so it is not in PAGES
  function titleOf(id) { var p = pgAt(id); return p ? pgName(p) : PAGES[id] ? PAGES[id].title : S.title(id); }

  function el(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    for (k in attrs || {}) { if (k === "text") e.textContent = attrs[k]; else if (attrs[k] != null) e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function icon(paths) {
    var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    paths.forEach(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); });
    return s;
  }
  // ---- the deck: every page once, in the presenter's order, each one in or out
  function tidy(list) {                                             // a stored deck may name a page that is gone: it is dropped
    var seen = {}, out = [];
    (list || []).forEach(function (p) { if (p && PAGES[p.id] && !seen[p.id]) { seen[p.id] = 1; out.push({ id: p.id, on: !!p.on }); } });
    return out;
  }
  // There is ONE list of pages (the owner: "the sidebar should always show all available pages... options should be the same
  // everywhere, be it inside a page sidebar or before the presentation pop-up"): the list of slides while presenting and the
  // Present window show the same pages, the same ticks and the same order, kept once (secList, below). An earlier version kept a
  // second list for the Present window; what a browser saved there is read once, for the ticks of the pages the flow does not hold yet.
  var old = null;
  try { var older = JSON.parse(localStorage.getItem(KEY) || "null"); if (older && older.pages) old = tidy(older.pages); } catch (e) {}
  function keep() { keepSec(); }
  if (HOSTED) {
    window.claude.use("db").then(function (d) {
      if (!d) return null;
      db = d;
      d.doc("pages/flow").onSnapshot(function (s) {
        if (!s || !s.exists) return;
        var v = s.data();
        secList();                                               // what this browser kept is read first: the newer of the two wins
        if (S.set || !v || !v.json || !(v.updated > secStamp)) return;
        try { sec = tidySec(JSON.parse(v.json)); secStamp = v.updated; if (drawer) drawRows(); if (panel) list(); if (on) paint(); } catch (e) {}
      }, function () {});
      return window.claude.use("user");
    }).then(function (u) { return u ? u.canEdit() : false; }).then(function (ok) { canSave = !!ok; }, function () {});
  }
  function all() { return secIds(); }                               // the pages ticked, in order
  var solo = null;                                                  // presenting one page only: started from that page
  // a presentation presented by itself: its slides as the show's list draws them ([{ id, on }]), for this show only; null for the flow
  // of pages (step FX4, decision 5422: the list drew that flow there, every switch off, "0 of 19 pages")
  var soloL = null;
  // A file of chosen pages opens as slides by itself (`asSlides`): `auto` is then the file's own flow, every one of its pages in the
  // chosen order. Not on a narrow screen (a slide is unreadable on a phone), not in a one-page file, and not when `portal-normal`
  // is set in this browser (the report's writer sets it while it walks through the pages: shell/views.js).
  var auto = null;
  // The flow is the reader's to arrange, in the list of slides: each page in or out, in any order. It is kept in this
  // browser and, in the published link, in its database for everyone (pages/flow), so the next visit opens the same flow.
  var FLOW = "portal.flow", sec = null, secStamp = "";
  // Every page to present is in the list, in the order kept; one the list does not hold yet stands at its end, not ticked until the
  // reader ticks it (or as an earlier Present window left it in this browser). A name the list keeps of a page that is gone is dropped.
  function tidySec(list, plain) {
    var base = Object.keys(PAGES).filter(function (id) { return OWN.indexOf(R[id].view) < 0; }), seen = {}, out = [], was = {};
    if (!plain) (old || []).forEach(function (p) { was[p.id] = p.on; });
    (list || []).forEach(function (p) { if (p && base.indexOf(p.id) >= 0 && !seen[p.id]) { seen[p.id] = 1; out.push({ id: p.id, on: p.on !== false }); } });
    base.forEach(function (id) { if (!seen[id]) out.push({ id: id, on: !!was[id] }); });       // a page not in the list yet: at the end
    return grouped(out);
  }
  // A slide lives in one place (round step R2, the owner's observation 49): the slides of a presentation of one's own stand together in
  // every list of pages (the Present and Download windows, the list of slides), in the presentation's own order, under one heading that
  // names it, ticked and moved as one; never loose. `dkOfRow(id)` -> { id, title, keys } of the presentation a row's slide belongs to
  function dkOfRow(id) { var m = /^slide-([a-z0-9]+)$/.exec(String(id || "")), d = m && S.decks && S.decks.deckOf ? S.decks.deckOf(m[1]) : null; return d ? { id: d.id, title: d.title, keys: d.slides.map(function (x) { return "slide-" + x; }) } : null; }
  function grouped(L) {
    var out = [], done = {};
    L.forEach(function (p) {
      var d = dkOfRow(p.id); if (!d) { out.push(p); return; } if (done[d.id]) return; done[d.id] = 1;
      d.keys.forEach(function (k) { var r = L.filter(function (x) { return x.id === k; })[0]; if (r) out.push(r); });
    });
    return out;
  }
  // the units of a list: a page by itself, or a presentation's slides together -> [{ deck, at, n }] (`at` its first row, `n` its rows)
  function units(L) { var u = []; L.forEach(function (p, i) { var d = dkOfRow(p.id), last = u[u.length - 1]; if (d && last && last.deck && last.deck.id === d.id) { last.n++; return; } u.push({ deck: d, at: i, n: 1 }); }); return u; }
  // ---- the one list of the pages to present (step EN10, row 15 of docs/briefs/EN1-audit.md; the owner: "Make it one"): the window Present,
  // the Download window and the list while presenting are this list. A row is a page: a grip, its switch, its number and name, two arrows;
  // a presentation's slides stand under its heading, moved and switched as one, each of its sections named over its first slide. The order
  // changes by the app's one drag alone (PORTAL.reorder), said with its Undo; the pencil lets the names be typed where they stand (EN4).
  //   o: { cls: "pz-row" | "pz-drow", rows() -> [{ id, on }], keep(): the rows changed, incl(title): the switch's words, least: a page
  //        always stays on, cur() -> the page that shows, go(p): a press on a name (none: it stands still), after(n, all), named() }
  function mine(id) { var m = /^slide-([a-z0-9]+)$/.exec(id), s = m && S.slides && S.slides.get(m[1]); return !!(s && s.title); }      // a title a person wrote: never translated
  function offEye(id) { return !!(S.decks && S.decks.hidden && S.decks.hidden(id)); }      // hidden by its eye (step PS1)
  function pageList(ol, o) {
    var naming = false;
    function kept() { o.keep(); paint(); }
    function top(u, L) { return u.deck ? "deck:" + u.deck.id : L[u.at].id; }
    function find(id) { return Array.prototype.filter.call(ol.children, function (r) { return r.getAttribute("data-id") === id; })[0]; }
    var drag = PORTAL.reorder(ol, { of: "li[data-u]", key: function (r) { return r.getAttribute("data-u"); },
      aim: function (s) { if (s.after) { var n = s.at; while (n.nextElementSibling && !n.nextElementSibling.hasAttribute("data-u")) n = n.nextElementSibling; s.line = n; } return s; },      // after a presentation: after its last slide
      order: function (next, keys) {
        var L = o.rows(), was = L.slice(), by = {}; units(L).forEach(function (u) { by[top(u, L)] = was.slice(u.at, u.at + u.n); });
        function set(l) { var N = o.rows(); N.length = 0; l.forEach(function (p) { N.push(p); }); kept(); }
        set([].concat.apply([], next.map(function (k) { return by[k]; }))); var d = dkOfRow(by[keys[0]][0].id); PORTAL.said.say("Moved: " + (d ? d.title : nameOf(keys[0])), { undo: function () { set(was); } });
      } });
    function turn(rows, v) { if (o.least && !v && o.rows().every(function (p) { return !p.on || rows.indexOf(p) >= 0; })) { S.say("Keep at least one page in the flow."); paint(); return; } rows.forEach(function (p) { p.on = v; }); kept(); }
    function row(u, cls, box, mid, name, i, last, mine2) {
      function mv(by, t, d) { var b = el("button", { type: "button", class: "ib pz-mv", title: "Move " + t, "aria-label": "Move " + name + " " + t }, [icon(d)]); b.disabled = by < 0 ? i === 0 : last; b.hidden = !u; b.addEventListener("click", function () { drag.step(li, by); }); return b; }      // a presentation's slide keeps its presentation's order: its heading moves them
      var li = el("li", { class: o.cls + cls, "data-u": u || null }, [
        el("span", { class: "pz-grip", "aria-hidden": "true", title: u ? "Drag to move" : null }, [icon(/pz-grp/.test(cls) ? ["M3 5h18v12H3z", "M8 21h8", "M12 17v4"] : ["M9 6h.01", "M15 6h.01", "M9 12h.01", "M15 12h.01", "M9 18h.01", "M15 18h.01"])]), box, mid,
        mv(-1, "up", ["M12 19V5", "M6 11l6-6 6 6"]), mv(1, "down", ["M12 5v14", "M6 13l6 6 6-6"])]);
      if (mine2) S.lang.named(li, name); ol.appendChild(li); return li;      // a name a person gave stays as it is written, in its row, its switch and its arrows (step SW2); one the app gives is said in the language (step LN1)
    }
    function tick(rows, name) {
      var some = rows.some(function (p) { return p.on; }), b = el("input", { type: "checkbox", "aria-label": o.incl(name) }); b.checked = some; b.indeterminate = some && !rows.every(function (p) { return p.on; });
      b.addEventListener("change", function () { turn(rows, b.checked); }); return b;
    }
    function paint() {
      var L = o.rows(), cur = o.cur ? o.cur() : "", n = numBase(L.filter(function (p) { return p.on; }).map(function (p) { return p.id; })) - 1, sec = S.decks && S.decks.sec, was = "";
      ol.textContent = "";
      units(L).forEach(function (u) {
        var rows = L.slice(u.at, u.at + u.n), end = u.at + u.n >= L.length; was = "";
        if (u.deck) row(top(u, L), " pz-grp" + (rows.some(function (p) { return p.on; }) ? "" : " off"), tick(rows, u.deck.title), el("span", { class: "pz-t" }, [el("b", { text: u.deck.title, translate: "no" }), el("small", { text: u.n === 1 ? "1 slide" : u.n + " slides" })]), u.deck.title, u.at, end, true).setAttribute("data-deck", u.deck.id);
        rows.forEach(function (p, j) {
          var title = nameOf(p.id), on = p.id === cur ? " on" : "", i = u.at + j, sn = u.deck && sec ? sec(p.id) : "", num = el("span", { class: "n", text: p.on ? String(++n) : "\u2013" }), mid;
          if (sn && sn !== was) ol.appendChild(el("li", { class: "pz-dsec", "data-sec": sn, translate: "no", text: sn })); was = sn;
          if (naming) {                                                 // a press on a name types it where it stands; a changed name is the page's name everywhere
            var nb = el("button", { type: "button", class: "pz-nmb", title: "Change the name", "aria-label": "Change the name: " + title, text: title });
            nb.addEventListener("click", function () { nameRow(p.id); }); mid = el("span", { class: "pz-jump pz-naming" + on }, [num, nb]);
          } else {
            mid = el(o.go ? "button" : "span", { type: o.go ? "button" : null, class: "pz-jump" + on, style: "--i:" + Math.min(i, 14), title: o.go ? "Go to " + title : null }, [num, el("span", { class: "t" }, [el("b", { text: title, translate: mine(p.id) ? "no" : null })]), offEye(p.id) ? el("span", { class: "pz-eye", title: "Hidden", role: "img", "aria-label": "Hidden" }, [S.decks.eyeOff()]) : null]);
            if (o.go) mid.addEventListener("click", function () { o.go(p); });
          }
          if (on) mid.setAttribute("aria-current", "page");
          row(u.deck ? "" : p.id, (u.deck ? " pz-in" : "") + (p.on ? "" : " off"), tick([p], title), mid, title, i, end, mine(p.id)).setAttribute("data-id", p.id);
        });
      });
      if (o.after) o.after(L.filter(function (p) { return p.on; }).length, L.length);
    }
    // a page's name typed in its row, by the one rule of naming in place (step EN4); Tab keeps it and goes on to the next name
    function nameRow(id) {
      var li = find(id), nb = li && li.querySelector(".pz-nmb"); if (!nb) return;
      var title = PAGES[id].title, tr = R[id].trail, built = tr.length ? tr[tr.length - 1][1] : title;
      PORTAL.inplace.edit(nb, { was: title, max: 80, cls: "pz-name", label: "Name of " + built,
        keep: function (v) {
          var own = /^slide-([a-z0-9]+)$/.exec(id); if (own && S.slides && S.slides.get(own[1])) return S.slides.rename(own[1], v);      // a slide of one's own is renamed itself, as on the home and in the strip (step FX11)
          S.labels.set(id, "title", v, built); S.labels.save(); if (S.trail) S.trail("Renamed a page", id); return true; },
        own: built, empty: function (w) { S.say(w); },
        done: function (kept, key) {                                    // the row says its new name itself: a list drawn again would swallow the press on another name that ended this one
          if (kept) { var t = PAGES[id].title; nb.textContent = t; nb.setAttribute("aria-label", "Change the name: " + t); li.querySelector("input[type=checkbox]").setAttribute("aria-label", o.incl(t)); if (o.named) o.named(); }
          if (key) nb.focus();
        },
        tab: function (back) { var n = li; do { n = back ? n.previousElementSibling : n.nextElementSibling; } while (n && !n.querySelector(".pz-nmb")); if (n) nameRow(n.getAttribute("data-id")); } });
    }
    // the pencil of the list's head
    function pencil() {
      var pen = el("button", { type: "button", class: "ib", id: "pz-names", title: "Change the names", "aria-label": "Change the names of the pages", "aria-pressed": "false" }, [icon(["M12 20h9", "M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"])]);
      pen.hidden = !(S.labels && S.labels.canEdit && S.labels.canEdit()) || document.documentElement.hasAttribute("data-file");
      pen.addEventListener("click", function () { naming = !naming; pen.classList.toggle("on", naming); pen.setAttribute("aria-pressed", String(naming)); paint(); var f = naming && ol.querySelector(".pz-nmb"); if (f) nameRow(f.closest("li").getAttribute("data-id")); });      // the first page, never a presentation's heading
      return pen;
    }
    return { paint: paint, pencil: pencil };
  }
  var OWN = ["sheet"];                                               // a reader's own dashboards (from a file, or of sent tiles) are not in the flow of slides
  function secList() {
    if (!sec && S.set) sec = S.set.map(function (id) { return { id: id, on: true }; });      // a file of chosen pages: its own flow, not kept
    if (!sec) { sec = tidySec(null); try { var k = JSON.parse(localStorage.getItem(FLOW) || "null"); if (k && k.pages) { sec = tidySec(k.pages); secStamp = k.updated || ""; } } catch (e) {} }
    return sec;
  }
  if (S.tabs && !S.set) S.tabs.way(FLOW, null, function () { var k = S.tabs.value(FLOW) || {}; sec = tidySec(k.pages || null); secStamp = k.updated || ""; if (drawer) drawRows(); if (panel) list(); });      // the order another tab of the browser gave the pages (step HF13)
  function secIds() { return secList().filter(function (p) { return p.on; }).map(function (p) { return p.id; }); }
  function keepSec() {
    if (S.set) return;
    secStamp = new Date().toISOString();
    try { localStorage.setItem(FLOW, JSON.stringify({ pages: sec, updated: secStamp })); } catch (e) {}
    if (db && canSave) db.doc("pages/flow").set({ json: JSON.stringify(sec), updated: secStamp }).then(function () {}, function () {});
  }
  function asSlides() {
    if (!S.set) return null;                                        // in the app a page opens as the page it is; the arrows and Present show it as a slide
    var normal = false; try { normal = localStorage.getItem("portal-normal") === "1"; } catch (e) {}
    return normal || window.innerWidth <= 860 ? null : secIds();      // a file of chosen pages: every one of them a slide, in the chosen order
  }
  // A downloaded presentation opens with the house's cover and ends with its closing slide (or the default design theme's own), like
  // the presentation file. These two are not pages: they are drawn on the slide's frame ("@cover", "@closing") and have no address of
  // their own.
  var special = null;
  // a cover or a closing slide the default theme designs on its canvas (plan step S7; `ends` in sl-data, written by the shell): its
  // objects, its ground and picture, the transition it comes in with, the files it names. Null where the house's own or a file of the
  // theme's own stands. A file of its own stands beside the portal's own package (`up`): drawn on screen and grafted onto the package
  // in the presentation file
  // A presentation of one's own plays and is written with its own cover and closing (plan step S12d; the owner's observation 24d): what
  // the shell resolves for the slides that play or are written (`decks.ends.play`: { cover, closing: { off, own, up, look, colours },
  // says: the cover's title, by: whether a presenter's line is typed on it }) stands in the place of the default theme's. `DE` while
  // such a presentation is presented, `XE` while its file is written, and in a downloaded file of its slides alone what the file carries
  var DE = null, XE = null, SE = null;
  function EN() { if (XE || DE) return XE || DE; if (!S.set || solo) return null; if (SE === null) SE = (S.decks && S.decks.ends && S.decks.ends.play(S.set)) || false; return SE || null; }
  function ended(ids) { var e = EN(), a = ids.slice(); if (!e) return a; if (e.cover && !e.cover.off) a.unshift("@cover"); if (e.closing && !e.closing.off) a.push("@closing"); return a; }
  // whether the default theme (or a theme's Preview) has no cover or no closing page (round step R5; the owner's observation 40.1: "It can
  // be just the main page"): the slides then start at the first page or end at the last, on screen and in every file
  function offEnd(w, sl) { var e = (sl || T || {}).ends; return !!(e && e[w] && e[w].off); }
  function framedIds(ids) { return (offEnd("cover") ? [] : ["@cover"]).concat(ids, offEnd("closing") ? [] : ["@closing"]); }
  function endOf(w) { var en = EN(); if (en) { var r = en[w], o = r && r.own; return o && Array.isArray(o.objs) ? o : null; } var e = T.ends && T.ends[w]; return e && Array.isArray(e.objs) ? e : null; }
  function upSrc(w) { var en = EN(); return en ? (en[w] && en[w].up) || null : (T.up && T.up[w]) || null; }
  function endLook(E) { return (E && E.look) || (T.ends && T.ends.look); }
  function endCols(E) { return (E && E.colours) || cols(); }
  function upOf(w) { var u = upSrc(w); return u && u.screen && u.slide && u.parts ? u : null; }
  // a file of the theme's own made editable and changed on the editing screen (plan step S8: `ends[w].up`, its objects): the file's drawing,
  // its parts and its slide, as they stand in sl-data (beside the portal's own package)
  function fileData(w) {
    var u = upSrc(w); return u && u.screen && u.screen.items && u.slide ? { d: u.screen, parts: u.parts, slide: u.slide } : null;
  }
  function changedOf(w) { var e = endOf(w); return e && e.up ? fileData(w) : null; }
  function framed() { return !!(S.set && S.cover && auto && !solo); }
  // a downloaded presentation opens with its cover and ends with its closing slide: the house's, or the default design theme's own
  // (a presentation of one's own: its own cover first and its closing last, unless it deleted them)
  function slides0() { return solo ? ended(solo) : (auto ? (framed() ? (EN() ? ended(secIds()) : framedIds(secIds())) : secIds()) : all()); }
  function slides() { var s = slides0(); if (!storyOnly) return s; var c = s.filter(function (x) { return x.charAt(0) === "@" || !!capOf(x); }); return c.some(function (x) { return x.charAt(0) !== "@"; }) ? c : s; }      // a guided story: only the slides that have a caption
  function now() { return special || pgNow() || here(); }      // a page of a dashboard by its own name (step HD1)
  function here() { return (location.hash || "").replace(/^#/, ""); }      // a one-page file is always on its page

  // ---- the organizer
  var panel = null, rowsEl = null, startHere = null;
  // The same window serves two buttons. Present: the deck, kept. Download: the pages to put in the file, chosen afresh each
  // time (every page ticked, in the deck's order), which leaves the deck as it is.
  var work = null, picks = null;
  function rowsOf() { return work === "download" ? picks : secList(); }
  function saveRows() { if (work !== "download") keep(); }
  function list() { if (rowsEl) rowsEl.paint(); }
  // ---- the kinds of file as the house's one rail, centred in the window (observation 403 on 391; the rail of observation 392): each
  // kind an icon of the app's one icon component (PORTAL.icons) and its word, the chosen one lit; what it makes is said on hover (the
  // button's `title`, which a screen reader reads as its description). One look for the portal's window and a page's own: `KINDS`
  // names each kind's word and icon
  var KINDS = { html: ["HTML", "file-code"], deck: ["PowerPoint", "presentation"], pdf: ["PDF", "file-text"], lines: ["Excel", "file-spreadsheet"], json: ["Data file", "braces"], slides: ["Slides", "layers"], pics: ["Pictures", "image"] };
  // a kind not in KINDS (a data source's two kinds, step DA4g1) is named by its own `name` and `icon`
  function kindTile(k, says, own) {
    var K = KINDS[k] || [own && own.name || k, own && own.icon || "file-spreadsheet"], ic = PORTAL.icons && PORTAL.icons.node ? PORTAL.icons.node({ name: K[1], weight: 1.8 }, { size: 20, still: true }) : null;
    return el("button", { type: "button", class: "seg-b", role: "radio", id: "dl-as-" + k, "data-k": k, title: says }, [ic, el("span", { text: K[0] })]);
  }
  function kindsPaint(tiles, kind) { tiles.forEach(function (b) { var on = b.getAttribute("data-k") === kind; b.classList.toggle("on", on); b.setAttribute("aria-checked", on ? "true" : "false"); }); }
  // the speaker's notes (step SF2): one switch for the HTML page and the presentation file, off at first, then as this device had it (`S.notes.files`,
  // which every writer asks); shown for a file that can show them
  function notesRow(when) {
    return PORTAL.panel.rows([{ ctl: "switch", id: "dl-notes", label: "Speaker's notes", when: when, get: function () { return S.notes.files(); }, set: function (v) { S.notes.files(!!v); },
      line: function () { return S.notes.files() ? "Whoever opens the file can read them." : "They stay out of the file."; } }]);
  }
  // under PDF (step HD1; the owner's points B76, P90, P91): a slide a page, or an upright sheet of 1, 2, 4 or 6 with their notes or lines to write on;
  // and the one calm line that says where the file is made: the browser's own print window
  var paper = { per: "", by: "" };
  function paperRows(when) {
    return PORTAL.panel.rows([{ ctl: "seg", id: "dl-per", label: "Slides on a sheet", when: when, opts: [["", "A page each"], ["1", "1"], ["2", "2"], ["4", "4"], ["6", "6"]], get: function () { return paper.per; }, set: function (v) { paper.per = v; } },
      { ctl: "seg", id: "dl-by", label: "Beside them", when: function () { return when() && !!paper.per; }, opts: [["", "Nothing"], ["notes", "Notes"], ["lines", "Lines"]], get: function () { return paper.by; }, set: function (v) { paper.by = v; } }]);
  }
  function paperSays() { return el("p", { class: "pz-paper", id: "dl-paper", text: HOSTED ? "A report file: open it and print it, or save it as PDF" : "The print window opens: choose Save as PDF there." }); }
  function printed(how) { return how === "file" ? "Done. Open the report and print it, or save it as PDF." : "Choose Save as PDF in the print window."; }
  // ---- a page read by itself (a dashboard, a page of the portal) in the same Download window (step AF-E1; the audit's finding F3, row
  // 39; the owner's observation 326: "Download (the one window on both)"): the window a presentation uses, the same card, the same
  // row of kinds, the same Steps row and the same Download button; it holds that one page (no list of pages, no cover to type: its
  // files are the page's own, made by the page's own writers, `pg.kinds`: [{ k, name, line, go(tell) -> a promise of what is said at its end
  // (none: "Done."; { to }: the address of what was made, which opens), act: the button's word (none: "Download") }], k "html" | "pdf" | "lines" | "slides" | "deck" | "steps"); "steps" is the Steps row of the presentation file. Its tick Information only was deleted by
  // step CS1 (observation 391). Nothing a page's own menu offered is lost: that menu is deleted from the codebase. `pg.under(win)` (step OUT): the page's own part under the kinds, { el, paint() },
  // handed { kind(), paint(), close() }: a data source says there what goes into the file
  // a file is made once every formula in it can be worked out (step FN3: the later functions' rules come after the first screen; where they do not come, it is refused in words)
  function ruled(go) { var F = PORTAL.formula; return F && F.ready && !F.born() ? F.ready().then(go) : go(); }
  function openPage(pg) {
    var K = {}; pg.kinds.forEach(function (x) { if (x && x.k && typeof x.go === "function") K[x.k] = x; });
    var ORDER = ["html", "pdf", "slides", "lines", "deck"].filter(function (k) { return K[k]; }); pg.kinds.forEach(function (x) { if (x && K[x.k] === x && !KINDS[x.k] && x.k !== "steps" && ORDER.indexOf(x.k) < 0) ORDER.push(x.k); }); if (!ORDER.length) return;      // a kind of its own after the known ones (step DA4g1)
    var kind = ORDER[0], stepsBy = "one", shut = el("button", { type: "button", class: "tb", text: "Close" }); shut.addEventListener("click", function () { close(); });
    var radios = ORDER.map(function (k) { var b = kindTile(k, K[k].line, K[k]); b.addEventListener("click", function () { if (kind !== k) { kind = k; state.textContent = ""; } paint(); }); return b; });      // what was said of the kind before goes with it (point F262)
    var kinds = el("div", { class: "seg pz-kinds", role: "radiogroup", "aria-label": "Download as" }, radios);
    function stepsOn() { return !!(kind === "deck" && K.deck && K.steps); }
    var stepsRow = PORTAL.panel.rows([{ ctl: "seg", id: "dl-steps", label: "Steps on a slide", opts: [["one", "One slide, everything shown"], ["each", "A slide per step"]], when: stepsOn, get: function () { return stepsBy; }, set: function (v) { stepsBy = v; } }]);
    var says = notesRow(function () { return !!K[kind].notes; });
    // (step FL2) a kind that holds less than the whole says so in the window, not on hover alone (`tells`: its `line`), since a sheet's filter is still there the next day
    // what goes into the file for its filters' sake alone (step SF2): three names at most, then how many more
    var brings = el("small", { class: "pn-un", id: "dl-brings" }), onPaper = paperSays();
    function bringsPaint() { var x = K[kind].extra || [], n = x.length - 3; brings.hidden = !x.length; brings.textContent = x.length ? "Its filters bring their columns too: " + x.slice(0, 3).join(", ") + (n > 0 ? " and " + n + " more" : "") : ""; }
    var make = el("button", { type: "button", class: "tb pz-go", id: "dl-go", text: "Download" }), state = el("span", { class: "pz-state", "aria-live": "polite" });
    function chosen() { return stepsOn() && stepsBy === "each" ? K.steps : K[kind]; }
    var own = pg.under ? pg.under({ kind: function () { return kind; }, paint: function () { paint(); }, close: function () { close(); } }) : null;
    function paint() { kindsPaint(radios, kind); if (own) own.paint(); stepsRow.paint(); says.paint(); bringsPaint(); onPaper.hidden = kind !== "pdf"; make.textContent = K[kind].act || "Download"; }
    make.addEventListener("click", function () {
      var c = chosen(), k0 = kind, tell = function (t) { if (kind === k0) state.textContent = t; }; if (!c) return; make.disabled = true; tell("Creating the file\u2026");      // `tell`: a file still being made says nothing under another kind chosen meanwhile, but that it failed
      var job; try { job = Promise.resolve(ruled(function () { return c.go(tell); })); } catch (e) { job = Promise.reject(e); }
      job.then(function (t) { if (t && t.to) { close(); location.hash = t.to; return; } tell(typeof t === "string" && t ? t : "Done."); }, function (e) { state.textContent = e && e.name === "AbortError" ? "" : e && e.message ? "Could not create the file: " + e.message : "Not downloaded."; }).then(function () { make.disabled = false; });
    });
    paint();
    panel = PORTAL.win.open({ cls: "dl", attrs: { "data-page": pg.page || "" }, title: "Download", line: el("p", { class: "pz-pg" }, [el("b", { translate: "no", text: pg.name || "" }), " ", el("span", { text: "Choose the file to make of this page." })]),
      body: el("div", { class: "pz-dl" }, [kinds, own && own.el, onPaper, stepsRow.el, says.el, brings].filter(Boolean)), said: state, foot: [shut, make], closed: gone });
    make.focus();
  }
  function open(mode, pg) {
    if (panel) return;
    if (mode === "download" && pg && Array.isArray(pg.kinds)) { openPage(pg); return; }
    // inside a presentation with no slide (its page, its cover, its closing) there is nothing to make a file of, and that is said: never the window over every
    // other presentation's slides under this one's name (step SW2, point F431)
    var none = mode === "download" && S.decks && S.decks.of ? S.decks.of(here()) : null; if (none && !none.length) { S.say("Nothing to download yet: this presentation has no slide."); return; }
    work = mode === "download" ? "download" : "present"; list.after = null; startHere = null;
    var rowsOl = el("ol", { class: "pz-rows" });
    rowsEl = pageList(rowsOl, { cls: "pz-row", rows: rowsOf, keep: saveRows, incl: function (t) { return "Include " + t; }, after: function () { if (startHere) startHere.hidden = all().indexOf(here()) < 1; if (list.after) list.after(); } });
    var shut = el("button", { type: "button", class: "tb", text: "Close" }), foot, form = null, first, said = null;
    shut.addEventListener("click", function () { close(); });
    if (work === "present") {
      flowStart();
      var reset = el("button", { type: "button", class: "tb", text: "Reset order" });      // the Download window has none (observation 391): its pages are reordered by dragging or their arrows
      var go = el("button", { type: "button", class: "tb pz-go", id: "pz-start", text: "Start presenting" });
      startHere = el("button", { type: "button", class: "tb", text: "Start from this page" });
      go.addEventListener("click", function () { close(); stop(); start(0); });
      startHere.addEventListener("click", function () { var i = all().indexOf(here()); close(); stop(); start(Math.max(0, i)); });
      reset.addEventListener("click", function () { sec = S.set ? null : tidySec(null, true); secList(); if (!all().length) allStart(); keep(); list(); });
      foot = [shut, reset, startHere, go]; first = go;
    } else {
      picks = secList().map(function (p) { return { id: p.id, on: !offEye(p.id) }; });      // a hidden slide starts out of the file (step PS1), as it is out of the show
      // on a presentation's own page (or its cover's or closing's): its slides alone are ticked, in its order, and the title is its cover's
      // (plan step S12d: the file of that presentation alone holds its own cover and closing)
      // step N2 (the owner's observation 78): inside a presentation (its page of slides, one of its slides, its cover or closing) the window
      // offers that presentation alone: its slides in its order, no other page of the app (the home offers every page)
      var dkH = S.decks && S.decks.of ? S.decks.of(here()) : null, dkE = dkH && dkH.length && S.decks.ends ? S.decks.ends.play(dkH) : null;
      var dkPicks = function () { return dkH.filter(function (id) { return secList().some(function (p) { return p.id === id; }); }).map(function (id) { return { id: id, on: !offEye(id) }; }); };
      if (dkH) picks = dkPicks();
      var today = S.lang.day(), kind = "html";
      var dkD = dkH ? dkOfRow(dkH[0]) : null, cv = { title: (dkE && dkE.says) || (dkD && dkD.title) || PORTAL.company.product, by: "", date: today };
      function own(k) { return { get: function () { return cv[k]; }, set: function (v) { cv[k] = v; } }; }
      function covered() { return kind !== "pics"; }      // a picture has the words its slides have
      var cover = PORTAL.panel.rows([Object.assign({ ctl: "text", id: "dl-title", label: "Title on the cover", when: covered }, own("title")), Object.assign({ ctl: "text", id: "dl-by", label: "Presented by", when: covered, place: S.lang && S.lang.t ? S.lang.t("Your name") : "Your name" }, own("by")), Object.assign({ ctl: "text", id: "dl-date", label: "Date", when: covered }, own("date"))]);
      // the kinds of file as the one rail (observations 391, 403): HTML, the presentation file (the portal's own package) and the PDF report; Whole portal and
      // Information only were deleted from the codebase by step CS1
      var tiles = [kindTile("html", "A presentation that opens in a browser: cover, the chosen pages, closing slide"),
        PORTAL.deckfile && PORTAL.deckfile.pkg ? kindTile("deck", "One slide per page in the default design theme, with cover and closing slide") : null,
        kindTile("pdf", "Each slide a page at its own shape, or handouts and notes pages, to print or to save as PDF"), kindTile("pics", "Each slide a sharp picture (PNG): one by itself, several in one zip")].filter(Boolean);
      tiles.forEach(function (b) { b.addEventListener("click", function () { var k = b.getAttribute("data-k"); if (kind !== k) { kind = k; state.textContent = ""; } paintKind(); }); });
      var kinds = el("div", { class: "seg pz-kinds", role: "radiogroup", "aria-label": "Download as" }, tiles);
      var make = el("button", { type: "button", class: "tb pz-go", id: "dl-go" }), state = el("span", { class: "pz-state", "aria-live": "polite" });
      var stays = el("p", { class: "pz-stays", id: "dl-stays" });      // the hidden slides that stay out, said (step PS1)
      function chosen() { return picks.filter(function (p) { return p.on; }).map(function (p) { return p.id; }); }
      // a slide with steps (plan step S14b, decision 584): asked for a presentation program alone, and only while a slide chosen has steps; one slide with
      // everything shown, or a slide per step, the first chosen each time the window opens
      var stepsBy = "one";
      function stepsOn() { return kind === "deck" && chosen().some(function (id) { return stepsOf(id) > 0; }); }
      var stepsRow = PORTAL.panel.rows([{ ctl: "seg", id: "dl-steps", label: "Steps on a slide", opts: [["one", "One slide, everything shown"], ["each", "A slide per step"]], when: stepsOn, get: function () { return stepsBy; }, set: function (v) { stepsBy = v; } }]);
      var says = notesRow(function () { return kind === "html" || kind === "deck"; });
      paper = { per: "", by: "" }; var sheetsRow = paperRows(function () { return kind === "pdf"; }), onPaper = paperSays();
      // pictures (point P92): the slide that shows, or every one ticked
      var one = /^slide-/.test(here()) && dkH && dkH.indexOf(here()) >= 0 ? here() : "", picsOf = one ? "one" : "all";
      var picsRow = PORTAL.panel.rows([{ ctl: "seg", id: "dl-pics", label: "Pictures of", when: function () { return kind === "pics" && !!one; }, opts: [["one", "This slide"], ["all", "The slides ticked"]], get: function () { return picsOf; }, set: function (v) { picsOf = v; paintKind(); } }]);
      function onePic() { return kind === "pics" && one && picsOf === "one"; }
      function paintKind() {
        kindsPaint(tiles, kind);
        var n = onePic() ? 1 : chosen().length, pp = n + (n === 1 ? " page" : " pages"); make.disabled = !n;
        make.textContent = kind === "pdf" ? "Make the PDF" : "Download " + pp + " as " + (kind === "html" ? "HTML" : "PowerPoint"); if (kind === "pics") { n = onePic() ? 1 : written(chosen()).length; make.textContent = n === 1 ? "Download 1 picture" : "Download " + n + " pictures"; }
        stepsRow.paint(); says.paint(); sheetsRow.paint(); picsRow.paint(); onPaper.hidden = kind !== "pdf"; cover.paint();
        var h = picks.filter(function (p) { return !p.on && offEye(p.id); }).length; stays.hidden = !h; stays.textContent = !h ? "" : h === 1 ? "1 hidden slide is left out." : h + " hidden slides are left out.";
      }
      list.after = paintKind;
      make.addEventListener("click", function () {
        var ids = onePic() ? [one] : chosen(), SL = S.slides; if (!ids.length) return;
        if (SL && SL.unread && SL.unread(ids) && ids.some(function (x) { return /^slide-/.test(x); })) { state.textContent = "Reading your slides\u2026"; make.disabled = true; SL.answered(ids).then(function () { make.disabled = false; make.click(); }, function (e) { make.disabled = false; state.textContent = e.message; }); return; }      // never a file of slides that could not be read (step HF10)
        var k0 = kind, tell = function (t) { if (kind === k0) state.textContent = t; }; make.disabled = true; tell("");
        var job = ruled(function () { return kind === "pdf"
          ? S.savePdf(ids, { title: cv.title.trim(), by: cv.by.trim(), date: cv.date.trim() }, tell, { per: +paper.per || 0, by: paper.by }).then(function (how) { tell(printed(how)); })
          : kind === "pics"
          ? S.savePictures(ids, { title: cv.title.trim(), by: cv.by.trim(), date: cv.date.trim() }, tell, { ends: !onePic(), no: onePic() ? written(picks.map(function (p) { return p.id; })).indexOf(one) + 1 : 0 }).then(function (n) { tell(n === 1 ? "Done. The picture is saved." : "Done. " + n + " pictures in one zip."); })
          : kind === "html"
          ? Promise.resolve().then(function () { tell("Creating the file…"); return S.saveHtml(ids, { title: cv.title.trim(), by: cv.by.trim(), date: cv.date.trim() }); }).then(function () { tell("Done. The file opens with the cover, has " + ids.length + (ids.length === 1 ? " page" : " pages") + " and ends with the closing slide."); })
          : exportDeck({ title: cv.title.trim(), by: cv.by.trim(), date: cv.date.trim(), steps: stepsOn() ? stepsBy : "one" }, tell, ids).then(function (r) { tell("Done. The file has the cover, " + ids.length + (ids.length === 1 ? " page" : " pages") + " and the closing slide." + asPictures(r)); if (kind === k0 && stoodSaid(r)) { state.appendChild(document.createTextNode(" ")); state.appendChild(el("span", { text: stoodSaid(r) })); } }); });
        job.then(null, function (e) { state.textContent = e && e.message ? "Could not create the file: " + e.message : "Not downloaded."; }).then(function () { make.disabled = false; });
      });
      form = el("div", { class: "pz-dl" }, [stays, kinds, onPaper, sheetsRow.el, picsRow.el, stepsRow.el, cover.el, says.el]);
      foot = [shut, make]; first = make; said = state;
    }
    var allOn = el("button", { type: "button", class: "ib", id: "pz-all", title: "Select all pages", "aria-label": "Select all pages" }, [icon(["M4 5h16v14H4z", "M8 12l3 3 5-6"])]);
    var allOff = el("button", { type: "button", class: "ib", id: "pz-none", title: "Unselect all pages", "aria-label": "Unselect all pages" }, [icon(["M4 5h16v14H4z"])]);
    allOn.addEventListener("click", function () { rowsOf().forEach(function (p) { p.on = true; }); saveRows(); list(); });
    allOff.addEventListener("click", function () { rowsOf().forEach(function (p) { p.on = false; }); saveRows(); list(); });
    var dl = work === "download";
    panel = PORTAL.win.open({ cls: dl ? "dl" : "", label: dl ? "Download" : "Presentation", title: dl ? (dkH ? "Download this presentation" : "Download") : "Presentation", tools: [dl ? null : rowsEl.pencil(), allOn, allOff], full: { key: dl ? "download" : "present", id: "pz-winfull" },
      line: el("p", { text: dl && dkH ? "Its slides, in its order, with its own cover and closing. Switch a slide off to leave it out." : dl ? "Switch on the pages to put in the file. Drag a page, or use its arrows, to change their order." : "Drag a page to change the order, or use its arrows. Switch a page off to leave it out. Presenting follows this order." }),
      body: [rowsOl, form], said: said, foot: foot, closed: gone });
    list(); first.focus();
  }
  // nothing is on before the reader has chosen, and there would be nothing to start: until the reader chooses, the window Present
  // starts with every page on, a hidden slide off, as a presentation presented by itself (step FX11, decision 5696)
  function allStart() { var ids = secList().map(function (p) { return p.id; }), on = S.decks && S.decks.shows ? S.decks.shows(ids) : ids; secList().forEach(function (p) { p.on = on.indexOf(p.id) >= 0; }); }
  // asked by the window and by a wall screen that loaded itself afresh (step FX15): what was never chosen is never kept, so it is said again
  function flowStart() { if (!S.set && (!all().length || !secStamp)) allStart(); }      // `all` first: it reads what was kept
  function gone() { panel = null; }
  function close() { if (panel) panel.close(); }

