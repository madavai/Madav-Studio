// A data source's own page, read only (plan step DA3a of docs/plan-data.md, Part A; the owner, 20 December 2026: "Its own page"). One view
// draws every such page: which one is in the address ("#data-<id>", PORTAL.sources.route). The source is asked of the shell as values
// (PORTAL.shell.pages.source(id): PORTAL.sources.record of the page's entry and its kept record, as they are today); the page says its
// file, rows, columns and when it was read in one line, shows the whole of it as the one sheet (step TE2d; the owner, 23 December 2026:
// "At any given time, it has to be the same view. Just in edit cells, the user can edit the cells"; PORTAL.sheetface makes the sheet of the
// kept record, no row copied, PORTAL.grid draws it) and says where it is used, each dashboard a link.
// The columns' acts stand here, once (plan step DA3c1; the owner, 20 December 2026: "Data Factory only"): Add a column, Link with another
// file and Column kinds at the right of the head, each the shell's own act as it is; a column of the reader's own stands in the grid after
// the file's (PORTAL.sources.derive, the one rule the dashboard draws by too), and "Your columns" and "Joined" list them, each a chip
// with its cross. After a change the page is drawn again in place (`pgAgain`, `PORTAL.dataAgain`: no reload since step DA3p2c), the grid
// where it was scrolled, its search, sort and filters kept, so the reader stays here and sees it.
// The file's acts stand here too, once (plan step DA3c2; the same words of the owner): Upload (a newer version of this file), Folder (once a
// folder is watched "Watching <folder>", its menu) and Drive, first in the row, each the shell's own act as it is and each a switch of
// Admin Control's column Data Factory (the rows `up`, `fold`, `drive` asked for the surface "data"); a way that cannot act stays in its
// place, greyed, its reason on hover and on a tap. A newer file used shows here at once (`PORTAL.dataAgain`); the dashboard draws it
// when it is opened next.
// Edit the figures stands here too, once (plan step DA3c3; the same words of the owner): where the source's figures can be typed (typed or
// pasted figures, or a file's while nothing draws on it: the shell's own rule, PORTAL.shell.pages.editable), a click lets the page's own sheet be
// typed in where it stands (step TE2d: `draw("edit")`, `draw("back")`; nothing moves, the formula bar in the search's place), with Save and
// Cancel under it; the reader's own order stands away meanwhile and is found again. Saved, the shell's own act reads the sheet
// (PORTAL.shell.pages.retype) and the page is read again; never a second grid, never a window over the page. A chart's own "Edit the figures" (its three dots) stays the chart's.
// Rename a column stands here too (plan step DA3h): the tool beside Column kinds opens the shell's window; a renamed column shows its name
// in the grid, and "Renamed" lists each as a chip ("Workshop \u2192 Dealer"), its cross putting the file's own name back.
// Copy… stands here too (plan step DA4i; the owner, 22 December 2026, D-17): after Download, on every source of the reader's own,
// the shell's own act (PORTAL.shell.pages.copy): a typed or pasted source copied at once, a file's asked once (A free sheet or Another file
// source); the reader lands on the copy's page, which says once what it is.
// The head is plain (step DH1; the owner, 22 December 2026, D-22: "Remove that text in the red box. Move the title as shown below, like the
// dashboard and slides page, and move checks as an icon next to Edit the Data"): the name is the page's title at the left of its own row,
// as a dashboard's is, where it is used under it; the facts (its file, rows, columns, when read, what it holds, the folder it follows,
// draft or in use, the edits by hand) stand behind the tile About, in a card of the one side panel.
// A data source stays a data source (step DH2; the owner, 23 December 2026, D-26: "Let's keep data source as data source"): no Make a
// dashboard on the page, in its line or in a column's card; a dashboard is started on the dashboards' side ("From your data"). The rows'
// size and the look's Undo and Redo stand in the column's card, its section Look ("This can be in the right pane").
// Not in a downloaded file (it holds no page from a file).
PORTAL.view("data", function (root) {
  var S = PORTAL.sources, NS = "http://www.w3.org/2000/svg", MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var box = document.createElement("div"); box.className = "wrap dsrc";
  function h(tag, attrs, kids) {
    var e = document.createElement(tag), k;
    for (k in attrs || {}) { if (attrs[k] == null) continue; if (k === "text") e.textContent = attrs[k]; else if (k === "cls") e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function icon(paths) {
    var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    paths.forEach(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); });
    return s;
  }
  function count(n) { return (+n || 0).toLocaleString("en-US"); }
  function figure(v) { return v == null || v === "" ? "" : typeof v === "number" ? v.toLocaleString("en-US", { maximumFractionDigits: 4 }) : String(v); }
  function month(v) { var m = /^(\d{4})-(\d{2})/.exec(String(v || "")); return m && MON[+m[2] - 1] ? MON[+m[2] - 1] + " " + m[1] : v ? String(v) : ""; }
  function idNow() { return S.idOf(location.hash); }
  // a tool that cannot act stands greyed and says why, on hover and as it is pressed
  function grey(b, k) { if (k.ok) return b; b.setAttribute("aria-disabled", "true"); b.title = k.why; b.addEventListener("click", function (e) { e.stopImmediatePropagation(); if (PORTAL.shell.say) PORTAL.shell.say(k.why); }, true); return b; }
  var typing = "", told = null;      // the source whose cells are being typed in (step DA3c3), and what the last Save said, shown once
  var VIEW0 = null;      // the reader's own order in the view, while the cells are typed in
  // into Edit and out of it, the same sheet where it stood (step TE2d)
  // a column that calculates is made and changed in one way on every source (point D77, decision 9940): the source's own sheet with the one Formula card on the column. Where its cells could be typed in too, the
  // sheet takes looks and such columns alone for this Edit (`COLWAY`: that source), so the file's data is not touched. `ask`: { key: the column to change } or { add: 1, name: what was typed for its name }
  var COLWAY = "", DRAFT = "", COLKEPT = { ok: false, looks: true, col: true, kept: "A column is made here: the cells of the data source stay as they are.", why: "A column is made here, so the cells stay as they are. To change them, press Save or Cancel, then Edit.", by: "" };
  // `TABKEPT`: its sheet is no plain table (PORTAL.sheetface `apart`), so the table the app reads out of it stands there; the look of the file's own columns is then not changed
  var TABKEPT = Object.assign({}, COLKEPT, { table: true, kept: "Its table as the app reads it. A column is made here: the sheet itself stays as it is." });
  function calcIn(id, ask) { TDY_ASK = Object.assign({ id: id, tool: "" }, ask); COLWAY = id; editIn(id); }
  // { t, why }: a column's name as it is kept, or why it cannot be given (step OE1)
  function colName(F, slot, w) { var s = SH.api.sheet(), l = [], c; for (c = 0; c < PORTAL.cells.cols(s); c++) l.push({ key: F.key(PORTAL.cells.colId(s, c)), label: String(PORTAL.cells.shows(s, 0, c)) }); return PORTAL.sources.naming(l, F.key(slot), w); }
  PORTAL.shell.pages.calculate = function (id, name, key) { calcIn(id, key ? { key: key, name: name } : { add: 1, name: name }); };      // Add a column, Calculate; `key`: a column of one's own made another way, given a formula in its place
  function calcNew(id) {      // the column put in at the end, as + Column does it, which opens the card; a name typed in the window before goes on it
    var c = PORTAL.cells.cols(SH.api.sheet()), name = SH.asked, b = root.getElementById("ds-fig-grid-col"); SH.asked = null; if (!b) return; b.click(); if (PORTAL.cells.cols(SH.api.sheet()) === c) return;
    if (name && !colName(shown.F, PORTAL.cells.colId(SH.api.sheet(), c), name).why) SH.api.act({ k: "put", at: [0, c], t: name, name: 1 }); if (!fcOn()) EDSAID.formula("=");
  }
  // the filters the view stood in, in the Edit of a source whose cells are typed in (point F240): there a filter is the sheet's own, so each is put on it before it opens, no step of Undo, taken off by its chip; what
  // is still as the view had it is lifted again as the sheet is saved (`viewLifted`): it was the reader's alone. `at.first`: the sheet without them, which what is typed is kept from. `LEFT`: a source with changes not saved, which bring their own
  var LEFT = "";
  function viewFilters(at, desc, l) {
    var X = PORTAL.cells, F = at.F, s = desc.sheet, s0 = X.follow(s), put = [], left = {}; Object.keys(l).forEach(function (k) {
      if (F.start[k] && JSON.stringify(F.start[k]) === JSON.stringify(l[k])) return; var g = F.asSheet(+k, l[k]), c = F.place(s, +k), a, to; if (g) left[k] = g; a = g && { k: "filter", c: c, head: 1, f: Object.assign({}, g, { c: c }) }; if (!a || c < 0 || X.why(s, a)) return; to = X.act(s, a); if (to !== s) { s = to; put.push(+k); delete left[k]; }
    });
    if (put.length) { at.first = s0; at.lent = {}; put.forEach(function (k) { at.lent[k] = filterAt(F, s, k); }); desc.sheet = s; } at.left = Object.assign({}, left); return left;
  }
  function filterAt(F, s, slot) { var c = F.place(s, slot), f = (PORTAL.cells.values(s).fl || []).filter(function (x) { return x.c === c; })[0]; return f ? JSON.stringify(Object.assign({}, f, { c: 0 })) : ""; }
  function viewLifted(at, s) {
    var ks = Object.keys(at.lent || {}), did = PORTAL.cells.steps(s).slice(ks.length);      // (one the reader ticked there again is the sheet's own, though it reads the same)
    ks.forEach(function (k) { var c0 = at.F.place(s, +k); if (at.lent[k] && filterAt(at.F, s, +k) === at.lent[k] && !did.some(function (q) { return q.a.k === "filter" && q.a.f && q.a.c === c0; })) s = PORTAL.cells.act(s, { k: "filter", c: c0, f: null }); }); return s;
  }
  // (step FL2, D41) one taken off in Edit is off in the view too once the sheet is saved, since the view's filters are there after a reload; a Cancel gives the view back as it stood
  function viewOff() {
    var at = shown, s, on; if (!VIEW0 || VIEW0.id !== at.id || !at.ed) return; s = at.api.doc(); on = at.api.state.filters;
    VIEW0.st.filters = VIEW0.st.filters.filter(function (x) { var k = at.F.slot(x[0]); return (at.lent || {})[k] ? filterAt(at.F, s, k) !== "" : !(at.left || {})[k] || !!on[k]; });
  }
  function editIn(id) { if (DRAFT === id) COLWAY = id; DRAFT = ""; VIEW0 = shown && shown.id === id && shown.api && !shown.ed ? { id: id, st: keepAs(shown).st } : null; SH.way = CARD.key && CARD.id === id ? "col" : "cells"; typing = id; told = null; var top = function (id) { var e = root.getElementById(id); return e ? e.getBoundingClientRect().top - box.getBoundingClientRect().top : 0; }, was = top("ds-grid"), less; draw("edit"); less = was - top("ds-edit");
    if (was && less > 0) root.getElementById("ds-edit").style.marginTop = less + "px"; }      // (step ER1) fewer tools may take fewer lines: their room stays, so the sheet does
  // ---- what is typed is kept on this device until it is saved (step SV1; the one keeping is PORTAL.unsaved.keeper, a sheet's part of it the acts since it was opened): Save and Cancel clear it. As the
  // source is opened again one line says so, with Go on and Let them go; Edit pressed goes on too, so nothing is written over. A sheet started empty is kept the same, each under its own id, with its name
  // (`fresh` of its head): the next Start empty and the list Data sources say so (PORTAL.shell.pages.fresh.left)
  var UNS = null, GOING = "", COMING = "Bringing your changes back\u2026", SEEKS = "Looking for changes you have not saved\u2026";      // `GOING`: Go on was pressed for it, so what is kept is known to be on its way
  // looks not saved, laid on the source as it stands now (step OE1): by the columns' keys, as those that are kept are, so a newer file taken meanwhile wears them too, and the names given with them; what a column
  // that has gone wore goes with it. `l` { look, names } as `looksOf` reads them off a sheet
  function looksLaid(l, raw, faceOf, KEPT) {
    var X = PORTAL.cells, F = faceOf(Object.assign({}, raw, { look: l.look }), null), k = F.look(), s = F.sheet(k, true), N = l.names || {}; if (k.hold && !X.values(s).fzc) s = X.act(s, { k: "set", v: { fzc: 1 } });
    s = X.looks(s, KEPT.why); Object.keys(N).forEach(function (key) { var slot = F.slot(key), c = slot < 0 ? -1 : F.place(s, slot); if (c >= 0) s = X.act(s, { k: "put", at: [0, c], t: N[key], name: 1 }); }); s = X.perNoted(s, function (x) { var c = F.col(x), k = c < 0 ? "" : F.cols[c].key, on = S.perMade({ look: l.look }, k); return !k || on === S.perMade(raw, k) ? undefined : on ? 1 : 0; }); return Array.isArray(l.cols) && l.cols.length ? F.regrown(s, l.cols) : s;
  }
  // `cols`: the columns made or changed there (F.grown); in the order the sheet shows them they are put back at their places
  function looksOf(F, raw, s) { var l = { k: "looks", look: F.kept(s).look(raw), names: F.named(s) }, c = F.grown(s); if (c.length) l.cols = c; return l; }
  function unsStart(id, api, rec, E) {
    unsAway(); var kept = !!shown.kept, face = shown, s0 = shown.first || PORTAL.cells.follow(api.doc()), lent = shown.first ? PORTAL.cells.steps(api.doc()).length : 0, R = null, wrote = "", first = null, was1 = null, stood = null, bar = null, el = api.el, tab = rec.fresh ? PORTAL.shell.pages.fresh.tab(id) : null, U = UNS = PORTAL.unsaved.keeper({ id: id, base: kept ? (shown.kept.table ? "look.table" : "look.") : PORTAL.unsaved.mark(s0), held: function () { return SAVING; }, full: function (on) { var l = root.getElementById("ds-noroom"); if (l) l.remove(); if (on && UNS === U) newLine("ds-noroom", ["This browser has no room to keep what is not saved: press Save."], [], -1); }, more: function () { var at = { cur: api.chosen().cur }, d = FX && SH.api === api && FX.inp.matches(":focus") ? fxCur() : null; if (d && FX.inp.value !== d.text) at.bar = { at: [d.r, d.c], t: FX.inp.value }; if (face.lent && !kept) at.lent = face.lent; if (!rec.fresh) return at; var m = Object.assign(at, { fresh: 1, name: U.name, asked: NEW && NEW.asked ? 1 : 0 }); if (tab) m.tab = tab; return m; },
      take: kept ? function (parts) {      // the looks as they stand, one value written anew, never the acts that made them: they are of the columns, not of the rows there were
        var s = api.doc(), l, t; if ((s === was1 && (parts.length || !wrote)) || (s === s0 && !parts.length)) return null; was1 = s; l = looksOf(face.F, face.raw, s); t = JSON.stringify(l); if (first === null) first = JSON.stringify(looksOf(face.F, face.raw, s0));
        if (t === first) { wrote = ""; return parts.length ? { keep: 0, acts: [] } : null; } if (parts.length && t === wrote) return null; wrote = t; return { keep: 0, acts: [l] };
      } : function (parts) { var l = PORTAL.cells.steps(api.doc()); return PORTAL.unsaved.part(parts, l.length <= lent ? [] : l); }      /* the view's filters alone are no change */, redo: function (parts) { if (!kept) return (R = PORTAL.unsaved.replay(parts, s0)); var l = parts[parts.length - 1][0], s = l && l.k === "looks" ? face.laid(l) : s0; wrote = JSON.stringify(l); return (R = { more: function () { return true; }, parts: parts.map(function () { return {}; }), sheet: function () { return s; }, trail: [] }); } });
    U.name = rec.name; U.back(function (on, head) { if (on) { if (head.lent && !kept) face.lent = head.lent; stood = Array.isArray(head.cur) ? head.cur : null; bar = head.bar || null; el.setAttribute("inert", ""); E.msg.textContent = COMING; if (NEW && head.asked) NEW.asked = true; return; } el.removeAttribute("inert"); }).then(function (r) {
      if (UNS !== U) return; if (r === "other") unsUnfit(id);
      if (r === "back") { var since = PORTAL.cells.steps(api.doc()), to = R.sheet(), tr = R.trail, R1; if (since.length) { R1 = PORTAL.unsaved.replay([PORTAL.unsaved.part([], since).acts], to); while (!R1.more(1000)); to = R1.sheet(); tr = tr.concat(R1.trail); stood = null; }      // typed while the store was still asked: on top of what it had
        if (bar && Array.isArray(bar.at)) { var bw = to; to = PORTAL.cells.act(to, { k: "put", at: bar.at, t: String(bar.t) }); if (to !== bw) tr = tr.concat([{ s: bw, at: bar.at }]); }      // a word that stood in the formula bar, not entered yet
        if (to !== s0) { api.became(to, kept && !tr.length ? undefined : tr); if (stood) api.choose(stood[0], stood[1]); } E.msg.textContent = to === s0 ? "" : "Your changes are back. Save keeps them."; api.stand(true); } else { if (E.msg.textContent === COMING || E.msg.textContent === SEEKS) E.msg.textContent = ""; if (rec.fresh) unsNew(id); }
      if (U.then) U.then();
    });
    if (GOING === id) E.msg.textContent = COMING; else setTimeout(function () { if (UNS === U && U.busy() && !E.msg.textContent) E.msg.textContent = SEEKS; }, 400); GOING = "";
  }
  function unsAway() { if (UNS) UNS.now(); unsOver(false); }      // its page is left, or another sheet opens in its place
  function unsOver(drop) { var U = UNS; UNS = null; if (U) U.over(drop); }
  function unsLook(id) {      // asked as the source's page shows, read: one small value
    var I = PORTAL.ingest && PORTAL.ingest.unsaved, B, base = function () { return B || (B = unsMark(id)); }; if (!I) return; unsUnfit(id); I.head(id, base).then(function (hd) {
      if (!hd) { if (LEFT === id) LEFT = ""; unsNew(id, id); return; }      // none of its own: an empty tab of it left unsaved (step MS1a)
      if (!shown || shown.id !== id || shown.ed || !shown.api.el.isConnected) return;
      // of another table than the one that stands now (a newer file came): said at once, never first after Go on (step SV1)
      if (hd.base && !hd.fresh && !/^look\./.test(hd.base) && hd.base !== PORTAL.unsaved.mark(shown.F.sheet(LK.look, true))) { I.aside(id).then(function () { if (shown && shown.id === id) unsUnfit(id); }); return; }
      var can = PORTAL.shell.pages.editable(id), col = /^look\./.test(hd.base), on = !!can && (col ? can.ok || !!can.looks : !!can.ok); LEFT = on ? id : ""; if (col && can && (can.ok || hd.base === "look.table")) DRAFT = id;      // looks of a source whose data is kept (step OE1) go on while it is, what was typed in its cells while they can be typed in
       newLine("ds-unsaved", ["You have changes that are not saved, from", " " + PORTAL.unsaved.since(hd) + "."].concat(on ? [] : [" ", can && can.why || ""]), [on ? "Go on" : "Copy them", "Let them go"], -1, function (i) { if (on && !i) { GOING = id; editIn(id); return; } if (!i) { I.get(id, base).then(unsCopy); return; } DRAFT = LEFT = ""; I.drop(id).then(function () { if (shown && shown.id === id && !shown.ed) unsLook(id); }); root.getElementById("ds-unsaved").remove(); });      // (what another window left of it, closed since, is asked about next)
      if (hd.lost) newLine("ds-lost", ["This browser had no room for the last thing you typed: it was not kept."], [], -1);
    });
  }
  function unsMark(id) { var can = PORTAL.shell.pages.editable(id); return can && !can.ok && can.looks ? "look." : PORTAL.unsaved.mark(shown.F.sheet(LK.look, true)); }      // what is kept of it is known by, as it stands: looks alone while its data is kept, which fit whatever rows it has (step OE1)
  function unsUnfit(id) {      // what was typed in it before it was another one (a newer file, a save elsewhere): shown in short, and kept until it is let go
    var I = PORTAL.ingest.unsaved; I.heads().then(function (l) { l = l.filter(function (q) { return !q.live && q.id.indexOf(id + "~") === 0; }); if (!l.length || !shown || shown.id !== id) return null; var b = unsMark(id), x = l.filter(function (q) { return q.head.base !== b; })[0]; return x ? I.get(x.id).then(function (k) { return k && [x.id, PORTAL.unsaved.typed(k.parts, 8), k]; }) : null; }).then(function (x) {
      if (!x || !shown || shown.id !== id || !shown.api.el.isConnected) return; var W = x[1].words.map(function (t) { return t.length > 30 ? t.slice(0, 29) + "\u2026" : t; });
      // the very table as it was typed in, but something draws on it now (step OE1): that is what is said, and the words can be taken along
      var can = PORTAL.shell.pages.editable(id); if (can && !can.ok && can.looks && x[2].head.base === PORTAL.unsaved.mark(shown.F.sheet(LK.look, true))) {
        newLine("ds-unfit", [can.by + " draws on it now, so its data is kept. These words can be copied:", { own: " " + W.join(" \u00b7 ") + (x[1].more ? " \u2026" : "") }], ["Copy them", "Let them go"], -1, function (i) { if (!i) { unsCopy(x[2]); return; } I.drop(x[0]).then(function () { var e = root.getElementById("ds-unfit"); if (e) e.remove(); unsUnfit(id); }); }); return;
      }
      newLine("ds-unfit", !W.length ? ["This data source was changed since. What was changed before does not fit it any more."] : ["This data source was changed since. What you typed before does not fit it any more:", { own: " " + W.join(" \u00b7 ") + (x[1].more ? " \u2026" : "") }], ["Let it go"], -1, function () { I.drop(x[0]).then(function () { var e = root.getElementById("ds-unfit"); if (e) e.remove(); unsUnfit(id); }); });
    });
  }
  function unsCopy(k) { navigator.clipboard.writeText(PORTAL.unsaved.typed(k.parts, 1e6).words.reverse().join("\n")).then(function () { sheetSay("Copied: paste it here or into any spreadsheet program."); }, function () { sheetSay("This browser did not let the page copy: press Ctrl+C."); }); }      // what was typed, in the order it was
  function unsNew(id, src) {      // (`src`: on a data source's own page, its new tabs alone) a sheet started empty while another one was left unsaved: gone on with there, or let go; what is typed here meanwhile is kept on its own
    var F = PORTAL.shell.pages.fresh; F.left(id, src).then(function (x) {
      if (!x || (src ? shown && shown.ed : !NEW || NEW.id !== id) || !shown || shown.id !== id) return; newLine("ds-unsaved", ["A new sheet that is not saved, from", " " + PORTAL.unsaved.since(x.head) + "."], ["Go on", "Let it go"], -1, function (i) { if (!i) { F.again(x); return; } F.drop(x.id).then(function () { unsNew(id, src); }); root.getElementById("ds-unsaved").remove(); });
    });
  }

  // Ctrl+S (Cmd+S) saves as the button does: what a field over the sheet holds goes into its cell first. Where nothing is edited it does nothing: the browser's own window to save the page never opens over a data source
  document.addEventListener("keydown", function (e) {
    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || String(e.key).toLowerCase() !== "s" || !idNow() || !shown) return; e.preventDefault(); if (!typing || !shown.ed) return; var b = root.getElementById("ds-fig-save"), a = root.activeElement; if (!b || b.disabled || SAVING) return; if (a && a.blur) a.blur(); b.click();
  }, true);
  // Ctrl+Z and Ctrl+Y while the cells are changed (step MN1): wherever the last press was (the page, its title, a tab, a tile of the panel), the step is the sheet's own, never the browser's, which would
  // put half a word back into a cell. A field with words typed in it since it was entered keeps its own; as it stood, the step is the sheet's
  var FIELD = null; [document, root].forEach(function (d) { d.addEventListener("focusin", function (e) { var t = e.composedPath()[0]; FIELD = { t: t, v: t.value }; }, true); });
  document.addEventListener("keydown", function (e) {
    var k = String(e.key).toLowerCase(), t = e.composedPath()[0]; if (!(e.ctrlKey || e.metaKey) || e.altKey || (k !== "z" && k !== "y") || e.defaultPrevented || !typing || !shown || !shown.ed || !SH.api || SAVING || document.querySelector(".pz-back, .pz-card")) return;
    if (t && (t.isContentEditable || (/^(input|textarea)$/i.test(t.tagName || "") && !/^(checkbox|radio|range|color|button)$/.test(t.type) && !(FIELD && FIELD.t === t && FIELD.v === t.value)))) return;
    e.preventDefault(); if (k === "y" || e.shiftKey) SH.api.redo(); else SH.api.undo(); fxPaint(); if (t === (FX && FX.inp)) { FX.inp.value = fxCur().text; FIELD = { t: t, v: t.value }; fxMirror(); }
  });
  function editOut() { unsOver(!(UNS && UNS.busy()));      // (Cancel while the words kept before are still on their way: they stay kept, nobody saw them)
    var id = typing; typing = ""; COLWAY = ""; SH.asked = null; if (NEW && NEW.id === id && !NEW.kept) { NEW = null; PORTAL.shell.pages.fresh.cancel(id); return; } draw("back"); }
  // ---- a data source started empty (step NE1; the owner, 23 December 2026: "it goes into a data source with empty cells ... the user can paste there, or the user can manually input"):
  // the same page and the same sheet with Edit on from the start, its name a field in the title's place until it is saved; Cancel leaves nothing. `NEW`, for the visit: { id, asked: whether what
  // its first row is was said and answered, kept: it is saved, out: the rows its reading left out }. One small line over the sheet says "The first row is the column names", Yes in force: after
  // the first paste, else once its typed cells are saved; No puts usual names over the rows (PORTAL.sheetface.unnamed) and keeps the first as data, before the save in the sheet, after it by a save of its own
  var NEW = null;
  function newName(rec) {
    var f = h("input", { type: "text", id: "ds-name", cls: "pn-in ds-new", maxlength: "60", translate: "no", autocomplete: "off", spellcheck: "false", "aria-label": "Name of the data source", title: "Name of the data source" }); f.value = rec.name;
    return PORTAL.inplace.field(f, { max: 60, keep: function (v) { var on = PORTAL.shell.pages.fresh.call(rec.id, v); if (UNS && on !== false) { UNS.name = v; UNS.soon(); } return on; }, empty: function () { PORTAL.shell.say(PORTAL.inplace.needs(rec.name)); } });
  }
  // a saved one's name: a double click on the title turns it into the same field (read, never while cells are typed in)
  function titleIn(id, name) {
    var t = h("span", { text: name, title: PORTAL.shell.lang.t("Double-click to rename") }), said = "";
    t.addEventListener("dblclick", function (e) { e.preventDefault(); said = ""; PORTAL.inplace.edit(t, { was: name, max: 60, cls: "pn-in ds-new", id: "ds-name", label: "Name of the data source",
      keep: function (v) { said = PORTAL.shell.pages.title(id, v); if (said) return false; t.textContent = name = v; return true; }, empty: function () { said = PORTAL.inplace.needs(name); }, done: function () { if (said) PORTAL.shell.say(said); } }); });
    return t;
  }
  function newLine(id, text, opts, on, pick) {      // one small line over the sheet: words, and a choice of two beside them
    var old = root.getElementById(id), at = shown && shown.api && shown.api.el; if (old) old.remove(); if (!at || !at.parentNode) return;
    at.parentNode.insertBefore(h("div", { cls: "ds-ask", id: id }, [h("p", {}, text.map(function (t) { return t.own ? h("span", { text: t.own, translate: "no" }) : h("span", { text: t }); })), !opts.length ? null : h("div", { cls: "seg", role: "group", "aria-label": text.map(function (t) { return t.own || t; }).join("") }, opts.map(function (t, i) { var b = h("button", { type: "button", cls: "seg-b" + (i === on ? " on" : ""), "aria-pressed": String(i === on), text: t }); b.addEventListener("click", function () { pick(i); }); return b; }))]), at);
  }
  function newAsk() {
    if (!NEW || NEW.asked || !shown || shown.id !== NEW.id) return;
    newLine("ds-first", ["The first row is the column names"], ["Yes", "No"], 0, function (no) {
      NEW.asked = true; root.getElementById("ds-first").remove(); if (!no) { if (shown.ed) shown.api.stand(); return; }
      var word = PORTAL.shell.lang.t("Column"), P = PORTAL.shell.pages; if (shown.ed) { shown.api.act(PORTAL.sheetface.unnamed(shown.api.sheet(), word)); shown.api.stand(); return; }
      var s0 = P.cellsOf(NEW.id); newAgain(PORTAL.sheetface.unnamed(s0, word).reduce(function (s, a) { return PORTAL.cells.act(s, a); }, s0), null, 0);
    });
  }
  function newOut() {      // the title and total rows its reading left out, and whether to count them, as the window of a file says it
    if (!NEW || !NEW.out || !shown || shown.ed || shown.id !== NEW.id) return; var t = PORTAL.shell.pages.fresh.out(NEW.out); if (!t.length) return;
    newLine("ds-left", t, ["Leave them out", "Count them"], NEW.out.counted ? 1 : 0, function (i) { if (!!i !== !!NEW.out.counted) newAgain(PORTAL.shell.pages.cellsOf(NEW.id), !!i); });
  }
  // two lines of its file may hold the names of the columns and no window asked it (step HF3): one line over the sheet says what each gives, the one in force lit; a press reads its own words by that line. The same line asks
  // it of a newer file that waits in the source's folder or drive, whose own rows stay until then. Asked until it is answered; in the visit it was answered in it stays, so the other can be pressed again
  var LINED = "";
  function namesAsk(id) {
    var N = PORTAL.shell.pages.names(id), q = N && N.q; if (LINED !== id) LINED = ""; if (!q || (N.done && !LINED)) return;
    newLine("ds-names", (N.waits ? ["A newer file waits: " + N.waits + ".", " "] : []).concat(["Which line holds the names of the columns?"], N.lines.reduce(function (l, x) { return l.concat([" ", x.said + "."]); }, [])), N.lines.map(function (x) { return (x.row ? "Row " : "Line ") + x.line; }), N.lines.map(function (x) { return x.at; }).indexOf(q.at), function (i) {
      LINED = id; Array.prototype.forEach.call(box.querySelectorAll(".ds-ask button"), function (b) { b.disabled = true; }); PORTAL.shell.pages.namesAt(id, N.lines[i].at).then(function () { draw(true); }, function () { draw(true); }); });
  }
  // a sheet that holds several tables (step R-Read-1, D88): one line over it says which table the charts count, the one in force lit; a press counts the other, and a press more the first again. Where the sheet may be one table all
  // the same it is asked until it is said to be one, in that visit it stays
  var TABLED = "";
  function tablesAsk(id) {
    var N = PORTAL.shell.pages.tables(id); if (TABLED !== id) TABLED = ""; if (!N || (N.done && !TABLED)) return;
    newLine("ds-tables", ["Which table do the charts count?"].concat(N.rows.reduce(function (l, x) { return x.said ? l.concat([" ", x.said + "."]) : l; }, [])), N.rows.map(function (x) { return x.name; }), N.rows.map(function (x) { return x.at; }).indexOf(N.at), function (i) {
      TABLED = id; Array.prototype.forEach.call(box.querySelectorAll(".ds-ask button"), function (b) { b.disabled = true; }); PORTAL.shell.pages.tableAt(id, N.rows[i].at).then(function () { draw(true); }, function () { draw(true); }); });
  }
  // a row of the data that holds a total of the rows over it (step R-Twice, F498): said in one line, with the press that puts the total into the Total row and the one that sends the line away for good; until then
  // nothing is changed. Where the cells are kept as they are the press says why it cannot act. It stands in Edit too, its buttons greyed until the Save, so the sheet stands where it stood (9423)
  function addsAsk(id, edit) {
    var P = PORTAL.shell.pages, l = shown.F.adds ? shown.F.adds() : [], raw = shown.raw || {}, n = l.length, can = edit ? { ok: false, why: IN_EDIT } : P.editable(id), own = l.some(function (x) { return x.own; }), nos; if (!n || n <= ((raw.source || {}).named || 0)) return; nos = l.slice(0, 6).map(function (x) { return x.r + 1; }).join(", ") + (n > 6 ? " \u2026" : "");
    newLine("ds-adds", [n === 1 ? "Row " + nos + " holds a total of the rows over it and is counted as a row itself." : n + " rows hold a total of the rows over them and are counted as rows themselves: " + nos + "."], [own ? "Make it the Total row" : "Leave it out", "Leave it as it is"], -1, function (i) {
      if (i && !edit) { P.adds.left(id, n).then(function () { var e = root.getElementById("ds-adds"); if (e) e.remove(); }); return; } if (!can.ok) { PORTAL.shell.say(can.why); return; }
      Array.prototype.forEach.call(box.querySelectorAll("#ds-adds button"), function (b) { b.disabled = true; }); P.adds.done(id, shown.kindOf).then(null, function (e) { told = [(e && e.message) || "The figures could not be read."]; draw(true); });
    }); if (!can.ok) Array.prototype.forEach.call(root.querySelectorAll("#ds-adds button"), function (b, i) { if (i && !edit) return; b.setAttribute("aria-disabled", "true"); b.title = can.why; });
  }
  function newAgain(sheet, count, head) {      // read again as it is answered after the first save
    var id = NEW.id, P = PORTAL.shell.pages, o = count == null ? {} : { count: count }; if (head != null) o.head = head;      // the names just put over the rows are the headings (step SV1)
     Array.prototype.forEach.call(box.querySelectorAll(".ds-ask button"), function (b) { b.disabled = true; }); SAVING = true;
    P.retype(id, null, sheet, o).then(function (r) { SAVING = false; if (NEW && NEW.id === id) NEW.out = r.notes.out; told = P.fresh.read(r.notes); draw(true); }, function (e) { SAVING = false; told = [(e && e.message) || "The figures could not be read."]; draw(true); });
  }
  // the way out of a sheet whose data is not changed here, beside its reason (step OE1; the owner: "A user can always copy a data source"): the act that exists; a look not yet kept is never let go by the way
  function copyOut(id) {
    var b = h("button", { type: "button", cls: "ds-out", id: "ds-out", text: "Copy this data source" }); b.addEventListener("mousedown", function (e) { e.preventDefault(); });
    b.addEventListener("click", function () { if (SH.api && SH.api.can().undo) sheetSay(IN_EDIT); else PORTAL.shell.pages.copy(id); }); return b;
  }
  // where the sheet stands, by its rows and its columns' keys, so that it is found again in the other mode and after a save
  function placeOf(at) { var p = at.api.place(); p.at = [p.at[0], at.F.key(p.at[1])]; if (p.whole) p.whole = p.whole.map(at.F.key); return p; }
  function placeIn(F, p) { return p ? Object.assign({}, p, { at: [p.at[0], F.slot(p.at[1])], whole: p.whole && p.whole.map(F.slot) }) : null; }
  var want = "", backTo = null;      // reached from a dashboard chart's "Edit the figures in Data Factory" (step DA4h): its sheet to open, the way back, for the visit
  // `keep` (step DA3p2c: the page drawn again in place after a save): the grid stands where it was scrolled, with its search, its sort
  // and its filters, each by its column's key (a grouping's values by their names); a column that is gone, or no longer text, a figure or a
  // month as it was, lets its go
  function draw(keep) {
    if (NEW && NEW.id !== idNow()) NEW = null;
    var id = idNow(), P = PORTAL.shell.pages, rec = id && P && P.source ? P.source(id) : null, d = rec ? P.data(id) : null;
    // coming out of Edit (`keep` "back") the reader's own order stands as it was before it, and the same row where it stood on the screen
    var here = shown && shown.id === id && shown.api && shown.api.el.isConnected ? shown : null, was = keep === true && here && !here.ed ? keepAs(here) : keep === "back" && VIEW0 && VIEW0.id === id ? { st: VIEW0.st, at: null } : null, at0 = here && keep ? placeOf(here) : null; if (was) was.at = at0; if (keep === "back") VIEW0 = null;
    box.textContent = "";
    var ask = P && P.asked ? P.asked(id) : null; if (ask) { want = ask.edit ? id : ""; backTo = ask.back ? { id: id, name: ask.back.name, hash: ask.back.hash } : null; told = null; }
    if (backTo && backTo.id !== id) backTo = null;
    if (PORTAL.smallChart && PORTAL.smallChart.heading) PORTAL.smallChart.heading(box);      // the headings wear the theme's Header option, in the view and in Edit alike (step TE2c)
    if (typing !== id) typing = "";
    // whether its cells can be changed as a sheet, and why not (step DA4c1): the shell's one answer, PORTAL.shell.pages.editable
    var can = rec && d && P.can() && P.editable ? P.editable(id) : null, opens = !!can && (can.ok || !!can.looks), KEPT = !opens ? null : !can.ok ? can : COLWAY === id ? COLKEPT : null; if (!opens) typing = ""; else if (want === id) { typing = id; want = ""; }      // a dashboard chart's own Edit the figures leads here with the sheet open (step DA4h)
    if (rec && rec.fresh && can && can.ok) { typing = id; NEW = NEW || { id: id, asked: false, kept: false, out: null }; }
    if (!typing) QBH = {};
    if (!rec || !d) { box.appendChild(h("div", { cls: "empty", text: "This page is not in this browser. Pages made from a file are kept in the browser they were made in." })); return; }
    var TBS = P.tabs ? P.tabs.row(id) : null, TBN = TBS && TBS.list.length > 1 ? TBS.name : "";      // the source's tabs (step MS1a): its title is the source's own name (`TBN`), the tab in hand stands lit at the foot of the sheet
    // where it is used: the line under the page's title
    var used = h("small", { cls: "ds-used" }, [h("span", { text: "Used on " })].concat(rec.used.map(function (p, i) { var a = h("a", { cls: "ds-pg", href: "#" + p.key, "data-page": p.key, translate: "no", text: p.name });
      return i ? [document.createTextNode(", "), a] : [a]; })
      .reduce(function (x, y) { return x.concat(y); }, [])).concat(rec.also ? [rec.used.length ? document.createTextNode(" · ") : null, h("span", { cls: "ds-also", text: rec.also })] : []));
    // the columns' tools, as a dashboard's are (icon tiles, the words on hover and as the name: observation 304), where the reader may change pages
    var tool = function (idn, text, paths, fn) { var b = h("button", { cls: "btn sh-tool ico", type: "button", id: idn, title: text, "aria-label": text }, [typeof paths === "string" ? PORTAL.icons.node({ name: paths, weight: 1.9 }) : icon(paths), h("span", { text: text })]), s = b.firstChild;
      [["width", 18], ["height", 18], ["fill", "none"], ["stroke", "currentColor"], ["stroke-width", 2], ["stroke-linecap", "round"], ["stroke-linejoin", "round"]].forEach(function (a) { s.setAttribute(a[0], a[1]); });      // drawn as a dashboard's tools are
      b.addEventListener("click", fn); return b; };
    // the file's acts (step DA3c2): Folder always in its place where a folder can be watched for this source, greyed with its reason where
    // this browser cannot (a tap says it too); Drive beside it where a drive is set up, or, greyed, where no folder can be watched
    var CO = PORTAL.core, WF = PORTAL.shell.watch, okW = !!(WF && WF.can(id)), wf = okW ? WF.of(id) : null, wy = okW && WF.ways ? WF.ways("data") : { fold: {}, drive: {} };
    // while the cells are typed in (step DA3c3) the other tools stand away, as the search and the filters do, so nothing typed is lost by a
    // stray click; Edit the figures stays, pressed
    // Edit the data (step DA4c1: the plain way in, icon and words, first among the tools; the id is DA3c3's): on every source whose
    // cells can be changed; where they cannot and there is a reason (in use) it stands greyed and says it. It is the house's pencil
    // alone (step ER1; the owner: "remove the word 'edit.' The pencil icon is clear"); its name and its hover say Edit the data
    var figs = opens ? tool("ds-figures", "Edit the data", "pencil", function () {
      if (typing !== id && P.state && P.state(id)) { P.load(id).then(function () { if (idNow() === id && !P.state(id)) editIn(id); }); return; }
      if (typing === id) editOut(); else editIn(id); }) : null;
    if (typing && figs) { figs.setAttribute("aria-pressed", "true"); figs.classList.add("on"); }
    // while the cells are typed in, what takes a change back, lets it go and keeps it stands just left of Edit (step ER1), in the tools' own form; Save, the one that carries, in the brand colour
    var EK = typing ? editKeys(!!rec.file, tool, !!KEPT) : null;
    var may = P.can();
    // Download (step DA4g1): the one Download window with this source's two kinds of file; it reads and changes nothing, so it stands
    // also where the reader may not change pages
    var none = rec.none ? h("small", { cls: "ds-used", id: "ds-none" }, [h("span", { text: rec.none })].concat(rec.also ? [document.createTextNode(" · "), h("span", { cls: "ds-also", text: rec.also })] : [])) : null;
    var old = d && PORTAL.sources.rowsOld(d) ? h("small", { cls: "ds-used", id: "ds-rows-old" }, [h("span", { text: "Its row numbers may differ from the file's. Upload the file again to put them right." })]) : d && PORTAL.sources.namesOld(d) ? h("small", { cls: "ds-used", id: "ds-names-old" }, [h("span", { text: "Its names of months and days may differ from the file's. Upload the file again to put them right." })]) : null;
    // Copy… (step DA4i; the owner's D-17): a copy of a source of the reader's own, standing on its own; a typed one at once, a file's asks once
    var cp = P.can() && P.copy ? tool("ds-copy", "Copy\u2026", ["M9 9h11v11H9z", "M5 15H4V4h11v1"], function () { P.copy(id); }) : null;
    var dl = P.download && P.sheet ? tool("ds-download", "Download", ["M12 4v11M7 10l5 5 5-5M5 20h14"], function () { if (P.state && P.state(id)) { P.load(id).then(function () { if (!P.state(id)) download(id); }); return; } download(id); }) : null;
    // About (step DH1): the facts of the source, a card of the one side panel, just left of Edit
    var about = tool("ds-about", "About", "info", function () { if (ABT.id === id) { cardShut(); return; } cardShut(); ABT.id = id; abtPaint(rec); }); about.setAttribute("aria-pressed", ABT.id === id ? "true" : "false");
    var tools = !may && !typing ? h("span", { cls: "sm-acts ds-tools", id: "ds-tools" }, [about, figs, dl]) : h("span", { cls: "sm-acts ds-tools", id: "ds-tools" }, typing ? [EK.qb, EK.dv, EK.un, EK.re, EK.no, EK.ok, figs] : [
      about, figs,
      CO.allowed("up", "data") ? tool("ds-newer", "Upload", ["M12 20V9M7 13l5-5 5 5M5 4h14"], function () { P.refresh(id); }) : null,
      !okW ? null : wf ? (CO.allowed(wf.via ? "drive" : "fold", "data") ? tool("ds-watch", (wf.via ? "Following " : "Watching ") + wf.folder, ["M3 7h6l2 2h10v10H3zM12 12v4M10 14h4"], function (e) { WF.menu(id, e.currentTarget); }) : null)
        : CO.allowed("fold", "data") ? grey(tool("ds-watch", "Folder", ["M3 7h6l2 2h10v10H3z"], function () { WF.start(id); }), wy.fold) : null,
      okW && !wf && CO.allowed("drive", "data") && wy.drive.show && PORTAL.shell.drive ? grey(tool("ds-drive", "Drive", ["M7 18a5 5 0 0 1-.6-10A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z"], function () { PORTAL.shell.drive.start(id); }), wy.drive) : null,
      dl, cp,
      P.can() && P.versions ? tool("ds-versions", "Earlier versions", ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "M12 7v5l3 2"], function () { P.versions(id); }) : null,
      tool("ds-column", "Add a column", ["M5 4h6v16H5z", "M15 12h6", "M18 9v6"], function () { P.column(id); }),
      tool("ds-link", "Join with another data source", ["M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1", "M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"], function () { P.link(id); }),
      P.kinds ? tool("ds-kinds", "Column kinds", ["M4 6h4", "M4 12h4", "M4 18h4", "M12 6h8", "M12 12h8", "M12 18h8"], function () { P.kinds(id, null, totPut); }) : null,
      P.rename ? tool("ds-rename", "Rename a column", ["M5 7h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2z", "M7.5 10v4", "M11 12h6"], function () { P.rename(id); }) : null]);      // a small field with its caret and a word: a name is typed (step DA4c1; the pencil read as "edit" beside Edit the data)
    if (backTo) box.appendChild(h("p", { cls: "ds-back", id: "ds-back" }, [h("a", { cls: "ds-pg", href: backTo.hash }, [h("span", { text: "Back to" }), " ", h("span", { translate: "no", text: backTo.name })])]));
    // a dashboard's own title row (.xp-titlerow): the page's title (.pg-t; the bar leaves the name out: `bar-data`), the line under it, the tools
    box.appendChild(h("div", { cls: "ds-head xp-titlerow" }, [h("div", { cls: "ds-name" }, [rec.fresh && !TBN ? h("h2", { cls: "pg-t", id: "ds-title" }, [newName(rec)]) : h("h2", { cls: "pg-t", id: "ds-title", translate: "no" }, [typing || !P.can() ? TBN || rec.name : titleIn(id, TBN || rec.name)]), none || (rec.used.length || rec.also ? used : null), old]), tools && toolsFirst(tools)]));
    if (tools && !typing) toolsLine(tools, tool);
    // a column whose words a change of kind wrote as 0 before step HF4 (PORTAL.sources.zeroed): said plainly with the ways out, nothing changed by itself
    (rec.zeroed || []).forEach(function (z) { box.appendChild(h("p", { cls: "ds-back ds-zeroed", role: "note", "data-col": z.name }, [h("b", { translate: "no", text: z.name }), " \u00b7 ", h("span", { text: z.said })])); });
    // "Your columns" and "Joined" ("Linked" until step DA4j), each a chip with its cross to take it out, as a dashboard listed them
    var mine = rec.cols.filter(function (c) { return c.own; });
    var named = rec.renamed || [];
    if (mine.length || rec.links.length || named.length) {
      var chip = function (text, tip, fn, no, name) { var x = h("button", { type: "button", title: tip, "aria-label": tip, text: "\u00d7" }); x.addEventListener("click", fn); grey(x, { ok: !typing && !no, why: typing ? IN_EDIT : no }); return PORTAL.shell.lang.named(h("span", { cls: "sh-chip" }, [h("span", { text: text }), P.can() ? x : null]), name == null ? text : name); };
      box.appendChild(h("div", { cls: "sh-own", id: "ds-own" }, (mine.length ? [h("small", { text: "Your columns" })].concat(mine.map(function (c) { return chip(c.label, "Remove the column " + c.label, function () { P.drop(id, "calc", c.own); }, S.ownReaders(P.data(id) || {}, [c.key]).length ? "Another column of yours reads it: remove that one first." : ""); })) : [])
        .concat(rec.links.length ? [h("small", { text: "Joined\u2060" })].concat(rec.links.map(function (l) { return chip(l.text, "Remove this join", function () { P.drop(id, "links", l.id); }); })) : [])
        // a renamed column (step DA3h): what the file calls it and its name; the cross puts the file's own name back
        .concat(named.length ? [h("small", { text: "Renamed" })].concat(named.map(function (r) { var c = chip(r.from + " \u2192 " + r.to, "Put the file's own name back", function () { P.unname(id, r.key); }); c.setAttribute("data-col", r.to); if (r.waits) c.insertBefore(h("i", { cls: "ds-waits", text: "not in the newest file" }), c.lastChild === c.firstChild ? null : c.lastChild); return c; })) : [])));
    }
    var stood = typing && CARD.id === id ? CARD.key : ""; if (typing) cardShut(); sheetShut(); if (stood) { CARD.id = id; CARD.key = stood; }
    // its rows not read yet in this visit (step DA3p2b): one calm line in the place its table stands; the router draws the page again
    // once they are in. Its head, line and tools stand meanwhile (a tool waits for the rows); a column's card waits with the table
    var st = P.state ? P.state(id) : ""; if (!st && PORTAL.late.due("shell-tcards")) { st = "late"; PORTAL.late.ask("shell-tcards", function () { if (idNow() === id) draw(); }); }      // the rule that lays a record as the sheet is read after the shell (step TE2d)
    if (st) { cardShut(); box.appendChild(h("p", { cls: "empty ds-reading", id: "ds-reading", role: "status", text: st === "lost" ? "The rows of this data source could not be read in this browser." : "Reading its rows\u2026" })); tabsHost(box, id, false); return; }
    var once = P.copied ? P.copied(id) : ""; if (once) told = [once].concat(told || []);      // a copy just made says once what it is (step DA4i)
    var raw = P.data(id); d = S.derive(d);      // the table with the reader's own columns worked out: they stand after the sheet's own
    // the whole of the source as one sheet, read and typed in alike (step TE2d; PORTAL.sheetface): a file's rows as they are asked, a typed table as it is kept, with its looks and formulas
    var whole = null, prof = function () { return whole || (whole = PORTAL.ledger.once(d.rows, "profile:source", function () { PORTAL.ledger.did("profile"); return { profile: PORTAL.profile.of(d) }; }).profile); };
    // a column's filter asks the facts of its one column (step DA3p2d, decision 9151): the whole profile's where this page has worked it out, else that column's alone
    var factsOf = function (k) { return whole ? whole.by[k] || null : PORTAL.ledger.once(d.rows, "profile:col:" + k, function () { PORTAL.ledger.did("profileCol"); return { col: PORTAL.profile.one(d, k) }; }).col; };
    var I = PORTAL.ingest && PORTAL.ingest.page, kindIs = function (k) { var K = S.KINDS.filter(function (x) { return x[0] === k; })[0]; return K ? { is: K[0], what: K[1], icon: K[2] } : { is: "text" }; };
    var TAB1 = false, faceOf = function (raw, was) { return faceMade({ was: was, dye: dyeSaid, rec: rec, raw: raw || d, table: d, seen: P.seen && !TAB1 ? P.seen(id) : null, table1: TAB1, facts: factsOf, kind: function (label, words) { return kindIs(I && I.kindOf ? I.kindOf(label, words, !d.month) : "dim"); } }); }, F = faceOf(raw, shown && shown.id === id ? shown.F : null), cols; if (typing && COLWAY === id && F.apart) { TAB1 = true; KEPT = TABKEPT; F = faceOf(raw, null); } cols = F.cols;
    // the table's look (step DA4e1): kept with the source's record by the columns' keys, on a source that the
    // reader may change; a visit's line of Undo stays with the source while its page is drawn again
    var canLook = P.can() && !!P.look;
    if (LK.id !== id) LK = { id: id, line: PORTAL.history.make({ change: lookCard, back: function () { lookBack(false); } }), menu: null };
    LK.keys = F.keys; LK.on = canLook; LK.look = F.look(); LK.ui = lookUi(); F.rows = LK.look.rows; F.hold = S.look.apply(LK.keys, LK.look).hold;
    var kindIn = F.kindIn;      // what column c of a sheet of this source is as it stands now
    PORTAL.cells.averages(rec.id, function (s, c) { return kindIn(s, c) === "avg"; });
    PORTAL.cells.divides(rec.id, F.overIn);      // a column that is one division has its two totals divided (step R-Total-3, F421)
    PORTAL.cells.figuresOf(rec.id, function (s, c) { var k = kindIn(s, c); return k === "sum" || k === "avg" || k === "num"; });      // a column typed since the file: figures by its words, as it will be at the next Save (point F347)
    var bands = chkBands(rec, cols), edit = !!typing, sheet = PORTAL.cells.looks(F.sheet(LK.look, edit), edit && KEPT ? KEPT.why : ""), turn = edit && KEPT && TDY_ASK && TDY_ASK.id === id && !TDY_ASK.tool && !TDY_ASK.add ? F.slot(TDY_ASK.key) : -1, HK; if (turn >= 0) sheet = PORTAL.cells.turned(sheet, turn); HK = headKinds(F, sheet); F.opened(sheet);
    // over the sheet one bar: read, the search and how many rows show; typed in, the formula bar in its very place, so the sheet stays where it stood
    var find = edit ? null : h("input", { type: "search", id: "ds-find", placeholder: "Search these rows", "aria-label": "Search these rows" }), said = edit ? null : h("span", { cls: "ds-count", id: "ds-count", role: "status" }), api = null, E1 = edit ? editBar(rec, EK, KEPT) : null;
    var canFold = P.can() && !!P.fold;      // a group folded in the view is kept as the look is (step GR1)
    var desc = { mode: edit ? "edit" : "read", id: "ds-fig-grid", sheet: sheet, flat: !!rec.file, icon: icon, count: count, label: edit ? "Edit the figures" : "The rows of " + rec.name, kinds: HK.of, kindOf: HK.fresh, hold: F.hold, rows: LK.look.rows || "normal",
      turned: function (from, to, l) { return perSaid(from, to); },      // a column made a per cent, a form pasted among the ways, is averaged from now on, said where it happens (step R-Total-2)
      made: function (s, c) { return madeSay(s, c, F, cols, raw); },      // a column a formula makes says so in its heading (step FV2)
      mine: function (slot) { return F.mine[slot] || null; },      // a column's order of one's own (step FL2, D36)
      dyes: F.dyes, ways: F.ways,      // the conditions and the ready times beside a column's ticks (step FL2)
      band: function (slot) { var c = F.col(slot); return c < 0 ? null : bands[cols[c].key] || null; },      // a column's health in its heading (step DA5a)
      plain: !TAB1 && S.headLow(raw),      // a workbook's sheet as it is with rows over its headings: its first row is no row of headings (the grid's `desc.plain`)
      foot: !TAB1 && raw && raw.source && raw.source.whole ? null : F.foot, counts: F.counts,      // a workbook's sheet as it is has its own totals where it has them: the app's line of sums does not stand under it (step WB1, point D101; what is chosen is still summed at the foot)
      // (step WB1b, decision 9951) where other tabs' formulas read this one, the line says beforehand which tabs and charts a save is followed by, first, so it is never the part a narrow line cuts
      note: edit && KEPT ? KEPT.kept + (KEPT.col ? "" : " Its look can be changed, and columns added.") : edit ? (P.follows && P.follows(id) ? P.follows(id) + " " : "") + (raw && raw.source && raw.source.whole ? "Cells copied from a spreadsheet can be pasted into any cell." : "The first row is the headings. Cells copied from a spreadsheet can be pasted into any cell.") : "", said: edit ? E1.said : { folded: function (s) { if (canFold) P.fold(id, PORTAL.cells.folded(s)); }, select: colChosen, again: colAgain, look: canLook ? lookSaid : null, menu: readMenu,
        only: function () { cardPress(); }, count: function (n, narrowed) { viewKeep(); var k = n == null ? d.rows.length : n; said.textContent = count(k) + (k === 1 ? " row" : " rows") + (narrowed ? " of " + count(d.rows.length) : ""); if (api) cardPress(); } } };
    if (edit && KEPT) Object.assign(desc, { name: function (slot, w) { return colName(F, slot, w); }, why: function () { return KEPT.why; }, out: !P.copy || KEPT.col ? null : function () { return copyOut(id); } });
    if (!edit) Object.assign(desc, { order: F.order, offer: F.offer, chip: F.chip, rows1: d.rows.length, state: { filters: Object.assign({}, F.start) }, whyOrder: F.whyOrder, why: function () { return can && can.ok ? "Press Edit to change the cells." : KEPT ? KEPT.why : "This data source is read here: its cells are not typed in."; },
      none: function (st) { return st.q ? "No row holds \u201c" + st.q + "\u201d." : Object.keys(st.filters).length || st.only ? "No row passes these filters." : "No rows here."; } });
    var at1 = { id: id, raw: raw, table: d, desc: F.desc, rec: rec, prof: prof, cols: cols, more: {}, F: F, ed: edit, kept: edit ? KEPT : null, laid: edit && KEPT ? function (l) { var o = { sheet: looksLaid(l, raw, faceOf, KEPT) }; if (at1.viewed) viewFilters({ F: F }, o, at1.viewed); return o.sheet; } : null }; if (was) desc.state = backAs(was, at1); else if (edit && VIEW0 && VIEW0.id === id) { var o1 = backAs(VIEW0, at1); if (KEPT) { at1.viewed = o1.filters; desc.state = { key: o1.key, dir: o1.dir, how: o1.how, then: o1.then, filters: viewFilters(at1, desc, o1.filters) }; } else if (LEFT !== id) viewFilters(at1, desc, o1.filters); } else if (!edit && PORTAL.sheetviews.get(id).now) desc.state = backAs({ st: PORTAL.sheetviews.get(id).now }, at1); if (edit) LEFT = "";      // the order and the filters the view stood in stand in Edit too, the reader's own (step OE1); one the sheet keeps is in it already
    if (raw && raw.source && raw.source.fm && raw.source.fm.kept) desc.kept = function (slot, fm) { return keptWhy(at1, api, slot, fm); };      // a figure the file worked out says why on its hover (step MS1b)
    var hid = LK.ui.hid, wrap = h("div", { cls: "ds-edit", id: edit ? "ds-edit" : "ds-grid" }, [edit ? E1.bar : h("div", { cls: "ds-bar" }, [find, SORT = sortBtn(), viewsBtn(), said]), hid]); box.appendChild(wrap);
    api = PORTAL.grid(document.createElement("div"), desc); if (PORTAL.kpiHost) PORTAL.kpiHost.ownData(wrap, d); wrap.appendChild(api.el); tabsHost(wrap, id, edit);      // its columns' names and its values as they are written, in every language (step FX26)
    var last = api.el.querySelector(".gd-efoot"); if (edit) last.appendChild(E1.msg);      // what a save says stands on the sheet's own last line, beside + Row and + Column (step ER1)
    sortLit(api); shown = Object.assign(at1, { api: api, kindOf: function (c) { return kindIn(api.sheet(), c); } });
    if (find) { find.value = api.state.q; find.addEventListener("input", function () { api.search(find.value); }); }
    last.addEventListener("mouseover", function (e) { var t = e.target.closest(".gd-note,.ds-fig-msg,.ds-said"); if (t) t.title = t.scrollWidth > t.clientWidth ? t.textContent : ""; });      // one line: words that give way are said whole on hover
    if (told) { last.appendChild(h("p", { cls: "ds-said", id: "ds-said", role: "status" }, told.map(function (t) { return h("span", { text: t }); }))); told = null; }
    var pl = S.piled(raw); if (pl) newLine("ds-piled", S.piledSaid(pl, raw, edit), [], -1);      // (step HF5, F342) a sheet that shows fewer rows than its source holds says so, read and in Edit, and how it is put right
    if (!edit) sortNew(); var tw = S.twins(raw); if (tw.length) newLine("ds-twins", S.twinsSaid(tw), [], -1);      // (step DW1, F590) rows added before their column followed its kind here: said where they stand, nothing is changed
    lookBar(); if (edit) { SH.api = api; if (may) addsAsk(id, true); } api.put(placeIn(F, at0)); api.foot(); if (edit) { editOn(id, rec, E1); unsStart(id, api, rec, E1); return; } newOut(); newAsk(); if (may) { tablesAsk(id); namesAsk(id); addsAsk(id); unsLook(id); }
    if (ABT.id === id) abtPaint(rec);      // the card About stands across a redraw too (step DH1)
    else if (CARD.key && CARD.id === id && cols.some(function (c) { return c.key === CARD.key; })) cardPaint(); else cardShut();      // the card stands across a redraw of its page
  }
  // the reader's own order as it stood, by the columns' keys and a grouping's values by their names (step DA3p2c), so it is found again in the table as it is now: after a save, and
  // coming out of Edit. A column that is gone, or no longer what it was, lets its go; the rows a check or a fact shows alone are found afresh
  function startOf(F) { var o = {}; Object.keys(F.start).forEach(function (k) { o[F.key(+k)] = JSON.stringify(F.start[k]); }); return o; }      // the filters the sheet itself keeps, by key
  function keepAs(at) {
    var st = at.api.state, F = at.F, o = { q: st.q, key: st.key >= 0 ? F.key(st.key) : "", dir: st.dir, how: st.how, then: st.key >= 0 ? (st.then || []).map(function (l) { return [F.key(l[0]), l[1], l[2]]; }) : [], filters: [], only: st.only, kinds: {}, kept: startOf(F) };
    at.cols.forEach(function (c) { o.kinds[c.key] = c.kind; }); Object.keys(st.filters).forEach(function (k) { var f = st.filters[k], c = F.col(+k); if (f) o.filters.push([F.key(+k), f.in && c >= 0 ? { names: f.in.map(function (v) { return F.seen || at.cols[c].get ? v : at.cols[c].write(+v); }) } : f]); });
    return { st: o };
  }
  function backAs(was, at) {
    var F = at.F, d = at.table, rec = at.rec, o = was.st, st = { q: o.q || "", key: -1, dir: o.dir, filters: {}, only: null }, same = function (key) { var s = F.slot(at.raw ? S.keyNow(at.raw, key) || key : key), c = s < 0 ? -1 : F.col(s); return s >= 0 && (c < 0 || !o.kinds[key] || o.kinds[key] === F.cols[c].kind) ? s : -1; };
    (o.key ? [[o.key, o.dir, o.how]] : []).concat(o.then || []).map(function (l) { return [same(l[0]), l[1], l[2] || ""]; }).filter(function (l) { return l[0] >= 0; }).forEach(function (l, i) { if (i) { st.then.push(l); return; } st.key = l[0]; st.dir = l[1]; st.how = l[2]; st.then = []; });
    o.filters.forEach(function (x) {
      var s = same(x[0]), f = x[1], c = s < 0 ? -1 : F.col(s); if (s < 0) return; if (f.names) { var names = c < 0 ? [] : d.dims[F.cols[c].key] || [], l = F.seen || (c >= 0 && F.cols[c].get) ? f.names : f.names.map(function (v) { return names.indexOf(v); }).filter(function (v) { return v >= 0; }).map(String); if (!l.length) return; f = { in: l }; } st.filters[s] = f; });
    // a filter the sheet keeps that was put on, changed or taken off since (Edit, then Save) shows as it is kept now (step TE2d); one the reader lifted for the visit stays lifted
    var now = startOf(F); Object.keys(Object.assign({}, now, o.kept)).forEach(function (k) { var s = F.slot(k); if (s < 0 || now[k] === (o.kept || {})[k]) return; if (now[k]) st.filters[s] = F.start[s]; else delete st.filters[s]; });
    // a check's rows shown alone (step DA5a) stay shown while that check still finds some, by the rows it finds now; so do the rows a fact of a column's card shows (step DC2)
    var id0 = o.only && o.only.id, wo = id0 ? (rec.issues || []).filter(function (x) { return x.id === id0 && x.n; })[0] : null, pf = id0 ? /^prof:(\w+):(.+)$/.exec(id0) : null;
    if (wo) st.only = { rows: wo.rows, text: chkSaid(rec, wo), id: wo.id }; else if (pf && F.cols.some(function (x) { return x.key === pf[2]; })) { wo = factRows(at, pf[2], pf[1]); if (wo.length) st.only = { rows: wo, text: o.only.text, id: id0 }; }
    return st;
  }
  // ---- a column's card (plan step DA3e; the mock's moment 5: "A click on a column's heading lights it and the side pane shows its card"):
  // the one side panel (PORTAL.shell.dock, the slides' pane's card; on a phone the sheet from below) drawn by the one panel builder
  // (PORTAL.panel), its values the one rule's (PORTAL.sources.column: the kind's choices, the one profile's facts asked once). Kind is today's Column kinds for that column (a change is the shell's own act, `pages.kinds`, and the reader stays here);
  // no chart is made here (step CC1). A second click on the name, Escape, a click elsewhere or leaving the page shuts it.
  var IN_EDIT = "Save or cancel the changes first.", CARD = { id: "", key: "", of: "", open: {}, pn: null, press: [] }, IC_X = ["M6 6l12 12", "M18 6L6 18"];
  function cardShut() {
    abtOff(); CARD.press = [];
    if (!CARD.key && !document.getElementById("ds-card")) return;
    CARD.key = CARD.of = "";
    PORTAL.shell.dock("ds-card", null); document.documentElement.removeAttribute("data-colcard");
  }
  // the column chosen in the sheet, by its letter or its heading, is the one whose card shows (step TE2d); cells chosen elsewhere shut it, a second press on the column too
  var QUIET = false;
  function colOfSel(at) {
    var S = at.api.chosen().sel, c = Array.isArray(S) ? -1 : S.a[1] !== S.b[1] ? -1 : S.by === "cols" || (S.by === "cells" && !S.a[0] && !S.b[0]) ? S.a[1] : -1, k = c < 0 ? -1 : at.F.col(PORTAL.cells.colId(at.api.sheet(), c)); return k < 0 ? "" : at.cols[k].key;
  }
  function colLight(at, key) { if (colOfSel(at) === key) return; var c = at.F.place(at.api.sheet(), at.F.slot(key)); if (c < 0) return; QUIET = true; at.api.pick({ col: c }); QUIET = false; }
  function colChosen(how) { var at = shown, key = !at || QUIET ? null : colOfSel(at); if (key == null) return; if (!key) { if (CARD.key) cardShut(); return; } if (CARD.key === key || (how === "key" && !CARD.key)) return; CARD.id = at.id; CARD.key = key; cardPaint(); }
  function colAgain() { if (CARD.key) cardShut(); else colChosen(); }
  // the panel's builder comes after the shell (step WL1): a card asked for before it has opens once it stands
  function cardPaint() { if (shown && shown.ed && shown.id === CARD.id) { SH.way = "col"; SH.body = ""; colLight(shown, CARD.key); sheetPane(true); return; } PORTAL.late.ask("shell-panel", cardPaint0); }
  function cardPaint0() {
    var at = shown; if (!at || at.id !== CARD.id) return; var C = cardOf(at); if (!C) { cardShut(); return; }
    var card = C.card; abtOff(); colLight(at, CARD.key);
    var pane = PORTAL.shell.lang.named(PORTAL.shell.dock("ds-card", "About the column " + card.name), card.name, true); pane.textContent = ""; document.documentElement.setAttribute("data-colcard", "");
    var x = h("button", { type: "button", cls: "ib fa-x", id: "ds-card-x", title: "Close", "aria-label": "Close" }, [icon(IC_X)]); x.addEventListener("click", cardShut);
    pane.appendChild(h("div", { cls: "fa-ph fl-ph ds-cph" }, [h("span", { cls: "ds-cic", title: card.what }, [icon(card.icon)]), h("b", { cls: "fl-pn", id: "ds-card-name", translate: "no", text: card.name }), x]));
    var host = h("div", { cls: "fa-pb", id: "ds-card" + "-body" }); pane.appendChild(host); cardLay(host, C); at.api.near();      // the card takes room from the sheet: its column stays in view
  }
  function cardLay(host, C) { CARD.press = []; var pn = PORTAL.panel.build(host, C.secs(), C.ctx, { kind: "column", lazy: true }); if (pn && pn.paint) pn.paint(); CARD.pn = pn; return pn; }      // `lazy`: a folded section works nothing out until it is opened (step DC2)
  // the column's card as values, for the panel it stands in: its own in the view, the sheet's while the cells are typed in (step TE2d). What changes the record, shows rows alone or
  // leads away stands greyed there with its reason: the sheet is saved or let go first; the look is the sheet's own then
  function cardOf(at) {
    var P = PORTAL.shell.pages, wait = at.ed ? function () { return IN_EDIT; } : null;
    var ci = at.cols.map(function (c) { return c.key; }).indexOf(CARD.key);
    var card = ci >= 0 ? S.column(at.rec, CARD.key, at.prof(), { checks: chkOf(at, CARD.key).lines, count: count, figure: function (k, v) { return figure(v); }, month: month }) : null;
    return card ? { card: card, secs: secsOf, ctx: { get: function (k) { return k === "kind" ? (card.over ? "div" : card.kind) : chkOn(at, k); }, set: function (k, v) { if (k === "facts") return; if (at.ed) { sheetSay(IN_EDIT); return; } if (k !== "kind") { chkSet(at, k, v); return; } if (v === (card.over ? "div" : card.kind)) return; var w = {}; w[card.key] = v; if (card.own) totPut(w); else P.kinds(at.id, w); } } } : null;
    // the card, compact (step CC1; the owner: "Follow the same design that we are building it for the right panel in edit cells, so it looks consistent"): the panel's form
    // `top`, a heading over tiles of the panel's one size. What says most shows at once, all the rest behind Show all, in place; what is opened stays while the column's card stands
    function secsOf() {
    if (CARD.of !== at.id + ":" + card.key) { CARD.of = at.id + ":" + card.key; CARD.open = {}; }
    var more = cardMore(at), CH = S.changes(at.rec, card.key), chw = { cells: ["Changed by hand", function (x) { return count(x.n) + (x.n === 1 ? " cell" : " cells"); }], was: ["Renamed from", function (x) { return x.name; }],
      fresh: ["The newest file", function () { return "Brought it in"; }], missing: ["The newest file", function () { return "Does not have it"; }] };
    // Changes (step DC2): only where there is something to say, of what the record keeps (PORTAL.sources.changes)
    var changes = CH.length ? [cardHead("chg", "Changes")].concat(CH.map(function (x) {
      return { ctl: "custom", key: "chg-" + x.k, id: "ds-c-chg-" + x.k, label: chw[x.k][0], half: true, make: function () { return h("span", { cls: "ds-cv", "data-chg": x.k, translate: x.k === "was" ? "no" : null, text: chw[x.k][1](x) }); } }; })) : [];
    var secs = [{ id: "ds-c-about", title: "About this column", form: "top", icon: CARD_IC.about, summary: function () { return !more.n ? "Used nowhere yet" : more.n === 1 ? "Used in 1 place" : "Used in " + more.n + " places"; }, rows: cardFacts(at, card, ci, wait, more.rows.concat(changes)) }];
    var all = card.kind === "dim" ? (at.prof().by[card.key] || {}).all || [] : [];
    if (all.length) secs.push({ id: "ds-c-vals", title: "Most common", form: "top", icon: CARD_IC.common, fold: PORTAL.profile.id(at.prof().by[card.key]), summary: function () { return count(CARD.open.vals ? all.length : Math.min(FEW, all.length)) + " of " + count(all.length); },
      rows: [{ ctl: "custom", key: "top", id: "ds-c-top", make: function () { return valueList(at, ci, at.prof().by[card.key]); } }] });
    // Look: the column's own acts (step DA4e1), each the look's one act (`lookDo`), as a head's menu has them, and its heading's own sort; on a phone Move left and Move right
    // (a head is dragged by a mouse). A tile reads the look as it is painted, so a change paints the card in place (`lookCard`)
    var look = LK.on && LK.id === at.id, lk = function () { return lookAt(card.key); }, col = function () { return at.F.place(at.api.sheet(), at.F.slot(card.key)); }, phone = PORTAL.phoneNav && PORTAL.phoneNav.matches;
    var off = { hide: function () { return lk().n < 2; }, hold: function () { return !lk().held && lk().p >= lk().n - 1; }, left: function () { return lk().p < 1; }, right: function () { return lk().p >= lk().n - 1; } }, line = function () { return at.ed ? at.api.can() : LK.line.can(); };
    CARD.press.push(function () { if (CARD.pn && CARD.pn.paint) CARD.pn.paint(); });      // sorted or shown alone from elsewhere: the tiles say so
    secs.push({ id: "ds-c-look", title: "Look", form: "top", icon: CARD_IC.look, summary: function () { return look && lk().held ? "Held in place" : ""; }, rows: [
      { ctl: "tiles", kind: "acts", key: "look", id: "ds-c-lk", label: "This column", opts: (look ? [["hide", "Hide", LOOK_IC.hide, "Hide this column"], ["fit", "Fit width", LOOK_IC.fit, "Fit its width"],
          ["hold", function () { return lk().held ? "Let go\u2060" : "Hold here"; }, LOOK_IC.hold, function () { return lk().held ? "Let the held columns go" : "Hold the columns up to here"; }]] : [])
          .concat([["sort", "Sort", CARD_IC.sort, function () { return at.api.sorted(col()) || "Sort by this column"; }]], look && phone ? [["left", "Move left", LOOK_IC.left], ["right", "Move right", LOOK_IC.right]] : []),
        on: function (c, k) { return k === "sort" ? !!at.api.sorted(col()) : k === "hold" ? lk().held : null; }, off: function (c, k) { return off[k] && off[k]() ? k === "hide" ? "It is the only column that shows." : "Nothing stands beside it there." : ""; },
        act: function (c, k) { if (k !== "sort") { lookDo(k, card.key); return; } at.api.sort(col()); lookCard(); } }] });
    // Checks (step DA5a): what can be checked of this column, each with its switch
    if (card.checks.length) secs.push({ id: "ds-c-checks", title: "Checks", icon: CARD_IC.checks, summary: function () { return chkSum(card.checks); }, rows: chkRows(at, card.checks) });
    // Rows: the whole table's, which nothing else in the view offers: the rows' size, Undo and Redo of the look (step DH2). Last, and one line until it is opened
    if (look) secs.push({ id: "ds-c-rows", title: "Rows", form: "top", icon: LOOK_IC.normal, fold: true, summary: function () { return { compact: "Small", tall: "Large" }[at.F.rows] || "Usual"; }, rows: [{ ctl: "tiles", kind: "acts", key: "rows", id: "ds-rows", label: "The whole table", opts: [["compact", "Small", LOOK_IC.compact, "Compact rows"], ["normal", "Usual", LOOK_IC.normal, "Normal rows"], ["tall", "Large", LOOK_IC.tall, "Tall rows"], ["undo", "Undo", LOOK_IC.undo], ["redo", "Redo", LOOK_IC.redo]],
        on: function (c, k) { return k === "undo" || k === "redo" ? null : k === (at.F.rows || "normal"); }, off: function (c, k) { return (k === "undo" || k === "redo") && !line()[k] ? (k === "undo" ? "Nothing to undo" : "Nothing to redo") : ""; },
        act: function (c, k) { if (k !== "undo" && k !== "redo") lookRows(k); else if (at.ed) sheetDo(k); else lookBack(k === "redo"); } }] });
    return secs;
    }
  }
  var FEW = 5, CARD_IC = { about: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M12 11v5", "M12 8h.01"], common: ["M4 6h16", "M4 12h11", "M4 18h6"], look: ["M4 5h16v14H4z", "M10 5v14", "M15 5v14"], sort: ["M7 5v14", "M4 16l3 3 3-3", "M17 19V5", "M14 8l3-3 3 3"], checks: ["M12 3l8 3v6c0 4.6-3.2 7.9-8 9-4.8-1.1-8-4.4-8-9V6z", "M8.5 12l2.5 2.5 4.5-5"] };
  // what stands behind Show all: hidden, and in no way for the keys, until it is asked for
  function behind(r) { var w = r.when; r.when = function (c) { return !!CARD.open.all && (!w || w(c)); }; return r; }
  function cardHead(k, words) { return { ctl: "custom", key: k + "-h", id: "ds-c-" + k + "-h", make: function () { return h("h4", { cls: "ds-ch", text: words }); } }; }
  // the quiet button that opens the rest in place, and shuts it again
  function moreBtn(idn, k, open, shut, after) {
    var b = h("button", { type: "button", cls: "ds-more", id: idn }), say = function () { b.setAttribute("aria-expanded", String(!!CARD.open[k])); b.textContent = ""; (CARD.open[k] ? shut : open).forEach(function (t) { b.appendChild(typeof t === "string" ? h("span", { text: t }) : t); }); };
    b.addEventListener("click", function () { CARD.open[k] = !CARD.open[k]; say(); if (after) after(); CARD.pn.paint(); CARD.pn.measure(); }); say(); return b;
  }
  // ---- the card's facts (step DC2; the owner's D-27: "I think we can show more details, which helps the user, than just a few"): the
  // facts of before first, then every value of a grouping with its bar, then what PORTAL.profile.more finds and PORTAL.sources.deeper
  // words. What is dear in it (the middle value, the spread, the look-alikes) is worked out once per list of rows (the ledger's
  // `once`): at once for a small table, else when the section comes into view; never at a scroll, a sort or a key. A fact's rows are
  // shown by the grid's own state, `only` or the column's filter, as a check's are; a second press, or the chip's
  // cross, brings every row back.
  var AT_ONCE = 20000, CHIP = { empty: "empty", twice: "more than once", far: "far off", words: "words, no figure" };
  function moreKey(at, key) { return "more:" + key + (at.rec.cols.some(function (c) { return c.key === key && c.own; }) ? JSON.stringify(at.raw.calc) : ""); }
  function moreOf(at, key) { return PORTAL.ledger.once(at.raw.rows, moreKey(at, key), function () { PORTAL.ledger.did("profileMore"); at.more[key] = 1; return PORTAL.profile.more(at.table, key, at.prof().by[key]); }); }
  function factRows(at, key, what) { return PORTAL.profile.rows(at.table, key, what, what === "far" ? moreOf(at, key) : null); }
  function cardPress() { CARD.press.forEach(function (f) { f(); }); }
  // a button that shows rows: `on()` whether they show alone now, `put()` shows them; pressed again it lets them go
  function showBtn(at, ci, idn, kids, cls, on, put) {
    var b = h("button", { type: "button", cls: cls, id: idn, "aria-pressed": "false" }, kids), st = at.api.state; if (at.ed) return grey(b, { ok: false, why: IN_EDIT });
    b.addEventListener("click", function () { var was = on(); delete st.filters[at.F.slot(at.cols[ci].key)]; st.only = null; if (!was) put(st); at.api.work(); });
    var paint = function () { var v = on(); b.setAttribute("aria-pressed", String(v)); b.classList.toggle("on", v); }; paint(); CARD.press.push(paint); return b;
  }
  function inBtn(at, ci, idn, kids, cls, ixs) {      // rows by their values: the column's own filter
    var list = at.F.ticks(ci, ixs), want = list.slice().sort().join("\n"), slot = at.F.slot(at.cols[ci].key);
    return showBtn(at, ci, idn, kids, cls, function () { var f = at.api.state.filters[slot]; return !!f && Array.isArray(f.in) && f.in.slice().map(String).sort().join("\n") === want; }, function (st) { st.filters[slot] = { in: list.slice() }; });
  }
  // the bars of a small picture, each said for a screen reader and on hover: [[words, n], ...]
  function bars(idn, label, list) {
    var top = list.reduce(function (a, x) { return Math.max(a, x[1]); }, 0) || 1;
    return h("div", { cls: "ds-cspr" + (list.length > 40 ? " ds-many" : ""), id: idn, role: "list", "aria-label": label }, list.map(function (x) {
      var t = x[0] + ": " + count(x[1]) + (x[1] === 1 ? " row" : " rows"), b = h("b"); b.style.height = x[1] ? Math.max(4, x[1] / top * 100) + "%" : "0"; return h("i", { role: "listitem", title: t, "aria-label": t }, [b]); }));
  }
  function ends(a, b) { return h("div", { cls: "ds-cends" }, [h("small", { text: a }), h("small", { text: b })]); }
  // the way from what a fact found to its check: the card's own section Checks
  function toCheck(id) {
    var hd = document.querySelector("#pn-sec-ds-c-checks .pn-fold"); if (hd && hd.getAttribute("aria-expanded") !== "true") hd.click();
    var to = document.getElementById("ds-k-" + id.replace(/[^A-Za-z0-9_-]/g, "-") + "-show"); if (to) { to.scrollIntoView({ block: "center" }); to.focus({ preventScroll: true }); }
  }
  function cardFacts(at, card, ci, wait0, more) {
    var key = card.key, f = at.prof().by[key], M = null, L = {}, O = { count: count, figure: function (k, v) { return figure(v); }, checks: card.checks }, name = at.cols[ci].label;
    var said = function (x) {      // a fact's figure and, where its rows can be shown, the way to them; where a check says the same, the way to the check
      var v = h("span", { cls: "ds-cv", "data-fact": x.k, translate: x.mine ? "no" : null, text: x.value }), b = null, idn = "ds-p-" + (x.show || x.k);
      if (x.show) { var pid = "prof:" + x.show + ":" + key; b = showBtn(at, ci, idn, [h("span", { text: "Show them" })], "tb ds-cbtn ds-kshow", function () { var o = at.api.state.only; return !!o && o.id === pid; }, function (st) { st.only = { rows: factRows(at, key, x.show), text: name + ": " + CHIP[x.show], id: pid }; }); }
      else if (x.check) { b = h("button", { type: "button", cls: "tb ds-cbtn ds-kshow", id: idn, "data-check": x.check }, [h("span", { text: "In Checks" })]); b.addEventListener("click", function () { toCheck(x.check); }); }
      return b ? h("div", { cls: "ds-cf" }, [v, b]) : v;
    };
    var T = PORTAL.shell.lang.t, P = PORTAL.shell.pages, late = [], known = function () { return !!M; }, by = {}, lead = S.leads(card.kind, card.facts), canK = !!(card.kinds && P.can() && P.kinds), fxs = at.api ? at.api.made(at.F.slot(key)) : "";      // (step FV2) what makes the column, as its heading says it
    lead.tiles.forEach(function (x) { by[x.k] = x; }); var gone = by.empty, alone = "prof:empty:" + key;
    // four tiles: what the column is (pressed, its choices open under them: today's Column kinds for this column), then what says most of it (PORTAL.sources.leads); empty cells are shown alone by theirs
    var rows = [{ ctl: "samples", key: "facts", id: "ds-c-facts", name: "About this column", opts: [fxs ? ["kind", "Kind, by a formula", null, fxs + ". " + T(card.what)] : ["kind", "Kind", null, card.what]].concat(lead.tiles.map(function (x) { return [x.k, x.words]; })),
      sample: function (c, k) { return T(k !== "kind" ? by[k].value : card.kind === "dim" ? "Grouping\u2060" : S.KIND_SETS.filter(function (x) { return x[0] === (card.kind === "month" ? "month" : "fig"); })[0][1]); },
      still: function (c, k) { return k === "kind" ? !canK : !(k === "empty" && (gone.show || gone.check)); }, off: function (c, k) { return k !== "kind" && at.ed ? IN_EDIT : ""; },
      on: function (c, k) { if (k === "kind") return !!CARD.open.kind; if (k !== "empty") return null; var o = at.api.state.only; return !!o && o.id === alone; },
      act: function (c, k) {
        if (k === "kind") { CARD.open.kind = !CARD.open.kind; CARD.pn.paint(); return; } if (gone.check) { toCheck(gone.check); return; }
        var st = at.api.state, was = st.only && st.only.id === alone; delete st.filters[at.F.slot(key)]; st.only = was ? null : { rows: factRows(at, key, "empty"), text: name + ": " + CHIP.empty, id: alone }; at.api.work(); } }];
    if (canK) rows.push({ ctl: "tiles", kind: "one", key: "kind", id: "ds-c-kinds", label: "What it is", when: function () { return !!CARD.open.kind; }, off: wait0, opts: card.kinds.map(function (k) { return [k.kind, k.words, k.icon]; }) });
    // two more on one line; a fact worked out later takes its place there as it comes
    var pair = h("div", { cls: "ds-cln", id: "ds-c-line" }), lay = function () { var l = lead.line; pair.textContent = ""; l.forEach(function (x) { pair.appendChild(h("div", { cls: "ds-cl1" }, [h("small", { text: x.words }), said(x)])); }); };
    rows.push({ ctl: "custom", key: "line", id: "ds-c-pair", when: function () { return lead.line.length > 0; }, make: function () { lay(); return pair; } });
    var tail = [{ ctl: "custom", key: "all", id: "ds-c-all", make: function () { return moreBtn("ds-c-more", "all", ["Show all"], ["Show less"]); } }];
    var row = function (x) { return { ctl: "custom", key: x.k, id: "ds-c-" + x.k, label: x.words, half: true, when: function () { return lead.line.indexOf(x) < 0; }, make: function () { return said(x); } }; };
    if (!canK) tail.push({ ctl: "custom", key: "what", id: "ds-c-what", label: "What it is", make: function () { return h("span", { cls: "ds-cv", "data-fact": "kind", text: card.own ? card.what + ": changed where it was made" : card.what }); } });
    if (!card.facts.length) tail.push({ ctl: "custom", key: "none", id: "ds-c-none", make: function () { return h("p", { cls: "ds-asaid", text: "No rows to read" }); } });
    tail = tail.concat(card.facts.filter(function (x) { return !by[x.k]; }).map(row)); if (!f) return rows.concat(tail.slice(0, 1), tail.slice(1).concat(more).map(behind));
    // what waits for the dearer facts stands hidden until they are in; each is made once
    var wait = function (k, label, when, make) { late.push({ ctl: "custom", key: k, id: "ds-c-" + k, label: label || "", half: !!label, when: function () { return known() && when(); }, make: function (c, paint) {
      var e = h("div", { cls: "ds-cl" }); paint(function () { if (known() && when() && !e.firstChild) e.appendChild(make()); }); return e; } }); };
    [["twice", "More than once"], ["short", "Shortest"], ["long", "Longest"], ["total", "Total"], ["mid", "Middle value"], ["zero", "Zero"], ["below", "Below zero"], ["far", "Far off"], ["words", "Words, no figure"]].forEach(function (x) {
      if ((card.kind === "dim") !== (x[0] === "twice" || x[0] === "short" || x[0] === "long") || card.kind === "month") return;
      wait(x[0], x[1], function () { return !!L[x[0]] && lead.line.indexOf(L[x[0]]) < 0; }, function () { return said(L[x[0]]); });
      if (x[0] === "twice" && tidyWay(at, key)) wait("tidy", "", function () { return M.id && M.twice.n > 0; }, function () { return tidyLead(at, key, "once", "Remove duplicates\u2026"); });
    });
    if (card.kind === "dim") wait("alike", "", function () { return M.alike.length > 0; }, function () {
      return h("div", { cls: "ds-ul", "data-uses": "alike" }, [h("small", { cls: "ds-uh", text: "Probably one value" })].concat(M.alike.slice(0, 12).map(function (g, i) {
        return h("div", { cls: "ds-ui" }, [inBtn(at, ci, "ds-p-alike-" + i, g.reduce(function (o, t, j) { return o.concat(j ? [document.createTextNode(" \u00b7 ")] : [], [h("span", { translate: "no", text: t.name }), h("small", { text: " " + count(t.n) })]); }, []), "ds-pg", g.map(function (t) { return t.ix; }))]);
      }), M.alike.length > 12 ? [h("small", { text: "and " + count(M.alike.length - 12) + " more" })] : [], tidyWay(at, key) ? [tidyLead(at, key, "alike", "Make look-alikes one\u2026")] : []));
    });
    if (card.kind === "sum" || card.kind === "avg") wait("spread", "", function () { return M.steps.length > 0; }, function () {
      return h("div", { cls: "ds-cpic" }, [h("small", { cls: "ds-uh", text: "How the values spread" }), bars("ds-p-spread", "How the values spread", M.steps.map(function (s) { return [figure(+s.from.toPrecision(6)) + " to " + figure(+s.to.toPrecision(6)), s.n]; })),
        ends(figure(M.steps[0].from), figure(M.steps[M.steps.length - 1].to)), M.far && M.far.n ? h("small", { cls: "ds-cnote", text: "The far-off values are left out of this picture." }) : null]);
    });
    if (card.kind === "month") {
      wait("run", "", function () { return M.run.length > 1; }, function () { return h("div", { cls: "ds-cpic" }, [h("small", { cls: "ds-uh", text: "Rows by month" }), bars("ds-p-run", "Rows by month", M.run.map(function (m) { return [month(m[0]), m[1]]; })), ends(month(f.first), month(f.last))]); });
      wait("gaps", "", function () { return M.gaps.length > 0; }, function () {
        return h("div", { cls: "ds-ul", "data-uses": "gaps" }, [h("small", { cls: "ds-uh", text: "Months with nothing" }), h("p", { cls: "ds-asaid" }, M.gaps.slice(0, 12).reduce(function (o, m, i) { return o.concat(i ? [document.createTextNode(", ")] : [], [h("span", { text: month(m) })]); }, []).concat(M.gaps.length > 12 ? [document.createTextNode(" "), h("span", { text: "and " + count(M.gaps.length - 12) + " more" })] : []))]); });
    }
    var work = function () { M = moreOf(at, key); S.deeper(at.rec, key, f, M, O).forEach(function (x) { L[x.k] = x; }); lead = S.leads(card.kind, card.facts.concat(Object.keys(L).map(function (k) { return L[k]; }))); lay(); };
    var ask = [], rest = function () { return ask.concat(tail.slice(0, 1), tail.slice(1).concat(late, more).map(behind)); };
    if (at.more[key] || f.n <= AT_ONCE) { work(); return rows.concat(rest()); }
    ask = [{ ctl: "custom", key: "wait", id: "ds-c-wait", when: function () { return !known(); }, make: function () {
      var e = h("small", { cls: "ds-cnote", role: "status", text: "Working out more\u2026" }), io = new IntersectionObserver(function (l) { if (!l.some(function (x) { return x.isIntersecting; })) return; io.disconnect(); setTimeout(function () { if (!e.isConnected) return; work(); CARD.pn.paint(); CARD.pn.measure(); }, 0); }); io.observe(e); return e; } }]; return rows.concat(rest());
  }
  // the way from what the profile found to the tool that mends it (step TL1): the sheet opened with the column chosen and the tool in hand; where the
  // cells cannot be changed now it stands greyed with the reason Edit says. A column of the reader's own is worked out, and has none
  var TDY_ASK = null;
  function tidyWay(at, key) { var P = PORTAL.shell.pages, k = P.can() && P.editable ? P.editable(at.id) : null; return k && (k.ok || k.why) && !at.rec.cols.some(function (c) { return c.key === key && c.own; }) ? k : null; }
  function tidyLead(at, key, tool, words) {
    var b = h("button", { type: "button", cls: "tb ds-cbtn", id: "ds-tidy-" + tool }, [h("span", { text: words })]);
    b.addEventListener("click", function () { var c = at.ed ? at.F.place(at.api.sheet(), at.F.slot(key)) : -1; if (at.ed) { if (c >= 0) tidyOpen(tool, [c]); return; } TDY_ASK = { id: at.id, tool: tool, key: key }; editIn(at.id); }); return h("div", { cls: "ds-cf" }, [grey(b, tidyWay(at, key))]);
  }
  // the values of a grouping, the commonest first, a line each: its name, its bar beside the commonest's and its count. Five, and every one behind Show all (step CC1), where only those in
  // view are elements (PORTAL.grid.slice) and a field finds one where they are many; a click shows its rows alone
  function valueList(at, ci, f) {
    var H = matchMedia("(pointer:coarse)").matches ? 44 : 28, TALL = 15000000, whole = function () { return !!CARD.open.vals; }, few = function () { return whole() ? 2 * FEW : FEW; }, first5 = f.all.slice(0, FEW), list = first5, drawn = "", hold = [];
    var share = function (t) { var p = t.n / f.n * 100; return PORTAL.shell.lang.t(p < 1 ? "under 1%" : Math.round(p) + "%"); }, wide = 0;
    var inn = h("div", { cls: "ds-cvi" }), sc = h("div", { cls: "ds-cvs", id: "ds-c-values", role: "group", "aria-label": "Every value" }, [inn]), none = h("small", { cls: "ds-cnote", role: "status", text: "" });
    // past the browser's tallest element the scroll stands for the way through the list, as the grid's does
    var over = function () { return list.length * H > TALL; }, first = function (i) { return over() ? i / Math.max(1, list.length - few()) * (TALL - few() * H) : i * H; };
    function draw() {
      var big = over(), vtop = big ? sc.scrollTop / (TALL - few() * H) * (list.length - few()) * H : sc.scrollTop, s = PORTAL.grid.slice(list.length, H, vtop, few() * H, 4), now = s.first + ":" + s.last + ":" + (big ? sc.scrollTop : 0); if (now === drawn) return; drawn = now;
      var had = inn.contains(document.activeElement) ? document.activeElement.getAttribute("data-i") : null; inn.textContent = ""; CARD.press = CARD.press.filter(function (p) { return hold.indexOf(p) < 0; }); var n0 = CARD.press.length;
      for (var i = s.first; i < s.last; i++) {
        var t = list[i], bar = h("i", { cls: "ds-cbar", "aria-hidden": "true" }, [h("b")]); bar.firstChild.style.width = Math.max(2, Math.round(t.n / f.all[0].n * 100)) + "%";
        var b = inBtn(at, ci, null, [h("span", { cls: "ds-ctn", translate: "no", text: t.name }), bar, h("small", { translate: "no", text: count(t.n) + " \u00b7 " + share(t) })], "ds-ctr", [t.ix]);
        b.setAttribute("data-top", t.name); b.setAttribute("data-i", String(i)); PORTAL.shell.lang.named(b, t.name); b.title = t.name; b.style.height = H + "px"; b.style.top = (big ? sc.scrollTop + i * H - vtop : i * H) + "px"; inn.appendChild(b);
      }
      hold = CARD.press.slice(n0); if (had != null) { var a = inn.querySelector('[data-i="' + had + '"]'); if (a) a.focus({ preventScroll: true }); }
    }
    function lay() { drawn = ""; wide = 0; list.forEach(function (t, i) { if (i < 200) wide = Math.max(wide, (count(t.n) + " \u00b7 " + share(t)).length); }); inn.style.setProperty("--n", wide + "ch"); sc.style.height = Math.min(few(), list.length) * H + "px"; inn.style.height = Math.min(TALL, list.length * H) + "px"; sc.hidden = !list.length; none.textContent = list.length ? "" : "No value holds these words."; none.hidden = !!list.length; sc.scrollTop = 0; draw(); }
    sc.addEventListener("scroll", draw);
    sc.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0, a = d && document.activeElement ? document.activeElement.getAttribute("data-i") : null; if (a == null) return;
      e.preventDefault(); var to = Math.max(0, Math.min(list.length - 1, +a + d)), y = first(to); if (over()) sc.scrollTop = y; else if (y < sc.scrollTop) sc.scrollTop = y; else if (y + H > sc.scrollTop + few() * H) sc.scrollTop = y + H - few() * H;
      draw(); var b = inn.querySelector('[data-i="' + to + '"]'); if (b) b.focus({ preventScroll: true });
    });
    var q = f.all.length > 2 * FEW ? h("input", { type: "search", cls: "ds-cq", id: "ds-c-find", placeholder: "Search values", "aria-label": "Search values" }) : null;
    var look = function () { var t = q && whole() ? q.value.trim().toLowerCase() : ""; list = !whole() ? first5 : t ? f.all.filter(function (x) { return x.name.toLowerCase().indexOf(t) >= 0; }) : f.all; if (q) q.hidden = !whole(); lay(); };
    if (q) q.addEventListener("input", look);
    look(); return h("div", { cls: "ds-ctop" }, [q, sc, none, f.all.length > FEW ? moreBtn("ds-c-every", "vals", ["Show all", h("b", { translate: "no", text: " " + count(f.all.length) })], ["Show fewer"], look) : null]);
  }
  // ---- what more a column's card says (step DC1; the owner's D-27): Where it is used, Formula (a column of the reader's own) and Where it
  // comes from, groups behind the card's Show all since step CC1, worked out as the card is made and never at a scroll, a sort or a key. The rules are PORTAL.sources.uses, formula and
  // origin, on what the shell hands over once (`pages.uses`); each name is a link that opens its place, a column's its card.
  function cardMore(at) {
    var P = PORTAL.shell.pages, id = at.id, key = CARD.key, by = at.prof().by, mk = at.rec.cols.filter(function (c) { return c.kind === "month"; })[0];
    var got = P.uses ? P.uses(id, mk && by[mk.key] ? (by[mk.key].months || []).length : 0) : null, U = got ? S.uses(at.rec, key, got) : null, F = S.formula(at.raw, key), O = S.origin(at.rec, key, got ? got.offers : [], U ? U.joins : []), out;
    var small = function (t, mine) { return h("span", { translate: mine ? "no" : null, text: t }); };
    var link = function (name, href, o) { o = o || {}; var a = h("a", { cls: "ds-pg", href: href, translate: o.word ? null : "no", "data-to": href, text: name }); if (o.act) a.addEventListener("click", o.act); return a; };
    var dash = function (d, tab) { return link(d.name, "#" + d.key, tab == null ? null : { act: function () { PORTAL.kpiLiveOf().tab[d.key] = tab; } }); };      // it opens on that tab
    var colLink = function (k) { var c = at.rec.cols.filter(function (x) { return x.key === k; })[0], b = h("button", { type: "button", cls: "ds-pg", "data-col": k, translate: "no", text: c ? c.label : k }); b.addEventListener("click", function () { CARD.key = k; cardPaint(); var n = document.getElementById("ds-card-x"); if (n) n.focus({ preventScroll: true }); }); return b; };
    var srcLink = function (s) { return link(s.name, "#" + S.route(s.id)); };
    // a list under its small heading: a line each, its link and, quieter, what it is there for
    var list = function (k, head, items) { return items.length ? { ctl: "custom", key: k, id: "ds-c-" + k, make: function () { return h("div", { cls: "ds-ul", "data-uses": k }, [h("small", { cls: "ds-uh", text: head })].concat(items.map(function (x) {
      return h("div", { cls: "ds-ui" }, [x.a].concat(x.said && x.said.length ? [h("small", {}, x.said.reduce(function (o, s, i) { return o.concat(i ? [document.createTextNode(" \u00b7 "), s] : [s]); }, []))] : [])); }))); } } : null; };
    var said = function (k, kids) { return { ctl: "custom", key: k, id: "ds-c-" + k, make: function () { return h("p", { cls: "ds-asaid", "data-more": k }, kids()); } }; };
    var val = function (k, label, text, mine) { return text ? { ctl: "custom", key: k, id: "ds-c-" + k, label: label, half: true, make: function () { return h("span", { cls: "ds-cv", "data-more": k, translate: mine ? "no" : null, text: text }); } } : null; };
    var AS = { measure: "as a measure", grouping: "as a grouping", filter: "as a chart's filter" }, n = 0, rows;
    if (!U) U = { dashboards: [], places: [], joins: [], columns: [], formulas: [], none: true };
    var ds = []; U.dashboards.forEach(function (d) {
      var tabbed = d.tabs.some(function (t) { return t.tab; }), more = (d.filter ? [small("a filter of the page")] : []).concat(d.views.map(function (v) { return h("span", {}, [small("in the saved view"), " ", small(v, true)]); }));
      (d.tabs.length ? d.tabs : [null]).forEach(function (t, i) { ds.push({ a: dash(d, tabbed && t ? t.tab : null), said: (tabbed && t ? [small(t.tab || "Main", !!t.tab)] : []).concat(t ? t.as.map(function (a) { return small(AS[a]); }) : [], i ? [] : more) }); });
    });
    n = U.dashboards.length + U.places.length + U.joins.length + U.columns.length + U.formulas.length;
    rows = [list("dash", "Dashboards", ds),
      list("places", "Slides and other pages", U.places.map(function (p) { return { a: link(p.name, p.href, { word: p.href === "#home" || /^Slide \d+$/.test(p.name) }), said: (p.doc ? [small(p.doc, true)] : []).concat(p.what.map(function (w) { return w.name ? small(w.name, true) : small(w.is === "table" ? "A table" : "A chart"); })) }; })),
      list("joins", "Joined by this column with", U.joins.map(function (j) { return { a: srcLink(j) }; })),
      list("fars", "Formulas that read it", U.formulas.map(function (f) { return { a: srcLink(f), said: [small(f.cols.join(", "), true)] }; })),
      list("cols", "Your columns that read it", U.columns.map(function (c) { return { a: colLink(c.key) }; }))].filter(Boolean);
    if (U.none) rows = [said("unused", function () { return [small(U.unread ? S.UNREAD : "Nothing draws on this column yet.")]; })];
    out = [cardHead("used", "Where it is used")].concat(rows);
    if (F) {
      var cid = at.rec.cols.filter(function (c) { return c.key === key; })[0].own, KW = { fm: "A formula", group: "Combine values", band: "Ranges of a figure", calc: "Calculate" }; out.push(cardHead("made", "Formula"));
      rows = [val("way", "How it is made", KW[F.kind]), said("say", function () { return F.say.map(function (x) { return typeof x === "string" ? document.createTextNode(x) : small(x.n, true); }); })];
      if (F.kind === "group") rows.push(list("made", "Its groups", F.made.slice(0, 12).map(function (g) { return { a: h("b", { translate: "no", text: g.name }), said: [small(g.of.slice(0, 6).join(", ") + (g.of.length > 6 ? ", \u2026" : ""), true)] }; })), val("rest", "What is in no group", F.rest ? "Goes under “" + F.rest + "”" : "Keeps its own name"));
      if (F.kind === "band") rows.push(list("made", "Its ranges", F.made.map(function (g) { return { a: small(g.name) }; })));
      rows.push(list("reads", F.reads.length > 1 ? "The columns it reads" : "The column it reads", F.reads.map(function (k) { return { a: colLink(k) }; })));
      // Change it opens Add a column filled in as this one was made (step DC2); Remove takes it out (`pages.drop`, as its chip's cross does)
      if (P.can()) rows.push({ ctl: "button", key: "change", id: "ds-c-change", half: true, words: "Change it", hint: at.ed ? IN_EDIT : null, off: function () { return at.ed; }, act: function () { if (F.kind === "fm" || F.kind === "calc") calcIn(id, { key: key }); else P.column(id, cid); } }, F.kind !== "fm" && F.kind !== "calc" ? null : { ctl: "button", key: "kind", id: "ds-c-kind", half: true, words: "Change its kind", hint: at.ed ? IN_EDIT : S.needed(U) || (U.columns.length ? "Another column of yours reads it: remove that one first." : null), off: function () { return at.ed || !!S.needed(U) || !!U.columns.length; }, act: function () { P.column(id, cid); } }, { ctl: "button", key: "drop", id: "ds-c-drop", half: F.kind !== "fm" && F.kind !== "calc", words: "Remove the column", confirm: S.needed(U) ? null : "Remove it: click again", hint: at.ed ? IN_EDIT : U.columns.length ? "Another column of yours reads it: remove that one first." : null, off: function () { return at.ed || !!U.columns.length; }, act: function () { P.drop(id, "calc", cid); } });
      // why Change its kind cannot act stands under it in words, for a finger as for a mouse: the chart by its name, or the column that reads it
      if (P.can() && !at.ed && (F.kind === "fm" || F.kind === "calc") && (S.needed(U) || U.columns.length)) rows.push(said("whykind", function () { return [small(S.needed(U) || "Another column of yours reads it: remove that one first.")]; }));
      out = out.concat(rows.filter(Boolean));
    }
    return { n: n, rows: out.concat([cardHead("from", "Where it comes from"),
      val("at", "Its place", "Column " + O.at + " of " + O.of), O.own ? val("own", "Made by", "A column of your own") : null, val("was", "In the file", O.was, true), val("file", "File", O.file, !!at.rec.file),
      list("reads", "Its formulas read", (at.rec.reads || []).filter(function (r) { return r.at === key; }).map(function (r) { return { a: r.route ? link(r.name, "#" + r.route) : small("A data source that is gone"), said: (r.route || !r.name ? [] : [small(r.name, true)]).concat(r.cols.map(function (c) { return small(c, true); })) }; })),
      list("same", "Can be joined by it with", O.same.map(function (s) { return { a: srcLink(s) }; }))]).filter(Boolean) };
  }
  // ---- About this data source (step DH1): the facts the head's line said, as rows of values in the one side panel: the record's own
  // values and words (PORTAL.sources.record), nothing new kept. A second click on the tile, Escape, a click elsewhere or leaving shuts it.
  var ABT = { id: "" };
  // ---- the source's tabs at the foot of its sheet (step MS1a, decisions 9616 to 9631): the row is PORTAL.sheetTabs' (templates/sheettabs.js),
  // what it shows and what its acts do the shell's (`PORTAL.shell.pages.tabs`). A press changes the sheet in place: the address is the
  // tab's own, the column's card shuts, Edit stays on where the tab can be changed; a tab with cells changed and not saved is not left
  // without a word. `tabsPaint` draws the row again where it stands (a tab renamed or moved while the sheet is typed in)
  var TABS = { host: null, id: "", edit: false, focus: "" }, TABS_KEY = "", TABS_H = { src: "", h: 0 };      // TABS_KEY: the tab opened by the keys, which takes the focus once its row is drawn
  // "nothing else moves": the sheet over the row is at least as tall as the tallest tab seen of this source in this visit (`TABS_H`, measured
  // as a tab is left), so the row of tabs stands where it stood when a shorter table shows
  function tabsHost(into, id, edit) {
    var P = PORTAL.shell.pages, over = into.lastElementChild, T = P.tabs ? P.tabs.row(id) : null, many = !!T && T.list.length > 1, foot = over && over.querySelector ? over.querySelector(".gd-efoot") : null;
    // a source of one tab has no row under its sheet (step ER1: while it is edited nothing stands under it but its own last line): the small plus
    // that adds a tab stands at the end of that line, beside + Row and + Column
    TABS = { host: many ? h("div", { cls: "ds-tabs", id: "ds-tabs-host" }) : edit && foot ? h("span", { cls: "ds-tabs ds-tabs-in", id: "ds-tabs-host" }) : null, id: id, edit: edit, focus: TABS_KEY === id ? id : "" }; TABS_KEY = "";
    // several tabs: their row stands right under the sheet, in the view and in Edit alike, and the sheet's own last line (+ Row, + Column, what a
    // save says; in the view its place, kept) under the tabs: nothing between the sheet and its tabs, and nothing jumps as Edit is pressed
    if (TABS.host) { if (many && foot) over.insertBefore(TABS.host, foot); else (many ? into : foot).appendChild(TABS.host); tabsPaint(); } TABS.focus = "";
    if (TABS_H.src !== (T ? T.id : "")) TABS_H = { src: T ? T.id : "", h: 0 }; else if (many && TABS_H.h && over && TABS.host.firstChild) over.style.minHeight = TABS_H.h + "px";
  }
  function tabsLeft() { var over = TABS.host && TABS.host.tagName === "DIV" ? (TABS.host.parentNode.classList.contains("gd-ed") ? TABS.host.parentNode : TABS.host.previousElementSibling) : null; if (over && over.isConnected) TABS_H.h = Math.max(TABS_H.h, Math.round(over.getBoundingClientRect().height)); }
  function tabsPaint() {
    var P = PORTAL.shell.pages, host = TABS.host, id = TABS.id; if (!host || !host.isConnected || !P.tabs || !PORTAL.sheetTabs) return; host.textContent = "";
    var T = P.tabs.row(id), may = TABS.edit && P.can(), one = T.list.length < 2 || !!T.bare;      // `bare`: an empty tab not saved yet stands in hand; its acts come with its first Save
    // cells changed and not saved are this tab's: another tab is opened only once they are saved or let go (nothing typed is lost in silence).
    // One rule (point D12): a name and a place touch no cell, so Rename and Move are free; Add, Copy and Take out, of any tab, ask to save first
    var held = function () { if (typing !== id || !SH.api || !SH.api.can().undo) return false; PORTAL.said.say("Save or cancel your changes on this tab first.", { undo: false }); return true; };
    var row = PORTAL.sheetTabs({ tabs: T.list.map(function (t) { return { id: t.id, name: t.name, note: t.gone }; }), at: id, edit: may, label: "The tabs of " + T.name, icon: icon,
      focus: TABS.focus === id, pick: function (to, byKey) { if (held()) return false; tabsLeft(); cardShut(); if (typing === id) want = to; TABS_KEY = byKey ? to : ""; location.hash = "#" + S.route(to); },
      add: may && !T.bare && P.tabs.add && T.list.length < T.max ? function () { if (!held()) P.tabs.add(id); } : null,
      copy: may && !one && T.list.length < T.max ? function (t) { if (!held()) P.tabs.copy(t).then(function (nid) { if (nid) want = nid; }); } : null, out: may && !one ? function (t) { if (!held()) P.tabs.out(t); } : null,
      move: may && !one ? function (t, to) { P.tabs.move(t, to); } : null, rename: may && !one ? function (t, name) { return P.tabs.rename(t, name); } : null,
      said: function (t) { PORTAL.said.say(t, { undo: false }); } });
    if (row) host.appendChild(row); if (typing === id && EDSAID && EDSAID.line) EDSAID.line();
  }
  // the face of a source (PORTAL.sheetface), of the page that shows and of a tab that is written into a file: how its figures and months are written and which of its rows are data stand here once
  function faceMade(o) {
    var raw = o.raw; return PORTAL.sheetface.of(Object.assign({ figure: figure, month: month, count: count, wait: function (fn) { setTimeout(fn, 0); }, rowsIn: function (rows) { return PORTAL.ingest.page.rowsIn((raw.source && raw.source.file) || "Typed figures.csv", rows, raw.counted === 1, S.headAt(raw), raw); } }, o));
  }
  // a tab's whole table as a sheet's rows, as its own page writes them, in slices so a large one never holds the page (-> a promise of { head, rows }): every row and column, its own names, the reader's own columns too
  function tabOut(id) {
    var P = PORTAL.shell.pages, raw = P.data(id), d = S.derive(raw), face = P.seen ? P.seen(id) : null, F;
    if (S.piled(raw)) return PORTAL.srcout.whole(function (a, z) { return S.sheet(null, { sheet: PORTAL.cells.sheet({ v: 2, rows: raw.typed, plain: 1 }), values: true }); }, 1);      // a sheet that shows fewer rows than its source holds: every row it holds (F342)
    if (!face) return PORTAL.srcout.whole(function (a, z) { return S.sheet(raw, { table: d, from: a, to: z }); }, S.rowsOf(raw));
    F = faceMade({ rec: P.source(id), raw: raw, table: d, seen: face, facts: function () { return null; }, kind: function () { return { is: "dim" }; } }); var s = F.sheet({}, false);
    return PORTAL.srcout.whole(function (a, z) { return PORTAL.srcout.cells(F, raw, s, { from: a, to: z }); }, PORTAL.cells.rows(s) - 1).then(function (t) { var l = PORTAL.cells.merges(s).filter(function (q) { return q[2] * q[3] > 1; }); if (l.length) t.merges = l; return t; });
  }
  function abtOff() { if (!ABT.id) return; ABT.id = ""; var b = box.querySelector("#ds-about"); if (b) b.setAttribute("aria-pressed", "false"); }
  function abtPaint(rec) { PORTAL.late.ask("shell-panel", function () { if (ABT.id) abtPaint0(rec); }); }
  function abtPaint0(rec) {
    var pane = PORTAL.shell.dock("ds-card", "About this data source"); pane.textContent = ""; document.documentElement.setAttribute("data-colcard", "");
    var x = h("button", { type: "button", cls: "ib fa-x", id: "ds-card-x", title: "Close", "aria-label": "Close" }, [icon(IC_X)]); x.addEventListener("click", cardShut);
    pane.appendChild(h("div", { cls: "fa-ph fl-ph ds-cph" }, [h("span", { cls: "ds-cic" }, [PORTAL.icons.node({ name: "info", weight: 1.9 })]), h("b", { cls: "fl-pn", id: "ds-card-name", text: "About this data source" }), x]));
    var host = h("div", { cls: "fa-pb", id: "ds-facts" }), Q = PORTAL.shell.pages, kept = Q.can() && Q.editable ? Q.editable(rec.id) : null; pane.appendChild(host);
    // its file as the line says it: what stands before the rows, the columns and when it was read
    var m = rec.meta.split(" \u00b7 "), file = m.slice(0, m.length - (rec.when ? 3 : 2)).join(" \u00b7 ");
    var TB = PORTAL.shell.pages.tabs ? PORTAL.shell.pages.tabs.row(rec.id) : null;
    var d0 = PORTAL.shell.pages.data ? PORTAL.shell.pages.data(rec.id) : null, fmCame = d0 && d0.source && d0.source.fm && d0.source.fm.n ? d0.source.fm : null;
    var row = function (k, label, text, o) { return text ? { ctl: "custom", key: k, id: "ds-a-" + k, label: label, make: function () { return h("span", Object.assign({ cls: "ds-cv", "data-fact": k, text: text }, o || {})); } } : null; };
    var said = function (k, idn, kids, at) { return { ctl: "custom", key: k, id: "ds-a-" + k, wide: true, make: function () { return h("p", { cls: "ds-asaid", id: idn, "data-fact": k, "data-state": at }, kids()); } }; };
    var secs = [
      { id: "ds-a-of", title: "Its file", rows: [row("file", "File", file, { id: "ds-meta", translate: rec.file ? "no" : null }), row("when", "Loaded", rec.when), row("watch", "Newer files", rec.watch)] },
      { id: "ds-a-in", title: "Its table", rows: [row("rows", "Rows", count(rec.rows)), row("cols", "Columns", count(rec.cols.length)), row("holds", "What it holds", rec.holds),
        // a workbook's formulas that came in with the file (step MS1b): how many, how many keep the file's figure, and the functions the app does not know
        fmCame ? row("formulas", "From the file", S.formulasSaid(fmCame) + (S.formulasWhy(fmCame) ? " " + S.formulasWhy(fmCame) : "")) : null,
        (rec.reads || []).length ? { ctl: "custom", key: "reads", id: "ds-a-reads", label: "Its formulas read", make: function () { var seen = {}; return h("span", { cls: "ds-cv", "data-fact": "reads" }, rec.reads.filter(function (r) { var k = r.route || r.name; return seen[k] ? false : (seen[k] = 1); }).reduce(function (l, r) { return l.concat(l.length ? [document.createTextNode(", ")] : [], [r.route ? h("a", { cls: "ds-pg", href: "#" + r.route, translate: "no", text: r.name }) : h("span", {}, (r.name ? [h("span", { translate: "no", text: r.name }), document.createTextNode(" \u00b7 ")] : []).concat(h("span", { text: "A data source that is gone" })))]); }, [])); } } : null] },
      // each tab with its rows (step MS1a); one whose sheet the newest file no longer holds says so
      { id: "ds-a-tabs", title: "Its tabs", rows: TB && TB.list.length > 1 ? TB.list.map(function (t) { return { ctl: "custom", key: "tab-" + t.id, id: "ds-a-tab-" + t.id, label: t.name, make: function () { return h("span", { cls: "ds-cv", "data-fact": "tab" }, [h("span", { text: count(t.rows) + (t.rows === 1 ? " row" : " rows") })].concat(t.gone ? [document.createTextNode(" \u00b7 "), h("span", { text: "not in the newest file" })] : [])); } }; }) : [] },
      // draft or in use, and whether it was edited by hand (step DA4c1): the record's own words, each a text of its own
      { id: "ds-a-st", title: "Its state", rows: [rec.stateSaid && rec.stateSaid.length ? said("state", "ds-state", function () { return rec.stateSaid.map(function (t) { return /^\s+$/.test(t) || t === ", " ? document.createTextNode(t) : h("span", { text: t }); }); }, rec.state) : null,
        kept && kept.looks ? said("kept", "ds-kept", function () { return [h("span", { text: kept.kept })]; }) : null,      // why its data is not typed in here, in Edit's own words (step OE1)
        rec.edited ? said("edited", "ds-edited", function () { return [h("span", { text: rec.edited })]; }) : null] }
    ].map(function (s) { s.rows = s.rows.filter(Boolean); return s; }).filter(function (s) { return s.rows.length; });
    var pn = PORTAL.panel.build(host, secs, { get: function () { return ""; }, set: function () {} }, { kind: "about" }); if (pn && pn.paint) pn.paint();
    var b = box.querySelector("#ds-about"); if (b) b.setAttribute("aria-pressed", "true");
  }
  // ---- checks on a data source (plan step DA5a; the owner's observation 59 (h): "bad data is marked, never blocks"; "a check is picked,
  // never written"). The rules are PORTAL.datarules (templates/datarules.js): what the one profile supports is proposed, each a line in
  // plain words with a switch, worked out before it is kept; a check switched on is kept with the record by the shell's one act
  // (`pages.checks`) and the page is drawn again in place. A column's card lists its own, and nothing else does (step CC1: the head's
  // button Checks and its panel of every column are deleted); Show them shows a check's rows alone through the grid's own rule (`only`), its chip's cross lets them go. Nothing is changed, nothing blocks.
  // The issues are worked out once per list of rows and list of checks (the ledger's `once`).
  function chkWays(rec) { var L = {}; rec.cols.forEach(function (c) { L[c.key] = c.label; }); return { label: function (k) { return L[k] == null ? String(k) : L[k]; }, count: count, figure: function (k, v) { return figure(v); } }; }
  function chkSaid(rec, issue) { var DR = PORTAL.datarules, c = rec.checks.filter(function (x) { return x.id === issue.id; })[0], w = chkWays(rec); return (c ? DR.say(c, w) : "Check") + ": " + DR.found(issue, w); }
  // a column's health for its head's slot: of its kept checks, what was found, else that they hold
  function chkBands(rec, cols) {
    var by = {}, at = {}, DR = PORTAL.datarules, w = chkWays(rec); (rec.issues || []).forEach(function (x) { at[x.id] = x; });
    (rec.issues ? rec.checks : []).forEach(function (c) {
      var x = at[c.id]; if (!x) return; var b = by[c.col] || (by[c.col] = { t: "ok", n: 0, said: [] }); b.n++;
      if (x.n) { b.t = "found"; b.said.push(DR.say(c, w) + ": " + DR.found(x, w)); }
    });
    Object.keys(by).forEach(function (k) { var b = by[k]; by[k] = { t: b.t, text: b.t === "found" ? b.said.join(" \u00b7 ") : b.n === 1 ? "Its check passes" : "Its " + count(b.n) + " checks pass" }; });
    return by;
  }
  // the lines a column's card lists with their issues, worked out once for the rows shown
  function chkOf(at, col) {
    var DR = PORTAL.datarules, none = { lines: [], at: {} }; if (!DR || !Array.isArray(at.raw.rows)) return none;
    var pr = at.prof(), mine = function (c) { return c.col === col; }, all = DR.all(pr, at.rec.checks).filter(mine);
    var iss = all.length ? PORTAL.ledger.once(at.raw.rows, "checks:" + JSON.stringify([all, at.raw.calc || 0]), function () { return { issues: DR.check(at.table, all) }; }).issues : [], by = {};
    iss.forEach(function (x) { by[x.id] = x; });
    return { lines: DR.lines(pr, at.rec.checks, iss, chkWays(at.rec)).filter(mine), at: by };
  }
  function chkOn(at, k) { return at.rec.checks.some(function (c) { return c.id === k; }); }
  function chkSet(at, k, v) {
    var P = PORTAL.shell.pages, l = chkOf(at, k.slice(k.indexOf(":") + 1)).lines.filter(function (x) { return x.id === k; })[0]; if (!P.checks || !P.can()) return;
    var list = at.rec.checks.filter(function (c) { return c.id !== k; }); if (v && l) list.push(l.check);
    P.checks(at.id, list);
  }
  function chkSum(ls) {
    var f = 0, on = 0; ls.forEach(function (l) { if (l.on) { on++; if (l.n) f++; } });
    return f ? (f === 1 ? "1 found something" : count(f) + " found something") : on ? count(on) + " on" : "None on";
  }
  // a check a row of the panel: its words with its switch; under one that finds something, how many rows and Show them
  function chkRows(at, ls) {
    var P = PORTAL.shell.pages, can = P.can() && !!P.checks, rows = [];
    ls.forEach(function (l) {
      var idn = "ds-k-" + l.id.replace(/[^A-Za-z0-9_-]/g, "-");
      rows.push({ ctl: "switch", key: l.id, id: idn, words: l.text, off: function () { return !can || at.ed; } });
      if (l.n) rows.push({ ctl: "custom", key: l.id + "@found", id: idn + "-found", wide: true, make: function () {
        var b = h("button", { type: "button", cls: "tb ds-cbtn ds-kshow", id: idn + "-show", text: "Show them" });
        if (at.ed) grey(b, { ok: false, why: IN_EDIT }); else b.addEventListener("click", function () { var x = chkOf(at, l.col).at[l.id]; if (x && shown === at) at.api.only(x.rows, l.text + ": " + l.found, l.id); });
        return h("div", { cls: "ds-kf", "data-check": l.id }, [h("span", { cls: "ds-kn", text: l.found }), b]);
      } });
    });
    return rows;
  }
  // Escape, a click elsewhere (not the card, its menu, a window over the page or a column's head: its sort and filter keep the card) and
  // leaving the page shut the card
  document.addEventListener("keydown", function (e) { if (e.key !== "Escape" || typing || (!CARD.key && !ABT.id) || document.querySelector(".pz-back, .pz-card")) return; cardShut(); }, true);
  // (step TE2d) The page is wider without the card, so it never goes while a press is on its way: a tool of the page acts first (`toolsFirst`), and a cell or a letter pressed is
  // chosen where it stood (the choice shuts a column's card, `colChosen`; About goes as the press ends)
  document.addEventListener("pointerdown", function (e) {
    if (typing || (!CARD.key && !ABT.id)) return; var path = e.composedPath ? e.composedPath() : [e.target], is = function (f) { return path.some(function (n) { return n && n.nodeType === 1 && f(n); }); };
    if (is(function (n) { return n.id === "ds-card" || n.id === "ds-tools" || (n.classList && (n.classList.contains("gd-hd") || n.classList.contains("gd-pop") || n.classList.contains("mn") || n.classList.contains("pz-card") || n.classList.contains("dvd"))); })) return;
    if (is(function (n) { return n.id === "ds-fig-grid"; }) && is(function (n) { return n.tagName === "TD" || n.tagName === "TH"; })) { if (ABT.id) window.addEventListener("pointerup", function () { setTimeout(function () { if (ABT.id) cardShut(); }, 0); }, { once: true }); return; }
    cardShut();
  }, true);
  // a tool pressed while a card stands: Edit takes the column's card along, About changes the card itself, any other shuts it as it begins, so what it opens
  // stands where the tool then is; one that is greyed says why and the card stays
  function toolsFirst(el) {
    el.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b || typing || (!CARD.key && !ABT.id) || b.getAttribute("aria-disabled") === "true" || /^ds-(figures|about)$/.test(b.id)) return; cardShut(); }, true); return el;
  }
  // (step FV2b) On a phone's width the page's tools stand on one line, as they do while the data is edited, so Edit moves nothing and leaves no empty band: what
  // finds no room stands in the three dots at the line's end, one that cannot act first, then the seldom used; Edit always stays, greyed too
  var LEAVE = ["ds-versions", "ds-rename", "ds-kinds", "ds-link", "ds-column", "ds-drive", "ds-restore", "ds-copy", "ds-download", "ds-newer"], LINE = null;
  function toolsLine(el, tool) {
    var all = Array.prototype.slice.call(el.children), wide = -1, grey = function (b) { return b.getAttribute("aria-disabled") === "true"; };
    var more = tool("ds-more", "More", ["M5 12h.01", "M12 12h.01", "M19 12h.01"], function () { PORTAL.menu.open({ by: more, side: "end", id: "ds-more-menu", label: "More", rows: all.filter(function (b) { return b.hidden; }).map(function (b) {
      return { k: b.id.slice(3), ic: b.querySelector("svg").cloneNode(true), t: b.getAttribute("aria-label"), dim: grey(b), title: grey(b) ? b.title : null, fn: function () { b.click(); } }; }) }); }); more.setAttribute("aria-haspopup", "menu");
    function fit() {
      if (!el.isConnected || !el.clientWidth || el.clientWidth === wide) return; wide = el.clientWidth; all.forEach(function (b) { b.hidden = false; }); more.remove(); if (!matchMedia("(max-width:640px)").matches) return;
      var gap = parseFloat(getComputedStyle(el).columnGap) || 0, room = Math.floor((wide + gap) / (all[0].offsetWidth + gap)), out = all.filter(function (b) { return grey(b) && b.id !== "ds-figures"; }).concat(LEAVE.map(function (k) { return all.filter(function (b) { return b.id === k && !grey(b); })[0]; }).filter(Boolean)); if (all.length <= room) return;
      out.slice(0, all.length - room + 1).forEach(function (b) { b.hidden = true; }); el.appendChild(more);
    }
    if (LINE) LINE.disconnect(); fit(); LINE = new ResizeObserver(fit); LINE.observe(el);
  }
  // ---- A file's table worked as a look (step DA4e1, decisions 9240 to 9249; the owner, D-6: "hide and unhide, widths with auto-fit, row
  // height (Compact, Normal, Tall on a file's table), columns moved"; "A layout is a look, never data."). The look is values by the
  // columns' keys (PORTAL.sources.look, the one rule: every act values in, values out), kept with the source's record by the shell's one
  // act (`pages.look`: the head alone is written, no dashboard is drawn again) and handed to the one grid as what `apply` gives
  // (`api.look`: its head and the rows in view drawn again; no order, no column, no profile asked). The grid says what a head was
  // asked by the mouse or the finger (`lookSaid`: its edge dragged, a double click on the edge, the head dragged, a right click or a
  // long press); the column's card and the head's menu say the same acts (`lookDo`). One line of the one Undo (PORTAL.history) holds
  // the looks as they were, for the visit: Ctrl+Z, Ctrl+Y and the two buttons beside the rows' rail.
  var LK = { id: "", look: {}, keys: [], line: null, ui: null, on: false, menu: null };
  var LOOK_IC = { hide: ["M3 3l18 18", "M10.6 6.2A9.6 9.6 0 0 1 12 6c5 0 9 6 9 6a15 15 0 0 1-3 3.4", "M6.3 7.7A15 15 0 0 0 3 12s4 6 9 6c1.2 0 2.3-.3 3.3-.8"], fit: ["M4 5v14", "M20 5v14", "M8 12h8", "M10.5 9.5L8 12l2.5 2.5", "M13.5 9.5L16 12l-2.5 2.5"], hold: ["M4 4h6v16H4z", "M14 8h6", "M14 12h6", "M14 16h6"],
    left: ["M19 12H5", "M11 6l-6 6 6 6"], right: ["M5 12h14", "M13 6l6 6-6 6"], undo: ["M9 14L4 9l5-5", "M4 9h10a6 6 0 0 1 0 12h-3"], redo: ["M15 14l5-5-5-5", "M20 9H10a6 6 0 0 0 0 12h3"],
    compact: ["M4 6h16", "M4 10h16", "M4 14h16", "M4 18h16"], normal: ["M4 7h16", "M4 12h16", "M4 17h16"], tall: ["M4 6h16", "M4 18h16"] };
  // where a column stands in the look: its place among the columns shown, how many show, whether the hold ends at it
  // while the cells are typed in the look is the sheet's own as it stands (step TE2d): the same acts, each a step of its one Undo, read off it as it is saved
  function lookEd(key) { var F = shown.F, X = PORTAL.cells, s = shown.api.sheet(), l = X.columns(s, true), p = l.indexOf(F.place(s, F.slot(key))); return { p: p, n: l.length, held: p >= 0 && F.hold === p + 1, hidden: F.keys.filter(function (k) { var c = F.place(s, F.slot(k)); return c >= 0 && l.indexOf(c) < 0; }), c: l[p], l: l }; }
  function lookAt(key) { if (shown && shown.ed) return lookEd(key); var ap = S.look.apply(LK.keys, LK.look), p = ap.cols.map(function (c) { return c.key; }).indexOf(key); return { p: p, n: ap.cols.length, held: p >= 0 && ap.hold === p + 1, hidden: ap.hidden }; }
  function lookMenuShut() { if (LK.menu) LK.menu.shut(); }
  // a head's menu, the one menu where the pointer stands: the card's three, in its words
  function lookMenu(key, at) {
    var lk = lookAt(key), row = function (k, words, off) { return { id: "ds-lk-" + k, ic: LOOK_IC[k], t: words, off: off, fn: function () { lookDo(k, key); } }; };
    lookMenuShut(); LK.menu = PORTAL.menu.open({ at: at, cls: "ds-cmenu", id: "ds-lk", label: "This column's look", shut: function () { LK.menu = null; },
      rows: [row("hide", "Hide this column", lk.n < 2), row("fit", "Fit its width"), row("hold", lk.held ? "Let the held columns go" : "Hold the columns up to here", !lk.held && lk.p >= lk.n - 1), null, { id: "ds-lk-sort", ic: SORT_IC, t: "Sort by several columns\u2026", fn: function () { sortOpen(at, key); } }] });
  }
  // the hidden columns by name, each with its switch: switched on it shows again
  function hidMenu(btn) {
    var names = {}, F = shown.F, X = PORTAL.cells; F.keys.forEach(function (k) { var c = F.place(shown.api.sheet(), F.slot(k)); names[k] = c < 0 ? k : String(X.shows(shown.api.sheet(), 0, c)).trim() || "Column " + PORTAL.formula.colAZ(c); });
    var rows = lookAt("").hidden.map(function (k, i) {
      var sw = h("input", { type: "checkbox", id: "ds-hid-" + i, "aria-label": "Show the column " + names[k] }); sw.addEventListener("change", function () { lookMenuShut(); lookDo("show", k); });
      return h("label", { cls: "mn-r", "data-col": names[k] }, [h("span", { translate: "no", text: names[k] }), sw]);
    });
    LK.menu = PORTAL.menu.open({ by: btn, cls: "ds-cmenu", id: "ds-hid-menu", label: "Hidden columns", rows: rows, shut: function () { LK.menu = null; } });
  }
  // as wide as its heading and its first 1,000 rows need, by the sheet's own fitting rule (PORTAL.cells.letters, wide); the one rule of the
  // look holds it at 4 inches (`fit`): no column is asked of the record
  function lookFit(key) {
    var s = shown.api.sheet(), X = PORTAL.cells, c = shown.F.place(s, shown.F.slot(key)); PORTAL.ledger.did("lookFit");
    return X.wide(Math.max(String(X.shows(s, 0, c)).length + 9, X.letters(s, c, 1, 1000) + 1));
  }
  function lookDo(k, key) {
    var L = S.look, lk = lookAt(key), F = shown && shown.F; if (!shown || shown.id !== LK.id || (lk.p < 0 && k !== "show" && k !== "showAll")) return;
    if (shown.ed) {
      var api = shown.api, s = api.sheet(), box = function (c) { return { r0: 0, r1: PORTAL.cells.rows(s) - 1, c0: c, c1: c }; };
      if (k === "hide") api.act({ k: "hide", what: "col", box: box(lk.c) }); else if (k === "show") api.act({ k: "show", what: "col", box: box(F.place(s, F.slot(key))) }); else if (k === "showAll") api.act({ k: "show", what: "col" });
      else if (k === "fit") api.fit(lk.c, lk.c); else if (k === "hold") { F.hold = lk.held ? 0 : lk.p + 1; api.set(api.sheet(), { hold: F.hold }); } else if (k === "left") api.move("col", lk.c, lk.c, PORTAL.cells.stepTo(s, "col", lk.c, lk.c, false)); else if (k === "right") api.move("col", lk.c, lk.c, PORTAL.cells.stepTo(s, "col", lk.c, lk.c, true));
      lookBar(); lookCard(); return;
    }
    if (k === "hide") lookPut(L.hide(LK.look, LK.keys, key)); else if (k === "show") lookPut(L.show(LK.look, LK.keys, key)); else if (k === "showAll") lookPut(L.showAll(LK.look, LK.keys));
    else if (k === "fit") lookPut(L.fit(LK.look, LK.keys, key, lookFit(key)));
    else if (k === "hold") lookPut(L.hold(LK.look, LK.keys, lk.held ? 0 : lk.p + 1));
    else if (k === "left" || k === "right") {      // past a closed group, never into it (step GR1)
      var X1 = PORTAL.cells, s1 = shown.api.sheet(), c1 = F.place(s1, F.slot(key)), l1 = X1.columns(s1, true), to1 = X1.stepTo(s1, "col", c1, c1, k === "right"); if (to1 < 0) return; while (to1 < X1.cols(s1) && l1.indexOf(to1) < 0) to1++;
      lookSaid({ k: "move", ids: [F.slot(key)], to: to1 >= X1.cols(s1) ? null : X1.colId(s1, to1) });
    }
  }
  function lookRows(v) { if (shown.ed) { shown.F.rows = v; shown.api.set(shown.api.sheet(), { rows: v }); lookCard(); } else lookPut(S.look.rows(LK.look, LK.keys, v)); }
  // what the grid says a head was asked: columns by their numbers
  function lookSaid(a) {
    if (!shown || shown.id !== LK.id) return; if (a.k === "move") { var s2 = shown.api.sheet(), p2 = a.ids.map(function (x) { return shown.F.place(s2, x); }), no2 = PORTAL.cells.tornBy(s2, { k: "move", what: "col", from: Math.min.apply(null, p2), to: Math.max.apply(null, p2), at: a.to == null ? PORTAL.cells.cols(s2) : shown.F.place(s2, a.to) }); if (no2) { PORTAL.shell.say(no2); return; } }      // (step FN2) never a part of an answer without the rest
    var L = S.look, l = LK.look, keys = a.ids.map(shown.F.key), to = a.to == null ? null : shown.F.key(a.to);
    if (a.k === "fit") { keys.forEach(function (k) { l = L.fit(l, LK.keys, k, lookFit(k)); }); lookPut(l); return; } if (a.k === "hide" || a.k === "show") { keys.forEach(function (k) { l = L[a.k](l, LK.keys, k); }); lookPut(l); return; }
    keys.forEach(function (k) { if (a.k === "size") l = L.size(l, LK.keys, k, a.v); else if (a.k === "move") { var names = L.apply(LK.keys, l).cols.map(function (c) { return c.key; }); l = L.move(l, LK.keys, k, to == null ? names.length : names.indexOf(to)); } }); lookPut(l, false, a.k === "move" ? tiesMoved(a.ids, a.to) : null);
  }
  // the right click in what is read: a column's look, else what is chosen is copied; nothing there changes a cell
  // Only this value (step FL2, D40): the filter of the cell in hand's column by what that cell shows, as a tick in the column's own list would put it on, or a figure as both its ends -> { why } or { c, g }
  function onlyOf(at) {
    var X = PORTAL.cells, s = at.api.sheet(), cur = at.api.chosen().cur, r = cur[0], c = cur[1], slot = X.colId(s, c), t, k, O, key = null, F0 = PORTAL.filters.bare; if (r < 1 || r >= X.rows(s) || r === X.footRow(s)) return { why: "Press a cell with a value first." };
    k = sortKind(at, s, c); t = String(X.shows(s, r, c)).trim(); if (k === "num") { var x = X.rules.tfig(X.cell(s, r, c)); return x ? { c: c, g: { min: x.v, max: x.v } } : { why: "This cell holds no figure." }; }
    O = at.ed ? X.offer(s, c, k, true) : at.F.offer(slot); var say = at.ed ? X.writes(s, c) : O.text, walk = function (l) { (l || []).forEach(function (y) { if (Array.isArray(y[2])) walk(y[2]); if (key === null && (String(y[0]) === t || F0(String(say(y[0])).trim()) === F0(t))) key = y[0]; }); }; walk(O.list); return key === null ? { why: "This cell holds no value to look for." } : { c: c, g: { in: [String(key)] } };
  }
  function onlyRow(at, id) { var o = onlyOf(at), no = !o.why && !at.ed && at.F.whyOrder ? at.F.whyOrder("filter") : !o.why && at.ed ? PORTAL.cells.why(at.api.sheet(), { k: "filter", c: o.c, f: { k: "v", v: [] }, head: 1 }) : o.why || ""; return { id: id, ic: ["M4 5h16l-6 7.5V19l-4-2v-4.5z", "M17 16h4"], t: "Only this value", dim: !!no, title: no || null, fn: function () { if (no) { PORTAL.shell.say(no); return; } at.api.filterTo(o.c, o.g); } }; }
  function readMenu(at) {
    var key = shown ? colOfSel(shown) : ""; if (key && LK.on) { lookMenu(key, at); return; } lookMenuShut();
    LK.menu = PORTAL.menu.open({ at: at, cls: "ds-cmenu", id: "ds-rd", label: "What can be done with what is chosen", shut: function () { LK.menu = null; }, back: function () { if (shown) shown.api.stand(); }, rows: [{ id: "ds-rd-copy", ic: ["M9 9h11v11H9z", "M5 15V4h11"], t: "Copy", fn: function () { copied(false); } }].concat(shown ? [onlyRow(shown, "ds-rd-only")] : []) });
  }
  // one change of the look: a step of the line (not when a step is taken back or given again), the grid drawn by it, then kept
  // a column moved in the view joins or leaves a group as it does in Edit, by the same act (step GR1): the groups of columns after it, by their own numbers; null: none stand there
  function tiesMoved(ids, to) {
    var X = PORTAL.cells, s = shown.api.sheet(), F = shown.F, a = F.place(s, ids[0]), z = F.place(s, ids[ids.length - 1]); if (!X.ties(s).c.length) return null;
    return X.folded(X.act(s, { k: "move", what: "col", from: Math.min(a, z), to: Math.max(a, z), at: to == null ? X.cols(s) : F.place(s, to) })).c;
  }
  var TIED = new WeakMap();      // the groups of columns as they stood with each look of the line of Undo
  function lookPut(next, back, ties) {
    var at = shown; if (!at || at.id !== LK.id) return; var X = PORTAL.cells, had = X.folded(at.api.sheet()).c; if (had.length || TIED.has(LK.look)) TIED.set(LK.look, had); if (back) ties = TIED.get(next) || null;
    next = S.look.clean(next, LK.keys); var was = LK.look; if (JSON.stringify(next) === JSON.stringify(was)) return;
    LK.look = next; var own9 = JSON.stringify(next.mine) !== JSON.stringify(was.mine), tot9 = JSON.stringify(next.tot) !== JSON.stringify(was.tot); at.F.setMine(next.mine); if (!back) { LK.line.push(was); LK.at = Date.now(); LKT.set(was, LK.at); LKR.set(was, counts()); }
    var ap = S.look.apply(LK.keys, next), known = JSON.parse(JSON.stringify(next)); at.F.rows = next.rows; at.F.hold = ap.hold; at.api.set(at.F.sheet(next), { hold: ap.hold, rows: ap.rows, ties: ties }); if (own9) at.api.sortBy(at.api.levels()); lookBar();
    lookCard(); if (!LK.on) return;      // (a reader who may change nothing sees a hidden column for the visit)
    ["order", "hide"].forEach(function (k) { if (known[k]) known[k] = known[k].filter(function (x) { return x.charAt(0) !== "#"; }); }); ["cw", "wear", "top", "end", "mine", "per"].forEach(function (n) { Object.keys(known[n] || {}).forEach(function (k) { if (k.charAt(0) === "#") delete known[n][k]; }); });      // (a column the record does not know is laid so for the visit)
    var kept = PORTAL.shell.pages.look(at.id, known); if (ties) kept.then(function () { PORTAL.shell.pages.fold(at.id, Object.assign(X.folded(at.api.sheet()), { c: ties, all: true })); }); if (tot9) kept = kept.then(function () { PORTAL.dataAgain(true); }); return kept;
  }
  // what a person chose for figures of their own, { key: "sum" | "avg", "div" (what a division is by itself: no choice is kept, step R-Total-3) } (step R-Total-1, decision 10205): a step of the look's line as an order of one's own is, so Undo and Redo have it; the page is drawn anew once it is kept
  function totPut(t) { return lookPut(Object.assign({}, LK.look, { tot: Object.assign({}, LK.look.tot, t), per: Object.keys(LK.look.per || {}).reduce(function (o, k) { if (!(k in t)) o[k] = LK.look.per[k]; return o; }, {}) })) || Promise.resolve(); }      // (a kind chosen by hand is theirs from now on: step R-Total-2)
  // (a step taken while another table of the sheet was counted gives back all but the Kind chosen there and a column made a per cent: those are their own table's, step R-Read-1)
  function counts() { var x = (PORTAL.shell.pages.data(LK.id) || {}).source || {}; return x.tables ? x.tables.at : null; }
  function lookBack(redo) { if (!LK.line || !LK.on) return; var now = function () { LKT.set(LK.look, Date.now()); LKR.set(LK.look, counts()); return LK.look; }, st = redo ? LK.line.redo(now) : LK.line.undo(now); if (st) lookPut(LKR.has(st) && LKR.get(st) !== counts() ? PORTAL.ingest.page.lookOf(st, LK.look) || {} : st, true); }
  // the look changed or its line did: the column's card painted in place, so its scroll and the caret stay; a column hidden has no card
  function lookCard() { if (shown && shown.ed) { if (SH.pane) sheetPane(); return; } if (!CARD.key || CARD.id !== LK.id) return; if (lookAt(CARD.key).p < 0) cardShut(); else if (CARD.pn && CARD.pn.paint) CARD.pn.paint(); }
  // ---- the filter and the order as they stand are kept for this person on this device, and named views of them (step FL2, D41; PORTAL.sheetviews): the panel is the dashboards' and slides' own (PORTAL.sviews.open)
  var VIEWS_IC = ["M12 4l8 4-8 4-8-4z", "M4 12l8 4 8-4", "M4 16l8 4 8-4"];
  function viewsBtn() { var b = h("button", { type: "button", cls: "btn ds-sort", id: "ds-views", "aria-haspopup": "dialog", "aria-label": "Saved views", title: "This filter and this order, kept under a name" }, [icon(VIEWS_IC), h("span", { text: "Saved views" })]); b.addEventListener("click", function (e) { e.stopPropagation(); viewsOpen(b); }); return b; }
  function plainOf(at) { return keepAs({ F: at.F, cols: at.cols, api: { state: { q: "", key: -1, dir: 1, filters: at.F.start, only: null } } }).st; }      // as the source opens by itself: the filters its sheet keeps, its own order
  function viewKeep() { var at = shown; if (!at || at.ed || !at.api || at.id !== idNow() || !at.api.el.isConnected) return; sortLit(at.api); var st = keepAs(at).st, plain = plainOf(at); plain.filters.forEach(function (x) { if (!st.filters.some(function (f) { return f[0] === x[0]; })) st.filters.push(x); });      // a filter the sheet itself keeps is lifted for the visit alone (step TE2d)
    PORTAL.sheetviews.keep(at.id, PORTAL.sheetviews.same(st, plain) ? null : st); }
  function viewShow(st) {      // -> what of it is not in the data any more, in words
    var at = shown, a = at.api, n = PORTAL.sheetviews.state(st), o; n.kept = startOf(at.F); o = backAs({ st: n }, at); a.state.filters = o.filters; a.state.only = null; a.state.q = ""; var f = root.getElementById("ds-find"); if (f) f.value = "";
    a.sortBy(o.key >= 0 ? [[o.key, o.dir, o.how]].concat(o.then || []) : []); sortLit(a);
    var gone = n.filters.length - Object.keys(o.filters).length + (n.key ? 1 + n.then.length : 0) - (o.key >= 0 ? 1 + (o.then || []).length : 0); if (gone > 0) PORTAL.shell.say("A part of this view is left out: its column or its values are not in the data any more.");
  }
  function viewsOpen(btn) {
    var at = shown, V = PORTAL.sheetviews, id = at && at.id; if (!at || !at.api || at.ed) return; var name = function (k) { var s = at.F.slot(k), c = s < 0 ? -1 : PORTAL.cells && at.F.place(at.api.sheet(), s); return c < 0 ? "" : String(PORTAL.cells.shows(at.api.sheet(), 0, c)).trim(); };
    var L = PORTAL.shell.lang.t, sub = function (st) { var s = V.said(st, name); return [s.filters.length ? L("Filter:") + " " + s.filters.join(", ") : "", s.order.length ? L("Order:") + " " + s.order.join(", ") : ""].filter(Boolean).join(" \u00b7 ") || L("Every row, in the order of the data"); };
    PORTAL.sviews.open({ h: h, icon: icon, by: btn, host: root, title: "Saved views of these rows", note: "A view keeps the filter and the order of these rows, for you, on this device. No row, no figure and no dashboard is changed by it.",
      views: function () { var now = keepAs(shown).st, plain = plainOf(shown); return [{ id: "", name: "Standard", on: V.same(now, plain), sub: sub(plain) }].concat(V.get(id).views.map(function (v) { return { id: v.id, name: v.name, on: V.same(now, v.st), sub: sub(v.st) }; })); },
      show: function (i) { viewShow(i < 0 ? plainOf(shown) : V.get(id).views[i].st); }, save: function (n, fresh, into) { var r = V.save(id, n, keepAs(shown).st, { fresh: fresh, into: into }); return r.why ? L(r.why) : true; },
      name: function (i, n) { V.rename(id, i, n); }, drop: function (i) { V.drop(id, i); }, again: function () {} });
  }
  function dyeHex(n) { return PORTAL.canvas.ink(n, PORTAL.canvas.palette()) || ""; }
  function dyeSaid(k) { return PORTAL.dyes.say(k, dyeHex); }
  // ---- first by, then by, and a column's own order (step FL2, D35 and D36; PORTAL.sortcard): the levels are the sheet's, the order of one's own the column's (the look's `mine`, so a step of its line of Undo; typed in, kept by Save)
  var SORT_IC = ["M6 5v14", "M3 16l3 3 3-3", "M12 6h9", "M12 12h6", "M12 18h3"], SORT = null;
  function sortBtn() { var b = h("button", { type: "button", cls: "btn ds-sort", id: "ds-sort", "aria-haspopup": "dialog", "aria-label": "Sort", title: "Sort by one or several columns" }, [icon(SORT_IC), h("span", { text: "Sort" })]); b.addEventListener("click", function (e) { e.stopPropagation(); sortOpen(b); }); return b; }
  function sortLit(api) { if (!SORT) return; var n = api.levels().length; SORT.classList.toggle("on", n > 0); }
  function sortKind(at, s, c) { var k = at.kindOf(c); return k === "month" ? "month" : k === "sum" || k === "avg" || k === "num" ? "num" : "text"; }
  function sortOpen(by, key) {
    if (!shown || !shown.api) return; if (!PORTAL.panel || !PORTAL.fieldBoxes || !PORTAL.filterways) { PORTAL.late.ask("shell-filterways", function () { if (shown && shown.api) sortOpen(by, key); }); return; }
    var at = shown, F = at.F, X = PORTAL.cells, sheet = function () { return at.api.sheet(); }, no = !at.ed && F.whyOrder ? F.whyOrder("sort") : ""; if (no) { PORTAL.shell.say(no); return; }
    var place = function (slot) { return F.place(sheet(), slot); };
    PORTAL.sortcard.open({ by: by && by.nodeType ? by : null, at: by && !by.nodeType ? by : null, plain: !at.ed || !!at.kept, hand: key ? F.slot(key) : null,
      heads: function () { var s = sheet(); return X.columns(s, true).filter(function (c) { return !X.bare(s, c); }).map(function (c) { return { id: X.colId(s, c), t: String(X.shows(s, 0, c)).trim() || PORTAL.shell.lang.t("Column") + " " + PORTAL.formula.colAZ(c), kind: sortKind(at, s, c), icon: F.kind(X.colId(s, c), String(X.shows(s, 0, c)), []).icon || SORT_IC }; }); },
      levels: function () { return at.api.levels(); }, order: function (l) { var on = at.api.sortBy(l); if (!at.ed) sortLit(at.api); return on; }, why: function () { return at.api.why(); },
      own: function (slot) { return F.mine[slot] || null; }, dyes: function (slot) { var c = place(slot); return c < 0 ? [] : (at.ed ? X.dyesIn(sheet(), c) : F.dyes(slot)).map(function (d) { return [d[0], PORTAL.dyes.say(d[0], dyeHex, true), function () { return PORTAL.dyes.icon(d[0], dyeHex); }]; }); },
      values: function (slot) { var O = at.ed ? null : F.offer(slot), c = place(slot); return O ? (O.list || []).map(function (x) { return String(O.text(x[0])); }) : c < 0 ? [] : (X.offer(sheet(), c, "text", true).list || []).map(function (x) { return String(x[0]).trim(); }); },
      keep: function (slot, names) { var m = Object.assign({}, F.mines()); if (names) m[F.key(slot)] = names; else delete m[F.key(slot)]; if (at.ed) { F.setMine(m); return; } var l = Object.assign({}, LK.look, { mine: m }); lookPut(l); sortNew(); },
      shut: function () { if (at.ed && at.api) at.api.stand(); } });
  }
  // a value that came since stands at the end of such an order, and is said, once a column, until it has its place or is left there
  function sortNew() {
    var at = shown, old = root.getElementById("ds-mine"); if (old) old.remove(); if (!at || at.ed || !LK.look.mine) return;
    Object.keys(LK.look.mine).some(function (k) {
      var slot = at.F.slot(k), c = slot < 0 ? -1 : at.F.col(slot), O; if (c < 0) return false; O = at.F.offer(slot); if (!O || O.kind === "num" || !O.list) return false;
      var now = O.list.map(function (x) { return String(O.text(x[0])); }), f = PORTAL.sortcard.laid(LK.look.mine[k], now).fresh, one = f.length === 1; if (!f.length) return false;
      newLine("ds-mine", [{ own: f.slice(0, 3).map(function (t) { return "\u201c" + t + "\u201d"; }).join(", ") + (f.length > 3 ? " +" + (f.length - 3) : "") }, " ", one ? "is new in" : "are new in", " ", { own: at.F.cols[c].label }, one ? ": it stands at the end of your own order." : ": they stand at the end of your own order."],
        LK.on ? [one ? "Put it in its place" : "Put them in their place", one ? "Leave it there" : "Leave them there"] : [], -1, function (i) {
          if (i) { var m = Object.assign({}, LK.look.mine); m[k] = PORTAL.sortcard.kept(PORTAL.sortcard.laid(m[k], now).list, m[k]); lookPut(Object.assign({}, LK.look, { mine: m })); sortNew(); return; }
          if (!at.api.levels().some(function (l) { return l[0] === slot; })) at.api.sortBy([[slot, 1, ""]]); sortLit(at.api); sortOpen(SORT, k); }); return true;
    });
  }
  // the quiet line of what is hidden
  function lookUi() {
    var n = h("button", { type: "button", cls: "ds-hid-n", id: "ds-hid-n", "aria-haspopup": "menu" }), all = h("button", { type: "button", cls: "ds-hid-all", id: "ds-hid-all" }, [h("span", { text: "Show all" })]);
    n.addEventListener("click", function (e) { e.stopPropagation(); hidMenu(n); }); all.addEventListener("click", function () { lookDo("showAll"); });
    return { n: n, hid: h("p", { cls: "ds-hid", id: "ds-hidden", role: "status", hidden: "" }, [n, all]) };
  }
  function lookBar() {
    var ui = LK.ui; if (!ui) return; var k = lookAt("").hidden.length; ui.hid.hidden = !k;
    ui.n.textContent = ""; ui.n.appendChild(h("span", { translate: "no", text: count(k) })); ui.n.appendChild(document.createTextNode(" ")); ui.n.appendChild(h("span", { text: k === 1 ? "column hidden" : "columns hidden" }));
  }
  // Ctrl+Z and Ctrl+Y (Shift+Ctrl+Z) step through the look while the table shows and nothing is typed in, and through the acts on the source's
  // tabs with it (added, taken out, copied, moved, renamed: the shell's line, `tabs.back` and `tabs.fore`): of the two lines the last act is
  // taken back first and what was taken back last is given again first (`LKT`: when a step of the look was taken, or taken back)
  var LKT = new WeakMap(), LKR = new WeakMap();      // (`LKR`: which table of the sheet was counted then)
  document.addEventListener("keydown", function (e) {
    if (!(e.ctrlKey || e.metaKey) || e.altKey || !shown || shown.id !== idNow() || !box.isConnected) return;
    var k = String(e.key).toLowerCase(), t = e.composedPath ? e.composedPath()[0] : e.target, T = PORTAL.shell.pages.tabs, fore = k === "y" || e.shiftKey; if (k !== "z" && k !== "y") return;
    if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName || "")) || document.querySelector(".pz-back, .pz-card")) return;
    if (typing) return;      // in Edit the step is the sheet's own wherever the last press was (step MN1), which asks the tabs' line in its turn (`undone`, `redone`)
    if (!LK.on) return; e.preventDefault(); var at = function (st) { return st ? LKT.get(st) || 0 : 0; }, nx = LK.line.next();
    if (T && T.back && (fore ? T.fore(shown.id, at(nx), LK.at || 0) : T.back(shown.id, at(LK.line.top())))) return;
    if (fore && nx && at(nx) <= tabsCan().pushed) { LK.line.cut(); return; } lookBack(fore);
  });
  // Ctrl+F on the page's table (step TE2f): the caret goes to the search over it, with the words chosen on the page. Another field's keys,
  // a window's and a card's stay the browser's
  document.addEventListener("keydown", function (e) {
    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || String(e.key).toLowerCase() !== "f" || typing || !shown || shown.id !== idNow() || !box.isConnected || document.querySelector(".pz-back, .pz-card, .mn")) return;
    var f = box.querySelector("#ds-find"), t = e.composedPath ? e.composedPath()[0] : e.target; if (!f || !(t === document.body || t === f || shown.api.el.contains(t) || (box.contains(t) && !/^(input|textarea|select)$/i.test(t.tagName || "")))) return;
    var g = root.getSelection ? root.getSelection() : window.getSelection(), w = t === f || !g ? "" : String(g).split("\n")[0].replace(/\s+/g, " ").trim();
    var c1 = shown.api.chosen().sel; if (!w && t !== f && shown.api.el.contains(t) && !shown.api.place().calm && !Array.isArray(c1) && c1.by === "cells" && c1.a[0] > 0 && c1.a.join() === c1.b.join()) w = String(PORTAL.cells.reads(shown.api.sheet(), c1.a[0], c1.a[1])).trim();      // (step TE2d) one cell chosen: its words
    e.preventDefault(); if (w) { f.value = w; shown.api.search(w); } f.focus(); f.select();
  });
  // ---- Download a data source (step DA4g1; its window, what leaves and what stays: templates/sourceout.js, step OUT). `shown` the sheet that stands on the page
  var shown = null;
  // once the file is written the app's notice says what it holds (the window says Done.; a phone has no hover)
  function said(what) { if (PORTAL.shell.say) PORTAL.shell.say(what); }
  function outOf() { return { id: shown.id, rec: shown.rec, at: shown, base: function () { return shown.F.sheet(LK.look, false); }, tab: tabOut, h: h, said: said }; }
  function download(id) { if (shown && shown.id === id) PORTAL.srcout.open(outOf()); }
  // Ctrl+P (Cmd+P) on a source's page: the preview of its pages (point D83); while it is typed in, or with a window open, the browser's own print stands (`beforeprint`, below)
  document.addEventListener("keydown", function (e) {
    if (!(e.ctrlKey || e.metaKey) || e.altKey || e.shiftKey || String(e.key).toLowerCase() !== "p" || typing || !shown || shown.id !== idNow() || !box.isConnected || document.querySelector(".pz-back, .pz-card, .mn")) return;
    if (S.piled(shown.raw)) return; e.preventDefault(); e.stopPropagation(); PORTAL.late.ask("shell-panel", function () { if (shown && shown.id === idNow() && !document.querySelector(".pz-card")) PORTAL.srcout.print(outOf()); });
  }, true);
  // the page's own table as a sheet to type in (step DA3c3; since step DA4a2 a handmade sheet: the one grid's edit mode over the source's
  // sheet of PORTAL.cells, as far as the sheet engine's limit). What is chosen can be acted on by a right click, a head's arrow or a long
  // press (the house's one menu) and in the one side panel (PORTAL.shell.dock, PORTAL.panel; since step TE3 the one set of cards of every table, PORTAL.tcards); every act
  // is one of PORTAL.cells through the grid, Undo its one line. Nothing is kept until Save.
  var SH = { api: null, find: null, pane: null, pn: null, name: null, sub: null, menu: null, flat: false, shut: false, way: "cells", rail: null, body: "" };      // `way`: what the panel shows of a column chosen, its cells or its card; `body`: what stands in it now
  var IC_UNDO = ["M9 14L4 9l5-5", "M4 9h10a6 6 0 0 1 0 12h-3"], IC_REDO = ["M15 14l5-5-5-5", "M20 9H10a6 6 0 0 0 0 12h3"], IC_SHEET = ["M3 5h18v14H3z", "M3 10h18", "M3 14.5h18", "M10 5v14"];
  // ---- formulas by clicking (step DA4b of docs/plan-data.md, Part A, A7: "avoid the user typing ... select, click"). The bar over
  // the sheet shows the cell in hand's address and what is typed in it, its cells lit in the sheet in the colours of the bar's
  // words; the panel's card Formula builds a formula from picks. The card is a description for PORTAL.panel.build made from the
  // values of PORTAL.formula.cards (PORTAL.fcard, templates/fcard.js, since step FC1: the one card of this sheet, a slide's table and a
  // dashboard's): it asks this place only for the cell in hand, a click in the sheet (`api.ask`), what the sheet shows and one act
  // (`put`). Every change is one act of PORTAL.cells.
  var FX = null;
  function fxCur() { var c = SH.api.chosen().cur, s = SH.api.sheet(), t = PORTAL.cells.raw(s, c[0], c[1]); var fl = PORTAL.cells.answer(s, c[0], c[1]); if (fl && fl.by) return { r: c[0], c: c[1], text: "", by: fl.by, grey: fl.fm }; return { r: c[0], c: c[1], fl: fl, text: t.charAt(0) !== "=" && shown && shown.kept && c[0] && PORTAL.cells.takes(s, c[1]) ? shown.F.formula(s, c[0], c[1]) : t }; }      // (step OE1) of a column a formula makes, that formula      // (step FN2) a cell another one's formula fills holds nothing of its own (`by`: that cell, `grey`: its formula)
  function fxWords(cur) { return cur.by ? cur.grey : cur.text; }
  function fxNo(cur) { return cur.by ? PORTAL.cells.why(SH.api.sheet(), { k: "put", at: [cur.r, cur.c], t: "0" }) : ""; }
  function fxMirror() {
    var t = FX.inp.value, refs = PORTAL.formula.refs(t), m = FX.mir, at = 0; m.textContent = "";
    refs.forEach(function (x) { if (x.a > at) m.appendChild(document.createTextNode(t.slice(at, x.a))); m.appendChild(h("span", { cls: "r" + x.n, text: t.slice(x.a, x.b) })); at = x.b; });
    m.appendChild(document.createTextNode(t.slice(at))); m.scrollLeft = FX.inp.scrollLeft; m.scrollTop = FX.inp.scrollTop; fxHigh(); if (SH.api) SH.api.lit(refs);
  }
  // as high as its lines while it is typed in, at most five; else the one line the caret stood in last (step XH2)
  function fxHigh() { var n = FX.inp.matches(":focus") ? Math.min(5, FX.inp.value.split("\n").length) : 1, f = FX.inp.parentNode; f.classList.toggle("tall", n > 1); f.style.setProperty("--fx-n", String(n)); }
  function fxPaint() { if (!SH.api || !FX) return; var cur = fxCur(); FX.at.textContent = PORTAL.formula.addr(cur.r, cur.c); if (FX.kept) { var no = formNo(); FX.inp.readOnly = !!no || !cur.r; FX.inp.title = no || "The formula of this column"; if (no) FX.go.setAttribute("aria-disabled", "true"); else FX.go.removeAttribute("aria-disabled"); fmSign(); } else { FX.inp.readOnly = !!cur.by; FX.inp.title = fxNo(cur) || "What is typed in the cell"; FX.inp.parentNode.classList.toggle("by", !!cur.by); } if (!FX.inp.matches(":focus")) FX.inp.value = fxWords(cur); fxMirror(); fxSaid(cur); }
  // why a figure is the file's (step MS1b): the formula's own words, else its column's reason as the record keeps it (`source.fm.by`, by the column's key), and, once the
  // sheet was changed here since the file came in (saved, or in hand now), that the figure does not follow it. One place, for the hover and the line on top
  function keptWhy(at, api, slot, fm) {      // `at`: the source as it is shown (its record, its columns); `slot`: the sheet's own name of the column (PORTAL.cells.colId)
    var raw = at && at.raw, sf = (raw && raw.source) || {}, by = (sf.fm && sf.fm.by) || {}, i = at && at.F ? at.F.col(slot) : -1, heads = raw && Array.isArray(raw.typed) ? S.labelled(raw.typed[S.headAt(raw)] || []) : [], key = i < 0 ? "" : at.cols[i].key, reads = [];
    // a sheet whose headings stand under a title: its column by the heading there (point F106); and what it reads, by the headings
    if (!key) key = raw && heads[slot] !== undefined ? raw.cols.filter(function (k) { return (raw.labels || {})[k] === heads[slot]; })[0] || "" : "";
    if (sf.whole && PORTAL.formula.refs && !(PORTAL.formula.kept(fm) || {}).sheet) PORTAL.formula.refs(fm, raw.typed.length, heads.length).forEach(function (q) { for (var c = q.box.c0; c <= Math.min(q.box.c1, heads.length - 1); c++) if (/\S/.test(String(raw.typed[S.headAt(raw)][c])) && reads.indexOf(heads[c]) < 0) reads.push(heads[c]); });
    return PORTAL.formula.whyKept(fm, by[key], PORTAL.sources.edited(raw) > 0 || !!(typing && api && api.worded && api.worded()), !!sf.whole, reads);
  }
  // at the end of the line, quietly (step MS1b): a formula said with its own row's cells by their headings ("[Units]*[Price]"), or that its
  // figure is the file's ("from the file"); gone while the line is typed in
  function fxSaid(cur) {
    var X = PORTAL.cells, Y = PORTAL.formula, s = SH.api.sheet(), q = /^=./.test(cur.text) ? X.cell(s, cur.r, cur.c) : null, e = FX.said, t = "", tip = "";
    if (cur.by) { t = "The answer of " + Y.addr(cur.by[0], cur.by[1]); tip = fxNo(cur); }
    else if (cur.fl && cur.fl.box && !cur.fl.old) t = fxFills(cur.fl.box);
    else if (q && q.ff) { t = "from the file"; tip = keptWhy(shown, SH.api, X.colId(s, cur.c), cur.text); }
    else if (q && cur.r > 0 && Y.headed) t = Y.headed(cur.text, cur.r, function (c) { return c < X.cols(s) ? X.shows(s, 0, c) : ""; });
    e.hidden = !t; e.textContent = t; e.title = tip; if (q && !q.ff && !cur.fl) e.setAttribute("translate", "no"); else e.removeAttribute("translate");
  }
  function fxFills(b) { var Y = PORTAL.formula; return "It fills " + Y.addr(b.r0, b.c0) + " to " + Y.addr(b.r1, b.c1) + "."; }      // (step FN2)
  // what the bar holds goes into the cell in hand, one act of PORTAL.cells, as the bar is left (Enter leaves it); a press in the sheet
  // while the bar names cells does not leave it
  function fxPut() { var cur = fxCur(), t = FX.inp.value; if (cur.by) { FX.inp.value = cur.grey; return; } if (t !== cur.text) { var no = PORTAL.cells.why(SH.api.sheet(), { k: "put", at: [cur.r, cur.c], t: t }); if (no && FX.kept) { FX.inp.value = cur.text; fxMirror(); sheetSay(no); return; } SH.api.act({ k: "put", at: [cur.r, cur.c], t: t }); FCD.load(); FCD.show(); } }
  // a click in the sheet names a cell into a formula being typed (step DA4b2): while the bar has the caret, its text begins with "="
  // and a name can go where the caret stands (PORTAL.formula.insert), the grid's `ask` answers it and the cell in hand stays; anywhere
  // else a click in the sheet puts what the bar holds and moves, as before
  function fxAt() { var i = FX.inp, v = i.value, a = i.selectionStart == null ? v.length : i.selectionStart, b = i.selectionEnd == null ? a : i.selectionEnd; return { text: v.slice(0, a) + v.slice(b), caret: a }; }
  function fxAsk() {
    if (!SH.api || !FX) return; var at = fxAt(), on = FX.inp.matches(":focus") && !!PORTAL.formula.insert(at.text, at.caret, "A1", FX.last);
    if (on === FX.asks) return; FX.asks = on;
    if (on && TCD) TCD.rested(); if (on && FCD.waits()) { FCD.rest(); if (SH.pn && SH.pn.paint) SH.pn.paint(); }      // the bar takes the click from a part of the card that waited
    SH.api.ask(on ? fxName : null);
  }
  function fxName(b) {
    var F = PORTAL.formula, at = fxAt(), r = F.insert(at.text, at.caret, F.nameOf(b), FX.last); if (!r) return;
    FX.inp.value = r.text; FX.inp.setSelectionRange(r.caret, r.caret); FX.last = r.span; fxMirror(); fmTyped();
  }
  // a ' typed in the bar offers the other data sources by name, then the headings of the one chosen (step FS2; PORTAL.formula.namesAt)
  function fxNames() {
    var i = FX.inp, q = PORTAL.formula.namesAt(i.value, i.selectionStart), had = FX.names; FX.names = null; if (had) had.shut(); if (!q || !q.list.length) return;
    var m = FX.names = PORTAL.menu.open({ by: i, typed: i, cls: "ds-f-mn", id: "ds-fx-names", role: "listbox", label: "Other data sources", shut: function () { if (FX && FX.names === m) FX.names = null; },
      rows: q.list.slice(0, 50).map(function (x) { return { role: "option", t: x.t, own: true, fn: function () { var v = i.value; i.value = v.slice(0, q.a) + x.put + v.slice(q.b); i.focus(); i.setSelectionRange(q.a + x.put.length, q.a + x.put.length); fxMirror(); fxAsk(); if (x.more) setTimeout(fxNames, 0); } }; }) });
  }
  function fxBar(kept) {      // `kept`: why nothing is typed there (step OE1)
    var at = h("b", { cls: "ds-fx-at", id: "ds-fx-at", translate: "no" }), mir = h("div", { cls: "ds-fx-mir", "aria-hidden": "true", translate: "no" });
    var inp = h("textarea", { rows: "1", wrap: "off", cls: "ds-fx-in", id: "ds-fx", "aria-label": "Formula bar", title: "What is typed in the cell", spellcheck: "false", autocomplete: "off", translate: "no", maxlength: "32767" });
    var line = function () { if (inp.readOnly) return; inp.setRangeText("\n", inp.selectionStart, inp.selectionEnd, "end"); inp.dispatchEvent(new Event("input", { bubbles: true })); };      // a new line in the cell (step XH2): Alt and Enter, or by a finger the key that stands in Find's place while the line is typed in
    var nl = h("button", { type: "button", cls: "ib ds-fx-nl", id: "ds-fx-nl", title: "New line in the cell", "aria-label": "New line in the cell" }, [icon(["M20 5v6a3 3 0 0 1-3 3H5", "M9 10l-4 4l4 4"])]); nl.addEventListener("pointerdown", function (e) { e.preventDefault(); }); nl.addEventListener("click", line);
    var go = h("button", { type: "button", cls: "ib ds-fx-go", id: "ds-fx-go", title: "Open the panel for formulas", "aria-label": "Formulas" }, [icon(["M9 20c2 0 2.5-1.5 3-4l1.5-8c.5-2.5 1-4 3-4", "M8 11h7"])]);
    if (kept) { inp.readOnly = true; inp.title = kept; go.setAttribute("aria-disabled", "true"); go.title = kept; inp.addEventListener("keydown", function (e) { if (inp.readOnly && e.key.length === 1 && !e.ctrlKey && !e.metaKey) sheetSay(kept); }); } go.setAttribute("aria-pressed", String(!!FM.on)); go.addEventListener("click", function () { if (FM.on) fmShut(); else sheetDo("formula"); }); go.style.display = fcOn() ? "" : "none";
    inp.addEventListener("input", function () { FX.last = null; FX.undone = null; fxMirror(); fxAsk(); fxNames(); fmTyped(); if (SH.api) SH.api.typed(inp.value); if (UNS) UNS.soon(); }); inp.addEventListener("scroll", function () { mir.scrollLeft = inp.scrollLeft; mir.scrollTop = inp.scrollTop; });
    ["focus", "keyup", "mouseup"].forEach(function (k) { inp.addEventListener(k, function () { fxHigh(); fxAsk(); fmTyped(); }); });
    inp.addEventListener("focus", quick); inp.addEventListener("blur", function () { FX.last = null; fxHigh(); fxAsk(); fxPut(); quick(); fmTyped(); if (SH.api) SH.api.typed(null); });      // left: the sheet no longer names cells into it, and what it holds is put
    inp.addEventListener("keydown", function (e) {
      if (inp.readOnly && !kept && (e.key.length === 1 || e.key === "Backspace" || e.key === "Delete") && !e.ctrlKey && !e.metaKey) { sheetSay(fxNo(fxCur())); return; }      // (step FN2) a cell another one's formula fills
      if (FX.names && (e.key === "Enter" || e.key === "Tab" || e.key === "Escape")) return;      // the list of names has the key
      // one entry, one step here too (point F173): Undo gives back what the cell holds, never half of what was typed; Redo what was typed
      if ((e.ctrlKey || e.metaKey) && !e.altKey && /^[zy]$/i.test(e.key)) { var redo = /y/i.test(e.key) || e.shiftKey, to = redo ? FX.undone : inp.value !== fxCur().text ? fxCur().text : null; if (typeof to === "string") { e.preventDefault(); e.stopPropagation(); FX.undone = redo ? null : inp.value; inp.value = to; FX.last = null; fxMirror(); SH.api.typed(to); return; } }
      if (e.key === "Enter" && e.altKey) { e.preventDefault(); line(); }
      else if (e.key === "Enter") { e.preventDefault(); var fc = fxCur(); if (/^=/.test(fc.text) && inp.value === fc.text) SH.api.act({ k: "anew", box: { r0: fc.r, r1: fc.r, c0: fc.c, c1: fc.c } }); inp.blur(); SH.api.stand(); fxPaint(); }
      else if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && /^[fh]$/i.test(e.key)) { e.preventDefault(); e.stopPropagation(); inp.blur(); sheetFind(/h/i.test(e.key)); }
      else if (e.key === "F4" && PORTAL.formula.hold) { var hd = PORTAL.formula.hold(inp.value, inp.selectionStart); e.preventDefault(); if (hd) { inp.value = hd.text; inp.setSelectionRange(hd.caret, hd.caret); FX.last = null; fxMirror(); } }      // a name's forms, as in the cell (step XH1)
      else if (e.key === "Escape") { e.stopPropagation(); inp.value = fxWords(fxCur()); FX.last = null; fxMirror(); SH.api.typed(null); SH.api.stand(); }
    });
    FX = { kept: kept, at: at, inp: inp, mir: mir, go: go, last: null, asks: false, names: null };
    var fi = h("button", { type: "button", cls: "ib", id: "ds-fx-find", title: "Find and replace", "aria-label": "Find and replace" }, [icon(["M10.5 4a6.5 6.5 0 1 0 0 13a6.5 6.5 0 1 0 0-13z", "M15.5 15.5L20 20"])]); fi.addEventListener("click", function () { sheetFind(false); });
    FX.said = h("span", { cls: "ds-fx-s", id: "ds-fx-said", hidden: "" });
    return h("div", { cls: "ds-fx", id: "ds-fx-bar" }, [at, go, h("span", { cls: "ds-fx-f" }, [mir, inp, FX.said]), nl, fi]);
  }
  // find and replace (step TE2f): the one bar of every table of cells (PORTAL.findbar, templates/findbar.js), this sheet its first place
  function sheetFind(rep) {
    PORTAL.late.ask("shell-findbar", function () {
      var api = SH.api; if (!api) return;
      if (!SH.find) { SH.find = PORTAL.findbar({ id: "ds-fb", icon: icon, sheet: api.sheet, cur: function () { return api.chosen().cur; }, boxes: function () { return [].concat(api.chosen().box); }, choose: api.choose, marks: api.marks, act: api.act, became: api.became, undo: api.undo, redo: api.redo, stand: api.stand }); api.el.parentNode.insertBefore(SH.find.el, api.el); }
      SH.find.open(rep);
    });
  }
  // the card Formula is the one card of every table of cells (PORTAL.fcard, templates/fcard.js; step FC1): this sheet is its first host,
  // asked for the cell in hand, a click in the sheet, what a cell shows, the one act that puts a formula, and a repaint
  // read after the shell, in the script the page waits for before it draws (`shell-tcards`; step FS2): made as the panel first asks for it, and until then no part of it waits
  // ---- the sign beside the formula bar is a switch (step FV1; the owner, 23 December 2026: "When the user clicks on it, can you make the right panel only for formulas?"): on, the card Formula has the
  // whole panel and the other cards step aside where they stand (`fm-on` on the pane: nothing of the card is made twice, and none of the others is taken away); its cross, the sign or Escape
  // bring them back as they stood: which was unfolded, how far they were scrolled, the panel itself where it was shut. What helps over the cards (`GD`, step PV2) steps aside with them. Under the formula stands "How it works" (`FCD.low`), an element of its own
  var FM = { on: false, was: null, head: null }, FM_CARD = "pn-sec-ds-s-formula", IC_FX = ["M9 20c2 0 2.5-1.5 3-4l1.5-8c.5-2.5 1-4 3-4", "M8 11h7"];
  // the card is unfolded while the panel is for formulas alone, by the place and never by the reader's hand: among the other cards it is one row that leads there (step FV2; the owner: "Even if a user clicks a
  // formula on the right side, it should take them to the formula right panel")
  function fmFold(open) { var c = document.getElementById(FM_CARD), b; if (!c) return; if (c.classList.contains("open") !== open) { if (!open && c.contains(document.activeElement)) document.activeElement.blur(); SH.pn.open("ds-s-formula", open); } if (!open && (b = c.querySelector(".pn-fold"))) { b.removeAttribute("aria-expanded"); b.removeAttribute("aria-controls"); b.title = "Open the panel for formulas"; } }
  function fmOpen() {
    var no = formNo(); if (FM.on || !fcOn()) return; if (no) { sheetSay(no); return; } FM.on = true; FM.was = { shut: !SH.pane, way: SH.way, top: SH.host ? SH.host.scrollTop : 0 }; SH.way = "cells"; sheetPane(true);
    lateSheet(function () { if (!FM.on || !SH.pane) return; fmFold(true); fmPaint(); SH.host.scrollTop = 0; var q = document.getElementById("ds-f-q"); if (q && !q.closest("[hidden]") && window.matchMedia("(any-pointer:fine)").matches && window.innerWidth > 820) q.focus({ preventScroll: true }); else if (!document.activeElement || document.activeElement === document.body || SH.host.contains(document.activeElement) && !document.activeElement.getClientRects().length) document.getElementById("ds-fm-x").focus({ preventScroll: true }); });      // the row that led here stepped aside: the keys are in the panel, so Escape leads back
  }
  function fmShut() {
    if (!FM.on) return; var w = FM.was, api = SH.api; FM.on = false; FM.was = null; if (api) api.aim(null); if (FCD.waits()) { FCD.rest(); if (api) api.ask(null); }
    if (SH.pane && w) { fmFold(false); SH.way = w.way; if (w.shut) document.getElementById("ds-card-x").click(); else { FCD.load(); fmPaint(); sheetPane(); SH.host.scrollTop = w.top; } if (GD) GD.chose(); } if (FX) { fmSign(); if (api) fxPaint(); }
  }
  function fmSign() { if (FX.go.getAttribute("aria-disabled") === "true") { FX.go.title = formNo() || FX.kept; return; } FX.go.setAttribute("aria-pressed", String(!!FM.on)); FX.go.title = FM.on ? "Close the panel for formulas" : "Open the panel for formulas"; }
  // the panel's own head while it is for formulas alone: back to all formulas, its name, the cross
  function fmHead() {
    var b = h("button", { type: "button", cls: "ib", id: "ds-fm-back", title: "All formulas", "aria-label": "All formulas" }, [icon(["M15 5l-7 7 7 7"])]), i = h("span", { cls: "ds-cic" }, [icon(IC_FX)]), n = h("b", { cls: "fl-pn", id: "ds-fm-name" }), x = h("button", { type: "button", cls: "ib fa-x", id: "ds-fm-x", title: "Back to the other cards", "aria-label": "Back to the other cards" }, [icon(IC_X)]);
    b.addEventListener("click", function () { FCD.home(); }); x.addEventListener("click", function () { fmShut(); if (FX) FX.go.focus(); }); FM.head = { b: b, i: i, n: n }; return h("div", { cls: "fa-ph fl-ph ds-cph ds-fm-h" }, [b, i, n, x]);
  }
  function fmPaint() {
    if (FX) fmSign(); if (!SH.pane || !FM.head) return; SH.pane.classList.toggle("fm-on", FM.on); if (!FM.on || !SH.api) return; var t = FCD.name ? FCD.name() : ""; FM.head.b.hidden = !t; FM.head.i.hidden = !!t; FM.head.n.textContent = t || "Formulas"; SH.pane.classList.toggle("fm-two", !!t); SH.api.aim(FCD.aim());
  }
  // the bar is being typed in: the panel follows the function round the caret
  function fmTyped() { if (FM.on && SH.pn && SH.pn.paint) { SH.pn.paint(); fmPaint(); } }
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || !FM.on || e.defaultPrevented || Array.prototype.some.call(document.querySelectorAll(".mn, .pz-back, .pz-card"), function (n) { return n.getClientRects().length > 0; }) || SH.types) return; var p = e.composedPath ? e.composedPath() : []; if (!SH.pane || !p.some(function (n) { return n === SH.pane || n === SH.api.el || n === FX.go; })) return;
    e.preventDefault(); fmShut(); FX.go.focus();
  });
  var FCD = { load: function () {}, show: function () {}, rest: function () {}, shut: function () {}, waits: function () { return false; } };
  function fcCard() { return FCD.sec ? FCD : FCD = PORTAL.fcard({ id: "ds-f", key: "f", sec: "ds-s-formula", title: "Formula", on: "sheet", form: "top",
    cur: function () { return SH.api ? fxCur() : null; },
    ask: function (fn) { if (fn && TCD) TCD.rested(); if (SH.api) SH.api.ask(fn); },
    shows: function (r, c) { var d = SH.api.sheet(); return r < PORTAL.cells.rows(d) && c < PORTAL.cells.cols(d) ? (SH.types ? PORTAL.cells.reads(d, r, c) : SH.api.shows(r, c)) : null; },      // while a cell is typed in, asked of the sheet as it stands: the typing goes on (step FV1)
    would: function (t, nf) { var cur = fxCur(), d = SH.api.sheet(), x = PORTAL.cells.trial(d, t, cur.r, cur.c, PORTAL.cells.cell(d, cur.r, cur.c).nf || nf); return PORTAL.cells.tried(d, x); },      // the one cell's result asked of the sheet's rules, never the sheet worked out whole (step DA4a3), and nothing laid on it (step FS1)
    act: function (a) { SH.api.act(a); SH.api.stand(); fxPaint(); }, go: function (r, c) { SH.api.choose(r, c); SH.api.stand(); fxPaint(); },      // (step FN2) what helps an answer of several cells
    put: function (t, nf) { var cur = fxCur(); if (FX.inp.matches(":focus")) FX.inp.value = t; fcAct({ k: "put", at: [cur.r, cur.c], t: t }, { r0: cur.r, r1: cur.r, c0: cur.c, c1: cur.c }, nf); },
    say: function (t) { return PORTAL.shell.lang.t(t); }, room: true, head: true, column: function () { return !!SH.api && PORTAL.cells.takes(SH.api.sheet(), fxCur().c); }, sheet: function () { return SH.api ? SH.api.sheet() : null; },      // a sentence with headings (step FS1): the first row is the headings
    fill: function (b, t, nf, hd) { fcAct({ k: "edit", box: b, t: t }, b, nf, hd ? { k: "put", at: [hd.r, b.c0], t: hd.t } : null); },
    paint: function (refs) { if (SH.pn && SH.pn.paint) SH.pn.paint(); if (refs && SH.api && !FM.on) SH.api.lit(refs); else fxPaint(); if (refs && FM.on) SH.api.lit([]); fmPaint(); },
    typed: function () { var i = FX && FX.inp; return i && i.matches(":focus") ? { text: i.value, caret: i.selectionStart == null ? i.value.length : i.selectionStart } : null; }, drop: function () { if (FX && FX.inp.matches(":focus")) { FX.inp.value = fxCur().text; FX.last = null; SH.api.stand(); } },
    fold: function (v) { try { if (v != null) { if (v) localStorage.setItem("portal.fhow", "1"); else localStorage.removeItem("portal.fhow"); } return localStorage.getItem("portal.fhow") === "1"; } catch (e) { return false; } },
    sum: sheetSum, type: function (t, a, b) { if (!FX) return; FX.inp.value = t; FX.last = null; FX.inp.focus(); if (a != null) FX.inp.setSelectionRange(a, b); fxMirror(); fxAsk(); fmTyped(); } }); }
  // a formula put in a cell or down a column, with how its answer is written where the first cell has no format of its own: one step of Undo
  function fcAct(a, b, nf, hd) { var l = [a], no = FX.kept ? PORTAL.cells.why(SH.api.sheet(), a) : ""; if (no) { sheetSay(no); return; } if (nf && !PORTAL.cells.cell(SH.api.sheet(), b.r0, b.c0).nf) l.push({ k: "nf", box: b, nf: nf }); if (hd) l.push(hd); SH.api.act(l.length > 1 ? l : a); SH.api.stand(); fxPaint(); }
  // the card is a switch of Admin Control's column Data Factory (the core engine's row `fcard`; the owner, 22 December 2026: "Yes, a
  // switch there too"): the card, the bar's button and the menu's row Formula… ask it; off, they go, and every formula made stays in
  // its cell, is worked out and is typed in the bar as before. The switch acts at once.
  // where the sheet takes no formula (PORTAL.cells `looks`, step OE1) every tile of the card is greyed with the engine's reason
  function formNo() { var c = SH.api ? SH.api.chosen().cur : [0, 0]; return SH.api ? PORTAL.cells.looks(SH.api.sheet()) && PORTAL.cells.why(SH.api.sheet(), { k: "put", at: c }) : ""; }
  function formSec() { var c = fcCard().sec(); if (shown && shown.kept) c.rows.forEach(function (r) { if (r && r.ctl !== "custom") r.off = formNo; }); return c; }
  function fcOn() { return !PORTAL.core || PORTAL.core.allowed("fcard", "data"); }
  document.addEventListener("portal:core", function () { if (!SH.api) return; if (!fcOn()) fmShut(); if (!fcOn() && FCD.waits()) { FCD.rest(); SH.api.ask(null); } if (FX) FX.go.style.display = fcOn() ? "" : "none"; if (SH.pn && SH.pn.paint) SH.pn.paint(); });
  // the card Tidy (step TL1; PORTAL.tidy, templates/tidy.js, read after the shell): this sheet is its first host, asked for the sheet, the columns
  // chosen in it and the one act; its first row is the headings
  var TDY = null;
  function tidyCard() {
    return TDY || (TDY = PORTAL.tidy({ id: "ds-t", key: "t", sec: "ds-s-tidy", head: true, sheet: function () { return SH.api.sheet(); },
      cols: function () { var l = []; PORTAL.cells.lines(SH.api.sheet(), SH.api.chosen().sel, "col").forEach(function (p) { for (var c = p[0]; c <= p[1]; c++) l.push(c); }); return l; },
      act: function (a) { return SH.api.act(a); }, paint: function () { if (SH.pn && SH.pn.paint) SH.pn.paint(); } }));
  }
  // the six cards of every table's panel (step TE3; PORTAL.tcards, templates/tcards.js, read after the shell): this sheet is their first host, asked for
  // the sheet, what is chosen, one act, the next cells pressed. Those that dress cells stand while the core engine's row `table` is on in the Data Factory
  var TCD = null;
  function tcards() {
    return TCD || (TCD = PORTAL.tcards({ id: "ds-s", key: "w", head: true, ties: true, lang: function (t) { return PORTAL.shell.lang.t(t); }, at: function () { var c = SH.api.chosen().cur; return root.querySelector('#ds-fig-grid input[data-r="' + c[0] + '"][data-c="' + c[1] + '"]'); }, kind: function (c) { return shown.kindOf(c); }, asIs: function () { return !!(shown && shown.raw && shown.raw.source && shown.raw.source.whole); } /* a workbook's sheet as it stands in its file: no table, so Sum makes no Total row there */, flat: function () { return SH.flat; }, sheet: function () { return SH.api.sheet(); }, chosen: function () { return SH.api.chosen(); },
      act: function (a, o) { return SH.api.act(a, o); }, undo: function () { return SH.api.undo(); }, sorts: function (b) { sortOpen(b, colOfSel(shown)); }, sort: function (c, down) { SH.api.sort(c, down); }, fit: function (a, b) { SH.api.fit(a, b); }, move: function (what, a, b, at) { return SH.api.move(what, a, b, at); }, inches: function (what, i) { return SH.api.inches(what, i); }, colours: function () { return SH.api.colours(); },
      ask: function (fn) { if (fn && FCD.waits()) FCD.rest(); SH.api.ask(fn); }, go: function (r, c) { SH.api.choose(r, c); }, find: function () { sheetFind(false); }, copy: function () { copied(false); }, cut: function () { copied(true); },
      paste: function () { SH.api.paste().then(null, function () { sheetSay("This browser did not let the page read what was copied: press Ctrl+V in a cell."); }); },
      held: function () { return SH.api.held(); }, pasteAs: function (how) { SH.api.pasteAs(how).then(function () { sheetPane(); }); },
      fonts: { list: function () { var F = (PORTAL.theme || {}).fonts || {}; return { theme: [[F.reading, "Text"], [F.title, "Headings"]].filter(function (x) { return x[0] && x[0].family; }).map(function (x) { return { k: x[0].family, hint: x[1] }; }), dev: PORTAL.shell.devFonts() }; }, stack: function (k) { return k ? '"' + String(k).replace(/["\\;]/g, "") + '", ' + ((((PORTAL.theme || {}).fonts || {}).reading || {}).fallback || "sans-serif") : ""; } },
      allowed: function () { return !PORTAL.core || PORTAL.core.allowed("table", "data"); }, say: function (t) { sheetSay(t); if (SH.api) SH.api.keys(); }, t: PORTAL.shell.lang.t, paint: function () { sheetPane(); } }));
  }
  function copied(cut) { SH.api.copy(cut).then(function () { sheetSay(cut ? "Cut: paste it here or into any spreadsheet program." : "Copied: paste it here or into any spreadsheet program."); }, function () { sheetSay(cut ? "This browser did not let the page copy: press Ctrl+X." : "This browser did not let the page copy: press Ctrl+C."); }); }
  // a field or a tile of the panel stood on: the panel opened, its card unfolded, the field in view and in hand
  function paneTo(id, press) {
    if (FM.on) fmShut();      // another card asked for: the panel for formulas gives way (step FV1)
    SH.way = "cells"; if (GD) GD.hand(); sheetPane(true); lateSheet(function () {      // led there: as by the reader's own hand (step PV2)
      if (SH.pn) SH.pn.whole(); var f = document.getElementById(id), sec = f && f.closest(".pn-sec"), hd = sec && sec.querySelector(".pn-fold[aria-expanded=false]"); if (!f) return; if (hd) hd.click(); if (SH.pn) SH.pn.paint(); sec.scrollIntoView({ block: "nearest" }); f.focus({ preventScroll: true }); if (press) f.click(); });
  }
  // the keys that dress cells (step TE3b): Ctrl with B, I, U, 5; with Shift 1, 3 to 7 and the minus. What each does is the cards' (`press`); the cards switched off, the keys are the browser's
  function sheetKeys(e, go) {
    var k = e.shiftKey ? { Digit1: "num", Digit3: "date", Digit4: "cur", Digit5: "pct", Digit6: "sci", Digit7: "bout", Minus: "bnone" }[e.code] : e.code === "Digit5" ? "s" : /^[biu]$/i.test(e.key) && e.key.toLowerCase();
    if (e.code === "Digit1" && !e.shiftKey && (!PORTAL.core || PORTAL.core.allowed("table", "data"))) { if (go) setTimeout(function () { sheetDo("number"); }, 0); return true; }      // the card Number (step XH1), once the sheet has done with the key
    if (!k || (PORTAL.core && !PORTAL.core.allowed("table", "data"))) return false; if (go) lateSheet(function () { if (SH.api) tcards().press(k); }); return true;
  }
  function lateSheet(fn) { PORTAL.late.ask("shell-panel", function () { PORTAL.late.ask("shell-tidy", function () { PORTAL.late.ask("shell-tcards", fn); }); }); }
  // a tool taken from a column's menu or its card: `cols` the columns two rows are compared by
  function tidyOpen(tool, cols) {
    lateSheet(function () { if (!SH.api) return; tidyCard().open(tool, cols); paneTo("ds-t-" + tool); });
  }
  function sheetMenuShut() { if (SH.menu) SH.menu.shut(); }
  function sheetShut() { sheetMenuShut(); quickShut(); SH.types = false; if (!SH.api && !SH.pane) return; SH.api = null; SH.find = null; SH.pane = null; SH.pn = null; SH.name = null; SH.sub = null; SH.body = ""; SH.shut = false; FX = null; FM.on = false; FM.was = FM.head = null; FCD.shut(); if (GD) GD.shut(); GD = null; if (TDY) TDY.shut(); if (TCD) TCD.shut(); PORTAL.shell.dock("ds-card", null); document.documentElement.removeAttribute("data-colcard"); }
  // what helps over the cards (step PV2; PORTAL.tguide, templates/tguide.js): the card that fits what is chosen opens and says why, what was used lately, a setting found by a word
  var GD = null;
  function guide() {
    return PORTAL.tguide({ id: "ds-s", looks: function () { return !!PORTAL.cells.looks(SH.api.sheet()); }, sum: "ds-f-sum-sum", sheet: SH.api.el, cards: SH.host, kind: function () { return tcards().kind(); }, formula: function () { return tcards().said().cells === 1 && /^=./.test((fxCur() || {}).text || ""); }, lately: function () { return tcards().lately(); }, paint: function () { sheetPane(); },
      busy: function (k) { return tcards().busy() || FCD.waits() || (k === "cols" && !!TDY && TDY.busy()); } });      // a tool of Tidy in hand takes its columns from the sheet
  }
  function sheetSay(t) { if (PORTAL.shell.say) PORTAL.shell.say(t); }
  // the acts are the cards' (PORTAL.tcards `does`): the menu's lines and the panel's tiles call the same; Undo, Redo and the ways into a card are the sheet's own
  // the quick bar at the cells (step PV5; PORTAL.quickbar, templates/quickbar.js): a small floating bar whose buttons are the cards' own rows. Each time a sheet is edited it opens in
  // the middle, on the title's line between the page's name and its tools; small or dragged elsewhere holds until the editing ends (`QBH`, new when the page is drawn to be read). Not while words are typed, by touch, nor as the sheet is saved
  var QB = null, QBS = null, QBH = {};
  function quickOk() { return !PORTAL.core || PORTAL.core.allowed("quick", "data"); }
  function quick() { if (QB || quickOk()) lateSheet(function () { if (!SH.api) return; if (!QB || QB.of !== SH.api) { quickShut(); QB = quickBar(SH.api); } QB.paint(); }); }
  function quickShut() { if (QB) QB.shut(); QB = null; QBS = null; }
  function quickBar(api) {
    var own = { f: fcCard(), t: tidyCard(), w: tcards() }, r4 = function (e) { var b = e.getBoundingClientRect(); return [b.left, b.top, b.right, b.bottom]; }, opens = function (fn) { sheetDo("formula"); fn(); };
    var q = PORTAL.quickbar({ el: api.el, get: function (k) { return own[k.charAt(0)].get(k.slice(2)); }, set: function (k, v, o) { own[k.charAt(0)].set(k.slice(2), v, o); }, quick: function () { return tcards().quick(); },
      secs: function () {
        var tidy = { ctl: "tiles", kind: "acts", id: "ds-q-tidy", opts: PORTAL.tidy.tools.map(function (t) { return [t[0], t[1], t[2]]; }), off: tidyNo, act: function (c, k) { tidyOpen(k, colsOf(SH.api.chosen())); } };
        return tcards().secs().concat([{ id: "ds-q-t", title: "Tidy", rows: [tidy], by: function (fn) { fn(); } }, { id: "ds-q-f", title: "Formula", when: fcOn, by: opens, pre: "fc:", rows: formSec().rows.filter(function (r) { return r && r.pick; }) }]); },
      may: function () { return SH.api === api && quickOk() && window.matchMedia("(any-pointer:fine)").matches; },
      tile: function (how) { var t = root.getElementById("ds-quick"); if (!t) return; t.hidden = t.nextSibling.hidden = !how; t.setAttribute("aria-pressed", String(how === "open")); t.title = PORTAL.shell.lang.t(how === "open" ? "Make the quick bar small" : "Open the quick bar"); }, held: function () { return QBH; },
      on: function () { return SH.api === api && quickOk() && !SAVING && !SH.types && !(FX && FX.inp.matches(":focus")) && !api.el.classList.contains("gd-touch") && window.matchMedia("(any-pointer:fine)").matches && api.el.isConnected; },
      spot: function (fresh) {
        if (fresh || !QBS) {
          var g = r4(api.el), bs = Array.prototype.map.call(box.querySelectorAll("#ds-tools > :not([hidden])"), r4), e = bs.reduce(function (x, y) { return [Math.min(x[0], y[0]), Math.min(x[1], y[1]), Math.max(x[2], y[2]), Math.max(x[3], y[3])]; }, bs[0] || null), said = Array.prototype.map.call(box.querySelectorAll(".ds-name > *"), function (x) { var f = document.createRange(); f.selectNodeContents(x); return r4(f); });      // the words themselves: their boxes are as wide as the page
          QBS = { l: g[0], r: g[2], m: (e || g)[1] + (e ? e[3] - e[1] : 0) / 2, y: r4(FX.at)[1], under: r4(FX.at)[3], clear: said.concat(e ? [e] : []).filter(function (x) { return x[2] > x[0]; }) };
        }
        return QBS; },
      to: function (id) { paneTo(id); }, back: function () { if (SH.api) SH.api.stand(true); } });
    q.of = api; return q;
  }
  function sheetDo(k) {
    var api = SH.api; if (!api) return;
    if (k === "undo" || k === "redo") { var ok = api[k](); sheetPane(); return ok; }
    if (k === "formula") { FCD.load(); if (FM.on) { FCD.show(); return; } fmOpen(); return; }
    lateSheet(function () { if (SH.api) paneTo(k === "mass" ? tcards().unfold("mass") : k === "number" ? "ds-s-nf-num" : k === "value" ? "ds-s-cv-scale" : "ds-s-fill"); });
  }
  // the house's one menu (.mn, .mn-r) where the pointer stands: the cards' acts by the cards' words, then the ways into a card
  function sheetSum(k) { lateSheet(function () { if (SH.api) tcards().does(k || "sum"); }); }      // a sum in one press (step FN1), from the card, the menu and Alt and =
  function sheetMenu(at) { lateSheet(function () { sheetMenu0(at); }); }
  function colsOf(ch) { return ch.sel.by === "all" ? null : [].concat(ch.box).reduce(function (l, b) { for (var c = b.c0; c <= b.c1; c++) l.push(c); return l; }, []); }      // the columns of what is chosen, for a tool of Tidy; null: every one
  // the cards' menu (step RC1, PORTAL.tcards `menu`) with what only a sheet has: the ways into a card, the filter of a column, its card, the tools of Tidy, the quick bar, the offered words
  function sheetMenu0(at) {
    sheetMenuShut(); var api = SH.api; if (!api) return; var ch = api.chosen(), S0 = ch.sel, whole = [].concat(S0).every(function (x) { return x.by === "cols"; }), every = whole || S0.by === "all", dress = !PORTAL.core || PORTAL.core.allowed("table", "data"), key = colOfSel(shown), c = ch.cur[1], lk = key ? lookEd(key) : null, mod = /Mac|iP(hone|ad|od)/.test(navigator.platform || "") ? "\u2318" : "Ctrl+", Q = tcards().quick();
    var put = function (k, ic, words, fn, o) { return Object.assign({ id: "ds-m-" + k, ic: ic, t: words, fn: fn }, o); }, no = PORTAL.cells.looks(api.sheet()), way = function (k, ic, words, y) { return put(k, ic, words, function () { if (y) sheetSay(y); else sheetDo(k); }, { dim: !!y, title: y || null }); }, tick = function (k, ic, words, on, fn) { return put(k, ic, words, fn, { tick: on }); }, COL = ["M9 4h6v16H9z", "M4 8h2", "M4 16h2", "M18 8h2", "M18 16h2"], FL = ["M4 5h16l-6 7.5V19l-4-2v-4.5z"];
    var more = { cls: "ds-cmenu", head: !!key, keys: { card: mod + "1" }, card: function (id) { paneTo(id); },
      insert: [null, way("mass", ["M4 7h16", "M4 12h16", "M4 17h9"], "Set all\u2026", no), tick("offers", ["M4 7h6", "M4 12h10", "M4 17h7", "M17 15v4", "M15 17h4"], "Offer words from this column", PORTAL.grid.guesses(), function () { PORTAL.grid.guesses(!PORTAL.grid.guesses()); })],
      look: (dress ? [null, way("value", ["M4 6h16", "M4 12h10", "M4 18h5"], "Colour by value\u2026"), way("look", Q.drop, "More looks\u2026")] : []).concat(quickOk() ? [tick("quick", ["M3 9h18v6H3z", "M7 12h.01", "M11 12h.01", "M15 12h2"], "Quick bar", PORTAL.quickOn(), function () { PORTAL.quickOn(!PORTAL.quickOn()); })] : []),
      sort: [ch.cur[0] < 1 || S0.by !== "cols" ? null : onlyRow(shown, "ds-m-only"), put("levels", SORT_IC, "Sort by several columns\u2026", function () { sortOpen(at, key); }, { dim: !!PORTAL.cells.why(api.sheet(), { k: "sort", by: [{ c: c }], head: 1, apart: 1 }), title: PORTAL.cells.why(api.sheet(), { k: "sort", by: [{ c: c }], head: 1, apart: 1 }) || null }), put("filter", FL, "Filter this column\u2026", function () { api.filter(c); }), tick("filters", FL, "Filter buttons", api.filters(), function () { api.filters(true); })].filter(Boolean),
      size: lk && lk.p >= 0 ? [put("hold", LOOK_IC.hold, lk.held ? "Let the held columns go" : "Hold the columns up to here", function () { lookDo("hold", key); }, { off: !lk.held && lk.p >= lk.n - 1 })] : [],
      formula: fcOn() ? [way("formula", ["M9 20c2 0 2.5-1.5 3-4l1.5-8c.5-2.5 1-4 3-4", "M8 11h7"], "Build a formula\u2026", no)] : [] };
    if (key || every) more.own = ["column", every && !whole ? "Tidy" : "This column", every && !whole ? ["M5 19h14", "M7 15l8-8 3 3-8 8H7z"] : COL, function () {
      return (key ? [put("col", COL, "About this column\u2026", function () { SH.way = "col"; sheetPane(true); }), null] : []).concat(every ? PORTAL.tidy.tools.map(function (t) { return put("t-" + t[0], t[2], t[1] + "\u2026", function () { if (no) sheetSay(no); else tidyOpen(t[0], colsOf(ch)); }, { dim: !!no, title: no || null }); }) : []);
    }];
    SH.menu = PORTAL.menu.open({ at: at, cls: "ds-cmenu", id: "ds-m", label: "What can be done with what is chosen", letters: true, rows: tcards().menu(more), shut: function () { SH.menu = null; }, back: function () { if (SH.api) SH.api.stand(); } });
  }
  function tidyNo(c, k) { var s = SH.api && SH.api.sheet(); return s && PORTAL.cells.looks(s) ? PORTAL.cells.why(s, { k: k, cols: [0] }) : ""; }
  // the one side panel: what is chosen in its head, then the cards. It opens with a choice on a wide screen; on a phone's width (the
  // sheet from below would cover the cells) and after its cross it opens when the menu asks (`ask`)
  function sheetPane(ask) { lateSheet(function () { sheetPane0(ask); }); quick(); }
  function sheetPane0(ask) {
    var api = SH.api; if (!api) return;
    var fresh = !SH.pane; if (fresh) {
      if (ask) SH.shut = false; else if (SH.shut || window.innerWidth <= 820) return;
      var pane = PORTAL.shell.dock("ds-card", "The sheet"); pane.textContent = ""; document.documentElement.setAttribute("data-colcard", ""); SH.pane = pane;
      var x = h("button", { type: "button", cls: "ib fa-x", id: "ds-card-x", title: "Close", "aria-label": "Close" }, [icon(IC_X)]);
      x.addEventListener("click", function () { SH.shut = true; SH.pane = null; SH.pn = null; SH.body = ""; PORTAL.shell.dock("ds-card", null); document.documentElement.removeAttribute("data-colcard"); });
      SH.name = h("b", { cls: "fl-pn", id: "ds-sheet-name" }); SH.sub = h("small", { id: "ds-sheet-sub" });
      pane.appendChild(h("div", { cls: "fa-ph fl-ph ds-cph tc-ph" }, [h("span", { cls: "ds-cic" }, [icon(IC_SHEET)]), h("span", { cls: "tc-nm" }, [SH.name, SH.sub]), x]));
      // (step TE2d) one column chosen: its card stands here too, as in the view, one press from the cards of its cells; which of the two stays for the visit
      SH.rail = h("div", { cls: "seg ds-way", id: "ds-way", role: "radiogroup", "aria-label": "What the panel shows" }, [["cells", "Cells", IC_SHEET], ["col", "Column", ["M9 4h6v16H9z", "M4 8h2", "M4 16h2", "M18 8h2", "M18 16h2"]]].map(function (o) {
        var b = h("button", { type: "button", cls: "seg-b", role: "radio", id: "ds-way-" + o[0], "data-v": o[0] }, [icon(o[2]), h("span", { text: o[1] })]); b.addEventListener("click", function () { SH.way = o[0]; sheetPane(true); });
        b.addEventListener("keydown", function (e) { if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return; e.preventDefault(); e.stopPropagation(); var to = b.nextSibling || b.previousSibling; to.click(); to.focus(); }); return b; }));
      SH.late = h("small", { cls: "ds-cnote ds-wsaid", id: "ds-way-said", hidden: "", text: "These facts are of the data as it was saved." }); pane.appendChild(SH.rail); pane.appendChild(SH.late);
      SH.host = h("div", { cls: "fa-pb", id: "ds-card-body" }); SH.host.addEventListener("click", function (e) { if (e.isTrusted && e.target.closest(".pn-fold") && SH.api) SH.api.keys(); });
      // the keys in the panel (step WC1): Enter in a field gives them back to the cell in hand, as a tile does; Undo and Redo are the sheet's on anything that is not typed in
      SH.host.addEventListener("keydown", function (e) {
        var t = e.target, k = String(e.key).toLowerCase(), mod = (e.ctrlKey || e.metaKey) && !e.altKey, text = /^(input|textarea)$/i.test(t.tagName) && !/^(checkbox|radio|range|color|button)$/.test(t.type); if (!SH.api) return;
        if (k === "enter" && text && t.type !== "search" && !t.closest("#" + FM_CARD)) setTimeout(function () { if (SH.api && t.isConnected && !document.querySelector(".pz-back, .pz-card")) SH.api.keys(true); }, 0);
        else if (mod && !text && (k === "z" || k === "y")) { e.preventDefault(); e.stopPropagation(); if (k === "y" || e.shiftKey) SH.api.redo(); else SH.api.undo(); }
      }); if (GD) GD.shut(); GD = guide(); x.before(GD.key); pane.appendChild(GD.el); pane.appendChild(SH.host);
      // Ctrl and C, X or V on anything of the panel that is not typed in are the sheet's: the cell in hand has the keys before the browser copies (point F125)
      pane.addEventListener("keydown", function (e) { if (SH.api && (e.ctrlKey || e.metaKey) && !e.altKey && /^[cxv]$/i.test(e.key) && !/^(input|textarea|select)$/i.test(e.target.tagName) && !String(getSelection())) SH.api.stand(); });
      pane.insertBefore(fmHead(), SH.rail); pane.appendChild(fcCard().low); pane.addEventListener("mousedown", function (e) { if (FM.on && FX && FX.inp.matches(":focus") && !e.target.closest("input, textarea")) e.preventDefault(); });      // (step FV1) a press on the panel leaves the caret in the bar
      SH.host.addEventListener("click", function (e) { var b = e.target.closest(".pn-fold"); if (!b || !b.closest("#" + FM_CARD)) return; e.preventDefault(); e.stopImmediatePropagation(); sheetDo("formula"); }, true);
      SH.host.addEventListener("click", function (e) { if (!SH.api || !SH.api.can().undo || !e.target.closest("a[href]")) return; e.preventDefault(); e.stopImmediatePropagation(); sheetSay(IN_EDIT); }, true);      // a place the card leads to: what was typed is never let go by the way
    }
    var key = colOfSel(shown); if (key && LK.id === shown.id && lookEd(key).p < 0) key = ""; var col = !!key && SH.way === "col", want = col ? "col:" + key : "cells", C = null; if (col) { CARD.id = shown.id; CARD.key = key; C = SH.body === want ? SH.card : cardOf(shown); if (!C) { col = false; want = "cells"; } }
    if (!col) CARD.key = ""; SH.card = C;
    if (SH.body !== want) {
      SH.body = want; SH.host.textContent = ""; SH.host.scrollTop = 0; if (col) SH.pn = cardLay(SH.host, C); else {
      var secs = tcards().secs().concat([Object.assign(tidyCard().sec(), { fold: true, open: false }), Object.assign(formSec(), { when: fcOn, fold: true, open: false, lead: function () { sheetDo("formula"); } })]), own = { f: FCD, t: TDY, w: TCD };
      var ctx = { get: function (k) { return own[k.charAt(0)].get(k.slice(2)); }, set: function (k, v, o) { own[k.charAt(0)].set(k.slice(2), v, o); } };      // a row's key begins with its card's own: Formula f, Tidy t, the table's six w
      SH.pn = PORTAL.panel.build(SH.host, secs, ctx, { kind: "sheet", lazy: true }); GD.take(SH.pn, secs, ctx); fmFold(!!FM.on); var fr = formNo() && document.querySelector("#" + FM_CARD + " .pn-fold"); if (fr) grey(fr, { why: formNo() }); }      // `lazy`: a folded card is built as it is opened
    }
    SH.rail.hidden = !key; Array.prototype.forEach.call(SH.rail.children, function (b) { var on = b.getAttribute("data-v") === (col ? "col" : "cells"); b.classList.toggle("on", on); b.setAttribute("aria-checked", String(on)); b.tabIndex = on ? 0 : -1; }); SH.late.hidden = !(col && SH.api.can().undo);
    var q = tcards().said(), put = function (e, l) { e.textContent = ""; l.forEach(function (x, i) { if (i) e.appendChild(document.createTextNode(" ")); e.appendChild(h("span", { text: x[0], translate: x[1] ? "no" : null })); }); };
    var top = SH.pane.querySelector(".ds-cic"); top.textContent = ""; top.appendChild(icon(C ? C.card.icon : IC_SHEET));
    if (C) { put(SH.name, [[C.card.name, true]]); put(SH.sub, [[C.card.what, false]]); } else put(SH.name, q.name); if (!C) put(SH.sub, [[count(q.cells) + (q.cells === 1 ? " cell" : " cells")]].concat(q.figures ? [["\u00b7", true], [count(q.figures) + (q.figures === 1 ? " figure" : " figures")]] : []));
    if (fresh && ask) GD.hand(); if (SH.pn && SH.pn.paint) SH.pn.paint(); GD.paint(!!C || FM.on); fmPaint();      // opened from a menu: what it was asked for, by the reader's hand (step PV2)
    if (fresh) api.near();      // (step TE2d) the panel takes room from the sheet: the column in hand stays in view
  }
  // what makes a column, in words, for its heading and its card (step FV2): "Made with a formula: adds up Units where Country is France"; one of the reader's own by what the source says of it; "" where it was typed
  function madeSay(s, c, F, cols, raw) {
    var X = PORTAL.cells, Y = PORTAL.formula, T = PORTAL.shell.lang.t, m = X.made(s, c), l, t, i, tabs; if (!m) return "";
    if (m.own) { i = F.col(X.colId(s, c)); l = i < 0 ? null : S.formula(raw, cols[i].key); t = l ? l.say.map(function (x) { return typeof x === "string" ? T(x) : x.n; }).join("") : ""; }
    else {
      tabs = X.tables(s, true); if (Y.fars(m.text).length) tabs = tabs.concat(Y.others(s.own));
      l = Y.sentence(m.text, tabs, m.r, function (q, c) { return ((q.heads && q.heads[c - q.c0]) || T("Column") + " " + Y.colAZ(c)) + (q.far ? " \u00b7 " + q.name : ""); }); if (l) t = l.map(function (x) { return x[1] ? x[0] : T(x[0]); }).join(" ");
      else { i = Y.how.used(m.text); t = i.length ? T(Y.about(i[0])) : Y.spoken(m.text); }      // written by hand, no sentence of a card: what its first function does, else as it is written
    }
    return T(t ? "Made with a formula:" : "Made with a formula") + (t ? " " + t.charAt(0).toLowerCase() + t.slice(1).replace(/\.$/, "") : "");
  }
  // what each column of the sheet is, for its heading (step TE2c): the record's own kind, kept by the column's number, so it stays when the heading is typed over or the
  // column moved; one the record does not know, and a column put in since, by the reader's own rule (PORTAL.ingest.page.kindOf), as a save would read it (step TE2d: `F.kind`)
  function perSaid(from, to) {
    var X = PORTAL.cells, L = PORTAL.shell.lang, c, c0, a, b, up = [], down = [], t = {}; for (c = 0; c < X.cols(from); c++) t[X.colId(from, c)] = c;
    for (c = 0; c < X.cols(to); c++) { c0 = t[X.colId(to, c)]; if (c0 === undefined || X.perSet(from, X.colId(to, c)) === X.perSet(to, X.colId(to, c))) continue; a = X.averaged(from, c0); b = X.averaged(to, c); if (a !== b) (b ? up : down).push(String(X.shows(to, 0, c)).trim() || PORTAL.formula.colAZ(c)); }
    if (!up.length && !down.length) return ""; var l = up.length ? up : down, one = l.length === 1; return L.say(up.length ? l.join(", ") + (one ? " shows per cents: its total is averaged now." : " show per cents: their totals are averaged now.") : l.join(", ") + (one ? " is added up again." : " are added up again."), [l.join(", ")]);
  }
  function headKinds(F, sheet) {
    var X = PORTAL.cells, was = {}, fresh = function (label, words) { return F.kind(-1, label, words); };
    // `label`: what the column's words read as, under that heading, when the sheet was opened; asked once
    return { fresh: fresh, of: function (cid, label) {
      if (label == null) return F.col(cid) < 0 ? null : F.kind(cid); var k = cid + "|" + label; if (was[k]) return was[k];
      for (var j = 0, m = X.cols(sheet), w = [], r, n = Math.min(X.rows(sheet), 1000); j < m; j++) if (X.colId(sheet, j) === cid) for (r = 1; r < n; r++) w.push(X.shows(sheet, r, j));
      return (was[k] = fresh(label, w));
    } };
  }
  // what stands round the sheet while its cells are typed in (step TE2d): the formula bar in the place of the search, so the sheet stays where it stood, and in the title's row, left of Edit,
  // Undo, Redo, Cancel and Save (step ER1; the owner: "move ... as tile icons next to Edit in the same row"). A file's source says "the data" where a typed or pasted one says "the figures" (step DA4c1)
  var SAVING = false; function saveWord(file, kept) { return kept ? "Save" : file ? "Save the data" : "Save the figures"; }
  function editKeys(file, tool, kept) {
    var mod = /Mac|iP(hone|ad|od)/.test(navigator.platform || "") ? "\u2318" : "Ctrl+", no = tool("ds-fig-cancel", "Cancel", IC_X, function () {}), ok = tool("ds-fig-save", saveWord(file, kept), ["M5 12.5l4.5 4.5L19 7.5"], function () {}); ok.title = PORTAL.shell.lang.t(saveWord(file, kept)) + " (" + mod + "S)";
    var step = function (idn, words, ic, k, key) { var b = tool(idn, words, ic, function () { sheetDo(k); }); b.title = PORTAL.shell.lang.t(words) + " (" + mod + key + ")"; b.disabled = true; return b; };
    var qb = tool("ds-quick", "Quick bar", "wand-sparkles", function () { if (QB) QB.flip(); }), dv = h("i", { cls: "ds-dv", "aria-hidden": "true" }); qb.hidden = dv.hidden = true;      // the quick bar made small (PORTAL.quickbar `tile`)
    ok.classList.add("wg-ok"); ok.disabled = no.disabled = true;      // until its sheet stands (`editOn`)
    return { qb: qb, dv: dv, no: no, ok: ok, un: step("ds-fig-undo", "Undo", IC_UNDO, "undo", "Z"), re: step("ds-fig-redo", "Redo", IC_REDO, "redo", "Y") };
  }
  var EDSAID = null;      // what the sheet in Edit is told with: its `line` paints Undo and Redo, also as the tabs' line moves
  function tabsCan() { var T = PORTAL.shell.pages.tabs; return T && T.can && shown ? T.can(shown.id) : { undo: false, redo: false, pushed: 0 }; }
  function editBar(rec, K, kept) {
    var file = !!rec.file, msg = h("p", { cls: "ds-fig-msg", id: "ds-fig-msg", role: "status" }), no = K.no, ok = K.ok, un = K.un, re = K.re;
    return { bar: fxBar(kept ? kept.why : ""), file: file, msg: msg, no: no, ok: ok, un: un, re: re, said: EDSAID = { formula: function (k) { fxPaint(); if (FX.inp.readOnly) return; if (k === "=") FX.inp.value = "="; FX.inp.focus(); var n = FX.inp.value.length; FX.inp.setSelectionRange(n, n); fxMirror(); fxAsk(); }, change: function () { msg.textContent = ""; if (UNS) UNS.soon(); if (kept) { var g = PORTAL.cells.growing(SH.api.sheet()), was = SH.grown || 0; SH.grown = g.length; if (g.length > was && !g[g.length - 1].t) setTimeout(function () { if (SH.api && fcOn()) sheetDo("formula"); }, 0); } fxPaint(); if (FM.on) { if (SH.types) FCD.load(); else FCD.again(); FCD.show(); } if (SH.find) SH.find.changed(); lookBar(); }, select: function () { if (FM.on && FCD.moved) FCD.moved(); else { FCD.load(); if (GD) GD.chose(); } sheetPane(); fxPaint(); if (SH.find) SH.find.moved(); }, menu: sheetMenu, sum: function () { sheetSum(); }, tie: function (on) { sheetSum(on ? "tie" : "untie"); }, find: sheetFind, typing: function (on) { if (!!SH.types === on) return; SH.types = on; quick(); }, rolled: function () { if (QB) QB.paint(); }, keys: sheetKeys,
      pasted: function () { if (NEW && !NEW.asked && PORTAL.sheetface.begins(SH.api.sheet()).more) newAsk(); },
      // Undo and Redo step through the sheet's line and the tabs' as one (point D12; F126, F127): of both, the last act first
      line: function () { var c = SH.api ? SH.api.can() : { undo: false, redo: false }, T = tabsCan(); un.disabled = !(c.undo || T.undo); re.disabled = !(c.redo || T.redo); },
      undone: function (since) { var T = PORTAL.shell.pages.tabs, did = !!(T && T.back && shown && T.back(shown.id, since)); if (did) this.line(); return did; },
      redone: function (since, pushed) { var T = PORTAL.shell.pages.tabs, did = !!(T && T.fore && shown && T.fore(shown.id, since, pushed)); this.line(); return did; },
      pushed: function () { return tabsCan().pushed; } } };
  }
  // While a save works the sheet takes nothing and can still be read and scrolled (step HF8, decision 10014; decision 9209 stays: what is saved is the sheet as it stood at the click). Everything
  // inside the part that scrolls and everything beside it is set aside (`inert`), the part that scrolls itself is not, so the wheel, a finger and its bars move it; no key reaches the sheet meanwhile
  var HELD_SAID = "The sheet can be scrolled meanwhile; typing waits until it is saved.";
  function sheetHeld(el, on) {
    var sc = el.querySelector(".gd-esc"), list = sc ? [].slice.call(sc.children) : [el], n;
    for (n = sc; n && n !== el; n = n.parentNode) [].forEach.call(n.parentNode.children, function (x) { if (x !== n) list.push(x); });      // beside it, at every level up to the sheet
    list.forEach(function (x) { if (on) x.setAttribute("inert", ""); else x.removeAttribute("inert"); });
    if (on) { if (!el._held) { el._held = function (e) { e.stopImmediatePropagation(); e.preventDefault(); }; ["keydown", "keypress", "beforeinput", "paste", "cut", "drop"].forEach(function (k) { el.addEventListener(k, el._held, true); }); } var a = root.activeElement; if (a && el.contains(a) && a.blur) a.blur(); }
    else if (el._held) { ["keydown", "keypress", "beforeinput", "paste", "cut", "drop"].forEach(function (k) { el.removeEventListener(k, el._held, true); }); el._held = null; }
  }
  // a column made on the table of a sheet that is none: the source's look stays as it is kept, with what the columns of one's own wear
  function madeLook(raw, l, F, M) {
    var o = JSON.parse(JSON.stringify(raw.look || {})), own = {}; F.cols.forEach(function (c) { if (c.own) own[c.key] = 1; }); Object.keys(M ? M.keys : {}).forEach(function (k) { own[M.keys[k]] = 1; });
    ["wear", "top", "end", "cw", "per"].forEach(function (k) { Object.keys(own).forEach(function (c) { if (l[k] && l[k][c] !== undefined) (o[k] = o[k] || {})[c] = l[k][c]; else if (o[k]) delete o[k][c]; }); if (o[k] && !Object.keys(o[k]).length) delete o[k]; }); return o;
  }
  function editOn(id, rec, E) {
    var P = PORTAL.shell.pages, api = shown.api, file = E.file, msg = E.msg, ok = E.ok, no = E.no, F = shown.F; SH.api = api; SH.find = null; SH.flat = file; SH.shut = false; SH.grown = 0;
    var named = function (b, t) { b.lastChild.textContent = t; b.title = t; b.setAttribute("aria-label", t); };
    ok.disabled = no.disabled = false; no.addEventListener("click", editOut);
    // (step OE1) a source whose data is not changed here: its look alone is kept, no row of its data is written and nothing that reads it is drawn again
    var waits = function () { if (!UNS || !UNS.busy()) return false; msg.textContent = COMING; UNS.then = function () { ok.click(); }; return true; };      // the words kept before are still on their way: the save waits for them
    if (shown.kept) ok.addEventListener("click", function () {
      if (waits()) return; if (UNS) UNS.now(); ok.disabled = no.disabled = true; var M = F.mades(api.doc()), KL = F.kept(viewLifted(shown, api.doc()), M && M.keys), look1 = shown.kept.table ? madeLook(shown.raw, KL.look(shown.raw), F, M) : KL.look(shown.raw), adds = M && M.said.length ? M : null; if (adds) msg.textContent = "Working out the new figures\u2026"; SAVING = true; api.el.setAttribute("inert", "");
      P.look(id, look1, F.seen ? KL.sheet : null, F.named(api.doc(), M && M.keys), adds).then(function (on) { SAVING = false; if (on !== true) { if (UNS) UNS.soon(); api.el.removeAttribute("inert"); ok.disabled = no.disabled = false; msg.textContent = on || ""; return; } told = [adds ? (rec.file ? "The column is kept: a newer file works it out again." : "The column is kept: it is worked out again when the figures change.") : "The look is kept: this data source shows it from now on."].concat(M && M.none.length ? [" ", "A column without a formula was left out."] : []); if (LK.line) LK.line.clear(); viewOff(); editOut(); viewKeep(); });
    }); else ok.addEventListener("click", function () {
      // "Saving…" is the button's name, and the sheet's last line says how far it is, drawn before the work begins, so a large sheet's save never looks like a frozen page (step DA4c1)
      if (waits()) return;
      var again0 = ((shown.raw || {}).source || {}).again; if (UNS) UNS.now(); ok.disabled = no.disabled = true; named(ok, "Saving\u2026"); msg.textContent = file ? "Reading the data\u2026" : "Reading the figures\u2026"; msg.appendChild(h("span", { cls: "ds-fig-wait", text: HELD_SAID })); var tall = 0, sight = function () { Promise.resolve().then(function () { if (msg.offsetHeight === tall) return; tall = msg.offsetHeight; if (msg.scrollIntoView) msg.scrollIntoView({ block: "nearest" }); }); }; sight(); SAVING = true;      /* (step HF8) the line is brought into sight, whole, where the page itself scrolls (a phone), again when it takes a row more (measured once its words are said in the reader's language): how far the save is is never under the screen nor behind the bar at its foot */ if (rec.fresh) P.fresh.saving(id, true);
      if (SH.find) SH.find.shut(); sheetHeld(api.el, true); E.bar.setAttribute("inert", "");      // the sheet as it stood at the click is what is saved: it takes no key until the save ends (step DA4a3: a large save takes a while and never holds the page); it can be read and scrolled meanwhile (step HF8)
      new Promise(function (go) { requestAnimationFrame(function () { setTimeout(go, 0); }); }).then(function () {
        // how far the save is, said on the sheet's last line (step DA4a3): the sheet's words read, the file's text made, read, kept
        var SAID = { words: file ? "Reading the data…" : "Reading the figures…", file: "Writing them out…", reading: "Reading them as a file is read…", keeping: "Keeping them…" }, K = F.kept(viewLifted(shown, api.sheet()));
        var lastSaid = ""; return P.retype(id, null, rec.fresh ? PORTAL.sheetface.cut(K.sheet) : K.sheet, { look: K.look, said: function (k, f) { var t = SAID[k] || "", pc = f > 0 && f < 1 ? " " + Math.round(f * 100) + "%" : ""; if (lastSaid !== t + pc) { lastSaid = t + pc; msg.textContent = t; if (pc) msg.appendChild(h("span", { translate: "no", text: pc })); msg.appendChild(h("span", { cls: "ds-fig-wait", text: HELD_SAID })); sight(); } } });      // (step HF8) and that the sheet can be scrolled while typing waits
      }).then(function (r) {
        // what this save changed of a file's source, in a count (step DA4c1), then what follows for the charts
        SAVING = false; var newly = r.named.length ? [" ", r.named.length === 1 ? "A column without a heading is now called" : "Columns without a heading are now called", " " + r.named.join(", ") + "."] : [], ed = r.edits ? (r.did ? r.did.concat(["."]) : S.editsSaid(r.edits)) : null;
        if (ed && ed.length === 1 && !newly.length && !r.gone.length) told = ["The data is as it was; how the sheet looks is kept."];      // a look alone, the total row among it (step SV1)
        else told = (ed ? ed.concat([" "]) : []).concat([file ? "The data was changed: every chart drawn from it shows it when it is opened next." : "The figures were changed: every chart drawn from them shows them when it is opened next."].concat(newly).concat(r.gone.length ? [" ", "No longer there: " + r.gone.join(", ") + ".", " ", r.gone.length === 1 ? "A chart that used it says so in its tile." : "A chart that used one of them says so in its tile."] : []));
        if (!rec.fresh && !again0 && r.notes && r.notes.out && r.notes.out.again && !r.notes.out.counted) told = told.concat([" "], P.fresh.twice(r.notes.out));      // (step R-Read-3) lines that say the names again are left out from this save on: said the once
        if (rec.fresh && NEW) { NEW.kept = true; NEW.out = r.notes.out; NEW.asked = NEW.asked || !!root.getElementById("ds-first"); told = (P.fresh.read(r.notes) || []).concat(newly); }      // (step NE1) its first save: what the reader did with it, in words
        sheetHeld(api.el, false); if (LK.line) LK.line.clear(); viewOff(); editOut(); viewKeep();
      }, function (e) { SAVING = false; if (UNS) UNS.soon(); if (rec.fresh) P.fresh.saving(id, false); if (rec.fresh && PORTAL.sheetface.begins(api.sheet()).row >= 0) newAsk(); sheetHeld(api.el, false); E.bar.removeAttribute("inert"); ok.disabled = no.disabled = false; named(ok, saveWord(file)); msg.textContent = (e && e.message) || "The figures could not be read."; });
    });
    fcCard().load(); fxPaint(); quick();
    // reached from a column's card (step TL1): its column chosen, the tool in hand
    var ask = TDY_ASK, c = 0, sheet = api.sheet(), m = PORTAL.cells.cols(sheet); TDY_ASK = null; if (rec.fresh) api.pick({ cell: [0, 0] }); api.stand(true);      // the keys are the sheet's, and nothing scrolls for it
    if (CARD.key && CARD.id === id) { if (shown.cols.some(function (x) { return x.key === CARD.key; })) cardPaint(); else CARD.key = ""; }      // the column's card that stood in the view stands on
    if (!ask || ask.id !== id) return; if (ask.add) { SH.asked = ask.name || ""; if (UNS && UNS.busy()) UNS.then = function () { calcNew(id); }; else calcNew(id); return; } c = F.place(sheet, F.slot(ask.key));
    if (c >= 0 && c < m) { api.pick(ask.tool ? { col: c } : { cell: [1, c] }); if (ask.tool) tidyOpen(ask.tool, [c]); else { if (ask.name && ask.name !== String(PORTAL.cells.shows(sheet, 0, c)) && !colName(F, F.slot(ask.key), ask.name).why) api.act({ k: "put", at: [0, c], t: ask.name, name: 1 }); if (fcOn()) sheetDo("formula"); else EDSAID.formula(""); } }
  }
  document.addEventListener("portal.brand", function () { if (idNow() && PORTAL.smallChart && PORTAL.smallChart.heading) PORTAL.smallChart.heading(box); });      // another theme, or its Header option changed, while the page stands
  // a newer file was used, a folder chosen or let go (step DA3c2): the page is drawn afresh where it shows
  // `soft` (step FS2: a source its formulas read changed): a sheet being typed in only shows its results anew, so nothing typed is lost (the sheet being saved is drawn once, by its own save)
  PORTAL.dataTyping = function () { return idNow() ? typing || "" : ""; };      // the source whose sheet is being typed in (step MN1; step WB1b: its copy is never changed under the reader's hands)
  PORTAL.dataAt = function (r, c) { var a = SH.api || (shown && shown.api); if (idNow() && a) { a.choose(r, c); a.stand(); } };      // (step FM2) a cell of the sheet that shows, led to by a line
  PORTAL.dataAgain = function (soft) { if (!idNow() || SAVING || (soft === "idle" && typing)) return; if (soft && typing) { if (SH.api) SH.api.again(); if (SH.pn && SH.pn.paint) SH.pn.paint(); tabsPaint(); return; } draw(true); };
  // the browser's own print (step SV1): the sheet as an element holds only the rows in view, so a plain table of the rows that show stands in its place on paper, up to 2,000 of them, with no
  // button; what is left out is said. Its own print, with every row and a preview: templates/sourcepaper.js (step OUT)
  var PAPER = 2000, sheetOfPaper = null;
  function paperOff() { if (sheetOfPaper) sheetOfPaper.remove(); sheetOfPaper = null; box.removeAttribute("data-paper"); document.documentElement.removeAttribute("data-paper"); }
  window.addEventListener("beforeprint", function () {
    paperOff(); if (!idNow() || !shown || !shown.api || !shown.api.el.isConnected) return; var q = shown.api.paper(PAPER), more = q.rest ? [h("p", {}, [q.rest === 1 ? null : count(q.rest) + " ", h("span", { text: q.rest === 1 ? "1 more row is not printed." : "more rows are not printed." }), " ", h("span", { text: "Download writes every row." })])] : []; if (!typing && !S.piled(shown.raw)) more = PORTAL.srcout.stays(outOf()).concat(more);
    sheetOfPaper = h("div", { cls: "gd-paper", id: "ds-paper" }, [h("h2", { translate: "no", text: shown.rec.name })].concat(more, [q.el])); box.appendChild(sheetOfPaper); box.setAttribute("data-paper", ""); document.documentElement.setAttribute("data-paper", "");
  });
  window.addEventListener("afterprint", paperOff);
  (root.getElementById("app") || root).appendChild(box);
  window.addEventListener("hashchange", function () { if (UNS && UNS.id !== idNow()) unsAway(); if ((CARD.key && CARD.id !== idNow()) || (ABT.id && ABT.id !== idNow())) cardShut(); if (COLWAY !== idNow()) COLWAY = ""; if (!idNow()) { typing = ""; want = ""; backTo = null; VIEW0 = null; NEW = null; sheetShut(); } });      // leaving the page lets the typed cells go, as Cancel does
  return { show: function () { draw(); } };
});
