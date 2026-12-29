    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: bbox, chAbout, chartOwn, chartWin, chEng, chFull, chGet, chInto, chIntoOk, chIo, chMenuRow, chMonths, chMonthWords, chOptRows, chOpts,
      chPages, chPlace, chPress, chPut, chSaysPress, chSig, drawAll, drawOver, drawStage, frameBox, in2, isPlace, lenRows, liveChart, lkCard, nameOf,
      objMax, pageNow, paintCorner, placeAt, placeDress, placeNow, placePick, placesOf, placeView, rulers, rulersMenu, rulersSet, sampleTiles,
      slideWords, snapIn, snapV, tbChart, tbLinked, un, underTy, wgRoot
    uses head.js: BLK, bringIn, C, CH_IC, CH_ID, CH_MON, chosen, colon, copy, coreOn, cv, darkGround, docPic, E, edit, eff, el, files, fitKept,
      fromFile, gridOn, groundNow, IC, icon, KIC, lockNow, look, NAMES, NS, O_DASH, objOf, P, pal, prefsPut, pushUndo, PX, r2, RB, ROT, T, tbGrown,
      TOKN, UNITW, upNow
    uses screen.js: deckNow, drawDoc, layout, paintStrip, paintTop, say, wordsOf
    uses dash.js: dashPlace, dashSay
    uses hero.js: heroStage
    uses insert.js: addAt, adjPlace, endsPlace, galAt, isLine, joined, meets, ptsOn, ptsPlace, toolSet
    uses gestures.js: choose, focusSel, inSlide, moveNodes, redrawOne
    uses typing.js: bindType, cropGhost, drawOpts, headsLay, picReplace, selSet, typingThis
    uses tables.js: tbLay, tbNow, tbSync, tbTyped
    uses figtable.js: ftGet, ftSecs, ftSet
    uses steps.js: act, MENU, menuOpen, menuShut, namePlace, onNow, stepColour, stepIds, stepMk, stepNo, steppable, trigMark
    uses timeline.js: tlPaint
    uses spotstep.js: spOver
    uses camstep.js: cmOver
    uses blocks.js: chAlive
    uses phrase.js: phLang
    uses ideas.js: idOver, idWear
    uses pagefilt.js: pfPaint, pfStart
    uses ends.js: artKind, endIsOff, ownObjs, paintUp
    uses sections.js: onOv, ovDraw, sectPaint
    uses panel.js: colourEdit, fontStack, isHead, logoSrc, one1, paintPanel, sizeSec, tokName, tokOf
    uses dashpanel.js: dFresh, dTheme, optRowOf
    uses dashtable.js: dtEnd
    uses pane.js: chartCard, chartRows, optCards, tileLookSecs
    uses files.js: arrangeSec
    */
    // ---- the drawing: the canvas's renderer, at 128 pixels to the inch, scaled to the room; the ground, its picture, and on Main the
    // sample tiles of a page in the places for content (they wear the Look's tiles)
    function drawAll(o) {
      if (!E.draw) return;
      if (onOv()) { sectPaint(); ovDraw(); return; }                  // a theme's Basics, Dashboards or Data: the overview stands in the stage's place (steps DT1, DT3)
      if (endIsOff(E.which)) { E.which = "main"; E.sel = []; }       // a page the theme has none of is never what stands (also after Undo)
      if (E.mode !== "slide" && E.doc) fitKept();                     // the slide's shape changed: a file's things fitted to it again (round step R5; nothing when they are)
      pfStart();                                                      // the slide's page filters as it keeps them, before its charts are drawn (plan step OL-3c: also after Undo and on another slide)
      if (!(o && o.part)) tbGrown();                                  // an answer that has more rows now has room for them (step FN2)
      var part = !!(o && o.part) && drawPart(o.also);                 // only what changed, where that can be done (plan step OL-2p)
      if (!part) drawStage(); else headsLay();
      if (E.typing && (!part || part.indexOf(E.typing.id) >= 0)) { var T0 = E.typing, r = T0.sel, had = document.activeElement === E.host; bindType(); if (r && T0.ed) { if (had) T0.ed.focus({ preventScroll: true }); selSet(r.a, r.b); } }      // the words being typed stay typable
      // THE HANDLES ARE LAID FOR WHAT IS CHOSEN (plan step PF2): after a change of the values of the one thing chosen, drawn again alone,
      // its frame is already where it stands (`redrawOne` lays it, as a drag does) and every other frame is as it was: nothing of
      // the layer over the slide is made again but that frame's own words (`overPart`); anything else lays the whole layer, as before
      if (part && overPart(part)) { var im0 = E.over.querySelector("#ed-idm"); if (im0) im0.remove(); } else drawOver();
      idOver(); rulers(); paintStrip(!!(o && o.part)); pfPaint();      // the ideas' marker beside the newest thing (plan step RG2); after a change the strip's small copy is drawn with the save
      if (E.naming) namePlace();                                      // a step's name being typed: its field over its chip, where the chip now stands
      if (E.tlOn || E.tlH) tlPaint();                                 // the timeline of the steps, open under the slide (plan step ST3)
    }
    // ---- only what changed is drawn again (plan step OL-2p; the owner's observations 277 and 307: "Undo as a list of changes, driving
    // the redraw"). The stage remembers the picture of the document it last drew (`E.drawnPic`, PORTAL.history.picture); asked after a
    // change of values alone (`refresh({ part })`: a change, Undo, Redo, a drop, the end of typing), the things whose text differs from
    // it are drawn again alone (`redrawOne`) -> their ids, or false: the whole slide is drawn again, as before. It is the whole redraw
    // whenever more than the look, the place, the size or the words of a few plain things changed:
    //   not a slide of one's own (a theme's page, a cover or closing, a tile's thing in hand, a file's slide);
    //   a thing added or removed, the order, the ground, the theme worn, a look (the picture's rest);
    //   a changed thing that is not a shape, a line, a text, a picture, an icon or a table, or is a part of the theme;
    //   a changed thing whose group, joins, steps, entrance, click, recipes, motion, hiding or kind changed (`PART_SAME`);
    //   a text that is or was a layout's empty place; a thing with a note under it; a file's own thing; a table a chart is linked to;
    //   a slide that has looks; an idea previewed;
    //   more than twelve things changed.
    // `also`: ids drawn again whatever their values (the thing whose typing just ended: it was drawn as it is typed)
    function drawPart(also) {
      if (PORTAL.ledger) PORTAL.ledger.did("drawPart");      // counted for the budgets (plan step PF11)
      var PART_K = { shape: 1, text: 1, pic: 1, icon: 1, table: 1 }, PART_SAME = ["k", "of", "g", "j1", "j2", "tj", "hide", "shows", "se", "ap", "pts", "on", "rc", "mo", "pk", "kf", "sp", "br", "role", "ph"], PART_MAX = 12;      // (written here: a part's own `var` is not yet set when another part's function runs)
      var was = E.drawnPic; if (!was || E.mode !== "slide" || E.dt || E.dk || E.wide || E.idPv || E.lkLaid || !E.drawn || !E.drawnAll) return false;
      var c = cv(); if (!c || c.looks || upNow()) return false;
      var now = E.picNow || docPic(), ch = P.history.changed(was, now); if (now.r.charAt(0) === "!") return false;
      var plan = null; if (ch.rest) { plan = keyedPlan(was, ch); if (!plan) return false; ch = { keys: plan.others }; }
      var pre = E.which + "/", ids = [], J = JSON.stringify;
      for (var i = 0; i < ch.keys.length; i++) { if (ch.keys[i].indexOf(pre) !== 0) return false; ids.push(ch.keys[i].slice(pre.length)); }
      (also || []).forEach(function (id) { if (ids.indexOf(id) < 0 && objOf(id)) ids.push(id); });
      if (ids.length > PART_MAX) return false;
      var list = [], moved = [];
      for (var j = 0; j < ids.length; j++) {
        var q = objOf(ids[j]), b = was.p[pre + ids[j]] ? JSON.parse(was.p[pre + ids[j]]) : null; if (!q || !b) return false;
        // A CHART MOVED IS MOVED, NOT DRAWN (plan step PF2b): a chart whose place alone changed keeps its own drawing (its figures are
        // not asked again); its frame and its holder are laid where it now stands (`moveNodes`), as a drag lays them
        if (q.k === "chart" && q.of !== "theme" && !q.sp && !q.memo && !b.memo && !q.hide && J(Object.assign({}, q, { x: 0, y: 0 })) === J(Object.assign({}, b, { x: 0, y: 0 }))) { moved.push(q); list.push(q); continue; }
        if (!PART_K[q.k] || q.of === "theme" || isPlace(q) || C.unfilled(b) || q.sp || q.memo || b.memo) return false;      // a file's own thing, a thing with a note under it: more than one element on the stage
        if (PART_SAME.some(function (k) { return J(q[k]) !== J(b[k]); }) || isLine(q) !== isLine(b)) return false;
        if (q.k === "table" && c.objs.some(function (x) { return x.tb === q.id; })) return false;
        list.push(q);
      }
      // what the screen keeps of the things drawn (the frames, the handles and the rulers read it) follows them
      var at = {}; list.forEach(function (q) { at[q.id] = q; });
      [E.drawnAll, E.drawn].forEach(function (L) { for (var n = 0; n < L.length; n++) if (at[L[n].id]) L[n] = copy(at[L[n].id]); });
      if (plan && !keyedLay(plan)) { E.drawnPic = null; return false; }      // (nothing laid: the whole slide)
      var shown = list.filter(function (q) { return !q.hide && moved.indexOf(q) < 0; });
      if (shown.length) { redrawOne(shown); tbSync(); }
      if (moved.length) moveNodes(moved);
      E.drawnPic = c.objs.some(function (x) { return x.k === "table"; }) ? docPic() : now;      // after `tbSync`: a table is as high as its rows (no table on the slide: the picture it was drawn from)
      return plan ? ids.concat(plan.added, plan.gone) : ids;
    }
    // A KEYED STAGE (plan step PF2b; the deep review's D4): a thing added at the end of the slide's order or a thing removed is drawn,
    // or taken away, alone, the others staying the very elements they are. Only when nothing else of the picture's rest changed (the
    // slide's ground, the theme worn, the other pages, the order of what stays), at most three such things, each a plain shape, text,
    // picture, icon or table of the slide's own (no group, join, step, entrance, click, recipe, motion, note, place, file's own part,
    // hiding or chart linked to it), with a thing of the slide's own standing before and after (the main area's hint is unchanged), no
    // step in hand, and no other thing changed but plain ones the part redraw takes. Anything else: false, the whole slide as before.
    // The block "A slide's change touches one thing" holds the stage after an add and a removal against a whole redraw
    function keyedPlan(was, ch) {
      var PART_K = { shape: 1, text: 1, pic: 1, icon: 1, table: 1 }, BAR = ["g", "j1", "j2", "tj", "se", "on", "rc", "mo", "sp", "memo", "hide", "shows", "kf", "pk", "br", "ph", "role", "tb"], J = JSON.stringify, now = E.picNow || docPic();
      if (E.stepIn || fromFile() || ch.keys.length > 12) return null;
      var A = null, B = null; try { A = JSON.parse(was.r); B = JSON.parse(now.r); } catch (e) { return null; }
      var w = E.which, ka = Object.keys(A).sort(), kb = Object.keys(B).sort(); if (J(ka) !== J(kb)) return null;
      for (var i = 0; i < ka.length; i++) if (ka[i] !== w && J(A[ka[i]]) !== J(B[ka[i]])) return null;
      var ca = A[w], cb = B[w]; if (!ca || !cb || !Array.isArray(ca.objs) || !Array.isArray(cb.objs)) return null;
      if (J(Object.assign({}, ca, { objs: 0 })) !== J(Object.assign({}, cb, { objs: 0 }))) return null;
      var ia = ca.objs, ib = cb.objs, gone = ia.filter(function (id) { return ib.indexOf(id) < 0; }), added = ib.filter(function (id) { return ia.indexOf(id) < 0; });
      if (!gone.length && !added.length) return null;
      if (gone.length + added.length > 3 || J(ia.filter(function (id) { return gone.indexOf(id) < 0; })) !== J(ib.slice(0, ib.length - added.length))) return null;      // what stays keeps its order; what is added stands at the end
      var pre = w + "/", plain = function (q) { return !!q && PART_K[q.k] && q.of !== "theme" && !isPlace(q) && !C.unfilled(q) && !BAR.some(function (k) { return q[k] != null && q[k] !== false && q[k] !== ""; }); };
      var c = cv(); if (!c || c.objs.some(function (x) { return x.tb && (gone.indexOf(x.tb) >= 0 || added.indexOf(x.tb) >= 0); })) return null;
      var addQ = added.map(objOf), goneQ = gone.map(function (id) { try { return JSON.parse(was.p[pre + id]); } catch (e) { return null; } });
      if (!addQ.every(plain) || !goneQ.every(plain)) return null;
      if (!c.objs.some(function (q) { return q.of !== "theme" && added.indexOf(q.id) < 0; })) return null;
      // the other things that changed with it are drawn again alone by the part redraw's own rule (a table grown to its rows...)
      return { gone: gone, added: added, addQ: addQ, ib: ib, others: ch.keys.filter(function (k) { return k.indexOf(pre) !== 0 || (gone.indexOf(k.slice(pre.length)) < 0 && added.indexOf(k.slice(pre.length)) < 0); }) };
    }
    function keyedLay(plan) {
      var D = E.draw, gone = plan.gone, added = plan.added, addQ = plan.addQ, ib = plan.ib, at = null;
      if (addQ.length) { for (var k = ib.length - added.length - 1; k >= 0 && !at; k--) at = D.querySelector(':scope > [data-cv="' + ib[k] + '"]'); if (!at) return false; }
      gone.forEach(function (id) { Array.prototype.forEach.call(D.querySelectorAll('[data-cv="' + id + '"],[data-cv-back="' + id + '"],[data-cv-memo="' + id + '"]'), function (n) { n.remove(); }); });
      E.drawnAll = E.drawnAll.filter(function (q) { return gone.indexOf(q.id) < 0; }); E.drawn = E.drawn.filter(function (q) { return gone.indexOf(q.id) < 0; });
      if (addQ.length) {
        var opt = drawOpts(), tmp = el("div"); tmp.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;visibility:hidden;pointer-events:none"; D.appendChild(tmp);
        C.draw(tmp, addQ, opt); var made = Array.prototype.slice.call(tmp.childNodes); tmp.remove();
        var after = at; while (after.nextSibling && after.nextSibling.nodeType === 1 && after.nextSibling.getAttribute("data-cv-memo") === at.getAttribute("data-cv")) after = after.nextSibling;      // a note under the thing before stands right after it
        made.forEach(function (n) { D.insertBefore(n, after.nextSibling); after = n; });
        addQ.forEach(function (q) { E.drawnAll.push(copy(q)); E.drawn.push(copy(q)); });
        tbSync();
        var K = P.slideKit; if (K && K.fit) setTimeout(function () { if (E.draw && E.draw.isConnected && !E.shut) K.fit(E.draw); }, 60);
      }
      return true;
    }
    // the layer over the slide after a part redraw: true when it stands right as it is. Only for the one thing chosen, by itself, a
    // plain shape, text, picture or icon that was laid with its handles by `drawOver` for this very choice, with nothing in hand that
    // the layer shows (words typed, a crop, a step, a click's things, a brush, points, a page's texts, a table's tools, a camera or a
    // spotlight). Its accessible name says its place and size: written anew. The block "A slide's change touches one thing" holds
    // the layer against a whole `drawOver`
    function overPart(ids) {
      if (ids.length !== 1 || E.sel.length !== 1 || E.sel[0] !== ids[0] || E.overFor !== overSig()) return false;
      var q = objOf(ids[0]); if (!q || !{ shape: 1, text: 1, pic: 1, icon: 1 }[q.k] || isPlace(q) || isLine(q) || ptsOn(q) || q.hide) return false;
      var f = E.over.querySelector('.ed-o[data-id="' + q.id + '"]'); if (!f || !f.classList.contains("one")) return false;
      f.setAttribute("aria-label", colon(T(nameOf(q)), in2(q.x) + ", " + in2(q.y) + " · " + in2(q.w) + " × " + in2(q.h) + " " + un()));
      return true;
    }
    // what the layer over the slide was laid for: the choice and everything in hand that it shows
    function overSig() { return E.typing || E.crop || E.stepIn || E.trigIn || E.brush || E.tool || E.dt || E.dash || E.mode !== "slide" ? "" : "s:" + E.sel.join(",") + "|" + E.ppi + "|" + (gridOn() ? 1 : 0) + "|" + un() + "|" + phLang() + "|" + (darkGround() ? 1 : 0); }
    function drawStage() { if (PORTAL.ledger) PORTAL.ledger.did("drawStage"); E.drawnPic = null; drawStage0(); if (E.mode === "slide" && !E.idPv) E.drawnPic = docPic(); }      // the picture the stage now shows (plan step OL-2p: `drawPart`)
    function drawStage0() {
      var t = drawDoc(), L = look(), S = C.size(L), Pl = pal(), c = cv(), list, g = c.ground || {};
      if (E.which === "main") list = C.resolve(t, { title: wordsOf("main").title, lead: wordsOf("main").lead }, { editor: 1 }).objs;
      else if (E.mode === "slide") { list = (c.objs || []).map(copy); g = groundNow(); }
      else list = lockNow() ? [] : (c.objs || []).map(copy);      // a slide from the theme's own file that stands locked: drawn whole on its own layer (paintUp), nothing of the canvas over it
      list = idWear(list);                                          // an idea previewed is worn by the drawing alone (plan step RG2)
      E.drawnAll = list; list = list.filter(function (q) { return !q.hide; });
      E.drawn = list;
      var fu = fromFile() ? upNow() : null, gc = fu ? ((fu.data.screen || {}).ground || {}).color || "#FFFFFF" : C.ink(g.c, Pl) || "#FFFFFF", D = E.draw;
      D.textContent = "";
      D.style.cssText = "position:relative;overflow:hidden;width:" + S.w * PX + "px;height:" + S.h * PX + "px;background:" + (fu ? "#FFFFFF" : gc);
      if (E.hero) heroStage(D);                                      // the band's own ground, one colour or its gradient (observation 458)
      paintUp(lockNow());
      // a file's slide made editable (step S8): what its layout and master draw, at the file's own size, under its objects (each drawn from the file)
      E.fd = fu && P.shell && P.shell.present && P.shell.present.file ? P.shell.present.file(fu.data.screen, fu.data.parts, S) : null; if (E.fd) E.fd.under(D);
      var gpi = upNow() ? null : C.groundPic(D, g, files(), PX, Pl); if (gpi) gpi.classList.add("ed-gpic");      // its picture: the theme's ground picture, or one of its pictures
      if (E.dt) { var F9 = C.tileFace(); gc = F9.ground; if (F9.dark) list = C.reface(list, true); D.style.background = "transparent";
        // a tile's thing in hand is never cut at a slide's size (observation 346): the page round it as large as the thing
        list.forEach(function (q9) { var w9 = Math.max(S.w, (q9.x || 0) + (q9.w || 0)), h9 = Math.max(S.h, (q9.y || 0) + (q9.h || 0)); D.style.width = w9 * PX + "px"; D.style.height = h9 * PX + "px"; }); }      // a table typed in place on a dashboard: in the tile's face, over the tile (plan step U3b)
      if (E.mode === "slide") { drawSlide(D, list, L, Pl, gc); tbSync(); return; }
      if (E.which === "main" && L.band) { var mn = list.filter(function (q) { return q.k === "main"; })[0], tl = list.filter(function (q) { return q.k === "title"; })[0], st = list.filter(function (q) { return q.k === "subtitle"; })[0];
        var low = Math.max(tl ? tl.y + tl.h : 0, st ? st.y + st.h : 0), topM = mn ? mn.y : low + 0.3, bh = topM > low ? (low + topM) / 2 : low, bd = el("i", { class: "ed-band", "aria-hidden": "true" });
        bd.style.cssText = "position:absolute;left:0;top:0;width:100%;height:" + bh * PX + "px;background:" + (C.ink("deep", Pl) || C.ink("dark", Pl)); D.appendChild(bd); }
      C.draw(D, list, { px: PX, look: L, palette: Pl, files: files(), ground: gc, words: wordsOf(E.which), which: E.which, page: 3, pages: 8, editor: true, file: E.fd ? E.fd.file : null, straight: typingThis });
      if (E.which === "main" && E.pref.sample) sampleTiles(D, list, L, gc);
      if (E.which === "main") list.filter(function (q) { return q.k === "main"; }).forEach(function (q) { if (E.pref.sample) return; var n = D.querySelector('[data-cv="' + q.id + '"]'); if (n) { var mw = el("span", { class: "ed-mainw", text: T("Main area · each page's content") }); mw.style.color = C.ink("grey", pal()) || ""; n.appendChild(mw); } });
    }
    // a slide as it is made: its theme's parts and its own things by the canvas's renderer; a title or a subtitle with no words yet shows
    // where they are typed (in the quiet colour: never presented, never in a file); with nothing of its own on it, the theme's place for
    // content says what the bar below adds; its charts live, drawn by their own pages (as the slide shows them when it is read)
    function slideWords(q) { return q.k === "title" ? "Add a title" : "Add a subtitle (optional)"; }
    // a layout's place that holds nothing yet (plan step S12c; PORTAL.canvas.unfilled: a text with no words, a picture with no file, each
    // marked `ph`): on this screen alone it says what it is for, in the quiet colour, inside a dashed edge. A text's place is typed over
    // (a click on it chosen, Enter, or a letter typed while it is chosen: it starts from nothing, in the role its layout gave it, a list's
    // first point or a heading); a picture's takes a file (a double click or Enter chooses one, a file dropped on it fills it, and so does
    // the panel). Left empty it stays, as a presentation program's does, and is never read, presented or written to a file (PORTAL.canvas.resolve)
    function isPlace(q) { return !!q && E.mode === "slide" && q.of !== "theme" && C.unfilled(q); }
    function placeNow(q) { return isPlace(q) && !(E.typing && E.typing.id === q.id); }
    function placeWords(q) { var r = ((q.paras || [])[0] || {}).r; return r === "h" ? "Add a heading" : "Add a text"; }
    function placeView(q) { var x = copy(q), r = ((q.paras || [])[0] || {}).r, p = { t: T(placeWords(q)) }; if (r) p.r = r; x.paras = [p]; return x; }      // the place as it is drawn: its hint where its words will stand
    function hintAt(q) { return C.hintInk(q, cv().objs || [], C.ink(groundNow().c, pal()), pal()); }      // the ink a hint can be read in, on the slide's own ground or on what stands behind it (step SL1, F225)
    function placeDress(n) { n.classList.add("ed-phw", "cv-guide"); n.style.color = hintAt(null); n.removeAttribute("translate"); }
    function placeAt(p) { return ownObjs().filter(function (q) { return q.k === "pic" && isPlace(q) && !q.hide && p.x >= q.x && p.x <= q.x + q.w && p.y >= q.y && p.y <= q.y + q.h; }).pop() || null; }      // the picture's place under a point (the one on top)
    function placePick(q) {                                           // a file is chosen for a picture's place (a press, Enter or F2 on it): the ways open right under its words
      var id = q.id;
      bringIn({ from: "place", at: E.over.querySelector('.ed-o[data-id="' + id + '"] .ed-phdrop span'), makes: ["pic"], done: function (f) { var x = objOf(id); if (f && x) picReplace(x, f).then(null, function (e) { say(e && e.message || "This picture could not be read."); }); } });
    }
    function placesOf(k) { return ownObjs().filter(function (q) { return q.k === k && isPlace(q) && !q.hide; }).sort(function (a, b) { return Math.abs(a.y - b.y) > 0.15 ? a.y - b.y : a.x - b.x; }); }      // the places of a kind still empty, in reading order
    function pageNow() { var D0 = deckNow(), ct = D0 ? P.shell.decks.counts(D0.id) : null; return ct ? { page: ct.of["slide-" + E.sid] || 0, pages: ct.last } : { page: 1, pages: 1 }; }      // its number and the last one, by the presentation's one count (step PS1)
    function drawSlide(D, list, L, Pl, gc) {
      var ph = {}, pg = pageNow(); E.pgAt = JSON.stringify(pg); var own = list.some(function (q) { return q.of !== "theme"; });
      list.forEach(function (q) { if (q.of === "theme" && isHead(q) && !q.t && !(E.typing && E.typing.id === q.id)) { q.t = T(slideWords(q)); q.hint = 1; ph[q.id] = 1; } });
      var plc = {}; list = list.map(function (q) { if (q.k === "text" && placeNow(q)) { plc[q.id] = 1; return placeView(q); } return q; });      // a layout's places for text say what they are for
      E.drawn = list.filter(function (q) { return !C.stepsHid(q); });      // steps with no strip are no thing on the slide (step PS1)
      if (!own) { var mn = (C.canvas(E.W.doc, "main").objs || []).filter(function (q) { return q.k === "main"; })[0];
        if (mn && list.some(function (q) { return isHead(q) && !q.hide && meets(mn, q.x, q.y, q.w, q.h); })) mn = null;      // a layout that stands its title in the main area (Title, Section header): its words are not written over
        if (mn) { var gd = el("div", { class: "ed-mainh", "aria-hidden": "true" }, [el("span", { text: T("Add a text, a shape, a table, a picture or an icon from the bar, or drop a picture here") })]); gd.style.cssText = "left:" + mn.x * PX + "px;top:" + mn.y * PX + "px;width:" + mn.w * PX + "px;height:" + mn.h * PX + "px;color:" + (C.ink("grey", Pl) || ""); D.appendChild(gd); } }
      var opt = { px: PX, look: L, palette: Pl, files: files(), ground: gc, which: "slide", page: pg.page, pages: pg.pages, count: true, editor: true, tile: !!E.dt && E.dt.k === "text", all: E.drawnAll, chart: liveChart, lenses: E.lens, typed: tbTyped, straight: typingThis };
      if (E.lens && P.chipf && E.mode === "slide" && !E.dash) P.chipf.lay(list, E.lens);      // its filter chips where they start, into the views its charts are drawn under (plan step Y8)
      C.draw(D, list, opt);
      if (E.stepIn && stepIds().indexOf(E.stepIn) < 0) E.stepIn = "";      // a step taken back or removed since: put down
      var stw = E.stepIn ? C.stepShow(D, E.stepIn, { editor: true, now: true }) : null; E.stepWays = stw ? stw.ways : null;      // the step in hand (step S14b)
      Object.keys(ph).forEach(function (id) { var n = D.querySelector('[data-cv="' + id + '"]'); if (n) { n.classList.add("ed-phw"); n.style.color = hintAt(objOf(id)); n.removeAttribute("translate"); } }); headsLay();
      Object.keys(plc).forEach(function (id) { var n = D.querySelector('[data-cv="' + id + '"]'); if (n) placeDress(n); });
      var K = P.slideKit; if (K && K.fit) setTimeout(function () { if (E.draw && E.draw.isConnected && !E.shut) K.fit(E.draw); }, 60);
    }
    function objMax() { return E.wide ? C.LIMITS.pobjs : C.LIMITS.objs; }      // a slide made of a delivered page holds what the page held (round step R8b)
    function liveChart(q) {
      var nd = P.farNode ? P.farNode({ id: q.id, type: "far", from: q.from, std: q.std, kpi: q.kpi, name: q.name }, function () { clearTimeout(E.chT); E.chT = setTimeout(function () { if (!E.shut && !E.typing) { if (E.pfx) E.pfx.kept(); drawAll(); if (E.panel) E.panel.paint(); } }, 60); }, { lenses: E.lens, change: function (it, d2, alone) { chSet(objOf(q.id) || q, function () { return d2; }, "", alone); },
        act: function (k) { if (E.shut || !objOf(q.id)) return; if (k === "change") choose([q.id]); else if (k === "from") chartWin(q.id); else if (k === "alive") chAlive(q.id); else if (k === "remove") { choose([q.id]); act("remove"); } } }) : null;      // its three dots (plan step U5): its options in the panel, Figures from… the one chart window in its place, Remove
      if (nd) nd.classList.add("slv-tile");
      return nd;
    }

    // ---- a chart on a slide (plan step S14; the owner's observation 11): live, drawn by the page its figures come from, with a view of
    // its own kept with the slide (11b: its own filters, whatever that page is filtered to; a click on one of its marks filters the
    // charts of that page that stand here, and the slide reads again as it was kept once it is left); a chart changed here is the
    // slide's own and the page's tile stays as it is (11a). The Chart chip opens the one window that adds a chart (`chartWin`): a chart of a
    // dashboard as it stands there, or a new one made from a data source; its panel changes the chart's form, measure, grouping,
    // months and the members it lights, its title, figures and legend, its colours and its look. What reads a page (its forms, measures,
    // groupings, months) is the engine's (`PORTAL.kpiLive.eng[page]`: `about`, `as`, `pin`, `ask`, `figures`, `chartOf`); the
    // screen only says what is chosen. On a theme's pages the chip is off ("Charts stand on slides", 11c)
    function chLive() { return P.kpiLiveOf ? P.kpiLiveOf() : P.kpiLive || { eng: {}, pages: {}, bare: {} }; }
    // the pages a chart's figures can come from: the portal's pages of figures this company has, then the reader's data sets
    function chPages() { return P.farPages(); }
    function chEng(k) { return P.farEng(k); }
    function chName(k) { var p = chPages().filter(function (x) { return x[0] === k; })[0]; return p ? p[1] : chLive().pages[k] || (P.shell.title ? P.shell.title(k) : k); }
    // the engine's windows (a page's own window, Edit the figures, figures typed) stand over the screen in the one root that wears the pages' look
    function wgRoot() { return P.overRoot(); }
    // ---- the one window that adds a chart, a figure or a table of figures (step AC1; the owner's observation 493: "This screen should be a
    // single source engine for selecting or adding a tile, be it in a presentation or dashboard"), one code on slides and on dashboards. Two
    // ways stand on its top. Add an existing chart: a row of every dashboard (PORTAL.farDashes), under it the chosen one's charts drawn live
    // in the slide's theme as they come into view (PORTAL.chooser.live; round step R17, observation 53), one or many ticked across dashboards
    // and placed in the order ticked (step AM1, observation 311), live from their source or as My own copy. Create a chart: the engine's one
    // builder (PORTAL.farNew) inside this window, never in a second one: its title, its data source with nothing chosen, then the forms, the
    // chart and every option. Nothing of a page is read or counted before it is chosen.
    // `into`: a chart of the slide whose figures are chosen anew, or a thing changed into a chart: its place and size stay, one is picked.
    // `form`: Create a chart with that form chosen (an infographic of the Blocks gallery that is a chart)
    function chartWin(into, form) {
      if (!P.chooser) return;
      var q0 = into ? objOf(into) : null, place = !E.dash && isPlace(q0), mine = E.dash ? String(O_DASH.api.key || "") : "", pages = P.farDashes(), many = !into;
      function has(k) { return !!k && pages.some(function (p) { return p[0] === k; }); }
      function nameOf(k) { return pages.filter(function (p) { return p[0] === k; }).map(function (p) { return p[1]; })[0] || ""; }
      var st = { way: form || !pages.length ? "new" : "have", from: has(q0 && q0.from) ? q0.from : has(mine) ? mine : "", ticks: [], mode: "live" }, have = {}, win = null, now = null, host = null, box = null;
      var toks = E.dash ? "" : C.tokens(eff()), dark = E.dash ? (document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "") : darkGround() ? "dark" : "";
      function off(way) { return function () { return st.way !== way; }; }
      // the charts of the dashboard chosen; null while its rows are being read
      function list() {
        var k = st.from; if (!k || have[k]) return have[k] || null;
        var w = P.farReady(k); if (w) { w.then(function () { if (win && P.chooser.current() === win) win.paint(); }); return null; }
        return (have[k] = P.farTiles(k, true).filter(function (x) { return x.form !== "text"; }));
      }
      function ticked(k) { return st.ticks.filter(function (t) { return t.src === k; }); }
      function tick(x) {
        var was = st.ticks.filter(function (t) { return t.src === st.from && t.key === x.key; })[0];
        if (!many) st.ticks = []; else if (was) { st.ticks.splice(st.ticks.indexOf(was), 1); return; }
        st.ticks.push({ src: st.from, key: x.key, spec: x.spec });
      }
      function counted(n) { return n + (n === 1 ? " chart or figure" : " charts and figures"); }
      // Create a chart stands in the screen's own root for the engine's windows (`wgRoot`), taken into this window while it is open
      function builder() {
        host = wgRoot().host; host.classList.add("cz-keys"); box = el("div", { class: "wg-box wg-in" }); host.shadowRoot.appendChild(box);
        P.farNew(host.shadowRoot, function (k, d) { if (!E.shut && d) chPlace({ from: k, kpi: E.dash ? d : Object.assign(d, { tt: 1 }) }, into); }, { mine: mine, seed: form ? { form: form } : null, ok: goNew(), pane: {
          put: function (n, w) { box.textContent = ""; box.appendChild(n); now = w; if (win) win.foot(); }, told: function () { if (win) win.foot(); } } });
        return host;
      }
      function goNew() { return into ? "Put it in its place" : E.dash ? "Add to the dashboard" : "Add to the slide"; }
      win = P.chooser.open({ id: "ed-chart-win", title: T(place ? (q0.fig ? "Add a figure" : "Add a chart") : into ? "Another chart in its place" : "Add a chart"), lede: T(place ? "It fills the place you pressed." : into ? "Its place and size stay." : "Take a chart you already have, or make a new one."), stateId: "ed-chart-state",
        search: { id: "ed-ch-find", at: "ed-ch-from", placeholder: T("Search charts and figures"), none: T("No chart of this dashboard has those words.") },
        go: { id: "ed-chart-make", words: T("Place the chart") },
        groups: [
          { id: "ed-ch-way", title: "", size: "way", choice: true, items: function () { return [
            { key: "have", name: T("Add an existing chart"), line: T("A chart or figure of a dashboard you already have"), icon: ["M9 9h11a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1z", "M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"], attrs: { "data-way": "have" } },
            { key: "new", name: T("Create a chart"), line: T("From scratch: choose the data, the form and the settings"), icon: ["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z", "M12 8v8", "M8 12h8"], attrs: { "data-way": "new" } }]; } },
          { id: "ed-ch-from", title: T("Dashboards"), chips: true, off: off("have"), sig: function () { return pages.map(function (p) { return ticked(p[0]).length; }).join(","); }, items: function () {
            return pages.map(function (p) { return { key: p[0], name: p[1], own: p[2], icon: p[2] ? CH_IC.grid : CH_IC.db, count: ticked(p[0]).length || null, attrs: { "data-page": p[0] } }; }); } },
          { id: "ed-ch-what", title: "", multi: many, off: off("have"), get wait() { return T(!st.from ? "Choose a dashboard to see its charts." : have[st.from] ? "This dashboard has no chart of its own to give." : "Reading the figures\u2026"); },
            note: function () { var l = have[st.from]; return l && l.length ? nameOf(st.from) + " \u00b7 " + T(counted(l.length)) : ""; }, named: function () { return nameOf(st.from); }, sig: function () { return st.from; }, items: function () {
              var l = list(); return l && l.length ? l.map(function (x, i) { return { key: x.key, name: x.said || x.name, own: !x.std, line: T(x.from ? "From another page" : x.std ? "As it stands on its page" : "Your own KPI on its page"), find: x.form, live: true, attrs: { "data-have": String(i), "data-form": x.form || null }, draw: P.farShot(x.spec, { id: "ed-th-" + i, tokens: toks, dark: dark }) }; }) : null;
            } },
          // Live or My own copy (one rule: PORTAL.farCopy): a page's own chart comes in following its page, or as its description, this place's own to change
          { id: "ed-ch-mode", title: T("How they come in"), off: function () { return st.way !== "have" || !many; }, sig: function () { return "mode"; }, body: function () {
            var seg = el("div", { class: "seg br-seg tp-hv-mode", role: "radiogroup", id: "ed-ch-modes", "aria-label": T("How they come in") });
            [["live", "Live from their source", "The chart keeps following its page: a tile of a page as that page has it"], ["copy", "My own copy", "The same figures and source, described here: yours to change"]].forEach(function (m) {
              var on = st.mode === m[0], b = el("button", { type: "button", class: "seg-b br-sg" + (on ? " on" : ""), role: "radio", "aria-checked": on ? "true" : "false", "data-v": m[0], title: T(m[2]) }, [el("span", { text: T(m[1]) })]);
              b.addEventListener("click", function () { st.mode = m[0]; Array.prototype.forEach.call(seg.children, function (c) { var o1 = c.getAttribute("data-v") === st.mode; c.classList.toggle("on", o1); c.setAttribute("aria-checked", o1 ? "true" : "false"); }); });
              seg.appendChild(b);
            });
            return seg;
          } },
          { id: "ed-ch-new", title: "", off: off("new"), sig: function () { return "new"; }, body: builder }],
        chosen: function (g) { return g === "ed-ch-way" ? st.way : g === "ed-ch-from" ? st.from : many ? ticked(st.from).map(function (t) { return t.key; }) : (ticked(st.from)[0] || {}).key; },
        pick: function (g, k) {
          if (g === "ed-ch-way") { st.way = k; return; }
          if (g === "ed-ch-from") { st.from = k; return; }
          var x = (have[st.from] || []).filter(function (y) { return y.key === k; })[0]; if (x) tick(x);
        },
        goWords: function () { return T(st.way === "new" ? goNew() : st.ticks.length > 1 ? "Place " + st.ticks.length + " charts" : into ? "Put it in its place" : "Place the chart"); },
        state: function () {
          var full = chFull(into); if (full) return { text: full, ok: false };      // a full tab says so before Add (step NF5, fault 13): nothing is placed, nothing dropped
          if (st.way === "new") { var s = now ? now.state() : null; return s ? { text: T(s.text), ok: s.ok } : { text: "", ok: false }; }
          var n = st.ticks.length, by = {}; st.ticks.forEach(function (t) { by[t.src] = 1; }); by = Object.keys(by).length;
          if (n > 1) return { text: T(n + " charts from " + by + (by === 1 ? " dashboard" : " dashboards") + ", placed in the order ticked."), ok: true };
          return n ? { text: T("That chart, as it stands on its page, with a view of its own."), ok: true } : { text: T(st.from ? "Pick a chart." : "Choose a dashboard in the row, then pick its charts."), ok: false };
        },
        make: function () { if (E.shut) return; if (st.way === "new") { if (now) now.make(); } else chMake(st, into); },
        closed: function () { window.removeEventListener("hashchange", left); if (!host) return; if (now) now.leave(); box.remove(); host.classList.remove("cz-keys"); document.body.appendChild(host); } });
      if (win) win.foot();
      // the page under it left (the browser's Back, a link): the window goes with it, as its Cancel. Here and not for every window: the Download
      // window stands while a report walks the pages by their addresses (shell/views.js)
      function left() { win.close(); }
      window.addEventListener("hashchange", left);
    }
    // Change into a chart (step AM1; the owner's observation 313, fault A: "a component can no longer be changed into a chart since OL-2
    // deleted its window ... it comes back on the editing screen"): a text or a picture, a slide's own or a dashboard's tile in hand,
    // opens the one Add a chart in its place; the chart picked takes its place and size. Where the core engine allows a chart
    function chIntoOk(q) { return !!q && (q.k === "text" || q.k === "pic") && !isHead(q) && !isPlace(q) && coreOn("chart") && (E.dash ? !!E.dt : E.mode === "slide" && q.of !== "theme" && !q.sp && !E.dk && !E.hero); }
    function chInto(q) {
      if (E.shut || !chIntoOk(q)) return;
      if (E.dash) { var id = E.dt.id; dtEnd(); chartWin(id); return; }      // the tile's thing let go first (what was typed is kept), then its place is the chart's
      chartWin(q.id);
    }
    // the tab shown on a dashboard full (step NF5, the owner's observation 239: "40 per tab"): the engine's one rule, its words in the language shown
    function chFull(into) { var w = ""; try { w = E.dash && !into && O_DASH.api.room ? O_DASH.api.room() || "" : ""; } catch (e) { w = ""; } return w ? T(w) : ""; }
    function chMake(st, into) {                                        // what was ticked: Live or My own copy by the engine's one rule, then one or many placed
      var full = chFull(into); if (full) { say(full); return; }
      var specs = st.ticks.map(function (t) { return P.farCopy(t.spec, into && E.dash ? "copy" : st.mode); }).filter(Boolean);
      if (specs.length === 1) chPlace(specs[0], into); else chPlaceMany(specs);
    }
    // a chart placed (or put in the place of one: `into`), one step of Undo
    function chPlace(spec, into) {
      if (E.shut) return;
      if (E.dash) { dashPlace(spec, into); return; }                    // on a dashboard: a tile of it, on the tab shown (plan step U2), or in the place of one (U5)
      var q = into ? objOf(into) : null;
      if (q && q.k === "chart") {
        var pl = isPlace(q); edit(function () { delete q.ph; delete q.fig; q.from = spec.from; delete q.std; delete q.kpi; delete q.name; if (spec.std) q.std = spec.std; else q.kpi = spec.kpi; if (spec.name) q.name = spec.name; E.changed = true; });
        choose([q.id]); say(pl ? "The chart is in its place." : "Its figures come from there now; its place and size stay."); return;
      }
      if (q && chIntoOk(q)) {                                          // a text or a picture changed into a chart (step AM1; observation 313): the chart takes its place, size, id and steps, one step of Undo
        var base = { k: "chart", x: q.x, y: q.y, w: q.w, h: q.h, from: spec.from }; if (spec.std) base.std = spec.std; else base.kpi = spec.kpi; if (spec.name) base.name = spec.name;
        var nq = C.obj(base, E.which); if (!nq) return; nq.id = q.id; ["shows", "se"].forEach(function (f) { if (q[f] != null) nq[f] = copy(q[f]); });
        edit(function () { var objs = cv().objs, i = objs.indexOf(q); if (i >= 0) objs[i] = nq; else objs.push(nq); E.sel = [nq.id]; E.changed = true; });
        E.panelKind = ""; focusSel(); say("A chart stands in its place now; its place and size stay. Undo gives the text or picture back."); return;
      }
      var at0 = E.chartAt || null; E.chartAt = null;                     // dropped by its chip (plan step U15f): it stands where it was dropped
      addAt("chart", null, at0 ? { chart: spec, at: at0 } : { chart: spec });
    }
    // several charts picked at once (step AM1; the owner's observation 311): on a dashboard each an ordinary tile on the tab shown, in
    // the order ticked (the engine's `placeAll`); on a slide each a live chart, laid in that order as a grid in the room left in the
    // place for content (two to a row, three from five charts). One step of Undo either way
    function chPlaceMany(specs) {
      if (E.shut || !specs.length) return;
      if (E.dash) { var ids = []; try { ids = O_DASH.api.placeAll ? O_DASH.api.placeAll(specs, "The charts were added, in the order picked.") || [] : []; } catch (e) { ids = []; } dashSay(!!ids.length, "This dashboard cannot take them here."); return; }
      var objs = cv().objs, room = objMax() - objs.filter(function (x) { return !x.sp; }).length;
      if (room < specs.length) { say("A page holds up to 80 things."); return; }
      var A = C.room(ownObjs(), E.W.doc).area, S = C.size(look()), n = specs.length, cols = n > 4 ? 3 : 2, rows = Math.ceil(n / cols), gap = 0.15;
      if (!A || A.w < 2 || A.h < 1) A = { x: 0.4, y: 0.4, w: S.w - 0.8, h: S.h - 0.8 };
      var w = r2((A.w - gap * (cols - 1)) / cols), h = r2(Math.max(1.2, (A.h - gap * (rows - 1)) / rows)), made = [];
      var pls = placesOf("chart"); pls = pls.length >= n ? pls.slice(0, n) : [];      // a layout's empty places for charts take them, where there is one for each (step SL1)
      specs.forEach(function (sp, i) {
        var pl = pls[i], base = pl ? { k: "chart", x: pl.x, y: pl.y, w: pl.w, h: pl.h, from: sp.from } : { k: "chart", x: r2(A.x + (i % cols) * (w + gap)), y: r2(A.y + Math.floor(i / cols) * (h + gap)), w: w, h: h, from: sp.from };
        if (sp.std) base.std = sp.std; else base.kpi = sp.kpi; if (sp.name) base.name = sp.name;
        var q = C.obj(base, E.which); if (q) { inSlide(q); made.push(q); }
      });
      if (!made.length) return;
      toolSet(""); E.chartAt = null;
      edit(function () { pls.forEach(function (q) { objs.splice(objs.indexOf(q), 1); }); made.forEach(function (q) { objs.push(q); }); E.sel = made.map(function (q) { return q.id; }); E.changed = true; });
      focusSel(); say("The charts were added, in the order picked. " + chSaysPress());
    }
    // a press on a mark of the one chart chosen goes to the chart (plan 5.3): the mark under the pointer in the slide's drawing is clicked,
    // as on the slide as it reads; its page's own address opens from the slide as it reads, never from here
    function chPress(id, e) {
      var sr = E.host.shadowRoot, n = sr ? sr.querySelector('[data-cv="' + id + '"]') : null; if (!n) return false;
      var O = E.over, was = O.style.pointerEvents, t = null; O.style.pointerEvents = "none";
      try { t = sr.elementFromPoint(e.clientX, e.clientY); } catch (x) { t = null; } finally { O.style.pointerEvents = was; }
      if (!t || !n.contains(t)) return false;
      if (t.closest && t.closest(".wg-fromgo")) { say("Its page opens from the slide as it reads."); return true; }
      t.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, composed: true, clientX: e.clientX, clientY: e.clientY, view: window }));
      return true;
    }
    // what a chart's panel reads: its page's engine and what it says of the chart (its description, the forms that can show it, the
    // page's measures, groupings and months, the members it can light)
    // asked by every row of the panel as it paints: read once for the chart as it stands, its page's engine and that page's data
    // (plan step PF1: nothing by the clock; a changed chart, another engine or new data is a new question)
    function chAbout(q) {
      var e = q && q.from ? chEng(q.from) : null, sig = q ? JSON.stringify([q.id, q.from, q.std || "", q.kpi || null, q.name || ""]) : "", dat = e && e.print ? e.print() : null, M = E.chMemo;
      if (M && M.sig === sig && M.e === e && M.dat === dat && dat) return M.v;
      var a = null; try { a = e && e.about ? e.about({ id: q.id, std: q.std, kpi: q.kpi, name: q.name }) : null; } catch (x) { a = null; }
      if (a && a.d && q.kpi) a = Object.assign({}, a, { d: P.farTitled({ k: "chart", from: q.from, kpi: a.d }).kpi });      // its title as it reads now (step R-Behind)
      var v = { e: e, a: a, d: a && a.d }; E.chMemo = { sig: sig, e: e, dat: dat, v: v }; return v;
    }
    function chMonths(a, k) {                                         // the months of a quick choice ("" all of them)
      var M = (a && a.months) || [], last = M[M.length - 1];
      if (!k || !last) return [];
      if (/^l\d+$/.test(k)) return M.slice(-(+k.slice(1)));
      if (/^y\d{4}$/.test(k)) return M.filter(function (m) { return m.slice(0, 4) === k.slice(1); });
      return [];
    }
    function chMonthWords(list) {
      if (!list || !list.length) return "All months";
      var m = function (k) { return CH_MON[+String(k).slice(5, 7) - 1] || String(k); }, a = list[0], b = list[list.length - 1];
      if (a === b) return m(a) + " " + a.slice(0, 4);
      return a.slice(0, 4) === b.slice(0, 4) ? m(a) + " to " + m(b) + " " + b.slice(0, 4) : m(a) + " " + a.slice(0, 4) + " to " + m(b) + " " + b.slice(0, 4);
    }
    // a value of a chart changed (`fn` on its description): the chart becomes the slide's own description (a standard KPI of its page
    // too: its page's tile stays as it is, 11a), checked by its page's own rule first: what it cannot show is said, nothing is changed
    function chSet(q, fn, said, alone) {
      var A = chAbout(q); if (!A.e || !A.d) { say("Drawn as its page draws it: put another chart of it here to change it."); return; }
      var d = JSON.parse(JSON.stringify(A.d)), d2 = fn(d) || d, why = A.e.fits ? A.e.fits(d2) : "";
      if (why) { say(why); if (E.panel) E.panel.paint(); return; }
      // a title a person typed is marked so with the slide's chart (`tt`: 1 the title, 2 a living block's name; step R-Behind, decision 10245). The engine knows no such mark: it is kept over every change here, the words with it
      var tt = +(q.kpi || {}).tt || 0; if (d2.tt === undefined && tt) { d2.tt = tt; if (tt & 1) d2.title = q.kpi.title; } if (!d2.tt) delete d2.tt;
      edit(function () { q.kpi = d2; if (q.std) { if (!q.name && A.a && A.a.name) q.name = A.a.name; delete q.std; } E.changed = true; }, alone ? {} : { burst: true });      // `alone`: a step of Undo of its own, however fast two follow (a pivot's every act, step PT1b)
      if (said) say(said);
    }
    // a row whose field opens a list, and a chart's options as rows: made once for every place by PORTAL.optRows (step EN7; widgets/optrows.js);
    // here only what is this screen's own: how a list opens on it, and how a chart's option is named and read
    function chIo(nowOf, pre, idPre) {
      return { now: nowOf || function (k) { var x = one1(); return x && x.k === "chart" ? chRow(x, k) : null; }, pre: pre || "ch.o.", theme: function () { var P0 = pal(); return pre === "o." ? dTheme() : TOKN.slice(0, 7).filter(function (t) { return P0[t[0]]; }).map(function (t) { return [P0[t[0]], t[1]]; }); }, menu: function (b, key, m) { return menuOpen(b, { kind: key }, m); },
        id: function (k) { return idPre ? idPre + k.replace(/[^a-z0-9]+/gi, "-") : CH_ID[k] || "ed-ch-o-" + k.replace(/[^a-z0-9]+/gi, "-"); } };
    }
    // what a click on a chart of a slide does, by the switch "A chart built by dragging" (step CP1a, C4): here a part's card, read or presented a filter
    function chSaysPress() { return coreOn("chbox") ? "Here a click on a part opens its card; read or presented, a click on a mark filters it." : "Chosen, a click on a mark filters it here."; }
    function chMenuRow(key, label, id, opts, words, multi) { return P.optRows.pick(chIo(), key, label, id, opts, words, multi); }
    // every option of the chart, as its page's engine says them (round step R18; the owner's observation 54: "I need full chart options
    // to change anything and everything"): the engine gives the options as plain rows in sections (`opts`) and sets one by its key
    // (`put`, checked by its own rules); here each row only becomes a row of the one panel builder. No rule of a chart stands here:
    // a new choice of a chart is a row of the engine and shows without a change of this screen.
    function chOpts(q) { var A = q ? chAbout(q) : null; if (!A || !A.e || !A.d || !A.e.opts) return null; if (A.o === undefined) { try { A.o = A.e.opts(A.d, { box: true }) || null; } catch (x) { A.o = null; } } return A.o; }
    function chRow(q, k) { var O = chOpts(q); return O ? optRowOf(O, k) : null; }
    function chSig(q) { var O = chOpts(q); return O ? (O.cards || O.secs).map(function (s) { return s.rows.filter(function (r) { return !r.off; }).map(function (r) { return r.k + (r.kind === "seg" ? r.opts.length : ""); }).join(","); }).join("|") : "-"; }
    function chOptRows(sec, nowOf, pre, idPre) { return P.optRows.rows(sec, chIo(nowOf, pre, idPre)); }      // `nowOf`, `pre`, `idPre`: a dashboard tile's options through the same rows (plan step U3)
    // a chart on a slide: its cards. The Chart card and the cards of its options are the ones a dashboard's tile shows (`chartCard`,
    // `optCards` in editor/pane.js, plan step OL1); here only what a slide's chart is asked through (its page's engine, `chAbout`)
    function chartOwn(list) {
      var q = list[0];
      if (q && q.tb) return [lkCard({ there: function () { return !!lkTable(one1()); }, go: function () { var t = lkTable(one1()); if (t) choose([t.id]); }, where: "Table on this slide",      // a linked chart (step N15e): what it is linked to, its form, its title, the table shown or hidden, its colour
        c1: function () { var x = one1(); return x && x.c1 || "brand"; } })].concat(tileLookSecs(q), [sizeSec(list), arrangeSec(list, true)]);
      var A = chAbout(q), a = A.a, d = A.d, e = A.e, SP = P.shell.pages, fm = /^page-(.+)$/.exec(q.from || ""), figs = fm && SP && SP.figures && SP.can && SP.can() ? SP.figures(fm[1]) : null;
      var theme7 = function () { var P0 = pal(); return TOKN.slice(0, 7).filter(function (t) { return P0[t[0]]; }).map(function (t) { return [P0[t[0]], t[1]]; }); };
      var now = function () { var x = one1(); return x && x.k === "chart" ? chAbout(x) : { a: null, d: null, e: null }; }, rows0 = [];
      if (figs) rows0.push({ ctl: "button", key: "ch.figs", label: "Its figures", id: "ed-ch-figs", icon: CH_IC.grid, words: "Edit the figures", act: function () {
        var x = one1(); if (!x || !e || !e.figures) return; e.figures(x.from, wgRoot(), function (r, was, now) { setTimeout(function () { if (!E.shut) { E.chMemo = null; drawAll(); if (E.panel) E.panel.paint(); } }, 120); say("The figures were changed: its charts show them now."); if (was && now) { pushUndo({ fg: { from: x.from, was: was, now: now } }); paintTop(); } });
      } });
      var figRows = rows0; rows0 = [];
      // its page and the view the slide keeps, one line each (plan step NF3: a slide's chart has no head, three dots or arrow; the
      // reading-time way is plan step Y12's): "Its page" opens the page its figures come from (PORTAL.farGo, the arrow's own rule);
      // "Its view" takes back what a click on a mark filtered here (the slide's lens of that page) and what was changed for the moment
      var lensOf = function (x) { var L0 = x && E.lens && E.lens[x.from], H0 = P.farNode && P.farNode.held ? P.farNode.held(E.lens) : null, n = 0; try { n = L0 && L0.count ? +L0.count() || 0 : 0; } catch (er) { n = 0; } return { L: L0, H: H0, on: n > 0 || !!(H0 && x && H0[x.id]) }; };
      if (P.farWhere && P.farWhere(q.from)) rows0.push({ ctl: "button", key: "ch.page", label: "Its page", id: "ed-ch-page", icon: ["M7 17L17 7", "M9 7h8v8"], words: "Open its page", act: function () {
        var x = one1(); if (x && x.k === "chart" && P.farGo) P.farGo(x.from);
      } });
      if (d) rows0.push({ ctl: "button", key: "ch.view", label: "Its view", id: "ed-ch-view", icon: ["M4 12a8 8 0 1 0 3-6.2", "M4 4v5h5"], words: "Back to the kept view", off: function () { return !lensOf(one1()).on; }, act: function () {
        var x = one1(), V = lensOf(x); if (!x || !V.on) return;
        try { if (V.L && V.L.clear) V.L.clear(); } catch (er) {} if (V.H) delete V.H[x.id];
        E.chMemo = null; drawAll(); if (E.panel) E.panel.paint();
      } });
      var fs = d ? (a.forms || []).slice() : null; if (fs && !fs.some(function (f) { return f[0] === d.form; })) fs.push([d.form, d.form]);      // every form that can show the chart as it stands, each as its own drawing (the engine's `about().forms`)
      var O = d ? chOpts(q) : null, CX = { opts: O && O.cards ? O : null, io: chIo(), k: function (n) { return "ch." + n; }, id: function (n) { return "ed-ch-" + n; }, form: d ? d.form : "", forms: fs, no: (d && a.noforms) || [], art: function (f) { return e.art(f); },
        from: function () { var x = one1(); return x ? chName(x.from) : ""; }, fromGo: function () { var x = one1(); if (x && x.k === "chart") chartWin(x.id); }, fromTip: "Its figures from another page, or another chart of it",
        own: !!d, memo: "memo", memoPlace: "A line under it", titlePlace: function () { return T("Its title"); },
        months: d ? a.months : [], fmonth: function () { var A2 = now(); return A2.d && A2.d.f.month || []; },
        canLit: !!(d && a.members.length), members: function () { var A2 = now(); return (A2.a && A2.a.members) || []; },
        alive: !!(d && BLK && BLK.alive && BLK.alive(d, a)), aliveGo: function () { var x = one1(); if (x && x.k === "chart") chAlive(x.id); },
        web: function () { var x = one1(); return x && x.k === "chart" && P.anywhere ? P.anywhere.clean({ from: x.from, kpi: x.kpi, std: x.std, name: x.name || P.farTitle(x) || chName(x.from) }) : null; },
        figs: figRows, more: rows0, summary: function () { var x = one1(); return x ? { own: chName(x.from) } : ""; },
        note: d ? "Live: drawn by its page from its data. " + chSaysPress() + " The slide keeps its own view." : "Drawn as its page draws it, under that page's filters: put another chart of it here to give it a view of its own." }, out = [chartCard(CX)];
      var colours = [
        { ctl: "colour", key: "ch.c1", label: "Colour", id: "ed-ch-c1", theme: theme7, show: function () { var x = one1(), v = x && x.f && x.f.acc || "brand"; return { hex: C.ink(v, pal()), words: tokName(v) }; } },
        { ctl: "colour", key: "ch.c2", label: "Others", id: "ed-ch-c2", theme: theme7, when: function () { var x = one1(), A2 = x ? chAbout(x) : null; return !!(A2 && A2.d && A2.d.lit && A2.d.lit.length); },
          alpha: function () { var x = one1(); return x && x.f && x.f.oa != null ? x.f.oa : 55; },
          show: function () { var x = one1(), xf = x && x.f || {}, v = xf.oth || xf.acc || "brand", al = xf.oa != null ? xf.oa : 55; return { hex: C.ink(v, pal()), words: tokName(v), alpha: al, hint: al ? al + "% transparent" : "" }; } }];
      return out.concat(optCards(O ? O.cards || O.secs : [], null, null, null, CX.opts ? chartRows(CX, colours) : colours, function (id) { var x = one1(), O2 = x ? chOpts(x) : null; return O2 ? O2.secs.filter(function (y) { return y.id === id; })[0] : null; }).concat(ftSecs({ key: "ch.tv", id: function () { var x = one1(), X1 = x && x.k === "chart" ? chAbout(x) : null; return X1 && X1.d && X1.d.form === "table" ? x.id : ""; },
        table: function () { var X1 = chAbout(one1()); return X1.e.table(Object.assign({}, X1.d, { id: "" })); }, put: function (l) { chPut(one1(), "o.cv", l, {}); return true; } })),
        tileLookSecs(q), [sizeSec(list), arrangeSec(list, true)]);
    }
    // the panel's values of a chart (`ch.` keys): read from its description, set through chSet (its colours on the chart itself)
    function chGet(q, k) {
      if (q.tb && k.indexOf("l.") === 0) return lkGet(q, k.slice(2));
      if (k === "c1") return q.f && q.f.acc || "brand"; if (k === "c2") return q.f && (q.f.oth || q.f.acc) || "brand";      // its own colour and the others': values of its look (`acc`, `oth`, `oa`: plan step OL2)
      if (k.indexOf("tv.") === 0) return ftGet(k.slice(3));
      if (k.indexOf("o.") === 0) { var r0 = chRow(q, k.slice(2)); return r0 ? r0.v : undefined; }
      var d = chAbout(q).d; if (!d) return undefined;
      if (k === "form") return d.form; if (k === "m") return d.m; if (k === "by") return d.dims[0] || "";
      if (k === "months") { var A = chAbout(q).a, f = d.f.month || [], hit = ["", "l1", "l3", "l6", "l12"].concat(((A && A.months) || []).map(function (m) { return "y" + m.slice(0, 4); })).filter(function (c) { return JSON.stringify(chMonths(A, c)) === JSON.stringify(f); })[0]; return hit != null ? hit : "~"; }
      if (k === "lit") return (d.lit || []).slice();
      if (k === "title") return d.title || ""; if (k === "lab") return !P.plot.mute(d.form, d.lab); if (k === "leg") return d.leg || ""; if (k === "look") return d.look || "";
      return undefined;
    }
    function chPut(q, k, v, o) {
      o = o || {};
      if (q.tb && k.indexOf("l.") === 0) { lkPut(q, k.slice(2), v, o); return; }
      if (q.tb && k === "c1") { colourEdit(function () { var t = tokOf(v), l1 = t && P.tables.linkPut(q, "colour", t === "brand" ? "" : t); if (!l1) return; if (l1.c1) q.c1 = l1.c1; else delete q.c1; E.changed = true; }, o); return; }      // a linked chart keeps its colour as the table's link does, `c1`, which its drawing reads (step AF-A, audit AU2 F13: it was written into the look's `acc`, which it never reads)
      if (k === "c1" || k === "c2") {
        colourEdit(function () { if (o.cancel) return; var t = tokOf(v); if (!t) return; var lf = C.lookWrite(q.f, k === "c1" ? "acc" : "oth", t); if (lf && k === "c2" && o.alpha != null && isFinite(+o.alpha)) { var a2 = Math.max(0, Math.min(95, Math.round(+o.alpha))); lf = C.lookWrite(lf, "oa", a2 === 55 ? undefined : a2); } if (lf) q.f = lf; else delete q.f; E.changed = true; }, o);
        return;
      }
      if (k.indexOf("tv.") === 0) { ftSet(k.slice(3), v, o); return; }
      if (k.indexOf("o.") === 0) {                                   // one option by its key: set and checked by its page's own rule
        var A0 = chAbout(q), ok = k.slice(2); if (!A0.e || !A0.d || !A0.e.put) return;
        if (ok === "title" && !o.live) v = String(v || "").trim();
        var r1 = A0.e.put(A0.d, ok, v);
        if (!r1 || r1.why || !r1.d) { if (!o.live) say((r1 && r1.why) || "This chart cannot be shown that way."); if (E.panel) E.panel.paint(); return; }      // a figure half typed is refused without a word: the reason is said once it is typed whole (F333)
        if (ok === "name") { E.chMemo = null; paintPanel(); if (E.panel) E.panel.paint(); return; }
        if (ok === "title") r1.d.tt = r1.d.title ? 1 : 0;      // typed: a person's own, whatever it reads (step R-Behind)
        chSet(q, function () { return r1.d; }, "", ok === "pv" || ok === "mv"); return;
      }
      // its form and its months are written by the engine's one writer, a tile's too (`put`: step AF-G, the audit's finding F8)
      if (k === "form" || k === "months") {
        var A = chAbout(q); if (!A.e || !A.d || !A.e.put) return; var r2 = A.e.put(A.d, k === "form" ? "form" : "f.month", k === "form" ? v : chMonths(A.a, v));
        if (!r2 || r2.why || !r2.d) { say((r2 && r2.why) || "This chart cannot be shown that way."); if (E.panel) E.panel.paint(); return; }
        chSet(q, function () { return r2.d; }); return;
      }
      if (k === "m") { chSet(q, function (d) { d.m = v; if (d.m2 === v) d.m2 = ""; }); return; }
      if (k === "by") { chSet(q, function (d) { d.dims[0] = v; if (d.split === v) d.split = ""; delete d.lit; }); return; }
      if (k === "lit") { chSet(q, function (d) { if (v && v.length) d.lit = v.slice(0, 60); else delete d.lit; }); return; }
      if (k === "title") { var tt = String(v || "").replace(/\s+/g, " ").slice(0, 80); if (!o.live) tt = tt.trim(); chSet(q, function (d) { d.title = tt; d.tt = tt ? 1 : 0; }); return; }
      if (k === "lab") { chPut(q, "o.lab", !!v, o); return; }
      if (k === "leg") { chSet(q, function (d) { d.leg = v; }); return; }
      if (k === "look") { chSet(q, function (d) { d.look = v; }); return; }
    }
    // a table made a chart (decisions 547 to 549): the rows under its header row and over its total row, each figure read as it was typed
    // (PORTAL.canvas.tnum, whatever its format), the header row's words the columns' names, a column written as currency a measure of
    // money in the company's currency and one written as a per cent averaged (the reader's own rules for a column's name); kept as figures
    // of one's own and drawn by the fixed rule of a deck's table brought in (`chartOf`). The chart takes the table's place, one step of
    // Undo gives the table back
    function tbChart() {
      var q = tbNow(), SP = P.shell.pages; if (!q) return;
      if (!SP || !SP.make || !SP.can || !SP.can()) { say("Figures of your own cannot be kept here."); return; }
      var F = C.tfigs(q, { cur: typeof P.currency === "function" ? P.currency() : "", words: T });      // the one rule of a chart's figures from a table (step N15e): the table as it shows
      if (!F) { say("A chart needs a column of figures under the header row."); return; }
      var cells = F.cells, figN = F.figN;
      var csv = cells.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(","); }).join("\n");
      var first = F.first, nmw = (String(E.name || "").trim() || T("A table")) + " · " + T("figures");
      say("Reading the figures…");
      SP.make(nmw + ".csv", new TextEncoder().encode(csv), nmw, { typed: cells, kinds: F.kinds }).then(function (r) {
        if (E.shut) return; var t = objOf(q.id), e = chEng(r.key), d = e && e.chartOf ? e.chartOf(figN, first, "") : null;
        if (!t || t.k !== "table") return;
        if (!d) { say("No chart can be made of these figures: they hold nothing to count."); return; }
        if (E.dt) { var tid = E.dt.id; dtEnd(); dashPlace({ from: r.key, kpi: d }, tid); say("The table is a chart of its figures now: Undo gives it back."); return; }      // a dashboard's table tile: the tile becomes the chart, its place and size stay (plan step U3b)
        edit(function () { var objs = cv().objs, i = objs.indexOf(t); if (i < 0) return; var ch = C.obj({ id: t.id, k: "chart", x: t.x, y: t.y, w: Math.max(t.w, 3), h: Math.max(t.h, 2.4), from: r.key, kpi: d }, E.which); if (!ch) return; inSlide(ch); objs.splice(i, 1, ch); E.tb = null; E.sel = [ch.id]; E.changed = true; });
        say("The table is a chart of its figures now: Undo gives it back.");
      }, function (err) { say((err && err.message) || "The figures could not be read."); });
    }
    // a chart linked to its table (step N15e; the owner's observation 84: "Chart beside, kept linked": the table stays, a chart of its
    // figures is placed beside it, a change of a figure changes the chart and a filter on the table filters it): a chart of the slide's
    // own that names the table by its id (`tb`), drawn by the canvas's rule from the table as it shows (`PORTAL.canvas.tfigs`); placed
    // to the table's right where the slide has room, else under it, else over its lower right; one step of Undo, the chart chosen
    function tbLinked() {
      var q = tbNow() || (one1() && one1().k === "table" ? one1() : null); if (!q) return;
      if (!C.tfigs(q, {})) { say("A chart needs a column of figures under the header row."); return; }
      if (E.dt) { var tid = E.dt.id, got = ""; dtEnd(); try { got = O_DASH.api.linkMake(tid); } catch (e) {} dFresh(); if (got) dashSay(true); else dashSay(false, "This dashboard cannot take another tile here."); return; }      // a dashboard's table tile: a chart tile of its own beside it (plan step U3c)
      var B = P.tables.beside(q, C.size(look())), id = "";      // where it stands: the one rule of a slide and a dashboard (plan step U3c)
      edit(function () { var ch = C.obj({ k: "chart", tb: q.id, x: B.x, y: B.y, w: B.w, h: B.h }, E.which); if (!ch) return; inSlide(ch); cv().objs.push(ch); id = ch.id; E.tb = null; E.sel = [ch.id]; E.changed = true; });
      if (id) say("A linked chart stands beside it, following its figures and filters.");
    }
    function lkTable(q) { return q && q.tb ? (cv().objs || []).filter(function (x) { return x.k === "table" && x.id === q.tb; })[0] || null : null; }
    // the card of a linked chart, one for a slide and a dashboard (plan step U3c): what it is linked to (a click chooses the table), its
    // form, its title, the table shown or hidden, its colour; its values are the rule PORTAL.tables.linkGet and linkPut (`ch.l.` keys)
    function lkCard(o) {
      var theme7 = function () { var P0 = pal(); return TOKN.slice(0, 7).filter(function (t) { return P0[t[0]]; }).map(function (t) { return [P0[t[0]], t[1]]; }); };
      var forms = P.tables.FORMS.map(function (f) { return [f, f.charAt(0).toUpperCase() + f.slice(1)]; });
      var rows = [{ ctl: "custom", key: "ch.l.to", label: "Linked to", make: function (ctx, paint) {
          var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-lk-to", title: T("Choose the table") }), nm = el("span", { class: "pn-cv ed-trn" }); b.appendChild(nm); b.appendChild(icon(IC.table));
          b.addEventListener("click", function () { o.go(); });
          paint(function () { var t = o.there(); nm.textContent = T(t ? o.where : "Its table was removed"); b.disabled = !t; b.setAttribute("aria-label", colon(T("Linked to"), nm.textContent)); });
          return b; } },
        chMenuRow("ch.l.form", "Form", "ed-lk-form", function () { return forms; }, function (v) { var f = forms.filter(function (x) { return x[0] === (v || "columns"); })[0]; return [f ? f[1] : "Columns"]; }),
        { ctl: "text", key: "ch.l.title", label: "Title", id: "ed-lk-title", max: 80, place: function () { return T("Its title"); } },
        { ctl: "seg", key: "ch.l.hide", label: "The table", id: "ed-lk-hide", opts: [[0, "Shown"], [1, "Hidden"]], when: function () { return o.there(); } },
        { ctl: "colour", key: "ch.c1", label: "Colour", id: "ed-ch-c1", theme: theme7, show: function () { var v = o.c1(); return { hex: C.ink(v, pal()), words: tokName(v) }; } }];
      return { id: "chart", title: "Chart", summary: function () { return T(o.there() ? "Linked to · " + o.where : "Its table was removed"); },
        note: "Hidden: only the chart is read, presented and downloaded. It still follows the table's figures and filters.", rows: rows };
    }
    function lkGet(q, k) { var t = lkTable(q); return P.tables.linkGet(q, !!(t && t.hide), k); }      // one rule of a linked chart's values (plan step U3c)
    function lkPut(q, k, v, o) {
      if (k === "form") { var l1 = P.tables.linkPut(q, "form", v); if (!l1) return; edit(function () { if (l1.lf) q.lf = l1.lf; else delete q.lf; E.changed = true; }); return; }
      if (k === "title") { var tt = String(v || "").replace(/\s+/g, " ").slice(0, 80); if (!(o && o.live)) tt = tt.trim(); edit(function () { if (tt) q.lt = tt; else delete q.lt; E.changed = true; }, { burst: true }); return; }
      if (k === "hide") { var t = lkTable(q); if (!t) return; edit(function () { if (+v) t.hide = 1; else delete t.hide; E.changed = true; }); say(+v ? "The table is hidden: only its chart is read, presented and downloaded." : "The table shows again."); }
    }
    function sampleTiles(D, list, L, gc) {
      var tb = Object.assign({}, C.tiles(), L.tiles || {}), dark = C.lum(C.hex(gc) || "#FFFFFF") < 0.2, Pl = pal();
      var places = list.filter(function (q) { return q.k === "main"; }).concat(list.filter(function (q) { return q.k === "box"; }));
      var sample = [["Cost this year", "4.2M", "+6% on last year"], ["By month"], ["In short"], ["People", "312", "in 14 countries"], ["Projects", "48", "12 finished this year"]], n = 0;
      places.forEach(function (q, i) {
        var sc = Math.max(0.5, q.w * PX / 1150), box = el("div", { class: "ed-tiles" + (i ? " one" : "") + (dark ? " dark" : "") + (tb.border ? "" : " noborder") + (tb.shadow ? "" : " noshadow"), "aria-hidden": "true" });
        box.style.cssText = "left:" + q.x * PX + "px;top:" + q.y * PX + "px;width:" + q.w * PX + "px;height:" + q.h * PX + "px;gap:" + tb.gap * sc + "px;padding:" + 0.04 * q.h * PX + "px;--ed-r:" + tb.r * sc + "px;--ed-rb:" + tb.box * sc + "px;--ed-rs:" + tb.small * sc + "px;--ed-rc:" + (tb.ends === "round" ? "999px" : tb.box * sc + "px") + ";--ed-ch:" + Math.max(6, tb.ctl * 0.62 * sc) + "px;--ed-pad:" + tb.pad * sc + "px;--ed-fs:" + Math.max(6, 13 * sc) + "px;--ed-ink:" + (Pl.strong || "") + ";--ed-acc:" + (Pl.brand || "");
        var mf = q.k === "main" && q.f ? q.f : null;      // the main area's own box and words dress the tiles in it, as on a slide (present.js, mainCss)
        for (var j = 0; j < (i ? 1 : 3); j++) {
          var s = sample[n++ % sample.length], t = el("div", { class: "ed-t" });
          if (mf) mainLook(t, mf, sc);
          if (s.length > 1) { t.appendChild(el("small", { text: T(s[0]) })); t.appendChild(el("strong", { text: s[1] })); t.appendChild(el("span", { class: "ed-pill", text: T(s[2]) })); }
          else if (s[0] === "By month") { t.appendChild(el("small", { text: T(s[0]) })); t.appendChild(el("span", { class: "ed-cols" }, [38, 52, 45, 66, 58, 74, 81, 69].map(function (h, k) { var b = el("i"); b.style.height = h + "%"; if (k === 6) b.className = "on"; return b; }))); }
          else { t.appendChild(el("small", { text: T(s[0]) })); t.appendChild(el("span", { class: "ed-lines" }, [el("i"), el("i"), el("i"), el("i")])); }
          box.appendChild(t);
        }
        D.appendChild(box);
      });
    }

    // the main area's format on a sample tile: its fill, border, corner, padding, and its words' family, weight, style and colour
    function mainLook(t, f, sc) {
      var Pl = pal(), st = t.style, a = C.ink(f.fill, Pl), l = C.ink(f.ln, Pl), c = C.ink(f.c, Pl);
      if (a) st.background = a; if (l) st.border = Math.max(1, (f.lw != null ? f.lw : 1) * 128 / 72 * sc) + "px " + (f.ld === "dash" ? "dashed" : f.ld === "dot" ? "dotted" : "solid") + " " + l;
      else if (f.ln === "none") st.borderColor = "transparent";      // no border: the tiles' own taken away, as the Look's "no border" does
      if (f.r != null) st.borderRadius = f.r * sc + "px"; if (f.pad != null) st.padding = f.pad * 96 * sc + "px";
      if (f.font) st.fontFamily = fontStack(f.font); if (f.fw) st.fontWeight = String(f.fw); else if (f.b) st.fontWeight = "700"; if (f.i) st.fontStyle = "italic";
      var deco = [f.u ? "underline" : "", f.s ? "line-through" : ""].filter(Boolean).join(" "); if (deco) st.textDecoration = deco;
      if (c) { st.color = c; st.setProperty("--ed-ink", c); } if (f.al) st.textAlign = f.al; if (f.ls != null) st.letterSpacing = f.ls * 128 / 72 * sc + "px";
      if (f.pt) st.fontSize = f.pt / 10.5 * 13 * sc + "px";
    }
    // ---- what is chosen, over the drawing: a frame per object (to choose it, move it, Tab to it), handles, guides, the grid
    // a slide's title or subtitle whose words stand taller than its box (a long title on two lines) is framed as its words stand, so no line of the frame crosses them (step FX30)
    function headBox(q) {
      if (E.mode !== "slide" || E.dt || q.sp || !isHead(q) || !q.t) return q; var L = look(), f = q.f || {}, g = C.headFit(q, q.t, { look: L, near: cv().objs || [] });
      var em = (f.pt || L.sizes[q.k]) * g.k / 72, h = ((g.lines - 1) * (f.lh || 1.12) + 1) * em, H = g.h || q.h, y = q.y + (f.an === "t" ? 0 : f.an === "b" ? H - h : (H - h) / 2); if (y >= q.y - 0.005 && y + h <= q.y + q.h + 0.005) return q;
      var y0 = Math.min(q.y, y); return { x: q.x, y: y0, w: q.w, h: Math.max(q.y + q.h, y + h) - y0 };
    }
    function underTy(q) { var t = E.typing ? objOf(E.typing.id) : null; if (!t || t.id === q.id) return false; var a = headBox(t), b = headBox(q); return meets(a, b.x, b.y, b.w, b.h); }      // what the words being typed stand on, as both are drawn (a title of two lines reaches over the subtitle): it lets a press through to them
    function frameBox(q) { q = headBox(q); var z = E.ppi, m = 8, w = Math.max(q.w * z, m), h = Math.max(q.h * z, m); return { left: q.x * z - (w - q.w * z) / 2, top: q.y * z - (h - q.h * z) / 2, w: w, h: h }; }
    function bbox(list) {
      if (!list.length) return null; var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      list.forEach(function (q) { x0 = Math.min(x0, q.x); y0 = Math.min(y0, q.y); x1 = Math.max(x1, q.x + q.w); y1 = Math.max(y1, q.y + q.h); });
      return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    }
    function nameOf(q) {
      if (q.k === "shape") { var nm = ""; (C.SHAPES || []).forEach(function (f) { f[1].forEach(function (x) { if (x[0] === q.p) nm = x[1]; }); }); return nm || NAMES.shape; }
      if (q.k === "icon") return (P.icons && P.icons.label(q.ic)) || NAMES.icon;
      if (q.k === "art") return artKind(q);
      if (q.ft) return "Footer";
      return NAMES[q.k] || q.k;
    }
    // ---- lengths in the unit chosen (plan step S15b; templates/canvas.js `unit`, `inUnit`, `ofUnit`): what is kept stays in inches, every
    // length the screen says (the rulers, the panel's fields, the measure beside the pointer, the grid, the step things snap to) is said
    // in inches, centimetres or points, as this device chose; a figure typed in that unit is kept as inches
    function unitNow() { return C.unit(E.pref && E.pref.units); }
    function un() { return unitNow().name; }                          // the unit's short name: in, cm, pt
    function in2(v) { return String(C.inUnit(v, un())); }            // a length kept in inches, said in the unit (the simplest figure that is kept as the same length)
    function snapIn() { var U = unitNow(); return U.snap / U.k; }      // the step a place holds where nothing is near: a tenth of an inch, two millimetres or 6 points, in inches
    function snapV(v, g) { return Math.round(Math.round(v / g) * g * 1e6) / 1e6; }
    // a panel's rows that say a length in inches say it in the unit chosen: their unit, limits, step and decimals the unit's, the figure
    // shown and typed turned to and from the inches kept (PORTAL.panel's `as`); in inches they stay as they are
    function lenRows(secs) {
      var U = unitNow(); if (U.name === "in") return secs;
      var as = { show: function (v, typed) { return C.inUnit(v, U.name, typed); }, keep: function (f) { return C.ofUnit(f, U.name); } };
      return (secs || []).map(function (sc) {
        if (!sc || !Array.isArray(sc.rows)) return sc;
        return Object.assign({}, sc, { rows: sc.rows.map(function (r) {
          if (!r || r.unit !== "in") return r;
          return Object.assign({}, r, { unit: U.name, step: U.step, dec: U.dec, min: r.min != null ? r.min * U.k : r.min, max: r.max != null ? r.max * U.k : r.max, start: r.start != null ? C.inUnit(r.start, U.name) : r.start, as: as });
        }) });
      });
    }
    function drawOver() {
      if (PORTAL.ledger) PORTAL.ledger.did("drawOver"); 
      if (!E.over || !E.drawn) return;
      // the sample tiles step back while a thing of one's own (a shape, a text, a picture, an icon...) is chosen, so it stands clear; they come back with nothing chosen, or with the main area or a place for content chosen
      if (E.draw) E.draw.classList.toggle("ed-fade", E.which === "main" && E.sel.some(function (id) { var q = objOf(id); return q && ["main", "box", "title", "subtitle", "num", "logo"].indexOf(q.k) < 0; }));
      var O = E.over, z = E.ppi, S = C.size(look()), one = E.sel.length === 1 ? objOf(E.sel[0]) : null;
      O.textContent = ""; var drops = [];
      var dark = darkGround();
      if (gridOn()) { var g = el("i", { class: "ed-grid" + (dark ? " dark" : ""), "aria-hidden": "true" }); var gz = unitNow(), gp = gz.grid / gz.k * z; g.style.backgroundSize = gp + "px " + gp + "px"; O.appendChild(g); }
      var ty = E.typing ? objOf(E.typing.id) : null;
      if (lockNow()) O.appendChild(el("div", { class: "ed-lock", id: "ed-lock", role: "note", "aria-label": T("From your file") + " · " + T("locked") }, [el("span", { class: "ed-lockp" }, [icon(IC.fileup), el("span", { text: "From your file" })])]));
      E.drawn.forEach(function (q) {
        if (q.of === "theme" && !objOf(q.id)) return;                 // only what this canvas holds can be chosen
        var b = frameBox(q), on = E.sel.indexOf(q.id) >= 0, nm = T(nameOf(q)), typed = !!ty && ty.id === q.id, under = !typed && underTy(q);
        var f = el("div", { class: "ed-o" + (on ? " on" : "") + (on && one ? " one" : "") + (typed ? " ty" : "") + (under ? " tyx" : "") + (E.crop === q.id ? " crop" : ""), "data-id": q.id, "data-k": q.k, "data-line": isLine(q) ? "1" : null, tabindex: typed ? "-1" : "0", role: "button",
          "aria-label": colon(nm, in2(q.x) + ", " + in2(q.y) + " · " + in2(q.w) + " × " + in2(q.h) + " " + un()), "aria-pressed": String(on) });
        f.style.cssText = "left:" + b.left + "px;top:" + b.top + "px;width:" + b.w + "px;height:" + b.h + "px" + (q.rot ? ";rotate:" + q.rot + "deg" : "");
        if (q.k === "logo" && !logoSrc(q)) drops.push(f.appendChild(el("span", { class: "ed-lgdrop", "aria-hidden": "true" }, [icon(IC.drop), el("span", { text: T("Drop a logo") })])));      // a logo box with nothing to show: where a file goes
        if (q.k === "pic" && isPlace(q)) drops.push(f.appendChild(el("span", { class: "ed-lgdrop ed-phdrop", "aria-hidden": "true" }, [icon(KIC.pic || IC.drop), el("span", { text: T("Add a picture") })])));      // a layout's place for a picture
        if (q.k === "chart" && isPlace(q)) drops.push(f.appendChild(el("span", { class: "ed-lgdrop ed-phdrop", "aria-hidden": "true" }, [icon(IC.chart), el("span", { text: T(q.fig ? "Add a figure" : "Add a chart") })])));      // and for a chart or a figure (step SL1)
        if (E.stepIn && E.stepWays && steppable(q)) { var sw = E.stepWays[q.id] || ""; f.classList.add(sw === "lit" ? "st-in" : "st-out"); if (sw === "lit") { var sk = stepNo(E.stepIn) - 1, sb = el("span", { class: "ed-stn", "aria-hidden": "true", text: stepMk(sk) }), so = stepColour(sk); if (so.own) sb.style.background = so.hex; f.appendChild(sb); } }      // a step in hand (step S14b): what is in it carries its number (or letter) in its own colour (step N16)
        var tgc = trigMark(q, on);                                    // what a click on a thing does (step S14c): its bolt, and what the click chosen acts on
        if (tgc) tgc.split(" ").forEach(function (c) { f.classList.add(c); });
        if (!on && q.of !== "theme" && onNow(q) && E.mode === "slide") f.appendChild(el("span", { class: "ed-tgb", "aria-hidden": "true" }, [icon(IC.bolt)]));
        if (on && one && (!typed || q.k === "table") && !ptsOn(q)) {      // a table keeps its handles while a cell of it is typed: nothing of its frame changes
          // a line shows its two ends, as a presentation program's does (step S6c): each is dragged to another place, onto a dot of a thing (it stays
          // joined there: lit) or off one; a line with a joined end is laid by its things, so it has no handle that turns it
          if (isLine(q)) { [1, 2].forEach(function (n) { f.appendChild(el("i", { class: "ed-end", "data-end": String(n), title: T("An end of the line: drag it onto a dot to join it, or away to free it") })); }); }
          else ["nw", "n", "ne", "e", "se", "s", "sw", "w"].forEach(function (h) { f.appendChild(el("i", { class: "ed-h ed-h-" + h, "data-h": h })); });
          if (ROT[q.k] && E.crop !== q.id && !joined(q)) f.appendChild(el("i", { class: "ed-rot", "data-rot": "1", title: T("Turn (Shift: by 15°)") }));
        }
        if (isLine(q)) endsPlace(f, q);                               // a line's body, and the ends and bend handles of the one chosen
        else if (ptsOn(q)) ptsPlace(f, q);                            // a shape's points in hand (round step R15)
        else if (q.k === "shape") adjPlace(f, q);                     // a shape's adjust handles (round step R10)
        O.appendChild(f);
      });
      cmOver(O);                                                      // the camera: the view of the step in hand, a frame dragged and zoomed (plan steps FX1, F1)
      spOver(O);                                                      // a spotlight step: the stop of the step in hand, a ring dragged and sized (plan step ST7)
      if (E.sel.length > 1) {                                         // several chosen: one box carries the handles
        var bb = bbox(chosen()); if (bb) { var bx = el("div", { class: "ed-box", "aria-hidden": "true" }); bx.style.cssText = "left:" + bb.x * z + "px;top:" + bb.y * z + "px;width:" + bb.w * z + "px;height:" + bb.h * z + "px";
          ["nw", "n", "ne", "e", "se", "s", "sw", "w"].forEach(function (h) { bx.appendChild(el("i", { class: "ed-h ed-h-" + h, "data-h": h })); }); O.appendChild(bx); }
      }
      O.classList.toggle("dark", dark); O.style.setProperty("--w", S.w * z + "px"); O.classList.toggle("typing", !!ty); O.classList.toggle("brush", !!E.brush); O.classList.toggle("stepping", !!E.stepIn); O.classList.toggle("trigging", !!E.trigIn);
      if (E.crop) cropGhost();
      tbLay();                                                        // the one table chosen: its cells chosen and its tools (step S13a)
      // "Drop a logo": its icon and its words where both fit the box (measured in the language in use), else its words alone, else its icon
      E.overFor = overSig();                                         // what this laying was for (`overPart`)
      var ho = drops.length ? hintAt(null) : ""; drops.forEach(function (d) { d.style.color = ho; var room = d.clientWidth - 2, ic = d.firstChild.getBoundingClientRect().width, tw = d.lastChild.getBoundingClientRect().width, gap = parseFloat(getComputedStyle(d).columnGap) || 0;
        if (ic + gap + tw > room) d.classList.add(tw <= room ? "tx" : "ic"); });
    }
    // ---- the rulers (plan step S15b; the owner's item dd of observation 6: "Can the rulers be smaller boxed, and should I have the option
    // to switch off the ruler, change ruler sizes"): each a slim band beside the slide (16 px since HT3 made its figures 12.5, the panel's colour, a hairline edge, the
    // theme's small corner, 4 px from the slide), in the unit chosen: a figure each inch, centimetre or 72 points, a tick each tenth,
    // millimetre or 6 points (fewer where they would stand closer than 4 px; a longer one each half inch, half centimetre or 36 points),
    // figures fewer where they would touch; the chosen thing's span and its edges lit. A figure is never cut: it stands after its tick,
    // before it where it would pass the band's end, and the upright ruler's turn a quarter where they are wider than its band
    function digitW() {                                               // a figure's measure in its own font and size (read from the page's style for .ed-fig), once:
      if (E.dw) return E.dw; var m = { w: 6.7, up: 9, dn: 1 };          // a digit's width, the digits' height over and under the baseline
      try {
        var t = document.createElementNS(NS, "text"), sv = document.createElementNS(NS, "svg"); t.setAttribute("class", "ed-fig"); sv.appendChild(t); E.rx.appendChild(sv);
        var cs = getComputedStyle(t), cx = document.createElement("canvas").getContext("2d"); cx.font = cs.fontSize + " " + cs.fontFamily; E.rx.removeChild(sv);
        var mt = cx.measureText("0123456789"), w = mt.width / 10;
        if (w > 2 && w < 12) m = { w: w, up: Math.ceil(mt.actualBoundingBoxAscent || 9), dn: Math.ceil(mt.actualBoundingBoxDescent || 0) };
      } catch (e) {}
      return (E.dw = m);
    }
    function rulers() {
      if (!E.rx) return;
      var S = C.size(look()), z = E.ppi, b = bbox(chosen()), U = unitNow(), zu = z / U.k, DM = digitW(), dw = DM.w, CAP = DM.up, BL = Math.round((RB + DM.up - DM.dn) / 2) + 1;      // BL: the figures' baseline across the band, their digits in its middle
      [[E.rx, S.w, false, b ? [b.x, b.x + b.w] : null], [E.ry, S.h, true, b ? [b.y, b.y + b.h] : null]].forEach(function (R) {
        var box = R[0], len = R[1], vert = R[2], span = R[3], px = len * z, lenU = len * U.k, s = document.createElementNS(NS, "svg"), d = "";
        var at = function (a, b) { return vert ? a + " " + b : b + " " + a; };       // a point: across the band, along it
        // the band's figures and ticks are drawn once for its length, scale, unit and type (plan step PF2b: a nudge drew both bands
        // whole again); what follows the thing chosen (its span and its two edges) is laid anew in the very places it stood
        var sg = [len, z, U.name, dw, CAP, DM.dn, RB].join("|"), old = box.firstChild;
        if (old && box._sg === sg && old.querySelector(".ed-tk")) {
          Array.prototype.slice.call(old.querySelectorAll(".ed-span, .ed-edge")).forEach(function (x) { x.remove(); });
          var tk0 = old.querySelector(".ed-tk");
          if (span) { var nx = tk0.nextSibling; old.insertBefore(spanOf(), tk0); old.insertBefore(edgeOf(span[0]), nx); old.insertBefore(edgeOf(span[1]), nx); }
          return;
        }
        box._sg = sg;
        function spanOf() { var r = document.createElementNS(NS, "rect"), a = span[0] * z, w = Math.max(1, (span[1] - span[0]) * z); if (vert) { r.setAttribute("x", "0"); r.setAttribute("y", a); r.setAttribute("width", RB); r.setAttribute("height", w); } else { r.setAttribute("x", a); r.setAttribute("y", "0"); r.setAttribute("width", w); r.setAttribute("height", RB); } r.setAttribute("class", "ed-span"); return r; }
        function edgeOf(e) { var q = document.createElementNS(NS, "path"); q.setAttribute("d", "M" + at(0, e * z) + (vert ? "H" + RB : "V" + RB)); q.setAttribute("class", "ed-edge"); return q; }
        box.textContent = ""; s.setAttribute("width", vert ? String(RB) : String(px)); s.setAttribute("height", vert ? String(px) : String(RB)); s.setAttribute("aria-hidden", "true");
        if (span) s.appendChild(spanOf());
        // the figures: a figure each unit's figure (fewer where they would touch); the upright ruler's turned a quarter, reading upward,
        // where the widest is wider than the band
        var N = Math.floor(lenU / U.fig + 1e-6), wide = String(N * U.fig).length * dw, turn = vert && wide > RB - 2, need = vert && !turn ? CAP + 7 : wide + 6, M = 1;
        [1, 2, 5, 10, 20, 50, 100].some(function (k) { M = k; return k * U.fig * zu >= need; });
        var end = -Infinity, figs = [], held = [];
        for (var n = 0; n <= N; n += M) {
          var t = document.createElementNS(NS, "text"), tx = String(Math.round(n * U.fig * 100) / 100), p2 = n * U.fig * zu, w2 = vert && !turn ? CAP : tx.length * dw;
          var a0 = p2 + 3, a1 = a0 + w2, before = a1 > px - 3;          // after its tick, else before it where it would pass the band's end
          if (before) { a1 = p2 - 3; a0 = a1 - w2; }
          if (a0 < end + 3 || a0 < 1) continue;                          // it would touch the figure before it, or pass the band's start
          end = a1; held.push([a0 - 1.5, a1 + 1.5]); t.textContent = tx; t.setAttribute("class", "ed-fig");
          if (!vert) { t.setAttribute("x", before ? a1 : a0); t.setAttribute("y", String(BL)); if (before) t.setAttribute("text-anchor", "end"); }
          else if (!turn) { t.setAttribute("x", String(RB / 2)); t.setAttribute("y", a1); t.setAttribute("text-anchor", "middle"); }
          else { t.setAttribute("x", String(BL)); t.setAttribute("y", before ? a1 : a0); t.setAttribute("text-anchor", before ? "start" : "end"); t.setAttribute("transform", "rotate(-90 " + BL + " " + (before ? a1 : a0) + ")"); }
          figs.push(t);
        }
        // the ticks: from the band's edge by the slide inwards, a figure's the longest, a middle one longer than the others; none where a
        // figure stands (the figure says that place)
        var nF = Math.round(U.fig / U.tick), nM = Math.round(U.mid / U.tick), m = 1;
        while (m < nM && (nM % m || m * U.tick * zu < 4)) m++; if (m * U.tick * zu < 4) m = nF;      // evenly: a step that divides the middle one (it divides a figure's), else the figures' ticks alone
        for (var i = 0; i <= Math.floor(lenU / U.tick + 1e-6); i++) {
          var fig = i % nF === 0, mid = i % nM === 0; if (!fig && i % m) continue;
          var p = i * U.tick * zu; if (!fig && held.some(function (h) { return p >= h[0] && p <= h[1]; })) continue;
          var l = fig ? 8 : mid ? 5 : 3; d += "M" + at(RB - 1 - l, p) + (vert ? "H" + (RB - 1) : "V" + (RB - 1));
        }
        var tk = document.createElementNS(NS, "path"); tk.setAttribute("d", d); tk.setAttribute("class", "ed-tk"); s.appendChild(tk);
        if (span) [span[0], span[1]].forEach(function (e) { s.appendChild(edgeOf(e)); });
        figs.forEach(function (t) { s.appendChild(t); });
        box.appendChild(s);
      });
    }
    // the corner where the two rulers meet: a button (its face the unit's short name; with the rulers off the rulers' icon, so they are
    // put back from the page, also on a phone, whose top line has no Rulers icon: decisions 72 and 157) that opens a small menu of the
    // app's own: Rulers (a switch, at one with the top line's icon) and Units (inches, centimetres, points). Both kept for this device
    function paintCorner() {
      if (!E.rc) return;
      var on = !!E.pref.rulers, u = un(), said0 = colon(T("Rulers and units"), on ? T(UNITW[u]) : T("Rulers off")), sg = (on ? 1 : 0) + "|" + u + "|" + said0;
      if (E.rcSig === sg && E.rc.firstChild) { var sw0 = document.getElementById("ed-rsw"); if (sw0) sw0.checked = on; return; }      // drawn again only when it says something else (plan step PF2b)
      E.rcSig = sg; E.rc.textContent = "";
      if (on) { var s = document.createElementNS(NS, "svg"), t = document.createElementNS(NS, "text"); s.setAttribute("class", "ed-rcf"); s.setAttribute("viewBox", "0 0 16 16"); s.setAttribute("aria-hidden", "true");
        t.setAttribute("x", "8"); t.setAttribute("y", "8"); t.setAttribute("text-anchor", "middle"); t.setAttribute("dominant-baseline", "central"); t.setAttribute("class", "ed-fig"); t.textContent = u; s.appendChild(t); E.rc.appendChild(s); }
      else E.rc.appendChild(icon(IC.rulers));
      E.rc.classList.toggle("off", !on); E.rc.setAttribute("data-unit", u);
      var said = colon(T("Rulers and units"), on ? T(UNITW[u]) : T("Rulers off")); E.rc.title = said; E.rc.setAttribute("aria-label", said);
      var sw = document.getElementById("ed-rsw"); if (sw) sw.checked = on;
    }
    function rulersSet(on) { E.pref.rulers = !!on; prefsPut(E.pref); paintTop(); layout(false); drawOver(); }
    function unitSet(u) {
      if (!C.UNITS || C.UNITS.indexOf(u) < 0 || un() === u) return;
      E.pref.units = u; prefsPut(E.pref); paintCorner(); drawOver(); rulers();
      if (E.tip) E.tip.classList.remove("on");
      E.panelKind = ""; paintPanel();                                // the panel's lengths are said in the unit chosen
    }
    function rulersMenu() {
      if (MENU && MENU.from === E.rc) { menuShut(); return; }
      var M = el("div", { class: "ed-rmenu", "aria-label": T("Rulers and units") }, [P.panel.rows([      // the panel's own rows (step EN8)
        { ctl: "switch", id: "ed-rsw", label: "Rulers", get: function () { return E.pref.rulers; }, set: rulersSet },
        { ctl: "seg", id: "ed-units", label: "Units", opts: (C.UNITS || ["in"]).map(function (u) { return [u, UNITW[u], null, T(UNITW[u]) + " (" + u + ")"]; }), get: un, set: unitSet }]).el]);
      galAt(M, E.rc, { kind: "rulers", plain: true });
      M.querySelector("#ed-rsw").focus();
    }

