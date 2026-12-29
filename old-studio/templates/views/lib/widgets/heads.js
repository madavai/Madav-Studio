  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: aliveGo, aliveKind, asForm, barPop, barState, barTool, bpShut, copyCan, coreOk, dashTargets, dress, farAgain, fileName, foreign, formsOf,
    fText, giveTo, heard, IDEA_PV, ideaCome, ideaOf, ideaOpen, ideaPut, leftAt, lineRow, LIVEAT, liveLeft, liveNow, nameIt, nameOf, oddOf, oddPut,
    oddRight, ownMeasures, pageName, picks, pictureCopy, quickTools, saidOf, saidOut, showsOf, showView, sizeOf, srcAt, stdAt, stdDesc, stdForms,
    takeIn, TOOK, unname, untake, wake, webOf, withTable, XLS
  offers on PORTAL: nothing
  uses model.js: ctlLiveOf, ctlPage, ctlTiles, ctlView, CTRY, D, DIM, DIMS, env, FORMS, h, has, HT, HTF, KEY, KINDS, LIVE, MAX, MEAS, MI, NODIM, ONE,
    root, SIZES, TWO, view, WS, X
  uses lines.js: auto, clean, fits, formWhy, LENS, low, newId, ruleSays, wearIn, winKeep
  uses cforms.js: cfAs, cfTidy, landsOf
  uses kpi.js: apply, ASD, askName, at, atOf, barPaint, can, canV, closeUp, copy, cur (set), diveOpen, DL, DS, EXPORT, fNow, freeArrange, here, inTab,
    keep, layout (set), migrate, MV, mvSt (set), named, NVIEW, persist, playGo, playing, playStop, pushUndo, quick (set), readAll, SEED, seedBack,
    SEEDBY, seedDesc, seedId, seedMine, SEEDNM, seeLend, snapNow, standardItems, star (set), start, state, STD, STDBY, stepSt (set), svb, syncStar,
    tabName, tabNow, tabOrd (set), tabsKeep, tabsOf, undoLast, undoSnap (set), vid, views, WAIT (set), wearK (set)
  uses twotabs.js: firstId
  uses hand.js: askEdit, ASKS, canHand, colList, dupOf, editOn, GRID, HOLD, picks0, select, slideRows
  uses reading.js: BDN, came, ideaLater, openLines, RECS, ROWSOF
  uses markmenu.js: headSet
  uses standing.js: heldDrop, shownNow, standPut, visitDrop
  uses way.js: wayBtn
  uses window.js: blockFigs, figsLead, figsOf, fxClean, LOOKS
  uses options.js: openWin, shape
  uses on PORTAL cards.js: cards
  uses on PORTAL chead.js: chead
  uses on PORTAL dsteps.js: dsteps
  uses on PORTAL dlook.js: dlook
  uses on PORTAL sviews.js: sviews
  uses on PORTAL svpanel.js: sviews.open
  uses on PORTAL ledger.js: ledger
  uses on PORTAL headdraw.js: headDraw
  uses on PORTAL model.js: farCopy, farNode.dots, farNode.head, farNode.stick, farWake
  uses on PORTAL dctl.js: dctl
  uses on PORTAL dmove.js: dmove
  */
  // ---- one KPI downloaded by itself: its figures as a workbook, or the tile as a picture
  function picture(node) {
    /*app<*/
    // drawn by the one function of a tile as a picture (step HD1, present/paper.js), its styles and the shared sheets it wears with it (plan step PF7)
    return new Promise(function (ok) { PORTAL.late.ask("shell-present", ok); }).then(function () { return PORTAL.shell.tilePicture(node, PORTAL.sheets.text(root)); });
    /*>app*/
  }
  function pictureSave(node, name) { /*app<*/ return picture(node).then(function (u) { return env.ctx.offer(fileName(name) + ".png", u, "image/png"); }).catch(function () { state.said = "The picture could not be made in this browser."; env.render(); }); /*>app*/ }
  // the same picture on the clipboard, for a mail (point B79)
  function pictureCopy(node, name) { /*app<*/ PORTAL.headDraw.copy(picture(node).then(function (u) { return new Blob([u], { type: "image/png" }); }), function () { pictureSave(node, name); }); /*>app*/ }
  var XLS = { columns: "col", pareto: "col", waterfall: "col", hist: "col", bars: "bar", funnel: "bar", line: "line", area: "area", pie: "pie", pie2: "pie", ring: "ring" };      // a form as a chart of a spreadsheet's own
  function fileName(t) { return PORTAL.stem() + "-" + (String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50) || "kpi"); }
  function downloads(node, it, name) {      // what a tile can be downloaded as: lines of its "more" menu -> [[key, label, fn]]
    var out = [];
    /*app<*/
    if (!can || it.type === "far") return out;
    var ex = EXPORT[it.id];
    if (ex) out.push(["xls", ex.chart ? "Its figures as Excel, with a chart" : "Its figures as Excel", function () { Promise.resolve(env.sheet(fileName(name), name, ex.head, ex.rows, ex.chart)).catch(function () {}); }]);
    if (!it.kind && it.form !== "text") out.push(["lines", "The " + RECS[1] + " behind it", function () { openLines(ROWSOF[it.id] || env.cur().rows || [], name); }]);
    out.push(["png", "The tile as a picture", function () { pictureSave(node, name); }]);
    /*>app*/
    return out;
  }
  // ---- a tile's head (the owner: "The chart icon, measure icons, and the title stay in the same row... Any icons always stay on
  // the same row, top right, in the same row as the title"): the title on the left; on its right the measure with its
  // name, the chart icon and one "more" icon; the tile's other choices on one line under the title, each with its name beside it
  function hrOf(node) {
    var hr = node.querySelector(":scope > .panel-head > .wg-hr, :scope > .wg-hr"); if (hr) return hr;
    var ph = node.querySelector(":scope > .panel-head"); hr = h("div", { cls: "wg-hr" + (ph ? "" : " wg-hrf") }); (ph || node).appendChild(hr); return hr;
  }
  function dress(node) {
    var ph = node.querySelector(":scope > .panel-head"); if (!ph) return;
    var hr = hrOf(node), ms = [];
    Array.prototype.forEach.call(ph.querySelectorAll(":scope > .ctl label.by"), function (l) { var t = l.firstChild; if (t && t.nodeType === 3 && t.nodeValue.trim() === "Measure") ms.push(l); });
    ms.forEach(function (l) { l.classList.add("wg-meas"); hr.appendChild(l); });
    Array.prototype.forEach.call(ph.querySelectorAll(":scope > .ctl"), function (c) { if (!c.children.length) c.remove(); else c.classList.add("wg-under"); });
  }
  root.addEventListener("click", function () { Array.prototype.forEach.call(root.querySelectorAll(".wg-menu"), function (m) { m.hidden = true; }); });

  // A tile copied, by the one rule PORTAL.tilecopy (step CD1), asked with what this page knows: Duplicate, a paste, Send to… and Add an existing chart.
  // Until then a chart went over with the KEYS of its columns, which another data source gives to other columns: "Sales" said that dashboard's Budget.
  // What a copy is (step NF5, the owner's observation 215, fault 12: "every tile of a dashboard can be copied or shown on any other dashboard"): a
  // chart by its description, reading its own data source wherever it lands; a part (words, a table, a living block, a picture, a controller) by its
  // values; a linked chart with its table; a tile named by its id alone by the description it shows, where its page has one
  function srcAt(k) { var SP = PORTAL.shell && PORTAL.shell.pages; return SP && SP.reads ? SP.reads(k) : null; }
  function leftAt(k) { var SP = PORTAL.shell && PORTAL.shell.pages; return !!(SP && SP.behind && SP.behind(k)); }
  function stdAt(from, id) {
    if (from !== view) { var c = PORTAL.farCopy({ from: from, std: id }, "copy"); return c && c.kpi ? c.kpi : null; }
    var sd = STDBY[id], ds = sd ? (ASD[id] || sd.shows) : null; if (!sd) return seedDesc(id); if (!ds || !ds.form) return null; ds = clean(copy(ds)); if (!ds.title) ds.title = sd.name || ""; return ds;
  }
  // a dashboard's columns by their names, for a controller that drives one: its engine's own, else read from its data source's head
  function colsAt(k) {
    if (k === view) return colList().map(function (c) { return [c.k, c.label]; }); var e = LIVE.eng[k]; if (e && e.cols) return e.cols().map(function (c) { return [c.k, c.label]; });
    var SP = PORTAL.shell && PORTAL.shell.pages, d = SP && SP.data ? SP.data(k.replace(/^page-/, "")) : null; if (!d || !Array.isArray(d.cols)) return []; d = PORTAL.sources.renamed(d) || d;
    return d.cols.map(function (c) { return [c === d.month ? "month" : c, (d.labels || {})[c] || c]; });
  }
  // a copy sent here before step CD1 (its title says Sales, it shows this dashboard's Budget): said on the tile, with the press that takes its figures from where they
  // were meant to come from. Nothing is changed by itself: which of the two is right only a person knows
  function oddOf(it) {
    if (noKeep() || it.type !== "kpi" || it.kind || !it.title || !PORTAL.tilecopy) return null; var SP = PORTAL.shell && PORTAL.shell.pages, me = srcAt(view); if (!me || !SP.sourcesAll) return null;
    var mine = colsAt(view), t = PORTAL.tilecopy.odd(it, mine, [{ key: "", cols: [[it.m, it.title]] }]); if (!t) return null;      // the title names a column of this very source: no other one is asked
    return PORTAL.tilecopy.odd(it, mine, SP.sourcesAll().filter(function (s) { return s.key !== me.key; }).map(function (s) { return { key: s.key, name: s.name, whl: s.whl, cols: colsAt(s.key) }; }));
  }
  function oddRight(id) { /*app<*/ var i = at(id); if (i >= 0) apply(function () { layout[i].ttr = 1; }, "“" + saidOf(layout[i]) + "” stays as it is."); /*>app*/ }      // the title is right: said once, never asked again on this chart
  function oddPut(id, s) { /*app<*/ var i = at(id); if (i < 0) return; var t = layout[i], d = PORTAL.tilecopy.far(t, s.key, { id: t.id, size: t.size, whl: s.whl }); ["tab", "at", "over", "hide"].forEach(function (f) { if (t[f] != null) d[f] = t[f]; }); d = foreign(d); if (d) apply(function () { layout[i] = d; }, "“" + saidOf(t) + "” reads “" + s.name + "” now."); /*>app*/ }
  // `c`: what was copied on a dashboard ({ from, base, names }), where it is not this one
  function giveTo(tiles, to, c) {
    var here = c ? c.from : view, r = PORTAL.tilecopy.give(tiles, { here: here, to: to, all: c ? c.all : (layout || []).map(function (t) { return t.id; }), id: newId, tid: function () { return PORTAL.canvas && PORTAL.canvas.id ? PORTAL.canvas.id() : newId(); },
      base: function (k) { return c && k === here && c.base ? c.base : srcAt(k); }, std: stdAt, cols: colsAt, name: function (t) { return c ? (c.names || {})[t.id] || "" : nameOf(t); } });
    r.tiles.forEach(function (t) { if (t.kind === "block" && t.bk && t.bk.from && t.bk.from !== to) { var g = blockFigs(t.bk); if (g) t.bk.fg = g; } });      // a block of another source: its figures as last read
    asideKept(r.ids, here, r.tiles, to); return r;
  }
  // what a person did on a chart that is kept beside the dashboards, by "<page>|<chart>": the cards moved on a board to decide at, the plans poured
  function asideKept(ids, here, tiles, to) {
    try { ["portal.boards", "portal.plans"].forEach(function (n) {
      var t = JSON.parse(localStorage.getItem(n) || "{}") || {}, hit = false;
      tiles.forEach(function (d) { var was = Object.keys(ids).filter(function (k) { return ids[k] === d.id; })[0], at = d.type === "far" ? d.from : to; [here].concat(Object.keys(LIVE.pages)).some(function (p) { var v = t[p + "|" + was]; if (!v) return false; t[at + "|" + d.id] = copy(v); hit = true; return true; }); });
      if (hit) localStorage.setItem(n, JSON.stringify(t)); }); } catch (e) {}
  }
  // the tiles that go along: a linked chart's table with it
  function withTable(it) { var x = it.kind === "lchart" && it.lk ? at(it.lk.tb) : -1; return (x >= 0 && layout[x].kind === "table" ? [layout[x]] : []).concat([it]); }
  function copyCan(it) { return !!it && (it.type ? it.type !== "far" || !!(it.kpi || it.std) : !!stdAt(view, it.id)); }
  function liveCan(it) { return !!it && !it.kind && (!it.type || it.type === "far" || (it.type === "kpi" && it.form !== "text")) && copyCan(it); }
  function bareOf(k) { if (LIVE.bare[k]) return true; var SP = PORTAL.shell && PORTAL.shell.pages; try { return !!(SP && SP.none && /^page-/.test(k) && SP.none(k)); } catch (e) { return false; } }      // nothing of its own to count: a slide, an empty dashboard (step OL-SD), also one not yet drawn
  // Copy to and Show on say a full tab before they send (step NF5, fault 13): what lands on another dashboard comes in on its tab Main,
  // so that tab's tiles as that dashboard keeps them (its view that opens), with what already waits there, are counted
  function fullAt(key, n, name) {
    var k = null; try { k = readAll()[key]; } catch (e) { k = null; } if (!k || typeof k !== "object") return "";
    var vs = Array.isArray(k.views) ? k.views : [], v = vs.filter(function (x) { return x && x.id === k.star; })[0] || vs[0], items = v && Array.isArray(v.items) ? v.items : Array.isArray(k.items) ? k.items : [];
    var main = items.filter(function (x) { return x && typeof x === "object" && !x.tab; }).length + Math.max(Array.isArray(k.inbox) ? k.inbox.length : 0, (LIVE.inbox[key] || []).length);
    return main + (n || 1) > MAX ? "The tab “Main” of " + (name || pageName(key)) + " is full: it holds " + MAX + " tiles. Remove one there first." : "";
  }
  // Send to… (step CD1; the points F196 and B17): one list of dashboards, each once, with one switch. Copy: it stands there by itself. Live: it follows
  // this one, whatever is changed on it here. It comes in when that dashboard is next seen, where one Undo takes it away again; the message's own Undo does so at once
  var SENDLIVE = false;
  function sendTo(key, it, name, liveOn) {
    /*app<*/
    var r = null, list, nm = nameOf(it), sn = saidOf(it), to = name || pageName(key), box = function (fn) { try { var all = readAll(), t = all[key] && typeof all[key] === "object" ? all[key] : (all[key] = {}); t.inbox = fn(Array.isArray(t.inbox) ? t.inbox : []); if (!t.inbox.length) delete t.inbox; if (!Object.keys(t).length) delete all[key]; localStorage.setItem(KEY, JSON.stringify(all)); return true; } catch (e) { return false; } };
    if (liveOn) { var src = it.type ? it : Object.assign({}, stdAt(view, it.id), { id: it.id, type: "kpi", size: it.size }); list = [PORTAL.tilecopy.live(clean1(src), view, { id: newId(), name: nm })]; }
    else { r = giveTo(withTable(it), key); list = r.tiles; }
    if (!list.length) { PORTAL.said.say("“" + sn + "” cannot be copied: its page draws it by itself.", { undo: false }); return; }
    var full = fullAt(key, list.length, name); if (full) { state.said = full; env.render(); return; }
    var ids = list.map(function (t) { return t.id; });
    function go() { (LIVE.inbox[key] = LIVE.inbox[key] || []).push.apply(LIVE.inbox[key], copy(list)); return box(function (l) { return l.concat(copy(list)); }); }
    function back() { LIVE.inbox[key] = (LIVE.inbox[key] || []).filter(function (t) { return ids.indexOf(t.id) < 0; }); if (!LIVE.inbox[key].length) delete LIVE.inbox[key]; box(function (l) { return l.filter(function (t) { return !t || ids.indexOf(t.id) < 0; }); }); var E = LIVE.eng[key]; if (E && E.untake) E.untake(ids);
      var k = keptAll()[key], held = !!k && (Array.isArray(k.views) ? k.views : [k]).some(function (v) { return !!v && Array.isArray(v.items) && v.items.some(function (t) { return !!t && ids.indexOf(t.id) >= 0; }); });      // another tab of the browser took it in: that dashboard is that tab's to change
      if (held) { PORTAL.said.say("“" + sn + "” is on “" + to + "” already: take it away there.", { as: "dash", undo: false, acts: [{ id: "wg-sentgo", words: "Open it", fn: function () { location.hash = "#" + key; } }] }); return; }
      PORTAL.said.say("“" + sn + "” was taken away from “" + to + "” again.", { undo: false, redo: function () { go(); told(); } }); }
    function told() {
      var w = "“" + sn + (liveOn ? "” is live on “" + to + "” now: it follows this one." : "” was copied to “" + to + "”."), lost = r ? r.lost.filter(function (x) { return x.what; }) : [], d = it.type === "far" ? it.kpi : it;
      if (lost.length) w += " It drives nothing there: “" + to + "” has no " + lost[0].what + ".";
      if (!liveOn && liveCan(it) && !(d && d.ap) && filtSig9()) w += " What is filtered on this dashboard stays here.";
      PORTAL.said.say(w, { as: "dash", acts: [{ id: "wg-sentgo", words: "Open it", fn: function () { location.hash = "#" + key; } }], undo: back });
    }
    if (!go()) { back(); PORTAL.said.say("This browser had no room to keep it: nothing was copied.", { undo: false }); return; }
    told();
    /*>app*/
  }
  function filtSig9() { return picks().length > 0; }
  function clean1(t) { return t.type === "far" ? foreign(t) || t : clean(copy(t)); }
  // A KPI shown on another page too (the owner chose "cross-page KPIs"): the reader builds it where its data is, and "Show on"
  // puts it on any other page as it is: drawn there by its own page, from its own page's data under that page's filters,
  // with the page it comes from named under it. It is live here as on its own page, and the line under it opens that page. It is a description (or the id of a standard KPI) plus the name of its page.
  function pageName(k) { return LIVE.pages[k] || k; }
  function nameOf(it) { var st = STDBY[it.id]; return st ? st.name : it.type === "kpi" && it.kind === "lchart" ? (it.lk && it.lk.lt) || "Linked chart" : it.type === "kpi" && it.kind === "block" ? it.title || (it.bk && it.bk.name) || (it.bk && PORTAL.blocks ? PORTAL.blocks.called(it.bk) : "") || "Living block" : it.type === "kpi" && (it.kind === "shape" || it.kind === "icon") ? it.title || KINDS[it.kind] : it.type === "far" ? (it.kpi && it.kpi.title) || it.name || "A KPI of " + pageName(it.from) : it.title || auto(it); }
  // the same name in a sentence that is said (step HF11, F587): one typed as it was typed, one the app makes up of its figures as the tile's head reads in the language in use
  function saidOf(it) {
    var n = nameOf(it), G = PORTAL.shell && PORTAL.shell.lang, d = it.type === "kpi" && !it.kind ? it : SEEDBY[it.id] && !STDBY[it.id] ? SEEDBY[it.id] : null;
    return !G || !d || (d.title && d.title !== auto(d)) ? n : G.t(n, true);
  }
  function picks() {                                                // every filter that is on, as [dimension, member]
    var out = []; DIMS.forEach(function (d) { var k = d.key; if (k === "month") return; (D.dims[k] || []).forEach(function (_, i) { if (X.picked(k, i)) out.push([k, i]); }); });
    if (env.monthPicked && MI) Object.keys(MI).forEach(function (m) { try { if (env.monthPicked(MI[m])) out.push(["month", m]); } catch (e) {} });
    return out;
  }
  function foreign(d) {
    if (!d || typeof d !== "object" || !(LIVE.pages[d.from] || /^page-[a-z0-9]{4,12}$/.test(String(d.from))) || d.from === view) return null;
    var isStd = /^[\w-]{1,40}$/.test(String(d.std || "")); if (!isStd && (!d.kpi || typeof d.kpi !== "object")) return null;
    var k = "{}"; if (!isStd) { try { k = JSON.stringify(d.kpi); } catch (e) { return null; } if (k.length > 60000) return null; }      // (a filter of its own may name 500 members: a tile was lost without a word past 6,000 letters; step CD1)
    var o = { id: d.id != null && /^[\w-]{1,40}$/.test(String(d.id)) ? String(d.id) : newId(), type: "far", from: d.from, size: WS.indexOf(d.size) >= 0 ? d.size : "w6" };
    if (isStd) o.std = String(d.std); else o.kpi = JSON.parse(k);
    if (d.whl) o.whl = 1; if (d.li && typeof d.li === "object" && /^page-[a-z0-9]{4,12}$/.test(String(d.li.at)) && /^[\w-]{1,40}$/.test(String(d.li.id))) o.li = { at: String(d.li.at), id: String(d.li.id) };      // a copy reads its data source bare; a live one follows that tile (step CD1)
    if (d.name) o.name = String(d.name).replace(/\s+/g, " ").trim().slice(0, 80);
    if (tabName(d.tab)) o.tab = tabName(d.tab); if (atOf(d.at)) o.at = atOf(d.at); if (d.over && o.at) o.over = 1; if (d.memo) o.memo = String(d.memo).replace(/\s+/g, " ").trim().slice(0, 400);
    winKeep(o, d, true);                                                // its window (plan step SH4), as a chart of this page keeps it
    if (fxClean(d.fx)) o.fx = fxClean(d.fx); if (d.hide) o.hide = 1; var sw0 = PORTAL.dsteps.shows(d.shows); if (sw0) { o.shows = sw0; var se0 = PORTAL.dsteps.enter(d.se); if (se0) o.se = se0; var pk0 = PORTAL.canvas && PORTAL.canvas.partClean ? PORTAL.canvas.partClean(d.pk, sw0) : null; if (pk0) o.pk = pk0; }      // the steps it shows in (plan step U6)
    if ((d.mo || d.rc || d.on) && PORTAL.dmove) { var mv0 = PORTAL.dmove.clean(Object.assign({}, o, { mo: d.mo, rc: d.rc, on: d.on })); if (mv0.mo) o.mo = mv0.mo; if (mv0.rc) o.rc = mv0.rc; if (mv0.on) o.on = mv0.on; }      // what it follows and its recipes (plan step OL-3)
    wearIn(o, d, true);      // its notes, then and now, play through time, its matter: the one rule of every tile
    return o;
  }
  function wake(k) { PORTAL.farWake(k); }      // the one rule of a page made ready (widgets/model.js)
  // a chart of another source is drawn by the slide's drawer, PORTAL.farNode (step AF-D, audit finding F2): the drawer of its own here is deleted
  // what a click or a change inside it asks (its marks filter its own page): what stands here from that page drawn again, those tiles alone (step SP2)
  function farAgain(id) { var b = BDN; return function () { if (BDN !== b) return; /* the press filtered this dashboard and its board stands anew (step FL1b) */ setTimeout(function () { var x = layout ? at(id) : -1; if (x >= 0 && layout[x].from) came(layout[x].from); }, 40); }; }
  // Send to (plan step U18, the owner's observation 126): every dashboard of the home, by the page that draws it, but the one the tile
  // stands on and the one it comes from: the one rule of a Send to list (PORTAL.sendto, shared with a slide's "Put it in a presentation")
  function dashTargets(it) {
    var SX = PORTAL.sendto, DOC = PORTAL.shell && PORTAL.shell.documents, list = []; if (!SX || !DOC) return [];
    try { list = SX.dashboards(DOC.list()); } catch (e) { list = []; }
    return SX.targets(list, view);
  }
  // what lands: the tile as a live reference to its page and KPI (PORTAL.sendto.land): a reader's own KPI by its description, a
  // standard one by its id, one sent from elsewhere by where it comes from
  function landOf(it, id) { var SX = PORTAL.sendto; if (!SX) return null; var src = it.type === "far" ? it : STDBY[it.id] ? { std: it.id, size: it.size } : clean(copy(it)); if (src && it.size) src.size = it.size; return SX.land(src, view, id); }
  // a tile that lives anywhere (group FR-S, plan row F31): a chart tile as another page reads it, for the code to paste (PORTAL.anywhere)
  function webOf(it) { if (!it || it.kind || !PORTAL.anywhere) return null; var cl = landOf(it, "x"); return cl && cl.from ? PORTAL.anywhere.clean({ from: cl.from, kpi: cl.kpi, std: cl.std, name: nameOf(it) }) : null; }
  // what other pages sent to this one: added to the arrangement showing (from Standard, as "My view") and kept
  function takeIn(list) {
    if (!can || !Array.isArray(list) || !list.length) return;
    var cnt = {}, got = [], wait = [];
    list.forEach(function (d0) {      // each tab takes up to MAX (step NF5, fault 13): what finds its tab full waits here, kept, until a tile there is removed
      var d = d0 && d0.type === "far" ? foreign(d0) : d0 ? clean(d0) : null; if (!d || at(d.id) >= 0 || STDBY[d.id]) return;
      var t = d.tab || "", n = cnt[t] != null ? cnt[t] : inTab(t); if (n < MAX) { cnt[t] = n + 1; got.push(d); } else wait.push(d0);
    });
    WAIT = wait;
    var waitSay = function () { if (wait.length) state.said = wait.length === 1 ? "1 tile sent here waits: the tab “" + ((wait[0] && wait[0].tab) || "Main") + "” is full (" + MAX + " tiles). Remove one there and it comes in." : wait.length + " tiles sent here wait: the tab “" + ((wait[0] && wait[0].tab) || "Main") + "” is full (" + MAX + " tiles). Remove one there and they come in."; };
    got.concat(wait).forEach(function (d) { TOOK[d.id] = 1; });
    if (!got.length) { if (wait.length) { waitSay(); persist(); } return; }
    pushUndo(snapNow()); layout = layout.concat(got); closeUp(); state.said = got.length === 1 ? "“" + saidOf(got[0]) + "” is here now." : got.length + " tiles are here now."; waitSay();      // one step of Undo takes them away again (step CD1)      // they take the first place that has room, the tab closed up round them (step FX23)
    if (cur < 0) { views.push({ id: firstId(), name: named("My view"), items: copy(layout) }); cur = views.length - 1; if (!star) star = views[cur].id; } else views[cur].items = copy(layout);
    tabsKeep(views[cur]);
    persist();
  }
  var TOOK = {};      // what this page took in, in this visit: whatever else waits for it in the browser was sent since
  function untake(ids) { /*app<*/ if (!layout || !layout.some(function (t) { return ids.indexOf(t.id) >= 0; })) return; apply(function () { layout = layout.filter(function (t) { return ids.indexOf(t.id) < 0; }); }, "It was taken away again."); /*>app*/ }
  // another tab of the browser wrote what the dashboards keep: what it sent here comes in, what a live tile follows is read again
  function heard() {
    if (!canV || !layout || state.editing || editOn()) return; var w = keptAll()[view], l = w && Array.isArray(w.inbox) ? w.inbox.filter(function (t) { return t && t.id && !TOOK[t.id]; }) : [];
    if (l.length) LIVE.inbox[view] = l; if (l.length || layout.some(function (t) { return !!t.li; })) env.render();
  }
  // what the browser keeps of every dashboard, read once for as long as nobody writes it
  function keptAll() { var raw = ""; try { raw = localStorage.getItem(KEY) || "{}"; } catch (e) {} if (LIVE.keptRaw !== raw) { LIVE.keptRaw = raw; try { LIVE.keptNow = JSON.parse(raw) || {}; } catch (e) { LIVE.keptNow = {}; } } return LIVE.keptNow; }
  // ---- a live tile (step CD1, the point B17): what the tile it follows is now -> { t } the tile, { gone: "tile" | "page" }, or null (not known: it stays as it is). Read
  // from what is kept: the view that dashboard opens with, else the tiles it was built with
  function firstOf(li) {
    var SP = PORTAL.shell && PORTAL.shell.pages, id = li.at.slice(5); if (!SP || !SP.data || document.documentElement.hasAttribute("data-file")) return null; if (!SP.data(id) || !PORTAL.shell.routes[li.at] || PORTAL.shell.routes[li.at].view !== "sheet") return { gone: "page" };
    var k = keptAll()[li.at], v = k && Array.isArray(k.views) ? k.views.filter(function (x) { return x && x.id === k.star; })[0] : null, items = v ? v.items : null;
    if (!items) { try { items = (JSON.parse(localStorage.getItem("portal.built." + li.at) || "null") || {}).items; } catch (e) { items = null; } } if (!Array.isArray(items)) return null;
    var t = items.filter(function (x) { return x && x.id === li.id; })[0]; return !t ? { gone: "tile" } : t.type ? { t: t } : null;
  }
  var LIVEAT = {};      // a live tile's id -> what it showed when it last followed: another now, and it was changed here
  function liveNow() {
    var hit = false; if (!layout) return; layout.forEach(function (t, i) {
      if (t.type === "far" && !t.li && !t.whl && leftAt(t.from)) { LIVEAT[t.id] = { gone: "page" }; return; }      // one shown here before step CD1, whose dashboard went
      if (t.type === "far" && !t.li) delete LIVEAT[t.id]; if (t.type !== "far" || !t.li) return; var f = firstOf(t.li), n = f && f.t ? foreign(PORTAL.tilecopy.follow(t, PORTAL.tilecopy.live(f.t, t.li.at, { id: t.id, name: f.t.title || f.t.name || t.name }))) : null;
      if (n && !PORTAL.tilecopy.same(n, t)) { layout[i] = n; hit = true; } LIVEAT[t.id] = { was: copy(layout[i]), gone: f && f.gone ? f.gone : "" };
    });
    if (hit && cur >= 0 && views[cur] && !noKeep()) { layout.forEach(function (t) { if (!t.li) return; views[cur].items = views[cur].items.map(function (o) { return o.id === t.id ? copy(t) : o; }); }); persist(); }      // as it last was, should the first go; no step of Undo
  }
  function noKeep() { return !can || document.documentElement.hasAttribute("data-file"); }
  // the filters a live tile stood under where its figures come from, by name: let go of, it is under them no more, and its figure is another
  function leftFilters(t) {
    var O = PORTAL.kpiHost.overs && PORTAL.kpiHost.overs[t.from], E = LIVE.eng[t.from], k = t.kpi, G = PORTAL.shell && PORTAL.shell.lang; if (!O || !E || t.whl || (k && k.ap && k.f && Object.keys(k.f).length)) return "";
    var l = O.on().filter(function (f) { return f.fig || !E.reaches || E.reaches(null, String(f.label).toLowerCase()); }).map(function (f) { var t = function (x) { return f.month && G && G.t ? G.t(x, true) || x : x; }; return t(f.label) + ": " + t(f.says); });
    return l.length ? " The filters of “" + pageName(t.from) + "” no longer reach it: " + l.join("; ") + "." : "";
  }
  // a live tile changed here stands by itself from then on, in the same step, and it is said
  function liveLeft(msg) {
    /*app<*/
    var names = [], off = ""; (layout || []).forEach(function (t, i) {
      var w = t.li ? LIVEAT[t.id] : null; if (!w || PORTAL.tilecopy.same(w.was, t)) return;
      names.push(pageName(t.li.at)); off = off || leftFilters(w.was); var d = PORTAL.tilecopy.free(t, view, srcAt); layout[i] = d.type === "far" ? foreign(d) || d : clean(d); delete LIVEAT[t.id];
    });
    if (names.length) msg = (msg ? msg + " " : "") + "It is a copy of its own now: it no longer follows “" + names[0] + "”." + off;
    /*>app*/
    return msg;
  }
  // On every tile, without the pencil: a grip to drag it, Change (a reader's own KPI) and Remove; its right edge resizes it.
  // the same KPI in another form, if that form can show it as it is: its measure, its dimensions and its split all kept
  var ASW = "";      // why the last form asked of `asForm` cannot be, in words, where its own rule says it
  function asForm(it, f) {
    ASW = ""; var d = JSON.parse(JSON.stringify(it)); d.form = f; d.act = 1; if (d.ta && f !== it.form) { d.trend = ""; delete d.ta; }      // (what it takes along acts on the form just pressed: point C43)
    if (f === "text" || (NODIM[f] && it.dims.length) || (ONE[f] && it.split) || (f === "map" && !(it.dims.length === 1 && it.dims[0] === CTRY)) || formWhy(f, it)) return null;
    if (f === "mix" && !(d.more && d.more.length)) { var o2 = Object.keys(MEAS).filter(function (k) { return k !== d.m; })[0]; if (!o2) return null; d.more = [{ m: o2, as: "line", axis: "r" }]; }
    if (TWO[f] && !MEAS[d.m2]) d.m2 = Object.keys(MEAS).filter(function (k) { return k !== d.m; })[0] || "";
    if (f === "gauge" || f === "bullet") { if (d.target == null) { ASW = "A " + f + " needs a target above zero."; return null; } }
    if (!cfAs(d)) return null; d = clean(d); ASW = d.form === f ? fits(d) : ""; return d.form === f && !ASW ? d : null;
  }
  // the forms of the gallery for this chart: those it can take, and those it cannot, each with why in words (F220): shown greyed beside the others, so nothing is
  // simply missing -> { can: [[key, name]], not: [[key, name, why]] }. Asked at every drawing of the panel, so kept for the last descriptions; how wide a tile is
  // or what it is called changes nothing here
  var FMK = null, FMC = "", FMV = {}, FMN = [];
  function formsOf(d) {
    /*app<*/
    var CT = landsOf(); if (FMK !== MEAS || FMC !== CT) { FMK = MEAS; FMC = CT; FMV = {}; FMN = []; }      // (the borders come after the first screen, so a column of countries can be found later)
    var k0 = JSON.stringify(d, function (k, v) { return k === "title" || k === "size" || k === "at" || k === "id" || k === "colors" || k === "fx" || k === "tall" || k === "memo" || k === "hpx" ? undefined : v; }), R = FMV[k0]; if (R) return R;
    R = FMV[k0] = { can: [], not: [] }; FMN.push(k0); if (FMN.length > 12) delete FMV[FMN.shift()];
    FORMS.forEach(function (f) {
      var k = f[0], why, x; if (k === "text" || k === "slicer" || k === "timeline") return; if (k === d.form || asForm(d, k)) { R.can.push([k, f[1]]); return; }
      why = ASW || formWhy(k, d);
      if (!why && k === "fmap" && CT) why = "A map shows one dimension: " + (CT === "country" ? "country" : low(DIM[CT].label)) + ".";
      if (!why && k === "map") why = !CTRY ? "This data has no country, so it cannot be a map." : d.dims.length === 1 && d.dims[0] === CTRY ? "" : "A map shows one dimension: " + (CTRY === "country" ? "country" : low(DIM[CTRY].label)) + ".";
      if (!why && NODIM[k] && d.dims.length) why = "It shows one figure, not one for each of a field.";
      if (!why && ONE[k] && d.split) why = "It has no colours. Take the field out of Split by colour first.";
      if (!why && (TWO[k] || k === "mix" || k === "bubble") && Object.keys(MEAS).length < (k === "bubble" ? 3 : 2)) why = "This data has too few figures for it.";
      if (!why && k === "stock") { x = copy(d); x.form = k; why = fits(cfTidy(x)); }
      R.not.push([k, f[1], why || "This chart cannot be shown that way."]);
    }); return R;
    /*>app*/
  }
  // A note or a comment on a tile (the owner's list: "notes and comments"): written in the tile, kept with the arrangement, shown
  // under the KPI on the page, on its slide and in a downloaded file.
  function memoPick(node, it) {
    /*app<*/
    var ta = h("textarea", { cls: "wg-mta", maxlength: "400", placeholder: "A note or a comment on this KPI", "aria-label": "Note" }), more = node.querySelector(".wg-more"); ta.value = it.memo || "";
    var keepB = h("button", { type: "button", cls: "btn wg-ok", text: "Keep the note" }), rm = h("button", { type: "button", cls: "btn", text: it.memo ? "Remove it" : "Cancel" });
    var box = PORTAL.menu.card({ by: more, else: node, host: root, side: "end", cls: "wg-mpop", label: "Note", kids: [ta, h("div", { cls: "wg-prow" }, [rm, keepB])], out: function () { set(ta.value); } });      // a press elsewhere keeps the note as written (observation 457)
    function set(t) { box.shut(); t = String(t).replace(/\s+/g, " ").trim(); if (t === (it.memo || "")) return; apply(function () { var i = at(it.id); if (i < 0) return; if (t) layout[i].memo = t; else delete layout[i].memo; }, t ? "Note kept." : "Note removed."); }
    keepB.addEventListener("click", function () { set(ta.value); }); rm.addEventListener("click", function () { if (it.memo) set(""); else box.shut(true); });
    /*>app*/
  }
  // the forms a page's own chart may take: the one list of forms, the head's (PORTAL.headDraw.forms, step EN7): list [{ k, t, on, fn, ic, tip }]
  function formPop(b, list) {
    var by = {}, now = ""; list.forEach(function (f) { by[f.k] = f; if (f.on) now = f.k; });
    PORTAL.headDraw.forms(b, { host: root, label: "Change the chart", list: list.map(function (f) { return [f.k, f.t, f.tip]; }), now: now, art: function (k) { return shape(by[k].ic || k); }, pick: function (k) { by[k].fn(); } });
  }
  // Named measures (as in a spreadsheet's names): a formula or a division the reader named is kept for the page, in the browser,
  // and offered among the measures of every KPI: choosing it fills the measure, the formula, the name and the unit.
  function ownMeasures() { try { var a = JSON.parse(localStorage.getItem("portal.measures") || "{}")[view]; return (Array.isArray(a) ? a : []).filter(function (x) { return x && x.name && MEAS[x.m] && (!x.mb || MEAS[x.mb]) && (!x.per || MEAS[x.per]); }).slice(0, 20); } catch (e) { return []; } }
  function nameIt(d) { try { var all = JSON.parse(localStorage.getItem("portal.measures") || "{}"), a = (Array.isArray(all[view]) ? all[view] : []).filter(function (x) { return x && x.name !== d.uname; }); a.push({ name: d.uname, m: d.m, op: d.op || "", mb: d.mb || "", per: d.per || "", unit: d.unit || "" }); all[view] = a.slice(-20); localStorage.setItem("portal.measures", JSON.stringify(all)); return true; } catch (e) { return false; } }
  function unname(nm) { try { var all = JSON.parse(localStorage.getItem("portal.measures") || "{}"); all[view] = (all[view] || []).filter(function (x) { return x.name !== nm; }); localStorage.setItem("portal.measures", JSON.stringify(all)); } catch (e) {} }
  // ---- every standard tile has the chart icon (the owner: "all tiles behave alike", and chose "more forms for the standard tiles
  // that have one form only"). A standard tile says once what it shows, in a KPI's own words ({ form, m, dims, split }, or a list of
  // them, the first in its own form): on its drawing (`_shows` on the node a panel of lib/explore.js returns) or on its entry
  // (`shows`, a description or a function that reads the tile's own choices). The icon then offers "As designed" and every form the
  // engine can draw it in; a form chosen is kept on the tile's item (`as`) and the engine draws it, from the same lines under the
  // same filters, with every click that filters the page. "As designed" brings the page's own drawing back. A figure, a table of
  // every line and a drawing with no such words keep no icon.
  // the description of what a standard tile shows, for a chart drawn under a view of its own (plan step S14): its own words where it
  // gives them, else those its drawing says; nothing for one with no such words (a list of every line). Kept for the visit
  var SDESC = {};
  function stdDesc(sd) {
    if (has(SDESC, sd.id)) return SDESC[sd.id] ? clean(copy(SDESC[sd.id])) : null;
    var sh = showsOf(sd, null); if (!sh) { try { var nd = sd.draw(); sh = showsOf(sd, nd) || (nd && nd._says ? [].concat(nd._says) : null); } catch (e) { sh = null; } }      // `_says`: what a tile says of itself for a slide alone (lib/explore.js)
    var b = null; try { b = sh && sh.length ? clean(Object.assign({ id: sd.id, title: sd.name, size: sd.size || "w6" }, sh[0])) : null; } catch (e) { b = null; }
    if (b && (!MEAS[b.m] || fits(b))) b = null; SDESC[sd.id] = b; return b ? clean(copy(b)) : null;
  }
  function showsOf(sd, node) {
    var s = node && node._shows;
    if (!s && sd && sd.shows) { try { s = typeof sd.shows === "function" ? sd.shows() : sd.shows; } catch (e) { s = null; } }
    return s ? [].concat(s).filter(function (x) { return x && typeof x === "object"; }) : null;
  }
  function stdForms(sd, sh, size) {
    var out = [], seen = {}; if (!sh || !sh.length) return out; seen[sh[0].form] = 1;
    FORMS.forEach(function (f) {
      if (seen[f[0]] || f[0] === "text" || f[0] === "slicer" || f[0] === "timeline") return;      // a slicer and a timeline are filters, not another form of the tile
      var order = sh.slice(1).concat(sh.slice(0, 1));      // a description of its own for the other forms (a split over months) comes before the tile's own
      for (var i = 0; i < order.length; i++) {
        var b = clean(Object.assign({ id: sd.id, title: sd.name, size: size || "w6" }, order[i])); if (!MEAS[b.m] || !b.dims.length && !NODIM[b.form]) continue;
        var d = null; try { d = b.form === f[0] ? (fits(b) ? null : b) : asForm(b, f[0]); } catch (e) { d = null; }
        if (d) { out.push([f, d]); seen[f[0]] = 1; return; }
      }
    });
    return out;
  }
  function sizeOf(node) { var w = ""; WS.forEach(function (c) { if (node && node.classList.contains(c)) w = c; }); return w; }
  // ---- ideas offered without annoying (plan step RG2; the owner's observations 156 and 157: "At the moment the data is loaded, or the
  // moment the dashboard is created, a tile is added. The user should get this in some kind of way where he can pick and choose, see
  // the preview, and then cancel it out and continue the regular way"; chosen: "Marker on tile", "Top 3, 'more' for the rest", the
  // preview "On the real tile"). A chart tile that is new (the dashboard was just made from a file, its data loaded, or the tile
  // added) carries a quiet marker in its head; a click opens its three best ideas beside it (PORTAL.ideabox draws; PORTAL.ideas says
  // which, ranked by the register's rules, each with its reason). Pointing at one shows it on the tile itself with the real figures,
  // for the moment (the tile's held description, never kept); Apply keeps it as one step of the page's Undo; Not now puts the ideas
  // away, and the tile's three dots give them back. Every description an idea would give is tried by this page's own rule (`as`,
  // `fits`), so nothing is offered that the tile could not show.
  var IDEA_C = {}, IDEA_PV = null;
  function ideaCan(it) { /*app<*/ return (coreOk("ideas") || coreOk("words")) && !tileOff(it) && !!PORTAL.ideabox && !!PORTAL.ideas && canHand() && (STDBY[it.id] ? true : (it.type === "kpi" && !it.kind && it.form !== "text") || (it.type === "far" && !!it.kpi)); /*>app*/ }
  function ideaOf(id, node, lite) {      // `lite`: what its sentence needs alone (the card "In words", plan step OL-3): its ranked list of ideas is made when it is first asked for
    /*app<*/
    var x = layout ? at(id) : -1; if (x < 0) return null; var it = layout[x], far1 = it.type === "far", sd = STDBY[it.id], E = far1 ? LIVE.eng[it.from] : LIVE.eng[view]; if (!ideaCan(it) || !E || !E.about || !E.ideaAbout) return null;
    var lang = PORTAL.shell.lang && PORTAL.shell.lang.now ? PORTAL.shell.lang.now() : "en", key = (far1 ? it.from : view) + "|" + lang + "|" + JSON.stringify(far1 ? it.kpi : it), c = IDEA_C[id]; if (c && c.key === key && (lite || !c.lite)) return c;
    var A = null, ok, std = null;
    if (sd) {
      // a standard tile is drawn as designed, or in another form the page's own rule gives from what it shows (`stdForms`): an idea may
      // only be one of those forms, kept as the tile's `as`, the same value its chart icon sets
      node = node || ideaNode(id); var shs = null, alts = [], d0 = null; try { shs = showsOf(sd, node && !it.as ? node : null) || (node && node._shows) || null; alts = shs ? stdForms(sd, shs, (node && sizeOf(node)) || it.size || sd.size || "w6") : []; d0 = shs && shs.length ? clean(Object.assign({ id: sd.id, title: sd.name, size: sd.size || "w6" }, shs[0])) : null; } catch (e) { alts = []; d0 = null; }
      if (!d0 || !MEAS[d0.m] || !alts.length) return (IDEA_C[id] = { key: key, list: [], d: null });
      // its ideas, and Bring it to life (LO2), start from the chart it shows now
      var now = it.as ? (alts.filter(function (a) { return a[0][0] === it.as; })[0] || [])[1] : null, dNow = now ? clean(copy(now)) : d0;
      std = { designed: d0.form }; A = E.about({ kpi: dNow }, true); A.d = dNow; A.forms = [[d0.form, (FORMS.filter(function (f) { return f[0] === d0.form; })[0] || [])[1] || d0.form]].concat(alts.map(function (a) { return [a[0][0], a[0][1]]; }));
      ok = function (w) { if (w.form === dNow.form) return null; if (w.form === d0.form) return clean(copy(d0)); var a = alts.filter(function (z) { return z[0][0] === w.form; })[0]; return a ? clean(copy(a[1])) : null; };
    } else {
      try { A = E.about({ kpi: far1 ? it.kpi : it }, false); } catch (e) { A = null; }
      // a living block in the tile's place (plan step LD1): of this dashboard's own figures, cleaned by the blocks' rule and the page's
      var blockOk = function (w) { var BL = PORTAL.blocks; if (far1 || !BL || !w.bk) return null; var b = BL.tile(Object.assign({}, w.bk, { from: view })); if (!b || !b.kpi || !MEAS[b.kpi.m]) return null; var t = clean({ type: "kpi", form: "text", kind: "block", title: it.title || "", size: it.size || "w6", bk: b }); return t.bk ? t : null; };
      ok = function (w) { return w.kind === "block" ? blockOk(w) : E.ideaOk(w); };
    }
    if (!A || !A.d) return null;
    var about = E.ideaAbout(A);      // what its page holds, by the engine's one maker, a slide's chart's too (step EN7)
    var o = { lang: lang, ok: ok }, list = []; if (!sd && !far1 && PORTAL.blocks) o.kinds = ["form", "dash", "living"];      /* a tile of one's own may become a living block (plan step LD1) */ if (!lite) { PORTAL.ledger.did("ideaList"); try { list = PORTAL.ideas.forThing({ k: "chart", id: id, kpi: A.d }, Object.assign({ about: about, lib: [] }, o)).filter(function (x) { return x.kind === "data"; }); } catch (e) { list = []; } }      /* the chart ideas of a slide's chart, asked of the tile as the thing it is (step AF-I; audit F7): its motion and recipe ideas come by the editing screen (`X`) */
    c = IDEA_C[id] = { key: key, d: A.d, about: about, o: o, list: list, std: std }; if (lite) c.lite = 1; return c;
    /*>app*/
  }
  // a description put on the tile: held for the moment (a preview), or kept as one step of Undo
  function ideaPut(id, d2, keepIt, said) {
    /*app<*/
    var i = at(id); if (i < 0) return false; var was = layout[i], own = was.type !== "far", sc = STDBY[id] ? IDEA_C[id] : null, nd = own ? copy(d2) : Object.assign(copy(was), { kpi: copy(d2) });
    if (STDBY[id]) { if (!sc || !sc.std) return false; nd = copy(was); if (d2.form === sc.std.designed) delete nd.as; else nd.as = d2.form; }
    else if (own) { PORTAL.sviews.PLACE.forEach(function (f) { if (was[f] != null) nd[f] = was[f]; else delete nd[f]; }); if (!nd.fx && was.fx) nd.fx = was.fx; }
    if (!keepIt) { HOLD[id] = nd; env.render(); return true; }
    delete HOLD[id]; apply(function () { var j = at(id); if (j >= 0) layout[j] = nd; }, said); return true;
    /*>app*/
  }
  function ideaBack() { /*app<*/ var p = IDEA_PV; IDEA_PV = null; if (!p) return; if (p.was) HOLD[p.id] = p.was; else delete HOLD[p.id]; env.render(); /*>app*/ }
  function ideaNode(id) { return GRID ? GRID.querySelector('[data-wg="' + id + '"]') : null; }
  // `X` (step AF-G, the audit's finding F7): the motion and recipe ideas the tile gets as the thing it is, by PORTAL.ideas.forThing
  // through the editing screen's one adapter (`tileQ`): { list(), apply(idea), preview?(idea), revert?() }; one list, beside its own
  function ideaOpen(id, X) {
    /*app<*/
    if (PORTAL.late.due("shell-phrase")) { PORTAL.late.ask("shell-phrase", function () { ideaOpen(id, X); }); return; }      // its field reads words by the phrase box's rule, which comes after the shell (step WL1)
    var c = ideaOf(id), B = PORTAL.ideabox, I = PORTAL.ideas, xl = X && typeof X.list === "function" ? X.list() || [] : []; if ((!c && !xl.length) || !B || at(id) < 0) return; var name = saidOf(layout[at(id)]), place = "dash:" + view;
    var its = function (idea) { return !!X && !!idea && (idea.kind === "motion" || idea.kind === "recipe"); };
    B.open({ place: place, id: id, name: name,
      rect: function () { var n = ideaNode(id); return n ? n.getBoundingClientRect() : null; }, from: function () { var n = ideaNode(id); return n ? n.querySelector(".idm") : null; },
      ideas: function () { var x = ideaOf(id), a = x ? x.list : []; return X ? a.concat(X.list() || []) : a; },
      sentence: function () { var x = ideaOf(id); return x ? I.tileSentence(x.d, x.about, x.o) : null; },
      choices: function (part) { var x = ideaOf(id); return x ? I.tileChoices(x.d, part, x.about, x.o) : []; },
      choose: function (part, ch) { var x = ideaOf(id), d2 = x ? I.tileChoose(x.d, part, ch, x.about, x.o) : null; if (!d2) return false; ideaBack(); return ideaPut(id, d2, true, "“" + saidOf(layout[at(id)]) + "” was changed. Undo takes it back."); },
      preview: function (idea) { if (its(idea)) { ideaBack(); if (X.preview) X.preview(idea); return; } var x = ideaOf(id), d2 = x ? PORTAL.ideas.tileTo(x.d, idea.id, x.about, x.o) : null; if (!d2) return; if (!IDEA_PV) IDEA_PV = { id: id, was: HOLD[id] || null }; ideaPut(id, d2, false); },
      revert: function () { ideaBack(); if (X && X.revert) X.revert(); },
      apply: function (idea) { if (its(idea)) { ideaBack(); return !!X.apply(idea); } var x = ideaOf(id), d2 = x ? PORTAL.ideas.tileTo(x.d, idea.id, x.about, x.o) : null; IDEA_PV = null; if (!d2) { delete HOLD[id]; env.render(); return false; } return ideaPut(id, d2, true, idea.name + ": applied to “" + saidOf(layout[at(id)]) + "”. Undo takes it back."); },
      gone: function () { env.render(); }, said: function (t) { state.said = t; env.render(); } });
    /*>app*/
  }
  // the marker in the tile's head: only while the tile is new, never over its content, never moving the tile
  // `soon` (step SP3): its list is worked out a moment later (`ideaCome`): the marker's place is kept until then, unseen, as wide as the
  // marker of the top ideas, so nothing in the head moves when it comes
  function ideaMark(node, it, hr, c, soon) {
    /*app<*/
    var B = PORTAL.ideabox; if (!B || !layout) return;
    B.meet("dash:" + view, layout.map(function (x) { return x.id; }));
    if (!c || (!soon && !c.list.length) || B.state("dash:" + view, it.id) !== "new") return;
    var b = B.marker({ n: soon ? PORTAL.ideas.LIM.top : Math.min(PORTAL.ideas.LIM.top, c.list.length), name: function () { return saidOf(it); }, open: function () { ideaOpen(it.id); } });
    if (soon) { b.style.visibility = "hidden"; b.setAttribute("aria-hidden", "true"); }
    if (B.isOpen() && B.id() === it.id && B.place() === "dash:" + view) b.setAttribute("aria-expanded", "true");
    hr.insertBefore(b, hr.firstChild);
    /*>app*/
  }
  // a tile's ranked list worked out after the tiles show (step SP3, observation 476: about 10 ms a tile, a fifth of a second of a large
  // dashboard's opening): a new tile's marker comes into the place kept for it in the head, and an Ideas icon or a place that stood for
  // a tile with no idea is taken away. True where the tile has ideas
  function ideaCome(id) {
    /*app<*/
    var i = at(id), node = ideaNode(id), c = i >= 0 && node ? ideaOf(id, node) : null, has = !!c && c.list.length > 0; if (i < 0 || !node) return false;
    var hr = hrOf(node), tb = node.querySelector(".wg-hideas"), mk = hr.querySelector(":scope > .idm"); if (tb && !has) tb.remove();
    if (mk && mk.style.visibility === "hidden") { mk.remove(); mk = null; }
    if (has && !mk) ideaMark(node, layout[i], hr, c);
    return has;
    /*>app*/
  }
  // The core engine's one question on a dashboard (plan steps OL0 and OL1; the owner's observations 249 to 252): a capability that
  // is switched off in Settings > Admin Control is not offered: a tile's head (its form, Measure, By, its own filter), its marker of
  // ideas, the page's filter bar. The tile itself stays drawn, placed and removed; what was made is kept
  // the core engine's one question asked where the engine draws (step AF-A, audit AU2 F5): a chart drawn under a view of its own (LENS:
  // a slide's chart, its page's engine drawing it there) is on slides, anything else on this dashboard
  function coreOk(row) { var C0 = PORTAL.core; return !C0 || !C0.tab || !C0.row(row) || C0.allowed(row, LENS ? "slides" : "dashboards"); }
  function tileOff(it) { var r = LOOKS.row(LOOKS.kind(it)); return !!r && !coreOk(r); }
  // a chart's head switched in Admin Control (the row `chead`, step AF-E1): the page that shows draws its tiles again at once
  /*app<*/ if (typeof document !== "undefined") document.addEventListener("portal:core", function (ev) { var d9 = ev && ev.detail; if (!d9 || (d9.id !== "chead" && d9.id !== "anywhere") || !root || root.isConnected === false) return; try { env.render(); } catch (e) {} }); /*>app*/
  // Bring it to life (plan step LO2), one rule for a tile's three dots and its Chart card in the right pane (plan step OL1): the living
  // block a chart becomes, by the blocks' rule, from the description its ideas read; one step of Undo gives the chart back
  function aliveKind(it, d) {
    var k = "";
    /*app<*/ try { var BL = PORTAL.blocks, far1 = it.type === "far", Ea = LIVE.eng[far1 ? it.from : view]; if (BL && BL.alive && d && Ea && Ea.about && !it.kind) k = BL.alive(d, Ea.about({}, true)) || ""; } catch (e) { k = ""; } /*>app*/
    return k;
  }
  function aliveGo(it, node, k, d) {
    /*app<*/
    if (!k || !d) return false; var far1 = it.type === "far", bA = PORTAL.blocks.tile({ bk: k, from: far1 ? it.from : view, kpi: copy(d), cf: String(d.form || "") }); if (!bA || !bA.kpi) return false;
    apply(function () { var i = at(it.id); if (i < 0) return; var was = layout[i], d9 = { id: was.id, type: "kpi", form: "text", kind: "block", title: was.title || d.title || "", note: "", val: "", size: was.size || (node ? sizeOf(node) : "") || "w6", bk: bA }; ["tab", "at", "over", "hide", "memo", "shows"].forEach(function (f) { if (was[f] != null) d9[f] = was[f]; }); layout[i] = d9; }, "\u201c" + nameOf(it) + "\u201d is a living block now. Undo gives the chart back.");
    return true;
    /*>app*/
  }
  // a block brought to life gives its chart back (observation 339 (b): "the Bring it to life icon stays on the tile, shown pressed; a
  // second click turns the block back into the chart it was, with its settings"): the description the block keeps (`chartOf`: the
  // form it came from), on this page's own engine or its page's, in the tile's place, size, tab and steps; one step of Undo
  function aliveBack(it) {
    /*app<*/
    var bk = it && it.bk, BL = PORTAL.blocks, d = bk && BL && BL.chartOf ? BL.chartOf(bk) : null; if (!d || !bk.from) return false;
    apply(function () {
      var i = at(it.id); if (i < 0) return; var was = layout[i], own = bk.from === view, nd = own ? copy(d) : { type: "far", from: bk.from, kpi: copy(d) };
      nd.id = was.id; if (own) { nd.type = "kpi"; delete nd.kind; } if (was.title && !nd.title && own) nd.title = was.title;
      // a standard tile goes back as the page draws it (its id alone), in the form it came from when that is not its designed one
      var sd = own ? STDBY[was.id] : null; if (sd) { nd = { id: was.id }; if (d.form && (!sd.shows || d.form !== sd.shows.form)) nd.as = d.form; }
      ["tab", "at", "over", "hide", "memo", "shows", "size"].forEach(function (f) { if (was[f] != null) nd[f] = was[f]; });
      layout[i] = nd;
    }, "\u201c" + nameOf(it) + "\u201d is a chart again. Undo gives the block back.");
    return true;
    /*>app*/
  }
  // the switch over the dashboards of Send to…: the house's one rail; a tile that is no chart is copied alone, and says why
  function sendRail(it) {
    var can1 = liveCan(it), why = "Only a chart can follow the one it was made from.", box = h("div", { cls: "seg wg-sendway", role: "radiogroup", "aria-label": "How it comes there" });
    [["copy", "Copy", "It stands there by itself"], ["live", "Live", can1 ? "It follows this one: what is changed here shows there" : why]].forEach(function (x) {
      var on = (x[0] === "live") === (SENDLIVE && can1), b = h("button", { type: "button", cls: "seg-b" + (on ? " on" : ""), role: "radio", "aria-checked": String(on), "data-v": x[0], title: x[2], "aria-disabled": x[0] === "live" && !can1 ? "true" : null }, [h("span", { text: x[1] })]);
      b.addEventListener("click", function (e) {
        e.stopPropagation(); if (x[0] === "live" && !can1) { PORTAL.said.say(why, { undo: false }); return; } if (can1) SENDLIVE = x[0] === "live";
        Array.prototype.forEach.call(box.children, function (c) { var o = c === b; c.classList.toggle("on", o); c.setAttribute("aria-checked", String(o)); });
      }); box.appendChild(b); }); return box;
  }
  function quickTools(node, it, grid) {
    /*app<*/
    if (!can) return;
    var std = STDBY[it.id], name = nameOf(it), far1 = it.type === "far";
    picks0(node, it);
    function btn(paths, tip, fn, cls) { var b = h("button", { type: "button", cls: "wg-q" + (cls ? " " + cls : ""), title: tip, "aria-label": tip + ": " + name }, [X.icon(paths)]); b.addEventListener("click", function (e) { e.stopPropagation(); fn(); }); return b; }
    var hr = hrOf(node);
    // a tile is dragged by its title (the owner chose it with the "more" icon: no strip that pops up over the tile)
    var grip = node.querySelector(":scope > .panel-head h3, :scope > .panel-head h4, :scope > .k");
    if (!grip) { grip = h("span", { cls: "wg-gripi", "aria-hidden": "true" }, [X.icon(["M9 6h.01", "M15 6h.01", "M9 12h.01", "M15 12h.01", "M9 18h.01", "M15 18h.01"])]); hr.appendChild(grip); }      // a tile with no title of its own: a small grip beside its "more"
    if (grip) {
      grip.classList.add("wg-qgrip"); grip.title = "Drag to move this KPI"; grip.addEventListener("pointerenter", function () { grip.title = PORTAL.presenting() ? "" : "Drag to move this KPI"; });      // by the app's one drag: `hands` (hand.js)
    }
    // its three dots (plan step U5): which entries, in which order and with which words is the one rule of a chart wherever it stands
    // (PORTAL.chead.dots, the same as a chart on a slide); what each does on a dashboard is said here
    var own = !std && !far1 && it.type === "kpi" && !it.kind, kind = it.kind ? "part" : std ? "std" : far1 ? "far" : "own", free = grid.classList.contains("wg-free");
    var tbs = tabsOf(), mine = it.tab || "", toTab = function (t) { apply(function () { var i = at(it.id); if (i < 0) return; if (t) layout[i].tab = t; else delete layout[i].tab; }, "“" + saidOf(it) + "” stands in the tab “" + (t || "Main") + "”."); };
    // Send to: every dashboard of the home, once, with one switch over them: Copy or Live (step CD1, the point B17)
    var sends = copyCan(it) ? dashTargets(it).map(function (t) { return [t.key, t.name, function () { sendTo(t.key, it, t.name, SENDLIVE && liveCan(it)); }, 1]; }) : [];      // (1: the person's own name, never translated)
    var sl = slideRows(it), dls = downloads(node, it, name), held = !!HOLD[it.id];
    // its ideas (plan step RG2), where it has any. The ranked list (every idea tried on the tile) is worked out after the tiles show, a
    // tile or two a task, by the readings' one queue (step SP3, `ideaLater`); until then the head's Ideas icon stands where the tile
    // may have ideas, and a press works the list out then and there. Whatever must be exact at once asks it whole: the checks' `PORTAL.lateTiles = false`
    var idC = coreOk("ideas") && ideaCan(it) ? ideaOf(it.id, node, PORTAL.lateTiles !== false) : null, idSoon = !!idC && !!idC.lite;
    // bring it to life (plan step LO2): the living block this chart becomes, by the blocks' rule, from the description its ideas read (a
    // standard tile's too); one step of Undo gives the chart back, and the block's card has "Back to a chart"
    var aliveD = idC && idC.d ? idC.d : null, aliveK = coreOk("blk") ? aliveKind(it, aliveD) : "";
    var sMine = seedMine(HOLD[it.id] || it);      // a chart its file made, changed since (plan step OT1; FT2's "Back to the chart as designed")
    // Collect while reading (step OL-SD): what the tile is wherever it lands (PORTAL.sendto.land), into the basket or out of it again
    // (what the tile is, is worked out only when the basket holds something or the row is pressed: a drawing costs one look at the basket)
    var cCan = !!PORTAL.collect && can && !it.kind && !document.documentElement.hasAttribute("data-file") && coreOk("collect");
    var cOf = function () { var cl = landOf(it, "x"); if (!cl) return null; var p = { from: cl.from, name: name, at: view }; if (cl.std) p.std = cl.std; else p.kpi = cl.kpi; return p; };
    var cPiece = cCan && PORTAL.collect.count() ? cOf() : null;
    var PT = PORTAL.chead.parts({ where: LENS ? "slide" : "dash" });      // a chart's head and three dots: the core engine's row `chead` (step AF-E1)
    var ent = PORTAL.chead.dots({ where: LENS ? "slide" : "dash", mode: editOn() ? "edit" : "read", alive: !!aliveK && editOn(), kind: kind, can: true, tabs: true, notes: true, rows: !free, from: far1 ? it.from : view, here: view, factory: far1 && !!figsOf(it.from),
      slides: sl.length, others: sends.length, dup: !std, downloads: dls.length, held: held && !(IDEA_PV && IDEA_PV.id === it.id), memo: !!it.memo, ideas: !!idC && (idSoon || idC.list.length > 0), mine: sMine, collect: cCan, collected: !!cPiece && PORTAL.collect.holds(cPiece), pic: !document.documentElement.hasAttribute("data-file"), web: !it.kind && !!PORTAL.anywhere && !document.documentElement.hasAttribute("data-file") });
    var ROWS = { tab: tbs.filter(function (t) { return t !== mine; }).map(function (t) { return [t || "::main", t || "Main", function () { toTab(t); }, t ? 1 : 0]; }).concat([["::new", "A new tab…", function () { askName(more, "Name of the new tab", "Move it there", "", toTab); }]]),
      send: sends, slide: sl, download: dls };
    ent.forEach(function (x) { if (ROWS[x.k]) x.rows = ROWS[x.k]; if (x.k === "send") x.top = function () { return sendRail(it); }; });
    // the width of a tile in rows: a row of its own in the menu, after Add a note
    ent.forEach(function (x) { if (x.k !== "width") return; x.el = function (shut) {
      var wnow = it.size || sizeOf(node);
      return h("div", { cls: "wg-mw", role: "group", "aria-label": "Width" }, [h("span", { text: "Width" })].concat(SIZES.map(function (z) {
        var b = h("button", { type: "button", cls: "wg-mwb" + (z[0] === wnow ? " on" : ""), "data-w": z[0], title: z[1], "aria-label": z[1], "aria-pressed": String(z[0] === wnow) }, [h("i", { style: "width:" + Math.round(+z[0].slice(1) / 12 * 22) + "px" })]);
        b.addEventListener("click", function (e) { e.stopPropagation(); shut(); if (z[0] !== wnow) apply(function () { var i = at(it.id); if (i >= 0) layout[i].size = z[0]; }, "“" + saidOf(it) + "” is " + low(z[1]) + " wide."); }); return b; })));
    }; });
    var tools = node._tools = { entries: ent, act: function (k) {
      if (k === "change") { if (editOn()) { select(it.id); return; } if (it.kind) { askEdit({ choose: it.id }); return; }      // a text, a picture, a table, a block: changed on the editing screen, where it is in hand (plan step OL2: the component window is deleted)
        if (!askEdit({ choose: it.id })) { if (std || far1) return; quick = true; start(); openWin(it); } }      // its options: the panel's cards on the editing screen
      else if (k === "ideas") ideaOpen(it.id);
      else if (k === "alive") aliveGo(it, node, aliveK, aliveD);
      else if (k === "from") { if (ASKS && editOn()) ASKS.chart(it.id); else askEdit({ chart: it.id }); }      // where its figures come from: the one Add a chart window, in its place
      else if (k === "factory") figsLead(it.from);      // its figures are a small sheet in the Data Factory (step DA4h): its page, the sheet open
      else if (k === "open") { var a0 = node.querySelector(".wg-fromgo"); if (a0) a0.click(); }
      else if (k === "collect" && cCan) { cPiece = cPiece || cOf(); if (!cPiece) { state.said = "This tile cannot be collected."; env.render(); return; } var CL = PORTAL.collect, b0 = CL.read(); if (CL.has(b0, cPiece)) { CL.keep(CL.drop(b0, cPiece)); state.said = "“" + saidOf(it) + "” is out of the basket."; } else { var r0 = CL.add(b0, cPiece); if (r0.full) state.said = "The basket holds up to " + CL.MAX + " pieces. Use it or empty it first."; else { CL.keep(r0.b); state.said = "“" + saidOf(it) + "” is in the basket."; } } env.render(); }
      else if (k === "web") PORTAL.anywhere.open(webOf(it));      // a tile that lives anywhere (group FR-S, plan row F31): the window Put it on a website
      else if (k === "copypic") pictureCopy(node, name);
      else if (k === "note") memoPick(node, it);
      else if (k === "dup") dupOf(it.id);
      else if (k === "earlier") apply(function () { nudge(it.id, -1); });
      else if (k === "later") apply(function () { nudge(it.id, 1); });
      else if (k === "back") { delete HOLD[it.id]; env.render(); }
      else if (k === "designed") {      // back to the chart as designed, the chart its file made (plan steps FT2 and OT1): on the editing screen kept, one Undo; read, for the moment
        if (!seedId(it.id)) return;
        if (editOn()) { delete HOLD[it.id]; apply(function () { var j = at(it.id); if (j >= 0) layout[j] = seedBack(layout[j]); }, "“" + saidOf(it) + "” is shown as designed again."); }
        else { HOLD[it.id] = seedBack(HOLD[it.id] || it); env.render(); }
      }
      else if (k === "remove") apply(function () { layout.splice(at(it.id), 1); }, "“" + saidOf(it) + "” was removed." + (std || seedId(it.id) ? " It can be put back from Saved views, on top." : ""));
    } }, more = PORTAL.farNode.dots(node, { entries: ent, name: name, root: root, act: tools.act }) || h("span");      // (the same lines at a right click: markmenu.js)
    // the one head of a chart (plan step U5; round step R18's, the same as on a slide): its form as its drawing, Measure and By, changed
    // where the chart stands: on the editing screen kept, one step of Undo; read, for the moment (held, never kept), as on a slide
    // a tile named by its id on another dashboard (`std`) whose page hands a chart of its opening set is that chart (plan steps OT1 and OL-5): the same head
    var E1 = own && it.form !== "text" ? LIVE.eng[view] : far1 && (it.kpi || it.std) ? LIVE.eng[it.from] : null, A1 = null, now1 = HOLD[it.id] || it;
    if (E1 && E1.about && E1.put && E1.art) { try { A1 = E1.about(own ? { kpi: now1 } : now1.kpi ? { kpi: now1.kpi } : { std: now1.std }, true); if (!own && !now1.kpi && !(A1 && A1.seed)) A1 = null; } catch (x) { A1 = null; } }
    var set1 = function (d2) { headSet(it, d2); };
    var headOn = PT.head && !tileOff(it) && !!(A1 && A1.d && E1.art(A1.d.form) && PORTAL.farNode.head(node, { e: E1, a: A1, it: { id: it.id }, kept: editOn(), set: set1 })); if (headOn) node.classList.add("wg-own");
    if (!tileOff(it) && A1 && A1.d && E1.put && PORTAL.farNode.stick) PORTAL.farNode.stick(node, { e: E1, d: A1.d, where: "dash", set: set1 });      // stickers (plan step TD4): the same change as the head's
    ideaMark(node, it, hr, idC, idSoon); if (idSoon) ideaLater(it.id);
    // Ideas and Bring it to life as icon tiles of the head, after Measure, By and the filter, each named on hover (observation 342; the
    // rule's entries marked `head`, PORTAL.chead.dots): the same acts as the menu's rows had
    var HT = { ideas: ["M10.75 3.25l1.6 4.4 4.4 1.6-4.4 1.6-1.6 4.4-1.6-4.4-4.4-1.6 4.4-1.6z", "M17.25 14.75l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"],      /* the two stars centred in the tile together (WF3: 1 px right) */ alive: ["M3.5 19.5h4", "M3.5 13.5h9", "M3.5 7.5h6", "M16.5 4.5l1.2 2.8 2.8 1.2-2.8 1.2-1.2 2.8-1.2-2.8-2.8-1.2 2.8-1.2z"] };
    var hh0 = hr.querySelector(":scope > .wg-hh");
    // a block brought to life: the same icon, pressed; a click gives the chart back (observation 339 (b))
    if (it.kind === "block" && editOn() && coreOk("blk") && it.bk && it.bk.from && PORTAL.blocks.chartOf && PORTAL.blocks.chartOf(it.bk)) {
      var ab = h("button", { type: "button", cls: "wg-hib wg-halive on app-only", "data-do": "alive", "aria-pressed": "true", title: "Bring it to life: on. A click gives the chart back", "aria-label": "Bring it to life: on. A click gives the chart back" }, [X.icon(HT.alive)]);
      ab.addEventListener("click", function (e) { e.stopPropagation(); aliveBack(it); });
      if (hh0) hh0.appendChild(ab); else hr.insertBefore(ab, hr.firstChild);
    }
    ent.filter(function (x) { return x.head && HT[x.k]; }).forEach(function (x) {
      var tb = h("button", { type: "button", cls: "wg-hib wg-h" + x.k + " app-only", "data-do": x.k, title: x.word, "aria-label": x.word }, [X.icon(HT[x.k])]);
      tb.addEventListener("click", function (e) { e.stopPropagation(); if (x.k === "ideas") { if (ideaCome(it.id)) ideaOpen(it.id); } else aliveGo(it, node, aliveK, aliveD); });
      if (hh0) hh0.appendChild(tb); else hr.insertBefore(tb, more && more.parentNode === hr ? more : hr.firstChild);
    });
    // a standard KPI that can be drawn in more than one way has the same chart icon, in the same place, with the same tiles to pick
    // from (the owner: "Why is the behavior of KPI different in different tiles? Whether... it came from the source, the creator, or
    // a user adds it, all behavior should be alike... For charts, show it as an icon. Clicking on it, it should show all possible
    // options to change a chart, not as text"): its own choice of chart ("Kind of chart") is put away and the icon sets it
    var ks = !hr.querySelector(":scope > .wg-chartb") && node.querySelector('select[aria-label="Kind of chart"]');
    if (ks) {
      var lab = ks.closest("label") || ks.parentNode; lab.classList.add("wg-kind-away"); lab.hidden = true;
      var sb = h("button", { type: "button", cls: "wg-chartb", title: "Change the chart", "aria-label": "Change the chart: " + name, "aria-haspopup": "dialog" }, [shape(ks.value)]);
      sb.addEventListener("click", function (e) {
        e.stopPropagation(); formPop(sb, Array.prototype.map.call(ks.options, function (o) { return { k: o.value, t: o.textContent, on: o.value === ks.value, fn: function () { ks.value = o.value; ks.dispatchEvent(new Event("change", { bubbles: true })); } }; }));
      });
      hr.appendChild(sb); node.classList.add("wg-own");
    }
    else if (std && !headOn && !hr.querySelector(":scope > .wg-chartb")) {
      var shs = showsOf(std, node), alts = shs ? stdForms(std, shs, sizeOf(node)) : [];
      if (alts.length) {
        var nb = h("button", { type: "button", cls: "wg-chartb", title: "Change the chart", "aria-label": "Change the chart: " + name, "aria-haspopup": "dialog" }, [shape(it.as || shs[0].form)]);
        nb.addEventListener("click", function (e) {
          e.stopPropagation(); formPop(nb, [[["", "As designed"], null]].concat(alts).map(function (a) {
            var f = a[0][0]; return { k: f || "as-designed", ic: f || shs[0].form, t: a[0][1], tip: f ? "" : "As the page draws it", on: (it.as || "") === f, fn: function () {
              apply(function () { var i = at(it.id); if (i < 0) return; if (f) layout[i].as = f; else delete layout[i].as; }, f ? "“" + saidOf(it) + "” is now shown as " + low(a[0][1]) + "." : "“" + saidOf(it) + "” is shown as designed again."); } };
          }));
        });
        hr.appendChild(nb); node.classList.add("wg-own");
      }
    }
    if (more.className) hr.insertBefore(more, hr.querySelector(":scope > .wg-from"));      // the three dots after the chart icon; the source arrow stays last
    arrange(node, it, grid);
    /*>app*/
  }
  function nudge(id, d) {      // one place earlier or later among the tiles of its own tab
    var i = at(id); if (i < 0) return; var t = layout[i].tab || "", j = i + d;
    while (j >= 0 && j < layout.length && (layout[j].tab || "") !== t) j += d;
    if (j < 0 || j >= layout.length) return; var x = layout.splice(i, 1)[0]; layout.splice(j, 0, x);
  }
  // while arranging: a KPI's right edge can be dragged to make it wider or narrower
  function arrange(node, it, grid) {
    /*app<*/
    if (grid.classList.contains("wg-free")) { freeArrange(node, it, grid); return; }
    var edge = h("i", { cls: "wg-size", title: "Drag to make wider or narrower", "aria-hidden": "true" }), now = null;
    function spanAt(e) { var g = grid.getBoundingClientRect(), r = node.getBoundingClientRect(), f = (e.clientX - r.left) / (g.width || 1), best = 12; [4, 6, 8, 12].forEach(function (n) { if (Math.abs(n / 12 - f) < Math.abs(best / 12 - f)) best = n; }); return best; }
    edge.addEventListener("pointerdown", function (e) { e.preventDefault(); e.stopPropagation(); try { edge.setPointerCapture(e.pointerId); } catch (x) {} now = 0; node.classList.add("wg-sizing"); });
    edge.addEventListener("pointermove", function (e) { if (now == null) return; now = spanAt(e); node.style.gridColumn = "span " + now; });
    function done() { if (now == null) return; var n = now; now = null; node.classList.remove("wg-sizing"); node.style.gridColumn = ""; if (n) apply(function () { layout[at(it.id)].size = "w" + n; }); }
    edge.addEventListener("pointerup", done); edge.addEventListener("pointercancel", function () { now = null; node.classList.remove("wg-sizing"); node.style.gridColumn = ""; });
    node.appendChild(edge);
    // a chart's height, dragged by the tile's lower edge
    if (it.type === "kpi" && HTF[it.form] && !it.multi) {
      var low2 = h("i", { cls: "wg-tallh", title: "Drag to make the chart taller or lower", "aria-hidden": "true" }), y0 = null, h0 = HT(it), hn = 0;
      low2.addEventListener("pointerdown", function (e) { e.preventDefault(); e.stopPropagation(); try { low2.setPointerCapture(e.pointerId); } catch (x) {} y0 = e.clientY; hn = h0; node.classList.add("wg-sizing"); });
      low2.addEventListener("pointermove", function (e) { if (y0 == null) return; hn = Math.max(100, Math.min(700, Math.round(h0 + e.clientY - y0))); var c = node.querySelector(".cols, .wg-boxes"); if (c) { c.style.setProperty("--h", hn + "px"); if (c.classList.contains("wg-boxes")) c.style.height = hn + "px"; } });
      var fin = function () { if (y0 == null) return; y0 = null; node.classList.remove("wg-sizing"); if (hn !== h0) apply(function () { var i = at(it.id); if (i >= 0) layout[i].hpx = hn; }, "Height kept."); };
      low2.addEventListener("pointerup", fin); low2.addEventListener("pointercancel", function () { y0 = null; node.classList.remove("wg-sizing"); });
      node.appendChild(low2);
    }
    /*>app*/
  }
  // ---- the page tools stand in the top bar (the owner chose it from the mock: Saved views, rows or
  // canvas as the bar's icons). What stays on the page is one quiet line at the right of what is filtered: what was just done,
  // said for a moment, and Undo.
  var IC = { undo: ["M9 14L4 9l5-5", "M4 9h10a6 6 0 0 1 0 12h-3"],
    off: ["M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16z", "M6.5 17.5l11-11"], year: ["M4 6h16v14H4z", "M4 10h16", "M8 3v4", "M16 3v4", "M14 15h-5", "M11 13l-2 2 2 2"],
    before: ["M20 12H5", "M10 7l-5 5 5 5"], dim: ["M5 20V9", "M10 20V4", "M15 20v-8", "M20 20V7"] };
  function ib(id, icon, tip, fn, count, cls) {
    var n = count != null && count !== "" && count !== 0, b = h("button", { type: "button", cls: "wg-pl wg-ib" + (n ? " has-n" : "") + (cls ? " " + cls : ""), id: id, title: tip, "aria-label": tip }, [X.icon(icon), n ? h("span", { cls: "wg-ibn", text: String(count) }) : null]);
    if (fn) b.addEventListener("click", function (e) { e.stopPropagation(); fn(b, e); });
    return b;
  }
  function toolsUp(row) {
    Promise.resolve().then(function () {
      // plan step DT1 (observation 233): on a dashboard whose head has a row of actions (`.xp-titlerow > .xp-top`) the page's tools stand
      // there, on the title's row; else on the line of what is filtered
      var ln = root.querySelector(".xp-titlerow > .xp-top") || root.querySelector(".xp-line"); if (!ln) return;
      if (row && !row.isConnected) return;      // the row of a drawing already drawn again: the page's tiles stay with the drawing that stands (WF3: they went into it and were lost)
      // the page's source line (`.src-tile`, the shell's: Open in Data Factory) stands in this row at its right
      // (observation 340: "move them to the right side"); taken out of an old row before it goes, and back where they were with no row
      var src = Array.prototype.slice.call(root.querySelectorAll(".xp-titlerow > .xp-top .src-tile, .xp-line .src-tile"));
      var made = false; if (!row && src.length) { row = h("div", { cls: "wg-toolrow" }); made = true; }
      if (row) src.forEach(function (x) { row.appendChild(x); });
      else src.forEach(function (x) { var hm = ln.querySelector(".sm-acts"); if (x.parentNode && x.parentNode.classList.contains("wg-toolrow")) (hm || ln).appendChild(x); });
      Array.prototype.forEach.call(root.querySelectorAll(".xp-line .wg-toolrow, .xp-titlerow > .xp-top .wg-toolrow"), function (x) { if (x !== row) x.remove(); });
      if (row && (row.isConnected || made)) ln.appendChild(row);      // a row made here for the tiles alone stands there too (WF3: it was never put on the page, and the tiles went with it)
    });
    return row;
  }
  // what was just done here, at the foot by the one maker of messages (PORTAL.said, step EN9), its Undo this dashboard's own; with its
  // way there (a tile put on a slide: "Open the slide"). In the editing screen the screen says it (`said()`), so it is kept a while
  function saidOut() {
    var t = state.said, go = state.go && state.go.said === t ? state.go : null; if (!t) return;
    if (editOn()) { setTimeout(function () { if (state.said === t) { state.said = ""; state.go = null; } }, 4500); return; }
    state.said = ""; state.go = null;
    PORTAL.said.say(t, { here: true, as: "dash", acts: go ? [{ id: go.id, words: go.words, fn: function () { go.act(); } }] : null });
  }
  function lineRow() {
    var kids = [];      // presented, the style puts the row away (step FX22)
    // the eye list stands on the top bar, after Download (step PT1, observation 304: the editor's `eyes()`), no longer on this line
    saidOut();
    if (canV && undoSnap) { var ub = h("button", { type: "button", cls: "wg-lnb wg-undo", id: "wg-qundo", title: "Take the last change back" }, [X.icon(IC.undo), h("span", { text: "Undo" })]); ub.addEventListener("click", function (e) { e.stopPropagation(); undoLast(); }); kids.push(ub); }
    // Play this dashboard (plan step OL-3d, the owner's observation 288, use 1): one of the page's tools, an icon with its name on hover
    // (step PT1), drawn centred in its tile (step WF2), where the dashboard is read and has steps or two tiles to walk
    if (!editOn() && layout && layout.length && coreOk("steps")) {
      var pon = playing(), pb = h("button", { type: "button", cls: "btn sh-tool ico wg-lnico" + (pon ? " on" : ""), id: "wg-play", "aria-pressed": String(pon), title: pon ? "Stop" : "Play this dashboard", "aria-label": pon ? "Stop" : "Play this dashboard" }, [X.icon(PORTAL.filelook.ICON.play)]);
      pb.addEventListener("click", function (e) { e.stopPropagation(); if (playing()) playStop(); else if (!playGo()) { state.said = "Nothing to play yet: add a second tile, or steps."; saidOut(); } });
      kids.push(pb);
    }
    /*app<*/
    // A lens you drag (plan rows F22 and FX2) and Dive in (plan row F24): the page's tools beside Play; the lens is one press, on and off (PORTAL.glass.press, step BU1), Dive in a menu (PORTAL.dive.menu)
    if (!editOn() && layout && layout.length && coreOk("glass") && PORTAL.glass) {
      var gb = h("button", { type: "button", cls: "btn sh-tool ico wg-lnico", id: "wg-glass", "aria-label": "A lens" }, [X.icon(PORTAL.glass.ICON)]);
      gb.addEventListener("click", function (e) { e.stopPropagation(); PORTAL.glass.press(seeLend()); PORTAL.glass.wear(gb, PORTAL.glass.reach(seeLend())); });
      PORTAL.glass.wear(gb, layout.some(function (it) { return it.type === "far"; }) || PORTAL.glass.able(X.M));      // before its tiles are drawn: by the page's own months; figures sent from elsewhere are asked at a press
      kids.push(gb);
    }
    if (!editOn() && layout && layout.length && coreOk("dive") && PORTAL.dive) {
      var vb = h("button", { type: "button", cls: "btn sh-tool ico wg-lnico", id: "wg-dive", "aria-haspopup": "dialog", "aria-expanded": "false", title: "Dive in", "aria-label": "Dive in" }, [X.icon(PORTAL.dive.ICON)]);
      vb.addEventListener("click", function (e) { e.stopPropagation(); diveOpen(vb); });
      kids.push(vb);
    }
    if (!editOn() && canV && layout && layout.length && /^page-/.test(view) && PORTAL.viewlink && coreOk("filt")) kids.push(wayBtn());      // a link to this view (step FL3)
    /*>app*/
    return toolsUp(kids.length ? h("div", { cls: "wg-toolrow" }, kids) : null);
  }
  /*app<*/
  // -- a panel of the top bar: a small card under its icon, inside this page (PORTAL.menu.card)
  var bpop = null;
  function bpShut() { if (bpop) bpop.shut(); }
  function barPop(btn, id, title, kids) {
    bpop = PORTAL.menu.card({ by: btn, else: document.querySelector(".bar"), host: root, side: "end", id: id, label: title, cls: "wg-bpop app-only", kids: kids });
    return bpop && bpop.el;
  }
  // -- saved views
  function fText(f) {
    if (!f) return ""; var out = [];
    if (f.months && f.months.length) out.push(f.months.length === 1 ? X.monYear(f.months[0]) : f.months.length + " months");
    Object.keys(f.F || {}).forEach(function (k) { var d = DIM[k] || MEAS[k], vs = f.F[k]; if (!Array.isArray(vs)) { out.push((d ? d.label : k) + ": " + ruleSays(vs)); return; } out.push((d ? d.label : k) + ": " + vs.slice(0, 2).join(", ") + (vs.length > 2 ? " +" + (vs.length - 2) : "")); });
    return out.join(" · ");
  }
  function showView(i, by) {      // (`by`: who asks says and draws it, step FL3)
    undoSnap = null; visitDrop(); cur = i; var v = i >= 0 ? views[i] : null, sb = svb();      // nothing changed since goes along (step SV2)
    layout = v ? copy(v.items) : standardItems(); tabOrd = v && v.tabs ? v.tabs.slice() : null; stepSt = v ? DS.strip(v.steps) : null; wearK = v ? DL.clean(v.th) : ""; mvSt = v ? MV(v.mv) : null; LIVE.shown[view] = v && v.shown ? v.shown.slice() : null;
    if (!v || v.st) { if (v && v.tab) LIVE.tab[view] = v.tab; else delete LIVE.tab[view]; }
    standPut(v && v.vs);                                             // its tiles where they stood (step SV2; one saved before says nothing of it: as each starts)
    ctlView(v);                                                      // its controllers stand where the view kept them (a view that kept none: where each starts)
    if (by) { barPaint(); return; }
    state.said = v ? "The view " + PORTAL.sviews.quoted(v) + " is showing." : "The standard view is showing.";
    if ((!v || v.st) && sb && sb.set) sb.set(v ? v.f : null); else env.render();
    barPaint();
  }
  function saveView(n, fresh, into) {
    n = String(n == null ? "" : n).replace(/\s+/g, " ").trim().slice(0, 40); if (!n) return false;
    migrate();
    var i = -1, own0 = cur >= 0 && !views[cur].st ? views[cur].id : ""; views.forEach(function (v, x) { if (v.name.toLowerCase() === (into || n).toLowerCase()) i = x; });      // `into`: the view written over, which takes the name in hand; `own0`: the view the page keeps by itself, where that one shows
    var id9 = i >= 0 ? views[i].id : !fresh && own0 && views[cur].name === "My view" ? own0 : vid();
    if (i < 0 && views.length >= NVIEW) { state.said = "A page keeps up to " + NVIEW + " views. Remove one first."; return false; }
    var now9 = shownNow(); pushUndo(snapNow({ to: id9 })); layout = now9.items; heldDrop();      // the tiles as they show, each with its own filter (step SV2); the notice's Undo gives back the views as they were (step FX26)
    if (i < 0 && !fresh && cur >= 0 && views[cur].name === "My view") { i = cur; views[i].name = named(n); }      // the view kept by itself takes the name: no "My view" is left beside it
    if (i < 0) { views.push({ id: id9, name: named(n) }); i = views.length - 1; if (own0 && star === own0) star = id9; }      // saved beside the page's own view, which had the star: the page opens with what was just saved, as it does where that view takes the name (step SV2)
    else if (into) views[i].name = named(n, i);
    var v = views[i]; v.items = copy(layout); tabsKeep(v); v.st = 1; v.f = fNow(); v.tab = tabsOf().length ? tabNow(tabsOf()) || "" : "";
    var ct9 = PORTAL.dctl ? PORTAL.dctl.view(ctlTiles(), ctlLiveOf(ctlTiles()), ctlPage()) : null; if (ct9) v.ct = ct9; else delete v.ct;      // where each controller stands, by name, as a filter is kept (plan step CT1; observation 238: "saved with views")
    if (LIVE.shown[view]) v.shown = LIVE.shown[view].slice(); else delete v.shown; if (now9.vs) v.vs = now9.vs; else delete v.vs;
    cur = i; undoSnap = null; state.said = "Saved as the view " + PORTAL.sviews.quoted(v) + "."; syncStar(); keep(); return true;
  }
  function starView(i) { migrate(); star = i >= 0 ? views[i].id : ""; syncStar(); keep(); if (PORTAL.leftAs) PORTAL.leftAs.drop(view);      /* the star says how the next visit opens, later than what was left (step FL3) */
    state.said = i >= 0 ? "This page opens with " + PORTAL.sviews.quoted(views[i]) + "." : "This page opens with the standard view."; }
  function removeView(i) {
    migrate(); var v = views[i], was = cur === i; if (star === v.id) star = ""; views.splice(i, 1); if (cur > i) cur--; else if (was) cur = -1;
    syncStar(); keep(); if (was) showView(-1); state.said = "The view " + PORTAL.sviews.quoted(v) + " was removed.";
  }
  // the panel is PORTAL.sviews.open's, a slide's and a dashboard's; here what this page's views are and what each act does
  function viewsPop(btn) {
    migrate();
    PORTAL.sviews.open({ h: h, icon: X.icon, by: btn, host: root, title: "Saved views of this page",
      note: "A view keeps what shows: the tiles in their order, each with its own filter and form, the page's filters and the tab. The star marks the view this page opens with, until you leave it showing something else; on the home its total and bars stay those of the whole file, beside the mark Saved filters.",
      views: function () {
        var more = !!views[cur] && !views[cur].st && shownNow().changed;      // a view the page keeps by itself holds less than what shows: asked about too (B33)
        return [null].concat(views).map(function (v, x) {
          var n = v ? v.items.length : 0;
          return { id: v ? v.id : "", name: v ? v.name : "Standard", on: v ? cur === x - 1 : cur < 0, auto: !!v && !v.st && !more, given: !!v && !v.st && PORTAL.sviews.given(v.name), star: star === (v ? v.id : ""), sub: v ? [v.st ? fText(v.f) : "", v.st && v.tab ? "tab " + v.tab : "", n + (n === 1 ? " tile" : " tiles")].filter(Boolean).join(" · ") : "As built" };
        });
      },
      show: showView, star: starView, save: saveView, drop: removeView, name: function (i, t) { views[i].name = named(t, i); keep(); },
      say: function (t) { state.said = t; }, again: function () { env.render(); barPaint(); },
      mid: function (redo) {
        var gone = STD.concat(SEED.map(function (x) { return { id: x.id, name: SEEDNM[x.id] || x.title, seed: 1 }; })).filter(function (x) { return at(x.id) < 0; });
        return gone.length ? h("div", { cls: "wg-gone" }, [h("b", { text: "Removed from this view" })].concat(gone.map(function (x) {
          var b = h("button", { type: "button", cls: "chipx", text: x.name + "  +", title: "Put " + x.name + " back on the page" });
          b.addEventListener("click", function (e) { e.stopPropagation(); apply(function () { layout.push(here(x.seed ? copy(SEEDBY[x.id]) : { id: x.id })); }, "“" + x.name + "” is back on the page."); redo(true); }); return b;
        }))) : null;
      }
    });
  }
  function barState() {
    if (!canV || !layout) return null;
    var o = { views: { n: views.length, on: cur >= 0 } };      // the layout, rows or canvas, is a row of the dashboard's panel on the editing screen (plan step U4)
    return o;
  }
  function barTool(k, btn, arg) {
    if (k === "views") viewsPop(btn);
  }
  /*>app*/
