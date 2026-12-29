    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: ftGet, ftSecs, ftSet
    uses head.js: C, coreOn, E, P
    uses screen.js: say
    uses panel.js: fontList, fontStack, paintPanel
    */
    // ---- a chart that is a table, on a dashboard or on a slide: the card Colour by value every table of cells has (PORTAL.tcards), asked for the
    // sheet the engine makes of what the table shows (PORTAL.tablook), one column at a time (step GF1b; point B56). It writes the tile's look alone:
    // the rules, by the columns' own names, through the engine's one writer of a chart's option (`cv`). No rule of a colour stands here.
    // Each place hands what is its own (`E.ftP`): { key: what its rows' keys begin with, id(): the table in hand or "", table(): the engine's answer for it, put(l): its rules written }
    function ftNow() {
      var id = E.ftP ? E.ftP.id() : "", L = null; if (!id) return null; try { L = E.ftP.table(id); } catch (e) {} if (!L) return null;
      var figs = L.cols.map(function (c, i) { return c.num && c.key !== "rank" ? i : -1; }).filter(function (i) { return i >= 0; }), had = (P.cells.values(L.sheet()).cv || [])[0], c = E.ftc && E.ftc.id === id ? L.at[E.ftc.key] : undefined;
      if (figs.indexOf(c) < 0) c = had ? had.c : L.at.total != null ? L.at.total : figs[0]; return { id: id, L: L, figs: figs, c: c };
    }
    function ftHost() {
      return E.ftHo || (E.ftHo = { id: "ed-tv", key: E.ftP.key, head: true, lang: function (t) { return P.shell.lang.t(t); }, sheet: function () { var F = ftNow(); return F ? F.L.sheet() : P.cells.sheet({ pc: 1, rows: [[{ t: "" }]] }); },
        chosen: function () { var F = ftNow(), s = E.ftHo.sheet(), c = F ? F.c : 0, sel = { by: "cols", a: [0, c], b: [P.cells.rows(s) - 1, c] }, box = P.cells.box(s, sel); return { sel: sel, box: box, last: box, cur: [0, c] }; },
        act: function (a, o) {
          var F = ftNow(); if (!F || (o && o.live)) return false; var y = [].concat(a).reduce(function (s, x) { return P.cells.act(s, x); }, F.L.sheet()); if (y === F.L.sheet()) return false; var l = P.tablook.rules(y, F.L.cols);
          return E.ftP.put(l);
        },
        ask: function () {}, colours: function () { var p = C.palette(); return { P: p, ground: "#FFFFFF", dark: false }; }, fonts: { list: fontList, stack: fontStack }, allowed: function () { return coreOn("table"); },
        say: function (t) { say(t); }, paint: function () { if (E.panel) E.panel.paint(); } });
    }
    function ftCards() { return E.ftCa || (E.ftCa = P.tcards(ftHost())); }
    function ftGet(k) { return ftNow() ? ftCards().get(k) : undefined; }
    function ftSet(k, v, o) { if (o && o.cancel) return; if (ftNow()) ftCards().set(k, v, o); if (E.panel) E.panel.paint(); }
    function ftSecs(place) {
      E.ftP = place;
      if (!P.tcards) { if (P.late) P.late.ask("shell-tcards", function () { paintPanel(); }); return []; }
      if (!ftNow()) return []; var sec = ftCards().secs().filter(function (s) { return /-value$/.test(s.id); })[0]; if (!sec) return [];
      var col = { ctl: "button", key: E.ftP.key + ".col", id: "ed-tv-col", label: "Column", words: function () { var F = ftNow(); return F && F.L.cols[F.c] ? F.L.cols[F.c].label : ""; }, mine: true, act: function (ctx, b) {
        var F = ftNow(); if (F) P.menu.open({ by: b, id: "ed-tv-cols", label: "Column", rows: F.figs.map(function (i) { return { id: "ed-tv-c-" + i, t: F.L.cols[i].label, own: true, on: i === F.c, fn: function () { E.ftc = { id: F.id, key: F.L.cols[i].id || F.L.cols[i].key }; if (E.panel) E.panel.paint(); } }; }) }); } };
      return [Object.assign({}, sec, { id: "ch-gval", rows: [col].concat(sec.rows) })];
    }
