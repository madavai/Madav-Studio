  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: context, doc, here, host, I18N_SRC, offer, portalHtml, route, SEGCSS, segs, soften, viewHtml
  uses head.js: COVER, current (set), downloadsReady, el, HOSTED, hosts, icon, label, labelSubs, mounted, providers, ROUTES, SET, used, VIEWS
  uses bar.js: back, crumbs, editors, fullBtn, fwd, main, MARK, MOON, paintEdit, paintUp, say, shell, SUN, theme
  uses settings.js: applyPrefs, SEC, viewable
  uses documents.js: blockOf, docKey, pgWait
  uses decks.js: ctxKey, edGo (set), edOpen, edSel (set), HIST, histCtx
  uses shared.js: asPaint, begun
  */
  // ---- what views get from the shell
  function dataOf(id) { return JSON.parse(document.getElementById(id).textContent); }
  // a text's fingerprint: two 32-bit mixes of every character (cyrb53) and its length; the same text always gives the same fingerprint
  function printOf(t) {
    var h1 = 0xdeadbeef, h2 = 0x41c6ce57, i, c;
    for (i = 0; i < t.length; i++) { c = t.charCodeAt(i); h1 = Math.imul(h1 ^ c, 2654435761); h2 = Math.imul(h2 ^ c, 1597334677); }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909); h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(36) + (h1 >>> 0).toString(36) + "-" + t.length.toString(36);
  }
  var CODEP = null;
  // the engine's code: its script and the rule it adds by (plan step PF9, `shell-exact`); a script at the web address is a file of its own
  // (PF6) whose name carries its content's fingerprint, so its address stands for its text (an empty text would name every version alike)
  function codePrint() {
    if (CODEP == null) { var t = ""; ["view-lib-kpi", "shell-exact"].forEach(function (id) { var e = document.getElementById(id); if (e) t += (e.getAttribute("src") || e.textContent || "") + "\u0001"; }); CODEP = t ? printOf(t) : "0"; }
    return CODEP;
  }
  // ---- a page's answers kept between visits (plan step PF4; the deep review's D1): the engine's sums of a named list (its data's
  // fingerprint and the filters that made it, PORTAL.ledger.name), kept in this browser's database, one record a block of lines, under
  // the name of its lines: a new file or a new version of the app is a new name and the record is replaced. Read once when the block is
  // first parsed; until it has been read, an answer is worked out as before. At most 300 answers a block, the first made (the pages'
  // opening ones), each a copy; never shared, never sent anywhere, values only. Nothing on the screen changes but the time.
  var KEPT = (function () {
    var DBN = "portal.answers", ST = "a", recs = {}, dirty = {}, timer = null, MOST = 300;
    function db(mode, fn) {
      return PORTAL.dbOpen(DBN, [ST]).then(function (o) {
        var d = o.d;
        return new Promise(function (ok, no) { var t = d.transaction(ST, mode), r = fn(t.objectStore(ST)); t.oncomplete = function () { d.close(); ok(r && r.result); }; t.onerror = t.onabort = function () { d.close(); no(t.error); }; }).then(null, function (e) { try { d.close(); } catch (x) {} throw e; });
      });
    }
    function big(v) { var n = 0; if (v && typeof v === "object") ["v1", "v2", "cell"].forEach(function (k) { if (v[k] && typeof v[k] === "object") n += Object.keys(v[k]).length; }); return n > 6000; }      // a sum of thousands of cells is made again, not kept
    function rootOf(name) { var i = name.indexOf("|"); return i < 0 ? name : name.slice(0, i); }
    function recOf(name) { var root = rootOf(name); for (var id in recs) if (recs[id].root === root) return recs[id]; return null; }
    function save() {
      timer = null; Object.keys(dirty).forEach(function (id) {
        var r = recs[id]; delete dirty[id]; if (!r) return;
        var o = {}; r.map.forEach(function (v, k) { o[k] = v; });
        db("readwrite", function (s) { return s.put({ root: r.root, a: o }, id); }).then(null, function () {});
      });
    }
    var K = {
      load: function (id, root) {
        var r = recs[id] = { root: root, map: new Map(), ready: false };
        db("readonly", function (s) { return s.get(id); }).then(function (got) {
          if (recs[id] !== r) return;
          if (got && got.root === root && got.a && typeof got.a === "object") Object.keys(got.a).forEach(function (k) { if (!r.map.has(k)) r.map.set(k, got.a[k]); });
          r.ready = true;
        }, function () { r.ready = true; });
      },
      get: function (name, sig) { var r = recOf(name); if (!r || !r.ready) return undefined; var v = r.map.get(name + "\u0002" + sig); return v === undefined ? undefined : v; },
      put: function (name, sig, v) {
        var r = recOf(name); if (!r || r.map.size >= MOST || big(v)) return;
        var k = name + "\u0002" + sig; if (r.map.has(k)) return; r.map.set(k, v);
        for (var id in recs) if (recs[id] === r) dirty[id] = 1;
        if (!timer) timer = setTimeout(save, 1500);
      },
      // for the check alone: whether the block's kept answers have been read, and how many it holds
      state: function (id) { var r = recs[id]; return r ? { ready: r.ready, n: r.map.size } : null; },
      // ---- a file's lines named (observation 476, step SP3, cause 6): a dashboard made from a file reads no block of the page whose
      // text could be printed, so who makes its lines says what they were made of (`made`, views/sheet.js: the mark the store gave
      // the writing of its rows and a print of its columns and names), and its answers are kept by the rule above: one record under
      // `id`, the name of its lines in it, replaced when the name is another (a newer file, a row changed, a column added, a new
      // version of the app). `list`: its list of every line, named; without one the record is only read ahead, while the rows
      // themselves are still being read. -> the name, or "" where there is none
      lines: function (id, made, list) {
        if (!/^[\w-]{1,60}$/.test(String(id)) || !/^[\w.-]{1,200}$/.test(String(made)) || !PORTAL.ledger || !PORTAL.ledger.name) return "";
        var root = id + ":" + made + ":" + codePrint();
        if (Array.isArray(list)) PORTAL.ledger.name(list, root);
        if (!recs[id] || recs[id].root !== root) K.load(id, root);
        if (!swept) { swept = true; setTimeout(sweep, 8000); }
        return root;
      }
    };
    // the record of a page from a file that is no longer among this browser's pages is let go, once a visit (a removed page's would
    // stay for good; so would the record of a block of lines the page itself held until step CL8)
    var swept = false;
    function sweep() {
      var P = PORTAL.shell && PORTAL.shell.pages, live = {}; try { P.list().forEach(function (p) { live["page-" + p.id] = 1; }); } catch (e) { return; }
      db("readwrite", function (s) { var q = s.getAllKeys(); q.onsuccess = function () { (q.result || []).forEach(function (k) { if (k !== RDK && !live[k] && !recs[k]) s["delete"](k); }); }; return q; }).then(null, function () {});
    }
    // ---- what is kept of a page between visits beside its answers (observation 476, step SP1): the key its story's steps were found
    // to stand under. One record for every page, in the same database, read once as the app starts. Values only, cleaned by ONE rule
    // (`rdOne`) as they are read and as they are kept; never shared, never sent anywhere, not part of a backup. What a record kept of
    // its tiles out of range until step CL7 (`al`) is not read and goes at the next save.
    var RDK = "last-readings", RD = { p: {}, ready: false, dirty: false, t: null }, RDMOST = 200;
    function rdOne(o) {
      if (!o || typeof o !== "object") return null;
      var rem = typeof o.rem === "string" && /^[\w-]{1,60}$/.test(o.rem) ? o.rem : "";
      return rem ? { rem: rem } : null;
    }
    function rdSave() { RD.t = null; if (!RD.dirty) return; RD.dirty = false; var p = RD.p; db("readwrite", function (s) { return s.put({ p: p }, RDK); }).then(null, function () {}); }
    db("readonly", function (s) { return s.get(RDK); }).then(function (got) {
      var p = got && got.p && typeof got.p === "object" ? got.p : {};
      Object.keys(p).slice(-RDMOST).forEach(function (k) { var c = /^[\w-]{1,60}$/.test(k) ? rdOne(p[k]) : null; if (c && !RD.p[k]) RD.p[k] = c; });
      RD.ready = true; if (RD.dirty && !RD.t) RD.t = setTimeout(rdSave, 1500);
    }, function () { RD.ready = true; });
    K.reading = function (view) { return RD.p[view] || null; };
    K.read = function (view, rec) {
      if (!/^[\w-]{1,60}$/.test(String(view))) return;
      var c = rdOne(rec), was = RD.p[view] || null; if (JSON.stringify(c) === JSON.stringify(was)) return;
      delete RD.p[view]; if (c) RD.p[view] = c;      // written last, kept longest
      var ks = Object.keys(RD.p); if (ks.length > RDMOST) ks.slice(0, ks.length - RDMOST).forEach(function (k) { delete RD.p[k]; });
      RD.dirty = true; if (RD.ready && !RD.t) RD.t = setTimeout(rdSave, 1500);
    };
    K.readState = function () { return { ready: RD.ready, n: Object.keys(RD.p).length }; };      // for the check alone
    return K;
  })();
  PORTAL.keptAnswers = KEPT;
  function context(name) {
    return {
      data: function (id) { (used[name] || (used[name] = {}))[id] = 1; return dataOf(id); },
      view: name,
      offer: offer,
      provide: function (id, fn) { providers[id] = fn; },
      active: function () { return current === name; }
    };
  }
  // Hand the viewer a file. Inside Claude it goes through the save prompt; opened as a file it is a normal download.
  function offer(filename, data, type) {
    return downloadsReady.then(function (d) {
      if (d) return d.save({ filename: filename, data: data });
      if (HOSTED) { say("Downloads are not available in this view."); throw { code: "unavailable" }; }
      var a = document.createElement("a"); a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type: type })); a.download = filename;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    });
  }

  // Every page has the company's look (the house theme's fonts, its dark text colour, titles in the brand colour; tiles and layout
  // unchanged), in both modes: the `:host([data-look="brand"])` rules at the end of each stylesheet.
  // ---- a dropdown's list, in the portal's own design, for every dropdown of every page (the owner: "the dropdown looks very odd,
  // like a Windows dropdown. It should be smooth, aligning to the design"). The dropdown stays what it is (its value, its change
  // event, the keyboard), only its list is drawn here: rounded, in the page's colours, with the chosen one ticked. On a touch
  // screen the device's own picker stays: it is made for a finger.
  function softShow(sel) {
    PORTAL.menu.open({ by: sel, side: "start", wide: true, host: document.fullscreenElement || document.body, cls: "sel-pop", role: "listbox", rows: Array.prototype.map.call(sel.options, function (op) {
      return { role: "option", on: op.selected, off: op.disabled, t: op.textContent, fn: function () { var was = sel.value; if (sel.isConnected) sel.focus(); if (op.value !== was) { sel.value = op.value; sel.dispatchEvent(new Event("change", { bubbles: true })); } } };
    }) });
  }
  function soften(root) {
    function pick(e) { var t = e.target; return t && t.tagName === "SELECT" && !t.multiple && !t.disabled && !(window.matchMedia && window.matchMedia("(pointer:coarse)").matches) ? t : null; }
    root.addEventListener("mousedown", function (e) { var s = pick(e); if (!s || e.button) return; e.preventDefault(); s.focus(); softShow(s); });
    root.addEventListener("keydown", function (e) { var s = pick(e); if (!s) return; if (e.key === "Enter" || e.key === " " || ((e.key === "ArrowDown" || e.key === "ArrowUp") && e.altKey)) { e.preventDefault(); softShow(s); } });
  }
  soften(document);
  function segStyle() { var sg = el("style", { "data-seg": "" }); sg.textContent = SEGCSS; document.head.appendChild(sg); }      // the shell's own windows use the same rows of buttons
  // A short choice is a row of buttons, the chosen one lit, on every page (the owner: "for the existing ones, if there is an option to
  // change it to icons or a more modern, more premium, polished look, change it"). A dropdown of two to four short options is drawn
  // as such a row by the shell, for every view at once; the dropdown itself stays in the page (its value, its change event), put away,
  // so no view changes. A long list stays a dropdown, with the portal's own list.
  var SEGCSS = "select.sel-off{display:none!important}" +      // the row's look is the house's one rail (.seg, .seg-b: shell.css and styles/portal.css, observation 392)
    ".sel-ic{stroke-width:1.5}.sel-io .seg-b{padding:0 var(--sp-8)}" +      // a drawing of 16 its own line; a row of icons alone narrower
    ".sel-io .sel-tx{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}[data-export] .sel-io .sel-tx{position:static;width:auto;height:auto;clip:auto}" +
    "[data-export] .sel-seg .seg-b:not(.on){display:none}";
  // a small drawing before the words of a button, where a drawing says it; a row gets them only when every one of its buttons has one
  var SEGPATH = { rows: "M2 3h5v4H2zM9 3h5v4H9zM2 9h5v4H2zM9 9h5v4H9z", free: "M2 2.5h7v5H2zM11 4h3v3h-3zM4 9.5h4v4H4zM10 9h4v4.5h-4z", columns: "M3 13V8M8 13V3M13 13V6", line: "M2 12l4-5 3 3 5-7", area: "M2 13V9l4-4 3 3 5-5v10z", bars: "M3 3.5h8M3 8h11M3 12.5h5", table: "M2 3h12v10H2zM2 7h12M7 3v10",
    euro: "M12 4.2A4.6 4.6 0 1 0 12 11.8M3 6.8h6M3 9.2h6", money: "M2 4.5h12v7H2zM8 6.2a1.8 1.8 0 1 0 0 3.6a1.8 1.8 0 1 0 0-3.6M4.5 6.5v3M11.5 6.5v3", clock: "M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2zM8 4.8V8l2.2 1.6",
    person: "M8 8a2.6 2.6 0 1 0 0-5.2A2.6 2.6 0 0 0 8 8zM3 13.5c.6-2.4 2.6-3.6 5-3.6s4.4 1.2 5 3.6",
    globe: "M8 2a6 6 0 1 0 0 12A6 6 0 0 0 8 2zM2 8h12M8 2c2.2 2 2.2 10 0 12M8 2c-2.2 2-2.2 10 0 12", hub: "M8 2l5 3v6l-5 3-5-3V5z", tag: "M2.5 8.2V3h5.2l6 6-5.2 5.2zM5.5 6h.01",
    star: "M8 2.2l1.8 3.7 4 .5-3 2.8.8 4L8 11.2l-3.6 2 .8-4-3-2.8 4-.5z", grid: "M3 3h4v4H3zM9 3h4v4H9zM3 9h4v4H3zM9 9h4v4H9z",
    every: "M3 4.5h10M3 8h10M3 11.5h10", dash: "M2.5 2.5h5v6h-5zM9.5 2.5h4v3.5h-4zM9.5 8h4v5.5h-4zM2.5 10.5h5v3h-5z", deck: "M2 3h12v8H2zM8 11v2.5M5.5 13.5h5M5 8.5l2-2 1.5 1.5L11 5.5",
    data: "M3 4.2c0-1.2 2.2-2.2 5-2.2s5 1 5 2.2-2.2 2.2-5 2.2-5-1-5-2.2zM3 4.2v7.6c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2V4.2M3 8c0 1.2 2.2 2.2 5 2.2s5-1 5-2.2" };
  segStyle();
  var SEGICON = { columns: "columns", line: "line", lines: "line", area: "area", areas: "area", bars: "bars", table: "table", amount: "euro",
    hours: "clock", resources: "person", people: "person", manager: "person", country: "globe", coe: "hub",
    "resource type": "tag", type: "tag", leader: "star", cluster: "grid", "in rows": "rows", "free canvas": "free",
    all: "every", dashboards: "dash", presentations: "deck", "data sources": "data" };      // the home's fourth kind reads Data sources (the owner's rename, 20 December 2026)
  // a row of measures (and the layout's two choices) shows its icons alone, the words on hover (the owner: "for measure, change that to
  // an icon. There's no need to put text"); the words stay in the button for a screen reader and come back in a report
  var SEGONLY = { amount: 1, hours: 1, resources: 1, people: 1, "in rows": 1, "free canvas": 1 };
  var I18N_SRC = new WeakMap();                                   // a translated text -> its English (see "languages")
  function enOf(o) { var n = o.firstChild; return String((n && I18N_SRC.get(n)) || o.textContent).trim(); }
  // an amount's icon is the euro's sign where money is in euros, else a note (PORTAL.currency: the company's)
  (function () { var ic = PORTAL.currency() === "EUR" ? "euro" : "money"; Object.keys(SEGICON).forEach(function (k) { if (SEGICON[k] === "euro") SEGICON[k] = ic; }); })();
  function segIcon(t) { var k = SEGICON[t.toLowerCase()]; return k ? '<svg class="sel-ic" viewBox="0 0 16 16" aria-hidden="true"><path d="' + SEGPATH[k] + '"/></svg>' : ""; }
  function segOf(s) {
    if (!s || s.tagName !== "SELECT" || s.multiple || s._seg || !s.parentNode || s.classList.contains("wg-qcopy") || s.hasAttribute("data-list")) return;
    var os = s.options, n = os.length, tot = 0, i; if (n < 2 || n > 4) return;
    for (i = 0; i < n; i++) { var t = enOf(os[i]); if (!t || t.length > 18) return; tot += t.length; } if (tot > 44) return;
    var g = el("span", { class: "seg sel-seg", role: "radiogroup" }); if (s.getAttribute("aria-label")) g.setAttribute("aria-label", s.getAttribute("aria-label")); if (s.title) g.title = s.title;
    var drawn = Array.prototype.every.call(os, function (o) { return segIcon(enOf(o)); });
    var only = drawn && Array.prototype.every.call(os, function (o) { return SEGONLY[enOf(o).toLowerCase()]; }); if (only) g.classList.add("sel-io");
    function sync() { Array.prototype.forEach.call(g.children, function (b, k) { var on = k === s.selectedIndex; b.classList.toggle("on", on); b.setAttribute("aria-checked", on ? "true" : "false"); }); }
    Array.prototype.forEach.call(os, function (o) {
      var b = el("button", { type: "button", class: "seg-b sel-sg", role: "radio" }, [el("span", { class: only ? "sel-tx" : "", text: o.textContent.trim() })]); b.disabled = s.disabled || o.disabled;
      if (only) b.title = o.textContent.trim();
      if (drawn) b.insertAdjacentHTML("afterbegin", segIcon(enOf(o)));
      b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); if (s.value === o.value) return; s.value = o.value; sync(); s.dispatchEvent(new Event("change", { bubbles: true })); });
      g.appendChild(b);
    });
    s.addEventListener("change", sync); sync(); s._seg = g; s.classList.add("sel-off"); s.parentNode.insertBefore(g, s.nextSibling);
  }
  function segs(root) {
    if (!window.MutationObserver) return;
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, function (n) { if (n.nodeType !== 1) return; if (n.tagName === "SELECT") segOf(n); else if (n.querySelectorAll) Array.prototype.forEach.call(n.querySelectorAll("select"), segOf); }); });
    }).observe(root, { childList: true, subtree: true });
  }
  // ---- views: each gets a shadow root, so its styles and ids cannot collide with another view's
  function host(name) {
    if (hosts[name]) return hosts[name];
    var h = el("div", { class: "host", "data-view": name });
    h.setAttribute("data-look", "brand");
    var root = h.attachShadow({ mode: "open" }); soften(root); segs(root); if (PORTAL.shell.lang) PORTAL.shell.lang.root(root);
    // (plan step PF7) the view's stylesheet, the rows of buttons and the reader's settings are the shared sheets, in that order (`PORTAL.sheets`)
    var SH = PORTAL.sheets; SH.put(root, "view", document.getElementById(VIEWS[name]).textContent); SH.put(root, "seg", SEGCSS); SH.put(root, "prefs", "");
    root.appendChild(el("div", { id: "app" }));
    h.hidden = true; main.appendChild(h); hosts[name] = h; mirrorTheme(); applyPrefs();      // out of sight until its page is shown: the show fits what is in sight (step FX30)
    return h;
  }
  function show(name) {
    Object.keys(VIEWS).forEach(function (v) { if (hosts[v]) hosts[v].hidden = v !== name; });
    var h = host(name); h.hidden = false; current = name;
    if (!(name in mounted)) mounted[name] = (PORTAL.views[name] ? PORTAL.views[name](h.shadowRoot, context(name)) : null) || {};
    if (mounted[name].show) mounted[name].show();
  }

  // ---- history: our own trail of visited addresses, so Back and Forward work the same everywhere
  function here() { if (SET) { var s = (location.hash || "").replace(/^#/, ""); return SET.indexOf(s) >= 0 ? s : SET[0]; } var h = (location.hash || "").replace(/^#/, ""); return Object.prototype.hasOwnProperty.call(ROUTES, h) ? h : "home"; }      // a page's own name, never a word every object answers to (#constructor: step SEC, S12.6)
  var trail = [here()], at = 0, stepping = 0, clicked = 0;
  document.addEventListener("click", function (e) {            // a link inside any view starts a new step
    var path = e.composedPath ? e.composedPath() : [e.target];
    for (var i = 0; i < path.length; i++) {
      if (path[i].tagName === "A" && (path[i].getAttribute("href") || "").charAt(0) === "#") { clicked = Date.now(); break; }
    }
  }, true);
  function route() {
    if (!begun) return;                                              // nothing is drawn before the app has begun: a slide not read yet would stand empty (step HF10)
    var h = here();
    if (stepping) { at += stepping; stepping = 0; }
    else if (h !== trail[at]) {
      var fresh = Date.now() - clicked < 800;
      if (!fresh && at > 0 && trail[at - 1] === h) at--;                        // the browser's own Back
      else if (!fresh && at < trail.length - 1 && trail[at + 1] === h) at++;    // the browser's own Forward
      else { trail = trail.slice(0, at + 1); trail.push(h); at = trail.length - 1; }
    }
    clicked = 0;
    navPaint();
    if (/^#data-k-/.test(location.hash)) { say("This page is no longer part of the app."); location.replace("#home"); }      // the address of a page that left the code (step BU1): the home in its place, with a calm word said once
    var r = ROUTES[h], nameOf = function (k, n, nm) { return /^(page|slide|deck|data)-/.test(k) ? PORTAL.shell.lang.named(n, nm) : n; };      // a document's name is its person's (step FX26)
    crumbs.textContent = "";
    if (SET) {                                                    // a file of chosen pages: the page's name between the way to the one before and the one after
      var k = SET.indexOf(h), nm0 = label(h, "title", r.trail[r.trail.length - 1][1]);
      if (COVER && COVER.title) crumbs.appendChild(el("li", {}, [el("span", { text: COVER.title })]));
      if (k > 0) crumbs.appendChild(el("li", {}, [el("a", { href: "#" + SET[k - 1], text: "← Previous", id: "set-prev" })]));
      crumbs.appendChild(el("li", {}, [nameOf(h, el("span", { "aria-current": "page", text: (k + 1) + " of " + SET.length + " · " + nm0 }), nm0)]));
      if (k < SET.length - 1) crumbs.appendChild(el("li", {}, [el("a", { href: "#" + SET[k + 1], text: "Next →", id: "set-next" })]));
    } else
    [["home", PORTAL.company.productShort]].concat(r.trail).forEach(function (c, i, all) {
      var last = i === all.length - 1;
      var nm = label(c[0], "title", c[1]);
      crumbs.appendChild(nameOf(c[0], el("li", MARK && i === 0 ? { class: "crumb-home" } : {}, [last ? el("span", { "aria-current": "page", text: nm }) : el("a", { href: "#" + c[0], text: nm })]), nm));
    });
    if (PORTAL.shell.crumbIcon) PORTAL.shell.crumbIcon();          // a document's icon of one's own before its name (plan step U14)
    document.title = r.trail.length ? r.trail[r.trail.length - 1][1] + " · " + PORTAL.company.productShort : PORTAL.company.product;
    // a slide's editing screen stands over its own address alone (plan step S11): another address closes it, what was pending kept
    // (plan step S12b) unless the screen itself asked for this address: it then moves on to the slide or page that shows now, the
    // screen that was open keeping its place until the next one is drawn
    var ed0 = PORTAL.editor && PORTAL.editor.current ? PORTAL.editor.current() : null, go = edGo === h, held = null, gsel = edSel; edGo = ""; edSel = null;
    if (ed0 && ((ed0.slide && h !== "slide-" + ed0.slide) || (ed0.end && h !== ed0.end))) { if (go && ed0.hold) held = ed0.hold(); else ed0.close(); }
    if (HIST.ctx && HIST.ctx !== ctxKey(h)) histCtx("");           // the page of slides is left: what was deleted there is not kept (as a presentation program keeps none after closing)
    show(r.view);
    // a dashboard's or a data source's page drawn before its rows are in says it is reading, and is drawn again here once they are (step DA3p2b)
    var pw = pgWait(h); if (pw) pw.then(function () { if (here() === h && current === r.view && mounted[r.view] && mounted[r.view].show) mounted[r.view].show(); });
    if (go) edOpen(h, held, gsel);
    paintUp();
    PORTAL.saved.paint();
    paintEdit();
    window.scrollTo(0, 0);
    applyFit();
    PORTAL.shell.shown = { h: h, host: hosts[r.view] };            // for a part that loads after the first page was drawn (present.js)
    if (PORTAL.shell.onRoute) PORTAL.shell.onRoute(h, hosts[r.view]);
    var dk = docKey(h); if (dk && SEC && SEC.opened) SEC.opened(dk, true);
    asPaint(); if (PORTAL.assist) { try { PORTAL.assist.route(); } catch (x) {} }
    document.dispatchEvent(new CustomEvent("portal:route"));      // the page shows now: a part that paints by the page shown paints again (a page that slides is shown a moment after its address: observation 371)
  }
  labelSubs.push(function () { if (begun) route(); });                         // a name changed: the trail shows it
  // Back first steps out of a folder of the home (observation 406: the folder's name stands alone, so Back is the way up): a view
  // that holds a place of its own inside its address hands `PORTAL.shell.upFirst` -> whether it took the step
  function upHeld() { try { return !!(PORTAL.shell.upFirst && PORTAL.shell.upFirst(true)); } catch (e) { return false; } }
  // a back arrow on every page (observation 431, CS1: "Every page should have a back arrow"): a page with nothing before it in the trail (one
  // opened by its own address) has the home before it, so Back always leads somewhere; only the home's top, with nothing before, has none
  function homeFirst() { return at === 0 && !SET && !!ROUTES.home && trail[0] !== "home"; }
  function navPaint() { back.disabled = at === 0 && !upHeld() && !homeFirst(); fwd.disabled = at >= trail.length - 1; }
  PORTAL.shell.navPaint = navPaint;
  function step(by) {
    if (by < 0 && PORTAL.shell.upFirst && PORTAL.shell.upFirst(false)) { navPaint(); return; }
    if (by < 0 && homeFirst()) { trail.unshift("home"); at++; }
    var to = trail[at + by]; if (to == null) return;
    stepping = by; location.hash = to;
  }
  back.addEventListener("click", function () { step(-1); });
  fwd.addEventListener("click", function () { step(1); });
  document.addEventListener("keydown", function (e) {
    if (e.altKey && e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
    if (e.altKey && e.key === "ArrowRight") { e.preventDefault(); step(1); }
  });
  // ---- pages that slide on a phone (observation 365, step 2, chosen "Moving between pages" and "Only where none exists"): at 640 and
  // narrower a page reached by a link or the bar's Back slides in from the right, or the page left slides away to the right on Back,
  // as a phone app's pages do (the browser's own view transition where it has one, both pages moving; else the new page alone slides
  // in); the bar and the pill Add stand still. The browser's own Back (its button, or its swipe, which already moved the page) and the
  // first page draw as before; never with reduced motion, while presenting, with the editing screen open or in a downloaded file.
  // In the app installed on the home screen, which has no swipe of its own, a swipe from the left edge takes the page back
  // (`PORTAL.shell.edgeBack`); in a browser its own swipe back is kept. Its look: shell.css, "pages that slide on a phone"
  var PG_NARROW = PORTAL.phoneNav, PG_STILL = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null, pgEdgeGone = false;
  function pgSlides() {
    var R = document.documentElement;
    return !!(PG_NARROW && PG_NARROW.matches) && !(PG_STILL && PG_STILL.matches) && !R.hasAttribute("data-file") && !SET
      && !PORTAL.presenting() && !(PORTAL.editor && PORTAL.editor.current && PORTAL.editor.current()) && !(edGo && edGo === here());
  }
  function pgWay() {      // which way the address that has just come moves, before `route` takes it: "fwd", "back" or "" (no slide)
    var h = here(); if (h === trail[at]) return "";
    if (stepping) return stepping < 0 ? "back" : "fwd";
    if (Date.now() - clicked < 800) return "fwd";
    if ((at > 0 && trail[at - 1] === h) || (at < trail.length - 1 && trail[at + 1] === h)) return "";      // the browser's own Back or Forward
    return "fwd";
  }
  function pgHash() {
    var R = document.documentElement, q = pgEdgeGone; pgEdgeGone = false;
    if (q && q.style) q.style.translate = "";      // the page swiped away by the edge: the page before shows where it stood, unmoved
    var way = !q && pgSlides() ? pgWay() : "";
    if (!way) { route(); return; }
    R.setAttribute("data-pg", way);
    if (document.startViewTransition) {
      var vt = document.startViewTransition(route);
      vt.finished.then(function () { R.removeAttribute("data-pg"); }, function () { R.removeAttribute("data-pg"); });
      if (vt.ready) vt.ready.catch(function () {});      // a slide the browser lets go (the screen turned or resized) is no fault: the page shows
      return;
    }
    route();
    var h = PORTAL.shell.shown && PORTAL.shell.shown.host; if (!h) { R.removeAttribute("data-pg"); return; }
    h.classList.remove("pg-in"); void h.offsetWidth; h.classList.add("pg-in");
    setTimeout(function () { h.classList.remove("pg-in"); R.removeAttribute("data-pg"); }, 420);
  }
  window.addEventListener("hashchange", pgHash);
  // the installed app's swipe back: a press within 20 points of the left edge, dragged right, moves the page with the finger; let go
  // past a third of the width or flicked (`PORTAL.phoneSheet.FLICK`) it goes on out and the page before shows, else it springs back
  PORTAL.shell.edgeBack = function () {
    var R = document.documentElement;
    return !!(window.matchMedia && (matchMedia("(display-mode: standalone)").matches || matchMedia("(display-mode: fullscreen)").matches)) || navigator.standalone === true || R.hasAttribute("data-edge");
  };
  (function () {
    var x0 = null, y0 = 0, W = 0, hst = null, last = null, v = 0, on = false;      // W: the screen's width as the finger lands (a page moved sideways widens a phone's layout)
    function host0() { return PORTAL.shell.shown && PORTAL.shell.shown.host; }
    document.addEventListener("touchstart", function (e) {
      var t = e.touches[0]; x0 = null; if (e.touches.length !== 1 || t.clientX > 20 || at === 0 || !PORTAL.shell.edgeBack() || !pgSlides() || document.querySelector(".bm-veil, .pz-back, .ac-box, .menu.set")) return;
      hst = host0(); if (!hst) return;
      x0 = t.clientX; y0 = t.clientY; W = document.documentElement.clientWidth; last = { x: t.clientX, at: e.timeStamp }; v = 0; on = false;
    }, { capture: true, passive: true });
    document.addEventListener("touchmove", function (e) {
      if (x0 === null) return; var t = e.touches[0], d = t.clientX - x0;
      if (!on) { if (Math.abs(t.clientY - y0) > 12 && Math.abs(t.clientY - y0) > d) { x0 = null; return; } if (d < 8) return; on = true; hst.classList.add("pg-drag"); }
      var dt = e.timeStamp - last.at; if (dt > 0) { v = 0.6 * ((t.clientX - last.x) / dt) + 0.4 * v; last = { x: t.clientX, at: e.timeStamp }; }
      if (e.cancelable) e.preventDefault(); hst.style.translate = Math.max(0, d) + "px 0";
    }, { capture: true, passive: false });
    function up(e) {
      if (x0 === null) return; var t = e.changedTouches[0], d = t.clientX - x0, h = hst, was = on; x0 = null; on = false;
      if (!was) return;
      if (last && e.timeStamp - last.at > 80) v = 0;
      var go = e.type !== "touchcancel" && (d > W / 3 || (d > 24 && v >= PORTAL.phoneSheet.FLICK));
      h.classList.remove("pg-drag"); h.classList.add(go ? "pg-away" : "pg-settle");
      h.style.translate = go ? "100% 0" : "";
      setTimeout(function () { h.classList.remove("pg-away", "pg-settle"); if (go) { pgEdgeGone = h; step(-1); } }, go ? 200 : 380);
    }
    document.addEventListener("touchend", up, true); document.addEventListener("touchcancel", up, true);
  })();

  // ---- full screen (plan step U15e; the owner's observation 135: "When I click on full screen, why is the content becoming very
  // small? ... it should be dynamically adjusting"): the page as it reads, made large. On every page (the home, a dashboard, a page of
  // slides) it takes the screen's whole width, enlarged on a large screen (a TV, a projector) and never below a laptop's size, by the
  // one rule of the scale (templates/fullscale.js); a long page scrolls, it is never shrunk to fit. **The bar stays** (the owner: "I want
  // that row to be visible even in full screen"), enlarged with the page. A browser (or the frame the page sits in) may refuse full
  // screen: the page is still enlarged to the window. The button or Escape ends it, and the page comes back as it was. Presenting is
  // not changed.
  var fit = false, fitHost = null, fitExit = el("button", { class: "ib", type: "button", id: "fit-exit", title: "Leave full screen (Esc)", "aria-label": "Leave full screen" }, [icon(["M6 6l12 12", "M18 6L6 18"])]);
  fitExit.hidden = true; document.body.appendChild(fitExit);      // no longer shown: the button in the bar, which stays, ends full screen
  function applyFit() {
    var h = hosts[current], bar = shell.querySelector(".bar"), on = fit && !!h && !PORTAL.presenting() && !h.hasAttribute("data-present");
    doc.classList.toggle("fitting", on); fullBtn.classList.toggle("on", fit);
    fullBtn.title = fit ? "Leave full screen (Esc)" : "Full screen: the page fills the screen, larger on a large screen";
    if (fitHost && (fitHost !== h || !on)) { fitHost.removeAttribute("data-fit"); fitHost.style.zoom = ""; fitHost = null; }
    if (!on) { if (bar) bar.style.zoom = ""; return; }
    var k = PORTAL.fullscale.scale({ width: window.innerWidth, height: window.innerHeight }).scale;
    h.setAttribute("data-fit", ""); h.style.zoom = k === 1 ? "" : String(k); fitHost = h;
    if (bar) bar.style.zoom = k === 1 ? "" : String(k);
  }
  function setFit(v) {
    fit = v;
    try {
      if (v && !document.fullscreenElement && doc.requestFullscreen) { var f = doc.requestFullscreen(); if (f && f.catch) f.catch(function () {}); }
      if (!v && document.fullscreenElement) document.exitFullscreen();
    } catch (e) {}
    applyFit(); setTimeout(applyFit, 350);
  }
  fullBtn.addEventListener("click", function () { setFit(!fit); });
  fitExit.addEventListener("click", function () { setFit(false); });
  document.addEventListener("fullscreenchange", function () { if (!document.fullscreenElement && fit) { fit = false; } applyFit(); setTimeout(applyFit, 350); });
  window.addEventListener("resize", function () { if (fit) applyFit(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && fit && !document.fullscreenElement) setFit(false); });
  // ---- theme: one switch for every view
  var doc = document.documentElement;
  // a live card (PORTAL.chooser.live) wears the app's face as a view does, and is marked so it follows it (step FX30)
  PORTAL.wearFace = function (n) { n.setAttribute("data-face", "app"); if (doc.dataset.theme) n.dataset.theme = doc.dataset.theme; else delete n.dataset.theme; };
  function mirrorTheme() {
    var dark = doc.dataset.theme ? doc.dataset.theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    theme.replaceChild(icon(dark ? SUN : MOON), theme.firstChild); theme.title = dark ? "Switch to the light theme" : "Switch to the dark theme";
    Object.keys(hosts).forEach(function (v) { if (doc.dataset.theme) hosts[v].dataset.theme = doc.dataset.theme; else delete hosts[v].dataset.theme; });
    Array.prototype.forEach.call(document.querySelectorAll('[data-face="app"]'), PORTAL.wearFace);      // a live card on the screen
    // a soft change of mode (step N1; the owner's observation 76: "When the user clicks on dark mode, everything transitions to dark
    // mode"): for a moment every colour of the shell and of every view moves to the other face (the block "a soft change of mode" in
    // shell.css and styles/portal.css); none with reduced motion
    if (modeWas != null && modeWas !== dark) {
      var all = [doc].concat(Object.keys(hosts).map(function (v) { return hosts[v]; }));
      all.forEach(function (n) { n.setAttribute("data-mode-shift", ""); });
      clearTimeout(modeT); modeT = setTimeout(function () { all.forEach(function (n) { n.removeAttribute("data-mode-shift"); }); }, 480);
    }
    modeWas = dark;
  }
  var modeWas = null, modeT = 0;
  if (window.matchMedia) { var mqm = window.matchMedia("(prefers-color-scheme: dark)"); if (mqm.addEventListener) mqm.addEventListener("change", function () { if (!doc.dataset.theme) mirrorTheme(); }); }
  try { var saved = localStorage.getItem("portal-theme"); if (saved && !doc.dataset.theme) doc.dataset.theme = saved; } catch (e) {}
  theme.addEventListener("click", function () {
    var dark = doc.dataset.theme ? doc.dataset.theme === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    doc.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("portal-theme", doc.dataset.theme); } catch (e) {}
  });
  new MutationObserver(mirrorTheme).observe(doc, { attributes: true, attributeFilter: ["data-theme"] });
  mirrorTheme();

  // ---- a downloaded HTML file, with any saved edits inside: `set` the chosen pages of a presentation (the Download window; its file of
  // the whole portal was deleted by step CS1, observation 391; a file that opened on one built-in page alone left with those pages, step CL8)
  // a script as a file carries it: shrunk by the build (engine/build/shrink.py, step PF10), never scrambled and never decoded and
  // run by a runner of its own, and without what only the web address and the app use (between the marks)
  function pack(text) { return text.replace(/\/\*app<\*\/[\s\S]*?\/\*>app\*\//g, ""); }
  // what this browser keeps that a file may read, as values beside the front page's block `old` (a file of a downloaded file: that file's own
  // block). Whole here: what of it goes into a file is PORTAL.filecut's to say (step SF1), by name and cut to the file's pages
  function keptAll(pages, old) {
    if (doc.hasAttribute("data-file")) return old;
    var S = PORTAL.shell, all = Object.assign({}, old), kp = PORTAL.kpiHost && PORTAL.kpiHost.layouts ? PORTAL.kpiHost.layouts() || {} : {};      // the KPIs of each dashboard and block as the reader arranged them
    var sf = S.slides && S.slides.files ? S.slides.files(Object.keys(kp).map(function (k) { return kp[k].th; }).filter(Boolean)) : null;      // what stands on each slide, and the themes they and the dashboards wear (plan steps S10b, U8)
    all.kpis = kp; if (sf) { all.canvas = sf.canvas; all.themes = sf.themes; }
    if (S.slides) { all.slides = S.slides.list(); all.decks = S.decks.list(); if (S.slides.hidden) all.hidden = S.slides.hidden.list(); }
    if (S.decks && S.decks.ends) all.deckends = S.decks.ends.files(pages);      // the presentations' own covers and closings as they resolve now (plan step S12d): a file holds no theme to read them from
    if (S.actions) all.actions = S.actions.list(); if (S.notes) all.notes = S.notes.all(); if (S.story) all.story = S.story.all();
    return all;
  }
  // the dashboards the things of a file read (step SF1), each cut to what they ask; a chart named by its tile is written as that tile's own
  // description, since the file holds no board to find it on. -> { "<id>": data } or null
  function figuresOf(fp) {
    var CUT = PORTAL.filecut, SP = PORTAL.shell.pages, S = PORTAL.sources, H = PORTAL.kpiHost, out = {}, stood = (PORTAL.stood || []).filter(function (id) { return JSON.stringify(fp.canvas || 0).indexOf('"' + id + '"') >= 0; }); if (!SP || !SP.data || !S || !S.derive || !H || !H.things) return null;
    function told(v) {
      if (!v || typeof v !== "object") return v; if (Array.isArray(v)) return v.map(told); var o = {}; Object.keys(v).forEach(function (k) { o[k] = told(v[k]); });
      if (typeof o.std === "string" && /^page-/.test(String(o.from)) && !o.kpi) { var c = PORTAL.farCopy({ from: o.from, std: o.std }, "copy"); if (c && c.kpi) { o.kpi = c.kpi; delete o.std; if (o.id) stood.push(o.id); } }
      // a table linked to a data source goes with the rows it holds now, as the slide shows it: the file's own cut of that source is for its charts alone (step VF2, F419)
      if (o.ln && o.ln.s && Array.isArray(o.rows)) { var lc = SP.linked ? SP.linked(o.ln.s, false) : null; if (lc && PORTAL.canvas.thash(lc) !== o.ln.h) return PORTAL.canvas.tlink(o, lc); }
      return o;
    }
    if (fp.canvas) fp.canvas = told(fp.canvas); if (fp.kpis) fp.kpis = told(fp.kpis);
    // a step that shows a saved view of its slide (`vw.v`): the file carries no list of them, so the step takes the view's filters along (step SW2)
    var SVS = {}; try { SVS = JSON.parse(localStorage.getItem("portal.slide-views") || "{}") || {}; } catch (e) {}
    var cs = fp.canvas && fp.canvas.slides || {}; Object.keys(cs).forEach(function (id) { (cs[id] && cs[id].objs || []).forEach(function (q) { (q.k === "steps" && q.steps || []).forEach(function (s) {
      var v = s.vw && s.vw.v ? (Array.isArray(SVS[id]) ? SVS[id] : []).filter(function (x) { return x && x.id === s.vw.v; })[0] : null; if (v) s.vw = { f: v.f }; }); }); });
    var asks = CUT.asks([fp.canvas, fp.kpis]);
    function cut(k) {
      var d = SP.data(k.slice(5)), t = d && Array.isArray(d.rows) && d.cols && d.cols.length ? S.derive(d) : null, h = {}; if (!t) return null;
      var pc = {}; (t.sums || []).forEach(function (c) { if (H.hundred(d.hund ? d : t, c) === 100) h[c] = 100; if (t.filed && t.filed[c] && H.percent(t, c)) pc[c] = "%"; });
      return CUT.figures(Object.assign({}, t, { thing: d.thing !== undefined ? d.thing : H.things(t), hund: h, filed: Object.keys(pc).length ? pc : undefined, links: d.links }), asks[k]);
    }
    // a joined source is asked for its own columns first, then every source is cut once to all that is asked of it
    Object.keys(asks).forEach(function (k) { var d = SP.data(k.slice(5)), c = d && (d.links || []).length ? cut(k) : null; Object.keys(c ? c.needs : {}).forEach(function (to) { (asks["page-" + to] = asks["page-" + to] || []).push(c.needs[to]); }); });
    Object.keys(asks).forEach(function (k) { var c = cut(k); if (c) out[k.slice(5)] = c.data; });
    if (!Object.keys(out).length) return null; if (stood.length) out._std = stood; return out;
  }
  function portalHtml(set, meta) {
    var keep = { "fp-data": 1, "sl-data": 1, "sx-data": 1, "wm-data": 1 };      // the land with them (step FX6): any page or slide of the file may hold a map
    set.forEach(function (id) { var v = ROUTES[id].view; PORTAL.shell.mount(v); Object.keys(used[v] || {}).forEach(function (d) { keep[d] = 1; }); });      // the chosen pages: each one's data, found by drawing the page once
    var out = '<!doctype html>\n<html lang="en" data-file="1" data-pages="' + set.join(",") + '"' + (meta ? ' data-cover="' + JSON.stringify(meta).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + '"' : '') + '>\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<!--page-->\n' +
      '<title>' + String(PORTAL.company.title).replace(/&/g, "&amp;").replace(/</g, "&lt;") + '</title>\n<meta name="claude:viewport-fit-sides" content="cover">\n<style id="shell-style">' + document.getElementById("shell-style").textContent +
      '</style>\n<!--/page-->\n</head>\n<body>\n<!--page-->\n<div id="shell"></div>\n';
    // A file carries no more of the portal's program than it needs to show its pages (the owner: "the downloaded shared file
    // should be just information and the dashboard: nobody should be able to reverse engineer this product"): the scripts of
    // pages it does not hold are left out, and so is everything only the web address and the app use (between the marks in
    // lib/widgets.js). What is left is the page's shrunk code (step PF10). A file that reacts to a click has to carry the
    // program that does it, so this makes it hard to read, not impossible: the file with no program at all is the PDF report (plainHtml).
    var views = set.map(function (id) { return ROUTES[id].view; }), need = {};
    views.forEach(function (v) { if (PORTAL.from[v]) need[PORTAL.from[v]] = 1; });
    var CUT = PORTAL.filecut, fp = null, ids = set, OF = { pages: ids, views: views, notes: PORTAL.shell.notes.files(), trails: [].concat.apply([], ids.map(function (id) { return ROUTES[id].trail.map(function (c) { return c[0]; }); })) };
    function asText(v) { return JSON.stringify(v).replace(/</g, "\\u003c"); }
    fp = CUT.front(keptAll(ids, blockOf("fp-data")), OF);      // cut to the pages of this file, by the one table of what a file may hold
    if (PORTAL.fillMap.asked(fp)) keep["bo-data"] = 1;      // the borders, 100 KB, only where the file holds a filled map (step CP2b)
    var FIGS = "fs-data", figs = figuresOf(fp); if (figs && PORTAL.from.sheet) need[PORTAL.from.sheet] = 1;      // drawn by the engine's page of a data source, as in the app
    var comes = null, mine = {}; Object.keys(PORTAL.from).forEach(function (v) { mine[PORTAL.from[v]] = 1; });
    Array.prototype.forEach.call(document.querySelectorAll("script[data-part]"), function (s) {
      if (s.id === FIGS) return;      // a downloaded file's own figures: written again beside fp-data, cut again
      var type = s.getAttribute("type"), text = type ? s.textContent : PORTAL.code(s.id);      // a script at the web address is a file of its own (PF6): the file carries its text
      if (providers[s.id]) text = JSON.stringify(providers[s.id](views)).replace(/</g, "\\u003c");
      if (s.id === "fp-data") text = asText(fp) + (figs ? '</' + 'script>\n<script type="application/json" id="' + FIGS + '" data-part>' + asText(figs) : "");
      if (s.id === "sl-data") text = asText(CUT.slides(blockOf(s.id), fp, OF));
      if (s.id === "sx-data") text = asText(CUT.sections(blockOf(s.id), OF));
      if (s.id === "boot") text = text.replace(/company: (\{[\s\S]*?\}), views: \{/, function (m, c) { return "company: " + asText(CUT.company(JSON.parse(c))) + ", views: {"; });
      if (type === "application/json" && !keep[s.id]) text = "{}";
      if (s.id === "tp-data" || s.id === "sm-data" || s.id === "yo-data") text = "{}";                         // the gallery of templates is the app's: a file makes nothing
      // the icons of the one picker: only those the blocks before this one name, written plainly (step S11c, decision 319); while they
      // are not read yet the block goes whole, as the page has it
      if (s.id === "ic-data") text = PORTAL.icons && PORTAL.icons.count && PORTAL.icons.count() ? PORTAL.icons.carry(out) : s.textContent;
      if (!type && mine[s.id] && !need[s.id]) return;      // the script of a page this file does not hold
      if (s.id === "shell-formulas" && !PORTAL.formula.later(asText(fp) + asText(blockOf("sl-data")))) return;      // the later functions' rules (step FN3), only where a formula of the file asks one
      if (s.id === "shell-app") comes = []; else if (comes && text !== "{}") comes.push(s.id);
      if (!type && s.id !== "boot") text = pack(text); else if (s.id === "boot") text = text.replace(/ mark: "data:[^"]*",/, "");      // no logo of the app in a file (step TH-F)
      out += '<script' + (type ? ' type="' + type + '"' : '') + ' id="' + s.id + '" data-part>' + text + '</' + 'script>\n';
    });
    // the file says which blocks stand after its shell (step HF11): asked while the page still loads, one of them is on its way and
    // never "not part of this file" (PORTAL.late.comes, boot)
    return out.replace(' data-file="1"', ' data-file="1" data-comes="' + comes.join(" ") + '"') + '<!--/page-->\n</body>\n</html>\n';
  }
  // ---- a dashboard's file as the dashboard (plan step U11; the owner's observation 98): the front page's band on top (the band's one rule,
  // PORTAL.filelook.band: its logos, ground, picture or icon, height and places as arranged on the front page, its text the dashboard's
  // name; none with the band off in Settings, none in a presentation file), the bar in the house look (no logo since step TH-F, observation 473; light or
  // dark, the house corner), and the chart icons of the forms the file's viewer draws (the app's own drawings, carried as values)
  function escA(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function isDash(id) { var r = ROUTES[id], e = r && editors[r.view]; return !!r && (!!(e && e.dash) || viewable(id)); }
  // ---- the foot of a downloaded page (step TH-F; the owner, observation 473: "In the dates, just show dates... Just show Copyright 2026
  // Madav PLLC"): one line, the day the file was made at the left, in the language in use, and "Copyright <the file's year> <holder>" at
  // the right; over it, only where the theme gives them, a line of text at the left and the website and links side by side at the right.
  // The words are the settings' (PORTAL.foot) with those the theme's section Downloaded file sets over them (`W.set`), by the one rule
  // PORTAL.filelook.foot; plain values and links, no logo, no script. Always the last thing under the data, in the interactive file and at
  // the foot of the PDF report's last sheet, never in a presentation file. None where the core engine's row `ffoot` is off on the page's surface.
  function footHtml(id, kind, W) {
    var set = W && W.set || {}; if (set.foot === 0) return "";        // the theme's section Downloaded file leaves it out (step DT4)
    var C = PORTAL.core, surf = !id || isDash(id) ? "dashboards" : "slides";      // no id: the sample of a theme's section Downloaded file
    if (C && C.allowed && C.row && C.row("ffoot") && !C.allowed("ffoot", surf)) return "";
    var FL = PORTAL.filelook, d = new Date(), lang = PORTAL.shell.lang && PORTAL.shell.lang.now ? PORTAL.shell.lang.now() : "en";
    var v = FL && FL.foot ? FL.foot(PORTAL.foot, { set: set, year: d.getFullYear(), date: PORTAL.shell.lang.day(d), kind: kind }) : null;
    if (!v) return "";
    var go = function (url, shape, name) { return '<a href="' + escA(url) + '" rel="noopener noreferrer" title="' + escA(name) + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + shape.map(function (q) { return '<path d="' + escA(q) + '"/>'; }).join("") + '</svg><span translate="no">' + escA(name) + '</span></a>'; };
    var links = (v.web ? go(v.web, v.webIcon, v.web.replace(/^https:\/\//, "").replace(/\/$/, "")) : "") + v.links.map(function (l) { return go(l.url, l.icon, l.name); }).join("");
    return '<footer class="ffoot" role="contentinfo">' + (v.about || links ? '<div class="ff-up">' + (v.about ? '<p class="ff-ab" translate="no">' + escA(v.about) + '</p>' : "") + (links ? '<div class="ff-go">' + links + '</div>' : "") + '</div>' : "") +
      '<p class="ff-low"><span class="ff-d" lang="' + escA(lang) + '" translate="no">' + escA(v.date) + '</span>' + (v.rights ? '<span class="ff-r" translate="no">' + escA(v.rights) + '</span>' : "") + '</p></footer>';
  }
  // ---- a code to the live version on every still (plan row F11; the owner's observation 163: "A code to the live version" on every still
  // of a file or printout; decisions 4066 to 4068): where the app is served from a web address of its own, a still of a page (printed, the
  // PDF report, a presentation file's slide) carries a small code a phone's camera reads, leading to
  // that page live (PORTAL.livecode, the one rule: the code and the address). The app's own web address set in the company's settings
  // (step DM2, Settings > Web address) comes first, also inside a frame and in a file; with none, none inside another page's frame,
  // in a downloaded file, from a disk, or where the core engine's row `livecode` is off on the page's surface (a still already made keeps its code: observation 333)
  PORTAL.liveCode = function (id) {
    var LC = PORTAL.livecode, C = PORTAL.core; if (!LC || typeof id !== "string" || !id) return null;
    var surf = /^slide-/.test(id) || !ROUTES[id] ? "slides" : isDash(id) ? "dashboards" : "slides";
    if (C && C.allowed && C.row && C.row("livecode") && !C.allowed("livecode", surf)) return null;
    var fr = false; try { fr = window.top !== window; } catch (e) { fr = true; }
    var url = LC.where(id, { own: PORTAL.company && PORTAL.company.address || "", href: location.href, framed: fr, file: document.documentElement.hasAttribute("data-file") }), code = url ? LC.make(url) : null;
    return code ? { url: url, code: code } : null;
  };
  // the code as a print's mark: shown only on paper (and a PDF), in the foot corner of every printed page (the stylesheet's `.lv-code`);
  // in a dashboard's PDF it stands on the first sheet (`present/paper.js`), never on a tile
  function liveHtml(id) {
    var L = PORTAL.liveCode(id), T = function (t) { return PORTAL.shell.lang && PORTAL.shell.lang.t ? PORTAL.shell.lang.t(t) : t; }; if (!L) return "";
    return '<aside class="lv-code" aria-label="' + escA(T("The live version")) + '">' + PORTAL.livecode.svg(L.code, { px: 96, label: T("The live version") }) + '<span><b>' + escA(T("The live version")) + '</b><small translate="no">' + escA(L.url.replace(/^https:\/\//, "")) + '</small></span></aside>';
  }
  // the page printed as it stands (the browser's own Print): the code of the page that shows laid in, once more each time it is printed
  window.addEventListener("beforeprint", function () {
    var was = document.getElementById("lv-print"); if (was) was.remove();
    if (document.documentElement.hasAttribute("data-file")) return;
    var t = document.createElement("div"); t.id = "lv-print"; t.innerHTML = liveHtml(here()); if (t.firstChild) document.body.appendChild(t);
  });
  // ---- whose band a dashboard's file shows (step DT4 of docs/briefs/DT.md, observation 430; the owner's choice 2: "The theme each one
  // wears"): the band of the theme the dashboard wears, handed by PORTAL.shell.hero.worn (read from this browser, so a promise), with that
  // theme's section Downloaded file (`set`: the band, the name in it, the foot and its words). A dashboard that wears none (the house look), or the
  // default theme, shows the band in force, read from the front page's block as before (`B` null). `spec`: what its viewer is handed
  // (`look.th`, the theme's key, is for the page alone: it is taken out here and never written into a file)
  function fileWear(spec) {
    var th = spec && spec.look && spec.look.th || "", HR = PORTAL.shell.hero; if (spec && spec.look) delete spec.look.th;
    return Promise.resolve().then(function () { return HR && HR.worn ? HR.worn(th) : null; }).then(null, function (e) { if (e && e.words) throw e; return null; }).then(function (B) { return { B: B && !B.def ? B : null, set: B && B.file || {} }; });
  }
  function bandHtml(name, kind, W) {
    var D = {}; try { D = JSON.parse(document.getElementById("fp-data").textContent) || {}; } catch (e) { D = {}; }
    var B = W && W.B, set = W && W.set || {}; if (set.band === 0 || (B && (D.hero || {}).off)) return "";      // Settings' switch Band of Your front page takes the band off altogether, every file's too
    // a band of the canvas's things (observation 458) says a colour of the theme by its name: the app hands the colour it is here
    var hexOf = function (c) { try { return PORTAL.canvas.ink(c, PORTAL.canvas.palette(PORTAL.company.colours)) || ""; } catch (e) { return ""; } };
    var FL = PORTAL.filelook, v = FL ? FL.band(B ? B.band : D.hero || {}, B ? B.given : FL.given(D, { product: PORTAL.company.product }), { name: name, kind: kind, hex: hexOf }) : null;      // the band's one `given` (step DT2: with the ground of the theme it follows)
    if (!v) return "";
    // the dashboard's name above the data, not in the band (step DT4): the band without it, and the file's viewer says the name itself
    var bare = set.name === 0, face = String(((B ? B.wear : D.wear) || {}).face || "").replace(/["\\;<>&]/g, ""); if (bare && v.objs) v.objs = v.objs.filter(function (o) { return o.r !== "name"; });
    var logo = v.logo ? '<img class="fb-logo" src="' + escA(v.logo.src) + '" alt="">' : "", art = "";
    if (v.art && v.art.icon) { try { var IC = PORTAL.icons, n = IC.node(IC.settings(v.art.icon)); Array.prototype.forEach.call(n.querySelectorAll("style"), function (x) { x.remove(); }); art = n.outerHTML; } catch (e) { art = ""; } }
    else if (v.art && v.art.pic) art = '<img src="' + escA(v.art.pic) + '" alt="">';
    else if (v.art && v.art.mark && D.mark) art = '<span>' + D.mark + '</span>';
    var st = "--fb-h:" + v.h + "px" + (v.bg ? ";--fb-bg:" + v.bg + ";--fb-ink:" + v.ink : ""), cls = "fband" + (v.bg ? " own" : "") + (v.lite ? " lite" : ""), t = escA(v.text);
    if (v.objs) {                                                    // the band as arranged: its own objects (plan step U15c), in their order, as shares of the band
      var cq = function (n) { return "calc(" + n + " * 1cqw)"; };
      var O = v.objs.map(function (o) {
        var at = "left:" + o.l + "%;top:" + o.t + "%;width:" + o.w + "%;height:" + o.h + "%";
        // what a thing of the canvas adds to a file's plain values (observation 458): its turn and opacity; a text's family, italic,
        // underline, capitals, spacing, room, fill, border and corner; a picture's fit, border and corner; a line that slants
        // (a word says the family it wears, its own or the band's: observation 464; the name with none the file's title font)
        if (o.rot) at += ";rotate:" + o.rot + "deg"; if (o.op != null) at += ";opacity:" + o.op / 100;
        if (o.bd) at += ";border:" + cq(o.bd.w) + " " + (o.bd.d === "dash" ? "dashed" : o.bd.d === "dot" ? "dotted" : "solid") + " " + o.bd.c;
        if (o.rd) at += ";border-radius:" + cq(o.rd);
        var tx = (o.ff ? ";font-family:&quot;" + String(o.ff).replace(/["\\;<>&]/g, "") + "&quot;,var(--font-title)" : o.r === "name" ? ";font-family:var(--font-title)" : o.pad ? ";font-family:var(--font-read)" : "") + (o.it ? ";font-style:italic" : "") + (o.u || o.st ? ";text-decoration:" + [o.u ? "underline" : "", o.st ? "line-through" : ""].join(" ").trim() : "") + (o.up ? ";text-transform:uppercase" : "")
          + (o.lh ? ";line-height:" + o.lh : "") + (o.ls != null ? ";letter-spacing:" + cq(o.ls) : "") + (o.pad ? ";padding:" + cq(o.pad[0]) + " " + cq(o.pad[1]) + ";white-space:pre-line" : "") + (o.bg ? ";background:" + o.bg : "")
          + (o.an ? ";display:flex;flex-direction:column;justify-content:" + (o.an === "m" ? "center" : "flex-end") : "");
        if (o.k === "text") return '<p class="fb-o fb-x' + (o.r === "name" ? " fb-t" : "") + '" translate="no" style="' + escA(at + ";font-size:calc(" + o.s + " * 1cqw);font-weight:" + o.wt + (o.c ? ";color:" + o.c : "") + (o.al ? ";text-align:" + (o.al === "c" ? "center" : "right") : "")) + tx + '">' + escA(o.x) + '</p>';
        if (o.k === "line" && o.to) return '<svg class="fb-o fb-sv" style="' + escA(at + ";overflow:visible" + (o.c ? ";color:" + o.c : "")) + '" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="' + (o.to[0] ? 100 : 0) + '" y1="' + (o.to[1] ? 100 : 0) + '" x2="' + (o.to[0] ? 0 : 100) + '" y2="' + (o.to[1] ? 0 : 100) + '" stroke="currentColor" vector-effect="non-scaling-stroke" style="' + escA("stroke-width:" + cq(o.th)) + '"/></svg>';
        if (o.k === "line") return '<span class="fb-o fb-ln' + (o.d === "v" ? " v" : "") + '" style="' + escA(at + ";--fb-th:calc(" + o.th + " * 1cqw)" + (o.c ? ";--fb-lc:" + o.c : "")) + '" aria-hidden="true"></span>';
        if (o.k === "icon") { var ih = ""; try { var IC = PORTAL.icons, n = IC.node(IC.settings(o.ic)); Array.prototype.forEach.call(n.querySelectorAll("style"), function (x) { x.remove(); }); ih = n.outerHTML; } catch (e) { ih = ""; } return ih ? '<span class="fb-o fb-a" style="' + escA(at) + '">' + ih + '</span>' : ""; }
        if (o.mark && !o.src) return D.mark ? '<span class="fb-o fb-a" style="' + escA(at) + '"><span>' + D.mark + '</span></span>' : "";
        return '<span class="fb-o' + (o.given === "logo" ? "" : " fb-a") + '" style="' + escA(at + (o.rd || o.fit ? ";overflow:hidden" : "")) + '"><img class="' + (o.given === "logo" ? "fb-logo" : "fb-pic") + '"' + (o.fit ? ' style="object-fit:' + escA(o.fit) + '"' : "") + ' src="' + escA(o.src) + '" alt=""></span>';
      }).join("");
      return '<header class="' + cls + ' free" style="' + escA(st + ";aspect-ratio:" + v.w0 + " / " + v.h) + '" role="banner">' + O + '</header>';
    }
    if (!v.free) return '<header class="' + cls + '" style="' + escA(st) + '" role="banner">' + (logo ? logo + (bare ? "" : '<span class="fb-div" aria-hidden="true"></span>') : "") +
      (bare ? "" : '<h1 class="fb-t" translate="no"' + (face ? ' style="font-family:&quot;' + face + '&quot;,var(--font-title)"' : "") + '>' + t + '</h1>') +      // the Title font of the theme it follows, as the front page's row wears it (step DT2)
      (art ? '<span class="fb-a"' + (bare ? ' style="margin-left:auto"' : "") + '>' + art + '</span>' : "") + '</header>';
    var F = v.free, box = function (b) { return "left:" + b.l + "%;top:" + b.t + "%;width:" + b.w + "%" + (b.h != null ? ";height:" + b.h + "%" : ""); };
    return '<header class="' + cls + ' free" style="' + escA(st + ";aspect-ratio:" + F.w0 + " / " + F.h) + '" role="banner">' +
      (logo && F.logo ? '<span class="fb-it" style="' + box(F.logo) + '">' + logo + '</span>' : "") +
      '<h1 class="fb-t fb-it" translate="no" style="' + box(F.text) + ";font-size:calc(" + F.text.s + ' * 1cqw)">' + t + '</h1>' +
      (art && F.art ? '<span class="fb-a fb-it" style="' + box(F.art) + '">' + art + '</span>' : "") + '</header>';
  }
  function fileBar(name, o) {
    o = o || {};
    var I = function (ps) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + ps.map(function (d) { return '<path d="' + d + '"/>'; }).join("") + '</svg>'; };
    return '<div class="bar"><div class="bar-in">' +
      (o.band ? "" : '<ol class="crumbs"><li><span aria-current="page">' + escA(name) + '</span></li></ol>') + '<div class="v-tools">' +
      (o.play && PORTAL.filelook && PORTAL.filelook.bar ? PORTAL.filelook.bar().map(function (b) {      // the dashboard's own tools, as the app's icons (step DF1, observation 350); the file's viewer shows each where the file can do it
        return '<button type="button" class="ib" id="v-' + b.id + '" hidden title="' + escA(b.tip) + '" aria-label="' + escA(b.name) + '"' + (b.id === "read" || b.id === "eyes" ? ' aria-haspopup="dialog" aria-expanded="false"' : b.id === "play" ? ' aria-pressed="false"' : b.id === "time" ? ' aria-expanded="false"' : "") + '>' + I(b.icon || (PORTAL.cards && PORTAL.cards.ICON) || []) + '</button>'; }).join("") : "") +
      (o.face ? '<button type="button" class="ib" id="v-theme" title="Switch light and dark" aria-label="Switch light and dark">' + I(["M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"]) + '</button>' : "") +
      (o.save ? '<button type="button" class="v-btn" id="v-save" title="This file again, with only what the filters show">' + I(["M12 4v11", "M7 10l5 5 5-5", "M5 20h14"]) + '<span>Download a copy</span></button>' : "") + '</div></div></div>\n';
  }
  function artOf(v) {
    var L = PORTAL.kpiLive, FL = PORTAL.filelook, e = L && (L.eng[v] || L.eng[Object.keys(L.eng).filter(function (k) { return L.eng[k] && L.eng[k].art; })[0]]), out = {};
    if (!e || !e.art || !FL) return out;
    FL.FORMS.map(function (f) { return f[0]; }).concat(["lines", "bridge", "heat", "gauge", "bullet", "spark", "score", "fcast", "map", "hist", "whisker", "stock", "pie2", "fmap", "sun", "pivot", "mix", "combo", "scatter", "bubble", "slicer", "timeline"]).forEach(function (f) {
      try { var n = e.art(f), sg = n && n.querySelector("svg"); if (sg && n.getAttribute("data-art") === f) out[f] = sg.innerHTML; } catch (x) {}
    });
    return out;
  }
  // ---- a page as information that still answers to its filters, without the portal's program (the owner: "only
  // information can still be interactive based on the data available only in that sheet and filters and without giving the
  // core logic in that HTML"). The file holds the figures (the lines the page's filters let through), a short list of what
  // to show, the page's stylesheet, and a small viewer written apart from the portal (templates/viewer.js) that can only
  // tick filters, add up and draw. A page says what its file holds through the engine (its editor's `viewer`). -> the text, or null
  // the playing slice (step DF1; the owner's observations 349 and 350, chosen "Same view and animation" and "Yes, playing slice only"):
  // the parts of the app a dashboard's file carries to show and play what the app shows, each the page's own script handed as it is
  // (never a copy), named once in engine/build/slice.py and written by the build into `viewer-slice`. What a file never explains is
  // left out of them as of every file (the marks of `pack`); the company's names and the house theme go along as values. A page that
  // is itself a downloaded file hands none, and the file's viewer draws without them
  function sliceSrc(spec) {
    var n = document.getElementById("viewer-slice"), ids = n ? n.textContent.split(/\s+/).filter(Boolean) : [], out = [], ok = true;
    if (((spec || {}).panels || []).some(function (p) { return !!p.pv; })) ids.push("shell-pivot");      // a pivot's rules and its drawing, only where the file holds one (engine/build/slice.py `ASKED`)
    if (((spec || {}).panels || []).some(function (p) { return !!p.co; })) ids.push("shell-callouts");      // what a chart wears over its figures (step VF2, F687)
    if (((spec || {}).panels || []).some(function (p) { return !!p.tn; })) ids.push("shell-thennow");
    if (((spec || {}).panels || []).some(function (p) { return !!p.mt; })) ids.push("shell-figart");
    if (PORTAL.formula && ((spec || {}).panels || []).some(function (p) { return PORTAL.formula.later(JSON.stringify(p)); })) ids.push("shell-formulas");      // the later functions' rules (step FN3), only where a table of the file asks one
    ids.forEach(function (id) { var s = document.getElementById(id), x = s && !doc.hasAttribute("data-file") ? PORTAL.code(id) : ""; if (!x) { ok = false; return; } out.push(x.replace(/\/\*app<\*\/[\s\S]*?\/\*>app\*\//g, "")); });
    if (!ok || !out.length) return "";
    var co = PORTAL.filecut.company(PORTAL.company);      // the company's names, colours and currency; never where its drives are
    var vals = function (v) { try { return JSON.stringify(v).replace(/</g, "\\u003c"); } catch (e) { return "null"; } };
    return "var PORTAL = window.PORTAL = window.PORTAL || {};\nPORTAL.company = " + vals(co) + ";\nPORTAL.SIGNS = " + vals(PORTAL.SIGNS) + ";\nPORTAL.theme = " + vals(PORTAL.theme) + ";\n" + out.join("\n") + "\n";
  }
  function viewSpec(id) {                                             // a page of the engine says it through the engine
    var ed = editors[ROUTES[id].view];
    var s = PORTAL.late.comes("viewer-src") && ed && ed.viewer ? ed.viewer() : null; return s && PORTAL.filecut.page(s);      // cut to what it reads, by the one table
  }
  // the land a file's maps are drawn on (step FX6), once in the file and only when it draws one (a map chart, or a living block on the
  // land), and where each of the file's countries stands, by the app's one table (PORTAL.atlas): values, the file holds no table
  function landOf(spec) {
    if (PORTAL.fillMap.asked(spec.panels)) { var bo = PORTAL.borders(); if (bo) spec.borders = bo.raw; }      // the borders, for a filled map alone (step CP2b)
    var on = (spec.panels || []).some(function (p) { return p.kind === "block" ? PORTAL.blocks.ONLAND.indexOf(p.bk && p.bk.bk) >= 0 : p.form === "map"; }), L = on && PORTAL.land(), P = {};
    if (!L) return; spec.land = L;
    [spec].concat(spec.srcs || []).forEach(function (s) { Object.keys(s.dims || {}).forEach(function (k) { (s.dims[k] || []).forEach(function (n) { var at = PORTAL.atlas.at(n); if (at) P[String(n)] = at; }); }); });
    spec.places = P;
  }
  function viewParts(id) {
    var v = ROUTES[id].view, src = document.getElementById("viewer-src"), spec = viewSpec(id);
    if (!spec) return null;
    var esc = function (t) { return String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }, css = "", attrs = "";
    Array.prototype.forEach.call(hosts[v].shadowRoot.querySelectorAll("style:not([data-sh])"), function (x) { css += "<style>" + x.textContent + "</style>"; }); (hosts[v].shadowRoot.__sh || []).forEach(function (x) { css += "<style>" + x[1] + "</style>"; });      // the shared sheets too (plan step PF7)
    Array.prototype.forEach.call(hosts[v].attributes, function (x) { if (x.name !== "hidden" && x.name !== "style" && x.name !== "data-came" && x.name !== "id") attrs += " " + x.name + '="' + esc(x.value) + '"'; });
    spec.art = artOf(v); landOf(spec);
    // the app's rules the viewer carries (PORTAL.chead, PORTAL.filelook) go in under a name of the file's own: nothing in a file is
    // named after the portal's program, and the file never makes the portal's global
    return { spec: spec, css: css, attrs: attrs, src: (sliceSrc(spec) + src.textContent).replace(/\bPORTAL\b/g, "VW"), esc: esc };
  }
  function viewHtml(id) {                                             // -> a promise of the file's text (its band is read from this browser, step DT4)
    return PORTAL.late.of("viewer-src").then(function () { return farsIn(id); }).then(function () { var P = viewParts(id); return !P ? null : fileWear(P.spec).then(function (W) { return viewWrite(id, P, W); }); });
  }
  // the rows of the other dashboards this one shows a chart of, read before its file is written (step FX12): a tile on a tab not opened
  // yet has asked for none
  function farsIn(id) {
    var H = PORTAL.kpiHost, a = H && H.api && H.api[id], P = PORTAL.shell.pages, ks = a && a.fars ? a.fars() : [];
    return Promise.all(ks.map(function (k) { var m = /^page-([a-z0-9]{4,12})$/.exec(k); return m && P && P.state && P.state(m[1]) === "reading" ? Promise.resolve(P.load(m[1])).then(null, function () {}) : null; }));
  }
  // the tiles that go as the app draws them (`html`: a panel "still", or one that opens so): each beside the values, in a template of its own, never inside them
  function stillsOut(spec, sfx) {
    return (spec.panels || []).map(function (p, i) { if (!p.html) return ""; var t = '<template id="v-still' + sfx + "-" + i + '">' + p.html + "</template>\n" + (p.parts || []).map(function (h, k) { return k === p.at ? "" : '<template id="v-still' + sfx + "-" + i + "-" + k + '">' + h + "</template>\n"; }).join(""); delete p.html; if (p.parts) p.parts = p.parts.length; return t; }).join("");
  }
  function viewWrite(id, P, W) {
    var spec = P.spec, css = P.css, attrs = P.attrs, src = { textContent: P.src }, esc = P.esc;
    spec.file = PORTAL.stem() + "-" + id; viewHtml.file = spec.file + ".html"; viewHtml.title = spec.title;
    var stills = stillsOut(spec, ""), band = bandHtml(spec.title, "html", W); if (band && /class="[^"]*\bfb-t\b/.test(band)) spec.band = true;      // a band whose name was taken away: the file says the name itself (plan step U15c)
    return '<!doctype html>\n<html lang="en" data-file="1" data-info="1"' + (band ? ' data-pin="1"' : "") + (doc.dataset.theme ? ' data-theme="' + esc(doc.dataset.theme) + '"' : "") + '>\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n<title>' + esc(spec.title) + '</title>\n<style>' +
      document.getElementById("shell-style").textContent + '</style>\n</head>\n<body>\n' + fileBar(spec.title, { band: !!band, face: true, save: true, play: true }) +
      '<main id="hosts">' + (band ? '<div class="fb-wrap">' + band + '</div>' : "") + '<div id="v"' + attrs + '>' + footHtml(id, "html", W) + '</div></main>\n<template id="v-css">' + css + '</template>\n' + stills + '<script type="application/json" id="v-data">' + JSON.stringify(spec).replace(/</g, "\\u003c") + '</' + 'script>\n<script>' + src.textContent + '</' + 'script>\n</body>\n</html>\n';
  }
  // a dashboard's file drawn small on a theme's section Downloaded file (step DT4): its bar, band and foot by the very writers above,
  // never a second drawing. `B`: a theme's band as PORTAL.shell.hero.of gives it; `set`: the section's values -> { bar, band, foot } as text
  PORTAL.shell.fileLook = function (B, set, name) { var W = { B: B, set: set || {} }, band = bandHtml(name, "html", W); return { bar: fileBar(name, { band: !!band, face: true, save: true }), band: band, foot: footHtml("", "html", W) }; };
  // what a dashboard's report wears (step HD1; its pages are templates/present/paper.js's): the band of the theme it wears on its cover sheet, the foot
  // its files have on its last, what was filtered in words and the code to its live version. -> a promise of { band, named: the band says
  // its name, foot, said, code }
  PORTAL.shell.reportDress = function (id, alone) {
    if (!alone) return Promise.resolve({});
    return Promise.resolve(fileWear(viewSpec(id))).then(function (W) {
      var nm = label(id, "title", ROUTES[id].trail[ROUTES[id].trail.length - 1][1]), band = bandHtml(nm, "pdf", W), sr = hosts[ROUTES[id].view].shadowRoot, said = sr && sr.querySelector(".xp-said");
      return { band: band, named: !!band && /class="[^"]*\bfb-t\b/.test(band), foot: footHtml(id, "pdf", W), said: said ? said.textContent.trim() : "", code: liveHtml(id) };
    });
  };

