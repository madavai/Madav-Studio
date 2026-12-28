// A PRESENTATION FILE OPENED (PORTAL.deckOpen; step OP1, points P5, P7, P9 and P10 of the deep dive; decisions 5970 to 5989): what the one reading of the file
// (PORTAL.deckRead) holds is laid out by the canvas's one rule (PORTAL.canvas.design), its pictures made by the one rule of pictures (PORTAL.pictures), each
// once however often it stands, and handed to the shell as slides of one's own. The window that offers a file's ways stands here too, and About this
// presentation: what did not come along, by slide. It draws with the shell's own parts, handed in (`PORTAL.shell.decks.kit`), and keeps nothing itself.
//   slides(reading, o)  -> a promise of { slides: [{ title, name, canvas, notes, hide?, sec?, trans?, part, go?, figs? }], left, folded, gone }: every slide as the canvas
//                          keeps one. o.charts: its charts hold their place, each with what it is to be drawn from in `figs` ({ a thing's id: PORTAL.deckCharts.plan }), for
//                          `figures` to make them live; without it they are left out and named, as a template never holds figures. o.size: the slide's size; o.step(done, of): told as the pictures are made; o.stop(): true once it is to stop
//   figures(slides, file, title) -> a promise of { ids: [the data sources made], bad: [the slides, by their place, with a chart whose figures could not be kept] }: the
//                          charts of those slides made live, their figures kept in one data source, a tab a chart. Whoever takes the slides says whose it is
//                          (`kit.figs.to`), or lets it go again (`kit.figs.drop`)
//   left(reading, o)    -> what does not come along, a row a kind (PORTAL.deckRead.left with what the layout found)
//   win(src, into, fname)  the window of a file: "Open it as it is" first and chosen, then the ways that make something else of it
//   about(id)              About this presentation
// It comes after the shell with templates/deckread.js. Not part of a downloaded file.
(function () {
  "use strict";
  var G = window, PORTAL = G.PORTAL = G.PORTAL || {}, SM = 520000;      // a picture up to this many bytes is kept as its file has it
  function R() { return PORTAL.deckRead; }
  function C() { return PORTAL.canvas; }
  function sizeNow() { return C().size(C().look(C().scratch())); }
  function K() { return PORTAL.shell.decks.kit; }
  // each slide laid out once for a reading and a size: what the canvas keeps no file for is named (`make`), nothing is drawn yet
  function laid(rd, size) {
    var k = size.w + "x" + size.h; if (rd.laid && rd.laid.k === k) return rd.laid.list;
    rd.laid = { k: k, list: rd.slides.map(function (s) { try { return R().told(s, C().design(s.screen, size)); } catch (e) { return null; } }) }; return rd.laid.list;
  }
  function left(rd, size, gone, undrawn) {
    var more = {}, put = function (n, at) { (more[n] = more[n] || []).push(at); };
    laid(rd, size || sizeNow()).forEach(function (g, i) { var at = rd.slides[i].at; if (!g) { put("bad", at); return; } Object.keys(g.lost || {}).forEach(function (n) { put(n, at); }); });
    (gone || []).forEach(function (at) { if ((more.picture || []).indexOf(at) < 0) put("picture", at); });
    if ((undrawn || []).length) more.chart = rd.slides.filter(function (s) { return (s.left || {}).chart || undrawn.indexOf(s.at) >= 0; }).map(function (s) { return s.at; });
    return R().left(rd, more);
  }
  function urlOf(p) {                                                 // a picture's bytes as an address, worked out once
    if (p.url) return p.url; var b = p.bytes, t = "", i; for (i = 0; i < b.length; i += 32768) t += String.fromCharCode.apply(null, b.subarray(i, i + 32768)); return (p.url = "data:" + p.type + ";base64," + btoa(t));
  }
  function drawing(svg, parts) {                                      // a drawing of the file's own, the pictures it names inside it
    return "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(String(svg).replace(/\bdata-part="([^"]+)"/g, function (m, p) { return parts[p] ? 'href="' + urlOf(parts[p]) + '"' : ""; }))));
  }
  function slides(rd, o) {
    o = o || {}; var size = o.size || sizeNow(), PPI = 192, LAID = laid(rd, size), jobs = [], by = {}, gone = [], undrawn = [], folded = 0, out = [];
    // one picture a key: the same part cut the same way, or the same drawing, is made once, as large as the largest place it stands in
    function want(key, at, src, w, h, cut, opaque, done) {
      var j = by[key]; if (!j) { j = by[key] = { src: src, part: (/^p\|([^|]+)\|/.exec(key) || [])[1], w: 0, h: 0, cut: cut, opaque: opaque, to: [] }; jobs.push(j); }
      j.w = Math.max(j.w, w); j.h = Math.max(j.h, h); j.to.push([at, done]);
    }
    LAID.forEach(function (g0, i) {
      var s = rd.slides[i]; if (!g0) return; var g = JSON.parse(JSON.stringify(g0)), go = {}, figs = null, cv = { objs: g.objs, bg: g.bg, own: { title: { hide: 1 }, subtitle: { hide: 1 } } }; folded += g.folded || 0; if (g.pg) cv.pg = 1;
      g.objs.forEach(function (q) {
        var m = q.make; if (!m) return; delete q.make; if (m.to) go[q.id] = m.to;
        if (m.fig) {                                                    // a chart: its place held for its figures (`figures`)
          if (!o.charts) { q.gone = 1; if (undrawn.indexOf(s.at) < 0) undrawn.push(s.at); return; } (figs = figs || {})[q.id] = m.fig; q.from = WAIT; q.kpi = { form: m.fig.form }; return;
        }
        if (m.part) {
          var cut = m.fill && m.crop && m.crop.some(function (v) { return v > 0.001; }) ? m.crop.map(function (v) { return Math.max(0, v); }) : null, cr = q.crop || [0, 0, 0, 0], p = rd.parts[m.part];
          want("p|" + m.part + "|" + (cut || ""), s.at, p ? function () { return p; } : null, (m.w || q.w) / Math.max(0.05, 1 - cr[0] - cr[2]), (m.h || q.h) / Math.max(0.05, 1 - cr[1] - cr[3]), cut, false, function (r) {
            if (m.fill) { if (!r) { delete q.f.fk; return; } q.f.fpic = { src: r.src }; if (m.tile) { q.f.fpic.tile = 1; q.f.fpic.tw = Math.max(0.1, r.w / 128); q.f.fpic.th = Math.max(0.1, r.h / 128); } } else if (r) q.src = r.src; else q.gone = 1;
          });
        } else if (m.svg) want("d|" + m.svg, s.at, function () { return drawing(m.svg, rd.parts); }, m.w || q.w, m.h || q.h, null, false, function (r) { if (r) q.src = r.src; else q.gone = 1; });
      });
      if (g.pic && g.pic.g) cv.pic = g.pic;
      else if (g.pic) want("g|" + g.pic.make.svg, s.at, function () { return drawing(g.pic.make.svg, rd.parts); }, size.w, size.h, null, true, function (r) { if (r) cv.pic = { src: r.src, fit: "stretch" }; });
      var one = { title: s.title || "", name: s.title || "", canvas: cv, part: s.part, notes: s.notes || "", go: go }; if (s.hide) one.hide = 1; if (s.sec != null) one.sec = s.sec; if (s.trans) one.trans = s.trans; if (figs) one.figs = figs; one.at = s.at; out.push(one);
    });
    var at = 0, did = 0;
    function make(j) {
      var src = j.src ? j.src() : null, P = PORTAL.pictures, most = Math.min(2400, Math.max(64, Math.round(Math.max(j.w, j.h) * PPI))), ask = { w: Math.max(1, j.w * PPI), h: Math.max(1, j.h * PPI), most: most, ground: j.opaque ? "#fff" : "" }; if (j.cut) ask.cut = j.cut;
      var a = !src ? Promise.reject(0) : typeof src === "string" ? P.fit(src, "file", ask) : /svg/.test(src.type) || (src.bytes.length <= SM && /png|jpeg|webp|gif/.test(src.type)) ? P.fit(urlOf(src), "file", ask) : P.fit(new Blob([src.bytes], { type: src.type }), "file", ask);
      return a.then(function (r) { j.to.forEach(function (t) { t[1](r); }); }, function () { j.to.forEach(function (t) { t[1](null); if (!hurt(j) && gone.indexOf(t[0]) < 0) gone.push(t[0]); }); }).then(function () { did++; if (o.step) o.step(did, jobs.length); });
    }
    function hurt(j) { return !!j.part && !!(rd.hurt || {})[j.part]; }      // a damaged picture is named as that already (F719)
    function run() { if (o.stop && o.stop()) return Promise.reject(new Error("stopped")); var j = jobs[at++]; return j ? make(j).then(run) : Promise.resolve(); }
    return Promise.all([run(), run(), run(), run()]).then(function () {
      out.forEach(function (s) { s.canvas.objs = s.canvas.objs.filter(function (q) { return !q.gone; }); s.canvas = (C().clean({ v: 1, slides: { x000: s.canvas } }, "slide") || { slides: {} }).slides.x000 || { objs: [] }; });
      return { slides: out, left: left(rd, size, gone, undrawn), folded: folded, gone: gone };
    });
  }
  // ---- a file's charts made live (step OP1, point P8; decisions 5980 to 5984): each chart's table read by the app's one reader with its columns said, kept as one data
  // source of the presentation, a tab a chart, and the chart drawn from it as any chart of the app is. A table that does not come back whole is never drawn
  var WAIT = "page-wait0";
  function figures(list, file, title) {
    var IN = PORTAL.ingest, DC = PORTAL.deckCharts, jobs = [], names = [], bad = [];
    list.forEach(function (s) { Object.keys(s.figs || {}).forEach(function (id) { jobs.push({ s: s, id: id, p: s.figs[id] }); }); }); if (!jobs.length) return Promise.resolve({ ids: [], bad: [] });
    function sheet(rows) { return new TextEncoder().encode(rows.map(function (r) { return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(","); }).join("\n")); }
    return jobs.reduce(function (pr, j) {
      return pr.then(function () { return IN.any("Figures.csv", sheet(j.p.rows), { kinds: j.p.kinds, head: 0, count: true }); }).then(function (got) {
        var d = got.data; if (!DC.whole(j.p, d)) return; d.typed = j.p.rows.map(function (r) { return r.slice(); }); d.source = { file: file, rows: d.rows.length }; j.d = d; j.name = PORTAL.sources.tabs.free(names, String(j.p.title || j.s.name || "Chart").slice(0, 50)); names.push(j.name);
      }).then(null, function () {});
    }, Promise.resolve()).then(function () {
      var L = jobs.filter(function (j) { return j.d; }); if (!L.length) return { keys: [], ids: [] };
      return K().figs.keep(file, L.map(function (j) { return { d: j.d, name: j.name, file: file }; }), title).then(function (r) { L.forEach(function (j, i) { j.key = "page-" + r.tabs[i]; }); return r; }, function () { return { ids: [] }; });
    }).then(function (r) {
      jobs.forEach(function (j) {
        var l = j.s.canvas.objs, q = l.filter(function (x) { return x.id === j.id; })[0]; if (!q) return;
        if (!j.key) { l.splice(l.indexOf(q), 1); if (bad.indexOf(j.s.at) < 0) bad.push(j.s.at); return; }
        q.from = j.key; q.kpi = DC.kpi(j.p, j.d); if (j.p.acc) q.f = Object.assign({}, q.f, { acc: j.p.acc });
      });
      list.forEach(function (s) { delete s.figs; }); return { ids: r.ids, bad: bad };
    });
  }

  // ---- how what does not come along is said: a calm line, and the whole list ------------------------------------------------------------
  function el(t, a, k) { return K().el(t, a, k); }
  function runsOf(l) {                                                // 1, 2, 3, 7 -> "1 to 3, 7"
    var out = [], i = 0; while (i < l.length) { var j = i; while (j + 1 < l.length && l[j + 1] === l[j] + 1) j++; out.push(j - i > 1 ? l[i] + " – " + l[j] : j > i ? l[i] + ", " + l[j] : String(l[i])); i = j + 1; } return out.join(", ");
  }
  function onSaid(l) { return "(" + (l.length === 1 ? "slide " : "slides ") + runsOf(l) + ")"; }
  function calm(rows) {
    var first = rows.filter(function (r) { return r.k !== "field"; }), p = el("p", { class: "dk-left", id: "dk-left" }); if (!first.length) { p.classList.add("dk-all"); p.appendChild(el("span", { text: "Everything on its slides comes along." })); return p; }
    p.appendChild(el("span", { text: "Does not come along as it was:" }));
    first.slice(0, 3).forEach(function (r) { p.appendChild(el("span", { class: "dk-lf" }, [el("span", { text: r.words.split(":")[0] }), document.createTextNode(" "), el("span", { text: onSaid(r.slides) })])); });
    if (first.length > 3) p.appendChild(el("span", { class: "dk-lf", text: "and " + (first.length - 3) + " more" })); return p;
  }
  function list(rows, id) { return el("ul", { class: "dk-llist", id: id }, rows.map(function (r) { return el("li", {}, [el("span", { text: r.words }), el("span", { class: "dk-ls", text: onSaid(r.slides) })]); })); }

  // ---- the window of a presentation file: what it holds, what will not come along, and its ways -----------------------------------------------
  function tile(id, ic, t, d, fn, off) {
    var b = el("button", { type: "button", class: "dn-opt dk-opt", id: id }, [el("span", { class: "dn-ic" }, [K().icon(ic)]), el("span", {}, [el("b", { text: t }), d ? el("small", { text: d }) : null].filter(Boolean))]); if (off) { b.disabled = true; b.title = off; b.lastChild.appendChild(el("small", { class: "dk-none", text: off })); } else b.addEventListener("click", fn); return b;
  }
  function win(src, into, fname) {
    var U = K(), D = PORTAL.deckIn, rd = src.whole || null, figs = D.figures(src), pics = 0, tabs = 0, charts = 0, from = rd ? rd.slides : src.slides, rows = rd ? left(rd) : [], shutNow = null;
    if (rd) rd.slides.forEach(function (s) { s.screen.items.forEach(function (it) { var k = (it.as || {}).k; if (k === "pic") pics++; if (k === "table") tabs++; if (k === "chart") charts++; }); });      // the file's own things, counted as they stand
    else src.slides.forEach(function (s) { s.blocks.forEach(function (b) { if (b.t === "pic") pics++; if (b.t === "table") tabs++; }); });
    function stat(n, one, many) { return el("span", { class: "dk-stat" }, [el("b", { text: String(n) }), el("small", { text: n === 1 ? one : many })]); }
    var titles = el("ol", { class: "dk-titles" }, from.slice(0, 14).map(function (s, i) { var at = s.at || i + 1; return el("li", s.title ? { text: s.title, translate: "no", value: at } : { text: "Slide " + at, value: at }); }).concat(from.length > 14 ? [el("li", { class: "dk-more", text: "and " + (from.length - 14) + " more" })] : []));
    var said = [], shown = false, more = null, whole = null, off = rd ? why(rd) : "";
    if (rd && off) said.push(el("p", { class: "dk-left", id: "dk-room", text: off }));
    else if (rd) {
      said.push(calm(rows));
      if (rows.length) {
        whole = list(rows, "dk-list"); whole.hidden = true; more = el("button", { type: "button", class: "dk-lmore", id: "dk-lmore", "aria-expanded": "false", "aria-controls": "dk-list", text: "What, slide by slide" });
        more.addEventListener("click", function () { shown = !shown; whole.hidden = !shown; more.setAttribute("aria-expanded", String(shown)); var g = document.getElementById("dk-open"); if (shown && g) g.focus({ preventScroll: true }); }); said.push(more, whole);      // the list read, Enter opens the file (F250)
      }
    } else if (U.leftSaid(src)) said.push(el("p", { class: "dk-left", text: U.leftSaid(src) }));
    function go(fn) { return function () { U.close(); fn(); }; }
    var open = function () { var no = why(rd); if (no) U.say(no); else { if (shutNow) shutNow(); make(src, rd, into, fname); } };
    var ways = [
      rd ? tile("dk-asis", ["M3 5h18v12H3z", "M8 21h8", "M12 17v4", "M8.5 11l2.4 2.4 4.6-4.8"], "Open it as it is", "Every slide as the file has it. Each text, shape, picture, table and chart can be changed.", open, off) : null,
      tile("dk-pretty", ["M12 3l1.8 4.7L18.5 9l-4.7 1.8L12 15.5l-1.8-4.7L5.5 9l4.7-1.3z", "M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"], "Make it beautiful", "The same slides in a theme you choose, laid out again where a slide is crowded. Every change is listed; each can be taken back.", go(function () { D.pictures(src).then(function () { U.plan(src, into, fname); }); })),
      tile("dk-figs", ["M4 19V9", "M10 19V5", "M16 19v-7", "M22 19H2"], "Turn its figures into a dashboard", figs.length ? "Each of its " + (figs.length === 1 ? "table of figures" : figs.length + " tables of figures") + " a dashboard of its own, with every tool of a dashboard." : "", go(function () { U.dash(src, into); }), figs.length ? "" : "This file holds no table of figures."),
      U.tpl ? tile("dk-tpl", U.tplIcon, "Keep its layouts as a template", "Its slides' layouts and storyline, in your company's design, to start further presentations from. Never its figures.", go(function () { U.tpl(src, fname); })) : null].filter(Boolean);
    if (rd && !off) { ways[0].classList.add("on"); ways[0].setAttribute("aria-current", "true"); }
    U.card("Bring in a presentation", [el("p", { class: "dk-file", text: fname, translate: "no" }),
      el("div", { class: "dk-stats" }, [stat(from.length, "slide", "slides"), stat(pics, "picture", "pictures"), stat(tabs, "table", "tables"), rd ? stat(charts, "chart", "charts") : stat(figs.length, "table of figures", "tables of figures")]),
      titles].concat(said, [el("div", { class: "dn-opts dk-opts" }, ways)]), rd && !off ? function (shut) { shutNow = shut; var g = U.tb("Open it as it is", "pz-go", open); g.id = "dk-open"; return [g, U.tb("Cancel", "", shut)]; } : null, { cls: "dk-card" });
  }
  // whether this browser holds that many slides and presentations more: "" or why not, in words
  function why(rd) {
    var U = K(), n = rd.slides.length, r = U.room(); if (r.decks < 1) return "This browser keeps up to " + r.maxDecks + " presentations. Remove one first.";
    return n > r.slides ? "This browser keeps up to " + r.maxSlides + " slides of your own; this presentation has " + n + ". Remove some slides first." : "";
  }
  // the browser's own room for what is kept, asked before anything is made: what the pictures need against what is free (a browser that does not say: go on)
  function space(rd) {
    var need = 4000000; Object.keys(rd.parts).forEach(function (p) { need += Math.min(720000, rd.parts[p].bytes.length * 1.34); });
    var S = navigator.storage; if (!S || !S.estimate) return Promise.resolve(""); var mb = function (b) { return Math.max(1, Math.round(b / 1048576)) + " MB"; };
    return S.estimate().then(function (e) { var free = (e.quota || 0) - (e.usage || 0); return e.quota && free < need ? "This browser has no room for this presentation: it needs about " + mb(need) + ", and " + mb(Math.max(0, free)) + " are free. Remove a presentation or a data source first." : ""; }, function () { return ""; });
  }
  function make(src, rd, into, fname) {
    var U = K(), stop = false, w = null, fill, part, pct, n = 0, of = 1;
    function paint() { if (!w) return; var s = Math.min(1, n / of); fill.style.width = Math.max(2, s * 100).toFixed(1) + "%"; pct.textContent = Math.floor(s * 100) + "%"; }
    var t = setTimeout(function () {                                  // only where it takes longer than a blink
      fill = el("i", { class: "rd-fill" }); pct = el("b", { class: "rd-pct" }); part = el("span", { class: "rd-part", text: "Making its slides" });
      w = U.card("Opening the presentation", [el("p", { class: "rd-file", translate: "no" }, [el("b", { text: fname })]), el("div", { class: "rd-track", role: "progressbar", "aria-label": "How far the opening is" }, [fill]), el("div", { class: "rd-line" }, [part, pct])], function (shut) { var b = U.tb("Cancel", "", function () { stop = true; shut(); }); b.id = "dk-stop"; return [b]; }); paint();
    }, 350);
    function done() { clearTimeout(t); if (w && w.close) w.close(); w = null; }
    return space(rd).then(function (no) {
      if (no) { done(); U.card("There is no room for it", [el("p", { text: no })], function (shut) { return [U.tb("Close", "", shut)]; }); return null; }
      return slides(rd, { charts: true, step: function (a, b) { n = a; of = b; paint(); }, stop: function () { return stop; } }).then(function (got) {
        return stop ? null : figures(got.slides, fname || "", rd.name || "A presentation").then(function (F) { got.figs = F.ids; got.left = left(rd, null, got.gone, F.bad); return got; });
      }).then(function (got) {
        done(); if (!got) return null; if (stop) { U.figs.drop(got.figs); return null; } var rows = got.left.map(function (r) { return { k: r.k, slides: r.slides, n: r.n }; });
        var d = U.take(rd.name || "A presentation", got.slides, { from: fname || "", into: into || null, rec: { asis: 1, name: fname || "", when: new Date().toISOString(), n: rd.of, left: rows } }); if (d) U.figs.to(got.figs, d.id); else U.figs.drop(got.figs);
        if (d) setTimeout(function () { if (!PORTAL.presenting()) U.say(got.slides.length + (got.slides.length === 1 ? " slide opened as the file has it." : " slides opened as the file has them.") + (rows.filter(function (r) { return r.k !== "field"; }).length ? " What did not come along stands in About this presentation." : "")); }, 400);
        return d;
      });
    }).then(null, function (e) { done(); if (!stop) U.say(e && e.words ? e.message : "The presentation could not be opened."); return null; });
  }

  // ---- About this presentation: the file it came from, and what did not come along ------------------------------------------------------------
  function about(id) {
    var U = K(), d = PORTAL.shell.decks.get(id); if (!d) return; var IN = PORTAL.ingest;
    (IN && IN.kept && d.src ? IN.kept("deck:" + id).then(null, function () { return null; }) : Promise.resolve(null)).then(function (rec) {
      var LF = R().LEFT, rows = rec && Array.isArray(rec.left) ? rec.left.filter(function (r) { return r && LF[r.k] && Array.isArray(r.slides); }).map(function (r) { return { k: r.k, words: LF[r.k], slides: r.slides.filter(function (x) { return x > 0; }) }; }) : null, kids = [];
      var day = d.when ? PORTAL.shell.lang.day(new Date(d.when)) : "";
      function fact(a, b, own) { return el("div", { class: "dk-fact" }, [el("span", { text: a }), el("b", own ? { text: b, translate: "no" } : { text: b })]); }
      kids.push(el("div", { class: "dk-facts" }, [d.from ? fact("The file it came from", d.from, 1) : null, day ? fact(d.from ? "Opened on" : "Made on", day, 1) : null, fact("Slides", String(d.slides.length)), d.secs && d.secs.length ? fact("Sections", String(d.secs.length)) : null].filter(Boolean)));
      if (d.src === 2 && rows) { kids.push(el("h3", { class: "dk-lh", text: rows.length ? "What did not come along as it was" : "Everything on its slides came along." })); if (rows.length) kids.push(list(rows, "dk-about-list")); if (rows.length) kids.push(el("p", { class: "dk-lnote", text: "The numbers are the slides of the file. What its layouts draw under the slides, a band or a logo, is each slide's background." })); }
      else if (d.src) kids.push(el("p", { class: "dk-lnote", text: "“Make it beautiful” laid its slides out again: Changes, under the list of its slides, takes each change back." }));
      U.card("About this presentation", kids, function (shut) { return [U.tb("Close", "", shut)]; });
    });
  }
  PORTAL.deckOpen = { slides: slides, figures: figures, left: left, win: win, about: about, calm: calm };
})();
