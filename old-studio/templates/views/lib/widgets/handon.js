  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: figsDrawn, HAND, slideItem
  offers on PORTAL: nothing
  uses model.js: LIVE, view
  uses lines.js: clean, newId
  uses kpi.js: ASD, at, copy, EXPORT, fNow, kpi, layout, STDBY, tabsOf, wearK
  uses hand.js: GRID
  uses heads.js: nameOf
  uses reading.js: lateAll, overOf
  uses window.js: tileTb
  uses on PORTAL tables.js: tables
  uses on PORTAL model.js: farWake
  */
  // ---- a dashboard handed on (step HD1 of the ten; the owner's points B77 and B78): its tiles as the things of a slide, and the figures each
  // shows as a sheet of a workbook. Asked by Put on a slide, by the slides made from the whole dashboard and by its spreadsheet file.
  //   slideItem(it)   a tile as the shell lays it on a slide (`slides.put`, `slides.fromDash`): a chart alive (`far`: this page's, its form
  //                   and choices), a text, a table, a picture, a shape, an icon, a controller, a living block as the canvas's own thing
  function slideItem(it) {
    var name = nameOf(it), d, dv = it.dv;
    if (it.type === "far") d = it.std ? { type: "far", from: it.from, std: it.std, name: it.name || name } : { type: "far", from: it.from, kpi: clean(copy(it.kpi)) };
    else if (STDBY[it.id]) d = ASD[it.id] ? { type: "far", from: view, kpi: clean(copy(ASD[it.id])) } : { type: "far", from: view, std: it.id, name: name };
    else if (it.form === "text") d = clean(copy(it));
    else d = { type: "far", from: view, kpi: clean(copy(it)) };
    d.id = newId(); d.size = it.size || "w6"; delete d.tab; delete d.at; if (d.kpi) { delete d.kpi.tab; delete d.kpi.at; if (d.kpi.form !== "text" && !d.kpi.title) d.kpi.title = name; }
    if (d.kind === "chart") return null;                              // a place still waiting for its chart shows nothing to take along
    if (d.kind === "table") d.ob = Object.assign({}, tileTb(it), { k: "table" });
    if (d.kind === "block" && it.bk && PORTAL.blocks) d.ob = Object.assign({}, PORTAL.blocks.thing(it.bk), { z: undefined });
    if (d.kind === "ctl" && d.ob && dv && (dv.d === "month" || dv.d === "member")) d.ob.fl = [view, dv.d === "month" ? "month" : dv.g];      // what it drives, as a slide's controller keeps it
    return d;
  }
  // a page's tiles together: a linked chart keeps its table, the one on the same slide, else a copy that does not show
  function slideItems(ids) {
    var its = ids.map(at).filter(function (x) { return x >= 0; }).map(function (x) { return layout[x]; }), tid = {};
    its.forEach(function (t, i) { if (t.kind === "table") tid[t.id] = "otile" + (100 + i); });
    return its.map(function (t) {
      var d = slideItem(t), lk = t.kind === "lchart" ? t.lk : null, x, L; if (!d) return null; d.id = t.id;
      if (tid[t.id] && d.ob) d.ob.id = tid[t.id];
      if (lk) { x = at(lk.tb); L = PORTAL.tables.linkObjs(lk, x >= 0 ? Object.assign({}, tileTb(layout[x]), { k: "table" }) : null, {}); d.ob = L[L.length - 1]; if (tid[lk.tb]) d.ob.tb = tid[lk.tb]; else if (L.length > 1) { L[0].id = "otile9" + t.id.replace(/[^a-z0-9]/g, "").slice(-2).padStart(2, "0"); d.ob.tb = L[0].id; d.ob = L; } }
      return d;
    }).filter(Boolean);
  }
  // the figures a tile shows, as its own "Its figures as Excel" gives them: { head, rows }, or null (words, a shape, a controller show none). A tile
  // of a tab that is not open is drawn once, unseen; one of another page is asked of that page
  function takenOf(it) {      // (its own name: `figsOf` is the figures of a source, window.js; two alike in the engine take each other's place without a word)
    var C9 = PORTAL.canvas, x, e, d;
    if (it.kind === "table" || it.kind === "lchart") {
      x = it.kind === "table" ? it : (layout || []).filter(function (t) { return it.lk && t.id === it.lk.tb; })[0]; if (!x) return null;
      var V = C9.tview(Object.assign({}, tileTb(x), { k: "table" }), undefined, { shut: [] }), S9 = C9.tsay(V), rows = V.rows.map(function (r, i) { return r.map(function (_, j) { var t = S9[i][j]; t = t && t.t != null ? String(t.t) : ""; return /^[-\u2212]?[\d.,\u202f\u00a0 ]+$/.test(t) && C9.tnum(t) ? C9.tnum(t).v : t; }); });
      return rows.length ? { head: rows[0].map(String), rows: rows.slice(1) } : null;
    }
    if (it.kind === "block") { d = it.bk && PORTAL.blocks && C9.blkFigs(PORTAL.blocks.thing(it.bk), null); return d && d.rows && d.rows.length ? { head: [d.by || d.m].concat(d.names, d.rows[0].w != null ? ["Total"] : []), rows: d.rows.map(function (r) { return [r.n].concat(r.v, r.w != null ? [r.w] : []); }) } : null; }
    if (it.form === "text") return null;
    if (it.type === "far") { e = LIVE.eng[it.from]; if (!e && PORTAL.farWake) e = PORTAL.farWake(it.from); if (!e || !e.sheet) return null; x = overOf(it); d = function () { return e.sheet(it.kpi || { std: it.std }); }; return x && e.under ? e.under(x, d) : d(); }      // under this dashboard's filters, as its tile is drawn
    return figsDrawn(it);
  }
  function figsDrawn(it) {
    var ex = EXPORT[it.id], had = !!ex, st = STDBY[it.id], nd = had && GRID ? GRID.querySelector('[data-wg="' + it.id + '"]') : null, bins;
    if (!had) { try { if (st && !ASD[it.id]) nd = st.draw(); else nd = kpi(ASD[it.id] ? Object.assign(clean(copy(ASD[it.id])), { id: it.id }) : it, "wg-" + it.id); } catch (e) {} ex = EXPORT[it.id]; }
    // a histogram shows how many stand in each band, not each member's own figure
    bins = nd ? nd.querySelectorAll(".wg-hist .col") : []; if (bins.length) { var ax = nd.querySelectorAll(".axis span"), many = ex && ex.head ? ex.head[0] : ""; if (!had) delete EXPORT[it.id]; return { head: ["From", many], rows: Array.prototype.map.call(bins, function (c, i) { return [ax[i] ? ax[i].textContent : "", +c.textContent.replace(/[^\d]/g, "")]; }) }; }
    if (!ex && nd && nd.classList.contains("wg-figs")) return { head: ["Figure", "Value", "What it covers"], rows: Array.prototype.map.call(nd.querySelectorAll(".tile"), function (t) { return ["k", "v", "d"].map(function (c) { var x = t.querySelector("." + c); return x ? x.textContent.trim() : ""; }); }) };      // figures in a row, as they are written
    var out = ex && ex.head ? { head: ex.head.map(String), rows: (ex.rows || []).slice() } : null; if (!had) delete EXPORT[it.id]; return out;
  }
  // the names of a workbook's sheets: what no sheet may carry left out, 30 letters at most, none twice whatever its letters' size, never `own`
  function sheetNames(names, own) {
    var used = {}; used[String(own || "").slice(0, 30).trim().toLowerCase()] = 1;
    return names.map(function (name) {
      var n = String(name).replace(/[\[\]:*?\/\\"'<>&]/g, " ").replace(/\s+/g, " ").trim(), t = n.slice(0, 30).trim(), k = 1;
      while (!t || used[t.toLowerCase()]) t = (n.slice(0, 26).trim() + " " + ++k).trim();
      used[t.toLowerCase()] = 1; return t;
    });
  }
  // for the shell: slides(pages: [[a tile's id]]) -> { pages: [[item]], th: the design theme it wears, pf: its filters as they stand, as a slide keeps them }
  var HAND = {
    slides: function (pages) {
      var f = fNow() || { months: [], F: {} }, ds = (f.months && f.months.length ? ["month"] : []).concat(Object.keys(f.F || {}));
      return { pf: ds.length ? { d: ds.slice(0, 8).map(function (k) { return [view, k]; }), f: (function () { var o = {}; o[view] = f; return o; })() } : null,
        th: wearK || "", pages: pages.map(slideItems) };
    },
    // its spreadsheet file's further sheets, a tile each in the order of its tabs, under the tile's name (B78): [{ title, head, rows }]; a tile taken off
    // the page by its eye is not in it
    figures: function (own) {
      lateAll(); var tabs = tabsOf(), list = (layout || []).filter(function (it) { return !it.hide; }), out = [];
      if (tabs.length) list = [].concat.apply([], tabs.map(function (t) { return list.filter(function (it) { return (it.tab || "") === t; }); }));
      list.forEach(function (it) { var f = takenOf(it); if (f) out.push({ title: nameOf(it), head: [nameOf(it)], rows: [f.head].concat(f.rows) }); });
      sheetNames(out.map(function (x) { return x.title; }), own).forEach(function (n, k) { out[k].title = n; });      // the first sheet's name is the rows'
      return out;
    }
  };
