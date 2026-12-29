    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: apartSaid, basicsCtx, basicsLogo, basicsSections, followPics, followSec, isTheme, onBasics, onOv, ovDash, ovData, ovDraw, ovHero, ovLay,
      pageIn, pageMini, pageName, sectBuild, sectClean, sectCtx, sectFollow, sectKind, sectName, sectOf, sectPaint, sectSections, slidesApart,
      slidesOwn, themeOrder
    uses head.js: biWhere, C, copy, E, edit, eff, el, files, fromFile, hold, icon, logosOf, look, P, pal, sectHero, T, TH, titleOf, upNow
    uses screen.js: drawDoc, layout, paintTop, say, wordsOf
    uses insert.js: toolSet
    uses drawing.js: drawAll, sampleTiles
    uses gestures.js: choose, layersSet
    uses typing.js: brushSet
    uses steps.js: menuShut
    uses ends.js: endIsOff, upMini, upView
    uses panel.js: colourEdit, fontList, fontStack, fxIc, hardNow, hardRow, house, paintPanel, sizeWords, smpGround, syncMain
    uses pane.js: paneSecs
    */
    // ---- A design theme as one place (observation 430, step DT1 of docs/briefs/DT.md; the owner: "the user designs at one place and
    // everything follows from there"): the theme's editing screen has a rail of sections at its left. BASICS holds what every section
    // starts from (the Brand colour, the Title font, the Reading font, the Logo) and shows in the middle an overview of what the theme
    // dresses, changing together; every other section follows Basics or sets its own. SLIDES is the whole of the screen as it was: the
    // three pages, the stage, the insert bar, the panels. A section that does not work yet is not listed; since step DT5 the sections are
    // the core engine's table's (`sectList`, below), and a piece of the overview is a line of `ovPieces`.
    // What is kept is values (docs/canvas-contract.md, "Basics"): while the slides follow, what the slides wear IS Basics and nothing
    // more is kept, so a theme made before is as it was; the slides set their own, Basics is kept beside them as the theme's `basics`
    // ({ brand, heading, body, lg }, PORTAL.brand.basics). (Functions alone: a part's own `var` is not set yet when another part runs.)
    function isTheme() { return E.mode === "theme" && !E.dk; }
    function onBasics() { return E.sect === "basics"; }
    // HERO (step DT2) is the band of the front page as the theme holds it: its middle is the band on this same screen in the mode `hero`
    // (observation 458; templates/editor/hero.js), opened over this one with the rail kept at its left (`E.ht`, `sectHero`); Basics and
    // Slides open the theme again from there (`E.ht.go`)
    // DASHBOARDS and DATA (step DT3): what a dashboard that wears the theme is drawn with; their middles are samples in the overview's room
    // DOWNLOADED FILE (step DT4): what a dashboard that wears the theme shows round its data once it is downloaded; its middle a sample too
    // THE SECTIONS ARE THE CORE ENGINE'S (step DT5; the owner's choice 1: "every later capability adds its own section by itself"): the
    // rail is read from the table (PORTAL.core.sects: the theme's own six of its list `sects`, then every capability whose row declares
    // one, in the table's order), as Admin Control's rows are. One of the theme's own has its panel and its middle here, by its id; one
    // a row declares (`sectMade`) needs no code: "Follow Basics / Set its own", then its declared rows; its middle one of the theme's
    // samples (`mid`); what it keeps stands under the theme's one key `sects` (PORTAL.core.sectsKeep), named in `snap` by the table
    function sectList() { return P.core.sects(); }
    function sectOf(k) { return P.core.sect(k); }
    function sectMade(s) { return !!s && s.rows.length > 0; }
    function sectMid() { var s = sectOf(E.sect); return s ? s.mid : "stage"; }
    function sectKind() { return sectMade(sectOf(E.sect)) ? "sect:" + E.sect : E.sect; }      // the panel's kind: never the name of another panel
    // a section's words: the theme's own are the app's words, written in English and translated as every word is; a row's are the table's
    // own in the language in use (its name, its line, its rows' and choices' names), which the app's list does not hold
    function sectW(w) { var l = P.shell && P.shell.lang && P.shell.lang.now ? P.shell.lang.now() : "en"; return w[l] || w.en; }
    function sectName(s) { return sectMade(s) ? sectW(s.words).name : T(s.words.en.name); }
    // the rail (beside the strip) and, on a phone, the same sections as the house's one rail under the top line
    function sectBuild(L) {
      function b(s, row) {
        var made = sectMade(s), w = made ? sectW(s.words) : s.words.en;
        var n = el("button", { type: "button", class: row ? "seg-b" : "ed-sect", id: (row ? "ed-secr-" : "ed-sect-") + s.id, "data-sect": s.id, title: made ? w.line : T(w.line) }, [row ? icon(s.icon) : el("i", { "aria-hidden": "true" }, [icon(s.icon)]), el("span", { text: w.name })]);
        if (made) n.setAttribute("translate", "no");
        if (row) { n.setAttribute("role", "radio"); n.setAttribute("aria-label", sectName(s)); }      // on a phone only the one in hand shows its name (step DT3)
        n.addEventListener("click", function () { sectSet(s.id); }); return n;
      }
      var list = sectList();
      E.rail = el("nav", { class: "ed-rail", id: "ed-rail", "aria-label": "Sections of the theme" }, list.map(function (s) { return b(s); }));
      E.railR = el("div", { class: "ed-secrow" }, [el("div", { class: "seg" + (list.length > 6 ? " many" : ""), role: "radiogroup", "aria-label": "Sections of the theme" }, list.map(function (s) { return b(s, true); }))]);
      E.ov = el("div", { class: "ed-ov", id: "ed-ov", hidden: "" });
      L.insertBefore(E.rail, E.strip); L.insertBefore(E.railR, E.strip); E.room.appendChild(E.ov);
    }
    // the section in hand, on the screen: which is lit, and on Basics nothing of the slides' own (their strip, stage, bar and tools)
    function sectPaint() {
      if (!E.rail) return; var on = onOv();
      E.layer.setAttribute("data-sect", E.sect); E.layer.toggleAttribute("data-ov", on); E.strip.hidden = on || !!E.ht; E.ov.hidden = !on;
      E.rail.querySelectorAll("[data-sect]").forEach(function (b) { var lit = b.getAttribute("data-sect") === E.sect; b.classList.toggle("on", lit); if (lit) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
      E.railR.querySelectorAll("[data-sect]").forEach(function (b) { var lit = b.getAttribute("data-sect") === E.sect; b.classList.toggle("on", lit); b.setAttribute("aria-checked", String(lit)); });
      [E.paintB, E.layB, E.rulB, E.gridB].forEach(function (b) { b.hidden = on; });
    }
    function sectSet(k) {
      if (E.ht) { if (k !== "hero" && !E.shut) E.ht.go(k, hold()); return; }      // from the section Hero: what is pending is kept, the theme opens over this screen on the section chosen
      if (!isTheme() || E.sect === k) return;
      if (k === "hero") { sectHero(); return; }
      menuShut(); choose([], true); toolSet(""); brushSet(null); if (E.layOn) layersSet(false);      // whatever of the slides is in hand is put down first
      E.sect = k; E.panelKind = ""; if (E.ov) E.ov.scrollTop = 0; paintTop(); layout(false); drawAll(); paintPanel();      // another section's room starts at its top
    }
    // ---- Basics' values. Following, they are what the slides wear: the brand colour in force, the Look's two typefaces ("" the house's) and
    // the logo the main page shows (else the cover's, else the closing's)
    function slidesOwn() { return !!E.values.basics; }
    function logoBoxes() { var out = []; ["main", "cover", "closing"].forEach(function (w) { var c = E.doc[w] || {}; [c.objs, c.alt && c.alt.objs].forEach(function (l) { (l || []).forEach(function (q) { if (q.k === "logo") out.push(q); }); }); }); return out; }
    function slidesLogo() { var b = logoBoxes().filter(function (q) { return q.lg >= 0; })[0]; return b ? b.lg : -1; }
    function basicsNow() { var f = (E.doc.look || {}).fonts || {}; return E.values.basics || { brand: eff().brand, heading: f.heading || "", body: f.body || "", lg: slidesLogo() }; }
    function houseFont(k) { var HF = (P.theme || {}).fonts || {}; return ((k === "heading" ? HF.title : HF.reading) || {}).family || ""; }
    // a value of Basics on the slides. A new brand colour brings its shades with it (Titles and figures, Small coloured text, Dark ground),
    // those set by hand too: following, the slides change together
    function slidesPut(k, v) {
      if (k === "brand") { if (v !== eff().brand) { E.values.colours = { brand: v }; E.after.colours = true; } return; }
      if (k === "lg") { var was = slidesLogo(); logoBoxes().forEach(function (q) { if (q.lg === was) q.lg = v; }); return; }
      var l = E.doc.look = E.doc.look || {}; l.fonts = l.fonts || {}; if (v) l.fonts[k] = v; else delete l.fonts[k]; if (!Object.keys(l.fonts).length) delete l.fonts;
    }
    function basicsPut(k, v) { if (slidesOwn()) { E.values.basics = copy(E.values.basics); E.values.basics[k] = v; } else slidesPut(k, v); E.changed = true; }
    // the slides set their own (what Basics says now is kept beside them), or follow again (they take what Basics says; a logo only where
    // Basics has one). Inside an `edit`: a brand colour or a typeface changed in Slides makes them set their own
    function slidesApart() { if (slidesOwn()) return; E.values.basics = basicsNow(); E.changed = true; E.apart = true; }
    function apartSaid() { if (!E.apart) return; E.apart = false; say("The slides set their own now. Follow Basics joins them again.", { ms: 5000 }); }
    function sectFollow(v) {
      if ((v === "own") === slidesOwn()) return;
      edit(function () {
        if (v === "own") { slidesApart(); E.apart = false; return; }
        var b = E.values.basics; delete E.values.basics; ["brand", "heading", "body"].forEach(function (k) { slidesPut(k, b[k]); });
        if (b.lg >= 0) { slidesPut("lg", b.lg); logoMain(); } E.changed = true;
      });
    }
    // the first card of the section's own panels (the Look, a cover's and a closing's), the same for every section to come
    function followSec() { return { id: "follow", title: "Basics", note: "Following Basics, the brand colour, the two fonts and the logo change here whenever they change there.", summary: false, rows: [
      { ctl: "seg", key: "follow", label: "This section", id: "ed-follow", wide: true, pics: followPics(), opts: [["follow", "Follow Basics"], ["own", "Set its own"]] }] }; }
    function followPics() { return { follow: "link", own: "pencil" }; }
    function shownPics() { return { 1: "eye", 0: "eye-off" }; }      // a thing shown or not: the same two drawings in every section
    function basicsSections() {
      return [{ id: "basics", title: "Basics", summary: false, note: "Every section follows these until it sets its own.", rows: [
        { ctl: "colour", key: "b.brand", label: "Brand colour", id: "ed-b-brand", def: function () { var hc = (P.theme || {}).accent; return /^#[0-9A-Fa-f]{6}$/.test(hc || "") ? { hex: hc, words: "House colour" } : null; }, show: function () { return { hex: basicsNow().brand, words: "This theme's own" }; } },
        { ctl: "font", key: "b.heading", label: "Title font", id: "ed-b-heading", mark: true, list: fontList, stack: fontStack }, { ctl: "font", key: "b.body", label: "Reading font", id: "ed-b-body", mark: true, list: fontList, stack: fontStack },
        { ctl: "file", make: "logo", where: biWhere, key: "b.logo", label: "Logo", id: "ed-b-logo", accept: (TH || {}).logoAccept, takes: (TH || {}).logoTakes, empty: { words: "SVG, PNG, JPEG, WebP, GIF or a web page (HTML), animated too, up to 20 MB (3 MB for one that moves). In a presentation file an animated logo is a still picture.", button: "Upload a logo" },
          show: function () { var x = logosOf(E.rec)[basicsNow().lg]; return x && x.src ? { name: x.name, src: x.src, meta: sizeWords(x.src, /^data:image\/svg/.test(x.src)) } : null; }, take: basicsLogo, remove: function () { edit(function () { basicsPut("lg", -1); logoMain(); }); } }, hardRow("ed-hard-basics", basicsHard)] }];
    }
    // Basics' logo hard to see on the ground the theme's band stands on (step FX28): the brand's dark shade, else the band's own
    function basicsHard() {
      var B = basicsNow(), x = logosOf(E.rec)[B.lg], b = E.band || {}, deep = P.brand.colours({ brand: B.brand }).deep; if (!x || !x.src || b.pic) return null;
      var on = P.filelook.cols(b, deep).map(function (c) { return c || deep; });
      return hardNow(x.src, on) ? { on: on, take: basicsLogo, ground: function () { sectSet("hero"); } } : null;
    }
    function basicsCtx() {
      function key(k) { return k.slice(2); }
      return { get: function (k) { k = key(k); return basicsNow()[k] || houseFont(k); }, changed: function (k) { k = key(k); return (k === "heading" || k === "body") && !!basicsNow()[k]; },
        back: function (k) { edit(function () { basicsPut(key(k), ""); }); },
        set: function (k, v, o) { o = o || {}; k = key(k);
          if (k === "brand") { colourEdit(function () { if (/^#[0-9A-Fa-f]{6}$/.test(v || "")) basicsPut("brand", v.toUpperCase()); }, o); return; }
          edit(function () { v = String(v || "").slice(0, 60); basicsPut(k, v === houseFont(k) ? "" : v); }, { burst: true, quiet: !!o.live }); } };
    }
    // a logo given to Basics: kept among the theme's logos; following, every logo box that showed the one before (every empty one while
    // there was none) shows it, and a theme whose pages have no logo box gets the house's on its main page
    function basicsLogo(file) {
      return TH.logo(file).then(function (v) {
        var L = logosOf(E.rec), lg = basicsNow().lg, own = slidesOwn(), boxes = own ? [] : logoBoxes().filter(function (q) { return q.lg === lg; }), at = L.map(function (x) { return x.src; }).indexOf(v.src), max = TH.LOGOS || 8;
        function free(i) { return !logoBoxes().some(function (q) { return q.lg === i && boxes.indexOf(q) < 0; }); }
        if (at < 0) {
          if (lg >= 0 && free(lg)) at = lg; else if (L.length < max) at = L.length; else for (var i = 0; i < L.length && at < 0; i++) if (free(i)) at = i;
          if (at < 0) throw new Error("A theme holds eight logos at most: take a logo out of a box first.");
          L[at] = { name: String(v.name || "Logo").replace(/[\u0000-\u001f<>]/g, " ").slice(0, 120), src: v.src };
        }
        edit(function () {
          E.rec = Object.assign({}, E.rec, { logos: L }); E.filesDirty = true; E.after.files = true;
          if (!own && !boxes.length) { var h = house().main.objs.filter(function (q) { return q.k === "logo"; })[0]; if (h) { h = copy(h); h.id = C.id(); h.lg = -1; E.doc.main.objs.push(h); } }
          basicsPut("lg", at); logoMain();
        });
        say("The theme has its logo.");
      });
    }
    function logoMain() { var r = Object.assign({}, E.rec), was = r.logo && r.logo.src; syncMain(r); if ((r.logo && r.logo.src) !== was) { E.rec = r; E.filesDirty = true; E.after.files = true; } }      // the main logo follows the main page's first box that holds one
    // ---- the sections DASHBOARDS and DATA (step DT3 of docs/briefs/DT.md; the owner's choice 1: "Slides, hero, dashboards, data"): what
    // a dashboard that wears the theme is drawn with. Dashboards: its charts' and figures' colours, its two typefaces, its tiles' corner,
    // line and shadow. Data: its tables', lists' and data views' header tint, figure colour and the lines between rows. Each follows
    // Basics or sets its own; following keeps nothing, setting its own keeps the section's values beside the theme's (`dash`, `data`:
    // PORTAL.dlook's two cleaners, with their strict copies in the store). The one rule of what a dashboard wears is PORTAL.dlook
    // (`wear`, `of`, `vars`): the samples in the middle are the dashboard's own stylesheet on a holder that takes those values, never a
    // drawing of their own, so what is seen here is what a dashboard wearing the theme shows
    function onOv() { var m = sectMid(); return m !== "stage" && m !== "band"; }      // a section whose middle is the overview's room, in the stage's place
    // what each section shows while it follows: Basics alone (step TH-A, observation 463: "slides sections' color changes should not change
    // dashboards, and dashboards' color changes should not change slides"), its brand with the shades worked out from it and its two fonts;
    // a table's header tinted with the brand, its figures, its Total and its bars in Basics' colours, lines between its rows
    function basicsLook() { return P.dlook.basics({ colours: eff(), look: E.doc.look || {} }, E.values, { shades: P.brand && P.brand.colours }); }
    function dashFollows() { var b = basicsLook(); return P.dlook.dash({ colours: { brand: b.colours.brand }, heading: b.fonts.heading, body: b.fonts.body }); }
    function dashNow() { return P.dlook.dash(E.values.dash) || dashFollows(); }
    function dataNow() { return P.dlook.data(E.values.data) || { head: "theme", fig: "theme", lines: 1 }; }
    // the section Downloaded file (step DT4; the approved mock: "the hero pinned on top, notices at the foot, the dashboard's name"): the
    // band, the name in it and the foot, each as the file's writer reads it (PORTAL.filelook.fileKeep, bandHtml and footHtml of
    // templates/shell/views.js). Following, a file shows all three, its band as the section Hero has it
    function fileNow() { return P.filelook.fileKeep(E.values.file) || { band: 1, name: 1, foot: 1 }; }
    // the foot's words and links (step TH-F; the owner, observation 473: "Move this footer section from settings into theme download file
    // right panel"): what this theme sets, else the settings' (P.foot), by the file writer's own rule (PORTAL.filelook.footOf). What is
    // the settings' own word is not kept, so it follows them. A link not whole yet (no name, or an address the rule refuses) stands in
    // the panel alone (`E.ftL`), never in the theme; a step of Undo brings the panel's links back to the theme's
    function footNow() { return P.filelook.footOf(P.foot, E.values.file); }
    function ftWhole(l) { return P.filelook.footKeep({ links: l }).links; }
    function ftLinks() { var k = footNow().links; if (!E.ftL || JSON.stringify(ftWhole(E.ftL)) !== JSON.stringify(k)) E.ftL = copy(k); return E.ftL; }
    function footPut(n, v, live) {
      if (JSON.stringify(v) === JSON.stringify(footNow()[n])) return;
      sectPut("file", function (x) { if (JSON.stringify(v) === JSON.stringify(P.filelook.footKeep(P.foot)[n])) delete x[n]; else x[n] = v; }, { burst: true, quiet: !!live });
    }
    function footSet(key, v, live) {
      var m = /^ln(\d)\.(\w+)$/.exec(key), FL = P.filelook; v = String(v == null ? "" : v);
      if (m) {
        var i = +m[1], l = ftLinks()[i]; if (!l) return; l[m[2]] = v; footPut("links", ftWhole(E.ftL), live);
        if (!live && l.url.trim() && !ftWhole([l]).length) say(T("Link {1} needs a name and an address that starts with https:// or mailto:.").replace("{1}", String(i + 1)), { ms: 5000 });
        return;
      }
      var o = {}; o[key] = v; o = FL.footKeep(o)[key];
      if (v.trim() && !o) { if (!live) say("The website starts with https://.", { ms: 5000 }); return; }      // only an address can be refused: the theme keeps the one it had
      footPut(key, o, live);
    }
    function footSecs(on) {
      var SHAPES = [["globe", "Globe"], ["people", "People"], ["play", "Video"], ["chat", "Chat"], ["camera", "Camera"], ["mail", "Mail"], ["link", "Link"]];
      var word = function (n, label, max, place) { return { ctl: "text", key: "f." + n, label: label, id: "ed-f-" + n, max: max, place: place }; };
      return [{ id: "dfoot", title: "The foot", summary: false, when: on, note: "The day the file was made is always on its last line; what is typed here shows with it, and a row left empty shows nothing.",
        add: { words: "Add a link", off: function () { return ftLinks().length >= 6; }, act: function () { ftLinks().push({ name: "", url: "", shape: "link" }); E.panel.paint(); var f = document.getElementById("ed-f-ln" + (E.ftL.length - 1) + "-name"); if (f) f.focus(); } },
        rows: [word("about", "About", 240, "A line of text"), word("web", "Website", 300, "https://…"), word("rights", "Rights", 80, "Who holds the copyright")] }].concat([0, 1, 2, 3, 4, 5].map(function (i) {
        var k = "f.ln" + i + ".", id = "ed-f-ln" + i + "-";
        return { id: "dfoot-" + i, title: T("Link {1}").replace("{1}", String(i + 1)), summary: false, when: function () { return on() && i < ftLinks().length; }, rows: [
          { ctl: "text", key: k + "name", label: "Name", id: id + "name", max: 40, place: "Its name" }, { ctl: "text", key: k + "url", label: "Address", id: id + "url", max: 300, place: "https://… or mailto:…" },
          { ctl: "seg", tiles: true, key: k + "shape", label: "Shape", id: id + "shape", opts: SHAPES.map(function (x) { return [x[0], x[1], P.filelook.FOOT_SHAPES[x[0]]]; }) },
          { ctl: "button", label: "Remove", words: "Remove this link", id: id + "x", act: function () { ftLinks().splice(i, 1); footPut("links", ftWhole(E.ftL)); E.panel.paint(); } }] };
      }));
    }
    // where a section's own values stand: one of the theme's own under its key beside `basics`, a row's under `sects` by its id (step DT5)
    function sectGet(k) { return sectMade(sectOf(k)) ? (E.values.sects || {})[k] : E.values[k]; }
    function sectKeep(k, v) {
      if (!sectMade(sectOf(k))) { if (v) E.values[k] = v; else delete E.values[k]; return; }
      var all = copy(E.values.sects || {}); if (v) all[k] = v; else delete all[k];
      if (Object.keys(all).length) E.values.sects = all; else delete E.values.sects;
    }
    function sectVal(k, v) {                                          // a section's values cleaned by its one rule
      if (sectMade(sectOf(k))) { var o = {}; o[k] = v; return (P.core.sectsKeep(o) || {})[k] || null; }
      return k === "file" ? P.filelook.fileKeep(v) : P.dlook ? P.dlook[k](v) : null;
    }
    function sectNow(k) { return k === "dash" ? dashNow() : k === "data" ? dataNow() : k === "file" ? fileNow() : P.core.sectNow(k, sectGet(k), basicsNow().brand); }
    // as the theme opens: each kept only while it sets its own; a row's sections by the table's one rule, one this table does not know kept as it is
    function sectClean() {
      ["dash", "data", "file"].forEach(function (k) { var v = sectVal(k, E.values[k]); if (v) E.values[k] = v; else delete E.values[k]; });
      var a = P.core.sectsKeep(E.values.sects); if (a) E.values.sects = a; else delete E.values.sects;
    }
    // Basics' brand and its small-text shade: what a table's header tint, figures and bars take while they name the theme's colour; and the
    // Total's while it has none of its own: the figures' colour, or with the figures as the text Basics' (the one rule's: PORTAL.dlook)
    function dataTheme() { var c = basicsLook().colours; return { head: c.brand, fig: c.ink || c.brand, bar: c.brand }; }
    function dataTot() { var f = dataNow().fig; return f && f !== "theme" ? { hex: f, words: "Follows the figure colour" } : { hex: dataTheme().fig, words: f ? "Follows the figure colour" : "Brand colour" }; }
    // the colour a dashboard's figures are drawn in: the one set by hand, else the shade worked out from the chart colour
    function dashInk(c) { var d = P.brand && P.brand.colours ? P.brand.colours({ brand: c.brand }).ink : c.brand; return { hex: c.ink || d, def: d }; }
    function sectOwn(k) { return (k === "dash" || k === "data" || k === "file" || sectMade(sectOf(k))) && !!sectGet(k); }
    // a section sets its own (what it shows now is kept, so nothing changes by itself) or follows again (its own values are let go)
    function sectApart(k) { if (sectOwn(k)) return false; sectKeep(k, sectVal(k, sectNow(k))); E.changed = true; return true; }
    function sectJoin(k, v) { if ((v === "own") === sectOwn(k)) return; edit(function () { if (v === "own") sectApart(k); else { sectKeep(k, null); E.changed = true; } }); }
    // one value of a section: a change made while it follows makes it set its own, said on the top line (as the slides do, decision 5303)
    function sectPut(k, fn, o) {
      var go = function () { if (sectApart(k)) E.sApart = k; var v = copy(sectGet(k)); fn(v); sectKeep(k, sectVal(k, v) || sectGet(k)); E.changed = true; };
      if (o && o.colour) colourEdit(go, o.colour); else edit(go, o || null);
      if (E.sApart && !(o && o.colour && o.colour.live)) { E.sApart = ""; say(k === "dash" ? "The dashboards set their own now. Follow Basics joins them again." : k === "file" ? "The downloaded file sets its own now. Follow Basics joins it again." : k === "data" ? "The data sets its own now. Follow Basics joins it again." : "This section sets its own now. Follow Basics joins it again.", { ms: 5000 }); }
    }
    // what a dashboard wearing the theme as it stands now is drawn with (PORTAL.dlook, the one rule): its holder's values
    function sectLook() {
      var DL = P.dlook, w = DL.wear({ colours: eff(), look: E.doc.look || {} }, E.values, { shades: P.brand && P.brand.colours });
      return DL.of(w, { fonts: (P.theme || {}).fonts, th: P.theme });
    }
    function sectSections() {
      var follow = followSec(); follow.note = E.sect === "dash" ? "Following Basics, the brand colour and the two fonts change here whenever they change there." : "Following Basics, a table's header, its figures and a list's bars take the brand colour, and their words the two fonts, whenever they change there.";      // the same first card as the slides', with what follows here
      // a section a capability's row declares (step DT5): its rows are the table's values, a choice or a colour each
      var S = sectOf(E.sect);
      if (sectMade(S)) {
        var sw = sectW(S.words); follow.note = "Following Basics, a colour here is the Brand colour and every choice is as it starts.";
        return [follow, { id: "sx", title: sw.name, note: sw.line, rows: S.rows.map(function (r) {
          var id = "ed-x-" + r.k, key = "x." + r.k, lab = sectW(r.words);
          if (r.ctl === "seg") return { ctl: "seg", key: key, label: lab, id: id, mine: true, opts: r.opts.map(function (o) { return [o.v, sectW(o.words)]; }) };
          return { ctl: "colour", key: key, label: lab, id: id, def: function () { return { hex: basicsNow().brand, words: "Brand colour" }; }, show: function () { var c = sectNow(E.sect)[r.k]; return { hex: c, words: c === basicsNow().brand ? "Brand colour" : "Its own" }; } }; }) }];
      }
      if (E.sect === "dash") return [follow,
        { id: "dcharts", title: "Charts and figures", note: "A dashboard that wears this theme draws its charts, figures and titles with these.", rows: [
          { ctl: "colour", key: "d.brand", label: "Chart colour", id: "ed-d-brand", def: function () { return { hex: basicsNow().brand, words: "Brand colour" }; }, show: function () { var c = dashNow().colours.brand; return { hex: c, words: c === basicsNow().brand ? "Brand colour" : "Its own" }; } },
          { ctl: "colour", key: "d.strong", label: "Titles and figures", id: "ed-d-strong", def: function () { return { hex: dashInk(dashNow().colours).def, words: "Follows the chart colour" }; }, show: function () { var i = dashInk(dashNow().colours); return { hex: i.hex, words: i.hex !== i.def ? "Set by hand" : "Follows the chart colour", hint: "In the dark, figures take the chart colour." }; } },
          { ctl: "font", key: "d.heading", label: "Title font", id: "ed-d-heading", mark: true, list: fontList, stack: fontStack }, { ctl: "font", key: "d.body", label: "Reading font", id: "ed-d-body", mark: true, list: fontList, stack: fontStack }] },
        { id: "dtiles", title: "Tiles", rows: [
          { ctl: "num", key: "d.r", label: "Tile corners", unit: "px", min: 0, max: 32, step: 1, dec: 0, id: "ed-d-r" },
          { ctl: "seg", key: "d.border", label: "Lines", id: "ed-d-border", pics: { 1: "square", 0: "eye-off" }, opts: [[1, "Shown"], [0, "None"]] },
          { ctl: "seg", key: "d.shadow", label: "Shadows", id: "ed-d-shadow", pics: { 1: fxIc("drop"), 0: fxIc("none") }, ground: smpGround, opts: [[1, "Shown"], [0, "None"]] }] }];
      if (E.sect === "file") {
        var ft = !P.core || !P.core.row || !P.core.row("ffoot") || P.core.allowed("ffoot", "dashboards") || P.core.allowed("ffoot", "slides"), HR = P.shell && P.shell.hero, off = !!(E.band && E.band.off) || !!(HR && HR.off && HR.off());
        follow.note = "Following Basics, a downloaded dashboard shows this theme's band with the dashboard's name, and the foot under its data: the date and the copyright.";
        return paneSecs({ file: { follow: follow, dfoot: footSecs(function () { return ft && !!fileNow().foot; }), dfile:
          { id: "dfile", title: "On top and at the foot", note: off ? "The front page's band is switched off in Settings, so no file shows this theme's band." : "The band stays on top while the data scrolls. A file downloaded before keeps what it shows.", rows: [
            { ctl: "seg", key: "f.band", label: "The band", id: "ed-f-band", pics: shownPics(), opts: [[1, "Shown"], [0, "None"]], when: function () { return !off; } },
            { ctl: "seg", key: "f.name", label: "Dashboard's name", id: "ed-f-name", pics: { 1: "panel-top", 0: "heading-1" }, opts: [[1, "In the band"], [0, "Below it"]], when: function () { return !off && !!fileNow().band; } },
            { ctl: "seg", key: "f.foot", label: "Foot", id: "ed-f-foot", pics: shownPics(), opts: [[1, "Shown"], [0, "None"]], when: function () { return ft; } }] } } });
      }
      return [follow,
        { id: "dtables", title: "Tables and lists", note: "The tables, lists and data views of a dashboard that wears this theme.", rows: [
          { ctl: "seg", key: "t.head", label: "Header", id: "ed-t-head", pics: { 1: "panel-top", 0: "square" }, opts: [[1, "Tinted"], [0, "Plain"]] },
          { ctl: "colour", key: "t.headc", label: "Header tint", id: "ed-t-headc", when: function () { return !!dataNow().head; }, def: function () { return { hex: dataTheme().head, words: "Brand colour" }; }, show: function () { var h = dataNow().head; return h === "theme" ? { hex: dataTheme().head, words: "Brand colour" } : { hex: h, words: "Its own" }; } },
          { ctl: "seg", key: "t.fig", label: "Figures", id: "ed-t-fig", pics: { 1: "palette", 0: "type" }, opts: [[1, "In colour"], [0, "As the text"]] },
          { ctl: "colour", key: "t.figc", label: "Figure colour", id: "ed-t-figc", when: function () { return !!dataNow().fig; }, def: function () { return { hex: dataTheme().fig, words: "Brand colour" }; }, show: function () { var f = dataNow().fig; return f === "theme" ? { hex: dataTheme().fig, words: "Brand colour" } : { hex: f, words: "Its own" }; } },
          { ctl: "colour", key: "t.totc", label: "Total colour", id: "ed-t-totc", def: dataTot, show: function () { var c = dataNow().tot; return c ? { hex: c, words: "Its own" } : dataTot(); } },
          { ctl: "colour", key: "t.barc", label: "Bar colour", id: "ed-t-barc", def: function () { return { hex: dataTheme().bar, words: "Brand colour" }; }, show: function () { var c = dataNow().bar; return c ? { hex: c, words: "Its own" } : { hex: dataTheme().bar, words: "Brand colour" }; } },
          { ctl: "seg", key: "t.lines", label: "Row lines", id: "ed-t-lines", pics: { 1: "rows-3", 0: "square" }, opts: [[1, "Shown"], [0, "Hidden"]] },
          { ctl: "font", key: "t.heading", label: "Title font", id: "ed-t-heading", mark: true, list: fontList, stack: fontStack }, { ctl: "font", key: "t.body", label: "Reading font", id: "ed-t-body", mark: true, list: fontList, stack: fontStack }] }];
    }
    function sectCtx() {
      var k = E.sect, hexOk = function (v) { return /^#[0-9A-Fa-f]{6}$/.test(v || "") ? v.toUpperCase() : ""; }, made = sectMade(sectOf(k));
      function basFont(n) { return basicsLook().fonts[n] || houseFont(n); }      // what Basics says now: a table's font until it has its own
      function tileNow(n) { var d = dashNow(); return d[n] != null ? d[n] : n === "r" ? 9 : 1; }      // not given: the tile as the app draws it (its corner, its line, its shadow)
      return {
        get: function (key) {
          if (key === "follow") return sectOwn(k) ? "own" : "follow";
          if (made) return sectNow(k)[key.slice(2)];
          if (k === "file") {
            var fn = key.slice(2), fl = /^ln(\d)\.(\w+)$/.exec(fn); if (fl) return (ftLinks()[+fl[1]] || {})[fl[2]] || "";
            return /^(about|web|rights)$/.test(fn) ? footNow()[fn] : fileNow()[fn];
          }
          var d = dashNow(), t = dataNow();
          if (key === "d.heading" || key === "d.body") return d[key.slice(2)] || houseFont(key.slice(2));
          if (key === "d.r" || key === "d.border" || key === "d.shadow") return tileNow(key.slice(2));
          if (key === "d.brand" || key === "d.strong") return d.colours[key.slice(2)] || "";
          if (key === "t.head") return t.head ? 1 : 0; if (key === "t.fig") return t.fig ? 1 : 0; if (key === "t.lines") return t.lines;
          if (key === "t.headc") return t.head; if (key === "t.figc") return t.fig;
          if (key === "t.totc") return t.tot || ""; if (key === "t.barc") return t.bar || "";
          if (key === "t.heading" || key === "t.body") return t[key.slice(2)] || basFont(key.slice(2));
        },
        changed: function (key) { return /^[dt]\.(heading|body)$/.test(key) && !!(k === "data" ? dataNow() : dashNow())[key.slice(2)]; },
        back: function (key) { sectPut(k, function (v) { v[key.slice(2)] = ""; }); },
        set: function (key, v, o) {
          o = o || {};
          if (key === "follow") { sectJoin(k, v); return; }
          if (made) {
            var xn = key.slice(2), xr = sectOf(k).rows.filter(function (r) { return r.k === xn; })[0]; if (!xr) return;
            if (xr.ctl === "seg") { sectPut(k, function (x) { x[xn] = +v; }); return; }
            if (o.cancel) { E.sApart = ""; colourEdit(function () {}, o); return; }
            var xh = hexOk(v); if (!xh) return;
            sectPut(k, function (x) { x[xn] = xh; }, { colour: o }); if (E.panel) E.panel.paint(); return;
          }
          if (k === "file" && /^f\.(about|web|rights|ln\d\.\w+)$/.test(key)) { footSet(key.slice(2), v, o.live); return; }
          if (k === "file") { sectPut("file", function (x) { x[key.slice(2)] = +v ? 1 : 0; }); return; }
          if (key === "d.brand" || key === "d.strong" || /^t\.(head|fig|tot|bar)c$/.test(key)) {
            if (o.cancel) { E.sApart = ""; colourEdit(function () {}, o); return; }
            var hex = hexOk(v); if (!hex) return;
            if (key === "d.brand") sectPut("dash", function (x) { if (hex !== x.colours.brand) x.colours = { brand: hex }; }, { colour: o });      // a new chart colour brings its shades with it
            else if (key === "d.strong") sectPut("dash", function (x) { var d = dashInk(x.colours).def; ["strong", "ink", "title"].forEach(function (n) { if (hex === d) delete x.colours[n]; else x.colours[n] = hex; }); }, { colour: o });
            else if (key === "t.totc" || key === "t.barc") sectPut("data", function (x) { var n = key.slice(2, 5); if (hex === (n === "tot" ? dataTot().hex : dataTheme().bar) && !o.live) delete x[n]; else x[n] = hex; }, { colour: o });
            else sectPut("data", function (x) { var n = key === "t.headc" ? "head" : "fig"; x[n] = hex === dataTheme()[n] && !o.live ? "theme" : hex; }, { colour: o });
            if (E.panel) E.panel.paint(); return;
          }
          if (key === "d.heading" || key === "d.body") { var f = String(v || "").slice(0, 60), n = key.slice(2); sectPut("dash", function (x) { x[n] = f === houseFont(n) ? "" : f; }, { burst: true, quiet: !!o.live }); return; }
          if (key === "t.heading" || key === "t.body") { var tf = String(v || "").slice(0, 60), tn = key.slice(2); sectPut("data", function (x) { x[tn] = tf === basFont(tn) ? "" : tf; }, { burst: true, quiet: !!o.live }); return; }
          if (key === "d.r") { sectPut("dash", function (x) { x.r = Math.max(0, Math.min(32, Math.round(+v || 0))); }, { burst: true, quiet: !!o.live }); return; }
          if (key === "d.border" || key === "d.shadow") { sectPut("dash", function (x) { x[key.slice(2)] = +v ? 1 : 0; }); return; }
          if (key === "t.head" || key === "t.fig") { sectPut("data", function (x) { x[key.slice(2)] = +v ? "theme" : ""; }); return; }
          if (key === "t.lines") sectPut("data", function (x) { x.lines = +v ? 1 : 0; });
        } };
    }
    // ---- the samples: a dashboard's own tiles (figures, a chart of columns, a ranked list, a table) in the dashboard's own stylesheet, on
    // a holder that takes what PORTAL.dlook says of the theme as it stands now; made again whenever the overview is drawn
    function sampleHost(w, kids) {
      var css = document.getElementById("css-portal"), host = el("div", { class: "host ed-smp", "data-look": "brand", "aria-hidden": "true", style: "width:" + w + "px" }), th = document.documentElement.getAttribute("data-theme");
      if (th) host.setAttribute("data-theme", th);
      var sr = host.attachShadow({ mode: "open" }), L = sectLook(), grid = el("div", { class: "grid wg-grid" }, kids); P.sheets.put(sr, "base", css ? css.textContent : "");
      if (L.worn) { P.dlook.vars(L).forEach(function (d) { grid.style.setProperty(d[0], d[1]); }); grid.classList.add("wg-worn"); if (L.tile.border === 0) grid.classList.add("wg-tnb"); if (L.tile.shadow === 0) grid.classList.add("wg-tns"); grid.setAttribute("data-worn", "1"); }
      sr.appendChild(el("div", { class: "wrap xp" }, [el("div", { class: "wg-board" }, [grid])]));
      return host;
    }
    function smpPanel(cls, title, body) { return el("section", { class: "panel " + cls + " wg-kpi wg wg-own" }, [el("div", { class: "panel-head hd" }, [el("div", {}, [el("h4", { class: "sc-t", text: T(title) }), el("p", { class: "cap" })])]), body]); }
    function smpFigs() {
      return el("div", { class: "wg-row wg-kpi wg-figs wg" }, [el("div", { class: "tiles" }, [["Cost this year", "4.2M", "+6% on last year"], ["People", "312", "in 14 countries"], ["Projects", "48", "12 finished this year"]].map(function (s) {
        return el("div", { class: "tile" }, [el("div", { class: "k", text: T(s[0]) }), el("div", { class: "v", text: s[1] }), el("div", { class: "d", text: T(s[2]) })]); }))]);
    }
    function smpMonths() { return [["Jan", 38], ["Feb", 52], ["Mar", 45], ["Apr", 66], ["May", 58], ["Jun", 74], ["Jul", 81], ["Aug", 69]]; }
    function smpCols(cls) {
      var cols = el("div", { class: "cols full", style: "--h:150px" }, smpMonths().map(function (m) {
        var h = m[1], sg = el("div", { class: "sg top", style: "--c:var(--acc);height:100%" }), sgs = el("div", { class: "sgs", style: "bottom:0%;height:" + h + "%" }, [sg]);
        return el("button", { type: "button", class: "col abs", tabindex: "-1" }, [el("span", { class: "v", style: "bottom:calc(" + h + "% + 2px)", text: String(h * 5) }), sgs]); }));
      return smpPanel(cls + " wg-columns", "By month", el("div", { class: "wg-body" }, [el("div", {}, [cols, el("div", { class: "axis" }, smpMonths().map(function (m) { return el("span", { text: T(m[0]) }); }))])]));
    }
    function smpRows() { return [["North", 405, "+12", 1], ["South", 370, "-4", -1], ["East", 345, "+7", 1], ["West", 290, "+2", 1]]; }
    function smpList(cls) {
      return smpPanel(cls + " wg-bars", "By region", el("div", { class: "list" }, smpRows().map(function (r) {
        var bar = el("i"); bar.style.width = Math.round(r[1] / 4.05) + "%";
        return el("button", { type: "button", class: "rk", tabindex: "-1" }, [el("span", { class: "lab", text: T(r[0]) }), el("span", { class: "track" }, [bar]), el("span", { class: "val", text: String(r[1]) }), el("span", { class: "pct", text: Math.round(r[1] / 14.1) + "%" })]); })));
    }
    function smpTable(cls, few) {                                     // `few`: without its months, where the room would not hold them (step TH-F)
      var th = function (t, r) { return el("th", { scope: "col", class: r ? "r" : "" }, [el("button", { type: "button", tabindex: "-1", text: T(t) })]); };
      var head = el("thead", {}, [el("tr", {}, [th("Region")].concat(few ? [] : [th("Jan", 1), th("Feb", 1), th("Mar", 1)], [th("Total", 1), th("Change", 1)]))]);
      var body = el("tbody", {}, smpRows().map(function (r) { var a = Math.round(r[1] * 0.31), b = Math.round(r[1] * 0.33);
        return el("tr", {}, [el("td", { text: T(r[0]) })].concat(few ? [] : [a, b, r[1] - a - b].map(function (v) { return el("td", { class: "r", text: String(v) }); }), [el("td", { class: "r b", text: String(r[1]) }), el("td", { class: "r " + (r[3] > 0 ? "up" : "dn"), text: r[2] + "%" })])); }));
      return smpPanel(cls + " wg-table", "By region and month", el("div", {}, [el("div", { class: "tbl-wrap" }, [el("table", { class: "tbl" }, [head, body])])]));
    }
    // side by side where the room is wide, one under the other where it is narrow (a tablet beside its panel, a phone)
    // (a ranked list is the section Data's, so it stands in that sample alone: observation 472)
    function ovDash(box, w) { box.appendChild(sampleHost(w, [smpFigs(), smpCols("w12")])); }
    function ovData(box, w, whole) { var side = w >= 700; box.appendChild(sampleHost(w, whole || sectMid() === "data" ? [smpTable(side ? "w7" : "w12"), smpList(side ? "w5" : "w12")] : [smpTable("w12")])); }
    // the sample of the section Downloaded file (step DT4): the file's own bar, band and foot, written by the file's writer
    // (PORTAL.shell.fileLook) in the file's stylesheet, round a dashboard's tiles in the theme; the data scrolls under the band, as in the file
    function ovFile(box, w) {
      var SH = P.shell, HR = SH && SH.hero, css = document.getElementById("shell-style"), now = fileNow(); if (!HR || !HR.of || !SH.fileLook) return;
      var host = el("div", { class: "ed-fsm", "aria-hidden": "true", style: "width:" + w + "px" }), sr = host.attachShadow({ mode: "open" }), name = T("The dashboard's name"); P.sheets.put(sr, "base", css ? css.textContent : ""); box.appendChild(host);
      HR.of(E.id, { basics: basicsNow(), rec: E.rec, band: E.band }).then(function (B) {
        if (E.shut || !host.isConnected) return;
        var L = SH.fileLook(B, now, name), top = el("div", { class: "fs-top" }), data = el("div", { class: "fs-data", tabindex: "-1" }), foot = el("div", { class: "fs-foot" });
        top.innerHTML = L.bar + (L.band ? '<div class="fb-wrap">' + L.band + "</div>" : ""); foot.innerHTML = L.foot;      // the writer's own markup, every word and value escaped there
        if (!/\bfb-t\b/.test(L.band)) data.appendChild(el("h2", { class: "pg-t", text: name }));      // a file whose band says no name says it above its data
        sr.appendChild(el("div", { class: "fs-file" }, [top, data])); var iw = data.clientWidth, side = iw >= 700;      // the data's own room, its bar for scrolling left out: nothing is wider than its box (step TH-F)
        data.appendChild(sampleHost(iw, [smpFigs(), smpCols(side ? "w7" : "w12"), smpList(side ? "w5" : "w12"), smpTable("w12", iw < 480)])); data.appendChild(foot);
      }, function () {});
    }
    // ---- the overview: what the theme dresses, drawn as it stands now. A piece: { id, title, own (it sets its own), fill(box, w) }; each later
    // section adds its own. The slides: the main page with its sample tiles large, the cover and the closing beside it (under it where
    // the room is narrow); a page the theme has none of is left out
    // (step DT3: a dashboard's tile with bars and a table too; on the sections Dashboards and Data the room holds that section's samples alone)
    // THE ORDER OF WHAT A THEME DRESSES (the owner, observations 467 and 474: "hero, dashboard, slides, data") is the rail's, the core
    // engine's table's (step TH-C): the overview and the theme's Preview (`editor/preview.js`, step TH-G) show their parts in it
    function themeOrder() { return sectList().map(function (s) { return s.id; }).filter(function (k) { return /^(hero|dash|slides|data)$/.test(k); }); }
    function ovPieces() {
      function piece(id, title, own, fill) { return { id: id, title: title, own: own, fill: fill }; }      // a piece is named after its section
      var by = { hero: piece("hero", "Hero", !!(E.band && E.band.own), ovHero), dash: piece("dash", "Dashboards", sectOwn("dash"), ovDash), slides: piece("slides", "Slides", slidesOwn(), ovSlides), data: piece("data", "Data", sectOwn("data"), ovData) };
      var all = themeOrder().map(function (k) { return by[k]; });
      var mid = sectMid();                                            // what the table says stands in the section's middle (step DT5)
      if (mid === "file") return [piece("file", "Downloaded file", sectOwn("file"), ovFile)];      // the overview of Basics shows its band and its tiles already
      return mid === "all" ? all : all.filter(function (p) { return p.id === mid; });
    }
    // the band the theme holds, as wide as the overview: drawn by the shell's one small drawing of a band (PORTAL.shell.hero.mini) with
    // what it wears of Basics as they stand now, so it changes with the Brand colour and the logo while it follows (step DT2)
    function ovHero(box, w) {
      var HR = P.shell && P.shell.hero; if (!HR || !HR.of || !HR.mini) return;
      var pv = el("span", { class: "ed-ovv" }), fig = el("figure", { class: "ed-ovf", "data-page": "band", style: "width:" + w + "px" }, [pv, el("figcaption", { text: "The band of the front page" })]);
      box.appendChild(fig);
      HR.of(E.id, { basics: basicsNow(), rec: E.rec, band: E.band }).then(function (B) { if (!E.shut) pv.appendChild(HR.mini(B, w)); }, function () {});
    }
    function pageMini(w, width, own) {                                // one page of the theme drawn small (the strip's, the overview's)
      var f = upNow(w), PS = P.shell && P.shell.present, m = f && fromFile(w) ? upMini(w, width) : f && PS && PS.thumb ? PS.thumb(upView(w, f), w, width, titleOf(), false, C.size(look())) : null;
      return m || C.mini({ theme: drawDoc(), which: w, colours: eff(), files: files(), words: wordsOf(w, true) }, width, { now: true, own: own });
    }
    // a page of the theme in its place `pv`, `px` pixels wide (the overview's, and the main page of the theme's Preview, step TH-G)
    function pageIn(pv, k, px, own) {
      var m = pageMini(k, px, own); if (k !== "main" || !m.firstChild) { pv.appendChild(m); return; }
      // the main page's sample tiles, in the stylesheet that dresses them on the stage; on the dark face (`own` not asked) on its dark background
      var css = document.getElementById("css-portal"), sr = pv.attachShadow({ mode: "open" }), d = el("div", { class: "ed-draw" }), gc = m.firstChild.hasAttribute("data-cv-face") ? C.tileFace().ground : C.ink((E.doc.main.ground || {}).c, pal()) || "#FFFFFF"; P.sheets.put(sr, "base", css ? css.textContent : "");
      sampleTiles(m.firstChild, C.resolve(drawDoc(), wordsOf("main"), { editor: 1 }).objs, look(), gc); d.appendChild(m); sr.appendChild(d);
    }
    function pageName(k) { return k === "cover" ? "Cover page" : k === "main" ? "Main page" : "Closing page"; }
    function ovSlides(box, w) {
      var ends = ["cover", "closing"].filter(function (k) { return !endIsOff(k); }), S = C.size(look()), side = w >= 700, gap = 24, cap = 28, n = ends.length;
      // beside: the small ones and their captions stand exactly as high as the large one and its own
      var small = !n ? 0 : side ? Math.floor((w - gap - (n - 1) * (gap + cap) * S.w / S.h) / (n + 1)) : Math.floor((w - (n - 1) * gap) / n), big = !n ? w : side ? w - gap - small : w;
      function fig(k, px) {
        var pv = el("span", { class: "ed-ovv", role: "img", "aria-label": T(pageName(k)) }); pageIn(pv, k, px, true);
        return el("figure", { class: "ed-ovf", "data-page": k, style: "width:" + px + "px" }, [pv, el("figcaption", { text: pageName(k) })]);
      }
      box.classList.toggle("side", side);
      box.appendChild(fig("main", big)); if (n) box.appendChild(el("div", { class: "ed-ove" }, ends.map(function (k) { return fig(k, small); })));
    }
    function ovDraw() {
      if (!E.ov || !E.ov.clientWidth) return; var top = E.ov.scrollTop, st = getComputedStyle(E.ov), w = Math.min(960, Math.floor(E.ov.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight)));
      if (w < 80) return; E.ovW = w; E.ov.textContent = "";
      var inn = el("div", { class: "ed-ovi", style: "width:" + w + "px" });
      ovPieces().forEach(function (p) {
        var box = el("div", { class: "ed-ovb" }); p.fill(box, w);
        inn.appendChild(el("section", { class: "ed-ovp", "data-piece": p.id }, [el("div", { class: "ed-ovh" }, [el("h3", { class: "sc-t", text: p.title }), el("span", { class: "ed-ovn", text: p.own ? "Sets its own" : "Follows Basics" })]), box]));
      });
      E.ov.appendChild(inn); E.ov.scrollTop = top;
    }
    // laid beside the panel, over its sheet on a phone; drawn again only when its width changed
    function ovLay(right, bottom) { E.ov.style.right = right + "px"; E.ov.style.bottom = bottom + "px"; var st = getComputedStyle(E.ov); if (Math.min(960, Math.floor(E.ov.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight))) !== E.ovW) ovDraw(); }
