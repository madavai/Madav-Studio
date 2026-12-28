// The list Earlier versions (PORTAL.verslist; step VS1, docs/briefs/VS1.md): one window for a data source, a dashboard and a presentation. A day a line, its versions under it with their time and what
// changed; the one pressed is shown beside it, untouched; Bring back makes it the document again. It keeps nothing and knows no store: PORTAL.versions has the rules, the place hands in the rest.
//
//   open({ name, tabs: [{ id, name }], at: the tab in hand, list() -> a promise of PORTAL.versions.lines, see(tab, line) -> a promise of what is shown, or null, back(line) -> a promise: true once it is done,
//          diff(tab, line, under)?: a promise of what was changed since the line under it (PORTAL.versdiff's difference, or the words why there is none), marked in the sheet and gone through by Next change,
//          left()?: a promise of the tabs whose changes are not saved and would not fit an earlier version: said before Bring back, in the words of a newer file (F345),
//          draw(host, seen)?: how a kind other than a data source is shown })
PORTAL.verslist = (function () {
  "use strict";
  var P = PORTAL, V = P.versions, MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function el(tag, at, kids) { var n = document.createElement(tag); Object.keys(at || {}).forEach(function (k) { if (at[k] == null) return; if (k === "text") n.textContent = at[k]; else n.setAttribute(k, at[k]); }); (kids || []).forEach(function (k) { if (k) n.appendChild(k); }); return n; }
  function two(n) { return (n < 10 ? "0" : "") + n; }
  function time(at) { var d = new Date(at); return isNaN(d) ? "" : two(d.getHours()) + ":" + two(d.getMinutes()); }
  function dayName(day) { var t = new Date(), y = new Date(); y.setDate(y.getDate() - 1); return day === V.dayOf(t) ? "Today" : day === V.dayOf(y) ? "Yesterday" : P.sources.when(day + "T12:00:00"); }
  function icon(paths) { if (typeof paths === "string") return P.icons.node({ name: paths, weight: 1.9 }); var N = "http://www.w3.org/2000/svg", g = document.createElementNS(N, "svg"); g.setAttribute("viewBox", "0 0 24 24"); g.setAttribute("aria-hidden", "true"); paths.forEach(function (d) { var q = document.createElementNS(N, "path"); q.setAttribute("d", d); g.appendChild(q); }); return g; }
  function count(n) { return (+n || 0).toLocaleString("en-US"); }
  // a data source's rows as its page shows them: the one sheet, read (PORTAL.sheetface, PORTAL.grid)
  // (a view's sheet wears the views' own styles, so it stands in a root of its own; its filters are left out: a version is looked at)
  // (its rows reach from its line down to the window's foot, by the layout: the page's own height for a sheet is let go here; the last line takes room only while it says something)
  var OWN = ":host{min-height:0;height:100%;padding:0;background:none}#vs-host,#vs-grid{height:100%}#vs-grid{grid-template-rows:minmax(0,1fr);grid-auto-rows:auto;gap:0}#vs-grid>.gd-box{grid-row:1}#vs-grid .gd-esc{flex:1 1 auto;min-height:0;max-height:none}#vs-grid .gd-f,#vs-grid .gd-efoot:has(>.gd-note:empty):not(:has(>.ds-said)){display:none}";
  function sheet(face, x, said) {
    var at = el("div", { class: "vs-sheet", "data-look": "brand", "data-theme": document.documentElement.getAttribute("data-theme") }), sr = at.attachShadow({ mode: "open" }), css = document.getElementById("css-portal"), host = el("div", { id: "vs-host" }); P.sheets.put(sr, "base", css ? css.textContent : ""); P.sheets.put(sr, "own", OWN);
    if (P.shell.dress) P.shell.dress(sr); if (P.shell.lang && P.shell.lang.root) P.shell.lang.root(sr); sr.appendChild(host); face.appendChild(at); if (P.smallChart && P.smallChart.heading) P.smallChart.heading(host);
    var S = P.sources, raw = x.data, d = S.derive(raw), I = P.ingest.page, F, figure = function (v) { return v == null || v === "" ? "" : typeof v === "number" ? v.toLocaleString("en-US", { maximumFractionDigits: 4 }) : String(v); };
    var month = function (v) { var m = /^(\d{4})-(\d{2})/.exec(String(v || "")); return m && MON[+m[2] - 1] ? MON[+m[2] - 1] + " " + m[1] : v ? String(v) : ""; }, kindIs = function (k) { var K = S.KINDS.filter(function (q) { return q[0] === k; })[0]; return K ? { is: K[0], what: K[1], icon: K[2] } : { is: "text" }; };
    F = P.sheetface.of({ was: null, rec: x.rec, raw: raw, table: d, seen: x.seen, facts: function (k) { return P.profile.one(d, k); }, figure: figure, month: month, count: count, wait: function (fn) { setTimeout(fn, 0); },
      rowsIn: function (rows) { return I.rowsIn((raw.source && raw.source.file) || "Typed figures.csv", rows, raw.counted === 1, S.headAt(raw), raw); }, kind: function (label, words) { return kindIs(I.kindOf ? I.kindOf(label, words, !d.month) : "dim"); } });
    var look = F.look(), s = F.sheet(look, false); F.opened(s);
    var api = P.grid(document.createElement("div"), { mode: "read", id: "vs-grid", sheet: s, icon: icon, flat: !!x.rec.file, count: count, label: "The rows as they stood", rows: look.rows || "normal", hold: S.look.apply(F.keys, look).hold, foot: F.foot, order: F.order, offer: F.offer, chip: F.chip, rows1: d.rows.length, plain: S.headLow(raw), state: { filters: {} },
      kinds: function (slot, label) { return label == null ? (F.col(slot) >= 0 ? F.kind(slot) : null) : F.kind(-1, label, []); }, kindOf: function (label, words) { return F.kind(-1, label, words); }, whyOrder: F.whyOrder, why: function () { return "An earlier version is only looked at. Bring it back to change it."; }, none: function () { return "No rows here."; }, said: { select: function () { if (said) said(api.place().at); } } }); PORTAL.kpiHost.ownData(api.el, d); host.appendChild(api.el); api.foot();
    var sc = api.el.querySelector(".gd-esc"); if (sc && typeof ResizeObserver === "function") new ResizeObserver(function () { sc.dispatchEvent(new Event("scroll")); }).observe(sc);      // the window made larger or smaller: the rows of the new room are drawn, as after a scroll
    return { mark: function (d) { api.notes(marks(d, F)); }, go: function (s) { return s.r < 0 ? "" : api.noteGo(s.r, s.key === undefined ? undefined : F.slot(s.key)); }, key: function (slot) { return F.key(slot); } };
  }
  // what was changed since the version under it, as the one sheet marks it (`notes`; step VS1b, F290): a changed cell, a row or a column put in, a line where some were taken out, a look
  function tell(l) { var t = P.shell && P.shell.lang && P.shell.lang.t || String; return l.map(function (x) { return typeof x === "string" ? t(x) : x.own; }).join(""); }
  function marks(d, F) {
    var cell = function (r, k) { var q = d.row(r); return q && q.cells && q.cells[k] ? "nt-cell" : q && q.look && q.look[k] ? "nt-look" : ""; };
    return { say: function (r, slot, whole) { return tell(P.versdiff.note(d, r, slot === null ? null : F.key(slot), whole)); },
      row: function (r) { var q = d.row(r), c = null; if (!q) return null; [q.cells, q.look].forEach(function (l) { Object.keys(l || {}).forEach(function (k) { (c = c || {})[F.slot(k)] = cell(r, k); }); }); return { cls: q.in ? "nt-in" : q.moved ? "nt-mv" : q.looks ? "nt-look" : "", cells: c, out: q.out ? (q.end ? "under" : "over") : "" }; },
      col: function (slot) { var q = d.col(F.key(slot)); return q ? { cls: q.in ? "nt-in" : q.was ? "nt-cell" : q.look ? "nt-look" : "", out: q.out ? (q.end ? "right" : "left") : "" } : null; } };
  }
  function open(o) {
    var list = el("div", { class: "vs-list", id: "vs-list", role: "listbox", "aria-label": "Earlier versions", tabindex: "-1" }), face = el("div", { class: "vs-face", id: "vs-face" }), said = el("p", { class: "vs-said", id: "vs-said", role: "status" }), tabs = el("div", { class: "seg vs-tabs", id: "vs-tabs", role: "group", "aria-label": "Tabs", hidden: "" });
    var what = el("p", { class: "vs-what", id: "vs-what", role: "status", hidden: "" }), next = el("button", { type: "button", class: "tb", id: "vs-next", text: "Next change", hidden: "" }), warn = el("p", { class: "vs-said vs-left", id: "vs-left", role: "status", hidden: "", text: "It has changes that are not saved. Once this version is back they do not fit it any more: open it and save them first, or go on without them." }), left = [], lines = [], D = null, step = -1, shown = null, led = false;
    var on = null, tab = o.at, asked = 0, busy = false, full = V.told(), go = el("button", { type: "button", class: "tb pz-go", id: "vs-back", text: "Bring back" }), no = el("button", { type: "button", class: "tb", text: "Close" });
    if (!o.tabs.some(function (t) { return t.id === tab; })) tab = o.tabs[0].id; go.disabled = true;
    var w = P.win.open({ title: "Earlier versions", line: el("p", { translate: "no", text: o.name }), body: el("div", { class: "vs-box" }, [list, el("div", { class: "vs-side" }, [el("div", { class: "vs-top" }, [said, next]), warn, tabs, what, face])]), foot: [no], cls: "up-card vs-card", id: "vs-win", full: { key: "versions", id: "vs-full" } });
    no.addEventListener("click", w.close);
    function words(host, l) { l.forEach(function (t) { host.appendChild(typeof t === "string" ? el("span", { text: t }) : el("span", { translate: "no", text: t.own })); }); return host; }
    // what was changed since the version under it (step VS1b): said in a line with the marks the sheet has, then one after the other by Next change, or of the cell pressed
    function sums() { what.textContent = ""; P.versdiff.sums(D).forEach(function (x, i) { what.appendChild(words(el("span", { class: "vs-sum" }, [x[0] ? el("i", { class: "nt-" + x[0], "aria-hidden": "true" }) : null]), x[1])); }); }
    function plain(t) { D = null; step = -1; what.textContent = ""; words(what, [t]); next.hidden = true; }
    function compare(n, x) {
      if (!o.diff) return; what.hidden = false; plain("Looking for what was changed\u2026"); o.diff(tab, x, lines[lines.indexOf(x) + 1] || null).then(function (d) {
        if (n !== asked || !w.el.isConnected) return; if (typeof d === "string" || !P.versdiff.sums(d).length) { plain(typeof d === "string" ? d : "Nothing was changed here since the version before."); return; } D = d; step = -1; next.hidden = !d.steps.length; sums(); if (shown) shown.mark(d);
      }).then(null, function (e) { if (n !== asked) return; plain("Its state before is let go, so nothing can be compared."); if (window.console) console.error(e); });
    }
    next.addEventListener("click", function () {
      if (!D || !shown) return; step = (step + 1) % D.steps.length; var s = D.steps[step]; led = true; var why = shown.go(s); led = false; what.textContent = "";
      words(what, ["Change " + count(step + 1) + " of " + count(D.steps.length), { own: ". " }].concat(P.versdiff.says(D, s), why ? [{ own: ". " }, why === "left" ? "It is not among the rows that show" : "It is hidden here"] : []));
    });
    function at(p) { if (!D || led) return; var l = P.versdiff.note(D, p[0], shown.key(p[1])); if (l.length) { what.textContent = ""; words(what, l.map(function (x) { return x.own === "\n" ? { own: ". " } : x; })); } else sums(); }
    function warned() { warn.hidden = !on || on.on || !left.some(function (t) { return !!on.of[t]; }); }
    function show() {      // the version chosen, in the tab chosen
      warned();
      var n = ++asked, x = on; Array.prototype.forEach.call(list.querySelectorAll("[role=option]"), function (b) { var me = b._x === x; b.setAttribute("aria-selected", String(me)); b.classList.toggle("on", me); b.tabIndex = me ? 0 : -1; });
      go.disabled = x.on || busy; if (x.on) go.remove();      // Bring back stands on the line chosen, beside its time; the version in use says so there
      else { var b0 = list.querySelector(".vs-v.on"), day = b0.parentNode; day.appendChild(go); go.style.gridRow = b0.style.gridRow; }
       said.textContent = ""; words(said, x.on ? ["This is the one in use."] : ["As it stood", " " + P.unsaved.since({ when: x.at })].concat(o.tabs.length > 1 || o.draw ? [] : [", ", count(x.rows) + (x.rows === 1 ? " row" : " rows")]));
      var stay = o.tabs.filter(function (t) { return (x.miss || []).indexOf(t.id) >= 0; }); if (stay.length) { words(said, [". ", "Its state of then is let go, so it stays as it is:"]); said.appendChild(el("span", { translate: "no", text: " " + stay.map(function (t) { return t.name; }).join(", ") })); }
      var L = o.tabs.filter(function (t) { return x.of[t.id] !== undefined; }); if (!L.some(function (t) { return t.id === tab; })) tab = L[0].id; tabs.hidden = L.length < 2; tabs.textContent = "";
      L.forEach(function (t) { var b = el("button", { type: "button", class: "seg-b" + (t.id === tab ? " on" : ""), "aria-pressed": String(t.id === tab), translate: "no", text: t.name }); b.addEventListener("click", function () { tab = t.id; show(); }); tabs.appendChild(b); });
      face.textContent = ""; face.appendChild(el("p", { class: "empty", text: "Reading its rows\u2026" }));
      var lost = function () { if (n !== asked || !w.el.isConnected) return; go.disabled = true; face.textContent = ""; face.appendChild(el("p", { class: "empty", text: "This version could not be read. Nothing was changed." })); };
      shown = null; compare(n, x); o.see(tab, x).then(function (got) { if (n !== asked || !w.el.isConnected) return; if (!got) { lost(); return; } face.textContent = ""; shown = (o.draw || sheet)(face, got, at) || null; if (D && shown) shown.mark(D); }).then(null, function (e) { lost(); if (window.console) console.error(e); });
    }
    function line(x) {
      var b = el("button", { type: "button", class: "vs-v", role: "option", "data-at": x.at }, [el("b", { translate: "no", text: time(x.at) }), words(el("span", { class: "vs-w" }), V.said(x.made))]), t = x.tab && o.tabs.filter(function (q) { return q.id === x.tab; })[0]; b._x = x;
      if (x.on) b.appendChild(el("small", { class: "vs-in" }, [el("span", { text: "In use" })])); if (t) b.appendChild(el("small", {}, [el("span", { translate: "no", text: t.name })])); b.addEventListener("click", function () { on = x; show(); }); return b;
    }
    list.addEventListener("keydown", function (e) {
      var l = Array.prototype.slice.call(list.querySelectorAll("[role=option]")), i = l.indexOf(document.activeElement), to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: l.length - 1 }[e.key]; if (to === undefined || i < 0) return; e.preventDefault(); if (l[to]) { l[to].focus(); l[to].click(); }
    });
    go.addEventListener("click", function () { if (busy || !on || on.on) return; busy = go.disabled = true; o.back(on).then(function (ok) { busy = false; if (ok) w.close(); else if (w.el.isConnected) go.disabled = false; }); });
    if (o.left) o.left().then(function (l) { left = l; warned(); }, function () {});
    o.list().then(function (l) { lines = l;
      if (!w.el.isConnected) return; if (full) list.appendChild(el("p", { class: "vs-note", id: "vs-room", text: "This browser's room was full: the oldest versions were let go." }));
      V.days(l).forEach(function (d) { list.appendChild(el("div", { class: "vs-day", role: "group", "aria-label": dayName(d.day) }, [el("h3", { text: dayName(d.day) })].concat(d.lines.map(function (x, i) { var b = line(x); b.style.gridRow = i + 2; return b; })))); });      // each line its own row, so Bring back can stand on one
      if (l.length < 2) list.appendChild(el("p", { class: "vs-note", id: "vs-none", text: "Nothing was changed yet. Each Save and each newer file will stand here, the last of each day for 30 days." }));
      if (l.length) { on = l[0]; show(); var f = list.querySelector("[role=option]"); f.focus(); } }, function () { list.appendChild(el("p", { class: "vs-note", text: "The earlier versions could not be read in this browser." })); });
    return w;
  }
  return { open: open };
})();
