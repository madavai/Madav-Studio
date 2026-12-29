  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: dkBring, dkItems, dkSlide, G8, slGone, slLayouts, thDrop, TP_PPI, tpApart, tpLook, tpLookAPI, tpMedia, tpOpen, tpPicture, tpPrev, tpRoom,
    tpSvgUrl, tpTake
  uses head.js: el, hosts, icon, mounted, ROUTES, VIEWS
  uses bar.js: save, say
  uses views.js: here, offer, route
  uses settings.js: closeMenu, IN, SEC
  uses documents.js: bringWin, card, closeCards, docInto (set), PG_COPY_FULL, pgAsk, pgBlank, pgData, pgEdit, pgEvery, pgFirst, pgFull, pgHold,
    pgList, pgNone, srcFactory, srcRecord, tb, tbFigs, tbFigsDrop, tbFigsTo, tbTabs
  uses themes.js: CO, TH_STD, thOpen, thRead
  uses slides.js: cvKeep, cvMem, cvRead, FILE, recSure, SL_MAX, SL_TITLE, slAnswered, slApply, slAsk, slCanvas, slCharts, slCopy, slDash, slDue,
    slEdKeep, slFiles, slFollow, slFresh, slFromDash, slGet, slHas, slId, slideList (set), slKeep, slLinks, slMake, slMini, slName, slNew, slOn,
    slPractice, slPut, slRead, slRename, slRoute, slSmall, slStand, slStandOn, slStore, slThemeCards, slTidy, slToName, slUp, slWait, slWear, slWearOf
  uses decks.js: ctxKey, ctxOf, ctxRename, decks, DK_ADD, DK_MAX, dkCount, dkEndAt, dkEndFiles, dkEndKeep, dkEndLoad, dkEndMini, dkEndRaw,
    dkEndsFiles, dkEndsFor, dkEnsureId, dkEyeOff, dkGet, dkKeep, dkLookOf, dkNew, dkOf, dkOut, dkOwnKeep, dkPut, dkRemove, dkRename, dkSetLook,
    dkTidy, dkTrail, edGo (set), HIST, histDo, histRedo, histTell, histUndo, lookApi, nSaid, opCopy, opDuplicate, opEndAdd, opEndAgain, opEye, opMove,
    opOrder, opPaste, opRemove, opSection, opTargets, secHolds, slClip, slCount, slEdit, slErase, slHidden, slShows, slWords
  uses archive.js: shared
  uses shared.js: AS, viewer, wrote
  */
  // ---- a presentation brought in from a file (piece 7): a presentation file, a Markdown or an HTML file is read in the page
  // (templates/deckin.js, fixed rules, no model). The window says what it holds and offers the owner's two ways: "Make it
  // beautiful" (the same slides in the design theme, laid out again where a slide is crowded, every change listed and
  // each one can be taken back) or "Turn its figures into a dashboard" (each table of figures a dashboard of its own).
  // a slide of a presentation, made without leaving the page, in the theme chosen (`theme`: "" the default's), what it holds laid on its
  // canvas by the one rule of tiles on a slide (slOn; plan step S15)
  function dkSlide(title, lead, items, theme, cv, name) {
    var id = slId(), s = { id: id, title: cv ? "" : String(title || "").replace(/\s+/g, " ").trim().slice(0, SL_TITLE) || "New slide", lead: String(lead || "").replace(/\s+/g, " ").trim().slice(0, 160), name: String(name || "").replace(/\s+/g, " ").trim().slice(0, 80), when: new Date().toISOString() };
    if (theme === "std" || theme === "none" || /^t[a-z0-9]{7}$/.test(theme || "")) s.theme = theme;
    slideList.push(s); slideList = slTidy(slideList); slKeep();
    if (cv && PORTAL.canvas) { var cw = { objs: cv.objs || [] }; ["own", "bg", "pic"].forEach(function (k) { if (cv[k]) cw[k] = cv[k]; }); cvRead().slides[id] = (PORTAL.canvas.clean({ v: 1, slides: { x000: cw } }, "slide") || { slides: {} }).slides.x000 || { objs: [] }; cvKeep(); }      // a slide of a template of its own design (round step R7)
    slRoute(slGet(id)); if (items && items.length) slOn(id, items); return id;
  }
  function dkEng(k) {                                                 // a data set's engine, made ready without being shown
    return new Promise(function (ok) {
      try { if (/^page-/.test(k)) { PORTAL.shell.mount("sheet"); if (PORTAL.sheetWake) PORTAL.sheetWake(k); } } catch (e) {}
      var n = 0; (function again() { var E = (PORTAL.kpiLive || { eng: {} }).eng[k]; if (E && E.chartOf) { ok(E); return; } if (++n > 50) { ok(null); return; } setTimeout(again, 100); })();
    });
  }
  // the components of a planned slide; a table of figures becomes a live chart of the reader's own figures (kept as a data set
  // of the presentation, made once and used again when the change is made again), or stays a table when no chart can be had
  function dkItems(parts, sets, name) {
    var D = PORTAL.deckIn, P = PORTAL.shell.pages, n = 0, said = [];
    function nid() { return "k" + Date.now().toString(36) + "d" + (n++) + Math.random().toString(36).slice(2, 5); }
    function table(p) { return { id: nid(), type: "kpi", form: "text", kind: "table", title: p.title || "", note: p.rows.map(function (r) { return r.join(" | "); }).join("\n"), val: "", size: p.size }; }
    return Promise.all(parts.map(function (p) {
      if (p.kind !== "chart") { var it = { id: nid(), type: "kpi", form: "text", kind: p.kind, title: p.title || "", note: p.note || "", val: "", size: p.size }; if (p.img) it.img = p.img; return Promise.resolve(it); }
      var rows = p.rows.map(function (r) { return r.slice(); }); if (!rows[0][0]) rows[0][0] = "Name";
      var have = sets[p.key] && pgData(sets[p.key]) ? Promise.resolve({ key: "page-" + sets[p.key] }) : P && P.make && P.can() ? P.make((p.title || name) + ".csv", new TextEncoder().encode(D.csv(rows)), (name + " · " + (p.title || "figures")).slice(0, 60), { typed: rows }).then(function (r) { sets[p.key] = r.key.slice(5); return r; }) : Promise.reject(0);
      return have.then(function (r) { return dkEng(r.key).then(function (E) {
        var def = E ? E.chartOf(p.cols.map(function (c) { return rows[0][c]; }), rows[0][0], p.title) : null; if (!def) throw 0;
        def.size = p.size; return { id: nid(), type: "far", from: r.key, kpi: def, name: p.title || def.title || rows[0].slice(1).join(", ").slice(0, 60), size: p.size };
      }); }).catch(function () { said.push(p.key); return table(p); });
    })).then(function (items) { return { items: items, said: said }; });
  }
  // a presentation's file comes through the one engine of every file brought in: at once under Upload on the New screen (step NW1), in its
  // window where no screen stands under it (`dkPick`: another file). What is made is this place's own first, slides; a table chosen there is a
  // data source (step DA3d3: a file never makes a dashboard). `before`: the screen shuts first
  function dkWay(into, before) {
    return { from: "deck", where: "slides", id: "tp-upway", makes: ["slides", { id: "source", accept: ".json,.csv,.xlsx,.xls,.tsv,.tab" }], done: function (f, m, via) { if (before) before(); if (m === "source" && PORTAL.shell.pages && PORTAL.shell.pages.can()) PORTAL.shell.pages.bringSource(f, via); else dkBring(f, into); } };
  }
  function dkPick(into) { bringWin(dkWay(into)); }
  function dkBring(file, into) { PORTAL.late.ask("shell-panel", function () { dkBring0(file, into); }); }      // the reader and, after it, the panel of its windows' rows come after the shell (steps WL1, EN8): a file chosen before they have is read once they stand
  function dkBring0(file, into) {
    var D = PORTAL.deckIn; if (!D) return; if (!file) { dkPick(into); return; }
    if (viewer() || FILE || !slAsk()) return;
    var told = Date.now(), sn = say("Reading " + file.name + "…"), hush = function () { if (sn) PORTAL.said.hush(sn); };      // the words go as its window comes
    D.read(file, { step: function (n, of) { if (Date.now() - told > 700) { told = Date.now(); sn = say("Reading " + file.name + ": slide " + n + " of " + of); } } }).then(function (src) { hush(); dkWin(src, into, file.name); }, function (e) { hush();
      card("This file could not be brought in", [el("p", { text: e && e.words ? e.message : "This file could not be read as a presentation." })], function (shut) { return [tb("Choose another file", "pz-go", function () { shut(); dkPick(into); }), tb("Close", "", shut)]; });
    });
  }
  // the window of what it holds and its ways (templates/opendeck.js, which comes after the shell with the reader: step OP1), and what it asks of the shell
  function dkWin(src, into, fname) { PORTAL.deckOpen.win(src, into, fname); }
  function dkLeftSaid(src) {                                          // what the ways that lay a file's slides out again leave out
    var left = []; if (src.hidden) left.push(src.hidden + (src.hidden === 1 ? " hidden slide is" : " hidden slides are") + " left out.");
    if (src.left.indexOf("slides") >= 0) left.push("Only the first 60 slides are brought in."); if (src.left.indexOf("pictures") >= 0) left.push("Only the first 24 pictures are brought in.");
    return left.join(" ");
  }
  function dkKit() {
    return { el: el, icon: icon, card: card, tb: tb, say: say, close: closeCards, leftSaid: dkLeftSaid, plan: dkPlan, dash: dkFigs, take: dkTake, tplIcon: TP_IC,
      figs: { keep: tbFigs, to: tbFigsTo, drop: tbFigsDrop },      // the figures of its charts (step OP1)
      room: function () { return { slides: SL_MAX - slideList.length, decks: DK_MAX - decks.length, maxSlides: SL_MAX, maxDecks: DK_MAX }; },
      tpl: G8 ? function (src, fname) { tpFromFile({ name: (src.name || fname || "").replace(/\.[a-z0-9]+$/i, ""), count: src.slides.length + (src.slides.length === 1 ? " slide" : " slides"), make: function (nm, ab, words) { return G8.fromPlan({ plan: PORTAL.deckIn.beautify(src, {}).slides, name: nm, about: ab, words: words, from: "yours" }); } }); } : null };
  }
  // a file's slides as they are, made a presentation at once (step OP1): each a slide of one's own that wears no theme, under its own title, with its notes,
  // its transition and whether it is hidden; a click that leads to a slide of the file leads to the slide made of it; the file's sections; what did not
  // come along is kept beside it (`deck:<id>`, src 2). No cover or closing is added: its own slides are the whole of it
  function dkTake(title, list, o) {
    var C = PORTAL.canvas, ids = [], of = {}, all = cvRead(), L = lookApi(), secs = [], last = null, now = new Date().toISOString();
    list.forEach(function (x) {
      var id = slId(), s = { id: id, title: "", lead: "", name: String(x.name || "").replace(/\s+/g, " ").trim(), when: now, theme: "none" }; if (x.hide) s.hide = 1; slideList.push(s); ids.push(id); if (x.part) of[x.part] = id;
      if (x.sec == null) last = null; else { if (x.sec !== last) secs.push({ id: "sec" + (secs.length + 1).toString(36) + "f", name: x.sec, at: id }); last = x.sec; }
    });
    slideList = slTidy(slideList); slKeep();
    list.forEach(function (x, i) {
      Object.keys(x.go || {}).forEach(function (q) { var to = of[x.go[q]]; if (to) x.canvas.objs.forEach(function (y) { if (y.id === q && !y.on) y.on = { go: "slide", to: "slide-" + to }; }); });
      all.slides[ids[i]] = (C.clean({ v: 1, slides: { x000: x.canvas } }, "slide") || { slides: {} }).slides.x000 || { objs: [] }; slRoute(slGet(ids[i]));
      if (x.notes && PORTAL.shell.notes) PORTAL.shell.notes.set("slide-" + ids[i], x.notes); if (x.trans && x.trans.m && L && L.setEach) L.setEach("slide-" + ids[i], x.trans);
    });
    cvKeep(); docInto = o.into || null; var d = dkNew(title, ids, { from: o.from || "", src: 2, secs: secs }); docInto = null;
    if (IN) IN.keep(o.rec, "deck:" + d.id).then(null, function () {});
    location.hash = "#deck-" + d.id; return d;
  }
  // "Make it beautiful": what the rules will change, slide by slide, each with a switch; nothing is made until the button
  function dkPlan(src, into, fname, deck) {
    var D = PORTAL.deckIn, off = {}, plan = D.beautify(src, off), list = el("div", { class: "dk-changes" }), count = el("p", { class: "dk-count" });
    if (deck) off = JSON.parse(JSON.stringify(deck.off || {}));
    function paint() {
      var now = D.beautify(src, off), n = now.slides.length;
      count.textContent = src.slides.length + (src.slides.length === 1 ? " slide" : " slides") + " in the file " + (n === src.slides.length ? "make as many slides." : "make " + n + " slides.");
    }
    var by = {}; plan.changes.forEach(function (c) { (by[c.si] = by[c.si] || []).push(c); });
    Object.keys(by).forEach(function (si) {
      var s = src.slides[+si], grp = el("div", { class: "dk-grp" }, [el("b", { class: "dk-st", translate: "no", text: (+si + 1) + ". " + (s.title || "Slide " + (+si + 1)) })]);
      by[si].forEach(function (c) {
        grp.appendChild(PORTAL.panel.rows([{ ctl: "switch", key: c.id, label: c.what, get: function () { return !off[c.id]; }, set: function (v) { if (v) delete off[c.id]; else off[c.id] = 1; paint(); } }]).el);
      });
      list.appendChild(grp);
    });
    paint();
    var intro = el("p", { class: "dk-intro", text: "Every slide stands in the theme chosen here, its whole look: its ground, its title, its fonts, its colours and its logo. Where a slide is crowded, these rules lay it out again. Switch off any change you do not want; each can also be taken back later." });
    // the theme the slides wear (the owner's observation 16b), the default chosen, by the one dropdown of themes (step EN2); "Manage themes…"
    // leaves this window, which the themes' own window leads back to (`PORTAL.win.from`)
    var thr = thDrop({ id: "dk-themes", manage: viewer() ? null : function () { if (PORTAL.win && PORTAL.win.from) PORTAL.win.from(function () { dkPlan(src, into, fname, { off: off }); }); closeCards(); thOpen(); } });
    // what the file holds that the slides do not take: its own clicks and links (decision 623: reading them is a step of its own), a hidden slide
    if (src.whole && dkLeftSaid(src)) list.insertBefore(el("p", { class: "dk-left", text: dkLeftSaid(src) }), list.firstChild);
    var acts = src.acts && src.acts.length ? el("p", { class: "dk-left", id: "dk-acts", text: (src.acts.length === 1 ? "Slide " + src.acts[0] + " has clicks or links of its own" : "Slides " + src.acts.join(", ") + " have clicks or links of their own") + ": they are left out." }) : null;
    card("Make it beautiful", [intro, thr.el, plan.changes.length ? list : el("p", { class: "dk-calm", text: "Nothing on its slides is crowded: each one is put in the theme chosen as it is." }), acts, count], function (shut) {
      var go = tb("Make the presentation", "pz-go", function () {
        var need = D.beautify(src, off).slides.length;
        if (slideList.length + need > SL_MAX) { say("This browser keeps up to " + SL_MAX + " slides of your own; this presentation needs " + need + ". Remove some slides first."); return; }
        if (decks.length >= DK_MAX) { say("This browser keeps up to " + DK_MAX + " presentations. Remove one first."); return; }
        go.disabled = true; go.textContent = "Making the slides…";
        dkMake(src, off, into, fname, thr.value()).then(function () { shut(); }, function (e) { go.disabled = false; go.textContent = "Make the presentation"; say((e && e.message) || "The presentation could not be made."); });
      }); go.id = "dk-make";
      var back = tb("Back", "", function () { shut(); dkWin(src, into, fname); });
      return [go, back, tb("Cancel", "", shut)];
    });
  }
  function dkMake(src, off, into, fname, theme) {
    var D = PORTAL.deckIn, plan = D.beautify(src, off), sets = {}, ids = [], of = {}, lost = 0, name = (src.name || "A presentation").slice(0, 60);
    return plan.slides.reduce(function (pr, ps) {
      return pr.then(function () { return dkItems(ps.parts, sets, name).then(function (r) {
        lost += r.said.length; var id = dkSlide(ps.title, ps.lead, r.items, theme); ids.push(id); of[id] = ps.si;
        if (ps.notes && PORTAL.shell.notes) PORTAL.shell.notes.set("slide-" + id, ps.notes);
      }); });
    }, Promise.resolve()).then(function () {
      docInto = into || null;
      // the file's own sections (plan step NF4): a section starts at each slide whose section is not the one before it
      var secs = [], last = null; plan.slides.forEach(function (ps, i) { var nm = ((src.slides || [])[ps.si] || {}).sec; if (nm == null) { last = null; return; } if (nm !== last) secs.push({ id: "sec" + (secs.length + 1).toString(36) + "f", name: nm, at: ids[i] }); last = nm; });
      var d = dkNew(src.name || "A presentation", ids, { from: fname || "", src: 1, of: of, off: off, sets: sets, secs: secs });
      if (IN) IN.keep({ src: src, name: fname || "", when: new Date().toISOString() }, "deck:" + d.id).then(function () {}, function () {});
      location.hash = "#slide-" + ids[0];
      setTimeout(function () { say(ids.length + (ids.length === 1 ? " slide" : " slides") + " made" + (plan.changes.length ? ", " + plan.changes.filter(function (c) { return !off[c.id]; }).length + " changed: Changes takes any back." : ".") + (lost ? " " + lost + (lost === 1 ? " table" : " tables") + " of figures stayed a table: no chart could be made of " + (lost === 1 ? "it." : "them.") : "")); }, 400);
      return d;
    });
  }
  // the changes of a presentation brought in, each one switched on or off again: the slides it came from are made again by the
  // same rules, the others stay as the reader left them
  function dkChanges(did) { PORTAL.late.ask("shell-panel", function () { dkChanges0(did); }); }
  function dkChanges0(did) {
    var d = dkGet(did), D = PORTAL.deckIn; if (!d || !d.src || !IN || !D) return;
    recSure("deck:" + did).then(null, function (e) { say(e.message); }).then(function (rec) {
      if (rec === undefined) return;                                   // it could not be read, and is still kept (step HF12)
      if (!rec || !rec.src) { say("The file this presentation came from is not kept in this browser any more."); return; }
      var src = rec.src, plan = D.beautify(src, {}), box = el("div", { class: "dk-changes" }), by = {};
      plan.changes.forEach(function (c) { (by[c.si] = by[c.si] || []).push(c); });
      if (!plan.changes.length) box.appendChild(el("p", { class: "dk-calm", text: "Nothing was changed: every slide was put in your design theme as it was." }));
      Object.keys(by).forEach(function (si) {
        var s = src.slides[+si], grp = el("div", { class: "dk-grp" }, [el("b", { class: "dk-st", translate: "no", text: (+si + 1) + ". " + (s.title || "Slide " + (+si + 1)) })]);
        by[si].forEach(function (c) {
          var on = !d.off[c.id], busy = false, row = PORTAL.panel.rows([{ ctl: "switch", key: c.id, label: c.what, off: function () { return busy; }, get: function () { return on; }, set: function (v) {
            busy = true; on = v; dkRedo(d, src, +si, c.id, !v).then(function () {}, function () { on = !v; }).then(function () { busy = false; row.paint(); }); } }]);
          grp.appendChild(row.el);
        });
        box.appendChild(grp);
      });
      card("Changes made to " + d.title, [el("p", { class: "dk-intro", text: "What “Make it beautiful” changed. Switch one off to take it back: the slides it touched are made again from the file without it (what you wrote on those slides since goes with them). Switch it on to make it again." }), box]);
    }, function () { say("The file this presentation came from could not be read from this browser."); });
  }
  function dkRedo(d, src, si, cid, off) {
    var D = PORTAL.deckIn; if (off) d.off[cid] = 1; else delete d.off[cid];
    var old = d.slides.filter(function (x) { return d.of[x] === si; }), at = old.length ? d.slides.indexOf(old[0]) : d.slides.length, here = (location.hash || "").slice(7), was = old.indexOf(here);
    var plan = D.beautify(src, d.off).slides.filter(function (p) { return p.si === si; }), ids = [], th = ((slGet(old[0] || d.slides[0]) || {}).theme) || "";      // made again in the theme the slides it replaces wear
    return plan.reduce(function (pr, ps) { return pr.then(function () { return dkItems(ps.parts, d.sets, d.title).then(function (r) { ids.push(dkSlide(ps.title, ps.lead, r.items, th)); }); }); }, Promise.resolve()).then(function () {
      d.slides = d.slides.filter(function (x) { return old.indexOf(x) < 0; }); d.slides.splice.apply(d.slides, [Math.min(at, d.slides.length), 0].concat(ids));
      old.forEach(function (x) { delete d.of[x]; }); ids.forEach(function (x) { d.of[x] = si; });
      dkKeep(); old.forEach(function (x) { slGone(x); }); dkTrail(d);
      wrote((off ? "A change taken back: " : "A change made again: ") + d.title);
      if (was >= 0) location.hash = "#slide-" + ids[Math.min(was, ids.length - 1)]; else if (here && d.slides.indexOf(here) >= 0) PORTAL.shell.redraw("slide-" + here);
      say(off ? "Taken back: the slide stands as the file had it." : "Made again.");
    });
  }
  // "Turn its figures into a dashboard": each table of figures ticked becomes a dashboard of its own (a page from a file, with
  // every tool of a dashboard); the first one opens
  function dkFigs(src, into) {
    var D = PORTAL.deckIn, P = PORTAL.shell.pages, figs = D.figures(src), on = figs.map(function () { return true; });
    var list = el("div", { class: "dk-changes" }, [PORTAL.panel.rows(figs.map(function (f, i) {
      return { ctl: "switch", key: "fig" + i, label: f.name, own: true, get: function () { return on[i]; }, set: function (v) { on[i] = v; }, line: (f.rows.length - 1) + " rows, " + (f.rows[0].length) + " columns: " + f.rows[0].slice(0, 5).join(", ") + (f.rows[0].length > 5 ? "…" : "") + (f.name !== f.from ? " (on “" + f.from + "”)" : "") };
    })).el]);
    card("Turn its figures into a dashboard", [el("p", { class: "dk-intro", text: "Each table ticked is made a dashboard of its own, the table its own data source, by the same fixed rules as a file of figures: its lead figures, by month where it has months, by each grouping, and a table." }), list], function (shut) {
      var go = tb("Make the dashboards", "pz-go", function () {
        var pick = figs.filter(function (f, i) { return on[i]; }); if (!pick.length) { say("Tick at least one table."); return; }
        if (!P || !P.make || !P.can()) { say("This copy of the portal cannot keep figures."); return; }
        go.disabled = true; go.textContent = "Making…"; var made = [];
        pick.reduce(function (pr, f) { return pr.then(function () { return P.make(f.name + ".csv", new TextEncoder().encode(D.csv(f.rows)), f.name).then(function (r) { made.push(r.key); if (SEC) { SEC.claim(r.key); if (into) SEC.put(r.key, into); } }); }); }, Promise.resolve())
          .then(function () { shut(); location.hash = "#" + made[0]; say(made.length + (made.length === 1 ? " dashboard made." : " dashboards made: each is on the home.")); },
            function (e) { go.disabled = false; go.textContent = "Make the dashboards"; say((e && e.message) || "The dashboards could not be made."); if (made.length) location.hash = "#" + made[0]; });
      }); go.id = "dk-figs-make"; return [go, tb("Cancel", "", shut)];
    });
  }
  // a slide removed (the Slide panel's Remove, pressed twice): deleted as several are on a page of slides, so Undo brings it back while
  // its page of slides or the editing screen is open. A presentation whose last slide goes stays, empty (plan step S12b). A slide that
  // stands on no page of slides (in no folder) is removed outright
  function slRemove(id) {
    if (!slAsk()) return; var k = "slide-" + id, ctx = ctxKey(k);
    if (ctx && opRemove([k], ctx)) return;
    wrote("Slide removed"); slErase(id);
    var ed = PORTAL.editor && PORTAL.editor.current ? PORTAL.editor.current() : null; if (ed && ed.slide === id) ed.close();
    location.hash = "#home";
  }
  function slGone(id) {
    var k = "slide-" + id; slideList = slideList.filter(function (s) { return s.id !== id; }); slKeep();
    slStore(function (all) { delete all[k]; });
    if (PORTAL.canvas) { var cd = cvRead(); delete cvMem[id]; if (cd.slides[id]) { delete cd.slides[id]; cvKeep(); } }      // what stood on it goes with it
    if (PORTAL.shell.present && PORTAL.shell.present.page) PORTAL.shell.present.page(k, false);
    if (SEC) SEC.drop(k);
    setTimeout(function () { delete ROUTES[k]; if (PORTAL.kpiLive) { delete PORTAL.kpiLive.pages[k]; delete PORTAL.kpiLive.bare[k]; } if (hosts[k]) { hosts[k].remove(); delete hosts[k]; delete mounted[k]; } delete VIEWS[k]; }, 0);
  }
  // ---- templates (piece 8 of the studio): a presentation's storyline (its slides, each a layout of components with hint words and what to
  // say) and its transition, described in values, never code (templates/gallery.js `clean`, engine/build/gallery.py: the same rules). It always
  // wears the company's design. Where they come from: the company's folder (`tp-data`), the company's shared through the store
  // (`portal.tpl-company`, this device's copy), and the reader's own brought in from a file (`portal.templates`, up to 24: a slide file, a
  // template file, the layouts of a presentation file). Nothing of one's own is saved as one (step NW1, observation 489: Save as is out of the
  // code), and a dashboard has none; a dashboard made from one before keeps its description with its figures (`tpl`)
  var TP_KEY = "portal.templates", TP_CO = "portal.tpl-company", TP_MAX = 24, G8 = PORTAL.gallery || null;
  var TP_IC = ["M4 4h7v7H4z", "M13 4h7v4h-7z", "M13 10h7v10h-7z", "M4 13h7v7H4z"], TP_DECK = ["M3 5h18v12H3z", "M8 21h8", "M12 17v4"], TP_DASH = ["M4 19V9", "M10 19V5", "M16 19v-7", "M22 19H2"], TP_SRC = ["M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z", "M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6", "M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"], TP_UP = ["M12 15V3", "M7 8l5-5 5 5", "M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"], TP_HAVE = ["M4 4h7v7H4z", "M13 4h7v7h-7z", "M4 13h7v7H4z", "M15 16.5l1.8 1.8 3.2-3.6"];
  function tpDecks(list, from, n) { return G8.cleanAll(list, from, 200).filter(function (t) { return t["for"] === "deck"; }).slice(0, n); }      // a presentation's templates alone (step NW1): a dashboard starts blank, from a data source or from the dashboards there are
  function tpBuilt() {
    try { var j = JSON.parse(document.getElementById("tp-data").textContent || "{}") || {};
      return { list: G8 ? tpDecks(Array.isArray(j.templates) ? j.templates : [], "company", 200) : [] };
    } catch (e) { return { list: [] }; }
  }
  function tpMine() { if (FILE || !G8) return []; try { return tpDecks(JSON.parse(localStorage.getItem(TP_KEY) || "[]"), "yours", TP_MAX); } catch (e) { return []; } }
  function tpKeepMine(list) { try { localStorage.setItem(TP_KEY, JSON.stringify(list.slice(0, TP_MAX).concat(tpUnread()))); return true; } catch (e) { say("This browser has no room to keep the template."); return false; } }
  function tpCompany() {
    if (FILE || !G8) return { at: "", list: [] };
    try { var j = JSON.parse(localStorage.getItem(TP_CO) || "{}") || {}; return { at: String(j.at || ""), list: tpDecks(j.list, "company", TP_MAX).map(function (t) { t.shared = 1; return t; }) }; } catch (e) { return { at: "", list: [] }; }
  }
  // every template there is (no built-in one: observations 286 and 292): the company's (shared, then its folder), the reader's own. Within one
  // place an id is used once; the reader's own may share an id with another place's: `key` tells them apart.
  function tpAll() {
    var b = tpBuilt(), seen = {}, out = [], off = tpOff();
    tpCompany().list.concat(b.list, tpMine().map(tpDsOn)).forEach(function (t) {
      var k = t.from + ":" + t.id; if (seen[k]) return; seen[k] = 1; t.key = k; if (off.indexOf(k) >= 0) t.off = 1; out.push(t);
    });
    return { list: out };
  }
  function tpUsed(t) { wrote("Template used: " + t.name); }
  function tpGroup(t) { return t.from === "company" ? "Your company's" : "Yours"; }
  // a template's look as a presentation keeps it (`look` of a deck: its transition, move, dir, dur). A template brings its layout
  // and words only (the owner's observation 16c): the slides made from it wear the theme chosen whole, its ground and its picture too
  function tpLook(l) {
    if (!l) return null; var o = {};
    if (typeof l.move === "string") { o.move = l.move; if (l.dir) o.dir = l.dir; if (l.secs) o.dur = l.secs; }
    return Object.keys(o).length ? o : null;
  }
  function tpLookAPI() { return PORTAL.shell.present && PORTAL.shell.present.look ? PORTAL.shell.present.look : null; }
  function tpMove(l) {
    var LK = tpLookAPI(), m = l && typeof l.move === "string" ? l.move : null;
    if (m === null) return { name: "As your other slides", art: null };
    var t = (LK ? LK.moves() : []).filter(function (x) { return x.k === m; })[0];
    return { name: t ? t.name : "Glide", art: LK && LK.art ? LK.art(m) : null };
  }
  // ---- what a template looks like, drawn from its description: a slide with its ground, its title and its components with their
  // hint words; a dashboard as the map of its tiles. One drawing serves the gallery's tiles and the detail (`cqw`: it scales).
  function tpPart(p) {
    var b = el("span", { class: "tp-p tp-p-" + p.kind }); b.style.gridColumn = "span " + Math.max(2, Math.min(12, p.w || 12));
    var lines = String(p.text || "").split("\n").filter(function (x) { return x.trim(); });
    if (p.kind === "head") { b.appendChild(el("b", { class: "tp-ph", text: p.title || lines[0] || "" })); if (p.title && lines.length) b.appendChild(el("span", { class: "tp-tx", text: lines.join(" ") })); return b; }
    if (p.title) b.appendChild(el("b", { class: "tp-pt", text: p.title }));
    if (p.kind === "fig") b.appendChild(el("strong", { class: "tp-fv", text: p.value || "—" }));
    else if (p.kind === "list" || p.kind === "steps") b.appendChild(el("span", { class: "tp-ls" }, lines.slice(0, 5).map(function (x, i) { return el("span", { class: "tp-li" }, [el("i", { text: p.kind === "steps" ? String(i + 1) : "" }), el("span", { text: x })]); })));
    else if (p.kind === "table") { var rows = lines.slice(0, 5); b.appendChild(el("span", { class: "tp-tb" }, (rows.length ? rows : ["", "", ""]).map(function (r, i) { return el("span", { class: "tp-tr" + (i ? "" : " hd") }, r.split("|").slice(0, 5).map(function (c) { return el("i", { text: c.trim() }); })); }))); }
    else if (p.kind === "chart") b.appendChild(el("span", { class: "tp-ch", "aria-hidden": "true" }, [38, 62, 48, 80, 66, 92].map(function (n) { var i = el("i"); i.style.height = n + "%"; return i; })));
    else if (p.kind === "pic") b.appendChild(el("span", { class: "tp-pic", "aria-hidden": "true" }, [icon(["M3 5h18v14H3z", "M3 16l5-5 4 4 3-3 6 6", "M15.5 9.5h.01"])]));
    else if (p.kind === "link") b.appendChild(el("span", { class: "tp-lk", text: lines[0] || "Open a page" }));
    else b.appendChild(el("span", { class: "tp-tx", text: lines.join(" ") }));
    return b;
  }
  function tpSlide(t, at) {
    var s = t.slides[Math.max(0, Math.min(t.slides.length - 1, at || 0))];
    return el("span", { class: "tp-slide" }, [el("b", { class: "tp-st", text: s.title || "" }), s.lead ? el("span", { class: "tp-sl", text: s.lead }) : null, el("span", { class: "tp-sg" }, s.parts.map(tpPart))]);
  }
  var TP_DRAW = { spark: "fig", figure: "fig", fcast: "line", trend: "cols", columns: "cols", line: "line", area: "area", bars: "bars", by: "ring", ring: "ring", pie: "ring", treemap: "tree", table: "table", pivot: "table", heat: "heat", funnel: "funnel", pareto: "cols", waterfall: "cols", bridge: "cols" };
  var TP_FORM = { spark: "Figure with its trend", figure: "Figure", fcast: "Forecast to the year's end", trend: "By month", columns: "Columns", bars: "Bars", line: "Line", area: "Area", pie: "Pie", ring: "Ring", treemap: "Tree map", table: "Table", heat: "Heat map", funnel: "Funnel", pareto: "Pareto", waterfall: "Waterfall", bridge: "What changed", pivot: "Pivot table", by: "Shares" };
  var TP_M = ["the lead figure", "a second figure", "a third figure", "a fourth figure", "a fifth figure", "a sixth figure", "a seventh figure", "an eighth figure"];
  var TP_R = { month: "month", id: "each item", gs: "a grouping of a few values", g0: "the first grouping", g1: "the second grouping", g2: "the third grouping", g3: "the fourth grouping", g4: "the fifth grouping", g5: "the sixth grouping" };
  function tpCap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function tpWords(x) {                                               // a tile of a dashboard template, in words: what it will show of any figures
    var m = TP_M[+String(x.m).slice(1)] || TP_M[0], by = x.dims === "rows" ? [] : (x.dims || []).map(function (r) { return TP_R[r]; }).filter(Boolean);
    if (x.dims === "rows") return "A table of every item, with " + m;
    if (x.form === "spark") return tpCap(m) + ", with its trend" + (x.chg ? " and the change on the month before" : "");
    if (x.form === "figure") return tpCap(m);
    if (x.form === "fcast") return tpCap(m) + " to the year's end";
    if (x.form === "trend") return tpCap(m) + " by month";
    if (x.form === "by") return tpCap(m) + " by " + (by[0] || "the first grouping") + (x.top ? ", the largest " + x.top : "");
    if (x.form === "bridge") return "What changed in " + m + (by.length ? ", by " + by.join(" and ") : "");
    return TP_FORM[x.form] + " of " + m + (by.length ? " by " + by.join(" and ") : "") + (x.split ? ", split by " + TP_R[x.split] : "") + (x.top ? ", the largest " + x.top : "");
  }
  function tpMap(t, big) {
    return el("span", { class: "tp-map" }, t.tiles.map(function (x) {
      var d = TP_DRAW[x.form] || "cols", c = el("span", { class: "tp-d tp-d-" + d, title: tpWords(x) }, [el("i", { "aria-hidden": "true" })].concat(big ? [el("small", { text: TP_FORM[x.form] || x.form })] : []));
      c.style.gridColumn = "span " + x.w; return c;
    }));
  }
  function tpPrev(t, at) {
    var p = el("span", { class: "tp-prev " + (t["for"] === "deck" ? "deck" : "dash"), "aria-hidden": "true" });
    p.appendChild(t["for"] === "deck" ? tpSlide(t, at) : tpMap(t)); return p;
  }
  // ---- the templates a reader removed from the list (round step R4; the owner's observation 39.4: "Admin should be able to remove
  // default templates option from list"; chosen "For now, make it editable for everyone"): the company's, by their key, in this
  // browser only, each put back from the foot of the Start window. `portal.tpl-off`: a list of keys ("company:<id>")
  var TP_OFF = "portal.tpl-off";
  function tpOff() { try { var l = JSON.parse(localStorage.getItem(TP_OFF) || "[]"); return Array.isArray(l) ? l.filter(function (k) { return typeof k === "string" && /^company:[a-z0-9-]{1,60}$/.test(k); }).slice(0, 200) : []; } catch (e) { return []; } }
  function tpOffKeep(l) { try { if (l.length) localStorage.setItem(TP_OFF, JSON.stringify(l)); else localStorage.removeItem(TP_OFF); return true; } catch (e) { say("This browser has no room to keep that."); return false; } }
  // ---- the theme as a small dropdown (round step R4; the owner's observation 39: "show a small tile or dropdown options to select a
  // theme", chosen "a small dropdown on top": each theme with a tiny drawing of its main page, "No theme" for plain white slides, and a
  // last line that opens the Design themes list). One control of the shell from a description, for any window that makes slides
  // (PORTAL.shell.themes.drop). `o`: { id, value ("" the default, "std", a theme's id, "none"), none (offer No theme), manage (the
  // last line's act), picked(value) } -> { el, ready, value(), key(), wear(), name(), set(value), shut() }
  // It stands in every place a theme is chosen (step EN2; the engines' review, row 12, the owner: "The dropdown everywhere"): Settings, the
  // Templates screen, a dashboard's and a slide's right panel, "Make it beautiful" and the assistant's presentations; its list is the one
  // menu. `o.house` puts "House" first, the app's own look, which a dashboard wears while it wears no theme (its key and value "house");
  // `o.none` stands only where plain slides are possible; `o.side`: the list's right edge on its key's ("end"); `o.have`: the themes where
  // the place holds them already (the editing screen), so its panel made again reads nothing
  var GEAR = ["M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"];
  function thDrop(o) {
    o = o || {}; var id = o.id || "th-drop", themes = null, on = null, left = false, C = PORTAL.canvas;
    var btn = el("button", { type: "button", class: "thd-b", id: id, "aria-haspopup": "listbox", "aria-expanded": "false" }), wrap = el("div", { class: "thd" }, [btn]);
    function keyOf(v) { if (v === "none" && o.none) return "none"; if (!themes) return null; var t = themes.filter(function (x) { return v ? x.key === v : x.def; })[0]; return t ? t.key : themes.length ? themes[0].key : null; }
    function cur() { return (themes || []).filter(function (x) { return x.key === on; })[0] || null; }
    function swatch(t) {
      var b = el("span", { class: "thd-sw" + (t ? "" : " none"), "aria-hidden": "true" });
      if (t && C && C.mini) {                                         // its main page drawn tiny, its brand colour beside it (the mock's swatch)
        try { var m = C.mini({ theme: t.wear.doc, slide: { title: "", lead: "", objs: [], own: { num: { hide: 1 } } }, colours: t.wear.colours, files: t.wear.files }, 34, { now: true, own: true }); if (m) b.appendChild(m); } catch (e) {}
        var bc = t.wear.colours && t.wear.colours.brand; if (bc) { var i = el("i", { class: "thd-bc" }); i.style.background = bc; b.appendChild(i); }
      }
      return b;
    }
    function paint() {
      var t = cur(); btn.textContent = "";
      btn.appendChild(swatch(on === "none" ? null : t));
      btn.appendChild(el("span", { class: "thd-t" }, [el("small", { text: "Theme" }), el("b", { text: on === "none" ? "No theme" : t ? t.name : "Reading the themes…", translate: t && !t.std && !t.house && on !== "none" ? "no" : "yes" })]));
      btn.appendChild(icon(["M6 9l6 6 6-6"]));
    }
    function shut() { var m = PORTAL.menu.of(btn); if (m) m.shut(); }
    function pick(k) { on = k; paint(); shut(); try { btn.focus(); } catch (e) {} if (o.picked) o.picked(api.value()); }
    function list() {
      if (!themes) return; if (left) { left = false; o.have = null; read().then(list); return; }      // back from "Manage themes…": the themes as they are now
      function line(key, name, note, t) { var sw = swatch(t); sw.classList.add("mn-i"); return { role: "option", on: key === on, at: { "data-theme": key }, title: note, ic: sw, t: el("span", { class: "thd-t" }, [el("b", { text: name, translate: t && !t.std && !t.house ? "no" : "yes" })]), s: note, fn: function () { pick(key); } }; }      // one line: the note at the right, the tick on the chosen one (HT7)
      var rows = themes.map(function (t) { return line(t.key, t.name, t.house ? "The app's own look" : t.def ? "The default" : t.std ? "The build's own look" : "", t); });
      if (o.none) rows.push(line("none", "No theme", "Plain white slides", null));
      if (o.manage) rows.push(null, { role: "button", id: id + "-manage", cls: "thd-m", ic: el("span", { class: "thd-sw ic mn-i", "aria-hidden": "true" }, [icon(GEAR)]), t: el("span", { class: "thd-t" }, [el("b", { text: "Manage themes…" })]), fn: function () { left = true; o.manage(); } });
      PORTAL.menu.open({ by: btn, host: wrap, side: o.side, cls: "thd-l", id: id + "-list", role: "listbox", label: "Theme", line: "thd-o", rows: rows });
    }
    btn.addEventListener("click", list);
    btn.addEventListener("keydown", function (e) { if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !PORTAL.menu.of(btn)) { e.preventDefault(); list(); } });
    paint();
    var api = { el: wrap, shut: shut, key: function () { return on; },
      value: function () { var t = cur(); return on === "none" ? "none" : !t || t.def ? "" : t.key; },
      wear: function () { var t = cur(); return on === "none" ? slWear({ theme: "none" }) : t ? t.wear : slWear({ theme: "" }); },
      name: function () { var t = cur(); return on === "none" ? "No theme" : t ? t.name : ""; },
      set: function (v) { var k = keyOf(v); if (k) { on = k; paint(); } } };
    function read() { return (o.have ? Promise.resolve(o.have) : slThemeCards()).then(function (l) {
      themes = l.filter(function (t) { return t.def; }).concat(l.filter(function (t) { return !t.def; }));
      if (o.house && C) themes.unshift({ key: "house", name: "House", house: true, wear: { key: "house", doc: C.house(), colours: PORTAL.company.colours || {}, files: {}, same: false } });
      on = keyOf(on == null ? o.value || "" : on) || keyOf(""); paint(); return api; },
      function () { themes = []; paint(); return api; }); }
    api.ready = read(); return api;
  }
  // ---- the New screen, the one place to start (step NW1, observation 486; it grew out of the Templates screen of steps R4, N7, OL-SD and
  // DA3d2): a dashboard, a presentation or a data source, by the rail at the right of its head. On top the ways to start as large cards, one of
  // them chosen as it opens; what the chosen way offers stands under them at once, on the same screen; the card at the right says in words what
  // Create makes. New presentation, New dashboard, New slide (its own ways), and Create with Madav's description all
  // open it. Its cards are the chooser's (PORTAL.chooser.row, `size` "way" and "line"), its side the chooser's; a file, a folder and a drive come
  // through PORTAL.bringin alone. The screen is the shell's, made from what it is asked (`o`): { kind ("deck", "dashboard", "source"), slide
  // ({ deck, after, into, edit }: a slide is added), bring ("desc", "file": Bring your own template opened there), focus (a template chosen at once) }
  // Save as and what it kept are out of the code (step NW1, observation 489): a template is one brought in from a file, or the company's, for
  // presentations alone. `tpLeft`: that a dashboard's templates and a slide's or a tab's layouts have left is said once, where they were offered
  // (`portal.saveas-said`: where it was said). What a person kept is never deleted by an update: it stays in the browser, and nothing reads it
  var TP_SAID = "portal.saveas-said";
  function tpRaw(k) { try { var l = JSON.parse(localStorage.getItem(k) || "[]"); return Array.isArray(l) ? l : []; } catch (e) { return []; } }
  function tpUnread() { return tpRaw(TP_KEY).filter(function (t) { return !!t && t["for"] === "dashboard"; }); }
  function tpLeft(kind) {
    var said = tpRaw(TP_SAID); if (FILE || viewer() || said.indexOf(kind) >= 0) return "";
    if (!(kind === "slide" ? tpRaw("portal.slide-layouts").length : kind === "dashboard" && (tpUnread().length || tpRaw("portal.tab-layouts").length))) return "";
    try { localStorage.setItem(TP_SAID, JSON.stringify(said.concat(kind))); } catch (e) {}
    return kind === "slide" ? "“Save as” has left the app, and the slide layouts you saved with it. The slides made from them stay as they are."
      : "“Save as” has left the app, and the dashboard templates and tab layouts you saved with it. The dashboards made from them stay as they are.";
  }
  var NW_IC = { deck: ["M2 3h20", "M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3", "M7 21l5-5 5 5"], dashboard: ["M3 3h7v9H3z", "M14 3h7v5h-7z", "M14 12h7v9h-7z", "M3 16h7v5H3z"], source: TP_SRC,
    blank: ["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z", "M12 8v8", "M8 12h8"], sheet: ["M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z", "M3 9h18", "M3 15h18", "M9 3v18"],
    have: ["M9 9h11a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10a1 1 0 0 1 1-1z", "M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"], up: TP_UP, bring: TP_IC };
  function tpOpen(into, o) { PORTAL.late.ask("shell-panel", function () { tpOpen0(into, o); }); }      // its cards are the chooser's, its rows the panel's, the later of the two after the shell (steps WL1, EN8)
  function tpOpen0(into, o) {
    if (!G8 || FILE || viewer()) return; o = o && typeof o === "object" ? o : {}; if (o.kind !== "dashboard" && !slAsk()) return;
    closeCards(); docInto = into || null;
    var SX = o.slide && typeof o.slide === "object" ? o.slide : null, C = PORTAL.canvas, TH = PORTAL.shell.themes, CH = PORTAL.chooser, PG = PORTAL.shell.pages, figs = !!(PG && PG.can());
    var st = { kind: SX ? "slide" : o.kind === "dashboard" || o.kind === "source" ? o.kind : "deck", way: {}, q: "", tpl: "", src: "", copy: "", as: "", sel: null, at: 0, from: o.bring === "desc" || o.bring === "file" ? o.bring : "slides" };
    if (st.kind === "source" && !figs) st.kind = "dashboard";
    var all = tpAll(), timers = [], plans = {}, left0 = {}, hv = null, HV = {};
    var from = SX ? (slGet(SX.after) || (SX.deck && dkGet(SX.deck) ? slGet(dkGet(SX.deck).slides.slice(-1)[0]) : null)) : null;      // a slide added starts on the theme of the slide it follows (observation 43)
    var q = el("input", { type: "search", id: "tp-q", autocomplete: "off" }), search = el("label", { class: "tp-search" }, [icon(["M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z", "M20 20l-3.5-3.5"]), q]);
    var kinds = el("div", { class: "seg br-seg tp-kind", role: "radiogroup", id: "tp-kind", "aria-label": "What to start" });
    var body = el("div", { class: "tp-body", id: "tp-body" }), count = el("p", { class: "br-room tp-count", id: "tp-count", role: "status", "aria-live": "polite" }), lede = el("p");
    var drop = thDrop({ id: "tp-theme", value: from ? from.theme || "" : "", none: true, side: "end", manage: TH && TH.open ? function () { shut(); TH.open(); } : null, picked: function () { ROWS.forEach(function (g) { g.paint(); }); if (st.sel) paint(); else told(); } });
    var ownPill = el("span", { class: "tp-ownd", id: "tp-ownd", title: "The slides of this template come in as their file has them: the theme chosen is not laid over them" }, [icon(["M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.6 6.7 19.4l1.2-6L3.4 9.3l6-.7z"]), el("span", {}, [el("small", { text: "Theme" }), el("b", { text: "Its own design" })])]);
    var mark = el("span", { class: "br-mark nw-mark" }), offs = el("button", { type: "button", class: "tp-offs", id: "tp-offs" });
    var mk = tb("Create", "pz-go", function () { make(); }), closeB = tb("Close", "", shut); mk.id = "tp-make";
    offs.addEventListener("click", function (e) { e.stopPropagation(); offMenu(); });
    var w = PORTAL.win.open({ id: "tp-win", cls: "br-card tp-card nw-card", attrs: { tabindex: "-1" }, title: "New", line: lede, lead: [mark], body: [body], said: el("span", { class: "tp-fl" }, [count, offs]), foot: [closeB, mk],
      full: { key: "templates", id: "tp-full" }, esc: shut, key: function () { if (!st.sel) return false; st.sel = null; paint(); return true; } }), box = w.el, h2 = w.title;      // Escape first goes back from a template's own page
    var top = box.querySelector(".pz-top"); if (top) top.insertBefore(kinds, top.querySelector(":scope > .ib:not(.nw-mark)"));
    box.addEventListener("pointerdown", function (e) { if (e.target === box || !e.target.closest("button,input,textarea,a,[tabindex]")) try { box.focus({ preventScroll: true }); } catch (x) {} });      // a click on the card keeps the keys in it (never the page or the editing screen under it)
    q.addEventListener("input", function () { st.q = q.value; ROWS.forEach(function (g) { g.paint(); }); told(); });
    function shut() { stop(); drop.shut(); w.close(); docInto = null; }
    function stop() { timers.forEach(clearInterval); timers = []; }
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---- what is started, and its ways (one is always chosen, so the screen is never empty)
    var KINDS = [["dashboard", "Dashboards"], ["deck", "Presentations"]].concat(figs ? [["source", "Data sources"]] : []);
    var HEAD = { slide: "Add a slide", deck: "Start a presentation", dashboard: "Start a dashboard", source: "Start a data source" };
    function ways() {
      if (SX) return [["tpl", "From a template", "One of its slides, or all of them", TP_IC]];
      if (st.kind === "deck") return [["blank", "Blank presentation", "One empty slide in the theme you choose", NW_IC.blank], ["up", "Upload", "A presentation file, a text or a web page", NW_IC.up],
        ["bring", "Bring your own template", "A slide file, a template file or a description", NW_IC.bring], ["have", "From an existing presentation", "Pick slides of the presentations you have", NW_IC.have]];
      if (st.kind === "source") return [["up", "Upload", "A file, a folder or a drive", NW_IC.up], ["blank", "Blank data source", "An empty sheet to type or paste into", NW_IC.sheet], ["have", "From an existing data source", "A copy of one you already have", NW_IC.have]];
      return [["blank", "Blank dashboard", "An empty dashboard, ready to add to", NW_IC.blank]].concat(figs ? [["data", "From a data source", "Its figures fill the new dashboard", NW_IC.source]] : [], [["have", "From an existing dashboard", "Pick tiles of the dashboards you have", NW_IC.have]]);
    }
    function first() { return SX ? "tpl" : st.kind === "source" ? "up" : st.kind === "deck" ? (decks.some(function (d) { return d.slides.length; }) ? "have" : "blank") : figs ? "data" : "blank"; }
    function way() { return st.way[st.kind] || (st.way[st.kind] = first()); }
    function go(k) { st.way[st.kind] = k; st.q = q.value = ""; paint(); }
    function paintKinds() {
      kinds.textContent = ""; kinds.hidden = !!SX;
      KINDS.forEach(function (k) {
        var on = st.kind === k[0], b = el("button", { type: "button", class: "seg-b br-sg" + (on ? " on" : ""), role: "radio", "aria-checked": on ? "true" : "false", "data-v": k[0], title: k[1] }, [icon(NW_IC[k[0]]), el("span", { text: k[1] })]);
        b.addEventListener("click", function () { if (st.kind === k[0]) return; st.kind = k[0]; st.sel = null; st.q = q.value = ""; paint(); var n = kinds.querySelector(".on"); if (n) n.focus(); }); kinds.appendChild(b);
      });
    }

    // ---- a template of a file or of the company's, drawn in the theme chosen: its parts laid on a canvas by the one rule of tiles on a slide
    // (PORTAL.canvas.carry.slide, as slOn lays them), drawn by the canvas's own renderer; where there is no canvas its words in a slide's frame
    function planOf(t) { return plans[t.key] || (plans[t.key] = G8.plan(t)); }
    function drawn(t, i) {
      if (t.design) {                                                 // its own design (round step R7): the slide as its canvas holds it, no theme laid over it
        var cv = (t.slides[Math.max(0, Math.min(t.slides.length - 1, i || 0))] || {}).canvas, wn = slWear({ theme: "none" }), md = null;
        if (cv && C && C.mini) try { md = C.mini({ theme: wn.doc, slide: { title: "", lead: "", objs: cv.objs || [], own: cv.own, bg: cv.bg, pic: cv.pic }, colours: wn.colours, files: {} }, 320, { fluid: true }); } catch (e) { md = null; }
        return md || el("span", { class: "tp-slide tp-wait" }, [el("b", { class: "tp-st", text: "Reading its slides…" })]);
      }
      if (!C || !C.mini || !C.carry) return tpSlide(t, i);
      var P = planOf(t)[Math.max(0, Math.min(t.slides.length - 1, i || 0))] || { title: "", lead: "", items: [] }, wr = drop.wear(), objs = [];
      try { objs = P.items && P.items.length ? C.carry.slide(P.items, { theme: wr.doc, name: slToName }).objs : []; } catch (e) { objs = []; }
      var m = null; try { m = C.mini({ theme: wr.doc, slide: { title: P.title || "", lead: P.lead || "", objs: objs, own: { num: { hide: 1 } } }, colours: wr.colours, files: wr.files }, 320, { fluid: true }); } catch (e) { m = null; }
      return m || tpSlide(t, i);
    }
    function prevOf(t, i) { return el("span", { class: "tp-prev deck tp-cv", "aria-hidden": "true" }, [drawn(t, i)]); }
    // a template's picture turns through its slides under the pointer
    function turning(t) {
      var p = prevOf(t, 0), iv = 0, n = 0; if (t.slides.length < 2 || still) return p;
      function show(i) { var s = drawn(t, i); if (i) s.classList.add("tp-in"); p.textContent = ""; p.appendChild(s); }
      p.addEventListener("pointerenter", function () { clearInterval(iv); iv = setInterval(function () { n = (n + 1) % t.slides.length; show(n); }, 1100); timers.push(iv); });
      p.addEventListener("pointerleave", function () { clearInterval(iv); n = 0; show(0); });
      return p;
    }
    function blankArt() {                                              // an empty slide as Create makes it: in the theme chosen
      var wr = drop.wear(), m = null; try { m = C.mini({ theme: wr.doc, slide: { title: "", lead: "", objs: [], own: { num: { hide: 1 } } }, colours: wr.colours, files: wr.files }, 320, { fluid: true }); } catch (e) { m = null; }
      return m ? el("span", { class: "tp-prev", "aria-hidden": "true" }, [m]) : null;
    }
    function tpls() { return all.list.filter(function (t) { return !t.off; }); }
    function tplOf(k) { return tpls().filter(function (x) { return x.key === k; })[0] || null; }
    function hit(words) { var s = st.q.replace(/\s+/g, " ").trim().toLowerCase(); return !s || String(words).toLowerCase().indexOf(s) >= 0; }

    // ---- the pieces of the screen under the ways
    var ROWS = [], SIDE = null, GO = [];
    function row(g, desc) { g.size = g.size || "tile"; var r = CH.row(g, Object.assign({ make: make }, desc)); ROWS.push(r); return r.el; }
    function headLine(words, hint, kids) { q.placeholder = hint; q.setAttribute("aria-label", hint); return el("div", { class: "nw-h" }, [el("h3", { class: "sc-t", text: words })].concat(kids || [], [search])); }
    function calm(ic, b, small, kids, id) { return el("div", { class: "nw-calm", id: id || null }, [el("span", { class: "nw-ic", "aria-hidden": "true" }, [icon(ic)]), el("b", { text: b }), el("p", { text: small })].concat(kids || [])); }
    // a file's place: the engine's one rail (each way acts at once) in its one drop zone
    function zone(id, ic, b, small, opts) {
      var BI = PORTAL.bringin, rail = BI ? PORTAL.bringin.rail(Object.assign({ said: say }, opts)) : null, z = el("div", { class: "tp-drop", id: id }, [el("span", { class: "nw-ic", "aria-hidden": "true" }, [icon(ic)]), el("b", { text: b }), el("small", { text: small }), rail || el("small", { class: "nw-off", text: BI ? BI.dropWhy(opts.where) : "" })]);
      if (BI) PORTAL.bringin.zone(z, { where: opts.where, said: say, take: function (f) {
        var L = BI.makes(opts.makes), m = BI.makeFor(f, L, ""), mk1 = L.filter(function (x) { return x.id === m; })[0], why = mk1 ? BI.dropWhy(mk1.where || opts.where) : BI.misfit(f, L);
        if (why) say(why); else opts.done(f, m, { way: "up" });
      } });
      z.rail = rail; return z;
    }
    function tplRow(title) {                                           // the templates brought in and the company's, as small tiles
      return row({ id: "tp-tpls", title: title, sig: function () { return st.q + "|" + tpls().map(function (t) { return t.key; }).join() + "|" + drop.key(); }, note: function () { return st.q && !tpls().some(function (t) { return hit(t.name + " " + t.about); }) ? "No template is named like that. Try another word." : ""; }, items: function () {
        return tpls().filter(function (t) { return hit(t.name + " " + t.about + " " + tpGroup(t)); }).map(function (t) {
          return { key: t.key, name: t.name, own: t.from === "yours", hint: t.about, draw: function () { return turning(t); }, attrs: { "data-tp": t.key, "data-for": "deck" },
            more: t.from === "company" ? { words: "More", act: function (k, b) { moreMenu(t, b); } } : null };      // taken off the list in this browser, and put back from the foot
        }); } }, { chosen: function () { return st.tpl; }, pick: function (g, k) { st.tpl = k; told(); } });
    }
    function menuAt(anchor, rows) { PORTAL.menu.open({ by: anchor, host: box, side: "end", cls: "tp-mmenu", line: "tp-mi", rows: rows }); }
    function moreMenu(t, anchor) {
      menuAt(anchor, [{ k: "off", ic: ["M5 12h14"], t: "Remove from the list", fn: function () { var l = tpOff(); if (l.indexOf(t.key) < 0) l.push(t.key); if (!tpOffKeep(l)) return; wrote("Template taken off the list: " + t.name); all = tpAll(); paint(); } }]);
    }
    function offMenu() {
      var gone = all.list.filter(function (t) { return t.off; }); if (!gone.length) return;
      var rows = gone.map(function (t) {
        return { cls: "tp-back1", at: { "data-back": t.key }, t: el("span", { class: "tp-mn", text: t.name }), s: "Put back", fn: function () { tpOffKeep(tpOff().filter(function (k) { return k !== t.key; })); wrote("Template put back: " + t.name); all = tpAll(); paint(); } };
      });
      if (gone.length > 1) rows.push(null, { cls: "tp-all", id: "tp-putall", t: "Put them all back", fn: function () { tpOffKeep([]); wrote("Templates put back: " + gone.length); all = tpAll(); paint(); } });
      menuAt(offs, rows);
    }
    // the reader's own data sources in use, by the Data Factory's own tiles' name and line (step DA3d2)
    // (a source of several tabs offers each tab, by the source's name and its own, step MS1a: a dashboard is drawn from one table; a source
    // left with one tab under its owner goes by its tab's own id)
    function mine() {
      var f = srcFactory(), g = PORTAL.sources.tiles(f.list, f).filter(function (x) { return x.id === "mine"; })[0];
      return [].concat.apply([], (g ? g.tiles : []).map(function (t) {
        var tabs = tbTabs(t.id); if (tabs.length > 1) return tabs.map(function (x) { var r = srcRecord(x.id); return Object.assign({}, t, { id: x.id, name: x.title, meta: r ? r.meta : t.meta }); });
        return [tabs.length ? Object.assign({}, t, { id: tabs[0].id }) : t];
      }));
    }
    function mineOf(id) { return mine().filter(function (t) { return t.id === id; })[0] || null; }
    function srcRow(id, key, words) {                                  // a card a data source; `key`: where the one chosen is kept
      return row({ id: id, title: "", size: "line", sig: function () { return st.q; }, note: function () { return mine().some(function (t) { return hit(t.name + " " + t.meta); }) ? "" : "No data source has those words."; },
        items: function () { return mine().filter(function (t) { return hit(t.name + " " + t.meta); }).map(function (t) { return { key: t.id, name: t.name, own: true, line: t.meta.split(" · ").slice(0, 3).join(" · ") || "Data source", hint: t.meta, icon: TP_SRC, attrs: { "data-tp": "src:" + t.id } }; }); } },
        { chosen: function () { return st[key]; }, pick: function (g, k) { st[key] = k; told(); } });
    }

    // ---- what each way offers, under the ways
    var UNDER = {
      "deck:blank": function (at) { at.appendChild(calm(NW_IC.blank, "Nothing to pick", "Create opens one empty slide in the theme chosen here.")); },
      "dashboard:blank": function (at) { at.appendChild(calm(NW_IC.blank, "Nothing to pick", "Create opens an empty dashboard. Add charts, tables, text and pictures there.")); },
      "source:blank": function (at) { at.appendChild(calm(NW_IC.sheet, "Nothing to pick", "Create opens an empty sheet of cells, ready to type into or to paste.")); },
      "slide:tpl": function (at) { at.appendChild(headLine("Pick the template", "Search the templates")); at.appendChild(tplRow("")); },
      "deck:up": function (at) { at.appendChild(zone("tp-updrop", NW_IC.up, "Drop a presentation here", "A PowerPoint file opens as it is; it, a Markdown or an HTML file is made beautiful in a theme, or its figures become a dashboard", dkWay(into, shut))); },
      "source:up": function (at) {
        at.appendChild(zone("tp-srcdrop", NW_IC.up, "Drop a file here", "A spreadsheet, CSV, JSON or a table in HTML. Each sheet of a workbook can become a data source of its own.", { from: "source-new", where: "data", id: "tp-srcway", makes: ["source", "slides"],
          done: function (f, m, via) { var to = into; shut(); if (m === "slides") dkBring(f, to || "none"); else PG.bringSource(f, via); } }));
      },
      "deck:bring": bring,
      "dashboard:data": function (at) {
        if (mine().length) { at.appendChild(headLine("2. Pick the data source", "Search the data sources")); at.appendChild(srcRow("tp-data", "src")); return; }
        // no data source yet: one calm sentence and the way to make one, on this same screen
        var ns = tb("New data source", "pz-go", function () { st.kind = "source"; paint(); }); ns.id = "tp-src-new";
        at.appendChild(calm(TP_SRC, "No data source yet", "Make a data source first: a dashboard is drawn from one.", [ns], "tp-first"));
      },
      "source:have": function (at) {
        if (!mine().length) { at.appendChild(calm(TP_SRC, "No data source yet", "Upload a file or start with a blank one: it can then be copied here.")); return; }
        at.appendChild(headLine("2. Pick the data source to copy", "Search the data sources")); at.appendChild(srcRow("tp-copy", "copy"));
      },
      "deck:have": have, "dashboard:have": have
    };

    // ---- the card at the right: in words, what Create makes. `ok`: Create is on; `foot`: the line at the foot
    function facts(l) { return said(el("dl", { class: "nw-facts" }, l.filter(function (x) { return x[1]; }).reduce(function (a, x) { a.push(el("dt", { text: x[0] }), el("dd", { translate: x[2] ? "no" : null, text: x[1] })); return a; }, []))); }
    function said(node) { return { ctl: "custom", wide: true, make: function () { return node; } }; }
    function note(t, own) { return said(el("p", { class: "tp-note", translate: own ? "no" : null, text: t })); }
    function theme() { return { ctl: "custom", label: "Theme", wide: true, make: function () { return drop.el; } }; }
    function what() {
      var k = st.kind + ":" + way(), t = tplOf(st.tpl), s, n;
      if (t && (k === "slide:tpl" || k === "deck:bring")) {
        n = t.slides.length;
        return { title: t.name, own: t.from === "yours", line: el("p", { class: "cz-sline tp-line" }, [el("span", { text: G8.count(t) }), el("span", { "aria-hidden": "true", text: " · " }), el("span", { text: tpGroup(t) })]), draw: function () { return prevOf(t, 0); }, ok: true,
          go: SX ? (n === 1 ? "Add the slide" : "Add all " + n + " slides") : "Create", foot: tpls().length + (tpls().length === 1 ? " template" : " templates"), rows: [t.about ? note(t.about, t.from === "yours") : null, t.design ? said(ownPill) : theme(),
            { ctl: "button", id: "tp-see", wide: true, icon: TP_DECK, words: "See its slides", act: function () { st.sel = t.key; st.at = 0; paint(); } }, said(el("ol", { class: "tp-in-it", id: "tp-in-it", translate: "no" }, t.slides.map(function (x) { return el("li", { text: x.title }); })))] };
      }
      switch (k) {
        case "deck:blank": return { title: "A blank presentation", ic: NW_IC.deck, draw: function () { return blankArt(); }, ok: true, rows: [note("One empty slide. The slides wear the theme you choose here; no theme gives plain white slides."), theme()] };
        case "slide:tpl": return { title: "Slides of a template", ic: TP_IC, foot: "Pick one of the templates.", rows: [note("Pick a template: one of its slides, or all of them, go after the slide you were on.")] };
        case "deck:up": return { title: "A presentation from your file", ic: NW_IC.up, off: true, foot: "Drop a file, or choose one.", rows: [note("The file is read first, on this device. You then see what it holds, and choose what to make of it.")] };
        case "deck:bring": return { title: "A template of your own", ic: TP_IC, off: true, foot: tpls().length ? "Bring one in, or pick one below." : "Bring one in.", rows: [note("From outside: a slide file exactly as designed, a template file, or a description an assistant wrote, drawn as it says.")].concat(st.from === "desc" || tpls().length ? [theme()] : []) };
        case "deck:have": n = hv.order.length; return { title: "A presentation from your slides", ic: NW_IC.deck, ok: n > 0, foot: n ? n + (n === 1 ? " slide picked" : " slides picked") : "Tick slides of any presentation.",
          rows: n ? [note("The slides you picked, each as it looks today, in the order you picked them."), facts([["Slides", String(n)], ["From", hvFrom(), 1]])] : [note("Choose a presentation in the row, then tick its slides.")] };
        case "dashboard:have": n = hv.order.length; return { title: "A dashboard from your tiles", ic: NW_IC.dashboard, ok: n > 0, foot: n ? n + (n === 1 ? " tile picked" : " tiles picked") : "Tick tiles of any dashboard.",
          rows: n ? [note("The tiles you picked, each as it looks today."), facts([["Tiles", String(n)], ["From", hvFrom(), 1], ["They come in", hv.mode === "copy" ? "My own copy" : "Live from their dashboard"]])] : [note("Choose a dashboard in the row, then tick its tiles.")] };
        case "dashboard:blank": return { title: "A blank dashboard", ic: NW_IC.dashboard, ok: true, rows: [note("Opens empty, ready for charts, tables, text and pictures.")] };
        case "dashboard:data": s = mineOf(st.src); n = mine().length; return { title: "A dashboard from a data source", ic: NW_IC.dashboard, ok: !!s, foot: n ? n + (n === 1 ? " data source" : " data sources") : "",
          rows: s ? [note("Its charts are proposed next: untick, add and reorder them, then make the dashboard."), facts([["Data source", s.name, 1], ["It holds", s.meta]])] : n ? [note("Pick one data source.")] : [] };
        case "source:up": return { title: "A data source from your file", ic: TP_SRC, off: true, foot: "Drop a file, or choose a way.", rows: [note("The file is read first, on this device, and every column is listed. A folder or a drive stays connected and brings its newest file."), note(PORTAL.bringin ? PORTAL.bringin.volume() : "")] };
        case "source:blank": return { title: "A blank data source", ic: TP_SRC, ok: true, rows: [note("An empty sheet of cells. Nothing is kept until you save it.")] };
        case "source:have": s = mineOf(st.copy); n = mine().length; return { title: "A copy of a data source", ic: TP_SRC, ok: !!s, foot: n ? n + (n === 1 ? " data source" : " data sources") : "", rows: s ? copyRows(s) : n ? [note("Pick the data source to copy.")] : [] };
      }
      return null;
    }
    // the ways a source can be copied are the data build's own (PORTAL.shell.pages.copyWays, step DA4i)
    function copyRows(s) {
      var W = PG.copyWays(s.id), on = W.filter(function (x) { return x.as === st.as; })[0] || W[0]; st.as = on ? on.as : "";
      return [facts([["Copy of", s.name, 1], ["It holds", s.meta]]), W.length > 1 ? { ctl: "seg", id: "tp-as", key: "as", label: "The copy", wide: true, opts: W.map(function (x) { return [x.as, x.name]; }), get: function () { return st.as; }, set: function (v) { st.as = v; } } : null, on && on.line ? note(on.line) : null, note("The copy stands on its own; the first stays as it is.")];
    }
    function side() {
      var x = what(); if (!x) return null; if (!x.ic) return x;
      return Object.assign({}, x, { draw: x.draw || function () { return el("span", { class: "nw-art", "aria-hidden": "true" }, [icon(x.ic)]); } });
    }
    function told() {                                                  // the side, the foot and Create follow what is chosen
      if (!SIDE) return; SIDE.build(); var x = what() || {}, cat = st.kind === "slide" || st.kind === "deck", n = cat && /:(tpl|bring)$/.test(st.kind + ":" + way()) ? all.list.filter(function (t) { return t.off; }).length : 0;
      count.textContent = x.foot || (x.ok ? "Ready to create." : ""); mk.disabled = !x.ok; mk.textContent = x.go || "Create";
      offs.hidden = !n; offs.textContent = ""; if (n) { offs.appendChild(el("span", { text: nSaid(n, "removed", "removed") })); offs.appendChild(el("u", { text: "Put back" })); }
      w.buttons([closeB].concat(st.sel ? GO : x.off ? [] : [mk]));
    }
    function paint() {
      stop(); paintKinds(); mark.textContent = ""; mark.appendChild(icon(NW_IC[SX ? "deck" : st.kind])); box.setAttribute("aria-label", HEAD[st.kind]); h2.textContent = HEAD[st.kind];
      lede.textContent = SX ? "One of its slides, or all of them, after the slide you were on." : "Choose how to start, then pick what goes in. Everything is on this one screen.";
      body.textContent = ""; ROWS = []; SIDE = null; var t = st.sel ? tplOf(st.sel) : null; if (!t) st.sel = null; body.classList.toggle("det", !!t); kinds.hidden = !!SX || !!t;
      if (t) { detail(t); offs.hidden = true; w.buttons([closeB].concat(GO)); count.textContent = ""; return; }
      if (st.kind === "deck" || st.kind === "dashboard") hv = HV[st.kind] || (HV[st.kind] = { from: "", order: [], by: {}, mode: "live", pieces: {} });
      var tag = function (k) { return k + ":" + st.kind; }, W = ways();
      if (!W.some(function (x) { return x[0] === way(); })) st.way[st.kind] = W[0][0];
      var wr = CH.row({ id: "nw-ways", title: "1. How do you want to start?", size: "way", items: function () { return W.map(function (x) { return { key: x[0], name: x[1], line: x[2], icon: x[3], attrs: { "data-tp": tag(x[0]) } }; }); } }, { chosen: way, pick: function (g, k) { if (k !== way()) { go(k); var on = body.querySelector("#nw-ways .on"); if (on) on.focus({ preventScroll: true }); } }, make: make });
      if (!(st.kind in left0)) left0[st.kind] = tpLeft(st.kind);
      var under = el("div", { class: "cz-main nw-under", id: "nw-under" }); SIDE = CH.side({ side: side, sideLabel: "What you get" }, function () { told(); });
      body.appendChild(el("div", { class: "nw-top" }, [SX ? null : wr.el, left0[st.kind] ? el("p", { class: "tp-note nw-left", id: "tp-left", role: "note", text: left0[st.kind] }) : null]));
      body.appendChild(el("div", { class: "cz-split tp-split nw-split" }, [under, SIDE.el]));
      UNDER[st.kind + ":" + way()](under); told();
    }

    // ---- Create
    function room(n) { if (slideList.length + n <= SL_MAX) return true; say("This browser keeps up to " + SL_MAX + " slides of your own. Remove one first."); return false; }
    function deckRoom() { if (decks.length < DK_MAX) return true; say("This browser keeps up to " + DK_MAX + " presentations. Remove one first."); return false; }
    function make() {
      if (st.sel || mk.disabled || !mk.isConnected) return; var k = st.kind + ":" + way(), th = drop.value(), to = into && into !== "none" ? into : null, t = tplOf(st.tpl);
      if (t && (k === "slide:tpl" || k === "deck:bring")) { use(t); return; }
      if (k === "deck:have" || k === "dashboard:have") { haveMake(); return; }
      if (k === "dashboard:blank") { shut(); pgBlank(to).then(pgEdit, function () {}); return; }      // an ordinary empty one, opened on its editing screen (step OL-SD, observation 283)
      if (k === "dashboard:data") { var id = st.src; shut(); Promise.resolve(pgAsk(id, into)).then(null, function () {}); return; }      // Make a dashboard asked of it (its filters, its charts; step DA3d3)
      if (k === "source:blank") { shut(); PG.startEmpty(); return; }
      if (k === "source:have") {
        if (pgFull()) { say(PG_COPY_FULL); return; }
        shut(); PG.copy(st.copy, st.as); return;
      }
      if (k === "deck:blank") {
        if (!room(1) || !deckRoom()) return;
        shut(); docInto = into || null; slMake("", "", { newDeck: "New presentation", theme: th || undefined, type: th !== "none" }, { objs: [] }); wrote("New presentation, blank"); return;
      }
    }
    // a template started: a presentation of its slides, or its slides after the one the screen was opened on
    function use(t, name) { if (SX) addSlides(t, planOf(t)); else if (tpUseDeck(t, name || t.name, into, drop.value())) shut(); }
    function addSlides(t, ps) {
      if (t.design && ps.some(function (x) { return !x.canvas; })) { say("The slides of this template are still being read. Try again in a moment."); return; }
      if (!ps.length || !room(ps.length) || (t.design && !tpRoom(ps))) return;
      shut(); tpAddSlides(SX, ps, t.design ? "none" : drop.value(), t);
    }
    // ---- one template's own page: its slides large, its storyline, its transition, and what can be done with it
    function detail(t) {
      var left = el("div", { class: "tp-dl" }), right = el("div", { class: "tp-dr" }), name = el("input", { type: "text", id: "tp-name", maxlength: "80", value: t.name, "aria-label": "Name of the presentation" }); GO = [];
      var backB = el("button", { type: "button", class: "tp-backb", id: "tp-back" }, [icon(["M19 12H5", "M11 6l-6 6 6 6"]), el("span", { text: "Back" })]);
      backB.addEventListener("click", function () { st.tpl = st.sel; st.sel = null; paint(); });
      right.appendChild(backB);
      right.appendChild(el("h3", { class: "tp-dn", text: t.name, translate: t.from === "yours" ? "no" : "yes" }));
      right.appendChild(el("p", { class: "tp-dmeta" }, [el("span", { class: "tp-n", text: G8.count(t) }), el("span", { class: "tp-mine", text: tpGroup(t) })]));
      if (t.about) right.appendChild(el("p", { class: "tp-dabout", text: t.about }));
      var big = el("div", { class: "tp-big", id: "tp-big" }), thumbs = el("div", { class: "tp-thumbs", role: "list" }), story = el("ol", { class: "tp-story", id: "tp-story" });
      function pick(i) {
        st.at = i; big.textContent = ""; var sl = drawn(t, i); sl.classList.add("tp-in"); big.appendChild(sl);
        Array.prototype.forEach.call(thumbs.children, function (c, j) { c.classList.toggle("on", j === i); c.setAttribute("aria-current", j === i ? "true" : "false"); });
        Array.prototype.forEach.call(story.children, function (c, j) { c.classList.toggle("on", j === i); });
      }
      t.slides.forEach(function (s, i) {
        var th = el("button", { type: "button", class: "tp-th", role: "listitem", title: s.title, "aria-label": "Slide " + (i + 1) + ": " + s.title }, [prevOf(t, i), el("small", { text: String(i + 1) })]);
        th.addEventListener("click", function () { pick(i); }); thumbs.appendChild(th);
        var li = el("li", { class: "tp-sti" }, [el("b", { text: s.title }), s.say ? el("small", { text: s.say }) : null]);
        li.addEventListener("click", function () { pick(i); }); story.appendChild(li);
      });
      left.appendChild(big); left.appendChild(thumbs);
      right.appendChild(el("b", { class: "tp-lab", text: "The storyline" })); right.appendChild(story);
      var mv = tpMove(t.look);
      if (t.design) plans[t.key] = null;                              // its canvases may have been read since
      right.appendChild(el("div", { class: "tp-look", id: "tp-look" }, [el("span", { class: "tp-lk1" }, [mv.art ? el("span", { class: "tp-mv" }, [mv.art]) : el("span", { class: "tp-mv" }), el("span", {}, [el("small", { text: "Transition" }), el("b", { text: mv.name })])])]));
      right.appendChild(t.design ? ownPill : PORTAL.panel.rows([theme()]).el);
      if (SX) {                                                       // a slide added: one of the template's slides, or all of them, after the current slide
        right.appendChild(el("p", { class: "tp-note", text: t.design ? "The slides go after the slide you were on, exactly as designed: every piece a thing to retype, recolour, move or replace." : "The slides go after the slide you were on, in the theme chosen above, with their soft words to write over." }));
        var one = tb("Add this slide", "", function () { var p = planOf(t)[st.at]; if (p) addSlides(t, [p]); }); one.id = "tp-add1";
        var allB = tb(t.slides.length === 1 ? "Add the slide" : "Add all " + t.slides.length + " slides", "pz-go", function () { use(t); }); allB.id = "tp-addall";
        GO = t.slides.length > 1 ? [one, allB] : [allB];
      } else {
        right.appendChild(el("p", { class: "tp-note", text: t.design ? "The template brings its slides exactly as designed: their ground, colours, pictures and shapes, every piece a thing to retype, recolour, move or replace. The theme chosen is not laid over them; their animations are not kept." : "The template brings its layout, its words and its transition; the slides wear the theme chosen above, its ground and its colours too." }));
        right.appendChild(PORTAL.panel.rows([{ ctl: "custom", label: "Name of the presentation", make: function () { return name; } }]).el);
        var useB = tb("Use this template", "pz-go", function () { use(t, name.value); }); useB.id = "tp-use"; GO = [useB];
      }
      pick(Math.min(st.at, t.slides.length - 1));
      // the reader's own and the company's: kept as a file, shared with everyone, removed
      var acts = el("div", { class: "tp-acts" });
      var dl = el("button", { type: "button", class: "src-b", id: "tp-dl", title: "Download this template as a file: put it in the company's folder of templates, or bring it into another browser" }, [icon(["M12 4v11", "M7 10l5 5 5-5", "M5 20h14"]), el("span", { text: "Download" })]);
      dl.addEventListener("click", function () { var c = JSON.parse(JSON.stringify(t)); delete c.key; delete c.from; delete c.shared; delete c.off; offer(t.id + ".json", JSON.stringify(c, null, 1), "application/json").catch(function () {}); }); acts.appendChild(dl);
      if (t.from === "yours" && shared.on && !t.design) {
        var sh = el("button", { type: "button", class: "src-b", id: "tp-share", title: "Every one who signs in finds it among your company's templates" }, [icon(["M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7", "M12 3v12", "M7 8l5-5 5 5"]), el("span", { text: "Make it the company's" })]);
        sh.addEventListener("click", function () { sh.disabled = true; tpShare(t, true).then(function () { all = tpAll(); st.sel = "company:" + t.id; paint(); say("“" + t.name + "” is now one of your company's templates, for everyone who signs in."); }, function (e) { sh.disabled = false; say((e && e.message) || "The template could not be shared."); }); });
        acts.appendChild(sh);
      }
      if (t.shared && shared.on) {
        var un = el("button", { type: "button", class: "src-b", id: "tp-unshare" }, [icon(["M5 7h14", "M10 7V5h4v2", "M7 7l1 12h8l1-12"]), el("span", { text: "Remove from the company's" })]);
        un.addEventListener("click", function () { if (!PORTAL.said.sure(un, "For everyone: click again")) return; un.disabled = true; tpShare(t, false).then(function () { all = tpAll(); st.sel = null; paint(); say("“" + t.name + "” is no longer one of your company's templates."); }, function (e) { un.disabled = false; say((e && e.message) || "Nothing was changed."); }); });
        acts.appendChild(un);
      }
      if (t.from === "yours") {
        var rm = el("button", { type: "button", class: "src-b", id: "tp-remove" }, [icon(["M5 7h14", "M10 7V5h4v2", "M7 7l1 12h8l1-12"]), el("span", { text: "Remove" })]);
        rm.addEventListener("click", function () { if (!PORTAL.said.sure(rm, "Remove it: click again")) return; tpKeepMine(tpMine().filter(function (x) { return x.id !== t.id; })); if (t.design) { delete TP_DS[t.id]; if (PORTAL.ingest && PORTAL.ingest.forget) PORTAL.ingest.forget("tpl:" + t.id).catch(function () {}); } wrote("Template removed: " + t.name); all = tpAll(); st.sel = null; paint(); });
        acts.appendChild(rm);
      }
      right.appendChild(acts);
      body.appendChild(el("div", { class: "tp-det" }, [left, right]));
      body.scrollTop = 0; setTimeout(function () { try { GO[GO.length - 1].focus({ preventScroll: true }); } catch (e) {} }, 30);
    }
    // ---- From an existing dashboard, From an existing presentation (step NW1, observation 486; it was "From what you have" of step OL-SD,
    // observations 284, 286 and 290): a row with every dashboard (or presentation) as a key; under it the chosen one's name and its tiles as they
    // look today (its slides, each with its name and "Slide N"), ticked one by one, Pick all; ticks are kept from one to the next, counted on
    // each key; a dashboard's tiles come Live from their dashboard or as My own copy. What a dashboard offers is the engine's one rule
    // (PORTAL.farTiles, farCols, farShot: the same the one Add a chart window reads); nothing is invented
    function hvSrcs() {
      if (st.kind === "deck") return decks.filter(function (d) { return d.slides.length; }).map(function (d) { return { k: "deck-" + d.id, name: d.title, own: true }; });
      var alone = {}; pgList().forEach(function (p) { if (PORTAL.sources.alone(p)) alone["page-" + p.id] = 1; });      // a data source by itself is no dashboard: it stands under From a data source
      var out = PORTAL.farPages ? PORTAL.farPages().filter(function (p) { return !alone[p[0]]; }).map(function (p) { return { k: p[0], name: p[1], own: !!p[2] }; }) : [];
      // an empty dashboard gives no figures of its own, but the tiles it holds are pieces too (each from where it takes its figures)
      pgList().forEach(function (p) { if (pgNone(p.id) && pgData(p.id) && hvKept("page-" + p.id).length) out.push({ k: "page-" + p.id, name: String(p.title), own: true }); });
      return out;
    }
    function hvKept(key) {                                             // the tiles from elsewhere a dashboard keeps: the view it opens with, and what waits to come in
      try { var w = (JSON.parse(localStorage.getItem("portal.widgets") || "{}") || {})[key] || {}, v = (w.views || []).filter(function (x) { return x && x.id === w.star; })[0] || (w.views || [])[0];
        return ((v && v.items) || []).concat(w.inbox || []).filter(function (it) { return it && it.type === "far" && it.from && (it.std || it.kpi); }); } catch (e) { return []; }
    }
    function hvPieces(k) {                                             // what one offers: [{ key, name, line, own, draw, spec | slide }]
      if (hv.pieces[k]) return hv.pieces[k];
      var m = /^deck-(.+)$/.exec(k), out = [], dark = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "";
      if (m) { var d = dkGet(m[1]); (d ? d.slides : []).forEach(function (sid, i) { var s = slGet(sid); if (!s) return; out.push({ key: "s" + sid, name: slName(s), own: true, line: "Slide " + (i + 1), slide: sid, draw: function () { return slMini(sid, 320, { fluid: true, chart: slLive(sid, dark) }); } }); }); }
      else if (/^page-/.test(k) && pgNone(k)) hvKept(k).forEach(function (it, i) { var sp = it.std ? { from: it.from, std: it.std, name: it.name || "" } : { from: it.from, kpi: it.kpi }; out.push({ key: "t" + i, name: it.name || (it.kpi && it.kpi.title) || "A chart", own: !it.std, line: "From " + (PORTAL.shell.title(it.from) || it.from), live: true, spec: sp, std: !!it.std, draw: PORTAL.farShot(sp, { id: "tp-hv-" + k + "-t" + i, dark: dark }) }); });
      else {
        PORTAL.farTiles(k).forEach(function (x) { out.push({ key: x.key, name: x.name, own: !x.std, line: x.std ? "As it stands on its page" : "Your own KPI on its page", find: x.form, live: true, spec: x.spec, std: x.std, draw: PORTAL.farShot(x.spec, { id: "tp-hv-" + k + "-" + x.key, dark: dark }) }); });
        PORTAL.farCols(k).forEach(function (c) { if (c.spec) out.push({ key: "c:" + c.key, name: c.name, line: "One of its columns", live: true, spec: c.spec, col: true, draw: PORTAL.farShot(c.spec, { id: "tp-hv-" + k + "-c-" + c.key, dark: dark }) }); });
      }
      return (hv.pieces[k] = out);
    }
    function hvId(k, key) { return k + "\u0001" + key; }
    function hvTick(k, key, on) { var id = hvId(k, key), at = hv.order.indexOf(id); if (on == null) on = at < 0; if (on && at < 0) { hv.order.push(id); hv.by[id] = { src: k, piece: hvPieces(k).filter(function (p) { return p.key === key; })[0] }; } else if (!on && at >= 0) { hv.order.splice(at, 1); delete hv.by[id]; } }
    function hvOf(k) { return hv.order.filter(function (id) { return hv.by[id].src === k; }).map(function (id) { return hv.by[id].piece.key; }); }
    function hvShown(k, col) { return hvPieces(k).filter(function (p) { return !!p.col === !!col && hit(p.name + " " + (p.line || "") + " " + (p.find || "")); }); }
    function hvEvery() { var l = hvShown(hv.from, false); return !!l.length && l.every(function (p) { return hv.order.indexOf(hvId(hv.from, p.key)) >= 0; }); }
    function hvFrom() { var in1 = {}; hv.order.forEach(function (id) { in1[hv.by[id].src] = 1; }); return hvSrcs().filter(function (x) { return in1[x.k]; }).map(function (x) { return x.name; }).join(", "); }
    function have(at) {
      var deck = st.kind === "deck", unread = deck ? [] : pgEvery();
      // every dashboard's rows first, so its list of tiles is whole (step DA3p2b): said here, the screen stays as it is
      if (unread.length) { at.appendChild(el("p", { class: "tp-note", id: "tp-hv-wait", text: "Reading the figures…" })); pgHold(unread).then(function () { return true; }, function () { return true; }).then(function () { if (box.isConnected && st.kind + way() === "dashboardhave" && !pgEvery().length) { hv.pieces = {}; paint(); } }); return; }
      var srcs = hvSrcs(); if (!srcs.some(function (x) { return x.k === hv.from; })) hv.from = srcs.length ? srcs[0].k : "";
      if (!srcs.length) { at.appendChild(calm(NW_IC[st.kind], deck ? "No presentation yet" : "No dashboard yet", deck ? "Start with a blank one or a file: its slides can then be picked here." : "Start with a blank one or a data source: its tiles can then be picked here.")); return; }
      at.appendChild(headLine(deck ? "2. Pick the slides" : "2. Pick the tiles", deck ? "Search the slides" : "Search the tiles"));
      var name = el("b", { class: "cd-n", translate: "no" }), num = el("span", { class: "nw-num" }), every = el("button", { type: "button", class: "tb", id: "tp-hv-all" }), bar = el("div", { class: "nw-bar" }, [name, num]);
      function again() {
        ROWS.forEach(function (r) { r.paint(); }); var x = srcs.filter(function (y) { return y.k === hv.from; })[0], n = hvPieces(hv.from).filter(function (p) { return !p.col; }).length;
        name.textContent = x ? x.name : ""; num.textContent = deck ? n + (n === 1 ? " slide" : " slides") : n + (n === 1 ? " tile" : " tiles"); every.textContent = hvEvery() ? "Pick none" : "Pick all"; every.hidden = !hvShown(hv.from, false).length; told();
      }
      var desc = { make: null, chosen: function (g) { return g === "tp-hv-from" ? hv.from : hvOf(hv.from); }, pick: function (g, key) { if (g === "tp-hv-from") hv.from = key; else hvTick(hv.from, key); again(); } };
      function pieces(col) { return hvShown(hv.from, col).map(function (p) { return { key: p.key, name: p.name, own: p.own, line: col ? null : p.line, live: p.live, draw: p.draw, attrs: { "data-piece": p.key } }; }); }
      every.addEventListener("click", function () { var on = !hvEvery(); hvShown(hv.from, false).forEach(function (p) { hvTick(hv.from, p.key, on); }); again(); });
      at.appendChild(row({ id: "tp-hv-from", title: "", chips: true, sig: function () { return srcs.map(function (x) { return hvOf(x.k).length; }).join(); }, items: function () { return srcs.map(function (x) { return { key: x.k, name: x.name, own: x.own, icon: deck ? TP_DECK : TP_DASH, count: hvOf(x.k).length || null, attrs: { "data-src": x.k } }; }); } }, desc));
      at.appendChild(bar);
      at.appendChild(row({ id: "tp-hv-what", title: "", size: "piece", multi: true, sig: function () { return hv.from + "|" + st.q; }, note: function () { return hvShown(hv.from, false).length ? "" : st.q ? "Nothing here has those words." : "There is nothing to pick here yet."; }, items: function () { return pieces(false); } }, desc));
      if (!deck) at.appendChild(row({ id: "tp-hv-col", title: "One of its columns", size: "piece", row: true, multi: true, sig: function () { return hv.from + "|" + st.q; }, items: function () { return pieces(true); } }, desc));
      if (!deck) {                                                     // Live or My own copy: two choices, the chosen one lit
        var seg = el("div", { class: "seg br-seg tp-hv-mode", role: "radiogroup", id: "tp-hv-mode", "aria-label": "How the pieces come in" });
        [["live", "Live from their dashboard", "The piece keeps following its dashboard: a tile of a page as that page has it"], ["copy", "My own copy", "The same figures and source, described on this dashboard: yours to change"]].forEach(function (m) {
          var on = hv.mode === m[0], b = el("button", { type: "button", class: "seg-b br-sg" + (on ? " on" : ""), role: "radio", "aria-checked": on ? "true" : "false", "data-v": m[0], title: m[2] }, [el("span", { text: m[1] })]);
          b.addEventListener("click", function () { hv.mode = m[0]; Array.prototype.forEach.call(seg.children, function (c) { var o1 = c.getAttribute("data-v") === hv.mode; c.classList.toggle("on", o1); c.setAttribute("aria-checked", o1 ? "true" : "false"); }); told(); }); seg.appendChild(b);
        });
        bar.appendChild(seg);
      }
      bar.appendChild(every); again();
    }
    // a piece as a tile of the dashboard `to`, by the one rule of a copy (PORTAL.farTile, step CD1): Live follows the tile it was ticked as; My own copy reads
    // its data source by itself. A column's chart, which is no tile, is drawn from that dashboard's source
    function hvTile(p, to) {
      var id = "k" + Date.now().toString(36) + "p" + Math.random().toString(36).slice(2, 7), sp = PORTAL.farCopy(p.spec, hv.mode), t = PORTAL.farTile(sp, to, id), B; if (t) return t;
      B = PORTAL.shell.pages.reads(sp.from); return sp.std ? { id: id, type: "far", from: sp.from, size: "w6", std: sp.std, name: sp.name || "" } : PORTAL.tilecopy.far(sp.kpi, B ? B.key : sp.from, { id: id, whl: B && B.whl });
    }
    function haveMake() {
      var list = hv.order.map(function (id) { return hv.by[id].piece; }).filter(Boolean), to = into && into !== "none" ? into : null; if (!list.length) return;
      if (st.kind === "dashboard") {
        shut();
        pgBlank(to).then(function (id) {
          var tiles = list.map(function (p) { return hvTile(p, "page-" + id); }).slice(0, 40);
          try { var w1 = JSON.parse(localStorage.getItem("portal.widgets") || "{}") || {}; w1["page-" + id] = { inbox: tiles }; localStorage.setItem("portal.widgets", JSON.stringify(w1)); if (PORTAL.kpiLive) PORTAL.kpiLive.inbox["page-" + id] = tiles.slice(); } catch (e) {} wrote("Dashboard started from " + tiles.length + (tiles.length === 1 ? " piece" : " pieces"), "page-" + id);
          pgEdit(id);
        }, function () {});
        return;
      }
      if (!room(list.length) || !deckRoom()) return;
      var deck = "", first1 = "";
      shut(); docInto = into || null;
      list.forEach(function (p) {
        var s = slGet(p.slide), opt = { go: false }, id; if (!s) return; if (deck) opt.deck = deck; else opt.newDeck = "New presentation";
        if (s.theme) opt.theme = s.theme; if (s.name) opt.name = s.name; id = slMake(s.title, s.lead, opt, slCanvas(p.slide));
        if (!deck) { var d = dkOf(id); deck = d ? d.id : ""; } if (!first1) first1 = id;
      });
      if (first1) { wrote("Presentation started from " + list.length + (list.length === 1 ? " slide" : " slides"), "slide-" + first1); location.hash = "#slide-" + first1; }
    }
    // ---- Bring your own template (the owner's observation 41: "one option where the user can bring templates from outside"): a slide file
    // exactly as designed (round step R7), a template file the page of a template writes (Download), or a description an assistant wrote, pasted and
    // drawn (the assistant's own entry point, its window hosted here); under it the templates brought in and the company's
    function bring(at) {
      var AS0 = PORTAL.shell.assist && PORTAL.shell.assist.can() && AS && AS.fromWindow ? AS : null; if (!AS0 && st.from === "desc") st.from = "slides";
      var froms = el("div", { class: "seg br-seg tp-ways", role: "radiogroup", id: "tp-ways", "aria-label": "How it comes in" }), pane = el("div", { class: "tp-bpane", id: "tp-bpane" });
      [["slides", "A slide file", ["M3 4h18v12H3z", "M8 20h8", "M12 16v4", "M7 8h6", "M7 11h10"]], ["file", "A template file", ["M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z", "M14 3v6h6", "M12 18v-6", "M9 15l3-3 3 3"]]].concat(AS0 ? [["desc", "Paste a description", ["M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z", "M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"]]] : []).forEach(function (x) {
        var on = st.from === x[0], b = el("button", { type: "button", class: "seg-b br-sg" + (on ? " on" : ""), role: "radio", "aria-checked": on ? "true" : "false", "data-v": x[0] }, [icon(x[2]), el("span", { text: x[1] })]);
        b.addEventListener("click", function () { if (st.from === x[0]) return; st.from = x[0]; st.tpl = ""; paint(); var n = box.querySelector("#tp-ways .on"); if (n) n.focus({ preventScroll: true }); }); froms.appendChild(b);
      });
      at.appendChild(el("div", { class: "nw-h" }, [el("h3", { class: "sc-t", text: "2. Bring it in" }), froms])); at.appendChild(pane);
      if (st.from === "desc") { AS0.fromWindow(into, { host: pane, theme: function () { return drop.value(); }, done: shut }); return; }
      if (st.from === "slides") {                                      // a slide file, every slide exactly as designed (round step R7)
        var sz = zone("tp-sdrop", ["M3 4h18v12H3z", "M8 20h8", "M12 16v4"], "Drop a slide file here", "A PowerPoint file (.pptx or .potx). Every slide comes in exactly as designed, as one template named after the file, kept under Yours in this browser.",
          { from: "templates", where: "slides", id: "tp-sway", ids: { up: "tp-sfile" }, makes: [{ id: "template", accept: ".pptx,.potx", takes: "A presentation file (.pptx or .potx)" }], done: function (f) { slides(f); } });
        var busy = function (on) { sz.classList.toggle("busy", on); if (sz.rail) Array.prototype.forEach.call(sz.rail.children, function (b) { b.disabled = on; }); };
        var slides = function (f) { busy(true); tpSlideFile(f, function (n, said0, t0) { busy(false); added(n, said0, t0); }); setTimeout(function () { if (sz.isConnected) busy(false); }, 60000); };
        pane.appendChild(sz);
      } else pane.appendChild(zone("tp-drop", TP_UP, "Drop a template file here", "A .json file written by a template's Download, holding one template or a list of them. It is cleaned as it is read and kept under Yours, in this browser.",
        { from: "templates", id: "tp-way", ids: { up: "tp-file" }, makes: ["template"], done: function (f) { tpFileRead(f, added); } }));
      if (tpls().length) { at.appendChild(headLine("Or start from one of these", "Search the templates")); at.appendChild(tplRow("")); }
    }
    function added(n, said0, t0) { all = tpAll(); plans = {}; st.sel = t0 ? "yours:" + t0.id : null; st.tpl = t0 ? "yours:" + t0.id : (tpls()[0] || {}).key || ""; st.at = 0; if (box.isConnected) paint(); say(n + (n === 1 ? " template added" : " templates added") + " to Yours." + (said0 ? " " + said0 + "." : "")); }

    if (o.bring && !SX) { st.kind = "deck"; st.way.deck = "bring"; }
    if (o.focus) { var f = tpls().filter(function (t) { return t.key === o.focus || t.id === o.focus; })[0]; if (f) { st.way[st.kind] = SX ? "tpl" : "bring"; st.sel = st.tpl = f.key; } }
    paint(); drop.ready.then(function () { if (box.isConnected && !st.sel && !/^dashboard|^source|:have$|:bring$/.test(st.kind + ":" + way())) paint(); });
    tpDsLoad().then(function () { if (!box.isConnected) return; all = tpAll(); plans = {}; if (st.sel || /:(bring|tpl)$/.test(st.kind + ":" + way())) { if (st.from !== "desc") paint(); } });      // one's own designed templates' slides, read from this browser
    setTimeout(function () { try { var c = body.querySelector("#nw-ways .on"); if (c && !st.sel && !box.contains(document.activeElement.closest("input,textarea,button"))) c.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }
  // slides added from the Templates screen (round step R4): after the slide the screen was opened on, in its presentation or section,
  // wearing the theme chosen (`theme`: "" the default's, "std", a theme's id, "none"); each `x` a slide's { title, lead, items (laid
  // on its canvas by the one rule of tiles on a slide), say (its notes), canvas, type (its title typed at once) }; `t`: the template they
  // come from. A template's slides are one step of the page of slides' Undo (histDo); it opens on the first slide made (in the editing
  // screen when made there)
  // a slide's live chart in its small drawing: the engine's own drawing of it, in the slide's colours, as the slide shows it (the New screen's
  // slides)
  function slLive(sid, dark) {
    var tk = PORTAL.canvas.tokens(slWear(slGet(sid)).colours), put = null;
    return function (q) {
      var w = Math.round(q.w * 128), hold = el("div", { style: "width:" + w + "px;height:" + Math.round(q.h * 128) + "px" });
      var t = PORTAL.chooser.live({ shadow: true, w: w, tokens: tk, attrs: { "data-theme": dark || null }, draw: function () { put = put || slCharts(sid); put(q, hold); return hold; } }); t.style.cssText = "width:100%;height:100%;aspect-ratio:auto"; return t;
    };
  }
  // ---- New slide: the card of slide layouts (step SL1, observation 494: "Keep slide layouts"; PORTAL.layouts, templates/layouts.js): eight
  // layouts drawn in the theme of the slide it follows, the chosen one large; `SX` as `tpOpen`'s `slide`. Beside it, on the editing screen of a
  // slide, "Change this slide" (`mode` "now"): what that screen answers (`layouts()`). The slides of a template stay one press away
  function slLayouts(SX, into, mode) {
    PORTAL.late.ask("shell-layouts", function () {
      if (FILE || viewer() || !slAsk()) return; closeCards(); var L = PORTAL.layouts, TH = PORTAL.shell.themes, win = null, ed = PORTAL.editor && PORTAL.editor.current ? PORTAL.editor.current() : null, now = ed && ed.layouts ? ed.layouts() : null;
      if (mode === "once") { slOnce(SX); return; }
      if (now) now.chart = slSmall(ed.slide);      // as the strip draws them: in the face of the ground they stand on, fitted to their places (F248)
      var from = slGet(SX.after) || (SX.deck && dkGet(SX.deck) ? slGet(dkGet(SX.deck).slides.slice(-1)[0]) : null);      // a slide added starts on the theme of the slide it follows (observation 43)
      function told() { if (win) win.told(); }
      // where it goes and the number it gets there, by the presentation's one count (F228, F255); one that stands in no presentation has no number
      var DK0 = SX.deck ? dkGet(SX.deck) : null, CT = DK0 ? dkCount(DK0.id) : null, LT = PORTAL.shell.lang && PORTAL.shell.lang.t ? PORTAL.shell.lang.t : function (x) { return x; };
      function place() {
        if (!DK0) return { page: 0, pages: 0, words: "" }; var i = SX.first ? -1 : from ? DK0.slides.indexOf(from.id) : -1, n = CT.first; DK0.slides.slice(0, i + 1).forEach(function (x) { if (CT.of["slide-" + x]) n++; });
        var nm = i >= 0 ? from.name || from.title || "" : "", at = i >= 0 ? CT.of["slide-" + from.id] : 0;
        return { page: n, pages: CT.last + 1, words: i < 0 ? LT(DK0.cover && !DK0.cover.off ? "It goes first, right after the cover." : "It goes first.") : LT((at ? "It goes after slide " + at : "It goes after a hidden slide") + (nm ? ":" : ".")) + (nm ? " " + nm : "") };
      }
      function numOf(sid) { var d = dkOf(sid), c = d ? dkCount(d.id) : null; return { page: c ? c.of["slide-" + sid] || 0 : 0, pages: c ? c.last : 0 }; }
      var drop = thDrop({ id: "lay-theme", value: from ? from.theme || "" : "", none: true, side: "end", manage: TH && TH.open ? function () { win.close(); TH.open(); } : null, picked: told });
      win = L.open({ mode: mode, now: now, place: function (n) { return n ? numOf(ed.slide) : place(); }, drop: drop, left: tpLeft("slide"), white: function () { return slWear({ theme: "none" }); },
        tpl: G8 && tpAll().list.some(function (t) { return !t.off; }) ? function () { tpOpen(into, { slide: SX }); } : null,
        full: function () { return slideList.length >= SL_MAX ? "This browser keeps up to " + SL_MAX + " slides of your own. Remove one first." : ""; },
        add: function (id, parts) {
          var th = parts ? drop.value() : "none", at = L.make(id, drop.wear().doc), blank = !at.objs.length;
          var made = tpAddSlides(SX, [{ title: "", lead: "", canvas: blank ? { objs: [] } : at, type: th !== "none" }], th);
          if (made && !blank) edGo = "slide-" + made[0];              // its places are filled on the editing screen, so it opens there, wherever it was made
        } });
      drop.ready.then(told);
    });
  }
  // Ctrl+M (step PC1, point P44): the slide at once, nothing asked: the card's first layout, Title and text, in the theme of the slide it follows, one step of the slides' Undo
  function slOnce(SX) {
    var L = PORTAL.layouts, from = slGet(SX.after) || (SX.deck && dkGet(SX.deck) ? slGet(dkGet(SX.deck).slides.slice(-1)[0]) : null), th = from ? from.theme || "" : "", l = L.offered().some(function (x) { return x.id === "text"; }) ? "text" : "blank";
    var at = L.make(l, slWear({ theme: th }).doc), made = tpAddSlides(Object.assign({ undo: true }, SX), [{ title: "", lead: "", canvas: th === "none" || !at.objs.length ? { objs: [] } : at, type: th !== "none" }], th); if (made && at.objs.length) edGo = "slide-" + made[0];
  }
  function tpAddSlides(SX, list, theme, t) {
    if (slideList.length + list.length > SL_MAX) { say("This browser keeps up to " + SL_MAX + " slides of your own. Remove one first."); return null; }
    var deck = SX.deck && dkGet(SX.deck) ? SX.deck : "", ctx = deck ? "deck-" + deck : SX.into && ctxOf(SX.into) ? SX.into : "", made = [], said = nSaid(list.length, "slide added", "slides added");
    function run() {
      var after = SX.after && slGet(SX.after) ? SX.after : undefined, first = !!SX.first && !!deck;
      list.forEach(function (x) {
        if (slideList.length >= SL_MAX) return;
        var opt = { go: false, type: !!x.type && theme !== "none" }; if (theme) opt.theme = theme; if (x.name) opt.name = String(x.name).slice(0, 80);
        if (deck) { opt.deck = deck; opt.after = after; opt.first = first; first = false; } else if (SX.into) opt.into = SX.into;
        var id = slMake(String(x.title || ""), String(x.lead || ""), opt, x.canvas || { objs: [] });
        if (x.items && x.items.length) slOn(id, x.items);
        if (x.say && PORTAL.shell.notes) PORTAL.shell.notes.set("slide-" + id, x.say);
        made.push(id); after = id;
      });
      return made.length ? { ids: made } : false;
    }
    if (ctx && (t || SX.undo)) histDo(ctx, [], run, said); else run();      // the slides of a template added are one step of Undo; a slide made blank stays out of it, as New slide always did (decision 409)
    if (!made.length) return null;
    if (t) tpUsed(t); wrote((said.charAt(0).toUpperCase() + said.slice(1)) + (t ? ": " + t.name : ""), "slide-" + made[0]);
    if (SX.edit && PORTAL.editor && PORTAL.editor.current && PORTAL.editor.current()) edGo = "slide-" + made[0];
    location.hash = "#slide-" + made[0];
    return made;
  }
  // a presentation from a template: its slides with their parts and hint words laid on each slide's canvas in the theme chosen (plan step
  // S15), what to say as each slide's notes, and the template's transition as the presentation's own; it opens on its first slide
  function tpUseDeck(t, title, into, theme) {
    var plan = G8.plan(t), tt = String(title || "").replace(/\s+/g, " ").trim().slice(0, 80) || t.name;
    if (!plan.length) return;
    if (slideList.length + plan.length > SL_MAX) { say("This browser keeps up to " + SL_MAX + " slides of your own; this template needs " + plan.length + ". Remove some slides first."); return; }
    if (decks.length >= DK_MAX) { say("This browser keeps up to " + DK_MAX + " presentations. Remove one first."); return; }
    if (t.design && plan.some(function (s) { return !s.canvas; })) { say("The slides of this template are still being read. Try again in a moment."); return; }
    if (t.design && !tpRoom(plan)) return;
    var ids = plan.map(function (s) { var id = s.design ? dkSlide("", "", [], "none", s.canvas, s.name) : dkSlide(s.title, s.lead, s.items, theme); if (s.say && PORTAL.shell.notes) PORTAL.shell.notes.set("slide-" + id, s.say); return id; });
    docInto = into || null; var extra = { tpl: t.id }, lk = tpLook(t.look); if (lk) extra.look = lk;
    var d = dkNew(tt, ids, extra); docInto = null; tpUsed(t);
    location.hash = "#slide-" + ids[0];
    setTimeout(function () { say(t.design ? ids.length + (ids.length === 1 ? " slide" : " slides") + " made from “" + t.name + "”, exactly as designed." : ids.length + (ids.length === 1 ? " slide" : " slides") + " made from “" + t.name + "”: write over the soft words; what to say is in each slide's notes."); }, 400);
    return d;
  }
  // ---- a template of one's own, kept in this browser: a slide file, a template file or the layouts of a presentation file
  function tpAdd(t) {
    var mine = tpMine(); if (!t) return null;
    if (mine.length >= TP_MAX) { say("This browser keeps up to " + TP_MAX + " templates of your own. Remove one first."); return null; }
    var base = t.id, n = 2; while (mine.some(function (m) { return m.id === t.id; })) t.id = base.slice(0, 44) + "-" + n++;
    if (t.design) {                                                    // its slides' canvases are a record of this browser (round step R7): the list keeps their names
      var C0 = PORTAL.canvas, cvs = t.slides.map(function (x) { return x.canvas && C0 ? (C0.clean({ v: 1, slides: { x000: x.canvas } }, "slide") || { slides: {} }).slides.x000 || null : null; }), lite = JSON.parse(JSON.stringify(t)), tid = t.id;      // cleaned by the slide's own rule as it is kept: the gallery draws what a slide will hold
      lite.slides.forEach(function (x) { delete x.canvas; }); TP_DS[tid] = cvs;
      if (!PORTAL.ingest || !PORTAL.ingest.keep) { say("This copy of the portal cannot keep a template's slides."); return null; }
      PORTAL.ingest.keep({ slides: cvs, at: new Date().toISOString() }, "tpl:" + tid).catch(function () { delete TP_DS[tid]; tpKeepMine(tpMine().filter(function (x) { return x.id !== tid; })); say("This browser has no room to keep the template's slides. It was not added."); });      // nothing is left half kept
      t = lite;
    }
    mine.unshift(t); if (!tpKeepMine(mine)) return null; wrote("Template kept: " + t.name); return t;
  }
  // ---- a slide file as a template, exactly as designed (round step R7; the owner's observation 41: "Inside the template, I should be
  // able to upload these slides, where the user can use these beautiful slides and create a presentation"; chosen "exactly as designed",
  // "one template, all its slides", "both reaches"). Every slide of the file is read by the page's own reader (PORTAL.deckRead) and laid
  // out by the canvas's one rule (PORTAL.canvas.design): its things of the page's own kinds; what a slide of one's own keeps no file for is
  // made here into pictures kept inside the slide (a picture of the file, a drawing the page has no twin for, the layout's and master's
  // drawing as the slide's ground picture). The template is named after the file; one of one's own keeps its slides' canvases as a record
  // of this browser (`tpl:<id>`: Back up and the workspace carry it), the list `portal.templates` their names. Its slides wear no theme
  // ("none"), so the theme chosen is never laid over them. The same function makes the build's own from the gallery's folder of slide
  // files (tools/make-slide-templates.mjs), so the same file always gives the same template.
  var TP_DS = {}, TP_PPI = 192;
  function tpDsLoad() {                                               // the canvases of one's own designed templates, read once a visit
    var IN = PORTAL.ingest, want = tpMine().filter(function (t) { return t.design && !TP_DS[t.id]; });
    if (!IN || !IN.kept || !want.length) return Promise.resolve();
    return Promise.all(want.map(function (t) { return IN.kept("tpl:" + t.id).then(function (r) { if (r && Array.isArray(r.slides)) TP_DS[t.id] = r.slides; }, function () {}); }));
  }
  function tpDsOn(t) {                                                // a designed template of one's own with its canvases, where they are read
    if (!t || !t.design || t.from !== "yours" || !TP_DS[t.id]) return t;
    t.slides.forEach(function (x, i) { var c = TP_DS[t.id][i]; if (c && !x.canvas) x.canvas = c; }); return t;
  }
  // the slides made from it are kept whole in this browser's small store (`portal.canvas`, its pictures inside each slide): refused in words
  // before anything is made where they would not fit, never lost at the next visit
  var TP_ROOM = 4700000;
  function tpRoom(list) {
    var need = 0, have = 0; list.forEach(function (x) { need += JSON.stringify(x.canvas || {}).length; });
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); have += k.length + (localStorage.getItem(k) || "").length; } } catch (e) {}
    if (have + need <= TP_ROOM) return true;
    say("This browser has no room for these slides' pictures. Remove a presentation made from a slide file first."); return false;
  }
  function tpMedia(part, parts) {
    var p = parts && parts[part]; if (!p || !p.b64) return "";      // a theme's cover or closing keeps its file's pictures so
    var ext = part.split(".").pop().toLowerCase(), kind = ext === "svg" ? "image/svg+xml" : ext === "jpg" || ext === "jpeg" ? "image/jpeg" : "image/" + ext;
    return "data:" + kind + ";base64," + p.b64;
  }
  function tpSvgUrl(svg, parts) {
    var t = String(svg).replace(/\bdata-part="([^"]+)"/g, function (m, p) { var u = tpMedia(p, parts); return u ? 'href="' + u + '"' : ""; });
    return "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(t)));
  }
  // a picture made to stand inside a slide: drawn at its size on the slide (192 to the inch, 2400 points across at most), smaller where its
  // address would pass what a slide keeps; a picture the slide can hold as it is (PNG, JPEG, WebP, GIF small enough) is kept as it is, a
  // moving one too, as its file has it: the one rule of every picture brought in (PORTAL.pictures, "file")
  function tpPicture(src, w, h, opaque) {
    return PORTAL.pictures.fit(src, "file", { w: Math.max(1, (w || 1) * TP_PPI), h: Math.max(1, (h || 1) * TP_PPI), ground: opaque ? "#fff" : "" }).then(function (r) { return r.src; });
  }
  // a file's bytes -> a promise of { tpl (the template, its slides' canvases in it), said (what was left out, in words) }: the one reading of a
  // presentation file, its slides laid out as "Open it as it is" lays them out (step OP1)
  function tpDesign(bytes, name, o) {
    var nm = String(name || "Slides").replace(/\.(pptx|potx)$/i, "").replace(/[_]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 60) || "Slides";
    return new Promise(function (ok) { PORTAL.late.ask("shell-deckin", ok); }).then(function () {
      if (!PORTAL.deckRead || !PORTAL.deckOpen) throw new Error("This copy of the portal cannot read slide files.");
      return PORTAL.deckRead.read(bytes, nm);
    }).then(function (rd) {
      var hidden = rd.slides.filter(function (s) { return s.hide; }).length; rd.slides = rd.slides.filter(function (s) { return !s.hide; }); if (!rd.slides.length) throw new Error("Every slide of this file is hidden: there is nothing to bring in.");
      return PORTAL.deckOpen.slides(rd, { charts: !!(o && o.charts) }).then(function (got) {
        var look = {}, tr = (rd.slides.filter(function (s) { return s.trans && typeof s.trans.m === "string"; })[0] || {}).trans; if (tr) { look.move = tr.m; if (tr.d) look.dir = tr.d; if (tr.s) look.secs = Math.max(0.2, Math.min(3, Math.round(tr.s * 10) / 10)); }
        var tpl = G8.clean({ kind: "portal.template", v: 1, id: nm, name: nm, "for": "deck", design: 1, group: "", look: look,
          about: nSaid(got.slides.length, "slide", "slides") + " of “" + nm + "”, exactly as designed", slides: got.slides.map(function (s, i) { return { title: s.title || "Slide " + (i + 1), canvas: s.canvas }; }) }, "yours");
        if (!tpl) throw new Error("None of the slides of this file could be read.");
        var bits = []; if (hidden) bits.push(nSaid(hidden, "hidden slide left out", "hidden slides left out"));
        got.left.forEach(function (r) { if (r.k !== "field") bits.push(r.words.split(":")[0]); });
        return { tpl: tpl, said: bits.join(" · "), figs: got.slides.map(function (s) { return s.figs || null; }) };
      });
    });
  }
  function tpSlideFile(f, done) {
    var ext = (f.name.split(".").pop() || "").toLowerCase();
    if (ext === "ppt" || ext === "pot") { say("Save this file as a PowerPoint presentation (.pptx) and choose that file."); return; }
    if (ext !== "pptx" && ext !== "potx") { say("A slide file is a PowerPoint file (.pptx or .potx)."); return; }
    if (f.size > 40 * 1048576) { say("This file is larger than 40 MB. Make its pictures smaller in your presentation program and choose it again."); return; }
    say("Reading the slides of “" + f.name + "”…");
    f.arrayBuffer().then(function (b) { return tpDesign(new Uint8Array(b), f.name); }).then(function (got) {
      var t = tpAdd(got.tpl); if (!t) return;
      wrote("Template brought in from a slide file: " + t.name); done(1, got.said, t);
    }, function (e) { say(e && e.words ? e.message : e && e.message && e.message !== "picture" ? e.message : "This file could not be read. Save it again as a .pptx file and choose that file."); });
  }
  // a thing of a slide brought in never bears the id of a part of the theme it will wear here (a file written elsewhere knows nothing
  // of this theme's parts): it takes a new one, and what names it (a line's joined end, what a click acts on) follows
  function tpApart(canvas, theme) {
    var C = PORTAL.canvas, parts = {}, map = {}, cv = JSON.parse(JSON.stringify(canvas)), objs = Array.isArray(cv.objs) ? cv.objs : [], used = {};
    try { (C.canvas(slWear({ theme: theme }).doc, "main").objs || []).forEach(function (q) { parts[q.id] = 1; }); } catch (e) {}
    objs.forEach(function (q) { if (q && q.id) used[q.id] = 1; });
    objs.forEach(function (q) { if (!q || !q.id || !parts[q.id]) return; var id; do { id = C.id(); } while (used[id] || parts[id]); used[id] = 1; map[q.id] = id; q.id = id; });
    if (Object.keys(map).length) objs.forEach(function (q) {
      if (!q) return; ["j1", "j2"].forEach(function (e) { if (q[e] && map[q[e].id]) q[e].id = map[q[e].id]; });
      if (q.on && Array.isArray(q.on.things)) q.on.things = q.on.things.map(function (t) { return map[t] || t; });
    });
    return cv;
  }
  // ---- a slide file on any slide (step N13; the owner's observation 83: "for any slide, I should be able to upload an existing
  // [presentation program] or HTML slide file and continue from there"; chosen "Pick which slides"). The slides picked of a file (`list`:
  // each { title, lead, name, theme, canvas, say }, a slide file's made by `tpDesign`, a Madav Studio file's read by `slHtmlSlides`) take
  // the place of the slide `sid`: the first replaces it where it stands (its words, the theme it wears, its canvas; its notes where it
  // had none), the rest follow right after it, in its presentation or beside it. One step of the page of slides' Undo (`histDo`: the
  // slide as it was comes back whole, the slides made go). -> { ids (the slides made after it) } or null (refused, said)
  function slBring(sid, list) {
    var s0 = slGet(sid), C = PORTAL.canvas; list = (Array.isArray(list) ? list : []).filter(function (x) { return x && x.canvas && typeof x.canvas === "object"; });
    if (!s0 || !C || FILE || viewer() || !list.length || !slAsk()) return null;
    if (slideList.length + list.length - 1 > SL_MAX) { say("This browser keeps up to " + SL_MAX + " slides of your own. Remove one first."); return null; }
    if (!tpRoom(list)) return null;
    var dk = dkOf(sid), ctx = ctxKey("slide-" + sid), made = [], NT = PORTAL.shell.notes;
    var said = list.length === 1 ? "slide replaced from a file" : nSaid(list.length, "slide brought in from a file", "slides brought in from a file");
    function wear(x) { return x.theme === "std" || x.theme === "none" || /^t[a-z0-9]{7}$/.test(x.theme || "") ? x.theme : ""; }
    list = list.map(function (x) { var y = {}; Object.keys(x).forEach(function (k) { y[k] = x[k]; }); y.canvas = (C.clean({ v: 1, slides: { x000: x.canvas } }, "slide") || { slides: {} }).slides.x000 || { objs: [] }; y.canvas = tpApart(y.canvas, wear(y)); return y; });
    function run() {
      var x = list[0], doc = cvRead(), one = (C.clean({ v: 1, slides: { x000: x.canvas } }, "slide") || { slides: {} }).slides.x000 || { objs: [] };
      s0.title = String(x.title || "").replace(/\s+/g, " ").trim().slice(0, SL_TITLE); s0.lead = String(x.lead || "").replace(/\s+/g, " ").trim().slice(0, 160);
      if (wear(x)) s0.theme = wear(x); else delete s0.theme;
      doc.slides[sid] = one; delete cvMem[sid];
      if (x.say && NT && !NT.get("slide-" + sid)) NT.set("slide-" + sid, String(x.say));
      slKeep(); cvKeep(); slRoute(s0);
      var after = sid, into = dk ? "" : secHolds("slide-" + sid);
      list.slice(1).forEach(function (y) {
        if (slideList.length >= SL_MAX) return;
        var opt = { go: false }; if (wear(y)) opt.theme = wear(y); if (y.name) opt.name = String(y.name).slice(0, 80);
        if (dk) { opt.deck = dk.id; opt.after = after; } else if (into) opt.into = into;
        var id = slMake(String(y.title || ""), String(y.lead || ""), opt, y.canvas);
        if (y.say && NT) NT.set("slide-" + id, String(y.say));
        made.push(id); after = id;
      });
      return { ids: made, edits: [sid] };
    }
    if (ctx) histDo(ctx, [sid], run, said); else run();
    wrote(said.charAt(0).toUpperCase() + said.slice(1), "slide-" + sid);
    return { ids: made };
  }
  // a slide or a presentation downloaded from Madav Studio as HTML (also one another user shares), read back as its slides (step N13;
  // the owner: "a user can upload those slides into their system and modify that"). The file is read as text and as values only: its
  // markup is parsed apart from the page (nothing of it is put into the page, none of its scripts runs), its `fp-data` block is read
  // as JSON, and what it says of slides passes the same cleaners as everything kept (`slTidy`, the canvas's `clean`). The slides
  // come in the file's own order (`data-pages`, else each presentation's slides, then the others). -> null (no file of Madav
  // Studio's), or { slides: [{ title, lead, name, theme, canvas, say }], pages (its pages that are no slides of one's own) }
  function slHtmlSlides(text) {
    var C = PORTAL.canvas; if (typeof text !== "string" || !C || !window.DOMParser || text.indexOf("fp-data") < 0 || text.indexOf("data-file") < 0) return null;
    var d = null, fp = null; try { d = new DOMParser().parseFromString(text, "text/html"); } catch (e) { return null; }
    var root = d && d.documentElement, b = d && d.getElementById("fp-data"); if (!root || !root.hasAttribute("data-file") || !b || b.getAttribute("type") !== "application/json") return null;
    try { fp = JSON.parse(b.textContent || "{}"); } catch (e) { return null; }
    if (!fp || typeof fp !== "object") return null;
    var lines = slTidy(fp.slides), by = {}, cv = (C.clean(fp.canvas, "slide") || { slides: {} }).slides, order = [], seen = {}, pages = 0;
    lines.forEach(function (x) { by[x.id] = x; });
    function take(id) { if (by[id] && !seen[id]) { seen[id] = 1; order.push(id); } }
    var named = String(root.getAttribute("data-pages") || "").split(",").filter(Boolean);
    named.forEach(function (k) { var m = /^slide-([a-z0-9]{4,12})$/.exec(k); if (m) take(m[1]); else if (!/^(cover|closing|deck)-/.test(k)) pages++; });
    if (!named.length) { dkTidy(fp.decks).forEach(function (dk) { dk.slides.forEach(take); }); lines.forEach(function (x) { take(x.id); }); }
    var notes = fp.notes && typeof fp.notes === "object" ? fp.notes : {};
    return { pages: pages, slides: order.map(function (id) {
      var x = by[id], c = cv[id] || { objs: [] }, n = notes["slide-" + id];
      return { title: x.title, lead: x.lead, name: x.name, theme: x.theme || "", canvas: JSON.parse(JSON.stringify(c)), say: typeof n === "string" ? n.slice(0, 4000) : "" };
    }) };
  }
  // the layouts of a presentation file kept as a template (Upload's "Keep its layouts as a template"); o: { name, count, make(name, about, words) -> template }
  function tpFromFile(o) { PORTAL.late.ask("shell-panel", function () { tpFromFile0(o); }); }
  function tpFromFile0(o) {
    var st = { name: String(o.name || "").slice(0, 60), about: "", words: "words" };
    function own(k) { return { get: function () { return st[k]; }, set: function (v) { st[k] = v; } }; }
    var rows = PORTAL.panel.rows([Object.assign({ ctl: "text", id: "tp-sname", label: "Name", max: 60 }, own("name")), Object.assign({ ctl: "text", id: "tp-sabout", label: "What it is for", max: 240, place: "Optional: what it is for" }, own("about")),
      Object.assign({ ctl: "seg", id: "tp-words", label: "It keeps", opts: [["words", "Words and layout", ["M4 6h16", "M4 12h10", "M4 18h13"]], ["layout", "Layout only", ["M4 4h7v7H4z", "M13 4h7v7h-7z", "M4 13h16v7H4z"]]] }, own("words"))]);
    var lines = [el("p", { text: "Kept in this browser, to start from again." }), rows.el];
    lines.push(el("p", { class: "tp-note" }, [el("span", { text: o.count + "." }), document.createTextNode(" "), el("span", { text: "Every figure in its words gives way to a dash, a chart becomes a chart to choose: a template carries the approach, never the figures." }), document.createTextNode(" "), el("span", { text: "It is offered under Bring your own template." })]));
    card("Keep its layouts as a template", lines, function (shut) {
      var go = tb("Keep the template", "pz-go", function () {
        var nm = st.name.replace(/\s+/g, " ").trim().slice(0, 60); if (!nm) { rows.el.querySelector("textarea").focus(); return; }
        var t = tpAdd(o.make(nm, st.about.replace(/\s+/g, " ").trim().slice(0, 240), st.words === "words")); if (!t) return;
        shut(); say("Template “" + t.name + "” kept: it is under Bring your own template.");
      }); go.id = "tp-save"; return [go, tb("Cancel", "", shut)];
    });
    setTimeout(function () { var f = rows.el.querySelector("textarea"); f.focus(); f.select(); }, 60);
  }
  // a template file: one template or a list of them, cleaned as everything kept is, added to Yours
  function tpFileRead(f, done) {
    if (f.size > 40 * 1048576) { say("A template file holds 40 MB at most."); return; }
    f.text().then(function (txt) {
      var j = null; try { j = JSON.parse(txt); } catch (e) {}
      var every = G8.cleanAll(Array.isArray(j) ? j : j && Array.isArray(j.templates) ? j.templates : [j], "yours", TP_MAX), got = every.filter(function (t) { return t["for"] === "deck"; }), n = 0;
      if (!got.length) { say(every.length ? "This file holds a dashboard's template, and a dashboard no longer starts from one: start it from a data source or from your dashboards." : "This file holds no template: a template is a file a template's Download writes."); return; }
      got.forEach(function (t) { if (tpAdd(t)) n++; }); if (n) done(n);
    }, function () { say("This file could not be read."); });
  }
  // ---- the company's templates through the shared store (functions/api/store.js, `templates`): values only, the whole list
  // replaced at each change; each browser keeps a copy (`portal.tpl-company`) and takes the newer list at its next look at the store
  function tpShare(t, on) {
    var list = tpCompany().list.filter(function (x) { return x.id !== t.id; }).map(function (x) { var c = JSON.parse(JSON.stringify(x)); delete c.key; delete c.from; delete c.shared; return c; });
    if (on) { var c = JSON.parse(JSON.stringify(t)); delete c.key; delete c.from; delete c.shared; list.unshift(c); }
    if (list.length > TP_MAX) return Promise.reject(new Error("Your company keeps up to " + TP_MAX + " templates. Remove one first."));
    return fetch("/api/store?templates=save", { method: "POST", credentials: "same-origin", headers: { "content-type": "application/json" }, body: JSON.stringify({ templates: list }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j || !j.ok) throw new Error((j && j.why ? j.why + " " : "") + "Nothing was changed."); return j; }, function () { throw new Error("The shared store did not answer. Nothing was changed."); }); })
      .then(function (j) { try { localStorage.setItem(TP_CO, JSON.stringify({ at: j.templates ? j.templates.at : "", list: list })); } catch (e) {} wrote(on ? "Template shared with the company: " + t.name : "Template no longer the company's: " + t.name); });
  }
  var tpTaking = false;
  function tpTake(stamp) {                                            // the store's stamp of the company's templates, or none
    if (!G8 || FILE || tpTaking) return;
    var have = tpCompany().at;
    if (!stamp || !stamp.at) { if (have) try { localStorage.removeItem(TP_CO); } catch (e) {} return; }
    if (stamp.at === have) return;
    tpTaking = true;
    fetch("/api/store?templates=list", { credentials: "same-origin" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      if (j && j.ok && j.templates && j.templates.at === stamp.at) try { localStorage.setItem(TP_CO, JSON.stringify({ at: j.templates.at, list: tpDecks(j.templates.list, "company", TP_MAX).map(function (t) { delete t.from; return t; }) })); } catch (e) {}
    }).catch(function () {}).then(function () { tpTaking = false; });
  }
  PORTAL.shell.templates = { open: tpOpen, design: tpDesign, slideFile: tpSlideFile, list: function () { return tpAll().list; }, add: tpAdd, useDeck: tpUseDeck, words: tpWords,
    can: function () { return !!G8 && !FILE && !viewer(); } };
  PORTAL.shell.decks = { list: function () { return JSON.parse(JSON.stringify(decks)); }, get: function (id) { var d = dkGet(id); return d ? JSON.parse(JSON.stringify(d)) : null; },
    of: function (key) { var m = /^slide-([a-z0-9]+)$/.exec(String(key || "")), k = /^(?:deck|cover|closing)-([a-z0-9]+)$/.exec(String(key || "")), d = m ? dkOf(m[1]) : k ? dkGet(k[1]) : null; return d ? d.slides.map(function (x) { return "slide-" + x; }) : null; },
    // a presentation's own cover and closing (plan step S12d): made for one kept before (`ensure`, when its page of slides opens); in the
    // order they are read with its slides (`seq`: addresses); drawn small (`mini`); what plays and is written with a list of slides
    // (`play`, for present.js); what a file carries (`files`); for the editing screen: one as it is made (`load`), kept (`keep`), the
    // theme's page again (`again`: a step of the page's Undo), the theme's page added (`add`, its two keys `ADD`: step FX25)
    ends: { ensure: dkEnsureId, at: function (key) { var a = dkEndAt(key); return a ? { deck: a.d.id, which: a.w, off: !!a.d[a.w].off, title: a.d.title } : null; },
      seq: function (did) { var d = dkGet(did); if (!d) return []; var out = d.slides.map(function (x) { return "slide-" + x; }); if (d.cover && !d.cover.off) out.unshift("cover-" + d.id); if (d.closing && !d.closing.off) out.push("closing-" + d.id); return out; },
      mini: dkEndMini, play: dkEndsFor, files: dkEndsFiles, load: dkEndLoad, raw: dkEndRaw, keep: dkEndKeep, own: dkOwnKeep, reread: dkEndFiles, again: opEndAgain, add: opEndAdd, ADD: DK_ADD },
    shows: slShows, hidden: slHidden, count: slCount, counts: dkCount, eyeOff: dkEyeOff,      // which slides are presented, whether one is hidden (plan step U15d)
    // the section of its presentation a slide stands in (plan step NF4): its name, "" for none; for its files and its list of slides
    sec: function (key) { var m = /^slide-([a-z0-9]+)$/.exec(String(key || "")), d = m ? dkOf(m[1]) : null, X = PORTAL.decksecs; if (!d || !X || !d.secs) return ""; var id = X.of(d.secs, d.slides, m[1]); return id ? (d.secs.filter(function (q) { return q.id === id; })[0] || {}).name || "" : ""; },
    deckOf: function (sid) { var d = dkOf(sid); return d ? JSON.parse(JSON.stringify(d)) : null; },
    look: dkLookOf, setLook: dkSetLook,
    out: dkOut, rename: dkRename, remove: dkRemove, put: dkPut, make: dkNew,
    // New slide on the page of a presentation's slides (round step R2: the page asked for it, and nothing answered): the New slide
    // window for that presentation, the slide made after `after` (`first`: right after the cover; else last)
    add: function (did, after, first) { if (dkGet(did)) slNew({ deck: did, first: !!first, after: after && slGet(after) ? after : undefined }); },
    get kit() { return dkKit(); },                                    // what the window of a presentation file asks of the shell (templates/opendeck.js, step OP1)
    about: function (did) { PORTAL.late.ask("shell-deckin", function () { PORTAL.deckOpen.about(did); }); },
    bring: function (file, into) { dkBring(file, into); }, changes: function (did) { dkChanges(did); },
    present: function (sid) { var d = dkOf(sid); if (d && PORTAL.shell.present && PORTAL.shell.present.deck) pgFirst(function () { PORTAL.shell.present.deck(d.slides.map(function (x) { return "slide-" + x; }), "slide-" + sid); }); } };      // its charts' rows read first (step DA3p2b)
  // the arrow keys lead through a presentation's slides while one of them is read, its own cover and closing among them (one rule since
  // step EN11, row 26 of the engines' audit): never while something is typed, a window is open, the editing screen stands over it or it
  // is presented (the presentation has its own)
  document.addEventListener("keydown", function (e) {
    var d = e.key === "ArrowRight" || e.key === "PageDown" ? 1 : e.key === "ArrowLeft" || e.key === "PageUp" ? -1 : 0; if (!d || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var id = here(), rt = ROUTES[id], dk = /^slide-/.test(id) ? dkOf(id.slice(6)) : rt && rt.end ? dkGet(rt.deck) : null; if (!dk) return;
    var D = document.documentElement, t = (e.composedPath ? e.composedPath()[0] : e.target) || {}, tag = (t.tagName || "").toLowerCase();
    if (PORTAL.presenting() || D.hasAttribute("data-ed") || tag === "input" || tag === "textarea" || tag === "select" || t.isContentEditable || document.querySelector(".pz-back, dialog[open]")) return;
    var seq = PORTAL.shell.decks.ends.seq(dk.id), at = seq.indexOf(id), to = at >= 0 && seq[at + d]; if (!to) return;
    e.preventDefault(); location.hash = "#" + to;
  });
  PORTAL.shell.slides = { list: function () { return slideList.slice(); }, get: slGet, make: slNew, layouts: function (sid) { var d = dkOf(sid); slLayouts({ deck: d ? d.id : "", after: sid, into: d || !SEC ? "" : SEC.of("slide-" + sid) || "", edit: true }, null, "now"); }, practice: slPractice, put: slPut, fromDash: slFromDash, copy: slCopy, remove: slRemove, can: function () { return !FILE && !viewer(); },
    titleMax: SL_TITLE, canvas: slCanvas, answered: slAnswered, unread: function (ids) { return !FILE && (!slRead() || slDue(ids).length > 0); }, ask: slAsk, wait: slWait, wear: slWear, mini: slMini, charts: slCharts, small: slSmall, files: slFiles,
    bring: slBring, htmlSlides: slHtmlSlides,                        // a slide file on any slide (step N13)
    keep: slEdKeep, applyAll: slApply, words: slWords, stand: { on: slStandOn, set: slStand }, wearOf: slWearOf, themes: slThemeCards, has: slHas, dwear: slDash, def: function () { return !FILE && CO ? thRead().def : TH_STD; }, up: slUp, links: slLinks, follow: slFollow, name: slName, rename: slRename,
    // one experience for every presentation (plan step S12b): the pencil's way into the editing screen (`edit`), the page of slides an
    // address belongs to and what it holds (`ops.key`, `ops.ctx`), what is done with slides there, each one step of Undo (`ops`, `hist`),
    // and the pages of the portal taken off their section's page (`hidden`)
    edit: slEdit,
    // a slide as it reads, once its editing screen is done (its address shows already: the bar's trail and the slide are drawn again)
    read: function (key) { if (here() === key) route(); else if (ROUTES[key]) location.hash = "#" + key; },
    ops: { key: ctxKey, ctx: ctxOf, remove: opRemove, duplicate: opDuplicate, copy: opCopy, paste: opPaste, canPaste: function () { return !!(slClip && slClip.length); }, targets: opTargets, move: opMove, order: opOrder, rename: ctxRename, eye: opEye, section: opSection },
    hist: { undo: histUndo, redo: histRedo, can: function () { return HIST.line.can(); }, at: function () { return HIST.line.top(); }, nextAt: function () { return HIST.line.next(); }, steps: function () { return HIST.line.all().undos; },      // `at`, `nextAt`, `steps`: which steps stand on the line, by themselves, for a slide's screen whose own line is put aside and taken up again (step HF6)
      far: function () { return !!HIST.far; },      // what is told now came from another tab (step HF6)
      said: function () { return HIST.said; }, cut: function () { if (HIST.line.can().redo) { HIST.line.cut(); if (HIST.said && HIST.said.redo) HIST.said = null; histTell(); } }, listen: function (f) { if (typeof f === "function" && HIST.subs.indexOf(f) < 0) HIST.subs.push(f); }, unlisten: function (f) { HIST.subs = HIST.subs.filter(function (x) { return x !== f; }); } },
    // the slide just made from a theme in the New slide window (plan step S12): its editing screen opens with its title being typed, once
    fresh: function (id) { if (!id || !slFresh[id]) return false; delete slFresh[id]; return true; },
    // the page's own Download, pressed from the slide's editing screen, which lies over the bar: the same window, nothing of its own
    download: function () { closeMenu(); save.click(); } };      // a slide kept from its editing screen, and the themes it can be given (step S11)      // what stands on a slide (its canvas, carried from what it kept before) and the theme it wears (step S10a); what a file carries of them (S10b)
