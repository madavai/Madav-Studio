  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: canvasOfT, carryBase, carryTheme, contrast, copy, cssOn, curve, curveBox, curveSvg, cvFace, cvFacts, framed, frameOf, hexOf, hintInk, house,
    ink, inkF, legible, lit, litShade, lookOf, looks, lum, mix, ON_LEAST, onAcc, paintOf, palette, reface, resolve, rgba, scratch, sizeOf, std,
    styled, TEXT_STYLES, textStyle, themeNow, tilesBase, tlook, tokens, TS_KEYS, unfilled, whiter, WORD_STYLES, wordCss, wordStyle, worn, WS_KEYS
  uses model.js: F_COL, FITS, fmt, font, G, gradOf, HEX, isObj, KINDS, LIMITS, line, LINES, on, r2, SIZES, texture, TILE, TILES, TOKENS, WARPS
  uses tables.js: tcover, tres, TRULES, TSTYLE, TSTYLES
  uses objects.js: themeOf
  */
  // ---- colours: a token is read against the theme the slide wears -------------------------------------------------------
  // the brand's shades (brand, strong, ink, deep: the theme's colours, by default the ones slides wear, `worn`) and
  // the house face's (dark, grey, panel: its light face's text, quiet text and tile, PORTAL.theme); white is white
  function lum(hex) { var v = parseInt(String(hex).slice(1), 16), c = [v >> 16 & 255, v >> 8 & 255, v & 255].map(function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  // what small words need against a ground (one colour, or both ends of a gradient: `g.a`, `g.b`): 4.5 to 1
  function legible(hex, g) { return Math.min(contrast(hex, g.a), g.b ? contrast(hex, g.b) : 99) >= 4.5; }
  // ---- readable on every Brand colour (observation 464; the owner, 22 December 2026: "Mend the rule": "the words on a brand-coloured
  // button are white or the brand's dark shade, whichever reads; in the dark face a very dark brand is shown lightened until it stands
  // out; Madav's own blue stays as it is"). Two shades more of a brand, worked out and never kept; the same rule as `on_accent` and
  // `lit` in engine/company.py (tests/test_brand.py holds the two equal):
  //   onAcc(brand, deep, th) -> the words on a fill of the brand: the house's own (white) wherever it stands 2 to 1 on the brand, so
  //                             the house's accent keeps its white words; on a paler brand the brand's dark shade
  //   lit(brand, th)         -> the brand as the dark face shows it, as ink and as a fill: itself where it stands 4.5 to 1 on the dark
  //                             face's lighter panel (`panel2`, the ground of its menus and windows; the house's own quiet text
  //                             stands so), else mixed with white a hundredth at a time until it does
  var ON_LEAST = 2, LIT_LEAST = 4.5;
  function whiter(hex, share) { var v = parseInt(hex.slice(1), 16); return "#" + [v >> 16 & 255, v >> 8 & 255, v & 255].map(function (x) { var y = Math.floor(x + (255 - x) * share + 0.5); return (y < 16 ? "0" : "") + y.toString(16); }).join("").toUpperCase(); }
  function onAcc(brand, deep, th) { var w = hexOf(themeNow(th).onAccent) || "#FFFFFF", b = hexOf(brand), d = hexOf(deep); return !b || contrast(w, b) >= ON_LEAST || !d || contrast(d, b) <= contrast(w, b) ? w : d; }
  function lit(brand, th) {
    var b = hexOf(brand), dk = (themeNow(th).faces || {}).dark || {}, g = hexOf(dk.panel2) || hexOf(dk.panel); if (!b || !g) return b;
    for (var s = 0; s <= 100; s++) { var m = whiter(b, s / 100); if (contrast(m, g) >= LIT_LEAST) return m; }
    return "#FFFFFF";
  }
  // a shade of the brand (its strong shade) as the dark face shows it: itself while the brand needs no lightening there, so a brand
  // already bright keeps its own shades to the letter (the house's blue); a brand shown lightened gives its shades that colour
  function litShade(brand, shade, th) { var b = hexOf(brand), s = hexOf(shade) || b, l = lit(b, th); return !b || String(l).toUpperCase() === b.toUpperCase() ? s : l; }
  // ---- a slide's own things in the other face (round step R8b; what R8 left: a page delivered as a slide's things keeps its
  // colours, so on a ground that turns dark its tiles stayed light). One rule on plain values, naming no page, theme or kind of thing:
  // `reface(objs, dark)` -> the things with their typed colours (#RRGGBB; a theme's token is left) brought to a dark or a light
  // ground: a fill or a line without colour (a white tile, a grey rule) and the colour of words have their lightness mirrored where
  // they stand on the wrong side for that ground; a coloured fill stays. Asked twice for the same face it changes nothing more.
  // The theme's White and its panel as a FILL are white tiles too (step FX14): left white on a dark ground, the words on them, made light, could not be read
  function reface(objs, dark) {
    function flip(c, words) {
      var m = typeof c === "string" ? /^#([0-9a-f]{6})$/i.exec(c) : null; if (!m) return c;
      var v = parseInt(m[1], 16), r = (v >> 16 & 255) / 255, g = (v >> 8 & 255) / 255, b = (v & 255) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
      if (!words && d > 0.14) return c;                                // a coloured fill or line stays
      if (dark ? l < 0.5 === !words : l > 0.5 === !words) return c;    // on the right side already
      var sat = d ? d / (1 - Math.abs(2 * l - 1)) : 0, h = !d ? 0 : mx === r ? ((g - b) / d + 6) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      var l2 = Math.max(0.1, Math.min(1, 1.1 - l)), c2 = (1 - Math.abs(2 * l2 - 1)) * sat, x = c2 * (1 - Math.abs(h % 2 - 1)), k = l2 - c2 / 2, q = h < 1 ? [c2, x, 0] : h < 2 ? [x, c2, 0] : h < 3 ? [0, c2, x] : h < 4 ? [0, x, c2] : h < 5 ? [x, 0, c2] : [c2, 0, x];
      return "#" + q.map(function (u) { u = Math.max(0, Math.min(255, Math.round((u + k) * 255))).toString(16).toUpperCase(); return u.length < 2 ? "0" + u : u; }).join("");
    }
    function fmt(f) { if (!f || typeof f !== "object") return; ["fill", "fill2", "ln"].forEach(function (k) { if (f[k]) f[k] = flip(dark && k !== "ln" && (f[k] === "white" || f[k] === "panel") ? "#FFFFFF" : f[k], false); }); if (f.c) f.c = flip(f.c, true); }
    function paras(ps) { (Array.isArray(ps) ? ps : []).forEach(function (p) { (p && Array.isArray(p.runs) ? p.runs : []).forEach(function (rn) { if (rn && rn.c) rn.c = flip(rn.c, true); }); if (p && p.mk && p.mk.c) p.mk.c = flip(p.mk.c, true); }); }
    return (Array.isArray(objs) ? objs : []).map(function (q0) {
      if (!q0 || typeof q0 !== "object" || q0.of === "theme") return q0;
      var q = JSON.parse(JSON.stringify(q0)); fmt(q.f); paras(q.paras);
      (Array.isArray(q.rows) ? q.rows : []).forEach(function (row) { (Array.isArray(row) ? row : []).forEach(function (c) { if (c) { fmt(c.f); paras(c.paras); } }); });
      return q;
    });
  }
  function hexOf(c) {                                                 // a colour as a stylesheet writes it -> #RRGGBB ("" when it is none)
    if (typeof c !== "string") return "";
    var t = c.trim(), m;
    if (/^#[0-9a-f]{3}$/i.test(t)) t = "#" + t.slice(1).split("").map(function (x) { return x + x; }).join("");
    if (/^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(t)) return t.slice(0, 7).toUpperCase();
    m = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(t);
    return m ? "#" + [m[1], m[2], m[3]].map(function (x) { var k = Math.max(0, Math.min(255, Math.round(+x))); return (k < 16 ? "0" : "") + k.toString(16); }).join("").toUpperCase() : "";
  }
  function themeNow(th) { return th && th.faces ? th : G.PORTAL.theme || {}; }
  // What slides wear with no theme said (round step R1): the default design theme's colours (PORTAL.company.slides, written by
  // brand.js and carried by a file's boot script), else the app's own. A theme's colours act on slides only; the app's pages
  // wear the app's colour, so whoever draws a slide asks here, never PORTAL.company.colours.
  function worn() { var c = G.PORTAL.company || {}; return c.slides || c.colours || {}; }
  // A set of colours as the stylesheets' own tokens (the names of `css` in engine/company.py), for whatever is drawn as a slide:
  // a canvas's root, a page shown as a slide. Shades a set leaves out follow by the rules of the build (titles as the strong
  // shade, the dark face's title three fifths white).
  function tokens(colours) {
    var c = colours || worn(), b = hexOf(c.brand); if (!b) return "";
    var s = hexOf(c.strong) || b, i = hexOf(c.ink) || s, d = hexOf(c.deep) || s, rgb = function (h) { var v = parseInt(h.slice(1), 16); return (v >> 16 & 255) + "," + (v >> 8 & 255) + "," + (v & 255); };
    var td = hexOf(c.titleOnDark) || "#" + [1, 3, 5].map(function (k) { var x = parseInt(b.slice(k, k + 2), 16), y = Math.round(x + (255 - x) * 0.6); return (y < 16 ? "0" : "") + y.toString(16); }).join("").toUpperCase();
    var lt = lit(b);                                                  // the words on a fill of the brand, and the brand as the dark face shows it (observation 464)
    return "--brand:" + b + ";--brand-rgb:" + rgb(b) + ";--brand-strong:" + s + ";--brand-strong-rgb:" + rgb(s) + ";--brand-ink:" + i + ";--brand-deep:" + d + ";--brand-deep-rgb:" + rgb(d) +
      ";--brand-title:" + (hexOf(c.title) || s) + ";--brand-title-dark:" + td + ";--on-acc:" + onAcc(b, d) + ";--brand-lit:" + lt + ";--brand-lit-rgb:" + rgb(lt) + ";--brand-strong-lit:" + litShade(b, s);
  }
  function palette(colours, th) {
    colours = colours || worn(); var lf = (themeNow(th).faces || {}).light || {}, out = {};
    ["brand", "strong", "ink", "deep"].forEach(function (k) { out[k] = hexOf(colours[k]); });
    out.strong = out.strong || out.brand; out.ink = out.ink || out.strong; out.dark = hexOf(lf.text); out.grey = hexOf(lf.text3); out.panel = hexOf(lf.panel);
    ["ok", "warn", "bad"].forEach(function (k) { var h = hexOf(lf[k]); if (h) out[k] = h; });      // good, middling and bad by value: a table's arrows and dots, a figure below zero in red (step N15b)
    out.deep = out.deep || out.dark; out.white = "#FFFFFF";
    // a page's own colour names (plan step OL2: one rule of names; model.js PAGE_INKS): the titles' colour, the text and the quiet
    // text, the second and the third colour, as the theme's light face has them
    out.title = hexOf(colours.title) || out.strong; out.tx = out.dark; out.tx2 = hexOf(lf.text2) || out.grey;
    [["s2", "second"], ["s3", "third"]].forEach(function (k) { var h = hexOf(lf[k[1]]); if (h) out[k[0]] = h; });
    return out;
  }
  function ink(c, P) { return typeof c !== "string" || c === "none" ? "" : HEX.test(c) ? c.toUpperCase() : P[c] || ""; }
  // the ink of a hint (an empty title's, an empty place's words): the quiet grey where it can be read on what lies behind it, else the white or
  // the dark that can (step SL1, F225). `q`: the thing, whose ground is a filled shape under it (a theme's band), or null for the ground alone
  function hintInk(q, objs, ground, P) {
    var at = ground || "#FFFFFF", g = ink("grey", P);
    if (q) (objs || []).some(function (b) { if (b === q || b.id === q.id) return true; var c = b.k === "shape" && !b.hide && b.f ? ink(b.f.fill, P) : ""; if (c && !(b.f.fa > 50) && b.x <= q.x + 0.05 && b.x + b.w >= q.x + Math.min(q.w, 2) && b.y <= q.y + q.h / 2 && b.y + b.h >= q.y + q.h / 2) at = c; return false; });
    var d = ink("dark", P) || g; return g && contrast(g, at) >= 4.5 ? g : !d || contrast("#FFFFFF", at) >= contrast(d, at) ? "#FFFFFF" : d;
  }
  function inkF(f, P) {                                               // a format with its colours written out (a colour that is none is left out)
    if (!f) return null; var o = {};
    Object.keys(f).forEach(function (k) { if (F_COL.indexOf(k) >= 0) { var c = ink(f[k], P); if (c) o[k] = c; } else if (k === "fx" || k === "tfx") o[k] = f[k].map(function (e) { var q = copy(e); ["c", "dc", "cc"].forEach(function (n0) { if (q[n0]) q[n0] = ink(q[n0], P); }); return q; }); else if (k === "gs" || k === "lgs") o[k] = f[k].map(function (e) { var q = copy(e); q.c = ink(q.c, P) || P.dark || ""; return q; }); else o[k] = f[k]; });
    return Object.keys(o).length ? o : null;
  }
  // a fill of another kind made ready to draw (round step R11): its picture's address (`fsrc`; the theme's by its place, or the slide's
  // own), a texture's tile (`fsrc`, `ftw` and `fth` in points), the slide's ground (`fill`, the ground's colour); `f` is a format inkF wrote
  function paintOf(f, q, files, ground) {
    if (!f || !f.fk) return f;
    if (f.fk === "pic") { var fp = f.fpic || {}, src = typeof fp.src === "string" ? fp.src : typeof fp.p === "number" ? ((files || {}).spics || [])[fp.p] : ""; if (src) f.fsrc = src; }
    else if (f.fk === "tex") { var t = texture(f.tex, f.fill); f.fsrc = t.url; f.ftw = t.w * 0.75; f.fth = t.h * 0.75; }
    else if (f.fk === "bg") f.fill = hexOf(ground) || "#FFFFFF";
    return f;
  }
  // ---- words: their own fill, outline and effects, columns and a stacked direction (round step R13; the owner's observations 50 and
  // 52), and the two galleries that dress a text at one click. One rule says how words look on the page (`wordCss`), read by the
  // renderer for a text and by present.js for a shape's words; the galleries are values made from the theme's look, never a drawing
  // of their own, and name no slide, theme or company. `col(c)` writes a colour of the format as the page writes it (a token read
  // against the theme, or a colour already written out); `k`: pixels to the point. -> { box, para }: properties for the words' box and
  // for each paragraph (a gradient is laid on each line, so a box's own fill stays its own)
  function wordCss(f, col, k) {
    var box = {}, para = {}; if (!isObj(f)) return { box: box, para: para };
    var hex = function (c) { var v = col(c); return HEX.test(v || "") ? v : ""; }, ra = function (c, a) { var h = hex(c); return h ? rgba(h, a) : ""; };
    if (f.tfk === "grad") { var a = hex(f.c) || hex("dark"), b = hex(f.tc2); if (a && b) { para.backgroundImage = "linear-gradient(" + ((f.tga != null ? f.tga : 90) + 90) + "deg," + a + "," + b + ")"; para.webkitBackgroundClip = "text"; para.backgroundClip = "text"; para.webkitTextFillColor = "transparent"; } }
    else if (f.tfk === "none") box.webkitTextFillColor = "transparent";
    var ln = hex(f.tln); if (ln) box.webkitTextStroke = Math.max(0.5, (f.tlw != null ? f.tlw : 1) * k) + "px " + ln;
    var sh = [];
    (f.tfx || []).forEach(function (e) {
      var c0 = e.c || "dark", a = (e.a != null ? e.a : 35) / 100;
      if (e.t === "drop") { var c = ra(c0, a); if (c) sh.push((e.x != null ? e.x : 2) * k + "px " + (e.y != null ? e.y : 2) * k + "px " + (e.b != null ? e.b : 3) * k + "px " + c); }
      else if (e.t === "glow") { var g = ra(e.c || "brand", a), gb = (e.b != null ? e.b : 8) * k; if (g) sh.push("0 0 " + gb / 3 + "px " + g, "0 0 " + gb / 1.5 + "px " + g, "0 0 " + gb + "px " + g); }
      else if (e.t === "refl") { var rs = e.s != null ? e.s : 50, rr = e.a != null ? e.a : 50; box.webkitBoxReflect = "below " + (e.d || 0) * k + "px linear-gradient(transparent " + (100 - rs) + "%, " + rgba("#FFFFFF", rr / 100) + ")"; }
    });
    if (sh.length) box.textShadow = sh.join(",");
    if (f.cols >= 2) { box.display = "block"; box.columnCount = String(f.cols); box.columnGap = (f.cgap != null ? f.cgap : 0.3) * 72 * k + "px"; box.columnFill = "auto"; }
    if (f.dir === "stk") { box.writingMode = "vertical-rl"; box.textOrientation = "upright"; }
    return { box: box, para: para };
  }
  // ---- words on a curve (round step R6d; decision 799: what R6c left of a file's things). One rule says the curve a text's words
  // follow in its box, as the presentation file's own warps name them: `arch` over the top, `archdn` under the foot, `circle` all
  // round, starting at the left. It names no slide or file and draws nothing:
  //   curve(warp, w, h, size, chars?) -> { d, len, size } (an SVG path in the box's own pixels, the length the words are spread along and
  //   the size they take) | null
  // `curveSvg(doc, warp, text, w, h, size)` draws the words on it (an SVG of the box's size, in the colour and face of what holds it)
  var cvN = 0;
  function curvePath(warp, w, h, z) {
    var ins = warp === "archdn" ? z * 0.25 : z * 0.74, rx = Math.max(1, w / 2 - ins), ry = Math.max(1, h / 2 - ins), cx = w / 2, cy = h / 2;
    var per = Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry))), F = function (v) { return Math.round(v * 100) / 100; };
    var a = "A" + F(rx) + " " + F(ry) + " 0 ", L = "M" + F(cx - rx) + " " + F(cy) + " ";
    if (warp === "circle") return { d: L + a + "1 1 " + F(cx + rx) + " " + F(cy) + " " + a + "1 1 " + F(cx - rx) + " " + F(cy), len: F(per * 0.98) };
    return { d: L + a + (warp === "arch" ? "0 1 " : "0 0 ") + F(cx + rx) + " " + F(cy), len: F(per / 2 * 0.98) };
  }
  // `chars`: how many letters the words hold; given, their size is fitted to the curve as a presentation program fits words on one (as
  // large as lets them run its length, never larger than the box's narrower half), and said back (`size`)
  function curve(warp, w, h, size, chars) {
    if (WARPS.indexOf(warp) < 0 || !(w > 0) || !(h > 0)) return null;
    var z = Math.max(1, +size || 12);
    if (chars > 0) { z = Math.min(w, h) / 2; for (var i = 0; i < 12; i++) z = Math.max(1, Math.min(Math.min(w, h) / 2, curvePath(warp, w, h, z).len / (chars * 0.55))); }
    var c = curvePath(warp, w, h, z); c.size = Math.round(z * 100) / 100; return c;
  }
  // the box in which the words of a curve are drawn at `size` (step TX1, point F189, decision 6098): a box as low as a line of words made them tiny. As wide
  // as it stands where a curve of that width can hold them (its height between `lo` of its width and all of it), else narrower or wider; -> { w, h }
  function curveBox(warp, w, size, chars, most) {
    var z = Math.max(1, +size || 12), n = Math.max(1, chars), lo = warp === "circle" ? 0.5 : 0.3, M = most || { w: Infinity, h: Infinity };
    function at(w0, h0) { return curve(warp, w0, h0, z, n).size; }
    function find(a, b, fn) { for (var i = 0; i < 30; i++) { var m = (a + b) / 2; if (fn(m) >= z) b = m; else a = m; } return b; }      // the least at which they reach their size
    var W = Math.min(w, M.w);
    if (at(W, W * lo) > z) { W = find(z, W, function (v) { return at(v, v * lo); }); return { w: W, h: W * lo }; }
    if (at(W, Math.min(W, M.h)) < z) W = Math.min(M.w, find(W, W + n * z * 2, function (v) { return at(v, Math.min(v, M.h)); }));
    return { w: W, h: Math.min(M.h, find(W * lo, Math.max(W, W === M.w ? M.h : W), function (v) { return at(W, v); })) };
  }
  function curveSvg(doc, warp, text, w, h, size) {
    var words = String(text || "").replace(/\n+/g, " ").replace(/\s+$/, ""), c = curve(warp, w, h, size, words.length), NS = "http://www.w3.org/2000/svg"; if (!c || !doc || !words.trim()) return null;
    var sv = doc.createElementNS(NS, "svg"), id = "cvw" + (++cvN), p = doc.createElementNS(NS, "path"), t = doc.createElementNS(NS, "text"), tp = doc.createElementNS(NS, "textPath");
    sv.setAttribute("viewBox", "0 0 " + w + " " + h); sv.setAttribute("class", "cv-curve"); sv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none";
    p.setAttribute("id", id); p.setAttribute("d", c.d); p.setAttribute("fill", "none"); sv.appendChild(p);
    t.setAttribute("fill", "currentColor"); t.setAttribute("font-size", String(c.size)); t.setAttribute("xml:space", "preserve"); t.style.whiteSpace = "pre";
    tp.setAttribute("href", "#" + id); tp.setAttribute("textLength", String(c.len)); tp.setAttribute("lengthAdjust", "spacing");
    tp.textContent = words; t.appendChild(tp); sv.appendChild(t);
    return sv;
  }
  function cssOn(n, props) { Object.keys(props || {}).forEach(function (x) { n.style[x] = props[x]; }); }
  // the gallery of text styles made from the theme's look (`L`: its sizes; `faces`: its heading and body typefaces): one click dresses
  // the chosen text; a style names the keys it sets (`TS_KEYS`), which it clears first
  var TEXT_STYLES = [["title", "Title"], ["heading", "Heading"], ["subheading", "Subheading"], ["body", "Body"], ["quote", "Quote"], ["caption", "Caption"], ["label", "Label"]];
  var TS_KEYS = ["font", "pt", "fw", "b", "i", "c", "ls"];
  function textStyle(name, L, faces) {
    var z = (L && L.sizes) || {}, fc = faces || {}, S = function (k, d) { return typeof z[k] === "number" ? z[k] : d; }, out;
    if (name === "title") out = { font: fc.head, pt: S("title", 28), fw: 700, c: "strong" };
    else if (name === "heading") out = { font: fc.head, pt: S("heading", 18), fw: 600, c: "strong" };
    else if (name === "subheading") out = { font: fc.head, pt: S("subtitle", 14), fw: 500, c: "ink" };
    else if (name === "body") out = { font: fc.body, pt: S("body", 12), fw: 400, c: "dark" };
    else if (name === "quote") out = { font: fc.body, pt: S("subtitle", 14), fw: 400, i: 1, c: "ink" };
    else if (name === "caption") out = { font: fc.body, pt: S("small", 9), fw: 400, c: "grey" };
    else if (name === "label") out = { font: fc.body, pt: S("small", 9), fw: 600, c: "grey", ls: 0.5 };
    else return null;
    if (!font(out.font || "")) delete out.font;
    return out;
  }
  // the gallery of decorative word styles for big headings: outlined, gradient-filled, shadowed, glowing and reflected letters, all in
  // the theme's own colours; a word style names the keys it sets (`WS_KEYS`), which it clears first ("plain" takes them all off)
  var WORD_STYLES = [["plain", "Plain"], ["outline", "Outline"], ["hollow", "Hollow"], ["gradient", "Gradient"], ["deep", "Deep"], ["shadow", "Shadow"], ["lifted", "Lifted"], ["glow", "Glow"], ["neon", "Neon"], ["reflect", "Reflection"]];
  var WS_KEYS = ["tfk", "tc2", "tga", "tln", "tlw", "tfx"];
  function wordStyle(name) {
    var W = {
      plain: {},
      outline: { c: "brand", tln: "deep", tlw: 1, fw: 700 },
      hollow: { tfk: "none", tln: "strong", tlw: 1.5, fw: 700 },
      gradient: { c: "brand", tfk: "grad", tc2: "strong", fw: 700 },
      deep: { c: "strong", tfk: "grad", tc2: "deep", tga: 0, fw: 700 },
      shadow: { c: "strong", tfx: [{ t: "drop", x: 2, y: 2, b: 3, a: 45, c: "dark" }], fw: 700 },
      lifted: { c: "brand", tfx: [{ t: "drop", x: 0, y: 4, b: 8, a: 30, c: "dark" }], fw: 700 },
      glow: { c: "strong", tfx: [{ t: "glow", b: 10, a: 55, c: "brand" }], fw: 700 },
      neon: { c: "white", tln: "brand", tlw: 0.75, tfx: [{ t: "glow", b: 12, a: 70, c: "brand" }], fw: 700 },
      reflect: { c: "strong", tfx: [{ t: "refl", a: 40, s: 45, d: 0, b: 0 }], fw: 700 }
    };
    return Object.prototype.hasOwnProperty.call(W, name) ? copy(W[name]) : null;
  }
  // a style laid on a format: the keys it names cleared, then its own (a word style keeps the words' size and typeface)
  function styled(f, kind, name, L, faces) {
    var o = isObj(f) ? copy(f) : {}, v = kind === "word" ? wordStyle(name) : textStyle(name, L, faces); if (!v) return o;
    (kind === "word" ? WS_KEYS : TS_KEYS).forEach(function (x) { delete o[x]; });
    return Object.assign(o, v);
  }
  function rgba(hex, a) { var v = parseInt(hex.slice(1), 16); return "rgba(" + (v >> 16 & 255) + "," + (v >> 8 & 255) + "," + (v & 255) + "," + Math.round(a * 1000) / 1000 + ")"; }
  function copy(v) { return v == null ? v : JSON.parse(JSON.stringify(v)); }
  // one colour laid over another at a strength (0 to 1), as the page shows a tint on a ground
  function mix(hex, under, a) { var x = parseInt(hex.slice(1), 16), y = parseInt(under.slice(1), 16), o = "#"; [16, 8, 0].forEach(function (s) { var k = Math.round((x >> s & 255) * a + (y >> s & 255) * (1 - a)); o += (k < 16 ? "0" : "") + k.toString(16); }); return o.toUpperCase(); }

  // ---- what a table shows, cell by cell and line by line (plan step S13b): the one rule the renderer, the presentation file and the
  // editing screen read. What a cell set by hand stands first (its fill, its words' colour, an edge: `f`, `bd`); then what the table's
  // style gives the part of the table the cell is (the header row, the total row, the first or the last column, where their switch
  // is on), then a banded row's or column's tint, then the style's fill of every cell, then the table's own fill. A line between two
  // cells is the one either of them set by hand (the upper or the left one first), else the line under the header row or over the
  // total row, else the style's line; the table's own edges likewise (its own outline before its style's). Words whose colour cannot
  // be read on their cell's own ground, where that is dark, are white (the rule of every word of a canvas, read against the cell).
  //   tlook(q, P, ground) -> { cell: [[{ part, fill, fill2, ink, bold, dark, bar? }]], h, v, ink(r, c, colour) }
  //     (`bar`: a data bar of a column coloured by value, { c, a, v: 0 to 1, k }; step S13c)
  //     (step N15b: `lit` the kind of rule that lit the cell ("hi", "top", "dup"), its fill the rule's colour; `icon` { s: "up" | "flat" |
  //     "down" | "dot", lv, c, k } an arrow or a dot by value, good, middling or bad; `spark` { s: "line" | "bar", v: [0 to 1], z, c, k }
  //     the row's figures, from its left, as a small line or bars, `z` where nought stands)
  //     a fill { c: "#RRGGBB", a: 0 to 1, k: what it was given as }; a line { c, a, w (points), d: "solid" | "dash" | "dot" }, or null
  //     h[r][c]: the line over row r at column c (r the count of rows: the table's foot); v[r][c]: the line before column c at row r
  //     (c the count of columns: its right side); no line inside a merged cell. A cell under a merged one shows what that one shows
  // Colour by value's facts (each column's figures, its least and most, what each cell is: `tcv`) and the columns a small line reads stand
  // in the rules file since step TE1c (PORTAL.cells.rules); here is the drawing: the colours and how strong each is
  var sparkCols = TRULES.sparkCols;
  // the columns coloured by value with their colours (`cvFacts`), and what that makes of one cell (`cvFace`): { fill, bar, tint (a cell a rule lights),
  // lit, icon, spark }, those it has. Asked by `tlook` and, step GF1b, for a chart that is a table (PORTAL.tablook), in the app and in a downloaded page
  function cvFacts(q, P) {
    var CV = TRULES.tcv(q);
    Object.keys(CV).forEach(function (c) {
      var K0 = CV[c], r = K0.r, hx = ink(r.col || "brand", P) || P.brand || P.strong || ""; if (!hx) { delete CV[c]; return; }
      K0.c = hx; K0.tok = r.col || "brand";
      K0.on.forEach(function (x) { if (!x || x === true) return; if (r.k === "spark") { x.c = hx; x.k = K0.tok; } else { var tk = x.lv === "up" ? "ok" : x.lv === "down" ? "bad" : "warn"; x.c = ink(tk, P) || P.strong || P.dark || ""; x.k = tk; } });
    });
    return CV;
  }
  function cvFace(K, i) {
    var o = {}, x = K && K.vals[i], on = K && K.on ? K.on[i] : null; if (!K) return o;
    if (x && K.k === "scale") o.fill = { c: K.c, a: K.hi > K.lo ? 0.08 + 0.52 * (x.v - K.lo) / (K.hi - K.lo) : 0.34, k: K.tok };
    if (x && K.k === "bars") o.bar = { c: K.c, a: 0.42, v: K.big > 0 ? Math.abs(x.v) / K.big : 0, k: K.tok };
    if (on === true) { o.lit = K.k; o.tint = { c: K.c, a: 0.24, k: K.tok }; } else if (on) o[K.k === "spark" ? "spark" : "icon"] = on;
    return o;
  }
  function tlook(q, P, ground) {
    q = tres(q);
    var S = TSTYLE[q.st] || TSTYLES[0][2], R = q.rows, n = R.length, m = R[0].length, cov = tcover(q), f0 = q.f || {}, gr = hexOf(ground) || "#FFFFFF", i, j;
    function tone(t) { var hx = t ? ink(t[0], P) : ""; return hx ? { c: hx, a: t[1] / 100, k: t[0] } : null; }
    function rule(t) { var hx = t ? ink(t[0], P) : ""; return hx ? { c: hx, a: t[1] / 100, w: t[2], d: "solid" } : null; }
    function mine(e) { if (e === 0) return null; if (!isObj(e)) return undefined; var hx = ink(e.c, P); return hx ? { c: hx, a: 1, w: e.w != null ? e.w : 1, d: e.d || "solid" } : undefined; }      // an edge set by hand: a line, none (null), or not set
    function part(a) { var c = R[a[0]][a[1]]; return (q.head && a[0] === 0) || c.r === "h" ? "head" : q.total && n > 1 && a[0] === n - 1 ? "total" : q.fcol && a[1] === 0 ? "fcol" : q.lcol && m > 1 && a[1] === m - 1 ? "lcol" : ""; }
    var base = ink(f0.fill, P) ? { c: ink(f0.fill, P), a: 1 - (+f0.fa || 0) / 100, k: f0.fill } : null;
    var box = ink(f0.ln, P) ? { c: ink(f0.ln, P), a: 1, w: f0.lw != null ? f0.lw : 1, d: f0.ld === "dash" || f0.ld === "dot" ? f0.ld : "solid" } : null;
    var cell = R.map(function (row) { return row.map(function () { return null; }); });
    // colour by value (plan step S13c): for a column that has a rule, the figures under the header row and over the total row, the
    // least and the most of them. A colour scale is the cell's ground, the rule's colour paler for the least and stronger for the
    // most (a cell's own fill, set by hand, stands before it); a data bar lies in the cell from its left, as long as its figure is
    // large beside the largest (`bar`: the renderer draws it; a presentation program's table has no twin for it)
    var CV = cvFacts(q, P);
    for (i = 0; i < n; i++) for (j = 0; j < m; j++) {
      var a = cov[i][j]; if (a[0] !== i || a[1] !== j) { cell[i][j] = cell[a[0]][a[1]]; continue; }
      var c0 = R[i][j], cf = c0.f || {}, p = part(a), sp = (p && S[p]) || {}, fill = null, fill2 = null, hand = ink(cf.fill, P), cv = cvFace(CV[j], i);
      if (hand) { fill = { c: hand, a: 1, k: cf.fill }; var h2 = ink(cf.fill2, P); if (h2) fill2 = { c: h2, a: 1, k: cf.fill2 }; }
      else if (cf.fill !== "none") fill = cv.fill || tone(sp.fill) || (p !== "head" && q.band && i % 2 === 1 ? tone(S.band) : null) || (p !== "head" && q.bcol && j % 2 === 1 ? tone(S.bcol) : null) || tone(S.body) || base;
      if (cv.tint && !hand && cf.fill !== "none") fill = cv.tint;      // a cell a rule lights (step N15b): a tint of its colour, under a fill set by hand
      // the cell's own ground (its fill over the slide's), where it is dark: the words on it are read against it
      var g1 = fill ? mix(fill.c, gr, fill.a) : gr, g2 = fill2 ? mix(fill2.c, gr, fill2.a) : "", dk = (g2 ? (lum(g1) + lum(g2)) / 2 : lum(g1)) < 0.2 ? (g2 ? { a: g1, b: g2 } : { a: g1 }) : null;
      var want = ink(cf.c, P) || (cf.fill == null ? ink(sp.c, P) : "") || ink(f0.c, P) || P.dark || "";      // a part's own colour of words goes with the part's own fill
      cell[i][j] = { part: p, fill: fill, fill2: fill2, ink: dk && want && !legible(want, dk) ? "#FFFFFF" : want, bold: !!sp.b, dark: dk };
      ["bar", "icon", "spark", "lit"].forEach(function (k) { if (cv[k]) cell[i][j][k] = cv[k]; });
    }
    var h = [], v = [];
    for (i = 0; i <= n; i++) { h.push([]); for (j = 0; j < m; j++) {
      var U = i > 0 ? cov[i - 1][j] : null, D = i < n ? cov[i][j] : null, lh;
      if (U && D && U[0] === D[0] && U[1] === D[1]) { h[i].push(null); continue; }
      var eu = U ? mine((R[U[0]][U[1]].bd || {}).b) : undefined, ed = D ? mine((R[D[0]][D[1]].bd || {}).t) : undefined;
      if (eu !== undefined) lh = eu; else if (ed !== undefined) lh = ed;
      else if (!U) lh = box || rule(S.top); else if (!D) lh = box || rule(S.foot);
      else lh = (part(U) === "head" && S.head && rule(S.head.under)) || (part(D) === "total" && S.total && rule(S.total.over)) || rule(S.h);
      h[i].push(lh || null);
    } }
    for (i = 0; i < n; i++) { v.push([]); for (j = 0; j <= m; j++) {
      var Lf = j > 0 ? cov[i][j - 1] : null, Rt = j < m ? cov[i][j] : null, lv;
      if (Lf && Rt && Lf[0] === Rt[0] && Lf[1] === Rt[1]) { v[i].push(null); continue; }
      var el0 = Lf ? mine((R[Lf[0]][Lf[1]].bd || {}).r) : undefined, er = Rt ? mine((R[Rt[0]][Rt[1]].bd || {}).l) : undefined;
      if (el0 !== undefined) lv = el0; else if (er !== undefined) lv = er;
      else lv = !Lf || !Rt ? box || rule(S.side) : rule(S.v);
      v[i].push(lv || null);
    } }
    return { cell: cell, h: h, v: v, ink: function (r, c, col) { var K = cell[r][c], hx = ink(col, P) || K.ink; return K.dark && hx && !legible(hx, K.dark) ? "#FFFFFF" : hx; } };
  }

  // ---- the house's own slides (themes/house.json "slides", handed to the page as PORTAL.theme.slides): its Cover, Main and
  // Closing in the house look, in the theme's tokens only. A new theme starts from them; "Standard" is them.
  var HOUSE = null, HOUSE_OF = null;
  function house(th) {
    var s = themeNow(th).slides;
    if (s !== HOUSE_OF || !HOUSE) { HOUSE_OF = s; HOUSE = themeOf(isObj(s) ? { v: 2, look: s.look, cover: s.cover, main: s.main, closing: s.closing } : {}) || { v: 2 }; }
    return copy(HOUSE);
  }
  // the house's look as it is kept, read and never changed (plan step PF2: `lookOf` is asked at every row of a pane and every move of a
  // drag, and copied the whole house, its three pages too, each time to read four values)
  function houseLook(th) { var s = themeNow(th).slides; if (s !== HOUSE_OF || !HOUSE) house(th); return HOUSE.look || {}; }
  function std(th) { return house(th); }
  // a slide made from scratch wears this: the house Main's title and subtitle (and its place for content), a white ground, no
  // logo, no page number and no shapes
  function scratch(th) {
    var h = house(th), m = h.main && h.main.objs || [];
    return { v: 2, look: h.look, main: { objs: m.filter(function (q) { return q.k === "title" || q.k === "subtitle" || q.k === "main"; }), ground: { c: "white" } } };
  }
  // the look a theme's slides wear: the house's, with what the theme changes laid over it
  function lookOf(t, th) {
    var hl = houseLook(th), l = t && t.look || {}, out = { size: l.size || hl.size || "16:9", sizes: {} };
    SIZES.forEach(function (k) { out.sizes[k] = (l.sizes && l.sizes[k]) || (hl.sizes && hl.sizes[k]) || 11; });
    var fn = Object.assign({}, hl.fonts || {}, l.fonts || {}); if (Object.keys(fn).length) out.fonts = fn;
    if (l.tiles) out.tiles = copy(l.tiles); if (l.band) out.band = 1; if (l.house) out.house = 1;
    if (ownSize(l.wh)) out.wh = [l.wh[0], l.wh[1]];                   // a page of a size of its own (the home's band on the editing screen, observation 458): said by whoever opens it, never kept (`themeOf` drops it)
    return out;
  }
  function ownSize(v) { return Array.isArray(v) && v.length === 2 && v[0] > 0 && v[1] > 0 && isFinite(v[0]) && isFinite(v[1]); }
  function sizeOf(L) { return ownSize(L.wh) ? { w: L.wh[0], h: L.wh[1] } : { w: 10, h: L.size === "4:3" ? 7.5 : 5.625 }; }
  function canvasOfT(t, which, th) { return t && t[which] ? t[which] : house(th)[which] || { objs: [] }; }
  // a box of Main is a place for content (a page's further tiles fill it); one with a look of its own (a fill, an outline) is
  // also drawn as that look
  function looks(q) { var f = q.f || {}; return !!(f.fill && f.fill !== "none") || !!(f.ln && f.ln !== "none"); }

  // ---- what a slide of one's own shows (plan, 3.9): its theme's Main without the guides (the place for content, a box with no
  // look of its own), each part as the theme has it or as this slide has it (`own`, by the part's id: hidden, or the part whole as the
  // slide changed it; observation 13c), the title and the subtitle with the slide's words (a subtitle with no words shows only while it
  // is made), then the slide's own objects. Its ground is its own, else its theme's Main's. The theme's objects are marked
  // `of: "theme"` (a build step shows the slide's own, one at a time; never the theme's), one the slide changed `mine` too.
  // `slide`: { title, lead, objs, own, bg }; `o.editor`: what is made.
  function resolve(theme, slide, o) {
    o = o || {}; slide = slide || {};
    var t = theme && theme.main ? theme : house(o.theme), L = lookOf(t, o.theme), S = sizeOf(L), own = isObj(slide.own) ? slide.own : {}, out = [], tm = t.main || { objs: [] }, none = null;
    (tm.objs || []).forEach(function (q) {
      if ((q.k === "main" || (q.k === "box" && !looks(q))) && !o.editor) return;
      if (q.hide && !o.editor) return;
      var w = isObj(own[q.id]) ? own[q.id] : null, id = q.id;
      if (w && typeof w.k !== "string") { if (w.hide) return; w = null; }
      if (w && w.k !== q.k) w = null;
      q = copy(w || q); q.id = id; q.of = "theme"; if (w) q.mine = 1; delete q.shows; delete q.se; delete q.on;      // a theme's part shows on every step (step S14b), and a click on it does nothing (step S14c)
      if (q.k === "title" || q.k === "subtitle") {
        q.t = line(q.k === "title" ? slide.title : slide.lead, LIMITS.words);
        if (q.k === "subtitle" && !q.t && !o.editor) { none = { x: q.x, y: q.y, w: q.w, h: q.h }; return; }
      }
      out.push(q);
    });
    if (none) out.forEach(function (q) { if (q.k === "title") q.none = none; });      // the place of the subtitle it has not: a long title may take it (`headFit`, step FX27)
    // a layout's place that holds nothing yet (`unfilled`) shows only where the slide is made: never where it is read, presented or written to a file
    (Array.isArray(slide.objs) ? slide.objs : []).forEach(function (q) { if (isObj(q) && (o.editor || !unfilled(q))) out.push(copy(q)); });
    var bg = typeof slide.bg === "string" && (HEX.test(slide.bg) || TOKENS.indexOf(slide.bg) >= 0) ? { c: slide.bg } : copy(tm.ground || { c: "white" });
    // its own ground picture stands in the place of its theme's (as kept: cleaned by `groundOwn` when the slide was)
    var gp = isObj(slide.pic) && typeof slide.pic.src === "string" && /^data:image\/(png|jpeg|webp|gif);base64,/.test(slide.pic.src) ? slide.pic : null;
    if (gp) { bg.pic = { src: gp.src, fit: FITS.indexOf(gp.fit) >= 0 ? gp.fit : "fill", a: +gp.a || 0 }; if (+gp.w > 0 && +gp.h > 0) { bg.pic.w = +gp.w; bg.pic.h = +gp.h; } }
    else if (isObj(slide.pic) && gradOf(slide.pic.g)) { var gg = gradOf(slide.pic.g); bg = { c: gg.s[0].c, pic: { g: gg } }; }      // its own gradient, in its picture's place (observation 471)
    return { w: S.w, h: S.h, look: L, ground: bg, objs: out };
  }
  // whether a slide stands in its theme's own frame while it is presented (templates/present.js, cvFrame): it changes nothing of its
  // theme's parts but, at most, the title's and the subtitle's place and look; a slide that hides or changes another part (its logo box,
  // a shape, the page number) brings its own frame, as a slide of another theme does, and so does one with a ground picture of its own
  // (`slide`: its canvas; the frame draws the theme's ground alone)
  function framed(own, slide) {
    if (isObj(slide) && isObj(slide.pic)) return false;
    return !isObj(own) || Object.keys(own).every(function (k) { return (k === "title" || k === "subtitle") && isObj(own[k]) && typeof own[k].k === "string" && !own[k].hide; });
  }
  // ---- a layout's place (plan step S12c): a text with no words yet, a picture with no file yet or a chart with no figures yet (step SL1;
  // `fig`: made for a figure), marked `ph`, drawn only where the slide is made (the editing screen), typed over or filled there, never read,
  // presented or written to a file while it holds nothing. The layouts that make them are PORTAL.layouts (templates/layouts.js, step SL1).
  //   unfilled(q)         -> whether a thing is a layout's place that holds nothing yet
  function unfilled(q) {
    if (!isObj(q) || !on(q.ph)) return false;
    if (q.k === "text") return !(Array.isArray(q.paras) ? q.paras : []).some(function (p) { return isObj(p) && /\S/.test(p.t || ""); });
    return q.k === "pic" ? !(typeof q.src === "string" && q.src) : q.k === "chart" && !q.from && !q.tb;
  }

  // ---- the frame a page wears as a slide (present.js's `F`), from a theme's Main: the slide's size, its ground, the title's,
  // the subtitle's and the content's places, and under `plan` what the theme draws around a page (its decoration in paint
  // order, its places for content, the page number, the slides' tiles, the areas' own formats, a band behind the title, the
  // ground's picture and a slide's size that is not 16:9). `o`: { colours, theme, files: { gpic } }.
  function frameOf(theme, o) {
    o = o || {};
    var t = theme && theme.main ? theme : house(o.theme), L = lookOf(t, o.theme), S = sizeOf(L), P = palette(o.colours, o.theme), H = (house(o.theme).main || {}).objs || [], by = {}, hb = {}, M = t.main && t.main.objs || [];
    M.forEach(function (q) { if (KINDS[q.k].fixed) by[q.k] = q; });
    H.forEach(function (q) { if (KINDS[q.k].fixed) hb[q.k] = q; });
    if (!(by.title || hb.title) || !(by.subtitle || hb.subtitle) || !(by.main || hb.main)) return null;      // no house to stand on (a page without PORTAL.theme)
    function area(k, ph) {
      var q = by[k] || hb[k], f = q.f || {}, a = { x: q.x, y: q.y, w: q.w, h: q.h, pt: f.pt || L.sizes[k], b: (f.fw ? f.fw >= 600 : f.b) ? 1 : 0, al: f.al || "left" }, c = ink(f.c, P);
      if (c) a.c = c; a.ph = ph; if (q.hide) a.off = 1;
      return a;
    }
    var m = by.main || hb.main, g = canvasOfT(t, "main", o.theme).ground || {};
    var F = { w: S.w, h: S.h, footer: "", titleColor: "", font: "", ground: ink(g.c, P) || "#FFFFFF", title: area("title", 'type="title"'), subtitle: area("subtitle", ""), main: { x: m.x, y: m.y, w: m.w, h: m.h } }, plan = {};
    var deco = M.filter(function (q) { return !KINDS[q.k].fixed && q.k !== "box" && !q.hide; }).map(copy);
    if (deco.length) plan.objs = deco;
    var boxes = M.filter(function (q) { return q.k === "box" && !q.hide; }).map(function (q) { var b = { x: q.x, y: q.y, w: q.w, h: q.h }, f = inkF(q.f, P); if (f) b.f = f; return b; });
    if (boxes.length) plan.boxes = boxes;
    var nm = by.num;
    if (nm) {
      if (nm.hide) plan.num = { off: 1 };
      else { var nf = nm.f || {}; plan.num = { x: nm.x, y: nm.y, w: nm.w, h: nm.h, pt: nf.pt || L.sizes.small }; var nc = ink(nf.c, P); if (nc) plan.num.c = nc; ["reads", "start", "onc"].forEach(function (k) { if (nm[k] != null) plan.num[k] = nm[k]; }); }
    }
    if (L.tiles) plan.tiles = copy(L.tiles);
    var fm = {};
    // the title's, subtitle's and page number's size, weight, alignment and colour stand in their areas above; the main area keeps them
    // all, its format dressing the tiles in it on a slide (present.js, mainCss): its weight as it is (a weight set wins over bold), and a
    // border that is none (the tiles' own border taken away)
    ["title", "subtitle", "num", "main"].forEach(function (k) {
      var q = by[k], f = q && q.f ? copy(q.f) : null; if (!f) return;
      var none = k === "main" && f.ln === "none";
      if (k === "main") { if (f.fw) delete f.b; }
      else { ["pt", "b", "al", "c"].forEach(function (x) { delete f[x]; }); if (k === "num") delete f.fw; }
      f = inkF(Object.keys(f).length ? f : null, P); if (none) { f = f || {}; f.ln = "none"; } if (f) fm[k] = f;
    });
    if (Object.keys(fm).length) plan.fmt = fm;
    if (L.band) {                                                    // a band behind the title: down to halfway between the title's words and the content
      var low = Math.max(F.title.off ? 0 : F.title.y + F.title.h, F.subtitle.off ? 0 : F.subtitle.y + F.subtitle.h), top = F.main.y;
      plan.band = { x: 0, y: 0, w: S.w, h: r2(top > low ? (low + top) / 2 : low), c: P.deep || P.dark };
    }
    if (g.pic && g.pic.g) plan.pic = { g: { k: g.pic.g.k || "", a: g.pic.g.a, s: g.pic.g.s.map(function (st) { return { p: st.p, c: ink(st.c, P) || F.ground, a: st.a || 0 }; }) } };      // a gradient, its colours said (observation 471)
    else if (g.pic) {
      plan.pic = { fit: g.pic.fit, a: g.pic.a }; if (o.files && typeof o.files.gpic === "string") plan.pic.src = o.files.gpic;
      if (o.files && o.files.gsize && +o.files.gsize.w > 0 && +o.files.gsize.h > 0) { plan.pic.w = +o.files.gsize.w; plan.pic.h = +o.files.gsize.h; }      // its size in pixels: Tile repeats it at its own size
    }
    if (L.size !== "16:9") plan.size = [S.w, S.h];
    if (Object.keys(plan).length) F.plan = plan;
    if (L.fonts && (L.fonts.heading || L.fonts.body)) F.fonts = copy(L.fonts);      // the theme's two typefaces (decision 3): its titles' and the rest of its slides
    F.colours = o.colours || worn();                                   // whose colours a page shown in this frame wears (present.js writes them as its tokens)
    return F;
  }

  // ---- the slides' tiles as the house theme has them (the nine values of item v, before a theme changes one): its corners (a
  // tile's, a box's, a small mark's), its controls' ends and height, its shadow, a border, and a tile's padding (its text size and
  // a seventh) and gap (its text size). The editing screen's Look shows them; present.js lays only those a theme changed.
  function tilesBase(th) {
    th = themeNow(th);
    var cn = th.corners || {}, sz = th.sizes || {}, lf = (th.faces || {}).light || {}, text = +sz.text || 14, pos = function (x) { return x != null && x !== "" && +x >= 0 ? +x : null; };
    var tc = pos(cn.tile) != null ? +cn.tile : text, box = pos(cn.box) != null ? +cn.box : tc, small = pos(cn.small) != null ? +cn.small : tc * 2 / 3;
    return { r: Math.round(tc), box: Math.round(box), small: Math.round(small), ends: +cn.pill >= 99 ? "round" : "box", ctl: Math.round(+(th.control || {}).height || 32),
      shadow: lf.shadow !== "none" ? 1 : 0, border: 1, pad: Math.round(text * 8 / 7), gap: Math.round(text) };
  }

  // ---- carry: a theme kept before the canvas, as its canvases (docs/plan-editor.md, section 4). A theme's slide plan (`plan` in its
  // values: the places and formats changed by hand, `set` and `fmt`, its boxes, its logo areas, its shapes) is read by the same fixed
  // rules that drew it (the old theme screen's, deleted at plan step D1 with that screen and the plan's own cleaners: what the plan
  // kept is read here and nowhere else, each value by its name, what cannot be read left out): every value it does not set comes from
  // the frame it started from (`o.base`: the theme's own template's frame
  // and text styles when it has one, else the slides in use; with none, the house's Main), a theme that started on the house theme
  // writes its title, subtitle and ground as the house theme writes them, and a value it sets wins. What it gave is then objects of
  // Main (title, subtitle, the place for content, the page number, the logo boxes, the places for content and the shapes, in their
  // paint order) and the Look (the slide's shape, the title's and subtitle's sizes, the tiles, the band, the ground). The slide is
  // made 10 inches wide, every place and size in proportion. A theme that holds a canvas already is read as it is. The same values
  // always give the same canvas. A cover and a closing slide are the house's here; one a file of the theme's own stands for (step S7) is
  // read as uploaded (`made`, `from`) when the editing screen opens the theme, from its record.
  //   values: a theme's values ({ plan?, canvas? }); o: { base: { frame, styles }, own: a template of its own, main: which of its logos is
  //   the main one (-1: none of its own), gpic: whether it has a ground picture, theme } -> a theme's canvases, cleaned
  var PL_SPOT = { logo: [0.81, 0.9, 0.14, 0.06], num: [0.05, 0.91, 0.12, 0.045] }, PL_LEAST = { title: [0.8, 0.2], subtitle: [0.8, 0.15], main: [1.5, 0.8], logo: [0.3, 0.1], num: [0.2, 0.1] };
  var PL_AL = ["left", "center", "right", "justify"], PL_NUM = { x: [0, 60], y: [0, 60], w: [0.2, 60], h: [0.1, 60], pt: [6, 72] }, PL_COL = ["brand", "strong", "ink", "deep", "dark", "grey", "white"];
  function plOne(k, v) {                                             // one value a plan set, read as the plan's own rule read it; undefined when it is none
    var p = String(k).split("."), f = p[1], nm = function (lim) { return typeof v === "number" && isFinite(v) ? r2(Math.max(lim[0], Math.min(lim[1], v))) : undefined; };
    if (p.length === 2 && (p[0] === "logo" || p[0] === "num")) return "xywh".indexOf(f) >= 0 && f.length === 1 ? nm(PL_NUM[f]) : f === "on" ? (v ? 1 : 0) : undefined;
    if (p.length === 2 && p[0] === "gpic") return f === "fit" ? (FITS.indexOf(v) >= 0 ? v : undefined) : f === "a" ? nm([0, 95]) : undefined;
    if (p.length === 2 && (p[0] === "title" || p[0] === "subtitle" || p[0] === "main")) {
      if (Object.prototype.hasOwnProperty.call(PL_NUM, f) && !(p[0] === "main" && f === "pt")) return nm(PL_NUM[f]);
      if (f === "on") return v ? 1 : 0;
      if (p[0] === "main") return undefined;
      if (f === "b") return v ? 1 : 0;
      if (f === "al") return PL_AL.indexOf(v) >= 0 ? v : undefined;
      if (f === "c") return typeof v === "string" ? (HEX.test(v) ? v.toUpperCase() : PL_COL.indexOf(v) >= 0 ? v : undefined) : undefined;
      return undefined;
    }
    if (p.length === 2 && p[0] === "tiles") return Object.prototype.hasOwnProperty.call(TILE, f) ? nm(TILE[f]) : f === "ends" ? (v === "round" || v === "box" ? v : undefined) : f === "border" || f === "shadow" ? (v ? 1 : 0) : undefined;
    if (k === "ground") return typeof v === "string" && HEX.test(v) ? v.toUpperCase() : undefined;
    if (k === "band") return v ? 1 : 0;
    return undefined;
  }
  // a format of the plan as a canvas's format: the same names, a kept shadow (`sh`) written as the drop effect it is read as
  // (decision 37), a logo's choice of file (`lg`) left to the logo box itself
  function carryF(f, pts) {
    f = fmt(isObj(f) ? Object.assign({}, f, { lg: undefined }) : null); if (!f) return null;
    if (f.sh) { f.fx = [{ t: "drop", x: 0, y: 2.88, b: 4.32, c: "dark", a: 30 }].concat(f.fx || []).slice(0, 4); }
    if (f.pt != null && pts) f.pt = Math.max(6, pts(f.pt));          // a size in points on a slide made 10 inches wide, in proportion
    delete f.sh; return Object.keys(f).length ? f : null;
  }
  function carryTheme(values, o) {
    values = isObj(values) ? values : {}; o = o || {};
    if (isObj(values.canvas)) { var kept = themeOf(values.canvas); if (kept) return kept; }
    var p = isObj(values.plan) ? values.plan : {}, set = {}, Hs = house(o.theme), HM = {}, HL = Hs.look || {}, th = themeNow(o.theme);
    (Hs.main && Hs.main.objs || []).forEach(function (q) { if (!HM[q.k]) HM[q.k] = q; });
    if (isObj(p.set)) Object.keys(p.set).slice(0, 60).forEach(function (k) { var x = plOne(k, p.set[k]); if (x !== undefined) set[k] = x; });
    var bs = isObj(o.base) && isObj(o.base.frame) && isObj(o.base.frame.title) && isObj(o.base.frame.main) ? o.base : null, fr = bs ? bs.frame : null, st = bs && isObj(bs.styles) ? bs.styles : {};
    var hs = on(p.house) && !o.own, W = fr && +fr.w > 0 ? +fr.w : 10, Hh = fr && +fr.h > 0 ? +fr.h : fr ? W * 9 / 16 : sizeOf(lookOf(null, o.theme)).h, A = {};
    ["title", "subtitle", "main"].forEach(function (k) {                // where the plan started: the frame's areas and text styles, else the house's Main
      var a = fr ? (isObj(fr[k]) ? fr[k] : {}) : HM[k] || {}, s = isObj(st[k]) ? st[k] : {}, hf = !fr && a.f || {};
      A[k] = { x: +a.x || 0, y: +a.y || 0, w: +a.w || W, h: +a.h || 0.3, on: 1 };
      if (k === "main") return;
      if (fr) { A[k].pt = +a.pt || +s.pt || (k === "title" ? 22 : 14); A[k].b = a.b != null ? (a.b ? 1 : 0) : s.b ? 1 : 0; A[k].al = PL_AL.indexOf(a.al) >= 0 ? a.al : PL_AL.indexOf(s.al) >= 0 ? s.al : "left"; A[k].c = HEX.test(a.c || "") ? a.c.toUpperCase() : HEX.test(s.c || "") ? s.c.toUpperCase() : ""; }
      else { A[k].pt = hf.pt || (HL.sizes || {})[k] || 11; A[k].b = (hf.fw ? hf.fw >= 600 : hf.b) ? 1 : 0; A[k].al = hf.al || "left"; A[k].c = hf.c || ""; }
    });
    var ground = fr ? (HEX.test(fr.ground || "") ? fr.ground.toUpperCase() : "#FFFFFF") : ((Hs.main || {}).ground || {}).c || "white";
    if (hs) {                                                         // a theme that started on the house theme: its title, subtitle and ground as the house theme writes them
      var tt = +(th.sizes || {}).title || 30, tx = +(th.sizes || {}).text || 14;
      A.title.pt = Math.round(tt * 0.8); A.title.b = 1; A.title.al = "left"; A.title.c = "strong";
      A.subtitle.pt = Math.round(tx * 0.93); A.subtitle.b = 0; A.subtitle.al = "left"; A.subtitle.c = "grey"; ground = "panel";
    }
    ["logo", "num"].forEach(function (k) {                            // the logo's and the page number's places the frame gives; else their own place, off until added
      var b = fr ? (isObj(fr[k]) ? fr[k] : null) : HM[k] || null, s = PL_SPOT[k];
      A[k] = b && +b.w > 0 && +b.h > 0 ? { x: r2(+b.x || 0), y: r2(+b.y || 0), w: r2(+b.w), h: r2(+b.h), on: 1 } : { x: r2(s[0] * W), y: r2(s[1] * Hh), w: r2(s[2] * W), h: r2(s[3] * Hh), on: 0 };
    });
    var shape0 = Math.abs(Hh / W - 0.75) < Math.abs(Hh / W - 0.5625) ? "4:3" : "16:9", size = p.shape === "4:3" || p.shape === "16:9" ? p.shape : shape0;
    if (size !== shape0) {                                            // the other shape: the slide as wide, its height and the areas' heights by the same share
      var H2 = r2(W * (size === "4:3" ? 0.75 : 0.5625)), kk = H2 / Hh;
      Object.keys(A).forEach(function (a) { A[a].y = r2(A[a].y * kk); A[a].h = r2(A[a].h * kk); }); Hh = H2;
    }
    Object.keys(set).forEach(function (n) { var q = n.split("."); if (q.length === 2 && A[q[0]]) A[q[0]][q[1]] = set[n]; });
    Object.keys(A).forEach(function (a) {                             // every area inside the slide and no smaller than it can be read
      var r = A[a], L = PL_LEAST[a];
      r.w = r2(Math.max(Math.min(L[0], W), Math.min(r.w, W))); r.h = r2(Math.max(Math.min(L[1], Hh), Math.min(r.h, Hh)));
      r.x = r2(Math.max(0, Math.min(r.x, W - r.w))); r.y = r2(Math.max(0, Math.min(r.y, Hh - r.h)));
    });
    // the slide made 10 inches wide: every place and every size of a text in proportion
    var s = 10 / W, at = function (r, q) { q.x = r2(r.x * s); q.y = r2(r.y * s); q.w = r2(r.w * s); q.h = r2(r.h * s); return q; }, pts = function (v) { return Math.round(v * s * 10) / 10; };
    var FM = isObj(p.fmt) ? p.fmt : {}, objs = [], gi = 0, ids = function () { return "o" + ("0000000" + (gi++).toString(36)).slice(-7); };
    var SH = (Array.isArray(p.shapes) ? p.shapes : []).slice(0, 40).filter(isObj);
    SH.filter(function (b) { return on(b.z); }).concat(SH.filter(function (b) { return !on(b.z); })).forEach(function (b) {      // the shapes, those behind first
      var k = b.k, q, f = carryF(b.f, pts), said = typeof b.t === "string" && (k === "text" || b.t.trim());
      if (k === "text") q = { k: "text", paras: (typeof b.t === "string" ? b.t : "").split("\n").map(function (t) { return { t: t }; }) };
      else if (k === "pic") q = { k: "pic", p: b.p };
      else if (k === "icon") q = { k: "icon", ic: b.ic };
      else { q = { k: "shape", p: k }; if (said) q.t = b.t; if (LINES.indexOf(k) >= 0) { if (b.a1) q.a1 = b.a1; if (b.a2) q.a2 = b.a2; } }
      if (said && !(f && f.pt)) { f = f || {}; f.pt = pts(18); }      // a shape's words were 18 points unless their format said otherwise
      q.id = ids(); at({ x: +b.x, y: +b.y, w: +b.w, h: +b.h }, q); ["rot", "g"].forEach(function (x) { if (typeof b[x] === "number") q[x] = b[x]; }); ["fh", "fv"].forEach(function (x) { if (on(b[x])) q[x] = 1; });
      if (f) q.f = f; objs.push(q);
    });
    ["title", "subtitle"].forEach(function (k) {
      var r = A[k], f = carryF(FM[k], pts) || {}; if (r.b) f.b = 1; if (r.al && r.al !== "left") f.al = r.al; if (r.c) f.c = r.c;
      var q = at(r, { id: k, k: k }); if (Object.keys(f).length) q.f = f; if (!r.on) q.hide = 1; objs.push(q);
    });
    var mq = at(A.main, { id: "main", k: "main" }), mf = carryF(FM.main, pts); if (mf) mq.f = mf; objs.push(mq);      // the page needs its place: never off
    var nf = carryF(FM.num, pts) || {}, npt = Math.max(7, Math.min(14, Math.round((A.subtitle.pt || 12) * 0.7))), nq = at(A.num, { id: "num", k: "num", reads: "n" });
    if (nf.pt == null && pts(npt) !== ((HL.sizes || {}).small || 9)) nf.pt = pts(npt);
    if (!nf.c && A.subtitle.c && A.subtitle.c !== "grey") nf.c = A.subtitle.c;
    if (Object.keys(nf).length) nq.f = nf; if (!A.num.on) nq.hide = 1; objs.push(nq);
    var lgs = typeof o.main === "number" && o.main >= 0 ? Math.round(o.main) : -1, fl = isObj(FM.logo) ? FM.logo : {}, lq = at(A.logo, { id: ids(), k: "logo", lg: typeof fl.lg === "number" ? Math.round(fl.lg) : lgs }), lf = carryF(fl);
    if (lf) lq.f = lf; if (!A.logo.on) lq.hide = 1; objs.push(lq);
    var fit = function (b, L) { var r = { x: +b.x, y: +b.y, w: +b.w, h: +b.h }; if (![r.x, r.y, r.w, r.h].every(isFinite)) return null; r.w = Math.max(Math.min(L[0], W), Math.min(r.w, W)); r.h = Math.max(Math.min(L[1], Hh), Math.min(r.h, Hh)); r.x = Math.max(0, Math.min(r.x, W - r.w)); r.y = Math.max(0, Math.min(r.y, Hh - r.h)); return r; };
    (Array.isArray(p.boxes) ? p.boxes : []).slice(0, 12).forEach(function (b) { var r = isObj(b) && fit(b, [0.3, 0.2]); if (!r) return; var q = at(r, { id: ids(), k: "box" }), f = carryF(b.f); if (f) q.f = f; objs.push(q); });
    (Array.isArray(p.logos) ? p.logos : []).slice(0, 7).forEach(function (b) { var r = isObj(b) && fit(b, [0.3, 0.1]); if (!r) return; objs.push(at(r, { id: ids(), k: "logo", lg: typeof b.lg === "number" && isFinite(b.lg) ? Math.round(Math.max(0, Math.min(7, b.lg))) : 0 })); });
    // the ground (its colour; how the theme's picture fills it) and the look (the shape, the sizes, the tiles, the band)
    var g = { c: set.ground || (ground === "#FFFFFF" ? "white" : ground) };
    if (o.gpic) g.pic = { fit: set["gpic.fit"] || "fill", a: set["gpic.a"] || 0 };
    var look = {}, sizes = {}, tl = {};
    if (size !== (HL.size || "16:9")) look.size = size;
    ["title", "subtitle"].forEach(function (k) { var v = pts(A[k].pt); if (v !== (HL.sizes || {})[k]) sizes[k] = v; });
    if (Object.keys(sizes).length) look.sizes = sizes;
    TILES.forEach(function (k) { if ("tiles." + k in set) tl[k] = set["tiles." + k]; }); if (Object.keys(tl).length) look.tiles = tl;
    if (set.band) look.band = 1; if (hs) look.house = 1;
    var doc = { v: 2, main: { objs: objs, ground: g } }; if (Object.keys(look).length) doc.look = look;
    return themeOf(doc);
  }

  // a slide template a theme kept before plan step D2 (its record's `template.data`, read by the template reader deleted then): the
  // size of its slides, its ground, the places of its title, subtitle and place for content with the look of its titles, and the place
  // it gave its logo, as plain values: what carry.theme starts from (`o.base`), so a theme carried keeps the template's places. A page
  // number's place is none (its reader went with the template). Read for the carry alone; null when it holds no title or no place for
  // content. Values only: whatever else the kept data holds is left out
  function carryBase(d) {
    var fr = isObj(d) && isObj(d.frame) && isObj(d.frame.title) && isObj(d.frame.main) ? d.frame : null; if (!fr) return null;
    var num = function (v) { v = +v; return isFinite(v) ? v : 0; }, f = {}, st = {};
    if (+fr.w > 0 && isFinite(+fr.w)) f.w = +fr.w; if (+fr.h > 0 && isFinite(+fr.h)) f.h = +fr.h;
    if (typeof fr.ground === "string" && HEX.test(fr.ground)) f.ground = fr.ground;
    ["title", "subtitle", "main"].forEach(function (k) {
      var a = isObj(fr[k]) ? fr[k] : null; if (!a) return;
      var q = { x: num(a.x), y: num(a.y), w: num(a.w), h: num(a.h) };
      if (k !== "main") { if (+a.pt > 0 && isFinite(+a.pt)) q.pt = +a.pt; if (a.b != null) q.b = a.b ? 1 : 0; if (PL_AL.indexOf(a.al) >= 0) q.al = a.al; if (typeof a.c === "string" && HEX.test(a.c)) q.c = a.c; }
      f[k] = q;
    });
    var lg = d.logo; f.logo = isObj(lg) && +lg.w > 0 && +lg.h > 0 ? { x: num(lg.x), y: num(lg.y), w: +lg.w, h: +lg.h } : null; f.num = null;
    ["title", "subtitle"].forEach(function (k) {
      var a = isObj(d.styles) && isObj(d.styles[k]) ? d.styles[k] : null; if (!a) return;
      var q = {}; if (+a.pt > 0 && isFinite(+a.pt)) q.pt = +a.pt; if (a.b != null) q.b = a.b ? 1 : 0; if (PL_AL.indexOf(a.al) >= 0) q.al = a.al; if (typeof a.c === "string" && HEX.test(a.c)) q.c = a.c;
      st[k] = q;
    });
    return { frame: f, styles: st };
  }

