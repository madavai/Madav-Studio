    /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
    offers: dmAct, dMany, dmFrameOn, dmPanel, dmSay, dmSecs
    uses head.js: C, copy, E, el, IC, icon, O_DASH, P, T
    uses screen.js: layout, say
    uses dash.js: dashAct
    uses steps.js: act
    uses panel.js: colourRow, paneFrame
    uses dashpanel.js: dashPanel, dColourDef, dFresh, dInkWords, dSnapOn, dTheme, tileSizeSec
    uses pane.js: lookFx, lookSecs, paneSecs, paneWear
    uses files.js: arrangeSec, fxRead, fxSec, fxWrite
    */
    // ---- several tiles chosen on a dashboard (step PC1b, the points B9 and B10): Shift and a press, a frame drawn round them, Ctrl+A or a
    // finger's "Choose with others" choose them in the engine (views/lib/widgets/several.js); here the one pane shows what they share, in the
    // form several things of a slide have: Arrange (the slide's own rows Align and Distribute on a free canvas, and Same width, Same height,
    // Fill the row), Size, and the one maker of the look cards. A value they do not share says Mixed; a value set goes to all, one step.
    function dMany() { if (E.dMn === undefined) { try { E.dMn = O_DASH.api.many() || null; } catch (e) { E.dMn = null; } } return E.dMn; }
    function dmShared(fn) { var M = dMany(); if (!M) return { v: undefined }; var a = M.tiles.map(fn), one = JSON.stringify(a[0] === undefined ? null : a[0]); return a.every(function (v) { return JSON.stringify(v === undefined ? null : v) === one; }) ? { v: a[0] } : { v: undefined, mixed: true }; }
    function dmLook(n) { return dmShared(function (t) { return t.look[n]; }); }
    function dmPut(k, v, o) { var ok = false; try { ok = O_DASH.api.manyLook(k, v, o || {}); } catch (e) {} dFresh(); if (E.panel) E.panel.paint(); return ok; }
    // how several tiles are asked by the one maker of the look cards, as one tile is (`tileLook`)
    function dmLookX() {
      var val = function (n) { var s = dmLook(n); return s.v === undefined ? "" : s.v; }, list = function () { var s = dmLook("fx"); return Array.isArray(s.v) ? copy(s.v) : []; }, hexOf = function (v) { var df = dColourDef(); return v === "brand" && df ? df.hex : C.ink(v, C.palette()); };
      var AX = { list: list, change: function (fn) { var l = list(), r = fn(l); if (Array.isArray(r)) l = r; dmPut("fx", l.length ? l.slice(0, 8) : undefined); dashPanel(); }, ink: function (v) { return { hex: C.ink(v, C.palette()), words: dInkWords(v) }; }, theme: null };
      return { k: function (n) { return "t." + n; }, id: function (n) { return "ed-dt-" + n; }, val: val, said: function (v) { return T(dInkWords(v)); }, asIs: "As the tile has it", open: "fill",
        colour: function (n, label, none, when) { return colourRow({ key: function (k) { return "t." + k; }, fa: function (k) { return k === "fill" ? function () { return +val("fa") || 0; } : null; }, val: val, unset: function (k) { return { hex: "", words: dmLook(k).mixed ? "Mixed" : none }; }, ink: function (v) { return hexOf(v); }, name: function (v) { return dInkWords(v); }, theme: null }, n, label, "ed-dt-" + n, when); },
        fx: function () { return fxSec(null, lookFx(), AX); } };
    }
    function dmKeys(s) { var out = []; s.rows.forEach(function (r) { [r.key].concat(r.keys || [], r.ctl === "flags" ? r.opts.map(function (o) { return o[0]; }) : []).forEach(function (k) { if (/^t\.[a-z0-9]+$/.test(String(k))) out.push(k.slice(2)); }); }); return out; }
    function dmSecs(M) {
      var S = {}, arr = arrangeSec([], true);
      // a slide's own card Arrange, with the row Together first: in rows that row alone, for the order is the page's
      arr.rows = [{ ctl: "words", key: "together", label: "Together", id: "ed-dm-tog", cols: 3, opts: [["samew", "Same width", "As wide as the first one chosen"], ["sameh", "Same height", "As high as the highest"], ["fill", "Fill the row", "Side by side, one height, the last one ending at the page's edge"]],
        pics: { samew: "stretch-horizontal", sameh: "stretch-vertical", fill: "columns-3" }, act: function (ctx, k) { act(k); } }].concat(M.free ? arr.rows.filter(function (r) { return r.key === "align" || r.key === "dist"; }) : []);
      arr.rows.forEach(function (r) { if (r.key === "dist") r.off = function () { var m = dMany(); return !m || m.n < 3; }; }); S.arrange = arr;
      S.size = tileSizeSec(M.free, M.sizes, function () { var w = dmShared(function (t) { return M.free ? t.at && t.at[2] : t.size; }); return w.mixed ? T("Mixed") : w.v == null ? "" : (M.free ? w.v : parseInt(String(w.v).slice(1), 10)) + " " + T("columns"); });
      lookSecs(dmLookX()).forEach(function (s) {
        var ks = dmKeys(s), said = s.summary; s.summary = function () { return ks.some(function (k) { return dmLook(k).mixed; }) || (s.id === "fx" && dmLook("fx").mixed) ? T("Mixed") : typeof said === "function" ? said.apply(null, arguments) : ""; };
        s.rows.forEach(function (r) { if (r.ctl === "num" && /^t\./.test(r.key || "") && dmLook(r.key.slice(2)).mixed) r.place = "Mixed"; }); S[s.id] = s;
      });
      return S;
    }
    function dmCtx() {
      var free = function () { var M = dMany(); return !!M && M.free; };
      return {
        get: function (k) {
          var p = k.split("."); if (k === "d.snap") return dSnapOn(); if (k === "d.size") return dmShared(function (t) { return t.size; }).v;
          if (p[0] === "at") return free() ? dmShared(function (t) { return t.at ? t.at[p[1] === "w" ? 2 : 3] : undefined; }).v : undefined;
          if (k === "t.pad") { var pd = dmLook("pad").v; return pd != null && pd !== "" ? Math.round(pd * 96) : undefined; }
          if (p[0] === "fx") { var fe = (dmLook("fx").v || [])[+p[1]]; return fe ? fxRead(fe, p[2]) : undefined; }
          return p[0] === "t" ? dmLook(p[1]).v : undefined;
        },
        set: function (k, v, o) {
          o = o || {}; var p = k.split("."), said = "";
          if (k === "d.snap") { O_DASH.api.snapSet(!!v); say(v ? "Tiles land on whole columns and rows." : "Tiles land freely, a quarter of a column at a time."); return; }
          if (p[0] === "at" || k === "d.size") { if (o.live || v === "" || v == null) return; try { said = O_DASH.api.manyDo(k === "at.h" ? "h" : "w", k === "d.size" ? v : +v); } catch (e) {} dFresh(); dmSay(said); if (E.panel) E.panel.paint(); return; }
          if (p[0] === "fx") { if (o.cancel) { dmPut("fx", undefined, o); return; } var fl = copy(dmLook("fx").v || []), fe = fl[+p[1]]; if (fe) { fxWrite(fe, p[2], v); dmPut("fx", fl, o); } return; }
          if (k === "t.pad") v = v === "" || v == null ? undefined : Math.round(Math.max(0, Math.min(96, +v)) / 96 * 100) / 100;
          else if (/^(c|hl|fill|fill2|ln)$/.test(p[1]) && v && !o.cancel) { var df = dColourDef(); v = df && String(v).toUpperCase() === String(df.hex).toUpperCase() ? "brand" : v; }
          dmPut(p[1], v, o);
        },
        changed: function (k) { var M = dMany(), p = k.split("."); return !!M && p[0] === "t" && M.tiles.some(function (t) { return (p[1] === "style" ? ["b", "i", "u", "s"] : [p[1]]).some(function (x) { return t.set.indexOf(x) >= 0; }); }); },
        back: function (k) { var p = k.split("."); if (p[0] === "t") (p[1] === "style" ? ["b", "i", "u", "s"] : [p[1]]).forEach(function (x) { dmPut(x, undefined); }); },
        say: function (t) { say(t); }
      };
    }
    // the pane while several are chosen: built anew where another set is chosen or another value is no more shared -> whether it stands
    function dmPanel() {
      var M = dMany(); if (!M || E.layOn) return false; var mix = ["font", "pt", "b", "i", "u", "s", "c", "hl", "al", "fill", "fill2", "fa", "pad", "ln", "lw", "ld", "r", "sh", "fx"].filter(function (n) { return dmLook(n).mixed; });
      var kind = "tiles:" + M.ids.join() + ":" + (M.free ? 1 : 0) + ":" + mix.join() + ":" + (dmLook("fx").v || []).map(function (e) { return e.t; }).join() + ":" + (dSnapOn() ? 1 : 0), focus = document.activeElement && E.pane.contains(document.activeElement) ? document.activeElement.id : "";
      if (E.panelKind === kind && E.panel) E.panel.paint();
      else {
        var old = E.pane.querySelector(".ed-pb"), top0 = /^tiles:/.test(E.panelKind || "") && old ? old.scrollTop : 0; E.panelKind = kind; var body = paneFrame();
        E.panel = P.panel.build(body, paneWear(paneSecs({ M: M }), "many"), dmCtx(), { kind: "tiles", of: "many", colour: dColourDef, theme: dTheme, who: function () { var M1 = dMany(); return M1 ? M1.ids.join() : ""; } });
        requestAnimationFrame(function () { if (E.panel) E.panel.measure(); body.scrollTop = top0; if (window.innerWidth <= 760) layout(false); }); if (focus) { var f = document.getElementById(focus); if (f) f.focus({ preventScroll: true }); }
      }
      var H = E.headActs; if (H) {
        H.textContent = ""; [["ed-hdup", C.IC.dup, "Duplicate", "dup", ""], ["ed-hdel", C.IC.remove, "Delete", "remove", " bad"]].forEach(function (x) { var b = el("button", { type: "button", class: "ib ed-ha" + x[4], id: x[0], title: T(x[2]), "aria-label": T(x[2]) }, [icon(x[1])]); b.addEventListener("click", function () { dashAct(x[3]); }); H.appendChild(b); });
        E.headIc.textContent = ""; E.headIc.appendChild(icon(IC.lrows)); E.headN.textContent = M.n + " " + T("tiles"); E.headN.removeAttribute("translate"); E.headW.textContent = T("On this dashboard"); E.headW.removeAttribute("translate");
      }
      return true;
    }
    // a frame drawn from an empty place of the dashboard, its margins too: the tiles that stand whole in it are chosen; with Shift beside those chosen before. A press there that does not move ends what a finger chose with others
    function dmFrameOn() {
      E.dashN.addEventListener("pointerdown", function (e) {
        if (e.button || E.shut || E.tool || E.hand || E.brush || E.trigIn || E.dStepIn || (e.pointerType === "touch")) return;
        var path = e.composedPath(), i, n; for (i = 0; i < path.length && path[i] !== E.dashN; i++) { n = path[i]; if (n.nodeType === 1 && n.matches && n.matches("[data-wg],a,button,input,select,textarea,label,summary,[contenteditable],[role=button],[role=tab],[role=slider],[draggable=true],.wg-joins,.mn,.ed-wrap,h1,h2,p")) return; }
        var box = E.dashN.getBoundingClientRect(); if (e.clientX - box.left > E.dashN.clientWidth) return;      // its own bar to scroll by
        var x0 = e.clientX, y0 = e.clientY, sc0 = E.dashN.scrollTop, m = null, r = null; if (E.layer.contains(document.activeElement) && document.activeElement.blur) document.activeElement.blur(); e.preventDefault();
        function mv(ev) {
          var top0 = y0 + sc0 - E.dashN.scrollTop, x = Math.min(x0, ev.clientX), y = Math.min(top0, ev.clientY), w = Math.abs(ev.clientX - x0), hh = Math.abs(ev.clientY - top0); if (!m && w + hh < 6) return;
          if (!m) m = document.body.appendChild(el("i", { class: "ed-mq", id: "ed-dmq" })); r = [x, y, w, hh]; m.style.cssText = "position:fixed;z-index:99;left:" + x + "px;top:" + y + "px;width:" + w + "px;height:" + hh + "px";
          if (ev.clientY > box.bottom - 40) E.dashN.scrollTop += 14; else if (ev.clientY < box.top + 40) E.dashN.scrollTop -= 14;
        }
        function end(ev) {
          off(); if (m) m.remove(); if (ev.type === "pointercancel") return; var api = O_DASH.api;
          if (r) api.manyFrame(r, ev.shiftKey); else if (!ev.shiftKey) { api.withOff(); api.choose(""); } dFresh(); dashPanel();
        }
        function key(ev) { if (ev.key === "Escape") { ev.stopPropagation(); off(); if (m) m.remove(); } }
        function off() { window.removeEventListener("pointermove", mv, true); window.removeEventListener("pointerup", end, true); window.removeEventListener("pointercancel", end, true); window.removeEventListener("keydown", key, true); }
        window.addEventListener("pointermove", mv, true); window.addEventListener("pointerup", end, true); window.addEventListener("pointercancel", end, true); window.addEventListener("keydown", key, true);
      });
      E.dashN.addEventListener("click", function (e) { if (E.shut) return; var p = e.composedPath(), i; for (i = 0; i < p.length && p[i] !== E.dashN; i++) if (p[i].nodeType === 1 && p[i].matches && p[i].matches("[data-wg],a,button,input,label,[role=button]")) return; if (O_DASH.api.withOff()) say("The tiles chosen stay chosen: change them in the panel, or drag them."); });      // a finger's press beside the tiles
    }
    // what an act on the tiles says: done, with its Undo; or why nothing moved, without one
    function dmSay(r) { if (r && r.said) say(r.said, r.ok ? null : { undo: false }); }
    // the acts of the slide's keys and of the card Arrange on several tiles -> true: handled
    function dmAct(n) {
      var M = dMany(); if (!M) return false; var api = O_DASH.api, said = null;
      if (/^(a(left|center|right|top|middle|bottom)|dh|dv|samew|sameh|fill)$/.test(n)) { try { said = api.manyDo(n); } catch (e) {} dFresh(); dmSay(said); dashPanel(); return true; }
      if (/^(front|back|fwd|bwd)$/.test(n)) { say("Choose one tile to change its order. The arrow keys move these together."); return true; }
      return false;
    }
