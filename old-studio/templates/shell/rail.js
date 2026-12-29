  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: railPaint
  uses head.js: current, el, icon, ROUTES
  uses bar.js: barKind, CAN, editors, filtBtn, NARROW, pencil, say
  */
  // ---- the rail one click from reading (plan step RL1; the owner's observation 281: "In the center of the screen at the bottom, give an
  // icon. Click on that, and the rail smoothly fades in, so the user doesn't have to go and click on Change to add an object"; the closed
  // control chosen in observation 282: the labelled pill "Add"; the answers of observation 287). On a dashboard read and on a slide of
  // one's own read, for an editor (the pencil's own pages), a small tinted-glass pill stands at the bottom centre (on a phone at the top,
  // where the phone's rail stands). A click fades the rail in, drawn by the editing screen's own rule (`PORTAL.editor.rail`: the same
  // chips of the core engine's table, Ask Madav and a ×); a tool picked opens the editing screen exactly as the pencil does and the tool
  // acts there at once (`api.tool`); Escape, the × or a click away fades it out, and nothing was changed or kept. Never for a viewer, in a
  // downloaded file, while presenting or while the editing screen stands open; switched by its own row of the core table, "readadd"
  var RR = { box: null, pill: null, bar: null, open: false, kind: "" };
  function railWhere() {
    var e = editors[current]; if (!e || !PORTAL.editor || !PORTAL.editor.rail || document.documentElement.hasAttribute("data-file")) return "";
    if ((PORTAL.shell.viewer && PORTAL.shell.viewer()) || !CAN.edit || CAN.editing) return "";
    if (PORTAL.editor.current && PORTAL.editor.current()) return "";
    // where the pill stands is what the page is, by its address and view (step RL1b, the owner's observation 295: "Why is this appearing
    // on the homepage?"), never whether its editor edits like a dashboard: the bar's own
    // reading of the address (`barKind`) says "slide" for one's own slide and "dashboard" for a page of figures, and of those only a page
    // with a view of its own is a dashboard (one from a file or made by hand); a page the front page's view draws (the
    // home, a section, a presentation's page of slides, its cover or closing) never shows the pill
    var h = (location.hash || "#home").slice(1) || "home", r = ROUTES[h], bk = barKind(), k = "";
    try { k = !r ? "" : bk === "slide" && r.own && /^slide-[a-z0-9]+$/.test(h) && e.slide ? "slide" : bk === "dashboard" && r.view !== "home" && e.dash ? "dash" : ""; } catch (x) { k = ""; }
    if (!k || (PORTAL.core && !PORTAL.core.allowed("readadd", k))) return "";
    return k;
  }
  function railShut(now) {
    if (!RR.box || !RR.open) return;
    RR.open = false; RR.box.classList.remove("open"); if (now) RR.box.classList.add("now"); if (RR.bar) PORTAL.away.done(RR.bar);
    if (RR.bar) RR.bar.inert = true;
    if (now) setTimeout(function () { if (RR.box) RR.box.classList.remove("now"); }, 0);
  }
  function railGo(k) {
    railShut(true);
    if (k === "ask") { say("Ask Madav: soon"); return; }
    pencil.click();                                                   // the editing screen opens exactly as Change opens it
    var t0 = Date.now();
    (function wait() {
      var ed = PORTAL.editor.current && PORTAL.editor.current();
      if (ed && ed.tool) { (ed.ready && ed.ready.then ? ed.ready : Promise.resolve()).then(function () { setTimeout(function () { if (PORTAL.editor.current() === ed) ed.tool(k); }, 60); }); return; }
      if (Date.now() - t0 < 4000) setTimeout(wait, 50);
    })();
  }
  function railOpen() {
    var k = railWhere(); if (!k) return;
    var bar = PORTAL.editor.rail(k);
    if (RR.bar) RR.bar.remove(); RR.bar = bar; RR.kind = k; RR.box.appendChild(bar);
    Array.prototype.forEach.call(bar.querySelectorAll(".ed-tool[data-tool]"), function (b) { b.addEventListener("click", function (ev) { ev.stopPropagation(); railGo(b.getAttribute("data-tool")); }); });
    var ask = bar.querySelector(".ed-ask"); if (ask) ask.addEventListener("click", function (ev) { ev.stopPropagation(); say("Ask Madav: soon"); });
    var x = bar.querySelector(".rr-x"); if (x) x.addEventListener("click", function (ev) { ev.stopPropagation(); railShut(); (RR.key && !RR.key.hidden ? RR.key : RR.pill).focus(); });
    void bar.offsetWidth;                                             // drawn shut first, so that it fades in
    RR.open = true; RR.box.classList.add("open"); bar.inert = false;
    PORTAL.away.open(bar, { by: [RR.pill, RR.key], shut: function () { railShut(); } });      // a press elsewhere or on another key shuts it (observation 451)
    var first = bar.querySelector(".ed-tool[data-tool]"); if (first) first.focus({ preventScroll: true });
  }
  if (PORTAL.late.due("shell-editor")) PORTAL.late.of("shell-editor").then(function () { railPaint(); });      // a page that stood before the editing screen's script had come: the pill then (step SZ1)
  function railPaint() {
    var k = railWhere();
    if (!RR.box && k) {
      RR.pill = el("button", { type: "button", class: "tb rr-pill", id: "portal-railadd", "aria-label": "Add to this page", title: "Add to this page" }, [el("span", { class: "rr-k" }, [icon(["M12 5v14", "M5 12h14"])]), el("span", { text: "Add" })]);
      RR.pill.addEventListener("click", function (ev) { ev.stopPropagation(); railOpen(); });
      RR.box = el("div", { class: "rr", id: "portal-rail" }, [RR.pill]);
      document.body.appendChild(RR.box);
      document.addEventListener("keydown", function (ev) { if (ev.key === "Escape" && RR.open) { ev.preventDefault(); ev.stopPropagation(); railShut(); RR.pill.focus(); } }, true);
      // on a phone and a tablet the pill stands on the top bar as a key beside Filters and the three lines (observation 369: "move that add
      // option to the top row ... Remove that space and move the title above"): the rail it opens stands under the bar as before, and the
      // page's room starts right under the bar (styles: shell.css "Add on a phone's top bar")
      RR.key = el("button", { type: "button", class: "ib bar-new", id: "portal-railkey", "aria-label": "Add to this page", title: "Add to this page", "aria-haspopup": "true" }, [icon(["M12 5v14", "M5 12h14"])]);
      RR.key.addEventListener("click", function (ev) { ev.stopPropagation(); if (RR.open) railShut(); else railOpen(); });
      if (filtBtn.parentNode) filtBtn.parentNode.insertBefore(RR.key, filtBtn);
      if (NARROW && NARROW.addEventListener) NARROW.addEventListener("change", function () { railPaint(); });
      document.addEventListener("portal:core", function () { railPaint(); });
    }
    if (!RR.box) return;
    if (!k || k !== RR.kind) railShut(true);
    RR.box.hidden = !k;
    if (RR.key) RR.key.hidden = !(k && NARROW && NARROW.matches);
    document.documentElement.classList.toggle("rr-onbar", !!(k && NARROW && NARROW.matches));
  }
