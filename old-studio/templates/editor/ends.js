    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: animSecOf, artIc, artKind, endCtx, endIsOff, endMade, endOff, endSections, endTake, fileAs, filePicRow, headWords, moveKey, ownObjs,
      paintEnd, paintUp, partBack, partOf, playEnd, slideActs, slideCtx, slideSections, stayRow, upMini, upView
    uses head.js: animNow, asFile, biWhere, C, colon, copy, coreOn, cv, DIR_IC, E, edit, editable, el, facts, ffOf, fileOf, files, finish, flush,
      fromFile, histStep, IC, icon, isEnd, keep, KIC, LAYS, lockNow, logosOf, look, objOf, P, pal, partChanged, placeName, PPT, pushUndo, PX, refresh,
      scratchOf, SHEET_ACC, SL, SL_IC, snap, T, TH, themePart, themeParts, titleOf, upNow, wearGone, wearHit, wearName, wearSet, wordsWas
    uses screen.js: deckNow, dkTitle, endDo, layout, paintStrip, paintTop, roleObj, roleWords, say, wordsOf
    uses ground.js: bgCard
    uses insert.js: galAt
    uses drawing.js: drawAll, in2, nameOf, un
    uses gestures.js: choose, focusSel, members
    uses typing.js: cropEnd, picSlot, spicsOf, typeEnd
    uses steps.js: MENU, menuAt, menuShut
    uses foot.js: ftRow
    uses looks.js: lkCtxGet, lkCtxSet, looksSec
    uses layoutcard.js: layCan, layOpen
    uses panel.js: followOf, isHead, one1, paintPanel, sizeWords, tokName
    uses files.js: fileTake, sheetCan, sheetTake
    */
    // ---- a cover and a closing page (step S7; the mock's Cover-scratch, Cover and Closing): the switch over the slide says which is in
    // force, designed here or the theme's own presentation file; a file chosen there, dropped on the slide or in the panel is read by the
    // same rules as before (its first slide kept whole, with its animations and its transition: templates/brand.js, `one`) and kept with
    // the theme's files. One step of Undo each. A slide from the file stands as it is, one locked layer, until step S8 makes it editable
    // ---- a theme with no cover page or no closing page (round step R5; the owner's observation 40.1: "Give the option to delete the cover
    // page and closing page"; chosen "Nothing: slides only"): the page is kept as it was, hidden (`off` on its canvas), so presenting and
    // every file start at the first slide or end at the last, and a new presentation in this theme gets none of its own. Its dashed tile
    // in the strip brings it back as it was. One step of Undo each. A presentation's own cover and closing are deleted on its page of slides
    function endIsOff(w) { return E.mode !== "slide" && !E.dk && (w === "cover" || w === "closing") && !!(E.doc && E.doc[w] && E.doc[w].off); }
    function endOff(w, off) {
      if (E.mode === "slide" || E.dk || (w !== "cover" && w !== "closing")) return;
      playEnd();
      edit(function () { var c = E.doc[w]; if (off) c.off = 1; else delete c.off; E.sel = []; E.changed = true; if (!off) E.which = w; });
      if (!off) { layout(false); drawAll(); paintPanel(); paintTop(); }
      say(off ? (w === "cover" ? "The theme has no cover page now." : "The theme has no closing page now.") : (w === "cover" ? "The cover page is back." : "The closing page is back."));
    }
    function paintEnd() {
      if (!E.endSw) return;
      var on = isEnd(); E.endSw.hidden = !on; if (!on) return;      // a presentation's own cover or closing switches as a theme's does (step N12): its file is its own
      var up = !!upNow(), w = E.which;
      E.endSeg.setAttribute("aria-label", T(w === "cover" ? "Cover page" : "Closing page"));
      var ub = E.endSeg.querySelector('[data-v="upload"]'), tx = w === "cover" ? "Upload a cover" : "Upload a closing";
      if (ub.lastChild.getAttribute("data-en") !== tx) { ub.lastChild.textContent = tx; ub.lastChild.setAttribute("data-en", tx); }
      Array.prototype.forEach.call(E.endSeg.children, function (b) { var lit = (b.getAttribute("data-v") === "upload") === up; b.classList.toggle("on", lit); b.setAttribute("aria-checked", String(lit)); b.tabIndex = lit ? 0 : -1; });
    }
    // which is in force: designed here, or the file (with none kept yet, the file is chosen first)
    // the two ways of making the page swap: the one in force kept aside (`alt`) as it is, the other put back as it was left (step S8)
    function endMade(v) {
      var w = E.which, c = E.doc[w]; if (!isEnd(w)) return;
      if (v === "upload" && !fileOf(w)) { E.endPick(); return; }
      if ((v === "upload") === !!upNow()) return;
      edit(function () {
        if (v === "upload") {                                         // the file's things as they were left (else as the file has them); the page designed here aside
          var kept = c.alt && Array.isArray(c.alt.objs) ? c.alt.objs : null, sc = { objs: c.objs || [], ground: c.ground, move: c.move };
          if (editable(w)) { c.objs = kept || copy(ffOf(w).objs); c.alt = sc; delete c.ground; delete c.move; } else delete c.alt;
          c.from = Object.assign(facts(fileOf(w)), c.from && c.from.name === fileOf(w).name && c.from.at ? { at: c.from.at } : {});
        } else if (c.alt) {                                           // the page designed here as it was; the file's things aside
          var d0 = c.alt; c.alt = { objs: c.objs || [] }; c.objs = d0.objs || []; if (d0.ground) c.ground = d0.ground; else delete c.ground; if (d0.move) c.move = d0.move; else delete c.move;
        }
        c.made = v; delete c.changed; E.sel = []; E.changed = true;
      });
      say(v === "upload" ? (w === "cover" ? "The cover is your file's first slide." : "The closing slide is your file's first slide.") : (w === "cover" ? "The cover is designed here." : "The closing slide is designed here."));
    }
    // a presentation file for this page: kept with the theme's files, and in force
    // its first slide made editable (step S8): its shapes, words and pictures the page's things; the page designed here kept aside
    function endTake(file) {
      var w = E.which;
      return TH.end(w, file).then(function (x) {
        edit(function () {
          var r = Object.assign({}, E.rec), c = E.doc[w], sc = scratchOf(c); r[w] = x; E.rec = r; E.filesDirty = true; E.after.files = true;
          c.objs = sc.objs || []; if (sc.ground) c.ground = sc.ground; else delete c.ground; if (sc.move) c.move = sc.move; else delete c.move; delete c.alt;
          c.made = "upload"; c.from = facts(x); if (editable(w)) asFile(c, w); E.sel = []; E.changed = true;
        });
        // one short sentence, whole on the top line of a wide window (what can be changed is the panel's note and its strip)
        say(w === "cover" ? "The cover is your file's first slide." : "The closing slide is your file's first slide.");
        var A0 = fromFile(w) ? animNow(w) : null; if (A0 && A0.steps.length) replay();      // its animations once, as it comes in (a slide with none: what was said stays)
      });
    }
    // the file taken out of the theme: the page is designed here again
    function endDrop() {
      var w = E.which; if (!fileOf(w)) return;
      edit(function () { var r = Object.assign({}, E.rec); delete r[w]; E.rec = r; E.filesDirty = true; E.after.files = true; var c = E.doc[w];
        if (c.made === "upload" && c.alt) { var d0 = c.alt; c.objs = d0.objs || []; if (d0.ground) c.ground = d0.ground; else delete c.ground; if (d0.move) c.move = d0.move; else delete c.move; }      // the page designed here, as it was
        delete c.alt; c.made = "scratch"; delete c.from; delete c.changed; E.sel = []; E.changed = true; });
    }
    // a file's slide as a presentation draws it (templates/present.js, `thumb`: its drawing, its animations played with `play`)
    function upView(w, f) { var sc = {}; sc[w] = f.data.screen; return { screen: sc, parts: f.data.parts }; }
    function paintUp(f) {
      if (!E.upL) return;
      if (E.play) return;                                             // a replay of an editable file's animations has the layer
      if (!f || !f.data.screen) { E.upL.hidden = true; if (E.upKey) { E.upL.textContent = ""; E.upKey = ""; E.upFrame = null; } return; }
      var key = E.which + "|" + f.name + "|" + (f.raw ? f.raw.length : 0) + "|" + titleOf(); E.upL.hidden = false;
      if (E.upKey === key && E.upL.firstChild) return;
      var S = C.size(look()), PS = P.shell && P.shell.present, fr = PS && PS.thumb ? PS.thumb(upView(E.which, f), E.which, S.w * PX, titleOf(), true, S) : null;
      E.upL.textContent = ""; E.upKey = key; E.upFrame = fr; if (fr) E.upL.appendChild(fr);
    }
    function sizeOk(f) { var a = f.data.size, S = C.size(look()); return !a || (Math.abs(a[0] - S.w) < 0.011 && Math.abs(a[1] - S.h) < 0.011); }
    // a file's page made editable (step S8), drawn as a presentation draws it: what its layout and master draw, then its objects, each shape
    // of the file drawn from it where its object stands; `box` at 128 pixels to the inch
    function fileBox(w, box) {
      var f = upNow(w), PS = P.shell && P.shell.present, fd = f && PS && PS.file ? PS.file(f.data.screen, f.data.parts, C.size(look())) : null; if (!fd) return null;
      fd.under(box); C.draw(box, (E.doc[w].objs || []).filter(function (q) { return !q.hide; }), { px: PX, look: look(), palette: pal(), files: files(), ground: ((f.data.screen || {}).ground || {}).color || "#FFFFFF", words: wordsOf(w, true), which: w, page: 1, pages: 8, file: fd.file });
      return box;
    }
    function upMini(w, width) {                                       // the strip's small drawing of it, as it stands now
      var S = C.size(look()), k = width / (S.w * PX), fr = el("div", { class: "cv-mini ed-upmini", "aria-hidden": "true" }), box = el("div");
      fr.style.cssText = "position:relative;overflow:hidden;width:" + width + "px;height:" + S.h * PX * k + "px;background:#FFFFFF";
      box.style.cssText = "position:absolute;left:0;top:0;width:" + S.w * PX + "px;height:" + S.h * PX + "px;transform-origin:0 0;transform:scale(" + k + ");overflow:hidden";
      fr.appendChild(box); return fileBox(w, box) ? fr : null;
    }
    // its animations played (Replay; and once when its file is taken in): on a layer over the stage, every step by itself, the slide as it
    // stands now and the animations by what still stands; the layer goes once they have played (a press on the slide, or a change, sends
    // it away at once), so the page is edited as it stands
    function replay() {
      var f = upNow(), A = animNow(), PS = P.shell && P.shell.present; if (!f || lockNow() || !E.upL || !PS || !PS.play) return false;
      if (!A || !A.steps.length) { say("Its slide has no animations of its own."); return false; }
      playEnd(); var S = C.size(look()), box = el("div", { class: "ed-play", "aria-hidden": "true" });
      box.style.cssText = "position:absolute;left:0;top:0;width:" + S.w * PX + "px;height:" + S.h * PX + "px;overflow:hidden;background:#FFFFFF";
      fileBox(E.which, box); E.upL.textContent = ""; E.upKey = ""; E.upL.appendChild(box); E.upL.hidden = false; E.upL.removeAttribute("data-done");
      var an = E.play = PS.play(box, { anim: A, w: f.data.screen.w, h: f.data.screen.h }, { all: true, done: function () { if (E.play !== an) return; E.upL.setAttribute("data-done", ""); clearTimeout(E.playT); E.playT = setTimeout(playEnd, 1800); } });
      if (!an) { playEnd(); return false; }
      an.start(350); return true;
    }
    function playEnd() {
      clearTimeout(E.playT); if (!E.play) return; var an = E.play; E.play = null; try { an.stop(); } catch (x) {}
      if (E.upL) { E.upL.hidden = true; E.upL.textContent = ""; E.upL.removeAttribute("data-done"); }
    }
    function fileMeta(f) {
      var kb = Math.max(1, Math.round((f.raw ? f.raw.length : 0) / 1024));
      return "PowerPoint · " + (kb >= 1024 ? Math.round(kb / 102.4) / 10 + " MB" : kb + " KB");
    }
    // what a step of a file's animations does, in words: the shape's own words (or what it is), and when it starts
    function spSaid(f, sp) {
      var q = fromFile() ? (cv().objs || []).filter(function (x) { return x.sp === String(sp); })[0] : null;      // an editable file's thing: its words as they stand now
      if (q && q.role === "title") return { t: "The presentation's title", own: false };      // a cover's title and presenter's line show the download's words
      if (q && q.role === "by") return { t: "The presenter and the date", own: false };
      if (q && (q.k === "text" || q.k === "title") && !q.role) { var w0 = q.k === "title" ? q.t || "" : (q.paras || []).map(function (p) { return p.t || ""; }).filter(Boolean).join(" · ").replace(/\s+/g, " "); if (w0) return { t: w0.length > 48 ? w0.slice(0, 47) + "…" : w0, own: true }; }
      var it = ((f.data.screen || {}).items || []).filter(function (x) { return String(x.sp) === String(sp); }), t = "";
      it.forEach(function (x) {                                       // its paragraphs' words, one after the other
        if (t || !x.text) return; var ps = Array.isArray(x.text.paras) ? x.text.paras : [x.text];
        t = ps.map(function (p) { var bits = []; (function walk(v) { if (!v || typeof v !== "object") return; if (typeof v.t === "string") bits.push(v.t); Object.keys(v).forEach(function (k) { if (k !== "t" && typeof v[k] === "object") walk(v[k]); }); })(p); return bits.join("").trim(); }).filter(Boolean).join(" · ").replace(/\s+/g, " ");
      });
      if (t) return { t: t.length > 48 ? t.slice(0, 47) + "…" : t, own: true };
      return { t: it.some(function (x) { return /<image\b/.test(x.svg || ""); }) ? "A picture" : "A shape", own: false };
    }
    // the slide's animations as a section: on the page's panel always; on a thing's panel (step S8) only where the slide has some
    function animSecOf(some) {
      return { id: "anim", title: "Animation", when: some ? function () { return ((animNow() || {}).steps || []).length > 0; } : null, badge: function () { var n = ((animNow() || {}).steps || []).length; return n ? (n === 1 ? "1 step" : n + " steps") : ""; }, rows: [{ ctl: "custom", key: "anim", wide: true, make: animList }] };
    }
    function animList(ctx, paint) {
      var f = upNow(), sc = f && f.data.screen || {}, A = animNow() || { steps: [] }, box = el("div", { class: "ed-steps", id: "ed-steps" });
      if (!A.steps.length) box.appendChild(el("p", { class: "pn-note ed-none", text: "Its slide has no animations of its own." }));
      else {
        var ul = el("ol", { class: "ed-sl2", "aria-label": T("Animations") });
        A.steps.forEach(function (st, i) {
          var fx = st.fx || [], f0 = fx[0] || {}, said = spSaid(f, f0.sp), secs = Math.round(Math.max.apply(null, fx.map(function (x) { return (+x.at || 0) + (+x.dur || 0); }).concat([0])) / 100) / 10;
          var when = st.on === "click" ? "on a click" : i ? "after the last" : "as the slide comes in";
          ul.appendChild(el("li", { class: "ed-st" }, [el("span", { class: "ed-sti", "aria-hidden": "true" }, [icon(st.on === "click" ? IC.click : IC.clock)]),
            el("span", { class: "ed-stw" }, [el("b", {}, [el("span", { translate: "no", text: (i + 1) + " · " + (f0.name || "") }), fx.length > 1 ? el("span", { class: "ed-stm", text: "+ " + (fx.length - 1) }) : null]),
              el("small", {}, [el("span", { translate: said.own ? "no" : null, text: said.t }), el("span", { text: ", " }), el("span", { text: when })])]),
            el("span", { class: "ed-stt", text: secs + " s" })]));
        });
        box.appendChild(ul);
      }
      var rp = el("button", { type: "button", class: "tb", id: "ed-replay" }, [icon(IC.replay), el("span", { text: "Replay" })]);
      rp.addEventListener("click", function () { if (fromFile()) replay(); else if (E.upFrame && E.upFrame.replay) E.upFrame.replay(); else say("Its slide has no animations of its own."); });
      rp.disabled = !A.steps.length; box.appendChild(rp);
      // an effect whose shape was removed (or whose paragraph is no longer there) is left out, and said
      if (A.gone) box.appendChild(el("p", { class: "pn-note ed-anl", id: "ed-anim-gone", text: A.gone === 1 ? "1 effect left out: what it moved was removed" : A.gone + " effects left out: what they moved was removed" }));
      var PS = P.shell && P.shell.present, moves = PS && PS.look ? PS.look.moves() : [], nm = function (k) { var m = moves.filter(function (x) { return x.k === k; })[0]; return m ? m.name : k; }, tr = sc.trans;
      var said = el("p", { class: "pn-note ed-anl", id: "ed-anim-said" });
      if (tr && tr.m != null) { said.appendChild(el("span", { text: "Comes in with" })); said.appendChild(document.createTextNode(" ")); said.appendChild(el("b", { text: nm(tr.m) })); said.appendChild(el("span", { text: " · " + (Math.round((+tr.s || (PS.look.secs ? PS.look.secs(tr.m) : 0.6)) * 10) / 10) + " s · " })); said.appendChild(el("span", { text: "as the file has it" })); }
      else said.appendChild(el("span", { text: "It comes in with the presentation's transition." }));
      box.appendChild(said);
      // a transition of the file's own that the show has no twin for plays as the nearest one, said as an effect's is
      if (tr && tr.m != null && tr.name) box.appendChild(el("p", { class: "pn-note ed-anl", id: "ed-anim-tr-as" }, [el("span", { text: "Played as" }), document.createTextNode(" "), el("b", { text: nm(tr.m) }), document.createTextNode(": "), el("span", { text: tr.name, translate: "no" })]));
      var as = {}; (A.odd || []).forEach(function (o) { (as[o[1]] = as[o[1]] || []).push(o[0]); });
      Object.keys(as).sort().forEach(function (k) { box.appendChild(el("p", { class: "pn-note ed-anl" }, [el("span", { text: "Played as" }), document.createTextNode(" "), el("b", { text: k, translate: "no" }), document.createTextNode(": "), el("span", { text: as[k].join(", "), translate: "no" })])); });
      if (A.skip) box.appendChild(el("p", { class: "pn-note ed-anl", text: A.skip === 1 ? "1 effect that a click on a shape starts is not played" : A.skip + " effects that a click on a shape starts are not played" }));
      return box;
    }
    // a cover's or a closing page's shapes, in paint order: a click chooses one (its panel shows)
    function shapeLine(q) {
      if (q.k === "shape") { var fl = q.f || {}, c = fl.fill && fl.fill !== "none" ? fl.fill : fl.ln && fl.ln !== "none" ? fl.ln : "", op = fl.op != null && fl.op < 100 ? fl.op : null; return { t: (c ? T(tokName(c)) : T("No fill")) + (op != null ? " · " + op + "%" : "") }; }
      if (q.k === "logo") { var L = logosOf(E.rec)[q.lg]; return L && L.src ? { t: L.name, own: true } : { t: T("No file yet") }; }
      if (q.k === "text") { var t = (q.paras || []).map(function (x) { return x.t || ""; }).join(" ").replace(/\s+/g, " ").trim(); return t ? { t: t.length > 40 ? t.slice(0, 39) + "…" : t, own: true } : { t: T("No words yet") }; }
      if (q.k === "pic") { var g = spicsOf(E.rec)[q.p]; return g ? { t: g.name, own: true } : { t: T("Picture") }; }
      if (q.k === "icon") return { t: (P.icons && P.icons.label(q.ic)) || T("Icon") };
      if (q.k === "art") return { t: T("From your file") };
      return { t: "" };
    }
    // a drawing of a file's own slide (step S8) is named after what it shows: a picture, or a drawing (a shape, a line, a group, a table)
    function artIc(q) { return artKind(q) === "Picture" ? IC.pic : IC.shape; }
    // what a thing of the file's own is, as its file's reading says it (round step R6): "shape", "line", "pic", "table", or "" where none is said
    function fileAs(q) { var f = fileOf(E.which), it = f && q && q.sp ? ((f.data.screen || {}).items || []).filter(function (x) { return x.sp === q.sp && x.as; })[0] : null; return it ? String(it.as.k || "") : ""; }
    // why a thing of the file stays drawn from its file (round step R6b): what the reading says the canvas has no twin for, in a sentence
    function stayWhy(q) {
      var STAY = { form: "It stays drawn from your file: the page has no such form.", fill: "It stays drawn from your file: the page has no such fill.", outline: "It stays drawn from your file: the page has no such outline.",
      picture: "It stays drawn from your file: its picture is cut to a form.", words: "It stays drawn from your file: its words follow a curve the page has no twin for, or wear more than one look.", mixed: "It stays drawn from your file: its words in this form wear more than one look.", table: "It stays drawn from your file: tables stand on slides." };
      var f = fileOf(E.which), its = f && q && q.sp ? ((f.data.screen || {}).items || []).filter(function (x) { return x.sp === q.sp; }) : [], as = (its.filter(function (x) { return x.as; })[0] || {}).as; if (!as || q.k !== "art") return "";
      return as.k === "table" ? STAY.table : STAY[as.why] || (as.own && its.some(function (x) { return x.text; }) ? STAY.mixed : "");
    }
    function stayRow(q) { var w = stayWhy(q); return w ? [{ ctl: "custom", key: "stay", wide: true, say: false, make: function () { return el("p", { class: "pn-note ed-anl", id: "ed-o-stay", text: w }); } }] : []; }
    // the picture that stands in the place of a file's own (one of the theme's pictures, by its place): another file takes it; taken off, the file's own shows again
    function filePicRow() {
      return { ctl: "file", make: "pic", where: biWhere, key: "fpic", label: "Picture", wide: true, id: "ed-fpic", accept: P.pictures.ACCEPT, empty: { words: "Drop a picture here to replace your file's, or choose one.", button: "Choose…" },
        show: function () { var x = one1(), g = x && typeof x.p === "number" ? spicsOf(E.rec)[x.p] : null; if (!g) return null; var svg = /^data:image\/svg/.test(g.src); return { name: g.name, src: g.src, meta: sizeWords(g.src, svg) + (svg ? " · " + T("cleaned") : "") }; },
        take: function (file) { var x = one1(); if (!x) return Promise.resolve(); return P.pictures.take(file, "theme").then(function (g) { var slot = picSlot(g, x); edit(function () { E.rec = slot.rec; E.filesDirty = true; E.after.files = true; x.p = slot.at; if (x.k === "pic") { x.fit = "fill"; delete x.crop; } E.changed = true; }); say("The picture is replaced."); }); },      // a picture of the page's own kind (round step R6b): the new one covers its place
        remove: function () { var x = one1(); if (!x) return; edit(function () { delete x.p; if (x.k === "pic") { var b0 = followOf(x) || {}; if (b0.fit) x.fit = b0.fit; else delete x.fit; if (b0.crop) x.crop = copy(b0.crop); else delete x.crop; } E.changed = true; }); say("Your file's own picture is back."); } };
    }
    function artKind(q) { var f = fileOf(E.which), it = f ? ((f.data.screen || {}).items || []).filter(function (x) { return x.sp === q.sp && x.svg; }) : []; return it.some(function (x) { return /<image\b/.test(x.svg); }) ? "Picture" : "Drawing"; }
    function decoOf() { return (cv().objs || []).filter(function (q) { return !q.role && q.k !== "title"; }); }
    function shapeList(ctx, paint) {
      var box = el("ol", { class: "ed-sl2 ed-shapes", id: "ed-shapes", "aria-label": T("Shapes") });
      paint(function () {
        box.textContent = "";
        decoOf().forEach(function (q) {
          var ln = shapeLine(q), b = el("button", { type: "button", class: "ed-st ed-stb", "data-id": q.id }, [el("span", { class: "ed-sti", "aria-hidden": "true" }, [icon(q.k === "shape" && C.LINES.indexOf(q.p) < 0 ? IC.shape : q.k === "art" ? artIc(q) : KIC[q.k] || IC.shape)]),
            el("span", { class: "ed-stw" }, [el("b", { text: T(nameOf(q)) }), el("small", { translate: ln.own ? "no" : null, text: ln.t })])]);
          if (q.hide) b.classList.add("off");
          b.addEventListener("click", function () { choose(members(q.id)); focusSel(); });
          box.appendChild(el("li", {}, [b]));
        });
      });
      return box;
    }
    // the transition a page designed here comes in with (the canvas's `move`): the show's gallery of drawings, its direction, its seconds;
    // with none set it comes in as the presentation has it
    function moveKey(c) { return c.move ? (c.move.m === "glide" ? "" : c.move.m) : null; }
    function moveArt(k) { var PS = P.shell && P.shell.present; return PS && PS.look && PS.look.art ? PS.look.art(k) : icon(IC.move); }
    function moveName(k) { var PS = P.shell && P.shell.present, m = PS && PS.look ? PS.look.moves().filter(function (x) { return x.k === k; })[0] : null; return m ? m.name : "As the presentation has it"; }
    // with none of its own, a page comes in as the presentation has it: the field shows that transition (this reader's show), unmarked
    function showMove() { var PS = P.shell && P.shell.present, t = PS && PS.look && PS.look.trans ? PS.look.trans("") : null; return t && typeof t.m === "string" ? t.m : null; }
    function transPick(b) {
      var PS = P.shell && P.shell.present; if (!PS || !PS.look) return;
      var k = moveKey(cv()), M = el("div", { class: "ed-trpick" }, [PS.look.gallery({ now: k != null ? k : showMove(), own: k != null, travel: coreOn("travel"), cols: 4, pick: function (x) { menuShut(); moveSet(x); b.focus(); } })]);
      P.menu.box({ box: M, role: "dialog" }); galAt(M, b, { kind: "trans", plain: true });
    }
    function moveSet(k) {
      edit(function () { var c = cv(); if (k == null) delete c.move; else { var was = c.move || {}, ds = P.shell.present.look.dirs(k); c.move = { m: k === "" ? "glide" : k }; if (was.s) c.move.s = was.s; if (ds.length) c.move.d = ds.some(function (d) { return d.k === was.d; }) ? was.d : ds[0].k; } E.changed = true; });
    }
    function transRow() {
      return { ctl: "custom", key: "move.m", label: "Transition", mark: true, make: function (ctx, paint) {
        var b = el("button", { type: "button", class: "pn-in ed-trf", id: "ed-trans", "aria-haspopup": "dialog" }), art = el("span", { class: "ed-tra", "aria-hidden": "true" }), nm = el("span", { class: "pn-cv ed-trn" });
        b.appendChild(art); b.appendChild(nm); b.appendChild(icon(IC.chev));
        b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; } transPick(b); });
        paint(function () {
          var k = moveKey(cv()), sk = k != null ? k : showMove(); art.textContent = ""; art.appendChild(sk != null ? moveArt(sk) : icon(IC.move)); nm.textContent = moveName(sk);
          b.title = k != null ? "" : T("As the presentation has it"); b.setAttribute("aria-label", colon(T("Transition"), T(moveName(sk))));
        });
        return b;
      } };
    }
    // the panel of a cover or a closing page with nothing chosen
    function endSections() {
      var w = E.which, cover = w === "cover", f = upNow(), name = "Page file";      // one name on the cover and the closing (observation 470); the page's own name is the panel's
      var fileRow = { ctl: "file", make: "slides", where: biWhere, key: "end.file", label: "File", id: "ed-end-upload", accept: PPT, wide: true, empty: { words: "Drop a PowerPoint file here, or choose one.", button: "Choose…", name: "Upload a slide file" },
        show: function () { var x = fileOf(w); return x ? { name: x.name, icon: cover ? IC.cover : IC.closing, meta: fileMeta(x) } : null; }, take: function (file) { return endTake(file); }, remove: function () { endDrop(); } };
      var sizeRow = { ctl: "custom", key: "end.size", wide: true, when: function () { return !sizeOk(f); }, make: function () { var a = f.data.size || [0, 0], S = C.size(look()); return el("p", { class: "pn-note ed-anl", id: "ed-end-size" }, [el("span", { text: "Its slide is" }), document.createTextNode(" " + in2(a[0]) + " × " + in2(a[1]) + " " + un() + "; "), el("span", { text: "the theme's slides are" }), document.createTextNode(" " + in2(S.w) + " × " + in2(S.h) + " " + un() + ". "), el("span", { text: "It is scaled to fit, centred." })]); } };
      // what the page draws as its box (a form it does not know, a chart), named under the file as Settings named it under a slide
      // template before plan step D2 deleted the template
      var plainRow = { ctl: "custom", key: "end.plain", wide: true, when: function () { return !!(f && ((f.data.screen || {}).plain || []).length); }, make: function () { return el("p", { class: "pn-note ed-anl", id: "ed-end-plain" }, [el("span", { text: "Drawn as a box:" }), document.createTextNode(" " + f.data.screen.plain.join(", "))]); } };
      var animSec = animSecOf(false);
      var delRow = { ctl: "button", key: "end.del", label: cover ? "No cover page" : "No closing page", words: "Delete the page", icon: SL_IC.bin, id: "ed-end-del", hint: T(cover ? "Presentations in this theme start at their first slide; its tile in the strip brings it back" : "Presentations in this theme end at their last slide; its tile in the strip brings it back"), act: function () { endOff(w, true); } };
      // a presentation's own cover or closing (plan step S12d): the theme's page again, one step of Undo; since step N12 its file, its logos
      // and its pictures are its own as well (kept in the presentation's own record, never in the theme)
      var dk = !!E.dk, asTheme = { ctl: "button", key: "end.astheme", label: "Theme's page", words: "As the theme has it", icon: IC.undo, id: "ed-end-astheme", hint: T("The page of the theme this presentation's first slide wears, taken again"), act: function () { endDo("theme", { key: E.key, end: E.which }); } };
      var dkNote = cover ? "This presentation's own cover. What is changed here, its files too, stays this presentation's: the theme is as it was." : "This presentation's own closing. What is changed here, its files too, stays this presentation's: the theme is as it was.";
      // (a cover that stands on its theme's own presentation file: its title is typed here, in the place of the file's sample title)
      var dkWords = { id: "pwords", title: "Words", when: function () { return cover && !!roleObj("title"); }, rows: [{ ctl: "text", key: "w.title", label: "Title", id: "ed-w-title", max: 120, place: function () { return titleOf(); }, hint: T("With none typed, the presentation's name") }] };
      if (dk && f) return [{ id: "end", title: name, note: dkNote, rows: [fileRow, asTheme, sizeRow, plainRow] }, dkWords, animSec].concat(lockNow() ? [] : [{ id: "areas", title: "Areas and shapes", when: function () { return decoOf().length > 0; }, rows: [{ ctl: "custom", key: "shapes", wide: true, make: shapeList }] }]);
      // step S8: the file's slide made editable: its file, its size said where it differs, its animations by what still stands, its things
      if (f && !lockNow()) return [
        { id: "end", title: name, note: cover ? "Your file's first slide opens every presentation, with its animations and its transition. Its shapes, words and pictures are yours to move, size, turn, retype, recolour or remove; what its layout draws behind them stays as the file has it." : "Your file's first slide ends every presentation, with its animations and its transition. Its shapes, words and pictures are yours to move, size, turn, retype, recolour or remove; what its layout draws behind them stays as the file has it.", rows: [fileRow, sizeRow, plainRow, delRow] },
        animSec,
        { id: "areas", title: "Areas and shapes", when: function () { return decoOf().length > 0; }, rows: [{ ctl: "custom", key: "shapes", wide: true, make: shapeList }] }
      ];
      if (f) {                                                        // a file's slide that stands whole and locked (more than 80 things of its own)
        var more = !!(ffOf(w) && ffOf(w).more);
        return [{ id: "end", title: name, note: more ? (cover ? "Your file's first slide holds more than 600 things: it opens every presentation as it is, with its animations and its transition. Design from scratch to change it here." : "Your file's first slide holds more than 600 things: it ends every presentation as it is, with its animations and its transition. Design from scratch to change it here.")
          : cover ? "Your file's first slide opens every presentation as it is, with its animations and its transition. Design from scratch to change it here." : "Your file's first slide ends every presentation as it is, with its animations and its transition. Design from scratch to change it here.", rows: [fileRow, sizeRow, plainRow, delRow] }, animSec];
      }
      var dirs = function () { var k = moveKey(cv()); return k == null ? [] : P.shell.present.look.dirs(k); };
      return [
        dk ? { id: "end", title: name, note: dkNote, rows: [fileRow, asTheme] } : { id: "end", title: name, note: cover ? "A PowerPoint file: its first slide opens every presentation as it is, with its animations and its transition." : "A PowerPoint file: its first slide ends every presentation as it is, with its animations and its transition.", rows: [fileRow, delRow] },
        bgCard(),                                                       // the one card Background (observations 469 and 471)
        { id: "pwords", title: "Words", rows: (cover ? [
          dk ? { ctl: "text", key: "w.title", label: "Title", id: "ed-w-title", max: 120, place: function () { return titleOf(); }, hint: T("With none typed, the presentation's name"), when: function () { return !!roleObj("title"); } }
            : { ctl: "text", key: "w.title", label: "Title", id: "ed-w-title", ro: true, place: function () { return T("The presentation's title"); }, hint: T("Asked when downloading"), when: function () { return !!roleObj("title"); } },
          { ctl: "text", key: "w.line2", label: "Second line", id: "ed-w-line2", max: 120, place: function () { return (P.company || {}).name || ""; }, when: function () { return !!roleObj("line2"); } },
          dk ? { ctl: "text", key: "w.by", label: "Presenter", id: "ed-w-by", max: 120, place: function () { return T("Asked when downloading"); }, hint: T("A presenter named when downloading stands in its place"), when: function () { return !!roleObj("by"); } }
            : { ctl: "text", key: "w.by", label: "Presenter", id: "ed-w-by", ro: true, place: function () { return T("Asked when downloading"); }, hint: T("The presenter and the date, asked when downloading"), when: function () { return !!roleObj("by"); } }] : [
          { ctl: "text", key: "w.title", label: "Title", id: "ed-w-title", max: 120, place: function () { return T("Thank you"); }, when: function () { return !!roleObj("title"); } },
          { ctl: "text", key: "w.line2", label: "Second line", id: "ed-w-line2", max: 120, place: function () { return T("A second line"); }, when: function () { return !!roleObj("line2"); } },
          { ctl: "text", key: "w.contact", label: "Contact", id: "ed-w-contact", max: 120, place: function () { return T("A contact line"); }, when: function () { return !!roleObj("contact"); } }]) },
        { id: "areas", title: "Areas and shapes", when: function () { return decoOf().length > 0; }, rows: [{ ctl: "custom", key: "shapes", wide: true, make: shapeList }] },
        { id: "move", title: "Animation", fold: cover, summary: function () { var k = moveKey(cv()); return T(moveName(k != null ? k : showMove())); },
          note: cover ? "A cover designed here comes in with its transition; one from your file keeps its own animations." : dk ? "Always the last slide: it ends this presentation and its PowerPoint file." : "Always the last slide: it ends every presentation and its PowerPoint file.", rows: [transRow(),
          { ctl: "seg", key: "move.d", label: "Direction", id: "ed-move-d", only: true, when: function () { return dirs().length > 0; }, opts: dirs().map(function (d) { var sh = dirs().some(function (x) { return x.k === "d"; }); return [d.k, d.name, sh && d.k === "c" ? ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z"] : DIR_IC[d.k]]; }) },
          { ctl: "num", key: "move.s", label: "Speed", id: "ed-move-s", unit: "s", min: 0.2, max: 3, step: 0.1, dec: 1, mark: true, when: function () { return moveKey(cv()) != null && moveKey(cv()) !== "none"; } }] }
      ];
    }
    function endCtx() {
      return {
        get: function (k) {
          var c = cv();
          if (k.indexOf("w.") === 0) { var r = k.slice(2); return (E.which === "cover" && !E.dk && (r === "title" || r === "by")) ? "" : E.dk && E.which === "cover" && r === "title" ? dkTitle() : roleWords(r); }
          if (k === "move.m") return moveKey(c); if (k === "move.d") return (c.move || {}).d || ""; if (k === "move.s") { var m = moveKey(c); return (c.move || {}).s || (m != null && P.shell.present.look.secs ? P.shell.present.look.secs(m) : 0.6); }
        },
        changed: function (k) {
          var c = cv();
          if (k === "move.m") return !!c.move; if (k === "move.d") return false; if (k === "move.s") return !!(c.move && c.move.s);
          return false;
        },
        back: function (k) { edit(function () { var c = cv(); if (k === "move.m") delete c.move; else if (k === "move.s" && c.move) delete c.move.s; E.changed = true; }); },
        set: function (k, v, o) {
          o = o || {};
          if (k === "move.m") { moveSet(v); return; }
          edit(function () {
            var c = cv();
            if (k === "move.d" && c.move) c.move.d = v;
            else if (k === "move.s" && c.move) c.move.s = Math.max(0.2, Math.min(3, Math.round(+v * 10) / 10));
            else if (k.indexOf("w.") === 0) {
              var r = k.slice(2), q = roleObj(r), t = String(v == null ? "" : v).replace(/\s+/g, " ").slice(0, 120); if (!o.live) t = t.trim(); if (!q) return;
              if (q.k === "title") { if (t) q.t = t; else delete q.t; } else q.paras = t ? [{ t: t }] : [];
            }
            E.changed = true;
          }, { burst: true, quiet: !!o.live });
          if (o.live && E.panel) E.panel.paint();
        }
      };
    }
    // ---- a slide's own panel (step S11; the mock's NS-create and NS-scratch), with nothing chosen: the theme it wears, the slide (how it
    // comes in, its background, the speaker's notes and the caption everyone sees), where it stands, and what is done with it
    function ownObjs() { return (cv().objs || []).filter(function (q) { return q.of !== "theme" && !C.stepsHid(q); }); }
    function themeId() { var hit = wearHit(); return hit && !hit.std ? hit.key : ""; }
    function partsChanged() { var c = cv(); return (c.gone || []).length > 0 || (c.objs || []).some(function (q) { return q.of === "theme" && partChanged(q); }); }
    function partOf(b, words) { var p = copy(b); p.of = "theme"; if (isHead(p) && words[p.k]) p.t = words[p.k]; return p; }
    function headWords() { var w = {}, s = wordsWas(); (cv().objs || []).forEach(function (q) { if (q.of === "theme" && isHead(q)) w[q.k] = q.t || ""; }); var had = cv().had || {}; if (w.title == null) w.title = had.title != null ? had.title : s.title || ""; if (w.subtitle == null) w.subtitle = had.subtitle != null ? had.subtitle : s.lead || ""; w.name = s.name || ""; return w; }      // `had`: what a title or subtitle taken off said last, typed and not kept yet too (F227)
    // a part back as the theme has it (its words stay the slide's); every part back, those taken off too
    function partBack(list) {
      if (!list.length) return;
      edit(function () { var c = cv(), w = headWords(); list.forEach(function (q) { var b = themePart(q.id), i = c.objs.indexOf(q); if (b && i >= 0) c.objs[i] = partOf(b, w); }); E.changed = true; });
    }
    function partsBack() {
      edit(function () { var c = cv(), w = headWords(), mine = ownObjs(); c.objs = themeParts().map(function (b) { return partOf(b, w); }).concat(mine); delete c.gone; E.sel = E.sel.filter(objOf); E.changed = true; });
      say("Every part is as the theme has it.");
    }
    // another theme for this slide: its parts are the new theme's (what the slide changed of the old one's goes with them), its own things
    // stay as they are, placed in the new theme's main area (PORTAL.canvas.rehome); one step of Undo
    function wearPick(key) {
      var cur = wearHit();
      if (cur && cur.key === key && !wearGone()) return;
      if (E.typing) typeEnd(); if (E.crop) cropEnd(); menuShut();
      SL.wearOf(key).then(function (w) {
        if (E.shut) return;
        var before = snap(), c = cv(), from = C.mainOf(E.W.doc), words = headWords(), mine = ownObjs();
        wearSet(w, key); w = E.W; E.wearTo = null; E.doc.wear = key; E.doc.look = copy(w.doc.look || {});
        mine = C.rehome(mine, from, C.mainOf(w.doc), C.size(look()));
        c.objs = themeParts().map(function (b) { return partOf(b, words); }).concat(mine); delete c.gone;
        E.sel = []; pushUndo(before); E.changed = true; layout(false); refresh(); keep();
        say("The slide wears this theme now; what stands on it is kept.");
      }, function () { say("This theme could not be opened."); });
    }
    // what stands on the slide laid out again in the theme's main area: one, two or three columns, or a large one and the rest
    function layOut(how) {
      if (!ownObjs().length) { say("Put something on the slide first."); return; }
      edit(function () { var c = cv(), laid = C.lay(ownObjs(), C.mainOf(E.W.doc), how), by = {}; laid.forEach(function (q) { by[q.id] = q; }); c.objs = c.objs.map(function (q) { return q.of !== "theme" && by[q.id] ? by[q.id] : q; }); E.changed = true; });
    }
    // the theme the slide wears, changed on its own editing screen; done there, the slide is here again
    function editTheme() {
      var id = themeId(), sid = E.sid; if (!id) return;
      // done there, the slide is here again
      function again() { if (P.shell.redraw) P.shell.redraw("slide-" + sid); }
      finish(false, function () { var h = P.editor.open({ mode: "theme", theme: { id: id }, back: again, way: "" }); if (!h) again(); });
    }
    // the theme the slide wears, by the app's one dropdown of themes (`thDrop`, PORTAL.shell.themes.drop; step EN2, the owner: "The dropdown
    // everywhere"), as a dashboard's: the default first, "Manage themes…" last (it leaves the screen as Done does); "No theme" only on a
    // slide that wears none, which is plain until one is picked
    function themeDrop(ctx, paint) {
      var TS = P.shell && P.shell.themes, key = function () { return E.doc.wear === "none" ? "none" : (wearHit() || {}).key || E.doc.wear || ""; };
      if (!TS || !TS.drop) return el("span", { class: "pn-cv", text: wearName() });
      var d = TS.drop({ id: "ed-sl-wear", side: "end", have: E.themes, value: key(), none: E.doc.wear === "none", manage: TS.open ? function () { finish(false, function () { TS.open(); }); } : null, picked: function () { if (d.key() !== "none") wearPick(d.key()); } });
      d.el.classList.add("ed-thd"); paint(function () { d.set(key()); });
      return d.el;
    }
    function moveRows() {
      var dirs = function () { var k = moveKey(cv()); return k == null ? [] : P.shell.present.look.dirs(k); };
      return [transRow(),
        { ctl: "seg", key: "move.d", label: "Direction", id: "ed-move-d", only: true, when: function () { return dirs().length > 0; }, opts: dirs().map(function (d) { var sh = dirs().some(function (x) { return x.k === "d"; }); return [d.k, d.name, sh && d.k === "c" ? ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z"] : DIR_IC[d.k]]; }) },
        { ctl: "num", key: "move.s", label: "Speed", id: "ed-move-s", unit: "s", min: 0.2, max: 3, step: 0.1, dec: 1, mark: true, when: function () { return moveKey(cv()) != null && moveKey(cv()) !== "none"; } }];
    }
    function nameBtn(id, ic, words, own, fn) {                        // a button of the field column whose words may be the user's own (a theme's, a section's, a presentation's name)
      return function (ctx, paint) {
        var b = el("button", { type: "button", class: "tb pn-btn ed-nb", id: id }, [icon(ic), el("span", {})]); b.addEventListener("click", function () { fn(b); });
        paint(function () { var t = words(), mine = own(); b.lastChild.textContent = t; b.title = mine ? t : ""; if (mine) P.shell.lang.named(b, t); if (mine) b.lastChild.setAttribute("translate", "no"); else b.lastChild.removeAttribute("translate"); });
        return b;
      };
    }
    function secNow() { var W = P.workspace && P.workspace.sections, D = P.shell.documents, key = D && D.key ? D.key(E.key) : E.key, id = W && W.of ? W.of(key) : ""; return { key: key, id: id && id !== "none" ? id : "", list: W && W.shown ? W.shown() : [] }; }
    // the section of the presentation this slide stands in (plan step NF4): its id and name, and every section of the presentation
    function dsecNow() {
      var D = deckNow(), X = P.decksecs, c = D && P.shell.slides.ops ? P.shell.slides.ops.ctx("deck-" + D.id) : null, secs = c ? c.secs || [] : [];
      var sl = c ? c.items.filter(function (it) { return it.kind === "slide"; }).map(function (it) { return it.key.slice(6); }) : [], id = X && E.sid ? X.of(secs, sl, E.sid) : "";
      return { ctx: c, id: id, name: (secs.filter(function (q) { return q.id === id; })[0] || {}).name || "", list: secs };
    }
    function dsecPick(b) {
      if (MENU && MENU.from === b) { menuShut(); return; }
      var g = dsecNow(), M = el("div", { class: "ed-trg ed-tol" });
      if (!g.list.length) M.appendChild(el("p", { class: "pn-note", text: T("This presentation has no section yet: a right click on a slide in the strip adds one.") }));
      [{ id: "", name: T("None") }].concat(g.list).forEach(function (x) {
        var it = el("button", { type: "button", role: "menuitem", "data-dsec": x.id || "none", class: g.id === x.id ? "on" : null }, [el("span", { translate: x.id ? "no" : null, text: x.name })]);
        it.addEventListener("click", function () { menuShut(); if (g.id === x.id || !g.ctx) return; flush().then(function () { if (E.shut) return; var ok = P.shell.slides.ops.section(g.ctx.key, "put", E.sid, x.id); if (ok) { E.line.push(histStep()); } E.stripSig = ""; paintStrip(); paintTop(); if (E.panel) E.panel.paint(); b.focus(); }); });
        M.appendChild(it);
      });
      galAt(M, b, { kind: "sec" });
    }
    function secPick(b) {
      if (MENU && MENU.from === b) { menuShut(); return; }
      var S0 = secNow(), M = el("div", { class: "ed-trg ed-tol" });
      [{ id: "", name: T("No folder") }].concat(S0.list).forEach(function (x) {
        var it = el("button", { type: "button", role: "menuitem", "data-sec": x.id, class: S0.id === x.id ? "on" : null }, [el("span", { translate: x.own ? "no" : null, text: x.id ? P.shell.title(x.id) || x.name : x.name })]);
        it.addEventListener("click", function () { menuShut(); flush().then(function () { P.shell.documents.move(S0.key, x.id || "none"); E.ctxK = ""; E.stripSig = ""; paintStrip(); paintTop(); layout(false); if (E.panel) E.panel.paint(); b.focus(); }); });
        M.appendChild(it);
      });
      galAt(M, b, { kind: "sec" });
    }
    function slideSections() {
      var none = E.doc.wear === "none", DS = P.shell.decks;
      // its name (round step R2, the owner's observation 48: "A Name field in the Slide panel (its first row): the one place a slide is
      // named")
      var nameSec = { id: "slname", title: "This slide", rows: [{ ctl: "text", key: "sl.name", label: "Name", id: "ed-sl-name", max: 80, place: function () { return placeName(); } }] };
      return [nameSec,
        { id: "sltheme", title: "Theme", badge: function () { return none ? T("None yet") : ""; }, note: none ? "This slide wears no theme yet: the house fonts, and no logo, page number or theme shapes. Pick one and your words, boxes and charts stay as they are." : wearGone() ? "The theme this slide wore was removed: it wears the default one." : null, rows: [
          { ctl: "custom", key: "sl.wear", label: "Wears", make: themeDrop },
          { ctl: "button", key: "sl.edit", label: "Its look", id: "ed-sl-theme", icon: IC.pencil, words: "Change the theme", act: editTheme, when: function () { return !none && !!themeId(); } },
          { ctl: "button", key: "sl.parts", label: "Its parts", id: "ed-sl-parts", icon: IC.undo, words: "As the theme has it", act: partsBack, when: function () { return !none && partsChanged(); } },
          allRow("theme", "ed-all-theme", function () { return !none; }), allRow("parts", "ed-all-parts", function () { return !none && partsChanged(); }, "The theme's parts on every slide")] },
        // the one card Background (observation 471: "Yes, single slides too"): what a slide sets wins over its theme; its own row under it
        bgCard([allRow("ground", "ed-all-bg")]),
        { id: "slide", title: "Slide", rows: moveRows().concat([allRow("move", "ed-all-move")], [
          ftRow(),
          { ctl: "button", key: "sl.layout", label: "Layout", id: "ed-sl-layout", icon: ["M4 5h16v14H4z", "M4 9.5h16", "M12 9.5V19"], words: "Change the layout", hint: T("Its title, texts, pictures, charts and tables moved into another layout"), when: layCan, act: layOpen },
          { ctl: "acts", key: "sl.lay", label: "Columns", id: "ed-sl-lay", opts: LAYS, short: { 1: "One\u2060", 2: "Two", 3: "Three", big: "One large" }, act: function (ctx, k) { layOut(k); }, off: function () { return !ownObjs().length; } },
          // a slide file on any slide (step N13): a presentation file or an HTML file; what it does with each is said on hover
          { ctl: "file", make: "slides", where: biWhere, key: "sl.file", label: "Slide file", wide: true, id: "ed-sl-file", accept: ".pptx,.potx,.html,.htm,application/vnd.openxmlformats-officedocument.presentationml.presentation,text/html",
            empty: { words: "A presentation file (.pptx), or a slide or presentation from Madav Studio as HTML: its slides are picked and come in editable. Any other HTML design, animation or object is placed as a live object.", button: "Upload a slide file" },
            show: function () { return null; }, take: function (f) { return fileTake(f); } },
          // its neighbour (step N15f): a spreadsheet's table brought in whole
          { ctl: "file", make: "table", where: biWhere, key: "sl.sheet", label: "Spreadsheet", wide: true, id: "ed-sl-sheet", accept: SHEET_ACC, when: function () { return sheetCan(); },
            empty: { words: "A spreadsheet workbook (.xlsx): pick a sheet and a range, and its table comes in with its formats, formulas, filters and look.", button: "Bring in a table" },
            show: function () { return null; }, take: function (f) { return sheetTake(f); } },
          { ctl: "text", key: "sl.story", label: "Caption", id: "ed-sl-story", max: 300, place: function () { return T("A line everyone sees under the slide"); } }]) },
        // its looks (plan step L3): beside the slide's own settings, with nothing chosen
        looksSec(),
        { id: "where", title: "Where it stands", note: "A slide stands in one place: its presentation (and a section of it), or by itself in a folder of the home.", rows: [
          // the presentation's own sections (plan step NF4, observation 150 fault 12), never the home's folders; choosing one moves the slide
          // into it. Filing into a folder of the home is its own row, Folder (the presentation's, or a slide's standing by itself), as before
          { ctl: "custom", key: "sl.sec", label: "Section", when: function () { return !!deckNow(); }, make: nameBtn("ed-sl-sec", IC.secadd, function () { var g = dsecNow(); return g.id ? g.name : T("None"); }, function () { return !!dsecNow().id; }, dsecPick) },
          { ctl: "custom", key: "sl.folder", label: "Folder", make: nameBtn("ed-sl-folder", IC.folder, function () { var S0 = secNow(); return S0.id ? P.shell.title(S0.id) : T("No folder"); }, function () { return false; }, secPick) },
          { ctl: "custom", key: "sl.deck", label: "Presentation", make: nameBtn("ed-sl-deck", SL_IC.deck, function () { var D = deckNow(); return D ? D.title : T("Choose…"); }, function () { return !!deckNow(); }, function () { if (deckNow()) { say("The strip on the left holds its slides: its cross takes this one out."); return; } flush().then(function () { DS.put(E.sid); }); }) },
          { ctl: "switch", key: "sl.flow", words: "In the list of slides", id: "ed-sl-flow", hint: T("Ticked, the arrows of a presentation lead to it") }] }
      ].filter(Boolean);
    }
    // "Apply to all slides" under a setting of the Slide panel (round step R3, the owner's observation 47): just that setting given to every
    // other content slide of the presentation this slide stands in (never its cover or closing page), one step of Undo, "Applied to 8 slides";
    // not shown for a slide in no presentation, nor for one alone in its presentation
    // each says what it gives (step FX27: two of them stood one under the other in the card Theme with the same words)
    function allRow(what, id, when, hint) {
      var W = { theme: "Apply theme to all slides", parts: "Apply parts to all slides", ground: "Apply background to all slides", move: "Apply transition to all slides" };
      return { ctl: "button", key: "sl.all." + what, label: W[what], wide: true, all: true, id: id, icon: IC.layers, words: W[what], hint: T(hint || { theme: "This theme on every slide of the presentation", ground: "This background on every slide of the presentation", move: "This transition on every slide of the presentation" }[what] || ""),
        when: function () { var D = deckNow(); return !!D && (D.slides || []).length > 1 && (!when || when()); },
        act: function () { applyAll(what); } };
    }
    function applyAll(what) {
      if (E.typing) typeEnd();
      flush().then(function () {
        if (E.shut) return; var n = SL.applyAll ? SL.applyAll(E.sid, what) : -1;
        if (n > 0) { E.line.push(histStep()); E.stripSig = ""; paintStrip(); paintTop(); say(n === 1 ? "Applied to 1 slide" : "Applied to " + n + " slides"); }
        else say(n === 0 ? (what === "parts" ? "Every slide that wears this theme has it already." : "Every slide has it already.") : "This slide stands in no presentation.");
      });
    }
    function slideCtx() {
      var base = endCtx(), PS = P.shell.present, ST = P.shell.story;
      return {
        get: function (k) {
          if (k === "sl.name") return (SL.get(E.sid) || {}).name || "";
          if (k === "sl.story") return ST ? ST.get(E.key) : "";
          if (k.indexOf("lk.") === 0) return lkCtxGet(k);              // the Looks card's own (step L3)
          if (k === "sl.flow") return !!(PS && PS.flow && PS.flow.on(E.key));
          return base.get(k);
        },
        changed: function (k) { return base.changed(k); },
        back: function (k) {
          base.back(k);
        },
        set: function (k, v, o) {
          o = o || {};
          if (k === "sl.name") {                                     // kept as it is left (not at every letter), one line of the activity trail
            if (o.live) return;
            if (SL.rename(E.sid, v)) { E.name = (SL.get(E.sid) || {}).name || ""; E.stripSig = ""; paintStrip(); paintTop(); }
            if (E.panel) E.panel.paint(); return;
          }
          if (k.indexOf("lk.") === 0) { lkCtxSet(k, v, o); return; }      // the Looks card's own (step L3)
          if (k === "sl.story") { if (ST) ST.set(E.key, String(v || "")); return; }
          if (k === "sl.flow") { if (PS && PS.flow) PS.flow.set(E.key, !!v); if (E.panel) E.panel.paint(); return; }
          base.set(k, v, o);
        }
      };
    }
    // the slide's own actions (step N3, observation 81): icons of the top line, the same lines in its More menu on a narrower window.
    // What a click does is read when it is clicked (the screen moves on to another slide of its strip without closing). Remove is
    // pressed twice: the words stand on the button itself, in red (PORTAL.said.sure, step EN9)
    function slideActs() {
      var L = [];
      function add(id, ic, t, fn, o) { L.push(Object.assign({ id: id, ic: ic, t: t, fn: fn }, o || {})); }
      // no small Present here (step OL-SD, the owner's observation 301: it ran the same `preview()` as the Preview button beside it; deleted from the code)
      // the page's own Download menu, opened once this click has gone its way (the shell shuts its menu on a click beside it)
      add("ed-sl-dl", SL_IC.down, "Download", function () { flush().then(function () { setTimeout(function () { if (SL.download && !E.shut) SL.download(); }, 0); }); });
      add("ed-sl-copy", SL_IC.copy, "Duplicate", function () { flush().then(function () { SL.copy(E.sid); }); });
      add("ed-sl-remove", SL_IC.bin, "Remove", function () { clearTimeout(E.t); E.t = 0; SL.remove(E.sid); }, { again: "Remove it: click again", bad: 1 });
      var out = L.map(function (a) {
        var b = el("button", { type: "button", class: "ib ed-act" + (a.bad ? " bad" : ""), id: a.id, title: T(a.t), "aria-label": T(a.t) }, [icon(a.ic), el("span", { class: "ed-asr", text: a.t })]);
        b.addEventListener("click", function () { if (a.again && !P.said.sure(b, T(a.again))) return; a.fn(b); });
        return b;
      });
      var more = el("button", { type: "button", class: "ib ed-amore", id: "ed-sl-more", title: T("This slide: more"), "aria-label": T("This slide: more"), "aria-haspopup": "menu" }, [icon(IC.more)]);
      function openMore() {
        menuAt(L.map(function (a) { return { k: a.id.replace(/^ed-/, ""), ic: a.ic, t: a.t, again: a.again, bad: !!a.bad, fn: function () { a.fn(more); } }; }), more, { kind: "acts" });
      }
      more.addEventListener("click", function () { if (MENU && MENU.kind === "acts") { menuShut(); return; } openMore(); });
      return out.concat([more]);
    }
