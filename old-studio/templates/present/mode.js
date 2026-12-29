  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: anPlay, at, bar, build, ctl, dir, fileDraw, go, goRel, goTo, heads, KP, label, landAt, on, paint, parts, place, prog, pzSay, root, saidN,
    slideOf, stage, step
  uses deck.js: cols, el, F, FONT, here, MARK, now, OWNF, PAGES, PX, R, S, SH, slides, special (set), SW, TFONT, titleOf, worn
  uses pages.js: cvDeco, dashStep, drawSpecial, frame, shownNo
  uses paging.js: PG, pgAt, pgGo, pgWalk
  uses corner.js: navSoon
  uses show.js: calm, filtPaint, groundApply, nameOf, paintExtras, playAt (set), slPaint
  uses pview.js: pwBlank
  uses time.js: tmSlide
  uses map.js: mpArrive, mpLeave, mpPaint, mpStep
  uses shapes.js: blockWaits, boxCss, brandOn, buildStep, byStep, fmtOf, HX, mark, planDrawn, showPaint, stepsNow, textCss
  set by paging.js: at. Why: a dashboard cut into other pages finds the place of the page that shows again, and its steps, once told, go on from its
    first page. To decide: a way to say where the show stands, without going there.
  set by paging.js: landAt. Why: emptied once a page of a dashboard has come, its last step on where Back led to it. To decide: whoever lets a slide
    come in is told that it was come back to, and nothing has to be emptied.
  set by show.js: at. Why: a start puts it before the first slide, so the slide it then goes to comes in forward. To decide: `go` is told that it is
    the first.
  set by show.js: bar. Why: a start makes the rule by which the show's bar and its two keys come and go. To decide: the bar is made in show.js and
    taken away in shapes.js, while mode.js only asks it; it belongs to the running show.
  set by show.js: ctl. Why: a start builds the show's bar, all its buttons with it. To decide with `bar`.
  set by show.js: label. Why: a start builds the count in the bar; mode.js writes in it at every slide. To decide with `bar`: it is a part of it.
  set by show.js: on. Why: a start says that a show is running, once it has a slide to show. To decide: every file of the show asks this, so it needs
    one keeper, with start and stop beside it.
  set by show.js: prog. Why: a start builds the line of progress over the bar; mode.js gives it its width at every slide. To decide with `bar`.
  set by shapes.js: bar. Why: `stop` ends the rule of the bar and empties it. To decide with the line of show.js: what a start makes, one end takes
    away.
  set by shapes.js: ctl. Why: `stop` takes the show's bar off the page and empties it. To decide with `bar`.
  set by shapes.js: dir. Why: forward for as long as a transition is tried in its window, then as it was; and forward when build steps are switched
    on, so a slide's tiles begin at the first. To decide: the direction is handed to `arrive` and `arm`.
  set by shapes.js: landAt. Why: read and emptied as a slide comes in: come back to by Back, it stands with its last step on. To decide with the line
    of paging.js.
  set by shapes.js: on. Why: `stop` says that no show is running. To decide with the line of show.js.
  set by shapes.js: saidN. Why: `stop` hushes what the show had said last, and forgets which one it was. To decide: mode.js offers the hushing as an
    act of its own.
  set by shapes.js: stage. Why: `stop` takes the frame of the slide off the page; the next start builds it anew (`build`). To decide: mode.js builds
    it, so it offers the taking away too.
  set by export.js: dir. Why: forward for as long as a theme's Preview plays its cover or closing, then as it was. To decide with the line of
    shapes.js.
  */
  // ---- a page as a slide: what goes in the title and subtitle areas, and how the content fits the main area
  // The title of a page (it has no subtitle), and the areas it leaves. `free` is the width, in inches, the title may use;
  // `slack` allows for a font in the presentation file being wider than the font the text was measured in.
  function plan(id, free, slack) { return heads(titleOf(id), "", free, slack); }
  // the title and subtitle as they stand in their areas (a page's, or a slide of one's own drawn from its canvas: step S10a), written as
  // large as the canvas's one rule says (PORTAL.canvas.headFit, step FX27). `o`: a slide's own { title, subtitle } (place and look) and `near`, its things
  function heads(title, sub, free, slack, o) {
    if (F.subtitle.off) sub = "";                                      // a Main whose subtitle is switched off (PORTAL.canvas.frameOf)
    o = o || {};
    var C = PORTAL.canvas, look = C.look(worn()), area = function (k, own) { var a = F[k]; return Object.assign({ id: k, k: k, x: a.x, y: a.y, w: a.w, h: a.h, t: k === "title" ? title : sub }, own || {}, { f: Object.assign({ pt: a.pt, b: a.b }, fmtOf(k) || {}, (own || {}).f || {}) }); };
    var tq = Object.assign(area("title", o.title), o.title ? null : { w: free }), sq = area("subtitle", o.subtitle), near = (o.near || []).concat(((F.plan || {}).objs) || [], F.subtitle.off ? [] : [sq]);
    var t = C.headFit(tq, title, { look: look, fam: TFONT, near: near, slack: slack }), l = C.headFit(sq, sub, { look: look, fam: TFONT, near: near.concat([tq]), slack: slack });
    var whole = { x: F.main.x, y: F.main.y, w: F.main.w, h: F.main.h }, tall = { x: F.main.x, y: F.subtitle.y, w: F.main.w, h: F.main.y + F.main.h - F.subtitle.y };
    return { title: title, sub: sub, size: tq.f.pt * t.k / 72 * PX, subSize: sq.f.pt * l.k / 72 * PX, lines: t.lines, subLines: l.lines, high: t.h || tq.h, box: whole, tall: !sub && t.lines === 1 && !F.subtitle.off ? tall : null };
  }
  // Every page fills the box the same way: its content is laid out at the narrowest width at which, scaled to
  // the full width of the box, it is no taller than the box; it then starts at the box's left edge, spans its full
  // width, and is stretched down to its bottom edge. Pages are never laid out narrower than WMIN, so a page with
  // little on it is not blown up.
  // WMIN is the optimal size: at 1200 a page's 14px text is shown at the size the owner judged right, and no slide is
  // enlarged beyond it. A page with little on it is not stretched to the bottom either (LOOSE): it keeps its own
  // height and stands in the middle of the box.
  var WMIN = 1200, WMAX = 3400, LOOSE = 0.88;
  function fit(host, box) {
    var BW = box.w * PX, BH = box.h * PX, w, h, found = null;
    // parts that would scroll sideways when too narrow (a wide table): a width at which one
    // of them still scrolls would cut content off, so it is not a candidate
    var scrollers = Array.prototype.filter.call(host.shadowRoot.querySelectorAll("*"), function (e) { var o = getComputedStyle(e).overflowX; return o === "auto" || o === "scroll"; });
    host.style.minHeight = ""; host.style.removeProperty("--pz-h");
    for (w = WMIN; w <= WMAX; w += 50) {
      host.style.width = w + "px"; host.dispatchEvent(new CustomEvent("pz-measure")); h = host.offsetHeight || 1;
      if (h * BW / w <= BH && !scrollers.some(function (e) { return e.scrollWidth > e.clientWidth + 1; })) { found = w; break; }
    }
    if (found == null) { var k0 = Math.min(BW / WMAX, BH / h) * 0.998; return { w: WMAX, h: h, k: k0 }; }     // too much even at the widest: scaled whole
    var k = BW / found * 0.999, full = Math.floor(BH / k), own = host.offsetHeight || 1;
    // little on the page: its own height, in the middle of the box, rather than tiles stretched over empty space
    if (found === WMIN && own < full * LOOSE) return { w: found, h: own, k: k, loose: true };
    host.style.minHeight = full + "px"; host.style.setProperty("--pz-h", full + "px");      // nearly full: stretched to the bottom edge of the box
    return { w: found, h: Math.max(full, host.offsetHeight), k: Math.min(k, BH / Math.max(full, host.offsetHeight)) };
  }
  function place(id, host, free, slack) {
    var p = plan(id, free, slack), a = fit(host, p.box);
    // the subtitle is optional: a page without one starts at the subtitle line and uses that space too (the owner's rule)
    if (p.tall) { a = fit(host, p.tall); p.box = p.tall; }
    p.fit = a; return p;
  }

  // ---- what the show says: whatever it is, it leaves with the show (step FX30b; `stop`)
  var saidN = 0;
  function pzSay(t, o) { var n = o ? PORTAL.said.say(t, o) : S.say(t); if (on) saidN = n; return n; }      // `o`: how it is said (a typed number: small and brief, step PS1)
  // ---- presentation mode
  var landAt = "";                                                   // the slide Back leads to: what waits on it has come (step PS1)
  var on = false, at = 0, was = 0, dir = 1, ctl = null, label = null, prog = null, bar = null, stage = null, parts = {};
  var root = document.documentElement;
  function go(i) {
    var s = slides(); if (!s.length) return;
    i = Math.max(0, Math.min(s.length - 1, i));
    mpLeave(s[i]);                                                  // one endless canvas (plan step AL7): the plane stands where the slide that leaves stood
    dir = i >= at ? 1 : -1; if (i !== at) was = at; at = i;         // `was`: the slide last shown (plan step SH1: an action button's Return)
    if (s[i].charAt(0) === "@") { special = s[i]; drawSpecial(); paint(); return; }
    var wasSp = special; special = null; drawSpecial();
    if (pgGo(s[i])) { if (wasSp) mark(PG.host); return; }             // another page of the dashboard that shows (step HD1)
    if (here() === s[i]) { paint(); if (wasSp) mark(S.hosts[R[s[i]].view]); else frame(S.hosts[R[s[i]].view]); mpArrive(); }      // after the cover, the page comes in like any slide
    else { byStep.push(s[i]); location.hash = s[i]; }
  }
  // a slide of the running presentation by its address (step S14c: a click on a thing that goes there): -> whether it moved
  function goTo(to) { if (!on || (S.editing && S.editing())) return false; var i = slides().indexOf(to); if (i < 0) return false; go(i); return true; }
  // along the running presentation (plan step SH1: a click that goes to the next slide, the one before, the first, the last or the slide
  // last shown, as an action button does): -> whether the presentation is running (it stays where it is at either end)
  function goRel(to) {
    if (!on || (S.editing && S.editing())) return false;
    var n = slides().length, i = to === "next" ? at + 1 : to === "prev" ? at - 1 : to === "first" ? 0 : to === "last" ? n - 1 : to === "back" ? was : at;
    if (i !== at && i >= 0 && i < n) go(i); return true;
  }
  // A link on a slide can lead to a page that is not in the deck (extra detail): from there, either arrow goes back
  // to the slide that was showing.
  function step(by) {
    if (S.editing && S.editing()) { pzSay("Save or cancel your changes first."); return; }
    playAt = Date.now(); pwBlank(false);                            // a dark screen is over as soon as the show is moved (step PW1)
    if (mpStep(by)) return;                                         // the whole map shows (plan step AL7): forward flies into the lit place
    if (by > 0 && special && stage) { var sb = stage.querySelector(".pz-special:not(.pz-out)"); if (sb && sb._an && sb._an.next()) return; }      // the slide's own next animation first
    if (by > 0 && slides().indexOf(now()) >= 0 && blockWaits()) return;      // a block waiting for its click comes in first (plan step LO1)
    if (slides().indexOf(now()) >= 0) { var sc = stepsNow(); if (sc && pgWalk(sc, by)) return; }      // a step of this slide's strip first (plan step S14b)
    if (slides().indexOf(now()) >= 0 && buildStep(by)) return;      // a tile of this slide first
    if (dashStep(by)) return;                                       // a long dashboard's next screenful first (plan step DP1)
    if (slides().indexOf(now()) < 0) go(Math.max(0, at)); else { landAt = by < 0 ? slides()[at + by] || "" : ""; go(at + by); }
  }
  function paint() {
    var s = slides(), h = now(), i = s.indexOf(h);
    if (i >= 0) at = i;
    // only the count is shown, in a place of fixed width, so the bar keeps its size from slide to slide (the owner's rule);
    // the slide's name is in the list of slides, and here for a screen reader and on hover
    var name = special ? (special === "@cover" ? "Cover" : "Closing slide") : PAGES[h] || pgAt(h) ? nameOf(h) : PORTAL.company.productShort;
    var ct = shownNo(); label.textContent = ((special ? special === "@cover" && ct.cover : ct.of[h]) || "\u2013") + " / " + ct.last;      // the slides' own numbers (step PS1): a cover and a closing have none
    if (special) S.lang.own(label, null); else S.lang.named(label, name);      // a name a person gave stays as written (step FX27)
    label.title = i >= 0 ? name : name + ": not in the flow, any arrow returns"; label.setAttribute("aria-label", "Slide " + label.textContent + ", " + label.title);
    prog.style.width = (s.length ? (at + 1) / s.length * 100 : 0) + "%";
    ctl.querySelector(".pz-prev").disabled = i >= 0 && at <= 0; ctl.querySelector(".pz-next").disabled = i >= 0 && at >= s.length - 1;
    paintExtras(); showPaint(); filtPaint(); slPaint(); tmSlide(); mpPaint(); if (bar) bar.mark(); navSoon();      // a page drawn for the first time while the pointer is gone
  }
  var AL0 = { center: "center", right: "flex-end" };
  // how a ground's picture fills a slide `k` pixels to the inch (the same four ways as in a presentation program, `planPic`): Fill covers the
  // slide, Fit stands whole inside it, Stretch takes its shape, Tile repeats it at its own size (96 pixels to the inch)
  function picFill(g, k) {
    if (g.fit === "tile") return "background-repeat:repeat;background-size:" + ((+g.w || 96) / 96 * k) + "px " + ((+g.h || 96) / 96 * k) + "px;background-position:0 0";
    return "background-repeat:no-repeat;background-position:center;background-size:" + (g.fit === "fit" ? "contain" : g.fit === "stretch" ? "100% 100%" : "cover");
  }
  function build() {                                                // the slide frame: everything on it except the page's content
    parts.title = el("h1", { class: "pz-title", translate: "no" }); parts.sub = el("p", { class: "pz-sub", translate: "no" });      // a document's own words, never the app's (step FX26)
    parts.foot = el("p", { class: "pz-legal" });
    var PLN = F.plan || {}, NUM = PLN.num || null;                   // what the Main draws around a page: its page number (PORTAL.canvas.frameOf)
    parts.num = el("p", { class: "pz-num", "aria-hidden": "true" }); parts.num.hidden = !NUM || !!NUM.off;
    parts.mark = el("div", { class: "pz-mark" });
    try {                                                           // the animated emblem, with the stylesheet that animates it
      var sh = parts.mark.attachShadow({ mode: "open" }), box = document.createElement("span");
      PORTAL.sheets.put(sh, "base", document.getElementById("css-portal").textContent); PORTAL.sheets.put(sh, "own", ":host{background:none}.mark-box{display:block;width:100%;height:100%}");      // the shared sheet (plan step PF7); on a slide the emblem stands on the slide's ground, its words in their own green
      box.className = "mark-box"; box.innerHTML = JSON.parse(document.getElementById("fp-data").textContent).mark || "";
      sh.appendChild(box);
    } catch (e) {}
    function at(n, b) { n.style.left = b.x * PX + "px"; n.style.top = b.y * PX + "px"; n.style.width = b.w * PX + "px"; n.style.height = b.h * PX + "px"; }
    at(parts.sub, F.subtitle); parts.sub.style.fontSize = F.subtitle.pt / 72 * PX + "px"; parts.sub.style.width = F.subtitle.w * PX + "px";
    // the emblem follows the theme like a view does, so that its words are the light green of the dark theme on a dark slide
    var themed = function () { parts.mark.setAttribute("data-theme", document.documentElement.getAttribute("data-theme") || "light"); };
    themed(); new MutationObserver(function () { if (parts.mark) themed(); if (on) groundApply(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    at(parts.mark, { x: F.title.x + F.title.w - MARK, y: F.subtitle.y - MARK - 0.05, w: MARK, h: MARK });  // top right, as large as the space above the subtitle line allows
    if (NUM && !NUM.off) { at(parts.num, NUM); parts.num.style.fontSize = NUM.pt / 72 * PX + "px"; if (NUM.c) parts.num.style.color = NUM.c; if (AL0[F.subtitle.al]) { parts.num.style.justifyContent = AL0[F.subtitle.al]; parts.num.style.textAlign = F.subtitle.al; } }
    // what the Main draws behind a page, under everything (the canvas's renderer, below)
    parts.back = el("div", { class: "pz-under" });
    // the picture on the ground the theme gives (item f): behind the page and under what the Main draws
    if (PLN.pic && PLN.pic.g && PORTAL.canvas && PORTAL.canvas.groundCss(PLN.pic.g)) { var gg = el("i", { class: "pz-plpic pz-plgrad", "aria-hidden": "true" }); gg.style.cssText = "background:" + PORTAL.canvas.groundCss(PLN.pic.g); parts.back.insertBefore(gg, parts.back.firstChild); }      // its gradient, in the picture's place (observation 471)
    else if (PLN.pic && /^data:image\//.test(PLN.pic.src || "")) { var gp = el("i", { class: "pz-plpic", "aria-hidden": "true" }); gp.style.cssText = "background-image:url(" + PLN.pic.src + ");opacity:" + (1 - (+PLN.pic.a || 0) / 100) + ";" + picFill(PLN.pic, PX); parts.back.insertBefore(gp, parts.back.firstChild); }
    // a Main that centres its titles (or sets them right) has them so here too
    var AL = AL0;
    if (AL[F.title.al]) { parts.title.style.justifyContent = AL[F.title.al]; parts.title.style.textAlign = F.title.al; }
    if (AL[F.subtitle.al]) { parts.sub.style.justifyContent = AL[F.subtitle.al]; parts.sub.style.textAlign = F.subtitle.al; }
    parts.foot.style.left = Math.min(F.title.x, F.main.x) * PX + "px"; parts.foot.style.top = (F.h - 0.35) * PX + "px";
    if (F.titleColor) parts.title.style.color = F.titleColor;
    // the frame's colours are its words' own, which the dark theme and a dark ground turn light (shell.css): the dark face writes the
    // title in the brand colour of the theme the slides wear (--pz-tdk; the app's own for the default theme, another theme's in Preview)
    if (F.title.c) parts.title.style.color = F.title.c;
    var tdk = (cols() || {}).brand; if (HX.test(tdk || "")) parts.title.style.setProperty("--pz-tdk", tdk);
    // what the theme's Main gives: a weight and a subtitle's colour, and a band it draws behind the title
    if (F.title.b != null) parts.title.style.fontWeight = F.title.b ? "700" : "400";
    if (F.subtitle.b != null) parts.sub.style.fontWeight = F.subtitle.b ? "700" : "400";
    if (F.subtitle.c) parts.sub.style.color = F.subtitle.c;
    if (PLN.band) { var bn = el("i", { class: "pz-plband" }); at(bn, PLN.band); bn.style.background = PLN.band.c; parts.back.appendChild(bn); }
    // each area's own format and the places for content the Main draws under the page
    boxCss(parts.title, fmtOf("title")); textCss(parts.title, fmtOf("title"), TFONT); boxCss(parts.sub, fmtOf("subtitle")); textCss(parts.sub, fmtOf("subtitle"), TFONT);
    parts.title._base = parts.title.style.cssText; parts.sub._base = parts.sub.style.cssText;      // what a slide of one's own that sets its title apart gives back (cvFrame)
    var NF = fmtOf("num"); if (NF && NUM && !NUM.off) { boxCss(parts.num, NF); textCss(parts.num, NF, FONT); if (NF.pt) parts.num.style.fontSize = NF.pt / 72 * PX + "px"; if (HX.test(NF.c || "")) parts.num.style.setProperty("color", NF.c, "important"); if (NF.b != null) parts.num.style.fontWeight = NF.b ? "700" : "400"; }
    parts.boxes = el("div", { class: "pz-lgos" }, planDrawn());
    // what the Main draws around a page (its shapes, words, pictures, icons and logo boxes, in paint order: `plan.objs` of the frame)
    // is drawn by the canvas's own renderer, under the page; drawn again when the ground changes
    parts.cv = null;
    if (PLN.objs && PLN.objs.length) { parts.cv = el("div", { class: "pz-cv" }); parts.cv.style.cssText = "position:absolute;inset:0"; parts.back.appendChild(parts.cv); cvDeco(); }
    // the title and the subtitle stand in a holder of their own, as large as the slide: in a transition it takes the same motion
    // as the page (the owner's choice: the title moves with its slide), and a copy of it leaves with the page that leaves
    parts.head = el("div", { class: "pz-head" }, [parts.title, parts.sub]); if (OWNF && OWNF.heading) parts.head.style.fontFamily = TFONT;      // a theme's own heading typeface
    stage = el("div", { class: "pz-stage" }, [parts.back, parts.head, parts.mark, parts.foot, parts.num, parts.boxes]);
    brandOn(stage);                                                    // the frame, the cover and the closing wear the slides' colours, not the app's (round step R1)
    stage.style.width = SW + "px"; stage.style.height = SH + "px"; stage.style.fontFamily = FONT;
    document.body.appendChild(stage);
  }
  // A cover or a closing slide of a design theme's own file, drawn from what the page's reader made of its first slide
  // (templates/brand.js, `one`: the slide with its layout and master read by the presentation format's own rules and by no shape's name): its
  // ground and its parts in paint order, pieces of SVG (boxes, free forms, pictures, text on a curve; lengths in points) and text
  // boxes, which are laid out here as text. On a cover, the part with the role "title" takes the deck's title and the one with the
  // role "by" the presenter and the date (its own box shows only with them). Nothing here knows what a file's shapes are.
  function media(part, parts) {
    var p = parts && parts[part]; if (!p || !p.b64) return "";
    var ext = part.split(".").pop().toLowerCase(), kind = ext === "svg" ? "image/svg+xml" : ext === "jpg" || ext === "jpeg" ? "image/jpeg" : "image/" + ext;
    return "data:" + kind + ";base64," + p.b64;
  }
  var KP = PX / 72;                                                 // a point on screen
  function rgba(hex, o) { var n = parseInt(hex.slice(1), 16); return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + o + ")"; }
  function runOf(r, text) {
    var sp = el("span", { text: r.cap ? String(text).toLocaleUpperCase() : text });
    sp.style.cssText = "font-family:" + (r.f ? '"' + String(r.f).replace(/["\\;]/g, "") + '", ' : "") + (PORTAL.canvas.standIn ? PORTAL.canvas.standIn(r.f) : "Arial, Helvetica, sans-serif") + ";font-size:" + r.pt * KP + "px;color:" + r.c + ";font-weight:" + (r.b ? 700 : 400)
      + (r.i ? ";font-style:italic" : "") + (r.o != null ? ";opacity:" + r.o : "") + (r.sp ? ";letter-spacing:" + r.sp * KP + "px" : "")
      + (r.sh ? ";text-shadow:" + r.sh[0] * KP + "px " + r.sh[1] * KP + "px " + r.sh[2] * KP + "px " + rgba(r.sh[3], r.sh[4]) : "");
    sp.dataset.c = r.c; return sp;
  }
  function textOf(t, role, words) {                                 // a text box of the file's slide; `words` are put in the place of its own
    var d = el(role === "title" ? "h1" : "div", { class: "pz-tx" + (role === "title" ? " pz-covertitle" : role === "by" ? " pz-coverby" : "") + (role && t.paras[0] && t.h >= 2.4 * t.paras[0].look.pt ? " pz-many" : "") });      // a box that holds two lines or more lets its words wrap, as a presentation program does
    d.style.cssText = "left:" + t.x * KP + "px;top:" + t.y * KP + "px;height:" + t.h * KP + "px;padding:" + [t.ins[1], t.ins[2], t.ins[3], t.ins[0]].map(function (v) { return v * KP + "px"; }).join(" ")
      + ";justify-content:" + (t.anchor === "ctr" ? "center" : t.anchor === "b" ? "flex-end" : "flex-start") + (t.rot ? ";rotate:" + t.rot + "deg" : "");
    var al = (t.paras[0] || {}).al;
    if (t.wrap || role) d.style.width = t.w * KP + "px";
    else { d.style.whiteSpace = "nowrap"; if (al === "center") { d.style.left = (t.x + t.w / 2) * KP + "px"; d.style.translate = "-50% 0"; } else if (al === "right") { d.style.left = (t.x + t.w) * KP + "px"; d.style.translate = "-100% 0"; } }
    t.paras.forEach(function (p, i) {
      if (words != null && i) return;
      var e = el("p"); e.style.cssText = "text-align:" + p.al + ";padding-left:" + (p.ml || 0) * KP + "px;line-height:" + 1.2 * (p.ls || 1) + ";font-size:" + p.look.pt * KP + "px";
      if (words != null) e.appendChild(runOf(p.runs[0] || p.look, words)); else p.runs.forEach(function (r) { e.appendChild(runOf(r, r.t)); });
      d.appendChild(e);
    });
    return d;
  }
  // a slide's own definitions (a gradient, a pattern, a picture's cut) take ids no other drawing of the page has: the same
  // slide may stand twice (the editing screen and the show), or two files' slides side by side. One slide is drawn
  // in several SVGs that point at each other's definitions, so its ids are renamed together, once per slide.
  var owned = 0;
  function own(svgs) {
    var map = {}, tag = "-d" + (++owned), each = function (sel, fn) { svgs.forEach(function (svg) { Array.prototype.forEach.call(svg.querySelectorAll(sel), fn); }); };
    each("[id]", function (e) { map[e.id] = e.id + tag; e.id = map[e.id]; });
    if (!Object.keys(map).length) return;
    each("*", function (e) {
      Array.prototype.forEach.call(e.attributes, function (a) {
        if (a.value.indexOf("url(#") >= 0) e.setAttribute(a.name, a.value.replace(/url\(#([^)]+)\)/g, function (m, i) { return map[i] ? "url(#" + map[i] + ")" : m; }));
        else if ((a.name === "href" || a.name === "xlink:href") && a.value.charAt(0) === "#" && map[a.value.slice(1)]) e.setAttribute(a.name, "#" + map[a.value.slice(1)]);
      });
    });
  }
  // a slide of another size (`size`: the box's, { w, h } in inches) stands scaled to fit, centred, in one layer (round step R5: fitLayer);
  // the box keeps the slide's own ground, so the bands at its sides are in it
  // a file's kept drawing is read again by the one rule before it is put into the page (step SEC, the deep review's S5): kept with a
  // theme, a backup or a drive's copy, it is values, never code; without the rule nothing of it is drawn
  // (a downloaded file carries no settings' rules: there the slides' data the app wrote, already read by the rule, `coDrawn`, stands)
  function drawn(svg) { return PORTAL.brand && PORTAL.brand.drawing ? PORTAL.brand.drawing(svg) : document.documentElement.hasAttribute("data-file") ? String(svg || "") : ""; }
  function fitLayer(box, d, size) {
    var F = size && PORTAL.canvas && PORTAL.canvas.fitIn ? PORTAL.canvas.fitIn(d.w / 72, d.h / 72, size.w, size.h) : { k: 1, x: 0, y: 0 };
    if (F.k === 1 && !F.x && !F.y) return box;
    var L = el("div", { class: "pz-fit" }); L.style.cssText = "position:absolute;left:0;top:0;width:" + d.w * KP + "px;height:" + d.h * KP + "px;transform-origin:0 0;transform:translate(" + F.x * PX + "px," + F.y * PX + "px) scale(" + F.k + ")";
    box.appendChild(L); return L;
  }
  function groundOn(n, d, parts, bands) {                           // a file's slide's own ground on a box: a picture fills it (in the bands: covers them), else its colour
    var src = d.ground && d.ground.part ? media(d.ground.part, parts) : "";
    if (src) { n.style.backgroundImage = "url(" + src + ")"; n.style.backgroundSize = bands ? "cover" : "100% 100%"; n.style.backgroundPosition = "center"; }
    else if (d.ground && d.ground.color) n.style.backgroundColor = d.ground.color;
  }
  function slideOf(box, d, title, by, parts, size) {                // one slide of a file into its box (parts: the file's own)
    var at = fitLayer(box, d, size);
    groundOn(box, d, parts, at !== box); if (at !== box) groundOn(at, d, parts, false);
    box = at;
    var svgs = [], held = {};
    // a shape a slide of its own names by its id (one with animations: `anPlay`) stands in a holder of its own, as large as the
    // slide, turning round the shape's own middle; everything else is drawn into the slide as it always was
    function put(it, node) {
      if (!it.sp || !/^\d{1,9}$/.test(String(it.sp))) { box.appendChild(node); return; }
      var h = held[it.sp];
      if (!h) {
        h = held[it.sp] = el("div", { class: "pz-an", "data-sp": String(it.sp) });
        if (it.box && it.box.length === 4) { h.dataset.box = it.box.map(Number).join(","); h.style.transformOrigin = (+it.box[0] + +it.box[2]) / 2 * KP + "px " + (+it.box[1] + +it.box[3]) / 2 * KP + "px"; }
        if (Array.isArray(it.grp) && it.grp.length) h.dataset.grp = it.grp.join(" ");      // the file's groups it stands in (round step R6)
        box.appendChild(h);
      }
      h.appendChild(node);
    }
    d.items.forEach(function (it) {
      if (it.role === "by" && !by) return;
      if (it.svg) {
        var w = document.createElement("div"); w.innerHTML = '<svg class="pz-draw" viewBox="0 0 ' + d.w + " " + d.h + '" aria-hidden="true">' + drawn(it.svg) + "</svg>";
        Array.prototype.forEach.call(w.querySelectorAll("image[data-part]"), function (im) { im.setAttribute("href", media(im.getAttribute("data-part"), parts)); });
        svgs.push(w.firstChild); put(it, w.firstChild);
      }
      if (it.text) put(it, textOf(it.text, it.role, it.role === "title" ? title : it.role === "by" ? by : null));
    });
    own(svgs);
  }
  // ---- a slide of a theme's own file made editable (plan step S8): what its layout and master draw (its ground, and the items with no
  // shape id of the slide's own) at the file's own size under the slide's objects (a slide of another size stands as it is), and each
  // shape of its own drawn from the file where its object stands now (`file(q)`, for the canvas's renderer: its drawing upright at its box,
  // the object's own turn turning it; a text's own insets, and whether its words keep to one line). One renaming of the drawing's ids for
  // the whole slide, so a shape finds its gradient, cut or shadow wherever it stands. `d`: the file's drawing (one()'s screen)
  function fileDraw(d, parts, size) {
    var tag = "-f" + (++owned), by = {}, F = size && PORTAL.canvas && PORTAL.canvas.fitIn ? PORTAL.canvas.fitIn(d.w / 72, d.h / 72, size.w, size.h) : { k: 1, x: 0, y: 0 };      // a slide of another size: scaled to fit, centred (round step R5)
    (d.items || []).forEach(function (it) { if (it.sp && /^\d{1,9}$/.test(String(it.sp))) (by[it.sp] = by[it.sp] || []).push(it); });
    function fix(t) { return String(t).replace(/\bid="([^"]+)"/g, function (m, i) { return 'id="' + i + tag + '"'; }).replace(/url\(#([^)]+)\)/g, function (m, i) { return "url(#" + i + tag + ")"; }).replace(/\bhref="#([^"]+)"/g, function (m, i) { return 'href="#' + i + tag + '"'; }); }
    function svg(inner, vb) {
      var w = document.createElement("div"); w.innerHTML = '<svg class="pz-draw" viewBox="' + vb + '" preserveAspectRatio="none" aria-hidden="true">' + fix(drawn(inner)) + "</svg>";
      var s = w.firstChild; Array.prototype.forEach.call(s.querySelectorAll("image[data-part]"), function (im) { im.setAttribute("href", media(im.getAttribute("data-part"), parts)); });
      return s;
    }
    return {
      under: function (box, noGround) {
        var u = el("div", { class: "pz-fu", "aria-hidden": "true" }), moved = F.k !== 1 || F.x || F.y; u.style.cssText = "position:absolute;left:0;top:0;width:" + d.w * KP + "px;height:" + d.h * KP + "px;pointer-events:none" + (moved ? ";transform-origin:0 0;transform:translate(" + F.x * PX + "px," + F.y * PX + "px) scale(" + F.k + ")" : "");
        if (!noGround) { groundOn(u, d, parts, false); if (moved) { var bd = el("div", { class: "pz-fband", "aria-hidden": "true" }); bd.style.cssText = "position:absolute;inset:0;pointer-events:none"; groundOn(bd, d, parts, true); box.insertBefore(bd, box.firstChild); } }      // the bands at its sides in its own ground
        (d.items || []).forEach(function (it) { if (it.sp) return; if (it.svg) u.appendChild(svg(it.svg, "0 0 " + d.w + " " + d.h)); if (it.text) u.appendChild(textOf(it.text, it.role, null)); });
        var b0 = box.querySelector(":scope > .pz-fband"); box.insertBefore(u, b0 ? b0.nextSibling : box.firstChild); return u;
      },
      file: function (q) {
        var list = by[q && q.sp]; if (!list) return null;
        var o = {}, b = null, art = "", tx = null;
        if (Array.isArray(list[0].grp)) o.grp = list[0].grp;
        // one of the page's own kinds (round step R6b: PORTAL.canvas.fileKind): nothing of the file's drawing stands behind it; a
        // picture's own file is handed over
        var as0 = (list.filter(function (it) { return it.as; })[0] || {}).as, CK = PORTAL.canvas && PORTAL.canvas.fileKind, kind = CK ? CK(as0, list.some(function (it) { return !!it.text; })) : "";
        var own = !!q && (q.k === "shape" || q.k === "pic" || (q.k === "text" && kind === "text" && !(as0.gs && !(q.f && q.f.gs && q.f.fill))));      // a text kept before this step with a gradient box its page does not say keeps its file's drawing
        if (own && as0 && as0.part) o.src = media(as0.part, parts);
        list.forEach(function (it) { if (it.as && !o.as) { o.as = { k: it.as.k, fill: it.as.fill, ln: it.as.ln, fa: it.as.fa }; if (typeof it.as.lw === "number") o.as.lw = Math.round(it.as.lw * F.k * 100) / 100; } });      // how its file paints it, at the size it stands (round step R6)
        list.forEach(function (it) { if (!b && it.box && it.box.length === 4) b = it.box; if (it.svg) art += String(it.svg).replace(/^(<g transform="translate\([^)]*\)) rotate\([^)]*\)/, "$1"); if (it.text && !tx) tx = it.text; });
        if (!b && tx) b = [tx.x, tx.y, tx.x + tx.w, tx.y + tx.h];
        if (art && b && !own) {
          // a thing with no width or no height of its own (a level or an upright line) has room of its own round it, so it is drawn at all
          var bw = b[2] - b[0], bh = b[3] - b[1], px0 = bw < 1 ? 3 : 0, py0 = bh < 1 ? 3 : 0;
          var s = svg(art, (b[0] - px0) + " " + (b[1] - py0) + " " + Math.max(0.01, bw + 2 * px0) + " " + Math.max(0.01, bh + 2 * py0)); s.style.overflow = "visible"; o.back = s;
          if (px0 || py0) o.room = [px0 / 72 * F.k, py0 / 72 * F.k];      // in inches, as the slide stands
        }
        if (tx) {
          var ml = (tx.paras || []).map(function (p) { return +p.ml || 0; }), m0 = ml.length && ml.every(function (v) { return v === ml[0]; }) ? ml[0] : 0, ins = tx.ins || [0, 0, 0, 0];
          o.ins = [(+ins[0] + m0) / 72 * F.k, +ins[1] / 72 * F.k, +ins[2] / 72 * F.k, +ins[3] / 72 * F.k]; o.wrap = tx.wrap !== false;
        }
        return o;
      }
    };
  }
  // ---- a cover's or a closing slide's own animations (observation 6, item y; the owner, 9 December 2026: "if a presentation file is
  // loaded/uploaded with animation in it... the animation is shown when using it as a slide on HTML here"; chosen: "as in
  // a presentation program", "the common set"). The description is read from the file by templates/brand.js (`animOf`: steps of effects,
  // values only); each shape it names stands in a holder of its own (`.pz-an`, `slideOf`). Played as a presentation program plays them: a
  // step that follows by itself starts after the one before (the first once the slide is in), a step that waits starts on a
  // click, the right arrow, Space or Next (`next`); when all have played the next press moves on. A shape that first comes in
  // starts hidden. Coming back to the slide, or with reduced motion, it stands finished. Every effect is a fixed rule of
  // keyframes over the shape's own box (`anFrames`); nothing of an effect stays on a shape but its end (shown, gone, turned,
  // sized, moved). On the theme screen (`all`) every step plays by itself, with a pause where a click would be.
  var AN_GAP = 700;
  function anPlay(box, d, o) {
    var A = d && d.anim; if (!A || !A.steps || !A.steps.length) return null;
    o = o || {};
    var W = d.w * KP, H = d.h * KP, steps = A.steps, at = 0, run = null, wait = null, touched = [], live = [], api;
    function nodes(f) {
      if (!/^\d{1,9}$/.test(String(f.sp))) return [];
      var w = box.querySelector('.pz-an[data-sp="' + f.sp + '"]');
      if (!w) {                                                       // a group of the file, opened (round step R6): its members that stand, each turning and growing round the middle of them all
        var mem = Array.prototype.slice.call(box.querySelectorAll('.pz-an[data-grp~="' + f.sp + '"]')); if (!mem.length || f.p) return [];
        var bx = mem.map(function (m) { return (m.dataset.box || "").split(",").map(Number); }).filter(function (b) { return b.length === 4 && b.every(isFinite); });
        if (bx.length && !mem[0]._gan) { var cx = (Math.min.apply(null, bx.map(function (b) { return b[0]; })) + Math.max.apply(null, bx.map(function (b) { return b[2]; }))) / 2 * KP, cy = (Math.min.apply(null, bx.map(function (b) { return b[1]; })) + Math.max.apply(null, bx.map(function (b) { return b[3]; }))) / 2 * KP; mem.forEach(function (m) { m._gan = 1; m.style.transformOrigin = cx + "px " + cy + "px"; }); }
        return mem;
      }
      if (!f.p) return [w];
      var ps = w.querySelectorAll(".pz-tx > p"), out = []; for (var i = +f.p[0]; i <= +f.p[1] && i < ps.length; i++) out.push(ps[i]);
      return out;
    }
    function st(n) { if (!n._an) { n._an = { v: true, x: 0, y: 0, sx: 1, sy: 1, r: 0, o: 1, f: "" }; touched.push(n); } return n._an; }
    function copy(s) { return { v: s.v, x: s.x, y: s.y, sx: s.sx, sy: s.sy, r: s.r, o: s.o, f: s.f }; }
    function paint(n) {
      var s = st(n);
      n.style.visibility = s.v ? "" : "hidden"; n.style.translate = s.x || s.y ? s.x + "px " + s.y + "px" : ""; n.style.scale = s.sx !== 1 || s.sy !== 1 ? s.sx + " " + s.sy : "";
      n.style.rotate = s.r ? s.r + "deg" : ""; n.style.opacity = s.o !== 1 ? String(s.o) : ""; n.style.filter = s.f || "";
    }
    function end(f, s) {                                            // what an effect leaves on a shape
      var x = f.x || {};
      if (f.c === "in") s.v = true; else if (f.c === "out") s.v = false;
      else if (f.c === "path" && x.pts && x.pts.length) { var p = x.pts[x.pts.length - 1]; s.x += (+p[0] || 0) * W; s.y += (+p[1] || 0) * H; }
      else if (f.k === "scale" && !f.back && x.s) { s.sx *= +x.s[0] || 1; s.sy *= +x.s[1] || 1; }
      else if (f.k === "spin" && !f.back) s.r += +x.r || 0;
      else if (f.k === "fadeTo") s.o = Math.max(0, Math.min(1, x.o == null ? 0.5 : +x.o));
      else if (f.k === "dark" || f.k === "light" || f.k === "grey") s.f = AN_TINT[f.k];
    }
    function halt() {
      if (wait) { clearTimeout(wait); wait = null; }
      if (run) { run.timers.forEach(clearTimeout); run = null; }
      live.forEach(function (a) { try { a.cancel(); } catch (e) {} }); live = [];
    }
    function seek(n) {                                              // the slide as it stands after `n` steps, at once
      halt();
      touched.forEach(function (x) { delete x._an; ["visibility", "translate", "scale", "rotate", "opacity", "filter"].forEach(function (k) { x.style[k] = ""; }); }); touched = [];
      var seen = [];
      steps.forEach(function (S) { S.fx.forEach(function (f) { nodes(f).forEach(function (x) { if (seen.indexOf(x) < 0) { seen.push(x); if (f.c === "in") st(x).v = false; } }); }); });
      for (var i = 0; i < n && i < steps.length; i++) steps[i].fx.forEach(function (f) { nodes(f).forEach(function (x) { end(f, st(x)); }); });
      touched.forEach(paint);
      at = Math.min(n, steps.length);
    }
    function fire(f, r) {
      nodes(f).forEach(function (x) {
        var s = st(x), was = copy(s); end(f, s); paint(x);
        var kf = anFrames(f, x, was, s, box, W, H); if (!kf || calm()) return;
        try {
          var a = x.animate(kf, { duration: Math.max(1, +f.dur || 1), iterations: f.rep === 0 ? Infinity : Math.max(0.1, +f.rep || 1), easing: AN_EASE[f.c === "em" ? "em" : f.k] || "ease-out", direction: f.c === "out" ? "reverse" : "normal" });
          live.push(a); PORTAL.endless.take(a);                       // one that repeats without an end moves while it is in view (step SP4)
        } catch (e) {}
      });
    }
    function play(i) {
      var S = steps[i], r = run = { timers: [] }, last = 0; at = i + 1;
      S.fx.forEach(function (f) {
        var t = Math.max(0, +f.at || 0); last = Math.max(last, t + Math.max(0, +f.dur || 0) * (f.rep ? Math.max(0.1, +f.rep) : 1));
        r.timers.push(setTimeout(function () { if (run === r) fire(f, r); }, t));
      });
      r.timers.push(setTimeout(function () { if (run !== r) return; run = null; then(); }, last + 40));
    }
    function then() {                                               // after a step: the next one that follows by itself (on the theme screen, every one)
      if (at >= steps.length) { if (o.done) o.done(); return; }
      if (steps[at].on === "auto") play(at);
      else if (o.all) wait = setTimeout(function () { wait = null; play(at); }, AN_GAP);
    }
    api = {
      start: function (delay) {                                     // from the beginning; the first step that follows by itself after `delay` ms
        seek(0); if (calm()) { seek(steps.length); return api; }
        wait = setTimeout(function () { wait = null; if (steps[0].on === "auto" || o.all) play(0); }, Math.max(0, delay || 0));
        return api;
      },
      // a click, the right arrow, Space or Next: a step running ends at once; else the next step that waits starts. False when
      // nothing is left, so that the press moves to the next slide
      next: function () {
        if (run) { var k = at; seek(k); while (at < steps.length && steps[at].on === "auto") seek(at + 1); return true; }
        if (wait) { clearTimeout(wait); wait = null; play(at); return true; }
        if (at < steps.length) { halt(); play(at); return true; }
        return false;
      },
      more: function () { return !!run || at < steps.length; },
      finish: function () { seek(steps.length); return api; },
      seek: function (n) { seek(n); return api; },
      // the same slide drawn again (a new size): as it stood, and a step that follows by itself goes on after `delay` ms
      resume: function (n, delay) { seek(n); if (calm()) { seek(steps.length); return api; } if (at < steps.length && steps[at].on === "auto") wait = setTimeout(function () { wait = null; play(at); }, Math.max(0, delay || 0)); return api; },
      at: function () { return at; },
      stop: halt
    };
    return api;
  }
  var AN_TINT = { dark: "brightness(0.6)", light: "brightness(1.45)", grey: "grayscale(1)" };
  var AN_EASE = { em: "ease-in-out", path: "ease-in-out", fly: "cubic-bezier(.16,.84,.44,1)", float: "cubic-bezier(.2,.7,.3,1)", bounce: "linear", swivel: "ease-out", appear: "linear", wipe: "ease-in-out", split: "ease-in-out", bars: "linear", blinds: "ease-in-out", wheel: "linear", wedge: "ease-in-out", shape: "ease-in-out" };
  // the keyframes of one effect on one shape (its holder, or a paragraph of its words): from the shape as it stood (`a`) to
  // where the effect leaves it (`b`); an entrance is drawn from nothing to `b`, an exit the same played backwards
  function anFrames(f, n, a, b, box, W, H) {
    var x = f.x || {}, k = f.k, s = f.c === "out" ? a : b, isP = n.tagName === "P";
    var bx = isP ? null : n.dataset.box ? n.dataset.box.split(",").map(Number) : null, G, C;
    if (bx && bx.length === 4) { G = bx.map(function (v) { return v * KP; }); C = G; }
    else {                                                          // a paragraph: its own box, and where it stands on the slide
      var R = box.getBoundingClientRect(), r = n.getBoundingClientRect(), q = R.width && box.offsetWidth ? R.width / box.offsetWidth : 1;
      G = [(r.left - R.left) / q, (r.top - R.top) / q, (r.right - R.left) / q, (r.bottom - R.top) / q]; C = [0, 0, n.offsetWidth, n.offsetHeight];
    }
    var w = C[2] - C[0], h = C[3] - C[1], m = Math.max(w, h) * 0.08 + 4, F = [C[0] - m, C[1] - m, C[2] + m, C[3] + m], fw = F[2] - F[0], fh = F[3] - F[1], cx = (C[0] + C[2]) / 2, cy = (C[1] + C[3]) / 2;
    function fr(dx, dy, kx, ky, dr, op, more) {
      var o = { translate: (s.x + (dx || 0)) + "px " + (s.y + (dy || 0)) + "px", scale: s.sx * (kx == null ? 1 : kx) + " " + s.sy * (ky == null ? 1 : ky), rotate: (s.r + (dr || 0)) + "deg", opacity: s.o * (op == null ? 1 : op), filter: s.f || "none", visibility: "visible" };
      if (more) for (var key in more) o[key] = more[key];
      return o;
    }
    function rects(list) { var pts = []; list.forEach(function (q) { pts.push([q[0], q[1]], [q[2], q[1]], [q[2], q[3]], [q[0], q[3]], [q[0], q[1]]); }); return poly(pts); }
    function poly(pts, odd) { return "polygon(" + (odd ? "evenodd, " : "") + pts.map(function (p) { return Math.round(p[0] * 10) / 10 + "px " + Math.round(p[1] * 10) / 10 + "px"; }).join(", ") + ")"; }
    function clips(fn, n0) { var out = []; for (var i = 0; i <= n0; i++) out.push(fr(0, 0, 1, 1, 0, 1, { clipPath: fn(i / n0), offset: i / n0 })); return out; }
    function ring(r, p0, p1, cnt) { var out = []; for (var i = 0; i <= cnt; i++) { var t = (p0 + (p1 - p0) * i / cnt) * Math.PI / 180; out.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); } return out; }
    var R0 = Math.sqrt(fw * fw + fh * fh) / 2, outer = [[F[0], F[1]], [F[2], F[1]], [F[2], F[3]], [F[0], F[3]], [F[0], F[1]]];
    function form(t, kind) {                                         // a Shape's form at `t` of its size, around the middle
      if (kind === "c") return ring(R0 * t, 0, 360, 40);
      if (kind === "b") return [[cx - fw / 2 * t, cy - fh / 2 * t], [cx + fw / 2 * t, cy - fh / 2 * t], [cx + fw / 2 * t, cy + fh / 2 * t], [cx - fw / 2 * t, cy + fh / 2 * t]];
      var D = (fw + fh) / 2 * t;
      if (kind === "d") return [[cx, cy - D], [cx + D, cy], [cx, cy + D], [cx - D, cy]];
      var L = fw * t, T = fh / 2 * t;                                   // a plus: arms that reach past the box, as thick as half of it
      return [[cx - T, cy - L], [cx + T, cy - L], [cx + T, cy - T], [cx + L, cy - T], [cx + L, cy + T], [cx + T, cy + T], [cx + T, cy + L], [cx - T, cy + L], [cx - T, cy + T], [cx - L, cy + T], [cx - L, cy - T], [cx - T, cy - T]];
    }
    if (f.c === "in" || f.c === "out") {
      var dd = String(f.d || "");
      if (k === "appear") return [fr(), fr()];
      if (k === "fade") return [fr(0, 0, 1, 1, 0, 0), fr()];
      if (k === "fly") { var dx = /l/.test(dd) ? -G[2] - 2 : /r/.test(dd) ? W - G[0] + 2 : 0, dy = /t/.test(dd) ? -G[3] - 2 : /b/.test(dd) ? H - G[1] + 2 : 0; return [fr(dx, dy), fr()]; }
      if (k === "float") return [fr(0, (dd === "d" ? -1 : 1) * H * 0.08, 1, 1, 0, 0), fr()];
      if (k === "zoom") return [fr(0, 0, dd === "o" ? 2 : 0.3, dd === "o" ? 2 : 0.3, 0, 0), fr()];
      if (k === "grow") return [fr(0, 0, 0.05, 0.05, -90, 0), fr()];
      if (k === "swivel") return [fr(0, 0, 0.02, 1, 0, 0), fr(0, 0, 1, 1, 0, 1, { offset: 0.4 }), fr(0, 0, 0.05, 1, 0, 1, { offset: 0.65 }), fr()];
      if (k === "bounce") { var up = -G[3] - 2, hh = (G[3] - G[1]) || 20; return [fr(0, up), fr(0, 0, 1, 1, 0, 1, { offset: 0.55, easing: "ease-out" }), fr(0, -0.3 * hh, 1, 1, 0, 1, { offset: 0.7, easing: "ease-in" }), fr(0, 0, 1, 1, 0, 1, { offset: 0.85, easing: "ease-out" }), fr(0, -0.1 * hh, 1, 1, 0, 1, { offset: 0.93, easing: "ease-in" }), fr()]; }
      if (k === "wipe") return clips(function (t) {
        return rects([dd === "down" ? [F[0], F[1], F[2], F[1] + fh * t] : dd === "up" ? [F[0], F[3] - fh * t, F[2], F[3]] : dd === "left" ? [F[2] - fw * t, F[1], F[2], F[3]] : [F[0], F[1], F[0] + fw * t, F[3]]]);
      }, 1);
      if (k === "split") return clips(function (t) {
        var v = dd.charAt(1) !== "h", inw = dd.charAt(0) === "i";
        if (v) return rects(inw ? [[F[0], F[1], F[0] + fw / 2 * t, F[3]], [F[2] - fw / 2 * t, F[1], F[2], F[3]]] : [[cx - fw / 2 * t, F[1], cx, F[3]], [cx, F[1], cx + fw / 2 * t, F[3]]]);
        return rects(inw ? [[F[0], F[1], F[2], F[1] + fh / 2 * t], [F[0], F[3] - fh / 2 * t, F[2], F[3]]] : [[F[0], cy - fh / 2 * t, F[2], cy], [F[0], cy, F[2], cy + fh / 2 * t]]);
      }, 1);
      if (k === "blinds" || k === "bars") {
        var many = k === "bars" ? 24 : 6, vert = dd === "v", size = (vert ? fw : fh) / many, seeds = [];
        for (var j = 0; j < many; j++) seeds.push(k === "bars" ? (j * 7 % many) / many * 0.75 : 0);      // a fixed order of the bars, the same every time
        return clips(function (t) {
          var list = [];
          for (var j2 = 0; j2 < many; j2++) { var u = k === "bars" ? Math.max(0, Math.min(1, (t - seeds[j2]) / 0.25)) : t, a0 = (vert ? F[0] : F[1]) + j2 * size; list.push(vert ? [a0, F[1], a0 + size * u, F[3]] : [F[0], a0, F[2], a0 + size * u]); }
          return rects(list);
        }, k === "bars" ? 8 : 1);
      }
      if (k === "shape") { var kind = dd.charAt(0) || "c", inw2 = dd.charAt(1) === "i"; return clips(function (t) { return inw2 ? poly(outer.concat(form(1 - t, kind)), true) : poly(form(Math.max(0.001, t), kind)); }, 1); }
      if (k === "wheel" || k === "wedge") {
        var sp = k === "wedge" ? 1 : Math.max(1, Math.min(8, parseInt(dd, 10) || 1));
        return clips(function (t) {
          var pts = [];
          for (var q2 = 0; q2 < sp; q2++) { var a0 = k === "wedge" ? -90 - 180 * t : -90 + q2 * 360 / sp, a1 = k === "wedge" ? -90 + 180 * t : a0 + 360 / sp * t; pts.push([cx, cy]); pts = pts.concat(ring(R0, a0, a1, 12)); }
          return poly(pts);
        }, 6);
      }
      return [fr(0, 0, 1, 1, 0, 0), fr()];                            // anything else comes in as a fade
    }
    if (f.c === "path") {
      var pts2 = x.pts || [], out = []; if (pts2.length < 2) return null;
      pts2.forEach(function (p, i) { out.push({ translate: (a.x + (+p[0] || 0) * W) + "px " + (a.y + (+p[1] || 0) * H) + "px", offset: i / (pts2.length - 1) }); });
      return out;
    }
    // emphasis: from the shape as it stood to how the effect leaves it
    var A0 = { translate: a.x + "px " + a.y + "px", scale: a.sx + " " + a.sy, rotate: a.r + "deg", opacity: a.o, filter: a.f || "none" };
    function at(more, off) { var o2 = {}; for (var key in A0) o2[key] = A0[key]; for (var k2 in more) o2[k2] = more[k2]; if (off != null) o2.offset = off; return o2; }
    if (k === "pulse") return [at({}), at({ scale: a.sx * 1.08 + " " + a.sy * 1.08 }, 0.5), at({})];
    if (k === "cpulse") return [at({}), at({ filter: "brightness(1.35) saturate(1.8)" }, 0.5), at({})];
    if (k === "blink") return [at({}), at({ opacity: 0 }, 0.25), at({ opacity: a.o }, 0.5), at({ opacity: 0 }, 0.75), at({})];
    if (k === "teeter") return [0, 4, -4, 4, -4, 0].map(function (v, i) { return at({ rotate: a.r + v + "deg" }, i / 5); });
    if (k === "scale") { var sc = x.s || [1.5, 1.5], big = at({ scale: a.sx * (+sc[0] || 1) + " " + a.sy * (+sc[1] || 1) }); return f.back ? [at({}), at(big, 0.5), at({})] : [at({}), big]; }
    if (k === "spin") { var turn = at({ rotate: a.r + (+x.r || 360) + "deg" }); return f.back ? [at({}), at(turn, 0.5), at({})] : [at({}), turn]; }
    if (k === "fadeTo") return [at({}), at({ opacity: b.o })];
    if (k === "dark" || k === "light" || k === "grey") return [at({}), at({ filter: b.f || "none" })];
    return [at({}), at({ scale: a.sx * 1.08 + " " + a.sy * 1.08 }, 0.5), at({})];
  }

  // A closing slide with no picture of its own takes the ground the reader chose. On a dark one, by the rule that names no
  // colour: a colour whose contrast with the ground is below 4.5 to 1 becomes white, and what can be read stays the
  // slide's own; a picture and a logo keep their own colours (step FX28). A light ground gives everything back.
