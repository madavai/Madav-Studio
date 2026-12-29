    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: leadable, leadHtml, leadIn, leadOnWords, leadsSec, slideKey
    uses head.js: C, chosen, colon, E, edit, el, IC, icon, keep, objOf, ON_KS, P, preview, T
    uses screen.js: say, slideNew
    uses insert.js: isLine
    uses drawing.js: isPlace
    uses gestures.js: focusSel
    uses typing.js: grow, pointAt, retype, selRead, selSet, typeEnd, unflat, wordAt, wordsStep
    uses tables.js: tbNow, tbSel
    uses tabletools.js: tbGet, tbSet
    uses steps.js: goList, MENU, menuOpen, menuShut, onNow, trigEnd
    uses motion.js: moFor
    uses panel.js: fput, fv, isHead, one1
    uses files.js: objCtx, pagesList
    */
    // ---- WHERE A THING OR ITS WORDS LEAD (step PC1, point P39; decisions 5918, 5919): a web address, a mail address, a page or another slide. One small card for all of
    // it, "Leads to": from its row in the panel and by Ctrl+K. Its first line is the address. What is kept is one value: `web` (`PORTAL.canvas.web`, the one
    // rule of an address) on the words chosen or on the thing; a page or a slide is a text's `to` and any other thing's click (`on`, step S14c). A thing leads to one place
    // (a dashboard's tile keeps what a click does on the tile itself, its card When … then; its text alone leads somewhere of its own)
    function leadable(q) { return !!q && E.mode === "slide" && !E.dk && !E.hero && (q.k === "text" || !(moFor(q) || {}).tile) && q.of !== "theme" && !!ON_KS[q.k] && !isPlace(q) && !q.sp; }
    function leadWords() { var T0 = E.typing; return !!T0 && T0.kind === "text"; }      // words typed or chosen in a text: the link is theirs
    // the letters a link is put on: those chosen; with the caret alone, the link it stands in, else the word; null where there is none
    function leadRange() {
      var T0 = E.typing, M = T0.M, r = selRead() || T0.sel || { a: 0, b: 0 }, a = r.a, b = r.b; if (b > a) return /\S/.test(M.s.slice(a, b)) ? { a: a, b: b } : null;
      var w = function (i) { return ((M.cp[i] || {}).web) || ""; }, u = w(a) || w(a - 1); if (!u) { var wd = wordAt(M.s, a); return wd[1] > wd[0] ? { a: wd[0], b: wd[1] } : null; }
      while (a > 0 && w(a - 1) === u) a--; while (b < M.s.length && w(b) === u) b++; return { a: a, b: b };
    }
    function leadNow() {                                               // { web } or { to, go }: where what is in hand leads now
      if (leadWords()) { var r = leadRange(), M = E.typing.M, i; if (r) for (i = r.a; i < r.b; i++) if ((M.cp[i] || {}).web) return { web: M.cp[i].web }; return {}; }
      var q = chosen()[0], v = q && onNow(q); if (!q) return {}; return q.web ? { web: q.web } : q.to ? { to: q.to } : v && (v.go === "slide" || v.go === "page") ? { to: v.to, go: v.go } : {};
    }
    function leadSaid(n) {
      if (n.web) return n.web.replace(/^(https?:\/\/|mailto:|tel:)/i, "").replace(/\/$/, ""); if (!n.to) return "";
      var hit = goList("slide").concat(pagesList()).filter(function (x) { return x[0] === n.to; })[0]; return hit ? hit[1] : T("A page that is not here");
    }
    // an address as a person writes it: http, https and mail alone; a telephone number a file brought stays, none is typed here
    function leadRead(v) { var u = C.web(String(v || "")); return /^tel:/i.test(u) ? "" : u; }
    // what was pasted is an address and nothing else ("https://…", "www.…", a mail address)
    function leadIn(t) { t = String(t || "").trim(); return /^(https?:\/\/|www\.|mailto:)\S+$/i.test(t) || /^[^\s@:\/]+@[^\s@\/]+\.[a-z]{2,}$/i.test(t) ? leadRead(t) : ""; }
    function leadHtml(t) { var u = leadIn(t), esc = function (x) { return x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }; return u ? '<a href="' + esc(u) + '">' + esc(t.trim()) + "</a>" : ""; }
    // the words lead there ("": nowhere): one step of the words' line
    function leadOnWords(u, r) {
      var T0 = E.typing, q = T0 && objOf(T0.id); if (!q || !r) return false; var M = T0.M, i, o;
      for (i = r.a; i < r.b; i++) { if (M.s.charAt(i) === "\n") continue; o = Object.assign({}, M.cp[i]); if (o.web || u) delete o.u; delete o.web; if (u) { o.web = u; o.u = 1; } M.cp[i] = Object.keys(o).length ? o : null; }
      T0.sel = r; q.paras = unflat(M); retype(r.a, r.b, true); grow(q, true); wordsStep("web"); E.changed = true; keep(); if (E.panel) E.panel.paint(); return true;
    }
    // the things chosen lead there: { web }, { to, go } or {}; what a click on them did, and where they led before, goes with it (one place each)
    function leadOnThings(n) {
      var list = chosen().filter(leadable), had = list.some(function (q) { var v = onNow(q); return v && v["do"]; }); if (!list.length) return false; trigEnd();
      edit(function () { list.forEach(function (q) {
        delete q.web; delete q.to; if (n.web || n.to || (onNow(q) || {}).go) delete q.on;
        if (n.web) q.web = n.web; else if (n.to) { if (q.k === "text") q.to = n.to; else q.on = { go: n.go || (/^slide-/.test(n.to) ? "slide" : "page"), to: n.to }; }
        if (!n.web && !n.to) (q.paras || []).forEach(function (p) { if (p.r === "go") delete p.r; });      // a pill needs somewhere to lead
      }); E.changed = true; });
      if (E.panel) E.panel.paint(); if (had && (n.web || n.to)) say("It leads there now: what a click on it did is off."); return true;
    }
    function leadPut(n, r) {
      var ok = r ? leadOnWords(n.web || "", r) : leadOnThings(n); menuShut(); if (r) { var T0 = E.typing; if (T0 && T0.ed) { T0.ed.focus({ preventScroll: true }); selSet(r.a, r.b); } } else focusSel();
      if (ok && n.web) say("In the show and in the files a press opens it in a new tab.", { undo: r ? false : null }); return ok;
    }
    // Ctrl+K -> is there anything here that can lead somewhere (said where there is not)
    function leadKey() {
      var T0 = E.typing; if (T0 && T0.kind === "text") { var r = leadRange(); if (!r) { say("Choose the words that lead there first."); return true; } leadCard(null); return true; }
      if (T0) { if (T0.kind === "cell" || T0.kind === "line") { say("These words hold no link: links stand on the words of a text, and on a whole thing."); return true; } typeEnd(); }
      var list = chosen(); if (!list.length) return false;
      if (!list.some(leadable)) { say("This leads nowhere: links stand on a text, a shape, a picture, an icon, a table, a chart or a block."); return true; }
      leadCard(null); return true;
    }
    // the card: the address, a line for what is wrong with it, "Nowhere", then (for a thing) the slides and the pages
    function leadCard(from) {
      var words = leadWords(), r = words ? leadRange() : null, n = leadNow(); if (words && !r) { say("Choose the words that lead there first."); return; }
      var field = el("input", { type: "text", inputmode: "url", class: "pn-in ed-fig-q", id: "ed-lk-web", placeholder: "example.com", "aria-label": T("A web address or a mail address"), autocomplete: "off", autocapitalize: "off", spellcheck: "false", translate: "no" });
      field.value = n.web || "";
      var bad = el("p", { class: "ed-fig-none ed-lk-bad", id: "ed-lk-bad", role: "alert" }), go = el("button", { type: "button", class: "tb pz-go", id: "ed-lk-go", text: T("Put it") }), box = el("div", { class: "ed-fig-list", role: "group" }); bad.hidden = true;
      function put() {
        var v = field.value.trim(), u = leadRead(v); if (!v) { if (n.web) leadPut({}, r); else menuShut(); return; }
        if (!u) { field.classList.add("bad"); field.setAttribute("aria-invalid", "true"); bad.textContent = T("This is no address. Write one such as example.com or ann@example.com."); bad.hidden = false; field.focus(); return; }
        leadPut({ web: u }, r);
      }
      field.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); put(); } });
      field.addEventListener("input", function () { field.classList.remove("bad"); field.removeAttribute("aria-invalid"); bad.hidden = true; }); go.addEventListener("click", put);
      function line(o) { box.appendChild(PORTAL.menu.row(o)); }
      line({ id: "ed-lk-none", at: { "data-to": "" }, t: "Nowhere", on: !n.web && !n.to, fn: function () { if (n.web || n.to) leadPut({}, r); else menuShut(); } });
      if (!words) [["slide", "Slides", goList("slide")], ["page", "Pages", pagesList().filter(function (x) { return !goList("slide").some(function (y) { return y[0] === x[0]; }); })]].forEach(function (g) {
        if (!g[2].length) return; line({ head: g[1] }); g[2].forEach(function (x) { line({ at: { "data-to": x[0] }, t: x[1], own: true, on: n.to === x[0], fn: function () { leadPut({ to: x[0], go: g[0] }, null); } }); });
      });
      var M = PORTAL.menu.box({ cls: "pl-menu ed-menu ed-figmenu ed-lkmenu", id: "ed-menu", label: "Leads to" }, [el("div", { class: "ed-fig-top" }, [el("b", { class: "ed-lk-t", text: T("A web address or a mail address") }), el("div", { class: "ed-lk-row" }, [field, go]), bad])].concat(box.childNodes.length ? [box] : []));
      menuOpen(from || leadSpot(r), { kind: "to" }, { box: M, gap: 8, focus: "field", back: function () { if (r) { var T0 = E.typing; if (T0 && T0.ed) { T0.ed.focus({ preventScroll: true }); selSet(r.a, r.b); } } else if (from) from.focus(); else focusSel(); return null; } });
    }
    function leadSpot(r) {                                             // under the words, else under the thing
      var f = E.over.querySelector(".ed-o.on"), b = f && f.getBoundingClientRect(); if (r) { try { var A = pointAt(E.typing.ed, r.a), B = pointAt(E.typing.ed, r.b), g = document.createRange(); g.setStart(A.node, A.off); g.setEnd(B.node, B.off); var w = g.getBoundingClientRect(); if (w.width) b = w; } catch (x) {} }
      return b ? { x: b.left, y: Math.min(b.bottom + 8, window.innerHeight - 120) } : { x: 80, y: 120 };
    }
    function leadsSec() {
      return { id: "leads", title: "Leads to", fold: !leadNow().web && !leadNow().to && !(one1() || {}).memo && (one1() || {}).k !== "text", summary: function () { return leadSaid(leadNow()) || T("Nowhere"); }, rows: [
        { ctl: "custom", key: "to", label: "Page", make: function (ctx, paint) {
          var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-o-to", "aria-haspopup": "dialog" }), nm = el("span", { class: "pn-cv ed-trn" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
          b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; } leadCard(b); });
          paint(function () { var t = leadSaid(leadNow()); nm.textContent = t || T("Nowhere"); if (t) nm.setAttribute("translate", "no"); else nm.removeAttribute("translate"); b.setAttribute("aria-label", colon(T("Leads to"), nm.textContent)); });
          return b;
        } },
        { ctl: "text", key: "memo", label: "Note", id: "ed-o-memo", max: 400, place: function () { return T("A line under it"); } }] };
    }
    // ---- THE COMMON KEYS (point P44; the table is PORTAL.slideKeys): what the screen does for the ones it did not know. -> was the key taken: one with nothing to act on
    // here is left to the browser (Ctrl+L its address bar, F5 its reload), and none acts while a window or a menu is open
    function slideKey(e) {
      if (E.dt || !(E.mode === "slide" || E.dk) || E.hero || MENU || document.querySelector("dialog[open]")) return false;
      var id = P.slideKeys.of(e, /Mac|iP(hone|ad|od)/.test(navigator.platform || "")), al = { left: 1, center: 1, right: 1 }[id];
      if (id === "show" || id === "showhere") { if (E.mode !== "slide" && !E.dk) return false; e.preventDefault(); preview(id === "show"); return true; }
      if (id === "slide" && !e.metaKey) { if (e.repeat || !slideNew(true)) return e.repeat ? (e.preventDefault(), true) : false; e.preventDefault(); return true; }
      if (id === "link") { if (E.dk || !leadKey()) return false; e.preventDefault(); return true; }
      if ((al || id === "larger" || id === "smaller") && wordsLook(id, al)) { e.preventDefault(); return true; }
      return false;
    }
    function ptNext(v, up) { var L = [6, 8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 36, 40, 44, 48, 54, 60, 72, 80, 96, 115, 138, 166, 199, 239, 287, 344, 400].filter(function (x) { return up ? x > v + 0.01 : x < v - 0.01; }); return L.length ? up ? L[0] : L[L.length - 1] : v; }
    // the side of a text's words, or their size a step larger or smaller: the words chosen, the text typed, each text and shape chosen, a table's cells
    function wordsLook(id, al) {
      var T0 = E.typing, up = id === "larger", tq = tbNow(), s = tq && tbSel(); if (T0 && T0.kind !== "cell") { var ctx = objCtx(), rs = selRead(); if (rs) T0.sel = rs; if (al) ctx.set("f.al", id); else ctx.set("f.pt", ptNext(+ctx.get("f.pt") || 12, up)); return true; }
      if (s) { if (al) tbSet(tq, "w.f.al", id); else tbSet(tq, "w.f.pt", Math.min(96, ptNext(+tbGet(tq, "w.f.pt") || 11, up))); if (!T0) focusSel(); return true; }
      var list = chosen().filter(function (q) { return q.k === "text" || isHead(q) || (q.k === "shape" && !isLine(q) && (q.paras || []).length); }); if (!list.length) return false;
      edit(function () { list.forEach(function (q) { if (al) fput(q, "al", id); else fput(q, "pt", Math.min(q.k === "text" || q.k === "shape" ? C.WORD_PT : 96, ptNext(+fv(q, "pt") || 12, up))); }); E.changed = true; }, { burst: !al });
      list.forEach(function (q) { grow(q); }); focusSel(); return true;
    }
