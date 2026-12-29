    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: alignTo, bindType, brush, brushSet, brushTile, brushTop, canType, capNow, capSaid, caretAt, cropEnd, cropGhost, cropMove, cropStart,
      curveOff, drawOpts, fitSet, flat, grow, growHand, headsLay, iconSet, lenOf, level, lineOf, listGet, listSet, lookFor, nodeOf, onKeysAt,
      paraRange, picFile, picReplace, picSlot, picSrc, pointAt, pointIn, rebase, retype, selNow, selRead, selSet, sortKeys, spicsOf, splice, spread,
      textModel, typeEnd, typeStart, typingThis, unflat, units, upTo, wordAt, wordsAre, wordsBack, wordsFrom, wordsGet, wordsHand, wordsOn, wordsSet,
      wordsStep
    uses head.js: C, chosen, coreHeld, cv, dress, E, edit, el, files, fromFile, groundNow, isEnd, keep, look, LOOKK, nameSync, O_DASH, objOf, P, pal,
      pushUndo, PX, r2, redo, refresh, sameAs, save, SL, snap, T, tbFm, undo, upNow, WK
    uses screen.js: paintTop, say, wordsOf
    uses hero.js: heroPicIn, heroPicSize
    uses insert.js: addAt, dashAdd1, toolSet, trail
    uses drawing.js: bbox, drawOver, frameBox, isPlace, liveChart, nameOf, objMax, pageNow, placeAt, placesOf, rulers, underTy
    uses gestures.js: choose, focusSel, inSlide, least, members, moveNodes, redrawOne
    uses tables.js: bindCell, cellPut, tbLay, tbOf, tbPer, tbRoles, tbSync, tbTyped
    uses tabletools.js: tbBrush, tbLinkCols, tbLinkSay
    uses steps.js: act, menuShut
    uses figin.js: figNowFn, figPaint
    uses panel.js: fput, fv, isHead, one1, paintPanel, tokOf, weight
    uses dashpanel.js: dFresh
    uses dashtable.js: dtEnd
    uses pastein.js: bareAtCaret, clipHeld, clipRead, picIn, wordsAtCaret
    uses leads.js: leadHtml, leadIn, leadOnWords, slideKey
    uses files.js: objCtx
    */
    // ---- typing in place (docs/plan-editor.md 5.3): a double click, Enter or F2 on a text or a shape, or a second click on a text chosen,
    // types its words on the slide itself. A text's words are paragraphs with roles and runs: what the browser writes is read back as plain
    // letters and set against what was there (what stayed keeps its look, what is new takes the look of the letter before it, a new line the
    // role of the line it was made from), so the words are always values, never markup; pasted words are plain. While words are chosen the
    // Typography section dresses them alone (runs); a paragraph's and a box's values go to the whole text. A shape's words are plain lines.
    // One Undo per typing session; a new text left empty goes away; Escape, a press elsewhere or another thing chosen ends it
    function canType(q) { return !!q && !coreHeld(q) && !q.ft && !E.hand && (lineOf(q) || (!q.role && (q.k === "text" || (q.k === "shape" && C.LINES.indexOf(q.p) < 0)))); }
    // a cover's or a closing page's own line typed on the slide too (decision 167, built with step S8): its second line, its contact and the
    // closing's title, each one line of plain words as its panel writes them (up to 120 letters); the cover's title and the presenter's
    // line stay the download's (decision 166)
    // (a presentation's own cover, plan step S12d: its title and its presenter's line are typed too, for that presentation alone)
    function lineOf(q) { return !!q && ((E.mode === "slide" && q.of === "theme" && isHead(q)) || (isEnd() && !q.sp && ((q.k === "text" && (q.role === "line2" || q.role === "contact" || (!!E.dk && q.role === "by"))) || (q.k === "title" && (E.which === "closing" || !!E.dk))))); }
    function lineOwn(q) { return isHead(q) ? !!q.t : (q.paras || []).some(function (p) { return /\S/.test(p.t || ""); }); }
    // how many letters a text holds where it stands (a theme's page 600, a slide 2,000), and how that is said; a line's own length
    function capNow() { return E.mode === "slide" ? C.LIMITS.chars : C.LIMITS.charsTheme; }
    function capSaid() { return E.mode === "slide" ? "A text on a slide holds up to 2,000 letters." : "A text on a theme's page holds up to 600 letters."; }
    function lineCap(q) { return E.mode === "slide" ? (q.k === "title" ? P.shell.slides.titleMax : 160) : 120; }
    function lineFull(q) { return E.mode !== "slide" ? "This line holds up to 120 letters." : q.k === "title" ? "A title holds up to 200 letters." : "A subtitle holds up to 160 letters."; }
    function nodeOf(id) { return E.draw ? E.draw.querySelector('[data-cv="' + id + '"]') : null; }
    function selNow() { var sr = E.host && E.host.shadowRoot; return sr && sr.getSelection ? sr.getSelection() : document.getSelection(); }
    function sortKeys(o) { var r = {}; Object.keys(o || {}).sort().forEach(function (k) { r[k] = o[k]; }); return r; }
    function runOf(r) { var o = {}; Object.keys(r || {}).forEach(function (k) { if (k !== "t") o[k] = r[k]; }); return Object.keys(o).length ? o : null; }
    // a text's words as one string (its paragraphs joined by a line break), each letter's own look, each paragraph's role
    function flat(ps) {
      var s = "", cp = [], pr = [];
      (ps && ps.length ? ps : [{ t: "" }]).forEach(function (p, i) {
        if (i) { s += "\n"; cp.push(null); }
        pr.push({ r: p.r || "", lv: p.lv || 0, pf: p.pf, mk: p.mk }); var t = p.t || "";      // its own place and mark go along (step OP1)
        if (p.runs) p.runs.forEach(function (r) { var o = runOf(r); for (var j = 0; j < r.t.length; j++) cp.push(o); }); else for (var j = 0; j < t.length; j++) cp.push(null);
        s += t;
      });
      return { s: s, cp: cp, pr: pr };
    }
    function unflat(M) {
      var out = [], at = 0;
      M.s.split("\n").forEach(function (t, i) {
        var p = { t: t }, pr = M.pr[i] || {}; if (pr.r) p.r = pr.r; if (pr.pf) p.pf = Object.assign({}, pr.pf); if (pr.mk) p.mk = Object.assign({}, pr.mk); if ((pr.r === "b" || pr.mk) && pr.lv) p.lv = pr.lv;
        var cps = M.cp.slice(at, at + t.length);
        if (cps.some(Boolean)) { var rs = [], key = null; for (var j = 0; j < t.length; j++) { var o = cps[j] || {}, kk = JSON.stringify(sortKeys(o)); if (rs.length && kk === key) rs[rs.length - 1].t += t.charAt(j); else { var r = Object.assign({}, o); r.t = t.charAt(j); rs.push(r); key = kk; } } if (rs.some(function (r) { return Object.keys(r).length > 1; })) p.runs = rs; }
        out.push(p); at += t.length + 1;
      });
      return out;
    }
    // words put in the place of the letters a to b: what stays keeps its look and its paragraph's role; what is new takes the look of the
    // letter before it (or the look given for what is typed next, `pend`), a new line the role of the line it was made from
    function splice(A, a, b, ins, pend) {
      var s = A.s, base = pend !== undefined ? pend : a > 0 && s.charAt(a - 1) !== "\n" ? A.cp[a - 1] : a < s.length && s.charAt(a) !== "\n" ? A.cp[a] : null;
      // a new line of a list whose looks are its lines' own (a file's: step OP1) goes on in the look of the line it was made from, never in its link
      var i1 = (s.slice(0, a).match(/\n/g) || []).length, q1 = A.pr[i1]; if (pend === undefined && !base && a > 1 && q1 && q1.pf && q1.pf.l != null && A.cp[a - 2]) { base = Object.assign({}, A.cp[a - 2]); if (base.web) { delete base.web; delete base.c; delete base.u; } if (!Object.keys(base).length) base = null; }
      if (pend === undefined && base && base.fg) { base = Object.assign({}, base); delete base.fg; if (!Object.keys(base).length) base = null; }      // a letter typed beside a live figure takes its look, never the figure (plan step Y1)
      var cp = A.cp.slice(0, a).concat(ins.split("").map(function (ch) { return ch === "\n" ? null : base; })).concat(A.cp.slice(b));
      var i0 = (s.slice(0, a).match(/\n/g) || []).length, dn = (s.slice(a, b).match(/\n/g) || []).length, m = (ins.match(/\n/g) || []).length, pr = A.pr.slice(0, i0 + 1), k;
      for (k = 0; k < m; k++) pr.push(Object.assign({}, A.pr[i0] || { r: "" }));
      pr = pr.concat(A.pr.slice(i0 + dn + 1));
      return { s: s.slice(0, a) + ins + s.slice(b), cp: cp, pr: pr };
    }
    // the words as the browser now holds them, set against the words before (the one place they differ is where they were typed)
    function rebase(A, s2, pend) {
      var a = A.s, la = a.length, lb = s2.length, p = 0, q = 0;
      while (p < la && p < lb && a.charAt(p) === s2.charAt(p)) p++;
      while (q < la - p && q < lb - p && a.charAt(la - 1 - q) === s2.charAt(lb - 1 - q)) q++;
      return splice(A, p, la - q, s2.slice(p, lb - q), pend);
    }
    // the letters of the words drawn (a step's number and the stand-in for an empty line not counted), and the point at a letter
    function paraEls(ed) { return Array.prototype.filter.call(ed.childNodes, function (n) { return n.nodeType === 1 && (n.tagName === "P" || n.tagName === "DIV"); }); }
    function skip(x) { return x.nodeType === 1 && ((x.classList && x.classList.contains("cv-n")) || x.tagName === "BR"); }
    function lenOf(x) { if (x.nodeType === 3) return x.nodeValue.replace(/​/g, "").length; if (x.nodeType !== 1 || skip(x)) return 0; var n = 0; for (var c = x.firstChild; c; c = c.nextSibling) n += lenOf(c); return n; }
    function upTo(x, node, off) {
      if (x === node) { if (x.nodeType === 3) return x.nodeValue.slice(0, off).replace(/​/g, "").length; var n = 0; for (var i = 0; i < off && i < x.childNodes.length; i++) n += lenOf(x.childNodes[i]); return n; }
      var m = 0; for (var c = x.firstChild; c; c = c.nextSibling) { if (c === node || (c.contains && c.contains(node))) return skip(c) ? m : m + upTo(c, node, off); m += lenOf(c); } return m;
    }
    function posOf(ed, node, off) {
      if (!node || !(node === ed || ed.contains(node))) return -1;
      var ps = paraEls(ed), at = 0, i;
      if (node === ed) { for (i = 0; i < Math.min(off, ps.length); i++) at += lenOf(ps[i]) + 1; return off >= ps.length ? Math.max(0, at - 1) : at; }
      for (i = 0; i < ps.length; i++) { if (ps[i] === node || ps[i].contains(node)) return at + upTo(ps[i], node, off); at += lenOf(ps[i]) + 1; }
      return Math.max(0, at - 1);
    }
    // (never inside a live figure, plan step Y1: the point beside it, `inFg`)
    function pointIn(x, k) {
      var last = null, got = null;
      (function walk(n) { if (got) return; if (n.nodeType === 3) { var v = n.nodeValue, L = v.replace(/​/g, "").length, inFg = !!(n.parentNode && n.parentNode.classList && n.parentNode.classList.contains("cv-fg")); if (k <= L && !(inFg && (k === L || k === 0))) { var i = 0, c = 0; while (c < k && i < v.length) { if (v.charAt(i) !== "​") c++; i++; } got = { node: n, off: i }; return; } k -= L; last = n; return; } if (skip(n)) return; for (var c2 = n.firstChild; c2; c2 = c2.nextSibling) walk(c2); })(x);
      return got || (last ? { node: last, off: last.nodeValue.length } : { node: x, off: x.childNodes.length });
    }
    // the point at a letter of a cell's words: at the start of a line of a list it is in that line, not after the line break that ends the line before it
    function cellPoint(x, k) {
      var p = pointIn(x, k); if (p.node.nodeType !== 3 || p.off < p.node.nodeValue.length || !/\n$/.test(p.node.nodeValue)) return p;
      var w = document.createTreeWalker(x, NodeFilter.SHOW_TEXT), n, next = null; while ((n = w.nextNode())) if (n === p.node) { next = w.nextNode(); break; }
      return next ? { node: next, off: next.nodeValue.replace(/[^\u200b][\s\S]*$/, "").length } : p;
    }
    function pointAt(ed, at) { var ps = paraEls(ed); for (var j = 0; j < ps.length; j++) { var L = lenOf(ps[j]); if (at <= L || j === ps.length - 1) return pointIn(ps[j], Math.min(at, L)); at -= L + 1; } return { node: ed, off: 0 }; }
    function selSet(a, b) {
      var T0 = E.typing; if (!T0 || !T0.ed) return;
      var pin = T0.kind === "cell" ? cellPoint : pointIn;
      T0.sel = { a: Math.min(a, b), b: Math.max(a, b) }; if (keysElse()) { wordsMark(); return; }
      var r = document.createRange(), s = selNow(), A = T0.kind === "text" ? pointAt(T0.ed, a) : pin(T0.ed, a), B = T0.kind === "text" ? pointAt(T0.ed, b) : pin(T0.ed, b);
      try { r.setStart(A.node, A.off); r.setEnd(B.node, B.off); s.removeAllRanges(); s.addRange(r); } catch (x) {}
      wordsMark();
    }
    // ---- A FIELD IN HAND KEEPS THE KEYS (step TX1, point F186; decision 6096). A choice put on the words with the browser's own hand takes the keys with it: a
    // figure typed in Size went on in the words (its second digit over the word, Enter as a new line, Tab as an indent). So while a control is worked with the
    // keys (`:focus-visible`: any field, a button come to by Tab), and as it is left for the next one, the words' choice is kept in its values alone and
    // marked on the slide (`wordsMark`); a button pressed by a mouse or a finger hands the keys back to the words, as ever. Escape in the field does too (`wordsHand`)
    function keysElse() {
      var a = document.activeElement, l = E.keysAt; if (a === E.host) return false; if (a && a !== document.body) return a.matches(":focus-visible");
      return !!(l && l.v && l.n.isConnected);
    }
    function onKeysAt(e) { if (e.type === "focusin") { var n = e.target; E.keysAt = { n: n, v: n !== E.host && !!(n.matches && n.matches(":focus-visible")) }; } if (E.typing) wordsMark(); }
    function wordsMark() {
      var H = window.CSS && CSS.highlights, T0 = E.typing; if (!H || typeof window.Highlight !== "function") return;
      if (!T0 || !T0.ed || !T0.sel || T0.sel.b <= T0.sel.a || document.activeElement === E.host) { H.delete("ed-words"); return; }
      var pin = T0.kind === "text" ? pointAt : T0.kind === "cell" ? cellPoint : pointIn, A = pin(T0.ed, T0.sel.a), B = pin(T0.ed, T0.sel.b), r = document.createRange();
      try { r.setStart(A.node, A.off); r.setEnd(B.node, B.off); H.set("ed-words", new window.Highlight(r)); } catch (x) {}
    }
    function wordsHand() { var T0 = E.typing; if (!T0 || !T0.ed || !T0.sel) return false; var r = T0.sel; T0.ed.focus({ preventScroll: true }); selSet(r.a, r.b); return true; }      // the keys back to the words, as they were chosen
    function selRead() {
      var T0 = E.typing; if (!T0 || !T0.ed) return null; var s = selNow(); if (!s || !s.rangeCount) return T0.sel || null;
      var r = s.getRangeAt(0), f = T0.kind === "text" ? posOf : function (ed, n, o) { return ed === n || ed.contains(n) ? upTo(ed, n, o) : -1; }, a = f(T0.ed, r.startContainer, r.startOffset), b = f(T0.ed, r.endContainer, r.endOffset);
      if (a < 0 || b < 0) return T0.sel || null;
      return { a: Math.min(a, b), b: Math.max(a, b) };
    }
    // the words read back from what the browser holds: a text's paragraphs; a shape's plain lines
    function readText(ed) {
      var out = [], cur = -1;
      function txt(n) { var s = ""; (function walk(x) { if (x.nodeType === 3) s += x.nodeValue; else if (x.nodeType === 1 && !skip(x)) Array.prototype.forEach.call(x.childNodes, walk); })(n); return s.replace(/​/g, "").replace(/[\r\n]+/g, " "); }
      Array.prototype.forEach.call(ed.childNodes, function (n) {
        if (n.nodeType === 1 && (n.tagName === "P" || n.tagName === "DIV")) { out.push(txt(n)); cur = -1; return; }
        if (skip(n)) return; var t = txt(n); if (cur < 0) { out.push(""); cur = out.length - 1; } out[cur] += t;
      });
      return out.length ? out : [""];
    }
    function typeStart(id, at, o) {
      o = o || {}; var q = objOf(id); if (!canType(q)) return false;
      if (E.typing && E.typing.id === id) { caretAt(at); return true; }
      if (E.typing) typeEnd(); if (E.crop) cropEnd(); menuShut(); if (E.tool) toolSet("");
      E.sel = [id];
      E.typing = { id: id, kind: lineOf(q) ? "line" : q.k, before: o.before || snap(), fresh: !!o.fresh, sel: null, pend: undefined };
      if (E.typing.kind === "line" && !lineOwn(q)) at = "all";         // a line showing its sample words: what is typed takes their place
      // a slide's empty title or subtitle shows where it is typed (its placeholder, on this screen alone); typed, it starts from nothing:
      // drawn empty, so there are no placeholder words to add to (decision 341)
      if (E.mode === "slide" && ((isHead(q) && !q.t) || isPlace(q))) redrawOne([q]);
      if (q.f && C.WARPS.indexOf(q.f.warp) >= 0) redrawOne([q]);      // words on a curve are typed standing straight (round step R6d: `straight`)      // a layout's place too: its hint goes, its first line waits in its own role
      bindType(); drawOver(); paintPanel(); figPaint();
      caretAt(at); wordsFrom(); return true;
    }
    // ---- UNDO WHILE WORDS ARE TYPED (step FX27, the deep dive's fault 6; decision 5886): Ctrl+Z takes back the last words, never the new text
    // box. The words in hand have a line of their own (PORTAL.history, the one rule of a line); let go, its steps are steps of the document's line
    // (`wordsLeft`, step FX30; decision 5957: Undo goes on where it was, and what was taken back is given again). A step is a word typed, letters taken away one after another, a paste, a new line, a look given to words
    // chosen; its state is the thing as it stood, and where the caret was. One rule for a text, a shape, a slide's title and a table's cell,
    // on a slide and on a dashboard's tile
    function wordsAre() {
      var T0 = E.typing, q = T0 && (T0.kind === "cell" ? tbOf(T0.id) : objOf(T0.id)); if (!q) return null; var r = selRead() || T0.sel || { a: 0, b: 0 };
      return { q: JSON.stringify(q), s: T0.M ? T0.M.s : ((T0.ed || {}).innerText || "").replace(/\u200b/g, ""), a: r.a, b: r.b };
    }
    function wordsFrom() { var T0 = E.typing; if (!T0) return; E.words.clear(); T0.line = E.words; T0.was = wordsAre(); T0.wk = ""; }
    // what was typed, pasted or dressed just now, set against the words before it: the same step while letters follow one another inside a word
    // (`look`: what gave the words a look; `live`: it is still being typed or dragged. What one field goes through until it is taken is one step, and so are a
    // stepper's presses within 900 ms, the line's own rule of a burst: step TX1)
    function wordsStep(look, live) {
      var T0 = E.typing; if (!T0 || !T0.line || T0.ime) return; var now = wordsAre(), was = T0.was; if (!now || !was || now.q === was.q) { if (look && !live) T0.wrun = false; return; }
      if (look) {
        var on = T0.wk === "=" + look && (T0.wrun || (!live && (look === "pt" || look === "ls" || look === "panel") && Date.now() - T0.wt < 900)); if (!on) { T0.line.push(T0.sel ? Object.assign({}, was, { a: T0.sel.a, b: T0.sel.b }) : was); paintTop(); }      // taken back, the same words are chosen
        T0.wk = "=" + look; T0.wrun = !!live; T0.wt = Date.now(); T0.wl = false; T0.was = now; return;
      }
      var a = was.s, b = now.s, p = 0, z = 0; while (p < a.length && p < b.length && a.charAt(p) === b.charAt(p)) p++; while (z < a.length - p && z < b.length - p && a.charAt(a.length - 1 - z) === b.charAt(b.length - 1 - z)) z++;
      var put = b.slice(p, b.length - z), cut = a.length - z - p, k = put.length === 1 && !cut && put !== "\n" ? "in" : cut === 1 && !put ? "out" : "";
      var same = !!k && k === T0.wk && (k === "in" ? p === T0.wp && !(T0.wl && /\S/.test(put) && /\s/.test(a.charAt(p - 1))) : p === T0.wp || p === T0.wp - 1);
      if (!same) { T0.line.push(was); paintTop(); }
      T0.wl = (same && T0.wl) || /\S/.test(put); T0.wk = k; T0.wp = k === "in" ? p + 1 : p; T0.was = now;
    }
    // `way` "undo" or "redo" -> whether the words in hand had a step that way: they are given back as they were, still typed
    function wordsBack(way) {
      var T0 = E.typing; if (!T0 || !T0.line) return false; var s = T0.line[way](wordsAre), q = s && (T0.kind === "cell" ? tbOf(T0.id) : objOf(T0.id)); if (!s || !q) return false;
      var v = JSON.parse(s.q); Object.keys(q).forEach(function (k) { if (!(k in v)) delete q[k]; }); Object.assign(q, v);
      T0.pend = undefined; T0.wk = ""; retype(s.a, s.b, true); T0.was = s;
      if (T0.kind === "line") nameSync(); if (T0.kind === "cell") { tbSync(q.id); tbLay(); } if (isHead(q)) headsLay(); hintPaint();
      E.changed = true; keep(); paintTop(); if (E.panel) E.panel.paint(); return true;
    }
    // the words let go: every state of theirs on the document's line, under the step they are (`before`), and what was taken back on its Redo. `at`: the
    // document with the words' thing still in it. A table's cell is one step, as a sheet's is; what was taken back of it comes again whole. A dashboard's
    // tile: on the dashboard's own line, by its engine
    function wordsLeft(T0, at, moved) {
      if (!T0.line) return; var W0 = T0.line.all(), a = W0.undos.slice(1), b = W0.redos, k = "", cell = T0.kind === "cell"; if (!moved && !b.length) return;
      if (E.dt) { if (!cell) try { O_DASH.api.thingWords(E.dt.id, a.map(thing), b.map(thing)); } catch (e) {} return; }
      Object.keys(at.pic.p).forEach(function (x) { if (x.slice(x.indexOf("/") + 1) === T0.id) k = x; }); if (!k) { if (moved) pushUndo(T0.before); return; }
      function thing(s) { return JSON.parse(s.q); }
      function state(s) { var p = Object.assign({}, at.pic.p); p[k] = s.q; return Object.assign({}, at, { pic: { p: p, r: at.pic.r } }); }
      if (cell) { a = []; b = moved ? [] : b.slice(0, 1).map(function (s) { var q = thing(s); cellDone(q, T0); return { q: JSON.stringify(q) }; }); }
      if (moved) pushUndo(T0.before); else if (SL.hist && SL.hist.cut && (E.mode === "slide" || E.dk)) SL.hist.cut();
      E.line.words(a.map(state), b.map(state));
    }
    // a cell let go: a list's last empty lines are not kept, what was typed from "=" on is its formula (step N15c; one from a file left as it was
    // keeps the result the file saved), one that answers a day is written as a date
    function cellDone(tq, T0) {
      var tc = tq && tq.rows[T0.r] ? tq.rows[T0.r][T0.c] : null; if (!tc) return;
      var f0 = T0.fm0; if (f0 && f0.ff && tc.t === f0.fm) tc.t = f0.was; else { var as0 = f0 && !T0.enter && P.formula.home(String(tc.t || "").trim()) === f0.fm; tbFm(tc); if (as0 && !f0.fa) delete tc.fa; if (tc.t !== T0.t0) tbPer(tc); }      // (step FN2) opened and left as it was, one kept from before stays so; Enter puts it anew
      var dated = tc.fm && !tc.ff && !tc.nf && C.formula.dated(tq, T0.r, T0.c); if (dated) tc.nf = { k: "date", p: dated === "dt" ? "dt" : "d" };
      C.troom(tq, true); C.tput(tq);
    }
    function typingThis(q) { return !!(E.typing && q && E.typing.id === q.id); }
    // the drawn words made typable (after every drawing of the screen too, while a text is typed)
    function bindType() {
      var T0 = E.typing, q = T0 && objOf(T0.id); if (!q) return;
      if (T0.kind === "cell") { bindCell(); return; }                  // a table's cell: typed in the cell itself (step S13a)
      var n = nodeOf(T0.id), ed = !n ? null : q.k === "text" || T0.kind === "line" ? n : n.querySelector(".pz-shw");
      if (n && !ed && q.k === "shape") {                               // a shape with no words yet: drawn with an empty line to type in
        var tmp = el("div"); C.draw(tmp, [Object.assign({}, q, { paras: [{ t: "​" }] })], drawOpts()); var nn = tmp.querySelector("[data-cv]"); if (nn) { n.replaceWith(nn); n = nn; ed = n.querySelector(".pz-shw"); }
      }
      if (!ed) return;
      if (T0.kind === "text" && P.figs && (q.paras || []).some(function (p) { return (p.runs || []).some(function (r) { return r.fg; }); })) { q.paras = P.figs.live(q.paras, figNowFn()); Array.prototype.forEach.call(ed.querySelectorAll(".cv-fg"), function (x) { x.setAttribute("contenteditable", "false"); if (!x.nextSibling || x.nextSibling.nodeType !== 3) x.parentNode.insertBefore(document.createTextNode("\u200b"), x.nextSibling); if (!x.previousSibling || x.previousSibling.nodeType !== 3) x.parentNode.insertBefore(document.createTextNode("\u200b"), x); }); }      // a live figure is typed as one piece, its words as the page writes it now (plan step Y1)
      ed.style.overflow = "visible"; if (q.f && q.f.cols >= 2 && q.k === "text") { ed.style.minHeight = ""; ed.style.height = q.h * PX + "px"; ed.style.columnFill = "auto"; }      // what is typed is seen whole, whatever its box holds (step TX1, point F187)
      T0.node = n; T0.ed = ed; T0.M = T0.kind === "text" ? flat(q.paras) : null; n.style.zIndex = "3";      // the words typed stand over what lies on them (the sample tiles too)
      if (T0.kind === "text") ed.setAttribute("contenteditable", "true"); else { ed.setAttribute("contenteditable", "plaintext-only"); if (ed.contentEditable !== "plaintext-only") ed.setAttribute("contenteditable", "true"); }
      ed.setAttribute("spellcheck", "true"); ed.setAttribute("role", "textbox"); ed.setAttribute("aria-multiline", String(T0.kind !== "line")); ed.setAttribute("aria-label", T(nameOf(q)));
      if (T0.kind === "text") { ed.style.setProperty("--ed-hint", JSON.stringify(T("Your text"))); ed.setAttribute("aria-placeholder", T("Your text")); hintPaint(); }      // an empty text shows a grey hint until its first letter (observation 363)
      ed.classList.add("ed-typing"); ed.style.pointerEvents = "auto"; ed.style.cursor = "text"; ed.style.outline = "none"; ed.style.userSelect = "text"; ed.style.webkitUserSelect = "text";
      Array.prototype.forEach.call(ed.querySelectorAll(".cv-n"), function (x) { x.setAttribute("contenteditable", "false"); });
      ed.addEventListener("input", onType); ed.addEventListener("keydown", onTypeKey); ed.addEventListener("paste", onPaste); if (T0.kind === "text") ed.addEventListener("beforeinput", onBefore);
      ed.addEventListener("drop", function (e) { e.preventDefault(); }); ed.addEventListener("compositionstart", function () { if (E.typing) E.typing.ime = true; });
      ed.addEventListener("compositionend", function () { if (E.typing) { E.typing.ime = false; onType({}); } });
    }
    function hintPaint() { var T0 = E.typing; if (!T0 || !T0.ed || T0.kind !== "text") return; T0.ed.classList.toggle("ed-hint", !readText(T0.ed).join("").replace(/\u200b/g, "").trim()); }
    // the caret where the words were pressed (where the browser can tell), else at their end; "all": every word chosen (a new text's seed)
    function caretAt(at) {
      var T0 = E.typing; if (!T0 || !T0.ed) return; T0.ed.focus({ preventScroll: true });
      var len = T0.kind === "text" ? T0.M.s.length : lenOf(T0.ed);
      if (at === "all") { selSet(0, len); return; }
      if (at && typeof at === "object") {
        var sr = E.host.shadowRoot, cp = null;
        try { cp = document.caretPositionFromPoint ? document.caretPositionFromPoint(at.x, at.y, { shadowRoots: [sr] }) : null; } catch (x) { cp = null; }
        if (cp && cp.offsetNode && (cp.offsetNode === T0.ed || T0.ed.contains(cp.offsetNode))) { var k = T0.kind === "text" ? posOf(T0.ed, cp.offsetNode, cp.offset) : upTo(T0.ed, cp.offsetNode, cp.offset); if (k >= 0) { if (at.word && T0.kind === "line") { var wd = wordAt((T0.ed.textContent || "").replace(/​/g, ""), k); selSet(wd[0], wd[1]); } else selSet(k, k); return; } }
      }
      selSet(len, len);
    }
    // the word at a letter of a line (a double click on a slide's title chooses it, as a presentation program does: decision 341): its letters and
    // figures, an apostrophe or a hyphen inside it; between two words, the space alone is no word (the caret stays there)
    function wordAt(t, k) {
      var W0 = /[0-9A-Za-z\u00C0-\u024F\u0370-\u03FF\u0400-\u04FF'’_-]/, a = k, b = k;
      while (a > 0 && W0.test(t.charAt(a - 1))) a--;
      while (b < t.length && W0.test(t.charAt(b))) b++;
      return [a, b];
    }
    function onType(e) {
      var T0 = E.typing; if (!T0 || T0.ime || (e && e.isComposing)) return; var q = objOf(T0.id); if (!q) return;
      var cap = capNow();
      if (T0.kind === "text") {
        hintPaint(); var s2 = readText(T0.ed).join("\n"), r = selRead();
        if (s2.replace(/\n/g, "").length > cap) { say(capSaid()); var back = T0.sel ? T0.sel.a : T0.M.s.length; retype(back, back, true); return; }
        var M2 = rebase(T0.M, s2, T0.pend), shape = M2.pr.length !== T0.M.pr.length;
        // the first letter of an empty line that goes on in the look of the line above (`splice`): the browser wrote it plain, so it is drawn in that look at once (F247)
        var born = !shape && !!r && r.a > 0 && !!M2.cp[r.a - 1] && T0.M.s.split("\n")[(M2.s.slice(0, r.a).match(/\n/g) || []).length] === "";
        T0.M = M2; T0.pend = undefined; q.paras = unflat(M2);
        if (born || (shape && M2.pr.some(function (p) { return p.r === "n"; }))) retype(r ? r.a : s2.length, r ? r.b : s2.length, true);      // a step added or taken: numbered again
        else T0.sel = r;
      } else if (T0.kind === "line") {                                  // a page's own line: plain words on one line, as its panel writes them
        var w = (T0.ed.innerText || "").replace(/​/g, "").replace(/\s+/g, " "), top = lineCap(q);
        if (w.length > top) {                                           // full: only what is new gives way, the words that stood stay, and it is seen as it is typed (step FX30)
          var w0 = isHead(q) ? q.t || "" : ((q.paras || [])[0] || {}).t || "", h = 0, z = 0; while (h < w0.length && w0.charAt(h) === w.charAt(h)) h++; while (z < w0.length - h && w0.charAt(w0.length - 1 - z) === w.charAt(w.length - 1 - z)) z++;
          var fit = Math.max(0, top - h - z); w = (w.slice(0, h) + w.slice(h, h + fit) + w.slice(w.length - z)).slice(0, top); T0.ed.textContent = w; selSet(h + fit, h + fit);
        }
        if (w.length >= top) say(lineFull(q), { undo: false });
        if (isHead(q)) { if (/\S/.test(w)) q.t = w; else delete q.t; } else q.paras = /\S/.test(w) ? [{ t: w }] : [];
        T0.dirty = true; nameSync(); if (isHead(q)) headsLay(); wordsStep(); E.changed = true; keep(); paintTop(); return;
      } else {
        var t = (T0.ed.innerText || "").replace(/​/g, "").replace(/\r/g, "").replace(/\n+$/, "");
        if (t.replace(/\n/g, "").length > cap) { say(capSaid()); t = t.slice(0, cap); }
        if (t) q.paras = t.split("\n").map(function (x) { return { t: x }; }); else delete q.paras; delete q.t;
      }
      grow(q, true); wordsStep(); E.changed = true; keep(); paintTop();
    }
    // a new paragraph, and words taken away across paragraphs, are made in the words' values (a step's or a bullet's paragraph is laid out
    // by the page: the browser would write the new line inside it); letters typed inside a paragraph are the browser's own
    function onBefore(e) {
      var T0 = E.typing; if (!T0 || T0.kind !== "text" || T0.ime) return; var q = objOf(T0.id); if (!q) return;
      var t = e.inputType || "", r = selRead() || { a: T0.M.s.length, b: T0.M.s.length }, s = T0.M.s, cross = s.slice(r.a, r.b).indexOf("\n") >= 0, rep = null;
      if (t === "insertParagraph" || t === "insertLineBreak") rep = ["\n", r.a, r.b];
      else if (r.a === r.b && t === "deleteContentBackward" && r.a > 0 && s.charAt(r.a - 1) === "\n") rep = ["", r.a - 1, r.a];
      else if (r.a === r.b && t === "deleteContentForward" && s.charAt(r.a) === "\n") rep = ["", r.a, r.a + 1];
      else if (r.a === r.b && /^delete(Word|SoftLine|HardLine)Backward$/.test(t) && r.a > 0 && s.charAt(r.a - 1) === "\n") rep = ["", r.a - 1, r.a];
      else if (cross && /^(delete|insertText|insertReplacementText)/.test(t)) rep = [t.indexOf("insert") === 0 ? String(e.data || "") : "", r.a, r.b];
      if (!rep) return;
      e.preventDefault();
      var s2 = s.slice(0, rep[1]) + rep[0] + s.slice(rep[2]);
      if (s2.replace(/\n/g, "").length > capNow()) { say(capSaid()); return; }
      T0.M = splice(T0.M, rep[1], rep[2], rep[0], T0.pend); T0.pend = undefined; q.paras = unflat(T0.M);
      var at = rep[1] + rep[0].length; retype(at, at, true); grow(q, true); wordsStep(); E.changed = true; keep();
    }
    function onPaste(e) {
      var T0 = E.typing; if (!T0) return; var K = clipRead(e.clipboardData), bare = !!E.pasteBare, t = K.text.replace(/\r\n?/g, "\n").replace(/\t/g, " "); E.pasteBare = false;
      // a picture and no words (step PC1): it comes in as on the page itself
      if (!/\S/.test(t) || K.names.indexOf(t) >= 0) { if (K.pics.length) { e.preventDefault(); e.stopPropagation(); typeEnd(); choose([]); picIn(K.pics[0]); return; } }
      // nothing to bring in (step PC1): the words chosen stay, and it is said. A thing copied on this screen that holds no words comes onto the page, as a picture does
      if (!/\S/.test(t) && (K.ours || !t) && (T0.kind !== "text" || bare || K.ours || !C.wordsIn(K.html).paras.length)) {
        e.preventDefault(); e.stopPropagation(); if (K.ours && clipHeld() && E.clip.id === K.ours) { typeEnd(); act("paste"); return; }
        say(P.pasteany.takes({ files: K.files, names: K.names }, "slide").say, { ms: 12000 }); return;
      }
      if (T0.kind === "line") t = t.replace(/\s+/g, " ");                // a page's own line: one line
      if (T0.kind !== "text") { if (T0.kind === "line" || T0.ed.getAttribute("contenteditable") !== "plaintext-only") { e.preventDefault(); document.execCommand("insertText", false, t); } return; }
      e.preventDefault(); var u = bare || K.ours ? "" : leadIn(K.text), r = u ? selRead() : null;
      if (r && r.b > r.a && /\S/.test(T0.M.s.slice(r.a, r.b))) {     // an address pasted over words chosen: they lead there (step PC1, point P39)
        leadOnWords(u, r); say("The words lead there now.", { undo: false, ms: 14000, act: { id: "ed-pa-bare", words: "Paste the address", fn: function () { if (E.typing === T0 && wordsBack("undo")) bareAtCaret(K.text, r); } } }); return;
      }
      if (u && !/<a\b/i.test(K.html)) K.html = leadHtml(K.text);
      if (!bare && !K.ours && K.html && wordsAtCaret(K)) return; bareAtCaret(K.text);
    }
    function onTypeKey(e) {
      var T0 = E.typing; if (!T0) return; var q = objOf(T0.id), ctl = e.ctrlKey || e.metaKey, k = (e.key || "").toLowerCase();
      e.stopPropagation();                                              // the screen's keys (the arrows, Delete, Ctrl+C...) are the words' while they are typed
      if (e.key === "Escape") { e.preventDefault(); var id = T0.id; typeEnd(); if (objOf(id)) choose([id]); focusSel(); return; }
      if (ctl && (k === "z" || k === "y")) { e.preventDefault(); if (k === "y" || e.shiftKey) redo(); else undo(); return; }      // the last words first (`wordsBack`)
      if (ctl && k === "v") { E.pasteBare = e.shiftKey; return; }     // Ctrl+Shift+V: the words alone (step PC1)
      if (ctl && (k === "b" || k === "i" || k === "u")) { e.preventDefault(); var rs = selRead(); if (rs) T0.sel = rs; var key = "f." + k, ctx = objCtx(); ctx.set(key, !ctx.get(key)); return; }      // the words chosen as they are now (the browser tells of a choice a moment later)
      if (slideKey(e)) return;                                        // the side and size of the words, a link, a new slide, present (step PC1)
      if (T0.kind === "text" && e.key === "Tab") { e.preventDefault(); level(e.shiftKey ? -1 : 1); return; }
      if (T0.kind === "line" && (e.key === "Enter" || e.key === "Tab")) { e.preventDefault(); var id0 = T0.id; typeEnd(); if (objOf(id0)) choose([id0]); focusSel(); return; }      // one line: Enter ends it

    }
    // the text drawn again from its values while it is typed (a role, a look given to words chosen, a paste), the words chosen kept
    function retype(a, b, focus) {
      var T0 = E.typing, q = T0 && objOf(T0.id); if (!q) return;
      var had = focus || (document.activeElement === E.host);
      redrawOne([q]); bindType(); if (had) T0.ed.focus({ preventScroll: true }); selSet(a, b);
    }
    function typeEnd() {
      var T0 = E.typing; if (!T0) return;
      if (E.dt && E.t) save();                                         // on a dashboard's tile: what was typed is kept while it is still that typing, so it is one step of Undo with it, however late the save would come (step EN9)
      E.typing = null; wordsMark(); figPaint();
      var q = objOf(T0.id), objs = cv().objs;
      if (T0.kind === "cell") {                                        // a cell's words are kept as they were typed: one step of Undo; its column stands right once every cell in it is a figure
        var tq = tbOf(T0.id), tc = tq && tq.rows[T0.r] ? tq.rows[T0.r][T0.c] : null;
        if (tc && T0.M && /\n+$/.test(T0.M.s)) { var keepN = T0.M.s.replace(/\n+$/, "").length; T0.M = splice(T0.M, keepN, T0.M.s.length, ""); cellPut(tc, T0.M); }      // a list's last lines left empty are not kept
        cellDone(tq, T0);
        if (tq) tbRoles(tq);
        var over1 = !!tq && !!tq.ln && !!tc && tc.t !== T0.t0 && T0.r >= C.tbody(tq)[0] && T0.r < C.tbody(tq)[1] && tbLinkCols(tq).indexOf(T0.c) >= 0;
        var ts = snap(), tm = !sameAs(T0.before, ts); wordsLeft(T0, ts, tm); if (tm) { E.changed = true; keep(); }
        refresh({ part: true, also: [T0.id] }); if (over1) tbLinkSay(tq); if (E.wearTo != null) dress(); return;      // the table alone is drawn again (plan step OL-2p)
      }
      var at = snap();                                                // the thing still there, for the words taken back from a new text that goes away
      if (q && q.k === "text" && T0.fresh && !(q.paras || []).some(function (p) { return /\S/.test(p.t || ""); })) { objs.splice(objs.indexOf(q), 1); E.sel = E.sel.filter(function (x) { return x !== T0.id; }); }      // a new text left empty goes away
      if (q && q.k === "shape") { if (q.paras && !q.paras.some(function (p) { return p.t; })) delete q.paras; }
      if (q && T0.kind === "line") { if (isHead(q)) { var tt = (q.t || "").trim(); if (tt) q.t = tt; else delete q.t; nameSync(); } else { var pt = ((q.paras || [])[0] || {}).t || ""; q.paras = pt.trim() ? [{ t: pt.trim() }] : []; } }
      var moved = !sameAs(T0.before, snap()); wordsLeft(T0, at, moved); if (moved) { E.changed = true; keep(); }
      refresh({ part: true, also: [T0.id] }); if (q && objOf(q.id) && T0.kind !== "line") { grow(q, true); }      // a page's own line keeps its box, as its panel does
      if (E.wearTo != null) dress();                                  // the theme another tab gave the slide meanwhile (step HF6)
    }
    // a slide's title and subtitle as large as the canvas's one rule writes them (C.headFit, step FX27), laid on the drawing as it stands: while one
    // is typed (a key draws nothing again), and where a thing beside them came, went or moved; under a title on two lines the subtitle's hint steps aside
    function headsLay() {
      if (E.mode !== "slide" || E.dt || !E.draw) return; var L = look(), all = cv().objs || [], both = false;
      all.filter(isHead).forEach(function (q) {
        var n = nodeOf(q.id); if (!n || q.sp) return; var g = C.headFit(q, q.t || "", { look: L, near: all });
        if (q.t) { n.style.fontSize = ((q.f || {}).pt || L.sizes[q.k]) * g.k / 72 * PX + "px"; n.style.height = (g.h || q.h) * PX + "px"; var s0 = n.getAttribute("data-small"), s1 = g.k < 1 ? String(g.k) : null; if (s1 !== s0) { if (s1) n.setAttribute("data-small", s1); else n.removeAttribute("data-small"); if (E.panel) E.panel.paint(); } }
        if (q.k === "title") both = !!g.h; else n.style.visibility = both && !q.t && !typingThis(q) ? "hidden" : "";
        var f = E.over && E.over.querySelector('.ed-o[data-id="' + q.id + '"]'), b = f && frameBox(q); if (b) { f.style.top = b.top + "px"; f.style.height = b.h + "px"; f.classList.toggle("tyx", underTy(q)); }
      });
    }
    // a text that grows to its words (Fit text: Grow the box; a text box's own way unless it says otherwise): its height follows them
    // (`keep`: typed in, or sized by hand: with columns or a curve the box is made higher where its words need it, never lower. Step TX1, point F189)
    function grow(q, keepH) {
      if (!q || q.rot) return; var fit = q.k === "text" ? (q.f && q.f.fit) || "grow" : (q.f && q.f.fit) || "none"; if (fit !== "grow") return;
      var n = nodeOf(q.id); if (!n) return; var box = q.k === "text" ? n : n.querySelector(".pz-shw"); if (!box) return;
      // a pill, a tag, a ribbon or a badge that fits its words (plan step SH7; the owner's observation 172, idea 6): as wide as its words on
      // one line need, by the canvas's one rule (`own.fit`: the form's own room less its insets); its middle stays where it stood
      var acr = q.k === "shape" && C.own && C.own.grows ? C.own.grows(q.p) : "";
      if (acr) {
        var s0 = box.style.cssText; box.style.right = "auto"; box.style.width = "max-content"; box.style.whiteSpace = "pre";
        var cs = getComputedStyle(box), tw = Math.max(0, box.scrollWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0)) / PX; box.style.cssText = s0;
        var z = C.own.fit(q, tw); if (!z || (Math.abs(z.w - q.w) < 0.005 && Math.abs(z.h - q.h) < 0.005)) return;
        var cx = q.x + q.w / 2, cy = q.y + q.h / 2; q.w = z.w; q.h = z.h; q.x = r2(cx - q.w / 2); if (acr === "wh") q.y = r2(cy - q.h / 2);
        if (E.typing) { n.style.left = q.x * PX + "px"; n.style.top = q.y * PX + "px"; n.style.width = q.w * PX + "px"; n.style.height = q.h * PX + "px"; } else redrawOne([q]);
        trail(); rulers(); keep(); return;
      }
      var cols = !!q.f && q.f.cols >= 2, warp = q.f && C.WARPS.indexOf(q.f.warp) >= 0 ? q.f.warp : "";
      if (warp) {                                                      // along a curve: the box in which they are drawn at their own size
        if (E.typing && E.typing.id === q.id) return;
        var said = (q.paras || []).map(function (p) { return p.runs ? p.runs.map(function (r) { return r.t; }).join("") : p.t || ""; }).join(" ").replace(/\s+$/, ""), z0 = (q.f.pt || look().sizes.body) / 72 * PX, S0 = C.size(look()); if (!said) return;
        if (keepH && C.curve(warp, q.w * PX, q.h * PX, z0, said.length).size >= z0 * 0.98) return;
        if (q.k === "shape" && C.curve(warp, q.w * PX, q.h * PX, z0, said.length).size >= z0 * 0.98) return;      // a shape keeps its width, and a height its words can do with
        var cb = C.curveBox(warp, q.w * PX, z0, said.length, { w: (q.k === "shape" ? q.w : S0.w) * PX, h: Math.max(S0.h / 3, S0.h - q.y) * PX }), cw = Math.ceil(cb.w / PX * 100) / 100, ch = Math.ceil(cb.h / PX * 100) / 100; if (Math.abs(cw - q.w) < 0.02) cw = q.w; if (cw === q.w && Math.abs(ch - q.h) < 0.02) return;
        var kw = (E.curved = E.curved || {})[q.id], x0 = q.x, w0 = q.w; if (kw && kw.w === q.w) { x0 = kw.x0; w0 = kw.w0; }      // the width it had before any curve, for the way back
        q.x = r2(Math.max(0, Math.min(S0.w - cw, q.x + (q.w - cw) / 2))); q.y = r2(Math.max(0, Math.min(S0.h - ch, q.y))); q.w = r2(cw); q.h = r2(ch); E.curved[q.id] = { w: q.w, x: q.x, w0: w0, x0: x0 }; redrawOne([q]); trail(); rulers(); keep(); if (E.panel) E.panel.paint(); return;
      }
      var st = box.style, h0 = st.height, i0 = st.inset, f0 = st.columnFill;
      if (cols) st.columnFill = "balance";                             // the least height at which its columns hold every word: the browser finds it
      if (q.k === "text") st.height = "auto"; else { st.inset = "0 0 auto 0"; st.height = "auto"; }
      var need = Math.max(least(q)[1], Math.ceil(box.offsetHeight / PX * 100) / 100);
      if (cols) { st.columnFill = f0; for (var more = 0; more < 40; more++) { st.height = need * PX + "px"; if (box.scrollWidth <= box.clientWidth + 1) break; need = r2(need + 0.03); } if (keepH) need = Math.max(need, q.h); }
      st.height = h0; if (q.k !== "text") st.inset = i0;
      if (Math.abs(need - q.h) > 0.005) { q.h = r2(need); if (q.k === "text") { n.style.height = q.h * PX + "px"; moveNodes([q]); } else if (!E.typing) redrawOne([q]); trail(); rulers(); keep(); if (cols && !E.typing && E.panel) E.panel.paint(); }
    }
    // Straight again: the box has the width the curve took from it, and its place where it was not moved since; one sized by hand meanwhile keeps its own (F645)
    function curveOff(q) { var k = (E.curved || {})[q.id]; if (!k || k.w !== q.w) return; q.x = q.x === k.x ? k.x0 : r2(Math.max(0, q.x + (q.w - k.w0) / 2)); q.w = k.w0; }
    function growHand(list) { list.forEach(function (q) { if (q && q.f && (q.f.cols >= 2 || q.f.warp)) grow(q, true); }); }      // a box of columns or of a curve sized by hand: never so low that a word is lost
    function drawOpts() {
      if (E.mode === "slide") { var pg = pageNow(); return { px: PX, look: look(), palette: pal(), files: files(), ground: C.ink(groundNow().c, pal()) || "#FFFFFF", which: "slide", page: pg.page, pages: pg.pages, editor: true, chart: liveChart, typed: tbTyped, straight: typingThis, tile: !!E.dt && E.dt.k === "text" }; }      // `tile`: a dashboard tile's text in hand is drawn as its tile draws it (plan step OL2)
      var fu = fromFile() ? upNow() : null; return { px: PX, look: look(), palette: pal(), files: files(), ground: fu ? ((fu.data.screen || {}).ground || {}).color || "#FFFFFF" : C.ink((cv().ground || {}).c, pal()) || "#FFFFFF", words: wordsOf(E.which), which: E.which, page: 3, pages: 8, editor: true, file: E.fd ? E.fd.file : null, straight: typingThis }; }
    // words chosen while a text is typed: their run's own look, else the text's
    function wordsOn() { var T0 = E.typing; return !!T0 && T0.kind === "text" && !!T0.sel && T0.sel.b > T0.sel.a; }
    function wordsGet(q, x) {
      var T0 = E.typing, M = T0.M, i = T0.sel.a; while (i < T0.sel.b && M.s.charAt(i) === "\n") i++;
      var o = M.cp[i] || {}, rk = WK[x];
      if (x === "b") return o.b != null ? !!o.b : weight(q) >= 600;
      if (x === "fw") return o.w || (o.b != null ? (o.b ? 700 : 400) : weight(q)); if (x === "case") return o.cs ? (o.cs === "none" ? "" : o.cs) : fv(q, x) || "";
      if (x === "sup" || x === "sub") return !!o[x] || (!o.sup && !o.sub && fv(q, "va") === x);
      if (o[rk] != null) return x === "i" || x === "u" || x === "s" ? !!o[rk] : o[rk];
      return x === "i" || x === "u" || x === "s" ? !!fv(q, x) : fv(q, x);
    }
    function wordsSet(x, v, live) {
      var T0 = E.typing, q = objOf(T0.id), M = T0.M, r = T0.sel, rk = WK[x]; if (!q || !r || !rk) return;
      if (x === "c" || x === "hl") v = v ? tokOf(v) || undefined : undefined;
      else if (x === "b" || x === "i") v = v ? 1 : 0; else if (x === "u" || x === "s" || x === "sup" || x === "sub") v = v ? 1 : undefined;
      else if (x === "pt") v = Math.max(6, Math.min(C.WORD_PT, +v)); else if (x === "font") v = v ? String(v).slice(0, 60) : undefined;
      else if (x === "ls") { v = isFinite(+v) ? +v : 0; if (!v && !fv(q, x)) v = undefined; }
      else if (x === "case") v = v || (fv(q, x) ? "none" : undefined);      // as typed, where the text itself is in capitals
      // a weight is kept as bold or not, which every reader of a run knows, and one between the two beside it (`w`)
      for (var i = r.a; i < r.b; i++) { if (M.s.charAt(i) === "\n") continue; var o = Object.assign({}, M.cp[i] || {}); if (x === "b" || x === "fw") { delete o.w; o.b = x === "b" ? v : +v >= 600 ? 1 : 0; if (x === "fw" && +v !== 400 && +v !== 700) o.w = +v; } else if (v === undefined) delete o[rk]; else o[rk] = v; if (rk === "sup" && v) delete o.sub; if (rk === "sub" && v) delete o.sup; M.cp[i] = Object.keys(o).length ? o : null; }
      q.paras = unflat(M); retype(r.a, r.b, false); grow(q); wordsStep(x, live); E.changed = true; keep(); if (E.panel) E.panel.paint();
    }
    // the paragraphs a list or an indent acts on: those the words chosen touch while a text is typed, else all of them
    function paraRange(M) { var T0 = E.typing, r = T0 && T0.sel; if (!r) return [0, M.pr.length - 1]; return [(M.s.slice(0, r.a).match(/\n/g) || []).length, (M.s.slice(0, r.b).match(/\n/g) || []).length]; }
    function textModel(q) { return E.typing && E.typing.id === q.id ? E.typing.M : flat(q.paras); }
    function textPut(q, M) { if (E.typing && E.typing.id === q.id) { E.typing.M = M; q.paras = unflat(M); var r = E.typing.sel || { a: 0, b: 0 }; retype(r.a, r.b, false); E.changed = true; keep(); if (E.panel) E.panel.paint(); grow(q); wordsStep(); } else edit(function () { q.paras = unflat(M); E.changed = true; }); }
    function listGet(q) { var M = textModel(q), R = paraRange(M), rs = M.pr.slice(R[0], R[1] + 1).map(function (p) { return p.r; }); if (rs.every(function (r) { return r === "b"; })) return "b"; if (rs.every(function (r) { return r === "n"; })) return "n"; return rs.some(function (r) { return r === "b" || r === "n"; }) ? null : ""; }
    function listSet(q, v) { var M = textModel(q), R = paraRange(M); for (var i = R[0]; i <= R[1]; i++) { var p = M.pr[i]; if (!p || (p.r && "bn".indexOf(p.r) < 0)) continue; p.r = v; delete p.mk; if (!v && p.pf) { p.pf = Object.assign({}, p.pf); delete p.pf.l; delete p.pf.i; } if (v !== "b") p.lv = 0; } textPut(q, M); grow(q); }
    // a paragraph with a place of its own (step OP1) taken to another level: as another one of that level in the same text stands, else a step further
    function levelTo(M, p, lv) {
      var was = p.lv || 0; p.lv = lv; if (!p.pf || p.pf.l == null || lv === was) return;
      var as = M.pr.filter(function (x) { return x !== p && x.r === p.r && (x.lv || 0) === lv && x.pf && x.pf.l != null; })[0];
      p.pf = Object.assign({}, p.pf, as ? { l: as.pf.l, i: as.pf.i } : { l: Math.max(0, r2(p.pf.l + (lv - was) * 0.3)) }); if (as && as.mk) p.mk = as.mk;
    }
    // a bullet's level (Tab and Shift+Tab, the Indent row): the bullets touched one level in or out; with no bullet, the whole text's indent
    function level(d, q) {
      q = q || objOf((E.typing || {}).id) || one1(); if (!q || q.k !== "text") return;
      var M = textModel(q), R = paraRange(M), any = false;
      for (var i = R[0]; i <= R[1]; i++) { var p = M.pr[i]; if (p && (p.r === "b" || p.mk)) { levelTo(M, p, Math.max(0, Math.min(4, (p.lv || 0) + d))); any = true; } }
      if (any) { textPut(q, M); return; }
      var ind = Math.max(0, Math.min(4, (q.f && q.f.ind || 0) + d)); edit(function () { fput(q, "ind", ind || undefined); E.changed = true; });
    }

    // ---- pictures (step S6): a picture of one's own on any of a theme's pages, kept with the theme's files (its pictures, eight at most,
    // which every page of the theme shares: `spics`), named by its place; a file the theme holds already is named again
    function spicsOf(r) { return (Array.isArray((r || {}).spics) ? r.spics : []).slice(0, 8).map(function (x) { return x && typeof x.src === "string" ? { name: String(x.name || "Picture"), src: x.src, w: +x.w || 800, h: +x.h || 600 } : null; }); }
    function picNamed(i, q0, gw) {
      var by = ["cover", "main", "closing"].some(function (w) { var gp = (E.doc[w].ground || {}).pic; return (E.doc[w].objs || []).some(function (x) { return x !== q0 && (((x.k === "pic" || x.k === "art") && x.p === i) || (x.f && x.f.fk === "pic" && x.f.fpic && x.f.fpic.p === i)); }) || (w !== gw && !!gp && gp.p === i); });
      var pl = E.values.plan && typeof E.values.plan === "object" ? E.values.plan : {};
      return by || (Array.isArray(pl.shapes) && pl.shapes.some(function (b) { return b && b.k === "pic" && b.p === i; }));      // the slides still wear the plan's pictures until step S9
    }
    function picSlot(g, q0, gw) {                                    // gw: the page whose ground's picture this replaces
      var L = spicsOf(E.rec), at = -1, i;
      for (i = 0; i < L.length; i++) if (L[i] && L[i].src === g.src) at = i;
      if (at < 0 && q0 && q0.p >= 0 && q0.p < L.length && !picNamed(q0.p, q0, gw)) at = q0.p;
      if (at < 0) for (i = 0; i < L.length && at < 0; i++) if (!L[i] || !picNamed(i, q0, gw)) at = i;
      if (at < 0 && L.length < 8) at = L.length;
      if (at < 0) throw new Error("A theme holds up to 8 pictures: take a picture off a page first.");
      L[at] = { name: String(g.name || "Picture").replace(/[\u0000-\u001f<>]/g, " ").slice(0, 120), src: g.src, w: g.w, h: g.h };
      return { at: at, rec: Object.assign({}, E.rec, { spics: L }) };
    }
    // a picture file read by the one rule of every picture brought in (PORTAL.pictures: kept inside the slide, or with the theme) and
    // placed at its own shape: where it was dropped, else in the slide's middle, 3.2 inches wide at most and half the slide high at most
    function picFile(f, at) {
      // on a dashboard (plan step OL2): the picture is a tile of its own, holding the canvas's own picture at its own size
      if (E.dash) return P.pictures.take(f, "slide").then(function (g) {
        if (E.dt) dtEnd();
        var d = C.picTile(g);      // the one size rule of a picture on a tile (step AF-G)
        if (!dashAdd1("pic", { k: "pic", x: 0, y: 0, w: d.w, h: d.h, src: g.src, lock: 1 }, at && at.pt ? at.pt : null)) throw new Error("This dashboard cannot take it here.");
      });
      var pl0 = E.mode === "slide" ? (at ? placeAt(at) : placesOf("pic")[0]) : null;      // a layout's place for a picture still empty: the picture stands there (plan step S12c)
      if (pl0) { choose(members(pl0.id)); return picReplace(pl0, f); }
      if (E.mode === "slide") return (E.hero ? heroPicIn(f) : P.pictures.take(f, "slide")).then(function (g) {
        if (cv().objs.filter(function (x) { return !x.sp; }).length >= objMax()) throw new Error("A page holds up to 80 things.");
        var S = C.size(look()), w = Math.min(3.2, S.w * 0.35), h = w * g.h / g.w; if (h > S.h * 0.5) { h = S.h * 0.5; w = h * g.w / g.h; }
        if (E.hero) { var hz = heroPicSize(g); w = hz.w; h = hz.h; }      // on the band: three fifths of its height at most
        w = r2(w); h = r2(h); var c = at || { x: S.w / 2, y: S.h / 2 };
        addAt("pic", { x: r2(Math.max(0, Math.min(S.w - w, c.x - w / 2))), y: r2(Math.max(0, Math.min(S.h - h, c.y - h / 2))), w: w, h: h }, { src: g.src, nat: { w: g.w, h: g.h } });
        say("The picture is on the slide.");
      });
      return P.pictures.take(f, "theme").then(function (g) {
        if (cv().objs.filter(function (x) { return !x.sp; }).length >= objMax()) throw new Error("A page holds up to 80 things.");
        var slot = picSlot(g), S = C.size(look()), w = Math.min(3.2, S.w * 0.35), h = w * g.h / g.w; if (h > S.h * 0.5) { h = S.h * 0.5; w = h * g.w / g.h; }
        w = r2(w); h = r2(h); var c = at || { x: S.w / 2, y: S.h / 2 };
        addAt("pic", { x: r2(Math.max(0, Math.min(S.w - w, c.x - w / 2))), y: r2(Math.max(0, Math.min(S.h - h, c.y - h / 2))), w: w, h: h }, { p: slot.at, rec: slot.rec });
        say("The picture is on the slide.");
      });
    }
    function picReplace(q, f) {
      if (E.mode === "slide") return (E.hero ? heroPicIn(f) : P.pictures.take(f, "slide")).then(function (g) {
        var was = isPlace(q);
        edit(function () { q.src = g.src; E.nat = E.nat || {}; E.nat[q.id] = { w: g.w, h: g.h }; if (q.fit === "crop") { delete q.fit; delete q.crop; } if (q.lock) q.h = r2(q.w * g.h / g.w); inSlide(q); E.changed = true; });
        say(was ? "The picture is in its place." : "The picture is replaced.");
      });
      return P.pictures.take(f, "theme").then(function (g) {
        var slot = picSlot(g, q);
        edit(function () { E.rec = slot.rec; E.filesDirty = true; E.after.files = true; q.p = slot.at; if (q.fit === "crop") { delete q.fit; delete q.crop; } if (q.lock) q.h = r2(q.w * g.h / g.w); inSlide(q); E.changed = true; });
        say("The picture is replaced.");
      });
    }
    function picSrc(q) { return typeof q.src === "string" ? q.src : files().spics[q.p] || ""; }
    function picSize(q) {
      if (E.mode === "slide") {                                       // a slide's own picture: its size read from the picture itself, once
        var n = (E.nat = E.nat || {})[q.id]; if (n) return n;
        var im = new Image(); im.onload = function () { if (im.naturalWidth) E.nat[q.id] = { w: im.naturalWidth, h: im.naturalHeight }; }; im.src = picSrc(q);
        return im.naturalWidth ? (E.nat[q.id] = { w: im.naturalWidth, h: im.naturalHeight }) : { w: q.w, h: q.h };
      }
      var g = spicsOf(E.rec)[q.p]; return g ? { w: g.w, h: g.h } : { w: q.w, h: q.h };
    }
    // what "Fill" shows as a crop: the middle of the picture at its frame's shape
    function coverCrop(q) { var z = picSize(q), ia = z.w / z.h, ba = q.w / Math.max(0.01, q.h), c = [0, 0, 0, 0]; if (ia > ba) { var cx = (1 - ba / ia) / 2; c[0] = c[2] = r2(cx); } else if (ia < ba) { var cy = (1 - ia / ba) / 2; c[1] = c[3] = r2(cy); } return c; }
    function fitSet(q, v) {
      if (v === "crop") { if (q.fit !== "crop") { if (q.fit === "fit") { var z = picSize(q); q.h = r2(q.w * z.h / z.w); q.crop = [0, 0, 0, 0]; } else q.crop = coverCrop(q); q.fit = "crop"; } }
      else { if (v === "fit") q.fit = "fit"; else delete q.fit; delete q.crop; }
    }
    // cropping on the slide: the whole picture shows faintly round its frame; a handle crops its side, a drag inside moves the picture in
    // its frame; Enter, Escape, the button again or a press elsewhere ends it
    function cropStart(q) { if (!q || q.k !== "pic") return; if (E.typing) typeEnd(); if (q.fit !== "crop") edit(function () { fitSet(q, "crop"); E.changed = true; }); E.crop = q.id; drawOver(); if (E.panel) E.panel.paint(); say("Drag an edge to crop, or the picture to move it in its frame. Enter when done."); }
    function cropEnd() { if (!E.crop) return; E.crop = null; drawOver(); if (E.panel) E.panel.paint(); }
    function cropMove(G0, dx, dy, sn) {
      var q = objOf(E.crop), q0 = G0.q0; if (!q || !q0) return; var c = (q0.crop || [0, 0, 0, 0]).slice(), W = q0.w / (1 - c[0] - c[2]), H = q0.h / (1 - c[1] - c[3]), L = q0.x - c[0] * W, Tt = q0.y - c[1] * H, h = G0.h, M = 0.05;
      var cl = function (v, lo, hi) { return Math.max(lo, Math.min(hi, v)); };
      if (!h) { var mx = cl(-dx / W, -c[0], c[2]), my = cl(-dy / H, -c[1], c[3]); c[0] += mx; c[2] -= mx; c[1] += my; c[3] -= my; q.crop = c.map(r2); }
      else {
        if (h.indexOf("e") >= 0) c[2] = cl(c[2] - dx / W, 0, 1 - c[0] - M); if (h.indexOf("w") >= 0) c[0] = cl(c[0] + dx / W, 0, 1 - c[2] - M);
        if (h.indexOf("s") >= 0) c[3] = cl(c[3] - dy / H, 0, 1 - c[1] - M); if (h.indexOf("n") >= 0) c[1] = cl(c[1] + dy / H, 0, 1 - c[3] - M);
        q.crop = c.map(r2); q.x = r2(L + q.crop[0] * W); q.y = r2(Tt + q.crop[1] * H); q.w = r2(W * (1 - q.crop[0] - q.crop[2])); q.h = r2(H * (1 - q.crop[1] - q.crop[3]));
      }
      redrawOne([q]); cropGhost(); rulers();
    }
    function cropGhost() {
      var g0 = E.over.querySelector(".ed-cropg"); if (g0) g0.remove(); var q = E.crop && objOf(E.crop); if (!q) return;
      var src = picSrc(q); if (!src) return; var c = q.crop || [0, 0, 0, 0], W = q.w / (1 - c[0] - c[2]), H = q.h / (1 - c[1] - c[3]), z = E.ppi;
      var im = el("img", { class: "ed-cropg", src: src, alt: "", "aria-hidden": "true" }); im.style.cssText = "left:" + (q.x - c[0] * W) * z + "px;top:" + (q.y - c[1] * H) * z + "px;width:" + W * z + "px;height:" + H * z + "px";
      E.over.insertBefore(im, E.over.firstChild && E.over.firstChild.classList && E.over.firstChild.classList.contains("ed-grid") ? E.over.firstChild.nextSibling : E.over.firstChild);
    }
    // an icon chosen in place of another (the Icon panel's gallery)
    // an icon changed in the picker: its name, how it moves, its weight and its colour, one step of Undo ("As the text" gives its colour back)
    function iconSet(id, s) {
      var q = objOf(id); if (!q || !s || !s.name) return;
      edit(function () {
        q.ic = s.name; q.iw = s.weight; if (s.motion === "animated") { q.motion = "animated"; if (s.play === "hover") q.play = "hover"; else delete q.play; } else { delete q.motion; delete q.play; }
        if (s.color) fput(q, "c", tokOf(s.color)); else fput(q, "c", undefined);
        E.changed = true;
      });
    }
    // Copy the look, ONE copier for a slide and a dashboard (plan step OL2; the owner's observation 271: "I want unification"): the next
    // thing or tile pressed takes this one's look (its words' and its box's), Escape lets go of it. The look in hand is `E.brush` on
    // both; a dashboard's engine only says what its tile gives and lays a look on the tile pressed (`brushOf`, `brushGive`)
    function brushSet(b) { var was = E.brush; E.brush = b; if (E.dashN) E.dashN.classList.toggle("brush", !!b); if (E.paintB) { E.paintB.classList.toggle("on", !!b); E.paintB.classList.toggle("keep", !!(b && b.keep)); E.paintB.setAttribute("aria-pressed", String(!!b)); } if (E.over) { E.over.classList.toggle("brush", !!b); if ((was && was.k === "cell") || (b && b.k === "cell")) tbLay(); } }      // a cell's look in hand: the table's tools step aside until it is given or let go
    function lookFor(to, from) {
      return P.cards.give(from, to.k);                                // what a thing takes of a look: one rule for a slide's thing and a dashboard's tile (PORTAL.cards, plan step U3)
    }
    // what is in hand to copy from: a slide's thing chosen, or a dashboard's tile chosen -> { k, f, id, bl? }, or null
    function brushFrom() {
      var q = one1(); if (q) return LOOKK[q.k] ? Object.assign(P.cards.brush(q.k, q.f), { id: q.id }, q.k === "blk" && P.blocks ? { bl: P.blocks.look(q) } : {}) : null;
      if (!E.dash) return null; var b = null; try { b = O_DASH.api.brushOf(); } catch (e) {} return b ? Object.assign(b, { tile: 1 }) : null;
    }
    function brushSaid(b, keep) { return b && b.tile ? (keep ? "The look stays in hand: press tiles to give it (Escape lets go)." : "Copied the look: press a tile to give it this look (Escape lets go).") : keep ? "The look stays in hand: press things to give it (Escape lets go)." : "Copied the look: press a thing to give it this look (Escape lets go)."; }
    function brush(keep) { var b = brushFrom(); if (!b) return; b.keep = !!keep; brushSet(b); say(brushSaid(b, keep)); }
    // a tile pressed on a dashboard while a look is in hand takes it (the engine asks, `asks().take`): one step of the dashboard's Undo
    function brushTile(id) {
      var b = E.brush; if (!b || b.k === "cell" || b.id === id) return false; if (!b.keep) brushSet(null);
      var ok = false; try { ok = O_DASH.api.brushGive(id, b); } catch (e) {} dFresh(); return ok;
    }
    // the top line's brush: one click takes the look of the thing chosen (or of the cell in use of a table) for the next thing pressed; the
    // second press of a double click keeps it on, given to every thing pressed until Escape or the brush pressed again; pressed while on, it lets go
    function brushTop(dbl) {
      if (E.brush && !dbl) { brushSet(null); say("Let go of the look."); return; }
      if (E.brush && dbl) { E.brush.keep = true; brushSet(E.brush); say(brushSaid(E.brush, true)); return; }
      var q = one1();
      if (q && q.k === "table") { tbBrush(); if (E.brush && dbl) { E.brush.keep = true; brushSet(E.brush); } return; }
      if (!brushFrom()) { say(E.dash ? "Choose a tile first: its look is what is copied." : "Choose a shape, a text, a picture or a cell first: its look is what is copied."); return; }
      brush(dbl);
    }
    // ---- arranging: things in one group move as one; one thing (or one group) aligns to the slide, several to one another; three or more
    // are spread with even gaps
    function units(list) { var by = {}, out = []; list.forEach(function (q) { var k = q.g ? "g" + q.g : q.id; if (!by[k]) { by[k] = []; out.push(by[k]); } by[k].push(q); }); return out.map(function (m) { return { m: m, b: bbox(m) }; }); }
    function alignTo(n) {
      var U = units(chosen()), S = C.size(look()), by = C.lineUp(n, U.map(function (u) { return u.b; }), { x: 0, y: 0, w: S.w, h: S.h }); if (!U.length) return;      // the canvas's one rule, a dashboard's tiles' too (step PC1b)
      edit(function () { U.forEach(function (u, i) { u.m.forEach(function (q) { q.x = r2(q.x + by[i].dx); q.y = r2(q.y + by[i].dy); }); }); E.changed = true; }); focusSel();
    }
    function spread(n) { if (units(chosen()).length >= 3) alignTo(n); }

