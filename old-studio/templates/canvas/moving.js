  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: blkDraw, blkFigs, blkFrames, blkLay, blkTones, ctlBuild, linePulse, lookLay, lookUnlay, moLists, mover, PULSE_MS, traceLen, traceOf
  uses model.js: G, isObj, TRAIL
  uses objects.js: geom
  uses slides.js: contrast, hexOf, ink, lum, mix, rgba, whiter
  uses guides.js: DIM, partName
  uses ownforms.js: handFx, ruleHas
  */
  // ---- things that follow a driver (plan step L1; the owner's observations 97 and 141: "an animation is values, never code: a driver,
  // a follower, a mapping"). The rules are the motion engine's (templates/motion.js, PORTAL.motion: pure); this lays their answer on
  // the drawing, as `stepShow` lays a step's. It stands outside the app's marks: a downloaded file plays what the app plays.
  //   moLists(objs)       -> { <chart id>: { months, names, members } }: the lists a live chart's month and lit member pick from, and a
  //                          controller that reads "a chart's months" steps through, asked of the chart's own page (its engine's `about`)
  //   ctlBuild(n, q, s, live), ctlLay(n, q, s): a controller drawn in the slide's own colours (the renderer's `ctlOf` and the mover ask
  //                          them): the Slider a thin track with a round knob and the value's name above; the Dial a ring with a turning
  //                          mark; the Play bar a play button and a line of its values; Chips a row of the slide's chips
  //   mover({ root, host, again, px, tile? }) (`tile` { sel, attr, tint?, look? }: a dashboard's tiles asked as things, plan step OL-3:
  //     found by `sel`, moved inside their own cells, each beginning when first seen; `again(ids)` plays those from their start)
  //     -> a drawing's motion made live, kept across its drawings (`root()`: the drawing as it stands now):
  //     worn(list, { palette }) the things about to be drawn, a live chart as its month and lit member stand now (the rule's `wear`);
  //     paint() what every follower shows now laid on the drawing (its place, size, turn, opacity, colour, text size, its figure), the
  //     controllers where they stand; reset() as the slide comes in (time from its start, controllers where they are kept); has().
  //     It listens on `host` (which stays across drawings): a controller dragged, pressed or stepped by the arrows; the pointer across
  //     the slide and over a thing; a press on a thing that plays. Time runs by the frame only while something moves. With reduced
  //     motion time and the pointer stand finished and nothing glides; the controllers still work. `again()` is asked to draw once
  //     more when a chart's month or lit member changes
  // Recipes, "When … then …" (plan step L2; the owner's observations 97 and 143): the same mover lays what the recipes' rule
  // (templates/recipes.js, PORTAL.recipes: pure) says of each thing over what its driver says: grown, turned, moved along a path or by a
  // drag, faded, shown or hidden, tinted, glowing, drawn, counting. It listens for what the rule waits on: the pointer over a thing (on
  // touch, a finger held on it), a click on it (what its S14c click does still acts), the slide coming in, the pointer across the slide,
  // a controller's value, a thing dragged (it goes along with the pointer and stays where it is let go) and a recipe that ends (the rule
  // starts the one after it). A recipe the pointer or a value drives is given the time since it reached its end (`ended`); the rule says
  // the rest
  function moLists(objs) {
    var out = {}, need = {}, LIVE = G.PORTAL.kpiLive;
    (Array.isArray(objs) ? objs : []).forEach(function (q) {
      if (!isObj(q)) return;
      if (q.k === "ctl" && q.src) need[q.src] = 1;
      if (q.k === "chart" && q.mo && Array.isArray(q.mo.f) && q.mo.f.some(function (f) { return f.p === "month" || f.p === "member"; })) need[q.id] = 1;
    });
    (Array.isArray(objs) ? objs : []).forEach(function (q) {
      if (!isObj(q) || q.k !== "chart" || !need[q.id] || !q.from || !isObj(q.kpi)) return;
      var key = q.from + "|" + JSON.stringify(q.kpi), e = typeof G.PORTAL.farWake === "function" ? G.PORTAL.farWake(q.from) : LIVE && LIVE.eng ? LIVE.eng[q.from] : null;
      if (moLists.c && moLists.c[q.id] && moLists.c[q.id].key === key) { out[q.id] = moLists.c[q.id].v; return; }
      if (!e || typeof e.about !== "function") return;
      try {
        var A = e.about({ id: q.id, kpi: q.kpi }, false), months = (A.months || []).slice(0, 60);
        var v = { months: months, names: months.map(function (m) { return typeof A.monthName === "function" ? String(A.monthName(m)) : String(m); }), members: (A.members || []).map(function (m) { return String(m[0]); }) };
        out[q.id] = v; if (months.length) { moLists.c = moLists.c || {}; moLists.c[q.id] = { key: key, v: v }; }
      } catch (x) {}
    });
    return out;
  }
  function ctlBuild(n, q, s, live) {
    var D = n.ownerDocument || G.document, ck = q.ck, SV = "http://www.w3.org/2000/svg";
    function mk(tag, cls, text) { var e = D.createElement(tag); if (cls) e.className = cls; if (text != null) { e.textContent = text; e.setAttribute("translate", "no"); } return e; }
    function knob(e) { if (!live) return e; e.tabIndex = 0; e.setAttribute("role", "slider"); e.setAttribute("aria-label", q.nm || "Controller"); e.setAttribute("aria-valuemin", String(s.n ? 0 : q.lo)); e.setAttribute("aria-valuemax", String(s.n ? s.n - 1 : q.hi)); return e; }
    n.textContent = "";
    var lab = mk("span", "cv-ml"); if (q.nm) lab.appendChild(mk("b", "", q.nm)); lab.appendChild(mk("span", "cv-mv", ""));
    function svg(d) { var v = D.createElementNS(SV, "svg"), pa = D.createElementNS(SV, "path"); v.setAttribute("viewBox", "0 0 24 24"); v.setAttribute("aria-hidden", "true"); pa.setAttribute("d", d); v.appendChild(pa); return v; }
    if (ck === "range") {                                               // a range (plan step CT3): two handles on one track, the window between them lit
      n.appendChild(lab); var rr = mk("span", "cv-mrw"), rt = mk("span", "cv-mt cv-mrg"); rt.appendChild(mk("i", "cv-mf"));
      [1, 2].forEach(function (h) { var kh = mk("i", "cv-mk"); kh.setAttribute("data-h", String(h)); if (live) { knob(kh); kh.setAttribute("aria-label", (q.nm ? q.nm + " " : "") + (h === 1 ? "from" : "to")); } rt.appendChild(kh); });
      rr.appendChild(rt); n.appendChild(rr);
    } else if (ck === "drop") {                                         // a dropdown (CT3): the choice and its arrow; pressed, the one menu (.mn) opens under it
      var dd = mk(live ? "button" : "span", "cv-chip cv-mdd"); if (live) { dd.type = "button"; dd.setAttribute("aria-haspopup", "listbox"); dd.setAttribute("aria-expanded", "false"); if (q.nm) dd.setAttribute("aria-label", q.nm); }
      if (q.nm) dd.appendChild(mk("b", "", q.nm)); dd.appendChild(mk("span", "cv-mv", "")); var cv0 = svg("M7 10l5 5 5-5"); cv0.setAttribute("class", "cv-mdv"); dd.appendChild(cv0); n.appendChild(dd);
    } else if (ck === "list") {                                         // a list (CT3): the same choices always open, for a wide place
      if (q.nm) n.appendChild(mk("b", "cv-mlh", q.nm));
      var lw = mk("span", "cv-mli"); if (live) lw.setAttribute("role", "listbox");
      s.labels.forEach(function (w, i) { var c = mk(live ? "button" : "span", "cv-chip cv-mch cv-mlr", String(w)); c.setAttribute("data-i", String(i)); if (live) { c.type = "button"; c.setAttribute("aria-pressed", "false"); } lw.appendChild(c); });
      n.appendChild(lw);
    } else if (ck === "pad") {                                          // a pad (CT6): one point dragged; across one value, up the other, each axis named, both values beside
      var pw = mk("span", "cv-mpw"), pd = mk("span", "cv-mpd"), pv = mk("span", "cv-mpv");
      pd.appendChild(mk("i", "cv-mpg")); pd.appendChild(mk("i", "cv-mpt")); pd.appendChild(mk("span", "cv-max", q.nx || "Across")); pd.appendChild(mk("span", "cv-may", q.ny || "Up"));
      if (live) { knob(pd); pd.setAttribute("aria-label", (q.nm ? q.nm + ": " : "") + (q.nx || "Across") + ", " + (q.ny || "Up")); pd.removeAttribute("aria-valuemin"); pd.removeAttribute("aria-valuemax"); }
      if (q.nm) pv.appendChild(mk("b", "", q.nm));
      [["cv-mva", q.nx || "Across"], ["cv-mvb", q.ny || "Up"]].forEach(function (x) { var r9 = mk("span", "cv-mvr"); r9.appendChild(mk("span", "", x[1])); r9.appendChild(mk("span", "cv-mv " + x[0], "")); pv.appendChild(r9); });
      pw.appendChild(pd); pw.appendChild(pv); n.appendChild(pw);
    } else if (ck === "stepper") {                                             // a stepper (plan step CT2): − its figure +, one at a time
      var sr = mk("span", "cv-mc cv-mst");
      [["-1", "−", "Fewer"], ["0", "", ""], ["1", "+", "More"]].forEach(function (x) {
        if (x[0] === "0") { var mid = mk("span", "cv-msv"); if (q.nm) mid.appendChild(mk("b", "", q.nm + " ")); mid.appendChild(mk("span", "cv-mv", "")); sr.appendChild(mid); return; }
        var b9 = mk(live ? "button" : "span", "cv-chip cv-mch", x[1]); b9.setAttribute("data-step", x[0]); if (live) { b9.type = "button"; b9.setAttribute("aria-label", x[2]); } sr.appendChild(b9); });
      n.appendChild(sr);
    } else if (ck === "chips" || ck === "switch") {                     // a Compare switch (plan step CT2): two words, one of them on
      var row = mk("span", ck === "switch" ? "cv-mc cv-msw" : "cv-mc");
      s.labels.forEach(function (w, i) { var c = mk(live ? "button" : "span", "cv-chip cv-mch", String(w)); c.setAttribute("data-i", String(i)); if (live) { c.type = "button"; c.setAttribute("aria-pressed", "false"); } row.appendChild(c); });
      n.appendChild(row);
    } else if (ck === "dial" || ck === "knob") {                       // a knob (CT6) is a dial with its named stops marked round it
      var d = knob(mk("span", ck === "knob" ? "cv-md cv-mkn" : "cv-md")); d.appendChild(mk("i", "cv-mm"));
      if (ck === "knob") s.labels.forEach(function (w, i) { var t = mk("i", "cv-mks"); t.setAttribute("data-i", String(i)); t.style.setProperty("--mo-s", String(s.n > 1 ? i / (s.n - 1) : 0)); d.appendChild(t); });
      d.appendChild(lab); n.appendChild(d);
    } else {
      n.appendChild(lab);
      var rw = mk("span", "cv-mrw"), tr = knob(mk("span", "cv-mt"));
      if (ck === "play") {
        var pb = mk(live ? "button" : "span", "cv-mp"), sv = D.createElementNS(SV, "svg"), pa = D.createElementNS(SV, "path");
        if (live) { pb.type = "button"; pb.setAttribute("aria-pressed", "false"); pb.setAttribute("aria-label", "Play"); }
        sv.setAttribute("viewBox", "0 0 24 24"); sv.setAttribute("aria-hidden", "true"); pa.setAttribute("d", "M8 5.5v13l10.5-6.5z"); sv.appendChild(pa); pb.appendChild(sv); rw.appendChild(pb);
      }
      tr.appendChild(mk("i", "cv-mf")); tr.appendChild(mk("i", "cv-mk")); rw.appendChild(tr); n.appendChild(rw);
      if (ck === "play" && s.n) {                                     // a line of its values under the track: every one while they fit, else a few evenly
        var em = q.h * 0.2, wide = s.labels.reduce(function (a, w) { return Math.max(a, String(w).length); }, 1), fit = Math.max(2, Math.floor((q.w - 3.8 * em) / (em * 0.78 * (wide * 0.6 + 0.9)))), ln = mk("span", "cv-mls"), by = Math.max(1, Math.ceil(s.n / fit));
        s.labels.forEach(function (w, i) { if (i !== s.n - 1 && (i % by || s.n - 1 - i < by * 0.7)) return; var t = mk("span", "", String(w)); t.setAttribute("data-i", String(i)); t.style.left = (s.n > 1 ? i / (s.n - 1) * 100 : 0) + "%"; ln.appendChild(t); });
        n.appendChild(ln);
      }
    }
    n._moN = s.n + "|" + s.labels.join("\u0001");
    ctlLay(n, q, s);
  }
  function ctlLay(n, q, s) {
    var r4 = function (v) { return String(Math.round(v * 10000) / 10000); };
    n.style.setProperty("--mo-k", r4(s.k)); n.setAttribute("data-at", s.n ? (s.two ? s.i + "," + s.i2 : String(s.i)) : s.label);
    if (s.two) { n.style.setProperty("--mo-k2", r4(s.k2)); n.style.setProperty("--mo-a", r4(Math.min(s.k, s.k2))); n.style.setProperty("--mo-b", r4(Math.max(s.k, s.k2))); }      // a range's window, a pad's point (plan steps CT3, CT6)
    var v = n.querySelector(".cv-mv:not(.cv-mva):not(.cv-mvb)"); if (v && v.textContent !== s.label) v.textContent = s.label;
    if (q.ck === "pad") { var va = n.querySelector(".cv-mva"), vb = n.querySelector(".cv-mvb"); if (va) va.textContent = s.la; if (vb) vb.textContent = s.lb; }
    if (q.ck === "range") Array.prototype.forEach.call(n.querySelectorAll('.cv-mk[role="slider"]'), function (h) { var two = h.getAttribute("data-h") === "2", i = two ? s.i2 : s.i; h.setAttribute("aria-valuenow", s.n ? String(i) : two ? s.l2 : s.l1); h.setAttribute("aria-valuetext", s.n ? String(s.labels[i]) : two ? s.l2 : s.l1); });
    Array.prototype.forEach.call(n.querySelectorAll(".cv-mks"), function (t) { t.classList.toggle("on", +t.getAttribute("data-i") === s.i); });
    Array.prototype.forEach.call(n.querySelectorAll(".cv-mch[data-i], .cv-mls > span"), function (c) { var on = +c.getAttribute("data-i") === s.i; c.classList.toggle("on", on); if (c.tagName === "BUTTON") c.setAttribute("aria-pressed", String(on)); });
    var k = q.ck === "range" ? null : n.querySelector('[role="slider"]'); if (k) { k.setAttribute("aria-valuenow", s.n ? String(s.i) : q.ck === "pad" ? s.la : s.label); k.setAttribute("aria-valuetext", s.label); }
  }
  // ---- looks (plan step L3; the owner's observations 97 and 145): the same things arranged more than once, the app moving between
  // them. The rules are the looks' own (templates/looks.js, PORTAL.looks: pure, on L1's easing and colour rule); this lays their answer
  // on the drawing. The drawing stands in one look (the mover's `at`: the look last arrived at); on the way to another, each thing is
  // moved, sized, turned, faded, tinted and its words sized from where it was drawn, and once arrived the slide is drawn again in that
  // look, crisp. A thing hidden in the look drawn but shown in another is drawn too, at no opacity, so it can fade in.
  //   lookLay(root, list, V, px, palette, tile?): `list` the things as drawn, `V` { id: values } what each shows now (PORTAL.looks.between)
  //     tile { sel, attr, at(id, v) -> { own, A, B } }: a dashboard's tiles (step AF-G, the audit's row 24: the in-between laid by this one
  //     rule on both surfaces): a tile stays where its grid laid it and is shifted and sized from there (`A` its box as laid, `B` the box
  //     its look gives now, in pixels; none: its opacity alone), its opacity what is left of its own thing's (`own`) on the way;
  //     -> how many tiles it laid. lookUnlay(root, tile) takes it all off again
  // a thing's opacity as it follows, under what its step says of it (`stepShow` keeps what the drawing left as `_st0`); `abs`: its own
  // opacity as its look says it now (0 to 1), in the place of the one it was drawn with
  function moFade(n, op, abs) {
    if (!n._st0) n._st0 = { o: n.style.opacity, f: n.style.filter, p: n.style.pointerEvents, h: n.getAttribute("aria-hidden") };
    if (n._mo0 === undefined) n._mo0 = n._st0.o;
    var base = (abs != null ? abs : n._mo0 === "" ? 1 : +n._mo0 || 0) * op / 100, way = n.getAttribute("data-st"); n._st0.o = String(Math.round(base * 1000) / 1000);
    n.style.opacity = way === "hide" ? "0" : String(Math.round(base * (way === "dim" ? DIM : way === "faint" ? TRAIL : 1) * 1000) / 1000);
  }
  function moTint(n, q, c) {
    if (q.k === "shape") {
      if (!n._moF) { var ms = Array.prototype.filter.call(n.querySelectorAll("path,ellipse,rect,circle,polygon"), function (m) { return !m.closest("defs,clipPath,mask"); }), fl = ms.filter(function (m) { var v = m.getAttribute("fill"); return v && v !== "none"; }); n._moF = fl.length ? fl : ms; }
      n._moF.forEach(function (m) { m.setAttribute("fill", c); });
    } else {
      if (!n._moC) n._moC = [n].concat(Array.prototype.filter.call(n.querySelectorAll("*"), function (x) { return x.style && x.style.color; }));
      n._moC.forEach(function (x) { x.style.color = c; });
    }
  }
  function moSize(n, pt, px) {
    if (!n._moS) { n._moS = Array.prototype.filter.call(n.querySelectorAll("*"), function (x) { return x.style && /px$/.test(x.style.fontSize || ""); }).map(function (x) { return [x, parseFloat(x.style.fontSize)]; }); if (/px$/.test(n.style.fontSize || "")) n._moS.unshift([n, parseFloat(n.style.fontSize)]); }
    if (!n._moS.length) return;
    var k = pt * px / 72 / n._moS[0][1]; n._moS.forEach(function (x) { x[0].style.fontSize = Math.round(x[1] * k * 100) / 100 + "px"; });
  }
  function lookTiles(root, V, T) {
    var laid = 0;
    Array.prototype.forEach.call(root.querySelectorAll(T.sel), function (n) {
      var id = n.getAttribute(T.attr), v = V[id]; if (!v) return;
      var g = (typeof T.at === "function" ? T.at(id, v) : null) || {}, own = typeof g.own === "number" ? g.own : 100, k = v.hide ? 0 : typeof v.op === "number" && own > 0 ? Math.min(1, Math.max(0, v.op / own)) : 1;      // a tile's own thing draws its own opacity: only what is left of it on the way is laid on the tile
      n._lkOn = 1; laid++;
      n.style.opacity = k < 0.999 ? String(Math.round(k * 1000) / 1000) : "";
      var A = g.A, B = g.B; if (!A || !B) return;
      var dx = B.x - A.x, dy = B.y - A.y, sx = A.w > 0 ? B.w / A.w : 1, sy = A.h > 0 ? B.h / A.h : 1;
      var moved = Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5, sized = Math.abs(B.w - A.w) > 0.5 || Math.abs(B.h - A.h) > 0.5;
      // a shift and a scale from where the grid laid it: the grid's rows and the tiles beside it never move with it
      n.style.transformOrigin = moved || sized ? "0 0" : "";
      n.style.transform = moved || sized ? "translate(" + Math.round(dx * 10) / 10 + "px," + Math.round(dy * 10) / 10 + "px)" + (sized ? " scale(" + Math.round(sx * 1000) / 1000 + "," + Math.round(sy * 1000) / 1000 + ")" : "") : "";
      n.style.zIndex = moved || sized ? "2" : "";
    });
    return laid;
  }
  function lookUnlay(root, T) {
    if (!root || !isObj(T)) return;
    Array.prototype.forEach.call(root.querySelectorAll(T.sel), function (n) { if (!n._lkOn) return; n._lkOn = 0; n.style.transform = ""; n.style.transformOrigin = ""; n.style.opacity = ""; n.style.zIndex = ""; });
  }
  function lookLay(root, list, V, px, pal, T) {
    if (root && V && isObj(T) && typeof T.sel === "string") return lookTiles(root, V, T);
    var LK = G.PORTAL.looks; if (!LK || !root || !V) return;
    var by = {}; Array.prototype.forEach.call(root.querySelectorAll(".cv-o[data-cv], [data-cv-back]"), function (n) { var id = n.getAttribute("data-cv") || n.getAttribute("data-cv-back"); (by[id] = by[id] || []).push(n); });
    (Array.isArray(list) ? list : []).forEach(function (q) {
      var v = isObj(q) ? V[q.id] : null, ns = v ? by[q.id] : null; if (!ns) return;
      var d = LK.vals(q), a = v.hide ? 0 : (v.op != null ? v.op : 100) / 100, moved = ["x", "y", "w", "h", "rot", "c", "pt"].some(function (p) { return v[p] !== undefined && d[p] !== undefined && v[p] !== d[p]; }) || a !== (d.hide ? 0 : (d.op != null ? d.op : 100) / 100);
      ns.forEach(function (n) {
        if (!moved && !n._lk) return;
        var s = n.style, box = n.hasAttribute("data-cv-back") || n.classList.contains("cv-o"), w = v.w != null ? v.w : d.w, h = v.h != null ? v.h : d.h, sx = 1, sy = 1;
        n.classList.add("cv-mo");
        if (box) {
          if (q.k === "text") { s.left = v.x * px + "px"; s.top = v.y * px + "px"; s.width = w * px + "px"; s.height = h * px + "px"; }      // words flow in their box as it grows: never stretched
          else { sx = d.w > 0 ? w / d.w : 1; sy = d.h > 0 ? h / d.h : 1; s.left = (v.x + (w - d.w) / 2) * px + "px"; s.top = (v.y + (h - d.h) / 2) * px + "px"; s.scale = sx === 1 && sy === 1 ? "" : Math.round(sx * 10000) / 10000 + " " + Math.round(sy * 10000) / 10000; }
          if (v.rot != null) s.rotate = v.rot ? Math.round(v.rot * 10) / 10 + "deg" : "";
          moFade(n, 100, a); s.pointerEvents = a < 0.01 ? "none" : n._st0 ? n._st0.p : "";
        }
        n._lk = { sx: sx, sy: sy, rot: v.rot || 0, a: a };
        if (!n.classList.contains("cv-o")) return;
        if (v.c && (v.c !== d.c || n._lkC)) { var hx = /^#/.test(v.c) ? v.c : (pal || {})[v.c]; if (hx) { moTint(n, q, hx); n._lkC = 1; } }
        if (v.pt != null && (v.pt !== d.pt || n._lkP)) { moSize(n, v.pt, px); n._lkP = 1; }
      });
    });
  }
  // ---- living blocks (plan step L4; the owner's observation 97): racing bars, a flow, a counting figure and gauge, before and after,
  // a timeline that plays, a map that breathes. The rules are the blocks' own (templates/blocks.js, PORTAL.blocks: pure, on L1's
  // easing and counting rule); this only fetches a block's figures and lays the rule's marks on the drawing, in the slide's own colours.
  //   blkFigs(q, lenses)   a block's figures now, asked of its page's engine as a chart on a slide asks (`figs`: every line of the page
  //                        under the description's own filters and the clicks of the view it stands in); where the page is not at
  //                        hand, the figures it keeps (`fg`), else the sample's
  //   blkDraw(n, q, F, C)  the block's drawing made in its box (the renderer's `blkOf`): C its colours read against the slide's theme
  //   blkLay(n, q, t)      the marks of the moment `t` ({ k, ms, at }) laid on it: made once, then only moved (the mover asks it by the frame)
  //   blkTones(P, dark, own) a block's colours read against the slide's theme: its marks in its own colour (the theme's brand where it
  //                        says none), its words in the theme's dark (white on a dark ground), a soft track, the ground
  var BLK_N = 0;
  function blkTones(P, dark, own) {
    P = P || {}; var tx = dark ? "#FFFFFF" : P.dark || P.ink || "", c1 = ink(own, P) || ink("brand", P) || tx;
    return { brand: c1 || "currentColor", text: tx || "currentColor", mute: dark ? rgba("#FFFFFF", 0.66) : P.grey || tx || "currentColor", track: tx ? rgba(tx, 0.12) : "currentColor", ground: dark ? P.dark || P.deep || "currentColor" : P.white || "#FFFFFF", white: "#FFFFFF", pal: P, dark: dark ? 1 : 0, own: own || "" };      // `pal`: the theme's own colours, for a member's colour by its name and the rule's good and bad (plan step LO1)
  }
  // the colour a block's word is written in: its own wherever it can be read (4.5 to one; a large word, 24 and more or bold from 19 on in the block's own size, 3 to
  // one), so only a word nobody could read turns (step BK1, point F121; decision 6148). White on a mark too light for it: the theme's darkest, darker still where
  // that needs it. A colour of the theme's (good, bad, the brand): as much lighter or darker as it needs. No colour is typed here: each is a shade of the theme's.
  // One a person chose (the block's own colour, a member's) is never changed
  function blkInk(m, col, C, q) {
    var c = col(m.c), P = C.pal || {}, g = hexOf(C.ground) || "#FFFFFF"; if (!/^#[0-9a-f]{6}$/i.test(c)) return c;
    if (m.on) { var tk = m.on === "track", at = hexOf(tk ? C.text : col(m.on)); if (!at) return c; if (tk || m.oo) at = mix(at, g, (tk ? 0.12 : 1) * (m.oo || 1)); g = at; }
    if ((!C.dark && !m.on) || (m.c === "white" && !m.on) || m.c === "text" || m.c === "ground" || String(m.c).charAt(0) === "#" || (m.c === "brand" && C.own)) return c;
    var need = m.z >= 24 || (m.b && m.z >= 19) ? 3 : 4.5; if (contrast(c, g) >= need) return c;
    if (q.mc && Object.keys(q.mc).some(function (k) { return q.mc[k] === m.c; })) return c;
    var d = [P.dark, P.ink, P.deep].map(hexOf).filter(Boolean).sort(function (a, b) { return lum(a) - lum(b); })[0] || c, up = contrast("#FFFFFF", g) >= contrast(blacker(d, 1), g), x = m.c === "white" && !up ? d : c;
    if (m.c === "white" && up) return c;
    for (var s = 0; s <= 1.001; s += 0.05) { var y = up ? whiter(x, Math.min(1, s)) : blacker(x, Math.min(1, s)); if (contrast(y, g) >= need) return y; } return y;
  }
  function blacker(hex, share) { var v = parseInt(hex.slice(1), 16), o = "#"; [16, 8, 0].forEach(function (s) { var k = Math.round((v >> s & 255) * (1 - share)); o += (k < 16 ? "0" : "") + k.toString(16); }); return o.toUpperCase(); }
  function blkWord(v) { var S = G.PORTAL.shell; try { return S && S.lang && S.lang.t ? String(S.lang.t(String(v))) : String(v); } catch (x) { return String(v); } }
  function blkFrames() { var S = G.PORTAL.shell, R = G.PORTAL.register, l = "en"; try { l = S && S.lang && S.lang.now ? S.lang.now() : "en"; } catch (x) { l = "en"; } return R && R.reg && R.reg.frames && R.reg.frames[l] ? R.reg.frames[l] : null; }
  // ---- blocks that listen, and a block's Compare switch (plan step LO2; the owner's observation 163: "a member pointed at in one lights
  // in all"; "a compare switch on any block"). One listener for the page: pointing at a mark that says its member (`data-mb`: a living
  // block's, a chart's) lights that member in every drawing of the same slide or dashboard and leaves the others faint, until the pointer
  // leaves; nothing is kept and no click is taken (a click on a block still chooses its tile, a chart's mark still filters). A press on a
  // block's switch (`data-hit` "cmp0" | "cmp1") turns it for the moment where the block is read or presented, never on the editing screen
  var HEAR = null, HEAR_FAINT = 0.28, CMP_SIDE = {};                    // CMP_SIDE: the side a slide's block was turned to, by its id, for the moment (a tile's is its dashboard's: `q.cmpNow`)
  function hearOff() { if (!HEAR) return; HEAR.list.forEach(function (m) { m.style.opacity = m._hr0 || ""; delete m._hr0; m.removeAttribute("data-hear"); }); HEAR = null; }
  function hearOn(el) {
    var nm = partName(el.getAttribute("data-mb")); if (!nm) return; if (HEAR && HEAR.nm === nm && HEAR.el === el) return; hearOff();
    var rt = el.getRootNode ? el.getRootNode() : null, scope = rt && rt.host ? rt : (el.closest && el.closest(".cv, .ed-stage, main")) || G.document.body, all = Array.prototype.slice.call(scope.querySelectorAll("[data-mb]"));
    if (!all.some(function (m) { return m !== el && partName(m.getAttribute("data-mb")) === nm; })) return;
    all.forEach(function (m) { var lit = partName(m.getAttribute("data-mb")) === nm; m._hr0 = m.style.opacity; if (!lit) m.style.opacity = String(HEAR_FAINT); m.setAttribute("data-hear", lit ? "lit" : "faint"); });
    HEAR = { nm: nm, el: el, list: all };
  }
  function hearAt(e) { var p = e.composedPath ? e.composedPath() : [e.target]; for (var i = 0; i < p.length && i < 6; i++) if (p[i] && p[i].getAttribute && p[i].hasAttribute && p[i].hasAttribute("data-mb")) return p[i]; return null; }
  if (G.document && G.document.addEventListener && !G.__cvHear) { G.__cvHear = 1;
    G.document.addEventListener("pointerover", function (e) { if (e.pointerType === "touch") return; var m = hearAt(e); if (m) hearOn(m); else hearOff(); }, true);
    G.document.addEventListener("pointerdown", function () { hearOff(); }, true);
    G.document.addEventListener("click", function (e) {
      var p = e.composedPath ? e.composedPath() : [e.target], h = p[0] && p[0].getAttribute ? p[0].getAttribute("data-hit") : "", m = /^cmp([01])$/.exec(h || ""); if (!m || G.document.getElementById("ed-bar")) return;
      var n = p[0].closest ? p[0].closest(".cv-blk") : null; if (!n || !n._blk || !n._blk.q) return;
      n._blkCmp = +m[1]; var q9 = n._blk.q; if (q9.id && q9.id !== "otile000") CMP_SIDE[q9.id] = n._blkCmp;
      for (var up = n, i9 = 0; up && i9 < 8; up = up.parentNode, i9++) if (typeof up._bkCmpSet === "function") { up._bkCmpSet(n._blkCmp); break; }      // a tile's block: its dashboard keeps the side for the moment
      blkLay(n, q9, n._blkT0 || { k: 1 }); e.stopPropagation(); e.preventDefault();
    }, true);
  }
  function blkFigs(q, lenses) {
    var BL = G.PORTAL.blocks, F = null; if (!BL || !isObj(q)) return null;
    if (q.from && isObj(q.kpi)) {
      var e = typeof G.PORTAL.farWake === "function" ? G.PORTAL.farWake(q.from) : null;
      if (e && typeof e.figs === "function") { var L = null; try { if (lenses && e.lens) L = lenses[q.from] || (lenses[q.from] = e.lens()); F = BL.figs(e.figs({ id: q.id, kpi: q.kpi, mx: q.mx }, L)); } catch (x) { F = null; } }
    }
    return F || q.fg || BL.sample(q.bk);
  }
  function blkLand() {
    var L = G.PORTAL.land ? G.PORTAL.land() : null; return L ? L.land : "";      // the engine's one land; in a downloaded file the file's own
  }
  function blkDraw(n, q, F, C) {
    var D = n.ownerDocument || G.document, SV = "http://www.w3.org/2000/svg", BL = G.PORTAL.blocks; if (!BL) return;
    var svg = D.createElementNS(SV, "svg"), W = Math.round(q.w * 100), H = Math.round(q.h * 100);
    svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("class", "cv-bks"); svg.setAttribute("aria-hidden", "true"); svg.setAttribute("preserveAspectRatio", "none");
    n.textContent = ""; n.appendChild(svg); n.classList.add("cv-blk"); n.setAttribute("data-bk", q.bk); n.setAttribute("role", "img"); n.setAttribute("translate", "no");
    n._blk = { F: F, C: C, svg: svg, by: {}, cl: {}, uid: "bk" + (++BLK_N) };
    blkLay(n, q, { k: 1, at: q.bk === "wipe" ? 0.5 : 1 });
  }
  function blkLay(n, q, t) {
    var B = n._blk, BL = G.PORTAL.blocks; if (!B || !BL) return;
    if (n._blkTl) q = Object.assign({}, q, { name: n._blkTl });      // (the renderer's `blkOf`: a title the app made, as it reads now)
    n._blkT0 = t; if (q.cmp || q.sy) { var t9 = {}; Object.keys(t || {}).forEach(function (k9) { t9[k9] = t[k9]; }); if (q.cmp && t9.cmp == null) { var sd9 = n._blkCmp != null ? n._blkCmp : q.cmpNow != null ? q.cmpNow : CMP_SIDE[q.id]; if (sd9 != null) t9.cmp = sd9; } if (q.sy) t9.fr = blkFrames(); t = t9; }      // LO2: the side its switch was turned to (for the moment), its sentence's frames in the language in use
    var D = n.ownerDocument || G.document, SV = "http://www.w3.org/2000/svg", ms = BL.marks(q, B.F, t), seen = {}, C = B.C || {}, tops = []; B.flip = null; B.q = q;
    function col(c) { return typeof c === "string" && c.charAt(0) === "#" ? c : (c !== "pal" && typeof C[c] === "string" && C[c]) || (C.pal && ink(c, C.pal)) || C.text || "currentColor"; }
    function set(e, k, v) { v = String(v); if (e.getAttribute(k) !== v) e.setAttribute(k, v); }
    function host(m) {
      if (!m.g) return B.svg;
      var c = B.cl[m.g]; if (!c) { var cp = D.createElementNS(SV, "clipPath"), r = D.createElementNS(SV, "rect"), g = D.createElementNS(SV, "g"); cp.setAttribute("id", B.uid + m.g); cp.appendChild(r); g.setAttribute("clip-path", "url(#" + B.uid + m.g + ")"); B.svg.insertBefore(cp, B.svg.firstChild); B.svg.appendChild(g); c = B.cl[m.g] = { r: r, g: g }; }
      return c.g;
    }
    function icon(e, m) {                                               // an icon of the one picker (step L5): its own shapes, at its size; `cw` fills it so far across
      var I = G.PORTAL.icons, dn = I && I.drawn ? I.drawn(m.nm) : [], key = m.nm + "|" + dn.length;
      if (e._ic !== key) { e.textContent = ""; e._ic = key;
        if (!dn.length && I && I.ready && !B.wait) { B.wait = 1; I.ready().then(function () { B.wait = 0; if (n._blkT && n.isConnected) blkLay(n, q, n._blkT); }, function () { B.wait = 0; }); }
        (dn.length ? dn : [{ d: "M12 4a4 4 0 1 0 0 8a4 4 0 1 0 0-8z", fill: false }, { d: "M4 21a8 7 0 0 1 16 0", fill: false }]).forEach(function (x) { var p = D.createElementNS(SV, "path"); p.setAttribute("d", x.d); p.setAttribute("stroke-linecap", "round"); p.setAttribute("stroke-linejoin", "round"); if (x.fill) p.setAttribute("data-f", "1"); e.appendChild(p); });
        var solid = !!(I && I.filled && I.filled(m.nm)); e._solid = solid; }
      var sc = Math.round(m.s / 24 * 10000) / 10000, c = col(m.c);
      set(e, "transform", "translate(" + m.x + " " + m.y + ") scale(" + sc + ")");
      Array.prototype.forEach.call(e.childNodes, function (p) { var f = e._solid || p.getAttribute("data-f"); set(p, "fill", f ? c : "none"); set(p, "stroke", f ? "none" : c); set(p, "stroke-width", 2); });
      if (m.cw != null && m.cw < 1) { var cid = B.uid + "c" + m.i, cp = e._cp; if (!cp) { cp = e._cp = D.createElementNS(SV, "clipPath"); cp.setAttribute("id", cid); cp.setAttribute("clipPathUnits", "userSpaceOnUse"); cp.appendChild(D.createElementNS(SV, "rect")); B.svg.insertBefore(cp, B.svg.firstChild); e.setAttribute("clip-path", "url(#" + cid + ")"); }
        var r = cp.firstChild; set(r, "x", 0); set(r, "y", 0); set(r, "width", Math.max(0, 24 * m.cw)); set(r, "height", 24); }
      else if (e._cp) { e._cp.remove(); e._cp = null; e.removeAttribute("clip-path"); }
    }
    n._blkT = t;
    ms.forEach(function (m) {
      if (m.t === "clip") { host({ g: m.i }); var cr = B.cl[m.i].r; set(cr, "x", m.x); set(cr, "y", m.y); set(cr, "width", Math.max(0, m.w)); set(cr, "height", Math.max(0, m.h)); return; }
      var key = m.t + ":" + m.i, e = B.by[key]; seen[key] = 1;
      if (!e) {
        if (m.t === "flip") { B.by[key] = e = D.createElementNS(SV, "g"); e._flip = 1; }
        else e = B.by[key] = D.createElementNS(SV, m.t === "rect" ? "rect" : m.t === "dot" ? "circle" : m.t === "text" ? "text" : m.t === "icon" ? "g" : m.t === "pic" ? "image" : "path");
        if (m.t === "pic") { e.setAttribute("preserveAspectRatio", "xMidYMid slice"); e.setAttribute("class", "cv-bkp"); }
        if (m.t === "text") e.setAttribute("dominant-baseline", "central");
        if (m.t === "path") { e.setAttribute("fill", "none"); if (m.cap) e.setAttribute("stroke-linecap", "round"); if (m.dash) e.setAttribute("stroke-dasharray", "3 3"); }
        if (m.t === "land") { e.setAttribute("d", blkLand()); e.setAttribute("class", "cv-bkl"); }
        if (m.grab) e.setAttribute("class", "cv-bkg");
        var h = host(m), front = m.t === "text" || m.i === "dl" || m.i === "dh" || m.i === "dc" || m.top || m.note || m.stamp || m.t === "pic"; if (m.t === "flip") { /* a card turned: nothing of its own is drawn */ } else if (front || m.t === "dot") h.appendChild(e); else h.insertBefore(e, h.querySelector("circle, text, image"));
      }
      if (m.t === "flip") { B.flip = m.k; return; }
      if (m.mb != null) { var mbn = partName(m.mb); if (mbn && e.getAttribute("data-mb") !== mbn) e.setAttribute("data-mb", mbn); }      // a mark says its member (plan step ST2: a step points at it)
      if (m.top) tops.push(e);
      if (m.hit) { if (e.getAttribute("data-hit") !== m.hit) { e.setAttribute("data-hit", m.hit); e.style.cursor = "pointer"; } } else if (e.hasAttribute("data-hit")) { e.removeAttribute("data-hit"); e.style.cursor = ""; }      // a mark that takes a press (plan step LO2: a block's Compare switch)
      if (m.t === "rect") { set(e, "x", m.x); set(e, "y", m.y); set(e, "width", Math.max(0, m.w)); set(e, "height", Math.max(0, m.h)); set(e, "rx", m.r ? Math.min(m.r, m.w / 2, m.h / 2) : 0); set(e, "fill", m.ol ? "none" : col(m.c)); if (m.ol || m.s) { set(e, "stroke", col(m.ol ? m.c : m.s)); set(e, "stroke-width", m.sw || 1); } else if (e.hasAttribute("stroke")) e.removeAttribute("stroke"); }
      else if (m.t === "dot") { set(e, "cx", m.x); set(e, "cy", m.y); set(e, "r", Math.max(0, m.r)); set(e, "fill", m.ol ? "none" : col(m.c)); if (m.ol || m.s) { set(e, "stroke", col(m.ol ? m.c : m.s)); set(e, "stroke-width", m.sw || 1); } else if (e.hasAttribute("stroke")) e.removeAttribute("stroke"); }
      else if (m.t === "pic") { set(e, "x", m.x); set(e, "y", m.y); set(e, "width", m.s); set(e, "height", m.s); if (e._src !== m.src) { e._src = m.src; e.setAttribute("href", m.src); } }
      else if (m.t === "text") { set(e, "text-anchor", m.a === "m" ? "middle" : m.a === "r" ? "end" : "start"); set(e, "x", m.x); set(e, "y", m.y); set(e, "font-size", m.z); set(e, "fill", blkInk(m, col, C, q)); set(e, "font-weight", m.b ? 600 : 400); var tv = m.tr ? blkWord(m.v) : String(m.v); if (e.textContent !== tv) e.textContent = tv; }      // `tr`: the block's own words (what it cannot draw, "The rest") in the language in use (plan step L7)
      else if (m.t === "icon") icon(e, m);
      else if (m.t === "land") { set(e, "transform", "translate(" + m.x + " " + m.y + ") scale(" + Math.round(m.k * 100000) / 100000 + ")"); set(e, "fill", col("track")); }
      else if (m.fl) { set(e, "d", m.d); set(e, "fill", col(m.c)); set(e, "stroke", "none"); }      // a filled path (plan step L9: the wave in a glass)
      else { set(e, "d", m.d); set(e, "stroke", col(m.c)); set(e, "stroke-width", m.sw || 1); }
      set(e, "opacity", m.o == null ? 1 : m.o);
      if (m.rot) set(e, "transform", "rotate(" + m.rot + " " + (m.t === "text" ? m.x : m.x + m.w / 2) + " " + (m.t === "text" ? m.y : m.y + m.h / 2) + ")"); else if (m.t !== "icon" && m.t !== "land" && e.hasAttribute("transform")) e.removeAttribute("transform");
    });
    tops.forEach(function (e) { if (e.parentNode && e.parentNode.lastChild !== e) e.parentNode.appendChild(e); });      // what stands over the rest (a curtain, a card before it is turned)
    var fl = B.flip == null ? "" : "scaleX(" + Math.max(0.02, B.flip) + ")"; if (B.svg.style.transform !== fl) B.svg.style.transform = fl;
    var hw = q.hw ? "url(#" + B.uid + "hw)" : ""; if (hw && !B.hw) { handFx(B.svg, B.uid + "hw", q.w, q.h); B.hw = B.svg.firstChild; }      // hand-drawn (plan step LO1): every line a little unsteady, the same each time; the canvas's one rule of it (`handFx`, plan step SH6)
    Object.keys(B.by).forEach(function (k9) { var e9 = B.by[k9], sh9 = hw && !/^(text|pic|flip):/.test(k9) ? hw : ""; if ((e9.getAttribute("filter") || "") !== sh9) { if (sh9) e9.setAttribute("filter", sh9); else e9.removeAttribute("filter"); } });      // its shapes, never its words
    n.classList.toggle("cv-bkhw", !!q.hw);
    Object.keys(B.by).forEach(function (k) { if (!seen[k]) { if (B.by[k]._cp) B.by[k]._cp.remove(); B.by[k].remove(); delete B.by[k]; } });
    var R = BL.read(q, B.F, t), said = (q.name || BL.called(q)) + (R && R.month ? ": " + R.month : ""); if (n.getAttribute("aria-label") !== said) n.setAttribute("aria-label", said);
    n._blkAt = R;
  }
  var MO_GLIDE = 360;                                                 // a controller stepping between two values, the pointer coming over a thing: milliseconds
  // one controller on several slides (plan step CT1; observation 239: "one position shared"): where the controllers that are one stand
  // (by their key, PORTAL.dctl.bond), carried from slide to slide while the slides are read or presented; let go when a show begins
  var SHARED = {}, SHARED_ON = {};                                    // `SHARED_ON`: the keys seen on a controller put on another slide (`sh`), so one that stands on its own slide alone starts anew as before
  function shKey(q) { var D9 = G.PORTAL.dctl; return q && q.k === "ctl" ? (D9 && D9.bond ? D9.bond(q) : typeof q.sh === "string" ? q.sh : "") : ""; }
  mover.shared = { get: function (k) { return SHARED[k]; }, clear: function () { SHARED = {}; } };      // (which keys are shared stays known: it is what the slides hold)
  // A connector pulses once, in the direction it leads (plan step OL-3d; the owner's observation 288, use 4, "A cause-and-effect map":
  // "connectors ... pulsing in the direction of the effect when a filter changes"). One rule for a slide's joined line and a
  // dashboard's connector: `node` is the line as the canvas drew it; a short stroke runs along it from its first end to its second
  // and is taken away. `o.at`: it began that many milliseconds ago (the line was drawn again meanwhile). Reduced motion: nothing
  // ---- a thing drawn as lines draws itself along them (plan step SH9; the owner's observation 172, idea 11: "A line that draws itself as
  // the slide comes in, a ring around a figure made as if by hand"). One rule for the step's entrance "Draws itself" (`enterPlay`) and a
  // recipe's draw (`rs.draw`): where a thing's drawing is lines alone (a line, a connector, an annotation, Circle it; arrowheads aside), its
  // lines are traced from their start to their end; a thing with a filled form keeps the way it had (a wedge, a wipe from its left).
  //   traceOf(node)      -> its lines' paths, or null (it has a filled form, or no line)
  //   traceAt(node, v)   the lines drawn to `v` (0 to 1; 1 or null: whole); nothing kept
  function traceOf(n) {
    if (!n || !n.querySelectorAll) return null; var lines = [], filled = 0;
    Array.prototype.forEach.call(n.querySelectorAll("svg path"), function (p) {
      if (p.closest("defs,clipPath,mask,pattern") || p.hasAttribute("data-head") || p.hasAttribute("data-shade") || p.classList.contains("cv-pulse")) return;
      var f = p.getAttribute("fill"), s = p.getAttribute("stroke");
      if (f && f !== "none") { filled++; return; } if (s && s !== "none" && typeof p.getTotalLength === "function") lines.push(p);
    });
    return lines.length && !filled ? lines : null;
  }
  function traceLen(p) { var L = 0; try { L = p.getTotalLength(); } catch (e) { L = 0; } return L > 0 ? L : 0; }
  function traceAt(n, v) {
    var T = traceOf(n); if (!T) return false;
    T.forEach(function (p) { var L = traceLen(p); if (!L) return; if (v == null || v >= 1) { p.style.strokeDasharray = ""; p.style.strokeDashoffset = ""; return; } p.style.strokeDasharray = L + " " + L; p.style.strokeDashoffset = String(Math.round(L * (1 - Math.max(0, v)) * 100) / 100); });
    return true;
  }
  var PULSE_MS = 900;
  var FLOW_PT = 18;                                                   // how fast dashes flow: points a second (plan step SH9)
  function linePulse(node, o) {
    o = o || {}; if (!node || !node.querySelectorAll || (G.matchMedia && G.matchMedia("(prefers-reduced-motion: reduce)").matches)) return false;
    var p = null, best = 0, at = Math.max(0, +o.at || 0); if (at >= PULSE_MS) return false;
    Array.prototype.forEach.call(node.querySelectorAll("path,line,polyline"), function (e) { if (e.classList.contains("cv-pulse") || typeof e.getTotalLength !== "function") return; var cs = G.getComputedStyle(e), l = 0; if (cs.stroke === "none" || (cs.fill !== "none" && !/, 0\)$/.test(cs.fill))) return; try { l = e.getTotalLength(); } catch (x) { l = 0; } if (l > best) { best = l; p = e; } });
    if (!p || !(best > 6) || typeof p.animate !== "function") return false;
    var c = p.cloneNode(false), seg = Math.max(8, Math.min(48, best * 0.25)), sw = parseFloat(G.getComputedStyle(p).strokeWidth) || 1.5;
    ["marker-start", "marker-end", "id", "data-cv"].forEach(function (a) { c.removeAttribute(a); }); c.setAttribute("class", "cv-pulse"); c.setAttribute("fill", "none"); c.setAttribute("aria-hidden", "true");
    c.style.strokeWidth = Math.round(sw * 2.6 * 10) / 10 + "px"; c.style.strokeLinecap = "round"; c.style.strokeDasharray = seg + " " + Math.ceil(best + seg); c.style.pointerEvents = "none"; c.style.strokeDashoffset = String(seg);
    p.parentNode.appendChild(c);
    var a = c.animate([{ strokeDashoffset: seg, opacity: 1 }, { strokeDashoffset: -best, opacity: 1, offset: 0.85 }, { strokeDashoffset: -best, opacity: 0 }], { duration: PULSE_MS, delay: -at, easing: "ease-in-out", fill: "forwards" });
    a.onfinish = a.oncancel = function () { c.remove(); };
    return true;
  }

  function mover(o) {
    o = o || {};
    var M = G.PORTAL.motion, RC = G.PORTAL.recipes, px = o.px || 128, fstart = {}, endAt = {}, tdrag = null, tmoved = 0, things = [], pal = null, lists = {}, drive = { ctl: {}, k: {}, ptr: null, ms: 0, from: {}, play: {}, fired: {}, ended: {}, drag: {}, stood: {} }, aim = {}, t0 = 0, tl = 0, raf = 0, wait = null, last = {}, asked = {}, keyed = "", plays = {}, pstart = {}, drag = null, dragged = 0, bound = false, api;
    // looks (step L3): `LKS` the slide's looks, `raw` its things as kept (the first look), `lk.at` the look the drawing stands in,
    // `lk.to` the look it is on its way to (from `lk.from`, since `lk.t0`, in `lk.dur` ms), `lk.cur` what every thing shows on the way
    // tiles of a dashboard asked as things (plan step OL-3; the owner's observations 247, 253 and 274: one code, "On opening and on its
    // step"): `o.tile` { sel, attr, tint?(n, q, c), look?(values) } says how a tile is found on the page (in the place of a slide's
    // `.cv-o[data-cv]`). A tile stays where the grid lays it: a place across or down moves it inside its own cell (`translate`), never
    // `left` and `top`. What time drives begins, a tile, when it is first seen (the page opened, or the tile scrolled into view:
    // `seenAt`, the rule's `drive.from`), once: a tile that leaves the screen and comes back does not play again while the page is
    // read; `again(ids)` plays those from their start (their step played). Reduced motion: everything stands finished, as on a slide.
    var TL = isObj(o.tile) && typeof o.tile.sel === "string" ? o.tile : null, SEL = TL ? TL.sel : ".cv-o[data-cv]", ATTR = TL ? TL.attr || "data-cv" : "data-cv", seenAt = {}, io = null;
    function timed(q) { return !!(q.mo && q.mo.by && q.mo.by.d === "time" && q.mo.by.how === "in") || rcs(q, "in").length > 0; }
    function msNow() { if (t0) drive.ms = Math.max(drive.ms, clock() - t0); return drive.ms; }      // the clock stands still while nothing moves: read it again
    function sight(id) { if (seenAt[id] !== undefined) return; seenAt[id] = 1; drive.from[id] = msNow(); tl = 0; tick(); }
    // a living block that "plays as it comes into view" (`vw`) begins the same way on a slide, by the same rule (step AF-E1; the
    // audit's finding F3, row 16): until it is first seen it stands at its start
    function waits1(q) { return !!TL || (q.k === "blk" && !!q.vw); }
    function watch(r) {
      things.forEach(function (q) {
        if (!waits1(q) || seenAt[q.id] !== undefined || !timed(q)) return;
        if (typeof G.IntersectionObserver !== "function") { sight(q.id); return; }
        if (!io) io = new G.IntersectionObserver(function (l) { l.forEach(function (en) { if (!en.isIntersecting) return; io.unobserve(en.target); en.target._moW = 0; sight(en.target.getAttribute(ATTR)); }); }, { threshold: 0.2 });
        nodes(r, q.id).forEach(function (n) { if (!n._moW) { n._moW = 1; io.observe(n); } });
      });
      things.forEach(function (q) { if (waits1(q) && seenAt[q.id] === undefined && timed(q)) drive.from[q.id] = drive.ms; });      // not seen yet: it stands at its start
    }
    function again(ids) { (Array.isArray(ids) ? ids : []).forEach(function (id) { if (!byId(id)) return; seenAt[id] = 1; drive.from[id] = msNow(); rcs(byId(id), "in").forEach(function (r) { delete endAt[RC.key(id, r)]; }); }); tl = 0; paint(); if (!raf && root() && moving()) raf = G.requestAnimationFrame(frame); }
    var BLK = G.PORTAL.blocks, wipe = {}, wdrag = null;                  // living blocks (step L4): where each before and after was wiped to, the one being dragged
    var ent = {}, ENT_MS = 700;                                         // a block that comes in on a click (plan step LO1: a curtain, a guess, a card turned): when each was clicked
    function entAt(q) { if (!q.en || calm()) return null; var e0 = ent[q.id], nw = clock(), bt = { en: e0 == null ? 0 : Math.min(1, (nw - e0) / ENT_MS), k: 0 }; if (bt.en >= 1 && q.mo && q.mo.by.d === "time") { var p9 = (nw - e0 - ENT_MS) / (q.mo.by.s * 1000); bt.k = q.mo.by.how === "loop" ? (p9 % 2 <= 1 ? p9 % 2 : 2 - p9 % 2) : Math.min(1, p9); } else if (bt.en >= 1) bt.k = null; return bt; }
    function entBusy() { var nw = clock(); return things.some(function (q) { return q.k === "blk" && q.en && ent[q.id] != null && !calm() && ((loopy(q) && shown(q)) || nw - ent[q.id] < ENT_MS + (q.mo && q.mo.by.d === "time" ? q.mo.by.s * 1000 : 0) + 60); }); }
    function enter(id) { var q = things.filter(function (x) { return x.k === "blk" && x.en && ent[x.id] == null && (!id || x.id === id); })[0]; if (!q || calm()) return false; ent[q.id] = clock(); paint(); return true; }      // the first block still waiting comes in (its own click, or the presenter's)
    var LK = G.PORTAL.looks, LKS = null, raw = [], began = {}, lk = { at: "", to: "", from: null, cur: null, t0: 0, dur: 0, ease: "" };
    function root() { var r = typeof o.root === "function" ? o.root() : o.root; return r && typeof r.querySelector === "function" && r.isConnected ? r : null; }
    function calm() { return !!(G.matchMedia && G.matchMedia("(prefers-reduced-motion: reduce)").matches); }
    function has() { return !!M && (!!LKS || things.some(function (q) { return q.mo || q.k === "ctl" || q.k === "blk" || (RC && q.rc) || flows(q); }) || xflows().length > 0); }
    // a dashed line whose dashes flow (plan step SH9; the owner's observation 172, idea 11: "a connector whose dashes flow the way the work
    // flows"): its dashes move along it on the mover's own clock, so many points a second; nothing with reduced motion; a file: a still dashed line
    function flows(q) { return !!q && q.k === "shape" && isObj(q.f) && (q.f.fl === 1 || q.f.fl === -1) && (q.f.ld === "dash" || q.f.ld === "dot"); }      // Admin Control's Motion off keeps them flowing as made: only the controls go (observation 333)
    // a dashboard's connectors are no tiles: its drawing hands them in (`flowOn(layer, lines)`), the same clock moves their dashes
    var XF = null;
    function xflows() { return XF && XF.n && XF.n.isConnected ? XF.list.filter(flows) : []; }
    function flowOn(n, list) { XF = { n: n, list: (Array.isArray(list) ? list : []).filter(isObj) }; if (xflows().length) { paint(); tick(); } }
    function flowDash(n, q) { var off = Math.round(-((drive.ms - (drive.stood[q.id] || 0)) / 1000) * FLOW_PT * q.f.fl * 100) / 100; Array.prototype.forEach.call(n.querySelectorAll("svg path"), function (p) { if (p.hasAttribute("data-head") || p.classList.contains("cv-pulse") || !p.getAttribute("stroke-dasharray")) return; p.style.strokeDashoffset = calm() ? "" : String(off); }); }
    function flowLay(r, framed) { var still = function (q) { return framed === 1 && !calm() && !shown(q); };
      things.forEach(function (q) { if (flows(q) && !still(q)) nodes(r, q.id).forEach(function (n) { flowDash(n, q); }); });
      xflows().forEach(function (q) { if (!still(q)) Array.prototype.forEach.call(XF.n.querySelectorAll('[data-cv="' + q.id + '"]'), function (n) { flowDash(n, q); }); }); }
    // what has no end moves only while its thing is in view and the page shows (step SP4; PORTAL.endless, the app's one watcher), and goes
    // on where it stood: `drive.stood[id]` is how long it has stood still so far, taken off its clock; `EYE[id]` its node, and since when it
    // is out of view. A change of view is told by the watcher (`eyed`), so nothing is asked again and again while all of it stands still
    var EN = G.PORTAL.endless, EYE = {};
    function loopy(q) { return !!(q.mo && q.mo.by && q.mo.by.d === "time" && q.mo.by.how === "loop"); }
    function noEnd(q) { return loopy(q) || flows(q) || (q.k === "blk" && !!BLK && BLK.loops(q.bk, q)); }
    // how far a loop carries its thing across and down, in pixels on the page's own scale (its place, its size about its middle, its turn)
    function carried(q) {
      var x = 0, y = 0, k = Math.max(+q.w || 0, +q.h || 0); (q.mo.f || []).forEach(function (f) { var d = Math.abs((+f.b || 0) - (+f.a || 0)); if (f.p === "x") x += d; else if (f.p === "y") y += d; else if (f.p === "size") { x += d; y += q.w > 0 ? d * q.h / q.w : d; } else if (f.p === "turn") { x += k; y += k; } });
      return [x * px * 1.25, y * px * 1.25];
    }
    function shown(q) {
      if (!EN || held) return true; var e = EYE[q.id], r = root();
      if (!e || !e.n.isConnected) { var n = r && (nodes(r, q.id)[0] || (XF && XF.n && XF.n.querySelector('[data-cv="' + q.id + '"]'))); if (!n) return true; e = EYE[q.id] = { n: n, at: e ? e.at : null, w: e ? e.w : 0 }; }
      if (!EN.sees(e.n, eyed, loopy(q) ? carried(q) : null)) { if (e.at == null) { e.at = msNow(); e.w = clock(); } return false; }
      if (e.at != null) { drive.stood[q.id] = (drive.stood[q.id] || 0) + Math.max(0, msNow() - e.at); if (ent[q.id] != null) ent[q.id] += clock() - e.w; e.at = null; }
      return true;
    }
    function goesOn() { var on = false; if (!calm()) things.concat(xflows()).forEach(function (q) { if (noEnd(q) && shown(q)) on = true; }); return on; }
    function eyed() { if (held || !root()) return; goesOn(); if (clocky()) paint(); else tick(); }
    function stand(id) { return LK.stand(raw, LKS, id); }
    function arrive(id) {
      var ix = LK.ids(LKS).indexOf(id); things.forEach(function (q) { if (q.k === "ctl" && q.lk && ix >= 0) { drive.ctl[q.id] = ix; delete drive.k[q.id]; delete aim[q.id]; } });      // a controller of the looks says the look the slide is in
      lk.at = id; lk.to = ""; lk.from = null; lk.cur = null; lk.t0 = 0; if (typeof o.again === "function") G.setTimeout(function () { o.again(); }, 0); }      // there: drawn again in that look, crisp (asked once the press that led here is over)
    // the slide goes to a look: from where every thing stands now (also half-way to another), in the looks' own time and easing unless
    // `p` says another (a recipe's); at once with reduced motion
    function lookGo(id, p) {
      if (!LKS || !LK.has(LKS, id) || lk.to === id || (!lk.to && !lk.cur && lk.at === id)) return;
      p = p || {}; lk.from = lk.cur || stand(lk.at); lk.to = id; lk.t0 = 0; lk.dur = Math.max(120, (+p.s || +LKS.s || LK.S0) * 1000); lk.ease = p.ease || LKS.ease || "";
      if (calm() || p.now) { arrive(id); paint(); return; }
      lk.cur = lk.from; tl = 0; tick(); if (!raf && root()) raf = G.requestAnimationFrame(frame);
    }
    function lookBy(ev, p) { var g = LKS ? LK.goes(LKS, ev) : null; if (!g) return; if (g.to) lookGo(g.to, p); else lookScrub(g.pos); }      // the one rule says where (PORTAL.looks.goes)
    // a place along the looks held by hand (a controller dragged, the editing screen's scrub): what every thing shows there, even
    function lookScrub(pos) { if (!LKS) return; lk.to = ""; lk.from = null; lk.cur = LK.at(raw, LKS, pos, { palette: pal }); lk.pos = pos; paint(); }
    function lookDrop() { if (!LKS || !lk.cur || lk.to) return; var L = LK.ids(LKS), id = L[Math.max(0, Math.min(L.length - 1, Math.round(+lk.pos || 0)))]; lk.from = lk.cur; lk.to = id; lk.t0 = 0; lk.dur = 220; lk.ease = "steady"; if (calm()) { arrive(id); paint(); return; } tick(); if (!raf && root()) raf = G.requestAnimationFrame(frame); }
    function rcs(q, w) { return RC && q && Array.isArray(q.rc) ? q.rc.filter(function (r) { return !w || r.w === w; }) : []; }
    function clock() { return G.performance && typeof G.performance.now === "function" ? G.performance.now() : Date.now(); }
    function rnow() {
      if (!RC) return null; var t = clock(); drive.ended = {}; Object.keys(endAt).forEach(function (k) { drive.ended[k] = t - endAt[k]; });
      return RC.state(things, drive, { calm: calm(), palette: pal, lists: lists });
    }
    function byId(id) { for (var i = 0; i < things.length; i++) if (things[i].id === id) return things[i]; return null; }
    function now() { drive.now = wall(); drive.scroll = scrollAt(); return M.state(things, drive, { calm: calm(), palette: pal, lists: lists }); }
    // where the drawing stands in the reader's scroll, for the scroll's driver (plan row ST6; PORTAL.scrolly.of: its ride's place where its
    // steps are told by scrolling, else its way through the screen); a dashboard's tile each its own. Presented or written to a file, where
    // nothing is scrolled, at its end. Heard on every scroll once a thing follows it (`scEar`)
    var scEar = null;
    function scrolly() { return things.some(function (q) { return !!(q.mo && q.mo.by && q.mo.by.d === "scroll"); }); }
    function scrollAt() {
      var SY = G.PORTAL.scrolly, r = root(); if (!SY || !r || !scrolly()) return 0; if (SY.quiet()) return 1;
      if (!scEar) scEar = SY.ear(r, function () { if (root() && !held) paint(); });
      if (!TL) return SY.of(r);
      var out = {}; things.forEach(function (q) { if (q.mo && q.mo.by && q.mo.by.d === "scroll") { var n = nodes(r, q.id)[0]; out[q.id] = n ? SY.of(n) : 0; } }); return out;
    }
    // the device's own time as its parts, for the clock's drivers (plan row AL8; PORTAL.motion.clockK reads them, never the clock itself)
    function wall() { var d = new Date(); return { y: d.getFullYear(), mo: d.getMonth() + 1, d: d.getDate(), h: d.getHours(), mi: d.getMinutes(), s: d.getSeconds() + d.getMilliseconds() / 1000 }; }
    function clocky() { return things.some(function (q) { return !!(q.mo && q.mo.by && q.mo.by.d === "clock") && shown(q); }); }
    function take(list, p) {
      things = (Array.isArray(list) ? list : []).filter(isObj); if (p && p.palette) pal = p.palette; if (p && p.px) px = p.px;
      lists = has() ? moLists(things) : {};
      things.forEach(function (q) { var k9 = shKey(q); if (!k9) return; if (q.sh) SHARED_ON[k9] = 1; if (SHARED_ON[k9] && typeof SHARED[k9] === "number") drive.ctl[q.id] = SHARED[k9]; });      // a controller that stands on several slides: where it was left on another (plan step CT1)
      return api;
    }
    function chartKey(st) { return st ? (st.mi == null ? "" : st.mi) + "/" + (st.li == null ? "" : st.li) + (st.top == null ? "" : "/" + st.top) : ""; }
    function worn(list, p) {
      // its looks (step L3): the things drawn as the look the drawing stands in has them; one hidden there but shown in another look is
      // drawn too (at no opacity: `lookLay`), so it can fade in
      LKS = LK && p && p.looks && LK.ids(p.looks).length > 1 ? p.looks : null; raw = LKS ? (Array.isArray(list) ? list : []).filter(isObj) : [];
      if (LKS) {
        if (TL) { if (!lk.to && !lk.cur) lk.at = LK.inHand(LKS); if (!LK.has(LKS, lk.at)) lk.at = LK.inHand(LKS); return list; }      // a dashboard's tiles (plan step OL-3b): the page stands in the look its tiles are laid in; the grid lays them, nothing is worn here
        if (!LK.has(LKS, lk.at)) lk.at = LK.first(LKS);
        var ids = LK.ids(LKS), all = ids.map(stand);
        list = LK.worn(raw, LKS, lk.at).map(function (q) { if (!q.hide || !LK.can(q).length || !all.some(function (m) { return m[q.id] && !m[q.id].hide; })) return q; var r = JSON.parse(JSON.stringify(q)); delete r.hide; return r; });
      }
      take(list, p); if (!has()) return list;
      var S = now();
      return list.map(function (q) {
        if (!isObj(q) || q.k !== "chart" || !q.mo) return q;
        var st = S.things[q.id]; last[q.id] = chartKey(st); delete asked[q.id];
        return st && (st.mi != null || st.li != null || st.top != null) ? M.wear(q, { mi: st.mi, li: st.li, top: st.top }, { lists: lists }) : q;
      });
    }
    // a controller that is a tile (plan step CT1): its drawing stands inside its tile, and its id is its tile's
    function cnode(n) { return n && TL ? n.querySelector(".cv-ctl") : n; }      // (a tile not drawn inside yet: nothing to lay, never the tile itself)
    function cid(n) { if (!n) return ""; if (!TL) return n.getAttribute("data-cv"); var t9 = n.closest ? n.closest(SEL) : null; return t9 ? t9.getAttribute(ATTR) : ""; }
    function nodes(r, id) { if (TL) return Array.prototype.filter.call(r.querySelectorAll(SEL), function (n) { return n.getAttribute(ATTR) === id; }); return Array.prototype.filter.call(r.querySelectorAll(".cv-o[data-cv], [data-cv-back]"), function (n) { return n.getAttribute("data-cv") === id || n.getAttribute("data-cv-back") === id; }); }
    function fade(n, op) { return moFade(n, op, n._lk ? n._lk.a : null); }      // under its look's own opacity (step L3)
    function tint(n, q, c) { return moTint(n, q, c); }
    function sizeTo(n, pt) { return moSize(n, pt, px); }
    function countTo(n, v) {
      if (n._moT === undefined) {
        n._moT = null; var w = (n.ownerDocument || G.document).createTreeWalker(n, 4), t;
        while ((t = w.nextNode())) if (M.reads(t.data) != null) { n._moT = { node: t, t: t.data }; break; }
      }
      if (n._moT) { var said = M.figure(n._moT.t, v); if (n._moT.node.data !== said) n._moT.node.data = said; }
    }
    function lay(n, q, st, rs) {
      var s = n.style; n.classList.add("cv-mo"); st = st || {};
      var mx = 0, my = 0;
      if (TL || n.hasAttribute("data-cv-back") || n.classList.contains("cv-o")) {
        if (TL) { mx = st.x != null ? st.x - (+q.x || 0) : 0; my = st.y != null ? st.y - (+q.y || 0) : 0; }      // a tile moves inside its own cell
        // a slide's thing that goes to and fro without an end moves by `translate` too, from where it is drawn: `left` lays the page out every frame (step SP4)
        else if (loopy(q)) { if (st.x != null) mx = st.x - (parseFloat(s.left) || 0) / px; if (st.y != null) my = st.y - (parseFloat(s.top) || 0) / px; }
        else { if (st.x != null) s.left = st.x * px + "px"; if (st.y != null) s.top = st.y * px + "px"; }
        var L3 = n._lk, sc = (st.w != null && q.w > 0 ? st.w / q.w : 1) * (rs ? rs.sc : 1); if (st.w != null || rs) s.scale = L3 ? Math.round(sc * L3.sx * 10000) / 10000 + " " + Math.round(sc * L3.sy * 10000) / 10000 : sc === 1 ? "" : String(Math.round(sc * 10000) / 10000);      // over what its look says (step L3)
        if (st.rot != null || (rs && rs.rot)) s.rotate = Math.round(((st.rot != null ? st.rot : L3 ? L3.rot : 0) + (rs ? rs.rot : 0)) * 10) / 10 + "deg"; else if (rs) s.rotate = L3 && L3.rot ? L3.rot + "deg" : "";
        var tx = mx + (rs ? rs.dx : 0), ty = my + (rs ? rs.dy : 0);
        if (rs || ((TL || loopy(q)) && (st.x != null || st.y != null))) s.translate = tx || ty ? Math.round(tx * px * 100) / 100 + "px " + Math.round(ty * px * 100) / 100 + "px" : "";
        if (st.op != null || rs) fade(n, (st.op != null ? st.op : 100) * (rs ? rs.op : 1));
        if (rs) {                                                     // a recipe's glow round its shape, and a thing that draws itself from its left
          if (n._rcF === undefined) n._rcF = n._st0 ? n._st0.f : s.filter;
          var g = rs.glow && rs.glow.a > 0.01 ? rs.glow : null, base = (n._st0 ? n._st0.f : n._rcF) || "";
          if (g || n._rcG) { s.filter = (base ? base + " " : "") + (g ? "drop-shadow(0 0 " + Math.round(px * 0.12 * g.a * 10) / 10 + "px " + rgba(g.c, 0.9 * g.a) + ")" : ""); n._rcG = !!g; }
          if (traceAt(n, rs.draw != null ? rs.draw : null)) s.clipPath = "";      // a thing of lines traces itself along them (plan step SH9)
          else s.clipPath = rs.draw != null && rs.draw < 1 ? "inset(-2% " + Math.round((1 - rs.draw) * 1000) / 10 + "% -2% -2%)" : "";
          s.pointerEvents = rs.op < 0.01 ? "none" : n._st0 ? n._st0.p : "";
        }
      }
      if (!TL && !n.classList.contains("cv-o")) return;
      var c = st.c || (rs && rs.c), cn = st.n != null ? st.n : rs && rs.n != null ? rs.n : null;
      if (c) { if (TL && typeof TL.tint === "function") TL.tint(n, q, c); else tint(n, q, c); } if (st.pt != null) sizeTo(n, st.pt); if (cn != null) countTo(n, cn);
      if (st.br != null && q.k === "shape" && ruleHas(q.p)) {            // a soft form breathes (plan step SH6): its outline drawn again where its breath stands; nothing else of it changes
        var bd = geom(q.p, q.w * 72, q.h * 72, { av: q.av, ph: st.br }), bi = 0;
        if (!n._brP) n._brP = Array.prototype.filter.call(n.querySelectorAll("svg path"), function (m) { return !m.closest("defs,clipPath,mask,pattern"); });
        n._brP.forEach(function (m) { var d0 = bd[Math.min(bi, bd.length - 1)]; if (d0 && m.getAttribute("d") !== d0[0]) m.setAttribute("d", d0[0]); if (!m.parentNode || m.parentNode.getAttribute("data-hand") !== "2") bi++; });
      }
    }
    function rgba(h, a) { var v = parseInt(String(h || "").slice(1), 16) || 0; return "rgba(" + (v >> 16 & 255) + "," + (v >> 8 & 255) + "," + (v & 255) + "," + Math.round(a * 1000) / 1000 + ")"; }
    function paint(framed) {
      var r = root(); if (!r || !has()) return; bind(); watch(r); flowLay(r, framed);
      var S = now(), R = rnow(), redo = false;
      if (LKS) {                                                      // its look, under what a driver or a recipe says of each thing
        if (TL) { if (typeof TL.look === "function") TL.look(lk.cur || stand(lk.at)); } else lookLay(r, things, lk.cur || stand(lk.at), px, pal);      // a tile's place and size in a look are the grid's to lay
        // a recipe "Goes to look" that has begun: the slide goes there, once a beginning
        var seenL = {}; ((R && R.looks) || []).forEach(function (x) { seenL[x.key] = 1; if (began[x.key]) return; began[x.key] = 1; lookBy({ click: x.lk }, { s: x.s, ease: x.ease }); });
        Object.keys(began).forEach(function (k) { if (!seenL[k]) delete began[k]; });
      }
      things.forEach(function (q) {
        if (q.k === "ctl") {
          var s = S.ctl[q.id]; if (!s) return;
          nodes(r, q.id).map(cnode).filter(Boolean).forEach(function (n) { if (n._moN !== s.n + "|" + s.labels.join("\u0001") || !n.querySelector(q.ck === "chips" || q.ck === "switch" || q.ck === "stepper" || q.ck === "drop" || q.ck === "list" ? "button" : '[role="slider"]')) ctlBuild(n, q, s, true); else ctlLay(n, q, s); var pb = n.querySelector(".cv-mp"); if (pb) { pb.classList.toggle("on", !!plays[q.id]); pb.setAttribute("aria-pressed", String(!!plays[q.id])); } });
          return;
        }
        if (framed === 1 && noEnd(q) && !calm() && !shown(q)) return;      // out of view: a frame drawn for the others leaves it where it stands
        var st = q.mo ? S.things[q.id] : null, rs = R ? R.things[q.id] : null;
        // a living block (step L4): where it stands as its driver says (none: finished), the clock for what loops, a wipe where it was dragged to
        if (q.k === "blk") { var bt = { k: st && st.play != null ? st.play : 1, ms: BLK && BLK.loops(q.bk, q) && !calm() ? drive.ms - (drive.stood[q.id] || 0) : null }; if (q.bk === "wipe") bt.at = typeof wipe[q.id] === "number" ? wipe[q.id] : st && st.play != null ? st.play : 0.5; var be = entAt(q); if (be) { bt.en = be.en; if (be.k != null) bt.k = be.k; } if (st && st.side != null) bt.cmp = st.side;                      // a Compare switch drives the side it shows (plan step CT2: one rule with the block's own switch)
          var bq = q; if (st && st.top != null && BLK) { bq = {}; Object.keys(q).forEach(function (k9) { bq[k9] = q[k9]; }); if (q.bk === "race") bq.top = Math.max(BLK.LIM.top[0], Math.min(BLK.LIM.top[1], st.top)); else if (BLK.fits(q.bk, "tn")) bq.tn = Math.max(2, Math.min(BLK.LIM.rows, st.top)); }      // a stepper says how many members it shows
          nodes(r, q.id).forEach(function (n) { if (n._blk) blkLay(n, bq, bt); }); }
        if (!st && !rs) return;
        // a chart whose month or lit member changed is drawn once more: asked once a change, however many frames pass before it is drawn
        if (st && q.k === "chart" && last[q.id] !== undefined && last[q.id] !== chartKey(st) && asked[q.id] !== chartKey(st)) { asked[q.id] = chartKey(st); redo = true; }
        nodes(r, q.id).forEach(function (n) { lay(n, q, st, rs); if (st && q.mo.by.d === "time" && q.mo.by.how === "play") n.classList.add("cv-act"); });
      });
      // a recipe the pointer or a value drives that reaches its end starts the clock of the recipes after it (the rule says when)
      if (R) { var tn = clock(); things.forEach(function (q) { rcs(q).forEach(function (rr) { if (RC.TIMED[rr.w]) return; var kk = RC.key(q.id, rr), at = R.keys[kk]; if (at && at.k >= 1) { if (endAt[kk] === undefined) endAt[kk] = tn; } else delete endAt[kk]; }); }); }
      if (redo && typeof o.again === "function") o.again();
      // a controller stepped by the keyboard keeps the keyboard when the slide was drawn once more under it (a chart's month changed)
      if (keyed) { var kn = cnode(nodes(r, keyed)[0]), kk = kn ? kn.querySelector('[role="slider"]') : null, rt = r.getRootNode ? r.getRootNode() : null, ae = rt && rt.activeElement; if (kk && ae !== kk && (!ae || !ae.isConnected || ae === (G.document && G.document.body))) { try { kk.focus({ preventScroll: true }); } catch (x) {} } }
      tick();
    }
    // ---- time: a frame only while something moves (a slide coming in, a loop, a play, a glide between two values)
    function moving() {
      if (Object.keys(aim).length || lk.to || entBusy()) return true;
      if (fstart && Object.keys(fstart).some(function (k) { return fstart[k] === 0; })) return true;
      var R = TL && RC ? RC.state(things.filter(function (q) { return seenAt[q.id] !== undefined || !timed(q); }), drive, { calm: calm(), palette: pal, lists: lists }) : rnow(); if (R && R.busy) return true;
      if (calm()) return false;
      if (goesOn()) return true;                                        // what has no end, while it is in view: a loop, a flow's dots, a map's breath (step L4), dashes that flow (plan step SH9)
      return things.some(function (q) { var b = q.mo && q.mo.by; if (!b || b.d !== "time" || b.how === "loop") return false; return (b.how === "in" ? (waits1(q) ? seenAt[q.id] !== undefined && drive.ms - (drive.from[q.id] || 0) < b.s * 1000 : drive.ms < b.s * 1000) : pstart[q.id] !== undefined && drive.play[q.id] < b.s * 1000); });
    }
    function seen(r) { return !!r && r.getClientRects().length > 0; }
    function tick() {
      if (held || raf || wait || !has()) return;
      if (!moving()) { if (clocky()) wait = setTimeout(function () { wait = null; if (root() && !held) { paint(); tick(); } }, 1000); return; }      // only the clock moves: drawn again once a second, never every frame (plan row AL8)
      var r = root(); if (!r) return;
      if (!seen(r)) { wait = setTimeout(function () { wait = null; tick(); }, 250); return; }      // drawn but not shown yet: its time starts when it is seen
      raf = G.requestAnimationFrame(frame);
    }
    function frame(ts) {
      raf = 0; var r = root(); if (!r || held) return;
      if (!t0) t0 = ts; var dt = tl ? Math.min(100, ts - tl) : 16; tl = ts; drive.ms = ts - t0;
      Object.keys(pstart).forEach(function (id) { if (pstart[id] === 0) pstart[id] = ts; drive.play[id] = ts - pstart[id]; });
      if (lk.to && LKS) {                                             // on its way to a look: every thing between where it stood and where it goes
        if (!lk.t0) lk.t0 = ts; var kl = (ts - lk.t0) / lk.dur;
        if (kl >= 1) arrive(lk.to);
        else { var el = M.ease(lk.ease, kl), B = stand(lk.to), cur = {}; Object.keys(lk.from).forEach(function (id) { cur[id] = LK.mix(lk.from[id], B[id], el, { palette: pal }); }); lk.cur = cur; }
      }
      Object.keys(fstart).forEach(function (k) { if (fstart[k] === 0) fstart[k] = ts; drive.fired[k] = ts - fstart[k]; });
      Object.keys(aim).forEach(function (id) {
        var cur = typeof drive.k[id] === "number" ? drive.k[id] : aim[id], d = aim[id] - cur, st = dt / MO_GLIDE;
        if (Math.abs(d) <= st) { if (aim[id + "|keep"]) drive.k[id] = aim[id]; else delete drive.k[id]; delete aim[id]; } else drive.k[id] = cur + (d > 0 ? st : -st);
      });
      Object.keys(aim).forEach(function (id) { if (/\|keep$/.test(id) && aim[id.slice(0, -5)] === undefined) delete aim[id]; });
      paint(1); if (!raf && !moving()) tl = 0;
    }
    // a place glided to (a controller's, between two values of its list; a thing's, as the pointer comes over it): at once with reduced motion
    function glide(id, from, to, keep) {
      if (calm()) { delete aim[id]; delete aim[id + "|keep"]; if (keep) drive.k[id] = to; else delete drive.k[id]; return; }
      if (typeof drive.k[id] !== "number") drive.k[id] = from;
      aim[id] = to; if (keep) aim[id + "|keep"] = 1; else delete aim[id + "|keep"];
    }
    // where a controller stands now: the reader's value (a figure, a place, or two of them [a, b]: a range, a pad), else as it is kept
    function atOf(q) { var v = drive.ctl[q.id]; return typeof v === "number" || (Array.isArray(v) && v.length === 2) ? v : M.two(q) ? [q.at, q.at2 == null ? q.at : q.at2] : q.at; }
    // a scene (plan steps CT8 and LO2's Scenes; the owner's observations 163 and 174, "C12 scenes of controllers"): a press on a chip of
    // a controller that keeps scenes glides every controller the scene names from where it stands to where the scene keeps it (the
    // scenes' own rule, PORTAL.scenes.at, by the motion engine's soft easing); a list steps through its places by its own glide; on a
    // dashboard each is put there once (its page follows by its own rule); reduced motion: at once. Several blocks as one piece: the
    // living blocks that play by time play again from their start, together
    var scn = null;
    function sceneGo(q, i) {
      var SC = G.PORTAL.scenes, s = SC && Array.isArray(q.sc) ? q.sc[Math.max(0, Math.min(q.sc.length - 1, Math.round(+i || 0)))] : null; if (!s) return;
      var ids = Object.keys(s.at).filter(function (id) { var x = byId(id); return !!x && x.k === "ctl" && !x.sc && id !== q.id; }), from = {};
      ids.forEach(function (id) { playStop(id); from[id] = atOf(byId(id)); });
      again(things.filter(function (x) { return x.k === "blk" && x.mo && x.mo.by && x.mo.by.d === "time"; }).map(function (x) { return x.id; }));
      var lists9 = function (id) { var x = byId(id); return !!(x.list || x.src); };
      if (calm() || TL) { scn = null; ids.forEach(function (id) { set(id, s.at[id], !calm()); }); return; }
      ids.filter(lists9).forEach(function (id) { if (!Array.isArray(s.at[id])) set(id, s.at[id], true); });
      scn = { ids: ids.filter(function (id) { return !lists9(id) || Array.isArray(s.at[id]); }), from: from, to: s.at, t0: clock(), ms: SC.GLIDE };
      if (scn.ids.length) G.requestAnimationFrame(sceneStep); else scn = null;
    }
    function sceneStep() {
      if (!scn) return; if (!root()) { scn = null; return; }
      var SC = G.PORTAL.scenes, k = Math.min(1, (clock() - scn.t0) / scn.ms), run = scn;
      run.ids.forEach(function (id) { var x = byId(id); if (x) set(id, SC.at(run.from[id], run.to[id], k, M.ease, !!(x.list || x.src)), false); });
      if (scn !== run) return; if (k >= 1) scn = null; else G.requestAnimationFrame(sceneStep);
    }
    // controllers wired by a formula (plan step FX6; the owner's observation 174, X6 "Move any one and the others follow by the formula"):
    // a controller set, the others of the model take what PORTAL.wired.follow says (the formula worked out by the tables' one reader,
    // PORTAL.canvas.tcalc); one round, never again from inside it. A dashboard's controller tiles hear it through `onCtl` as any move
    var wiring = 0;
    function wire(id, at) {
      var W = G.PORTAL.wired, CV = G.PORTAL.canvas; if (wiring || !W || !CV || typeof CV.tcalc !== "function" || typeof at !== "number") return;
      var cs = things.filter(function (q) { return q.k === "ctl" && W.KINDS.indexOf(q.ck) >= 0 && !q.list && !q.src; }).map(function (q) { var v = drive.ctl[q.id]; return { id: q.id, ck: q.ck, lo: q.lo, hi: q.hi, at: typeof v === "number" ? v : q.at, wf: q.wf }; });
      if (!cs.some(function (c) { return c.wf; })) return;
      var f = W.follow(cs, id, at, CV.tcalc); wiring = 1;
      try { Object.keys(f).forEach(function (k) { set(k, f[k], false); }); } finally { wiring = 0; }
    }
    function set(id, at, smooth) {
      var q = byId(id); if (!q || q.k !== "ctl") return;
      if (q.sc && G.PORTAL.scenes) { drive.ctl[id] = Math.round(+at || 0); sceneGo(q, at); paint(); return; }      // chips of scenes: a press glides back, the chip already lit too
      wire(id, at);
      var L = M.listOf(q, lists), c0 = Object.assign({}, q, { at: atOf(q) }), was = M.span(c0, L);
      drive.ctl[id] = at; var k9 = shKey(q); if (k9) SHARED[k9] = at; if (typeof o.onCtl === "function") { try { o.onCtl(id, at); } catch (x9) {} } var s = M.span(Object.assign({}, q, { at: at }), L);
      if (s.k === was.k && s.label === was.label) return;
      if (smooth && s.n && !s.two) glide(id, typeof drive.k[id] === "number" ? drive.k[id] : was.k, s.k, false); else { delete drive.k[id]; delete aim[id]; }
      if (q.lk && !drag) lookBy({ ctl: { i: at } });                  // a controller of the looks (step L3): a chip, a play bar's value, an arrow
      paint();
    }
    // a recipe on a click or a drag fired: from its start (again from its start on the next one); at once with reduced motion
    function fire(q, w) { rcs(q, w).forEach(function (r) { var k = RC.key(q.id, r); delete began[k]; fstart[k] = 0; drive.fired[k] = 0; if (calm()) { delete fstart[k]; drive.fired[k] = 1e9; } }); tl = 0; }
    function playStop(id) { if (plays[id]) { clearInterval(plays[id]); delete plays[id]; } }
    function playGo(id) {
      var q = byId(id); if (!q) return;
      if (plays[id]) { playStop(id); paint(); return; }
      var step = function () { var x = byId(id); if (!x || !root()) { playStop(id); return; } var L = M.listOf(x, lists), cur = Object.assign({}, x, { at: atOf(x) }), nx = M.next(cur, L), s = M.span(cur, L); if (s.n && s.i === s.n - 1 && plays[id + "|ran"]) { playStop(id); delete plays[id + "|ran"]; paint(); return; } plays[id + "|ran"] = 1; set(id, nx, true); };
      delete plays[id + "|ran"]; plays[id] = setInterval(step, Math.round((q.s || 1) * 1000)); step();
    }
    // ---- what the reader does: listened for on what holds the drawing, which stays across its drawings
    function ctlOf(t) { var n = t && t.closest ? t.closest(".cv-ctl") : null, r = root(); return n && r && r.contains(n) ? n : null; }
    // a dropdown's list (plan step CT3) is the one menu (`.mn`, its rows `.mn-r`, the chosen `.mn-on`), opened under its box inside the
    // controller: "All" first, then the members (PORTAL.menu, step EN2)
    function menuOpen(n, q) {
      var dd = n.querySelector(".cv-mdd"), MN = G.PORTAL && G.PORTAL.menu; if (!q || !dd || !MN) return;
      var s = M.span(Object.assign({}, q, { at: atOf(q) }), M.listOf(q, lists));
      MN.open({ by: dd, at: n, host: n, wide: true, zoom: true, cls: "cv-mnu", role: "listbox", doc: n.ownerDocument, rows: s.labels.map(function (w, i) { return { role: "option", on: i === s.i, t: String(w), own: true, at: { "data-i": String(i) } }; }) });
    }
    function dragTo(e) {
      var q = byId(drag.id), r = root(), n = r && q ? cnode(nodes(r, q.id)[0]) : null, tr = n ? n.querySelector(drag.dial ? ".cv-md" : drag.pad ? ".cv-mpd" : ".cv-mt") : null; if (!tr) return;
      var b = tr.getBoundingClientRect(), k;
      if (drag.pad) { set(q.id, M.put(q, [b.width ? (e.clientX - b.left) / b.width : 0, b.height ? 1 - (e.clientY - b.top) / b.height : 0]), false); return; }      // a pad (plan step CT6): across and up (up means more)
      if (q.ck === "range") {                                         // a range (plan step CT3): the handle pressed (else the nearer) follows the pointer
        var em2 = b.height || 1, k2 = b.width > em2 ? (e.clientX - b.left - em2 / 2) / (b.width - em2) : 0, L2 = M.listOf(q, lists), s2 = M.span(Object.assign({}, q, { at: atOf(q) }), L2);
        if (!drag.h) drag.h = Math.abs(k2 - s2.k) <= Math.abs(k2 - s2.k2) ? 1 : 2;
        set(q.id, M.put(Object.assign({}, q, { at: atOf(q) }), k2, L2, drag.h), false); return;
      }
      if (drag.dial) { var a = Math.atan2(e.clientX - (b.left + b.width / 2), (b.top + b.height / 2) - e.clientY) * 180 / Math.PI; k = (Math.max(-135, Math.min(135, a)) + 135) / 270; }
      else { var em = b.height || 1; k = b.width > em ? (e.clientX - b.left - em / 2) / (b.width - em) : 0; }
      set(q.id, M.put(q, k, M.listOf(q, lists)), false);
      if (q.lk) lookBy({ ctl: { k: k } });                            // dragged across the looks: scrubbed by hand, every value in between
    }
    function down(e) {
      keyed = ""; if (e.button) return; var n = ctlOf(e.target), t = n ? e.target.closest(".cv-mt, .cv-md, .cv-mpd") : null;
      var wb = !n && e.target && e.target.closest ? e.target.closest('.cv-blk[data-bk="wipe"]') : null, wr = wb ? root() : null;      // before and after (step L4): a press on it takes the line, a drag wipes
      if (wb && wr && wr.contains(wb)) { wdrag = { id: wb.getAttribute("data-cv"), n: wb }; try { o.host.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); e.stopPropagation(); wipeTo(e); return; }
      if (!t && !n && thingDown(e)) return;
      if (!t) return;
      var hh = e.target.closest ? e.target.closest(".cv-mk[data-h]") : null, kq = byId(cid(n));
      drag = { id: cid(n), dial: t.classList.contains("cv-md"), pad: t.classList.contains("cv-mpd"), h: hh ? +hh.getAttribute("data-h") : 0, knob: !!kq && kq.ck === "knob", pid: e.pointerId }; dragged = 0; playStop(drag.id);
      e.preventDefault(); e.stopPropagation(); if (drag.knob) { try { t.focus({ preventScroll: true }); } catch (x2) {} return; }      // a knob: a press goes to its next stop (its click, so the pointer is not held yet), a turn snaps
      try { o.host.setPointerCapture(e.pointerId); } catch (x) {}
      dragTo(e);
    }
    function move(e) {
      if (wdrag) { dragged = 1; e.stopPropagation(); wipeTo(e); return; }
      if (drag) { if (drag.knob && !drag.held) { drag.held = 1; try { o.host.setPointerCapture(drag.pid); } catch (x) {} } dragged = 1; e.stopPropagation(); dragTo(e); return; }      // (a knob turned: `put` snaps to its nearest stop)
      if (tdrag) { dragThing(e); return; }
      var r = root(); if (!r || !ptrWanted()) return;
      var b = r.getBoundingClientRect(), n = e.target && e.target.closest ? e.target.closest(SEL) : null, id = n && r.contains(n) ? n.getAttribute(ATTR) : "", was = drive.ptr || { x: 0, over: [] };
      drive.ptr = { x: b.width ? Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) : 0, over: id ? [id] : [] };
      hover(was.over[0] || "", id); if (!raf) raf = G.requestAnimationFrame(frame);
    }
    function hover(was, id) {
      if (was === id) return;
      [was, id].forEach(function (x) {
        var q = x ? byId(x) : null; if (!q) return;
        rcs(q, "over").forEach(function (r) { var k = RC.key(q.id, r); glide(k, typeof drive.k[k] === "number" ? drive.k[k] : x === id ? 0 : 1, x === id ? 1 : 0, true); });      // a recipe of the pointer over it glides as L1's does
        if (!q.mo || q.mo.by.d !== "ptr" || q.mo.by.on !== "thing") return; glide(x, typeof drive.k[x] === "number" ? drive.k[x] : x === id ? 0 : 1, x === id ? 1 : 0, true);
      });
    }
    function ptrWanted() { return things.some(function (q) { return (q.mo && q.mo.by.d === "ptr") || rcs(q).some(function (r) { return r.w === "over" || r.w === "across"; }); }); }
    // a thing of the slide pressed: dragged when a recipe waits on its drag; on touch, a finger held on it is the pointer over it
    function thingDown(e) {
      var r = root(), t = r && e.target && e.target.closest ? e.target.closest(SEL) : null, q = t && r.contains(t) ? byId(t.getAttribute(ATTR)) : null; if (!q) return false;
      if (e.pointerType === "touch" && rcs(q, "over").length) { var b = r.getBoundingClientRect(), was = drive.ptr ? drive.ptr.over[0] || "" : ""; drive.ptr = { x: b.width ? Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) : 0, over: [q.id] }; hover(was, q.id); if (!raf) raf = G.requestAnimationFrame(frame); }
      if (!rcs(q, "drag").length) return false;
      var d0 = drive.drag[q.id] || { dx: 0, dy: 0 }, sc = r.offsetWidth ? r.getBoundingClientRect().width / r.offsetWidth : 1;
      tdrag = { id: q.id, x0: e.clientX, y0: e.clientY, d0: { dx: d0.dx, dy: d0.dy }, sc: sc || 1 }; tmoved = 0; fire(q, "drag");
      try { o.host.setPointerCapture(e.pointerId); } catch (x) {}
      e.preventDefault(); e.stopPropagation(); paint(); return true;
    }
    function dragThing(e) {
      var mx = e.clientX - tdrag.x0, my = e.clientY - tdrag.y0; if (Math.abs(mx) + Math.abs(my) > 3) tmoved = 1;
      drive.drag[tdrag.id] = { dx: tdrag.d0.dx + mx / tdrag.sc / px, dy: tdrag.d0.dy + my / tdrag.sc / px }; e.stopPropagation();
      if (!raf) raf = G.requestAnimationFrame(frame);
    }
    function up(e) {
      if (e.pointerType === "touch" && drive.ptr && drive.ptr.over.length && !drag) leave();
      if (wdrag) { try { o.host.releasePointerCapture(e.pointerId); } catch (x) {} wdrag = null; e.stopPropagation(); return; }
      if (tdrag) { try { o.host.releasePointerCapture(e.pointerId); } catch (x) {} tdrag = null; e.stopPropagation(); paint(); return; }
      if (!drag) return; try { o.host.releasePointerCapture(e.pointerId); } catch (x) {} var dq = byId(drag.id); drag = null; e.stopPropagation(); if (dq && dq.lk) lookDrop(); }
    function wipeTo(e) { var b = wdrag.n.getBoundingClientRect(); wipe[wdrag.id] = b.width ? Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) : 0.5; paint(); }
    function leave() { if (!drive.ptr || drag) return; var was = drive.ptr.over[0] || ""; drive.ptr = { x: drive.ptr.x, over: [] }; hover(was, ""); tick(); if (!raf && root()) raf = G.requestAnimationFrame(frame); }
    function click(e) {
      if (dragged) { dragged = 0; if (ctlOf(e.target) || (e.target.closest && e.target.closest('.cv-blk[data-bk="wipe"]'))) { e.preventDefault(); e.stopPropagation(); } return; }
      var n = ctlOf(e.target), r = root(); if (!r) return;
      if (n) {
        var id = cid(n), c = e.target.closest(".cv-mch, .cv-mls > span, .mn-r[data-i]"), pb = e.target.closest(".cv-mp"), dd = e.target.closest(".cv-mdd"), kn = e.target.closest(".cv-mkn"), kq0 = byId(id);
        if (c && c.classList.contains("mn-r")) { G.PORTAL.menu.shut(c.parentNode); set(id, +c.getAttribute("data-i"), true); try { n.querySelector(".cv-mdd").focus({ preventScroll: true }); } catch (x3) {} e.preventDefault(); e.stopPropagation(); return; }      // a dropdown's choice (plan step CT3)
        if (dd) { menuOpen(n, kq0); e.preventDefault(); e.stopPropagation(); return; }
        if (kn && kq0) { set(id, M.stop(Object.assign({}, kq0, { at: atOf(kq0) }), M.listOf(kq0, lists)), true); e.preventDefault(); e.stopPropagation(); return; }      // a knob pressed: its next stop (plan step CT6)
        if (c && c.hasAttribute("data-step")) { var cq = byId(id), cur = cq ? (atOf(cq)) : 0; if (cq) set(id, M.step({ ck: "stepper", lo: cq.lo, hi: cq.hi, at: cur }, +c.getAttribute("data-step")), true); }      // a stepper's − and + (plan step CT2)
        else if (c) { playStop(id); set(id, +c.getAttribute("data-i"), true); } else if (pb) playGo(id);
        e.preventDefault(); e.stopPropagation(); return;                  // a press on a controller is the controller's: the presentation does not move on
      }
      var t = e.target.closest ? e.target.closest(SEL) : null, q = t && r.contains(t) ? byId(t.getAttribute(ATTR)) : null;
      if (q && q.k === "blk" && q.en && ent[q.id] == null && enter(q.id)) { e.preventDefault(); e.stopPropagation(); return; }      // a block that waits for its click comes in: the presentation does not move on
      if (tmoved) { tmoved = 0; e.preventDefault(); e.stopPropagation(); return; }      // a thing dragged is not clicked as it is let go
      if (q && rcs(q, "drag").length && !rcs(q, "click").length && !q.on) { e.preventDefault(); e.stopPropagation(); return; }
      if (q && rcs(q, "click").length) {                                      // a recipe on a click: from its start; what its S14c click does still acts
        fire(q, "click"); paint(); if (TL) { if (!(q.mo && q.mo.by.d === "time" && q.mo.by.how === "play")) return; } else if (!q.on && !(q.mo && q.mo.by.d === "time" && q.mo.by.how === "play")) { e.preventDefault(); e.stopPropagation(); return; }      // on a dashboard a click on a tile stays the page's too: a mark still filters
      }
      if (q && q.mo && q.mo.by.d === "time" && q.mo.by.how === "play") {      // a thing that plays on a press: from its start; what its click does besides (step S14c) still acts
        pstart[q.id] = 0; drive.play[q.id] = 0; tl = 0; if (calm()) drive.play[q.id] = 1e9; paint(); if (!q.on && !TL) { e.preventDefault(); e.stopPropagation(); }
      }
    }
    function key(e) {
      var n = ctlOf(e.target);
      if (!n || !e.target.matches('[role="slider"]')) return;
      var id = cid(n), q = byId(id); if (!q) return;
      if (q.ck === "pad" || q.ck === "range") {                       // a pad: the arrows move the point; a range: each handle by its own arrows (plan steps CT3, CT6)
        var Lp = M.listOf(q, lists), sp = M.span(Object.assign({}, q, { at: atOf(q) }), Lp), st = sp.n ? 1 / Math.max(1, sp.n - 1) : 0.05, dx = e.key === "ArrowRight" ? st : e.key === "ArrowLeft" ? -st : 0, dy = e.key === "ArrowUp" ? st : e.key === "ArrowDown" ? -st : 0;
        if (e.key === "Home" || e.key === "End") dx = e.key === "Home" ? -1 : 1; if (!dx && !dy) return; e.preventDefault(); e.stopPropagation(); keyed = id;
        if (q.ck === "pad") set(id, M.put(q, [sp.k + dx, sp.k2 + dy]), false);
        else { var hd = +e.target.getAttribute("data-h") || 1; set(id, M.put(Object.assign({}, q, { at: atOf(q) }), (hd === 2 ? sp.k2 : sp.k) + (dx || dy), Lp, hd), false); }
        return;
      }
      var L = M.listOf(q, lists), s = M.span(Object.assign({}, q, { at: atOf(q) }), L), by = e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : 0, k;
      if (by) k = s.n ? (s.i + by) / Math.max(1, s.n - 1) : s.k + by * 0.05; else if (e.key === "Home") k = 0; else if (e.key === "End") k = 1; else return;
      e.preventDefault(); e.stopPropagation(); playStop(id); keyed = id; set(id, M.put(q, k, L), true);
    }
    function bind() {
      if (bound || !o.host || typeof o.host.addEventListener !== "function") return; bound = true;
      o.host.addEventListener("pointerdown", down, true); o.host.addEventListener("pointermove", move, true); o.host.addEventListener("pointerup", up, true); o.host.addEventListener("pointercancel", up, true);
      // what holds the drawing may be a shadow root: the pointer leaves its host
      o.host.addEventListener("pointerleave", leave); if (o.host.host && typeof o.host.host.addEventListener === "function") o.host.host.addEventListener("pointerleave", leave); o.host.addEventListener("focusin", function (e) { if (keyed && !(ctlOf(e.target) && cid(ctlOf(e.target)) === keyed)) keyed = ""; }); o.host.addEventListener("click", click, true); o.host.addEventListener("keydown", key, true);
    }
    // held by the presenter's remote (group FR-B, plan row LO2: pause and go on): the clock stands still where it is; let go, every
    // time it counts goes on from there (what plays, what was fired, a look on its way), as if nothing had been paused
    var held = 0;
    function hold(on) {
      if (on) { if (held) return false; held = clock(); if (raf) { G.cancelAnimationFrame(raf); raf = 0; } if (wait) { clearTimeout(wait); wait = null; } return true; }
      if (!held) return false; var d = clock() - held; held = 0; tl = 0;
      if (t0) t0 += d; Object.keys(pstart).forEach(function (k) { if (pstart[k]) pstart[k] += d; }); Object.keys(fstart).forEach(function (k) { if (fstart[k]) fstart[k] += d; }); if (lk.t0) lk.t0 += d;
      Object.keys(ent).forEach(function (k) { if (ent[k] != null) ent[k] += d; });
      tick(); return true;
    }
    function reset() {
      held = 0;
      Object.keys(plays).forEach(function (id) { if (!/\|ran$/.test(id)) clearInterval(plays[id]); });
      plays = {}; pstart = {}; fstart = {}; endAt = {}; tdrag = null; tmoved = 0; aim = {}; last = {}; asked = {}; keyed = ""; drag = null; t0 = 0; tl = 0; drive = { ctl: {}, k: {}, ptr: null, ms: 0, from: {}, play: {}, fired: {}, ended: {}, drag: {}, stood: {} };
      wipe = {}; wdrag = null; ent = {}; began = {}; seenAt = {}; EYE = {}; if (io) { io.disconnect(); io = null; } lk = { at: "", to: "", from: null, cur: null, t0: 0, dur: 0, ease: "" };
      if (raf) { G.cancelAnimationFrame(raf); raf = 0; } if (wait) { clearTimeout(wait); wait = null; }
    }
    api = { at: function (id) { var q9 = byId(id); return q9 ? (atOf(q9)) : undefined; }, put: function (id, at) { if (byId(id)) { drive.ctl[id] = at; delete drive.k[id]; delete aim[id]; } },      // where a controller stands, and put there without a word (a saved view opened)
      take: take, worn: worn, paint: paint, flowOn: flowOn, reset: reset, hold: hold, held: function () { return !!held; }, again: again, has: has, set: set, enter: enter, waits: function () { return !calm() && things.some(function (q) { return q.k === "blk" && q.en && ent[q.id] == null; }); }, look: lookBy, lookScrub: lookScrub, lookDrop: lookDrop, looks: function () { return LKS ? { at: lk.at, to: lk.to, cur: lk.cur } : null; }, state: function () { return has() ? now() : null; }, recipes: function () { return has() ? rnow() : null; }, blocks: function () { var r = root(), out = {}; if (r) things.forEach(function (q) { if (q.k === "blk") { var n = nodes(r, q.id)[0]; if (n && n._blkAt) out[q.id] = n._blkAt; } }); return out; }, wipe: function (id, k) { wipe[id] = Math.max(0, Math.min(1, +k || 0)); paint(); }, moved: function () { return Object.keys(wipe).length > 0 || Object.keys(drive.ctl).length > 0 || !!drive.ptr || Object.keys(drive.play).length > 0 || (!!LKS && (lk.at !== LK.first(LKS) || !!lk.to || !!lk.cur)); } };
    return api;
  }
