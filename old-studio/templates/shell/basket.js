  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: bkPaint
  uses head.js: current, el, icon, ROUTES
  uses bar.js: barKind, CAN, editors, say
  uses documents.js: pgBlank, pgEdit
  uses slides.js: SL_MAX, slAsk, slideList, slMake, slOn, slPut
  uses decks.js: decks, DK_MAX, dkOf
  uses shared.js: wrote
  */
  // ---- the basket (step OL-SD; the owner's observation 286, chosen idea 2, "Collect while reading": "a floating basket that follows the
  // reader, New dashboard or New slide from it, or add to an existing one"). What it holds and where it is kept is PORTAL.collect
  // (templates/collect.js): this part only draws it. A small pill at the bottom right of every page while the basket holds something:
  // how many pieces from how many dashboards; a click opens its menu (the house's one menu): a new dashboard or a new presentation of
  // the pieces, in the order collected; on a dashboard or a slide of one's own, add them to it; whether it is emptied once used; Empty.
  // Never for a viewer, in a downloaded file, while presenting or while the editing screen stands open; its row of the core table is
  // "collect" (off on both surfaces: no basket).
  var BK = { box: null, pill: null, menu: null };
  function bkCan() {
    var CL = PORTAL.collect, de = document.documentElement; if (!CL || de.hasAttribute("data-file")) return false;
    if ((PORTAL.shell.viewer && PORTAL.shell.viewer()) || (PORTAL.editor && PORTAL.editor.current && PORTAL.editor.current())) return false;
    var C0 = PORTAL.core; return !C0 || !C0.tab || !C0.row("collect") || C0.allowed("collect", "dashboards") || C0.allowed("collect", "slides");
  }
  function bkOn(where) { var C0 = PORTAL.core; return !C0 || !C0.tab || !C0.row("collect") || C0.allowed("collect", where); }
  function bkShut() { if (BK.menu) BK.menu.shut(); }
  function bkId() { return "k" + Date.now().toString(36) + "b" + Math.random().toString(36).slice(2, 7); }
  function bkTiles() { var CL = PORTAL.collect; return CL.read().list.map(function (p) { return CL.tile(p, bkId()); }).filter(Boolean); }
  function bkUsed(said) { var CL = PORTAL.collect, b = CL.read(); if (!b.keep) CL.keep(CL.empty(b)); else bkPaint(); if (said) say(said + (b.keep ? "" : " The basket is empty again.")); }
  // the page that shows, as a place the pieces can be added to: a dashboard of one's own or of the build ("dash"), a slide of one's own
  function bkHere() {
    var h = (location.hash || "#home").slice(1) || "home", r = ROUTES[h], e = editors[current], k = "";
    try { k = !r || !e || !CAN.edit ? "" : barKind() === "slide" && r.own && /^slide-[a-z0-9]+$/.test(h) && e.slide ? "slide" : barKind() === "dashboard" && r.view !== "home" && e.dash ? "dash" : ""; } catch (x) { k = ""; }
    return k ? { kind: k, key: h } : null;
  }
  function bkNewDash() {
    var tiles = bkTiles(); if (!tiles.length) return;
    pgBlank(null).then(function (id) {
      try { var w = JSON.parse(localStorage.getItem("portal.widgets") || "{}") || {}; w["page-" + id] = { inbox: tiles }; localStorage.setItem("portal.widgets", JSON.stringify(w)); if (PORTAL.kpiLive) PORTAL.kpiLive.inbox["page-" + id] = tiles.slice(); } catch (e) {}
      wrote("Dashboard made from the basket: " + tiles.length + (tiles.length === 1 ? " piece" : " pieces"), "page-" + id); bkUsed(""); pgEdit(id);
    }, function () {});
  }
  function bkNewDeck() {
    var tiles = bkTiles(); if (!tiles.length || !slAsk()) return;
    if (slideList.length + tiles.length > SL_MAX) { say("This browser keeps up to " + SL_MAX + " slides of your own. Remove one first."); return; }
    if (decks.length >= DK_MAX) { say("This browser keeps up to " + DK_MAX + " presentations. Remove one first."); return; }
    var deck = "", first = "";
    tiles.forEach(function (t) { var opt = { go: false }; if (deck) opt.deck = deck; else opt.newDeck = "New presentation"; var id = slMake(t.name || (t.kpi && t.kpi.title) || "", "", opt, { objs: [] }); slOn(id, [t]); if (!deck) { var d = dkOf(id); deck = d ? d.id : ""; } if (!first) first = id; });
    wrote("Presentation made from the basket: " + tiles.length + (tiles.length === 1 ? " slide" : " slides"), "slide-" + first); bkUsed(""); location.hash = "#slide-" + first;
  }
  function bkAddHere(here) {
    var tiles = bkTiles(); if (!tiles.length || !here) return;
    if (here.kind === "slide") { var sid = here.key.replace(/^slide-/, ""), n = 0; tiles.forEach(function (t) { if (slPut(t, "", sid)) n++; }); bkUsed(n ? n + (n === 1 ? " piece was put on this slide." : " pieces were put on this slide.") : "Nothing could be put on this slide."); return; }
    // a dashboard takes them as it takes what another dashboard sends it ("Show on"): they wait in its inbox and come in as it draws
    var L = PORTAL.kpiLive, key = here.key, e = L && L.eng[key]; if (!L) return;
    var tb = e && e.tabShown ? e.tabShown() : ""; tiles = tiles.map(function (t) { var c = Object.assign({}, t); if (tb) c.tab = tb; else delete c.tab; return c; });      // on the tab shown, never a new Main (observation 362)
    bkInbox(key, tiles);
    bkUsed(tiles.length + (tiles.length === 1 ? " piece was added to this dashboard." : " pieces were added to this dashboard."));
  }
  // tiles that land on a dashboard from elsewhere (the basket's pieces):
  // they wait in its inbox, kept, and come in as it draws, as what another dashboard sends it ("Show on")
  function bkInbox(key, tiles) {
    var L = PORTAL.kpiLive, e = L && L.eng[key]; if (L) L.inbox[key] = (L.inbox[key] || []).concat(tiles);
    try { var all = JSON.parse(localStorage.getItem("portal.widgets") || "{}") || {}, t0 = all[key] && typeof all[key] === "object" && !Array.isArray(all[key]) ? all[key] : (all[key] = {}); t0.inbox = (Array.isArray(t0.inbox) ? t0.inbox : []).concat(tiles); localStorage.setItem("portal.widgets", JSON.stringify(all)); } catch (x) {}
    if (e && e.take) e.take();
  }
  function bkMenu() {
    if (BK.menu) { bkShut(); return; }
    var CL = PORTAL.collect, b = CL.read(), here = bkHere(), rows = [];
    function row(id, ic, words, fn, bad) { return { id: id, ic: ic, t: words, bad: bad, fn: fn }; }
    if (PORTAL.shell.pages && PORTAL.shell.pages.can() && bkOn("dashboards")) rows.push(row("bk-dash", ["M4 19V9", "M10 19V5", "M16 19v-7", "M22 19H2"], "New dashboard", bkNewDash));
    if (PORTAL.shell.slides && PORTAL.shell.slides.can() && bkOn("slides")) rows.push(row("bk-deck", ["M3 5h18v12H3z", "M8 21h8", "M12 17v4"], "New presentation", bkNewDeck));
    if (here && bkOn(here.kind === "slide" ? "slides" : "dashboards")) rows.push(row("bk-here", ["M12 5v14", "M5 12h14"], here.kind === "slide" ? "Add to this slide" : "Add to this dashboard", function () { bkAddHere(here); }));
    rows.push(null, { id: "bk-keep", role: "menuitemcheckbox", on: !!b.keep, title: "Off: the basket is emptied once its pieces were used", ic: ["M5 4h11l3 3v13H5z", "M8 4v6h7V4"], t: "Keep the pieces after use", fn: function () { CL.keep(CL.keeping(CL.read(), !b.keep)); } },
      row("bk-empty", ["M5 7h14", "M10 7V5h4v2", "M7 7l1 12h8l1-12"], "Empty the basket", function () { CL.keep(CL.empty(CL.read())); say("The basket is empty."); }, true));
    BK.menu = PORTAL.menu.open({ by: BK.pill, side: "end", cls: "bk-menu", id: "portal-basket-menu", label: "The basket", rows: rows, shut: function () { BK.menu = null; } });
  }
  function bkPaint() {
    var CL = PORTAL.collect; if (!BK.box && !(CL && CL.count())) return;      // nothing collected and nothing drawn yet: one look, no more
    var ok = bkCan(), b = ok ? CL.read() : null, n = b ? b.list.length : 0;
    if (!BK.box && n) {
      BK.pill = el("button", { type: "button", class: "tb bk-pill", id: "portal-basket", "aria-haspopup": "menu", "aria-expanded": "false" }, [el("span", { class: "rr-k" }, [icon(["M5 8h14l-1.5 11h-11z", "M9 8V6a3 3 0 0 1 6 0v2"])]), el("span", { class: "bk-n" })]);
      BK.pill.addEventListener("click", function (ev) { ev.stopPropagation(); bkMenu(); });
      BK.box = el("div", { class: "bk", id: "portal-basketbox" }, [BK.pill]); document.body.appendChild(BK.box);
      document.addEventListener("portal:core", function () { bkPaint(); });
    }
    if (!BK.box) return;
    if (!n) bkShut();
    BK.box.hidden = !n;
    if (n) { var w = CL.says(b); BK.pill.querySelector(".bk-n").textContent = w; BK.pill.title = "The basket: " + w; BK.pill.setAttribute("aria-label", "The basket: " + w); }
  }
  document.addEventListener("portal:basket", function () { bkPaint(); });
