// "Choose from my drive" (plan step U13; the owner's observation 101, the later way): the pure rules. Values in, values out; no page,
// no screen, no element, no network and no browser call. The shell's part `shell/drive.js` asks them: it opens the drive's own sign-in
// window and picker, reads the files chosen in the browser, and hands them to U12's rules (PORTAL.watch: pick, tell, used), never a second
// set. tools/check-drive.mjs checks them, run by tests/test_drive.py; engine/company.py `drives` is the same settings rule for the build.
//
//   PORTAL.drive.settings(given) -> [{ id, name, way, client, key, project, tenant, site, ready }]
// The company's drives, cleaned by the settings' one rule: at most four; `way` "picker" (a drive whose maker gives a picker script and a
// browser key) or "graph" (a drive whose maker's picker is a window of its own); only a public app id and its public companions are kept
// (`client`, `key`, `project`, `tenant`, `site`), each by its shape; no secret is ever kept: any other field is dropped and a value of a
// secret's shape is refused. `ready` when every id that way needs is filled. Nothing filled: the drive is listed and "not set up".
//   PORTAL.drive.offer({ drives, picker, coarse, refused }) -> { show, label, tip, ready, unset, title, line, work, limits }
// When "Choose from my drive" is offered: only where no folder can be watched (a phone or tablet, a browser that cannot open a folder,
// an organization that switched it off); never in the place of U12's "Watch a folder" on a computer that can. No drive set up: it is
// offered and says it is not set up and how an administrator sets it up. `work`: a work or school account is told before it starts that
// its organization may have to approve the app once. `limits`: what the narrow permission allows (only the files chosen).
//   PORTAL.drive.files(items) -> U12's folder entries { name, kind, when, size, id, drive, export }
// What a drive's picker or its maker's file record hands back (ids, names, saved times, sizes, types) as the entries PORTAL.watch.pick
// takes. A drive's own spreadsheet is read as a spreadsheet file (`export`); a folder is a directory; another of its own documents keeps
// its name and is said, as a file this source does not read.
//   PORTAL.drive.link(drive, entry) -> { folder, via }   what a source keeps of a file chosen: its line's name and where it is
//   PORTAL.drive.again(drive, name) -> { title, line, acts }   what is told when the drive asks to sign in again before looking
//   PORTAL.drive.fail(why) -> { title, line, acts }      a sign-in or a pick that did not end: nothing changed, and why
//
// "Keep my work in my drive" (step DS1, the owner's observation 154): the rules of the saved copy, values in and out, no clock of
// their own (the time is handed in). The copy is exactly the workspace's own (templates/workspace.js `read`), never a second form:
//   PORTAL.drive.keep.split(work) -> { main, parts: [{ name, hash, body }] }   the main file (every setting, every dashboard, the
//     sections) with each data set and each file of a theme as a part of its own beside it, named by its key, its text's hash kept
//   PORTAL.drive.keep.join(main, bodies) -> the workspace again, or null when a part is missing (nothing is put in place half)
//   PORTAL.drive.keep.plan(split, sent) -> { put: [names], gone: [names], hashes }   what is uploaded: the main file each time, a part
//     only when its hash differs from the one last sent (a small change never uploads megabytes); parts no longer there go
//   PORTAL.drive.keep.due({ now, first, last, failed }) -> ms until the next save, or -1: a few seconds after the last change, at most
//     five minutes after the first unsaved one (the safety net), only when something changed; a minute after a save that failed
//   PORTAL.drive.keep.newer({ mine: { device, seen }, there: { device, label, when } | null, now }) -> { act, title, line, acts }
//     never overwritten silently: "save" when the drive holds nothing newer than this browser last saw or saved, "ask" when another
//     device saved a newer copy (Use it / Keep this one, which then saves over it)
//   PORTAL.drive.keep.device({ coarse, short }) -> { kind, label }   what a device is called in that question: a phone, a tablet, a computer
//   PORTAL.drive.keep.status({ state, drive, when, now }) -> { text, tone, act }   the status line, never silent
//   PORTAL.drive.keep.offer({ drives, hosted, file, viewer }) -> { show, ready, drive, line }   when Settings offers the switch
//   PORTAL.drive.keep.at(when, now) -> "10:42", or "14 Dec, 10:42" on another day
//   PORTAL.drive.keep.way(bytes) -> "multipart" | "resumable"   how a file of that many bytes is sent: in one request up to
// PORTAL.drive.keep.limit (4 MB, room under the drive's 5 MB for the request's own lines), else by a resumable session (DRV part 1)
(function () {
  var P = (window.PORTAL = window.PORTAL || {});
  var WAYS = { picker: ["client", "key", "project"], graph: ["client"] };
  var SHAPE = {
    client: /^[A-Za-z0-9][A-Za-z0-9._-]{7,199}$/,
    key: /^[A-Za-z0-9_-]{20,80}$/,
    project: /^[0-9]{4,20}$/,
    tenant: /^(common|organizations|consumers|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}|[a-z0-9][a-z0-9.-]{1,118}\.[a-z]{2,})$/i,
    site: /^https:\/\/[a-z0-9][a-z0-9.-]{1,180}[a-z0-9]$/i
  };
  var SECRET = /^GOCSPX-|~|\s/;                     // the shape of an app's secret: never kept, whatever field it was put in
  var GUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  var OWN = "application/vnd.google-apps.", SHEET = OWN + "spreadsheet", FOLDER = OWN + "folder";
  var XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
  function text(v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function id(v, re) { v = typeof v === "string" ? v.trim() : ""; return v && !SECRET.test(v) && re.test(v) ? v : ""; }
  function settings(given) {
    var out = [];
    (Array.isArray(given) ? given : []).forEach(function (d) {
      if (out.length >= 4 || !d || typeof d !== "object" || !WAYS[d.way]) return;
      var name = text(d.name, 40); if (!name) return;
      var o = { id: "d" + (out.length + 1), name: name, way: d.way, client: id(d.client, SHAPE.client), key: "", project: "", tenant: "", site: "" };
      if (d.way === "picker") { o.key = id(d.key, SHAPE.key); o.project = id(d.project, SHAPE.project); }
      else { o.client = GUID.test(o.client) ? o.client : ""; o.tenant = id(d.tenant, SHAPE.tenant).toLowerCase() || "common"; o.site = id(d.site, SHAPE.site).toLowerCase(); }
      o.ready = WAYS[d.way].every(function (k) { return !!o[k]; });
      out.push(o);
    });
    return out;
  }
  var WORK = "With a work or school account, its organization may have to approve Madav once before the drive opens; if it asks, an administrator of that organization approves it.";
  var LIMITS = "Only the files you choose are read, in this browser. The file is looked at again when the app opens and on Check now: saved again in the drive, it is told, or used by autopilot. A new file saved beside it is not seen: watching a whole folder of a drive needs a wider permission that the drive's maker reviews, and it is not asked.";
  function offer(o) {
    o = o || {};
    var all = Array.isArray(o.drives) ? o.drives : [], ready = all.filter(function (d) { return d && d.ready; });
    // a computer that can watch a folder: Watch a folder stays as it is, and Choose from my drive is offered beside it (step DS1)
    if (o.picker && !o.coarse && !o.refused) return ready.length ? { show: false, beside: true, label: "Folder", side: "Drive", tip: "Choose this source's file in your drive's own sign-in window: it is told, or used by autopilot, each time it is saved again", ready: ready, unset: false, title: "Drive", line: "Sign in to " + (ready.length === 1 ? ready[0].name : "your drive") + " in its own window and choose the file. No connector to set up.", work: WORK, limits: LIMITS }
      : { show: false, beside: false, label: "Folder", tip: "", ready: [], unset: false, title: "", line: "", work: "", limits: "" };
    var base = { show: true, beside: false, label: "Drive", tip: "Choose this source's file in your drive's own sign-in window: it is told, or used by autopilot, each time it is saved again", ready: ready, work: WORK, limits: LIMITS };
    if (!ready.length) return Object.assign(base, { unset: true, title: "Drive is not set up",
      line: "A drive is not set up for this company. An administrator fills the drive's app id in the company's settings once (no secret); until then, upload the file.", work: "", limits: "" });
    return Object.assign(base, { unset: false, title: "Drive", line: "Sign in to " + (ready.length === 1 ? ready[0].name : "your drive") + " in its own window and choose the file. No connector to set up." });
  }
  function when(v) { if (typeof v === "number" && isFinite(v)) return v; var t = Date.parse(String(v || "")); return isFinite(t) ? t : 0; }
  function files(items) {
    return (Array.isArray(items) ? items : []).slice(0, 200).map(function (x) {
      if (!x || typeof x !== "object") return null;
      var mime = text(x.mimeType || (x.file && x.file.mimeType), 120), name = text(x.name, 200), fid = text(x.id, 200);
      if (!name || !fid) return null;
      var e = { name: name, kind: mime === FOLDER || x.folder ? "directory" : "file", when: when(x.lastEditedUtc != null ? x.lastEditedUtc : x.modifiedTime || x.lastModifiedDateTime),
        size: +(x.sizeBytes != null ? x.sizeBytes : x.size) || 0, id: fid, drive: text(x.parentReference && x.parentReference.driveId || x.driveId, 200), export: "" };
      if (mime === SHEET) { e.export = XLSX; if (!/\.xlsx$/i.test(name)) e.name = name + ".xlsx"; }
      return e;
    }).filter(function (e) { return e; });
  }
  function link(d, e) {
    return { folder: text(d && d.name, 40) + ": " + text(e && e.name, 200), via: { d: text(d && d.id, 4), f: text(e && e.id, 200), r: text(e && e.drive, 200), n: text(e && e.name, 200) } };
  }
  function again(d, name) {
    return { title: "Sign in to " + text(d && d.name, 40) + " to look at " + text(name, 200), line: "The drive asks once a visit before Madav looks at the file again. Nothing changed.", acts: ["sign", "close"] };
  }
  function fail(why) {
    var w = { closed: "The drive's window was closed before a file was chosen.", blocked: "The browser blocked the drive's window: allow windows for this page, then try again.",
      denied: "The drive did not allow it. With a work or school account, its organization may have to approve Madav first.", gone: "The file is no longer in the drive, or it is no longer shared with you." }[why];
    return { title: why === "gone" ? "The file could not be found" : "The drive did not open", line: (w || "The drive could not be reached.") + " Nothing changed.", acts: ["close"] };
  }
  P.drive = { settings: settings, offer: offer, files: files, link: link, again: again, fail: fail };
  // ---- "Keep my work in my drive" (step DS1): the saved copy's rules
  var ONE = 4 * 1024 * 1024, QUIET = 3000, SAFETY = 300000, RETRY = 60000, MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function hash(t) { t = String(t); var h = 0x811c9dc5; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return ("0000000" + h.toString(16)).slice(-8) + "-" + t.length.toString(36); }
  function partName(g, k) { return (g === "files" ? "file-" : "data-") + String(k).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) + "-" + hash(g + ":" + k).slice(0, 8) + ".json"; }
  var GROUPS = ["datasets", "files"];
  function split(w) {
    if (!w || typeof w !== "object" || Array.isArray(w)) return null;
    var main = {}, parts = [];
    Object.keys(w).forEach(function (k) { main[k] = w[k]; });
    GROUPS.forEach(function (g) {
      var src = w[g] && typeof w[g] === "object" && !Array.isArray(w[g]) ? w[g] : {}, refs = {};
      Object.keys(src).forEach(function (k) { var body = JSON.stringify(src[k]); if (body === undefined) return; var name = partName(g, k), h = hash(body); refs[k] = { part: name, hash: h }; parts.push({ name: name, hash: h, body: body }); });
      main[g] = refs;
    });
    return { main: main, parts: parts };
  }
  function join(main, bodies) {
    if (!main || typeof main !== "object" || Array.isArray(main)) return null;
    bodies = bodies && typeof bodies === "object" ? bodies : {};
    var w = {}, whole = true;
    Object.keys(main).forEach(function (k) { w[k] = main[k]; });
    GROUPS.forEach(function (g) {
      var refs = main[g] && typeof main[g] === "object" && !Array.isArray(main[g]) ? main[g] : {}, out = {};
      Object.keys(refs).forEach(function (k) {
        var r = refs[k], t = r && typeof r.part === "string" ? bodies[r.part] : undefined;
        if (typeof t !== "string") { whole = false; return; }
        try { out[k] = JSON.parse(t); } catch (e) { whole = false; }
      });
      w[g] = out;
    });
    return whole ? w : null;
  }
  function plan(sp, sent) {
    sent = sent && typeof sent === "object" ? sent : {};
    var have = {}, put = ["main"], hashes = {};
    (sp && sp.parts || []).forEach(function (p) { have[p.name] = 1; hashes[p.name] = p.hash; if (sent[p.name] !== p.hash) put.push(p.name); });
    return { put: put, gone: Object.keys(sent).filter(function (n) { return n !== "main" && !have[n]; }).sort(), hashes: hashes };
  }
  function due(o) {
    o = o || {}; var now = +o.now || 0, first = +o.first || 0, last = +o.last || first;
    if (!first) return -1;
    var at = Math.min(last + QUIET, first + SAFETY);
    if (o.failed) at = Math.max(at, +o.failed + RETRY);
    return Math.max(0, at - now);
  }
  function way(bytes) { var n = +bytes; return isFinite(n) && n >= 0 && n <= ONE ? "multipart" : "resumable"; }
  function at(when, now) {
    var t = when instanceof Date ? when.getTime() : typeof when === "number" ? when : Date.parse(String(when || ""));
    if (!isFinite(t) || !t) return "";
    var d = new Date(t), n = new Date(now == null ? t : now), two = function (x) { return (x < 10 ? "0" : "") + x; }, hm = two(d.getHours()) + ":" + two(d.getMinutes());
    return d.getFullYear() === n.getFullYear() && d.getMonth() === n.getMonth() && d.getDate() === n.getDate() ? hm : d.getDate() + " " + MON[d.getMonth()] + ", " + hm;
  }
  function device(o) {
    o = o || {}; var kind = o.coarse ? (+o.short > 0 && +o.short < 600 ? "phone" : "tablet") : "computer";
    return { kind: kind, label: "a " + kind };
  }
  function newer(o) {
    o = o || {}; var mine = o.mine || {}, there = o.there, seen = +Date.parse(mine.seen || "") || +mine.seen || 0;
    if (!there || typeof there !== "object") return { act: "save", title: "", line: "", acts: [] };
    var when = typeof there.when === "number" ? there.when : Date.parse(String(there.when || ""));
    if (!isFinite(when) || when <= seen || (there.device && there.device === mine.device)) return { act: "save", title: "", line: "", acts: [] };
    var who = text(there.label, 40) || "another device";
    return { act: "ask", title: "A newer copy is in your drive", line: "Use the newer copy from " + who + ", saved " + at(when, o.now) + "?", acts: ["use", "keep"] };
  }
  function status(o) {
    o = o || {}; var d = text(o.drive, 40) || "your drive", t = at(o.when, o.now);
    var S = {
      off: ["", "", ""],
      saving: ["Saving…", "", ""],
      saved: [t ? "Saved to " + d + ", " + t : "Saved to " + d, "ok", ""],
      waiting: [t ? "Saved to " + d + ", " + t : "Not saved yet", "", ""],
      offline: ["Not saved: offline", "bad", ""],
      again: ["Sign in to " + d + " again", "bad", "sign"],
      failed: ["Not saved: " + d + " could not be reached", "bad", "retry"],
      full: ["Not saved: " + d + " is full", "bad", ""],
      ask: ["A newer copy waits for your answer", "bad", "ask"]
    }[o.state] || ["", "", ""];
    return { text: S[0], tone: S[1], act: S[2] };
  }
  function keepOffer(o) {
    o = o || {}; var d = (Array.isArray(o.drives) ? o.drives : []).filter(function (x) { return x && x.ready && x.way === "picker"; })[0] || null;
    if (o.file || o.viewer) return { show: false, ready: false, drive: null, line: "" };
    if (!d) return { show: false, ready: false, drive: null, line: "" };
    if (o.hosted) return { show: true, ready: false, drive: d, line: "Works at the app's own web address, not inside this preview: open the app there to keep your work in " + d.name + "." };
    return { show: true, ready: true, drive: d, line: "Saved by itself into a folder of its own in your " + d.name + ", a few seconds after each change. Only the files the app makes are opened; nothing goes anywhere else." };
  }
  P.drive.keep = { split: split, join: join, plan: plan, due: due, at: at, device: device, newer: newer, status: status, offer: keepOffer, hash: hash, quiet: QUIET, safety: SAFETY, way: way, limit: ONE };
})();
