  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: countOf, coverOff, cvDeco, dashApp, dashOff, dashStep, drawSpecial, dressSpecial, fitOf, frame, headOf, numBase, placeStage, readOn,
    selfGround, shownNo, specialBox
  uses deck.js: cols, el, EN, endCols, endLook, endOf, F, fileData, here, now, offEnd, PAGES, PV, PX, R, S, SH, slides, special, SW, titleOf, upOf,
    worn, wornFiles
  uses mode.js: anPlay, ctl, dir, fileDraw, heads, on, parts, place, root, slideOf, stage, step
  uses paging.js: PG, pgLay, pgReady
  uses corner.js: nav, navCorner, placeNav
  uses show.js: arrive, calm, darkFace, groundCss, groundOf, leave, leaving, lum, moveSet, shown (set)
  uses shapes.js: fmtOf, liftPlace, liftTiles, plTiles, textWords, unlift
  uses paper.js: XC
  uses export.js: legible
  */
  // ---- the house's own Main around a page and its own cover and closing slide (plan step S3; with no slide template), drawn by the
  // canvas's renderer (templates/canvas.js, PORTAL.canvas.draw) against the ground that shows, so on a dark one a word that could
  // not be read is white (the renderer's rule); a logo and a picture keep their own colours on any ground (step FX28)
  function selfGround(hex) { return { a: hex, b: "", dark: lum(hex) < 0.2 }; }      // a slide's own ground, as the show's ground is said
  function cvDeco() {
    if (!parts.cv || !PORTAL.canvas) return;
    var g = (on ? groundOf() : null) || selfGround(F.ground || "#FFFFFF");
    parts.cv.textContent = ""; PORTAL.canvas.draw(parts.cv, (F.plan || {}).objs || [], { px: PX, ground: g.a, which: "main", theme: worn(), files: wornFiles(), colours: cols() });
  }
  // the house's own cover or closing slide, or one the theme designs (`own`: its objects, ground, picture and files, in the theme's look)
  function cvSpecial(box, which, words, own) {
    var C = PORTAL.canvas, c = own || C.canvas(C.house(), which), P = C.palette(endCols(own)), g = C.ink((c.ground || {}).c, P) || "#FFFFFF", wf = wornFiles();
    var o = own ? { look: endLook(own), files: own.files, colours: endCols(own) } : { colours: cols(), files: undefined };      // a logo box with no file of its own shows nothing (round step R1; before: the logo the company's settings name
    box.classList.add("pz-cvs"); box.style.backgroundColor = g;
    box._cv = function (ground) {
      var gr = ground || selfGround(g); box.textContent = "";
      if (own && own.gpic && !ground) C.groundPic(box, { pic: own.gpic }, { gpic: own.gpic.src, gsize: own.gpic }, PX, P);      // its picture, under what it draws (a dark ground of the show takes its place)
      C.draw(box, c.objs || [], Object.assign({ px: PX, ground: gr.a, words: words, which: which }, o));
    };
    box._cv(null);
  }
  // a file of the theme's own made editable (step S8): its layout's and master's drawing, then its objects (the canvas's renderer, each
  // shape of the file drawn from it where its object stands), its animations by what still stands (PORTAL.canvas.animFor)
  function fileSpecial(box, which, E, fu, words) {
    var C = PORTAL.canvas, fd = fileDraw(fu.d, fu.parts, { w: SW / PX, h: SH / PX }), g0 = (fu.d.ground || {}).color || "#FFFFFF";
    box.classList.add("pz-cvs"); box.style.backgroundColor = g0;
    box._cv = function (ground) {
      var gr = ground || selfGround(g0); box.textContent = "";
      fd.under(box, !!ground);
      C.draw(box, E.objs || [], { px: PX, ground: gr.a, words: words, which: which, look: endLook(E), files: E.files, file: fd.file, colours: endCols(E) });
      if (ground) dressDraw(box, ground);
    };
    box._cv(null);
    var ff0 = C.fromFile(fu.d, which); box._fa = C.animFor(fu.d.anim, E.objs, ff0.pmap, ff0.groups);
  }
  function dressSpecial() {
    cvDeco();
    var box = stage && stage.querySelector(".pz-special.closing.plain:not(.pz-out)"), g = on ? groundOf() : null; if (!box) return;
    var dark = g && g.dark ? g : null;
    box.style.backgroundColor = dark ? "transparent" : box._bg;
    if (box._cv) { box._cv(dark); return; }                        // the house's own closing slide (or a file's made editable): drawn again on the ground that shows
    dressDraw(box, dark);
  }
  // a file's own drawing on the ground that shows: on a dark one, a colour below 4.5 to 1 white, a picture as it is
  function dressDraw(box, dark) {
    var HEXC = /^#[0-9a-f]{6}$/i;
    Array.prototype.forEach.call(box.querySelectorAll(".pz-draw *"), function (n) {
      ["fill", "stroke", "stop-color"].forEach(function (k) {
        var was = n.getAttribute("data-" + k) || n.getAttribute(k); if (!was || !HEXC.test(was)) return;
        n.setAttribute("data-" + k, was); n.setAttribute(k, dark && !legible(was, dark) ? "#FFFFFF" : was);
      });
    });
    Array.prototype.forEach.call(box.querySelectorAll(".pz-tx span"), function (n) { var was = n.dataset.c; if (was && HEXC.test(was)) n.style.color = dark && !legible(was, dark) ? "#FFFFFF" : was; });
  }
  function drawSpecial() {
    if (!stage) return;
    var old = stage.querySelector(".pz-special:not(.pz-out)"), was = shown, stood = -1;
    if (old && old._an) { if (old._sp === special) stood = old._an.at(); old._an.finish(); }      // its animations end where they are going
    if (old && old._sp === special) { old.remove(); old = null; was = null; }      // the same slide drawn again (a new size, a new title): nothing leaves
    placeStage();
    stage.classList.toggle("special", !!special); if (ctl) ctl.classList.toggle("special", !!special);
    Object.keys(S.hosts).forEach(function (v) { S.hosts[v].style.visibility = special ? "hidden" : ""; });
    if (!special) { if (old) { shown = null; moveSet(); leave(old, true); } return; }
    var box = specialBox(special === "@cover" ? "cover" : "closing"), d = box._d;
    stage.appendChild(box); dressSpecial(); var no = special === "@cover" && parts.num && !parts.num.hidden ? numOf("@cover") : ""; if (no) { no = [parts.num.cloneNode(false), no]; no[0].textContent = no[1]; box.appendChild(no[0]); }      // the cover's own number, where the theme counts it (step PS1)
    box._sp = special; moveSet(); if (old || was) leave(old || was, !!old, null, old ? null : headOf(was)); shown = null; arrive(box);
    // its own animations (a cover or a closing slide of a theme's own): played once the slide is in; coming back to it, it stands finished
    box._an = d && d.anim ? anPlay(box, d) : null;
    if (box._an) {
      if (stood >= 0) box._an.resume(stood, 200);
      else if (dir < 0) box._an.finish();
      else box._an.start(document.documentElement.getAttribute("data-pz-move") === "none" ? 0 : (parseFloat(document.documentElement.style.getPropertyValue("--pz-dur")) || 0.6) * 1000);
      box.classList.add("pz-animated");                              // a click on the slide plays its next step, as in a presentation program
      box.addEventListener("click", function (e) { if (on && box._an && box._an.more() && !(S.editing && S.editing())) { e.stopPropagation(); step(1); } });
    }
  }
  // a cover or a closing slide drawn (`w`), for the show and for a design theme's Preview (`S.present.sheet`, step TH-G); its file's
  // animations as `_d`, for whoever plays them
  function specialBox(w) {
    // the house's own cover and closing slide (a closing with no picture of its own: "plain", it takes a dark ground); one the theme
    // designs, drawn from its canvas; a file of the theme's own, beside the portal's own package; a file of the theme's own made
    // editable and changed (step S8): its own drawing under its objects, its animations by what stands
    var cover = w === "cover", E0 = endOf(w), fu = E0 && E0.up ? fileData(w) : null, own = E0 && !E0.up ? E0 : null, up = own || fu ? null : upOf(w);
    var hc = !((PORTAL.canvas.canvas(PORTAL.canvas.house(), "closing").ground || {}).pic);
    var plain = own ? !own.gpic : fu ? !!fu.slide.plain : up ? !!up.slide.plain : hc;
    var box = el("div", { class: "pz-special " + (cover ? "cover" : "closing" + (plain ? " plain" : "")) }), m = XC || S.cover || (PV && PV.cover) || {}, en = EN();
    // the cover's words: the title the download asked for, else the presentation's own (a presentation of one's own: the title typed on
    // its cover, else its name), else the product's; the presenter and the date as the download gave them (a presenter's line typed on a
    // presentation's own cover stays where the download names no presenter)
    var d = up ? up.screen : null, byline = cover ? (m.by ? "Presented by: " + m.by + (m.date ? "   |   " : "") : "") + (m.date || "") : "", ttl = m.title || (en && en.says) || PORTAL.company.product, byW = en && en.by && !m.by ? "" : byline;
    if (fu) { fileSpecial(box, w, E0, fu, cover ? { title: ttl, by: byW } : {}); d = box._fa && box._fa.steps.length ? { anim: box._fa, w: fu.d.w, h: fu.d.h } : null; }
    else if (own) cvSpecial(box, w, cover ? { title: ttl, by: byW } : {}, own);
    else if (up) slideOf(box, d, ttl, byline, up.parts, { w: SW / PX, h: SH / PX });
    else cvSpecial(box, w, cover ? { title: ttl, by: byW } : {});
    box._bg = box.style.backgroundColor; box._d = d;
    return box;
  }
  // the slide fitted to the window, centred. On a phone and a tablet (`PORTAL.phoneNav`) the slides' list and Home stand in the screen's
  // corner, never on the slide (observation 442, the owner's "Off the slide"): where neither the band above the slide nor the one beside it
  // holds them, the slide is made just small enough that the one which costs it less does
  function fitOf() {
    var W = window.innerWidth, H = window.innerHeight, s = Math.min(W / SW, H / SH);
    if (navCorner()) {
      var r = nav && nav.offsetHeight ? nav.getBoundingClientRect() : { bottom: 56, right: 108 }, g = 12, dn = r.bottom + g, dr = r.right + g;
      if ((H - SH * s) / 2 < dn && (W - SW * s) / 2 < dr) s = Math.max(Math.min(W / SW, (H - 2 * dn) / SH), Math.min((W - 2 * dr) / SW, H / SH));
    }
    return { s: s, left: (W - SW * s) / 2, top: (H - SH * s) / 2 };
  }
  function placeStage() {                                           // the frame, scaled to the window and centred in it
    var fit = fitOf(), s = fit.s, left = fit.left, top = fit.top;
    if (stage) stage.style.transform = "translate(" + left + "px," + top + "px) scale(" + s + ")";
    headFit(s);
    placeNav(left, top, s);
  }
  // the holder of the title lies inside the scaled frame: a motion written in the window's units is given them in the frame's own
  function headFit(s) { if (!parts.head) return; var h = parts.head.style; h.setProperty("--pz-k", "1"); h.setProperty("--pz-vw", window.innerWidth / 100 / s + "px"); h.setProperty("--pz-vh", window.innerHeight / 100 / s + "px"); }
  function headOf(host) { return host && host._head ? host._head.cloneNode(true) : null; }      // the title as that page last showed it
  function headCopy() { if (!parts.head) return null; var c = parts.head.cloneNode(true); c.classList.remove("pz-in-next", "pz-in-prev", "pz-run"); c.setAttribute("aria-hidden", "true"); return c; }
  // a page's number, by the presentation's one count (step PS1: PORTAL.shell.decks.count, asked by the strips too): the cover has no number and is
  // not counted unless the theme's page number says "On the cover"; "3 of 8" counts the slides alone, never the closing. A presentation file's
  // own field says the same (`planNum`, `firstNum`, by `numBase`)
  function countOf(ids) { return S.decks && S.decks.count ? S.decks.count(ids, !coverOff()) : { of: {}, cover: 0, last: 0 }; }
  function shownNo() { return countOf(slides().filter(function (x) { return x.charAt(0) !== "@"; })); }
  function numBase(ids) { return countOf(ids || slides().filter(function (x) { return x.charAt(0) !== "@"; })).first || 1; }      // the first slide's number
  function coverOff() { if (PG) return true; var e = EN(); return e ? !e.cover || !!e.cover.off : offEnd("cover"); }
  function numOf(id) {
    var c = shownNo(), p = id === "@cover" ? c.cover : c.of[id]; if (!p) return "";
    return c.reads === "nof" ? p + " of " + c.last : c.reads === "page" ? "Page " + p : String(p);
  }
  function frame(host) {                                            // lay the showing page out as a slide
    if (!on || !host || (leaving && leaving.node === host)) return;      // the slide that leaves keeps the fit it has
    var fit = fitOf(), s = fit.s, left = fit.left, top = fit.top;
    stage.style.transform = "translate(" + left + "px," + top + "px) scale(" + s + ")";
    headFit(s);
    placeNav(left, top, s);
    if (parts.title._own) { parts.title.style.cssText = parts.title._base; parts.sub.style.cssText = parts.sub._base; parts.title._own = false; }      // a slide of one's own set its title apart: the frame's own again
    if (host._cvBoard) pgReady(host, here(), s);                            // a dashboard's pages (step HD1)
    host.removeAttribute("data-pz-read"); host.toggleAttribute("data-pz-titled", !F.title.off && !readOn());      // the slide's title stands over it, so the page's own does not (step FX14)
    if (!host.hasAttribute("data-canvas") && readOn()) { readFrame(host); return; }
    if (host.hasAttribute("data-canvas") && host._cvShow) { dashOff(host); cvFrame(host, s, left, top); return; }
    if (host._cvBoard && host._cvBoard()) { cvFrame(host, s, left, top, true); return; }      // a dashboard whose board shows: in the slide's own frame (plan step DP1)
    dashOff(host);
    stage.classList.remove("pz-own");
    host.style.cssText = "position:fixed;left:0;top:0;z-index:31;transform-origin:0 0" + (special ? ";visibility:hidden" : "") + groundCss();
    plTiles(host);
    var lift = liftTiles(host);                                        // the tiles that go into the boxes leave the page's flow before it is fitted to Main
    var id = here(), p = place(PAGES[id] ? id : Object.keys(PAGES)[0], host, F.title.w, 1), a = p.fit;
    host.style.transform = "translate(" + (left + s * (p.box.x * PX + (p.box.w * PX - a.w * a.k) / 2)) + "px," + (top + s * (p.box.y * PX + (a.loose ? (p.box.h * PX - a.h * a.k) / 2 : 0))) + "px) scale(" + a.k * s + ")";
    liftPlace(lift, { x: p.box.x * PX + (p.box.w * PX - a.w * a.k) / 2, y: p.box.y * PX + (a.loose ? (p.box.h * PX - a.h * a.k) / 2 : 0) }, a.k);
    host.style.setProperty("--pz-k", String(a.k * s));             // what a transition that scales the slide moves it back by
    parts.title.textContent = p.title; parts.title.style.fontSize = p.size + "px"; parts.title.style.visibility = F.title.off ? "hidden" : "";
    parts.title.style.left = F.title.x * PX + "px"; parts.title.style.top = F.title.y * PX + "px"; parts.title.style.width = F.title.w * PX + "px";
    parts.title.style.height = p.high * PX + "px";
    parts.title.style.whiteSpace = p.lines > 1 ? "normal" : "nowrap";
    parts.sub.textContent = ""; parts.sub.hidden = true;                // a page has no subtitle: it starts at the subtitle's line (`plan`)
    textWords(parts.title, fmtOf("title"));
    host._head = headCopy();
    var pages = slides().filter(function (x) { return x.charAt(0) !== "@"; }), n = pages.indexOf(id), NUM = (F.plan || {}).num;
    var pgN = n >= 0 ? numOf(id) : "";
    // the page's number where the Main puts it; with no number object of its own (on or off), the legal line holds the number
    parts.foot.textContent = [F.footer, !NUM && pgN ? "Page " + pgN : ""].filter(Boolean).join("  |  ");
    if (parts.num) parts.num.textContent = NUM && !NUM.off && pgN ? pgN : "";
  }
  // a page presented on a phone (observation 368 (b): "Even in presentation mode on a phone, it should appear in the same view as when I
  // click on individual slides"): a page or a dashboard is not laid out as a wide slide and shrunk to the phone's width (a small picture,
  // its words unreadable): it stands as it reads on the phone, at the screen's width, scrolled up and down under the show's corner keys
  // and over its bar, on the show's ground; the steps, Next and Back, the transitions and the bar are the show's as ever. A slide drawn
  // from its canvas already reads at the phone's width, so it keeps its frame; a wider screen too
  function readOn() { return !!(window.matchMedia && window.matchMedia("(max-width:640px)").matches); }
  function readFrame(host) {
    dashOff(host); stage.classList.remove("pz-own");
    host.style.cssText = "position:fixed;left:0;top:0;right:0;bottom:0;z-index:31;overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box;padding:calc(env(safe-area-inset-top,0px) + 64px) 16px calc(env(safe-area-inset-bottom,0px) + 96px)" + groundCss() + ";background:var(--bg)";
    host.setAttribute("data-pz-read", "");      // its own title and lead stand at its top, as it reads (styles/portal.css)
    host.style.setProperty("--pz-k", "1");
    parts.title.textContent = ""; parts.sub.textContent = ""; parts.sub.hidden = true; parts.foot.textContent = ""; if (parts.num) parts.num.textContent = "";
    host._head = headCopy();
  }
  // A slide of one's own drawn from its canvas (views/lib/slide.js, `data-canvas` on its host; step S10a): placed over the whole slide at
  // the frame's own scale, never fitted. Wearing the theme the presentation wears (the default), the frame stands still around it as
  // today (its ground, its drawing, its logo boxes and its page number) and its title and subtitle stand in the frame's head, so they move
  // with the slide; the slide draws its own objects over them. Wearing another theme (or none), it brings its own ground, drawing, title and
  // number in with it, and the frame's still parts step back while it shows (decision 239).
  // A dashboard goes the same way (plan step DP1; the owner's observation 348: "The presentation mode should be a universal, unified
  // engine"): `dash`, its host over the whole slide at the frame's scale, its title and subtitle in the frame's places, the page's
  // number; its own content then stands in Main as one thing (`dashFit`), wearing the theme's tiles, no tile lifted into a box
  function cvFrame(host, s, left, top, dash) {
    var id = dash ? now() : here(), g = groundOf(), pages = slides().filter(function (x) { return x.charAt(0) !== "@"; }), n = pages.indexOf(id), NUM = (F.plan || {}).num;
    // with no ground of the show or of its own, a slide of the presentation's theme stands on the window's face (the reader's dark one
    // too): its words are read against that ground, as the renderer's contrast rule says
    var face = !g && darkFace() ? PORTAL.canvas.hex(getComputedStyle(root).getPropertyValue("--bg")) || "" : "";
    var info = dash ? { same: true, title: titleOf(id), lead: "" } : host._cvShow({ w: SW, h: SH, k: shownNo().of[id] || 0, cnt: shownNo().last, chosen: g && g.key ? g.a : "", face: face, dark: !!(g && g.dark) }) || {};
    unlift(host);
    host.style.cssText = "position:fixed;left:0;top:0;z-index:31;transform-origin:0 0;width:" + SW + "px;height:" + SH + "px;transform:translate(" + left + "px," + top + "px) scale(" + s + ")" + (special ? ";visibility:hidden" : "") + (dash ? groundCss() : "");
    host.style.setProperty("--pz-k", String(s));
    stage.classList.toggle("pz-own", !info.same);
    var pgN = n >= 0 ? numOf(id) : "";
    parts.foot.textContent = [F.footer, !NUM && pgN && info.same ? "Page " + pgN : ""].filter(Boolean).join("  |  ");
    if (parts.num) parts.num.textContent = NUM && !NUM.off && pgN && info.same ? pgN : "";
    if (!info.same) { host._head = null; return; }
    // its title and subtitle in the frame's places (or in its own: `own` of its canvas), as a page's are
    var ow = info.own || {}, T0 = ow.title || null, S0 = ow.subtitle || null, tb = T0 ? Object.assign({}, F.title, T0) : F.title, sb = S0 ? Object.assign({}, F.subtitle, S0) : F.subtitle;
    var p = heads(typeof info.title === "string" ? info.title : titleOf(id), info.lead || "", tb.w, 1, { title: T0, subtitle: S0, near: info.list });      // a slide with no title yet has none on it (decision 340): its name "New slide" is not drawn
    if (T0 || S0) parts.title._own = true;                             // a place of its own over the frame's
    parts.title.textContent = p.title; parts.title.style.fontSize = p.size + "px"; parts.title.style.visibility = F.title.off ? "hidden" : "";
    parts.title.style.left = tb.x * PX + "px"; parts.title.style.top = tb.y * PX + "px"; parts.title.style.width = tb.w * PX + "px";
    parts.title.style.height = p.high * PX + "px";
    parts.title.style.whiteSpace = p.lines > 1 ? "normal" : "nowrap";
    parts.sub.textContent = p.sub; parts.sub.hidden = !p.sub; parts.sub.style.fontSize = p.subSize + "px"; parts.sub.style.whiteSpace = p.subLines > 1 ? "normal" : "";
    if (S0) { parts.sub.style.left = sb.x * PX + "px"; parts.sub.style.top = sb.y * PX + "px"; parts.sub.style.width = sb.w * PX + "px"; parts.sub.style.height = sb.h * PX + "px"; }
    headLook(parts.title, "title", tb, id, info, dash, g, face); headLook(parts.sub, "subtitle", sb, id, info, dash, g, face);
    host._head = headCopy();
    if (dash) { plTiles(host); dashFit(host, p.tall || p.box); }
  }
  // ---- a title and a subtitle wear one look wherever the slide shows (step TX1, point F185, decision 6095). What decides it is the canvas's own renderer, as
  // in the editing screen, the slide read and its small pictures: here its drawing stands in the frame's own heading, which moves with the slide. The
  // frame had a shorter rule of its own, which knew no colour, no weight and no capitals. A title that was given nothing, by hand or by its theme beyond
  // its size, colour, side and bold, is written by the frame as ever
  function headGiven(q) { var f = q && q.f; return !!f && (!!q.mine || Object.keys(f).some(function (k) { return k === "fw" ? f.fw !== 400 && f.fw !== 700 : ["pt", "b", "al", "c"].indexOf(k) < 0; })); }
  function headLook(n, k, at, id, info, dash, g, face) {
    if (!n.textContent) return;
    var C = PORTAL.canvas, th = dash ? worn() : info.doc, P = C.palette(dash ? cols() : info.colours), own = dash ? null : (S.slides.canvas(id.slice(6)) || {}).own;
    var r = C.resolve(th, { title: info.title, lead: info.lead || "", objs: [], own: own }), q = r.objs.filter(function (x) { return x.k === k; })[0]; if (!headGiven(q)) return;
    var chosen = g && g.key ? g.a : "", box = el("div"), s = n.style, w = { left: s.left, top: s.top, width: s.width, height: s.height, fontSize: s.fontSize, visibility: s.visibility };
    C.draw(box, [q], { px: PX, look: r.look, palette: P, files: dash ? wornFiles() : info.files, ground: chosen || face || C.ink((r.ground || {}).c, P) || "#FFFFFF", night: !chosen && !!face, show: true, near: r.objs.concat(info.list || []) });
    if (!box.firstChild) return;
    parts.title._own = true; s.cssText = ""; Object.keys(w).forEach(function (x) { s[x] = w[x]; }); s.fontWeight = "400"; s.letterSpacing = "normal"; s.overflow = "visible";      // the frame's own dress off: it would be worn twice, or handed down
    box.style.cssText += ";position:absolute;left:" + -at.x * PX + "px;top:" + -at.y * PX + "px;width:" + SW + "px;height:" + SH + "px"; n.textContent = ""; n.appendChild(box);
  }
  // ---- a dashboard as a slide (plan step DP1; the owner's observation 348: "The content of the dashboard, when in presentation view,
  // should dynamically adjust based on the screen size and screen type, like it is managed in slides"; chosen: "like a slide, scaled to
  // fit"). Its own content (the view's `#app`) is laid out once, at the designed width (`PORTAL.dashfit.W`, the width at which a page's text is the
  // size the owner judged right), and scaled as one to the width of the box Main leaves (`box`, inches): never laid out again at
  // another width, never a tile taken out of it. One that is taller than the box by no more than a third (`TALL`) is scaled whole to the box's
  // height and stands in the middle; a longer one fills the width and moves inside the box (the wheel, a finger, `dashStep`), so it is
  // never a small picture in the middle. The host itself is the slide: it covers the stage and is scaled with it (`cvFrame`)
  // Since step DP2 the rule itself is a part of its own, `PORTAL.dashfit` (templates/dashfit.js), which a downloaded dashboard file's
  // Present asks too: one fitting rule for a dashboard, app and file. Here the host is marked and Main's box handed in pixels
  function dashApp(host) { return host && host.shadowRoot ? host.shadowRoot.getElementById("app") : null; }
  function dashFit(host, box) {
    var app = dashApp(host); if (!app) return;
    var r = PORTAL.dashfit.lay(app, { x: box.x * PX, y: box.y * PX, w: box.w * PX, h: box.h * PX }, { whole: !!PG && PG.host === host, measure: function () { host.setAttribute("data-pz-dash", ""); pgLay(host, app, box); host.dispatchEvent(new CustomEvent("pz-measure")); } });
    host._pzDash = r;
  }
  function dashOff(host) {                                          // the page as it draws itself again: its content as the view put it
    PORTAL.dashfit.off(dashApp(host));
    if (host && host._pzDash) { host.removeAttribute("data-pz-dash"); host._pzDash = null; }
  }
  // a long dashboard moves by a screenful before the show moves on (the presenter's Next and Back, the Down and Up arrows): -> whether it moved
  function dashStep(by) {
    var id = now(), host = on && !special && R[id] ? S.hosts[R[id].view] : null, app = host && host._pzDash && host._pzDash.long ? dashApp(host) : null; if (!app) return false;
    return PORTAL.dashfit.step(app, by, calm());
  }
