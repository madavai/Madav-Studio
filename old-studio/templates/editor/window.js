    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: wnCan, wnGet, wnIntoSec, wnKey, wnPair, wnSec, wnSet, wnTile, wnTileGet, wnTileSet
    uses head.js: C, chosen, coreOn, cv, E, edit, el, IC, icon, O_DASH, T
    uses screen.js: say
    uses dash.js: dashSay
    uses insert.js: galAt, gb, isLine, shapeArt, shapeName
    uses drawing.js: isPlace
    uses typing.js: cropEnd, cropStart
    uses panel.js: one1
    uses dashpanel.js: dAbout, dFresh
    */
    // ---- any shape as a window (plan step SH8; the owner's observation 172, idea 8: "Put a picture, a chart or a live object inside any
    // shape, a blob or a star as well as a circle, and move it behind the window to frame it"). The card Window of a picture, a chart, a
    // live object and a living block: its Shape (the gallery of every shape, None first: the window's form is the canvas's one rule,
    // `C.win`), then how what shows through stands: a picture moves behind it by its own crop on the slide (a file holds it exactly), a
    // chart, a live object or a block by Across, Up and down and Zoom. With a shape and one of them chosen together, "Into the shape"
    // puts it inside that very shape (its form, its dials, its own points; flipped, as it shows): it takes the shape's place and size, and
    // the shape goes. Where it is allowed is the core engine's row "shwin". Every change is one step of Undo.
    function wnCan(q) { return !!q && !!C.win && C.win.KINDS.indexOf(q.k) >= 0 && !q.sp && !isPlace(q) && coreOn("shwin"); }
    function wnKey(k) { return /^wn\.(x|y|z)$/.test(k); }
    function wnGet(q, k) { var m = C.win.move(q.wo) || [0, 0, 1]; return k === "wn.x" ? Math.round(m[0] * 100) : k === "wn.y" ? Math.round(m[1] * 100) : Math.round(m[2] * 100); }
    function wnSet(q, k, v, o) {
      edit(function () {
        var m = (C.win.move(q.wo) || [0, 0, 1]).slice(), n = +v; if (!isFinite(n)) return;
        if (k === "wn.x") m[0] = n / 100; else if (k === "wn.y") m[1] = n / 100; else m[2] = n / 100;
        var w = C.win.move(m); if (w) q.wo = w; else delete q.wo; E.changed = true;
      }, { burst: true, quiet: !!(o && o.live) });
    }
    function wnName(q) { return q && q.wn ? (q.wn.p === "free" ? T("A form of your own") : shapeName(q.wn.p)) : T("None"); }
    function wnPut(q, p) { edit(function () { var w = p ? C.win.clean({ p: p }) : undefined; if (w) q.wn = w; else { delete q.wn; delete q.wo; } E.changed = true; }); say(p ? "It shows through the shape." : "It stands in its box again."); }
    // ONE maker of the card on both surfaces (step AF-I; audit AU3 N1): `q` a slide's thing, or a dashboard's chart or block tile as the
    // dashboard hands it (`dAbout()`, through `wnTile`: what it reads and how a shape is put, as the gallery takes a tile)
    function wnSec(q, o) {
      var cur = o ? o.cur : one1, has = function () { var x = cur(); return !!(x && x.wn); }, pic = !o && q.k === "pic", rs = [
        { ctl: "button", key: "wn.p", label: "Shape", id: "ed-wn-p", icon: IC.shape, words: function () { return wnName(cur()); }, act: function (ctx, b) { if (!o) { wnGal(b); return; } var x = cur(); wnGal(b, { now: x && x.wn ? x.wn.p : "", put: o.put }); } }];
      if (pic) rs.push({ ctl: "button", key: "wn.move", label: "Behind it", id: "ed-wn-move", icon: IC.crop, hint: T("Move the picture behind its window"), words: function () { return E.crop ? "Done" : "Move the picture"; }, when: has,
        act: function () { var x = one1(); if (E.crop) cropEnd(); else cropStart(x); } });
      else rs.push({ ctl: "slider", key: "wn.x", label: "Across", min: -100, max: 100, step: 1, unit: "%", mark: true, id: "ed-wn-x", when: has },
        { ctl: "slider", key: "wn.y", label: "Up and down", min: -100, max: 100, step: 1, unit: "%", mark: true, id: "ed-wn-y", when: has },
        { ctl: "slider", key: "wn.z", label: "Zoom", min: C.win.ZOOM[0] * 100, max: C.win.ZOOM[1] * 100, step: 5, unit: "%", mark: true, id: "ed-wn-z", when: has });
      return { id: "shwin", title: "Window", note: pic ? "Any shape as a window: the picture shows through it. In a presentation file it is the picture cropped to that shape, exactly." : o ? "Any shape as a window: the chart shows through it, moved and drawn larger as you set; the tile stays a tile." : "Any shape as a window: it shows through it, moved and drawn larger as you set. In a presentation file it is a still picture inside the shape.",
        summary: function () { return wnName(cur()); }, rows: rs };
    }
    // the window's gallery: None first, then every shape's family, as Change shape shows them (lines are no window)
    // `o` (a dashboard's tile, plan step SH4): { now: the window's form, put(p) } in place of the thing chosen on the slide
    function wnGal(from, o) {
      var q0 = o ? null : one1(); if (!o && !wnCan(q0)) return;
      var room = E.room.getBoundingClientRect(), M = el("div"), id = q0 ? q0.id : "", now = o ? o.now : q0.wn ? q0.wn.p : "";
      var put = function (p) { if (o) { if (p !== o.now) o.put(p); return; } var q = one1(); if (q && q.id === id && (p ? !q.wn || q.wn.p !== p : !!q.wn)) wnPut(q, p); };
      var none = gb("wn-none", "None", icon(IC.none), function () { put(""); }); if (!now) none.classList.add("on");
      M.appendChild(el("h4", { class: "ed-gh0", text: "Window" }));
      M.appendChild(el("div", { class: "ed-ggrid ed-gwide", "data-cols": "8", role: "group", "aria-label": T("None") }, [none]));
      (C.SHAPES || []).forEach(function (fam) {
        var list = fam[1].filter(function (x) { return C.LINES.indexOf(x[0]) < 0 && x[0] !== "rect"; }); if (!list.length) return;
        M.appendChild(el("h5", { class: "ed-gh", text: fam[0] }));
        M.appendChild(el("div", { class: "ed-ggrid ed-gwide", "data-cols": "8", role: "group", "aria-label": T(fam[0]) }, list.map(function (x) {
          var b = gb("wn-" + x[0], x[1], shapeArt(x[0]), function () { put(x[0]); });
          if (x[0] === now) b.classList.add("on"); return b;
        })));
      });
      galAt(M, from, { kind: "window", max: room.right - (E.cover || 0) - 8 });
    }
    // a shape and one thing that may show through it, chosen together
    function wnPair(list) {
      if (!C.win || !coreOn("shwin") || !list || list.length !== 2) return null;
      var s = list.filter(function (x) { return x.k === "shape" && !isLine(x) && !x.sp && x.of !== "theme"; })[0], t = list.filter(function (x) { return x !== s && wnCan(x); })[0];
      return s && t && C.win.of(s) ? { s: s, t: t } : null;
    }
    function wnIntoSec(list) {
      var pr = wnPair(list); if (!pr) return null;
      return { id: "shwin", title: "Window", note: "Any shape as a window: the one chosen with the shape goes inside it and shows through it, in its place and size; the shape goes.",
        rows: [{ ctl: "button", key: "wn.into", label: "Inside", id: "ed-wn-into", icon: IC.shape, words: "Into the shape", act: function () { wnInto(chosen()); } }] };
    }
    function wnInto(list) {
      var pr = wnPair(list); if (!pr) { say("Choose one shape and a picture, a chart, a live object or a block."); return; }
      var s = pr.s, t = pr.t, box = { x: s.x, y: s.y, w: s.w, h: s.h }, wn = C.win.of(s), ho = C.own && C.own.hole ? C.own.hole(s) : null;
      if (ho) {                                                        // a frame (plan step SH4): it goes into the frame's opening, behind the frame, which stays
        edit(function () {
          var objs = cv().objs; t.x = ho.x; t.y = ho.y; t.w = ho.w; t.h = ho.h; delete t.rot; var hw = ho.wn ? C.win.clean(ho.wn) : undefined; if (hw) t.wn = hw; else delete t.wn; delete t.wo;
          if (t.k === "pic") { delete t.fit; delete t.crop; }
          objs.splice(objs.indexOf(t), 1); objs.splice(objs.indexOf(s), 0, t); E.sel = [t.id]; E.changed = true;
        });
        say("It shows through the frame."); return;
      }
      if (s.fh || s.fv) {                                              // flipped: its outline as it shows, as its own points
        var runs = C.points({ op: "read", p: s.p, w: s.w, h: s.h, av: s.av, fp: s.fp, fq: s.fq, fh: s.fh, fv: s.fv }), wr = runs && C.points({ op: "write", runs: runs, box: { x: s.x, y: s.y, w: s.w, h: s.h, rot: s.rot || 0 }, least: 0.05 });
        var fw = wr && C.win.clean({ p: "free", fp: wr.fp, fq: wr.fq }); if (fw) { wn = fw; box = { x: wr.x, y: wr.y, w: wr.w, h: wr.h }; }
      }
      if (!wn) return;
      edit(function () {
        var objs = cv().objs, at = objs.indexOf(s);
        t.x = box.x; t.y = box.y; t.w = box.w; t.h = box.h; if (s.rot) t.rot = s.rot; else delete t.rot; t.wn = wn; delete t.wo;
        if (t.k === "pic") { delete t.fit; delete t.crop; }               // the picture covers its window; Move the picture crops it there
        objs.splice(objs.indexOf(t), 1); at = objs.indexOf(s); objs.splice(at, 1, t);      // it stands where the shape stood
        objs.forEach(function (l) { if (isLine(l)) ["j1", "j2"].forEach(function (e) { if (l[e] && l[e].id === s.id) delete l[e]; }); });      // a line joined to the shape stays where it is, free
        E.sel = [t.id]; E.changed = true;
      });
      say("It shows through the shape.");
    }
    // ---- the card Window on a dashboard's chart tile and block tile (plan step SH4; observation 274: the core row "shwin" says on for
    // dashboards). The slide's own card (`wnSec`), its values through the dashboard (`O_DASH.api.win`): the tile's window (Shape, the
    // same gallery) and how what shows through stands (Across, Up and down, Zoom); one step of its Undo each
    // (a function, never a `var`: the editing screen's parts are declarations, run before their place in the script is reached)
    function wnTile() {
      return { cur: function () { return dAbout(); }, put: function (p) { var ok = false; try { ok = O_DASH.api.win("p", p); } catch (e) {} dFresh(); if (ok) { dashSay(true); say(p ? "It shows through the shape." : "It stands in its box again."); } if (E.panel) E.panel.paint(); } };
    }
    function wnTileGet(k) { var a = dAbout(); if (!a) return undefined; var m = C.win.move(a.wo) || [0, 0, 1]; return k === "wn.x" ? Math.round(m[0] * 100) : k === "wn.y" ? Math.round(m[1] * 100) : Math.round(m[2] * 100); }
    function wnTileSet(k, v) { var n = +v; if (!isFinite(n)) return; try { O_DASH.api.win(k.slice(3), n / 100); } catch (e) {} }
