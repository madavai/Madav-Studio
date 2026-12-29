    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: pfPaint, pfStart
    uses head.js: cv, E, edit, el, P, T
    uses screen.js: layout
    uses drawing.js: drawAll
    */
    // ---- a slide's page filters on its editing screen (plan step OL-3c; the owner's observations 274, 275 and 288: "Build them, as
    // switches", "Filter live while presenting"). The dashboard's own filter bar (PORTAL.kpiHost.filters, asked for a slide through
    // PORTAL.kpiHost.slideFilt: never a second bar) stands just above the slide, not on it, while a slide of one's own that holds a live
    // chart, a block or a figure of a page is edited: the plus adds a filter of those pages, the cross takes one away, and what is
    // chosen is how the slide opens where it is read and presented. All of it is kept with the slide (`pf`), each change one step of
    // Undo. The bar draws in a root of its own, which wears the pages' stylesheet (the filter's look is the page's, written once).
    // Allowed by the core engine's row `filt` (Settings > Admin Control): off hides the bar and keeps what was made.
    // (a part holds no value of its own: the bar's host and its helper stand on the screen's own `E`)
    function pfCan() { return E.mode === "slide" && !E.dash && !E.dt && !E.dk && !E.hero && !!P.kpiHost && !!P.kpiHost.slideFilt && !!E.room; }
    function pfMake() {
      E.pfHost = el("div", { class: "ed-sfilt", id: "ed-sfilt", hidden: "" });
      var sr = E.pfHost.attachShadow({ mode: "open" }), css = document.getElementById("css-portal");
      P.sheets.put(sr, "base", css ? css.textContent : ""); P.sheets.put(sr, "own", ":host{display:block}"); E.pfBox = el("div", { class: "sf-ed" }); sr.appendChild(E.pfBox);      // the shared sheet (plan step PF7)
      if (P.shell && P.shell.lang && P.shell.lang.root) P.shell.lang.root(sr);
      E.room.insertBefore(E.pfHost, E.room.firstChild);
      E.pfx = P.kpiHost.slideFilt({ edit: true, pre: "ed-sf-", pf: function () { return (cv() || {}).pf || null; }, lenses: function () { return E.lens; }, objs: function () { return (cv() || {}).objs || []; },
        keep: function (next) { edit(function () { if (next) cv().pf = next; else delete cv().pf; }); },
        draw: function () { clearTimeout(E.pfT); E.pfT = setTimeout(function () { if (!E.shut) drawAll(); }, 0); } });
      // (plan step PF7) the page-level listener stands on `E` and is taken off as the screen shuts (`shutNow`): left on, it held every closed screen
      E.pfOut = function (e) { if (E.shut || !E.pfx || !E.pfx.open()) return; var p = e.composedPath ? e.composedPath() : []; if (p.indexOf(E.pfHost) < 0) { E.pfx.shut(); pfPaint(); } };
      document.addEventListener("click", E.pfOut, true);
    }
    function pfStart() { if (!pfCan()) return; if (!E.pfHost) pfMake(); E.pfx.start(); }
    function pfPaint() {
      if (!pfCan()) { if (E.pfHost && !E.pfHost.hidden) { E.pfHost.hidden = true; pfRoom(); } return; }
      if (!E.pfHost) pfMake();
      var th = document.documentElement.getAttribute("data-theme"); if (th) E.pfHost.setAttribute("data-theme", th); else E.pfHost.removeAttribute("data-theme");
      var bar = E.pfx.bar(); if (!bar && E.pfHost.hidden && !E.pfBox.firstChild) return;      // nothing to show and nothing shown: no layout read (plan step PF2b: the bar's scroll read laid the page out at every change)
      var line = bar ? E.pfx.line() : null, y = E.pfBox.scrollTop;
      E.pfBox.textContent = "";
      if (bar) { E.pfBox.appendChild(el("span", { class: "sf-lab", text: T("Page filters") })); E.pfBox.appendChild(bar); if (line) E.pfBox.appendChild(line); }
      E.pfHost.hidden = !bar; E.pfBox.scrollTop = y; pfRoom();
    }
    // the slide's room starts under the bar
    function pfRoom() { var hgt = E.pfHost && !E.pfHost.hidden ? E.pfHost.offsetHeight : 0; if (E.pfH === hgt) return; E.pfH = hgt; E.scroll.style.top = hgt ? hgt + "px" : ""; if (typeof layout === "function") layout(); }
