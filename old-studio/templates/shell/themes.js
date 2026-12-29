  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: applyTheme, bandLay, brandIn, CO, coIn, coRec, coSrc, coTake, endsOf, heroIn, heroUse, TH_STD, thAgain, thCame, thDefault, thOf, thOpen,
    thRead, thSend, wornOf
  uses head.js: current, el, icon, mounted
  uses bar.js: say
  uses settings.js: appChosen, appWear, IN
  uses documents.js: block, blockOf, brAgain, brOpen, brOut, brRead, card, fmFileSaid, pagesData, PG_MAX, pgAddsDone, pgAddsLeft, pgAfter, pgApart,
    pgAsKept, pgBehind, pgBlank, pgBrief, pgCall, pgCancel, pgCells, pgChecks, pgColumn, pgCopied, pgCopyAsk, pgCopyFail, pgCopyNow, pgCopyWays,
    pgData, pgDrop, pgEdit, pgEditable, pgFace, pgFail, pgFold, pgFollows, pgIsNew, pgKinds, pgLeft, pgLines, pgLink, pgLinked, pgList, pgLoad,
    pgLook, pgNamesAt, pgNew, pgNone, pgOpens, pgQuiet, pgReads, pgRefresh, pgRemove, pgRename, pgRetype, pgSaving, pgSheet, pgSources, pgStart,
    pgState, pgTableAt, pgTables, pgTitled, pgTwin, pgUnname, srcAsked, srcData, srcDownload, srcFactory, srcFrom, srcHere, srcLead, srcRecord,
    srcSheet, srcStamp, srcUses, tb, tbBack, tbCopy, tbCopySrc, tbFore, tbIds, tbLine, tbMove, tbOut, tbRename, tbRow, tbSrc, tbStart, tbTabs
  uses versions.js: vsOpen
  uses slides.js: FILE, recSure, slAsk, slWearOf
  uses archive.js: pgOut, shared
  uses templates.js: thDrop
  uses shared.js: begun, viewer, wrote
  set by slides.js: coRec. Why: another tab changed the files of the default design theme (logo, pictures, cover), and slides.js reads them anew from
    the browser's database and puts them here. Whoever takes one of the two out has themes.js offer a way to read them again itself.
  */
  // ---- the company's settings in the app (the owner chose "a settings screen in the app": an editor fills in the names, uploads
  // the logo and picks the brand colour in Settings, and the page takes them at once; since 8 December 2026 a design theme). Kept in
  // this browser only (the owner's choice); the build's settings file (portal.config.json, "company") stays the default, and
  // "Back to the build's settings" gives it back. The rules are the build's own, written again in the page (templates/brand.js):
  // the colours follow the brand by contrast. The names and colours are applied there, before the shell names anything; the
  // pictures and a cover and a closing slide of the theme's own here, before the first page is drawn. No slide template (plan step
  // D2 deleted it). Not for a viewer, not in a file.
  var CO = PORTAL.brand && PORTAL.brand.on && IN ? PORTAL.brand : null, coWas = null, coRec = null, coIn = !CO;      // `coIn`: the default theme's files have been read (step HF12)
  // once, before the first page is drawn: the default theme's files (the record "company"), the logo the build gave before a theme's own
  // took its place (the front page's band shows it again when the theme has none) and the theme's emblem, which every block's
  // `mark` shows (kept as it was; no screen changes it since item i)
  function coUse(rec) {
    coWas = { logo: (blockOf("fp-data") || {}).logo || "" };
    if (!rec || typeof rec !== "object") return;
    coRec = rec;
    if (rec.emblem && rec.emblem.svg) {
      var m = CO.mark(CO.clean(rec.emblem.svg));
      Array.prototype.forEach.call(document.querySelectorAll('script[type="application/json"][id]'), function (sc) {
        if (sc.textContent.indexOf('"mark":') >= 0) block(sc.id, function (old) { if (old && typeof old === "object" && "mark" in old) old.mark = m; return old; });
      });
    }
  }
  // ---- the default theme's cover and closing slide (plan step S7): designed on the editing screen (the `cover` and `closing` canvases
  // of its values) or uploaded (the record's file, `up` below). One fixed rule: a canvas the theme keeps (it differs from the house's) is
  // designed, unless it says it was uploaded and its file is there; one the theme leaves as the house has it stays the house's own; an
  // uploaded one stands as its file has it. A designed one is
  // put into sl-data as values (`ends`: its objects, its ground and its picture, the transition it comes in with, the files it names,
  // the theme's look), which a presentation draws and the presentation file writes (present.js), and a downloaded file carries.
  // A file of the theme's own made editable (step S8) and changed on the editing screen (`changed`) is written there too, as its objects
  // (`up`): a presentation draws them over the file's own drawing and the presentation file patches the file's own slide with them; one left
  // as its file has it stands as before
  // A cover's or a closing slide's file kept in this browser with an older reading (before round step R6b: its groups not opened, or
  // its shapes not said as the page's own kinds): read again from the file itself, which the record keeps, and kept so; the page then
  // carries its things by the canvas's own rule (PORTAL.canvas.fitted). Once per file; one whose bytes are not here stays as it was read
  var CO_READ = 5;
  function coReread(rec, kind) {
    if (!CO || !rec || typeof rec !== "object") return Promise.resolve(rec);
    var jobs = [];
    ["cover", "closing"].forEach(function (w) {
      var f = rec[w], sc = f && f.data && f.data.screen;
      if (!sc || !f.raw || !f.raw.length || sc.v >= CO_READ) return;
      jobs.push(Promise.resolve().then(function () { return CO.one(f.raw, w, f.name); }).then(function (data) { rec[w] = Object.assign({}, f, { data: data }); return true; }, function () { return false; }));
    });
    if (!jobs.length) return Promise.resolve(rec);
    return Promise.all(jobs).then(function (done) { return done.some(Boolean) && IN && kind ? IN.keep(rec, kind).then(function () { return rec; }, function () { return rec; }) : rec; });
  }
  function coSrc(x) { return x && typeof x.src === "string" && CO_LOGO.test(x.src) ? PORTAL.filelook.logoSrc(x.src) : ""; }      // read again by the logo's one rule wherever it was kept (step TH-E)
  function endsOf(m, rec) {
    var C = PORTAL.canvas, cv = C && m && m.canvas && typeof m.canvas === "object" && !Array.isArray(m.canvas) ? C.clean(m.canvas, "theme") : null, out = {}; rec = rec || {};
    if (!cv) return null;
    var LG = Array.isArray(rec.logos) ? rec.logos : rec.logo ? [rec.logo] : [], SP = Array.isArray(rec.spics) ? rec.spics : [];
    ["cover", "closing"].forEach(function (w) {
      var c = cv[w], f = rec[w] && rec[w].data && rec[w].data.slide, up = !!(c && c.made === "upload" && f);
      if (c && c.off) { out[w] = { off: 1 }; return; }                // the theme has no such page (round step R5): the slides start or end without it
      if (c && f && rec[w].data.screen) c = C.fitted(c, rec[w].data.screen, C.size(C.look(cv)));      // a file's things kept before round step R5: scaled to fit
      if (!c || (up && !(c.changed && c.alt))) return;
      var e = { objs: c.objs || [], ground: c.ground || { c: "white" } }, logos = [], spics = [];
      if (up) e.up = 1;
      if (c.move) e.move = c.move;
      e.objs.forEach(function (q) { if (q.k === "logo" && q.lg >= 0) logos[q.lg] = coSrc(LG[q.lg]); if ((q.k === "pic" || q.k === "art") && typeof q.p === "number") spics[q.p] = coSrc(SP[q.p]); });      // a picture, and the picture put in the place of a file's own (round step R6)
      var gp = e.ground.pic, gx = gp ? (gp.p != null ? SP[gp.p] : rec.gpic) : null;
      if (gp && gp.g) e.gpic = { g: gp.g };                             // its gradient, in its picture's place (observation 471)
      else if (gp && coSrc(gx)) e.gpic = { src: coSrc(gx), w: +gx.w || 1600, h: +gx.h || 900, fit: gp.fit || "fill", a: +gp.a || 0 };
      for (var i = 0; i < logos.length; i++) if (logos[i] == null) logos[i] = "";
      for (var j = 0; j < spics.length; j++) if (spics[j] == null) spics[j] = "";
      e.files = { logos: logos, spics: spics };
      out[w] = e;
    });
    if (!Object.keys(out).length) return null;
    out.look = C.look(cv);
    return out;
  }
  // ---- what every content slide wears (plan step S9, docs/plan-editor.md 5.8): the default theme's look and its main page, with the
  // files that page names (its logo boxes' logos, its pictures, its ground's picture with its size, and the logo the company's settings
  // name for a logo box with no file of its own). present.js takes its frame from it (PORTAL.canvas.frameOf: the title's, subtitle's and
  // content's places and look, the page number, the decoration, the places for content, the slides' tiles, the ground) and the presentation program
  // file writes it. None while the theme is the house's own (Standard): the house's Main then stands
  function wornOf(m, rec) {
    var C = PORTAL.canvas, cv = C && m && m.canvas && typeof m.canvas === "object" && !Array.isArray(m.canvas) ? C.clean(m.canvas, "theme") : null; rec = rec || {};
    if (!cv || (!cv.main && !cv.look)) return null;
    var main = cv.main || C.canvas(C.house(), "main"), LG = Array.isArray(rec.logos) ? rec.logos : rec.logo ? [rec.logo] : [], SP = Array.isArray(rec.spics) ? rec.spics : [], logos = [], spics = [];
    (main.objs || []).forEach(function (q) { if (q.k === "logo" && q.lg >= 0) logos[q.lg] = coSrc(LG[q.lg]); if (q.k === "pic" && typeof q.p === "number") spics[q.p] = coSrc(SP[q.p]); });
    for (var i = 0; i < logos.length; i++) if (logos[i] == null) logos[i] = "";
    for (var j = 0; j < spics.length; j++) if (spics[j] == null) spics[j] = "";
    var files = { logos: logos, spics: spics }, gp = main.ground && main.ground.pic, gx = gp ? (typeof gp.p === "number" ? SP[gp.p] : rec.gpic) : null;
    if (gp && !gp.g && coSrc(gx)) { files.gpic = coSrc(gx); files.gsize = { w: +gx.w || 1600, h: +gx.h || 900 }; }
    var out = { v: 2, main: main, files: files }; if (cv.look) out.look = cv.look;
    return out;
  }
  // a cover and a closing slide of the theme's own file (a presentation file each, templates/brand.js `one`): they stand beside the portal's
  // own package, drawn on screen and grafted onto the package when a presentation file is written (present.js, `up`). A slide template a
  // theme kept before plan step D2 (`rec.template`) is read nowhere: its places were carried into the theme's canvas (thCarry)
  // a file's kept drawing laid into the slides' data only as the one rule reads it again (step SEC, the deep review's S5): what a
  // browser, a backup or a drive's copy kept is values, never code, and a downloaded file carries it so read
  function coDrawn(data) {
    var B = PORTAL.brand, sc = data && data.screen; if (!sc || !Array.isArray(sc.items) || !B || !B.drawing) return data;
    var d = Object.assign({}, data); d.screen = Object.assign({}, sc);
    d.screen.items = sc.items.map(function (it) { return it && typeof it.svg === "string" ? Object.assign({}, it, { svg: B.drawing(it.svg) }) : it; });
    return d;
  }
  function upsOf(rec) {
    var ends = [rec && rec.cover, rec && rec.closing].filter(function (x) { return x && x.data && x.data.parts && x.data.slide; }), up = {};
    ends.forEach(function (x) { up[x.data.which] = coDrawn(x.data); });
    return ends.length ? up : null;
  }
  // The default theme laid over the slides (docs/plan-editor.md 5.8, `applyTheme`; it takes the place of what coUse and plUse laid before,
  // step S9): what every content slide wears (`theme`), the cover and closing slide it designs (`ends`), its own files of a cover and a
  // closing slide (`up`), and its main logo, which the front page's band shows where the band has none of its own (fp-data.logo). It can
  // run at any time: at boot before the first page is drawn, and when the editing screen leaves the default theme changed, so the slides
  // wear a change at once with no fresh page (only the Title and the brand colour need one: they are applied as the page is read, brand.js)
  function applyTheme() {
    if (!CO) return;
    try {
      var m = CO.own() || {}, rec = coRec || {}, wv = wornOf(m, rec), e = endsOf(m, rec), up = upsOf(rec);
      if (up && e) { ["cover", "closing"].forEach(function (w) { if (e[w] && e[w].off) delete up[w]; }); if (!Object.keys(up).length) up = null; }      // a page the theme has none of: its file stands nowhere
      block("sl-data", function (old) {
        if (wv) old.theme = wv; else delete old.theme;
        if (e) old.ends = e; else delete old.ends;
        if (up) old.up = up; else delete old.up;
        return old;
      });
      // the logo the front page's band shows where it has none of its own, and what the band wears of the default theme (`bandLay`, step DT2)
      bandLay();
      document.dispatchEvent(new Event("portal.brand"));
    } catch (x) {}
  }
  // ---- every theme kept before the canvas, carried into it at boot (docs/plan-editor.md, section 4; step S9): a theme with no canvas
  // yet (its slide plan, or its files a slide showed: its logos, its ground's picture) gets its three canvases by the canvas's own rule
  // (PORTAL.canvas.carry.theme: the frame it started from, the house's Main, or the frame of a slide template of its own kept before plan
  // step D2, read as plain values and frozen there), and its old plan is removed once the canvas is written. A theme that holds a canvas
  // already (the editing screen wrote it beside the plan) keeps it, its plan removed. The new form is written first and the old one taken
  // out in the same write: a write the browser refuses (no room) keeps the old form, tried again at the next start and said once. Each
  // theme carried is a line of the activity trail. Fixed rules, the same values always give the same canvas
  function thBase(rec) {                                              // a slide template a theme kept before plan step D2: its places and the look of its titles, as plain values (PORTAL.canvas.carry.base)
    return rec && rec.template && PORTAL.canvas && PORTAL.canvas.carry ? PORTAL.canvas.carry.base(rec.template.data) : null;
  }
  function thCarryOne(values, rec) {
    rec = rec && typeof rec === "object" ? rec : {};
    var base = thBase(rec), ll = coLogos(rec);
    return PORTAL.canvas.carry.theme(values, { base: base, own: !!base, main: ll.length ? Math.max(0, ll.map(function (x) { return x.src; }).indexOf(coSrc(rec.logo))) : -1, gpic: !!(rec.gpic && CO_LOGO.test(rec.gpic.src || "")), theme: PORTAL.theme });
  }
  function thNeeds(v, rec) {                                          // "carry": no canvas, and something a slide wore; "plan": a canvas beside an old plan
    if (!v || typeof v !== "object") v = {};
    var has = !!(v.canvas && typeof v.canvas === "object" && !Array.isArray(v.canvas));
    if (has) return "plan" in v ? "plan" : "";
    return v.plan || (rec && (coLogos(rec).length || (rec.gpic && CO_LOGO.test(rec.gpic.src || "")))) ? "carry" : "";
  }
  var carryRefused = false;
  function thCarry() {
    if (!CO || !PORTAL.canvas || !PORTAL.canvas.carry || FILE) return Promise.resolve();
    var st; try { st = thRead(); } catch (e) { return Promise.resolve(); }
    function one(e, def) {                                            // -> a promise; writes the theme's values with its canvas and without its plan
      var v = def ? CO.own() : e.co, has = !!(v && v.canvas && typeof v.canvas === "object" && !Array.isArray(v.canvas));
      return (def ? Promise.resolve(coRec) : has ? Promise.resolve(null) : recSure("theme:" + e.id)).then(function (rec) {
        var how = thNeeds(v, rec); if (!how) return;
        var nv = JSON.parse(JSON.stringify(v || {}));
        if (how === "carry") { var cv = thCarryOne(nv, rec); if (!cv) return; nv.canvas = cv; }
        delete nv.plan;
        try {
          if (def) localStorage.setItem(CO.KEY, JSON.stringify(nv));
          else { var st2 = thRead(), e2 = thOf(st2, e.id); if (!e2) return; e2.co = nv; localStorage.setItem(TH_KEY, JSON.stringify({ v: 1, def: st2.def, list: st2.list })); }
        } catch (x) { carryRefused = true; return; }
        if (how === "carry") wrote("Design theme carried to the canvas: " + e.name);
      });
    }
    var jobs = st.list.map(function (e) { return function () { return one(e, e.id === st.def); }; });
    return jobs.reduce(function (p, j) { return p.then(j).then(null, function () {}); }, Promise.resolve()).then(function () {
      if (carryRefused) setTimeout(function () { say("A design theme could not be carried to its new form: this browser has no room left. It is kept as it was and tried again next time."); }, 2600);
    });
  }
  // ---- a dashboard that wore a design theme before step DT3 looks as it did (observation 430, decision 5323; once per browser,
  // `portal.dlooks`, as `portal.bands` of step DT2): a theme some kept dashboard wears today has its section Data marked "Set its own"
  // with the tables as the house has them (no tint, figures as the text, lines), since following Basics now tints a table's header; and
  // where its slides set their own (step DT1), its section Dashboards is marked "Set its own" with what the slides wear, which is what
  // its dashboards showed. A theme no dashboard wears, and every new theme, follows. A backup made before the step holds no mark, so it
  // is done again after a restore
  var DLOOKS_KEY = "portal.dlooks";
  function dlooksFirst() {
    var DLK = PORTAL.dlook; if (!CO || !DLK || FILE) return;
    try { if (localStorage.getItem(DLOOKS_KEY)) return; localStorage.setItem(DLOOKS_KEY, "1"); } catch (e) { return; }
    var worn = {}, st, any = false;
    try {
      st = thRead();
      (function walk(v, n) { if (!v || typeof v !== "object" || n > 8) return; Object.keys(v).forEach(function (k) { if (k === "th") { if (typeof v[k] === "string") worn[DLK.clean(v[k])] = 1; } else walk(v[k], n + 1); }); })(JSON.parse(localStorage.getItem("portal.widgets") || "{}"), 0);
    } catch (e) { return; }
    st.list.forEach(function (e) {
      if (!worn[e.id]) return;
      var def = e.id === st.def, nv = JSON.parse(JSON.stringify((def ? CO.own() : e.co) || {}));
      if (!DLK.data(nv.data)) nv.data = { head: "", fig: "", lines: 1 };
      if (CO.basics(nv.basics) && !DLK.dash(nv.dash)) { var lk = (nv.canvas && nv.canvas.look) || {}, f = lk.fonts || {}, t = lk.tiles || {}; nv.dash = DLK.dash({ colours: CO.merged(nv).colours, heading: f.heading, body: f.body, r: t.r, border: t.border, shadow: t.shadow }); }
      try { if (def) localStorage.setItem(CO.KEY, JSON.stringify(nv)); else { e.co = nv; any = true; } } catch (x) {}
    });
    if (any) thWrite(st);
  }
  // ---- the foot's words somebody typed in Settings before step TH-F (observation 473: "Move this footer section from settings into theme
  // download file right panel"): carried ONCE into the default theme's section Downloaded file, never lost. They stood under
  // `portal.site` beside the web address (`foot`); wherever such a value comes from (this browser, a backup of before put back, a drive's
  // copy), the page finds it as it opens, puts its words into the default theme's `file` (a word that section says itself stays) and takes
  // them out of `portal.site`: with nothing left there, nothing is ever carried twice. While the built-in look is the default, which holds
  // no sections, they become a theme of the user's as any setting in force does (`thRead`), its band marked "Set its own" so the front
  // page looks as it did. A write this browser refuses leaves them where they are, for the next opening
  function footInto(file, foot) { var FL = PORTAL.filelook, own = FL.footSet(file); return FL.fileKeep(Object.assign({}, foot, FL.fileKeep(file || {}), own)); }
  function siteCarry() {
    if (!CO || !CO.site || FILE) return; var raw = null, k = CO.site.KEY;
    try { raw = JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return; }
    if (!raw || typeof raw !== "object" || !("foot" in raw)) return;
    var foot = CO.site.foot(raw), left = CO.site.clean(raw), nv = CO.own() || {}, std = false;
    try {
      if (foot) { std = thRead().def === TH_STD; localStorage.setItem(CO.KEY, JSON.stringify(Object.assign({}, nv, { file: footInto(nv.file, foot) }))); }
      if (Object.keys(left).length) localStorage.setItem(k, JSON.stringify(left)); else localStorage.removeItem(k);
    } catch (e) { return; }
    if (foot) { var st = thRead(), e = thOf(st, st.def); wrote("The foot of a downloaded page moved into the design theme: " + (e ? e.name : "My theme")); }
    if (std) return recSure("hero").then(function (r) { try { localStorage.setItem(BANDS_KEY, "1"); } catch (e) {} return IN.keep(Object.assign({}, r || {}, { own: 1 }), "hero"); }).then(null, function () {});
  }
  var brandIn = CO ? Promise.resolve().then(function () { return IN.kept("company", true).then(function (rec) { return coReread(rec, "company"); }).then(function (rec) { coIn = true; coUse(rec); }, function (e) { coIn = !!(e && e.none); coUse(null); }).then(function () { return coIn ? Promise.resolve(siteCarry()).then(thCarry) : null; }).then(dlooksFirst).then(applyTheme).then(function () { try { return thSample(); } catch (e) {} }); }) : Promise.resolve();
  // ---- the front page's band as an editor made it (the owner, 8 December 2026: the pencil makes the band editable: a logo of
  // the band's own on the left, a text typed, anything uploaded on the right, any colour, and the band switched off altogether).
  // A record of values, never code. Since observation 458 (chosen "Band on the slide engine") the band's things are the canvas's own:
  // { v: 2, w0, h, off, colour, g, roles, objs } with `objs` cleaned by the canvas's one rule of a slide's things (PORTAL.canvas.clean)
  // and the band's own rule of a picture's file (an SVG or an animated logo stays what it is); `roles` names by id the thing that is the
  // logo, the name and the picture's place. A record kept before ({ text, colour, logo, art, icon, off, g, h, lay, objs, w0 }: `icon` an
  // icon of the one picker in the picture's place, step S11c; `objs` the band's own objects, step U15c) is still read, and one that was
  // arranged is carried into the new form once, as it is read (`heroCarry`, by the pure rule PORTAL.filelook.carry). A picture is shown
  // as a picture (an <img>), so nothing in it can act. Kept with the files of this browser (kind "hero"), put into the front page's
  // block before the first page is drawn, so a downloaded file carries it. What is left out stays as the company's settings give it.
  // Not for a viewer, not in a file.
  var HERO_PIC = /^data:image\/(png|jpeg|webp|gif|apng|svg\+xml);base64,[A-Za-z0-9+\/=]+$/, HERO_MB = 3;
  var HERO_KINDS = { text: 1, pic: 1, icon: 1, logo: 1, shape: 1 }, HERO_HOLD = "data:image/png;base64,iVBORw0KGgoAAAA";
  // the band's things cleaned: the kinds a band holds, each by the canvas's rule of a slide's thing; a picture's file by the band's own
  // rule (it stands in for the moment of the cleaning as a picture the canvas reads, and is put back as it was)
  function heroThings(list) {
    var C = PORTAL.canvas, held = {}, n = 0; if (!C || !C.clean) return [];
    var L = (Array.isArray(list) ? list : []).filter(function (q) { return q && typeof q === "object" && HERO_KINDS[q.k]; }).map(function (q) {
      var x = {}; Object.keys(q).forEach(function (k) { if (["to", "memo", "ph", "shows", "se", "pk", "on", "mo", "rc", "g"].indexOf(k) < 0) x[k] = q[k]; });
      var file = typeof x.src === "string" && HERO_PIC.test(x.src) && x.src.length <= HERO_MB * 1400000;
      if (file) { x.src = PORTAL.filelook.logoSrc(x.src); file = !!x.src; }      // by the logo's one rule, wherever it was kept (step TH-E)
      if (x.k === "pic" && !file) return null;
      if (x.k === "logo" && !file) delete x.src;                      // a logo box with no file of its own names what the house gives it
      if (file) { var key = HERO_HOLD + ("000" + (n++).toString(36)).slice(-4); held[key] = x.src; x.src = key; }
      return x;
    }).filter(Boolean);
    var out = ((C.clean({ v: 1, slides: { band: { objs: L } } }, "slide") || {}).slides || {}).band;
    return (out && out.objs || []).map(function (q) { if (q.src) q.src = held[q.src] || ""; if (q.k === "logo" && !q.src) delete q.src; return q; }).filter(function (q) { return q.k !== "pic" || q.src; });
  }
  function heroClean(r) {
    var o = {}; if (!r || typeof r !== "object") return o;
    if (r.v === 2) {                                                  // the canvas's own things (observation 458)
      var num2 = function (v, a, z) { v = +v; return isFinite(v) ? Math.max(a, Math.min(z, v)) : null; }, base = heroClean({ colour: r.colour, g: r.g, pic: r.pic, h: r.h, off: r.off });
      o = { v: 2, w0: Math.round(num2(r.w0, 240, 4000) || 1200), objs: heroThings(r.objs) };
      ["h", "off", "colour", "g", "pic"].forEach(function (k) { if (base[k] != null) o[k] = base[k]; });
      if (r.own) o.own = 1;
      var ro = {}; ["logo", "name", "art"].forEach(function (k) { var id = r.roles && r.roles[k]; if (typeof id === "string" && o.objs.some(function (q) { return q.id === id && (k === "name" ? q.k === "text" : q.k !== "text" && q.k !== "shape"); })) ro[k] = id; });
      if (Object.keys(ro).length) o.roles = ro;
      // its own two fonts (step TH-B, observation 464: the section Hero's rows Title font and Reading font), by the one rule of a
      // font's name (PORTAL.brand.basics). A name carried over before the step was written in the house's title face: that is no
      // font of its own, so it is let go and the name wears the band's Title font
      var BR = PORTAL.brand, fo = BR && BR.basics && r.fonts && typeof r.fonts === "object" ? BR.basics({ brand: "#000000", heading: r.fonts.heading, body: r.fonts.body }) : null;
      if (fo && (fo.heading || fo.body)) { o.fonts = {}; if (fo.heading) o.fonts.heading = fo.heading; if (fo.body) o.fonts.body = fo.body; }
      var nm = ro.name && heroFace() ? o.objs.filter(function (q) { return q.id === ro.name; })[0] : null;
      if (nm && nm.f && nm.f.font === heroFace()) { delete nm.f.font; if (!Object.keys(nm.f).length) delete nm.f; }
      return o;
    }
    if (typeof r.text === "string") o.text = r.text.replace(/[\u0000-\u001f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 200);
    if (/^#[0-9a-f]{6}$/i.test(r.colour || "")) o.colour = String(r.colour).toLowerCase();
    ["logo", "art"].forEach(function (k) { var v = r[k]; if (v === "none") o[k] = "none"; else if (v && typeof v === "object" && HERO_PIC.test(v.src || "") && PORTAL.filelook.logoSrc(v.src)) o[k] = { name: String(v.name || "").replace(/[\u0000-\u001f<>]/g, " ").slice(0, 120), src: PORTAL.filelook.logoSrc(v.src) }; });
    // an icon of the one picker in the picture's place (step S11c): one or the other stands there, the icon when both are kept
    var hi = PORTAL.icons && PORTAL.icons.rec ? PORTAL.icons.rec(r.icon) : null; if (hi) o.icon = hi;
    if (r.off) o.off = true;
    if (r.own) o.own = 1;                                             // "Set its own": the band no longer follows its theme's Basics (step DT2)
    // step N10 (observations 73 and 74): the ground a gradient (`g`: Linear or Radial, its angle, two to eight stops), the band's
    // height (`h`, in pixels of the width it was designed at) and the places and sizes of its three things (`lay`: the width it
    // was designed at, `w0`, and for the logo and the picture or icon a box, for the name a box and its text size), all figures
    var g = r.g, num = function (v, a, z) { v = +v; return isFinite(v) ? Math.round(Math.max(a, Math.min(z, v)) * 10) / 10 : null; };
    if (g && typeof g === "object" && (g.k === "lin" || g.k === "rad") && Array.isArray(g.s)) {
      var gs = g.s.filter(function (x) { return x && /^#[0-9a-f]{6}$/i.test(x.c || "") && num(x.p, 0, 100) != null; }).slice(0, 8).map(function (x) {
        var st = { p: num(x.p, 0, 100), c: String(x.c).toLowerCase() }, a = num(x.a, 0, 100); if (a) st.a = Math.round(a); return st; }).sort(function (a, b) { return a.p - b.p; });
      if (gs.length >= 2) o.g = { k: g.k, a: Math.round(num(g.a, 0, 359) || 0), s: gs };
    }
    // a picture on its ground (observation 471), in the gradient's place: kept inside the record, with how it fills the band and its transparency
    var gp = r.pic; if (gp && typeof gp === "object" && typeof gp.src === "string" && gp.src.length <= 700000 && /^data:image\/(png|jpeg|webp|gif|svg\+xml);base64,[A-Za-z0-9+\/=]+$/.test(gp.src)) {
      o.pic = { src: gp.src, fit: ["fill", "fit", "stretch", "tile"].indexOf(gp.fit) >= 0 ? gp.fit : "fill", a: Math.round(num(gp.a, 0, 95) || 0) }; delete o.g;
      var pw = num(gp.w, 1, 20000), ph = num(gp.h, 1, 20000); if (pw && ph) { o.pic.w = Math.round(pw); o.pic.h = Math.round(ph); }
    }
    var hh = num(r.h, 64, 360); if (hh != null) o.h = Math.round(hh);
    var L = r.lay, w0 = L && typeof L === "object" ? num(L.w0, 240, 4000) : null;
    if (w0) {
      var lay = { w0: w0 }, any = false;
      ["logo", "text", "art"].forEach(function (k) {
        var b = L[k]; if (!b || typeof b !== "object") return;
        var x = num(b.x, -w0, 2 * w0), y = num(b.y, -400, 800), w = num(b.w, 8, 2 * w0), h2 = k === "text" ? num(b.s, 8, 160) : num(b.h, 8, 800);
        if (x == null || y == null || w == null || h2 == null) return;
        lay[k] = k === "text" ? { x: x, y: y, w: w, s: h2 } : { x: x, y: y, w: w, h: h2 }; any = true;
      });
      if (any) o.lay = lay;
    }
    // plan step U15c (observation 132): the band's own objects (text, picture, icon, line; any number of each) and the width they were
    // laid out at, cleaned by the band's one rule (PORTAL.filelook.kit.clean); a band of objects keeps none of the older places
    var KIT = PORTAL.filelook && PORTAL.filelook.kit;
    if (KIT && Array.isArray(r.objs)) { o.objs = KIT.clean(r.objs, PORTAL.icons && PORTAL.icons.rec ? PORTAL.icons.rec : null); o.w0 = Math.round(num(r.w0, 240, 4000) || 1200); ["logo", "art", "icon", "text", "lay"].forEach(function (k) { delete o[k]; }); }
    return o;
  }
  var heroNow = {};                                                   // the band in force, as it was last laid: the default theme's (step DT2)
  function heroUse(rec) { var c = heroClean(rec); heroNow = c; block("fp-data", function (old) { if (Object.keys(c).length) old.hero = c; else delete old.hero; return old; }); bandLay(); }
  // the one icon picker's icons are read once the page stands (a moment after it opens), so a file written later carries only those it uses
  if (PORTAL.icons && PORTAL.icons.ready) setTimeout(function () { PORTAL.icons.ready(); }, 2500);
  // what the house gives a band that names none of its own: the company's logo, the house's picture or mark, the product's name, and the
  // family of the house's title face (the band's words were written in it before they became the canvas's texts)
  function heroFace() { return String((((PORTAL.theme || {}).fonts || {}).title || {}).family || ""); }
  function heroGiven() { return PORTAL.filelook.given(blockOf("fp-data") || {}, { product: PORTAL.company.product, face: heroFace() }); }
  // observation 458 ("a band made before is carried over into the new form once, nothing lost"): a band arranged before (its own
  // objects, or its three things at places of their own) becomes the canvas's things by the one pure rule, and is written once under
  // the same name; a band never arranged has no places to carry and stays the row it is until its pencil is used
  function heroOld(rec) { return !!rec && rec.v !== 2 && (Array.isArray(rec.objs) || !!(rec.lay && +rec.lay.w0 > 0)); }
  function heroCarry(rec) { return heroClean(PORTAL.filelook.carry(heroClean(rec), heroGiven())); }
  // Step DT2 (observation 430; the owner: "Which hero shows: the theme each one wears"): THE BAND IN FORCE IS THE DEFAULT THEME'S. It
  // is kept where it always was (the record "hero"), so today's one band is the default theme's band with nothing moved and nothing lost;
  // every other theme's band waits with that theme's files (`hero` of its record "theme:<id>"), and making another theme the default
  // swaps the two (`thDefault`). A band follows its theme's Basics until it sets its own (`own` on its record: following keeps nothing).
  // Once per browser (`portal.bands`), as the band is first read after this step, the band of a default theme of one's own is marked
  // "Set its own": it stood on the app's own ground and showed the theme's main logo, and so it stays, to the letter, until Follow Basics
  // is chosen in the theme's section Hero. The built-in look follows nothing: its band is the house's as the page wears it.
  var BANDS_KEY = "portal.bands";
  function bandsFirst(rec) {                                           // -> the record to keep once (marked), or null when nothing is to be written
    try { if (localStorage.getItem(BANDS_KEY)) return null; localStorage.setItem(BANDS_KEY, "1"); } catch (e) { return null; }
    var st; try { st = thRead(); } catch (e) { return null; }
    if (!CO || st.def === TH_STD || (rec && rec.own)) return null;
    return Object.assign({}, rec || {}, { own: 1 });
  }
  var heroIs = false;                                                // the band in force has been read (step HF12)
  var heroIn = IN ? brandIn.then(null, function () {}).then(function () { return IN.kept("hero", true).then(function (rec) {
    var told = function () { document.dispatchEvent(new Event("portal.hero")); };      // step FX3: a home drawn before the record came draws its band again
    heroIs = true;
    var first = bandsFirst(rec), write = !!first; if (first) rec = first;
    if (!rec) return;
    if (heroOld(rec) && PORTAL.filelook && PORTAL.filelook.carry && PORTAL.canvas) { rec = heroCarry(rec); write = true; }
    heroUse(rec); told();
    if (write) return IN.keep(heroClean(rec), "hero").then(null, function () {});
  }, function (e) { heroIs = !!(e && e.none); }); }) : Promise.resolve();
  // ---- what a band wears of its theme, and where each theme's band is kept (step DT2)
  // Basics of a theme as its values and files say them: kept beside the slides while they set their own (`basics`), else what the slides
  // wear (the brand colour, the Look's two typefaces, the logo the main page shows, else the cover's, else the closing's): the editing
  // screen's own rule (templates/editor/sections.js `basicsNow`), read here from what is kept
  function thBasics(values) {
    values = values && typeof values === "object" ? values : {};
    var b = CO.basics(values.basics); if (b) return b;
    var cv = values.canvas && typeof values.canvas === "object" && !Array.isArray(values.canvas) ? values.canvas : {}, f = (cv.look && cv.look.fonts) || {}, lg = -1;
    ["main", "cover", "closing"].forEach(function (w) { var c = cv[w] || {}; [c.objs, c.alt && c.alt.objs].forEach(function (l) { (Array.isArray(l) ? l : []).forEach(function (q) { if (lg < 0 && q && q.k === "logo" && q.lg >= 0) lg = q.lg; }); }); });
    return CO.basics({ brand: CO.merged(values).colours.brand, heading: f.heading, body: f.body, lg: lg }) || { brand: "", heading: "", body: "", lg: -1 };
  }
  // what a band that follows Basics wears: the theme's dark shade (its ground where it has none of its own), its brand colour, its Title
  // font, its Reading font (observation 464) and Basics' logo (else the theme's main logo). None (the house's, as the page wears it) for a band that sets its own and for the built-in look
  function bandWear(id, values, rec, band, basics) {
    if (!CO || id === TH_STD || (band && band.own)) return null;
    var b = basics || thBasics(values); if (!b.brand) return null;
    var c = CO.colours({ brand: b.brand }), L = coLogos(rec || {});
    return { deep: c.deep, brand: c.brand, face: b.heading || "", read: b.body || "", logo: (b.lg >= 0 && L[b.lg] ? L[b.lg].src : "") || coSrc((rec || {}).logo) };      // Basics' logo; where Basics names none, the theme's main logo, as every band showed it (decision 217)
  }
  // the front page's block as the default theme's band reads it: the logo its box shows where it has none of its own (following, Basics'
  // logo; setting its own, the theme's main logo, as before; with none, the build's own again) and what it wears (`wear`)
  function bandLay() {
    if (!CO) return; var st; try { st = thRead(); } catch (e) { return; }
    var w = bandWear(st.def, CO.own() || {}, coRec || {}, heroNow);
    block("fp-data", function (old) {
      var to = (w ? w.logo : coSrc((coRec || {}).logo)) || (coWas ? coWas.logo : "");
      if (to) old.logo = to; else delete old.logo;
      if (w) { old.wear = { deep: w.deep, brand: w.brand, face: w.face }; if (w.read) old.wear.read = w.read; } else delete old.wear;
      return old;
    });
  }
  function recAny(r) { return !!r && Object.keys(r).filter(function (k) { return k !== "when" && r[k]; }).length > 0; }
  // a theme's band as it is kept, cleaned ({} when it has none): the default's under "hero", any other's with its files
  function bandKept(st, id) {
    return bandQ.then(function () { return id === st.def ? recSure("hero") : recSure("theme:" + id).then(function (r) { return r && r.hero; }); }).then(function (b) { return heroClean(b); });      // (it fails in words where the band could not be read: never taken for a theme with none, step HF12)
  }
  var bandQ = Promise.resolve();
  // kept where the theme's band lives, one write after another -> a promise of { theirs, rec }: the band before and after. `was`: the band as whoever changed it last read or kept it; what another tab kept
  // meanwhile is joined with it in the act of the database that writes (step HF13)
  function bandPut(id, band, was) {
    var c = heroClean(band), T = {}, join = function (got) { T = heroClean(got || {}); if (was) c = heroClean(PORTAL.join.three(heroClean(was), c, T)); return Object.keys(c).length > 0; };
    bandQ = bandQ.then(function () {
      var st = thRead();
      if (id === st.def) { heroUse(c); return IN.keep(null, "hero", { join: function (r) { return join(r) ? c : null; } }).then(function () { heroUse(c); }); }
      return IN.keep(null, "theme:" + id, { join: function (r) { r = r && typeof r === "object" ? Object.assign({}, r) : {}; if (join(r.hero)) r.hero = c; else delete r.hero; return recAny(r) ? r : null; } });      // (beside what its other files are in that moment, step HF13)
    }).then(function () { return { theirs: T, rec: c }; }, function (e) { say(e && e.message || "This browser does not let the page keep files here (a private window, or storage switched off or full)."); return null; });
    return bandQ;
  }
  // a theme's files whole, its band among them (`hero`): what Duplicate copies
  function thWhole(st, id) {
    return bandQ.then(function () { return Promise.all([id === st.def ? recSure("company") : recSure("theme:" + id), id === st.def ? recSure("hero") : null]); }).then(function (g) {
      var r = g[0] && typeof g[0] === "object" ? Object.assign({}, g[0]) : null;
      if (id === st.def && g[1]) { r = r || {}; r.hero = g[1]; }
      return r;
    });
  }
  // the files the house gives a band's logo boxes, by their place: 0 the company's logo, 1 the house's picture or mark (drawn as a picture)
  function bandFiles(G) {
    var mk = G.art || "", M = (blockOf("fp-data") || {}).mark;
    if (!mk && M) { try { mk = "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(/xmlns=/.test(M) ? M : M.replace(/^<svg/, '<svg xmlns="http://www.w3.org/2000/svg"')))); } catch (e) { mk = ""; } }
    return { logo: G.logo || "", logos: [G.logo || "", mk] };
  }
  function houseDeep() {
    var hx = function (v) { v = String(v || "").trim(); return /^#[0-9a-f]{6}$/i.test(v) ? v.toLowerCase() : ""; }, cs = getComputedStyle(document.documentElement), co = PORTAL.company.colours || {};
    var d = hx(cs.getPropertyValue("--brand-deep")) || hx(co.deep) || "#101418"; return { deep: d, brand: hx(cs.getPropertyValue("--brand")) || hx(co.brand) || d };
  }
  // one theme's band with what it needs to be drawn or arranged: { id, name, def, std, band, given, wear, deep, brand }. `o.basics` and
  // `o.rec`: Basics and the files as the editing screen holds them now (its overview), in the place of what is kept
  function bandOf(id, o) {
    o = o || {}; var st = thRead(), std = id === TH_STD, e = std ? { id: TH_STD, name: "Standard" } : thOf(st, id); if (!e) return Promise.reject(new Error("This theme is no longer there."));
    var def = id === st.def, values = std ? {} : def ? CO.own() || {} : e.co || {};
    return Promise.all([o.rec ? o.rec : std ? null : def ? recSure("company").then(null, function () { return coRec; }) : recSure("theme:" + id), o.band ? heroClean(o.band) : bandKept(st, id)]).then(function (g) {
      var rec = g[0] || {}, band = g[1] || {}, w = bandWear(id, values, rec, band, o.basics), H = houseDeep(), B = blockOf("fp-data") || {};
      var D = { band: B.band, mark: B.mark, logo: (w ? w.logo : coSrc(rec.logo)) || (coWas ? coWas.logo : "") }; if (w) D.wear = { deep: w.deep, brand: w.brand, face: w.face, read: w.read };
      var given = PORTAL.filelook.given(D, { product: std ? CO.built().product : def ? PORTAL.company.product : CO.merged(values).product, face: heroFace() });
      return { id: id, name: e.name, def: def, std: std, band: band, rec0: rec, given: given, wear: w, deep: w ? given.deep : H.deep, brand: w ? given.brand : H.brand,
        file: PORTAL.filelook.fileKeep(values.file) };                // its section Downloaded file, while it sets its own (step DT4)
    });
  }
  // a band drawn small (the overview of a theme's Basics): its things by the canvas's one renderer on a stage of the
  // width the band was designed at, scaled to the box (as the front page draws it), on its own ground; a band never arranged as the
  // carry-over lays it out (logo, name, picture in a row). `width`: pixels
  var BAND_H = 124;
  function bandMini(B, width) {
    var FL = PORTAL.filelook, C = PORTAL.canvas, box = el("span", { class: "bd-mini", role: "img", "aria-label": "The band" }); if (!FL || !C || !C.draw || !B) return box;
    var G = B.given, r = heroClean(B.band || {}); if (r.v !== 2) r = heroClean(FL.carry(r, G));
    var w0 = +r.w0 || 1200, H = +r.h || BAND_H, own = FL.ground(r, B.deep), cols = own ? FL.cols(r, B.deep) : [B.deep], dark = FL.ink(cols) === FL.ink([]);
    var st = el("span", { class: "bd-stage" }); st.style.cssText = "display:block;position:absolute;left:0;top:0;transform-origin:0 0;width:" + w0 + "px;height:" + H + "px;transform:scale(" + width / w0 + ")";
    C.draw(st, FL.faced(r, G).filter(function (q) { return !q.hide; }), { px: FL.PX, colours: PORTAL.company.colours, files: bandFiles(G), ground: dark ? "#101418" : "#ffffff" });      // its words in the fonts it wears (observation 464)
    box.style.cssText = "display:block;position:relative;overflow:hidden;pointer-events:none;aspect-ratio:" + w0 + " / " + H + ";background:" + (own || B.deep) + ";width:" + width + "px";
    box.setAttribute("data-bg", own || B.deep); box.appendChild(st);
    return box;
  }
  // ---- a band opened on the slide's editing screen (observation 458's `mode: "hero"`; step DT2: the band of the theme the page wears,
  // or of the theme whose section Hero is opened). One opener for the front page's pencil and a theme's section: `o.id` the theme (none:
  // the default, the one the front page wears), `o.at` the places measured on the front page for a band never arranged, `o.took(c)` told
  // what was kept, `o.back()` when the screen is left (with `o.rail` the theme's own way back, none: the list of themes; `o.way` the same
  // as a value, `thFresh`), `o.rail` with the theme's rail of sections at its left (`o.need`: the page is
  // opened afresh on leaving, a change of the theme's Title or colours made in another section waits for it), `o.old` the layer of the
  // screen it is opened over. What the screen keeps is cleaned by the band's rule and written into that theme (`bandPut`).
  function bandOpen(o) {
    if (PORTAL.late.due("shell-editor")) return PORTAL.late.of("shell-editor").then(function () { return bandOpen(o); });      // the editing screen comes after the shell (step WL1)
    o = o || {}; var FL = PORTAL.filelook; if (!CO || !FL || !PORTAL.editor || !PORTAL.editor.open) return Promise.resolve(null);
    var st0 = thRead(), id = o.id || st0.def;
    return bandOf(id).then(function (B) {
      var G = B.given, r = B.band; if (r.v !== 2) r = heroClean(FL.carry(r, G, o.at || null));
      var cur = B.band, was = JSON.stringify(B.band), HS = houseDeep();
      // `cur`: the band as this screen last kept it, or heard that another tab did (step HF13); what the other tab made is laid under this screen's own work (`H.joined`, templates/editor/hero.js)
      function heard(base, T) { var J = PORTAL.join; if (J.same(base, T)) return; cur = J.three(base, cur, T); if (o.took) o.took(cur); if (H.joined) H.joined(base, T); }
      function put(c) { var b0 = cur; cur = c; bandPut(id, c, b0).then(function (g) { if (g) heard(b0, g.theirs); }); if (B.def) wrote("The front page's band changed", "home"); if (o.took) o.took(c); }
      // what the band wears while it follows Basics and while it sets its own: the screen draws the one its mark says, so Undo carries it
      function wearOf(own) { var w = own ? null : bandWear(id, B.std ? {} : B.def ? CO.own() || {} : (thOf(thRead(), id) || {}).co || {}, B.rec0, {}), d = { band: (blockOf("fp-data") || {}).band, mark: (blockOf("fp-data") || {}).mark, logo: (w ? w.logo : coSrc((B.rec0 || {}).logo)) || (coWas ? coWas.logo : "") };
        var g = FL.given(d, { product: G.product, face: heroFace() }); return { deep: w ? w.deep : HS.deep, brand: w ? w.brand : HS.brand, heading: w ? w.face : "", body: w ? w.read : "", files: bandFiles(g) }; }      // `heading`, `body`: Basics' two fonts while it follows ("" the house's, observation 464)
      if (PORTAL.shell.kept) PORTAL.shell.kept(null);
      var H = { rec: r, files: bandFiles(G), colours: PORTAL.company.colours, deep: B.deep, brand: B.brand, pic: PORTAL.shell.hero.pic, wears: B.std ? null : { follow: wearOf(false), own: wearOf(true) },
        accept: PORTAL.shell.hero.accept, takes: PORTAL.shell.hero.takes,
        fresh: function (v) { return heroClean(FL.carry(v && v.h ? { h: v.h } : {}, G, { w0: (v && v.w0) || r.w0 })); },
        keep: function (v) { put(heroClean({ v: 2, w0: v.w0, h: v.h === BAND_H ? undefined : v.h, objs: v.objs, roles: v.roles, colour: v.colour, g: v.g, pic: v.pic, off: cur.off, own: v.own, fonts: v.fonts })); },
        // a press outside the pop-up on a tablet shut it as Done does (observation 457, "Keep and close"): the note's Undo puts back the band as it stood
        far: function () { var c0 = cur; bandKept(thRead(), id).then(function (t) { if (cur !== c0) H.far(); else heard(cur, t); }, function () {}); },      // (kept here meanwhile: asked again)
        kept: function () { if (was !== JSON.stringify(cur) && PORTAL.shell.kept) PORTAL.shell.kept(function () { put(heroClean(JSON.parse(was))); if (o.back) o.back(); }); },
        back: function () { if (H.theme) H.theme.leave(); else if (o.back) o.back(); } };
      if (o.rail) H.theme = { id: id, name: B.name, def: B.def, need: !!o.need, back: !!o.back,
        go: function (k, old) { thEditNew(id, { sect: k, need: !!o.need, old: old, back: o.back, way: o.way }); },
        // leaving the theme from its section Hero, once the band is kept: the front page draws the default's band again; a change of the
        // theme that waits for a fresh page gets it; Done and Back lead where the theme was opened from, as from any section (observation 475)
        leave: function () { bandQ.then(function () { if (B.def) document.dispatchEvent(new Event("portal.hero")); if (o.need) thFresh(o.back ? o.way : "themes"); else if (o.back) o.back(); else thOpen(); }); } };
      var h = PORTAL.editor.open({ mode: "hero", hero: H, old: o.old || null });
      return h ? h.ready : null;
    }).then(null, function (e) { if (!e || !e.words) throw e; say(e.message); return null; });      // a band that could not be read opens nothing (step HF12)
  }
  PORTAL.shell.hero = {
    here: function () { if (heroIs) return true; say(IN.NOTREAD); return false; },
    can: function () { return !!IN && !document.documentElement.hasAttribute("data-file") && !(PORTAL.shell.viewer && PORTAL.shell.viewer()); },
    clean: heroClean, given: heroGiven,
    // step DT2: the band of the theme the page wears, opened on the slide's editing screen (`open`); any theme's band with what it wears
    // (`of`), drawn small (`mini`); what a band wears of a Basics the editing screen holds (`wear`)
    open: bandOpen, of: bandOf, mini: bandMini,
    off: function () { return !!heroNow.off; },                        // the front page's band switched off in Settings: then no file shows one, whatever theme it wears (step DT4)
    // step DT3: the band a dashboard carries, the one of the theme it wears (`th` of its view; none, or a theme removed since: the
    // default theme's, as before). A dashboard's page shows no band; its downloaded file shows this one (step DT4, `fileWear` in views.js)
    worn: function (th) { var st = thRead(), k = PORTAL.dlook ? PORTAL.dlook.clean(th) : ""; return bandOf(k && (k === TH_STD || thOf(st, k)) ? k : st.def); },
    accept: (PORTAL.pictures || {}).ACCEPT + ",.html,.htm,image/*", /* (a downloaded file takes no picture and holds no PORTAL.pictures) */ takes: "A picture: PNG, JPEG, WebP, GIF or SVG (animated too), or a logo made as a web page (HTML)",
    // a file the editor chose -> a promise of { name, src, w, h }, or an Error that says why: a picture by the one rule of every picture
    // brought in (PORTAL.pictures, "band": what moves moves on), a logo made as a web page (observation 353) by its drawing
    pic: function (f) {
      var PX = PORTAL.pictures; if (!f || !/\.html?$/i.test(f.name || "")) return PX.take(f, "band");
      return PX.text(f).then(function (src) { return PX.fit(src, "band"); }).then(function (r) { return { name: f.name, src: r.src, w: r.w, h: r.h }; });
    },
    save: function (rec, was) { heroUse(heroClean(rec)); wrote("The front page's band changed", "home"); return IN ? bandPut(thRead().def, rec, was) : Promise.resolve();
    }
  };
  // the logos of a design theme (the owner, 8 December 2026): up to eight, the main one its logo
  var CO_LOGOS = 8;
  var CO_LOGO = /^data:image\/(svg\+xml|png|jpeg|webp|gif);base64,[A-Za-z0-9+\/=]+$/;      // GIF since step TH-E (observation 468)
  function coLogos(rec) {                                            // the logos a record holds: its list, else the one logo kept before there was a list
    var l = rec && Array.isArray(rec.logos) ? rec.logos : rec && rec.logo ? [rec.logo] : [];
    return l.map(function (x) { return { x: x, src: coSrc(x) }; }).filter(function (g) { return g.src; }).slice(0, CO_LOGOS).map(function (g) { return { name: String(g.x.name || "Logo").replace(/[\u0000-\u001f<>]/g, " ").slice(0, 120), src: g.src }; });
  }
  function coSvgUrl(t) { return "data:image/svg+xml;base64," + btoa(unescape(encodeURIComponent(t))); }
  function coPic(kind, f) {                                          // a file the editor chose -> a promise of what is kept, or an Error that says why
    var ext = (f.name.split(".").pop() || "").toLowerCase();
    if (kind === "cover" || kind === "closing") {                    // its own presentation file: the first slide is the one used
      var whatS = kind === "cover" ? "A cover slide" : "A closing slide";
      if (ext !== "pptx" && ext !== "potx") return Promise.reject(new Error(ext === "ppt" || ext === "pot" ? "Save this file as a PowerPoint presentation (.pptx) and choose that file." : whatS + " is a PowerPoint file (.pptx or .potx)."));
      if (f.size > 40 * 1048576) return Promise.reject(new Error("This file is larger than 40 MB. Make its pictures smaller in your presentation program and choose it again."));
      var rawS = null; return f.arrayBuffer().then(function (b) { rawS = new Uint8Array(b); return CO.one(rawS, kind, f.name); }).then(function (data) { return { name: f.name, data: data, raw: rawS }; },
        function (e) { throw new Error(e && e.words ? e.message : "This file could not be read. Save it again as .pptx and choose that file."); });
    }
    var svg = ext === "svg" || f.type === "image/svg+xml", logo = kind === "logo";
    if (kind === "emblem" && !svg) return Promise.reject(new Error("An emblem is a drawing in SVG, so that it stays sharp and can move. Choose an .svg file."));
    if (kind === "emblem" && f.size > 2 * 1048576) return Promise.reject(new Error("This file is larger than 2 MB. A emblem is shown small: choose a lighter file."));
    if (logo) return PORTAL.shell.hero.pic(f);                       // a logo by the band's one rule (step TH-E); an emblem by its own
    return f.text().then(function (t) {
      t = CO.clean(t); if (!/<svg[\s>]/i.test(t)) throw new Error("This file is not an SVG drawing.");
      return PORTAL.pictures.fit(coSvgUrl(t), "band").then(function () { return { name: f.name, svg: t }; });      // a picture that a browser cannot show is said so now, not on the front page
    });
  }
  // ---- the company's settings, shared (the owner: "company settings shared with everyone through the shared store behind the
  // sign-in: only names, colours, logo and template, never figures"; no slide template since plan step D2). With the store on, Save
  // sends them there first (functions/api/store.js, `company`: change the two together) and every browser that signs in takes them:
  // the store's usual answer carries a stamp, and a browser whose stamp differs asks for the settings, reads a cover's and a closing
  // slide's own file by the same rules as one chosen here, keeps them as its own and opens the page afresh, once. What was saved last
  // is everyone's. A viewer takes them and sends nothing. Without the store everything is as before, in this browser only.
  var CO_AT = "portal.company-shared", coTaking = false;
  function coStamp() { try { return localStorage.getItem(CO_AT) || ""; } catch (e) { return ""; } }
  function coWords(t) { var e = new Error(t); e.words = true; return e; }
  function coPost(what, body) {
    return fetch("/api/store?company=" + what, { method: "POST", credentials: "same-origin", headers: { "content-type": typeof body === "string" ? "application/json" : "application/octet-stream" }, body: body })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok || !j || !j.ok) throw coWords((j && j.why ? j.why + " " : "") + "Nothing was changed."); return j; }, function () { throw new Error("no answer"); }); });
  }
  // The files of a cover and a closing slide of the theme's own go first, each in parts under a stamp of its own; the settings then
  // name them. The logos go with the settings: the list and which one is the main one.
  function coSend(o, r) {                                             // -> a promise of { at }
    var PART = 20 * 1048576, go = Promise.resolve(), metas = {}, bad = null;
    [["cover", "This cover slide's file is too large to share.", "cover slide"], ["closing", "This closing slide's file is too large to share.", "closing slide"]].forEach(function (w, at0) {
      var t = r[w[0]], meta = t ? t.tpl || null : null;
      if (t && !meta) {
        var raw = t.raw; if (!raw) { bad = bad || coWords("Open this theme, choose its " + w[2] + "'s file once more and save: it is then shared with everyone."); return; }
        var n = Math.max(1, Math.ceil(raw.length / PART)), at = (Date.now().toString(36) + at0 + Math.random().toString(36).slice(2, 8)).slice(0, 20);
        if (n > 8) { bad = bad || coWords(w[1]); return; }
        meta = { at: at, name: t.name, parts: n, size: raw.length };
        for (var i = 0; i < n; i++) (function (i) { go = go.then(function () { return coPost("template&at=" + at + "&part=" + i, raw.subarray(i * PART, (i + 1) * PART)); }); })(i);
      }
      metas[w[0]] = meta;
    });
    if (bad) return Promise.reject(bad);
    return go.then(function () {
      var names = {}; CO.NAMES.forEach(function (k) { if (o[k]) names[k] = o[k]; });
      var ll = coLogos(r), main = Math.max(0, ll.map(function (x) { return x.src; }).indexOf(coSrc(r.logo)));
      return coPost("settings", JSON.stringify({ names: names, colours: o.colours || null, logos: ll.length ? ll : null, main: main, emblem: r.emblem ? { name: r.emblem.name, svg: r.emblem.svg } : null, gpic: r.gpic ? { name: r.gpic.name, src: r.gpic.src, w: r.gpic.w, h: r.gpic.h } : null, spics: Array.isArray(r.spics) && r.spics.some(Boolean) ? r.spics.map(function (x) { return x ? { name: x.name, src: x.src, w: x.w, h: x.h } : null; }) : null, cover: metas.cover, closing: metas.closing, canvas: o.canvas || null, basics: o.basics || null, dash: o.dash || null, data: o.data || null, file: o.file || null, sects: o.sects || null, app: o.app === 1 ? 1 : null, terms: o.terms || null, ops: o.ops || null, admin: CO.admin.own(), site: CO.site.own() }));
    }).then(function (j) { if (r.cover) r.cover.tpl = metas.cover; if (r.closing) r.closing.tpl = metas.closing; return { at: j.company.at }; });
  }
  // busy: a theme's editing screen open (a change may still be waiting to be kept), or a presentation running
  function coBusy() { var d = document.documentElement; return d.hasAttribute("data-ed") || !!(PORTAL.editor && PORTAL.editor.current && PORTAL.editor.current()) || PORTAL.presenting(); }
  function coTake(st) {                                               // the store's stamp of the company's settings, or none
    if (!CO || !st || typeof st.at !== "string" || !st.at || st.at === coStamp() || coTaking) return;
    if (coBusy()) return;                                             // not under a window or a presentation: at the next look
    try { if (sessionStorage.getItem(CO_AT) === st.at) return; } catch (e) {}   // tried in this visit already: never a second fresh start for one stamp
    coTaking = true;
    var get = function (u) { return fetch(u, { credentials: "same-origin" }); };
    get("/api/store?company=settings").then(function (r) { return r.ok ? r.json() : null; }).then(function (j) {
      var c = j && j.company; if (!c || c.at !== st.at) return null;
      if (c.cleared) return { o: {}, r: {}, had: !!(CO.own() || coRec) };
      var o = {}, r = {}, carried = false, nm = c.names && typeof c.names === "object" ? c.names : {};
      CO.NAMES.forEach(function (k) { var v = String(nm[k] || "").replace(/\s+/g, " ").trim().slice(0, 80); if (v) o[k] = v; });
      if (c.colours && /^#[0-9A-Fa-f]{6}$/.test(c.colours.brand || "")) o.colours = c.colours;
      var bs = CO.basics(c.basics); if (bs) o.basics = bs;                                                       // Basics, while the theme's slides set their own (step DT1)
      if (c.app === 1) o.app = 1;                                                                                // it was chosen in Settings, so it dresses the app here too (observation 464)
      var DLK = PORTAL.dlook, dh = DLK && DLK.dash(c.dash), dt = DLK && DLK.data(c.data); if (dh) o.dash = dh; if (dt) o.data = dt;      // its sections Dashboards and Data, while each sets its own (step DT3)
      var fk = PORTAL.filelook && PORTAL.filelook.fileKeep(c.file); if (fk) o.file = fk;                         // its section Downloaded file, while it sets its own (step DT4)
      var sk = PORTAL.core && PORTAL.core.sectsKeep(c.sects); if (sk) o.sects = sk;                              // the sections the core engine's table adds, while each sets its own (step DT5)
      if (c.terms && typeof c.terms === "object" && !Array.isArray(c.terms)) o.terms = c.terms;                // words only: the page cleans them (templates/brand.js, terms)
      if (Array.isArray(c.ops)) o.ops = c.ops;                                                                   // the blocks of Ops KPIs: the page cleans them (templates/brand.js, ops)
      if (c.site && typeof c.site === "object" && !Array.isArray(c.site)) o.site = c.site;                     // the app's own web address (step DM2): the page cleans it (templates/brand.js, site.clean)
      if (c.admin && typeof c.admin === "object" && !Array.isArray(c.admin)) o.admin = c.admin;                // Admin Control's switches (plan step OL0): the page cleans them (templates/core.js, clean)
      if (coSrc(c.logo)) r.logo = { name: String(c.logo.name || "Logo"), src: coSrc(c.logo) };
      var ll = coLogos({ logos: Array.isArray(c.logos) ? c.logos : [] });                                         // the theme's logos, the main one the logo
      if (ll.length) { r.logos = ll; r.logo = ll[Math.min(ll.length - 1, Math.max(0, Math.floor(+c.main || 0)))]; }
      if (c.gpic && CO_LOGO.test(c.gpic.src || "")) r.gpic = { name: String(c.gpic.name || "Picture").slice(0, 120), src: c.gpic.src, w: +c.gpic.w || 1600, h: +c.gpic.h || 900 };
      if (Array.isArray(c.spics)) { var sps = c.spics.slice(0, 8).map(function (x) { return x && CO_LOGO.test(x.src || "") ? { name: String(x.name || "Picture").slice(0, 120), src: x.src, w: +x.w || 800, h: +x.h || 600 } : null; }); if (sps.some(Boolean)) r.spics = sps; }      // the pictures shapes show (item w)      // the picture on the slides' ground
      if (c.emblem && typeof c.emblem.svg === "string") { var sv = CO.clean(c.emblem.svg); if (/<svg[\s>]/i.test(sv)) r.emblem = { name: String(c.emblem.name || "Emblem"), svg: sv }; }
      // the theme's look and its three canvases: values only, cleaned by the page's own rule (templates/canvas.js); a slide plan the store
      // kept from a page of before plan step S9 is carried into canvases as it is taken, by the canvas's own rule (PORTAL.canvas.carry.theme,
      // which reads each of its values by its name: the plan's own cleaners went with the old theme screen at plan step D1)
      var cv = c.canvas && PORTAL.canvas ? PORTAL.canvas.clean(c.canvas, "theme") : null; if (cv && (cv.look || cv.cover || cv.main || cv.closing)) o.canvas = cv;
      else if (c.plan && typeof c.plan === "object" && !Array.isArray(c.plan) && PORTAL.canvas && PORTAL.canvas.carry) { var pc = thCarryOne({ plan: c.plan }, r); if (pc) { o.canvas = pc; carried = true; } }
      // the files: a cover and a closing slide of the theme's own; one this browser has already is not asked for again
      function file(t) {
        var parts = [], go = Promise.resolve();
        for (var i = 0; i < t.parts; i++) (function (i) { go = go.then(function () { return get("/api/store?company=template&at=" + t.at + "&part=" + i); }).then(function (x) { if (!x.ok) throw new Error("part"); return x.arrayBuffer(); }).then(function (b) { parts.push(new Uint8Array(b)); }); })(i);
        return go.then(function () { var n = parts.reduce(function (a, b) { return a + b.length; }, 0), all = new Uint8Array(n), at = 0; parts.forEach(function (b) { all.set(b, at); at += b.length; }); return all; });
      }
      var chain = Promise.resolve();
      [["cover", c.cover], ["closing", c.closing]].forEach(function (w) {
        var t = w[1], have = coRec && coRec[w[0]];
        if (!t || typeof t !== "object" || !(t.parts >= 1 && t.parts <= 8)) return;
        if (have && have.tpl && have.tpl.at === t.at) { r[w[0]] = have; return; }
        chain = chain.then(function () { return file(t); }).then(function (all) { return CO.one(all, w[0], t.name); }).then(function (data) { r[w[0]] = { name: t.name, data: data, tpl: t }; });
      });
      return chain.then(function () { return { o: o, r: r, had: true, carried: carried }; });
    }).then(function (got) {
      if (!got || coBusy()) return;                                   // a window or the editing screen opened meanwhile: taken at the next look
      var keep = Object.keys(got.r).length ? (got.r.when = st.at, IN.keep(got.r, "company")) : IN.forget("company");
      return keep.then(function () {
        var ad0 = got.o.admin; delete got.o.admin; try { if (ad0) localStorage.setItem(CO.admin.KEY, JSON.stringify(ad0)); else localStorage.removeItem(CO.admin.KEY); } catch (e) {}      // Admin Control's switches have a name of their own (plan step OL0)
        var sf0 = got.o.site ? CO.site.foot(got.o.site) : null; if (sf0) got.o.file = footInto(got.o.file, sf0);      // the foot's words of settings shared before step TH-F, into the theme they come with
        var si0 = got.o.site ? CO.site.clean(got.o.site) : null; delete got.o.site; try { if (si0 && Object.keys(si0).length) localStorage.setItem(CO.site.KEY, JSON.stringify(si0)); else localStorage.removeItem(CO.site.KEY); } catch (e) {}      // the web address too (step DM2)
        if (Object.keys(got.o).length) localStorage.setItem(CO.KEY, JSON.stringify(got.o)); else localStorage.removeItem(CO.KEY);
        // a slide plan carried as it was taken is a line of the activity trail, as a carry at boot is (thCarry; docs/plan-editor.md, section 4)
        if (got.carried) { var st2 = thRead(), e2 = thOf(st2, st2.def); wrote("Design theme carried to the canvas: " + (e2 ? e2.name : "My theme")); }
        localStorage.setItem(CO_AT, st.at); try { sessionStorage.setItem(CO_AT, st.at); } catch (e) {}
        if (got.had) location.reload();
      });
    }).then(null, function () { try { sessionStorage.setItem(CO_AT, st.at); } catch (e) {} }).then(function () { coTaking = false; });
  }
  // ---- Design themes (the owner, 8 December 2026: "instead of your company, we will rename it as theme... create a new theme,
  // as many themes as the user wants. One theme can be set as default"). A theme is everything the settings screen sets (names,
  // colours, the look, logos, a cover and a closing slide): values and files, never code. **The default theme is the one in force**: its
  // settings are `portal.company` and its files the record "company", exactly as before there were themes, so brand.js, the
  // shared store and a downloaded file need nothing. Every other theme waits under its own name: its settings in the list
  // (`portal.themes`: { def, list: [{ id, name, co }] }), its files as the record "theme:<id>". Making another theme the default
  // swaps the two. "Standard" is the build's own look: always there, fixed, to be duplicated. A new theme is a copy of the default.
  var TH_KEY = "portal.themes", TH_STD = "std";
  function thId() { var x = ""; while (x.length < 7) x += Math.random().toString(36).slice(2); return "t" + x.slice(0, 7).replace(/[^a-z0-9]/g, "a"); }
  function thName(v, d) { v = String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, 60); return v || d; }
  function thWrite(st) { try { localStorage.setItem(TH_KEY, JSON.stringify({ v: 1, def: st.def, list: st.list })); } catch (e) {} }
  function thRead() {
    var k = null, st = { def: TH_STD, list: [] }, seen = {};
    try { k = JSON.parse(localStorage.getItem(TH_KEY) || "null"); } catch (e) {}
    if (k && typeof k === "object" && Array.isArray(k.list)) k.list.forEach(function (t) {
      if (!t || typeof t !== "object" || !/^t[a-z0-9]{7}$/.test(t.id || "") || seen[t.id]) return; seen[t.id] = 1;
      var e = { id: t.id, name: thName(t.name, "Theme") }; if (t.co && typeof t.co === "object" && !Array.isArray(t.co)) e.co = t.co; st.list.push(e);
    });
    if (k && seen[k.def]) st.def = k.def;
    // settings in force while the built-in look is the default (kept before there were themes, put back from a backup, taken
    // from the shared store): they are a theme of the user's, and the default
    if (st.def === TH_STD && CO && (CO.own() || coRec)) { var id = thId(); st.list.push({ id: id, name: "My theme" }); st.def = id; thWrite(st); }
    st.list.forEach(function (e) { if (e.id === st.def) delete e.co; });      // the default's settings are the ones in force
    return st;
  }
  function thOf(st, id) { return st.list.filter(function (e) { return e.id === id; })[0] || null; }
  // A new theme starts with the house theme's values (the owner, 8 December 2026, item a: "New theme will always, when not
  // copied from existing theme, by default, have Madav theme colors and details. It gets overwritten based on the uploaded
  // template, or the user can manually change"; no template since plan step D2): its brand colour is the house theme's accent
  // (PORTAL.theme, the app's one look) and its slides' texts are written as that theme has them; no logo, no cover or closing slide
  // of anyone's. Duplicate gives
  // `from`, and the new theme is then a copy of that one, with its files. -> a promise of its id
  function thHouse() {
    var h = PORTAL.theme || {};
    // its cover and closing slide the house's own, its main page the house's as the house theme writes a slide's words (item a), as
    // canvases (plan step S9: PORTAL.canvas.carry.theme on a theme that started on the house theme and sets nothing)
    var o = { canvas: PORTAL.canvas.carry.theme({ plan: { house: 1 } }, { theme: h }) }; if (/^#[0-9A-Fa-f]{6}$/.test(h.accent || "")) o.colours = { brand: String(h.accent).toUpperCase() };
    return o;
  }
  // ---- the design theme the sample content brings (round step R1; the owner, 11 December 2026: "[The first company] is just an example
  // Scenario. This is a Madav application"; "Madav by default, [the first company] as a theme"). The build hands over the name, the brand
  // colours and the logo of the company the sample content is written for (block sm-data, engine/build/sample.py: read from the
  // sample's own settings file; no company is named here). Once per browser it is added to the design themes as an ordinary
  // theme under that name: the house's Cover, Main and Closing with its logo in their logo boxes, its colours as the theme's.
  // Never the default, never in force by itself: a slide or a presentation wears it when it is chosen. Renamed, changed or
  // removed like any theme; removed, it stays removed ("portal.sample" says it was given once).
  var TH_SAMPLE = "tsample0", TH_GIVEN = "portal.sample";
  function thSample() {
    var s = (blockOf("sm-data") || {}).theme; if (!CO || FILE || viewer() || !s || typeof s !== "object" || !PORTAL.canvas) return;
    try { if (localStorage.getItem(TH_GIVEN)) return; } catch (e) { return; }
    var name = thName(s.name, ""), st = thRead(); if (!name || thOf(st, TH_SAMPLE)) return;
    var co = thHouse(), lg = s.logo && typeof s.logo === "object" && CO_LOGO.test(s.logo.src || "") ? { name: thName(s.logo.name, "Logo"), src: s.logo.src } : null;
    if (s.colours && /^#[0-9A-Fa-f]{6}$/.test(s.colours.brand || "")) co.colours = JSON.parse(JSON.stringify(s.colours));
    if (lg && co.canvas) ["cover", "main", "closing"].forEach(function (w) { ((co.canvas[w] || {}).objs || []).forEach(function (q) { if (q.k === "logo") q.lg = 0; }); });
    return (lg ? IN.keep({ logos: [lg], logo: lg }, "theme:" + TH_SAMPLE) : Promise.resolve()).then(function () {
      var now = thRead(); if (thOf(now, TH_SAMPLE)) return;
      now.list.push({ id: TH_SAMPLE, name: name, co: co }); thWrite(now);
      try { localStorage.setItem(TH_GIVEN, "1"); } catch (e) {}
      wrote("Design theme given with the sample content");
    }).then(null, function () {});
  }
  function thCopy(name, from) {
    var st = thRead(), id = thId(), src = thOf(st, from), co = !from ? thHouse() : from === st.def ? CO.own() : src ? src.co : null;
    while (thOf(st, id)) id = thId();
    return (from ? thWhole(st, from) : Promise.resolve(null)).then(function (rec) {      // with its band (step DT2: "Duplicate copies the band"); a new theme has none of its own: the house's, following its Basics
      var e = { id: id, name: name }; if (co && Object.keys(co).length) { e.co = JSON.parse(JSON.stringify(co)); delete e.co.app; if (!Object.keys(e.co).length) delete e.co; }      // a copy is not the theme chosen in Settings (`app`, below)
      return (rec ? IN.keep(rec, "theme:" + id) : Promise.resolve()).then(function () { st.list.push(e); thWrite(st); wrote("Design theme made: " + name); return id; });
    });
  }
  // A theme deleted (never the default): its line of the list and its files, its band among them (step DT2), and nothing else: what wears it
  // keeps its key and is drawn in the default's until a theme of that key stands again, and the shared store holds the default theme alone.
  // -> a promise of what gives it back whole (step FX19, observation 482), null where nothing was deleted: the files first, then the line, where it stood
  // among those that are there now, so another tab never reads a theme without its files. It throws in words where the browser keeps it no more
  function thRemove(id) {
    var st = thRead(), e = thOf(st, id); if (!e || id === st.def) return Promise.resolve(null);
    var kind = "theme:" + id, before = st.list.slice(0, st.list.indexOf(e)).map(function (x) { return x.id; }), rec = null;
    st.list = st.list.filter(function (x) { return x !== e; }); thWrite(st); wrote("Design theme removed: " + e.name);
    // files that could not be read stay where they are (step HF12): its Undo then gives back the line, and the theme has them again
    return bandQ.then(function () { return recSure(kind); }).then(function (r) { rec = r; return IN.forget(kind); }).then(null, function () {}).then(function () {
      return function () {
        return (rec ? IN.keep(rec, kind) : Promise.resolve()).then(function () {
          var now = thRead(), at = 0; now.list.forEach(function (x, i) { if (before.indexOf(x.id) >= 0) at = i + 1; });
          now.list.splice(at, 0, e); localStorage.setItem(TH_KEY, JSON.stringify({ v: 1, def: now.def, list: now.list })); wrote("Design theme brought back: " + e.name);
        }).then(function () { return thAgain([id]); }, function () { IN.forget(kind).then(null, function () {}); throw new Error("It could not be brought back: this browser has no room left."); });
      };
    });
  }
  // themes that stand again: their files read, and what wears them on the page shown drawn in them (a slide's or a show's screen draws itself)
  function thAgain(ids) {
    return Promise.all(ids.map(slWearOf)).then(function () { if (begun && !coBusy() && mounted[current] && mounted[current].show) mounted[current].show(); }, function () {});
  }
  // ... in another tab too, which may have been opened while they were gone
  if (CO && !FILE) window.addEventListener("storage", function (ev) {
    if (ev.key !== TH_KEY) return;
    function ids(v) { try { return JSON.parse(v).list.map(function (x) { return x.id; }); } catch (x) { return []; } }
    var was = ids(ev.oldValue), came = ids(ev.newValue).filter(function (id) { return was.indexOf(id) < 0; }); if (came.length) thAgain(came);
  });
  function thRename(id, name) { var st = thRead(), e = thOf(st, id); if (e && thName(name, "") && thName(name, "") !== e.name) { e.name = thName(name, e.name); thWrite(st); } }
  // Another theme becomes the default: the one in force goes under its own name, the chosen one comes into force.
  // -> a promise of whether the page must be opened afresh (false when the two look the same: a copy just made)
  // THE THEME CHOSEN DRESSES THE APP (observation 464 b; the owner, 22 December 2026: "when in settings, if the user chooses a theme ...
  // the band color, title font, and reading font are what get applied across the application"; "Yes, replace it"; "Stay Madav until
  // chosen again"). Choosing a theme (Settings' dropdown, a theme's star, the editing screen's Default switch) writes `app: 1` on the
  // values that come into force: the one mark PORTAL.brand.dress reads. It stands with the default theme's values, so it is sent with the
  // company's settings and every browser that takes them is dressed too; nothing writes it but a choice made here, so a theme that was
  // the default before that build dresses nothing until it is chosen. The theme that already is the default may be chosen again: that
  // gives it the mark, and gives the theme back after a change by hand. Standard has no values and no mark: Madav's own colour and
  // fonts. A choice lets what this browser set by hand in Settings give way (`appChosen`); `o.swap` is the app's own swap of the
  // built-in look for its copy as that copy is opened to be changed: it is marked, since the app goes on following the default theme,
  // but nothing set by hand gives way
  function thDefault(id, o) {
    var st = thRead(), old = st.def, oe = thOf(st, old), ne = thOf(st, id); if (id !== TH_STD && !ne) return Promise.resolve(false);
    var oldCo = CO.own(), newCo = ne && ne.co ? ne.co : null, chosen = function () { if (!(o && o.swap)) appChosen(); else appWear(); };
    if (id === old) {                                                 // the default chosen again: it dresses the app from now on
      if (id === TH_STD || (oldCo && oldCo.app === 1)) { chosen(); return Promise.resolve(false); }
      var mk = Object.assign({}, oldCo || {}, { app: 1 }), put = function () { localStorage.setItem(CO.KEY, JSON.stringify(mk)); wrote("The app wears the design theme: " + (ne ? ne.name : "")); chosen(); return false; };
      if (!shared.on) return Promise.resolve().then(put);
      return recSure("company").then(function (r) { return coSend(mk, r || {}); }).then(function (x) { try { localStorage.setItem(CO_AT, x.at); } catch (e) {} return put(); },
        function (e) { throw new Error(e && e.words ? e.message : "The shared store could not be reached. Nothing was changed."); });
    }
    if (ne) newCo = Object.assign({}, newCo || {}, { app: 1 });
    if (oldCo && oldCo.app) { oldCo = Object.assign({}, oldCo); delete oldCo.app; }      // the mark stands on the values in force alone
    return bandQ.then(function () { return Promise.all([recSure("company"), recSure("theme:" + id), recSure("hero")]); }).then(function (got) {
      // the two bands swap as the files do (step DT2): the band in force goes to wait with the old default's files (the built-in look's
      // under "theme:std", which holds nothing else), the new default's comes into force under "hero"
      var oldRec = got[0], newRec = got[1], oldBand = got[2] || null, newBand = newRec && newRec.hero ? newRec.hero : null;
      if (newRec) { newRec = Object.assign({}, newRec); delete newRec.hero; if (id === TH_STD || !recAny(newRec)) newRec = null; }
      var oldOut = Object.assign({}, old === TH_STD ? {} : oldRec || {}); if (oldBand) oldOut.hero = oldBand;
      function here() {
        return (oe || old === TH_STD ? (recAny(oldOut) ? IN.keep(oldOut, "theme:" + old) : IN.forget("theme:" + old)) : Promise.resolve()).then(function () {
          return newRec ? IN.keep(newRec, "company") : IN.forget("company");
        }).then(function () { return newBand ? IN.keep(newBand, "hero") : IN.forget("hero"); }).then(function () {
          if (oe && oldCo && Object.keys(oldCo).length) oe.co = oldCo;
          if (newCo && Object.keys(newCo).length) localStorage.setItem(CO.KEY, JSON.stringify(newCo)); else localStorage.removeItem(CO.KEY);
          if (ne) delete ne.co; st.def = id; thWrite(st); wrote("Default design theme: " + (ne ? ne.name : "Standard"));
          return IN.forget("theme:" + id).then(null, function () {});
        }).then(function () {
          // the slides wear the new default at once (applyTheme); only what the page reads as it opens needs a fresh page: the names, the
          // colours, the words of the trade, the blocks of Ops KPIs (brand.js), an emblem and the main logo (the front page's band shows
          // it and reads it as the page opens; decision 217)
          coRec = newRec || null; heroUse(newBand);
          var nm = function (o) { o = o || {}; return JSON.stringify([o.name, o.short, o.product, o.productShort, o.currency, o.colours, o.terms, o.ops]); };
          var lg = function (r) { return coSrc(r && r.logo); };
          var again = nm(oldCo) !== nm(newCo) || !!(oldRec && oldRec.emblem) || !!(newRec && newRec.emblem) || lg(oldRec) !== lg(newRec);
          if (!again) { applyTheme(); document.dispatchEvent(new Event("portal.hero")); }      // the front page draws the new default's band
          chosen();                                                   // the app takes its Brand colour and its two fonts (observation 464); a fresh page reads them as it opens
          return again;
        });
      }
      if (!shared.on) return here();
      // with the shared store the default is everyone's: sent first, as Save sends it
      var sent = newCo || newRec ? coSend(newCo || {}, newRec || {}).then(function (x) { return x.at; }) : coPost("settings", JSON.stringify({ cleared: true })).then(function (j) { return j.company.at; });
      return sent.then(function (at) { try { localStorage.setItem(CO_AT, at); } catch (e) {} return here(); }, function (e) { throw new Error(e && e.words ? e.message : "The shared store could not be reached. Nothing was changed."); });
    });
  }
  var TH_IC = { star: ["M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z"], edit: ["M4 20h4L19 9l-4-4L4 16z", "M13 7l4 4"], dup: ["M9 9h11v11H9z", "M5 15H4V4h11v1"], bin: ["M4 7h16", "M9 7V4h6v3", "M6 7l1 13h10l1-13", "M10 11v5", "M14 11v5"] };
  // the logo a theme's tile shows (step TH-C, observation 466: "show the logo from basics for the respective theme"): the one its band
  // wears (`bandWear`: Basics' logo, else the theme's main logo); the built-in look the house's. A logo too pale to be read on white
  // stands on the theme's own dark colour; a picture with a ground of its own (no see-through part) stands as it is
  function thLogo(box, id) {
    bandOf(id, { band: {} }).then(function (B) {
      var src = B.std ? B.given.logo || PORTAL.mark || "" : B.wear ? B.wear.logo : "";
      box.classList.toggle("none", !src); if (!src) { box.textContent = "Logo"; box.title = "This theme has no logo yet. Add one in its Basics"; box.setAttribute("aria-label", box.title); return; }
      box.appendChild(el("img", { src: src, alt: "", draggable: "false" }));
      return PORTAL.colour.hard(src, ["#FFFFFF"]).then(function (v) { if (v) box.style.background = B.deep; });
    }).then(null, function () {});
  }
  function thOpen() {
    if (!CO || viewer()) return;
    PORTAL.win.shut("#th-win");
    var list = el("ol", { class: "th-rows", id: "th-rows" }), note = el("small", { class: "th-note", role: "status" }), shutIt = function () { w.close(); }, w, busy = false, backs = 0, delAt = 0, delBox = null, let1 = false, hold = false, last = null, late = false;
    function tell(t, bad) { note.textContent = t || ""; note.classList.toggle("bad", !!bad); }
    function noKeep(e) { return e && e.message === IN.NOTREAD ? e.message : "This browser does not let the page keep files here. Nothing was changed."; }
    var HELD_BACK = "The press right after it was held back, so that a double click deletes one theme alone: press Delete again for the next.";
    // The list closes up under the pointer as a theme goes, and the window with it: the second press of a double click would delete the next
    // theme (step FX20), open one, or shut the window, whatever has come to stand there (step WK-A). So the press that stands where the Delete
    // before stood is held back before anything there hears it: on a Delete within 400 ms of the last press there or as the second of a slower
    // double click, on anything else within a second, for nobody means to open or shut what has only just come there; on the message at the
    // foot, whose Undo may stand there on a phone, within the 400 ms of a double tap alone (which would undo itself): after that Undo is
    // meant. It is never swallowed: the message at the foot, in sight on a phone too, says why and what to do beside its Undo, and the next press on a Delete there deletes
    function here(e) {
      if (!delBox || e.clientX < delBox.left || e.clientX > delBox.right || e.clientY < delBox.top || e.clientY > delBox.bottom) return false;
      var on = function (q) { return !!(e.target.closest && e.target.closest(q)); }, bin = on("#th-rows .th-x");
      return !(let1 && bin) && Date.now() - delAt < (on("#said") || (bin && e.detail < 2) ? 400 : 1000);
    }
    function after(e) {
      if (!e.isTrusted) return;
      if (e.type === "pointerdown") { hold = here(e); if (hold) e.stopImmediatePropagation(); return; }
      if (!hold && e.detail > 1) hold = here(e);
      if (!hold || (e.type === "click" && !e.detail)) return;
      e.preventDefault(); e.stopImmediatePropagation(); if (e.type !== "click") return;
      hold = false; let1 = true; delAt = Date.now(); late = true; if (!busy) sayGone();
    }
    var HEARD = ["pointerdown", "mousedown", "mouseup", "click"]; HEARD.forEach(function (k) { window.addEventListener(k, after, true); });
    // `waits`: a button that is never dropped while something is being kept: it sees to it itself that it follows (Delete, step WK-A)
    function ib(cls, tip, ic, fn, waits) { var b = el("button", { type: "button", class: "ib " + cls, title: tip, "aria-label": tip }, [icon(ic)]); b.addEventListener("click", function (e) { if (!busy || waits) fn(e); }); return b; }
    // a click on a theme opens it on the editing screen (templates/editor.js: its cover, main page and closing). The built-in look is
    // fixed: a click on it makes a copy to change ("My theme", the default when the built-in look was: nothing on the slides changes
    // until something is set) and opens that
    function edit(id) {
      busy = true; tell("");
      thEditNew(id).then(function (h) { busy = false; if (h) shutIt(); else tell("This theme could not be opened.", true); }, function (e) { busy = false; tell(noKeep(e), true); });
    }
    // a theme's tile, the design system's card (step TH-C, observation 466: "Madav card size"): its logo, its name, and star, change, copy
    // and delete always in sight. That the slides, the front page and the app wear the default is said by its star
    function paint() {
      var st = thRead(); list.textContent = "";
      [{ id: TH_STD, name: "Standard", std: true }].concat(st.list).forEach(function (t) {
        var def = t.id === st.def;
        var worn = def && (t.std || !!CO.dress());                  // the default dresses the app; one that was the default before observation 464 does once it is chosen again
        var star = ib("th-star" + (def ? " on" : ""), def ? (worn ? "The default theme: the slides, the front page and the app wear it" : "The default theme. Choose it again: the application takes its Brand colour and its two fonts") : "Make this the default", TH_IC.star, function () {
          busy = true; tell("");
          thDefault(t.id).then(function (again) {
            busy = false; if (!again) { paint(); return; }
            // the colours differ, so the page opens afresh, and here again (step FX19): once an Undo pressed meanwhile has been answered
            (function go() { if (backs) { setTimeout(go, 40); return; } var top = Math.round(w.body.scrollTop); shutIt(); thFresh("star:" + t.id + ":" + top); })();
          }, function (e) { busy = false; tell(e && e.message || "Nothing was changed.", true); });
        }); star.setAttribute("aria-pressed", String(def));
        // the name: a double click turns it into the field where it stands, by the one rule of naming in place (PORTAL.inplace; the owner's
        // tile has no Rename button); by the keyboard and a screen reader a press of it (Enter, Space) or F2. The built-in look keeps its name
        var name = t.std ? el("span", { class: "th-name cd-n", title: "The build's own look", text: t.name }) : el("button", { type: "button", class: "th-name cd-n", title: "Double-click to rename" }, [el("span", { translate: "no", text: t.name })]);
        function ren() {
          if (busy) return; var byKey = document.activeElement === name;
          PORTAL.inplace.edit(name, { was: t.name, max: 60, cls: "th-in", id: "th-name-in", label: PORTAL.shell.lang ? PORTAL.shell.lang.t("Name of the theme") : "Name of the theme",
            keep: function (v) { thRename(t.id, v); t.name = (thOf(thRead(), t.id) || t).name; name.firstChild.textContent = t.name; return true; }, empty: function (w) { tell(w, true); },
            done: function () { if (byKey && document.activeElement === document.body) name.focus({ preventScroll: true }); } });
        }
        if (!t.std) { name.addEventListener("dblclick", ren); name.addEventListener("click", function (e) { if (!e.detail) ren(); }); name.addEventListener("keydown", function (e) { if (e.key === "F2") { e.preventDefault(); ren(); } }); }
        // its logo opens the theme (a theme opens on its Basics, where a missing logo is given)
        var logo = el("button", { type: "button", class: "th-logo", title: t.std ? "Open its options: a copy is made to change, the built-in look stays" : "Open this theme's options" });
        logo.setAttribute("aria-label", logo.title); logo.addEventListener("click", function () { if (!busy) edit(t.id); }); thLogo(logo, t.id);
        var bin = ib("th-x", t.std ? "Standard cannot be deleted" : def ? "The default theme cannot be deleted" : "Delete this theme", TH_IC.bin, function (e) {
          // a press on another theme's Delete, however soon, is that theme's Delete (step WK-A, the full walk's fault A4); the press right after it
          // at its own place never comes this far (`after`); the keys have no such press
          delAt = e.detail ? Date.now() : 0; delBox = e.detail ? bin.getBoundingClientRect() : null; let1 = false; last = null; late = false; var byKey = bin.matches(":focus-visible"); tell("");
          (function go() {
            if (busy) { if (w.el.isConnected) setTimeout(go, 40); return; }      // the Delete before is still being kept: this one follows it, never dropped
            busy = true; thRemove(t.id).then(function (back) { busy = false; paint(); if (back) gone(t, back, byKey); });
          })();
        }, true); bin.disabled = def || !!t.std;
        var acts = el("div", { class: "th-acts" }, [star, ib("th-edit", t.std ? "Change a copy of it" : "Change this theme", TH_IC.edit, function () { edit(t.id); }),
          ib("th-dup", "Copy this theme", TH_IC.dup, function () { busy = true; thCopy(thName((t.std ? "Standard" : t.name) + " copy", "Theme"), t.id).then(function () { busy = false; paint(); }, function (e) { busy = false; tell(noKeep(e), true); }); }), bin]);
        list.appendChild(el("li", { class: "th-row cd" + (def ? " def" : "") + (t.std ? " std" : ""), "data-id": t.id, "aria-labelledby": "th-n-" + t.id }, [logo, el("div", { class: "th-nm", id: "th-n-" + t.id }, [name]), acts]));
      });
    }
    // what the foot says of the last theme deleted, and of the press right after it that was held back (`late`): two lines of one message
    function sayGone() {
      if (!last) return; PORTAL.said.say("Theme deleted: " + last.name + (late ? "." : ""), { here: true, as: "themes", undo: last.undo });
      if (late) PORTAL.said.say(HELD_BACK, { here: true, as: "themes-held" });
    }
    // a theme deleted is said at the foot with its way back, as the home says it (step FX19, observation 482); by the keyboard the focus goes to that Undo
    function gone(t, back, byKey) {
      last = { name: t.name, undo: function () {
        backs++; last = null;
        (function go() {
          if (busy) { setTimeout(go, 40); return; }                    // a copy or a new default is being kept: the list is written after it
          busy = true; back().then(function () { if (w.el.isConnected) { paint(); thSeat(t.id, ".th-x"); } }, function (e) { say(e.message); }).then(function () { busy = false; backs--; });
        })();
      } };
      sayGone();
      var u = byKey && document.getElementById("said-undo"); if (u) u.focus({ preventScroll: true });
    }
    // a new theme starts with the house's cover, main page and closing (thHouse) and opens on the editing screen, named as typed (else
    // "New theme", numbered while that name is taken)
    var nn = el("input", { type: "text", id: "th-new-name", maxlength: "60", placeholder: "Name of a new theme", "aria-label": "Name of a new theme" });
    var add = tb("New theme", "pz-go", function () {
      if (busy) return; var st = thRead(), names = st.list.map(function (e) { return e.name; }), base = thName(nn.value, PORTAL.shell.lang ? PORTAL.shell.lang.t("New theme") : "New theme"), t0 = base, k = 2;
      if (!nn.value.trim()) while (names.indexOf(t0) >= 0) t0 = base + " " + k++;
      busy = true; tell("");
      thCopy(t0, null).then(function (id) { busy = false; nn.value = ""; edit(id); }, function () { busy = false; tell("This browser does not let the page keep files here. Nothing was changed.", true); });
    }); add.id = "th-new"; add.insertBefore(el("span", { class: "th-plus", "aria-hidden": "true" }, [icon(["M12 5v14", "M5 12h14"])]), add.firstChild);
    nn.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); add.click(); } });
    paint();
    w = card("Design themes", [el("p", { text: "A theme dresses your slides, the band of your front page and the dashboards that wear it, their tables and their downloaded file too. The star makes a theme the default: the slides wear it, the front page shows its band and the application takes its Brand colour and its two fonts; a dashboard keeps the app's look until a theme is chosen for it." }), list,
      el("div", { class: "sx-new th-new" }, [nn, add]), el("p", { class: "th-hint", text: "A new theme starts in the house look, band and slides; a copy takes everything of its theme, its band too. Double-click a name to rename it." }), note], null, { id: "th-win", cls: "sx-card th-card", closed: function () { HEARD.forEach(function (k) { window.removeEventListener(k, after, true); }); }, full: { key: "themes", id: "th-full" } });
  }
  // one of a theme's keys with the focus, its tile in view: `top`, where the list was scrolled to as it was pressed (the window finds its
  // height a moment after it opens, so nothing is measured then), else as little as brings the tile in
  function thSeat(id, key, top) {
    var li = document.querySelector('#th-win .th-row[data-id="' + id + '"]'); if (!li) return;
    li.querySelector(key).focus({ preventScroll: true }); if (top == null) li.scrollIntoView({ block: "nearest" }); else li.closest(".win-b").scrollTop = top;
  }
  // ---- the editing screen's way to a theme (templates/editor.js, PORTAL.editor; docs/plan-editor.md, step S4). A theme's values and
  // files are read and kept where they always were (the default theme's: portal.company and the record "company"; any other's: its
  // line in portal.themes and the record "theme:<id>"). A theme kept before the canvas is carried from its slide plan by the canvas's
  // own rule (PORTAL.canvas.carry.theme: from the frame it started from, the house's Main, or the frame of a slide template of its own
  // kept before plan step D2, PORTAL.canvas.carry.base) and its canvas is written in its place when it is opened (a theme kept in this
  // browser is carried at boot, thCarry; one taken in since, from a backup, is carried here). "Standard" is fixed: opening it makes a copy
  // ("My theme"), the default when Standard was.
  function thLoad(id) {
    if (!CO || viewer()) return Promise.reject(new Error("Design themes are an editor's."));
    var st = thRead(), e = thOf(st, id); if (!e) return Promise.reject(new Error("This theme is no longer there."));
    var def = id === st.def, values = JSON.parse(JSON.stringify(def ? CO.own() || {} : e.co || {}));
    return bandQ.then(function () { return recSure(def ? "company" : "theme:" + id); }).then(function (rec) { return coReread(rec, def ? "company" : "theme:" + id); }).then(function (rec) {
      rec = rec && typeof rec === "object" ? rec : {};
      var had = !!(values.canvas && typeof values.canvas === "object" && !Array.isArray(values.canvas));
      // a theme kept before the canvas (carried at boot since step S9; one taken in since, from a backup or the shared store, is carried
      // here the same way): its canvas written and its old plan removed
      var canvas = had ? PORTAL.canvas.carry.theme(values, {}) : thCarryOne(values, rec), base = thBase(rec);
      if (!had && canvas) { values.canvas = canvas; delete values.plan; try { thValues(id, values); } catch (x) {} }
      else if (had && "plan" in values) { delete values.plan; try { thValues(id, values); } catch (x) {} }
      // what the theme follows where nothing is set by hand: the same rule on a plan that sets nothing (the frame of a template it kept,
      // else the house's Main; a theme started on the house theme as the house theme writes it). The Look marks a value that differs from
      // it, and its arrow and "Back to the house look" give it back
      var cv = canvas || {}, hs = !!(cv.look && cv.look.house), follows = PORTAL.canvas.carry.theme({ plan: hs ? { house: 1 } : {} }, { base: base, own: !!base, main: -1, gpic: false, theme: PORTAL.theme });
      // a new theme as it was made, nothing changed since (thHouse: the house's slides as the house theme writes them) shows the new
      // theme's banner on the editing screen
      var fresh = hs && JSON.stringify(cv) === JSON.stringify(follows);
      // a slide template a theme kept before plan step D2 was frozen into its canvas (its places and the look of its titles); the editing
      // screen says so once, until its file leaves the record at the next save of the theme's files
      return bandKept(st, id).then(function (band) { return { id: id, name: e.name, def: def, values: values, rec: rec, band: band, canvas: canvas, follows: follows, fresh: fresh, tpl: !!base, built: CO.built() }; });
    });
  }
  function thValues(id, v) {                                          // a theme's values where they are kept; a refusal of the browser is said in words
    var st = thRead(), e = thOf(st, id), T = PORTAL.shell.tabs, h; if (!e) throw new Error("This theme is no longer there.");
    try {      // (written from what the rule of two tabs holds, never from the store's text, as `thNow` reads it, step HF13)
      if (id === st.def) { if (T) T.hand(CO.KEY); if (Object.keys(v).length) localStorage.setItem(CO.KEY, JSON.stringify(v)); else localStorage.removeItem(CO.KEY); }
      else { if (Object.keys(v).length) e.co = v; else delete e.co; h = T ? T.holds(TH_KEY) : null; if (h && Array.isArray(h.list) && thOf(h, id)) { T.hand(TH_KEY); st = { def: h.def, list: h.list.map(function (t) { if (t.id !== id) return t; t = Object.assign({}, t); if (e.co) t.co = e.co; else delete t.co; return t; }) }; } localStorage.setItem(TH_KEY, JSON.stringify({ v: 1, def: st.def, list: st.list })); }
    } catch (x) { throw new Error("This browser does not let the page keep it here (a private window, or storage switched off or full)."); }
  }
  // the theme's values as they stand now, in whichever place they are kept (null: it is gone): what the editing screen joins with what it holds (step HF13). As the rule of two tabs holds
  // them: the store itself may hold for a moment what another tab wrote before it heard of this one's last change (a picture under the number it had: the same picture stood twice on the page)
  function thNow(id) {
    var st = thRead(), e = thOf(st, id), T = PORTAL.shell.tabs, h = e && T ? T.holds(id === st.def ? CO.KEY : TH_KEY) : null, t; if (!e) return null;
    if (h && id !== st.def) { t = Array.isArray(h.list) ? thOf(h, id) : null; h = t ? t.co || {} : null; } return h ? JSON.parse(JSON.stringify(h)) : (id === st.def ? CO.own() : e.co) || {};
  }
  // `values`: a function where another tab may keep the theme meanwhile: asked in the same moment as they are written. `o.was`: the files as the screen last read or kept them; what stands is joined with them in the
  // act of the database that writes (step HF13), so two tabs' pictures and logos both stand -> a promise of { theirs, rec }: the files before and after (null where no file was kept)
  function thSave(id, values, rec, o) {
    var st = thRead(), e = thOf(st, id); if (!e) return Promise.reject(new Error("This theme is no longer there."));
    var kind = id === st.def ? "company" : "theme:" + id, r = rec || {}, T = null, any = false;
    if (o && o.files) delete r.template;                              // a slide template kept before plan step D2: carried into the canvas when opened, read nowhere
    var files = o && o.files ? IN.keep(null, kind, { join: function (got) {
      T = got || {}; r = PORTAL.join.files(o.was || T, r, T).rec; if (T.hero) r.hero = T.hero; else delete r.hero; delete r.template; any = recAny(r); if (!any) return null; r.when = new Date().toISOString(); return r;      // (its band is kept by a way of its own, `bandPut`)
    } }) : Promise.resolve();
    // "App follows at once" (observation 464): a change of the Brand colour or a font of the theme that dresses the app shows on the app
    // as it is kept, unless that colour or font was set by hand in Settings
    // The front page's band follows its theme's Basics at once too: where what it wears changed (the dark shade, the Title font, the
    // Reading font, the logo), the block says the new values and the front page draws its band again
    var worn = kind === "company" ? JSON.stringify(CO.dress()) : "", bandSig = function () { var B = blockOf("fp-data") || {}; return JSON.stringify([B.wear || null, B.logo || ""]); }, wore = kind === "company" ? bandSig() : "";
    return files.then(function () { if (kind === "company" && o && o.files) coRec = any ? r : null; e = thOf(thRead(), id) || e; thValues(id, (typeof values === "function" ? values() : values) || {}); wrote("Design theme changed: " + e.name); if (kind === "company" && JSON.stringify(CO.dress()) !== worn) appWear();
      if (kind === "company") { bandLay(); if (bandSig() !== wore) document.dispatchEvent(new Event("portal.hero")); } return T ? { theirs: T, rec: r } : null; },
      function (x) { throw x && x.message ? x : new Error("This browser does not let the page keep files here (a private window, or storage switched off or full)."); });
  }
  // a cover or a closing slide of a theme's own (plan step S7): its presentation file, whose first slide is the one used, read by the same
  // rules as before (templates/brand.js, `one`: kept whole, its animations and its transition) -> a promise of { name, data, raw }
  function coEnd(kind, f) { return f ? coPic(kind === "closing" ? "closing" : "cover", f) : Promise.reject(new Error("Choose a PowerPoint file.")); }
  // the default theme back to the build's settings, as the old theme screen's button did before plan step D1 deleted it (with the shared store: for everyone)
  function thReset() {
    function here() { return IN.forget("company").then(null, function () {}).then(function () { try { localStorage.removeItem(CO.KEY); } catch (e) {} wrote("Company settings: back to the build's"); location.reload(); }); }
    if (!shared.on) return here();
    return coPost("settings", JSON.stringify({ cleared: true })).then(function (j) { try { localStorage.setItem(CO_AT, j.company.at); } catch (e) {} return here(); }, function (e) { throw new Error(e && e.words ? e.message : "The shared store could not be reached. Nothing was changed."); });
  }
  // the default theme shared with everyone who signs in, when the shared store is on (on Done): what the store keeps today
  function thSend() {
    if (!shared.on) return Promise.resolve();
    return recSure("company").then(function (r) { return coSend(CO.own() || {}, r || {}); }).then(function (x) { try { localStorage.setItem(CO_AT, x.at); } catch (e) {} },
      function (e) { throw new Error(e && e.words ? e.message : "The shared store could not be reached."); });
  }
  // THE WAY BACK FROM A THEME OVER A FRESH PAGE (step TH-C, observation 475: "always back to where the user came from"). A change of the
  // default theme that only a page opened afresh shows (its title, its colours, its main logo) loads the page again; where the theme was
  // opened from is kept over that load as ONE value in this tab's storage (`portal.theme-way`), read once and cleaned here: "themes"
  // (Settings > Design themes) or "star:<theme>:<how far the list was scrolled>" (there too, a theme's star just pressed: step FX19). A slide of one's
  // own keeps nothing: its address is still the page's, and the slide shows there
  var TH_WAY = "portal.theme-way";
  function thFresh(way) {
    if (way) try { sessionStorage.setItem(TH_WAY, way); } catch (e) {}
    say("Applying the colours everywhere…"); setTimeout(function () { location.reload(); }, 60);
  }
  function thCame() {                                                 // the first page is drawn (`begin0`): back where the person came from
    var w = ""; try { w = sessionStorage.getItem(TH_WAY) || ""; sessionStorage.removeItem(TH_WAY); } catch (e) {}
    var s = /^star:([a-z0-9]{3,8}):(\d{1,6})$/.exec(w); if (s) { thOpen(); thSeat(s[1], ".th-star", +s[2]); }
    else if (w === "themes") thOpen();
  }
  function thEditNew(id, o) {                                         // `o` (step DT2): the section to open on, a fresh page that waits, the layer of the screen it is opened over; the way back (step TH-C)
    if (PORTAL.late.due("shell-editor")) return PORTAL.late.of("shell-editor").then(function () { return thEditNew(id, o); });
    if (!CO || viewer() || !PORTAL.editor) return Promise.resolve(null);
    var go = function (x) { var h = PORTAL.editor.open({ mode: "theme", theme: { id: x }, sect: o && o.sect || "", need: !!(o && o.need), old: o && o.old || null, back: o && o.back || null, way: o && o.way || "" }); return h ? h.ready : null; };
    if (id !== TH_STD) return Promise.resolve(go(id));
    var st = thRead(), wasDef = st.def === TH_STD;
    return thCopy("My theme", TH_STD).then(function (nid) { return (wasDef ? thDefault(nid, { swap: true }) : Promise.resolve(false)).then(function () { return go(nid); }); });
  }
  PORTAL.shell.company = CO ? { open: thOpen, kept: function () { return coRec; } } : null;
  PORTAL.shell.themes = CO ? { open: thOpen, drop: thDrop, list: function () { var st = thRead(); return { def: st.def, list: st.list.map(function (e) { return { id: e.id, name: e.name }; }) }; },
    edit: thEditNew, load: thLoad, now: thNow, files: function (id) { return recSure(id === thRead().def ? "company" : "theme:" + id).then(function (r) { return r || {}; }); }, save: thSave, rename: thRename, def: thDefault, fresh: thFresh, reset: thReset, send: thSend, apply: applyTheme, end: coEnd,
    // what a theme's slides wear (its main page with the files it names, its cover and closing designed, its own files of a cover and a
    // closing slide, its colours and its title), for the editing screen's Preview: the same rules as applyTheme
    worn: function (values, rec) { values = values || {}; var c = CO.merged(values); return { theme: wornOf(values, rec), ends: endsOf(values, rec), up: upsOf(rec), colours: c.colours, title: c.product }; },
    // a theme's logo and a slide's: read by the band's one rule (observation 468), so one upload serves the slides and a band that follows
    logo: function (f) { return f ? coPic("logo", f) : Promise.reject(new Error("Choose a picture.")); }, logoAccept: PORTAL.shell.hero.accept, logoTakes: PORTAL.shell.hero.takes, LOGOS: CO_LOGOS } : null;
  PORTAL.shell.pages = { asKept: pgAsKept, fileSaid: fmFileSaid, out: pgOut, opens: pgOpens, download: srcDownload, sheet: srcSheet, figures: pgCells, linked: pgLinked, cellsOf: pgSheet, editable: pgEditable, follows: pgFollows, seen: pgFace, retype: pgAfter(pgRetype), adds: { done: pgAfter(pgAddsDone), left: pgAddsLeft }, names: pgLines, namesAt: pgAfter(pgNamesAt), tables: pgTables, tableAt: pgAfter(pgTableAt), refresh: pgRefresh, column: pgAfter(pgColumn), link: pgAfter(pgLink), drop: pgAfter(pgDrop), max: PG_MAX, kinds: pgAfter(pgKinds), checks: pgAfter(pgChecks), rename: pgAfter(pgRename), unname: pgAfter(pgUnname), sources: srcLead, asked: srcAsked, here: srcHere, from: srcFrom, stamp: srcStamp, dataAt: srcData, source: srcRecord, uses: srcUses, factory: srcFactory, bringSource: function (given, via) { brOpen(given || null, null, false, via || null); }, startEmpty: pgStart, title: pgTitled, fresh: { tab: function (id) { return pgIsNew(id) && pgNew.p.tab ? { of: pgNew.p.tab.of, name: pgNew.p.tab.name } : null; }, left: pgLeft, again: pgStart, drop: function (id) { return IN.unsaved.drop(id); }, call: pgCall, saving: pgSaving, cancel: pgCancel, twice: brAgain, out: brOut, read: brRead }, list: function () { return pgList().filter(function (p) { return pgData(p.id); }); }, apart: function () { return pgApart().filter(function (p) { return pgData(p.id); }); }, none: pgNone, blank: pgBlank, edit: pgEdit, data: pgData, load: pgLoad, state: pgState, brief: pgBrief, make: pgQuiet, versions: vsOpen, reads: pgReads, behind: pgBehind, sourcesAll: pgSources, twin: pgTwin, remove: function (id, stay) { if (slAsk()) pgRemove(id, stay); }, can: function () { return !!(IN && IN.any) && !document.documentElement.hasAttribute("data-file") && !viewer(); } };
  // Copy a data source (step DA4i): `copy(id)` asks (or makes a typed one at once), `copy(id, as)` makes; `copied(id)` the copy's page's sentence, once
  PORTAL.shell.pages.copy = function (id, as) { if (tbTabs(id).length > 1) return tbCopySrc(tbSrc(id)).then(null, pgCopyFail); id = pagesData[id] ? id : tbIds(id)[0]; if (as) return pgCopyNow(id, as); pgCopyAsk(id); }; PORTAL.shell.pages.copyWays = pgCopyWays;
  // one data source with several tabs (step MS1a): what a source's page asks for the row of tabs at the foot of its sheet, and its acts
  PORTAL.shell.pages.tabs = { row: tbRow, add: tbStart, copy: function (id) { return tbCopy(id).then(null, function (e) { if (e && /up to \d+ tabs/.test(e.message)) say(e.message); else pgFail(e); }); }, out: tbOut, move: tbMove, rename: tbRename, source: tbSrc, back: tbBack, fore: tbFore, can: tbLine };
  PORTAL.shell.pages.fold = function (id, f) { return pgFold(id, f).then(null, function (e) { pgFail(e); }); };
  PORTAL.shell.pages.look = function (id, look, sheet, names, adds) { return pgLook(id, look, sheet, names, adds).then(function () { return true; }, function (e) { if (e && e.said) return e.said; pgFail(e); return false; }); };      // the table's look on a data source's page (step DA4e1): kept, or said why not
  PORTAL.shell.pages.copied = function (id) { var n = pgCopied[id]; return n ? "A copy of " + n + ". It stands on its own: nothing that changes " + n + " changes it." : ""; };
