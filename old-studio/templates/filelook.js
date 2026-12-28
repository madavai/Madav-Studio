// A downloaded dashboard file as the dashboard (plan step U11; the owner's observation 98: "The downloaded HTML does not respect the
// format of the application"; "any dashboard downloaded as HTML gets a hero section on the top"; rules first, observation 108). Pure rules
// of values: no page, no screen and no store named. The front page's band (templates/views/home.js) and every file the Download menu
// writes (templates/shell/views.js) ask the same rule for the band; the viewer of a file (templates/viewer.js, which carries this part)
// asks it for the forms it offers and what a step lights.
//
//   band(rec, given, o)     the front page's band as values. rec: its record (PORTAL.shell.hero: off, text, logo, art, icon, colour, g,
//                           h, lay); given: what stands where the record says nothing ({ logo, art, mark, product }); o: { name, kind }
//                           with kind "home" (the front page itself), "html" (the interactive file), "pdf"
//                           (the PDF report's first sheet) or "deck" (a presentation file). -> null where no band stands (the band off
//                           in Settings, or a presentation file) | { text, own, h, logo: { src, name } | null, art: { pic } |
//                           { icon } | { mark: true } | null, bg, ink, lite, free: null | { w0, h, logo, text, art } } (`free`: the
//                           places as shares of the band, `text.s` the name's size as a share of its width). In a file the text is
//                           the dashboard's name, so the name is not said twice.
//   ground(rec, under)      the band's own ground (one colour, its gradient, or its picture over its colour: `under` the colour it
//                           stands on where it has none) as a CSS value; "" the house's
//   cols(rec, under)        the colours its words are read against (`ink`)
//   given(D, o)             what stands where the record says nothing, read from a front page's block (step DT2: one rule for the front
//                           page, the shell and every file): its logo (the default theme's, else the build's own), the house's picture
//                           and mark, o.product and o.face (the house's title face), and what the band wears of the theme it follows
//                           (`D.wear`, written by the shell while the default theme's band follows Basics): `deep` its ground where
//                           the band has none of its own, `brand`, and `face` the theme's Title font, `read` its Reading font
//                           (answered as `heading` and `body`; `face` stays the family a band's words were written in)
//   fonts(rec, given)       the band's two fonts (observation 464): { heading, body }, its own (`rec.fonts`, the section Hero's rows)
//                           before Basics' (`given`); "" the house's. `faced(rec, given)`: a band `v: 2`'s things for the canvas's
//                           renderer, a word with no font of its own handed the one it wears (its name the Title font, else Reading)
//   ink(colours)            white or dark words: whichever reads better on every colour of the ground
//   spot(key, w0, h)        where the logo, the text and the picture stand when nothing says so yet
//   FORMS, forms(dim)       the forms a file's viewer draws a tile in, in the app's order and words; for a tile grouped by month only
//                           those that follow the months
//   steps(chips, ways)      a dashboard's strip carried as values: its chips as PORTAL.dsteps.chips gives them, and for each step what
//                           each tile of the file does while it is chosen, as PORTAL.dsteps.show says it (the canvas's one `step` rule,
//                           asked by the app when the file is written: never a second rule) -> { chips, ways } | null
//                           since step DF1 (observation 349) all four ways are kept ("lit", "dim", "faint", "hide"), and the strip
//                           also goes as the thing the canvas's one drawer and player take (`thing`) with each tile's place in it (`of`)
//   bar(has)                the icons of a dashboard file's bar in their order (step DF1, observation 350): [{ id, name, tip, icon }],
//                           `icon` the app's own path data (ICON; null for the eye list, drawn from PORTAL.cards.ICON); has.<id> false leaves one out
//   lit(s, at, i)           what tile i does while step `at` is chosen: "lit", "dim", "faint" or "hide", else "on" (none chosen: every tile "on")
//   foot(given, o)          the foot of a downloaded page (step TH-F; the owner, observation 473: "In the dates, just show dates... Just show
//                           Copyright 2026 Madav PLLC"): the settings' values (PORTAL.foot) with the theme's own over them, with o { set,
//                           year, date, kind }. -> { about, web, webIcon, links: [{ name, url, shape, icon }], date, rights ("Copyright
//                           <year> <holder>") } | null in a presentation file. What is empty is left out
//   footOf(given, set)      whose words stand: what the theme's section Downloaded file set (`set`; a word set empty is empty), else the
//                           settings' -> { about, web, rights, links: [{ name, url, shape }] }
//   footKeep(given)         those words cleaned, whole, by the rule of `foot` in engine/company.py (tests/test_filefoot.py holds the two
//                           alike): no markup, an address only https (a link also mailto), a link's shape one of FOOT_SHAPES (plain paths)
//   footSet(v)              only those of them that were set (a key present is set, also when empty)
//   fileKeep(v)             a design theme's section Downloaded file as kept (step DT4), only while it sets its own: { band, name, foot }, each
//                           1 or 0 (1 where nothing is said): whether the file shows the theme's band, whether the dashboard's name stands
//                           in it (0: above the data, said by the file's viewer), whether the foot stands under the data; and of the
//                           foot's words those this theme sets (`footSet`: about, web, rights, links, step TH-F); null: it follows.
//                           The strict copy is `file` in functions/api/store.js
//
// The band's things are the canvas's own (observation 458, the owner, 21 December 2026: "It should use the same engine that is used by
// slides, and dashboards"; chosen "Band on the slide engine"). The record says `v: 2` and holds `objs`, the canvas's things in inches at
// PX pixels to the inch (text, pic, icon, a shape that is a line, a logo box), `w0` the width in pixels the band was designed at, and
// `roles`, which names by id the thing that is the logo, the name and the picture's place (a phone's compact row and a file's name find
// them there). The things are made, typed, moved, sized and dressed by the slide's editing screen (templates/editor/), never here.
//   carry(rec, given, at)       a band kept before, in the form `v: 2`, nothing lost: its logo, its name, its picture or icon, its
//                               own texts, pictures, icons and lines, each at its place and size, with its colour, weight and
//                               alignment; the ground, the height, the switch and the mark `own` (step DT2) as they were. `given` as for `band`, with `face`
//                               the family of the house's title face (the band's words were written in it). A record that says
//                               `v: 2` comes back as it is. A logo or a mark the house gives is a logo box that names it by its
//                               place among the band's given files (`lg` 0: the company's logo; 1: the house's picture or mark),
//                               never copied
//   things(rec, given, o)       a band `v: 2` as a file draws it (`band(...).objs`): each thing as plain values, places and sizes as
//                               shares of the band, a text's size as a share of its width; o.hex(colour) says a colour of the theme
//                               as #rrggbb (the app hands it; none: only a colour written as #rrggbb is said)
//   inRow(objs, F)              the things of a band `v: 2` in a row across it, each kept at its size (smaller where the row is
//                               too long); F { w, h } the band in inches
//   kit.read(rec, given, at)    a band kept before (its logo, mark or picture or icon, and its text, laid out by `lay` or `at`, the
//                               places measured on the screen, else where `spot` puts them; or its own objects, `objs` with shares
//                               of the band) read as the objects the carry-over starts from: { w0, h, objs }
//   kit.clean(list, iconRec)    a list of those objects cleaned;  kit.box(o, F), kit.share(b, F): a place in pixels, and as shares
//   band(...).objs              the objects as a file draws them: the given pictures resolved, the name's words said
(function () {
  var P = (typeof window !== "undefined" ? (window.PORTAL = window.PORTAL || {}) : this.PORTAL || (this.PORTAL = {}));
  var DARK = "#101418", WHITE = "#ffffff", H0 = 124;
  function hx(v) { v = String(v || "").trim(); if (/^#[0-9a-f]{3}$/i.test(v)) v = "#" + v.slice(1).split("").map(function (c) { return c + c; }).join(""); return /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : ""; }
  function lum(hex) { var n = parseInt(hex.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255].map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }).reduce(function (a, v, k) { return a + v * [0.2126, 0.7152, 0.0722][k]; }, 0); }
  function ink(cs) {
    cs = (cs || []).map(hx).filter(Boolean); if (!cs.length) return WHITE;
    var w = Math.min.apply(null, cs.map(function (c) { return 1.05 / (lum(c) + 0.05); })), d = Math.min.apply(null, cs.map(function (c) { return (lum(c) + 0.05) / (lum(DARK) + 0.05); }));
    return w >= d ? WHITE : DARK;
  }
  function rgba(s) { var m = hx(s.c).slice(1).match(/../g).map(function (x) { return parseInt(x, 16); }); return "rgba(" + m.join(",") + "," + (1 - (+s.a || 0) / 100) + ")"; }
  function stops(rec) { return rec && rec.g && Array.isArray(rec.g.s) && rec.g.s.length > 1 && rec.g.s.every(function (s) { return s && hx(s.c); }) ? rec.g.s : null; }
  // the band's own picture on its ground (observation 471: `pic` { src, fit, a }, a picture kept inside the record): it stands in the
  // gradient's place, over the band's colour (`under`: the colour the band stands on where it has none of its own); its transparency
  // is a veil of that colour over it, which a stylesheet's one `background` can say
  var GPIC = /^data:image\/(png|jpeg|webp|gif|svg\+xml);base64,[A-Za-z0-9+\/=]+$/;
  function picOf(rec) { var p = rec && rec.pic; return p && typeof p === "object" && typeof p.src === "string" && GPIC.test(p.src) ? p : null; }
  function cols(rec, under) { var s = stops(rec); return picOf(rec) ? [hx(rec.colour) || hx(under) || DARK] : s ? s.map(function (x) { return x.c; }) : [rec && rec.colour]; }
  function ground(rec, under) {
    var p = picOf(rec);
    if (p) {
      var c = cols(rec, under)[0], a = Math.max(0, Math.min(95, +p.a || 0));
      return (a ? "linear-gradient(" + rgba({ c: c, a: 100 - a }) + "," + rgba({ c: c, a: 100 - a }) + ")," : "") + "url(" + p.src + ") " +
        (p.fit === "fit" ? "center / contain no-repeat" : p.fit === "stretch" ? "center / 100% 100% no-repeat" : p.fit === "tile" ? "0 0 / auto repeat" : "center / cover no-repeat") + "," + c;
    }
    var s = stops(rec); if (s) { var L = s.map(function (x) { return rgba(x) + " " + (+x.p || 0) + "%"; }).join(","); return rec.g.k === "rad" ? "radial-gradient(ellipse at center," + L + ")" : "linear-gradient(" + (+rec.g.a || 0) + "deg," + L + ")"; }
    return rec && hx(rec.colour) ? hx(rec.colour) : "";
  }
  function given(D, o) {
    D = D && typeof D === "object" ? D : {}; o = o || {};
    var B = D.band && typeof D.band === "object" ? D.band : {}, W = D.wear && typeof D.wear === "object" ? D.wear : {};
    var g = { logo: D.logo || B.logo || "", art: B.art || "", mark: !!D.mark, product: String(o.product || ""), face: String(W.face || o.face || "") };
    if (hx(W.deep)) { g.deep = hx(W.deep); g.brand = hx(W.brand) || g.deep; }
    if (W.face) g.heading = String(W.face); if (W.read) g.body = String(W.read);      // Basics' Title font and Reading font while the band follows (observation 464)
    return g;
  }
  // The band's two fonts (step TH-B, observation 464; the owner: "in basics, brand color, title font, and reading font get carried to
  // slides, dashboards, data, and hero. But the user can set a different font ... and in the respective section, that takes priority"):
  // the band's own where its section Hero sets one (`fonts` on its record), else Basics' while it follows (`given.heading`,
  // `given.body`); "" the house's. Its name wears the Title font, every other word the Reading font; a font chosen on a thing stays
  function fonts(rec, given) {
    var f = rec && typeof rec === "object" && rec.fonts && typeof rec.fonts === "object" ? rec.fonts : {}; given = given || {};
    return { heading: String(f.heading || given.heading || ""), body: String(f.body || given.body || "") };
  }
  // a band `v: 2`'s things as the canvas's renderer draws them: a word with no font of its own is handed the one it wears (the name the
  // Title font, else the house's title face, `given.face`; every other word the Reading font, else as the renderer has it)
  function faced(rec, given) {
    rec = rec && typeof rec === "object" ? rec : {}; given = given || {};
    var F = fonts(rec, given), nm = (rec.roles || {}).name;
    return (Array.isArray(rec.objs) ? rec.objs : []).map(function (q) {
      if (!q || q.k !== "text" || (q.f && q.f.font)) return q;
      var to = q.id === nm ? F.heading || String(given.face || "") : F.body; if (!to) return q;
      var c = JSON.parse(JSON.stringify(q)); c.f = c.f || {}; c.f.font = to; return c;
    });
  }
  function spot(key, w0, h) {
    return key === "logo" ? { x: 24, y: Math.round((h - 42) / 2), w: 176, h: 42 } : key === "text" ? { x: 232, y: Math.round(h / 2 - 18), w: Math.min(520, w0 - 380), s: 28 } : { x: w0 - 124, y: Math.round((h - 100) / 2), w: 100, h: 100 };
  }
  function share(v, of) { return Math.round(v / of * 100000) / 1000; }
  function band(rec, given, o) {
    rec = rec && typeof rec === "object" ? rec : {}; given = given || {}; o = o || {};
    var kind = o.kind || "home";
    if (kind === "deck" || (kind !== "home" && rec.off)) return null;
    var mine = !!rec.logo && rec.logo !== "none" && typeof rec.logo === "object", src = rec.logo === "none" ? "" : mine ? rec.logo.src : given.logo || "";
    var logo = src ? { src: src, name: mine ? String(rec.logo.name || "") : "" } : null;
    var art = null;
    if (rec.icon && typeof rec.icon === "object") art = { icon: rec.icon };
    else if (rec.art && rec.art !== "none" && typeof rec.art === "object" && rec.art.src) art = { pic: rec.art.src };
    else if (rec.art !== "none" && given.art) art = { pic: given.art, mark: true };
    else if (rec.art !== "none" && given.mark) art = { mark: true };
    var own = typeof rec.text === "string", file = kind !== "home", text = file ? String(o.name || given.product || "") : own ? rec.text : String(given.product || "");
    // a band with no ground of its own that follows its theme's Basics stands on that theme's dark shade (step DT2, `given.deep`)
    var bg = ground(rec, given.deep), worn = bg ? "" : hx(given.deep); if (worn) bg = worn;
    var k = bg ? ink(worn ? [worn] : cols(rec, given.deep)) : WHITE, h = +rec.h > 0 ? Math.max(64, Math.min(360, +rec.h)) : H0;
    var out = { text: text, own: file || own, h: h, logo: logo, art: art, bg: bg, ink: bg ? k : "", lite: !!bg && k !== WHITE, free: null };
    out.face = fonts(rec, given).heading;                              // the family its name wears in a row ("" the house's title face): the band's Title font (observation 464)
    var L = rec.lay; if (L && +L.w0 > 0) {
      var w0 = +L.w0, f = { w0: w0, h: h };
      ["logo", "text", "art"].forEach(function (key) {
        if (key === "logo" && !logo || key === "art" && !art) return;
        var b = L[key] && typeof L[key] === "object" ? L[key] : spot(key, w0, h), bw = Math.min(+b.w || 0, w0), bh = key === "text" ? (+b.s || 28) * 1.25 : +b.h || 0;
        var x = Math.max(0, Math.min(w0 - bw, +b.x || 0)), y = Math.max(0, Math.min(h - Math.min(bh, h), +b.y || 0));
        f[key] = key === "text" ? { l: share(x, w0), t: share(y, h), w: share(bw, w0), s: share(+b.s || 28, w0) } : { l: share(x, w0), t: share(y, h), w: share(bw, w0), h: share(Math.min(bh, h), h) };
      });
      out.free = f;
    }
    if (rec.v === 2) {                                                 // the canvas's own things (observation 458): its logo, name and picture by their roles
      var R = rec.roles || {}, by = function (id) { return (rec.objs || []).filter(function (q) { return q && q.id === id; })[0] || null; }, lg = by(R.logo), nm = by(R.name), ar = by(R.art);
      var held = function (q) { return q.src ? { src: q.src } : q.lg === 0 && given.logo ? { src: given.logo } : q.lg === 1 && given.art ? { src: given.art, mark: 1 } : q.lg === 1 && given.mark ? { mark: 1 } : null; };      // what a logo box holds: its own file, else the house's by its place
      var hl = lg && lg.k === "logo" ? held(lg) : null, ha = ar && ar.k === "logo" ? held(ar) : null;
      out.logo = !lg ? null : lg.k === "logo" ? (hl && hl.src ? { src: hl.src, name: "" } : null) : lg.src ? { src: lg.src, name: String(lg.alt || "") } : null;
      out.art = !ar ? null : ar.k === "icon" ? { icon: iconOf(ar) } : ar.k === "logo" ? (!ha ? null : ha.mark && ha.src ? { pic: ha.src, mark: true } : ha.mark ? { mark: true } : { pic: ha.src }) : ar.src ? { pic: ar.src } : null;
      if (!file) { out.text = nm ? said(nm) : String(given.product || ""); out.own = !!nm; }
      if (nm && nm.f && nm.f.font) out.face = String(nm.f.font);      // a font chosen on the name itself stays
      var d2 = things(rec, given, o); out.objs = d2.objs; out.w0 = d2.w0; out.named = d2.named;
      return out;
    }
    if (Array.isArray(rec.objs) || out.free) { var dr = drawn(rec, given, o); out.objs = dr.objs; out.w0 = dr.w0; out.named = dr.named; }
    return out;
  }

  // ---- the band's objects (plan step U15c): see the head of this part
  var MAXO = 24, W0 = 1200, OK = { text: 1, pic: 1, icon: 1, line: 1 }, ROLE = { logo: 1, name: 1, art: 1 }, FROM = { logo: 1, art: 1, mark: 1 };
  var PIC = /^data:image\/(png|jpeg|webp|gif|apng|svg\+xml);base64,[A-Za-z0-9+\/=]+$/;
  function fin(v) { return typeof v === "number" && isFinite(v); }
  function cl(v, a, z, d) { v = +v; return fin(v) ? Math.max(a, Math.min(z, v)) : d; }
  function r3(v) { return Math.round(v * 1000) / 1000; }
  function words(v, n) { return String(v).replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").slice(0, n); }
  function cleanOne(o, iconRec) {
    if (!o || typeof o !== "object" || !OK[o.k]) return null;
    var c = { id: /^[A-Za-z0-9_-]{1,24}$/.test(o.id || "") ? String(o.id) : "", k: o.k, l: r3(cl(o.l, 0, 100, 0)), t: r3(cl(o.t, 0, 100, 0)), w: r3(cl(o.w, 0.5, 100, 20)), h: r3(cl(o.h, 0.5, 100, 20)) };
    if (ROLE[o.r]) c.r = o.r;
    if (o.k === "text") {
      if (typeof o.x === "string") c.x = words(o.x, 300);
      c.s = r3(cl(o.s, 0.4, 15, 2.333)); c.wt = o.wt === 400 || o.wt === 600 ? o.wt : 500; if (o.al === "c" || o.al === "r") c.al = o.al;
    } else if (o.k === "pic") {
      if (typeof o.src === "string" && PIC.test(o.src)) { c.src = o.src; if (o.name) c.name = String(o.name).replace(/[\u0000-\u001f<>]/g, " ").slice(0, 120); }
      else if (FROM[o.from]) c.from = o.from; else return null;
    } else if (o.k === "icon") {
      var ic = iconRec ? iconRec(o.ic) : o.ic && typeof o.ic === "object" && typeof o.ic.ic === "string" ? o.ic : null; if (!ic) return null; c.ic = ic;
    } else { c.th = r3(cl(o.th, 0.05, 2, 0.15)); if (o.d === "v") c.d = "v"; }
    if ((o.k === "text" || o.k === "line" || o.k === "icon") && hx(o.c)) c.c = hx(o.c);
    return c;
  }
  function cleanObjs(list, iconRec) {
    var seen = {}, n = 0, out = [];
    (Array.isArray(list) ? list : []).forEach(function (o) {
      if (out.length >= MAXO) return; var c = cleanOne(o, iconRec); if (!c) return;
      if (!c.id || seen[c.id]) { do { n++; c.id = "o" + n; } while (seen[c.id]); }
      seen[c.id] = 1; out.push(c);
    });
    return out;
  }
  function fr(F) { F = F || {}; return { w: Math.max(1, +F.w || W0), h: Math.max(1, +F.h || H0) }; }
  function box(o, F) { F = fr(F); return { x: o.l * F.w / 100, y: o.t * F.h / 100, w: o.w * F.w / 100, h: o.h * F.h / 100 }; }
  function inBand(b, F) { var w = Math.min(b.w, F.w), h = Math.min(b.h, F.h); return { x: Math.max(0, Math.min(F.w - w, b.x)), y: Math.max(0, Math.min(F.h - h, b.y)), w: w, h: h }; }
  function shareOf(b, F) { F = fr(F); var c = inBand(b, F); return { l: r3(c.x / F.w * 100), t: r3(c.y / F.h * 100), w: r3(Math.max(0.5, c.w / F.w * 100)), h: r3(Math.max(0.5, c.h / F.h * 100)) }; }
  function read(rec, given, at0) {
    rec = rec && typeof rec === "object" ? rec : {}; given = given || {};
    var h = +rec.h > 0 ? Math.max(64, Math.min(360, +rec.h)) : H0;
    if (Array.isArray(rec.objs)) return { w0: +rec.w0 >= 240 ? Math.min(4000, +rec.w0) : W0, h: h, objs: cleanObjs(rec.objs) };
    var L = at0 && +at0.w0 > 0 ? at0 : rec.lay && +rec.lay.w0 > 0 ? rec.lay : null, w0 = L ? +L.w0 : W0, F = { w: w0, h: h }, out = [];
    var R = {}; Object.keys(rec).forEach(function (k) { if (k !== "lay") R[k] = rec[k]; });      // what stands (never its places: band() asks this rule for them)
    var B = band(R, { logo: given.logo ? "x" : "", art: given.art ? "x" : "", mark: !!given.mark, product: "" }, { kind: "home" });
    function place(key) { var b = L && L[key] && typeof L[key] === "object" ? L[key] : spot(key, w0, h); return key === "text" ? { x: +b.x || 0, y: +b.y || 0, w: +b.w || 120, h: (+b.s || 28) * 1.25, s: +b.s || 28 } : { x: +b.x || 0, y: +b.y || 0, w: +b.w || 24, h: +b.h || 24 }; }
    function push(o, key) { var b = place(key), sh = shareOf(b, F); Object.keys(sh).forEach(function (k) { o[k] = sh[k]; }); if (key === "text") o.s = r3(b.s / w0 * 100); out.push(o); }
    if (B.logo) push(rec.logo && typeof rec.logo === "object" ? { id: "logo", k: "pic", r: "logo", src: rec.logo.src, name: rec.logo.name } : { id: "logo", k: "pic", r: "logo", from: "logo" }, "logo");
    var t = { id: "name", k: "text", r: "name", wt: 500 }; if (typeof rec.text === "string") t.x = rec.text; push(t, "text");
    var A = B.art;
    if (A && A.icon) push({ id: "art", k: "icon", r: "art", ic: A.icon }, "art");
    else if (A && A.pic && !A.mark) push({ id: "art", k: "pic", r: "art", src: A.pic }, "art");
    else if (A && A.pic) push({ id: "art", k: "pic", r: "art", from: "art" }, "art");
    else if (A && A.mark) push({ id: "art", k: "pic", r: "art", from: "mark" }, "art");
    return { w0: w0, h: h, objs: cleanObjs(out) };
  }
  // the objects as they are drawn: the given pictures resolved, the name's words said (in a file: the dashboard's name)
  function drawn(rec, given, o) {
    var st = read(rec, { logo: !!given.logo, art: !!given.art, mark: !!given.mark }), file = (o.kind || "home") !== "home", out = [];
    st.objs.forEach(function (x) {
      var d = JSON.parse(JSON.stringify(x));
      if (x.k === "pic" && x.from) {
        if (x.from === "logo") { if (!given.logo) return; d.src = given.logo; d.given = "logo"; }
        else if (x.from === "art") { if (!given.art) return; d.src = given.art; d.mark = true; }
        else { if (!given.mark) return; d.mark = true; }
        delete d.from;
      }
      if (x.k === "text") d.x = x.r === "name" ? (file ? String(o.name || given.product || "") : typeof x.x === "string" ? x.x : String(given.product || "")) : x.x || "";
      out.push(d);
    });
    return { w0: st.w0, h: st.h, objs: out, named: out.some(function (x) { return x.r === "name"; }) };
  }
  // ---- the band on the slide engine (observation 458): see the head of this part
  var PX = 96;                                                       // pixels to the inch: a band's width in pixels as it was designed, in the canvas's inches
  function inch(v) { return Math.round(v / PX * 100) / 100; }
  function cid(i) { var t = i.toString(36); return "o" + "0000000".slice(t.length) + t; }      // the canvas's own ids: o0000000, o0000001…
  function said(q) { return (Array.isArray(q.paras) ? q.paras : []).map(function (p) { return p && typeof p.t === "string" ? p.t : ""; }).join(" ").replace(/\s+/g, " ").trim(); }
  function iconOf(q) { var r = { ic: q.ic, iw: q.iw }; if (q.motion === "animated") { r.motion = "animated"; if (q.play === "hover") r.play = "hover"; } var c = hx(q.f && q.f.c); if (c) r.c = c; return r; }
  function carry(rec, given, at0) {
    rec = rec && typeof rec === "object" ? rec : {}; given = given || {};
    if (rec.v === 2) return rec;
    var st = read(rec, given, at0), F = { w: st.w0, h: st.h }, roles = {}, objs = [];
    st.objs.forEach(function (o, i) {
      var b = box(o, F), q = { id: cid(i), x: inch(b.x), y: inch(b.y), w: inch(b.w), h: inch(b.h) }, f = {};
      if (o.k === "text") {
        var pt = Math.max(3, Math.min(96, o.s * F.w / 100 * 72 / PX));
        q.k = "text"; q.paras = [{ t: o.r === "name" && typeof o.x !== "string" ? String(given.product || "") : o.x || "" }];
        f = { pt: Math.round(pt * 100) / 100, fw: o.wt || 500, lh: 1.25, ls: Math.round(-pt) / 100, pad: 0 };
        if (given.face && o.r !== "name") f.font = String(given.face);      // the name is given no font: it wears the band's Title font (observation 464); the band's other words stay in the face they were written in
        if (o.al) f.al = o.al === "c" ? "center" : "right"; if (o.c) f.c = o.c.toUpperCase();
      } else if (o.k === "line") {                                    // a line of the canvas runs from its box's corner to the one across: across the band or down it, through the middle of the box it had
        q.k = "shape"; q.p = "line"; f = { lw: Math.max(0.25, Math.min(12, Math.round(o.th * F.w / 100 * 72 / PX * 100) / 100)) }; if (o.c) f.ln = o.c.toUpperCase();
        if (o.d === "v") { q.x = inch(b.x + b.w / 2); q.w = 0; } else { q.y = inch(b.y + b.h / 2); q.h = 0; }
      } else if (o.k === "icon") {
        q.k = "icon"; q.ic = o.ic.ic; q.iw = o.ic.iw; if (o.ic.motion === "animated") { q.motion = "animated"; if (o.ic.play === "hover") q.play = "hover"; }
        var ic = hx(o.ic.c) || hx(o.c); if (ic) f.c = ic.toUpperCase();
      } else if (o.from) { q.k = "logo"; q.lg = o.from === "logo" ? 0 : 1; }      // what the house gives is named, never copied: the first of the band's given files is the company's logo, the second the house's picture or mark
      else { q.k = "pic"; q.src = o.src; q.fit = "fit"; if (o.name) q.alt = String(o.name).slice(0, 200); }
      if (Object.keys(f).length) q.f = f;
      if (o.r) roles[o.r] = q.id;
      objs.push(q);
    });
    var out = { v: 2, w0: st.w0, objs: objs };
    if (Object.keys(roles).length) out.roles = roles;
    if (+rec.h > 0) out.h = st.h; if (rec.off) out.off = true; if (hx(rec.colour)) out.colour = hx(rec.colour); if (stops(rec)) out.g = JSON.parse(JSON.stringify(rec.g)); if (picOf(rec)) out.pic = JSON.parse(JSON.stringify(rec.pic));
    if (rec.own) out.own = 1;                                         // "Set its own" (step DT2): carried with the ground, the height and the switch
    return out;
  }
  // a band `v: 2` as a file draws it: plain values, by the thing's kind; what a file cannot say as plain values (an effect, a gradient
  // inside a box, a picture's crop) is left to the app
  function things(rec, given, o) {
    given = given || {}; o = o || {};
    var w0 = +rec.w0 >= 240 ? Math.min(4000, +rec.w0) : W0, h = +rec.h > 0 ? Math.max(64, Math.min(360, +rec.h)) : H0, file = (o.kind || "home") !== "home", R = rec.roles || {}, out = [];
    var col = function (c) { var v = hx(c); if (v || !c || c === "none") return v; v = typeof o.hex === "function" ? hx(o.hex(c)) : ""; return v; };
    var FN = fonts(rec, given);                                        // the band's two fonts: a word with none of its own says the one it wears (observation 464)
    (Array.isArray(rec.objs) ? rec.objs : []).forEach(function (q) {
      if (!q || typeof q !== "object" || q.hide) return;
      var f = q.f && typeof q.f === "object" ? q.f : {}, d = { id: q.id, l: share(q.x * PX, w0), t: share(q.y * PX, h), w: share(q.w * PX, w0), h: share(q.h * PX, h) };
      if (+q.rot) d.rot = +q.rot; if (f.op != null && +f.op < 100) d.op = Math.max(0, +f.op);
      if (q.k === "text") {
        d.k = "text"; if (R.name === q.id) d.r = "name";
        d.x = d.r === "name" && file ? String(o.name || given.product || "") : (Array.isArray(q.paras) ? q.paras : []).map(function (p) { return p && typeof p.t === "string" ? p.t : ""; }).join("\n");
        d.s = share((+f.pt || 14) * PX / 72, w0); d.wt = f.fw || (f.b ? 700 : 400); if (f.al === "center") d.al = "c"; else if (f.al === "right") d.al = "r";
        var c = col(f.c); if (c) d.c = c;
        var ff = f.font || (R.name === q.id ? FN.heading : FN.body); if (ff) d.ff = String(ff); if (f.i) d.it = 1; if (f.u) d.u = 1; if (f.s) d.st = 1; if (f["case"] === "upper") d.up = 1;
        if (f.lh) d.lh = +f.lh; if (f.ls != null) d.ls = share(+f.ls * PX / 72, w0);
        d.pad = f.pad != null ? [share(+f.pad * PX, w0), share(+f.pad * PX, w0)] : [share(0.05 * PX, w0), share(0.1 * PX, w0)];      // the room round its words, above and beside (the canvas's own where none is set)
        if (f.an === "m" || f.an === "b") d.an = f.an;
        var bg = col(f.fill); if (bg) d.bg = bg;
      } else if (q.k === "shape" && (q.p === "line" || q.p === "arrow" || q.p === "elbow" || q.p === "curve")) {
        d.k = "line"; d.th = share((f.lw != null ? +f.lw : 1) * PX / 72, w0); var lc = col(f.ln); if (lc) d.c = lc;
        if (!+q.w) { d.d = "v"; d.w = share(12, w0); d.l = share(q.x * PX - 6, w0); }
        else if (!+q.h) { d.h = share(12, h); d.t = share(q.y * PX - 6, h); }
        else { d.to = [q.fh ? 1 : 0, q.fv ? 1 : 0]; d.ar = Math.round(q.w / q.h * 1000) / 1000; }      // any other way: from a corner of its box to the one across
        if (f.ld === "dash" || f.ld === "dot") d.ld = f.ld;
      } else if (q.k === "icon") { d.k = "icon"; d.ic = iconOf(q); var kc = col(f.c); if (kc) d.ic.c = kc; }
      else if (q.k === "logo") {
        d.k = "pic";
        if (q.src) d.src = q.src;
        else if (q.lg === 0) { if (!given.logo) return; d.src = given.logo; d.given = "logo"; }
        else if (q.lg !== 1) return;                                  // a box that holds no file shows nothing
        else if (given.art) { d.src = given.art; d.mark = true; }
        else if (given.mark) d.mark = true; else return;
      } else if (q.k === "pic") { if (!q.src) return; d.k = "pic"; d.src = q.src; if (q.fit === "fill" || q.fit === "crop") d.fit = "cover"; if (+f.r) d.rd = share(+f.r, w0); }
      else return;
      if (q.k === "text" || q.k === "pic") { var bc = f.ln && f.ln !== "none" ? col(f.ln) : ""; if (bc) d.bd = { c: bc, w: share((f.lw != null ? +f.lw : 1) * PX / 72, w0), d: f.ld === "dash" || f.ld === "dot" ? f.ld : "" }; if (q.k === "text" && +f.r) d.rd = share(+f.r, w0); }
      out.push(d);
    });
    return { w0: w0, h: h, objs: out, named: out.some(function (x) { return x.r === "name"; }) };
  }
  // the things of a band in a row across it, each at its size (smaller where the row is too long), in the order they stand from the left
  function inRow(objs, F) {
    var L = (Array.isArray(objs) ? objs : []).map(function (q) { return JSON.parse(JSON.stringify(q)); }), W = Math.max(0.5, +(F && F.w) || W0 / PX), H = Math.max(0.2, +(F && F.h) || H0 / PX);
    var by = L.slice().sort(function (a, b) { return a.x - b.x; }), gap = 32 / PX, pad = 24 / PX, tot = by.reduce(function (a, q) { return a + q.w; }, 0) + gap * Math.max(0, by.length - 1), k = Math.min(1, (W - 2 * pad) / (tot || 1)), x = pad;
    by.forEach(function (q) {
      var w = q.w * k, h = q.h * k; q.x = Math.round(x * 100) / 100; q.w = Math.round(w * 100) / 100; q.h = Math.round(h * 100) / 100; q.y = Math.round(Math.max(0, (H - h) / 2) * 100) / 100; x += w + gap * k;
      if (k < 1 && q.f && q.f.pt) q.f.pt = Math.max(3, Math.round(q.f.pt * k * 100) / 100);
    });
    return L;
  }
  var FORMS = [["columns", "Columns"], ["bars", "Bars"], ["line", "Line"], ["area", "Area"], ["pie", "Pie"], ["ring", "Ring"], ["treemap", "Tree map"], ["funnel", "Funnel"], ["pareto", "Pareto"], ["waterfall", "Waterfall"], ["radar", "Radar"], ["table", "Table"]];
  var MONTHLY = { columns: 1, line: 1, area: 1 };
  function forms(dim) { return FORMS.filter(function (f) { return dim !== "month" || MONTHLY[f[0]]; }).map(function (f) { return f.slice(); }); }
  // the icons a dashboard's file shows on its bar (step DF1; the owner's observation 350), as the app draws each (24 by 24 path data), in
  // the bar's order, left of light or dark and "Download a copy": Present, Everything on this dashboard (the eye list: `eyes` is drawn
  // from PORTAL.cards.ICON by whoever writes the bar), Full screen, Play this dashboard, Time
  var ICON = { present: ["M4 5h16v11H4z", "M12 16v4", "M8 20h8"], full: ["M4 9V4h5", "M20 9V4h-5", "M4 15v5h5", "M20 15v5h-5"], play: ["M6.75 5.5v13l10.5-6.5z"], time: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M12 7v5l3 2"] };
  var BAR = [["present", "Present", "Present: this dashboard fills the screen"], ["eyes", "Everything on this dashboard", "Everything on this dashboard: hide and show its tiles"], ["full", "Full screen", "Full screen: the page fills the screen, larger on a large screen"],
    ["play", "Play this dashboard", "Play this dashboard"], ["time", "Time", "Time: one handle for the months, play through them"]];
  function bar(has) { has = has || {}; return BAR.filter(function (b) { return has[b[0]] !== false; }).map(function (b) { return { id: b[0], name: b[1], tip: b[2], icon: ICON[b[0]] ? ICON[b[0]].slice() : null }; }); }
  var WAYS = { lit: 1, dim: 1, faint: 1, hide: 1 };
  function steps(chips, ways, thing, of) {
    if (!Array.isArray(chips) || !chips.length) return null;
    var w = {}; chips.forEach(function (c) { var l = ways && ways[c.id]; w[String(c.id)] = Array.isArray(l) ? l.map(function (x) { return WAYS[x] ? x : ""; }) : []; });
    var out = { chips: chips.map(function (c) { return { id: String(c.id), mark: String(c.mark == null ? "" : c.mark), name: String(c.name || ""), c: hx(c.c) || "" }; }), ways: w };
    if (thing && typeof thing === "object" && Array.isArray(thing.steps)) out.thing = JSON.parse(JSON.stringify(thing));
    if (Array.isArray(of)) out.of = of.map(function (x) { return x && typeof x === "object" ? JSON.parse(JSON.stringify(x)) : null; });
    return out;
  }
  var FOOT_SHAPES = { globe: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M3 12h18", "M12 3a14 14 0 0 1 0 18", "M12 3a14 14 0 0 0 0 18"],
    people: ["M9 4.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z", "M2.5 20a6.5 6.5 0 0 1 13 0", "M16 4.5a3.5 3.5 0 0 1 0 7", "M18 14a6.5 6.5 0 0 1 3.5 6"],
    play: ["M3 5h18v14H3z", "M10 9l5 3-5 3z"], chat: ["M4 5h16v11H9l-5 4z"], camera: ["M3 6h18v14H3z", "M12 9.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 1 0 0-7z", "M8 6l1.5-2h5L16 6"],
    mail: ["M3 5h18v14H3z", "M3 7l9 6 9-6"], link: ["M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1", "M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"] };
  var FOOT_URL = /^(https:\/\/[^\s<>"'`]{3,300}|mailto:[^\s<>"'`@]{1,64}@[^\s<>"'`@]{1,200})$/;
  function fWord(v, n) { return typeof v === "string" ? v.replace(/[\x00-\x1f<>{}]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }
  function fUrl(v, mail) { v = typeof v === "string" ? v.trim() : ""; return FOOT_URL.test(v) && (mail || v.indexOf("https://") === 0) ? v : ""; }
  // the foot's words and links cleaned: the same rule as `foot` in engine/company.py
  function footKeep(given) {
    var g = given && typeof given === "object" ? given : {}, links = [];
    (Array.isArray(g.links) ? g.links : []).forEach(function (x) {
      if (links.length >= 6 || !x || typeof x !== "object") return;
      var name = fWord(x.name, 40), url = fUrl(x.url, true), sh = FOOT_SHAPES[x.shape] ? x.shape : "link";
      if (name && url) links.push({ name: name, url: url, shape: sh });
    });
    return { about: fWord(g.about, 240), web: fUrl(g.web, false), rights: fWord(g.rights, 80), links: links };
  }
  function footSet(v) {
    var out = {}; if (!v || typeof v !== "object" || Array.isArray(v)) return out;
    var k = footKeep(v); ["about", "web", "rights"].forEach(function (n) { if (typeof v[n] === "string") out[n] = k[n]; }); if (Array.isArray(v.links)) out.links = k.links;
    return out;
  }
  function footOf(given, set) { var f = footKeep(given), s = footSet(set); Object.keys(s).forEach(function (n) { f[n] = s[n]; }); return f; }
  function fileKeep(v) {
    if (!v || typeof v !== "object" || Array.isArray(v)) return null;
    var out = { band: v.band === 0 ? 0 : 1, name: v.name === 0 ? 0 : 1, foot: v.foot === 0 ? 0 : 1 }, s = footSet(v); Object.keys(s).forEach(function (n) { out[n] = s[n]; });
    return out;
  }
  function foot(given, o) {
    o = o || {}; if (o.kind === "deck") return null;
    var f = footOf(given, o.set);
    return { about: f.about, web: f.web, webIcon: FOOT_SHAPES.globe.slice(), links: f.links.map(function (x) { return { name: x.name, url: x.url, shape: x.shape, icon: FOOT_SHAPES[x.shape].slice() }; }),
      date: fWord(o.date, 40), rights: f.rights ? "Copyright " + (/^\d{4}$/.test(String(o.year)) ? o.year + " " : "") + f.rights : "" };
  }
  function lit(s, at, i) { var l = s && at && s.ways[at]; return !l ? "on" : WAYS[l[i]] ? l[i] : "on"; }
  // ---- the logo's rule: begin (one text, the same in templates/filelook.js and functions/api/store.js; step TH-E) ----
  // A logo someone gives (a page, an SVG drawing; observations 353 and 468) is read tag by tag and written again as one standalone SVG
  // picture: its drawing with the page's own styles, its CSS and SVG animation kept; the elements listed here and nothing else, so no
  // script, no event attribute, no embedded page and no address outside the file comes through, whatever way it is spelt. An address may
  // name a part of the drawing (#id) or carry a picture or a font inside itself, a drawing inside it read by this same rule. The picture
  // is shown by an <img>, which runs nothing. A page with several drawings gives its largest; one with none its first embedded picture.
  // The answer read again gives itself.
  var LG_MAX = 8 * 1048576, LG_EL = {}, LG_AT = {}, LG_MEMO = [], LG_TX = { text: 1, tspan: 1, textpath: 1, title: 1, desc: 1, a: 1 };
  var LG_RAW = { script: 1, noscript: 1, template: 1, iframe: 1, object: 1, textarea: 1, title: 1, xmp: 1 };
  var LG_CH = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0", copy: "\u00a9", reg: "\u00ae", trade: "\u2122", colon: ":", lpar: "(", rpar: ")", sol: "/", tab: " ", newline: " " };
  ("svg g defs symbol use title desc path rect circle ellipse line polyline polygon text tspan textPath image a switch style linearGradient radialGradient stop pattern " +
    "clipPath mask marker filter feBlend feColorMatrix feComponentTransfer feComposite feConvolveMatrix feDiffuseLighting feDisplacementMap feDistantLight feDropShadow " +
    "feFlood feFuncA feFuncB feFuncG feFuncR feGaussianBlur feImage feMerge feMergeNode feMorphology feOffset fePointLight feSpecularLighting feSpotLight feTile " +
    "feTurbulence animate animateTransform animateMotion mpath set").split(" ").forEach(function (n) { LG_EL[n.toLowerCase()] = n; });
  ("viewBox preserveAspectRatio gradientUnits gradientTransform spreadMethod patternUnits patternContentUnits patternTransform clipPathUnits maskUnits maskContentUnits " +
    "filterUnits primitiveUnits markerUnits markerWidth markerHeight refX refY textLength lengthAdjust startOffset pathLength stdDeviation baseFrequency numOctaves " +
    "stitchTiles tableValues kernelMatrix kernelUnitLength edgeMode targetX targetY preserveAlpha surfaceScale specularConstant specularExponent diffuseConstant " +
    "limitingConeAngle pointsAtX pointsAtY pointsAtZ xChannelSelector yChannelSelector attributeName attributeType repeatCount repeatDur calcMode keyTimes keySplines " +
    "keyPoints systemLanguage").split(" ").forEach(function (n) { LG_AT[n.toLowerCase()] = n; });
  function lgText(v) {                                                 // a value as it reads: its references read, once
    return String(v).replace(/&(?:#x([0-9a-f]{1,6})|#(\d{1,7})|([a-z]{2,8}));?/gi, function (m, h, d, n) {
      if (n) { n = n.toLowerCase(); return Object.prototype.hasOwnProperty.call(LG_CH, n) ? LG_CH[n] : m; }
      var c = h ? parseInt(h, 16) : +d; return c > 0 && c < 0x110000 && (c < 0xd800 || c > 0xdfff) ? String.fromCodePoint(c) : "";
    }).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\ufffe\uffff]/g, "");
  }
  function lgEsc(v) { return v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  // a picture inside an address: PNG, JPEG, WebP and GIF as they are, a drawing read by this rule; anything else ""
  function lgData(v, deep) {
    var i = v.indexOf(","), m = i > 0 && i < 200 ? /^\s*data:image\/(png|apng|jpe?g|webp|gif|svg\+xml)\s*((?:;[^;,]*)*)$/i.exec(v.slice(0, i)) : null; if (!m) return "";
    var k = m[1].toLowerCase(), b = v.slice(i + 1), t = "", r; if (/;\s*base64\s*$/i.test(m[2])) { b = b.replace(/\s+/g, ""); if (!/^[A-Za-z0-9+\/=]+$/.test(b)) return ""; } else if (k !== "svg+xml") return ""; else t = b;
    if (k !== "svg+xml") return "data:image/" + (k === "apng" ? "png" : k === "jpg" ? "jpeg" : k) + ";base64," + b;
    try { if (t) t = decodeURIComponent(t); else { t = atob(b); try { t = decodeURIComponent(escape(t)); } catch (e) {} } } catch (e) { return ""; }
    r = deep > 3 ? {} : lgRead(t, deep + 1); if (r.src) return r.src;
    return r.svg ? "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(r.svg))) : "";
  }
  // words of a style: every address the file's own, no function that fetches, no rule that brings another sheet in
  function lgWords(t) {
    return t.replace(/(?:-webkit-)?image-set\s*\(|\b(?:url|src|image|element|expression|cross-fade)\s*\(/gi, "none(").replace(/\b(?:https?|ftp|file|wss?|javascript|vbscript|data)\s*:/gi, " ").replace(/\/\/[^\s"'()]*/g, " ");
  }
  function lgCss(t, deep) {
    t = t.replace(/<!\[CDATA\[|\]\]>|<!--|-->/g, " ").replace(/\/\*[\s\S]*?(?:\*\/|$)/g, " ").replace(/[\u0000-\u001f]+/g, " ")
      .replace(/\\(?:0{0,4}([46][1-9a-f]|[57][0-9a])\s?|([g-z]))/gi, function (m, h, c) { return c || String.fromCharCode(parseInt(h, 16)); })      // a letter written as an escape is that letter
      .replace(/@(?:import|namespace|charset)\b(?:"[^"]*"|'[^']*'|\([^)]*\)|[^;"'({}])*;?/gi, " ");
    var re = /\burl\(\s*(?:"([^"]*)"|'([^']*)'|([^"'()\s]*))\s*\)/gi, out = "", at = 0, m, v, d;
    while ((m = re.exec(t))) {
      v = (m[1] != null ? m[1] : m[2] != null ? m[2] : m[3] || "").trim(); out += lgWords(t.slice(at, m.index)); at = re.lastIndex;
      if (/^#[^\s"'()<>\\]+$/.test(v)) out += "url(" + v + ")";
      else if ((d = lgData(v, deep))) out += 'url("' + d + '")';
      else out += /^data:(?:font\/[\w.+-]+|application\/(?:x-)?font[\w.+-]*|application\/vnd\.ms-fontobject|application\/octet-stream)(?:;charset=[\w-]+)?;base64,[A-Za-z0-9+\/=]+$/i.test(v) ? 'url("' + v + '")' : "none";
    }
    return (out + lgWords(t.slice(at))).trim();
  }
  // one attribute -> [its name, its value], or null when it has no place
  function lgAttr(ln, name, value, deep) {
    var n = name.toLowerCase(), v = lgText(value).replace(/\s+/g, " ");
    if (!/^[a-z_][\w.-]*(?::[\w.-]+)?$/.test(n) || /^on/.test(n) || /^(?:src|srcset|srcdoc|base|action|formaction|ping|data|target|download|xmlns|nonce)$/.test(n)) return null;
    if (n === "href" || n === "xlink:href") { v = v.trim(); if (!/^#[^\s"'()<>\\]+$/.test(v)) v = ln === "image" || ln === "feimage" ? lgData(v, deep) : ""; return v ? [n, v] : null; }
    if (n.indexOf(":") >= 0) return n === "xml:space" || n === "xml:lang" ? [n, v] : null;
    if (n === "style" || v.indexOf("(") >= 0) v = lgCss(v, deep);
    else if (/^\s*\/\/|(?:https?|ftp|file|wss?|javascript|vbscript|data)\s*:/i.test(v)) return null;
    return [LG_AT[n] || name, v];
  }
  // one tag from its "<": { end, close, self, name, attrs } or null when it does not end
  function lgTag(s, i) {
    var n = s.length, j = i + 1, close = s.charAt(j) === "/", a, c, q, e, nm, val, attrs = []; if (close) j++;
    a = j; while (j < n && /[A-Za-z0-9:._-]/.test(s.charAt(j))) j++;
    if (j === a || !/[A-Za-z]/.test(s.charAt(a))) return null;
    var name = s.slice(a, j).toLowerCase();
    for (;;) {
      while (j < n && /\s/.test(s.charAt(j))) j++;
      if (j >= n) return null;
      c = s.charAt(j);
      if (c === ">") return { end: j + 1, close: close, self: false, name: name, attrs: attrs };
      if (c === "/") { if (s.charAt(j + 1) === ">") return { end: j + 2, close: close, self: true, name: name, attrs: attrs }; j++; continue; }
      a = j; j++; while (j < n && !/[\s=>\/]/.test(s.charAt(j))) j++;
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
  function lgRead(text, deep) {                                         // -> { svg } or { src } (a page with only a picture) or { why }
    var s = String(text == null ? "" : text); if (s.length > LG_MAX) return { why: "This page is too large for a logo." };
    var n = s.length, i = 0, stack = [], out = null, root = null, best = null, css = [], first = "", skip = "", low = 0, lt, e, t, ln, k, at, seen, p, top; deep = deep || 0;
    function done() { while (stack.length) out.push("</" + LG_EL[stack.pop()] + ">"); var b = out.join(""); if (!best || b.length > best.body.length) best = { at: root, body: b }; out = null; }
    while (i < n) {
      lt = s.indexOf("<", i); top = stack.length ? stack[stack.length - 1] : "";
      if (!skip && top && LG_TX[top]) { t = lgText(s.slice(i, lt < 0 ? n : lt)); if (t) out.push(lgEsc(t)); }
      if (lt < 0) break; i = lt;
      if (s.substr(i, 4) === "<!--") { e = s.indexOf("-->", i + 4); if (e < 0) break; i = e + 3; continue; }
      if (s.substr(i, 9) === "<![CDATA[") { e = s.indexOf("]]>", i + 9); if (e < 0) break; if (!skip && top && LG_TX[top]) out.push(lgEsc(s.slice(i + 9, e).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ""))); i = e + 3; continue; }
      if (s.charAt(i + 1) === "!" || s.charAt(i + 1) === "?") { e = s.indexOf(">", i); if (e < 0) break; i = e + 1; continue; }
      t = lgTag(s, i); if (!t) { i++; continue; }
      i = t.end; ln = t.name;
      if (skip) { if (ln === skip) { if (t.close) { if (--low === 0) skip = ""; } else if (!t.self) low++; } continue; }
      if (t.close) {
        k = stack.lastIndexOf(ln);
        if (k >= 0) { while (stack.length > k) out.push("</" + LG_EL[stack.pop()] + ">"); if (!stack.length) done(); }
        continue;
      }
      if (ln === "style" || (LG_RAW[ln] && !(ln === "title" && out))) {   // words that are no tags, to the element's end
        if (t.self && out) continue;
        e = s.slice(i).search(new RegExp("</" + ln + "(?=[\\s>/])", "i")); if (e < 0) break;
        if (ln === "style") css.push(lgText(s.slice(i, i + e)));
        i += e; t = lgTag(s, i); if (!t) break; i = t.end; continue;
      }
      if (!out) {
        if (ln === "img" && !first) t.attrs.forEach(function (x) { if (!first && x[0].toLowerCase() === "src") first = lgData(lgText(x[1]), deep); });
        if (ln !== "svg") continue;
        out = []; root = {};
      }
      p = !LG_EL[ln]; at = []; seen = {};
      for (k = 0; !p && k < t.attrs.length; k++) {
        e = lgAttr(ln, t.attrs[k][0], t.attrs[k][1], deep); if (!e || seen[e[0]]) continue;
        seen[e[0]] = 1; at.push(e);
        if (e[0] === "attributeName" && /^\s*(?:on|(?:xlink:)?href)/i.test(e[1])) p = true;      // nothing moves an address or a handler
      }
      if (p) { if (!t.self) { skip = ln; low = 1; } continue; }
      if (!stack.length) at.forEach(function (x) { root[x[0]] = x[1]; });
      else out.push("<" + LG_EL[ln] + at.map(function (x) { return " " + x[0] + '="' + lgEsc(x[1]).replace(/"/g, "&quot;") + '"'; }).join("") + (t.self ? "/>" : ">"));
      if (!t.self) stack.push(ln); else if (!stack.length) done();
    }
    if (out) done();
    if (!best || !best.body.replace(/<\/svg>$/, "")) return first ? { src: first } : { why: "This page holds no drawing or picture to use as a logo." };
    // its own size: its width and height where both are plain lengths, else its viewBox's
    var r = best.at, vb = /^\s*[-\d.e]+[\s,]+[-\d.e]+[\s,]+([\d.]+)[\s,]+([\d.]+)\s*$/i.exec(r.viewBox || ""), px = /^\s*(\d*\.?\d+)(?:px)?\s*$/, w = px.exec(r.width || ""), h = px.exec(r.height || "");
    delete r.width; delete r.height; if (w && h) { r.width = w[1]; r.height = h[1]; } else if (vb) { r.width = vb[1]; r.height = vb[2]; }
    css = css.map(function (x) { return lgCss(x, deep); }).filter(Boolean).join("\n");
    return { svg: '<svg xmlns="http://www.w3.org/2000/svg"' + (/ xlink:href="/.test(best.body) ? ' xmlns:xlink="http://www.w3.org/1999/xlink"' : "") +
      Object.keys(r).map(function (k) { return " " + k + '="' + lgEsc(r[k]).replace(/"/g, "&quot;") + '"'; }).join("") + ">" + (css ? "<style>" + lgEsc(css) + "</style>" : "") + best.body };
  }
  // a logo's picture as it may be kept: a drawing read by the rule, any other picture as it is; "" when it is none
  function lgSrc(src) {
    if (typeof src !== "string") return ""; if (!/^data:image\/svg/i.test(src)) return lgData(src, 0);
    for (var i = 0; i < LG_MEMO.length; i++) if (LG_MEMO[i][0] === src || LG_MEMO[i][1] === src) return LG_MEMO[i][1];
    var out = lgData(src, 0); LG_MEMO.push([src, out]); if (LG_MEMO.length > 24) LG_MEMO.shift(); return out;
  }
  // ---- the logo's rule: end ----
  function htmlLogo(html) { return lgRead(html, 0); }
  // a theme's files in a document from someone else (a backup restored, a drive's copy continued: PORTAL.workspace.clean asks it): every
  // logo it holds, a band's too, read by the logo's rule before it is kept
  function filesRule(rec) {
    (function walk(v, d) {
      if (!v || typeof v !== "object" || d > 8) return;
      if (typeof v.src === "string" && /^data:image\/svg/i.test(v.src)) v.src = lgSrc(v.src);
      Object.keys(v).forEach(function (k) { if (k !== "raw") walk(v[k], d + 1); });
    })(rec, 0);
    return rec;
  }
  P.filelook = { keptRules: { "@files": filesRule }, htmlLogo: htmlLogo, logoSrc: lgSrc, kit: { read: read, clean: cleanObjs, box: box, share: shareOf, MAX: MAXO }, carry: carry, things: things, inRow: inRow, PX: PX, band: band, given: given, fonts: fonts, faced: faced, ground: ground, cols: cols, ink: ink, spot: spot, FOOT_SHAPES: FOOT_SHAPES, foot: foot, footOf: footOf, footKeep: footKeep, footSet: footSet, fileKeep: fileKeep, FORMS: FORMS, forms: forms, steps: steps, lit: lit, ICON: ICON, bar: bar };
})();
