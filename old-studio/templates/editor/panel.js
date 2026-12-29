    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: bevIc, boxSaid, colourEdit, colourRow, colourRowO, cornerIc, fback, fchg, fdef, fileChip, fillIc, fkNow, fkSet, followOf, fontList,
      fontStack, fput, fv, fWas, fxIc, gput, gsCtx, gstops, hardGround, hardNow, hardRow, hexIn, house, htmlRead, htmlSec, insNow, isHead, isMain,
      litIc, logoSec, logoSrc, logoTake, lookCtx, lookSections, matIc, mixHex, one1, paintHead, paintPanel, paneFrame, picTile, reflIc, row, rows,
      scBase, shIc, sizeSec, sizeWords, slideLogoSec, smpGround, syncMain, tokName, tokOf, turnRow, typoChip, weight, wFollow, whoNow, wput
    uses head.js: animNow, biWhere, BLENDS, bringIn, C, chosen, CMPD_IC, colon, colourDef, copy, coreOn, cv, darkGround, DASH_NAMES, E, edit, eff, el,
      ffOf, files, flush, fromFile, glyph, GN (set), groundNow, HEADZW, IC, icon, isEnd, KIC, lockNow, logosOf, look, LOOKK, MAIN_PT, NS, O_DASH,
      objOf, P, pal, partChanged, PAT_NAMES, prefsPut, pushUndo, r2, refresh, restore, ROT, sameAs, SL_IC, snap, T, TEX_NAMES, TFXD, TH, themePart,
      titleOf, TOKN, upNow, wearName, WHERE, WK
    uses screen.js: deckNow, layout, paintTop, say
    uses hero.js: heroCtx, heroHard, heroLg, heroLogo, heroMake, heroMid
    uses ground.js: bgCard, bgPresets
    uses insert.js: formGal, iconPick, newF, ptsCan, ptsEnd, ptsStart, shapeName
    uses drawing.js: bbox, chAbout, chInto, chIntoOk, chSig, in2, isPlace, lenRows, nameOf, tbLinked, un
    uses gestures.js: layersSet, paintLayers
    uses typing.js: brush, cropEnd, cropStart, grow, level, nodeOf, paraRange, picSlot, spicsOf, textModel, wordsGet, wordsOn
    uses tables.js: tbNow, tbSel
    uses tabletools.js: cellWords, tbBrush, tbSaidOf
    uses steps.js: act, stepMk, stepNo, stepSig
    uses foot.js: ftSec
    uses chartpart.js: cpLit
    uses motion.js: moFor, moSig
    uses recipes.js: rcSig
    uses looks.js: lkSig
    uses blocks.js: bkSig
    uses shapes.js: manySig
    uses ends.js: artIc, moveKey
    uses sections.js: apartSaid, basicsCtx, basicsSections, followSec, onOv, sectCtx, sectFollow, sectKind, sectName, sectOf, sectSections,
      slidesApart, slidesOwn
    uses dashpanel.js: dashPanel
    uses dashtable.js: handCtx, tbHere
    uses pane.js: pageCtx, paneKind, paneSecs, paneWear
    uses files.js: fxOf, objCtx
    */
    // the panel's frame, the same for a slide's thing and a dashboard's tile (plan step U3): its head (icon, name, where it stands, its
    // quick actions, the cross) and its body
    function paneFrame() {
      if (PORTAL.ledger) PORTAL.ledger.did("paneFrame"); 
      E.pane.textContent = "";
      var x = el("button", { type: "button", class: "ib ed-px", id: "ed-pane-x", title: T("Close the panel"), "aria-label": T("Close the panel") }, [icon(IC.x)]);
      x.addEventListener("click", function () { E.pref.panel = false; prefsPut(E.pref); E.pane.classList.add("off"); E.pane.inert = true; if (E.hero) heroMid(); paintTop(); layout(true); });
      E.headIc = el("span", { class: "ed-hic", "aria-hidden": "true" }); E.headN = el("b", { class: "ed-hn" }); E.headW = el("span", { class: "ed-hw" });
      E.headActs = el("span", { class: "ed-hacts" });                // the thing's quick actions (round step R3): Copy the look, Duplicate, Delete
      var nw = el("span", { class: "ed-hnw" }, [E.headN, E.headW]), head = el("div", { class: "ed-ph fl-ph" }, [E.headIc, nw, E.headActs, x]), body = el("div", { class: "ed-pb", id: "ed-pb" });
      // one row (step PH1): a long name ends in an ellipsis, so the pointer reads it whole
      nw.addEventListener("pointerenter", function () { var w = E.headW.textContent, t = E.headN.textContent + (w ? " · " + w : ""); P.shell.lang.named(nw, t, true); nw.title = t; });
      E.pane.appendChild(head); E.pane.appendChild(body);
      return body;
    }
    // what the panel stands for: the slide or page, what is chosen on it, the tile chosen (a field in hand asks: templates/panel.js `handOf`)
    function whoNow() { var t = ""; try { t = E.dash && !E.dt ? O_DASH.api.sel() || "" : ""; } catch (e) {} return [E.sid || "", E.which || "", E.sel.join(), t].join("|"); }
    // ---- the Properties panel: the Look when nothing is chosen; the thing chosen's own, with its size and place
    function paintPanel() {
      if (!E.pane) return; if (E.cpart) cpLit();
      if (E.layOn && E.lay) { if (E.lay.parentNode !== E.pane) { E.pane.textContent = ""; E.pane.appendChild(E.lay); } paintLayers(); return; }      // the pane shows Everything on this page (AS1)
      if (E.dash && !(E.dt && E.sel.length)) { dashPanel(); return; }      // a dashboard: the tile chosen, by the same builder (plan step U3); a table tile's table in hand: the slide's Table panel (plan step U3b)
      var list = chosen(), focusId = document.activeElement && E.pane.contains(document.activeElement) ? document.activeElement.id : "";
      // a panel is made again when what it shows changes: another thing, or the effects of this one (each its own rows)
      var fu = upNow(), kind = list.length === 0 ? (E.hero ? "hero:band" : E.mode === "slide" ? "slide:" + E.doc.wear + ":" + moveKey(cv()) + ":" + (E.themes ? E.themes.length : -1) + ":" + (deckNow() ? 1 : 0) + lkSig() : onOv() ? sectKind() : isEnd() ? "end:" + E.which + ":" + (fu ? (lockNow() ? "lock:" : "up:") + fu.name + ":" + (fu.raw ? fu.raw.length : 0) : "scratch:" + moveKey(cv())) : "look") : list.length === 1 ? "one:" + list[0].id + ":" + fxOf(list[0]).map(function (e) { return e.t; }).join() + (E.mode === "slide" && list[0].of === "theme" && partChanged(list[0]) ? ":mine" : "") + (isPlace(list[0]) ? ":ph" : "") + moSig(moFor(list[0])) + rcSig(moFor(list[0])) + (list[0].k === "chart" ? ":" + chSig(list[0]) + ":" + ((chAbout(list[0]).a || {}).forms || []).length : "") + (list[0].k === "blk" ? ":" + bkSig(list[0]) : "") + (list[0].k === "shape" ? ":" + list[0].p : "") + (list[0].k === "steps" ? ":" + list[0].steps.length + ":" + (list[0].num || "") + (list[0].out === "spot" ? ":spot" : "") : stepSig()) + lkSig() : "many" + manySig(list) + stepSig() + lkSig();
      if (E.panelKind === kind && E.panel) { E.panel.paint(); paintHead(list); return; }
      var same = E.panelKind && kind.split(":")[1] && E.panelKind.split(":")[1] === kind.split(":")[1], old = E.pane.querySelector(".ed-pb"), top0 = same && old ? old.scrollTop : 0;
      // THE TABLE PANEL IS BUILT ONCE AND KEPT (plan step OL-2p; the owner's observations 277 and 307): a table's panel (about two
      // thousand elements) is put aside whole when the table is left and put back, its rows painted, when that table is chosen again;
      // it is made again only when what it was built from changed (`tbPaneKey`: its kind's own signature, the theme's colours), or when
      // the screen asks for every panel anew (`E.panelKind = ""`: the language, the unit, an Admin Control switch)
      // EVERY PANE IS KEPT SO (plan step PF2; the owner's observations 344 and 352, "clicking to select"): what was built for a thing
      // of a slide, for several, or for the slide itself is put aside under what it was built from and put back when that is chosen
      // again, the eight used last; the same rule and the same key as the table's, so a pane put back is the pane the screen would
      // have repainted had its thing stayed chosen
      if (!E.panelKind) { E.tbPane = null; E.tbPaneOn = ""; E.panes = []; }
      var tkey = tbPaneKey(list, kind); E.panes = E.panes || [];
      if (E.tbPaneOn && E.panel && old && E.pane.contains(old)) { var on0 = E.tbPaneOn; E.panes = E.panes.filter(function (x) { return x.key !== on0; }); E.panes.push({ key: on0, panel: E.panel, nodes: Array.prototype.slice.call(E.pane.childNodes), top: old.scrollTop, refs: [E.headIc, E.headN, E.headW, E.headActs] }); while (E.panes.length > 8) E.panes.shift(); }
      E.tbPaneOn = tkey; E.tbPane = tkey ? E.panes.filter(function (x) { return x.key === tkey; })[0] || null : null;
      if (tkey && E.tbPane && E.tbPane.key === tkey) {
        var K0 = E.tbPane; E.tbPane = null; E.panes = E.panes.filter(function (x) { return x !== K0; }); E.panelKind = kind; E.pane.textContent = ""; K0.nodes.forEach(function (n) { E.pane.appendChild(n); });
        E.panel = K0.panel; E.headIc = K0.refs[0]; E.headN = K0.refs[1]; E.headW = K0.refs[2]; E.headActs = K0.refs[3];
        E.panel.paint(); paintHead(list);
        var kb = E.pane.querySelector(".ed-pb"); if (kb) { kb.scrollTop = K0.top; requestAnimationFrame(function () { if (E.panel === K0.panel) { E.panel.measure(); kb.scrollTop = K0.top; } }); }
        return;
      }
      E.panelKind = kind; var body = paneFrame();
      // which cards are folded is kept per kind of panel on this device (round step R3): the Look, a slide, a cover or closing, each kind of thing
      var sk = list.length === 0 && kind === sectKind() && onOv();      // a section of a design theme (the table's: step DT5)
      var pk = kind === "look" || sk ? kind : kind.indexOf("hero:") === 0 ? "hero" : kind.indexOf("slide:") === 0 ? "slide" : kind.indexOf("end:") === 0 ? "end" : list.length === 1 ? (isHead(list[0]) ? "head" : list[0].k) + (E.mode === "slide" && list[0].of === "theme" ? "-part" : "") : "many";
      // (every one wears the form since step PN2d: `of` the card table's row, `tsect` a section that has none; `on9` what such a pane hands the builder)
      var on9 = function (of, lazy) { return { kind: pk, of: of, colour: colourDef, theme: themeInks, lazy: lazy, who: whoNow }; };
      if (kind === "basics") E.panel = P.panel.build(body, paneWear(basicsSections(), "tsect"), basicsCtx(), on9("tsect"));
      else if (sk) {                                                  // a theme's sections Dashboards, Data (step DT3), Downloaded file (step DT4) and one a capability's row declares (step DT5)
        var of9 = kind === "file" ? "tfile" : "tsect"; E.panel = P.panel.build(body, paneWear(sectSections(), of9), sectCtx(), on9(of9));
        if (kind !== E.sect) body.querySelectorAll('[data-key^="x."]').forEach(function (n) { (n.closest(".pn-card") || n).setAttribute("translate", "no"); });      // its words are the table's own, in the language in use
      }
      // nothing chosen: the page's own cards, which and in which order asked of the one card table (`paneSecs`: observation 470)
      else if (kind === "look") { E.panel = P.panel.build(body, paneWear(lenRows(paneSecs({ page: true })), "tpage"), pageCtx(), on9("tpage", true)); body.appendChild(lookFoot()); }
      else if (kind.indexOf("hero:") === 0) E.panel = P.panel.build(body, paneWear(lenRows(paneSecs({ hero: true })), "hero"), heroCtx(), on9("hero", true));      // the home's band, nothing chosen: its ground and its size (observation 458)
      else if (kind.indexOf("slide:") === 0 || kind.indexOf("end:") === 0) { var op9 = E.mode === "theme" ? "tpage" : "slide"; E.panel = P.panel.build(body, paneWear(lenRows(paneSecs({ page: true })), op9), pageCtx(), on9(op9, true)); }
      else { var of = paneKind(list); E.panel = P.panel.build(body, paneWear(lenRows(paneSecs({ list: list })), of), E.dt ? handCtx() : objCtx(), { kind: pk, of: of, colour: colourDef, lazy: true, who: whoNow }); var ft = objFoot(list); if (ft) body.appendChild(ft); }      // `of`: the card table's kind, by which the builder knows a pane that wears the new form in full (step PN1b)
      // a file's slide made editable, or a thing of it (step S8): a strip says so, over the panel's sections
      if (fromFile() && (!list.length || (list.length === 1 && list[0].sp))) body.insertBefore(fromStrip(), body.firstChild);
      paintHead(list);
      if (same) { body.scrollTop = top0; requestAnimationFrame(function () { if (E.panel) E.panel.measure(); body.scrollTop = top0; }); }      // the same thing's panel made again (an effect added): where it was
      else { body.classList.add("swap"); requestAnimationFrame(function () { body.classList.remove("swap"); if (E.panel) E.panel.measure(); setTimeout(function () { if (E.panel) E.panel.measure(); }, 120); }); }
      if (focusId) { var f = document.getElementById(focusId); if (f) f.focus({ preventScroll: true }); }
    }
    // what a table's kept panel was built from: its kind's signature (the table, its effects, the steps and looks in hand) and the colours of the theme worn; none where no panel is kept (not a table). A tile's table in hand on a dashboard asks for its panel anew each time it is taken in hand (`dtSync`), so nothing is kept across tiles
    function paneKeeps() { return !E.dash && !E.dt && !E.layOn && E.mode === "slide"; }      // a slide of one's own, nothing of a dashboard in hand
    function tbPaneKey(list, kind) { return (list.length === 1 && list[0].k === "table") || paneKeeps() ? kind + "|" + (E.doc.wear || "") + "|" + JSON.stringify(eff()) + "|" + (fromFile() ? 1 : 0) + "|" + E.which + "|" + (cv().objs || []).map(function (x) { return x.id + (x.k || "") + (x.ck || "") + (x.g || ""); }).join() : ""; }      // (and what stands on the slide: a thing added, removed, grouped or put elsewhere in the order asks for the pane anew)
    function fromStrip() { var A = animNow(); return el("div", { class: "ed-from", id: "ed-from", role: "note" }, [icon(IC.fileup), el("span", { text: A && A.steps.length ? "From your file · animations kept" : "From your file" })]); }
    // the panel's head carries the thing's quick actions where it allows them (round step R3, the mock's cards): Copy the look (a thing
    // whose look can be given, or the cell in use of a table), Duplicate and Delete (not a part of the theme on a slide, the main
    // area or a thing of a locked file)
    function headActs(list) {
      var H = E.headActs; if (!H) return; H.textContent = "";
      var q = list.length === 1 ? list[0] : null, part = E.mode === "slide" && list.some(function (x) { return x.of === "theme"; }), fixed = list.length && list.every(function (x) { return C.KINDS[x.k].fixed; });
      var main = list.every(function (x) { return x.k === "main"; });
      function hb(id, ic, tip, fn, cls) { var b = el("button", { type: "button", class: "ib ed-ha" + (cls ? " " + cls : ""), id: id, title: T(tip), "aria-label": T(tip) }, [icon(ic)]); b.addEventListener("click", fn); H.appendChild(b); return b; }
      if (q && chIntoOk(q)) hb("ed-hchart", IC.chart, "Change into a chart", function () { chInto(q); });      // a text or a picture becomes a chart in its place (step AM1): Chart first, as a component's kinds had it
      if (q && ((LOOKK[q.k] && !isHead(q) && q.k !== "box") || q.k === "table") && !part) hb("ed-brush", IC.brush, "Copy the look", function () { if (q.k === "table") tbBrush(); else brush(); });
      // a table's actions are the one rule of a slide and a dashboard tile, PORTAL.tables.actions (plan step U3c): its linked chart (step
      // N15e), Duplicate and Delete (on a dashboard the tile's own: its copy beside it, the tile removed)
      if (q && q.k === "table" && E.mode === "slide" && P.tables.has("lchart")) hb("ed-hlchart", IC.chart, "Make a linked chart", function () { tbLinked(); });
      if (list.length && !part && !fixed && !main && P.tables.has("dup")) hb("ed-hdup", C.IC.dup, "Duplicate", function () { tbHere("dup"); });
      if (list.length && !main) hb("ed-hdel", C.IC.remove, "Delete", function () { tbHere("remove"); }, "bad");
      if (onOv()) return;
      // on a phone the top line keeps the theme's whole name: the list of everything on the page opens from the panel's head (decision 991)
      var lb = el("button", { type: "button", class: "ib ed-hlay", id: "ed-hlay", title: T("Everything on this page"), "aria-label": T("Everything on this page") }, [icon(IC.layers)]);
      lb.addEventListener("click", function () { layersSet(!E.layOn); }); H.appendChild(lb);
    }
    // the head is drawn into fresh copies of its four parts and put in place only where it differs from what stands (plan step PF2b:
    // a nudge wrote the head anew, and the browser laid the pane out again); its actions are kept only for the very same things chosen,
    // since their buttons act on the things they were made for
    function paintHead(list) {
      var was = [E.headIc, E.headN, E.headW, E.headActs]; if (!was[0] || !was[1] || !was[2] || !was[3]) { paintHead0(list); return; }
      var nw = was.map(function (n) { return n.cloneNode(false); });
      E.headIc = nw[0]; E.headN = nw[1]; E.headW = nw[2]; E.headActs = nw[3];
      try { paintHead0(list); } finally {
        var same = list.length === (E.headFor || []).length && list.every(function (q, i) { return q === E.headFor[i]; });
        E.headFor = list.slice();
        nw = [E.headIc, E.headN, E.headW, E.headActs];
        for (var i = 0; i < 4; i++) {
          if (nw[i] === was[i]) continue;
          if ((i < 3 || same) && nw[i].outerHTML === was[i].outerHTML) nw[i] = was[i];
          else if (was[i].parentNode) was[i].parentNode.replaceChild(nw[i], was[i]);
        }
        E.headIc = nw[0]; E.headN = nw[1]; E.headW = nw[2]; E.headActs = nw[3];
      }
    }
    function paintHead0(list) {
      headActs(list);
      var ic = list.length === 0 ? (E.mode === "slide" ? SL_IC.slide : isEnd() ? IC[E.which] : IC.look) : list.length === 1 ? (list[0].k === "art" ? artIc(list[0]) : KIC[list[0].k] || IC.shape) : IC.layers;
      E.headIc.textContent = ""; E.headIc.appendChild(icon(ic));
      if (onOv()) { E.headN.textContent = sectName(sectOf(E.sect)); E.headW.textContent = E.name; E.headW.setAttribute("translate", "no"); }
      else if (!list.length && E.ht) { E.headN.textContent = T("Hero"); E.headN.removeAttribute("translate"); E.headW.textContent = E.ht.name; E.headW.setAttribute("translate", "no"); }      // a theme's section Hero (step DT2)
      else if (!list.length && E.hero) { E.headN.textContent = T("The band"); E.headN.removeAttribute("translate"); E.headW.textContent = T("On your front page"); E.headW.removeAttribute("translate"); }
      else if (!list.length && E.mode === "slide") {
        var wn = wearName(); E.headN.textContent = T("Slide"); E.headN.removeAttribute("translate"); E.headW.textContent = "";
        E.headW.appendChild(el("span", { text: E.doc.wear === "none" ? "From scratch" : "Theme" })); E.headW.appendChild(document.createTextNode(" · "));
        E.headW.appendChild(E.doc.wear === "none" ? el("span", { text: "no theme yet" }) : el("span", { translate: wn === "Standard" ? null : "no", text: wn || "…" })); E.headW.removeAttribute("translate");
      }
      else if (!list.length && isEnd() && E.dk) { E.headN.textContent = T(E.which === "cover" ? "Cover page" : "Closing page"); E.headN.removeAttribute("translate"); E.headW.textContent = ""; E.headW.appendChild(el("span", { translate: "no", text: titleOf() })); E.headW.appendChild(document.createTextNode(" · ")); E.headW.appendChild(el("span", { text: "this presentation's own" })); E.headW.removeAttribute("translate"); }
      else if (!list.length && isEnd()) { E.headN.textContent = T(E.which === "cover" ? "Cover page" : "Closing page"); E.headN.removeAttribute("translate"); E.headW.textContent = E.name + " · " + T(upNow() ? "from your file" : "designed here"); E.headW.setAttribute("translate", "no"); }
      else if (!list.length) { E.headN.textContent = T("Main page"); E.headN.removeAttribute("translate"); E.headW.textContent = E.name + " · " + T("designed here"); E.headW.setAttribute("translate", "no"); }      // the page's name, as on the cover and the closing (observation 470)
      else if (list.length === 1) {
        var q = list[0], w = T(E.dt ? "On a dashboard tile" : E.hero ? "On the band" : WHERE[E.which]);
        if (E.mode === "slide" && q.of === "theme") w = T("Part of the theme") + (partChanged(q) ? " · " + T("changed on this slide") : "");
        if (q.sp && fromFile()) w += " · " + T("from your file");      // a thing of a file's own slide (step S8)
        if (q.k === "logo" && E.mode !== "slide") w += " · " + T(q.lg >= 0 && files().logos[q.lg] ? "its own file" : "no file yet");      // where a logo box's picture comes from
        else if (q.k === "logo" && E.hero) w += " · " + T(q.src ? "the band's own" : "as the house gives it");      // a logo box of the home's band (observation 458)
        else if (q.k === "logo" && q.of !== "theme") w += " · " + T(q.src ? "its own file" : "no file yet");      // a slide's own logo box (step N13)
        else if (q.k === "html") w += " · " + T(q.play === "still" ? "stands still" : q.play === "hover" ? "plays on hover" : "plays");
        else if (q.k === "main") w += " · " + T("each page's content");
        else if (q.k === "table") w += " · " + (tbSel() && tbNow() === q ? tbSaidOf() : q.rows.length + " × " + q.rows[0].length) + (E.typing && E.typing.id === q.id ? " · " + T(cellWords() ? "words chosen" : "typing") : "");      // what is chosen in it with its count, as the one set of cards says it (step TE4a); no cell chosen: its rows by its columns
        else if (q.k === "steps") w += " · " + T(E.stepIn ? "Step " + stepMk(stepNo(E.stepIn) - 1) + " in hand" : q.steps.length === 1 ? "1 step" : q.steps.length + " steps");      // the step strip (step S14b)
        else if (E.trigIn === q.id) w += " · " + T("choosing what a click acts on");      // what a click on it acts on, in hand (step S14c)
        else if (wordsOn()) w += " · " + T("words chosen");
        else if (E.typing && E.typing.id === q.id) w += " · " + T("typing");
        else if (isPlace(q)) w += " · " + T("an empty place");          // a layout's place that holds nothing yet
        E.headN.textContent = T(nameOf(q)); E.headW.textContent = w; E.headW.removeAttribute("translate");
      }
      else { E.headN.textContent = list.length + " " + T("things"); E.headW.textContent = T(E.hero ? "On the band" : WHERE[E.which]); E.headW.removeAttribute("translate"); }
    }
    // a value of the Look: as the theme sets it, else the house's. One set by hand is marked, and its arrow gives back the value the
    // theme follows where nothing is set (E.follows: the house's, or the slides in use for a theme carried from them), so a theme
    // nobody has touched shows no mark
    function house() { return C.house(); }
    function lookCtx() {
      var BASE = { tiles: C.tiles() }, HL = house().look || {}, HF = (P.theme || {}).fonts || {};
      var FW = E.follows || house(), FL = C.look(FW);
      function L0() { return E.doc.look = E.doc.look || {}; }
      function shades(c) { return c && /^#[0-9A-Fa-f]{6}$/.test(c.brand || "") ? c : null; }
      function putSize(l, sk, v) { l.sizes = l.sizes || {}; if (v === (HL.sizes || {})[sk]) delete l.sizes[sk]; else l.sizes[sk] = v; if (!Object.keys(l.sizes).length) delete l.sizes; }      // a size the house gives is not kept
      return {
        get: function (k) {
          var L = look(), l = E.doc.look || {}, m = E.doc.main;
          if (k === "follow") return slidesOwn() ? "own" : "follow";
          if (k === "name") return E.name; if (k === "title") return titleOf(); if (k === "size") return L.size; if (k === "default") return E.def;
          if (k.indexOf("colour.") === 0) return eff()[k.slice(7)];
          if (k === "font.heading") return (l.fonts || {}).heading || (HF.title || {}).family || ""; if (k === "font.body") return (l.fonts || {}).body || (HF.reading || {}).family || "";
          if (k.indexOf("sizes.") === 0) return L.sizes[k.slice(6)];
          if (k.indexOf("tiles.") === 0) { var tk = k.slice(6), v = (l.tiles || {})[tk]; return v != null ? v : BASE.tiles[tk]; }
          if (k.indexOf("area.") === 0) { var a = k.slice(5); if (a === "logo") return m.objs.some(function (q) { return q.k === "logo" && !q.hide; }); var q = m.objs.filter(function (x) { return x.k === a; })[0]; return !!q && !q.hide; }
          if (k === "band") return !!l.band;
        },
        changed: function (k) {
          var l = E.doc.look || {};
          if (k === "size") return look().size !== FL.size;
          if (k.indexOf("colour.") === 0) { var c = shades(E.values.colours); return !!c && (k === "colour.brand" ? false : !!c[k.slice(7)]); }
          if (k.indexOf("font.") === 0) return !!(l.fonts || {})[k.slice(5)];
          if (k.indexOf("sizes.") === 0) return look().sizes[k.slice(6)] !== FL.sizes[k.slice(6)];
          if (k.indexOf("tiles.") === 0) return (l.tiles || {})[k.slice(6)] != null;
          if (k === "band") return !!l.band;
          return false;
        },
        back: function (k) { edit(function () { var l = L0(); if (k.indexOf("colour.") === 0) { var c = shades(E.values.colours); if (c) { delete c[k.slice(7)]; E.after.colours = true; } }
          else if (k === "size") setSize(FL.size); else if (k.indexOf("font.") === 0) { if (l.fonts) { slidesApart(); delete l.fonts[k.slice(5)]; } } else if (k.indexOf("sizes.") === 0) putSize(l, k.slice(6), FL.sizes[k.slice(6)]);
          else if (k.indexOf("tiles.") === 0) { if (l.tiles) delete l.tiles[k.slice(6)]; } else if (k === "band") delete l.band;
          E.changed = true; }); apartSaid(); },
        set: function (k, v, o) {
          o = o || {};
          if (k === "follow") { sectFollow(v); return; }
          if (k === "default") { makeDefault(!!v); return; }
          if (k.indexOf("colour.") === 0) {                               // a colour chosen in the Colours window: one step, and Cancel gives it all back
            if (o.cancel) { var s0 = E.cSnap; E.cSnap = null; E.apart = false; if (s0) restore(s0); return; }
            if (o.live && !E.cSnap) E.cSnap = snap();
            var held = !!E.cSnap;
            edit(function () {
              var sh = k.slice(7), hex = /^#[0-9A-Fa-f]{6}$/.test(v || "") ? v.toUpperCase() : null, c = shades(E.values.colours) ? copy(E.values.colours) : { brand: eff().brand };
              if (!hex) return; if (sh === "brand") { if (hex !== eff().brand) slidesApart(); c.brand = hex; } else if (hex === (P.brand ? P.brand.colours({ brand: c.brand })[sh] : "")) delete c[sh]; else c[sh] = hex;
              E.values.colours = c; E.after.colours = true;
            }, { held: held, quiet: !!o.live });
            if (!o.live) { if (E.cSnap && !sameAs(E.cSnap, snap())) pushUndo(E.cSnap); E.cSnap = null; paintTop(); }
            if (E.panel) E.panel.paint(); if (!o.live) apartSaid(); return;
          }
          if (k === "name") {
            var nm = String(v || "").replace(/\s+/g, " ").slice(0, 60); if (!o.live) nm = nm.trim() || E.lastName || E.name;
            edit(function () { E.name = nm; }, { burst: true, quiet: !!o.live }); if (nm.trim()) E.lastName = nm.trim(); return;
          }
          edit(function () {
            var l = L0(), m = E.doc.main;
            if (k === "title") { var t = String(v || "").replace(/\s+/g, " ").slice(0, 80); if (!o.live) t = t.trim(); E.values.name = E.values.product = t; E.values.short = E.values.productShort = ""; if (!t) { delete E.values.name; delete E.values.product; delete E.values.short; delete E.values.productShort; } E.after.title = true; }
            else if (k === "size") setSize(v);
            else if (k.indexOf("font.") === 0) { var fk = k.slice(5), hf = fk === "heading" ? (HF.title || {}).family : (HF.reading || {}).family; if ((v || hf) !== ((l.fonts || {})[fk] || hf)) slidesApart(); l.fonts = l.fonts || {}; if (!v || v === hf) delete l.fonts[fk]; else l.fonts[fk] = String(v).slice(0, 60); if (!Object.keys(l.fonts).length) delete l.fonts; }
            else if (k.indexOf("sizes.") === 0) putSize(l, k.slice(6), v);
            else if (k.indexOf("tiles.") === 0) { var tk = k.slice(6); l.tiles = l.tiles || {}; if (v === BASE.tiles[tk]) delete l.tiles[tk]; else l.tiles[tk] = v; if (!Object.keys(l.tiles).length) delete l.tiles; }
            else if (k.indexOf("area.") === 0) {
              var a = k.slice(5);
              if (a === "logo") { var lg = m.objs.filter(function (q) { return q.k === "logo"; }); if (v && !lg.length) { var h = house().main.objs.filter(function (q) { return q.k === "logo"; })[0]; if (h) { var nq = copy(h); nq.id = C.id(); m.objs.push(nq); } } lg.forEach(function (q) { if (v) delete q.hide; else q.hide = 1; }); }
              else m.objs.forEach(function (q) { if (q.k === a) { if (v) delete q.hide; else q.hide = 1; } });
              E.sel = E.sel.filter(function (id) { var q = objOf(id); return q && !q.hide; });
            }
            else if (k === "band") { if (v) l.band = 1; else delete l.band; }
            E.changed = true;
          }, { burst: true, quiet: !!o.live });
          if (o.live) E.panel.paint(); else apartSaid();
        }
      };
    }
    // a thing's foot: Copy the look (the next thing pressed takes it); a shape's, a picture's and an icon's "As the Look has it" gives the look
    // a new one starts with back (a text's is in its Typography's head)
    function objFoot(list) {
      var q = list.length === 1 ? list[0] : null;
      if (q && E.mode === "slide" && q.of === "theme") {              // a part of the theme on a slide: back as the theme has it, once it was changed here
        if (!partChanged(q)) return null;
        var tb0 = el("button", { type: "button", class: "tb", id: "ed-astheme" }, [icon(IC.undo), el("span", { text: "As the theme has it" })]); tb0.addEventListener("click", function () { act("astheme"); });
        return el("div", { class: "ed-pf" }, [tb0]);
      }
      // Copy the look stands in the panel's head and on the top line since round step R3; the foot keeps "As the Look has it"
      if (!q || !LOOKK[q.k] || isHead(q) || q.k === "box" || q.k === "text") return null;
      var kids = [];
      { var bk = el("button", { type: "button", class: "tb", id: "ed-aslook" }, [icon(IC.undo), el("span", { text: "As the Look has it" })]);
        bk.addEventListener("click", function () { var x = one1(); if (!x) return; edit(function () { var f0 = x.k === "shape" ? newF(x.p) : null; if (f0) x.f = f0; else delete x.f; if (x.k === "shape" && x.p === "arrow") x.a2 = "tri"; else if (x.k === "shape") { delete x.a1; delete x.a2; } E.changed = true; }); });
        kids.push(bk); }
      return el("div", { class: "ed-pf" }, kids);
    }
    // the slide's shape: 16:9 or 4:3; every thing of the three canvases keeps its place and its height in proportion (the old rule)
    function setSize(v) {
      var L0 = C.size(look()); E.doc.look = E.doc.look || {}; if (v === "4:3") E.doc.look.size = "4:3"; else delete E.doc.look.size;
      var L1 = C.size(look()), k = L1.h / L0.h; if (Math.abs(k - 1) < 1e-6) return;
      ["cover", "main", "closing"].forEach(function (w) { (E.doc[w].objs || []).forEach(function (q) { q.y = r2(q.y * k); q.h = r2(q.h * k); }); });
      layout(false);
    }
    function makeDefault(on) {
      if (!!on === E.def) return;
      flush().then(function () { return TH.def(on ? E.id : "std"); }).then(function (again) { E.def = !!on; E.need = E.need || !!again; refresh(); say(on ? "This is the default theme now." : "The built-in look is the default now."); },
        function (e) { say(e && e.message || "Nothing was changed."); refresh(); });
    }
    // the app's one font list (the house fonts first, then this device's) and a family as a stylesheet writes it, with what stands in for it
    function fontList() {
      var HF = (P.theme || {}).fonts || {}, carried = (P.theme || {}).slide;
      var th = [{ k: (HF.title || {}).family, hint: "Headings" }, { k: (HF.reading || {}).family, hint: "Text" }].filter(function (x) { return x.k; }); if (carried && !th.some(function (x) { return x.k === carried; })) th.push({ k: carried, hint: "" });
      return { theme: th, dev: P.shell && P.shell.devFonts ? P.shell.devFonts() : [] };
    }
    function fontStack(k) { var HF = (P.theme || {}).fonts || {}, fallback = (HF.reading && HF.reading.fallback) || ""; return k ? '"' + String(k).replace(/["\\;]/g, "") + '", ' + fallback : ""; }
    function lookSections() {
      var fonts = fontList, stack = fontStack;
      var shadeOf = { strong: [4, "On white"], ink: [4.5, "On white"], deep: [4.5, "White words on it"] };
      function colourRow(k, label) {
        return { ctl: "colour", key: "colour." + k, label: label, mark: k !== "brand", id: "ed-c-" + k, def: function () {
          // the brand's default is the house's (a new theme's); a shade's is the one that follows the brand by contrast (step N4)
          var hc = (P.theme || {}).accent; if (k === "brand") return /^#[0-9A-Fa-f]{6}$/.test(hc || "") ? { hex: hc, words: "House colour" } : null;
          var c0 = eff(), d = P.brand && P.brand.colours ? P.brand.colours({ brand: c0.brand }) : null; return d && d[k] ? { hex: d[k], words: "Follows the brand" } : null;
        }, show: function () {
          var c = eff(), hex = c[k], own = E.values.colours && /^#[0-9A-Fa-f]{6}$/.test(E.values.colours.brand || ""), set = own && E.values.colours[k] && k !== "brand";
          var need = shadeOf[k], r = need ? (k === "deep" ? C.contrast("#FFFFFF", hex) : C.contrast(hex, "#FFFFFF")) : 0, ratio = r ? (Math.floor(r * 10) / 10).toFixed(1) + " : 1" : "";
          return { hex: hex, words: k === "brand" ? (own ? "This theme's own" : "From the settings") : set ? "Set by hand" : "Follows the brand",
            low: need && r < need[0] ? colon(T("Low contrast"), ratio) : "", hint: need ? colon(T(need[1]), ratio) : "" };
        } };
      }
      function sizeRow(k, label) { return { ctl: "num", key: "sizes." + k, label: label, unit: "pt", min: 6, max: 96, step: 1, dec: 1, mark: true, id: "ed-size-" + k }; }
      function tileNum(k, label, lo, hi) { return { ctl: "num", key: "tiles." + k, label: label, unit: "px", min: lo, max: hi, step: 1, dec: 0, mark: true, id: "ed-tile-" + k }; }
      function where(a) {
        return function () {
          var S = C.size(look()), q = E.doc.main.objs.filter(function (x) { return x.k === a && (a !== "logo" || !x.hide); })[0] || E.doc.main.objs.filter(function (x) { return x.k === a; })[0]; if (!q) return "";
          var cx = (q.x + q.w / 2) / S.w, cy = (q.y + q.h / 2) / S.h, v = cy < 1 / 3 ? "Top" : cy > 2 / 3 ? "Bottom" : "Middle", h = q.w > 0.6 * S.w ? "" : cx < 1 / 3 ? "left" : cx > 2 / 3 ? "right" : "centre";
          return h ? v + " " + h : v;
        };
      }
      return [followSec(),
        { id: "theme", title: "Theme", rows: [
          { ctl: "text", key: "name", label: "Name", max: 60, id: "ed-name" },
          { ctl: "text", key: "title", label: "Title", max: 80, id: "ed-title", hint: T("The name on the bar, on a cover and in a file's name"), place: function () { return (E.built || {}).product || ""; } },
          { ctl: "seg", key: "size", label: "Slide size", id: "ed-size", mark: true, opts: [["16:9", "16 : 9", IC.wide, "Wide"], ["4:3", "4 : 3", IC.square, "Standard"]] },
          { ctl: "switch", key: "default", words: "The default theme", id: "ed-default", hint: T("Every new slide wears it; it is the one in force") },
          { ctl: "button", key: "reset", label: "The build's settings", words: "Go back", confirm: "Yes, go back", icon: IC.undo, hint: T("Back to the build's settings"), id: "ed-reset", when: function () { return E.def; }, act: function () { flush().then(function () { return TH.reset(); }).then(null, function (e) { say(e && e.message || "Nothing was changed."); }); } }] },
        { id: "colours", title: "Colours", note: "The brand colour sets the other three by contrast, until you change one.", rows: [colourRow("brand", "Brand"), colourRow("strong", "Titles and figures"), colourRow("ink", "Small coloured text"), colourRow("deep", "Dark background")] },
        { id: "faces", title: "Fonts", note: "The house fonts are carried inside the page, so every device shows them.", rows: [
          { ctl: "font", key: "font.heading", label: "Headings", id: "ed-font-heading", mark: true, list: fonts, stack: stack }, { ctl: "font", key: "font.body", label: "Text", id: "ed-font-body", mark: true, list: fonts, stack: stack }] },
        { id: "sizes", title: "Text sizes", rows: [sizeRow("title", "Title"), sizeRow("subtitle", "Subtitle"), sizeRow("heading", "Heading"), sizeRow("body", "Body"), sizeRow("small", "Small")] },
        { id: "areas", title: "Areas and shapes", fold: true, note: "Drag an area on the slide to move it, pull an edge to size it. A logo is a box of its own.", rows: [
          { ctl: "place", key: "area.title", label: "Title", id: "ed-area-title", show: where("title") }, { ctl: "place", key: "area.subtitle", label: "Subtitle", id: "ed-area-subtitle", show: where("subtitle") },
          { ctl: "place", key: "area.num", label: "Page number", id: "ed-area-num", show: where("num") }, { ctl: "place", key: "area.logo", label: "Logo", id: "ed-area-logo", show: where("logo") }] },
        coreOn("text") ? ftSec() : null,
        { id: "tiles", title: "Tiles", fold: true, note: "They dress the tiles on a slide, never the app.", rows: [
          tileNum("r", "Tile corners", 0, 32), tileNum("box", "Box corners", 0, 32), tileNum("small", "Small corners", 0, 24),
          { ctl: "seg", key: "tiles.ends", label: "Controls", id: "ed-tile-ends", only: true, mark: true, opts: [["round", "Round ends", IC.round], ["box", "As boxes", IC.boxy]] },
          tileNum("ctl", "Control height", 20, 48),
          { ctl: "seg", key: "tiles.shadow", label: "Shadows", id: "ed-tile-shadow", mark: true, pics: { 0: fxIc("none"), 1: fxIc("drop") }, ground: smpGround, opts: [[0, "None"], [1, "House", null, "The house theme's shadow under a tile"]] },
          { ctl: "switch", key: "tiles.border", words: "A border round each tile", id: "ed-tile-border", mark: true }, tileNum("pad", "Padding", 0, 40), tileNum("gap", "Gap", 0, 48)] },
        // the one card Background (observations 469 and 471), with the main page's own row under it
        bgCard([{ ctl: "switch", key: "band", words: "Band behind the title", id: "ed-band", mark: true }])
      ];
    }
    function lookFoot() {
      var b = el("button", { type: "button", class: "tb", id: "ed-house" }, [icon(IC.undo), el("span", { text: "Back to the house look" })]);
      // the Look's own values as the theme follows them where nothing is set by hand (E.follows): the slide's shape (things in
      // proportion), the text sizes, the typefaces, tiles and band, the ground's colour (a picture stays, filling the slide), the shades
      // following the brand again; the brand colour and where things stand are kept
      b.addEventListener("click", function () { edit(function () {
        var FW = E.follows || house(), fl = FW.look || {}, hl = E.doc.look && E.doc.look.house, nl = {}; if ((E.doc.look || {}).fonts) slidesApart();
        setSize(C.look(FW).size); if (fl.size) nl.size = fl.size; if (fl.sizes) nl.sizes = copy(fl.sizes); if (hl) nl.house = 1; E.doc.look = nl;
        var hg = copy((FW.main || house().main).ground || { c: "white" }), gp = E.doc.main.ground && E.doc.main.ground.pic ? { fit: "fill", a: 0 } : null; delete hg.pic; if (gp) hg.pic = gp; E.doc.main.ground = hg;
        var ec = E.values.colours; if (ec && ec.brand && Object.keys(ec).some(function (k) { return k !== "brand"; })) { E.values.colours = { brand: ec.brand }; E.after.colours = true; } E.changed = true; }); apartSaid(); });
      b.title = T("Every value above follows the house's until you change it.");      // said on hover (step N3)
      return el("div", { class: "ed-pf" }, [b, el("p", { class: "pn-note pn-sr", text: "Every value above follows the house's until you change it." })]);
    }
    // ---- a thing chosen: its own sections, then its size and place (docs/plan-editor.md 5.4; step S5: the main page's own things).
    // The title and the subtitle: their words' look (Typography), their paragraph, their size and place, their box. The page number:
    // how it reads, where it starts, whether the cover counts, whether it shows; its words; its place. A logo box: its own file (upload
    // only, a file dropped on the box too; with none, an empty place); its place. A place for content and the
    // main area: their box (a place's own fill and border; the main area's, the tiles in it on a slide, over the Look's) and, for the
    // main area, the words of those tiles. A value set by hand is marked; its arrow gives back the value the thing follows where nothing
    // is set (E.follows: the house's, or the slides in use for a theme carried from them)
    function one1() { var l = chosen(); return l.length === 1 ? l[0] : null; }
    function isHead(q) { return !!q && (q.k === "title" || q.k === "subtitle"); }
    function isMain(q) { return !!q && q.k === "main"; }
    function tilesNow() { return Object.assign({}, C.tiles(), look().tiles || {}); }      // the slides' tiles as the Look has them
    function followOf(q) {                                            // the same thing as the theme follows it where nothing is set by hand
      if (q && q.sp && fromFile()) { var ff = ffOf(E.which); return ff ? ff.objs.filter(function (x) { return x.sp === q.sp; })[0] || null : null; }      // a file's thing: as its file has it (step S8)
      if (q && E.mode === "slide" && q.of === "theme") return themePart(q.id);      // a part of the theme on a slide: as the theme has it
      if (q && E.mode === "slide" && C.KINDS[q.k] && C.KINDS[q.k].fixed) return null;
      if (q && q.k === "shape") return { f: newF(q.p) };              // a shape: the look a new one starts with
      if (!q || !C.KINDS[q.k] || !C.KINDS[q.k].fixed) return null;
      var F = (E.follows && E.follows[E.which]) || house()[E.which] || {};
      return (F.objs || []).filter(function (x) { return x.k === q.k; })[0] || null;
    }
    function fWas(q, k) { var fo = followOf(q); return fo && fo.f ? fo.f[k] : undefined; }
    // a format's value where neither the thing nor what it follows sets it: as the canvas's renderer draws it. The main area's is what the
    // tiles in it wear where it sets nothing, since its format only dresses them (present.js, mainCss; the stage's sample tiles, mainLook):
    // the Look's tile corner and padding, the size a tile's words are drawn at (MAIN_PT, which mainCss scales from), the house's reading
    // font; their colour, fill, border, alignment and line height are the tiles' own ("" or none: as the tiles have it), and so is their
    // weight (weight(), 0). So whatever is typed differs from what shows, and is kept
    function fdef(q, k) {
      var L = look(), HF = (P.theme || {}).fonts || {}, hd = isHead(q);
      if (isMain(q)) {
        var tb = tilesNow();
        if (k === "pt") return MAIN_PT; if (k === "font") return (HF.reading || {}).family || "";
        if (k === "r") return tb.r; if (k === "pad") return Math.round(tb.pad / 96 * 100) / 100;
        if (k === "c" || k === "fill" || k === "ln" || k === "al") return "";
        if (k === "lh") return undefined; if (k === "ld") return "solid"; if (k === "lw") return 1;
        return 0;                                                    // letter space (normal), italic, underline, strikethrough
      }
      if (k === "op") return 100; if (k === "grad" || k === "bl") return ""; if (k === "dir") return "h";
      if (k === "fit") return q.k === "text" ? "grow" : "none";
      if (q.k === "shape") { if (k === "al") return "center"; if (k === "an") return "m"; if (k === "lh") return 1.15; }
      if (k === "pt") return q.k === "num" ? L.sizes.small : hd ? L.sizes[q.k] : L.sizes.body;
      if (k === "font") return ((L.fonts || {})[hd ? "heading" : "body"]) || (hd ? (HF.title || {}).family : (HF.reading || {}).family) || "";
      if (k === "c") return q.k === "title" ? "strong" : q.k === "subtitle" || q.k === "num" ? "grey" : "dark";
      if (k === "hl" || k === "fill" || k === "ln") return "none";
      if (k === "fw") return 400; if (k === "al") return "left"; if (k === "an") return hd || q.k === "num" ? "m" : "t"; if (k === "lh") return hd ? 1.12 : 1.2;
      if (k === "ld") return "solid"; if (k === "lw") return 1; if (k === "case" || k === "va") return "";
      return 0;                                                      // letter space, spaces before and after, corner, padding, italic, underline, strikethrough
    }
    function fv(q, k) { var a = q.f ? q.f[k] : undefined, b = fWas(q, k); return a != null ? a : b != null ? b : fdef(q, k); }
    function wOf(f) { return !f ? 0 : f.fw ? f.fw : f.b === 1 ? 700 : f.b === 0 ? 400 : 0; }     // a weight as the renderer draws it (bold is 700)
    function weight(q) { return wOf(q.f) || wFollow(q); }
    function wFollow(q) { return isMain(q) ? 0 : wOf((followOf(q) || {}).f) || 400; }      // the main area's tiles keep their own weights (0: none lit)
    // a value set: kept only where it differs from what the thing shows with it unset; undefined gives the value it follows back
    function fput(q, k, v) {
      var b = fWas(q, k), f = q.f = q.f || {};
      if (v === undefined) { if (b !== undefined) f[k] = b; else delete f[k]; }
      else if (b === undefined && v === fdef(q, k)) delete f[k];
      else f[k] = v;
      if (!Object.keys(f).length) delete q.f;
      // set for the whole text, a side, a line height and a room before or after are every paragraph's (step OP1: one brought in may say its own)
      if ((k === "al" || k === "lh" || k === "sb" || k === "sa") && Array.isArray(q.paras)) q.paras.forEach(function (p) { if (p.pf && k in p.pf) { delete p.pf[k]; if (!Object.keys(p.pf).length) delete p.pf; } });
    }
    function wput(q, v) { if (v === wFollow(q)) { fput(q, "fw", undefined); fput(q, "b", undefined); } else { q.f = q.f || {}; q.f.fw = v; delete q.f.b; } }
    function fback(q, k) {
      if (k === "fw" || k === "b") wput(q, wFollow(q));
      else if (k === "sup" || k === "sub") fput(q, "va", undefined);
      else if (k === "ld") { fput(q, "ln", undefined); fput(q, "ld", undefined); fput(q, "lw", undefined); }      // the border's style gives its colour and width back with it
      else fput(q, k, undefined);
    }
    function fchg(q, k) {
      if (k === "fw") return weight(q) !== wFollow(q);
      if (k === "b") return (weight(q) >= 600) !== (wFollow(q) >= 600);
      if (k === "sup" || k === "sub") return fchg(q, "va");
      if (k === "ld") return fchg(q, "ln") || fchg(q, "ld0");
      if (k === "ld0") k = "ld";
      var a = q.f ? q.f[k] : undefined, b = fWas(q, k); return a !== b && !(a == null && b == null);
    }
    // a colour: one of the theme's by its name (kept so, it follows the theme), a colour picked, or none
    function tokOf(hex) { var P0 = pal(), h = String(hex || "").toUpperCase(); if (P0.brand && P0.brand.toUpperCase() === h) return "brand"; for (var i = 0; i < TOKN.length; i++) if (P0[TOKN[i][0]] && P0[TOKN[i][0]].toUpperCase() === h) return TOKN[i][0]; return /^#[0-9A-F]{6}$/.test(h) ? h : ""; }
    function tokName(v) { var t = TOKN.filter(function (x) { return x[0] === v; })[0]; if (!t && /^#/.test(v || "")) t = TOKN.filter(function (x) { return x[0] === tokOf(v); })[0]; return t ? t[1] : "Your colour"; }      // a colour picked that is one of the theme's says its name
    // a fill's transparency (`fa`, as the old screen's ribbon had it) is set in the same Colours window, its Transparency: the circle shows
    // the colour over a checkerboard and says it under the pointer ("40% transparent"); the words stay the colour's name, on one line
    // THE ONE MAKER of a colour row (step AF-G, the audit's row 28): a slide's thing and a dashboard's tile hand only how their colour
    // is kept and named (`R`: key, val, unset, ink, name, fa, theme); how a colour is kept stays the place's (decision 3007)
    function colourRow(R, k, label, id, when) {
      var fa = R.fa(k);
      return { ctl: "colour", key: R.key(k), label: label, mark: true, id: id, when: when || null, alpha: fa, show: function () {
          var v = R.val(k); if (v === undefined) return {}; if (v === "" || v == null) return R.unset(k);
          var a = fa && v !== "none" ? fa() : 0;
          return { hex: R.ink(v, k), words: R.name(v, k), alpha: a, hint: a ? a + "% transparent" : "" };
        }, theme: R.theme || undefined };
    }
    // a slide's thing: one of the theme's colours by its name, a colour picked, or none (a function, never a `var`: the editor's
    // open() returns before this line is reached, so only what is declared as a function is there; step WF2)
    function colThing() { return { key: function (k) { return "f." + k; }, fa: function (k) { return k === "fill" ? function () { var q = one1(); return q ? +fv(q, "fa") || 0 : 0; } : null; },
      val: function (k) { var q = one1(); if (!q) return undefined; return wordsOn() && WK[k] ? wordsGet(q, k) || fv(q, k) : fv(q, k); },      // the words chosen while typed show their own colour
      unset: function (k) { return { hex: k === "fill" && !darkGround() ? C.ink("panel", pal()) : "", words: "As the tiles have it" }; },      // the main area's tiles keep their own (on a light ground they wear the theme's tile colour)
      ink: function (v) { return v === "none" ? "" : C.ink(v, pal()); }, name: function (v, k) { return v === "none" ? (k === "fill" ? "No fill" : "None") : tokName(v); },
      theme: function () { var P0 = pal(); return TOKN.slice(0, 7).filter(function (t) { return P0[t[0]]; }).map(function (t) { return [P0[t[0]], t[1]]; }); } }; }
    // the colours of the theme in hand, for a colour's row that names none of its own (a theme's own colours, a section's: step PN2d)
    function themeInks() { return colThing().theme(); }
    function colourRowO(k, label, id, when) { return colourRow(colThing(), k, label, id, when); }
    // a colour chosen in the Colours window: shown as it is chosen, one step of Undo, and Cancel gives it all back (as the Look's)
    function colourEdit(fn, o) {
      if (o.cancel) { var s0 = E.cSnap; E.cSnap = null; if (s0) restore(s0); return; }
      if (o.live && !E.cSnap) E.cSnap = snap();
      edit(fn, { held: !!E.cSnap, quiet: !!o.live });
      if (!o.live) { if (E.cSnap && !sameAs(E.cSnap, snap())) pushUndo(E.cSnap); E.cSnap = null; paintTop(); }
      if (E.panel) E.panel.paint();
    }
    // ---- fill and line (round step R11; the owner's observations 50 and 9b): a fill's kind (none, a colour or a gradient, a picture, a
    // texture, a pattern, the slide's ground), a gradient's stops on a bar, its angle and presets; a line's dash type, compound kind,
    // ends and joins, transparency and gradient; an arrowhead's size at each end. Rows of the one builder; the model is the canvas's
    function fkNow(q) {
      if (!q) return "";
      if (E.fkWant && E.fkWant.id === q.id) return E.fkWant.k;       // a picture chosen as the fill, its file still to come
      var k = q.f && q.f.fk; if (k) return k;
      var fl = fv(q, "fill"); return fl === "none" || !fl ? "none" : "solid";
    }
    function fkSet(q, v) {
      E.fkWant = null;
      if (v === "pic") { var have = q.f && q.f.fk === "pic" && q.f.fpic; if (!have) { E.fkWant = { id: q.id, k: "pic" }; if (E.panel) E.panel.paint(); return; } }
      edit(function () {
        var f = q.f = q.f || {}, col = fv(q, "fill"), was = f.fk; if (col === "none" || !col) col = "brand";
        ["fk", "fpic", "tex", "pat"].forEach(function (k) { if (k !== "fk" || v !== "pic") delete f[k]; });
        if (v === "none") { delete f.gs; delete f.ga; fput(q, "fill2", undefined); fput(q, "grad", undefined); fput(q, "fill", "none"); }
        else if (v === "solid") { fput(q, "fill", col); if (was === "pat") fput(q, "fill2", undefined); }
        else { delete f.gs; delete f.ga; delete f.grad; if (v !== "pat") delete f.fill2; f.fk = v; f.fill = col;
          if (v === "tex") f.tex = "paper"; if (v === "pat") { f.pat = "pct25"; if (!f.fill2 || f.fill2 === "none") f.fill2 = "white"; } }
        E.changed = true;
      });
    }
    function hexIn(c) { return C.ink(c, pal()) || ""; }
    function mixHex(a, b, k) { var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16), o = "#"; [16, 8, 0].forEach(function (s) { var v = Math.round((x >> s & 255) * k + (y >> s & 255) * (1 - k)); o += (v < 16 ? "0" : "") + v.toString(16); }); return o.toUpperCase(); }
    // a gradient's stops as the panel shows them (a fill's `gs`, a line's `lgs`), its colours written out; one of two colours still has its two
    function gstops(q, key) {
      var f = q.f || {};
      if (key === "lgs") { var lg = C.lstops(f); return (lg || [{ p: 0, c: fv(q, "ln") }, { p: 100, c: "white" }]).map(function (s) { return { p: s.p, c: hexIn(s.c) || hexIn("dark"), a: s.a || 0 }; }); }
      var g = C.stops(f), f2 = fv(q, "fill2");
      return (g || [{ p: 0, c: fv(q, "fill") }, { p: 100, c: f2 && f2 !== "none" ? f2 : "white" }]).map(function (s) { return { p: s.p, c: hexIn(s.c) || "#FFFFFF", a: s.a || 0 }; });
    }
    function gput(q, key, L) {
      var pairs = L.slice(0, 8).map(function (s) { return [s, { p: Math.round(Math.max(0, Math.min(100, +s.p || 0)) * 100) / 100, c: tokOf(s.c) || "white", a: Math.max(0, Math.min(100, Math.round(+s.a || 0))) }]; }).sort(function (a, b) { return a[1].p - b[1].p; });
      L = pairs.map(function (x) { return x[1]; }); L.forEach(function (s) { if (!s.a) delete s.a; }); gput.order = pairs.map(function (x) { return x[0]; });      // the stops as given, in their new order: the one chosen stays chosen
      var f = q.f = q.f || {};
      if (key === "lgs") { f.ln = L[0].c; f.lgs = L; return; }
      f.fill = L[0].c; f.fill2 = L[L.length - 1].c; f.gs = L; if (!f.grad) f.grad = "lin"; delete f.fk;
    }
    function gsCtx(q, key, part, v, o) {                           // the stops' own keys: "@sel" the stop chosen, "@p" its place, "@a" its transparency, "@c" its colour
      E.gsel = E.gsel || {}; var L = gstops(q, key), i = Math.max(0, Math.min(L.length - 1, E.gsel[key] || 0));
      if (v === undefined) return part === "sel" ? i : part === "p" ? L[i].p : part === "a" ? L[i].a : L[i].c;
      if (part === "sel") { E.gsel[key] = Math.max(0, Math.min(L.length - 1, +v || 0)); if (E.panel) E.panel.paint(); return; }
      var s = L[i], put = function () { if (part === "p") s.p = +v; else if (part === "a") s.a = +v; else { s.c = v; if (o && o.alpha != null) s.a = +o.alpha; } gput(q, key, L); E.gsel[key] = Math.max(0, gput.order.indexOf(s)); E.changed = true; };
      if (part === "c") colourEdit(put, o || {}); else { edit(put, { burst: true, quiet: !!(o && o.live) }); if (o && o.live && E.panel) E.panel.paint(); }
    }
    // a gradient's presets, made from the fill's own colour (and the theme's brand), drawn as they lie
    // (a ground in hand as `E.gIn`, the card Background's, has its own five: `bgPresets`; the band's are those, decision 5420)
    function gpresets(q) {
      if (E.gIn) return bgPresets(q);
      var c = hexIn(fv(q, "fill")) || hexIn("brand") || hexIn("dark"), W = "#FFFFFF", K = hexIn("dark") || c;
      return [["fade", "Fade out", [{ p: 0, c: c }, { p: 100, c: c, a: 100 }]], ["light", "Light", [{ p: 0, c: mixHex(c, W, 0.35) }, { p: 100, c: c }]], ["deep", "Deep", [{ p: 0, c: c }, { p: 100, c: mixHex(c, K, 0.45) }]],
        ["band", "Band", [{ p: 0, c: c }, { p: 50, c: mixHex(c, W, 0.2) }, { p: 100, c: c }]], ["sheen", "Sheen", [{ p: 0, c: mixHex(c, W, 0.45) }, { p: 45, c: c }, { p: 100, c: mixHex(c, K, 0.6) }]],
        ["theme", "The theme's", [{ p: 0, c: hexIn("brand") || c }, { p: 100, c: hexIn("strong") || c }]]];
    }
    function gcss(L, ang) { return "linear-gradient(" + (ang == null ? 90 : ang) + "deg," + L.map(function (s) { var m = s.c.slice(1).match(/../g).map(function (h) { return parseInt(h, 16); }); return "rgba(" + m.join(",") + "," + (1 - (s.a || 0) / 100) + ") " + s.p + "%"; }).join(",") + ")"; }
    // a line's dash, compound kind, ends and join, drawn as they lie
    function lineIc(o) { return function () { var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 40 16"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "ed-lic" + (o.acc ? " ed-ldr" : ""));
      var L = o.rows || [[8, o.w || 3]]; L.forEach(function (b) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", o.d || (b[2] ? "M1 " : "M4 ") + b[0] + (b[2] ? "H39" : "H36")); p.setAttribute("fill", "none"); p.setAttribute("stroke-width", String(b[1])); if (!o.acc) p.setAttribute("class", "on");
        if (o.dash || b[2]) p.setAttribute("stroke-dasharray", o.dash || b[2]); p.setAttribute("stroke-linecap", o.cap || "butt"); if (o.join) p.setAttribute("stroke-linejoin", o.join); s.appendChild(p); });
      if (o.ticks) [10, 30].forEach(function (x) { var t = document.createElementNS(NS, "path"); t.setAttribute("d", "M" + x + " 1V15"); t.setAttribute("class", "tick"); s.appendChild(t); });      // where a line's ends stand, so a cap shows past them
      return s; }; }
    // a line's kinds and dash types where a pane wears the new form (step PN2b, point F573): one line as wide as the tile's chip lets it (40), so that a dash is told
    // from a dot and from a solid line at a glance. A dash type is its own marks and gaps, all by one scale (two for each of its units), as many whole marks as fit and
    // none cut short, in the middle of the chip: so round dots stand close and dots apart, and long dashes never end in what reads as a dot
    function dashPics() { return { solid: lineIc({ acc: 1, d: "M1 8H39", w: 2.5 }), dash: lineIc({ acc: 1, d: "M1 8H39", w: 2.5, dash: "10 4" }), dot: lineIc({ acc: 1, d: "M2 8H39", w: 3, dash: "0 7", cap: "round" }) }; }
    function dashMarks(D) {
      var u = 2, x = 0, marks = [], i = 0; while (x + D[i] * u <= 38) { marks.push([x, D[i] * u]); x += (D[i] + D[i + 1]) * u; i = (i + 2) % D.length; }
      var last = marks[marks.length - 1], from = (40 - last[0] - last[1]) / 2; return marks.map(function (m) { return "M" + (from + m[0]) + " 8h" + m[1]; }).join("");
    }
    function dashTypes() { var out = { "": lineIc({ rows: [[4, 2.5, "10 4"], [12, 2.5, "2.5 4"]] }) }; Object.keys(C.DASHES).forEach(function (d) { out[d] = lineIc({ d: dashMarks(C.DASHES[d]), w: 2.5 }); }); return out; }
    function headSizeIc(z, start) { return function () { var d = C.geom("line", 26, 0.001, start ? { a1: "tri", lw: 1.2, z1: z } : { a2: "tri", lw: 1.2, z2: z }), s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "-6 -10 38 20"); s.setAttribute("aria-hidden", "true"); d.forEach(function (x) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", x[0]); if (x[3] === "head") p.setAttribute("class", "hd"); s.appendChild(p); }); return s; }; }
    function texIc(t) { return function () { var q = one1(), tint = q ? hexIn(fv(q, "fill")) : ""; return el("span", { class: "pn-fill ed-tex", style: "background-image:url(" + C.texture(t, tint).url + ")" }); }; }
    function patIc(p) { return function () { var q = one1(), fg = (q && hexIn(fv(q, "fill"))) || hexIn("dark"), bg = (q && hexIn(fv(q, "fill2"))) || "#FFFFFF", t = C.patternTile(p, fg, bg), id = "ed-pt" + (++GN);
      var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "ed-ptn"); s.innerHTML = '<defs><pattern id="' + id + '" patternUnits="userSpaceOnUse" width="' + t.w * 1.5 + '" height="' + t.h * 1.5 + '"><g transform="scale(1.5)">' + t.svg + '</g></pattern></defs><rect x="2" y="2" width="20" height="20" rx="3" fill="url(#' + id + ')"/>'; return s; }; }
    // the picture that fills a shape: a slide's own kept inside the slide, a theme's among its pictures (by its place)
    function fillPicRow() {
      return { ctl: "file", make: "pic", where: biWhere, key: "f.fpic", label: "Picture", wide: true, id: "ed-o-fpic", accept: P.pictures.ACCEPT, empty: { words: "Drop a picture here to fill the shape, or choose one.", button: "Choose…" }, when: function () { return fkNow(one1()) === "pic"; },
        show: function () { var x = one1(), fp = x && x.f && x.f.fk === "pic" ? x.f.fpic || {} : null; if (!fp) return null; var src = typeof fp.src === "string" ? fp.src : (spicsOf(E.rec)[fp.p] || {}).src; if (!src) return null; var svg = /^data:image\/svg/.test(src); return { name: typeof fp.p === "number" ? (spicsOf(E.rec)[fp.p] || {}).name || T("Picture") : T("Picture"), src: src, meta: sizeWords(src, svg) }; },
        take: function (file) { var x = one1(); if (!x) return Promise.resolve();
          var put = function (fp) { E.fkWant = null; edit(function () { var f = x.f = x.f || {}, col = fv(x, "fill"); ["gs", "ga", "grad", "tex", "pat", "fill2"].forEach(function (k) { delete f[k]; }); if (!col || col === "none") f.fill = "white"; f.fk = "pic"; f.fpic = fp; E.changed = true; }); say("The picture fills the shape."); };
          if (E.mode === "slide") return P.pictures.take(file, "slide").then(function (g) { put({ src: g.src, w0: g.w, h0: g.h }); });
          return P.pictures.take(file, "theme").then(function (g) { var slot = picSlot(g, null); E.rec = slot.rec; E.filesDirty = true; E.after.files = true; put({ p: slot.at }); }); },
        remove: function () { var x = one1(); if (x) fkSet(x, "solid"); } };
    }
    // its tile's size: the picture's own at 96 to the inch (a theme's kept size; a slide's measured once)
    function picTile(q, on) {
      var fp = q.f && q.f.fpic; if (!fp) return;
      if (!on) { edit(function () { delete fp.tile; delete fp.tw; delete fp.th; delete fp.w0; delete fp.h0; E.changed = true; }); return; }
      var go = function (w, h) { edit(function () { fp.tile = 1; fp.tw = Math.max(0.1, Math.min(20, Math.round(w / 96 * 100) / 100)); fp.th = Math.max(0.1, Math.min(20, Math.round(h / 96 * 100) / 100)); delete fp.w0; delete fp.h0; E.changed = true; }); };
      if (typeof fp.p === "number") { var g = spicsOf(E.rec)[fp.p] || {}; go(g.w || 96, g.h || 96); return; }
      var im = new Image(); im.onload = function () { go(im.naturalWidth || 96, im.naturalHeight || 96); }; im.onerror = function () { go(96, 96); }; im.src = fp.src;
    }
    // ---- styles of words (round step R13; the owner's observation 52): the theme's text styles and the decorative word styles, each
    // a tile drawn as it dresses the words, one click on the chosen text (the canvas's rules `textStyle`, `wordStyle`, `styled`)
    function facesNow() { var L = look(), HF = (P.theme || {}).fonts || {}; return { head: (L.fonts && L.fonts.heading) || (HF.title || {}).family || "", body: (L.fonts && L.fonts.body) || (HF.reading || {}).family || "" }; }
    function cssStr(o) { return Object.keys(o || {}).map(function (x) { return x.replace(/^webkit(?=[A-Z])/, "Webkit").replace(/[A-Z]/g, function (m) { return "-" + m.toLowerCase(); }) + ":" + o[x]; }).join(";"); }
    function tsIc(name) { return function () { var L = look(), v = C.textStyle(name, L, facesNow()) || {}, top = (L.sizes && L.sizes.title) || 28, px0 = Math.max(10, Math.min(21, 10 + (v.pt || 12) / top * 11));
      return glyph("Aa", "font-size:" + px0 + "px;font-weight:" + (v.fw || 400) + (v.i ? ";font-style:italic" : "") + (v.font ? ";font-family:'" + String(v.font).replace(/['\\;]/g, "") + "'" : "") + ";color:" + (hexIn(v.c) || "inherit") + (v.ls ? ";letter-spacing:.5px" : ""))(); }; }
    function wsIc(name) { return function () { var v = Object.assign({ c: "dark", fw: 700 }, C.wordStyle(name) || {}), W = C.wordCss(v, hexIn, 0.75);
      var g = glyph("A", "font-size:20px;line-height:1;font-weight:" + v.fw + ";color:" + (hexIn(v.c) || "inherit") + ";" + cssStr(W.box) + ";" + cssStr(W.para))(); return g; }; }
    // the ground a style's or an effect's sample is drawn for (step PN1b): the samples wear the colours of the theme's light face (the palette's) and a shadow is dark, so they are made for a
    // light ground: the slide's own where it is light, else white (a dark slide, a dashboard's tile). A pane of the new form shows them on it where the app's face is dark
    function smpGround() { var c = C.ink(groundNow().c, pal()); return { c: c && !darkGround() ? c : pal().white, dark: false }; }
    function styleIs(q, kind, name) {
      if (!q) return false; var f = q.f || {}, v = kind === "word" ? C.wordStyle(name) : C.textStyle(name, look(), facesNow()); if (!v) return false;
      var keys = kind === "word" ? C.WS_KEYS : C.TS_KEYS; if (kind === "word" && name === "plain") return keys.every(function (x) { return f[x] == null; });
      return Object.keys(v).every(function (x) { return JSON.stringify(f[x]) === JSON.stringify(v[x]); }) && keys.every(function (x) { return v[x] != null || f[x] == null; });
    }
    function styleSet(kind, name) {
      var list = chosen().filter(function (x) { return x.k === "text" || x.k === "shape" || isHead(x); }); if (!list.length) return;
      edit(function () { list.forEach(function (x) { var f = C.styled(x.f, kind, name, look(), facesNow()); if (Object.keys(f).length) x.f = f; else delete x.f; grow(x); }); E.changed = true; });
      say(kind === "word" ? "The word style is on." : "The text style is on.");
    }
    // a text's four insets, left, top, right, bottom, in inches: its own, else its padding on every side, else as the renderer insets it
    function insNow(q) { var f = q.f || {}; return f.pad != null ? [f.pad, f.pad, f.pad, f.pad] : Array.isArray(f.ins) && f.ins.length === 4 ? f.ins.slice() : [0.1, 0.05, 0.1, 0.05]; }      // a padding set by hand stands before them, as the renderer and the file read it
    // the scale in per cent, counted from the size what is chosen had when it was chosen (round step R13)
    // (a size changed any other way, a drag or words that grow, counts afresh from there)
    function scBase(list) { var id = list.map(function (x) { return x.id; }).join(","), b = list.length === 1 ? list[0] : bbox(list), S = E.scB;
      if (!S || S.id !== id || Math.abs(b.w - S.cw) > 0.011 || Math.abs(b.h - S.ch) > 0.011) S = E.scB = { id: id, w: b.w || 1, h: b.h || 1, cw: b.w, ch: b.h }; return S; }
    function row(k, q) {                                              // one row of a thing's words, paragraph or box, by the format's name
      var hb = function () { var x = one1(); return !!x && fv(x, "ln") !== "none" && fv(x, "ln") !== ""; };      // a border of its own: its colour and width
      var R = {
        font: { ctl: "font", key: "f.font", label: "Family", id: "ed-o-font", mark: true, list: fontList, stack: fontStack },
        pt: { ctl: "num", key: "f.pt", label: "Size", unit: "pt", min: 6, max: q && (q.k === "text" || q.k === "shape") ? C.WORD_PT : 96, step: 1, dec: 1, mark: true, id: "ed-o-pt", under: function () { var d = ptDrawn(); return d ? T("Drawn at") + " " + d + " pt" : ""; }, say: function (c) { var d = ptDrawn(); return d ? c.get("f.pt") + ", " + T("drawn at") + " " + d + " pt" : ""; } },
        fw: { ctl: "seg", key: "f.fw", label: "Weight", only: true, mark: true, id: "ed-o-fw", opts: [[300, "Light text"], [400, "Regular text"], [500, "Medium text"], [600, "Semibold text"], [700, "Bold text"]].map(function (w) { return [w[0], w[1], glyph("Aa", "font-weight:" + w[0])]; }), short: { 300: "Light\u2060", 400: "Regular", 500: "Medium", 600: "Semibold", 700: "Bold" } },      // `short`: the word under its tile where a pane wears the new form (step PN1b); the row's own word is said on hover
        style: { ctl: "flags", key: "f.style", label: "Style", mark: true, id: "ed-o-style", opts: [["f.b", "Bold", IC.bold], ["f.i", "Italic", IC.italic], ["f.u", "Underline", IC.under], ["f.s", "Strikethrough", IC.strike]].concat(isMain(q) || (q && q.k === "shape") ? [] : [["f.sup", "Superscript", IC.sup], ["f.sub", "Subscript", IC.sub]]), short: { "f.s": "Strike" } },      // the main area's tiles are never raised or lowered, nor a shape's own words (plain lines)
        c: colourRowO("c", "Colour", "ed-o-c"), hl: colourRowO("hl", "Highlight", "ed-o-hl"),
        "case": { ctl: "seg", key: "f.case", label: "Case", mark: true, id: "ed-o-case", opts: [["", "As typed"], ["title", "Each word capitalised", glyph("Aa"), null, true], ["upper", "Capitals", glyph("AA"), null, true]], short: { title: "Each word" }, pics: { "": glyph("ab") } },      // `pics`: the drawing over a word that had none
        al: { ctl: "seg", key: "f.al", label: "Align", only: true, mark: true, id: "ed-o-al", opts: [["left", "Align left", IC.al], ["center", "Centre", IC.ac], ["right", "Align right", IC.ar]].concat(q.k === "num" ? [] : [["justify", "Justify", IC.aj]]), short: { left: "Left\u2060", right: "Right" } },
        an: { ctl: "seg", key: "f.an", label: "Vertical", only: true, mark: true, id: "ed-o-an", opts: [["t", "Top", IC.at], ["m", "Middle", IC.am], ["b", "Bottom", IC.ab]] },
        lh: { ctl: "num", key: "f.lh", label: "Line height", unit: "×", min: 0.7, max: 3, step: 0.05, dec: 2, mark: true, id: "ed-o-lh", place: isMain(q) ? "Auto" : null, start: 1.2 },      // the main area's tiles keep their own line heights: "Auto"
        ls: { ctl: "num", key: "f.ls", label: "Letter space", unit: "pt", min: -5, max: 20, step: 0.5, dec: 1, mark: true, id: "ed-o-ls" },
        sb: { ctl: "num", key: "f.sb", label: "Space before", unit: "pt", min: 0, max: 72, step: 1, dec: 0, mark: true, id: "ed-o-sb" },
        sa: { ctl: "num", key: "f.sa", label: "Space after", unit: "pt", min: 0, max: 72, step: 1, dec: 0, mark: true, id: "ed-o-sa" },
        fill: colourRowO("fill", "Fill", "ed-o-fill"),
        ld: { ctl: "seg", key: "f.ld", label: "Border", tiles: true, mark: true, id: "ed-o-ld", pics: dashPics(), opts: [["none", "None", IC.none, "No border"], ["solid", "Solid", IC.solid], ["dash", "Dashed", IC.dash], ["dot", "Dotted", IC.dot]] },
        ln: colourRowO("ln", "Border colour", "ed-o-ln", hb),
        lw: { ctl: "num", key: "f.lw", label: "Border width", unit: "pt", min: 0.25, max: 12, step: 0.25, dec: 2, mark: true, id: "ed-o-lw", when: hb },
        // corners as tiles drawn with that corner (round step R3), the exact figure under them
        rk: { ctl: "seg", key: "f.r", dkey: "f.rk", label: "Corners", tiles: true, say: false, id: "ed-o-rk", opts: [[0, "Square", cornerIc(0)], [8, "Soft", cornerIc(3.5)], [16, "Round", cornerIc(6.5)], [40, "Pill", cornerIc(9)]] },
        r: { ctl: "num", key: "f.r", label: "Corner", unit: "px", min: 0, max: 40, step: 1, dec: 0, mark: true, id: "ed-o-r" },
        pad: { ctl: "num", key: "f.pad", label: "Padding", unit: "px", min: 0, max: 96, step: 1, dec: 0, mark: true, id: "ed-o-pad" },
        // step S6: a shape's, a text's and a picture's own
        // a gradient: a shape and a text box draw it from the middle too; the title, the subtitle, the main area and a place for content
        // (the old screen's areas, whose ribbon had a gradient down) draw it down, once they have a fill
        grad: { ctl: "seg", key: "f.grad", label: "Gradient", tiles: true, cols: q && q.k === "shape" ? 3 : null, mark: true, id: "ed-o-grad", short: { "": "Solid\u2060", rect: "Rectangular\u2060" }, when: q && (q.k === "shape" || q.k === "text") ? null : function () { var x = one1(), v = x ? fv(x, "fill") : ""; return !!v && v !== "none"; },
          opts: [["", "Solid", fillIc("")], ["lin", "Linear", fillIc("lin")]].concat(q && (q.k === "shape" || q.k === "text") ? [["rad", "Radial", fillIc("rad")]] : []).concat(q && q.k === "shape" ? [["rect", "Rectangular", fillIc("rect")], ["path", "Path", fillIc("path"), "From the middle, along the shape's outline (drawn as rectangular on the page)"]] : []) },
        fill2: colourRowO("fill2", "Second colour", "ed-o-fill2", function () { var x = one1(); return !!x && !!fv(x, "fill2") && fv(x, "fill2") !== "none"; }),
        op: { ctl: "slider", key: "f.op", label: "Opacity", min: 0, max: 100, step: 5, unit: "%", mark: true, id: "ed-o-op" },
        fit: { ctl: "seg", key: "f.fit", label: "Fit text", tiles: true, cols: 3, mark: true, id: "ed-o-fit", opts: [["none", "As typed", C.IC.none, "Words as they are"], ["shrink", "Shrink text", C.IC.shrinkt, "Shrink the words to fit"], ["grow", "Grow box", C.IC.growb, "Grow the box to the words"]] },
        dir: { ctl: "seg", key: "f.dir", label: "Direction", tiles: true, cols: 4, mark: true, id: "ed-o-dir", opts: [["h", "Across", C.IC.h, "Left to right"], ["v90", "Downward", C.IC.v90, "Top to bottom"], ["v270", "Upward", C.IC.v270, "Bottom to top"], ["stk", "Stacked", glyph("AB", "writing-mode:vertical-rl;text-orientation:upright;font-size:.62em;line-height:1;letter-spacing:-.5px"), "Letters one under another"]], short: { h: "Across\u2060" } },
        // round step R13 (the owner's observations 50 and 52): the text box's options, columns, the letters' own fill, outline and
        // effects, and the two galleries of styles, each drawn as it dresses the words
        tstyle: { ctl: "seg", tiles: true, key: "ts.text", label: "Text styles", say: false, id: "ed-o-tstyle", cols: 3, ground: smpGround, opts: C.TEXT_STYLES.map(function (t) { return [t[0], t[1], tsIc(t[0])]; }),
          on: function (ctx, v) { return styleIs(one1(), "text", v); }, act: function (ctx, v) { styleSet("text", v); } },
        wstyle: { ctl: "seg", tiles: true, key: "ts.word", label: "Word styles", say: false, id: "ed-o-wstyle", cols: 4, ground: smpGround, opts: C.WORD_STYLES.map(function (t) { return [t[0], t[1], wsIc(t[0])]; }),
          on: function (ctx, v) { return styleIs(one1(), "word", v); }, act: function (ctx, v) { styleSet("word", v); } },
        insLR: { ctl: "pair", label: "Left, right", keys: ["ins.l", "ins.r"], letters: ["L", "R"], names: ["Left inset", "Right inset"], unit: "in", min: 0, max: 1, step: 0.05, dec: 2, id: "ed-o-inslr" },
        insTB: { ctl: "pair", label: "Top, bottom", keys: ["ins.t", "ins.b"], letters: ["T", "B"], names: ["Top inset", "Bottom inset"], unit: "in", min: 0, max: 1, step: 0.05, dec: 2, id: "ed-o-instb" },
        wrap: { ctl: "switch", key: "f.wrapon", words: "Wrap text in the box", id: "ed-o-wrap" },
        warp: { ctl: "seg", tiles: true, key: "f.warp", label: "Follows", cols: 4, mark: true, id: "ed-o-warp", opts: [["", "Straight", ["M4 12h16"], "Words on a straight line"], ["arch", "Arch", ["M4 17a8 8 0 0 1 16 0"], "Words over an arch"], ["archdn", "Arch under", ["M4 7a8 8 0 0 0 16 0"], "Words under an arch"], ["circle", "Circle", ["M12 4a8 8 0 1 1 0 16a8 8 0 1 1 0-16"], "Words all round"]] },      // words on a curve (round step R6d: PORTAL.canvas.curve)
        cols: { ctl: "num", key: "f.cols", label: "Columns", min: 1, max: 6, step: 1, dec: 0, id: "ed-o-cols" },
        cgap: { ctl: "num", key: "f.cgap", label: "Between columns", unit: "in", min: 0, max: 2, step: 0.05, dec: 2, mark: true, id: "ed-o-cgap", start: 0.3, when: function () { var x = one1(); return !!x && (x.f && x.f.cols) >= 2; } },
        tfk: { ctl: "seg", tiles: true, key: "f.tfk", label: "Letters", cols: 3, mark: true, id: "ed-o-tfk", short: { "": "Solid\u2060" }, opts: [["", "Solid", glyph("A", "font-size:20px;line-height:1;font-weight:700")], ["grad", "Gradient", glyph("A", "font-size:20px;line-height:1;font-weight:700;background:linear-gradient(180deg,currentColor 20%,rgba(128,128,128,.35));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent")], ["none", "Hollow", glyph("A", "font-size:20px;line-height:1;font-weight:700;-webkit-text-fill-color:transparent;-webkit-text-stroke:1px currentColor")]] },
        tc2: colourRowO("tc2", "Second colour", "ed-o-tc2", function () { var x = one1(); return !!x && !!x.f && x.f.tfk === "grad"; }),
        tga: { ctl: "num", key: "f.tga", label: "Angle", unit: "°", min: 0, max: 359, step: 15, dec: 0, mark: true, id: "ed-o-tga", start: 90, when: function () { var x = one1(); return !!x && !!x.f && x.f.tfk === "grad"; } },
        tlnon: { ctl: "switch", key: "f.tlnon", words: "Outline the letters", id: "ed-o-tlnon" },
        tln: colourRowO("tln", "Outline colour", "ed-o-tln", function () { var x = one1(); return !!x && !!x.f && !!x.f.tln; }),
        tlw: { ctl: "num", key: "f.tlw", label: "Outline width", unit: "pt", min: 0.25, max: 6, step: 0.25, dec: 2, mark: true, id: "ed-o-tlw", start: 1, when: function () { var x = one1(); return !!x && !!x.f && !!x.f.tln; } },
        tfx: { ctl: "seg", tiles: true, key: "tfx.kinds", label: "On the words", say: false, id: "ed-o-tfx", cols: 4, ground: smpGround, opts: [["none", "None", fxIc("none")], ["drop", "Shadow", fxIc("drop"), "A shadow under the letters"], ["glow", "Glow", fxIc("glow"), "A glow round the letters"], ["refl", "Reflection", fxIc("refl"), "The words reflected under them"]],
          on: function (ctx, v) { var x = one1(), l = (x && x.f && x.f.tfx) || []; return v === "none" ? !l.length : l.some(function (e) { return e.t === v; }); },
          act: function (ctx, v) { var x = one1(); if (!x) return; edit(function () { var f = x.f = x.f || {}, l = (f.tfx || []).slice(); if (v === "none") l = []; else if (l.some(function (e) { return e.t === v; })) l = l.filter(function (e) { return e.t !== v; }); else l.push(Object.assign({ t: v }, TFXD[v])); if (l.length) f.tfx = l; else delete f.tfx; if (!Object.keys(f).length) delete x.f; E.changed = true; }); } },
        bl: { ctl: "seg", key: "f.bl", label: "Blend mode", tiles: true, cols: 3, mark: true, id: "ed-o-bl", opts: BLENDS.map(function (b) { return [b[0], b[1], blendIc(b[0])]; }) },
        lnc: colourRowO("ln", "Colour", "ed-o-lnc"),
        lwl: { ctl: "num", key: "f.lw", label: "Width", unit: "pt", min: 0.25, max: 12, step: 0.25, dec: 2, mark: true, id: "ed-o-lwl" },
        ldl: { ctl: "seg", key: "f.ld", label: "Dash", tiles: true, cols: 3, mark: true, id: "ed-o-ldl", pics: dashPics(), opts: [["solid", "Solid", IC.solid], ["dash", "Dashed", IC.dash], ["dot", "Dotted", IC.dot]] },
        // dashes that flow the way the line leads, or back (plan step SH9; the owner's observation 172, idea 11): a dashed or dotted line's, on the mover's clock;
        // a dashboard's connector too, on its dashboard's one mover (decision 3211)
        fll: { ctl: "seg", key: "f.fl", label: "Dashes", only: true, mark: true, id: "ed-o-fll", when: function () { var x = one1(); return coreOn("motion") && !!x && !!x.f && (x.f.ld === "dash" || x.f.ld === "dot"); }, opts: [[0, "Still", IC.none, "The dashes stand still"], [1, "Flow along", headIc("tri", false), "The dashes flow the way the line leads"], [-1, "Flow back", headIc("tri", true), "The dashes flow back towards its start"]] },
        a1: { ctl: "seg", key: "a1", label: "Start", only: true, mark: true, id: "ed-o-a1", opts: (C.HEADS || []).map(function (h) { return [h[0], h[1], headIc(h[0], true)]; }), short: headShort() },
        a2: { ctl: "seg", key: "a2", label: "End", only: true, mark: true, id: "ed-o-a2", opts: (C.HEADS || []).map(function (h) { return [h[0], h[1], headIc(h[0], false)]; }), short: headShort() },
        list: { ctl: "seg", key: "list", label: "Bullets", only: true, id: "ed-o-list", opts: [["", "No list", IC.none], ["b", "Bullets", C.IC.bullet], ["n", "Numbers", C.IC.number]] },
        ind: { ctl: "acts", key: "ind", label: "Indent", id: "ed-o-ind", opts: [["out", "Decrease the indent", C.IC.indout], ["in", "Increase the indent", C.IC.indin]], short: { out: "Less", "in": "More" }, act: function (ctx, k) { level(k === "in" ? 1 : -1, one1()); }, off: function (ctx, k) { var x = one1(); if (!x) return true; var M = textModel(x), R = paraRange(M), b = M.pr.slice(R[0], R[1] + 1).filter(function (p) { return p.r === "b"; }); if (b.length) return k === "out" ? b.every(function (p) { return !p.lv; }) : b.every(function (p) { return (p.lv || 0) >= 4; }); var v = (x.f && x.f.ind) || 0; return k === "out" ? v <= 0 : v >= 4; } },
        pfit: { ctl: "seg", key: "pfit", label: "Fit", tiles: true, cols: 3, id: "ed-o-pfit", mark: true, opts: [["fill", "Fill", IC.fill, "Fill: covers its frame, what is beyond it is cut"], ["fit", "Fit", IC.fit, "Fit: whole, inside its frame"], ["crop", "Crop", IC.crop, "Crop: the part you choose"]] },
        crop: { ctl: "button", key: "crop", label: "On the slide", id: "ed-o-crop", icon: IC.crop, hint: T("Crop on the slide"), words: function () { return E.crop ? "Done" : "Crop"; }, act: function () { var x = one1(); if (E.crop) cropEnd(); else cropStart(x); } },
        alt: { ctl: "text", key: "alt", label: "Alt text", max: 200, id: "ed-o-alt", place: function () { return T("What the picture shows"); } },
        // an icon's own (step S11c): which (changed in the one picker, which opens on its settings), its weight, whether it moves and when
        icon: { ctl: "button", key: "ic", label: "Icon", id: "ed-o-icon", words: function () { var x = one1(); return x ? (P.icons && P.icons.label(x.ic)) || x.ic : ""; }, icon: function () { var x = one1(); var ps = x && P.icons ? P.icons.paths(x.ic) : []; return ps.length ? ps : IC.star; },
          act: function (ctx, b) { var x = one1(); if (x) iconPick(x.id, b); } },
        form: { ctl: "button", key: "form", label: "Form", id: "ed-o-form", words: function () { var x = one1(), nm = x ? shapeName(x.p) : ""; return x && nm === x.p && C.PRESETS.indexOf(x.p) < 0 ? "As your file has it" : nm; }, icon: IC.shape,
          act: function (ctx, b) { formGal(b); } },
        pts: { ctl: "button", key: "pts", label: "Points", id: "ed-o-pts", icon: IC.pencil, words: function () { return E.pts ? "Done" : "Edit"; }, when: function () { return ptsCan(one1()); },
          act: function () { if (E.pts) ptsEnd(); else ptsStart(); } },
        iw: { ctl: "slider", key: "iw", label: "Weight", min: 0.5, max: 3, step: 0.25, dec: 2, id: "ed-o-iw" },
        motion: { ctl: "seg", key: "motion", label: "Animation", only: true, id: "ed-o-motion", opts: [["static", "Static", ["M5 12h14"]], ["animated", "Animated", ["M3 12c3-6 6 6 9 0s6 6 9 0"]]] },
        play: { ctl: "seg", key: "play", label: "Plays", only: true, id: "ed-o-play", when: function () { var x = one1(); return !!x && x.motion === "animated"; }, opts: [["loop", "Always", ["M17 2l4 4-4 4", "M3 11V9a3 3 0 0 1 3-3h15", "M7 22l-4-4 4-4", "M21 13v2a3 3 0 0 1-3 3H3"]], ["hover", "On hover", ["M9 9l10.5 4-4.5 1.5L13.5 19z", "M4 4h.01", "M8 3h.01", "M3 8h.01"]]] },
        // round step R11: fill and line
        fk: { ctl: "seg", key: "f.fk", label: "Fill", tiles: true, cols: 3, id: "ed-o-fk", opts: [["none", "None", IC.none, "No fill"], ["solid", "Colour", fillIc(""), "A colour or a gradient"], ["pic", "Picture", IC.pic, "A picture of your own"], ["tex", "Texture", function () { return el("span", { class: "pn-fill ed-tex", style: "background-image:url(" + C.texture("linen", hexIn("grey")).url + ")" }); }],
          ["pat", "Pattern", patIc("smCheck")], ["bg", "Slide", fillIc("bg"), "The slide's own background, as if the shape let it through"]] },
        ga: { ctl: "num", key: "f.ga", label: "Angle", unit: "°", min: 0, max: 359, step: 15, dec: 0, id: "ed-o-ga", when: function () { var x = one1(); return !!x && fkNow(x) === "solid" && (fv(x, "grad") || "lin") === "lin" && !!fv(x, "fill2") && fv(x, "fill2") !== "none"; } },
        gpre: { ctl: "seg", key: "gpre", label: "Presets", tiles: true, cols: E.gIn ? 5 : 6, small: true, id: "ed-o-gpre", say: false, when: function () { var x = one1(); return !!x && fkNow(x) === "solid" && !!fv(x, "fill2") && fv(x, "fill2") !== "none"; },
          opts: (E.gIn ? [["house", E.hero ? "The house's" : "The theme's"]] : [["fade", "Fade out"]]).concat([["light", "Light"], ["deep", "Deep"], ["band", "Band"], ["sheen", "Sheen"]], E.gIn ? [] : [["theme", "The theme's"]]).map(function (n0, i) { return [n0[0], n0[1], function () { var x = one1(); return el("span", { class: "pn-fill ed-gp", style: "background:" + (x ? gcss(gpresets(x)[i][2], 0) : "") }); }]; }),
          act: function (ctx, v) { var x = one1(); if (!x) return; var pr = gpresets(x).filter(function (p0) { return p0[0] === v; })[0]; if (pr) edit(function () { gput(x, "gs", pr[2].map(function (st) { return { p: st.p, c: st.c, a: st.a }; })); E.gsel = E.gsel || {}; E.gsel.gs = 0; E.changed = true; }); }, on: function () { return false; } },
        gstops: { ctl: "stops", key: "f.gs", label: "Stops", id: "ed-o-gs", when: function () { var x = one1(); return !!x && fkNow(x) === "solid" && !!fv(x, "fill2") && fv(x, "fill2") !== "none"; } },
        fpic: fillPicRow(),
        ftile: { ctl: "switch", key: "f.ftile", label: "Tile", words: "Tile the picture", id: "ed-o-ftile", when: function () { var x = one1(); return !!x && !!(x.f && x.f.fk === "pic" && x.f.fpic); } },
        ffa: { ctl: "slider", key: "f.fa", label: "Transparency", min: 0, max: 95, step: 5, unit: "%", mark: true, id: "ed-o-ffa", when: function () { var x = one1(), k0 = fkNow(x); return k0 === "pic" || k0 === "tex" || k0 === "pat"; } },
        tex: { ctl: "seg", key: "f.tex", label: "Texture", tiles: true, lazy: true, cols: 4, id: "ed-o-tex", when: function () { return fkNow(one1()) === "tex"; }, opts: C.TEXTURES.map(function (t) { return [t, TEX_NAMES[t], texIc(t)]; }) },
        texc: Object.assign(colourRowO("fill", "Tint", "ed-o-texc"), { when: function () { return fkNow(one1()) === "tex"; } }),
        pat: { ctl: "seg", key: "f.pat", label: "Pattern", tiles: true, cols: 7, small: true, id: "ed-o-pat", when: function () { return fkNow(one1()) === "pat"; }, opts: Object.keys(C.PATTERNS).map(function (p0) { return [p0, PAT_NAMES[p0] || p0, patIc(p0)]; }), short: { ltDnDiag: "Light slant, down", ltUpDiag: "Light slant, up", dkDnDiag: "Dark slant, down", dkUpDiag: "Dark slant, up" } },
        patfg: Object.assign(colourRowO("fill", "Foreground", "ed-o-patfg"), { when: function () { return fkNow(one1()) === "pat"; } }),
        patbg: Object.assign(colourRowO("fill2", "Background", "ed-o-patbg"), { when: function () { return fkNow(one1()) === "pat"; } }),
        dp: { ctl: "seg", key: "f.dp", label: "Dash type", tiles: true, cols: 4, small: true, id: "ed-o-dp", when: function () { var x = one1(); return !!x && (fv(x, "ld") === "dash" || fv(x, "ld") === "dot") && fv(x, "ln") !== "none"; },
          opts: [["", "As its kind", lineIc({ dash: "" })]].concat(Object.keys(C.DASHES).map(function (d) { return [d, DASH_NAMES[d] || d, lineIc({ dash: C.DASHES[d].map(function (v) { return v * 3; }).join(" ") })]; })), pics: dashTypes(), short: { lgDashDotDot: "Long dash, two dots", sysDashDotDot: "Short dash, two dots" } },
        cmpd: { ctl: "seg", key: "f.cmpd", label: "Compound", tiles: true, cols: 5, small: true, id: "ed-o-cmpd", when: hb, opts: [["", "Single"], ["dbl", "Double"], ["thickThin", "Thick and thin"], ["thinThick", "Thin and thick"], ["tri", "Triple"]].map(function (o0) { return [o0[0], o0[1], lineIc({ rows: CMPD_IC[o0[0]] })]; }) },
        cap: { ctl: "seg", key: "f.cap", label: "Ends", tiles: true, cols: 3, id: "ed-o-cap", when: hb, opts: [["", "Flat", lineIc({ d: "M10 8H30", w: 9, cap: "butt", ticks: 1 })], ["rnd", "Round", lineIc({ d: "M10 8H30", w: 9, cap: "round", ticks: 1 })], ["sq", "Square", lineIc({ d: "M10 8H30", w: 9, cap: "square", ticks: 1 })]] },
        jn: { ctl: "seg", key: "f.jn", label: "Join", tiles: true, cols: 3, id: "ed-o-jn", when: hb, opts: [["rnd", "Round", lineIc({ d: "M8 14L20 3L32 14", w: 5, join: "round" })], ["bev", "Bevel", lineIc({ d: "M8 14L20 3L32 14", w: 5, join: "bevel" })], ["mit", "Mitre", lineIc({ d: "M8 14L20 3L32 14", w: 5, join: "miter" })]] },
        lt: { ctl: "slider", key: "f.lt", label: "Transparency", min: 0, max: 95, step: 5, unit: "%", mark: true, id: "ed-o-lt", when: hb },
        lgr: { ctl: "switch", key: "f.lgr", label: "Gradient", words: "A gradient line", id: "ed-o-lgr", when: hb },
        lgs: { ctl: "stops", key: "f.lgs", label: "Stops", id: "ed-o-lgs", when: function () { var x = one1(); return !!x && hb() && !!C.lstops(x.f || {}); } },
        lga: { ctl: "num", key: "f.lga", label: "Angle", unit: "°", min: 0, max: 359, step: 15, dec: 0, id: "ed-o-lga", when: function () { var x = one1(); return !!x && hb() && !!C.lstops(x.f || {}); } },
        z1: { ctl: "seg", key: "z1", label: "Start size", tiles: true, cols: 3, small: true, id: "ed-o-z1", when: function () { var x = one1(); return !!x && !!x.a1; }, opts: zOpts(true), short: headShort() },
        z2: { ctl: "seg", key: "z2", label: "End size", tiles: true, cols: 3, small: true, id: "ed-o-z2", when: function () { var x = one1(); return !!x && !!x.a2; }, opts: zOpts(false), short: headShort() }
      };
      // the short words under an arrowhead's tiles and its sizes' (step PN2a): what it is, how wide and how long; the row's own words on hover
      function headShort() { return { none: "None", arrow: "Open\u2060", stealth: "Stealth", ss: "Narrow, short", sm: "Narrow, medium", sl: "Narrow, long", ms: "Medium, short", mm: "Medium\u2060", ml: "Medium, long", ls: "Wide, short", lm: "Wide, medium", ll: "Wide, long" }; }
      function zOpts(st) { var out = []; ["s", "m", "l"].forEach(function (w) { ["s", "m", "l"].forEach(function (l) { out.push([w + l, "Width " + HEADZW[w] + ", length " + HEADZW[l], headSizeIc(w + l, st)]); }); }); return out; }
      return R[k];
    }
    // a fill drawn as it lies: one colour, a gradient down, a gradient from the middle (in the button's own colour)
    function gradIc(g) { return function () { var s = document.createElementNS(NS, "svg"), id = "ed-gi" + (++GN); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "ed-grad");
      var d = document.createElementNS(NS, "defs"), gr = document.createElementNS(NS, g === "rad" ? "radialGradient" : "linearGradient"); gr.setAttribute("id", id); if (g !== "rad") { gr.setAttribute("x2", "0"); gr.setAttribute("y2", "1"); }
      [["0", "1"], ["1", g ? "0.12" : "1"]].forEach(function (st) { var x = document.createElementNS(NS, "stop"); x.setAttribute("offset", st[0]); x.setAttribute("stop-color", "currentColor"); x.setAttribute("stop-opacity", st[1]); gr.appendChild(x); });
      d.appendChild(gr); s.appendChild(d); var sh = document.createElementNS(NS, g === "rad" ? "circle" : "rect");
      if (g === "rad") { sh.setAttribute("cx", "12"); sh.setAttribute("cy", "12"); sh.setAttribute("r", "8"); } else { sh.setAttribute("x", "4.5"); sh.setAttribute("y", "4.5"); sh.setAttribute("width", "15"); sh.setAttribute("height", "15"); sh.setAttribute("rx", "3"); }
      sh.setAttribute("style", "fill:url(#" + id + ")"); s.appendChild(sh); return s; }; }
    // a fill drawn as it lies, as a tile's drawing (round step R3): one colour, a gradient down, a gradient from the middle (`.pn-fill`)
    function fillIc(g) { return function () { return el("span", { class: "pn-fill " + (g || "solid") }); }; }
    // an effect drawn as a small square wearing it (round step R3: the Effects tiles; its look in shell.css, `.pn-fxs`)
    function fxIc(t) { return function () { return el("span", { class: "pn-fxs " + (t === "3d" ? "d3" : t) }, [t === "bgblur" ? el("span", { class: "pn-fxb" }) : null]); }; }
    // round step R12: a shadow preset, a reflection, a bevel, a material and a lighting each drawn as a small square wearing it
    function shIc(kind, p0) { return function () {
      var dx = Math.max(-3, Math.min(3, p0.x || 0)), dy = Math.max(-3, Math.min(3, p0.y || 0)), w = el("span", { class: "pn-fxp" });
      if (kind === "persp") w.appendChild(el("i", { class: "pn-fxq", style: "transform:translate(" + (p0.kx || 0) / 9 + "px," + dy + "px) skewX(" + -(p0.kx || 0) + "deg) scaleY(" + (p0.sy || 100) / 100 + ")" }));
      w.appendChild(el("span", { class: "pn-fxs", style: kind === "persp" ? "" : "box-shadow:" + (kind === "inner" ? "inset " : "") + dx + "px " + dy + "px " + (kind === "inner" ? 3 : 2.5) + "px rgba(0,0,0,.5)" + ((p0.s || 100) > 100 ? ";outline:1px solid rgba(0,0,0,.18)" : "") })); return w; }; }
    function reflIc(p0) { return function () { return el("span", { class: "pn-fxp pn-fxr" }, [el("span", { class: "pn-fxs" }), el("i", { class: "pn-fxm", style: "margin-top:" + (p0.d ? 2 : 0) + "px;height:" + Math.round(18 * p0.s / 100) + "px" })]); }; }
    function bevIc(b0) { return function () {
      var B = { none: [0, 0, 0], circle: [3, 4, 0.7], relaxedInset: [2, 5, 0.5], cross: [2, 0, 0.6], coolSlant: [4, 1, 0.6], angle: [2, 1, 0.8], softRound: [4, 6, 0.6], convex: [5, 5, 0.8], slope: [5, 2, 0.6], divot: [2, 3, 0.9], riblet: [1, 1, 0.9], hardEdge: [3, 0, 0.9], artDeco: [3, 1, 0.5] }[b0] || [0, 0, 0];
      return el("span", { class: "pn-fxs", style: B[0] ? "box-shadow:inset " + B[0] + "px " + B[0] + "px " + B[1] + "px rgba(255,255,255," + B[2] + "),inset -" + B[0] + "px -" + B[0] + "px " + B[1] + "px rgba(0,0,0," + B[2] * 0.5 + ")" : "" }); }; }
    function matIc(m0) { return function () { var hi = { matte: 0.15, warmMatte: 0.3, plastic: 0.7, metal: 0.95, dkEdge: 0.45, softEdge: 0.35, flat: 0, softmetal: 0.8, clear: 0.9, powder: 0.1 }[m0]; return el("span", { class: "pn-fxo", style: "background:radial-gradient(circle at 35% 30%,rgba(255,255,255," + hi + ") 0,rgba(255,255,255,0) 45%),var(--acc)" + (m0 === "dkEdge" ? ";box-shadow:inset 0 0 0 2px rgba(0,0,0,.35)" : m0 === "clear" ? ";opacity:.6" : "") }); }; }
    function litIc(l0) { return function () { var az = { threePt: 225, balanced: 225, soft: 225, harsh: 225, flood: 270, contrast: 200, morning: 160, sunrise: 120, sunset: 60, chilly: 250, freezing: 270, flat: 270, twoPt: 210, glow: 270, brightRoom: 270 }[l0], a = az * Math.PI / 180, x = Math.round(50 + Math.cos(a) * 30), y = Math.round(50 + Math.sin(a) * 30), tint = { sunrise: "255,200,140", sunset: "255,170,120", morning: "255,230,190", chilly: "190,220,255", freezing: "170,210,255" }[l0] || "255,255,255", st = { harsh: 1, contrast: 1, soft: 0.45, flat: 0.25, glow: 0.8 }[l0] || 0.75; return el("span", { class: "pn-fxo", style: "background:radial-gradient(circle at " + x + "% " + y + "%,rgba(" + tint + "," + st + ") 0,rgba(" + tint + ",0) 60%),var(--acc)" }); }; }
    // a corner drawn as it rounds a box (round step R3: the Corners tiles)
    function cornerIc(rx) { return function () { var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 28 22"); s.setAttribute("aria-hidden", "true"); var r = document.createElementNS(NS, "rect"); r.setAttribute("x", "3"); r.setAttribute("y", "3"); r.setAttribute("width", "22"); r.setAttribute("height", "16"); r.setAttribute("rx", String(rx)); s.appendChild(r); return s; }; }
    // a blend mode drawn: two rings of the app's colours laid on one another in that mode
    function blendIc(m) { return function () { var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "ed-blend"); [[9, "a"], [15, "b"]].forEach(function (c, i) { var e = document.createElementNS(NS, "circle"); e.setAttribute("cx", String(c[0])); e.setAttribute("cy", "12"); e.setAttribute("r", "6"); e.setAttribute("class", c[1]); if (i && m) e.style.mixBlendMode = m; s.appendChild(e); }); return s; }; }
    // an arrowhead drawn at a line's start (pointing left) or its end
    function headIc(h, start) { return function () { var d = C.geom("line", 18, 0.001, start ? { a1: h === "none" ? "" : h, lw: 1.4 } : { a2: h === "none" ? "" : h, lw: 1.4 }), s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "-3 -12 24 24"); s.setAttribute("aria-hidden", "true"); s.setAttribute("class", "ed-lhd"); s.setAttribute("preserveAspectRatio", "xMidYMid slice"); d.forEach(function (q) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", q[0]); if (q[3] === "head") p.setAttribute("class", "hd"); s.appendChild(p); }); return s; }; }
    function rows(list, q) { var out = []; list.forEach(function (k) { out.push(row(k, q)); if (k === "font") out.push(fontNote()); }); return out; }
    // a family this device does not have (a file's own, most often): the panel says what stands in, the nearest face of the same kind
    // (round step R5; the owner's observation 40.2b: "the nearest of the same kind (a sans for a sans), the panel saying which")
    function fontNote() {
      function fam() { var q = one1(); if (!q) return ""; var v = wordsOn() && WK.font ? wordsGet(q, "font") || fv(q, "font") : fv(q, "font"); return typeof v === "string" ? v : ""; }
      return { ctl: "custom", key: "f.fontnote", wide: true, say: false, when: function () { var f0 = fam(); return !!f0 && !!C.faceHas && !C.faceHas(f0); }, make: function () {
        var f0 = fam(), kind = C.faceKind(f0);
        return el("p", { class: "pn-note ed-anl", id: "ed-o-fontnote" }, [el("span", { translate: "no", text: f0 }), document.createTextNode(" "), el("span", { text: kind === "serif" ? "is not on this device: a face with serifs stands in." : kind === "mono" ? "is not on this device: a face of even width stands in." : "is not on this device: a face without serifs stands in." })]);
      } };
    }
    function boxSaid() {                                              // a box's look in short, beside its folded head: "No fill · no border"
      var q = one1(); if (!q) return ""; var fl = fv(q, "fill"), ln = fv(q, "ln");
      if (fl === "" && ln === "") return T("As the tiles have it");
      return T(fl === "none" ? "No fill" : fl === "" ? "The tiles' own fill" : tokName(fl)) + " · " + T(ln === "none" ? "no border" : ln === "" ? "the tiles' own border" : { dash: "Dashed", dot: "Dotted" }[fv(q, "ld")] || "Solid");
    }
    // the size the words of the one thing chosen are drawn at, where the slide makes them smaller to stand whole (a long title, Shrink text); 0: as they are set (step FX30)
    function ptDrawn() { var q = one1(), n = q && nodeOf(q.id), k = n ? +n.getAttribute("data-small") || 0 : 0; return k && k < 1 ? Math.round(fv(q, "pt") * k * 10) / 10 : 0; }
    function typoChip(keys) { return { words: E.mode === "slide" && chosen().some(function (q) { return q.of === "theme"; }) ? "As the theme has it" : "As the Look has it", act: function () { var q = one1(); if (!q) return; edit(function () { keys.forEach(function (k) { fback(q, k); }); E.changed = true; }); grow(q); }, when: function () { var q = one1(); return !!q && !wordsOn() && keys.some(function (k) { return fchg(q, k); }); } }; }
    // a file's words' look given back as the file has it (step S8), its runs too
    function fileChip(keys) { return { words: "As your file has it", act: function () { var q = one1(), b = q && followOf(q); if (!q || !b) return; edit(function () { keys.forEach(function (k) { fback(q, k); }); if ((q.paras || []).map(function (p) { return p.t; }).join("\n") === (b.paras || []).map(function (p) { return p.t; }).join("\n")) q.paras = copy(b.paras); E.changed = true; }); }, when: function () { var q = one1(); return !!q && !wordsOn() && keys.some(function (k) { return fchg(q, k); }); } }; }
    function sizeSec(list, fold) {
      var one = list.length === 1 ? list[0] : null;
      return { id: "size", title: "Size and position", fold: !!fold, summary: function () { var q = one1(); return q ? in2(q.w) + " × " + in2(q.h) + " " + un() : ""; }, rows: [
        { ctl: "pair", label: "Position", keys: ["x", "y"], letters: ["X", "Y"], names: ["Horizontal position", "Vertical position"], unit: "in", min: -30, max: 60, step: 0.1, dec: 2, id: "ed-pos" },
        { ctl: "pair", label: "Size", keys: ["w", "h"], letters: ["W", "H"], names: ["Width", "Height"], unit: "in", min: 0, max: 60, step: 0.1, dec: 2, id: "ed-wh" },
        { ctl: "pair", label: "Scale", keys: ["sc.w", "sc.h"], letters: ["W", "H"], names: ["Width scale", "Height scale"], unit: "%", min: 1, max: 1000, step: 5, dec: 0, id: "ed-scale", when: function () { return !!one && one.k !== "table"; } },      // round step R13: in per cent, with "Keep its shape" as the lock of its aspect
        { ctl: "switch", key: "lock", words: "Keep its shape", id: "ed-lock", when: function () { return !!one && one.k !== "table"; } },      // a table is as high as its rows
        turnRow(function () { return !!one && !!ROT[one.k]; })] };
    }
    // the one Rotate row: a slide's thing and a tile's shape or icon (step AF-G, the turn row written once)
    function turnRow(when) { return { ctl: "turn", key: "rot", label: "Rotate", id: "ed-rot", when: when || null }; }
    // the logo a box shows: its own file ("" when it has none: no company's logo stands in by itself, round step R1)
    function logoSrc(q) { var L = files().logos; return (typeof q.src === "string" && q.src) || (q.lg >= 0 && L[q.lg]) || ""; }      // on a slide its own file first (step N13), else the theme's by its place
    function sizeWords(src, svg) { var kb = Math.max(1, Math.round(String(src).length * 0.75 / 1024)), kind = svg ? "SVG" : ((/^data:image\/([a-z]+)/.exec(src) || [])[1] || "").toUpperCase(); return kind + " · " + (kb >= 1024 ? Math.round(kb / 102.4) / 10 + " MB" : kb + " KB"); }
    // a logo for a box (upload only, item cc): a file the theme holds already is named again; else it takes the place of the box's own
    // file when nothing else names that one (no other logo box of the three pages, no logo area of the slide plan the slides wear until
    // step S9, not the main logo), else it joins the theme's logos (eight at most), else a place that nothing names. The main logo (the
    // record's `logo`, which the app's front page and slides show) is the file of the main page's first logo box that holds one of its own
    function named(i, q0) {
      var by = ["cover", "main", "closing"].some(function (w) { return (E.doc[w].objs || []).some(function (x) { return x !== q0 && x.k === "logo" && x.lg === i; }); });
      var pl = (E.values.plan && typeof E.values.plan === "object") ? E.values.plan : {}, L = logosOf(E.rec), ml = E.rec.logo && E.rec.logo.src;
      var inPlan = (Array.isArray(pl.logos) && pl.logos.some(function (b) { return b && (b.lg || 0) === i; })) || (pl.fmt && pl.fmt.logo && pl.fmt.logo.lg === i);
      return by || inPlan || (E.values.basics || {}).lg === i || (!!ml && !!L[i] && L[i].src === ml && mainBox() !== q0);
    }
    function mainBox() { return (E.doc.main.objs || []).filter(function (x) { return x.k === "logo" && x.lg >= 0; })[0] || null; }
    function syncMain(r) { var b = mainBox(), L = logosOf(r); if (b && L[b.lg] && L[b.lg].src) r.logo = { name: L[b.lg].name, src: L[b.lg].src }; }
    // a logo for a box of a slide (step N13; the owner's observation 83: "the user can change that logo or add new logos when creating
    // new slides or modifying a presentation"): the file is cleaned as a theme's logo is, made to fit what a slide keeps (a drawing
    // is drawn once: PORTAL.pictures) and kept inside the slide, on the box itself: a box of the slide's own, or the theme's box
    // as this slide has it (`own`). Nothing of the theme is written
    // One that moves (step TH-E, observation 468) is kept as it is, so it plays: too large for a slide, it is said, never stilled in silence
    function logoTake(q, file) {
      if (E.hero) return heroLogo(q, file);                          // the band's logo box: a file by the band's own rule (an animated logo stays animated)
      if (E.mode === "slide") return TH.logo(file).then(function (g) { return P.pictures.fit(g.src, "slidelogo").then(function (r) { return { name: g.name, src: r.src }; }); }).then(function (g) {
        var nm = String(g.name || "Logo").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
        edit(function () { q.src = g.src; q.lg = -1; if (nm) q.nm = nm; E.changed = true; });
        say("The logo is in its box.");
      });
      return TH.logo(file).then(function (v) {
        var L = logosOf(E.rec), at = L.map(function (x) { return x.src; }).indexOf(v.src), max = TH.LOGOS || 8;
        if (at < 0) {
          if (q.lg >= 0 && q.lg < L.length && !named(q.lg, q)) at = q.lg;
          else if (L.length < max) at = L.length;
          else for (var i = 0; i < L.length && at < 0; i++) if (!named(i, q)) at = i;
          if (at < 0) throw new Error("A theme holds eight logos at most: take a logo out of a box first.");
          L[at] = { name: String(v.name || "Logo").replace(/[\u0000-\u001f<>]/g, " ").slice(0, 120), src: v.src };
        }
        edit(function () { var r = Object.assign({}, E.rec, { logos: L }); q.lg = at; syncMain(r); E.rec = r; E.filesDirty = true; E.after.files = true; E.changed = true; });
        say("The logo is in its box.");
      });
    }
    function logoSec(q) {
      return { id: "logo", title: "Logo", note: "SVG, PNG, JPEG, WebP, GIF or a web page (HTML), animated too, up to 20 MB (3 MB for one that moves). Each logo box holds its own file. In a presentation file an animated logo is a still picture.", rows: [
        { ctl: "file", make: "logo", where: biWhere, key: "logo", label: "Logo", wide: true, id: "ed-logo", accept: (TH || {}).logoAccept, takes: (TH || {}).logoTakes, empty: { words: "Drop a logo on the box, or choose a file.", button: "Upload a logo" },
          show: function () {
            var x = one1(); if (!x) return null; var L = logosOf(E.rec), own = x.lg >= 0 && L[x.lg] && L[x.lg].src ? L[x.lg] : null;
            if (own) return { name: own.name, src: own.src, meta: sizeWords(own.src, /^data:image\/svg/.test(own.src)) + (/^data:image\/svg/.test(own.src) ? " · " + T("cleaned") : "") };
            return null;
          },
          take: function (f) { var x = one1(); return x ? logoTake(x, f) : null; },
          remove: function () { var x = one1(); if (!x) return; edit(function () { x.lg = -1; var r = Object.assign({}, E.rec), was = r.logo && r.logo.src; syncMain(r); if ((r.logo && r.logo.src) !== was) { E.filesDirty = true; E.after.files = true; } E.rec = r; E.changed = true; }); } }] };      // the box is an empty place again; the main logo follows the main page's first box that holds one
    }
    // a logo box on a slide (step N13): the file it shows (the slide's own, else the theme's, said so), another in its place, taken out
    // (the box stands empty on this slide: nothing shows where the slide is read); "As the theme has it" at the panel's foot gives a
    // part of the theme back as the theme has it
    function slideLogoSec(q) {
      return { id: "logo", title: "Logo", note: E.hero ? "A logo changed here is the band's alone: the slides keep the company's." : "SVG, PNG, JPEG, WebP, GIF or a web page (HTML), animated too, up to 20 MB (3 MB for one that moves). A logo changed here is this slide's alone: the theme keeps its own. In a presentation file an animated logo is a still picture.", rows: [
        { ctl: "file", make: E.hero ? "pic" : "logo", where: biWhere, key: "logo", label: "Logo", wide: true, id: "ed-logo", accept: E.hero ? heroMake().accept : (TH || {}).logoAccept, takes: E.hero ? heroMake().takes : (TH || {}).logoTakes, empty: { words: "Drop a logo on the box, or choose a file.", button: "Upload a logo" },
          show: function () {
            var x = one1(); if (!x) return null; var own = typeof x.src === "string" && x.src, src = logoSrc(x); if (!src) return null;
            return { name: own ? x.nm || T("Logo") : T(E.hero ? "The house's" : "The theme's logo"), src: src, meta: sizeWords(src, /^data:image\/svg/.test(src)) + " · " + T(own ? (E.hero ? "the band's own" : "this slide's own") : E.hero ? "as the house gives it" : "from the theme") };
          },
          take: function (f) { var x = one1(); return x ? logoTake(x, f) : null; },
          remove: function () { var x = one1(); if (!x) return; edit(function () { if (x.src) delete x.nm; delete x.src; x.lg = E.hero ? heroLg(x) : -1; E.changed = true; }); if (E.hero) { say(x.lg >= 0 ? "The box holds what the house gives it again." : "The box is empty."); return; } say(x.of === "theme" ? "The box is empty on this slide: “As the theme has it” gives the theme's logo back." : "The box is empty."); } }].concat(E.hero ? [hardRow("ed-hard-logo", heroHard)] : []) };
    }
    // ---- a logo hard to see on its ground (step FX28; the owner, observation 521: "Why is the logo getting changed to white?"): the app never
    // changes a logo's colours; where a person gives the logo or the ground (a theme's Basics, the band) one calm line says it, with the two
    // ways out. `ask()`: { on (the ground's colours), take(file), ground() } while it is so, else nothing
    function hardNow(src, on) {      // what the one rule said of it (PORTAL.colour.hard); not asked yet: asked, and the panel painted once it answers yes
      var H = E.hards || (E.hards = {}), k = on.join() + "|" + src; if (!(k in H)) { H[k] = false; P.colour.hard(src, on).then(function (v) { H[k] = v; if (v && !E.shut) paintPanel(); }); }
      return H[k];
    }
    function hardRow(id, ask) {
      return { ctl: "custom", key: "hard", id: id, wide: true, when: function () { return !!ask(); }, make: function (ctx, paint) {
        var bg = el("button", { type: "button", class: "tb", id: id + "-ground", text: T("Another background") }), up = el("button", { type: "button", class: "tb", id: id + "-logo" });
        bg.addEventListener("click", function () { var h = ask(); if (h) h.ground(); });
        up.addEventListener("click", function () { bringIn({ at: up, from: "pane", makes: [{ id: "logo", accept: (TH || {}).logoAccept || heroMake().accept, takes: (TH || {}).logoTakes || heroMake().takes }], done: function (f) { var h = ask(); if (h) Promise.resolve(h.take(f)).then(null, function (e) { say(e && e.message || "This file could not be read."); }); } }); });
        paint(function () { var h = ask(); if (h) up.textContent = T(P.filelook.ink(h.on) === P.filelook.ink([]) ? "A light version of the logo" : "A dark version of the logo"); });
        return el("div", { class: "ed-hard", id: id }, [el("p", { class: "pn-note", text: T("This logo is hard to see on this background.") }), el("div", { class: "ed-hardb" }, [bg, up])]);
      } };
    }
    // the band's Colour opened, or its Kind in hand while it is a gradient
    function hardGround() { var c = document.getElementById("ed-bg-c"), b = c && c.getClientRects().length ? c : document.querySelector("#ed-bg-kind button.on, #ed-bg-kind button"); if (b) { b.scrollIntoView({ block: "nearest" }); b.focus(); if (b === c) b.click(); } }
    // a live object (step N13): its file (a newer one in its place: what is inside is not changed here), when it plays, and what it
    // is, said on hover
    function htmlSec() {
      return { id: "html", title: "HTML object", note: "Plays inside its box only. It can't reach the app or the internet. In a presentation file it becomes a still picture.", rows: [
        { ctl: "file", make: "html", makeName: "An HTML object", takes: "An HTML design, animation or object (.html)", where: biWhere, key: "hx.file", label: "File", wide: true, id: "ed-html", accept: ".html,.htm,text/html", empty: { words: "An HTML design, animation or object.", button: "Upload an HTML file" },
          show: function () { var x = one1(); if (!x || x.k !== "html") return null; var kb = Math.max(1, Math.round(x.src.length / 1024)); return { name: x.nm || T("HTML object"), icon: IC.code, meta: "HTML · " + kb + " KB", fixed: true }; },
          take: function (f) { var x = one1(); return x ? htmlRead(f).then(function (h) { edit(function () { x.src = h.src; if (h.nm) x.nm = h.nm; E.changed = true; }); say("The newer file is in its place."); }) : null; } },
        { ctl: "seg", key: "hx.play", label: "Plays", id: "ed-html-play", pics: { always: "repeat", hover: "mouse-pointer", still: "pause" }, opts: [["always", "Always"], ["hover", "On hover"], ["still", "Still"]] }] };
    }
    // an HTML file read as a live object: its text, let through by the canvas's fixed rule, else refused in words that say what makes it
    // a page of a website (the rule's codes, said in the language in use). The text is only ever kept as text and shown in the locked frame
    function htmlWhy(name, why) {
      var HTML_WHY = { script: "scripts", style: "styles", pic: "pictures", font: "fonts", net: "sends or fetches over the internet", frames: "holds other pages inside it", beside: "needs files that are not inside it",
      links: "has links to other pages", menu: "has a site menu", forms: "has forms", "long": "holds more than one screen of content", large: "is larger than a slide keeps (700 KB)", empty: "holds no design" };
      var loads = why.filter(function (k) { return k === "script" || k === "style" || k === "pic" || k === "font"; }).map(function (k) { return T(HTML_WHY[k]); });
      var rest = why.filter(function (k) { return !(k === "script" || k === "style" || k === "pic" || k === "font"); }).map(function (k) { return T(HTML_WHY[k]); });
      function join(a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " " + T("and") + " " + a[a.length - 1]; }
      var bits = (loads.length ? [T("loads") + " " + join(loads) + " " + T("from other sites")] : []).concat(rest);
      return "“" + name + "” " + T("can't be placed.") + " " + T("It") + " " + join(bits) + ". " + T("A self-contained design, animation or object can be placed.");
    }
    function htmlRead(f) {
      var name = String(f && f.name || "HTML").replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60);
      if (!f || f.size > 6 * 1048576) return Promise.reject(new Error(htmlWhy(name, ["large"])));
      return f.text().then(function (t) {
        t = String(t).replace(/\u0000/g, ""); var r = C.htmlRule(t);
        if (!r.ok) throw new Error(htmlWhy(name, r.why));
        return { src: t, nm: name, text: t };
      });
    }
