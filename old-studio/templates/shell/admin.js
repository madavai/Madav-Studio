  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: admCan, adminOpen
  uses head.js: el, icon
  uses bar.js: gear, say
  uses documents.js: card
  uses themes.js: thSend
  uses slides.js: FILE
  uses archive.js: shared
  uses shared.js: viewer, wrote
  */
  // ---- Settings > Admin Control (plan step OL0 of docs/plan-editor.md, section 17; the owner's observations 249 to 253, the approved
  // mock docs/briefs/mocks/admin-control.html): "For the decision table in settings, call it admin control, where, against a process,
  // you have dashboard and slides. Tomorrow, I may have a new functionality I should be able to select, and it is applicable in that
  // space. Keep it easy, friendly, and super dynamic. By activating it, it should work." One more topic of the existing Settings (a row
  // with Open; nothing else there changes) opens this window: a search, the filters All, Not on all and New, one row per process of the
  // core engine's one table (templates/register.json, `core`; PORTAL.core) with three columns, Dashboard, Slides and Data Factory (the third
  // surface, step DA0 of the data build, decision 9000: a dash where a capability does not belong to data; its id in code stays `data`,
  // its name on screen is the owner's: "I would like to call this Data Factory") (the foot that drew both rails
  // is deleted on the owner's word, observation 320, step BG1a). The rows are the table's: a capability added later is a row here by itself.
  // A switch is offered only where it works (the table's state "on"); where a capability is not built yet, or its switch comes with a
  // later step, a short word stands in its place and says why. A switch turned is kept at once as the company's settings' `admin`
  // (PORTAL.brand.admin.set: this browser, the backup, a downloaded file; with the shared store on, sent with the company's settings),
  // written into the activity trail, and told to whatever stands open (the event "portal:core": the editing screen makes its rail and
  // its cards again), so it works with no fresh page. This part only draws and asks: every rule is PORTAL.core's.
  var ADM_SEND = 0;
  function admLang() { return PORTAL.shell.lang ? PORTAL.shell.lang.now() : "en"; }
  function admWords(r) { return r.words[admLang()] || r.words.en; }
  function admToday() { var d = new Date(), p = function (n) { return (n < 10 ? "0" : "") + n; }; return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()); }
  function admCan() { return !FILE && !viewer() && !!PORTAL.core && !!(PORTAL.brand && PORTAL.brand.on && PORTAL.brand.admin) && PORTAL.core.rows().length > 0; }
  function adminOpen() {
    if (!admCan()) return;
    var C = PORTAL.core, old = document.querySelector(".adm-card"); if (old && old.parentNode) old.parentNode.remove();
    var st = { f: "all", q: "" }, today = admToday(), SURF = [["dashboards", "Dashboard", "on dashboards", "dash"], ["slides", "Slides", "on slides", "slide"], ["data", "Data Factory", "in the Data Factory", "data"]];
    var find = el("input", { type: "search", id: "adm-find", placeholder: "Find a capability", "aria-label": "Find a capability", autocomplete: "off" });
    var chips = el("div", { class: "seg adm-chips", role: "radiogroup", "aria-label": "Show" }, [["all", "All"], ["diff", "Not on all"], ["new", "New"]].map(function (c) {
      var b = el("button", { type: "button", class: "seg-b", role: "radio", id: "adm-f-" + c[0], "data-f": c[0], text: c[1] });
      b.addEventListener("click", function () { st.f = c[0]; paint(); }); return b;
    }));
    var tbl = el("div", { class: "adm-tbl", id: "adm-tbl" }), live = el("p", { class: "adm-live", id: "adm-live", role: "status", "aria-live": "polite" });
    function sw() { return C.clean(C.now()); }
    function cell(r, s) {
      var stt = C.state(r.id, s[0]), nm = admWords(r).name, box = el("span", { class: "adm-sw", "data-s": s[0] });
      if (stt.is === "on") {
        var i = el("input", { type: "checkbox", role: "switch", id: "adm-" + r.id + "-" + s[3], "data-row": r.id, "data-s": s[0], "aria-label": nm + " " + PORTAL.shell.lang.t(s[2]), translate: "no" });
        i.checked = !C.off(r.id, s[0], sw());
        i.addEventListener("change", function () { turn(r, s, i.checked); });
        box.appendChild(i);
      } else {
        var w = stt.is === "later" ? ["Later", "Not built here yet: it comes in a later step."] : ["—", "It does not belong here."];
        box.appendChild(el("span", { class: "adm-na", id: "adm-" + r.id + "-" + s[3], "data-state": stt.is, title: w[1], "aria-label": nm + " " + PORTAL.shell.lang.t(s[2]) + ": " + PORTAL.shell.lang.t(w[1]), translate: "no", text: PORTAL.shell.lang.t(w[0]) }));
      }
      return box;
    }
    function shown() {
      var hit = {}, s = sw(); C.find(st.q, admLang()).forEach(function (r) { hit[r.id] = 1; });
      return C.rows().filter(function (r) { return hit[r.id] && (st.f === "all" || (st.f === "diff" && C.differs(r.id, s)) || (st.f === "new" && C.isNew(r, today))); });
    }
    function paint() {
      Array.prototype.forEach.call(chips.children, function (b) { var on = b.getAttribute("data-f") === st.f; b.classList.toggle("on", on); b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1; });
      var rs = shown(); tbl.textContent = "";
      tbl.appendChild(el("div", { class: "adm-head" }, [el("span", { text: "Capability" }), el("span", { text: "Dashboard" }), el("span", { text: "Slides" }), el("span", { text: "Data Factory" })]));
      C.groups().forEach(function (g) {
        var mine = rs.filter(function (r) { return r.group === g.id; }); if (!mine.length) return;
        tbl.appendChild(el("h3", { class: "adm-grp", translate: "no", text: g.words[admLang()] || g.words.en }));
        mine.forEach(function (r) {
          var w = admWords(r), nm = el("span", { class: "adm-nm", translate: "no", text: w.name });
          var what = el("span", { class: "adm-what" }, [el("span", { class: "adm-ic" }, [icon(r.icon)]), el("span", { class: "adm-tx" }, [el("span", { class: "adm-nl" }, [nm, C.isNew(r, today) ? el("span", { class: "adm-new", text: "New" }) : null]), el("small", { class: "adm-ds", translate: "no", text: w.line })])]);
          tbl.appendChild(el("div", { class: "adm-row", "data-row": r.id, role: "group", "aria-label": w.name }, [what, cell(r, SURF[0]), cell(r, SURF[1]), cell(r, SURF[2])]));
        });
      });
      if (!rs.length) tbl.appendChild(el("p", { class: "adm-none", id: "adm-none", text: st.f === "new" && !st.q ? "Nothing new: a capability added later shows here by itself." : "No capability matches." }));
    }
    function turn(r, s, on) {
      var next = PORTAL.brand.admin.set(C.set(sw(), r.id, s[0], on)), nm = admWords(r).name;
      if (!next) { say("This browser could not keep it. Nothing was changed."); paint(); return; }
      var W = { slides: ["{1} is on for slides: ready to use now.", "{1} is off for slides. What was made with it is kept."], dashboards: ["{1} is on for dashboards: ready to use now.", "{1} is off for dashboards. What was made with it is kept."], data: ["{1} is on for the Data Factory: ready to use now.", "{1} is off for the Data Factory. What was made with it is kept."] };
      var said = PORTAL.shell.lang.t(W[s[0]][on ? 0 : 1]).replace("{1}", nm);
      try { document.dispatchEvent(new CustomEvent("portal:core", { detail: { id: r.id, surface: s[0], on: !!on } })); } catch (e) {}      // first: what stands open makes its rail and its cards again
      live.setAttribute("translate", "no"); live.textContent = said; say(said);
      wrote("Admin Control: " + r.words.en.name + (on ? " on" : " off") + " for " + (s[0] === "data" ? "the Data Factory" : s[0]));
      if (shared.on && typeof thSend === "function") { clearTimeout(ADM_SEND); ADM_SEND = setTimeout(function () { thSend().then(null, function (e) { say(e && e.message || "The shared store could not be reached."); }); }, 1500); }
      paint(); var f = document.getElementById("adm-" + r.id + "-" + s[3]); if (f) f.focus({ preventScroll: true });
    }
    find.addEventListener("input", function () { st.q = find.value; paint(); });
    // each switch is kept as it is turned (observation 457): nothing to confirm, so its × alone
    card("Admin Control", [el("p", { text: "Choose where each capability can be used. Each one works the same way everywhere and sits in the same place. Turn it on and it is there at once." }), el("div", { class: "adm-box" }, [
      el("div", { class: "adm-tools" }, [find, chips]), tbl, live])], null, { id: "adm-card", cls: "adm-card", x: "adm-close", full: { key: "admin", id: "adm-full" }, closed: function () { if (gear) gear.focus(); } });
    paint(); find.focus({ preventScroll: true });
  }
  PORTAL.shell.admin = { open: adminOpen, can: admCan };
