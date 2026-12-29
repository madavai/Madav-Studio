  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: blockWaits, bodyAttrs, boxCss, boxesXml, brandOn, buildStep, byStep, capOf, dropBack, fillXml, fitXml, fmtOf, geomXml, HX, kept, lastAt,
    liftPlace, liftTiles, lnXml, mark, optsOpen, ownFull, paraAttrs, paraXml, planDrawn, play, playPaint, plTiles, resize, runAttrs, runKids, shapeEl,
    showPaint, shXml, stepsNow, stepsOf, stop, textCss, textWords, toggleFull, transArt, transGal, transOpen, unlift
  uses deck.js: asSlides, auto (set), close, cols, DE (set), el, F, flowStart, framed, here, icon, now, panel, PX, R, S, slides, slides0, solo (set),
    soloL (set), special (set)
  uses mode.js: at, bar (set), ctl (set), dir (set), go, label, landAt (set), on (set), paint, parts, pzSay, root, saidN (set), stage (set), step
  uses pages.js: dashOff, dashStep, drawSpecial, frame, headOf, placeStage
  uses paging.js: base, pgOff, pgStep
  uses corner.js: nav (set)
  uses show.js: armT (set), arrive, built (set), calm, capBox (set), closeDrawer, DIRS, drawer, endExtras, faceOf, filtShut, gKeyOf, gLater (set),
    groundApply, groundOf, GROUNDS, gWas, hex6, INFILE, ink, inkMake, leave, leaveEnd, lock (set), lookOf, lookSet, mixHex, moveSet, pen,
    playAt (set), playFrom (set), playing (set), playT (set), plCorner, plSteps, pzCard, pzShut, pzUp, SECS, show, showKeep, shown (set), slGone,
    slPlayStop, start, storyOnly (set), strokes (set), toggleFilt, toggleInk, toggleNotes, TR, TR_MAX, TR_MIN, trDef, trEach, TRG, trOf, trSecs,
    WALL_KEY, WALL_MS
  uses pview.js: dark, numE (set), numGone, numKey, numT, presAt (set), pwSay
  uses time.js: tmKey
  uses map.js: mapOn, mpArrive, mpCan, mpKey, mpSet
  set by show.js: kept. Why: a start keeps the top bar's own buttons, in their order, before it takes some into the show's bar; `stop` puts them back.
    To decide: start and stop belong together, and this goes with them.
  set by show.js: lastAt. Why: a start keeps the page that shows, so that a link from it is known as one. To decide: shapes.js offers to be told where
    the show began.
  set by show.js: ownFull. Why: a start says whether this show asked for full screen, so that `stop` ends it and leaves one the reader was already in.
    To decide with `kept`.
  set by show.js: resize. Why: a start makes what the two buttons for the size of the text do, because it knows the buttons; the + and - keys of
    shapes.js do the same. To decide: it is declared where the bar is built, and offered to the keys.
  */
  // ---- a box's own format and the places for content (the owner, 9 December 2026, observation 6, items j, k, t and v; the theme's
  // Main, PORTAL.canvas.frameOf). Values only: a title's, a subtitle's and the page number's font, style, paragraph and box; Main's
  // format on the text and the tiles of the page; a place for content (the slide's tiles fill Main first, then the boxes in order)
  // with its own fill and outline. On screen here, in the presentation file as the presentation format's own properties (fmtXml, boxXml), so they can
  // still be changed there.
  function fmtOf(a) { var P = F.plan && F.plan.fmt; return P && P[a] || null; }
  var HX = /^#[0-9A-F]{6}$/i;
  function rgbaOf(h, a) { var n = parseInt(h.slice(1), 16); return "rgba(" + (n >> 16 & 255) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")"; }
  function famCss(f, dflt) { return f && f.font ? '"' + String(f.font).replace(/["\\;]/g, "") + '", ' + dflt : dflt; }
  // a box's look on screen, at PX pixels to the inch
  function boxCss(n, f) {
    if (!f) return; var s = n.style, al = 1 - (+f.fa || 0) / 100;
    if (HX.test(f.fill || "")) s.background = HX.test(f.fill2 || "") ? "linear-gradient(180deg," + rgbaOf(f.fill, al) + "," + rgbaOf(f.fill2, al) + ")" : rgbaOf(f.fill, al);
    if (HX.test(f.ln || "")) s.border = Math.max(1, (f.lw != null ? f.lw : 1) / 72 * PX) + "px " + (f.ld === "dash" ? "dashed" : f.ld === "dot" ? "dotted" : "solid") + " " + f.ln;
    if (f.r != null) s.borderRadius = f.r * PX / 96 + "px";
    if (f.sh) s.boxShadow = "0 " + 0.04 * PX + "px " + 0.12 * PX + "px rgba(16,24,40,.28)";
    if (f.pad != null) { s.padding = f.pad * PX + "px"; s.boxSizing = "border-box"; }
  }
  // a text's format on screen (a title, a subtitle, the page number): font, style, paragraph, direction; `dflt` the font it has
  function textCss(n, f, dflt) {
    if (!f) return; var s = n.style, deco = [f.u ? "underline" : "", f.s ? "line-through" : ""].filter(Boolean).join(" ");
    if (f.font) s.fontFamily = famCss(f, dflt);
    if (f.i) s.fontStyle = "italic"; if (deco) s.textDecoration = deco;
    if (f.ls != null) s.letterSpacing = f.ls / 72 * PX + "px"; if (f.lh != null) s.lineHeight = String(f.lh);
    if (f.al) { s.textAlign = f.al; s.justifyContent = { center: "center", right: "flex-end" }[f.al] || "flex-start"; }
    if (f.an) s.alignItems = { t: "flex-start", m: "center", b: "flex-end" }[f.an];
    if (f.ind) s.paddingLeft = f.ind * 0.25 * PX + "px";
    if (f.sb != null) s.paddingTop = f.sb / 72 * PX + "px"; if (f.sa != null) s.paddingBottom = f.sa / 72 * PX + "px";
    if (f.dir === "v90" || f.dir === "v270") { s.writingMode = "vertical-rl"; if (f.dir === "v270") s.rotate = "180deg"; }
    if (f.fit === "grow") { s.whiteSpace = "normal"; s.height = "auto"; } else if (f.fit === "shrink") s.overflow = "hidden";
  }
  // the words of a text with what only words can carry: a highlight, raised or lowered, a bullet or a number in front
  function textWords(n, f) {
    if (!f || !(f.hl || f.va || f.list) || !n.textContent) return;
    var sp = el("span", { text: (f.list === "bullet" ? "\u2022 " : f.list === "number" ? "1. " : "") + n.textContent }); n.textContent = ""; n.appendChild(sp);
    if (HX.test(f.hl || "")) { sp.style.background = f.hl; sp.style.boxDecorationBreak = "clone"; }
    if (f.va) { sp.style.verticalAlign = f.va === "sup" ? "super" : "sub"; sp.style.fontSize = ".7em"; }
  }
  // the places for content the Main draws, on the slide frame: a box's fill and outline under the page
  function planDrawn() {
    var P = F.plan || {}, out = [];
    (P.boxes || []).forEach(function (b, i) { var n = el("div", { class: "pz-plbox", "data-box": String(i) }); n.style.cssText = "position:absolute;left:" + b.x * PX + "px;top:" + b.y * PX + "px;width:" + b.w * PX + "px;height:" + b.h * PX + "px;box-sizing:border-box"; boxCss(n, b.f); parts.back.appendChild(n); });
    return out;
  }
  // a shape of a slide and its words: one drawing, PORTAL.shapeArt (templates/shapeart.js, read before the shell: a slide that shows needs it, step SZ1)
  var shapeEl = PORTAL.shapeArt.draw;
  // Main's format on the page's tiles (its text: font, colour, weight, style, size; its box: fill, outline, corner, shadow, padding);
  // the "Tiles and shapes" of the theme stand for every tile, this overrides them for the tiles in Main
  function mainCss(host) {
    var f = fmtOf("main"); if (!f) return "";
    var fs = parseFloat(getComputedStyle(host).getPropertyValue("--fs")) || 1, d = "", al = 1 - (+f.fa || 0) / 100, t = "";
    if (f.font) t += "font-family:" + famCss(f, "inherit") + "!important;";
    if (HX.test(f.c || "")) t += "color:" + f.c + "!important;";
    if (f.fw) t += "font-weight:" + f.fw + "!important;"; else if (f.b) t += "font-weight:700!important;"; if (f.i) t += "font-style:italic!important;";      // a weight set (300 to 700) wins over bold
    var deco = [f.u ? "underline" : "", f.s ? "line-through" : ""].filter(Boolean).join(" "); if (deco) t += "text-decoration:" + deco + "!important;";
    if (f.ls != null) t += "letter-spacing:" + f.ls / 72 * 96 + "px!important;"; if (f.lh != null) t += "line-height:" + f.lh + "!important;"; if (f.al) t += "text-align:" + f.al + "!important;";
    if (HX.test(f.fill || "")) d += "background:" + (HX.test(f.fill2 || "") ? "linear-gradient(180deg," + rgbaOf(f.fill, al) + "," + rgbaOf(f.fill2, al) + ")" : rgbaOf(f.fill, al)) + "!important;";
    if (HX.test(f.ln || "")) d += "border:" + Math.max(1, (f.lw != null ? f.lw : 1) / 72 * 96) + "px " + (f.ld === "dash" ? "dashed" : f.ld === "dot" ? "dotted" : "solid") + " " + f.ln + "!important;";
    else if (f.ln === "none") d += "border-color:transparent!important;";      // no border: the tiles' own taken away, as the Look's "no border" does
    if (f.r != null) d += "border-radius:" + f.r + "px!important;"; if (f.sh != null) d += f.sh ? "box-shadow:0 4px 12px rgba(16,24,40,.22)!important;" : "box-shadow:none!important;";
    if (f.pad != null) d += "padding:" + f.pad * 96 + "px!important;";
    return ":host([data-present]) [data-pl-tile]{" + d + (f.pt ? "--fs:" + Math.round(fs * f.pt / 10.5 * 1000) / 1000 + ";" : "") + "}" +
      (t ? ":host([data-present]) [data-pl-tile],:host([data-present]) [data-pl-tile] *{" + t + "}" : "");
  }
  // The slide's tiles fill Main first, then the boxes in order: Main keeps the first of them (at least one), and each box takes one
  // of the rest, in reading order. A tile that goes into a box leaves the page's flow and stands in the box, at the page's scale
  // (`base`: where the page stands on the slide, in pixels; `k` its scale), so it is the live tile itself, never a picture.
  function lifted(host) { return host && host.shadowRoot ? Array.prototype.slice.call(host.shadowRoot.querySelectorAll("[data-pz-lift]")) : []; }
  function unlift(host) { lifted(host).forEach(function (n) { n.style.cssText = n._pzLift || ""; n.removeAttribute("data-pz-lift"); n._pzLift = null; }); if (host) host.removeAttribute("data-pz-lift"); }
  function liftTiles(host) {
    unlift(host); var B = (F.plan || {}).boxes || []; if (!B.length || !host || !host.shadowRoot) return [];
    var tiles = [], vis = host.style.visibility; host.style.visibility = "visible"; tilesOf(host).forEach(function (r) { r.forEach(function (n) { tiles.push(n); }); }); host.style.visibility = vis;      // a page laid out off screen for the file is hidden: its tiles are found all the same
    if (tiles.length < 2) return [];
    var first = Math.max(1, tiles.length - B.length), out = [];
    tiles.slice(first).forEach(function (n, j) { if (!B[j]) return; n._pzLift = n.style.cssText; n.setAttribute("data-pz-lift", String(j)); n.style.position = "fixed"; n.style.visibility = "hidden"; out.push([n, B[j]]); });
    if (out.length) host.setAttribute("data-pz-lift", "");
    return out;
  }
  function liftPlace(list, base, k) {
    list.forEach(function (q) { var n = q[0], b = q[1], s = n.style; s.position = "fixed"; s.margin = "0"; s.boxSizing = "border-box"; s.overflow = "hidden"; s.zIndex = "1"; s.visibility = "";
      s.left = (b.x * PX - base.x) / k + "px"; s.top = (b.y * PX - base.y) / k + "px"; s.width = b.w * PX / k + "px"; s.height = b.h * PX / k + "px"; s.maxWidth = "none"; s.maxHeight = "none"; });
  }
  // ---- the same in the presentation file
  function emuOf(v) { return Math.round(v * 914400); }
  function fillXml(f) {
    if (!f || !HX.test(f.fill || "")) return "";
    var a = f.fa ? '<a:alpha val="' + Math.round((1 - f.fa / 100) * 100000) + '"/>' : "", c = function (h) { return '<a:srgbClr val="' + h.slice(1).toUpperCase() + '">' + a + "</a:srgbClr>"; };
    return HX.test(f.fill2 || "") ? '<a:gradFill rotWithShape="1"><a:gsLst><a:gs pos="0">' + c(f.fill) + '</a:gs><a:gs pos="100000">' + c(f.fill2) + '</a:gs></a:gsLst><a:lin ang="5400000" scaled="0"/></a:gradFill>' : "<a:solidFill>" + c(f.fill) + "</a:solidFill>";
  }
  function lnXml(f) { if (!f || !HX.test(f.ln || "")) return ""; return '<a:ln w="' + Math.round((f.lw != null ? f.lw : 1) * 12700) + '"><a:solidFill><a:srgbClr val="' + f.ln.slice(1).toUpperCase() + '"/></a:solidFill>' + (f.ld === "dash" ? '<a:prstDash val="dash"/>' : f.ld === "dot" ? '<a:prstDash val="sysDot"/>' : "") + "</a:ln>"; }
  function geomXml(f, box) { if (!f || !(f.r > 0)) return '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom>'; var adj = Math.max(0, Math.min(50000, Math.round(f.r / 96 / Math.min(box.w, box.h) * 100000))); return '<a:prstGeom prst="roundRect"><a:avLst><a:gd name="adj" fmla="val ' + adj + '"/></a:avLst></a:prstGeom>'; }
  function shXml(f) { return f && f.sh ? '<a:effectLst><a:outerShdw blurRad="76200" dist="38100" dir="5400000" algn="t" rotWithShape="0"><a:srgbClr val="101828"><a:alpha val="28000"/></a:srgbClr></a:outerShdw></a:effectLst>' : ""; }
  // a body's properties (insets from the padding, the anchor, the direction, the autofit) and a run's (italic, underline, strike,
  // spacing, raised or lowered, highlight); a paragraph's (justified, a bullet or a number, the indent, the spacing)
  function bodyAttrs(f, dfltAnchor) {
    var i = f && f.pad != null ? emuOf(f.pad) : 0, an = f && f.an ? { t: "t", m: "ctr", b: "b" }[f.an] : dfltAnchor;
    return ' lIns="' + i + '" tIns="' + i + '" rIns="' + i + '" bIns="' + i + '" anchor="' + an + '"' + (f && f.dir === "v90" ? ' vert="vert"' : f && f.dir === "v270" ? ' vert="vert270"' : "");
  }
  function fitXml(f) { return f && f.fit === "shrink" ? "<a:normAutofit/>" : f && f.fit === "grow" ? "<a:spAutoFit/>" : "<a:noAutofit/>"; }
  function runAttrs(f) { if (!f) return ""; return (f.i ? ' i="1"' : "") + (f.u ? ' u="sng"' : "") + (f.s ? ' strike="sngStrike"' : "") + (f.ls != null ? ' spc="' + Math.round(f.ls * 100) + '"' : "") + (f.va === "sup" ? ' baseline="30000"' : f.va === "sub" ? ' baseline="-25000"' : ""); }
  function runKids(f) { return f && HX.test(f.hl || "") ? '<a:highlight><a:srgbClr val="' + f.hl.slice(1).toUpperCase() + '"/></a:highlight>' : ""; }
  function paraXml(f) {
    if (!f) return ""; var o = "";
    if (f.lh != null) o += '<a:lnSpc><a:spcPct val="' + Math.round(f.lh * 100000) + '"/></a:lnSpc>';
    if (f.sb != null) o += '<a:spcBef><a:spcPts val="' + Math.round(f.sb * 100) + '"/></a:spcBef>'; if (f.sa != null) o += '<a:spcAft><a:spcPts val="' + Math.round(f.sa * 100) + '"/></a:spcAft>';
    if (f.list === "bullet") o += '<a:buFont typeface="Arial"/><a:buChar char="\u2022"/>'; else if (f.list === "number") o += '<a:buAutoNum type="arabicPeriod"/>';
    return o;
  }
  function paraAttrs(f, al) { var a = f && f.al || al; var o = { center: ' algn="ctr"', right: ' algn="r"', justify: ' algn="just"' }[a] || ""; if (f && (f.ind || f.list)) o += ' marL="' + emuOf((f.ind || 0) * 0.25 + (f.list ? 0.25 : 0)) + '" indent="' + (f.list ? -emuOf(0.25) : 0) + '"'; return o; }
  // the boxes drawn, as shapes of the slide with their own fill and outline (a tile that stands in one is drawn over it with the page)
  function boxesXml(C) {                                            // `C`: the slide's one counter of ids (the portal's own package)
    return ((F.plan || {}).boxes || []).map(function (b, i) {
      if (!b.f || !(HX.test(b.f.fill || "") || HX.test(b.f.ln || "") || b.f.sh)) return "";
      return '<p:sp><p:nvSpPr><p:cNvPr id="' + (C ? C.next() : 60 + i) + '" name="Box ' + (i + 1) + '"/><p:cNvSpPr/><p:nvPr/></p:nvSpPr><p:spPr><a:xfrm><a:off x="' + emuOf(b.x) + '" y="' + emuOf(b.y) + '"/><a:ext cx="' + emuOf(b.w) + '" cy="' + emuOf(b.h) + '"/></a:xfrm>' +
        geomXml(b.f, b) + (fillXml(b.f) || "<a:noFill/>") + (lnXml(b.f) || "<a:ln><a:noFill/></a:ln>") + shXml(b.f) + "</p:spPr></p:sp>";
    }).join("");
  }
  // A page shown as a slide wears the colours of the theme its slide wears, never the app's own (round step R1; the owner: "band
  // colour in Theme is only for slides... if that theme is used in presentation or slide, then that get priority in slides"): the
  // stylesheets' brand tokens written again for the page's own root, under :host([data-present]) alone, beside the slides' tiles
  // below. One rule writes them (PORTAL.canvas.tokens); the frame says whose (its theme's colours, `F.colours`)
  function brandOn(node, c) { PORTAL.canvas.tokens(c || cols()).split(";").forEach(function (d) { var at = d.indexOf(":"); if (at > 0) node.style.setProperty(d.slice(0, at), d.slice(at + 1)); }); }
  function plBrand(host) {
    var sr = host && host.shadowRoot; if (!sr) return;
    var st = PORTAL.sheets.named(sr, "pz-plbrand"), tk = PORTAL.canvas.tokens((F && F.colours) || cols());      // a shared sheet of the root (plan step PF7)
    tk = tk ? ":host([data-present]){" + tk + "}" : ""; if (st.textContent !== tk) st.textContent = tk;
  }
  function plTiles(host) {
    plBrand(host);
    var t = F.plan && F.plan.tiles, sr = host && host.shadowRoot, mf = fmtOf("main"); if ((!t && !mf) || !sr) return; t = t || {};
    var st = PORTAL.sheets.named(sr, "pz-pltiles");
    st.textContent = "";                                            // the tiles are found as the page draws them, before the plan changes their corners
    tilesOf(host).forEach(function (row) { row.forEach(function (n) { n.setAttribute("data-pl-tile", ""); if (n.parentElement) n.parentElement.setAttribute("data-pl-row", ""); }); });
    var H = (PORTAL.theme || {}).corners || {}, px = function (x) { return Math.round(x * 100) / 100 + "px"; }, inner = [], tile = [];
    if (t.box != null && t.small != null) plSteps(sr).forEach(function (k) { inner.push("--rd-" + k + ":" + px(plCorner(+k.replace("_", "."), t, H))); });
    var ends = t.ends || (+H.pill >= 99 ? "round" : "box");          // a control with round ends keeps them while the boxes change
    if (t.ends || (t.box != null && ends === "box")) { var e = ends === "round" ? "999px" : px(t.box != null ? t.box : +H.box || 0); inner.push("--rd-pill:" + e, "--rd-btn:" + e); }
    if (t.ctl != null) inner.push("--ctl:" + px(t.ctl), "--ctl-touch:" + px(t.ctl), "--ctl-h:" + px(t.ctl));
    if (t.r != null) tile.push("border-radius:" + px(t.r) + "!important");
    else if (t.box != null) tile.push("border-radius:" + px(+H.tile || 0) + "!important");      // a tile keeps the house corner while the boxes in it change
    if (t.shadow === 0) tile.push("box-shadow:none!important");
    if (t.border === 0) tile.push("border-color:transparent!important");
    if (t.pad != null) tile.push("padding:" + px(t.pad) + "!important");
    st.textContent = (inner.length ? ":host([data-present]){" + inner.join(";") + "}" : "") + (tile.length ? ":host([data-present]) [data-pl-tile]{" + tile.join(";") + "}" : "") +
      (t.gap != null ? ":host([data-present]) [data-pl-row]{gap:" + px(t.gap) + "!important}" : "") + mainCss(host);      // Main's own format (the ribbon) over the slides' tiles
  }
  // -- build steps
  function tilesOf(host) {
    var out = [], sr = host && host.shadowRoot; if (!sr) return out;
    function ownSteps() {                                            // the things drawn from a canvas, one a step, in their order (decision 238)
      var by = {}, keys = [];
      Array.prototype.forEach.call(sr.querySelectorAll("[data-pz-step]"), function (n) { var k = n.getAttribute("data-pz-step"); if (!by[k]) { by[k] = []; keys.push(k); } by[k].push(n); });
      return keys.sort(function (a, b) { return a - b; }).map(function (k) { return by[k]; });
    }
    if (host.hasAttribute("data-canvas")) return ownSteps();      // a slide of one's own drawn from its canvas: its own objects
    var hb = host.getBoundingClientRect(), area = hb.width * hb.height; if (!area) return out;
    var cn = (PORTAL.theme || {}).corners || {}, round = Math.min(+cn.box || 0, +cn.tile || 0) * 0.8;      // a tile's corner is the theme's: four fifths of its smaller box, so a box inside a tile counts too
    (function walk(n, depth) {
      for (var c = n.firstElementChild; c; c = c.nextElementSibling) {
        if (c.tagName === "STYLE" || c.tagName === "SCRIPT" || c.hidden) continue;
        var cs = getComputedStyle(c); if (cs.display === "none" || cs.visibility === "hidden") continue;
        var r = c.getBoundingClientRect();
        if (r.width < 4 || r.height < 4) { if (cs.display === "contents" && depth < 8) walk(c, depth + 1); continue; }
        var tile = (c.hasAttribute("data-pl-tile") || parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== "none" && parseFloat(cs.borderTopLeftRadius) >= round) && r.width * r.height < area * 0.8 && r.width > hb.width * 0.08 && r.height > hb.height * 0.06;
        if (tile) out.push({ n: c, r: r }); else if (depth < 8) walk(c, depth + 1);
      }
    })(sr, 0);
    var tol = Math.max(6, hb.height * 0.03), steps;
    out.sort(function (a, b) { return Math.abs(a.r.top - b.r.top) > tol ? a.r.top - b.r.top : a.r.left - b.r.left; });
    if (out.length <= 8) steps = out.map(function (t) { return [t.n]; });
    else { var rows = [], top = null; out.forEach(function (t) { if (top == null || Math.abs(t.r.top - top) > tol) { rows.push([]); top = t.r.top; } rows[rows.length - 1].push(t.n); }); steps = rows; }
    return steps;
  }
  function veil(n, hide, quick) {
    if (hide) { if (n._pz == null) n._pz = n.style.cssText; n.style.transition = "none"; n.style.opacity = "0"; n.style.transform = calm() ? "none" : "translateY(14px) scale(.985)"; n.style.pointerEvents = "none"; return; }
    if (n._pz == null) return; var was = n._pz; n._pz = null;
    if (quick || calm()) { n.style.cssText = was; return; }
    n.style.transition = "opacity .55s cubic-bezier(.2,.7,.2,1),transform .55s cubic-bezier(.2,.7,.2,1)"; n.style.opacity = "1"; n.style.transform = "none"; n.style.pointerEvents = "";
    setTimeout(function () { if (n._pz == null) n.style.cssText = was; }, 620);
  }
  function unbuild() { clearTimeout(armT); if (built) built.steps.forEach(function (st) { st.forEach(function (n) { veil(n, false, true); }); }); built = null; buildMark(); }
  // -- a slide's own steps (plan step S14b; the owner's observation 25): the strip of the slide that shows, made live by the slide itself
  //    (views/lib/slide.js, `_cvSteps`: PORTAL.canvas.stepper). It comes in with no step chosen, come back to by Back with its last (step SW1); the arrows
  //    walk its steps before the next slide (`step`); with Play the flow on, the flow plays by itself once the slide is in, after its transition
  // a living block that waits for its click comes in on the presenter's next press too (plan step LO1): the slide's own mover says so
  function blockWaits() { if (special || !on) return false; var id = base(now()), h = R[id] ? S.hosts[R[id].view] : null, mv = h && h._cvMotion ? h._cvMotion() : null; return !!(mv && mv.enter && mv.enter()); }
  function stepsNow() { if (special || !on) return null; var id = base(now()), h = R[id] ? S.hosts[R[id].view] : null; return h && h._cvSteps ? h._cvSteps() : null; }
  function stepsIn(host) {
    var sc = !special && host ? (host._cvLive ? host._cvLive() : host._cvSteps ? host._cvSteps() : null) : null, back1 = !!landAt && landAt === now(); landAt = "";      // its steps, and what clicks on its things did (step S14c): as it comes in
    if (sc) sc.reset(); if (back1) for (var i = 0; i < 40 && blockWaits(); i++);      // come back to by Back: the blocks that wait for a press are in, as they were when it was left
    if (!sc) return; var ms = (parseFloat(root.style.getPropertyValue("--pz-dur")) || 0.6) * 1000 + 350;
    if (back1 && sc.land) { sc.land(); return; }                      // and its last step is on: Back goes through them one by one (steps PS1 and SW1)
    if (sc.plays()) sc.play(ms); else if (sc.begin) sc.begin(ms);    // what comes by itself first, once the slide is in
  }
  // how many steps the strip of a slide of one's own has (0: none, or no slide of one's own), for a presentation file of a slide per step
  function stepsOf(id) {
    var m = /^slide-(.+)$/.exec(id || ""), SL = S.slides, c = null; if (!m || !SL || !SL.canvas) return 0;
    try { c = SL.canvas(m[1]); } catch (e) { return 0; }
    var sp = c && Array.isArray(c.objs) ? c.objs.filter(function (q) { return q && q.k === "steps"; })[0] : null;
    return sp && Array.isArray(sp.steps) && !PORTAL.canvas.stepsHid(sp) ? sp.steps.length : 0;
  }
  function arm(keepShown) {
    var id = now(), host = !special && R[base(id)] ? S.hosts[R[base(id)].view] : null;
    if (!on || !show.build || !host || (S.editing && S.editing())) { unbuild(); return; }
    if ((host._cvSteps && host._cvSteps()) || (host._cvLive && host._cvLive())) { unbuild(); return; }      // a slide with steps of its own walks them in the place of build steps (plan step S14b); one whose things act on a click shows them as they say (step S14c, decision 612)
    var shown = keepShown != null ? keepShown : dir < 0 ? 1e9 : 1; unbuild();
    var steps = tilesOf(host); if (steps.length < 2) return;
    built = { id: id, steps: steps, shown: Math.min(shown, steps.length) };
    steps.forEach(function (st, i) { if (i >= built.shown) st.forEach(function (n) { veil(n, true); }); });
    buildMark();
  }
  function buildMark() { if (label) label.setAttribute("data-steps", built && built.shown < built.steps.length ? S.lang.t((built.steps.length - built.shown) + " more on this slide") : ""); var d = document.getElementById("pz-dots"); if (d) { d.textContent = ""; if (built) built.steps.forEach(function (_, i) { d.appendChild(el("i", { class: i < built.shown ? "on" : "" })); }); d.hidden = !built; } }
  function buildStep(by) {
    if (!show.build || !built || built.id !== now() || (S.editing && S.editing())) return false;
    if (built.steps.some(function (st) { return st.some(function (n) { return !n.isConnected; }); })) { arm(built.shown); if (!built) return false; }      // the page drew itself again: its tiles are new
    if (by > 0 && built.shown < built.steps.length) { built.steps[built.shown++].forEach(function (n) { veil(n, false); }); buildMark(); return true; }
    if (by < 0 && built.shown > 1) { built.steps[--built.shown].forEach(function (n) { veil(n, true); }); buildMark(); return true; }
    return false;
  }
  // -- auto-play
  function playPaint() {
    var b = document.getElementById("pz-play"); if (!b) return;
    b.classList.toggle("on", playing); b.title = playing ? "Pause (P)" : "Play: the slides move on by themselves (P)"; b.setAttribute("aria-label", playing ? "Pause" : "Play"); b.setAttribute("aria-pressed", playing ? "true" : "false");
    b.textContent = ""; b.appendChild(icon(playing ? ["M8 5v14", "M16 5v14"] : ["M7 5l12 7-12 7z"]));
    b.style.setProperty("--p", "0");
  }
  function play(yes) {
    playing = !!yes && on; clearInterval(playT); playT = null;
    if (playing) {
      playAt = Date.now(); if (!playFrom) playFrom = Date.now(); playT = setInterval(playTick, 200);
      try { if (navigator.wakeLock && !lock) navigator.wakeLock.request("screen").then(function (l) { lock = l; l.addEventListener("release", function () { lock = null; }); }, function () {}); } catch (e) {}
    } else { playFrom = 0; try { if (lock) lock.release(); } catch (e) {} lock = null; }
    playPaint();
  }
  function playTick() {
    if (!on) { play(false); return; }
    var sc0 = stepsNow();
    if (drawer || panel || pen || dark || pzUp("pz-optspop") || (S.editing && S.editing()) || document.hidden || (sc0 && sc0.playing())) { playAt = Date.now(); return; }      // it waits while something is open, and while a slide's flow plays by itself
    var p = (Date.now() - playAt) / (show.secs * 1000), b = document.getElementById("pz-play"); if (b) b.style.setProperty("--p", String(Math.min(1, p)));
    if (p < 1) return;
    playAt = Date.now();
    if (sc0 && sc0.walk(1)) return;                                 // a slide's own steps, one at a time (plan step S14b)
    if (buildStep(1)) return;
    var s = slides(), last = slides().indexOf(now()) >= s.length - 1;
    // a wall screen at the web address loads the page afresh once an hour, at the end of a round, and goes on from the first slide
    if (last && wallCan() && Date.now() - playFrom > WALL_MS) { try { sessionStorage.setItem(WALL_KEY, JSON.stringify({ solo: solo && solo.length > 1 ? solo : solo ? solo[0] : null, story: storyOnly, at: s[0] })); if (s[0].charAt(0) !== "@") location.hash = s[0]; location.reload(); return; } catch (e) {} }
    go(last ? 0 : at + 1);
  }
  function wallCan() { return !INFILE && !S.set && /^https:$/.test(location.protocol) && !(window.claude && window.claude.use); }
  // -- the story: a caption per slide
  function capOf(id) { return S.story && id && id.charAt(0) !== "@" ? S.story.get(base(id)) : ""; }
  function capPaint() {
    var t = on && show.story ? capOf(now()) : "";
    if (!t) { if (capBox) { capBox.remove(); capBox = null; } return; }
    if (!capBox) { capBox = el("div", { class: "pz-cap", role: "note" }, [el("i", { "aria-hidden": "true" }), el("p")]); document.body.appendChild(capBox); }
    var p = capBox.querySelector("p"); if (p.textContent !== t) { p.textContent = t; capBox.classList.remove("in"); void capBox.offsetWidth; capBox.classList.add("in"); }
  }
  // -- Transitions: a window of its own (the owner chose it from the mock), as a presentation program groups them. A click sets the transition of
  //    the slide that shows and plays it; "Apply to all slides" makes it the show's. Speed is a slider, direction where there is one.
  var TRA = {      // a small drawing per transition: what arrives is the darker shape
    none: '<path d="M13 20L27 8"/>', "": '<path d="M11 14h15M21 9.5l5 4.5-5 4.5"/>', fade: '<rect x="9" y="7" width="14" height="10" rx="2" class="q"/><rect x="17" y="11" width="14" height="10" rx="2" class="k"/>',
    push: '<rect x="6" y="8" width="12" height="12" rx="2" class="q"/><rect x="20" y="8" width="14" height="12" rx="2" class="k"/>', wipe: '<rect x="20" y="6" width="14" height="16" class="k"/><path d="M20 5v18"/>',
    split: '<rect x="6" y="6" width="9" height="16" class="k"/><rect x="25" y="6" width="9" height="16" class="k"/>', reveal: '<rect x="8" y="7" width="24" height="14" rx="2" class="q"/><path d="M14 14h12"/>',
    shape: '<circle cx="20" cy="14" r="6.5" class="k"/>', uncover: '<rect x="14" y="7" width="20" height="14" rx="2" class="k"/><rect x="6" y="7" width="12" height="14" rx="2" class="q"/>',
    cover: '<rect x="6" y="7" width="20" height="14" rx="2" class="q"/><rect x="18" y="7" width="16" height="14" rx="2" class="k"/>', rise: '<path d="M20 20V8M15 12.5l5-4.5 5 4.5"/>',
    zoom: '<rect x="9" y="7" width="22" height="14" rx="2" class="q"/><rect x="15" y="10.5" width="10" height="7" rx="1.5" class="k"/>', flip: '<path d="M10 8l9 2v8l-9 2z" class="k"/><path d="M30 8l-9 2v8l9 2z" class="q"/>',
    cube: '<path d="M8 8h13v12H8z" class="q"/><path d="M21 8l11 3v6l-11 3z" class="k"/>', doors: '<path d="M7 7l9 2.5v9L7 21z" class="k"/><path d="M33 7l-9 2.5v9L33 21z" class="k"/>',
    box: '<rect x="8" y="6.5" width="24" height="15" rx="2" class="q"/><rect x="13" y="9.5" width="14" height="9" class="k"/>', clock: '<circle cx="20" cy="14" r="7.5" class="q"/><path d="M20 14V6.5A7.5 7.5 0 0 1 27.5 14z" class="k"/>',
    blinds: '<rect x="7" y="7" width="26" height="3" class="k"/><rect x="7" y="12.5" width="26" height="3" class="k"/><rect x="7" y="18" width="26" height="3" class="k"/>', fall: '<path d="M9 20l5-13 17 6-5 9z" class="k"/>',
    gallery: '<rect x="5" y="9.5" width="8" height="9" rx="1.5" class="q"/><rect x="14.5" y="7" width="13" height="14" rx="2" class="k"/><rect x="29" y="9.5" width="6" height="9" rx="1.5" class="q"/>',
    "switch": '<path d="M7 9l11-2v14L7 19z" class="q"/><path d="M33 9l-13-2v14l13-2z" class="k"/>', random: '<path d="M16.5 11a3.5 3.5 0 1 1 5 3.2c-1 .6-1.5 1.1-1.5 2.3M20 20h.01"/>',
    pan: '<rect x="9" y="7" width="22" height="14" rx="2" class="q"/><path d="M15 14h10M21.500 10.500l3.500 3.500-3.500 3.500"/>', ferris: '<path d="M8 20a12 12 0 0 1 24 0"/><rect x="15" y="6" width="10" height="7" rx="1.500" class="k"/>',
    conveyor: '<rect x="8" y="7" width="10" height="9" rx="1.500" class="q"/><rect x="21" y="7" width="12" height="9" rx="1.500" class="k"/><path d="M6 20h28"/>', rotate: '<path d="M11 7l14 2v10l-14 2z" class="k"/><path d="M29 10v8"/>',
    orbit: '<ellipse cx="20" cy="14" rx="13" ry="6"/><rect x="16" y="10.500" width="8" height="7" rx="1.500" class="k"/>', travel: '<rect x="6.500" y="6.500" width="8" height="6" rx="1.500"/><rect x="24.500" y="14.500" width="9" height="7" rx="1.500" class="k"/><path d="M16 9.500c5 0 6 4 7 6"/>', fly: '<rect x="15.500" y="10.500" width="9" height="7" rx="1.500" class="k"/><path d="M8 7l4 3M32 7l-4 3M8 21l4-3M32 21l-4-3"/>' };
  var DIRA = { r: ["M19 12H6", "M11 7l-5 5 5 5"], l: ["M5 12h13", "M13 7l5 5-5 5"], t: ["M12 5v13", "M7 13l5 5 5-5"], b: ["M12 19V6", "M7 11l5-5 5 5"], v: ["M12 4v16", "M7 9l-3 3 3 3", "M17 9l3 3-3 3"], h: ["M4 12h16", "M9 7l3-3 3 3", "M9 17l3 3 3-3"],
    i: ["M4 4l5 5", "M20 4l-5 5", "M4 20l5-5", "M20 20l-5-5", "M9 5v4H5", "M15 5v4h4"], o: ["M9 9L4 4", "M15 9l5-5", "M9 15l-5 5", "M15 15l5 5", "M4 8V4h4", "M20 8V4h-4"],
    c: ["M12 4a8 8 0 1 1-7.500 5.200", "M4 5v4.500h4.500"], a: ["M12 4a8 8 0 1 0 7.500 5.200", "M20 5v4.500h-4.500"], d: ["M12 4l8 8-8 8-8-8z"] };
  // "Apply to all slides": in a presentation of the reader's own, every slide of that presentation (its own transitions let go);
  // elsewhere every slide of the show. -> true when it was a presentation's
  function allTrans(id) {
    var t = trOf(id), L = lookOf(id), D = PORTAL.shell.decks, ids = L && D && D.of ? D.of(id) || [] : [];
    if (L && D && D.setLook) { D.setLook(id, { move: t.m, dir: t.d, dur: t.s }); ids.forEach(function (x) { delete show.each[x]; }); showKeep(); return true; }
    show.move = t.m; show.dir = t.d; show.dur = t.s; show.each = {}; showKeep(); return false;
  }
  function transArt(k) { var s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 40 28"); s.setAttribute("aria-hidden", "true"); s.innerHTML = '<rect x="2.500" y="2.500" width="35" height="23" rx="4" class="f"/>' + (TRA[k] || ""); return s; }
  // the one gallery of transitions, while editing (editor/ends.js) and while presenting (step EN3, "Make it one"): the line that gives the
  // presentation's own back, then every transition in its group, one picture, its whole name. o { now: the one it comes in with, own: set
  // for this slide alone, travel: Travel is allowed here, cols: how many to a row (6), pick(k): the one chosen, null for the presentation's } -> it, with paint(now, own)
  function transGal(o) {
    var as = PORTAL.menu.row({ k: "tr-as", role: "menuitemradio", ic: ["M9 14L4 9l5-5", "M4 9h10a6 6 0 0 1 0 12h-3"], t: "As the presentation has it", stay: true, fn: function () { o.pick(null); } }), g = el("div", { class: "pz-tw-gal" }, [as]);
    TRG.forEach(function (G0) {
      g.appendChild(el("b", { class: "pz-tw-h", text: G0[1] }));
      g.appendChild(el("div", { class: "pz-tw-grid", role: "group", "aria-label": G0[1], "data-cols": String(o.cols || 6) }, TR.filter(function (t) { return t[2] === G0[0] && (t[0] !== "travel" || o.travel || o.now === "travel"); }).map(function (t) {      // Travel where Things that travel is allowed (plan step F1); one already chosen stays
        var b = el("button", { type: "button", class: "pz-tr", "data-v": t[0] || "glide", "data-do": "tr-" + (t[0] || "glide"), "aria-label": t[1] }, [transArt(t[0]), el("span", { text: t[1] })]);
        b.addEventListener("click", function () { o.pick(t[0]); }); return b; })));
    });
    g.paint = function (now, own) {
      Array.prototype.forEach.call(g.querySelectorAll(".pz-tr"), function (b) { var v = b.getAttribute("data-v") === (now || "glide"); b.classList.toggle("on", v); b.setAttribute("aria-pressed", v ? "true" : "false"); });
      as.classList.toggle("mn-on", !own); as.setAttribute("aria-checked", own ? "false" : "true");
    };
    g.paint(o.now, o.own); return g;
  }
  function transPlay() { var h = !special && R[here()] && S.hosts[R[here()].view], n = h || (stage && stage.querySelector(".pz-special:not(.pz-out)")); moveSet(); if (n) { var d0 = dir; dir = 1; arrive(n); dir = d0; } }
  var transFor = null, optsFor = null;
  function transOpen(again) {
    var id = now(); transFor = id;
    function put(patch) { if (!id) return; var t = trOf(id), o = { m: t.m, d: t.d, s: t.s }; Object.keys(patch).forEach(function (k) { o[k] = patch[k]; }); var e = trEach(o); if (!e) return; show.each[id] = e; showKeep(); transPlay(); paintT(); }
    var gal = transGal({ now: trOf(id).m, own: trOf(id).own, travel: !PORTAL.core || PORTAL.core.allowed("travel", "slide"), pick: function (k) { if (k == null) reset(); else put({ m: k, d: "" }); } }), dirRow = el("div", { class: "pz-tw-row", id: "pz-tr-dirs" }), sp = el("input", { type: "range", id: "pz-tr-speed", min: String(TR_MIN), max: String(TR_MAX), step: "0.1", "aria-label": "How long the transition takes, in seconds" }), spOut = el("output", { id: "pz-tr-secs", for: "pz-tr-speed" });
    var said = el("p", { class: "pz-tw-said", id: "pz-tr-said", role: "status" }), all = el("button", { type: "button", class: "tb pz-go", id: "pz-tr-all", text: "Apply to all slides" }), back = el("button", { type: "button", class: "tb", id: "pz-tr-reset", text: "As the other slides" });
    sp.addEventListener("input", function () { spOut.textContent = (+sp.value).toFixed(1) + " s"; }); sp.addEventListener("change", function () { put({ s: +sp.value }); });
    sp.addEventListener("keydown", function (e) { e.stopPropagation(); });
    all.addEventListener("click", function () { var inDeck = allTrans(id); moveSet(); paintT(); said.textContent = inDeck ? "Every slide of this presentation comes in this way." : "Every slide comes in this way."; });
    function reset() { if (id) delete show.each[id]; showKeep(); transPlay(); paintT(); }
    back.addEventListener("click", reset);
    function paintT() {
      var t = trOf(id), def = trDef(t.m), ds = DIRS[def[3]], dr = ds ? (ds.some(function (x) { return x[0] === t.d; }) ? t.d : ds[0][0]) : "";
      gal.paint(t.m, t.own);
      dirRow.textContent = ""; dirRow.appendChild(el("b", { text: "Direction" }));
      if (ds) dirRow.appendChild(el("div", { class: "seg pz-o-seg pz-tw-dir", role: "group", "aria-label": "Direction" }, ds.map(function (x) { var b = el("button", { type: "button", class: "seg-b" + (x[0] === dr ? " on" : ""), "data-v": x[0], title: x[1], "aria-label": x[1], "aria-pressed": x[0] === dr ? "true" : "false" }, [icon(DIRA[x[0]] || DIRA.r)]); b.addEventListener("click", function () { put({ d: x[0] }); }); return b; })));
      else dirRow.appendChild(el("span", { class: "pz-tw-na", text: t.m === "random" ? "Chosen afresh each time" : "This one has none" }));
      var off = t.m === "none"; sp.disabled = off; sp.value = String(trSecs(t.m === "random" && !t.s ? { m: "" } : t)); spOut.textContent = off ? "" : (+sp.value).toFixed(1) + " s";
      back.hidden = !t.own; said.textContent = t.own ? "Set for this slide." : t.deck ? "As every slide of this presentation." : "As every slide of the show.";
    }
    paintT();
    pzCard(document.getElementById("pz-trans"), "pz-transpop", "", [
      el("div", { class: "pz-tw-top" }, [el("h3", { text: "Transitions" }), (function () { var x = el("button", { type: "button", class: "ib", id: "pz-tr-x", title: "Close", "aria-label": "Close" }, [icon(["M6 6l12 12", "M18 6L6 18"])]); x.addEventListener("click", function () { pzShut("pz-transpop", true); }); return x; })()]),
      gal, dirRow,
      el("div", { class: "pz-tw-row" }, [el("b", { text: "Speed" }), sp, spOut]),
      el("div", { class: "pz-tw-foot" }, [said, el("span", { class: "pz-tw-btns" }, [back, all])])], { cls: "pz-tw", label: "Transitions", stay: true, focus: "none", again: again });      // the next slide leaves it open
  }
  // -- the options of the show, over the bar
  function optsOpen(again) { PORTAL.late.ask("shell-panel", function () { optsOpen0(again); }); }      // the panel stands after the show (step WL1); a downloaded file carries both
  function optsOpen0(again) {
    // the right panel's own rows (PORTAL.panel.rows, step EN8): each switch with what it does as a quiet line under its name
    function kept(k, then) { return { get: function () { return show[k]; }, set: function (v) { show[k] = v; showKeep(); then(v); } }; }
    function sw(id, label, line, own) { return Object.assign({ ctl: "switch", id: id, label: label, line: line }, own); }
    var id = now(), canCap = !!(S.story && S.story.can() && id && id.charAt(0) !== "@"), dark = document.documentElement.getAttribute("data-theme") === "dark";
    var rows = PORTAL.panel.rows([
      sw("pz-o-build", "Build steps", "A slide's tiles appear one at a time (B)", kept("build", function (v) { if (v) { dir = 1; arm(); } else unbuild(); })),
      Object.assign({ ctl: "seg", id: "pz-o-secs", label: "Auto-play, every", opts: SECS.map(function (s) { return [s, s + " s"]; }) }, kept("secs", function () { playAt = Date.now(); })),
      mpCan() ? sw("pz-o-map", "One endless canvas", "The show flies from slide to slide over one map (M: the whole map)", { get: mapOn, set: mpSet }) : null,
      sw("pz-o-story", "Captions", "The story under each slide, for everyone (C)", kept("story", capPaint)),
      { ctl: "text", id: "pz-cap-text", label: "This slide's caption", lines: 2, max: 300, ro: !canCap, place: S.lang.t(canCap ? "A sentence or two that everyone sees under this slide" : id && id.charAt(0) === "@" ? "The cover and the closing slide take no caption." : "No caption for this slide."),
        get: function () { return capOf(id); }, set: function (v) { if (canCap) { S.story.set(base(id), v); capPaint(); } } },
      sw("pz-o-only", "Only the slides with a caption", "A guided story: the other slides are passed", { get: function () { return storyOnly; }, set: function (v) {
        if (v && !slides0().some(function (x) { return !!capOf(x); })) { pzSay("No slide has a caption yet. Write one first."); return; }
        storyOnly = v; if (slides().indexOf(now()) < 0) go(0); else paint();
      } }),
      { ctl: "custom", label: "Ground of the slide", make: function () {
        var box = el("div", { class: "pz-o-sw", id: "pz-o-ground", role: "group", "aria-label": "Ground of the slide" });
        function lit() { Array.prototype.forEach.call(box.querySelectorAll("[data-v]"), function (x) { var o = x.getAttribute("data-v") === show.ground; x.classList.toggle("on", o); x.setAttribute("aria-pressed", o ? "true" : "false"); }); }
        GROUNDS.forEach(function (g) {
          var b = el("button", { type: "button", "data-v": g[0], title: g[1], "aria-label": g[1] }, [el("i", { style: "background:" + (g[2] ? (g[3] ? "linear-gradient(155deg," + g[2] + "," + g[3] + ")" : g[2]) : dark ? faceOf(dark).canvas : F.ground || "#FFFFFF") })]);
          b.addEventListener("click", function () { show.ground = g[0]; showKeep(); groundApply(); lit(); }); box.appendChild(b);
        });
        // a colour of the reader's own: the device's picker
        var pick = el("input", { type: "color", id: "pz-o-own", value: show.own || (hex6((cols() || {}).brand) ? mixHex("#FFFFFF", hex6(cols().brand), 0.16) : "#EEF1F6"), "aria-label": "A colour of your own" }), ob = el("label", { class: "pz-o-ownb", "data-v": "own", title: "A colour of your own" }, [el("i", { style: "background:" + (show.own || "conic-gradient(#3DCD58,#42B4E6,#B48CF0,#F0A04B,#3DCD58)") }), pick]);
        pick.addEventListener("input", function () { show.own = pick.value; show.ground = "own"; ob.firstChild.style.background = pick.value; showKeep(); groundApply(); lit(); });
        box.appendChild(ob); lit();
        return el("div", { class: "pz-o-gr" }, [box, PORTAL.colour(pick, { swatch: ob, label: "A colour of your own" })]);      // a click on the circle opens the Colours window (item z)
      } }]);
    optsFor = id;
    pzCard(document.getElementById("pz-opts"), "pz-optspop", "", [el("h3", { text: "The show" }), rows.el], { cls: "pz-opts", label: "Options of the show", stay: true, focus: "none", again: again });
  }
  function showPaint() {                                            // the slide changed
    capPaint(); playAt = Date.now();
    clearTimeout(armT); if (built && built.id !== now()) unbuild();
    if (show.build && !special) armT = setTimeout(function () { if (on && (!built || built.id !== now())) arm(); }, 420); else if (!show.build || special) unbuild();
    if (pzUp("pz-optspop") && optsFor !== now()) optsOpen(true);      // its caption is the new slide's
    if (pzUp("pz-transpop") && transFor !== now()) transOpen(true);   // and its transition
  }
  function showEnd() { play(false); unbuild(); pzShut(); storyOnly = false; if (capBox) { capBox.remove(); capBox = null; } var d = document.documentElement; lookSet(null); d.style.removeProperty("--bg"); d.style.removeProperty("--pz-ground"); d.removeAttribute("data-ground"); d.removeAttribute("data-ground-dark"); ["data-pz-move", "data-pz-dir"].forEach(function (a) { d.removeAttribute(a); }); ["--pz-x", "--pz-y", "--pz-dur"].forEach(function (v) { d.style.removeProperty(v); }); }
  // a wall screen that loaded itself afresh goes on by itself (a page it names that is gone is dropped: with none of its own left
  // nothing starts, and a first slide that is gone gives way to the first that plays)
  try {
    var wl = JSON.parse(sessionStorage.getItem(WALL_KEY) || "null"); sessionStorage.removeItem(WALL_KEY);
    if (wl && typeof wl === "object") setTimeout(function () { try { var ws = wl.solo ? [].concat(wl.solo).filter(function (x) { return R[x]; }) : null; if (ws && !ws.length) return; if (!on && !ws) flowStart(); if (!on) start(typeof wl.at === "string" && (wl.at.charAt(0) === "@" || R[wl.at]) ? wl.at : 0, ws); if (on) { storyOnly = !!wl.story && slides0().some(function (x) { return !!capOf(x); }); play(true); } } catch (e) {} }, 2200);
  } catch (e) {}
  function toggleFull() {
    try {
      if (document.fullscreenElement) { byUs = true; document.exitFullscreen(); return; }
      var f = root.requestFullscreen ? root.requestFullscreen() : null;
      if (!f) { pzSay("This browser cannot go full screen from here."); return; }
      if (f.catch) f.catch(function () { pzSay("Full screen is not allowed here. Open the page in its own browser tab, or download it as HTML."); });
    } catch (e) { pzSay("Full screen is not allowed here."); }
  }
  function stop(to) {                                               // `to`: a page to go to on leaving (Home); otherwise where leaving leads by itself
    if (!on) return;
    if (S.editing && S.editing()) { pzSay("Save or cancel your changes first."); return; }
    endExtras(); showEnd(); leaveEnd(); shown = null; if (saidN) { PORTAL.said.hush(saidN); saidN = 0; } pgOff();
    on = false; solo = null; soloL = null; DE = null; auto = null; special = null; root.classList.remove("presenting"); close();
    Object.keys(S.hosts).forEach(function (v) { S.hosts[v].style.visibility = ""; });
    if (kept) { kept.forEach(function (n) { S.tools.appendChild(n); }); kept = null; }
    Object.keys(S.hosts).forEach(function (v) { var x = S.hosts[v]; unlift(x); dashOff(x); x.removeAttribute("data-present"); x.removeAttribute("data-pz-read"); x.removeAttribute("data-pz-titled"); x.classList.remove("pz-in-next", "pz-in-prev", "pz-run"); x.style.cssText = ""; x.dispatchEvent(new CustomEvent("pz-measure")); });
    slGone();                                                       // Play this slide, the looks' row (plan step AF-F)
    if (bar) { bar.off(); bar = null; }
    if (ctl) { ctl._bar.remove(); ctl.remove(); ctl = null; }
    if (nav) { nav.remove(); nav = null; }
    if (S.barPaint) S.barPaint();      // the page's own tools back where the page holds them (step CS1, observations 401 and 402)
    closeDrawer();
    if (stage) { stage.remove(); stage = null; }
    try { if (ownFull && document.fullscreenElement) { byUs = true; document.exitFullscreen(); } } catch (e) {}
    ownFull = false;
    if (typeof to === "string") location.hash = to;
  }
  var kept = null, ownFull = false, byUs = false, resize = null;
  function mark(host) {                                             // the page that is showing becomes the slide's content, and slides in
    Object.keys(S.hosts).forEach(function (v) { S.hosts[v].setAttribute("data-present", ""); });
    if (!host) return;
    var turn = !special && shown !== host, head = turn ? headOf(shown) : null;
    frame(host); moveSet();
    // a slide with a ground of its own, or the one after it (step S10a): the window's ground follows it, at once where the slide that
    // arrives stands on the window's ground, once it has come in where it brings its own (a slide of another theme: its ground comes
    // in with it, and the slide that leaves keeps the ground it stood on)
    if (!special && gKeyOf(groundOf()) !== gWas) {
      clearTimeout(gLater);
      if (turn && stage && stage.classList.contains("pz-own") && !calm() && root.getAttribute("data-pz-move") !== "none") gLater = setTimeout(function () { if (on && !special && gKeyOf(groundOf()) !== gWas) groundApply(); }, (parseFloat(root.style.getPropertyValue("--pz-dur")) || 0.6) * 1000);
      else groundApply();
    }
    // things that travel (plan step F1; the owner's observation 163): under the transition Travel, what is the same thing on the slide
    // that leaves and on the one that arrives travels from where it stood to where it stands (PORTAL.travel, by the identity each says
    // on its node), while the rest fades; where Things that travel is switched off, Travel is a fade
    var tvA = shown && shown !== host && !special && root.getAttribute("data-pz-move") === "travel" && PORTAL.travel && !calm() ? (function (n) { var h = n.hidden, v = n.style.visibility, out; n.hidden = false; n.style.visibility = ""; out = PORTAL.travel.seen(n); n.hidden = h; n.style.visibility = v; return out; })(shown) : null,      // (the slide that leaves is already put away: where its things stood is read as it stood)
      tvMs = (parseFloat(root.style.getPropertyValue("--pz-dur")) || 0.8) * 1000;
    if (tvA && tvA.length) requestAnimationFrame(function () { if (on && shown === host) { try { PORTAL.travel.fly(tvA, host, { ms: tvMs }); } catch (e) {} } });
    if (shown && shown !== host && !special) leave(shown, false, host, head); shown = special ? null : host;
    arrive(host); if (turn && parts.head && !(stage && stage.classList.contains("pz-own"))) arrive(parts.head);      // a slide of another theme brings its own title
    mpArrive();                                                       // one endless canvas (plan step AL7): the flight to the place of the slide that shows
    stepsIn(host);                                                    // its own steps: none chosen, and its flow played where it plays by itself (plan step S14b)
    setTimeout(function () { if (on && !host.hidden && shown === host) frame(host); }, 1100);          // again once the page's own opening animation has settled
  }
  var lastAt = null, back = null, pending = null, byStep = [];
  // The owner chose the bar's own Back button over a separate one: while a page was reached from a slide it is filled green and
  // leads back to that slide, and the page's "All sections" line is put away (its space too): `data-came` on every view.
  var navBack = document.getElementById("nav-back");
  function dropBack() {
    back = null; if (navBack) { navBack.classList.remove("ret"); navBack.title = "Back"; }
    Object.keys(S.hosts).forEach(function (v) { S.hosts[v].removeAttribute("data-came"); });
  }
  function resume(b) { start(b.page, b.solo ? (b.solo.length > 1 ? b.solo : b.solo[0]) : null); if (on && b.ink) { strokes = b.ink; inkMake(); ink.classList.add("rest"); }      // what was drawn is still there (step SW1)
    if (on && b.full && document.fullscreenElement) ownFull = true; }
  function offerBack(ret) {
    dropBack(); back = ret;
    if (navBack) { navBack.classList.add("ret"); navBack.title = "Back to the presentation"; }
    Object.keys(S.hosts).forEach(function (v) { S.hosts[v].setAttribute("data-came", ""); });
  }
  if (navBack) navBack.addEventListener("click", function (e) {      // before the bar's own handler: back to the slide, in the same presentation
    if (!back) return;
    e.stopImmediatePropagation(); e.preventDefault();
    if (S.editing && S.editing()) { pzSay("Save or cancel your changes first."); return; }
    var b = back; dropBack();
    if (here() === b.page) resume(b); else { pending = b; location.hash = b.page; }
  }, true);
  S.onRoute = function (h, host) {
    if (pending && !on) { var pb = pending; pending = null; if (h === pb.page) { resume(pb); return; } }
    var deck = asSlides();
    if (!on && deck) {
      auto = true;                                                  // so that slides() is the flow this start will use
      var first = framed() && !S.opened; S.opened = true;           // a downloaded presentation opens on its cover
      var at0 = first ? 0 : slides().indexOf(h); auto = null;
      start(at0, null, true); return;
    }
    if (on && special) { special = null; drawSpecial(); }           // an address was asked for while the cover or the closing slide showed
    // A link on a slide led to a page that is no slide of this presentation (a dashboard, a slide of another presentation): the
    // presentation steps aside for the page as it is, and the bar's own Back, filled green, leads back to the slide it came from
    // (the owner: "I want a back option on the top... back to the previous screen where the presentation was"). Full screen stays.
    // The same for every link on every slide (the owner: "functionality and features have to be consistent across the portal").
    // the addresses the arrows asked for, in order: arrows pressed quickly ask for the next slide before the one before has shown,
    // which is still a step, not a link
    var bi = byStep.indexOf(h), link = on && bi < 0 && h !== lastAt; if (h !== lastAt) byStep = bi < 0 ? [] : byStep.slice(bi + 1);      // the page that shows, told again, is no link
    if (on && !deck && (auto || (!S.set && (link || slides().indexOf(h) < 0)))) {
      var ret = !S.set && lastAt && R[h] && R[h].trail.length ? { page: lastAt, solo: solo, full: ownFull, ink: ink ? strokes : null } : null;
      if (ret) ownFull = false;
      stop(); if (ret) offerBack(ret); return;
    }
    if (!on && back && R[h] && !R[h].trail.length) dropBack();        // the front page: the presentation is over
    if (on) { lastAt = h; mark(host); paint(); }
  };
  S.reframe = function () { if (on && R[here()]) frame(S.hosts[R[here()].view]); };      // a page was redrawn (an edit) or the window changed: the page that shows is fitted again, never another page's host (step FX30)
  // The first page can be drawn before this script has run (the font was already in the browser: a reload, a second visit).
  // It is then looked at now, so that a file of chosen pages opened is a slide every time, not only the first time.
  // Looked at once the whole script has run (step WF4): its last part (export.js) gives PORTAL.shell.present, whose shape drawer a slide's
  // shapes are drawn with
  if (S.shown) Promise.resolve().then(function () { if (S.shown) S.onRoute(S.shown.h, S.shown.host); });
  window.addEventListener("resize", function () { if (on && special) placeStage(); });
  window.addEventListener("resize", S.reframe);
  // Leaving full screen with F or the button keeps the slide showing. Escape leaves the presentation (the owner's rule), also
  // in full screen, where the browser takes the key for itself and only reports that full screen has ended.
  document.addEventListener("fullscreenchange", function () {
    var is = !!document.fullscreenElement, b = document.getElementById("pz-full"), ours = byUs; byUs = false;
    if (!is && on && !ours && (numT || Date.now() - numE < 1500)) { numGone(); numE = 0; ours = true; }      // Escape clears a typed number first (step PS1)
    var popped = !is && Date.now() - presAt < 3000; if (popped) presAt = 0;      // a browser leaves full screen for the window it opens: not the reader's Escape (step FX15)
    if (!is && on && !ours && !popped && !(S.editing && S.editing())) { stop(); return; }
    if (popped && on) pzSay("Full screen ended for the presenter window. F brings it back.");
    if (b) { b.classList.toggle("on", is); b.title = is ? "Leave full screen (F)" : "Full screen (F)"; }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && panel) { close(); return; }
    if (e.key === "Escape" && drawer) { e.preventDefault(); closeDrawer(); return; }
    if (e.key === "Escape" && filtShut()) { e.preventDefault(); return; }      // a slide's page filters open over it (plan step OL-3c)
    if (e.key === "Escape" && on && (pzShut("", true) || slPlayStop())) { e.preventDefault(); return; }      // one of the show's small cards shuts, Play this slide stops (plan step AF-F)
    if (drawer) return;                                             // the list is open: its own buttons take the keys
    if (!on || panel || e.altKey || e.ctrlKey || e.metaKey) return;
    var t = (e.composedPath ? e.composedPath()[0] : e.target) || {}, tag = (t.tagName || "").toLowerCase();
    if ((tag === "input" && t.type !== "checkbox") || tag === "textarea" || tag === "select" || t.isContentEditable) return;      // (a switch takes Space alone, as a button does)
    if (S.editing && S.editing()) return;                           // a page is being edited: Escape cancels the edit and the arrows stay on this page
    if (numKey(e, function (t) { if (dark) pwSay(t); else pzSay(t, { brief: true }); })) { e.preventDefault(); return; }             // a slide by its number, then Enter (step PW1)
    if (mpKey(e)) { e.preventDefault(); return; }                     // one endless canvas: M the whole map, and its own keys while it shows (plan step AL7)
    if (!e.shiftKey && tmKey(e)) { e.preventDefault(); return; }      // the presenter's remote: K, R, comma, full stop, J, T (group FR-B)
    if (e.key === "ArrowRight" || e.key === "PageDown" || (e.key === " " && tag !== "button" && tag !== "input")) { e.preventDefault(); step(1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); step(-1); }
    else if (e.key === "ArrowDown" || e.key === "ArrowUp") { var dn = e.key === "ArrowDown" ? 1 : -1; if (dashStep(dn) || pgStep(dn)) e.preventDefault(); }      // a long dashboard moves inside its slide (plan step DP1), or page after page (step HD1 of the ten)
    else if (e.key === "f" || e.key === "F") { e.preventDefault(); toggleFull(); }
    else if (e.key === "l" || e.key === "L") { e.preventDefault(); toggleFilt(); }
    else if (e.key === "n" || e.key === "N") { e.preventDefault(); toggleNotes(); }
    else if (e.key === "d" || e.key === "D") { e.preventDefault(); toggleInk(); }
    else if (e.key === "p" || e.key === "P") { e.preventDefault(); play(!playing); }
    else if (e.key === "b" || e.key === "B") { e.preventDefault(); show.build = !show.build; showKeep(); if (show.build) { dir = 1; arm(); } else unbuild(); pzSay(show.build ? "Build steps: a slide's tiles appear one at a time." : "Build steps are off."); }
    else if (e.key === "c" || e.key === "C") { e.preventDefault(); show.story = !show.story; showKeep(); capPaint(); pzSay(show.story ? "Captions are showing." : "Captions are hidden."); }
    else if ((e.key === "+" || e.key === "=") && resize && !special) { e.preventDefault(); resize(1); }
    else if ((e.key === "-" || e.key === "_") && resize && !special) { e.preventDefault(); resize(-1); }
    else if (e.key === "Home") { e.preventDefault(); go(0); }
    else if (e.key === "End") { e.preventDefault(); go(slides().length - 1); }
    else if (e.key === "Escape") stop();
  });

