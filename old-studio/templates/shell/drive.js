  /* DOOR: what this file offers to the other files of its script, and what it uses from them. The build holds it (engine/doors.py).
  offers: DR, drCheck, drChoose, drOf, wtWay
  uses head.js: el, HOSTED
  uses settings.js: closePanel, WS
  uses documents.js: card, pgBase, pgRefresh, tb
  uses watched.js: wtAllow, wtCoarse, wtFirst, wtFrom, wtGet, wtKeep, wtPut, wtRepaint, wtSay, wtShow, wtTitle, wtTrail, wtWaitPaint
  uses shared.js: viewer, wrote
  */
  // ---- "Choose from my drive" (plan step U13; the owner's observation 101, the later way): a source's file chosen in a cloud drive's own
  // sign-in window, where no folder can be watched (a phone, a browser that cannot open a folder); never in the place of U12 on a computer
  // that can. The rules are values in templates/drive.js (PORTAL.drive: when it is offered, the company's drives, what a picker hands back);
  // what is then told, used or refused is U12's (PORTAL.watch through wtFrom: the same notice, confirm, autopilot and Undo). This part only
  // opens the drive's window, keeps the sign-in for the visit (in memory, never kept) and reads the bytes of the file chosen, in the
  // browser. Only the files chosen are read (the narrow permission); no secret: the company's settings hold public app ids alone.
  // `PORTAL.shell.drive.ways` is the one seam per way of a drive ({ sign, pick, meta, bytes }); the walkthrough stands in for it.
  var DR = PORTAL.drive || null, drTok = {}, drWays = {};
  function drAll() { return DR ? DR.settings((PORTAL.company || {}).drives) : []; }
  function drOf(d) { return drAll().filter(function (x) { return x.id === d; })[0] || null; }
  function wtWay() { return DR ? DR.offer({ drives: drAll(), picker: typeof window.showDirectoryPicker === "function", coarse: wtCoarse() }) : { show: false, label: "Folder", tip: "" }; }
  function drScript(src) {                                      // a drive maker's own script, loaded once, only when its window is asked for
    var had = document.querySelector('script[data-drive="' + src + '"]'); if (had) return had._p;
    var s = document.createElement("script"); s.src = src; s.async = true; s.setAttribute("data-drive", src);
    s._p = new Promise(function (ok, no) { s.onload = ok; s.onerror = function () { no(new Error("blocked")); }; }); document.head.appendChild(s); return s._p;
  }
  function drErr(why) { var e = new Error(why); e.drive = why; return e; }
  function drJson(url, tok) { return fetch(url, { headers: { Authorization: "Bearer " + tok } }).then(function (r) { if (r.status === 404 || r.status === 403) throw drErr("gone"); if (r.status === 401) throw drErr("again"); if (!r.ok) throw drErr("net"); return r.json(); }); }
  function drBlob(url, tok) { return fetch(url, { headers: { Authorization: "Bearer " + tok } }).then(function (r) { if (r.status === 404 || r.status === 403) throw drErr("gone"); if (r.status === 401) throw drErr("again"); if (!r.ok) throw drErr("net"); return r.blob(); }); }
  // the way of a drive whose maker gives a picker script: its sign-in for the narrow permission (only the files chosen), its picker
  var PK_API = "https://www.googleapis.com/drive/v3/files/";
  drWays.picker = {
    prep: function () { return Promise.all([drScript("https://accounts.google.com/gsi/client"), drScript("https://apis.google.com/js/api.js")]).then(function () { return new Promise(function (ok) { window.gapi.load("picker", ok); }); }); },
    sign: function (d) {
      return drWays.picker.prep().then(function () { return new Promise(function (ok, no) {
        var c = window.google.accounts.oauth2.initTokenClient({ client_id: d.client, scope: "https://www.googleapis.com/auth/drive.file",
          callback: function (r) { if (r && r.access_token) ok(r.access_token); else no(drErr("denied")); }, error_callback: function (e) { no(drErr(e && e.type === "popup_closed" ? "closed" : e && e.type === "popup_failed_to_open" ? "blocked" : "denied")); } });
        c.requestAccessToken({ prompt: "" });
      }); });
    },
    // `accept` (step OL-4): asked for a thing that is not a source's figures, the picker shows every file and the window's own rule says what fits
    pick: function (d, tok, accept) {
      return new Promise(function (ok, no) {
        var G = window.google.picker, view = new G.DocsView(G.ViewId.DOCS).setIncludeFolders(true).setSelectFolderEnabled(false);
        if (!accept) view.setMimeTypes("text/csv,application/json,text/html,text/plain,text/tab-separated-values,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.google-apps.spreadsheet");
        new G.PickerBuilder().addView(view).setOAuthToken(tok).setDeveloperKey(d.key).setAppId(d.project).setOrigin(location.protocol + "//" + location.host)
          .setCallback(function (r) { if (r.action === G.Action.PICKED) ok(r.docs || []); else if (r.action === G.Action.CANCEL) no(drErr("closed")); }).build().setVisible(true);
      });
    },
    meta: function (d, tok, via) { return drJson(PK_API + encodeURIComponent(via.f) + "?fields=id,name,mimeType,modifiedTime,size,trashed&supportsAllDrives=true", tok).then(function (m) { if (m.trashed) throw drErr("gone"); return m; }); },
    bytes: function (d, tok, e) { return drBlob(PK_API + encodeURIComponent(e.id) + (e.export ? "/export?mimeType=" + encodeURIComponent(e.export) : "?alt=media&supportsAllDrives=true"), tok); }
  };
  // the way of a drive whose maker's picker is a window of its own: a sign-in window (the code flow with a proof, no secret), then its picker
  var GR_LOGIN = "https://login.microsoftonline.com/", GR_API = "https://graph.microsoft.com/v1.0/";
  function grB64(a) { return btoa(String.fromCharCode.apply(null, new Uint8Array(a))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); }
  function grRand() { var a = new Uint8Array(32); crypto.getRandomValues(a); return grB64(a); }
  function grToken(d, scope) {
    var ver = grRand(), state = grRand(), back = location.origin + location.pathname;
    return crypto.subtle.digest("SHA-256", new TextEncoder().encode(ver)).then(function (h) {
      var q = new URLSearchParams({ client_id: d.client, response_type: "code", redirect_uri: back, scope: scope, state: state, code_challenge: grB64(h), code_challenge_method: "S256", prompt: "select_account" });
      var win = window.open(GR_LOGIN + d.tenant + "/oauth2/v2.0/authorize?" + q, "madav-drive", "width=520,height=680"); if (!win) throw drErr("blocked");
      return new Promise(function (ok, no) {
        var t = setInterval(function () {
          if (win.closed) { clearInterval(t); no(drErr("closed")); return; }
          var u; try { u = win.location.href; } catch (e) { return; }                     // still at the drive's sign-in: another origin
          if (!u || u.indexOf(back) !== 0) return; clearInterval(t); win.close();
          var r = new URL(u).searchParams; if (r.get("state") !== state || !r.get("code")) { no(drErr("denied")); return; }
          fetch(GR_LOGIN + d.tenant + "/oauth2/v2.0/token", { method: "POST", body: new URLSearchParams({ client_id: d.client, grant_type: "authorization_code", code: r.get("code"), redirect_uri: back, code_verifier: ver, scope: scope }) })
            .then(function (x) { return x.json(); }).then(function (j) { if (j.access_token) ok(j); else no(drErr("denied")); }, function () { no(drErr("net")); });
        }, 400);
      });
    });
  }
  function grFiles(d, tok) {
    if (tok.graph) return Promise.resolve(tok.graph); if (!tok.again) return Promise.reject(drErr("again"));
    return fetch(GR_LOGIN + d.tenant + "/oauth2/v2.0/token", { method: "POST", body: new URLSearchParams({ client_id: d.client, grant_type: "refresh_token", refresh_token: tok.again, scope: d.site ? "Files.Read.All" : "Files.Read" }) })
      .then(function (x) { return x.json(); }).then(function (j) { if (!j.access_token) throw drErr("denied"); tok.graph = j.access_token; return j.access_token; });
  }
  drWays.graph = {
    // one sign-in window: the picker's token, then the file's own through the same sign-in (a refresh, no second window)
    sign: function (d) { return grToken(d, (d.site ? d.site + "/.default" : "OneDrive.ReadOnly") + " offline_access").then(function (j) { return { picker: j.access_token, again: j.refresh_token || "" }; }); },
    pick: function (d, tok, accept) {
      var base = d.site ? d.site : "https://onedrive.live.com/picker", ch = grRand(), ends = accept && PORTAL.bringin ? PORTAL.bringin.exts(accept) : [];
      var opts = { sdk: "8.0", entry: { oneDrive: { files: {} } }, authentication: {}, messaging: { origin: location.origin, channelId: ch }, typesAndSources: { mode: "files", filters: ends.length ? ends : [".xlsx", ".csv", ".json", ".html", ".txt", ".tsv"] }, selection: { mode: "single" } };
      var win = window.open("", "madav-drive", "width=1080,height=680"); if (!win) return Promise.reject(drErr("blocked"));
      var url = (d.site ? base + "/_layouts/15/FilePicker.aspx?" : base + "?") + new URLSearchParams({ filePicker: JSON.stringify(opts) });
      var f = win.document.createElement("form"); f.method = "POST"; f.action = url;
      var i = win.document.createElement("input"); i.type = "hidden"; i.name = "access_token"; i.value = tok.picker; f.appendChild(i); win.document.body.appendChild(f); f.submit();
      return new Promise(function (ok, no) {
        var t = setInterval(function () { if (win.closed) { clearInterval(t); window.removeEventListener("message", on); no(drErr("closed")); } }, 500);
        function on(e) {
          // its window, its random channel and an https address (step SEC2, the deep review's S12.12; the provider's own redirects change
          // the exact address, so it is not named)
          if (e.source !== win || String(e.origin).indexOf("https://") !== 0 || !e.data || e.data.type !== "initialize" || e.data.channelId !== ch) return;
          var port = e.ports[0]; port.addEventListener("message", function (m) {
            var x = m.data || {}; if (x.type !== "command") return; port.postMessage({ type: "acknowledge", id: x.id });
            var c = x.data || {};
            if (c.command === "authenticate") port.postMessage({ type: "result", id: x.id, data: { result: "token", token: tok.picker } });
            else if (c.command === "pick") { port.postMessage({ type: "result", id: x.id, data: { result: "success" } }); clearInterval(t); window.removeEventListener("message", on); win.close(); ok(c.items || []); }
            else if (c.command === "close") { clearInterval(t); window.removeEventListener("message", on); win.close(); no(drErr("closed")); }
          }); port.start(); port.postMessage({ type: "activate" });
        }
        window.addEventListener("message", on);
      });
    },
    meta: function (d, tok, via) { return grFiles(d, tok).then(function (g) { return drJson(GR_API + "drives/" + encodeURIComponent(via.r) + "/items/" + encodeURIComponent(via.f), g); }); },
    bytes: function (d, tok, e) { return grFiles(d, tok).then(function (g) { return drBlob(GR_API + "drives/" + encodeURIComponent(e.drive) + "/items/" + encodeURIComponent(e.id) + "/content", g); }); }
  };
  // a drive's file as U12's entry: its bytes read when the rules pick it (`get`), as a file with its name and when it was saved
  function drEntries(d, tok, items) { var way = drWays[d.way]; return DR.files(items).map(function (e) { e.get = function () { return way.bytes(d, tok, e).then(function (b) { return new File([b], e.name, { lastModified: e.when || Date.now() }); }); }; return e; }); }
  function drSign(d) { return drTok[d.id] ? Promise.resolve(drTok[d.id]) : drWays[d.way].sign(d).then(function (t) { drTok[d.id] = t; return t; }); }
  function drSayFail(id, e) { var w = e && e.drive; if (w === "again") { delete drTok[(wtGet(id) || {}).via ? wtGet(id).via.d : ""]; } wtSay(id, DR.fail(w), "bad"); }
  // Choose from my drive: the one Bring in window on its way "A drive" (step OL-4): which drive, Replace or Add once, the work
  // account's note and what the narrow permission allows, or "not set up"; the drive chosen there is handed to `drChoose`
  function drStart(id) { pgRefresh(id, "drive"); }
  // what the window asks of a drive (PORTAL.bringin.seam.drive): the drives that are ready, and a file chosen in one for a thing that
  // is not a source (slides, a picture, a table, a template): signed in, picked and read here, in the browser, once
  if (PORTAL.bringin && DR) PORTAL.bringin.seam.drive = {
    offer: function () { var o = DR.offer({ drives: drAll(), picker: false, coarse: true }); o.ready.forEach(function (x) { if (drWays[x.way] && drWays[x.way].prep) drWays[x.way].prep().then(null, function () {}); }); return { ready: o.ready, unset: o.unset, line: o.line, work: o.work, limits: o.limits }; },
    file: function (did, accept) {
      var d = drOf(did), tok; if (!d || !drWays[d.way]) return Promise.reject(drErr("net"));
      return drSign(d).then(function (t) { tok = t; return drWays[d.way].pick(d, t, accept || ""); }).then(function (items) {
        var e = drEntries(d, tok, items).filter(function (x) { return x.kind === "file"; })[0]; if (!e) throw drErr("closed");
        var k = DR.link(d, e); return e.get().then(function (f) { return { file: f, via: k.via, folder: k.folder }; });
      }).then(null, function (e) { if (e && e.drive === "again") delete drTok[d.id]; if (e && !e.words) e.words = DR.fail(e && e.drive).line; throw e; });
    } };
  function drChoose(id, d, rule) {
    if (!d || !drWays[d.way]) return;
    var tok;
    drSign(d).then(function (t) { tok = t; return drWays[d.way].pick(d, t); }).then(function (items) {
      var list = drEntries(d, tok, items), e = list.filter(function (x) { return x.kind === "file"; })[0];
      if (!e) throw drErr("closed");
      var k = DR.link(d, e);
      wtPut(id, { on: true, folder: k.folder, auto: false, rule: rule, last: wtFirst(id), skip: [], via: k.via });
      wtKeep(id, null); wrote("A file in " + d.name + " is followed for " + wtTitle(id) + ": " + e.name, wtTrail(id));
      wtRepaint(); return wtFrom(id, wtGet(id), list, true);
    }).then(null, function (e) { drSayFail(id, e); });
  }
  // looked at again (on opening and Check now): the drive's record of the file now, then U12's rules; with no sign-in this visit, the
  // opening's look says so at the corner ("Sign in to <the drive> again") and in the source's watch line, and a click signs in
  function drCheck(id, w, byHand) {
    var d = drOf(w.via.d);
    if (!d || !d.ready || !drWays[d.way]) { if (byHand) wtSay(id, DR.fail("net"), "bad"); return Promise.resolve(); }
    if (!drTok[d.id] && !byHand) { wtAllow[id] = 1; wtWaitPaint(); wtShow(id); return Promise.resolve(); }      // (step CL7: the bell that counted it is out of the code)
    if (wtAllow[id]) { delete wtAllow[id]; wtWaitPaint(); }
    return drSign(d).then(function (tok) {
      return drWays[d.way].meta(d, tok, w.via).then(function (m) { return wtFrom(id, w, drEntries(d, tok, [m]), byHand); });
    }).then(null, function (e) { if (e && e.drive === "again") { delete drTok[d.id]; wtAllow[id] = 1; wtWaitPaint(); if (!byHand) wtShow(id); } if (byHand) drSayFail(id, e); });
  }

  // ---- "Keep my work in my drive" (step DS1, the owner's observation 154): the workspace's own copy (PORTAL.workspace.read, the same
  // that Back up writes) saved by itself into a folder the app makes in the person's drive, a few seconds after the last change and at
  // most five minutes after the first unsaved one; "Continue from my drive" on another device puts it in place by Restore's own path
  // (PORTAL.workspace.write). The rules are values in templates/drive.js (PORTAL.drive.keep: what is saved, when, newer or not, the
  // status words); this part makes the drive's file calls (the same sign-in as Choose from my drive, the narrow permission: only the
  // files the app makes or the person picks) and draws the status. The browser talks to the drive directly: nothing goes to Madav. The
  // sign-in stays in memory for the visit; what this browser keeps (`portal.drive-keep`, never in the workspace's copy) is ids and
  // times, never a token. `PORTAL.shell.drive.ways.picker.keep` is the one seam of the drive's file calls; the walkthrough stands in for it.
  var KD = DR && DR.keep, KD_KEY = "portal.drive-keep", KD_MAIN = "workspace.json", KD_FOLDER = "application/vnd.google-apps.folder";
  var kdRun = { state: "off", when: 0, busy: false, again: false, timer: 0, failed: 0, ask: null, names: null };
  function kdGet() { var v = null; try { v = JSON.parse(localStorage.getItem(KD_KEY) || "null"); } catch (e) {} v = v && typeof v === "object" && !Array.isArray(v) ? v : {}; if (!/^[a-z0-9]{8,16}$/.test(v.device || "")) v.device = (Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)).replace(/[^a-z0-9]/g, "").slice(0, 12); return v; }
  function kdPut(v) { try { localStorage.setItem(KD_KEY, JSON.stringify(v)); } catch (e) {} }
  var kdSt = kdGet();
  function kdOffer() { return KD ? KD.offer({ drives: drAll(), hosted: HOSTED, file: document.documentElement.hasAttribute("data-file"), viewer: viewer() }) : { show: false }; }
  function kdDrive() { var o = kdOffer(); return o.ready ? o.drive : null; }
  function kdDev() { var sh = 0; try { sh = Math.min(screen.width, screen.height); } catch (e) {} return KD.device({ coarse: wtCoarse(), short: sh }); }
  // the drive's file calls (the narrow permission: the app sees only the files it made, on any device signed in to the same account)
  var KD_UP = "https://www.googleapis.com/upload/drive/v3/files", KD_API = "https://www.googleapis.com/drive/v3/files", KD_F = "id,name,modifiedTime,appProperties,trashed";
  function kdReq(url, tok, opt) {
    opt = opt || {}; opt.headers = Object.assign({ Authorization: "Bearer " + tok }, opt.headers || {});
    return fetch(url, opt).then(function (r) {
      if (r.status === 401) throw drErr("again");
      if (r.status === 403) return r.text().then(function (t) { throw drErr(/storageQuotaExceeded|quotaExceeded/.test(t) ? "full" : /rateLimit|userRateLimit/.test(t) ? "net" : "again"); });
      if (r.status === 404) throw drErr("gone");
      if (!r.ok) throw drErr("net");
      return r;
    }, function () { throw drErr(navigator.onLine === false ? "offline" : "net"); });
  }
  function kdBody(meta, body) {
    var b = "madav" + Math.random().toString(36).slice(2);
    return { type: "multipart/related; boundary=" + b, text: "--" + b + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" + JSON.stringify(meta) + "\r\n--" + b + "\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n" + body + "\r\n--" + b + "--" };
  }
  // a file up to the rules' limit goes in one request; a larger one (a data set of 10 MB) by the drive's resumable way: the metadata
  // opens a session, its address comes back as Location, the body is put there once; no Location handed to the page: said, as "net"
  function kdSend(tok, url, method, meta, body) {
    if (KD.way(new Blob([body]).size) === "multipart") { var m = kdBody(meta, body); return kdReq(url + "?uploadType=multipart&fields=" + KD_F, tok, { method: method, headers: { "Content-Type": m.type }, body: m.text }).then(function (r) { return r.json(); }); }
    return kdReq(url + "?uploadType=resumable&fields=" + KD_F, tok, { method: method, headers: { "Content-Type": "application/json; charset=UTF-8", "X-Upload-Content-Type": "application/json" }, body: JSON.stringify(meta) }).then(function (r) {
      var at = r.headers.get("Location"); if (!at) throw drErr("net");
      return kdReq(at, tok, { method: "PUT", headers: { "Content-Type": "application/json" }, body: body });
    }).then(function (r) { return r.json(); });
  }
  drWays.picker.keep = {
    folder: function (tok, name) {      // the app's own folder: found, or made
      var q = "name='" + name.replace(/\\/g, "\\\\").replace(/'/g, "\\'") + "' and mimeType='" + KD_FOLDER + "' and trashed=false";
      return kdReq(KD_API + "?q=" + encodeURIComponent(q) + "&fields=files(id)&spaces=drive", tok).then(function (r) { return r.json(); }).then(function (j) {
        if (j.files && j.files[0]) return j.files[0].id;
        return kdReq(KD_API + "?fields=id", tok, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: name, mimeType: KD_FOLDER }) }).then(function (r) { return r.json(); }).then(function (m) { return m.id; });
      });
    },
    list: function (tok, folder) { return kdReq(KD_API + "?q=" + encodeURIComponent("'" + folder + "' in parents and trashed=false") + "&fields=files(" + KD_F + ")&pageSize=1000", tok).then(function (r) { return r.json(); }).then(function (j) { return j.files || []; }); },
    make: function (tok, folder, name, body, props) { return kdSend(tok, KD_UP, "POST", { name: name, parents: [folder], mimeType: "application/json", appProperties: props || {} }, body); },
    update: function (tok, id, body, props) { return kdSend(tok, KD_UP + "/" + encodeURIComponent(id), "PATCH", { appProperties: props || {} }, body); },
    meta: function (tok, id) { return kdReq(KD_API + "/" + encodeURIComponent(id) + "?fields=" + KD_F, tok).then(function (r) { return r.json(); }); },
    text: function (tok, id) { return kdReq(KD_API + "/" + encodeURIComponent(id) + "?alt=media", tok).then(function (r) { return r.text(); }); },
    remove: function (tok, id) { return kdReq(KD_API + "/" + encodeURIComponent(id), tok, { method: "DELETE" }).then(function () {}, function () {}); }
  };
  function kdWay() { var d = kdDrive(); return d && drWays[d.way] && drWays[d.way].keep ? drWays[d.way].keep : null; }
  function kdFolderName() { return ((PORTAL.company || {}).product || "Madav") + " work"; }
  // what the drive holds now: its folder, its files by name, the main file's record ({ device, label, when })
  function kdLook(d, tok) {
    var K = kdWay();
    return K.folder(tok, kdFolderName()).then(function (folder) {
      return K.list(tok, folder).then(function (fs) {
        var names = {}; fs.forEach(function (f) { if (f && f.name && !f.trashed && !names[f.name]) names[f.name] = f; });
        var m = names[KD_MAIN], p = m && m.appProperties || {};
        return { folder: folder, names: names, main: m || null, there: m ? { device: p.device || "", label: p.label || "", when: Date.parse(m.modifiedTime) || 0 } : null };
      });
    });
  }
  function kdSay(state) { kdRun.state = state; kdPaint(); }
  function kdFail(e) {
    var w = e && e.drive;
    if (w === "again" || w === "denied" || w === "closed" || w === "blocked") { var d = kdDrive(); if (d) delete drTok[d.id]; kdSay("again"); }
    else { kdRun.failed = Date.now(); kdSay(w === "offline" || navigator.onLine === false ? "offline" : w === "full" ? "full" : "failed"); kdSoon(); }
  }
  // a change of the workspace: kept as unsaved (also across a reload), then saved when due
  function kdChanged() {
    if (!kdSt.on) return;
    var now = Date.now(); if (!kdSt.first) kdSt.first = now; kdSt.last = now; kdPut(kdSt);
    if (kdRun.state === "saved" || kdRun.state === "off") kdSay("waiting");
    kdSoon();
  }
  function kdSoon() {
    clearTimeout(kdRun.timer); if (!kdSt.on || kdRun.ask) return;
    var ms = KD.due({ now: Date.now(), first: kdSt.first || 0, last: kdSt.last || 0, failed: kdRun.state === "saved" ? 0 : kdRun.failed });
    if (ms >= 0) kdRun.timer = setTimeout(function () { kdSave(false); }, ms);
  }
  // one save: the drive's copy compared first (never overwritten silently), then the parts that changed, then the main file
  function kdSave(force) {
    var d = kdDrive(), K = kdWay(); if (!kdSt.on || !d || !K || !WS) return Promise.resolve();
    if (kdRun.busy) { kdRun.again = true; return Promise.resolve(); }
    var tok = drTok[d.id]; if (!tok) { kdSay("again"); return Promise.resolve(); }
    if (navigator.onLine === false) { kdRun.failed = Date.now(); kdSay("offline"); kdSoon(); return Promise.resolve(); }
    kdRun.busy = true; kdSay("saving");
    var started = Date.now();
    return kdLook(d, tok).then(function (L) {
      var nw = KD.newer({ mine: { device: kdSt.device, seen: kdSt.seen || 0 }, there: L.there, now: Date.now() });
      if (nw.act === "ask" && !force) { kdAsk(nw, L); throw drErr("asked"); }
      return WS.read().then(function (work) {
        var sp = KD.split(work), pl = KD.plan(sp, kdSt.sent), byName = {}, ids = {};
        sp.parts.forEach(function (p) { byName[p.name] = p; });
        var chain = Promise.resolve();
        pl.put.filter(function (n) { return n !== "main"; }).forEach(function (n) {
          chain = chain.then(function () { var f = L.names[n]; return f ? K.update(tok, f.id, byName[n].body, { kind: "part" }) : K.make(tok, L.folder, n, byName[n].body, { kind: "part" }); }).then(function (m) { ids[n] = m.id; });
        });
        var dv = kdDev(), props = { kind: "main", device: kdSt.device, label: dv.label, saved: new Date().toISOString() };
        return chain.then(function () { var body = JSON.stringify(sp.main); return L.main ? K.update(tok, L.main.id, body, props) : K.make(tok, L.folder, KD_MAIN, body, props); }).then(function (m) {
          pl.gone.forEach(function (n) { if (L.names[n]) K.remove(tok, L.names[n].id); });
          kdSt.sent = pl.hashes; kdSt.sent.main = "x"; kdSt.seen = Date.parse(m.modifiedTime) || Date.now();
          if ((kdSt.last || 0) <= started) { kdSt.first = 0; kdSt.last = 0; }       // a change made while it saved waits for the next save
          kdPut(kdSt); kdRun.failed = 0; kdRun.when = Date.now(); kdSay("saved");
        });
      });
    }).then(null, function (e) { if (!(e && e.drive === "asked")) kdFail(e); }).then(function () {
      kdRun.busy = false; if (kdRun.again) { kdRun.again = false; kdSoon(); } else if (kdSt.first) kdSoon();
    });
  }
  // the drive holds a newer copy saved by another device: asked, never overwritten silently
  function kdAsk(nw, L) {
    kdRun.ask = nw; kdSay("ask"); kdNote();
  }
  function kdUse(L0) {      // the drive's copy put in place, by Restore's own path (PORTAL.workspace.write), then the page opens again on it
    var d = kdDrive(), K = kdWay(), tok = d && drTok[d.id]; if (!tok) return Promise.reject(drErr("again"));
    return (L0 ? Promise.resolve(L0) : kdLook(d, tok)).then(function (L) {
      if (!L.main) throw drErr("gone");
      return K.text(tok, L.main.id).then(function (t) {
        var main = JSON.parse(t), bodies = {}, need = [];
        ["datasets", "files"].forEach(function (g) { Object.keys(main[g] || {}).forEach(function (k) { var r = main[g][k]; if (r && r.part && need.indexOf(r.part) < 0) need.push(r.part); }); });
        return Promise.all(need.map(function (n) { var f = L.names[n]; if (!f) throw drErr("gone"); return K.text(tok, f.id).then(function (b) { bodies[n] = b; }); })).then(function () {
          var work = KD.join(main, bodies); if (!work || !WS.apart(work)) throw drErr("gone");
          var sent = { main: "x" }; KD.split(work).parts.forEach(function (p) { sent[p.name] = p.hash; });
          return WS.write(work).then(function () {
            kdSt.on = true; kdSt.drive = d.id; kdSt.sent = sent; kdSt.seen = Date.parse(L.main.modifiedTime) || Date.now(); kdSt.first = 0; kdSt.last = 0; kdPut(kdSt);
            wrote("Continued from " + d.name); location.reload();
          });
        });
      });
    });
  }
  // the status: in Settings (its row) and, when it needs the person, a note at the foot of the page
  var kdNoteEl = null;
  function kdStatus() { var d = kdDrive(); return KD.status({ state: kdSt.on ? kdRun.state : "off", drive: d ? d.name : "", when: kdRun.when || kdSt.seen || 0, now: Date.now() }); }
  function kdPaint() {
    var s = kdStatus(), row = document.getElementById("set-ds-st"); if (row) { row.textContent = s.text; row.className = "set-ds-st " + s.tone; }
    var acts = document.getElementById("set-ds-acts"); if (acts) kdActs(acts);
    var cont = document.getElementById("set-ds-continue"); if (cont) cont.hidden = !!kdSt.on;
    if (s.tone === "bad" && s.act) kdNote(); else if (kdNoteEl) { kdNoteEl.remove(); kdNoteEl = null; }
  }
  function kdNote() {
    var s = kdStatus(), d = kdDrive(); if (!d || !s.act) return;
    var title = s.act === "ask" && kdRun.ask ? kdRun.ask.title : s.text, line = s.act === "ask" && kdRun.ask ? kdRun.ask.line : s.act === "sign" ? "Your work is kept in this browser. It is saved to " + d.name + " again once you sign in." : "Your work is kept in this browser. It is saved again by itself.";
    kdNoteEl = PORTAL.said.corner({ id: "ds-note", title: title, line: line, acts: kdButtons(s, true) });
  }
  function kdButtons(s, note) {
    var out = [];
    function b(idn, text, cls, fn) { var x = tb(text, cls, fn); x.id = (note ? "ds-" : "set-ds-") + idn; out.push(x); }
    if (s.act === "sign") b("sign", "Sign in", "pz-go", function () { kdSign(); });
    if (s.act === "retry") b("retry", "Save now", "pz-go", function () { kdSave(false); });
    if (s.act === "ask") {
      b("use", "Use it", "pz-go", function () { var d = kdDrive(); kdRun.ask = null; kdSay("saving"); kdUse(null).then(null, kdFail); });
      b("keep", "Keep this one", "", function () { kdRun.ask = null; wrote("Kept this browser's copy; it is saved over the drive's"); kdSave(true); });
    }
    if (note && s.act !== "ask") b("close", "Close", "", function () { if (kdNoteEl) { kdNoteEl.remove(); kdNoteEl = null; } });
    return out;
  }
  function kdActs(box) { box.textContent = ""; kdButtons(kdStatus(), false).forEach(function (x) { box.appendChild(x); }); }
  // signed in (a click: the drive's own window), then the drive's copy compared, then saved if anything waits
  function kdSign() {
    var d = kdDrive(); if (!d) return Promise.resolve();
    return drSign(d).then(function (tok) {
      return kdLook(d, tok).then(function (L) {
        var nw = KD.newer({ mine: { device: kdSt.device, seen: kdSt.seen || 0 }, there: L.there, now: Date.now() });
        if (nw.act === "ask") { kdAsk(nw, L); return; }
        kdRun.when = kdSt.seen || 0; kdSay(kdSt.first || !L.main ? "saving" : "saved");
        if (kdSt.first || !L.main) return kdSave(true);
      });
    }).then(null, kdFail);
  }
  // the switch: on signs in and saves at once (or asks when the drive already holds a newer copy); off stops saving, the drive's copy stays
  function kdSwitch(on) {
    var d = kdDrive(); if (!d) return;
    if (!on) { kdSt.on = false; kdPut(kdSt); clearTimeout(kdRun.timer); kdRun.ask = null; kdSay("off"); wrote("No longer kept in " + d.name + "; the copy there stays"); return; }
    kdSt.on = true; kdSt.drive = d.id; if (!kdSt.first) { kdSt.first = Date.now(); kdSt.last = kdSt.first; } kdPut(kdSt); kdSay("saving");
    wrote("Kept in " + d.name); kdSign();
  }
  // "Continue from my drive": on another device, the work the drive holds is put in place (as Restore does), then kept saving there
  function kdContinue() {
    var d = kdDrive(); if (!d) return;
    drSign(d).then(function (tok) { return kdLook(d, tok); }).then(function (L) {
      if (!L.main) { card("Nothing saved in " + d.name + " yet", [el("p", { text: "Switch on Keep my work in " + d.name + " on the device that holds your work first; then continue from here." })]); return; }
      var p = L.main.appProperties || {}, when = KD.at(Date.parse(L.main.modifiedTime), Date.now());
      card("Continue from " + d.name + "?", [el("p", { text: "Saved from " + (p.label || "another device") + ", " + (when || "earlier") + "." }),
        el("p", { class: "up-q", text: "Everything kept in this browser is replaced by your work from the drive." }), el("p", { text: "From then on, this browser saves there too." })],
        function (shut) { var go = tb("Continue", "pz-go", function () { go.disabled = true; kdUse(L).then(null, function (e) { shut(); kdFail(e); card("Your work could not be put in place", [el("p", { text: "The drive's copy could not be read whole. Nothing was changed here." })]); }); }); go.id = "ds-continue-go"; return [go, tb("Cancel", "", shut)]; });
    }, function (e) { kdFail(e); });
  }
  // Settings' row: the switch, the status line, Continue from my drive
  function kdRow(setRow, grp) {
    var o = kdOffer(); if (!o.show) return [];
    var d = o.drive, sw = el("input", { type: "checkbox", role: "switch", id: "set-ds-on", "aria-label": "Keep my work in " + d.name }); sw.checked = !!kdSt.on; sw.disabled = !o.ready;
    sw.addEventListener("change", function () { kdSwitch(sw.checked); kdPaint(); });
    var row = setRow("set-ds", "drive", "Keep my work", o.line, el("label", { class: "set-ds-box", title: "Keep my work in " + d.name }, [el("span", { class: "set-ds-n", text: d.name }), sw]));
    var s = kdStatus(), cont = o.ready ? tb("Continue from my drive", "", function () { closePanel(); kdContinue(); }) : null; if (cont) { cont.id = "set-ds-continue"; cont.hidden = !!kdSt.on; }
    var line = el("div", { class: "set-ds", id: "set-ds-line" }, [el("small", { class: "set-ds-st " + s.tone, id: "set-ds-st", role: "status", text: o.ready ? s.text : o.line }), el("span", { class: "set-ds-acts", id: "set-ds-acts" }, kdButtons(s, false)), cont]);
    return [row, line];
  }
  if (KD) {
    if (WS) WS.watch(kdChanged);
    window.addEventListener("online", function () { if (kdSt.on && (kdRun.state === "offline" || kdRun.state === "failed")) kdSave(false); });
    window.addEventListener("offline", function () { if (kdSt.on && kdRun.state !== "again") kdSay("offline"); });
    if (kdSt.on && kdDrive()) { kdRun.when = kdSt.seen || 0; setTimeout(function () { kdSay(drTok[kdDrive().id] ? "waiting" : "again"); }, 0); }
  }
  PORTAL.shell.drive = DR ? { ways: drWays, offer: wtWay, start: function (id) { drStart(pgBase(id)); }, signed: function () { return Object.keys(drTok); },
    keep: KD ? { row: kdRow, on: function () { return !!kdSt.on; }, status: kdStatus, save: kdSave, sign: kdSign, cont: kdContinue, set: kdSwitch, state: function () { return { run: { state: kdRun.state, ask: !!kdRun.ask }, kept: JSON.parse(JSON.stringify(kdSt)) }; } } : null } : null;
