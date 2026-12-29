  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: nothing
  offers on PORTAL: dlook
  */
  // ---- a dashboard's look from the design theme it wears (plan step U8; the owner's observation 91: "themes for dashboards (a design
  // theme a dashboard may wear, the house theme by default)"). Pure rules on values: no page, no screen, no store. What a slide's look comes
  // from is the canvas's (`palette`, `tokens`, `hex`); this asks it, never a second rule.
  //   clean(v)                -> the theme a dashboard wears as it is kept on its view (`th`): "" the house theme (none kept), "std"
  //                              Standard, or a design theme's id
  //   of(wear, o)             -> what its tiles are drawn with: `wear` null (the house theme) or { colours, look } (the theme as slides
  //                              wear it: its Colours and its Look); `o.fonts` the house's two typefaces (PORTAL.theme.fonts), `o.th` the
  //                              house theme. -> { worn: false } | { worn: true, palette, tokens, series, figure, title, fonts: { title, read },
  //                              tile: { r?, border?, shadow? }, def: { hex, words } }
  //   vars(L)                 -> the same as the custom properties its tiles' holder takes: [[name, value]] (the theme's brand and shades
  //                              as the stylesheets' own tokens, its two typefaces as the title and reading font, its tiles' corner);
  //                              none for the house theme. The app's frame never takes them: only the holder of a dashboard's tiles
  //   def(L, app)             -> the default colour a tile's card offers: the theme's brand, "Theme colour"; with the house theme `app`
  //                              (the app colour, "App colour")
  //   step(was, now)          -> whether choosing `now` where `was` stands is a change (one step of Undo)
  // A design theme's sections Dashboards and Data (observation 430, step DT3 of docs/briefs/DT.md): each follows the theme's Basics or
  // sets its own, and what a section sets is kept beside the theme's values only while it sets its own (`dash`, `data`), as `basics` is.
  //   dash(v)                 -> the Dashboards section's own values, cleaned, or null (it follows): { colours: { brand, + the shades set
  //                              by hand }, heading, body (a font's name, "" the house's), r?, border?, shadow? (its tiles) }
  //   data(v)                 -> the Data section's own values, cleaned, or null (it follows): { head: the header's tint ("" none,
  //                              "theme" the brand of the theme's Basics, or a colour), fig: the figures' colour ("" as the text, "theme"
  //                              Basics', or a colour), lines: 1 | 0 (the lines between rows), tot?: the Total's colour (none: the
  //                              figures'), bar?: a ranked list's bars (none: Basics' brand), heading?, body?: its two fonts' names
  //                              (none: Basics') }
  //                              The same rules as `dash` and `data` in functions/api/store.js: change them together (tools/check-store.mjs)
  //   wear(slides, values, o) -> what a dashboard wears of a theme: `slides` what its slides wear ({ colours, look }), `values` the
  //                              theme's own values (`colours`, `basics`, `dash`, `data`; none for the built-in look and a theme a file carries: as
  //                              its slides, its tables as the house has them), `o.shades(colours)` the build's rule that fills in a
  //                              brand's shades -> { colours, look: { fonts, tiles }, data? } for `of`. What is drawn in a section is
  //                              controlled by that section, else by Basics, never by another section (observations 463 and 472):
  //                              following, a dashboard wears Basics alone, its tiles as the app draws them; its tables and lists take
  //                              the Data section's values, else Basics': never a colour, a font or a tile of the slides', never one of
  //                              the dashboards' on a table
  //   basics(slides, values, o) -> what the theme's Basics say, for the sections that follow: { colours: the Brand colour with the shades
  //                              the build works out from it, fonts: { heading, body } }: a shade set by hand among the slides' Colours
  //                              is the slides' alone
PORTAL.dlook = (function () {
  function C() { return PORTAL.canvas; }
  var KEY = /^(std|t[a-z0-9]{1,40})$/;
  function clean(v) { v = typeof v === "string" ? v.trim() : ""; return KEY.test(v) ? v : ""; }
  function fam(f) { return typeof f === "string" ? f.replace(/["\\;{}<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 60) : ""; }
  function stack(hf) { var n = hf && typeof hf === "object" ? fam(hf.family) : ""; return [n ? '"' + n + '"' : "", hf && typeof hf.fallback === "string" ? hf.fallback.replace(/[;{}<>\\]/g, "") : ""].filter(Boolean).join(", "); }
  function face(name, hf) { var n = fam(name); return n && n !== fam((hf || {}).family) ? ['"' + n + '"', stack(hf)].filter(Boolean).join(", ") : stack(hf); }
  var HEX6 = /^#[0-9A-Fa-f]{6}$/, SHADES = ["brand", "strong", "ink", "deep", "title", "titleOnDark"], FONT = /^[^"\\;:<>{}()\/\u0000-\u001f]{1,60}$/;
  function obj(v) { return !!v && typeof v === "object" && !Array.isArray(v); }
  function hx(v) { return typeof v === "string" && HEX6.test(v) ? v.toUpperCase() : ""; }
  function fnt(v) { return typeof v === "string" && FONT.test(v) ? v : ""; }
  function dash(v) {
    if (!obj(v) || !obj(v.colours) || !hx(v.colours.brand)) return null;
    var out = { colours: {}, heading: fnt(v.heading), body: fnt(v.body) };
    SHADES.forEach(function (k) { var h = hx(v.colours[k]); if (h) out.colours[k] = h; });
    if (typeof v.r === "number" && isFinite(v.r)) out.r = Math.max(0, Math.min(32, Math.round(v.r)));
    if (v.border === 0 || v.border === 1) out.border = v.border; if (v.shadow === 0 || v.shadow === 1) out.shadow = v.shadow;
    return out;
  }
  function tint(v) { return v === "theme" ? "theme" : hx(v); }
  function data(v) {
    if (!obj(v)) return null;
    var out = { head: tint(v.head), fig: tint(v.fig), lines: v.lines === 0 ? 0 : 1 };
    ["tot", "bar"].forEach(function (k) { var h = hx(v[k]); if (h) out[k] = h; }); ["heading", "body"].forEach(function (k) { var f = fnt(v[k]); if (f) out[k] = f; });
    return out;
  }
  function basics(slides, values, o) {
    var lk = obj(slides.look) ? slides.look : {}, v = obj(values) ? values : {}, b = obj(v.basics) && hx(v.basics.brand) ? v.basics : null, f = b || lk.fonts || {};
    var own = b || (obj(v.colours) && hx(v.colours.brand)), shades = o && typeof o.shades === "function" ? o.shades : function (c) { return c; };
    return { colours: own ? shades({ brand: hx(b ? b.brand : slides.colours.brand) }) : slides.colours, fonts: { heading: fnt(f.heading), body: fnt(f.body) } };      // no colour of the theme's own: the build's, as they are
  }
  function wear(slides, values, o) {
    if (!obj(slides) || !obj(slides.colours)) return null;
    var lk = obj(slides.look) ? slides.look : {}, out = { colours: slides.colours, look: { fonts: lk.fonts || {}, tiles: lk.tiles || {} } };
    if (!obj(values)) return out;
    var B = basics(slides, values, o), d = dash(values.dash), t = data(values.data) || { head: "theme", fig: "theme", lines: 1 }, c = B.colours;
    if (d) { out.colours = o && typeof o.shades === "function" ? o.shades(d.colours) : d.colours; out.look = { fonts: { heading: d.heading, body: d.body }, tiles: {} }; ["r", "border", "shadow"].forEach(function (k) { if (d[k] != null) out.look.tiles[k] = d[k]; }); }
    else { out.colours = c; out.look = { fonts: B.fonts, tiles: {} }; }
    // a table's "theme" colour is Basics' small-text shade on the light face and its brand on the dark one (`ink`), as a holder's own
    // colour is read. The Total takes the figures' colour until it has its own; with the figures as the text it stands in Basics', as
    // the house draws a Total. On the dark face Basics' brand is the brand as that face shows it, as ink and as the bars that follow
    // Basics (`bar2`), lightened where it would not stand on the dark ground (observation 464, "Mend the rule": the canvas's `lit`); a
    // bar colour chosen in Data is that colour on both faces
    var dkb = hx(c.brand) && C().lit ? C().lit(hx(c.brand)) : hx(c.brand);
    out.data = { head: t.head === "theme" ? hx(c.brand) : t.head, fig: t.fig, tot: t.tot || t.fig || "theme", bar: t.bar || hx(c.brand), bar2: t.bar ? "" : dkb, ink: [hx(c.ink) || hx(c.strong) || hx(c.brand), dkb],
      fonts: { heading: t.heading || B.fonts.heading, body: t.body || B.fonts.body }, lines: t.lines };
    return out;
  }
  function of(wear, o) {
    o = o || {};
    if (!wear || typeof wear !== "object" || !wear.colours || !C().hex(wear.colours.brand)) return { worn: false };
    var P = C().palette(wear.colours, o.th), lk = wear.look && typeof wear.look === "object" ? wear.look : {}, fn = lk.fonts || {}, hf = o.fonts || {}, t = lk.tiles || {}, tile = {};
    if (typeof t.r === "number" && isFinite(t.r)) tile.r = Math.max(0, Math.min(32, Math.round(t.r)));      // what the theme changes of its tiles, and only that (`tiles` in the theme's Look)
    if (t.border === 0 || t.border === 1) tile.border = t.border;
    if (t.shadow === 0 || t.shadow === 1) tile.shadow = t.shadow;
    var L = { worn: true, palette: P, tokens: C().tokens(wear.colours), series: [P.brand, P.strong, P.deep], figure: P.strong, title: C().hex(wear.colours.title) || P.strong,
      fonts: { title: face(fn.heading, hf.title), read: face(fn.body, hf.reading) }, tile: tile, def: { hex: P.brand, words: "Theme colour" } };
    // its tables, lists and data views: the header's tint, the figures', the Total's and the bars' colours ("theme": Basics', of the face
    // that shows), the two typefaces and the lines between rows (steps DT3 and TH-A)
    var dt = obj(wear.data) ? wear.data : null, ink = dt && Array.isArray(dt.ink) ? dt.ink.map(hx) : [], two = !!(ink[0] && ink[1]), df = dt && obj(dt.fonts) ? dt.fonts : {}, one = function (v) { return v === "theme" ? (two ? "theme" : "") : hx(v); };
    if (dt) L.data = { head: hx(dt.head), fig: one(dt.fig), tot: one(dt.tot), bar: hx(dt.bar), bar2: hx(dt.bar2), ink: two ? ink.slice(0, 2) : null, fonts: { title: face(df.heading, hf.title), read: face(df.body, hf.reading) }, lines: dt.lines === 0 ? 0 : 1 };
    return L;
  }
  function vars(L) {
    if (!L || !L.worn) return [];
    var out = [];
    String(L.tokens || "").split(";").forEach(function (d) { var at = d.indexOf(":"); if (at > 0) out.push([d.slice(0, at), d.slice(at + 1)]); });
    if (L.fonts.title) out.push(["--font-title", L.fonts.title]);
    if (L.fonts.read) { out.push(["--font-read", L.fonts.read]); out.push(["--font", L.fonts.read]); }
    if (L.tile.r != null) out.push(["--wg-tr", L.tile.r + "px"]);
    if (L.data) {                                                     // a table's header stands on the tint laid thin over the tile's own ground, light or dark
      var D = L.data, say = function (n, v) { if (v) out.push([n, v === "theme" ? "var(--dt-ink)" : v]); };
      if (D.head) out.push(["--dt-head", "color-mix(in srgb," + D.head + " 14%,var(--panel))"]);
      if (D.ink) { out.push(["--dt-ink-l", D.ink[0]]); out.push(["--dt-ink-d", D.ink[1]]); }      // the stylesheet reads the one of the face that shows (`--dt-ink`)
      say("--dt-fig", D.fig); say("--dt-tot", D.tot); say("--dt-bar", D.bar); say("--dt-bar-d", D.bar2); say("--dt-title", D.fonts.title); say("--dt-read", D.fonts.read);
      if (D.lines === 0) out.push(["--dt-line", "transparent"]);
    }
    return out;
  }
  function def(L, app) { return L && L.worn ? { hex: L.def.hex, words: L.def.words } : app || null; }
  function step(was, now) { return clean(was) !== clean(now); }
  return { clean: clean, of: of, vars: vars, def: def, step: step, dash: dash, data: data, basics: basics, wear: wear, SHADES: SHADES };
})();
