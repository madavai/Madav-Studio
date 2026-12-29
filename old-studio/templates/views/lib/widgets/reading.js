  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: aboutBox, aboutFrom, aboutOwn, askOf, BDN, board, BOOK, bookData, came, closeAbout, ENG, ideaLater, lastKeep, LATE, lateAll, lateStood,
    litCan, members, openAbout, openLines, overOf, RECS, ROWSOF, seatsOf, tileDraw
  offers on PORTAL: nothing
  uses model.js: adds, C, D, DF, DIM, DIMS, env, h, has, LIVE, M0, MAX, MEAS, MI, num, root, SAYS, size, view, WHATS, WS, X, XA
  uses lines.js: apart, auto, bareCur, clean, cube, CUBES, fits, keyFn, LENS (set), lensMake, low, newId, OVER, own, show, text, titled, titleSay,
    titleWay, under
  uses times.js: isT, timed
  uses ways.js: wyKey
  uses forms.js: skX, STEER, tabOf
  uses pivots.js: pvFig
  uses kpi.js: apply, ASD, at, barPaint, can, canV, capRow, CARM, CMPAGE, copy, cur, DRY (set), DS, EXPORT (set), fill, filtSig, fNow, here, init,
    isFree, JARM, joinList, kpi, layout, LKFLY, lookRow, looksUp, migrate, migrated, mvSt, ONEV (set), ORD (set), pageLend, PL, playing, remKept,
    remOpen, REMS, REMW (set), roomWhy, seat (set), SEED (set), SEEDBY (set), seedDesc, seedId, SEEDJ (set), SEEDNM, seedOf, SEEDSG (set), seeLend,
    standardItems, state, STD (set), STDBY (set), stepLay, stepNow, stepsLend, stepSt, stepStrip, STRIP, tabNow, tabOrd, tabsOf, tabStrip, tabsUp,
    views, wearK, wearPaint, wide, widthOf
  uses twotabs.js: farHeard
  uses hand.js: byCol, canHand, colList, dashTell, editOn, GRID (set), handles, hands, HOLD, monthsN, sel, slidesOf, TBED, unselect
  uses heads.js: asForm, coreOk, dashTargets, dress, farAgain, fileName, foreign, formsOf, fText, heard, IDEA_PV, ideaCome, lineRow, LIVEAT, liveNow,
    nameOf, oddOf, oddPut, oddRight, picks, quickTools, saidOf, showsOf, sizeOf, stdDesc, stdForms, takeIn, untake
  uses noted.js: noted
  uses several.js: inMany, manyOn, tabLeft
  uses markmenu.js: rightOn
  uses standing.js: standOf
  uses way.js: wayNow, wayPrint, wayPut
  uses window.js: BKCMP, BKHOLD, BKKIND, blockShow, fxOn, openFigures, tcOf, TFS, THING
  uses handon.js: figsDrawn
  uses options.js: carryDef, openWin, optsOf, OVSTOOD, putOpt, shape
  uses on PORTAL places.js: places
  uses on PORTAL dsteps.js: dsteps
  uses on PORTAL figures.js: figures
  uses on PORTAL ledger.js: ledger
  uses on PORTAL beside.js: beside
  uses on PORTAL model.js: atlas, farNode, farWake, overRoot
  */
  // ---- About this data (the owner chose "data quality panel" and "data dictionary"): one window on every page of the engine.
  // Quality: what is off in the page's data, found by fixed rules over every line (not only what the filters show): a grouping
  // not given, a figure below zero or of zero, a month with nothing, a latest month much thinner than those before it, lines
  // that stand twice word for word. Each says how many, and "Show them" filters the page to them where a filter can.
  // Dictionary: every measure and how it is counted, every grouping with how many values it has and the commonest three.
  // a figure asked once (plan step PF1, PORTAL.ledger): this page's book of answers, kept per data (the page's list of every line, by
  // identity) and per question (the description as `clean` leaves it, whole, and everything else the answer reads); nothing by the clock
  var BOOK = PORTAL.ledger.book();
  function bookData() { var c0 = env.cur() || null; return c0 && Array.isArray(c0.every) ? c0.every : null; }
  // the question's description: as `clean` leaves it, whole, but its id (a name, never a figure: `clean` makes a new one for a
  // description that has none, so it would never be the same question twice)
  function askOf(d) { if (!d) return d; var o = {}; Object.keys(d).forEach(function (k) { if (k !== "id") o[k] = d[k]; }); return o; }
  function lensSig(L) { var F = L && typeof L.F === "function" ? L.F() : {}, out = {}; Object.keys(F || {}).forEach(function (k) { out[k] = Object.keys(F[k] || {}).sort(); }); var XF = L && typeof L.X === "function" ? L.X() : {}; Object.keys(XF).forEach(function (k) { out[k] = PORTAL.filters.sig(XF[k]); }); return out; }
  var QKEPT = { src: null, list: [] }, RECS = MEAS.lines ? ["line", "lines"] : ["record", "records"], aboutBox = null;
  // the members a chart can light: those of its one grouping, read from every line of this page under the chart's own filters
  // (one rule for a chart on a slide, `about`, and a tile of a dashboard, the editing screen's `own`; plan step OL1)
  function litCan(d) {
    if (!d || !Array.isArray(d.dims) || d.dims.length !== 1 || d.split || PORTAL.beside.on(d)) return [];
    try { var was = LENS, o0; d = timed(d); LENS = lensMake(); try { o0 = own(d); } finally { LENS = was; } var q0 = cube(o0.rows, d, 0, 0); return q0.keys1.slice(0, 60).map(function (k) { return [isT(d.dims[0]) ? String(k) : String((D.dims[d.dims[0]] || [])[k]), String(text(d.dims[0], k, true))]; }); } catch (e) { return []; }
  }
  function monthOf(r) { var v = r[C.month]; return typeof v === "number" ? (X.M || [])[v] || "" : v || ""; }
  // One profile of a table (plan step DA1a): what is off in the page's data and what its columns hold are PORTAL.profile's answers
  // (templates/profile.js); nothing here walks a line for them. `tableOf` is the engine's one adapter: the page's lines as the table the
  // profile reads, no line copied: each grouping where the engine keeps it in a line (`at`), a month as the engine keeps it (an index of
  // the page's months, or its own text), and each measure that is added up, as the engine counts it on one line (a list of one number a
  // line; one that cannot be said so on every line is left out, as before). The profile is asked once per list of lines (the ledger's
  // `once`, as the lines twice are), and only when the window About this data opens: never as a page starts, never on a draw. What is
  // off is `quality`: the profile's lean pass (only what is off), worked out as the window opens and kept per list of lines in QKEPT.
  function tableOf(rows) {
    var T = { rows: rows, cols: [], at: {}, dims: {}, sums: [], labels: {}, month: C.month !== undefined ? "month" : "", months: X.M || [], vals: {} };
    DIMS.forEach(function (d) { T.cols.push(d.key); T.at[d.key] = C[d.key]; T.labels[d.key] = d.label; if (d.key !== "month") T.dims[d.key] = D.dims[d.key] || []; });
    Object.keys(MEAS).forEach(function (k) {
      var m = MEAS[k]; if (!PORTAL.figures.each(m) || m.ids || k === "lines" || k === "rows" || T.at[k] !== undefined) return;
      var vs = new Array(rows.length), v;
      for (var i = 0; i < rows.length; i++) { try { v = m.each ? num(m.each.of(rows[i])) : m.val(m.add(null, rows[i])); } catch (e) { return; } if (typeof v !== "number") return; vs[i] = v; }
      T.cols.push(k); T.sums.push(k); T.labels[k] = m.label; T.vals[k] = vs;
    });
    return T;
  }
  function profOf(of) {
    var c0 = env.cur() || {}, rows = of || c0.every || c0.rows || [];
    return PORTAL.ledger.once(rows, "profile", function () { PORTAL.ledger.did("profile"); return { profile: PORTAL.profile.of(tableOf(rows)) }; });
  }
  function quality() {
    var c0 = env.cur() || {}, rows = c0.every || c0.rows || [];
    if (QKEPT.src === rows) return QKEPT.list;
    var out = []; QKEPT = { src: rows, list: out }; if (!rows.length) return out;
    // the lines that stand twice, found once per data (plan step PF4): the same list of lines (a block parsed once is one list for every
    // page that reads it) is never written out as text again; only lines that share the ledger's number are written as text (plan step PF12)
    // how this page writes a count, a share, a figure and a month, and its word for a line: the words themselves are the profile's
    var how = { count: X.grouped, share: X.pct, month: function (m) { return X.monYear(m); }, row: RECS, low: low, figure: function (k, v) { var m = MEAS[k]; return m.each ? m.each.told(v) : m.full ? m.full(v) : m.fmt(v); } };
    var found = PORTAL.profile.quality(tableOf(rows), { twice: qualTwice(rows) });
    found.forEach(function (f) { var m = f.kind === "below" && MEAS[f.key].each ? MEAS[f.key] : null; if (m) f.sum = m.val(rows.reduce(function (a, r) { return num(m.each.of(r)) < 0 ? m.add(a, r) : a; }, undefined));      /* those below zero together: a division's two totals divided */ out.push(PORTAL.profile.say(f, how)); });
    return out;
  }
  function qualTwice(rows) { return PORTAL.ledger.once(rows, "twice", function () { return PORTAL.ledger.twice(rows); }); }
  function dictOf() {
    var c0 = env.cur() || {}, rows = c0.every || c0.rows || [], g = X.grouped, by = profOf().profile.by;
    var meas = Object.keys(MEAS).map(function (k) {
      var m = MEAS[k], how = m.ratio && !m.ids ? "Worked out from the totals of each group, never as an average of averages" : m.ids ? "Joined from another page on an ID; each ID counted once" : m.people ? "People, each counted once" : m.sum ? "Added up over the " + RECS[1] : "Each one counted once";
      // the measure's whole over every line: the engine's one sum (`cube`, asked once per list of lines), never added up here a second time
      var tot = ""; try { var v = rows.length ? cube(rows, { m: k, form: "bars", dims: [], split: "", calc: "" }, 0, 0).total : m.val(null); tot = v == null ? "" : m.full ? m.full(v) : m.fmt(v); } catch (e) {}
      return [m.label, how + (m.note ? ". " + m.note : ""), (m.spanOf ? m.spanOf(rows) : m.span) || "", tot];
    });
    var dims = DIMS.map(function (d) {
      var c = by[d.key];
      if (d.key === "month") { var nm = c.months.length + (c.empty ? 1 : 0); return [d.label, g(nm), nm ? X.monYear(c.empty ? "" : c.first) + " to " + X.monYear(c.last) : ""]; }
      // the commonest three, a name that says nothing among them where it is common (the same count: the page's order of names)
      var all = c.top.concat(c.blank).sort(function (a, b) { return b.n - a.n || a.ix - b.ix; });
      return [d.label, g(c.distinct + c.blank.length), all.slice(0, 3).map(function (x) { return X.name(d.key, x.ix); }).join(", ")];
    });
    return { meas: meas, dims: dims, n: rows.length };
  }
  // a figure's working (plan step TD7; the owner's observation 176, T7 "Hold to see the working"): what a description of this page counts,
  // as plain values PORTAL.working says in words: the whole as this page writes it, how its measure is counted (About this data's own
  // rule), how many lines it counts (the engine's own `own`), the data file and its months (the data's `source`, as `engine status` says
  // it), and the filters in force: its own (whatever the page says), else the page's (`L` false: a tile of this dashboard) or the clicks of
  // the slide's view it stands in (`L`, the slide's lens of this page)
  function workOf(it, L) {
    var d = it && it.kpi ? clean(copy(it.kpi)) : null; if (!d || !MEAS[d.m]) return null;
    var was = LENS, out = null; LENS = L === false ? was : L || lensMake();
    try {
      var o = own(d), rows = o.rows, q = cube(rows, Object.assign({}, d, { form: "bars", dims: [], split: "", calc: "" }), 0, 0), m = q.m, M = MEAS[d.op || d.per ? d.m : wyKey(d, d.m)], src = D.source || {};
      var how = M.way === "avg" ? "avg" : M.way ? "is" : M.over ? "ratio" : M.avg ? "avg" : M.ratio ? "ratio" : M.people || M.ids ? "count" : M.sum ? "sum" : "count", mine = Object.keys(d.f || {}).length > 0, f = [];
      if (mine) f = o.said.slice();
      else if (L === false) { try { var ft = typeof fText === "function" && typeof fNow === "function" ? fText(fNow()) : ""; f = ft ? ft.split(" · ") : []; } catch (e1) { f = []; } }
      else if (LENS && LENS.F) { var LF = LENS.F(); Object.keys(LF).forEach(function (k) { var ks = Object.keys(LF[k] || {}); if (!ks.length) return; var nm = k === "month" ? "Month" : DIM[k] ? DIM[k].label : k; f.push(nm + ": " + ks.slice(0, 2).map(function (x) { return String(text(k, x, true)); }).join(", ") + (ks.length > 2 ? " +" + (ks.length - 2) : "")); }); }
      out = { v: q.total == null ? "" : String(m.fmt(q.total)), how: how, m: String(M.way === "avg" ? (MEAS[M.base] || M).label : m.label || M.label || ""), n: rows.length, file: String(src.file || src.name || ""), when: String(src.range || src.generated || ""), f: f, own: mine };
    } catch (e) { out = null; } finally { LENS = was; }
    return out;
  }
  // the dashboard's figures held (plan step TD7): every chart tile and living block's tile shown, each by its own page's engine (a tile of
  // another source by that source's), the page's filters; read or presented, never on the editing screen; the core row `work`
  function workHold(grid) {
    var W = PORTAL.working, R = PORTAL.register; if (!W || !W.hold || LENS) return;
    W.hold(grid, { can: function () { return !state.editing && !(typeof editOn === "function" && editOn()) && coreOk("work"); },
      lang: function () { return PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.now ? PORTAL.shell.lang.now() : "en"; },
      frames: function () { var l = PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.now ? PORTAL.shell.lang.now() : "en"; return R && R.reg && R.reg.frames ? R.reg.frames[l] || R.reg.frames.en : null; },
      list: function () {
        var out = [];
        (layout || []).forEach(function (it) {
          if (!it || it.hide) return; var n = grid.querySelector(':scope > [data-wg="' + it.id + '"]'); if (!n) return; var w = null;
          try {
            var far = function (from, kpi) { var e = typeof PORTAL.farWake === "function" ? PORTAL.farWake(from) : null; return e && typeof e.work === "function" ? e.work({ kpi: kpi }, null) : null; };
            if (it.type === "kpi" && !it.kind && it.form !== "text") w = workOf({ kpi: it }, false);
            else if (it.type === "kpi" && it.kind === "block" && it.bk && it.bk.kpi) w = it.bk.from && it.bk.from !== view ? far(it.bk.from, it.bk.kpi) : workOf({ kpi: it.bk.kpi }, false);
            else if (it.type === "far" && it.from && it.kpi) w = far(it.from, it.kpi);
          } catch (e) { w = null; }
          if (w) out.push({ id: it.id, node: n, w: w });
        });
        return out;
      } });
  }
  function closeAbout() { if (aboutBox) aboutBox.close(); }
  // the way to the data source's own page (step DA3a): where the page's source is the reader's own, a link "Open in Data Factory"; the
  // shell says its address (none on the portal's own pages and in a downloaded file); `shut` closes the window it stands in
  function dataLink(shut) {
    var S = PORTAL.shell, r = S && S.pages && S.pages.dataAt ? S.pages.dataAt(view) : ""; if (!r) return null;
    var a = h("a", { cls: "wg-df", href: "#" + r, text: "Open in Data Factory" }); a.addEventListener("click", function () { shut(); }); return a;
  }
  // whether the page has figures of its own to tell about; the dashboards its tiles take theirs from (the shell's `pages.from`: step FX21,
  // observation 488, "Move it to About this data"), drawn as a part of its own, each a link to where it is kept up to date
  function aboutOwn() { return !!(DIMS.length || ((D && D.rows) || []).length); }
  function aboutFrom() { var S = PORTAL.shell; return S && S.pages && S.pages.from ? S.pages.from({ page: view, board: board }) : null; }
  function fromPart(F) {
    return h("section", { cls: "wg-ab-from", id: "wg-ab-from" }, [h("h4", { text: F.head }), h("div", { cls: "wg-ab-fl" }, F.list.map(function (f) {
      var a = h("a", { cls: "btn src-pg", href: "#", "data-src": f.id, title: "Kept up to date in Data sources" }, [h("span", { translate: "no", text: f.name })]);
      a.addEventListener("click", function (e) { e.preventDefault(); closeAbout(); F.go(f.id); }); return a;
    }))]);
  }
  function openAbout(tab) {
    closeAbout(); var F = aboutFrom();
    if (!aboutOwn()) {      // no figures of its own: only where its tiles' come from
      aboutBox = PORTAL.win.open({ root: root, cls: "wg-ab", title: "About this data", body: h("div", { cls: "wg-ab-body" }, [F ? fromPart(F) : null]), closed: function () { aboutBox = null; } });
      aboutBox.x.focus(); return;
    }
    var q = quality(), dc = dictOf(), now = tab || "quality", body = h("div", { cls: "wg-ab-body" });
    var src = D.source && D.source.file ? "From " + D.source.file + ". " : "";
    function tabB(k, label, n) { var b = h("button", { type: "button", cls: "seg-b wg-ab-tab" + (now === k ? " on" : ""), "data-tab": k, role: "tab", "aria-selected": now === k ? "true" : "false" }, [h("span", { text: label }), n ? h("i", { text: String(n) }) : null]); b.addEventListener("click", function () { openAbout(k); }); return b; }
    var flagged = q.filter(function (f) { return f.t !== "i"; }).length;
    var PG = PORTAL.shell && PORTAL.shell.pages, at9 = PG && PG.stamp ? PORTAL.stamp.draw(PORTAL.stamp.rows(PG.stamp({ page: view, board: board }), new Date())) : null;
    if (F) body.appendChild(fromPart(F));      // first in the window (decision 5809)
    if (at9) body.appendChild(at9);      // when they were last brought in (step GF1), after where they come from (step WK-A)
    if (now === "quality") {
      if (!q.length) body.appendChild(h("div", { cls: "wg-ab-fine" }, [X.icon(["M5 12.5l4.5 4.5L19 7.5"]), h("div", {}, [h("strong", { text: "Nothing to flag." }), h("span", { text: "Every one of the " + X.grouped(dc.n) + " " + RECS[1] + " has its groupings and its figures, no month is missing and none stands twice." })])]));
      q.forEach(function (f) {
        var go = null;
        if (f.go && !document.documentElement.hasAttribute("data-info")) { go = h("button", { type: "button", cls: "btn wg-ab-go", text: "Show them" }); go.addEventListener("click", function () { closeAbout(); env.choose(f.go); }); }
        body.appendChild(h("div", { cls: "wg-ab-row wg-ab-" + f.t }, [h("i", { cls: "wg-ab-dot", "aria-hidden": "true" }), h("div", { cls: "wg-ab-t" }, [h("strong", { text: f.text }), h("span", { text: f.sub || "" })]), go]));
      });
      body.appendChild(h("p", { cls: "wg-ab-note", text: "Checked over every one of the page's " + RECS[1] + ", whatever is filtered, by fixed rules: a grouping not given, a figure below zero or of zero, a month with nothing, a thin latest month, a line that stands twice." }));
    } else {
      var spans = dc.meas.some(function (r) { return r[2]; });      // "Covers" only where a measure says a period
      var t1 = h("table", { cls: "tbl" }, [h("thead", {}, [h("tr", {}, ["Measure", "How it is counted", "Covers", "On this page"].map(function (t, i) { return i === 2 && !spans ? null : h("th", { text: t, cls: i === 3 ? "num" : "" }); }))]), h("tbody", {}, dc.meas.map(function (r) { return h("tr", {}, r.map(function (c, i) { return i === 2 && !spans ? null : h("td", { text: c, cls: i === 3 ? "num" : i === 0 ? "wg-ab-k" : "" }); })); }))]);
      var t2 = h("table", { cls: "tbl" }, [h("thead", {}, [h("tr", {}, ["Grouping and filter", "Values", "The commonest"].map(function (t, i) { return h("th", { text: t, cls: i === 1 ? "num" : "" }); }))]), h("tbody", {}, dc.dims.map(function (r) { return h("tr", {}, r.map(function (c, i) { return h("td", { text: c, cls: i === 1 ? "num" : i === 0 ? "wg-ab-k" : "" }); })); }))]);
      body.appendChild(h("h4", { text: "What is counted" })); body.appendChild(h("div", { cls: "tbl-wrap" }, [t1]));
      body.appendChild(h("h4", { text: "What it is grouped and filtered by" })); body.appendChild(h("div", { cls: "tbl-wrap" }, [t2]));
    }
    aboutBox = PORTAL.win.open({ root: root, cls: "wg-ab", title: "About this data", line: h("p", {}, [h("span", { text: src + X.grouped(dc.n) + " " + RECS[dc.n === 1 ? 0 : 1] + (env.rangeText && env.rangeText() ? " · " + env.rangeText() : "") }), " ", dataLink(closeAbout)]),
      body: [h("div", { cls: "seg wg-ab-tabs", role: "tablist" }, [tabB("quality", "Quality", flagged), tabB("dict", "Dictionary", 0)]), body], full: { key: "about", id: "wg-ab-full" }, closed: function () { aboutBox = null; } });
    aboutBox.x.focus();
  }
  /*app<*/
  // ---- reading tools of every page (the owner ticked "lines behind a figure" and "bookmarks"; Compare deleted from the code by
  // plan step U18, observation 134; "what needs attention" by step CL7, observation 477): one line over the KPIs. All in the engine,
  // so every page and block has them; fixed rules, no model. Lines: the lines a figure is made of, as a table with a search, a sort
  // and a spreadsheet download (every tile has "The lines behind it" in its download menu). Bookmarks are the shell's (filters and
  // tab under a name). Not in a downloaded file.
  LIVE.bmd = LIVE.bmd || {};
  var lnBox = null, ROWSOF = {};
  (function () {
    var b = PORTAL.shell && PORTAL.shell.bookmarks && PORTAL.shell.bookmarks.engine ? PORTAL.shell.bookmarks.engine(view) : null; if (!b || LIVE.bmd[view]) return; LIVE.bmd[view] = 1;
    if (b.tab) LIVE.tab[view] = String(b.tab);
  })();
  function rowMeas() {                                               // what a single line carries as a figure of its own
    var c0 = env.cur() || {}, probe = (c0.every || c0.rows || []).slice(0, 40);
    return Object.keys(MEAS).filter(function (k) {
      var m = MEAS[k]; if (!PORTAL.figures.each(m) || m.ids || m.people || m.made) return false;
      try { return probe.some(function (r) { return num(m.each ? m.each.of(r) : m.val(m.add(undefined, r))) !== 1; }); } catch (e) { return false; }
    });
  }
  function closeLines() { if (lnBox) lnBox.close(); }
  function rwin(cls, title, sub, body, bar, over) {      // `over`: asked where this page does not show (a chart of it on a slide)
    closeLines(); closeAbout();
    lnBox = PORTAL.win.open({ root: over ? PORTAL.overRoot() : root, back: "app-only", cls: "wg-ab " + cls, title: title, line: sub, body: [bar, body], full: { key: "lines:" + cls, id: "wg-ln-full" }, closed: function () { lnBox = null; } });
    PORTAL.kpiHost.own(lnBox.card, function () { var W = PORTAL.kpiHost.words(view)(); return { has: function (s) { return !!W && W.has(s) || (layout || []).some(function (t) { return t.title === s && t.title !== auto(t); }); } }; });      // the data's names and a typed title stay as they are written, over a slide too (step LN1)
    lnBox.x.focus();
  }
  // The lines behind a figure, through the one grid (plan step DA2a; PORTAL.grid, templates/grid.js): the whole list scrolls, a search,
  // a sort by a heading, a filter on each column, the total's line and the download follow what shows. A line's value is read when a
  // row is drawn or a sort, a filter or a search asks its column; a column's filter offers the one profile's values (`profOf`).
  // A cell that holds no figure is null and stands empty, here, in the foot (no figure among the rows: none) and in the file; a nought typed is 0 (step R-Drawn-1, F709; decision 10219).
  function openLines(rows, title, said, over) {
    var ms = rowMeas(), g = X.grouped, G = PORTAL.grid, api = null;
    var cols = DIMS.map(function (d) {
      if (d.key === "month") return { key: "month", label: d.label, kind: "month", write: function (v) { return v ? X.monYear(v) : ""; }, find: function (v) { return v ? X.monYear(v) + " " + v : ""; } };
      return { key: d.key, label: d.label, kind: "text", dim: d.key, write: function (v) { var t = X.label(d.key, v); return t == null ? "" : String(t); } };
    }).concat(ms.map(function (k) { return { key: k, label: MEAS[k].label, kind: "num", m: MEAS[k], of: pvFig(MEAS[k]), write: function (v) { return v == null ? "" : (MEAS[k].each || MEAS[k]).fmt(v); }, find: function (v) { return v == null ? "" : String(v); } }; }));
    var body = h("div", { cls: "wg-ab-body wg-ln-body" }), find = h("input", { type: "search", id: "wg-ln-find", placeholder: "Search these " + RECS[1], "aria-label": "Search these " + RECS[1] });
    var xl = h("button", { type: "button", cls: "btn", id: "wg-ln-xl", text: "Download as Excel" }), count = h("span", { cls: "wg-ln-count", role: "status" });
    var desc = { n: rows.length, cols: cols, mode: "read", label: "The " + RECS[1] + " behind " + title, icon: X.icon, count: g,
      at: function (i, c) { var col = cols[c], r = rows[i]; return col.m ? col.m.each ? col.m.each.of(r) : (col.of && PORTAL.figures.value(col.of(r)) === null ? null : num(col.m.val(col.m.add(undefined, r)))) : col.dim ? r[C[col.dim]] : monthOf(r); },
      facts: function (c) { return profOf(rows).profile.by[cols[c].key] || null; },
      foot: !ms.length ? null : function (list) {
        return cols.map(function (c, i) { if (!c.m) return i === 0 ? "All " + g(list.length) : ""; if (c.m.each) { var q = c.m.val(list.reduce(function (a, j) { return c.m.add(a, rows[j]); }, undefined)); return q === null ? "" : { t: c.m.fmt(q), how: PORTAL.howmade.measure(c.m) }; } var vs = G.column(desc, i), a = null; for (var j = 0; j < list.length; j++) if (vs[list[j]] !== null) a = XA(a, vs[list[j]]); return a === null ? "" : c.m.fmt(a); });
      },
      none: function (st) { return st.q ? "No " + RECS[0] + " holds “" + st.q + "”." : Object.keys(st.filters).length ? "No " + RECS[0] + " passes these filters." : "No " + RECS[1] + " here."; },
      said: { count: function (n, all, narrowed) { count.textContent = g(n) + " " + RECS[n === 1 ? 0 : 1] + (narrowed ? " of " + g(all) : ""); } } };
    find.addEventListener("input", function () { api.search(find.value); });
    xl.addEventListener("click", function () {
      var list = api.shown(), vs = cols.map(function (c, i) { return G.column(desc, i); });
      Promise.resolve(env.sheet(fileName(title + " lines"), title, cols.map(function (c) { return c.label; }), list.map(function (i) { return cols.map(function (c, k) { var v = vs[k][i]; return c.m ? PORTAL.exact.cell(v) : c.dim ? c.write(v) : v; }); }))).catch(function () {});
    });
    rwin("wg-lnwin", "The " + RECS[1] + " behind " + title, said || (env.rangeText && env.rangeText()) || "What the page's filters let through", body, h("div", { cls: "wg-ln-bar" }, [find, count, dataLink(closeLines), xl]), over);
    api = PORTAL.grid(body, desc);
  }
  function members(dim, rows) {                                      // the members of a grouping, the largest first
    var acc = {}, m = MEAS[M0], col = C[dim]; rows.forEach(function (r) { var k = dim === "month" ? monthOf(r) : r[col]; if (k === "" || k == null) return; acc[k] = m.add(acc[k], r); });
    var ks = Object.keys(acc); if (dim === "month") return ks.sort().reverse();
    return ks.sort(function (a, b) { return num(m.val(acc[b])) - num(m.val(acc[a])); }).map(function (k) { return String((D.dims[dim] || [])[k]); });
  }
  // ---- the assistant (piece 9 of the studio; templates/assist.js): what the page holds and shows, read with the figures of
  // each tile as it draws them (the owner chose "with its figures"), and one tile put on it from a description, checked first by
  // the page's own rules; a tile it put is taken back as any change is (Undo), or by the card that offered it
  function asName(list, v, label) {                                  // a measure or a grouping named by its key or by its name
    var s = String(v == null ? "" : v).replace(/\s+/g, " ").trim(), low = s.toLowerCase(); if (!s) return "";
    if (has(list, s)) return s;
    return Object.keys(list).filter(function (k) { return String(label(list[k])).toLowerCase() === low; })[0] || "";
  }
  function asWidth(w) { w = Math.round(+w) || 6; var best = 6; [3, 4, 5, 6, 7, 8, 12].forEach(function (x) { if (Math.abs(x - w) < Math.abs(best - w)) best = x; }); return "w" + best; }
  function asRead() {
    lateAll();                                                      // every tile drawn before the page is read (plan step PF5)
    var items = layout || standardItems(), tabs = tabsOf(), now = tabs.length ? tabNow(tabs) : "", tiles = [];
    items.forEach(function (it) {
      if (tabs.length && (it.tab || "") !== now) return;
      var o = { id: it.id, name: nameOf(it), said: saidOf(it) }, d = it.type === "kpi" ? it : it.type === "far" ? it.kpi || null : STDBY[it.id] && STDBY[it.id].shows ? STDBY[it.id].shows : null;
      if (it.type === "far") o.from = it.from;
      if (d && d.form) {
        o.form = d.form === "text" ? d.kind || "text" : d.form;
        if (d.form !== "text" && MEAS[d.m] && it.type !== "far") o.measure = MEAS[wyKey(d, d.m)].label;
        if (d.form !== "text" && d.dims && d.dims.length && it.type !== "far") o.by = d.dims.map(function (k) { return (DIM[k] || {}).label || k; });
        if (d.form === "text") { if (d.title) o.title = d.title; if (d.note) o.text = String(d.note).slice(0, 800); if (d.val) o.value = d.val; }
      }
      var ex = EXPORT[it.id];
      if (ex && ex.head) o.figures = { head: ex.head, rows: (ex.rows || []).slice(0, 40).map(function (r) { return r.map(function (c) { return c && c.nf ? X.pct(c.v * 100) : c; }); }), more: Math.max(0, (ex.rows || []).length - 40) };
      else if (!d || d.form !== "text") { var node = GRID && GRID.querySelector('[data-wg="' + it.id + '"]'); if (node) o.shows = String(node.innerText || node.textContent || "").replace(/\s+/g, " ").trim().slice(0, 800); }
      tiles.push(o);
    });
    var out = { tiles: tiles.slice(0, MAX), tabs: tabs.map(function (t) { return t || "Main"; }), tab: now || (tabs.length ? "Main" : "") };
    {
      out.measures = Object.keys(MEAS).filter(function (k) { return !MEAS[k].per; }).map(function (k) { return { key: k, name: MEAS[k].label }; });
      out.groupings = DIMS.map(function (d) { return { key: d.key, name: d.label, values: d.key === "month" ? size(MI || {}) : ((D && D.dims && D.dims[d.key]) || []).length }; });
      out.filters = picks().map(function (p) { return { grouping: (DIM[p[0]] || {}).label || p[0], value: String(p[0] === "month" ? X.monYear(p[1]) : text(p[0], p[1], true)) }; });
      try { out.period = env.rangeText ? env.rangeText() : ""; } catch (e) {}
    }
    return out;
  }
  // a tile as the assistant described it (cleaned by templates/assist.js), made into this page's own description; on a slide
  // or a dashboard a part, or a chart of another page drawn by that page (`from`). { def } or { why } in words.
  function asCheck(t) {
    if (!t || typeof t !== "object") return { why: "No tile was described." };
    var size = asWidth(t.w);
    if (t.kind) {
      var note = t.kind === "table" && t.rows ? t.rows.map(function (r) { return r.join(" | "); }).join("\n") : t.text || "";
      var dt = clean({ form: "text", kind: t.kind, title: t.title || "", note: note, val: t.value || "", to: t.to || "", size: size }); dt.id = newId();
      var w0 = fits(dt); return w0 ? { why: w0 } : { def: dt };
    }
    // a chart of another page's figures, on any dashboard (one rule since step OL-SD); a dashboard with no figures of its own asks for it
    if ((t.from && t.from !== view) || (!DIMS.length && !((D && D.rows) || []).length)) {
      var E = t.from ? LIVE.eng[t.from] : null;
      if (!t.from) return { why: "A chart here shows the figures of a page: say which page (from)." };
      if (!E || !E.assist) return { why: "The page " + t.from + " is not ready or has no figures here." };
      var r = E.assist.check(Object.assign({}, t, { from: "", w: t.w }));
      if (r.why) return r;
      var fd = foreign({ type: "far", from: t.from, kpi: r.def, size: size, name: r.def.title || "" }); return fd ? { def: fd } : { why: "This chart could not be put here." };
    }
    var m = asName(MEAS, t.m, function (x) { return x.label; }) || (t.m ? "" : M0);
    if (!m || MEAS[m].per) return { why: "This page has no measure called “" + String(t.m || "") + "”. Its measures: " + Object.keys(MEAS).filter(function (k) { return !MEAS[k].per; }).map(function (k) { return MEAS[k].label; }).join(", ") + "." };
    var dims = [], bad = [];
    (t.by || []).forEach(function (b) { var k = asName(DIM, b, function (x) { return x.label; }); if (k) { if (dims.indexOf(k) < 0) dims.push(k); } else bad.push(String(b)); });
    if (bad.length) return { why: "This page has no grouping called “" + bad.join("”, “") + "”. Its groupings: " + DIMS.map(function (d) { return d.label; }).join(", ") + "." };
    var sp = t.split ? asName(DIM, t.split, function (x) { return x.label; }) : "";
    var d = clean({ form: t.form || "columns", m: m, dims: dims, split: sp, top: t.top || 0, target: t.target == null ? "" : t.target, title: t.title || "", size: size });
    if (!d.title) d.title = auto(d); d.id = newId();
    var why = fits(d); return why ? { why: why } : { def: d };
  }
  function asPut(list) {
    if (!can || !layout) return "This page cannot be changed here.";
    if (roomWhy(list.length)) return roomWhy(list.length);
    apply(function () { list.forEach(function (d) { layout.push(here(d)); }); }, list.length === 1 ? "Drawn from Madav's description. Undo takes it back." : list.length + " tiles drawn from Madav's description. Undo takes them back.");
    var n = GRID && GRID.querySelector('[data-wg="' + list[0].id + '"]'); if (n && n.scrollIntoView) n.scrollIntoView({ block: "nearest", behavior: "smooth" });
    return "";
  }
  function asDrop(ids) {
    if (!layout || !layout.some(function (it) { return ids.indexOf(it.id) >= 0; })) return false;
    apply(function () { for (var i = layout.length - 1; i >= 0; i--) if (ids.indexOf(layout[i].id) >= 0) layout.splice(i, 1); }, "Taken back.");
    return true;
  }
  /*>app*/
  // this page's KPIs drawn for another page (a KPI shown there too)
  var ENG = LIVE.eng[view] = {
    drawn: function () { return TDN; },                            // tiles drawn so far by this engine (plan step PF5: the budgets count them, never by a function's name)
    months: function () { return X.M || []; },                     // the months its figures hold (a lens: PORTAL.glass.reach)
    boards: function () { return BDN; },                           // and boards (step SP2: an opening draws one; a page made ready for a figure shown elsewhere none)
    lines: function () { var c = OVER && OVER.bare ? bareCur() : env.cur() || {}, r = c.rows || []; return OVER ? OVER.rows(r) : r; },      // the lines a chart of this source is counted from, under what another dashboard lays on it (`under`): for that dashboard's file (step VF2, F496)
    under: function (sp, fn) { return under(sp, fn); },               // a chart of this source drawn for another dashboard, under that one's filters by name (step FL1b)
    // whether a filter named `l` reaches a chart of this source: it has the column and the chart neither stands apart nor filters it itself (step FL1b, B30, B31)
    reaches: function (d, l) { var k = DIMS.filter(function (x) { return String(x.label).toLowerCase() === l && C[x.key] !== undefined; })[0]; return !!k && !(d && d.f && Object.keys(d.f).length && (d.ap || d.f[k.key])); },
    way: { now: function (own) { return wayNow(own); }, put: function (o) { return wayPut(o); }, print: function () { return wayPrint(); }, laid: function () { return LIVE.laid && LIVE.laid[view] || null; }, own: function () { return cur >= 0 && !!views[cur] && !views[cur].st; } },      // which view, tab and controllers show, as values (step FL3); `laid`: how often a step put the filters or the tab; `own`: is it the view the page keeps by itself
    stand: function (id, d) { return standOf(id, d); },               // a chart of this source as it stands in the visit, for the dashboard that borrows it (step SV2)
    came: function (k) { came(k); },                               // the figures of the page `k` are other than a moment ago (PORTAL.farCame)
    // what this page's figures are read from, as one short text (step SP1): a print of its list of every line, of the names of its
    // groupings' members, of its groupings and measures, and of the filters it stands under; the same text for the same data and
    // filters, in any visit; "" with no lines at hand
    stamp: function () {
      try {
        var L = PORTAL.ledger, r = bookData(); if (!L || !L.print || !Array.isArray(r)) return "";
        return L.once(r, "\u0001stamp", function () {
          return L.print(r) + "/" + L.print(JSON.stringify([DIMS.map(function (x) { return [x.key, x.label]; }), Object.keys(MEAS).map(function (k) { return [k, MEAS[k].label]; })])) + "/" + Object.keys((D && D.dims) || {}).sort().map(function (k) { return L.print([D.dims[k] || []]); }).join(".");
        }) + "/" + L.print(filtSig());
      } catch (e) { return ""; }
    },
    // what still waits on this page (the checks'): tiles left for later, the story's steps being found, ideas asked for later
    readings: function () { return { late: LATE ? 1 : 0, rem: REMS, ideas: IDEAQ.length }; },
    // a KPI copied here while this page is already drawn (hidden, woken for another page): it is taken in at once, so it is there when
    // the page next shows (step WK1; render takes LIVE.inbox)
    far: function () { farHeard(); },                              // another tab of the browser kept something of the dashboards (step HF13)
    take: function () { if (LIVE.inbox[view] && !state.editing) env.render(); }, untake: function (ids) { return untake(ids); }, heard: function () { return heard(); },
    // the tab this page shows ("" its Main): what the basket adds here lands on it (observation 362)
    tabShown: function () { try { var ts = tabsOf(); return ts.length ? tabNow(ts) : ""; } catch (e) { return ""; } },
    titleWay: function (d, t, blk) { try { return titleWay(d, t, blk); } catch (e) { return ""; } }, titleSay: function (d, way) { try { return titleSay(d, way); } catch (e) { return ""; } }, titled: function (d, t, blk) { try { return titled(d, t, blk); } catch (e) { return t; } },      // a title the app made (step R-Behind)
    auto: function (def) { try { return auto(clean(def)); } catch (e) { return ""; } }, draw: function (def, id) { var d = clean(def); d.id = id || d.id; var n = kpi(d, "wg-" + d.id); delete EXPORT[d.id]; return n; },
    // the window that describes a KPI of this page, opened on another page (a reader's own slide): its "Add" hands the description over;
    // given one (`def`, a chart on a slide changed in its page's own window: plan step S14), it opens on it and "Save changes" hands it back
    // `o` (step N14): { seed, from: { list, now, go }, said }: a new chart described from another source, with "Figures from" first
    ask: function (mount, done, def, o) { o = o || {}; openWin(def && typeof def === "object" ? clean(copy(def)) : null, { mount: mount, done: done, seed: o.seed || null, from: o.from || null, said: o.said || null, only: o.only || null, ok: o.ok || null, title: o.title || "", pane: o.pane || null, change: !!o.change, made: o.made || "", typed: o.typed || null }); },
    // a description of another page's engine made one of this page (step N14): its form, title and look kept; the measures, dimensions
    // and filters this page does not have dropped and named ([what, name, own words]); `nm`: that page's names, { m: {key: label}, d: {key: label} }
    carry: function (def, nm) { try { return carryDef(def, nm || {}); } catch (e) { return { d: null, dropped: [] }; } },
    // the window that changes the figures of a data set of the reader's own, opened where its chart stands (`mount`: where its window
    // stands; `done`: told once the figures are kept, in the place of this page drawn again)
    figures: openFigures,      // a slide's editing screen alone asks it (templates/editor/drawing.js); a dashboard leads to the Data Factory (step DA4h)
    // a chart of this page under a view of its own (plan step S14; the owner's observation 11b): `lens()` a view (what clicks keep);
    // `pin(it, lens)` the chart drawn from every line of this page under its own filters and that view's clicks, never the page's
    // filters: a KPI of the reader's own by its description, a standard one by the description of what it shows (one drawn by this
    // page alone, with no such words, as this page draws it); `about(it)` what a chart's panel offers: its description, the forms that
    // can show it, the measures, groupings and months of this page and the members it can light; `art(form)` a form's drawing
    lens: function () { return lensMake(); },
    // what the one filter bar asks of this page for a view (step OL-3c: a slide's page filters): the groupings it can be filtered by,
    // a member's name, and what a grouping still offers under the view's other filters ([[member, lines]]; a ticked one always stays)
    filt: function (L) {
      var c0 = env.cur(), every = c0.every || c0.rows || [];
      return { dims: DIMS.map(function (d) { return { key: d.key, label: d.label, many: d.many || String(d.label).toLowerCase(), sheet: d.sheet, mine: d.mine }; }),
        name: function (dim, k) { var a = PORTAL.filters.away(k); return dim === "month" ? X.monYear(k) : a !== null ? PORTAL.filters.called(a) : PORTAL.filters.called((D.dims[dim] || [])[k], D.dims[dim]); }, raw: function (dim, k) { var a = PORTAL.filters.away(k); return dim === "month" ? String(k) : a !== null ? a /* a ticked name only another source has: said by its name, never "undefined" (step VF2) */ : String((D.dims[dim] || [])[k]); }, has: function (dim, nm, sheet) { return this.find(dim, nm, sheet) !== null; }, find: function (dim, nm, sheet) { if (dim === "month") return has(MI, nm) ? nm : null; var i = sheet === undefined ? (D.dims[dim] || []).indexOf(nm) : PORTAL.names.meet(D.dims[dim] || [], nm, (DIM[dim] || {}).sheet, sheet)[0]; return i === undefined || i < 0 ? null : i; },      // `find`: this source's member of that name (`sheet` given: another source's, PORTAL.names.meet), whatever the filters leave of it just now
       
        list: function (dim) {
          var ci = C[dim], tot = {}, on = (L && L.F()[dim]) || {}; if (ci === undefined) return [];
          (L ? L.rows(every, dim) : every).forEach(function (r) { var v = r[ci]; if (v != null) tot[v] = (tot[v] || 0) + 1; });
          Object.keys(on).forEach(function (k) { if (!has(tot, k)) tot[k] = 0; });
          var list = Object.keys(tot).map(function (k) { return [k, tot[k]]; });
          if (dim === "month") list.sort(function (a, b) { return a[0] < b[0] ? -1 : 1; }); else { list.sort(function (a, b) { return b[1] - a[1] || a[0] - b[0]; }); PORTAL.kpiHost.byOwn(list, DIM[dim] || {}, function (k) { return (D.dims[dim] || [])[k]; }); }
          return list;
        } };
    },
    pin: function (it, L) {
      var sd = it && it.std ? STDBY[it.std] : null, d = it && it.kpi ? clean(copy(it.kpi)) : sd ? stdDesc(sd) : it ? seedDesc(it.std) : null;
      if (!d) { var nd = sd ? sd.draw() : null; if (nd) nd._pageOwn = true; return nd; }      // one drawn by this page alone, with no words of what it shows: as this page draws it, under its filters
      d.id = /^[\w-]{1,40}$/.test(String(it.id || "")) ? String(it.id) : d.id;
      if (it.kpi && it.kpi._top && d.f.month) d._top = 1;            // a month a controller lays on top for the moment (step OF1; `clean` keeps no such mark)
      if (it.kpi && Array.isArray(it.kpi._yb) && C.month !== undefined) d._yb = it.kpi._yb.filter(function (k) { return has(MI, k); });      // drawn a year before, under its own months (PORTAL.glass.way)
      if (it.kpi && it.kpi._sc && typeof it.kpi._sc === "object") d._sc = it.kpi._sc; if (it.kpi && /^wg-[\w-]{1,48}$/.test(it.kpi._at || "")) d._at = it.kpi._at;      // and on that chart's own scale (its drawing says it, `_sc`)
      var was = LENS, n; LENS = L || lensMake(); try { n = kpi(d, /^wg-[\w-]{1,48}$/.test((it.kpi && it.kpi._at) || "") ? it.kpi._at : "wg-" + d.id); } finally { LENS = was; }
      if (n && apart(d)) n._lensOff = true; else if (n && Object.keys(d.f || {}).length) n._lensBut = Object.keys(d.f);                           // it keeps to its own filters alone (step OF1): the view's filters are not on it
      delete EXPORT[d.id]; return n;
    },
    about: function (it, lite) {
      var self = this, dat = bookData(), d0 = it && it.kpi ? clean(copy(it.kpi)) : null;
      if (!dat || !it) return self.about0(it, lite);
      var out = BOOK.ask(dat, PORTAL.ledger.sig(["about", askOf(d0), it.std || "", it.kpi ? "" : String(it.id || ""), !!lite, DF, String(LIVE.pages[view] || view)]), function () { return self.about0(it, lite); });
      if (out && out.d && d0) out.d.id = d0.id;                      // the id this asking made, as without the ledger
      return out;
    },
    about0: function (it, lite) {
      var sd = it && it.std ? STDBY[it.std] : null, d = it && it.kpi ? clean(copy(it.kpi)) : sd ? stdDesc(sd) : it ? seedDesc(it.std) : null, out = { d: d, designed: !d && !!sd, seed: !!(it && !it.kpi && !sd && d), name: sd ? sd.name : !it.kpi && d ? d.title : "", page: LIVE.pages[view] || view };
      var FO = d && !lite ? formsOf(d) : null; out.forms = FO ? FO.can.slice() : []; out.noforms = FO ? FO.not : [];
      out.measures = Object.keys(MEAS).map(function (k) { return [k, MEAS[k].label]; });
      out.dims = DIMS.map(function (x) { return [x.key, x.label]; });
      out.months = DIM.month ? Object.keys(MI || {}).sort() : [];
      out.members = lite ? [] : litCan(d);
      out.monthName = function (k) { return X.monYear(k); };
      return out;
    },
    // the figures of a living block (plan step L4; the owner's observation 97: "a block's figures are chosen in the chart's own chooser"):
    // what a description of this page counts, as plain values a block's pure rule draws from (PORTAL.blocks.figs): its measure by its
    // first grouping, month by month, each figure also as this page writes it; the whole; with a second grouping, every pair (a flow's
    // from and to). Read as a chart on a slide is: from every line of this page under the description's own filters and the clicks
    // of the view it stands in (`L`, the slide's lens of this page), never under the page's filters
    figs: function (it, L) {
      var self = this, dat = L === false ? null : bookData(), d0 = it && it.kpi ? clean(copy(it.kpi)) : null;
      // a block on this dashboard's own tile follows the page's filters (plan step PF4): its data is the list of lines it counts under
      // them and its own filters, made once per filters (`PORTAL.dctl.keep`, `rowsNow`, `own`), so new filters are a new list and new
      // figures; a measure joined from another page's data is worked out every time, as before
      if (L === false && d0 && MEAS[d0.m] && !MEAS[d0.m].join && !(d0.mb && MEAS[d0.mb] && MEAS[d0.mb].join) && !(d0.per && MEAS[d0.per] && MEAS[d0.per].join)) {
        try { dat = own(clean(copy(it.kpi))).rows; } catch (e) { dat = null; }      // the lines `figs0` counts, as it finds them
        if (!Array.isArray(dat) || STEER || (Array.isArray(it.mx) && it.mx.some(function (k) { return k && MEAS[k] && MEAS[k].join; }))) return self.figs0(it, L);
        var qp = ["figs-page", askOf(d0), it.deep ? 1 : 0, !it.deep && Array.isArray(it.mx) ? it.mx.slice(0, 2).map(function (k) { return k ? String(k) : ""; }) : [], DF];
        return BOOK.ask(dat, PORTAL.ledger.sig(qp), function () { return self.figs0(it, L); });
      }
      if (!dat || !d0 || !MEAS[d0.m]) return self.figs0(it, L);
      var q = ["figs", askOf(d0), it.deep ? 1 : 0, !it.deep && Array.isArray(it.mx) ? it.mx.slice(0, 2).map(function (k) { return k ? String(k) : ""; }) : [], lensSig(L || null), DF];
      return BOOK.ask(dat, PORTAL.ledger.sig(q), function () { return self.figs0(it, L); });
    },
    // the sums a tile asks of this page's lines (plan step PF4's check, tools/perf/columns-check.js): its description as `about` reads
    // it, under a view of its own with the filters `f` ({ months, F: { grouping: [names] } }) put on it, its largest `k1` and `k2` kept
    // apart; plain values (every key and figure as the engine made them), or null where it counts no lines of this page
    sums: function (it, f, k1, k2) {
      var a = this.about0(it, true), d = a && a.d; if (!d || !MEAS[d.m]) return null;
      var was = LENS, L0 = lensMake(); if (f) L0.put({ months: f.months || [], F: f.F || {} }); LENS = L0;
      try { var q = cube(own(d).rows, d, k1 || 0, k2 || 0); return { form: d.form, keys1: q.keys1, keys2: q.keys2, v1: q.v1, v2: q.v2, cell: q.cell, total: q.total, count: q.count }; }
      finally { LENS = was; }
    },
    // the members of each grouping of this page by name, and its months (what the check filters by, one at a time)
    members: function () { var out = {}; DIMS.forEach(function (x) { if (x.key !== "month" && D.dims[x.key]) out[x.key] = D.dims[x.key].map(String); }); return { dims: out, months: DIM.month ? Object.keys(MI || {}).sort() : [] }; },
    // the data a figure of this page is kept under (plan step PF1): its list of every line, or null where it has none at hand
    print: function () { return bookData(); },
    book: function () { return BOOK; },
    sumsBook: function () { return CUBES; },                         // the book of this page's sums (plan step PF4): its counts, for the budgets and the check
    figs0: function (it, L) {
      PORTAL.ledger.did("figs0");                                   // counted for the budgets (plan step PF11)
      var d = it && it.kpi ? clean(copy(it.kpi)) : null; if (!d || !MEAS[d.m]) return null;
      var was = LENS, out = null; LENS = L === false ? was : L || lensMake();      // `L` false (plan step LD1): a block on this dashboard's own tile, read under the page's filters as a tile of one's own is
      try {
        var rows = own(d).rows, gs = d.dims.filter(function (k) { return k !== "month" && DIM[k]; }).slice(0, 2), g = gs[0] || "", hasM = !!DIM.month, base = Object.assign({}, d, { form: "bars", dims: [], split: "", calc: "" });
        var qm = hasM ? cube(rows, Object.assign({}, base, { dims: ["month"] }), 0, 0) : null, months = qm ? qm.keys1.filter(function (k) { return k !== "~" && qm.v1[k] != null; }).sort().slice(-36) : [], m = (qm || cube(rows, base, 0, 0)).m;
        var qa = cube(rows, base, 0, 0), wr = function (v) { return v == null ? "" : String(m.fmt(v)); };
        out = { m: String(m.label || ""), by: g ? String(DIM[g].label || "") : "", months: months.map(String), names: months.map(function (k) { return String(text("month", k)); }), rows: [],
          tot: { v: months.map(function (k) { return num(qm.v1[k]); }), s: months.map(function (k) { return wr(qm.v1[k]); }) }, all: { v: num(qa.total), s: wr(qa.total) } };
        if (g) {
          var q1 = cube(rows, Object.assign({}, base, { dims: [g], split: hasM ? "month" : "" }), 0, 0);
          // a member's own picture, from a column of this page's data (plan step LO1; the owner: "Both: a column, else upload"): the first
          // value of one of its lines that is a picture's address (a web address ending as a picture does, or a picture kept in the file)
          var pics = {}, PICV = /^(https:\/\/[^\s"'<>\\]{4,300}\.(png|jpe?g|webp|gif|svg)(\?[^\s"'<>\\]*)?|data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+\/=]{1,60000})$/i;
          try { var kf = keyFn(rows, g, m); for (var ri = 0; ri < rows.length && ri < 20000; ri++) { var rk = kf(rows[ri]); if (rk == null || pics[rk] !== undefined) continue; pics[rk] = ""; var rr = rows[ri]; for (var fk in rr) { if (typeof rr[fk] === "string" && rr[fk].length > 11 && PICV.test(rr[fk])) { pics[rk] = rr[fk]; break; } } } } catch (e2) { pics = {}; }
          var mem = q1.keys1.filter(function (k) { return k !== "~" && q1.v1[k] != null; });
          mem.slice(0, 12).forEach(function (k) {
            var nm = String(text(g, k, true)), at = PORTAL.atlas ? PORTAL.atlas.at(nm) : null;
            var row = months.length ? { n: nm, v: months.map(function (mk) { return num(q1.cell[k + "|" + mk]); }), s: months.map(function (mk) { var c = q1.cell[k + "|" + mk]; return c === null ? "\u2013" : wr(c == null ? 0 : c); }) } : { n: nm, v: [num(q1.v1[k])], s: [wr(q1.v1[k])] };
            if (months.length) { row.w = num(q1.v1[k]); row.ws = wr(q1.v1[k]); }      // its whole over the months, as this page counts it (a funnel's stage, a ring: step L5)
            var no9 = []; months.forEach(function (mk, i9) { if (q1.cell[k + "|" + mk] == null) no9.push(i9); }); if (no9.length) row.no = no9;      // the months it has no row or no figure in, whose 0 is none (step FF3): the remarkable's steps ask it
            if (at) row.at = [at[0], at[1]]; if (pics[k]) row.p = pics[k]; out.rows.push(row);
          });
          if (mem.length > 12) out.left = { n: mem.length - 12, v: adds(Object.assign({}, base, { dims: [g] })) ? mem.slice(12).reduce(function (a, k) { return PORTAL.exact.add(a, q1.v1[k]); }, 0) : 0 };      // the members past the twelve: how many, and what they hold together, so that a block's total and shares are of them all (step HF9, point F417)
        }
        if (gs[1]) {
          var q2 = cube(rows, Object.assign({}, base, { dims: [g], split: gs[1] }), 5, 5), k1 = q2.keys1.filter(function (k) { return k !== "~"; }).slice(0, 5), k2 = q2.keys2.filter(function (k) { return k !== "~"; }).slice(0, 5);
          if (k1.length && k2.length > 1) out.to = { by: String(DIM[gs[1]].label || ""), from: k1.map(function (k) { return String(text(g, k, true)); }), names: k2.map(function (k) { return String(text(gs[1], k, true)); }), v: k1.map(function (a) { return k2.map(function (b) { return num(q2.cell[a + "|" + b]); }); }), s: k2.map(function (b) { return wr(k1.reduce(function (s0, a) { return s0 + num(q2.cell[a + "|" + b]); }, 0)); }) };      // a cell below zero as it is: the block says what it cannot draw (step HF9, point F417)
          if (out.to) { var none = []; k1.forEach(function (a, i) { k2.forEach(function (b, j) { if (q2.cell[a + "|" + b] === null) none.push([i, j]); }); }); if (none.length) out.to.no = none; }      // its empty cells beside them, no 0 (step BK1, point F565)
        }
      } catch (e) { out = null; } finally { LENS = was; }
      // further measures by the same grouping (plan steps L7 and L8: a duel, a tug of war, a balance, dumbbells or a pyramid of two
      // measures; a bubble race's up and size): `it.mx`, each read as the block's own measure is, in its place (none: null)
      if (out && Array.isArray(it.mx) && !it.deep) { var self = this, more = it.mx.slice(0, 2).map(function (k) { return k && MEAS[k] ? self.figs({ kpi: Object.assign({}, it.kpi, { m: k }), deep: 1 }, L) : null; }); if (more.some(Boolean)) out.more = more; }
      return out;
    },
    noted: function (it, L) { return noted(it, L, function (d) { if (it.kpi._top && d.f.month) d._top = 1; }); },      // what the line under a chart compares (widgets/noted.js, step FF3)
    // the single figures that stand on this page, and one of them as its tile writes it (step FX13)
    ones: function () { return solos(); }, one: function (x) { try { return soloNow(x); } catch (e) { return null; } },
    // a figure's working (plan step TD7): `workOf` below
    work: function (it, L) { return workOf(it, L); },
    // a description made again for one of these forms (as the chart icon of a tile changes it), or nothing where that form cannot show it
    as: function (def, f) { try { var d = clean(copy(def)); return d.form === f ? d : asForm(d, f); } catch (e) { return null; } },
    fits: function (def) { try { return fits(clean(copy(def))); } catch (e) { return "This KPI could not be read."; } },
    // what a chart's ideas are asked with, made once for a slide's chart and a dashboard's tile (step EN7; observation 459, row 23 of the audit:
    // "forThing works the ideas out for a tile too"): `ideaAbout(A)`, what the chart's page holds as the register's rules read it, from what
    // `about` says of the chart (its measures, its groupings without the months, how many months, the column of countries a map can be
    // drawn by, the forms that can show it); `ideaOk(w)`, this page's own rule for a description an idea would give
    ideaAbout: function (A) {
      var self = this, dims = ((A && A.dims) || []).filter(function (p) { return p[0] !== "month"; }), m0 = (((A && A.measures) || [])[0] || [])[0], ctry = "";
      dims.forEach(function (p) { if (!ctry && m0 && self.as({ form: "bars", m: m0, dims: [p[0]] }, "map")) ctry = p[0]; });
      return { measures: A.measures, dims: dims, all: A.dims, months: (A.months || []).length, ctry: ctry, forms: A.forms };
    },
    ideaOk: function (w) { var r = this.as(w, w.form); return r && !this.fits(r) ? r : null; },
    formOf: function (it) { var sd = it && it.std ? STDBY[it.std] : null, d = it && it.kpi ? clean(copy(it.kpi)) : sd ? stdDesc(sd) : it ? seedDesc(it.std) : null; return d ? d.form : ""; },
    art: function (form) { return shape(form); },
    // every option of a KPI of this page as data, and one set by its key (round step R18): what the Add window offers, for any place
    // that holds a chart of this page; `put` answers { d } or { why } by this page's own rules
    opts: function (def, cx) { try { return optsOf(def, cx) || null; } catch (e) { return null; } },
    put: function (def, k, v) { return putOpt(def, k, v); }, table: function (def) { return tabOf(def); },      // a chart that is a table on a slide, by what it is: a slide draws it under no name of its own
    // what a sticker asks of this page's data (plan step TD4; PORTAL.stickers.own): months, and which of them the chart `d` counts under the view `L`
    stickx: function (d, L) { return skX(d, L); },
    // what already stands on this page, for a slide or a dashboard that wants it as it is: the standard KPIs by their ids and
    // the reader's own by their descriptions; a standard one drawn for another page; the filters that are on, and all of them off
    // (`all`: with the charts of other pages that stand on this one, each its own page's; step AC1)
    list: function (all) { return STD.map(function (x) { return { std: x.id, name: x.name }; }).concat((layout || []).filter(function (it) { return it.type === "far" ? !!all && !!it.from && it.from !== view : it.type === "kpi" && !it.kind; }).map(function (it) { if (it.type === "far") return Object.assign({ from: it.from, name: nameOf(it), raw: copy(it) }, it.std ? { std: it.std } : { kpi: copy(it.kpi) }); var c = clean(copy(it)); delete c.tab; delete c.at; return { kpi: c, name: nameOf(it), said: saidOf(it), raw: copy(it) }; })); },      // `raw`: the tile as it stands, for a copy or a live one (step CD1)
    // the figures the dashboard opens on, in their order, and the theme they wear: for a small picture of it drawn elsewhere (the presenter's window, step PW1)
    sheet: function (d) { return figsDrawn(d.std ? { id: d.std } : Object.assign(clean(copy(d)), { id: "hd" + newId() })); },      // the figures of a chart of this page shown on another, for that page's spreadsheet file (step HD1)
    tops: function (ids) { var tabs = tabsOf(), tn = tabs.length ? tabNow(tabs) : null; return { wear: wearK, tiles: (layout || []).filter(function (it) { return !it.hide && (ids ? ids.indexOf(it.id) >= 0 : !tabs.length || (it.tab || "") === tn) && (!it.type || it.type === "far" || (it.type === "kpi" && !it.kind)); }).map(function (it) { return { id: it.id, from: it.type === "far" ? it.from : view, std: it.type === "far" ? it.std : it.type ? undefined : it.id, kpi: it.type === "far" ? it.kpi : it.type ? clean(copy(it)) : undefined, name: it.name, size: "w" + widthOf(it) }; }) }; },
    std: function (id) { var x = STDBY[id], sd0 = x ? null : seedDesc(id); return x ? x.draw() : sd0 ? kpi(sd0, "wg-" + sd0.id) : null; },      // a file's tile named by its id before plan step OT1: the chart its file made
    on: function () { return picks().length; },
    // which filters the page shows (the reader's choice, kept with the view): null is the standard set
    shown: function (val) { apply(function () { LIVE.shown[view] = val; }, val ? "The filters that show are kept in your view." : "The standard filters show again."); if (PORTAL.kpiHost.phone() && PORTAL.said) PORTAL.said.hush(); },      // (on a phone the notice would lie over the sheet of filters, whose rows say it: F182)
    clear: function () { var n = 0, p; while ((p = picks()).length && n++ < 60) env.choose([p[0]]); },
    // its columns, for the New screen's "From what you have" (PORTAL.farCols): each is a chart of this page's data (plan step U2)
    cols: function () { return colList(); }, byCol: function (k) { return byCol(k); },
    // the chart of a table brought in with a deck (piece 7): its figure columns (by their names) over its first column, by a
    // fixed rule: one figure as columns (a line over many months), two to four as columns side by side in one chart
    // the assistant's way in (piece 9): read what shows, with its figures; check, put and take back a tile it described
    assist: typeof asRead === "function" ? { read: function () { try { return asRead(); } catch (e) { return { tiles: [] }; } }, check: function (t) { try { return asCheck(t); } catch (e) { return { why: "This tile could not be read." }; } }, put: asPut, drop: asDrop } : null,
    chartOf: function (names, first, title) {
      try {
        var low = function (x) { return String(x || "").replace(/\s+/g, " ").trim().toLowerCase(); }, want = (names || []).map(low);
        var ms = Object.keys(MEAS).filter(function (k) { return !MEAS[k].per && want.indexOf(low(MEAS[k].label)) >= 0; });
        ms.sort(function (a, b) { return want.indexOf(low(MEAS[a].label)) - want.indexOf(low(MEAS[b].label)); });
        if (!ms.length) ms = Object.keys(MEAS).filter(function (k) { return !MEAS[k].per; }).slice(0, 1);
        var dk = DIM.month ? "month" : ((DIMS.filter(function (d) { return low(d.label) === low(first); })[0] || DIMS.filter(function (d) { return d.key !== "month"; })[0] || {}).key);
        if (!dk || !ms.length) return null; ms = ms.slice(0, 4);
        var d = ms.length === 1 ? { form: dk === "month" && monthsN() > 18 ? "line" : "columns", m: ms[0], dims: [dk], size: "w12" }
          : { form: "mix", m: ms[0], as0: "columns", more: ms.slice(1).map(function (k) { return { m: k, as: "columns", axis: "l" }; }), dims: [dk], size: "w12" };
        // with no title of its own, the chart says what it holds: its figures and what they stand by ("2025 and 2026 by region")
        var ml = ms.map(function (k) { return MEAS[k].label; }), dl = (DIM[dk] || {}).label || "";
        d.title = String(title || ((ml.length > 1 ? ml.slice(0, -1).join(", ") + " and " + ml[ml.length - 1] : ml[0]) + (dl ? " by " + dl.toLowerCase() : ""))).slice(0, 80);
        d = clean(d); return fits(d) ? null : d;
      } catch (e) { return null; }
    } };
  // ---- a dashboard draws what changed and what is in view (plan step PF5; the deep review's D3, the owner's observation 276)
  // On the editing screen a tile whose description and everything else it is drawn from are as they were is not drawn again: its node,
  // its figures to download (`EXPORT`), its lines and the form it shows are kept under one signature (`keepSig` for the page,
  // the tile's description for itself) and put back in the new grid. Anything that is not known to be the same draws it again.
  // A window open over the page changes no tile (step SP5): what it lays on the page to hold it still (`PORTAL.popMid`) is no part of the signature.
  var TILES = {}, LATE = null, STOOD = null, GTAB = null, TDN = 0, BDN = 0, BNOW = null, NODEID = typeof WeakMap === "function" ? new WeakMap() : null, NODEN = 0;
  function idOf(x) { if (!x || typeof x !== "object" || !NODEID) return String(x); var n = NODEID.get(x); if (!n) NODEID.set(x, n = ++NODEN); return n; }
  function keepSig(free, fineF, tnow) {
    /*app<*/
    if (!NODEID || !editOn() || LENS || LKFLY || STEER || CARM || JARM || PORTAL.lateTiles === false) return "";
    try {
      var c = env.cur() || {}, IB = PORTAL.ideabox, LG = PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.now ? PORTAL.shell.lang.now() : "", de = document.documentElement, S9 = slidesOf();
      return [view, filtSig(), idOf(c.rows), idOf(c.all), idOf(c.every), idOf(D && D.rows), JSON.stringify(HOLD), JSON.stringify(LIVE.drill || null), JSON.stringify([LIVE.slice, LIVE.two, LIVE.ord]), JSON.stringify(LIVE.mk || null),
        JSON.stringify(IDEA_PV || null), JSON.stringify(stepSt || null), JSON.stringify(mvSt || null), JSON.stringify(wearK || null), JSON.stringify(tabOrd || null), JSON.stringify([BKHOLD, BKKIND, BKCMP, TFS]),
        String(tnow), free ? 1 : 0, fineF, window.innerWidth, LG, de.getAttribute("data-theme") || "", de.className.replace(/\bpop-(still|gut)\b/g, "").trim(), CMPAGE ? JSON.stringify(X.cmp()) : "", JSON.stringify((PORTAL.company && PORTAL.company.admin) || null),
        IB && IB.isOpen && IB.isOpen() ? "o" + IB.id() : "", S9 ? JSON.stringify(S9.list().map(function (x) { return [x.id, x.title]; })) : "", PORTAL.collect ? PORTAL.collect.count() : 0, JSON.stringify(dashTargets({}).map(function (t) { return [t.key, t.name]; }))].join("\u0002");
    } catch (e) { return ""; }
    /*>app*/
    return "";
  }
  function tileSig(it, KS) {
    if (!KS || it.kind === "lchart" || it.kind === "ctl" || it.kind === "table" || it.type === "far" || it.mo || WHATS[it.id] || SAYS[it.id]) return "";
    var IB = PORTAL.ideabox; return KS + "\u0003" + JSON.stringify(HOLD[it.id] || it) + "\u0003" + JSON.stringify(it) + "\u0003" + (IB && IB.state ? IB.state("dash:" + view, it.id) : "");
  }
  // -> the tile's node kept and put back (its figures, lines and form with it), null for a tile that draws nothing, undefined: draw it
  function keepTake(it, KS, B) {
    var k = tileSig(it, KS), o = k && TILES[it.id]; if (!o || o.k !== k || !o.n || !o.n.parentNode) return undefined;
    var n = o.n; if (o.ex) EXPORT[it.id] = o.ex; if (o.ro && typeof ROWSOF === "object") ROWSOF[it.id] = o.ro; if (o.asd) ASD[it.id] = o.asd;
    var on = (!!sel && sel === it.id) || inMany(it.id); n.classList.toggle("wg-sel", on); if (on) n.setAttribute("aria-current", "true"); else n.removeAttribute("aria-current"); handles(n, on && editOn());      // chosen or not, as `mark` lays it
    if (B.free) B.put.push([it, n]);
    return n;
  }
  function keepPut(it, KS, n, KT) { var k = n ? tileSig(it, KS) : ""; if (k) KT[it.id] = { k: k, n: n, ex: EXPORT[it.id], ro: typeof ROWSOF === "object" ? ROWSOF[it.id] : null, asd: ASD[it.id] }; }
  // A dashboard read draws the tiles in view first: a chart tile well below the fold (by the rows its tiles fill, each row reckoned
  // short) stands as an empty tile of its width until it comes near the screen, or a moment after the first frame, one a task. Drawn
  // again (a filter, a preview, a change), only a tile that stood wholly below the fold waits, at the height it stood (`lateWas`, plan
  // step PF12), so the page never grows shorter under a reader scrolled down to it.
  // Since step SP1 (observation 476: "Only what shows is drawn") the tiles of a page with steps, looks, connectors or motion wait too: only a tile that itself
  // moves, follows, holds a connector's end or is acted on by a click stands at once, and every tile stands while a step is in hand,
  // a strip plays by itself or is told by scrolling, or the page goes to a look. A tab clicked is a board read afresh. Never on the
  // editing screen, a slide, a show or a file; whatever reads the tiles first draws them all (`lateAll`).
  // a page marked to be presented or made into a file shows every tile at once
  if (root && root.host && typeof MutationObserver === "function") new MutationObserver(function () { var ho = root.host; if (ho) blockShow(); if (ho && (ho.hasAttribute("data-present") || ho.hasAttribute("data-export"))) Promise.resolve().then(lateAll); }).observe(root.host, { attributes: true, attributeFilter: ["data-present", "data-export", "data-pz-page"] });
  function lateAll() { var L = LATE; if (L) L.all(); }
  // Drawn again (a filter, a preview, a change of the page read; plan step PF12): a tile that stood wholly below the fold of the board
  // drawn before waits the same way, at the height it stood (`was`: its place and height on the page, read from the board before it
  // goes), so the page is never shorter under a reader scrolled down and nothing in view moves; tiles above the fold and in view are
  // drawn at once.
  function lateWas(G) {
    if (!G || !G.isConnected || PORTAL.lateTiles === false || !G.getClientRects().length) return null;
    var sy = window.scrollY || 0, out = {}, n = 0;
    Array.prototype.forEach.call(G.children, function (c) { var id = c.getAttribute("data-wg") || c.getAttribute("data-wl"); if (!id) return; var r = c.getBoundingClientRect(); out[id] = [r.top + sy, r.height]; n++; });
    return n ? out : null;
  }
  // where the tiles of the board that stands are, and how far the page is scrolled, said by the page's holder before it takes the page shown
  // away to draw it again (a dashboard made from a file, templates/views/lib/kpihost.js `drawNow`): a grid taken out of the page has no place
  // to be measured at, so the board drawn next reads this once (step CL8: the wait of plan step PF12, which held on the built-in pages alone)
  function lateStood() { var w = lateWas(GRID); STOOD = w ? { was: w, sy: window.scrollY || 0 } : null; }
  function lateFrom(free, KS, was, sy) {
    if (PORTAL.lateTiles === false || free || editOn() || LENS || LKFLY || (stepSt && (stepSt.play || stepSt.sc || stepNow())) || playing() || typeof IntersectionObserver !== "function" || !root || !root.host) return null;
    var de = document.documentElement, ho = root.host, held = {};
    (layout || []).forEach(function (it) { if (it && it.on) { held[it.id] = 1; (Array.isArray(it.on.things) ? it.on.things : []).forEach(function (id) { held[id] = 1; }); } });      // what a click acts on, and the tile clicked
    joinList().forEach(function (j) { held[j.a] = 1; held[j.b] = 1; });      // a connector's two ends
    if (PORTAL.presenting() || de.hasAttribute("data-file") || de.hasAttribute("data-viewer") || ho.hasAttribute("data-present") || ho.hasAttribute("data-export")) return null;
    var vh = window.innerHeight || 800, fold = (typeof sy === "number" ? sy : window.scrollY || 0) + vh + 200, x = 12, top = 190, rowH = 0, wait = [], then = [], B0 = null, G0 = null, done = false;
    function cols(d) { var w = +String((d && d.size) || "w12").replace(/\D/g, ""); return w > 0 && w <= 12 ? w : 12; }
    // each row reckoned shorter than such tiles stand (a row of figures 150 pixels, a chart 516 to 652, a table 801, every line 1,112 on
    // a laptop), so a tile in view is not left for later
    // (a figure, a small line, a gauge, a bullet, a scorecard, a slicer and a timeline can stand as low as a row of figures: step SP1)
    function tall(d) { var f = d && d.form; return f === "figs" || f === "figure" || f === "spark" || f === "gauge" || f === "bullet" || f === "score" || f === "slicer" || f === "timeline" ? 140 : f === "lines" ? 800 : f === "table" || f === "keys" ? 600 : 420; }
    var L = {
      past: function (it) {
        var d = HOLD[it.id] || it, sd = STDBY[it.id], w = cols(sd && sd.size && !d.size ? sd : d);
        if (x + w > 12) { top += rowH; rowH = 0; x = 0; } x += w; rowH = Math.max(rowH, tall(d));
        if (was) { var o9 = was[it.id]; if (!o9 || o9[0] <= fold || !(o9[1] > 0)) return false; }      // drawn again: by where it stood (plan step PF12)
        else if (top <= fold) return false;
        if (it.type !== "kpi" || it.kind || d.form === "text" || HOLD[it.id] || sel === it.id || WHATS[it.id] || SAYS[it.id]) return false;
        if (held[it.id] || it.mo || it.rc || it.tn || it.tp || it.mt || it.co || (it.fx && (it.fx.hz || it.fx.mat))) return false;
        return true;
      },
      add: function (it, B) {
        B0 = B; var d = HOLD[it.id] || it, ph = h("section", { cls: "panel wg wg-late " + ("w" + cols(d)), "data-wl": it.id, "aria-busy": "true", style: "min-height:" + (was && was[it.id] ? Math.ceil(was[it.id][1]) : 320) + "px" });
        wait.push([it, ph]); return ph;
      },
      one: function (p) {
        var i = wait.indexOf(p); if (i < 0) return; wait.splice(i, 1);
        var it = p[0], ph = p[1], n = null; if (LATE === L && ph.parentNode) { try { n = tileDraw(it, B0); } catch (e) { n = null; } if (n) ph.parentNode.replaceChild(n, ph); else ph.remove(); }
        if (!wait.length) L.end();
      },
      all: function () { while (wait.length) L.one(wait[0]); },
      end: function () { if (done) return; done = true; if (io) io.disconnect(); if (LATE === L) LATE = null; var t = then; then = []; t.forEach(function (f) { try { f(); } catch (e) {} }); },
      then: function (f) { if (done || !wait.length) f(); else then.push(f); },
      seen: function () { return !done && wait.length > 0 && !!G0 && G0.isConnected && !!G0.getClientRects().length; },      // its tiles are being drawn now (a board out of sight waits)
      drop: function () { done = true; if (io) io.disconnect(); io = null; wait = []; then = []; if (LATE === L) LATE = null; },      // a board drawn again: nothing of this one is watched or kept
      go: function (grid) {
        G0 = grid; if (!wait.length) { L.end(); return; } LATE = L;
        // the rest a moment later, one a task, after the first frame; on a page drawn out of sight (a section's small copies mount their
        // pages hidden) not until it shows, when the observer first sees one of them near the screen
        var hid = false, seen = function () { return !!G0.getClientRects().length; };
        var pump = function () { if (LATE !== L || !G0.isConnected || !wait.length) return; if (!seen()) { hid = true; return; } L.one(wait[0]); if (wait.length) setTimeout(pump, 0); };
        io = new IntersectionObserver(function (es) { var any = false; es.forEach(function (e) { if (!e.isIntersecting) return; any = true; var p = wait.filter(function (q) { return q[1] === e.target; })[0]; if (p) L.one(p); }); if (any && hid && wait.length) { hid = false; setTimeout(pump, 0); } }, { rootMargin: "400px 0px" });
        io.observe(G0); wait.forEach(function (p) { io.observe(p[1]); });      // the grid itself: a page drawn out of sight wakes the rest once it shows
        requestAnimationFrame(function () { setTimeout(pump, 0); });
      } }, io = null;
    return L;
  }
  // ---- the single figures of this page (step FX13), for a place that shows a figure alone (the home's blocks): which tiles hold one, in
  // the order they stand (its tabs, a free canvas from the top), and one of them as the tile writes it now, its calculation, its own
  // filters, the page's filters and all: the one drawer, dry, never a sum of the asker's own. A tile shown from another page is asked
  // of that page. With no such tile the page offers its measures' totals, each the description of a big figure
  var SOLOF = { figure: 1, gauge: 1, spark: 1, bullet: 1 };
  function soloOf(it) {                                              // what a tile of one figure counts, and on which page: { from, d } (d null: that page is not at hand), or null
    if (it.type === "kpi") return !it.kind && SOLOF[it.form] ? { from: view, d: it } : null;
    if (it.type !== "far") return null; if (it.kpi) return SOLOF[it.kpi.form] ? { from: it.from, d: it.kpi } : null;
    var e = PORTAL.farWake(it.from), a = null; if (!e || !e.about) return { from: it.from, d: null };
    try { a = e.about({ from: it.from, std: it.std }, true); } catch (x) { a = null; } return a && a.d && SOLOF[a.d.form] ? { from: it.from, d: a.d } : null;
  }
  function solos() {
    var ts = tabsOf(), free = isFree(), on = (layout || []).map(function (it, i) { return { it: it, i: i, t: ts.indexOf(it.tab || "") }; }).filter(function (x) { var w = x.it.hide ? null : soloOf(x.it); return !!(w && w.d); });
    on.sort(function (a, b) { var p = a.it.at, q = b.it.at; return a.t - b.t || (free && p && q ? p[1] - q[1] || p[0] - q[0] : 0) || a.i - b.i; });
    if (on.length) return { tiles: true, list: on.map(function (x) { return { std: x.it.id, name: nameOf(x.it) }; }) };
    return { tiles: false, list: Object.keys(MEAS).filter(function (k) { return !MEAS[k].per; }).map(function (k) { return { kpi: { form: "figure", m: k }, name: MEAS[k].label }; }) };
  }
  // `x`: a tile of this page by its id (`std`), or a description (`kpi`) -> { name, v, s, sub } ("" in `s`: nothing under these filters),
  // { wait: the page whose rows are being read }, or null: no such tile here any more
  function soloNow(x) {
    var i = x && x.std && layout ? at(String(x.std)) : -1, it = i >= 0 ? layout[i] : null, w = it ? soloOf(it) : x && x.kpi ? { from: view, d: x.kpi } : null, name = it ? nameOf(it) : ""; if (!w) return null;
    if (w.from !== view) { var e = PORTAL.farWake(w.from), r = e && e.one && w.d ? e.one({ kpi: w.d }) : null; return r ? (r.wait ? r : { name: name, v: r.v, s: r.s, sub: r.sub }) : { name: name, wait: w.from }; }
    var d = clean(copy(w.d)); if (!MEAS[d.m] || !SOLOF[d.form]) return null; if (it) d.id = it.id;
    var was = DRY, ex = EXPORT[d.id], had = has(EXPORT, d.id), o = null; DRY = true; ONEV = null;
    try { kpi(d, "wg-" + d.id); o = ONEV; } catch (e2) { o = null; } finally { DRY = was; ONEV = null; }
    if (had) EXPORT[d.id] = ex; else delete EXPORT[d.id];
    PORTAL.ledger.did("oneRead");                                   // counted for the checks
    return { name: name || d.title || MEAS[wyKey(d, d.m)].label, v: o && o.v != null ? num(o.v) : null, s: o && o.v != null ? show(o.m, o.v) : "", sub: (o && o.sub) || env.rangeText() };
  }
  // ---- what waits until after the page shows (step SP3): a tile's ranked list of ideas, asked for later, comes after the page's first
  // frame and after the tiles left for later (while they are being drawn), a tile or two a task, never a timer of its own
  var READN = 0, READT = 0, LASTK = "", IDEAQ = [], BOARDN = null;
  function readGo() {
    var n = ++READN; if (READT) { clearTimeout(READT); READT = 0; }
    if (!IDEAQ.length) return;
    var go = function () { READT = setTimeout(function () { READT = 0; readPiece(n); }, 0); };
    if (typeof requestAnimationFrame === "function" && !document.hidden) requestAnimationFrame(go); else go();
  }
  function readPiece(n) {
    if (n !== READN) return;
    if (LATE && LATE.seen()) { READT = setTimeout(function () { READT = 0; readPiece(n); }, 30); return; }
    var t0 = Date.now();
    while (IDEAQ.length) { ideaCome(IDEAQ.shift()); if (Date.now() - t0 >= 12) break; }
    if (IDEAQ.length) READT = setTimeout(function () { READT = 0; readPiece(n); }, 0);
  }
  function readOn() { if (!READT && IDEAQ.length) { var n = READN; READT = setTimeout(function () { READT = 0; readPiece(n); }, 0); } }
  function ideaLater(id) { if (IDEAQ.indexOf(id) < 0) IDEAQ.push(id); readOn(); }
  // the figures the notices read of the tiles that show (plan row F21), a piece a task (step SP1: they were all read in the one
  // task that laid the notices); each tile's are handed on as read, so the laying asks nothing again; a board drawn again meanwhile
  // lays its own
  function ntRead(grid, list, then) {
    (function piece() {
      if (GRID !== grid || !grid.isConnected) return; var t0 = Date.now();
      while (list.length) { var x = list.shift(), v = null; if (typeof x.F === "function") { try { v = x.F(); } catch (e) { v = null; } x.F = v; } if (Date.now() - t0 >= 24) break; }
      if (list.length) setTimeout(piece, 0); else then();
    })();
  }
  // the notices laid over the tiles of a board that show, once a moment has passed and their figures are read; at once where the board is
  // being cut into pages (`_nt`, asked by PORTAL.dashfit.tour), so a page is as high as it will be (step S17-Fc)
  function ntSay(B) {
    var grid = B.grid, ntIt = B.ntIt, R9 = PORTAL.register, l9 = PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.now ? PORTAL.shell.lang.now() : "en"; PORTAL.notice.lay(grid, ntIt, { where: "dashboards", lang: l9, t: PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.t, frames: R9 && R9.reg && R9.reg.frames ? R9.reg.frames[l9] || R9.reg.frames.en : null });
  }
  function ntNow(B) { if (B.ntIt.length && !B.grid._nt) B.grid._nt = function () { B.grid._nt = null; ntSay(B); }; }
  function ntLay(B) {
    if (!B.ntIt.length) return; ntNow(B); setTimeout(function () { if (!B.grid._nt || !B.grid.isConnected || document.getElementById("ed")) return; ntRead(B.grid, B.ntIt.slice(), function () { if (B.grid._nt) B.grid._nt(); }); }, 120);
  }
  // what is kept of a page for the next visit of this browser: the key its story's steps were found to stand under (values only)
  function lastKeep() {
    var K = PORTAL.keptAnswers; if (!K || !K.read || !layout || document.documentElement.hasAttribute("data-file")) return;
    var rec = { rem: remKept() }, k = JSON.stringify(rec); if (k === LASTK) return; LASTK = k;
    try { K.read(view, rec); } catch (e) {}
  }
  // one tile drawn with everything it wears (plan step PF5: lifted out of `board` so that a tile can be drawn alone, late or again).
  // `B`: the board being drawn (`grid`, `free`, `put`, `ntIt`, `lit`); -> the tile's node, not yet in the grid, or null
  // a tile of another source says which of the dashboard's filters that are on do not reach it, as the mock of step FL1 does (B30): the source has no
  // such column, or the filter stands on a figure, or a living block keeps to its own view. A tile that stands apart, or filters that column itself, says so already
  function missSay(it, node) {
    var O = PORTAL.kpiHost.overs && PORTAL.kpiHost.overs[view], bk = it.kind === "block" ? it.bk : null, from = it.type === "far" ? it.from : bk && bk.from && bk.from !== view ? bk.from : "", d = it.type === "far" ? (HOLD[it.id] || it).kpi : null, E = from && O ? LIVE.eng[from] : null;
    if (!E || !E.reaches || node.classList.contains("wg-reading") || (d && d.ap && d.f && Object.keys(d.f).length)) return;
    var gone = [], rest = []; O.on().forEach(function (f) { var has = E.reaches(null, String(f.label).toLowerCase()); if (!has && !f.fig) gone.push(f.label); else if (f.fig || bk) rest.push(f.label); });
    var name = LIVE.pages[from] || (PORTAL.shell && PORTAL.shell.title ? PORTAL.shell.title(from) : ""), say = function (l, tail) {
      if (!l.length) return; var p = h("p", { cls: "wg-passed", "data-miss": "" }); l.forEach(function (x, i) { if (i) p.appendChild(document.createTextNode(", ")); p.appendChild(h("span", { text: x })); });
      p.appendChild(document.createTextNode(l.length > 1 ? (tail ? " do not reach this tile: " : " do not reach this tile.") : tail ? " does not reach this tile: " : " does not reach this tile."));
      if (tail) { p.appendChild(h("span", { text: name })); p.appendChild(document.createTextNode(" has no such column.")); } node.appendChild(PORTAL.kpiHost.own(p, function () { return PORTAL.kpiHost.words(); }));      // (the names are a person's, the rest the app's)
    };
    say(gone, true); say(rest, false);
  }
  // what this dashboard's filters lay on a chart of another source; a copy (`whl`) reads that source without the filters of the dashboard made of it (step CD1)
  function overOf(it) { var O = PORTAL.kpiHost.overs && PORTAL.kpiHost.overs[view], sp = O ? O.spec() : null; return it.whl ? Object.assign({ by: {} }, sp, { bare: 1 }) : sp; }
  function tileDraw(it, B) {
    var node; TDN++;
    if (it.type === "far") node = PORTAL.farNode(HOLD[it.id] || it, farAgain(it.id), { skip: ".wg-quick, .wg-size, .wg-corner, .wg-memo", told: true, over: overOf(it) });      // a chart of another source: the slide's drawer (step AF-D), under its page's filters; a change made in its head where it is read: for the moment (plan step U5)
    else if (it.type === "kpi") node = kpi(HOLD[it.id] || it, "wg-" + it.id);
    else { try { var sd = STDBY[it.id];
        node = sd ? sd.draw() : null;
        var asNow = (HOLD[it.id] || it).as;                         // an idea previewed on the tile holds another form for the moment (plan step RG2)
        if (node && asNow) {      // a standard tile the reader chose to see in another form: the engine draws it from what the tile shows
          var sh = showsOf(sd, node), alt = sh && stdForms(sd, sh, sizeOf(node)).filter(function (x) { return x[0][0] === asNow; })[0];
          if (alt) { ASD[it.id] = alt[1]; node = kpi(alt[1], "wg-" + it.id); node._shows = sh; node.classList.add("wg-as"); }
        } } catch (e) { node = X.panel("wg-bad", (STDBY[it.id] || {}).name || "", "", h("p", { cls: "wg-why", text: "This KPI could not be drawn." })); } }
    if (!node) return null; missSay(it, node);
    if (it.type === "far" && LIVEAT[it.id] && LIVEAT[it.id].gone && !node.classList.contains("wg-bad")) { var gp = h("p", { cls: "wg-passed" }, [LIVEAT[it.id].gone === "page" ? "The dashboard it followed was deleted: it stays as it was there, with its filters." : "The chart it followed was taken off its dashboard: it shows it as it last was."]); node.appendChild(PORTAL.kpiHost.own(gp, function () { return PORTAL.kpiHost.words(); })); }
    var od = !node.classList.contains("wg-bad") ? oddOf(it) : null; if (od) {      // a copy sent here before: what its title says and what it shows (step CD1)
      var ob = h("div", { cls: "wg-odd" }, [h("p", { cls: "wg-passed" }, ["Its title says “" + od.says + "”, its figures are “" + od.is + "” of this dashboard. A chart copied here earlier can be so."])]);
      od.all.slice(0, 3).forEach(function (s) { var b = h("button", { cls: "btn", type: "button" }, ["Take its figures from “" + s.name + "”"]); b.addEventListener("click", function (e) { e.stopPropagation(); oddPut(it.id, s); }); ob.appendChild(b); });
      var ok9 = h("button", { cls: "btn", type: "button" }, ["Its title is right"]); ok9.addEventListener("click", function (e) { e.stopPropagation(); oddRight(it.id); }); ob.appendChild(ok9);
      node.appendChild(PORTAL.kpiHost.own(ob, function () { return PORTAL.kpiHost.words(); })); }
    var wd = HOLD[it.id] || it; if (wd.wn && PORTAL.canvas && PORTAL.canvas.win && PORTAL.canvas.win.tile) {      // seen through a shape (plan step SH4): its body, never its card or head
      var wb = node.querySelector(".wp-cvw") || Array.prototype.filter.call(node.children, function (c) { return !c.classList.contains("panel-head"); }).pop(); if (wb) PORTAL.canvas.win.tile(wb, wd); }
    var tvk = PORTAL.travel && it.kpi ? PORTAL.travel.keyOf({ page: it.type === "far" ? it.from : view, m: it.kpi.m, dims: it.kpi.dims }) : ""; if (tvk) node.setAttribute("data-tv", tvk);      // the identity a chart tile carries (plan step F1: things that travel)
    node.classList.add("wg"); node.setAttribute("data-wg", it.id); if (PORTAL.canvas && PORTAL.canvas.stepMarks) PORTAL.canvas.stepMarks(node, stepSt ? DS.of(it) : {}); var hd0 = node.querySelector(":scope > .panel-head"), ht0 = hd0 && hd0.querySelector(":scope > div > h3, :scope > div > h4, :scope > h3, :scope > h4"); if (hd0) hd0.classList.add("hd"); if (ht0) ht0.classList.add("sc-t");      // the tile's head: one section head (step HT9)
    if ((sel && sel === it.id) || inMany(it.id)) { node.classList.add("wg-sel"); node.setAttribute("aria-current", "true"); }
    if (it.size && it.type !== "kpi") { WS.forEach(function (w) { node.classList.remove(w); }); node.classList.add(it.size); }
    if (PORTAL.notice && !editOn() && !it.kind && (it.type === "kpi" || it.type === "far" || STDBY[it.id])) (function (it, node) {      // the dashboard notices (plan row F21): asked after the drawing, by the one rule a slide's chart is; never of a tile of words, a table typed, a controller, a block (`kind`): it has no figure of its own to notice, and said the dashboard's first measure (step FX14)
      var far = it.type === "far", df = far ? (HOLD[it.id] || it).kpi : it.type === "kpi" ? HOLD[it.id] || it : null, ht = node.querySelector(".panel-head h3, .panel-head h4");
      B.ntIt.push({ id: it.id, node: node, name: !ht ? "" : PORTAL.shell && PORTAL.shell.lang && PORTAL.shell.lang.plain ? PORTAL.shell.lang.plain(ht) : ht.textContent, own: !!ht && ht.getAttribute("translate") === "no", time: PORTAL.notice.timed(df),
        F: function () { var e = df && PORTAL.farWake ? PORTAL.farWake(far ? it.from : view) : null, x = far ? overOf(it) : null, ask = function () { return e.noted({ id: it.id, kpi: df }, false); }; return !e || !e.noted ? null : x && e.under ? e.under(x, ask) : ask(); } });      // a chart of another source as it is drawn here: under its page's filters and this one's (step FF3, F698)
    })(it, node);
    if (it.memo) node.appendChild(h("p", { cls: "wg-memo" }, [X.icon(["M5 4h14v12H9l-4 4z", "M8 8h8", "M8 12h5"]), h("span", { text: it.memo })]));
    if (it.type !== "kpi" && it.fx) fxOn(node, it);
    dress(node);
    if (it.co && PORTAL.callouts && !OVSTOOD) PORTAL.callouts.lay(node, it.co);      // its notes pinned to its points (plan step Y2)
    if (OVSTOOD === 1) { /* drawn for a downloaded page that lays these itself (step VF2, F687) */ }
    else if (it.tn && PORTAL.thenNow) PORTAL.thenNow.lay(node, { page: it.type === "far" ? it.from : view, spec: it.type === "far" ? { id: it.id, from: it.from, std: it.std, kpi: it.kpi, name: it.name } : it.type === "kpi" ? { id: it.id, kpi: HOLD[it.id] || it } : { id: it.id, std: it.id }, tn: it.tn, still: editOn() || !!OVSTOOD });      // then and now (plan step Y5)
    else if (it.tp && PORTAL.timePlay) PORTAL.timePlay.lay(node, { page: it.type === "far" ? it.from : view, spec: it.type === "far" ? { id: it.id, from: it.from, std: it.std, kpi: it.kpi, name: it.name } : it.type === "kpi" ? { id: it.id, kpi: HOLD[it.id] || it } : { id: it.id, std: it.id }, tp: it.tp, still: editOn() || !!OVSTOOD });      // play through time (plan step Y4)
    else if (it.mt && PORTAL.matter) PORTAL.matter.lay(node, { id: it.id, page: it.type === "far" ? it.from : view, spec: it.type === "far" ? { id: it.id, from: it.from, std: it.std, kpi: it.kpi, name: it.name } : it.type === "kpi" ? { id: it.id, kpi: HOLD[it.id] || it } : { id: it.id, std: it.id }, base: it.type === "far" ? null : false, view: function () { var S9 = PORTAL.kpiHost && PORTAL.kpiHost.state ? PORTAL.kpiHost.state(view) : null; return S9 && S9.F && S9.F.month ? Object.keys(S9.F.month) : []; }, mt: it.mt, still: editOn() || !!OVSTOOD, said: OVSTOOD === 2 });      // a chart with matter (plan rows AL1, BL1, BL8)
    // its height above the page and its material (plan rows AL2 and F15): values of its look, drawn by the one rule a slide's thing is
    if (it.fx && (it.fx.hz || it.fx.mat) && PORTAL.matter && !(THING[it.kind] && it.ob)) { PORTAL.matter.dress(node, it.fx, { glow: tcOf(it.fx.ln) || tcOf(it.fx.fill) || "var(--brand)" }); B.lit = true; }
    if (B.free) { B.put.push([it, node]); if (it.over) node.classList.add("wg-over"); if (it.zn) node.classList.add("wg-zone"); }
    quickTools(node, it, B.grid);
    if (sel && sel === it.id && editOn()) handles(node, true);
    return node;
  }
  // what the page hands its engine taken in, and its arrangement read, before a board is drawn and where none is (`board.ready`)
  function stdIn(std, shown) {      // `shown`: a board that is seen: what was sent here comes in then, so that its Undo stands beside it (step CD1)
    // a standard KPI is drawn by its page's own code ({ id, name, draw }). A description ({ id, name, kpi: { form, m, dims... } }: what
    // a page made from a file opens with) is no standard tile (plan step OT1, the owner's observation 245: "There should be one single
    // logic"; chosen: "Made as ordinary charts"): it is one of the page's opening set (`SEED`), an ordinary chart tile from its first
    // drawing, kept, changed and drawn as one added with Chart
    STD = std.filter(function (s) { return s && s.id && s.draw; }); STDBY = {}; STD.forEach(function (s) { STDBY[s.id] = s; });
    SEED = []; SEEDBY = {}; SEEDJ = {}; SEEDSG = {}; std.forEach(function (s) { if (!s || !s.id || s.draw || !s.kpi || STDBY[s.id] || SEEDBY[s.id]) return; var d = seedOf(s); SEED.push(d); SEEDBY[d.id] = d; if (s.name) SEEDNM[d.id] = String(s.name); });      // SEEDNM: the name the page gives it in a list (what was removed), where its title on the tile says more
    ORD = []; std.forEach(function (s) { if (!s || !s.id) return; var k = s.draw ? (STDBY[s.id] === s ? s.id : "") : seedId(s.id); if (k && ORD.indexOf(k) < 0) ORD.push(k); });      // the page's own order of its tiles, a standard one and a chart of the opening set side by side (plan step OL-5, decision 2600)
    if (!layout) init(shown);
    if (!migrated && canV) Promise.resolve().then(migrate);
    if (shown && LIVE.inbox[view] && !state.editing) { var inb = LIVE.inbox[view]; delete LIVE.inbox[view]; takeIn(inb); }
    liveNow();
    if (env.title) LIVE.pages[view] = env.title;
    EXPORT = {}; if (typeof ROWSOF === "object") ROWSOF = {}; if (LATE) LATE.drop(); LATE = null;      // tiles left for later on a board drawn before are not drawn there any more (plan step PF5)
    READN++;                                                        // what waited for the board before is asked again by this one (step SP3)
  }
  // where each tile of one tab of a free canvas stands (`list`: [[tile, its width as a class]]) -> { id: place }: each at its place; one
  // without a place (new, or of a tab not yet arranged) after the others, left to right. Asked by the board and by its downloaded file
  function seatsOf(list) {
    var low = 1, x = 0, line = 0, out = {};
    list.forEach(function (p) { var fo = LKFLY && p[0].hide ? LKFLY.out[p[0].id] : null; if (Array.isArray(fo)) { out[p[0].id] = fo; return; } if (p[0].at) { out[p[0].id] = p[0].at; low = Math.max(low, p[0].at[1] + p[0].at[3]); } });
    list.forEach(function (p) {
      if (p[0].at) return; var w = +String(p[1] || "").slice(1) || 12;
      if (x + w > 12) { low += line; x = 0; line = 0; } out[p[0].id] = [x + 1, low, w, 6]; x += w; line = 6;
    });
    return out;
  }
  function board(std) {
    if (LIVE.waking === view && env.anew) { ready(std); return h("div", { cls: "wg-board" }); }      // made ready for a figure of it shown elsewhere (PORTAL.farWake): its holder draws its board afresh when it shows, none is drawn now
    stdIn(std, true); barPaint(); BDN++;
    if (REMW) { REMW = false; remOpen(); }
    var tabs = tabsOf(), tnow = tabs.length ? tabNow(tabs) : null, fresh = !GRID || GTAB !== tnow, st9 = STOOD, was = fresh ? null : lateWas(GRID) || (st9 && st9.was); STOOD = null;          // this engine has not drawn its board yet, or another tab is shown (step SP1): its tiles may come in view first (plan step PF5); drawn again, those that stood below the fold (plan step PF12)
    var grid = h("div", { cls: "grid wg-grid" }), shown = 0, free = isFree() && wide(), put = [], lit9 = false, ntIt = [];
    if (fresh) tabLeft(tnow); GTAB = tnow;
    var fineF = free ? PL.fine(layout.filter(function (it) { return !it.hide; })) : 1;
    seat = {}; if (free) grid.classList.add("wg-free"); if (fineF > 1) grid.classList.add("wg-fine"); GRID = grid; wearPaint(grid); workHold(grid); manyOn(grid); rightOn(grid); dashTell();
    var B9 = { grid: grid, free: free, put: put, ntIt: ntIt, lit: false }, KS = keepSig(free, fineF, tnow), KT = {}, LT = fresh ? lateFrom(free, KS) : was ? lateFrom(free, KS, was, st9 && was === st9.was ? st9.sy : undefined) : null;
    B9.f = fineF; BNOW = B9;
    layout.forEach(function (it, i) {
      if (it.hide && !(LKFLY && LKFLY.out[it.id])) return;            // hidden in the list of everything (plan step U3): left out where the dashboard is read (a tile that leaves on the way to a look stays drawn until it has faded: plan step OL-3b)
      if (tabs.length && (it.tab || "") !== tnow) return;            // a KPI of another tab is not drawn (step SP1)
      shown++;
      if (LT && LT.past(it)) { grid.appendChild(LT.add(it, B9)); return; }      // below the fold of a dashboard read: drawn as it comes near, or a moment later (plan step PF5)
      var node = keepTake(it, KS, B9); if (node === undefined) { node = tileDraw(it, B9); keepPut(it, KS, node, KT); } else if (node) KT[it.id] = TILES[it.id];
      if (node) grid.appendChild(node);
    });
    TILES = KT; lit9 = B9.lit; if (LT) LT.go(grid);
    // an empty tab and an empty dashboard name the controls that stand there (step FX26): + Add where it is read, the tools' bar on the
    // editing screen, which has no Add; nothing where nothing can be added (a file, a viewer)
    if (layout.length && !shown) grid.appendChild(h("div", { cls: "empty wg-none w12", text: !canHand() ? "No tiles in this tab yet." : editOn() ? "No tiles in this tab yet. Press Chart in the bar, or move a tile here from another tab: its three dots, Move to a tab." : "No tiles in this tab yet. Press + Add, or move a tile here from another tab: its three dots, Move to a tab." }));
    if (!layout.length) grid.appendChild(h("div", { cls: "empty wg-none w12", text: !canHand() ? "No tiles on this dashboard yet." : editOn() ? "No tiles on this dashboard yet. Press Chart in the bar: every dashboard's tiles and your loaded data are there." : "No tiles on this dashboard yet. Press + Add, then Chart: every dashboard's tiles and your loaded data are there." }));
    if (free) {
      seat = seatsOf(put.map(function (p) { var w = ""; WS.forEach(function (c) { if (p[1].classList.contains(c)) w = c; }); return [p[0], w]; }));
      put.forEach(function (p) { var sp = PL.span(seat[p[0].id], fineF); p[1].style.gridColumn = sp.col; p[1].style.gridRow = sp.row; });
      setTimeout(function () { fill(grid); }, 0);
    }
    if (sel && (!editOn() || at(sel) < 0 || layout[at(sel)].hide)) setTimeout(unselect, 0);
    hands(grid);
    if (lit9 && PORTAL.matter && !editOn()) PORTAL.matter.watch(grid, { tilt: 0 });
    if (root && root.host) { stepsLend(root.host); if (typeof pageLend === "function") pageLend(root.host); }      // what the show asks of the dashboard that shows: its steps, its Play, its words, its looks, its board
    if (root && root.host) { root.host._cvGlass = function () { return coreOk("glass") && PORTAL.glass ? seeLend() : null; }; root.host._cvDive = function () { return coreOk("dive") && PORTAL.dive ? seeLend() : null; }; }      // a lens and Dive in while presented (plan rows F22, FX2, F24): the show asks the page that shows
    if (!LENS && !editOn()) { if (PORTAL.glass && coreOk("glass")) PORTAL.glass.watch(grid, seeLend()); }
    if (PORTAL.dive && root && root.addEventListener) PORTAL.dive.watch(root, !LENS && !editOn() && coreOk("dive") ? seeLend() : null);      // read: the glass over the chart under the pointer, a double click dives in
    if (ntIt.length && !LENS) ntNow(B9);
    if ((ntIt.length || LT) && !LENS) (function (f) { if (LT) LT.then(f); else f(); })(function () { ntLay(B9); });      // plan row F21 (with tiles drawn late: once they all are, plan step PF5)      // the light follows the pointer over the tiles (plan row AL2); a grid of tiles does not lean
    var board = h("div", { cls: "wg-board" }, [lineRow(), tabsUp(tabStrip(tabs, tnow), grid), looksUp(lookRow(), grid), stepStrip(), capRow(), grid]);
    BOARDN = board; readGo();                                       // the board that stands; what waits comes after the page shows (step SP3)
    stepLay(board);                                                 // the step chosen laid on the tiles (plan step U6), by the canvas's one drawer (plan step AF-B2)
    return board;
  }
  // ---- one draw a change (observation 476, step SP2; causes 3 and 9; the owner: "Capture the whole series"). A figure of a page shown
  // elsewhere (a tile here, a card of the home, the words of a slide) needs that page's lines under its own filters, its arrangement and
  // one answer of its book, never its board. `ready` is a page made so: what it hands is taken in as for a board and nothing is drawn
  function ready(std) { stdIn(std); BOARDN = null; readGo(); }
  board.ready = ready;
  // whether a value names the page `k` as where a figure comes from (`from`), at any depth: a chart of another page, a living block, a live
  // figure in a tile's words, a step's condition
  function names(v, k, n) { return !!v && typeof v === "object" && (n || 0) < 16 && (v.from === k || Object.keys(v).some(function (x) { return names(v[x], k, (n || 0) + 1); })); }
  // the figures of the page `k` are other than a moment ago: its rows are in, a click on one of its charts filtered it, its figures were
  // changed. The tiles of the board that stands which show one of them are drawn again in their places, by the one `tileDraw`, and what a
  // board lays over its tiles is laid again (the step chosen, what moves, the connectors, the notices); no other tile is drawn. A tile
  // left for later or of another tab draws when its turn comes; a board that does not stand is drawn when it shows.
  function came(k) {
    var B = BNOW, g = GRID, n = 0, lit = B && B.lit; if (!layout || !k || k === view || !B || B.grid !== g || !g.isConnected || state.editing) return;
    var o9 = PORTAL.kpiHost.overs && PORTAL.kpiHost.overs[view]; if (o9 && o9.came()) return;
    layout.forEach(function (it) {
      var old = names(HOLD[it.id] || it, k) && !(TBED && TBED.id === it.id) ? g.querySelector(':scope > [data-wg="' + it.id + '"]') : null; if (!old) return;
      // what the board keeps of a tile it drew stands where it stood in the board's order (a notice is said once, on the first chart that shows it)
      var i = B.ntIt.findIndex(function (x) { return x.id === it.id; }), j = B.put.findIndex(function (p) { return p[0].id === it.id; }), ni = B.ntIt.length, nj = B.put.length;
      var node = tileDraw(it, B);
      if (i >= 0) B.ntIt.splice(i, 1, B.ntIt.length > ni ? B.ntIt.pop() : { id: it.id }); if (j >= 0 && B.put.length > nj) B.put[j] = B.put.pop();
      if (!node) return; n++;
      if (B.free && seat[it.id]) { var sp = PL.span(seat[it.id], B.f); node.style.gridColumn = sp.col; node.style.gridRow = sp.row; }
      g.replaceChild(node, old);
    });
    // a step told only while a figure of that page says so: the strip drawn again in its place (one that had no step left has no place: the board)
    var ns = names(stepSt, k), sn = ns && STRIP && STRIP.isConnected ? STRIP : null; if (ns && !sn) { env.render(); return; }
    if (sn) { var s9 = stepStrip(); if (s9) sn.parentNode.replaceChild(s9, sn); else sn.remove(); }
    if (!n && !sn) return;
    if (B.free) setTimeout(function () { fill(g); }, 0);
    if (B.lit && !lit && PORTAL.matter && !editOn()) PORTAL.matter.watch(g, { tilt: 0 });
    stepLay(BOARDN); if (!LENS && !LATE) ntLay(B); dashTell();      // (tiles still waiting: the notices are laid once they are drawn)
  }

