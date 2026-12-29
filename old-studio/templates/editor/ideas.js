    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: idCan, idList, idOver, idSentence, idWear, wordsSec
    uses head.js: C, CK_SIZE, colon, copy, coreOn, cv, E, edit, el, IC, MAXK, MAXW, MO, O_DASH, objOf, P, pal, T
    uses screen.js: say, sayOwn
    uses insert.js: isLine
    uses drawing.js: chEng, drawAll, drawOver, drawStage, frameBox, isPlace, nameOf
    uses typing.js: nodeOf
    uses steps.js: MENU, menuAt, menuShut
    uses motion.js: ctls, moEdit, moObj, moOne, moPeers, slideIn, tileQ
    uses phrase.js: phLang
    uses panel.js: fv
    uses dashpanel.js: dFresh
    */
    // ---- ideas on a slide's thing (plan step RG2; the owner's observations 156 and 157: "pick and choose, see the preview, and then
    // cancel it out and continue the regular way"; chosen: "Marker on tile", "Top 3, 'more' for the rest", the preview "On the real
    // tile"; observation 90: on a slide and on a dashboard alike). On a slide of one's own alone. A thing just added carries a quiet
    // marker beside it (the newest alone: a slide never wears a row of markers); a click opens its three best ideas beside it (the one
    // component PORTAL.ideabox draws; PORTAL.ideas says which, from the register's library and suggestion rules, each with its reason).
    // Pointing at an idea plays it on the real thing, there on the slide, by the engines' own rules (the motion engine's and the
    // recipes' `state` and `wear`, a chart's own form): only the drawing wears it, the slide's values stay as they are until Apply,
    // which is one step of Undo. An idea applied is a recipe (L2), a motion (L1) with the controller it needs, or a live chart's form,
    // kept by their own cleaners. The thing's card "In words" in Properties says the thing in one sentence a line (the register's
    // sentence), each word a chip with its short list, and gives the ideas back after "Not now".
    // (a part holds no value of its own: what is previewed and what was worked out stand on the screen's own `E`)
    function idCan(q) { return !!P.ideas && !!P.ideabox && !!P.register && !!q && (coreOn("words") || coreOn("ideas")) && (q.tile || (E.mode === "slide" && !E.dk && !E.hero)) && q.of !== "theme" && !q.sp && !isPlace(q) && !isLine(q) && q.k !== "ctl" && !!P.register.THING[q.k]; }
    function idPlace() { return "slide:" + String(E.key || "").replace(/[^\w:.|-]/g, "-").slice(0, 70); }
    // what a live chart's page holds, for its chart forms (the same values a dashboard's tile gives)
    function idAbout(q) {
      if (!q || q.k !== "chart" || !q.kpi || !q.from) return null; var e = chEng(q.from), A = null; if (!e || !e.about || !e.ideaAbout) return null;
      try { A = e.about({ id: q.id, kpi: q.kpi }, false); } catch (x) { A = null; } if (!A || !A.d) return null;
      return Object.assign(e.ideaAbout(A), { ok: function (w) { return e.ideaOk(w); } });      // by the engine's one maker, a dashboard's tile's too (step EN7)
    }
    function idOpts(q) {
      if (!E.idLib) E.idLib = P.register.library();
      var ab = idAbout(q), lk = ""; try { lk = P.looks && cv().looks ? (P.looks.ids(cv().looks)[1] || "") : ""; } catch (x) { lk = ""; }
      return { lang: phLang(), objs: moPeers(), lib: E.idLib, about: ab, ok: ab ? ab.ok : null, look: lk, pt: +fv(q, "pt") || 18 };
    }
    function idList(q) {
      if (!idCan(q)) return [];
      if (q.tile) { if (!coreOn("ideas")) return []; var own = 0; try { own = +O_DASH.api.ideaCount(q.id) || 0; } catch (x) { own = 0; } return new Array(own).concat(idTile(q)); }      // a tile: the dashboard's own ideas (its forms, a block) and the thing's (step AF-G)
      // (where the thing stands is no part of the question: no idea reads it, and a nudge or a drag would ask every idea again; plan step PF2)
      var q0 = Object.assign({}, q); delete q0.x; delete q0.y;
      var key = phLang() + "|" + JSON.stringify(q0) + "|" + ctls().map(function (c) { return c.id + c.ck; }).join() + "|" + (cv().objs || []).length, c = (E.idC || {})[q.id];
      if (c && c.key === key) return c.list; var l = []; try { l = P.ideas.forThing(q, idOpts(q)); } catch (x) { l = []; }
      (E.idC = E.idC || {})[q.id] = { key: key, list: l }; return l;
    }
    // a tile's motion and recipe ideas (step AF-G, the audit's finding F7): the slide's thing's own rule, `forThing`, asked of the tile
    // as the thing it is (`tileQ`); an idea that needs a controller placed is offered once the tab holds one (a tile places none by
    // itself: A new slider stays its own line of the Motion card); a tile's chart forms are the dashboard's own list
    function idTileOpts(q) { var o = idOpts(q); o.about = null; o.ok = null; o.ctlId = ""; return o; }
    function idTile(q) {
      // (where the thing stands is no part of the question: no idea reads it, and a nudge or a drag would ask every idea again; plan step PF2)
      var q0 = Object.assign({}, q); delete q0.x; delete q0.y;
      var key = phLang() + "|" + JSON.stringify(q0) + "|" + ctls().map(function (c) { return c.id + c.ck; }).join() + "|" + moPeers().length, c = (E.idC || {})[q.id];
      if (c && c.key === key) return c.list; var o = idTileOpts(q), l = [];
      try { l = P.ideas.forThing(q, o).filter(function (x) { return (x.kind === "motion" || x.kind === "recipe") && !!P.ideas.thingTo(q, x.id, o); }); } catch (x) { l = []; }
      (E.idC = E.idC || {})[q.id] = { key: key, list: l }; return l;
    }
    function idTileApply(q, idea) {
      var r = null; try { r = P.ideas.thingTo(q, idea.id, idTileOpts(q)); } catch (x) { r = null; } if (!r || r.add) return false;
      var ok = moEdit(function () { ["mo", "rc"].forEach(function (f) { if (r.q[f] == null) delete q[f]; else q[f] = r.q[f]; }); });
      if (ok) sayOwn(colon(T("Applied"), idea.name) + " · " + T("Undo takes it back"));
      return ok;
    }
    // a controller an idea needs, placed under the thing as "A new slider" is
    function idCtl(add, q) {
      if (ctls().length >= MAXK.ctl) return null; var sz = CK_SIZE[add.ck] || CK_SIZE.slider, w = add.ck === "slider" ? Math.max(2.4, Math.min(4, q.w)) : sz[0], S = slideIn();
      var c = C.obj({ k: "ctl", ck: add.ck, x: Math.max(0.2, Math.min(S.w - w - 0.2, q.x)), y: Math.max(0.2, Math.min(S.h - sz[1] - 0.2, q.y + q.h + 0.25)), w: w, h: sz[1] }, E.which); if (!c) return null;
      c.id = add.id; return c;
    }
    // ---- the preview on the real thing: the drawing alone wears it (the slide's values are never touched)
    function idStop(quiet) { var p = E.idPv; E.idPv = null; if (!p) return; cancelAnimationFrame(p.raf); if (!quiet) drawAll(); }
    function idPrev(id, idea) {
      idStop(true); var q = objOf(id); if (!q) { drawAll(); return; }
      var o = idOpts(q); o.ctlId = "o0000000"; var r = P.ideas.thingTo(q, idea.id, o); if (!r) { drawAll(); return; }
      var add = r.add ? idCtl(r.add, q) : null, calm = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
      E.idPv = { id: id, q: r.q, add: add, kind: idea.kind, t0: performance.now(), k: calm || idea.kind === "data" ? 1 : 0, calm: calm, raf: 0 };
      function tick() {
        var p = E.idPv; if (!p || p.id !== id) return;
        if (p.kind !== "data" && !p.calm) { var t = (performance.now() - p.t0) % 2600; p.k = Math.max(0, Math.min(1, (t - 150) / 1300)); }      // there in 1.3 s, a moment at its end, then again
        drawStage(); idLay();
        if (p.kind !== "data" && !p.calm) p.raf = requestAnimationFrame(tick); else { drawOver(); idOver(); }
      }
      tick();
    }
    // the things as they are drawn while an idea is previewed: the one thing as its engine says it stands at this moment
    function idWear(list) {
      var p = E.idPv; if (!p || E.mode !== "slide") return list; var k = p.k, out = list.slice(), i = -1; out.forEach(function (x, j) { if (x.id === p.id) i = j; }); if (i < 0) return list;
      if (p.add) out.push(copy(p.add));
      try {
        if (p.kind === "data") out[i] = copy(p.q);
        else if (p.kind === "motion") {
          var q2 = copy(p.q), by = q2.mo.by, lists = C.moLists ? C.moLists([q2]) : {}; q2.mo.by = { d: "ptr", on: "slide" };      // its own from, to and easing, at the place k of its way
          var st = MO.state([q2], { ptr: { x: k, over: [] } }, { palette: pal(), lists: lists }).things[p.id]; out[i] = MO.wear(q2, st, { lists: lists });
          if (by.d === "ctl") out.forEach(function (x, j) { if (x.id === by.id && x.k === "ctl") { var c = copy(x), L = MO.listOf ? MO.listOf(c, lists) : null; c.at = MO.put(c, k, L); out[j] = c; } });
        } else {
          var q3 = copy(p.q), r = q3.rc[q3.rc.length - 1], pin = {}; q3.rc = [r]; pin[P.recipes.key(p.id, r)] = k;
          var things = out.map(function (x, j) { if (j === i) return q3; var y = copy(x); delete y.rc; return y; }), rs = P.recipes.state(things, { ms: 0 }, { pin: pin, palette: pal() }).things;
          out = things.map(function (x) { return rs[x.id] ? P.recipes.wear(x, rs[x.id]) : x; }); p.draw = rs[p.id] && rs[p.id].draw != null ? rs[p.id].draw : null;
        }
      } catch (x) { return list; }
      return out;
    }
    function idLay() { var p = E.idPv, n = p ? nodeOf(p.id) : null; if (n) n.style.clipPath = p.draw != null && p.draw < 1 ? "inset(-2% " + Math.round((1 - p.draw) * 1000) / 10 + "% -2% -2%)" : ""; }
    // ---- an idea applied: one step of Undo; the thing chosen, its cards say what it now does
    function idApply(id, idea) {
      idStop(true); var q = objOf(id); if (!q) { drawAll(); return false; }
      var o = idOpts(q); o.ctlId = C.id(); var r = P.ideas.thingTo(q, idea.id, o), fresh = r && r.add ? idCtl(r.add, q) : null; if (!r || (r.add && !fresh)) { drawAll(); if (r) say(MAXW.ctl); return false; }
      var ok = edit(function () { if (fresh) cv().objs.push(fresh); ["mo", "rc", "kpi"].forEach(function (f) { if (JSON.stringify(r.q[f]) !== JSON.stringify(q[f])) { if (r.q[f] == null) delete q[f]; else q[f] = r.q[f]; } }); E.sel = [q.id]; E.changed = true; });
      if (ok) sayOwn(colon(T("Applied"), idea.name) + " · " + T("Undo takes it back")); else drawAll();
      return ok;
    }
    function idSenOpts(q) { var o = idOpts(q); if (q && q.tile) o.dash = 1; o.things = moPeers().filter(function (x) { return x.id !== q.id && x.k !== "ctl"; }).map(function (x) { return x.id; }).slice(0, 1); return o; }
    // a tile in words (plan step OL-3): what it shows, by the idea engine's own rule asked of the dashboard (`wordsOf`: its first
    // lines, `nt` of them), then what it follows and its recipes, by the register's sentence as a slide's thing's
    function idSentence(q) {
      try {
        if (q && q.tile) { var a = coreOn("words") ? (O_DASH.api.wordsOf(q.id) || {}).lines || [] : [], b = coreOn("words") && (q.mo || q.rc) ? P.register.sentence(q, idSenOpts(q)).lines || [] : []; return { lines: a.concat(b), nt: a.length, text: "" }; }
        return P.register.sentence(q, idSenOpts(q));
      } catch (x) { return { lines: [], text: "" }; }
    }
    function idChoose(id, part, ch) {
      var q = moObj(id); if (!q) return false; var r = null; try { r = P.register.choose(q, part, ch, idSenOpts(q)); } catch (x) { r = null; } if (!r) return false;
      return moEdit(function () { ["mo", "rc"].forEach(function (f) { if (r[f] == null) delete q[f]; else q[f] = r[f]; }); E.changed = true; });
    }
    function idRect(id) { var n = E.over ? E.over.querySelector('.ed-o[data-id="' + id + '"]') : null; return n ? n.getBoundingClientRect() : null; }
    function idOpen(id) {
      var q = moObj(id); if (!idCan(q)) return; menuShut();
      if (q.tile) { try { O_DASH.api.ideaOpen(id, { list: function () { var x = tileQ(); return x && x.id === id ? idTile(x) : []; }, apply: function (idea) { var x = tileQ(); return !!x && x.id === id && idTileApply(x, idea); } }); } catch (x) {} return; }      // a tile's ideas: one list beside the tile, the dashboard's own and the thing's (step AF-G)
      P.ideabox.open({ place: idPlace(), id: id, name: T(nameOf(q)),
        rect: function () { return idRect(id); }, from: function () { return E.over ? E.over.querySelector(".idm") : null; },
        ideas: function () { var x = objOf(id); return x ? idList(x) : []; },
        sentence: function () { var x = objOf(id); return x ? idSentence(x) : null; },
        choices: function (part) { var x = objOf(id); return x ? P.register.choices(x, part, idSenOpts(x)) : []; },
        choose: function (part, ch) { idStop(true); return idChoose(id, part, ch); },
        preview: function (idea) { idPrev(id, idea); }, revert: function () { idStop(); }, apply: function (idea) { return idApply(id, idea); },
        gone: function () { drawOver(); idOver(); }, said: function (t) { say(t); } });
    }
    // the marker beside the newest thing that has ideas to offer; never while words are typed, never over the thing
    function idOver() {
      if (!P.ideas || !P.ideabox || !E.over || !coreOn("ideas") || E.mode !== "slide" || E.dk || E.hero || !E.key) return;
      var objs = (cv().objs || []).filter(idCan), ids = objs.map(function (q) { return q.id; }), place = idPlace(); P.ideabox.meet(place, ids);
      var fresh = P.ideabox.shown(place, ids), show = fresh[fresh.length - 1]; fresh.slice(0, -1).forEach(function (id) { P.ideabox.mark(place, id, "seen"); });      // a newer thing takes the marker
      if (!show || E.typing || E.crop) return; var q = objOf(show), l = idList(q); if (!l.length) return;
      var b = P.ideabox.marker({ n: Math.min(P.ideas.LIM.top, l.length), name: T(nameOf(q)), open: function () { idOpen(show); } }); b.id = "ed-idm"; b.setAttribute("data-for", show);
      if (P.ideabox.isOpen() && P.ideabox.id() === show && P.ideabox.place() === place) b.setAttribute("aria-expanded", "true");
      E.over.appendChild(b);
      var f = frameBox(q), W = E.over.clientWidth, H = E.over.clientHeight, w = b.offsetWidth, h = b.offsetHeight, left = f.left + f.w + 10, top = f.top;
      // nor over the thing's own controls beside it (a table's + that adds a column): it steps past them (step WK1)
      var ob = E.over.getBoundingClientRect(), hits = function () { return Array.prototype.filter.call(E.over.querySelectorAll("button, [role=button]"), function (c) { if (c === b || b.contains(c)) return false; var r = c.getBoundingClientRect(), x = r.left - ob.left, y = r.top - ob.top; return r.width && x < left + w && x + r.width > left && y < top + h && y + r.height > top; }); };
      for (var hi = 0, hs = hits(); hs.length && hi < 4; hi++, hs = hits()) left = Math.max.apply(null, hs.map(function (c) { return c.getBoundingClientRect().right - ob.left; })) + 6;
      if (left + w > W) { left = Math.max(0, Math.min(W - w, f.left + f.w - w)); top = f.top - h - 10; if (top < 0) top = Math.min(H - h, f.top + f.h + 10); }
      b.style.left = Math.round(left) + "px"; b.style.top = Math.round(Math.max(0, top)) + "px";
    }
    // ---- "In words": the thing in one sentence a line, each word a chip with its short list; its ideas, also once put away
    function wordsSec(q) {
      var lines = idSentence(q).lines, rows = lines.map(function (ln, li) {
        return { ctl: "custom", wide: true, key: "words." + li, label: "In words", make: function (ctx, paint) {
          var p = el("p", { class: "ed-sn", id: "ed-sn-" + li, translate: "no" });
          paint(function () {
            var x = moOne(), cur = x ? idSentence(x).lines[li] : null; p.textContent = ""; if (!cur) return;
            cur.forEach(function (w) {
              if (!w.part || w.part === "thing") { p.appendChild(el("span", { text: w.t })); return; }      // the thing itself is no word to change
              var c = el("button", { type: "button", class: "idb-w ed-snw", "data-part": w.part, "aria-haspopup": "menu", text: w.t });
              c.addEventListener("click", function () {
                if (MENU && MENU.from === c) { menuShut(); return; } var y = moOne(); if (!y) return; var mine = !!y.tile && li < (idSentence(y).nt || 0), cs = [];
                try { cs = mine ? O_DASH.api.wordChoices(y.id, w.part) || [] : P.register.choices(y, w.part, idSenOpts(y)); } catch (x) { cs = []; }
                if (!cs.length) { say("Nothing else fits here."); return; }
                menuAt(cs.slice(0, 24).map(function (ch, i) { var on = ch.id === w.id && (ch.ref || "") === (w.ref || ""); return { k: "sn-" + i, t: ch.t, key: true, raw: true, s: on ? "✓" : "", ic: IC.none, fn: function () { if (on) return; if (mine) { try { O_DASH.api.wordChoose(y.id, w.part, ch); } catch (x) {} dFresh(); if (E.panel) E.panel.paint(); } else idChoose(y.id, w.part, ch); } }; }), c, { kind: "sn" });
              });
              p.appendChild(c);
            });
          });
          return p;
        } };
      });
      rows.push({ ctl: "button", key: "words.ideas", label: "Ideas", id: "ed-sn-ideas", icon: IC.plus, words: "Show ideas", hint: T("Ideas for this: a click shows them, nothing changes until you apply one"), when: function () { var x = moOne(); return !!x && idList(x).length > 0; }, act: function () { var x = moOne(); if (x) idOpen(x.id); } });
      return { id: "words", title: "In words", fold: !lines.length, summary: function () { var x = moOne(), n = x ? idSentence(x).lines.length : 0; return n ? (n === 1 ? T("1 sentence") : n + " " + T("sentences")) : T("Nothing yet"); }, rows: rows };
    }
    // (where the card stands, just before the thing's When … then and Motion cards, is the one table's: PORTAL.cards, plan step OL1)
