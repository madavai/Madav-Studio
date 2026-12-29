    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: rcAddMenu, rcCan, rcGet, rcLine, rcNow, rcPut, rcRows, rcSig
    uses head.js: C, colon, E, el, IC, icon, MAXK, MAXW, MO, MO_IC, O_DASH, P, pal, RC_IC, RC_SHORT, RCP (set), T, TOKN
    uses screen.js: say
    uses insert.js: isLine
    uses drawing.js: nameOf
    uses steps.js: MENU, menuAt, menuShut, trigable, trigTo
    uses motion.js: ctlName, ctls, easeIc, moColour, moEdit, moObj, moOne, moPeers, moPreview, slideIn, tileQ
    uses looks.js: lkNow, lkPick
    uses panel.js: tokName, tokOf
    */
    // ---- recipes, "When … then …" (plan step L2; the owner's observation 97: "On click grown into On hover, On drag, While playing, When a
    // value changes"; observation 143, "Longer lists", "Kept with the On click there is today"; kept simple: "Don't add more unnecessary
    // screens"). S14c's card grows: its head says "When … then", its first line is On click as it was (what a click shows, hides, toggles,
    // highlights or where it goes: `on`, unchanged), then one line a recipe ("When the pointer is over it · Grows"), and under the recipe
    // chosen one line a choice: When, Then, how much (or its colour, its path, the things it shows), Lasts, Moves, Preview. "Add a recipe"
    // offers the presets (alive in two clicks: the card's Add, then a preset); every recipe's When and Then are menus of the owner's lists.
    // On a slide of one's own alone, as L1's Motion card. Every rule is the recipes' own (PORTAL.recipes: values, their cleaner, the state);
    // nothing moves here (Preview shows it)
    function rcCan(q) { RCP = RCP || P.recipes; return !!RCP && !!q && trigable(q) && !q.sp && !isLine(q); }
    // a When's words: a tile is on a dashboard, which opens and is scrolled, where a slide comes in (observation 253)
    function whenW(w, q) { return (q && q.tile && { "in": "It opens or comes into view", across: "The pointer moves across the dashboard" }[w]) || RCP.WHEN_W[w]; }
    function whenS(w, q) { return (q && q.tile && { "in": "Opens" }[w]) || RC_SHORT[w]; }
    function rcNow(q) { return q && Array.isArray(q.rc) && q.rc.length ? q.rc : null; }
    function rcAt(q) { var L = rcNow(q); if (!L) return null; var i = typeof E.rcAt === "number" && E.rcOf === q.id ? E.rcAt : L.length - 1; return L[Math.max(0, Math.min(L.length - 1, i))]; }
    function rcIdx(q) { var L = rcNow(q), r = rcAt(q); return L && r ? L.indexOf(r) : -1; }
    function rcSig(q) { return rcCan(q) ? ":rc:" + (rcNow(q) || []).map(function (r) { return r.w + r.t; }).join() + ":" + rcIdx(q) + ":" + ctls().length : ""; }
    function rcLine(r) { return r ? T(whenS(r.w, tileQ())) + " · " + T(RCP.THEN_W[r.t]) : ""; }
    function rcFig(q) { return MO && MO.figAt(q) >= 0; }
    // what a recipe may name: the slide's controllers, the other recipes of the slide, the slide's own things a recipe shows or hides
    function rcOthers(q, r) { var out = []; (moPeers() || []).forEach(function (x) { (rcNow(x) || []).forEach(function (y) { if (!(x.id === q.id && y.id === r.id)) out.push({ q: x, r: y }); }); }); return out; }
    function rcThingName(x) { if (x.tile) { var tn = ""; try { tn = O_DASH.api.tileName(x.id); } catch (e) {} return tn || T("Tile"); } return x.nm || (x.k === "text" ? ((x.paras || [])[0] || {}).t || T("Text") : nameOf(x)); }
    // a recipe changed: cleaned by the rule (the thing's own id, so it never follows itself), what it names held to what stands; one Undo
    function rcSet(q, list, said) {
      moEdit(function () { var c = RCP.clean(list, q.k, { figure: rcFig(q), id: q.id }); if (c) q.rc = c; else delete q.rc; RCP.held(moPeers() || []); E.changed = true; });
      if (said) say(said);
    }
    function rcAdd(q, p) {
      if (!rcCan(q)) return; var L = (rcNow(q) || []).slice();
      if (L.length >= RCP.LIM.n) { say("A thing holds six recipes at most."); return; }
      var r = p.rc; if (!r) return;
      L.push(r); E.rcOf = q.id; E.rcAt = L.length - 1;
      rcSet(q, L, colon(T("A recipe"), T(whenW(r.w, q)) + " · " + T(RCP.THEN_W[r.t])));
    }
    // the card's Add: the presets first (the first two are the owner's example: the pointer over it grows it, a click makes it glow)
    function rcAddMenu(q, from) {
      var c0 = ctls()[0], items = RCP.presets(q, { ctl: c0 ? c0.id : "" }).map(function (p) { return { k: "rc-" + p.k, t: whenW(p.w, q) + " · " + RCP.THEN_W[p.t], ic: RC_IC[p.t], fn: function () { rcAdd(q, p); } }; });
      menuAt(items, from, { kind: "rcadd" });
    }
    // a recipe's When changed: a value waits on the slide's first controller (else a new slider is placed under the thing, as L1's
    // Driven by does); after waits on the recipe before it (else on the first other recipe of the slide)
    function rcWhen(q, w) {
      var r = rcAt(q); if (!r || r.w === w) return; var L = rcNow(q).slice(), i = L.indexOf(r), n = JSON.parse(JSON.stringify(r)), fresh = null;
      n.w = w; delete n.ctl; delete n.of; delete n.after;
      if (w === "value") {
        var c = ctls()[0];
        if (!c) { if (ctls().length >= MAXK.ctl) { say(MAXW.ctl); return; } var ww = Math.max(2.4, Math.min(4, q.w)), S = slideIn(); fresh = C.obj({ k: "ctl", ck: "slider", x: Math.max(0.2, Math.min(S.w - ww - 0.2, q.x)), y: Math.min(S.h - 0.8, q.y + q.h + 0.25), w: ww, h: 0.6 }, E.which); if (!fresh) return; if (!fresh.id) fresh.id = C.id(); }
        n.ctl = (fresh || c).id;
      }
      if (w === "after") { var o = rcOthers(q, r)[0]; if (!o) { say("There is no other recipe yet to follow."); if (E.panel) E.panel.paint(); return; } var mine = i > 0 ? { q: q, r: L[i - 1] } : o; n.of = mine.q.id; n.after = mine.r.id; }
      L[i] = n;
      moEdit(function () { if (fresh) moPeers().push(fresh); var cl = RCP.clean(L, q.k, { figure: rcFig(q), id: q.id }); if (cl) q.rc = cl; RCP.held(moPeers() || []); E.changed = true; });
      if (fresh) say("A slider stands under it: its value drives the recipe.");
    }
    function rcThen(q, t) {
      var r = rcAt(q); if (!r || r.t === t) return; var L = rcNow(q).slice(), i = L.indexOf(r), f = RCP.first(r.w, t, q, { ctl: r.ctl, of: r.of, after: r.after, things: t === "show" ? rcShowDef(q) : null, look: t === "look" ? rcLookDef() : "" });
      if (!f) { say(t === "look" ? "This slide has no looks yet: add one in the Looks card." : "There is nothing else on the slide to show or hide."); if (E.panel) E.panel.paint(); return; }
      f.id = r.id; if (r.s) f.s = r.s; if (r.ease) f.ease = r.ease; L[i] = f; rcSet(q, L);
    }
    function rcLookDef() { var l = lkNow(), ids = l ? P.looks.ids(l) : []; return ids[1] || ""; }      // "Goes to look" (step L3): the second look first
    function rcShowDef(q) { var o = (moPeers() || []).filter(function (x) { return x.id !== q.id && trigTo(x); })[0]; return o ? [o.id] : []; }
    function rcMenu(q, from, kind) {
      var r = rcAt(q); if (!r) return; var items;
      if (kind === "w") items = RCP.WHENS.filter(function (w) { return (w !== "value" || !q.tile || ctls().length > 0); }).map(function (w) { return { k: "rc-w-" + w, t: whenW(w, q), ic: RC_IC[w], s: r.w === w ? "✓" : "", fn: function () { rcWhen(q, w); } }; });
      else if (kind === "t") items = RCP.can(q.k, { figure: rcFig(q) }).filter(function (t) { return t !== "look" || !!lkNow(); }).map(function (t) { return { k: "rc-t-" + t, t: RCP.THEN_W[t], ic: RC_IC[t], s: r.t === t ? "✓" : "", fn: function () { rcThen(q, t); } }; });
      else if (kind === "of") items = r.w === "value" ? ctls().map(function (c) { return { k: "rc-of-" + c.id, t: ctlName(c), ic: MO_IC[c.ck], s: r.ctl === c.id ? "✓" : "", fn: function () { rcPut(q, "ctl", c.id); } }; })
        : rcOthers(q, r).map(function (o) { return { k: "rc-of-" + o.q.id + "-" + o.r.id, t: rcLine(o.r) + " (" + rcThingName(o.q) + ")", key: true, ic: RC_IC[o.r.t], s: r.of === o.q.id && r.after === o.r.id ? "✓" : "", fn: function () { rcPut(q, "of", o.q.id + ":" + o.r.id); } }; });
      else items = (moPeers() || []).filter(function (x) { return x.id !== q.id && trigTo(x); }).map(function (x) { return { k: "rc-th-" + x.id, t: rcThingName(x), ic: IC.oshow, s: (r.things || []).indexOf(x.id) >= 0 ? "✓" : "", fn: function () { rcPut(q, "thing", x.id); } }; });
      if (!items.length) return;
      menuAt(items, from, { kind: "rc" + kind });
    }
    function rcGet(q, k) {
      var r = rcAt(q); if (!r) return undefined;
      if (k === "c") return C.ink(r.c, pal());
      if (k === "s") return r.s || RCP.DFLT.s;
      if (k === "ease") return r.ease || "soft";
      if (k === "v") return r.v != null ? r.v : r.t === "count" && rcFig(q) ? MO.reads(q.paras[MO.figAt(q)].t) : undefined;
      return r[k];
    }
    function rcPut(q, k, v, o) {
      o = o || {}; var r = rcAt(q); if (!r) return; var L = rcNow(q).slice(), i = L.indexOf(r), n = JSON.parse(JSON.stringify(r));
      if (k === "c") { moColour(function () { var t = o.cancel ? "" : tokOf(v); if (t) { r.c = t; E.changed = true; } }, o); return; }
      if (k === "ctl") n.ctl = v;
      else if (k === "lk") n.lk = v;
      else if (k === "of") { var pr = String(v).split(":"); n.of = pr[0]; n.after = pr[1]; }
      else if (k === "thing") { var th = (n.things || []).slice(), at = th.indexOf(v); if (at >= 0) th.splice(at, 1); else th.push(v); if (!th.length) { say("A recipe that shows or hides names one thing at least."); return; } n.things = th; }
      else if (k === "do" || k === "pa" || k === "io") n[k] = v;
      else if (k === "ease") { if (v === "spring" || v === "steady") n.ease = v; else delete n.ease; }
      else if (k === "s" || k === "v" || k === "dx" || k === "dy") { if (!isFinite(+v)) return; n[k] = +v; }
      else return;
      L[i] = n;
      moEdit(function () { var c = RCP.clean(L, q.k, { figure: rcFig(q), id: q.id }); if (c) q.rc = c; RCP.held(moPeers() || []); E.changed = true; }, k === "s" || k === "v" || k === "dx" || k === "dy" ? { burst: true, quiet: !!o.live } : undefined);
      if (o.live && E.panel) E.panel.paint();
    }
    function rcDrop(q, i) { var L = (rcNow(q) || []).slice(); if (!L[i]) return; L.splice(i, 1); E.rcOf = q.id; E.rcAt = Math.max(0, i - 1); rcSet(q, L, L.length ? "The recipe is taken out." : "It has no recipe now."); }
    function rcBtn(id, label, menu) {
      return { ctl: "custom", key: "rc." + id, label: label, make: function (ctx, paint) {
        var b = el("button", { type: "button", class: "pn-in ed-trf ed-tof", id: "ed-rc-" + id, "aria-haspopup": "menu" }), nm = el("span", { class: "pn-cv ed-trn" }); b.appendChild(nm); b.appendChild(icon(IC.chev));
        b.addEventListener("click", function () { if (MENU && MENU.from === b) { menuShut(); return; } var x = moOne(); if (x) rcMenu(x, b, menu); });
        paint(function () { var x = moOne(), r = x ? rcAt(x) : null, t = "";
          if (r) t = menu === "w" ? T(whenW(r.w, x)) : menu === "t" ? T(RCP.THEN_W[r.t]) : menu === "of" ? (r.w === "value" ? (moObj(r.ctl) ? ctlName(moObj(r.ctl)) : "") : (function () { var oq = moObj(r.of), orr = oq ? (oq.rc || []).filter(function (y) { return y.id === r.after; })[0] : null; return orr ? rcLine(orr) + " (" + rcThingName(oq) + ")" : ""; })()) : (r.things || []).map(function (id) { var x2 = moObj(id); return x2 ? rcThingName(x2) : ""; }).filter(Boolean).join(", ");
          nm.textContent = t; if (menu === "of" || menu === "th") nm.setAttribute("translate", "no"); else nm.removeAttribute("translate"); b.setAttribute("aria-label", colon(T(label), t)); });
        return b;
      } };
    }
    function rcWhenIs() { var a = [].slice.call(arguments); return function () { var x = moOne(), r = x ? rcAt(x) : null; return !!r && a.indexOf(r.w) >= 0; }; }
    function rcThenIs() { var a = [].slice.call(arguments); return function () { var x = moOne(), r = x ? rcAt(x) : null; return !!r && a.indexOf(r.t) >= 0; }; }
    // the card's rows after On click's: a line a recipe (chosen by a click, taken out by its cross), then the recipe chosen
    function rcRows(q) {
      var L = rcNow(q) || [], out = [];
      L.forEach(function (r0, i) {
        // a recipe's line (step PN1, observation 217: it stood as wide as the card): its "when" is the row's name on the left ("Clicked"),
        // its "then" the control on the right ("Glows") with its cross; a screen reader hears "Recipe 1: Clicked · Glows"
        out.push({ ctl: "custom", sub: true, key: "rc.list." + i, label: T(whenS(r0.w, q)) || T("Recipe") + " " + (i + 1), make: function (ctx, paint) {      // `sub`: in a pane that wears the new form, the heading of the recipe's rows (step PN1b)
          var b = el("button", { type: "button", class: "pn-in ed-trf ed-rcl", id: "ed-rc-l" + i, "aria-pressed": "false" }), nm = el("span", { class: "pn-cv ed-trn" }), x = el("button", { type: "button", class: "ib ed-rcx", id: "ed-rc-x" + i, title: T("Take this recipe out"), "aria-label": T("Take this recipe out") }, [icon(IC.x)]);
          b.appendChild(icon(RC_IC[r0.t])); b.appendChild(nm);
          b.addEventListener("click", function () { var q1 = moOne(); if (!q1) return; E.rcOf = q1.id; E.rcAt = i; if (E.panel) E.panel.paint(); });
          x.addEventListener("click", function () { var q1 = moOne(); if (q1) rcDrop(q1, i); });
          paint(function () { var q1 = moOne(), rr = q1 && rcNow(q1) ? rcNow(q1)[i] : null, row = b.closest(".pn-row"), lt = row ? row.querySelector(":scope > .pn-l .pn-lt") : null, wn = rr ? T(whenS(rr.w, q1)) : "";
            nm.textContent = rr ? T(RCP.THEN_W[rr.t]) : ""; if (lt && wn && lt.textContent !== wn) lt.textContent = wn; b.title = rcLine(rr); b.setAttribute("aria-label", colon(T("Recipe") + " " + (i + 1), rcLine(rr))); var on = !!rr && rcIdx(q1) === i; b.classList.toggle("on", on); b.setAttribute("aria-pressed", String(on)); });
          return el("span", { class: "ed-rcrow" }, [b, x]);
        } });
      });
      if (!L.length) return out;
      out.push(rcBtn("w", "When", "w"), rcBtn("of", "Follows", "of"));
      out[out.length - 1].when = rcWhenIs("value", "after");
      out.push(rcBtn("t", "Then", "t"));
      out.push({ ctl: "num", key: "rc.v", label: "Grows to", id: "ed-rc-grow", unit: "%", min: RCP.LIM.grow[0], max: RCP.LIM.grow[1], step: 10, dec: 0, when: rcThenIs("grow") });
      out.push({ ctl: "num", key: "rc.v", label: "Turns by", id: "ed-rc-turn", unit: "°", min: RCP.LIM.turn[0], max: RCP.LIM.turn[1], step: 45, dec: 0, when: rcThenIs("turn") });
      out.push({ ctl: "num", key: "rc.v", label: "Counts to", id: "ed-rc-count", min: 0, max: RCP.LIM.count[1], step: 1, dec: 2, when: rcThenIs("count") });
      out.push({ ctl: "num", key: "rc.v", label: "Times", id: "ed-rc-times", min: 1, max: 12, step: 1, dec: 0, when: rcThenIs("shake", "blink") });
      out.push({ ctl: "colour", key: "rc.c", label: "Colour", id: "ed-rc-c", when: rcThenIs("glow", "colour"), show: function () { var x = moOne(), r = x ? rcAt(x) : null; return r && r.c ? { hex: C.ink(r.c, pal()), words: tokName(r.c) } : {}; },
        theme: function () { var P0 = pal(); return TOKN.slice(0, 7).filter(function (t) { return P0[t[0]]; }).map(function (t) { return [P0[t[0]], t[1]]; }); } });
      out.push({ ctl: "seg", tiles: true, cols: 4, key: "rc.pa", label: "Path", id: "ed-rc-pa", say: false, when: rcThenIs("path"), opts: [["line", "Line", RC_IC.line], ["arc", "Arc", RC_IC.arc], ["wave", "Wave", RC_IC.wave], ["loop", "Loop", RC_IC.loop]] });
      out.push({ ctl: "pair", label: "Goes", keys: ["rc.dx", "rc.dy"], letters: ["→", "↓"], ids: ["dx", "dy"], names: ["Across", "Down"], unit: "in", min: RCP.LIM.d[0], max: RCP.LIM.d[1], step: 0.1, dec: 2, id: "ed-rc-d", when: rcThenIs("path") });
      out.push({ ctl: "seg", key: "rc.io", label: "Fades", id: "ed-rc-io", only: true, say: false, when: rcThenIs("fade"), opts: [["in", "In", IC.oshow], ["out", "Out", IC.shide]] });
      out.push({ ctl: "seg", key: "rc.do", label: "Does", id: "ed-rc-do", only: true, say: false, when: rcThenIs("show"), opts: [["show", "Shows", IC.oshow], ["hide", "Hides", IC.shide]] });
      var th = rcBtn("th", "Things", "th"); th.when = rcThenIs("show"); out.push(th);
      // "Goes to look" (plan step L3): the look the slide moves to, chosen among the slide's looks
      out.push({ ctl: "custom", key: "rc.lk", label: "Look", when: rcThenIs("look"), make: lkPick("ed-rc-lk", "Look", function () { var x = moOne(), r = x ? rcAt(x) : null; return r && r.lk || ""; }, function (id) { var x = moOne(); if (x && id) rcPut(x, "lk", id); }) });
      out.push({ ctl: "slider", key: "rc.s", label: "Lasts", id: "ed-rc-s", min: 0.2, max: 10, step: 0.1, unit: "s", dec: 1, say: false, when: rcWhenIs("click", "in", "drag", "after") });
      out.push({ ctl: "seg", tiles: true, cols: 3, key: "rc.ease", label: "Moves", id: "ed-rc-ease", say: false, opts: [["soft", "Soft", easeIc("soft"), "Soft: gently in and out"], ["spring", "Spring", easeIc("spring"), "Spring: past its end and back"], ["steady", "Steady", easeIc("steady"), "Steady: evenly"]] });
      out.push({ ctl: "button", key: "rc.prev", label: "Preview", id: "ed-rc-prev", icon: IC.play, words: "Play", hint: T(q && q.tile ? "Preview: it plays once, here" : "Preview: this slide as it presents"), act: function () { moPreview(); } });
      return out;
    }
