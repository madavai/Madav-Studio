    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: choose, chooseAll, clampMove, focusSel, gestures, hull, inch, inSlide, layBuild, layersSet, least, members, moveNodes, paintLayers,
      redrawOne, tipAt
    uses head.js: AREA, C, chosen, copy, coreOn, cv, E, edit, el, FROM_FILE, IC, icon, isEnd, keep, lockNow, look, LOOKK, NS, O_DASH, objOf, P,
      pushUndo, PX, r2, refresh, sameAs, snap, T, TB_COL0
    uses screen.js: layout, paintTop, say, wordsOf
    uses dash.js: dashMates, dashMove
    uses insert.js: addAt, adjPlace, bendFit, bends, boxQ, boxS, dots, dotsOff, endsPlace, ffGhost, ffPress, freeMake, ghostLine, holders, isLine,
      jBox, jDot, joined, jSite, lineL, linePut, MARGIN, ownSize, ptsBox, ptsEnd, ptsMenu, ptsOn, ptsPlace, ptsPut, ptsRuns, rejoinAll, resite,
      toolSet, trail
    uses drawing.js: bbox, chPress, drawOver, frameBox, in2, isPlace, nameOf, placeDress, placeNow, placeView, rulers, slideWords, snapIn, snapV, un
    uses typing.js: brushSet, canType, cropEnd, cropMove, drawOpts, growHand, headsLay, lineOf, lookFor, picFile, picReplace, typeEnd, typeStart
    uses tables.js: tbAt, tbAutos, tbBox, tbDrag, tbDrop, tbEdit, tbGeo, tbHover, tbLay, tbMenu, tbNow, tbOf, tbPick, tbRow0, tbRowsH, tbSaid, tbSel,
      tbSized, tbWhole
    uses tabletools.js: tbLookGive
    uses steps.js: act, chipAt, chipPress, menu, menuShut, nameEnd, stepDrop, stepToggle, stripObj, trigDrop, trigEnd, trigToggle
    uses stepparts.js: ptPress
    uses chartpart.js: cpPress
    uses sketch.js: skMove, skPress, skUp
    uses ends.js: endTake, playEnd
    uses layoutcard.js: placeCan, placeGo
    uses sections.js: basicsLogo, onBasics, onOv
    uses panel.js: isHead, logoTake, paintHead, paintPanel
    uses dashpanel.js: dashHide, dashPick, dFresh, dIc, dRows
    uses dashmany.js: dMany
    uses files.js: fileTake, sheetTake
    */
    // ---- the gestures on the slide (ported from the old screen's preview): choose, add with Shift, a marquee, move, size by eight
    // handles, turn by the handle above, smart guides (below), a tenth of an inch the snap where nothing is near (Alt free); never
    // off the slide: an area (the title, the subtitle, the place for content, the page number, a logo box, a box) stays whole on it, any
    // other thing keeps its middle on it
    function inch(e) { var r = E.over.getBoundingClientRect(); return { x: (e.clientX - r.left) / E.ppi, y: (e.clientY - r.top) / E.ppi }; }
    function members(id) { var q = objOf(id); if (!q || !q.g) return [id]; return (cv().objs || []).filter(function (x) { return x.g === q.g && !x.hide; }).map(function (x) { return x.id; }); }
    // ---- the list of everything on the page (round step R16; the owner's observation 52: "a button on the editing screen's top line
    // opens a floating panel beside the slide: each thing with its name, an eye to hide or show it, a drag to change the order, a click to
    // choose, a double click to rename"). Top first, as a presentation program's list; a group is a heading with its members under it.
    // What is hidden is the thing's own `hide` (left out when the page is read, presented and written to a file); its name its own `nm`.
    // On a slide the theme's parts stand under the slide's own, in the theme's order (a part is never put in another order).
    function layName(q) {
      if (q.nm) return q.nm;
      if (q.k === "text" || q.k === "title" || q.k === "subtitle") { var t = q.k === "text" ? ((q.paras || [])[0] || {}).t : q.t; t = String(t || "").replace(/\s+/g, " ").trim(); if (t) return t.length > 32 ? t.slice(0, 31) + "…" : t; }
      return T(nameOf(q));
    }
    function layOwn(q) { return E.dash ? "" : layName(Object.assign({}, q, { nm: "" })); }      // the name a thing has by its words or its kind; a tile's is the engine's to say
    function layIc(q) { return q.k === "text" || q.k === "title" || q.k === "subtitle" ? IC.text : q.k === "pic" || q.k === "logo" ? IC.pic : q.k === "icon" ? IC.star : q.k === "table" ? IC.table : q.k === "chart" ? IC.chart : q.k === "steps" ? IC.steps : q.k === "html" ? IC.code : q.k === "num" ? IC.num : q.k === "main" || q.k === "box" ? IC.box : IC.shape; }
    function layEye(q) { return q.k !== "main"; }      // the main area is the page's guide: never hidden
    function layMoves(q) { return !(E.mode === "slide" && q.of === "theme"); }
    // the page as units, top first: { key, g?, ids (top first), part }
    function layUnits() {
      var objs = cv().objs || [], out = [], seen = {};
      for (var i = objs.length - 1; i >= 0; i--) {
        var q = objs[i]; if ((q.k === "main" && E.mode === "slide") || C.stepsHid(q)) continue;
        if (q.g && layMoves(q)) { if (seen[q.g]) continue; seen[q.g] = 1; out.push({ key: "g" + q.g, g: q.g, ids: objs.filter(function (x) { return x.g === q.g && layMoves(x); }).map(function (x) { return x.id; }).reverse() }); }
        else out.push({ key: "o" + q.id, ids: [q.id], part: !layMoves(q) });
      }
      return out;
    }
    // the list is a view of the one right pane (step AS1, observation 299: "why can't we show this on the right panel itself?"): the
    // layers button turns the pane into "Everything on this page" (its head, its ×, its width); closed, the pane shows again what it
    // showed (a pane put away is put away again); a thing chosen in the list shows its cards, the list one click away (the layers button
    // of the top line or of the pane's head)
    function layersSet(on) {
      on = !!on; var was = !!E.layOn; E.layOn = on; E.laySig = "";
      if (E.lay && E.pane && on !== was) {
        if (on) { E.layAway = E.pane.classList.contains("off"); if (E.layAway) { E.pane.classList.remove("off"); E.pane.inert = false; } E.pane.textContent = ""; E.pane.appendChild(E.lay); E.panelKind = ""; E.panel = null; if (E.layAway) layout(true); }
        else { if (E.lay.parentNode) E.lay.remove(); E.panelKind = ""; E.panel = null; if (E.layAway) { E.pane.classList.add("off"); E.pane.inert = true; } paintPanel(); if (E.layAway) layout(true); E.layAway = false; }
      }
      paintLayers(); paintTop(); if (on && E.lay) { var f = E.lay.querySelector(".ed-lr"); if (f) f.focus({ preventScroll: true }); }
    }
    // the rows of the list, one builder for a slide and a dashboard (step AF-E2, audit AU2 F3, row 37): a slide's things as units (a
    // group a heading with its members), a dashboard's tiles by the rule PORTAL.cards.rows (plan step U3), each tab a heading. A row is
    // values: { id, name, ic, hidden, on, moves, eye, own (the user's words: translate="no"), tab }
    function layRec(q) { return { id: q.id, name: layName(q), ic: layIc(q), hidden: !!q.hide, on: E.sel.indexOf(q.id) >= 0, moves: layMoves(q), eye: layEye(q), own: !!(q.nm || q.k === "text" || q.k === "title" || q.k === "subtitle") }; }
    function layList() {
      if (E.dash) {
        var rows = dRows(), sel = "", tabs = rows.some(function (r) { return r.tab; }), tab = null, out = [], M9 = dMany(); try { sel = M9 ? M9.ids : [O_DASH.api.sel()]; } catch (e) { sel = []; }
        rows.forEach(function (r) {
          if (tabs && r.tab !== tab) { tab = r.tab; out.push({ head: tab || "Main", own: !!tab }); }
          out.push({ key: "o" + r.id, ids: [r.id], rec: { id: r.id, name: r.name, ic: dIc(r.kind), hidden: !!r.hidden, on: sel.indexOf(r.id) >= 0, moves: true, eye: true, own: true, tab: r.tab || "" } });
        });
        return { units: out, sig: JSON.stringify([rows, sel, coreOn("dashname")]), n: rows.length };
      }
      var units = layUnits();
      units.forEach(function (u) { if (u.g) u.recs = u.ids.map(objOf).filter(Boolean).map(layRec); else u.rec = layRec(objOf(u.ids[0])); });
      return { units: units, n: units.reduce(function (a, u) { return a + (u.g ? u.recs.length : 1); }, 0), sig: JSON.stringify([E.which, E.sel, units.map(function (u) { return [u.key, u.ids, u.part]; }), coreOn("dashname"), (cv().objs || []).map(function (q) { return [q.id, q.nm || "", q.hide ? 1 : 0, q.k === "text" ? ((q.paras || [])[0] || {}).t : q.t || ""]; })]) };
    }
    function paintLayers() {
      if (E.layB) { E.layB.classList.toggle("on", !!E.layOn); E.layB.setAttribute("aria-pressed", String(!!E.layOn)); }
      if (!E.lay) return;
      E.lay.hidden = !E.layOn; if (!E.layOn || P.reorder.on() || E.layNaming) return;
      var got = layList(); if (got.sig === E.laySig) return; E.laySig = got.sig;
      var L = E.layL, had = document.activeElement && L.contains(document.activeElement) ? document.activeElement.getAttribute("data-id") || document.activeElement.getAttribute("data-g") : null;
      L.textContent = "";
      function row(r, inG) {
        var li = el("li", { class: "ed-lr" + (r.on ? " on" : "") + (r.hidden ? " off" : "") + (inG ? " in" : "") + (r.moves ? "" : " part"), "data-id": r.id, "data-tab": r.tab != null ? r.tab : null, tabindex: "-1", role: "treeitem", "aria-selected": String(r.on), "aria-level": inG ? "2" : "1" });
        li.appendChild(el("span", { class: "ed-lgrip", "aria-hidden": "true" }, r.moves ? [icon(IC.grip)] : []));
        li.appendChild(el("span", { class: "ed-lic", "aria-hidden": "true" }, [icon(r.ic)]));
        li.appendChild(el("span", { class: "ed-ln", text: r.name, translate: r.own ? "no" : null, title: r.moves ? null : T("Part of the theme") }));
        if (r.eye) li.appendChild(el("button", { type: "button", class: "ed-le", "data-eye": r.id, "aria-pressed": String(!r.hidden), title: T(r.hidden ? "Show" : "Hide"), "aria-label": T(r.hidden ? "Show" : "Hide") }, [icon(r.hidden ? IC.eyeOff : IC.eye)]));
        return li;
      }
      got.units.forEach(function (u) {
        if (u.head != null) { L.appendChild(el("li", { class: "ed-ltab", role: "presentation" }, [el("span", { translate: u.own ? "no" : null, text: u.head })])); return; }
        if (!u.g) { L.appendChild(row(u.rec, false)); return; }
        var all = u.recs, vis = all.filter(function (r) { return !r.hidden; }), on = vis.length && vis.every(function (r) { return r.on; }), off = all.every(function (r) { return r.hidden; });
        var gl = el("li", { class: "ed-lr ed-lg" + (on ? " on" : "") + (off ? " off" : ""), "data-g": String(u.g), tabindex: "-1", role: "treeitem", "aria-selected": String(!!on), "aria-expanded": "true", "aria-level": "1" }, [
          el("span", { class: "ed-lgrip", "aria-hidden": "true" }, [icon(IC.grip)]), el("span", { class: "ed-lic", "aria-hidden": "true" }, [icon(IC.layers)]), el("span", { class: "ed-ln", text: T("Group") + " · " + all.length }),
          el("button", { type: "button", class: "ed-le", "data-eye-g": String(u.g), "aria-pressed": String(!off), title: T(off ? "Show" : "Hide"), "aria-label": T(off ? "Show" : "Hide") }, [icon(off ? IC.eyeOff : IC.eye)])]);
        var ul = el("ul", { class: "ed-lsub", role: "group" }); all.forEach(function (r) { ul.appendChild(row(r, true)); }); gl.appendChild(ul); L.appendChild(gl);
      });
      var n = got.n; E.layN.textContent = E.dash ? (n === 1 ? T("1 tile") : n + " " + T("tiles")) : (n === 1 ? T("1 thing") : T(n + " things"));
      // what the list's foot says: its order, and a double click renames only where Rename by a double click is on (AF-A's rule)
      if (E.layNote) E.layNote.textContent = T((E.dash ? "Each tab's tiles in their order. " : "Top first. ") + (coreOn("dashname") ? "Drag to change the order; a double click renames." : "Drag to change the order."));
      var first = L.querySelector(".ed-lr.on") || L.querySelector(".ed-lr"); if (first) first.tabIndex = 0;
      if (had) { var back = L.querySelector('[data-id="' + had + '"],[data-g="' + had + '"]'); if (back) { back.tabIndex = 0; back.focus({ preventScroll: true }); } }
    }
    function layHide(ids, hide) {
      if (E.dash) { dashHide(ids, hide); return; }
      edit(function () { ids.forEach(function (id) { var q = objOf(id); if (!q || !layEye(q)) return; if (hide) q.hide = 1; else delete q.hide; }); E.sel = E.sel.filter(function (id) { var q = objOf(id); return q && !q.hide; }); E.changed = true; });
      say(hide ? "Hidden: it is left out where the page is read, presented and written to a file." : "Shown again.");
    }
    function layPick(li, e) {
      if (E.dash) { if (e && (e.shiftKey || e.ctrlKey || e.metaKey) && O_DASH.api.manyPress(li.getAttribute("data-id"))) { dFresh(); paintLayers(); return; } dashPick(li.getAttribute("data-id")); return; }      // with Shift one more tile of the tab that shows (step PC1b)
      var ids = li.hasAttribute("data-g") ? layUnits().filter(function (u) { return String(u.g) === li.getAttribute("data-g"); }).map(function (u) { return u.ids; })[0] || [] : [li.getAttribute("data-id")];
      ids = ids.filter(function (id) { var q = objOf(id); return q && !q.hide; });
      if (!ids.length) { say("A hidden thing is not chosen: show it with its eye first."); return; }
      if (e && (e.shiftKey || e.ctrlKey || e.metaKey)) ids = C.picked(E.sel, ids);
      var many = !!(e && (e.shiftKey || e.ctrlKey || e.metaKey)); choose(ids); paintTop();
      // its cards show in the pane a moment later (AS1), so a double click still renames it; several chosen: the list stays
      if (!many) { clearTimeout(E.layShut); E.layShut = setTimeout(function () { E.layShut = 0; if (E.layOn && !E.layNaming) layersSet(false); }, 300); }
    }
    // the order: a unit put before another (top first), or a member of a group among its group's members; one step of Undo
    // the order: a unit (or a member within its group) put just above (`after` false) or just below another row's thing; only what was moved
    // moves (a group whose members stand apart keeps them where they stand); one step of Undo
    function layOrder(key, toKey, after) {
      if (E.dash) {                                                   // a dashboard's tile among its tab's tiles, its order where the dashboard reads (step AF-E2)
        var me = key.slice(1), mates = dashMates(me), k = mates.indexOf(me), a = mates.indexOf(toKey.slice(1)); if (k < 0 || a < 0 || key.charAt(0) !== "o") return;
        var pos = after ? a + 1 : a; if (k < pos) pos--; dashMove(me, pos); paintLayers(); return;
      }
      var units = layUnits(), idsOf = function (k) { var u = units.filter(function (x) { return x.key === k; })[0]; return u ? u.ids : k.charAt(0) === "o" ? [k.slice(1)] : []; };
      var src = idsOf(key), dst = idsOf(toKey); if (!src.length || !dst.length || src.some(function (id) { return dst.indexOf(id) >= 0; })) return;
      edit(function () {
        var objs = cv().objs, mov = objs.filter(function (q) { return src.indexOf(q.id) >= 0; }), rest = objs.filter(function (q) { return src.indexOf(q.id) < 0; });
        var at = rest.map(function (q, n) { return dst.indexOf(q.id) >= 0 ? n : -1; }).filter(function (n) { return n >= 0; }); if (!at.length) return;
        var pos = after ? Math.min.apply(null, at) : Math.max.apply(null, at) + 1;      // below: under its lowest thing; above: over its highest
        if (E.mode === "slide") { var lead = rest.filter(function (q) { return !layMoves(q); }).length; pos = Math.max(pos, lead); }      // never under the theme's parts
        var got = rest.slice(0, pos).concat(mov, rest.slice(pos)); if (got.length !== objs.length) return;
        objs.length = 0; got.forEach(function (q) { objs.push(q); }); E.changed = true;
      });
    }
    function layKeyOf(li) { return li.hasAttribute("data-g") ? "g" + li.getAttribute("data-g") : "o" + li.getAttribute("data-id"); }
    function layName0(li) {
      if (!coreOn("dashname")) return;                                // Rename by a double click, asked where it is offered (AF-A's rule)
      var id = li.getAttribute("data-id"), q = id && (E.dash ? dRows().filter(function (r) { return r.id === id; })[0] : objOf(id)); if (!q) return;
      // by the one rule of naming in place (step EN4). A thing of a slide has its own name by its kind or its words: typed, it takes the given one off
      var sp = li.querySelector(".ed-ln"), own = layOwn(q); if (!sp) return;
      E.layNaming = true;
      P.inplace.edit(sp, { was: E.dash ? q.name : layName(q), max: E.dash ? 80 : 60, cls: "ed-lin", id: "ed-lay-name", label: T("Its name"),
        keep: function (v) {
          if (E.dash) { var why = ""; try { why = O_DASH.api.name(id, v); } catch (x) { why = "This tile could not take it."; } dFresh(); say(why || "Renamed."); return !why; }
          edit(function () { var x = objOf(id); if (!x) return; if (v === own) delete x.nm; else x.nm = v; E.changed = true; }); say(v === own ? "Its own name is taken off." : "Renamed."); return true;
        },
        own: own, how: E.dash ? "The Title in its panel gives back its own." : "", empty: say,
        done: function () { E.layNaming = false; E.laySig = ""; paintLayers(); var b = E.layL.querySelector('[data-id="' + id + '"]'); if (b) b.focus({ preventScroll: true }); } });
    }
    function layBuild() {
      var head = el("div", { class: "ed-ph fl-ph ed-lh" }, [el("span", { class: "ed-hic", "aria-hidden": "true" }, [icon(IC.layers)]), el("span", { class: "ed-hnw" }, [el("b", { class: "ed-hn", text: E.dash ? "Everything on this dashboard" : "Everything on this page" }), E.layN = el("span", { class: "ed-hw", id: "ed-lay-ct" })])]);
      var x = el("button", { type: "button", class: "ib ed-px", id: "ed-lay-x", title: T("Close"), "aria-label": T("Close") }, [icon(IC.x)]); x.addEventListener("click", function () { layersSet(false); E.over.focus({ preventScroll: true }); }); head.appendChild(x);
      E.layL = el("ol", { class: "ed-ll", id: "ed-lay-list", role: "tree", "aria-label": T("Everything on this page") });
      var showAll = el("button", { type: "button", class: "tb", id: "ed-lay-all", text: "Show all" });
      showAll.addEventListener("click", function () { if (E.dash) { dashHide(dRows().filter(function (r) { return r.hidden; }).map(function (r) { return r.id; }), false); return; } var ids = (cv().objs || []).filter(function (q) { return q.hide && layEye(q); }).map(function (q) { return q.id; }); if (ids.length) layHide(ids, false); });
      E.lay = el("div", { class: "ed-lv", id: "ed-lay", role: "region", "aria-label": T(E.dash ? "Everything on this dashboard" : "Everything on this page"), hidden: "" }, [head, el("div", { class: "ed-pb ed-lb" }, [E.layL]), el("div", { class: "ed-lf" }, [E.layNote = el("p", { class: "pn-note" }), showAll])]);
      var L = E.layL;
      ["keydown", "keyup", "paste", "copy", "cut"].forEach(function (k) { E.lay.addEventListener(k, function (e) { if (k === "keydown") layKey(e); e.stopPropagation(); }); });
      L.addEventListener("click", function (e) {
        var eb = e.target.closest(".ed-le"); if (eb) { e.stopPropagation(); var g = eb.getAttribute("data-eye-g"), ids = g ? layUnits().filter(function (u) { return String(u.g) === g; }).map(function (u) { return u.ids; })[0] || [] : [eb.getAttribute("data-eye")]; var hide = eb.getAttribute("aria-pressed") === "true"; layHide(ids, hide); return; }
        var li = e.target.closest(".ed-lr"); if (li) layPick(li, e);
      });
      L.addEventListener("dblclick", function (e) { clearTimeout(E.layShut); E.layShut = 0; var li = e.target.closest(".ed-lr"); if (li && li.hasAttribute("data-id") && !e.target.closest(".ed-le")) layName0(li); });
      // a drag by the row, or Alt and an arrow, among the rows of its own level (a dashboard's tile among its own tab's): the app's one drag (step EN10)
      P.reorder(L, { of: ".ed-lr:not(.part)", not: ".ed-le", key: layKeyOf, keys: function (li) { var id = li.getAttribute("data-id"), q = id && objOf(id); return q && !layMoves(q) ? [] : [layKeyOf(li)]; },
        to: function (li) { return Array.prototype.filter.call(li.parentNode.children, function (c) { return c.matches(".ed-lr:not(.part)") && c.getAttribute("data-tab") === li.getAttribute("data-tab"); }); },
        land: function (keys, to, after, at) {
          function now() { return E.dash ? "" : cv().objs.map(function (q) { return q.id; }).join(); }
          var li = Array.prototype.filter.call(at.parentNode.children, function (c) { return c.matches(".ed-lr") && layKeyOf(c) === keys[0]; })[0], nm = li && li.querySelector(".ed-ln"), was = now(); nm = nm ? nm.textContent : "";
          E.laySig = ""; layOrder(keys[0], to, after); if (nm && was !== now()) say("Moved: " + nm);      // a dashboard says its own
        } });
    }      // mounted in the pane by layersSet (AS1), never a box of its own

    // the keys of the list: the arrows walk it, Enter or Space chooses, F2 renames, H hides or shows, Alt and an arrow moves a row
    function layKey(e) {
      var li = e.target.closest && e.target.closest(".ed-lr"); if (!li || e.target.tagName === "INPUT") return;
      var rows = Array.prototype.slice.call(E.layL.querySelectorAll(".ed-lr")), i = rows.indexOf(li);
      if (e.key === "Escape") { e.preventDefault(); layersSet(false); E.over.focus({ preventScroll: true }); return; }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); var nx = rows[i + (e.key === "ArrowDown" ? 1 : -1)]; if (nx) { rows.forEach(function (r) { r.tabIndex = -1; }); nx.tabIndex = 0; nx.focus({ preventScroll: true }); } return; }
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); layPick(li, e); var b2 = E.layL.querySelector(li.hasAttribute("data-g") ? '[data-g="' + li.getAttribute("data-g") + '"]' : '[data-id="' + li.getAttribute("data-id") + '"]'); if (b2) b2.focus({ preventScroll: true }); return; }
      if (e.key === "F2" && li.hasAttribute("data-id")) { e.preventDefault(); layName0(li); return; }
      if ((e.key === "h" || e.key === "H") && !e.ctrlKey && !e.metaKey) { e.preventDefault(); var eb = li.querySelector(":scope > .ed-le"); if (eb) eb.click(); }
    }
    // Ctrl+A: the page's things that show, a slide's own (a part of its theme is chosen by itself), as dragging a frame round them all does (step FX27)
    function chooseAll() { if (E.dash || lockNow()) return; var ids = (cv().objs || []).filter(function (q) { return !q.hide && q.k !== "main" && q.k !== "page" && !C.stepsHid(q) && !(E.mode === "slide" && q.of === "theme"); }).map(function (q) { return q.id; }); if (ids.length) { choose(ids); focusSel(); } }
    function choose(ids, quiet) {
      playEnd();
      if (E.typing && !(ids.length === 1 && ids[0] === E.typing.id)) typeEnd();
      if (E.crop && ids.indexOf(E.crop) < 0) cropEnd();
      if (E.tb && !(ids.length === 1 && ids[0] === E.tb.id)) E.tb = null;      // a table's cells are chosen only while it is the one thing chosen
      if (E.pts && !(ids.length === 1 && ids[0] === E.pts.id)) E.pts = null;      // a shape's points are in hand only while it is the one thing chosen (round step R15)
      var sp0 = stripObj(); if ((E.stepIn || E.naming) && !(sp0 && ids.length === 1 && ids[0] === sp0.id)) { if (E.naming) nameEnd(true); E.stepIn = ""; }      // a step is in hand, and named, only while the strip is the one thing chosen (step S14b)
      var tgOwn = E.dt ? [E.dt.id] : ids;                              // a tile's thing in hand: the click in hand is its tile's (plan step OL-3b)
      if ((E.trigIn || E.trigPend) && !(tgOwn.length === 1 && tgOwn[0] === (E.trigIn || (E.trigPend || {}).id))) trigEnd();      // what a click acts on is in hand only while its thing is the one chosen (step S14c)
      E.sel = ids.filter(function (id, i, a) { return a.indexOf(id) === i && objOf(id); }); drawOver(); rulers(); if (!quiet) paintPanel(); paintLayers();
    }
    function focusSel() { var f = (E.sel.length ? E.over.querySelector('.ed-o[data-id="' + E.sel[0] + '"]') : null) || E.over; if (document.activeElement !== f) f.focus({ preventScroll: true }); }      // (asked only when it is not there already: a focus lays the page out)
    function least(q) { var K = C.KINDS[q.k] || { least: [0.05, 0.05] }; return q.k === "shape" && C.LINES.indexOf(q.p) >= 0 ? [0, 0] : K.least; }
    // ---- smart guides (plan step S6b; the owner's observation 24b: "lines when edges or centres line up with another shape or the
    // slide, equal-spacing arrows when three shapes are evenly spaced, and while resizing a box snaps to the same width or height as a
    // box"). Where a thing goes and what is drawn is the canvas's one rule on plain boxes (PORTAL.canvas.snap); this screen says what
    // stands round the thing and draws what the rule returns on its own layer. A turned thing counts by the box round it; a group, or
    // several things chosen, as one thing by the box round them all
    function hull(q) {
      if (!q.rot) return { x: q.x, y: q.y, w: q.w, h: q.h };
      var t = q.rot * Math.PI / 180, c = Math.abs(Math.cos(t)), s = Math.abs(Math.sin(t)), w = q.w * c + q.h * s, h = q.w * s + q.h * c;
      return { x: q.x + q.w / 2 - w / 2, y: q.y + q.h / 2 - h / 2, w: w, h: h };
    }
    function hullOf(list) { return bbox(list.map(hull)); }
    // what a moved or sized thing may line up with: every other thing drawn on the page (lined up with, spaced against, sized as), and
    // the frames it is only lined up with: the slide and its main area (a theme's main page has it as a thing; a slide, in the theme it wears)
    function around(skip) {
      var S = C.size(look()), A = { others: [], frames: [{ x: 0, y: 0, w: S.w, h: S.h }] };
      (E.drawn || []).forEach(function (q) { if (skip.indexOf(q.id) >= 0) return; if (q.k === "main") A.frames.push(hull(q)); else A.others.push(hull(q)); });
      var m = E.mode === "slide" && E.W ? (C.canvas(E.W.doc, "main").objs || []).filter(function (q) { return q.k === "main" && !q.hide; })[0] : null;
      if (m) A.frames.push({ x: m.x, y: m.y, w: m.w, h: m.h });
      return A;
    }
    // what the rule says to draw, on the screen's layer in the brand colour (a pale edge under it, so it reads on any ground): a line
    // through everything that shares it, an arrow in each of two equal gaps, an equal mark on each thing of one size. `M.sizes` name
    // their boxes ({ axis, boxes: [{ x, y, w, h, rot? }] }); nothing given: what was drawn goes
    function marks(M) {
      var old = E.over.querySelector(".ed-marks"); if (old) old.remove();
      if (!M || !((M.guides || []).length + (M.gaps || []).length + (M.sizes || []).length)) return;
      var z = E.ppi, S = C.size(look()), s = document.createElementNS(NS, "svg"), under = "";
      s.setAttribute("class", "ed-marks"); s.setAttribute("aria-hidden", "true"); s.setAttribute("width", String(S.w * z)); s.setAttribute("height", String(S.h * z));
      function px(v) { return Math.round(v * z * 100) / 100; }
      function path(cls, d, own) { var p = document.createElementNS(NS, "path"); p.setAttribute("class", cls); p.setAttribute("d", d); if (!own) under += d; return p; }      // `under`: every line once more, pale, beneath them all
      var top = [];
      (M.guides || []).forEach(function (g) {                         // a line a little past the things it runs through, never past the slide
        var len = (g.axis === "x" ? S.h : S.w) * z, a = Math.max(Math.min(0, px(g.from)), px(g.from) - 8), b = Math.min(Math.max(len, px(g.to)), px(g.to) + 8), at = Math.round(g.at * z) + 0.5;
        top.push(path("ed-guide " + (g.axis === "x" ? "v" : "h"), g.axis === "x" ? "M" + at + " " + a + "V" + b : "M" + a + " " + at + "H" + b));
      });
      (M.gaps || []).forEach(function (g) {                           // an arrow from one thing to the next, its heads where the gap has room for them; beside a line that runs where it would lie
        var a = px(g.from), b = px(g.to), at = Math.round(g.at * z) + 0.5, hd = b - a >= 16 ? 5 : 0, d;
        if (b - a < 2) return;
        if ((M.guides || []).some(function (l) { return l.axis !== g.axis && Math.abs(Math.round(l.at * z) + 0.5 - at) < 7; })) at += 9;
        if (g.axis === "x") d = "M" + a + " " + at + "H" + b + (hd ? "M" + (a + hd) + " " + (at - hd) + "L" + a + " " + at + "L" + (a + hd) + " " + (at + hd) + "M" + (b - hd) + " " + (at - hd) + "L" + b + " " + at + "L" + (b - hd) + " " + (at + hd) : "M" + a + " " + (at - 3) + "v6M" + b + " " + (at - 3) + "v6");
        else d = "M" + at + " " + a + "V" + b + (hd ? "M" + (at - hd) + " " + (a + hd) + "L" + at + " " + a + "L" + (at + hd) + " " + (a + hd) + "M" + (at - hd) + " " + (b - hd) + "L" + at + " " + b + "L" + (at + hd) + " " + (b - hd) : "M" + (at - 3) + " " + a + "h6M" + (at - 3) + " " + b + "h6");
        top.push(path("ed-gap " + (g.axis === "x" ? "h" : "v"), d));
      });
      (M.sizes || []).forEach(function (m) {                          // across each thing of one size: a measure line with a small "=" in its middle, just outside it (on its other side where the slide ends)
        (m.boxes || []).forEach(function (q) {
          var x0 = px(q.x), y0 = px(q.y), w = px(q.w), h = px(q.h), tf = q.rot ? "rotate(" + q.rot + " " + (x0 + w / 2) + " " + (y0 + h / 2) + ")" : "", d, cx, cy;
          if (m.axis === "w") { cy = Math.round(y0 - 13 < 8 && !q.rot ? y0 + h + 13 : y0 - 13) + 0.5; cx = x0 + w / 2; d = "M" + x0 + " " + cy + "H" + (x0 + w) + "M" + (x0 + 0.5) + " " + (cy - 4) + "v8M" + (x0 + w - 0.5) + " " + (cy - 4) + "v8"; }
          else { cx = Math.round(x0 - 13 < 8 && !q.rot ? x0 + w + 13 : x0 - 13) + 0.5; cy = y0 + h / 2; d = "M" + cx + " " + y0 + "V" + (y0 + h) + "M" + (cx - 4) + " " + (y0 + 0.5) + "h8M" + (cx - 4) + " " + (y0 + h - 0.5) + "h8"; }
          var g = document.createElementNS(NS, "g"); g.setAttribute("class", "ed-eq " + m.axis); if (tf) g.setAttribute("transform", tf);
          if (tf) g.appendChild(path("ed-mku", d, true));               // a turned thing's mark is turned with it, its pale edge too
          g.appendChild(path("ed-eql", d, !!tf));
          var chip = document.createElementNS(NS, "rect"); chip.setAttribute("class", "ed-eqc"); chip.setAttribute("x", String(cx - 7)); chip.setAttribute("y", String(cy - 6)); chip.setAttribute("width", "14"); chip.setAttribute("height", "12"); chip.setAttribute("rx", "6"); g.appendChild(chip);
          g.appendChild(path("ed-eqs", "M" + (cx - 3) + " " + (cy - 1.5) + "h6M" + (cx - 3) + " " + (cy + 1.5) + "h6", true));
          top.push(g);
        });
      });
      if (under) { var u = document.createElementNS(NS, "path"); u.setAttribute("class", "ed-mku"); u.setAttribute("d", under); s.appendChild(u); }
      top.forEach(function (n) { s.appendChild(n); });
      E.over.appendChild(s);
    }
    // the marks a gesture shows are those that still hold once the thing is where it may be: what the slide's edge held back on an
    // axis (`okX`, `okY`: that axis stands where the rule put it) shows nothing on that axis
    function marksFor(res, okX, okY, boxes) {
      if (!res) return null;
      return { guides: res.guides.filter(function (g) { return g.axis === "x" ? okX : okY; }), gaps: res.gaps.filter(function (g) { return g.axis === "x" ? okX : okY; }),
        sizes: res.sizes.filter(function (m) { return m.axis === "w" ? okX : okY; }).map(function (m) { return { axis: m.axis, boxes: boxes(m) }; }) };
    }
    function tipAt(t, e) { var r = E.tipBox || (E.tipBox = E.wrap.getBoundingClientRect());      // where the stage's room stands, read once a gesture (plan step PF2: read at every move, it laid the page out at every move)
      E.tip.textContent = t; E.tip.style.left = Math.min(r.width - 40, e.clientX - r.left + 12) + "px"; E.tip.style.top = Math.max(-28, e.clientY - r.top + 12) + "px"; E.tip.classList.add("on"); }
    function clampMove(list, dx, dy) {                                // the shift every thing chosen can take without leaving the slide
      var S = C.size(look()), lo = [-Infinity, -Infinity], hi = [Infinity, Infinity];
      list.forEach(function (q) {
        if (AREA[q.k] && !q.sp) { lo[0] = Math.max(lo[0], -q.x); hi[0] = Math.min(hi[0], S.w - q.w - q.x); lo[1] = Math.max(lo[1], -q.y); hi[1] = Math.min(hi[1], S.h - q.h - q.y); }      // a file's own title (step S8) is a thing of its slide: its middle on the slide
        else { lo[0] = Math.max(lo[0], -(q.x + q.w / 2)); hi[0] = Math.min(hi[0], S.w - q.x - q.w / 2); lo[1] = Math.max(lo[1], -(q.y + q.h / 2)); hi[1] = Math.min(hi[1], S.h - q.y - q.h / 2); }
      });
      return [Math.max(lo[0], Math.min(hi[0], dx)), Math.max(lo[1], Math.min(hi[1], dy))];
    }
    function inSlide(q) {                                             // an area wholly inside, no smaller than it can be read; any other thing's middle on the slide
      var S = C.size(look()), L0 = least(q);
      if (AREA[q.k] && !q.rot && !q.sp) { q.w = r2(Math.max(L0[0], Math.min(q.w, S.w))); q.h = r2(Math.max(L0[1], Math.min(q.h, S.h))); q.x = r2(Math.max(0, Math.min(q.x, S.w - q.w))); q.y = r2(Math.max(0, Math.min(q.y, S.h - q.h))); }
      else { q.x = r2(Math.max(-q.w / 2, Math.min(q.x, S.w - q.w / 2))); q.y = r2(Math.max(-q.h / 2, Math.min(q.y, S.h - q.h / 2))); }
      return q;
    }
    function moveNodes(list) {                                        // while dragging only the moved things' places change; the whole is drawn on release
      var D = E.draw, z = E.ppi;
      list.forEach(function (q) {
        Array.prototype.forEach.call(D.querySelectorAll('[data-cv="' + q.id + '"],[data-cv-back="' + q.id + '"]'), function (n) { n.style.left = q.x * PX + "px"; n.style.top = q.y * PX + "px"; n.style.width = q.w * PX + "px"; n.style.height = q.h * PX + "px"; n.style.rotate = q.rot ? q.rot + "deg" : ""; });
        var f = E.over.querySelector('.ed-o[data-id="' + q.id + '"]'); if (f) { var b = frameBox(q); f.style.left = b.left + "px"; f.style.top = b.top + "px"; f.style.width = b.w + "px"; f.style.height = b.h + "px"; f.style.rotate = q.rot ? q.rot + "deg" : ""; if (isLine(q)) endsPlace(f, q); else if (ptsOn(q)) ptsPlace(f, q); else if (q.k === "shape") adjPlace(f, q); }
      });
      headsLay();
      var bx = E.over.querySelector(".ed-box"), bb = bbox(list); if (bx && bb) { bx.style.left = bb.x * z + "px"; bx.style.top = bb.y * z + "px"; bx.style.width = bb.w * z + "px"; bx.style.height = bb.h * z + "px"; }
      var tx = E.over.querySelector(".ed-tb"), tq = tx ? list.filter(function (q) { return q.id === tx.getAttribute("data-id"); })[0] : null; if (tq) { tx.style.left = tq.x * z + "px"; tx.style.top = tq.y * z + "px"; }      // a table's tools go with it
    }
    function redrawOne(list) {                                        // a thing sized or turned is drawn again alone, in its place in the drawing
      if (PORTAL.ledger) PORTAL.ledger.did("redrawOne"); var D = E.draw, opt = drawOpts();
      list.forEach(function (q) {
        var old = D.querySelector('[data-cv="' + q.id + '"]'); if (!old) return;
        var src = E.which === "main" && (q.k === "title" || q.k === "subtitle") ? Object.assign({}, q, { t: q.k === "title" ? wordsOf("main").title : wordsOf("main").lead }) : q;
        if (E.mode === "slide" && isHead(q) && !q.t && !(E.typing && E.typing.id === q.id)) src = Object.assign({}, q, { t: T(slideWords(q)) });
        var plc = q.k === "text" && placeNow(q); if (plc) src = placeView(q);
        // drawn where it is laid out (a holder on the stage itself, never seen), so what the renderer measures as it draws is measured
        // as in a whole redraw: words shrunk to fit their box, a table's cells shrunk to fit (step S13c); then put in its place (plan step OL-2p)
        var tmp = el("div"); tmp.style.cssText = "position:absolute;left:0;top:0;width:100%;height:100%;visibility:hidden;pointer-events:none"; D.appendChild(tmp);
        C.draw(tmp, [src], opt); var n = tmp.querySelector("[data-cv]"); if (n) { if (plc) placeDress(n); old.replaceWith(n); }
        var ob = D.querySelector('[data-cv-back="' + q.id + '"]'), nb = tmp.querySelector("[data-cv-back]"); if (ob && nb) ob.replaceWith(nb);      // a file's shape under its words
        tmp.remove();
      });
      if (E.stepIn) C.stepShow(D, E.stepIn, { editor: true, now: true });      // the step in hand, on what was drawn again (step S14b)
      moveNodes(list);
    }
    function gestures() {
      var O = E.over, G = null; E.inHand = function () { return !!G; };
      if (E.layer) E.layer.addEventListener("scroll", function () { E.tipBox = null; }, true);
      O.addEventListener("pointerdown", function (e) {
        E.tipBox = null;
        if (e.button > 0) return; menuShut();
        if (E.naming) nameEnd(true);                                    // a step's name being typed is kept (step S14b)
        playEnd();                                                      // a replay of the file's animations gives the slide back
        if (lockNow()) { e.preventDefault(); O.focus({ preventScroll: true }); say(FROM_FILE); return; }      // one locked layer: nothing on it is chosen
        var t = e.target, h = t.closest && t.closest(".ed-h"), rt = t.closest && t.closest(".ed-rot"), fr = t.closest && t.closest(".ed-o"), at = inch(e);
        if (t.closest && t.closest(".ed-gplus")) return;                  // a plus that grows a diagram (plan step SH5): its own click does it
        var en = t.closest && t.closest(".ed-end"), lq0 = en && en.parentNode ? objOf(en.parentNode.getAttribute("data-id")) : null;      // an end of the one line chosen (step S6c)
        var bh = t.closest && t.closest(".ed-bend"), bq0 = bh && bh.parentNode ? objOf(bh.parentNode.getAttribute("data-id")) : null;      // the handle of a bend of the one line chosen (round step R9)
        var wh0 = t.closest && t.closest(".ed-wh"), wq0 = wh0 && wh0.parentNode ? objOf(wh0.parentNode.getAttribute("data-id")) : null;      // the words' handle of the one shape chosen (plan step SH1)
        var ah = t.closest && t.closest(".ed-adj"), aq0 = ah && ah.parentNode ? objOf(ah.parentNode.getAttribute("data-id")) : null;      // an adjust handle of the one shape chosen (round step R10)
        var tt = t.closest && t.closest("[data-tt]");                   // a tool of the table chosen (step S13a): a grip, a line between its columns or rows, a cross, a +
        // what is typed in the panel is kept for its own thing, now that what is pressed is known (templates/panel.js `leave`): a cell of the table chosen by its row and column, as
        // the table stands under the pointer, since keeping a figure may lay the table anew (its rows, its columns)
        var tq0 = fr && !tt && E.sel.length === 1 && E.sel[0] === fr.getAttribute("data-id") ? tbOf(E.sel[0]) : null, rc0 = tq0 ? tbAt(tq0, tbGeo(tq0), at.x, at.y) : null;
        P.panel.leave();
        if (E.typing) typeEnd();                                        // a press on another thing (or the slide) ends the words being typed
        if (E.brush) {                                                  // Copy the look: the next thing pressed takes it
          var bq = fr ? objOf(fr.getAttribute("data-id")) : null, bf = E.brush; if (!bf.keep) brushSet(null);      // a look kept in hand (the brush's double click) stays for the next press
          if (bf.k === "cell") {                                        // a cell's look (step S13b): the cell pressed takes it, a drag gives it to every cell it passes over; in this table or another
            var bt = bq && bq.k === "table" ? tbOf(bq.id) : null;
            if (!bt) { if (fr) say("Press a cell of a table to give it this look."); drawOver(); e.preventDefault(); return; }
            if (!(E.sel.length === 1 && E.sel[0] === bt.id)) choose([bt.id]);
            G = { start: at, cx: e.clientX, cy: e.clientY, before: snap(), moved: false, dbl: false, brush: bf }; E.lastPress = null;
            cellsStart(e, bt, at); return;
          }
          if (bq && bq.id !== bf.id && (bq.k === "blk" || bf.k === "blk")) {      // a living block gives its look to a living block alone: its design options, by the blocks' own rule (plan step LO1)
            if (bq.k === "blk" && bf.bl && P.blocks) { edit(function () { P.blocks.wear(bq, bf.bl); E.changed = true; }); choose(members(bq.id)); say("The look is given."); } else say("That thing takes no look of this kind.");
          }
          else if (bq && LOOKK[bq.k] && bq.id !== bf.id) { edit(function () { var f2 = lookFor(bq, bf); if (f2) bq.f = f2; else delete bq.f; E.changed = true; }); choose(members(bq.id)); say("The look is given."); }
          else if (fr) say("That thing takes no look of this kind.");
          e.preventDefault(); return;
        }
        // a second press on the same thing soon after the first, where the first was: the second half of a double click (the browser tells
        // none here: the frames are drawn again between the two presses)
        var pid = tt ? "tb:" + tt.getAttribute("data-tt") + ":" + tt.getAttribute("data-i") : fr ? fr.getAttribute("data-id") : "", lp = E.lastPress, dbl = !!(pid && lp && lp.id === pid && Date.now() - lp.t < 500 && Math.abs(e.clientX - lp.x) < 6 && Math.abs(e.clientY - lp.y) < 6);
        E.lastPress = dbl ? null : { t: Date.now(), id: pid, x: e.clientX, y: e.clientY };
        G = { start: at, cx: e.clientX, cy: e.clientY, before: snap(), moved: false, dbl: dbl };
        if (E.crop && (fr && fr.getAttribute("data-id") === E.crop || (h && h.closest(".ed-o") && h.closest(".ed-o").getAttribute("data-id") === E.crop))) {      // cropping: a handle crops that side, the picture moves inside its frame
          G.kind = "crop"; G.h = h ? h.getAttribute("data-h") : ""; G.q0 = copy(objOf(E.crop)); e.preventDefault(); try { O.setPointerCapture(e.pointerId); } catch (x) {} return;
        }
        if (E.crop) cropEnd();
        // a freeform's tool (round step R15): each press a point, a drag at it a curve; a scribble's: drawn while the pointer is held
        if (E.tool === "shape" && E.preset === "freeform") { var fi = ffPress(e, at); if (fi === null) { G = null; e.preventDefault(); return; } G.kind = "ff"; G.fi = fi; e.preventDefault(); try { O.setPointerCapture(e.pointerId); } catch (x) {} O.focus({ preventScroll: true }); return; }
        if (E.tool === "shape" && E.preset === "sketch") { skPress(at); G.kind = "sk"; e.preventDefault(); try { O.setPointerCapture(e.pointerId); } catch (x) {} O.focus({ preventScroll: true }); return; }      // sketch to slide (plan step F17): stroke after stroke, read by rule
        if (E.tool === "shape" && E.preset === "scribble") { E.scrib = [[at.x, at.y]]; G.kind = "scrib"; ffGhost(at); e.preventDefault(); try { O.setPointerCapture(e.pointerId); } catch (x) {} O.focus({ preventScroll: true }); return; }
        // points in hand (round step R15): a point or a handle pressed is dragged; a press on the outline adds a point there (and drags
        // it); a press anywhere else ends the editing of points and is what it would be
        if (E.pts && !E.tool) {
          var pq = objOf(E.pts.id), phd = t.closest && t.closest(".ed-pt,.ed-cph");
          if (pq && pq.p === "free") {
            var pnear = phd ? null : C.points({ op: "near", runs: ptsRuns(pq), at: C.points({ op: "local", box: ptsBox(pq), at: at }), reach: 6 / E.ppi });
            if (phd || pnear) {
              if (pnear) { var ins = C.points({ op: "insert", runs: ptsRuns(pq), r: pnear.r, i: pnear.i, t: pnear.t }); if (ins) { var was0 = C.sites(pq); ptsPut(pq, ins, ptsBox(pq)); resite(pq, was0); E.pts.at = { r: pnear.r, i: pnear.i + 1 }; G.inserted = true; } }
              else E.pts.at = { r: +phd.getAttribute("data-r"), i: +phd.getAttribute("data-i") };
              G.kind = "pt"; G.id = pq.id; G.part = phd && phd.classList.contains("ed-cph") ? phd.getAttribute("data-part") : "pt"; G.r = E.pts.at.r; G.i = +(phd ? phd.getAttribute("data-i") : E.pts.at.i);
              G.box0 = ptsBox(pq); G.runs0 = ptsRuns(pq); G.was = C.sites(pq);
              if (G.inserted) redrawOne([pq]); else drawOver();
              e.preventDefault(); try { O.setPointerCapture(e.pointerId); } catch (x) {} return;
            }
          }
          ptsEnd();
        }
        // what a click acts on in hand (step S14c): a press on a thing puts it among what the click acts on or takes it out (its whole
        // group); a press where no thing stands puts them down; the handles of the thing whose click it is size and turn it as ever
        if (E.trigIn && !E.tool && !h && !rt && !tt) {
          var gq0 = fr ? objOf(fr.getAttribute("data-id")) : null;
          G = null; e.preventDefault();
          if (!gq0) { trigDrop(); O.focus({ preventScroll: true }); return; }
          trigToggle(gq0.id); return;
        }
        // a step in hand (step S14b): a press on a thing puts it in the step or takes it out (its whole group); a press where no thing
        // stands puts the step down; the strip itself is pressed as ever (another chip, a drag, a handle)
        if (E.stepIn && !E.tool && !h && !rt && !tt) {
          var sq0 = fr ? objOf(fr.getAttribute("data-id")) : null;
          if (!sq0) { G = null; stepDrop(); e.preventDefault(); O.focus({ preventScroll: true }); return; }
          if (sq0.k !== "steps") { G = null; if (!ptPress(sq0.id, e)) stepToggle(sq0.id); e.preventDefault(); return; }      // a part of a chart, a row or a member pointed at (plan step ST2)
        }
        var tq = tt && !E.tool ? tbNow() : null;
        if (tq) {                                                       // a tool of the table: what it does is done as the pointer moves or is let go (tbDrag, tbDrop)
          var tk = tt.getAttribute("data-tt");
          if (tk === "mv") { G.kind = "move"; G.objs0 = chosen().map(copy); G.id = tq.id; G.tbAll = true; }      // its corner: the table moves as any thing does; a click chooses every cell
          else { G.kind = "tb"; G.tt = tk; G.i = +tt.getAttribute("data-i") || 0; G.id = tq.id; G.q0 = copy(tq); G.geo = tbGeo(tq); G.au = tbAutos(tq); O.setAttribute("data-tbc", tk); }      // the pointer stays what the tool shows while it is held (the slide holds the pointer)
          e.preventDefault(); try { O.setPointerCapture(e.pointerId); } catch (x) {} focusSel(); return;
        }
        if (E.tool) G.kind = "draw";                                    // a drawing tool: a drag draws its place, a click places it at its own size
        else if (wq0 && wq0.k === "shape") { G.kind = "adj"; G.words = true; G.id = wq0.id; G.q0 = copy(wq0); }      // the words dragged to their place: the shape's insets
        else if (aq0 && aq0.k === "shape") { G.kind = "adj"; G.id = aq0.id; G.i = +ah.getAttribute("data-a") || 0; G.q0 = copy(aq0);
          // a callout's tail (plan step SH7): dropped on a thing's dot it is joined there, dropped anywhere else it is free (as a line's end)
          var th = C.tail.of(aq0.p) ? C.adjust({ op: "handles", p: aq0.p, box: aq0, av: aq0.av })[G.i] : null, tp = th ? C.tail.at(Object.assign({}, aq0, { x: 0, y: 0, rot: 0 })) : null;
          if (th && tp && Math.abs(th.x - tp.x) < 0.02 && Math.abs(th.y - tp.y) < 0.02) { G.tail = holders(aq0); E.tailHeld = aq0.id; } }      // while in hand the joining pass leaves it where the pointer has it      // a form's adjustment: dragged where its form lets it go
        else if (bq0 && bends(bq0)) { G.kind = "bend"; G.id = bq0.id; G.i = +bh.getAttribute("data-b") || 0; G.q0 = copy(bq0); }      // a bend of the line: dragged along its part's own way
        else if (lq0 && isLine(lq0)) {                                  // an end of the line: dragged elsewhere, onto a dot of a thing or off one; the other end stays where it is
          G.kind = "end"; G.id = lq0.id; G.end = en.getAttribute("data-end") === "1" ? 1 : 2; G.q0 = copy(lq0); G.fix = C.join({ op: "ends", line: lq0 })[G.end === 1 ? 1 : 0];
        }
        else if (h || rt) {
          G.kind = rt ? "turn" : "size"; G.h = h ? h.getAttribute("data-h") : ""; G.objs0 = chosen().map(copy); G.box0 = G.objs0.length === 1 ? copy(G.objs0[0]) : bbox(G.objs0);
          G.tbH = {}; G.objs0.forEach(function (q0) { var tb0 = q0.k === "table" ? tbOf(q0.id) : null; if (tb0) G.tbH[q0.id] = tbRowsH(tb0); });      // a table sized: its rows as high as they stood
          var tbx = O.querySelector(".ed-tb"); if (tbx) tbx.hidden = true;      // its tools step aside while it is sized
        } else if (fr) {
          var id = fr.getAttribute("data-id"), mem = members(id);
          var sq1 = E.sel.length === 1 && E.sel[0] === id ? objOf(id) : null; if (sq1 && sq1.k === "steps") G.chip = chipAt(id, e);      // the strip chosen: a chip of it pressed (step S14b)
          // the one table chosen (step S13a): a press on it is on its cells. A click puts the caret in the cell, a drag chooses a box of
          // cells, Shift and a click chooses from the cell in use to the one pressed
          var tq1 = E.sel.length === 1 && E.sel[0] === id ? tbOf(id) : null;
          if (tq1) { cellsStart(e, tq1, at, rc0); return; }
          if (e.shiftKey) { choose(C.picked(E.sel, mem)); G = null; e.preventDefault(); return; }
          // a group entered (round step R6: one member of it chosen by a second click on the group): a press on a member stays inside the
          // group and chooses that member alone; a press anywhere else leaves it
          var inside = mem.length > 1 && E.sel.length > 0 && E.sel.length < mem.length && E.sel.every(function (x) { return mem.indexOf(x) >= 0; });
          if (inside) { G.again = E.sel.length === 1 && E.sel[0] === id; if (E.sel.indexOf(id) < 0) choose([id]); }
          else {
          G.again = E.sel.length && E.sel.every(function (x) { return mem.indexOf(x) >= 0; }) && mem.every(function (x) { return E.sel.indexOf(x) >= 0; });
          // one of several things chosen is pressed (round step R10, decision 461 reversed): they stay chosen and are dragged together;
          // let go without a drag, the thing pressed is chosen alone
          G.multi = !G.again && E.sel.length > mem.length && mem.every(function (x) { return E.sel.indexOf(x) >= 0; });
          if (!G.again && !G.multi) choose(mem);
          }
          G.kind = "move"; G.objs0 = chosen().map(copy); G.id = id;
          G.held = G.objs0.length > 0 && G.objs0.every(joined);          // lines with a joined end, chosen by themselves: dragged by their body they let go of their things (round step R9)
        } else { G.kind = "mq"; G.add = e.shiftKey ? E.sel.slice() : []; if (!e.shiftKey && E.sel.length) choose([]); }
        e.preventDefault(); try { O.setPointerCapture(e.pointerId); } catch (x) {}
        // the frame pressed takes the focus, as drawn now: choosing a group or a picture draws the frames again, and the one pressed is gone
        // (BG1 bug 3: the focus stayed where it was, on Undo, and an arrow key did not nudge the thing chosen)
        var fr1 = fr && !fr.isConnected ? O.querySelector('.ed-o[data-id="' + fr.getAttribute("data-id") + '"]') : fr;
        if (fr && !E.tool) (fr1 || O).focus({ preventScroll: true }); else O.focus({ preventScroll: true });      // a drawing tool's place is drawn: no frame takes the focus
      });
      O.addEventListener("pointermove", function (e) {
        if (!G) { if (E.ffd) ffGhost(inch(e)); tbHover(e); lineHover(e); return; }
        if (G.kind === "sk") { skMove(inch(e)); return; }
        if (G.kind === "scrib") { var sp = inch(e), lsp = E.scrib[E.scrib.length - 1]; if (Math.hypot(sp.x - lsp[0], sp.y - lsp[1]) * E.ppi >= 2) { E.scrib.push([sp.x, sp.y]); ffGhost(null); } return; }                   // over the table chosen: the grips of the row and the column under the pointer show their cross; a line's tool in hand: the dots near the pointer
        var at = inch(e), dx = at.x - G.start.x, dy = at.y - G.start.y, alt = e.altKey, sn = function (v) { return alt ? Math.round(v * 100) / 100 : snapV(v, snapIn()); }, tol = 6 / E.ppi;
        if (!G.moved && Math.abs(e.clientX - G.cx) < 3 && Math.abs(e.clientY - G.cy) < 3) return;
        // a picture, a shape or an icon in hand on a dashboard is its tile (observation 343: "It is supposed to move as a whole object"; 346):
        // dragged by its body, the tile moves, by the dashboard's own rule; a click still takes it in hand
        if (G.kind === "move" && !G.moved && E.dt && /^(pic|shape|icon)$/.test(String(E.dt.k)) && O_DASH && O_DASH.api && O_DASH.api.grabSel) {
          var gx = G.cx, gy = G.cy; G = null; try { O.releasePointerCapture(e.pointerId); } catch (x) {} O_DASH.api.grabSel(gx, gy); return;
        }
        G.moved = true;
        if (G.kind === "ask") {                                         // the cells named for the card that builds a formula (step FC1): from the cell pressed to the one under the pointer
          var tq9 = tbOf(G.id), ab = E.tbAskBox; if (!tq9 || !ab) return;
          var rc9 = tbAt(tq9, G.geo, Math.max(tq9.x, Math.min(tq9.x + tq9.w - 0.001, at.x)), at.y), a9 = C.tcover(tq9)[rc9[0]][rc9[1]];
          if (a9[0] !== ab[2] || a9[1] !== ab[3]) { ab[2] = a9[0]; ab[3] = a9[1]; tbLay(); }
          return;
        }
        if (G.kind === "cells") {                                       // a box of cells, from the cell pressed to the one under the pointer
          var tq2 = tbOf(G.id); if (!tq2 || !E.tb) return;
          var rc2 = tbAt(tq2, G.geo, Math.max(tq2.x, Math.min(tq2.x + tq2.w - 0.001, at.x)), at.y), a2 = C.tcover(tq2)[rc2[0]][rc2[1]];
          if (a2[0] !== E.tb.r2 || a2[1] !== E.tb.c2) { E.tb.r2 = a2[0]; E.tb.c2 = a2[1]; G.ranged = true; tbLay(); }
          return;
        }
        if (G.kind === "tb") { tbDrag(G, e, at, sn); return; }
        var reach = alt ? 0 : tol, grid = alt ? 0.01 : snapIn();       // what the canvas's rule is told: how near counts (six pixels on the screen, whatever the unit: decision 638), the unit's step where nothing is near (a tenth of an inch, two millimetres, 6 points); Alt: nothing is near, a hundredth of an inch
        if (G.kind === "draw") {                                        // the place drawn: a dashed ghost whose sides meet the lines they are near, else snapped to a tenth of an inch (Alt free), its size beside the pointer
          var S0 = C.size(look()), k0 = E.tool, ln0 = k0 === "shape" && C.LINES.indexOf(E.preset) >= 0, L1 = ln0 ? [0, 0] : C.KINDS[k0].least, A0 = G.near || (G.near = around([]));
          // a line (step S6c): the things whose dots its ends may join (on a slide, the slide's own things)
          var HL = ln0 ? G.hold || (G.hold = holders({ id: "", of: "" })) : null, hb = HL ? HL.map(boxS) : null;
          // where it starts: a line pressed on a dot of a thing starts there, joined to it; else the point pressed, on a line it is near
          // (an edge or the middle of a thing, of the slide, of its main area)
          if (!G.s0) {
            var h1 = HL && !alt ? C.join({ op: "near", at: G.start, boxes: hb, reach: tol }) : null;
            if (h1) { G.s0 = { x: h1.x, y: h1.y, out: h1.out, box: hb[h1.i] }; G.j1 = { id: HL[h1.i].id, s: h1.d }; }
            else { var st = C.snap({ op: "move", box: { x: G.start.x, y: G.start.y, w: 0, h: 0 }, frames: A0.frames.concat(A0.others), reach: reach, grid: grid }); G.s0 = { x: st.x, y: st.y }; }
          }
          var sx0 = G.s0.x, sy0 = G.s0.y, px0 = Math.max(0, Math.min(S0.w, at.x)), py0 = Math.max(0, Math.min(S0.h, at.y)), ddx, ddy, rs0 = null;
          // where it ends: a line's end within reach of a dot goes to it (and will stay joined to it); never the dot it starts on
          var h2 = HL && !alt ? C.join({ op: "near", at: at, boxes: hb, reach: tol, skip: G.j1 ? HL.map(function (x, i) { return x.id === G.j1.id ? { i: i, d: G.j1.s } : null; }).filter(Boolean) : [] }) : null;
          if (h2) { ddx = h2.x - sx0; ddy = h2.y - sy0; }
          else if (e.shiftKey && ln0) {                                      // Shift: a line level, upright or at 45°, on the tenth of an inch
            ddx = sn(px0) - sx0; ddy = sn(py0) - sy0;
            if (Math.abs(ddx) > 2 * Math.abs(ddy)) ddy = 0; else if (Math.abs(ddy) > 2 * Math.abs(ddx)) ddx = 0; else { var m0 = Math.max(Math.abs(ddx), Math.abs(ddy)); ddx = ddx < 0 ? -m0 : m0; ddy = ddy < 0 ? -m0 : m0; }
          } else {                                                      // the corner the pointer holds is sized from the point it started at (Shift: as wide as high); a line is not sized as the others
            rs0 = C.snap({ op: "size", edges: (px0 >= sx0 ? "e" : "w") + (py0 >= sy0 ? "s" : "n"), box: { x: Math.min(sx0, px0), y: Math.min(sy0, py0), w: Math.abs(px0 - sx0), h: Math.abs(py0 - sy0) },
              others: A0.others, frames: A0.frames, reach: reach, grid: grid, ratio: e.shiftKey && k0 !== "logo" && k0 !== "box" ? 1 : 0, match: !ln0 });
            ddx = px0 >= sx0 ? rs0.w : -rs0.w; ddy = py0 >= sy0 ? rs0.h : -rs0.h;
          }
          var rd = { x: r2(Math.min(sx0, sx0 + ddx)), y: r2(Math.min(sy0, sy0 + ddy)), w: r2(Math.max(L1[0], Math.abs(ddx))), h: r2(Math.max(L1[1], Math.abs(ddy))) };
          if (ln0) {                                                    // a line lies from end to end as the canvas's rule lays it: its corner, an elbow's or a curve's way by the dots it is joined at
            var lr = C.join({ op: "lay", from: G.s0, to: { x: sx0 + ddx, y: sy0 + ddy, out: h2 ? h2.out : null, box: h2 ? hb[h2.i] : null }, bends: C.BENDS.indexOf(E.preset) >= 0, step: 0.01, margin: MARGIN });
            rd = { x: r2(lr.x), y: r2(lr.y), w: r2(lr.w), h: r2(lr.h) }; if (lr.fh) rd.fh = 1; if (lr.fv) rd.fv = 1; if (lr.way) rd.way = lr.way; if (lr.bend) rd.bend = lr.bend.map(r2);
            if (G.j1) rd.j1 = G.j1; if (h2) rd.j2 = { id: HL[h2.i].id, s: h2.d };
            dots(HL, at, h2);
          }
          G.r = rd;
          marks(marksFor(rs0, !!rs0 && Math.abs(rd.w - rs0.w) < 0.006, !!rs0 && Math.abs(rd.h - rs0.h) < 0.006, function (m) { return [rd].concat(m.of.map(function (i) { return A0.others[i]; })); }));
          var gh = E.over.querySelector(".ed-ghost") || E.over.appendChild(el("i", { class: "ed-ghost" + (ln0 ? " line" : "") + (k0 === "table" ? " tbl" : ""), "aria-hidden": "true" })); gh.style.cssText = "left:" + rd.x * E.ppi + "px;top:" + rd.y * E.ppi + "px;width:" + Math.max(1, rd.w * E.ppi) + "px;height:" + Math.max(1, rd.h * E.ppi) + "px";
          if (ln0) ghostLine(gh, rd, E.preset);                         // a line shows as itself while it is drawn
          if (k0 === "table") {                                         // a table drawn: its place says how many rows and columns it will have (60 by 12 at the most), and shows them
            var D1 = P.tables.drawn({ w: rd.w, h: rd.h }, { row: tbRow0(), col: TB_COL0 }, C.LIMITS), tr0 = D1.rows, tc0 = D1.cols;
            gh.style.setProperty("--tr", tr0); gh.style.setProperty("--tc", tc0); tipAt(tbSaid(tr0, tc0), e); return;
          }
          tipAt(in2(rd.w) + " × " + in2(rd.h) + " " + un(), e); return;
        }
        if (G.kind === "end") {                                         // an end of the one line chosen: onto a dot of a thing (it joins it), else on the lines it is near, else on the tenth of an inch (Alt: free, and it joins nothing)
          var lq = objOf(G.id); if (!lq) return;
          var HE = G.hold || (G.hold = holders(lq)), oj = lq["j" + (3 - G.end)] || null, S1 = C.size(look()), pe, rse = null;
          var held9 = alt ? null : C.join({ op: "near", at: at, boxes: HE.map(boxS), reach: tol, skip: oj ? HE.map(function (x, i) { return x.id === oj.id ? { i: i, d: jSite(x, oj) } : null; }).filter(Boolean) : [] });
          if (held9) pe = { x: held9.x, y: held9.y, out: held9.out, box: boxQ(HE[held9.i]) };
          else if (e.shiftKey) {                                        // Shift: level, upright or at 45° from the end that stays, on the tenth of an inch
            var ex = sn(at.x) - G.fix.x, ey = sn(at.y) - G.fix.y;
            if (Math.abs(ex) > 2 * Math.abs(ey)) ey = 0; else if (Math.abs(ey) > 2 * Math.abs(ex)) ex = 0; else { var me = Math.max(Math.abs(ex), Math.abs(ey)); ex = ex < 0 ? -me : me; ey = ey < 0 ? -me : me; }
            pe = { x: G.fix.x + ex, y: G.fix.y + ey };
          } else { var AE = G.near || (G.near = around([lq.id])); rse = C.snap({ op: "move", box: { x: at.x, y: at.y, w: 0, h: 0 }, frames: AE.frames.concat(AE.others), reach: reach, grid: grid }); pe = { x: rse.x, y: rse.y }; }
          if (!held9) { pe.x = Math.max(0, Math.min(S1.w, pe.x)); pe.y = Math.max(0, Math.min(S1.h, pe.y)); }
          // the end that stays: its dot while it is joined (the way it leaves it says how an elbow or a curve bends), else where it was
          var ot = oj ? HE.filter(function (x) { return x.id === oj.id; })[0] : null, pd = ot ? C.join({ op: "dots", box: jBox(ot, oj) })[jDot(oj)] : null, pf = pd ? { x: pd.x, y: pd.y, out: pd.out, box: boxQ(ot) } : G.fix;
          var re = C.join({ op: "lay", from: G.end === 1 ? pe : pf, to: G.end === 1 ? pf : pe, bends: bends(lq), way: G.q0.way, bend: G.q0.bend, hand: !!G.q0.hb, was: { w: G.q0.w, h: G.q0.h }, step: 0.01, margin: MARGIN });
          if (!(held9 && ot) && re.w + re.h < 0.05) { dots(HE, at, null); return; }      // a line is never made shorter by hand than a line may be, unless both its ends are joined (two things that touch)
          lq.way = G.q0.way; if (G.q0.hb) lq.hb = 1; if (lq.way === undefined) delete lq.way;
          linePut(lq, re); if (held9) lq["j" + G.end] = { id: HE[held9.i].id, s: held9.d }; else delete lq["j" + G.end];
          dots(HE, at, held9); marks(rse ? marksFor(rse, Math.abs(pe.x - rse.x) < 1e-6, Math.abs(pe.y - rse.y) < 1e-6, function () { return []; }) : null);
          tipAt("X " + in2(pe.x) + " · Y " + in2(pe.y) + " " + un(), e); redrawOne([lq]); rulers(); return;
        }
        if (G.kind === "ff") {                                          // a drag at a freeform's click: that point is smooth, its handles where the pointer has them
          var fp1 = E.ffd && E.ffd.pts[G.fi]; if (!fp1) return;
          fp1.ox = at.x; fp1.oy = at.y; fp1.ix = 2 * fp1.x - at.x; fp1.iy = 2 * fp1.y - at.y; fp1.k = 1; ffGhost(null); return;
        }
        if (G.kind === "pt") {                                          // a point or a handle of the shape in hand: where the pointer has it (the canvas's rule keeps a smooth point smooth)
          var pq2 = objOf(G.id); if (!pq2) return;
          var mv = C.points({ op: "move", runs: G.runs0, r: G.r, i: G.i, part: G.part, to: C.points({ op: "local", box: G.box0, at: at }) }); if (!mv) return;
          ptsPut(pq2, mv, G.box0); resite(pq2, G.was); redrawOne([pq2]); trail(); return;
        }
        if (G.kind === "adj") {                                         // a form's adjustment: its handle goes where the pointer has it, as far as its form allows (the canvas's rule)
          var aq = objOf(G.id); if (!aq) return;
          if (G.words) { var ni = C.wordsAt({ op: "move", box: G.q0, f: G.q0.f, tb: C.wordsBox(G.q0), at: at }); if (!ni) return; aq.f = Object.assign({}, aq.f || {}, { ins: ni }); delete aq.f.pad; redrawOne([aq]); trail(); return; }
          var nav = C.adjust({ op: "move", p: aq.p, box: G.q0, av: aq.av, i: G.i, at: at }); if (!nav) return;
          aq.av = nav;
          if (G.tail) { var tip = C.tail.at(aq); G.hit = e.altKey || !tip ? null : C.join({ op: "near", at: tip, boxes: G.tail.map(boxS), reach: 8 / E.ppi }); dots(G.tail, tip || at, G.hit); }
          redrawOne([aq]); trail(); return;
        }
        if (G.kind === "bend") {                                        // a bend of the one line chosen: where the pointer has it along its part's way, on the step (Alt: free); kept as the line's own, set by hand
          var bl = objOf(G.id); if (!bl) return;
          var nb = C.join({ op: "bend", line: lineL(G.q0), i: G.i, at: { x: sn(at.x), y: sn(at.y) } }); if (!nb) return;
          bl.bend = nb.map(r2); bl.hb = 1; var one0 = bl.bend.length === 1 && Math.abs(bl.bend[0] - ((bl.way === "v" ? bl.h : bl.w) / 2)) < 0.006; if (one0) { delete bl.bend; delete bl.hb; }      // half way is what a line does by itself
          tipAt(in2(Math.abs((bl.bend || nb)[G.i])) + " " + un(), e); redrawOne([bl]); return;
        }
        if (G.kind === "crop") { cropMove(G, dx, dy, sn); return; }
        if (G.kind === "mq") {
          var r = { x: Math.min(G.start.x, at.x), y: Math.min(G.start.y, at.y), w: Math.abs(dx), h: Math.abs(dy) }; G.r = r;
          var m = E.over.querySelector(".ed-mq") || E.over.appendChild(el("i", { class: "ed-mq" })); m.style.cssText = "left:" + r.x * E.ppi + "px;top:" + r.y * E.ppi + "px;width:" + r.w * E.ppi + "px;height:" + r.h * E.ppi + "px"; return;
        }
        var list = chosen(), b0 = bbox(G.objs0);
        var NR = G.near || (G.near = around(E.sel));                    // what stands round what is moved or sized, as the gesture began
        if (G.kind === "move") {
          if (G.held && !G.freed) { G.freed = true; G.j0 = G.objs0.map(function (q0) { return [q0.j1, q0.j2]; }); list.forEach(function (q) { delete q.j1; delete q.j2; }); G.objs0.forEach(function (q0) { delete q0.j1; delete q0.j2; }); }      // a joined line dragged by its body lets go of its things
          // what moves lines up by the box round it all (a turned thing by its outer box); the tenth of an inch holds its own place, as before
          var o0 = G.out0 || (G.out0 = hullOf(G.objs0)), off = [o0.x - b0.x, o0.y - b0.y];
          var lockAx = e.shiftKey ? (Math.abs(dx) >= Math.abs(dy) ? "y" : "x") : "";      // Shift (round step R10): the drag stays level or upright, whichever the pointer is nearer
          if (lockAx === "y") dy = 0; else if (lockAx === "x") dx = 0;
          O.toggleAttribute("data-copy", !!(e.ctrlKey || e.metaKey) && !G.tbAll);      // Ctrl: a copy is left where the drag ends
          var rm = C.snap({ op: "move", box: { x: o0.x + dx, y: o0.y + dy, w: o0.w, h: o0.h }, others: NR.others, frames: NR.frames, reach: reach, grid: grid, base: { x: off[0], y: off[1] } });
          var nx = lockAx === "x" ? b0.x : rm.x - off[0], ny = lockAx === "y" ? b0.y : rm.y - off[1], d = clampMove(G.objs0, nx - b0.x, ny - b0.y);
          G.objs0.forEach(function (q0, i) { var q = list[i]; if (!q) return; q.x = r2(q0.x + d[0]); q.y = r2(q0.y + d[1]); });
          marks(marksFor(rm, Math.abs(nx - b0.x - d[0]) < 1e-6 && Math.abs(nx - (rm.x - off[0])) < 1e-6, Math.abs(ny - b0.y - d[1]) < 1e-6 && Math.abs(ny - (rm.y - off[1])) < 1e-6));
          var bm = bbox(list); tipAt("X " + in2(bm.x) + " · Y " + in2(bm.y) + " " + un(), e); moveNodes(list); trail(); rulers(); return;
        }
        if (G.kind === "turn") {
          var q1 = list[0]; if (!q1) return; var cx = q1.x + q1.w / 2, cy = q1.y + q1.h / 2, a = Math.atan2(at.y - cy, at.x - cx) * 180 / Math.PI + 90;
          a = e.shiftKey ? Math.round(a / 15) * 15 : Math.round(a); a = ((a % 360) + 360) % 360; if (a) q1.rot = a; else delete q1.rot;
          tipAt(a + "°", e); redrawOne([q1]); trail(); return;
        }
        // sizing: one thing in its own (turned) frame, the side across staying where it was; several in proportion to their box
        var h = G.h, lock = e.shiftKey || list.some(function (q) { return q.lock; });
        var he = h.indexOf("e") >= 0, hw = h.indexOf("w") >= 0, hs = h.indexOf("s") >= 0, hn = h.indexOf("n") >= 0, corner = h.length === 2;
        if (list.length === 1 && G.objs0.length === 1) {
          var B = G.box0, q = list[0], t = (B.rot || 0) * Math.PI / 180, ca = Math.cos(t), sa = Math.sin(t), lx = dx * ca + dy * sa, ly = -dx * sa + dy * ca, L0 = least(q);
          // in its own frame, from its corner as it stood: the sides its handle moves go with the pointer, never past the side across. A
          // thing that stands upright meets the lines of what stands round it; a turned one's sides meet none: it is only sized as the others
          var up0 = !B.rot, ox = up0 ? B.x : 0, oy = up0 ? B.y : 0, bx = hw ? Math.min(lx, B.w) : 0, by = hn ? Math.min(ly, B.h) : 0, bw = (he ? Math.max(0, B.w + lx) : B.w) - bx, bh = (hs ? Math.max(0, B.h + ly) : B.h) - by;
          var r1 = C.snap({ op: "size", edges: h, box: { x: ox + bx, y: oy + by, w: bw, h: bh }, others: up0 ? NR.others : NR.others.map(function (o) { return { w: o.w, h: o.h }; }), frames: up0 ? NR.frames : [],
            reach: reach, grid: grid, base: { x: ox, y: oy }, least: L0, ratio: lock && B.w > 0 && B.h > 0 && corner ? B.w / B.h : 0, match: !(q.k === "shape" && C.LINES.indexOf(q.p) >= 0) });
          var l0 = r1.x - ox - B.w / 2, rr = l0 + r1.w, t0 = r1.y - oy - B.h / 2, b1 = t0 + r1.h;
          var mx = (l0 + rr) / 2, my = (t0 + b1) / 2, ccx = B.x + B.w / 2 + mx * ca - my * sa, ccy = B.y + B.h / 2 + mx * sa + my * ca;
          q.w = r2(rr - l0); q.h = r2(b1 - t0); q.x = r2(ccx - q.w / 2); q.y = r2(ccy - q.h / 2);
          var w0 = { x: q.x, y: q.y, w: q.w, h: q.h }; inSlide(q);
          if (q.k === "table") tbSized(q, B, G.tbH[q.id], /[ns]/.test(h));
          marks(marksFor(r1, Math.abs(q.x - w0.x) < 0.006 && Math.abs(q.w - w0.w) < 0.006, Math.abs(q.y - w0.y) < 0.006 && Math.abs(q.h - w0.h) < 0.006, function (m) { return [q].concat(m.of.map(function (i) { return NR.others[i]; })); }));
          tipAt(in2(q.w) + " × " + in2(q.h) + " " + un(), e); redrawOne([q]); trail(); rulers(); return;
        }
        // several things, or a group: the box round them all is sized as one thing, each in proportion
        var bx0 = G.box0, x0 = bx0.x, y0 = bx0.y, x1 = bx0.x + bx0.w, y1 = bx0.y + bx0.h;
        if (he) x1 = Math.max(x0, x1 + dx); if (hw) x0 = Math.min(x1, x0 + dx);
        if (hs) y1 = Math.max(y0, y1 + dy); if (hn) y0 = Math.min(y1, y0 + dy);
        var r3 = C.snap({ op: "size", edges: h, box: { x: x0, y: y0, w: x1 - x0, h: y1 - y0 }, others: NR.others, frames: NR.frames, reach: reach, grid: grid, least: [0.1, 0.1], ratio: lock && corner && bx0.w > 0 && bx0.h > 0 ? bx0.w / bx0.h : 0 });
        x0 = r3.x; y0 = r3.y;
        var sx = bx0.w ? r3.w / bx0.w : 1, sy = bx0.h ? r3.h / bx0.h : 1; if (lock && !corner) { var kk = Math.max(sx, sy); sx = sy = kk; }
        G.objs0.forEach(function (q0, i) { var q2 = list[i]; if (!q2) return; q2.x = r2(x0 + (q0.x - bx0.x) * sx); q2.y = r2(y0 + (q0.y - bx0.y) * sy); q2.w = r2(Math.max(least(q2)[0], q0.w * sx)); q2.h = r2(Math.max(least(q2)[1], q0.h * sy)); inSlide(q2); bendFit(q2, q0); if (q2.k === "table") tbSized(q2, q0, G.tbH[q2.id], Math.abs(sy - 1) > 1e-6); });
        var bs = bbox(list);
        marks(marksFor(r3, Math.abs(bs.x - r3.x) < 0.011 && Math.abs(bs.w - r3.w) < 0.011, Math.abs(bs.y - r3.y) < 0.011 && Math.abs(bs.h - r3.h) < 0.011, function (m) { return [bs].concat(m.of.map(function (i) { return NR.others[i]; })); }));
        tipAt(in2(bs.w) + " × " + in2(bs.h) + " " + un(), e); redrawOne(list); trail(); rulers();
      });
      function up(e) {
        var g = G; G = null; if (!g) return;
        var tbh = E.over.querySelector(".ed-tb[hidden]"); if (tbh) tbh.hidden = false;      // a table's tools stepped aside while a handle was held
        E.over.removeAttribute("data-tbc");
        E.tip.classList.remove("on"); marks(null); dotsOff(); var m = E.over.querySelector(".ed-mq"); if (m) m.remove();
        if (g.kind === "ff") { ffGhost(inch(e)); return; }              // a freeform goes on: the next click is its next point
        if (g.kind === "sk") { skUp(); return; }
        if (g.kind === "scrib") { var sc = E.scrib; E.scrib = null; ffGhost(null); toolSet(""); var run = sc && sc.length > 2 ? C.smooth({ pts: sc, reach: 10 / E.ppi }) : null; if (run) freeMake([run], !run.open); return; }
        if (g.kind === "pt") { if ((g.moved || g.inserted) && !sameAs(g.before, snap())) { pushUndo(g.before); E.changed = true; refresh({ part: true }); keep(); } else drawOver(); focusSel(); return; }
        if (g.kind === "draw") {
          var gh = E.over.querySelector(".ed-ghost"); if (gh) gh.remove(); if (!E.tool) return;
          var k = E.tool, S = C.size(look()), own = ownSize(k), r = g.moved && g.r ? g.r : { x: snapV(g.start.x, snapIn()), y: snapV(g.start.y, snapIn()), w: own[0], h: own[1] };      // a click: its own size where it was clicked (on the unit's step)
          r.x = r2(Math.max(0, Math.min(S.w - r.w, r.x))); r.y = r2(Math.max(0, Math.min(S.h - r.h, r.y))); addAt(k, r, { drawn: !!(g.moved && g.r) }); return;
        }
        if (g.kind === "ask") {                                         // the cell or the cells named answer the card that waits (step FC1); the cell in use has not moved
          var fn9 = E.tbAsk, b9 = E.tbAskBox; E.tbAskBox = null;
          if (fn9 && b9) fn9({ r0: Math.min(b9[0], b9[2]), c0: Math.min(b9[1], b9[3]), r1: Math.max(b9[0], b9[2]), c1: Math.max(b9[1], b9[3]) }); else tbLay();
          return;
        }
        if (g.kind === "cells") {                                       // a click on a cell: its words are typed there, the caret where it was pressed; a box of cells stays chosen
          if (g.brush) { tbLookGive(g.brush); return; }                 // a look in hand (Copy the look): the cells pressed or passed over take it
          if (!g.ranged && !g.shift && tbSel()) { tbEdit({ x: e.clientX, y: e.clientY }); return; }
          tbLay(); if (E.panel) E.panel.paint(); paintHead(chosen()); focusSel(); return;
        }
        if (g.kind === "tb") { tbDrop(g, e); return; }
        if (g.kind === "move" && g.tbAll && !g.moved) { var tqa = tbOf(g.id); if (tqa) tbPick(tqa, 0, 0, tqa.rows.length - 1, tqa.rows[0].length - 1); focusSel(); return; }      // a click on the table's corner: every cell
        if (g.kind === "mq") {
          var got = g.add.slice(), band9 = g.r;
          if (band9 && (band9.w > 0.05 || band9.h > 0.05)) C.inFrame(band9, E.drawn.filter(function (q) { return q.of !== "theme" || objOf(q.id); }), 0.01).forEach(function (x) { members(x).forEach(function (id) { if (got.indexOf(id) < 0) got.push(id); }); });
          choose(got); return;
        }
        if (g.kind === "crop") { if (g.moved && !sameAs(g.before, snap())) { pushUndo(g.before); E.changed = true; refresh({ part: true }); keep(); } return; }
        O.removeAttribute("data-copy");
        if (g.kind === "move" && !g.moved && g.multi) { choose(members(g.id)); focusSel(); return; }      // a click on one of several chosen: that one alone
        // Ctrl held as a drag ends (round step R10): what was dragged goes back where it stood, and a copy of it stands where it was let go
        if (g.kind === "move" && g.moved && (e.ctrlKey || e.metaKey) && !g.tbAll) {
          var cl = chosen(), cb = bbox(cl.filter(function (q) { return !(E.mode === "slide" && q.of === "theme"); })), n0 = cv().objs.length;
          g.objs0.forEach(function (q0, i) { var q = cl[i]; if (!q) return; q.x = q0.x; q.y = q0.y; if (g.j0) { if (g.j0[i][0]) q.j1 = g.j0[i][0]; if (g.j0[i][1]) q.j2 = g.j0[i][1]; } });
          rejoinAll(); marks(null);
          if (cb) act("dup", { x: cb.x, y: cb.y });
          if (cv().objs.length === n0) refresh();
          focusSel(); return;
        }
        if (g.kind === "move" && !g.moved && g.chip) { chipPress(g.chip, g.dbl); return; }      // a chip of the strip chosen: its step taken in hand, or named (step S14b)
        if (g.kind === "move" && !g.moved && E.sel.length === 1 && placeCan(objOf(g.id)) && placeGo(objOf(g.id), { x: e.clientX, y: e.clientY })) return;      // an empty place of a layout: one press fills it (step SL1)
        if (g.kind === "move" && !g.moved && g.again && E.sel.length === 1 && canType(objOf(g.id)) && (objOf(g.id).k === "text" || (E.mode === "slide" && lineOf(objOf(g.id))))) { typeStart(g.id, { x: e.clientX, y: e.clientY, word: g.dbl && E.mode === "slide" && isHead(objOf(g.id)) }); return; }      // a double click on a slide's title or subtitle chooses the word under it (decision 341)      // a second click on a text chosen (on a slide, on its title or subtitle too): its words are typed there
        if (g.kind === "move" && !g.moved && !e.shiftKey && e.type === "pointerup" && E.sel.length === 1 && (objOf(g.id) || {}).k === "chart" && cpPress(g.id, e)) { focusSel(); return; }      // a part of a chart pressed: its card opens (point C4); presented and read, a mark filters as ever
        if (g.kind === "move" && !g.moved && g.again && E.sel.length === 1 && (objOf(g.id) || {}).k === "chart" && chPress(g.id, e)) { focusSel(); return; }      // a click on a mark of the chart chosen goes to the chart (step S14)
        if (g.kind === "move" && !g.moved && g.again && E.sel.length > 1 && (objOf(g.id) || {}).g && members(g.id).length === E.sel.length && !E.brush) { choose([g.id]); focusSel(); say("One thing of the group is chosen."); return; }      // a second click on a group chosen whole enters it: the member under the pointer alone (round step R6)
        if (g.kind === "move" && !g.moved && g.again) {                // a second click on what is chosen: the thing under it
          var at = g.start, under = E.drawn.filter(function (q) { return (q.of !== "theme" || objOf(q.id)) && at.x >= q.x && at.x <= q.x + q.w && at.y >= q.y && at.y <= q.y + q.h; }).map(function (q) { return q.id; });
          if (under.length > 1) { var i = under.indexOf(g.id); choose(members(under[(i - 1 + under.length) % under.length])); focusSel(); }
          return;
        }
        if (!g.moved) return;
        E.tailHeld = "";
        if (g.kind === "adj" && g.tail) {                               // a callout's tail let go: joined to the dot it was dropped on, else free (plan step SH7)
          var tq = objOf(g.id); if (tq) { if (g.hit && g.tail[g.hit.i]) tq.tj = { id: g.tail[g.hit.i].id, s: g.hit.d }; else delete tq.tj; rejoinAll(); }
          say(tq && tq.tj ? "The tail is joined: it keeps pointing there as things move." : "The tail is free.");
        }
        if (!sameAs(g.before, snap())) { pushUndo(g.before); E.changed = true; refresh({ part: true }); if (g.kind !== "move") growHand(chosen()); keep(); } else refresh({ part: true });      // what was dragged, sized or turned is drawn again alone (plan step OL-2p)
        if (g.kind === "move" && g.freed) say("The line is free: drag an end onto a dot to join it again.");
        focusSel();
      }
      // a line's tool in hand, before it is pressed: the dots of the things near the pointer show, the one a press would start on lit
      function lineHover(e) {
        if (!(E.tool === "shape" && C.LINES.indexOf(E.preset) >= 0) || lockNow()) { dotsOff(); return; }
        var at = inch(e), HH = holders({ id: "", of: "" });
        dots(HH, at, e.altKey ? null : C.join({ op: "near", at: at, boxes: HH.map(boxS), reach: 6 / E.ppi }));
      }
      O.addEventListener("pointerleave", function () { if (!G) dotsOff(); });
      O.addEventListener("pointerup", up); O.addEventListener("pointercancel", up);
      // a double click on a text or a shape types its words there; a press on the slide beside the words being typed ends them
      O.addEventListener("dblclick", function (e) { if (E.stepIn || E.trigIn || E.pts || E.ffd) return; var fr = e.target.closest && e.target.closest(".ed-o"); if (!fr) { var un = document.elementFromPoint(e.clientX, e.clientY); fr = un && un.closest ? un.closest(".ed-o") : null; }      // the press was the slide's own (its pointer is held): the frame under the pointer
        var id = fr && fr.getAttribute("data-id"), dq = id ? objOf(id) : null;
        if (dq && dq.k !== "text" && isPlace(dq)) { e.preventDefault(); return; }      // a layout's place for a picture or a chart: its first press asked already (`placeGo`)
        if (dq && dq.ft && !E.brush && !E.tool) { var fw = document.getElementById("ed-ft-t"); if (fw) { e.preventDefault(); fw.focus(); fw.select(); } return; }      // the footer's words are typed in its card: its date is worked out (step PS1)
        if (id && canType(dq) && !E.brush && !E.tool) { e.preventDefault(); typeStart(id, { x: e.clientX, y: e.clientY, word: E.mode === "slide" && isHead(dq) }); } });
      E.frame.addEventListener("pointerdown", function (e) {
        var path = e.composedPath ? e.composedPath() : [];
        if (!E.typing) return; if (path.indexOf(E.typing.ed) >= 0) return;
        if (E.typing.kind === "cell" && e.button < 1) {                 // a cell is typed (step S13a): a press on another cell of its table keeps what was typed and goes on there
          var tq3 = tbOf(E.typing.id), pt = inch(e);
          if (tq3 && pt.x >= tq3.x && pt.x <= tq3.x + tq3.w && pt.y >= tq3.y && pt.y <= tq3.y + tq3.h) {
            var rc3 = tbAt(tq3, tbGeo(tq3), pt.x, pt.y); P.panel.leave(); if (E.typing) typeEnd(); tq3 = tbNow(); if (!tq3) return;
            G = { start: pt, cx: e.clientX, cy: e.clientY, before: snap(), moved: false, dbl: false }; E.lastPress = null;
            cellsStart(e, tq3, pt, rc3); return;
          }
        }
        P.panel.leave(); if (E.typing) typeEnd(); choose([]); e.preventDefault(); });
      // a press on a cell of the table chosen: that cell is the one in use (with Shift, the box of cells reaches to it); the pointer is the
      // slide's until it is let go (a drag chooses a box of cells)
      function cellsStart(e, q, at, at0) {
        var rc = at0 ? [Math.min(at0[0], q.rows.length - 1), Math.min(at0[1], q.rows[0].length - 1)] : tbAt(q, tbGeo(q), at.x, at.y), a = C.tcover(q)[rc[0]][rc[1]];
        // a part of the card that builds a formula waits (step FC1; `E.tbAsk`, PORTAL.fcard's `ask`): the press names that cell, a drag
        // the cells it passes, and the cell in use stays where it is; nothing is chosen, typed or given the focus
        if (E.tbAsk && !G.brush) { G.kind = "ask"; G.id = q.id; G.geo = tbGeo(q); E.tbAskBox = [a[0], a[1], a[0], a[1]]; tbLay(); e.preventDefault(); try { O.setPointerCapture(e.pointerId); } catch (x) {} return; }
        if (e.shiftKey && tbSel()) { E.tb.r2 = a[0]; E.tb.c2 = a[1]; G.shift = true; } else E.tb = { id: q.id, r: a[0], c: a[1], r2: a[0], c2: a[1] };
        G.kind = "cells"; G.id = q.id; G.geo = tbGeo(q); tbLay(); if (E.panel) E.panel.paint();
        e.preventDefault(); try { O.setPointerCapture(e.pointerId); } catch (x) {} focusSel();
      }
      O.addEventListener("focusin", function (e) { var f = e.target.closest && e.target.closest(".ed-o"); if (!f || G) return; var id = f.getAttribute("data-id"); if (E.sel.indexOf(id) < 0) { choose(members(id)); var again = E.over.querySelector('.ed-o[data-id="' + id + '"]'); if (again) again.focus({ preventScroll: true }); } });
      O.addEventListener("contextmenu", function (e) {
        e.preventDefault(); var fr = e.target.closest && e.target.closest(".ed-o"), at = inch(e);
        if (E.pts && ptsMenu(e.clientX, e.clientY, e)) return;          // points in hand (round step R15): a point's or a side's own menu
        // a row's or a column's bar of the table in hand (step TE4a): its lines are chosen whole, unless they are, and the cells' own menu says what can be done with them
        var tg = e.target.closest && e.target.closest(".ed-tg"), tq = tg ? tbNow() : null;
        if (tq) {
          var ti = +tg.getAttribute("data-i"), tc = tg.getAttribute("data-tt") === "cg", ts = tbSel(), tb0 = ts && tbWhole(tq, ts) === (tc ? "c" : "r") ? tbBox(tq, ts) : null;
          if (!tb0 || ti < tb0[tc ? 1 : 0] || ti > tb0[tc ? 3 : 2]) { if (tc) tbPick(tq, 0, ti, tq.rows.length - 1, ti, "c"); else tbPick(tq, ti, 0, ti, tq.rows[0].length - 1, "r"); }
          tbMenu(e.clientX, e.clientY); return;
        }
        if (fr) { var id = fr.getAttribute("data-id"); if (E.sel.indexOf(id) < 0) choose(members(id)); } else if (E.sel.length) choose([]);
        menu(e.clientX, e.clientY, fr ? null : at, at);
      });
      // the room around the slide: a click there lets go of what is chosen
      E.room.addEventListener("pointerdown", function (e) { if (e.target === E.room || e.target === E.space || e.target === E.scroll) { menuShut(); P.panel.leave(); if (E.sel.length) choose([]); } });
      // a file dropped on a logo box is that box's logo (the box lit while a file is over it); a file dropped anywhere else on the screen is
      // never opened by the browser in place of the app: it is said where a logo goes (a field of the panel that takes a file takes it itself)
      function boxAt(e) {
        if (E.mode === "slide") { var pf = e.target && e.target.closest && e.target.closest('.ed-o[data-k="pic"]'); if (pf && E.over.contains(pf) && isPlace(objOf(pf.getAttribute("data-id")))) return pf;      // on a slide: a layout's place for a picture (plan step S12c)
          var lf = e.target && e.target.closest && e.target.closest('.ed-o[data-k="logo"]'); return lf && E.over.contains(lf) ? lf : null; }      // and a logo box, the theme's or the slide's own (step N13)
        var f = e.target && e.target.closest && e.target.closest('.ed-o[data-k="logo"]'); return f && E.over.contains(f) ? f : null; }
      // the engine's one drop zone (observation 396): the box under the pointer lit, the first file taken, Upload asked on this surface (step AF-A)
      function inSlide(e) { var w0 = E.wrap.getBoundingClientRect(); return e.clientX >= w0.left && e.clientX <= w0.right && e.clientY >= w0.top && e.clientY <= w0.bottom; }
      if (P.bringin) P.bringin.zone(E.layer, { where: function () { return E.hero ? "" : E.dash ? "dashboards" : "slides"; }, when: function (e) { return !e.defaultPrevented; }, at: boxAt, said: function (t) { say(t); },
        effect: function (e, f) { return f || onBasics() || (!onOv() && inSlide(e)) ? "copy" : "none"; }, take: function (file, e, f) {
        var q = f ? objOf(f.getAttribute("data-id")) : null;
        if (onBasics()) { if (file) basicsLogo(file).then(null, function (x) { say(x && x.message || "This file could not be read."); }); return; }      // on a theme's Basics a file dropped is its logo (step DT1)
        if (file && isEnd() && /\.(pptx|potx|ppt|pot)$/i.test(file.name || "")) { endTake(file).then(null, function (x) { say(x && x.message || "This file could not be read."); }); return; }
        if (!q && lockNow()) { say(FROM_FILE); return; }
        if (!q && file && E.mode === "slide" && !E.hero && /\.(xlsx|xlsm|xls|xlsb|ods)$/i.test(file.name || "")) { sheetTake(file, inch(e)).then(null, function (x) { say(x && x.message || "This file could not be read.", { ms: 9000 }); }); return; }      // a spreadsheet dropped on a slide: its table is picked and brought in (step N15f)
        if (!q && file && E.mode === "slide" && !E.hero && /\.(pptx|potx|ppt|pot|html?)$/i.test(file.name || "")) { fileTake(file, inch(e)).then(null, function (x) { say(x && x.message || "This file could not be read.", { ms: 9000 }); }); return; }      // a slide file or an HTML file dropped on a slide (step N13)
        if (!q) {                                                       // a picture dropped on the slide stands where it was dropped; elsewhere it is said where a file goes
          var w0 = E.wrap.getBoundingClientRect(), inS = e.clientX >= w0.left && e.clientX <= w0.right && e.clientY >= w0.top && e.clientY <= w0.bottom;
          if (inS && file) { picFile(file, inch(e)).then(null, function (x) { say(x && x.message || "This picture could not be read."); }); return; }
          say(E.mode === "slide" ? "Drop a picture on the slide." : "Drop a picture on the slide, or a logo on a logo box."); return;
        }
        if (file && q.k === "pic") { choose(members(q.id)); picReplace(q, file).then(null, function (x) { say(x && x.message || "This picture could not be read."); }); return; }      // a picture's place takes the file dropped on it
        if (file) { choose(members(q.id)); logoTake(q, file).then(null, function (x) { say(x && x.message || "This file could not be read."); }); }
      } });
    }

