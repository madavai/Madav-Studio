  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: blockTile, byValue, chartTile, draw, faceOf, fitCells, groundCss, groundPic, hash, mini, ownFace, says, stepMarks, stripTile, tableTile,
    thingTile, TILE_PX, tileFace, tileScale
  uses model.js: boxStyle, font, G, ID, isObj, KINDS, marksOf, stops, WARPS
  uses tables.js: laid, tbody, tcols, tcover, TPAD, TRULES, tsay
  uses tabletools.js: LFORMS, TF_OPEN, tfigs, tfMenu, thash, tlink, troom, tspilt, tview
  uses objects.js: face, geom, htmlFrame, htmlStillEl, onOf, wordsBox
  uses slides.js: canvasOfT, contrast, copy, cssOn, curveSvg, hexOf, house, ink, inkF, legible, lookOf, looks, lum, mix, ON_LEAST, paintOf, palette,
    reface, resolve, rgba, sizeOf, themeNow, tlook, tokens, unfilled, wordCss
  uses headfit.js: headFit
  uses moving.js: blkDraw, blkFigs, blkTones, ctlBuild, moLists
  uses appears.js: appears, stepsHid
  uses guides.js: partName, stepMark
  uses window.js: winInner, winPath
  */
  // ---- the renderer: a list of objects drawn into `root` (an element, in the document or a shadow root), each placed absolutely
  // at `o.px` pixels to the inch (128 on a slide, present.js's PX), in paint order. Words in the `.pz-tx > p` structure (so a
  // cover's animations name a paragraph as before); shapes by present.js's own drawing (`shapeEl`: so the slide, the editing
  // screen and the presentation file agree); pictures fitted, cropped and rounded; icons; tables as a real table; logo boxes from
  // the theme's files or the logo the company's settings name; a live chart by `o.chart(obj)`. An object with `sp` stands in a
  // holder of its own (`.pz-an[data-sp]`, as `slideOf` does) so a cover's animations play on it. On a dark ground a word whose
  // colour cannot be read (below 4.5 to 1) is white. The user's own words (a deck's and a slide's, the presenter's line, the
  // company's and the product's names, a table's cells, a shape's words) carry translate="no": the language watcher leaves them;
  // only the app's own words ("Thank you", "Page <n>") speak French and Spanish. No colour and no font is typed here: a colour is
  // a token read against the theme, a family and what stands in for it are the theme's. The look of the roles is the block "a
  // canvas" of shell.css and of styles/portal.css (the two are the same).
  // A shape of an uploaded slide made editable (step S8, `sp`) is drawn from its file by `o.file(obj)` -> { back, ins, wrap }: an `art`
  // is that drawing (`back`) at its box; a text or a title draws it under its words (a shape's fill and outline), pads its words by the
  // file's own insets ([left, top, right, bottom] in inches) unless it says a padding of its own, and keeps them on one line where the
  // file does (`wrap` false).
  //   o: { px, theme (the theme doc: its look), colours, files: { logos: [src], spics: [src], logo }, ground (a colour), words:
  //        { title, line2, by, contact }, page, pages, show (build steps), editor (guides), mini, chart(obj), art(obj), file(obj) }
  var SAY = { closing: "Thank you" };                               // the closing slide's title while the theme gives it no words of its own
  // What an object with words says, by one rule for the screen and the presentation file (templates/deckfile.js, `objects`): the words
  // the download gives for its role (`o.words`: the deck's title, its presenter and date), else its own, else a cover's title the
  // product's name, a closing's title "Thank you" (`app`: the app's own word, which speaks French and Spanish), a cover's second
  // line the company's name. -> { paras, app } for a title, a subtitle or a text; null when it has nothing to say (not drawn)
  // the footer's line (step PS1; the point P28): its words, then its date in the reader's language: the day it is shown ("day"), the day
  // typed, or none. The day it is shown is a run of its own (`dt`): a presentation file writes it as its own field (templates/deckfile.js)
  function footSays(q) {
    var p0 = (q.paras || []).filter(function (p) { return p.t; }), t = p0.map(function (p) { return p.t; }).join(" "), m = /^(\d+)-(\d+)-(\d+)$/.exec(q.ft), d = new Date(), SH = G.PORTAL.shell, F = G.PORTAL.figs;
    var at = m ? { y: +m[1], mo: +m[2], d: +m[3] } : { y: d.getFullYear(), mo: d.getMonth() + 1, d: d.getDate() }, day = q.ft === "none" || !F ? "" : F.clock({ ck: "date" }, at, SH && SH.lang && SH.lang.now ? SH.lang.now() : "en");
    if (!t && !day) return null; var a = t + (t && day ? " \u00b7 " : ""), p = { t: a + day }; if (day && !m) p.runs = (a ? [{ t: a }] : []).concat([{ t: day, dt: 1 }]); return p;
  }
  function says(q, o) {
    o = o || {};
    if (q.k === "title" || q.k === "subtitle") {
      var said = (q.role && o.words && o.words[q.role]) || q.t || "", app = false;
      if (!said && o.which === "closing" && q.k === "title") { said = SAY.closing; app = true; }
      if (!said && o.which === "cover" && q.k === "title") said = (G.PORTAL.company || {}).product || "";
      return { paras: [{ t: said }], app: app };
    }
    if (q.k !== "text") return null;
    if (q.ft) { var fw = footSays(q); return fw ? { paras: [fw], app: false } : null; }
    var ps = q.paras || [], w = q.role && o.words && o.words[q.role];
    if (w) return { paras: [{ t: w }], app: false };                  // the presenter and the date, the deck's own line, as the download gives them
    if (q.role && !ps.some(function (p) { return p.t; })) {
      w = q.role === "line2" && o.which === "cover" ? (G.PORTAL.company || {}).name || "" : "";
      return w ? { paras: [{ t: w }], app: false } : null;            // a line of the cover or the closing with nothing to say is not drawn
    }
    return { paras: ps, app: false };
  }
  var ROLE_SIZE = { h: "heading", v: "title", q: "heading", by: "small" }, ROLE_K = { v: 1.2, q: 1.3 };
  // a family and what stands in for it, as the theme gives them (PORTAL.theme.fonts): no family is typed here; with none given the
  // words take the family of what holds them
  function stackOf(f) { var fam = f && typeof f === "object" ? String(f.family || "").replace(/["\\;]/g, "") : ""; return [fam ? '"' + fam + '"' : "", f && typeof f.fallback === "string" ? f.fallback : ""].filter(Boolean).join(", "); }
  function faceOf(fam, hf) { fam = font(fam); return fam && fam !== String((hf || {}).family || "") ? ['"' + fam + '"', stackOf(hf)].filter(Boolean).join(", ") : stackOf(hf); }
  // a family a thing names itself (a run, a text, a cell): one of the theme's stands as the theme gives it; any other with the stand-in of its kind
  function ownFace(fam, hf) { var f = font(fam); return f && f === String((hf || {}).family || "") ? stackOf(hf) : f ? face(f) : stackOf(hf); }
  // what the chips of a step strip and of a controller stand on, write in and are edged with (`--cv-cg`, `--cv-ct`, `--cv-cb`), one rule (steps FX30, FX30b): the
  // theme's own; on the app's dark face (`night`) that face's raised ground; a controller on a slide's own dark ground (`dark`) a little lighter than that
  // ground, since its words stand on the slide too and are white
  function chipFace(s, P, dark, night) {
    var nf = night ? (themeNow().faces || {}).dark || {} : null, own = dark && !nf;
    s.setProperty("--cv-cg", nf && nf.panel2 || (own ? mix("#FFFFFF", dark.a, 0.14) : P.panel || P.white || "")); s.setProperty("--cv-ct", nf && nf.text || (own ? "#FFFFFF" : P.dark || ""));
    s.setProperty("--cv-cb", nf && nf.lineStrong || (own ? rgba("#FFFFFF", 0.35) : P.grey ? rgba(P.grey, 0.32) : ""));
  }
  // the step strip (step S14b; decision 576): its numbered chips spread along it, a thin line between them (the app's one connector
  // style), the chosen one lit by `stepShow` (guides.js); their size follows the strip's height, a name too long for its share is cut with
  // "…". A step's name is the user's own; a step with none says "Step 2" in the app's words. With Play the flow on, its button at the
  // end, where the flow can play (`c.play` false: a file written, where nothing plays). Its colours are the theme's: light chips on
  // any ground, the brand where a step is chosen.
  // ONE drawer for a slide's strip and a dashboard's (plan step AF-B2; the owner's observations 249 and 274: "the way the solution is
  // rendered on the screen ... should be unified"): `c` says where it is drawn, { D, px, k, P, dark, FB, mini, editor, play } on a
  // slide's drawing (the renderer's own), `c.tile` { ink(c), icon(paths) } for the strip that stands over a dashboard's tiles
  // (`stripTile`, below): there it is a row of the page (no height of its own in inches), its chips also wear the page's own class
  // names so the page's stylesheet dresses them in the app's colours (a step's own colour as `--wg-sc`), and an arrow stands either
  // side. What a step's chip says of it (`data-step`, `data-s`, `data-nt`, `data-sl`) and what the strip says (`data-steps`,
  // `data-out`, `data-play`, `data-s`, `data-tm`) are the same on both: `stepShow` and `stepper` read nothing else
  function stripDraw(n, q, c) {
    var D = c.D, px = c.px || 1, P = c.P || {}, TL = c.tile || null, cls = function (a, b) { return TL ? a + " " + b : a; };
    function el(tag, k0) { var e = D.createElement(tag); if (k0) e.className = k0; return e; }
    function arrow(way, words, d) { var b = el("button", "cv-arr wg-sarr"); b.type = "button"; b.setAttribute("data-way", String(way)); b.title = words; b.setAttribute("aria-label", words); if (typeof TL.icon === "function") b.appendChild(TL.icon([d])); return b; }
    var sts = Array.isArray(q.steps) ? q.steps : [], row = TL ? n : el("div", "cv-sr"), s = n.style, fs = Math.max(6, q.h * px * 0.38), tag = !TL && (c.mini || c.editor) ? "span" : "button";      // drawn small, or where a slide is made, a chip is no control
    n.classList.add("cv-steps"); n.setAttribute("role", "group"); n.setAttribute("aria-label", "Steps");
    // steps with a condition on the data (plan step FX4; the owner's observation 174, X3 "Next month the deck adapts by itself"): a step
    // whose rule does not hold as the strip is drawn is out of the story (PORTAL.forks.skipped on the figures as they are now,
    // PORTAL.figs.val; a figure not at hand keeps it): left out of `data-steps`, so the one rule and the one player pass it with no code
    // of their own, and named in `data-skip`, so its things stay hidden while a step is taken. Where a slide is made every step stays,
    // the skipped chip marked. Admin Control's switch off keeps what was made playing (observation 333)
    var made = TL ? !!TL.edit : !!(c.editor || c.mini), FKS = G.PORTAL && G.PORTAL.forks, FGS = G.PORTAL && G.PORTAL.figs;
    var skip = FKS && FGS && typeof FGS.val === "function" && sts.some(function (x) { return x.wh; }) ? FKS.skipped(sts, FGS.val) : [];
    n.setAttribute("data-steps", sts.filter(function (x) { return made || skip.indexOf(x.id) < 0; }).map(function (x) { return x.id; }).join(" ")); n.setAttribute("data-out", q.out || "dim");
    if (!TL) n.setAttribute("data-px", String(px));
    if (skip.length) n.setAttribute("data-skip", skip.join(" ")); else n.removeAttribute("data-skip");
    if (q.play) n.setAttribute("data-play", "1"); if (q.s) n.setAttribute("data-s", String(q.s)); if (q.rp) n.setAttribute("data-r0", String(q.r0 || 0)); else n.removeAttribute("data-r0");      // a recorded pace (plan step ST8): the flow waits r0 before its first step
    if (q.tm) n.setAttribute("data-tm", q.tm);
    var au = sts.filter(function (x) { return x.au; }).map(function (x) { return x.id; }).join(" "); if (au) n.setAttribute("data-au", au); else n.removeAttribute("data-au");      // the steps taken by themselves (step PS1)
    if (!TL && stepsHid(q)) n.style.display = "none";               // steps with no strip: nothing of them is drawn anywhere
    if (q.sc) n.setAttribute("data-sc", "1"); else n.removeAttribute("data-sc");      // told by scrolling where it is read (plan rows ST6, F10: PORTAL.scrolly.ride)
    // steps made from the script or the arrows (plan steps TD2, TD5): said on the strip; the arrows' steps have no strip where they are
    // read, presented or in a file ("No strip and no numbers"): their chips stand invisible, the arrows of the strip, Space and Next walk
    var byHid = (q.by === "arrows" || q.by === "months") && !(TL ? TL.edit : c.editor || c.mini); if (q.by) n.setAttribute("data-by", q.by); else n.removeAttribute("data-by");
    if (TL) {
      n.classList.add("wg-steps"); n.setAttribute("data-k", "steps");
      if (q.font) s.setProperty("--wg-sf", "'" + String(q.font).replace(/'/g, "") + "'");
      if (q.pt) s.setProperty("--wg-sp", Math.round(q.pt * 4 / 3) + "px");
      row.appendChild(arrow(-1, "The step before", "M15 6l-6 6 6 6"));
    } else {
      chipFace(s, P, false, c.night);
      s.setProperty("--cv-cl", c.dark ? rgba("#FFFFFF", 0.5) : P.grey ? rgba(P.grey, 0.45) : "");
      row.style.fontSize = fs + "px"; row.style.fontFamily = c.FB;
    }
    // a step's own colour, its circles' numbering, font and size (step N16, the owner's observation 88): a step with a colour of its
    // own wears it on its circle, on the line leading to it once reached, round its chip when chosen and as the glow round its things
    // (`--cv-sg`, read by `stepShow`); a step with none keeps the theme's (`--cv-acc`, `--cv-glow`). Its words on the circle are
    // white, or the slide's dark where white cannot be read on that colour (below 3 to 1)
    var shown = 0, unseen = 0;
    sts.forEach(function (x, i) {
      var out = skip.indexOf(x.id) >= 0; if (out && !made) return;      // out of the story where read, presented or in a file: no chip, the marks counted again
      var sc = x.c ? (TL ? (typeof TL.ink === "function" ? TL.ink(x.c) : "") : ink(x.c, P)) : "", mk = stepMark(made ? i - unseen : shown, q.num), cl = null; if (x.un) unseen++; else shown++;
      if (shown > 1) { cl = el("i", cls("cv-cl", "wg-sline")); if (TL) cl.setAttribute("aria-hidden", "true"); row.appendChild(cl); }
      var b = el(tag, cls("cv-chip", "wg-schip")), cn = el("span", cls("cv-chn", "wg-smark")), ct = el("span", cls("cv-cht", "wg-sname"));
      // its own seconds and its note for the presenter (plan step ST4); its spotlight's stop (plan step ST7): on a slide in the
      // drawing's pixels, over a dashboard's tiles as it is kept (its shape, and how large against its tiles: plan step AF-B3)
      var slp = TL ? 1 : px;
      b.setAttribute("data-step", x.id); if (x.s) b.setAttribute("data-s", String(x.s)); if (x.nt) b.setAttribute("data-nt", x.nt); if (x.wt) { b.setAttribute("data-wt", x.wt.c); if (x.wt.a !== undefined) b.setAttribute("data-wa", String(x.wt.a)); b.classList.add("cv-wt"); }      /* a step that waits for a guess (plan step ST9) */ if (x.sl) b.setAttribute("data-sl", [x.sl.x * slp, x.sl.y * slp, x.sl.w * slp, (x.sl.h || x.sl.w) * slp].map(function (v) { return Math.round(v * 10) / 10; }).join(" ") + " " + (x.sl.f || "circle"));
      // a story that forks (plan step FX3): the step's choices (`data-fk`, the player lays them as buttons) and where it goes after
      // (`data-nx`); a step with a condition says so where it is made (`data-wh`: "1" in the story now, "0" skipped now)
      if (x.fk) { b.setAttribute("data-fk", JSON.stringify(x.fk)); b.classList.add("cv-fk"); } if (x.nx) b.setAttribute("data-nx", x.nx);
      if (x.wh && made) { b.setAttribute("data-wh", out ? "0" : "1"); if (out) b.classList.add("cv-skip"); }
      if (x.cm) b.setAttribute("data-cm", x.cm.f ? "f" : [x.cm.x, x.cm.y, x.cm.z].join(" "));      // the view this step shows (plan steps FX1, F1): in inches, the strip saying how many pixels an inch is (`data-px`)
      if (tag === "button") { b.type = "button"; b.setAttribute("aria-pressed", "false"); }
      if (x.un) { b.style.display = "none"; if (cl) cl.style.display = "none"; }      // out of sight: the strip is full (step PS1)
      if (byHid) { b.style.visibility = "hidden"; if (cl) cl.style.visibility = "hidden"; }
      if (sc && TL) b.style.setProperty("--wg-sc", sc);
      else if (sc) {
        [b, cl].forEach(function (z) { if (!z) return; z.setAttribute("data-c", sc); z.style.setProperty("--cv-sc", sc); });
        b.style.setProperty("--cv-so", contrast(sc, "#FFFFFF") >= 3 || !P.dark ? "#FFFFFF" : P.dark); b.style.setProperty("--cv-sw", rgba(sc, 0.12));
        b.style.setProperty("--cv-sg", "drop-shadow(0 0 " + Math.round(0.06 * px * 100) / 100 + "px " + rgba(sc, 0.55) + ")");
      }
      cn.textContent = mk; cn.setAttribute("aria-hidden", "true");
      if (!TL && q.font) cn.style.fontFamily = face(q.font) || "";
      if (!TL && q.pt) cn.style.fontSize = Math.round(q.pt * c.k * 100) / 100 + "px";      // the circle grows with its words (its sides are in em)
      if (x.name) { ct.textContent = x.name; ct.setAttribute("translate", "no"); } else ct.textContent = "Step " + mk;
      if (TL) { b.title = x.name || "Step " + mk; if (x.name && PORTAL.shell && PORTAL.shell.lang) PORTAL.shell.lang.named(b, x.name, true); }
      b.appendChild(cn); b.appendChild(ct); row.appendChild(b);
    });
    if (TL) row.appendChild(arrow(1, "The next step", "M9 6l6 6-6 6"));
    if (q.play && sts.length && c.play !== false) {
      var pb = el(tag, cls("cv-play", "wg-splay")), sv = D.createElementNS("http://www.w3.org/2000/svg", "svg"), pa = D.createElementNS("http://www.w3.org/2000/svg", "path"), pw = el("span", cls("cv-pw", "wg-spw"));
      if (tag === "button") { pb.type = "button"; pb.setAttribute("aria-pressed", "false"); } if (TL) pb.title = "Play the flow"; sv.setAttribute("viewBox", "0 0 24 24"); sv.setAttribute("aria-hidden", "true"); pa.setAttribute("d", "M8 5.5v13l10.5-6.5z");
      sv.appendChild(pa); pb.appendChild(sv); pw.textContent = "Play the flow"; pb.appendChild(pw); row.appendChild(pb);
    }
    if (!TL) n.appendChild(row);
  }
  // a dashboard's strip, over its tiles (plan step AF-B2): the one drawer above, asked with the strip handed as a thing
  // (PORTAL.dsteps.thing) -> the row, or null where it has no step. o: { ink(c): a step's own colour as the page writes it,
  // icon(paths): the page's own icon, play: false where nothing plays, edit: true on the editing screen }
  function stripTile(q, o) {
    o = o || {}; if (!isObj(q) || !Array.isArray(q.steps) || !q.steps.length) return null;
    var D = o.doc || G.document, n = D.createElement("div");
    stripDraw(n, q, { D: D, tile: { ink: o.ink, icon: o.icon, edit: !!o.edit }, play: o.play });
    return n;
  }
  // what a thing says of the steps on its node (step S14b; plan steps ST1 and ST2): the steps it shows in, how it comes in and goes
  // out ("in from out to wait length", a dash where one says nothing) and the parts it points at; what `stepShow` reads to light,
  // dim or hide it. One writer for a slide's thing and a dashboard's tile (plan step AF-B2)
  function stepMarks(node, q) {
    if (!node || !isObj(q)) return;
    if (Array.isArray(q.shows) && q.shows.length) node.setAttribute("data-shows", q.shows.join(" ")); else node.removeAttribute("data-shows");
    if (q.se && (q.shows || q.se.out)) node.setAttribute("data-se", [q.se["in"], q.se.from, q.se.out, q.se.to, q.se.d, q.se.s].map(function (x) { return x == null ? "-" : String(x); }).join(" ")); else node.removeAttribute("data-se");
    if (q.pk && q.shows) node.setAttribute("data-pk", JSON.stringify(q.pk)); else node.removeAttribute("data-pk");
    if (q.ap && q.shows) node.setAttribute("data-ap", q.pts ? "pts" : "1"); else node.removeAttribute("data-ap");      // it waits for its step where it is presented (step PS1)
  }
  function webGo(node, url) {                                          // a click or Enter on a thing that leads to a web address; a link in its words keeps its own
    function go(e) { if (e.type === "keydown" && e.key !== "Enter") return; if (e.target && e.target.closest && e.target.closest("a.cv-web")) return; e.preventDefault(); e.stopPropagation(); G.open(url, "_blank", "noopener,noreferrer"); }
    node.addEventListener("click", go); node.addEventListener("keydown", go);
  }
  // what a colour by value draws on a cell (`K`, as PORTAL.cells `draws` says it): its bar, and its sign or small chart; one drawing for the
  // canvas's table and, step GF1b, for a chart that is a table on a dashboard (`byValue`, its ground too)
  function valueBar(td, K, mix) {
    var s = td.style;
    if (K.bar) {
      var bw = Math.round(K.bar.v * 1000) / 10, bg = (mix || rgba)(K.bar.c, K.bar.a, K.bar.k);
      s.backgroundImage = "linear-gradient(90deg," + bg + " 0," + bg + " " + bw + "%,transparent " + bw + "%)" + (K.fill && K.fill2 ? ",linear-gradient(180deg," + rgba(K.fill.c, K.fill.a) + "," + rgba(K.fill2.c, K.fill2.a) + ")" : "");
      s.backgroundSize = "100% 62%" + (K.fill && K.fill2 ? ",100% 100%" : ""); s.backgroundPosition = "0 50%" + (K.fill && K.fill2 ? ",0 0" : ""); s.backgroundRepeat = "no-repeat";
      td.setAttribute("data-bar", String(bw));
    }
  }
  function valueMarks(td, K) {
    var D = td.ownerDocument;
    if (K.lit) td.setAttribute("data-lit", K.lit);
    var SV = "http://www.w3.org/2000/svg", svgOf = function (vb, cls) { var g0 = D.createElementNS(SV, "svg"); g0.setAttribute("viewBox", vb); g0.setAttribute("aria-hidden", "true"); g0.setAttribute("class", cls); return g0; };
    if (K.icon) {
      var ic = svgOf("0 0 12 12", "cv-ic"), ip = D.createElementNS(SV, K.icon.s === "dot" ? "circle" : "path");
      if (K.icon.s === "dot") { ip.setAttribute("cx", "6"); ip.setAttribute("cy", "6"); ip.setAttribute("r", "4.2"); }
      else { ip.setAttribute("d", TRULES.signOf(K.icon.s)); ip.setAttribute("fill-rule", "evenodd"); }
      ip.setAttribute("fill", K.icon.c); ic.appendChild(ip); ic.style.width = ic.style.height = "0.72em"; ic.style.verticalAlign = "-0.04em"; ic.style.marginInlineEnd = "0.36em"; ic.style.display = "inline-block";
      td.setAttribute("data-icon", K.icon.s); if (K.icon.say) { ic.removeAttribute("aria-hidden"); ic.setAttribute("role", "img"); ic.setAttribute("aria-label", K.icon.say); } td.insertBefore(ic, td.firstChild);
    }
    if (K.spark) {
      var sk = svgOf("0 0 100 24", "cv-spark"), vs = K.spark.v, nn = vs.length; sk.setAttribute("preserveAspectRatio", "none");
      sk.style.display = "block"; sk.style.width = "100%"; sk.style.height = "1.15em"; sk.style.overflow = "visible";
      if (K.spark.s === "bar") {
        var bwid = 100 / nn, zy = 22 - K.spark.z * 20;
        vs.forEach(function (v1, k6) { var rc = D.createElementNS(SV, "rect"), y1 = 22 - v1 * 20; rc.setAttribute("x", String(k6 * bwid + bwid * 0.14)); rc.setAttribute("width", String(bwid * 0.72)); rc.setAttribute("y", String(Math.min(y1, zy))); rc.setAttribute("height", String(Math.max(0.6, Math.abs(zy - y1)))); rc.setAttribute("fill", K.spark.c); sk.appendChild(rc); });
      } else {
        var pl = D.createElementNS(SV, "polyline"); pl.setAttribute("points", vs.map(function (v1, k6) { return (nn > 1 ? k6 * 100 / (nn - 1) : 50) + "," + (22 - v1 * 20); }).join(" "));
        pl.setAttribute("fill", "none"); pl.setAttribute("stroke", K.spark.c); pl.setAttribute("stroke-width", "1.6"); pl.setAttribute("stroke-linejoin", "round"); pl.setAttribute("stroke-linecap", "round"); pl.setAttribute("vector-effect", "non-scaling-stroke"); sk.appendChild(pl);
      }
      td.setAttribute("data-spark", K.spark.s); td.appendChild(sk);
    }
  }
  function byValue(td, K, mix) {                                       // mix(colour, how much of it, its name): the page's own way to write a colour, so that it turns with light and dark
    if (K.fill) td.style.background = mix(K.fill.c, K.fill.a, K.fill.k); valueBar(td, K, mix); valueMarks(td, K);
    var p = td.querySelector(".cv-ic > *"); if (p) p.style.fill = mix(K.icon.c, 1, K.icon.k); if (K.fill && K.fill.k !== "brand" && K.ink) td.style.color = K.ink;
  }

  function draw(root, list, o) {
    o = o || {};
    var D = root.ownerDocument || G.document, px = o.px || 128, th = themeNow(o.th), L = o.look || lookOf(o.theme, o.th), P = o.palette || palette(o.colours, o.th), files = o.files || {}, step = 0, held = {};
    var HF = th.fonts || {}, FH = faceOf(L.fonts && L.fonts.heading, HF.title), FB = faceOf(L.fonts && L.fonts.body, HF.reading), k = px / 72;
    var gr = hexOf(o.ground) || "", dark = gr && lum(gr) < 0.2 ? { a: gr } : null, fitT = [], fitS = [], TF = isObj(o.tf) ? o.tf : {};
    var ALL = Array.isArray(o.all) ? o.all : Array.isArray(list) ? list : [], LINKED = [], LNS = "http://www.w3.org/2000/svg";      // `all`: every thing of the slide, a hidden one too (a linked chart finds its table there: step N15e)      // `tf`: a table's filters for the moment, by its id (step N15a), kept by whoever holds the drawing
    root.classList.add("cv");
    root.style.setProperty("--cv-acc", P.brand || P.strong || ""); root.style.setProperty("--cv-on", "#FFFFFF");
    if (P.grey) root.style.setProperty("--cv-band", rgba(P.grey, 0.08));
    if (P.brand) root.style.setProperty("--cv-weak", rgba(P.brand, 0.12));
    // a thing lit in a step of the slide's strip (step S14b, decision 577): a soft glow of the theme's brand round its shape
    root.style.setProperty("--cv-glow", P.brand ? "drop-shadow(0 0 " + Math.round(0.06 * px * 100) / 100 + "px " + rgba(P.brand, 0.55) + ")" : "drop-shadow(0 0 0 transparent)");
    // a link's pill writes in the brand's ink; on a dark ground where that cannot be read (below 4.5 to 1), in the brand, else white,
    // as every word is (a slide of one's own presented in the reader's dark face, or wearing a theme of a dark ground: step S10a)
    var pin = P.ink || P.strong || ""; if (dark && pin && !legible(pin, dark)) pin = P.brand && legible(P.brand, dark) ? P.brand : "#FFFFFF";
    root.style.setProperty("--cv-ink", pin);
    // whatever is drawn inside (a live chart) wears the slide's colours, not the app's (round step R1)
    tokens(P).split(";").forEach(function (d) { var at = d.indexOf(":"); if (at > 0) root.style.setProperty(d.slice(0, at), d.slice(at + 1)); });
    function el(tag, cls) { var e = D.createElement(tag); if (cls) e.className = cls; return e; }
    function pt(v) { return v * k + "px"; }
    // (step SW2, F510) a slide shown on the app's dark face is still the slide a person coloured: a colour chosen by hand stays as it was chosen, where it can
    // be made out at all on that face (2 to 1, the least a word on the brand may have); a colour of the theme's, and one nobody could see there, turns white
    // (a small copy and a dashboard's tile have their colours from `reface`: the same colour made lighter, since their words are small)
    function byHand(c, h) { return o.night && !o.tile && !o.mini && !!hexOf(c) && contrast(h, dark.a) >= ON_LEAST; }
    function colourOf(c, dflt) { var h = ink(c, P) || ink(dflt, P); return dark && h && !legible(h, dark) && !byHand(c, h) ? "#FFFFFF" : h; }
    function place(n, q) {
      var s = n.style; s.left = q.x * px + "px"; s.top = q.y * px + "px"; s.width = q.w * px + "px"; s.height = q.h * px + "px";
      if (q.rot) s.rotate = q.rot + "deg";
    }
    function boxLook(n, f) {                                          // a box's fill, outline, corner, padding, shadow and effects
      if (!f) return; var s = n.style, al = 1 - (+f.fa || 0) / 100, a = ink(f.fill, P), b = ink(f.fill2, P);
      if (a && stops(f)) s.background = (f.grad === "rad" ? "radial-gradient(ellipse farthest-corner," : "linear-gradient(" + ((f.ga != null ? f.ga : 90) + 90) + "deg,") + f.gs.map(function (st) { return rgba(ink(st.c, P) || a, al * (1 - (st.a || 0) / 100)) + " " + st.p + "%"; }).join(",") + ")";      // its own stops (round step R6b)
      else if (a) s.background = b ? (f.grad === "rad" ? "radial-gradient(circle," : "linear-gradient(180deg,") + rgba(a, al) + "," + rgba(b, al) + ")" : rgba(a, al);
      var l = ink(f.ln, P); if (l) s.border = Math.max(1, (f.lw != null ? f.lw : 1) * k) + "px " + (f.ld === "dash" ? "dashed" : f.ld === "dot" ? "dotted" : "solid") + " " + l;
      if (f.r != null) s.borderRadius = f.r * px / 96 + "px";
      if (f.pad != null) s.padding = f.pad * px + "px";
      effects(n, f, true);
    }
    // a kept shadow (`sh`, the format ribbon's) is one drop shadow, read as the effect it becomes (decision 37): straight down
    // 2.88 points, blurred 4.32, in the theme's dark at 30 %; an effect with no colour of its own takes the theme's dark too
    // `box`: true for a box (its inner shadow, bevel, contour and depth as its own shadows), "shape" for a drawn shape (present.js draws
    // those in its drawing), else a thing (a picture, an icon, a logo, a file's drawing: an inner shadow laid over it). Round step R12:
    // a glow, a reflection, the 3-D rotation and a shadow's size, drawn as near as a browser can (the file says them exactly)
    // glass (plan step SH6): frost is costly, so a slide drawn small (a slide's small copy on a tile, in the strip or the sorter: `mini`;
    // a gallery's tile under 40 pixels to the inch) shows its glass clear, with no frost
    var FROST_PX = 40;
    function effects(n, f, box) {
      var s = n.style, fl = [], bs = [], tf = [], W = parseFloat(s.width) || 0, H = parseFloat(s.height) || 0;
      ((f.sh ? [{ t: "drop", x: 0, y: 2.88, b: 4.32, a: 30 }] : []).concat(f.fx || [])).forEach(function (e) {
        var c = ink(e.c, P) || P.dark || "", a = (e.a != null ? e.a : 35) / 100, sh = pt(e.x || 0) + " " + pt(e.y || 0) + " " + pt(e.b || 0);
        if (e.t === "drop" && c) {
          var big = e.s != null && e.s !== 100, slant = e.sy != null || e.kx;
          if (box === "shape" && (big || slant)) return;                // present.js lays a shadow of its own size or slant under the drawing
          if (box === true && big && W) bs.push(sh + " " + (e.s - 100) / 200 * Math.min(W, H) + "px " + rgba(c, a));
          else fl.push("drop-shadow(" + sh + " " + rgba(c, a) + ")");
        }
        else if (e.t === "inner" && c) {
          if (box === true) bs.push("inset " + sh + " " + rgba(c, a));
          else if (box !== "shape") { var ov = el("i", "cv-inset"); ov.style.cssText = "position:absolute;inset:0;pointer-events:none;border-radius:inherit;box-shadow:inset " + sh + " " + rgba(c, a); n.appendChild(ov); }
        }
        else if (e.t === "glow" && c) { var gb = (e.b != null ? e.b : 8) * k; fl.push("drop-shadow(0 0 " + gb / 3 + "px " + rgba(c, a) + ")", "drop-shadow(0 0 " + gb / 2 + "px " + rgba(c, a * 0.8) + ")"); }
        else if (e.t === "blur") fl.push("blur(" + pt(e.b || 0) + ")");
        else if (e.t === "bgblur") {
          if (px < FROST_PX || o.mini) return;
          // on a drawn shape the frost lies inside the form's own outline (a layer under the drawing, cut to its filled marks), never
          // across its whole box (plan step SH6); a box and any other thing is frosted whole, as before
          var bf = "blur(" + pt(e.b || 0) + ")", sg = box === "shape" ? n.querySelector("svg") : null, gg = sg ? sg.querySelector("g") : null;
          var fills = gg ? Array.prototype.filter.call(gg.querySelectorAll("path"), function (m) { var fl0 = m.getAttribute("fill"); return fl0 && fl0 !== "none" && !m.hasAttribute("data-shade") && !(m.parentNode && m.parentNode.getAttribute("data-hand") === "2"); }) : [];
          if (fills.length && W > 0 && H > 0) {
            // cut by a mask of the form's own filled marks (a mask holds where a card with round corners stands round the slide; a
            // clip does not there), at any scale the slide is shown at
            var tr = gg.getAttribute("transform") || "", w72 = W / k, h72 = H / k, flip = (/scale\(-1 1\)/.test(tr) ? "translate(" + w72 + " 0) scale(-1 1) " : "") + (/scale\(1 -1\)/.test(tr) ? "translate(0 " + h72 + ") scale(1 -1)" : "");
            var mk = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 " + w72 + " " + h72 + "' preserveAspectRatio='none'><g" + (flip ? " transform='" + flip + "'" : "") + ">" + fills.map(function (m) { return "<path fill-rule='evenodd' d='" + String(m.getAttribute("d") || "").replace(/[^-0-9a-zA-Z., ]/g, "") + "'/>"; }).join("") + "</g></svg>";
            var fr = el("i", "cv-frost"), mu = 'url("data:image/svg+xml,' + encodeURIComponent(mk) + '")';
            fr.style.cssText = "position:absolute;inset:0;pointer-events:none;backdrop-filter:" + bf + ";-webkit-backdrop-filter:" + bf; fr.style.maskImage = mu; fr.style.webkitMaskImage = mu; fr.style.maskSize = "100% 100%"; fr.style.webkitMaskSize = "100% 100%"; fr.style.maskRepeat = "no-repeat"; fr.style.webkitMaskRepeat = "no-repeat";
            n.insertBefore(fr, n.firstChild);
          } else { s.backdropFilter = bf; s.webkitBackdropFilter = bf; }
        }
        else if (e.t === "refl") { var rs = e.s != null ? e.s : 50, ra = e.a != null ? e.a : 50; s.webkitBoxReflect = "below " + pt(e.d || 0) + " linear-gradient(transparent " + (100 - rs) + "%, " + rgba(P.dark || "#FFFFFF", ra / 100) + ")"; }
        else if (e.t === "3d") {
          var rx = e.rx || 0, ry = e.ry || 0, rz = e.rz || 0, R = Math.PI / 180;
          if (e.pv) tf.push("perspective(" + Math.max(W, H, 60) / 2 / Math.tan(Math.min(e.pv, 119) * R / 2) + "px)");
          if (rx || ry || rz) tf.push("rotateY(" + rx + "deg) rotateX(" + -ry + "deg) rotateZ(" + rz + "deg)");
          if (box === true) {
            var bw = (e.bv ? (e.bw != null ? e.bw : 6) : 0) * k, mat = e.mat || "warmMatte", shine = { metal: 0.75, softmetal: 0.6, plastic: 0.55, clear: 0.65, flat: 0, matte: 0.3 }[mat], hi = shine != null ? shine : 0.45;
            if (bw) bs.push("inset " + bw / 2 + "px " + bw / 2 + "px " + bw + "px " + rgba("#FFFFFF", hi), "inset " + -bw / 2 + "px " + -bw / 2 + "px " + bw + "px " + rgba(P.dark || "#FFFFFF", mat === "flat" ? 0 : 0.28));
            var dc = ink(e.dc, P) || P.dark || P.grey, steps = Math.min(16, Math.round((e.dz || 0) * k)), dx = -Math.sin(rx * R), dy = Math.sin(ry * R);
            for (var i = 1; i <= steps && (dx || dy); i++) bs.push(dx * i + "px " + dy * i + "px 0 " + dc);
            var cc = ink(e.cc, P); if (cc && e.cw) { s.outline = e.cw * k + "px solid " + cc; s.outlineOffset = "0"; }
          }
        }
      });
      if (fl.length) s.filter = fl.join(" "); if (bs.length) s.boxShadow = bs.join(",");
      if (tf.length) { s.transform = tf.join(" "); s.transformStyle = "flat"; }
      if (f.op != null && f.op < 100) s.opacity = String(f.op / 100);
      if (f.bl) s.mixBlendMode = f.bl;
    }
    function runOf(r, inked) {                                        // `inked`: how a colour reads where the words stand (a table's cell: against the cell's own ground)
      var live = r.web && !o.mini && !o.editor && (o.play !== false || o.links), sp = el(live ? "a" : "span"); sp.textContent = r.t; var s = sp.style;      // `web`: the address its words open, in a tab of its own (step OP1); while the slide is made its words are only words
      if (r.web) { sp.classList.add("cv-web"); sp.title = String(r.web).replace(/^(mailto|tel):/i, ""); } if (live) { sp.href = r.web; sp.target = "_blank"; sp.rel = "noopener noreferrer"; s.pointerEvents = "auto"; s.position = "relative"; }      // (`relative`: over the layer of a thing that leads somewhere itself, `cv-weba`: the words' own address goes first)
      if (r.w || r.b != null) s.fontWeight = r.w ? String(r.w) : r.b ? "700" : "400"; if (r.i) s.fontStyle = "italic"; if (r.cs) s.textTransform = { upper: "uppercase", title: "capitalize" }[r.cs] || "none"; if (r.ls != null) s.letterSpacing = pt(r.ls);
      var deco = [r.u ? "underline" : "", r.s ? "line-through" : ""].filter(Boolean).join(" "); if (deco) s.textDecoration = deco;
      if (r.sup || r.sub) { s.verticalAlign = r.sup ? "super" : "sub"; s.fontSize = ".7em"; }
      if (r.c) s.color = inked ? inked(r.c) : colourOf(r.c); var h = ink(r.hl, P); if (h) { s.background = h; s.boxDecorationBreak = "clone"; s.setProperty("--wr", "1"); }      // `--wr`: a highlight of the words' own, for a page's presentation file (deckfile.js `rpr`)
      if (r.f) s.fontFamily = ownFace(r.f, HF.reading); if (r.sz) s.fontSize = pt(r.sz * (r.sup || r.sub ? 0.7 : 1));
      return sp;
    }
    // a paragraph's own place and mark (step OP1): its indent and hanging first line, its room, its line height and side; its mark (`marksOf`) is the
    // stylesheet's to write (`data-mk`), so the words typed never hold it. A mark beside words in the middle or at the right stands in their line
    function paraOwn(e, p, al, mark) {
      var a = p.pf || {}, m = p.mk || {}, s = e.style; if (!p.pf && !mark) return;
      if (a.al) s.textAlign = a.al; if (a.lh != null) s.lineHeight = String(a.lh); if (a.sb != null) s.paddingTop = pt(a.sb); if (a.sa != null) s.paddingBottom = pt(a.sa);
      if (a.l != null || a.i != null) { s.margin = "0"; s.paddingLeft = (a.l || 0) * px + "px"; if (!mark) s.textIndent = (a.i || 0) * px + "px"; }
      if (!mark) return;
      e.setAttribute("data-mk", mark); s.setProperty("--mk-x", ((a.l || 0) + (a.i || 0)) * px + "px"); s.setProperty("--mk-w", Math.max(0, -(a.i || 0)) * px + "px");
      s.setProperty("--mk-c", m.c ? colourOf(m.c) : p.mk ? "currentColor" : "var(--cv-acc)"); if (m.z) s.setProperty("--mk-z", String(m.z / 100));
      var side = a.al || al; if (side === "center" || side === "right") e.setAttribute("data-mkin", "");
    }
    // words: one paragraph per line of the object's own paragraphs, each with its role's size and look; `f.pt` sets the object's
    // body size and its roles keep their proportions to it
    function text(n, q, ps, dflt) {
      // on a dashboard's tile (`o.tile`) the tile itself wears the box (`o.box`, the tile handed in) and holds the words in its own
      // padding: the box is drawn there by this same rule (`boxLook`: every fill, gradient stops, border, corner, padding, effects), the
      // words' own element none (step AF-D, audit finding F9; the list of values taken off a tile's box, TILE_BOX, is deleted)
      if (dark && q.f && q.f.ck) { var dk0 = dark; dark = null; try { return text(n, q, ps, dflt); } finally { dark = dk0; } }      // its words keep their own colours on a dark ground too (`ck`, step OP1): a file's words may stand on a light shape or picture there
      var f = q.f || {}, bx = o.tile && o.box && o.box.style ? o.box : null; if (o.tile) { f = copy(f); f.pad = 0; }
      var body = f.pt || dflt.pt || L.sizes.body, kk = body / (dflt.pt || L.sizes.body), fam = dflt.face || FB, s = n.style;
      n.classList.add("pz-tx", "cv-t");
      s.display = "flex"; s.flexDirection = "column"; s.boxSizing = "border-box"; s.overflow = "hidden";
      s.justifyContent = { t: "flex-start", m: "center", b: "flex-end" }[f.an || dflt.an || "t"];
      s.padding = f.pad != null ? f.pad * px + "px" : Array.isArray(f.ins) ? [f.ins[1], f.ins[2], f.ins[3], f.ins[0]].map(function (v) { return v * px + "px"; }).join(" ") : dflt.pad != null ? dflt.pad : 0.05 * px + "px " + 0.1 * px + "px";      // its own insets (round step R6c) where no padding is set
      if (f.wrap === "none") { s.whiteSpace = "nowrap"; if (f.fit !== "shrink") s.overflow = "visible"; }
      s.fontFamily = f.font ? ownFace(f.font, dflt.face === FH ? HF.title : HF.reading) : fam; s.fontSize = pt(body); s.lineHeight = String(f.lh || dflt.lh || 1.2);
      s.color = colourOf(f.c, dflt.c); s.textAlign = f.al || "left";
      if (f.fw || f.b != null) s.fontWeight = String(f.fw || (f.b ? 700 : 400)); else if (dflt.fw) s.fontWeight = String(dflt.fw);
      if (f.i) s.fontStyle = "italic"; var deco = [f.u ? "underline" : "", f.s ? "line-through" : ""].filter(Boolean).join(" "); if (deco) s.textDecoration = deco;
      if (f.ls != null) s.letterSpacing = pt(f.ls); if (f["case"]) s.textTransform = f["case"] === "upper" ? "uppercase" : "capitalize";
      if (f.dir === "v90" || f.dir === "v270") { s.writingMode = "vertical-rl"; if (f.dir === "v270") s.rotate = "180deg"; }
      var WC = wordCss(f, function (c) { return ink(c, P); }, k); cssOn(n, WC.box);      // the letters' own fill, outline and effects, columns, stacked (round step R13)
      var cw = WARPS.indexOf(f.warp) >= 0 && !(typeof o.straight === "function" && o.straight(q)) ? curveSvg(D, f.warp, ps.map(function (p) { return p.runs ? p.runs.map(function (x) { return x.t; }).join("") : p.t || ""; }).join(" "), q.w * px, q.h * px, body * k) : null;
      if (cw) { if (!n.style.position) n.style.position = "relative"; n.appendChild(cw); boxOn(n, q, bx); return; }      // words on a curve (round step R6d)
      var at = 0, MK = marksOf(ps, f.list), PG = q.pts && q.shows ? appears.groups(ps) : null;
      ps.forEach(function (p, pi) {
        var e = el("p"), r = p.r || (f.list === "bullet" ? "b" : f.list === "number" ? "n" : ""), es = e.style; if (r) e.setAttribute("data-r", r);
        if (ROLE_SIZE[r]) { es.fontSize = pt(L.sizes[ROLE_SIZE[r]] * (ROLE_K[r] || 1) * kk); }
        if ((r === "h" || r === "v" || r === "q") && !f.font) es.fontFamily = FH;
        if (r === "v") es.color = colourOf(f.c, "strong"); if (r === "by") es.color = colourOf("grey");
        if (r === "b" && p.lv) es.marginLeft = p.lv * 0.25 * px + "px";
        if (f.wrap === "none") es.whiteSpace = "pre";                    // words on one line: a paragraph's own rule would wrap them (a line break typed is kept)
        if (f.sb != null) es.paddingTop = pt(f.sb); if (f.sa != null) es.paddingBottom = pt(f.sa);
        if (f.ind) es.paddingLeft = f.ind * 0.25 * px + "px";
        paraOwn(e, p, f.al, MK[pi]);
        if (r === "n" && !MK[pi]) { var c = el("span", "cv-n"); c.textContent = String(++at); e.appendChild(c); } else at = 0;
        // a paragraph whose place is its own has lines as high as its own words (step OP1), the words that say no size at the text's
        var own = p.pf && p.pf.l != null, big = own ? (p.runs ? p.runs.reduce(function (a, x) { return Math.max(a, x.sz || (x.t ? body : 0)); }, 0) : p.t ? body : p.pf.pt || body) : 0; if (own && big !== body && !ROLE_SIZE[r]) es.fontSize = pt(big); else big = 0;
        var holder = e; if (r === "go") { holder = el("span", "cv-go"); e.appendChild(holder); }
        if (p.runs) figLive([p])[0].runs.forEach(function (x) { var sp9 = runOf(x); if (big && !x.sz) sp9.style.fontSize = pt(body * (x.sup || x.sub ? 0.7 : 1)); if (x.fg) { if (G.PORTAL.figs) G.PORTAL.figs.mark(sp9, x.fg); sp9.classList.add("cv-fg"); sp9.setAttribute("data-fg", x.fg.from || "clock"); sp9.setAttribute("translate", "no"); } holder.appendChild(sp9); });      // a live figure (plan step Y1) as its page writes it now
        else if (p.t) { var sp = el("span"); sp.textContent = p.t; holder.appendChild(sp); }
        else e.appendChild(D.createTextNode("\u200b"));
        var hl = ink(f.hl, P); if (hl) Array.prototype.forEach.call(holder.children, function (x) { if (!x.style.background) { x.style.background = hl; x.style.boxDecorationBreak = "clone"; x.style.setProperty("--wr", "1"); } });
        if (f.va) Array.prototype.forEach.call(holder.children, function (x) { x.style.verticalAlign = f.va === "sup" ? "super" : "sub"; x.style.fontSize = ".7em"; });
        cssOn(e, WC.para);
        if (PG) PG.forEach(function (g, gi) { if (g.indexOf(pi) >= 0) e.setAttribute("data-pt-of", q.shows[Math.min(gi, q.shows.length - 1)]); });      // the step its point comes on (step PS1)
        n.appendChild(e);
      });
      var LV = G.PORTAL.living; if (q.lv && LV && !o.editor && !o.mini) LV.wire(n, q.lv, { still: !!o.still || o.play === false });      // a living sentence (plan step TD1): its figures moved, its words pressed, the rest worked out
      boxOn(n, q, bx);
    }
    // a text's box: on the words' own element, or on the tile that holds them (`bx`: there with its padding, the words' element bare)
    // the live figures of words (plan step Y1): each as its page writes it now (PORTAL.figs.now), else as it was last written
    function figLive(ps) { var FG = G.PORTAL.figs; return FG && FG.live ? FG.live(ps, typeof o.figNow === "function" ? o.figNow : FG.now) : ps; }
    function boxOn(n, q, bx) { var f0 = q.f || {}; if (bx) boxLook(bx, f0); else boxLook(n, Object.assign({}, f0, { pad: undefined })); }
    // (`o.count`: `page` and `pages` are the numbers themselves, as the presentation counts its slides: PORTAL.shell.decks.count; 0 none)
    function numText(q) {
      if (o.count) return !o.page ? "" : q.reads === "nof" ? o.page + " of " + o.pages : q.reads === "page" ? "Page " + o.page : String(o.page);
      var p = (o.page || 1) + (q.start ? q.start - 1 : 0), all = (o.pages || p) + (q.start ? q.start - 1 : 0);
      return q.reads === "nof" ? p + " of " + all : q.reads === "page" ? "Page " + p : String(p);
    }
    function pic(n, src, q) {
      var im = el("img"), s = im.style, f = q.f || {}; im.src = src; im.alt = q.alt || ""; im.draggable = false;
      n.style.overflow = "hidden"; if (f.r != null) n.style.borderRadius = f.r * px / 96 + "px";
      if (q.fit === "crop" && q.crop) {
        var c = q.crop, W = 1 - c[0] - c[2], H = 1 - c[1] - c[3];
        s.cssText = "position:absolute;max-width:none;width:" + 100 / W + "%;height:" + 100 / H + "%;left:" + -c[0] / W * 100 + "%;top:" + -c[1] / H * 100 + "%";
        s.transformOrigin = (c[0] + W / 2) * 100 + "% " + (c[1] + H / 2) * 100 + "%";      // a flip turns it over about the middle of what shows, not of the whole picture
      } else s.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:" + (q.fit === "fit" || q.k === "logo" ? "contain" : "cover");      // a logo always fits its box
      if (q.fh || q.fv) s.scale = (q.fh ? -1 : 1) + " " + (q.fv ? -1 : 1);
      n.appendChild(im);
    }
    // an icon of the one picker (templates/icons.js, step S11c): its shapes by the package's rule at its weight and colour, animated where
    // it was chosen so (a presentation, a downloaded file) and standing still in the editing screen, a small drawing and a file written
    function icon(n, q) {
      var NS = "http://www.w3.org/2000/svg", f = q.f || {}, I = G.PORTAL.icons, c = colourOf(f.c || f.fill, "dark"), s;
      var set = { name: q.ic, motion: q.motion, play: q.play, weight: q.iw != null ? q.iw : I ? I.W0 : 1.5, color: /^#[0-9A-Fa-f]{6}$/.test(c) ? c : "" };
      if (I && I.node) { s = I.node(set, { doc: D, still: !!(o.still || o.mini || o.editor) }); if (!set.color) s.style.color = c; }
      else { s = D.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); }
      s.style.position = "absolute"; s.style.inset = "0"; s.style.width = "100%"; s.style.height = "100%"; s.style.overflow = "visible";
      if (q.fh || q.fv) s.style.scale = (q.fh ? -1 : 1) + " " + (q.fv ? -1 : 1);
      n.appendChild(s);
    }
    // a table: its columns at their widths (shares of the table's own, so a border or a padding of its box never pushes it out), a row
    // at its height where it has one, a merged cell over the cells it covers; each cell says where it stands (`data-rc`: its row and
    // column), which the editing screen reads. Its look is the one rule's (`tlook`, step S13b): each cell its fill, its words' colour
    // and weight and what was set on it by hand (its words' look, its alignment), each line once: a cell draws the line over it and
    // the line before it, and the table's foot and right side where it reaches them. The table whole may round its outer corners
    // (its corner cells are rounded) and cast a shadow. Since step S13c a cell shows what the one rule says it says (`tsay`: a figure
    // as its cell says it is written, a total worked out in the total row), a data bar where its column has one (`tlook`), its words
    // turned where it says so (`dir`) and its lines as a list (`list`); a table that shrinks its words to fit (`fit`) is fitted once
    // it is laid out (`fitCells`). The cell that is being typed (`o.typed(q, row, column)`: the editing screen's) shows its words as
    // they are kept, never a figure written by its format or a total
    // Since step N15a it shows the rows its filters show (`tview`: the one rule's, bands and totals following them), each row
    // left out standing in its place as a hidden row (so a row is still found by its place); where the table has its filter row, each
    // heading carries its filter button, filled where a filter is on: read or presented a button that opens the filter menu
    // (`tfMenu`), filtering for the moment (`o.tf`: the drawing's holder keeps it for the visit, by the table's id; let go when the
    // slide is left), drawn too on the editing screen (whose own layer takes the press), never in a small drawing or a file
    function tableOf(n, q) {
      var qa = q, before = n.childNodes.length, q0 = q, live = !o.mini && !o.editor && o.play !== false, LF = live && TF[q0.id] !== undefined ? TF[q0.id] : undefined, OF, SH, OC, SUB;
      // a table linked to a data set (step N15d) shows what the data set holds now wherever it is read, presented or drawn small; the
      // editing screen brings the table itself up to date, as one step of Undo
      if (q0.ln && !o.editor) { var LK = G.PORTAL && G.PORTAL.shell && G.PORTAL.shell.pages, LC = null; try { LC = LK && typeof LK.linked === "function" ? LK.linked(q0.ln.s, o.mini ? false : undefined) : null; } catch (x) { LC = null; } if (LC && thash(LC) !== q0.ln.h) q0 = q = tlink(q0, LC); }
      if (!o.editor) q0 = q = troom(q0);      // an answer that grew has the rows it needs (step FN2)
      var GS = live && Array.isArray(TF[q0.id + "~g"]) ? TF[q0.id + "~g"] : undefined;      // the groups shut for the moment (step N15d), by the table's id
      q = tview(q0, LF, { shut: GS }); if (!o.editor) tspilt(q); OF = q.of; SH = q.shown; OC = q.oc; SUB = q.sub;
      var frz = live && (q0.fzr || q0.fzc), fground = gr || "#FFFFFF";
      var fbtn = q0.fr && q0.head && !o.mini && o.play !== false, FL = LF !== undefined ? LF : q0.fl || [];
      var f = q.f || {}, t = el("table", "cv-tbl"), cg = el("colgroup"), cols = q.rows[0] ? q.rows[0].length : 1, nr = q.rows.length, cp = q.cpad || TPAD, W = tcols(q), cov = tcover(q), TL = tlook(q, P, gr), SAY = tsay(q), BB = tbody(q);
      for (var i = 0; i < cols; i++) { var c = el("col"); c.style.width = W[i] / q.w * 100 + "%"; cg.appendChild(c); }
      t.appendChild(cg); t.style.fontFamily = f.font ? ownFace(f.font, HF.reading) : FB; t.style.fontSize = pt(f.pt || L.sizes.body);
      t.style.color = colourOf(f.c, "dark");                            // the table says its own words' colour, as every thing of a canvas does: the app's face never reaches it (each cell then says its own, by the look)
      var figs = (q.rows[0] || []).map(function (c0, ci) { var body = q.rows.slice(q.head ? 1 : 0); return body.length > 0 && body.every(function (r) { return r[ci].r === "v" || !r[ci].t; }) && body.some(function (r) { return r[ci].r === "v"; }); });
      var rad = f.r > 0 ? f.r * px / 96 + "px" : "";
      function edge(s, side, ln) { if (ln) s["border" + side] = Math.max(1, ln.w * k) + "px " + (ln.d === "dash" ? "dashed" : ln.d === "dot" ? "dotted" : "solid") + " " + rgba(ln.c, ln.a); }
      function solid(K2) { return K2 && K2.fill && !K2.fill2 && K2.fill.a >= 0.999 ? K2.fill.c : ""; }      // a cell's fill where it is one colour at its full strength
      var at0 = 0, gap = function (to) { while (at0 < to) { var hr = el("tr"); hr.hidden = true; hr.setAttribute("data-hid", String(at0)); t.appendChild(hr); at0++; } };
      if (SH.on) t.setAttribute("data-shown", SH.n + "/" + SH.of);
      if (q0.fzr) t.setAttribute("data-fzr", ""); if (q0.fzc) t.setAttribute("data-fzc", "");
      q.rows.forEach(function (r, ri) {
        var tr = el("tr"), G1 = SUB[ri]; if (q.rh && q.rh[ri] > 0) tr.style.height = q.rh[ri] * px + "px";
        if (G1) { tr.setAttribute("data-sub", G1.key); tr.className = "cv-sub"; if (G1.shut) tr.setAttribute("data-shut", ""); }
        // a row of the body says its part by the words of its first cell (plan step ST2: a step points at a row by its name, so it follows the
        // row when rows are added, sorted or filtered), and its first figure (Point at the largest)
        if (!G1 && ri >= BB[0] && ri < BB[1] && SAY[ri] && SAY[ri][0]) { var rmb = partName(SAY[ri][0].t); if (rmb) { tr.setAttribute("data-mb", rmb); var rf = SAY[ri].filter(function (x) { return x && typeof x.fig === "number"; })[0]; if (rf) tr.setAttribute("data-v", String(rf.fig)); } }
        r.forEach(function (cell, ci) {
          if (cov[ri][ci][0] !== ri || cov[ri][ci][1] !== ci) return;      // under a merged cell
          var K = TL.cell[ri][ci], cf = cell.f || {}, head = K.part === "head", td = el(head ? "th" : "td"), s = td.style, cs = cell.cs || 1, rs = cell.rs || 1, last = ci + cs >= cols, foot = ri + rs >= nr;
          s.padding = cp.map(function (v) { return v * px + "px"; }).join(" ");
          if (cs > 1) td.colSpan = cs; if (rs > 1) td.rowSpan = rs;
          if (!G1) td.setAttribute("data-rc", OF[ri] + "," + OC[ci]);
          var typed = !G1 && typeof o.typed === "function" && !!o.typed(q0, OF[ri], OC[ci]), says = typed ? null : SAY[ri][ci];
          if (typed) { td.setAttribute("data-raw", ""); cell = (q0.rows[OF[ri]] || [])[OC[ci]] || cell; }      // the cell that is typed shows its words as kept (a formula's letters, never its result)
          if (says && says.fm) td.setAttribute("data-fm", ""); if (says && says.err) td.setAttribute("data-err", says.err); var why = says && says.why && PORTAL.formula.whyAway ? PORTAL.formula.whyAway(says.why) : "", lg = PORTAL.shell && PORTAL.shell.lang; if (why) td.title = lg && lg.t ? lg.t(why) : why;      // step N15c: a formula's result, what went wrong, a result a file saved
          if (says && says.ff) td.setAttribute("data-ff", "");
          if (cell.r === "v" || (head && figs[ci]) || (says && says.total)) td.className = "cv-v";          // a column of figures stands right, its heading with it, and a total worked out
          if (says && says.total) td.setAttribute("data-sum", "");
          if (cf.ind) { var sd = cf.al === "right" || (!cf.al && td.className === "cv-v") ? "Right" : "Left"; s["padding" + sd] = "calc(" + s["padding" + sd] + " + " + cf.ind * 0.9 + "em)"; }      // its words stand in (step TE3b), from the side they begin at
          if (K.bold && !head) td.classList.add("cv-b");                          // a total row, a first or a last column: in the stronger weight, as a heading cell is
          if (cf.al) s.textAlign = cf.al; if (cf.an) s.verticalAlign = { t: "top", m: "middle", b: "bottom" }[cf.an];
          if (K.fill) s.background = K.fill2 ? "linear-gradient(180deg," + rgba(K.fill.c, K.fill.a) + "," + rgba(K.fill2.c, K.fill2.a) + ")" : rgba(K.fill.c, K.fill.a);
          // a data bar (colour by value): a band in the cell from its left, as long as its figure is large, over the cell's own ground
          valueBar(td, K);
          // two cells side by side, or one over the other, that share one plain fill with no line between them: the first laps a pixel
          // over the next, so no hairline of the ground shows between them where the slide is drawn smaller or larger than it is. The
          // lap is drawn a pixel short of the cell's other edges (a shadow drawn smaller by one and moved by two), so the row's top and
          // foot stay as sharp as those of the cells beside it: a shadow as large as the cell leaves a faint line along them
          var plain = solid(K), lap = [];
          if (plain && !last && !TL.v[ri][ci + cs] && solid(TL.cell[ri][ci + cs]) === plain) lap.push("2px 0 0 -1px " + plain);
          if (plain && !foot && !TL.h[ri + rs][ci] && solid(TL.cell[ri + rs][ci]) === plain) lap.push("0 2px 0 -1px " + plain);
          if (lap.length) s.boxShadow = lap.join(",");
          if (K.ink) s.color = K.ink;
          if (cf.fw || cf.b != null) s.fontWeight = String(cf.fw || (cf.b ? 700 : 400));
          if (cf.i) s.fontStyle = "italic"; var deco = [cf.u ? "underline" : "", cf.s ? "line-through" : ""].filter(Boolean).join(" "); if (deco) s.textDecoration = deco;
          if (cf.font) s.fontFamily = ownFace(cf.font, HF.reading); if (cf.pt) s.fontSize = pt(cf.pt); if (cf.lh) s.lineHeight = String(cf.lh);
          if (cf["case"]) s.textTransform = cf["case"] === "upper" ? "uppercase" : "capitalize";
          edge(s, "Top", TL.h[ri][ci]); edge(s, "Left", TL.v[ri][ci]); if (last) edge(s, "Right", TL.v[ri][cols]); if (foot) edge(s, "Bottom", TL.h[nr][ci]);
          // a table with rounded corners: every cell is drawn as its corner cells are (each with a corner too small to see), so a line
          // keeps one weight along its whole length; a browser draws the lines of a cell with a rounded corner softer than a plain one's
          if (rad) s.borderRadius = "0.01px";
          if (rad) { if (!ri && !ci) s.borderTopLeftRadius = rad; if (!ri && last) s.borderTopRightRadius = rad; if (foot && !ci) s.borderBottomLeftRadius = rad; if (foot && last) s.borderBottomRightRadius = rad; }
          // its words run down the cell or up it where it says so (as a presentation program's rotated text: 90 and 270 degrees)
          if (cf.dir === "v90") s.writingMode = "vertical-rl";
          else if (cf.dir === "v270") { s.writingMode = "sideways-lr"; if (s.writingMode !== "sideways-lr") s.writingMode = "vertical-rl"; }
          var hl = ink(cf.hl, P), inked = function (col) { return TL.ink(ri, ci, col); };
          // what it says: its words as kept (its runs), or what the one rule says it shows (a figure written by its format, a total),
          // in the look of its first words. A list (`list`) is its lines, each with its mark (a line break ends a line)
          var bits = says && says.t !== (cell.t || "") ? [[says.t, cell.runs && cell.runs[0] ? cell.runs[0] : null]] : cell.runs ? cell.runs.map(function (x) { return [x.t, x]; }) : [[cell.t || "", null]];
          if (!typed && cell.aw === "rules" && !(says ? says.t : cell.t)) bits = [["\u2026", null]];      // just typed, its function still being read (step FN3): shown so, never kept
          if (says && says.web) bits = [[says.t, Object.assign({ u: 1 }, cell.runs && cell.runs[0], { web: says.web })]];      // HYPERLINK's words open their address, as any words that lead to one (step FN3)
          var piece = function (tx, run, bare) { if (run) return runOf(Object.assign({}, run, { t: tx }), inked); if (bare) return D.createTextNode(tx); var sp = el("span"); sp.textContent = tx; return sp; };
          var lst = cf.list === "bullet" || cf.list === "number" ? cf.list : "", any = bits.some(function (b) { return b[0] !== ""; });
          if (lst && (any || typed)) {
            var li = el("span", "cv-li" + (lst === "number" ? " n" : "")), lines = [li];
            bits.forEach(function (b) { b[0].split("\n").forEach(function (tx, k2) { if (k2) { li = el("span", "cv-li" + (lst === "number" ? " n" : "")); lines.push(li); } if (tx) li.appendChild(piece(tx, b[1], false)); }); });
            lines.forEach(function (ln, k2) { if (!ln.firstChild) ln.appendChild(D.createTextNode("\u200b")); if (k2 < lines.length - 1) ln.appendChild(D.createTextNode("\n")); td.appendChild(ln); });
          }
          else if (says && says.lr) laid(td, says.lr, "", !!K.icon);
          else if (bits.length === 1 && !bits[0][1] && !(hl && bits[0][0])) td.textContent = bits[0][0];
          else bits.forEach(function (b) { if (b[0] !== "" || b[1]) td.appendChild(piece(b[0], b[1], false)); });
          if (hl) Array.prototype.forEach.call(td.querySelectorAll("span:not(.cv-li)"), function (x) { if (!x.style.background) { x.style.background = hl; x.style.boxDecorationBreak = "clone"; x.style.setProperty("--wr", "1"); } });
          // step N15b: a figure below zero in red (the theme's colour for what is bad, read against the cell); an arrow or a dot by value
          // before the words; a small line or bars of the row's figures across the cell
          if (says && says.red) { s.color = TL.ink(ri, ci, P.bad ? "bad" : "strong"); td.setAttribute("data-neg", ""); }
          if (says && says.date != null) td.setAttribute("data-date", String(says.date));
          var SV = "http://www.w3.org/2000/svg", svgOf = function (vb, cls) { var g0 = D.createElementNS(SV, "svg"); g0.setAttribute("viewBox", vb); g0.setAttribute("aria-hidden", "true"); g0.setAttribute("class", cls); return g0; };
          valueMarks(td, K);
          if (/45$/.test(cf.dir) && !typed && td.firstChild) laid(td, null, cf.dir);
          if (fbtn && ri === 0) {                                          // the heading's filter button (step N15a), filled where a filter is on
            var oc0 = OC[ci], fon = SH.cols[oc0] !== undefined || FL.some(function (x) { return x && x.c === oc0; }), fb = el(live ? "button" : "span", "cv-tfb" + (fon ? " on" : ""));
            td.classList.add("cv-tfh"); if (fon) td.setAttribute("data-tf", SH.cols[oc0] || "v");
            s.paddingRight = "calc(" + cp[1] * px + "px + 1.3em)";
            fb.setAttribute("data-c", String(oc0)); fb.setAttribute("aria-hidden", live ? "false" : "true");
            var fw = (cell.t || "").trim(), fl0 = fon ? "Filter on: " : "Filter: ";
            if (live) { fb.type = "button"; fb.title = fon ? "A filter is on: change or clear it" : "Filter this column"; fb.setAttribute("aria-label", fl0 + (fw || "Column")); fb.setAttribute("aria-haspopup", "dialog"); fb.setAttribute("aria-expanded", "false"); }
            var fs = D.createElementNS("http://www.w3.org/2000/svg", "svg"), fp = D.createElementNS("http://www.w3.org/2000/svg", "path");
            fs.setAttribute("viewBox", "0 0 24 24"); fs.setAttribute("aria-hidden", "true"); fp.setAttribute("d", fon ? "M4 5h16l-6.2 7.2V18l-3.6 2v-7.8z" : "M7 10l5 5 5-5"); fs.appendChild(fp); fb.appendChild(fs);
            td.appendChild(fb);
          }
          // step N15d: a tick in a cell, drawn as a box (ticked: filled with the slide's accent); a group's row of subtotals, its words
          // after a button that opens or shuts it; the heading row and the first column frozen while the table scrolls in its frame
          if (says && says.tick != null) {
            td.textContent = ""; td.setAttribute("data-tick", String(says.tick));
            var tk = svgOf("0 0 16 16", "cv-tick"), tb0 = D.createElementNS(SV, "rect"), acc = ink("brand", P) || P.strong || "currentColor";
            tb0.setAttribute("x", "1.5"); tb0.setAttribute("y", "1.5"); tb0.setAttribute("width", "13"); tb0.setAttribute("height", "13"); tb0.setAttribute("rx", "3");
            tb0.setAttribute("fill", says.tick ? acc : "none"); tb0.setAttribute("stroke", says.tick ? acc : TL.ink(ri, ci, "grey") || "currentColor"); tb0.setAttribute("stroke-width", "1.4"); tk.appendChild(tb0);
            if (says.tick) { var tm = D.createElementNS(SV, "path"); tm.setAttribute("d", "M4.4 8.3l2.4 2.4 4.8-5.2"); tm.setAttribute("fill", "none"); tm.setAttribute("stroke", "#FFFFFF"); tm.setAttribute("stroke-width", "1.9"); tm.setAttribute("stroke-linecap", "round"); tm.setAttribute("stroke-linejoin", "round"); tk.appendChild(tm); }
            tk.style.width = tk.style.height = "1em"; tk.style.verticalAlign = "-0.14em"; tk.style.display = "inline-block"; td.appendChild(tk);
            if (!cf.al) s.textAlign = "center";
          }
          if (G1 && says && says.sub === "key") {
            var gb1 = el(live ? "button" : "span", "cv-tgb" + (G1.shut ? " shut" : "")), gs = svgOf("0 0 24 24", "cv-tgi"), gp = D.createElementNS(SV, "path");
            gp.setAttribute("d", G1.shut ? "M9 6l6 6-6 6" : "M6 9l6 6 6-6"); gs.appendChild(gp); gb1.appendChild(gs); gb1.setAttribute("data-g", G1.key);
            if (live) { gb1.type = "button"; gb1.setAttribute("aria-expanded", G1.shut ? "false" : "true"); gb1.setAttribute("aria-label", (G1.shut ? "Open the group: " : "Shut the group: ") + (G1.key || "—")); gb1.title = G1.shut ? "Open the group" : "Shut the group"; } else gb1.setAttribute("aria-hidden", "true");
            td.insertBefore(gb1, td.firstChild); td.setAttribute("data-gn", String(G1.n));
          }
          if (says && says.how && !cf.dir) G.PORTAL.howmade.lay(td, says.how, cf.al || (td.classList.contains("cv-v") ? "" : "left")); else if (says && says.how && !td.title) td.title = G.PORTAL.howmade.words(says.how)[0];      // how the total is made, beside it (step R-Total-2); words that are turned say it on hover
          if (frz && ((q0.fzr && K.part === "head" && ri === 0) || (q0.fzc && ci === 0))) {
            s.position = "sticky"; s.zIndex = ri === 0 && ci === 0 ? "3" : ri === 0 ? "2" : "1"; if (q0.fzr && ri === 0) s.top = "0"; if (q0.fzc && ci === 0) s.left = "0";
            if (!K.fill || K.fill.a < 0.999 || K.fill2) s.backgroundColor = fground;
            td.setAttribute("data-frozen", "");
          }
          tr.appendChild(td);
        });
        if (G1) { gap(G1.a); t.appendChild(tr); }
        else { gap(OF[ri]); t.appendChild(tr); at0 = OF[ri] + 1; }
      });
      gap(q0.rows.length);
      if (frz) { n.setAttribute("data-frz", ""); fitS.push(n); }
      // read or presented, a group's button opens or shuts it for the moment (step N15d); the slide goes back to its own once it is left
      if (live && SUB.some(Boolean)) t.addEventListener("click", function (e) {
        var b = e.target && e.target.closest ? e.target.closest(".cv-tgb") : null; if (!b || !t.contains(b)) return;
        e.preventDefault(); e.stopPropagation();
        var k = b.getAttribute("data-g") || "", now = Array.isArray(TF[q0.id + "~g"]) ? TF[q0.id + "~g"].slice() : (q0.gb && q0.gb.shut || []).slice(), at = now.indexOf(k);
        if (at >= 0) now.splice(at, 1); else now.push(k); TF[q0.id + "~g"] = now;
        var keep = n.querySelector("table.cv-tbl"); if (keep) keep.remove(); tableOf(n, q0); relink(q0.id);
        var nt = n.querySelector("table.cv-tbl"); if (nt && q0.fit === "shrink") fitCells(nt); if (frz) fitScroll(n);
        var nb = n.querySelector('.cv-tgb[data-g="' + k.replace(/["\\]/g, "\\$&") + '"]'); if (nb) try { nb.focus({ preventScroll: true }); } catch (x) {}
      });
      // read or presented, a heading's filter button opens the filter menu; what it sets filters this table for the moment
      if (fbtn && live) t.addEventListener("click", function (e) {
        var b = e.target && e.target.closest ? e.target.closest(".cv-tfb") : null; if (!b || !t.contains(b)) return;
        e.preventDefault(); e.stopPropagation();
        var r = b.getBoundingClientRect(), c0 = +b.getAttribute("data-c");
        if (TF_OPEN && TF_OPEN.el.getAttribute("data-c") === String(c0) && TF_OPEN.of === q0.id) { TF_OPEN.shut(); return; }
        var M = tfMenu({ q: q0, c: c0, fl: FL, from: b, x: r.left, y: r.bottom + 4, doc: D, done: function (fl) {
          TF[q0.id] = fl; var keep = n.querySelector("table.cv-tbl"); if (keep) keep.remove(); tableOf(n, q0); relink(q0.id); if (typeof o.tfDone === "function") o.tfDone(q0.id, fl);
          var nt = n.querySelector("table.cv-tbl"); if (nt && q0.fit === "shrink") fitCells(nt); if (frz) fitScroll(n);
          var nb = n.querySelector('.cv-tfb[data-c="' + c0 + '"]'); if (nb) try { nb.focus({ preventScroll: true }); } catch (x) {}
        } });
        M.of = q0.id;
      });
      if (rad) t.style.borderRadius = rad;
      // its shadow: the table's own box casts it (a kept shadow `sh` reads as one drop shadow, as on every thing)
      var cast = [];
      ((f.sh ? [{ t: "drop", x: 0, y: 2.88, b: 4.32, a: 30 }] : []).concat(f.fx || [])).forEach(function (e) { var c = ink(e.c, P) || P.dark || ""; if (e.t === "drop" && c) cast.push(pt(e.x || 0) + " " + pt(e.y || 0) + " " + pt(e.b || 0) + " " + rgba(c, (e.a != null ? e.a : 35) / 100)); });
      if (cast.length) t.style.boxShadow = cast.join(",");
      if (f.op != null && f.op < 100) n.style.opacity = String(f.op / 100);
      if (q.fit === "shrink") { t.setAttribute("data-fit", "shrink"); fitT.push(t); }
      n.appendChild(t);
      // drawn while a later function's rules were still to come (step FN3): this very table is drawn again as they do, wherever it stands (a small drawing, a copy of the one kept: `mini`)
      if (q.rows.some(function (r) { return r.some(function (c) { return c.aw === "rules"; }); })) { t.setAttribute("data-due", ""); if (!o.mini) G.PORTAL.formula.came(function () { if (!n.isConnected) return; while (n.childNodes.length > before) n.removeChild(n.lastChild); tableOf(n, qa); }); }
    }
    // a live object (step N13): playing in its locked frame where the slide is read, presented or made; its still picture in a small
    // drawing, where it is set to stand still, and until the pointer is over it where it plays on hover
    function htmlOf(n, q) {
      n.style.overflow = "hidden";
      var st = htmlStillEl(q), live = !o.mini && !o.still && q.play !== "still" && !(o.editor && q.play === "hover");
      if (st) n.appendChild(st); else if (!live || q.play === "hover") n.classList.add("cv-page");
      if (!live) return true;
      // while its frame plays, its still picture waits under it out of sight: whatever writes the slide down with no program (the PDF
      // report) takes the frame off and shows the picture
      // on the editing screen the slide is drawn again at every change: its frame starts only once the drawing has stood a moment
      // (its still picture meanwhile), so a drag or a line being typed never starts it over and over
      if (o.editor) { G.setTimeout(function () { if (!n.isConnected) return; if (st) st.style.visibility = "hidden"; n.appendChild(htmlFrame(q, px)); }, 350); return true; }
      if (q.play !== "hover") { if (st) st.style.visibility = "hidden"; n.appendChild(htmlFrame(q, px)); return true; }
      var fr = null;
      n.addEventListener("pointerenter", function () { if (fr) return; fr = htmlFrame(q, px); n.appendChild(fr); if (st) st.style.visibility = "hidden"; });
      n.addEventListener("pointerleave", function () { if (!fr) return; fr.remove(); fr = null; if (st) st.style.visibility = ""; });
      return true;
    }
    // a chart linked to a table on the same slide (step N15e; decisions 1220 to 1223): drawn here from the table's figures as the table
    // shows them now (`tfigs`: its kept filters, or those set for the moment where it is read or presented, its hidden rows and columns,
    // its groups, every formula's result), so a figure typed or a filter set changes it at once; a table that is hidden (`hide`) still
    // gives it its figures; a table that is gone leaves it saying so. Its marks in the chart's colour (`c1`, the theme's brand where it
    // says none), the next series in the theme's deep, grey and lighter shades; drawn as shapes, so a file writes it as the slide's charts
    function linkedOf(n, q) {
      n.classList.add("cv-lchart"); n.setAttribute("data-tb", q.tb); n.textContent = "";
      var t = ALL.filter(function (x) { return isObj(x) && x.k === "table" && x.id === q.tb; })[0], live = !o.mini && !o.editor && o.play !== false;
      var W = q.w * px, H = q.h * px, fs = Math.max(6, L.sizes.small * k), sv = D.createElementNS(LNS, "svg"), ink0 = colourOf("dark") || colourOf("strong"), soft = colourOf("grey") || ink0;
      sv.setAttribute("viewBox", "0 0 " + W + " " + H); sv.setAttribute("width", W); sv.setAttribute("height", H); sv.setAttribute("role", "img"); sv.style.cssText = "position:absolute;inset:0;overflow:visible;font-family:" + FB;
      function mk(tag, a, txt) { var e = D.createElementNS(LNS, tag); Object.keys(a).forEach(function (x) { e.setAttribute(x, a[x]); }); if (txt != null) e.textContent = txt; sv.appendChild(e); return e; }
      function say(t, x, y, a) { var e = mk("text", Object.assign({ x: x, y: y, fill: ink0, "font-size": fs }, a || {}), t); return e; }
      var F = t ? tfigs(t, { fl: live && TF[t.id] !== undefined ? TF[t.id] : undefined, shut: live && Array.isArray(TF[t.id + "~g"]) ? TF[t.id + "~g"] : undefined, cur: typeof G.PORTAL.currency === "function" ? G.PORTAL.currency() : "" }) : null;
      if (!F || !F.series.length) {
        sv.setAttribute("aria-label", t ? "The table holds no figures to draw." : "The table this chart was drawn from was removed.");
        mk("rect", { x: 0.5, y: 0.5, width: Math.max(1, W - 1), height: Math.max(1, H - 1), rx: 6, fill: "none", stroke: soft, "stroke-dasharray": "4 4" });
        say(t ? "The table holds no figures to draw." : "The table this chart was drawn from was removed.", W / 2, H / 2, { "text-anchor": "middle", fill: soft });
        n.appendChild(sv); return;
      }
      sv.setAttribute("translate", "no");                             // the table's own words: the language watcher leaves them
      var form = LFORMS.indexOf(q.lf) > 0 ? q.lf : "columns", c1 = ink(q.c1, P) || ink("brand", P) || ink0;
      var tones = [c1, P.deep || P.dark, P.grey, rgba(c1, 0.55), rgba(P.deep || P.dark || c1, 0.55), rgba(P.grey || c1, 0.5)].map(function (x) { return x || c1; });
      var S = form === "pie" ? F.series.slice(0, 1) : F.series.slice(0, 6), cats = F.cats.slice(0, 40), top = 0, gap = fs * 0.6;
      sv.setAttribute("aria-label", (q.lt ? q.lt + ": " : "") + S.map(function (s) { return s.name; }).join(", ") + " by " + F.first);
      if (q.lt) { say(q.lt, 0, fs * 1.25, { "font-size": fs * 1.2, "font-weight": 600 }); top = fs * 1.9; }
      var keys = form === "pie" ? cats : S.map(function (s) { return s.name; }), leg = keys.length > 1, legH = leg ? fs * 1.8 : 0;
      if (leg) {                                                     // the legend under the chart (the app's rule: a legend stands under its chart)
        var lx = 0, ly = H - fs * 0.5;
        keys.slice(0, 8).forEach(function (nm, i) { var tw = Math.min(W / 3, (String(nm).length + 3) * fs * 0.55); if (lx + tw > W && lx > 0) return; mk("rect", { x: lx, y: ly - fs * 0.75, width: fs * 0.75, height: fs * 0.75, rx: 2, fill: form === "pie" ? tones[i % tones.length] : tones[i] }); say(cut(nm, 22), lx + fs, ly, { fill: soft }); lx += tw + fs; });
      }
      var x0 = 0, y0 = top, w0 = W, h0 = Math.max(10, H - top - legH);
      if (form === "pie") {
        var tot = S[0].v.reduce(function (a, v) { return a + Math.max(0, v); }, 0) || 1, r = Math.max(4, Math.min(w0, h0) / 2 - 2), cx = w0 / 2, cy = y0 + h0 / 2, a0 = -Math.PI / 2;
        S[0].v.forEach(function (v, i) {
          var a1 = a0 + Math.max(0, v) / tot * Math.PI * 2, big = a1 - a0 > Math.PI ? 1 : 0, f = tones[i % tones.length];
          var pm = null; if (a1 - a0 >= Math.PI * 2 - 1e-6) pm = mk("circle", { cx: cx, cy: cy, r: r, fill: f }); else if (a1 > a0) pm = mk("path", { d: "M" + cx + " " + cy + "L" + (cx + r * Math.cos(a0)) + " " + (cy + r * Math.sin(a0)) + "A" + r + " " + r + " 0 " + big + " 1 " + (cx + r * Math.cos(a1)) + " " + (cy + r * Math.sin(a1)) + "Z", fill: f, stroke: "#FFFFFF", "stroke-width": 1 }); if (pm) partMark(pm, cats[i], v);      // a slice says its row (plan step ST2)
          a0 = a1;
        });
        n.appendChild(sv); return;
      }
      var all = []; S.forEach(function (s) { s.v.slice(0, cats.length).forEach(function (v) { all.push(v); }); });
      var lo = Math.min(0, Math.min.apply(null, all)), hi = Math.max(0, Math.max.apply(null, all)); if (hi === lo) hi = lo + 1;
      var step = nice((hi - lo) / 4), lo2 = Math.floor(lo / step) * step, hi2 = Math.ceil(hi / step) * step, ticks = []; for (var tv = lo2; tv <= hi2 + step / 2; tv += step) ticks.push(Math.round(tv * 1e9) / 1e9);
      var flat = form === "bars", lw = flat ? Math.min(w0 * 0.3, Math.max.apply(null, cats.map(function (c) { return String(c).length; })) * fs * 0.55 + gap) : Math.max.apply(null, ticks.map(function (v) { return short(v).length; })) * fs * 0.6 + gap;
      var bh = flat ? fs * 1.6 : fs * 1.8, px0 = x0 + lw, pw = Math.max(10, w0 - lw), py0 = y0 + fs * 0.4, ph = Math.max(10, h0 - (flat ? bh : bh) - fs * 0.4);
      var val = function (v) { return flat ? px0 + (v - lo2) / (hi2 - lo2) * pw : py0 + ph - (v - lo2) / (hi2 - lo2) * ph; };
      ticks.forEach(function (v) {                                    // the value lines, light, with their figures
        var p = val(v);
        if (flat) { mk("line", { x1: p, y1: py0, x2: p, y2: py0 + ph, stroke: rgba(soft, 0.25), "stroke-width": 1 }); say(short(v), p, py0 + ph + fs * 1.2, { "text-anchor": "middle", fill: soft }); }
        else { mk("line", { x1: px0, y1: p, x2: px0 + pw, y2: p, stroke: rgba(soft, 0.25), "stroke-width": 1 }); say(short(v), px0 - gap / 2, p + fs * 0.35, { "text-anchor": "end", fill: soft }); }
      });
      var nC = cats.length, band = (flat ? ph : pw) / Math.max(1, nC), z = val(0);
      cats.forEach(function (c, i) {                                  // each row's name under (or beside) its marks
        var m = (flat ? py0 : px0) + band * (i + 0.5);
        if (flat) say(cut(c, 24), px0 - gap / 2, m + fs * 0.35, { "text-anchor": "end" });
        else if (nC <= Math.max(2, pw / (fs * 2.2)) || i % Math.ceil(nC / Math.max(1, pw / (fs * 4))) === 0) say(cut(c, Math.max(4, Math.floor(band / (fs * 0.55)))), m, py0 + ph + fs * 1.3, { "text-anchor": "middle" });
      });
      if (form === "line" || form === "area") S.forEach(function (s, si) {
        var pts = s.v.slice(0, nC).map(function (v, i) { return [px0 + band * (i + 0.5), val(v)]; }), d = pts.map(function (p, i) { return (i ? "L" : "M") + p[0] + " " + p[1]; }).join("");
        if (form === "area" && pts.length) mk("path", { d: d + "L" + pts[pts.length - 1][0] + " " + z + "L" + pts[0][0] + " " + z + "Z", fill: rgba(tones[si].charAt(0) === "#" ? tones[si] : c1, 0.22), stroke: "none" });
        mk("path", { d: d, fill: "none", stroke: tones[si], "stroke-width": Math.max(1.5, fs * 0.18), "stroke-linejoin": "round", "stroke-linecap": "round" });
        pts.forEach(function (p, i) { partMark(mk("circle", { cx: p[0], cy: p[1], r: Math.max(2, fs * 0.22), fill: tones[si] }), cats[i], s.v[i]); });      // a point says its row (plan step ST2)
      });
      else S.forEach(function (s, si) {                               // columns (or bars) side by side within each row's band
        var inner = band * 0.72, each = inner / S.length;
        s.v.slice(0, nC).forEach(function (v, i) {
          var a = (flat ? py0 : px0) + band * i + (band - inner) / 2 + each * si, b = val(v), lo3 = Math.min(b, z), len = Math.max(Math.abs(b - z), 0.5);
          partMark(flat ? mk("rect", { x: lo3, y: a, width: len, height: Math.max(1, each - 1), rx: Math.min(3, each / 4), fill: tones[si] })
            : mk("rect", { x: a, y: lo3, width: Math.max(1, each - 1), height: len, rx: Math.min(3, each / 4), fill: tones[si] }), cats[i], v);      // a column says its row (plan step ST2)
        });
      });
      mk("line", flat ? { x1: z, y1: py0, x2: z, y2: py0 + ph, stroke: soft, "stroke-width": 1 } : { x1: px0, y1: z, x2: px0 + pw, y2: z, stroke: soft, "stroke-width": 1 });
      n.appendChild(sv);
      function nice(v) { var e = Math.pow(10, Math.floor(Math.log(v) / Math.LN10)), f = v / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * e; }
      function short(v) { var a = Math.abs(v), s = v < 0 ? "-" : ""; return a >= 1e9 ? s + +(a / 1e9).toFixed(1) + "bn" : a >= 1e6 ? s + +(a / 1e6).toFixed(1) + "M" : a >= 1e3 ? s + +(a / 1e3).toFixed(1) + "K" : s + PORTAL.exact.plain(a); }
      function cut(t, m) { t = String(t); return t.length > m ? t.slice(0, Math.max(1, m - 1)) + "…" : t; }
      function partMark(e, c, v) { var nm = partName(c); if (e && nm) { e.setAttribute("data-mb", nm); if (typeof v === "number" && isFinite(v)) e.setAttribute("data-v", String(v)); } return e; }
    }
    // a chart's and a living block's own box and words (plan step OL1; the owner's observation 244: Typography, Fill, Border and
    // Effects on a chart of a slide as on a tile of a dashboard): since plan step OL2 the one rule `boxStyle` (model.js), the same a
    // dashboard's tile is dressed by; its words' family and colour are inherited by what the page's engine draws in it, its title
    // (where it shows one) takes its size, style, highlight and alignment. Nothing set: nothing changes
    function tileLook(n, f) {
      if (!f) return;
      var st = boxStyle(f, { paint: function (c, a) { var h = ink(c, P); return h ? (a >= 1 ? h : rgba(h, a)) : ""; }, pt: function (v, least) { return Math.max(least || 0, v * k) + "px"; }, inch: function (v) { return v * px + "px"; },
        rad: function (r) { return r * px / 96 + "px"; }, size: function (v) { return v * k + "px"; }, fam: function (x) { return ownFace(x, HF.reading); }, shadow: pt(0) + " " + pt(2.88) + " " + pt(4.32) + " " + (P.dark ? rgba(P.dark, 0.3) : "currentColor"), bold: "700", plain: "400", span: Math.min(parseFloat(n.style.width) || 0, parseFloat(n.style.height) || 0) });
      st.box.forEach(function (d) { n.style.setProperty(d[0], d[1]); });
      if (st.box.some(function (d) { return d[0] === "padding" || d[0] === "border"; })) n.style.boxSizing = "border-box";
      var t = n.querySelector(".panel-head h3, .panel-head h4"); if (t) st.title.forEach(function (d) { t.style.setProperty(d[0], d[1]); });
    }
    function relink(id) { LINKED.forEach(function (x) { if (x.q.tb === id && x.n.isConnected) linkedOf(x.n, x.q); }); }      // its table filtered or a group opened for the moment: its linked charts follow
    function chartOf(n, q) {
      if (q.tb) { linkedOf(n, q); LINKED.push({ n: n, q: q }); return; }
      if (!o.mini && o.play !== false) n.setAttribute("data-wears", dark ? "dark" : "light");      // it wears its slide's face, not the app's (step SW2, F473); a file and a print keep the face they are drawn in
      var got =!o.mini && typeof o.chart === "function" ? o.chart(q, n) : null;
      if (got) {
        if (got !== n) n.appendChild(got);
        var TN = G.PORTAL.thenNow; if (TN && q.tn && !o.mini) TN.lay(got, { page: q.from, spec: { id: q.id, from: q.from, std: q.std, kpi: q.kpi, name: q.name }, base: o.lenses ? o.lenses[q.from] : null, tn: q.tn, still: !!o.editor || !!o.still || o.play === false });      // then and now (plan step Y5): the chart under two periods, a slider between them
        var TP = G.PORTAL.timePlay; if (TP && q.tp && !q.tn && !o.mini) TP.lay(got, { page: q.from, spec: { id: q.id, from: q.from, std: q.std, kpi: q.kpi, name: q.name }, base: o.lenses ? o.lenses[q.from] : null, tp: q.tp, still: !!o.editor || !!o.still || o.play === false });      // play through time (plan step Y4): Play draws it month by month
        var MTR = G.PORTAL.matter; if (MTR && q.mt && !q.tn && !q.tp && !o.mini) MTR.lay(got, { id: q.id, page: q.from, spec: { id: q.id, from: q.from, std: q.std, kpi: q.kpi, name: q.name }, base: o.lenses ? o.lenses[q.from] : null, mt: q.mt, still: !!o.editor || !!o.still || o.play === false });      // a chart with matter (plan rows AL1, BL1, BL8): pieces with weight, liquid in tanks, a walk through the year
        var CO = G.PORTAL.callouts; if (CO && (q.co || n._co)) CO.lay(n, q.co || null);      // its notes pinned to its points (plan step Y2), laid again whenever it is drawn again
        // its colours, read against the theme it stands in (plan step S14): its marks in its own (the theme's brand where it says none),
        // the members it does not light in the others' colour, at their strength
        var lf = q.f || {}, c1 = ink(lf.acc, P) || ink("brand", P), c2 = ink(lf.oth, P) || c1;      // values of its look, as a chart tile's (plan step OL2)
        if (c1) n.style.setProperty("--acc", c1);
        if (c2) n.style.setProperty("--wg-oth", rgba(c2, (100 - (lf.oa != null ? lf.oa : 55)) / 100));
        return;
      }
      n.classList.add("cv-chart");
      var art = typeof o.art === "function" ? o.art(q) : null;
      if (art) { n.appendChild(art); return; }
      icon(n, { ic: "chart-column", iw: 1.8, f: { c: "brand" } }); var ls = n.lastChild.style; ls.inset = ""; ls.left = "20%"; ls.top = "15%"; ls.width = "60%"; ls.height = "70%";
    }
    // a live chart drawn again in its own place (step FX18: its rows came in), nothing else of the drawing touched; what lies over it stays
    // over it. -> false where it is no live chart. One seen through a window is drawn with the whole (`winOn` lays what is inside)
    function chartAgain(n, q, f) {
      var old = n.querySelector(":scope > .wg-far"), next = old ? old.nextSibling : null; if (!old) return false;
      old.remove(); chartOf(n, q); tileLook(n, f); var nd = n.querySelector(":scope > .wg-far"); if (nd && next) n.insertBefore(nd, next); return !!nd;
    }
    // the step strip: the one drawer (`stripDraw`, above the renderer), asked with this drawing's own measures and colours
    function stripOf(n, q) { stripDraw(n, q, { D: D, px: px, k: k, P: P, dark: dark, night: o.night, FB: FB, mini: o.mini, editor: o.editor, play: o.play }); }
    // a controller (plan step L1; the owner's observation 141: "As in the mock... in the slide's design theme colours"): a slider, a
    // dial, a play bar or chips, drawn by the one builder the live drawing's mover asks too (`ctlBuild`, canvas/moving.js) in the
    // theme's own colours, as the step strip is. Where the drawing is live it is a control (dragged, pressed, stepped by the arrows:
    // the mover listens); drawn small, where it is made or in a file that plays nothing, it only stands where it is kept
    var MOL = null;
    function ctlOf(n, q) {
      var M = G.PORTAL.motion; if (!M) return;
      if (!MOL) MOL = moLists(ALL);
      var s = n.style, hh = q.h * px, live = !o.mini && !o.editor && o.play !== false;
      n.classList.add("cv-ctl"); n.setAttribute("data-ck", q.ck); n.setAttribute("role", "group"); if (q.nm) { n.setAttribute("aria-label", q.nm); if (PORTAL.shell && PORTAL.shell.lang) PORTAL.shell.lang.named(n, q.nm); }
      chipFace(s, P, dark, o.night);
      s.fontFamily = FB; s.fontSize = Math.max(6, q.ck === "chips" || q.ck === "drop" ? hh * 0.38 : q.ck === "dial" || q.ck === "knob" ? Math.min(q.w, q.h) * px * 0.15 : q.ck === "list" ? Math.min(hh * 0.075, q.w * px * 0.08) : q.ck === "pad" ? Math.min(q.w, q.h) * px * 0.085 : hh * (q.ck === "play" ? 0.2 : 0.27)) + "px";      // a dropdown as chips, a knob as a dial, a list and a pad by their room (plan steps CT3, CT6)
      ctlBuild(n, q, M.span(q, M.listOf(q, MOL)), live);
    }
    // a living block (plan step L4): drawn by the blocks' one builder (`blkDraw`, canvas/moving.js) from its figures as they are now,
    // in the slide's own colours (its marks in its own colour, the theme's brand where it says none). Drawn it stands finished (a
    // before and after half wiped); where the drawing is live the mover plays it
    function blkOf(n, q) {
      n.style.fontFamily = FB;
      n._blkTl = null; if (G.PORTAL.farTitle && !o.tile && q.kpi) { var tl = G.PORTAL.farTitle(q); if (tl !== (q.name || q.kpi.title || "")) n._blkTl = tl; }      // a title the app made as it reads now, for every drawing of it as it plays (step R-Behind)
      blkDraw(n, q, blkFigs(q, o.lenses || null), blkTones(P, dark, q.c1));
    }
    function shapeOf(q) {
      var sh = typeof o.shape === "function" ? o.shape : G.PORTAL.shapeArt && G.PORTAL.shapeArt.draw;
      if (typeof sh !== "function") return null;
      var f = inkF(q.f, P) || {}, words = q.paras ? q.paras.map(function (p) { return p.t; }).join("\n") : q.t || "";
      // a shape that fills to a figure (plan step SH7): its share and its figure by the blocks' own rule, its figures read as a block's (the
      // page's filters with them); with no words of its own it says the figure
      var fl = null, BLF = G.PORTAL.blocks; if (q.kf && BLF && BLF.shapeFill) { var Fk = null; if (q.kf.from) { try { Fk = blkFigs({ id: q.id, from: q.kf.from, kpi: q.kf.kpi }, o.lenses || null); } catch (x) { Fk = null; } } fl = BLF.shapeFill(q.kf, Fk); if (!words && fl.s) words = fl.s; }
      if (words) { f.pt = f.pt || L.sizes.body; f.c = q.f && q.f.ck ? ink(q.f.c, P) || ink("dark", P) : colourOf(q.f && q.f.c, "dark"); }
      if (fl && fl.t) f.fill = ink(fl.t, P) || f.fill;               // it follows its figure by colour (plan step Y9): green, amber or red, the theme's own
      paintOf(f, q, files, gr);                                       // a fill of another kind, as the page has it (round step R11)
      if (typeof o.straight === "function" && o.straight(q)) delete f.warp;      // words being typed stand straight (round step R6d)
      var tb = words ? wordsBox(q) : null;                            // a preset new to the gallery in plan step SH1 has its words where the format puts them
      var at = fl && fl.fm && BLF.shapeAt ? BLF.shapeAt(q, fl) : q;      // by size or by turning (plan step Y9): where it stands at its figure
      if (fl && fl.fm) fl = Object.assign({}, fl, { k: null });           // it follows another way: it does not also fill
      var lav = fl && fl.k != null && G.PORTAL.canvas.own && G.PORTAL.canvas.own.lived ? G.PORTAL.canvas.own.lived(q, fl.k) : null;      // a living shape (plan step SH4): the figure sets its level dial, nothing rises over it
      var tbs = words && G.PORTAL.canvas.own && G.PORTAL.canvas.own.rooms ? G.PORTAL.canvas.own.rooms(q) : null;      // a shape with a count (plan steps SH9, SH11): a paragraph a part, each in its part's room
      var nd = sh({ k: q.p, x: at.x, y: at.y, w: at.w, h: at.h, rot: at.rot, fh: q.fh, fv: q.fv, f: f, t: words, tb: tb, tbs: tbs, lv: fl && !lav ? fl.k : null, hd: q.a1 ? "a1" : "", d: geom(q.p, at.w * 72, at.h * 72, { a1: q.a1, a2: q.a2, z1: q.z1, z2: q.z2, lw: f.lw != null ? f.lw : 1, way: q.way, bend: Array.isArray(q.bend) ? q.bend.map(function (v) { return v * 72; }) : null, av: lav || q.av, fp: q.fp, fq: q.fq, fs: q.fs }) }, px, FB);
      if (nd) effects(nd, Object.assign({}, q.f || {}, { sh: 0 }), "shape");       // present.js draws a kept shadow (`sh`) on the shape itself: once, not twice
      if (nd && words) nd.setAttribute("translate", "no");                        // a shape's words are the user's own: the language watcher leaves them
      return nd;
    }
    // a text of an uploaded slide (step S8): the file's own insets and its words on one line where the file keeps them so
    // (round step R5: words that run past their box show past it, as the file's own slide shows them, unless they shrink to fit it)
    function fileWords(n, fb, q) {
      if (!fb) return;
      if (q && q.f && Array.isArray(q.f.ins)) { if (q.f.wrap !== "none" && q.f.fit !== "shrink") n.style.overflow = "visible"; return; }      // its own (round step R6c)
      if (fb.wrap === false) { n.style.whiteSpace = "nowrap"; n.style.overflow = "visible"; }
      else if (!(q && q.f && q.f.fit === "shrink")) n.style.overflow = "visible";
    }
    function filePad(q, fb, dflt) { return fb && Array.isArray(fb.ins) && !(q.f && (q.f.pad != null || Array.isArray(q.f.ins))) ? [fb.ins[1], fb.ins[2], fb.ins[3], fb.ins[0]].map(function (v) { return (+v || 0) * px + "px"; }).join(" ") : dflt; }
    // A thing of an uploaded slide dressed (round step R6; the owner's observation 40: "Everything from the file becomes modifiable"):
    // its drawing stays its file's own, with what the page says of it laid on that drawing by one rule: a fill colour on every mark the
    // file fills (its transparency where one is said), an outline's colour and width on every mark it outlines (on what it fills where it
    // outlines none), no outline at a width of nothing, and a picture of the theme's own in the place of its picture, cut as the file
    // cuts it. A thing whose look is as its file has it is drawn untouched. It reads no shape's name and no file's
    function fileLook(svg, q, fb) {
      var f = q.f || {}, was = (fb && fb.as) || {}, same = function (a, b) { return String(a || "").toUpperCase() === String(b || "").toUpperCase(); };
      var fill = ink(f.fill, P), ln = ink(f.ln, P), src = typeof q.p === "number" ? (files.spics || [])[q.p] : "";
      if (fill && same(fill, was.fill)) fill = ""; if (ln && same(ln, was.ln)) ln = "";
      if (f.fa != null && (was.fa || 0) === f.fa) f = Object.assign({}, f, { fa: undefined });
      if (f.lw != null && was.lw != null && Math.abs(f.lw - was.lw) < 0.011) f = Object.assign({}, f, { lw: undefined });
      if (src && /^data:image\//.test(src)) Array.prototype.forEach.call(svg.querySelectorAll("image"), function (im) {
        var fr = (im.getAttribute("data-fr") || "").split(" ").map(Number);      // it covers the frame its file's picture fills, cut as the file cuts it
        if (fr.length === 4 && fr.every(isFinite) && fr[2] > 0 && fr[3] > 0) { im.setAttribute("x", fr[0]); im.setAttribute("y", fr[1]); im.setAttribute("width", fr[2]); im.setAttribute("height", fr[3]); }
        im.setAttribute("href", src); im.setAttribute("preserveAspectRatio", "xMidYMid slice");
      });
      if (!fill && !ln && f.lw == null && f.fa == null) return;
      // how large the file's drawing stands (a level or an upright line is drawn in the room round it, `fb.room`: counted, or a width typed for it would be drawn many times too wide: round step R6b)
      var vb = (svg.getAttribute("viewBox") || "").split(/\s+/).map(Number), rm = fb && Array.isArray(fb.room) ? fb.room : [0, 0], kw = vb.length === 4 && vb[2] > 0.02 ? (q.w + 2 * rm[0]) * 72 / vb[2] : 0, kh = vb.length === 4 && vb[3] > 0.02 ? (q.h + 2 * rm[1]) * 72 / vb[3] : 0, kk = kw > 0 && kh > 0 ? Math.sqrt(kw * kh) : kw || kh || 1;
      var marks = Array.prototype.filter.call(svg.querySelectorAll("path,ellipse,rect,circle,polygon,polyline,line"), function (m) { return !m.closest("defs,clipPath,mask"); });
      var filled = marks.filter(function (m) { var v = m.getAttribute("fill"); return v && v !== "none"; }), lined = marks.filter(function (m) { var v = m.getAttribute("stroke"); return v && v !== "none"; });
      if (fill && !filled.length) filled = marks.filter(function (m) { return !/^(line|polyline)$/.test(m.tagName); });      // a form its file only outlines takes the fill too
      if (fill) filled.forEach(function (m) { m.setAttribute("fill", fill); });
      if (f.fa != null) filled.forEach(function (m) { m.setAttribute("fill-opacity", String(Math.max(0, Math.min(1, 1 - f.fa / 100)))); });
      if (f.lw === 0) { lined.forEach(function (m) { m.setAttribute("stroke", "none"); }); return; }
      if (!lined.length && (ln || f.lw > 0)) { lined = filled.length ? filled : marks; lined.forEach(function (m) { m.setAttribute("stroke", ln || P.dark || "currentColor"); m.setAttribute("stroke-width", String((f.lw != null ? f.lw : 1) / kk)); }); return; }
      if (ln) lined.forEach(function (m) { m.setAttribute("stroke", ln); });
      if (f.lw != null) lined.forEach(function (m) { m.setAttribute("stroke-width", String(f.lw / kk)); });
    }
    function one(q, fb) {
      var n, f = q.f || {};
      if (fb && fb.back) { fileLook(fb.back, q, fb); if (q.k !== "art" && (f.fill || f.ln || f.lw != null || f.fa != null)) { q = Object.assign({}, q, { f: Object.assign({}, f, { fill: undefined, fill2: undefined, grad: undefined, fa: undefined, ln: undefined, lw: undefined }) }); f = q.f; } }      // its box is its file's drawing, dressed there
      if (q.k === "shape") return shapeOf(q);
      if (q.k === "main") { if (!o.editor) return null; n = el("div", "cv-guide"); place(n, q); return n; }
      n = el("div"); place(n, q); n.style.position = "absolute";
      if (q.k === "title" || q.k === "subtitle") {
        // too long for its line it takes a second line, then is written smaller, never cut (`headFit`; `o.near`: the slide's things, where they are not the list); `data-small` says how much smaller
        var sd = says(q, o), said = sd.paras[0].t, hf = fb ? { k: 1, h: 0 } : headFit(q, said, { look: L, th: o.th, near: o.near || ALL });
        if (hf.k < 1) { q = Object.assign({}, q, { f: Object.assign({}, f, { pt: Math.round((f.pt || L.sizes[q.k]) * hf.k * 100) / 100 }) }); n.setAttribute("data-small", String(hf.k)); if (hf.h) { n.style.height = hf.h * px + "px"; n.setAttribute("data-both", ""); } }
        if (o.night && P.brand && q.k === "title" && ((q.f || {}).c || "strong") === "strong") q = Object.assign({}, q, { f: Object.assign({}, q.f, { c: "brand" }) });      // on the app's dark face a title wears the brand, as the show writes it (step FX30)
        text(n, q, sd.paras, { pt: L.sizes[q.k], face: FH, c: q.k === "title" ? "strong" : "grey", an: "m", pad: filePad(q, fb, 0), lh: 1.12 }); fileWords(n, fb, q); n.style.overflow = "visible";
        if (!said) n.classList.add("cv-empty"); else if (!sd.app) n.setAttribute("translate", "no");      // the user's own words (a deck's, a slide's, the product's name): the language watcher leaves them; "Thank you" is the app's word and speaks French and Spanish
      } else if (q.k === "text") {
        var st = says(q, o); if (!st) return null;                      // a line of the cover or the closing with nothing to say is not drawn
        text(n, q, st.paras, { c: "dark", pad: filePad(q, fb) }); fileWords(n, fb, q);      // words always say their colour: a slide never takes the app's face
        n.setAttribute("translate", "no");                              // the user's own words (or the company's name): never translated
      } else if (q.k === "num") {
        text(n, q, [{ t: numText(q) }], { pt: L.sizes.small, c: "grey", an: "m", pad: 0 }); n.style.whiteSpace = "nowrap"; n.style.fontVariantNumeric = "tabular-nums";
      } else if (q.k === "logo") {
        var src = typeof q.src === "string" && q.src ? q.src : q.lg >= 0 ? (files.logos || [])[q.lg] : "";              // a slide's own file for it (step N13), else the theme's by its place; a box with no file of its own shows nothing: no company's logo stands in by itself (round step R1); on the editing screen it is a dashed place
        if (!src || !/^data:image\//.test(src)) { if (!o.editor) return null; n.classList.add("cv-guide"); return n; }
        pic(n, src, { k: "logo", f: f }); effects(n, f, false);
      } else if (q.k === "pic") {
        var ps2 = typeof q.src === "string" ? q.src : typeof q.p === "number" ? (files.spics || [])[q.p] : fb && fb.src;      // a slide's own, one of the theme's, or its file's own picture (round step R6b)
        if (!ps2 || !/^data:image\//.test(ps2)) { if (!o.editor) return null; n.classList.add("cv-guide"); return n; }
        pic(n, ps2, q); boxLook(n, Object.assign({}, f, { fill: undefined, pad: undefined }));
      } else if (q.k === "icon") { icon(n, q); effects(n, f, false); }
      else if (q.k === "table") { tableOf(n, q); n.setAttribute("translate", "no"); }
      else if (q.k === "box") { boxLook(n, f); if (o.editor && !looks(q)) n.classList.add("cv-guide"); }
      else if (unfilled(q)) { if (!o.editor) return null; n.classList.add("cv-guide"); return n; }      // a layout's place for a chart still empty (step SL1)
      else if (q.k === "chart") { chartOf(n, q); tileLook(n, f); if (!q.wn) n._cvAgain = function () { return chartAgain(n, q, f); }; }
      else if (q.k === "steps") stripOf(n, q);
      else if (q.k === "ctl") ctlOf(n, q);                              // a controller (step L1)
      else if (q.k === "blk") { blkOf(n, q); tileLook(n, f); }                              // a living block (step L4)
      else if (q.k === "html") { if (!htmlOf(n, q)) return null; }     // a live object (step N13): in its locked frame, or as its still picture
      else if (q.k === "art") { var a = fb && fb.back; if (!a) return null; if (q.fh || q.fv) a.style.scale = (q.fh ? -1 : 1) + " " + (q.fv ? -1 : 1);
        if (fb.room) { var as0 = a.style; as0.position = "absolute"; as0.left = -fb.room[0] * px + "px"; as0.top = -fb.room[1] * px + "px"; as0.width = (q.w + 2 * fb.room[0]) * px + "px"; as0.height = (q.h + 2 * fb.room[1]) * px + "px"; }      // a line with no height of its own: drawn in the room round it
        n.appendChild(a); effects(n, f, false); if (f.op != null && f.op < 100) n.style.opacity = String(f.op / 100); }      // a drawing of an uploaded slide, from its file (flipped in its box, as its file flips it), with its effects and its opacity (round step R6)
      if (q.wn) winOn(n, q);
      return n;
    }
    // any shape as a window (plan step SH8): the thing is seen through its window's outline (the window's one rule, `win.path`), what
    // shows through moved and drawn larger where it says so (`win.inner`); its border, where it has one, follows the outline
    function winOn(n, q) {
      var d = winPath(q, q.w * px, q.h * px); if (!d) return;
      // a picture with effects, or turned over, is cut in a layer of its own (step OP1): its shadow falls outside the outline, and the outline is turned over with
      // the picture, as a file has it
      if (q.k === "pic" && (q.fh || q.fv || n.style.filter)) {
        var lay = el("i", "cv-winl"), turn = q.fh || q.fv ? (q.fh ? -1 : 1) + " " + (q.fv ? -1 : 1) : "", at = lay; lay.style.cssText = "position:absolute;inset:0;display:block"; if (turn) { lay.style.scale = turn; at = el("i", "cv-winl"); at.style.cssText = "position:absolute;inset:0;display:block"; at.style.scale = turn; lay.appendChild(at); }
        while (n.firstChild) at.appendChild(n.firstChild); n.appendChild(lay); n.setAttribute("data-wn", q.wn.p); n.style.overflow = "visible"; n.style.borderRadius = ""; n.style.borderStyle = "none"; winCut(lay, q, d); return;
      }
      winCut(n, q, d);
    }
    function winCut(n, q, d) {
      n.style.clipPath = "path(evenodd, '" + d + "')"; n.style.borderRadius = ""; n.style.borderStyle = "none"; n.setAttribute("data-wn", q.wn.p);
      var tf = winInner(q); if (tf) Array.prototype.forEach.call(n.children, function (c) { c.style.transform = tf; c.style.transformOrigin = "50% 50%"; });
      var f = q.f || {}, ln = q.k === "pic" ? ink(f.ln, P) : "";
      if (ln && ln !== "none") {
        var NS = "http://www.w3.org/2000/svg", sv = D.createElementNS(NS, "svg"), pa = D.createElementNS(NS, "path"), lw = (f.lw != null ? f.lw : 1) * k;
        sv.setAttribute("aria-hidden", "true"); sv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none";
        pa.setAttribute("d", d); pa.setAttribute("fill", "none"); pa.setAttribute("fill-rule", "evenodd"); pa.setAttribute("stroke", ln); pa.setAttribute("stroke-width", String(lw * 2));      // twice as wide: the half outside the window is cut with it
        if (f.ld === "dash") pa.setAttribute("stroke-dasharray", lw * 8 + " " + lw * 6); else if (f.ld === "dot") pa.setAttribute("stroke-dasharray", lw * 2 + " " + lw * 4);
        sv.appendChild(pa); n.appendChild(sv);
      }
    }
    function put(q, node, fb) {
      if (!q.sp) { root.appendChild(node); return; }
      var h = held[q.sp];
      if (!h) {                                                       // a shape of an uploaded slide, named by its id: a holder as large as the slide, turning round the shape's middle
        h = held[q.sp] = el("div", "pz-an"); h.setAttribute("data-sp", q.sp);
        if (fb && Array.isArray(fb.grp) && fb.grp.length) h.setAttribute("data-grp", fb.grp.join(" "));      // the file's groups it stands in: an effect that names one moves it (round step R6)
        var b = [q.x * 72, q.y * 72, (q.x + q.w) * 72, (q.y + q.h) * 72]; h.setAttribute("data-box", b.map(function (v) { return Math.round(v * 100) / 100; }).join(","));
        h.style.transformOrigin = (b[0] + b[2]) / 2 * k + "px " + (b[1] + b[3]) / 2 * k + "px"; root.appendChild(h);
      }
      h.appendChild(node);
    }
    var shrink = [], gAct = {}, lit = false;
    // a group whose thing acts on a click acts as one (step S14c, decision 610): every thing of it takes the click
    (Array.isArray(list) ? list : []).forEach(function (q) { if (isObj(q) && q.g && q.of !== "theme" && onOf(q.on)) gAct[q.g] = 1; });
    (Array.isArray(list) ? list : []).forEach(function (q) {
      if (!isObj(q) || !Object.prototype.hasOwnProperty.call(KINDS, q.k) || (q.hide && !o.editor) || (!o.editor && unfilled(q))) return;
      var fb = q.sp && typeof o.file === "function" ? o.file(q) : null, node = one(q, fb); if (!node) return;
      node.classList.add("cv-o"); node.setAttribute("data-cv", q.id || ""); node.setAttribute("data-k", q.k);
      var tvk = G.PORTAL.travel && !o.editor ? G.PORTAL.travel.key(q) : ""; if (tvk) node.setAttribute("data-tv", tvk);      // the identity it carries from slide to slide (plan step F1: things that travel)
      if (q.role) node.setAttribute("data-role", q.role);             // what a cover's or a closing slide's words are (its title, the presenter's line...)
      // the steps of the slide's strip it shows in, and its group (step S14b): what `stepShow` reads to light, dim or hide it
      stepMarks(node, q);                                             // (how it comes in and goes out, plan step ST1; the parts it points at, plan step ST2)
      if (q.g) node.setAttribute("data-g", String(q.g));
      // what a click on it does (step S14c): what the live drawing's stepper reads. Where the drawing is live (read or presented: never
      // a small drawing, the editing screen or a file that plays nothing) it takes a click and the keyboard, with a hand pointer
      var act = q.of !== "theme" ? onOf(q.on) : null;
      if (act) { node.setAttribute("data-on", act["do"] || act.go); node.setAttribute("data-on-to", act.things ? act.things.join(" ") : act.to); }
      if (q.web && !act && q.of !== "theme") {                        // the address a click on it opens, in a tab of its own (step OP1)
        node.setAttribute("data-web", ""); node.title = String(q.web).replace(/^(mailto|tel):/i, "");
        var alive = !o.mini && !o.editor && o.play !== false;
        if (alive) { node.classList.add("cv-act"); node.tabIndex = 0; node.style.pointerEvents = "auto"; node.setAttribute("role", "link"); webGo(node, q.web); }
        if (alive || o.links) { var wl = el("a", "cv-weba"); wl.href = q.web; wl.target = "_blank"; wl.rel = "noopener noreferrer"; wl.tabIndex = -1; wl.setAttribute("aria-hidden", "true"); wl.style.cssText = "position:absolute;inset:0"; node.insertBefore(wl, node.firstChild); }      // a link of the page's own under it, so that paper has it, laid first: what stands on it keeps its own links (`links`: a sheet to print, where nothing plays; step PC1)
      }
      // its recipes (step L2): what the mover reads; a recipe on a click takes a click as S14c's does, a recipe on a drag a grab
      var rcW = q.of !== "theme" && Array.isArray(q.rc) ? q.rc.map(function (r) { return r.w; }) : [];
      if (rcW.length) node.setAttribute("data-rc", rcW.join(" "));
      if (rcW.length && !o.mini && !o.editor && o.play !== false) { node.style.pointerEvents = "auto"; if (rcW.indexOf("drag") >= 0) node.classList.add("cv-drag"); }      // the pointer over it, a press, a drag: it takes the pointer
      if ((act || rcW.indexOf("click") >= 0 || (q.g && gAct[q.g] && q.of !== "theme" && q.k !== "steps")) && !o.mini && !o.editor && o.play !== false) {
        node.classList.add("cv-act"); node.tabIndex = 0; node.style.pointerEvents = "auto";      // a shape's holder takes no pointer of itself: one a click acts on takes it (step L2) if (q.k !== "table" && q.k !== "chart") node.setAttribute("role", "button");      // a table and a chart keep what they are for a screen reader
      }
      if (q.mo && q.of !== "theme") node.setAttribute("data-mo", q.mo.by.d);      // it follows a driver (step L1): the mover lays what it shows now
      if (o.show && q.of !== "theme") node.setAttribute("data-pz-step", String(step++));
      if (fb && fb.back && q.k !== "art") {                           // the shape's own drawing under its words, at its box, in the same holder
        var bk = el("div", "cv-back"); place(bk, q); bk.style.position = "absolute"; bk.setAttribute("data-cv-back", q.id || ""); bk.setAttribute("aria-hidden", "true"); bk.appendChild(fb.back); put(q, bk, fb);
      }
      put(q, node, fb);
      // its height above the page and its material (plan rows AL2 and F15): values of its look, drawn over it by the one rule
      var MT0 = G.PORTAL.matter; if (MT0 && q.f && (q.f.hz || q.f.mat)) { MT0.dress(node, q.f, { paint: ink("dark", P) || P.dark ? function (c, a) { return rgba(ink(c, P) || P.dark, a); } : null, pt: pt, glow: ink(q.f.ln, P) || ink(q.f.fill, P) || P.brand || P.strong || "#FFFFFF", shape: q.k === "shape" || q.k === "icon" || q.k === "art", mini: !!o.mini }); lit = true; }
      if (q.f && (q.f.fit === "shrink" || q.f.cols >= 2) && (q.k === "text" || q.k === "shape")) { shrink.push(node); if (q.f.cols >= 2) node.setAttribute("data-cols", q.f.fit === "shrink" ? "shrink" : ""); }
      if (q.memo) {                                                   // a note under it (a slide's own: the line a tile had under it), one line in small words, a step with it
        var mm = el("p", "cv-memo"), ms = mm.style; mm.textContent = q.memo; mm.setAttribute("translate", "no"); mm.setAttribute("data-cv-memo", q.id || "");
        ms.position = "absolute"; ms.left = q.x * px + "px"; ms.top = (q.y + q.h) * px + "px"; ms.width = q.w * px + "px"; ms.fontSize = pt(L.sizes.small); ms.fontFamily = FB; ms.color = colourOf("grey");
        if (node.hasAttribute("data-pz-step")) mm.setAttribute("data-pz-step", node.getAttribute("data-pz-step"));
        root.appendChild(mm);
      }
    });
    // the light over the page (plan row AL2): where it is read or presented the light follows the pointer and the page leans a little;
    // the editing screen, a small copy and a file keep the light at rest
    if (lit && G.PORTAL.matter && !o.mini && !o.editor && !o.still && o.play !== false) G.PORTAL.matter.watch(root, { tilt: 1 });
    if (root.isConnected) shrink.forEach(fitWords); else shrink.forEach(function (n) { n.setAttribute("data-fitw", ""); });      // laid out now: words that would overflow their box are made smaller; a small drawing's once it stands (`mini`)
    fitT.forEach(fitCells);                              // a table that shrinks its words to fit: now where it is laid out, else once it is
    fitS.forEach(fitScroll);                             // a frozen table that holds more rows than its frame scrolls in it (step N15d)
    return root;
  }
  // "Shrink text to fit" on a table (its `fit: shrink`; plan step S13c, as a spreadsheet's): a cell's words stand on one line, made
  // smaller in steps of a twentieth until they fit their column (half their size at the least; a cell whose words still do not fit
  // wraps again, at its own size). Measured, so only where the drawing is laid out (a small drawing keeps them). A cell says how
  // much smaller it was drawn (`data-k`), which the presentation file reads. Never the cell that is being typed, nor words turned
  // a frozen table (step N15d) whose rows reach past the foot of its frame by more than a hair (more rows show than it was made with: a
  // filter for the moment, a newer data set) scrolls inside its frame, its heading row and first column staying; one that fits does not
  function fitScroll(n) {
    if (!n) return;
    if (!n.isConnected || !n.clientHeight) {
      if (typeof G.ResizeObserver === "function" && !n._frzW) { n._frzW = new G.ResizeObserver(function () { if (!n.clientHeight) return; n._frzW.disconnect(); n._frzW = null; fitScroll(n); }); n._frzW.observe(n); }
      return;
    }
    var t = n.querySelector("table.cv-tbl"), over = t ? t.offsetHeight - n.clientHeight : 0, wide = t ? t.offsetWidth - n.clientWidth : 0;
    if (over > 4 || wide > 4) { n.style.overflow = "auto"; n.setAttribute("data-scroll", ""); } else { n.style.overflow = ""; n.removeAttribute("data-scroll"); }
  }
  function fitCells(t) {
    if (!t) return;
    // a table that is not laid out (drawn before it stands in the page, or while its page is put away) cannot be measured: its
    // words stay as they are, on as many lines as they take, and it is fitted once it has a width
    if (!t.isConnected || !t.offsetWidth) {
      if (typeof G.ResizeObserver === "function" && !t._fitW) { t._fitW = new G.ResizeObserver(function () { if (!t.offsetWidth) return; t._fitW.disconnect(); t._fitW = null; fitCells(t); }); t._fitW.observe(t); }
      return;
    }
    Array.prototype.forEach.call(t.querySelectorAll("th,td"), function (td) {
      var st = td.style; td.removeAttribute("data-k");
      if (td.hasAttribute("data-raw") || td.hasAttribute("contenteditable") || st.writingMode) return;
      var sized = [td].concat(Array.prototype.slice.call(td.querySelectorAll("*"))).filter(function (x) { return x === td || /px$/.test(x.style.fontSize || ""); });
      var own = sized.map(function (x) { return x.style.fontSize; }), px0 = sized.map(function (x) { return parseFloat(G.getComputedStyle(x).fontSize); }), kk = 1;
      st.whiteSpace = "pre";
      while (kk > 0.5 && td.scrollWidth > td.clientWidth + 1) { kk = Math.round((kk - 0.05) * 100) / 100; sized.forEach(function (x, i) { x.style.fontSize = px0[i] * kk + "px"; }); }
      if (td.scrollWidth > td.clientWidth + 1) { sized.forEach(function (x, i) { x.style.fontSize = own[i]; }); st.whiteSpace = ""; }      // still too long at half its size: it wraps, as it did
      else if (kk < 1) td.setAttribute("data-k", String(kk));
    });
  }
  // "Shrink text" (`fit: shrink`, a presentation program's normAutofit): the words of a text or of a shape made smaller, in steps of a twentieth,
  // until they fit their box (half their size at the least). Measured, so only where the drawing is laid out (a small drawing's as soon as it is: step
  // FX30); `data-small` says how much smaller, for the panel
  function fitWords(node) {
    var box = node.classList.contains("cv-t") ? node : node.querySelector(".pz-shw"); if (!box) return;
    var sized = [box].concat(Array.prototype.slice.call(box.querySelectorAll("*"))).filter(function (x) { return /px$/.test(x.style.fontSize || ""); });
    var px0 = sized.map(function (x) { return parseFloat(x.style.fontSize); });
    var cols = node.getAttribute("data-cols"), one = cols !== null || getComputedStyle(box).whiteSpace === "nowrap";         // words kept on one line (the footer, step PS1): made smaller for its width too
    for (var k = 1; k >= 0.5 && cols !== "" && (box.scrollHeight > box.clientHeight + 1 || (one && box.scrollWidth > box.clientWidth + 1)); k = Math.round((k - 0.05) * 100) / 100) sized.forEach(function (x, i) { x.style.fontSize = px0[i] * k + "px"; });
    if (px0.length && parseFloat(sized[0].style.fontSize) < px0[0]) node.setAttribute("data-small", String(Math.round(parseFloat(sized[0].style.fontSize) / px0[0] * 100) / 100)); node.removeAttribute("data-fitw");
    // words its columns cannot hold at this height would stand in one column more, outside the box and unseen (step TX1, point F189): the columns run on past its foot, evenly
    if (cols !== null && box.scrollWidth > box.clientWidth + 1) { var h = box.offsetHeight, s = box.style; s.columnFill = "balance"; s.bottom = "auto"; s.height = "auto"; s.minHeight = h + "px"; s.overflow = "visible"; }
  }

  // ---- a small drawing of a canvas (the strip of a theme's three canvases, the list of themes, the New slide window's cards, a
  // presentation's strip, the home's previews): the same drawing, a live chart as a drawing of a chart, kept by what it shows (a
  // second call with the same canvas gives a copy at once) and drawn only once it comes into view.
  //   view: { theme (a theme doc), which: "cover" | "main" | "closing", slide ({ title, lead, objs, own, bg }: a slide wearing the
  //         theme's Main), colours, files, words, page, pages, count (the two as a presentation counts its slides: `o.count` of `draw`) }; width in pixels; o: { now } draws at once
  var MINIS = {}, MINI_N = [], MINI_LIVE = [];
  // (plan step PF7, the deep review's P13) what is drawn small or on a tile and drawn again when the face changes is held weakly, and
  // the observers a small drawing sets are let go once it has stood on the page and left it: the browser keeps an observer, and all it
  // watches, alive while it watches anything (every closed editing screen's strip of small slides was kept so)
  var MINI_IN = typeof WeakSet === "function" ? new WeakSet() : null, MINI_W = typeof WeakRef === "function", MINI_OBS = [];
  function liveAdd(n) {
    if (MINI_IN ? MINI_IN.has(n) : MINI_LIVE.indexOf(n) >= 0) return; if (MINI_IN) MINI_IN.add(n);
    MINI_LIVE.push(MINI_W ? new WeakRef(n) : n); if (MINI_LIVE.length > 400) liveEach();
  }
  function liveEach() { var out = []; MINI_LIVE = MINI_LIVE.filter(function (r) { var f = MINI_W ? r.deref() : r; if (!f || (!MINI_W && !f.isConnected)) return false; if (f.isConnected) out.push(f); return true; }); if (!MINI_W && MINI_LIVE.length > 400) MINI_LIVE = MINI_LIVE.slice(-400); return out; }
  function obsKeep(frame, stop) { MINI_OBS = MINI_OBS.filter(function (x) { if (x[0].isConnected) { x[0]._cvOn = 1; return true; } if (!x[0]._cvOn) return true; x[1](); return false; }); MINI_OBS.push([frame, stop]); }
  // ---- a small drawing follows the app's mode (step N1; the owner's observation 76: "When in dark mode, everything should be
  // consistent"; chosen "Follow the mode"). In the dark face a slide on a light ground is drawn small on the face's raised ground, its
  // typed colours brought over by `reface` and its words made legible by the renderer's own rule against that ground; a theme's colours
  // stay where they read, a ground already dark or a ground picture stays as the slide has it. Only on screen: a presentation, a file
  // and a presentation file draw the slide as it is. `o.own` keeps a theme's own look (a theme picked by its drawing). When the mode
  // changes, every small drawing still on screen is drawn again in it.
  var MQ = G.matchMedia ? G.matchMedia("(prefers-color-scheme: dark)") : null;
  function modeDark() {
    var d = G.document && G.document.documentElement; if (!d || d.hasAttribute("data-file") || d.hasAttribute("data-plain")) return false;
    var t = d.getAttribute("data-theme"); return t ? t === "dark" : !!(MQ && MQ.matches);      // the reader's choice, else the device's
  }
  function remode() { liveEach().forEach(function (f) { if (f._cvMode !== modeDark() && typeof f._cvPaint === "function") f._cvPaint(); }); }
  if (MQ && MQ.addEventListener) MQ.addEventListener("change", remode);
  function darkGround() { var f = ((themeNow() || {}).faces || {}).dark || {}; return hexOf(f.panel2 || f.panel); }      // the theme's own raised dark ground; none given: the slide stays as it is
  if (G.MutationObserver && G.document && G.document.documentElement) new G.MutationObserver(remode).observe(G.document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(36) + "." + s.length; }
  // a ground's picture (`ground.pic` of a canvas): the theme's ground picture, one of its pictures by its place (`p`), or a slide's
  // own (`src`, as `resolve` gives it), filling the
  // slide as it says (Fill, Fit, Stretch or Tile, at its own size) at its transparency, under what the canvas draws. `files`: { gpic,
  // gsize: { w, h }, spics, psize: [{ w, h }] } (pixels); -> the layer, or null when there is no picture to show
  // a ground's gradient (`ground.pic.g`, observation 471) as a stylesheet writes it, by the rule of a fill's own stops (`boxStyle`):
  // `P` the palette that says a theme's colour (none: only a colour written out is said)
  function groundCss(g, P) {
    if (!isObj(g) || !Array.isArray(g.s) || g.s.length < 2) return "";
    var L = g.s.map(function (st) { var c = ink(st.c, P || {}) || hexOf(st.c); return c ? rgba(c, 1 - (+st.a || 0) / 100) + " " + (+st.p || 0) + "%" : ""; }); if (L.some(function (x) { return !x; })) return "";
    return (g.k === "rad" ? "radial-gradient(ellipse farthest-corner," : "linear-gradient(" + ((g.a != null ? +g.a || 0 : 90) + 90) + "deg,") + L.join(",") + ")";
  }
  function groundPic(node, g, files, px, P) {
    var pic = g && g.pic; if (!isObj(pic)) return null;
    if (isObj(pic.g)) {                                               // a gradient stands where the picture would (`P`: the palette that says its colours)
      var css = groundCss(pic.g, P || palette()), gi = (node.ownerDocument || G.document).createElement("i"); if (!css) return null;
      gi.className = "cv-gpic cv-ggrad"; gi.setAttribute("aria-hidden", "true"); gi.style.cssText = "position:absolute;inset:0;pointer-events:none;background:" + css;
      node.appendChild(gi); return gi;
    }
    var f = files || {}, mine = typeof pic.src === "string", own = typeof pic.p === "number", src = mine ? pic.src : own ? (f.spics || [])[pic.p] : f.gpic, sz = (mine ? pic : own ? (f.psize || [])[pic.p] : f.gsize) || {};      // a slide's own picture is kept inside the slide (`src`)
    if (typeof src !== "string" || !/^data:image\/[a-z+]+;base64,[A-Za-z0-9+\/=]+$/.test(src)) return null;
    var D = node.ownerDocument || G.document, i = D.createElement("i"), fit = pic.fit || "fill";
    i.className = "cv-gpic"; i.setAttribute("aria-hidden", "true");
    i.style.cssText = "position:absolute;inset:0;pointer-events:none;background-image:url(" + src + ");opacity:" + (1 - (+pic.a || 0) / 100) + ";" + (fit === "tile" ? "background-repeat:repeat;background-size:" + (+sz.w || 1600) / 96 * px + "px " + (+sz.h || 900) / 96 * px + "px"
      : "background-repeat:no-repeat;background-position:center;background-size:" + (fit === "fit" ? "contain" : fit === "stretch" ? "100% 100%" : "cover"));
    node.appendChild(i); return i;
  }
  // the one table on a dashboard's tile (step N15e; the owner's observation 84: "The same table everywhere": one central table
  // component; a dashboard tile can be this table with the same panel and every option): drawn by the renderer as on a slide, as
  // wide as its tile, in the app's mode (the dark face's raised ground, its typed colours brought over by `reface`), live: its filter
  // buttons and its groups act for the moment (`o.tf`, held by the tile), `o.done(id, filters)` told when a filter is set
  // how large a tile's table is drawn: its width in inches over the tile's width in pixels, within 40 and 160 pixels an inch; the editing
  // screen types the table in place at the same measure (plan step U3b)
  function tileScale(W, q) { return Math.max(40, Math.min(160, (+W || 640) / Math.max(0.5, +(q && q.w) || 0.5))); }
  function tileFace() { var dg = modeDark() ? darkGround() : ""; return { dark: !!dg, ground: dg || "#FFFFFF" }; }      // the face a tile's table is drawn in: the app's mode
  function tableTile(node, q, o) {
    o = o || {};
    if (!node || !isObj(q) || q.k !== "table" || !Array.isArray(q.rows)) return null;
    var F = tileFace(), dk = F.dark, gr = F.ground, t = copy(q), W = node.clientWidth || 640, px = tileScale(W, t);
    t.x = 0; t.y = 0; delete t.hide; if (!ID.test(t.id || "")) t.id = "otile000";
    node.textContent = ""; node.classList.add("cv-ttile"); node.style.position = "relative"; node.style.width = "100%"; node.style.height = t.h * px + "px";      // its own class: the page's `cv-tile` is a card of Coverage's (plan step U3c)
    draw(node, dk ? reface([t], true) : [t], { px: px, ground: gr, tf: o.tf, tfDone: o.done, palette: o.palette });
    node._cvMode = dk; node._cvPaint = function () { tableTile(node, q, o); }; liveAdd(node);
    var fitH = function () { var tb = node.querySelector("table.cv-tbl"); if (tb && tb.offsetHeight) node.style.height = Math.max(tb.offsetHeight, 8) + "px"; };
    fitH(); if (G.requestAnimationFrame) G.requestAnimationFrame(fitH);
    return node;
  }
  // a linked chart on a dashboard's tile (plan step U3c; the owner's observation 112: "It should be the same engine"): the canvas's own
  // chart that names a table (N15e), drawn with that table (hidden, `PORTAL.tables.linkObjs`) as on a slide, as wide as its tile, in the
  // app's mode; `o.tf` the table tile's filters for the moment, so a filter set on the table filters its chart too
  function chartTile(node, list, o) {
    o = o || {}; var c = (Array.isArray(list) ? list : []).filter(function (x) { return isObj(x) && x.k === "chart"; })[0];
    if (!node || !c) return null;
    var F = tileFace(), W = node.clientWidth || 640, px = Math.max(40, Math.min(160, W / Math.max(0.5, +c.w || 0.5)));
    node.textContent = ""; node.classList.add("cv-ctile"); node.style.position = "relative"; node.style.width = "100%"; node.style.height = c.h * px + "px";
    draw(node, F.dark ? reface(list, true) : list, { px: px, ground: F.ground, night: F.dark, tf: o.tf, palette: o.palette });
    node._cvMode = F.dark; node._cvPaint = function () { chartTile(node, list, o); }; liveAdd(node);
    return node;
  }
  // a living block on a dashboard's tile (plan step LD1; the owner's observation 161): the canvas's own block (L4), drawn by the one
  // renderer as on a slide, as wide as its tile at the screen's own measure, in the app's mode; its figures are handed in with it (`fg`:
  // the tile's page reads them under its filters). What plays it is the one mover (`mover`), kept by the tile across its drawings
  function blockTile(node, q, o) {
    o = o || {}; if (!node || !isObj(q) || q.k !== "blk") return null;
    var F = tileFace(), W = node.clientWidth || Math.round(q.w * 96), px = Math.max(40, Math.min(160, W / Math.max(0.5, +q.w || 0.5)));
    node.textContent = ""; node.classList.add("cv-btile"); node.style.position = "relative"; node.style.width = "100%"; node.style.height = q.h * px + "px";
    draw(node, [q], { px: px, ground: F.ground, palette: o.palette });
    node._cvMode = F.dark; if (typeof node._cvPaint !== "function") node._cvPaint = function () { blockTile(node, q, o); }; liveAdd(node);
    return node;
  }
  // the one text and the one picture on a dashboard's tile (plan step OL2; the owner's observations 247 and 253: "Converted once, old
  // code deleted": "from then on the slide's text and picture (styles, lists, letters, crop, fit, alt text) everywhere"). The canvas's
  // own text or picture (the tile's `ob`), drawn by the one renderer as on a slide, in the app's mode. A text stands at its own sizes
  // (a point is a point: 96 pixels an inch), as wide as its tile, as high as its words (at least `o.min` pixels, so words anchored to
  // the middle or the foot of a tile of a fixed height stand there); a picture at its own size, made smaller where its tile is
  // narrower, in the middle. A text's box is worn by the tile itself (`o.box`: the tile's node), drawn there by the renderer's own
  // `boxLook` as on a slide, so it is never drawn twice and never by a second rule (step AF-D, audit finding F9)
  var TILE_PX = 96;
  function thingTile(node, q, o) {
    o = o || {}; if (!node || !isObj(q) || (q.k !== "text" && q.k !== "pic" && q.k !== "shape" && q.k !== "icon" && q.k !== "ctl")) return null;      // a shape and an icon since plan step OL-3
    var F = tileFace(), t = copy(q), W = node.clientWidth || 480, px = TILE_PX, isPic = t.k !== "text";      // a picture, a shape, an icon: at its own proportions, in the middle
    var turn = (t.k === "shape" || t.k === "icon") && typeof t.rot === "number" ? t.rot : 0, th = t.h;      // a shape or an icon turned inside its tile (plan step OL-3b): the room it takes is the box round it as it is turned
    delete t.hide; if (!turn) delete t.rot; if (!ID.test(t.id || "")) t.id = "otile000";
    if (isPic && turn) { var ra = turn * Math.PI / 180, bw = Math.abs(t.w * Math.cos(ra)) + Math.abs(t.h * Math.sin(ra)), bh = Math.abs(t.w * Math.sin(ra)) + Math.abs(t.h * Math.cos(ra)); px = Math.max(8, Math.min(TILE_PX, W / Math.max(0.1, bw))); t.x = Math.max(0, (W / px - t.w) / 2); t.y = Math.max(0, (bh - t.h) / 2); th = bh; }
    else if (isPic) { px = Math.max(8, Math.min(TILE_PX, W / Math.max(0.1, t.w))); t.x = Math.max(0, (W / px - t.w) / 2); t.y = 0; }
    else {
      t.x = 0; t.y = 0; t.w = W / px; t.h = 40;
      if (isObj(t.f) && t.f.fit) { t.f = copy(t.f); delete t.f.fit; }      // as high as its words: nothing is shrunk into a box
    }
    node.textContent = ""; node.classList.add("cv-xtile"); node.style.position = "relative"; node.style.width = "100%"; node.style.height = (isPic ? th * px : 24) + "px";
    draw(node, F.dark ? reface([t], true) : [t], { px: px, ground: F.ground, night: F.dark, palette: o.palette, tile: true, box: t.k === "text" ? o.box || null : null });
    node._cvMode = F.dark; node._cvPaint = function () { thingTile(node, q, o); }; liveAdd(node);
    if (!isPic) {
      // a text's Note stands right under its words, its height part of the tile's (observation 361; on a slide, under the text's box)
      var n = node.querySelector(".cv-t"), mm = node.querySelector(".cv-memo"), fitH = function () { if (!n) return; n.style.height = "auto"; n.style.overflow = "visible"; n.style.minHeight = Math.max(0, +o.min || 0) + "px"; var hh = n.offsetHeight; if (mm && hh) { mm.style.top = n.offsetTop + hh + "px"; mm.style.margin = "0"; hh += mm.offsetHeight; } if (hh) node.style.height = hh + "px"; };
      fitH(); if (G.requestAnimationFrame) G.requestAnimationFrame(fitH);
    }
    return node;
  }
  function copied(n) { var L = G.PORTAL.shell && G.PORTAL.shell.lang, c = n.cloneNode(true); return L && L.like ? L.like(c, n) : c; }      // a drawing copied keeps whose words stand in it (step LN1)
  function mini(view, width, o) {
    view = view || {}; o = o || {};
    var D = G.document, t = view.theme && view.theme.main ? view.theme : house(), L = lookOf(t), S = sizeOf(L), which = view.which === "cover" || view.which === "closing" ? view.which : "main";
    var W = Math.max(8, +width || 144), Hh = W * S.h / S.w, frame = D.createElement("div");
    frame.className = "cv-mini"; frame.setAttribute("aria-hidden", "true"); frame.style.cssText = "position:relative;overflow:hidden;width:" + W + "px;height:" + Hh + "px";
    // `o.fluid`: as wide as what holds it (a tile of the home), at the slide's shape, the drawing made as large as it is
    if (o.fluid) frame.style.cssText = "position:relative;overflow:hidden;width:100%;aspect-ratio:" + S.w + " / " + S.h;
    function fitIn() { var c = frame.firstChild, fw = frame.clientWidth; if (c && fw) c.style.transform = "scale(" + fw / (S.w * 128) + ")"; }
    var own = o.own || (!o.face && !!(view.slide || {}).bg);          // a slide with a ground of its own is drawn on it, as it is read, edited and presented (F248)
    var P = palette(view.colours), key0 = hash(JSON.stringify([t, which, view.slide || null, P, view.files || null, view.words || null, view.page || 0, view.pages || 0, view.count || 0, W])), key = key0;
    // the sources whose figures stand in this drawing itself (a living block, a shape that fills to a figure, a figure in words): it is remembered by how they are kept too, so newer figures are
    // another drawing and the same ones the same (step R-Behind, F535); a live chart has its own memory (`slSmall`), a linked table comes with its cells as they are now (`farStill`)
    var FROM = {}; ((view.slide || {}).objs || []).forEach(function (q) { if (!isObj(q)) return; if (q.k === "blk") FROM[q.from] = 1; if (isObj(q.kf)) FROM[q.kf.from] = 1; (q.paras || []).forEach(function (p) { (p && p.runs || []).forEach(function (r) { if (r && isObj(r.fg)) FROM[r.fg.from] = 1; }); }); });
    FROM = Object.keys(FROM).filter(function (k) { return /^page-/.test(k); });
    function kept() { var PG = G.PORTAL.shell && G.PORTAL.shell.pages; return FROM.length && PG && PG.asKept ? "." + hash(FROM.map(PG.asKept).join("/")) : ""; }
    function paint() {
      var dk = own ? false : o.face ? o.face === "dark" : modeDark(); key = key0 + kept() + (dk ? ".d" : ""); frame._cvMode = dk;      // `o.face`: the face the place says (the presenter's window: the app's, whatever ground the show gives the room)
      var got = MINIS[key];
      if (!got) {
        if (G.PORTAL.ledger) G.PORTAL.ledger.did("mini");             // counted: a small drawing made, not one copied
        var r = which === "main" ? resolve(t, view.slide || { title: view.words && view.words.title, lead: view.words && view.words.lead }) : { objs: canvasOfT(t, which).objs || [], ground: canvasOfT(t, which).ground || {} };
        var gc = ink((r.ground || {}).c, P) || "#FFFFFF", inner = D.createElement("div");
        if (dk && darkGround() && lum(gc) >= 0.2 && !isObj((r.ground || {}).pic)) { gc = darkGround(); r = { objs: reface(r.objs, true), ground: r.ground }; inner.setAttribute("data-cv-face", "dark"); }
        inner.style.cssText = "position:absolute;left:0;top:0;width:" + S.w * 128 + "px;height:" + S.h * 128 + "px;transform-origin:0 0;transform:scale(" + W / (S.w * 128) + ");background:" + gc;
        groundPic(inner, r.ground, view.files, 128, P);
        draw(inner, r.objs, { px: 128, look: L, palette: P, files: view.files, ground: gc, words: view.words, which: which, page: view.count ? view.page || 0 : view.page || 1, pages: view.pages || 0, count: !!view.count, mini: true, night: dk && inner.hasAttribute("data-cv-face") });
        Array.prototype.forEach.call(inner.querySelectorAll(".cv-empty"), function (n) { n.remove(); });      // an empty title or subtitle is no mark of a small drawing (step N1: the empty slide's blurred pill)
        got = MINIS[key] = inner; MINI_N.push(key); if (MINI_N.length > 80) delete MINIS[MINI_N.shift()];
      }
      while (frame.firstChild) frame.removeChild(frame.firstChild);
      frame.appendChild(copied(got)); if (o.fluid) fitIn(); charts(); words(got);
      if (got.querySelector("[data-due]")) (function (k0) { G.PORTAL.formula.came(function () { if (MINIS[k0] === got) delete MINIS[k0]; if (frame.isConnected) paint(); }); })(key);      // a table whose later functions were still to come (step FN3)
      // an icon drawn before the one icon picker's icons were read stands waiting in the drawing kept, which templates/icons.js paints
      // once they are: the copy shown here is made again then (a copy made before would stay empty: step S11c)
      var I = G.PORTAL.icons;
      if (I && I.ready && got.querySelector(".mdi-wait")) I.ready().then(function () { var c = frame.firstChild; if (!c || got.querySelector(".mdi-wait")) return; frame.replaceChild(copied(got), c); if (o.fluid) fitIn(); charts(); words(got); });
    }
    // a slide's live charts as they really look in a small drawing, where the place asks for them (`o.chart(q)`; step NW1, observation 486),
    // in the place of the chart's sign
    function charts() {
      if (typeof o.chart !== "function" || !frame.firstChild) return; var by = {};
      ((view.slide || {}).objs || []).forEach(function (q) { if (isObj(q) && q.k === "chart" && !q.tb) by[q.id] = q; });
      Array.prototype.forEach.call(frame.firstChild.querySelectorAll('.cv-o[data-k="chart"]'), function (n) { var q = by[n.getAttribute("data-cv")], c = q ? o.chart(q, frame.firstChild) : null; if (c) { n.textContent = ""; n.classList.remove("cv-chart"); n.appendChild(c); } });
    }
    // "Shrink text" by the one rule (`fitWords`), as soon as the drawing is laid out in the page; the drawing kept takes it over for the copies to come (step FX30)
    function words(got) {
      if (fo) { fo.disconnect(); fo = null; } if (!got.querySelector("[data-fitw]") || typeof G.ResizeObserver === "undefined") return;
      var FF = D.fonts, fit = function () { var L = got.querySelectorAll("[data-fitw]"), c = frame.firstChild; Array.prototype.forEach.call(c ? c.querySelectorAll("[data-fitw]") : [], function (n, i) { fitWords(n); if (L[i]) L[i].replaceWith(n.cloneNode(true)); }); };
      fo = new G.ResizeObserver(function () { if (!frame.isConnected || !frame.clientWidth) return; fo.disconnect(); fo = null; if (FF && FF.status === "loading") FF.ready.then(function () { if (frame.isConnected) fit(); else words(got); }); else fit(); });
      fo.observe(frame);
    }
    frame._cvPaint = paint; if (!o.own) liveAdd(frame);
    var ro = null, io = null, fo = null; function stop() { if (ro) ro.disconnect(); if (io) io.disconnect(); if (fo) fo.disconnect(); ro = io = fo = null; }
    if (o.fluid && typeof G.ResizeObserver !== "undefined") { ro = new G.ResizeObserver(function () { if (!frame.isConnected) { if (frame._cvOn) stop(); return; } frame._cvOn = 1; fitIn(); }); ro.observe(frame); }
    if (o.now || typeof G.IntersectionObserver === "undefined") paint();
    else { io = new G.IntersectionObserver(function (es) { if (!frame.isConnected) { if (frame._cvOn) stop(); return; } frame._cvOn = 1; if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); io = null; paint(); } }); io.observe(frame); }
    if (ro || io || fo) obsKeep(frame, stop);
    return frame;
  }

