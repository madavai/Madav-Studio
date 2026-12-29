    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: noteCan, noteSec
    uses head.js: coreOn, E, edit, el, IC, O_DASH, objOf, P, T
    uses screen.js: say
    uses stepparts.js: ptAt, ptNode
    uses panel.js: paintPanel
    uses dashpanel.js: dFresh
    */
    // ---- callouts on data points (plan step Y2; the owner's observation 95, idea E, placed in the chosen chart's card; observation 158:
    // "Hide, come back"). A chart chosen, on a slide of one's own or a dashboard, shows the card "Callouts": "Add a callout", then a click
    // on one of its points (a column, a month, a slice: a mark that says its part, `data-mb`, named by the canvas's one rule) pins a note
    // there; each note is one line of the card, its words typed in place (empty, it goes). What is kept is the chart's `co` (a slide's thing
    // through `edit`, a tile's through O_DASH.api.notesPut), cleaned by PORTAL.callouts; drawn by its `lay` wherever the chart stands. One
    // code for a slide and a dashboard; the core engine's row `notes` switches it. State on E alone (`E.coArm`, `E.coH`).
    function noteCan() { return !!P.callouts && coreOn("notes"); }
    function noteOf(id) { if (E.dash) { try { return O_DASH.api.notesOf(id) || []; } catch (e) { return []; } } var q = objOf(id); return q && Array.isArray(q.co) ? JSON.parse(JSON.stringify(q.co)) : []; }
    function notePut(id, co, said, burst) {
      var c = P.callouts.clean(co);
      var rows0 = noteOf(id).length;
      if (E.dash) { try { O_DASH.api.notesPut(id, c, ""); } catch (e) {} dFresh(); }
      else { var q = objOf(id); if (!q) return; edit(function () { if (c) q.co = c; else delete q.co; E.changed = true; }, { burst: !!burst }); }
      if ((c ? c.length : 0) !== rows0) E.panelKind = "";              // a line more or less: the card is made again
      paintPanel();
      if (said) say(said);
    }
    function noteOff() { if (E.coH) { document.removeEventListener("pointerdown", E.coH, true); document.removeEventListener("click", E.coK, true); } E.coH = null; E.coK = null; E.coArm = null; }
    function noteArm(id) {
      if (!noteCan()) return; noteOff();
      if (noteOf(id).length >= P.callouts.LIM.n) { say("This chart has six notes, the most it holds."); return; }
      E.coArm = { id: id }; say("Click a column, a month or a slice of the chart", { ms: 9000 });
      E.coH = function (e) { notePress(e); }; E.coK = function (e) { if (E.coEat) { E.coEat = 0; e.preventDefault(); e.stopPropagation(); } };      // the click after the press is the note's, never the chart's filter
      document.addEventListener("pointerdown", E.coH, true); document.addEventListener("click", E.coK, true);
    }
    function notePress(e) {
      var A = E.coArm; if (!A) return; var n = ptNode(A.id), r = n ? n.getBoundingClientRect() : null;
      if (!r || e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom || (E.pane && E.pane.contains(e.target))) { noteOff(); return; }      // a press anywhere but on the chart lets it go (the editing screen's layer lies over the drawing: where, not what)
      e.preventDefault(); e.stopPropagation(); E.coEat = 1;
      var nm = ptAt(A.id, e); if (!nm) { say("That is no point of this chart: click one of its columns, months or slices."); return; }
      var id = A.id, co = noteOf(id).filter(function (c) { return c.p !== nm; }); co.push({ p: nm, t: T("A note") });
      document.removeEventListener("pointerdown", E.coH, true); E.coH = null; E.coArm = null; setTimeout(function () { if (E.coK) document.removeEventListener("click", E.coK, true); E.coK = null; E.coEat = 0; }, 400);
      notePut(id, co, "A note is pinned there: type its words in the card.");
      setTimeout(function () { var f = Array.prototype.filter.call(document.querySelectorAll("#ed-pane input[data-co-in]"), function (x) { return x.getAttribute("data-co-in") === nm; })[0]; if (f) { f.focus(); f.select(); } }, 350);
    }
    // the card: Add a callout, then a line a note, its point's name and its words
    function noteSec(id) {
      if (!P.callouts || !id) return null; var co = noteOf(id);
      var rows = [{ ctl: "button", key: "co.add", label: "Callouts", id: "ed-co-add", icon: IC.plus, words: "Add a callout", act: function () { noteArm(id); } }];
      co.forEach(function (c, i) {
        rows.push({ ctl: "custom", key: "co." + i, label: c.p, wide: true, say: false, make: function () {
          var f = el("input", { type: "text", class: "pn-in ed-co-in", id: "ed-co-" + i, "data-co-in": c.p, maxlength: String(P.callouts.LIM.t), "aria-label": c.p, placeholder: T("Empty, the note goes"), translate: "no", autocomplete: "off" });
          f.value = c.t.replace(/\n/g, " ");
          f.addEventListener("keydown", function (e) { e.stopPropagation(); if (e.key === "Enter") { e.preventDefault(); f.blur(); } });
          f.addEventListener("change", function () { var now = noteOf(id), v = f.value.trim(), k = -1; now.forEach(function (x, j) { if (x.p === c.p) k = j; }); if (k < 0) return; if (v) now[k].t = v; else now.splice(k, 1); notePut(id, now, "", true); });
          return f; } });
      });
      return { id: "notes", title: "Callouts", summary: function () { return co.length ? String(co.length) : ""; }, rows: rows };
    }
