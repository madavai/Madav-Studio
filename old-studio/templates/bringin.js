// The one Bring in window (PORTAL.bringin; plan step OL6 of docs/plan-editor.md, section 17, step OL-4; the owner's observations 250
// and 253): "uploading a file (be it slides, be it dashboard), connecting to a folder, and connecting to Drive: all of these
// functionalities have to be the same. It is just that it is used in slides or dashboards. I don't want two separate solutions for
// slides and dashboards." Chosen: "One Bring in window": one window with three ways (Upload a file, A folder, A drive), opened from
// every place that brings something in; only the last step differs (what is made from it). Since step CS1 (observations 393, 395, 396,
// 398: "three layers just to upload ... All of this has to be a single engine behind it") a place's own Upload, Folder and Drive act at
// once through the same engine (`go`, `buttons`), every dropped file lands through its one drop zone (`zone`), and the window stays only
// where no screen stands under it.
//
// One component of the app. It holds the ONLY file input, the only folder chooser, the only way to a drive's window and the only reader
// of a dropped file in the code: a place never makes a picker or a drop of its own (tests/test_bringin.py fails on one). It owes nothing to what is made: a place says what it
// offers to make and is handed the file; the readers stay the place's (templates/ingest.js, templates/deckin.js, the canvas's).
// Which ways stand on a surface is the core engine's one question (PORTAL.core.allowed of the rows `up`, `fold`, `drive`; Settings >
// Admin Control, observation 275: every row a working switch).
//
//   WAYS                      ["up", "fold", "drive"], in their one order
//   MAKES                     what can be made, each { name, icon, accept, takes }: slides, pic, table, template, source
//                             (a data source by itself, of the surface "data": step DA3d1), data, icon, shape, logo, backup, desc
//   exts(accept)              the endings an accept list names, lower case, each once
//   fits(name, type, accept)  whether a file is one of them (its ending, or its kind where the list names a kind such as image/*)
//   makes(list)               a place's makes cleaned: an id of MAKES, or { id, name?, accept?, takes?, icon?, where? } (a place's
//                             narrower one). A make that is of one surface says so (`where`: slides are of "slides", a dashboard of
//                             "dashboards", a data source of "data"): the ways shown are that surface's, whichever place opened the window
//   makeFor(file, makes, chosen)   the make a file is: the one chosen when it fits, else the first that fits, else ""
//   ways(where, core)         the ways that stand on a surface ("slides" | "data", a data source's own page; "dashboards" asks data too, step DA3d2 | "" for a place of neither: each way on
//                             either surface; one switched off on both is off there too)
//   newest(entries, accept)   the newest file of a folder's entries that fits ({ name, kind, when }), or null
//   takes(makes)              the line that says what the place takes
//   list(handle)              a folder's entries: [{ name, kind, when, size, f }] (a file kept online only: `online`)
//   seam                      { folder: { offer() -> { ok, why } }, drive: { offer() -> { ready: [{ id, name }], unset, line, work,
//                             limits }, file(driveId, accept) -> Promise<{ file, via, folder }> } }: what the shell's parts hand in
//                             (templates/shell/watched.js, templates/shell/drive.js); the walkthrough stands in for a drive there
//   open(opts) -> { el, close() }   the window (one at a time), kept only where no screen stands under it (observation 393). opts:
//     from     the place, a short id (the window's `data-from`)
//     where    "slides" | "dashboards" | "data" | "": the surface asked of the core engine
//     makes    what the place offers to make (the first, or `make`, is chosen as it opens)
//     title, lede   its heading and the line under it, when the place has better words than "Bring in"
//     done(file, make, via)   the file in hand: via { way: "up" | "fold" | "drive", handle?, folder?, drive? }. The window is closed
//              first. A promise that fails says why in a small window of the place's own; the place keeps its own words for that
//     closed() the window went away with nothing chosen
//   go(way, opts)             one click acts at once, with no window (the owner's observations 393, 395, 398: "three layers just to
//                             upload ... Keep it simple: fewer clicks for the user ... All of this has to be a single engine behind it"):
//                             "up" opens the device's own file chooser, "fold" its folder chooser, "drive" the drive's sign-in and
//                             picker; the same makes, done and Admin Control switches as the window. opts as open's, and:
//       keep         { rule, handle, folder(handle, rule), drive(driveId, rule) }: the thing brought in is a source that stays connected:
//                    a folder is watched and a drive's file followed by the source's own rule (Replace or Add, kept on its card)
//       said(words)  where the place says why nothing was done (default the shell's line); busy(on) while a folder or a drive is read
//       drive        the drive's id, when several are ready (default the first)
//     -> false when the way is switched off here (said), else true
//   can(way, where)           { on, ok, why }: whether a way stands on a surface (`on`, Admin Control) and can act in this browser (`ok`;
//                             else `why`, its words: a browser that cannot watch a folder, a drive not set up)
//   buttons(opts)             a place's own Upload, Folder and Drive, each acting at once: [button] of the house's one rail (`.seg-b`,
//                             an icon and its word; opts.id names them <id>-up, -fold, -drive); a way that cannot act here stays in its
//                             place, greyed (`aria-disabled`), its reason on hover and on a tap; a way switched off is not drawn
//   rail(opts)                those buttons in the house's one rail (`.seg bi-own`), for a place's own screen; null where no way stands.
//                             opts.ids names a way's button by the place's own id ({ up: "tp-file" })
//   offer(opts)               a place whose control is one button in a tight spot: its Upload, Folder and Drive as the one rail floating
//                             right under the control (`#bi-pop`, opts.at or the control last pressed), never a window; one way: at once
//   zone(node, o)             the one drop zone: every place that takes a dropped file (observation 396). o: { where (or a function),
//                             take(file, e), at(e) -> the element lit (default the node; null: none), when(e) -> false to let the
//                             event go, said(words), stop (the drop goes no further), veil(on) (a place that shows a sheet over itself) }.
//                             One highlight class (`bi-over`), the first file taken, the Upload switch always asked (`dropWhy`)
//   dropWhy(where)            "" where a file dropped on a place of that surface may land ("slides" | "dashboards" | "data" | "": all), else
//                             the words the place says: every place that takes a dropped file asks it (step AF-A)
(function () {
  "use strict";
  var G = typeof window !== "undefined" ? window : globalThis, P = (G.PORTAL = G.PORTAL || {});
  var WAYS = ["up", "fold", "drive"];
  // What volume the app handles, in one sentence from one place (step DA3p2d, decision 9153; the owner, 21 December 2026, D-9: "Where
  // a file is brought in"): said where a file of figures is brought in (this window's Upload for a data source, and New data
  // source) and in the Help; its figure is the guarded speed measured (docs/reference/data.md), never a limit
  var VOLUME = "Up to about 250,000 rows every click answers at once; larger files are read too and take longer.";
  function volume() { return VOLUME; }
  var DROP_OFF = "Bringing in is switched off here. An administrator turns it on in Settings, Admin Control.";      // the window's own words when every way is off
  // the pictures a place takes, and their words: the one rule of every picture brought in (PORTAL.pictures, step EN11)
  var PICS = P.pictures.ACCEPT, PIC_SAID = P.pictures.TAKES, DATA = ".html,.htm,.json,.csv,.xlsx,.xlsm,.xls,.txt,.tsv,.tab";
  var IC = {
    up: ["M12 16V5", "M7 10l5-5 5 5", "M5 19h14"], fold: ["M4 7h6l2 2h8v10H4z"], drive: ["M4 15h16l-2-9H6z", "M4 15v3h16v-3"],
    slides: ["M3 4h18v12H3z", "M8 20h8", "M12 16v4"], dash: ["M4 19V9", "M10 19V5", "M16 19v-7", "M22 19H2"], pic: ["M4 5h16v14H4z", "M4 15l4-4 4 4 3-3 5 5", "M9 9h.01"],
    table: ["M3 5h18v14H3z", "M3 10h18", "M3 14.5h18", "M10 5v14"], file: ["M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z", "M14 3v5h5"]
  };
  var MAKES = {
    slides: { name: "Slides", icon: IC.slides, where: "slides", accept: ".pptx,.potx,.md,.markdown,.html,.htm,.txt", takes: "A presentation file, a Markdown text or an HTML page" },
    pic: { name: "A picture", icon: IC.pic, accept: PICS, takes: PIC_SAID },
    table: { name: "A table", icon: IC.table, accept: ".xlsx,.xlsm,.xls,.xlsb,.ods,.csv", takes: "A spreadsheet" },
    template: { name: "A template", icon: IC.slides, accept: ".json,application/json", takes: "A template file (.json)" },
    source: { name: "A data source", icon: IC.file, where: "data", accept: ".html,.htm,.json,.csv,.xlsx,.xlsm,.txt,.tsv,.tab", takes: "A spreadsheet, CSV, JSON or a table in HTML" },      // a data source brought in by itself (step DA3d1): its ways are the surface Data's
    data: { name: "A newer file", icon: IC.file, accept: DATA, takes: "A spreadsheet, CSV, JSON or a table in HTML" },
    icon: { name: "An icon", icon: IC.pic, accept: PICS, takes: PIC_SAID },
    shape: { name: "A shape", icon: IC.pic, accept: PICS, takes: PIC_SAID },
    logo: { name: "A logo", icon: IC.pic, accept: ".png,.jpg,.jpeg,.webp,.gif,.apng,.svg,.html,.htm,image/*", takes: "A picture: PNG, JPEG, WebP, GIF or SVG (animated too), or a logo made as a web page (HTML)" },
    backup: { name: "A backup", icon: IC.file, accept: ".json,application/json", takes: "A backup file (.json)" },
    desc: { name: "A description", icon: IC.file, accept: ".json,application/json,.txt", takes: "A description's file (.json or .txt)" }
  };
  function text(t, n) { return typeof t === "string" ? t.replace(/[\u0000-\u001f\u007f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n) : ""; }

  // ---- the rules (pure: values in, values out)
  function parts(accept) { return String(accept || "").toLowerCase().split(",").map(function (x) { return x.trim(); }).filter(function (x) { return x; }); }
  function exts(accept) { return parts(accept).filter(function (x, i, a) { return x.charAt(0) === "." && /^\.[a-z0-9]{1,10}$/.test(x) && a.indexOf(x) === i; }); }
  function fits(name, type, accept) {
    var L = parts(accept); if (!L.length) return true;
    var n = String(name || "").toLowerCase(), t = String(type || "").toLowerCase(), dot = n.lastIndexOf("."), end = dot >= 0 ? n.slice(dot) : "";
    return L.some(function (x) { if (x.charAt(0) === ".") return !!end && x === end; if (/\/\*$/.test(x)) return !!t && t.indexOf(x.slice(0, -1)) === 0; return !!t && t === x; });
  }
  function makes(list) {
    var out = [];
    (Array.isArray(list) ? list : [list]).forEach(function (m) {
      var id = typeof m === "string" ? m : m && typeof m === "object" ? m.id : "", base = MAKES[id] || null, o = m && typeof m === "object" ? m : {};
      if (!/^[a-z][a-z0-9-]{0,19}$/.test(String(id || "")) || out.some(function (x) { return x.id === id; })) return;
      var name = text(o.name, 40) || (base ? base.name : ""); if (!name) return;
      out.push({ id: id, name: name, where: o.where === "slides" || o.where === "dashboards" ? o.where : base && base.where ? base.where : "", icon: Array.isArray(o.icon) ? o.icon : base ? base.icon : IC.file, accept: typeof o.accept === "string" ? o.accept : base ? base.accept : "", takes: text(o.takes, 160) || (base && (typeof o.accept !== "string" || exts(o.accept).every(function (x) { return exts(base.accept).indexOf(x) >= 0; })) ? base.takes : "") });
    });
    return out.slice(0, 6);
  }
  function makeFor(file, list, chosen) {
    var f = file || {}, L = Array.isArray(list) ? list : [], ok = function (m) { return fits(f.name, f.type, m.accept); };
    var c = L.filter(function (m) { return m.id === chosen; })[0]; if (c && ok(c)) return c.id;
    var o = L.filter(ok)[0]; return o ? o.id : "";
  }
  function ways(where, core) {
    // a data source's own page is the third surface (step DA3c2). A dashboard only reads (the owner's D-3, step DA3d2): the Dashboard
    // column of the three rows is a dash, so what brings a file in for a dashboard (or on one) asks the column Data Factory, said here
    // once for every place; a place of neither surface offers each way that is on for slides or for data
    var C = core || P.core, s = where === "slides" ? "slides" : where === "dashboards" || where === "data" ? "data" : "";
    if (!C || !C.allowed) return WAYS.slice();
    return WAYS.filter(function (w) { return s ? C.allowed(w, s) : C.allowed(w, "slides") || C.allowed(w, "data"); });
  }
  function newest(entries, accept) {
    var best = null;
    (Array.isArray(entries) ? entries : []).forEach(function (e) {
      if (!e || e.kind !== "file" || !e.name || /^[.~]/.test(e.name) || !fits(e.name, e.type || "", exts(accept).join(","))) return;
      if (!best || (+e.when || 0) > (+best.when || 0)) best = e;
    });
    return best;
  }
  function takes(list) {
    var L = Array.isArray(list) ? list : [];
    return L.map(function (m) { return m.takes || exts(m.accept).join(", "); }).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join("; ");
  }
  // a folder's entries: name, when saved and size; an entry whose file cannot be opened is kept online only
  function list(h) {
    var it = h.values(), out = [];
    function step() {
      return it.next().then(function (r) {
        if (r.done || out.length >= 500) return out;
        var e = r.value; if (e.kind !== "file") { out.push({ name: e.name, kind: "directory" }); return step(); }
        return e.getFile().then(function (f) { out.push({ name: e.name, kind: "file", when: f.lastModified, size: f.size, f: f }); }, function () { out.push({ name: e.name, kind: "file", when: Date.now(), size: 0, online: true }); }).then(step);
      });
    }
    return step();
  }
  // a file dropped on a place is brought in by its first way, Upload a file: the core engine's row `up` on the surface of what is made
  // (step AF-A, audit AU2 F5: a drop was read without asking the switch). -> "" where it may land, else the words a place says
  function dropWhy(where) { return ways(where).indexOf("up") >= 0 ? "" : DROP_OFF; }

  // ---- the three acts, one each, shared by the window and every place's own controls (observations 393, 395, 398): each is handed a
  // session S { M (the makes), m() (the make chosen), keep, rule, drive, finish(file, via), fail(words), busy(on), kept() } and does its one
  // thing with the device's or the drive's own window; nothing else of the code opens a picker
  var seam = { folder: { offer: function (o) { return typeof G.showDirectoryPicker === "function" && !(o && o.refused) ? { ok: true, why: "" } : { ok: false, why: "Chrome and Edge on a computer can open a folder; this browser cannot. Upload the file instead." }; } }, drive: null };
  var NO_DRIVE = "A drive is not set up for this company. An administrator fills the drive's app id in the company's settings once (no secret); until then, upload the file.";
  var input1 = null, armed = null, acts = 0;
  function all(S) { var m = S.m(); return S.M.length > 1 ? S.M.map(function (x) { return x.accept; }).filter(function (x) { return x; }).join(",") : m.accept; }
  function fileIn() {                                                  // the app's one file input, made once, kept hidden at the page's end
    if (input1 && input1.isConnected) return input1;
    input1 = el("input", { type: "file", id: "bi-file", hidden: "", tabindex: "-1", "aria-hidden": "true" });
    input1.addEventListener("change", function () { var f = input1.files && input1.files[0], S = armed; armed = null; if (f && S) S.finish(f, { way: "up" }); });
    document.body.appendChild(input1); return input1;
  }
  function actUp(S) { var i = fileIn(), a = all(S); i.value = ""; if (a) i.setAttribute("accept", a); else i.removeAttribute("accept"); armed = S; acts++; i.click(); }
  function actFold(S) {
    var o = seam.folder.offer(), keep = S.keep; acts++;
    if (!o.ok) { S.fail(o.why); return; }
    Promise.resolve().then(function () { return G.showDirectoryPicker({ id: "madav-watch", mode: "read", startIn: (keep && keep.handle) || "documents" }); }).then(function (h) {
      if (keep && typeof keep.folder === "function") { S.kept(); keep.folder(h, S.rule); return null; }
      S.busy(true);
      return list(h).then(function (L) {
        S.busy(false);
        var e = newest(L, S.m().accept) || newest(L, all(S));
        if (!e) { S.fail("No file in " + h.name + " fits. This place takes: " + takes(S.M) + "."); return; }
        if (!e.f) { S.fail(e.name + " is kept online only: open it once on this computer, then choose the folder again."); return; }
        S.finish(e.f, { way: "fold", handle: h, folder: h.name });
      });
    }).then(null, function (e) { S.busy(false); if (e && e.name === "AbortError") return; S.fail(seam.folder.offer({ refused: true }).why); });
  }
  function driveOffer() { var D = seam.drive, o = D && D.offer ? D.offer() : null; return { D: D, o: o, ready: o && Array.isArray(o.ready) ? o.ready : [] }; }
  function actDrive(S) {
    var x = driveOffer(), D = x.D, o = x.o, ready = x.ready; acts++;
    if (!D || !ready.length) { S.fail(o && o.unset && o.line ? o.line : NO_DRIVE); return; }
    var id = ready.some(function (r) { return r.id === S.drive; }) ? S.drive : ready[0].id;
    if (S.keep && typeof S.keep.drive === "function") { S.kept(); S.keep.drive(id, S.rule); return; }
    S.busy(true);
    Promise.resolve().then(function () { return D.file(id, all(S)); }).then(function (got) {
      S.busy(false); if (!got || !got.file) return;
      S.finish(got.file, { way: "drive", drive: id, via: got.via || null, folder: got.folder || "" });
    }, function (e) { S.busy(false); if (e && e.drive === "closed") return; S.fail((e && e.words) || "The drive could not be reached. Nothing was changed."); });
  }
  var ACT = { up: actUp, fold: actFold, drive: actDrive };
  // why a file fits nothing here: a workbook of another kind says what helps (step IN2, D106)
  function misfit(file, M) { return /\.(xls|xlsb|ods)$/i.test((file || {}).name || "") && P.ingest && M.some(function (m) { return exts(m.accept).indexOf(".xlsx") >= 0; }) ? P.ingest.other : "This file does not fit here. This place takes: " + takes(M) + "."; }
  // the file in hand, made as what it is: the same rule for the window and a place's own controls
  function landing(M, chosen, where, done, fail) {
    return function (file, via) {
      if (!file) return false;
      var id = makeFor(file, M, chosen());
      if (!id) { fail(misfit(file, M)); return false; }
      var mk = M.filter(function (m) { return m.id === id; })[0];
      if (ways(mk.where || where).indexOf((via || {}).way || "up") < 0) { fail(mk.name + " cannot be brought in this way here: it is switched off in Settings, Admin Control."); return false; }
      if (typeof done === "function") done(file, id, via || { way: "up" });
      return true;
    };
  }
  function said(o, words) { if (!words) return; if (o && typeof o.said === "function") o.said(words); else if (P.shell && typeof P.shell.say === "function") P.shell.say(words); }
  function makesOf(opts) { return makes(opts.makes && (!Array.isArray(opts.makes) || opts.makes.length) ? opts.makes : [{ id: "file", name: "A file", accept: "" }]); }
  // ---- acting at once: a place's Upload, Folder or Drive, with no window
  function go(way, opts) {
    opts = opts || {};
    var M = makesOf(opts), keep = opts.keep && typeof opts.keep === "object" ? opts.keep : null, w = WAYS.indexOf(way) >= 0 ? way : "up";
    var make = M.some(function (m) { return m.id === opts.make; }) ? opts.make : M[0].id, where = M[0].where || opts.where || "";
    if (ways(where).indexOf(w) < 0) { said(opts, ways(where).length ? OFF[w] : DROP_OFF); return false; }
    var fail = function (t) { said(opts, t); }, S = { M: M, m: function () { return M.filter(function (m) { return m.id === make; })[0] || M[0]; }, keep: keep, rule: keep && keep.rule === "add" ? "add" : "replace", drive: String(opts.drive || ""),
      fail: fail, busy: function (on) { if (typeof opts.busy === "function") opts.busy(on); }, kept: function () {},
      finish: landing(M, function () { return make; }, opts.where, opts.done, fail) };
    ACT[w](S); return true;
  }
  // whether a way stands here and can act in this browser
  function can(way, where) {
    var on = ways(where).indexOf(way) >= 0;
    if (way === "fold") { var f = seam.folder.offer(); return { on: on, ok: !!f.ok, why: f.ok ? "" : f.why }; }
    if (way === "drive") { var x = driveOffer(), ok = !!(x.D && x.ready.length); return { on: on, ok: ok, why: ok ? "" : (x.o && x.o.unset && x.o.line) || NO_DRIVE }; }
    return { on: on, ok: true, why: "" };
  }
  var OFF = { up: "Upload is switched off here. An administrator turns it on in Settings, Admin Control.", fold: "Folder is switched off here. An administrator turns it on in Settings, Admin Control.", drive: "Drive is switched off here. An administrator turns it on in Settings, Admin Control." };
  var NAMES = { up: "Upload", fold: "Folder", drive: "Drive" }, TIPS = { up: "Upload a file from this device", fold: "Take the newest file of a folder", drive: "Sign in to your drive and choose the file" };
  function buttons(opts) {
    opts = opts || {}; var M = makesOf(opts), where = M[0].where || opts.where || "", id = text(opts.id, 30) || "bi-go", ids = opts.ids && typeof opts.ids === "object" ? opts.ids : {};
    return WAYS.filter(function (w) { return can(w, where).on && (!opts.only || opts.only.indexOf(w) >= 0); }).map(function (w) {
      var b = el("button", { type: "button", class: "seg-b bi-way", id: text(ids[w], 30) || id + "-" + w, "data-way": w, "aria-label": NAMES[w] }, [icon(IC[w]), el("span", { text: NAMES[w] })]);
      function paint() { var k = can(w, where); b.title = k.ok ? TIPS[w] : k.why; if (k.ok) b.removeAttribute("aria-disabled"); else b.setAttribute("aria-disabled", "true"); }
      paint(); b.paint = paint;
      b.addEventListener("click", function (e) {
        e.preventDefault(); var k = can(w, where); paint();
        if (!k.ok) { said(opts, k.why); return; }                         // greyed: its reason said on a tap, as on hover
        if (typeof opts.before === "function" && opts.before(w) === false) return;
        go(w, opts);
      });
      return b;
    });
  }
  // a place's Upload, Folder and Drive as the house's one rail in its own screen: null where no way stands
  function rail(opts) {
    var bs = buttons(opts); if (!bs.length) return null;
    var g = el("span", { class: "seg bi-own", role: "group", "aria-label": "How it comes in" }); bs.forEach(function (b) { g.appendChild(b); }); return g;
  }
  // ---- a place whose own control is one button in a tight spot (a chip, a menu row, an icon button; the owner's standing rule "never remove
  // a capability already built" with observation 393): one click shows its Upload, Folder and Drive as the one rail floating right under the
  // control, never a window over the screen; a way there acts at once. Where only one way stands, it acts at once with nothing shown
  var last = { el: null, x: 0, y: 0 }, pop1 = null;
  if (typeof document !== "undefined" && document.addEventListener) {
    // the control pressed: a click (by the pointer, a key or a script) is seen here before the control's own handler asks for its ways
    document.addEventListener("click", function (e) { var t = e.composedPath ? e.composedPath()[0] : e.target; if (pop1 && pop1.el.contains(t)) return; last = { el: t && t.closest ? t.closest("button,[role=button],[role=menuitem],a,label") || t : null, x: e.clientX, y: e.clientY }; }, true);
  }
  function popShut() { if (pop1) pop1.shut(); }
  function offer(opts) {
    opts = opts || {}; var M = makesOf(opts), where = M[0].where || opts.where || "", W = ways(where);
    if (!W.length) { said(opts, DROP_OFF); return false; }
    if (W.length === 1) return go(W[0], opts);
    var anchor = opts.at || last.el, p = rail(Object.assign({}, opts, { id: opts.id || "bi-pop", before: function (w) { popShut(); return typeof opts.before === "function" ? opts.before(w) : undefined; } }));
    if (!p) return false;
    // a small card as every other (PORTAL.menu.card, step EN3); under the point pressed where its control is gone (a menu's row), in a window of the top layer in that window
    pop1 = G.PORTAL.menu.card({ by: anchor, else: { left: last.x, right: last.x, top: last.y, bottom: last.y }, host: (anchor && anchor.closest && anchor.closest("dialog[open]")) || null, id: "bi-pop", cls: "bi-pop", label: "How it comes in", kids: [p], focus: "none" });
    if (!pop1) return true;
    pop1.el.setAttribute("data-from", text(opts.from, 30));
    var first = p.querySelector(".seg-b:not([aria-disabled])"); if (first) first.focus();
    return true;
  }
  // ---- the one drop zone (observation 396): one highlight, the first file, the Upload switch always asked
  function hasFiles(e) { var d = e && e.dataTransfer; return !!d && Array.prototype.indexOf.call(d.types || [], "Files") >= 0; }
  function zone(node, o) {
    o = o || {}; var depth = 0, lit = null;
    function at(e) { return typeof o.at === "function" ? o.at(e) : node; }
    function mine(e) { return hasFiles(e) && !(typeof o.when === "function" && o.when(e) === false); }
    function light(n) { if (lit && lit !== n) lit.classList.remove("bi-over"); lit = n || null; if (lit) lit.classList.add("bi-over"); }
    function off() { depth = 0; light(null); if (typeof o.veil === "function") o.veil(false); }
    node.addEventListener("dragenter", function (e) { if (!mine(e)) return; e.preventDefault(); depth++; if (typeof o.veil === "function") o.veil(true); light(at(e)); });
    node.addEventListener("dragover", function (e) { if (!mine(e)) return; e.preventDefault(); if (o.stop) e.stopPropagation(); var n = at(e); light(n); try { e.dataTransfer.dropEffect = typeof o.effect === "function" ? o.effect(e, n) : "copy"; } catch (x) {} });
    node.addEventListener("dragleave", function (e) { if (!mine(e)) return; depth = Math.max(0, depth - 1); if (!depth || !node.contains(e.relatedTarget)) off(); });
    node.addEventListener("drop", function (e) {
      if (!mine(e)) { off(); return; }
      e.preventDefault(); if (o.stop) e.stopPropagation(); var n = at(e); off();
      var f = e.dataTransfer.files && e.dataTransfer.files[0]; if (!f) return;
      var why = dropWhy(typeof o.where === "function" ? o.where() : o.where || ""); if (why) { said(o, why); return; }
      if (o.accept && !fits(f.name, f.type, o.accept)) { said(o, "This file does not fit here."); return; }
      if (typeof o.take === "function") o.take(f, e, n);
    });
    return { off: off };
  }

  // ---- the window: kept where no screen stands under it (observation 393)
  var open1 = null;
  function el(tag, at, kids) {
    var n = document.createElement(tag), k;
    for (k in at || {}) { if (at[k] == null) continue; if (k === "text") n.textContent = at[k]; else n.setAttribute(k, at[k]); }
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function icon(paths) {
    var NS = "http://www.w3.org/2000/svg", s = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true");
    (paths || []).forEach(function (d) { var p = document.createElementNS(NS, "path"); p.setAttribute("d", d); s.appendChild(p); });
    return s;
  }
  // a row of choices is the house's one rail (observation 392): the ways a file comes in (Upload, Folder, Drive; observation 354 made
  // them a rail), each an icon and its word, the way chosen lit; and the window's other short choices, words alone where they have no icon
  function seg(id, label, opts, value, on) {
    var g = el("span", { class: "seg bi-seg", role: "radiogroup", id: id, "aria-label": label });
    opts.forEach(function (o) {
      var b = el("button", { type: "button", class: "seg-b" + (o[0] === value ? " on" : ""), role: "radio", "aria-checked": o[0] === value ? "true" : "false", "data-v": o[0], id: id + "-" + o[0] }, [o[2] ? icon(o[2]) : null, el("span", o[3] ? { text: o[1], translate: "no" } : { text: o[1] })]);
      b.addEventListener("click", function () { if (b.classList.contains("on")) return; on(o[0]); });
      g.appendChild(b);
    });
    return g;
  }
  function open(opts) {
    opts = opts || {};
    if (P.late && P.late.due("shell-panel")) { P.late.ask("shell-panel", function () { open(opts); }); return null; }      // its rows are the panel's, which comes after the shell (step EN8)
    if (open1) open1.close(true);
    var M = makesOf(opts);
    var W = [];
    var st = { way: WAYS.indexOf(opts.way) >= 0 ? opts.way : "", make: M.some(function (m) { return m.id === opts.make; }) ? opts.make : M[0].id, drive: "", busy: false, done: false };
    var title = text(opts.title, 80) || "Bring in";
    var err = el("p", { class: "bi-err", id: "bi-err", role: "alert", hidden: "" }), pane = el("div", { class: "bi-pane", id: "bi-pane" }), wayHost = el("div", { class: "bi-ways" }), makeHost = el("div", { class: "bi-make", id: "bi-make" });
    var last = document.activeElement, quiet1 = false;
    var W1 = P.win.open({ id: "bringin", cls: "bi-card", x: "bi-close", title: title, attrs: { tabindex: "-1", "data-from": text(opts.from, 30) || null },
      line: el("p", { id: "bi-lede", text: text(opts.lede, 240) || "Upload a file, take the newest file of a folder, or choose one in your drive." }), body: [wayHost, pane, makeHost, err],
      closed: function () {
        if (open1 === api) open1 = null;
        try { if (last && last.isConnected && last.focus) last.focus(); } catch (e) {}
        if (!st.done && !quiet1 && typeof opts.closed === "function") opts.closed();
      } }), box = W1.el, api = { el: box, close: close };
    open1 = api;
    function now() { return M.filter(function (m) { return m.id === st.make; })[0] || M[0]; }
    function fail(words) { err.textContent = words || ""; err.hidden = !words; }
    function close(quiet) { quiet1 = !!quiet; W1.close(); }
    // the file in hand: the one landing rule of the engine, the window closed first
    var land = landing(M, function () { return st.make; }, opts.where, function (file, id, via) { st.done = true; close(true); if (typeof opts.done === "function") opts.done(file, id, via); }, fail);
    function busy(on) { st.busy = on; box.classList.toggle("busy", on); Array.prototype.forEach.call(pane.querySelectorAll("button"), function (b) { b.disabled = on; }); }
    // the window's session of the engine's one acts
    var S = { M: M, m: now, keep: null, rule: "replace", fail: fail, busy: busy, finish: land, kept: function () {} };
    function act(w) { fail(""); S.drive = st.drive; ACT[w](S); }
    function paneUp() {
      var m = now(), b = el("button", { type: "button", class: "br-drop bi-drop", id: "bi-choose" }, [el("span", { class: "br-dic" }, [icon(["M12 15V3", "M7 8l5-5 5 5", "M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"])]), el("b", { text: "Drop a file here, or choose one" }), el("small", { id: "bi-takes", text: m.takes || exts(m.accept).join(", ") || "Any file" })]);
      b.addEventListener("click", function () { act("up"); });
      pane.appendChild(b);
      if (/^(dashboards|data)$/.test(m.where || opts.where || "")) pane.appendChild(el("p", { class: "bi-vol", id: "bi-volume", text: volume() }));
    }
    function paneFold() {
      var o = seam.folder.offer();
      if (!o.ok) { pane.appendChild(el("p", { class: "wt-why bi-why", id: "bi-fold-why", text: o.why })); return; }
      pane.appendChild(el("p", { text: "Choose a folder: the newest file in it that fits is brought in. Nothing in the folder is ever changed." }));
      var go = el("button", { type: "button", class: "tb pz-go", id: "bi-folder" }, [icon(IC.fold), el("span", { text: "Choose the folder" })]);
      go.addEventListener("click", function () { act("fold"); });
      pane.appendChild(el("div", { class: "bi-go" }, [go]));
    }
    function paneDrive() {
      var D = seam.drive, o = D && D.offer ? D.offer() : null, ready = o && Array.isArray(o.ready) ? o.ready : [];
      if (!D || !ready.length) { pane.appendChild(el("p", { class: "wt-lim dr-unset bi-why", id: "bi-drive-why", text: NO_DRIVE })); return; }
      if (!st.drive || !ready.some(function (x) { return x.id === st.drive; })) st.drive = ready[0].id;
      pane.appendChild(el("p", { text: "Sign in to " + (ready.length === 1 ? ready[0].name : "your drive") + " in its own window and choose the file. No connector to set up." }));
      if (ready.length > 1) pane.appendChild(P.panel.rows([{ ctl: "seg", id: "bi-which", label: "Your drive", mine: true, opts: ready.map(function (x) { return [x.id, x.name]; }), get: function () { return st.drive; }, set: function (v) { st.drive = v; } }]).el);
      if (o.work) pane.appendChild(el("p", { class: "wt-why dr-work", id: "bi-drive-work", text: o.work }));
      var go = el("button", { type: "button", class: "tb pz-go", id: "bi-drive" }, [icon(IC.drive), el("span", { text: "Sign in and choose" })]);
      go.addEventListener("click", function () { act("drive"); });
      pane.appendChild(el("div", { class: "bi-go" }, [go]));
    }
    function paint() {
      wayHost.textContent = ""; pane.textContent = ""; makeHost.textContent = "";
      var names = { up: "Upload", fold: "Folder", drive: "Drive" };
      W = ways(now().where || opts.where); if (W.indexOf(st.way) < 0) st.way = W[0] || "";
      box.setAttribute("data-where", now().where || opts.where || "");
      paintMake();
      if (!W.length) { pane.removeAttribute("data-way"); pane.appendChild(el("p", { class: "bi-why", id: "bi-off", text: DROP_OFF })); return; }
      wayHost.appendChild(seg("bi-way", "How it comes in", W.map(function (w) { return [w, names[w], IC[w]]; }), st.way, function (v) { st.way = v; fail(""); paint(); var b = box.querySelector("#bi-way-" + v); if (b) b.focus(); }));
      pane.setAttribute("data-way", st.way);
      if (st.way === "up") paneUp(); else if (st.way === "fold") paneFold(); else paneDrive();
    }
    function paintMake() {
      if (M.length > 1) makeHost.appendChild(P.panel.rows([{ ctl: "seg", id: "bi-makes", label: "What to make", opts: M.map(function (m) { return [m.id, m.name, m.icon]; }), get: function () { return st.make; }, set: function (v) { if (v === st.make) return; st.make = v; fail(""); paint(); var b = box.querySelector('#bi-makes [data-v="' + v + '"]'); if (b) b.focus(); } }]).el);
      else makeHost.appendChild(el("small", { class: "bi-one", id: "bi-one", "data-make": M[0].id }, [el("span", { text: "This makes" }), document.createTextNode(": "), el("b", { text: M[0].name })]));
    }
    zone(box, { where: function () { return now().where || opts.where || ""; }, when: function () { return st.way === "up"; }, stop: true, said: fail, take: function (f) { fail(""); land(f, { way: "up" }); } });      // the one drop zone
    paint();
    var first = box.querySelector("#bi-choose") || box.querySelector("#bi-way .on") || W1.x; first.focus();
    return api;
  }
  P.bringin = { volume: volume, WAYS: WAYS, MAKES: MAKES, exts: exts, fits: fits, makes: makes, makeFor: makeFor, ways: ways, newest: newest, takes: takes, misfit: misfit, list: list, dropWhy: dropWhy, seam: seam, open: open,
    go: go, can: can, buttons: buttons, rail: rail, offer: offer, zone: zone,
    isOpen: function () { return !!open1; }, acts: function () { return acts; } };
})();
