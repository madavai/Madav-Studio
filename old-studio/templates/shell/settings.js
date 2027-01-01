  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: accentUse, appChosen, applyPrefs, appName, appWear, closeMenu, closePanel, drawPanel, fontsIn, IN, keptNote, panel, prefs, SEC, SNAP,
    viewable, WS
  uses head.js: el, HOSTED, hosts, icon, isPage, ROUTES, SET, VIEWS
  uses bar.js: barAnchor, editors, gear, installBtn, save, say
  uses views.js: doc, here, offer, portalHtml, viewHtml
  uses admin.js: admCan, adminOpen
  uses documents.js: bkPick, bkSave, card, pgFirst, tb
  uses themes.js: CO, thDefault, thOpen, thSend
  uses slides.js: FILE
  uses archive.js: shared
  uses templates.js: thDrop
  uses shared.js: RO, trailDrop, trailPage, trails, trailXlsx, viewer, who, wrote
  set by slides.js: prefs. Why: another tab changed Settings (text size, font, colour), and slides.js, which joins what the tabs keep, puts the joined
    choices here and wears the new colour. Whoever takes one of the two out has settings.js hand over its own way to take them.
  */
  // ---- settings: how the pages read on this computer. Kept in this browser; more settings will join these.
  // Text size enlarges the text of a page (see `sized`); a slide has its own text size. The standard font is the house theme's reading
  // font; the portal also carries Poppins, and Segoe UI (the owner: "just keep Segoe and Poppins") is a font a computer already has;
  // where it is not installed the computer's own font shows.
  var SIZES = [90, 100, 110, 125, 140];
  // The standard font is the theme's reading font (PORTAL.theme, engine/theme.py); the other choices are the font the page
  // carries for slides (Poppins) when the theme's is another, and Segoe UI, a font of the device. A choice sets the titles too.
  var TH = PORTAL.theme || {}, THF = TH.fonts || {}, famOf = function (f) { return f && typeof f === "object" ? f.family || "" : String(f || "").split(",")[0].replace(/["']/g, "").trim(); };
  var REST = '"Segoe UI", system-ui, -apple-system, Roboto, Arial, sans-serif';
  // Since observation 464 the standard is two things: nothing chosen here ("default": the app wears the two fonts of the design theme
  // that dresses it, the house's while none does) and the house's own two chosen by hand ("house", offered while a theme dresses the app)
  var FONTS = [["default", "Standard", "", famOf(THF.reading)], ["house", "Standard", "", famOf(THF.reading)]];
  if (TH.slide && TH.slide.toLowerCase() !== famOf(THF.reading).toLowerCase()) FONTS.push(["carried", TH.slide, '"' + TH.slide + '", ' + REST, ""]);
  FONTS.push(["segoe", "Segoe UI", '"Segoe UI Variable Text", "Segoe UI Variable", ' + REST, ""]);       // a real choice (it used to be the name of the standard, which showed Poppins: choosing it changed nothing)
  var SLIDE = [90, 100, 110, 120, 135, 150, 170];                    // the text on a slide, chosen in the slide's own bar (A- and A+)
  var prefs = { size: 100, font: "default", slide: 100, weight: 0 };
  // The weight of the text, a step lighter or up to two heavier (the owner: "an option there to increase the weight of the text,
  // also increase and decrease"). The steps are the weights both fonts really have: 300, 400, 600, 700.
  var WEIGHTS = [[-1, "Lighter"], [0, "Standard"], [1, "Heavier"], [2, "Heaviest"]], LADDER = [300, 400, 600, 700];
  // The font (the owner, 8 December 2026: "Change the fonts option to a dropdown based on what is available in the system laptop"):
  // the theme's fonts and those the page carries first, then the fonts this device has. A font of the device is named "f:<family>".
  // Which fonts the device has is measured (a text is wider or narrower in a font that is there), over a fixed list of common
  // families; where the browser offers its own list (queryLocalFonts, which may ask the reader), it is asked on a click only.
  // A font kept that the device no longer has gives way to the standard.
  var FONT_KEY = /^f:[^"\\;:<>{}()\/]{1,60}$/, devCtx = null, devList = null, devAll = false, devNo = false;
  var DEV_COMMON = ["Aptos", "Aptos Display", "Arial", "Arial Black", "Arial Narrow", "Avenir", "Avenir Next", "Bahnschrift", "Baskerville", "Book Antiqua", "Bookman Old Style",
    "Calibri", "Calibri Light", "Cambria", "Candara", "Cantarell", "Caladea", "Carlito", "Century Gothic", "Charter", "Cochin", "Comic Sans MS", "Consolas", "Constantia", "Copperplate",
    "Corbel", "Courier New", "DejaVu Sans", "DejaVu Sans Mono", "DejaVu Serif", "Didot", "Ebrima", "Fira Sans", "Franklin Gothic Medium", "Futura", "Gabriola", "Gadugi", "Garamond",
    "Geneva", "Georgia", "Gill Sans", "Gill Sans MT", "Helvetica", "Helvetica Neue", "Hoefler Text", "Impact", "Inter", "Lato", "Liberation Mono", "Liberation Sans", "Liberation Serif",
    "Lucida Console", "Lucida Grande", "Lucida Sans Unicode", "Menlo", "Microsoft Sans Serif", "Monaco", "Montserrat", "Nimbus Sans", "Noto Sans", "Noto Serif", "Open Sans", "Optima",
    "Palatino", "Palatino Linotype", "Roboto", "Roboto Slab", "Rockwell", "Segoe Print", "Segoe Script", "Segoe UI", "SF Pro Display", "SF Pro Text", "Sitka Text", "Source Sans 3",
    "Source Sans Pro", "Sylfaen", "Tahoma", "Times New Roman", "Trebuchet MS", "Ubuntu", "Verdana"];
  function devHas(fam) {                                             // whether this device draws text in that font
    try { devCtx = devCtx || document.createElement("canvas").getContext("2d"); } catch (e) { devCtx = null; } if (!devCtx) return false;
    var t = "mmmmmmmmmmlliWW@#0wQ", q = '"' + String(fam).replace(/["\\]/g, "") + '"';
    return ["monospace", "serif", "sans-serif"].some(function (b) { devCtx.font = "72px " + b; var w0 = devCtx.measureText(t).width; devCtx.font = "72px " + q + ", " + b; return Math.abs(devCtx.measureText(t).width - w0) > 0.01; });
  }
  function carriedFams() {                                           // the families the page carries (its own @font-face)
    var out = []; try { document.fonts.forEach(function (f) { var n = String(f.family || "").replace(/^["']|["']$/g, "").trim(); if (n && !/[\\;<>{}]/.test(n) && out.indexOf(n) < 0) out.push(n); }); } catch (e) {}
    return out.sort(function (a, b) { return a.toLowerCase() < b.toLowerCase() ? -1 : 1; });
  }
  function stackOf(k) {
    if (FONT_KEY.test(k || "")) return '"' + k.slice(2) + '", ' + REST;
    var f = FONTS.filter(function (x) { return x[0] === k; })[0]; return f ? f[2] : "";
  }
  try { var kept = JSON.parse(localStorage.getItem("portal-prefs") || "null"); if (kept) {
    if (typeof kept.font === "string" && FONT_KEY.test(kept.font) && (carriedFams().indexOf(kept.font.slice(2)) >= 0 || devHas(kept.font.slice(2)))) prefs.font = kept.font; if (SIZES.indexOf(kept.size) >= 0) prefs.size = kept.size; if (typeof kept.accent === "string" && /^#[0-9A-Fa-f]{6}$/.test(kept.accent)) prefs.accent = kept.accent.toUpperCase(); if (SLIDE.indexOf(kept.slide) >= 0) prefs.slide = kept.slide; if (FONTS.some(function (f) { return f[0] === kept.font; })) prefs.font = kept.font; if (WEIGHTS.some(function (w) { return w[0] === kept.weight; })) prefs.weight = kept.weight; } } catch (e) {}
  // what a reader chose of the quick bar at the cells (step PV5; templates/quickbar.js says what it holds): this device's alone, read and written here; `off`: it is switched off
  PORTAL.quickKept = function (v) { var o = null; try { if (v) localStorage.setItem("portal.quick", JSON.stringify(v)); o = JSON.parse(localStorage.getItem("portal.quick") || "null"); } catch (e) {} return o && typeof o === "object" && !Array.isArray(o) ? o : v || {}; };
  PORTAL.quickOn = function (on) { var o = PORTAL.quickKept(); if (on == null) return !o.off; if (on) delete o.off; else o.off = 1; PORTAL.quickKept(o); document.dispatchEvent(new CustomEvent("portal.quick")); return on; };
  function fontStack() { return stackOf(prefs.font); }
  // ---- the theme chosen in Settings dresses the app (observation 464 b; the owner: "the band color, title font, and reading font are what
  // get applied across the application. The user can always change in settings"). What the default theme gives is PORTAL.brand.dress (its
  // Basics' Brand colour and two fonts, only once a theme was chosen in Settings; null: Madav's). A colour or a font chosen here by hand
  // wins and is this browser's (`accent`, `font` in "portal-prefs"), until a theme is chosen again (`appChosen`) or the row's own first
  // entry gives the theme back ("As the theme", "The theme's fonts"). The app's grounds, logo, text size and weight are never a theme's.
  function dressOf() { var B = PORTAL.brand; return B && B.on && B.dress ? B.dress() : null; }
  function faceOf(name, hf) { var h = [famOf(hf) ? '"' + famOf(hf) + '"' : "", hf && typeof hf === "object" && hf.fallback || ""].filter(Boolean).join(", "); return name ? '"' + name + '", ' + (h || REST) : ""; }
  // the two fonts the app wears: one chosen here for titles and text alike (as before), else the theme's Title font for headings and
  // names and its Reading font for everything else ("" where the house's own stands)
  function fontsNow() {
    var f = fontStack(), d = f || prefs.font !== "default" ? null : dressOf();
    return f ? { title: f, read: f } : d ? { title: faceOf(d.heading, THF.title), read: faceOf(d.body, THF.reading) } : { title: "", read: "" };
  }
  // Segoe UI is drawn lighter than Poppins at the same weight, so with Segoe UI every weight goes one step up (the owner:
  // "proportionally increase the weight"): normal text 400 -> 500, 600 -> 700, 650 -> 750, 700 -> 800. The steps are read
  // from each stylesheet's own rules, so a rule added later is covered without anyone listing it. Windows 11's Segoe UI has
  // every weight; an older Segoe UI has only regular, semibold and bold, and shows the nearest of those.
  var heavier = {};
  function bump(sheetId, seg, step) {
    var key = sheetId + "|" + (seg ? 1 : 0) + "|" + step; if (key in heavier) return heavier[key];
    var out = "", rung = function (w) { if (!step) return w; var i = w < 350 ? 0 : w < 550 ? 1 : w < 680 ? 2 : 3; return LADDER[Math.max(0, Math.min(3, i + step))]; };
    try {
      var sh = new CSSStyleSheet(); sh.replaceSync(document.getElementById(sheetId).textContent);
      var root = getComputedStyle(doc), stepOf = function (w) { var m = /^var\((--fw-\d+)\)$/.exec(w || ""), v = m ? root.getPropertyValue(m[1]).trim() : ""; return /^\d+$/.test(v) ? v : w; };      // a weight is a step of the theme
      var up = function (w) { w = stepOf(w); var n = w === "normal" ? 400 : w === "bold" ? 700 : /^\d+$/.test(w) ? +w : null; return n == null ? null : rung(seg ? Math.min(900, n + 100) : n); };
      var walk = function (rules) {
        var t = "";
        Array.prototype.forEach.call(rules, function (r) {
          if (r.type === 1) { var w = up(r.style.fontWeight); if (w) t += r.selectorText + "{font-weight:" + w + "}"; }
          else if (r.type === 4 && r.cssRules) { var inner = walk(r.cssRules); if (inner) t += "@media " + r.conditionText + "{" + inner + "}"; }
        });
        return t;
      };
      out = ":host{font-weight:" + up("normal") + "}" + walk(sh.cssRules);
    } catch (e) { out = ":host{font-weight:" + rung(seg ? 500 : 400) + "}"; }
    return (heavier[key] = out);
  }
  // Text size changes the text alone (the owner: "size increase in settings increases the entire page, not the fonts
  // proportionally"): tiles, spacing and the page's width stay as they are. Every font size a stylesheet gives is written
  // once more, times --fs; the sizes are read from each stylesheet's own rules, so a rule added later is covered. A page has
  // one size (Settings), a slide another (A- and A+ in the slide's bar): a slide is still fitted to its frame, with larger
  // text in the same tiles. The presentation program picture takes the slide's size, so the file shows what was presented.
  var larger = {};
  function sized(sheetId) {
    if (sheetId in larger) return larger[sheetId];
    var out = "";
    try {
      var sh = new CSSStyleSheet(); sh.replaceSync(document.getElementById(sheetId).textContent);
      var walk = function (rules) {
        var t = "";
        Array.prototype.forEach.call(rules, function (r) {
          if (r.type === 1) {
            var st = r.style, v = st.fontSize;
            if (st.fill || st.textAnchor) return;                     // a text inside a drawing (the wheel, the map): the drawing keeps its proportions
            // columns of a fixed width hold text too (a label column, a column of ticks with a note under each): they widen with it
            var cols = st.gridTemplateColumns;
            if (cols && /\dpx/.test(cols)) t += r.selectorText + "{grid-template-columns:" + cols.replace(/([\d.]+)px/g, "calc($1px * var(--fs,1))") + (st.getPropertyPriority("grid-template-columns") ? "!important" : "") + "}";
            // a box of a fixed size around a text that has its own rule (the ring round a percentage) says so itself: --grow:1
            if (st.getPropertyValue("--grow")) {
              var g = "";
              ["width", "height", "min-width", "min-height"].forEach(function (q) { var m = /^([\d.]+)px$/.exec(st.getPropertyValue(q) || ""); if (m) g += q + ":calc(" + m[1] + "px * var(--fs,1));"; });
              if (g) t += r.selectorText + "{" + g + "}";
            }
            if (v && /px|var\(|clamp\(|calc\(|rem|pt/.test(v) && !/%|em\b(?<!rem)/.test(v)) {
              var d = "font-size:calc(" + v + " * var(--fs,1))" + (st.getPropertyPriority("font-size") ? "!important" : "");
              // the small box that holds the text grows with it (a numbered circle, a button, a filter's field), so the text stays
              // in the middle of its box (the owner: "the numbers and the circles are misaligned... proportionally everything has to align")
              [["width", "width"], ["height", "height"], ["minWidth", "min-width"], ["minHeight", "min-height"]].forEach(function (q) {
                var m = /^([\d.]+)px$/.exec(st[q[0]] || ""); if (m && +m[1] > 0 && +m[1] <= 60) d += ";" + q[1] + ":calc(" + m[1] + "px * var(--fs,1))" + (st.getPropertyPriority(q[1]) ? "!important" : "");
              });
              t += r.selectorText + "{" + d + "}";
            }
          }
          else if (r.cssRules && r.conditionText != null) { var inner = walk(r.cssRules); if (inner) t += (r.type === 4 ? "@media " : r.constructor.name === "CSSContainerRule" ? "@container " : "@supports ") + r.conditionText + "{" + inner + "}"; }
        });
        return t;
      };
      out = walk(sh.cssRules);
    } catch (e) { out = ""; }
    return (larger[sheetId] = out);
  }
  function prefCss(forPicture, view) {                                    // goes last in every view's shadow root; the slide picture takes the font and the slide's text size
    var F = fontsNow(), fc = (F.read ? "--font:" + F.read + ";--font-read:" + F.read + ";" : "") + (F.title ? "--font-title:" + F.title : ""), css = fc ? ":host,:host([data-look]){" + fc + "}" : "";
    if ((prefs.font === "segoe" || prefs.weight) && view && VIEWS[view]) css += bump(VIEWS[view], prefs.font === "segoe", prefs.weight);
    if (SET) css += ".back,.st-top,.st-tabs,.st-foot{display:none!important}";      // links that lead to pages this file does not hold
    if ((prefs.size !== 100 || prefs.slide !== 100) && view && VIEWS[view]) {
      css += sized(VIEWS[view]);
      css += forPicture ? ":host{--fs:" + prefs.slide / 100 + "}" : ":host{--fs:" + prefs.size / 100 + "}:host([data-present]),:host([data-export]){--fs:" + prefs.slide / 100 + "}";
    }
    return css;
  }
  function applyPrefs() {
    Object.keys(hosts).forEach(function (v) { PORTAL.sheets.put(hosts[v].shadowRoot, "prefs", prefCss(false, v)); });      // the shared sheets (plan step PF7)
    var F = fontsNow(); ["--font", "--font-read", "--font-title", "--font-tool"].forEach(function (k) { var f = k === "--font-title" ? F.title : F.read; if (f) doc.style.setProperty(k, f); else doc.style.removeProperty(k); });
    var kept = true; try { localStorage.setItem("portal-prefs", JSON.stringify(prefs)); } catch (e) { kept = false; }
    var a = prefs.accent || ""; if (accSaved !== undefined && a !== accSaved) { accSaved = a; accDb({ v: a }).then(null, function () { if (!kept && a) accentNote(); }); }
    window.dispatchEvent(new Event("resize"));                      // views that size themselves by script measure again
  }
  PORTAL.shell.prefCss = prefCss;
  // the app laid again in the colour and the two fonts in force (a theme chosen, its Basics changed); and a theme chosen in Settings:
  // what was set by hand in this browser gives way to it ("a value set by hand stays until a theme is chosen again")
  function appWear() { if (PORTAL.brand && PORTAL.brand.on) accentUse(prefs.accent || "", false); applyPrefs(); if (panel) drawPanel(); }
  function appChosen() { delete prefs.accent; if (prefs.font !== "default") prefs.font = "default"; appWear(); }
  // the slide's own text size: `by` is one step down (-1) or up (1); the answer says what is shown and whether a step is left
  PORTAL.shell.slideSize = function (by) {
    var i = SLIDE.indexOf(prefs.slide); if (by) { i = Math.max(0, Math.min(SLIDE.length - 1, i + by)); if (SLIDE[i] !== prefs.slide) { prefs.slide = SLIDE[i]; applyPrefs(); } }
    return { size: prefs.slide, less: i > 0, more: i < SLIDE.length - 1 };
  };
  PORTAL.shell.saveHtml = function (ids, meta) {                // from the Download window: a presentation of the chosen pages, with what goes on its cover
    var name = (meta && meta.title ? meta.title : PORTAL.company.productShort + " presentation").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || PORTAL.company.productShort + "-presentation";
    return Promise.resolve(pgFirst(function () { return offer(name + ".html", portalHtml(ids, meta || {}), "text/html"); }));      // once the rows its charts read are in
  };
  // the font the page carries is read in at once, and everything that measured text before it arrived measures again
  var FAMS = [famOf(THF.reading), famOf(THF.title), TH.slide].filter(function (f, i, a) { return f && a.indexOf(f) === i; });      // the theme's fonts and the slides' own
  var fontsIn = document.fonts && document.fonts.load ? Promise.all(FAMS.map(function (f) { return Promise.all([300, 400, 600, 700].map(function (w) { return document.fonts.load(w + ' 16px "' + f.replace(/["\\]/g, "") + '"').then(null, function () {}); })); })) : Promise.resolve();
  // Install as an app: the browser says when it can (the page is served from a web address and is not installed yet); the
  // Settings panel then offers it. On an iPhone or iPad the browser has no such offer: the panel says how it is done there.
  var installAsk = null, appName = (document.querySelector('meta[name="application-name"]') || {}).content || "";
  function paintInstall() { installBtn.hidden = !(appName && !standalone && (installAsk || (ios && location.protocol === "https:"))); }
  function install() { if (installAsk) { var a = installAsk; installAsk = null; a.prompt(); paintInstall(); } else if (ios) say("In Safari: tap Share, then \"Add to Home Screen\"."); }
  installBtn.addEventListener("click", install);
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); installAsk = e; paintInstall(); if (panel) drawPanel(); });
  window.addEventListener("appinstalled", function () { installAsk = null; paintInstall(); say(appName + " is installed"); if (panel) drawPanel(); });
  var standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
  var ios = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  paintInstall();
  var panel = null, panelM = null;                                   // Settings' panel, and it as the one menu holds it (PORTAL.menu)
  // a window a row of Settings opens has a Back to Settings (observation 431, CS1: `PORTAL.win.from`, the one way back of a window
  // opened from a window): said just before the row shuts Settings and opens it
  function fromSet() { if (PORTAL.win && PORTAL.win.from) PORTAL.win.from(function () { if (!panel) gear.click(); }); }
  function closePanel() { if (panelM) panelM.shut(); }
  // Earlier months (the owner chose "scheduled snapshot"): the job that refreshes the data keeps the portal as it stands under
  // its latest month (engine/snapshot.py -> snapshots/<month>.html beside the page). The list is read from the web address
  // only; a snapshot is a file of its own, opened in the same tab, and its bar leads back to the portal of today.
  var snaps = [], SNAP = document.documentElement.getAttribute("data-snapshot");
  if (!SNAP && !HOSTED && !document.documentElement.hasAttribute("data-file") && /^https?:$/.test(location.protocol) && window.fetch) {
    try { fetch("snapshots/index.json", { credentials: "same-origin" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
      if (d && Array.isArray(d.snapshots)) snaps = d.snapshots.filter(function (x) { return x && /^\d{4}-\d{2}\.html$/.test(x.file) && typeof x.label === "string"; });
      if (panel) drawPanel();
    }).catch(function () {}); } catch (e) {}
  }
  if (SNAP) {
    var snapLink = el("a", { class: "snap", id: "portal-snap", href: "../", title: "Leave this snapshot for the portal as it is today" }, [el("b", { text: "Snapshot · " + SNAP }), el("span", { text: "Back to today" })]);
    var navEl = document.querySelector(".bar nav"); if (navEl && navEl.parentNode) navEl.parentNode.insertBefore(snapLink, navEl.nextSibling);
  }
  // ---- Settings > App colour (round step R1; the owner, 11 December 2026: "Lets add Band Color in Setting which is applicable
  // across application"; chosen "One colour, shades follow"): one circle that opens the app's one Colours window; the shades for
  // titles and figures, small coloured text and the dark ground follow by the contrast rules (PORTAL.brand.colours); a button
  // named after the product gives the build's colour back. Kept with the reader's settings (`accent` in "portal-prefs"). It is
  // the app's colour on every page that is no slide; a design theme's colours never act on the app: they dress its slides, its band and
  // the dashboards that wear it (brand.js, canvas.js `worn`; observation 430, step DT3).
  // While a colour is tried it shows on the shell at once; chosen (OK), every page that is open is written again in it.
  function accentUse(hex, live) {
    var B = PORTAL.brand, TK = PORTAL.canvas.tokens(live ? B.colours({ brand: hex }) : null).split(";").map(function (d) { return d.slice(0, d.indexOf(":")); });
    if (live && String(hex).toUpperCase() === PORTAL.company.colours.brand) { TK.forEach(function (k) { if (k) doc.style.removeProperty(k); }); return; }      // the colour in force again (Cancel): the page's own tokens
    if (live) { PORTAL.canvas.tokens(B.colours({ brand: hex })).split(";").forEach(function (d) { var at = d.indexOf(":"); doc.style.setProperty(d.slice(0, at), d.slice(at + 1)); }); return; }      // tried: the shell alone, at once
    TK.forEach(function (k) { if (k) doc.style.removeProperty(k); });
    var c = B.app(hex); if (!c) return;
    if (!live) Object.keys(hosts).forEach(function (v) { var r = hosts[v].shadowRoot, t = PORTAL.sheets.get(r, "view"); if (t != null) PORTAL.sheets.put(r, "view", B.tokens(t, c)); });      // one sheet a text, shared (plan step PF7)
    try { document.dispatchEvent(new Event("portal.accent")); } catch (e) {}
  }
  // the Brand colour kept a second time, in the browser's database (observation 438: "It reverts back to the default color"): when the
  // small store is full, `portal-prefs` is not written and the colour was lost at the next opening. `portal.prefs` keeps `accent` too,
  // read back as the page starts when the small store holds none; when neither keeps it, a note at the foot of the page says so.
  var ACC_DB = "portal.prefs", accSaved = prefs.accent || "";
  function accDb(put) {
    return PORTAL.dbOpen(ACC_DB, ["prefs"]).then(function (o) {
      return new Promise(function (ok, no) {
        var d = o.d, t = d.transaction("prefs", put ? "readwrite" : "readonly"), st = t.objectStore("prefs"), r = put ? st.put(put.v, "accent") : st.get("accent");
        t.oncomplete = function () { d.close(); ok(r.result); }; t.onerror = t.onabort = function () { d.close(); no(t.error); };
      });
    });
  }
  function accentNote() {
    PORTAL.said.corner({ id: "acc-note", title: "Your colour could not be kept", line: "This browser's storage is full. The colour shows until the app is closed.", acts: [tb("Close", "", function () { PORTAL.said.cornerOff("acc-note"); })] });
  }
  // what a press outside a window kept (observation 457, "Keep and close"): the message at the foot (step EN9), with its Undo where the
  // place has none of its own on the screen; keptNote(undo, gone): `undo()` takes it back, `gone()` is told when it went without it;
  // keptNote(null) takes it away
  var keptN = 0;
  function keptNote(undo, gone) {
    if (!undo) { if (keptN) PORTAL.said.hush(keptN); keptN = 0; return; }
    keptN = PORTAL.said.say("Your change is kept", { as: "kept", undo: undo, gone: gone });
  }
  PORTAL.shell.kept = keptNote;
  if (PORTAL.brand && PORTAL.brand.on && !prefs.accent) accDb(null).then(function (v) {
    if (typeof v === "string" && /^#[0-9A-F]{6}$/.test(v) && !prefs.accent) { prefs.accent = accSaved = v; accentUse(v, false); }
  }, function () {});
  // Settings > Brand colour (step N5; renamed from App colour by the owner, observation 77; a colour is the default and Pick a colour,
  // observation 82): the default is the build's colour, named after the product ("Madav"); Pick a colour opens the app's one Colours
  // window. The value and what it does are unchanged: `accent` in "portal-prefs", accentUse.
  function accentRow() {
    var B = PORTAL.brand, name = (B.built() || {}).productShort || "", std = function () { return ((B.built() || {}).colours || {}).brand || PORTAL.company.colours.brand; };
    // the row's first choice: the build's colour under the product's name; while a theme dresses the app, that theme's Brand colour,
    // "As the theme" (observation 464: "the Brand colour row a small 'As the theme'"); it is lit while the app follows it
    var first = function () { var d = dressOf(); return d ? { hex: d.brand || std(), words: "As the theme", theme: true } : { hex: std(), words: name || "Default" }; };
    var inp = el("input", { type: "color", id: "set-accent", value: PORTAL.company.colours.brand, "aria-label": "Brand colour" });
    inp.addEventListener("input", function () { accentUse(inp.value, true); });
    inp.addEventListener("change", function () {
      var hex = String(inp.value || "").toUpperCase();
      if (hex === String(first().hex).toUpperCase()) delete prefs.accent; else prefs.accent = hex;
      accentUse(prefs.accent || "", false); applyPrefs(); wrote("Brand colour: " + (prefs.accent || (first().theme ? "as the theme" : "the standard"))); if (panel) drawPanel();
    });
    var two = PORTAL.colour.two({ id: "set-colour-c", input: inp, label: "Brand colour", def: first,
      now: function () { return { hex: PORTAL.company.colours.brand }; },
      take: function () { delete prefs.accent; accentUse("", false); applyPrefs(); wrote("Brand colour: " + (first().theme ? "as the theme" : "the standard")); if (panel) drawPanel(); } });
    two.def.id = "set-accent-back"; two.def.toggleAttribute("data-theme", !!first().theme);
    var dw = two.def.querySelector(".cpk-tw");
    if (!first().theme) { two.def.title = (PORTAL.shell.lang ? PORTAL.shell.lang.t("{name}’s own").replace("{name}", name) : name + "’s own") + ": " + std(); if (dw) dw.setAttribute("translate", "no"); }
    else two.def.title = (PORTAL.shell.lang ? PORTAL.shell.lang.t("As the theme") : "As the theme") + ": " + first().hex;
    var pw = two.pick.querySelector(".cpk-tw"); if (pw) pw.textContent = "Pick…";      // a short word at the one width, in every language (its hover says "Pick a colour")
    return two.el;
  }
  // a short list of the portal's own for a Settings row (Language, Earlier months): the chosen one ticked, the keys of a list, never a
  // plain <select>; `o` = { id, label, now, items: [{ k, name, lang?, href?, title? }], pick(k) }
  function setDrop(o) {
    var wrap = el("div", { class: "set-fontw set-ddw" }), cur = o.items.filter(function (x) { return x.k === o.now; })[0] || o.items[0] || { name: "" };
    var b = el("button", { type: "button", class: "set-fontb set-dd", id: o.id, "aria-haspopup": "listbox", "aria-expanded": "false", "aria-label": o.label + ": " + cur.name, title: o.label },
      [el("span", { class: "set-fontn", text: cur.name })]);
    if (cur.lang) b.firstChild.setAttribute("translate", "no");
    b.insertAdjacentHTML("beforeend", '<svg class="set-fontc" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>');
    function open() {
      PORTAL.menu.open({ by: b, host: wrap, side: "end", wide: true, cls: "set-fontl set-ddl", id: o.id + "-list", role: "listbox", label: o.label, line: "set-fo", shut: function () { b.classList.remove("open"); },
        rows: o.items.map(function (x) { return { role: "option", on: x.k === o.now, t: x.name, own: !!x.lang, href: x.href, title: x.href ? x.title || x.name : "", at: x.href ? {} : { "data-k": x.k, "data-lang": x.lang, lang: x.lang }, fn: x.href ? null : function () { o.pick(x.k); } }; }) });
      b.classList.toggle("open", !!PORTAL.menu.of(b));
    }
    b.addEventListener("click", open);
    b.addEventListener("keydown", function (e) { if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !PORTAL.menu.of(b)) { e.preventDefault(); open(); } });
    wrap.appendChild(b);
    return wrap;
  }
  // Settings, compact (step N5; the owner's observation 77 and the mock's section 7, "thats good"): one house panel, one line per
  // setting (a small icon, its name, its control on the right), every control one width and one height in the house corners, in one
  // column; a hint on hover only. No Mode row (the top bar has the switch) and no band switch (the band's own pencil has it until N8).
  var SET_IC = {
    size: ["M4 18 9 6l5 12", "M6 14h6", "M15 18l3-7 3 7"], weight: ["M7 4h6a4 4 0 0 1 0 8H7z", "M7 12h7a4 4 0 0 1 0 8H7z"], font: ["M5 20 11 4h2l6 16", "M8 13h8"],
    colour: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M12 3a9 9 0 0 0 0 18"], lang: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M3 12h18", "M12 3c3 3 3 15 0 18", "M12 3c-3 3-3 15 0 18"],
    theme: ["M3 4h18v12H3z", "M12 16v4", "M8 20h8"], backup: ["M12 3v12", "M7 10l5 5 5-5", "M5 21h14"], orig: ["M4 12a8 8 0 1 0 3-6.2", "M4 4v4h4"],
    help: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7", "M12 17h.01"], who: ["M12 12a4 4 0 1 0 0-8a4 4 0 1 0 0 8z", "M4 21a8 8 0 0 1 16 0"],
    site: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M3 12h18", "M12 3a14 14 0 0 1 0 18", "M12 3a14 14 0 0 0 0 18"],
    admin: ["M4 7h9", "M17 7h3", "M15 5a2 2 0 1 0 0 4a2 2 0 1 0 0-4z", "M4 17h3", "M11 17h9", "M9 15a2 2 0 1 0 0 4a2 2 0 1 0 0-4z"],
    trail: ["M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18z", "M12 7v5l3 2"], drive: ["M7 18a5 5 0 0 1-.6-10A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z", "M12 11v5", "M9.5 13.5 12 11l2.5 2.5"], snaps: ["M4 5h16v15H4z", "M4 10h16", "M9 3v4", "M15 3v4"]
  };
  function setRow(id, ic, name, hint, ctl) {
    var l = el("span", { class: "set-l", text: name }), i = icon(SET_IC[ic] || []); i.classList.add("set-i");
    var r = el("div", { class: "set-r", id: id || null }, [i, l, el("div", { class: "set-c" }, [ctl])]);
    if (hint) l.title = hint;
    return r;
  }
  function drawPanel() {
    var i = SIZES.indexOf(prefs.size);
    function btn(label, title, off, fn) { var b = el("button", { type: "button", class: "tb", title: title }, [el("span", { text: label })]); b.disabled = off; b.addEventListener("click", function () { fn(); applyPrefs(); if (panel) drawPanel(); }); return b; }
    function act(label, title, off, fn) { var b = el("button", { type: "button", class: "tb", title: title }, [el("span", { text: label })]); b.disabled = off; b.addEventListener("click", function (e) { fromSet(); fn.call(this, e); }); return b; }
    function grp(kids) { kids = kids.filter(Boolean); kids.forEach(function (k) { if (k.tagName === "BUTTON") { k.classList.remove("tb"); k.classList.add("seg-b"); } }); return el("div", { class: "seg set-size grp" }, kids); }      // a step control and a pair of buttons are the house's one rail (observation 392)
    var wi = WEIGHTS.map(function (w) { return w[0]; }).indexOf(prefs.weight);
    var kids = [el("div", { class: "set-hd hd" }, [el("span", { class: "set-ht cd-n", text: "Settings" }), el("small", { text: "This browser" })]),
      setRow("set-trow", "size", "Text size", "A slide has its own text size, in its bar.", grp([
        btn("A−", "Smaller", i <= 0, function () { prefs.size = SIZES[i - 1]; }), el("output", { id: "set-size", text: prefs.size + "%" }), btn("A+", "Larger", i >= SIZES.length - 1, function () { prefs.size = SIZES[i + 1]; })])),
      setRow("set-wrow", "weight", "Text weight", "", grp([
        btn("B−", "Lighter", wi <= 0, function () { prefs.weight = WEIGHTS[wi - 1][0]; }), el("output", { id: "set-weight", class: "wide", text: WEIGHTS[wi][1] }), btn("B+", "Heavier", wi >= WEIGHTS.length - 1, function () { prefs.weight = WEIGHTS[wi + 1][0]; })])),
      setRow("set-frow", "font", "Font", "The fonts of the application: the Title font and the Reading font of the theme chosen in Design themes, until a font is chosen here for both.", fontPick())];
    if (PORTAL.brand && PORTAL.brand.on) kids.push(setRow("set-colour", "colour", "Brand colour", "The colour of the application: the Brand colour of the theme chosen in Design themes, until a colour is picked here.", accentRow()));
    if (!FILE && PORTAL.shell.lang) kids.push(setRow("set-lrow", "lang", "Language", "The portal's own words: the bar, the windows, filters, measures and months. Names from the data and texts written on a page stay as they are.",
      setDrop({ id: "set-lang", label: "Language", now: PORTAL.shell.lang.now(), items: PORTAL.shell.lang.list.map(function (l) { return { k: l[0], name: l[1], lang: l[0] }; }),
        pick: function (k) { var l = PORTAL.shell.lang.list.filter(function (x) { return x[0] === k; })[0]; PORTAL.shell.lang.set(k); if (l) wrote("Language: " + l[1]); drawPanel(); var x = document.getElementById("set-lang"); if (x) x.focus();
          if (k !== "en" && PORTAL.late.due("shell-words")) PORTAL.late.of("shell-words").then(function () { if (!panel) return; var at = document.activeElement && panel.contains(document.activeElement) ? document.activeElement.id : ""; drawPanel(); var y = at && document.getElementById(at); if (y) y.focus(); }); } })));
    if (CO && !viewer()) {                                           // the themes, the default chosen; choosing one makes it the default, as the list's star does
      var thd = thDrop({ id: "set-company", side: "end", manage: function () { fromSet(); closePanel(); thOpen(); }, picked: function () {
        var k = thd.key(), nm = thd.name(); if (!k) return;
        thDefault(k).then(function (again) { if (again) { closePanel(); location.reload(); } else { say("Default design theme: " + nm); if (panel) drawPanel(); } }, function (e) { say(e && e.message || "Nothing was changed."); if (panel) drawPanel(); });
      } });
      thd.el.classList.add("set-thd");
      kids.push(setRow("set-co", "theme", "Design themes", "The default theme: the slides wear it and the application takes its Brand colour and its two fonts. Manage themes… makes a theme, changes one or removes one.", thd.el));
    }
    if (!FILE && !viewer()) {
      var bk = act("Back up", "Everything kept in this browser, as one file", false, bkSave), rs = act("Restore", "Put a backup back: it replaces what is kept here", false, function () { closePanel(); bkPick(); }); bk.id = "set-backup"; rs.id = "set-restore";
      kids.push(setRow("set-bk", "backup", "Backup", "Your uploads, pages, slides, views, filters and notes as one file, for another laptop or after clearing the browser.", grp([bk, rs])));
    }
    var canInst = appName && !standalone && (installAsk || (ios && location.protocol === "https:"));
    if (PORTAL.shell.help || canInst) {
      // the Help row's one button reads "How to" (step CS1, observation 397: the tour and its button deleted); the row keeps its name
      var hb = PORTAL.shell.help ? act("How to", "What each tool is for and the keyboard shortcuts. Also the ? key.", false, function () { closePanel(); PORTAL.shell.help(); }) : null; if (hb) hb.id = "set-help";
      var inst = canInst ? act("Install", installAsk ? "Install " + appName + " on this device: it opens in its own window, from your desktop or home screen." : "In Safari: Share, then \"Add to Home Screen\".", false, install) : null; if (inst) inst.id = "app-install";
      kids.push(setRow("set-hrow", "help", "Help", "", grp([hb, inst])));
    }
    if (admCan()) {                                                  // Admin Control (plan step OL0): one more topic, after Help (the first nine rows keep step N5's order); its window is the core engine's switches
      var adb = act("Open", "Choose where each capability can be used: on dashboards, on slides", false, function () { closePanel(); adminOpen(); }); adb.id = "set-admin-open";
      kids.push(setRow("set-admin", "admin", "Admin Control", "Where each capability can be used: on dashboards and on slides. Turned on, it is there at once, in the same place.", grp([adb])));
    }
    if (siteCan()) {                                                 // the app's own web address (step DM2): after Admin Control, the first nine rows keep step N5's order
      var sib = act("Open", "The app's own web address", false, function () { closePanel(); siteOpen(); }); sib.id = "set-site-open";
      kids.push(setRow("set-site", "site", "Web address", "The app's own web address: where the live code and a chart on a website lead.", grp([sib])));
    }
    if (!FILE && PORTAL.core.allowed("quick", "data")) {               // the quick bar at the cells (step PV5), this device's alone; the right click of a sheet has the same switch
      var qon = PORTAL.quickOn(), qb = act(qon ? "Turn off" : "Turn on", "The small bar over a sheet that is edited", false, function () { PORTAL.quickOn(!qon); drawPanel(); }); qb.id = "set-quick-on";
      kids.push(setRow("set-quick", "admin", "Quick bar", qon ? "It opens in the middle while a sheet is edited." : "It is off on this device.", grp([qb])));
    }
    if (PORTAL.shell.drive && PORTAL.shell.drive.keep) PORTAL.shell.drive.keep.row(setRow, grp).forEach(function (x) { kids.push(x); });      // Keep my work in my drive (step DS1)
    if (RO.on && !FILE) kids.push(setRow("set-who", "who", viewer() ? "Viewer" : "Editor", viewer() ? "You can read, filter, search and download." : "You can also upload, edit and arrange.",
      el("output", { class: "set-ro", translate: "no", text: who.known ? who.name : "—", title: who.known ? "Signed in as " + who.name : "" })));
    if (!FILE && !HOSTED) {
      var trailX = function (t) {                                    // the cross of a line: it goes, the next older one comes up (step FX2)
        var x = el("button", { type: "button", class: "tr-x", title: "Remove this line", "aria-label": "Remove this line" }, [icon(["M6 6l12 12", "M18 6L6 18"])]);
        x.addEventListener("click", function () { var i = trails.indexOf(t); trailDrop(t); drawPanel(); var l = panel.querySelectorAll(".tr-x"), n = l[Math.min(i, l.length - 1)] || document.getElementById("set-help"); if (n && n.focus) n.focus(); });
        return x;
      };
      var trs = trails.slice(0, 6).map(function (t) { return el("li", {}, [el("span", { text: t.what }), el("small", { text: trailPage(t.page) + " · " + t.at.slice(0, 16).replace("T", " ") }), shared.on ? null : trailX(t)].filter(Boolean)); });
      var trx = act("Excel", "Everything kept here, as Excel", !trails.length, trailXlsx); trx.id = "set-trail-xlsx";
      var ul = trs.length ? el("ul", { class: "set-trail" }, trs) : null; if (ul) ul.hidden = !setTrailOpen;
      var tsh = act(trails.length ? "Recent" : "None yet", trails.length ? "The last " + trails.length + " changes made here with the app's tools" : "Nothing has been changed here yet", !trs.length, function () { setTrailOpen = !setTrailOpen; if (ul) ul.hidden = !setTrailOpen; tsh.setAttribute("aria-expanded", String(setTrailOpen)); }); tsh.id = "set-trail-show"; tsh.setAttribute("aria-expanded", String(setTrailOpen));
      var trow = setRow("set-trail", "trail", "Activity", shared.on ? "Activity, shared by everyone who signs in" : "Activity in this browser", grp([tsh, trx]));
      kids.push(trow); if (ul) kids.push(ul);
    }
    if (snaps.length) kids.push(setRow("set-snaps", "snaps", "Earlier months", "The portal as it stood when each month was the latest",
      setDrop({ id: "set-snap", label: "Earlier months", now: "", items: [{ k: "", name: "Choose a month" }].concat(snaps.slice().reverse().map(function (x) { return { k: x.file, name: x.label, href: "snapshots/" + x.file, title: "The portal as it stood in " + x.label }; })), pick: function () {} })));
    var reset = act("Reset all", "Back to the standard size, weight, font and brand colour", prefs.size === 100 && (prefs.font === "default" || (prefs.font === "house" && !dressOf())) && !prefs.weight && !prefs.accent, function () {
      var had = !!prefs.accent; prefs = { size: 100, font: "default", slide: prefs.slide, weight: 0 }; if (had) accentUse("", false); applyPrefs(); wrote("Settings: back to the standard"); if (panel) drawPanel(); });
    reset.id = "set-reset";
    kids.push(el("div", { class: "set-ft" }, [el("small", { text: "Kept in this browser" }), grp([reset])]));
    panel.textContent = ""; kids.forEach(function (k) { panel.appendChild(k); });
    if (panelM) panelM.sit();
  }
  var setTrailOpen = false;
  // ---- Settings > Web address (step DM2; FR-G's "a company setting for the app's own address"; the foot of a downloaded page left it for a
  // design theme's section Downloaded file, step TH-F, observation 473): one window of the house, its row by the panel's one builder
  // (name left, controls right). What is set is a value, kept by PORTAL.brand.site (`portal.site`, cleaned by its one rule) and shared
  // with the company's settings; Save keeps it, Cancel and Escape leave everything as it was, "As the build has it" fills the build's
  // value in (kept on Save). Editors only; not in a file.
  function siteCan() { return !!(PORTAL.brand && PORTAL.brand.on && PORTAL.brand.site && PORTAL.late.comes("shell-panel")) && !document.documentElement.hasAttribute("data-file") && !viewer(); }
  function siteOpen() { PORTAL.late.ask("shell-panel", siteOpen0); }
  function siteOpen0() {
    if (!siteCan()) return;
    var B = PORTAL.brand.site, built = B.built();
    var old = document.querySelector(".st-card"); if (old && old.parentNode) old.parentNode.remove();
    var st = { address: B.now().address }, st0 = st.address, box = el("div", { class: "st-box", id: "st-box" }), host = el("div", { class: "st-pane", id: "st-pane" }), said = el("p", { class: "st-said", id: "st-said", role: "status", "aria-live": "polite" }), pane = null;
    function T(t) { return PORTAL.shell.lang ? PORTAL.shell.lang.t(t) : t; }
    function bad() {                                                  // what the one rule would refuse, said before anything is kept
      return st.address.trim() && !B.address(st.address) ? "The web address starts with https:// and has no ? or #." : "";
    }
    function sayNow() { var b = bad(); said.textContent = T(b || ""); said.classList.toggle("bad", !!b); said.hidden = !b; }
    var ctx = {
      get: function (k) { return st[k]; },
      set: function (k, v, o) { st[k] = v; if (!(o && o.live) && pane) pane.paint(); sayNow(); }
    };
    function draw() {
      var secs = [
        { id: "st-web", title: "The app's web address", summary: false, note: "Where the code on a printed page, a PDF and a presentation file leads, and the address a chart put on a website is built on. Empty: the address the app is opened at.",
          rows: [{ ctl: "text", key: "address", label: "Web address", id: "st-address", max: 300, place: built.address || "https://…" }] }];
      host.textContent = ""; pane = PORTAL.panel.build(host, secs, ctx, { kind: "site" }); requestAnimationFrame(function () { if (pane && host.isConnected) pane.measure(); });
    }
    function kept() {                                                 // only what differs from the build's value is kept
      var a = st.address.trim(); return a !== built.address ? { address: a } : {};
    }
    var shutIt = null;
    card(T("Web address"), [el("p", { text: T("The app's own web address, for everyone who uses the app.") }), box, said], function (shut) {
      shutIt = shut;
      var bb = tb(T("As the build has it"), "", function () { st = { address: built.address }; draw(); sayNow(); }); bb.id = "st-built";
      var cc = tb(T("Cancel"), "", function () { shutIt(); }); cc.id = "st-cancel";
      var sv = tb(T("Save"), "pz-go", function () {
        var b = bad(); if (b) { sayNow(); return; }
        var done = B.set(kept()); if (!done) { say(T("This browser could not keep it. Nothing was changed.")); return; }
        wrote("Web address changed"); say(T("Saved: the web address is set for the app."));
        if (shared.on && typeof thSend === "function") thSend().then(null, function (e) { say(e && e.message || "The shared store could not be reached."); });
        shutIt();
      }); sv.id = "st-save";
      return [bb, cc, sv];
    }, { id: "st-card", cls: "st-card", full: { key: "site", id: "st-full" }, closed: function () { if (gear) gear.focus(); }, out: function () {
      // a press outside (observation 457, "Keep and close"): what was changed is kept and the note's Undo takes it back; an address the
      // one rule refuses stands again as it was
      var was = B.own() || {};
      if (st.address.trim() && !B.address(st.address)) st.address = st0;
      shutIt(); if (st.address.trim() === st0 || !B.set(kept())) return;
      function send(what) { wrote(what); if (shared.on && typeof thSend === "function") thSend().then(null, function (e) { say(e && e.message || "The shared store could not be reached."); }); }
      send("Web address changed"); keptNote(function () { B.set(was); send("Web address: the change taken back"); });
    } });
    box.appendChild(host); said.hidden = true;
    draw(); var f0 = document.getElementById("st-address"); if (f0) f0.focus({ preventScroll: true });
  }
  PORTAL.shell.site = { open: siteOpen, can: siteCan };
  // the Font row: a dropdown of the portal's own, each font named in its own face, the chosen one ticked; a search when the list is long
  // "The theme's fonts" (observation 464: "the Font list gets a first entry 'The theme's fonts'") stands first while a theme dresses the
  // app, lit while the app follows it; under it the house's own two as a choice by hand ("Standard"). While no theme dresses the app the
  // list is as it was: "Standard" is nothing chosen
  function fontOwn(k) { return k !== "default" && k !== "house"; }      // a font's own name (never translated), not one of the list's own words
  function fontName(k) { if (FONT_KEY.test(k || "")) return k.slice(2); if (k === "default" && dressOf()) return "The theme's fonts"; var f = FONTS.filter(function (x) { return x[0] === k; })[0]; return f ? f[1] : ""; }
  function fontGroups() {
    var d = dressOf(), theme = FONTS.filter(function (f) { return f[0] !== (d ? "default" : "house"); }).map(function (f) { return { k: f[0], name: f[1], hint: f[3] || "", say: !fontOwn(f[0]) }; }), named = theme.map(function (f) { return f.name.toLowerCase(); }).concat(theme.map(function (f) { return f.hint.toLowerCase(); }));
    var first = d ? [{ k: "default", name: "The theme's fonts", hint: (d.heading || famOf(THF.title)) + " · " + (d.body || famOf(THF.reading)), say: true }] : [];
    carriedFams().forEach(function (n) { if (named.indexOf(n.toLowerCase()) < 0) { named.push(n.toLowerCase()); theme.push({ k: "f:" + n, name: n, hint: "" }); } });
    if (!devList) devList = DEV_COMMON.filter(devHas);
    var dev = devList.filter(function (n) { return named.indexOf(n.toLowerCase()) < 0; }).map(function (n) { return { k: "f:" + n, name: n, hint: "" }; });
    if (FONT_KEY.test(prefs.font) && !theme.concat(dev).some(function (f) { return f.k === prefs.font; })) dev.unshift({ k: prefs.font, name: prefs.font.slice(2), hint: "" });
    return { first: first, theme: theme, dev: dev };
  }
  // Settings' Font row as one dropdown of the portal's own (the owner, 8 December 2026: "Change the fonts option to a dropdown
  // based on what is available in the system laptop"): its id, which font is chosen, what a choice does and its two groups (the
  // theme's fonts and those the page carries, then the fonts this device has).
  PORTAL.shell.fontMenu = function (wrap, b, o) { fontOpen(wrap, b, o); };      // the same list for the format ribbon's font (templates/ribbon.js)
  PORTAL.shell.devFonts = function () { if (!devList) devList = DEV_COMMON.filter(devHas); return devList.slice(); };
  var SET_FONT = {
    id: "set-font", label: "Font", heads: ["The house fonts", "On this device"], now: function () { return prefs.font === "house" && !dressOf() ? "default" : prefs.font; }, name: function (k) { return fontName(k); }, stack: stackOf, groups: fontGroups,
    on: function (k) { return this.now() === k || (!FONTS.some(function (x) { return x[0] === prefs.font; }) && !FONT_KEY.test(prefs.font) && k === "default"); },
    pick: function (k) { prefs.font = k; applyPrefs(); drawPanel(); var x = document.getElementById("set-font"); if (x) x.focus(); }
  };
  function fontPick() {
    var o = SET_FONT;
    var wrap = el("div", { class: "set-fontw" }), now = o.name(o.now()) || o.name("default");
    var b = el("button", { type: "button", class: "set-fontb", id: o.id, "aria-haspopup": "listbox", "aria-expanded": "false", "aria-label": o.label + ": " + now, title: o.label }, [el("span", { class: "set-fontn", translate: fontOwn(o.now()) ? "no" : null, text: now })]);
    b.toggleAttribute("data-theme", o.now() === "default" && !!dressOf());      // the row says whether the app follows the theme or the reader's own choice
    b.insertAdjacentHTML("beforeend", '<svg class="set-fontc" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>');
    var st = o.stack(o.now()); if (st) b.style.fontFamily = st;
    b.addEventListener("click", function () { fontOpen(wrap, b); });
    b.addEventListener("keydown", function (e) { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (!PORTAL.menu.of(b)) fontOpen(wrap, b); } });
    wrap.appendChild(b);
    wrap.repaint = function () { var n = o.name(o.now()) || o.name("default"), s = o.stack(o.now()); b.firstChild.textContent = n; b.setAttribute("aria-label", o.label + ": " + n); b.style.fontFamily = s || ""; };
    return wrap;
  }
  // `o` is a list of the same shape (the format ribbon's font, PORTAL.shell.fontMenu); Settings' own when none is given
  function fontOpen(wrap, b, o) {
    o = o || SET_FONT; var list = PORTAL.menu.box({ cls: "set-fontl", id: o.id + "-list", role: "listbox", label: o.label }), find = el("input", { type: "search", id: o.id + "-find", placeholder: "Find a font", "aria-label": "Find a font" });
    var body = el("div", { class: "set-fontg" }), note = el("small", { class: "set-fontnote", id: o.id + "-note", role: "status" });
    function opt(f) {
      var on = o.on(f.k);
      var x0 = el("button", { type: "button", role: "option", class: "set-fo mn-r" + (on ? " on mn-on" : ""), "aria-selected": String(on), "data-font": f.k, translate: f.say ? null : "no" }, [el("span", { text: f.name })].concat(f.hint ? [el("small", { text: f.hint, translate: "no" })] : []));
      var s0 = o.stack(f.k); if (s0) x0.style.fontFamily = s0;
      x0.addEventListener("click", function () { PORTAL.menu.shut(list); o.pick(f.k); });
      return x0;
    }
    function fill() {
      var g = o.groups(), q = find.value.trim().toLowerCase(), hit = function (f) { return !q || f.name.toLowerCase().indexOf(q) >= 0; };
      body.textContent = "";
      var t = g.theme.filter(hit), d = g.dev.filter(hit);
      (g.first || []).filter(hit).forEach(function (f) { var o1 = opt(f); o1.setAttribute("data-group", "first"); body.appendChild(o1); });      // the list's own first entry, over the groups (observation 464)
      if (t.length) { body.appendChild(el("b", { class: "set-fh mn-h", text: (o.heads || [])[0] || "The theme's fonts" })); t.forEach(function (f) { var o = opt(f); o.setAttribute("data-group", "theme"); body.appendChild(o); }); }
      if (d.length) { body.appendChild(el("b", { class: "set-fh mn-h", text: (o.heads || [])[1] || "On this device" })); d.forEach(function (f) { var o = opt(f); o.setAttribute("data-group", "device"); body.appendChild(o); }); }
      if (!body.firstChild) body.appendChild(el("small", { class: "set-fontnone", text: "No font of that name." }));
      more.hidden = devAll || devNo || typeof window.queryLocalFonts !== "function";
      find.hidden = (g.first || []).length + g.theme.length + g.dev.length <= 8;
    }
    var more = el("button", { type: "button", class: "tb set-fontall", id: o.id + "-all" }, [el("span", { text: "Every font on this device…" })]);
    more.addEventListener("click", function () {
      more.disabled = true; note.textContent = "Reading the fonts of this device…";
      Promise.resolve().then(function () { return window.queryLocalFonts(); }).then(function (fs) {
        var seen = {}, out = [];
        (fs || []).forEach(function (f) { var n = String(f && f.family || "").trim(); if (n && !/["\\;:<>{}()\/]/.test(n) && n.length <= 60 && !seen[n.toLowerCase()]) { seen[n.toLowerCase()] = 1; out.push(n); } });
        if (!out.length) throw new Error("none");
        devList = out.sort(function (a, b2) { return a.toLowerCase() < b2.toLowerCase() ? -1 : 1; }); devAll = true; note.textContent = devList.length + " fonts on this device.";
      }).then(null, function () { devNo = true; note.textContent = "The browser did not give the list of its fonts: the common fonts found on this device are shown."; })
        .then(function () { more.disabled = false; fill(); });
    });
    find.addEventListener("input", fill);
    list.appendChild(find); list.appendChild(body); list.appendChild(more); list.appendChild(note);
    fill(); PORTAL.menu.open({ box: list, by: b, host: wrap, side: "end", wide: true, shut: function () { b.classList.remove("open"); } });
    b.classList.toggle("open", !!PORTAL.menu.of(b));
  }
  gear.addEventListener("click", function (e) {
    e.stopPropagation(); closeMenu();
    if (panel) { closePanel(); return; }
    // the one menu's box, a small card (its rows are its own); on a phone and a tablet its stylesheet says where it stands
    panel = PORTAL.menu.box({ cls: "menu set", role: "dialog", label: "Settings" }); drawPanel();
    panelM = PORTAL.menu.open({ box: panel, by: [gear, barAnchor(gear), document.querySelector('#portal-tabs [data-tab="set"]')], at: function () { return barAnchor(gear); }, side: "end", walk: false, focus: "none", own: true, shut: function () { panel = null; panelM = null; } });
  });
  applyPrefs();

  // ---- download: on a page, that page; on the front page or a section, the portal or chosen pages
  function viewable(id) { var e = editors[ROUTES[id].view]; return !!(PORTAL.late.comes("viewer-src") && e && e.viewer && e.viewer(true)); }
  var menu = null;
  function closeMenu() { if (menu) menu.shut(); }
  save.addEventListener("click", function (e) {
    e.stopPropagation();
    if (menu) { closeMenu(); return; }
    PORTAL.late.ask("shell-panel", saveOpen);      // the Download window and, after it, the panel of its rows come after the shell: pressed before they have, it opens once they stand (steps WL1, EN8)
  });
  function saveOpen() {
    var h = here(), page = isPage(h), t = ROUTES[h].trail, name = page ? t[t.length - 1][1] : "";
    // on the front page or a section, Download opens its own window: HTML or a presentation program, and which pages
    // inside a presentation (one of its slides too) Download offers that presentation alone (step N2, the owner's observation 78); a slide
    // by itself is still downloaded from its own Download menu (the editing screen's Slide panel, PORTAL.shell.slides.download)
    var inDeck = PORTAL.shell.decks && PORTAL.shell.decks.of ? PORTAL.shell.decks.of(h) : null;
    // which rows, in which order: the one table of Present and Download (plan step U9, PORTAL.barplan.offers), so a dashboard and a slide
    // offer alike where they can (the page as HTML, the PDF report, its lines, a presentation file, a slide per step)
    var P = PORTAL.shell.present, vw = page && viewable(h), ln = page && editors[ROUTES[h].view];      // who writes the page's lines: a dashboard made from a file (its engine's `lines`, step FX13)
    var kh = PORTAL.kpiHost && PORTAL.kpiHost.api && PORTAL.kpiHost.api[h], vx = kh && kh.extra ? kh.extra() : [];      // the columns its filters alone bring into its file (step SF2)
    var OF = PORTAL.barplan.offers({ kind: PORTAL.shell.bar ? PORTAL.shell.bar.kind() : "", has: { page: page, deck: !!(inDeck && inDeck.length), viewer: vw, nohtml: !vw, nodeck: !P,
      lines: !!(ln && ln.lines), slides: !!(kh && kh.hand && PORTAL.shell.dashPlan && PORTAL.shell.slides.can()), steps: !!(P && P.stepsOf && P.stepsOf(h) > 0) } });
    if (OF.present !== "page") { if (P && P.download) P.download(); return; }
    // a page read by itself (a dashboard, a slide): the same Download window, holding that page's own kinds of file (step
    // AF-E1; the audit's finding F3, row 39; the owner's observation 326: "Download (the one window on both)"). The menu a page had
    // of its own is deleted; every file it offered is a kind of the window, made by the same writers as before (`go` -> a promise)
    var KIND = {
      // a page that can say what its file holds downloads as information with its filters and a small viewer, not the portal's program
      html: { name: "This page as HTML", extra: vx, line: "Its figures with their filters; the file holds a small viewer, not the portal", go: function () { return viewHtml(h).then(function (text) { return offer(viewHtml.file, text, "text/html"); }).then(function () { say(name + " downloaded"); }); } },
      pdf: { name: "This page as PDF", act: HOSTED ? "" : "Make the PDF", line: HOSTED ? "A report file: open it and print it, or save it as PDF" : "Opens the print window: choose Save as PDF", go: function (tell) { return PORTAL.shell.savePdf([h], { title: name }, tell).then(function (how) { return how === "file" ? "Done. Open the report and print it, or save it as PDF." : "Choose Save as PDF in the print window."; }); } },
      // a page built on lines (every dashboard made from a file, step FX13) also gives them as a spreadsheet file
      lines: { name: "The lines as Excel", line: "Every line the filters let through, with all its columns, and a sheet for each tile with the figures it shows", go: function () { return Promise.resolve(ln.lines()); } },
      // a presentation of the reader's own from the whole dashboard (step HD1, B77): a cover, a slide for each page of each tab, its charts alive
      slides: { name: "Slides in Madav Studio", act: "Make the slides", line: "A presentation with a cover and a slide for each page of each tab, its charts alive", go: function (tell) {
        return PORTAL.shell.dashPlan(h, tell).then(function (plan) {
          var r = PORTAL.shell.slides.fromDash(name, plan, kh.hand().slides(plan.map(function (p) { return Object.keys(p.at); }))); if (!r) throw Object.assign(new Error(""), { name: "AbortError" });
          say(r.left ? r.n + " slides made. " + (r.left === 1 ? "1 tile" : r.left + " tiles") + " could not be put on a slide." : r.n + " slides made"); return { to: "#deck-" + r.id };
        });
      } },
      deck: { name: "This page as a presentation file", notes: true, line: "A slide for each page of each tab, with cover and closing slide", go: function () { return Promise.resolve(P.exportPage(h)); } },
      // a page with steps of its own (plan step S14b, decision 584; a dashboard's since U6): also as a slide per step, each showing what that step shows
      steps: { name: "This page as a presentation file, a slide per step", line: "Each step a slide of its own, showing what that step shows", go: function () { return Promise.resolve(P.exportPage(h, { steps: "each" })); } }
    };
    if (P && P.download) P.download({ page: h, name: name, kinds: OF.save.filter(function (k) { return KIND[k]; }).map(function (k) { return Object.assign({ k: k }, KIND[k]); }) });
  }

  // the first page is drawn once the font is in, so that everything a view measures (names fitted into tiles, titles)
  // is measured in the letters it will be shown in; a font that fails to arrive does not hold the page back
  // What the reader brought in, kept in this browser. Not in a downloaded file (it carries its own data) and only where the reading
  // rules are present (templates/ingest.js).
  var IN = PORTAL.ingest && !SET ? PORTAL.ingest : null;
  // the workspace (templates/workspace.js): a record kept or forgotten is a change of it, as a name written is
  var WS = PORTAL.workspace || null, SEC = WS ? WS.sections : null;
  if (WS && PORTAL.ingest && !PORTAL.ingest._ws) { PORTAL.ingest._ws = 1; ["keep", "forget", "restore"].forEach(function (k) { var f = PORTAL.ingest[k]; if (f) PORTAL.ingest[k] = PORTAL.cutShellKeepingRules.countsAsChange(f, { home: function () { return PORTAL.ingest; }, told: function () { return WS.touch; } }); }); }
  // where a slide or a page of the reader's own stands: [section, its name], or nothing (a page from a file not put in a section)
