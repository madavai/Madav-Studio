    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: faArtRows, faKn, faSaid
    uses head.js: C, colon, cv, E, edit, el, IC, icon, look, objOf, P, T
    uses screen.js: say
    uses steps.js: MENU, menuAt, menuShut
    uses matter.js: mtPut
    uses panel.js: paintPanel
    */
    // ---- art made from the figures and a living miniature (group FR-J: plan rows F13 and F14; the owner's observation 163). Two more
    // kinds of the chart's card With matter, row Drawn as (`mtrSec`, editor/matter.js), one code for a slide and a dashboard, each asked
    // of the core engine's table (rows `art` and `mini`; what was made keeps showing: observation 333):
    //   Art from the figures: the chart's `mt` { k: "art", a, bd }; its rows Art (Rings, Ribbons, Rays, A field of dots), As a backdrop,
    //   and on a slide Fill the slide, behind everything (one step of Undo).
    //   A living miniature: `mt` { k: "world" }.
    // (functions, never a `var`: a part's own `var` after the editor's `return api` is never set)
    function faKn(k) { return { art: "Art from the figures", world: "A living miniature" }[k] || ""; }
    function faAn(a) { return { rings: "Rings", ribbons: "Ribbons", rays: "Rays", field: "A field of dots" }[a] || ""; }
    function faSaid(k) { return k === "art" ? "It is drawn as art, from its true figures. As a backdrop it stands behind the words." : faWorldSaid(); }
    function faWorldSaid() { return "Read or presented, a small town: a house a figure, a crane where it grew, carts on the road."; }
    // the slide's chart laid over the whole slide, under the slide's own things (over the theme's parts), as a backdrop
    function faFill(id) {
      var q = objOf(id); if (!q || E.dash) return; var S = C.size(look()), objs = cv().objs;
      edit(function () {
        q.x = 0; q.y = 0; q.w = S.w; q.h = S.h; delete q.rot; q.mt = P.matter.clean(Object.assign({}, q.mt, { bd: 1 }));
        var rest = objs.filter(function (x) { return x !== q; }), th = rest.filter(function (x) { return x.of === "theme"; }), own = rest.filter(function (x) { return x.of !== "theme"; });
        objs.length = 0; th.concat([q], own).forEach(function (x) { objs.push(x); }); E.changed = true;
      });
      E.panelKind = ""; paintPanel(); say("It fills the slide, behind everything on it.");
    }
    function faArtRows(id, mt, can) {
      if (!P.figArt) return []; var a = mt.a || P.figArt.ARTS[0], bd = !!mt.bd;
      var put = function (ch, said) { if (!can) return; mtPut(id, Object.assign({}, mt, ch), said || ""); };
      var rows = [{ ctl: "custom", key: "mt.a", label: "Art", id: "ed-fa-a", make: function () {
        var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-fa-a", "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn", text: T(faAn(a)) }); b.appendChild(nm); b.appendChild(icon(IC.chev));
        b.setAttribute("aria-label", colon(T("Art"), T(faAn(a)))); if (!can) b.disabled = true;
        b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; }
          menuAt(P.figArt.ARTS.map(function (k) { return { k: "fa-" + k, t: faAn(k), ic: k === a ? IC.check : null, fn: function () { put({ a: k }); } }; }), b, { kind: "faa" }); });
        return b; } },
      { ctl: "custom", key: "mt.bd", label: "As a backdrop", id: "ed-fa-bd", make: function () {
        var sw = el("input", { type: "checkbox", role: "switch", id: "ed-fa-bd", "aria-label": T("As a backdrop") }); sw.checked = bd; if (!can) sw.disabled = true;
        sw.addEventListener("change", function () { put({ bd: sw.checked ? 1 : 0 }, sw.checked ? "A backdrop: no head, no words, soft. Put words over it." : ""); });
        return sw; } }];
      if (!E.dash && can) rows.push({ ctl: "button", key: "mt.fill", label: "On the slide", id: "ed-fa-fill", words: "Fill the slide, behind everything", act: function () { faFill(id); } });
      return rows;
    }
