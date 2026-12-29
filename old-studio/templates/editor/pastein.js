    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: bareAtCaret, barHas, clipHeld, clipOut, clipRead, outerClip, pasteHas, pasteMenu, pasteWait, picIn, sheetPaste, wordsAtCaret
    uses head.js: C, copy, cv, E, edit, el, FROM_FILE, handKeep, keep, lockNow, look, O_DASH, objOf, P, PX, r2, undo
    uses screen.js: say
    uses hero.js: heroObj
    uses insert.js: acts, toolSet, whyNot
    uses drawing.js: isPlace, objMax, placesOf
    uses gestures.js: focusSel, inSlide, least
    uses typing.js: capNow, capSaid, cropEnd, drawOpts, flat, grow, picFile, picReplace, retype, selRead, splice, typeEnd, unflat, wordsBack,
      wordsStep
    uses tables.js: onClip
    uses steps.js: act, MENU
    uses ends.js: ownObjs
    uses dashpanel.js: dFresh
    uses leads.js: leadHtml, leadIn
    uses files.js: paBlank, paMake, paOn, paRead, sheetCan, sheetPlace
    */
    // ---- WHAT IS PASTED ON THE PAGE IN HAND (steps N15f, F18 and FX27; since step PC1 a part of its own, points P41 and P57; decisions 5915 to 5917). One way in
    // for the keys, the browser's own Paste and the menu's line: what was copied last is what comes. Cells are a table, figures a living block, as before;
    // words copied in another program are a text with their bold, italics, links and lists (`C.wordsIn`), "Words only" beside it and by Ctrl+Shift+V;
    // a picture is made by the one maker of a picture dropped (`picFile`, PORTAL.pictures). The clipboard's markup is read, never put into the page
    // (what is copied on this screen says so on the browser's clipboard, by the mark data-mv on its words)
    // the clipboard as values: its markup, its words, its files, and the things of this app it holds (`ours`)
    function clipRead(cd) {
      var get = function (t) { try { return cd && cd.getData ? cd.getData(t) || "" : ""; } catch (x) { return ""; } }, K = { html: get("text/html"), text: get("text/plain"), pics: [], files: [], names: [] };
      Array.prototype.forEach.call((cd && cd.files) || [], function (f) { K.files.push(f.type || "file"); K.names.push(f.name); if (P.pictures.kind(f)) K.pics.push(f); });
      return clipOurs(K);
    }
    function clipOurs(K) { K.ours = (new RegExp('data-mv="([a-z0-9]{1,40})"').exec(K.html.slice(0, 4000)) || [])[1] || ""; return K; }
    // things copied or cut here are put on the browser's clipboard too, as their words with the mark: so a paste knows which was copied last, this or what
    // another program copied since. A browser that does not let the page do it keeps the older rule (`clip.out` is not set)
    function clipOut(clip) {
      var lines = []; (clip.objs || []).forEach(function (q) { if (q.k === "table") (q.rows || []).forEach(function (r) { lines.push(r.map(function (c) { return String((c && c.t) || "").replace(/\s+/g, " "); }).join("\t")); }); else if (q.t && (q.k === "title" || q.k === "subtitle")) lines.push(q.t); else (q.paras || []).forEach(function (p) { lines.push(p.t || ""); }); });
      var esc = function (t) { return t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
      var hear = function (e) { if (!e.clipboardData) return; e.preventDefault(); e.stopImmediatePropagation(); try { e.clipboardData.setData("text/plain", lines.join("\n")); e.clipboardData.setData("text/html", "<div " + 'data-mv="' + clip.id + '">' + lines.map(function (l) { return "<p>" + esc(l) + "</p>"; }).join("") + "</div>"); clip.out = 1; } catch (x) {} };
      clip.id = C.id(); document.addEventListener("copy", hear, true); try { document.execCommand("copy"); } catch (x) {} document.removeEventListener("copy", hear, true);
    }
    // Ctrl+V: the browser's own paste says what was copied; where none comes, the things copied here are pasted as before
    function pasteWait(e) {
      clearTimeout(E.pasteTm); E.pasteDue = 1; E.pasteBare = e.shiftKey;
      E.pasteTm = setTimeout(function () { if (!E.pasteDue) return; E.pasteDue = 0; if (!clipHeld() && pasteNone()) return; act("paste"); }, 90);
    }
    function outerClip(e) { var a = document.activeElement; if (E.shut || P.presenting() || (a && a !== document.body && a !== document.documentElement) || document.querySelector("dialog[open]")) return; onClip(e); e.stopPropagation(); }      // while nothing of the screen has the focus the page's own body is the screen's, as its keys are
    // a button of the top line or of the insert bar pressed a moment ago (Undo, a chip) keeps the focus and holds no words: a paste is the page's all the same
    function barHas(t) { return !MENU && !!(t && t.closest && t.closest(".ed-top,.ed-bar")) && !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && !t.isContentEditable; }
    function clipHeld() { return !!(E.clip && (E.clip.objs.length || E.clip.dash)); }      // something copied on this screen waits: things of a slide, or a tile
    // cells copied from a spreadsheet and pasted on the slide (never while cells of a table are chosen: those take plain words, as before)
    function sheetPaste(e) {
      var due = E.pasteDue, bare = !!E.pasteBare; E.pasteDue = 0; E.pasteBare = false; clearTimeout(E.pasteTm);
      if (pasteTake(clipRead(e.clipboardData), { bare: bare })) { e.preventDefault(); return true; }
      if (due) { e.preventDefault(); act("paste"); return true; }
      return false;
    }
    // -> was it taken (what brings nothing is said, never silence); `o`: { bare: the words alone, at: where the menu was opened }
    function pasteTake(K, o) {
      o = o || {}; var own = clipHeld(), sure = own && !!E.clip.out, empty = !K.text && !K.html && !K.files.length;
      if (sure && (K.ours === E.clip.id || empty)) { act("paste", o.at); return true; }      // the things copied here are still what was copied last
      if (sure) own = false;
      var html = o.bare || K.ours ? "" : K.html, cells = !!html && C.wordsIn.cells(html), words = !!html && !cells && /<table\b/i.test(html);
      var mix = words && sheetCan() ? partsRead(html) : null;            // a table with words beside it: the table a table, the words a text of their own, none of them lost
      var res = (cells || (mix && E.dash)) && sheetCan() ? C.sheet.paste(html) : null; if (res && res.said.rows * res.said.cols < 2) res = null; if (res && mix) res.said.beside = 1; if (E.dash) mix = null;      // (on a dashboard the table alone, as before, and it says where the words go)
      var fig = paOn() && !E.dt && !words && !o.bare ? paRead(res, K.text) : null;      // paste anything (plan step F18): figures land as a living block
      var mark = res || mix ? html.length + ":" + C.thash([[html.slice(0, 6000)]]) : fig ? "t" + K.text.length + ":" + C.thash([[K.text.slice(0, 6000)]]) : "";
      if (!res && fig && own) fig = null;                                // words set out as a table are read only while nothing copied on this screen waits to be pasted
      if ((res || fig || mix) && !(own && mark === E.sheetMark && (E.clipAt || 0) > (E.sheetAt || 0))) {
        E.sheetMark = mark; E.sheetAt = Date.now(); handKeep();
        // a slide with nothing of its own yet becomes the living slide; anywhere else the table as before, with "As a living block" beside it
        if (mix) partsPut(mix, K, o); else if (fig && (!res || paBlank())) paMake(fig, res);
        else sheetPlace(res, o.at || null, true, fig ? { id: "ed-pa-live", words: "As a living block", fn: function () { if (E.dash) { try { O_DASH.api.del(); } catch (x) {} dFresh(); } else undo(); paMake(fig, res); } } : null);
        return true;
      }
      if (own) return false;
      var T0 = P.pasteany.takes({ text: K.text || (html && C.wordsIn(html).paras.length ? "words" : ""), files: K.pics.length ? K.pics.map(function (f) { return f.type || "image/png"; }) : K.files, names: K.names }, "slide");
      if (!T0.take) { say(T0.say, { ms: 12000 }); return true; }
      if (E.dash && T0.take === "words") { say("On a dashboard a paste brings cells, a picture or a tile. Words go in a Text.", { ms: 9000 }); return true; }
      if (lockNow()) { say(FROM_FILE); return true; }
      var row = T0.take === "picture" ? "pic" : "text"; if (!acts(row)) { say(whyNot(row)); return true; }
      if (row === "pic") picIn(K.pics[0], o.at); else wordsPut(K, o);
      return true;
    }
    // the tables of a copy and the words beside them, read: [{ res } | { paras, cut }], or null where no part of it is a table of two cells or more (a table that only sets words out
    // is words, with those beside it)
    function partsRead(html) {
      var L = [], lim = { chars: capNow(), paras: C.LIMITS.paras }, n = 0; C.wordsIn.parts(html).forEach(function (p) {
        var res = p.table ? C.sheet.paste(p.table) : null; if (res && res.said.rows * res.said.cols >= 2) { L.push({ res: res }); n++; return; }
        var W = p.words || p.table, was = L[L.length - 1]; if (was && was.html) was.html += W; else L.push({ html: W });
      });
      if (!n) return null; L.forEach(function (x) { if (x.html) { var r = C.wordsIn(x.html, lim); x.paras = r.paras; x.cut = r.cut; } });
      return L.filter(function (x) { return x.res || x.paras.length; });
    }
    // laid one under the other in the room left in the place for content (or where the menu was opened), as they stood: all of them chosen, one step of Undo
    function partsPut(L, K, o) {
      if (E.typing) typeEnd(); if (E.crop) cropEnd(); toolSet("");
      var objs = cv().objs, S = C.size(look()), m = C.mainOf(E.W.doc), into = o.at ? null : placesOf("text").filter(function (x) { return ((x.paras || [])[0] || {}).r !== "h"; })[0] || null, R = into || C.room(ownObjs(), E.W.doc).area;
      if (objs.filter(function (x) { return !x.sp; }).length + L.length - (into ? 1 : 0) > objMax()) { say("A page holds up to 80 things."); return; }
      var cut = false, made = L.map(function (x) {
        var t = x.res && x.res.table, q = C.obj(t ? Object.assign({}, copy(t), { k: "table", x: R.x, y: R.y, w: r2(Math.max(1, Math.min(t.w, R.w))), h: r2(Math.max(0.3, t.h)) }) : { k: "text", x: R.x, y: R.y, w: R.w, h: 0.4, paras: x.paras }, E.which); if (!q) return null;
        cut = cut || !!x.cut || !!t && !!(x.res.said.cutR || x.res.said.cutC); if (t) q.h = r2(Math.max(q.h, drawnHigh(q))); else wordsSize(q, { w: R.w, h: m.h }); return q;
      }).filter(Boolean), GAP = 0.12, all = made.reduce(function (a, q) { return a + q.h + GAP; }, -GAP), wide = made.reduce(function (a, q) { return Math.max(a, q.w); }, 0);
      // under one another; what the room below no longer holds stands beside, from the top again, where the slide is wide enough
      var x0 = o.at ? Math.max(0, Math.min(S.w - wide, o.at.x - wide / 2)) : R.x, y0 = o.at ? Math.max(0, Math.min(S.h - all, o.at.y - all / 2)) : R.y, foot = Math.max(m.y + m.h, y0 + R.h), x = x0, y = y0, col = 0, over = false;
      made.forEach(function (q) {
        if (y > y0 && y + q.h > foot && q.h <= foot - y0 && x + col + 0.2 + q.w <= S.w) { x += col + 0.2; y = y0; col = 0; }
        q.x = r2(x); q.y = r2(y); y += q.h + GAP; col = Math.max(col, q.w); if (q.k === "text" || q.y + q.h <= S.h) inSlide(q); over = over || r2(q.y + q.h) > S.h;      // (a table higher than the slide begins under its heading: it is not pushed up over it)
      });
      edit(function () { if (into) objs.splice(objs.indexOf(into), 1); made.forEach(function (q) { objs.push(q); }); E.tb = null; E.sel = made.map(function (q) { return q.id; }); E.changed = true; }); focusSel();
      say(cut ? "The table and the words beside it are on the page. What a table or a text cannot hold was left out." : over ? "The table and the words beside it are on the page. Together they are higher than the slide." : "The table and the words beside it are on the page.",
        { ms: 14000, act: K.text ? bareOffer(function () { undo(); wordsPut(K, { bare: true, at: o.at }); }) : null });
    }
    function pasteNone() { if (clipHeld()) return false; say(P.pasteany.takes({}, "slide").say, { ms: 12000 }); return true; }
    // a picture pasted: into the empty place chosen, else as one dropped or chosen from its file stands
    function picIn(f, at) {
      var q = E.sel.length === 1 ? objOf(E.sel[0]) : null, go = q && q.k === "pic" && isPlace(q) ? picReplace(q, f) : picFile(f, at || (E.dash || placesOf("pic").length ? null : midFree(true)));
      return go.then(null, function (x) { say(x && x.message || "This picture could not be read.", { ms: 9000 }); });
    }
    // the page's middle, or a step beside it where something pasted before stands just there (`only`: null where the middle is free)
    function midFree(only) {
      var S = C.size(look()), c = { x: S.w / 2, y: S.h / 2 }, n = 0, taken = function (q) { return q.of !== "theme" && !q.hide && Math.abs(q.x + q.w / 2 - c.x) < 0.05 && Math.abs(q.y + q.h / 2 - c.y) < 0.05; };
      while (n < 8 && (cv().objs || []).some(taken)) { c.x += 0.2; c.y += 0.2; n++; } return only && !n ? null : c;
    }
    // words as a text of the page: chosen, in its middle, as wide as they need, in the theme's font and colour; an empty text place chosen takes them. One step of Undo
    function wordsPut(K, o) {
      if (!o.bare && !K.ours && leadIn(K.text) && !/<a\b/i.test(K.html)) K = Object.assign({}, K, { html: leadHtml(K.text) });      // an address by itself leads where it says (point P39)
      var lim = { chars: capNow(), paras: C.LIMITS.paras }, r = (!o.bare && wordsFull(K, lim)) || C.wordsIn.plain(K.text, lim); if (!r.paras.length) { pasteNone(); return; }
      if (E.typing) typeEnd(); if (E.crop) cropEnd(); toolSet("");
      var objs = cv().objs, was = E.sel.length === 1 ? objOf(E.sel[0]) : null, into = was && was.k === "text" && isPlace(was) ? was : null;
      if (into) edit(function () { into.paras = r.paras; E.changed = true; });
      else {
        if (objs.filter(function (x) { return !x.sp; }).length >= objMax()) { say("A page holds up to 80 things."); return; }
        var S = C.size(look()), m = E.mode === "slide" && !E.hero ? C.mainOf(E.W.doc) : { x: S.w * 0.05, y: S.h * 0.1, w: S.w * 0.9, h: S.h * 0.8 }, base = { k: "text", x: m.x, y: m.y, w: m.w, h: 0.4, paras: r.paras }, q = E.hero ? heroObj(base) : C.obj(base, E.which); if (!q) return;
        wordsSize(q, m); var c = o.at || midFree();
        q.x = r2(Math.max(0, Math.min(S.w - q.w, c.x - q.w / 2))); q.y = r2(o.at ? Math.max(0, Math.min(S.h - q.h, c.y - q.h / 2)) : Math.max(Math.min(m.y, S.h - q.h), Math.min(m.y + m.h - q.h, c.y - q.h / 2)));
        inSlide(q); edit(function () { objs.push(q); E.sel = [q.id]; E.changed = true; });
      }
      focusSel();
      say(r.cut ? (E.mode === "slide" ? "A text on a slide holds up to 2,000 letters and 60 lines: the rest was left out." : "A text on a theme's page holds up to 600 letters: the rest was left out.") : "The words are on the page.", { ms: 14000, act: r.dressed && !o.bare && K.text ? bareOffer(function () { undo(); wordsPut(K, { bare: true, at: o.at }); }) : null });
    }
    // the words with their looks, or null: no markup, or one that holds fewer words than the bare words beside it, which then come in alone (never a word lost)
    function wordsFull(K, lim) {
      if (!K.html) return null; var D = C.wordsIn(K.html, lim), n = function (t) { return t.replace(/\s+/g, "").length; }, has = D.paras.reduce(function (a, p) { return a + n(p.t); }, 0);
      return D.paras.length && (D.cut || has >= 0.6 * n(K.text)) ? D : null;
    }
    function bareOffer(fn) { return { id: "ed-pa-bare", words: "Words only", fn: fn }; }
    // how high a thing stands once it is drawn (a table is as high as its rows), in inches: drawn once, never seen
    function drawnHigh(q) { var t = el("div"), n, h = 0; t.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;visibility:hidden;pointer-events:none"; E.draw.appendChild(t); C.draw(t, [q], drawOpts()); n = t.querySelector("[data-cv] table") || t.querySelector("[data-cv]"); if (n) h = Math.ceil(n.offsetHeight / PX * 100) / 100; t.remove(); return h; }
    // how large a text is that holds these words: drawn once where it will stand, never seen. As wide as its longest line, two thirds of the room at the most;
    // wider where it would be higher than the room, and smaller words where even that does not hold them
    function wordsSize(q, m) {
      var tmp = el("div"); tmp.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;visibility:hidden;pointer-events:none"; E.draw.appendChild(tmp); C.draw(tmp, [q], drawOpts());
      var n = tmp.querySelector("[data-cv]"), s = n && n.style; if (!n) { tmp.remove(); return; } s.height = "auto"; s.width = "max-content"; s.maxWidth = m.w * PX + "px"; var full = Math.ceil(n.offsetWidth / PX * 100 + 1) / 100; s.maxWidth = "";
      [0.66, 0.85, 1].some(function (k) { q.w = r2(Math.max(least(q)[0], Math.min(full, m.w * k))); s.width = q.w * PX + "px"; q.h = Math.ceil(n.offsetHeight / PX * 100) / 100; return q.h <= m.h; });
      if (q.h > m.h) { q.h = r2(m.h); q.f = Object.assign({}, q.f, { fit: "shrink" }); } q.h = r2(Math.max(least(q)[1], q.h)); tmp.remove();
    }
    // pasted while a text is typed, where the caret stands: the same looks, links and lists over the look the words round it have. What the text cannot
    // hold is said and nothing of it comes in, as before. -> was it taken
    function wordsAtCaret(K) {
      var T0 = E.typing, q = objOf(T0.id), D = wordsFull(K, { chars: 1e6, paras: 1e5 }); if (!q || !D || !D.dressed || C.wordsIn.cells(K.html)) return false;
      var F = flat(D.paras), t = F.s, r = selRead() || { a: T0.M.s.length, b: T0.M.s.length }, s = T0.M.s; if (/^[ \u00a0]/.test(K.text) && !/^\s/.test(t)) { t = " " + t; F.cp.unshift(null); } if (/[ \u00a0]$/.test(K.text) && !/\s$/.test(t)) { t += " "; F.cp.push(null); }
      var s2 = s.slice(0, r.a) + t + s.slice(r.b); if (s2.replace(/\n/g, "").length > capNow()) { say(capSaid()); return true; } if (s2.split("\n").length > C.LIMITS.paras) { say("A text holds up to 60 lines."); return true; }
      var i0 = (s.slice(0, r.a).match(/\n/g) || []).length, mid = r.a > 0 && s.charAt(r.a - 1) !== "\n", M = splice(T0.M, r.a, r.b, t, T0.pend);
      for (var j = 0; j < t.length; j++) { if (t.charAt(j) === "\n") continue; var b = Object.assign({}, M.cp[r.a + j]); if (b.web) { delete b.web; delete b.u; } Object.assign(b, F.cp[j]); M.cp[r.a + j] = Object.keys(b).length ? b : null; }
      F.pr.forEach(function (p, i) { if (p.r && !(i === 0 && (mid || M.pr[i0].r))) M.pr[i0 + i] = { r: p.r, lv: p.lv, pf: p.pf, mk: p.mk }; else if (!p.r && i && !T0.M.pr[i0].r) M.pr[i0 + i] = { r: "" }; });
      T0.M = M; T0.pend = undefined; q.paras = unflat(M); retype(r.a + t.length, r.a + t.length, true); grow(q, true); wordsStep(); E.changed = true; keep(); if (E.panel) E.panel.paint();
      say("The words are in the text.", { undo: false, ms: 14000, act: K.text ? bareOffer(function () { if (E.typing !== T0 || !wordsBack("undo")) return; bareAtCaret(K.text, r); }) : null }); return true;
    }
    function bareAtCaret(text, at) {
      var T0 = E.typing, q = objOf(T0.id), t = text.replace(/\r\n?/g, "\n").replace(/\t/g, " "), r = at || selRead() || { a: T0.M.s.length, b: T0.M.s.length }, s2 = T0.M.s.slice(0, r.a) + t + T0.M.s.slice(r.b);
      if (s2.replace(/\n/g, "").length > capNow()) { say(capSaid()); return; }
      T0.M = splice(T0.M, r.a, r.b, t, T0.pend); T0.pend = undefined; q.paras = unflat(T0.M); retype(r.a + t.length, r.a + t.length, true); grow(q, true); wordsStep(); E.changed = true; keep();
    }
    // the menu's Paste (a phone's only one while nothing is typed): the browser hands over what was copied once the reader lets it; what was copied here
    // comes without asking it
    function pasteHas() { return clipHeld() || !!(navigator.clipboard && navigator.clipboard.read); }
    function pasteMenu(at) {
      var own = clipHeld(), NC = navigator.clipboard, shut = function () { if (own) act("paste", at); else say("The browser did not hand over what was copied. Ctrl+V pastes it."); };
      if (!NC || !NC.read) { act("paste", at); return; }
      var ask = navigator.permissions && navigator.permissions.query ? navigator.permissions.query({ name: "clipboard-read" }).then(function (x) { return x.state; }, function () { return "prompt"; }) : Promise.resolve("prompt");
      ask.then(function (st) {
        if (own && st !== "granted") { act("paste", at); return null; }
        return NC.read().then(function (items) {
          var K = { html: "", text: "", pics: [], files: [], names: [] }, jobs = [];
          items.forEach(function (it) { it.types.forEach(function (t) { jobs.push(it.getType(t).then(function (b) { if (t === "text/html") return b.text().then(function (x) { K.html = x; }); if (t === "text/plain") return b.text().then(function (x) { K.text = x; }); K.files.push(t); if (/^image\//.test(t)) K.pics.push(new File([b], "Picture." + t.slice(6).replace("+xml", ""), { type: t })); })); }); });
          return Promise.all(jobs).then(function () { if (E.shut) return; if (!pasteTake(clipOurs(K), { at: at })) shut(); });
        });
      }).then(null, function () { if (!E.shut) shut(); });
    }
