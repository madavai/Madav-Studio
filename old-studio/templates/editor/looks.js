    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: lkCtxGet, lkCtxSet, lkName, lkNow, lkPick, lkSig, lkTidy, lookInSec, looksSec, stepLookSec
    uses head.js: C, colon, coreOn, cv, E, edit, el, IC, icon, O_DASH, objOf, P, pal, PX, refresh, T
    uses screen.js: say, sayOwn
    uses insert.js: rejoinAll
    uses drawing.js: drawAll
    uses gestures.js: choose
    uses typing.js: cropEnd, typeEnd
    uses steps.js: MENU, menuAt, menuShut, stepAt, stepMk, stripObj
    uses motion.js: easeIc
    uses dashpanel.js: dFresh, dStepIn
    */
    // ---- looks (plan step L3; the owner's observations 97 and 145: "the user designs two or more looks of the same things and the app
    // moves between them"; kept simple: "Looks stand beside Steps on the slide"; "each step may pick a look, so walking the steps moves
    // between looks; a click or a controller can also move between looks without steps"). On a slide of one's own alone. No new screen:
    // the Looks card stands in the slide's own panel (nothing chosen) and, beside Steps, in the step strip's panel; a thing's panel says
    // the look in hand in one line. "+ Look" duplicates the arrangement as it stands as a new look and takes it in hand: every move, size,
    // turn, colour, opacity, text size or hiding then belongs to that look (words, pictures and anything else stay the thing's own, in
    // every look). A look is named in place, put earlier or later, removed; Scrub shows every value in between on the slide; Play runs
    // from the first look to the last with Soft, Spring or Steady. A step's line "This step shows" picks its look; a recipe's Then "Goes
    // to look" and a controller that steps through "The looks" are L2's and L1's own cards, grown. Every rule is the looks' own
    // (PORTAL.looks: values, their cleaner, the in-between); the look in hand is a value of the slide as it is made (`looks.on`), never
    // kept: what is kept is the first look's arrangement and what each other look changes (`norm`)
    // ---- a dashboard's looks (plan step OL-3b; the owner's observations 249, 274 and 288, use 5 "Looks for audiences": one code for
    // both surfaces). These cards are the slide's own, row for row: on a dashboard the things they arrange are its tiles, handed by the
    // dashboard's engine as the looks ask them (`lookObjs`: a tile's place and size in the grid's units, hidden, its own thing's
    // look), and what the looks' rules answer is put back through the engine's doorway (`lookSet`: one step of the dashboard's Undo).
    // `lkTiles` the doorway where the things are tiles, `lkObjs` the things or tiles there are, `lkEdit` a change kept where they live
    function lkTiles() { var D = E.dash && typeof O_DASH !== "undefined" && O_DASH && O_DASH.api ? O_DASH.api : null; return D && typeof D.lookSet === "function" ? D : null; }
    function lkObjs() { var D = lkTiles(); if (!D) return cv().objs || []; try { return D.lookObjs() || []; } catch (e) { return []; } }
    function lkOwn() { return E.mode === "slide" && !E.dk && !E.wide && !E.hero; }      // a slide of one's own: what a slide's kinds of page are, the same on every surface
    function lkCan() { return !!P.looks && coreOn("look") && (!!lkTiles() || lkOwn()); }      // where it is allowed: the core engine's one table (plan step OL0, its row "look")
    function lkRaw() { var D = lkTiles(); if (!D) return cv().looks; try { return D.looks(); } catch (e) { return null; } }
    function lkNow() { var l = lkCan() ? lkRaw() : null; return l && P.looks.ids(l).length > 1 ? l : null; }
    function lkPage() { return lkTiles() ? "dashboard" : "slide"; }
    // what the looks' rules answered ({ objs?, looks }), kept: on a slide one step of its Undo, on a dashboard through its doorway
    function lkEdit(r, o) {
      var D = lkTiles(); o = o || {};
      if (!D) return edit(function () { if (r.objs) lkApply(r); else cv().looks = r.looks; E.changed = true; }, { burst: !!o.burst, quiet: !!o.live });
      var ok = false; try { ok = D.lookSet(r, { burst: !!o.burst, said: o.said || "" }); } catch (e) { ok = false; }
      dFresh(); if (!o.live) E.panelKind = ""; if (E.panel && o.live) E.panel.paint(); return ok;
    }
    function lkIn() { var l = lkNow(); return l ? P.looks.inHand(l) : ""; }
    function lkWord(i) { return T("Look") + " " + (i + 1); }
    function lkName(id) { var l = lkNow(); return l ? P.looks.name(l, id) || lkWord(P.looks.ids(l).indexOf(id)) : ""; }
    function lkSig() { var l = lkNow(); return l ? ":lk" + P.looks.ids(l).join("") + ":" + lkIn() : ""; }
    function lkApply(r) { var c = cv(); c.objs = r.objs; if (r.looks) c.looks = r.looks; else delete c.looks; E.sel = E.sel.filter(objOf); }
    function lkTidy() { if (lkCan() && !lkTiles()) { var c = cv(); if (c.looks && P.looks.ids(c.looks).length < 2) delete c.looks; P.looks.held(c.objs || [], c.looks || null); } }
    // a look taken in hand: the slide stands as that look has it, to be arranged. No step of Undo of its own (nothing kept changes)
    function lkTake(id, quiet) {
      var l = lkNow(); if (!l || !P.looks.has(l, id) || lkIn() === id) return;
      if (E.typing) typeEnd(); if (E.crop) cropEnd(); lkStop();
      var D = lkTiles(), first = id === P.looks.first(l);
      if (D) { try { D.lookSet(P.looks.turn(lkObjs(), l, id), { quiet: true }); } catch (e) {} dFresh(); if (E.panel) E.panel.paint(); }
      else { lkApply(P.looks.turn(cv().objs, l, id)); rejoinAll(); refresh(); }
      if (!quiet) sayOwn(colon(T("In hand"), lkName(id)) + ". " + T(first ? "What you change here changes in every look that says nothing else." : "What you move, size, turn or colour now belongs to this look."));
    }
    function lkAdd() {
      if (!lkCan()) { say("Looks stand on slides of your own"); return; }
      var l = lkNow(), n = l ? P.looks.ids(l).length : 1, D = lkTiles(); if (n >= P.looks.LIM.n) { say(D ? "A dashboard holds up to 8 looks." : "A slide holds up to 8 looks."); return; }
      if (E.typing) typeEnd(); if (E.crop) cropEnd(); lkStop();
      var rows = false; try { rows = !!D && !D.lookFree(); } catch (e) {}
      var r = P.looks.add(lkObjs(), l, lkWord(n), lkWord(0));
      if (D) { lkEdit(r, { said: rows ? "A look was added: hide or show tiles for it. On a free canvas a look also keeps each tile's place and size." : "A look was added: move, size or hide its tiles. The dashboard works out every step in between." }); return; }
      lkEdit(r);
      sayOwn(colon(lkName(lkIn()), T("the same things, as they stand. Move, size, turn or colour them: the app works out every step in between.")));
    }
    function lkRemove(id) {
      var l = lkNow(); if (!l) return; var nm = lkName(id), last = P.looks.ids(l).length <= 2; lkStop();
      if (lkTiles()) { lkEdit(P.looks.remove(lkObjs(), l, id), { said: last ? "The look was removed. One arrangement is left: the dashboard has no looks now." : "The look was removed. Undo puts it back." }); return; }
      lkEdit(P.looks.remove(lkObjs(), l, id));
      sayOwn(colon(T("Removed"), nm) + (last ? ". " + T("One arrangement is left: the slide has no looks now.") : ""), { act: "undo", ms: 6000 });
    }
    function lkMove(id, by) { var l = lkNow(); if (!l) return; var i = P.looks.ids(l).indexOf(id); lkStop(); lkEdit(P.looks.move(lkObjs(), l, id, i + by)); }
    function lookPut(patch, o) { var l = lkNow(); if (!l) return; lkEdit({ looks: P.looks.set(l, patch) }, { burst: !!(o && o.burst), live: !!(o && o.live) }); }
    // the in-between shown on the slide as it is made (a scrub by hand, Play): laid on the drawing by the canvas's own `lookLay`, never
    // kept; let go, the slide stands in the look in hand again
    function lkRoot() { return E.host && E.host.shadowRoot ? E.host.shadowRoot : null; }
    function lkShow(V) { var D = lkTiles(); if (D) { E.lkLaid = true; try { D.lookShow(V); } catch (e) {} return; } var r = lkRoot(); if (!r || !C.lookLay) return; if (E.over) E.over.style.visibility = "hidden"; E.lkLaid = true; C.lookLay(r, cv().objs || [], V, PX, pal()); }
    function lkStop() { if (E.lkRaf) { cancelAnimationFrame(E.lkRaf); E.lkRaf = 0; } if (E.lkLaid) { E.lkLaid = false; var D = lkTiles(); if (D) { try { D.lookShow(null); } catch (e) {} } else { if (E.over) E.over.style.visibility = ""; drawAll(); } } E.lkPos = null; }
    function lkScrub(pos) { var l = lkNow(); if (!l) return; if (E.typing) typeEnd(); if (E.lkRaf) { cancelAnimationFrame(E.lkRaf); E.lkRaf = 0; } E.lkPos = pos; lkShow(P.looks.at(lkObjs(), l, pos, { palette: pal() })); }
    // Play: from the first look to the last, each move in the looks' own time and easing, a short rest on each; then the look in hand again
    function lkPlay(done) {
      var l = lkNow(); if (!l) return; lkStop();
      var ids = P.looks.ids(l), ms = (l.s || P.looks.S0) * 1000, rest = 350, calm = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches), t0 = 0;
      if (E.typing) typeEnd(); if (E.crop) cropEnd(); if (!lkTiles()) choose([]);
      var objs0 = lkObjs();
      function frame(ts) {
        E.lkRaf = 0; if (E.shut || !lkNow()) { lkStop(); return; }
        if (!t0) t0 = ts; var t = ts - t0, seg = Math.floor(t / (ms + rest)), k = Math.min(1, (t - seg * (ms + rest)) / ms);
        if (seg >= ids.length - 1) { lkStop(); if (E.panel) E.panel.paint(); if (typeof done === "function") done(); return; }
        E.lkPos = seg + k; lkShow(P.looks.between(objs0, l, ids[seg], ids[seg + 1], calm ? (k < 1 ? 0 : 1) : k, { palette: pal() }));
        if (E.panel) E.panel.paint(); E.lkRaf = requestAnimationFrame(frame);
      }
      lkShow(P.looks.stand(objs0, l, ids[0])); E.lkRaf = requestAnimationFrame(frame);
    }
    // one line a look: the mark of the look in hand (a click takes it in hand), its name typed in place, earlier, later, removed
    function lkRow(i) {
      return { ctl: "custom", key: "lk.n." + i, wide: true, label: T("Look") + " " + (i + 1), make: function (ctx, paint) {      // a line of the list of looks, as wide as the card: its name, the user's own words, has room
        var id = function () { var l = lkNow(); return l ? P.looks.ids(l)[i] || "" : ""; };
        var cc = el("button", { type: "button", class: "ed-stc", id: "ed-lk-in-" + i, "aria-pressed": "false" }), f = el("input", { type: "text", class: "pn-in", id: "ed-lk-nm-" + i, maxlength: String(P.looks.LIM.nm), spellcheck: "false", translate: "no", autocomplete: "off" });
        var up = el("button", { type: "button", class: "ib", id: "ed-lk-up-" + i }, [icon(["M6 9l6 6 6-6"])]), x = el("button", { type: "button", class: "ib ed-stx", id: "ed-lk-x-" + i }, [icon(IC.x)]);
        up.title = T("Put this look later"); up.setAttribute("aria-label", colon(T("Put this look later"), String(i + 1))); x.title = T("Remove this look"); x.setAttribute("aria-label", colon(T("Remove this look"), String(i + 1)));
        f.setAttribute("aria-label", colon(T("Name of look"), String(i + 1)));
        cc.addEventListener("click", function () { lkTake(id()); });
        P.inplace.field(f, { max: P.looks.LIM.nm, keep: function (v) { var k = id(); if (!k) return false; lkEdit({ looks: P.looks.rename(lkNow(), k, v) }, { live: true }); return true; },      // the one rule of naming (step EN4)
          empty: say, done: function () { f.value = lkName(id()); } });
        up.addEventListener("click", function () { lkMove(id(), 1); }); x.addEventListener("click", function () { lkRemove(id()); });
        paint(function () {
          var l = lkNow(), k = id(), on = !!k && lkIn() === k; if (document.activeElement !== f) f.value = k ? lkName(k) : "";
          cc.classList.toggle("on", on); cc.setAttribute("aria-pressed", String(on)); cc.style.setProperty("--c", on ? "var(--acc)" : "var(--line-firm)");
          cc.title = on ? T("This look is in hand") : T("Take this look in hand"); cc.setAttribute("aria-label", colon(cc.title, k ? lkName(k) : ""));
          up.disabled = !l || i >= P.looks.ids(l).length - 1;
        });
        return el("span", { class: "ed-strow" }, [cc, f, up, x]);
      } };
    }
    // the Looks card: its looks a line each, "+ Look" in its head, then how they move (Scrub, Moves, Lasts, Play)
    function looksSec() {
      if (!lkCan()) return null;
      var l = lkNow(), n = l ? P.looks.ids(l).length : 0, has = function () { return !!lkNow(); }, rows = [], LK_NAMES = ["Board", "Team", "Print"];
      for (var i = 0; i < n; i++) rows.push(lkRow(i));
      // names to start from (plan step OL-3d; the owner's observation 288, use 5, "Looks for audiences": Board, Team, Print): a press
      // names the look in hand; what each shows is what the user arranges. A name a look already has is not offered again
      rows.push({ ctl: "custom", key: "lk.names", label: "Name it", when: has, make: function (ctx, paint, tiles) {
        var name = function (i) { var l = lkNow(), k = lkIn(), nm = LK_NAMES[i]; if (!l || !k) return; lkEdit({ looks: P.looks.rename(l, k, T(nm)) }, { live: true }); sayOwn(colon(T("Named"), T(nm))); if (E.panel) E.panel.paint(); }, tip = function (nm) { return colon(T("Name the look in hand"), T(nm)); };
        var box = el("span", { class: tiles ? "ed-lkn" : "ed-lknames", id: "ed-lk-names" }), bs;
        if (tiles) { var g9 = tiles({ ctl: "words", id: "ed-lk-name", opts: LK_NAMES.map(function (nm, i) { return [String(i), nm, tip(nm)]; }), pics: { 0: "presentation", 1: "users", 2: "printer" }, act: function (c, i) { name(+i); } }); box.appendChild(g9); bs = Array.prototype.slice.call(g9.children); }      // in the strip's panel, which wears the new form (step PN2c), the panel's own tiles
        else bs = LK_NAMES.map(function (nm, i) { var b = el("button", { type: "button", class: "pn-chip", id: "ed-lk-name-" + i, text: T(nm) }); b.title = tip(nm); b.addEventListener("click", function () { name(i); }); box.appendChild(b); return b; });
        paint(function () { var l = lkNow(), have = l ? P.looks.ids(l).map(function (k) { return P.looks.name(l, k) || ""; }) : []; bs.forEach(function (b, i) { b.hidden = have.indexOf(T(LK_NAMES[i])) >= 0; }); });
        return box; } });
      rows.push({ ctl: "custom", key: "lk.scrub", label: "Scrub", when: has, make: function (ctx, paint) {
        var r = el("input", { type: "range", id: "ed-lk-scrub", min: "0", step: "0.01" });      // the panel's own slider, with no figure beside it
        r.setAttribute("aria-label", T("Scrub between the looks"));
        r.addEventListener("input", function () { lkScrub(+r.value); r.style.setProperty("--at", Math.max(0, Math.min(100, +r.value / +r.max * 100)) + "%"); });
        ["change", "blur"].forEach(function (ev) { r.addEventListener(ev, function () { lkStop(); if (E.panel) E.panel.paint(); }); });
        paint(function () { var l2 = lkNow(), ids = l2 ? P.looks.ids(l2) : []; r.max = String(Math.max(1, ids.length - 1)); if (document.activeElement !== r || E.lkRaf) r.value = String(E.lkPos != null ? E.lkPos : Math.max(0, ids.indexOf(lkIn()))); r.style.setProperty("--at", Math.max(0, Math.min(100, +r.value / +r.max * 100)) + "%"); });
        return el("span", { class: "pn-sl" }, [el("span", { class: "co-sl" }, [r])]); } });
      rows.push({ ctl: "seg", tiles: true, cols: 3, key: "lk.ease", label: "Moves", id: "ed-lk-ease", say: false, when: has, opts: [["soft", "Soft", easeIc("soft"), "Soft: gently in and out"], ["spring", "Spring", easeIc("spring"), "Spring: past its end and back"], ["steady", "Steady", easeIc("steady"), "Steady: evenly"]] });
      rows.push({ ctl: "slider", key: "lk.s", label: "Lasts", id: "ed-lk-s", min: P.looks.LIM.s[0], max: P.looks.LIM.s[1], step: 0.1, unit: "s", dec: 1, say: false, when: has });
      rows.push({ ctl: "button", key: "lk.play", label: "Play", id: "ed-lk-play", icon: IC.play, words: "Play the looks", hint: T(lkTiles() ? "From the first look to the last, here on the dashboard" : "From the first look to the last, here on the slide"), when: has, act: function () { lkPlay(); } });
      return { id: "looks", title: "Looks", note: n ? (lkTiles() ? "The same tiles, arranged more than once. The look in hand is the one you arrange; a step or a click moves the dashboard from one to the next." : "The same things, arranged more than once. The look in hand is the one you arrange; a step, a click or a controller moves the slide from one to the next.") : "Arrange the same things twice or more: the app works out every step in between. Add a look, then move, size, turn or colour things in it.",
        summary: function () { var l2 = lkNow(); return l2 ? P.looks.ids(l2).length + " · " + T(l2.ease === "spring" ? "Spring" : l2.ease === "steady" ? "Steady" : "Soft") : T("None yet"); }, rows: rows,
        add: { words: "Add a look", act: function () { lkAdd(); }, off: function () { var l2 = lkNow(); return !!l2 && P.looks.ids(l2).length >= P.looks.LIM.n; } } };
    }
    // a button that names a look and opens the looks as a menu (the app's one menu): `get()` the look named now ("" none), `put(id)`
    function lkPick(idAttr, label, get, put, none) {
      return function (ctx, paint) {
        var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: idAttr, "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
        b.addEventListener("click", function () {
          if (MENU && MENU.from === b) { menuShut(); return; } var l = lkNow(); if (!l) return; var cur = get();
          var items = (none ? [{ k: "lk-none", t: none, ic: IC.x, s: cur ? "" : "✓", fn: function () { put(""); } }] : []).concat(P.looks.ids(l).map(function (id) { return { k: "lk-" + id, t: lkName(id), key: true, raw: true, ic: IC.looks, s: cur === id ? "✓" : "", fn: function () { put(id); } }; }));
          menuAt(items, b, { kind: idAttr });
        });
        paint(function () { var cur = get(); nm.textContent = cur ? lkName(cur) : T(none || ""); if (cur) nm.setAttribute("translate", "no"); else nm.removeAttribute("translate"); b.setAttribute("aria-label", colon(T(label), nm.textContent)); });
        return b;
      };
    }
    // "This step shows" (observation 145): the look the step in hand (else the first) shows, in the strip's panel
    function stepLookSec() {
      if (!lkNow()) return null;
      var D = lkTiles(), st = function () { var q = stripObj(); return q ? q.steps[stepAt()] || null : null; }, dc = function () { return typeof dStepIn === "function" ? dStepIn() : null; };
      var mk = function () { var c = D ? dc() : null; return D ? (c ? c.mark : "") : stepMk(stepAt()); };
      var get = D ? function () { var c = dc(); try { return c ? D.stepLookOf(c.id) || "" : ""; } catch (e) { return ""; } } : function () { var s = st(); return s && s.lk || ""; };
      var put = function (id) {
        if (D) { var c = dc(); if (!c) return; try { D.stepLookPut(c.id, id); } catch (e) {} dFresh(); if (E.panel) E.panel.paint(); }
        else { var s = st(); if (!s) return; edit(function () { if (id) s.lk = id; else delete s.lk; E.changed = true; }); }
        if (id) sayOwn(colon(T("Step " + mk()) + " " + T("shows"), lkName(id))); else say("This step stays in the look before it.");
      };
      return { id: "steplk", title: function () { return T("Step " + mk() + " shows"); }, summary: function () { var k = get(); return k ? { own: lkName(k) } : T("The look before it"); },
        note: D ? "Walking the steps moves the dashboard to the look each step shows. A step that names none stays in the look before it." : "Walking the steps moves the slide to the look each step shows. A step that names none stays in the look before it.",
        rows: [{ ctl: "custom", key: "lk.step", label: "This step shows", make: lkPick("ed-lk-step", "This step shows", get, put, "The look before it") }] };
    }
    // a thing's panel says the look in hand in one line, and changes it there
    function lookInSec() {
      if (!lkNow()) return null;
      return { id: "lookin", title: "Look in hand", summary: function () { return { own: lkName(lkIn()) }; }, rows: [{ ctl: "custom", key: "lk.in", label: "Arranging", make: lkPick("ed-lk-pick", "Arranging", lkIn, function (id) { lkTake(id); }) }] };
    }
    function lkCtxGet(k) { var l = lkNow(); if (!l) return undefined; return k === "lk.ease" ? l.ease || "soft" : k === "lk.s" ? l.s || P.looks.S0 : undefined; }
    function lkCtxSet(k, v, o) { if (k === "lk.ease") lookPut({ ease: v }); else if (k === "lk.s") lookPut({ s: +v }, { burst: true, live: o && o.live }); if (o && o.live && E.panel) E.panel.paint(); }
