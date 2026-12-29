    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: depthSec, matlSec, mtPut, mtrSec
    uses head.js: colon, coreOn, E, edit, el, IC, icon, O_DASH, objOf, P, T
    uses screen.js: say
    uses steps.js: MENU, menuAt, menuShut
    uses thennow.js: tnMonths, tnOf
    uses timeplay.js: tpOf
    uses figart.js: faArtRows, faKn, faSaid
    uses panel.js: paintPanel
    uses dashpanel.js: dFresh
    */
    // ---- depth, weight and material (group FR-I: plan rows F15, AL1, AL2, BL1, BL8; the owner's observations 163 and 176, "It should
    // feel alive": weight, momentum, light, depth). Three cards, one code for a slide and a dashboard, each asked of the core engine's
    // table (what was made keeps showing: observation 333):
    //   Depth and light (row `depth`): a thing's or a tile's Height above the page, 0 to 5, its look's value `hz`.
    //   Material (row `matter`): Glass, Paper or Neon, its look's value `mat`.
    //   With matter (rows `weight`, `liquid`, `walk`): a chart drawn as pieces with weight, as liquid in tanks or as a walk through the
    //   year, the chart's `mt` (a slide's thing through `edit`, a tile's through O_DASH.api.mtPut), one step of Undo; PORTAL.matter cleans it.
    // (functions, never a `var`: a part's own `var` after the editor's `return api` is never set)
    function mtIcs() { return { none: ["M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16z", "M6.5 17.5l11-11"], glass: ["M5 5h14v14H5z", "M8 12l4-4", "M9 16l7-7"], paper: ["M6 4h8l4 4v12H6z", "M14 4v4h4"], neon: ["M8 8h8v8H8z", "M12 3v2", "M12 19v2", "M3 12h2", "M19 12h2"] }; }
    function mtKn(k) { return { weight: "Pieces with weight", liquid: "Liquid in tanks", walk: "A walk through the year" }[k] || faKn(k); }      // art and a miniature (group FR-J): editor/figart.js
    function mtOf(id) { if (E.dash) { try { return O_DASH.api.mtOf(id); } catch (e) { return null; } } var q = objOf(id); return q && q.mt ? JSON.parse(JSON.stringify(q.mt)) : null; }
    function mtPut(id, mt, said) {
      var c = mt ? P.matter.clean(mt) : null;
      if (E.dash) { try { O_DASH.api.mtPut(id, c, ""); } catch (e) {} dFresh(); }
      else { var q = objOf(id); if (!q) return; edit(function () { if (c) q.mt = c; else delete q.mt; E.changed = true; }); }
      E.panelKind = ""; paintPanel(); if (said) say(said);
    }
    function mtrSec(id) {
      if (!P.matter || !id) return null; var mt = mtOf(id), M = tnMonths(id);
      var can = { weight: coreOn("weight"), liquid: coreOn("liquid"), walk: coreOn("walk"), art: coreOn("art"), world: coreOn("mini") };      // each kind asks its own row of the core engine's table
      var ks = P.matter.KINDS.concat(P.figArt ? P.figArt.KINDS : []).filter(function (k) { return (can[k] && (k !== "walk" || M.length >= 2)) || (mt && mt.k === k); });      // one switched off stays named on a chart that has it
      if (!ks.length) return null;
      var now = mt ? mt.k : "", nameOf = function (k) { return T(k ? mtKn(k) : "A chart"); };
      var said = { weight: "Read or presented, its figures fall as pieces and pile up; the pointer pushes them.", liquid: "Read or presented, its figures fill tanks; the pointer stirs them.", walk: "Read or presented, its periods stand in depth: walk through them.", art: faSaid("art"), world: faSaid("world") };
      var rows = [{ ctl: "custom", key: "mt.k", label: "Drawn as", id: "ed-mt-k", make: function () {
        var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-mt-k", "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn", text: nameOf(now) }); b.appendChild(nm); b.appendChild(icon(IC.chev));
        b.setAttribute("aria-label", colon(T("Drawn as"), nameOf(now)));
        b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; }
          menuAt([""].concat(ks).map(function (k) { return { k: "mt-" + (k || "none"), t: k ? mtKn(k) : "A chart", ic: k === now ? IC.check : null, fn: function () { mtPut(id, k ? { k: k } : null, k ? said[k] : ""); } }; }), b, { kind: "mtk" }); });
        return b; } }];
      if (mt && mt.k === "art") rows = rows.concat(faArtRows(id, mt, can.art));      // the art's own rows (group FR-J)
      return { id: "mtr", title: "With matter", note: mt && (tnOf(id) || tpOf(id)) ? "Then and now or Play through time is on: it shows in its place." : "Every figure stays the true figure; the editing screen and a file show it at rest.", summary: function () { return now ? nameOf(now) : ""; }, rows: rows };
    }
    // the two look cards: X { k(name) -> the key the pane asks, id(name) -> the control's id } (a thing: "f.", a tile: "t.")
    function depthSec(X) {
      if (!P.matter) return null;
      return { id: "depth", title: "Depth and light", fold: true, note: "Read or presented, a raised thing casts its shadow and the light follows the pointer; a file shows it flat, with its shadow.",
        summary: function (ctx) { var v = +((ctx && ctx.get ? ctx.get(X.k("hz")) : 0) || 0); return v ? T("Height") + " " + v : T("On the page"); },
        rows: [{ ctl: "slider", key: X.k("hz"), label: "Height", min: 0, max: P.matter.HZ, step: 1, id: X.id("hz") }] };
    }
    function matlSec(X) {
      if (!P.matter) return null; var MT_IC = mtIcs(), names = { glass: "Glass", paper: "Paper", neon: "Neon" };
      return { id: "matl", title: "Material", fold: true, note: "Glass catches the light, paper has a grain and a cut edge, neon glows in the thing's own colour.",
        summary: function (ctx) { var v = ctx && ctx.get ? ctx.get(X.k("mat")) : ""; return T(names[v] || "None"); },
        rows: [{ ctl: "seg", tiles: true, key: X.k("mat"), label: "Material", id: X.id("mat"), cols: 4, opts: [["", "None", MT_IC.none]].concat(P.matter.MATS.map(function (m) { return [m, names[m], MT_IC[m]]; })),
          on: function (ctx, v) { return String(ctx.get(X.k("mat")) || "") === String(v); }, act: function (ctx, v) { ctx.set(X.k("mat"), v || undefined); } }] };
    }
