    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: tpOf, tpSec
    uses head.js: colon, coreOn, E, edit, el, IC, icon, O_DASH, objOf, P, T
    uses screen.js: say
    uses steps.js: MENU, menuAt, menuShut
    uses thennow.js: tnMonths, tnOf
    uses panel.js: paintPanel
    uses dashpanel.js: dFresh
    */
    // ---- play through time (plan step Y4; the owner's observation 95, idea F, "Play through time ... as switches of a chart's card";
    // observation 158, "1 s a month, on Play"): a monthly chart chosen on a slide of one's own or a dashboard shows the card "Play through
    // time": its switch and its speed (about a second a month when none is chosen). Where the chart is read or presented it wears a Play
    // button: pressed, the chart is drawn month by month (the bars grow, a ranking races), never by itself. What is kept is the chart's
    // `tp` (a slide's thing through `edit`, a tile's through O_DASH.api.tpPut), one step of Undo each; PORTAL.timePlay cleans it. One code
    // for a slide and a dashboard; the core engine's row `tplay` switches the card (what was made keeps playing: observation 333).
    function tpCan() { return !!P.timePlay && coreOn("tplay"); }
    function tpOf(id) { if (E.dash) { try { return O_DASH.api.tpOf(id); } catch (e) { return null; } } var q = objOf(id); return q && q.tp ? JSON.parse(JSON.stringify(q.tp)) : null; }
    function tpPut(id, tp, said) {
      var c = tp ? P.timePlay.clean(tp) : null;
      if (E.dash) { try { O_DASH.api.tpPut(id, c, ""); } catch (e) {} dFresh(); }
      else { var q = objOf(id); if (!q) return; edit(function () { if (c) q.tp = c; else delete q.tp; E.changed = true; }); }
      E.panelKind = ""; paintPanel(); if (said) say(said);
    }
    function tpSpeedEn(s) { return s === 0.5 ? "Half a second a month" : s === 1 ? "1 second a month" : s + " seconds a month"; }
    function tpSpeedName(s) { return T(tpSpeedEn(s)); }
    function tpSec(id) {
      if (!tpCan() || !id) return null; var tp = tpOf(id), M = P.timePlay.months(tnMonths(id));
      if (M.length < 2 && !tp) return null;                            // a chart of fewer than two months has nothing to play through
      var rows = [{ ctl: "custom", key: "tp.on", label: "Play through time", id: "ed-tp-on", make: function () {
        var sw = el("input", { type: "checkbox", role: "switch", id: "ed-tp-on", "aria-label": T("Play through time") }); sw.checked = !!tp;
        sw.addEventListener("change", function () { tpPut(id, sw.checked ? {} : null, sw.checked ? "Read or presented, Play draws the chart month by month." : ""); });
        return sw; } }];
      if (tp) rows.push({ ctl: "custom", key: "tp.s", label: "Speed", id: "ed-tp-s", make: function () {
        var s = P.timePlay.secs(tp), b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-tp-s", "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn", text: tpSpeedName(s) }); b.appendChild(nm); b.appendChild(icon(IC.chev));
        b.setAttribute("aria-label", colon(T("Speed"), tpSpeedName(s)));
        b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; }
          menuAt(P.timePlay.SPEEDS.map(function (v) { return { k: "tp-" + String(v).replace(".", "-"), t: tpSpeedEn(v), ic: v === s ? IC.check : null, fn: function () { tpPut(id, { s: v }); } }; }), b, { kind: "tps" }); });
        return b; } });
      return { id: "tplay", title: "Play through time", note: tp && tnOf(id) ? "Then and now is on: its slider shows in the place of Play." : "Read or presented, Play draws it month by month; the editing screen, a presentation file and a PDF show it finished.", summary: function () { return tp ? tpSpeedName(P.timePlay.secs(tp)) : ""; }, rows: rows };
    }
