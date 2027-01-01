// The company's settings in the page (PORTAL.brand): the rules of engine/company.py written again for the browser, so that an
// editor can set the portal up for a company in Settings (names, brand colour, logo and emblem) and the page takes them at once;
// and the page's reader of a presentation slide, what a cover or a closing slide of a design theme's own file is drawn from.
//
// THE SAME RULES AS THE PYTHON: change the two together (tests/test_brand.py runs both, through tools/check-template.mjs). There
// is no slide template any more (plan step D2): the build's reader of a slide (engine/build/draw.py) was deleted, its drawings of
// the test files frozen first as goldens (tests/templates/golden/), and the page's reader is held to them.
//
//   colours(given)    -> the six colours, the ones not given worked out from the brand by contrast (company.colours)
//   css(colours)      -> the tokens every stylesheet starts with (company.css)
//   mark(svg)         -> an emblem's SVG as the page shows it (frontpage.mark)
//   one(bytes, which, name) -> a promise of a file's first slide as a cover or a closing slide of a theme's own, with all it needs
//                        to stand in another deck; refused with an Error that says why in words
//   special(bytes, slide, key, roles) -> a promise of one slide as a drawing, for the checks
//
// It runs in the page and in Node (the checks); it is not part of a downloaded file: settings belong to the app.
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis;
  G.PORTAL = G.PORTAL || {};

  // ---- the canvas's rules (`fixed`, `n`, a form drawn in its box and the others named below), read before this file in the page and in the checks
  var CV = G.PORTAL.canvas;
  if (!CV) throw new Error("templates/canvas.js must be read before templates/brand.js");
  var fixed = CV.fixed;
  function esc(t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  // the company's colours, a colour as written and an emblem stand in brand-names-words-colours.js (step 32); what is asked of it here goes through the bridge
  var HEX = /^#[0-9A-Fa-f]{6}$/, NEUTRAL = "#2F6FED";
  function rgb(h) { return G.PORTAL.cutBrandNamesWordsColours.rgbOf.apply(this, arguments); }
  function contrast(a, b) { return G.PORTAL.cutBrandNamesWordsColours.contrast.apply(this, arguments); }
  function darken(c, least) { return G.PORTAL.cutBrandNamesWordsColours.darken.apply(this, arguments); }
  function colours(given) { return G.PORTAL.cutBrandNamesWordsColours.colours(given, G.PORTAL && G.PORTAL.theme && G.PORTAL.theme.accent, NEUTRAL); }
  // `css`: the words on a fill of the brand, and the brand as the dark face shows it, are the canvas's one rule (PORTAL.canvas.onAcc, lit); `litShade`: the strong shade in the dark face, itself while the brand needs no lightening
  function css(c) { return G.PORTAL.cutBrandNamesWordsColours.coloursCss(c, CV.onAcc(c.brand, c.deep), CV.lit(c.brand), CV.litShade(c.brand, c.strong)); }
  function tRgba(text) { return G.PORTAL.cutBrandNamesWordsColours.rgbaOf.apply(this, arguments); }
  function mark(svg) { return G.PORTAL.cutBrandNamesWordsColours.emblem.apply(this, arguments); }

  // ---- the reader of a presentation slide stands in packages/ground-reading (step 49), in the made script of this tag, and is made here once. What it asks of the canvas is handed to it by name, as it was asked: what
  // was taken as this file loads as it is, the rest as a question. What a file means where it says no colour is written here, and the colours the format names by a word: a part of the ground holds no colour
  var READER = G.PORTAL.cutBrandNamesWordsColours.slideReader({
    fixed: fixed, n: CV.n, DASHES: CV.DASHES, preset: function (kind, w, h, av) { return CV.preset(kind, w, h, av); }, groupIn: function (box, frame) { return CV.groupIn(box, frame); }, standIn: function () { return CV.standIn; },
    forms: function () { return CV.FORMS; }, presets: function () { return CV.PRESETS; }, lines: function () { return CV.LINES; }, shaded: function () { return CV.SHADED; },
    BLACK: "#000000", WHITE: "#FFFFFF", GLOW: "#FFC000", PLAIN: "FFFFFF",
    NAMED: { black: "000000", white: "FFFFFF", red: "FF0000", green: "008000", blue: "0000FF", gray: "808080", grey: "808080", yellow: "FFFF00", orange: "FFA500", silver: "C0C0C0", navy: "000080", darkGreen: "006400", ltGray: "D3D3D3", dkGray: "A9A9A9" }
  });
  var unzip = READER.unzip, one = READER.one, special = READER.special, order = READER.order, animOf = READER.anim, transOf = READER.trans, said = READER.said, NOT_DECK = READER.NOT_DECK, PRES = READER.PRES;

  // A deck's package (the portal's own, templates/deckfile.js `pkg`) with a slide of its own (`one`) in the place of its cover or its
  // closing slide: on screen (`screen`), and in the presentation file (`slides`, and its parts beside the package's: the extra master
  // registered in the presentation with ids that meet none, the parts' types said). The package is not changed; the slide's own
  // size is kept as it is: where the two differ in size, the screen says so.
  // ---- a slide of another size than the deck's, scaled to fit, centred (round step R5; the owner's observation 40.2a: "Scale to fit,
  // centred"): every place and size of its slide, its layout and its master in proportion, by one fixed rule on the file's own words: each
  // place (an offset, a group's child offset) made k times as large and moved by the bands, each size (an extent, a group's child extent),
  // each text size, letter spacing, inset, margin, indent, absolute spacing, line width, shadow and table column or row made k times as
  // large. A group maps its children's frame onto its own, so the same rule on both keeps every child where it was within its group. The
  // slide's own background still fills the whole slide, the bands at its sides included. `F`: { k, x, y } (PORTAL.canvas.fitIn), x and y in inches
  function scaleXml(xml, F) {
    if (!F || (F.k === 1 && !F.x && !F.y)) return xml;
    var k = F.k, ox = F.x * 914400, oy = F.y * 914400, m = function (v) { return String(Math.round(+v * k)); };
    function attrs(tag, fn) { return tag.replace(/\s(\w+)="(-?\d+)"/g, function (a, name, v) { var r = fn(name, v); return r == null ? a : " " + name + '="' + r + '"'; }); }
    return String(xml)
      .replace(/<a:(off|chOff)\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "x" ? String(Math.round(+v * k + ox)) : n0 === "y" ? String(Math.round(+v * k + oy)) : null; }); })
      .replace(/<a:(ext|chExt)\b[^>]*\scx="[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "cx" || n0 === "cy" ? m(v) : null; }); })
      .replace(/<a:(rPr|defRPr|endParaRPr)\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "sz" ? String(Math.max(100, Math.round(+v * k))) : n0 === "spc" ? m(v) : null; }); })
      .replace(/<a:bodyPr\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return /^[ltrb]Ins$/.test(n0) ? m(v) : null; }); })
      .replace(/<a:(pPr|lvl\dpPr)\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "marL" || n0 === "indent" || n0 === "marR" ? m(v) : null; }); })
      .replace(/<a:spcPts\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "val" ? m(v) : null; }); })
      .replace(/<a:ln\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "w" ? m(v) : null; }); })
      .replace(/<a:(outerShdw|innerShdw|prstShdw|reflection|glow|softEdge)\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "dist" || n0 === "blurRad" || n0 === "rad" ? m(v) : null; }); })
      .replace(/<a:gridCol\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "w" ? m(v) : null; }); })
      .replace(/<a:tr\b[^>]*>/g, function (tag) { return attrs(tag, function (n0, v) { return n0 === "h" ? m(v) : null; }); });
  }
  function graft(data, x) {
    if (!data || !data.parts || !x || !x.parts || !x.slide || (x.which !== "cover" && x.which !== "closing")) return data;
    // a slide of another size than the deck's: its own parts scaled to fit, centred (round step R5)
    var D = data.size || (data.frame ? [data.frame.w, data.frame.h] : null), Fz = D && x.size && CV && CV.fitIn ? CV.fitIn(x.size[0], x.size[1], D[0], D[1]) : null;
    if (Fz && (Fz.k !== 1 || Fz.x || Fz.y)) {
      var x2 = {}, kx; for (kx in x) x2[kx] = x[kx];
      x2.parts = {}; for (kx in x.parts) x2.parts[kx] = typeof x.parts[kx] === "string" && /^ppt\/(slideLayouts|slideMasters)\/[^/]+\.xml$/.test(kx) ? scaleXml(x.parts[kx], Fz) : x.parts[kx];
      x2.slide = {}; for (kx in x.slide) x2.slide[kx] = x.slide[kx];
      x2.slide.xml = scaleXml(x.slide.xml, Fz);
      if (x.slide.dark && typeof x.slide.dark.xml === "string") x2.slide.dark = { xml: scaleXml(x.slide.dark.xml, Fz), pics: x.slide.dark.pics };      // a closing's copies for a dark ground, scaled alike
      x = x2;
    }
    var PRR = "ppt/_rels/presentation.xml.rels", CT = "[Content_Types].xml", d = {}, k;
    for (k in data) d[k] = data[k];
    d.parts = {}; for (k in data.parts) d.parts[k] = data.parts[k];
    d.slides = {}; for (k in data.slides || {}) d.slides[k] = data.slides[k];
    d.screen = {}; for (k in data.screen || {}) d.screen[k] = data.screen[k];
    var pres = d.parts[PRES], rl = d.parts[PRR], ct = d.parts[CT];
    if (typeof pres !== "string" || typeof rl !== "string" || typeof ct !== "string") return data;
    var top = 2147483648, m, re = /<p:sldMasterId\b[^>]*?\bid="(\d+)"/g;
    while ((m = re.exec(pres))) top = Math.max(top, +m[1]);
    Object.keys(d.parts).forEach(function (p) {
      if (p.indexOf("ppt/slideMasters/") !== 0 || typeof d.parts[p] !== "string") return;
      var r2 = /<p:sldLayoutId\b[^>]*?\bid="(\d+)"/g, m2; while ((m2 = r2.exec(d.parts[p]))) top = Math.max(top, +m2[1]);
    });
    Object.keys(x.parts).forEach(function (p) { d.parts[p] = x.parts[p]; });
    var ids = "", rs = "";
    x.masters.forEach(function (p, i) {
      d.parts[p] = String(x.parts[p]).replace(/(<p:sldLayoutId\b[^>]*?\bid=")\d+(")/g, function (m0, a, b) { return a + (++top) + b; });
      var rid = "rId" + (x.which === "cover" ? "Cv" : "Cl") + "Master" + (i + 1);
      ids += '<p:sldMasterId id="' + (++top) + '" r:id="' + rid + '"/>';
      rs += '<Relationship Id="' + rid + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/slideMaster" Target="' + p.replace(/^ppt\//, "") + '"/>';
    });
    d.parts[PRES] = pres.indexOf("</p:sldMasterIdLst>") >= 0 ? pres.replace("</p:sldMasterIdLst>", ids + "</p:sldMasterIdLst>") : pres.replace("<p:sldIdLst>", "<p:sldMasterIdLst>" + ids + "</p:sldMasterIdLst><p:sldIdLst>");
    d.parts[PRR] = rl.replace("@@SLIDE_RELS@@", rs + "@@SLIDE_RELS@@");
    var add = "";
    Object.keys(x.defaults || {}).sort().forEach(function (e) { if (!new RegExp('<Default Extension="' + e + '"', "i").test(ct)) add += '<Default Extension="' + esc(e) + '" ContentType="' + esc(x.defaults[e]) + '"/>'; });
    (x.types || []).forEach(function (t) { add += '<Override PartName="/' + esc(t[0]) + '" ContentType="' + esc(t[1]) + '"/>'; });
    d.parts[CT] = ct.replace("@@SLIDE_TYPES@@", add + "@@SLIDE_TYPES@@");
    d.slides[x.which] = x.slide;
    if (x.screen) d.screen[x.which] = x.screen; else delete d.screen[x.which];
    return d;
  }
  // whether a slide of its own has the size of the deck's slides (`data.frame`; a hundredth of an inch is no difference)
  function sameSize(data, x) { var f = data && (data.size ? { w: data.size[0], h: data.size[1] } : data.frame); return !f || !x || !x.size || (Math.abs(f.w - x.size[0]) < 0.011 && Math.abs(f.h - x.size[1]) < 0.011); }

  // ---- what an editor set in Settings (kept in this browser only: the owner's choice), applied before anything is drawn ------------
  // The build's settings file stays the default: what the editor leaves empty is the build's. The names and colours are kept under
  // "portal.company" (read here, at once, before the shell names its pages: its bar, its words and its routes use them); the logo,
  // the emblem, the cover and the closing slide are kept with the uploaded files (the shell puts them in place before the first page is drawn).
  // Both are rewritten into the page's own texts (the boot script, the stylesheets, the data blocks), so a file downloaded from
  // the page carries the company as it shows.
  var KEY = "portal.company", BUILT = null, NAMES = ["name", "short", "product", "productShort", "currency"];
  function own() {
    try { var o = JSON.parse(localStorage.getItem(KEY) || "null"); return o && typeof o === "object" && !Array.isArray(o) ? o : null; } catch (e) { return null; }
  }
  // a theme's Basics cleaned stand in brand-names-words-colours.js (step 32); what is asked of it here goes through the bridge
  function basics(v) { return G.PORTAL.cutBrandNamesWordsColours.basics.apply(this, arguments); }
  // What the default design theme gives the app (observation 464 b; the owner, 22 December 2026: "when in settings, if the user chooses a
  // theme ... the band color, title font, and reading font are what get applied across the application"): its Basics' Brand colour and
  // two fonts, and nothing else of it (the app's grounds, shapes, sizes and logo stay Madav's). Only once a theme was chosen in Settings:
  // `app: 1` on the values in force, written by the shell as a theme is chosen (`thDefault`), sent with the company's settings and never
  // set by itself, so an app that had a theme as its default before that build stays Madav's until one is chosen ("Stay Madav until
  // chosen again"). `v`: a theme's values (none given: the ones in force) -> { brand: "#RRGGBB" ("" the build's), heading, body: a
  // font's name ("" the house's) }, or null while no theme dresses the app. Basics as they are kept: `basics` while the slides set
  // their own, else what the slides wear (the shell's `thBasics` reads the same)
  function dress(v) {
    v = arguments.length ? v : own(); if (!v || typeof v !== "object" || Array.isArray(v) || v.app !== 1) return null;
    var b = basics(v.basics), cv = v.canvas && typeof v.canvas === "object" && !Array.isArray(v.canvas) ? v.canvas : {}, lf = (cv.look && cv.look.fonts) || {};
    var f = b || basics({ brand: "#000000", heading: lf.heading, body: lf.body });      // the Look's two typefaces, read by the one rule of a font's name
    return { brand: b ? b.brand : v.colours && HEX.test(v.colours.brand || "") ? String(v.colours.brand).toUpperCase() : "", heading: f.heading, body: f.body };
  }
  // Admin Control's switches as set in this browser (plan step OL0): the company's key `admin`, kept under a name of its own so a
  // design theme's values (which move from theme to theme under "portal.company") never carry them away; part of the backup
  var ADMIN_KEY = "portal.admin";
  function adminOwn() { try { var a = JSON.parse(localStorage.getItem(ADMIN_KEY) || "null"); return a && typeof a === "object" && !Array.isArray(a) ? a : null; } catch (e) { return null; } }
  // The app's own web address (step DM2: Settings > Web address), kept under a name of its own (`portal.site`), as Admin Control's
  // switches are: { address? }, only when an editor set it (present is set, also when empty: none); else the build's. One rule cleans
  // it (`siteClean`, `address`: the same rule as engine/company.py `address` and the store's `site`). Part of the backup, shared with
  // the company's settings. Until step TH-F (observation 473) the foot's words and links stood beside it (`foot`): they belong to a
  // design theme's section Downloaded file now, and whatever still holds them (this browser, a backup, the shared store) hands them
  // over once: `siteFoot` reads them, the shell puts them into the default theme (`siteCarry` in templates/shell/themes.js)
  var SITE_KEY = "portal.site", SITE_ADDR = /^https:\/\/[A-Za-z0-9.-]{1,253}(?::\d{1,5})?(?:\/[^\s#?<>"'`\\]{0,240})?$/;
  function address(v) { v = typeof v === "string" ? v.trim() : ""; return v.length <= 300 && SITE_ADDR.test(v) ? v : ""; }
  function siteClean(v) {
    var o = {}; if (!v || typeof v !== "object" || Array.isArray(v)) return o;
    if ("address" in v) o.address = address(v.address);
    return o;
  }
  function siteOwn() { try { var a = JSON.parse(localStorage.getItem(SITE_KEY) || "null"); a = siteClean(a); return Object.keys(a).length ? a : null; } catch (e) { return null; } }
  function siteFoot(v) {                                              // the foot's words kept there before step TH-F, cleaned (the ones the build says itself left out); null: none
    var FL = G.PORTAL.filelook, s = FL && FL.footSet && isObj(v) ? FL.footSet(v.foot) : {}, b = FL && FL.footKeep ? FL.footKeep(G.PORTAL.foot) : {};
    Object.keys(s).forEach(function (n) { if (JSON.stringify(s[n]) === JSON.stringify(b[n])) delete s[n]; });
    return Object.keys(s).length ? s : null;
  }
  function word(v) { return G.PORTAL.cutBrandNamesWordsColours.companyWord.apply(this, arguments); }
  // the company as it shows: the editor's words where given, else the build's; a short form not given follows a name that is
  // (the build's rule: the short form is the name when left out)
  function merged(o) {
    var b = BUILT, c = {};
    c.name = word(o.name) || b.name;
    c.short = word(o.short) || (word(o.name) ? c.name : b.short);
    c.product = word(o.product) || b.product;
    c.productShort = word(o.productShort) || (word(o.product) ? c.product : b.productShort);
    c.title = word(o.product) ? c.product : b.title;
    var cu = word(o.currency).toUpperCase(); c.currency = /^[A-Z]{3}$/.test(cu) ? cu : b.currency || "EUR";      // a three-letter code, else the build's
    c.terms = terms(o.terms, b.terms);
    var op = Array.isArray(o.ops) ? ops(o.ops) : b.ops ? JSON.parse(JSON.stringify(b.ops)) : null; if (op) c.ops = op;      // the blocks of Ops KPIs: the editor's list, else the build's
    // Settings > Admin Control (plan step OL0): the surfaces each capability is switched off on, what was set in this browser
    // (`adminOwn`; an empty one is everything on again), else the build's; cleaned by the core engine's one rule (templates/core.js)
    if (G.PORTAL.core) { var am = adminOwn(), ad = G.PORTAL.core.clean(am || b.admin); if (am || b.admin) c.admin = ad; }
    var so = siteOwn(), ad0 = so && "address" in so ? so.address : b.address || ""; if (ad0) c.address = ad0;      // the app's own web address (step DM2)
    if (b.pages) c.pages = b.pages.slice();                          // which pages exist stays the build's: a file downloaded from the page carries it
    if (b.keep) c.keep = JSON.parse(JSON.stringify(b.keep));          // what is kept of one's own sources stays the build's (step DM3; PORTAL.workspace.keeps cleans it)
    c.colours = o.colours && HEX.test(o.colours.brand || "") ? colours(o.colours) : JSON.parse(JSON.stringify(b.colours));
    return c;
  }
  // the company's words of trade and the blocks of Ops KPIs stand in brand-names-words-colours.js (step 32); what is asked of it here goes through the bridge
  var OPS = G.PORTAL.cutBrandNamesWordsColours.OPS;
  function plural(one, lang) { return G.PORTAL.cutBrandNamesWordsColours.plural.apply(this, arguments); }
  function terms(given, built) { return G.PORTAL.cutBrandNamesWordsColours.terms.apply(this, arguments); }
  function ops(given) { return G.PORTAL.cutBrandNamesWordsColours.opsBlocks.apply(this, arguments); }
  function jsonEnd(t, i) {                                           // where the JSON object that starts at i ends
    var depth = 0, str = false;
    for (; i < t.length; i++) {
      var ch = t.charAt(i);
      if (str) { if (ch === "\\") i++; else if (ch === '"') str = false; continue; }
      if (ch === '"') str = true; else if (ch === "{") depth++; else if (ch === "}" && --depth === 0) return i + 1;
    }
    return -1;
  }
  var TOKENS = /:root,:host\{--brand:[^}]*\}/;
  function texts(c) {                                                // the page's own texts, so that what is drawn and what is downloaded agree
    var boot = document.getElementById("boot");
    if (boot) {
      var t = boot.textContent, at = t.indexOf("company: "), end = at < 0 ? -1 : jsonEnd(t, at + 9);
      if (end > 0) boot.textContent = t = t.slice(0, at + 9) + JSON.stringify(c).replace(/</g, "\\u003c") + t.slice(end);
    }
    ["shell-style", "css-portal"].forEach(function (id) { var e = document.getElementById(id); if (e && TOKENS.test(e.textContent)) e.textContent = e.textContent.replace(TOKENS, css(c.colours)); });
    var meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.setAttribute("content", c.colours.deep);
  }
  function setNames(c) { Object.keys(c).forEach(function (k) { G.PORTAL.company[k] = c[k]; }); if (!c.admin) delete G.PORTAL.company.admin; }
  // a picture an editor gives is shown, not run. Since plan step PF0 the emblem is not searched for what could act: it is read and
  // written again from what a drawing may hold (the emblem's rule below, the same text as the store's: tests/test_doors.py holds the
  // two equal and tools/check-store.mjs runs both on one corpus). Whatever gives an emblem to the page (what this browser keeps, what
  // the shared store sends, a backup restored, a copy continued from a drive) goes through `clean` before it is a block's `mark`:
  // the one place that writes it is `coUse` in templates/shell/themes.js.
  // ---- the emblem's rule: begin (one text, the same in templates/brand.js and functions/api/store.js; plan step PF0) ----
  // A drawing someone gives is read, never searched for bad words: it is read tag by tag and written again from the drawing
  // elements and attributes listed here, and from nothing else. So no script, no handler, no style sheet, no link, no picture
  // from elsewhere, no foreign content and nothing after the drawing's end can come through, whatever way it is spelt; an
  // address inside it may only name a part of the drawing itself (#id), and every id gets a mark of its own so that it can
  // never stand for a part of the app. Read once from left to right (a long text costs its length); what cannot be read to
  // its end is left out from there. The answer read again gives itself.
  var EM_MAX = 2200000, EM_DEEP = 40, EM_COUNT = 20000, EM_VAL = 200000, EM_EL = {}, EM_AT = {}, EM_CSS = {}, EM_TX = { text: 1, tspan: 1, title: 1, desc: 1 };
  ("svg g defs title desc path rect circle ellipse line polyline polygon text tspan linearGradient radialGradient stop clipPath mask use " +
    "filter feGaussianBlur feOffset feMerge feMergeNode feColorMatrix feFlood feComposite feBlend feDropShadow").split(" ").forEach(function (n) { EM_EL[n.toLowerCase()] = n; });
  ("fill fill-opacity fill-rule stroke stroke-width stroke-opacity stroke-linecap stroke-linejoin stroke-miterlimit stroke-dasharray stroke-dashoffset opacity " +
    "stop-color stop-opacity font-family font-size font-weight font-style text-anchor dominant-baseline letter-spacing word-spacing display visibility clip-path clip-rule " +
    "mask filter color paint-order vector-effect flood-color flood-opacity").split(" ").forEach(function (n) { EM_CSS[n] = 1; EM_AT[n] = n; });
  ("id class style x y x1 y1 x2 y2 cx cy r rx ry d points width height viewBox preserveAspectRatio transform offset gradientUnits gradientTransform spreadMethod fx fy fr " +
    "textLength lengthAdjust dx dy rotate href xlink:href xmlns xmlns:xlink version clipPathUnits maskUnits maskContentUnits filterUnits primitiveUnits stdDeviation in in2 result " +
    "values type mode operator k1 k2 k3 k4 color-interpolation-filters aria-hidden role focusable").split(" ").forEach(function (n) { EM_AT[n.toLowerCase()] = n; });
  function emId(id) { return id.indexOf("emb-") === 0 ? id : "emb-" + id; }
  // a value that may name colours, lengths and the drawing's own parts: only the functions listed, an address only of the drawing's own
  function emFn(v) {
    v = v.replace(/url\(\s*#([\w.-]+)\s*\)/g, function (m, id) { return "url(#" + emId(id) + ")"; });
    return v.replace(/url\(#[\w.-]+\)/g, "").replace(/(^|[^\w-])(rgb|rgba|hsl|hsla|var|translate|rotate|scale|matrix|skewX|skewY)\(/g, "$1").indexOf("(") >= 0 ? null : v;
  }
  function emVal(name, v) {
    v = v.replace(/[\t\n\r ]+/g, " ").trim();
    if (v.length > EM_VAL || /[&<>"\\\u0000-\u001f\u007f]/.test(v)) return null;
    if (name === "href" || name === "xlink:href") return /^#[\w.-]+$/.test(v) ? "#" + emId(v.slice(1)) : null;
    if (name === "id") return /^[\w.-]+$/.test(v) ? emId(v) : null;
    if (name === "class") return /^[\w -]+$/.test(v) ? v : null;
    if (name === "xmlns") return v === "http://www.w3.org/2000/svg" ? v : null;
    if (name === "xmlns:xlink") return v === "http://www.w3.org/1999/xlink" ? v : null;
    if (name === "style") {
      var keep = [];
      v.split(";").forEach(function (d) {
        var c = d.indexOf(":"), p = c < 0 ? "" : d.slice(0, c).trim().toLowerCase(), x = c < 0 ? null : emFn(d.slice(c + 1).trim());
        if (EM_CSS[p] === 1 && x) keep.push(p + ":" + x);
      });
      return keep.length ? keep.join(";") : null;
    }
    return emFn(v);
  }
  // one tag from its "<": { end, close, self, name, attrs } or null when it does not end
  function emTag(s, i) {
    var n = s.length, j = i + 1, close = s.charAt(j) === "/", a, c, q, e, nm, val, attrs = [];
    if (close) j++;
    a = j; while (j < n && /[A-Za-z0-9:._-]/.test(s.charAt(j))) j++;
    if (j === a || !/[A-Za-z]/.test(s.charAt(a))) return null;
    var name = s.slice(a, j);
    for (;;) {
      while (j < n && /\s/.test(s.charAt(j))) j++;
      if (j >= n) return null;
      c = s.charAt(j);
      if (c === ">") return { end: j + 1, close: close, self: false, name: name, attrs: attrs };
      if (c === "/") { if (s.charAt(j + 1) === ">") return { end: j + 2, close: close, self: true, name: name, attrs: attrs }; j++; continue; }
      a = j; while (j < n && !/[\s=>\/]/.test(s.charAt(j))) j++;
      if (j === a) { j++; continue; }
      nm = s.slice(a, j); val = "";
      while (j < n && /\s/.test(s.charAt(j))) j++;
      if (s.charAt(j) === "=") {
        j++; while (j < n && /\s/.test(s.charAt(j))) j++;
        q = s.charAt(j);
        if (q === '"' || q === "'") { e = s.indexOf(q, j + 1); if (e < 0) return null; val = s.slice(j + 1, e); j = e + 1; }
        else { a = j; while (j < n && !/[\s>]/.test(s.charAt(j))) j++; val = s.slice(a, j); }
      }
      if (attrs.length < 200) attrs.push([nm, val]);
    }
  }
  // past an element that has no place here, with all it holds: where it ends, or -1 when it does not
  function emSkip(s, i, lname) {
    var re = new RegExp("<(/?)" + lname.replace(/[^a-z0-9]/g, "\\$&") + "(?=[\\s>/])", "gi"), deep = 1, m, t;
    re.lastIndex = i;
    while ((m = re.exec(s))) {
      t = emTag(s, m.index); if (!t) return -1;
      re.lastIndex = t.end;
      if (t.close) { if (--deep === 0) return t.end; } else if (!t.self) deep++;
    }
    return -1;
  }
  // `rule` (optional): other lists to read by, { el, at, max } (a cover's kept drawing: templates/brand.js, `drawing`)
  function emClean(svg, rule) {
    var EL = rule && rule.el || EM_EL, AT = rule && rule.at || EM_AT;
    svg = String(svg == null ? "" : svg); if (svg.length > (rule && rule.max || EM_MAX)) return "";
    var out = [], stack = [], i = 0, n = svg.length, count = 0, lt, e, t, ln, at, seen, k, an, v, top;
    while (i < n) {
      lt = svg.indexOf("<", i); top = stack.length ? stack[stack.length - 1] : "";
      if (top && EM_TX[top]) { t = svg.slice(i, lt < 0 ? n : lt).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ""); if (t) out.push(t); }
      if (lt < 0) break; i = lt;
      if (svg.substr(i, 4) === "<!--") { e = svg.indexOf("-->", i + 4); if (e < 0) break; i = e + 3; continue; }
      if (svg.substr(i, 9) === "<![CDATA[") { e = svg.indexOf("]]>", i + 9); if (e < 0) break; i = e + 3; continue; }
      if (svg.charAt(i + 1) === "!" || svg.charAt(i + 1) === "?") { e = svg.indexOf(">", i); if (e < 0) break; i = e + 1; continue; }
      t = emTag(svg, i); if (!t) break;
      i = t.end; ln = t.name.toLowerCase();
      if (t.close) {
        k = stack.lastIndexOf(ln);
        if (k >= 0) { while (stack.length > k) out.push("</" + EL[stack.pop()] + ">"); if (!stack.length) break; }
        continue;
      }
      if (!stack.length && ln !== "svg") continue;                    // nothing stands before the drawing
      if (!EL[ln] || stack.length >= EM_DEEP || count >= EM_COUNT) { if (!t.self) { i = emSkip(svg, i, ln); if (i < 0) break; } continue; }
      count++; at = ""; seen = {};
      for (k = 0; k < t.attrs.length; k++) {
        an = AT[t.attrs[k][0].toLowerCase()]; if (!an || seen[an]) continue;
        v = emVal(an.toLowerCase(), t.attrs[k][1]); if (v == null || v === "") continue;
        seen[an] = 1; at += " " + an + '="' + v + '"';
      }
      out.push("<" + EL[ln] + at + (t.self ? "/>" : ">"));
      if (!t.self) stack.push(ln); else if (!stack.length) break;
    }
    while (stack.length) out.push("</" + EL[stack.pop()] + ">");
    return out.join("");
  }
  // ---- the emblem's rule: end ----
  function clean(svg) { return emClean(svg); }
  // ---- a cover's or a closing slide's kept drawing (the deep review's S5, second half; step SEC): what `one` drew from a file is kept
  // with the theme, in a backup and in a drive's copy, so it is read again by the emblem's own rule before it is ever put into a page,
  // with the few elements and attributes a file's drawing is made of beside the emblem's (a picture by its part's name only: its
  // address is set by the page from the file's own bytes; a pattern; words along a path). `drawing(inner)` -> the inner drawing again
  var DR_EL = {}, DR_AT = {}, DR_MEMO = [], k0;
  for (k0 in EM_EL) DR_EL[k0] = EM_EL[k0];
  for (k0 in EM_AT) DR_AT[k0] = EM_AT[k0];
  "image pattern textPath".split(" ").forEach(function (n) { DR_EL[n.toLowerCase()] = n; });
  "data-part data-fr patternUnits patternContentUnits patternTransform xml:space".split(" ").forEach(function (n) { DR_AT[n.toLowerCase()] = n; });
  var DR_RULE = { el: DR_EL, at: DR_AT, max: 8000000 };
  function drawing(inner) {
    inner = String(inner == null ? "" : inner);
    for (var i = 0; i < DR_MEMO.length; i++) if (DR_MEMO[i][0] === inner) return DR_MEMO[i][1];
    var out = emClean("<svg>" + inner + "</svg>", DR_RULE);
    out = out.indexOf("<svg>") === 0 ? out.slice(5, out.length - 6) : "";
    DR_MEMO.unshift([inner, out]); if (DR_MEMO.length > 48) DR_MEMO.pop();
    return out;
  }
  // ---- the app's colour and the slides' colours (round step R1; the owner, 11 December 2026: "band colour in Theme is only for
  // slides. Lets add Band Color in Setting which is applicable across application"). Two sets of the six colours:
  //   PORTAL.company.colours   the app's: the build's (the house theme's accent unless the settings give one), or the colour the
  //                            reader chose in Settings > App colour (kept with the reader's settings, "portal-prefs", `accent`),
  //                            or, with none chosen there, the Brand colour of the default design theme once it dresses the app
  //                            (`dress`, observation 464), its shades by the contrast rules above. The tokens at the head of
  //                            every stylesheet are these.
  //   PORTAL.company.slides    what slides wear with no theme said: the default design theme's colours; left out while they are
  //                            the app's own (PORTAL.canvas.worn() reads the two). Never a stylesheet's tokens: a page shown as a
  //                            slide and a canvas's drawing are given them where they are drawn (present.js, canvas.js).
  // Both are written into the boot script, so a file made from the page carries them.
  var PREFS = "portal-prefs", ACC = null;
  function accent() {
    if (ACC !== null) return ACC;                                    // the colour set in this visit (observation 438: also when the small store is full)
    try { var p = JSON.parse(localStorage.getItem(PREFS) || "null"), a = p && p.accent; return typeof a === "string" && HEX.test(a) ? a.toUpperCase() : ""; } catch (e) { return ""; }
  }
  function worn() { var a = accent(); if (a) return a; var d = dress(); return d ? d.brand : ""; }      // the app's colour in force: the reader's own first, then the theme's ("" the build's)
  function appOf(a) { return a && HEX.test(a) ? colours({ brand: a }) : JSON.parse(JSON.stringify(BUILT.colours)); }
  function split(c, a) {                                             // `c`: the company as merged (its colours the default theme's) -> the same with the app's colours and the slides' apart
    var th = c.colours, ap = appOf(a);
    c.colours = ap;
    if (JSON.stringify(th) !== JSON.stringify(ap)) c.slides = th; else delete c.slides;
    return c;
  }
  function setAll(c) { setNames(c); if (!c.slides) delete G.PORTAL.company.slides; if (!c.address) delete G.PORTAL.company.address; texts(c); }
  var here = typeof document !== "undefined" && G.PORTAL.company && !document.documentElement.hasAttribute("data-file");
  if (here) {
    BUILT = JSON.parse(JSON.stringify(G.PORTAL.company));
    var mine = own(), acc0 = worn();
    if (mine || acc0 || adminOwn() || siteOwn()) setAll(split(merged(mine || {}), acc0));
  }
  // what a document from someone else may hold of the company's and a theme's (step SEC2, the deep review's S5 first half): read by the
  // same rules as one's own before Restore or Continue from my drive keep it (PORTAL.workspace.clean asks every component's `keptRules`):
  // Admin Control's switches by the core engine's rule, the web address by `siteClean` (the foot's words of a document made before step TH-F handed on, to be carried as the page opens), and in a design theme's files (the default's
  // `company`, `theme:<id>`, a presentation's own cover's and closing's `deckend:…`) every emblem by the emblem's rule and every drawing
  // a cover or a closing keeps (`screen.items[].svg`) by the drawing rule, wherever it stands in the record
  function filesRule(rec) {
    (function walk(v, d) {
      if (!v || typeof v !== "object" || d > 8) return;
      if (Array.isArray(v)) { if (v.length && typeof v[0] === "object") v.forEach(function (x) { walk(x, d + 1); }); return; }
      if (v.emblem && typeof v.emblem === "object" && typeof v.emblem.svg === "string") v.emblem.svg = clean(v.emblem.svg);
      if (v.screen && typeof v.screen === "object" && Array.isArray(v.screen.items)) v.screen.items.forEach(function (it) { if (it && typeof it === "object" && "svg" in it) it.svg = typeof it.svg === "string" ? drawing(it.svg) : ""; });
      Object.keys(v).forEach(function (k) { if (k !== "emblem" && k !== "screen") walk(v[k], d + 1); });
    })(rec, 0);
    return rec;
  }
  function isObj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  var keptRules = { "@files": filesRule };
  keptRules[ADMIN_KEY] = function (v) { return isObj(v) && G.PORTAL.core ? G.PORTAL.core.clean(v) : undefined; };
  keptRules[SITE_KEY] = function (v) { var c = siteClean(v), f = siteFoot(v); if (f) c.foot = f; return Object.keys(c).length ? c : undefined; };
  G.PORTAL.brand = {
    keptRules: keptRules,
    colours: colours, css: css, mark: mark, clean: clean, drawing: drawing, unzip: unzip, contrast: function (a, b) { return contrast(rgb(a), rgb(b)); },
    // a design theme's own files: `one(bytes, "cover" | "closing", name)` the first slide of a file with all it needs, `graft(data, one)`
    // the portal's own package (templates/deckfile.js, `pkg`) with it in place, `sameSize(data, one)` whether its slide is the deck's size
    one: function (bytes, which, name) { return unzip(bytes).then(function (z) { if (!z.has(PRES)) throw said(NOT_DECK); try { return one(z, which, name); } catch (e) { throw e && e.words ? e : said("This slide could not be read: " + (e && e.message || "it is not as a presentation file is written") + "."); } }); },
    graft: graft, sameSize: sameSize, scaleXml: scaleXml,
    // a slide's own animations and transition (`one` keeps them on its drawing as `anim` and `trans`), read from its XML
    anim: animOf, trans: transOf,
    // a slide of its own made editable (plan step S8, `fromFile`): one()'s data -> { objs, pmap, more }, the rule of templates/canvas.js
    objects: function (data, which, size) { return CV.fromFile(data, which, size); },
    // one slide of a presentation file drawn by the reader (a slide's part, or "first": the first in the presentation's own order)
    // the reader itself and what it stands on, for the one reading of a whole presentation (step OP1: templates/deckread.js, which comes after the shell)
    core: READER.core,
    special: function (bytes, slide, key, asRoles) { return unzip(bytes).then(function (z) { return special(z, /\.xml$/.test(slide) ? slide : order(z)[0], key, asRoles); }); },
    fixed: fixed, KEY: KEY, NAMES: NAMES, own: own, basics: basics, merged: function (o) { return merged(o || {}); }, terms: function (g, built) { return terms(g, built || BUILT && BUILT.terms); }, plural: plural, ops: ops, OPS: OPS,
    built: function () { return BUILT ? JSON.parse(JSON.stringify(BUILT)) : null; },
    // Admin Control's switches (plan step OL0): `admin.own()` what this browser set (null: the build's), `admin.set(sw)` keeps them
    // (cleaned by the core engine's rule) and writes PORTAL.company and the page's own texts again, at once
    admin: { KEY: ADMIN_KEY, own: adminOwn, set: function (sw) {
      if (!BUILT || !G.PORTAL.core) return null; var v = G.PORTAL.core.clean(sw);
      try { if (Object.keys(v).length || BUILT.admin) localStorage.setItem(ADMIN_KEY, JSON.stringify(v)); else localStorage.removeItem(ADMIN_KEY); } catch (e) { return null; }
      setAll(split(merged(own() || {}), worn())); return G.PORTAL.core.clean(G.PORTAL.company.admin);
    } },
    // the app's own web address (step DM2): `site.own()` what this browser set (null: the build's), `site.clean(v)` the one rule,
    // `site.address(v)` the address's rule, `site.built()` the build's { address }, `site.now()` as it shows, `site.set(v)` keeps it
    // (cleaned; {} or null: the build's again) and writes PORTAL.company and the page's texts; `site.foot(v)` the foot's words such a
    // value still holds from before step TH-F, to be carried into the default theme
    site: { KEY: SITE_KEY, own: siteOwn, clean: siteClean, address: address, foot: siteFoot,
      built: function () { return { address: BUILT && BUILT.address || "" }; },
      now: function () { return { address: G.PORTAL.company.address || "" }; },
      set: function (v) {
        if (!BUILT) return null; var c = siteClean(v);
        try {
          var k = Object.assign({}, c), f = siteFoot(JSON.parse(localStorage.getItem(SITE_KEY) || "null")); if (f) k.foot = f;      // words that still wait to be carried stay
          if (Object.keys(k).length) localStorage.setItem(SITE_KEY, JSON.stringify(k)); else localStorage.removeItem(SITE_KEY);
        } catch (e) { return null; }
        setAll(split(merged(own() || {}), worn())); return c;
      } },
    // the app's colour: `accent()` the one the reader chose ("" while none is chosen), `dress()` what the default theme gives the app
    // once it dresses it (above; null: nothing), `app(hex)` the page's own texts and PORTAL.company written again for a colour of the
    // reader's ("" gives the theme's back where it dresses the app, else the build's; the caller keeps the choice with the reader's
    // settings), `tokens(text, colours)` a stylesheet's text with the app's tokens written again (a view's own copy)
    accent: accent, dress: dress,
    app: function (hex) { if (!BUILT) return null; ACC = hex && HEX.test(hex) ? hex.toUpperCase() : ""; var c = split(merged(own() || {}), worn()); setAll(c); return JSON.parse(JSON.stringify(c.colours)); },
    tokens: function (text, c) { return TOKENS.test(text) ? text.replace(TOKENS, css(c)) : text; },
    // a colour as written -> [r, g, b, alpha]
    rgba: tRgba,
    on: !!here
  };
})();
