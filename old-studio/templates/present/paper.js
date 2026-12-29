  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: calmed, kindOf, raster, written, XC
  uses deck.js: el, F, FONT, framedIds, here, HOSTED, PAGES, PX, R, S, SH, SW, titleOf, XE (set)
  uses mode.js: heads, on, pzSay, root
  uses pages.js: dashApp, dashOff, shownNo, specialBox
  uses paging.js: PG, pgCut, pgGrid, pgName, pgShow, pgTab, pgTabs, plainOf
  uses show.js: groundOf, nameOf, noteOf
  uses shapes.js: brandOn, plTiles
  uses export.js: xml, zip
  */
  // ---- on paper and as pictures (step HD1; the owner's points B76, B80, P90, P91, P92): the slides and a dashboard's pages exactly as they
  // are presented, each once, light, finished and still, with no control and nothing of the app; words stay words. One maker, `sheets`, for
  // every way out of it: the PDF, the browser's own print, handouts and notes pages, a picture of a slide.
  //   sheets(ids, o, tell) -> a promise of [{ id, name, body, css: [texts], at: { attributes } }]: `ids` as the show has them, a dashboard
  //          its pages (PORTAL.dashfit's one rule); o.ends: with the cover and the closing they have; o.cover: { title, by, date }; o.code: the code
  //          to the live version in a free corner of each (a dashboard's report has it on its cover sheet, a picture none)
  //          o.said: a slide's long chart says how many of it are not printed; o.rest: what a dashboard's long charts and tables hold beyond their first part follows on sheets of its own (`parts9`)
  //   A slide of one's own is the drawing its files are written from (`_cvExport`); a cover and a closing the show's (`specialBox`); a
  //   dashboard itself, laid as its slide lays it, each page a copy; the theme's Main around it the canvas's one small drawing (`mini`).
  var XC = null;                                                    // the cover's words while its sheet is drawn
  function kindOf(id) { return id.charAt(0) === "@" ? "end" : /^slide-/.test(id) ? "slide" : /^page-/.test(id) ? "dash" : ""; }
  function calmed(host, most) {                                      // the page stands: its rows read, nothing of it still changing
    return new Promise(function (ok) {
      var sr = host.shadowRoot, t0 = Date.now(), last = t0, mo = new MutationObserver(function () { last = Date.now(); }); mo.observe(sr, { childList: true, subtree: true, attributes: true });
      (function look() {
        var n = Date.now(), wait = sr.querySelector(".wg-reading,.wg-late,.sh-reading,.mdi-wait,[data-due]"); if ((!wait && n - last > 140) || n - t0 > (most || 8000)) { mo.disconnect(); ok(); } else setTimeout(look, 30);
      })();
    });
  }
  // a copy of what stands, for a page that runs nothing: a field as its value, a live object as its
  // still, an icon at rest; no tool, and no sentence that says what a click does (the owner's choice; the rest of it stays as written)
  var GONE = "script,style,.wg-hh,.wg-from,.wg-more,.wg-hpop,.wg-skb,.wg-skp,.wg-sktray,.wg-gripi,.wg-tallh,.idm,.wg-dl,.wg-menu,.wg-quick,.wg-size,.wg-what:not(.on),.wg-wreset,.tip,.pop,.app-only,button.btn,button.os-open,button.dl-play,input,textarea,.xp-titlerow,.xp-tabrow,.filters,.xp-line .chips,.wg-toolrow,.wg-splay,.cv-guess,.wg-playcap,.wg-pvfun,.wg-pvft>.muted";
  function copied(node) {
    var c = node.cloneNode(true), o9 = node.querySelectorAll("[data-wg][data-out]"), a = node.querySelectorAll("select"), b = c.querySelectorAll("select");
    // what a hand moves sideways inside its tile stands whole, smaller: paper is not scrolled
    var all = c.querySelectorAll("*"); Array.prototype.forEach.call(node.querySelectorAll("*"), function (x, i) { if (x.scrollWidth > x.clientWidth + 2 && x.clientWidth > 40 && /auto|scroll/.test(getComputedStyle(x).overflowX) && all[i].firstElementChild) all[i].firstElementChild.style.zoom = x.clientWidth / x.scrollWidth; });
    Array.prototype.forEach.call(a, function (x, i) {
      var n = el("b", { text: x.selectedIndex >= 0 ? x.options[x.selectedIndex].textContent : "" }); n.style.fontWeight = "var(--fw-500)";
      b[i].parentNode.replaceChild(n, b[i]);
    });
    Array.prototype.forEach.call(c.querySelectorAll("[data-wg][data-out]"), function (x, i) { x.textContent = ""; x.style.minHeight = o9[i].offsetHeight + "px"; });      // a tile of another page keeps its place and nothing else
    Array.prototype.forEach.call(c.querySelectorAll("iframe.cv-html"), function (f) { var st = f.parentNode && f.parentNode.querySelector(".cv-htmls"); if (st) st.style.visibility = ""; f.remove(); });
    [GONE, ".wg-pvfl0:only-child"].forEach(function (q) { Array.prototype.forEach.call(c.querySelectorAll(q), function (x) { x.remove(); }); });
    var w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT, null), said = [], t; while ((t = w.nextNode())) if (/\bclick/i.test(t.nodeValue) && !(t.parentNode.closest && t.parentNode.closest('[translate="no"],.cv-o'))) said.push(t);
    said.forEach(function (x) {
      x.nodeValue = x.nodeValue.replace(/[^.!?]*\bclick[^.!?]*(?:[.!?]+|$)/gi, function (s) {
        var end = /[.!?]+\s*$/.exec(s), lead = /^\s*/.exec(s)[0], p = s.replace(/[.!?]+\s*$/, "").split(/\s*(?:;| · )\s*/).filter(function (q) { return q.trim() && !/\bclick/i.test(q); });
        return p.length ? lead + p.join("; ").trim() + (end ? end[0] : "") : "";
      });
    });
    Array.prototype.forEach.call(c.querySelectorAll("[title]"), function (x) { x.removeAttribute("title"); });
    return c;
  }
  // the further parts of the long charts and tables among these tiles ("1 to 10 of 40"), so paper holds all of them (step S17-Fc, point F265): each is turned
  // by its own arrows, a copy of each part but the one that stands taken, and turned back. One of more than MOST further parts ends there and says how
  // many of it are left out, so a chart of thousands prints no book -> a promise of [{ node, w, h }], a tile's parts one after another
  var MOST = 10;
  // what the words under a chart say, "11 to 20 of 36" in any language -> { n: how many stand there, all }
  function spanOf(node) { var n = node.querySelector(".pager .count"), x = n ? (n.textContent.match(/\d[\d.,\u202f\u00a0]*/g) || []).map(function (t) { return +t.replace(/\D/g, ""); }) : []; return x.length > 2 ? { n: x[1] - x[0] + 1, all: x[2] } : { n: 0, all: 0 }; }
  function unsaid(node, left) { var n = node.querySelector(".pager .count"); if (n && left > 0) n.textContent += " \u00b7 " + S.lang.t(String(left).replace(/\B(?=(\d{3})+$)/g, ",") + (left === 1 ? " is not printed" : " are not printed")); }
  function parts9(host, ids) {
    function tile(id) { return pgGrid(host).querySelector(':scope>[data-wg="' + CSS.escape(id) + '"]'); }
    function turn(id, back) { var t = tile(id), b = t ? t.querySelectorAll(".pager>button.pg") : [], x = b[back ? 0 : b.length - 1]; if (!x || x.disabled) return false; x.click(); return true; }
    var L = ids.filter(function (id) { var t = tile(id); return !!t && !!t.querySelector(".pager>button.pg:not(:disabled)"); }).map(function (id) { var x = spanOf(tile(id)), a = { id: id, was: 0, on: true, got: [], left: x.all - x.n }; while (turn(id, true)) a.was++; return a; }), k = 0; if (!L.length) return Promise.resolve([]);
    function take() {
      return calmed(host).then(function () {
        L.forEach(function (a) { var t = a.on && k !== a.was ? tile(a.id) : null; if (!t) return; t.style.alignSelf = "start"; a.left -= spanOf(t).n; a.got.push({ node: copied(t), w: t.offsetWidth, h: t.offsetHeight }); t.style.alignSelf = ""; });
        k++; L.forEach(function (a) { if (a.on) a.on = a.got.length < MOST && turn(a.id); });
        return L.some(function (a) { return a.on; }) ? take() : null;
      });
    }
    return take().then(function () { L.forEach(function (a) { if (a.got.length) unsaid(a.got[a.got.length - 1].node, a.left); while (turn(a.id, true)); for (var i = 0; i < a.was; i++) turn(a.id); }); return calmed(host); }).then(function () { return [].concat.apply([], L.map(function (a) { return a.got; })); });
  }
  function hostCss(host) { return Array.prototype.map.call(host.shadowRoot.querySelectorAll("style:not([data-sh])"), function (s) { return s.textContent; }).concat((host.shadowRoot.__sh || []).map(function (x) { return x[1]; })); }
  function hostAt(host, more) { var o = {}; Array.prototype.forEach.call(host.attributes, function (a) { if (/^data-/.test(a.name) && !/^data-(came|theme|still)$/.test(a.name)) o[a.name] = a.value; }); o["data-theme"] = "light"; return Object.assign(o, more || {}); }
  function sheetBox(css) { var n = el("div", { class: "pp-in" }); n.style.cssText = "position:relative;overflow:hidden;width:" + SW + "px;height:" + SH + "px;" + (css || ""); return n; }
  // the code to the live version (plan row F11) in the first free corner of a sheet, never on a thing of it (step FX27's one rule)
  function sheetCode(box, id, rects) {
    var L = PORTAL.liveCode ? PORTAL.liveCode(id) : null, z = 90, c = L ? PORTAL.livecode.corner(rects, SW, SH, z, 14) : null; if (!c) return !L;
    var a = el("a", { class: "pp-code", href: L.url, rel: "noopener noreferrer" }); a.style.cssText = "position:absolute;left:" + c[0] + "px;top:" + c[1] + "px;width:" + z + "px;height:" + z + "px"; a.innerHTML = PORTAL.livecode.svg(L.code, { px: z, label: "The live version" }); box.appendChild(a); return true;
  }
  function rectsIn(box, sel) { var B = box.getBoundingClientRect(), k = SW / (B.width || SW); return Array.prototype.map.call(box.querySelectorAll(sel), function (n) { var r = n.getBoundingClientRect(); return [(r.left - B.left) * k, (r.top - B.top) * k, r.width * k, r.height * k]; }).filter(function (r) { return r[2] > 1 && r[3] > 1; }); }
  // the slides as they are written: with the cover and the closing their presentation has, or the theme they wear
  function written(ids) {
    var xe = S.decks && S.decks.ends ? S.decks.ends.play(ids) : null; if (!ids.some(function (x) { return kindOf(x) === "slide"; })) return ids;
    return xe ? (xe.cover && !xe.cover.off ? ["@cover"] : []).concat(ids, xe.closing && !xe.closing.off ? ["@closing"] : []) : framedIds(ids);
  }
  // o.plan: a dashboard's pages for slides, each as high as its slide holds without making it smaller, measured, not copied: [{ id, tab, name, k, of, ids (as `pgCut` has them), says, whole (its names), at: { a tile's id: [x, y, w, h] } }], parts of the Main's place for content
  function sheets(ids, o, tell) {
    o = o || {}; tell = tell || function () {};
    var xe = S.decks && S.decks.ends ? S.decks.ends.play(ids) : null, gnd = groundOf(ids[0] || null), chosen = gnd && !gnd.own ? gnd : null, slidesN = ids.filter(function (x) { return kindOf(x) === "slide"; }), list = ids.filter(kindOf), was = {}, out = [], here0 = here(), codeless = false, D = root;
    if (o.ends) list = written(list);
    // the numbers are the presentation's one count (step PS1): a slide by itself has the one it has among its own, or in the show it is printed from (`o.nos`, point F263: a show may hold several presentations)
    var one = slidesN.length === 1 && S.decks.deckOf(slidesN[0].slice(6)), ct = o.nos || (one && !o.ends) ? o.nos || S.decks.counts(one.id) : S.decks.count(slidesN, list[0] === "@cover");
    function numbered(N, text) { var n = el("p", { class: "pp-num", text: text }); n.style.cssText = "position:absolute;margin:0;display:flex;align-items:center;left:" + N.x * PX + "px;top:" + N.y * PX + "px;width:" + N.w * PX + "px;height:" + N.h * PX + "px;font-size:" + N.pt / 72 * PX + "px;color:" + (N.c || "var(--tx2)"); return n; }
    var off = el("div", { class: "pz-room", "aria-hidden": "true" }), veil = el("div", { class: "pp-veil", role: "status", text: "Preparing the pages\u2026" }), hidN = D.hasAttribute("data-plain-out"); off.style.cssText = "position:fixed;left:-30000px;top:0;visibility:hidden";
    function aside(view) {
      var h = S.mount(view); if (!(view in was)) was[view] = { hidden: h.hidden, css: h.style.cssText, present: h.hasAttribute("data-present"), titled: h.hasAttribute("data-pz-titled"), theme: h.getAttribute("data-theme") };
      dashOff(h); h.setAttribute("data-theme", chosen && chosen.dark ? "dark" : "light"); h.hidden = false; h.setAttribute("data-present", ""); h.setAttribute("data-export", ""); h.style.cssText = "position:fixed;left:-30000px;top:0;visibility:hidden;width:1600px"; return h;
    }
    function back() {
      Object.keys(was).forEach(function (v) { var h = S.hosts[v], w = was[v]; h.hidden = w.hidden; h.style.cssText = w.css; ["data-export", "data-sheet"].forEach(function (a) { h.removeAttribute(a); }); if (!w.present) h.removeAttribute("data-present"); if (!w.titled) h.removeAttribute("data-pz-titled"); h.removeAttribute("data-pz-dash"); /* measured: the page is laid by its own window again */ if (w.theme === null) h.removeAttribute("data-theme"); else h.setAttribute("data-theme", w.theme); });
      if (PG) PG.held = false; if (!hidN) D.removeAttribute("data-plain-out"); XE = XC = null; off.remove(); if (here() !== here0) location.replace("#" + here0);
      Object.keys(was).forEach(function (v) { S.hosts[v].dispatchEvent(new CustomEvent("pz-measure")); }); S.reframe(); veil.remove();
    }
    function ended(w) {                                              // a cover or a closing, as the show draws it, its things at rest
      var b = specialBox(w), box = sheetBox("font-family:" + FONT); brandOn(box); b.style.position = "absolute"; box.appendChild(b); off.appendChild(box);
      var N9 = (F.plan || {}).num; if (w === "cover" && ct.cover && N9 && !N9.off) box.appendChild(numbered(N9, ct.reads === "nof" ? ct.cover + " of " + ct.last : ct.reads === "page" ? "Page " + ct.cover : String(ct.cover)));
      var got = { id: "@" + w, name: nameOf("@" + w), css: [document.getElementById("shell-style").textContent.replace(/:root/g, ":host")], at: { "data-theme": "light" }, box: box };
      out.push(got); return Promise.resolve();
    }
    function slide(id) {
      var host = aside(R[id].view), a = { k: ct.of[id] || 0, cnt: ct.last, chosen: chosen ? chosen.a : "" }, got = { id: id, name: nameOf(id) }; out.push(got);
      host._cvExport(a);
      return PORTAL.icons && PORTAL.icons.ready ? PORTAL.icons.ready().then(done, done) : done();
      function done() {
        return calmed(host).then(function () {
          var X = host._cvExport(a), box = sheetBox("background:" + (chosen ? chosen.css : "#FFFFFF")), k = Math.min(SW / (X.w * X.px), SH / (X.h * X.px)), L, hold;
          PORTAL.slideKit.fit(X.layer); L = copied(X.layer); if (o.said) { var turns = X.layer.querySelectorAll(".pager"); Array.prototype.forEach.call(L.querySelectorAll(".pager"), function (n, j) { var x = spanOf(n.parentNode); if (turns[j] && turns[j].querySelector("button.pg:not(:disabled)")) unsaid(n.parentNode, x.all - x.n); }); }      // a slide is one page: a long chart's other parts are not on paper, and it says how many
          var lw = X.w * X.px * k, lh = X.h * X.px * k;
          if (!chosen) box.style.background = L.style.background || "#FFFFFF"; L.style.transformOrigin = "0 0"; L.style.transform = "translate(" + (SW - lw) / 2 + "px," + (SH - lh) / 2 + "px) scale(" + k + ")"; L.style.position = "absolute"; L.style.left = L.style.top = "0px"; box.appendChild(L);
          if (X.filt) { hold = el("p", { class: "pp-said" }, [el("b", { text: "Filtered" }), " " + X.filt]); hold.style.cssText = "position:absolute;left:" + F.title.x * PX + "px;right:" + F.title.x * PX + "px;bottom:6px;margin:0;font-size:12px;color:var(--tx2)"; box.appendChild(hold); }
          got.box = box; got.css = hostCss(host); got.at = hostAt(host); got.rects = rectsIn(X.layer, ".cv-o").map(function (r) { return [(SW - lw) / 2 + r[0] * lw / SW, (SH - lh) / 2 + r[1] * lh / SH, r[2] * lw / SW, r[3] * lh / SH]; });
        });
      }
    }
    // a dashboard: drawn at its own address (its view draws the one the address names), laid as its slide lays it, a copy of each of its pages
    function dash(id) {
      if (here() !== id) location.replace("#" + id);
      return new Promise(function (ok) { var t0 = Date.now(); (function look() { var h = S.hosts[R[id].view]; if ((h && here() === id && h._cvBoard && pgGrid(h)) || Date.now() - t0 > 12000) ok(); else setTimeout(look, 40); })(); }).then(function () {
        var host = aside(R[id].view); host.setAttribute("data-sheet", ""); host.setAttribute("data-pz-titled", ""); plTiles(host);
        return calmed(host).then(function () {
          if (!pgGrid(host)) return null;
          var tab0 = pgTab(host), long = pgTabs(host).map(function (b) { return b.textContent.trim(); }).sort(function (x, y) { return y.length - x.length; })[0] || "", base0 = PAGES[id] ? PAGES[id].title : S.title(id), p = heads(base0 + (long ? ": " + long : ""), "", F.title.w, 1), m = p.tall || p.box, L = pgCut(host, id, m, o.plan ? 1 : 0), wr = S.slides.wear({ theme: "" }), i = 0;
          var NM = (F.plan || {}).num, at = { x: m.x * PX, y: m.y * PX, w: m.w * PX, h: m.h * PX };
          return (function next() {
            if (i >= L.length) { pgShow(host, tab0); PORTAL.dashfit.cut(pgGrid(host), null); dashOff(host); return null; }
            var pg = L[i++]; tell("Drawing page " + i + " of " + L.length + ": " + pgName(pg, true) + "\u2026"); pgShow(host, pg.tab);
            return calmed(host).then(function () {
              var app = dashApp(host), grid = pgGrid(host), box = sheetBox("background:" + (chosen ? chosen.css : F.ground || "#FFFFFF")), fr, name = pgName(pg);
              PORTAL.dashfit.lay(app, at, { whole: true, measure: function () { host.setAttribute("data-pz-dash", ""); if (grid) PORTAL.dashfit.cut(grid, pg.ids, pg.ids && PORTAL.dashfit.room(app, grid, at)); host.dispatchEvent(new CustomEvent("pz-measure")); } }); if (grid && PORTAL.dashfit.fill && grid.classList.contains("wg-free")) PORTAL.dashfit.fill(grid);
              var ar = app.getBoundingClientRect(), ox = parseFloat(app.style.left) - ar.left, oy = parseFloat(app.style.top) - ar.top;
              function placed(t) { var r = t.getBoundingClientRect(); return [ox + r.left, oy + r.top, r.width, r.height]; }
              var stand = grid ? Array.prototype.slice.call(grid.querySelectorAll(":scope>[data-wg]:not([data-out])")) : [];
              if (o.plan) { var pl = {}; stand.forEach(function (t) { var b = placed(t); pl[t.getAttribute("data-wg")] = [(b[0] - at.x) / at.w, (b[1] - at.y) / at.h, b[2] / at.w, b[3] / at.h]; }); out.push({ id: pg.id, tab: pg.tab, name: pg.name, k: pg.k, of: pg.of, ids: pg.ids, says: pgName(pg), whole: pgName(pg, true), at: pl }); return next(); }
              fr = PORTAL.canvas.mini({ theme: wr.doc, slide: { title: name, lead: "", objs: [], own: { num: { hide: 1 } }, bg: chosen ? chosen.a : "" }, colours: wr.colours, files: wr.files }, SW, { now: true, face: "light" });
              if (fr) { fr.style.position = "absolute"; if (chosen && fr.firstChild) fr.firstChild.style.background = "none"; box.appendChild(fr); }
              box.appendChild(copied(app)); if (NM && !NM.off) box.appendChild(numbered(NM, String((NM.start || 1) + out.length)));
              out.push({ id: pg.id, name: pgName(pg, true), tab: pg.k === 1 ? pg.name : "", box: box, css: hostCss(host), at: hostAt(host), dash: id, rects: [[F.title.x * PX, F.title.y * PX, F.title.w * PX, F.title.h * PX], [0, SH - 60, 160, 60]].concat(stand.map(placed)) });
              if (!o.rest) return next();
              return parts9(host, stand.map(function (t) { return t.getAttribute("data-wg"); })).then(function (more) {      // what its long charts hold beyond the page, on sheets of their own after it
                var GAP = 16, high = more.length ? PORTAL.dashfit.room(app, pgGrid(host), at) : 0;
                (more.length ? PORTAL.dashfit.pack(more, high * PORTAL.dashfit.TALL, GAP) : []).forEach(function (rows) {
                  var b9 = box.cloneNode(true), g9 = b9.querySelector(".wg-grid"), tall = -GAP, no = b9.querySelector(".pp-num"), k9; g9.textContent = ""; g9.classList.remove("wg-free", "wg-fine"); g9.setAttribute("data-rest", "");
                  rows.forEach(function (r) { tall += GAP + Math.max.apply(null, r.map(function (x) { return more[x].h; })); r.forEach(function (x) { var n = more[x].node; n.style.cssText += ";position:relative;inset:auto;margin:0;flex:none;box-sizing:border-box;width:" + more[x].w + "px"; g9.appendChild(n); }); });
                  k9 = tall > high ? high / tall : 1; g9.style.cssText += ";display:flex;flex-wrap:wrap;align-items:flex-start;gap:" + GAP + "px;margin:0;min-height:0;height:auto;transform-origin:50% 0;transform:" + (k9 < 1 ? "scale(" + k9 + ")" : "none");
                  if (no) no.textContent = String((NM.start || 1) + out.length); out.push({ id: pg.id, name: pgName(pg, true), tab: "", box: b9, css: hostCss(host), at: hostAt(host), dash: id, rects: [] });
                });
                return next();
              });
            });
          })();
        });
      });
    }
    if (PG) PG.held = true; document.body.appendChild(veil); document.body.appendChild(off); D.setAttribute("data-plain-out", ""); XE = xe; XC = o.cover || null;
    var i = 0, MANY = 4;                                              // slides drawn side by side: most of the time is waiting for their figures
    function go() {
      if (i >= list.length) return null;
      var k = kindOf(list[i]), run = [list[i]]; if (k === "slide") while (run.length < MANY && kindOf(list[i + run.length] || "") === "slide") run.push(list[i + run.length]);
      if (k !== "dash") tell(list.length > 1 ? "Drawing page " + (i + 1) + " of " + list.length + "\u2026" : "Drawing the page\u2026"); i += run.length;
      return Promise.all(run.map(function (id) { return k === "end" ? ended(id.slice(1)) : k === "dash" ? dash(id) : slide(id); })).then(go);
    }
    return Promise.resolve().then(go).then(function () {
      if (o.code) out.forEach(function (s) { if (s.rects && !sheetCode(s.box, s.id.split("~")[0], s.rects)) codeless = true; });
      if (codeless) out.filter(function (s) { return s.id.charAt(0) === "@"; }).forEach(function (s) { sheetCode(s.box, ids[0], rectsIn(s.box, ".cv-o,.pz-tx,.pz-draw *")); });      // a slide with no free corner: the cover and the closing carry it, as in a presentation file
      if (!o.plan) out.forEach(function (s) { s.css = rulesFor(s.css, s.box, s.at); });
      back(); return out;
    }, function (e) { back(); throw e; });
  }
  // the rules of a page's stylesheets that something of it answers to, as text: a page carries its own look and not the app's
  var RULES = {};
  function rulesFor(texts, box, at) {
    var out = "", seen = {};
    function hits(sel) {
      if (sel in seen) return seen[sel];
      var ok = sel.split(/,(?![^()]*(?:\([^()]*\)[^()]*)*\))/).some(function (s) {
        var h = /:host\(((?:[^()]|\([^()]*\))*)\)/.exec(s); if (h) { var a = el("div"); Object.keys(at).forEach(function (k) { a.setAttribute(k, at[k]); }); try { if (!a.matches(h[1])) return false; } catch (e) {} }
        var q = s.replace(/:host(\((?:[^()]|\([^()]*\))*\))?/g, "").replace(/::?[a-z-]+(\((?:[^()]|\((?:[^()]|\([^()]*\))*\))*\))?/gi, "").trim(); if (!q || /^[>+~]|[>+~]$/.test(q)) return true;
        try { return box.matches(q) || !!box.querySelector(q); } catch (e) { return true; }
      });
      return (seen[sel] = ok);
    }
    function walk(rs) { return Array.prototype.map.call(rs, function (r) { var t; if (r.selectorText) return hits(r.selectorText) ? r.cssText + "\n" : ""; if (r.cssRules && r.conditionText !== undefined) { if (r.media && !/width|height|print/.test(r.conditionText) ) { t = walk(r.cssRules); return t && "@media " + r.conditionText + "{" + t + "}\n"; } if (r.media) return /print/.test(r.conditionText) || !window.matchMedia(r.conditionText).matches ? "" : walk(r.cssRules); t = walk(r.cssRules); return t && r.cssText.slice(0, r.cssText.indexOf("{")) + "{" + t + "}\n"; } return ""; }).join(""); }
    texts.forEach(function (t) { var s = RULES[t]; if (!s) { s = RULES[t] = new CSSStyleSheet(); s.replaceSync(t); } out += walk(s.cssRules); });
    return out + REST;
  }
  var REST = "*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}";
  function faces() { return (document.getElementById("shell-style").textContent.match(/@font-face\{[^}]*\}/g) || []).join(""); }
  function atText(at) { return Object.keys(at).map(function (k) { return " " + k + '="' + xml(at[k]) + '"'; }).join(""); }
  // ---- a page as a picture: drawn by the browser itself from its own nodes and rules (one drawer: a slide, a dashboard's page, a page or a thing of a
  // slide for a presentation file). -> a promise of the picture's bytes
  function raster(body, css, at, w, h, scale, ground) {
    var own = at.style || ""; at = Object.assign({}, at); delete at.style;
    css = faces() + css.replace(/:host\(((?:[^()]|\([^()]*\))*)\)/g, ".pz-host$1").replace(/:host/g, ".pz-host");
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '"><foreignObject width="100%" height="100%"><div xmlns="http://www.w3.org/1999/xhtml" class="pz-host"' + atText(at) + ' style="width:' + w + "px;height:" + h + "px" + (own ? ";" + own : "") + '"><style>' + css.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</style>" + body + "</div></foreignObject></svg>";
    return new Promise(function (ok, no) {
      var img = new Image(); img.onerror = function () { no(new Error("the page could not be drawn")); };
      img.onload = function () {
        try {
          var c = document.createElement("canvas"); c.width = Math.round(w * scale); c.height = Math.round(h * scale);
          var g = c.getContext("2d"); g.fillStyle = ground || "#fff"; g.fillRect(0, 0, c.width, c.height); g.scale(scale, scale); g.drawImage(img, 0, 0);
          c.toBlob(function (b) { if (!b) return no(new Error("the page could not be drawn")); b.arrayBuffer().then(function (buf) { ok(new Uint8Array(buf)); }, no); }, "image/png");
        } catch (e) { no(e); }
      };
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    });
  }
  // a dashboard's tile as a picture, as it stands and with no tool on it, at twice its size, on its page's ground (its Download, and whoever
  // copies it: one function): `css` the styles it wears -> a promise of the PNG's bytes
  S.tilePicture = function (node, css) {
    var host = node.getRootNode().host, r = node.getBoundingClientRect(), w = Math.ceil(r.width), h = Math.ceil(r.height), c = copied(node), at = { "data-export": "" };
    Array.prototype.forEach.call(c.querySelectorAll(".wg-hr"), function (x) { x.remove(); }); Array.prototype.forEach.call(c.querySelectorAll(".panel-head>div:first-child,.panel-head>div>h3,.panel-head>div>h4"), function (x) { x.style.cssText += ";flex:1 1 100%;white-space:normal;overflow:visible"; }); c.style.cssText += ";box-sizing:border-box;margin:0;width:" + w + "px;height:" + h + "px";
    ["data-theme", "data-look"].forEach(function (a) { if (host.hasAttribute(a)) at[a] = host.getAttribute(a); });
    return raster(new XMLSerializer().serializeToString(c), css, at, w, h, 2, getComputedStyle(host).backgroundColor);
  };
  // the pages of a dashboard and where each shows its tiles, for the slides made from it (B77; the shell's `slides.fromDash`)
  S.dashPlan = function (id, tell) { return sheets([id], { plan: true }, tell); };
  // ---- the pages to print, or to save as PDF from the print window (`reportHtml`, `savePdf`): one document that runs nothing. A slide fills a page of
  // its own shape, edge to edge; a dashboard's report begins with its cover sheet (the band of the theme it wears, its name, the day, its tabs, each a link to its first page) and ends with the
  // foot its files have. Handouts and notes pages (P91): 1, 2, 4 or 6 slides on an upright sheet, alone, with the notes or with lines to write on;
  // each sheet's room is what A4 and Letter share, so either prints it whole.
  //   o: { ends, per: 0 | 1 | 2 | 4 | 6, by: "" | "notes" | "lines" }
  var IN = 96, HS = { w: 717, h: 976, gap: 24, head: 34, foot: 26, cap: 20 };      // an upright sheet's room, in CSS pixels
  function piece(s, w, extra) {
    var k = w / SW; return '<div class="pp-fit" style="width:' + w + "px;height:" + SH * k + 'px"><div class="pp-k" style="width:' + SW + "px;height:" + SH + "px;transform:scale(" + k + ')"><div' + atText(s.at) + '><template shadowrootmode="open"><style>' + s.css + "</style>" + s.box.outerHTML + "</template></div></div>" + (extra || "") + "</div>";
  }
  function words(text, w, h) {                                       // as much of a note as its place holds -> [what stands, the rest]
    var n = el("p", { class: "pph-note", text: text }); n.style.cssText = "position:fixed;left:-30000px;top:0;width:" + w + "px"; document.body.appendChild(n);
    var parts9 = text.split(/(\s+)/), lo = 0, hi = parts9.length, m; if (n.offsetHeight > h) { while (lo < hi) { m = lo + hi + 1 >> 1; n.textContent = parts9.slice(0, m).join(""); if (n.offsetHeight <= h) lo = m; else hi = m - 1; } } else lo = hi;
    n.remove(); return [parts9.slice(0, lo).join("").replace(/\s+$/, ""), parts9.slice(lo).join("").replace(/^\s+/, "")];
  }
  function handouts(L, per, by, name) {
    var cols = per > 2 ? 2 : 1, rows = per / cols, cw = (HS.w - (cols - 1) * HS.gap) / cols, ch = (HS.h - HS.head - HS.foot - (rows - 1) * HS.gap) / rows, side = per === 2 && !!by, r = SH / SW, out = [], rest = [], i;
    var w = side ? cw * .56 : Math.min(cw, (ch - HS.cap) / r), tw = side ? cw - w - HS.gap : cw, th = side ? ch - HS.cap : ch - HS.cap - w * r - 8;
    function sheet(html) { out.push(html); }
    function cell(s, no) {
      var t = "", x = by === "notes" ? String(s.id.charAt(0) !== "@" ? noteOf(s.id) : "") : "", f;
      if (by === "lines") for (var y = 0; y + 26 <= th; y += 26) t += '<i class="pph-line"></i>';
      else if (x) { f = words(x, tw, th); t = '<p class="pph-note" translate="no">' + xml(f[0]) + "</p>"; if (f[1]) rest.push([no, s.name, f[1]]); }
      return '<div class="pph-cell' + (side ? " pph-side" : "") + '" style="width:' + cw + "px;height:" + ch + 'px"><div style="width:' + w + 'px"><p class="pph-cap"><b>' + no + '</b> <span translate="no">' + xml(s.name) + "</span></p>" + piece(s, w) + "</div>" + (by ? '<div class="pph-by" style="width:' + tw + "px;height:" + th + 'px">' + t + "</div>" : "") + "</div>";
    }
    for (i = 0; i < L.length; i += per) sheet('<div class="pph-grid" style="gap:' + HS.gap + 'px">' + L.slice(i, i + per).map(function (s, j) { return cell(s, i + j + 1); }).join("") + "</div>");
    // notes longer than their place go on, whole, on sheets of their own at the end
    var room = 0, html = ""; rest.forEach(function (x) {
      var t = x[2]; while (t) { if (room < 80) { if (html) sheet(html); html = ""; room = HS.h - HS.head - HS.foot; } var f = words(t, HS.w, room - HS.cap - 12); if (!f[0]) { room = 0; continue; } html += '<div class="pph-more"><p class="pph-cap"><b>' + x[0] + '</b> <span translate="no">' + xml(x[1]) + '</span></p><p class="pph-note" translate="no">' + xml(f[0]) + "</p></div>"; t = f[1]; if (t) room = 0; else { var m = el("p", { class: "pph-note", text: f[0] }); m.style.cssText = "position:fixed;left:-30000px;width:" + HS.w + "px"; document.body.appendChild(m); room -= m.offsetHeight + HS.cap + 24; m.remove(); } }
    }); if (html) sheet(html);
    return out.map(function (h, j) { return '<section class="pp pph"><div class="pph-in"><header class="pph-head"><b translate="no">' + xml(name) + "</b></header>" + h + '<footer class="pph-foot">' + (j + 1) + " / " + out.length + "</footer></div></section>\n"; }).join("");
  }
  // what a document of these pages is called: the presentation's name, a page's own; the product's where they have none in common
  function docName(ids, xe) {
    var d = ids.map(function (x) { var k = kindOf(x) === "slide" && S.decks && S.decks.deckOf ? S.decks.deckOf(x.slice(6)) : null; return k ? k.title : ""; }), t = d.every(function (x) { return x === d[0]; }) && d[0] || xe && xe.says || (ids.length === 1 ? kindOf(ids[0]) === "dash" ? plainOf(ids[0]) : titleOf(ids[0]) : "");
    return String(t || "").replace(/\u200b/g, "").trim() || PORTAL.company.product;
  }
  S.reportHtml = function (ids, cover, tell, o) {
    ids = ids && ids.length ? ids : [here()]; o = o || {}; var c = Object.assign({ title: "", by: "", date: "" }, cover); if (!c.date) c.date = S.lang.day();
    var alone = ids.length === 1 && kindOf(ids[0]) === "dash" ? ids[0] : "", xe = S.decks && S.decks.ends ? S.decks.ends.play(ids) : null, name = c.title || docName(ids, xe);
    return sheets(ids, { ends: o.ends !== false && !alone, nos: o.nos, rest: !!alone, said: true, code: !alone, cover: { title: c.title || (xe && xe.says) || PORTAL.company.product, by: c.by, date: c.date } }, tell).then(function (L) {
      if (!L.length) throw new Error("there is no page to print here");
      return (S.reportDress ? S.reportDress(alone || ids[0], !!alone) : Promise.resolve({})).then(function (Q) {
        var W = SW / PX * IN, body, size;
        if (o.per) { body = handouts(L, o.per, o.by || "", name); size = "size:portrait;margin:0"; }
        else {
          size = "size:" + SW / PX + "in " + SH / PX + "in;margin:0"; var sect = function (h, cls, id) { return '<section class="pp' + (cls || "") + '"' + (id ? ' id="' + id + '"' : "") + ' style="width:' + W + "px;height:" + SH / PX * IN + 'px">' + h + "</section>\n"; };
          body = (alone ? sect((Q.band || "") + '<div class="rp-in">' + (Q.named ? "" : '<h1 translate="no">' + xml(name) + "</h1>") + "<i></i>" + (c.by ? '<p translate="no">' + xml(c.by) + "</p>" : "") + "<p>" + xml(c.date) + "</p>" + (Q.said ? '<p class="rp-said" translate="no">' + xml(Q.said) + "</p>" : "") + (L.filter(function (s) { return s.tab; }).length > 1 ? '<p class="rp-tabs">' + L.map(function (s, j) { return s.tab ? '<a href="#p' + (j + 1) + '" translate="no">' + xml(s.tab) + "</a>" : ""; }).join("") + "</p>" : "") + "</div>" + (Q.code || ""), " rp-cover") : "")
            + L.map(function (s, j) { return sect(piece(s, W, j === L.length - 1 && alone ? Q.foot || "" : ""), "", "p" + (j + 1)); }).join("");
        }
        return '<!doctype html>\n<html lang="' + xml(root.lang || "en") + '" data-report="1" data-theme="light">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>' + xml(name) + "</title>\n<style>" + document.getElementById("shell-style").textContent + "@page{" + size + "}</style>\n</head>\n<body class=\"pp-doc\">\n<main>\n" + body + "</main>\n</body>\n</html>\n";
      });
    });
  };
  // handed to the browser's own print window, where "Save as PDF" makes the file: no library. Where no print window can open (inside the Claude
  // artifact) the pages are handed over as a file that prints the same way once opened. -> "print" | "file"
  S.savePdf = function (ids, cover, tell, o) {
    return S.reportHtml(ids, cover, tell, o).then(function (text) { return PORTAL.logoStill ? PORTAL.logoStill.stand(text) : text; }).then(function (text) { return S.printText(text); });      // a logo that moves prints finished (step TH-E)
  };
  // any document of pages handed over the same way (a data source's, step OUT); `name`: the file's where there is one
  S.printText = function (text, name) {
    if (HOSTED) return Promise.resolve(S.offer((name || PORTAL.company.productShort + "-report").replace(/[\\/:*?"<>|]+/g, " ") + ".html", text, "text/html")).then(function () { return "file"; });
    return new Promise(function (ok) {
      // sandboxed (step SEC2, the deep review's S12.3): nothing in its markup ever runs, a handler included; the print is this page's own
      // call, which `allow-modals` lets through
      var f = el("iframe", { style: "position:fixed;right:0;bottom:0;width:1280px;height:800px;border:0;opacity:0;pointer-events:none", "aria-hidden": "true", tabindex: "-1", sandbox: "allow-same-origin allow-modals" });
      f.addEventListener("load", function () {
        var w = f.contentWindow, go = function () { var was = document.activeElement; try { w.focus(); w.print(); } catch (e) {} window.focus(); if (was && was.focus) was.focus();      /* the keys go to the app again, not to the page printed */ setTimeout(function () { f.remove(); }, 120000); ok("print"); };
        (w.document.fonts && w.document.fonts.ready ? w.document.fonts.ready : Promise.resolve()).then(function () { setTimeout(go, 150); }, go);
      });
      f.srcdoc = text; document.body.appendChild(f);
    });
  };
  // ---- the browser's own Print (B80): on a dashboard, a presentation, a slide, its cover or closing, read, edited or presented, Ctrl+P (Command+P)
  // prints what the PDF holds, never the app; anywhere else it stays the browser's
  document.addEventListener("keydown", function (e) {
    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || String(e.key).toLowerCase() !== "p" || document.querySelector(".pp-veil")) return;
    var id = here(), deck = /^(?:deck|cover|closing)-/.test(id) && S.decks ? S.decks.shows(S.decks.of(id) || []) : null, ids = deck ? deck : kindOf(id) ? [id] : []; if (!ids.length) return;
    e.preventDefault(); e.stopPropagation(); S.savePdf(ids, {}, null, { ends: !!deck, nos: on && !deck && !PG ? shownNo() : null }).then(null, function (x) { pzSay("Could not create the file: " + (x && x.message ? x.message : x)); });
  }, true);
  // ---- pictures (P92): each slide a PNG at twice its size, one by itself, several in one zip, named by their numbers and names
  function picName(s, no) { return (no < 10 ? "0" : "") + no + " " + (String(s.name).replace(/[\\\/:*?"<>|\x00-\x1f]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 80) || "Slide") + ".png"; }
  S.savePictures = function (ids, cover, tell, o) {
    o = o || {}; var c = Object.assign({ title: "", by: "", date: "" }, cover);
    return sheets(ids, { ends: !!o.ends, cover: c }, tell).then(function (L) {
      var files = {}, order = [], ser = new XMLSerializer();
      return L.reduce(function (p, s, i) {
        return p.then(function () { if (tell && L.length > 1) tell("Making picture " + (i + 1) + " of " + L.length + "\u2026"); return raster(ser.serializeToString(s.box), s.css, s.at, SW, SH, 2); }).then(function (u) { var n = picName(s, o.no || i + 1); files[n] = u; order.push(n); });
      }, Promise.resolve()).then(function () {
        if (order.length === 1) return S.offer(order[0], files[order[0]], "image/png");
        return S.offer(((c.title || docName(ids, S.decks && S.decks.ends ? S.decks.ends.play(ids) : null)).replace(/[^\w .-]+/g, "").trim().replace(/\s+/g, "-") || "slides") + "-pictures.zip", zip(order, files), "application/zip");
      }).then(function () { return order.length; });
    });
  };
