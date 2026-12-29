/* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
offers: nothing
offers on PORTAL: headDraw
uses on PORTAL chead.js: chead
*/
// One tile's head drawn, for the app and a downloaded file alike (step HD1; the owner's observation 355: "Every tile's icons and
// everything are supposed to be consistent. It is supposed to be a single code"; chosen "One shared head"). What a head shows is the one
// rule PORTAL.chead (its form, Measure, By, the filter of its own, the three dots' entries); this part draws it: the form button with the
// chart's own drawing and its pop-up of forms, Measure and By as icon tiles with their menus, the filter button, the three dots and their
// menu. The app's tiles and slide charts draw their head here (PORTAL.farNode.head and .dots are these two), and a dashboard downloaded
// as HTML carries this part in its playing slice (engine/build/slice.py) and draws every tile's head here too, handing an engine of its
// own values: `e` { art(form), about() -> { forms }, put(d, key, v) -> { d } | { why }, opts? } and `a` { d, measures, dims }, with
// `mode: "file"` (PORTAL.chead: no filter of its own, nothing kept, nothing to go back to). Nothing here reads a source or makes a KPI.
//   head(node, c)   c: { e, a, it: { id }, kept, mode, set(d2), back?, kinds?, noM? (a tile that adds up no one measure) } -> the head's group of buttons (`.wg-hh`), or null
//   dots(node, c)   c: { entries (PORTAL.chead.dots), act(k, btn), name, root } -> the three dots' button, or null
//   forms(btn, o)   the list a chart's form is chosen from, the one list wherever it is chosen (step EN7; observation 459, row 7): the head's
//                   form button, a living block's kinds, a page's own chart (heads.js). Tiles of each form's own drawing, named on hover.
//                   o: { host, list: [[key, words, what is said on hover where it is more than its words]], now, art(key) -> its drawing, pick(key), home?: the key the tile was made with,
//                   head?: a line over them, label, shut() } -> the menu standing, or null
//   dump(root)      every tile's head as values: [{ id, title, ctl: ["form", "m:<word>", "by:<word>", "filt", "ideas", "alive", "more", …] }]
//   same(app, file) where the app's and a file's heads differ, tile by tile and in order, the app's own controls aside (APP) -> [said]
PORTAL.headDraw = (function () {
  // the head itself: the chart's form as its drawing (a click shows the forms that can show it), its measure and what it is grouped
  // by as small menus; every choice is checked by the page's own rule (`put`), and what it cannot show is said under the head
  var FLAT = null;      // the tile and the column whose list of values stays open while it is ticked (plan step FT1), with what the list keeps (step EN5: its `keep`)
  function forms(btn, o) {
    var pop = PORTAL.menu.open({ by: btn, host: o.host, side: "end", cls: "wg-hpop wg-hforms", label: o.label || btn.getAttribute("aria-label"), shut: o.shut, rows: (o.head ? [o.head] : []).concat(o.list.map(function (x) {
      var on = String(x[0]) === String(o.now), home = o.home != null && String(x[0]) === String(o.home) && !on, said = x[1] + (home ? " (as the tile was made)" : ""), b = document.createElement("button");
      b.type = "button"; b.setAttribute("role", "menuitemradio"); b.setAttribute("aria-checked", String(on)); if (on || home) b.className = on ? "on" : "wg-home"; b.setAttribute("data-v", String(x[0])); b.title = x[2] || said; b.setAttribute("aria-label", said); b.appendChild(o.art(x[0]));
      if (x[3]) { b.setAttribute("aria-disabled", "true"); b.classList.add("wg-hno"); b.title = x[1] + ": " + x[3]; b.setAttribute("aria-label", b.title); }      // one that does not fit stands greyed with its reason; a press says it (F220)
      b.addEventListener("click", function (ev) { ev.stopPropagation(); if (x[3]) { PORTAL.said.say(x[3], { undo: false }); return; } pop.shut(); if (!on) o.pick(x[0]); }); return b;
    })) });
    if (pop) pop.el.setAttribute("data-cols", "6");
    return pop;
  }
  function head(node, c) {
    var NS = "http://www.w3.org/2000/svg", e = c.e, a = c.a, d = a.d;
    function h(tag, at, kids) { var n = document.createElement(tag); Object.keys(at || {}).forEach(function (x) { if (at[x] == null) return; if (x === "cls") n.className = at[x]; else if (x === "text") n.textContent = at[x]; else n.setAttribute(x, at[x]); }); (kids || []).forEach(function (k) { if (k) n.appendChild(k); }); return n; }
    function icon(paths) { var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "icon"); s.setAttribute("aria-hidden", "true"); paths.forEach(function (p0) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", p0); s.appendChild(p); }); return s; }
    var hr = node.querySelector(":scope > .panel-head > .wg-hr, :scope > .wg-hr"), ph = node.querySelector(":scope > .panel-head");
    if (!hr) { hr = h("div", { cls: "wg-hr" + (ph ? "" : " wg-hrf") }); (ph || node).appendChild(hr); }
    var pop = null, MN = PORTAL.menu; function shut() { if (pop) pop.shut(); }      // the head's list that stands open, the one menu (step EN2)
    function say(t) { PORTAL.said.say(t, { undo: false }); }      // why it cannot: the one message at the foot (step EN9)
    // what the head shows, by the one rule of a chart's head (PORTAL.chead, plan step U5): the same on a dashboard's tile and a slide's chart
    var HV = PORTAL.chead.head({ d: d, forms: [], measures: a.measures, dims: a.dims, mode: c.mode || (c.kept ? "edit" : "read") }); if (!HV) return null;
    function put(k, v) { shut(); var r = PORTAL.chead.change(d, k, v, function (d0, key, v0) { return e.put(d0, key, v0); }); if (r.why) { say(r.why); return; } c.set(r.d); }
    function open(btn, kind, items, cur) {
      var WHY = { m: HV.m && "Measure: " + HV.m.why, by: HV.by && "By: " + HV.by.why }, gone = function () { pop = null; };
      // its form, or a living block's kind: the one list of forms
      if (kind === "form" || kind === "kind") { pop = forms(btn, { host: node, list: items, now: cur, shut: gone, home: kind === "kind" && K ? K.home : null, art: kind === "kind" ? kart : function (f) { return e.art(f); }, pick: function (k) { if (kind === "kind") K.pick(k); else put(kind, k); } }); return; }
      pop = MN.open({ by: btn, host: node, side: "end", cls: "wg-hpop", label: btn.getAttribute("aria-label"), shut: gone, rows: (WHY[kind] ? [{ head: WHY[kind], cls: "wg-hwhy" }] : []).concat(items.map(function (x) {
        var on = String(x[0]) === String(cur); return { role: "menuitemradio", on: on, at: { "data-v": String(x[0]) }, t: String(x[1]), fn: function () { if (!on) put(kind, x[0]); } };
      })) });
    }
    // a living block's tile (plan step L7; the owner's observation 230: "Yes, the same head"): the same button, its kind for the chart's form,
    // drawn by the kind's own small drawing; the list is the living blocks, one picked is `c.kinds.pick(k)`
    var K = c.kinds && c.kinds.list ? c.kinds : null, kart = function (k) { return icon((K.art && K.art[k]) || ["M4 12h16"]); };
    var fb = h("button", { type: "button", cls: "wg-hib wg-hform", title: K ? "Change the block" : "Change the chart", "aria-label": K ? "Change the block" : "Change the chart", "aria-haspopup": "menu", "aria-expanded": "false" }, [K ? kart(K.now) : e.art(HV.form.now)]);
    if (K) fb.setAttribute("data-bk", K.now);
    fb.addEventListener("click", function (ev) { ev.stopPropagation(); if (K) { open(fb, "kind", K.list, K.now); return; } var fs = [], no = []; try { var ab = e.about(c.it && c.it.id ? { id: c.it.id, kpi: d } : { kpi: d }); fs = ab.forms || []; no = ab.noforms || []; } catch (x) { fs = []; } open(fb, "form", PORTAL.chead.head({ d: d, forms: fs }).form.list.concat(no.map(function (x) { return [x[0], x[1], "", x[2]]; })), HV.form.now); });
    var HICO = { m: ["M17 5H7l6 7-6 7h10"], by: ["M4 5h7v6H4z", "M13 5h7v6h-7z", "M4 13h7v6H4z", "M13 13h7v6h-7z"] };      // Measure: a sum; By: parts side by side
    var pill = function (kind, label, P) {
      // an icon tile (observation 341: "change this measure into icons rather than text... With mouseover on the icon, it should tell what
      // it is"): its label and value stay its name, on hover and to a screen reader, with what it does
      var tip = label + ": " + P.word + (P.why ? " (" + P.why + ")" : "");
      var b = h("button", { type: "button", cls: "wg-hpill wg-h" + kind + " wg-hico", title: tip, "aria-label": tip, "aria-haspopup": "menu", "aria-expanded": "false" }, [icon(HICO[kind] || HICO.m), h("em", { text: label, translate: "yes" }), h("span", { text: P.word })]);
      b.addEventListener("click", function (ev) { ev.stopPropagation(); open(b, kind, P.list, P.now); });
      return b;
    };
    // the filter button (plan step FT1; the owner's observation 202, "Option 3: on every tile"): the chart's own filters where it stands.
    // Its rows are the engine's own (the card "Filters of its own": `opts`, the rows `f.<column>`), a change goes through the page's
    // own rule as Measure and By do; first the columns, then one column's values, several at once (the list stays open while ticking)
    var filtRows = function (whole) { var o = null; try { o = e.opts ? e.opts(d, { box: true }) : null; } catch (x) { o = null; } var sc = o && o.secs ? o.secs.filter(function (z) { return z.id === "filt"; })[0] : null; return sc ? sc.rows.filter(function (r) { return r && (whole || /^f\./.test(r.k)); }) : []; };
    var fl = null;
    function filtOpen(col) {
      var rows = filtRows(); if (!rows.length) { say("This chart has no column to filter by."); return; }
      var head = { head: "Filters: " + HV.filt.why, cls: "wg-hwhy" }, list = [head], any = false, one = col ? rows.filter(function (r) { return r.k === col; })[0] : null;
      if (one) {      // the one list of values to tick (step EN5), under the way back to the columns
        var K = FLAT || {}, now = (one.v || []).map(String), vals = []; try { vals = one.opts() || []; } catch (x) { vals = []; } FLAT = null;
        var set1 = function (nv) { var r = PORTAL.chead.change(d, one.k, nv, function (d0, key, v0) { return e.put(d0, key, v0); }); if (r.why) { say(r.why); return; } K.id = c.it && c.it.id; K.col = one.k; FLAT = K; c.set(r.d); };
        pop = PORTAL.ticks.open({ by: fl, again: true, host: node, side: "end", cls: "wg-hpop wg-hfl", label: "Filters of its own", many: one.many, own: !!one.own, none: "Nothing to choose from.", keep: K, shut: function () { pop = null; },
          above: [head, { cls: "wg-hflb", at: { "data-v": "back" }, title: "All columns", ic: ["M15 6l-6 6 6 6"], t: h("b", { text: one.label }), fn: function () { filtOpen(""); } }],
          list: vals.map(function (x) { return [String(x[0]), x[2], String(x[1])]; }), on: function (v) { return now.indexOf(v) >= 0; },
          toggle: function (v) { set1(now.indexOf(v) >= 0 ? now.filter(function (y) { return y !== v; }) : now.concat([v])); }, clear: function () { set1([]); } });
        return;
      }
      rows.forEach(function (r) { var n = (r.v || []).length; if (n) any = true; list.push({ cls: "mn-sub", at: { "data-v": r.k }, t: r.label, s: n ? String(n) : "", fn: function () { filtOpen(r.k); } }); });
      var ap = any ? filtRows(true).filter(function (r) { return r.k === "ap"; })[0] : null;      // it stands apart, or the page's filters reach it too (step FL1b)
      if (ap) list.push(null, { id: "wg-hf-ap", role: "menuitemcheckbox", on: !!ap.v, at: { "data-v": "ap" }, t: ap.label, s: ap.v ? "On" : "Off", title: ap.hint, fn: function () { var x = PORTAL.chead.change(d, "ap", !ap.v, function (d0, key, v0) { return e.put(d0, key, v0); }); if (x.why) say(x.why); else c.set(x.d); } });
      if (any) list.push(null, { at: { "data-v": "clear" }, t: "Take every filter off", fn: function () {
        var d2 = d, bad = ""; rows.forEach(function (r) { if (bad || !(r.v || []).length) return; var x = PORTAL.chead.change(d2, r.k, [], function (d0, key, v0) { return e.put(d0, key, v0); }); if (x.why) bad = x.why; else d2 = x.d; });
        if (bad) say(bad); else c.set(d2);
      } });
      pop = MN.open({ by: fl, again: true, host: node, side: "end", cls: "wg-hpop wg-hfl", label: "Filters of its own", rows: list, shut: function () { pop = null; } });
    }
    if (HV.filt && e.opts) {
      fl = h("button", { type: "button", cls: "wg-hib wg-hfilt" + (HV.filt.n ? " on" : ""), title: HV.filt.tip + " (" + HV.filt.why + ")", "aria-label": HV.filt.tip, "aria-haspopup": "menu", "aria-expanded": "false", "data-n": String(HV.filt.n) }, [icon(["M4 5h16l-6 7v6l-4 2v-8z"]), HV.filt.n ? h("span", { cls: "wg-fdot" }) : null]);
      fl.addEventListener("click", function (ev) { ev.stopPropagation(); if (MN.of(fl)) { shut(); return; } FLAT = null; filtOpen(""); });
    }
    var kids = [fb, HV.m && !c.noM ? pill("m", "Measure", HV.m) : null, HV.by ? pill("by", "By", HV.by) : null, fl];
    // a value ticked draws the tile again: its list of values opens again, so several are ticked in one go
    if (fl && FLAT && c.it && FLAT.id === c.it.id) setTimeout(function () { if (fl.isConnected && FLAT) filtOpen(FLAT.col); }, 0);
    if (c.back) { var bk = h("button", { type: "button", cls: "wg-hib wg-hback", title: "Back to the view this slide keeps", "aria-label": "Back to the view this slide keeps" }, [icon(["M4 12a8 8 0 1 0 3-6.2", "M4 4v5h5"])]); bk.addEventListener("click", function (ev) { ev.stopPropagation(); c.back(); }); kids.push(bk); }
    var hd = h("span", { cls: "wg-hh app-only", role: "group", "aria-label": "This chart" }, kids);
    hr.insertBefore(hd, hr.firstChild);
    return hd;
  }
  // a chart's three dots, wherever it stands (plan step U5): one button on the head's row, before the source arrow, and one menu by the
  // one menu rule (`.mn`, `.mn-r`). Which entries, in which order and with which words is the rule's (PORTAL.chead.dots); a place gives
  // what each entry does: `act(k)`, or `rows` for an entry that opens a short list under it, or `el` for one drawn as a row of its own (a tile's Width)
  //   node: the chart; c: { entries: [{ k, word, fold, bad, rows: [[key, label, fn]], el }], act(k), name, root }  ->  the button
  var IC = { change: ["M4 20h4l10-10-4-4L4 16z", "M13.5 6.5l4 4"], alive: ["M4 18h4", "M4 12h9", "M4 6h6", "M17 3l1.2 2.8L21 7l-2.8 1.2L17 11l-1.2-2.8L13 7l2.8-1.2z"], from: ["M4 6h16", "M4 12h10", "M4 18h7", "M17 15l3 3-3 3"], figures: ["M3 5h18v14H3z", "M3 10h18", "M3 14.5h18", "M10 5v14"],
    open: ["M7 17L17 7", "M9 7h8v8"], dup: ["M9 9h11v11H9z", "M5 15H4V4h11v1"], tab: ["M3 9h7l2-3h9v13H3z"], send: ["M4 12h13", "M12 6l6 6-6 6"], collect: ["M5 8h14l-1.5 11h-11z", "M9 8V6a3 3 0 0 1 6 0v2"], slide: ["M3 5h18v12H3z", "M8 21h8", "M12 17v4"], note: ["M5 4h14v12H9l-4 4z", "M8 8h8", "M8 12h5"],
    earlier: ["M19 12H5", "M11 6l-6 6 6 6"], later: ["M5 12h14", "M13 6l6 6-6 6"], download: ["M12 4v11", "M7 10l5 5 5-5", "M5 20h14"], back: ["M4 12a8 8 0 1 0 3-6.2", "M4 4v5h5"], remove: ["M5 7h14", "M9 7V4h6v3", "M7 7l1 13h8l1-13"],
    sheet: ["M3 5h18v14H3z", "M3 10h18", "M3 14.5h18", "M10 5v14"], picture: ["M4 5h16v14H4z", "M4 16l5-5 4 4 3-3 4 4", "M15 9h.01"], lines: ["M4 6h16", "M4 10h16", "M4 14h16", "M4 18h10"], copypic: ["M8 8h12v12H8z", "M4 16V4h12", "M8 17l3.5-3.5 3 3 2-2 3.5 3.5"] };      // what a file does with one tile (PORTAL.chead.dots, "file")
  //   open(node, c)   the same lines at a point, for a right click (step PC1b, B16): c as above with `at` { x, y } and `first`, the lines of the one
  //                   menu that stand before them (a mark's own)
  function open(node, c) { return dots(node, c); }
  // a picture put on the clipboard (point B79), the app's and a downloaded page's one way: `made` a promise of the PNG, `save()` it as a file, offered
  // where the browser does not let a picture be copied. The browser is asked at the press itself, the picture handed as the promise it is
  function copy(made, save) {
    var N = navigator.clipboard, IT = window.ClipboardItem, say = function (t, o) { PORTAL.said.say(t, Object.assign({ undo: false }, o)); };
    function no() { made.then(function () { say("This browser does not let a picture be copied.", { acts: [{ id: "said-pic", words: "Save it as a file", fn: save }] }); }, function () { say("The picture could not be made in this browser."); }); }
    if (!N || typeof N.write !== "function" || typeof IT !== "function") { no(); return; }
    try { N.write([new IT({ "image/png": made })]).then(function () { say("The picture is copied: paste it into a mail or a document."); }, no); } catch (e) { no(); }
  }
  function dots(node, c) {
    var NS = "http://www.w3.org/2000/svg", list = (c.entries || []).filter(function (x) { return x && !x.head && (!x.fold || (x.rows && x.rows.length)); }); if (!list.length && !(c.first && c.first.length)) return null;      // an entry of the head (`head`: Ideas, Bring it to life) is drawn there, never in the menu
    function h(tag, at, kids) { var n = document.createElement(tag); Object.keys(at || {}).forEach(function (x) { if (at[x] == null) return; if (x === "cls") n.className = at[x]; else if (x === "text") n.textContent = at[x]; else n.setAttribute(x, at[x]); }); (kids || []).forEach(function (k) { if (k) n.appendChild(k); }); return n; }
    function icon(paths) { var s = document.createElementNS(NS, "svg"); s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "icon"); s.setAttribute("aria-hidden", "true"); (paths || []).forEach(function (p0) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", p0); s.appendChild(p); }); return s; }
    var hr = node.querySelector(":scope > .panel-head > .wg-hr, :scope > .wg-hr"), ph = node.querySelector(":scope > .panel-head");
    if (!hr && !c.at) { hr = h("div", { cls: "wg-hr" + (ph ? "" : " wg-hrf") }); (ph || node).appendChild(hr); }
    var name = c.name || "this chart", more = h("button", { type: "button", cls: "wg-more", title: "More", "aria-label": "More: " + name, "aria-haspopup": "menu" }, [icon(["M5 12h.01", "M12 12h.01", "M19 12h.01"])]);
    function root() { return c.root || node.getRootNode(); }
    // the menu's lines, the same in the menu under the ⋯ and in a phone's sheet (step PHN3a); `shut` shuts what they stand in
    function rows(shut) {
      var out = [];
      list.forEach(function (x) {
        if (x.k === "remove" && out.length) out.push(null);
        if (x.el) { out.push(x.el(shut)); return; }
        if (x.fold) {      // a line that opens a short list under it
          var sub = h("div", { cls: "wg-mlist", hidden: "" });
          if (x.top) sub.appendChild(x.top());      // a switch over the list (Send to…: Copy or Live, step CD1)
          x.rows.forEach(function (r) { sub.appendChild(PORTAL.menu.row({ cls: "wg-mi2", at: { "data-key": r[0] }, t: r[1], own: !!r[3], fn: function () { shut(); r[2](); } }, "wg-mi")); });
          var head = PORTAL.menu.row({ k: x.k, cls: "wg-mfold", ic: IC[x.k] || [], t: x.word, stay: true, at: { "aria-expanded": "false" }, fn: function () { var open = sub.hidden; sub.hidden = !open; head.classList.toggle("open", open); head.setAttribute("aria-expanded", String(open)); } }, "wg-mi");
          head.appendChild(icon(["M9 6l6 6-6 6"])); out.push(head, sub); return;
        }
        out.push({ k: x.k, bad: x.bad, cls: x.bad ? "wg-mx" : "", ic: x.ic || IC[x.k] || [], t: x.word, fn: function () { shut(); c.act(x.k, more); } });
      });
      return out;
    }
    function menu() {
      var m = null, was = c.at && node.getRootNode().activeElement; m = PORTAL.menu.open({ by: c.at ? null : more, at: c.at || null, of: node, back: was || null, host: root(), side: c.at ? "" : "end", app: true, cls: "wg-mmenu", line: "wg-mi", label: "More: " + name, rows: (c.first && c.first.length ? c.first.concat(null) : []).concat(rows(function () { if (m) m.shut(); })) });
      return m;
    }
    if (c.at) return menu();
    // on a phone (observation 356, step PHN3a; chosen "Title and one ⋯": "the whole title and one ⋯ that opens the same sheet from below
    // with the tile's own choices as equal tiles"): the head's own controls stand hidden (styles/portal.css) and the ⋯ opens the one sheet
    // (PORTAL.phoneSheet): "This chart", a key a control of the head (the chart's form, Measure, By, its own Filters, Ideas, Bring it to
    // life, Back, and Stickers), each pressing the head's own button, so its pop-up opens in the tile as it does; then the menu's rows
    function phone() { return !!(PORTAL.phoneSheet && window.matchMedia && window.matchMedia("(max-width:640px)").matches); }
    function sheetOpen() {
      var own = Array.prototype.filter.call(node.querySelectorAll(":scope > .panel-head > .wg-hr .wg-hh > button, :scope > .wg-hr .wg-hh > button, :scope > .panel-head > .wg-hr > .wg-hib:not(.wg-gripi), :scope > .wg-hr > .wg-hib:not(.wg-gripi), .wg-skb"), function (b) { return !b.hidden && !b.disabled; });
      var body = h("div", { cls: "wg-hsheet" }), sh = null;
      if (own.length) {
        var grid = h("div", { cls: "bm-grid", role: "group", "aria-label": "This chart" });
        own.forEach(function (src) { grid.appendChild(PORTAL.phoneSheet.key(src, { shut: function () { sh.shut(); }, icon: icon(IC.note) })); });      // a control of words alone (Stickers) wears the note's drawing
        body.appendChild(h("section", { cls: "bm-g" }, [h("p", { cls: "bm-h", text: "This chart" }), grid]));
      }
      var box = PORTAL.menu.box({ cls: "bm-list", line: "wg-mi", label: "More: " + name }, rows(function () { if (sh) sh.shut(); }));
      if (box.children.length) body.appendChild(h("section", { cls: "bm-g" }, [own.length ? h("p", { cls: "bm-h", text: "More" }) : null, box]));
      sh = PORTAL.phoneSheet({ name: name.charAt(0).toUpperCase() + name.slice(1), label: "More: " + name, body: body, shut: function () { more.setAttribute("aria-expanded", "false"); } });
      sh.el.classList.add("wg-tsheet"); more.setAttribute("aria-expanded", "true");
    }
    more.addEventListener("click", function (e) { e.stopPropagation(); if (phone()) sheetOpen(); else menu(); });
    more.addEventListener("pointerdown", function (e) { e.stopPropagation(); });
    var from = hr.querySelector(":scope > .wg-from"); hr.insertBefore(more, from || null);      // the source arrow stays last: the corner itself
    return more;
  }

  // ---- the check's eyes (step HD1): every tile's head read as values, so the app's and a file's can be set side by side
  var KIND = [["wg-hform", "form"], ["wg-chartb", "form"], ["wg-hm", "m"], ["wg-hby", "by"], ["wg-hfilt", "filt"], ["wg-hideas", "ideas"], ["wg-halive", "alive"], ["wg-hback", "back"], ["wg-meas", "m-old"], ["wg-more", "more"]];
  var APP = { filt: 1, ideas: 1, alive: 1, back: 1 };      // the app's alone by the rule: a file's filters are its own row, no ideas, nothing kept
  function dump(root) {
    if (!root || !root.querySelectorAll) return [];
    return Array.prototype.map.call(root.querySelectorAll("[data-wg]"), function (n) {
      var t = n.querySelector(":scope > .panel-head h4, :scope > .panel-head .sc-t, :scope > .hd h4"), title = t ? String(t.textContent || "").replace(/\s\(\d[\d,]*\)$/, "").trim() : "";
      var hr = n.querySelector(":scope > .panel-head > .wg-hr, :scope > .wg-hr"), ctl = [];
      if (hr) Array.prototype.forEach.call(hr.querySelectorAll("button, label.wg-meas"), function (b) {
        var k = ""; KIND.forEach(function (x) { if (!k && b.classList.contains(x[0])) k = x[1]; }); if (!k || (k === "form" && b.closest(".wg-meas"))) return;
        var w = b.querySelector(":scope > span:not(.wg-cic)"); ctl.push(k === "m" || k === "by" ? k + ":" + (w ? w.textContent.trim() : "") : k);
      });
      return { id: n.getAttribute("data-wg"), title: title, ctl: ctl };
    }).filter(function (x) { return x.title; });
  }
  function same(app, file) {
    var out = [], F = {}; (file || []).forEach(function (x) { if (!F[x.title]) F[x.title] = x; });
    (app || []).forEach(function (a) {
      var f = F[a.title]; if (!f) return;
      var ac = a.ctl.filter(function (k) { return !APP[k]; }).join(" "), fc = f.ctl.filter(function (k) { return !APP[k]; }).join(" ");
      if (ac !== fc) out.push("“" + a.title + "”: the app " + (ac || "nothing") + "; the file " + (fc || "nothing"));
    });
    return out;
  }
  return { head: head, dots: dots, open: open, copy: copy, forms: forms, IC: IC, dump: dump, same: same, APP: APP };
})();
