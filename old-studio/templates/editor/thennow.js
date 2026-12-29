    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: tnMonths, tnOf, tnSec
    uses head.js: colon, coreOn, E, edit, el, IC, icon, O_DASH, objOf, P, T
    uses screen.js: say
    uses steps.js: MENU, menuAt, menuShut
    uses panel.js: paintPanel
    uses dashpanel.js: dFresh
    */
    // ---- then and now (plan step Y5; the owner's observation 95, idea G, "Then and now as switches of a chart's card"): a chart chosen on
    // a slide of one's own or a dashboard shows the card "Then and now": its switch, then Then and Now, each a period of the chart's
    // page (its years, then its months: PORTAL.thenNow.periods), none chosen the rule's own. Where the chart is read or presented a
    // slider wipes between the two. What is kept is the chart's `tn` (a slide's thing through `edit`, a tile's through
    // O_DASH.api.tnPut), one step of Undo each. One code for a slide and a dashboard; the core engine's row `tn` switches it.
    function tnCan() { return !!P.thenNow && coreOn("tn"); }
    function tnOf(id) { if (E.dash) { try { return O_DASH.api.tnOf(id); } catch (e) { return null; } } var q = objOf(id); return q && q.tn ? JSON.parse(JSON.stringify(q.tn)) : null; }
    function tnMonths(id) {
      if (E.dash) { try { return O_DASH.api.tnMonths(id) || []; } catch (e) { return []; } }
      var q = objOf(id), e = q && q.from && P.farWake ? P.farWake(q.from) : null, a = null; try { a = e && e.about ? e.about({ id: q.id, from: q.from, std: q.std, kpi: q.kpi }, true) : null; } catch (x) { a = null; }
      return (a && a.months) || [];
    }
    function tnPut(id, tn, said) {
      var c = tn ? P.thenNow.clean(tn) : null;
      if (E.dash) { try { O_DASH.api.tnPut(id, c, ""); } catch (e) {} dFresh(); }
      else { var q = objOf(id); if (!q) return; edit(function () { if (c) q.tn = c; else delete q.tn; E.changed = true; }); }
      E.panelKind = ""; paintPanel(); if (said) say(said);
    }
    function tnSec(id) {
      if (!tnCan() || !id) return null; var tn = tnOf(id), M = tnMonths(id), PK = P.thenNow.pick(M, tn || {});
      if (!PK && !tn) return null;                                     // a chart of fewer than two months has no then and now
      var rows = [{ ctl: "custom", key: "tn.on", label: "Then and now", id: "ed-tn-on", make: function () {
        var sw = el("input", { type: "checkbox", role: "switch", id: "ed-tn-on", "aria-label": T("Then and now") }); sw.checked = !!tn;
        sw.addEventListener("change", function () { tnPut(id, sw.checked ? {} : null, sw.checked ? "Read or presented, a slider moves between the two periods." : ""); });
        return sw; } }];
      if (tn && PK) [["a", "Then"], ["b", "Now"]].forEach(function (w) {
        rows.push({ ctl: "custom", key: "tn." + w[0], label: w[1], id: "ed-tn-" + w[0], make: function () {
          var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-tn-" + w[0], "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn", translate: "no", text: PK[w[0]].n }); b.appendChild(nm); b.appendChild(icon(IC.chev));
          b.setAttribute("aria-label", colon(T(w[1]), PK[w[0]].n));
          b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; }
            menuAt(P.thenNow.periods(M).map(function (p) { return { k: "tn-" + p.k, t: p.n, fn: function () { var x = tnOf(id) || {}; x[w[0]] = p.k; tnPut(id, x); } }; }), b, { kind: "tn" + w[0] }); });
          return b; } });
      });
      return { id: "tn", title: "Then and now", summary: function () { return tn && PK ? PK.a.n + " → " + PK.b.n : ""; }, rows: rows };
    }
