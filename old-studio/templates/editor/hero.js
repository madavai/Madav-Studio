    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: heroCards, heroCtx, heroDark, heroDoc, heroGd, heroGrip, heroHard, heroJoined, heroKeep, heroLg, heroLine, heroLogo, heroMake, heroMid,
      heroMidOff, heroObj, heroOf, heroPicIn, heroPicSize, heroRail, heroStage, heroWear
    uses head.js: C, copy, cv, E, edit, el, finish, IC, keep, look, O_HERO, P, picOf, pushUndo, PX, r2, refresh, samePic, SL, slideCanvas, snap, T,
      tabLay
    uses screen.js: layout, paintTop, say
    uses ground.js: bgCard, bgCtx
    uses insert.js: addAt, toolSet
    uses drawing.js: drawAll
    uses gestures.js: choose
    uses sections.js: followPics
    uses panel.js: fontList, fontStack, gstops, hardGround, hardNow, hardRow, hexIn, logoSrc, one1, paintPanel
    */
    // ---- THE HOME'S BAND ON THE SLIDE'S EDITING SCREEN (observation 458; the owner, 21 December 2026: "The right panel should give all
    // capabilities of text. It should use the same engine that is used by slides, and dashboards. I don't want a separate right sidebar
    // for each capability"; chosen "Band on the slide engine" and "Like slides"). The band's texts, pictures, icons and lines are the
    // canvas's own things: typed, moved, sized, lined up, ordered, copied and dressed by this screen as on a slide, with the cards the one
    // card table names for each kind (`paneSecs`). The band's own panel, kit, menu, tools and keys are deleted from the codebase. What is
    // the band's own stands here, and only here:
    //   - its size: the page is as wide and as high as the band (`look.wh`, in inches at `heroPx` pixels to the inch); its height is a
    //     row of its card and a grip at its foot;
    //   - its ground: one colour, a gradient or a picture, set by THE ONE CARD BACKGROUND (`bgCard`, `editor/ground.js`: observations 469
    //     and 471), whose gradient rows are the editing screen's own fill rows (the audit EN1's row 9; its presets the band's own five,
    //     decision 5420). The ground is kept with the document as a thing that stands in for it (`cv().gd`, never drawn, never chosen:
    //     its fill, and its picture as `pic`), in hand for the moment of a row's own rule (`E.gIn`, read by `chosen`);
    //   - its cards with nothing chosen, named by the one card table (`hero`: `bg`, `hfaces`, `hsize`);
    //   - its two fonts (observation 464): its name wears the Title font, every other word the Reading font (`heroFaces`, below);
    //   - its rail: Text, Picture, Icon, Line and the Hand, of the rail the core engine's table gives a designed page;
    //   - its pictures: read by the band's own rule (an SVG and an animated logo stay what they are), the house's logo and mark logo boxes.
    // On a tablet the pane is the pop-up in the middle with the band drawn small at its top, and a press outside it and the band is Done
    // (observations 454, 455 and 457, as they were built for the band's own panel). Only function declarations stand in this part.
    function heroPx() { return (P.filelook && P.filelook.PX) || 96; }
    function heroGd() { var c = cv(); if (!c.gd) c.gd = { id: "ground", k: "text", x: 0, y: 0, w: 1, h: 1, paras: [] }; return c.gd; }
    // the band's ground as it is kept ({ colour } or { g: { k, a, s } }, the angle as a stylesheet says it) -> the fill of the thing that
    // stands in for it (a gradient's angle as the canvas says it: 0 from left to right, 90 downwards)
    function heroDoc() {
      var rec = O_HERO.rec || {}, f = {}, g = rec.g, s = g && Array.isArray(g.s) && g.s.length > 1 ? g.s : null, c = cv();
      if (s) {
        f.fill = String(s[0].c).toUpperCase(); f.fill2 = String(s[s.length - 1].c).toUpperCase(); if (g.k === "rad") f.grad = "rad";
        f.gs = s.map(function (x) { var o1 = { p: +x.p || 0, c: String(x.c).toUpperCase() }; if (+x.a) o1.a = +x.a; return o1; });
        var ga = ((+g.a || 0) - 90 + 360) % 360; if (ga !== 90) f.ga = ga;
      } else if (rec.colour) f.fill = String(rec.colour).toUpperCase();
      c.gd = { id: "ground", k: "text", x: 0, y: 0, w: 1, h: 1, paras: [] }; if (Object.keys(f).length) c.gd.f = f;
      if (rec.pic && typeof rec.pic.src === "string") { c.gd.pic = copy(rec.pic); delete f.fill2; delete f.gs; delete f.ga; delete f.grad; if (rec.colour) f.fill = String(rec.colour).toUpperCase(); if (Object.keys(f).length) c.gd.f = f; else delete c.gd.f; }      // its picture, in the gradient's place (observation 471)
      if (rec.roles) c.roles = copy(rec.roles);
      if (rec.own) c.own = 1;                                         // "Set its own": kept with the document too, so Undo carries it (step DT2)
      if (rec.fonts) c.fonts = copy(rec.fonts);                       // its own two fonts: kept with the document too (observation 464)
      heroFaces();
    }
    // the band as another tab of the browser kept it (step HF13), from the one this screen last kept: laid under what stands here and under every step, as a slide's
    function heroAs(rec) {
      var d0 = E.doc, r0 = O_HERO.rec, S = SL.get(E.sid) || {}, d; O_HERO.rec = rec; E.doc = { v: 2, wear: d0.wear, look: copy(d0.look || {}), slide: slideCanvas(E.W, { objs: rec.objs || [] }, S) }; if (rec.w0) E.doc.look.wh = [rec.w0 / heroPx(), (+rec.h || 124) / heroPx()];
      try { heroDoc(); d = E.doc; } finally { E.doc = d0; O_HERO.rec = r0; } return d;
    }
    function heroJoined(b, t) {
      if (E.shut) return; if (E.typing || E.crop || (E.inHand && E.inHand())) { setTimeout(function () { heroJoined(b, t); }, 300); return; }
      var base = picOf(heroAs(b), null), theirs = picOf(heroAs(t), base); if (samePic(base, theirs)) return; var L = tabLay(base, theirs); O_HERO.rec = t; E.panelKind = ""; layout(false); refresh(); if (!samePic(L.got.pic, theirs)) keep();
      if (L.lost.length) say("Changed in another tab: the later change is kept. Undo brings yours back.", { act: "undo", ms: 8000 }); else if (L.got.both) say("Changed in another tab too: what you changed here is kept.");
    }
    // ---- THE BAND'S TWO FONTS (step TH-B, observation 464; the owner: "the user can set a different font and color in slides, hero,
    // dashboard, and data, and in the respective section, that takes priority"). The band's name wears its Title font, every other
    // word its Reading font, wherever no font was chosen on the word itself. The band's own win (`cv().fonts`, the card Fonts' two rows,
    // kept with the document so Undo carries them); with none, Basics' while it follows and the house's while it sets its own
    // (`heroWear`). On this screen the Reading font is the page's (`E.doc.look.fonts`, which the renderer and every row's default
    // read) and the name holds the Title font as its family for as long as the screen is open; what is kept names neither
    // (`heroOut`): a name in the band's Title font is kept with no font, so it follows every later change of it
    function heroHouseFam(k) { var HF = (P.theme || {}).fonts || {}; return String(((k === "heading" ? HF.title : HF.reading) || {}).family || ""); }
    function heroBase(k) { var w = heroWear(); return (w && w[k]) || ""; }      // what it wears with no font of its own: Basics', "" the house's
    function heroFont(k) { return (cv().fonts || {})[k] || heroBase(k); }
    function heroFam(k) { return heroFont(k) || heroHouseFam(k); }
    function heroName() { var id = (cv().roles || {}).name; return id ? (cv().objs || []).filter(function (q) { return q.id === id && q.k === "text"; })[0] || null : null; }
    // the page's two fonts and the name's family laid from what the band wears now. `fn` changes what it wears (a row of the card Fonts,
    // the switch Follow Basics): a name that wore the Title font wears the new one, a name given another font by hand keeps it
    function heroFaces(fn) {
      var was = heroFam("heading"); if (fn) fn();
      var L = E.doc.look = E.doc.look || {}, f = {}, n = heroName(), to = heroFam("heading");
      ["heading", "body"].forEach(function (k) { var v = heroFont(k); if (v) f[k] = v; });
      if (Object.keys(f).length) L.fonts = f; else delete L.fonts;
      if (n && to && (fn ? (n.f || {}).font === was : !(n.f || {}).font)) { n.f = n.f || {}; n.f.font = to; }
    }
    // the band's things as they are kept: the name in the band's Title font says no font (it follows); a name given the Reading font
    // (which this screen keeps as "none", the page's own) says it, so it stays what was chosen
    function heroOut(objs) {
      var id = (cv().roles || {}).name, t = heroFam("heading"), b = heroFam("body"); if (!id || !t) return objs;
      return objs.map(function (q) {
        if (q.id !== id || q.k !== "text") return q;
        var c = copy(q), f = c.f || {}; if (f.font === t) delete f.font; else if (!f.font && b && b !== t) f.font = b;
        if (Object.keys(f).length) c.f = f; else delete c.f; return c;
      });
    }
    // a row of the card Fonts: a family other than the one the band would wear is its own; that one again (or the row's arrow) lets it go
    function heroFontPut(k, v) {
      v = v && v !== (heroBase(k) || heroHouseFam(k)) ? String(v).slice(0, 60) : "";
      if (v === ((cv().fonts || {})[k] || "")) return;
      edit(function () { heroFaces(function () { var f = cv().fonts = cv().fonts || {}; if (v) f[k] = v; else delete f[k]; if (!Object.keys(f).length) delete cv().fonts; }); E.changed = true; });
      drawAll();                                                      // drawn whole: every word with no font of its own shows another family
    }
    // what the band wears of its theme (step DT2): the theme's dark shade, its brand colour and Basics' logo while it follows Basics, the
    // house's while it sets its own (`O_HERO.wears`, both handed by the shell; none for the built-in look: the house's alone)
    function heroWear() { var W = O_HERO && O_HERO.wears; return W ? (cv().own ? W.own : W.follow) : null; }
    function heroOf(k) { var w = heroWear(); return w ? w[k] : O_HERO[k]; }
    // the band's own values as they are kept: its width and height in pixels, its ground
    function heroVals() {
      var S = C.size(look()), q = heroGd(), f = q.f || {}, out = { w0: Math.round(S.w * heroPx()), h: Math.round(S.h * heroPx()) };
      if (f.fill2 && f.fill2 !== "none") out.g = { k: f.grad === "rad" ? "rad" : "lin", a: ((f.ga != null ? f.ga : 90) + 90) % 360, s: gstops(q, "gs").map(function (s) { var o1 = { p: s.p, c: s.c.toLowerCase() }; if (s.a) o1.a = s.a; return o1; }) };
      else if (f.fill && f.fill !== "none") { var c = hexIn(f.fill); if (c) out.colour = c.toLowerCase(); }
      if (q.pic && typeof q.pic.src === "string") { out.pic = copy(q.pic); delete out.g; }
      return out;
    }
    function heroBg() { return P.filelook.ground(heroVals(), heroOf("deep")) || heroOf("deep") || ""; }
    // whether the band's words read white on its ground, by the band's one rule (PORTAL.filelook.ink, which answers white where nothing
    // is asked): said to the renderer as a dark or a light ground, so a word, an icon and a line with no colour of their own are white
    // on a dark band
    function heroDark() { var v = heroVals(), cs = v.pic || !v.g ? [v.colour || heroOf("deep") || ""] : v.g.s.map(function (s) { return s.c; }); return P.filelook.ink(cs) === P.filelook.ink([]); }
    // what the screen keeps: the things, the roles still standing, the size and the ground, handed to the home (which cleans and writes)
    function heroKeep(out) { var v = heroVals(); v.objs = heroOut(out.objs); if (cv().roles) v.roles = copy(cv().roles); if (cv().own) v.own = 1; if (cv().fonts) v.fonts = copy(cv().fonts); O_HERO.keep(v); }
    // the band's cards (nothing chosen), by their names in the one card table (`paneSecs` asks it which, and in which order)
    function heroCards() {
      var M = {
        // a theme's section Hero (step DT2): the card every section but Basics starts with
        hfollow: !E.ht ? null : { id: "follow", title: "Basics", summary: false, note: "Following Basics, the band stands on the theme's brand colour, takes its two fonts and shows its logo, wherever it has none of its own.", rows: [
          { ctl: "seg", key: "hb.follow", label: "This section", id: "ed-follow", wide: true, pics: followPics(), opts: [["follow", "Follow Basics"], ["own", "Set its own"]] }] },
        bg: bgCard([hardRow("ed-hard-bg", heroHard)]),
        // its own two fonts (observation 464): the app's one font list, as the rows of a theme's page and of the section Dashboards
        hfaces: { id: "hfaces", title: "Fonts", note: "The band's name takes the Title font, every other word the Reading font, wherever no font was chosen on the word itself.", rows: [
          { ctl: "font", key: "hb.heading", label: "Title font", id: "ed-hero-heading", mark: true, list: fontList, stack: fontStack },
          { ctl: "font", key: "hb.body", label: "Reading font", id: "ed-hero-body", mark: true, list: fontList, stack: fontStack }] },
        hsize: { id: "hsize", title: "Size and place", rows: [
          { ctl: "num", key: "hb.h", id: "ed-hero-h", label: "Height", unit: "px", min: 64, max: 360, step: 4, dec: 0 },
          { ctl: "button", key: "hb.row", id: "ed-hero-row", label: "Places", words: "In a row", icon: IC.undo, hint: "Every object of the band in a row across it, each at its size", act: heroInRow },
          { ctl: "button", key: "hb.fresh", id: "ed-hero-fresh", label: "Objects", words: "As it was", icon: IC.undo, hint: "The band's logo, name and mark as the house gives them, in a row (what was added goes)", act: heroFresh }] } };
      return M;
    }
    // the band's own keys (`hb.`); the card Background's are answered by its own rule round this one (`bgCtx`)
    function heroCtx() {
      var own = function (k) { return k.indexOf("hb.") === 0; }, fk = function (k) { return k === "hb.heading" || k === "hb.body" ? k.slice(3) : ""; };
      return bgCtx({
        get: function (k) { if (k === "hb.h") return Math.round(C.size(look()).h * heroPx()); if (k === "hb.follow") return cv().own ? "own" : "follow"; if (fk(k)) return heroFam(fk(k)); return null; },
        changed: function (k) { return !!fk(k) && !!(cv().fonts || {})[fk(k)]; },
        back: function (k) { if (fk(k)) heroFontPut(fk(k), ""); },
        set: function (k, v, o1) {
          if (k === "hb.h") { heroTall(v, o1); return; }
          if (fk(k)) { heroFontPut(fk(k), v); return; }
          if (k === "hb.follow") { if ((v === "own") !== !!cv().own) { edit(function () { heroFaces(function () { if (v === "own") cv().own = 1; else delete cv().own; }); E.changed = true; }); drawAll(); } return; }      // drawn whole: a logo box shows another file though the box itself did not change
          if (own(k)) return;
        } });
    }
    // the band taller or slimmer (64 to 360 pixels): its things keep their sizes and their places, one that would stand under its foot
    // is brought back inside
    function heroTallPut(px) {
      var h = Math.round(Math.max(64, Math.min(360, +px || 124))) / heroPx(), L = E.doc.look, S = C.size(look());
      L.wh = [S.w, h]; (cv().objs || []).forEach(function (q) { if (q.y + q.h > h) q.y = Math.max(0, r2(h - q.h)); }); E.changed = true;
    }
    function heroTall(px, o1) { edit(function () { heroTallPut(px); }, { burst: true, quiet: !!(o1 && o1.live) }); layout(false); }
    // its foot dragged (the arrows on the grip: four pixels at a time): one step of Undo for the whole drag
    function heroGrip() {
      var g = el("button", { type: "button", class: "ed-hgt", id: "ed-hero-height", title: T("Drag to make the band taller or slimmer"), "aria-label": T("The band's height (arrows up and down)") });
      g.addEventListener("pointerdown", function (e) {
        if (e.button) return; e.preventDefault(); e.stopPropagation();
        var k = E.ppi / heroPx(), h0 = C.size(look()).h * heroPx(), y0 = e.clientY, on = false;
        function mv(ev) { var h = h0 + (ev.clientY - y0) / k; if (!on) { on = true; pushUndo(snap()); } edit(function () { heroTallPut(h); }, { held: true, quiet: true }); layout(false); }
        function up() { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); if (on) { paintPanel(); paintTop(); } }
        window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
      });
      g.addEventListener("keydown", function (e) { if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return; e.preventDefault(); e.stopPropagation(); heroTall(C.size(look()).h * heroPx() + (e.key === "ArrowDown" ? 4 : -4)); g.focus({ preventScroll: true }); });
      return g;
    }
    // every thing in a row across the band (the pure rule PORTAL.filelook.inRow); and the band's things as the house gives them
    function heroInRow() { if (!(cv().objs || []).length) return; edit(function () { cv().objs = P.filelook.inRow(cv().objs, C.size(look())); E.changed = true; }); }
    function heroFresh() {
      var r = O_HERO.fresh ? O_HERO.fresh(heroVals()) : null; if (!r || !Array.isArray(r.objs)) return;      // at the height the band stands at
      edit(function () { var c = cv(); c.objs = copy(r.objs); if (r.roles) c.roles = copy(r.roles); else delete c.roles; heroFaces(); E.sel = []; E.changed = true; });
    }
    // a picture for the band: read by the band's own rule (PORTAL.pictures, and a logo made as a web page; what moves
    // keeps moving), at half the band's height at most; its thing cleaned as a slide's, its file kept as it was read
    function heroPicIn(f) { return O_HERO.pic(f); }
    function heroMake() { return { id: "pic", accept: O_HERO.accept || "", takes: O_HERO.takes || null }; }      // what the band's place for a file takes, in the band's own words
    // a logo box of the band: a file of its own by the band's rule; taken away, the box holds again what the house gives it (the
    // company's logo where it is the band's logo, the house's picture or mark where it is the picture's place)
    function heroLogo(q, f) {
      return heroPicIn(f).then(function (g) {
        var nm = String(g.name || "Logo").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
        edit(function () { q.src = g.src; q.lg = -1; if (nm) q.nm = nm; E.changed = true; }); say("The logo is in its box.");
      });
    }
    // the first of the band's logos (of the one chosen, else all) that is hard to see on the band's ground, or nothing (step FX28); a picture
    // on the ground may be of any colour: nothing is said
    function heroHard() {
      var v = heroVals(), deep = heroOf("deep") || "", one = one1(), q; if (v.pic) return null;
      var on = P.filelook.cols(v, deep).map(function (c) { return c || deep; }), role = (cv().roles || {}).logo;
      q = (one ? [one] : cv().objs || []).filter(function (x) { return !x.hide && (x.id === role || (x.k === "logo" && x.lg !== 1)) && logoSrc(x) && hardNow(logoSrc(x), on); })[0];
      return q ? { on: on, take: function (f) { return q.k === "logo" ? heroLogo(q, f) : heroPicIn(f).then(function (g) { edit(function () { q.src = g.src; E.changed = true; }); }); }, ground: function () { choose([], true); paintPanel(); hardGround(); } } : null;
    }
    function heroLg(q) { var r = cv().roles || {}; return r.logo === q.id ? 0 : r.art === q.id ? 1 : -1; }
    function heroPicSize(g) { var S = C.size(look()), h = Math.min(S.h * 0.6, 3.2 * g.h / g.w), w = h * g.w / g.h; if (w > S.w * 0.4) { w = S.w * 0.4; h = w * g.h / g.w; } return { w: r2(w), h: r2(h) }; }
    function heroObj(base) {
      if ((base.k !== "pic" && base.k !== "logo") || typeof base.src !== "string") return C.obj(base, E.which);
      var src = base.src, q = C.obj(Object.assign({}, base, { src: "data:image/png;base64,iVBORw0KGgoAAAA" }), E.which); if (q) q.src = src; return q;
    }
    // the Line chip: one press adds a line across, in the first free place, chosen (the band's rail holds no other shape)
    function heroLine() { toolSet(""); E.preset = "line"; E.toolO = { p: "line" }; addAt("shape", null); }
    function heroRail(list) { return list.filter(function (t) { return { text: 1, pic: 1, icon: 1, shape: 1, hand: 1 }[t[0]]; }).map(function (t) { return t[0] === "shape" ? ["shape", "Line", ["M4 12h16"]] : t; }); }
    // the stage as the band stands: its ground behind its things
    function heroStage(D) {
      D.style.background = heroBg();
    }
    // ---- a tablet (observations 454, 455, 457): the pane a pop-up in the middle, the screen behind still, the band drawn small at its
    // top (a copy of the stage's drawing: nothing in it acts, drawn again with every change); a press outside the pane, the band and the
    // screen's own lines is Done: what was changed is kept and the note's Undo puts the band back as it stood when it was opened
    function heroTablet() { return !!(P.popMid && P.tabletNav && P.tabletNav.matches); }
    function heroMid() {
      if (!E.pane || E.shut) return;
      var on = heroTablet() && !!E.pref.panel, was = !!E.hMid;
      if (on && !E.hMid) {
        E.hPv = el("div", { class: "ed-hpv", id: "ed-hero-prev", role: "img", "aria-label": T("The band as it stands") });
        E.hMid = P.popMid(E.pane); E.layer.setAttribute("data-hmid", "");
        P.away.open(E.pane, { by: heroOwn, shut: heroAway });
        // the preview stands in the pane whatever pane is built, and is drawn again as the stage is (once a frame at most)
        if (window.MutationObserver) { E.hObs = new MutationObserver(heroPrevSoon); E.hObs.observe(E.pane, { childList: true }); E.hObs.observe(E.draw, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["style", "class", "src"] }); }
      } else if (!on && E.hMid) heroMidOff();
      if (on) heroPrevSoon();
      if (was !== !!E.hMid && E.wrap && E.layer.isConnected) layout(false);
    }
    function heroMidOff() {
      if (E.hObs) E.hObs.disconnect(); E.hObs = null; cancelAnimationFrame(E.hRaf || 0); E.hRaf = 0;
      if (E.hMid) { E.hMid.release(); E.hMid = null; P.away.done(E.pane); }
      if (E.layer) E.layer.removeAttribute("data-hmid"); if (E.hPv) E.hPv.remove(); E.hPv = null;
    }
    function heroPrevSoon() { if (E.hPv && !E.hRaf) E.hRaf = requestAnimationFrame(function () { E.hRaf = 0; if (!E.shut) heroPrev(); }); }
    function heroOwn() { return [E.wrap, E.top, E.bar, E.rail, E.railR, E.dvP && E.dvP.el].concat(Array.prototype.slice.call(document.querySelectorAll(".mn, .cz, dialog[open], .pz-back, .bm-sheet"))); }
    function heroAway() { if (E.shut) return; finish(true, function () { SL.read(E.key); if (O_HERO.kept) O_HERO.kept(); }); }
    function heroPrev() {
      if (!E.hPv || !E.pane || !E.draw) return;
      var head = E.pane.querySelector(".ed-ph"); if (!head) return;
      if (E.hPv.parentNode !== E.pane || E.hPv.previousSibling !== head) E.pane.insertBefore(E.hPv, head.nextSibling);
      var S = C.size(look()), W = S.w * PX, H = S.h * PX, box = E.hPv, sr = box.shadowRoot || box.attachShadow({ mode: "open" }), css = document.getElementById("css-portal");
      if (!sr.firstChild) { P.sheets.put(sr, "base", css ? css.textContent : ""); sr.appendChild(el("div", { class: "ed-hpvin" })); }
      var c = E.draw.cloneNode(true), inn = sr.lastChild, k = (box.clientWidth || 1) / W;
      Array.prototype.forEach.call(c.querySelectorAll("[id], [contenteditable], [tabindex]"), function (n) { n.removeAttribute("id"); n.removeAttribute("contenteditable"); n.removeAttribute("tabindex"); });
      c.setAttribute("aria-hidden", "true"); c.style.transformOrigin = "0 0"; c.style.transform = "scale(" + k + ")"; c.style.pointerEvents = "none";
      inn.textContent = ""; inn.appendChild(c); inn.style.cssText = "position:relative;overflow:hidden;width:100%;height:" + H * k + "px;border-radius:9px";
    }
