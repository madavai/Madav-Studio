    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: themeView
    uses head.js: C, colon, docName, E, el, IC, icon, look, P, T, TH, titleOf, valuesOut
    uses typing.js: cropEnd, typeEnd
    uses steps.js: menuShut
    uses ends.js: endIsOff, playEnd
    uses sections.js: isTheme, ovDash, ovData, ovHero, pageIn, pageName, sectName, sectOf, themeOrder
    */
    // ---- A design theme's Preview (observation 474; the owner: "The preview in themes should show a theme preview only", then "The whole
    // theme"; step TH-G): one view over the whole window with what the theme designs, in the one order of `themeOrder` (Hero, Dashboards,
    // Slides, Data), with sample content alone: never a slide, a dashboard or a figure of the person's own. It is read, not edited:
    // scrolled, or stepped with its four keys and the arrows; Escape or its cross shuts it. The screen under it is not touched and no
    // address changes, so it is there again as it stood. NOTHING IS DRAWN HERE: the band, the dashboard's tiles and the table are the
    // overview's and the sections' own samples (`ovHero`, `ovDash`, `ovData`), the main page the overview's (`pageIn`), the cover and the
    // closing the show's own drawing (PORTAL.shell.present.sheet), which plays the transition and the animations the theme gives them:
    // once as the page comes into view, and again with its key Play. (Functions alone: a part's own `var` is not set yet when another runs.)
    function themeView() {
      if (E.tv || !isTheme() || E.shut) return;
      if (E.typing) typeEnd(); if (E.crop) cropEnd(); playEnd(); menuShut();
      var from = document.activeElement, order = themeOrder(), V = E.tv = { w: 0, seen: {}, pages: [] };
      var x = el("button", { type: "button", class: "ib", id: "ed-tv-x", title: T("Close the preview (Escape)"), "aria-label": T("Close the preview (Escape)") }, [icon(IC.x)]);
      V.tabs = el("nav", { class: "seg ed-tvn", "aria-label": T("Parts of the preview") }, order.map(function (k) {
        var b = el("button", { type: "button", class: "seg-b", "data-to": k }, [el("span", { text: sectName(sectOf(k)) })]);
        b.addEventListener("click", function () { tvGo(V.body.querySelector('[data-part="' + k + '"]')); }); return b; }));
      V.body = el("div", { class: "ed-tvb", id: "ed-tv-body", tabindex: "0", role: "region", "aria-label": T("What this theme designs") });
      V.el = el("dialog", { class: "ed-tv", id: "ed-tv", "aria-label": colon(T("Preview"), docName()) }, [
        el("header", { class: "ed-tvt" }, [el("b", { text: "Preview" }), el("span", { class: "ed-tvd", translate: "no", text: docName() }), V.tabs, x]), V.body]);
      V.shut = function () {
        if (E.tv !== V) return; E.tv = null; if (V.ro) V.ro.disconnect(); if (V.io) V.io.disconnect(); V.pages.forEach(function (f) { f.rest(); });
        try { V.el.close(); } catch (e) {} V.el.remove(); if (E.shut) return;
        // the focus back where it was; a key of the phone's sheet is gone by now, so the button that opened the sheet has it
        var to = [from, E.top.querySelector("#ed-preview"), E.phmB, E.over].filter(function (n) { return n && n !== document.body && n.isConnected && n.offsetWidth; })[0]; if (to) to.focus({ preventScroll: true });
      };
      x.addEventListener("click", V.shut);
      V.el.addEventListener("cancel", function (e) { e.preventDefault(); V.shut(); });
      V.el.addEventListener("keydown", function (e) {
        e.stopPropagation();                                          // the app's own keys and the screen's wait
        if (e.key === "Escape") { e.preventDefault(); V.shut(); return; }
        var by = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (by && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); tvStep(by); }
      });
      V.body.addEventListener("scroll", tvLit, { passive: true });
      ["wheel", "touchmove", "pointerdown"].forEach(function (n) { V.body.addEventListener(n, function () { V.go = false; }, { passive: true }); });      // the hand takes the scroll over
      document.body.appendChild(V.el); try { V.el.showModal(); } catch (e) { V.el.setAttribute("open", ""); }
      if (window.IntersectionObserver) V.io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { V.io.unobserve(e.target); tvPlay(e.target._sheet); } }); }, { root: V.body, threshold: 0.35 });
      tvDraw(); V.body.focus({ preventScroll: true });
      if (window.ResizeObserver) { V.ro = new ResizeObserver(tvDraw); V.ro.observe(V.body); }
    }
    // drawn at the window's size, and again when it changes: the samples as wide as the room up to 1200 pixels, a slide page whole in it
    function tvDraw() {
      var V = E.tv; if (!V) return; var B = V.body, st = getComputedStyle(B), px = parseFloat(st.paddingLeft), w = Math.min(1200, Math.floor(B.clientWidth - 2 * px)), h = B.clientHeight;
      if (w < 80 || (V.w === w && V.h === h)) return;
      V.w = w; V.cw = B.clientWidth; V.top = px; V.h = h; V.pages.forEach(function (f) { f.rest(); }); V.pages = []; if (V.io) V.io.disconnect();
      var fill = { hero: ovHero, dash: ovDash, slides: tvSlides, data: function (box, n) { ovData(box, n, true); } };
      B.textContent = "";
      B.appendChild(el("div", { class: "ed-ovi", style: "width:" + w + "px" }, themeOrder().map(function (k) {
        var box = el("div", { class: "ed-ovb" }), part = el("section", { "data-part": k, "data-stop": "" }, [el("div", { class: "ed-ovh" }, [el("h3", { class: "sc-t", text: sectName(sectOf(k)) })]), box]);
        fill[k](box, w); return part; })));
      V.ask = null; V.go = false;
      if (V.k != null) { var n = tvStops()[V.k]; B.scrollTop = tvTop(n) + V.by; if (Math.abs(V.by) < 2) { V.ask = n; V.at = tvTop(n); } }      // the stop in hand stays where it stood (`k`, `by`: tvLit)
      tvLit();
    }
    // the slide pages the theme has, in a presentation's order, each at the size a window shows it whole
    function tvSlides(box, w) {
      var V = E.tv, S = C.size(look()), px = Math.floor(Math.min(w, Math.max(240, V.h - 112) * S.w / S.h)), PS = P.shell && P.shell.present;
      var pv = Object.assign(TH.worn(valuesOut(), E.rec), { cover: { title: titleOf(), by: T("Your name"), date: P.shell.lang.day() } });
      ["cover", "main", "closing"].forEach(function (k) {
        if (k !== "main" && endIsOff(k)) return;
        var hold = el("span", { class: "ed-ovv", role: "img", "aria-label": T(pageName(k)) }), cap = el("figcaption", {}, [el("span", { text: pageName(k) })]), f = k !== "main" && PS && PS.sheet ? PS.sheet(pv, k, px) : null;
        if (f) hold.appendChild(f); else pageIn(hold, k, px, false);
        if (f && f.play) {
          var b = el("button", { type: "button", class: "tb", "data-play": k, title: T("Play this page as it is presented") }, [icon(IC.play), el("span", { text: "Play" })]);
          b.addEventListener("click", function () { f.play(); }); cap.appendChild(b); V.pages.push(f); hold._sheet = f; f._k = k;
          if (V.io && !V.seen[k]) { f.wait(); V.io.observe(hold); }
        }
        box.appendChild(el("figure", { class: "ed-ovf", "data-page": k, "data-stop": box.firstChild ? "" : null, style: "width:" + px + "px" }, [hold, cap]));      // the first is reached with its part
      });
    }
    function tvPlay(f) { if (!E.tv || !f || E.tv.seen[f._k]) return; E.tv.seen[f._k] = 1; f.play(); }
    // the stops (a part, a slide page), where one stands in the scroll, and the one in hand: the one asked for while the scroll stands
    // on it or is on its way (near the end several stand at one place), else the last whose top has come up to the window's
    function tvStops() { return Array.prototype.slice.call(E.tv.body.querySelectorAll("[data-stop]")); }
    function tvTop(n) { var B = E.tv.body; return Math.min(B.scrollHeight - B.clientHeight, Math.max(0, Math.round(n.getBoundingClientRect().top - B.getBoundingClientRect().top + B.scrollTop - E.tv.top))); }
    function tvNow() {
      var V = E.tv, B = V.body, y = B.scrollTop, L = tvStops();
      if (V.ask && (V.go || Math.abs(V.at - y) < 2)) return V.ask;
      if (y > 2 && y >= B.scrollHeight - B.clientHeight - 2) return L[L.length - 1];
      return L.filter(function (q, i) { return !i || tvTop(q) <= y + 48; }).pop();
    }
    function tvGo(n) {
      if (!n) return; var V = E.tv, calm = false; try { calm = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
      V.ask = n; V.at = tvTop(n); V.go = Math.abs(V.at - V.body.scrollTop) > 1; V.body.scrollTo({ top: V.at, behavior: calm ? "auto" : "smooth" }); tvLit();
    }
    function tvStep(by) { var L = tvStops(), n = L[L.indexOf(tvNow()) + by]; if (n) tvGo(n); }
    function tvLit() {
      var V = E.tv; if (!V || !V.w || V.h !== V.body.clientHeight || V.cw !== V.body.clientWidth) return; if (V.go && Math.abs(V.at - V.body.scrollTop) < 2) V.go = false;      // the scroll has arrived
      var now = tvNow(), part = now.closest("[data-part]").getAttribute("data-part"); V.k = tvStops().indexOf(now); V.by = V.body.scrollTop - tvTop(now);
      V.tabs.querySelectorAll("[data-to]").forEach(function (b) { var o = b.getAttribute("data-to") === part; b.classList.toggle("on", o); if (o) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    }
