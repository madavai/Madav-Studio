    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: bgCard, bgCtx, bgDone, bgPresets
    uses head.js: biWhere, C, copy, cv, E, edit, IC, P, pal, T, TOKN
    uses screen.js: say
    uses hero.js: heroGd, heroOf
    uses typing.js: picSlot, spicsOf
    uses panel.js: colourRow, fillIc, fv, hexIn, house, mixHex, one1, rows, tokName, tokOf
    uses files.js: objCtx
    */
    // ---- THE ONE CARD "BACKGROUND" (observations 469 and 471; the owner, 22 December 2026: "Call it as background, not appearance, in
    // all three pages"; "in the hero section background, the user should be able to upload a picture ... For the cover page, main page,
    // and closing page, also give gradient options like it is there in the hero section. Let's make that background consistent across
    // all"; a single slide: "Yes, single slides too"). One card, one code, the same rows in the same order wherever a page's ground is
    // set: the home's band (a theme's section Hero), a theme's cover, main and closing page, a presentation's own cover or closing, and a
    // slide of one's own. Its rows:
    //   1. Solid, Linear, Radial or Picture (`bg.kind`);
    //   2. the colour (the fill's own colour row);
    //   3. the gradient's angle, presets and stops: THE EDITING SCREEN'S OWN FILL ROWS (`ga`, `gpre`, `gstops`), as the band's ground
    //      has asked them since observation 458;
    //   4. the picture, how it fills the page (Fit) and its transparency (`bg.pic`, `bg.fit`, `bg.a`);
    //   5. back to what the page is given (`bg.back`).
    // The fill rows act on a thing; a ground is none. So a thing STANDS IN for it for the moment of a row's own rule (`E.gIn`, read by
    // `chosen`): the band's is kept with its document (`heroGd`), a page's is made from its ground as it is kept (`bgGd`) and written
    // back into it in the same step (`bgPut`, called by `edit`). What is kept does not change its names: a page's ground is `ground`
    // ({ c, pic }), a slide's `bg` and `pic`, the band's `colour`, `g` and now `pic`; a page's gradient stands in its picture's place
    // (`ground.pic.g`), so whatever carries a ground's picture carries it. Only function declarations stand in this part.
    function bgWhere() { return E.hero ? "hero" : E.mode !== "theme" ? "slide" : E.which === "main" ? "main" : "end"; }
    function bgHost() { return bgWhere() === "main" ? E.doc.main : cv(); }
    // the colour a page stands on with none of its own: the look it follows (a theme's main page), the house's (its cover and closing),
    // the main page of the theme it wears (a slide)
    function bgWas() {
      var w = bgWhere();
      if (w === "main") { var FW = E.follows || house(); return ((FW.main || {}).ground || {}).c || ((house().main || {}).ground || {}).c || "white"; }
      if (w === "end") return ((house()[E.which] || {}).ground || {}).c || "white";
      if (w === "slide") return (C.canvas(E.W.doc, "main").ground || {}).c || "white";
      return "";
    }
    // the thing that stands in for the ground in hand
    function bgGd() {
      if (E.hero) return heroGd();
      var g = bgHost().ground || {}, gr = g.pic && g.pic.g, f = {}, q = { id: "ground", k: "text", x: 0, y: 0, w: 1, h: 1, paras: [] };
      if (gr) { f.fill = gr.s[0].c; f.fill2 = gr.s[gr.s.length - 1].c; f.gs = copy(gr.s); if (gr.k === "rad") f.grad = "rad"; else if (gr.a != null) f.ga = gr.a; }
      else if (g.c && (bgWhere() === "slide" || g.c !== bgWas())) f.fill = g.c;
      if (Object.keys(f).length) q.f = f;
      return q;
    }
    // a row's own rule run with the ground in hand, and a row whose every rule is run so (a fill row keeps its own id, `ed-o-…`; the colour's is the card's, `ed-bg-c`)
    function bgIn(fn) { return function () { var was = E.gIn; E.gIn = bgGd(); try { return fn.apply(this, arguments); } finally { E.gIn = was; } }; }
    function bgRow(r) {
      var o1 = {}; Object.keys(r).forEach(function (k) { var v = r[k]; o1[k] = typeof v === "function" ? bgIn(v) : k === "opts" && Array.isArray(v) ? v.map(function (x) { return Array.isArray(x) ? x.map(function (y) { return typeof y === "function" ? bgIn(y) : y; }) : x; }) : v; });
      return o1;
    }
    // what the rows did to the thing that stands in, written into the page's ground as it is kept (the band's own is kept as it stands)
    function bgPut(q) {
      if (E.hero || !q) return;
      var f = q.f || {}, c = f.fill && f.fill !== "none" ? f.fill : "", w = bgWhere(), host = bgHost(), g = host.ground = host.ground || {};
      if (c && f.fill2 && f.fill2 !== "none" && !(g.pic && !g.pic.g)) {
        var L = (C.stops(f) || [{ p: 0, c: c }, { p: 100, c: f.fill2 }]).map(function (s) { var o1 = { p: s.p, c: s.c }; if (s.a) o1.a = s.a; return o1; });
        g.c = L[0].c; g.pic = { g: { s: L } }; if (f.grad === "rad") g.pic.g.k = "rad"; else if (f.ga != null && f.ga !== 90) g.pic.g.a = f.ga;
      } else {
        if (g.pic && g.pic.g) delete g.pic;
        if (c) g.c = c; else if (w === "slide") delete g.c; else g.c = bgWas();
      }
      if (w === "slide" && !g.c && !g.pic) delete host.ground;
      E.changed = true;
    }
    function bgDone(fn, q) { return function () { fn(); bgPut(q); }; }
    // the picture that stands on the ground in hand (how it fills the page and its transparency are kept on it), or null
    function bgPicNow() {
      var w = bgWhere(), g = w === "hero" ? null : bgHost().ground, p = g && g.pic && !g.pic.g ? g.pic : null;
      if (w === "hero") { var hp = heroGd().pic; return hp && typeof hp.src === "string" ? hp : null; }
      if (w === "main") return p && E.rec.gpic && /^data:image\//.test(E.rec.gpic.src || "") ? p : null;
      if (w === "end") return p && typeof p.p === "number" && spicsOf(E.rec)[p.p] ? p : null;
      return p && typeof p.src === "string" ? p : null;
    }
    function bgPicFile() {
      var p = bgPicNow(), w = bgWhere(); if (!p) return null;
      var g = w === "main" ? E.rec.gpic : w === "end" ? spicsOf(E.rec)[p.p] : { name: T("Picture"), src: p.src };
      var kb = Math.round(g.src.length * 0.75 / 1024), kind = (/^data:image\/([a-z+]+)/.exec(g.src) || [])[1] || "";
      return { name: g.name, src: g.src, meta: (kind === "svg+xml" ? "SVG" : kind.toUpperCase()) + " · " + (kb >= 1024 ? Math.round(kb / 102.4) / 10 + " MB" : kb + " KB") };
    }
    // the picture taken off (inside the caller's own step): a theme's main page gives its file back, the others the picture's place
    function bgPicDrop() {
      var w = bgWhere();
      if (w === "hero") { delete heroGd().pic; return; }
      var host = bgHost(), g = host.ground; if (!g || !g.pic || g.pic.g) return;
      if (w === "main") { var r = Object.assign({}, E.rec); delete r.gpic; E.rec = r; E.filesDirty = true; E.after.files = true; }
      delete g.pic; if (w === "slide" && !g.c) delete host.ground;
    }
    // a gradient taken off the thing that stands in (a picture takes its place)
    function bgFlat(q) { var f = q && q.f; if (!f) return; ["fill2", "gs", "ga", "grad"].forEach(function (k) { delete f[k]; }); if (!Object.keys(f).length) delete q.f; }
    // a picture taken: read by the one rule of every picture (PORTAL.pictures), kept where the page keeps its
    // pictures (a theme's main page: its ground picture; its cover and closing: among its pictures; a slide and the band: inside it,
    // drawn smaller until it fits), filling the page, where one stood before as that one did
    function bgPicTake(file) {
      var w = bgWhere(), inside = w === "slide" || w === "hero";
      return P.pictures.take(file, inside ? "slide" : "ground").then(bgIn(function (g) {
        var was = bgPicNow() || {}, how = { fit: was.fit || "fill", a: was.a || 0 }, slot = w === "end" ? picSlot(g, typeof was.p === "number" ? { p: was.p } : null, E.which) : null;
        E.bgWant = false;
        edit(function () {
          bgFlat(E.gIn);
          if (w === "hero") { var q = heroGd(); q.pic = { src: g.src, fit: how.fit, a: how.a, w: Math.max(1, Math.round(g.w)), h: Math.max(1, Math.round(g.h)) }; if (!fv(q, "fill") || fv(q, "fill") === "none") { var dp = String(heroOf("deep") || "").toUpperCase(); if (dp) { q.f = q.f || {}; q.f.fill = dp; } } E.changed = true; return; }
          var host = bgHost(), gd = host.ground = host.ground || {};
          if (w === "main") { E.rec = Object.assign({}, E.rec, { gpic: g }); E.filesDirty = true; E.after.files = true; gd.pic = how; }
          else if (w === "end") { E.rec = slot.rec; E.filesDirty = true; E.after.files = true; gd.pic = { fit: how.fit, a: how.a, p: slot.at }; }
          else gd.pic = { src: g.src, fit: how.fit, a: how.a, w: Math.max(1, Math.round(g.w)), h: Math.max(1, Math.round(g.h)) };
          E.changed = true;
        });
        say(w === "slide" ? "The picture is on this slide's background." : w === "hero" ? "The picture is on the band's background." : "The picture is on the page's background.");
      }));
    }
    // Solid, Linear, Radial or Picture, as the ground stands
    function bgKind() {
      if (bgPicNow() || E.bgWant === bgWhere() + ":" + E.which) return "pic";
      var f = (E.gIn || bgGd()).f || {}; return f.fill2 && f.fill2 !== "none" ? (f.grad === "rad" ? "rad" : "lin") : "solid";
    }
    // a gradient asked of a ground with no second colour yet. The band's starts as it always did: from the house's deep colour to its
    // brand colour where it has no colour of its own, else from its colour to a lighter one, across the band. A page's runs downwards
    // from its colour: towards a tint of the theme's brand on a light ground, towards a lighter one on a dark ground
    function bgStart(q) {
      var f = q.f = q.f || {}, own = f.fill && f.fill !== "none" ? hexIn(f.fill) : "";
      if (E.hero) {
        var a = own || String(heroOf("deep") || "").toUpperCase(), b = own ? mixHex(own, hexIn("white"), 0.7) : String(heroOf("brand") || a).toUpperCase(); if (!a) return;
        f.fill = a; f.fill2 = b; if (f.ga == null) f.ga = 0; return;
      }
      var now = own || C.ink(bgWas(), pal()) || "#FFFFFF", light = C.lum(C.hex(now) || "#FFFFFF") >= 0.2;
      f.fill = f.fill && f.fill !== "none" ? f.fill : tokOf(now) || now; f.fill2 = light ? mixHex(now, hexIn("brand") || hexIn("dark") || now, 0.72) : mixHex(now, "#FFFFFF", 0.7);
    }
    function bgKindSet(v) {
      var key = bgWhere() + ":" + E.which; E.bgWant = "";
      if (v === "pic") { if (!bgPicNow()) { E.bgWant = key; if (E.panel) E.panel.paint(); } return; }
      edit(function () {
        var q = E.gIn; bgPicDrop();
        if (v === "solid") bgFlat(q);
        else { var f = q.f = q.f || {}; if (!f.fill2 || f.fill2 === "none") bgStart(q); f = q.f || {}; if (v === "rad") { f.grad = "rad"; delete f.ga; } else delete f.grad; }
        E.changed = true;
      });
      if (E.panel) E.panel.paint();
    }
    // the gradient's presets: the Background card's own five, on the band as it has had them (decision 5420: "Keep the band's own") and
    // on a page: the house's two colours (a page: its theme's), then four made from the ground's first colour with white and dark
    // (`mixHex` says the share of its first colour)
    function bgPresets(q) {
      var up = function (c) { return String(c || "").toUpperCase(); }, hero = !!E.hero, deep = hero ? up(heroOf("deep")) : hexIn("deep") || hexIn("dark"), brand = hero ? up(heroOf("brand")) : hexIn("brand");
      var W = hero ? up(P.filelook.ink([])) : "#FFFFFF", K = hero ? up(P.filelook.ink([W])) : hexIn("dark") || deep, c = hexIn(fv(q, "fill")) || (hero ? deep : C.ink(bgWas(), pal()) || deep);
      return [["house", hero ? "The house's" : "The theme's", [{ p: 0, c: deep }, { p: 100, c: brand || deep }]], ["light", "Light", [{ p: 0, c: mixHex(c, W, 0.65) }, { p: 100, c: c }]], ["deep", "Deep", [{ p: 0, c: c }, { p: 100, c: mixHex(c, K, 0.55) }]],
        ["band", "Band", [{ p: 0, c: c }, { p: 50, c: mixHex(c, W, 0.8) }, { p: 100, c: c }]], ["sheen", "Sheen", [{ p: 0, c: mixHex(c, W, 0.55) }, { p: 45, c: c }, { p: 100, c: mixHex(c, K, 0.4) }]]];
    }
    // the colour's row: the fill's own key and rule; with none of its own, the colour the page is given and whose it is
    function bgColour() {
      var R = { key: function () { return "f.fill"; }, fa: function () { return null; },
        val: function () { var q = one1(), v = q ? fv(q, "fill") : ""; return v === "none" || v == null ? "" : v; },
        unset: function () {
          var w = bgWhere();
          if (w === "hero") return { hex: String(heroOf("deep") || "").toUpperCase(), words: "As the house has it" };
          var c = bgWas(); return { hex: C.ink(c, pal()) || "#FFFFFF", words: w === "slide" && E.doc.wear !== "none" ? "As the theme has it" : tokName(c) };
        },
        ink: function (v) { return C.ink(v, pal()); }, name: function (v) { return tokName(v); },
        theme: function () { var P0 = pal(); return TOKN.slice(0, 7).filter(function (t) { return P0[t[0]]; }).map(function (t) { return [P0[t[0]], t[1]]; }); } };
      // the first circle is what the page is given, never the brand, and gives it back (step PN2d); the Colours window's own default stays. A colour of its own that is the very same is said to be its own (`own`); in a gradient that circle is a colour like the others, the first stop's, and says so (`plain`)
      return bgRow(Object.assign(colourRow(R, "fill", "Colour", "ed-bg-c"), { given: function () { var u = R.unset(), f = (E.gIn || {}).f || {}, two = !!f.fill2 && f.fill2 !== "none"; return two ? { hex: u.hex, words: bgWhere() === "hero" ? "The house's" : tokName(bgWas()), plain: true } : { hex: u.hex, words: u.words, own: !!f.fill }; }, follow: function () { var f = (E.gIn || {}).f || {}; if (f.fill2 && f.fill2 !== "none") return false; if (f.fill) edit(function () { delete E.gIn.f.fill; E.changed = true; }); if (E.panel) E.panel.paint(); return true; } }));
    }
    function bgOwn() {
      var w = bgWhere(), g = w === "hero" ? null : bgHost().ground || {};
      if (w === "hero") { var q = heroGd(); return !!(q.f && Object.keys(q.f).length) || !!q.pic; }
      if (w === "slide") return !!(g.c || g.pic);
      return !!g.pic || (g.c || "white") !== bgWas();
    }
    // back to what the page is given, one step: the band the house's (its theme's while it follows one), a slide its theme's, a theme's
    // page the house's
    function bgBack() {
      E.bgWant = "";
      edit(function () {
        var w = bgWhere(), q = E.gIn; bgPicDrop(); if (q) delete q.f;
        if (w !== "hero" && w !== "slide") { var host = bgHost(); host.ground = { c: bgWas() }; }
        E.changed = true;
      });
      if (E.panel) E.panel.paint();
    }
    // THE CARD. `more`: the rows a place adds under it (a theme's main page: Band behind the title; a slide: Apply to all slides)
    function bgCard(more) {
      var isPic = function () { return !!bgPicNow(); }, fits = [["fill", "Fill", IC.fill, "Covers the page; what is beyond it is cut"], ["fit", "Fit", IC.fit, "Whole, inside the page"], ["stretch", "Stretch", IC.stretch, "To the page's shape"], ["tile", "Tile", IC.tile, "Repeated at its own size"]];
      var grad = bgIn(function () { return rows(["ga", "gpre", "gstops"], bgGd()); })().map(bgRow).map(function (r) { var w0 = r.when; r.when = bgIn(function () { return bgKind() !== "pic" && (!w0 || w0.apply(this, arguments)); }); return r; });      // not while a picture is asked for
      return { id: "bg", title: "Background", summary: bgIn(function () { return { solid: "Solid", lin: "Linear", rad: "Radial", pic: "Picture" }[bgKind()]; }), rows: [
        { ctl: "seg", key: "bg.kind", label: "Kind", tiles: true, cols: 4, id: "ed-bg-kind", opts: [["solid", "Solid", fillIc(""), "One colour"], ["lin", "Linear", fillIc("lin"), "A gradient along a line"], ["rad", "Radial", fillIc("rad"), "A gradient from the middle"], ["pic", "Picture", IC.pic, "A picture of your own"]] },
        bgColour()].concat(grad, [
        { ctl: "file", make: "pic", where: biWhere, key: "bg.pic", label: "Picture", id: "ed-bg-pic", accept: P.pictures.ACCEPT, empty: { words: "Drop a picture here, or choose one.", button: "Choose…" },
          when: bgIn(function () { return bgKind() === "pic"; }), show: function () { return bgPicFile(); }, take: function (file) { return bgPicTake(file); },
          remove: bgIn(function () { E.bgWant = ""; edit(function () { bgPicDrop(); E.changed = true; }); }) },
        { ctl: "seg", key: "bg.fit", label: "Fit", id: "ed-bg-fit", only: true, mark: true, when: isPic, opts: fits },
        { ctl: "slider", key: "bg.a", label: "Transparency", id: "ed-bg-a", min: 0, max: 90, step: 5, unit: "%", mark: true, when: isPic },
        { ctl: "button", key: "bg.back", id: "ed-bg-back", label: "As it was", icon: IC.undo, when: bgOwn, words: function () { return E.hero || bgWhere() !== "slide" ? "The house's" : "The theme's"; },
          hint: T(E.hero || bgWhere() !== "slide" ? "The house's background" : "The background of the theme this slide wears"), act: bgIn(bgBack) }], more || []) };
    }
    // the card's own keys, and the fill rows' it asks, answered with the ground in hand; every other key is the place's own (`base`)
    function bgCtx(base) {
      var oc = objCtx(), mine = function (k) { return k.indexOf("bg.") === 0; }, fill = function (k) { return k === "gpre" || /^f\.(fill|ga|gs)(@|$)/.test(k); };
      return {
        get: function (k) {
          if (mine(k)) return bgIn(function () { var p = bgPicNow() || {}; return k === "bg.kind" ? bgKind() : k === "bg.fit" ? p.fit || "fill" : k === "bg.a" ? p.a || 0 : null; })();
          return fill(k) ? bgIn(function () { return oc.get(k); })() : base.get(k);
        },
        changed: function (k) {
          if (mine(k)) { var p = bgPicNow() || {}; return k === "bg.fit" ? (p.fit || "fill") !== "fill" : k === "bg.a" ? !!p.a : false; }
          return fill(k) ? bgIn(function () { return oc.changed(k); })() : base.changed(k);
        },
        back: function (k) {
          if (mine(k)) { if (k === "bg.fit" || k === "bg.a") edit(function () { var p = bgPicNow(); if (p) { if (k === "bg.a") p.a = 0; else p.fit = "fill"; } E.changed = true; }); return; }
          if (fill(k)) bgIn(function () { oc.back(k); })(); else base.back(k);
        },
        set: function (k, v, o1) {
          o1 = o1 || {};
          if (k === "bg.kind") { bgIn(function () { bgKindSet(v); })(); return; }
          if (k === "bg.fit" || k === "bg.a") { edit(function () { var p = bgPicNow(); if (p) { if (k === "bg.a") p.a = Math.max(0, Math.min(95, Math.round(+v) || 0)); else p.fit = v; } E.changed = true; }, { burst: true, quiet: !!o1.live }); if (o1.live && E.panel) E.panel.paint(); return; }
          if (mine(k)) return;
          if (fill(k)) bgIn(function () { oc.set(k, v, o1); })(); else base.set(k, v, o1);
        } };
    }
