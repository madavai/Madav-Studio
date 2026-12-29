    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: figBar, figHere, figNowFn, figPaint, figSec
    uses head.js: coreOn, E, edit, el, IC, icon, keep, MO_IC, O_DASH, objOf, P, T
    uses screen.js: paintTop, say
    uses typing.js: capNow, capSaid, grow, retype, selRead, selSet, splice, unflat, wordsStep
    uses steps.js: MENU, menuAt, menuOpen, menuShut
    uses panel.js: paintPanel
    */
    // ---- live figures in sentences (plan step Y1; the owner's observation 95, idea B, placed "in place" on the insert bar; observation
    // 158: "Any dashboard's"): while a text is typed on a slide of one's own or a dashboard's tile, the insert bar shows "Insert a figure".
    // It opens a menu of every KPI of every dashboard and page (this dashboard's first), searched by the phrase box's own fold and stem;
    // the figure picked lands where the caret stands as a live run of the words (`fg`, PORTAL.figs), written as its page writes it and
    // following that page's filters wherever the text is drawn. Typed as one piece; a letter typed beside it takes its look, never the
    // figure. The text's card "Live figures" says where each comes from and opens its page. One code for a slide and a dashboard; the
    // core engine's row `figin` switches it (Settings > Admin Control). State on E alone (`E.figB`, `E.typing.figAt`), never a `var` here.
    function figCan() { return !!(P.figs && P.farPages && P.farTiles) && coreOn("figin"); }      // where it stands is the table's (`at`: a slide of one's own, a dashboard)
    function figNowFn() { return P.figs.now; }
    function figBar() {
      if (!E.bar || E.figB) return;
      var b = E.figB = el("button", { type: "button", class: "ed-tool ed-figin", id: "ed-figin", title: T("Insert a figure: a live figure of any dashboard, here in the words"), "aria-haspopup": "menu" }, [el("span", { class: "ed-chip" }, [icon(IC.chart)]), el("span", { class: "ed-tw", text: T("Insert a figure").replace(/ /g, "\u00a0") })]);
      b.hidden = true;
      b.addEventListener("pointerdown", function (e) { e.preventDefault(); }); b.addEventListener("mousedown", function (e) { e.preventDefault(); });      // the words keep their caret
      b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); figBack(); } else figMenu(b); });
      E.bar.insertBefore(b, E.bar.firstChild);
    }
    function figPaint() { if (!E.figB) return; var on = !!(E.typing && E.typing.kind === "text") && figCan(); if (E.figB.hidden === on) { E.figB.hidden = !on; if (E.barLay) E.barLay(); } }      // the bar folds again round it (step FX27)
    function figHere() { return E.dash && O_DASH ? String(O_DASH.at || "") : ""; }
    function figPage(k) { var x = (P.farPages ? P.farPages() : []).filter(function (p) { return p[0] === k; })[0]; return x ? String(x[1] || k) : k; }
    function figName(fg) { if (fg && fg.ck) return T(figClockW(fg.ck)); var t = fg && fg.kpi ? fg.kpi.title || fg.kpi.name || "" : ""; return String(t || T("A figure")); }
    // ---- the clock as figures (plan row AL8; the owner's observation 176, A8): the menu's group "The clock" (since the slide opened, days
    // left to a date, today's date, the time now, a rate by a stated rule), a figure of the device's own time put in the words as a live
    // figure is (`fg.ck`, PORTAL.figs.clock), written anew each second where it is drawn; the text's card Live figures sets a figure's date
    // and its rate. The core engine's row `clock` (what was made keeps counting: observation 333)
    function figClockW(ck) { return { open: "Since the slide opened", left: "Days left to a date", date: "Today’s date", time: "The time now", rate: "A rate since the slide opened" }[ck] || "The clock"; }
    function figClockCan() { return !!(P.figs && P.figs.clock) && coreOn("clock"); }
    function figClock(ck) {
      if (!figClockCan()) return; var d = new Date(), fg = P.figs.clean({ ck: ck, i: "f" + Math.random().toString(36).slice(2, 8), to: d.getFullYear() + "-12-31", r: 1, per: "s" }), v = fg ? P.figs.now(fg) : null;
      if (!fg || !v) { figBack(); return; }
      figIns(fg, v, ck === "left" ? "Days left to the last day of the year: change the date in the text’s card Live figures." : ck === "rate" ? "One a second since the slide opened: change the rate in the text’s card Live figures." : "The figure stays live: it follows the clock.");
    }
    function figClockSet(q, f, next) {
      if (!q || !P.figs) return; var k = P.figs.key(f.fg), c = P.figs.clean(Object.assign({}, f.fg, next)); if (!c) { say("That date cannot be read: write it as year-month-day."); return; }
      edit(function () { (q.paras || []).forEach(function (p) { (p.runs || []).forEach(function (r) { if (r && r.fg && P.figs.key(r.fg) === k) { r.fg = c; var v = P.figs.now(c); if (v) r.t = v; } }); p.t = (p.runs || []).map(function (r) { return (r && r.t) || ""; }).join("") || p.t; }); E.changed = true; });
      E.panelKind = ""; paintPanel();
    }
    function figMenu(from) {
      var T0 = E.typing; if (!T0 || T0.kind !== "text" || !figCan()) return;
      T0.figAt = selRead() || T0.sel || { a: T0.M.s.length, b: T0.M.s.length };
      var all = []; try { all = P.figs.entries(P.farPages(), function (k) { return P.farTiles(k); }, figHere()); } catch (e) { all = []; }
      var field = el("input", { type: "search", class: "pn-in ed-fig-q", id: "ed-fig-q", placeholder: T("Search the figures"), "aria-label": T("Search the figures"), autocomplete: "off", spellcheck: "false" });
      var box = el("div", { class: "ed-fig-list", role: "group" });
      var M = PORTAL.menu.box({ cls: "pl-menu ed-menu ed-figmenu", id: "ed-menu", label: "Insert a figure" }, [el("div", { class: "ed-fig-top" }, [field]), box]);
      function line(r) { box.appendChild(PORTAL.menu.row(r)); }
      function paint() {
        box.textContent = "";
        var list = P.figs.find(all, field.value, P.phrase && P.phrase.words ? P.phrase.words : function () { return []; }).slice(0, 60), page = "";
        var cl = figClockCan() ? ["open", "left", "date", "time", "rate"].filter(function (ck) { var w = (field.value || "").toLowerCase().trim(); return !w || (T(figClockW(ck)) + " " + T("The clock")).toLowerCase().indexOf(w) >= 0; }) : [];
        function clockGroup() { if (!cl.length) return; line({ head: "The clock" }); cl.forEach(function (ck) { line({ at: { "data-ck": ck }, ic: ck === "left" || ck === "date" ? MO_IC.cal : MO_IC.clk, t: figClockW(ck), fn: function () { figClock(ck); } }); }); }      // after the figures of the pages: this dashboard's stay first (plan step Y1)
        if (!list.length) { if (!cl.length) box.appendChild(el("p", { class: "ed-fig-none", text: all.length ? T("No figure has those words") : T("No dashboard has figures yet") })); clockGroup(); return; }
        list.forEach(function (x) {
          if (x.page !== page) { page = x.page; line({ head: x.here ? "This dashboard" : x.page, own: !x.here }); }
          line({ at: { "data-from": x.from }, ic: IC.chart, t: x.name, own: true, fn: function () { figPut(x); } });
        });
        clockGroup();
      }
      field.addEventListener("input", paint);
      paint(); menuOpen(from || { x: 80, y: window.innerHeight - 80 }, { kind: "figin" }, { box: M, gap: 8, focus: "field", back: function () { figBack(); return null; } });
    }
    // the words given their caret back where it stood
    function figBack() { var T0 = E.typing; if (!T0 || !T0.ed) return; var r = T0.figAt || T0.sel; T0.ed.focus({ preventScroll: true }); if (r) selSet(r.a, r.b); }
    function figPut(x) {
      var T0 = E.typing, q = T0 && objOf(T0.id); if (!q || T0.kind !== "text") return;
      var spec = P.farCopy ? P.farCopy(x.spec, "copy") : x.spec, no = "This KPI gives no single figure to put in words: choose another.";
      if (!spec || !spec.kpi) { say(no); figBack(); return; }
      var fg = P.figs.clean({ from: spec.from || x.from, kpi: spec.kpi, whl: spec.whl, i: "f" + Math.random().toString(36).slice(2, 8) }), v = fg ? P.figs.now(fg) : null;
      if (!fg || !v) { say(no); figBack(); return; }
      if (!fg.kpi.title && x.name) fg.kpi.title = x.name;              // its name where the description keeps none (a page's own tile)
      figIns(fg, v, "The figure stays live: it follows its page’s data and filters.");
    }
    // a live figure put where the caret stood, one piece of the words
    function figIns(fg, v, said) {
      var T0 = E.typing, q = T0 && objOf(T0.id); if (!q || T0.kind !== "text") return;
      var r = T0.figAt || T0.sel || { a: T0.M.s.length, b: T0.M.s.length };
      if ((T0.M.s.slice(0, r.a) + v + T0.M.s.slice(r.b)).replace(/\n/g, "").length > capNow()) { say(capSaid()); figBack(); return; }
      var look = Object.assign({}, (r.a > 0 && T0.M.s.charAt(r.a - 1) !== "\n" ? T0.M.cp[r.a - 1] : null) || {}); look.fg = fg;
      T0.M = splice(T0.M, r.a, r.b, v, look); q.paras = unflat(T0.M);
      var at = r.a + v.length; retype(at, at, true); grow(q); wordsStep(); E.changed = true; keep(); paintTop();
      say(said);
    }
    // the text's card "Live figures": each figure, where it comes from, and its page opened
    function figSec(q) {
      var list = q && q.k === "text" && P.figs ? P.figs.of(q.paras) : []; if (!list.length) return null;
      return { id: "figs", title: "Live figures", summary: function () { return String(list.length); }, rows: [].concat.apply([], list.map(function (f, i) {
        if (f.fg.ck) return figClockRows(q, f, i);
        return [{ ctl: "button", key: "fig." + i, label: figName(f.fg) + " · " + figPage(f.fg.from), id: "ed-fig-" + i, icon: ["M7 17L17 7", "M9 7h8v8"], words: "Open its page", off: function () { return !(P.farWhere && P.farWhere(f.fg.from)); }, act: function () { if (P.farGo) P.farGo(f.fg.from); } }];
      })) };
    }
    // a clock figure's rows: its name, the date it counts to, its rate and its unit (one Undo each)
    function figClockRows(q, f, i) {
      var rows = [{ ctl: "custom", key: "fig.ck." + i, label: figName(f.fg), make: function () { return el("span", { class: "pn-cv", id: "ed-fig-ck-" + i, text: f.t }); } }];
      if (f.fg.ck === "left") rows.push({ ctl: "custom", key: "fig.to." + i, label: "To the date", make: function () {
        var inp = el("input", { type: "date", class: "pn-in", id: "ed-fig-to-" + i, value: f.fg.to || "", "aria-label": T("To the date") });
        inp.addEventListener("change", function () { if (inp.value) figClockSet(q, f, { to: inp.value }); }); return inp; } });
      if (f.fg.ck === "rate") {
        rows.push({ ctl: "custom", key: "fig.r." + i, label: "How many", make: function () {
          var inp = el("input", { type: "number", class: "pn-in", id: "ed-fig-r-" + i, min: "0", step: "any", value: String(f.fg.r), "aria-label": T("How many") });
          inp.addEventListener("change", function () { var v = parseFloat(inp.value); if (isFinite(v) && v >= 0) figClockSet(q, f, { r: v }); }); return inp; } });
        rows.push({ ctl: "custom", key: "fig.per." + i, label: "Every", make: function () {
          var W = { s: "A second", m: "A minute", h: "An hour", d: "A day" }, b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-fig-per-" + i, "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn", text: T(W[f.fg.per] || "A second") }); b.appendChild(nm); b.appendChild(icon(IC.chev));
          b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; }
            menuAt(Object.keys(W).map(function (k) { return { k: "fper-" + k, t: W[k], ic: k === f.fg.per ? IC.check : null, fn: function () { figClockSet(q, f, { per: k }); } }; }), b, { kind: "fper" }); });
          return b; } });
      }
      return rows;
    }
