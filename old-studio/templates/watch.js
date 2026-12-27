// A source watches a folder (plan step U12; the owner's observation 101): the pure rules. Values in, values out; no page, no screen,
// no element and no browser call. The shell's part `shell/watched.js` asks them: it lists the folder (the browser's own folder access,
// kept with this browser), reads the file the rules pick by the source's own reader, and draws what they say. tools/check-watch.mjs
// checks them, run by tests/test_watch.py.
//
//   PORTAL.watch.pick(list, last, skip) -> { file, key, said } | { file: null, why, name, said }
// `list`: the folder's entries, each { name, kind: "file" | "directory", when (ms, when it was saved), size, online (true: kept online
// only: its bytes are not on this device) }. `last`: what the source last took in, { key, when } (null: nothing yet). `skip`: keys never
// to be taken (a file refused, a pick-up undone). The answer: the newest readable file saved after `last`, never the same file twice
// (its key: name, when saved and size), with `said`, the newer entries that cannot be taken and why ("shortcut": a drive's own document
// type, a shortcut and not a file; "kind": a file this reader does not read). No file: `why` "empty" (no file in the folder), "same"
// (nothing newer), "online" (the newest is kept online only: `name` says which), "shortcut" or "kind" (only those are newer).
//
//   PORTAL.watch.span(data) -> { rows, first, last, text }  the rows and months of a data set read ("Jan 2026 to Apr 2026")
//   PORTAL.watch.saved(ms) -> "3 Dec 2026, 09:12"           when a file was saved, in one fixed form
//   PORTAL.watch.how(w, adds) -> "replace" | "add"          Replace or Add: the source's own rule, chosen once when the folder is linked
//   PORTAL.watch.tell(w, file, got, edits) -> { act, title, line, acts, log }
// What is told and what autopilot does. `w` the source's watch { auto, rule }; `file` { name, when }; `got` { span } or { error }. `act`:
// "refuse" (a file that cannot be read: nothing changes, and why), "use" (autopilot: used at once and told, one Undo) or "wait" (told and
// confirmed: Use it, Not now, Use it and switch on autopilot). `acts` the notice's buttons in order; `log` the activity trail's line.
// `edits` (step DA4c1; the owner, 22 December 2026: "Ask me each time"): how many changes were made by hand to the source since its
// newest file (`got.asks`, step HF3, comes first: "names", a file two lines of which may hold the names, never used before it is answered); more than none and a file that can be read is "ask", with autopilot too: Replace (the changes stay in Earlier versions, step VS1) or Keep mine
// (the file is set aside), never used at once.
//   PORTAL.watch.used(file, got, rule, auto) -> the trail's line of a file used;  PORTAL.watch.undone(file) -> the line of an Undo
//   PORTAL.watch.line(w) -> the line a source says on its tile and its page in the Data Factory (what waits, `w.wait`: "file" | "allow" | "sign", first; watching, autopilot, last pick-up), "" when it watches nothing
//   PORTAL.watch.nothing(r, now) -> { act: "none", title, line, acts, said }  what a pick that takes nothing says; said(list) its lines
//   PORTAL.watch.offer({ picker, coarse, refused }) -> { ok, why }  what a browser that cannot open a folder is offered (Upload)
//   PORTAL.watch.sound(all) -> every source's watch cleaned: values only, as they are kept ({ id: { on, folder, auto, rule, last, skip } });
// a file chosen in a drive (plan step U13, templates/drive.js) keeps `via` { d, f, r, n } too, and its line says "Following"
(function () {
  var P = (window.PORTAL = window.PORTAL || {});
  var READ = /\.(csv|xlsx|json|html?|txt|tsv|tab)$/i;
  // a drive's own document types and a system's links: a small file that points elsewhere, never the table itself
  var SHORT = /\.(gsheet|gdoc|gslides|gform|gdraw|gtable|gsite|gmap|gnote|gjam|lnk|url|webloc|desktop|alias)$/i;
  var TEMP = /^(~\$|~|\.)|\.(tmp|temp|crdownload|part|partial|download)$/i;      // a file being written or a lock file: never taken
  var MON = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function text(v, n) { return String(v == null ? "" : v).replace(/[\u0000-\u001f<>]/g, " ").replace(/\s+/g, " ").trim().slice(0, n); }
  function num(v) { v = +v; return isFinite(v) ? v : 0; }
  function key(e) { return text(e.name, 200) + "|" + num(e.when) + "|" + num(e.size); }

  function pick(list, last, skip) {
    var no = {}; (Array.isArray(skip) ? skip : []).forEach(function (k) { no[String(k)] = 1; });
    var since = last && isFinite(+last.when) ? +last.when : -Infinity, lastKey = last && last.key ? String(last.key) : "";
    var files = (Array.isArray(list) ? list : []).filter(function (e) { return e && e.kind !== "directory" && text(e.name, 200) && !TEMP.test(text(e.name, 200)); });
    if (!files.length) return { file: null, why: "empty", name: "", said: [] };
    var newer = files.filter(function (e) { var k = key(e); return num(e.when) > since && k !== lastKey && !no[k]; })
      .sort(function (a, b) { return num(b.when) - num(a.when) || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0); });
    var said = [];
    for (var i = 0; i < newer.length; i++) {
      var e = newer[i], n = text(e.name, 200);
      if (SHORT.test(n)) { said.push({ name: n, why: "shortcut" }); continue; }
      if (!READ.test(n)) { said.push({ name: n, why: "kind" }); continue; }
      if (e.online) return { file: null, why: "online", name: n, said: said };
      return { file: { name: n, when: num(e.when), size: num(e.size) }, key: key(e), said: said };
    }
    return { file: null, why: said.length ? said[0].why : "same", name: said.length ? said[0].name : "", said: said };
  }
  function month(m) { var x = /^(\d{4})-(\d{2})$/.exec(String(m || "")); return x && +x[2] >= 1 && +x[2] <= 12 ? MON[+x[2] - 1] + " " + x[1] : ""; }
  function span(d) {
    var rows = d && Array.isArray(d.rows) ? d.rows.length : 0, at = d && Array.isArray(d.cols) ? d.cols.indexOf("month") : -1, ms = [];
    if (at >= 0) d.rows.forEach(function (r) { var v = String(r && r[at] || ""); if (/^\d{4}-\d{2}$/.test(v)) ms.push(v); });
    ms.sort(); var first = ms[0] || "", lst = ms[ms.length - 1] || "";
    var t = first ? (first === lst ? month(first) : month(first) + " to " + month(lst)) : "no months";
    return { rows: rows, first: first, last: lst, text: t };
  }
  function two(n) { return (n < 10 ? "0" : "") + n; }
  function saved(ms) { var d = new Date(num(ms)); return isNaN(d) || !num(ms) ? "" : d.getDate() + " " + MON[d.getMonth()] + " " + d.getFullYear() + ", " + two(d.getHours()) + ":" + two(d.getMinutes()); }
  function how(w, adds) { return adds && w && w.rule === "add" ? "add" : "replace"; }
  function rows(n) { return n.toLocaleString("en-US") + (n === 1 ? " row" : " rows"); }
  function facts(file, sp) { return [file && file.when ? "Saved " + saved(file.when) : "", rows(sp.rows), sp.text].filter(function (x) { return x; }).join(" · "); }
  function tell(w, file, got, edits) {
    var name = text(file && file.name, 200);
    if (!got || got.error || !got.span) {
      var why = text(got && got.error, 300) || "The file could not be read.";
      return { act: "refuse", title: "A newer file could not be used: " + name, line: why + " Nothing changed.", acts: ["close"], log: "Could not use " + name + ": " + why + " Nothing changed." };
    }
    var sp = got.span, rule = w && w.rule === "add" ? "add" : "replace";
    // (step HF3) more than one line of it may hold the names of the columns: nothing of it is used before that is answered, on the notice or on the source's page
    if (got.asks) return { act: "names", title: "A newer file was found: " + name, line: "More than one of its lines may hold the names of the columns. The data stays as it is until you say which.", acts: ["names", "later"], log: "Found " + name + "; it waits until you say which line holds the names of its columns." };
    if (+edits > 0) return { act: "ask", title: "A newer file was found: " + name, line: facts(file, sp) + " · this data source was edited by hand", acts: ["replace", "mine"], log: "Found " + name + "; this data source was edited by hand, so it waits for you." };
    if (w && w.auto) return { act: "use", title: "Picked up and used by autopilot: " + name, line: facts(file, sp) + " · " + (rule === "add" ? "added to the data" : "in place of the data"), acts: ["undo", "close"], log: used(file, got, rule, true) };
    return { act: "wait", title: "A newer file was found: " + name, line: facts(file, sp) + " · " + (rule === "add" ? "it would be added to the data" : "it would take the place of the data"), acts: ["use", "later", "useauto"], log: "Found " + name + "; waiting for you." };
  }
  function used(file, got, rule, auto) {
    var sp = got && got.span || { rows: 0, text: "" };
    return (auto ? "Picked up by autopilot: " : "Used: ") + text(file && file.name, 200) + " (" + rows(sp.rows) + ", " + sp.text + "; " + (rule === "add" ? "added" : "replaced") + ")";
  }
  function undone(file) { return "Undone: " + text(file && file.name, 200) + ". The data is back as it was; this file is not picked up again."; }
  // what waits for a watched source, said first in its line; its act in the source's one menu (step CL7: the bell that listed them is out of the code)
  var WAITS = { file: "A newer file waits", allow: "The folder asks for permission again", sign: "The drive asks you to sign in again" }, WAIT_ACTS = { file: "Load the newer file", allow: "Allow the folder again", sign: "Sign in again" };
  function line(w) {
    if (!w || !w.on) return "";
    var l = w.last && w.last.name && w.last.at ? "Last picked up: " + text(w.last.name, 200) + ", " + saved(w.last.at) : "Nothing picked up yet";
    return [WAITS[w.wait] || "", (w.via ? "Following " : "Watching ") + text(w.folder, 120), w.auto ? "Autopilot on" : "Autopilot off", l].filter(Boolean).join(" · ");
  }
  // what a pick that takes nothing says (on Check now), and each newer entry that cannot be taken, in words
  function said(list) {
    return (Array.isArray(list) ? list : []).map(function (x) {
      var n = text(x && x.name, 200);
      return x && x.why === "shortcut" ? n + " is a drive's own document: in the folder it is a shortcut, not a file. Save a spreadsheet file or a CSV there."
        : n + " is not a file this source reads: a spreadsheet file (.xlsx), CSV, JSON, HTML or text.";
    });
  }
  function nothing(r, now) {
    r = r || {}; var n = text(r.name, 200), t, l;
    if (r.why === "online") { t = "The newest file is kept online only: " + n; l = "Its contents are not on this computer. In the drive's program, keep the folder on this device, then Check now. Nothing changed."; }
    else if (r.why === "empty") { t = "The folder holds no file yet."; l = "The newest file saved there becomes this source's file."; }
    else if (r.why === "shortcut" || r.why === "kind") { t = "No newer file this source can read."; l = "Nothing changed."; }
    else { t = "Nothing newer in the folder."; l = now ? "Last looked " + saved(now) + "." : ""; }
    return { act: "none", title: t, line: l, acts: ["close"], said: said(r.said) };
  }
  function offer(o) {
    o = o || {};
    // the owner's words, said on a greyed Folder's hover and tap (observation 395; Upload stands beside it, the longer word is the Help's)
    if (o.refused) return { ok: false, why: "This browser does not let a page open a folder here (an organization can switch it off)." };
    if (!o.picker || o.coarse) return { ok: false, why: "Chrome and Edge on a computer can watch a folder." };
    return { ok: true, why: "" };
  }
  function sound(all) {
    var out = {}; all = all && typeof all === "object" && !Array.isArray(all) ? all : {};
    Object.keys(all).slice(0, 60).forEach(function (id) {
      var w = all[id]; if (!/^[a-z0-9]{4,12}$/.test(id) || !w || typeof w !== "object") return;
      var l = w.last && typeof w.last === "object" ? w.last : null;
      out[id] = { on: !!w.on, folder: text(w.folder, 120), auto: !!w.auto, rule: w.rule === "add" ? "add" : "replace",
        last: l ? { key: text(l.key, 260), name: text(l.name, 200), when: num(l.when), at: num(l.at) } : null,
        skip: (Array.isArray(w.skip) ? w.skip : []).map(function (k) { return text(k, 260); }).filter(function (k) { return k; }).slice(-40) };
      // a file chosen in a drive (plan step U13): which drive of the company's settings, the file's id and where it stands, its name
      var v = w.via && typeof w.via === "object" ? w.via : null;
      if (v && /^d[1-4]$/.test(v.d) && text(v.f, 200)) out[id].via = { d: v.d, f: text(v.f, 200), r: text(v.r, 200), n: text(v.n, 200) };
    });
    return out;
  }
  P.watch = { pick: pick, span: span, saved: saved, how: how, tell: tell, used: used, undone: undone, line: line, WAITS: WAITS, WAIT_ACTS: WAIT_ACTS, offer: offer, said: said, nothing: nothing, sound: sound, key: key };
})();
