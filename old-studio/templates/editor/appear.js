    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: apCan, apHid, apLand, apNow, apPut, apSec, apSteps, apTidy
    uses head.js: C, chosen, colon, coreOn, cv, E, edit, el, IC, icon, T
    uses screen.js: say
    uses gestures.js: members
    uses steps.js: enterRows, MENU, menuAt, menuShut, pointsRow, showsRow, steppable, stripObj
    uses stepsby.js: sbByOn
    */
    // ---- Appears (step PS1; the points P69, P70 and P71 of the deep dive): one card on every thing of a slide of one's own, a chart too
    // (the card `stepsin` of the one card table; a dashboard's tile shows its steps in it).
    // Its row says when the thing comes where the slide is presented: With the slide, On the next press, After the one before; under it
    // Point by point for a text of two points or more, How it comes and How it goes with today's ways (`enterRows`). What it writes is
    // ordinary steps, by the canvas's one pure rule (`C.appears`): a slide with no strip keeps them out of sight, a slide with a strip
    // shows them on it. A group is one thing. A strip that follows the script, the arrows or the months makes its own steps
    //   apSteps() the ids of the slide's steps, seen or not; apHid() the steps kept with no strip; apTidy() after every change; apLand(add)
    //   what was put in waits here as it did where it came from
    function apAll() { return E.mode === "slide" && !E.dash ? (cv().objs || []).filter(function (q) { return q.k === "steps" && q.of !== "theme"; })[0] || null : stripObj(); }
    function apSteps() { var s = apAll(); return s ? s.steps.map(function (x) { return x.id; }) : []; }
    function apHid() { var s = apAll(); return s && C.stepsHid(s) ? s : null; }
    function apTidy() { var L = cv().objs || []; if (L.some(function (q) { return q.ap || q.k === "steps" || (q.se && q.se.out); })) C.appears.tidy(L); }
    function apLand(add) { var L = cv().objs; add.forEach(function (q) { if (q.ap && !(q.shows || []).length) { var p = q.pts; delete q.ap; delete q.pts; C.appears.set(L, [q.id], "press"); if (p) C.appears.points(L, q.id, true); } }); }
    function apList() { return chosen().filter(steppable); }
    function apNow(k) { var x = apList()[0], r = x ? C.appears.of(cv().objs, x.id) : null; return !r ? undefined : k === "way" ? r.way : k === "pts" ? r.pts : r; }
    function apPut(k, v) {
      var L = cv().objs, list = apList(), s0 = stripObj(), full = ""; if (!list.length) return;
      if (s0 && s0.by && sbByOn(s0.by)) { say(s0.by === "say" ? "These steps follow the script: name the thing in a sentence, or choose By hand." : s0.by === "months" ? "These steps follow the chart's months, or choose By hand." : "These steps follow the arrows: join the things with lines, or choose By hand."); if (E.panel) E.panel.paint(); return; }
      edit(function () { var done = {}; list.forEach(function (q) { if (done[q.id]) return; var ids = members(q.id); ids.forEach(function (id) { done[id] = 1; }); full = (k === "pts" ? C.appears.points(L, q.id, v) : C.appears.set(L, ids, v)) || full; }); E.changed = true; });
      if (full) { say("A slide holds up to 60 presses."); return; }
      if (k === "way") say(v === "press" ? "It comes with the next press where the slide is presented." : v === "after" ? "It comes by itself after the one before." : "It stands there as the slide opens.");
    }
    function AP_W() { return [["with", "With the slide", ["M4 5h16v11H4z", "M8 20h8"]], ["press", "On the next press", ["M8 11V5.5a1.5 1.5 0 0 1 3 0V11l5.2 1a2 2 0 0 1 1.6 2.3L17 20H9.5L6 15.2a1.4 1.4 0 0 1 2-2z"]], ["after", "After the one before", ["M4 7h6v10H4z", "M13 12h7", "M17 9l3 3-3 3"]]]; }
    // the line under the row: which press brings it, among how many
    function apSays() { var r = apNow("all"); return !r || r.way === "with" ? "" : r.way === "after" ? (r.at ? T("Comes by itself after press " + r.at) : T("Comes by itself as the slide opens")) : T("Press " + r.at + " of " + r.n); }
    function apCan() { var L = apList(); return E.mode === "slide" && !E.dk && !E.hero && coreOn("steps") && L.length > 0 && !L.some(function (q) { return q.tile; }); }
    function apSec() {
      return { id: "stepsin", title: "Appears", summary: function () { var w = apNow("way"), x = AP_W().filter(function (y) { return y[0] === w; })[0]; return x ? T(x[1]) : ""; },
        note: "Where the slide is presented. Read or printed, everything stands.",
        rows: [
          { ctl: "custom", key: "ap.way", label: "Appears", make: function (ctx, paint) {
            var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-ap", "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
            b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; } var cur = apNow("way"); menuAt(AP_W().map(function (w) { return { k: "ed-ap-" + w[0], t: w[1], ic: w[2], s: cur === w[0] ? "✓" : "", fn: function () { apPut("way", w[0]); } }; }), b, { kind: "ed-ap" }); });
            paint(function () { var x = AP_W().filter(function (w) { return w[0] === apNow("way"); })[0]; nm.textContent = x ? T(x[1]) : ""; b.title = apSays(); b.setAttribute("aria-label", colon(T("Appears"), nm.textContent)); });
            return b; } },
          { ctl: "switch", key: "ap.pts", words: "Point by point", id: "ed-ap-pts", hint: "Each point of the text is a press of its own", when: function () { var r = apNow("all"); return !!r && r.way !== "with" && r.points > 1 && apList().length === 1; } },
          { ctl: "custom", key: "ap.un", wide: true, when: function () { return !!(apNow("all") || {}).unseen; }, make: function () { return el("small", { class: "pn-un", id: "ed-ap-un", text: "The strip is full at 9 steps: this press works and is kept out of sight." }); } }].concat(stripObj() ? [showsRow()] : [], enterRows(), stripObj() ? [pointsRow()] : []) };
    }
