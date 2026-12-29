    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: ntFar, ntOpen, ntPaint, ntStep
    uses head.js: E, el, IC, icon, P, prefsPut, T
    uses screen.js: layout, paintTop, say
    uses stepsby.js: sbByNotes
    */
    // ---- the speaker's notes under the slide (step PS1; the point P86 of the deep dive): one place, a band as wide as the slide's room,
    // on a slide of one's own and on a presentation's own cover and closing. It grows with its words (three lines to ten, then it
    // scrolls), stays open or folded from slide to slide (this device's choice), and is folded at first on a phone. What is typed is kept
    // at once (`PORTAL.shell.notes`, under the page's address); while the field holds the focus the browser takes the letters back, and
    // the whole visit is one step of the screen's Undo ({ nt: { was, now } } on its line, taken back by `ntStep`)
    function ntKey() { return E.mode === "slide" && !E.hero && !E.dash ? E.key : E.dk ? E.key : ""; }
    // on a phone the notes and the panel's sheet take turns: opened, the notes put the sheet away; with the sheet up they stand folded
    function ntThin() { return window.innerWidth <= 760; }
    function ntOpen() { return ntThin() ? !!E.ntUp && !E.pref.panel : E.pref.notes !== 0; }
    function ntSet(text) { var N = P.shell.notes; if (!N || !N.can()) return; N.set(ntKey(), String(text || "")); if (E.mode === "slide") sbByNotes(); }
    function ntDone() { var f = E.ntF, was = E.ntWas; if (!f || was == null) return; E.ntWas = null; if (f.value !== was) { E.line.push({ nt: { was: was, now: f.value } }); paintTop(); } }
    // another tab changed these notes (step HF6, point F418): they show here at once. Where they were typed here in this visit too, the later stands, this tab's words are a step of
    // Undo, and that is said; a step taken back here never throws the other tab's words away: Redo has them
    function ntFar() {
      var k = ntKey(), f = E.ntF, t = k ? P.shell.notes.get(k) : ""; if (!f || !k || f.value === t || E.nt.hidden) return; var own = f.value, on = E.ntWas != null;
      var top = E.line.top(), more = !!top && !!top.far && !!top.nt && top.nt.now === own;      // the other tab goes on typing: the same one step
      var mine = !more && (on && E.ntWas !== own) || !more && E.line.all().undos.some(function (s) { return !!s && !!s.nt && s.nt.now === own; });
      if (on && E.ntWas !== own) E.line.push({ nt: { was: E.ntWas, now: own } }); if (mine) E.line.push({ nt: { was: own, now: t }, far: 1 }); if (more) top.nt.now = t;
      f.value = t; if (on) E.ntWas = t; ntGrow(); if (E.mode === "slide") sbByNotes(); paintTop(); if (mine) say("Changed in another tab: the later change is kept. Undo brings yours back.", { act: "undo", ms: 8000 });
    }
    function ntStep(s, way) {
      var to = s.nt[way], now = P.shell.notes.get(ntKey()); s.nt[way === "was" ? "now" : "was"] = now; ntSet(to); ntPaint(); if (!ntOpen()) ntFold(true);
    }
    function ntGrow() { var f = E.ntF; if (!f || !ntOpen()) return; f.style.height = "auto"; var h = f.scrollHeight + 2; f.style.height = h + "px"; if (E.ntH !== E.nt.offsetHeight) { E.ntH = E.nt.offsetHeight; layout(false); } }
    function ntFold(open) {
      if (ntThin()) { E.ntUp = open; if (open && E.pref.panel && E.panB) E.panB.click(); } else { E.pref.notes = open ? 1 : 0; prefsPut(E.pref); }
      ntPaint(); if (open && E.ntF) E.ntF.focus({ preventScroll: true });
    }
    function ntPaint() {
      if (!E.room) return; var k = ntKey(), N = P.shell.notes, on = !!k && !!N && N.can();
      if (!E.nt) {
        if (!on) return;
        E.nt = el("section", { class: "ed-tline ed-nt", id: "ed-notes", "aria-label": T("Speaker’s notes") });
        E.ntB = el("button", { type: "button", class: "ed-nt-h", id: "ed-notes-fold", "aria-expanded": "true", "aria-controls": "ed-sl-notes" }, [icon(IC.chev), el("b", { class: "ed-tl-t", text: T("Notes") }), el("span", { class: "ed-tl-sub" })]);
        E.ntB.addEventListener("click", function () { ntDone(); ntFold(!ntOpen()); });
        E.ntF = el("textarea", { class: "pn-in ed-nt-f", id: "ed-sl-notes", rows: "3", maxlength: "4000", spellcheck: "true", "aria-label": T("Speaker’s notes"), placeholder: T("What to say on this slide. Only you see it.") });
        E.ntF.addEventListener("focus", function () { E.ntWas = E.ntF.value; });
        E.ntF.addEventListener("input", function () { if (E.ntWas == null) E.ntWas = N.get(ntKey()); ntSet(E.ntF.value); ntGrow(); });
        E.ntF.addEventListener("blur", ntDone);
        E.nt.appendChild(E.ntB); E.nt.appendChild(E.ntF); E.room.appendChild(E.nt);
      }
      E.nt.hidden = !on; if (!on) { E.ntH = 0; return; }
      var t = N.get(k), open = ntOpen(); if (E.ntF.value !== t && E.ntWas == null) E.ntF.value = t; E.ntF.hidden = !open;
      E.ntB.setAttribute("aria-expanded", String(open)); E.ntB.title = T(open ? "Fold the notes" : "Open the notes"); E.ntB.lastChild.textContent = open ? "" : t.replace(/\s+/g, " ").slice(0, 160); E.ntB.lastChild.setAttribute("translate", "no");
      ntGrow(); if (E.ntH !== E.nt.offsetHeight) { E.ntH = E.nt.offsetHeight; layout(false); }
    }
