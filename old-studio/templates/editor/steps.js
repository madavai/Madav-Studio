    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: act, away, chipAt, chipPress, clickSec, enterNow, enterOf, enterPut, enterRows, goList, inStep, MENU, menu, menuAt, menuOpen, menuShut,
      nameEnd, namePlace, nameStart, onGet, onKey, onNow, onPut, onTidy, outer, pointsRow, showsRow, showsSec, SIDE_W, stepAt, stepById, stepChosen,
      stepColour, stepCtxGet, stepCtxSet, stepDrop, stepEdit, stepGroup, stepHold, stepIds, stepMk, stepNo, stepObj, steppable, stepSig, stepThings,
      stepToggle, stripObj, stripOwn, tileSteps, trigable, trigDrop, trigEnd, trigMark, trigTo, trigToggle
    uses head.js: C, chosen, colon, colourDef, copy, coreOn, cv, E, edit, el, ffOf, FROM_FILE, fromFile, glyph, handKeep, IC, icon, JOINED, keep, KIC,
      lockNow, look, LOOKK, MAXK, MAXW, NAMES, O_DASH, objOf, ON_KS, P, pal, partChanged, pushUndo, PX, r2, RCP, redo, refresh, sameAs, snap, T, TOKN,
      undo, VERBS
    uses screen.js: ctxNow, say, sayOwn, stripItems, stripKey, unsay
    uses dash.js: dashAct, dashMates, dashMove, dashSay
    uses insert.js: ffEnd, formGal, galAt, handSet, isLine, joined, mergeCan, mergeGal, ptsCan, ptsEnd, ptsKey, ptsStart, toolSet
    uses drawing.js: bbox, drawAll, drawOver, isPlace, nameOf, snapIn
    uses gestures.js: choose, chooseAll, clampMove, focusSel, inSlide, least, members
    uses typing.js: alignTo, brush, brushSet, canType, cropEnd, spread, typeEnd, typeStart, wordsHand
    uses tables.js: tbKey, tbLay, tbMenu, tbRowsH, tbSel, tbSized
    uses appear.js: apLand, apSteps, apTidy
    uses stepsby.js: sbByOn, sbByPut, sbByRows, sbBySet, sbByText
    uses steptime.js: stTPaceRows, stTWaitRows
    uses forks.js: fkSec
    uses timeline.js: tlRow
    uses stepparts.js: ptRow
    uses spotstep.js: spGet, spOn, spPut, spSec, spSeedAll
    uses camstep.js: cmGet, cmOn, cmPut, cmSec
    uses motion.js: moEdit, moOne, tileQ
    uses recipes.js: rcAddMenu, rcCan, rcLine, rcNow, rcRows
    uses looks.js: looksSec, stepLookSec
    uses sketch.js: skDrop, skMake
    uses ends.js: partBack
    uses layoutcard.js: placeGo
    uses sections.js: onOv
    uses panel.js: colourEdit, fontList, fontStack, isHead, paintHead, sizeSec, tokName, tokOf
    uses dashpanel.js: dAbout, dashPanel, dColourDef, dFresh, dSteps
    uses dashmany.js: dMany, dmSay
    uses dashtable.js: dtEnd, dtKeys
    uses pastein.js: barHas, clipOut, pasteHas, pasteMenu, pasteWait
    uses leads.js: slideKey
    uses files.js: arrangeSec, pagesList
    */
    // ---- what is done to the things chosen (the keys, the right-click's menu): cut, copy, paste, duplicate, order, group, remove
    // ---- steps on a slide (plan step S14b; the owner's observation 25: "one section is linked to the other section, where it makes an
    // animation. Very intuitive ... I want this capability for the user when creating new slides"). The slide's one step strip: its steps
    // named by typing over their chips (a double click or Enter; Tab to the next, past the last a new one; Escape gives the name back; one
    // Undo a naming), a step taken in hand by a click on its chip while the strip is chosen (the slide shows that step: what the canvas's one
    // rule says, PORTAL.canvas.step, laid on the drawing by stepShow; a thing that would be hidden stays faint, to be clicked), and the
    // things put in it or taken out by a click (a group as one), one Undo each; the chip again, Escape or a press beside the slide's things
    // puts the step down. A thing's own panel says the steps it shows in (Shows in); the strip's panel names, adds and removes them
    // ---- one code for a slide's steps and a dashboard's (plan step AF-B; the owner's observations 249, 250 and 274: "the codebase, the
    // way the solution is rendered on the screen, and the controls should be unified"). Everything below is made for the strip and the
    // things of the place in hand, asked through this one adapter: on a slide the strip is a thing of the slide and its things are the
    // slide's; on a dashboard the engine hands its strip as a thing and its tiles as things with what they keep of the steps (`shows`,
    // `se`, `pk`; O_DASH.api.stepThings, read once a change of the dashboard: `dFresh`), and what a maker changed on them is kept
    // through the engine's one doorway (`stepsPut`: made safe by the dashboard's own rule of values, one step of its Undo). So a card,
    // a row, a change and a rule of the steps is written once; a maker asks what a thing is (`q.tile`), never the surface.
    //   tileSteps()     the dashboard's strip and tiles as things ({ strip, things }); null on a slide
    //   stripObj()      the strip; stepThings() the things that can show in its steps; stepObj(id) one of them; stepGroup(id) it with
    //                   its group; stepChosen() the things chosen (a dashboard: the tile chosen)
    //   stepHand()      the step in hand (a dashboard: the step its page shows, else the one whose card stands open); stepHold(id)
    //   stepEdit(fn, o) a change kept where the strip lives; stepDef() the colour a step wears with none of its own
    function tileSteps() {
      if (!E.dash) return null;
      if (!E.dSt) {
        var r = null; try { r = O_DASH.api.stepThings(); } catch (e) { r = null; } r = r && Array.isArray(r.things) ? r : { strip: null, things: [] };
        // the tile chosen is one thing for every maker (`tileQ`, editor/motion.js): it carries what it keeps of the steps too
        var me = tileQ(); if (me) r.things = r.things.map(function (x) { if (x.id !== me.id) return x; ["shows", "se", "pk"].forEach(function (k) { if (x[k]) me[k] = x[k]; else delete me[k]; }); return me; });
        E.dSt = r;
      }
      return E.dSt;
    }
    function stripObj() { var D = tileSteps(); return D ? D.strip : (cv().objs || []).filter(function (q) { return q.k === "steps" && !C.stepsHid(q); })[0] || null; }      // (a slide with no strip: its things' rows keep their steps out of sight, `apList`, step PS1)
    function stepThings() { var D = tileSteps(); return D ? D.things : cv().objs || []; }
    function stepObj(id) { return tileSteps() ? stepThings().filter(function (x) { return x.id === id; })[0] || null : objOf(id); }
    function stepGroup(id) { return (tileSteps() ? [id] : members(id)).map(stepObj).filter(Boolean); }
    function stepChosen() { if (!tileSteps()) return chosen(); var id = ""; try { id = O_DASH.api.sel(); } catch (e) { id = ""; } var q = id ? stepObj(id) : null; return q ? [q] : []; }
    function stepHand() { var D = tileSteps(); if (!D) return E.stepIn || ""; var at = ""; try { at = (O_DASH.api.steps() || {}).at || ""; } catch (e) { at = ""; } var ids = stepIds(); return ids.indexOf(at) >= 0 ? at : ids.indexOf(E.dStepIn) >= 0 ? E.dStepIn : ""; }
    function stepHold(id) {
      if (tileSteps()) { E.dStepIn = id || ""; try { O_DASH.api.stepGo(id || null); } catch (e) {} dPickOn(); if (E.panel) E.panel.paint(); return; }
      if (E.stepIn !== (id || "")) { E.stepIn = id || ""; drawAll(); paintHead(chosen()); } if (E.panel) E.panel.paint();
    }
    function stepEdit(fn, o) {
      var D = tileSteps(); if (!D) return edit(fn, o);
      fn(); var tiles = {}, ok = false; D.things.forEach(function (x) { tiles[x.id] = { shows: x.shows || null, se: x.se || null, pk: x.pk || null }; });
      try { ok = O_DASH.api.stepsPut({ strip: D.gone ? null : D.strip, tiles: tiles }, { burst: !!(o && (o.burst || o.held)), said: o && o.said ? T(o.said) : "" }); } catch (e) { ok = false; }
      dFresh(); if (E.panel) E.panel.paint(); return ok;
    }
    function stepDef() { return (tileSteps() ? dColourDef() : colourDef()) || { hex: "", words: "Theme colour" }; }
    function stripSeen(q) { return q.steps.filter(function (x) { return !x.un; }).length; }      // the steps a strip shows (one a row wrote beyond nine is out of sight, step PS1)
    function stepIds() { var s = stripObj(); return s ? s.steps.map(function (x) { return x.id; }) : []; }
    function stepById(id) { var s = stripObj(); return s ? s.steps.filter(function (x) { return x.id === id; })[0] || null : null; }
    function stepNo(id) { return stepIds().indexOf(id) + 1; }
    function stepMk(i) { var s = stripObj(); return C.stepMark(s ? i - s.steps.slice(0, i).filter(function (x) { return x.un; }).length : i, s && s.num); }      // a step's mark on its circle: 2, or B where the strip says A B C (step N16)
    function stepWord(st, i) { return st && st.name ? st.name : T("Step " + stepMk(i)); }      // a step's name, or "Step 2" in the language in use
    function steppable(q) { return !!q && E.mode === "slide" && !E.hero && q.of !== "theme" && q.k !== "steps" && (!!q.tile || !tileSteps()); }      // what can show in a step: the own things of the place that holds the strip (a slide's; a dashboard's tiles, never what stands inside one)
    function inStep(q, id) { return stepGroup(q.id).some(function (x) { return (x.shows || []).indexOf(id) >= 0; }); }      // a group shows where any of its members shows
    // a chip of the strip under the pointer (its step's id and place), or its Play button, as the slide's drawing lays them out
    function chipAt(id, e) {
      var sr = E.host.shadowRoot, n = sr ? sr.querySelector('[data-cv="' + id + '"]') : null, hit = null; if (!n) return null;
      Array.prototype.forEach.call(n.querySelectorAll(".cv-chip,.cv-play"), function (c, i) {
        var r = c.getBoundingClientRect(); if (hit || e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
        hit = c.classList.contains("cv-play") ? { play: true } : { id: c.getAttribute("data-step"), i: stepIds().indexOf(c.getAttribute("data-step")) };
      });
      return hit && (hit.play || hit.i >= 0) ? hit : null;
    }
    // a press on a chip of the strip chosen: a click takes its step in hand (the same again puts it down), a double click names it (the
    // step in hand stays as it was before the first click); its Play button plays where the slide is presented
    function chipPress(hit, dbl) {
      if (hit.play) { say("The flow plays when the slide is presented: Preview shows it."); focusSel(); return; }
      if (dbl) { E.stepIn = E.stepWas || ""; drawAll(); paintHead(chosen()); nameStart(hit.i); return; }
      E.stepWas = E.stepIn || ""; stepTake(hit.id);
    }
    function stepTake(id) {
      E.stepIn = E.stepIn === id ? "" : id; drawAll(); paintHead(chosen()); if (E.panel) E.panel.paint(); focusSel();
      if (E.stepIn) sayOwn(colon(T("Step " + stepMk(stepNo(id) - 1)), T("click a thing to put it in this step or take it out")), { ms: 4200 });
    }
    function stepDrop() { if (!E.stepIn) return; E.stepIn = ""; drawAll(); if (E.panel) { paintHead(chosen()); E.panel.paint(); } }
    // a thing pressed while a step is in hand: in that step or out of it, with its whole group, one step of Undo
    function stepToggle(id) {
      var q = objOf(id), at = E.stepIn; if (!q || !at) return;
      if (q.k === "steps") return;
      var sb0 = stripObj(); if (sb0 && sb0.by && sbByOn(sb0.by)) { say(sb0.by === "say" ? "These steps follow the script: name the thing in a sentence, or choose By hand." : sb0.by === "months" ? "These steps follow the chart's months, or choose By hand." : "These steps follow the arrows: join the things with lines, or choose By hand."); return; }      // (plan steps TD2, TD5)
      if (!steppable(q)) { say(q.of === "theme" ? "A part of the theme shows on every step." : "This shows on every step."); return; }
      var on = !inStep(q, at), mem = members(id).map(objOf).filter(Boolean), order = stepIds();
      edit(function () { mem.forEach(function (x) { var sh = (x.shows || []).filter(function (s) { return s !== at; }); if (on) sh.push(at); sh = order.filter(function (s) { return sh.indexOf(s) >= 0; }); if (sh.length) x.shows = sh; else delete x.shows; }); E.changed = true; });
      say(on ? "Put in this step." : "Taken out of this step.");
    }
    // a dashboard's step being built (observation 347): while a step is in hand the dashboard stands still and each tile shows a box; a
    // press on a tile puts it in that step or takes it out, by the same rule as a thing on a slide (SC-E's guard first: steps that follow
    // the script or the arrows only say why); the step put down (its circle again, Escape) or the screen closed, the tiles are as before
    function dPickOn() {
      if (E.dStepIn && E.dPick && E.dt) dtEnd();
      if (!E.dStepIn) E.dPick = false; var on = !!(E.dStepIn && E.dPick);      // only a step picked by its circle: a name typed in its field does not still the dashboard
      try { O_DASH.api.pick(on ? E.dStepIn : null, dStepPick); } catch (e) {}
      if (on) sayOwn(colon(T("Step " + stepMk(stepNo(E.dStepIn) - 1)), T("click a tile to put it in this step or take it out")), { ms: 4200 });
    }
    function dStepPick(id) {
      var at = E.dStepIn; if (!at || stepIds().indexOf(at) < 0) return;
      var sb0 = stripObj(); if (sb0 && sb0.by && sbByOn(sb0.by)) { say(sb0.by === "say" ? "These steps follow the script: name the thing in a sentence, or choose By hand." : "These steps follow the arrows: join the things with lines, or choose By hand."); return; }
      var q = stepObj(id); if (!q) return;
      var on = (q.shows || []).indexOf(at) < 0, order = stepIds();
      stepEdit(function () { var sh = (q.shows || []).filter(function (x) { return x !== at; }); if (on) sh.push(at); sh = order.filter(function (x) { return sh.indexOf(x) >= 0; }); if (sh.length) q.shows = sh; else delete q.shows; }, { said: on ? "Put in this step." : "Taken out of this step." });
      try { O_DASH.api.pick(E.dStepIn && E.dPick ? E.dStepIn : null, dStepPick); } catch (e) {}
    }
    // a step added at the end of the strip (nine at the most), its name typed at once where `name`
    function stepAdd(name) {
      var q = stripObj(); if (!q) return;
      if (stripSeen(q) >= C.LIMITS.steps) { say("A strip holds up to 9 steps."); return; }
      var nid = C.stepId(stepIds()), n = q.steps.length;
      stepEdit(function () { q.steps.push({ id: nid }); E.changed = true; });
      if (name) nameStart(n); else say("Step " + stepMk(n) + " added.");
    }
    // a step removed (one stays): every thing's place in it goes with it, in the same step of Undo
    function stepRemove(i) {
      var q = stripObj(); if (!q || !q.steps[i]) return;
      if (q.steps.length <= 1) { say("A strip keeps one step at least: remove the strip itself to take them all away."); return; }
      var gone = q.steps[i].id;
      stepEdit(function () { q.steps.splice(i, 1); stepThings().forEach(function (x) { if (!x.shows) return; x.shows = x.shows.filter(function (s) { return s !== gone; }); if (!x.shows.length) delete x.shows; }); E.changed = true; });
      if (E.stepIn === gone) E.stepIn = ""; if (E.dStepIn === gone) E.dStepIn = "";
      if (E.naming && E.naming.id === gone) nameEnd(false);
    }
    // ---- a step's name typed over its chip (a field of the screen's own, over the slide where the chip stands)
    function nameStart(i) {
      var q = stripObj(); if (!q || !q.steps[i]) return;
      if (E.typing) typeEnd(); if (E.crop) cropEnd(); menuShut(); nameEnd(true);
      if (!(E.sel.length === 1 && E.sel[0] === q.id)) choose([q.id]);
      var st = q.steps[i];
      E.naming = { id: st.id, i: i, was: st.name || "", before: snap(), f: null };
      // by the one rule of naming in place (step EN4), laid over the chip; the chip and the panel show the words as they are typed
      E.naming.f = P.inplace.edit(E.layer.firstChild, { over: E.layer, was: st.name || "", max: C.LIMITS.step, cls: "ed-stname", id: "ed-stname", hint: T("Step " + stepMk(i)), label: colon(T("Name of step"), stepMk(i)),
        live: function (v) {
          var N = E.naming; if (!N) return;
          edit(function () { var s = stepById(N.id); if (!s) return; if (v) s.name = v; else delete s.name; E.changed = true; }, { held: true, quiet: true });
          if (E.panel) E.panel.paint(); namePlace();
        },
        keep: function () { return true; }, empty: function () { say("A step keeps its name: empty its field in the panel to take it off."); },
        done: function (kept, key) { nameDone(kept); if (key) focusSel(); },
        tab: function (back) {
          var n = (stripObj() || { steps: [] }).steps.length;
          if (back) { if (i > 0) nameStart(i - 1); else focusSel(); return; }
          if (i + 1 < n) nameStart(i + 1); else if (n < C.LIMITS.steps) stepAdd(true); else { say("A strip holds up to 9 steps."); focusSel(); }
        } });
      namePlace();
    }
    function namePlace() {                                            // the field over the chip, as large as it (wider where its words need it)
      var N = E.naming; if (!N) return; var q = stripObj(), sr = E.host.shadowRoot, c = q && sr ? sr.querySelector('[data-cv="' + q.id + '"] .cv-chip[data-step="' + N.id + '"]') : null;
      if (!c) { nameEnd(true); return; }
      var r = c.getBoundingClientRect(), s = N.f.style, fs = (parseFloat(getComputedStyle(c).fontSize) || 14) * E.ppi / PX;      // the chip's words as large as the slide is drawn
      s.left = Math.round(r.left) + "px"; s.top = Math.round(r.top) + "px"; s.width = Math.round(Math.max(r.width, 140)) + "px"; s.height = Math.round(Math.max(r.height, 28)) + "px"; s.fontSize = Math.max(12, Math.min(18, fs)) + "px";
    }
    function nameEnd(keepIt) { if (E.naming && E.naming.f) E.naming.f._end(keepIt); }
    function nameDone(kept) {
      var N = E.naming; if (!N) return; E.naming = null;
      var s = stepById(N.id);
      if (!kept && s && (s.name || "") !== N.was) { if (N.was) s.name = N.was; else delete s.name; refresh({ quiet: true }); keep(); }      // Escape, or an empty name: the name as it was
      if (!sameAs(N.before, snap())) { pushUndo(N.before); E.changed = true; }      // one step of Undo a naming
      if (E.panel) E.panel.paint();
    }
    // the strip's panel: its steps (each its name in a field and a cross that removes it; a + in the head adds one), what the things
    // outside the step chosen do, the flow played by itself, its size and place, its order
    function stepRow(i) {
      return { ctl: "custom", key: "stn." + i, label: "Step " + stepMk(i), make: function (ctx, paint) {
        // its colour circle in the room before its name (step N16, observation 88): the step's own colour, else the default; a click
        // takes the step in hand, and its colour card below says and changes it
        var cc = el("button", { type: "button", class: "ed-stc", id: "ed-stc-" + i });
        cc.addEventListener("click", function () { var q = stripObj(), s = q ? q.steps[i] : null; if (!s) return; if (tileSteps() && E.dStepIn === s.id && E.dPick) { E.dPick = false; stepHold(""); return; } E.dPick = !!tileSteps(); stepHold(s.id); var pk = E.panel && E.panel.el.querySelector("#ed-sp-c"); if (pk) pk.focus({ preventScroll: false }); });
        var f = el("input", { type: "text", class: "pn-in", id: "ed-stn-" + i, maxlength: String(C.LIMITS.step), spellcheck: "false", translate: "no", autocomplete: "off" }), x = el("button", { type: "button", class: "ib ed-stx", id: "ed-stx-" + i }, [icon(IC.x)]);
        f.setAttribute("aria-label", colon(T("Name of step"), stepMk(i))); f.placeholder = T("No name yet"); x.title = T("Remove this step"); x.setAttribute("aria-label", colon(T("Remove this step"), String(i + 1)));
        f.addEventListener("input", function () { var q = stripObj(), s = q ? q.steps[i] : null; if (!s) return; var v = f.value.replace(/\s+/g, " ").slice(0, C.LIMITS.step).trim(); stepEdit(function () { if (v) s.name = v; else delete s.name; E.changed = true; }, { burst: true, quiet: true }); });
        f.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); f.blur(); } });
        f.addEventListener("focus", function () { var q = stripObj(); if (q && q.steps[i] && stepHand() !== q.steps[i].id) stepHold(q.steps[i].id); });      // the step whose name is typed shows on the slide
        x.addEventListener("click", function () { stepRemove(i); });
        paint(function () {
          var q = stripObj(), s = q ? q.steps[i] : null; if (document.activeElement !== f) f.value = s && s.name || ""; x.disabled = !q || q.steps.length <= 1;
          var c = stepColour(i), w = colon(T(c.own ? "Its own colour" : c.words), c.hex);
          cc.style.setProperty("--c", c.hex); cc.classList.toggle("on", !!s && stepHand() === s.id); cc.title = colon(T("Step " + stepMk(i)), w); cc.setAttribute("aria-label", colon(T("Colour of step"), stepMk(i)) + " · " + w);
        });
        return el("span", { class: "ed-strow" }, [cc, f, x]);
      } };
    }
    // a step's colour as its circle wears it (step N16): its own, else the default of the one rule (PORTAL.colour.def: the theme's
    // colour of the slide, the app's where the slide wears no theme)
    function stepColour(i) {
      var q = stripObj(), s = q ? q.steps[i] : null, d = stepDef(), own = s && s.c ? C.ink(s.c, pal()) : "";
      return own ? { hex: own, words: tokName(s.c), own: true } : { hex: d.hex, words: d.words, own: false };
    }
    function stepAt() { var ids = stepIds(), k = ids.indexOf(stepHand()); return k >= 0 ? k : 0; }      // the step whose colour the card says: the one in hand, else the first
    function stripOwn(list) {
      var q = list[0], theme7 = function () { var P0 = pal(); return TOKN.slice(0, 7).filter(function (t) { return P0[t[0]]; }).map(function (t) { return [P0[t[0]], t[1]]; }); };
      var chg = function (t) { return function () { return el("span", { class: "ed-chg", text: t }); }; };
      return [
        // (a dashboard's strip is no thing of a page that Delete takes away: its card removes it, and a tile is put in a step in its own panel)
        { id: "steps", title: "Steps", note: q.tile ? "Choose a tile, then put it in a step in its panel. Walking the steps lights each step's tiles." : "A click on a chip on the slide takes its step in hand: then a click on a thing puts it in that step or takes it out.", rows: q.steps.map(function (s, i) { return s.un ? null : stepRow(i); }).filter(Boolean).concat(sbByRows(), [      // the steps from the script or the arrows (plan steps TD2, TD5)
            { ctl: "seg", tiles: true, key: "sp.num", label: "Numbering", id: "ed-sp-num", opts: [["123", "Figures", chg("1 2 3"), "1 2 3"], ["abc", "Letters", chg("A B C"), "A B C"]] },
            tlRow("ed-sp-tl"),
            coreOn("rec") ? { ctl: "button", key: "sp.rec", label: "Walkthrough", id: "ed-sp-rec", icon: function () { return E.walk ? ["M7 7h10v10H7z"] : ["M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10z"]; }, words: function () { return E.walk ? T("Stop recording") : T("Record a walkthrough"); }, hint: T("Your clicks become steps: a filter, a tile chosen, a tab opened"), act: function () { recGo(); } } : null,
            q.tile ? { ctl: "button", key: "sp.drop", label: "The strip", id: "ed-sp-drop", icon: C.IC.remove, words: "Remove the steps", act: function () { var D = tileSteps(); if (!D) return; stepEdit(function () { D.gone = true; }, { said: "The steps were removed. Every tile stays on the dashboard." }); dashSay(true); } } : null].filter(Boolean)),
          add: { words: "Add a step", act: function () { stepAdd(false); }, off: function () { var x = stripObj(); return !x || x.steps.length >= C.LIMITS.steps; } } },
        { id: "stepc", title: function () { return T("Step " + stepMk(stepAt()) + "'s colour"); }, summary: function () { var c = stepColour(stepAt()); return T(c.words); },
          rows: [{ ctl: "colour", key: "sp.c", label: "Colour", id: "ed-sp-c", theme: q.tile ? null : theme7, def: function () { var d = stepColour(-1); return { hex: d.hex, words: d.words }; },
            show: function () { var c = stepColour(stepAt()); return { hex: c.hex, words: c.words }; } }] },
        stepLookSec(), looksSec(),
        { id: "stfont", title: "Typography", rows: [
          { ctl: "font", key: "sp.font", label: "Family", id: "ed-sp-font", list: fontList, stack: fontStack },
          q.tile ? { ctl: "num", key: "sp.pt", label: "Size", unit: "pt", min: C.STEP_PT[0], max: C.STEP_PT[1], step: 1, dec: 1, id: "ed-sp-pt", place: "Auto", start: 9.5, none: true }      // a dashboard's strip has no height of its own to size its words by: none said, the page's
            : { ctl: "num", key: "sp.pt", label: "Size", unit: "pt", min: C.STEP_PT[0], max: C.STEP_PT[1], step: 1, dec: 1, id: "ed-sp-pt" }] },
        { id: "out", title: "Outside the step", rows: [{ ctl: "seg", key: "sp.out", label: "The others", id: "ed-sp-out", only: true, opts: [["dim", "Dimmed", IC.sdim], ["hide", "Hidden", IC.shide], ["stay", "As they are", IC.sstay],
          ["trail", "Trail", ["M3 12h3", "M9 12h2.5", "M14 12h2", "M19 9v6"]], ["build", "Build up", ["M4 19h16", "M6 15h12", "M8 11h8", "M12 4v4"]], ["spot", "Spotlight", ["M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8z", "M4 4l3 3", "M20 4l-3 3", "M4 20l3-3", "M20 20l-3-3"]]].filter(function (o) { return o[0] !== "spot" || coreOn("spot") || (stripObj() || {}).out === "spot"; }), short: { build: "Build up\u2060" } }] },      // Spotlight (plan step ST7); offered where the core engine's table allows it (plan step OL0), and kept lit on a strip that has it
        spOn() ? spSec() : null, cmOn() ? cmSec() : null,      // the camera (plan steps FX1, F1)
             // (a dashboard's pane is made again when Spotlight is chosen or left: `dStepSig`, plan step AF-B3)       // Trail and Build up (plan step ST4)
        // the step in hand's own seconds and its note for the presenter (plan step ST4; the owner's observation 174, "S6 a step's own pace and a note for the presenter")
        { id: "stepp", title: function () { return T("Step " + stepMk(stepAt()) + "'s pace and note"); }, summary: function () { var x = stripObj(), st = x ? x.steps[stepAt()] : null; return st && st.s ? st.s + " s" : T("As the strip"); },
          rows: [{ ctl: "num", key: "sp.ss", label: "Seconds", unit: "s", min: C.STEP_S[0], max: C.STEP_S[1], step: 0.5, dec: 1, id: "ed-sp-ss" },
            { ctl: "text", key: "sp.nt", label: "Note", id: "ed-sp-nt", max: C.STEP_NT, place: function () { return T("What you will say on this step"); } }].concat(stTWaitRows()) },      // a step that waits for a guess (plan step ST9)
        vwSec(),      // the view the step in hand shows (plan step Y6)
        fkSec(),      // the step in hand's path: its choices, where it goes after, the map, its condition (plan steps FX3, FX4)
        { id: "within", title: "Inside a step", rows: [{ ctl: "seg", tiles: true, cols: 3, key: "sp.tm", label: "Its things come", id: "ed-sp-tm", say: false, opts: [["", "Together", glyph("≡"), "Together: each after its own wait"], ["after", "One after another", glyph("⋱"), "One after another: each once the one before has come in"], ["lap", "Overlapping", glyph("≋"), "Overlapping: each a little after the one before"]], short: { lap: "Overlapping\u2060" } }] },
        { id: "flow", title: "Play the flow", rows: [{ ctl: "switch", key: "sp.play", words: q.tile ? "By itself, once the dashboard is read" : "By itself, once the slide is in", id: "ed-sp-play" },
          { ctl: "slider", key: "sp.s", label: "Each step", id: "ed-sp-s", min: 1, max: 10, step: 0.5, unit: "s", dec: 1, when: function () { var x = stripObj(); return !!(x && x.play); } }].concat(stTPaceRows(), scRows(q)) },      // record my pace (plan step ST8)
        q.tile ? null : sizeSec(list), q.tile ? null : arrangeSec(list)].filter(Boolean);      // a slide's strip stands on its page: its size, its place, its order
    }
    // ---- a step that changes the view (plan step Y6; the owner's observation 95, idea D: "a saved view or month per step, the charts
    // animating"): the card "Step n's view" of the strip, one for a slide and a dashboard; what it keeps is the step's `vw` (the canvas's
    // `stepView`). "Take the filters as they stand": a dashboard's page filters as they stand now (the page's own bar, a month among them),
    // a slide's page filters (the bar above the slide). "Saved view": on a dashboard, one of its saved views, whose filters the step puts
    // on (a dashboard's views travel with it; a slide's are this browser's, so a slide's step keeps filters only). Clear takes it off.
    // Walking or playing the steps then draws the charts under each step's view, carried from the state before (the canvas's `markMorph`)
    // told by scrolling (plan rows ST6 and F10; the owner's observation 174, S8, and 163, "a dashboard as a page whose blocks play on
    // scroll"): one switch on the strip, the same on a slide and a dashboard; read (never presented, never here) the place keeps still while
    // the reader scrolls on and the steps follow the scroll (PORTAL.scrolly). Offered where the core engine's row `scrolly` is on; a strip
    // that keeps it shows its switch also when it is off (observation 333: what was made is kept and shown)
    function scRows(q) {
      var x = stripObj(); if (!coreOn("scrolly") && !(x && x.sc)) return [];
      return [{ ctl: "switch", key: "sp.sc", label: "Scroll", words: q.tile ? "Told by scrolling, where the dashboard is read" : "Told by scrolling, where the slide is read", id: "ed-sp-sc" }];
    }
    function vwNow() {
      if (tileSteps()) { var r = null; try { r = O_DASH.api.viewNow(); } catch (e) { r = null; } return r || { f: {}, views: [] }; }
      var pf = cv().pf; return { f: pf && pf.f ? JSON.parse(JSON.stringify(pf.f)) : {}, views: [] };
    }
    function vwStep() { var x = stripObj(); return x ? x.steps[stepAt()] || null : null; }
    function vwSays(vw) {
      if (!vw) return T("As it stands");
      if (vw.v) { var v = vwNow().views.filter(function (x) { return x.id === vw.v; })[0]; if (v) return v.name; }
      var n = 0; Object.keys(vw.f || {}).forEach(function (k) { var g = vw.f[k] || {}; n += ((g.months || []).length ? 1 : 0) + Object.keys(g.F || {}).length; });
      return n ? T(n === 1 ? "1 filter" : n + " filters") : T("As it stands");
    }
    function vwPut(vw, said) {
      var st = vwStep(); if (!st) return; var c = vw ? C.stepView(vw) : null;
      stepEdit(function () { if (c) st.vw = c; else delete st.vw; E.changed = true; }, { said: said });
    }
    function vwSec() {
      if (!C.stepView || !coreOn("stepvw")) return null;
      return { id: "stepvw", title: function () { return T("Step " + stepMk(stepAt()) + "'s view"); }, summary: function () { var st = vwStep(); return vwSays(st && st.vw); },
        note: "Walking the steps puts each step's filters on the charts, and the charts move from one to the next.",
        rows: [
          { ctl: "button", key: "sp.vwtake", label: "Filters", id: "ed-sp-vwtake", icon: ["M4 5h16l-6.2 7.2V18l-3.6 2v-7.8z"], words: "Take them as they stand", hint: T("This step shows the filters as they stand now"),
            act: function () { var n = vwNow(); if (!Object.keys(n.f).length) { say(T("Nothing is filtered yet: choose the filters first, then take them.")); return; } vwPut({ f: n.f }, "Step " + stepMk(stepAt()) + " shows these filters."); } },
          { ctl: "button", key: "sp.vwv", label: "Saved view", id: "ed-sp-vwv", icon: IC.chev, when: function () { return vwNow().views.length > 0; },
            words: function () { var st = vwStep(), vw = st && st.vw, v = vw && vw.v ? vwNow().views.filter(function (x) { return x.id === vw.v; })[0] : null; return v ? v.name : T("Choose a view"); },
            act: function (ctx, b) { var st = vwStep(), cur = st && st.vw ? st.vw.v : "";
              menuAt(vwNow().views.map(function (v) { return { k: "ed-sp-vwv-" + v.id, t: v.name, key: true, raw: true, s: cur === v.id ? "✓" : "", fn: function () { vwPut({ v: v.id }, "Step " + stepMk(stepAt()) + " shows the view “" + v.name + "”."); } }; }), b, { kind: "ed-sp-vwv" }); } },
          { ctl: "button", key: "sp.vwclr", label: "The view", id: "ed-sp-vwclr", icon: C.IC.remove, words: "As it stands", hint: T("This step leaves the filters as they are"), when: function () { var st = vwStep(); return !!(st && st.vw); },
            act: function () { vwPut(null, "Step " + stepMk(stepAt()) + " leaves the filters as they are."); } }] };
    }
    // ---- record a walkthrough (plan step Y7; the owner's observation 95, idea C: "clicks recorded as steps"): one code for a slide and a
    // dashboard on the editing screen. "Record a walkthrough" in the strip's Steps card; then each click that changes what is shown is a
    // step: a filter chosen (the page's bar; a slide's page filters) a step that keeps those filters and lights the charts (a dashboard:
    // the tiles of the tab shown), a thing or a tile chosen a step that lights it under the filters as they stand, a tab opened a step
    // that lights that tab's tiles. Stop (on the top line, or the same button) keeps them as the strip's steps, after the steps it had
    // (its steps that held nothing are let go), nine at most, in one step of Undo. Where a recording is kept and how it is edited (the
    // row's open question, decided by the simplest rule): it IS the document's steps, edited as any step (named, coloured, timed, its
    // view and its things changed in their cards), played back by the one player (the strip's play, Play this dashboard, presenting)
    function recNow() {
      var n = vwNow(), ids = stepChosen().filter(steppable).map(function (x) { return x.id; });
      return { f: n.f || {}, ids: ids, tab: n.tab || "", on: n.on || stepThings().filter(function (x) { return steppable(x) && (x.k === "chart" || x.k === "blk"); }).map(function (x) { return x.id; }) };
    }
    function recSay() { if (!E.walk) return; var n = E.walk.snaps.length; say(T("Recording") + " · " + T(n === 1 ? "1 step" : n + " steps"), { act: { id: "ed-rec-stop", words: "Stop", fn: function () { recGo(); } }, ms: 3600000 }); }
    function recTick() {
      var R = E.walk; if (!R) return; if (E.shut || !stripObj()) { recGo(); return; }
      var n = recNow(), fs = JSON.stringify(n.f), ids = n.ids.join(","), was = R.last, snap = null;
      if (fs !== was.fs) snap = { f: n.f, ids: n.ids.length ? n.ids : n.on };
      else if (n.tab !== was.tab) snap = { f: n.f, ids: n.on };
      else if (ids && ids !== was.ids) snap = { f: n.f, ids: n.ids };
      R.last = { fs: fs, ids: ids, tab: n.tab };
      if (snap && R.snaps.length < C.LIMITS.steps) { R.snaps.push(snap); recSay(); if (E.panel) E.panel.paint(); }
    }
    function recGo() {
      if (!E.walk) {
        if (!stripObj()) return; var n0 = recNow();
        E.walk = { snaps: [], last: { fs: JSON.stringify(n0.f), ids: n0.ids.join(","), tab: n0.tab }, t: setInterval(recTick, 250) };
        recSay(); if (E.panel) E.panel.paint(); return;
      }
      var R = E.walk; clearInterval(R.t); E.walk = null; unsay(); if (E.panel) E.panel.paint();
      if (!R.snaps.length) { say("Nothing was recorded: choose a filter, a tile or a tab while recording."); return; }
      var made = 0;
      stepEdit(function () {
        var q = stripObj(), things = stepThings(), used = function (id) { return things.some(function (x) { return (x.shows || []).indexOf(id) >= 0; }); };
        q.steps = q.steps.filter(function (x) { return x.name || x.vw || x.nt || x.lk || used(x.id); });
        R.snaps.forEach(function (sn) {
          if (q.steps.length >= C.LIMITS.steps) return;
          var id = C.stepId(q.steps.map(function (x) { return x.id; })), st = { id: id }, vw = Object.keys(sn.f).length ? C.stepView({ f: sn.f }) : null; if (vw) st.vw = vw;
          q.steps.push(st); made++;
          sn.ids.forEach(function (tid) { var x = stepObj(tid); if (x && steppable(x)) x.shows = (x.shows || []).filter(function (s0) { return s0 !== id; }).concat([id]); });
        });
        E.changed = true;
      }, { said: made === 1 ? "1 step recorded. Play the steps to replay it." : made + " steps recorded. Play the steps to replay them." });
    }
    // "Shows in": the steps a thing (or every thing chosen) shows in, as numbered buttons each named on hover
    function showsRow() { var s = stripObj(); return { ctl: "flags", key: "st", label: "Shows in", id: "ed-st-in", mine: function (k) { return s.steps.some(function (x) { return x.name && "st." + x.id === k; }); }, opts: s.steps.map(function (x, i) { return x.un ? null : ["st." + x.id, stepWord(x, i), glyph(stepMk(i))]; }).filter(Boolean) }; }
    function pointsRow() { return ptRow(function () { var c0 = stepChosen(); return c0.length === 1 ? c0[0].id : ""; }); }      // what a step points at (plan step ST2)
    function showsSec() {                                             // a dashboard's tile (a slide's thing: `apSec`, editor/appear.js)
      if (!stripObj()) return null;
      return { id: "stepsin", title: "Steps", note: "The steps this tile shows in: walking the steps lights it in these.", rows: [showsRow()].concat(enterRows(), [pointsRow()]) };
    }
    // ---- how a thing comes in on its step and goes out after it (plan step ST1; the owner's observations 174 and 191): values on the
    // thing (`se`), cleaned by the canvas's rule (`enterClean`); the lines stand under "Shows in" once the thing shows in a step
    function ENTER_W() { return { fade: "Fade", fly: "Fly", wipe: "Wipe", zoom: "Zoom", type: "Typewriter", split: "Split", rise: "Rise", draw: "Draw" }; }
    function SIDE_W() { return { l: ["Left", "←"], r: ["Right", "→"], t: ["Top", "↑"], b: ["Bottom", "↓"] }; }
    function enterOf() { return stepChosen().filter(function (x) { return steppable(x) && x.shows && x.shows.length; }); }
    function enterAny() { return stepChosen().filter(function (x) { return steppable(x) && ((x.shows && x.shows.length) || !x.tile); }); }      // a thing of a slide may go though it stands with the slide (step PS1)
    function WAY_IC() { return { fade: "blend", fly: "arrow-right-to-line", wipe: "panel-left", zoom: "maximize-2", type: "type", split: "separator-vertical", rise: "arrow-up-from-line", draw: "pen-line" }; }
    // a way played on its own small picture
    function wayPlay(w, k, b) {
      var n = b.querySelector(".pn-gi svg"), calm = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); if (!w || !n || calm) return;
      var se = {}; se[k] = w; se[k === "in" ? "from" : "to"] = enterNow(k === "in" ? "from" : "to"); C.enterPlay(n, se, k === "out", { d: 0, s: 0.8 }, { box: b.getBoundingClientRect(), base: 1 });
    }
    function enterNow(k) { var x = enterAny()[0], se = x && x.se || {}; return k === "d" ? se.d || 0 : k === "s" ? se.s || C.ENTER_S[2] : k === "from" || k === "to" ? se[k] || "l" : se[k] || ""; }
    function enterPut(k, v, o) {
      var mine = k === "in" || k === "from" ? enterOf() : enterAny(), all = []; if (!mine.length) return;
      mine.forEach(function (x) { stepGroup(x.id).forEach(function (m) { if (all.indexOf(m) < 0) all.push(m); }); });
      stepEdit(function () { all.forEach(function (x) { var se = Object.assign({}, x.se || {}); if (v === "" || v == null) delete se[k]; else se[k] = v; se = C.enterClean(se, x.tile ? "tile" : x.k); if (se) x.se = se; else delete x.se; }); E.changed = true; }, { burst: k === "d" || k === "s", quiet: !!(o && o.live) });      // (a tile takes all eight ways, plan step OL-3)
    }
    function enterRows() {
      var has = function () { return enterOf().length > 0; }, sided = function (k) { return function () { return enterAny().length > 0 && C.ENTER_SIDED.indexOf(enterNow(k)) >= 0; }; }, any = function () { return enterAny().length > 0 && !!(enterNow("in") || enterNow("out")); };
      // the ways as small pictures, each playing under the pointer or with the focus on it (step PS1; the point P71), unfolded under the
      // row that says the way in force: a way none of the things chosen can take is greyed and says why. The Steps window keeps the same
      // ways as its cards
      function pick(k, label) {
        var on = k === "in" ? has : function () { return enterAny().length > 0; }, none = k === "in" ? "At once" : "Stays";
        return [{ ctl: "custom", key: "se." + k, label: label, when: on, make: function (ctx, paint) {
          var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-se-" + k, "aria-expanded": "false", "aria-controls": "ed-ways-" + k }), nm = el("span", { class: "pn-cv ed-trn" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
          b.addEventListener("click", function () { E.ways = E.ways === k ? "" : k; if (E.panel) E.panel.paint(); });
          paint(function () { var w = enterNow(k); nm.textContent = T(w ? ENTER_W()[w] : none); b.setAttribute("aria-expanded", String(E.ways === k)); b.setAttribute("aria-label", colon(T(label), nm.textContent)); });
          return b; } },
        { ctl: "tiles", kind: "one", key: "se." + k, dkey: "ways." + k, name: label, cols: 3, id: "ed-ways-" + k, when: function () { return on() && E.ways === k; },
          opts: [["", none, "square", none]].concat(C.ENTERS.map(function (w) { return [w, ENTER_W()[w], WAY_IC()[w], ENTER_W()[w]]; })),
          off: function (ctx, w) { return w && enterAny().some(function (x) { return !C.enterCan(w, x.tile ? "tile" : x.k); }) ? (w === "type" ? "Letters one by one are for a text." : "An outline that draws itself is for a shape or a line.") : ""; },
          hover: function (ctx, w, b) { wayPlay(w, k, b); } }];
      }
      function side(k, of, label) { return { ctl: "seg", key: "se." + k, label: label, id: "ed-se-" + k, only: true, say: false, when: sided(of), opts: C.ENTER_SIDES.map(function (s) { return [s, SIDE_W()[s][0], glyph(SIDE_W()[s][1])]; }) }; }
      return pick("in", "How it comes").concat(side("from", "in", "From"), pick("out", "How it goes"), side("to", "out", "Towards"),
        { ctl: "num", key: "se.d", label: "Waits", id: "ed-se-d", unit: "s", min: C.ENTER_D[0], max: C.ENTER_D[1], step: 0.1, dec: 1, when: any },
        { ctl: "num", key: "se.s", label: "Lasts", id: "ed-se-s", unit: "s", min: C.ENTER_S[0], max: C.ENTER_S[1], step: 0.1, dec: 1, when: any });
    }
    function stepSig() { var s = stripObj(); return s ? ":st" + (s.num || "") + s.steps.map(function (x) { return x.id + "=" + (x.name || ""); }).join("|") : ""; }
    function stepCtxGet(list, k) {
      var q = list.length === 1 ? list[0] : null;
      if (k.indexOf("sp.") === 0) {
        if (!q || q.k !== "steps") return undefined;
        if (k === "sp.cmm" || k === "sp.cmz") return cmGet(k);      // the step's camera (plan steps FX1, F1)
        if (k === "sp.slf" || k === "sp.slw" || k === "sp.slk") return spGet(k);      // the step's spotlight (plan step ST7)
        if (k === "sp.by") return q.by || "";      // where the steps come from (plan steps TD2, TD5)
        if (k === "sp.say") return sbByText();
        if (k === "sp.num") return q.num || "123";
        if (k === "sp.tm") return q.tm || "";
        if (k === "sp.c") return stepColour(stepAt()).hex;
        if (k === "sp.ss") { var s1 = q.steps[stepAt()]; return s1 && s1.s ? s1.s : q.s || C.STEP_S[2]; }      // the step in hand's own seconds, else the strip's (plan step ST4)
        if (k === "sp.nt") { var s2 = q.steps[stepAt()]; return s2 && s2.nt || ""; }
        if (k === "sp.font") { var HF = (P.theme || {}).fonts || {}; return q.font || (q.tile ? "" : (look().fonts || {}).body || (HF.reading || {}).family || ""); }
        if (k === "sp.pt") return q.pt || (q.h ? Math.round(q.h * 72 * 0.38 * 0.86 * 2) / 2 : undefined);      // as large as the strip's height draws it (canvas.js, stripOf)
        if (k === "sp.sc") return !!q.sc;      // told by scrolling (plan rows ST6, F10)
        return k === "sp.out" ? q.out || "dim" : k === "sp.play" ? !!q.play : q.s || C.STEP_S[2];
      }
      var id = k.slice(3), mine = stepChosen().filter(steppable); return mine.length > 0 && mine.every(function (x) { return inStep(x, id); });
    }
    function stepCtxSet(list, k, v, o) {
      var q = list.length === 1 ? list[0] : null;
      if (k.indexOf("sp.") === 0) {
        if (!q || q.k !== "steps") return;
        o = o || {};
        if (k === "sp.cmm" || k === "sp.cmz") { cmPut(k, v, o); if (E.panel) E.panel.paint(); return; }      // the step's camera (plan steps FX1, F1)
        if (k === "sp.slf" || k === "sp.slw" || k === "sp.slk") { spPut(k, v, o); if (E.panel) E.panel.paint(); return; }      // the step's spotlight (plan step ST7)
        if (k === "sp.by") { sbBySet(v); return; }      // the steps from the script or the arrows (plan steps TD2, TD5)
        if (k === "sp.say") { if (!o.cancel) sbByPut(v); return; }
        if (k === "sp.c") {                                            // the step's own colour (step N16): the default given back takes it away
          var st = q.steps[stepAt()]; if (!st) return;
          var cfn = function () { if (o.cancel) return; var d = stepColour(-1).hex, t = String(v || "").toUpperCase() === String(d).toUpperCase() ? "" : tokOf(v); if (t && t !== "brand") st.c = t; else delete st.c; E.changed = true; };
          if (!q.tile) colourEdit(cfn, o); else if (!o.cancel && !o.live) stepEdit(cfn);      // (a dashboard draws itself again at a change: the colour is kept once it is chosen)
          return;
        }
        if (k === "sp.ss" || k === "sp.nt") {                          // the step in hand's own seconds and note (plan step ST4); the strip's seconds given back takes its own away
          var sx = q.steps[stepAt()]; if (!sx) return;
          stepEdit(function () {
            if (k === "sp.ss") { var z0 = Math.round(Math.max(C.STEP_S[0], Math.min(C.STEP_S[1], +v || 0)) * 10) / 10; if (!(+v > 0) || z0 === (q.s || C.STEP_S[2])) delete sx.s; else sx.s = z0; }
            else { var nt = String(v || "").replace(/[\u0000-\u0009\u000b-\u001f<>]/g, " ").trim().slice(0, C.STEP_NT); if (nt) sx.nt = nt; else delete sx.nt; }
            E.changed = true;
          }, { burst: true, quiet: !!o.live });
          return;
        }
        if (k === "sp.num" || k === "sp.font" || k === "sp.pt") {
          stepEdit(function () {
            if (k === "sp.num") { if (v === "abc") q.num = "abc"; else delete q.num; }
            else if (k === "sp.font") { var HF = (P.theme || {}).fonts || {}, f0 = q.tile ? "" : (look().fonts || {}).body || (HF.reading || {}).family || ""; if (!v || v === f0) delete q.font; else q.font = String(v).slice(0, 60); }
            else { var z = Math.round(Math.max(C.STEP_PT[0], Math.min(C.STEP_PT[1], +v || 0)) * 2) / 2; if (!(+v > 0)) delete q.pt; else q.pt = z; }
            E.changed = true;
          }, { burst: k === "sp.pt", quiet: !!o.live });
          if (E.panel) E.panel.paint();
          return;
        }
        stepEdit(function () {
          if (k === "sp.out") { if (C.OUTS.indexOf(v) > 0) q.out = v; else delete q.out; if (v === "spot" && !q.tile) spSeedAll(q); }      // Trail and Build up (plan step ST4); Spotlight, each step given its first stop (plan step ST7)
          if (k === "sp.tm") { if (C.STEP_TMS.indexOf(v) >= 0) q.tm = v; else delete q.tm; }
          else if (k === "sp.play") { if (v) q.play = 1; else delete q.play; }
          else if (k === "sp.sc") { if (v) q.sc = 1; else delete q.sc; }      // told by scrolling (plan rows ST6, F10)
          else { var s = Math.round(Math.max(C.STEP_S[0], Math.min(C.STEP_S[1], +v || C.STEP_S[2])) * 10) / 10; if (s === C.STEP_S[2]) delete q.s; else q.s = s; }
          E.changed = true;
        }, { burst: k === "sp.s", quiet: !!(o && o.live) });
        if (o && o.live && E.panel) E.panel.paint();
        if (k === "sp.sc") say(v ? (q.tile ? "Read, the dashboard's steps now follow the scroll." : "Read, the slide keeps its place and its steps follow the scroll.") : "The steps no longer follow the scroll.");
        if (k === "sp.out" && v && !stepHand() && !q.tile) say(v === "hide" ? "Outside the step chosen, the others are hidden." : v === "stay" ? "Outside the step chosen, the others stay as they are." : v === "trail" ? "A trail keeps the path faint and holds back what is next." : v === "build" ? "What came before stays; what comes next waits for its step." : v === "spot" ? "A light glides from one step's place to the next; the rest goes dark." : "Outside the step chosen, the others are dimmed.");
        return;
      }
      var id = k.slice(3), order = stepIds(), mine = stepChosen().filter(steppable), all = [];
      if (order.indexOf(id) < 0 || !mine.length) return;
      mine.forEach(function (x) { stepGroup(x.id).forEach(function (m) { if (all.indexOf(m) < 0) all.push(m); }); });
      stepEdit(function () { all.forEach(function (x) { var sh = (x.shows || []).filter(function (s) { return s !== id; }); if (v) sh.push(id); sh = order.filter(function (s) { return sh.indexOf(s) >= 0; }); if (sh.length) x.shows = sh; else delete x.shows; }); E.changed = true; }, { said: mine[0].tile ? (v ? "The tile shows in this step." : "The tile is out of this step.") : "" });
    }
    // ---- what a click on a thing does (plan step S14c; the owner's observation 25a: "The user can create images or some shapes, and then
    // clicking on that should trigger something else. Give that flexibility"; decisions 600 to 620). A thing of the slide's own that a
    // click may act on (a shape, a picture, an icon, a text, a table, a live chart) keeps what it does (`on`): show, hide, show or hide,
    // or light other things of the slide (`do`, `things`), or go to a step of the slide's strip, another slide or a page of the portal
    // (`go`, `to`). Its panel's On click chooses what it does as a row of icons; choosing one that acts on things takes them in hand at
    // once, as a step is (`E.trigIn`): the slide outlines what the click acts on, a click on a thing puts it in or takes it out (its whole
    // group), one Undo each; Done, Escape, a press beside the slide or choosing anything else puts them down. A verb chosen before any
    // thing waits (`E.trigPend`) until the first thing is clicked, so a click that acts on nothing is never kept. What a click does where
    // the slide is read or presented is the canvas's one rule (PORTAL.canvas.trigger); nothing acts here (Preview shows it)
    function trigable(q) { return coreOn("when") && !!q && (q.tile || (E.mode === "slide" && !E.dk && !E.hero)) && q.of !== "theme" && !!ON_KS[q.k] && !isPlace(q); }      // where it is allowed: the core engine's one table (plan step OL0, its row "when")
    function trigTo(q) { return !!q && (q.tile || (E.mode === "slide" && !E.dk && !E.hero)) && q.of !== "theme" && q.k !== "steps" && !isPlace(q); }      // what a click may act on: the slide's own things
    function onNow(q) { return q && q.on && ((Array.isArray(q.on.things) && q.on.things.length) || q.on.go) ? q.on : null; }
    function onVerb(q) { var p = q && E.trigPend && E.trigPend.id === q.id ? E.trigPend["do"] : "", v = onNow(q); return p || (v ? v["do"] || "go" : "none"); }
    function onThings(q) { var v = onNow(q); return v && Array.isArray(v.things) ? v.things : []; }
    // after every change (edit): what a click acts on keeps only the slide's own things that stand (a thing removed, a step gone, a
    // strip removed: what named it goes in the same step of Undo), never a show of its own group; a click left with nothing goes
    function onTidy() {
      if (E.mode !== "slide" || E.dk) return; apTidy();
      var objs = cv().objs || [], ids = {}, st = stepIds(), GO = C.ON_GO || ["step", "slide", "page"];
      objs.forEach(function (x) { if (trigTo(x)) ids[x.id] = 1; });
      objs.forEach(function (x) {
        if (!x.on) return;
        if (!trigable(x)) { delete x.on; return; }
        if (x.on.go) { if (GO.indexOf(x.on.go) < 0 || typeof x.on.to !== "string" || !x.on.to || (x.on.go === "step" && st.indexOf(x.on.to) < 0)) delete x.on; return; }
        var self = x.on["do"] === "show" || x.on["do"] === "toggle", mem = self ? members(x.id) : [];
        var th = (Array.isArray(x.on.things) ? x.on.things : []).filter(function (id, i, a) { return ids[id] && a.indexOf(id) === i && mem.indexOf(id) < 0; });
        if (th.length) x.on.things = th; else delete x.on;
      });
      if (E.trigIn && !trigable(objOf(E.trigIn))) { E.trigIn = ""; E.trigPend = null; }
    }
    // how a thing's frame shows it: the thing whose click is in hand, what the click acts on (in hand, or of the one thing chosen), every
    // other thing a click may act on while it is in hand
    function trigMark(q, on) {
      if (E.mode !== "slide" || E.dk) return "";
      var src = E.trigIn ? objOf(E.trigIn) : E.sel.length === 1 ? objOf(E.sel[0]) : null; if (!src || !trigable(src)) return "";
      var th = onThings(src), hit = th.indexOf(q.id) >= 0;
      if (E.trigIn) return q.id === src.id ? (hit ? "tg-src tg-to" : "tg-src") : hit ? "tg-to" : trigTo(q) ? "tg-can" : "";
      return hit && q.id !== src.id ? "tg-to" : "";
    }
    // ---- a tile's click (plan step OL-3b; one card on both surfaces): the tile is handed as the thing it is (`tileQ`, marked `tile`),
    // what it keeps is put back through the dashboard's doorway (`moEdit`), and the tiles it acts on are taken in hand on the grid by
    // the dashboard's engine (`clickArm`: a tile chosen is put among them or taken out, one step of Undo each)
    function onEdit(q, fn) { if (q && q.tile) return moEdit(fn); return edit(function () { fn(); E.changed = true; }); }
    function trigArm(id, verb) { try { O_DASH.api.clickArm(id || null, verb || ""); } catch (e) {} }
    function trigTake(id) {
      var tq = typeof tileQ === "function" ? tileQ() : null;
      if (tq && tq.id === id) { if (!trigable(tq)) return; menuShut(); E.trigIn = id; trigArm(id, onVerb(tq)); if (E.panel) E.panel.paint(); sayOwn(colon(T(VERBS[onVerb(tq)] || "On click"), T("click the tiles it acts on; a click again takes one out")), { ms: 4200 }); return; }
      var q = objOf(id); if (!trigable(q)) return;
      if (E.typing) typeEnd(); if (E.crop) cropEnd(); menuShut();
      if (!(E.sel.length === 1 && E.sel[0] === id)) choose([id]);
      E.trigIn = id; drawOver(); paintHead(chosen()); if (E.panel) E.panel.paint();
      sayOwn(colon(T(VERBS[onVerb(q)] || "On click"), T("click the things it acts on; a click again takes one out")), { ms: 4200 });
    }
    function trigEnd() { if (E.trigIn && E.dash) trigArm(null); E.trigIn = ""; E.trigPend = null; }
    function trigDrop() { if (!E.trigIn && !E.trigPend) return; var tl = !!E.dash; trigEnd(); if (tl) { if (E.panel) E.panel.paint(); return; } drawOver(); if (E.panel) { E.panel.paint(); paintHead(chosen()); } }
    // on a text, what a click does and where it leads are one action (decision 614): setting one takes the other off, and that is said
    function toOff(q) { if (!q.to && !q.web) return; delete q.to; delete q.web; (q.paras || []).forEach(function (p) { if (p.r === "go") delete p.r; }); E.toOff = true; }
    function toSaid() { if (!E.toOff) return; E.toOff = false; say("Leads to is off: a click on it acts now."); }
    // a thing pressed while what a click acts on is in hand: put among it or taken out, with its whole group, one step of Undo
    function trigToggle(id) {
      var src = objOf(E.trigIn), q = objOf(id), verb = onVerb(src); if (!src || !q || !VERBS[verb]) return;
      if (!trigTo(q)) { say(q.of === "theme" ? "A part of the theme is not shown or hidden by a click." : q.k === "steps" ? "The step strip is not shown or hidden by a click." : "A place still empty shows nothing where the slide is read."); return; }
      var mem = members(id).filter(function (x) { return trigTo(objOf(x)); });
      var R = C.onTake({ on: { "do": verb, things: onThings(src) }, src: src.id, ids: mem, verb: verb }); if (!R) return;      // the canvas's one rule, a tile's too (step AF-G)
      if (R.no === "self") { say("A thing does not show itself: it would start hidden."); return; }
      edit(function () {
        if (R.on) { src.on = R.on; toOff(src); if (E.trigPend && E.trigPend.id === src.id) E.trigPend = null; }
        else { delete src.on; E.trigPend = { id: src.id, "do": verb }; }      // the last one taken out: the verb waits for the next
        E.changed = true;
      });
      if (E.toOff) toSaid(); else say(R.said);
    }
    // where a click may go: the steps of the slide's strip, the other slides of its presentation or section, the pages of the portal and
    // the saved views ([address, name])
    function goList(kind, q) {
      if (q && q.tile) {                                               // a tile: the steps of the dashboard's strip, its tabs, the pages of the portal
        if (kind === "step") { var SS = dSteps(); return SS ? SS.chips.map(function (c) { return [c.id, c.name || T("Step " + c.mark)]; }) : []; }
        if (kind === "tab") { var tn = []; try { tn = O_DASH.api.tabNames() || []; } catch (e) {} return tn.map(function (t) { return [t, t]; }); }
        return kind === "page" ? pagesList() : [];
      }
      if (kind === "step") { var s = stripObj(); return s ? s.steps.map(function (x, i) { return [x.id, stepWord(x, i)]; }) : []; }
      if (kind === "slide") return stripItems(ctxNow()).filter(function (it) { return it.key !== E.key; }).map(function (it) { return [it.key, it.name || T("New slide")]; });
      if (kind === "rel") return (C.ON_REL || []).map(function (k) { return [k, T(relWords()[k] || k)]; });      // along the presentation (plan step SH1)
      return pagesList();
    }
    function relWords() { return { next: "The next slide", prev: "The slide before", first: "The first slide", last: "The last slide", back: "The slide last shown" }; }      // a function: open() returns before a `var` here is set (step WF2)
    function goName(v, q) { var hit = goList(v.go, q).filter(function (x) { return x[0] === v.to; })[0]; return hit ? hit[1] : ""; }
    // where a click goes when it is first set: the next slide, as the presentation format's own "Next slide" (else the first other one), else the strip's
    // first step, else the front page; or the first place of the kind asked
    function goDef(kind, q) {
      var tl = !!(q && q.tile), kinds = kind ? [kind] : tl ? ["tab", "step", "page"] : ["slide", "step", "page"];
      for (var i = 0; i < kinds.length; i++) {
        var L = goList(kinds[i], q); if (!L.length) continue;
        var to = L[0][0];
        if (kinds[i] === "slide") { var its = stripItems(ctxNow()), at = its.map(function (it) { return it.key; }).indexOf(E.key); if (at >= 0 && its[at + 1]) to = its[at + 1].key; }
        if (kinds[i] === "page" && L.some(function (x) { return x[0] === "home"; })) to = "home";
        return { go: kinds[i], to: to };
      }
      return null;
    }
    // what a click does, chosen in the panel: nothing; show, hide, show or hide, or light things (what it acted on stays, then it is in
    // hand); go somewhere (where it went, else the next slide)
    function onSet(q, v) {
      if (!trigable(q)) return;
      var had = onNow(q);
      var tl = !!q.tile, still = function () { if (tl) { if (E.panel) E.panel.paint(); return; } drawOver(); if (E.panel) E.panel.paint(); paintHead(chosen()); };
      if (v === "none") { trigEnd(); if (had) { onEdit(q, function () { delete q.on; }); say("A click on it does nothing now."); } else still(); return; }
      if (v === "go") {
        trigEnd(); if (had && had.go) { still(); return; }
        var d = goDef("", q); if (!d) { say("There is nowhere to go yet."); if (E.panel) E.panel.paint(); return; }
        onEdit(q, function () { q.on = d; toOff(q); }); toSaid(); return;
      }
      if (!VERBS[v]) return;
      var th = onThings(q).filter(function (id) { return !((v === "show" || v === "toggle") && (tl ? id === q.id : members(id).indexOf(q.id) >= 0)); });
      if (th.length) { E.trigPend = null; onEdit(q, function () { q.on = { "do": v, things: th }; toOff(q); }); toSaid(); }
      else { if (tl && had) onEdit(q, function () { delete q.on; }); E.trigPend = { id: q.id, "do": v }; }
      trigTake(q.id);
    }
    function onGet(q, k) { var v = onNow(q); return k === "do" ? onVerb(q) : k === "go" ? (v && v.go ? v.go : q && q.tile ? "tab" : "slide") : k === "to" ? (v && v.go ? v.to : "") : undefined; }
    function onPut(q, k, v) {
      if (k === "do") { onSet(q, v); return; }
      var cur = onNow(q);
      if (k === "go") {
        if (cur && cur.go === v) return;
        var d = goDef(v, q); if (!d) { say(v === "tab" ? "This dashboard has no tabs yet: add one with + Tab." : v === "step" ? (q.tile ? "This dashboard has no steps: add them with Steps first." : "This slide has no steps: add a step strip first.") : v === "slide" ? "No other slide stands with this one." : "There is nowhere to go yet."); if (E.panel) E.panel.paint(); return; }
        onEdit(q, function () { q.on = d; toOff(q); }); toSaid(); return;
      }
      if (k === "to" && typeof v === "string" && v) { var g = cur && cur.go ? cur.go : "page"; onEdit(q, function () { q.on = { go: g, to: v }; toOff(q); }); toSaid(); }
    }
    // the panel's On click (before Arrange): Does, as a row of icons each named on hover; Things (how many, a click takes them in hand
    // again; Done puts them down); Goes to (a step, another slide, a page) and Which (a menu of the places of that kind)
    // Since plan step L2 the card has grown into "When … then": On click is its first line, as it was (`on`, unchanged); the thing's
    // recipes follow, one line each, and the recipe chosen under them (editor/recipes.js); its Add offers the recipes' presets
    function clickSec(q) {
      // folded while a click does nothing and it has no recipe: its head says "Nothing" (round step R3); On click as tiles, three to a row, each its drawing and a word
      var q0 = q || moOne(), rcOk = rcCan(q0);
      return { id: "click", title: "When … then", fold: !onNow(q0) && !rcNow(q0),
        summary: function () { var x = moOne(), L = x ? rcNow(x) : null, v = x ? onNow(x) : null, bits = []; if (v) bits.push(T("On click")); (L || []).forEach(function (r) { bits.push(rcLine(r)); }); return bits.length ? bits.join(", ") : T("Nothing"); },
        add: rcOk ? { words: "Add a recipe", act: function (ctx, b) { var x = moOne(); if (x) rcAddMenu(x, b); }, off: function () { var x = moOne(); return !x || (rcNow(x) || []).length >= RCP.LIM.n; } } : null,
        rows: ([      // what a click shows, hides or where it goes (step S14c): the same lines for a slide's thing and for a dashboard's tile (plan step OL-3b)
        { ctl: "seg", key: "on.do", label: "On click", id: "ed-on-do", tiles: true, cols: 3, opts: [["none", "Nothing", IC.none], ["show", "Shows", IC.oshow, "Shows things"], ["hide", "Hides", IC.shide, "Hides things"], ["toggle", "Shows or hides", IC.otoggle, "Shows or hides things"], ["highlight", "Highlights", IC.spark, "Highlights things"], ["go", "Goes", IC.ogo, "Goes somewhere"]], short: { highlight: "Highlights\u2060" } },
        { ctl: "button", key: "on.pick", label: "Things", id: "ed-on-pick", when: function () { return !!VERBS[onVerb(moOne())]; },
          icon: function () { return E.trigIn ? IC.check : IC.click; },
          words: function () { var x = moOne(), n = x ? onThings(x).length : 0, tl = !!(x && x.tile); return E.trigIn ? "Done" : n === 1 ? (tl ? "1 tile" : "1 thing") : n ? n + (tl ? " tiles" : " things") : tl ? "Choose tiles" : "Choose things"; },
          act: function () { var x = moOne(); if (!x) return; if (E.trigIn) { trigDrop(); if (!x.tile) focusSel(); } else trigTake(x.id); } },
        { ctl: "seg", key: "on.go", label: "Goes to", id: "ed-on-go", only: true, say: false, short: { tab: "A tab", step: "A step", slide: "A slide", page: "A page", rel: "Along" }, when: function () { return onVerb(moOne()) === "go"; }, opts: q0 && q0.tile ? [["tab", "A tab of this dashboard", IC.lrows || IC.steps], ["step", "A step of this dashboard", IC.steps], ["page", "A page of the portal", IC.opage]] : [["step", "A step of this slide", IC.steps], ["slide", "Another slide", IC.oslide], ["page", "A page of the portal", IC.opage], ["rel", "Along the presentation", IC.play || IC.oslide]] },
        { ctl: "custom", key: "on.to", label: "Which", when: function () { return onVerb(moOne()) === "go"; }, make: function (ctx, paint) {
          var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-on-to", "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
          b.addEventListener("click", function () {
            if (MENU && MENU.from === b) { menuShut(); return; }
            var x = moOne(), cur = x ? onNow(x) : null; if (!cur || !cur.go) return;
            var M = el("div", { class: "ed-trg ed-tol" }), L = goList(cur.go, x);
            L.forEach(function (pg) {
              var auto = cur.go === "rel" || (cur.go === "step" && !x.tile && !(stepById(pg[0]) || {}).name);      // a step with no name is "Step 2" in the app's words; a place along the presentation is the app's word too
              var it = el("button", { type: "button", role: "menuitem", "data-to": pg[0], class: cur.to === pg[0] ? "on" : null }, [el("span", { translate: auto ? null : "no", text: pg[1] })]);
              it.addEventListener("click", function () { menuShut(); ctx.set("on.to", pg[0]); b.focus(); }); M.appendChild(it);
            });
            galAt(M, b, { kind: "onto" });
          });
          paint(function () {
            var x = moOne(), cur = x ? onNow(x) : null, t = cur && cur.go ? goName(cur, x) : "", auto = !!cur && (cur.go === "rel" || (cur.go === "step" && !x.tile && !(stepById(cur.to) || {}).name));
            nm.textContent = t || T(cur && cur.go === "step" ? "A step that is not here" : cur && cur.go === "tab" ? "A tab that is not here" : cur && cur.go === "slide" ? "A slide that is not here" : "A page that is not here");
            if (t && !auto) nm.setAttribute("translate", "no"); else nm.removeAttribute("translate");
            b.setAttribute("aria-label", colon(T("Which"), nm.textContent));
          });
          return b;
        } }]).concat(rcOk ? rcRows(q0) : []) };
    }
    function canHere(q) { var K = C.KINDS[q.k]; return !!K && K.where.indexOf(E.which) >= 0; }
    function act(n, at) {
      if (lockNow() && n !== "copy") { say(FROM_FILE); return; }      // nothing is pasted, cut or ordered over a slide from the theme's own file that stands locked
      if (E.typing) typeEnd(); if (E.crop && n !== "copy") cropEnd();
      if (n === "brush") { brush(); return; }
      if (E.dash && !E.dt && dashAct(n)) return;                      // a dashboard's tile chosen: the same actions on the tile (step AF-E2)
      if (n === "paste" && E.clip && E.clip.dash && !E.dash) { say("A tile is pasted on a dashboard."); return; }
      if (/^a(left|center|right|top|middle|bottom)$/.test(n)) { alignTo(n); return; }
      if (n === "dh" || n === "dv") { spread(n); return; }
      var list = chosen(), objs = cv().objs;
      if (n === "astheme") { partBack(list.filter(function (q) { return q.of === "theme"; })); return; }
      // a part of the theme on a slide is moved, sized, dressed or taken off there; it is not copied, grouped or put over the slide's own things
      if (E.mode === "slide" && /^(copy|cut|dup|group|ungroup|front|back|fwd|bwd)$/.test(n)) {
        var mine0 = list.filter(function (q) { return q.of !== "theme"; });
        if (list.length && !mine0.length) { say(/^(copy|cut|dup)$/.test(n) ? "A part of the theme is not copied: it is moved, changed or taken off on this slide." : "A part of the theme stays under the slide's own things."); return; }
        if (mine0.length !== list.length) { list = mine0; E.sel = list.map(function (q) { return q.id; }); }
      }
      if (n === "copy" || n === "cut") {
        if (!list.length) return;
        E.clip = { which: E.which, key: E.lineKey || "", objs: list.map(copy), n: 0 }; E.clipAt = Date.now(); clipOut(E.clip); handKeep();      // `key`: the slide it was taken on; it waits for every slide's screen (step HF6, point F425)
        if (n === "copy") { say(list.length === 1 ? "Copied: " + T(nameOf(list[0])) : list.length + " " + T("things copied")); return; }
        return act("remove");
      }
      if (n === "paste" || n === "dup") {
        var src = n === "dup" ? { which: E.which, objs: list.map(copy), n: 0 } : E.clip; if (!src || !src.objs.length) return;
        var add = [], refused = "", have = {}, count = {}; objs.forEach(function (q) { if (C.KINDS[q.k] && C.KINDS[q.k].fixed) have[q.k] = 1; count[q.k] = (count[q.k] || 0) + 1; });
        // on the page it was taken on a copy stands a little aside, each one further; on another slide it stands where it stood, a second one there a little aside (step HF6, point F425)
        // (how many were pasted is counted a slide, `src.on`, so a paste on its own slide after pastes elsewhere stands one step aside)
        var same = src.which === E.which && (src.key || "") === (E.lineKey || ""), there = 0; if (n !== "dup" && E.lineKey) { src.on = src.on || {}; there = src.on[E.lineKey] = (src.on[E.lineKey] || 0) + 1; }
        src.n = (src.n || 0) + 1; var b0 = bbox(src.objs), off = at ? null : n === "dup" ? 0.2 : same ? 0.2 * (there || src.n) : there ? 0.2 * (there - 1) : 0, gmap = {}, gmax = 0;
        objs.forEach(function (q) { if (q.g) gmax = Math.max(gmax, q.g); });
        var idmap = {};                                                 // the id each copy was given: a line copied with the thing it is joined to stays joined to the copy (step S6c)
        src.objs.forEach(function (q0) {
          var q = copy(q0), home = false; delete q.of;
          // a shape of a file's own slide (step S8) stands once, on its own page: cut and pasted back there it is itself again; copied, its
          // words are a new text, and its drawing stays where it is
          if (q.sp) {
            home = n === "paste" && same && fromFile() && !!(ffOf(E.which) || { objs: [] }).objs.some(function (x) { return x.sp === q.sp; }) && !objs.some(function (x) { return x.sp === q.sp; });
            if (!home && (q.k === "art" || (q.k === "pic" && typeof q.p !== "number" && typeof q.src !== "string"))) { refused = same || n === "dup" ? "A drawing from your file stands once on its slide: move it, size it, turn it or remove it." : "A drawing from your file stays on its own slide."; return; }
            if (!home) { delete q.sp; if (q.k === "title") { q.k = "text"; q.paras = [{ t: q.t || "" }]; delete q.t; delete q.role; } }
          }
          if (!canHere(q)) { refused = q.k === "art" ? "A drawing from your file stays on its own slide." : colon(T(NAMES[q.k] || q.k), T("it cannot stand on this canvas.")); return; }
          if (C.KINDS[q.k].fixed && have[q.k]) { refused = colon(T(NAMES[q.k]), T("this canvas has one already.")); return; }
          if (q.k === "steps" && count.steps) { refused = "A slide holds one step strip."; return; }      // one step strip to a slide of one's own (step S14b, decision 586)
          if (MAXK[q.k] && (count[q.k] || 0) >= MAXK[q.k]) { refused = MAXW[q.k]; return; } count[q.k] = (count[q.k] || 0) + 1;
          if (!home) q.id = C.id(); idmap[q0.id] = q.id; if (at) { q.x = r2(at.x + (q.x - b0.x)); q.y = r2(at.y + (q.y - b0.y)); } else { q.x = r2(q.x + off); q.y = r2(q.y + off); }
          if (q.shows) { var ord0 = q.k === "steps" ? [] : apSteps().concat(src.objs.filter(function (x) { return x.k === "steps"; }).reduce(function (a, x) { return a.concat((x.steps || []).map(function (s) { return s.id; })); }, [])); q.shows = q.shows.filter(function (s) { return ord0.indexOf(s) >= 0; }); if (!q.shows.length) delete q.shows; }      // a copy shows in the steps this slide's strip has
          if (q.g) { if (!gmap[q.g]) gmap[q.g] = ++gmax; q.g = gmap[q.g]; }
          inSlide(q); add.push(q);
        });
        if (refused) say(refused);
        if (!add.length) return;
        add.forEach(function (q) { ["j1", "j2"].forEach(function (e) { if (!q[e]) return; var to = idmap[q[e].id]; if (to && add.some(function (x) { return x.id === to; })) q[e] = Object.assign({}, q[e], { id: to }); else delete q[e]; }); });
        // what a copy's click acts on (step S14c): the copies made with it, else the things it acted on where they stand (what does not
        // stand on this slide goes: onTidy)
        add.forEach(function (q) { if (q.on && Array.isArray(q.on.things)) q.on.things = q.on.things.map(function (id) { var to = idmap[id]; return to && add.some(function (x) { return x.id === to; }) ? to : id; }); });
        // what a copy follows (step L1): the copy of its controller made with it, else the controller where it stands (one that does not
        // stand on this slide goes: moTidy); a controller's chart likewise
        add.forEach(function (q) { var has = function (to) { return to && add.some(function (x) { return x.id === to; }); }; if (q.mo && q.mo.by && q.mo.by.d === "ctl" && has(idmap[q.mo.by.id])) q.mo.by.id = idmap[q.mo.by.id]; if (q.k === "ctl" && q.src && has(idmap[q.src])) q.src = idmap[q.src]; });
        edit(function () { add.forEach(function (q) { objs.push(q); }); apLand(add); E.sel = add.map(function (q) { return q.id; }); E.changed = true; });
        focusSel(); return;
      }
      if (!list.length) return;
      if (n === "remove") {
        if (list.some(function (q) { return q.k === "main"; })) say("The page needs its place: the Main area stays.");
        edit(function () {
          list.forEach(function (q) {
            if (q.k === "main") return;
            if (E.mode === "slide" && q.of === "theme") { var c0 = cv(); if (isHead(q)) { c0.had = Object.assign({}, c0.had); c0.had[q.k] = q.t || ""; } c0.gone = (c0.gone || []).concat([q.id]); objs.splice(objs.indexOf(q), 1); return; }      // a part taken off this slide: its panel's "As the theme has it" gives it back
            if (C.KINDS[q.k].fixed) q.hide = 1; else objs.splice(objs.indexOf(q), 1);
            if (q.k === "steps") { if (objs.some(function (x) { return x.ap; })) C.appears.shut(objs, copy(q)); else objs.forEach(function (x) { delete x.shows; }); E.stepIn = ""; }      // the step strip removed: its steps go, and every thing's place in them (step S14b)
          });
          E.sel = E.sel.filter(function (id) { var q = objOf(id); return q && !q.hide; }); E.changed = true;
        });
        E.over.focus({ preventScroll: true }); return;
      }
      if (n === "group" && list.some(function (q) { return q.k === "steps"; })) {      // the step strip stands by itself (step S14b): its chips are pressed on it
        say("The step strip stands by itself: it is not grouped."); list = list.filter(function (q) { return q.k !== "steps"; }); E.sel = list.map(function (q) { return q.id; }); if (list.length < 2) { drawOver(); return; }
      }
      if (n === "group" || n === "ungroup") {
        edit(function () {
          if (n === "group") { if (list.length < 2) return; var g = 0; objs.forEach(function (q) { if (q.g) g = Math.max(g, q.g); }); list.forEach(function (q) { q.g = Math.min(999, g + 1); }); }
          else list.forEach(function (q) { delete q.g; });
          E.changed = true;
        }); focusSel(); return;
      }
      if (n === "front" || n === "back" || n === "fwd" || n === "bwd") {
        edit(function () {
          var on = function (q) { return E.sel.indexOf(q.id) >= 0; }, mine = objs.filter(on), rest = objs.filter(function (q) { return !on(q); });
          if (n === "front") rest = rest.concat(mine); else if (n === "back") rest = mine.concat(rest);
          else {
            var arr = objs.slice();
            if (n === "fwd") { for (var i = arr.length - 2; i >= 0; i--) if (on(arr[i]) && !on(arr[i + 1])) { var t = arr[i]; arr[i] = arr[i + 1]; arr[i + 1] = t; } }
            else { for (var j = 1; j < arr.length; j++) if (on(arr[j]) && !on(arr[j - 1])) { var u = arr[j]; arr[j] = arr[j - 1]; arr[j - 1] = u; } }
            rest = arr;
          }
          if (E.mode === "slide") rest = rest.filter(function (q) { return q.of === "theme"; }).concat(rest.filter(function (q) { return q.of !== "theme"; }));      // the theme's parts stay under the slide's own
          objs.length = 0; rest.forEach(function (q) { objs.push(q); }); E.changed = true;
        }); focusSel(); return;
      }
    }
    var MENU = null;
    // the screen's menus and galleries are the one menu (PORTAL.menu, step EN2): `MENU` is the box that stands open, with the key it opened
    // from (`from`) and what it is (`kind`). `at`: the key it opens from, or a point ({ x, y }: a right click); `o`: { kind, max, from (the
    // key it belongs to, where it stands by another), more }
    function menuShut() { if (MENU) PORTAL.menu.shut(MENU); }
    function menuOpen(at, o, m) {
      menuShut(); var pt = at && !at.nodeType, from = o.from || (pt ? null : at);
      var M = PORTAL.menu.open(Object.assign({ by: from, at: at, of: E.wrap, host: E.layer, gap: 6, max: o.max, shut: function () { MENU = null; }, back: from ? null : function () { focusSel(); return null; } }, m));
      if (!M) return null; MENU = M.el; MENU.more = !!o.more; MENU.from = from; MENU.kind = o.kind || ""; return MENU;
    }
    function menuAt(items, at, o) {
      return menuOpen(at, o || {}, { cls: "pl-menu ed-menu", id: "ed-menu", rows: items.map(function (it) {
        return it && { k: it.k, ic: icon(it.ic), t: it.t, own: it.raw, s: it.s, key: it.key, bad: it.bad, cls: it.bad ? "bad" : "", dim: it.dim, off: it.off, again: it.again, fn: function () { it.fn(); } };
      }) });
    }
    function menu(x, y, at, pt) {
      if (!at && tbSel()) { tbMenu(x, y, pt); return; }               // cells of the one table chosen: their own menu (step S13a)
      var ns = E.sel.length, list = chosen(), fixedOnly = list.length && list.every(function (q) { return C.KINDS[q.k].fixed; });
      var items = [["cut", "Cut", "Ctrl+X", ns && !fixedOnly, IC.cut], ["copy", "Copy", "Ctrl+C", ns, C.IC.copy], ["paste", "Paste", "Ctrl+V", pasteHas(), C.IC.paste], ["dup", "Duplicate", "Ctrl+D", ns && !fixedOnly, C.IC.dup], null,
        ["front", "Bring to front", "Ctrl+Shift+]", ns, C.IC.front], ["back", "Send to back", "Ctrl+Shift+[", ns, C.IC.back], null,
        ["group", "Group", "Ctrl+G", ns > 1, C.IC.group], ["ungroup", "Ungroup", "Ctrl+Shift+G", list.some(function (q) { return q.g; }), C.IC.ungroup], null,
        ["brush", "Copy the look", "", ns === 1 && !!LOOKK[list[0].k], C.IC.painter]].concat(
        ns === 1 && list[0].k === "shape" && !isLine(list[0]) ? [["form", "Change shape", "", true, KIC.shape || C.IC.dup], ["pts", "Edit points", "", ptsCan(list[0]), IC.pencil]] : [],
        ns > 1 ? [["merge", "Merge shapes", "", mergeCan(), KIC.shape || C.IC.dup]] : [], [null],
        E.mode === "slide" && list.some(function (q) { return q.of === "theme" && partChanged(q); }) ? [["astheme", "As the theme has it", "", true, IC.undo], null] : [],
        [["remove", "Remove", "Delete", ns && !list.every(function (q) { return q.k === "main"; }), C.IC.remove]]);
      if (E.mode === "slide" && list.length && list.every(function (q) { return q.of === "theme"; })) items.forEach(function (it) { if (it && /^(cut|copy|dup|front|back|group)$/.test(it[0])) it[3] = false; });
      function press(it) { if (it[0] === "form") { var ff = E.over.querySelector(".ed-o.on.one"); if (ff) formGal(ff); } else if (it[0] === "merge") { var mf = E.over.querySelector(".ed-o.on"); if (mf) mergeGal(mf); } else if (it[0] === "pts") ptsStart(); else if (it[0] === "paste") pasteMenu(at); else act(it[0], null); }
      // a dashboard's tile in hand (a text, a picture, a shape): the tile's own menu, with what only the thing in it can do before its lines (point B16)
      if (E.dash && E.dt && ns && O_DASH.api.menu({ x: x, y: y }, items.filter(function (it) { return it && it[3] && /^(brush|form|pts)$/.test(it[0]); }).map(function (it) { return { k: it[0], ic: icon(it[4]), t: it[1], fn: function () { press(it); } }; }))) return;
      menuAt(items.map(function (it) { return it && { k: it[0], t: it[1], s: it[2], key: true, off: !it[3], ic: it[4], bad: it[0] === "remove", fn: function () { press(it); } }; }), { x: x, y: y });
    }
    // a press outside the menu shuts it by the one rule `PORTAL.away` (a press on what opened it toggles it: More's own click shuts it);
    // heard while the screen is open
    function away(e) {
      if (E.stepIn && E.scroll && E.scroll.contains(e.target) && !(E.wrap && E.wrap.contains(e.target))) stepDrop();      // a press in the room beside the slide puts the step in hand down (step S14b)
      if (E.trigIn && E.scroll && E.scroll.contains(e.target) && !(E.wrap && E.wrap.contains(e.target))) trigDrop();      // and what a click acts on (step S14c)
    }

    // ---- the keys (never while a field is typed in, but Escape): arrows a tenth of an inch (Alt a hundredth, Shift sizes), Delete,
    // Ctrl+Z, Ctrl+Shift+Z or Ctrl+Y, Ctrl+X, C, V, D, Ctrl+G and Ctrl+Shift+G, Ctrl+] and Ctrl+[ (Shift: to the front, to the back);
    // Escape: a menu shuts, a field is left, what is chosen is let go
    // a key while nothing of the screen has the focus (the page's own body) is the screen's too
    function outer(e) { if (E.shut || P.presenting()) return; var t = e.target; if (t === document.body || t === document.documentElement) { onKey(e); e.stopPropagation(); } }      // a presentation (the Preview) has every key while it runs
    // the keys a slide and a dashboard share (step AF-E2): Ctrl+X, C, V, D, Ctrl+G and Ctrl+Shift+G, Ctrl+] and Ctrl+[ (Shift: to the front,
    // to the back) -> the action of `act` they press, else ""
    // (which key is which is the one table's: PORTAL.slideKeys, step PC1)
    function keyAct(e, ctl) {
      var id = ctl ? P.slideKeys.of(e) : ""; if (id === "bare") id = "paste"; return /^(cut|copy|paste|dup|group|ungroup|fwd|front|bwd|back)$/.test(id) ? id : "";
    }
    function onKey(e) {
      if (E.shut || E.tv || !E.layer || !E.layer.isConnected) return;      // `E.tv`: the theme's Preview has every key while it is open (step TH-G)
      if (document.querySelector("dialog.cw[open]") || document.getElementById("tp-win") || P.presenting() || (P.bringin && P.bringin.isOpen())) return;      // the Colours window, the Templates screen and the Bring in window (step OL-4) have every key while open (round step R4)
      e.stopPropagation();                                            // the app's own keys (Help, the theme, G then H) wait while the screen is open
      // a dashboard on the screen (plan step U1): a key pressed on the dashboard is the dashboard's own; the screen keeps Escape for its
      // menu, Undo and Redo, and the strip's keys
      var dk0 = E.dash ? dtKeys(e) : false; if (dk0 === "done") return;      // a table typed in place on a dashboard: the slide's own keys (plan step U3b)
      if (E.dash && !dk0) {
        var p0 = (e.composedPath ? e.composedPath() : [])[0] || e.target, ty0 = !!(p0 && p0.nodeType === 1 && ((p0.tagName === "INPUT" && !/^(checkbox|radio|range)$/.test(p0.type)) || p0.tagName === "TEXTAREA" || p0.tagName === "SELECT" || p0.isContentEditable)), c0 = e.ctrlKey || e.metaKey, k0 = (e.key || "").toLowerCase();
        if (e.key === "Escape" && MENU) { e.preventDefault(); menuShut(); return; }
        if (ty0) return;
        if (e.key === "Escape") { if (E.brush) { e.preventDefault(); brushSet(null); say("Let go of the look."); return; } if (E.dash && E.dStepIn && E.dPick) { e.preventDefault(); E.dPick = false; stepHold(""); return; } if (E.hand) { e.preventDefault(); handSet(false); return; } if (E.layOn && e.target.closest && e.target.closest(".ed-lv")) return; if ((dAbout() || dMany()) && !(e.target.closest && e.target.closest(".ed-pane"))) { e.preventDefault(); try { O_DASH.api.withOff(); O_DASH.api.choose(""); } catch (x) {} return; } }      // Escape lets go of the look, then of the tile chosen (plan step U3)
        if (c0 && k0 === "a") { e.preventDefault(); if (!(e.target && e.target.closest && e.target.closest(".ed-pane,.ed-top,.ed-bar,.ed-menu")) && O_DASH.api.manyAll()) { dFresh(); dashPanel(); } return; }         // every tile of the tab that shows (step PC1b), never the app's words (step FX27)
        if (c0 && (k0 === "z" || k0 === "y")) { e.preventDefault(); if (k0 === "y" || e.shiftKey) redo(); else undo(); return; }
        // an arrow with a tile chosen (the focus not in the panel, the top line, the bar or the list): the tile a step that way (plan step U4)
        // the menu key, or Shift and F10, with a tile chosen and the focus not on a thing of a tile: its menu (point B16)
        if ((e.key === "ContextMenu" || (e.key === "F10" && e.shiftKey)) && (dAbout() || dMany()) && !(e.target && e.target.closest && e.target.closest(".ed-pane,.ed-top,.ed-bar,.ed-menu")) && O_DASH.api.menu()) { e.preventDefault(); return; }
        var way0 = { ArrowLeft: "l", ArrowRight: "r", ArrowUp: "u", ArrowDown: "d" }[e.key];
        if (way0 && !c0 && !e.altKey && !e.defaultPrevented && !(e.target && e.target.closest && e.target.closest(".ed-pane,.ed-top,.ed-bar,.ed-menu")) && (dAbout() || dMany())) { var nd = null; try { nd = O_DASH.api.nudge(way0, e.shiftKey); } catch (x) {} if (nd) { e.preventDefault(); dFresh(); dmSay(nd); } }
        // with Alt, in a page laid in rows: one place earlier or later among its tab's tiles, as in every list (step EN10)
        if (way0 && e.altKey && !c0 && dAbout() && !O_DASH.api.lookFree() && !(e.target && e.target.closest && e.target.closest(".ed-pane,.ed-top,.ed-bar,.ed-menu"))) { var id9 = O_DASH.api.sel(); e.preventDefault(); dashMove(id9, dashMates(id9).indexOf(id9) + (/[lu]/.test(way0) ? -1 : 1)); }
        // the slide's own keys on the tile chosen (step AF-E2): copy, cut, paste, duplicate, group, order and Delete, through `act`
        if (c0 && k0 === "v" && barHas(e.target)) { pasteWait(e); return; }
        if (!(e.target && e.target.closest && e.target.closest(".ed-pane,.ed-top,.ed-strip,.ed-bar,.ed-menu,.ed-dtab"))) { var ka0 = keyAct(e, c0, k0) || ((e.key === "Delete" || e.key === "Backspace") && !c0 ? "remove" : ""); if (ka0 === "paste") pasteWait(e); else if (ka0) { e.preventDefault(); act(ka0); } }
        return;
      }
      // a key pressed in the panel, the top line, the strip, the bar or a menu or a gallery of the screen's own is that control's: Enter and
      // Space press the line of a menu that holds the focus, they never act on what is chosen on the slide (a table's cell in use above all)
      var t = e.target, typing = !!(t && ((t.tagName === "INPUT" && !/^(checkbox|radio|range)$/.test(t.type)) || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable)), inPanel = !!(t && t.closest && t.closest(".ed-pane,.ed-top,.ed-strip,.ed-bar,.set-fontl,.ed-menu,.ed-rc,.dvd,.ed-sback"));
      var ctl = e.ctrlKey || e.metaKey, k = (e.key || "").toLowerCase();
      if (e.key === "Escape") {
        if (MENU) { e.preventDefault(); menuShut(); focusSel(); return; }
        if (E.brush) { e.preventDefault(); brushSet(null); say("Let go of the look."); return; }      // Copy the look let go of
        if (E.crop) { e.preventDefault(); cropEnd(); focusSel(); return; }      // cropping ends before what is chosen is let go
        if (E.sk) { e.preventDefault(); skDrop(); toolSet(""); say("The sketch was let go."); return; }      // a sketch is let go (plan step F17)
        if (E.ffd) { e.preventDefault(); ffEnd(true, false); return; }  // a freeform being drawn: kept as far as it is drawn (round step R15)
        if (E.tool) { e.preventDefault(); toolSet(""); return; }      // a drawing tool is let go before what is chosen
        if (E.layer.querySelector(".set-fontl")) return;               // an open font list shuts by itself first
        if (typing) { if (t.classList.contains("bad")) return; e.preventDefault(); t.blur(); if (!wordsHand()) E.over.focus({ preventScroll: true }); return; }      // a wrong figure is given back by its field first
        if (E.typing && E.typing.kind === "cell") { e.preventDefault(); typeEnd(); focusSel(); return; }      // a cell typed while the focus is in the panel (its words were dressed there, step S13b): out of the words first, the cell stays chosen
        if (tbSel()) { e.preventDefault(); E.tb = null; tbLay(); if (E.panel) E.panel.paint(); paintHead(chosen()); focusSel(); return; }      // a table's cells are let go before the table (step S13a)
        if (E.trigIn) { e.preventDefault(); trigDrop(); focusSel(); return; }      // what a click acts on is put down before its thing is let go (step S14c)
        if (E.stepIn) { e.preventDefault(); stepDrop(); focusSel(); return; }      // a step in hand is put down before the strip is let go (step S14b)
        if (E.dash && E.dStepIn && E.dPick) { e.preventDefault(); E.dPick = false; stepHold(""); focusSel(); return; }      // a dashboard's step being built is put down (observation 347)
        if (E.pts) { e.preventDefault(); ptsEnd(); focusSel(); return; }      // points in hand are put down before the shape is let go (round step R15)
        if (E.sel.length) { e.preventDefault(); choose([]); E.over.focus({ preventScroll: true }); }
        return;
      }
      if (e.key === "F5" && slideKey(e)) return;                      // from a field too: it writes nothing there (step PC1)
      if (typing && !(t.type === "date" && ctl && (k === "z" || k === "y"))) return;      // a day holds no words either: the browser would take back letters of another field (step PS1)
                                                                      // (a switch or a slider of the panel holds no words: Ctrl+Z takes back what it did, step PS1)
      var all = ctl && k === "a" && !e.shiftKey && !e.altKey; if (all) e.preventDefault();      // Ctrl+A is the slide's things (or the strip's, or a table's cells), never the app's words (step FX27)
      if (ctl && (k === "z" || k === "y")) { e.preventDefault(); if (k === "y" || e.shiftKey) redo(); else undo(); return; }
      if (onOv()) return;                                             // a theme's Basics, Dashboards and Data hold nothing the slides' keys act on (steps DT1, DT3)
      if ((E.mode === "slide" || E.dk) && t && t.closest && t.closest(".ed-strip") && stripKey(e, ctl, k)) return;      // the strip's own keys: what is chosen there (plan step S12b)
      if (all && (inPanel || !tbSel())) { chooseAll(); return; }
      if (slideKey(e)) return;                                        // the common keys: the words' side and size, a link, a new slide, present (step PC1)
      if (ctl && k === "v" && barHas(t)) { pasteWait(e); return; }
      if (inPanel) return;
      if (tbKey(e, ctl, k)) return;                                   // the one table chosen: its cells' own keys (step S13a)
      if (E.sk && e.key === "Enter") { e.preventDefault(); skMake(); return; }      // a sketch made real (plan step F17)
      if (E.ffd && e.key === "Enter") { e.preventDefault(); ffEnd(true, false); return; }      // a freeform ends (round step R15)
      if (ptsKey(e, ctl)) return;                                     // the points in hand: their own keys (round step R15)
      // Ctrl+V: the browser's own paste decides what is pasted (cells copied from a spreadsheet, step N15f; else the things copied here), and
      // where no paste comes the things copied here are pasted as before
      if (ctl && k === "v") { pasteWait(e); return; }
      var ka = keyAct(e, ctl, k); if (ka) { e.preventDefault(); act(ka); return; }
      if (!E.sel.length) return;
      if ((e.key === "Enter" || e.key === "F2") && E.crop) { e.preventDefault(); cropEnd(); focusSel(); return; }
      if ((e.key === "Enter" || e.key === "F2") && E.sel.length === 1 && (objOf(E.sel[0]) || {}).k === "steps") { e.preventDefault(); nameStart(Math.max(0, stepNo(E.stepIn) - 1)); return; }      // the strip: the step in hand's name typed, else the first's (step S14b)
      if ((e.key === "Enter" || e.key === "F2") && E.sel.length === 1 && canType(objOf(E.sel[0]))) { e.preventDefault(); typeStart(E.sel[0], "end"); return; }      // the words of the text or the shape chosen are typed
      var pl1 = E.sel.length === 1 ? objOf(E.sel[0]) : null;
      if (pl1 && isPlace(pl1) && !E.brush && !E.tool) {                // a layout's place that holds nothing yet (plan step S12c)
        if (pl1.k !== "text" && (e.key === "Enter" || e.key === "F2")) { e.preventDefault(); placeGo(pl1); return; }      // a picture's place: its file is chosen; a chart's: the window that adds one
        if (pl1.k === "text" && !ctl && !e.altKey && (e.key || "").length === 1) { typeStart(pl1.id, "end"); return; }      // a text's place: the letter itself starts its words (the key is not prevented: it is typed there)
      }
      if (pl1 && pl1.k === "shape" && !isLine(pl1) && canType(pl1) && !E.brush && !E.tool && !E.crop && !ctl && !e.altKey && (e.key || "").length === 1 && e.key !== " ") { typeStart(pl1.id, "end"); return; }      // a shape chosen (round step R10): the letter itself goes on with its words (the key is not prevented: it is typed there)
      if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); act("remove"); return; }
      var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!d) return;
      e.preventDefault(); var st = e.altKey ? 0.01 : snapIn(), list = chosen();      // the unit's step (a tenth of an inch, two millimetres, 6 points), Alt a hundredth of an inch
      if (list.length && list.every(joined)) { say(JOINED); return; }      // lines with a joined end, chosen by themselves, are laid by their things
      edit(function () {
        if (e.shiftKey) list.forEach(function (q) { var L0 = least(q), q0 = q.k === "table" ? copy(q) : null, rows0 = q0 ? tbRowsH(q) : null; q.w = r2(Math.max(L0[0], q.w + d[0] * st)); q.h = r2(Math.max(L0[1], q.h + d[1] * st)); inSlide(q); if (q0) tbSized(q, q0, rows0, !!d[1]); });
        else { var mv = clampMove(list, d[0] * st, d[1] * st); list.forEach(function (q) { q.x = r2(q.x + mv[0]); q.y = r2(q.y + mv[1]); }); }
      }, { burst: true });
      focusSel();
    }

